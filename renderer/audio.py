"""Herzbloom – original synthesized score + sound design, synced to the motion timeline (112.5 BPM)."""
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 48000
DUR = 15.0
N = int(SR * DUR)
BEAT = 60 / 112.5
BAR = BEAT * 4
rng = np.random.default_rng(7)

dry = np.zeros((2, N))
verb = np.zeros((2, N))      # reverb send
duck_src = np.zeros(N)       # sidechain trigger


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


# ---------------- score ----------------
F4, A4, C5, E5 = 65, 69, 72, 76
CH = {
    'F': [53, 57, 60, 64], 'Dm': [50, 53, 57, 60], 'Bb': [46, 50, 53, 57], 'C': [48, 52, 55, 57], 'Fa': [53, 57, 60, 67],
}
ROOT = {'F': 41, 'Dm': 38, 'Bb': 34, 'C': 36, 'Fa': 41}
ARP = {
    'F': [65, 69, 72, 76, 72, 69, 77, 72], 'Dm': [62, 65, 69, 72, 69, 65, 74, 69], 'Bb': [62, 65, 69, 74, 69, 65, 70, 74],
    'C': [64, 67, 69, 72, 67, 64, 76, 72], 'Fa': [65, 69, 72, 79, 76, 72, 77, 81],
}


def b2t(bar, beat=0.0):
    return bar * BAR + beat * BEAT


# --- Bar 0 (0 - 2.13): the panic -------------------------------------------------
add(boom(2.0, 90, 30), 0.0, 0.9, 0, send=0.25)
add(crash(1.6, 0.8), 0.0, 0.7, 0)
add(wind(2.9) * 0.16, 0.0, 1.0, 0)
add(boom(1.0, 110, 40) * 0.8, 0.533, 0.8, 0, send=0.2)
add(whoosh(0.32, 600, 2500, curve=1.0), 0.22, 0.5, -0.3)
for k in range(7):  # clock ticking – urgency
    add(tick(k % 2 == 0), 0.8 + k * BEAT / 2, 0.35, 0.25 if k % 2 else -0.25, send=0.15)
# tension drone (C pedal)
td = tt(2.4)
drone = (np.sin(2 * np.pi * mtof(36) * td) + 0.4 * np.sin(2 * np.pi * mtof(43) * td)) * (0.6 + 0.4 * np.sin(2 * np.pi * 7.5 * td)) * np.minimum(1, td / 0.6) * np.clip((2.4 - td) / 0.3, 0, 1)
add(drone * 0.18, 0.0, 1.0, 0)
add(whoosh(0.3, 3000, 400), 1.95, 0.35, 0.3)  # letters fly away

# --- phone ring + split -----------------------------------------------------------
add(phone_bell(0.46), 2.12, 0.55, 0.35, send=0.2)
add(whoosh(0.45, 250, 3800, q=1.6), 2.36, 0.75, -0.2)
add(pop(1400, 500, 0.05) * 0.7, 2.76, 0.6, 0)     # pick-up click
add(pop(700, 240), 2.92, 0.35, 0.2)                # hotline label pop
add(pop(900, 300), 3.2, 0.45, -0.4, send=0.15)     # speech bubble
for k in range(12):                                # chatter blips while bubble types
    add(pop(1100 + (k % 3) * 140, 900, 0.035) * 0.5, 3.3 + k * 0.045, 0.25, -0.4)

# --- music: bars 1-2 (gentle) ------------------------------------------------------
def pluck_bar(bar, chord, start_beat=0.0, end_beat=4.0, step=0.5, gain=0.55, bright=1.0, send=0.35):
    pat = ARP[chord]
    k = 0
    b = start_beat
    while b < end_beat - 1e-6:
        m = pat[k % len(pat)]
        add(pluck(m, 0.9, bright), b2t(bar, b), gain * (1.0 if k % 2 == 0 else 0.78), pan=(-0.35 if k % 2 else 0.35), send=send)
        b += step; k += 1


def pad(bar, chord, beats=4.0, start=0.0, gain=1.0):
    add(saw_pad(CH[chord], beats * BEAT, att=0.25, rel=0.5), b2t(bar, start), gain, 0, send=0.4)


pluck_bar(1, 'F', 1.0, 4.0, gain=0.42, bright=0.7)
pad(1, 'F', 3.0, 1.0, 0.8)
add(bass(ROOT['F'] + 12, 3 * BEAT), b2t(1, 1), 0.5)
pluck_bar(2, 'Dm', 0, 2.5, gain=0.45, bright=0.8)
pad(2, 'Dm', 4.0, 0, 0.9)
add(bass(ROOT['Dm'] + 12, 2 * BEAT), b2t(2, 0), 0.5)
for b in (0, 1):
    add(kick(punch=0.7), b2t(2, b * 2), 0.55); duck_src[int(b2t(2, b * 2) * SR)] = 0.6
add(whoosh(0.4, 200, 3200), 4.45, 0.6, 0.25)       # panel expand
add(boom(0.8, 120, 50) * 0.5, 4.8, 0.5, send=0.2)
# sparkle "idea"
for k, m in enumerate([89, 93, 96, 101]):
    add(bell(m, 1.4), 5.333 + k * 0.055, 0.5, (-0.5 + k * 0.33), send=0.6)
add(hp(noise(0.8), 6000) * np.exp(-tt(0.8) * 5) * 0.12, 5.333, 1.0, 0, send=0.3)
add(riser(0.85), 5.55, 0.8, 0, send=0.25)
add(whoosh(0.4, 400, 6000, curve=0.6, shape='rise'), 6.02, 0.6, 0)

# --- DROP: bars 3-5 ------------------------------------------------------------------
DROP = b2t(3)  # 6.4
add(boom(1.6, 85, 33), DROP, 0.95, send=0.25)
add(crash(2.0, 1.0), DROP, 0.8)
seq = [('Bb', 3), ('C', 4), ('Fa', 5)]
for chord, bar in seq:
    pad(bar, chord, 4.0, 0, 1.0)
    pluck_bar(bar, chord, 0, 4.0, step=0.25, gain=0.36, bright=1.0, send=0.3)
    for b in range(4):
        add(kick(), b2t(bar, b), 0.85); duck_src[int(b2t(bar, b) * SR)] = 1.0
        add(hat(), b2t(bar, b + 0.5), 0.33, 0.3)
        if b in (1, 3):
            add(clap(), b2t(bar, b), 0.5, 0, send=0.35)
        for e in range(2):  # pumping 8th bass
            add(bass(ROOT[chord] + 12, BEAT / 2 * 0.92), b2t(bar, b + e * 0.5), 0.55 if e else 0.4)
# build into payoff (end of bar 4): clap roll
for k in range(8):
    add(clap(), b2t(4, 2.0 + k * 0.25), 0.18 + k * 0.05, (-0.2 if k % 2 else 0.2), send=0.3)
add(riser(0.55, 300, 1800), 10.12, 0.7, 0, send=0.2)
# mug intro spin whoosh + headline
add(whoosh(0.6, 3500, 300, q=1.2), 6.12, 0.5, 0.2)
add(pop(800, 280), 7.0, 0.45, 0.45, send=0.2)      # badge
add(whoosh(0.35, 300, 2500), 7.12, 0.45, -0.2)     # card in
# typing
n1, n2 = 9, 10
for k in range(n1):
    add(key_click(k), 7.47 + k * (0.51 / n1), 0.55, -0.15 + 0.03 * k)
for k in range(n2):
    add(key_click(50 + k), 8.08 + k * (0.44 / n2), 0.55, -0.15 + 0.03 * k)
add(bell(93, 1.2), 7.98, 0.5, 0.2, send=0.5)
add(bell(96, 1.2), 8.52, 0.5, -0.2, send=0.5)
add(whoosh(0.3, 2500, 300), 8.72, 0.4, 0.3)        # card out
add(whoosh(0.7, 300, 2200, q=1.1), 8.85, 0.55, -0.3)  # rotate to handle
add(pop(950, 320), 9.55, 0.5, -0.5, send=0.2)
add(pop(1050, 360), 9.8, 0.5, 0.5, send=0.2)
add(whoosh(0.5, 300, 7000, curve=0.7, shape='rise'), 10.17, 0.6, 0)  # spin-out

# --- PAYOFF: bar 5 ---------------------------------------------------------------------
PAY = b2t(5)  # 10.667
add(boom(1.6, 95, 34), PAY, 0.9, send=0.3)
add(crash(2.2, 1.2), PAY, 0.9)
gl = np.random.default_rng(3)
for k in range(26):  # confetti glitter
    add(bell(96 + int(gl.integers(0, 14)), 0.6) * 0.5, PAY + gl.random() * 0.9, 0.35, gl.random() * 2 - 1, send=0.5)
add(whoosh(0.45, 400, 2600), 11.25, 0.35, 0.3)     # doodle circle
add(pop(1200, 500), 11.62, 0.4, 0.4)

# --- END CARD: bar 6 ------------------------------------------------------------------
add(whoosh(0.55, 250, 5000, q=1.3), 12.42, 0.75, -0.3)
add(boom(1.4, 80, 35) * 0.7, 12.8, 0.7, send=0.3)
pad(6, 'Bb', 2.0, 0, 1.0); pad(6, 'C', 1.0, 2.0, 1.0)
add(bass(ROOT['Bb'] + 12, 2 * BEAT), b2t(6, 0), 0.55)
add(bass(ROOT['C'] + 12, 1 * BEAT), b2t(6, 2), 0.55)
add(kick(), b2t(6, 0), 0.7); duck_src[int(b2t(6, 0) * SR)] = 0.8
add(kick(), b2t(6, 2), 0.6); duck_src[int(b2t(6, 2) * SR)] = 0.7
pluck_bar(6, 'Bb', 0, 2.0, step=0.5, gain=0.34)
pluck_bar(6, 'C', 2.0, 3.0, step=0.25, gain=0.34)
for k, m in enumerate([77, 81, 84, 89, 93, 96]):  # logo shimmer
    add(bell(m, 1.6), 13.333 + k * 0.07, 0.42, -0.6 + k * 0.24, send=0.6)
add(pop(880, 330), 13.867, 0.5, 0, send=0.2)       # CTA
# final chord
FIN = b2t(6, 3)  # 14.4
add(saw_pad([53, 57, 60, 65, 69], 0.9, att=0.02, rel=0.4, bright=12), FIN, 1.3, 0, send=0.6)
for k, m in enumerate([65, 69, 72, 77, 81]):
    add(pluck(m, 1.2), FIN + k * 0.012, 0.45, -0.4 + k * 0.2, send=0.5)
add(bass(ROOT['F'], 0.8), FIN, 0.6)
add(kick(), FIN, 0.8); duck_src[int(FIN * SR)] = 0.9
add(crash(1.2, 0.7), FIN, 0.6)
add(hp(noise(0.5), 5000) * np.sin(np.linspace(0, np.pi, int(0.5 * SR))) * 0.15, 14.4, 1.0, 0.3, send=0.4)  # CTA shine
add(bell(101, 1.0), 14.45, 0.35, 0.4, send=0.6)

# ---------------- mix ----------------
# reverb: stereo exponentially decaying noise IR
ir_len = int(1.9 * SR); ti = np.arange(ir_len) / SR
irL = lp(rng.standard_normal(ir_len), 6500) * np.exp(-ti * 3.6)
irR = lp(rng.standard_normal(ir_len), 6500) * np.exp(-ti * 3.6)
pre = int(0.018 * SR)
irL = np.concatenate([np.zeros(pre), irL]); irR = np.concatenate([np.zeros(pre), irR])
irL /= np.sqrt((irL ** 2).sum()); irR /= np.sqrt((irR ** 2).sum())
vL = signal.fftconvolve(hp(verb[0], 250), irL)[:N]
vR = signal.fftconvolve(hp(verb[1], 250), irR)[:N]
mix = dry + 0.55 * np.vstack([vL, vR])

# sidechain duck (music pumping) – applied lightly to the whole bed except transients is approximated
env = np.ones(N)
for i in np.nonzero(duck_src)[0]:
    n = min(int(0.28 * SR), N - i)
    curve = 1 - duck_src[i] * 0.32 * np.exp(-np.arange(n) / SR * 14)
    env[i:i + n] = np.minimum(env[i:i + n], curve)
mix = mix * (0.75 + 0.25 * env)

# gentle bus glue + limiter
mix = hp(mix, 28)
peak = np.abs(mix).max()
mix = mix / peak * 1.25
mix = np.tanh(mix) / np.tanh(1.25)
t_all = np.arange(N) / SR
fade = np.clip((DUR - t_all) / 0.35, 0, 1) ** 1.5
fade *= np.clip(t_all / 0.004, 0, 1)
mix *= fade
mix *= 10 ** (-1.0 / 20) / np.abs(mix).max()
wavfile.write('audio.wav', SR, (mix.T * 32767).astype(np.int16))
rms = np.sqrt((mix ** 2).mean())
print('ok, rms dBFS', 20 * np.log10(rms))
