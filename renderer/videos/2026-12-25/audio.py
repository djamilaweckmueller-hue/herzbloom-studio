"""25.12.2026 · Teddy-Serie Folge 1: Weihnachten. Musik + Geräusche, 120 BPM (ein Schlag = 0,5 s), 17,5 s.
Verspielt und weihnachtlich: Schlittenglöckchen, Celesta, Pizzicato. Eigene Melodie, kein bekanntes Lied.
Keine Stimme: jeder Untertitel klickt leise. Kurz vor „Plopp!“ ist es still. Am Ende führt ein Auftakt
aus Tapsen zurück zum ersten Geräusch (Klick der Taschenlampe + „Ding“), damit das Video als Schleife läuft."""
import os
import sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'lib'))
from sound import *  # noqa: E402,F401,F403

CAPS = [0.0, 0.5, 1.0, 2.0, 2.5, 3.0, 4.0, 5.0, 5.5, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0, 9.5, 10.0, 10.5, 11.0,
        11.5, 12.0, 12.5, 13.0, 14.5, 15.0]

CH = {'F': [53, 57, 60, 65], 'C': [48, 55, 60, 64], 'Dm': [50, 57, 62, 65], 'Bb': [46, 53, 58, 62]}
ROOT = {'F': 41, 'C': 36, 'Dm': 38, 'Bb': 34}
ARP = {'F': [77, 81, 84, 89], 'C': [76, 79, 84, 88], 'Dm': [74, 77, 81, 86], 'Bb': [74, 77, 82, 86]}
PROG = [(2.0, 'F'), (3.0, 'Dm'), (4.0, 'Bb'), (5.0, 'C'), (6.0, None), (6.5, 'F'), (7.0, 'Dm'), (7.5, 'F'), (9.0, 'C'),
        (10.0, 'Dm'), (10.5, 'Bb'), (11.0, 'C'), (11.5, 'F'), (12.5, 'Dm'), (13.0, 'Bb'), (13.5, 'C'), (14.24, 'F'),
        (15.0, 'C'), (15.5, 'Bb'), (16.0, 'C'), (16.25, None)]


def chord_at(t):
    cur = None
    for t0, ch in PROG:
        if t >= t0 - 1e-6:
            cur = ch
    return cur


def jingle(d=0.18, seed=0, hard=1.0):
    """Schlittenglöckchen: mehrere kleine Schellen, leicht versetzt"""
    r = np.random.default_rng(seed)
    out = np.zeros(int((d + 0.05) * SR))
    for k in range(5):
        f = 4800 + r.random() * 4200
        off = int(r.random() * 0.025 * SR)
        t = tt(d)
        s = np.sin(2 * np.pi * f * t) * np.exp(-t * (22 + r.random() * 18)) + 0.4 * np.sin(2 * np.pi * f * 1.51 * t) * np.exp(-t * 40)
        out[off:off + len(s)] += s * (0.5 + 0.5 * r.random())
    out[:int(d * SR)] += hp(noise(d), 6000) * np.exp(-tt(d) * 30) * 0.5 * hard
    return out * 0.16


def celesta(m, d=1.2):
    t = tt(d); f = mtof(m)
    s = np.sin(2 * np.pi * f * t) * np.exp(-t * 3.5) + 0.25 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 9) + 0.1 * np.sin(2 * np.pi * f * 8.1 * t) * np.exp(-t * 18)
    return s * np.minimum(1, t / 0.002) * 0.3


def pizz(m, d=0.4, g=1.0):
    return pluck(m, d, 0.45) * g


def tiptoe(seed):
    """leises Tapsen auf Teppich"""
    k = knock(0.08, 320 + 40 * (seed % 3), 0.35) * 0.6
    n = bp(noise(0.05), 900, 2600) * np.exp(-tt(0.05) * 90) * 0.25
    k[:len(n)] += n[:len(k)]
    return k


def marker(d):
    n = bp(noise(d), 1800, 5200); t = tt(d)
    return n * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 9 * t))) * np.sin(np.pi * np.minimum(1, t / d)) * 0.16


def click_ding(g=1.0):
    """Klick der Taschenlampe + kurzes „Ding“ (erstes Geräusch des Videos)"""
    add(tick(True), 0.0, 0.6 * g); add(pop(260, 90, 0.12), 0.0, 0.5 * g)
    add(glock(96, 1.0), 0.02, 0.55 * g, send=0.4); add(bell(84, 1.3), 0.02, 0.35 * g, send=0.4)


def snap():
    return hp(clap(), 1200) * 0.6


# ---------- Hook (0–2 s): Taschenlampe, Bloomy erstarrt, schleicht weiter ----------
click_ding()
add(saw_pad([38, 45, 50], 2.0, att=0.05, rel=0.4, bright=3), 0.0, 0.22, send=0.4)
add(bass(38, 0.7), 0.0, 0.3)
SNEAK = [62, 65, 69, 65, 62, 65, 70, 69, 67]
for k, m in enumerate(SNEAK):                       # ab 0,75 s schleicht er weiter: Pizzicato auf Zehenspitzen
    t0 = 0.75 + k * 0.125
    add(pizz(m, 0.3, 0.9), t0, 0.5, pan=-0.2 + 0.05 * k, send=0.25)
    if k % 2 == 0:
        add(tiptoe(k), t0, 0.5, pan=-0.3)
add(marker(0.55), 1.0, 0.85, pan=0.15)               # das offene Herz zeichnet sich
add(pluck(74, 1.2), 1.0, 0.3, send=0.4)
add(riser(0.5, 400, 2400), 1.45, 0.25)
add(whoosh(0.4, 400, 3600), 1.72, 0.45)

# ---------- Groove (2–6 s und 7,5–16,25 s) ----------
t = 2.0
while t < 16.25 - 1e-6:
    ch = chord_at(t)
    beat = round((t - 2.0) / 0.5)
    quiet = 6.0 <= t < 7.5            # Stille vor „Plopp“, dann der Anhänger dreht sich
    studio = 11.5 <= t < 14.24        # Personalisieren: leichter, ohne Kick
    if ch and not quiet:
        if beat % 2 == 0 and not studio:
            add(soft_kick(), t, 0.75); duck(t, 0.55)
        elif not studio:
            add(snap(), t, 0.22, pan=0.05, send=0.2)
        add(pizz(ROOT[ch] + 12, 0.45), t, 0.55, pan=-0.1)
        add(pizz(ROOT[ch] + 19, 0.3), t + 0.25, 0.3, pan=0.1)
        for j in range(2):
            add(jingle(0.16, int(t * 8) + j, 0.6 + 0.4 * j), t + j * 0.25, 0.32 if not studio else 0.27, pan=0.35 - 0.7 * j)
        notes = ARP[ch]
        for j in range(2):
            add(celesta(notes[(beat * 2 + j) % 4], 0.7), t + j * 0.25, 0.1 if not studio else 0.2, pan=0.3 - 0.6 * j, send=0.35)
    t += 0.5
for t0, ch in PROG:
    if ch and not (6.0 <= t0 < 7.5):
        nxt = min([a for a, _ in PROG if a > t0] + [16.25])
        add(saw_pad(CH[ch], max(0.4, nxt - t0), att=0.2, rel=0.4, bright=5), t0, 0.08, send=0.6)

# Melodie (Celesta), eigene Linie
MEL = [(8.0, 77), (8.5, 81), (8.75, 79), (9.0, 76), (9.5, 79), (9.75, 77), (10.0, 74), (10.25, 77), (10.5, 82), (10.75, 81),
       (11.0, 79), (11.25, 76), (14.5, 77), (14.75, 81), (15.0, 84), (15.5, 82), (15.75, 81), (16.0, 79)]
for t0, m in MEL:
    add(celesta(m, 1.0), t0, 0.32, pan=0.05, send=0.45)
    add(glock(m + 12, 0.6), t0, 0.06, send=0.3)

# ---------- Erklären und Ziehen ----------
add(pop(500, 180), 2.0, 0.45); add(glock(89, 1.0), 2.05, 0.3, send=0.5)          # Baum
for k, m in enumerate([96, 101, 98]):
    add(glock(m, 0.8), 2.5 + k * 0.09, 0.18, send=0.5)                          # Mond und Sterne
for k in range(8):
    add(tiptoe(k + 3), 3.0 + k * 0.125, 0.55, pan=-0.35 + 0.08 * k)              # auf Zehenspitzen
add(pop(620, 210), 4.0, 0.5); add(boing(0.42, 220, 560), 4.0, 0.42, pan=-0.25)   # Geschenk und Fragezeichen
for k in range(4):                                                              # „Er zieht …“: aufsteigende Spannung
    add(pizz(60 + k, 0.3), 5.0 + k * 0.125, 0.4, pan=-0.2)
    add(pizz(64 + k, 0.3), 5.5 + k * 0.125, 0.45, pan=0.2)
add(boing(0.5, 140, 230, 26), 5.0, 0.35); add(boing(0.5, 170, 300, 34), 5.5, 0.4)
add(riser(1.0, 300, 2600), 5.0, 0.3)
for k in range(8):
    add(knock(0.07, 260 + 25 * (k % 3), 0.5), 5.5 + k * 0.06, 0.18, pan=0.3)       # die Box klappert
add(tick(False), 6.25, 0.12)                                                      # Stille … nur ein Ticken

# ---------- Plopp! und Auflösung ----------
add(pop(1700, 220, 0.18), 6.5, 0.9); add(pop(900, 160, 0.2), 6.52, 0.5)
add(boom(1.2, 90, 36), 6.5, 0.45); add(crash(1.3, 0.6), 6.5, 0.18, send=0.4)
add(jingle(0.4, 99, 1.0), 6.5, 0.6, send=0.3); add(jingle(0.4, 98, 1.0), 6.56, 0.45, send=0.3)
for m, g in [(65, 0.4), (69, 0.3), (72, 0.3)]:
    add(bell(m + 12, 1.6), 6.5, g, send=0.5)
add(boing(0.4, 300, 140, 12), 6.62, 0.3, pan=-0.4)                              # Bloomy fällt nach hinten
add(whoosh(0.45, 500, 2400), 7.0, 0.3)                                          # Anhänger dreht sich
for k in range(4):
    add(tick(k % 2 == 0), 7.05 + k * 0.11, 0.25)
add(whoosh(0.45, 600, 5000), 7.05, 0.25, pan=0.3)                               # Herz fliegt
add(bell(77, 2.4), 7.5, 0.42, send=0.6); add(bell(81, 2.4), 7.5, 0.32, send=0.6); add(bell(84, 2.4), 7.5, 0.32, send=0.6)
add(gliss(84, 103, 0.5), 7.5, 0.3, send=0.5); add(crash(1.8, 0.7), 7.5, 0.2, send=0.4); add(boom(1.0, 90, 40), 7.5, 0.35)
add(jingle(0.5, 77, 1.0), 7.5, 0.5, send=0.3)

# ---------- Sein erstes Weihnachtsgeschenk ----------
add(pop(520, 190), 8.0, 0.45)                                                   # Bloomy
add(pop(820, 260), 8.5, 0.45); add(glock(88, 1.0), 8.55, 0.3, send=0.4)         # Tasse
add(gliss(89, 101, 0.3), 9.0, 0.22, send=0.5); add(pop(1200, 420), 9.0, 0.35)    # Schleife und Herz auf der Tasse
add(whoosh(0.35, 700, 2800), 10.0, 0.3, pan=-0.3)                               # Tasse rutscht zu Bloomy
add(boing(0.45, 260, 180, 22), 10.5, 0.4); add(pop(1000, 380), 10.52, 0.3)      # fest drücken
for k in range(5):
    add(pop(1300 + 120 * k, 500, 0.09), 10.55 + k * 0.08, 0.16, pan=-0.4 + 0.2 * k)   # Herzchen
add(pop(700, 260), 11.0, 0.4)                                                   # Sprechblase
add(marimba(84, 0.5), 11.08, 0.45, send=0.3); add(marimba(81, 0.8), 11.24, 0.45, send=0.3)   # „Mei-ns!“

# ---------- Personalisieren ----------
add(whoosh(0.4, 400, 4200), 11.38, 0.4)
add(whoosh(0.5, 900, 3000, shape='bell'), 11.5, 0.25, pan=0.2)                  # Tasse dreht sich ins Bild
add(pop(700, 240), 11.52, 0.35)
for i in range(11):                                                             # „Bloomy + Du“
    add(key_click(40 + i), 11.85 + i * 0.05, 0.3, pan=-0.1 + 0.02 * i)
for i in range(10):                                                             # „25.12.2026“
    add(key_click(60 + i), 12.7 + i * 0.05, 0.3, pan=0.1 - 0.02 * i)
for t0 in (12.4, 13.2):
    add(gliss(91, 103, 0.25), t0, 0.22, send=0.5); add(pop(1300, 500, 0.1), t0 + 0.05, 0.3)

# ---------- Schluss ----------
add(whoosh(0.45, 300, 4000), 14.12, 0.45)
add(bell(77, 1.8), 14.5, 0.25, send=0.6); add(jingle(0.3, 55), 14.5, 0.4)
add(whoosh(0.3, 1500, 6000), 15.6, 0.25, pan=-0.2)                             # Karte fällt herein
add(tick(True), 16.25, 0.5); add(pop(1300, 500), 16.27, 0.45)                   # Tippen auf „Folgen“
for m, g in [(65, 0.55), (69, 0.45), (72, 0.45), (77, 0.4)]:                    # Schlussakkord
    add(bell(m, 2.0), 16.25, g, send=0.6)
add(saw_pad(CH['F'], 0.9, att=0.03, rel=0.6, bright=5), 16.25, 0.22, send=0.6)
add(jingle(0.5, 31, 1.0), 16.25, 0.5, send=0.3); add(glock(89, 1.0), 16.4, 0.25, send=0.5); add(pop(900, 320), 16.6, 0.25)
add(tick(False), 16.6, 0.35); add(pizz(38, 0.6), 16.6, 0.5)                    # die Taschenlampe ist wieder da
for k, t0 in enumerate([16.95, 17.08]):                                         # Auftakt zurück zum Anfang
    add(tiptoe(80 + k), t0, 0.6)
    add(pizz(62 + 3 * k, 0.25), t0, 0.35)

# ---------- jeder Untertitel klickt leise ----------
for k, t0 in enumerate(CAPS):
    add(key_click(k + 3), t0, 0.14, pan=0.1 * (-1) ** k)

finish('audio.wav')
