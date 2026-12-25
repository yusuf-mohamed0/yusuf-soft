"""Cuts the chosen character drawings out of their paper and writes them for the pages and the 3D scene.
src/cast.json: {"scene": {"file": "scene-seed.png", "holes": [[x, y], ...], "keep": 1}}. Holes are points inside white gaps, such as under an arm.
Run: python src/cast.py"""
import json, os
import numpy as np, cv2
from PIL import Image
from scipy import ndimage as nd
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); R = lambda *p: os.path.join(ROOT, *p)
os.makedirs(R("src", "cast"), exist_ok=True); info = {}
def ring(c, w, h): return [[round(float(p[0][0]) / w, 4), round(1 - float(p[0][1]) / h, 4)] for p in cv2.approxPolyDP(c, 1.1, True)]
for name, o in json.load(open(R("src", "cast.json"), encoding="utf-8")).items():
    im = cv2.imdecode(np.fromfile(R("brand", "character", "raw", o["file"]), np.uint8), cv2.IMREAD_COLOR)
    im = cv2.resize(im, None, fx=1.5, fy=1.5, interpolation=cv2.INTER_LANCZOS4); H, W = im.shape[:2]
    paper, _ = nd.label((im.min(2) > 226) & (np.ptp(im, axis=2) < 16)); e = np.unique(np.concatenate([paper[0], paper[-1], paper[:, 0], paper[:, -1]])); out = np.isin(paper, e[e > 0])
    for x, y in o.get("holes", []): out |= paper == (paper[int(y * 1.5), int(x * 1.5)] or -1)
    m = cv2.GaussianBlur((~out).astype(np.uint8) * 255, (0, 0), 1.6) > 150; lab, n = nd.label(m); s = np.bincount(lab.ravel()); s[0] = 0
    m = lab == s.argmax() if o.get("keep") == 1 else np.isin(lab, np.where(s > 900)[0]); m = cv2.erode(m.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0
    ys, xs = np.where(m); b = (max(xs.min() - 4, 0), max(ys.min() - 4, 0), min(xs.max() + 5, W), min(ys.max() + 5, H)); m = m[b[1]:b[3], b[0]:b[2]]; im = im[b[1]:b[3], b[0]:b[2]]
    im = im[tuple(nd.distance_transform_edt(~m, return_distances=False, return_indices=True))]; h, w = m.shape
    alpha = cv2.GaussianBlur(m.astype(np.uint8) * 255, (0, 0), .8)
    Image.fromarray(np.dstack([cv2.cvtColor(im, cv2.COLOR_BGR2RGB), alpha])).save(R("src", "cast", name + ".webp"), quality=86, exact=True, method=6)
    cs, hi = cv2.findContours(m.astype(np.uint8), cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE); shapes = []
    for i, c in enumerate(cs):
        if hi[0][i][3] < 0 and cv2.contourArea(c) > 200: shapes.append({"p": ring(c, w, h), "h": [q for q in (ring(cs[j], w, h) for j in range(len(cs)) if hi[0][j][3] == i and cv2.contourArea(cs[j]) > 200) if len(q) > 2]})
    info[name] = {"w": w, "h": h, "a": round(w / h, 4), "shapes": shapes}; print(name, w, h, len(shapes), os.path.getsize(R("src", "cast", name + ".webp")) // 1024, "KB")
json.dump(info, open(R("src", "cast", "cast.json"), "w"), separators=(",", ":"))
