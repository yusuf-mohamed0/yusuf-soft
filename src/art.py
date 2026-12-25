"""Separates the original portrait into layers for the website. Nothing is redrawn:
every pixel comes from brand/art/portrait-original.png. Run: python src/art.py"""
import json, os
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "src", "art"); os.makedirs(OUT, exist_ok=True)
a = np.asarray(Image.open(os.path.join(ROOT, "brand", "art", "portrait-original.png")).convert("RGB")).astype(float)
H, W = a.shape[:2]
a = np.clip(a / 249 * 255, 0, 255)                      # paper to pure white
lum = a.min(2)
ink, _ = nd.label(nd.binary_dilation(lum < 228, iterations=3))
paper, _ = nd.label(lum > 222)
edge = np.unique(np.concatenate([paper[0], paper[-1], paper[:, 0], paper[:, -1]]))
outside = np.isin(paper, edge[edge > 0])
for x, y in [(455, 560), (440, 600), (470, 540)]:       # white gap between raised arm and hood
    if paper[y, x] and not outside[y, x]: outside |= paper == paper[y, x]
near = nd.binary_dilation(outside, iterations=2)
alpha = np.where(near, 255 - lum, 255.0); alpha[outside & (lum > 247)] = 0
k = np.clip(alpha / 255, 1e-3, 1)[..., None]
col = np.where(near[..., None], np.clip((a - 255 * (1 - k)) / k, 0, 255), a)

# name: boxes (x0, y0, x1, y1) whose drawn parts belong to the layer
GROUPS = {"figure": [(18, 157, 1301, 1172)], "bulb": [(220, 25, 540, 300)], "window": [(838, 92, 1148, 366)],
          "rocket": [(1064, 280, 1290, 526)], "scribble": [(40, 230, 278, 555)], "whoosh": [(908, 284, 1062, 478)],
          "tri1": [(1165, 169, 1257, 253)], "tri2": [(214, 399, 294, 493)], "tri3": [(66, 523, 266, 665)],
          "tri4": [(1196, 524, 1271, 622)], "stroke": [(1190, 741, 1272, 887)]}
objs = nd.find_objects(ink); pos = {}
for name, boxes in GROUPS.items():
    m = np.zeros((H, W), bool)
    for n, o in enumerate(objs, 1):
        y, x = o; big = (x.stop - x.start) > 1200
        for b in boxes:
            if big == (name == "figure") and x.start >= b[0] - 6 and y.start >= b[1] - 6 and x.stop <= b[2] + 6 and y.stop <= b[3] + 6: m |= ink == n
    m = nd.binary_fill_holes(m)
    ys, xs = np.where(m); box = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
    im = Image.fromarray(np.dstack([col, np.where(m, alpha, 0)]).astype("uint8"), "RGBA").crop(tuple(int(v) for v in box))
    im.save(os.path.join(OUT, name + ".webp"), quality=88, method=6)
    pos[name] = dict(x=round(box[0] / W * 100, 2), y=round(box[1] / H * 100, 2), w=round((box[2] - box[0]) / W * 100, 2), pw=im.width, ph=im.height)
S = 4; mask = Image.new("L", (W * S, H * S)); ImageDraw.Draw(mask).polygon([(x * S, y * S) for x, y in [(37, 786), (44, 779), (460, 755), (470, 763), (552, 1096), (128, 1098)]], fill=255)
lap = np.dstack([a, np.minimum(np.asarray(mask.resize((W, H), Image.LANCZOS)), alpha)])
im = Image.fromarray(lap.astype("uint8"), "RGBA").crop((34, 750, 556, 1102)); im.save(os.path.join(OUT, "laptop.webp"), quality=88, method=6); pos["laptop"] = dict(pw=im.width, ph=im.height)
face = Image.fromarray(np.dstack([col, alpha]).astype("uint8"), "RGBA").crop((395, 140, 895, 640)); f = np.asarray(face).copy(); l, _ = nd.label(f[..., 3] > 40); c = np.bincount(l.ravel()); c[0] = 0   # the face only, without pieces of the drawings around it
f[..., 3] *= nd.binary_dilation(l == c.argmax(), iterations=2); face = Image.fromarray(f); face.save(os.path.join(OUT, "face.webp"), quality=88, method=6); pos["face"] = dict(pw=500, ph=500)
json.dump(pos, open(os.path.join(OUT, "layers.json"), "w"), indent=1)
print({f: os.path.getsize(os.path.join(OUT, f)) // 1024 for f in sorted(os.listdir(OUT))})
