"""26.12.2026 · „Ist das dein Ernst, Ben?“ Musik + Geräusche, 109 BPM (ein Schlag = 0,55 s), 17,6 s, D-Dur.
Spieluhr und Schlittenglöckchen, dann bleibt die Platte hängen, Ben schleicht (Zupfbass), Kakao fließt, Herzklopfen,
kurze Stille, und mit den Rosen geht die Musik auf (Klavier, Streicher, Glöckchen). Eigene Melodie, kein bekanntes Lied.
Sprecherin: Ela (ElevenLabs, eleven_v4, Aufnahme in stimme/ela-aufnahme.mp3), als Voice-over Satz für Satz auf die Untertitel gelegt.
Unter der Stimme wird die Musik leiser. Der letzte Akkord (A) führt zurück in das erste Bild (D)."""
import os
import subprocess
import sys
from scipy import ndimage
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'lib'))
os.environ.setdefault('VIDEO_DUR', str(553 / 30))
from sound import *  # noqa: E402,F401,F403

B = 0.55
VO = 25 / 30          # nach dem Hook läuft alles um VO später als im Zeitplan Z (siehe main.js)
versatz = 0.0
_add, _duck = add, duck


def add(sig, t, gain=1.0, pan=0.0, send=0.0):
    _add(sig, t + versatz, gain, pan, send)


def duck(t, amount=0.6):
    _duck(t + versatz, amount)



def klavier(m, d=1.6, v=1.0):
    """weiches Klavier: Teiltöne leicht gestreckt, hohe klingen schneller aus, dazu der Filzhammer"""
    t = tt(d); f = mtof(m); s = np.zeros(len(t))
    for h in range(1, 13):
        fh = f * h * np.sqrt(1 + 0.00035 * h * h)
        if fh > SR * 0.42:
            break
        a = np.exp(-0.42 * (h - 1)) * (0.55 + 0.45 * v) ** (h - 1)
        s += a * (np.sin(2 * np.pi * fh * t) + 0.6 * np.sin(2 * np.pi * fh * 1.0009 * t + 0.4)) * (0.7 * np.exp(-t * (2.0 + h * 0.9 + f / 700)) + 0.3 * np.exp(-t * (0.7 + h * 0.4)))
    s[:int(0.03 * SR)] += lp(noise(0.03), 1800)[:int(0.03 * SR)] * np.exp(-tt(0.03) * 160) * 0.35 * v
    s *= np.minimum(1, t / 0.003) * np.clip((d - t) / 0.12, 0, 1)
    return s * 0.2 * v


def spieluhr(m, d=1.5):
    t = tt(d); f = mtof(m)
    s = np.sin(2 * np.pi * f * t) * np.exp(-t * 3.6) + 0.35 * np.sin(2 * np.pi * f * 3.01 * t) * np.exp(-t * 9) + 0.16 * np.sin(2 * np.pi * f * 5.9 * t) * np.exp(-t * 20)
    s[:int(0.01 * SR)] += hp(noise(0.01), 3000)[:int(0.01 * SR)] * 0.12
    return s * np.minimum(1, t / 0.0015) * 0.3


def schellen(d=0.2, seed=0):
    r = np.random.default_rng(seed); out = np.zeros(int((d + 0.05) * SR)); t = tt(d)
    for _ in range(6):
        f = 4600 + r.random() * 4400; off = int(r.random() * 0.022 * SR)
        s = (np.sin(2 * np.pi * f * t) * np.exp(-t * (20 + r.random() * 18)) + 0.4 * np.sin(2 * np.pi * f * 1.51 * t) * np.exp(-t * 40)) * (0.5 + 0.5 * r.random())
        out[off:off + len(s)] += s
    out[:len(t)] += hp(noise(d), 6500) * np.exp(-t * 30) * 0.4
    return out * 0.15


def streicher(notes, d, att=0.25, rel=0.5, hell=2600):
    s = saw_pad(notes, d, att=att, rel=rel, bright=14); t = np.arange(len(s)) / SR
    return lp(s, hell) * (1 + 0.10 * np.sin(2 * np.pi * 5.3 * t) * np.minimum(1, t / 0.6))


def kratzer(d=0.34):
    """Schallplatte wird angehalten: schneller Kratzer hin und her, dann fällt der Ton ab"""
    t = tt(d); u = t / d; f = 500 + 2600 * np.abs(np.sin(np.pi * (u ** 0.7) * 2.5)) * (1 - 0.5 * u)
    ph = 2 * np.pi * np.cumsum(f) / SR; n = noise(d)
    s = np.sign(np.sin(ph)) * 0.25 + bp(n, 900, 5200) * (0.4 + 0.6 * np.abs(np.sin(ph * 0.02)))
    return s * np.minimum(1, t / 0.004) * np.clip((d - t) / 0.06, 0, 1) * 0.42


def giessen(d=1.1):
    """Kakao fließt in die Tasse: Rauschen und Blubbern, der Ton steigt mit dem Füllstand"""
    t = tt(d); u = t / d; r = np.random.default_rng(12)
    s = svf_sweep(noise(d), 500, 1500, q=2.2) * 0.28 + lp(noise(d), 380) * 0.35
    for k in range(int(d * 46)):
        t0 = r.random() * (d - 0.08); f0 = (330 + 520 * t0 / d) * (0.8 + 0.6 * r.random()); L = int(0.06 * SR); tl = np.arange(L) / SR; i = int(t0 * SR)
        s[i:i + L] += np.sin(2 * np.pi * f0 * tl * (1 + 4.5 * tl)) * np.exp(-tl * 60) * (0.12 + 0.2 * r.random())
    return s * np.minimum(1, t / 0.12) * np.clip((d - t) / 0.18, 0, 1) * (0.8 + 0.2 * np.sin(2 * np.pi * 3.1 * t))


def stift(d):
    n = bp(noise(d), 1800, 5200); t = tt(d)
    return n * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 9 * t))) * np.sin(np.pi * np.minimum(1, t / d)) * 0.16


def zupf(m, d=0.4):
    return pluck(m, d, 0.45)


def schnips():
    return hp(clap(), 1300) * 0.55


# ---------- Hook 0–2,48 s: Spieluhr und Glöckchen, ein Schlag zum Aufhorchen ----------
add(boom(0.9, 95, 44), 0.0, 0.50); add(schellen(0.3, 1), 0.0, 0.9, send=0.3)
add(spieluhr(86, 1.6), 0.0, 0.85, pan=0.1, send=0.4); add(spieluhr(90, 1.4), 0.0, 0.5, pan=-0.15, send=0.4)
for k, m in enumerate([81, 86, 90, 88, 86, 83, 85, 88]):
    add(spieluhr(m, 1.0), B / 2 * (k + 1), 0.55, pan=0.25 - 0.07 * k, send=0.4)
add(streicher([50, 57, 62, 66], 1.6, att=0.02, rel=0.2), 0.0, 0.55, send=0.5); add(streicher([49, 57, 61, 64], 0.8, att=0.05, rel=0.05), 1.65, 0.55, send=0.5)
for k in range(1, 9):
    add(schellen(0.16, k), k * B / 2, 0.42 if k % 2 else 0.6, pan=0.3 * (-1) ** k)
add(whoosh(0.42, 2600, 300, curve=0.7), 1.59, 0.5)                                     # Ruck zurück
add(knock(0.18, 120, 0.5), 1.70, 0.55)                                               # Tasse steht auf dem Tisch
versatz = VO

# ---------- 1,65 s: Musik bleibt hängen. „Ist das dein Ernst, Ben?“ ----------
add(kratzer(), 1.60, 0.72, pan=-0.1); add(boom(0.5, 80, 40), 1.65, 0.28)
add(stift(0.5), 1.86, 0.8, pan=0.05)                                                 # das offene Herz zeichnet sich
for k in range(3):
    add(tick(k % 2 == 0), 2.0 + k * B / 2, 0.20, pan=0.35, send=0.3)                      # Uhr in der stillen Küche
add(whoosh(0.30, 500, 3000), 2.56, 0.42, pan=0.3)                                      # Schwenk zu Ben
add(zupf(50, 0.5), 2.75, 0.7, pan=0.1, send=0.2); add(zupf(56, 0.5), 3.025, 0.55, send=0.25)

# ---------- 3,3–5,5 s: Ben schleicht, Zupfbass und Schnipsen ----------
for k, m in enumerate([50, 57, 53, 57, 50, 57, 56, 57]):
    t0 = 3.30 + k * B / 2
    add(zupf(m, 0.38), t0, 0.72 if k % 2 == 0 else 0.45, pan=-0.12, send=0.18)
    if k % 2:
        add(schnips(), t0, 0.26, pan=0.2, send=0.25)
for t0, m in [(3.575, 74), (3.7125, 77), (4.125, 80), (4.2625, 81)]:
    add(marimba(m, 0.4), t0, 0.35, pan=0.25, send=0.3)
add(boing(0.34, 260, 620, 15), 3.76, 0.34, pan=0.3)                                    # Augenbraue
add(whoosh(0.35, 300, 2200), 4.26, 0.35)
add(giessen(1.12), 4.46, 0.95, pan=0.05, send=0.12)
for k, m in enumerate([62, 65, 69, 74, 77, 81]):                                    # die Tasse füllt sich
    add(zupf(m, 0.5), 4.675 + k * B / 4, 0.26 + 0.03 * k, pan=-0.3 + 0.12 * k, send=0.35)

# ---------- 5,5–6,6 s: „Warte …“ fast still, Herzklopfen, die Wärme steigt ----------
for t0, g in [(5.50, .62), (5.64, .40), (6.05, .74), (6.18, .48)]:
    add(lp(kick(0.3, 0.3), 160), t0, g)
add(streicher([57, 64, 69], 0.85, att=0.6, rel=0.04, hell=1800), 5.55, 0.5, send=0.4)
add(riser(0.92, 220, 1500), 5.58, 0.36); add(gliss(74, 93, 0.5, 0.05, spieluhr), 5.95, 0.20, pan=0.2, send=0.5)

# ---------- 6,6–14,85 s: die Rosen, Musik geht auf ----------
CH = {'D': [50, 57, 62, 66], 'A': [49, 57, 61, 64], 'Hm': [47, 54, 59, 62], 'G': [43, 55, 59, 62], 'Em': [52, 55, 59, 64], 'A7': [45, 55, 61, 64]}
ROOT = {'D': 38, 'A': 37, 'Hm': 35, 'G': 31, 'Em': 40, 'A7': 33}
PROG = [(6.60, 'D'), (7.70, 'A'), (8.80, 'Hm'), (9.90, 'G'), (11.00, 'D'), (11.55, 'Hm'), (12.10, 'Em'), (12.65, 'A7'),
        (13.20, 'D'), (14.30, 'Hm'), (14.85, 'G'), (15.95, 'D'), (16.50, 'A7')]
add(boom(1.6, 90, 36), 6.60, 0.85); add(crash(1.6), 6.60, 0.85, send=0.3); add(gliss(74, 98, 0.45, 0.03), 6.60, 0.5, pan=0.15, send=0.5)
add(schellen(0.4, 9), 6.60, 1.1, send=0.3)
for i, (t0, ch) in enumerate(PROG):
    t1 = PROG[i + 1][0] if i + 1 < len(PROG) else 17.45
    leise = 8.8 <= t0 < 13.2; gross = 13.2 <= t0 < 14.85; ende = t0 >= 14.85
    d = t1 - t0; n = CH[ch]
    add(streicher([x + 12 for x in n[1:]] + ([n[2] + 24] if gross else []), d, att=0.05 if t0 in (6.6, 13.2) else 0.18, rel=0.35, hell=2200 if leise else 3600), t0, 0.42 if leise else 0.72 if not ende else 0.55, send=0.5)
    for k in range(int(round(d / B))):
        t = t0 + k * B
        if not ende:
            add(bass(ROOT[ch] + (12 if ROOT[ch] < 34 else 0), B * 0.92), t, 0.34 if leise else 0.5)
        if not leise and not ende:
            add(soft_kick(), t, 0.72); duck(t, 0.6); add(schnips(), t + B / 2, 0.26, pan=0.1, send=0.25)
        elif leise and k % 2 == 1:
            add(schnips(), t, 0.16, pan=0.15, send=0.3)
        for j in range(2):
            add(schellen(0.16, int(t * 9) + j), t + j * B / 2, (0.5 if j == 0 else 0.34) * (0.55 if leise else 1), pan=0.35 - 0.7 * j)
        # Klavier: gebrochene Akkorde in Achteln
        arp = [n[0] + 12, n[2] + 12, n[1] + 12, n[3] + 12]
        for j in range(2):
            add(klavier(arp[(2 * k + j) % 4], 1.1, 0.7), t + j * B / 2, 0.55 if leise else 0.62, pan=-0.25 + 0.1 * j, send=0.3)
    add(klavier(n[0], 1.8, 0.8), t0, 0.7, pan=-0.2, send=0.3)

# Melodie: Klavier und Spieluhr, eigene Linie (Aufstieg bis zur Umarmung)
MEL = [(6.60, 78, 1), (7.15, 81, 1), (7.425, 78, .7), (7.70, 76, 1), (8.25, 73, .8), (8.525, 76, .7), (8.80, 74, .9),
       (9.35, 78, .6), (11.00, 81, .6), (11.55, 83, .8), (12.10, 79, .8), (12.65, 76, .7), (12.925, 81, .8),
       (13.20, 86, 1.1), (13.75, 85, .9), (14.025, 83, .8), (14.30, 81, 1), (14.575, 78, .8), (14.85, 79, .9), (15.40, 83, .7), (15.95, 81, .8),
       (16.225, 78, .6), (16.50, 76, .7), (17.05, 73, .6)]
for t0, m, v in MEL:
    add(klavier(m, 1.5, 0.95), t0, 0.95 * v, pan=0.1, send=0.4); add(spieluhr(m + 12, 1.1), t0, 0.22 * v, pan=0.3, send=0.5)

# ---------- 8,8–13,2 s: Tasse dreht sich, Namen und Datum tippen sich ein ----------
add(whoosh(0.8, 350, 2400), 8.82, 0.42)
for k in range(10):
    add(key_click(k), 9.62 + k * 0.075, 0.62 if k not in (4, 6) else 0.42, pan=-0.2 + 0.04 * k, send=0.08)
for k in range(10):
    add(key_click(40 + k), 11.12 + k * 0.07, 0.62, pan=-0.2 + 0.04 * k, send=0.08)
for t0, a in [(10.37, (86, 90)), (11.82, (90, 93))]:                                      # fertig: Haken und Funkeln
    for j, m in enumerate(a):
        add(glock(m, 1.3), t0 + 0.08 * j, 0.62, pan=0.2, send=0.45)
    add(pop(700, 320, 0.1), t0, 0.35)

# ---------- 13,2 s: Umarmung, das Herz schließt sich ----------
add(riser(0.42, 300, 1700), 12.76, 0.32)
add(boom(1.4, 85, 36), 13.20, 0.72); add(crash(1.4), 13.20, 0.7, send=0.3); add(schellen(0.4, 21), 13.20, 1.0, send=0.3)
add(stift(0.24), 13.46, 0.7); add(pop(520, 200, 0.16), 13.70, 0.6); add(gliss(81, 98, 0.35, 0.035), 13.70, 0.42, pan=-0.1, send=0.5)

# ---------- 14,85 s: „Wem schenkst du sie?“, Folgen, Abkühlen, Schwenk zurück ----------
add(whoosh(0.35, 400, 2600), 14.72, 0.36); add(pop(480, 240, 0.12), 15.0, 0.4)
add(pop(620, 330, 0.1), 15.27, 0.26, pan=-0.15); add(pop(760, 400, 0.1), 15.52, 0.26, pan=0.15)
add(tick(True), 16.05, 0.8); add(pop(900, 420, 0.12), 16.06, 0.6); add(glock(93, 1.0), 16.10, 0.4, send=0.4)
add(gliss(96, 78, 0.6, 0.05, spieluhr), 16.40, 0.24, pan=-0.1, send=0.5); add(whoosh(0.7, 2200, 380, curve=0.7), 16.38, 0.20)   # kühlt ab
add(whoosh(0.34, 350, 4200, shape='rise'), 17.24, 0.55)                                  # Auftakt in die Schleife
for k in range(3):
    add(spieluhr([81, 85, 88][k], 0.4), 17.05 + k * B / 3, 0.35 + 0.08 * k, send=0.2)


# ================= Sprecherin =================
# Satz: Anfang und Ende in der Aufnahme, Einsatz im Video, Tempo (1 = wie gesprochen, Tonhöhe bleibt), Pegel in dB, sonst andere Aufnahme („Warte“ ist dort klarer)
SAETZE = [(0.08, 2.05, 0.03, 1.14, -17), (2.41, 3.36, 1.69, 1.03, -17), (3.81, 5.50, 2.52, 1.08, -17), (5.90, 7.33, 4.09, 1.12, -17),
          (7.56, 8.68, 5.32, 1.03, -17), (9.22, 9.95, 6.44, 1.00, -18, 'ela-warte.mp3'), (10.84, 11.93, 7.45, 1.06, -16.5), (12.06, 13.82, 8.30, 1.07, -16.5),
          (13.94, 15.36, 9.73, 1.05, -17), (15.48, 18.05, 11.86, 1.10, -18), (18.19, 19.92, 14.10, 1.04, -17), (19.96, 21.10, 15.80, 0.94, -16)]


def aufnahme(a, b, tempo, datei='ela-aufnahme.mp3'):
    """Satz aus der Aufnahme schneiden, Tempo ohne Tonhöhenänderung anpassen"""
    f = f'atrim={a}:{b},asetpts=PTS-STARTPTS,rubberband=tempo={tempo}:formant=preserved:pitchq=quality'
    hier = os.path.dirname(os.path.abspath(__file__))
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(hier, 'stimme', datei), '-af', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                       capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32).astype(float)


stimme = np.zeros(N)
for a, b, t0, tempo, pegel, *datei in SAETZE:
    s = aufnahme(a, b, tempo, *datei); n = len(s); r = np.minimum(1, np.minimum(np.arange(n) / (0.015 * SR), (n - np.arange(n)) / (0.05 * SR)))
    s = hp(s * r, 90); s = s + 0.35 * bp(s, 2500, 5500)                              # Rumpeln weg, etwas Präsenz
    laut = np.sqrt(signal.fftconvolve(s ** 2, np.ones(4800) / 4800, mode='same').clip(1e-12))
    s = s * (np.maximum(laut, 0.004) / laut.max()) ** -0.35                           # leise Silben sanft anheben
    aktiv = np.abs(s) > 0.02 * np.abs(s).max(); s *= 10 ** (pegel / 20) / np.sqrt((s[aktiv] ** 2).mean())
    i = int(t0 * SR); stimme[i:i + n] += s[:max(0, N - i)]
    print('%5.2f–%5.2f s' % (t0, t0 + np.nonzero(aktiv)[0][-1] / SR))

# Lautstärke je Abschnitt: leise Stellen anheben, damit sie auch auf dem Handy zu hören sind, Höhepunkte bleiben am lautesten
KURVE = [(0, 1.15), (.4, 1.75), (2.43, 1.75), (2.53, 1.35), (3.13, 2.2), (5.23, 2.1), (6.23, 1.5), (6.33, .8), (7.38, .8), (7.43, 1.0), (7.93, 1.15),
         (9.63, 1.3), (10.13, 1.75), (13.83, 1.55), (14.03, 1.0), (14.53, 1.2), (15.68, 1.2), (16.75, 1.4), (17.1, 2.0), (18.43, 1.9)]
lautst = np.interp(np.arange(N) / SR, *zip(*KURVE))
# Musik weicht der Stimme aus: rund 8 dB leiser, solange Ela spricht, davor 50 ms und danach 250 ms weich
spricht = (np.sqrt(signal.fftconvolve(stimme ** 2, np.ones(2400) / 2400, mode='same').clip(0)) > 0.012).astype(float)
g = np.zeros(N); z = 0.0; auf, ab = 1 - np.exp(-1 / (0.05 * SR)), 1 - np.exp(-1 / (0.25 * SR)); vor = int(0.05 * SR)
for i in range(N):
    x = spricht[min(N - 1, i + vor)]; z += (x - z) * (auf if x > z else ab); g[i] = z
lautst *= 10 ** (-8 * g / 20)
dry *= lautst; verb *= lautst
dry[:] = np.tanh(dry * 0.45) / 0.45                                                     # Spitzen weich fangen
STIMME = 3.7                                                                          # Stimme gegen Musik (die Musik wird erst in finish() normiert)
spitze = ndimage.maximum_filter1d(np.abs(stimme * STIMME), int(0.008 * SR)); regler = np.minimum(1, 2.6 / np.maximum(spitze, 1e-6))
stimme *= ndimage.uniform_filter1d(ndimage.minimum_filter1d(regler, int(0.008 * SR)), int(0.008 * SR))                  # Spitzen der Stimme abfangen
dry += stimme * STIMME; verb += stimme * STIMME * 0.10
if os.environ.get('SPUREN'):                                                          # Kontrolle: Verhältnis Stimme zu Musik messen
    np.savez(os.environ['SPUREN'], stimme=stimme * STIMME, musik=dry - stimme * STIMME)

finish('audio.wav', verb_amt=0.5, verb_time=1.8, fade_out=0.03)
