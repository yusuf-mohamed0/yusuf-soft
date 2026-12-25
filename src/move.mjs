// node src/move.mjs <folder>   writes a small page for every page of the site that sends people, and search engines, to site.url.
// Publish the folder at the OLD address after the site has moved, so no link that was ever shared stops working.
// GitHub Pages cannot answer with a 301, so each page carries a canonical link, a zero-second refresh and a script that keeps ?… and #… (estimates live there).
import fs from 'node:fs'; import path from 'node:path'; import { site } from './content.mjs';
const out = process.argv[2], DOCS = path.resolve(import.meta.dirname, '../docs'); if (!out) throw new Error('Name the folder to write to.'); if (fs.existsSync(out) && fs.readdirSync(out).length) throw new Error('That folder is not empty.');
const go = to => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Yusuf Soft has moved</title><link rel="canonical" href="${to}"><meta http-equiv="refresh" content="0;url=${to}"><script>location.replace(${JSON.stringify(to)} + location.search + location.hash)</script></head><body><p>We moved to <a href="${to}">${to}</a></p></body></html>`;
const put = (f, s) => { const p = path.join(out, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
let n = 0; for (const f of fs.readdirSync(DOCS, { recursive: true }).map(f => f.replaceAll('\\', '/'))) if (/(^|\/)index\.html$/.test(f)) { put(f, go(site.url + f.replace('index.html', ''))); n++; }
put('404.html', go(site.url)); put('.nojekyll', ''); fs.cpSync(path.join(DOCS, 'assets/mail'), path.join(out, 'assets/mail'), { recursive: true });   // pictures inside emails already sent
console.log(`${n} pages now point to ${site.url}`);
