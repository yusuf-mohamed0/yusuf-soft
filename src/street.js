// Walking the street. The page scrolls down, the street moves sideways, the day passes.
import { facade } from './street.mjs'; import { inkOn, render, fresh, alive, fit, pack, TYPES } from './maker.js';
const d = document, st = d.querySelector('.street'), rtl = d.documentElement.dir === 'rtl' ? -1 : 1, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
if (st) {
  const track = st.querySelector('.track'), view = st.querySelector('.view'), blds = [...st.querySelectorAll('.bld')], chips = [...st.querySelectorAll('[data-go]')], me = st.querySelector('.me'), line = st.querySelector('.line'), go = st.querySelector('.golink'), far = st.querySelector('.far'), sun = st.querySelector('.orb');
  const SKY = [[0, [214, 233, 240]], [.3, [255, 255, 255]], [.55, [253, 214, 104]], [.74, [240, 140, 84]], [.88, [74, 52, 92]], [1, [27, 24, 38]]];
  let W = 0, top = 0, mids = [], cur = -1, x = 0, tx = 0, dir = 1, moving = 0, on = false;
  const sky = p => { let i = 0; while (i < SKY.length - 2 && p > SKY[i + 1][0]) i++; const [a, A] = SKY[i], [b, B] = SKY[i + 1], t = (p - a) / (b - a); return `rgb(${A.map((v, k) => Math.round(v + (B[k] - v) * t))})`; };
  const size = () => { W = Math.max(0, track.scrollWidth - view.clientWidth); if (!still) st.style.height = W + innerHeight + 'px'; top = st.getBoundingClientRect().top + scrollY; mids = [...track.children].map(e => (rtl > 0 ? e.offsetLeft : track.clientWidth - e.offsetLeft - e.offsetWidth) + e.offsetWidth / 2); };
  const near = () => { const c = x + view.clientWidth * .5; let b = 0; mids.forEach((m, i) => { if (Math.abs(m - c) < Math.abs(mids[b] - c)) b = i; }); return b; };
  const show = () => {
    const p = W ? x / W : 0; st.style.setProperty('--sky', sky(p)); st.classList.toggle('night', p > .8);
    far.style.transform = `translateX(${-x * .22 * rtl}px)`; sun.style.transform = `translate(${(46 + p * 42) * rtl}cqw, ${-Math.sin(Math.min(p / .86, 1) * Math.PI) * 26 + (p > .86 ? -(p - .86) * 150 : 0)}svh)`; sun.classList.toggle('moon', p > .86);
    const n = near(); if (n !== cur) { cur = n; const e = track.children[n]; [...track.children].forEach(c => c.classList.toggle('here', c === e)); line.textContent = e.dataset.say || ''; const a = e.querySelector('a'); go.hidden = !e.classList.contains('bld'); if (a && !go.hidden) { go.href = a.href; } const D = e.dataset.d; chips.forEach(c => c.setAttribute('aria-current', c.dataset.go === D)); const c = chips.find(c => c.dataset.go === D); if (c) c.parentElement.scrollTo({ left: c.offsetLeft - c.parentElement.clientWidth / 2 + c.offsetWidth / 2, behavior: still ? 'auto' : 'smooth' }); }
  };
  const to = i => { const m = mids[i] - view.clientWidth * .5; still ? view.scrollTo({ left: m * rtl }) : scrollTo({ top: top + Math.min(W, Math.max(0, m)), behavior: 'smooth' }); };
  size(); new ResizeObserver(size).observe(d.body); addEventListener('load', size);
  if (still) { view.addEventListener('scroll', () => { x = Math.abs(view.scrollLeft); show(); }, { passive: true }); show(); }
  else {
    st.classList.add('walks');
    const tick = () => { if (!on) return; tx = Math.min(W, Math.max(0, scrollY - top)); const v = tx - x; x += v * .14; if (Math.abs(v) < .3) x = tx; if (Math.abs(v) > 2) { dir = v > 0 ? 1 : -1; moving = 10; } else if (moving) moving--; me.classList.toggle('go', moving > 0); me.style.setProperty('--dir', dir * rtl); track.style.transform = `translate3d(${-x * rtl}px,0,0)`; show(); requestAnimationFrame(tick); };
    new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) requestAnimationFrame(tick); }).observe(st); show();
    let px = null; view.addEventListener('pointerdown', e => { if (!e.target.closest('input,select,button')) px = [e.clientX, e.clientY, 0]; }); addEventListener('pointermove', e => { if (!px) return; const dx = e.clientX - px[0]; if (Math.abs(dx) > 1) { scrollBy({ top: -dx * rtl * 1.3, behavior: 'instant' }); px[0] = e.clientX; px[2] += Math.abs(dx); } }); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => setTimeout(() => { px = null; }, 0));
    view.addEventListener('dragstart', e => e.preventDefault()); view.addEventListener('click', e => { if (px && px[2] > 8) { e.preventDefault(); e.stopPropagation(); } }, true);
  }
  chips.forEach(c => c.addEventListener('click', () => to([...track.children].findIndex(e => e.dataset.d === c.dataset.go))));
  addEventListener('keydown', e => { if (/^(INPUT|SELECT|TEXTAREA)$/.test(d.activeElement.tagName) || !['ArrowRight', 'ArrowLeft'].includes(e.key)) return; const r = st.getBoundingClientRect(); if (r.top > innerHeight / 2 || r.bottom < innerHeight / 2) return; e.preventDefault(); to(Math.min(mids.length - 1, Math.max(0, cur + (e.key === 'ArrowRight' ? 1 : -1) * rtl))); });
  track.addEventListener('focusin', e => { view.scrollLeft = still ? view.scrollLeft : 0; const b = e.target.closest('.track > *'); if (b && e.target.matches(':focus-visible')) to([...track.children].indexOf(b)); });
  // The door swings open before we go in, and the shop window becomes the screen inside.
  const enter = (e, b) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; const g = b.querySelector('.glass'); if (g) g.style.viewTransitionName = 'glass'; if (still) return; e.preventDefault(); b.classList.add('open'); setTimeout(() => { location.href = b.querySelector('a').href; }, 380); };
  blds.forEach(b => b.querySelector('a').addEventListener('click', e => enter(e, b))); go.addEventListener('click', e => enter(e, track.children[cur]));
  addEventListener('pageshow', () => blds.forEach(b => { b.classList.remove('open'); const g = b.querySelector('.glass'); if (g) g.style.viewTransitionName = ''; }));
  // The empty plot: type a name and the building goes up.
  const plot = st.querySelector('.plot'), ar = d.documentElement.lang === 'ar', f = plot.querySelector('form'), art = plot.querySelector('.up'), glass = plot.querySelector('.glass'), sign = plot.querySelector('.sign'), fr = fit(glass, 1000); alive(glass);
  const KIND = { shop: 'shop', clinic: 'lab', school: 'school', food: 'boutique', interior: 'gallery', company: 'factory', trip: 'pier' };
  const build = () => { const s = { ...fresh(), l: ar ? 1 : 0, n: f.n.value.trim().slice(0, 40), t: Object.hasOwn(TYPES, f.t.value) ? f.t.value : 'shop', c: f.c.value }; const up = !!s.n; plot.classList.toggle('built', up); if (!up) return; art.innerHTML = facade(KIND[s.t], s.c, 4); sign.textContent = s.n; sign.style.color = inkOn(s.c); glass.innerHTML = render(s, plot.dataset.base); fr(); f.querySelector('a').href = f.querySelector('a').href.split('#')[0] + '#' + pack(s); };
  f.addEventListener('input', build); f.addEventListener('submit', e => { e.preventDefault(); if (f.n.value.trim()) location.href = f.querySelector('a').href; else f.n.focus(); }); build();
}
