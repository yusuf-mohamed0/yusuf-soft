"""The studio's own tune, played by recorded instruments: nylon guitar, grand piano and a bowed double bass.
Written for this site. 72 beats a minute, 16 bars, D major. Three parts share one clock and the website brings them in along the way.
Recordings (CC BY 3.0, credited on the privacy page): tonejs-instruments by Nicholaus Brosowsky, Salamander Grand Piano by Alexander Holm.
Run: npm i --no-save --ignore-scripts tonejs-instrument-guitar-nylon-mp3@1.1.1 tonejs-instrument-contrabass-mp3@1.1.2 @audio-samples/piano-mp3-velocity8@1.0.5
     python src/music.py [folder that holds node_modules]"""
import glob, json, os, re, subprocess, sys
import numpy as np
from scipy.signal import butter, fftconvolve, sosfilt, sosfiltfilt
ROOT = os.path.join(sys.argv[1] if len(sys.argv) > 1 else '.', 'node_modules'); OUT = 'src/sound'; SR = 44100; BPM = 72; BEAT = 60 / BPM; BAR = 4 * BEAT; BARS = 16; N = round(BARS * BAR * SR); rng = np.random.default_rng(11)
STEP = dict(C=0, D=2, E=4, F=5, G=7, A=9, B=11)
def nn(s): m = re.match(r'([A-G])(#|s|b)?(\d)', s); return STEP[m[1]] + {'#': 1, 's': 1, 'b': -1, None: 0}[m[2]] + 12 * (int(m[3]) + 1)
def filt(x, kind, f, order=2): return sosfilt(butter(order, f, kind, fs=SR, output='sos'), x, axis=0)
def load(folder, skip=()):
    out = {}
    for f in glob.glob(os.path.join(ROOT, folder, '*.mp3')):
        name = os.path.basename(f)[:-4].replace('v8', '')
        if name in skip or not 36 <= nn(name) + 12 <= 100: continue
        x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, '<f4').astype(float)
        a = np.argmax(np.abs(x) > .02 * np.abs(x).max()); x = x[max(0, a - 60):a + 9 * SR]; body = x[:int(.35 * SR)] if 'bass' not in folder else x[int(.3 * SR):int(1.5 * SR)]; out[nn(name)] = x / (np.sqrt((body ** 2).mean()) + 1e-9) * .1
    return out
GTR, PNO, BSS = load('tonejs-instrument-guitar-nylon-mp3', ('D5',)), load('@audio-samples/piano-mp3-velocity8/audio'), load('tonejs-instrument-contrabass-mp3')
def note(bank, m, dur, vel, rel, soft):
    k = min(bank, key=lambda q: abs(q - m) + (.1 if q < m else 0)); r = 2 ** ((m - k) / 12); x = bank[k]; n = min(int((dur + rel) * SR), int(len(x) / r) - 2); t = np.arange(n) * r; y = np.interp(t, np.arange(len(x)), x)
    q = int(rel * SR); h = min(max(0, n - q), n); y[h:] *= np.cos(np.linspace(0, np.pi / 2, n - h)) ** 2; y[:50] *= np.linspace(0, 1, 50)
    return filt(y, 'lowpass', soft * (.55 + .45 * vel), 1) * vel
def guitar(m, dur, vel): return note(GTR, m, dur, vel, .35, 5200)
def piano(m, dur, vel): return note(PNO, m, dur, vel, .6, 4200)
def bass(m, dur, vel): y = note(BSS, m, dur, vel, .9, 900); a = min(len(y), int(.35 * SR)); y[:a] *= np.sin(np.linspace(0, np.pi / 2, a)) ** 1.5; return y
class Part:
    def __init__(s, bars=BARS): s.n = round(bars * BAR * SR); s.x = np.zeros((s.n, 2))
    def put(s, y, beat, pan=0., late=.0):
        i = np.arange(len(y)) + int((beat * BEAT + late) * SR); i %= s.n; g = np.array([np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)]); np.add.at(s.x, i, y[:, None] * g)
def room(sec, dark, pre): n = int(sec * SR); t = np.arange(n) / SR; w = rng.normal(size=(n, 2)) * np.exp(-6.9 * t / sec)[:, None]; w = filt(filt(w, 'lowpass', dark, 1), 'highpass', 180, 1); w = np.concatenate([np.zeros((int(pre * SR), 2)), w]); return w / np.sqrt((w ** 2).sum(0)).mean()
def wet(x, ir, amt): k = np.concatenate([x[-len(ir):], x]); return x + amt * np.stack([fftconvolve(k[:, c], ir[:, c])[len(ir):len(ir) + len(x)] for c in (0, 1)], 1)
# ---------- the harmony: bass note, then four strings ----------
D9 = ('D2', 'A3 C#4 E4 F#4'); BM = ('B1', 'F#3 A3 D4 F#4'); GM = ('G2', 'B3 D4 F#4 A4'); AS = ('A2', 'G3 B3 D4 E4'); A7 = ('A2', 'G3 C#4 E4 A4'); FS = ('F#2', 'A3 C#4 E4 A4'); EM = ('E2', 'G3 B3 D4 F#4'); DF = ('F#2', 'A3 D4 E4 A4'); D6 = ('D2', 'A3 D4 F#4 A4')
CH = [D9, BM, GM, AS, D9, FS, GM, A7, BM, FS, GM, DF, EM, AS, D6, D9]
hall = room(2.3, 3400, .022)
# ---------- 1: the guitar, picked with the thumb on the beat ----------
g = Part(); PAT = [(0, 'b', .82), (.5, 1, .42), (1, 2, .5), (1.5, 3, .44), (2, 'f', .5), (2.5, 2, .4), (3, 3, .5), (3.5, 1, .36)]; ALT = [(0, 'b', .82), (.5, 1, .4), (1, 3, .52), (2, 'f', .48), (2.5, 2, .4), (3, 1, .42)]
for b, (r, c) in enumerate(CH):
    s = [nn(q) for q in c.split()]; low = nn(r); low += 12 if low < 40 else 0
    for t, w, v in (ALT if b % 4 == 3 else PAT):
        m = low if w == 'b' else (low + 7 if low + 7 < s[0] and (r, c) != DF else s[0]) if w == 'f' else s[w - 1] if b % 2 else s[w]; ring = 3.4 if w == 'b' else 1.9
        g.put(guitar(m, ring * BEAT, v * rng.uniform(.93, 1.05)), b * 4 + t + (.035 if t % 1 else 0), -.18 + .06 * (w if isinstance(w, int) else 0), rng.normal(0, .005) + .012)
# ---------- 2: the bow and a few low piano chords ----------
r2 = Part()
for b, (r, c) in enumerate(CH):
    m = nn(r); m += 12 if m < 35 else 0; r2.put(bass(m, 3.75 * BEAT, .8), b * 4, 0)
    if b % 2 == 0:
        for i, q in enumerate(c.split()[:3]): r2.put(piano(nn(q), 5.5 * BEAT, .4), b * 4 + .02 * i, .15)
# ---------- 3: the melody, on the piano. Twice through, and the second time it leaves more room ----------
M = {0: '0 F#5 1.5 1.5 E5 .5 2 D5 1 3 A4 1', 1: '0 B4 1.5 1.5 D5 .5 2 A4 2', 2: '0 B4 1 1 D5 1 2 F#5 1 3 E5 1', 3: '0 E5 3', 4: '0 F#5 1.5 1.5 E5 .5 2 D5 1 3 A4 1', 5: '0 C#5 1.5 1.5 E5 .5 2 A4 2', 6: '0 B4 1 1 D5 1 2 G5 1 3 F#5 1', 7: '0 E5 2 2 C#5 1 3 E5 1',
     8: '0 F#5 2 2 D5 1 3 F#5 1', 9: '0 E5 1.5 1.5 C#5 .5 2 A4 2', 10: '0 B4 1 1 D5 1 2 A5 1.5 3.5 F#5 .5', 11: '0 F#5 3', 12: '0 G5 1 1 F#5 1 2 E5 1 3 D5 1', 13: '0 E5 2 2.5 B4 .5 3 C#5 1', 14: '0 D5 3.5'}
M2 = {0: '0 F#5 2 2 A5 2', 1: '0 F#5 3', 2: '0 D5 1.5 1.5 E5 .5 2 F#5 2', 3: '0 E5 3', 8: M[8], 9: M[9], 10: M[10], 11: M[11], 12: M[12], 13: M[13], 14: '0 D5 3.5'}
tn = Part(32)
for off, mel in ((0, M), (16, M2)):
    for b, line in mel.items():
        w = line.split()
        for i in range(0, len(w), 3): t, q, l = float(w[i]), w[i + 1], float(w[i + 2]); up = (nn(q) - 69) / 14; tn.put(piano(nn(q), l * BEAT * 1.05, .62 + .16 * up + rng.uniform(-.03, .03)), (off + b) * 4 + t, .12, rng.normal(0, .007) + .016)
def tidy(x, lo): y = np.concatenate([x[-SR:], x, x[:SR]]); return filt(filt(y, 'highpass', lo), 'lowpass', 9000, 1)[SR:-SR]
keys, rhythm, tune = tidy(wet(g.x, hall, .20), 60), tidy(wet(r2.x, hall, .18), 38), tidy(wet(tn.x, hall, .34), 150)
rms = lambda x: np.sqrt((x ** 2).mean()); keys *= .075 / rms(keys); rhythm *= .042 / rms(rhythm); tune *= .055 / rms(tune); mix = np.tile(keys + rhythm, (2, 1)) + tune; k = .8 / np.abs(mix).max(); keys, rhythm, tune = keys * k, rhythm * k, tune * k
def enc(y, name, rate, ch): subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', str(ch), '-i', '-', '-c:a', 'libmp3lame', '-b:a', rate, os.path.join(OUT, name + '.mp3')], input=y.astype('<f4').tobytes(), check=True)
def save(name, x, rate, mono=False): e = int(.25 * SR); y = np.concatenate([x[-e:], x, x[:e]]); y = y.mean(1, keepdims=True) if mono else y; enc(y, name, rate, y.shape[1])
save('keys', keys, '96k'); save('rhythm', rhythm, '64k', True); save('tune', tune, '80k')
# ---------- what a press sounds like: the same guitar and piano, quiet and short ----------
small = room(.9, 3600, .008)[:, 0]; TOUCH = {}; reel = []; at = 0; FIT = ['A4', 'B4', 'C#5', 'D5', 'E5', 'F#5', 'A5']
def add(name, x, lvl, tail=.4):
    global at
    x = np.concatenate([x, np.zeros(int(tail * SR))]); y = x + .16 * fftconvolve(x, small)[:len(x)]; f = int(.1 * SR); y[-f:] *= np.linspace(1, 0, f); y *= lvl / np.abs(y).max(); gap = np.zeros(int(.12 * SR)); TOUCH[name] = [round(at / SR, 4), round(len(y) / SR, 4)]; reel.extend([y, gap]); at += len(y) + len(gap)
def run(ns, gap, f, v=.6, d=.9):
    x = np.zeros(int((gap * len(ns) + d + .6) * SR))
    for i, q in enumerate(ns): y = f(nn(q), d, v); s = int(i * gap * SR); x[s:s + len(y)] += y[:len(x) - s]
    return x
for q in FIT: add(q, guitar(nn(q), .8, .6), .42)
add('tick', guitar(nn('D4'), .05, .35)[:int(.16 * SR)], .2, .1); add('stroke', guitar(nn('A3'), .16, .35), .26, .2); add('door', run(['D3', 'A3', 'D4'], .07, guitar, .6, .9), .5, .2); add('page', run(['E4', 'A4'], .06, guitar, .4, .3), .3, .1); add('send', run(['D4', 'F#4', 'A4', 'D5'], .09, piano, .6, 1.2), .5, .3); add('horn', run(['D4', 'D4', 'F#4'], .15, piano, .6, .2), .4, .1)
enc(np.concatenate(reel), 'touch', '64k', 1)
def fits(c): own = {nn(q) % 12 for q in c[1].split()} | {nn(c[0]) % 12}; return [q for q in FIT if nn(q) % 12 in own]
json.dump({'loop': round(N / SR, 6), 'pre': .125, 'bar': round(BAR, 6), 'touch': TOUCH, 'fit': [fits(c) for c in CH]}, open(os.path.join(OUT, 'sound.json'), 'w'))
print([len(fits(c)) for c in CH], round(N / SR, 2))
