"""Stellt die Herztasse aus Bild 1 frei (für den Hook: die Tasse fällt ins Wasser).
Erzeugt assets/mug1.png (Tasse mit Alpha, Ausschnitt) und assets/plate1.jpg (Bild 1 ohne Tasse und ohne Spiegelbild).
Aufruf: python3 freistellen.py  (im Ordner dieses Videos). Gibt die Lage des Ausschnitts im Bild aus."""
import json
import os

import numpy as np
from PIL import Image
from scipy import ndimage as nd

HERE = os.path.dirname(os.path.abspath(__file__))
img = Image.open(os.path.join(HERE, 'assets', '1.jpg')).convert('RGB')
a = np.asarray(img).astype(np.float64)
H, W = a.shape[:2]

# 1. Tasse: weiße Teile sind kaum gesättigt (Rot minus Grün klein), der Hintergrund ist rosa
m = (a[..., 0] - a[..., 1]) < 24
m[:370] = False; m[995:] = False
lab, n = nd.label(m)
big = np.argmax(nd.sum(m, lab, range(1, n + 1))) + 1
m = lab == big
# Löcher füllen: das Druckfeld ja, das Loch im Herzhenkel nicht
holes = nd.binary_fill_holes(m) & ~m
hl, hn = nd.label(holes)
for i, (sy, sx) in enumerate(nd.find_objects(hl), 1):
    if (sx.start + sx.stop) / 2 > 330:
        m |= hl == i
m = nd.binary_opening(m, iterations=1)
alpha = nd.gaussian_filter(nd.binary_dilation(m, iterations=1).astype(np.float64), 1.1)

ys, xs = np.where(alpha > .02)
x0, x1, y0, y1 = xs.min() - 4, xs.max() + 5, ys.min() - 4, ys.max() + 5
rgba = np.dstack([a, alpha * 255])[y0:y1, x0:x1].clip(0, 255).astype(np.uint8)
Image.fromarray(rgba, 'RGBA').save(os.path.join(HERE, 'assets', 'mug1.png'), optimize=True)

# 2. Leeres Bild: Tasse und ihr Spiegelbild im Wasser ausfüllen (Push-Pull über eine Bildpyramide)
def pushpull(img, known):
    h, w = known.shape
    if min(h, w) <= 2:
        k = known.sum()
        mean = (img * known[..., None]).sum((0, 1)) / max(k, 1e-6)
        return np.broadcast_to(mean, img.shape).copy()
    ph, pw = h % 2, w % 2
    im2 = np.pad(img, ((0, ph), (0, pw), (0, 0)), mode='edge'); k2 = np.pad(known, ((0, ph), (0, pw)), mode='edge')
    def pool(x):
        return (x[0::2, 0::2] + x[1::2, 0::2] + x[0::2, 1::2] + x[1::2, 1::2]) / 4
    kd = pool(k2); idd = pool(im2 * k2[..., None]) / np.maximum(kd, 1e-6)[..., None]
    coarse = pushpull(idd, np.minimum(kd * 2, 1))
    up = np.stack([nd.zoom(coarse[..., c], 2, order=1)[:h + ph, :w + pw] for c in range(3)], -1)[:h, :w]
    return img * known[..., None] + up * (1 - known[..., None])

hole = nd.binary_dilation(m, iterations=24)
refl = np.zeros_like(m)
refl[1100:, 50:810] = True                       # Spiegelbild unter dem Wasserspiegel
gone = hole | refl
known = nd.gaussian_filter((~gone).astype(np.float64), 3) * (~gone)
p = pushpull(a, known)
sm = np.stack([nd.gaussian_filter(p[..., c], (10, 26)) for c in range(3)], -1)   # glätten, waagrecht stärker (Wellen)
wgt = nd.gaussian_filter(gone.astype(np.float64), 8)[..., None]
p = a * (1 - wgt) + sm * wgt
rnd = np.random.default_rng(3).normal(0, 1.6, a.shape)
p = p + rnd * wgt
Image.fromarray(p.clip(0, 255).astype(np.uint8)).save(os.path.join(HERE, 'assets', 'plate1.jpg'), quality=92)
print(json.dumps({'x': int(x0), 'y': int(y0), 'w': int(x1 - x0), 'h': int(y1 - y0)}))
