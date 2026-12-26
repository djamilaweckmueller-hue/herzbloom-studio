'use strict';
/* Herzbloom-Schema: verbindlicher Aufbau aller Videos ab 23.12.2026.
   Vorbild ist das Referenzvideo der Inhaberin (Erklärvideo mit Untertiteln und Piktogrammen).
   Wird nach lib/herzbloom.js geladen. Beschreibung: automation/VIDEO-PROMPT.md, Abschnitt „Schema“.
   Muster: renderer/videos/schema-muster/

   Ablauf:  HOOK im Vollbild  →  ERKLÄR-LAYOUT (Bild oben im Rahmen · Untertitel · Piktogramm auf der Bodenlinie)
            →  SCHLUSS im Vollbild mit Folgen-Karte.

   Einrichten im main.js eines Videos:
     schema({ in: 3.0, out: 16.5, shots: [...], caps: [...], loop: {...} });
     function compose(c, t) {
       stage(c, t);                 // Hintergrund, Rahmen mit Bild (Vollbild ↔ Rahmen)
       ground(c, t, 3.0, 16.3);     // Bodenlinie
       ... Piktogramme mit picAt(...) ...
       captions(c, t);  loopHeart(c, t);  followCard(c, t, 16.8, 17.8);
     }
*/

const S = {
  bg0: '#FBF5F0', bg1: '#F0E3DA',                 // Creme-Verlauf hinter dem Erklär-Layout
  ink: '#21141A', red: '#C41E45', grey: '#A08990', paper: '#FFFDFB',
  keyFull: '#FFB3C4',                              // Schlüsselwort auf Vollbild
  frame: { x: 64, y: 172, w: 952, h: 768, r: 46 },  // Bildrahmen oben
  capX: 505, capY: 1062, capW: 800, capSize: 100,  // Untertitel im Erklär-Layout (etwas links, wegen der Knöpfe rechts)
  fullCapY: 1215, fullCapSize: 104,                // Untertitel auf Vollbild
  ground: 1468, labelY: 1518,                      // Bodenlinie und kleine Beschriftung darunter (über den unteren 20 %)
  badge: [146, 254],                               // Platz des offenen Herzens oben links im Rahmen
};
let LAY = { in: 3, out: 1e9, d: .42 }, SHOTS = [], CAPS = [], LOOP = null;

function schema(o) {
  LAY = { in: o.in ?? 3, out: o.out ?? 1e9, d: o.d ?? .42 };
  SHOTS = o.shots || []; CAPS = o.caps || []; LOOP = o.loop || null;
}

/* ---------- Layout: 0 = Vollbild, 1 = Erklär-Layout ---------- */
function layoutK(t) {
  const h = LAY.d / 2;
  return E.inOutCubic(P(t, LAY.in - h, LAY.in + h)) * (1 - E.inOutCubic(P(t, LAY.out - h, LAY.out + h)));
}
function frameRect(t) {
  const k = layoutK(t), F = S.frame;
  return { x: lerp(0, F.x, k), y: lerp(0, F.y, k), w: lerp(W, F.w, k), h: lerp(H, F.h, k), r: lerp(0, F.r, k), k };
}
// Bild füllt das Rechteck R, Brennpunkt (fx, fy) in Bildpunkten, z = Zoom. Liefert die Abbildung Bild → Bildschirm.
function drawCover(c, img, R, fx, fy, z = 1) {
  const sc = Math.max(R.w / img.width, R.h / img.height) * z;
  let ox = R.x + R.w / 2 - fx * sc, oy = R.y + R.h / 2 - fy * sc;
  ox = clamp(ox, R.x + R.w - img.width * sc, R.x); oy = clamp(oy, R.y + R.h - img.height * sc, R.y);
  c.imageSmoothingQuality = 'high'; c.drawImage(img, ox, oy, img.width * sc, img.height * sc);
  return { ox, oy, sc, at: (ix, iy) => [ox + ix * sc, oy + iy * sc] };
}
function shotAt(t) { let i = 0; for (let k = 0; k < SHOTS.length; k++) if (t >= SHOTS[k].t) i = k; return i; }

// Hintergrund + Rahmen mit dem aktuellen Bild. extra(c, t, m, R) zeichnet Effekte im Bild (wird auf den Rahmen beschnitten).
function stage(c, t, extra) {
  const R = frameRect(t), k = R.k;
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, S.bg0); g.addColorStop(1, S.bg1);
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (k > .01) {
    c.save(); c.shadowColor = `rgba(74,15,31,${.24 * k})`; c.shadowBlur = 54; c.shadowOffsetY = 20;
    rr(c, R.x, R.y, R.w, R.h, R.r); c.fillStyle = S.paper; c.fill(); c.restore();
  }
  const i = shotAt(t), sh = SHOTS[i]; if (!sh) return { R, k };
  const t1 = SHOTS[i + 1] ? SHOTS[i + 1].t : DUR, u = E.inOutSine(P(t, sh.t, t1));
  const f1 = sh.f1 || sh.f0, punch = i > 0 ? 1 + (sh.punch ?? .07) * (1 - E.outCubic(P(t, sh.t, sh.t + .32))) : 1;
  const z = lerp(sh.z0 ?? 1.03, sh.z1 ?? 1.13, u) * punch;
  c.save(); rr(c, R.x, R.y, R.w, R.h, R.r); c.clip();
  const m = drawCover(c, A[sh.img], R, lerp(sh.f0[0], f1[0], u), lerp(sh.f0[1], f1[1], u), z);
  if (extra) extra(c, t, m, R, i);
  // Schnitt-Blitz im Rahmen
  const fl = i > 0 ? .5 * (1 - E.outCubic(P(t, sh.t, sh.t + .22))) : 0;
  if (fl > 0) { c.fillStyle = `rgba(255,248,244,${fl})`; c.fillRect(R.x, R.y, R.w, R.h); }
  // Lesbarkeit der weißen Untertitel im Vollbild
  if (k < .99) {
    const a = 1 - k, sg = c.createLinearGradient(0, 860, 0, 1560);
    sg.addColorStop(0, 'rgba(36,6,14,0)'); sg.addColorStop(.5, `rgba(36,6,14,${.42 * a})`); sg.addColorStop(1, 'rgba(36,6,14,0)');
    c.fillStyle = sg; c.fillRect(0, 860, W, 700);
  }
  c.restore();
  return { R, k, m, shot: i };
}

/* ---------- Untertitel: 1–3 Wörter, Schlüsselwort mit *Sternchen* ---------- */
function capSegs(s) { return s.split(/(\*[^*]+\*)/).filter(Boolean).map(p => p[0] === '*' ? { s: p.slice(1, -1), key: true } : { s: p, key: false }); }
function captions(c, t) {
  let cur = -1; for (let i = 0; i < CAPS.length; i++) if (t >= CAPS[i][0]) cur = i;
  if (cur < 0 || !CAPS[cur][1]) return;
  const t0 = CAPS[cur][0], full = layoutK(t0 + .2) < .5;   // Stil nach dem Layout, in dem der Untertitel beginnt
  const lines = CAPS[cur][1].split('\n').map(capSegs);
  let size = full ? S.fullCapSize : S.capSize;
  c.save(); c.letterSpacing = '-2px';
  const widths = sz => { c.font = `800 ${sz}px Manrope`; return lines.map(L => L.reduce((a, g) => a + c.measureText(g.s).width, 0)); };
  let ws = widths(size); const mw = Math.max(...ws); const maxW = full ? 900 : S.capW;
  if (mw > maxW) { size = Math.floor(size * maxW / mw); ws = widths(size); }
  const p = P(t, t0, t0 + .13), s = lerp(.86, 1, E.outBack(p, 2.4));
  const cx = full ? 540 : S.capX, by = full ? S.fullCapY : S.capY, lh = size * 1.08;
  c.translate(cx, by - size * .34); c.scale(s, s); c.translate(0, size * .34 + (1 - E.outCubic(p)) * 10);
  c.textBaseline = 'alphabetic';
  lines.forEach((L, li) => {
    let x = -ws[li] / 2; const y = (li - (lines.length - 1)) * lh;
    for (const g of L) {
      const w = c.measureText(g.s).width;
      if (full) {
        c.shadowColor = 'rgba(25,3,10,.7)'; c.shadowBlur = 22; c.shadowOffsetY = 5;
        c.lineJoin = 'round'; c.lineWidth = 7; c.strokeStyle = 'rgba(40,6,16,.55)'; c.strokeText(g.s, x, y); c.shadowColor = 'transparent';
        c.fillStyle = g.key ? S.keyFull : '#FFFFFF';
      } else c.fillStyle = g.key ? S.red : S.ink;
      if (g.key) {   // Schlüsselwort federt kurz nach
        const kp = E.outBack(P(t, t0 + .04, t0 + .26), 3), ks = lerp(1.12, 1, kp);
        c.save(); c.translate(x + w / 2, y - size * .34); c.scale(ks, ks); c.fillText(g.s, -w / 2, size * .34); c.restore();
      } else c.fillText(g.s, x, y);
      x += w;
    }
  });
  c.restore();
}

/* ---------- Bodenlinie und Beschriftung ---------- */
function ground(c, t, t0, t1 = 1e9, y = S.ground) {
  const p = E.outCubic(P(t, t0, t0 + .45)), q = E.inCubic(P(t, t1, t1 + .3)); if (p <= 0 || q >= 1) return;
  const R = rng(5 + (Math.floor(t * 8) % 3) * 17);      // „Linien-Kochen“: 8-mal pro Sekunde neu gezittert
  const x1 = lerp(-20, W + 20, p), pts = [];
  for (let x = -20; x <= x1; x += 16) pts.push([x, y + (R() - .5) * 5 + Math.sin(x * .013) * 2.5, 6 + R() * 4]);
  if (pts.length < 2) return;
  c.save(); c.globalAlpha *= 1 - q; c.fillStyle = S.ink; c.beginPath();
  pts.forEach(([x, yy, w], i) => i ? c.lineTo(x, yy - w / 2) : c.moveTo(x, yy - w / 2));
  for (let i = pts.length - 1; i >= 0; i--) c.lineTo(pts[i][0], pts[i][1] + pts[i][2] / 2);
  c.closePath(); c.fill(); c.restore();
}
function label(c, t, t0, t1, text, x, y = S.labelY) {
  const p = E.outCubic(P(t, t0, t0 + .2)), q = P(t, t1, t1 + .12); if (p <= 0 || q >= 1) return;
  txt(c, text, x, y + (1 - p) * 14, '800 27px Manrope', S.grey, 'center', 8, p * (1 - q));
}

/* ---------- Piktogramme: auftauchen, stehen, verschwinden ---------- */
function picPop(t, t0, t1 = 1e9, d = .3) {
  const a = P(t, t0, t0 + d); if (a <= 0) return 0;
  const b = P(t, t1, t1 + .2); if (b >= 1) return 0;
  return E.outBack(a, 2.6) * (1 - E.inCubic(b));
}
// zeichnet fn am Fußpunkt (x, y), federnd skaliert; o.rot, o.sx, o.sy, o.wob (Wackeln)
function picAt(c, t, t0, t1, x, y, fn, o = {}) {
  const s = picPop(t, t0, t1, o.d || .3); if (s <= 0.001) return;
  const a = P(t, t0, t0 + .3), sq = 1 - E.outCubic(a);
  c.save(); c.translate(x, y);
  if (o.rot) c.rotate(o.rot);
  if (o.wob) c.rotate(Math.sin(t * o.wob[1] * TAU) * o.wob[0]);
  c.scale(s * (1 + .14 * sq) * (o.sx || 1), s * (1 - .1 * sq) * (o.sy || 1));
  fn(c); c.restore();
}
// Hand gezeichnete Linie (Punkte), p = 0 … 1 zeichnet sie nach und nach
function inkLine(c, pts, w, col = S.ink, p = 1) {
  if (p <= 0 || pts.length < 2) return;
  let len = 0; for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  c.save(); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round';
  c.setLineDash([len, len + 1]); c.lineDashOffset = len * (1 - clamp(p)); c.stroke(); c.restore();
}
function picRing(c, x, y, r, p, col = S.ink, w = 14, seed = 4) {
  const R = rng(seed), pts = [];
  for (let i = 0; i <= 64; i++) { const a = -Math.PI / 2 + i / 64 * TAU * 1.04; const rr2 = r * (1 + (R() - .5) * .025); pts.push([x + Math.cos(a) * rr2, y + Math.sin(a) * rr2 * .98]); }
  inkLine(c, pts, w, col, p);
}
function picMark(c, x, y, size, ch = '?', col = S.red, t = 0, seed = 1) {
  c.save(); c.translate(x, y); c.rotate(Math.sin(t * 5 + seed) * .07 + (seed % 2 ? .08 : -.06));
  c.font = `800 ${size}px Manrope`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillStyle = col; c.fillText(ch, 0, 0); c.restore();
}
// Zitterlinien „(( ))“ links und rechts eines Objekts
function picShake(c, x, y, h, t, col = S.ink) {
  const on = Math.floor(t * 12) % 2;
  for (const sd of [-1, 1]) for (let k = 0; k < 2; k++) {
    const r = h * (.62 + k * .16 + on * .03), pts = [];
    for (let i = 0; i <= 10; i++) { const a = (-.42 + i / 10 * .84); pts.push([x + sd * Math.cos(a) * r, y + Math.sin(a) * r]); }
    inkLine(c, pts, 7, col, 1);
  }
}

/* ---------- Silhouetten (Fußpunkt = 0,0; h = Höhe) ---------- */
// Geschenkbox; o.lid 0…1 hebt den Deckel an (Spalt, o.eyes = Augen darin), o.lidOff 0…1 lässt ihn wegfliegen
function picGift(c, h, o = {}) {
  const w = h * 1.05, bh = h * .62, lh = h * .17, lw = w * 1.08, bg = o.bg || S.bg0;
  const l = clamp(o.lid || 0, 0, 1.3), off = clamp(o.lidOff || 0), gap = h * .2 * l;
  c.fillStyle = S.ink; rr(c, -w / 2, -bh, w, bh, 8); c.fill();
  c.fillStyle = bg; c.fillRect(-w * .06, -bh + 4, w * .12, bh - 8);
  if (o.eyes && gap > 6 && off < .5) {   // dunkler Spalt mit Augen
    const blink = Math.floor((o.t || 0) * 3.1) % 7 === 0 ? .15 : 1, er = Math.min(gap * .3, h * .032);
    c.fillStyle = S.ink; c.fillRect(-w / 2 + 6, -bh - gap - 2, w - 12, gap + 4);
    c.fillStyle = '#FFFFFF';
    for (const ex of [-.11, .11]) { c.beginPath(); c.ellipse(ex * w + (o.look || 0), -bh - gap / 2, er * .92, er * blink, 0, 0, TAU); c.fill(); }
  }
  if (off >= 1) return;
  c.save(); c.globalAlpha *= 1 - E.inCubic(off);
  c.translate(-w * .06 * l - w * 1.5 * E.inCubic(off), -bh - gap - h * .12 * Math.sin(off * Math.PI)); c.rotate(-.12 * l - 1.2 * off);
  c.fillStyle = S.ink; rr(c, -lw / 2, -lh, lw, lh, 7); c.fill();
  c.fillStyle = bg; c.fillRect(-w * .06, -lh + 4, w * .12, lh - 8);
  c.fillStyle = o.bow || S.ink;
  for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(sd * h * .14, -lh - h * .08, h * .15, h * .085, sd * -.5, 0, TAU); c.fill(); }
  c.beginPath(); c.arc(0, -lh - h * .05, h * .055, 0, TAU); c.fill();
  c.restore();
}
function picMug(c, h, o = {}) {
  const w = h * .74, bg = o.bg || S.bg0, hc = o.handle || S.ink;
  c.save(); c.strokeStyle = hc; c.lineWidth = h * .085; c.lineJoin = 'round';
  heartPath(c, -w / 2 - h * .13, -h * .52, h * .23, -Math.PI / 2); c.stroke(); c.restore();
  c.fillStyle = S.ink; rr(c, -w / 2, -h, w, h, [h * .05, h * .05, h * .12, h * .12]); c.fill();
  c.fillStyle = bg; c.fillRect(-w / 2 + h * .06, -h + h * .07, w - h * .12, h * .035);
  if (o.heart) { c.fillStyle = o.heart; heartPath(c, 0, -h * .48, h * .2); c.fill(); }
  if (o.text) { c.save(); c.font = `800 ${h * .11}px Manrope`; c.textAlign = 'center'; c.fillStyle = bg; c.fillText(o.text, 0, -h * .2); c.restore(); }
  if (o.steam != null) picSteam(c, 0, -h * 1.06, h * .5, o.steam, o.steamCol || S.ink);
}
function picSteam(c, x, y, h, t, col = S.ink) {
  for (let k = -1; k <= 1; k++) {
    const pts = [], ph = t * 3 + k * 1.7;
    for (let i = 0; i <= 14; i++) { const u = i / 14; pts.push([x + k * h * .32 + Math.sin(u * 5 + ph) * h * .1, y - u * h]); }
    inkLine(c, pts, h * .09, col, clamp(.35 + .65 * Math.abs(Math.sin(t * 2 + k))));
  }
}
function picTeddy(c, h, o = {}) {
  const r = h * .24, hy = -h + r, bg = o.bg || S.bg0;
  c.fillStyle = S.ink;
  for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(sd * h * .12, -h * .07, h * .12, h * .1, 0, 0, TAU); c.fill(); }   // Beine
  c.beginPath(); c.ellipse(0, -h * .34, h * .25, h * .3, 0, 0, TAU); c.fill();                                          // Bauch
  // Arme (rechter Arm winkt mit o.wave)
  for (const sd of [-1, 1]) {
    c.save(); c.translate(sd * h * .2, -h * .52); c.rotate(sd * .5 + (sd > 0 ? -(o.wave || 0) : 0));
    c.beginPath(); c.ellipse(0, h * .13, h * .075, h * .16, 0, 0, TAU); c.fill(); c.restore();
  }
  for (const sd of [-1, 1]) { c.beginPath(); c.arc(sd * r * .78, hy - r * .72, r * .42, 0, TAU); c.fill(); }             // Ohren
  c.beginPath(); c.arc(0, hy, r, 0, TAU); c.fill();                                                                      // Kopf
  c.fillStyle = bg;
  c.beginPath(); c.ellipse(0, hy + r * .38, r * .42, r * .3, 0, 0, TAU); c.fill();                                       // Schnauze
  for (const sd of [-1, 1]) { c.beginPath(); c.arc(sd * r * .4, hy - r * .1, r * .1, 0, TAU); c.fill(); }                // Augen
  c.fillStyle = S.ink; c.beginPath(); c.ellipse(0, hy + r * .28, r * .13, r * .09, 0, 0, TAU); c.fill();                 // Nase
  if (o.bow) {
    c.fillStyle = o.bow; c.save(); c.translate(r * .45, hy - r * .95); c.rotate(.35);
    for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(0, 0); c.lineTo(sd * r * .5, -r * .26); c.lineTo(sd * r * .5, r * .26); c.closePath(); c.fill(); }
    c.beginPath(); c.arc(0, 0, r * .12, 0, TAU); c.fill(); c.restore();
  }
}
function picFigure(c, h, o = {}) {
  const r = h * .105; c.fillStyle = o.col || S.ink;
  c.beginPath(); c.arc(0, -h + r, r, 0, TAU); c.fill();
  c.beginPath(); c.moveTo(-h * .12, -h + r * 2.35); c.lineTo(h * .12, -h + r * 2.35); c.lineTo(h * .1, -h * .42); c.lineTo(-h * .1, -h * .42); c.closePath(); c.fill();
  rr(c, -h * .1, -h * .45, h * .085, h * .45, 6); c.fill(); rr(c, h * .015, -h * .45, h * .085, h * .45, 6); c.fill();
}
// Sprechblase, Mitte (x, y); o.tail = [x, y] Spitze, o.dots = Zeit für Tipp-Punkte, o.text = Text
function picBubble(c, x, y, w, hh, o = {}) {
  c.save(); c.fillStyle = o.col || S.ink;
  rr(c, x - w / 2, y - hh / 2, w, hh, hh * .45); c.fill();
  if (o.tail) { c.beginPath(); c.moveTo(x - w * .18, y + hh * .3); c.quadraticCurveTo(x - w * .1, y + hh * .5, o.tail[0], o.tail[1]); c.quadraticCurveTo(x - w * .02, y + hh * .48, x + w * .06, y + hh * .36); c.closePath(); c.fill(); }
  c.fillStyle = o.fg || S.bg0;
  if (o.text) { c.font = `800 ${o.size || hh * .46}px Manrope`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(o.text, x, y + 2); }
  else if (o.dots != null) for (let k = -1; k <= 1; k++) { const a = .35 + .65 * clamp(Math.sin(o.dots * 9 - k * 1.2) * .5 + .5); c.globalAlpha = a; c.beginPath(); c.arc(x + k * hh * .3, y, hh * .1, 0, TAU); c.fill(); }
  c.restore();
}
function picHouse(c, h, o = {}) {
  const w = h * .82, bh = h * .56, bg = o.bg || S.bg0;
  c.fillStyle = S.ink;
  c.fillRect(w * .2, -h * .92, w * .13, h * .25);                               // Schornstein
  c.beginPath(); c.moveTo(-w * .62, -bh + 4); c.lineTo(0, -h); c.lineTo(w * .62, -bh + 4); c.closePath(); c.fill();
  c.fillRect(-w / 2, -bh, w, bh);
  c.fillStyle = bg; rr(c, -w * .13, -bh * .55, w * .26, bh * .55, [w * .13, w * .13, 0, 0]); c.fill();   // Tür
  c.fillStyle = o.heart || S.red; heartPath(c, 0, -h * .7, h * .1); c.fill();   // Herzfenster
}
function picCalendar(c, h, o = {}) {
  const w = h * .84;
  c.save(); c.fillStyle = '#FFFFFF'; c.strokeStyle = S.ink; c.lineWidth = 9;
  rr(c, -w / 2, -h, w, h, 18); c.fill(); c.stroke();
  c.fillStyle = S.ink; rr(c, -w / 2, -h, w, h * .24, [18, 18, 0, 0]); c.fill();
  c.fillStyle = S.bg0; for (const sd of [-1, 1]) { c.beginPath(); c.arc(sd * w * .38, -h + h * .12, h * .03, 0, TAU); c.fill(); }
  if (o.top) { c.font = `800 ${h * .085}px Manrope`; c.letterSpacing = '4px'; c.textAlign = 'center'; c.fillStyle = S.bg0; c.fillText(o.top, 2, -h + h * .155); c.letterSpacing = '0px'; }
  c.font = `800 ${h * (o.size || .21)}px Manrope`; c.letterSpacing = '-2px'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = o.col || S.red;
  c.fillText(o.text || '01.01.', 0, -h * .4);
  c.restore();
  if (o.circle) picRing(c, 0, -h * .4, w * .42, o.circle, S.red, 10, 9);
  if (o.cross) { inkLine(c, [[-w * .32, -h * .62], [w * .32, -h * .14]], 12, S.ink, o.cross * 2); inkLine(c, [[w * .32, -h * .62], [-w * .32, -h * .14]], 12, S.ink, o.cross * 2 - 1); }
}
function picTree(c, h, o = {}) {
  c.fillStyle = S.ink; c.fillRect(-h * .06, -h * .14, h * .12, h * .14);
  [[.14, .62, .38], [.38, .5, .7], [.6, .36, .98]].forEach(([y0, hw, y1]) => { c.beginPath(); c.moveTo(-h * hw, -h * y0); c.lineTo(0, -h * y1); c.lineTo(h * hw, -h * y0); c.closePath(); c.fill(); });
  star4(c, 0, -h * .98, h * .1, 0); c.fillStyle = o.star || S.red; c.fill();
}
function picSnowflake(c, x, y, r, rot = 0, col = S.ink) {
  c.save(); c.translate(x, y); c.rotate(rot); c.strokeStyle = col; c.lineWidth = r * .14; c.lineCap = 'round';
  for (let k = 0; k < 6; k++) { c.rotate(TAU / 6); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -r); c.moveTo(0, -r * .55); c.lineTo(-r * .25, -r * .78); c.moveTo(0, -r * .55); c.lineTo(r * .25, -r * .78); c.stroke(); }
  c.restore();
}
function picWaves(c, x0, x1, y, t, col = S.ink, amp = 14) {
  for (let k = 0; k < 2; k++) {
    const pts = []; for (let x = x0; x <= x1; x += 12) pts.push([x, y + k * 34 + Math.sin(x * .025 + t * 4 + k) * amp]);
    inkLine(c, pts, 9 - k * 2, col, 1);
  }
}
function picDrop(c, x, y, s, col = S.ink) {
  c.save(); c.fillStyle = col; c.beginPath(); c.moveTo(x, y - s); c.bezierCurveTo(x + s * .15, y - s * .55, x + s * .6, y - s * .2, x + s * .6, y + s * .15);
  c.arc(x, y + s * .15, s * .6, 0, Math.PI); c.bezierCurveTo(x - s * .6, y - s * .2, x - s * .15, y - s * .55, x, y - s); c.fill(); c.restore();
}
function picPuzzle(c, h, col = S.ink) {
  const s = h * .78; c.save(); c.translate(0, -h * .5); c.fillStyle = col; c.beginPath();
  c.moveTo(-s / 2, -s / 2); c.lineTo(-s * .12, -s / 2); c.arc(0, -s / 2, s * .14, Math.PI, 0); c.lineTo(s / 2, -s / 2);
  c.lineTo(s / 2, -s * .12); c.arc(s / 2, 0, s * .14, -Math.PI / 2, Math.PI / 2); c.lineTo(s / 2, s / 2);
  c.lineTo(-s / 2, s / 2); c.lineTo(-s / 2, s * .12); c.arc(-s / 2, 0, s * .14, Math.PI / 2, -Math.PI / 2, true); c.closePath(); c.fill(); c.restore();
}
// Handy wie im Referenzvideo: Rahmen mit Zeilen; o.lines = ['Zeile', …], o.tags = {Index: 'Text in Rot'}
function picPhone(c, h, o = {}) {
  const w = h * .52;
  c.save(); c.fillStyle = '#FFFFFF'; c.strokeStyle = S.ink; c.lineWidth = 10;
  rr(c, -w / 2, -h, w, h, w * .16); c.fill(); c.stroke();
  c.fillStyle = S.ink; rr(c, -w * .16, -h + h * .035, w * .32, h * .035, h * .02); c.fill();
  if (o.title) { c.font = `800 ${h * .045}px Manrope`; c.letterSpacing = '2px'; c.textAlign = 'left'; c.fillText(o.title, -w * .38, -h * .8); c.letterSpacing = '0px'; }
  (o.lines || []).forEach((L, i) => {
    const y = -h * .72 + i * h * .1, p = clamp((o.p ?? 1) * (o.lines.length + 1) - i);
    if (p <= 0) return;
    c.fillStyle = S.ink; rr(c, -w * .38, y, w * .76 * p, h * .045, h * .02); c.fill();
    if (o.tags && o.tags[i] && p >= 1) { c.fillStyle = S.red; rr(c, -w * .1, y - h * .004, w * .42, h * .053, h * .026); c.fill();
      c.font = `800 ${h * .03}px Manrope`; c.fillStyle = '#FFFFFF'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(o.tags[i], w * .11, y + h * .023); c.textBaseline = 'alphabetic'; }
  });
  c.restore();
}
function picFirework(c, x, y, r, p, col = S.red, n = 12) {
  if (p <= 0 || p >= 1) return;
  for (let k = 0; k < n; k++) {
    const a = k / n * TAU, r0 = r * E.outCubic(clamp(p * 1.4 - .35)), r1 = r * E.outCubic(clamp(p * 1.4));
    inkLine(c, [[x + Math.cos(a) * r0, y + Math.sin(a) * r0], [x + Math.cos(a) * r1, y + Math.sin(a) * r1]], 9, k % 2 ? col : S.ink, 1);
  }
}

/* ---------- das offene Herz: läuft mit, solange die Frage offen ist, und schließt sich bei der Antwort ---------- */
// schema({ loop: { open: 2.5, at: [540, 980], size: 230, close: 12.0, to: [330, 1150], toSize: 120, pulses: [5.5, 8.5] } })
// Wahlweise: flug = so viele Sekunden vor close fliegt das Herz los (sonst .45), raus = so lange bleibt es danach stehen (sonst 1.0)
const LOOPBURST = (() => { const R = rng(91), a = []; for (let i = 0; i < 14; i++) a.push({ ang: i / 14 * TAU + R() * .3, v: 260 + R() * 260, s: 18 + R() * 22, k: ['hot', 'red', 'rose', 'blush'][(R() * 4) | 0] }); return a; })();
function loopHeart(c, t) {
  const L = LOOP; if (!L || t < L.open) return;
  const m = E.inOutCubic(P(t, LAY.in - .22, LAY.in + .22));
  const f = L.close ? E.inOutCubic(P(t, L.close - (L.flug ?? .45), L.close - (L.flug ?? .45) + .4)) : 0;
  const closeP = L.close ? E.inOutCubic(P(t, L.close, L.close + .22)) : 0;
  const fill = L.close ? E.outCubic(P(t, L.close + .1, L.close + .35)) : 0;
  const gone = L.close ? E.inCubic(P(t, L.close + (L.raus ?? 1.0), L.close + (L.raus ?? 1.0) + .3)) : 0;
  if (gone >= 1) return;
  let pu = 0; for (const tp of (L.pulses || [])) pu += pulse(t, tp, .45);
  let x = lerp(L.at[0], S.badge[0], m), y = lerp(L.at[1], S.badge[1], m), s = lerp(L.size, 38, m);
  x = lerp(x, L.to[0], f); y = lerp(y, L.to[1], f); s = lerp(s, L.toSize || 110, f);
  s *= (1 + .35 * pu + .25 * pulse(t, L.close || 1e9, .5)) * (1 - gone) * (1 + .03 * Math.sin(t * 5));
  const draw = E.outCubic(P(t, L.open, L.open + .55)) * .78;
  const badge = m * (1 - f) * (1 - gone);
  if (badge > .01) {
    c.save(); c.globalAlpha *= badge; c.shadowColor = 'rgba(74,15,31,.3)'; c.shadowBlur = 22; c.shadowOffsetY = 6;
    c.beginPath(); c.arc(x, y + s * .05, s * 1.55, 0, TAU); c.fillStyle = S.paper; c.fill(); c.restore();
  }
  heartStroke(c, x, y, s, lerp(draw, 1, closeP), S.red, lerp(lerp(17, 8, m), 14, f), 3, Math.sin(t * 2.2) * .06);
  if (fill > 0) { c.save(); c.globalAlpha *= fill * (1 - gone); heartPath(c, x, y, s); c.fillStyle = S.red; c.fill(); c.restore(); }
  if (L.close && t > L.close) {
    const u = t - L.close;
    if (u < 1.3) for (const b of LOOPBURST) { const ex = (1 - Math.exp(-3.4 * u)) / 3.4; hearts(c, [{ x: x + Math.cos(b.ang) * b.v * ex, y: y + Math.sin(b.ang) * b.v * ex + 80 * u * u, s: b.s * E.outBack(P(u, 0, .2), 2.4), k: b.k, a: 1 - P(u, .7, 1.25), r: b.ang }]); }
  }
}

/* ---------- Schluss: Folgen-Karte und kleine Zeilen ---------- */
// o.sub = zweite Zeile (z. B. „Shop-Eröffnung · 01.01.2027“); Bild A.avatar = logo/export/Herzbloom_Profilbild.png
function followCard(c, t, t0, tTap, o = {}) {
  const p = E.outBack(P(t, t0, t0 + .5), 1.5); if (p <= 0) return;
  const w = 800, h = 196, x = 540 - w / 2, y = lerp(-260, o.y ?? 210, p);
  c.save(); c.shadowColor = 'rgba(30,4,12,.38)'; c.shadowBlur = 40; c.shadowOffsetY = 14;
  rr(c, x, y, w, h, 40); c.fillStyle = '#FFFFFF'; c.fill(); c.restore();
  const ax = x + 108, ay = y + h / 2;
  if (A.avatar) { c.save(); c.beginPath(); c.arc(ax, ay, 66, 0, TAU); c.clip(); c.drawImage(A.avatar, ax - 66, ay - 66, 132, 132); c.restore(); }
  txt(c, o.name || 'Herzbloom', x + 196, y + 92, 'italic 650 58px Fraunces', S.ink, 'left');
  txt(c, o.sub || 'Shop-Eröffnung · 01.01.2027', x + 198, y + 140, '700 27px Manrope', S.grey, 'left');
  const tapped = t >= tTap, bp2 = pulse(t, tTap, .35), bx = x + w - 128, by = y + h / 2;
  const bs = 1 - .12 * bp2 + .06 * pulse(t, tTap + .12, .4);
  c.save(); c.translate(bx, by); c.scale(bs, bs);
  rr(c, -100, -38, 200, 76, 38); c.fillStyle = tapped ? '#EFE5E7' : S.red; c.fill();
  c.font = '800 32px Manrope'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = tapped ? S.ink : '#FFFFFF';
  c.fillText(tapped ? (o.done || 'Gefolgt ✓') : (o.btn || 'Folgen'), 0, 2); c.restore();
  if (t >= tTap - .25 && t < tTap + .5) {     // Finger-Tipp
    const u = P(t, tTap - .25, tTap), v = P(t, tTap, tTap + .5);
    c.save(); c.globalAlpha = (1 - v) * .9; c.fillStyle = 'rgba(255,255,255,.85)'; c.strokeStyle = 'rgba(33,20,26,.35)'; c.lineWidth = 4;
    c.beginPath(); c.arc(bx + 30 * (1 - u), by + 30 * (1 - u), 34 - 8 * E.outCubic(u), 0, TAU); c.fill(); c.stroke();
    if (v > 0) { c.globalAlpha = (1 - v) * .6; c.beginPath(); c.arc(bx, by, 40 + 90 * E.outCubic(v), 0, TAU); c.strokeStyle = '#FFFFFF'; c.lineWidth = 6; c.stroke(); }
    c.restore();
  }
}
// kleine Zeile im Vollbild-Schluss, z. B. „SHOP-ERÖFFNUNG · 01.01.2027“ (o.pill: als Pille hinterlegt)
function endLine(c, t, t0, text, y, o = {}) {
  const p = E.outCubic(P(t, t0, t0 + .3)); if (p <= 0) return;
  c.save(); c.globalAlpha *= p; c.translate(540, y + (1 - p) * 20);
  c.font = o.font || '800 30px Manrope'; c.letterSpacing = (o.ls ?? 6) + 'px';
  const w = c.measureText(text).width;
  if (o.pill) { rr(c, -w / 2 - 34, -32, w + 68, 64, 32); c.fillStyle = o.pill; c.fill(); }
  else { c.shadowColor = 'rgba(25,3,10,.7)'; c.shadowBlur = 16; c.shadowOffsetY = 3; }
  c.fillStyle = o.col || '#FFFFFF'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, (o.ls ?? 6) / 2, 2); c.restore();
}
