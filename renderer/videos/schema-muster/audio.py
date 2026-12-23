"""Herzbloom-Schema · Muster: Musik + Geräusche, 120 BPM (ein Schlag = 0,5 s), 20 s.
Im Schema gibt es keine Stimme: Die Untertitel „sprechen“. Darum klickt jeder neue Untertitel leise,
und die Musik setzt an den Wendepunkten der Geschichte aus oder ein."""
import os
import sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'lib'))
from sound import *  # noqa: E402,F401,F403

# Zeiten der Untertitel (wie in main.js)
CAPS = [0.0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 5.0, 5.5, 6.5, 7.0, 8.0, 8.5, 9.0, 9.5, 10.0, 10.5, 11.0, 11.5, 12.0,
        12.5, 13.0, 13.5, 14.5, 15.0, 16.0, 16.5, 17.5, 18.0]

CH = {'F': [53, 57, 60, 65], 'C': [48, 55, 60, 64], 'Dm': [50, 57, 62, 65], 'Bb': [46, 53, 58, 62], 'Fh': [57, 60, 65, 69]}
ROOT = {'F': 41, 'C': 36, 'Dm': 38, 'Bb': 34, 'Fh': 41}
ARP = {'F': [72, 77, 81, 84], 'C': [72, 76, 79, 84], 'Dm': [74, 77, 81, 86], 'Bb': [74, 77, 82, 86], 'Fh': [77, 81, 84, 89]}
PROG = [(3.0, 'F'), (5.0, 'C'), (6.5, 'Dm'), (8.5, 'Bb'), (9.5, 'C'), (10.5, 'F'), (11.5, 'C'), (12.0, 'Fh'), (13.0, 'Bb'),
        (14.0, 'C'), (14.5, 'Dm'), (15.0, 'Bb'), (16.0, None), (16.5, 'F'), (19.0, None)]


def chord_at(t):
    cur = None
    for t0, ch in PROG:
        if t >= t0:
            cur = ch
    return cur


def marker(d):
    """Filzstift auf Papier – für gezeichnete Linien"""
    n = bp(noise(d), 1800, 5200)
    t = tt(d)
    return n * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 9 * t))) * np.sin(np.pi * np.minimum(1, t / d)) * 0.16


def snap():
    return hp(clap(), 1200) * 0.7


# ---------- Hook (0–3 s): die Box wackelt, die Frage „warum?“ ----------
add(boom(1.4, 78, 34) * 0.5, 0.0, 0.6, send=0.2)
add(saw_pad([50, 57, 62], 3.2, att=0.6, rel=0.5, bright=4), 0.0, 0.3, send=0.5)
add(bass(38, 2.9), 0.0, 0.25)
for k, (t, f) in enumerate([(0.5, 190), (0.75, 175), (1.0, 205), (1.5, 185), (1.62, 200)]):
    add(knock(0.16, f), t, 0.75, pan=0.25 * (-1) ** k, send=0.15)
for k in range(12):
    add(shaker(), k * 0.25, 0.2 + 0.08 * (k % 2), pan=0.3)
add(riser(0.9, 200, 1500), 2.0, 0.4, send=0.3)
add(marker(0.55), 2.5, 0.9, pan=0.1)
add(pluck(74, 1.2), 2.5, 0.3, send=0.4)
add(whoosh(0.4, 400, 3500), 2.75, 0.4)

# ---------- Groove (3–16 s) ----------
t = 3.0
while t < 16.0 - 1e-6:
    ch = chord_at(t)
    beat = round((t - 3.0) / 0.5)
    sparse = 6.5 <= t < 8.5                     # beim Reinschauen: nur Herzschlag und Zupfen
    if beat % 2 == 0:
        add(soft_kick(), t, 0.85 if not sparse else 0.6)
        duck(t, 0.6)
        if ch:
            add(bass(ROOT[ch], 0.45), t, 0.42)
    elif not sparse:
        add(snap(), t, 0.32, pan=0.05, send=0.2)
    if not sparse:
        add(shaker(), t + 0.25, 0.14, pan=0.35)
        add(shaker(), t, 0.08, pan=-0.35)
    if ch:
        notes = ARP[ch]
        for j in range(2):
            m = notes[(beat * 2 + j) % 4]
            add(marimba(m, 0.5), t + j * 0.25, 0.2 if not sparse else 0.12, pan=-0.25 + 0.5 * j, send=0.3)
    t += 0.5
for t0, ch in PROG:
    if ch and t0 < 16:
        add(saw_pad(CH[ch], 1.6, att=0.25, rel=0.5, bright=6), t0, 0.1, send=0.6)
add(kick(0.5), 7.0, 0.25)                      # Herzschlag beim Reinschauen
add(kick(0.5), 7.25, 0.18)
add(kick(0.5), 8.0, 0.28)
add(kick(0.5), 8.25, 0.2)

# ---------- Geräusche zu den Piktogrammen ----------
add(pop(500, 180), 3.0, 0.5)                                       # Box
add(pop(820, 260), 3.5, 0.5)                                       # Tasse
add(glock(84), 4.0, 0.5, send=0.4); add(glock(88), 4.12, 0.4, send=0.4)   # Herz-Henkel
for k in range(16):                                                # Box klappert
    add(knock(0.09, 230 + 30 * (k % 3), 0.6), 5.0 + k * 0.09, 0.22, pan=-0.3)
add(boing(0.42, 220, 560), 5.5, 0.5, pan=0.3)                      # Fragezeichen
add(pop(520, 190), 6.5, 0.45)
add(boing(0.3, 160, 320, 9), 7.0, 0.35)                            # Deckel hebt sich
add(whoosh(0.3, 600, 3000), 8.32, 0.3)                             # Deckel fliegt weg
add(glock(91), 8.5, 0.5, send=0.5); add(boing(0.4, 260, 720), 8.5, 0.4); add(crash(1.2, 0.5), 8.5, 0.12, send=0.3)
add(boing(0.3, 300, 200, 20), 9.0, 0.3)                            # klein
for k in range(4):
    add(shaker(0.12), 9.5 + k * 0.08, 0.22)                        # flauschig
add(pop(1200, 400), 10.0, 0.45); add(glock(96), 10.05, 0.35, send=0.4)   # Schleife
add(pop(600, 220), 10.5, 0.4); add(pop(900, 300), 10.55, 0.35)
for k in range(3):
    add(tick(k % 2 == 0), 10.6 + k * 0.13, 0.25)                   # Tipp-Punkte
add(marimba(84, 0.6), 11.0, 0.5, send=0.3); add(marimba(88, 0.8), 11.18, 0.5, send=0.3)   # „Hallo!“
add(whoosh(0.45, 500, 5000), 11.55, 0.35)                          # Herz fliegt
add(bell(77, 2.5), 12.0, 0.4, send=0.6); add(bell(81, 2.5), 12.0, 0.3, send=0.6); add(bell(84, 2.5), 12.0, 0.3, send=0.6)
add(gliss(84, 103, 0.5), 12.0, 0.3, send=0.5); add(crash(1.8, 0.7), 12.0, 0.2, send=0.4); add(boom(1.0, 90, 40), 12.0, 0.35)
add(pop(520, 190), 12.5, 0.4)
add(knock(0.18, 150), 13.0, 0.5); add(pop(700, 240), 13.0, 0.35)  # Haus
add(boing(0.55, 260, 720, 6), 13.6, 0.4)                           # Hüpfer
add(knock(0.14, 210), 14.15, 0.45); add(glock(89), 14.2, 0.35, send=0.4)
add(pop(560, 200), 15.0, 0.45)                                     # Kalender
add(marker(0.5), 15.25, 0.9)                                       # Kreis um das Datum
add(boing(0.6, 200, 600, 12), 16.0, 0.55, pan=0.25)                # „Was genau?“ – Musik setzt aus
add(saw_pad([48, 55, 60, 65], 0.6, att=0.05, rel=0.3, bright=5), 16.0, 0.1, send=0.6)

# ---------- Schluss (16,5–20 s) ----------
add(whoosh(0.45, 300, 4000), 16.25, 0.45)
add(whoosh(0.3, 1500, 6000), 16.75, 0.25, pan=-0.2)               # Karte fällt herein
add(tick(True), 17.85, 0.5); add(pop(1300, 500), 17.87, 0.45)      # Tippen auf „Folgen“
add(glock(89), 18.55, 0.3, send=0.5); add(pop(900, 320), 18.85, 0.3)
t = 16.5
while t < 19.0 - 1e-6:
    beat = round((t - 16.5) / 0.5)
    if beat % 2 == 0:
        add(soft_kick(), t, 0.7); duck(t, 0.5); add(bass(41, 0.45), t, 0.35)
    else:
        add(snap(), t, 0.25, send=0.2)
    add(marimba(ARP['F'][beat % 4], 0.5), t, 0.18, send=0.3)
    add(shaker(), t + 0.25, 0.12)
    t += 0.5
add(saw_pad(CH['F'], 2.6, att=0.3, rel=1.0, bright=6), 16.5, 0.1, send=0.6)
for m, g in [(65, 0.6), (69, 0.5), (72, 0.5), (77, 0.4)]:        # Schlussakkord
    add(bell(m, 2.2), 19.0, g, send=0.6)
add(glock(89), 19.0, 0.5, send=0.6); add(saw_pad(CH['Fh'], 1.2, att=0.05, rel=0.8, bright=5), 19.0, 0.3, send=0.6)

# ---------- jeder Untertitel klickt leise ----------
for k, t0 in enumerate(CAPS):
    add(key_click(k + 3), t0, 0.14, pan=0.1 * (-1) ** k)

finish('audio.wav')
