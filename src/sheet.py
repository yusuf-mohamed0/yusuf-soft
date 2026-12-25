# One picture of many feature photos, to review them together: python src/sheet.py out.png name name ...
import sys, glob, os
from PIL import Image, ImageDraw
out, names = sys.argv[1], sys.argv[2:]; W, H, N = 480, 300, 4
F = [f for n in names for f in sorted(glob.glob(f'src/features/{n}-*.png'), key=lambda f: int(f.rsplit('-', 1)[1][:-4]))]
S = Image.new('RGB', (W * N, (H + 20) * -(-len(F) // N)), 'white'); d = ImageDraw.Draw(S)
for i, f in enumerate(F):
    x, y = i % N * W, i // N * (H + 20); S.paste(Image.open(f).convert('RGB').resize((W - 6, H)), (x, y + 20)); d.text((x + 4, y + 4), os.path.basename(f), fill='black')
S.save(out)
