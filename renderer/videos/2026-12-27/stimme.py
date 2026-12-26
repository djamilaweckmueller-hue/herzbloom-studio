"""Sprecherin „Ela“ (ElevenLabs, von Djamila am 26.12.2026 gewünscht) als Voice-over über der Musik.
Die Aufnahmen liegen in assets/stimme/. Hier werden sie in Sätze geschnitten, leicht gestrafft, auf die Szenen gelegt und klanglich vereinheitlicht.
Kein Aufruf bei ElevenLabs: Beim Rendern entstehen keine Kosten."""
import os
import subprocess
import numpy as np
from scipy import signal

ORT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'assets', 'stimme')
# (Aufnahme, Beginn, Ende, Tempo, Platz im Video, Lautstärke in dB, Raumanteil, Text)
SAETZE = [
    ('ela_hook', 0.05, 3.30, 1.18, 0.02, 0.5, .10, 'Diese Tasse ist nur schwarz, solange sie friert.'),
    ('ela_ganz', 4.38, 5.46, 1.05, 3.02, 0.0, .08, 'Draußen Schnee.'),
    ('ela_ganz', 6.22, 7.54, 1.12, 4.20, 0.0, .08, 'Drinnen Wärme.'),
    ('ela_ganz', 8.55, 9.22, 1.12, 5.40, 1.0, .10, 'Drei.'),
    ('ela_ganz', 9.49, 10.24, 1.22, 6.00, 1.0, .10, 'Zwei.'),
    ('ela_ganz', 10.55, 11.26, 1.10, 6.60, 1.0, .16, 'Eins!'),
    ('ela_verwandlung', 3.90, 6.46, 1.10, 7.70, 0.5, .14, 'Und dann zeigt sich, was in ihr steckt!'),
    ('ela_ganz', 15.45, 16.64, 1.00, 11.22, 0.0, .08, 'Mit euren Namen.'),
    ('ela_ganz', 16.98, 18.38, 1.08, 13.14, 0.0, .08, 'Und eurem Datum.'),
    ('ela_ganz', 18.82, 20.08, 1.10, 14.52, 0.0, .08, 'Dein Unikat.'),
    ('ela_ganz', 20.44, 22.66, 1.07, 15.80, 0.0, .10, 'Die Zaubertasse von Herzbloom.'),
]


def _laden(name, a, b, tempo, sr):
    af = f'atrim={a}:{b},asetpts=PTS-STARTPTS,aresample={sr},rubberband=tempo={tempo}:formant=preserved:pitchq=quality:transients=smooth'
    roh = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(ORT, name + '.mp3'), '-af', af, '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], check=True, capture_output=True).stdout
    return np.frombuffer(roh, np.float32).astype(np.float64)


def _glocke(x, sr, f, db, q):
    a = 10 ** (db / 40); w = 2 * np.pi * f / sr; al = np.sin(w) / (2 * q); c = np.cos(w)
    return signal.lfilter(np.array([1 + al * a, -2 * c, 1 - al * a]) / (1 + al / a), [1, -2 * c / (1 + al / a), (1 - al / a) / (1 + al / a)], x)


def _verdichten(x, sr, schwelle=-22, ratio=2.8):
    e = np.sqrt(np.maximum(signal.lfilter([1 - np.exp(-1 / (.008 * sr))], [1, -np.exp(-1 / (.008 * sr))], x ** 2), 1e-12)); db = 20 * np.log10(e)
    g = -np.maximum(0, db - schwelle) * (1 - 1 / ratio); k = np.exp(-1 / (.03 * sr))
    return x * 10 ** (signal.lfilter([1 - k], [1, -k], g) / 20)


def begrenzen(x, sr, grenze, vor=.004, nach=.06):
    """vorausschauender Spitzenbegrenzer, ohne Verzerrung (x: Spur oder Stereo)"""
    from scipy.ndimage import maximum_filter1d, uniform_filter1d
    p = np.abs(x) if x.ndim == 1 else np.abs(x).max(1); w = int(vor * sr) * 2 + 1
    g = np.minimum(1, grenze / np.maximum(maximum_filter1d(p, w), 1e-9)); ab = np.exp(-32 / (nach * sr)); y = 1.0
    gh = g[: len(g) // 32 * 32].reshape(-1, 32).min(1); r = np.empty(len(gh))
    for i, z in enumerate(gh):
        y = z if z < y else z + (y - z) * ab; r[i] = y
    g = np.minimum(g, np.interp(np.arange(len(g)), np.arange(len(r)) * 32 + 16, r)); g = uniform_filter1d(g, w // 2)
    return x * (g if x.ndim == 1 else g[:, None])


def spur(sr, n, pegel=-17.0):
    """fertige Sprachspur (trocken, Raumanteil) und Ducking-Kurve 0..1"""
    trocken, raum, da = np.zeros(n), np.zeros(n), np.zeros(n)
    for name, a, b, tempo, platz, db, hall, _ in SAETZE:
        x = _laden(name, a, b, tempo, sr)
        x = signal.sosfilt(signal.butter(2, 95, btype='high', fs=sr, output='sos'), x)
        x = _glocke(_glocke(_glocke(x, sr, 260, -2.0, .9), sr, 3400, 2.6, .8), sr, 7200, -1.5, 2.0)
        laut = x[np.abs(signal.lfilter([.002], [1, -.998], np.abs(x))) > .004]
        x = _verdichten(x * 10 ** (-20 / 20) / np.sqrt((laut ** 2).mean()), sr)
        laut = x[np.abs(signal.lfilter([.002], [1, -.998], np.abs(x))) > .004]
        x *= 10 ** ((pegel + db) / 20) / np.sqrt((laut ** 2).mean())
        k = int(.012 * sr); x[:k] *= np.linspace(0, 1, k); k = int(.05 * sr); x[-k:] *= np.linspace(1, 0, k) ** 1.5
        i = int(platz * sr); m = min(len(x), n - i); trocken[i:i + m] += x[:m]; raum[i:i + m] += x[:m] * hall
        da[max(0, i - int(.05 * sr)):i + max(0, m - int(.06 * sr))] = 1
    trocken = begrenzen(trocken, sr, 10 ** (-5 / 20))
    # weich hinein (rund 60 ms), langsamer hinaus (rund 220 ms), vorausschauend
    auf, ab = np.exp(-1 / (.022 * sr)), np.exp(-1 / (.11 * sr)); d = np.zeros(n); y = 1.0
    for i in range(0, n, 48):
        z = da[i]; f = (auf if z > y else ab) ** 48; y = z + (y - z) * f; d[i:i + 48] = y
    return trocken, raum, signal.filtfilt([.004], [1, -.996], d)
