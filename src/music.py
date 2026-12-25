"""The studio's own music and press sounds, written here note by note and drawn as sound with numpy. Nothing is sampled or borrowed.
Run: python src/music.py   ->  src/sound/keys.mp3 rhythm.mp3 tune.mp3 touch.mp3 and sound.json
Everything is laid on a ring (a note that rings past the end comes back at the start), so every loop is seamless."""
import json, os, subprocess, sys, numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
SR = 44100; BPM = 84; BEAT = 60 / BPM; BAR = 4 * BEAT; BARS = 16; N = int(round(BARS * BAR * SR)); rng = np.random.default_rng(1958); OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sound'); os.makedirs(OUT, exist_ok=True)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
P = {n: i for i, n in enumerate(['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'])}; nn = lambda s: P[s[:-1]] + 12 * (int(s[-1]) + 1)
def filt(x, kind, f, order=2): return sosfilt(butter(order, f, kind, fs=SR, output='sos'), x, axis=0)
def ring(x, f): y = f(np.concatenate([x, x])); return y[len(x):]                       # filters that wrap round the loop
def shine(x, g, f=1100): return x + g * ring(x, lambda q: filt(q, 'highpass', f, 1))       # lift the top so small speakers carry it
def put(tr, t, x, g=1., pan=0.):
    n = len(tr); i = int(t * SR) % n; a = np.cos((pan + 1) * np.pi / 4) * g; b = np.sin((pan + 1) * np.pi / 4) * g; k = (i + np.arange(len(x))) % n; np.add.at(tr[:, 0], k, x * a); np.add.at(tr[:, 1], k, x * b)
def env(n, a, d): t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / d)
def fade(x, s=.02): k = int(s * SR); g = np.linspace(1, 0, k) ** 2; x[-k:] *= g if x.ndim == 1 else g[:, None]; return x

# ---------- instruments ----------
def rhodes(m, dur, v):
    f = hz(m); n = int((dur + .9) * SR); t = np.arange(n) / SR; dec = 2.6 * (220 / f) ** .45
    body = np.sin(2 * np.pi * f * t + (.7 + 1.9 * v) * np.exp(-t / (.32 * dec)) * np.sin(2 * np.pi * f * t)); tine = np.sin(2 * np.pi * f * 7.02 * t) * np.exp(-t / .055) * .2 * v; low = .18 * np.sin(2 * np.pi * f * .5 * t) * np.exp(-t / .5)
    e = np.minimum(1, t / .004) * np.exp(-t / dec) * np.where(t > dur, np.exp(-(t - dur) / .16), 1); return fade((body + tine + low) * e * v)
def pad(ms, dur, v):
    n = int((dur + 2.4) * SR); t = np.arange(n) / SR; x = np.zeros((n, 2))
    for m in ms:
        for c, s in ((0, -1), (1, 1)):
            for det in (-.06, .05):
                f = hz(m + det * s); ph = rng.uniform(0, 6.28); x[:, c] += sum(np.sin(2 * np.pi * f * k * t + ph * k) / k ** 1.9 for k in range(1, 7))
    e = np.minimum(1, t / 1.3) ** 1.5 * np.where(t > dur, np.exp(-(t - dur) / .6), 1); return fade(x * e[:, None] * v / len(ms), .1)
def bass(m, dur, v):
    f = hz(m); n = int((dur + .25) * SR); t = np.arange(n) / SR; bend = 1 + .012 * np.exp(-t / .03); ph = 2 * np.pi * np.cumsum(f * bend) / SR
    x = np.sin(ph) * np.exp(-t / 1.3) + .42 * np.sin(2 * ph + .3) * np.exp(-t / .45) + .16 * np.sin(3 * ph) * np.exp(-t / .22) + .06 * np.sin(5 * ph) * np.exp(-t / .1); thump = filt(rng.normal(size=n) * np.exp(-t / .012), 'lowpass', 900) * .5
    return fade(np.tanh((x + thump) * 1.15) * np.minimum(1, t / .006) * np.where(t > dur, np.exp(-(t - dur) / .05), 1) * v)
def string(m, v, dur=2.4, soft=.46, pos=.18):                                         # a plucked gut string
    f = hz(m); n = int(dur * SR); d = SR / f - soft; L = int(d); fr = d - L; a, b, c = (1 - soft) * (1 - fr), soft * (1 - fr) + (1 - soft) * fr, soft * fr; ex = rng.uniform(-1, 1, L); ex = filt(np.tile(ex, 3), 'lowpass', min(1500 + 5200 * v, 9000))[-L:]; k = max(1, int(L * pos)); ex = ex - np.roll(ex, k); ex /= np.max(np.abs(ex)); y = np.zeros(n + L + 2); y[:L] = ex; r = .9965 ** (f / 220) if f > 220 else .9965
    y = y.tolist()
    for i in range(L, n): y[i] = r * (a * y[i - L] + b * y[i - L - 1] + c * y[i - L - 2])
    x = np.array(y[:n]); t = np.arange(n) / SR; x = x + .35 * filt(x, 'bandpass', [180, 420]); return fade(x * np.minimum(1, t / .0015) * v, .3)
def thumb(m, v, dur=1.9):                                                               # a thumb piano: soft wood, a clear tone
    f = hz(m); n = int(dur * SR); t = np.arange(n) / SR; q = (440 / f) ** .4; x = np.sin(2 * np.pi * f * t) * np.exp(-t / (.62 * q)) + .16 * np.sin(2 * np.pi * f * 2.005 * t) * np.exp(-t / (.26 * q)) + .11 * np.sin(2 * np.pi * f * 5.41 * t) * np.exp(-t / .05) + .05 * np.sin(2 * np.pi * f * 8.9 * t) * np.exp(-t / .02)
    return fade((x + filt(rng.normal(size=n) * np.exp(-t / .006), 'bandpass', [500, 2600]) * .28) * np.minimum(1, t / .0015) * v, .2)
def kick(v): n = int(.4 * SR); t = np.arange(n) / SR; return fade(np.tanh(np.sin(2 * np.pi * np.cumsum(47 + 74 * np.exp(-t / .028)) / SR) * np.exp(-t / .13) * 1.5) * np.minimum(1, t / .002) * v)
def brush(v): n = int(.32 * SR); t = np.arange(n) / SR; return fade((filt(rng.normal(size=n), 'bandpass', [900, 6200]) * (np.minimum(1, t / .007) * np.exp(-t / .075)) * .7 + np.sin(2 * np.pi * 186 * t) * np.exp(-t / .045) * .35) * v)
def pencil(v, s): n = int(s * SR); t = np.arange(n) / SR; g = .55 + .45 * filt(rng.normal(size=n), 'lowpass', 90) / .06; return fade(filt(rng.normal(size=n), 'bandpass', [2600, 7600]) * np.clip(g, .1, 1.6) * np.sin(np.pi * np.minimum(1, t / s)) ** .8 * v, .01)
def room(sec, dark, pre=.018):
    n = int(sec * SR); t = np.arange(n) / SR; x = rng.normal(size=(n, 2)) * np.exp(-t / (sec / 5.5))[:, None]; x = filt(filt(x, 'lowpass', dark, 1), 'highpass', 220, 1); x = np.concatenate([np.zeros((int(pre * SR), 2)), x]); return x / np.sqrt((x ** 2).sum(0))
def wet(tr, ir, g): n = len(tr); H = np.fft.rfft(np.concatenate([ir, np.zeros((n - len(ir), 2))]), axis=0); return tr + g * np.fft.irfft(np.fft.rfft(tr, axis=0) * H, n=n, axis=0)
def echo(tr, d, g, k=4):
    out = tr.copy(); x = tr
    for i in range(1, k + 1): x = ring(np.roll(x, int(d * SR), 0)[:, ::-1] * g, lambda q: filt(q, 'lowpass', 2600, 1)); out = out + x
    return out
def tape(tr):                                                                           # a slow, small drift, like a worn cassette
    n = len(tr); i = np.arange(n); T = n / SR; off = (.0011 * np.sin(2 * np.pi * round(.55 * T) / T * i / SR) + .0003 * np.sin(2 * np.pi * round(4.1 * T) / T * i / SR)) * SR; p = (i + off) % n; a = p.astype(int); f = (p - a)[:, None]; return tr[a % n] * (1 - f) + tr[(a + 1) % n] * f
beat = lambda bar, b: bar * BAR + b * BEAT + (BEAT / 4 * .17 if round((b % .5) * 100) == 25 else 0) # late sixteenths: the walk has a swing
hum = lambda s=.006: rng.normal(0, s)

# ---------- the harmony: sixteen bars, all white keys, so any press on the page fits any bar ----------
CH = [('D2', 'F3 A3 C4 E4'), ('G2', 'F3 A3 B3 E4'), ('C2', 'E3 G3 B3 D4'), ('A2', 'E3 G3 C4 D4'), ('D2', 'F3 A3 C4 E4'), ('G2', 'F3 A3 C4 E4'), ('E2', 'G3 B3 D4 E4'), ('A2', 'G3 B3 C4 E4'),
      ('F2', 'A3 C4 E4 G4'), ('E2', 'G3 B3 D4 G4'), ('D2', 'F3 A3 C4 E4'), ('C2', 'E3 G3 B3 D4'), ('F2', 'A3 C4 E4 G4'), ('E2', 'G3 B3 D4 E4'), ('D2', 'F3 A3 C4 G4'), ('G2', 'F3 A3 C4 D4')]
keys = np.zeros((N, 2)); air = np.zeros((N, 2))
HITS = [[(0, 1.4, .8), (1.75, .5, .45), (2.5, 1.3, .62)], [(0, 2.2, .75), (2.75, 1.1, .5)], [(0, .6, .78), (1.5, 1.6, .6), (3.5, .45, .4)], [(.5, 1.6, .68), (2.75, 1.1, .55)]]
for b, (r, c) in enumerate(CH):
    ms = [nn(x) for x in c.split()]
    for (at, ln, v) in HITS[[0, 1, 2, 1, 0, 3, 2, 1, 1, 0, 1, 3, 0, 1, 2, 1][b]]:
        for i, m in enumerate(ms): put(keys, beat(b, at) + i * .011 + hum(.004), rhodes(m, ln * BEAT, v * rng.uniform(.82, 1) * (.86 if i in (1, 2) else 1)), .2, (-.35, -.1, .15, .38)[i])
    x = pad([ms[0], ms[2], ms[3] + 12], BAR * .92, 1); k = (int(b * BAR * SR) + np.arange(len(x))) % N; np.add.at(air, k, x)
i = np.arange(N) / SR; T = N / SR; trem = .16 * np.sin(2 * np.pi * round(4.6 * T) / T * i); keys = keys * np.stack([1 + trem, 1 - trem], 1)
keys = ring(np.tanh(keys * 1.5) / 1.5, lambda q: filt(filt(q, 'lowpass', 6500, 1), 'highpass', 70, 1)); keys = shine(keys, .9); air = ring(air, lambda q: filt(filt(q, 'lowpass', 1500), 'highpass', 200, 1)); hall = room(2.6, 3800)
keys = tape(wet(keys + .075 * air, hall, .3))

# ---------- the walk: bass, a soft drum, brushes, and a pencil in place of the shaker ----------
low = np.zeros((N, 2)); kit = np.zeros((N, 2)); FIFTH = 7
for b, (r, c) in enumerate(CH):
    m = nn(r); nx = nn(CH[(b + 1) % BARS][0]); step = nx - 1 if nx - 1 in {x + 12 * o for o in range(1, 6) for x in (0, 2, 4, 5, 7, 9, 11)} else nx + 2; up = m + FIFTH if m < 40 else m - 5
    L = [(0, 1.35, m, .95), (1.75, .55, m, .55), (2.5, .85, up, .8), (3.5, .42, step, .6)] if b % 2 == 0 else [(0, 1.7, m, .95), (2.0, .4, m + 12 if m < 41 else m, .5), (2.75, .7, up, .75)]
    for at, ln, q, v in L: put(low, beat(b, at) + .008 + hum(.004), bass(q, ln * BEAT, v), .3)
    for at, v in ([(0, 1), (1.75, .5), (2.5, .85)] if b % 2 == 0 else [(0, 1), (2.25, .55), (2.75, .8)]): put(kit, beat(b, at) + hum(.003), kick(v), .46)
    for at, v in [(1, .9), (3, 1)] + ([(3.75, .32)] if b % 4 == 3 else []) + ([(1.75, .2)] if b % 2 else []): put(kit, beat(b, at) + .012 + hum(.004), brush(v), .2, .08)
    for s in range(16):
        if (b % 8 == 7 and s > 11): continue
        put(kit, beat(b, s / 4) + hum(.004), pencil((.9 if s % 4 == 2 else .42 if s % 2 == 0 else .26) * rng.uniform(.75, 1.1), .1 if s % 4 == 2 else .055), .2, -.28 if s % 2 else .22)
low = ring(low, lambda q: filt(q, 'lowpass', 1700, 1)); kit = shine(kit, 1.1, 700); kit = wet(kit, room(.7, 5200, .006), .16); rhythm = ring(np.tanh((low + kit) * 1.35) / 1.35, lambda q: filt(q, 'highpass', 32))

# ---------- the tune: thirty-two bars, a gut string that asks and a thumb piano that answers ----------
M = 2 * N; ask = np.zeros((M, 2)); ans = np.zeros((M, 2))
A = [(0, .5, 'A4', .8), (0, 1, 'C5', .7), (0, 1.75, 'D5', .85), (0, 3, 'C5', .6), (1, .5, 'A4', .7), (1, 1.5, 'G4', .75), (2, .5, 'E4', .7), (2, 1, 'G4', .7), (2, 1.75, 'A4', .85), (3, 0, 'G4', .55), (3, .75, 'E4', .6)]
A2 = [(4, .5, 'A4', .8), (4, 1, 'C5', .7), (4, 1.75, 'E5', .9), (4, 3, 'D5', .65), (5, .5, 'C5', .7), (5, 1.25, 'D5', .6), (5, 1.5, 'C5', .6), (5, 2.5, 'A4', .75), (6, .5, 'G4', .7), (6, 1.75, 'B4', .7), (7, 0, 'A4', .85)]
B = [(8, .5, 'E5', .8), (8, 1.75, 'G5', .85), (8, 2.5, 'E5', .65), (9, .5, 'D5', .75), (9, 1.75, 'B4', .7), (10, .5, 'C5', .75), (10, 1.5, 'A4', .7), (10, 2.5, 'E4', .6), (11, .5, 'G4', .8), (12, .5, 'E5', .8), (12, 1.75, 'G5', .85), (12, 2.75, 'A5', .8), (13, .5, 'G5', .75), (13, 1.5, 'E5', .65), (14, .5, 'D5', .75), (14, 1.5, 'C5', .7), (14, 2.5, 'A4', .65), (15, .5, 'C5', .7), (15, 1.75, 'D5', .8)]
C = [(1, 2.75, 'E5', .6), (1, 3.25, 'D5', .5), (3, 2, 'C5', .6), (3, 2.5, 'D5', .55), (3, 3, 'G5', .65), (5, 3.25, 'E5', .5), (7, 1.5, 'E5', .6), (7, 2, 'G5', .6), (7, 2.5, 'A5', .6), (7, 3.25, 'E5', .5), (9, 2.75, 'D5', .5), (9, 3.25, 'G5', .6), (11, 1.75, 'D5', .6), (11, 2.25, 'E5', .6), (11, 2.75, 'G5', .6), (13, 2.75, 'D5', .5), (13, 3.25, 'E5', .5), (15, 2.75, 'G4', .55), (15, 3.25, 'A4', .5)]
for b, at, n, v in A + A2 + B: put(ask, beat(b, at) + hum(.007), string(nn(n), v), .3, -.18)
for b, at, n, v in C: put(ans, beat(b, at) + hum(.006), thumb(nn(n), v), .26, .3)
for b, at, n, v in [(b + 16, at, n, v) for b, at, n, v in A2 + B if b not in (6, 9, 13)]: put(ans, beat(b, at) + hum(.006), thumb(nn(n), v), .27, .2)   # second time round, they swap
for b, at, n, v in C: put(ask, beat(b + 16, at) + hum(.007), string(nn(n) - 12 if nn(n) > 76 else nn(n), v), .26, -.25)
tune = wet(echo(ring(ask, lambda q: filt(filt(q, 'lowpass', 4600, 1), 'highpass', 120, 1)), BEAT * .75, .3, 3) + echo(ans, BEAT * .75, .34, 4), hall, .34); tune = shine(tune, .7)

# ---------- level them together, then save ----------
rms = lambda x: np.sqrt((x ** 2).mean()); keys *= .085 / rms(keys); rhythm *= .078 / rms(rhythm); tune *= .05 / rms(tune); mix = np.tile(keys + rhythm, (2, 1)) + tune; g = .8 / np.abs(mix).max(); keys, rhythm, tune = keys * g, rhythm * g, tune * g
def save(name, x, rate, mono=False):
    pre, post = int(.25 * SR), int(.25 * SR); y = np.concatenate([x[-pre:], x, x[:post]]); y = y.mean(1, keepdims=True) if mono else y; p = subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', str(y.shape[1]), '-i', '-', '-c:a', 'libmp3lame', '-b:a', rate, os.path.join(OUT, name + '.mp3')], input=y.astype('<f4').tobytes()); assert p.returncode == 0
save('keys', keys, '96k'); save('rhythm', rhythm, '80k', True); save('tune', tune, '80k')

# ---------- what a press sounds like ----------
small = room(1.1, 4200, .008); TOUCH = {}; reel = []; at = 0
def add(name, x, g):
    global at
    x = np.concatenate([x, np.zeros(int(.5 * SR))]); st = np.stack([x, x], 1); w = fftconvolve(st, small, axes=0)[:len(x)]; y = (st + .2 * w).mean(1); y = fade(y * g / np.abs(y).max(), .08); gap = np.zeros(int(.12 * SR)); TOUCH[name] = [round(at / SR, 4), round(len(y) / SR, 4)]; reel.extend([y, gap]); at += len(y) + len(gap)
for n in ['G4', 'A4', 'C5', 'D5', 'E5', 'G5', 'A5']: add(n, thumb(nn(n), .9, 1.1), .62)
def tap(f, d, v): n = int(.09 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f * t) * np.exp(-t / d) + filt(rng.normal(size=n) * np.exp(-t / .004), 'bandpass', [1200, 5000]) * .7) * np.minimum(1, t / .0008) * v
add('tick', tap(940, .012, 1), .3); add('stroke', pencil(1, .24), .34)
n = int(1.15 * SR); t = np.arange(n) / SR; latch = np.zeros(n); L = tap(620, .016, 1); latch[:len(L)] = L; k = int(.07 * SR); L = tap(390, .022, 1); latch[k:k + len(L)] += L * .9           # a handle, a hinge, then the room behind it
f = 150 + 120 * np.sin(np.pi * np.clip((t - .12) / .6, 0, 1)); saw = 2 * ((np.cumsum(f * (1 + .05 * filt(rng.normal(size=n), 'lowpass', 30) / .03)) / SR) % 1) - 1; hinge = filt(saw, 'bandpass', [500, 1500]) * np.sin(np.pi * np.clip((t - .12) / .6, 0, 1)) ** 2 * .10; sweep = filt(rng.normal(size=n), 'lowpass', 620) * np.sin(np.pi * np.clip((t - .25) / .9, 0, 1)) ** 1.6 * 1.1; thud = np.sin(2 * np.pi * 62 * t) * np.exp(-np.clip(t - .62, 0, 9) / .12) * (t > .62) * np.minimum(1, np.clip(t - .62, 0, 1) / .01) * .8
add('door', latch * .8 + hinge + sweep + thud, .6)
n = int(.42 * SR); t = np.arange(n) / SR; add('page', filt(rng.normal(size=n), 'bandpass', [500, 3800]) * np.sin(np.pi * np.minimum(1, t / .42)) ** 2.4 * (.7 + .3 * np.sin(2 * np.pi * 23 * t)), .26)
x = np.zeros(int(2.2 * SR))
for i, q in enumerate(['C5', 'E5', 'G5', 'D6']): y = thumb(nn(q), .8, 1.6); s = int(i * .085 * SR); x[s:s + len(y)] += y[:len(x) - s]
add('send', x, .62)
n = int(.62 * SR); t = np.arange(n) / SR; on = ((t < .2) | ((t > .28) & (t < .56))).astype(float); on = filt(on, 'lowpass', 60, 1); add('horn', filt(sum(np.tanh(3 * np.sin(2 * np.pi * f * t)) for f in (392, 494)), 'bandpass', [350, 2600]) * on, .3)
r = np.concatenate(reel)[:, None]; pad0 = np.zeros((int(.05 * SR), 1)); p = subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '64k', os.path.join(OUT, 'touch.mp3')], input=r.astype('<f4').tobytes()); assert p.returncode == 0
json.dump({'loop': round(N / SR, 6), 'pre': .125, 'bar': round(BAR, 6), 'touch': TOUCH, 'fit': [[n for n in ['G4', 'A4', 'C5', 'D5', 'E5', 'G5', 'A5'] if any((nn(n) - nn(x)) % 12 == 0 for x in c.split())] for r, c in CH]}, open(os.path.join(OUT, 'sound.json'), 'w'))
