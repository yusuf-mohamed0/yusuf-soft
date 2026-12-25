// Puts the hand-drawn street together. The drawings come from src/scenery.py, src/cut.py cuts them out and measures where each shop window, sign and door is (src/scene/scene.json).
import fs from 'node:fs';
const SC = JSON.parse(fs.readFileSync(new URL('./scene/scene.json', import.meta.url))), DRAFT = process.env.YS_DRAFT;
export const drawn = n => { if (SC[n]) return SC[n]; if (DRAFT) return SC[Object.keys(SC).find(k => SC[k].glass)]; throw new Error(`No drawing for "${n}". Run src/scenery.py ${n}, then src/cut.py`); };
const file = n => SC[n] ? n : Object.keys(SC).find(k => SC[k].glass);
export const pic = (h, n, cls = '', lazy = true) => { const s = drawn(n); return `<img class="${cls}" src="${h.asset(`scene/${file(n)}.webp`)}" alt="" width="${s.w}" height="${s.h}"${lazy ? ' loading="lazy"' : ''} decoding="async" draggable="false">`; };
// One building: the drawing, then the sign, the glass and the door laid exactly over their drawn places.
export const vars = (h, n) => { const s = drawn(n), v = (k, [x, y, w, hh]) => `--${k}x:${x}%;--${k}y:${y}%;--${k}w:${w}%;--${k}h:${hh}%`, [x, y, w, hh] = s.door; return `${v('g', s.glass)};${v('s', s.sign)};${v('d', s.door)};--dbs:${(1e4 / w).toFixed(1)}% ${(1e4 / hh).toFixed(1)}%;--dbp:${(100 * x / (100 - w)).toFixed(2)}% ${(100 * y / (100 - hh)).toFixed(2)}%;--art:url(scene/${file(n)}.webp)`; };
export const door = '<span class="door" aria-hidden="true"></span>';
