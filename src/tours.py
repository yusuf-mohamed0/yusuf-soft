"""Turns recorded pages into the pictures and click map used by the window inside each building.
Usage: python src/tours.py <folder with the recording>   (each site is <id>.json plus <id>-<page>-d.png and -m.png)"""
import json, re, sys
from pathlib import Path
from PIL import Image
src, root = Path(sys.argv[1]), Path(__file__).parent; out = root / 'tours'; out.mkdir(exist_ok=True)
FIX = {'Return to shop': 'Shop', 'Read the Full Story': 'Our story', 'Choose options': 'Product'}
old = root / 'tours.json'; data = json.loads(old.read_text(encoding='utf-8')) if old.exists() else {}   # sites that were not recorded again are kept
for f in sorted(src.glob('*.json')):
    t = json.loads(f.read_text(encoding='utf-8')); keep = [i for i, p in enumerate(t['pages']) if p and (src / f"{t['id']}-{i}-d.png").exists()]; pages = []
    for new, old in enumerate(keep):
        p = t['pages'][old]; n = FIX.get(p['n'], p['n']).strip(' ›>→')
        if '/product' in p['u'] and '/product-category' not in p['u'] and (not n or len(n) > 24 or re.search(r'\d', n)) or not n: n = 'Product'
        q = {'n': n.capitalize() if n.isupper() or n.islower() else n, 'u': p['u']}
        for k, w in (('d', 1080), ('m', 585)):
            png = src / f"{t['id']}-{old}-{k}.png"
            if k not in p or not png.exists(): continue
            im = Image.open(png).convert('RGB'); im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS); im.save(out / f"{t['id']}-{new}-{k}.webp", quality=50, method=6)
            q[k] = {'h': p[k]['h'], 'w': p[k]['w'], 'F': p[k]['F'], 'L': [[*l[:4], keep.index(l[4]), l[5]] for l in p[k]['L'] if l[4] in keep and l[4] != old]}
        pages.append(q)
    data[t['id']] = {'pages': pages}
(root / 'tours.json').write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
print(len(data), 'sites', round(sum(f.stat().st_size for f in out.glob('*.webp')) / 1e6, 1), 'MB')
for k, v in data.items(): print(k, [p['n'] for p in v['pages']])
