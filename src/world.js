// The home page scene: the founder portrait, cut into solid pieces that come apart and lock together as you scroll.
// Colour fields and words are ordinary HTML. This canvas floats between them.
import { Color, CircleGeometry, Scene, PerspectiveCamera, WebGLRenderer, Group, Mesh, Shape, Path, ExtrudeGeometry, PlaneGeometry, ShapeGeometry, TubeGeometry, CatmullRomCurve3, Vector3,
  MeshBasicMaterial, ShadowMaterial, DirectionalLight, TextureLoader, SRGBColorSpace, PCFShadowMap } from 'three';
import PIECES from './world/pieces.json';
import CAST from './cast/cast.json';

const d = document, root = d.documentElement, canvas = d.querySelector('#world');
const INK = 0x141212, SUN = 0xFDBE14, WHITE = 0xffffff, DIR = root.dir === 'rtl' ? -1 : 1;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t), out3 = t => 1 - (1 - t) ** 3;
const base = new URL('.', d.currentScript.src).href;

const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFShadowMap;
const scene = new Scene(), VH = 10, FOV = 28, camera = new PerspectiveCamera(FOV, 1, 1, 60), DIST = VH / 2 / Math.tan(FOV * Math.PI / 360);
camera.position.z = DIST;
const sun = new DirectionalLight(0xffffff, 1); sun.position.set(-5, 8, 14); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 7; sun.shadow.bias = -.002;
Object.assign(sun.shadow.camera, { near: 1, far: 40, left: -14, right: 14, top: 9, bottom: -9 }); scene.add(sun);
const wall = new Mesh(new PlaneGeometry(60, 30), new ShadowMaterial({ opacity: .2 })); wall.position.z = -1.6; wall.receiveShadow = true; scene.add(wall);

const tl = new TextureLoader(), tex = async u => { const t = await tl.loadAsync(u); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; };
const flat = c => new MeshBasicMaterial({ color: c });
const solid = (shapes, depth, mats) => { const g = new ExtrudeGeometry(shapes, { depth, bevelEnabled: false }); g.translate(-.5, -.5, -depth / 2); const m = new Mesh(g, mats); m.castShadow = true; return m; };
const toShape = s => { const r = new Shape(); s.p.forEach(([x, y], i) => i ? r.lineTo(x, y) : r.moveTo(x, y)); r.holes = s.h.map(h => { const q = new Path(); h.forEach(([x, y], i) => i ? q.lineTo(x, y) : q.moveTo(x, y)); return q; }); return r; };
const rounded = (w, h, r) => { const s = new Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };

// Each node is a Group whose child is one unit tall (or drawn in portrait units for the figure set).
const nodes = {}, node = n => { const g = new Group(); g.visible = false; scene.add(g); return nodes[n] = g; };
const SIDE = { window: SUN, tri2: INK, tri4: INK, tri1: 0xD99E00, tri3: 0xD99E00, mug: 0xD99E00 };
async function piece(name, depth) {
  const P = PIECES[name], map = await tex(`${base}world/${name}.webp`);
  const m = solid(P.shapes.map(toShape), 1, [new MeshBasicMaterial({ map }), flat(SIDE[name] ?? INK)]);
  m.scale.set(P.a, 1, depth); return m;
}

// The scribble, traced from the portrait. `k` straightens it into one clear line.
const SCRIB = [[50, 382], [62, 360], [98, 322], [150, 280], [205, 250], [250, 239], [267, 249], [256, 272], [212, 316], [150, 366], [112, 406], [98, 430], [110, 438], [136, 422], [168, 392], [190, 381], [193, 394], [168, 432], [140, 482], [131, 545]];
const scribMat = flat(INK); let scrib, scribK = -1;
function drawScribble(k) {
  if (Math.abs(k - scribK) < .002) return; scribK = k;
  const n = SCRIB.length - 1, pts = SCRIB.map(([x, y], i) => new Vector3(mix((x - 158) / 306, (i / n - .5) * 1.5, k), mix((392 - y) / 306, 0, k), mix(Math.sin(i * 1.7) * .07, 0, k)));
  const g = new TubeGeometry(new CatmullRomCurve3(pts), 150, mix(.0105, .016, k), 10);
  if (scrib.geometry) scrib.geometry.dispose(); scrib.geometry = g;
}

// The mark: same three polygons as src/brand.py.
function joint(w = 21, len = 49, seam = 4) {
  const D = [270, 30, 150].map(a => [Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180)]), r = seam / 2, side = 2 * Math.sqrt(3) * r, s60 = Math.sin(Math.PI / 3);
  return D.map((v, k) => { const p = D[(k + 2) % 3], n = [v[1], -v[0]], m = [n[0] * r, n[1] * r], o = [m[0] - v[0] * side / 2, m[1] - v[1] * side / 2], g = seam / s60, a = [o[0] + v[0] * g, o[1] + v[1] * g], cut = w / s60;
    return { v, pts: [a, [o[0] + v[0] * len, o[1] + v[1] * len], [o[0] + v[0] * len + n[0] * w, o[1] + v[1] * len + n[1] * w], [a[0] + p[0] * cut, a[1] + p[1] * cut]].map(([x, y]) => [x / 88, y / 88]) }; });
}

// ---------- layout: where every piece sits at each stop ----------
const S = 1 / 1312; let V = {}, HOME = {};
function size() {
  const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  const a = w / h; V = { a, w: VH * a, narrow: a < .95 };
  const k = V.k = Math.min(V.w * (V.narrow ? 1.22 : .48), VH * (V.narrow ? .72 : .98));         // width of the whole portrait in scene units
  const cy = V.narrow ? -.02 * VH : -VH / 2 + k * (1192 / 1312) * .5 - .05 * k;
  const at = (n, dx = 0, dy = 0, z = 0) => { const P = PIECES[n]; return { x: (P.x - .5) * k + dx, y: cy + (.5 - P.y) * k * (1192 / 1312) + dy, z, s: P.w * k / P.a }; };
  const e = V.narrow ? 0 : clamp((V.w - k * 1.15) / 2, 0, 2.6);
  const up = V.narrow ? 0 : clamp((1.65 - a) * 5, 0, 1.7);         // squarer screens: lift the floating things clear of the words
  HOME = { k, cy, figure: at('figure'), bulb: { ...at('bulb', -e * .8, V.narrow ? -.1 : -.2, .9), rz: 0 }, window: { ...at('window', V.narrow ? -.1 : e * .3, V.narrow ? .3 : -1.05 + up * .6, .6), rz: .19 }, rocket: at('rocket', V.narrow ? -.55 : e * 1.05, V.narrow ? .2 : .35 + up, 1.3),
    tri1: at('tri1', e * 1.25, V.narrow ? .1 : -1.45 + up, .4), tri2: at('tri2', -e * .35, V.narrow ? 0 : .1, 1.2), tri3: at('tri3', -e * 1.1, -.4 + up, -.5), tri4: at('tri4', e * 1.4, V.narrow ? -.6 : 1.45, 1),
    scribble: { x: (158 / 1312 - .5) * k - e * .9, y: cy + (.5 - 392 / 1192) * k * (1192 / 1312) - (V.narrow ? -.2 : .95 - up), z: .2, s: 306 * S * k } };
}
// One day with the founder: the yellow disc from the portrait rises, peaks, becomes the moon and rises again. Light and shadows follow it.
const DAY = { understand: { d: [.86, -.28, .5], c: SUN, l: [9, 3.5], o: .24 }, plan: { d: [.5, .3, .62], c: WHITE, l: [0, 12], o: .2 }, build: { d: [.52, .2, .8], c: SUN, l: [-7, 7], o: .3 }, check: { d: [.14, -.3, .5], c: SUN, l: [-9, 3], o: .24 }, handover: { d: [.5, .06, .86], c: WHITE, l: [-3, 10], o: .2 }, lock: { d: [.6, .04, .74], c: SUN, l: [-5, 8], o: .3 } }, NOON = { l: [-5, 8], o: .2 };
const NAMES = ['disc', 'figure', 'window', 'phone', 'bulb', 'rocket', 'scribble', 'tri1', 'tri2', 'tri3', 'tri4', 'bar0', 'bar1', 'bar2', 'understand', 'plan', 'build', 'check', 'handover', 'hello'];
const WHO = { understand: 'understand', plan: 'plan', build: 'build', check: 'check', handover: 'handover', lock: 'hello' };   // stage: the founder drawing shown there
const AWAY = { disc: [.6, -2.4], understand: [.6, -2.2], plan: [.6, -2.2], build: [.6, -2.2], check: [.6, -2.2], handover: [.6, -2.2], hello: [.6, -2.2], figure: [0, -1.7], window: [1.5, .5], phone: [1.5, -.9], bulb: [-1.4, 1.2], rocket: [1.4, 1.3], scribble: [-1.6, .3], tri1: [1.4, .7], tri2: [-1.4, .1], tri3: [-1.5, -.6], tri4: [1.4, -.5], bar0: [0, -2], bar1: [1.6, 1.4], bar2: [-1.6, 1.4] };
const Z = { x: 0, y: 0, z: 0, s: 1, rx: 0, ry: 0, rz: 0 };
// Positions are fractions of half the screen. Text sits at the reading side, objects at the other.
const put = (x, y, s, o = {}) => ({ ...Z, x: (V.narrow ? 0 : x * DIR) * V.w / 2, y: (V.narrow ? y * .5 + .3 : y) * VH / 2, s: (V.narrow ? Math.min(s, V.w / VH * .84 * (o.fit ?? 1)) : Math.min(s, V.w / VH * .56 * (o.fit ?? 1))) * VH, ...o });
const loose = (n, x, y, s, rz, z = 0) => ({ ...Z, x: x * DIR * V.w / 2, y: y * VH / 2, s: s * VH, rz, z });
function pose(stage, n) {
  const st = stage.kind, i = stage.i, off = () => { const p = HOME[n] || { s: 3 }; const near = st === 'hero' || (st === 'work' && !i), ax = near ? AWAY[n][0] : Math.abs(AWAY[n][0]) * DIR;   // after the opening, pieces enter and leave on the picture side, never across the words
    return { ...Z, ...p, x: ax * V.w / 2, y: AWAY[n][1] * VH / 2, ry: 1.2 * Math.sign(ax), off: true }; };
  if (st === 'hero') return HOME[n] ? { ...Z, ...HOME[n] } : off();
  if (n === 'disc' && DAY[st]) { const [x, y, s] = DAY[st].d; return V.narrow ? { ...Z, x: (x - .5) * V.w * .5, y: VH * .1, z: -1.2, s: Math.min(s * VH, V.w * .8) } : { ...Z, x: x * DIR * V.w / 2, y: y * VH / 2, z: -1.2, s: s * VH }; }
  if (st === 'work') {
    if (n === 'window') return put(.37, V.narrow ? .12 : -.02, .72, { ry: -.2 * DIR + Math.PI * 2 * i, rx: .04, rz: .025 * (i % 2 ? 1 : -1), fit: V.narrow ? .92 : 1 });
    if (n === 'phone' && stage.phone) return put(.71, -.3, V.narrow ? .3 : .52, { z: 1.7, ry: -.34 * DIR, rz: -.05 * DIR, fit: 5, ...(V.narrow && { x: V.w * .27 * DIR, y: VH * .05 }) });
    if (n === 'phone') return { ...off(), s: 4 };
    const L = { tri1: [.93, .72, .13], tri2: [.02, -.76, .1], tri3: [.12, .82, .15], tri4: [.97, -.84, .12] }[n];
    if (L && !V.narrow) return loose(n, ...L, i * 1.3 + 1, n === 'tri2' ? 1.5 : -.6);
  }
  if (WHO[st] === n) { const c = CAST[n], s = Math.min(V.narrow ? .6 : .88, V.w / VH * (V.narrow ? .94 : .5) / c.a); return { ...Z, x: V.narrow ? 0 : .5 * DIR * V.w / 2, y: VH * ((V.narrow ? -.25 : -.55) + s / 2), s: s * VH, ry: -.12 * DIR }; }
  const prop = (x, y, s, o) => V.narrow ? loose(n, x > .5 ? .66 : -.62, .6, s * .42, 0, 1) : { ...loose(n, x, y, s, 0, 1), ...o };
  if (st === 'understand' && n === 'scribble') return prop(.08, .4, .3, {});
  if (st === 'plan' && n === 'bulb') return V.narrow ? off() : prop(-.12, .48, .27, { ry: -.3 * DIR });
  if (st === 'build' && n === 'window') return V.narrow ? off() : prop(-.12, .42, .24, { ry: Math.PI * 8 - .3 * DIR });
  if (st === 'handover' && n === 'rocket') return prop(.86, .3, .42, { ry: -.3 * DIR, z: -.8 });
  if (st === 'handover' && n[0] === 't') { const j = +n[3]; return loose(n, V.narrow ? -.5 + j * .1 : .16 - j * .03, (V.narrow ? .1 : -.55) - j * .1, .17 - j * .02, j * 1.9, -.4); }
  if (st === 'lock' && n.startsWith('bar')) return prop(V.narrow && DIR > 0 ? .9 : -.16, .5, .2, { ry: -.3 * DIR });
  return off();
}

// ---------- scroll ----------
const stages = [...d.querySelectorAll('[data-stage]')].map((el, k) => ({ el, k, kind: el.dataset.stage, i: +el.dataset.i || 0, phone: el.dataset.phone, shot: el.dataset.shot }));
const lids = [...d.querySelectorAll('.lid')]; let rects = [];
const measure = () => { rects = stages.map(s => { const r = s.el.getBoundingClientRect(); return [r.top + scrollY, r.height]; }); };
function where() {                                                            // position along the stops: 2.4 = 40% of the way from stop 2 to 3
  const mid = scrollY + innerHeight / 2; let k = 0; while (k < rects.length - 1 && mid >= rects[k + 1][0]) k++;
  const t = clamp((mid - rects[k][0]) / rects[k][1]); return { s: Math.min(k + clamp((t - .5) / .5), stages.length - 1), k, t };
}
const ptr = { x: 0, y: 0, tx: 0, ty: 0 }; addEventListener('pointermove', e => { ptr.tx = e.clientX / innerWidth * 2 - 1; ptr.ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });

// ---------- screens ----------
const shots = {}; let screen, phoneScreen, shown = '', phoneShown = '';
const load = (src, aspect) => { const e = shots[src] ??= { p: tex(src).then(t => { const a = t.image.width / t.image.height; if (a > aspect) { t.repeat.x = aspect / a; t.offset.x = (1 - t.repeat.x) / 2; } else { t.repeat.y = a / aspect; t.offset.y = 1 - t.repeat.y; } e.t = t; }).catch(() => { e.bad = true; }) }; return e; };
const want = (src, mesh, aspect) => {
  if (!src) return; const e = load(src, aspect); if (e.t && mesh.material.map !== e.t) { mesh.material.map = e.t; mesh.material.color.set(WHITE); mesh.material.needsUpdate = true; } return e.t;
};

// ---------- sound, only after the visitor turns it on ----------
let ac, scratch; const btn = d.querySelector('#sound');
function voice() {
  ac = new AudioContext(); const len = ac.sampleRate, b = ac.createBuffer(1, len, len), x = b.getChannelData(0); for (let i = 0; i < len; i++) x[i] = Math.random() * 2 - 1;
  const n = ac.createBufferSource(); n.buffer = b; n.loop = true; const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2600; f.Q.value = .8; scratch = ac.createGain(); scratch.gain.value = 0; n.connect(f).connect(scratch).connect(ac.destination); n.start(); voice.noise = b;
}
const on = () => ac && ac.state === 'running' && btn.getAttribute('aria-pressed') === 'true';
function knock(f, v = .3) { if (!on()) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = 'triangle'; o.frequency.setValueAtTime(f * 1.7, t); o.frequency.exponentialRampToValueAtTime(f, t + .04); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + .22); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .25); }
function rush() { if (!on()) return; const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime; n.buffer = voice.noise; n.loop = true; f.type = 'lowpass'; f.frequency.setValueAtTime(200, t); f.frequency.exponentialRampToValueAtTime(1800, t + .6); f.frequency.exponentialRampToValueAtTime(120, t + 1.6); g.gain.setValueAtTime(.001, t); g.gain.exponentialRampToValueAtTime(.22, t + .5); g.gain.exponentialRampToValueAtTime(.001, t + 1.7); n.connect(f).connect(g).connect(ac.destination); n.start(t); n.stop(t + 1.8); }
btn?.addEventListener('click', async () => { const v = btn.getAttribute('aria-pressed') !== 'true'; if (!ac) voice(); await ac[v ? 'resume' : 'suspend'](); btn.setAttribute('aria-pressed', v); btn.textContent = v ? btn.dataset.on : btn.dataset.off; knock(320); });

// ---------- frame ----------
let cur, last = 0, birth = 0, slow = 0, frames = 0, stop = -1, locked = 0, ratio = Math.min(devicePixelRatio, 2);
function frame(now) {
  requestAnimationFrame(frame);
  const hidden = lids.some(l => { const r = l.getBoundingClientRect(); return r.top <= 0 && r.bottom >= innerHeight; }); if (hidden) { last = now; return; }
  const dt = Math.min((now - last) / 1000, .1); last = now; if (!birth) birth = now;
  const W = where(); cur = cur === undefined || Math.abs(W.s - cur) > 2.5 ? W.s : mix(cur, W.s, 1 - Math.exp(-dt * 7));
  const k = Math.min(Math.floor(cur), stages.length - 1), f = cur - k, A = stages[k], B = stages[Math.min(k + 1, stages.length - 1)], T = now / 1000, open = clamp((now - birth) / 1700);
  ptr.x = mix(ptr.x, ptr.tx, 1 - Math.exp(-dt * 5)); ptr.y = mix(ptr.y, ptr.ty, 1 - Math.exp(-dt * 5));
  NAMES.forEach((n, j) => {
    const g = nodes[n]; if (!g) return; const p = pose(A, n), q = pose(B, n); if (p.off && q.off) { g.visible = false; return; } g.visible = true;
    const lag = (j % 5) / 5 * .3, e = ease(clamp(f * 1.3 - lag)); const v = {}; for (const c in Z) v[c] = mix(p[c], q[c], e);
    if (open < 1 && A.kind === 'hero') { const o = out3(clamp(open * 1.6 - j / NAMES.length * .6)), h = AWAY[n]; if (n === 'figure') v.y -= (1 - o) * 4; else { v.x += h[0] * V.w * .4 * (1 - o); v.y += h[1] * 4 * (1 - o); v.rz += (1 - o) * 2.4 * (j % 2 ? 1 : -1); } }
    const calm = n === 'figure' || CAST[n] || n.startsWith('bar') ? .25 : 1; v.y += Math.sin(T * .9 + j * 1.9) * .07 * calm; v.rz += Math.sin(T * .7 + j) * .02 * calm;
    v.ry += ptr.x * .16 * (n === 'figure' || CAST[n] ? .45 : 1); v.rx += ptr.y * .1 * (n === 'figure' || CAST[n] ? .3 : 1);
    if (n === 'rocket') { if (A.kind === 'handover') { const u = ease(clamp((stages[W.k].kind === 'handover' ? W.t - .3 : 0) / .7)); v.y += u * VH * .28; v.x += u * V.w * .07; v.x += Math.sin(T * 31) * .025; v.y += Math.cos(T * 37) * .025; } }
    g.position.set(v.x, v.y, v.z); g.rotation.set(v.rx, v.ry, v.rz); g.scale.setScalar(v.s);
  });
  const da = DAY[A.kind] || NOON, db = DAY[B.kind] || NOON, dl = ease(f); sun.position.set(mix(da.l[0], db.l[0], dl) * DIR, mix(da.l[1], db.l[1], dl), 14); wall.material.opacity = mix(da.o, db.o, dl);
  if (nodes.disc) nodes.disc.children[0].material.color.set(da.c ?? db.c ?? SUN).lerp(tint.set(db.c ?? da.c ?? SUN), dl);
  // window screen changes while its face is turned away
  const near = f > .5 ? B : A, scr = near.kind === 'work' ? near : null, face = Math.cos(nodes.window.rotation.y);
  const target = scr ? scr.shot : ''; [A, B, stages[k + 2]].forEach(s => s?.shot && (load(s.shot, 1.5), s.phone && load(s.phone, 390 / 844)));
  if (target !== shown && (face < 0 || Math.abs(cur - W.s) < .02 || shown === '' || !target)) { if (!target) { screen.visible = false; shown = ''; } else if (want(target, screen, 1.5)) { screen.visible = true; shown = target; } }
  if (scr?.phone && scr.phone !== phoneShown && want(scr.phone, phoneScreen, 390 / 844)) phoneShown = scr.phone;
  // scribble becomes a line
  const us = stages[W.k], uk = us.kind === 'understand' ? ease(clamp((W.t - .3) / .45)) : W.k > (stages.find(s => s.kind === 'understand')?.k ?? 99) ? 1 : 0, was = scribK; if (nodes.scribble.visible) drawScribble(mix(Math.max(0, scribK), uk, 1 - Math.exp(-dt * 8)));
  if (scratch) scratch.gain.setTargetAtTime(on() ? clamp(Math.abs(scribK - was) * 6, 0, .16) : 0, ac.currentTime, .05);
  // three bars lock
  const lk = us.kind === 'lock' ? ease(clamp((W.t - .12) / .3)) : 0; bars.forEach((b, i) => { b.want = mix(b.want ?? 0, lk, 1 - Math.exp(-dt * 6)); const o = 1 - b.want, dly = o * (1 + i * .25); b.m.position.set(b.v[0] * dly * .75, b.v[1] * dly * .75, dly * (i - 1) * .6); b.m.rotation.z = dly * .9; });
  if (lk > .98 && bars[0].want > .97) { if (!locked) { locked = 1; [150, 190, 240].forEach((q, i) => setTimeout(() => knock(q, .4), i * 90)); } } else if (lk < .5) locked = 0;
  const fade = W.k ? 0 : 1 - clamp((W.t - .52) / .2); if (fade !== heroFade) heroText.forEach(e => { e.style.opacity = heroFade = fade; });
  if (W.k !== stop) { if (stop >= 0) { stages[W.k].kind === 'handover' ? rush() : knock(210 + W.k * 14, .16); } stop = W.k; }
  renderer.render(scene, camera);
  if (++frames > 30 && ratio > 1) { slow = mix(slow, dt, .05); if (slow > .026) { ratio = Math.max(1, ratio - .5); slow = .016; frames = 0; renderer.setPixelRatio(ratio); size(); } }
}

const tint = new Color(); let bars = [], heroFade = 1; const heroText = [...d.querySelectorAll('.hfoot .say')];
async function start() {
  const T = { bulb: .1, rocket: .1, tri1: .16, tri2: .16, tri3: .16, tri4: .16, window: .07 };
  const [fig, lap, mug, ...rest] = await Promise.all([piece('figure', .035), piece('laptop', .05), piece('mug', .2), ...Object.entries(T).map(([n, z]) => piece(n, z))]);
  const F = node('figure'); F.add(fig); const P = PIECES.figure, u = P.a / P.w;       // figure units per portrait width
  for (const [m, n, z] of [[lap, 'laptop', .07], [mug, 'mug', .06]]) { const q = PIECES[n], h = q.w / q.a * u; m.scale.set(h * q.a, h, n === 'mug' ? .05 : .025); m.position.set((q.x - P.x) * u, (P.y - q.y) * u * 1192 / 1312, z); F.add(m); }
  Object.keys(T).forEach((n, i) => node(n).add(rest[i]));
  const a = PIECES.window.a; screen = new Mesh(new PlaneGeometry(a * .905, .745), new MeshBasicMaterial({ color: WHITE })); screen.position.set(-a * .006, -.088, .037); screen.visible = false; nodes.window.add(screen);
  const ph = node('phone'), r = 390 / 844, body = new Mesh(new ExtrudeGeometry(rounded(r + .045, 1.045, .075), { depth: .06, bevelEnabled: false }), [flat(INK), flat(INK)]); body.position.z = -.06; body.castShadow = true;
  const sg = new ShapeGeometry(rounded(r, 1, .055), 8), uv = sg.attributes.uv, ps = sg.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, ps.getX(i) / r + .5, ps.getY(i) + .5); phoneScreen = new Mesh(sg, new MeshBasicMaterial({ color: WHITE })); phoneScreen.position.z = .004; ph.add(body, phoneScreen);
  node('disc').add(new Mesh(new CircleGeometry(.5, 96), new MeshBasicMaterial({ color: SUN })));
  scrib = new Mesh(undefined, scribMat); scrib.castShadow = true; node('scribble').add(scrib); drawScribble(0);
  bars = joint().map((b, i) => { const s = new Shape(); b.pts.forEach(([x, y], j) => j ? s.lineTo(x, y) : s.moveTo(x, y)); const g = new ExtrudeGeometry(s, { depth: .2, bevelEnabled: false }); g.translate(0, .02, -.1); const m = new Mesh(g, i === 1 ? [flat(SUN), flat(0xC98F00)] : [flat(WHITE), flat(0xB9B4AC)]); m.castShadow = true; node('bar' + i).add(m); return { m, v: b.v }; });
  renderer.setPixelRatio(ratio); size(); measure(); new ResizeObserver(() => { size(); measure(); }).observe(d.body); addEventListener('resize', () => { size(); measure(); });
  const live = () => { root.classList.add('gl-ready'); last = performance.now(); requestAnimationFrame(frame); }; renderer.compile(scene, camera); live();
  for (const n of new Set(stages.map(s => WHO[s.kind]).filter(Boolean))) { const c = CAST[n], m = solid(c.shapes.map(toShape), 1, [new MeshBasicMaterial({ map: await tex(`${base}cast/${n}.webp`) }), flat(INK)]); m.scale.set(c.a, 1, .03); const g = node(n); g.add(m); }   // the later drawings load after the opening is on screen
  canvas.addEventListener('webglcontextlost', () => root.classList.remove('gl', 'gl-ready'));
}
start().catch(() => root.classList.remove('gl', 'gl-ready'));
