'use strict';
/* 24.12.2026 · Apple-Style: Herztasse → Zaubertasse. Herzbloom-Schema, 100 BPM (ein Schlag = 0,6 s), 16,5 s.
   Text der Inhaberin: „Manche Geschenke zeigen erst, was in ihnen steckt, wenn es warm wird. Herzbloom. Ab dem ersten Januar.“
   Hook-Art: ungewöhnliches Experiment (die Tasse fällt ins Wasser, unten wird sie schwarz, dann schießt sie mit Rosen heraus).
   Bilder 941×1672: 1 Herztasse über dem Wasser · 2 sinkt unter Wasser · 3 schwarze Zaubertasse · 4 Zaubertasse mit Rosen springt heraus.
   Für den Hook ist die Tasse aus Bild 1 freigestellt (freistellen.py → assets/mug1.png, assets/plate1.jpg).
   Personalisierung (Pflicht bei Tassen): gezeichnete Zaubertasse, Namen und Datum erscheinen mit der Wärme. */

const G = S.ground, WL = G - 215;                       // Bodenlinie, Wasserlinie der Piktogramme
const IMP = .5, DIVE = [.72, .98];                       // Aufprall, Kamera taucht ein
const T_IN = 2.4, T_B2 = 3.6, T_B3 = 5.4, T_B4 = 8.4, T_STUDIO = 9.6, T_END = 12.6, T_OUT = 12.76;
const MB = { x: 78, y: 381, w: 693, h: 592 }, MC = [544, 677], YW = 1078;   // freigestellte Tasse, Mitte, Wasserspiegel in Bild 1

schema({
  in: T_IN, d: .32, out: T_OUT,
  shots: [                       // Kamera je Bild: siehe CAM unten
    { t: 0, img: 'plate', f0: [470, 660] },             // Hook: leeres Bild 1 + fallende Tasse, danach Bild 2 (in imgFX)
    { t: T_B2, img: 'b2', f0: [520, 790], punch: .1 },
    { t: T_B3, img: 'b3', f0: [430, 800], punch: .14 },
    { t: T_B4, img: 'b4', f0: [430, 820], punch: 0 },
    { t: T_STUDIO, img: 'b4', f0: [430, 820], punch: 0 },  // Studio mit gezeichneter Zaubertasse (in imgFX)
    { t: T_END, img: 'b4', f0: [424, 860], punch: 0 },
  ],
  caps: [
    [0.0, 'Diese *Tasse*'], [0.6, 'fällt ins Wasser.'], [1.2, 'Achte auf die *Farbe*.'],
    [2.4, 'Erst:'], [3.0, '*weiß*.'], [3.6, 'Sie sinkt …'], [4.2, '*tiefer* …'],
    [4.8, 'Und jetzt:'], [5.4, '*schwarz*.'], [6.0, 'Warum?'],
    [6.6, 'Manche *Geschenke*'], [7.2, 'zeigen erst,'], [7.8, 'was in ihnen *steckt*,'], [8.4, 'wenn es *warm* wird.'],
    [9.6, 'Mit *euren*'], [10.2, '*Namen*.'], [10.8, 'Und eurem'], [11.4, '*Datum*.'], [T_END, ''],
    [12.75, '*Herzbloom*.'], [13.35, 'Ab dem'], [13.95, '*ersten Januar*.'], [14.95, ''],
  ],
  // offenes Herz: öffnet sich bei „Farbe“, schließt sich bei „warm“ neben der springenden Tasse
  loop: { open: 1.2, at: [830, 330], size: 150, close: T_B4, to: [700, 1210], toSize: 66, pulses: [5.4, 6.0] },
});

/* ---------- Kamera: stückweise weiche Fahrten [t, fx, fy, zoom] ---------- */
function seg(t, K) {
  if (t <= K[0][0]) return K[0].slice(1);
  for (let i = 1; i < K.length; i++) if (t <= K[i][0]) {
    const a = K[i - 1], b = K[i], u = E.inOutSine(P(t, a[0], b[0]));
    return [lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u)];
  }
  return K[K.length - 1].slice(1);
}
// Bild 2 nach dem Eintauchen (gilt im Vollbild und im Rahmen)
function camB2(t) {
  const full = seg(t, [[DIVE[0], 540, 760, 1.4], [DIVE[1], 540, 840, 1.28], [T_IN, 540, 868, 1.33]]);
  const fr = seg(t, [[2.2, 530, 770, 1.04], [T_B2, 530, 792, 1.1]]);
  const k = layoutK(t); return full.map((v, i) => lerp(v, fr[i], k));
}
const CAM = [
  t => seg(t, [[0, 470, 660, 1.02], [IMP, 470, 900, 1.1], [DIVE[0], 470, 960, 1.16], [1, 470, 1010, 1.2]]),
  t => seg(t, [[T_B2, 520, 790, 1.3], [4.2, 520, 812, 1.36], [4.8, 525, 846, 1.42], [T_B3, 525, 880, 1.5]]),
  t => seg(t, [[T_B3, 430, 800, 1.1], [6.0, 432, 802, 1.13], [6.25, 440, 810, 1.24], [7.95, 440, 830, 1.34], [T_B4, 440, 834, 1.36]]),
  t => {   // Sprung: das Bild schießt von unten herein, federt nach
    const u = t - T_B4, up = u < .24 ? E.outCubic(u / .24) * 1.1 : 1.1 - .1 * E.inOutSine(P(u, .24, .5));
    return [430 + 14 * Math.sin(u * 2.4), lerp(560, 840, up), 1.16 + .05 * P(u, .5, 1.2)];
  },
  t => [430, 820, 1.1],
  t => { const v = seg(t, [[T_END, 424, 820, 1.1], [16.5, 424, 880, 1.2]]); v[0] += Math.sin(t * 1.9) * 7; return v; },
];
function applyCam(t) {
  const i = shotAt(t), v = CAM[i](t);
  Object.assign(SHOTS[i], { f0: [v[0], v[1]], f1: null, z0: v[2], z1: v[2] });
}

/* ---------- Hook: die Tasse fällt, Platsch, die Kamera taucht ein ---------- */
function fallDy(t) {
  if (t <= IMP) return -300 + 405 * Math.pow(t / IMP, 1.55);
  return 105 + 360 * (1 - Math.exp(-(t - IMP) * 6));
}
function fallRot(t) { return t <= IMP ? -.26 + .15 * (t / IMP) : -.11 + .07 * (1 - Math.exp(-(t - IMP) * 5)); }
function spriteAt(c, m, dy, rot, a = 1, flip = false, sy = 1) {
  const [x, y] = m.at(MC[0], MC[1] + dy);
  c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(rot); c.scale(m.sc, m.sc * sy * (flip ? -1 : 1));
  c.imageSmoothingQuality = 'high';
  c.drawImage(A.mug, MB.x - MC[0], MB.y - MC[1], MB.w, MB.h); c.restore();
}
function hookMug(c, t, m, R) {
  const dy = fallDy(t), rot = fallRot(t), wy = m.at(0, YW)[1];
  // Spiegelbild (nur vor dem Aufprall), unter dem Wasserspiegel
  if (t < IMP + .05) {
    c.save(); c.beginPath(); c.rect(R.x, wy, R.w, R.y + R.h - wy); c.clip();
    const [, my] = m.at(0, MC[1] + dy); const mirror = 2 * wy - my;
    const [x] = m.at(MC[0], 0);
    c.globalAlpha = .22 * (1 - P(t, IMP - .05, IMP + .05));
    c.translate(x, mirror); c.rotate(-rot); c.scale(m.sc, -m.sc * .92);
    c.drawImage(A.mug, MB.x - MC[0], MB.y - MC[1], MB.w, MB.h); c.restore();
  }
  // Tempo-Spur hinter der fallenden Tasse
  if (t < IMP) {
    const sp = .3 + t / IMP;
    for (const [k, a] of [[3, .05], [2, .08], [1, .13]]) spriteAt(c, m, dy - k * 46 * sp, rot - k * .015, a);
  }
  splash(c, m, t - IMP, false);
  // über Wasser scharf, unter Wasser blass und leicht gebrochen
  c.save(); c.beginPath(); c.rect(R.x, R.y, R.w, wy - R.y); c.clip(); spriteAt(c, m, dy, rot); c.restore();
  if (t > IMP - .02) {
    c.save(); c.beginPath(); c.rect(R.x, wy, R.w, R.y + R.h - wy); c.clip();
    c.translate(Math.sin(t * 30) * 5, 0); spriteAt(c, m, dy + 10, rot, .32, false, .96); c.restore();
  }
  splash(c, m, t - IMP, true);
  // Tempo-Striche über der Tasse
  if (t < IMP) {
    const [x, y] = m.at(MC[0], MB.y + dy), Rr = rng(7);
    c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
    for (let k = 0; k < 7; k++) {
      const xx = x + (Rr() - .5) * 560 * m.sc, l = (90 + Rr() * 140) * (1 - t / IMP * .3), yy = y - 40 - Rr() * 260 - ((t * 900 + k * 70) % 160);
      const g = c.createLinearGradient(xx, yy - l, xx, yy); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(255,255,255,.85)');
      c.strokeStyle = g; c.lineWidth = 5 + Rr() * 5; c.beginPath(); c.moveTo(xx, yy - l); c.lineTo(xx, yy); c.stroke();
    }
    c.restore();
  }
}
const DROPS = (() => { const R = rng(31), a = []; for (let i = 0; i < 46; i++) { const ang = -Math.PI * (.08 + R() * .84); a.push({ ang, v: 380 + R() * 900, s: 3 + R() * 10, ph: R() }); } return a; })();
const TIPS = (() => { const R = rng(13), a = []; for (let i = 0; i < 22; i++) a.push({ th: i / 22 * TAU + R() * .18, h: .55 + R() * .5, s: 5 + R() * 6, v: .8 + R() * .5 }); return a; })();
// Tropfenkrone im Bild (Bildpunkte), u = Zeit seit dem Aufprall; front = vordere Hälfte (vor der Tasse)
function splash(c, m, u, front, cx = 546, cy = YW) {
  if (u < 0 || u > 1.6) return;
  const sc = m.sc, [x, y] = m.at(cx, cy);
  const grow = E.outCubic(P(u, 0, .2)), fall = E.inCubic(P(u, .28, .8)), life = grow * (1 - fall);
  const rx = (175 + 150 * E.outCubic(P(u, 0, .6))) * sc, ry = rx * .21, lean = (30 + 150 * E.outCubic(u)) * sc, hw = 135 * sc * life;
  const side = th => (Math.sin(th) > 0) === front;
  c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; c.lineJoin = 'round';
  if (!front) for (let k = 0; k < 4; k++) {                               // Ringe auf dem Wasser
    const v = u - k * .12; if (v <= 0) continue;
    const r = (130 + 560 * E.outCubic(P(v, 0, 1.3))) * sc, a = .45 * (1 - P(v, .1, 1.3));
    c.strokeStyle = `rgba(255,255,255,${a})`; c.lineWidth = (5 - k) * sc + 1;
    c.beginPath(); c.ellipse(x, y, r, r * .2, 0, 0, TAU); c.stroke();
  }
  if (hw > 2) {                                                            // Wand der Krone mit welligem Rand
    const a0 = front ? 0 : Math.PI, n = 40, top = [], bot = [];
    for (let i = 0; i <= n; i++) {
      const th = a0 + i / n * Math.PI, wv = .78 + .22 * Math.sin(th * 9 + 1.3) * Math.sin(th * 4);
      bot.push([x + Math.cos(th) * rx, y + Math.sin(th) * ry]);
      top.push([x + Math.cos(th) * (rx + lean), y + Math.sin(th) * (ry + lean * .21) - hw * wv]);
    }
    const g = c.createLinearGradient(0, y - hw, 0, y + ry);
    g.addColorStop(0, `rgba(255,255,255,${(front ? .24 : .15) * (1 - fall)})`); g.addColorStop(.55, `rgba(255,255,255,${(front ? .09 : .05) * (1 - fall)})`); g.addColorStop(1, `rgba(255,255,255,${(front ? .03 : .02) * (1 - fall)})`);
    c.fillStyle = g; c.beginPath(); bot.forEach(([px, py], i) => i ? c.lineTo(px, py) : c.moveTo(px, py));
    for (let i = n; i >= 0; i--) c.lineTo(...top[i]); c.closePath(); c.fill();
    c.strokeStyle = `rgba(255,255,255,${.62 * (1 - fall)})`; c.lineWidth = 2.6 * sc;
    c.beginPath(); top.forEach(([px, py], i) => i ? c.lineTo(px, py) : c.moveTo(px, py)); c.stroke();
  }
  for (const tp of TIPS) {                                                 // Spitzen, von denen Tropfen abreißen
    if (!side(tp.th)) continue;
    const ca = Math.cos(tp.th), sa = Math.sin(tp.th);
    const bx = x + ca * (rx + lean), by = y + sa * (ry + lean * .21) - hw * .85;
    const h = 95 * tp.h * sc * life;
    if (h > 2) {
      const tx = bx + ca * 34 * sc * tp.v, ty = by - h;
      c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath();
      c.moveTo(bx - tp.s * sc, by); c.quadraticCurveTo(bx + ca * 6 * sc, by - h * .55, tx, ty); c.quadraticCurveTo(bx + ca * 12 * sc, by - h * .45, bx + tp.s * sc, by); c.closePath(); c.fill();
      c.beginPath(); c.arc(tx, ty - 2 * sc, tp.s * sc * .75, 0, TAU); c.fill();
    }
    const v = u - .22;                                                       // abgerissener Tropfen
    if (v > 0) {
      const px = bx + ca * (220 * tp.v) * v * sc, py = by - 95 * tp.h * sc + (-520 * tp.v * v + 1500 * v * v) * sc;
      const a = .85 * (1 - P(v, .5, .9)); if (py < y + 40 * sc && a > 0) { c.fillStyle = `rgba(255,255,255,${a})`; c.beginPath(); c.arc(px, py, tp.s * sc * .7, 0, TAU); c.fill(); }
    }
  }
  if (front) {
    const jp = P(u, .24, .5), jf = P(u, .5, .85);                          // Säule in der Mitte
    if (jp > 0 && jf < 1) {
      const h = 210 * E.outCubic(jp) * (1 - E.inCubic(jf)) * sc, w = 26 * sc;
      const g = c.createLinearGradient(x, y, x, y - h); g.addColorStop(0, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(255,255,255,.6)');
      c.fillStyle = g; c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x - w * .3, y - h * .5, x - w * .35, y - h); c.lineTo(x + w * .35, y - h); c.quadraticCurveTo(x + w * .3, y - h * .5, x + w, y); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.arc(x, y - h - 16 * sc, 15 * sc, 0, TAU); c.fill();
    }
    for (const d of DROPS) {                                               // feine Spritzer
      const v = u - d.ph * .08; if (v <= 0) continue;
      const vx = Math.cos(d.ang) * d.v, vy = Math.sin(d.ang) * d.v;
      const px = x + vx * v * sc * .9, py = y + (vy * v + 1400 * v * v) * sc;
      if (py > y + 30 * sc) continue;
      const a = .8 * (1 - P(v, .6, 1.1));
      c.strokeStyle = `rgba(255,255,255,${a * .4})`; c.lineWidth = d.s * sc * .6;
      c.beginPath(); c.moveTo(px - vx * .02 * sc, py - (vy + 2800 * v) * .02 * sc); c.lineTo(px, py); c.stroke();
      c.fillStyle = `rgba(255,255,255,${a})`; c.beginPath(); c.arc(px, py, d.s * sc * .5, 0, TAU); c.fill();
    }
    glow(c, x, y - 30 * sc, 320 * sc, 'rgba(255,255,255,.7)', .7 * (1 - P(u, 0, .3)));
  }
  c.restore();
}

/* ---------- Unter Wasser: Blasen und Lichtstrahlen ---------- */
const BUB = (() => { const R = rng(17), a = []; for (let i = 0; i < 44; i++) a.push({ x: 60 + R() * 820, sp: 90 + R() * 260, s: 3 + R() * 16, ph: R() * 2000, w: R() * TAU, far: R() < .45 }); return a; })();
const BURST = (() => { const R = rng(23), a = []; for (let i = 0; i < 60; i++) a.push({ x: 360 + R() * 380, y: 420 + R() * 520, sp: 420 + R() * 700, s: 4 + R() * 22, w: R() * TAU }); return a; })();
function bubble(c, x, y, r, a) {
  if (r < .8 || a <= 0) return;
  c.save(); c.globalCompositeOperation = 'lighter';
  c.strokeStyle = `rgba(255,255,255,${.55 * a})`; c.lineWidth = Math.max(1.2, r * .16);
  c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
  c.fillStyle = `rgba(255,255,255,${.1 * a})`; c.fill();
  c.fillStyle = `rgba(255,255,255,${.8 * a})`; c.beginPath(); c.arc(x - r * .38, y - r * .38, r * .2, 0, TAU); c.fill();
  c.restore();
}
function underwater(c, t, m, R, a = 1, burstT = DIVE[0]) {
  if (a <= 0) return;
  // Lichtstrahlen von oben
  c.save(); c.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 6; k++) {
    const ang = Math.sin(t * .5 + k * 1.3) * .09 + (k - 2.5) * .07, [x0, y0] = m.at(200 + k * 110, -40);
    const len = 1500 * m.sc, w0 = 26 * m.sc, w1 = (120 + 40 * Math.sin(t + k)) * m.sc;
    const x1 = x0 + Math.sin(ang) * len, y1 = y0 + Math.cos(ang) * len;
    const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, `rgba(255,228,226,${.045 * a})`); g.addColorStop(1, 'rgba(255,228,226,0)');
    c.fillStyle = g;
    for (const f of [1, .62, .3]) { c.beginPath(); c.moveTo(x0 - w0 * f, y0); c.lineTo(x0 + w0 * f, y0); c.lineTo(x1 + w1 * f, y1); c.lineTo(x1 - w1 * f, y1); c.closePath(); c.fill(); }
  }
  c.restore();
  for (const b of BUB) {
    const iy = 1750 - ((t * b.sp + b.ph) % 1900), ix = b.x + Math.sin(t * 2 + b.w) * 14;
    const [x, y] = m.at(ix, iy); bubble(c, x, y, b.s * m.sc * (b.far ? .6 : 1), a * (b.far ? .5 : .9));
  }
  const u = t - burstT;                                     // Blasenwolke beim Eintauchen
  if (u > 0 && u < 1.6) for (const b of BURST) {
    const iy = b.y - b.sp * u - 200 * u * u, ix = b.x + Math.sin(u * 6 + b.w) * 22;
    const [x, y] = m.at(ix, iy); bubble(c, x, y, b.s * m.sc * (1 + u * .4), a * (1 - P(u, .9, 1.6)));
  }
}

/* ---------- Bild 3: Glühen läuft über die schwarze Tasse, Funken ---------- */
const SPARK = (() => { const R = rng(41), a = []; for (let i = 0; i < 46; i++) a.push({ th: R() * TAU, r: .75 + R() * .5, w: .8 + R() * 1.6, y: R(), s: 2 + R() * 5, ph: R() * TAU }); return a; })();
function goldFront(c, t, m) {
  const k = P(t, 6.6, 7.95), yF = lerp(1104, 700, E.inOutSine(k)), a = .3 + .7 * k;
  const pts = [[192, 498], [668, 498], [664, 1092], [600, 1108], [428, 1116], [256, 1108], [200, 1092]].map(p => m.at(...p));
  c.save(); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.clip();
  c.globalCompositeOperation = 'lighter';
  const [, y] = m.at(0, yF), h = 70 * m.sc;
  const g = c.createLinearGradient(0, y - h * 2.2, 0, y + h * 2);
  g.addColorStop(0, 'rgba(255,160,60,0)'); g.addColorStop(.5, `rgba(255,190,90,${.7 * a})`); g.addColorStop(.56, `rgba(255,236,190,${.9 * a})`);
  g.addColorStop(.7, `rgba(255,140,60,${.3 * a})`); g.addColorStop(1, 'rgba(255,120,60,0)');
  c.fillStyle = g; c.fillRect(pts[0][0] - 50, y - h * 2.2, pts[1][0] - pts[0][0] + 100, h * 4.2);
  c.restore();
  // Funken umkreisen die Tasse und steigen auf
  c.save(); c.globalCompositeOperation = 'lighter';
  const [cx, cy] = m.at(430, 820), n = Math.round(14 + 32 * k);
  for (let i = 0; i < n; i++) {
    const s = SPARK[i], th = s.th + t * s.w, yy = ((s.y + t * .12 * s.w) % 1);
    const x = cx + Math.cos(th) * 330 * s.r * m.sc, y2 = cy + (300 - yy * 760) * m.sc + Math.sin(th) * 60 * m.sc;
    const al = (.35 + .65 * k) * (.6 + .4 * Math.sin(t * 9 + s.ph)) * (Math.sin(th) > -.2 ? 1 : .45);
    const gg = c.createRadialGradient(x, y2, 0, x, y2, s.s * 4 * m.sc);
    gg.addColorStop(0, `rgba(255,226,160,${al})`); gg.addColorStop(.35, `rgba(255,170,80,${al * .5})`); gg.addColorStop(1, 'rgba(255,120,40,0)');
    c.fillStyle = gg; c.fillRect(x - s.s * 4 * m.sc, y2 - s.s * 4 * m.sc, s.s * 8 * m.sc, s.s * 8 * m.sc);
  }
  c.restore();
  glow(c, ...m.at(430, 1110), 520 * m.sc, 'rgba(255,170,80,.6)', .3 + .5 * k);
}

/* ---------- Bild 4: Sprung aus dem Wasser, Tropfen, kurzer Freeze ---------- */
const BURST4 = (() => { const R = rng(61), a = []; for (let i = 0; i < 44; i++) { const ang = -Math.PI / 2 + (R() - .5) * 2.6; a.push({ ang, v: 300 + R() * 900, s: 3 + R() * 11, d: R() * .3 }); } return a; })();
function warp(u) { return u < .2 ? u : u < .55 ? .2 + (u - .2) * .07 : .2245 + (u - .55); }   // Zeitlupe 8,6–8,95 s
function launch(c, t, m, R) {
  const u = t - T_B4, tw = warp(u);
  const ang = (E.inOutSine(P(u, .2, 1.2)) - .5) * .07;                 // Kamera kreist um die Tasse
  const v = CAM[3](t);
  c.save(); c.translate(R.x + R.w / 2, R.y + R.h / 2); c.rotate(ang); c.translate(-(R.x + R.w / 2), -(R.y + R.h / 2));
  const mm = drawCover(c, A.b4, R, v[0] - ang * 900, v[1], v[2] * 1.09);
  c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
  const [x0, y0] = mm.at(424, 1020);
  for (const d of BURST4) {
    const w = tw - d.d * .1; if (w <= 0) continue;
    const vx = Math.cos(d.ang) * d.v, vy = Math.sin(d.ang) * d.v;
    const px = x0 + vx * w * mm.sc - ang * 600 * (d.s / 14), py = y0 + (vy * w + 1100 * w * w) * mm.sc;
    const a = .9 * (1 - P(w, .55, 1.0));
    const st = u > .2 && u < .55 ? .3 : 1;
    c.strokeStyle = `rgba(255,255,255,${a * .18})`; c.lineWidth = d.s * mm.sc * .6;
    c.beginPath(); c.moveTo(px - vx * .014 * st * mm.sc, py - (vy + 2200 * w) * .014 * st * mm.sc); c.lineTo(px, py); c.stroke();
    c.fillStyle = `rgba(255,255,255,${a * .25})`; c.beginPath(); c.arc(px, py, d.s * mm.sc * .9, 0, TAU); c.fill();
    c.fillStyle = `rgba(255,255,255,${a})`; c.beginPath(); c.arc(px, py, d.s * mm.sc * .5, 0, TAU); c.fill();
  }
  glow(c, x0, y0 - 120 * mm.sc, 520 * mm.sc, 'rgba(255,240,230,.8)', .9 * (1 - P(u, 0, .4)));
  c.restore();
  if (u > .2 && u < .6) {                                              // Freeze: feiner Glanz über der Tasse
    const p = P(u, .2, .6), [sx, sy] = m.at(560, 640);
    sparkle(c, sx, sy, 54 * E.outBack(P(u, .2, .35), 2), u * 3, 1 - p);
  }
}

/* ---------- Personalisierung: gezeichnete Zaubertasse, Namen erscheinen mit der Wärme ---------- */
const N1 = 'Mia + Ben', N2 = '12.05.2023', TY1 = [10.0, 10.45], TY2 = [11.0, 11.5];
function mugText(t) {
  const blink = Math.floor(t * 3.2) % 2 === 0;
  let l1 = 'Name + Name', l2 = 'Datum'; const o = { ph1: true, ph2: true };
  if (t >= 9.85 && t < TY1[0]) o.s1 = true;
  if (t >= TY1[0]) { l1 = N1.slice(0, Math.ceil(P(t, TY1[0], TY1[1]) * N1.length)); o.ph1 = false; o.c1 = t < TY1[1] + .05 || (t < 10.85 && blink); }
  if (t >= 10.85 && t < TY2[0]) { o.s2 = true; o.c1 = false; }
  if (t >= TY2[0]) { l2 = N2.slice(0, Math.ceil(P(t, TY2[0], TY2[1]) * N2.length)); o.ph2 = false; o.c2 = t < TY2[1] + .05 || (t < 12.0 && blink); }
  return { l1, l2, o };
}
const ZW = 1130, ZH = 800; let ZTEX = null, ZTEXC = null;
function paintTex(t) {
  if (!ZTEX) { ZTEX = mk(ZW, ZH); ZTEXC = ZTEX.getContext('2d'); }
  const c = ZTEXC, { l1, l2, o } = mugText(t);
  const g = c.createLinearGradient(0, 0, 0, ZH); g.addColorStop(0, '#F3ECE2'); g.addColorStop(1, '#E9DFD2');
  c.fillStyle = g; c.fillRect(0, 0, ZW, ZH);
  const bh = 380, bw = bh * A.bouquet.width / A.bouquet.height;
  c.imageSmoothingQuality = 'high'; c.drawImage(A.bouquet, ZW / 2 - bw / 2, 48, bw, bh);
  c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  const line = (s, y, font, col, ph, sel, caret, ls) => {
    c.font = font; c.letterSpacing = ls; const w = c.measureText(s).width;
    if (sel) { c.fillStyle = 'rgba(196,30,69,.18)'; c.fillRect(ZW / 2 - w / 2 - 10, y - 78, w + 20, 96); }
    c.fillStyle = ph ? 'rgba(122,31,53,.32)' : col; c.fillText(s, ZW / 2, y);
    if (caret) { c.fillStyle = S.red; c.fillRect(ZW / 2 + w / 2 + 8, y - 74, 7, 88); }
  };
  line(l1, 572, 'italic 650 104px Fraunces', '#7A1F35', o.ph1, o.s1, o.c1, '0px');
  line(l2, 690, '800 62px Manrope', '#7A1F35', o.ph2, o.s2, o.c2, '6px');
  c.letterSpacing = '0px';
}
// warm 0 … 1: kalt (schwarz) → warm (Druck sichtbar); die Wärme steigt von unten auf
function magicMug(c, t, cx, cy, s, warm) {
  const bw = 380 * s, bh = 430 * s, ry = 30 * s, x0 = cx - bw / 2, x1 = cx + bw / 2, top = cy - bh / 2, bot = cy + bh / 2;
  c.save(); c.globalAlpha *= .35;                                          // Schatten
  const sg = c.createRadialGradient(cx, bot + 14 * s, 0, cx, bot + 14 * s, bw * .7);
  sg.addColorStop(0, 'rgba(74,15,31,.8)'); sg.addColorStop(1, 'rgba(74,15,31,0)');
  c.fillStyle = sg; c.save(); c.translate(cx, bot + 14 * s); c.scale(1, .16); c.beginPath(); c.arc(0, 0, bw * .7, 0, TAU); c.restore(); c.fill(); c.restore();
  // Henkel (schwarz, wie bei der Zaubertasse)
  c.save(); c.lineCap = 'round'; c.strokeStyle = '#141012'; c.lineWidth = 40 * s;
  c.beginPath(); c.moveTo(x1 - 6 * s, top + bh * .2); c.bezierCurveTo(x1 + bw * .42, top + bh * .14, x1 + bw * .44, top + bh * .78, x1 - 6 * s, top + bh * .74); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 7 * s;
  c.beginPath(); c.moveTo(x1 + 8 * s, top + bh * .22); c.bezierCurveTo(x1 + bw * .33, top + bh * .2, x1 + bw * .36, top + bh * .6, x1 + bw * .25, top + bh * .68); c.stroke();
  c.restore();
  // Körper
  const body = () => { c.beginPath(); c.moveTo(x0, top); c.lineTo(x0, bot); c.ellipse(cx, bot, bw / 2, ry, 0, Math.PI, 0, true); c.lineTo(x1, top); c.ellipse(cx, top, bw / 2, ry, 0, 0, Math.PI, false); c.closePath(); };
  c.save(); body(); c.clip();
  paintTex(t);
  const N = 96;
  for (let i = 0; i < N; i++) {                                           // Druck auf den Zylinder gewickelt
    const a0 = -Math.PI / 2 + i / N * Math.PI, a1 = a0 + Math.PI / N;
    const sx0 = cx + Math.sin(a0) * bw / 2, sx1 = cx + Math.sin(a1) * bw / 2;
    c.drawImage(ZTEX, i / N * ZW, 0, ZW / N + .5, ZH, sx0, top - ry * .2, sx1 - sx0 + .7, bh + ry * 1.2);
  }
  // kalt: schwarz von oben bis zur Wärmefront
  const yF = lerp(bot + ry + 30 * s, top - ry - 40 * s, warm);
  if (warm < 1) {
    const cg = c.createLinearGradient(0, yF - 34 * s, 0, yF + 20 * s); cg.addColorStop(0, '#151013'); cg.addColorStop(1, 'rgba(21,16,19,0)');
    c.fillStyle = '#151013'; c.fillRect(x0 - 2, top - ry - 2, bw + 4, Math.max(0, yF - 34 * s - (top - ry - 2)));
    c.fillStyle = cg; c.fillRect(x0 - 2, yF - 34 * s, bw + 4, 54 * s);
  }
  if (warm > 0 && warm < 1) {                                             // goldene Wärmefront
    c.save(); c.globalCompositeOperation = 'lighter';
    const gg = c.createLinearGradient(0, yF - 50 * s, 0, yF + 40 * s);
    gg.addColorStop(0, 'rgba(255,170,70,0)'); gg.addColorStop(.5, 'rgba(255,214,140,.85)'); gg.addColorStop(1, 'rgba(255,150,60,0)');
    c.fillStyle = gg; c.fillRect(x0, yF - 50 * s, bw, 90 * s); c.restore();
  }
  // Rundung: Schatten an den Seiten, Glanzstreifen
  const sh = c.createLinearGradient(x0, 0, x1, 0);
  sh.addColorStop(0, 'rgba(40,8,18,.34)'); sh.addColorStop(.16, 'rgba(40,8,18,.08)'); sh.addColorStop(.27, 'rgba(255,255,255,.26)');
  sh.addColorStop(.33, 'rgba(255,255,255,.02)'); sh.addColorStop(.7, 'rgba(40,8,18,.04)'); sh.addColorStop(1, 'rgba(40,8,18,.38)');
  c.fillStyle = sh; c.fillRect(x0, top - ry, bw, bh + ry * 2);
  c.restore();
  // Rand oben: innen weiß
  c.save();
  c.beginPath(); c.ellipse(cx, top, bw / 2, ry, 0, 0, TAU); c.fillStyle = warm > .98 ? '#EDE3D7' : '#1B1417'; c.fill();
  c.beginPath(); c.ellipse(cx, top + 3 * s, bw / 2 - 12 * s, ry - 6 * s, 0, 0, TAU);
  const ig = c.createLinearGradient(0, top - ry, 0, top + ry); ig.addColorStop(0, '#D9D3D4'); ig.addColorStop(1, '#FFFFFF'); c.fillStyle = ig; c.fill();
  c.restore();
}
const STB = (() => { const R = rng(24), a = []; for (let i = 0; i < 18; i++) a.push({ x: R(), y: R(), r: 14 + R() * 46, ph: R() * TAU, gold: R() < .6 }); return a; })();
function studio(c, t, R) {
  const g = c.createRadialGradient(R.x + R.w / 2, R.y + R.h * .42, 30, R.x + R.w / 2, R.y + R.h * .5, R.w * .8);
  g.addColorStop(0, '#FCE9E8'); g.addColorStop(.55, '#EFC4CB'); g.addColorStop(1, '#D99AA8');
  c.fillStyle = g; c.fillRect(R.x, R.y, R.w, R.h);
  c.save(); c.globalCompositeOperation = 'lighter';
  for (const b of STB) {
    const x = R.x + b.x * R.w + Math.sin(t * .8 + b.ph) * 14, y = R.y + b.y * R.h - (t - T_STUDIO) * 20, a = .1 + .07 * Math.sin(t * 2.4 + b.ph);
    const gg = c.createRadialGradient(x, y, 0, x, y, b.r);
    gg.addColorStop(0, b.gold ? `rgba(255,214,150,${a * 2})` : `rgba(255,170,190,${a * 2})`); gg.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = gg; c.fillRect(x - b.r, y - b.r, b.r * 2, b.r * 2);
  }
  c.restore();
  const pin = E.outBack(P(t, T_STUDIO, T_STUDIO + .4), 1.5), warm = E.inOutSine(P(t, 9.62, 9.98));
  const cx = 520 + 6 * Math.sin((t - T_STUDIO) * 1.6), cy = R.y + R.h * .52 + (1 - pin) * 40, s = 1.2 * lerp(.86, 1, pin);
  glow(c, cx, cy, 460, 'rgba(255,255,255,.5)', .7);
  if (warm > 0 && warm < 1) glow(c, cx, cy + 200 - 420 * warm, 380, 'rgba(255,190,110,.6)', .7);
  magicMug(c, t, cx, cy, s, warm);
  for (const [t0, yy] of [[TY1[1], .14], [TY2[1], .3]]) {               // Funkeln, wenn eine Zeile fertig ist
    const p = P(t, t0, t0 + .55); if (p <= 0 || p >= 1) continue;
    const Rr = rng(Math.round(t0 * 100)), ty = cy + yy * 430 * s;
    for (let k = 0; k < 9; k++) { const a = Rr() * TAU, d = (60 + Rr() * 160) * E.outCubic(p); sparkle(c, cx + Math.cos(a) * d * 1.3, ty + Math.sin(a) * d * .5, (9 + Rr() * 15) * (1 - p), Rr() * 3, 1 - p); }
  }
}
// Eingabekarte unter dem Untertitel
function field(c, x, y, w, h, label, value, ph, active, caret, sel, done) {
  txt(c, label, x + 4, y - 14, '800 24px Manrope', S.grey, 'left', 6);
  rr(c, x, y, w, h, 18); c.fillStyle = '#FFFFFF'; c.fill();
  rr(c, x, y, w, h, 18); c.strokeStyle = active ? S.red : '#DCCBCF'; c.lineWidth = active ? 5 : 3; c.stroke();
  c.save(); c.font = '800 46px Manrope'; c.letterSpacing = '0px'; c.textBaseline = 'middle';
  const s = value || ph, tw = c.measureText(s).width;
  if (sel) { c.fillStyle = 'rgba(196,30,69,.18)'; c.fillRect(x + 24, y + h / 2 - 28, tw + 8, 56); }
  c.fillStyle = value ? S.ink : '#BCA9AE'; c.fillText(s, x + 28, y + h / 2 + 2);
  if (caret) { c.fillStyle = S.red; c.fillRect(x + 30 + (value ? tw : 0), y + h / 2 - 26, 5, 52); }
  c.restore();
  if (done > 0) {
    c.save(); c.translate(x + w - 44, y + h / 2); const s2 = E.outBack(done, 3); c.scale(s2, s2);
    c.beginPath(); c.arc(0, 0, 22, 0, TAU); c.fillStyle = S.red; c.fill();
    c.beginPath(); c.moveTo(-10, 1); c.lineTo(-3, 8); c.lineTo(11, -7); c.strokeStyle = '#fff'; c.lineWidth = 5; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); c.restore();
  }
}
function card(c, t) {
  const pin = E.outBack(P(t, T_STUDIO, T_STUDIO + .32), 1.8), pout = E.inCubic(P(t, 12.42, 12.66));
  if (pin <= 0 || pout >= 1) return;
  const x = 140, y = 1134, w = 740, h = 336, blink = Math.floor(t * 3.2) % 2 === 0, mt = mugText(t);
  c.save(); c.globalAlpha *= 1 - pout; c.translate(540, y + h / 2); c.scale(pin, pin); c.translate(-540, -(y + h / 2) + pout * 60);
  c.shadowColor = 'rgba(74,15,31,.22)'; c.shadowBlur = 40; c.shadowOffsetY = 14;
  rr(c, x, y, w, h, 34); c.fillStyle = '#FFFFFF'; c.fill(); c.shadowColor = 'transparent';
  rr(c, x, y, w, h, 34); c.strokeStyle = S.ink; c.lineWidth = 6; c.stroke();
  heartPath(c, x + 52, y + 50, 14); c.fillStyle = S.red; c.fill();
  txt(c, 'DEINE ZAUBERTASSE', x + 80, y + 60, '800 26px Manrope', S.ink, 'left', 6);
  const a1 = t < 10.85, a2 = !a1;
  field(c, x + 34, y + 112, w - 68, 80, 'NAMEN', mt.o.ph1 ? '' : mt.l1, 'Name + Name', a1, a1 && (t >= TY1[0] ? (t < TY1[1] + .05 || blink) : blink), !!mt.o.s1, P(t, TY1[1], TY1[1] + .22));
  field(c, x + 34, y + 236, w - 68, 80, 'DATUM', mt.o.ph2 ? '' : mt.l2, 'TT.MM.JJJJ', a2, a2 && t < 12.0 && (t < TY2[1] + .05 || blink), !!mt.o.s2, P(t, TY2[1], TY2[1] + .22));
  c.restore();
}

/* ---------- Schluss: Lichtstaub; am Ende reißt die Kamera nach oben (Schleife zum fallenden Anfang) ---------- */
const DUST5 = (() => { const R = rng(71), a = []; for (let i = 0; i < 26; i++) a.push({ x: R(), y: R(), s: 2 + R() * 5, sp: 20 + R() * 50, ph: R() * TAU }); return a; })();
let WHIP = null;
function whip(c, R, u) {
  if (u <= 0) return;
  if (!WHIP) WHIP = mk(W, H);
  const wc = WHIP.getContext('2d'); wc.clearRect(0, 0, W, H); wc.drawImage(c.canvas, 0, 0);
  const oy = -1600 * E.inCubic(u), L = 80 + 420 * u;
  c.save(); c.beginPath(); c.rect(R.x, R.y, R.w, R.h); c.clip();
  c.fillStyle = '#E8B7BF'; c.fillRect(R.x, R.y, R.w, R.h);
  c.filter = `blur(${(3 + 14 * u).toFixed(1)}px)`;
  for (let k = 0; k < 16; k++) { c.globalAlpha = 1 / (k + 1); c.drawImage(WHIP, 0, oy + L * k / 15); }
  c.filter = 'none';
  c.globalAlpha = 1; c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
  const Rr = rng(5);
  for (let k = 0; k < 14; k++) {
    const x = Rr() * W, y = H + 200 - ((Rr() * H + u * 2600) % (H + 400)), l = 200 + 500 * u;
    const g = c.createLinearGradient(x, y + l, x, y); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, `rgba(255,255,255,${.35 * u})`);
    c.strokeStyle = g; c.lineWidth = 3 + Rr() * 5; c.beginPath(); c.moveTo(x, y + l); c.lineTo(x, y); c.stroke();
  }
  c.restore();
}

/* ---------- Effekte im Bild (auf den Rahmen beschnitten) ---------- */
function imgFX(c, t, m, R, shot) {
  if (shot === 0) {
    if (t < DIVE[1]) hookMug(c, t, m, R);
    if (t >= DIVE[0]) {                                                 // die Kamera taucht ein: Wasseroberfläche läuft nach oben
      const p = E.inOutCubic(P(t, DIVE[0], DIVE[1])), ly = lerp(R.y + R.h + 80, R.y - 120, p);
      const wave = x => ly + Math.sin(x * .012 + t * 9) * 26 + Math.sin(x * .031 - t * 7) * 10;
      c.save();
      if (p < 1) { c.beginPath(); c.moveTo(R.x, R.y + R.h); for (let x = R.x; x <= R.x + R.w + 20; x += 20) c.lineTo(x, wave(x)); c.lineTo(R.x + R.w, R.y + R.h); c.closePath(); c.clip(); }
      const v = camB2(t), mb = drawCover(c, A.b2, R, v[0], v[1], v[2]);
      underwater(c, t, mb, R, 1);
      c.restore();
      if (p < 1) {                                                      // helle Kante der Oberfläche
        c.save(); c.globalCompositeOperation = 'lighter'; c.lineJoin = 'round';
        for (const [w, a] of [[26, .18], [8, .7]]) { c.beginPath(); for (let x = R.x; x <= R.x + R.w + 20; x += 20) x === R.x ? c.moveTo(x, wave(x)) : c.lineTo(x, wave(x)); c.strokeStyle = `rgba(255,240,240,${a})`; c.lineWidth = w; c.stroke(); }
        c.restore();
      }
    }
  }
  if (shot === 1) {
    underwater(c, t, m, R, 1 - .7 * P(t, 4.3, 5.3), 99);
    const d = .55 * E.inCubic(P(t, 4.2, T_B3));                        // es wird dunkler, je tiefer sie sinkt
    const g = c.createRadialGradient(R.x + R.w / 2, R.y + R.h * .45, R.w * .15, R.x + R.w / 2, R.y + R.h * .5, R.w * .8);
    g.addColorStop(0, `rgba(30,4,12,${d * .55})`); g.addColorStop(1, `rgba(30,4,12,${Math.min(.9, d * 1.3)})`);
    c.fillStyle = g; c.fillRect(R.x, R.y, R.w, R.h);
  }
  if (shot === 2) {
    goldFront(c, t, m);
    if (t > 7.95) { const q = P(t, 7.95, T_B4); c.fillStyle = `rgba(20,2,8,${.25 * q})`; c.fillRect(R.x, R.y, R.w, R.h); }   // Stille vor dem Sprung
  }
  if (shot === 3) launch(c, t, m, R);
  if (shot === 4) studio(c, t, R);
  if (shot === 5) {
    c.save(); c.globalCompositeOperation = 'lighter';
    for (const d of DUST5) { const x = R.x + d.x * R.w + Math.sin(t + d.ph) * 20, y = R.y + ((d.y * R.h - (t - T_END) * d.sp) % R.h + R.h) % R.h; glow(c, x, y, d.s * 6, 'rgba(255,236,220,.8)', .5 + .3 * Math.sin(t * 3 + d.ph)); }
    c.restore();
    whip(c, R, P(t, 15.95, DUR));
  }
}

/* ---------- Piktogramme ---------- */
const BG_Y = '#F4EAE2';
// Tasse mit rotem Herzhenkel: ink 0 = weiß mit Umriss, 1 = schwarz; warm 0…1 = von unten wieder hell, Rosen blühen
function mugP(c, h, ink, warm, roses, t) {
  const w = h * .74;
  c.save(); c.strokeStyle = S.red; c.lineWidth = h * .085; c.lineJoin = 'round';
  heartPath(c, -w / 2 - h * .13, -h * .52, h * .23, -Math.PI / 2); c.stroke(); c.restore();
  const body = () => rr(c, -w / 2, -h, w, h, [h * .05, h * .05, h * .12, h * .12]);
  body(); c.fillStyle = '#FFFFFF'; c.fill();
  if (ink > 0) { c.save(); body(); c.clip(); c.fillStyle = S.ink; c.globalAlpha *= ink; const wh = h * warm; c.fillRect(-w / 2, -h, w, h - wh); c.restore(); }
  body(); c.strokeStyle = S.ink; c.lineWidth = h * .055; c.stroke();
  if (roses > 0) {                                                        // Rosenstrauß blüht auf
    for (const [dx, dy, r, d] of [[0, -.56, .13, 0], [-.15, -.47, .11, .08], [.15, -.47, .11, .14], [-.07, -.36, .1, .2], [.08, -.35, .1, .25]]) {
      const p = E.outBack(P(roses, d, d + .55), 2.4); if (p <= 0) continue;
      const x = dx * h, y = dy * h, rr2 = r * h * p;
      c.fillStyle = (d * 100) % 2 ? '#E8768C' : S.red; c.beginPath(); c.arc(x, y, rr2, 0, TAU); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = h * .018; c.beginPath(); c.arc(x, y, rr2 * .5, .3 + t * .2, 4.6 + t * .2); c.stroke();
    }
    const p = E.outBack(P(roses, .3, .7), 2);
    if (p > 0) { c.fillStyle = S.ink; for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(sd * h * .16, -h * .25, h * .08 * p, h * .035 * p, sd * -.6, 0, TAU); c.fill(); } }
  }
}
function pictos(c, t) {
  // Wasserlinie (zeichnet sich von links nach rechts)
  const wp = E.outCubic(P(t, T_IN, T_IN + .5)), wq = E.inCubic(P(t, 9.3, 9.55));
  if (wp > 0 && wq < 1) { c.save(); c.globalAlpha *= 1 - wq; c.beginPath(); c.rect(0, 0, lerp(140, 900, wp), H); c.clip(); picWaves(c, 150, 880, WL, t, S.ink, 10); c.restore(); }
  // die Tasse: schwimmt, sinkt, wird schwarz, glüht, springt heraus
  const sink = E.inOutSine(P(t, T_B2, 4.7)), jump = P(t, T_B4, T_B4 + .5);
  const bob = t < T_B2 ? Math.sin(t * 4) * 5 : 0;
  let y = lerp(WL + 16, G, sink) + bob;
  if (jump > 0) y = lerp(G, WL + 10, E.outBack(jump, 1.7)) + Math.sin(t * 4) * 4 * P(t, T_B4 + .5, T_B4 + .8);
  const ink = t < T_B3 ? 0 : 1, sq = pulse(t, T_B3, .45) + .6 * pulse(t, T_B4, .45);
  const warm = E.inOutCubic(P(t, T_B4, T_B4 + .3)), roses = P(t, T_B4 + .12, T_B4 + .9);
  const tremble = t > 7.2 && t < 7.95 ? Math.sin(t * 55) * .03 * P(t, 7.2, 7.9) : 0;
  const rot = (t >= T_B2 && t < 4.7 ? Math.sin((t - T_B2) * 6) * .1 * (1 - sink) : 0) + tremble + (jump > 0 && jump < 1 ? Math.sin(jump * Math.PI) * -.12 : 0);
  picAt(c, t, T_IN + .1, 9.45, 510, y, c => {
    c.rotate(rot); c.scale(1 + .14 * sq, 1 - .08 * sq);
    mugP(c, 140, ink, warm, roses, t);
  });
  // Blasen steigen von der sinkenden Tasse auf und platzen an der Wasserlinie
  if (t > T_B2 && t < T_B4) for (let k = 0; k < 7; k++) {
    const u = ((t - T_B2) * .9 + k / 7) % 1, x = 510 + Math.sin(u * 9 + k) * 26 + (k - 3) * 9, yy = lerp(y - 125, WL + 40, u);
    if (yy > y - 125 || y - 125 < WL + 40) continue;
    c.save(); c.strokeStyle = S.ink; c.lineWidth = 5; c.globalAlpha *= (1 - P(u, .85, 1)) * (t < T_B3 ? 1 : .5);
    c.beginPath(); c.arc(x, yy, 7 + (k % 3) * 4, 0, TAU); c.stroke(); c.restore();
  }
  if (t > T_B3 && t < T_B3 + .9) picShake(c, 510, y - 70, 125, t);
  picAt(c, t, 6.0, 6.55, 670, 1350, c => picMark(c, 0, 0, 120, '?', S.red, t, 1));
  // Wärme: rote Funken um die Tasse (6,6–7,95), dann Stille
  if (t > 6.6 && t < 7.95) for (let k = 0; k < 6; k++) {
    const a = k / 6 * TAU + t * 1.6, p = .6 + .4 * Math.sin(t * 7 + k);
    star4(c, 510 + Math.cos(a) * 130, y - 70 + Math.sin(a) * 60, 12 * p * P(t, 6.6, 6.9), a); c.fillStyle = k % 2 ? S.red : S.ink; c.fill();
  }
  // Sprung: Tropfen fliegen
  if (t > T_B4 && t < T_B4 + .8) {
    const u = t - T_B4;
    for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + (k - 2.5) * .5, v = 380 + (k % 3) * 80; const dx = 510 + (k < 3 ? -1 : 1) * 60 + Math.cos(a) * v * u, dy = WL + 20 + Math.sin(a) * v * u * .6 + 900 * u * u; if (dy < WL + 30) picDrop(c, dx, dy, 20 * (1 - P(u, .45, .7)), S.ink); }
  }
  if (t > T_B4 + .2 && t < 9.45) for (let k = 0; k < 7; k++) {                 // Wärme strahlt
    const a = -Math.PI + (k + 1) / 8 * Math.PI, ph = ((t - T_B4) * 1.4 + k * .13) % 1, r0 = 95 + 40 * ph, r1 = r0 + 34;
    c.save(); c.globalAlpha *= Math.sin(ph * Math.PI) * (1 - P(t, 9.25, 9.45));
    inkLine(c, [[510 + Math.cos(a) * r0 * 1.25, y - 70 + Math.sin(a) * r0], [510 + Math.cos(a) * r1 * 1.25, y - 70 + Math.sin(a) * r1]], 8, k % 2 ? S.red : S.ink, 1); c.restore();
  }
  label(c, t, 3.0, 5.35, 'WEISS', 510);
  label(c, t, 5.4, 8.35, 'SCHWARZ', 510);
  label(c, t, T_B4, 9.4, 'ZAUBERTASSE', 510);
}

function compose(c, t) {
  applyCam(t);
  stage(c, t, imgFX);
  ground(c, t, T_IN, 9.3);
  pictos(c, t);
  card(c, t);
  captions(c, t);
  loopHeart(c, t);
  // Schluss: Folgen-Karte an der Stelle der Untertitel, verschwindet in den letzten 0,3 s
  const out = E.inCubic(P(t, DUR - .3, DUR));
  c.save(); c.globalAlpha *= 1 - out; c.translate(0, -out * 40);
  followCard(c, t, 14.9, 15.5, { sub: 'Personalisierte Geschenke', y: 1170 });
  endLine(c, t, 15.6, 'SHOP-ERÖFFNUNG · 01.01.2027', 1412);
  endLine(c, t, 15.8, 'Ab 2 Tassen 10 % sparen', 1488, { pill: S.red, font: '800 30px Manrope', ls: 1 });
  c.restore();
}

startVideo({
  images: { plate: 'assets/plate1.jpg', mug: 'assets/mug1.png', b2: 'assets/2.jpg', b3: 'assets/3.jpg', b4: 'assets/4.jpg',
    avatar: '../../web/assets/herzbloom-avatar.png', bouquet: '../../web/assets/bouquet.png' },
  fonts: ['italic 650 58px Fraunces', 'italic 650 104px Fraunces'],
  compose,
  fx: {
    shakes: [[IMP, 12], [.85, 4], [T_IN, 3], [T_B2, 3], [T_B3, 10], [6.0, 3], [7.2, 2], [T_B4, 15], [T_STUDIO, 4], [TY1[1], 2], [TY2[1], 2], [T_END, 4], [15.5, 3]],
    blurs: [[.85, .05], [T_IN, .03], [T_B3, .04], [T_B4, .07], [T_END + .08, .035]],
    flashes: [[T_B3, .4, .25, '18,3,9'], [T_B4, .45, .32, '255,246,236']],
    vign: t => .8 - .62 * layoutK(t),
  },
});
