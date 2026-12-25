// How the site feels under the hand: the drawn pointer, and work that cannot be lifted off the page.
(() => {
  const d = document, root = d.documentElement, ar = root.lang === 'ar', base = new URL('.', d.currentScript.src).href, still = matchMedia('(prefers-reduced-motion:reduce)').matches, mouse = matchMedia('(hover:hover) and (pointer:fine)').matches;
  // ---------- the yellow dot that follows the drawn arrow ----------
  if (mouse && !still) {
    const dot = d.createElement('i'); dot.className = 'dot'; dot.setAttribute('aria-hidden', 'true'); d.body.append(dot); let x = -99, y = -99, X = -99, Y = -99, run = 0;
    const go = () => { x += (X - x) * .2; y += (Y - y) * .2; dot.style.translate = `${x}px ${y}px`; run = Math.abs(X - x) + Math.abs(Y - y) > .4 ? requestAnimationFrame(go) : 0; };
    addEventListener('pointermove', e => { if (x < 0) { x = e.clientX; y = e.clientY; } X = e.clientX; Y = e.clientY; const o = e.target.closest?.('a,button,label,summary,select,.bld'), i = e.target.closest?.('input:not([type=radio],[type=checkbox]),textarea,iframe'); dot.classList.toggle('big', !!o); dot.classList.toggle('off', !!i); if (!run) run = requestAnimationFrame(go); }, { passive: true });
    root.addEventListener('pointerleave', () => dot.classList.add('off'));
  }
  // A pressed button gives a little under the finger. Nothing is ever drawn over the page at the press (the owner's decision, 2026-12-25).
  if (!still) d.addEventListener('pointerdown', e => { if (e.button) return; const el = e.target.closest?.('.btn,button,.ic,.dk-q,[data-idea]'); if (el && !el.matches('.toy')) el.animate([{ scale: 1 }, { scale: .96, offset: .3 }, { scale: 1 }], 220); }, { passive: true });
  // ---------- looking is free, taking is not ----------
  const mine = e => e.target.closest?.('input,textarea,#out,.may,a[href^="mailto:"]'), note = d.createElement('div'); note.className = 'nocopy'; note.setAttribute('role', 'status'); d.body.append(note); let hide;
  const no = () => { note.textContent = ar ? 'الفُرجة ببلاش. لو عجبك، نعمل لك أحسن منه.' : 'Looking is free. If you like it, we’ll make you a better one.'; note.classList.add('on'); clearTimeout(hide); hide = setTimeout(() => note.classList.remove('on'), 2600); };
  for (const n of ['contextmenu', 'copy', 'cut']) d.addEventListener(n, e => { if (mine(e) || (n !== 'contextmenu' && getSelection().anchorNode?.parentElement?.closest('#out,.may'))) return; e.preventDefault(); no(); });
  d.addEventListener('dragstart', e => { if (!mine(e)) e.preventDefault(); });
  d.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && ['s', 'u'].includes(e.key.toLowerCase())) { e.preventDefault(); no(); } });
})();
