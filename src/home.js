// The home page answers the visitor: what they need changes the projects, the sample and the price, and everything they do lands in one plan.
// It is also a walk. The page scrolls down, the street moves sideways under his feet, and every stop is one step closer to a price.
import { inkOn, put as show, fresh, alive, fit, pack, TYPES } from './maker.js';
const d = document, $ = s => d.querySelector(s), all = s => [...d.querySelectorAll(s)], D = JSON.parse($('#needs').textContent), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const read = (k, f) => { try { return JSON.parse(localStorage.getItem(k)) ?? f; } catch { return f; } }, keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage is off */ } };
const W = $('.walk'), f = $('.s-yours form'), scr = $('.s-yours .ys'), pickd = all('a[data-need]'); let need = read('ys-need', ''), text = '', own = false; if (!Object.hasOwn(D, need) || !D[need].head) need = '';
const refit = fit(scr, () => scr.clientWidth < 480 ? 660 : 1180); alive(scr);
const mine = () => { const s = fresh(Object.hasOwn(TYPES, f.t.value) ? f.t.value : 'shop'); s.n = f.n.value.trim().slice(0, 40); if (own) s.c = f.c.value; else f.c.value = s.c; return s; };
const site = () => { const s = mine(), b = f.querySelector('.btn'); show(scr, s, W.dataset.base); refit(); b.href = b.href.split('#')[0] + '#' + pack(s); plan(); };
const put = (k, v) => { const e = $(`[data-p=${k}]`), box = e.matches('dd') ? e : e.querySelector('dd'); if (e.matches('div')) e.hidden = !v; if (v) box.textContent = v; };
function plan() {
  const N = D[need || 'any'], name = f.n.value.trim(), been = read('ys-been', []), bag = read('ys-bag', []), seen = (Array.isArray(been) ? been : []).map(i => D.names[i]).filter(Boolean).slice(-5), want = (Array.isArray(bag) ? bag : []).map(x => x?.x).filter(x => typeof x === 'string').slice(0, 12), egp = `EGP ${N.price.toLocaleString('en')}${N.month ? ' a month' : ''}`, time = N.weeks ? `${N.weeks[0]} to ${N.weeks[1]} weeks` : '';
  if (need) put('need', N.name); if (name) put('name', name); put('seen', seen.join(', ')); put('want', want.join(', ')); put('price', egp); put('time', time);
  text = ['Hello Yusuf, this is my plan from your website.', need && `I need: ${N.name}`, name && `Name: ${name}`, seen.length && `Projects I opened: ${seen.join(', ')}`, want.length && `Things I want: ${want.join(', ')}`, need && `Price starts at: ${egp}`, time && `Time: ${time}`].filter(Boolean).join('\n');
  $('.plan').dataset.text = text; $('[data-send]').href = `https://wa.me/${D.wa}?text=${encodeURIComponent(text.replace(/^(?!http)([A-Z][^:\n]{1,40}):/gm, '*$1:*'))}`; const q = $('[data-full]'); q.href = q.href.split('?')[0] + (need && need !== 'care' ? `?k=${need}` : ''); q.hidden = need === 'care';
}
const choose = (k, first) => {
  need = k; const N = D[k || 'any']; pickd.forEach(a => a.dataset.need === k ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  $('[data-head]').textContent = N.head; all('[data-for]').forEach(e => { e.hidden = !e.dataset.for.split(' ').includes(k || 'any'); });
  if (!first) { keep('ys-need', k); f.t.value = N.like; own = false; } site(); size();
};
f.addEventListener('input', e => { if (e.target === f.c) own = true; if (e.target === f.t) own = false; site(); }); f.addEventListener('submit', e => { e.preventDefault(); go('steps'); });
$('[data-sg]').addEventListener('click', () => navigator.clipboard?.writeText(text).then(() => { $('.pl-s').textContent = 'Your plan is copied. Paste it into the Signal chat.'; }, () => {}));

// ---------- the walk ----------
const line = $('.line-up'), st = all('.st'), him = $('.him'), me = $('.me'), sky = $('.stick'), far = $('.far'), orb = $('.orb'), marks = $('.marks'), map = all('.map a'), word = $('.him .bub');
const SKY = [[0, [236, 235, 232]], [.35, [250, 249, 247]], [.7, [236, 233, 227]], [1, [207, 203, 196]]]; let on = false, len = 0, at = [], x = 0, dir = 1, gone = 0, cur = -1, run = 0, top = 0, wide = 0, small = false;
const lift = () => {   // does everything fit between the top bar and the road? shrink a little if not, and give up walking if it would get too small
  const air = line.clientHeight - (small ? 74 : 92); let ok = innerHeight >= (small ? 600 : 560) && innerWidth >= 300;
  all('.on .st .obj').forEach(o => { if (!o.offsetParent) return; let h = 0; [...o.children].forEach(c => { if (!c.matches('.toy,.j-more,h2') && getComputedStyle(c).position !== 'absolute') { c.style.zoom = ''; h = o.parentElement.matches('[data-for~=any]') && small ? h + c.offsetHeight + parseFloat(getComputedStyle(c).marginBottom) : Math.max(h, c.offsetHeight + 12); } }); if (o.matches('.wall')) h = Math.max(...[...o.querySelectorAll('.five>li,.four')].map(c => c.offsetHeight)) + 30; const room = o.matches('.wall') ? o.clientHeight : air, z = Math.min(1, room / h); if (z < 1) [...o.children].forEach(c => { if (!c.matches('.toy,.j-more')) c.style.zoom = z; }); if (z < .62) ok = false; }); return ok;
};
function size() {
  if (calm) return; W.dataset.ok = 1; const was = on ? here() : null; W.classList.add('on'); on = true; small = innerWidth <= 960 || innerWidth <= innerHeight; wide = sky.clientWidth;
  if (!lift()) { W.classList.remove('on'); on = false; W.style.height = ''; line.style.transform = ''; all('.obj>*').forEach(c => { c.style.zoom = ''; }); return; }
  at = st.map(s => s.offsetLeft); len = Math.max(0, line.scrollWidth - wide); W.style.height = len + innerHeight + 'px'; top = W.getBoundingClientRect().top + scrollY;
  if (was && scrollY > top + 4 && scrollY < top + W.offsetHeight) scrollTo(0, top + Math.min(len, at[was[0]] + was[1])); draw(0);
}
const here = () => { let i = 0; at.forEach((a, k) => { if (a <= x + wide * .3) i = k; }); return [i, x - at[i]]; };
const N = 24, C = 6, pose = n => { me.style.backgroundPosition = `${n % C / (C - 1) * 100}% ${Math.floor(n / C) / 3 * 100}%`; };
// Every pixel the street moves turns his walk by the same distance, forwards or back. When it stops he finishes the step and stands.
const step = v => { const one = me.offsetHeight * .5757; if (Math.abs(v) > .5) { const to = v > 0 ? 1 : -1; if (to !== dir) { dir = to; me.style.setProperty('--dir', dir); } gone += Math.min(Math.abs(v), one * .055); } else { const p = gone / one * 2, k = Math.round(p - .42) + .42; gone += (k - p) * one / 2 * .16; } pose(((Math.floor(gone / one * N) % N) + N) % N); };
function draw(v) {
  const p = len ? x / len : 0; let i = 0; while (i < SKY.length - 2 && p > SKY[i + 1][0]) i++; const [a, A] = SKY[i], [b, B] = SKY[i + 1], q = Math.min(1, (p - a) / (b - a)); W.style.setProperty('--sky', `rgb(${A.map((n, k) => Math.round(n + (B[k] - n) * q))})`);
  line.style.transform = `translate3d(${-x}px,0,0)`; far.style.backgroundPositionX = -x * .2 + 'px'; marks.style.backgroundPositionX = -x + 'px'; orb.style.transform = `translate(${wide * (.4 + p * .48)}px,${innerHeight * (.3 - Math.sin(Math.min(p / .86, 1) * Math.PI) * .2)}px)`; orb.classList.toggle('moon', p > .9); sky.classList.toggle('night', p > .84);
  st.forEach((s, k) => { const t = x - at[k], end = k === st.length - 1 ? 9e9 : small ? s.offsetWidth - wide * .72 : wide * .14, up = t > -wide * (small ? .42 : .24) && t < end; s.querySelectorAll('.say').forEach(e => { e.classList.toggle('up', up); if (up) e.style.translate = Math.max(-wide * .42, t) + 'px 0'; }); });
  const n = here()[0]; if (n !== cur) { cur = n; map.forEach((m, k) => k === n ? m.setAttribute('aria-current', 'true') : m.removeAttribute('aria-current')); } step(v);
}
const tick = () => { if (!run) return; const to = Math.min(len, Math.max(0, scrollY - top)), v = to - x, m = Math.abs(v) > wide * 2.4 ? v - Math.sign(v) * wide * .5 : v * .14; x += m; if (Math.abs(to - x) < .3) x = to; if (on) draw(m); requestAnimationFrame(tick); };
new IntersectionObserver(([e]) => { const w = run; run = e.isIntersecting ? 1 : 0; if (run && !w) requestAnimationFrame(tick); }).observe(W);
function go(id, now) { const i = st.findIndex(s => s.id === id); if (i < 0) return; if (!on) { st[i].scrollIntoView({ behavior: calm || now ? 'auto' : 'smooth' }); return; } const y = top + Math.min(len, at[i]); if (now) { x = Math.min(len, at[i]); draw(0); } scrollTo({ top: y, behavior: now ? 'instant' : 'smooth' }); }
d.addEventListener('click', e => { const a = e.target.closest?.('a[href*="#"]'); if (!a || e.defaultPrevented || a.pathname !== location.pathname || !st.some(s => s.id === a.hash.slice(1))) return; if (a.dataset.need) choose(a.dataset.need); if (calm || !on) return; e.preventDefault(); history.replaceState(null, '', a.hash); if (a.dataset.need) setTimeout(() => go('work'), 260); else go(a.hash.slice(1)); });
if (need) f.t.value = D[need].like; choose(need, true);
addEventListener('pageshow', plan); let wait = 0, seenW = innerWidth, seenH = innerHeight; addEventListener('resize', () => { if (innerWidth === seenW && small && Math.abs(innerHeight - seenH) < 130) return; seenW = innerWidth; seenH = innerHeight; clearTimeout(wait); wait = setTimeout(size, 120); }); addEventListener('load', size); d.fonts?.ready.then(size);
// Whatever the keyboard reaches comes into view, and the arrow keys walk.
line.addEventListener('focusin', e => { if (!on || !e.target.matches(':focus-visible')) return; line.scrollLeft = sky.scrollLeft = sky.scrollTop = 0; const r = e.target.getBoundingClientRect(), lo = small ? 8 : wide * .36; if (r.left < lo || r.right > wide - 8) scrollTo({ top: top + Math.min(len, Math.max(0, r.left + x - wide * (small ? .06 : .42))), behavior: 'smooth' }); });
addEventListener('keydown', e => { if (!on || !run || /^(INPUT|SELECT|TEXTAREA)$/.test(d.activeElement.tagName) || !['ArrowRight', 'ArrowLeft'].includes(e.key) || scrollY > top + len + 40) return; e.preventDefault(); go(st[Math.min(st.length - 1, Math.max(0, here()[0] + (e.key === 'ArrowRight' ? 1 : -1)))].id); });
let px = null; line.addEventListener('pointerdown', e => { if (on && e.pointerType === 'mouse' && !e.target.closest('input,select,button,.ys,.duo')) px = [e.clientX, 0]; }); addEventListener('pointermove', e => { if (!px) return; const dx = e.clientX - px[0]; if (Math.abs(dx) > 1) { scrollBy({ top: -dx * 1.3, behavior: 'instant' }); px[0] = e.clientX; px[1] += Math.abs(dx); } }); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => setTimeout(() => { px = null; }, 0)); line.addEventListener('dragstart', e => e.preventDefault()); line.addEventListener('click', e => { if (px && px[1] > 8) { e.preventDefault(); e.stopPropagation(); } }, true);
// Things on the pavement answer when you touch them, and so does he.
let quiet = 0; const talk = (s, box) => { word.hidden = false; word.textContent = s; clearTimeout(quiet); quiet = setTimeout(() => { word.hidden = true; }, 2600); };
all('.toy').forEach(b => b.addEventListener('click', () => { talk(b.dataset.say); if (b.dataset.toy === 'lamp') { b.classList.toggle('on'); return; } b.classList.remove('play'); void b.offsetWidth; b.classList.add('play'); }));
const HI = ['Hello. I’m Yusuf. Shall we walk?', 'I build what you see on this street.', 'Press anything. Most of it answers.', 'Keep going. The price is at the end.']; let hi = 0; him.addEventListener('click', () => { talk(HI[hi++ % HI.length]); him.classList.remove('hop'); void him.offsetWidth; him.classList.add('hop'); });
// Arriving: he walks in from the edge and the signs drop onto the post.
if (on && location.hash.length > 1) go(location.hash.slice(1), true);
else if (on && scrollY < 40) { const from = -wide * .3, t0 = performance.now(), T = 1100, one = me.offsetHeight * .5757; let last = from; const inw = n => { const k = Math.min(1, (n - t0) / T), e = 1 - (1 - k) ** 2, p = from * (1 - e); him.style.translate = p + 'px 0'; gone += Math.min(Math.abs(p - last), one * .06); last = p; if (k < 1) requestAnimationFrame(inw); else him.style.translate = ''; }; requestAnimationFrame(inw); all('.post li').forEach((l, i) => l.animate([{ transform: `rotate(${i % 2 ? -34 : 34}deg) translateY(-60px)`, opacity: 0 }, { transform: `rotate(${i % 2 ? 7 : -7}deg)`, opacity: 1, offset: .6 }, { transform: 'none' }], { duration: 620, delay: 240 + i * 110, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1)' })); }
