// npm test   builds the site, then checks every page, the street, the try page, the samples, the brief form, the studio and the money rules.
// node src/test.mjs 1/3   runs a third of the browser checks without building, so three can run side by side.
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright'; import { AxeBuilder } from '@axe-core/playwright'; import { serve } from './serve.mjs'; import '../company/studio/core.js';
const ROOT = path.resolve(import.meta.dirname, '..'), DOCS = path.join(ROOT, 'docs'), C = globalThis.Core; let pass = 0; const fails = [];
const ok = (v, m) => { if (v) pass++; else fails.push(m); };
const [part, parts] = (process.argv[2] || '1/1').split('/').map(Number);
if (parts === 1) execFileSync('node', [path.join(ROOT, 'src/build.mjs')], { stdio: 'inherit' });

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
const pages = fs.readdirSync(DOCS, { recursive: true }).map(f => f.replaceAll('\\', '/')).filter(f => f.endsWith('.html')); ok(pages.length === 71, 'page count ' + pages.length);
const site = 'https://yusuf-mohamed0.github.io/yusuf-soft/';
for (const f of pages) { const h = fs.readFileSync(path.join(DOCS, f), 'utf8'); ok(!/undefined|NaN|\[object/.test(h), f + ' has a broken value'); ok(!/@trafficdigital|@gmail/i.test(h), f + ' leaks an email');
  for (const [, u] of h.matchAll(/(?:href|src|data-src|data-shot|data-phone|content)="([^"]+)"/g)) { if (/^(mailto|tel|#)/.test(u) || (/^https?:/.test(u) && !u.startsWith(site)) || (!/[/.]/.test(u))) continue; if (!u.startsWith(site) && !/^(\.|[\w-]+\/|assets)/.test(u) || / /.test(u)) continue;
    const [p, id] = u.split('#'); let t = p.startsWith(site) ? path.join(DOCS, p.slice(site.length)) : path.join(DOCS, path.dirname(f), p); if (!path.extname(t)) t = path.join(t, 'index.html'); const e = fs.existsSync(t); ok(e, `${f} links to missing ${u}`); if (id?.includes('=')) ok(/^t=(shop|clinic|school|food|interior|company|trip)$/.test(id), `${f} try link ${u}`); else if (e && id) ok(fs.readFileSync(t, 'utf8').includes(`id="${id}"`), `${f} anchor ${u}`); } }

// ---- browser
const srv = await serve(4190 + part), U = 'http://127.0.0.1:' + (4190 + part), b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const watch = (p, n) => { p.on('pageerror', e => fails.push(`${n}: ${e.message}`)); p.on('console', m => ['error', 'warning'].includes(m.type()) && !/404/.test(n) && fails.push(`${n} console: ${m.text().slice(0, 160)}`)); };
const loads = []; const pool = async (jobs, n) => { const q = [...jobs]; await Promise.all(Array.from({ length: n }, async () => { while (q.length) { const j = q.shift(); try { await j(); } catch (e) { fails.push('crash: ' + e.message.split('\n').filter(l => /Error|exceeded|waiting for|intercepts|not visible/.test(l)).slice(0, 4).join(' | ')); } } })); };
const page = async (f, fn, o = {}) => { const c = await b.newContext({ viewport: { width: 1366, height: 768 }, reducedMotion: 'reduce', permissions: ['clipboard-read', 'clipboard-write'], ...o }); await c.route(site + '**', r => r.fulfill({ path: path.join(DOCS, new URL(r.request().url()).pathname.replace('/yusuf-soft/', '')) }));   // the 404 page uses full addresses
  const p = await c.newPage(); p.setDefaultTimeout(9000); watch(p, f); const t0 = Date.now(); await p.goto(U + '/' + f.replace(/index\.html$/, ''), { timeout: 30000 }); loads.push([Date.now() - t0, f]); await fn(p); await c.close(); };
const jobs = pages.map(f => () => page(f, async p => {
  ok(await p.locator('h1').count() === 1, f + ' needs one h1');
  const r = await new AxeBuilder({ page: p }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze(); ok(!r.violations.length, f + ' axe: ' + r.violations.map(v => `${v.id} ${v.nodes[0].target}`).join('; '));
  for (const w of [320, 390, 768, 1024, 1920]) { await p.setViewportSize({ width: w, height: 800 }); const s = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(s <= 0, `${f} is ${s}px too wide at ${w}`); }
}));
for (const ar of ['', 'ar/']) {
  jobs.unshift(() => page(ar, async p => {                                   // the 3D scene, all the way down and back
    await p.waitForSelector('html.gl-ready', { state: 'attached', timeout: 15000 }); ok(true);
    const n = await p.locator('[data-stage]').count(); ok(n === 5, 'stages ' + n);
    for (const k of [...Array(n).keys(), 2, 0]) { await p.evaluate(k => { document.documentElement.style.scrollBehavior = 'auto'; const r = document.querySelectorAll('[data-stage]')[k].getBoundingClientRect(); scrollTo(0, r.top + scrollY + r.height * .35 - innerHeight / 2); }, k); await p.waitForTimeout(220); }
    const fps = await p.evaluate(() => new Promise(r => { let n = 0; const s = performance.now(), f = () => { n++; performance.now() - s < 1500 ? requestAnimationFrame(f) : r(n / 1.5); }; f(); })); console.log((ar || 'en/') + ' scene frames per second here:', Math.round(fps));
    await p.mouse.wheel(0, 900); await p.waitForTimeout(500); await p.click('#sound'); ok(await p.getAttribute('#sound', 'aria-pressed') === 'true', 'sound turns on'); await p.click('#sound'); ok(await p.getAttribute('#sound', 'aria-pressed') === 'false', 'sound turns off');
    const r = await new AxeBuilder({ page: p }).analyze(); ok(!r.violations.filter(v => ['serious', 'critical'].includes(v.impact)).length, ar + ' moving home axe: ' + r.violations.map(v => v.id + ' ' + v.nodes[0].target).join('; '));
  }, { reducedMotion: 'no-preference' }));
  const top = p => p.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; }), slow = { reducedMotion: 'no-preference' };
  jobs.push(() => page(ar + 'work/', async p => {                            // walk to the end of the street and build on the empty plot
    await top(p); const x = () => p.evaluate(() => new DOMMatrix(getComputedStyle(document.querySelector('.track')).transform).e); ok(Math.abs(await x()) < 2, 'street starts at the start');
    await p.evaluate(() => scrollTo(0, 2500)); await p.waitForTimeout(900); const moved = await x(); ok(ar ? moved > 1000 : moved < -1000, 'street walks the right way ' + moved);
    const go = await p.locator('.golink').getAttribute('href'), here = await p.locator('.bld.here a').getAttribute('href'); ok(new URL(go, p.url()).href === new URL(here, p.url()).href, 'the button matches the building'); ok((await p.locator('.line').innerText()).length > 4, 'the founder says something');
    const was = await p.locator('.bld.here a').getAttribute('href'); await p.keyboard.press(ar ? 'ArrowLeft' : 'ArrowRight'); await p.waitForTimeout(1300); ok(await p.locator('.bld.here a').getAttribute('href') !== was, 'arrow keys walk to the next building');
    await p.click('[data-go=industry]'); await p.waitForTimeout(1800); ok(/sakkary/.test(await p.locator('.golink').getAttribute('href')), 'district button lands on its first building');
    await p.click('[data-go=plot]'); await p.waitForTimeout(1800); await p.fill('.plot [name=n]', 'Nile <i>& Co'); await p.selectOption('.plot [name=t]', 'food'); ok(await p.locator('.plot .sign').innerText() === 'Nile <i>& Co' && await p.locator('.plot .glass .site').isVisible(), 'the plot is built'); await p.click('.plot .btn'); await p.waitForSelector('.mk-desk .site'); ok((await p.locator('.mk-desk .m-top b').innerText()) === 'Nile <i>& Co' && await p.inputValue('#mk-t') === 'food', 'the plot opens the same site');
    await p.goto(U + '/' + ar + 'work/'); await p.click('.golink', { timeout: 1000 }).catch(() => {}); await top(p); await p.evaluate(() => scrollTo(0, 700)); await p.waitForTimeout(900); await p.click('.golink'); await p.waitForURL(/work\/[\w-]+\//); ok(await p.locator('.room').count() === 1, 'the door leads inside');
    await top(p); for (let i = 0; i < await p.locator('.beat').count(); i++) { await p.evaluate(i => { const r = document.querySelectorAll('.beat')[i].getBoundingClientRect(); scrollTo(0, r.top + scrollY); }, i); await p.waitForTimeout(500); ok(await p.locator('.beat.on').count() === 1 && await p.locator('.set').getAttribute('data-at') === String(i), 'scene ' + i); }
  }, slow));
  jobs.push(() => page(ar + 'try/', async p => {                             // make a site, share it, send it
    await p.fill('#mk-n', 'Sama Studio'); await p.locator('[data-k=bk]').check({ force: true }); await p.locator('[data-k=s][value="1"]').check({ force: true }); await p.locator('[data-k=l][value="' + (ar ? 0 : 1) + '"]').check({ force: true }); ok(await p.locator('.site.s1').count() === 2 && await p.locator('.mk-desk .site').getAttribute('dir') === (ar ? 'ltr' : 'rtl'), 'style and language change');
    await p.locator('.mk-desk [data-add]').first().click(); ok(['1', '١'].includes(await p.locator('.mk-desk [data-bag]').innerText()), 'bag counts'); await p.locator('.mk-phone [data-day]').first().click(); ok(await p.locator('.mk-phone [data-day].on').count() === 1, 'day picked'); ok(await p.locator('.mk-url').innerText() === 'sama-studio.com', 'address follows the name');
    await p.click('#mk-copy'); const link = await p.evaluate(() => navigator.clipboard.readText()); const q = await p.context().newPage(); await q.goto(link); ok(await q.locator('.mk-desk .site.s1').count() === 1 && await q.inputValue('#mk-n') === 'Sama Studio', 'shared link opens the same site'); await q.goto('about:blank'); await q.goto(U + '/' + ar + 'try/#t=__proto__&c=red&s=9&n=%3Cimg%20src%3Dx%20onerror%3Dalert(1)%3E'); ok(await q.locator('.mk-desk .m-top img').count() === 0, 'a bad link is harmless'); await q.close();
    const c = await p.inputValue('#mk-c'); await p.click('#mk-mix'); ok(await p.inputValue('#mk-c') !== c, 'surprise changes the colour'); await p.click('#mk-send'); await p.waitForSelector('#brief'); ok((await p.inputValue('#problem')).includes('/try/#') && await p.inputValue('#company') === 'Sama Studio' && await p.locator('[value=stores]').isChecked(), 'the design reaches the brief');
  }));
  jobs.push(() => page(ar + 'services/', async p => {                        // the samples really work
    const s = p.locator('[data-dm=store]'), lamp = s.locator('.prod').nth(2), num = n => Number(n).toLocaleString(ar ? 'ar-EG' : 'en'); await lamp.locator('button').click(); ok(await lamp.locator('button').isDisabled(), 'cannot add more than the stock'); await s.locator('[data-buy]').click(); ok(await s.locator('[data-s=p3] td').nth(1).innerText() === num(0), 'stock drops'); ok((await s.locator('.feed').innerText()).includes(num(1900)), 'order total');
    await p.selectOption('[name=w]', '1'); await p.click('[data-dm=route] .btn'); ok(await p.locator('[data-desk="1"].on').count() === 1, 'request reaches spare parts');
    const d = p.locator('.week button').nth(1); await d.click(); await d.click(); ok(await p.locator('[data-dm=seats] .feed li').count() === 2 && await d.getAttribute('data-left') === '0', 'last seat sold once');
    await p.fill('[name=h]', '10'); await p.fill('[name=p]', '1'); await p.fill('[name="w"][type=number]', '100'); ok((await p.locator('[data-out]').innerText()).includes(num(52000)), 'cost of a year');
  }));
  jobs.push(() => page(ar + 'check/', async p => {
    ok(!await p.locator('#chk-send').isVisible(), 'nothing to send before answering'); for (let i = 0; i < 10; i++) await p.locator(`[name=q${i}][value=${i === 3 || i === 9 ? 'n' : 'y'}]`).check({ force: true }); ok(await p.locator('#chk-out li').count() === 2 && await p.locator('#chk-out li').first().getAttribute('class') === 'w3', 'urgent first');
    await p.click('#chk-send'); await p.waitForSelector('#brief'); ok((await p.inputValue('#problem')).split('\n').length === 3 && await p.locator('[value=care]').isChecked(), 'the list reaches the brief');
  }));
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
await pool(jobs.filter((_, i) => i % parts === part - 1), 4); await b.close(); srv.close();
loads.sort((a, b) => b[0] - a[0]); console.log('slowest loads here:', loads.slice(0, 3).map(x => x.join('ms ')).join(', ')); fails.forEach(f => console.log('FAIL', f)); console.log(`${pass} passed, ${fails.length} failed`); process.exit(fails.length ? 1 : 0);
