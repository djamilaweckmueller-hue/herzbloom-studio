"""Herzbloom – gemeinsame Klangbibliothek für alle Videos (aus dem Herztassen-Video, 21.12.2026).

Verwendung im audio.py eines Videos:
    import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'lib'))
    from sound import *          # SR, N, DUR, dry, verb, duck_src, add, Instrumente …
    add(pluck(72), 1.0, 0.5, pan=-0.2, send=0.3)
    finish('audio.wav')

Die Länge kommt aus der Umgebungsvariable VIDEO_DUR (Standard 15 s).
"""
import os
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 48000
DUR = float(os.environ.get('VIDEO_DUR', 15))
N = int(SR * DUR)
rng = np.random.default_rng(7)

dry = np.zeros((2, N))
verb = np.zeros((2, N))      # Hall-Send
duck_src = np.zeros(N)       # Sidechain-Auslöser


def duck(t, amount=0.6):
    i = int(t * SR)
    if 0 <= i < N:
        duck_src[i] = max(duck_src[i], amount)

def mtof(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def tt(dur):
    return np.arange(int(dur * SR)) / SR


def place(buf, sig, t, gain=1.0, pan=0.0):
    i = int(round(t * SR))
    if i >= N:
        return
    if i < 0:
        sig = sig[-i:]
        i = 0
    n = min(len(sig), N - i)
    gl = gain * np.cos((pan + 1) * np.pi / 4) * 1.4142
    gr = gain * np.sin((pan + 1) * np.pi / 4) * 1.4142
    buf[0, i:i + n] += sig[:n] * gl
    buf[1, i:i + n] += sig[:n] * gr


def add(sig, t, gain=1.0, pan=0.0, send=0.0):
    place(dry, sig, t, gain, pan)
    if send:
        place(verb, sig, t, gain * send, pan)


def env_adsr(n, a=0.005, d=0.1, s=0.7, r=0.2, length=None):
    a_n, d_n, r_n = int(a * SR), int(d * SR), int(r * SR)
    length = n if length is None else int(length * SR)
    e = np.zeros(n)
    k = 0
    seg = np.linspace(0, 1, max(a_n, 1)); e[k:k + len(seg)] = seg[:n - k]; k += len(seg)
    if k < n:
        seg = np.linspace(1, s, max(d_n, 1)); m = min(len(seg), n - k); e[k:k + m] = seg[:m]; k += m
    if k < length:
        e[k:min(length, n)] = s; k = min(length, n)
    if k < n:
        seg = np.linspace(e[k - 1] if k else s, 0, max(r_n, 1)); m = min(len(seg), n - k); e[k:k + m] = seg[:m]; k += m
    return e


def bp(x, lo, hi, order=2):
    sos = signal.butter(order, [lo, hi], btype='band', fs=SR, output='sos')
    return signal.sosfilt(sos, x)


def hp(x, f, order=2):
    return signal.sosfilt(signal.butter(order, f, btype='high', fs=SR, output='sos'), x)


def lp(x, f, order=2):
    return signal.sosfilt(signal.butter(order, f, btype='low', fs=SR, output='sos'), x)


def noise(d):
    return rng.standard_normal(int(d * SR))


def svf_sweep(x, f0, f1, q=2.0, curve=1.0):
    """state-variable bandpass with exponential frequency sweep"""
    n = len(x)
    u = np.linspace(0, 1, n) ** curve
    fc = f0 * (f1 / f0) ** u
    g = np.tan(np.pi * np.minimum(fc, SR * 0.45) / SR)
    k = 1 / q
    y = np.zeros(n)
    ic1 = ic2 = 0.0
    for i in range(n):
        gi = g[i]
        a1 = 1 / (1 + gi * (gi + k)); a2 = gi * a1; a3 = gi * a2
        v3 = x[i] - ic2
        v1 = a1 * ic1 + a2 * v3
        v2 = ic2 + a2 * ic1 + a3 * v3
        ic1 = 2 * v1 - ic1; ic2 = 2 * v2 - ic2
        y[i] = v1
    return y




# ---------------- instruments ----------------
def kick(d=0.45, punch=1.0):
    t = tt(d)
    f = 48 + 120 * np.exp(-t * 32)
    ph = 2 * np.pi * np.cumsum(f) / SR
    s = np.sin(ph) * np.exp(-t * 7.5)
    click = hp(noise(0.012), 2500) * np.exp(-tt(0.012) * 300) * 0.25 * punch
    s[:len(click)] += click
    return np.tanh(s * 1.6) * 0.9


def clap():
    d = 0.35; t = tt(d); s = np.zeros(len(t))
    for k, off in enumerate([0, 0.011, 0.022]):
        i = int(off * SR); n = len(t) - i
        s[i:] += noise(n / SR) * np.exp(-tt(n / SR) * (180 if k < 2 else 22))
    return bp(s, 900, 3200) * 0.9


def hat(d=0.06, open_=False):
    n = noise(d if not open_ else 0.25)
    return hp(n, 7500) * np.exp(-tt(len(n) / SR) * (55 if not open_ else 14)) * 0.5


def pluck(m, d=0.9, bright=1.0):
    t = tt(d); f = mtof(m); s = np.zeros(len(t))
    for h in range(1, 10):
        if f * h > SR * 0.45:
            break
        amp = (1 / h ** 1.25) * (bright if h > 2 else 1)
        s += amp * np.sin(2 * np.pi * f * h * t * (1 + 0.0007 * h)) * np.exp(-t * (3.2 + h * 2.4))
    s *= np.minimum(1, t / 0.003)
    return s * 0.35


def bell(m, d=1.6):
    t = tt(d); f = mtof(m); s = np.zeros(len(t))
    for r, a, dec in [(1, 1, 3.2), (2.756, .45, 6), (5.404, .25, 11), (8.933, .12, 18)]:
        s += a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * dec)
    s *= np.minimum(1, t / 0.002)
    return s * 0.28


def saw_pad(notes, d, att=0.35, rel=0.6, bright=10):
    t = tt(d + rel); s = np.zeros(len(t))
    for m in notes:
        for det in (-0.09, 0.0, 0.11):
            f = mtof(m + det)
            for h in range(1, bright + 1):
                s += ((-1) ** (h + 1)) * np.sin(2 * np.pi * f * h * t + det * 3) / h * (0.92 ** h)
    e = env_adsr(len(t), att, 0.4, 0.8, rel, length=d)
    return s * e * 0.035


def bass(m, d, drive=1.3):
    t = tt(d); f = mtof(m)
    s = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(4 * np.pi * f * t) + 0.12 * np.sin(6 * np.pi * f * t)
    e = env_adsr(len(t), 0.006, 0.12, 0.75, 0.05, length=d - 0.05)
    return np.tanh(s * drive) * e * 0.5


def boom(d=1.8, f0=70, f1=32):
    t = tt(d)
    f = f1 + (f0 - f1) * np.exp(-t * 6)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.4)
    s += lp(noise(d), 900) * np.exp(-t * 9) * 0.5
    return np.tanh(s * 1.4)


def crash(d=1.8, g=1.0):
    n = hp(noise(d), 4500) * np.exp(-tt(d) * 2.6)
    n[:200] *= np.linspace(0, 1, 200)
    return n * 0.22 * g


def whoosh(d=0.5, f0=300, f1=4000, q=1.4, curve=1.0, shape='bell'):
    x = noise(d)
    y = svf_sweep(x, f0, f1, q=q, curve=curve)
    u = np.linspace(0, 1, len(y))
    e = np.sin(np.pi * u) ** 1.5 if shape == 'bell' else u ** 2.2
    return y * e * 0.55


def riser(d, f0=180, f1=1400):
    t = tt(d); u = t / d
    f = f0 * (f1 / f0) ** (u ** 1.6)
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.5 * np.sin(2 * np.pi * np.cumsum(f * 1.5) / SR)
    nz = svf_sweep(noise(d), 400, 9000, q=1.2, curve=1.6)
    return (tone * 0.12 + nz * 0.5) * u ** 2.5


def tick(hi=True):
    f = 2400 if hi else 1700
    t = tt(0.05)
    return (np.sin(2 * np.pi * f * t) * np.exp(-t * 160) + bp(noise(0.05), 2500, 6000) * np.exp(-t * 300) * 0.4) * 0.5


def key_click(seed):
    r = np.random.default_rng(seed)
    t = tt(0.06)
    s = bp(r.standard_normal(len(t)), 2200, 6500) * np.exp(-t * 170)
    s += np.sin(2 * np.pi * (180 + r.random() * 60) * t) * np.exp(-t * 90) * 0.6
    return s * 0.5


def pop(f0=900, f1=260, d=0.14):
    t = tt(d)
    f = f1 + (f0 - f1) * np.exp(-t * 40)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 26) * 0.55


def phone_bell(d=0.48):
    t = tt(d); s = np.zeros(len(t))
    period = 1 / 22.0
    k = 0
    while k * period < d:
        t0 = k * period; i = int(t0 * SR)
        f = 1180 if k % 2 == 0 else 1395
        tl = t[: len(t) - i]
        stroke = sum(a * np.sin(2 * np.pi * f * r * tl) * np.exp(-tl * dc) for r, a, dc in [(1, 1, 9), (2.43, .5, 16), (3.9, .25, 25), (5.2, .12, 30)])
        s[i:] += stroke
        k += 1
    e = np.minimum(1, t / 0.01) * np.where(t < d - 0.08, 1, np.clip((d - t) / 0.08, 0, 1))
    tail = np.exp(-np.maximum(0, t - (d - 0.08)) * 0) * e
    return np.tanh(s * 0.35) * tail * 0.5


def wind(d):
    x = noise(d)
    b, a = [0.02], [1, -0.98]
    br = signal.lfilter(b, a, x)
    br = bp(br, 120, 1600)
    t = tt(d)
    mod = 0.6 + 0.4 * np.sin(2 * np.pi * 0.35 * t) * np.sin(2 * np.pi * 0.13 * t + 1)
    return br * mod / (np.abs(br).max() + 1e-9)




# ---------------- verspielte Instrumente (neu für die Teddy-Serie) ----------------
def knock(d=0.16, f=190, bright=1.0):
    """Holzklopfen auf einer Geschenkbox"""
    t = tt(d)
    body = np.sin(2 * np.pi * f * t) * np.exp(-t * 38) + 0.6 * np.sin(2 * np.pi * f * 2.31 * t) * np.exp(-t * 60)
    click = bp(noise(d), 1200, 5200) * np.exp(-t * 220) * 0.55 * bright
    return np.tanh((body + click) * 1.3) * 0.6


def marimba(m, d=0.7):
    t = tt(d); f = mtof(m)
    s = np.sin(2 * np.pi * f * t) * np.exp(-t * 6) + 0.35 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t * 22) + 0.12 * np.sin(2 * np.pi * f * 9.2 * t) * np.exp(-t * 40)
    s *= np.minimum(1, t / 0.002)
    return s * 0.42


def glock(m, d=1.4):
    t = tt(d); f = mtof(m); s = np.zeros(len(t))
    for r, a, dec in [(1, 1, 2.6), (2.76, .3, 7), (5.4, .14, 14)]:
        s += a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * dec)
    s *= np.minimum(1, t / 0.001)
    return s * 0.24


def boing(d=0.42, f0=180, f1=520, wob=17):
    """Federndes Spielzeug-Boing"""
    t = tt(d); u = t / d
    f = f0 + (f1 - f0) * (1 - np.exp(-u * 5)) + 40 * np.sin(2 * np.pi * wob * t) * np.exp(-u * 2)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.3 * np.sin(4 * np.pi * np.cumsum(f) / SR)
    return s * np.exp(-u * 4) * np.minimum(1, t / 0.004) * 0.4


def gliss(m0, m1, d=0.6, step=0.035, inst=None):
    """schnelles Glitzer-Glissando aus Glockentönen"""
    out = np.zeros(int((d + 1.5) * SR))
    k = 0
    notes = np.linspace(m0, m1, max(2, int(d / step)))
    for m in notes:
        sig = (inst or glock)(int(round(m)), 1.2)
        i = int(k * step * SR); n = min(len(sig), len(out) - i)
        out[i:i + n] += sig[:n] * (0.55 + 0.45 * k / len(notes))
        k += 1
    return out * 0.6


def soft_kick(d=0.32):
    return kick(d, punch=0.5) * 0.8


def shaker(d=0.09):
    n = hp(noise(d), 5000)
    t = tt(d)
    return n * np.sin(np.pi * np.minimum(1, t / d)) ** 2 * 0.35


# ---------------- Mischpult ----------------
def finish(path='audio.wav', verb_amt=0.55, verb_time=1.9, fade_out=0.35):
    """Hall, Sidechain, Limiter, Fade – schreibt die fertige WAV. fade_out kurz wählen, wenn das Video als Schleife läuft."""
    ir_len = int(verb_time * SR); ti = np.arange(ir_len) / SR
    irL = lp(rng.standard_normal(ir_len), 6500) * np.exp(-ti * 3.6)
    irR = lp(rng.standard_normal(ir_len), 6500) * np.exp(-ti * 3.6)
    pre = int(0.018 * SR)
    irL = np.concatenate([np.zeros(pre), irL]); irR = np.concatenate([np.zeros(pre), irR])
    irL /= np.sqrt((irL ** 2).sum()); irR /= np.sqrt((irR ** 2).sum())
    vL = signal.fftconvolve(hp(verb[0], 250), irL)[:N]
    vR = signal.fftconvolve(hp(verb[1], 250), irR)[:N]
    mix = dry + verb_amt * np.vstack([vL, vR])
    env = np.ones(N)
    for i in np.nonzero(duck_src)[0]:
        n = min(int(0.28 * SR), N - i)
        curve = 1 - duck_src[i] * 0.32 * np.exp(-np.arange(n) / SR * 14)
        env[i:i + n] = np.minimum(env[i:i + n], curve)
    mix = mix * (0.75 + 0.25 * env)
    mix = hp(mix, 28)
    mix = mix / (np.abs(mix).max() + 1e-12) * 1.25
    mix = np.tanh(mix) / np.tanh(1.25)
    t_all = np.arange(N) / SR
    fade = np.clip((DUR - t_all) / fade_out, 0, 1) ** 1.5
    fade *= np.clip(t_all / 0.004, 0, 1)
    mix *= fade
    mix *= 10 ** (-1.0 / 20) / np.abs(mix).max()
    wavfile.write(path, SR, (mix.T * 32767).astype(np.int16))
    rms = np.sqrt((mix ** 2).mean())
    print('ok, rms dBFS %.1f' % (20 * np.log10(rms)))
