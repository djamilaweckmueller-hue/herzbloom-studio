"""Weihnachtsgruß: Walzer in F, 150 BPM (Schlag 0,4 s, Takt 1,2 s), 20 s. Eigene Melodie, alles selbst erzeugt.
Spieluhr und Celesta tragen die Melodie, Schellen kommen mit dem Lichterbaum dazu."""
import os
import sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'lib'))
from sound import *  # noqa: E402,F401,F403

B, Q = 1.2, 0.4
STERN, RAHMEN, HEUTE, MEHR, WARM, ZEIT, HERZ, ZU, BAUM, TITEL, KARTE, TIPP = 1.2, 3.6, 4.8, 6.0, 7.2, 8.4, 9.6, 10.8, 12.0, 14.4, 17.0, 18.3
CAPS = [0.0, STERN, RAHMEN, HEUTE, MEHR, WARM, ZEIT, HERZ, ZU]
R = np.random.default_rng(5)


def celesta(m, d=1.8):
    t = tt(d); f = mtof(m); s = np.zeros(len(t))
    for r, a, dec in [(1, 1, 2.4), (2, .22, 4), (3.01, .10, 7), (4.2, .16, 13), (6.7, .05, 22)]:
        s += a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * dec)
    s += bp(noise(d), 2500, 7000) * np.exp(-t * 260) * .25
    return s * np.minimum(1, t / .002) * .3


def schellen(d=.28, g=1.0):
    t = tt(d); s = np.zeros(len(t))
    for f in (5230, 6110, 6890, 7740, 8650, 9900):
        s += np.sin(2 * np.pi * f * (1 + R.uniform(-.01, .01)) * t + R.uniform(0, 6)) * R.uniform(.5, 1)
    return (s * .10 + hp(noise(d), 6000) * .25) * np.exp(-t * 19) * np.minimum(1, t / .004) * g


def streicher(notes, d, att=.4, rel=.8, hell=2600):
    return lp(saw_pad(notes, d, att=att, rel=rel, bright=12), hell)


def luft(d, lo, hi):
    n = bp(noise(d), lo, hi); u = np.linspace(0, 1, len(n)); return n * np.sin(np.pi * u) ** 2


def perlen(m0, m1, t0, step, g, pan=0.0):
    """Lauf über die F-Dur-Pentatonik, damit das Glitzern nie schief klingt"""
    ns = [m for m in range(min(m0, m1), max(m0, m1) + 1) if (m - 5) % 12 in (0, 2, 4, 7, 9)]
    for k, m in enumerate(ns if m1 > m0 else ns[::-1]):
        add(celesta(m, 1.3), t0 + k * step, g * (.6 + .4 * k / len(ns)), pan=pan, send=.6)


def funken(t0, d, n, g, lo=84, hi=103):
    sk = [0, 2, 4, 5, 7, 9, 11]
    for _ in range(n):
        m = int(R.integers(lo, hi)); m -= 0 if (m - 5) % 12 in (0, 2, 4, 7, 9) else 1
        add(glock(m, .9), t0 + d * R.random(), g * R.uniform(.4, 1), pan=R.uniform(-.7, .7), send=.6)


# ---------- 0–3,6 s: stille Nacht, eine Sternschnuppe fällt in die Tasse ----------
add(wind(4.2) * np.linspace(1, .2, int(4.2 * SR)), 0, .16, send=.3)
add(streicher([41, 53, 60, 65], 3.4, att=.9), 0, .34, send=.6)
add(streicher([69, 72], 3.0, att=1.2), .3, .16, send=.6)
add(whoosh(1.08, 700, 5200, q=2.2, curve=1.4, shape='up'), .12, .42, pan=.35, send=.4)
perlen(101, 77, .16, .095, .20, pan=.3)
add(boom(1.6, 85, 38), STERN, .55, send=.25)
add(crash(2.0, .7), STERN, .30, send=.5)
for m, g in [(65, .5), (72, .5), (77, .5), (81, .45), (84, .4)]:
    add(bell(m, 2.6), STERN, g * .55, send=.6)
funken(STERN + .05, 1.0, 16, .22)
for k, m in enumerate([72, 77, 81, 84]):          # die Frage bleibt offen
    add(celesta(m, 1.6), 2.4 + k * .2, .36, pan=-.2 + .13 * k, send=.5)
add(celesta(82, 1.6), 3.2, .36, send=.5)
add(whoosh(.4, 400, 3200), 3.36, .28)

# ---------- Walzer ab 3,6 s ----------
#          Bass, Nachschlag, Fläche
CH = {'F': (41, [60, 65, 69], [53, 60, 65, 69]), 'Dm': (38, [62, 65, 69], [50, 57, 62, 65]), 'Bb': (46, [62, 65, 70], [46, 53, 62, 65]),
      'C': (36, [60, 64, 70], [48, 55, 64, 70]), 'Am': (45, [60, 64, 69], [45, 57, 60, 64]), 'Gm': (43, [62, 67, 70], [43, 55, 62, 70]), 'F2': (41, [65, 69, 72], [53, 60, 69, 77])}
TAKTE = [(3.6, 'F'), (4.8, 'Dm'), (6.0, 'Bb'), (7.2, 'F'), (8.4, 'Bb'), (9.6, 'Gm'), (10.8, 'C'), (12.0, 'Bb'), (13.2, 'C'), (14.4, 'F2'), (15.6, 'Dm'), (16.8, 'Bb'), (18.0, 'F2')]
for t0, ch in TAKTE:
    b, nach, fl = CH[ch]; voll = t0 >= BAUM; ende = t0 >= 18.0
    add(bass(b, .55 if not ende else 1.4, 1.1), t0, .42 if voll else .34)
    add(soft_kick(.3), t0, .34 if voll else .22); duck(t0, .35)
    for k in (1, 2):
        if ende and k == 2:
            continue
        for m in nach:
            add(pluck(m, .5, .5), t0 + k * Q, .16 if voll else .13, pan=.25 if k == 1 else -.2, send=.25)
    add(streicher(fl, 1.15, att=.18, rel=.55, hell=3400 if voll else 1900), t0, .62 if voll else .34, send=.6)
    if voll:                                       # Schellen: auf jeden Schlag, die Eins stärker
        for k in range(3):
            if ende and k:
                continue
            add(schellen(), t0 + k * Q, .50 if k == 0 else .28, pan=.3, send=.2)
            add(schellen(.2), t0 + k * Q + Q / 2, .13, pan=-.3, send=.2)
    elif t0 >= HEUTE:
        add(schellen(), t0, .20, pan=.3, send=.2)

MEL = [  # (Zeit in Schlägen ab 3,6 s, Ton, Länge)
    (0, 81), (1, 84), (2, 82), (3, 81), (5, 77), (6, 79), (7, 82), (8, 86), (9, 84), (10.5, 81), (11, 77),
    (12, 86), (13, 84), (14, 82), (15, 82), (16, 79), (17, 81), (18, 88), (20, 84)]
for q, m in MEL:
    add(celesta(m), RAHMEN + q * Q, .52, pan=-.08, send=.45)
    add(marimba(m - 12, .6), RAHMEN + q * Q, .10, pan=.1, send=.3)

# ---------- Geräusche zu Bild und Piktogrammen ----------
add(pop(520, 190), RAHMEN, .30)
for t0, f in ((RAHMEN + .62, 620), (RAHMEN + .90, 760)):   # Herzen plumpsen in den Kakao
    add(pop(f, 150, .2), t0, .42, send=.2)
    add(luft(.12, 900, 3800), t0 + .02, .10)
for k, d in enumerate((.12, .22, .32, .40)):
    add(glock(96 + 2 * k, .6), HEUTE + d, .13, pan=-.4 + .27 * k, send=.5)
for k, (t0, t1) in enumerate(((-.15, .33), (.12, .60), (.40, .86), (.62, 1.06))):
    add(whoosh(t1 - t0, 900, 4200), MEHR + t0, .13, pan=(-.5, .5, -.3, .3)[k])
    add(celesta((77, 81, 84, 89)[k], 1.2), MEHR + t1, .26, pan=(-.3, .3, -.2, .2)[k], send=.5)
    add(pop(700 + 90 * k, 240), MEHR + t1, .24)
add(luft(.45, 300, 2200), WARM - .05, .26, send=.2)        # Flamme
for _ in range(16):                                        # Knistern
    add(tick(R.random() > .5) * np.exp(-tt(.05) * 200), WARM + .1 + 1.1 * R.random(), R.uniform(.05, .16), pan=R.uniform(-.4, .4))
perlen(77, 98, ZEIT + .22, .07, .20, pan=.35)   # Rosen erscheinen durch Wärme
add(bell(89, 1.2), ZEIT + .55, .16, send=.5); add(pop(880, 330), ZEIT + .52, .26)
add(knock(.14, 170), HERZ, .30)
for k in range(5):
    add(knock(.08, 230 + 25 * (k % 2), .5), HERZ + .45 + k * .06, .10)
add(boing(.3, 180, 340, 9), ZU - .5, .18)
add(whoosh(.42, 500, 5000), ZU - .45, .26)
for m, g in [(76, .40), (79, .32), (84, .34), (88, .26)]:  # das Herz schließt sich
    add(bell(m, 2.4), ZU, g * .75, send=.6)
add(boom(1.0, 90, 42), ZU, .30); perlen(84, 101, ZU + .04, .055, .20)
add(riser(1.0, 180, 1300), 11.0, .26, send=.3)
add(whoosh(.5, 300, 4200), 11.7, .34)

# ---------- Lichterbaum wächst ----------
add(boom(1.6, 80, 36), BAUM, .48, send=.2); add(crash(1.8, .6), BAUM, .22, send=.5)
SK = [65, 67, 69, 70, 72, 74, 76, 77, 79, 81, 82, 84, 86, 88, 89, 91, 93, 94, 96, 98, 100, 101]
for k in range(24):                                        # Lauf nach oben, im Tempo der wachsenden Bänder
    u = k / 23; t0 = BAUM + .05 + np.arccos(1 - 2 * u) / np.pi * 2.25
    add(celesta(SK[min(len(SK) - 1, int(u * 21.99))], 1.4), t0, .22 + .16 * u, pan=.5 * np.sin(k * .9), send=.5)
funken(BAUM + .4, 1.9, 30, .13, 89, 105)
add(riser(2.2, 160, 1500), BAUM + .15, .26, send=.3)
for t0, m in ((12.0, 74), (12.8, 77), (13.2, 76), (14.0, 79)):
    add(streicher([m, m - 12], .7, att=.08, rel=.4, hell=4200), t0, .55, send=.6)

# ---------- Frohe Weihnachten ----------
add(boom(2.0, 78, 34), TITEL, .62, send=.25); add(crash(2.4, .9), TITEL, .34, send=.5)
for m, g in [(65, .55), (69, .45), (72, .5), (77, .55), (81, .5), (84, .4), (89, .3)]:
    add(bell(m, 3.0), TITEL, g * .62, send=.7)
MEL2 = [(0, 89), (1.5, 88), (2, 86), (3, 84), (4, 81), (5, 82), (6, 86), (7, 84), (8, 82), (9, 81)]
for q, m in MEL2:
    t0 = TITEL + q * Q
    add(celesta(m, 2.2), t0, .56, send=.5); add(celesta(m - 12, 1.8), t0, .26, pan=.15, send=.4)
    add(streicher([m - 12], .5 if q not in (0, 9) else 1.0, att=.05, rel=.35, hell=4200), t0, .5, send=.6)
funken(TITEL + .1, 1.4, 20, .15, 89, 105)
for t0 in (TITEL + .9, TITEL + 1.15, TITEL + 1.4):
    add(glock(101, .9), t0, .14, pan=.4, send=.6)
add(whoosh(.4, 900, 3600), KARTE - .04, .15); add(pop(480, 200), KARTE + .28, .22)
add(tick(True), TIPP, .42); add(pop(1250, 480), TIPP + .02, .34); add(glock(96, 1.0), TIPP + .08, .20, send=.5)
for k, m in enumerate((65, 69, 72, 77, 81, 84, 89)):       # Schlussakkord, gebrochen
    add(celesta(m, 2.4), 18.0 + k * .045, .34, pan=-.4 + .13 * k, send=.6)

for k, t0 in enumerate(CAPS):                              # jeder Untertitel klickt leise
    add(key_click(k + 3), t0, .12, pan=.1 * (-1) ** k)
finish('audio.wav', verb_amt=.62, verb_time=2.4)
