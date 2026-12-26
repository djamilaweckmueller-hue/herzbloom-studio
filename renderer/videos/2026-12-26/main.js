'use strict';
/* Herzbloom-Schema · 26.12.2026 · „Blöde schwarze Tasse“ (Lina und Ben, Zaubertasse)
   Hook (Satz der Inhaberin): „Sie denkt auch, das ist einfach eine blöde schwarze Tasse.“ Linas Gedankenblase zeigt die beleidigte Tasse,
   die Kamera taucht durch die Blase auf die echte Tasse. Das offene Herz auf der Tasse bleibt offen, bis Rosen, Namen und Datum da sind.
   Antwort in der Umarmung: „Blöde Tasse? Von wegen!“ (die Tasse in der Blase blüht auf, das Herz schließt sich).
   Takt 109 BPM: ein Schlag = 0,55 s, 33 Schläge = 18,15 s. Die Bilder im Rahmen kommen als gerechnete Szene aus gl.js. */

/* ---------- Zeitplan (Sekunden) – audio.py benutzt dieselben Zahlen ---------- */
const Z = {
  bloede: 1.62, da: 1.88, offen: 2.32, ben: 3.12, rahmen: 3.30, kakao: 4.40, warte: 5.50, fleck: 5.95, rosen: 6.60, ueberall: 7.45,
  namen: 8.80, tippN: 9.62, dN: .075, tag: 11.00, tippD: 11.12, dD: .07, begann: 11.90, umarmt: 13.20, wegen: 14.30, ende1: 15.40, karte: 15.50, tipp: 16.60, kalt: 16.90, wisch: 17.88, ende: 18.15,
};
const G = S.ground, DREH = 82 / 180 * Math.PI, NAME = 'Lina & Ben', DATUM = '14.02.2025';
schema({
  in: Z.rahmen, out: Z.umarmt, d: .42, shots: [{ t: 0, img: 'szene', f0: [540, 960], z0: 1, z1: 1 }],
  caps: [
    [-.3, 'Sie denkt *auch*,\ndas ist einfach'], [Z.bloede - .04, ''], [Z.da - .05, 'eine *blöde*\n*schwarze* Tasse.'], [Z.ben - .02, ''],
    [Z.rahmen + .13, 'Ben *grinst* nur.'], [Z.kakao, 'Und holt *Kakao*.'], [Z.warte, '*Warte* …'], [Z.rosen, '*Rosen*.'], [Z.ueberall, 'Überall *Rosen*.'],
    [Z.namen, 'Und ihre *Namen*.'], [Z.tag, 'Und der *Tag*,'], [Z.begann, 'an dem alles *begann*.'],
    [Z.umarmt, '*Blöde* Tasse?'], [Z.wegen, 'Von *wegen*!'], [Z.ende1, 'Wem schenkst *du* sie?'],
  ],
  loop: { open: Z.offen, at: [540, 1112], size: 150, close: Z.wegen, flug: 1.02, raus: .75, to: [540, 775], toSize: 118, pulses: [Z.kakao, Z.rosen, Z.tippN + .8] },
});
const sm = (t, a, b) => { const x = P(t, a, b); return x * x * (3 - 2 * x); };
const getippt = (t, t0, d, s) => clamp(Math.floor((t - t0) / d) + 1, 0, s.length);

/* ================= Kamera: Bildpunkt c (0…1) liegt auf Bildschirmpunkt scr, Zoom z. Rand wird nie sichtbar. ================= */
let NOTIG = [0, H];   // sichtbarer Streifen der Szene (im Rahmen nur ein Teil), dort darf kein Bildrand erscheinen
function cam(c, scr, z, o = {}) {
  z = Math.max(1.0, z); const kl = (s, k, n, a, b) => clamp(s, b - (1 - k) * z * n, a + k * z * n);
  return Object.assign({ c, scr: [kl(scr[0], c[0], W, 0, W), kl(scr[1], c[1], H, NOTIG[0], NOTIG[1])], z }, o);
}
function sichtbar(t) { const R = frameRect(t), hh = R.h / Math.max(R.w / W, R.h / H) / 2, m = clamp(fokusY(t), hh, H - hh); return [m - hh, m + hh]; }
const M1 = [.486, .673], LINA = [.312, .372], BEN = [.765, .372], M3 = [.4495, .5185], M4 = [.473, .716];
const nat = (c, z = 1) => [c[0] * W, c[1] * H];
let KAM = null; const ort = (x, y) => [KAM.scr[0] + (x - KAM.c[0]) * KAM.z * W, KAM.scr[1] + (y - KAM.c[1]) * KAM.z * H];   // Bildpunkt -> Szene
// Tassenkörper in Bild 3: (s, v) -> Bildpunkt
function punkt3(s, v) { const g = GEO[3], k = Math.sqrt(Math.max(0, 1 - s * s)), a = g[6] + g[7] * k, b = g[8] + g[9] * k, y = a + (b - a) * v, u = (y - g[0]) / (g[1] - g[0]), l = lerp(g[2], g[3], u), r = lerp(g[4], g[5], u); return [((l + r) / 2 + s * (r - l) / 2) / 1882, y / 3344]; }

/* ---------- Szene 1: Küchentisch. Linas Blick mit Gedankenblase, Sturz auf die Tasse, Schwenk zu Bens Grinsen ---------- */
function szene1(t) {
  const at = Math.sin(t * 1.7) * .002, q = E.inOutCubic(P(t, Z.bloede - .08, Z.da)), b = E.inOutCubic(P(t, Z.ben - .07, Z.ben + .17)), v = P(t, Z.ben, Z.kakao), knips = E.outCubic(P(t, 3.85, 3.99));
  // Lina oben links, die Tasse unter dem Text -> Tasse groß in der Mitte -> Ben
  const zL = lerp(1.34, 1.60, 1 - Math.pow(1 - P(t, 0, Z.bloede), 1.7)), zT = 1.98 + .10 * P(t, Z.da, Z.ben) + .13 * pulse(t, Z.da - .03, .36) + .10 * E.outQuint(P(t, 2.34, 2.52)), zB = lerp(1.92, 2.16, E.inOutSine(v)) * (1 + .24 * knips);
  const c0 = mixP(mixP(LINA, M1, q), BEN, b), scr = mixP(mixP([lerp(450, 440, P(t, 0, Z.bloede)), 650], [540, 1090], q), [596, 640 - 40 * knips], b);
  const k = cam(c0, scr, lerp(lerp(zL, zT, q), zB, b), { par: [lerp(lerp(lerp(.013, -.006, E.outCubic(P(t, 0, 1.4))), .010 * (.5 - P(t, Z.da, Z.ben)), q), .010 * (.5 - v), b), lerp(.003, 0, q)], dol: .045 * q });
  // kleine Kopfbewegungen: Lina legt den Kopf schief, Ben nickt grinsend. An den Gesichtern selbst ändert sich nichts
  const li = .040 * E.outBack(P(t, .30, .72), 2) - .055 * E.inOutSine(P(t, .95, 1.35)), be = -.040 * E.outBack(P(t, 3.42, 3.75), 2.4) + .028 * E.outBack(P(t, 3.95, 4.2), 2);
  k.puppen = [{ x: .27, y: .44, r: .36, a: li + at, dy: -.0015 * Math.sin(t * 2.1) }, { x: .80, y: .43, r: .33, a: be - at, dy: -.0015 * Math.sin(t * 2 + 1) + .004 * pulse(t, 3.45, .5) }];
  // Lichtstreif über das Schwarz
  const g = P(t, 1.95, 2.95); if (g > 0 && g < 1) k.glanz = [lerp(-1.5, 1.5, E.inOutSine(g)), .20, .35, .30 * Math.sin(Math.PI * g)];
  KAM = k; foto(1, Object.assign({ t }, k)); return {};
}
const mixP = (a, b, q) => [lerp(a[0], b[0], q), lerp(a[1], b[1], q)];

/* ---------- Szene 2: Ben gießt Kakao ein, die Kamera sinkt mit dem Strahl ---------- */
function szene2(t) {
  const p = P(t, Z.kakao, Z.warte), q = E.inOutSine(p);
  const k = cam([lerp(.60, .50, q), lerp(.455, .625, q)], [540, 640], lerp(1.18, 1.62, E.inOutSine(P(t, 4.3, 5.6))), { par: [lerp(-.014, .012, p), lerp(.006, -.004, p)], dol: .05, strom: 1, dampf: [.485, .605, .17, .20], dampfA: lerp(.35, .9, p), licht: .6 });
  k.puppen = [{ x: .27, y: .45, r: .34, a: .012 * Math.sin(t * 3), dy: .003 * Math.sin(t * 2.4) }, { x: .70, y: .30, r: .33, a: .014 * Math.sin(t * 2.2 + 1), dy: .002 * Math.sin(t * 3) }];
  KAM = k; foto(2, Object.assign({ t }, k)); return {};
}

/* ---------- Szene 3: Die Tasse wird warm. Erst eine Rose, dann alle, dann Namen und Datum ---------- */
const FLECK = [.0, .415];
function dreh(t) { if (t < Z.ende1) return DREH * E.inOutCubic(P(t, Z.namen - .02, 9.62)); return DREH * (1 - E.inOutCubic(P(t, 16.90, 17.60))); }
function szene3(t) {
  let k, o = {}; const zit = sm(t, 5.7, 6.55) * (t < Z.rosen ? 1 : 0);
  if (t < Z.rosen) { const p = P(t, Z.warte, Z.rosen); k = cam([M3[0], lerp(.500, .497, p)], [540 + Math.sin(t * 71) * 2.2 * zit, 640 + Math.cos(t * 83) * 2.2 * zit], lerp(1.16, 1.40, E.inOutSine(p)), { par: [lerp(.012, -.004, p), 0] });
    const f = lerp(-.12, .085, E.outCubic(P(t, Z.fleck, 6.5))) + .006 * Math.sin(t * 19) * P(t, Z.fleck, 6.2); Object.assign(k, { front: 0, fleck: [...FLECK, Math.max(.0001, f + .12) > .001 ? f : 0], glut: 1.25 }); if (f <= 0) k.fleck = [0, 0, 0]; }
  else if (t < Z.ende1) {
    const a = E.outCubic(P(t, Z.rosen, Z.rosen + .5)), b = E.inOutCubic(P(t, Z.namen - .05, 9.7)), h = P(t, 9.7, Z.umarmt);
    k = cam([M3[0], lerp(lerp(.500, .5185, a), .505, b)], [540, 640], lerp(lerp(1.40, 1.04, a) + .07 * P(t, 7.1, 8.8), lerp(1.26, 1.36, h), b), { par: [.016 * Math.sin((t - 6.6) * 1.35) * (1 - b * .6), .004 * Math.sin(t)] });
    const fr = E.inOutSine(P(t, Z.rosen - .03, 7.55)); Object.assign(k, { front: 1.25 * fr, fleck: [...FLECK, lerp(.085, .62, E.outCubic(P(t, Z.rosen, 7.4)))], glut: 1.3 * (1 - sm(t, 7.3, 7.7)) });
  } else {
    const kalt = E.inOutSine(P(t, Z.kalt, 17.75)); k = cam(M3, nat(M3), lerp(1.10, 1.0, E.outCubic(P(t, Z.ende1, 16.15))) + .004 * Math.sin(t), { par: [.010 * Math.sin((t - Z.ende1) * 1.2) * (1 - sm(t, 17.15, 17.85)), 0] });
    Object.assign(k, { front: lerp(1.25, -.35, kalt), glut: .55 * Math.sin(Math.PI * kalt) });
  }
  k.rot = dreh(t); k.hkZeig = k.rot > .004 ? 1 : 0; k.tasse = 1;
  Object.assign(k, { dampf: [.45, .315, .20, .30], dampfA: t < Z.ende1 ? .95 : .55 * (1 - .8 * sm(t, 16.95, 17.75)), n: 0 });
  KAM = k; foto(3, Object.assign({ t }, k)); return {};
}

/* ---------- Szene 4: Umarmung ---------- */
function szene4(t) {
  const p = E.outCubic(P(t, Z.umarmt - .1, 13.9)), w = P(t, Z.umarmt, Z.ende1);
  const k = cam([.50, .30], nat([.50, .30]), lerp(1.42, 1.0, p) + .035 * E.inOutSine(P(t, 13.8, 15.5)), { par: [lerp(.014, -.010, w), .004], dol: -.04 * (1 - p), dampf: [.475, .565, .13, .16], dampfA: .8, licht: .5 + 1.2 * Math.exp(-(t - Z.umarmt) * 3), strahlen: .16 });
  const wi = Math.sin((t - Z.umarmt) * 5.2) * Math.exp(-(t - Z.umarmt) * .55); k.puppen = [{ x: .47, y: .30, r: .62, a: .022 * wi, dx: .006 * wi, dy: -.004 * Math.abs(wi) }];
  KAM = k; foto(4, Object.assign({ t }, k)); return {};
}

/* ================= Teilchen über der Szene (2D, in Szenen-Koordinaten) ================= */
const FUNK = (() => { const R = rng(35), a = []; for (let i = 0; i < 90; i++) a.push({ a: R() * TAU, v: .3 + R() * R() * 1.2, r: 5 + Math.pow(R(), 3) * 22, ph: R() * TAU, tw: 4 + R() * 9, d: R() * .75, up: 60 + R() * 240, s: R() * 2 - 1, vv: R() }); return a; })();
const BLATT = (() => { const R = rng(77), a = []; for (let i = 0; i < 46; i++) a.push({ a: -Math.PI / 2 + (R() * 2 - 1) * 1.5, v: 500 + R() * 900, s: 16 + R() * 26, sp: (R() * 2 - 1) * 5, ph: R() * TAU, k: ['#F58E9C', '#EE7687', '#FFE6D8', '#FBB9B4'][(R() * 4) | 0], d: R() * .22, z: R() }); return a; })();
const HERZ = (() => { const R = rng(19), a = []; for (let i = 0; i < 26; i++) a.push({ x: R(), d: R() * 1.1, s: 14 + R() * 30, v: 260 + R() * 260, k: ['hot', 'red', 'rose', 'blush'][(R() * 4) | 0], ph: R() * TAU }); return a; })();
function blatt(c, x, y, s, rot, kipp, col, a) { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(rot); c.scale(1, kipp); c.beginPath(); c.moveTo(0, -s); c.bezierCurveTo(s * .9, -s * .8, s * .8, s * .6, 0, s); c.bezierCurveTo(-s * .8, s * .6, -s * .9, -s * .8, 0, -s); const g = c.createLinearGradient(0, -s, 0, s); g.addColorStop(0, '#FFF3EE'); g.addColorStop(.35, col); g.addColorStop(1, '#D2495C'); c.fillStyle = g; c.fill(); c.restore(); }
function licht(c, x, y, r, a, col = '255,196,130') { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = a; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,246,230,1)`); g.addColorStop(.18, `rgba(${col},.75)`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.restore(); }
function teilchen(c, t) {
  if (t >= Z.fleck && t < Z.rosen) { const [x, y] = ort(...punkt3(...FLECK)), p = sm(t, Z.fleck, 6.4); licht(c, x, y, 190 + 60 * p, .30 * p * (1 + .15 * Math.sin(t * 21)));
    for (let i = 0; i < 18; i++) { const f = FUNK[i], u = ((t - Z.fleck) * (.6 + f.v * .5) + f.d) % 1; licht(c, x + Math.cos(f.a) * (40 + 90 * u), y + Math.sin(f.a) * (40 + 60 * u) - 90 * u, f.r * .8, p * Math.sin(Math.PI * u)); } }
  if (t >= Z.rosen && t < Z.namen + .9) {
    const u = t - Z.rosen, zoom = KAM.z / 1.1;
    // Funken laufen mit der Wärmefront die Tasse hinauf
    for (const f of FUNK) { const st = f.vv * .85, w = u - st; if (w < 0 || w > 1.1) continue; const [x, y] = ort(...punkt3(f.s * .96, 1 - f.vv)); licht(c, x + Math.sin(w * 4 + f.ph) * 22, y - f.up * w, f.r * zoom * 1.25, Math.sin(Math.PI * P(w, 0, 1.1)) * (.55 + .45 * Math.sin(t * f.tw * 3 + f.ph)) * .95); }
    const [ox, oy] = ort(.4495, .325);
    for (const b of BLATT) { const w = u - .10 - b.d; if (w < 0) continue; const ex = (1 - Math.exp(-2.1 * w)) / 2.1, x = ox + Math.cos(b.a) * b.v * ex + Math.sin(w * 2.4 + b.ph) * 34, y = oy + Math.sin(b.a) * b.v * .62 * ex + 210 * w * w; blatt(c, x, y, b.s * (.7 + .8 * b.z), b.ph + b.sp * w, .35 + .65 * Math.abs(Math.cos(w * 3.4 + b.ph)), b.k, clamp(w * 8) * (1 - sm(w, 1.7, 2.3))); }
  }
  // Funkeln, wenn Name und Datum fertig getippt sind
  for (const [t0, v, br] of [[Z.tippN + Z.dN * 10, .33, .42], [Z.tippD + Z.dD * 10, .67, .46]]) { const u = t - t0; if (u < 0 || u > .8) continue; [[-1, -.5], [.9, -.8], [1.05, .5], [-.8, .7]].forEach(([a, b], i) => { const w = P(u, i * .06, i * .06 + .5), [x, y] = ort(...punkt3(-.14 + a * br, v + b * .11)); sparkle(c, x, y, 30 * Math.sin(Math.PI * w), w * 1.2, Math.sin(Math.PI * w)); }); }
  if (t >= Z.umarmt - .02 && t < Z.ende1) for (const h of HERZ) { const u = (t - Z.umarmt - h.d * .8); if (u < 0) continue; const x = 60 + h.x * 960 + Math.sin(u * 2.6 + h.ph) * 34, y = 1120 - h.v * u * 1.15 - 80 * h.x; hearts(c, [{ x, y, s: h.s * E.outBack(P(u, 0, .25), 2), k: h.k, a: .92 * (1 - sm(u, .95, 1.4)) * sm(y, 610, 720), r: Math.sin(u * 3 + h.ph) * .3 }]); }
}

/* ================= Szene rechnen, mit Bewegungsunschärfe ================= */
let BILD, BILDC, NAMK, NAMC, nameKey = '';
function namenBild(t) {   // Namen und Datum auf der Tasse: fette schwarze Schrift in drei Zeilen wie im Shop. R = Farbe, G = Glut der frischen Buchstaben
  const n = t < Z.ende1 ? getippt(t, Z.tippN, Z.dN, NAME) : 10, d = t < Z.ende1 ? getippt(t, Z.tippD, Z.dD, DATUM) : 10; const glN = n < 10 || t < Z.tippN + 1.05 ? t : 0, glD = d > 0 && t < Z.tippD + 1.0 ? t : 0, key = [n, d, glN.toFixed(3), glD.toFixed(3)].join(); if (key === nameKey) return; nameKey = key;
  const c = NAMC, w = 1024; c.globalCompositeOperation = 'source-over'; c.fillStyle = '#000'; c.fillRect(0, 0, w, 1298); c.globalCompositeOperation = 'lighter'; c.textBaseline = 'middle'; c.textAlign = 'left';
  const zeile = (s, y, f, i0, t0, dt) => { c.font = `700 ${f}px OpenSans`; const x0 = w / 2 - c.measureText(s).width / 2; for (let i = 0; i < s.length; i++) { const u = t - (t0 + (i0 + i) * dt); if (u < 0 && t < Z.ende1) continue; const x = x0 + c.measureText(s.slice(0, i)).width; c.fillStyle = `rgb(${Math.round(255 * (t < Z.ende1 ? P(u, 0, .12) : 1))},0,0)`; c.fillText(s[i], x, y); const g = t < Z.ende1 ? Math.exp(-u * 8) : 0; if (g > .02) { c.save(); c.shadowColor = `rgba(0,255,0,${g})`; c.shadowBlur = 38; c.fillStyle = `rgba(0,${Math.round(255 * g)},0,1)`; c.fillText(s[i], x, y); c.restore(); } } };
  zeile('Lina', 330, 262, 0, Z.tippN, Z.dN); zeile('& Ben', 610, 262, 5, Z.tippN, Z.dN); zeile('14.02.2025', 880, 158, 0, Z.tippD, Z.dD); neu(TX.n, NAMK);
}
function szene(t) {
  const o = { bloom: .42 };
  if (t < Z.kakao) szene1(t); else if (t < Z.warte) szene2(t); else if (t < Z.umarmt) szene3(t); else if (t < Z.ende1) szene4(t); else szene3(t);
  let bel = 1; for (const [s, a] of [[Z.da, .18], [Z.kakao, .3], [Z.warte, .12], [Z.rosen, 1.0], [Z.umarmt, .9], [Z.wegen, .35], [Z.ende1, .4]]) if (t >= s) bel += a * Math.exp(-(t - s) * 11);
  o.bel = bel; o.ca = .010 * (Math.exp(-Math.abs(t - Z.da + .04) * 14) + Math.exp(-Math.abs(t - Z.ben - .05) * 14) * .6 + (t >= Z.rosen ? Math.exp(-(t - Z.rosen) * 9) : 0) * .8);
  o.bloom += .5 * sm(t, 6.5, 6.8) * (1 - sm(t, 7.6, 8.4)) + .35 * sm(t, 13.1, 13.3) * (1 - sm(t, 13.6, 14.6)) + .30 * sm(t, 14.2, 14.35) * (1 - sm(t, 14.5, 15.2));
  // Stille vor den Rosen: das Bild wird etwas dunkler und kühler
  const du = sm(t, 5.5, 6.3) * (t < Z.rosen ? 1 : 0); o.bel *= 1 - .20 * du; o.ton = [1 - .05 * du, 1 - .02 * du, 1 + .05 * du]; entwickeln(o);
}
const teile = t => window.EINFACH ? 1 : (t < .30) ? 3 : (t > 1.55 && t < 1.92) ? 12 : (t > 3.03 && t < 3.32) ? 10 : (t > 6.57 && t < 6.80) ? 5 : (t > 8.85 && t < 9.58) ? 6 : (t > 13.15 && t < 13.45) ? 4 : (t > 16.95 && t < 17.55) ? 5 : (t > 17.84) ? 20 : 1;
const fokusY = t => t < Z.umarmt ? 640 : 960;
function szeneBild(t) {
  const fy = fokusY(t); SHOTS[0].f0 = [540, fy]; namenBild(t); NOTIG = sichtbar(t);
  SICHT = layoutK(t) > .9999 && layoutK(t + .05) > .9999 ? [fy - 450, fy + 450] : [0, H];
  const n = teile(t); const c = BILDC;
  for (let k = 0; k < n; k++) {
    let tk = t + (k / n) * (.55 / FPS); for (const s of [Z.kakao, Z.warte, Z.rosen, Z.umarmt, Z.ende1, Z.ende]) if (t < s - 1e-6 && tk >= s) tk = s - 1e-4;
    c.globalAlpha = 1 / (k + 1); const w = E.inOutCubic(P(tk, Z.wisch, Z.ende)), of = Math.round(H * w);
    if (tk < Z.wisch) { szene(tk); c.drawImage(glc, 0, 0); }
    else { szene(tk); if (of < H) c.drawImage(glc, 0, -of); szene(0); c.drawImage(glc, 0, H - of); }   // Schwenk zurück auf das erste Bild
  }
  c.globalAlpha = 1; if (t < Z.wisch) teilchen(c, t);
}
function verlauf(c, y, a) {   // Dunkler Verlauf, damit die weiße Schrift auf dem Vollbild lesbar bleibt
  const sg = c.createLinearGradient(0, y - 250, 0, y + 200); sg.addColorStop(0, 'rgba(36,6,14,0)'); sg.addColorStop(.5, `rgba(36,6,14,${.40 * a})`); sg.addColorStop(1, 'rgba(36,6,14,0)'); c.fillStyle = sg; c.fillRect(0, y - 250, W, 450);
}
// Bühne wie im Schema, aber ohne festen Schattenstreifen (die Untertitel stehen hier an anderer Stelle)
function buehne(c, t) {
  const R = frameRect(t), k = R.k, g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, S.bg0); g.addColorStop(1, S.bg1); c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (k > .01) { c.save(); c.shadowColor = `rgba(74,15,31,${.24 * k})`; c.shadowBlur = 54; c.shadowOffsetY = 20; rr(c, R.x, R.y, R.w, R.h, R.r); c.fillStyle = S.paper; c.fill(); c.restore(); }
  c.save(); rr(c, R.x, R.y, R.w, R.h, R.r); c.clip(); drawCover(c, A.szene, R, 540, SHOTS[0].f0[1], 1);
  if (k < .99) verlauf(c, S.fullCapY - 60, (1 - k) * (t > Z.wisch ? 1 - P(t, Z.wisch, Z.wisch + .1) : 1));
  c.restore();
}

/* ================= Piktogramme ================= */
function picSchwarz(c, h) {   // Zaubertasse: schwarz, runder Henkel rechts
  const w = h * .80; c.save(); c.strokeStyle = S.ink; c.lineWidth = h * .085; c.beginPath(); c.ellipse(w / 2 + h * .01, -h * .52, h * .24, h * .26, 0, -Math.PI / 2, Math.PI / 2); c.stroke(); c.restore();
  c.fillStyle = S.ink; rr(c, -w / 2, -h, w, h, [h * .05, h * .05, h * .13, h * .13]); c.fill(); c.fillStyle = S.bg0; c.fillRect(-w / 2 + h * .08, -h + h * .085, w - h * .16, h * .03);
}
// Gesicht der Tasse: laune -1 = beleidigt (halbe Lider, gerader Mund), +1 = strahlt. blick -1 … 1
function picLaune(c, h, laune, blick = 0) {
  const ex = h * .165, ey = -h * .55, r = h * .105; c.save(); c.lineCap = 'round'; c.strokeStyle = c.fillStyle = S.bg0;
  for (const s of [-1, 1]) {
    if (laune < 0) {
      c.fillStyle = S.bg0; c.beginPath(); c.arc(s * ex, ey, r, -.12, Math.PI + .12); c.fill(); c.fillStyle = S.ink; c.beginPath(); c.arc(s * ex + blick * r * .48, ey + r * .36, r * .40, 0, TAU); c.fill();
      c.lineWidth = h * .036; c.beginPath(); c.moveTo(s * ex - r * 1.25, ey - r * .12); c.lineTo(s * ex + r * 1.25, ey - r * .12); c.stroke();
    } else { c.lineWidth = h * .042; c.beginPath(); c.arc(s * ex, ey + r * .55, r * .95, Math.PI * 1.12, Math.PI * 1.88); c.stroke(); }
  }
  c.lineWidth = h * .042; c.beginPath(); if (laune < 0) { c.moveTo(-h * .10, -h * .27); c.quadraticCurveTo(h * .02, -h * .315, h * .11, -h * .245); } else c.arc(0, -h * .36, h * .13, Math.PI * .12, Math.PI * .88); c.stroke(); c.restore();
}
// Linas Gedankenblase. rot, s = Neigung und Größe, seite = 1: Lina links darunter, -1: rechts darunter. inhalt(c) zeichnet die Mitte.
const WOLKE = [[0, 0, 118], [-98, 20, 76], [98, 24, 78], [-62, -62, 74], [40, -76, 84], [112, -36, 60], [-52, 62, 74], [50, 66, 76]];
let BLASC = null;
function blase(c, x, y, s, t, seite, a, inhalt) {
  if (s <= .001 || a <= 0) return;
  if (a < 1) { BLASC = BLASC || mk(W, H).getContext('2d'); BLASC.clearRect(0, 0, W, H); blase(BLASC, x, y, s, t, seite, 1, inhalt); c.save(); c.globalAlpha *= a; c.drawImage(BLASC.canvas, 0, 0); c.restore(); return; }   // als Ganzes ausblenden
  const atm = i => 1 + .025 * Math.sin(t * 2.6 + i * 1.9);
  c.save(); c.translate(x, y); c.scale(s, s);
  const kreise = (extra, col) => { c.fillStyle = col; c.beginPath(); WOLKE.forEach(([u, v, r], i) => { c.moveTo(u + r * atm(i) + extra, v); c.arc(u, v, r * atm(i) + extra, 0, TAU); }); for (const [u, v, r, i] of [[-128, 176, 25, 3], [-168, 226, 14, 5]]) { const yy = v + 4 * Math.sin(t * 3 + i); c.moveTo(seite * u + r + extra, yy); c.arc(seite * u, yy, r + extra, 0, TAU); } c.fill(); };
  c.save(); c.shadowColor = 'rgba(40,6,16,.35)'; c.shadowBlur = 34; c.shadowOffsetY = 12; kreise(8, S.ink); c.restore(); kreise(0, S.paper); if (inhalt) inhalt(c); c.restore();
}
function gedanke(c, t) {   // Hook: beleidigte Tasse in Linas Kopf, dann taucht die Kamera durch die Blase auf die echte Tasse
  if (t < Z.da + .06) {
    const q = E.inOutCubic(P(t, Z.bloede - .08, Z.da)), s = lerp(1 + .16 * pulse(t, .05, .42) + .09 * pulse(t, .58, .32) + .06 * pulse(t, 1.12, .3), 4.9, q), x = lerp(790, 540, q), y = lerp(362, 1078, q);
    const blick = lerp(lerp(-1, 1, E.inOutCubic(P(t, .45, .75))), -.6, E.inOutCubic(P(t, 1.05, 1.3)));
    const tasse = (c, a) => { c.save(); c.globalAlpha *= a; c.translate(lerp(-10, 0, q), 78 - 16 * pulse(t, .58, .32)); c.rotate((.05 * Math.sin(t * 4.2) - .03) * (1 - q)); picSchwarz(c, 152); c.globalAlpha *= 1 - P(t, 1.66, 1.78); picLaune(c, 152, -1, blick); c.restore(); };
    blase(c, x, y, s, t, 1, 1 - P(t, 1.74, 1.84)); c.save(); c.translate(x, y); c.scale(s, s); tasse(c, 1 - P(t, 1.78, 1.90)); c.restore();
  }
  // Umarmung: dieselbe Blase, „Blöde Tasse?“, dann blüht sie auf: „Von wegen!“
  if (t > 13.46 && t < Z.ende1) {
    const u = t - Z.wegen, s = .80 * picPop(t, 13.48, 1e9, .32) * (1 + .16 * pulse(t, Z.wegen, .4)), auf = d => clamp(P(u, d, d + .5));
    blase(c, 196, 352, s, t, -.78, 1, c => { c.translate(-8, 84); c.rotate(.04 * Math.sin(t * 4.2)); const h = u > 0 ? 122 : 146;
      if (u > 0) [[-74, -196, 21, '#E27D94', .10], [76, -200, 21, '#E27D94', .22], [-40, -238, 23, S.red, .16], [42, -242, 23, S.red, .04], [0, -214, 27, S.red, 0]].forEach(([a, b, r, col, d], i) => picRose(c, a * .3, -h + 6, a, b, r, auf(d), col, i + 1));
      picSchwarz(c, h); picLaune(c, h, u > 0 ? 1 : -1, lerp(-1, 1, E.inOutCubic(P(t, 13.75, 14.0)))); });
  }
}
function lichtkegel(c, t) {   // Alles außer der Tasse wird dunkler: „eine blöde schwarze Tasse“
  const a = sm(t, Z.da - .05, Z.da + .2) * (1 - sm(t, Z.ben - .08, Z.ben + .04)); if (a <= 0) return;
  const g = c.createRadialGradient(560, 1100, 330, 560, 1100, 980); g.addColorStop(0, 'rgba(28,4,12,0)'); g.addColorStop(.45, `rgba(28,4,12,${.42 * a})`); g.addColorStop(1, `rgba(28,4,12,${.72 * a})`); c.fillStyle = g; c.fillRect(0, 0, W, H);
}
function picRose(c, x0, y0, x, y, r, p, col, seed = 0) {
  const st = E.outCubic(clamp(p * 1.7)), bl = E.outBack(clamp(p * 1.7 - .55), 2.4); if (p <= 0) return;
  const mx = (x0 + x) / 2 + (x - x0) * .22, my = (y0 + y) / 2, q = u => [(1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * mx + u * u * x, (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * my + u * u * y], pts = [];
  for (let i = 0; i <= 14; i++) pts.push(q(i / 14 * st)); inkLine(c, pts, 8, S.ink, 1);
  if (st > .6) { const [bx, by] = q(.52), s = seed % 2 ? 1 : -1; c.save(); c.translate(bx, by); c.rotate(s * .7); c.scale(P(st, .6, 1), P(st, .6, 1)); c.fillStyle = S.ink; c.beginPath(); c.ellipse(s * r * .55, 0, r * .52, r * .24, 0, 0, TAU); c.fill(); c.restore(); }
  if (bl <= 0) return; const [hx, hy] = q(st); c.save(); c.translate(hx, hy); c.scale(bl, bl); c.rotate(seed * .7 + (1 - clamp(p)) * 1.2); c.fillStyle = col;
  for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; c.beginPath(); c.arc(Math.cos(a) * r * .42, Math.sin(a) * r * .42, r * .64, 0, TAU); c.fill(); }
  c.strokeStyle = S.bg0; c.lineWidth = r * .13; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU * 1.75, rr2 = r * (.10 + .62 * i / 40); i ? c.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2) : c.moveTo(rr2, 0); } c.stroke(); c.restore();
}
// Lina (welliges Haar, heller Strickpulli) und Ben (Strubbelhaar, dunkler Hoodie) als Brustbild hinter der Bodenlinie.
// o.mund -1 … 1, o.offen = staunender Mund, o.blick -1 … 1, o.braue, o.neig
function picKopf(c, h, wer, o = {}) {
  const r = h * .27, y = -h + r * 1.15, L = wer === 'lina', lw = h * .034;
  c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
  const dreh = f => { c.save(); c.translate(0, y + r * .9); c.rotate(o.neig || 0); c.translate(0, -y - r * .9); f(); c.restore(); };
  // Haar hinter den Schultern
  if (L) dreh(() => { c.fillStyle = S.ink; c.beginPath(); c.moveTo(0, y - r * 1.16); c.bezierCurveTo(-r * 1.25, y - r * 1.2, -r * 1.35, y - r * .1, -r * 1.12, y + r * .42); c.bezierCurveTo(-r * 1.5, y + r * .75, -r * 1.0, y + r * 1.05, -r * 1.34, y + r * 1.42); c.bezierCurveTo(-r * .9, y + r * 1.72, -r * .5, y + r * 1.4, 0, y + r * 1.35); c.bezierCurveTo(r * .5, y + r * 1.4, r * .9, y + r * 1.72, r * 1.34, y + r * 1.42); c.bezierCurveTo(r * 1.0, y + r * 1.05, r * 1.5, y + r * .75, r * 1.12, y + r * .42); c.bezierCurveTo(r * 1.35, y - r * .1, r * 1.25, y - r * 1.2, 0, y - r * 1.16); c.fill(); });
  // Schultern: Pulli hell mit Rippen, Hoodie dunkel mit Kordeln
  c.fillStyle = S.bg0; c.fillRect(-r * .28, y + r * .7, r * .56, r * .6);
  c.beginPath(); c.moveTo(-h * .36, 0); c.bezierCurveTo(-h * .36, -h * .22, -h * .24, -h * .31, -h * .09, -h * .335); c.quadraticCurveTo(0, -h * .30, h * .09, -h * .335); c.bezierCurveTo(h * .24, -h * .31, h * .36, -h * .22, h * .36, 0); c.closePath(); c.fillStyle = L ? '#FFFFFF' : S.ink; c.fill(); c.strokeStyle = S.ink; c.lineWidth = lw; c.stroke();
  if (L) for (const k of [-1, 0, 1]) inkLine(c, [[k * h * .11, -h * .22 + Math.abs(k) * h * .02], [k * h * .11 + h * .012, -h * .15], [k * h * .11 - h * .012, -h * .09], [k * h * .11, -h * .03]], lw * .6, S.ink);
  else { for (const s of [-1, 1]) inkLine(c, [[s * h * .05, -h * .30], [s * h * .06, -h * .15]], lw * .55, S.bg0); }
  dreh(() => {
    if (!L) { c.fillStyle = S.ink; c.beginPath(); c.arc(0, y - r * .06, r * 1.04, Math.PI * .96, TAU + Math.PI * .04); c.fill(); for (let k = -2; k <= 2; k++) { c.save(); c.translate(k * r * .36, y - r * .80 + Math.abs(k) * r * .10); c.rotate(k * .36 - .22); c.beginPath(); c.moveTo(-r * .30, r * .25); c.quadraticCurveTo(-r * .12, -r * .42, r * .20, -r * .46); c.quadraticCurveTo(r * .12, -r * .05, r * .30, r * .25); c.closePath(); c.fill(); c.restore(); } }
    if (!L) for (const s of [-1, 1]) { c.beginPath(); c.arc(s * r * .92, y + r * .18, r * .17, 0, TAU); c.fillStyle = S.bg0; c.fill(); c.lineWidth = lw * .8; c.strokeStyle = S.ink; c.stroke(); }
    c.beginPath(); c.ellipse(0, y + r * .12, r * .88, r * .90, 0, 0, TAU); c.fillStyle = '#FFFFFF'; c.fill(); c.lineWidth = lw * .8; c.strokeStyle = S.ink; c.stroke();
    c.save(); c.beginPath(); c.ellipse(0, y + r * .12, r * .88, r * .90, 0, 0, TAU); c.clip(); c.fillStyle = S.ink;   // Pony
    if (L) { c.beginPath(); c.moveTo(-r, y + r * .25); c.quadraticCurveTo(-r * .55, y - r * .15, r * .22, y - r * .62); c.quadraticCurveTo(r * .62, y - r * .25, r, y + r * .12); c.lineTo(r, y - r); c.lineTo(-r, y - r); c.closePath(); c.fill(); } else { c.beginPath(); c.moveTo(-r, y - r * .22); c.quadraticCurveTo(-r * .4, y - r * .52, 0, y - r * .36); c.quadraticCurveTo(r * .5, y - r * .5, r, y - r * .22); c.lineTo(r, y - r); c.lineTo(-r, y - r); c.closePath(); c.fill(); }
    c.fillStyle = 'rgba(232,110,135,.42)'; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * r * .52, y + r * .42, r * .17, r * .11, 0, 0, TAU); c.fill(); } c.restore();
    const bl = (o.blick || 0) * r * .12; c.fillStyle = S.ink; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * r * .34 + bl, y + r * .16, r * .095, r * .11 * (o.gross || 1.2), 0, 0, TAU); c.fill(); }
    if (o.braue) for (const s of [-1, 1]) { const b = s > 0 ? o.braue : o.braue * .2; inkLine(c, [[s * r * .20 + bl, y - r * .08 - r * .10 * b], [s * r * .52 + bl, y - r * .10 - r * .05 * b]], r * .075, L && s < 0 ? 'rgba(0,0,0,0)' : S.ink); }
    if (o.offen) { c.fillStyle = S.red; c.beginPath(); c.moveTo(-r * .27, y + r * .44); c.quadraticCurveTo(0, y + r * .38, r * .27, y + r * .44); c.quadraticCurveTo(r * .22, y + r * (.44 + .36 * o.offen), 0, y + r * (.46 + .36 * o.offen)); c.quadraticCurveTo(-r * .22, y + r * (.44 + .36 * o.offen), -r * .27, y + r * .44); c.fill(); }
    else { const m = o.mund ?? 0, pts = []; for (let i = 0; i <= 10; i++) { const u = i / 10 * 2 - 1; pts.push([u * r * .28 + (o.schief || 0) * r * .07, y + r * .56 + m * r * .15 * (1 - u * u) - (o.schief || 0) * r * .13 * (u > 0 ? u : 0)]); } inkLine(c, pts, r * .085, S.ink); }
  });
  c.restore();
}
function picTopf(c, w, kipp, t) {   // Topf mit Stiel, gekippt; gießt nach links unten
  c.save(); c.rotate(-kipp); c.fillStyle = S.ink; rr(c, -w * .5, -w * .30, w, w * .60, [w * .04, w * .04, w * .16, w * .16]); c.fill(); rr(c, -w * .56, -w * .36, w * 1.12, w * .11, w * .05); c.fill(); rr(c, w * .46, -w * .27, w * .62, w * .13, w * .06); c.fill();
  c.fillStyle = S.bg0; c.fillRect(-w * .40, -w * .16, w * .80, w * .045); c.restore();
}
function picThermo(c, h, p, t) {   // Thermometer: die Wärme steigt
  const w = h * .20; c.fillStyle = S.ink; rr(c, -w / 2, -h, w, h * .84, w / 2); c.fill(); c.beginPath(); c.arc(0, -h * .17, h * .17, 0, TAU); c.fill();
  c.fillStyle = S.bg0; rr(c, -w * .28, -h * .955, w * .56, h * .78, w * .28); c.fill(); c.fillStyle = S.red; c.beginPath(); c.arc(0, -h * .17, h * .115 * (1 + .06 * Math.sin(t * 14) * p), 0, TAU); c.fill(); const hh = h * .74 * clamp(p); rr(c, -w * .22, -h * .17 - hh, w * .44, hh, w * .2); c.fill();
  for (let i = 0; i < 5; i++) inkLine(c, [[w * .72, -h * .36 - i * h * .13], [w * (i % 2 ? .98 : 1.16), -h * .36 - i * h * .13]], h * .022, S.ink);
}
function eingabe(c, t) {   // Eingabekarte: Namen und Datum tippen sich ein, gleichzeitig erscheinen sie auf der Tasse
  const p = E.outBack(P(t, Z.namen + .1, Z.namen + .5), 1.5), q = E.inCubic(P(t, 12.92, 13.12)); if (p <= 0 || q >= 1) return; const x = 505, y = 1310 + (1 - p) * 180 + q * 160, w = 760, h = 330; c.save(); c.globalAlpha *= clamp(p * 1.5) * (1 - q);
  c.save(); c.shadowColor = 'rgba(74,15,31,.20)'; c.shadowBlur = 40; c.shadowOffsetY = 14; rr(c, x - w / 2, y - h / 2, w, h, 40); c.fillStyle = '#FFFFFF'; c.fill(); c.restore();
  const feld = (yy, titel, leer, s, t0, dt, an) => { const n = getippt(t, t0, dt, s), aktiv = t >= an && t < t0 + dt * s.length + .5, fertig = n >= s.length; txt(c, titel, x - w / 2 + 44, yy - 52, '800 23px Manrope', S.grey, 'left', 4);
    rr(c, x - w / 2 + 40, yy - 40, w - 80, 84, 22); c.fillStyle = '#FAF3EF'; c.fill(); c.lineWidth = aktiv ? 5 : 2.5; c.strokeStyle = aktiv ? S.red : '#E2D3CC'; c.stroke(); c.font = '700 50px OpenSans'; c.textBaseline = 'middle'; c.textAlign = 'left'; const tx = x - w / 2 + 68; const a = n ? s.slice(0, n) : leer; c.fillStyle = n ? S.ink : '#C9B8B4'; c.fillText(a, tx, yy + 3);
    if (aktiv && !fertig && (n > 0 || Math.floor(t * 3.6) % 2 === 0)) { const cw = n ? c.measureText(a).width : 0; c.fillStyle = S.red; c.fillRect(tx + cw + 4, yy - 26, 5, 54); }
    if (fertig) { const k = E.outBack(P(t, t0 + dt * s.length, t0 + dt * s.length + .3), 2.6); c.save(); c.translate(x + w / 2 - 88, yy + 2); c.scale(k, k); c.beginPath(); c.arc(0, 0, 25, 0, TAU); c.fillStyle = S.red; c.fill(); inkLine(c, [[-11, 1], [-3, 9], [12, -9]], 6, '#FFFFFF', 1); c.restore(); } c.textBaseline = 'alphabetic'; };
  feld(y - 58, 'NAMEN', 'Name & Name', NAME, Z.tippN, Z.dN, 9.2); feld(y + 94, 'DATUM', 'Datum', DATUM, Z.tippD, Z.dD, 10.95); c.restore();
}
function pictos(c, t) {
  // 3,3–4,4 „Ben grinst nur.“ Lina wartet auf eine Erklärung, Ben grinst
  if (t < 4.5) {
    picAt(c, t, 3.34, 4.30, 270, G - 4, c => picKopf(c, 270, 'lina', { mund: -.5, blick: .9, braue: 1.1, neig: -.05 }));
    picAt(c, t, 3.44, 4.30, 740, G - 4, c => picKopf(c, 270, 'ben', { mund: 1, schief: 1, blick: -.8, braue: 1.4 * E.outBack(P(t, 3.75, 3.95), 3), neig: .05 * Math.sin((t - 3.4) * 9) }));
    picAt(c, t, 3.50, 4.30, 495, G - 4, c => { picSchwarz(c, 132); picLaune(c, 132, -1, Math.sin((t - 3.4) * 5)); }); picAt(c, t, 3.62, 4.28, 398, G - 246, c => picMark(c, 0, 0, 92, '?!', S.red, t, 1)); label(c, t, 3.4, 4.28, 'LINA', 270); label(c, t, 3.5, 4.28, 'BEN', 740);
  }
  // 4,4–5,5 „Und holt Kakao.“ Topf kippt, die Tasse füllt sich
  if (t > 4.38 && t < 5.7) {
    const k = E.outBack(P(t, 4.55, 4.85), 1.6), raus = 1 - P(t, 5.36, 5.5), sx = 452, y0 = G - 262, y1 = G - 168, st = P(t, 4.72, 4.88);
    if (st > 0 && raus > 0) { c.save(); c.globalAlpha = raus; const pts = []; for (let i = 0; i <= 10; i++) { const u = i / 10; pts.push([sx + 22 * (1 - u) * (1 - u) + Math.sin(t * 22 + u * 6) * 1.6, lerp(y0 + 26, y1, u * st)]); } inkLine(c, pts, 20, S.red, 1); c.restore(); }
    picAt(c, t, 4.40, 5.36, 574, G - 232, c => picTopf(c, 168, lerp(.05, .50, k), t)); picAt(c, t, 4.44, 5.40, 452, G - 4, c => { c.scale(.88, .88); picSchwarz(c, 176); const f = P(t, 4.85, 5.4); c.save(); c.beginPath(); rr(c, -54, -138, 108, 116, [6, 6, 16, 16]); c.clip(); c.fillStyle = S.red; const pts = -22 - 112 * f; c.beginPath(); c.moveTo(-60, 0); for (let x = -60; x <= 60; x += 8) c.lineTo(x, pts + Math.sin(x * .09 + t * 13) * 4); c.lineTo(60, 0); c.fill(); c.restore(); });
    label(c, t, 4.5, 5.36, 'HEISSER KAKAO', 505);
  }
  // 5,5–6,6 „Warte …“ Thermometer steigt, Tasse zittert, dann kurz Stille
  if (t > 5.45 && t < 6.7) {
    const w = E.inOutSine(P(t, 5.6, 6.5)), zi = sm(t, 5.8, 6.4); picAt(c, t, 5.52, 6.52, 330, G - 4, c => picThermo(c, 300, .14 + .84 * w, t)); picAt(c, t, 5.56, 6.52, 600 + Math.sin(t * 66) * 4 * zi, G - 4, c => { picSchwarz(c, 200); picSteam(c, 0, -214, 78, t, S.ink); });
    if (zi > .05 && t < 6.52) { c.save(); c.globalAlpha = zi; picShake(c, 612, G - 104, 200, t); c.restore(); } label(c, t, 5.6, 6.5, 'WIRD WARM', 330);
  }
  // 6,6–8,8 „Rosen. Überall Rosen.“ Der Strauß wächst aus der Tasse, Lina staunt
  if (t > 6.58 && t < 8.9) {
    const mx = 600, raus = 1 - E.inCubic(P(t, 8.62, 8.78)), k0 = [mx, G - 168], auf = d => clamp(P(t, Z.rosen + d, Z.rosen + d + .55)); c.save(); c.globalAlpha = raus;
    [[-118, -232, 33, '#E27D94', .10], [120, -240, 33, '#E27D94', .55], [-66, -300, 36, S.red, .62], [68, -306, 36, S.red, .18], [0, -268, 42, S.red, .0]].forEach(([x, y, r, col, d], i) => picRose(c, mx + x * .30, k0[1], mx + x + 3 * Math.sin(t * 2 + i), G + y, r, auf(d), col, i + 1)); c.restore();
    picAt(c, t, 6.60, 8.62, mx, G - 4, c => { const q = 1 + .08 * pulse(t, 6.6, .3) + .05 * pulse(t, 7.15, .3); c.scale(q, 2 - q); picSchwarz(c, 176); c.fillStyle = S.red; heartPath(c, 0, -80, 34 * E.outBack(P(t, 7.15, 7.5), 2.5)); c.fill(); });
    picAt(c, t, 6.66, 8.62, 290, G - 4, c => picKopf(c, 280, 'lina', { offen: 1.1 + .15 * Math.sin(t * 8), gross: 1.7, blick: .7, neig: .05 * Math.sin(t * 5), braue: 0 })); picAt(c, t, 6.76, 7.9, 160, G - 262, c => picMark(c, 0, 0, 120, '!', S.red, t, 2)); label(c, t, 6.8, 8.6, 'ROSENSTRAUSS', mx); label(c, t, 6.8, 8.6, 'LINA', 290);
  }
  eingabe(c, t);
}

/* ================= Bild ================= */
function feinbild() {   // warme statt schwarzer Vignette, feineres Korn
  VIGN = mk(W, H); const g = VIGN.getContext('2d'), gr = g.createRadialGradient(W / 2, H * .47, H * .32, W / 2, H * .5, H * .78); gr.addColorStop(0, 'rgba(38,10,8,0)'); gr.addColorStop(1, 'rgba(34,8,6,.42)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  GRAIN.forEach(c => { const k = c.getContext('2d'); k.fillStyle = 'rgba(128,128,128,.6)'; k.fillRect(0, 0, c.width, c.height); });
}
function hookSchrift(an) { S.fullCapY = an; S.fullCapSize = 116; }
function compose(c, t) {
  S.fullCapSize = 104; if (t < Z.ben) hookSchrift(t < Z.bloede ? 1050 : 628); else S.fullCapY = t < Z.ende1 ? 1010 : 512;
  szeneBild(t); buehne(c, t); if (t < Z.umarmt) { ground(c, t, 3.3, 8.62); pictos(c, t); }
  if (t < Z.ben + .1) lichtkegel(c, t); gedanke(c, t);
  const weg = E.inOutCubic(P(t, Z.wisch, Z.ende)); c.save(); c.translate(0, -H * weg);
  if (t >= Z.ende1) { followCard(c, t, Z.karte, Z.tipp, { y: 168, sub: 'Personalisierte Geschenke' }); endLine(c, t, 15.80, 'SHOP-ERÖFFNUNG · 01.01.2027', 1424); endLine(c, t, 16.05, 'Ab 2 Tassen 10 % sparen', 1494, { pill: S.red, ls: 1 }); }
  loopHeart(c, t); if (!(t > 12.99 && t < Z.umarmt)) captions(c, t); c.restore();
  if (weg > 0) { c.save(); c.translate(0, H * (1 - weg)); hookSchrift(1050); verlauf(c, S.fullCapY - 60, 1); gedanke(c, 0); captions(c, 0); c.restore(); }   // das erste Bild fährt mit Blase und Schrift herein
}
startVideo({
  images: Object.assign({ avatar: '../../web/assets/herzbloom-avatar.png', strauss: 'assets/strauss.png', henkel: 'assets/henkel.webp', platte: 'assets/platte3.jpg', k3: 'assets/kalt3.jpg', k4: 'assets/kalt4.jpg', l3: 'assets/licht3.jpg', l4: 'assets/licht4.jpg', bm3: 'assets/koerper3.png', bm4: 'assets/koerper4.png' },
    ...[1, 2, 3, 4].map(k => ({ ['b' + k]: `assets/bild${k}.jpg`, ['d' + k]: `assets/tiefe${k}.png`, ['m' + k]: `assets/maske${k}.png` }))),
  fonts: ['700 50px OpenSans', 'italic 650 58px Fraunces'],
  init() { feinbild(); initGL(); BILD = mk(W, H); BILDC = BILD.getContext('2d'); A.szene = BILD; NAMK = mk(1024, 1298); NAMC = NAMK.getContext('2d', { willReadFrequently: true }); NAMC.fillRect(0, 0, 1024, 1298); TX.n = tex(NAMK); window.EINFACH = new URLSearchParams(location.search).has('einfach'); },
  compose,
  fx: { shakes: [[Z.da, 15], [Z.rosen, 10], [Z.umarmt, 9], [Z.wegen, 7]], vign: t => 1 - .85 * layoutK(t) },
});
