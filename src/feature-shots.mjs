// Photographs every feature in features.mjs on the client's public website: node src/feature-shots.mjs [id or id:number ...]
import { chromium } from 'playwright'; import fs from 'node:fs'; import { FEATURES } from './features.mjs'; import { clients } from './clients.mjs';
const out = new URL('./features/', import.meta.url), want = process.argv.slice(2), b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] }); fs.mkdirSync(out, { recursive: true });
const jobs = Object.entries(FEATURES).flatMap(([id, f]) => f.list.map((x, i) => ({ id, i, spec: x[2] }))).filter(j => j.spec && (!want.length || want.includes(j.id) || want.includes(`${j.id}:${j.i}`)));
const hide = `[id*=cookie i],[class*=cookie i],[id*=consent-b i],[class*=popup i],[id*=popup i],[class*=newsletter-modal i],#shopify-pc__banner,[class*=o_livechat],[class*=chat-widget i],[id*=PageFly i]{display:none!important}iframe[src*="google.com/maps"],.nectar-google-map,.gm-err-container,.gm-style{visibility:hidden!important}`;
const run = async ({ id, i, spec }) => {
  const c = clients.find(c => c.id === id), root = id === 'razways' ? 'https://www.razways.com/' : c.url.replace(/\/?$/, '/'), p = await b.newPage({ viewport: { width: 1280, height: 800 }, locale: 'en-US' }), said = [];
  try {
    await p.goto(root + spec[0], { waitUntil: 'domcontentloaded', timeout: 40000 }); await p.waitForTimeout(2200); await p.keyboard.press('Escape');
    if (!['razways', 'fluid', 'skydive-pharaohs', 'digitalchampions'].includes(id)) await p.addStyleTag({ content: hide });
    if (spec.some(s => /^[@#]/.test(s))) await p.evaluate(async () => { document.documentElement.style.scrollBehavior = 'auto'; for (let y = 0; y < Math.min(document.body.scrollHeight, 9000); y += 700) { scrollTo(0, y); await new Promise(r => setTimeout(r, 90)); } scrollTo(0, 0); });
    for (const s of spec.slice(1)) {
      if (s[0] === '+') await p.evaluate(y => scrollBy({ top: y, behavior: 'instant' }), +s.slice(1)); else if (s[0] === '~') await p.waitForTimeout(+s.slice(1));
      else if (s[0] === '!') for (let n = 0; n < +s.slice(1); n++) { await p.evaluate(async n => {   // walk the pretend booking chapter by chapter
        const hit = q => document.querySelector(q)?.click(), nap = t => new Promise(r => setTimeout(r, t));
        if (n === 1) hit('#exp-tandem'); if (n === 2) { hit('#dest-gouna'); await nap(200); hit('input[name=spdate]'); await nap(300); [...document.querySelectorAll('input[type=radio]')].find(i => !i.disabled && /\d seats/.test((i.closest('label') || document.querySelector(`label[for="${i.id}"]`) || i.parentElement).innerText))?.click(); await nap(200); } if (n === 3) hit('#demo-fill'); if (n === 4) hit('#cam-dual'); if (n === 5) { hit('#dep-half'); hit('#consent-policy'); hit('#consent-eligibility'); } if (n === 6) { hit('#pm-online'); await nap(200); hit('#btn-pay'); }
        await nap(300); hit(n ? '#btn-next' : '.btn--big'); }, n); await p.waitForTimeout(1100); }
      else { const r = await p.evaluate(s => { const vis = e => { const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4; }, k = s[0], v = k === '#' && /^#[\w-]+$/.test(s) ? s : s.slice(1), low = x => (x || '').replace(/\s+/g, ' ').trim().toLowerCase();
        const byText = (t, q) => [...document.querySelectorAll(q)].filter(e => vis(e) && low(e.innerText || e.ariaLabel).includes(low(t))).sort((a, b) => a.innerText.length - b.innerText.length)[0];
        const e = k === '@' ? byText(v, 'h1,h2,h3,h4,h5,p,span,a,button,label,legend,summary,div') : v[0] === '=' ? byText(v.slice(1), 'button,a,summary,[role=button],label') : [...document.querySelectorAll(v)].find(vis) || (k === '>' && document.querySelector(v)); if (!e) return 'missing ' + s;
        if (k === '>') e.click(); else e.scrollIntoView({ block: k === '@' ? 'center' : 'start', behavior: 'instant' }); }, s); if (r) said.push(r); } }
    await p.screenshot({ path: new URL(`${id}-${i}.png`, out).pathname.slice(1).replaceAll('%20', ' ') });
  } catch (e) { said.push(e.message.split('\n')[0]); }
  if (said.length) console.log(id, i, said.join('; ')); await p.close();
};
const q = [...jobs]; await Promise.all(Array.from({ length: 6 }, async () => { while (q.length) await run(q.shift()); })); await b.close(); console.log(jobs.length, 'features');
