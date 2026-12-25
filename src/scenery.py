"""Draws the street, its buildings and the furniture in the ink of the portrait, on this computer.
Style comes from brand/scenery/style.png (the bulb, window, rocket and mug of the original portrait). Buildings are drawn over a finished one, so the hand, the shop window and the door stay the same.
Model: the same FLUX.2 klein as src/character.py. Run: python src/scenery.py [name ...] [--seed N]   Output: brand/scenery/raw/<name>-<seed>.png"""
import base64, json, os, subprocess, sys, time, urllib.request as u; from urllib.error import HTTPError
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); M = os.environ.get("YS_MODEL", "G:/ai-tools/flux2-klein"); W = os.environ.get("YS_WEIGHTS", M + "/models"); P = lambda *p: os.path.join(ROOT, "brand", "scenery", *p)
C = json.load(open(os.path.join(ROOT, "src", "scenery.json"), encoding="utf-8")); a = sys.argv[1:]; seed = int(a[a.index("--seed") + 1]) if "--seed" in a else None; names = [x for x in a if x in C["draw"]] or list(C["draw"]); URL = "http://127.0.0.1:1234"
b64 = lambda f: base64.b64encode(open(f, "rb").read()).decode()
CMD = [M + "/bin/sd-server.exe", "--listen-port", "1234", "--backend", "diffusion=vulkan0,vae=vulkan0,te=cpu", "--eager-load", "--attn-type", "off,diffusion=flash", "--vae-tiling", "--vae-tile-size", "256",
    "--diffusion-model", W + "/klein-Q4_K_M.gguf", "--vae", W + "/vae.safetensors", "--llm", W + "/Qwen3-4B-Q4_K_M.gguf"]
srv = None
def up():  # the server sometimes stops on a small graphics card, so it is started again when needed
    global srv
    if srv and srv.poll() is None: return
    srv = subprocess.Popen(CMD, stdout=open(os.path.join(M, "server.log"), "w"), stderr=subprocess.STDOUT)
    while True:
        if srv.poll() is not None: sys.exit("server stopped, see server.log")
        try: u.urlopen(URL + "/sdapi/v1/sd-models", timeout=3).read(); return
        except OSError: time.sleep(2)
try:
    for n in names:
        s = C["draw"][n]; k = seed or s.get("seed", 7); f = P("raw", f"{n}-{k}.png"); lay = s.get("layout"); refs = [b64(P("layout", lay + ".png") if lay else P("style.png"))]
        if os.path.exists(f): continue
        body = {"prompt": (C["building"] if lay else C["room"] if s.get("room") else C["thing"]).replace("{p}", s["p"]) + C["style"], "width": s["size"][0], "height": s["size"][1], "steps": 4, "cfg_scale": 1.0, "seed": k, "sampler_name": "euler", "extra_images": refs}
        for go in range(12):
            t = time.time()
            try:
                up(); r = json.load(u.urlopen(u.Request(URL + "/sdapi/v1/txt2img", json.dumps(body).encode(), {"Content-Type": "application/json"}), timeout=130)); open(f, "wb").write(base64.b64decode(r["images"][0])); print(n, k, "ok", round(time.time() - t), "s", flush=True); break
            except OSError as e:
                print(n, "again:", e, flush=True)
                if go % 2 or not isinstance(e, HTTPError): srv.kill(); srv.wait()
                time.sleep(3)
finally:
    if srv: srv.terminate()
