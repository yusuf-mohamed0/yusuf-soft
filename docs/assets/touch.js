// How the site feels under the hand: the drawn pointer, an answer to every press, and work that cannot be lifted off the page.
(() => {
  const d = document, root = d.documentElement, ar = root.lang === 'ar', base = new URL('.', d.currentScript.src).href, still = matchMedia('(prefers-reduced-motion:reduce)').matches, mouse = matchMedia('(hover:hover) and (pointer:fine)').matches;
  // ---------- the yellow dot that follows the drawn arrow ----------
  if (mouse && !still) {
    const dot = d.createElement('i'); dot.className = 'dot'; dot.setAttribute('aria-hidden', 'true'); d.body.append(dot); let x = -99, y = -99, X = -99, Y = -99, run = 0;
    const go = () => { x += (X - x) * .2; y += (Y - y) * .2; dot.style.translate = `${x}px ${y}px`; run = Math.abs(X - x) + Math.abs(Y - y) > .4 ? requestAnimationFrame(go) : 0; };
    addEventListener('pointermove', e => { if (x < 0) { x = e.clientX; y = e.clientY; } X = e.clientX; Y = e.clientY; const o = e.target.closest?.('a,button,label,summary,select,.bld'), i = e.target.closest?.('input:not([type=radio],[type=checkbox]),textarea,iframe'); dot.classList.toggle('big', !!o); dot.classList.toggle('off', !!i); if (!run) run = requestAnimationFrame(go); }, { passive: true });
    root.addEventListener('pointerleave', () => dot.classList.add('off'));
  }
  // ---------- every kind of thing answers a press in its own way ----------
  const ACT = [
    ['.toy', 0], ['.bld', 'art/tri1', 'shards'], ['.dk-q,[href*="/quote/"],[href$="quote/"]', 'scene/paperq', 'fly'], ['[href*="wa.me"],[href*="signal.me"],[href^="mailto:"]', 'art/rocket', 'launch'], ['[data-idea],.bagchip', 'art/bulb', 'pop'],
    ['.qk label,input[type=checkbox],input[type=radio]', 0, 'stamp', '✓'], ['[data-hard]', 'scene/burst', 'burst'], ['.win button,.visit button', 'art/window', 'pop'], ['.golink,[href*="/work/"]', 'art/tri1', 'shards'], ['.btn', 'scene/burst', 'burst'], ['summary,select,.menu-btn', 'art/tri4', 'spin'], ['.hood button', 'art/whoosh', 'dash'], ['button', 'scene/burst', 'burst'], ['nav a,a', 'art/stroke', 'strike'], ['input,textarea,iframe,dialog', 0],
  ];
  const MOVE = {
    pop: [[{ transform: 'translate(-50%,-30%) scale(.2) rotate(-20deg)', opacity: 1 }, { transform: 'translate(-50%,-150%) scale(1.1) rotate(8deg)', opacity: 1, offset: .55 }, { transform: 'translate(-50%,-175%) scale(.9) rotate(-4deg)', opacity: 0 }], 700, 84],
    fly: [[{ transform: 'translate(-50%,-50%) scale(.3) rotate(-30deg)', opacity: 1 }, { transform: 'translate(-50%,-130%) scale(1) rotate(10deg)', opacity: 1, offset: .5 }, { transform: 'translate(-20%,-300%) scale(.7) rotate(40deg)', opacity: 0 }], 800, 110],
    launch: [[{ transform: 'translate(-50%,-40%) scale(.5)', opacity: 1 }, { transform: 'translate(-60%,-30%) scale(.8)', opacity: 1, offset: .25 }, { transform: 'translate(180%,-420%) scale(1)', opacity: 0 }], 850, 90],
    burst: [[{ transform: 'translate(-50%,-50%) scale(.25)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(1.1) rotate(12deg)', opacity: 1, offset: .5 }, { transform: 'translate(-50%,-50%) scale(1.45) rotate(18deg)', opacity: 0 }], 480, 150],
    splat: [[{ transform: 'translate(-50%,-50%) scale(.1)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1, offset: .2 }, { transform: 'translate(-50%,-46%) scale(1.03)', opacity: 0 }], 900, 96],
    strike: [[{ transform: 'translate(-50%,-50%) scaleX(0)', opacity: 1 }, { transform: 'translate(-50%,-50%) scaleX(1)', opacity: 1, offset: .45 }, { transform: 'translate(-50%,-50%) scaleX(1.1)', opacity: 0 }], 520, 130],
    spin: [[{ transform: 'translate(-50%,-50%) scale(.3) rotate(0)', opacity: 1 }, { transform: 'translate(-50%,-140%) scale(1) rotate(260deg)', opacity: 0 }], 620, 44],
    dash: [[{ transform: 'translate(-120%,-50%) scale(.6)', opacity: 0 }, { transform: 'translate(-50%,-60%) scale(1)', opacity: 1, offset: .4 }, { transform: 'translate(60%,-60%) scale(1)', opacity: 0 }], 520, 90],
    flip: [[{ transform: 'translate(-50%,-50%) rotateY(90deg)', opacity: 1 }, { transform: 'translate(-50%,-130%) rotateY(0)', opacity: 1, offset: .5 }, { transform: 'translate(-50%,-160%) rotateY(-90deg)', opacity: 0 }], 700, 0],
    stamp: [[{ transform: 'translate(-50%,-50%) scale(3) rotate(-24deg)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1) rotate(-10deg)', opacity: 1, offset: .35 }, { transform: 'translate(-50%,-50%) scale(1) rotate(-10deg)', opacity: 0 }], 650, 0],
  };
  const put = (x, y, src, kind, word, extra) => { const [k, t, w] = MOVE[kind], e = d.createElement(src ? 'img' : 'b'); e.className = 'tap' + (word ? ' tapw' : ''); e.setAttribute('aria-hidden', 'true'); if (src) { e.alt = ''; e.src = `${base}${src}.webp`; e.style.width = w + 'px'; } else e.textContent = word; e.style.left = x + 'px'; e.style.top = y + 'px'; if (extra) Object.assign(e.style, extra); (d.querySelector('dialog[open]') || d.body).append(e); e.animate(k, { duration: t, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' }).finished.finally(() => e.remove()); };
  const shards = (x, y) => ['tri1', 'tri2', 'tri3', 'tri4', 'tri1', 'tri2'].forEach((n, i) => { const e = d.createElement('img'), a = i / 6 * 6.28 + .4, r = 70 + i % 3 * 22; e.className = 'tap'; e.alt = ''; e.setAttribute('aria-hidden', 'true'); e.src = `${base}art/${n}.webp`; e.style.cssText = `width:${20 + i % 3 * 8}px;left:${x}px;top:${y}px`; d.body.append(e); e.animate([{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * r}px),calc(-50% + ${Math.sin(a) * r}px)) rotate(${i * 90}deg)`, opacity: 0 }], { duration: 640, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'forwards' }).finished.finally(() => e.remove()); });
  if (!still) { [...new Set(ACT.filter(a => a[1]).map(a => a[1])), 'scene/splat'].forEach(s => { new Image().src = `${base}${s}.webp`; });
    d.addEventListener('pointerdown', e => { if (e.button) return; const t = e.target; let hit; for (const a of ACT) { const el = t.closest?.(a[0]); if (el) { hit = [a, el]; break; } }
      if (!hit) return put(e.clientX, e.clientY, 'scene/splat', 'splat', '', { rotate: `${Math.random() * 360}deg` }); const [[, src, kind, word], el] = hit; if (el.matches('.btn,button,.ic,.dk-q,[data-idea]') && !el.matches('.toy')) el.animate([{ scale: 1 }, { scale: .93, offset: .3 }, { scale: 1.03, offset: .7 }, { scale: 1 }], 320); if (kind) kind === 'shards' ? shards(e.clientX, e.clientY) : put(e.clientX, e.clientY, src, kind, word); }, { passive: true }); }
  // ---------- looking is free, taking is not ----------
  const mine = e => e.target.closest?.('input,textarea,#out,.may,a[href^="mailto:"]'), note = d.createElement('div'); note.className = 'nocopy'; note.setAttribute('role', 'status'); d.body.append(note); let hide;
  const no = () => { note.textContent = ar ? 'الفُرجة ببلاش. لو عجبك، نعمل لك أحسن منه.' : 'Looking is free. If you like it, we’ll make you a better one.'; note.classList.add('on'); clearTimeout(hide); hide = setTimeout(() => note.classList.remove('on'), 2600); };
  for (const n of ['contextmenu', 'copy', 'cut']) d.addEventListener(n, e => { if (mine(e) || (n !== 'contextmenu' && getSelection().anchorNode?.parentElement?.closest('#out,.may'))) return; e.preventDefault(); no(); });
  d.addEventListener('dragstart', e => { if (!mine(e)) e.preventDefault(); });
  d.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && ['s', 'u'].includes(e.key.toLowerCase())) { e.preventDefault(); no(); } });
})();
