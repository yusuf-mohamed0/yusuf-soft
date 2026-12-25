// Browsing a client's website inside our page: pages, screens, the live switch, the finding game, and the visitor's own name.
import { fit, fresh, pack, put, alive, TYPES } from './maker.js';
const d = document, sec = d.querySelector('.visit'), $ = (s, r = sec) => r.querySelector(s), $$ = (s, r = sec) => [...r.querySelectorAll(s)];
if (sec) {
  const D = JSON.parse($('.tdata').textContent), scr = $('.scr'), note = $('.vnote'), url = $('.mk-url'), win = $('.win'), num = n => n.toLocaleString(d.documentElement.lang === 'ar' ? 'ar-EG' : 'en', { maximumFractionDigits: 1 });
  const img = $('.sheetp img'), spots = $('.spots'); let pg = 0, dev = innerWidth < 700 ? 'm' : 'd', live = false, frame = null, game = null, clock = 0;
  const side = () => D.pages[pg]?.[dev] || D.pages[pg]?.d, kind = () => D.pages[pg]?.[dev] ? dev : 'd', press = (s, f) => $$(s).forEach(b => b.setAttribute('aria-pressed', f(b)));
  const fitFrame = () => { if (!frame) return; const w = dev === 'm' ? 390 : 1280, k = scr.clientWidth / w; frame.style.cssText = `width:${w}px;height:${scr.clientHeight / k}px;transform:scale(${k})`; };
  const show = top => {
    win.classList.toggle('mob', dev === 'm'); press('[data-pg]', b => !live && +b.dataset.pg === pg); press('[data-dev]', b => b.dataset.dev === dev); press('[data-live]', () => live); note.textContent = live ? D.w.live : D.pages.length ? D.w.rec : '';
    if (live) { if (!frame) { scr.textContent = ''; frame = d.createElement('iframe'); frame.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms'); frame.referrerPolicy = 'no-referrer'; frame.title = scr.getAttribute('aria-label'); frame.src = D.live; scr.append(frame); } scr.classList.add('run'); fitFrame(); return; }
    if (!D.pages.length) return; if (frame) { frame.remove(); frame = null; scr.classList.remove('run'); scr.append($('.sheetp') || sheet); }
    const s = side(); img.width = kind() === 'm' ? 585 : 1080; img.height = Math.round(s.h * img.width / s.w); img.src = `${D.base}${D.id}-${pg}-${kind()}.webp`; if (pg) img.alt = D.pages[pg].n; url.textContent = D.host + (pg ? new URL(D.pages[pg].u).pathname.replace(/\/$/, '') : '');
    spots.textContent = ''; s.L.forEach(([x, y, w, h, to, name]) => { if (to === pg) return; const b = d.createElement('button'); b.type = 'button'; b.style.cssText = `left:${x}%;top:${y}%;width:${w}%;height:${h}%`; b.setAttribute('aria-label', name || D.pages[to].n); b.dataset.to = to; spots.append(b); }); if (top !== false) scr.scrollTop = 0;
  };
  const sheet = $('.sheetp');
  $$('[data-pg]').forEach(b => b.addEventListener('click', () => { live = false; pg = +b.dataset.pg; show(); })); $$('[data-dev]').forEach(b => b.addEventListener('click', () => { dev = b.dataset.dev; show(); if (game) ask(); }));
  $('[data-live]')?.addEventListener('click', () => { live = !live; if (live) stop(); show(); }); $('[data-on]')?.addEventListener('click', () => { live = true; show(); });
  new ResizeObserver(fitFrame).observe(scr);

  // The game: find what a customer looks for, against the clock.
  const play = $('[data-play]'), hint = $('[data-hint]'), hq = $('.hq'), ht = $('.ht'), rows = $$('.hs li'), first = hq?.textContent;
  const has = q => q.p ? side().L.some(l => l[4] === q.p) : !!side().F[q.k], goal = () => { const q = D.hunt[game.i]; return q.p ? side().L.filter(l => l[4] === q.p) : [side().F[q.k]]; };
  const stop = () => { if (!hq) return; game = null; clearInterval(clock); hint.hidden = true; play.hidden = false; sec.classList.remove('playing'); $$('.ring').forEach(r => r.remove()); ht.textContent = ''; };
  const ask = () => { while (game.i < D.hunt.length && (pg = 0, !has(D.hunt[game.i]))) { rows[game.i].hidden = true; game.i++; } if (game.i >= D.hunt.length) { stop(); hq.textContent = D.w.end; play.textContent = D.w.again; return; } game.wait = false; show(); sec.classList.add('playing'); hq.textContent = D.hunt[game.i].q; play.hidden = true; hint.hidden = false; game.t = performance.now(); clearInterval(clock); clock = setInterval(() => { ht.textContent = num((performance.now() - game.t) / 1000); }, 100); };
  const ring = r => { const e = d.createElement('i'); e.className = 'ring'; e.style.cssText = `left:${r[0]}%;top:${r[1]}%;width:${r[2]}%;height:${r[3]}%`; sheet.append(e); };
  const won = shown => { clearInterval(clock); const s = (performance.now() - game.t) / 1000; game.wait = true; goal().slice(0, 1).forEach(ring); rows[game.i].textContent = shown ? '–' : num(s); rows[game.i].classList.add('ok'); hq.textContent = shown ? D.hunt[game.i].q : D.w.yes.replace('{s}', num(s)); game.i++; hint.hidden = true; play.hidden = false; play.textContent = game.i < D.hunt.length ? D.w.go : D.w.end && D.w.again; if (game.i >= D.hunt.length) { const g = game; setTimeout(() => { if (game === g) { stop(); hq.textContent = D.w.end; } }, 1400); } };
  play?.addEventListener('click', () => { $$('.ring').forEach(r => r.remove()); if (!game) { game = { i: 0 }; live = false; rows.forEach(r => { r.textContent = ''; r.hidden = false; r.className = ''; }); } if (game.i >= D.hunt.length) { stop(); hq.textContent = first; play.click(); return; } ask(); });
  hint?.addEventListener('click', () => { const g = goal()[0]; won(true); scr.scrollTo({ top: g[1] / 100 * img.clientHeight - scr.clientHeight / 2, behavior: 'smooth' }); });
  sheet?.addEventListener('click', e => { const b = e.target.closest('[data-to]'); if (game && !game.wait) { const r = img.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 100, y = (e.clientY - r.top) / r.height * 100, py = 14 / r.height * 100, px = 14 / r.width * 100, q = D.hunt[game.i]; if ((b && q.p === +b.dataset.to) || goal().some(g => x > g[0] - px && x < g[0] + g[2] + px && y > g[1] - py && y < g[1] + g[3] + py)) won(); else hq.textContent = `${D.w.no} ${q.q}`; return; } if (game) return; if (b) { pg = +b.dataset.to; show(); scr.focus({ preventScroll: true }); } });
  show(false);
}
const me = d.querySelector('.yours'); if (me) {
  const f = $('form', me), box = $('.ys', me), addr = $('.mk-url', me), a = $('a.btn', me), base = a.href.split('#')[0], re = fit(box, 1200); alive(box);
  const draw = () => { const s = { ...fresh(Object.hasOwn(TYPES, f.t.value) ? f.t.value : 'shop'), n: f.n.value.trim().slice(0, 40) }; put(box, s, me.dataset.base); re(); a.href = base + '#' + pack(s); addr.textContent = (s.n.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'your-name') + '.com'; };
  f.addEventListener('input', draw); f.addEventListener('submit', e => { e.preventDefault(); location.href = a.href; }); draw();
}

// Everything inside: press one thing, the window shows it.
const fx = d.querySelector('.fx-w');
if (fx) {
  const shot = fx.querySelector('.fx-s'), at = fx.querySelector('.mk-url'), rows = [...d.querySelectorAll('.fx-l>li')], calm = matchMedia('(prefers-reduced-motion:reduce)').matches; let turn = 0;
  rows.forEach(li => { const b = li.querySelector('h3 button'), get = () => { new Image().src = b.dataset.src; }; b.addEventListener('pointerenter', get, { once: true }); b.addEventListener('focus', get, { once: true });
    b.addEventListener('click', async () => {
      const top = b.getBoundingClientRect().top; rows.forEach(r => { r.classList.toggle('on', r === li); r.querySelector('h3 button').setAttribute('aria-expanded', r === li); });
      scrollBy({ top: b.getBoundingClientRect().top - top, behavior: 'instant' });                 // the row they pressed stays under their finger
      const w = fx.querySelector('.win').getBoundingClientRect(), low = Math.max(li.getBoundingClientRect().bottom - innerHeight + 90, Math.min(w.bottom - innerHeight + 24, w.top - 96));   // the row, and as much of its photo as the screen can hold
      if (low > 0) scrollBy({ top: low, behavior: calm ? 'instant' : 'smooth' });
      const me = ++turn, old = shot.querySelector('img'), im = new Image(1120, 700); im.src = b.dataset.src; im.alt = b.textContent; at.textContent = b.dataset.at; try { await im.decode(); } catch { /* show it when it arrives */ } if (me !== turn) return;
      [...shot.children].slice(0, -1).forEach(x => x.remove()); shot.append(im); const done = () => { if (im.isConnected) while (shot.firstElementChild !== im) shot.firstElementChild.remove(); };
      if (calm) done(); else im.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0)' }], { duration: 480, easing: 'cubic-bezier(.2,.8,.2,1)' }).finished.then(done, done); });
  });
}
