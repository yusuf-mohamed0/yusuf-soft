// node src/shot.mjs <out-dir> <name|url|width|height[|full|scroll:s1,s2..|el:selector]> ...   screenshots, run in parallel
// scroll: takes one frame per value, measured in stops of the home scene (2.4 = 40% through the third stage)
import { chromium } from 'playwright';
const [out, ...jobs] = process.argv.slice(2);
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
await Promise.all(jobs.map(async j => {
  const [name, url, w, h, mode = ''] = j.split('|'), live = mode.startsWith('scroll:');
  const p = await b.newPage({ viewport: { width: +w, height: +h }, reducedMotion: live ? 'no-preference' : 'reduce' });
  p.on('pageerror', e => console.log(name, 'ERROR', e.message)); p.on('console', m => ['error', 'warning'].includes(m.type()) && console.log(name, m.type(), m.text().slice(0, 300)));
  await p.goto(url, { waitUntil: 'load' });
  if (live) {
    await p.waitForSelector('html.gl-ready', { state: 'attached', timeout: 15000 }).catch(() => console.log(name, 'scene did not start')); await p.waitForTimeout(2200);
    for (const s of mode.slice(7).split(',')) {
      await p.evaluate(s => { const e = document.querySelectorAll('[data-stage]')[Math.floor(s)], r = e.getBoundingClientRect(); document.documentElement.style.scrollBehavior = 'auto'; scrollTo(0, r.top + scrollY + r.height * (s % 1) - innerHeight / 2); }, +s);
      await p.waitForTimeout(1300); await p.screenshot({ path: `${out}/${name}-${s}.png` });
    }
  } else {
    if (mode) await p.evaluate(async () => { document.querySelectorAll('img[loading=lazy]').forEach(i => i.loading = 'eager'); await Promise.all([...document.images].map(i => i.decode().catch(() => {}))); });
    await p.waitForTimeout(700);
    if (mode.startsWith('el:')) await p.locator(mode.slice(3)).first().screenshot({ path: `${out}/${name}.png` }); else await p.screenshot({ path: `${out}/${name}.png`, fullPage: mode === 'full' });
  }
  await p.close();
}));
await b.close();
