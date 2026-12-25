"""24.12.2026 · Apple-Style: Herztasse → Zaubertasse. Musik + Geräusche, 100 BPM (ein Schlag = 0,6 s), 16,5 s.
Tiefe, ruhige Fläche; beim Eintauchen dumpf gefiltert, dann Aufbau bis zum Sprung aus dem Wasser mit kräftigem Drop.
Keine Stimme: jeder Untertitel klickt leise. Vor dem Drop (7,95–8,4 s) ist es still. Bei „schwarz“ setzt die Musik
einen Schlag aus. Am Ende rauscht die Tasse nach oben weg; das führt zurück zum ersten Geräusch (fallendes Pfeifen)."""
import os
import sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'lib'))
from sound import *  # noqa: E402,F401,F403

B = 0.6
IMP = 0.5
CAPS = [0.0, 0.6, 1.2, 2.4, 3.0, 3.6, 4.2, 4.8, 5.4, 6.0, 6.6, 7.2, 7.8, 8.4, 9.6, 10.2, 10.8, 11.4, 12.75, 13.35, 13.95]
CH = {'Am': [57, 60, 64, 69], 'F': [53, 57, 60, 65], 'C': [48, 55, 60, 64], 'G': [55, 59, 62, 67], 'E': [52, 56, 59, 64],
      'Esus': [52, 57, 59, 64], 'Dm': [50, 57, 62, 65]}
ROOT = {'Am': 33, 'F': 29, 'C': 36, 'G': 31, 'E': 28, 'Esus': 28, 'Dm': 38}


def muffle(x, f=700):
    return lp(x, f)


def bloop(seed):
    """Blase unter Wasser: kurzer Sinus mit steigender Tonhöhe"""
    r = np.random.default_rng(seed)
    d = 0.05 + r.random() * 0.07
    t = tt(d); f0 = 300 + r.random() * 500
    f = f0 * (1 + 2.5 * t / d)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / d) * 0.5


def plink(seed):
    """Wassertropfen: hoher, kurzer Ton mit Fall"""
    r = np.random.default_rng(seed)
    d = 0.09; t = tt(d); f0 = 1400 + r.random() * 1600
    f = f0 * (1 + 1.2 * np.exp(-t * 60))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 45) * 0.4


def fall_whistle(d=0.5, m0=91, m1=72):
    """fallendes Pfeifen + Luftrauschen"""
    t = tt(d); f = mtof(m0) * (mtof(m1) / mtof(m0)) ** (t / d)
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.35 + 0.65 * t / d) * np.minimum(1, t / 0.01)
    return tone * 0.25 + whoosh(d, 2500, 500, shape='rise')[:len(t)] * 0.9


def splash_sound():
    d = 1.1; t = tt(d)
    body = bp(noise(d), 300, 5000) * np.exp(-t * 7) * 1.1
    hiss = hp(noise(d), 4000) * np.exp(-t * 4) * 0.35
    return body + hiss


# ---------- Hook (0–2,4 s): fällt, Platsch, taucht ein ----------
add(fall_whistle(0.5), 0.0, 1.2, send=0.2)
add(tick(True), 0.0, 0.8); add(pop(1200, 300, 0.12), 0.0, 0.5)
add(pluck(81, 1.0), 0.0, 0.6, send=0.5); add(glock(93, 1.0), 0.0, 0.4, send=0.4)
add(saw_pad(CH['Am'], 0.8, att=0.02, rel=0.3, bright=6), 0.0, 0.16, send=0.5)
add(boom(1.5, 80, 30), IMP, 0.55)
add(splash_sound(), IMP, 0.62, send=0.3)
add(crash(1.0, 0.4), IMP, 0.12, send=0.3)
duck(IMP, 0.9)
for k in range(10):
    add(plink(k), IMP + 0.08 + k * 0.05 + (k % 3) * 0.013, 0.32, pan=-0.6 + 0.13 * k, send=0.4)
# eintauchen: alles dumpf, Blasen
add(whoosh(0.35, 1800, 250, shape='bell'), 0.7, 0.5)
add(muffle(noise(1.8), 380) * np.exp(-tt(1.8) * 1.2), 0.78, 0.55)
for k in range(24):
    add(bloop(40 + k), 0.8 + k * 0.045 + (k % 4) * 0.01, 0.42, pan=(-1) ** k * 0.3 * (k % 5) / 4, send=0.3)
add(muffle(saw_pad(CH['Am'], 1.8, att=0.15, rel=0.5, bright=4), 600), 0.75, 0.55, send=0.5)
add(muffle(bass(33, 1.6), 300), 0.8, 0.45)
add(muffle(bell(76, 2.0), 900), 1.2, 0.4, send=0.6)                      # Herz öffnet sich
add(muffle(riser(0.5, 200, 1200), 1500), 1.9, 0.3)

# ---------- Erklären + Wendung (2,4–6,6 s): ruhig, dumpf, Herzschlag ----------
PAD = [(2.4, 'F', 1.2), (3.6, 'Am', 1.2), (4.8, 'E', 0.6)]
for t0, ch, d in PAD:
    add(muffle(saw_pad(CH[ch], d + 0.4, att=0.2, rel=0.4, bright=4), 650), t0, 0.7, send=0.5)
    add(muffle(bass(ROOT[ch], d), 260), t0, 0.5)
for k in range(5):                                                       # Herzschlag-Puls
    t0 = 2.4 + k * B
    add(muffle(soft_kick(), 400), t0, 0.95); add(muffle(soft_kick(), 400), t0 + 0.18, 0.5)
add(whoosh(0.4, 400, 2200), 2.24, 0.4)                                  # Layout
add(pop(700, 240), 2.5, 0.3)                                             # Tasse erscheint
for k, t0 in enumerate([3.6, 3.85, 4.1, 4.4, 4.65]):                      # sinkt: Blasen
    add(bloop(70 + k), t0, 0.35, send=0.3)
add(muffle(gliss(72, 60, 0.9), 1500), 3.6, 0.22, send=0.5)                # sinkt tiefer
add(muffle(boom(1.2, 60, 30), 400), 4.2, 0.32)
add(riser(0.6, 150, 900), 4.8, 0.25)
# „schwarz“: harter Schlag, dann ein Schlag Pause
add(boom(1.4, 70, 28), 5.4, 0.55); add(kick(0.5, 1.4), 5.4, 0.55); add(crash(1.2, 0.5), 5.4, 0.12, send=0.5)
add(saw_pad([40, 47, 52], 0.5, att=0.005, rel=0.4, bright=3), 5.4, 0.3)
duck(5.4, 1.0)
add(bell(76, 1.2), 6.0, 0.35, send=0.6); add(bell(81, 1.2), 6.18, 0.3, send=0.6)   # „Warum?“
add(pop(1100, 400), 6.0, 0.3)

# ---------- Antwort-Aufbau (6,6–7,95 s): Puls, heller werdend; dann Stille ----------
add(riser(1.35, 200, 3200), 6.6, 0.42)
for k in range(9):                                                       # Achtel-Bass, Filter öffnet sich
    t0 = 6.6 + k * 0.15
    f = 300 + 2200 * k / 8
    add(lp(bass(ROOT['Esus'] + 12 * (k % 2 == 1), 0.14), f), t0, 0.55)
    if k % 2 == 0:
        add(soft_kick(), t0, 0.5 + 0.03 * k)
for k, m in enumerate([76, 79, 81, 83, 84, 86, 88, 91]):                 # Funken: aufsteigende Glöckchen
    add(glock(m, 0.6), 6.6 + k * 0.165, 0.12 + 0.02 * k, pan=(-1) ** k * 0.3, send=0.5)
add(saw_pad(CH['Esus'], 1.4, att=0.5, rel=0.05, bright=7), 6.6, 0.16, send=0.4)
add(tick(False), 7.9, 0.18)                                              # letzter Schritt in die Stille

# ---------- DROP (8,4 s): Sprung aus dem Wasser, das Herz schließt sich ----------
D = 8.4
add(boom(1.8, 90, 30), D, 0.5); add(kick(0.5, 1.5), D, 0.55); add(crash(2.0, 0.8), D, 0.22, send=0.5)
add(splash_sound(), D, 0.45, send=0.3)
duck(D, 1.0)
for m, g in [(60, 0.5), (64, 0.42), (67, 0.42), (72, 0.38), (76, 0.3)]:
    add(bell(m + 12, 2.4), D, g, send=0.6)
add(gliss(84, 103, 0.45), D, 0.3, send=0.5)                              # Herz schließt sich
add(saw_pad(CH['C'], 1.4, att=0.01, rel=0.6, bright=12), D, 0.3, send=0.6)
add(bass(36, 1.2), D, 0.6)
for k in range(8):
    add(plink(90 + k), D + 0.1 + k * 0.06, 0.3, pan=-0.5 + 0.14 * k, send=0.4)
add(whoosh(0.35, 400, 3000), 8.62, 0.18)

# ---------- Groove (8,4–15,5 s): warm, ruhig, eine Note pro Schlag ----------
PROG = [(8.4, 'C'), (9.6, 'F'), (10.8, 'C'), (11.4, 'G'), (12.0, 'Am'), (12.6, 'F'), (13.8, 'G'), (15.0, 'C'), (15.5, None)]
ARP = {'C': [72, 76, 79, 84], 'F': [72, 77, 81, 84], 'G': [71, 74, 79, 83], 'Am': [72, 76, 81, 84]}
t = 8.4
while t < 15.5 - 1e-6:
    ch = None
    for a, c_ in PROG:
        if t >= a - 1e-6:
            ch = c_
    beat = round((t - 8.4) / B)
    if ch:
        if beat % 2 == 0:
            add(soft_kick(), t, 0.95); duck(t, 0.5)
        else:
            add(hp(clap(), 1500), t, 0.3, send=0.3)
        add(pluck(ARP[ch][beat % 4], 0.5), t, 0.38, pan=0.25 * (-1) ** beat, send=0.4)
        add(pluck(ARP[ch][(beat + 2) % 4] + 12, 0.35), t + 0.3, 0.2, pan=-0.25 * (-1) ** beat, send=0.4)
        add(shaker(), t + 0.3, 0.2)
    t += B
for i, (t0, ch) in enumerate(PROG[:-1]):
    d = PROG[i + 1][0] - t0
    add(saw_pad(CH[ch], d + 0.3, att=0.2, rel=0.4, bright=7), t0, 0.18, send=0.6)
    add(bass(ROOT[ch] + 12, d * 0.9), t0, 0.5)

# ---------- Personalisieren (9,6–12,6 s) ----------
add(whoosh(0.4, 500, 4200), 9.42, 0.35)
add(pop(700, 240), 9.6, 0.35)
add(riser(0.4, 600, 3800), 9.6, 0.2); add(gliss(79, 96, 0.36), 9.62, 0.12, send=0.5)   # Wärme läuft über die Tasse
for i in range(9):                                                       # „Mia + Ben“
    add(key_click(20 + i), 10.0 + i * 0.05, 0.42, pan=-0.1 + 0.02 * i)
for i in range(10):                                                      # „12.05.2023“
    add(key_click(40 + i), 11.0 + i * 0.05, 0.42, pan=0.1 - 0.02 * i)
for t0 in (10.45, 11.5):
    add(gliss(91, 103, 0.25), t0, 0.22, send=0.5); add(pop(1300, 500, 0.1), t0 + 0.05, 0.28)

# ---------- Schluss (12,6–16,5 s) ----------
add(whoosh(0.45, 300, 4000), 12.46, 0.42)
MEL = [(12.75, 76), (13.35, 79), (13.65, 77), (13.95, 76), (14.55, 74), (14.85, 72)]
for t0, m in MEL:
    add(bell(m + 12, 1.4), t0, 0.36, send=0.6)
add(whoosh(0.3, 1500, 6000), 14.7, 0.25, pan=-0.2)                       # Karte fällt herein
add(tick(True), 15.5, 0.5); add(pop(1300, 500), 15.52, 0.42)             # Tippen auf „Folgen“
for m, g in [(60, 0.5), (64, 0.42), (67, 0.42), (72, 0.38)]:             # Schlussakkord
    add(bell(m + 12, 2.0), 15.5, g, send=0.6)
add(saw_pad(CH['C'], 1.0, att=0.03, rel=0.6, bright=8), 15.5, 0.24, send=0.6)
add(bass(36, 0.8), 15.5, 0.5)
add(glock(91, 1.0), 15.65, 0.22, send=0.5); add(pop(900, 320), 15.85, 0.22)
# Auftakt zurück zum Anfang: die Tasse rauscht nach oben weg
add(whoosh(0.5, 400, 5000, shape='rise'), 15.9, 0.6)
add(gliss(72, 91, 0.4), 15.95, 0.14, send=0.3)

# ---------- jeder Untertitel klickt leise ----------
for k, t0 in enumerate(CAPS):
    s = key_click(k + 3)
    if 0.75 < t0 < 5.4:
        s = muffle(s, 2500)
    add(s, t0, 0.14, pan=0.1 * (-1) ** k)

finish('audio.wav')
