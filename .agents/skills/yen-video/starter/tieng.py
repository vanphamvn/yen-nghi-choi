"""Sounds of the video, all computed: no recording, no music, no spoken words. The times T come from scenes.js. Writes out/mix.wav.
When you rename a time in T, change T["..."] below too. Test it: run this file with the Python of the render tools."""
import re, json, numpy as np, soundfile as sf
from pathlib import Path
D = Path(__file__).parent; J = (D / "scenes.js").read_text()
T = {k: float(v) for k, v in re.findall(r"(\w+): ([\d.]+)", re.search(r"const T = \{(.*?)\}", J)[1])}
assert abs(json.loads((D / "out/timeline.json").read_text())[-1]["dur"] - T["het"]) < .01, "T.het and out/timeline.json are different"
R = 44100; n = int(R * T["het"]); t = np.arange(n) / R; g = np.random.default_rng(1); mix = np.zeros(n)
def loc(x, lo, hi): F = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / R); return np.fft.irfft(F / (1 + (lo / np.maximum(f, 1)) ** 4) / (1 + (f / hi) ** 4), len(x))  # keeps only lo to hi Hz
def to1(x): return x / np.abs(x).max()
def dat(a, x, v): i = int(a * R); m = min(len(x), n - i); mix[i:i + m] += x[:m] * v  # puts sound x at second a, v = loudness
def nho(f0, f1, d, k=5): m = int(R * d); u = np.arange(m) / R; return np.sin(2 * np.pi * np.cumsum(np.linspace(f0, f1, m)) / R) * np.exp(-u * k / d) * np.minimum(1, u * 400)  # a drop, a knock
def gio(d, lo, hi): m = int(R * d); return to1(loc(g.standard_normal(m), lo, hi) * np.sin(np.pi * np.arange(m) / m) ** 2)  # something moves past
def tieng(a, s, base, v, d=.13, truot=0):  # one mumbled syllable: s = tone in semitones, truot = slide
    m = int(R * d); u = np.arange(m) / R; p = 2 * np.pi * np.cumsum(base * 2 ** ((s + truot * np.linspace(0, 1, m)) / 12)) / R
    dat(a, to1((np.sin(p) + .45 * np.sin(2 * p) + .2 * np.sin(3 * p)) * np.sin(np.pi * u / d) ** .7), v)
def cau(a, tones, base, v=.2, b=.14): [tieng(a + i * b, s, base, v) for i, s in enumerate(tones)]  # a sentence, one tone for each syllable
KHACH, CHU = 300, 220
mix += to1(loc(g.standard_normal(n), 90, 600)) * (.85 + .15 * np.sin(2 * np.pi * .4 * t)) * .06  # the yard is never quite silent
cau(T["chao"], (0, 2, -1, 1, 3, 0), KHACH)
dat(T["tay"], gio(.4, 300, 1500), .12); cau(T["hoi"], (-1, 2, 0, 4, 1, 3), CHU)
for i in range(6): dat(T["im"] + i * .12, nho(260 + 40 * i, 420 + 40 * i, .08), .14)  # drinking through a straw
cau(T["cuoi"], (2, 6), KHACH, .24, .18); dat(T["cuoi"], nho(190, 90, .12), .2)
x = np.tanh(mix * 1.5); x = x / np.abs(x).max() * .85; k = int(R * .15); x[-k:] *= np.linspace(1, 0, k); sf.write(D / "out/mix.wav", x, R); print("sound", round(n / R, 1), "s")
