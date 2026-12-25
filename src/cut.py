"""Turns the drawings of src/scenery.py into what the pages use: brand ink and yellow only, paper cut away, and the place of every shop window, sign and door measured.
Run: python src/cut.py   Output: src/scene/*.webp and src/scene/scene.json   Choose another take of a drawing in src/scenery.json with "seed"."""
import json, os
import numpy as np, cv2
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
from scipy import ndimage as nd
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); R = lambda *p: os.path.join(ROOT, *p); os.makedirs(R("src", "scene"), exist_ok=True)
C = json.load(open(R("src", "scenery.json"), encoding="utf-8"))["draw"]; SUN = np.array([253, 190, 20], float)
def brand(a):  # every colour becomes warm black, grey, white or the one yellow
    f = a.astype(float); mx, mn = f.max(2), f.min(2); l = f @ [.3, .59, .11]; s = (mx - mn) / np.maximum(mx, 1); hsv = cv2.cvtColor(a, cv2.COLOR_RGB2HSV); h = hsv[..., 0].astype(float) * 2
    y = np.clip((s - .42) / .2, 0, 1) * np.clip((h - 30) / 8, 0, 1) * np.clip((68 - h) / 6, 0, 1); y = cv2.GaussianBlur(y, (0, 0), .7)
    g = np.stack([l * 1.0, l * .985, l * .97], 2); g = np.clip((g - 14) * 1.06 + 18, 0, 255); k = np.clip(l / 185, 0, 1)[..., None]; w = np.clip((l - 205) / 50, 0, 1)[..., None]; q = SUN * k * (1 - w) + 255 * w
    return np.clip(g * (1 - y[..., None]) + q * y[..., None], 0, 255).astype(np.uint8)
def edges(dark, x, y, span):  # walk from a point to the frame in all four directions; the middle value ignores cracks and shine
    H, W = dark.shape; run = 5; out = []
    for dx, dy in ((-1, 0), (0, -1), (1, 0), (0, 1)):
        ds = []
        for o in range(-span[1 if dx else 0], span[1 if dx else 0] + 1, 3):
            cx, cy, n, i = x + (0 if dx else o), y + (o if dx else 0), 0, 0
            while 0 <= cx < W and 0 <= cy < H:
                n = n + 1 if dark[cy, cx] else 0
                if n >= run: break
                cx += dx; cy += dy; i += 1
            ds.append(i - run + 1)
        out.append(int(np.median(ds)))
    return x - out[0], y - out[1], x + out[2], y + out[3]
def one(n):
    o = C[n]; f = R("brand", "scenery", "raw", f"{n}-{o.get('seed', 7)}.png")
    if not os.path.exists(f): return n, None
    a = brand(np.asarray(Image.open(f).convert("RGB"))); H, W = a.shape[:2]; l = a.min(2); info = {}
    if o.get("room") or n == "skyline":
        Image.fromarray(a).save(R("src", "scene", n + ".webp"), quality=74, method=6); return n, {"w": W, "h": H}
    paper, _ = nd.label((l > 228) & (np.ptp(a, axis=2) < 22)); e = np.unique(np.concatenate([paper[0], paper[:, 0], paper[:, -1], paper[-1]])); m = ~np.isin(paper, e[e > 0])
    m = cv2.GaussianBlur(m.astype(np.uint8) * 255, (0, 0), 1.1) > 130; lab, _ = nd.label(m, np.ones((3, 3))); s = np.bincount(lab.ravel()); s[0] = 0; m = np.isin(lab, np.where(s > (260 if o.get("layout") else 120))[0]); m = cv2.erode(m.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0
    ys, xs = np.where(m)
    if o.get("layout"): core = np.where(m[:, int(W * .3):int(W * .6)].mean(1) > .5)[0]; b = (0, max(ys.min() - 2, 0), W, core.max() + 1)
    else: b = (max(xs.min() - 2, 0), max(ys.min() - 2, 0), min(xs.max() + 3, W), min(ys.max() + 3, H))
    if o.get("layout"):
        dark = l < 78; q = lambda r: [round(float(v) * 100, 2) for v in ((r[0] - b[0]) / (b[2] - b[0]), (r[1] - b[1]) / (b[3] - b[1]), (r[2] - r[0]) / (b[2] - b[0]), (r[3] - r[1]) / (b[3] - b[1]))]
        info["glass"] = q(edges(dark, int(W * .37), int(H * .78), (150, 50))); g = q(edges(dark, int(W * .45), int(H * .603), (160, 12))); r = g[0] + g[2]; info["sign"] = [round(100 - r, 2), g[1], round(2 * r - 100, 2), g[3]] if g[0] < 7 <= 100 - r else g
        yel = (np.ptp(a, axis=2) > 90); yel[:, :int(W * .7)] = 0; yel[:int(H * .64)] = 0; yel = cv2.morphologyEx(yel.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((13, 13), np.uint8)); L, _ = nd.label(yel); c = np.bincount(L.ravel()); c[0] = 0; dy, dx = np.where(L == c.argmax()); info["door"] = q((dx.min(), dy.min(), dx.max(), dy.max()))
        # every ground floor is the same drawing, so a sign or a door that the ink confused is put back where it always is
        G, N, D = info["glass"], info["sign"], info["door"]; info["sign"] = [10.4, N[1], 79.2, N[3]] if 12.5 < G[1] - N[1] < 17.5 and 8 < N[3] < 14 else [10.4, round(G[1] - 13.3, 2), 79.2, 10.0]; info["door"] = [73.9, D[1], 12.1, D[3]] if 24 < D[3] < 27 else [73.9, round(G[1] + 1, 2), 12.1, 25.2]
    a = a[tuple(nd.distance_transform_edt(~m, return_distances=False, return_indices=True))]; al = cv2.GaussianBlur(m.astype(np.uint8) * 255, (0, 0), .7); im = Image.fromarray(np.dstack([a, al])).crop(b)
    im.save(R("src", "scene", n + ".webp"), quality=80, method=6, exact=False); return n, {"w": im.width, "h": im.height, **info}
if __name__ == "__main__":
    with ThreadPoolExecutor(4) as p: d = {n: i for n, i in p.map(one, C) if i}
    for n, w in (("arrow", 34), ("pencil", 40)):
        if n in d: im = Image.open(R("src", "scene", n + ".webp")).convert("RGBA"); im.resize((round(w * im.width / max(im.size)), round(w * im.height / max(im.size))), Image.LANCZOS).save(R("src", "scene", f"cur-{n}.png"))
    json.dump(d, open(R("src", "scene", "scene.json"), "w"), separators=(",", ":")); print(len(d), "of", len(C), sum(os.path.getsize(R("src", "scene", n + ".webp")) for n in d) // 1024, "KB"); print("\n".join(f"{k} {v.get('glass')} {v.get('sign')} {v.get('door')}" for k, v in d.items() if "glass" in v))
