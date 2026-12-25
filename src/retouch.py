"""Hand corrections to two chosen drawings before cast.py cuts them: stray marks on the board, and skin tone matched to the portrait.
Run: python src/retouch.py"""
import os
import numpy as np
from PIL import Image, ImageDraw
D = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "brand", "character", "raw")
im = Image.open(os.path.join(D, "plan-32.png")).convert("RGB"); d = ImageDraw.Draw(im)
for box in [(666, 219, 689, 250), (825, 158, 848, 183), (888, 168, 898, 183)]: d.rectangle(box, fill=im.getpixel((box[0], box[1])))
d.line([(824, 330), (819, 376)], fill=(20, 18, 18), width=4)
a = np.asarray(im).astype(float).copy(); r = a[244:272, 694:722]; red = r[..., 0] - r[..., 1] > 22; r[red] = r[red][:, :1] * [.32, .3, .3]
Image.fromarray(a.astype(np.uint8)).save(os.path.join(D, "plan-32-retouched.png"))
a = np.asarray(Image.open(os.path.join(D, "automation-39.png")).convert("RGB")).astype(float).copy(); t = a[:350]
w = np.clip((t[..., 0] - t[..., 2] - 12) / 30, 0, 1) * np.clip((t[..., 0] - 70) / 60, 0, 1) * np.clip((130 - (t[..., 0] - t[..., 2])) / 40, 0, 1); w[:, :290] = 0; w[:, 720:] = 0
t *= 1 - w[..., None] * [.06, .16, .32]
Image.fromarray(a.astype(np.uint8)).save(os.path.join(D, "automation-39-retouched.png"))
# the laptop and desk run off the paper: draw the missing corner so the drawing also stands on its own
o = Image.open(os.path.join(D, "build-33.png")).convert("RGB"); W = Image.new("RGB", (1120, 1024), (253, 253, 253)); W.paste(o, (0, 0)); k = 4
L = Image.new("RGBA", (1120 * k, 1024 * k), (0, 0, 0, 0)); d = ImageDraw.Draw(L); P = lambda *p: [(x * k, y * k) for x, y in p]
d.polygon(P((1000, 690), (1030, 690), (1030, 752), (994, 750)), fill=(253, 253, 253, 255))
d.polygon(P((1008, 748), (1072, 752), (1092, 884), (1016, 924), (1010, 924)), fill=(6, 6, 6, 255)); d.polygon(P((1016, 924), (1092, 884), (1092, 922), (1016, 964)), fill=(8, 7, 7, 255))
d.line(P((1016, 925), (1092, 885)), fill=(92, 88, 82, 255), width=k); d.rectangle(P((1008, 960), (1032, 1024))[0] + P((1008, 960), (1032, 1024))[1], fill=(8, 7, 7, 255))
d.polygon(P((1019, 489), (1084, 476), (1092, 484), (1022, 690), (992, 778), (994, 688), (1019, 688)), fill=(11, 11, 11, 255))
d.line(P((1014, 489), (1084, 477), (1091, 485), (1022, 690), (990, 782)), fill=(6, 5, 5, 255), width=4 * k, joint="curve"); d.line(P((1014, 493), (1082, 481.5)), fill=(120, 112, 100, 255), width=int(1.6 * k))
L = L.resize((1120, 1024), Image.LANCZOS); W.paste(L, (0, 0), L); W.save(os.path.join(D, "build-33-retouched.png"))
