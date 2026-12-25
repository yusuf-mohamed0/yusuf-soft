"""Makes the founder walk. One side drawing (brand/character/raw/side-21.png) is taken apart at the joints and posed with the hip, knee and foot angles of a real step.
The planted foot stays still on the ground, so the street and the feet agree: one turn of the sheet carries him "stride" times his own height.
Run: python src/walk.py   Output: src/cast/stride.webp (frames in a grid) and src/cast/stride.json"""
import json, os
import numpy as np, cv2
from PIL import Image
from scipy import ndimage as nd
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); R = lambda *p: os.path.join(ROOT, *p); N, COLS, H = 24, 6, 560
src = np.asarray(Image.open(R("brand", "character", "raw", "side-21.png")).convert("RGB")); h, w = src.shape[:2]
lab, _ = nd.label((src.min(2) > 226) & (np.ptp(src, axis=2) < 18)); e = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]])); body = ~np.isin(lab, e[e > 0]); L, _ = nd.label(body); s = np.bincount(L.ravel()); s[0] = 0
body = cv2.erode((L == s.argmax()).astype(np.uint8), np.ones((3, 3), np.uint8)); col = src[tuple(nd.distance_transform_edt(body == 0, return_distances=False, return_indices=True))]
J = dict(hip=(358, 548), knee=(428, 722), ankle=(500, 893), shoulder=(312, 282), elbow=(212, 372), wrist=(122, 437), fshoulder=(385, 290), felbow=(476, 384), fwrist=(580, 432))
def part(poly, joints=(), fill=False, dark=1.0):  # a piece: its polygon, plus a round end at every joint so bends have no gap
    m = np.zeros((h, w), np.uint8); cv2.fillPoly(m, [np.array(poly, np.int32)], 255)
    for (x, y), r in joints: cv2.circle(m, (x, y), r, 255, -1)
    m = cv2.bitwise_and(m, body * 255); c = col.copy()
    if fill:
        q = np.zeros((h, w), np.uint8); cv2.fillPoly(q, [np.array(fill, np.int32)], 255); c[q > 0] = np.clip(src[430:470, 350:390].mean((0, 1)) + np.random.default_rng(1).normal(2, 5, (int((q > 0).sum()), 1)), 0, 255); m = cv2.bitwise_or(m, q)
    if dark < 1: c = np.clip(c * dark, 0, 255).astype(np.uint8)
    return np.dstack([c.astype(np.uint8), cv2.GaussianBlur(m, (0, 0), .7)])
THIGH = [(296, 545), (430, 540), (446, 600), (474, 722), (386, 730), (352, 650), (318, 600)]; SHIN = [(386, 716), (474, 712), (530, 885), (520, 908), (452, 928), (420, 850)]; FOOT = [(452, 905), (526, 878), (620, 868), (622, 905), (480, 985), (455, 975)]
leg = lambda d: dict(thigh=part(THIGH, [(J["knee"], 43)], dark=d), shin=part(SHIN, [(J["knee"], 42)], dark=d), foot=part(FOOT, dark=1 if d == 1 else .86))
near, far = leg(1), leg(.72)
trunk = part([(240, 40), (460, 40), (460, 205), (396, 215), (408, 290), (419, 350), (424, 385), (427, 425), (440, 445), (440, 556), (282, 556), (270, 400), (262, 330), (235, 270)], fill=[(262, 268), (330, 250), (350, 400), (300, 420), (281, 400), (268, 330)])
upper = part([(262, 262), (345, 252), (352, 330), (300, 372), (232, 412), (188, 372), (205, 330)], [(J["elbow"], 34)]); fore = part([(240, 340), (246, 404), (130, 470), (60, 520), (20, 480), (60, 410), (190, 345)], [(J["elbow"], 33)])
fupper = part([(385, 250), (440, 310), (505, 352), (470, 420), (425, 420), (400, 360)], [(J["felbow"], 30)], dark=.78); ffore = part([(462, 350), (560, 392), (680, 440), (680, 500), (560, 480), (455, 425)], [(J["felbow"], 30)], dark=.86)
ang = lambda a, b: np.degrees(np.arctan2(J[b][0] - J[a][0], J[b][1] - J[a][1])); ln = lambda a, b: float(np.hypot(J[b][0] - J[a][0], J[b][1] - J[a][1])); K = np.linspace(0, 1, 11)
def curve(v): v = np.array(v, float); return lambda p: float(np.interp(p % 1, np.linspace(0, 1, 101), nd.gaussian_filter1d(np.interp(np.linspace(0, 1, 101), K, v), 2.5, mode="wrap")))
HIP = curve([27, 23, 14, 4, -7, -15, -9, 9, 23, 29, 27]); KNEE = curve([4, 15, 13, 7, 5, 12, 38, 60, 50, 18, 4]); PITCH = curve([20, 2, 0, 0, -2, -18, -52, -44, -14, 14, 20])
at = lambda o, a, l: (o[0] + l * np.sin(np.radians(a)), o[1] + l * np.cos(np.radians(a)))
def put(cv, im, pivot, to, turn, k, off):  # rotate a piece about its joint and lay it on the frame
    c, s = np.cos(np.radians(turn)) * k, np.sin(np.radians(turn)) * k; M = np.array([[c, s, 0], [-s, c, 0]], float); M[:, 2] = np.array([to[0] * k + off[0], to[1] * k + off[1]]) - M[:, :2] @ np.array(pivot, float)
    f = im.astype(np.float32); f[..., :3] *= f[..., 3:] / 255; p = cv2.warpAffine(f, M, (cv.shape[1], cv.shape[0]), flags=cv2.INTER_AREA if k < .7 else cv2.INTER_CUBIC); p = np.clip(p, 0, 255); cv[:] = p + cv * (1 - p[..., 3:] / 255)
def pose(p):
    t = HIP(p); s = t - KNEE(p); kn = at((0, 0), t, ln("hip", "knee")); an = at(kn, s, ln("knee", "ankle")); return t, s, PITCH(p), kn, an
SOLE = [(474, 972), (540, 938), (606, 892)]; REST = 28.5
def low(p):  # lowest point of the shoe under the hip
    *_, f, _, an = pose(p); r = np.radians(f - REST); return max(an[1] + (-(x - J["ankle"][0]) * np.sin(r) + (y - J["ankle"][1]) * np.cos(r)) for x, y in SOLE)
stance = [pose(p)[4][0] for p in np.linspace(.12, .42, 31)]; stride = (stance[0] - stance[-1]) / .30; tall = max(low(p) for p in np.linspace(0, 1, 50)) + J["hip"][1] - 50; k = 2 * (H - 18) / tall; W = int(tall * k * .74 / 2) * 2; frames = []
for i in range(N):
    p = i / N; cv = np.zeros((2 * H, W, 4), np.float32); ground = max(low(p), low(p + .5)); hip = np.array([W / 2 / k - 10, (2 * H - 26) / k - ground]); O = lambda q: (hip[0] + q[0], hip[1] + q[1]); sh = hip + np.array(J["shoulder"]) - J["hip"]; fs = hip + np.array(J["fshoulder"]) - J["hip"] + [-66, 4]
    def limb(P, ph):
        t, s, f, kn, an = pose(ph); put(cv, P["foot"], J["ankle"], O(an), f - REST, k, (0, 0)); put(cv, P["shin"], J["knee"], O(kn), s - ang("knee", "ankle"), k, (0, 0)); put(cv, P["thigh"], J["hip"], O((0, 0)), t - ang("hip", "knee"), k, (0, 0))
    def arm(U, F, a, b, c, o, ph):
        g = 3 + 21 * np.cos(2 * np.pi * (ph - .02)); fl = 17 + 13 * np.cos(2 * np.pi * (ph - .06)); el = at(o, g, ln(a, b)); put(cv, F, J[b], el, g + fl - ang(b, c), k, (0, 0)); put(cv, U, J[a], o, g - ang(a, b), k, (0, 0))
    arm(fupper, ffore, "fshoulder", "felbow", "fwrist", fs, p); limb(far, p + .5); limb(near, p); put(cv, trunk, J["hip"], hip, 0, k, (0, 0)); arm(upper, fore, "shoulder", "elbow", "wrist", sh, p + .5)
    a = cv[..., 3:]; out = np.dstack([np.where(a > 1, cv[..., :3] / np.maximum(a, 1) * 255, 0), a]); frames.append(Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).resize((W // 2, H), Image.LANCZOS))
sheet = Image.new("RGBA", (COLS * (W // 2), -(-N // COLS) * H)); [sheet.paste(f, (i % COLS * (W // 2), i // COLS * H)) for i, f in enumerate(frames)]
sheet.save(R("src", "cast", "stride.webp"), quality=66, method=6); json.dump({"w": W // 2, "h": H, "n": N, "cols": COLS, "stride": round(stride * k / 2 / H, 4)}, open(R("src", "cast", "stride.json"), "w")); print(W // 2, H, "stride", round(stride * k / 2 / H, 3), os.path.getsize(R("src", "cast", "stride.webp")) // 1024, "KB")
