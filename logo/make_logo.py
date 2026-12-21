"""Herzbloom logo export: wordmark (Fraunces, outlined to paths) + heart-bloom mark, as SVG."""
import math, json, sys
import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.recordingPen import RecordingPen

VAR = {'opsz': 144, 'wght': 600, 'SOFT': 0, 'WONK': 1}
SIZE = 150.0  # px, same as the video end card


def load(path):
    blob = hb.Blob.from_file_path(path)
    face = hb.Face(blob)
    font = hb.Font(face)
    font.set_variations(VAR)
    return font, face.upem


ROMAN = load('logo/fraunces-latin-full-normal.ttf')
ITAL = load('logo/fraunces-latin-full-italic.ttf')


def shape(fontpair, text):
    font, upem = fontpair
    buf = hb.Buffer(); buf.add_str(text); buf.guess_segment_properties()
    hb.shape(font, buf, {'kern': True, 'liga': True})
    return buf.glyph_infos, buf.glyph_positions, upem


def run_path(fontpair, text, x0, y0):
    """returns (svg path d, advance px, bounds) for text with baseline at (x0,y0), y down"""
    font, upem = fontpair
    infos, poss, _ = shape(fontpair, text)
    s = SIZE / upem
    rec = RecordingPen()
    x = 0
    for inf, pos in zip(infos, poss):
        tp = TransformPen(rec, (s, 0, 0, -s, x0 + (x + pos.x_offset) * s, y0 - pos.y_offset * s))
        font.draw_glyph_with_pen(inf.codepoint, tp)
        x += pos.x_advance
    sp = SVGPathPen(None, ntos=lambda v: f'{v:.2f}'.rstrip('0').rstrip('.'))
    rec.replay(sp)
    bp = BoundsPen(None); rec.replay(bp)
    return sp.getCommands(), x * s, bp.bounds


# ---- heart (same parametric heart as the video), smoothed with Catmull-Rom -> cubic
def heart_pts(n=180):
    pts = []
    for i in range(n):
        a = i / n * 2 * math.pi
        x = math.sin(a) ** 3
        y = -(13 * math.cos(a) - 5 * math.cos(2 * a) - 2 * math.cos(3 * a) - math.cos(4 * a)) / 16 - 0.158
        pts.append((x, y))
    return pts


HP = heart_pts()


def heart_d(cx, cy, s, rot):
    cs, sn = math.cos(rot), math.sin(rot)
    p = [(cx + (x * cs - y * sn) * s, cy + (x * sn + y * cs) * s) for x, y in HP]
    n = len(p)
    f = lambda v: f'{v:.2f}'
    d = [f'M{f(p[0][0])} {f(p[0][1])}']
    for i in range(n):
        p0, p1, p2, p3 = p[i - 1], p[i], p[(i + 1) % n], p[(i + 2) % n]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d.append(f'C{f(c1[0])} {f(c1[1])} {f(c2[0])} {f(c2[1])} {f(p2[0])} {f(p2[1])}')
    return ''.join(d) + 'Z'


def bloom(cx, cy, k, colA, colB, colC):
    """5 heart petals, tips to the centre, mirror-symmetric colouring; k = scale (1 = video size)"""
    out = []
    cols = [colA, colB, colA, colA, colB]
    for i in range(5):
        a = -math.pi / 2 + i * 2 * math.pi / 5
        px, py = cx + math.cos(a) * 33.5 * k, cy + math.sin(a) * 33.5 * k
        out.append(f'<path fill="{cols[i]}" d="{heart_d(px, py, 25 * k, a - math.pi / 2 + math.pi)}"/>')
    out.append(f'<circle cx="{cx:.2f}" cy="{cy:.2f}" r="{8 * k:.2f}" fill="{colC}"/>')
    return out, 60 * k  # approx radius


THEMES = {
    'hell': dict(herz='#FFF4EC', bloom='#F7C6CF', A='#F08DA2', B='#F7C6CF', C='#E2BE7A'),
    'dunkel': dict(herz='#4A0F1F', bloom='#C2425D', A='#D9607A', B='#F2A7B6', C='#C9A25A'),
}


def svg(w, h, body, bg=None):
    b = f'<rect width="{w:.1f}" height="{h:.1f}" fill="{bg}"/>' if bg else ''
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.1f} {h:.1f}" width="{w:.0f}" height="{h:.0f}">'
            + b + ''.join(body) + '</svg>\n')


def wordmark(x0, base, th):
    d1, adv1, b1 = run_path(ROMAN, 'Herz', x0, base)
    d2, adv2, b2 = run_path(ITAL, 'bloom', x0 + adv1 + 2, base)
    bounds = (min(b1[0], b2[0]), min(b1[1], b2[1]), max(b1[2], b2[2]), max(b1[3], b2[3]))
    return [f'<path fill="{th["herz"]}" d="{d1}"/>', f'<path fill="{th["bloom"]}" d="{d2}"/>'], bounds


def stacked(th, icon_k=1.15):
    # measure first
    _, b = wordmark(0, 0, th)
    ww = b[2] - b[0]
    pad = 40
    gap = 34
    icon_r = 60 * icon_k
    top = pad
    icon_cy = top + icon_r
    base = icon_cy + icon_r + gap - b[1]  # b[1] is negative (cap top above baseline)
    W = ww + 2 * pad
    x0 = pad - b[0]
    body, _ = wordmark(x0, base, th)
    ic, _ = bloom(W / 2, icon_cy, icon_k, th['A'], th['B'], th['C'])
    H = base + b[3] + pad
    return svg(W, H, ic + body)


def horizontal(th, icon_k=1.25):
    _, b = wordmark(0, 0, th)
    ww = b[2] - b[0]
    pad = 40; gap = 30
    icon_r = 60 * icon_k
    cap = -b[1]
    H = max(2 * icon_r, cap + b[3]) + 2 * pad
    base = pad + (H - 2 * pad - (cap + b[3])) / 2 + cap
    icon_cy = base - cap * 0.47
    icon_cx = pad + icon_r
    x0 = icon_cx + icon_r + gap - b[0]
    body, _ = wordmark(x0, base, th)
    ic, _ = bloom(icon_cx, icon_cy, icon_k, th['A'], th['B'], th['C'])
    W = x0 + b[2] + pad
    # recentre vertically if the icon overflows
    top_icon = icon_cy - icon_r
    shift = max(0, pad - top_icon)
    return svg(W, H + shift, [f'<g transform="translate(0 {shift:.2f})">'] + ic + body + ['</g>'])


def icon(th, k=4.0):
    r = 60 * k; pad = 0.12 * r
    W = 2 * (r + pad)
    ic, _ = bloom(W / 2, W / 2 + 2 * k, k, th['A'], th['B'], th['C'])
    return svg(W, W, ic)


def profile():
    S = 1080
    th = THEMES['hell']
    defs = ('<defs><radialGradient id="g" cx="50%" cy="44%" r="62%">'
            '<stop offset="0" stop-color="#9C3A52"/><stop offset=".55" stop-color="#5E1427"/><stop offset="1" stop-color="#2E0711"/>'
            '</radialGradient></defs>')
    ic, _ = bloom(S / 2, S / 2 + 10, 5.2, th['A'], th['B'], th['C'])
    ring = f'<circle cx="{S/2}" cy="{S/2}" r="{S*0.455:.1f}" fill="none" stroke="#E2BE7A" stroke-opacity=".55" stroke-width="5"/>'
    return svg(S, S, [defs, f'<rect width="{S}" height="{S}" fill="url(#g)"/>', ring] + ic)


out = {}
for name, th in THEMES.items():
    out[f'Herzbloom_Logo_{name}.svg'] = stacked(th)
    out[f'Herzbloom_Logo_quer_{name}.svg'] = horizontal(th)
    out[f'Herzbloom_Icon_{name}.svg'] = icon(th)
out['Herzbloom_Profilbild.svg'] = profile()
import os
os.makedirs('logo/export', exist_ok=True)
for fn, s in out.items():
    open(f'logo/export/{fn}', 'w').write(s)
    print(fn, len(s))
