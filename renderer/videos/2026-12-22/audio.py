"""Herzbloom 22.12.2026 – Teddy-Serie, Prolog: verspielte Musik + Geräusche, 120 BPM (ein Schlag = 0,5 s)."""
import os
import sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'lib'))
from sound import *  # noqa: E402,F401,F403

BEAT = 0.5
rng2 = np.random.default_rng(22)

CH = {  # Akkordtöne (MIDI)
    'F': [53, 57, 60, 65], 'C': [48, 55, 60, 64], 'Dm': [50, 57, 62, 65], 'Bb': [46, 53, 58, 62], 'Fh': [57, 60, 65, 69],
}
ROOT = {'F': 41, 'C': 36, 'Dm': 38, 'Bb': 34, 'Fh': 41}
ARP = {
    'F': [72, 77, 81, 77, 84, 81, 77, 81], 'C': [72, 76, 79, 76, 84, 79, 76, 79], 'Dm': [74, 77, 81, 77, 86, 81, 77, 81],
    'Bb': [74, 77, 82, 77, 86, 82, 77, 82], 'Fh': [77, 81, 84, 81, 89, 84, 81, 84],
}
PROG = [(2.5, 'F'), (4.0, 'C'), (5.0, 'Fh'), (6.0, 'Bb'), (7.0, 'C'), (8.0, 'Dm'), (9.0, 'Bb'), (10.0, 'C'),
        (10.5, 'Fh'), (11.5, 'Dm'), (12.0, 'Bb'), (12.5, 'C'), (13.0, 'F'), (15.0, None)]


def psst(d=0.42):
    n = hp(noise(d), 3200)
    t = tt(d)
    e = np.minimum(1, t / 0.04) * np.exp(-np.maximum(0, t - 0.08) * 7)
    return n * e * 0.35


def marker(d):
    """Filzstift auf Papier – für die gezeichneten Linien"""
    n = bp(noise(d), 1800, 5200)
    t = tt(d)
    return n * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 9 * t))) * np.sin(np.pi * np.minimum(1, t / d)) * 0.16


# ---------- Intro: die Box wackelt ----------
add(boom(1.4, 80, 34) * 0.6, 0.0, 0.7, send=0.2)
add(gliss(84, 96, 0.35), 0.0, 0.25, 0.2, send=0.4)
add(psst(), 0.06, 0.8, 0)
add(whoosh(0.35, 500, 3000), 0.18, 0.35, -0.2)
td = tt(2.6)  # leiser Teppich: F-Quint-Bordun mit Schwebung
drone = (np.sin(2 * np.pi * mtof(41) * td) + 0.5 * np.sin(2 * np.pi * mtof(48) * td)) * (0.75 + 0.25 * np.sin(2 * np.pi * 4 * td))
add(drone * np.minimum(1, td / 0.4) * np.clip((2.6 - td) / 0.2, 0, 1) * 0.12, 0.0, 1.0)
for k in range(10):
    add(shaker(), 0.25 + k * 0.25, 0.22, 0.3 if k % 2 else -0.3)
for i, k in enumerate([0.5, 1.0, 1.5]):
    hits = [0, 0.09] if i < 2 else [0, 0.08, 0.16]
    for j, o in enumerate(hits):
        add(knock(0.18, 175 + 12 * j + 8 * i), k + o, 0.9 - 0.12 * j, -0.15 + 0.15 * i, send=0.15)
    add(boom(0.5, 120, 55) * 0.35, k, 0.5)
    add(pop(1100 + 140 * i, 420, 0.12), k + 0.02, 0.45, 0.2 * (i - 1), send=0.2)
    add(marimba(72 + [0, 4, 7][i], 0.5), k + 0.03, 0.35, 0.2, send=0.25)
add(riser(0.6, 200, 1800), 2.0, 0.55)
add(whoosh(0.55, 200, 5000, q=1.6, shape='up'), 2.02, 0.6, 0)

# ---------- Herz-Iris: Bloomy ----------
add(pop(1500, 600, 0.09), 2.43, 0.5, 0)
add(boom(0.9, 110, 45) * 0.5, 2.6, 0.55, send=0.2)
add(gliss(77, 96, 0.3), 2.5, 0.35, 0.1, send=0.5)
add(pop(1200, 700, 0.06), 2.76, 0.3, -0.3)           # Chip
add(glock(98, 0.9), 2.88, 0.25, 0.4, send=0.5)       # Augen-Glitzer
add(pop(900, 330), 3.0, 0.55, -0.2, send=0.2)        # Sprechblase
for k in range(6):                                    # „Hallo!“ Buchstaben
    add(pop(1300 + k * 90, 900, 0.04) * 0.6, 3.08 + k * 0.05, 0.3, -0.2)
add(pop(1700, 1100, 0.05), 3.46, 0.3, 0.3)
add(glock(101, 0.9), 4.22, 0.22, 0.4, send=0.5)
add(whoosh(0.3, 1500, 500), 4.72, 0.25, 0)
add(whoosh(0.22, 300, 2600, shape='up'), 4.8, 0.45, 0)

# ---------- Pop-up: „Das ist Bloomy.“ ----------
add(boing(0.45, 170, 560), 5.0, 0.6, 0, send=0.2)
add(crash(1.4, 0.7), 5.0, 0.55)
for k in range(2):
    add(key_click(40 + k), 5.15 + k * 0.14, 0.3, 0.2)
for k, m in enumerate([77, 79, 81, 84, 86, 89, 93]):  # „Bloomy.“ – ein Ton pro Buchstabe
    add(marimba(m, 0.6), 5.32 + k * 0.07, 0.42, -0.3 + k * 0.1, send=0.3)
for i, k in enumerate([6.0, 6.5, 7.0]):              # Herzen aus der Pfote
    add(pop(1000 + 250 * i, 500, 0.1), k, 0.45, 0.35, send=0.25)
    add(glock([93, 96, 101][i], 1.0), k + 0.02, 0.3, 0.35, send=0.5)
add(marker(0.7), 6.2, 0.6, 0.15)                      # Herz-Lasso

# ---------- Herz-Übergang: wohnt bei Herzbloom ----------
add(whoosh(0.4, 300, 4200, q=1.5), 7.72, 0.55, -0.3)
add(gliss(84, 98, 0.25), 7.85, 0.3, -0.2, send=0.5)
add(boom(0.8, 100, 45) * 0.4, 8.0, 0.45, send=0.2)
for k in range(10):
    add(key_click(70 + k) * 0.7, 8.12 + k * 0.042, 0.22, 0.1)
add(whoosh(0.28, 700, 3000, shape='up'), 8.4, 0.35, -0.1)
add(bell(84, 1.6), 8.55, 0.35, -0.2, send=0.5)
add(bell(89, 1.6), 8.72, 0.3, 0.2, send=0.5)
add(marker(0.45), 9.1, 0.55, 0)
add(glock(100, 0.9), 9.6, 0.25, 0.2, send=0.5)
add(whoosh(0.3, 2400, 600), 9.88, 0.3, 0)

# ---------- Zoom in die Tasse, Aufprall, Sneak Peek ----------
add(riser(0.55, 250, 2400), 9.95, 0.6)
add(whoosh(0.5, 200, 6000, q=1.8, shape='up'), 10.0, 0.6, 0)
for k in range(8):                                    # Trommelwirbel
    add(clap() * (0.4 + 0.08 * k), 10.0 + k * 0.0625, 0.35, 0)
add(boom(1.6, 95, 30), 10.5, 0.6, send=0.3)
add(crash(1.8, 1.0), 10.5, 0.55)
add(gliss(84, 103, 0.45), 10.5, 0.35, 0, send=0.5)
for k in range(9):                                    # Konfetti-Plopps
    add(pop(1100 + rng2.random() * 900, 500, 0.06) * 0.5, 10.55 + rng2.random() * 0.5, 0.25, rng2.random() * 1.6 - 0.8)
for k in range(8):
    add(key_click(90 + k) * 0.6, 10.6 + k * 0.05, 0.18, -0.1)
add(pop(1300, 800, 0.06), 10.86, 0.35, 0)            # Chip
add(pop(800, 300), 10.96, 0.45, 0.4, send=0.2)       # Sticker
add(pop(1400, 900, 0.05), 11.0, 0.25, -0.4)          # Hinweis Henkel
add(whoosh(0.25, 2200, 700), 11.36, 0.3, 0)
add(whoosh(0.75, 250, 3400, q=1.3), 11.48, 0.5, -0.4)  # Tasse dreht sich
add(whoosh(0.4, 600, 2600, q=1.8), 11.85, 0.35, 0.4)
add(pop(1400, 900, 0.05), 12.22, 0.3, 0)

# ---------- Abschluss ----------
for k in range(3):
    add(whoosh(0.35, 400 + 200 * k, 3500, q=1.5), 12.45 + k * 0.07, 0.45, -0.4 + 0.4 * k)
add(boom(1.0, 90, 40) * 0.5, 12.95, 0.5, send=0.25)
add(gliss(79, 91, 0.4, inst=lambda m, d: bell(m, d)), 12.85, 0.25, 0, send=0.6)
for k, m in enumerate([81, 84, 86, 89, 93]):         # Bloom-Zeichen: fünf Herzen
    add(pop(900 + 120 * k, 600, 0.07) * 0.5, 13.06 + k * 0.05, 0.3, -0.4 + 0.2 * k)
    add(glock(m, 1.0), 13.06 + k * 0.05, 0.2, -0.4 + 0.2 * k, send=0.5)
add(whoosh(0.3, 500, 2800, shape='up'), 13.18, 0.3, -0.2)
add(whoosh(0.3, 600, 3200, shape='up'), 13.33, 0.3, 0.2)
add(pop(800, 300), 13.78, 0.45, 0, send=0.25)         # Knopf
for m in [65, 69, 72, 77]:                            # Schlussakkord
    add(bell(m + 12, 2.6), 14.0, 0.45, 0, send=0.6)
add(saw_pad(CH['F'], 0.9, att=0.05, rel=0.6), 14.0, 1.0, 0, send=0.4)
add(gliss(89, 101, 0.3), 14.28, 0.22, 0.2, send=0.5)  # Glanz über den Knopf

# ---------- Musik ----------
def chord_at(t):
    cur = None
    for t0, ch in PROG:
        if t0 <= t + 1e-6:
            cur = ch
    return cur


b = 2.5
k = 0
while b < 14.0 - 1e-6:                               # Marimba-Achtel
    ch = chord_at(b)
    if ch:
        m = ARP[ch][k % 8]
        g = 0.32 if b < 5 else 0.36
        if 12.95 <= b < 13.0:
            g = 0
        add(marimba(m, 0.55), b, g * (1.0 if k % 2 == 0 else 0.75), pan=(-0.3 if k % 2 else 0.3), send=0.3)
    b += BEAT / 2
    k += 1
for i, (t0, ch) in enumerate(PROG[:-1]):             # Bass und Flächen
    t1 = PROG[i + 1][0]
    if t0 >= 14.0:
        break
    t1 = min(t1, 14.0)
    bb = t0
    j = 0
    while bb < t1 - 1e-6:
        add(bass(ROOT[ch] + (12 if j % 2 else 0) + 12, BEAT * 0.9, drive=1.2), bb, 0.42)
        bb += BEAT
        j += 1
    add(saw_pad(CH[ch], t1 - t0, att=0.08, rel=0.3, bright=8), t0, 0.45 if t0 >= 5 else 0.3, 0, send=0.4)
bt = 5.0
n = 0
while bt < 12.5 - 1e-6:                              # Beat ab dem Pop-up
    if not (9.95 <= bt < 10.5):
        add(soft_kick(), bt, 0.6)
        duck(bt, 0.5)
        if n % 2 == 1:
            add(clap(), bt, 0.32, 0.1, send=0.25)
        add(hat(), bt + BEAT / 2, 0.22, 0.35)
    bt += BEAT
    n += 1
for bt in np.arange(2.5, 5.0, BEAT / 2):
    add(shaker(), bt, 0.2, 0.25)

finish('audio.wav')
