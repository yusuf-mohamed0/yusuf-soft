"""Turns the drawn objects in the original portrait into sharp textures and outlines for the 3D scene.
Every shape comes from brand/art/portrait-original.png. Run: python src/pieces.py"""
import json, os
import numpy as np, cv2
from scipy import ndimage as nd
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "src", "world"); os.makedirs(OUT, exist_ok=True)
src = cv2.cvtColor(cv2.imdecode(np.fromfile(os.path.join(ROOT, "brand", "art", "portrait-original.png"), np.uint8), cv2.IMREAD_COLOR), cv2.COLOR_BGR2RGB)
src = np.clip(src.astype(np.float32) / 249 * 255, 0, 255).astype(np.uint8)
H, W = src.shape[:2]
PAL = np.array([[20, 18, 18], [253, 190, 20], [255, 255, 255], [185, 183, 181]], np.float32)
info = {}

def flat(img):
    """Nearest of the four inks per pixel. Grey survives only as solid areas, never as a soft edge."""
    f = cv2.GaussianBlur(img, (0, 0), 4).astype(np.float32)
    d = ((f[:, :, None] - PAL) ** 2).sum(3); c = d.argmin(2)
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (17, 17))
    grey = cv2.morphologyEx((c == 3).astype(np.uint8), cv2.MORPH_OPEN, k) > 0
    c3 = d[:, :, :3].argmin(2); c = np.where(grey, 3, c3)
    return c

def outline(mask, eps, least):
    cs, hi = cv2.findContours(mask.astype(np.uint8), cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    h, w = mask.shape; out = []
    pts = lambda c: [[round(float(p[0][0]) / w, 4), round(1 - float(p[0][1]) / h, 4)] for p in cv2.approxPolyDP(c, eps, True)]
    for i, c in enumerate(cs):
        if hi[0][i][3] < 0 and cv2.contourArea(c) > least:
            holes = [pts(cs[j]) for j in range(len(cs)) if hi[0][j][3] == i and cv2.contourArea(cs[j]) > least]
            out.append({"p": pts(c), "h": [x for x in holes if len(x) > 2]})
    return out

def bleed(rgb, mask):
    """Carry edge colour outwards so no paper-white shows along the cut."""
    idx = nd.distance_transform_edt(~mask, return_distances=False, return_indices=True)
    return rgb[tuple(idx)]

def save(name, rgb, mask, box, eps, least, inset=3, q=90):
    mask = cv2.erode(mask.astype(np.uint8), np.ones((inset, inset), np.uint8)) > 0
    rgb = bleed(rgb, mask); h, w = mask.shape
    cv2.imencode(".webp", cv2.cvtColor(rgb, cv2.COLOR_RGB2BGR), [cv2.IMWRITE_WEBP_QUALITY, q])[1].tofile(os.path.join(OUT, name + ".webp"))
    x0, y0, x1, y1 = box
    info[name] = {"x": round((x0 + x1) / 2 / W, 4), "y": round((y0 + y1) / 2 / H, 4), "w": round((x1 - x0) / W, 4), "a": round(w / h, 4), "shapes": outline(mask, eps, least)}
    print(name, w, h, sum(len(s["p"]) for s in info[name]["shapes"]), os.path.getsize(os.path.join(OUT, name + ".webp")) // 1024, "KB")

def draw(name, img, box, only=None):
    c = flat(img); solid = nd.binary_fill_holes(c != 2)
    lab, n = nd.label(solid); big = np.bincount(lab.ravel()); big[0] = 0
    for e in () if only else (lab[:3], lab[-3:], lab[:, :3], lab[:, -3:]): big[np.unique(e)] = 0      # neighbours cut by the crop
    solid = lab == big.argmax() if only == "main" else np.isin(lab, np.where(big > 900)[0])
    rgb = PAL[c].astype(np.uint8)
    h, w = solid.shape
    save(name, cv2.resize(rgb, (w // 2, h // 2), interpolation=cv2.INTER_AREA), cv2.resize(solid.astype(np.uint8) * 255, (w // 2, h // 2), interpolation=cv2.INTER_AREA) > 127, box, 1.0, 120)

def up(box, k): x0, y0, x1, y1 = box; return cv2.resize(src[y0:y1, x0:x1], None, fx=k, fy=k, interpolation=cv2.INTER_CUBIC)

for name, box, k in [("bulb", (224, 28, 540, 298), 7), ("rocket", (1066, 282, 1288, 524), 9), ("tri1", (1165, 169, 1257, 253), 14), ("tri2", (214, 399, 294, 493), 14), ("tri3", (66, 523, 266, 665), 14), ("tri4", (1196, 524, 1271, 622), 14)]:
    draw(name, up(box, k), box, "main" if name.startswith("tri") else None)

# The code window is drawn tilted. Level it so it can also hold screenshots.
q = np.float32([[846, 150], [1100, 98], [1140, 303], [885, 357]]); w, h, m = 2040, 1680, 40
M = cv2.getPerspectiveTransform(q, np.float32([[m, m], [w - m, m], [w - m, h - m], [m, h - m]]))
draw("window", cv2.warpPerspective(src, M, (w, h), flags=cv2.INTER_CUBIC, borderValue=(255, 255, 255)), (846, 98, 1140, 357), "main")

# The figure keeps its shading: same pixels, enlarged once.
a = src.min(2); ink, _ = nd.label(nd.binary_dilation(a < 228, iterations=3))
big = np.bincount(ink.ravel()); big[0] = 0; m = nd.binary_fill_holes(ink == big.argmax())
paper, _ = nd.label(a > 222); edge = np.unique(np.concatenate([paper[0], paper[-1], paper[:, 0], paper[:, -1]])); out = np.isin(paper, edge[edge > 0])
for x, y in [(455, 560), (440, 600), (470, 540)]:
    if paper[y, x] and not out[y, x]: out |= paper == paper[y, x]
m &= ~out; m[380:490, 923:1064] = False; ys, xs = np.where(m); box = (int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1)
def part(name, mask, box, k=2):
    x0, y0, x1, y1 = box; big = cv2.resize(src[y0:y1, x0:x1], None, fx=k, fy=k, interpolation=cv2.INTER_LANCZOS4)
    soft = cv2.GaussianBlur(big, (0, 0), 1.4); big = cv2.addWeighted(big, 1.5, soft, -.5, 0)
    mk = cv2.GaussianBlur(cv2.resize(mask[y0:y1, x0:x1].astype(np.uint8) * 255, None, fx=k, fy=k, interpolation=cv2.INTER_CUBIC), (0, 0), 2) > 140
    lab, n = nd.label(mk); s = np.bincount(lab.ravel()); s[0] = 0; save(name, big, lab == s.argmax(), box, .8, 60, 5, 86)
part("figure", m, box)
lap = np.zeros((H, W), np.uint8); cv2.fillPoly(lap, [np.int32([(37, 786), (44, 779), (460, 755), (470, 763), (552, 1096), (128, 1098)])], 1); part("laptop", lap > 0, (34, 750, 556, 1102))
hsv = cv2.cvtColor(src, cv2.COLOR_RGB2HSV); y = (hsv[:, :, 1] > 140) & (hsv[:, :, 2] > 150); y[:1000] = 0; y[:, :1015] = 0; y[:, 1200:] = 0
lab, _ = nd.label(nd.binary_closing(y, iterations=3)); s = np.bincount(lab.ravel()); s[0] = 0
mug = nd.binary_dilation(lab == s.argmax(), iterations=5); body = nd.binary_fill_holes(mug[:, :1160]); mug[:, :1160] |= body; part("mug", mug, (1012, 996, 1200, 1162), 3)
json.dump(info, open(os.path.join(OUT, "pieces.json"), "w"), separators=(",", ":")); print(os.path.getsize(os.path.join(OUT, "pieces.json")) // 1024, "KB outlines")
