// The try page: one form, and the finished website on a computer and a phone beside it. The websites themselves are in sites.js.
import { TYPES, COLORS, fresh, pack, unpack, put, alive, fit } from './sites.js';
export * from './sites.js';
// ---------- the try page ----------
const root = typeof document === 'undefined' ? null : document.querySelector('[data-maker]');
if (root) {
  const $ = s => root.querySelector(s), base = root.dataset.base, say = $('#mk-said');
  const desk = $('.mk-desk .fr'), phone = $('.mk-phone .fr'), fd = fit(desk, 1200), fp = fit(phone, 390); alive(desk); alive(phone);
  let s = location.hash.length > 2 ? unpack(location.hash.slice(1)) : fresh(), own = location.hash.length > 2;   // own: they chose a colour or a style themselves, so a new kind of business keeps it
  const paint = () => { for (const [f, g] of [[desk, fd], [phone, fp]]) { put(f, s, base); g(); } $('.mk-url').textContent = (s.n && /[a-z]/i.test(s.n) ? s.n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') : 'your-name') + '.com'; history.replaceState(null, '', '#' + pack(s)); };
  const sync = () => { $('#mk-n').value = s.n; $('#mk-t').value = s.t; root.querySelectorAll('[data-k]').forEach(b => { const k = b.dataset.k; if (b.type === 'checkbox') b.checked = !!s[k]; else b.checked = String(s[k]) === b.value; }); $('#mk-c').value = s.c; };
  sync(); paint();
  root.addEventListener('input', e => { const t = e.target; if (t.id === 'mk-n') s.n = t.value.slice(0, 40); else if (t.id === 'mk-t') { s.t = t.value; if (!own) { s.c = TYPES[s.t].c; s.s = TYPES[s.t].s; } } else if (t.id === 'mk-c') { s.c = t.value; own = true; } else if (t.dataset.k) { if ('cs'.includes(t.dataset.k)) own = true; s[t.dataset.k] = t.type === 'checkbox' ? +t.checked : t.dataset.k === 'c' ? t.value : +t.value; } else return; sync(); paint(); say.textContent = ''; });
  $('#mk-mix').addEventListener('click', () => { const r = a => a[Math.floor(Math.random() * a.length)]; let c, k = s.s; do c = r(COLORS); while (c === s.c); do k = r([0, 1, 2]); while (k === s.s); Object.assign(s, { c, s: k }); own = true; sync(); paint(); });
  $('#mk-copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(location.href); say.textContent = say.dataset.ok; } catch { say.textContent = say.dataset.no; } });
  $('#mk-send').addEventListener('click', () => sessionStorage.setItem('ys-note', JSON.stringify({ need: [s.t === 'shop' ? 'stores' : ['clinic', 'trip', 'school'].includes(s.t) ? 'booking' : 'websites'], company: s.n, text: `${root.dataset.note} ${location.href}` })));
}
