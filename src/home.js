// The home page answers the visitor: what they need changes the projects, the sample and the price, and everything they do lands in one plan.
import { inkOn, render, fresh, alive, fit, pack, TYPES } from './maker.js';
const d = document, $ = s => d.querySelector(s), all = s => [...d.querySelectorAll(s)], D = JSON.parse($('#needs').textContent), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const read = (k, f) => { try { return JSON.parse(localStorage.getItem(k)) ?? f; } catch { return f; } }, keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage is off */ } };
const f = $('.j3 form'), scr = $('.j3 .ys'), url = $('.j3 .mk-url'), pickd = all('a[data-need]'); let need = read('ys-need', ''), text = ''; if (!Object.hasOwn(D, need) || !D[need].head) need = '';
const refit = fit(scr, 1100); alive(scr);
const mine = () => ({ ...fresh(), n: f.n.value.trim().slice(0, 40), t: Object.hasOwn(TYPES, f.t.value) ? f.t.value : 'shop', c: f.c.value });
const site = () => { const s = mine(); scr.innerHTML = render(s, $('.j3').dataset.base); refit(); url.textContent = `${s.n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'your-name'}.com`; f.querySelector('.btn').href = f.querySelector('.btn').href.split('#')[0] + '#' + pack(s); plan(); };
const put = (k, v) => { const e = $(`[data-p=${k}]`), box = e.matches('dd') ? e : e.querySelector('dd'); if (e.matches('div')) e.hidden = !v; if (v) box.textContent = v; };
function plan() {
  const N = D[need || 'any'], name = f.n.value.trim(), been = read('ys-been', []), bag = read('ys-bag', []), seen = (Array.isArray(been) ? been : []).map(i => D.names[i]).filter(Boolean).slice(-5), want = (Array.isArray(bag) ? bag : []).map(x => x?.x).filter(x => typeof x === 'string').slice(0, 12), egp = `EGP ${N.price.toLocaleString('en')}${N.month ? ' a month' : ''}`, time = N.weeks ? `${N.weeks[0]} to ${N.weeks[1]} weeks` : '';
  if (need) put('need', N.name); if (name) put('name', name); put('seen', seen.join(', ')); put('want', want.join(', ')); put('price', egp); put('time', time);
  text = ['Hello Yusuf, this is my plan from your website.', need && `I need: ${N.name}`, name && `Name: ${name}`, seen.length && `Projects I opened: ${seen.join(', ')}`, want.length && `Things I want: ${want.join(', ')}`, need && `Price starts at: ${egp}`, time && `Time: ${time}`].filter(Boolean).join('\n');
  $('[data-send]').href = `https://wa.me/${D.wa}?text=${encodeURIComponent(text)}`; const q = $('[data-full]'); q.href = q.href.split('?')[0] + (need && need !== 'care' ? `?k=${need}` : ''); q.hidden = need === 'care';
}
const choose = (k, first) => {
  need = k; const N = D[k || 'any']; pickd.forEach(a => a.dataset.need === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  $('[data-head]').textContent = N.head; let i = 0; all('[data-for]').forEach(e => { const on = e.dataset.for.split(' ').includes(k || 'any'), was = !e.hidden; e.hidden = !on; if (on && !was && !first && !calm && e.matches('li')) e.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: 520, delay: 160 + i * 90, fill: 'backwards', easing: 'cubic-bezier(.2,1.1,.3,1)' }); if (on && e.matches('li')) i++; });
  if (!first) { keep('ys-need', k); f.t.value = N.like; } site();
};
pickd.forEach(a => a.addEventListener('click', () => choose(a.dataset.need)));
if (need) f.t.value = D[need].like; choose(need, true);
f.addEventListener('input', site); f.addEventListener('submit', e => { e.preventDefault(); location.hash = 'steps'; });
$('[data-sg]').addEventListener('click', () => navigator.clipboard?.writeText(text).then(() => { $('.pl-s').textContent = 'Your plan is copied. Paste it into the Signal chat.'; }, () => {}));
addEventListener('pageshow', plan);
