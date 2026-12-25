// Work that cannot be lifted off the page.
(() => {
  const d = document, ar = d.documentElement.lang === 'ar';
  // The pointer is the visitor's own, and nothing moves or is drawn at a press or under the mouse (the owner's decision, 2026-12-26).
  // ---------- looking is free, taking is not ----------
  const mine = e => e.target.closest?.('input,textarea,#out,.may,a[href^="mailto:"]'), note = d.createElement('div'); note.className = 'nocopy'; note.setAttribute('role', 'status'); d.body.append(note); let hide;
  const no = () => { note.textContent = ar ? 'الفُرجة ببلاش. لو عجبك، نعمل لك أحسن منه.' : 'Looking is free. If you like it, we’ll make you a better one.'; note.classList.add('on'); clearTimeout(hide); hide = setTimeout(() => note.classList.remove('on'), 2600); };
  for (const n of ['contextmenu', 'copy', 'cut']) d.addEventListener(n, e => { if (mine(e) || (n !== 'contextmenu' && getSelection().anchorNode?.parentElement?.closest('#out,.may'))) return; e.preventDefault(); no(); });
  d.addEventListener('dragstart', e => { if (!mine(e)) e.preventDefault(); });
  d.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && ['s', 'u'].includes(e.key.toLowerCase())) { e.preventDefault(); no(); } });
})();
