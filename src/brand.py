"""Draws the Yusuf Soft logo files. Run: python src/brand.py
The mark is a three-way locking joint: three bars, each resting on the next, no nails.
Wordmarks are converted to outlines, so no logo depends on an installed font."""
import io, math, os
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "brand", "logo")
os.makedirs(OUT, exist_ok=True)
INK, YELLOW, WHITE = "#141212", "#FDBE14", "#FFFFFF"

def joint(cx, cy, w, length, seam):
    """Three polygons (down, upper right, upper left). Each starts against the side of the one before."""
    dirs = [(math.cos(math.radians(a)), -math.sin(math.radians(a))) for a in (270, 30, 150)]
    r = seam / 2
    side = 2 * math.sqrt(3) * r
    out = []
    for k in range(3):
        d, p = dirs[k], dirs[k - 1]
        n = (-d[1], d[0])                       # outward side of this bar on screen
        m = (cx + n[0] * r, cy + n[1] * r)      # middle of the triangular eye's side
        v = (m[0] - d[0] * side / 2, m[1] - d[1] * side / 2)
        g = seam / math.sin(math.radians(60))   # seam where a bar meets the previous one
        a = (v[0] + d[0] * g, v[1] + d[1] * g)
        cut = w / math.sin(math.radians(60))
        out.append([a, (v[0] + d[0] * length, v[1] + d[1] * length),
                    (v[0] + d[0] * length + n[0] * w, v[1] + d[1] * length + n[1] * w),
                    (a[0] + p[0] * cut, a[1] + p[1] * cut)])
    return out

def path(poly): return "M" + "L".join(f"{x:.2f} {y:.2f}" for x, y in poly) + "Z"

J = joint(48, 45, 21, 49, 4)
xs = [x for p in J for x, _ in p]; ys = [y for p in J for _, y in p]
BOX = (min(xs), min(ys), max(xs) - min(xs), max(ys) - min(ys))

def mark(colors, x, y, h):
    k = h / BOX[3]
    g = "".join(f'<path fill="{c}" d="{path(p)}"/>' for c, p in zip(colors, J))
    return f'<g transform="translate({x:.2f} {y:.2f}) scale({k:.4f}) translate({-BOX[0]:.2f} {-BOX[1]:.2f})">{g}</g>', BOX[2] * k

def outline(font_file, axes, text, size, script, direction, lang, tracking=0):
    f = instantiateVariableFont(TTFont(os.path.join(ROOT, "src", "fonts", font_file)), axes)
    f.flavor = None
    buf = io.BytesIO(); f.save(buf)
    font = hb.Font(hb.Face(buf.getvalue()))
    b = hb.Buffer(); b.add_str(text); b.script = script; b.direction = direction; b.language = lang
    hb.shape(font, b)
    gs, order, k = f.getGlyphSet(), f.getGlyphOrder(), size / f["head"].unitsPerEm
    x, d = 0, []
    for i, p in zip(b.glyph_infos, b.glyph_positions):
        assert i.codepoint != 0, f"missing glyph in {text}"
        pen = SVGPathPen(gs, ntos=lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
        gs[order[i.codepoint]].draw(TransformPen(pen, (k, 0, 0, -k, x + p.x_offset * k, -p.y_offset * k)))
        d.append(pen.getCommands()); x += p.x_advance * k + tracking
    return "".join(d), x - tracking

EN, EN_W = outline("archivo.woff2", {"wght": 750, "wdth": 112}, "Yusuf Soft", 72, "Latn", "ltr", "en", -1.4)
AR, AR_W = outline("alexandria-arabic.woff2", {"wght": 700}, "يوسف سوفت", 64, "Arab", "rtl", "ar")

def svg(name, w, h, body, title):
    with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
        f.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:g} {h:g}" role="img" aria-label="{title}">{body}</svg>\n')

SETS = {"color": ((INK, YELLOW, INK), INK), "reversed": ((WHITE, YELLOW, WHITE), WHITE), "on-yellow": ((INK, WHITE, INK), INK),
        "black": (("#000",) * 3, "#000"), "white": (("#fff",) * 3, "#fff")}
for s, (c, ink) in SETS.items():
    g, w = mark(c, 0, 0, 96); svg(f"mark-{s}.svg", round(w, 2), 96, g, "Yusuf Soft")
    svg(f"lockup-en-{s}.svg", round(w + 20 + EN_W + 2), 96, g + f'<path fill="{ink}" transform="translate({w+20:.2f} 73)" d="{EN}"/>', "Yusuf Soft")
    W = round(AR_W + 22 + w); g2, _ = mark(c, W - w, 0, 96)
    svg(f"lockup-ar-{s}.svg", W, 96, g2 + f'<path fill="{ink}" transform="translate(0 64)" d="{AR}"/>', "يوسف سوفت")
g, w = mark((INK, WHITE, INK), 0, 0, 102)
g, _ = mark((INK, WHITE, INK), (128 - w) / 2, 13, 102)
svg("favicon.svg", 128, 128, f'<rect width="128" height="128" rx="28" fill="{YELLOW}"/>{g}', "Yusuf Soft")
g, w = mark((INK, WHITE, INK), 0, 0, 300)
g, _ = mark((INK, WHITE, INK), (512 - w) / 2, 112, 300)
svg("app-icon.svg", 512, 512, f'<rect width="512" height="512" fill="{YELLOW}"/>{g}', "Yusuf Soft")
print("logos:", len(os.listdir(OUT)), "mark box", [round(v, 1) for v in BOX])
