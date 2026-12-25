'use strict';
/* 25.12.2026 · Teddy-Serie Folge 1: Weihnachten. Herzbloom-Schema, 120 BPM (ein Schlag = 0,5 s), 17,5 s.
   Text der Inhaberin: „Bloomy hat sein erstes Weihnachtsgeschenk bekommen – und will es nie wieder hergeben.
   Frohe Weihnachten von Herzbloom.“  Hook-Art: Humor und kleine Straftat (Taschenlampe erwischt Bloomy).
   Bilder 941×1672: 1 Bloomy schleicht zur Box · 2 zieht an der Schleife · 3 hält die Tasse · 4 umarmt die Tasse.
   Personalisierung (Pflicht bei Tassen): 3D-Herztasse, „Bloomy + Du“ und „25.12.2026“ tippen sich ein. */

const G = S.ground;
const T_IN = 1.96, T_OUT = 14.4, T_STUDIO = 11.5, T_END = 14.24;
const FACE = [[391, 650], null, null, null, null, [470, 620]];   // Bloomys Gesicht in Bild 1 und Bild 4

schema({
  in: T_IN, d: .32, out: T_OUT,
  shots: [                       // Kamera je Bild: siehe CAM unten (überschreibt f0/z0 in jedem Bild)
    { t: 0, img: 'b1', f0: [450, 800] },
    { t: 4.0, img: 'b2', f0: [450, 860] },
    { t: 6.5, img: 'b3', f0: [430, 880], punch: .12 },
    { t: 10.5, img: 'b4', f0: [470, 880] },
    { t: T_STUDIO, img: 'b4', f0: [470, 880], punch: 0 },   // Studio mit 3D-Tasse (in imgFX gemalt)
    { t: T_END, img: 'b4', f0: [470, 820], punch: 0 },
  ],
  caps: [
    [0.0, '*Erwischt!*'], [0.5, 'Bloomy klaut'], [1.0, 'ein *Geschenk*.'],
    [2.0, 'Mitten in'], [2.5, 'der *Nacht*.'], [3.0, 'Auf *Zehenspitzen*.'], [4.0, 'Für *wen* ist es?'],
    [5.0, 'Er zieht …'], [5.5, 'und *zieht* …'], [6.5, '*Plopp!*'],
    [7.0, 'Da steht:'], [7.5, 'Für *Bloomy*!'], [8.0, 'Bloomy hat'], [8.5, 'sein erstes'], [9.0, '*Weihnachtsgeschenk*'],
    [9.5, 'bekommen –'], [10.0, 'und will es'], [10.5, '*nie wieder*'], [11.0, 'hergeben.'],
    [11.5, 'Mit *euren*'], [12.0, '*Namen*.'], [12.5, 'Und eurem'], [13.0, '*Datum*.'], [T_END, ''],
    [14.5, 'Frohe *Weihnachten*'], [15.0, 'von *Herzbloom*.'], [15.75, ''],
  ],
  // offenes Herz: öffnet sich bei „Geschenk“, schließt sich bei „Für Bloomy!“ über der offenen Box
  loop: { open: 1.0, at: [800, 470], size: 170, close: 7.5, to: [580, 1196], toSize: 84, pulses: [4.0, 5.5] },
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
const CAM = [
  t => {   // Bild 1: Vollbild schiebt sich heran, erstarrt kurz (0,22–0,75 s), im Rahmen dann ruhiger
    const full = seg(t, [[0, 450, 800, 1.08], [0.22, 455, 805, 1.115], [0.75, 456, 806, 1.12], [2.1, 470, 822, 1.21]]);
    const fr = seg(t, [[1.9, 470, 800, 1.0], [4.0, 500, 790, 1.1]]);
    const k = layoutK(t); return full.map((v, i) => lerp(v, fr[i], k));
  },
  t => seg(t, [[4.0, 450, 860, 1.0], [4.95, 470, 850, 1.07], [5.15, 560, 840, 1.22], [5.45, 570, 840, 1.25],
    [5.65, 600, 840, 1.38], [6.5, 606, 842, 1.43]]),                         // „Er zieht … und zieht …“
  t => seg(t, [[6.5, 430, 880, 1.34], [7.35, 430, 860, 1.06], [7.5, 430, 860, 1.06], [7.7, 420, 840, 1.2],
    [8.9, 380, 760, 1.26], [9.15, 470, 900, 1.36], [10.5, 480, 905, 1.46]]),    // Plopp → Für Bloomy → Geschenk
  t => { const v = seg(t, [[10.5, 480, 880, 1.28], [11.5, 470, 860, 1.1]]); v[0] += Math.sin(t * 3) * 10; return v; },
  t => [470, 880, 1.1],
  t => { const v = seg(t, [[T_END, 470, 1000, 1.16], [17.5, 470, 1000, 1.26]]); v[0] += Math.sin(t * 2.2) * 8; return v; },
];
function applyCam(t) {
  const i = shotAt(t), v = CAM[i](t);
  Object.assign(SHOTS[i], { f0: [v[0], v[1]], f1: null, z0: v[2], z1: v[2] });
}

/* ---------- Taschenlampe: alles dunkel, nur Bloomy im Lichtkegel ---------- */
function flashlight(c, R, x, y, rad, dark) {
  if (dark <= .003) return;
  c.save();
  const g = c.createRadialGradient(x, y, rad * .68, x, y, rad * 1.06);
  g.addColorStop(0, 'rgba(10,4,16,0)'); g.addColorStop(1, `rgba(10,4,16,${dark})`);
  c.fillStyle = g; c.fillRect(R.x, R.y, R.w, R.h);
  c.globalCompositeOperation = 'lighter';
  const sx = R.x + R.w * 1.06, sy = R.y - R.h * .06, ang = Math.atan2(y - sy, x - sx), nx = -Math.sin(ang), ny = Math.cos(ang);
  const bg = c.createLinearGradient(sx, sy, x, y);
  bg.addColorStop(0, 'rgba(255,236,200,0)'); bg.addColorStop(1, `rgba(255,236,200,${.2 * dark})`);
  c.fillStyle = bg; c.beginPath();
  c.moveTo(sx + nx * 16, sy + ny * 16); c.lineTo(x + nx * rad * .85, y + ny * rad * .85);
  c.lineTo(x - nx * rad * .85, y - ny * rad * .85); c.lineTo(sx - nx * 16, sy - ny * 16); c.closePath(); c.fill();
  c.restore();
  glow(c, x, y, rad * .95, 'rgba(255,230,190,.55)', .6 * dark);
}
// Schreck-Striche über dem Kopf (wie im Comic)
function startle(c, x, y, r, p, a) {
  if (p <= 0 || a <= 0) return;
  c.save(); c.globalAlpha *= a; c.lineCap = 'round';
  for (const [ang, l] of [[-2.35, 1], [-1.6, 1.25], [-.85, 1]]) {
    const r0 = r, r1 = r + 62 * l * E.outBack(p, 2.5);
    const pts = [[x + Math.cos(ang) * r0, y + Math.sin(ang) * r0], [x + Math.cos(ang) * r1, y + Math.sin(ang) * r1]];
    c.beginPath(); c.moveTo(...pts[0]); c.lineTo(...pts[1]); c.strokeStyle = 'rgba(30,6,14,.55)'; c.lineWidth = 20; c.stroke();
    c.beginPath(); c.moveTo(...pts[0]); c.lineTo(...pts[1]); c.strokeStyle = '#FFFFFF'; c.lineWidth = 11; c.stroke();
  }
  c.restore();
}

/* ---------- 3D-Herztasse mit Namen (Personalisierung) ---------- */
const N1 = 'Bloomy + Du', N2 = '25.12.2026', TY1 = [11.85, 12.4], TY2 = [12.7, 13.2];
function mugText(t) {
  const blink = Math.floor(t * 3.2) % 2 === 0;
  let l1 = 'Name + Name', l2 = 'Datum'; const o = { ph1: true, ph2: true };
  if (t >= 11.68 && t < TY1[0]) o.s1 = true;
  if (t >= TY1[0]) { l1 = N1.slice(0, Math.ceil(P(t, TY1[0], TY1[1]) * N1.length)); o.ph1 = false; o.c1 = t < TY1[1] + .05 || (t < 12.55 && blink); }
  if (t >= 12.55 && t < TY2[0]) { o.s2 = true; o.c1 = false; }
  if (t >= TY2[0]) { l2 = N2.slice(0, Math.ceil(P(t, TY2[0], TY2[1]) * N2.length)); o.ph2 = false; o.c2 = t < TY2[1] + .05 || (t < 13.75 && blink); }
  return { l1, l2, o };
}
const STB = (() => { const R = rng(25), a = []; for (let i = 0; i < 18; i++) a.push({ x: R(), y: R(), r: 14 + R() * 46, ph: R() * TAU, gold: R() < .55 }); return a; })();
function studio(c, t, R) {
  const g = c.createRadialGradient(R.x + R.w / 2, R.y + R.h * .45, 30, R.x + R.w / 2, R.y + R.h * .5, R.w * .78);
  g.addColorStop(0, '#FFF3EF'); g.addColorStop(.55, '#F5D2D9'); g.addColorStop(1, '#E3AEBB');
  c.fillStyle = g; c.fillRect(R.x, R.y, R.w, R.h);
  c.save(); c.globalCompositeOperation = 'lighter';                 // Lichterketten-Bokeh
  for (const b of STB) {
    const x = R.x + b.x * R.w + Math.sin(t * .8 + b.ph) * 14, y = R.y + b.y * R.h, a = .1 + .07 * Math.sin(t * 2.4 + b.ph);
    const gg = c.createRadialGradient(x, y, 0, x, y, b.r);
    gg.addColorStop(0, b.gold ? `rgba(255,214,150,${a * 2})` : `rgba(255,160,185,${a * 2})`); gg.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = gg; c.fillRect(x - b.r, y - b.r, b.r * 2, b.r * 2);
  }
  c.restore();
  const pin = E.outBack(P(t, T_STUDIO, T_STUDIO + .45), 1.4);
  const rot = Math.PI - 2.4 * (1 - pin) + .06 * Math.sin((t - 12.1) * 2.2) * P(t, 12.0, 12.3);
  const sc = 1.05 * lerp(.86, 1, pin), cx = 540, cy = 574 + (1 - pin) * 40;
  glow(c, cx, cy - 20, 470, 'rgba(255,255,255,.5)', .7);
  const { l1, l2, o } = mugText(t); updateTex(l1, l2, o);
  const m = drawMug(c, cx, cy, sc, rot);
  for (const [t0, yy] of [[TY1[1], .48], [TY2[1], .66]]) {           // Funkeln, wenn eine Zeile fertig ist
    const p = P(t, t0, t0 + .55); if (p <= 0 || p >= 1) continue;
    const Rr = rng(Math.round(t0 * 100)), ty = m.top + m.ry + m.Hm * yy;
    for (let k = 0; k < 9; k++) { const a = Rr() * TAU, d = (60 + Rr() * 170) * E.outCubic(p); sparkle(c, cx + Math.cos(a) * d * 1.3, ty + Math.sin(a) * d * .6, (9 + Rr() * 15) * (1 - p), Rr() * 3, 1 - p); }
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
  const pin = E.outBack(P(t, T_STUDIO, T_STUDIO + .32), 1.8), pout = E.inCubic(P(t, 14.02, 14.26));
  if (pin <= 0 || pout >= 1) return;
  const x = 140, y = 1134, w = 740, h = 336, blink = Math.floor(t * 3.2) % 2 === 0, mt = mugText(t);
  c.save(); c.globalAlpha *= 1 - pout; c.translate(540, y + h / 2); c.scale(pin, pin); c.translate(-540, -(y + h / 2) + pout * 60);
  c.shadowColor = 'rgba(74,15,31,.22)'; c.shadowBlur = 40; c.shadowOffsetY = 14;
  rr(c, x, y, w, h, 34); c.fillStyle = '#FFFFFF'; c.fill(); c.shadowColor = 'transparent';
  rr(c, x, y, w, h, 34); c.strokeStyle = S.ink; c.lineWidth = 6; c.stroke();
  heartPath(c, x + 52, y + 50, 14); c.fillStyle = S.red; c.fill();
  txt(c, 'DEINE TASSE', x + 80, y + 60, '800 26px Manrope', S.ink, 'left', 6);
  const a1 = t < 12.55, a2 = !a1;
  field(c, x + 34, y + 112, w - 68, 80, 'NAMEN', mt.o.ph1 ? '' : mt.l1, 'Name + Name', a1, a1 && (t >= TY1[0] ? (t < TY1[1] + .05 || blink) : blink), !!mt.o.s1, P(t, TY1[1], TY1[1] + .22));
  field(c, x + 34, y + 236, w - 68, 80, 'DATUM', mt.o.ph2 ? '' : mt.l2, 'TT.MM.JJJJ', a2, a2 && t < 13.75 && (t < TY2[1] + .05 || blink), !!mt.o.s2, P(t, TY2[1], TY2[1] + .22));
  c.restore();
}

/* ---------- Effekte im Bild (auf den Rahmen beschnitten) ---------- */
const RISE = (() => { const R = rng(55), a = []; for (let i = 0; i < 16; i++) a.push({ x: R(), sp: 150 + R() * 210, d: R() * 1.4, s: 12 + R() * 18, ph: R() * TAU, k: ['hot', 'rose', 'blush', 'cream'][(R() * 4) | 0] }); return a; })();
function rising(c, t, t0, R, a) {
  for (const h of RISE) {
    const u = t - t0 - h.d; if (u < 0) continue; const y = R.y + R.h - u * h.sp; if (y < R.y + 20) continue;
    hearts(c, [{ x: R.x + 60 + h.x * (R.w - 120) + Math.sin(u * 2 + h.ph) * 26, y, s: h.s, k: h.k, a: a * clamp(u * 3) * P(y, R.y + 20, R.y + 260) * .85, r: Math.sin(u * 3 + h.ph) * .3 }]);
  }
}
function imgFX(c, t, m, R, shot) {
  const jx = Math.sin(t * 7.3) * 6 + Math.sin(t * 13.1) * 3, jy = Math.cos(t * 6.1) * 5;    // Taschenlampe in der Hand
  if (shot === 0) {
    const k = layoutK(t), [fx, fy] = m.at(...FACE[0]);
    const settle = 1 + .12 * (1 - E.outCubic(P(t, 0, .28)));
    flashlight(c, R, fx + jx + (1 - E.outCubic(P(t, 0, .25))) * 40, fy + jy, lerp(330, 205, k) * settle, lerp(.8, .42, k));
    const [hx, hy] = m.at(340, 560);
    startle(c, hx, hy, 250 * m.sc / 1.24, E.outCubic(P(t, -.05, .16)), 1 - P(t, .7, .85));
  }
  if (shot === 1 && t >= 5.0 && t < 6.5) {                 // Zug-Striche am Band
    const [x, y] = m.at(560, 850), on = t < 6.0;
    for (const t0 of [5.0, 5.5]) { const p = P(t, t0, t0 + .35); if (p > 0 && p < 1 && on) startle(c, x, y, 60, p, 1 - p); }
  }
  if (shot === 2) {
    const [bx, by] = m.at(800, 1000);
    if (t < 7.6) glow(c, bx, by - 60, 520, 'rgba(255,226,170,.8)', .9 * (1 - P(t, 6.5, 7.6)));
    confettiAt(c, t, 6.5, bx, by - 40, 1.5);
    if (t > 7.5 && t < 8.6) { const [x, y] = m.at(590, 880), a = 1 - P(t, 8.1, 8.6); sparkle(c, x, y, 50 * E.outBack(P(t, 7.5, 7.75), 2), t * 2, a); sparkle(c, x - 80, y - 90, 26 * E.outBack(P(t, 7.6, 7.85), 2), -t * 2, a); }
    if (t > 9.0 && t < 10.0) { const [x, y] = m.at(430, 860), a = 1 - P(t, 9.5, 10.0); sparkle(c, x + 70, y - 60, 44 * E.outBack(P(t, 9.0, 9.25), 2), t * 3, a); sparkle(c, x - 90, y + 40, 22 * E.outBack(P(t, 9.1, 9.35), 2), -t * 3, a); }
  }
  if (shot === 3) rising(c, t, 10.5, R, 1);
  if (shot === 4) studio(c, t, R);
  if (shot === 5) {
    rising(c, t, T_END - .4, R, 1 - P(t, 16.4, 16.8));
    const [fx, fy] = m.at(...FACE[5]), dk = E.outCubic(P(t, 16.6, 16.78));
    flashlight(c, R, fx + jx, fy + jy, 330 * (1 + .1 * (1 - dk)), .8 * dk);
    const [hx, hy] = m.at(...FACE[5]);
    startle(c, hx + jx, hy + jy, 300, E.outCubic(P(t, 16.68, 16.84)), 1);
  }
}

/* ---------- Piktogramme ---------- */
const BG_Y = '#F4EAE2';    // Creme auf Höhe der Piktogramme (für Aussparungen)
function moon(c, x, y, r, t) {
  c.save(); c.fillStyle = S.ink; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
  c.fillStyle = BG_Y; c.beginPath(); c.arc(x + r * .45, y - r * .25, r * .86, 0, TAU); c.fill(); c.restore();
  for (const [dx, dy, s, ph] of [[-70, 30, 13, 0], [-34, -36, 9, 2], [52, 52, 10, 4]]) { star4(c, x + dx, y + dy, s * (.8 + .3 * Math.sin(t * 6 + ph)), 0); c.fillStyle = S.ink; c.fill(); }
}
// Geschenkanhänger: vorne „?“, hinten „FÜR BLOOMY“ (ang 0 … π dreht ihn um)
function picTag(c, w, h, ang) {
  const sx = Math.cos(ang), back = sx < 0;
  c.save(); c.scale(Math.max(.03, Math.abs(sx)), 1);
  c.beginPath(); c.moveTo(-w / 2 + h * .34, -h / 2); c.lineTo(w / 2, -h / 2); c.lineTo(w / 2, h / 2); c.lineTo(-w / 2 + h * .34, h / 2); c.lineTo(-w / 2, 0); c.closePath();
  c.fillStyle = '#FFFFFF'; c.fill(); c.strokeStyle = S.ink; c.lineWidth = 6; c.stroke();
  c.beginPath(); c.arc(-w / 2 + h * .3, 0, h * .085, 0, TAU); c.fillStyle = S.ink; c.fill();
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = S.red;
  if (back) { c.font = `800 ${h * .34}px Manrope`; c.letterSpacing = '0px'; c.fillText('FÜR BLOOMY', h * .16, 2); }
  else { c.font = `800 ${h * .7}px Manrope`; c.fillText('?', h * .17, 4); }
  c.restore();
}
function rays(c, x, y, p, n = 7) {
  if (p <= 0 || p >= 1) return;
  for (let k = 0; k < n; k++) {
    const a = -Math.PI + (k + 1) / (n + 1) * Math.PI, r0 = 50 + 60 * E.outCubic(p), r1 = r0 + 70 * (1 - p);
    inkLine(c, [[x + Math.cos(a) * r0, y + Math.sin(a) * r0], [x + Math.cos(a) * r1, y + Math.sin(a) * r1]], 9, k % 2 ? S.red : S.ink, 1);
  }
}
function pictos(c, t) {
  // 2,0–4,0: Mitten in der Nacht, auf Zehenspitzen zum Baum
  picAt(c, t, 2.0, 3.95, 690, G, c => { const g = pulse(t, 2.5, .4); c.scale(1 + .05 * g, 1 + .05 * g); picTree(c, 320, { star: S.red }); });
  picAt(c, t, 2.5, 3.95, 870, 1196, c => moon(c, 0, 0, 40, t));
  label(c, t, 2.5, 3.95, 'MITTERNACHT', 690);
  label(c, t, 3.05, 3.95, 'AUF ZEHENSPITZEN', 250);

  // Bloomy (3,0–7,45): schleicht, wartet, zieht am Band, fällt beim „Plopp“ nach hinten
  const sneak = P(t, 3.0, 3.95), tug = E.outCubic(P(t, 5.0, 5.2)) * .12 + E.outCubic(P(t, 5.5, 5.7)) * .14;
  const fall = t >= 6.5 ? -.42 * Math.exp(-(t - 6.5) * 5) * Math.cos((t - 6.5) * 14) : 0;
  const tx = lerp(90, 230, E.inOutSine(sneak)), bob = sneak > 0 && sneak < 1 ? Math.abs(Math.sin((t - 3) * TAU * 2)) * 18 : 0;
  const lean = (sneak > 0 && sneak < 1 ? .08 : 0) - (t < 6.5 ? tug : 0) + fall + (t > 6.0 && t < 6.5 ? Math.sin(t * 60) * .012 : 0);
  picAt(c, t, 3.0, 7.45, tx, G - bob, c => { c.rotate(lean); picTeddy(c, 230, { bow: S.red }); });
  picAt(c, t, 4.0, 4.95, 330, 1232, c => picMark(c, 0, 0, 112, '?', S.red, t, 1));

  // 4,0–8,0: das Geschenk mit Anhänger; Band, Plopp, Anhänger dreht sich um
  const tilt = t < 6.5 ? -tug * .45 + (t > 5.0 ? Math.sin(t * 40) * .012 : 0) : Math.sin((t - 6.5) * 20) * .05 * Math.exp(-(t - 6.5) * 6);
  const lidOff = E.inOutCubic(P(t, 6.5, 6.78)), flip = Math.PI * E.inOutCubic(P(t, 7.05, 7.45)), tp = pulse(t, 7.5, .45);
  picAt(c, t, 4.0, 7.95, 580, G, c => {
    c.rotate(tilt); picGift(c, 300, { bow: S.red, lidOff });
    const bh = 300 * .62;
    inkLine(c, [[0, -bh + 6], [-40, -bh * .5 - 46]], 5, S.bg0, 1);                       // Schnur
    c.save(); c.translate(20, -bh * .48); c.rotate(Math.sin(t * 3) * .04); c.scale(1 + .12 * tp, 1 + .12 * tp); picTag(c, 300, 100, flip); c.restore();
  });
  if (t >= 5.0 && t < 6.5) {                                                            // das Band ist straff
    const a = clamp((t - 5.0) / .15), x0 = tx + 62, y0 = G - 130 + tug * 60, x1 = 560, y1 = G - 255;
    inkLine(c, [[x0, y0], [lerp(x0, x1, .5), lerp(y0, y1, .5) + 10 * (1 - tug * 4) + Math.sin(t * 70) * 1.5], [x1, y1]], 10, S.red, a);
  }
  if (t >= 6.5 && t < 6.9) { const q = P(t, 6.5, 6.9); c.save(); c.globalAlpha *= 1 - q; inkLine(c, [[tx + 62, G - 140], [tx + 120, G - 190 + 40 * q], [tx + 150, G - 160 + 80 * q]], 10, S.red, 1); c.restore(); }
  if (t > 5.5 && t < 6.45) picShake(c, 580, G - 150, 210, t);
  rays(c, 580, G - 190, P(t, 6.5, 7.2));
  picAt(c, t, 6.5, 6.98, 420, G - 190, c => picMark(c, 0, 0, 150, '!', S.red, t, 2));
  label(c, t, 4.05, 6.45, 'DAS GESCHENK', 580);
  label(c, t, 7.5, 7.95, 'FÜR BLOOMY', 580);

  // 8,0–11,5: sein erstes Weihnachtsgeschenk – und er gibt es nie wieder her
  const slide = E.inOutCubic(P(t, 10.0, 10.4)), hug = t >= 10.4, sq = pulse(t, 10.5, .4);
  picAt(c, t, 8.0, 11.45, 300, G, c => { c.scale(1 + .08 * sq, 1 - .06 * sq); picTeddy(c, 300, { bow: S.red }); });
  const mx = lerp(660, 318, slide), my = lerp(G, G - 24, slide), mh = lerp(230, 132, slide);
  picAt(c, t, 8.5, 11.45, mx, my, c => {
    if (hug) { const s = 1 + .08 * sq; c.scale(s, s); }
    picMug(c, mh, { handle: S.red, heart: t >= 9.0 ? S.red : null });
    if (t >= 9.0) { const bp = E.outBack(P(t, 9.0, 9.25), 3); c.save(); c.translate(0, -mh - 6); c.scale(bp, bp); c.fillStyle = S.red;
      for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(sd * mh * .14, -mh * .06, mh * .15, mh * .085, sd * -.5, 0, TAU); c.fill(); }
      c.beginPath(); c.arc(0, -mh * .03, mh * .055, 0, TAU); c.fill(); c.restore(); }
  });
  if (hug && t < 11.45) {                                                               // Arme um die Tasse
    const p = picPop(t, 10.4, 11.45, .2);
    c.save(); c.fillStyle = S.ink;
    for (const sd of [-1, 1]) { c.save(); c.translate(318 + sd * 72, G - 96); c.rotate(sd * -.9); c.scale(p, p); c.beginPath(); c.ellipse(0, 0, 26, 52, 0, 0, TAU); c.fill(); c.restore(); }
    c.restore();
    for (let k = 0; k < 5; k++) { const u = t - 10.5 - k * .08; if (u <= 0 || u > 1) continue;
      hearts(c, [{ x: 300 + (k - 2) * 52 + Math.sin(u * 6 + k) * 10, y: G - 320 - u * 150, s: 20 + (k % 2) * 8, k: k % 2 ? 'red' : 'hot', a: 1 - P(u, .6, 1), r: (k - 2) * .15 }]); }
  }
  if (t >= 9.0 && t < 9.5) { const p = P(t, 9.0, 9.4); sparkle(c, 660 + 110, G - 300, 40 * E.outBack(p, 2), t * 3, 1 - p); }
  picAt(c, t, 11.0, 11.45, 670, 1232, c => picBubble(c, 0, 0, 300, 128, { tail: [-200, 60], text: 'Meins!', size: 62 }), { d: .22 });
  label(c, t, 8.05, 11.45, 'BLOOMY', 300);
  label(c, t, 9.0, 9.95, 'GESCHENK', 660);
}

function compose(c, t) {
  applyCam(t);
  stage(c, t, imgFX);
  ground(c, t, 2.0, 11.25);
  pictos(c, t);
  card(c, t);
  captions(c, t);
  loopHeart(c, t);
  // Schluss: Folgen-Karte an der Stelle der Untertitel, verschwindet in den letzten 0,3 s
  const out = E.inCubic(P(t, DUR - .3, DUR));
  c.save(); c.globalAlpha *= 1 - out; c.translate(0, -out * 40);
  followCard(c, t, 15.65, 16.25, { sub: 'Personalisierte Geschenke', y: 1170 });
  endLine(c, t, 16.4, 'SHOP-ERÖFFNUNG · 01.01.2027', 1412);
  endLine(c, t, 16.6, 'Ab 2 Tassen 10 % sparen', 1488, { pill: S.red, font: '800 30px Manrope', ls: 1 });
  c.restore();
}

startVideo({
  images: { b1: 'assets/1.jpg', b2: 'assets/2.jpg', b3: 'assets/3.jpg', b4: 'assets/4.jpg',
    avatar: '../../web/assets/herzbloom-avatar.png', bouquet: '../../web/assets/bouquet.png' },
  fonts: ['italic 650 58px Fraunces', '700 100px OpenSans'],
  compose,
  fx: {
    shakes: [[0, 7], [T_IN, 3], [4.0, 4], [5.0, 4], [5.5, 6], [6.5, 14], [7.5, 9], [8.0, 3], [10.5, 6], [11.5, 4], [T_END, 4], [16.25, 3], [16.6, 6]],
    blurs: [[T_IN, .03], [6.5, .05], [T_END + .08, .035]],
    flashes: [[6.5, .35, .3, '255,244,236'], [7.5, .22, .3, '255,236,240']],
    vign: t => .85 - .7 * layoutK(t),
  },
});
