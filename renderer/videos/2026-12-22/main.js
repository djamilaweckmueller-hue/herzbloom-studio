'use strict';
/* Herzbloom – 22.12.2026 · Teddy-Serie, Prolog
   „Hallo! Das ist Bloomy. Ab heute wohnt er bei Herzbloom – und hat ganz viel vor.“
   Bilder: assets/1–4.jpg (in ChatGPT erstellt, 941×1672). Tasse: 3D-Tasse aus lib/herzbloom.js.
   Takt: 120 BPM, ein Schlag = 0,5 s. */

const KN = [0.5, 1.0, 1.5];          // Klopfer auf die Box
let HANDLE3 = [93, 934];              // Herz-Henkel in Szene 3 (Bildschirm), Start des Herz-Übergangs

/* ---------- kleine Bausteine ---------- */
function klopf(c, t, t0, x, y, size, rot, seed) {
  const p = P(t, t0, t0 + .2); if (p <= 0) return;
  const o = P(t, t0 + .42, t0 + .6); if (o >= 1) return;
  const s = E.outBack(p, 3) * (1 + .25 * E.inCubic(o));
  c.save(); c.globalAlpha = 1 - E.inCubic(o); c.translate(x, y); c.rotate(rot);
  const R = rng(seed), bl = E.outCubic(P(t, t0, t0 + .3));
  c.lineCap = 'round'; c.strokeStyle = C.cream; c.lineWidth = 9;
  for (let k = 0; k < 12; k++) {
    const a = k / 12 * TAU + R() * .3, r0 = size * (1.0 + .45 * bl), r1 = r0 + size * (.25 + R() * .3) * (1 - bl * .6);
    c.beginPath(); c.moveTo(Math.cos(a) * r0 * 2.3, Math.sin(a) * r0 * 1.05); c.lineTo(Math.cos(a) * r1 * 2.3, Math.sin(a) * r1 * 1.05); c.stroke();
  }
  c.scale(s, s);
  c.font = `800 ${size}px Manrope`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  c.shadowColor = 'rgba(20,0,8,.5)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.strokeStyle = C.wine; c.lineWidth = size * .26; c.strokeText('KLOPF!', 0, 0); c.shadowColor = 'transparent';
  const g = c.createLinearGradient(0, -size * .5, 0, size * .5); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, C.blush);
  c.fillStyle = g; c.fillText('KLOPF!', 0, 0);
  c.restore();
}
function chip(c, t, t0, t1, label, x, y, bg = C.hot, fg = C.cream) {
  const p = E.outBack(P(t, t0, t0 + .35), 2.2), o = E.inCubic(P(t, t1, t1 + .22)); if (p <= 0 || o >= 1) return;
  c.save(); c.font = '800 30px Manrope'; c.letterSpacing = '5px'; const w = c.measureText(label).width + 52;
  c.translate(x, y); c.scale(p * (1 - o), p * (1 - o));
  c.shadowColor = 'rgba(20,0,8,.35)'; c.shadowBlur = 20; c.shadowOffsetY = 6;
  rr(c, -w / 2, -31, w, 62, 31); c.fillStyle = bg; c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(label, 2.5, 2);
  c.restore();
}
function heartBurst(c, t, t0, x, y, seed, n = 7) {
  const u0 = t - t0; if (u0 < 0 || u0 > 1.6) return; const R = rng(seed);
  const kinds = ['hot', 'rose', 'blush', 'red', 'cream'];
  for (let i = 0; i < n; i++) {
    const ang = -Math.PI / 2 + .05 + (R() * 2 - 1) * .8, v = 420 + R() * 420, dl = R() * .07, sz = 20 + R() * 26, k = kinds[(R() * kinds.length) | 0], spin = (R() - .5) * 2;
    const u = u0 - dl; if (u <= 0) continue;
    const ex = (1 - Math.exp(-3.2 * u)) / 3.2;
    const hx = x + Math.cos(ang) * v * ex, hy = y + Math.sin(ang) * v * ex + 90 * u * u;
    hearts(c, [{ x: hx, y: hy, s: sz * E.outBack(P(u, 0, .22), 2.6), k, a: 1 - P(u, .9, 1.5), r: spin * u * .8 }]);
  }
}
const RISE = (() => { const R = rng(77), a = []; for (let i = 0; i < 22; i++) a.push({ x: 80 + R() * 920, sp: 150 + R() * 230, d: R() * 1.8, s: 14 + R() * 22, ph: R() * TAU, k: ['hot', 'rose', 'blush', 'cream', 'gold'][(R() * 5) | 0] }); return a; })();
function rising(c, t, t0, a = 1) {
  for (const h of RISE) {
    const u = t - t0 - h.d; if (u < 0) continue; const y = 1500 - u * h.sp; if (y < 200) continue;
    hearts(c, [{ x: h.x + Math.sin(u * 2 + h.ph) * 30, y, s: h.s, k: h.k, a: a * clamp(u * 3) * (1 - P(y, 760, 300)) * .9, r: Math.sin(u * 3 + h.ph) * .3 }]);
  }
}
function callout(c, t, t0, t1, label, ax, ay, lx, ly) {
  const p = P(t, t0, t0 + .3), o = E.inCubic(P(t, t1, t1 + .2)); if (p <= 0 || o >= 1) return;
  c.save(); c.globalAlpha = 1 - o;
  const lp = E.outCubic(P(t, t0, t0 + .25));
  c.beginPath(); c.moveTo(ax, ay); c.lineTo(lerp(ax, lx, lp), lerp(ay, ly, lp)); c.strokeStyle = C.burgundy; c.lineWidth = 4; c.setLineDash([2, 10]); c.lineCap = 'round'; c.stroke(); c.setLineDash([]);
  const dp = E.outBack(P(t, t0, t0 + .2), 3); c.beginPath(); c.arc(ax, ay, 12 * dp, 0, TAU); c.fillStyle = C.hot; c.fill(); c.beginPath(); c.arc(ax, ay, 22 * dp, 0, TAU); c.strokeStyle = 'rgba(255,92,122,.5)'; c.lineWidth = 4; c.stroke();
  const bp = E.outBack(P(t, t0 + .12, t0 + .42), 2.4);
  if (bp > 0) {
    c.font = '800 36px Manrope'; const w = c.measureText(label).width + 56;
    c.translate(lx, ly); c.scale(bp, bp);
    c.shadowColor = 'rgba(60,10,25,.3)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
    rr(c, -w / 2, -36, w, 72, 36); c.fillStyle = C.wine; c.fill(); c.shadowColor = 'transparent';
    c.fillStyle = C.cream; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(label, 0, 2);
  }
  c.restore();
}

/* ================= Szene 1: die Box wackelt (0 – 2,6) ================= */
function cam1(t) {
  let s = lerp(1.14, 1.2, E.inOutSine(P(t, 0, 2.1)));
  for (const k of KN) s += .035 * pulse(t, k, .35);
  const q = E.inExpo(P(t, 2.0, 2.6));
  return { fx: lerp(480, 610, q), fy: lerp(830, 800, q), s: lerp(s, 2.4, q), px: 540, py: lerp(1010, 960, q) };
}
function wobble(t) {
  let a = 0;
  KN.forEach((k, i) => { if (t < k) return; const u = t - k; a += (i % 2 ? -1 : 1) * .028 * (1 + i * .3) * Math.exp(-u * 6) * Math.sin(u * 30); });
  return a;
}
function scene1(c, t) {
  const cam = cam1(t), m = photo(c, A.b1, cam, 0);
  const [bx, by] = i2c(m, 480, 1300), a = wobble(t), z = 1 + Math.abs(a) * 1.8;
  c.save(); c.translate(bx, by); c.rotate(a); c.scale(z, z); c.translate(-bx, -by); photo(c, A.b1, cam); c.restore();
  topShade(c, 1 - P(t, 2.05, 2.4));
  kin(c, 'Psst …', 540, 290, { font: '800 46px Manrope', ls: 8, color: C.blush, t, t0: .08, st: .035, dur: .35, dy: 30, out: { t0: 2.0, st: .015, dur: .25, dy: -80 } });
  kin(c, 'Da wackelt was!', 540, 430, { font: 'italic 600 112px Fraunces', color: C.cream, t, t0: .22, st: .028, dur: .5, dy: 90, rot: .5, randRot: true, ease: back(2), shadow: ['rgba(20,0,8,.55)', 30, 8], out: { t0: 2.0, st: .012, dur: .3, dy: -160, rot: .6 } });
  klopf(c, t, KN[0], 250, 820, 74, -.2, 1);
  klopf(c, t, KN[1], 800, 700, 84, .16, 2);
  klopf(c, t, KN[2], 520, 640, 104, -.06, 3);
}

/* ================= Szene 2: Bloomy lugt heraus (2,4 – 5,0) ================= */
function cam2(t) {
  const q = E.outExpo(P(t, 2.4, 3.5));
  return { fx: lerp(670, 530, q), fy: lerp(840, 800, q), s: lerp(1.7, 1.13, q) + .015 * Math.max(0, t - 3.5), px: 540, py: lerp(960, 1000, q) };
}
function scene2(c, t) {
  const m = photo(c, A.b2, cam2(t));
  const eyes = [i2c(m, 660, 836), i2c(m, 712, 850)];
  for (const [t0, k] of [[2.85, 0], [4.2, 1]]) { const p = P(t, t0, t0 + .4); if (p > 0 && p < 1) sparkle(c, eyes[k][0] + 6, eyes[k][1] - 10, 30 * Math.sin(p * Math.PI), p * 2, 1); }
  topShade(c, .6, 620);
  chip(c, t, 2.75, 4.75, 'BLOOMY · PROLOG', 540, 250);
  const [hx, hy] = i2c(m, 690, 770);
  const tx = hx - 30, ty = hy - 40, bw = 480, bh = 190, bx = 300, by = hy - 400;
  const s = bubble(c, bx, by, bw, bh, tx, ty, P(t, 3.0, 3.38), C.cream);
  if (s) {
    c.save(); c.translate(tx, ty); c.scale(s, s); c.translate(-tx, -ty);
    kin(c, 'Hallo!', bx + bw / 2, by + bh / 2 + 36, { font: 'italic 700 108px Fraunces', color: C.burgundy, t, t0: 3.08, st: .05, dur: .35, dy: 40, sc: .3, ease: back(2.5) });
    c.restore();
    const hp = P(t, 3.45, 3.75); if (hp > 0) hearts(c, [{ x: bx + bw - 18, y: by + 14, s: 30 * E.outBack(hp, 3), k: 'hot', r: .3 }]);
  }
}

/* ================= Szene 3: „Das ist Bloomy.“ (5,0 – 8,1) ================= */
function scene3(c, t) {
  const u = Math.max(0, t - 5), e = Math.exp(-u * 4), v = Math.exp(-u * 6) * Math.cos(u * 19);
  const sx = 1 + .06 * e + .06 * v, sy = 1 + .06 * e - .06 * v;
  c.save(); c.translate(540, H); c.scale(sx, sy); c.translate(-540, -H);
  const m = photo(c, A.b3, { fx: 521, fy: 780, s: 1.13 + .02 * u, px: 540, py: 1000 });
  c.restore();
  const map = (ix, iy) => { const [x, y] = i2c(m, ix, iy); return [540 + (x - 540) * sx, H + (y - H) * sy]; };
  HANDLE3 = map(180, 730);
  topShade(c, 1, 780);
  const [lx, ly] = map(645, 690);
  heartStroke(c, lx, ly + 14, 245, E.inOutCubic(P(t, 6.2, 6.9)), C.hot, 11, 5, .08);
  const [px, py] = map(770, 735);
  for (const [t0, sd] of [[6.0, 11], [6.5, 12], [7.0, 13]]) heartBurst(c, t, t0, px, py, sd);
  kin(c, 'Das ist', 540, 290, { font: '800 56px Manrope', ls: 8, color: C.blush, t, t0: 5.15, st: .04, dur: .35, dy: 40 });
  kin(c, 'Bloomy.', 540, 500, { font: 'italic 700 200px Fraunces', color: C.cream, t, t0: 5.32, st: .07, dur: .55, dy: 260, sc: .4, ease: back(2.6), shadow: ['rgba(20,0,8,.55)', 36, 10] });
}

/* ================= Szene 4: „Ab heute wohnt er bei Herzbloom“ (7,8 – 10,5) ================= */
function cam4(t) {
  const base = { fx: 470, fy: 770, s: lerp(1.08, 1.16, E.inOutSine(P(t, 7.8, 10))), px: 540, py: 960 };
  return mixCam(base, { fx: 372, fy: 1000, s: 2.4, px: 540, py: 1000 }, E.inExpo(P(t, 9.95, 10.5)));
}
function scene4(c, t) {
  const m = photo(c, A.b4, cam4(t));
  rising(c, t, 8.1, 1 - P(t, 9.9, 10.2));
  const [mx, my] = i2c(m, 370, 990);
  const sp = P(t, 9.55, 9.95); if (sp > 0 && sp < 1) sparkle(c, mx + 40, my - 60, 46 * Math.sin(sp * Math.PI), sp * 2.5, 1);
  const out = { t0: 9.9, st: .008, dur: .25, dy: -90 };
  kin(c, 'Ab heute wohnt er bei', 540, 320, { font: '800 58px Manrope', color: C.burgundy, t, t0: 8.12, st: .02, dur: .4, dy: 50, out });
  const wf1 = '600 168px Fraunces', wf2 = 'italic 600 168px Fraunces';
  const w1 = lay(c, 'Herz', wf1).total, w2 = lay(c, 'bloom', wf2).total, wx = 540 - (w1 + w2) / 2;
  kin(c, 'Herz', wx, 520, { align: 'left', font: wf1, color: C.wine, t, t0: 8.5, st: .045, dur: .5, dy: 190, mask: [180, 60], out: { ...out, t0: 9.92 } });
  kin(c, 'bloom', wx + w1 + 2, 520, { align: 'left', font: wf2, color: C.berry, t, t0: 8.68, st: .045, dur: .5, dy: 190, mask: [180, 60], out: { ...out, t0: 9.95 } });
  const so = 1 - P(t, 9.9, 10.1);
  if (so > 0) { c.save(); c.globalAlpha = so; scribble(c, wx + 14, wx + w1 + w2 - 6, 566, E.inOutCubic(P(t, 9.1, 9.55)), 9, C.hot, 10); c.restore(); }
}

/* ================= Szene 5: Sneak Peek Herztasse (10,5 – 13,0) ================= */
function bg5(c, t) {
  const g = c.createRadialGradient(540, 1000, 60, 540, 1000, 1250); g.addColorStop(0, '#FFF3F2'); g.addColorStop(.5, '#F7CDD5'); g.addColorStop(1, '#D98A9C');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.translate(540, 1010); c.rotate(t * .12); c.globalAlpha = .13;
  for (let k = 0; k < 14; k++) { c.rotate(TAU / 14); c.beginPath(); c.moveTo(0, 0); c.lineTo(1700, -120); c.lineTo(1700, 120); c.closePath(); c.fillStyle = '#FFFFFF'; c.fill(); }
  c.restore();
  for (const b of BOKEH) { const y = ((b.y - b.sp * (t - 10.5) * 2) % H + H) % H; hearts(c, [{ x: b.x, y, s: b.r * .35, k: b.gold ? 'gold' : 'blush', a: b.a * 2.2, r: Math.sin(t + b.ph) * .3 }]); }
}
function mugRot(t) {
  const a0 = 95 / 360 * TAU, q = E.inOutCubic(P(t, 11.5, 12.2));
  return a0 + .07 * Math.sin((t - 10.5) * 2.4) * (1 - q) + q * (Math.PI + TAU - a0);
}
function scene5(c, t) {
  bg5(c, t);
  const q = E.outExpo(P(t, 10.5, 11.1));
  const ms = lerp(2.3, 1.0, q), cy = lerp(1080, 1060, q) + Math.sin((t - 10.5) * 2) * 8;
  confettiAt(c, t, 10.5, 540, 1100, 1.9);
  drawMug(c, 540, cy, ms, mugRot(t));
  const sp = E.outBack(P(t, 10.95, 11.35), 2.4);
  if (sp > 0) sticker(c, A.b4, 650, 850, 190, 845, 690, 105 * sp, -.16 + .05 * Math.sin(t * 3), 1);
  kin(c, '… und hat ganz viel vor.', 540, 330, { font: 'italic 600 80px Fraunces', color: C.burgundy, t, t0: 10.6, st: .02, dur: .4, dy: 60, out: { t0: 11.38, st: .006, dur: .22, dy: -70 } });
  chip(c, t, 10.85, 11.38, 'SNEAK PEEK', 540, 440);
  kin(c, 'Die Herztasse', 540, 370, { font: '600 120px Fraunces', color: C.wine, t, t0: 11.5, st: .035, dur: .45, dy: 120, mask: [130, 40] });
  const R = 225 * ms;
  callout(c, t, 10.95, 11.45, 'Herz-Henkel', 540 - R * 1.55, cy - 40, 250, cy + 420);
  callout(c, t, 12.2, 12.9, 'Eure Namen & Datum', 540, cy + 205, 540, cy + 400);
}

/* ================= Szene 6: Abschluss (ab 12,5) ================= */
function sceneEnd(c, t) {
  let gr = c.createRadialGradient(540, 820, 50, 540, 900, 1200); gr.addColorStop(0, '#94304A'); gr.addColorStop(.45, '#5E1427'); gr.addColorStop(1, '#260510');
  c.fillStyle = gr; c.fillRect(0, 0, W, H);
  c.save(); c.translate(540, 640); c.rotate(-t * .08); c.globalAlpha = .06;
  for (let k = 0; k < 16; k++) { c.rotate(TAU / 16); c.beginPath(); c.moveTo(0, 0); c.lineTo(1700, -110); c.lineTo(1700, 110); c.closePath(); c.fillStyle = '#FFE2C2'; c.fill(); }
  c.restore();
  c.save(); c.globalCompositeOperation = 'lighter';
  for (const d of DUST) { const y = ((d.y - d.sp * t) % H + H) % H; const tw = .35 + .65 * Math.abs(Math.sin(t * d.f + d.ph)); c.globalAlpha = tw * .8; c.drawImage(SOFT, d.x - d.r * 3, y - d.r * 3, d.r * 6, d.r * 6); }
  c.restore();
  // Bogen-Foto mit Bloomy und Tasse
  const ap = E.outQuint(P(t, 12.8, 13.35));
  const ax = 540, aw = 500, ah = 620, atop = 200;
  if (ap > 0) {
    c.save(); c.translate(ax, atop + ah); c.scale(lerp(.86, 1, ap), lerp(.86, 1, ap)); c.translate(-ax, -(atop + ah));
    const arch = (inset) => { const x0 = ax - aw / 2 - inset, x1 = ax + aw / 2 + inset, r = aw / 2 + inset, yb = atop + ah + inset; c.beginPath(); c.moveTo(x0, yb); c.lineTo(x0, atop + r - inset); c.arc(ax, atop + r - inset, r, Math.PI, 0); c.lineTo(x1, yb); c.closePath(); };
    const reveal = E.outCubic(P(t, 12.85, 13.35));
    c.beginPath(); c.rect(0, atop + ah + 40 - (ah + 120) * reveal, W, (ah + 120) * reveal + 10); c.clip();
    arch(26); c.strokeStyle = 'rgba(226,190,122,.45)'; c.lineWidth = 2; c.stroke();
    c.save(); c.shadowColor = 'rgba(10,0,4,.6)'; c.shadowBlur = 50; c.shadowOffsetY = 20; arch(12); c.fillStyle = C.gold; c.fill(); c.restore();
    c.save(); arch(0); c.clip();
    const z = 1 + .07 * P(t, 12.8, 15), sw = 760 / z, sh = sw * ah / aw;
    c.drawImage(A.b4, 490 - sw / 2, 975 - sh / 2, sw, sh, ax - aw / 2, atop, aw, ah);
    const vg = c.createLinearGradient(0, atop, 0, atop + ah); vg.addColorStop(.6, 'rgba(46,7,17,0)'); vg.addColorStop(1, 'rgba(46,7,17,.35)'); c.fillStyle = vg; c.fillRect(0, atop, W, ah);
    c.restore();
    c.restore();
  }
  // Bloom-Zeichen
  const iy = 915;
  for (let k = 0; k < 5; k++) {
    const p = E.outBack(P(t, 13.05 + k * .05, 13.4 + k * .05), 2.2); if (p <= 0) continue;
    const a = -Math.PI / 2 + k * TAU / 5 + (1 - p) * -1.2, d = 33.5 * p;
    c.save(); c.translate(540 + Math.cos(a) * d, iy + Math.sin(a) * d); c.rotate(a + Math.PI / 2); c.scale(p, p);
    heartPath(c, 0, 0, 25); c.fillStyle = ['#F08DA2', C.blush, '#F08DA2', '#F08DA2', C.blush][k]; c.fill(); c.restore();
  }
  const cp = E.outBack(P(t, 13.3, 13.55), 3); if (cp > 0) { c.beginPath(); c.arc(540, iy, 8 * cp, 0, TAU); c.fillStyle = C.gold; c.fill(); }
  // Wortmarke
  const wf1 = '600 150px Fraunces', wf2 = 'italic 600 150px Fraunces';
  const w1 = lay(c, 'Herz', wf1).total, w2 = lay(c, 'bloom', wf2).total, wx = 540 - (w1 + w2) / 2;
  kin(c, 'Herz', wx, 1100, { align: 'left', font: wf1, color: C.cream, t, t0: 13.25, st: .04, dur: .5, dy: 170, mask: [160, 50], shadow: ['rgba(10,0,4,.45)', 30, 8] });
  kin(c, 'bloom', wx + w1 + 2, 1100, { align: 'left', font: wf2, color: C.blush, t, t0: 13.4, st: .04, dur: .5, dy: 170, mask: [160, 50], shadow: ['rgba(10,0,4,.45)', 30, 8] });
  const tp = E.outCubic(P(t, 13.6, 14.0));
  if (tp > 0) { c.save(); c.globalAlpha = tp; c.translate(0, (1 - tp) * 24); txt(c, 'PERSONALISIERTE GESCHENKE MIT HERZ', 540, 1172, '700 27px Manrope', '#F2C9D0', 'center', 5); c.restore(); }
  // Aufruf
  const bp = E.outBack(P(t, 13.75, 14.1), 2.2);
  if (bp > 0) {
    c.save(); c.translate(540, 1310); c.scale(bp, bp);
    c.shadowColor = 'rgba(10,0,4,.5)'; c.shadowBlur = 40; c.shadowOffsetY = 14;
    rr(c, -290, -58, 580, 116, 58); c.fillStyle = C.cream; c.fill(); c.shadowColor = 'transparent';
    c.save(); rr(c, -290, -58, 580, 116, 58); c.clip();
    const sx = lerp(-560, 560, E.inOutCubic(P(t, 14.25, 14.7)));
    const sg = c.createLinearGradient(sx - 120, 0, sx + 120, 0); sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(.5, 'rgba(255,215,225,.95)'); sg.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = sg; c.save(); c.transform(1, 0, -.35, 1, 0, 0); c.fillRect(-800, -70, 1600, 140); c.restore(); c.restore();
    txt(c, 'Folge Bloomy', -30, 14, '800 42px Manrope', C.wine, 'center', 0);
    const hb = 1 + .14 * Math.max(0, Math.sin((t - 14) * Math.PI * 4));
    c.save(); c.translate(200, -2); c.scale(hb, hb); heartPath(c, 0, 0, 24); c.fillStyle = C.hot; c.fill(); c.restore();
    c.restore();
  }
  const sp = E.outCubic(P(t, 14.0, 14.35));
  if (sp > 0) { c.save(); c.globalAlpha = sp; c.translate(0, (1 - sp) * 20); txt(c, 'SHOP-ERÖFFNUNG · 01.01.2027', 540, 1440, '800 30px Manrope', C.gold, 'center', 5); c.restore(); }
}

/* ================= Schnitt ================= */
function compose(c, t) {
  c.save();
  if (t < 2.4) scene1(c, t);
  else if (t < 2.62) {
    scene1(c, t); const r = E.inQuart(P(t, 2.4, 2.62)) * 2600;
    c.save(); heartPath(c, 540, 990, r); c.clip(); scene2(c, t); c.restore();
    heartPath(c, 540, 990, r); c.strokeStyle = C.cream; c.lineWidth = 14; c.stroke();
  }
  else if (t < 5) scene2(c, t);
  else if (t < 7.8) scene3(c, t);
  else if (t < 8.12) {
    scene3(c, t); const [hx, hy] = HANDLE3, r = E.inCubic(P(t, 7.8, 8.12)) * 2900;
    c.save(); heartPath(c, hx, hy, r, -.5); c.clip(); scene4(c, t); c.restore();
    heartPath(c, hx, hy, r, -.5); c.strokeStyle = C.cream; c.lineWidth = 14; c.stroke();
  }
  else if (t < 10.5) scene4(c, t);
  else if (t < 12.5) scene5(c, t);
  else if (t < 13.0) { scene5(c, t); wipeAt(c, t, 12.5, sceneEnd); }
  else sceneEnd(c, t);
  c.restore();
}

startVideo({
  images: { b1: 'assets/1.jpg', b2: 'assets/2.jpg', b3: 'assets/3.jpg', b4: 'assets/4.jpg', bouquet: '../../web/assets/bouquet.png' },
  fonts: ['italic 700 100px Fraunces', '700 40px OpenSans'],
  init: () => updateTex('Bloomy + Du', '01.01.2027'),
  compose,
  fx: {
    shakes: [[.5, 8], [1.0, 10], [1.5, 13], [2.6, 5], [5.0, 14], [8.0, 7], [10.5, 15], [12.95, 6]],
    blurs: [[2.6, .07], [5.0, .05], [8.0, .04], [10.5, .1], [12.95, .03]],
    blur: t => .14 * (1 - E.outCubic(P(t, 0, .35))) + (t < 2.6 ? .09 * E.inCubic(P(t, 2.1, 2.55)) : 0) + (t < 10.5 ? .1 * E.inCubic(P(t, 10.1, 10.5)) : 0),
    flashes: [[0, 1, .35, '255,255,255'], [2.6, .45, .3, '255,225,232'], [5.0, .4, .25, '255,240,244'], [8.0, .22, .22, '255,235,240'], [10.5, .65, .3, '255,245,240']],
  },
});
