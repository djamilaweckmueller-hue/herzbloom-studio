'use strict';
/* 27.12.2026 – „Diese Tasse ist nur schwarz, solange sie friert.“ (Zaubertasse im Schnee)
   Herzbloom-Schema, 19,2 s, 100 BPM (ein Schlag = 0,6 s). Untertitel wörtlich aus dem Drehbuch in bilder/2026-12-27/README.md.
   Die Personalisierung folgt Djamilas Bildschirmaufnahme vom 26.12.2026 (Tipp-Szene aus dem Herztassen-Video): Vollbild,
   Tasse von vorn, Eingabekarte mit Live-Vorschau, Namen und Datum tippen sich gleichzeitig auf Karte und Tasse ein, Siegel „Dein Unikat“. */
const Z = {
  friert: 1.5, rahmen: 2.7, schnee: 3.0, waerme: 4.2, drei: 5.4, zwei: 6.0, eins: 6.6, still: 7.2, los: 7.8, steckt: 9.0, zu: 9.6,
  dreh: 10.8, blende: [10.60, 10.80], karte: 11.35, mark1: 11.7, tipp1: [12.0, 12.75], mark2: 13.2, tipp2: [13.5, 14.2], siegel: 14.4, weg: 15.6, held: 15.6,
  zauber: 15.75, von: 16.2, folge: 16.3, tap: 17.4, kalt: 18.0, wechsel: 18.84,
};
const NAMEN = 'Lina & Ben', DATUM = '14.02.2024';
const im = (t, a, b) => t >= a && t < b;

schema({
  in: Z.rahmen, out: Z.dreh - .02, d: .44, shots: [],
  caps: [
    [-.6, 'Diese *Tasse*'], [.6, 'ist nur schwarz,'], [Z.friert, 'solange sie *friert*.'], [Z.rahmen, ''],
    [Z.schnee, 'Draußen *Schnee*.'], [Z.waerme, 'Drinnen *Wärme*.'], [Z.drei, '*Drei*.'], [Z.zwei, '*Zwei*.'], [Z.eins, '*Eins*.'], [Z.still, ''],
    [Z.los, 'Und dann *zeigt sich*,'], [Z.steckt, 'was in ihr *steckt*.'], [Z.dreh - .15, ''],
    [Z.zauber, 'Die *Zaubertasse*'], [Z.von, 'Die *Zaubertasse*\nvon *Herzbloom*.'], [18.5, ''],
  ],
  loop: { open: 1.8, at: [424, 1100], size: 150, close: Z.zu, to: [505, 1206], toSize: 92, pulses: [Z.waerme, Z.drei, Z.zwei, Z.eins] },
});

/* ---------- Kamera ---------- */
const kam = (a, b, k) => a.map((v, i) => i === 2 ? Math.exp(lerp(Math.log(v), Math.log(b[i]), k)) : lerp(v, b[i], k));
// Kameras der Welt A: [Mitte x, Mitte y, Vergrößerung, Parallaxe]
const HOOK0 = [1022, 1822, .50, 0], HOOK1 = [1022, 1850, .545, -14], HOOK2 = [1022, 1862, .565, -22];
const KENDE = [985, 1850, .448, 0];
// Kamera in Welt B, bei der die Tasse deckungsgleich mit Welt A steht
const passend = ([x, y, z]) => [868 + (x - 801) / 1.512, 2205 + (y - 2568) / 1.512, z * 1.512, 0];
function kamA(t) {
  if (t < 2.45) return kam(kam(HOOK0, HOOK1, E.outQuart(P(t, -.5, .75))), HOOK2, E.inOutSine(P(t, .5, 2.7)));
  if (t < Z.waerme) { const a = kam([985, 1846, .440, 0], [995, 1846, .462, 34], P(t, 2.7, Z.waerme)); return kam(HOOK2, a, E.inOutCubic(P(t, 2.45, 2.95))); }
  if (t < Z.drei) return kam([842, 1130, .74, -20], [812, 1105, .86, 20], E.outCubic(P(t, Z.waerme, Z.drei)));
  if (t < Z.zwei) return kam([700, 2330, .86, -30], [740, 2310, .92, 10], P(t, Z.drei, Z.zwei));
  if (t < Z.eins) return kam([985, 1860, .440, 0], [985, 1866, .468, 0], P(t, Z.zwei, Z.eins));
  if (t < Z.los) return kam([800, 2080, .66, 0], [800, 2190, .98, 0], E.inOutSine(P(t, Z.eins, Z.los)));
  let c = kam([800, 2190, .98, 0], [800, 1990, .70, 0], E.inOutCubic(P(t, Z.los, 8.75)));
  c = kam(c, KENDE, E.inOutCubic(P(t, 8.55, 9.6)));
  return kam(c, [985, 1850, .464, 0], P(t, 9.6, 10.8));
}
function kamB(t) {
  let c = kam([868, 2105, .70, -12], [868, 2105, .712, 12], P(t, 11.3, Z.weg));
  if (t < 11.4) c = kam(passend(kamA(t)), c, E.inOutCubic(P(t, Z.dreh - .08, 11.32)));
  c = kam(c, [1008, 2022, .655, 0], E.inOutCubic(P(t, Z.held, 16.6)));
  return kam(c, [1008, 2030, .672, 14], P(t, 16.6, DUR));
}
/* ---------- Text auf der Tasse und in der Karte ---------- */
function tippen(t) {
  const blink = Math.floor(t * 3.2) % 2 === 0, o = { l1: 'Name & Name', l2: 'Datum', c1: false, c2: false, s1: false, s2: false, p1: true, p2: true };
  if (im(t, Z.mark1, Z.tipp1[0])) o.s1 = true;
  if (t >= Z.tipp1[0]) { o.l1 = NAMEN.slice(0, Math.ceil(P(t, ...Z.tipp1) * NAMEN.length)); o.p1 = false; o.c1 = t < Z.tipp1[1] + .05 || (t < Z.mark2 && blink); }
  if (im(t, Z.mark2, Z.tipp2[0])) o.s2 = true;
  if (t >= Z.tipp2[0]) { o.l2 = DATUM.slice(0, Math.ceil(P(t, ...Z.tipp2) * DATUM.length)); o.p2 = false; o.c2 = t < Z.tipp2[1] + .05 || (t < Z.siegel + .15 && blink); }
  return o;
}
/* ---------- Drehung ---------- */
const GRAD = Math.PI / 180;
function drehung(t) {
  if (t < Z.dreh - .12) return 0;
  const u = P(t, Z.dreh - .12, 11.72), an = clamp(u / .16);   // kurz anrollen, dann schnell, dann weich stehen bleiben
  let r = 426 * E.outQuart(u) * (an * an * (3 - 2 * an));
  r += 3.2 * Math.sin((t - 12) * 1.7) * P(t, 12, 12.4) * (1 - P(t, 15.2, 15.6));
  r = lerp(r, 360 + 35, E.inOutCubic(P(t, Z.held, 16.75)));
  r += 2.2 * Math.sin((t - 16.75) * 1.5) * P(t, 16.75, 17.3);
  return r * GRAD;
}
/* ---------- alle Regler der Szene zur Zeit t ---------- */
function regler(t) {
  const nah = t > Z.wechsel, tl = nah ? t - DUR : t, fr = frameRect(t);
  const o = { t: tl, camA: kamA(tl), camB: kamB(t), rot: drehung(t) };
  o.ziel = [540, fr.y + fr.h / 2];
  o.welt = nah ? 0 : E.inOutSine(P(t, ...Z.blende));
  // Frieren: Reif wächst, die Tasse zittert
  o.frost = tl < 5 ? .62 + .30 * P(tl, -.2, 1.4) + 1.15 * E.inOutSine(P(tl, Z.friert - .1, 2.6)) : lerp(2.07, -.15, E.inOutSine(P(t, Z.drei - .15, 7.0)));
  if (im(tl, Z.waerme, Z.drei)) o.frost = lerp(2.07, 1.5, P(tl, Z.waerme, Z.drei));
  const zi = (tl < 3 ? pulse(tl + .02, 0, .7) * .9 + .9 * P(tl, 1.35, 1.6) * (1 - P(tl, 2.55, 2.75)) + .25 : im(tl, Z.schnee, Z.waerme) ? .55 * Math.max(0, Math.sin((tl - 3) * 5.2)) : 0);
  o.zit = [Math.sin(tl * 83) * 5.5 * zi, Math.sin(tl * 97 + 1) * 1.8 * zi, Math.sin(tl * 71) * .0045 * zi];
  o.wind = tl < 2.7 && tl > -.7 ? .10 + .9 * Math.exp(-Math.max(0, tl) * 3.2) : .08;
  // Einschenken und Schmelzen
  o.guss = im(t, 4.2, 5.4) ? P(t, 4.2, 4.26) * (1 - E.inCubic(P(t, 5.22, 5.4))) : 0;
  o.kaffee = tl > 3.5 ? .04 + .96 * E.inOutSine(P(t, 4.4, 5.36)) : 0; if (tl < 4.36) o.kaffee = 0;
  o.melt = nah ? 0 : .16 * E.outCubic(P(t, 4.9, 5.3)) + .22 * E.outBack(P(t, Z.drei, Z.drei + .4), 1.2) + .28 * E.outBack(P(t, Z.zwei, Z.zwei + .4), 1.2) + .30 * E.outBack(P(t, Z.eins, Z.eins + .4), 1.2) + .1 * P(t, 7.2, 8.6);
  o.dampf = nah ? 0 : P(t, 4.9, 5.8) * (t < Z.dreh ? .85 : lerp(.85, .34, P(t, Z.dreh, 11.3)) + .5 * P(t, Z.held + .4, 16.8)) * (1 - P(t, Z.kalt, 18.6));
  // Verwandlung
  o.heat = nah ? 0 : .10 * P(t, 7.25, Z.los) + .90 * lerp(E.inOutSine(P(t, Z.los, Z.zu - .1)), P(t, Z.los, Z.zu - .1), .45);
  o.akt = P(t, 7.2, 7.7) * (1 - P(t, 9.5, 10.0));
  o.glut = nah ? 0 : .22 * P(t, 4.3, 5.4) + .25 * (pulse(t, Z.drei, .5) + pulse(t, Z.zwei, .5) + pulse(t, Z.eins, .5)) + .16 * P(t, 5.4, 7) - .1 * P(t, 7.2, 7.4) + .5 * P(t, Z.los, 9.4) + .35 * pulse(t, Z.zu, .7);
  o.gold = nah ? 0 : P(t, Z.los, 9.6);
  o.glanz = im(t, 9.5, 10.6) ? lerp(-1.7, 1.7, P(t, 9.55, 10.5)) : im(t, 14.3, 15.4) ? lerp(-1.7, 1.7, P(t, 14.4, 15.3)) : im(t, 16.9, 18.2) ? lerp(-1.7, 1.7, P(t, 17, 18.1)) : -9;
  o.ringe = pulse(t, Z.dreh + .1, 1.4) * 1.6 + .8 * pulse(t, Z.siegel, .9) + .5 * pulse(t, Z.held, 1.2);
  // Abkühlen für die Schleife: das Schwarz kommt von oben zurück
  if (t > Z.kalt && !nah) { o.heat = lerp(1, -.02, E.inOutSine(P(t, Z.kalt, 18.62))); o.akt = .0; o.glut = 0; }
  // Schneewehe: verdeckt den Wechsel von Welt B zurück zu Bild 1
  const g = t > 10 ? t - DUR : t; if (g > -1 && g < .5) { o.gust = -620 + (g + .36) * 3900; o.gustA = 1 - P(g, .1, .45); }
  return o;
}
/* ---------- Bühne: Szene im Vollbild oder im Rahmen ---------- */
let MISCH, MC;
function buehne(c, t) {
  const R = frameRect(t), k = R.k, n = im(t, Z.dreh - .12, 11.4) ? Math.round(clamp(Math.abs(drehung(t + .011) - drehung(t - .011)) / GRAD / 1.1, 1, 28)) : 1;
  druck(t < Z.dreh + .02 || t > Z.wechsel ? null : tippen(t));
  if (k > .001) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, S.bg0); g.addColorStop(1, S.bg1); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  if (n > 1) for (let i = 0; i < n; i++) { const o = regler(t); o.rot = drehung(t + ((i + .5) / n - .5) * .022); szene(o, R); MC.globalAlpha = 1 / (i + 1); MC.drawImage(GLC, 0, 0); }
  else szene(regler(t), R);
  if (k > .01) { c.save(); c.shadowColor = `rgba(74,15,31,${.24 * k})`; c.shadowBlur = 54; c.shadowOffsetY = 20; rr(c, R.x, R.y, R.w, R.h, R.r); c.fillStyle = S.paper; c.fill(); c.restore(); }
  c.save(); rr(c, R.x, R.y, R.w, R.h, R.r); c.clip(); c.drawImage(n > 1 ? MISCH : GLC, 0, 0); flocken(c, t, R); schnitt(c, t, R); c.restore();
  return R;
}
function schnitt(c, t, R) { for (const t0 of [Z.waerme, Z.drei, Z.zwei, Z.eins]) { const a = .42 * (1 - E.outCubic(P(t, t0, t0 + .2))); if (t >= t0 && a > 0) { c.fillStyle = `rgba(240,246,255,${a})`; c.fillRect(R.x, R.y, R.w, R.h); } } }
/* ---------- Flocken vor der Tasse; mit der Wärme werden sie zu Funken ---------- */
const FL = (() => { const R = rng(27), a = []; for (let i = 0; i < 90; i++) { const z = Math.pow(R(), 2); a.push({ x: R(), y: R(), z, v: .10 + .20 * z, r: 2.2 + 7 * z + (z > .8 ? 34 * (z - .8) / .2 : 0), ph: R() * TAU, f: .5 + R(), a: z > .8 ? .34 : .75 }); } return a; })();
function flocken(c, t0, R) {
  const t = t0 > Z.wechsel ? t0 - DUR : t0, tl = t0 > 10 ? t0 - DUR : t0, wi = tl < 2.7 && tl > -.7 ? Math.exp(-Math.max(0, tl) * 2.6) : 0, go = P(t0, Z.los, 9.4) * (1 - P(t0, 18.3, 18.8)), k = lerp(1, .62, R.k);
  const weg = lerp(1, .5, P(t0, 11, 11.5) * (1 - P(t0, 18, 18.4))); c.save();
  for (const f of FL) {
    const lauf = tl < 3 ? (1 - Math.exp(-Math.max(-.7, tl) * 2.6)) / 2.6 : .3846, x = ((f.x + t * .03 * (1 + f.z) + lauf * 2.6 * (1 + f.z) + Math.sin(t * f.f + f.ph) * .012) % 1.16 + 1.16) % 1.16 - .08;
    const s = go > 0 ? -.55 * go : 1, y = ((f.y + t * f.v * (go > .5 ? -.5 : 1)) % 1.12 + 1.12) % 1.12 - .06;
    const X = R.x + x * R.w, Y = R.y + y * R.h, r = f.r * k; let a = f.a * weg;
    if (f.z > .8 && Math.abs(X - 540) < 330 && R.k < .5) a *= .25;
    if (go > 0) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = a * go * (.45 + .55 * Math.sin(t * 5 * f.f + f.ph)); if (c.globalAlpha > 0) c.drawImage(HEARTSPR.funke, X - r * 1.7, Y - r * 1.7, r * 3.4, r * 3.4); c.globalCompositeOperation = 'source-over'; }
    if (go < 1) { c.globalAlpha = a * (1 - go); if (wi > .03) { const L = r * (1 + 26 * wi * (1 + f.z)); c.save(); c.translate(X, Y); c.rotate(.13); c.drawImage(SOFT2, -L, -r * .8, L * 2, r * 1.6); c.restore(); } else c.drawImage(f.z > .8 ? SOFT2 : SOFT, X - r, Y - r, r * 2, r * 2); }
  }
  c.restore();
}

/* ---------- Piktogramme ---------- */
const kP = S.ground;
function picTasse(c, h, o = {}) {           // Zaubertasse: gerader Henkel rechts, füllt sich von unten rot
  const w = h * .80;
  c.save(); c.strokeStyle = S.ink; c.lineWidth = h * .105; c.beginPath(); c.moveTo(w / 2 - 4, -h * .80); c.bezierCurveTo(w / 2 + h * .46, -h * .86, w / 2 + h * .42, -h * .16, w / 2 - 4, -h * .24); c.stroke(); c.restore();
  const body = () => rr(c, -w / 2, -h, w, h, [h * .05, h * .05, h * .10, h * .10]);
  c.fillStyle = S.ink; body(); c.fill();
  if (o.voll > 0) { c.save(); body(); c.clip(); c.fillStyle = S.red; const y = -h * .90 * o.voll; c.beginPath(); c.moveTo(-w, 4); for (let x = -w / 2; x <= w / 2; x += 6) c.lineTo(x, y + Math.sin(x * .06 + o.t * 9) * 5); c.lineTo(w, 4); c.fill(); c.restore(); }
  c.fillStyle = S.bg0; c.fillRect(-w / 2 + h * .06, -h + h * .07, w - h * .12, h * .035);
  if (o.dampf != null) picSteam(c, 0, -h * 1.08, h * .46, o.dampf, S.red);
}
function rosePic(c, x, y, r, p, col) {
  if (p <= 0) return; const s = E.outBack(p, 2.4); c.save(); c.translate(x, y); c.scale(s, s); c.rotate((1 - p) * -1.6);
  c.fillStyle = col; for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; c.beginPath(); c.arc(Math.cos(a) * r * .52, Math.sin(a) * r * .52, r * .56, 0, TAU); c.fill(); }
  const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40, a = u * 13; pts.push([Math.cos(a) * r * .74 * u, Math.sin(a) * r * .74 * u]); } inkLine(c, pts, r * .13, S.bg0, 1); c.restore();
}
function blatt(c, x0, y0, x1, y1, p) {
  if (p <= 0) return; const mx = (x0 + x1) / 2 + (y1 - y0) * .1; inkLine(c, [[x0, y0], [mx, (y0 + y1) / 2], [x1, y1]], 9, S.ink, p);
  if (p > .5) { const q = E.outBack(P(p, .5, 1), 2); c.save(); c.translate(mx, (y0 + y1) / 2); c.rotate(x1 > x0 ? .5 : -.5); c.scale(q, q); c.fillStyle = S.ink; c.beginPath(); c.ellipse((x1 >= x0 ? 1 : -1) * 20, 0, 21, 10, 0, 0, TAU); c.fill(); c.restore(); }
}
function schneehaufen(c, x, k, t) {         // schmilzt mit jeder Zahl
  if (k <= .02) return; c.save(); c.translate(x, kP); c.scale(1, 1); c.fillStyle = '#FFFFFF'; c.strokeStyle = S.ink; c.lineWidth = 8; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(-190 * (.55 + .45 * k), 0); c.bezierCurveTo(-170 * k, -70 * k, -110, -100 * k, -60, -62 * k); c.bezierCurveTo(-20, -112 * k, 70, -112 * k, 86, -58 * k); c.bezierCurveTo(140, -86 * k, 180 * k, -40 * k, 200 * (.55 + .45 * k), 0); c.fill(); c.stroke(); c.restore();
}
function piktogramme(c, t) {
  if (t < Z.rahmen || t > Z.dreh + .1) return;
  c.save(); const aus = E.inCubic(P(t, Z.dreh - .25, Z.dreh)); c.globalAlpha = 1 - aus; c.translate(0, aus * 60);
  ground(c, t, Z.rahmen + .15, Z.dreh - .3);
  // Draußen Schnee, drinnen Wärme
  const e1 = Z.drei - .24;
  picAt(c, t, Z.schnee + .02, e1, 300, 1330, c => { picSnowflake(c, 0, 0, 96, t * .5); }); picAt(c, t, Z.schnee + .3, e1, 188, 1228, c => picSnowflake(c, 0, 0, 40, -t * .8)); picAt(c, t, Z.schnee + .45, e1, 418, 1232, c => picSnowflake(c, 0, 0, 30, t));
  label(c, t, Z.schnee + .1, e1, 'DRAUSSEN', 300);
  picAt(c, t, Z.waerme + .02, e1, 690, kP, c => picTasse(c, 178, { dampf: t }));
  label(c, t, Z.waerme + .1, e1, 'DRINNEN', 700);
  // Countdown
  const zahlen = [[Z.drei, Z.zwei, '3'], [Z.zwei, Z.eins, '2'], [Z.eins, Z.still + .12, '1']];
  for (const [a, b, z] of zahlen) if (im(t, a, b)) { const p = E.outBack(P(t, a, a + .2), 2.6); c.save(); c.translate(282, 1440); c.scale(p * (1 + .3 * (1 - E.outCubic(P(t, a, a + .3)))), p); c.font = 'italic 700 330px Fraunces'; c.textAlign = 'center'; c.fillStyle = S.red; c.fillText(z, 0, 0); c.restore(); }
  const st = E.outBack(P(t, Z.drei, Z.drei + .3), 1.6) * .3 + E.outBack(P(t, Z.zwei, Z.zwei + .3), 1.6) * .3 + E.outBack(P(t, Z.eins, Z.eins + .3), 1.6) * .3;
  const zit = t > Z.eins ? Math.sin(t * 70) * 3 * (1 - P(t, Z.los, Z.los + .3)) : 0;
  if (t >= Z.drei && t < Z.dreh) {
    const x = lerp(690, 505, E.inOutCubic(P(t, Z.still + .05, Z.los - .1)));
    // Rosen wachsen aus der Tasse
    const o = Z.zu - .1, L = [[-128, -92, 38, '#E8899B', .06], [128, -92, 38, '#E8899B', .12]];
    c.save(); c.translate(x + zit, kP); inkLine(c, [[0, -178], [3, -200], [0, -222]], 9, S.ink, P(t, 8.4, 8.8)); for (const [dx, dy, r, col, d] of L) { blatt(c, dx * .28, -176, dx * .92, -176 + dy + 26, P(t, 8.4 + d, 9.1 + d)); } for (const [dx, dy, r, col, d] of L) rosePic(c, dx, -176 + dy, r, P(t, 9.0 + d * 2, 9.35 + d * 2), col); c.restore();
    picAt(c, t, Z.drei + .02, 1e9, x + zit, kP, c => picTasse(c, 178, { voll: st + .1 * P(t, 7.5, 8), t }));
    schneehaufen(c, x, 1 - .34 * E.outCubic(P(t, Z.drei + .1, Z.drei + .5)) - .33 * E.outCubic(P(t, Z.zwei, Z.zwei + .4)) - .34 * E.outCubic(P(t, Z.eins, Z.eins + .4)), t);
    label(c, t, 9.0, 1e9, 'ROSENSTRAUSS', x);
    if (t > Z.zu) for (const [dx, dy, r, d] of [[-190, -250, 26, 0], [185, -300, 32, .1], [205, -120, 20, .2], [-205, -90, 18, .25]]) { const q = P(t, Z.zu + d, Z.zu + d + .8); if (q > 0 && q < 1) { star4(c, x + dx, kP + dy, r * Math.sin(q * Math.PI), q * 1.4); c.fillStyle = '#D9A44E'; c.fill(); } }
  }
  c.restore();
}
/* ---------- Blütenblätter: brechen bei „steckt“ aus dem Rahmen ---------- */
const BL = (() => { const R = rng(66), a = []; for (let i = 0; i < 46; i++) { const w = -Math.PI / 2 + (R() * 2 - 1) * 1.9, v = 420 + R() * 1150; a.push({ vx: Math.cos(w) * v, vy: Math.sin(w) * v, s: 15 + R() * 24, sp: (R() * 2 - 1) * 5, ph: R() * TAU, d: R() * .12, k: (R() * 3) | 0, x: (R() - .5) * 220, y: (R() - .5) * 200 }); } return a; })();
function blueten(c, t, t0, ox, oy, st = 1, zahl = BL.length) {
  const u0 = t - t0; if (u0 < 0 || u0 > 2.6) return;
  for (const b of BL.slice(0, zahl)) {
    const u = u0 - b.d; if (u <= 0) continue; const ex = (1 - Math.exp(-2.5 * u)) / 2.5, x = ox + b.x * st + b.vx * ex * st + Math.sin(u * 3 + b.ph) * 26, y = oy + b.y * st + b.vy * ex * st + 230 * u * u * .75, a = P(u, 0, .08) * (1 - P(u, 1.5, 2.4)); if (a <= 0) continue;
    c.save(); c.translate(x, y); c.rotate(b.ph + b.sp * u); c.scale(1, .45 + .55 * Math.abs(Math.cos(b.ph + u * 5))); c.globalAlpha = a; c.shadowColor = 'rgba(74,15,31,.22)'; c.shadowBlur = 12; c.shadowOffsetY = 6;
    const s = b.s, g = c.createLinearGradient(0, -s, 0, s); g.addColorStop(0, ['#F9C9D2', '#FFF3E6', '#EE94A8'][b.k]); g.addColorStop(1, ['#E77E97', '#F0D3B8', '#C94A68'][b.k]); c.fillStyle = g;
    c.beginPath(); c.moveTo(0, s); c.bezierCurveTo(-s * 1.05, s * .3, -s * .85, -s, -s * .12, -s * .86); c.quadraticCurveTo(0, -s * .72, s * .12, -s * .86); c.bezierCurveTo(s * .85, -s, s * 1.05, s * .3, 0, s); c.fill(); c.restore();
  }
}

/* ---------- Personalisierung wie in Djamilas Aufnahme ---------- */
function feld(c, x, y, w, h, name, wert, platz, aktiv, car, sel, fertig) {
  txt(c, name, x + 4, y - 16, '800 22px Manrope', '#A0566A', 'left', 4);
  rr(c, x, y, w, h, 20); c.fillStyle = '#FFFFFF'; c.fill(); rr(c, x, y, w, h, 20); c.strokeStyle = aktiv ? '#C2425D' : '#EBC4CC'; c.lineWidth = aktiv ? 4 : 2.5; c.stroke();
  c.save(); c.font = '700 48px Manrope'; c.textBaseline = 'middle'; const s = wert || platz, tw = c.measureText(s).width;
  if (sel) { c.fillStyle = 'rgba(194,66,93,.22)'; c.fillRect(x + 26, y + h / 2 - 30, tw + 8, 60); }
  c.fillStyle = wert ? C.ink : '#B89BA2'; c.fillText(s, x + 30, y + h / 2 + 2); if (car) { c.fillStyle = '#C2425D'; c.fillRect(x + 33 + (wert ? tw : 0), y + h / 2 - 27, 4, 54); } c.restore();
  if (fertig > 0) { const q = E.outBack(fertig, 3); c.save(); c.translate(x + w - 48, y + h / 2); c.scale(q, q); c.beginPath(); c.arc(0, 0, 24, 0, TAU); c.fillStyle = '#C2425D'; c.fill(); c.beginPath(); c.moveTo(-11, 1); c.lineTo(-3, 9); c.lineTo(12, -8); c.strokeStyle = '#fff'; c.lineWidth = 5.5; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); c.restore(); }
}
const KY = 1094;
function karte(c, t) {
  const rein = E.outExpo(P(t, Z.karte, Z.karte + .42)), raus = E.inCubic(P(t, Z.weg - .05, Z.weg + .28)); if (rein <= 0 || raus >= 1) return;
  const y = lerp(2000, KY, rein) + raus * 900, h = 406, tip = tippen(t), blink = Math.floor(t * 3.2) % 2 === 0, a2 = t >= Z.mark2;
  c.save(); c.translate(505, y + 200); c.rotate((1 - rein) * .12 - raus * .08); c.translate(-505, -(y + 200));
  c.shadowColor = 'rgba(12,8,30,.55)'; c.shadowBlur = 60; c.shadowOffsetY = 24; rr(c, 80, y, 850, h, 44); c.fillStyle = '#FFF7F3'; c.fill(); c.shadowColor = 'transparent';
  heartPath(c, 136, y + 56, 15); c.fillStyle = '#C2425D'; c.fill();
  txt(c, 'PERSONALISIEREN', 166, y + 66, '800 25px Manrope', '#7E2235', 'left', 5); txt(c, 'Live-Vorschau', 872, y + 66, '700 24px Manrope', '#B07A86', 'right', 0);
  feld(c, 130, y + 126, 750, 98, 'NAMEN', tip.p1 ? '' : tip.l1, 'Name & Name', !a2, !a2 && (t >= Z.tipp1[0] ? (t < Z.tipp1[1] + .05 || blink) : blink && !tip.s1), tip.s1, P(t, Z.tipp1[1], Z.tipp1[1] + .22));
  feld(c, 130, y + 282, 750, 98, 'DATUM', tip.p2 ? '' : tip.l2, 'TT.MM.JJJJ', a2 && t < Z.siegel, a2 && t < Z.siegel && !tip.s2 && (t < Z.tipp2[1] + .05 || blink), tip.s2, P(t, Z.tipp2[1], Z.tipp2[1] + .22));
  c.restore();
}
function siegel(c, t) {
  const p = P(t, Z.siegel - .16, Z.siegel), q = E.inCubic(P(t, Z.weg - .1, Z.weg + .12)); if (p <= 0 || q >= 1) return;
  const s = lerp(2.6, 1, E.inCubic(p)) * (1 + .12 * pulse(t, Z.siegel, .4)) * (1 - q), x = 838, y = 500;
  c.save(); c.globalAlpha = clamp(p * 2); c.translate(x, y); c.rotate(-.22 + (1 - p) * -.7 + Math.sin(t * 2) * .035); c.scale(s, s);
  c.beginPath(); for (let k = 0; k <= 72; k++) { const a = k / 72 * TAU, r = 104 + 7 * Math.cos(a * 18); k ? c.lineTo(Math.cos(a) * r, Math.sin(a) * r) : c.moveTo(r, 0); } c.closePath();
  c.shadowColor = 'rgba(12,8,30,.5)'; c.shadowBlur = 26; c.shadowOffsetY = 9; const g = c.createLinearGradient(-90, -90, 90, 90); g.addColorStop(0, '#F3D79B'); g.addColorStop(.5, C.gold); g.addColorStop(1, '#CFA057'); c.fillStyle = g; c.fill(); c.shadowColor = 'transparent';
  c.beginPath(); c.arc(0, 0, 84, 0, TAU); c.strokeStyle = 'rgba(74,15,31,.45)'; c.lineWidth = 2; c.setLineDash([5, 6]); c.stroke(); c.setLineDash([]);
  txt(c, 'DEIN', 0, -12, '800 31px Manrope', C.wine, 'center', 4); txt(c, 'UNIKAT', 0, 30, '800 37px Manrope', C.wine, 'center', 2); heartPath(c, 0, 60, 11); c.fillStyle = C.berry; c.fill(); c.restore();
}
function personalisieren(c, t) {
  if (t < Z.dreh || t > Z.weg + .5) return;
  // ruhiger Grund für Überschrift und Karte
  const a = P(t, Z.dreh + .1, 11.5) * (1 - P(t, Z.weg, Z.weg + .35)); let g = c.createLinearGradient(0, 0, 0, 520); g.addColorStop(0, `rgba(12,20,52,${.62 * a})`); g.addColorStop(.62, `rgba(12,20,52,${.34 * a})`); g.addColorStop(1, 'rgba(12,20,52,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 520);
  g = c.createLinearGradient(0, 1050, 0, H); g.addColorStop(0, 'rgba(12,16,44,0)'); g.addColorStop(.5, `rgba(12,16,44,${.42 * a})`); g.addColorStop(1, `rgba(12,16,44,${.62 * a})`); c.fillStyle = g; c.fillRect(0, 1050, W, H - 1050);
  const sh = ['rgba(8,10,34,.6)', 28, 6], aus = { t0: Z.weg - .05, st: .010, dur: .24, dy: -110 };
  kin(c, 'PERSONALISIERBAR', 540, 236, { font: '800 30px Manrope', ls: 12, color: C.blush, t, t0: 11.0, st: .016, dur: .4, dy: 40, mask: [40, 12], out: aus });
  kin(c, 'Mit euren Namen.', 540, 346, { font: '600 104px Fraunces', color: C.cream, t, t0: 11.05, st: .022, dur: .45, dy: 130, mask: [118, 34], shadow: sh, out: { t0: Z.mark2 - .22, st: .006, dur: .2, dy: -120 } });
  kin(c, 'Und eurem Datum.', 540, 346, { font: '600 104px Fraunces', color: C.cream, t, t0: Z.mark2 - .06, st: .016, dur: .38, dy: 130, mask: [118, 34], shadow: sh, out: aus });
  for (const [t0, yy] of [[Z.tipp1[1], 700], [Z.tipp2[1], 806]]) { const p = P(t, t0, t0 + .6); if (p <= 0 || p >= 1) continue; const R = rng(Math.round(t0 * 100)); for (let k = 0; k < 12; k++) { const w = R() * TAU, d = 120 + (60 + R() * 110) * E.outCubic(p); sparkle(c, 540 + Math.cos(w) * d * 1.35, yy + Math.sin(w) * d * .62, (9 + R() * 16) * (1 - p), R() * 3, 1 - p); } }
  if (t > Z.siegel) blueten(c, t, Z.siegel, 838, 500, .42, 16);
  karte(c, t); siegel(c, t);
}
/* ---------- Schluss ---------- */
function schluss(c, t) {
  if (t < Z.held) return; const weg = E.inCubic(P(t, 18.4, 18.64));
  if (t < Z.wechsel) { let g = c.createLinearGradient(0, 1100, 0, 1720); g.addColorStop(0, 'rgba(18,16,46,0)'); g.addColorStop(.45, `rgba(18,16,46,${.55 * P(t, 15.7, 16.1) * (1 - weg)})`); g.addColorStop(1, `rgba(18,16,46,${.30 * P(t, 15.8, 16.3) * (1 - weg)})`); c.fillStyle = g; c.fillRect(0, 1100, W, H - 1100); }
  c.save(); c.translate(0, -weg * 480); followCard(c, t, Z.folge, Z.tap); c.restore();
  c.save(); c.globalAlpha = 1 - weg; endLine(c, t, 16.6, 'SHOP-ERÖFFNUNG · 01.01.2027', 1462, { font: '800 32px Manrope' }); endLine(c, t, 16.85, 'Ab 2 Tassen 10 % sparen', 1532, { pill: S.red, font: '800 30px Manrope', ls: 0 }); c.restore();
}
function compose(c, t) {
  const R = buehne(c, t); S.fullCapY = t < 5 ? 492 : t < Z.von ? 1300 : 1374; S.fullCapSize = t < 5 ? 112 : 100;
  piktogramme(c, t); blueten(c, t, Z.zu, 540, 560); personalisieren(c, t); schluss(c, t);
  captions(c, t);
  const aus = t > Z.zu ? E.inCubic(P(t, Z.dreh - .25, Z.dreh)) : 0; if (aus < 1 && t < 12) { c.save(); c.globalAlpha = 1 - aus; c.translate(0, aus * 60); loopHeart(c, t); c.restore(); }
}
startVideo({
  images: Object.fromEntries([...Object.values(TEXTUREN).map(n => [n, `assets/${n}.${/maske|frost|dampf/.test(n) ? 'png' : 'jpg'}`]), ['strauss', 'assets/strauss.png'], ['avatar', 'assets/avatar.png']]),
  fonts: ['600 100px STIX', 'italic 700 100px Fraunces', 'italic 650 58px Fraunces'],
  init() {
    glInit(); MISCH = mk(W, H); MC = MISCH.getContext('2d');
    const m = HEARTSPR.funke = mk(64, 64), g = m.getContext('2d'), q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,250,238,1)'); q.addColorStop(.16, 'rgba(255,226,170,.9)'); q.addColorStop(.42, 'rgba(255,170,96,.28)'); q.addColorStop(1, 'rgba(255,150,90,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64);
  },
  compose,
  fx: { shakes: [[Z.los, 5], [Z.zu, 9], [Z.siegel, 8]], vign: t => .55 * (1 - layoutK(t)) + .05 },
});
