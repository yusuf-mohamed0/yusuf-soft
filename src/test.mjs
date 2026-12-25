// npm test   builds the site, then checks every page, the brief form, the studio and the money rules.
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright'; import { AxeBuilder } from '@axe-core/playwright'; import { serve } from './serve.mjs'; import '../company/studio/core.js';
const ROOT = path.resolve(import.meta.dirname, '..'), DOCS = path.join(ROOT, 'docs'), C = globalThis.Core; let pass = 0; const fails = [];
const ok = (v, m) => { if (v) pass++; else fails.push(m); };
execFileSync('node', [path.join(ROOT, 'src/build.mjs')], { stdio: 'inherit' });

// ---- money and invoices
ok(C.cents('١٢٬٥٠٠٫٥٠') === 1250050, 'Arabic digits read as money'); ok(C.cents('1,250.5') === 125050, 'commas in money'); ok(C.cents('-5') === 0 && C.cents('x') === 0, 'bad money is zero');
for (const amount of [1, 99, 100, 10001, 4845057]) for (const plan of [['40', '30', '30'], ['33.33', '33.33', '33.34'], ['50', '50'], ['100']]) ok(C.split(amount, plan.map(pct => ({ pct }))).reduce((a, b) => a + b, 0) === amount, `split ${amount} ${plan}`);
const pr = C.project({ need: ['websites'], name: 'A', problem: 'p', lang: 'en' }, { tax: '14', currency: 'EGP' }); ok(C.problems(pr).length === 2, 'missing price and weeks are reported');
pr.items[0].price = '1000.33'; pr.weeks = '4'; ok(!C.problems(pr).length, 'complete project has no problems');
const T = C.totals(pr); ok(T.net === 100033 && T.tax === 14005 && T.total === 114038, 'tax rounding'); ok(C.payments(pr).reduce((a, x) => a + x.total, 0) === T.total, 'payments add up to total');
const set = {}, i1 = C.issue(pr, 'm0', set); ok(/^YS-\d{4}-001$/.test(i1.no), 'first number'); ok(C.issue(pr, 'm0', set) === null, 'no double invoice'); ok(C.issue(pr, 'm1', set).no.endsWith('002'), 'second number');
const was = i1.total; pr.items[0].price = '9'; ok(pr.invoices[0].total === was, 'issued invoice keeps its amount'); ok(C.addDays('2026-12-28', 7) === '2027-01-04', 'dates cross the year');
for (const bad of ['', 'YS1.', 'YS1.abc', 'YS1.bnVsbA', 'YS1.e30']) ok(C.readBrief(bad) === null, 'bad code refused: ' + bad);

// ---- files and links
const cast = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/cast/cast.json'))), planned = Object.keys(JSON.parse(fs.readFileSync(path.join(ROOT, 'src/character.json'))).scenes);
for (const n of planned) ok(cast[n] && fs.existsSync(path.join(ROOT, 'src/cast', n + '.webp')), 'missing drawing ' + n);
const pages = fs.readdirSync(DOCS, { recursive: true }).map(f => f.replaceAll('\\', '/')).filter(f => f.endsWith('.html')); ok(pages.length === 23, 'page count ' + pages.length);
const site = 'https://yusuf-mohamed0.github.io/yusuf-soft/';
for (const f of pages) { const h = fs.readFileSync(path.join(DOCS, f), 'utf8'); ok(!/undefined|NaN|\[object/.test(h), f + ' has a broken value'); ok(!/@trafficdigital|@gmail/i.test(h), f + ' leaks an email');
  for (const [, u] of h.matchAll(/(?:href|src|data-src|data-shot|data-phone|content)="([^"]+)"/g)) { if (/^(mailto|tel|#)/.test(u) || (/^https?:/.test(u) && !u.startsWith(site)) || (!/[/.]/.test(u))) continue; if (!u.startsWith(site) && !/^(\.|[\w-]+\/|assets)/.test(u) || / /.test(u)) continue;
    const [p, id] = u.split('#'); let t = p.startsWith(site) ? path.join(DOCS, p.slice(site.length)) : path.join(DOCS, path.dirname(f), p); if (!path.extname(t)) t = path.join(t, 'index.html'); const e = fs.existsSync(t); ok(e, `${f} links to missing ${u}`); if (e && id) ok(fs.readFileSync(t, 'utf8').includes(`id="${id}"`), `${f} anchor ${u}`); } }

// ---- browser
const srv = await serve(4190), U = 'http://127.0.0.1:4190', b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const watch = (p, n) => { p.on('pageerror', e => fails.push(`${n}: ${e.message}`)); p.on('console', m => ['error', 'warning'].includes(m.type()) && !/404/.test(n) && fails.push(`${n} console: ${m.text().slice(0, 160)}`)); };
const pool = async (jobs, n) => { const q = [...jobs]; await Promise.all(Array.from({ length: n }, async () => { while (q.length) { const j = q.shift(); try { await j(); } catch (e) { fails.push('crash: ' + e.message.split('\n')[0]); } } })); };
const page = async (f, fn, o = {}) => { const c = await b.newContext({ viewport: { width: 1366, height: 768 }, reducedMotion: 'reduce', permissions: ['clipboard-read', 'clipboard-write'], ...o }); await c.route(site + '**', r => r.fulfill({ path: path.join(DOCS, new URL(r.request().url()).pathname.replace('/yusuf-soft/', '')) }));   // the 404 page uses full addresses
  const p = await c.newPage(); watch(p, f); await p.goto(U + '/' + f.replace(/index\.html$/, '')); await fn(p); await c.close(); };
const jobs = pages.map(f => () => page(f, async p => {
  ok(await p.locator('h1').count() === 1, f + ' needs one h1');
  const r = await new AxeBuilder({ page: p }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze(); ok(!r.violations.length, f + ' axe: ' + r.violations.map(v => `${v.id} ${v.nodes[0].target}`).join('; '));
  for (const w of [320, 390, 768, 1024, 1920]) { await p.setViewportSize({ width: w, height: 800 }); const s = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(s <= 0, `${f} is ${s}px too wide at ${w}`); }
}));
for (const ar of ['', 'ar/']) {
  jobs.unshift(() => page(ar, async p => {                                   // the 3D scene, all the way down and back
    await p.waitForSelector('html.gl-ready', { state: 'attached', timeout: 15000 }); ok(true);
    const n = await p.locator('[data-stage]').count(); ok(n === 11, 'stages ' + n);
    for (const k of [...Array(n).keys(), 4, 0]) { await p.evaluate(k => { document.documentElement.style.scrollBehavior = 'auto'; const r = document.querySelectorAll('[data-stage]')[k].getBoundingClientRect(); scrollTo(0, r.top + scrollY + r.height * .35 - innerHeight / 2); }, k); await p.waitForTimeout(220); }
    const fps = await p.evaluate(() => new Promise(r => { let n = 0; const s = performance.now(), f = () => { n++; performance.now() - s < 1500 ? requestAnimationFrame(f) : r(n / 1.5); }; f(); })); console.log((ar || 'en/') + ' scene frames per second here:', Math.round(fps));
    await p.mouse.wheel(0, 900); await p.waitForTimeout(500); await p.click('#sound'); ok(await p.getAttribute('#sound', 'aria-pressed') === 'true', 'sound turns on'); await p.click('#sound'); ok(await p.getAttribute('#sound', 'aria-pressed') === 'false', 'sound turns off');
    const r = await new AxeBuilder({ page: p }).analyze(); ok(!r.violations.filter(v => ['serious', 'critical'].includes(v.impact)).length, ar + ' moving home axe: ' + r.violations.map(v => v.id + ' ' + v.nodes[0].target).join('; '));
  }, { reducedMotion: 'no-preference' }));
  jobs.push(() => page(ar + 'work/', async p => { const m = p.locator('.menu-btn'); await m.click(); ok(await p.locator('#nav').isVisible(), 'menu opens'); await p.keyboard.press('Escape'); ok(!await p.locator('#nav').isVisible(), 'menu closes on Escape'); }, { viewport: { width: 390, height: 844 } }));
  jobs.push(() => page(ar + 'start/', async p => {                           // website brief to studio invoice
    await p.click('#copy'); ok(await p.locator('.err:visible').count() === 4, 'four errors on an empty brief');
    await p.locator('[value=systems]').check({ force: true }); await p.fill('#problem', 'Stock is wrong every week <b>&"\' المخزون'); await p.fill('#name', 'Test Person'); await p.fill('#contact', '٠١٠٠٠٠٠٠٠٠٠'); await p.click('#copy');
    const text = await p.evaluate(() => navigator.clipboard.readText()), brief = C.readBrief(text); ok(brief?.problem === 'Stock is wrong every week <b>&"\' المخزون' && brief.lang === (ar ? 'ar' : 'en') && brief.need[0] === 'systems', 'brief survives the trip');
    await p.goto(U + '/company/studio/'); await p.click('#paste'); await p.fill('#code', text); await p.click('#add'); await p.fill('[data-p="items.0.price"]', '5000'); await p.fill('[data-p=weeks]', '6');
    for (const k of ['proposal', 'agreement', 'handover']) { await p.click(`[data-doc=${k}]`); const x = await p.locator('.doc').innerText(); ok(x.length > 200 && !/undefined|NaN|<b>x/.test(x), k); if (k === 'proposal') { ok(x.includes('<b>&"'), 'client text is shown as text'); ok(x.includes(ar ? '٦ أسابيع' : '6 weeks'), 'weeks wording'); } await p.click('#back'); }
    await p.click('[data-issue=m0]'); await p.click('[data-inv=m0]'); ok((await p.locator('.doc').innerText()).includes(ar ? '٢٬٠٠٠' : '2,000'), 'invoice amount'); await p.click('#back'); ok(await p.locator('[data-p="items.0.price"]').isDisabled(), 'prices lock after an invoice');
    const r = await new AxeBuilder({ page: p }).analyze(); ok(!r.violations.filter(v => ['serious', 'critical'].includes(v.impact)).length, 'studio axe: ' + r.violations.map(v => v.id + ' ' + v.nodes[0].target).join('; '));
    await p.reload(); ok(await p.locator('#list button').count() === 1, 'studio keeps data after reload');
  }));
}
await pool(jobs, 6); await b.close(); srv.close();
fails.forEach(f => console.log('FAIL', f)); console.log(`${pass} passed, ${fails.length} failed`); process.exit(fails.length ? 1 : 0);
