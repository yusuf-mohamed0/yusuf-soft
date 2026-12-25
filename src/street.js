// Walking the street. The page scrolls down, the street moves sideways, the day passes.
import { inkOn, render, fresh, alive, fit, pack, TYPES } from './maker.js';
const d = document, st = d.querySelector('.street'), rtl = d.documentElement.dir === 'rtl' ? -1 : 1, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
if (st) {
  const track = st.querySelector('.track'), view = st.querySelector('.view'), blds = [...st.querySelectorAll('.bld')], chips = [...st.querySelectorAll('[data-go]')], me = st.querySelector('.me'), line = st.querySelector('.line'), go = st.querySelector('.golink'), far = st.querySelector('.far'), sun = st.querySelector('.orb');
  const SKY = [[0, [236, 235, 232]], [.3, [255, 255, 255]], [.55, [255, 226, 143]], [.74, [253, 190, 20]], [.88, [92, 86, 80]], [1, [52, 48, 45]]];
  let W = 0, top = 0, mids = [], cur = -1, x = 0, tx = 0, dir = 1, gone = 0, on = false;
  const sky = p => { let i = 0; while (i < SKY.length - 2 && p > SKY[i + 1][0]) i++; const [a, A] = SKY[i], [b, B] = SKY[i + 1], t = (p - a) / (b - a); return `rgb(${A.map((v, k) => Math.round(v + (B[k] - v) * t))})`; };
  const size = () => { W = Math.max(0, track.scrollWidth - view.clientWidth); if (!still) st.style.height = W + innerHeight + 'px'; top = st.getBoundingClientRect().top + scrollY; mids = [...track.children].map(e => (rtl > 0 ? e.offsetLeft : track.clientWidth - e.offsetLeft - e.offsetWidth) + e.offsetWidth / 2); };
  // His feet follow the street: every pixel the street moves turns the walk by the same distance, forwards or back. When it stops he finishes the step and stands.
  const N = +me.dataset.n, C = +me.dataset.cols, pose = f => { me.style.backgroundPosition = `${f % C / (C - 1) * 100}% ${Math.floor(f / C) / (Math.ceil(N / C) - 1) * 100}%`; };
  const step = v => { const one = me.offsetHeight * me.dataset.stride; if (Math.abs(v) > .5) { const to = v > 0 ? 1 : -1; if (to !== dir) { dir = to; me.style.setProperty('--dir', dir * rtl); } gone += Math.min(Math.abs(v), one * .055); } else { const p = gone / one * 2, k = Math.round(p - .42) + .42; gone += (k - p) * one / 2 * .16; } pose(((Math.floor(gone / one * N) % N) + N) % N); };
  const near = () => { const c = x + view.clientWidth * .5; let b = 0; mids.forEach((m, i) => { if (Math.abs(m - c) < Math.abs(mids[b] - c)) b = i; }); return b; };
  // The shop windows are alive: when you stand in front of one, the client's page rolls past behind the glass.
  const peek = e => { const i = e?.querySelector('.glass img[data-tall]'); if (!i || still) return; const src = i.dataset.tall; delete i.dataset.tall; const t = new Image(); t.onload = () => { i.src = src; i.classList.add('tall'); }; t.src = src; };
  const show = () => {
    const p = W ? x / W : 0; st.style.setProperty('--sky', sky(p)); st.classList.toggle('night', p > .8);
    far.style.transform = `translateX(${-x * .22 * rtl}px)`; sun.style.transform = `translate(${(46 + p * 42) * rtl}cqw, ${-Math.sin(Math.min(p / .86, 1) * Math.PI) * 26 + (p > .86 ? -(p - .86) * 150 : 0)}svh)`; sun.classList.toggle('moon', p > .86);
    const n = near(); if (n !== cur) { cur = n; const e = track.children[n]; peek(e); peek(track.children[n + 1]); [...track.children].forEach(c => c.classList.toggle('here', c === e)); line.textContent = e.dataset.say || ''; const a = e.querySelector('a'); go.hidden = !e.classList.contains('bld'); if (a && !go.hidden) { go.href = a.href; } const D = e.dataset.d; chips.forEach(c => c.setAttribute('aria-current', c.dataset.go === D)); const c = chips.find(c => c.dataset.go === D); if (c) c.parentElement.scrollTo({ left: c.offsetLeft - c.parentElement.clientWidth / 2 + c.offsetWidth / 2, behavior: still ? 'auto' : 'smooth' }); }
  };
  const to = i => { const m = mids[i] - view.clientWidth * .5; still ? view.scrollTo({ left: m * rtl }) : scrollTo({ top: top + Math.min(W, Math.max(0, m)), behavior: 'smooth' }); };
  size(); new ResizeObserver(size).observe(d.body); addEventListener('load', size);
  if (still) { view.addEventListener('scroll', () => { x = Math.abs(view.scrollLeft); show(); }, { passive: true }); show(); }
  else {
    st.classList.add('walks'); step(0);
    const tick = () => { if (!on) return; tx = Math.min(W, Math.max(0, scrollY - top)); const v = tx - x; x += v * .14; if (Math.abs(v) < .3) x = tx;  step(v * .14); track.style.transform = `translate3d(${-x * rtl}px,0,0)`; show(); requestAnimationFrame(tick); };
    new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; d.documentElement.classList.toggle('onstreet', on); if (on && !was) requestAnimationFrame(tick); }).observe(st); show();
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
  // Toys: things on the pavement answer when you touch them.
  track.querySelectorAll('.toy').forEach(b => b.addEventListener('click', () => { const k = b.dataset.toy; line.textContent = b.dataset.say; if (k === 'lamp') { b.classList.toggle('on'); return; } b.classList.remove('play'); void b.offsetWidth; b.classList.add('play'); }));
  // Doors you have already opened carry a mark.
  const been = st.querySelector('.been'), seen = () => { let v = []; try { v = JSON.parse(localStorage.getItem('ys-been')) || []; } catch { /* storage is off */ } if (!Array.isArray(v)) v = []; blds.forEach(b => b.classList.toggle('seen', v.includes(b.dataset.id))); const ok = blds.filter(b => v.includes(b.dataset.id)).length, L = d.documentElement.lang, f = n => n.toLocaleString(L === 'ar' ? 'ar-EG' : 'en'); been.hidden = !ok; been.textContent = L === 'ar' ? `دخلت ${f(ok)} من ${f(blds.length)}` : `${ok} of ${blds.length} doors opened`; }; seen(); addEventListener('pageshow', seen);
  // The empty plot: type a name and the building goes up.
  const plot = st.querySelector('.plot'), ar = d.documentElement.lang === 'ar', f = plot.querySelector('form'), glass = plot.querySelector('.glass'), sign = plot.querySelector('.sign'), fr = fit(glass, 1000); alive(glass);
  const build = () => { const s = { ...fresh(), l: ar ? 1 : 0, n: f.n.value.trim().slice(0, 40), t: Object.hasOwn(TYPES, f.t.value) ? f.t.value : 'shop', c: f.c.value }; const up = !!s.n; plot.classList.toggle('built', up); if (!up) return; sign.innerHTML = '<span></span>'; sign.firstChild.textContent = s.n; sign.firstChild.style.setProperty('--n', Math.max(9, s.n.length)); sign.style.background = s.c; sign.style.color = inkOn(s.c); glass.innerHTML = render(s, plot.dataset.base); fr(); f.querySelector('a').href = f.querySelector('a').href.split('#')[0] + '#' + pack(s); };
  f.addEventListener('input', build); f.addEventListener('submit', e => { e.preventDefault(); if (f.n.value.trim()) location.href = f.querySelector('a').href; else f.n.focus(); }); build();
}
