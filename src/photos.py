"""Makes the sample photographs inside the website a visitor designs for themselves (src/sample/). Same local model as src/scenery.py.
Run: python src/photos.py [name ...] [--seed N]   Output: brand/scenery/raw/photo-<name>-<seed>.png, then src/sample/<name>.webp (the seed in PICK)."""
import base64, io, json, os, subprocess, sys, time, urllib.request as u
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); M = os.environ.get("YS_MODEL", "G:/ai-tools/flux2-klein"); W = M + "/models"; RAW = os.path.join(ROOT, "brand", "scenery", "raw"); URL = "http://127.0.0.1:1234"
S = (512, 640); Q = (576, 576); L = (800, 544); END = " Professional editorial photograph, natural light, real textures, shallow depth of field, calm composition, no text, no letters, no logo."
D = {
 "shop-0": (L, "a sunlit limewashed room with a low plaster shelf holding three handmade ceramic vases, a folded linen cloth and an olive branch, long soft window shadows, warm sand tones, empty wall on the left"),
 "shop-1": (S, "one tall handmade sand coloured ceramic vase with a dry olive branch on a stone plinth against a warm clay wall"),
 "shop-2": (S, "one deep cobalt blue glazed ceramic bowl with a few figs beside it on a rough linen tablecloth, seen slightly from above"),
 "shop-3": (S, "one small table lamp with a pleated cream fabric shade and a round terracotta base, switched on, glowing in a dim room on a wooden bedside table"),
 "shop-4": (S, "one large handwoven palm leaf basket on a tiled floor beside a white wall, late afternoon light"),
 "clinic-0": (L, "a bright calm modern medical clinic reception with curved pale oak desk, soft green plants, travertine floor and large windows with sheer curtains, nobody there"),
 "clinic-1": (S, "waist up portrait of a friendly Egyptian woman dentist in her forties with a white coat and simple headscarf, soft pale green background"),
 "clinic-2": (S, "waist up portrait of a friendly Egyptian man doctor in his fifties with grey hair, glasses and a white coat, soft pale blue background"),
 "clinic-3": (S, "waist up portrait of a smiling young Egyptian woman doctor with curly dark hair and a white coat with a stethoscope, soft warm beige background"),
 "food-0": (L, "a dark wooden table at night full of Egyptian grilled food seen from above: a whole grilled fish with lemon and herbs, warm flat bread, tahini, salads, candle light, dark moody background, space on the left"),
 "food-1": (Q, "a whole charcoal grilled sea bass with lemon slices and herbs on a black plate, dark background, seen from above"),
 "food-2": (Q, "small bowls of hummus, tahini, baba ghanoush and olives with warm flat bread, dark background, seen from above"),
 "food-3": (Q, "a tall glass of fresh mint lemonade with ice and mint leaves, dark green background, water drops on the glass"),
 "food-4": (Q, "a golden round kunafa dessert with crushed pistachio and syrup on a copper plate, dark background"),
 "school-0": (L, "a bright art and learning studio with long wooden tables, pencils in jars, pinned colour papers and big windows, playful colours, nobody there"),
 "school-1": (Q, "an open notebook, a dictionary, a cup of tea and headphones on a bright yellow desk seen from above"),
 "school-2": (Q, "colour pencils, charcoal and a half finished still life drawing on thick paper on a coral red desk seen from above"),
 "school-3": (Q, "a small friendly toy robot made of blocks beside a laptop on a sky blue desk seen from above"),
 "interior-0": (L, "an elegant living room with a low linen sofa, travertine coffee table, a tall arched window with garden view, morning sun, warm neutral tones, architectural magazine photograph"),
 "interior-1": (S, "a small garden flat dining corner with a round oak table, cane chairs, a paper lamp and an open door to green plants"),
 "interior-2": (S, "a quiet private office with a walnut desk, bookshelves, dark green wall and one brass lamp"),
 "interior-3": (S, "a corner cafe interior with terrazzo counter, tall stools, big street windows and warm pendant lamps"),
 "company-0": (L, "a modern clean machine workshop with a CNC milling machine cutting a steel part, bright metal shavings, cool blue grey light, deep perspective"),
 "company-1": (Q, "three precisely machined steel gears and shafts on a dark grey surface, studio light, sharp reflections"),
 "company-2": (Q, "bent and laser cut stainless sheet metal brackets stacked neatly on a dark grey surface, studio light"),
 "company-3": (Q, "close up of gloved hands of a technician repairing an industrial motor with a spanner"),
 "trip-0": (L, "a white sailing boat on a calm turquoise Red Sea bay at golden hour seen from the air, desert mountains behind, wide open water in front"),
 "trip-1": (S, "a snorkeler above a colourful coral reef in clear blue Red Sea water with sun rays from above"),
 "trip-2": (S, "the deck of a sailing boat at sunset with cushions and ropes, orange sky and calm sea"),
 "trip-3": (S, "a long lunch table under a white cloth canopy on an empty white sand island, turquoise sea behind"),
}
PICK = json.load(open(os.path.join(ROOT, "src", "photos.json"))) if os.path.exists(os.path.join(ROOT, "src", "photos.json")) else {}
a = sys.argv[1:]; seed = int(a[a.index("--seed") + 1]) if "--seed" in a else None; names = [x for x in a if x in D] or list(D); srv = None
CMD = [M + "/bin/sd-server.exe", "--listen-port", "1234", "--backend", "diffusion=vulkan0,vae=vulkan0,te=cpu", "--eager-load", "--attn-type", "off,diffusion=flash", "--vae-tiling", "--vae-tile-size", "256", "--diffusion-model", W + "/klein-Q4_K_M.gguf", "--vae", W + "/vae.safetensors", "--llm", W + "/Qwen3-4B-Q4_K_M.gguf"]
def up():
    global srv
    if srv and srv.poll() is None: return
    srv = subprocess.Popen(CMD, stdout=open(os.path.join(M, "server.log"), "w"), stderr=subprocess.STDOUT)
    while True:
        if srv.poll() is not None: sys.exit("server stopped, see server.log")
        try: u.urlopen(URL + "/sdapi/v1/sd-models", timeout=3).read(); return
        except OSError: time.sleep(2)
try:
    for n in names:
        k = seed or PICK.get(n, 5); f = os.path.join(RAW, f"photo-{n}-{k}.png"); (w, h), p = D[n]
        for go in range(8):
            if os.path.exists(f): break
            t = time.time()
            try:
                up(); body = {"prompt": "A photograph of " + p + "." + END, "width": w, "height": h, "steps": 4, "cfg_scale": 1.0, "seed": k, "sampler_name": "euler"}
                r = json.load(u.urlopen(u.Request(URL + "/sdapi/v1/txt2img", json.dumps(body).encode(), {"Content-Type": "application/json"}), timeout=170)); open(f, "wb").write(base64.b64decode(r["images"][0])); print(n, k, round(time.time() - t), "s", flush=True)
            except OSError as e: print(n, "again:", e, flush=True); srv.kill(); srv.wait(); time.sleep(3)
        if os.path.exists(f):
            im = Image.open(f).convert("RGB"); im.thumbnail((1200, 1200) if w > h else (640, 800), Image.LANCZOS); im.save(os.path.join(ROOT, "src", "sample", n + ".webp"), quality=76, method=6)
finally:
    if srv: srv.terminate()
