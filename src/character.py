"""Draws the founder character in new scenes, on this computer, from brand/character/reference-face.png (cut from the original portrait).
Model: FLUX.2 klein 4B (Apache 2.0) run by stable-diffusion.cpp. YS_MODEL: folder with bin/. YS_WEIGHTS: folder with the three model files.
Run: python src/character.py [scene ...] [--seed N]   Output: brand/character/raw/<scene>-<seed>.png"""
import base64, json, os, subprocess, sys, time, urllib.request as u
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); M = os.environ.get("YS_MODEL", "G:/ai-tools/flux2-klein"); W = os.environ.get("YS_WEIGHTS", M + "/models")
C = json.load(open(os.path.join(ROOT, "src", "character.json"), encoding="utf-8")); a = sys.argv[1:]
seed = int(a[a.index("--seed") + 1]) if "--seed" in a else None; names = [x for x in a if x in C["scenes"]] or list(C["scenes"]); URL = "http://127.0.0.1:1234"
log = open(os.path.join(M, "server.log"), "w"); srv = subprocess.Popen([M + "/bin/sd-server.exe", "--listen-port", "1234", "--backend", "vulkan0", "--eager-load", "--attn-type", "off,diffusion=flash", "--vae-tiling", "--vae-tile-size", "512",
    "--diffusion-model", W + "/klein-Q4_K_M.gguf", "--vae", W + "/vae.safetensors", "--llm", W + "/Qwen3-4B-Q4_K_M.gguf"], stdout=log, stderr=log)
try:
    t = time.time()
    while True:
        if srv.poll() is not None: sys.exit("server stopped, see server.log")
        try: u.urlopen(URL + "/sdapi/v1/sd-models", timeout=3).read(); break
        except OSError: time.sleep(2)
    print("ready", round(time.time() - t), "s", flush=True); ref = base64.b64encode(open(os.path.join(ROOT, "brand", "character", "reference-face.png"), "rb").read()).decode()
    for n in names:
        s = C["scenes"][n]; k = seed or s["seed"]; t = time.time()
        body = {"prompt": C["style"] + s["p"], "width": s["size"][0], "height": s["size"][1], "steps": 4, "cfg_scale": 1.0, "seed": k, "sampler_name": "euler", "extra_images": [ref]}
        r = json.load(u.urlopen(u.Request(URL + "/sdapi/v1/txt2img", json.dumps(body).encode(), {"Content-Type": "application/json"}), timeout=1800))
        open(os.path.join(ROOT, "brand", "character", "raw", f"{n}-{k}.png"), "wb").write(base64.b64decode(r["images"][0])); print(n, k, "ok", round(time.time() - t), "s", flush=True)
finally: srv.terminate()
