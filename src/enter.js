// Going in. Press a building and the camera walks through its door; press anything else and the next page opens out of what you pressed.
// The second half, on the page that opens, is the small script in the head (see build.mjs). Also: the name you typed once follows you.
(() => {
  const d = document, calm = matchMedia('(prefers-reduced-motion:reduce)').matches, save = (s, k, v) => { try { s.setItem(k, v); } catch { /* storage is off */ } };
  let going = 0;
  d.addEventListener('click', e => {
    const a = e.target.closest?.('a[href]'); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute('download') || calm) return;
    const u = new URL(a.href, location.href); if (u.origin !== location.origin || (u.pathname === location.pathname && u.search === location.search)) return; if (going) { e.preventDefault(); return; }
    const house = a.matches('.golink') ? d.querySelector('.bld.here') : a.matches('.nx-go') ? d.querySelector('.nextdoor .bld') : a.closest('.bld') || a.closest('.row a,.mini'), r = a.getBoundingClientRect(), W = innerWidth, H = innerHeight;
    if (!house) { save(sessionStorage, 'ys-in', JSON.stringify({ t: Date.now(), c: [Math.max(0, r.top), Math.max(0, W - r.right), Math.max(0, H - r.bottom), Math.max(0, r.left)].map(Math.round) })); return; }
    const door = house.querySelector('.door'), b = house.getBoundingClientRect(), g = door ? door.getBoundingClientRect() : { left: b.left + b.width * .74, top: b.top + b.height * .72, width: b.width * .12, height: b.height * .2 };
    if (g.left + g.width < 0 || g.left > W || g.top > H || g.top + g.height < 0) return;                       // the door is out of sight: just go
    e.preventDefault(); going = 1; d.dispatchEvent(new CustomEvent('ys-door')); save(sessionStorage, 'ys-in', JSON.stringify({ t: Date.now() + 900, door: 1 }));
    const room = house.closest('.stick') || house.closest('section,.nextdoor') || house, q = room.getBoundingClientRect(), x = g.left + g.width / 2, y = g.top + g.height / 2, s = Math.min(14, Math.max(W / g.width, H / g.height) * 1.15), dark = d.createElement('div');
    house.classList.add('open'); room.classList.add('going'); room.style.transformOrigin = `${x - q.left}px ${y - q.top}px`; dark.className = 'indoors'; d.body.append(dark);
    room.animate([{ transform: 'none' }, { transform: `translate(${W / 2 - x}px,${H / 2 - y}px) scale(${s})` }], { duration: 760, delay: 140, easing: 'cubic-bezier(.6,0,.75,.4)', fill: 'both' });
    dark.animate([{ opacity: 0 }, { opacity: 0, offset: .55 }, { opacity: 1 }], { duration: 760, delay: 140, fill: 'both' }).finished.then(() => { location.href = u.href; });
  });
  addEventListener('pageshow', () => { going = 0; d.querySelectorAll('.indoors').forEach(x => x.remove()); d.querySelectorAll('.going').forEach(x => { x.classList.remove('going'); x.getAnimations().forEach(n => n.cancel()); }); d.querySelectorAll('.bld.open').forEach(x => x.classList.remove('open')); });
  // The business name: typed once, filled in everywhere after that. It stays on this device.
  const F = '#mk-n,.s-yours [name=n],.yours [name=n],.plot [name=n],#q [name=n],#company'; let name = ''; try { name = localStorage.getItem('ys-name') || ''; } catch { /* storage is off */ }
  d.addEventListener('input', e => { if (e.isTrusted && e.target.matches?.(F)) save(localStorage, 'ys-name', e.target.value.trim().slice(0, 40)); });
  if (name) d.querySelectorAll(F).forEach(i => { if (!i.value) { i.value = name; i.dispatchEvent(new Event('input', { bubbles: true })); } });
})();
