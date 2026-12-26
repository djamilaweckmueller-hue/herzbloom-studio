"""27.12.2026 – Zaubertasse im Schnee: Glas, Wind und ein Fragezeichen aus Eis, dann Kaffee, drei Schläge, Stille – und der Klang geht auf, wenn die Rosen erscheinen.
Tippen, Häkchen und Siegel sitzen auf den Bildern. Der Nachklang wird vorn eingefaltet, damit das Video nahtlos läuft.
Musik und Geräusche selbst erzeugt, keine fremde Musik. Darüber spricht Ela (stimme.py); ohne Stimme: OHNE_STIMME=1. 100 BPM (ein Schlag = 0,6 s), Zeiten wie im Zeitplan Z von main.js."""
import os
import sys
LANG = float(os.environ.get('VIDEO_DUR', 18)); os.environ['VIDEO_DUR'] = str(LANG + 2.4)      # 2,4 s Nachklang mitrechnen
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'lib'))
from sound import *  # noqa: E402,F401,F403

B = 0.6
HEIMLICH, ETWAS, EIS, RAHMEN, WAERME, DREI, ZWEI, EINS, STILL, LOS, STECKT, ZU = .84, 1.54, (.18, 1.12), 2.7, 3.0, 4.2, 4.8, 5.4, 6.0, 6.6, 7.8, 8.4
DREH, KARTE, MARK1, TIPP1, MARK2, TIPP2, SIEGEL, WEG = 9.48, 10.15, 10.5, (10.8, 11.55), 12.0, (12.3, 13.0), 13.2, 14.4
ZAUBER, VON, FOLGE, TAP, KALT, WEHE = 14.55, 15.0, 15.1, 16.2, 16.8, 17.15
CAPS = [(HEIMLICH, 1), (ETWAS, 0), (WAERME, 1), (LOS, 1), (STECKT, 1), (ZAUBER, 1), (VON, 1)]
r2 = np.random.default_rng(27)
T = np.arange(N) / SR


def kurve(punkte):
    x, y = zip(*punkte)
    return np.interp(T, x, y)


def pad(noten, t0, d, g=1.0, send=.35, att=.4, rel=.5, hell=6, weit=.12):
    """weiche, breite Fläche, links und rechts leicht verschieden verstimmt"""
    t = tt(d + rel)
    for seite in (-1, 1):
        s = np.zeros(len(t))
        for j, m in enumerate(noten):
            for det in (-weit, .02 * seite, weit):
                f = mtof(m + det * .6)
                for h in range(1, hell + 1):
                    if f * h < 9000:
                        s += np.sin(2 * np.pi * f * h * t + j * 1.7 + det * 20 * seite + h) / h ** 1.7 * (.8 + .2 * np.sin(2 * np.pi * (.13 + .05 * j) * t + seite))
        add(s * env_adsr(len(t), att, .3, .9, rel, length=d) * .045, t0, g, .8 * seite, send=send)


def filz(m, d=2.2):
    """gedämpftes Klavier"""
    t = tt(d); f = mtof(m); s = np.zeros(len(t))
    for h in range(1, 9):
        s += np.sin(2 * np.pi * f * h * t * (1 + .0004 * h * h)) * np.exp(-t * (1.5 + h * 1.5)) / h ** 1.55
    return (s + lp(noise(d), 700) * np.exp(-t * 60) * .12) * np.minimum(1, t / .006) * .42


def glas(m, d=2.0):
    """angeschlagenes Eis: wenige, leicht schiefe Obertöne"""
    t = tt(d); f = mtof(m)
    return sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * k) for r, a, k in ((1, .5, 2.4), (2.76, .26, 4.5), (5.40, .13, 8), (8.93, .06, 14))) * np.minimum(1, t / .001)


def knistern(t0, d, n, g, anstieg=1.0):
    """Eis wächst: viele winzige Risse, die dichter werden"""
    for _ in range(n):
        u = r2.random() ** (1 / anstieg); f = 2600 + r2.random() * 6200; L = .004 + r2.random() * .014; t = tt(L * 4)
        add((np.sin(2 * np.pi * f * t) * .7 + r2.standard_normal(len(t)) * .4) * np.exp(-t / L * 1.6), t0 + u * d, g * (.25 + .75 * r2.random()), r2.random() * 1.7 - .85, send=.35)


def tropfen(f=700, d=.10, auf=1.7):
    t = tt(d); u = t / d
    return np.sin(2 * np.pi * np.cumsum(f * (1 + (auf - 1) * u ** 2)) / SR) * np.exp(-u * 4.5) * np.minimum(1, t / .002)


def boe(d, spitze, f0=260, f1=1500):
    """Windböe: Rauschen, das heller wird, während es vorbeizieht"""
    t = tt(d); e = np.where(t < spitze, (t / spitze) ** 2.2, np.exp(-(t - spitze) * 4.2)); x = noise(d)
    return (lp(x, f0) * 1.5 + bp(x, 380, f1) * e * .9 + hp(x, 3800) * e ** 2 * .22) * e


# ---------- Atmosphäre: draußen Wind, nach dem Schmelzen nur noch leises Wasser ----------
w0 = bp(noise(DUR), 240, 900) * (.55 + .45 * np.sin(2 * np.pi * .21 * T) * np.sin(2 * np.pi * .13 * T + 1)) + hp(noise(DUR), 5200) * .10
add(w0 * kurve([(0, 1), (2.8, .9), (3.1, .35), (4.2, .3), (5.9, .12), (6.1, .03), (LOS, .1), (9.5, .25), (16.6, .3), (17.4, 1), (LANG, 1), (LANG + .01, 0), (DUR, 0)]) * .050, 0, 1.0)
add(boe(1.6, .02) * .55, 0, .9, .35, send=.3)                                         # die Wehe vom Schluss zieht weiter

# ---------- Untertitel: jeder ein leiser Klick, beim Schlüsselwort ein weicher Ton dazu ----------
for k, (t, key) in enumerate(CAPS):
    add(key_click(k), t, .30, -.12, send=.06)
    if key:
        add(marimba([77, 0, 78, 78, 81, 81, 86][k], .5), t + .04, .13, .15, send=.5)

# ---------- HOOK: Glas in der Kälte, Herzschlag, das Eis wächst ----------
add(boom(1.8, 66, 34), 0, .70, send=.25)
pad([38, 50, 57, 64, 65], 0, 2.6, 1.05, att=.10, rel=.3)
for t, m, g in [(0, 93, .34), (.3, 88, .24), (.6, 89, .30), (.9, 84, .22), (1.2, 88, .26), (1.5, 96, .36), (1.8, 91, .24), (2.1, 89, .28), (2.4, 88, .22)]:
    add(glas(m), t, g, .5 * np.sin(m * 1.3), send=.8)
for t in np.arange(0, 2.5, B):
    add(kick(.4, .2), t, .46); add(kick(.35, .15), t + .24, .22)
knistern(EIS[0], EIS[1] - EIS[0], 210, .27, 1.0); knistern(1.9, .7, 60, .12, .8)           # das Fragezeichen friert auf die Tasse
for k in range(12):                                                                   # dabei kratzt das Eis hörbar den Strich entlang
    u = k / 11; add(bp(noise(.10), 2400 + 1500 * np.sin(np.pi * u), 6800) * np.sin(np.pi * tt(.10) / .10) ** 1.5, EIS[0] + u * (EIS[1] - EIS[0]) * .94, .30, -.35 + .6 * np.sin(np.pi * u), send=.3)
for k, m in enumerate((86, 92)):                                                       # „Hm?“ nach dem Satz: zwei Glockentöne, der zweite bleibt offen stehen
    add(bell(m, 1.8), 2.12 + k * .17, .20, -.15 + .3 * k, send=.95)
for k in range(8):                                                                     # die Tasse zittert ertappt
    add(knock(.05, 420 + 30 * (k % 3), .7), 1.44 + k * .075, .07 + .03 * np.sin(np.pi * k / 7), .2 * (-1) ** k, send=.1)
add(whoosh(.5, 300, 3200, q=1.1), RAHMEN - .24, .50, -.1, send=.2)

# ---------- Gib ihr Wärme ----------
add(whoosh(.28, 900, 3000, q=1.3), WAERME - .16, .30, .2); add(soft_kick(), WAERME, .65); add(bass(31, .9), WAERME, .36)
pad([43, 50, 59, 62, 66], WAERME, 1.15, 1.1, att=.08, rel=.12, hell=7)
d = 1.22; t = tt(d); u = t / d; ein = np.minimum(1, t / .05) * np.minimum(1, (d - t) / .16)            # Kaffee läuft ein, der Ton steigt mit dem Füllstand
gl_ = np.interp(t, np.arange(0, d + .03, .016), r2.random(len(np.arange(0, d + .03, .016))))
add((svf_sweep(noise(d), 320, 980, q=3.2) * .55 + bp(noise(d), 900, 4200) * .20) * (.55 + .75 * gl_) * ein, WAERME + .02, .60, .05, send=.12)
for _ in range(46):
    k = r2.random(); add(tropfen(330 + 560 * k + r2.random() * 260, .035 + r2.random() * .05, 1.4), WAERME + .06 + k * 1.1, .12 + .10 * r2.random(), r2.random() * .8 - .4, send=.15)
for t, m in [(3.3, 78), (3.6, 83), (3.9, 86)]:
    add(filz(m), t, .46, .2, send=.6)

# ---------- Drei. Zwei. Eins. ----------
for k, t in enumerate((DREI, ZWEI, EINS)):
    add(boom(1.1, 84 + 10 * k, 34), t, .95, send=.15); add(kick(.5, 1.0), t, .95); add(clap(), t, .30 + .06 * k, 0, send=.4)
    add(knock(.2, 150 + 40 * k, 1), t, .5); pad([45 + 2 * k, 52 + 2 * k, 57 + 2 * k, 64 + k], t, .42, 1.25 + .15 * k, att=.01, rel=.1, hell=8)
    s = lp(noise(.5), 1500 + 500 * k) * np.exp(-tt(.5) * 7); add(s, t + .02, .36, .2 * (-1) ** k, send=.25)                       # der Schnee sackt zusammen
    for _ in range(9 + 5 * k):
        add(tropfen(600 + r2.random() * 1500, .04 + r2.random() * .06), t + .08 + r2.random() * .5, .16 * (.4 + .6 * r2.random()), r2.random() * 1.6 - .8, send=.5)
    for j in range(4 * (k + 1)):
        add(hat(.04), t + j * B / (4 * (k + 1)), .10 + .03 * k, .3 * (-1) ** j)
add(riser(STILL - DREI, 130, 900), DREI, .50, send=.25)

# ---------- fast still: nur ein Herzschlag und ein erster warmer Hauch ----------
add(kick(.45, .1), STILL + .06, .50); add(kick(.4, .1), STILL + .28, .26)
add(whoosh(.52, 180, 1700, q=.9, curve=1.4, shape='up'), LOS - .52, .42, 0, send=.3)

# ---------- „Und dann zeigt sich, was in ihr steckt.“: Wärme, der Klang öffnet sich ----------
add(boom(2.4, 84, 31), LOS, 1.0, send=.25); add(kick(.5, .6), LOS, .8)
pad([38, 50, 57, 62, 66, 69], LOS, 1.15, 1.45, att=.10, rel=.2, hell=8); pad([43, 50, 59, 62, 66, 71], STECKT, .6, 1.5, att=.05, rel=.12, hell=9)
g = tt(1.9); h = np.sin(np.pi * np.minimum(1, g / 1.9)) ** .8                          # der Glutrand wandert über die Tasse
add(bp(noise(1.9), 1300, 5200) * h * .075 + lp(noise(1.9), 260) * h * .35, LOS, .9, 0, send=.35)
for k in range(12):                                                                    # Rosen erscheinen: aufsteigende Glocken
    add(bell([74, 78, 81, 83, 86, 88, 90, 93, 95, 98, 98, 102][k], 2.2), LOS + .12 + k * .15, .10 + .008 * k, -.6 + .11 * k, send=.9)
for t, m in [(6.6, 74), (6.9, 78), (7.2, 81), (7.5, 86), (7.8, 83), (8.1, 86)]:
    add(filz(m), t, .54, .2 * np.sin(t * 7), send=.6)
for t in (7.2, 7.8):
    add(kick(.45, .4), t, .62); add(shaker(), t + .3, .15, .3)
add(whoosh(.45, 700, 5200, q=1.2, shape='up'), ZU - .45, .42, -.2, send=.3)
# das Herz schließt sich, Blütenblätter fliegen
add(boom(2.2, 100, 30), ZU, 1.2, send=.2); add(kick(.6, 1.2), ZU, 1.05); add(crash(2.4, .8), ZU, .55, send=.4); add(clap(), ZU, .38, 0, send=.5)
for m in (38, 50, 57, 62, 66, 69, 74):
    add(pluck(m, 2.2, 1.1), ZU, .36, (m % 5 - 2) * .25, send=.5)
pad([38, 50, 57, 62, 66, 69, 74], ZU, 1.05, 1.6, att=.01, rel=.15, hell=9)
for k, m in enumerate([86, 90, 93, 98]):
    add(bell(m, 2.4), ZU + k * .05, .22, -.4 + .27 * k, send=.95)


def schlag(t0, t1, g=1.0):
    """leichter, federnder Takt"""
    for i, t in enumerate(np.arange(t0, t1 - .01, B)):
        add(kick(.45, .6), t, .78 * g); add(shaker(), t + .3, .20 * g, .3); add(hat(.05), t + .15, .08 * g, -.3); add(hat(.05), t + .45, .08 * g, .3)
        if i % 2:
            add(lp(clap(), 5600), t, .27 * g, 0, send=.4)


# ---------- Drehung ----------
add(bass(38, .5), ZU, .5); add(kick(.45, .5), 9, .7); add(shaker(), 8.7, .18, .3); add(shaker(), 9.3, .18, .3); add(lp(clap(), 5600), 9, .25, 0, send=.4)
for t, m in [(8.7, 81), (9, 90), (9.3, 86)]:
    add(filz(m), t, .5, .2, send=.6)
add(whoosh(.95, 420, 3600, q=1.0), DREH - .05, .78, -.3, send=.3); add(whoosh(.7, 900, 5200, q=1.3), DREH + .08, .34, .4, send=.3)
for k in range(9):                                                                     # das Rattern wird langsamer wie ein Glücksrad
    add(tick(k % 2 == 0), DREH + .10 + .9 * (k / 9) ** 1.7, .17 - .008 * k, .4 * (-1) ** k, send=.1)

# ---------- Personalisierung: Takt läuft, jede Taste sitzt ----------
for t0, n_, b_ in [(9.6, [43, 50, 59, 62, 66, 69], 31), (10.8, [45, 52, 57, 61, 64, 69], 33), (12, [47, 54, 59, 62, 66, 69], 35), (13.2, [43, 50, 59, 62, 66, 71], 31)]:
    pad(n_, t0, 1.12, 1.15, att=.04, rel=.14, hell=7)
    for k, x in enumerate((0, .45, .75)):
        add(bass(b_, .34), t0 + x, .42 - .06 * k)
schlag(9.6, WEG, .92)
arp = [74, 78, 81, 86, 81, 78]
for i, t in enumerate(np.arange(9.6, WEG - .02, .3)):
    add(pluck(arp[i % 6] + (0 if i % 12 < 6 else 2), .5, .7), t, .13, .5 * (-1) ** i, send=.35)
add(whoosh(.36, 2400, 500, q=1.1), KARTE, .40, .1, send=.2); add(knock(.16, 180, .8), KARTE + .24, .40)
for t0 in (MARK1, MARK2):
    add(tick(), t0, .32, .1); add(pop(1000, 640, .08), t0, .30)
for (a, b), wort in ((TIPP1, 10), (TIPP2, 10)):
    for k in range(wort):
        add(key_click(40 + k + int(a * 10)), a + (b - a) * k / wort, .82 if k % 3 else .95, -.15 + .03 * k, send=.05)
for t0, ms in ((TIPP1[1], (86, 90)), (TIPP2[1], (88, 93))):                             # rote Häkchen
    for k, m in enumerate(ms):
        add(bell(m, 1.6), t0 + .03 + k * .08, .28, -.2 + .4 * k, send=.8)
add(whoosh(.18, 3000, 500, q=1.2), SIEGEL - .18, .40, .3); add(boom(1.2, 120, 38), SIEGEL, .85, send=.15); add(knock(.22, 120, 1), SIEGEL, .95, .2); add(clap(), SIEGEL, .36, .2, send=.4)     # das Siegel
for k, m in enumerate([86, 90, 95, 98]):
    add(glock(m, 1.8), SIEGEL + .06 + k * .06, .15, -.4 + .27 * k, send=.9)

# ---------- „Die Zaubertasse von Herzbloom.“ ----------
add(whoosh(.4, 700, 2600, q=1.1), WEG - .08, .36, -.2, send=.2)
for t0, d_, n_, b_ in [(14.4, .55, [45, 52, 57, 61, 64, 69], 33), (VON, 1.72, [38, 50, 57, 62, 66, 69, 74], 38)]:
    pad(n_, t0, d_, 1.4, att=.03, rel=.25, hell=8); add(bass(b_, .8), t0, .5)
add(boom(2.0, 90, 32), VON, .85, send=.2); add(crash(2.0, .5), VON, .30, send=.4)
schlag(14.4, 16.8, .85)
for t, m, g_ in [(14.4, 85, .5), (14.7, 88, .46), (15, 90, .6), (15.3, 86, .46), (15.6, 93, .55), (15.9, 90, .44), (16.2, 86, .5), (16.5, 81, .44)]:
    add(filz(m, 2.4), t, g_, .25 * np.sin(m), send=.8)
add(knock(.16, 170, .8), FOLGE + .24, .38); add(pop(800, 560), 15.42, .16); add(pop(700, 480), 15.67, .20)
add(pop(1100, 620, .09), TAP, .44); add(tick(), TAP, .32)
for k, m in enumerate([81, 86, 90]):
    add(bell(m, 2.0), TAP + .06 + k * .07, .24, -.3 + .3 * k, send=.9)

# ---------- sie kühlt ab, die Schneewehe trägt zurück zum ersten Bild ----------
pad([38, 50, 57, 64, 65], 16.8, 1.2, 1.05, att=.25, rel=.10)
knistern(16.8, .75, 90, .20, 1.4)
for t, m in [(16.8, 89), (17.1, 88), (17.4, 84), (17.7, 86)]:
    add(glas(m), t, .24, .5 * np.sin(m), send=.8)
add(boe(1.15, .62) * .95, WEHE - .10, 1.0, -.2, send=.25)
add(whoosh(.3, 900, 3000, q=1.1), 17.18, .20, .1)

# ---------- Abmischung fürs Handy: Tiefbass zügeln, Obertöne dazu ----------
stufe = kurve([(0, 1.22), (2.7, 1.2), (DREI - .02, 1.15), (DREI, 1), (LOS - .02, 1), (LOS, 1.02), (ZU, .95), (9.6, .98), (WEG, 1.0), (17, 1.15), (DUR, 1.2)])
for c in (0, 1):
    verb[c] *= kurve([(0, 1), (STILL - .02, 1), (STILL + .12, .25), (LOS - .02, .2), (LOS, 1), (DUR, 1)])
    unten = lp(dry[c], 150, 2); oben = dry[c] - unten
    oben = oben + hp(oben, 2400) * .5                   # etwas mehr Glanz für Handylautsprecher
    dry[c] = (unten * .58 + oben * 1.4 + bp(np.tanh(unten * 3.0), 150, 700) * .28) * stufe
    verb[c] = hp(verb[c], 170) * 1.15 * stufe
finish('audio.wav', verb_amt=.60, verb_time=2.4)
# ---------- Nahtlos: Nachklang vorn einfalten ----------
sr, x = wavfile.read('audio.wav'); x = x.astype(np.float64) / 32767; n = int(LANG * SR)
y = x[:n].copy(); rest = x[n:]; y[:len(rest)] += rest * np.linspace(1, 0, len(rest))[:, None] ** .5 * .8
y /= np.abs(y).max()
# ---------- Sprecherin Ela: Die Musik macht Platz, sobald sie spricht ----------
if os.environ.get('OHNE_STIMME') != '1':
    from stimme import begrenzen, spur  # noqa: E402
    trocken, raum, duck_ = spur(SR, n)
    mitte = np.stack([bp(y[:, c], 700, 4200) for c in (0, 1)], 1)                         # vor allem die Sprachlage der Musik absenken
    y = (y - mitte * (1 - 10 ** (-5.0 / 20)) * duck_[:, None]) * 10 ** (-(3.0 + 5.5 * duck_[:, None]) / 20)
    ir = noise(.7) * np.exp(-tt(.7) * 8.5); il, ir_ = hp(ir, 300), hp(noise(.7) * np.exp(-tt(.7) * 8.5), 300)
    hall = np.stack([signal.fftconvolve(raum, k / np.sqrt((k ** 2).sum()))[:n] for k in (il, ir_)], 1)
    y += trocken[:, None] + hall * .9
    y = begrenzen(y, SR, 10 ** (-1.8 / 20))
y *= min(1, 10 ** (-1.6 / 20) / np.abs(y).max())      # Luft für die AAC-Umwandlung
k = int(.004 * SR); y[:k] *= np.linspace(0, 1, k)[:, None]; y[-k:] *= np.linspace(1, 0, k)[:, None]      # kein Knacken an der Naht
wavfile.write('audio.wav', SR, (y * 32767).astype(np.int16))
print('Länge %.2f s' % (len(y) / SR))
