'use strict';
/* Weihnachtsgruß von Herzbloom (24.12.2026), nach dem Herzbloom-Schema.
   Was passt alles in eine Tasse? Kakao, klar. Aber heute passt mehr hinein: Wärme, Zeit füreinander und ganz viel Herz.
   Daraus wächst ein Lichterbaum: Frohe Weihnachten wünscht dir Herzbloom.
   Walzer, 150 BPM: ein Takt = 1,2 s, jeder Untertitel beginnt auf einer Eins. */
const G = S.ground, B = 1.2;
const T = { stern: 1.2, rahmen: 3.6, heute: 4.8, mehr: 6.0, warm: 7.2, zeit: 8.4, herz: 9.6, zu: 10.8, baum: 12.0, titel: 14.4, karte: 17.0, tipp: 18.3 };
schema({
  in: T.rahmen - .1, out: T.baum, d: .4,
  shots: [{ t: 0, s: 's1' }, { t: T.rahmen, s: 's2' }, { t: T.mehr, s: 's1' }, { t: T.warm, s: 's4' }, { t: T.zeit, s: 's5' }, { t: T.herz, s: 's3' }, { t: T.baum, s: 's1' }],
  caps: [
    [0.0, 'Was passt alles'], [T.stern, 'in eine *Tasse*?'],
    [T.rahmen, '*Kakao*, klar.'], [T.heute, 'Aber *heute*'], [T.mehr, 'passt *mehr* hinein:'],
    [T.warm, '*Wärme*.'], [T.zeit, '*Zeit* füreinander.'], [T.herz, 'Und ganz viel'], [T.zu, '*Herz*.'], [T.baum - .06, ''],
  ],
  loop: { open: 2.4, at: [540, 400], size: 135, close: T.zu, to: [505, 1205], toSize: 84, pulses: [T.heute, T.mehr, T.warm, T.zeit] },
});

/* ---------- Kamera und Licht der Heldeneinstellung ---------- */
const AX = 950, RIM = 104, UE = 195.2;          // Tassenachse, Rand und Größe einer Einheit im Bild s1
const flick = t => 1 + .05 * Math.sin(t * 11) + .04 * Math.sin(t * 17.3 + 1) + .03 * Math.sin(t * 29 + 2);
function held(t, R) {
  let z, rx, ry, w, far;                         // rx, ry: Platz des Tassenrands auf 1080×1920
  if (t < T.mehr) {
    const u = E.inOutSine(P(t, 0, 4)); z = lerp(.90, 1.0, u); rx = 584; ry = lerp(676, 640, u);
    const f = P(t, .15, T.stern), on = t >= T.stern ? 1 : 0;
    w = [lerp(.50, .47, on), on * (1.0 + 2.2 * pulse(t, T.stern, .5)) * flick(t) + .10 * f * f * (1 - on), .10 * f * f + on * (.42 + .55 * pulse(t, T.stern, .7))];
    far = [864, 0, lerp(.96, 1.02, u), 978];
  } else if (t < T.baum) {
    const u = P(t, T.mehr, T.warm); z = lerp(.86, .95, E.inOutSine(u)); rx = 590; ry = 900;
    let pu = 0; for (const q of FLUG) pu += pulse(t, q.t1, .3); w = [.46, (1.0 + 1.1 * pu) * flick(t), .42 + .28 * pu]; far = [864, 0, .9, 990];
  } else {
    const u = E.inOutSine(P(t, T.baum + .5, T.titel + .5)), g = wuchs(t), v = P(t, T.titel, 20);
    z = lerp(.86, .59, u) + .012 * v; rx = lerp(560, 556, u); ry = lerp(1200, 1060, u);
    w = [lerp(.42, .34, g), (1.1 + .5 * (1 - g)) * flick(t), .30 + .95 * g + .55 * pulse(t, T.titel, .8) + .02 * Math.sin(t * 7)]; far = [864, 0, lerp(.95, .80, u), 990];
  }
  const horizont = ry + 250 * z;                 // Schneekuppe: dort sitzt das Dorf auf
  return { s: 's1', cam: [AX + (540 - rx) / z, RIM + (960 - ry) / z, z], f: [far[0], far[3] - (horizont - 960) / far[2], far[2]], w, blur: t < T.mehr ? .004 : .0025, far: .72 };
}
const RAHMEN = {   // Einstellungen im Rahmen: Kamera von → nach auf 952×768
  s2: t => { const u = E.inOutSine(P(t, T.rahmen, T.mehr)); return { s: 's2', cam: [lerp(660, 745, u), lerp(520, 455, u), lerp(.76, .98, u)], f: [864, 300, 1], w: [.66, .85 * flick(t), 0], warm: [.95, 1.0, 1.25] }; },
  s4: t => { const u = E.inOutSine(P(t, T.warm, T.zeit)); return { s: 's4', cam: [lerp(640, 650, u), lerp(545, 505, u), lerp(.76, .86, u)], f: [lerp(840, 820, u), 700, 1.0], w: [.44, 1.1 * flick(t), (.95 + .5 * pulse(t, T.warm, .5)) * flick(t + 3)], blur: .012, warm: [.92, 1.08, 1.5] }; },
  s5: t => { const u = E.inOutSine(P(t, T.zeit, T.herz)); return { s: 's5', cam: [lerp(650, 640, u), lerp(540, 530, u), lerp(.745, .77, u)], f: [lerp(900, 880, u), 740, 1.0], w: [.42, 0, (.34 + .62 * E.outCubic(P(t, T.zeit + .1, T.zeit + .7))) * flick(t)], rev: lerp(-.12, 1.35, E.inOutSine(P(t, T.zeit + .22, T.zeit + .92))), box: [.519, .345, .807, .79], blur: .008, warm: [.92, 1.08, 1.55] }; },
  s3: t => { const u = E.inOutSine(P(t, T.herz, T.baum - .2)), v = E.inCubic(P(t, T.baum - .75, T.baum + .1)); return { s: 's3', cam: [lerp(lerp(640, 520, u), 460, v), lerp(540, 549, u), lerp(lerp(.76, .98, u), 4.2, v)], f: [lerp(760, 700, u), lerp(800, 815, u), lerp(1.05, 1.15, u) * (1 + .5 * v)], w: [.60, 0, .62 + .5 * pulse(t, T.zu, .7) + .3 * P(t, T.zu, T.zu + .3)], blur: lerp(.013, .006, u), warm: [.94, 1.06, 1.45] }; },
};

/* ---------- Bühne: Creme, Rahmen, Szene ---------- */
function buehne(c, t) {
  const R = frameRect(t), k = R.k, g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, S.bg0); g.addColorStop(1, S.bg1); c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (k > .01) { c.save(); c.shadowColor = `rgba(74,15,31,${.24 * k})`; c.shadowBlur = 54; c.shadowOffsetY = 20; rr(c, R.x, R.y, R.w, R.h, R.r); c.fillStyle = S.paper; c.fill(); c.restore(); }
  const i = shotAt(t), sh = SHOTS[i], voll = sh.s === 's1' && sh.t !== T.mehr;
  const o = sh.s === 's1' ? held(t, R) : RAHMEN[sh.s](t);
  // Bildgröße an das Rechteck anpassen (Vollbild ↔ Rahmen)
  const q = voll ? Math.max(R.w / W, R.h / H) : Math.max(R.w / S.frame.w, R.h / S.frame.h), punch = i > 0 && !voll ? 1 + .06 * (1 - E.outCubic(P(t, sh.t, sh.t + .4))) : 1;
  if (sh.s === 's1' && !voll) { o.cam[1] = RIM + (384 - 300) / o.cam[2]; o.cam[0] = AX + (476 - 520) / o.cam[2]; o.f[1] = 990 - (300 + 250 * o.cam[2] - 384) / o.f[2]; }
  o.cam[2] *= q * punch; o.f[2] *= q * punch;
  c.save(); rr(c, R.x, R.y, R.w, R.h, R.r); c.clip();
  if (sh.s === 's1') { const z = o.cam[2]; o.fall = [R.x + R.w / 2 + (AX - o.cam[0]) * z, R.y + R.h / 2 + (430 - o.cam[1]) * z, 1050 * z, t < T.stern ? .5 : 1]; }
  const m = szene(c, R, t, o); imBild(c, t, m, R, sh, i);
  const fl = i > 0 && !voll ? .42 * (1 - E.outCubic(P(t, sh.t, sh.t + .22))) : 0; if (fl > 0) { c.fillStyle = `rgba(255,240,226,${fl})`; c.fillRect(R.x, R.y, R.w, R.h); }
  if (t < 4 && k < .99) { const a = 1 - k, sg = c.createLinearGradient(0, 960, 0, 1480); sg.addColorStop(0, 'rgba(36,6,20,0)'); sg.addColorStop(.45, `rgba(36,6,20,${.38 * a})`); sg.addColorStop(1, 'rgba(36,6,20,0)'); c.fillStyle = sg; c.fillRect(0, 960, W, 520); }
  c.restore();
}

/* ---------- Effekte im Bild ---------- */
const FUNKEN = (() => { const R = rng(77), a = []; for (let i = 0; i < 110; i++) { const an = -Math.PI / 2 + (R() * 2 - 1) * .95, v = 380 + R() * 900; a.push({ vx: Math.cos(an) * v * .8, vy: Math.sin(an) * v, l: .7 + R() * 1.1, r: 7 + R() * 16, k: ['gold', 'gold', 'creme', 'rosa'][(R() * 4) | 0], d: R() * .07, ph: R() * 9 }); } return a; })();
const FLUG = [{ t0: T.mehr - .15, t1: T.mehr + .33, x: -30, y: 60, k: 'stern' }, { t0: T.mehr + .12, t1: T.mehr + .6, x: 1000, y: 20, k: 'herz' }, { t0: T.mehr + .4, t1: T.mehr + .86, x: 200, y: -60, k: 'stern' }, { t0: T.mehr + .62, t1: T.mehr + 1.06, x: 830, y: -60, k: 'herz' }];
const bogen = (x0, y0, x1, y1, hub, u) => { const cx = (x0 + x1) / 2, cy = Math.min(y0, y1) - hub; return [(1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * cx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * cy + u * u * y1]; };
function sternfall(c, m, t) {                    // eine Sternschnuppe fällt in die Tasse
  const [x1, y1] = m.at(AX, RIM + 6), t0 = .12, u = P(t, t0, T.stern); if (u <= 0) return;
  c.save(); c.globalCompositeOperation = 'lighter';
  if (t < T.stern + .35) for (let i = 0; i < 90; i++) {
    const q = t - i * .0062, v = E.inCubic(P(q, t0, T.stern)) * .45 + P(q, t0, T.stern) * .55; if (q < t0 || q > T.stern) continue; const [x, y] = bogen(1130, 250, x1, y1, 330, v), f = 1 - i / 90;
    licht(c, x + Math.sin(i * 7.1) * i * .10, y + Math.cos(i * 4.7) * i * .10, (i ? 10 + 24 * f : 96), i % 5 === 2 ? 'rosa' : 'gold', f * f * .9);
  }
  if (t < T.stern && u > 0) { const v = E.inCubic(u) * .45 + u * .55, [x, y] = bogen(1130, 250, x1, y1, 330, v); licht(c, x, y, 170, 'gold', .8); c.globalAlpha = 1; star4(c, x, y, 40 + 6 * Math.sin(t * 40), t * 3); c.fillStyle = '#FFF9EC'; c.fill(); }
  const s = t - T.stern;
  if (s >= 0) {
    const p = Math.exp(-s * 5); licht(c, x1, y1, 620 * (.6 + .6 * E.outCubic(P(s, 0, .3))), 'gold', p);
    for (const f of FUNKEN) { const q = s - f.d; if (q < 0 || q > f.l) continue; const d = 1.5, e = (1 - Math.exp(-d * q)) / d, x = x1 + f.vx * e, y = y1 + f.vy * e + 420 * q * q; licht(c, x, y, f.r * (1.4 - q / f.l), f.k, (1 - q / f.l) * (.7 + .3 * Math.sin(q * 30 + f.ph))); }
  }
  c.restore();
}
function mundlicht(c, m, t, a, x = AX, y = RIM, r = 330) { const [X, Y] = m.at(x, y); c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = Math.min(1, a * .5 * flick(t)); const q = r * m.z; c.drawImage(lichtSprite('gold'), X - q * 1.25, Y - q * .95, q * 2.5, q * 1.9); c.restore(); }
function funkeln(c, m, t, pts, a) { c.save(); c.globalCompositeOperation = 'lighter'; for (const [x, y, ph, s] of pts) { const q = Math.pow(.5 + .5 * Math.sin(t * 3.1 + ph), 14); if (q < .02) continue; const [X, Y] = m.at(x, y); c.globalAlpha = a * q; star4(c, X, Y, s * m.z * (3 + 9 * q), .2); c.fillStyle = '#FFEBD8'; c.fill(); licht(c, X, Y, s * m.z * 15, 'creme', a * q * .6); } c.restore(); }
const GLITZER = (() => { const R = rng(5), a = []; for (let i = 0; i < 110; i++) { const y = 480 + Math.pow(R(), 1.8) * 800; a.push([30 + R() * 1840, y, R() * TAU, .6 + R() * .8]); } return a.filter(([x, y]) => Math.abs(x - AX) > 200 || y > 600); })();   // nie vor der Tasse
const GL2 = (() => { const R = rng(6), a = []; for (let i = 0; i < 60; i++) a.push([R() * 1300, 860 + R() * 200, R() * TAU, .7 + R() * .8]); return a.filter(([x, y]) => y > 990 || x < 400 || x > 980); })();   // nie vor der Tasse
function imBild(c, t, m, R, sh, i) {
  if (sh.s === 's1') {
    const an = P(t, T.stern, T.stern + .2); if (an > 0) mundlicht(c, m, t, .9 + 1.2 * pulse(t, T.stern, .5));
    funkeln(c, m, t, GLITZER, an * .8); if (an > 0 && t < T.baum) { const [x, y] = m.at(AX, RIM - 4); dampf(c, x, y, 330 * m.z, 230 * m.z, t, (t < 4 ? P(t, 1.5, 2.6) : 1) * .9); }
    if (t < T.rahmen + .3) { schnee(c, R, t, {}); sternfall(c, m, t); }
    else if (sh.t === T.mehr) {
      schnee(c, R, t, {}); const [x1, y1] = m.at(AX, RIM + 4); c.save(); c.globalCompositeOperation = 'lighter';
      for (const q of FLUG) {
        const u = P(t, q.t0, q.t1); if (u <= 0) continue; const hue = q.k === 'herz' ? 'rosa' : 'gold';
        if (u < 1) { for (let k = 26; k >= 0; k--) { const v = clamp(u - k * .014); const [x, y] = bogen(R.x + q.x, R.y + q.y + 120, x1, y1, 60, v * v * .4 + v * .6); licht(c, x, y, k ? 26 - k * .7 : 90, hue, (1 - k / 27) * .8); if (!k) { c.globalAlpha = 1; if (q.k === 'herz') { c.globalCompositeOperation = 'source-over'; hearts(c, [{ x, y, s: 30, k: 'hot', a: 1, r: Math.sin(t * 9) * .3 }]); c.globalCompositeOperation = 'lighter'; } else { star4(c, x, y, 30, t * 4); c.fillStyle = '#FFF7E6'; c.fill(); } } } }
        else { const s = t - q.t1; for (let k = 0; k < 14; k++) { const f = FUNKEN[(k * 7 + q.x) % 110 | 0] || FUNKEN[k]; if (s > f.l * .7) continue; licht(c, x1 + f.vx * s * .5, y1 + f.vy * s * .42 + 520 * s * s, f.r, hue, 1 - s / (f.l * .7)); } }
      }
      c.restore();
    } else { baum(c, m, t); schnee(c, R, t, { a: .9 }); }
  }
  if (sh.s === 's2') { const [x, y] = m.at(781, 420); mundlicht(c, m, t, .35, 781, 438, 300); dampf(c, x, y, 420 * m.z, 330 * m.z, t, 1.25); schnee(c, R, t, { a: .8 }); }
  if (sh.s === 's4') { const [x, y] = m.at(690, 312); mundlicht(c, m, t, .42 + .8 * pulse(t, T.warm, .5), 690, 312, 380); dampf(c, x, y, 330 * m.z, 420 * m.z, t, 1.3); funkeln(c, m, t, GL2, .8); schnee(c, R, t, { a: .75 }); }
  if (sh.s === 's5') {
    const p = E.outBack(P(t, T.zeit + .05, T.zeit + .45), 1.6), [x, y] = m.at(650, 215 + 8 * Math.sin(t * 3)); c.save(); c.globalCompositeOperation = 'lighter'; licht(c, x, y, 190 * p, 'gold', .9 * flick(t)); licht(c, x, y, 420 * p, 'gold', .35); c.globalAlpha = 1; star4(c, x, y, 40 * p, t * .8); c.fillStyle = '#FFF7E6'; c.fill(); c.restore();
    const w = P(t, T.zeit + .7, T.herz); for (const px of [437, 863]) { const [a, b] = m.at(px, 348); dampf(c, a, b, 230 * m.z, 260 * m.z, t + px, px > 600 ? w * 1.1 : 1); }
    funkeln(c, m, t, GL2, .8); schnee(c, R, t, { a: .8 });
  }
  if (sh.s === 's3') {
    schnee(c, R, t, { a: .8 }); const v = P(t, T.zu, T.zu + .3), [x, y] = m.at(462, 549);
    if (v > 0) { c.save(); c.globalCompositeOperation = 'lighter'; licht(c, x, y, 330 * m.z, 'rosa', .5 * v + .5 * pulse(t, T.zu, .6)); licht(c, x, y, 190 * m.z, 'gold', .55 * v); c.restore();
      for (const h of STEIGER) { const u = t - T.zu - h.d; if (u < 0) continue; const [hx, hy] = m.at(462 + h.x, 600 - u * h.v); hearts(c, [{ x: hx + Math.sin(u * 3 + h.ph) * 14, y: hy, s: h.s * m.z * E.outBack(P(u, 0, .25), 2), k: h.k, a: 1 - P(u, .7, 1.2), r: Math.sin(u * 3 + h.ph) * .3 }]); } }
    const z = E.inCubic(P(t, T.baum - .4, T.baum)); if (z > 0) { c.fillStyle = `rgba(255,214,160,${.55 * z})`; c.fillRect(R.x, R.y, R.w, R.h); }
  }
}
const STEIGER = (() => { const R = rng(31), a = []; for (let i = 0; i < 16; i++) a.push({ x: (R() - .5) * 190, v: 210 + R() * 220, d: R() * .35, s: 14 + R() * 20, ph: R() * 6, k: ['hot', 'rose', 'blush', 'red'][(R() * 4) | 0] }); return a; })();

/* ---------- Lichterbaum: zwei Lichtbänder steigen aus der Tasse und winden sich zum Baum ---------- */
const Z0 = 3.02, Z1 = 6.24, R0 = 1.75, ZH = 6.52, V0 = .15;
const wuchs = t => E.inOutSine(P(t, T.baum + .05, T.titel - .1));
const huelle = v => R0 * Math.pow(1 - v, .9);
function bandpunkt(u, s, rot) {
  if (u < V0) { const v = u / V0; return [R0 * Math.pow(v, 1.5), lerp(2.2, Z0, Math.pow(v, .8)), rot + s * Math.PI + v * 2.6]; }
  const v = (u - V0) / (1 - V0); return [huelle(v), lerp(Z0, Z1, v), rot + s * Math.PI + 2.6 + v * TAU * 3.6];
}
const raum = (m, r, z, a) => { const X = Math.cos(a) * r, Y = Math.sin(a) * r, k = 1 + Y / 19, p = m.at(AX + X * UE * k, RIM - (z - 2.4) * UE * k + Y * UE * .11); return [p[0], p[1], Y / R0]; };   // Y > 0: vorn
const SCHMUCK = (() => { const R = rng(19), a = []; for (let i = 0; i < 84; i++) { const v = Math.pow((i + .5) / 84, .82) * .97; a.push({ v, a: i * 2.39996, herz: i % 3 === 1, k: i % 3 === 1 ? ['red', 'hot', 'blush', 'rose'][(R() * 4) | 0] : ['gold', 'creme', 'gold', 'rosa'][(R() * 4) | 0], s: .85 + R() * .5, ph: R() * TAU }); } return a; })();
const STAUB = (() => { const R = rng(23), a = []; for (let i = 0; i < 620; i++) { const v = 1 - Math.sqrt(R()); a.push({ v, r: Math.sqrt(R()) * 1.02, a: R() * TAU, s: 3 + R() * 6, ph: R() * TAU, k: R() < .7 ? 'gold' : 'rosa' }); } return a; })();
const FALL = (() => { const R = rng(29), a = []; for (let i = 0; i < 130; i++) a.push({ u: R(), s: R() < .5 ? 0 : 1, vx: (R() - .5) * 120, vy: 40 + R() * 90, l: .7 + R() * .9, r: 5 + R() * 9, ph: R() * 9 }); return a; })();
function baum(c, m, t) {
  const g = wuchs(t); if (g <= 0) return; const rot = -t * .55, z = m.z, blitz = pulse(t, T.titel, .7);
  c.save(); c.globalCompositeOperation = 'lighter';
  { const [x, y] = m.at(AX, RIM - 1.9 * UE); c.globalAlpha = .26 * g + .3 * blitz; const r = 720 * z; c.drawImage(lichtSprite('gold'), x - r, y - r * 1.15, r * 2, r * 2.3); }
  for (const d of STAUB) { const u = V0 + d.v * (1 - V0), o = P(g, u, u + .06); if (o <= 0) continue; const [x, y, y3] = raum(m, huelle(d.v) * d.r, lerp(Z0, Z1, d.v), d.a + rot); licht(c, x, y, d.s * z * 1.6, d.k, o * (.20 + .5 * Math.pow(.5 + .5 * Math.sin(t * 4 + d.ph), 4)) * (.7 + .3 * y3)); }
  const N = 900, seg = [[], []];                  // hinten, vorn
  for (let s = 0; s < 2; s++) { let prev = null; for (let i = 0; i <= N; i++) { const u = i / N; if (u > g) break; const b = bandpunkt(u, s, rot), p = raum(m, b[0], b[1], b[2]); if (prev) seg[(p[2] + prev[2]) / 2 >= 0 ? 1 : 0].push([prev, p, u, s, i]); prev = p; } }
  const band = L => { for (const [w, a, col] of [[15, .10, '255,150,70'], [6, .30, '255,196,110'], [2.4, .95, '255,240,214']]) { c.lineCap = 'butt'; c.lineWidth = w * z * 1.5; for (const [p, q, u, s] of L) { const vorn = .5 + .5 * p[2], f = E.outCubic(P(u, 0, .05)); c.globalAlpha = 1; c.strokeStyle = `rgba(${s ? col.replace(/,(\d+)$/, (_, x) => ',' + Math.min(255, +x + 34)) : col},${a * lerp(.22, 1, vorn) * f * (.86 + .14 * Math.sin(u * 60 - t * 9)) + .25 * a * blitz})`; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); } }
    for (const [p, , u, s, i] of L) if (i % 9 === s * 4) { const tw = Math.pow(.5 + .5 * Math.sin(t * 5 + i * 1.7), 3); licht(c, p[0], p[1], (9 + 15 * tw) * z * 1.35, s ? 'rosa' : 'gold', lerp(.25, .95, .5 + .5 * p[2]) * (.45 + .55 * tw)); } };
  const schmuck = vorn => { for (const o of SCHMUCK) { const u = V0 + o.v * (1 - V0), p = E.outBack(P(g, u, u + .10), 2.6); if (p <= 0) continue; const [x, y, y3] = raum(m, huelle(o.v) * 1.03, lerp(Z0, Z1, o.v), o.a + rot); if ((y3 >= 0) !== vorn) continue; const d = lerp(.35, 1, .5 + .5 * y3), tw = .75 + .25 * Math.sin(t * 3.3 + o.ph);
    if (o.herz) { licht(c, x, y, 40 * z * o.s * p, 'rosa', .45 * d * tw); c.globalCompositeOperation = 'source-over'; hearts(c, [{ x, y, s: 17 * z * 1.35 * o.s * p, k: o.k, a: lerp(.4, 1, d), r: Math.sin(t * 1.4 + o.ph) * .22 }]); c.globalCompositeOperation = 'lighter'; }
    else licht(c, x, y, 34 * z * o.s * p * (.9 + .25 * tw), o.k, d * tw); } };
  schmuck(false); band(seg[0]); band(seg[1]); schmuck(true);
  // Spitzen der wachsenden Bänder und herabrieselnde Funken
  if (g < 1) for (let s = 0; s < 2; s++) { const b = bandpunkt(g, s, rot), [x, y] = raum(m, b[0], b[1], b[2]); licht(c, x, y, 120 * z, 'gold', 1); licht(c, x, y, 46 * z, 'creme', 1); }
  for (const f of FALL) { const tb = T.baum + .05 + Math.acos(1 - 2 * f.u) / Math.PI * (T.titel - .1 - T.baum - .05), q = t - tb; if (q < 0 || q > f.l) continue; const b = bandpunkt(f.u, f.s, -tb * .55), [x, y] = raum(m, b[0], b[1], b[2]); licht(c, x + f.vx * q * z, y + (f.vy * q + 150 * q * q) * z, f.r * 1.8 * z * (1 - q / f.l * .5), 'gold', (1 - q / f.l) * (.6 + .4 * Math.sin(q * 25 + f.ph))); }
  // Herz an der Spitze
  const h = P(t, T.titel - .14, T.titel + .3); if (h > 0) {
    const [x, y] = m.at(AX, RIM - (ZH - 2.4) * UE), p = E.outBack(h, 2.6), pu = 1 + .06 * Math.sin((t - T.titel) / B * TAU), s = 62 * z * 1.25 * p * pu;
    for (let k = 0; k < 12; k++) { const a = k / 12 * TAU + t * .25, l = (k % 2 ? 150 : 230) * z * (E.outCubic(h) * .75 + .9 * blitz); c.save(); c.translate(x, y); c.rotate(a); const gr = c.createLinearGradient(0, 0, l, 0); gr.addColorStop(0, 'rgba(255,214,150,.55)'); gr.addColorStop(1, 'rgba(255,190,120,0)'); c.globalAlpha = .8; c.fillStyle = gr; c.beginPath(); c.moveTo(0, -5 * z); c.lineTo(l, 0); c.lineTo(0, 5 * z); c.fill(); c.restore(); }
    licht(c, x, y, 230 * z * p + 500 * z * blitz, 'gold', .9); licht(c, x, y, 130 * z * p, 'rosa', .9); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; hearts(c, [{ x, y, s, k: 'hot', a: 1, r: 0 }]);
    c.globalAlpha = .55; heartPath(c, x, y, s * .98); c.lineWidth = 2.5; c.strokeStyle = '#FFE9D2'; c.stroke();
  }
  c.restore();
}

/* ---------- Piktogramme im Erklär-Layout ---------- */
function picKerze(c, h, t) {
  const w = h * .30, bh = h * .58, f = 1 + .06 * Math.sin(t * 13) + .04 * Math.sin(t * 23); c.fillStyle = S.ink;
  rr(c, -h * .30, -h * .07, h * .60, h * .07, 8); c.fill(); rr(c, -w / 2, -bh, w, bh, [12, 12, 0, 0]); c.fill(); c.fillStyle = S.bg0; rr(c, -w * .28, -bh * .82, w * .1, bh * .42, 6); c.fill(); inkLine(c, [[0, -bh + 2], [Math.sin(t * 9) * 2, -bh - h * .06]], h * .022);
  c.save(); c.translate(0, -bh - h * .05); c.rotate(Math.sin(t * 6) * .05); c.scale(1 / f, f); const s = h * .13; c.beginPath(); c.moveTo(0, -s * 2.35); c.bezierCurveTo(s * .25, -s * 1.5, s * 1.05, -s * 1.05, s * .82, -s * .32); c.bezierCurveTo(s * .6, s * .22, -s * .6, s * .22, -s * .82, -s * .32); c.bezierCurveTo(-s * 1.0, -s * 1.0, -s * .2, -s * 1.4, 0, -s * 2.35); c.fillStyle = S.red; c.fill(); c.beginPath(); c.ellipse(0, -s * .30, s * .32, s * .44, 0, 0, TAU); c.fillStyle = S.bg0; c.fill(); c.restore();
}
function pictos(c, t) {
  const a = T.rahmen, x = 505;
  // Kakao: Tasse mit rotem Herz-Henkel, zwei Herzen plumpsen hinein
  picAt(c, t, a, T.heute - .05, x + 20, G, c => { const q = pulse(t, a + .62, .3) + pulse(t, a + .9, .3); c.scale(1 + .05 * q, 1 - .05 * q); picMug(c, 215, { handle: S.red, steam: t }); });
  for (const [t0, dx, k] of [[a + .30, -34, S.red], [a + .58, 38, S.ink]]) { const u = P(t, t0, t0 + .32); if (u > 0 && u < 1 && t < T.heute) { c.save(); c.beginPath(); c.rect(0, 1090, W, G - 215 + 6 - 1090); c.clip(); heartPath(c, x + 20 + dx, lerp(1120, G - 180, u * u), 24, .3 * Math.sin(t * 9)); c.fillStyle = k; c.fill(); c.restore(); } }
  label(c, t, a + .05, T.heute - .1, 'KAKAO', x + 20);
  // Heute: Weihnachten
  picAt(c, t, T.heute, T.mehr - .05, x, G, c => picTree(c, 330), { wob: [.012, .8] });
  for (const [dx, dy, r, d] of [[-250, -230, 46, .12], [255, -170, 38, .22], [215, -315, 26, .32], [-215, -95, 24, .4]]) picAt(c, t, T.heute + d, T.mehr - .05, x + dx, G + dy + 10 * Math.sin(t * 2 + dx), c => picSnowflake(c, 0, 0, r, t * .6 + dx));
  label(c, t, T.heute + .05, T.mehr - .1, 'WEIHNACHTEN', x);
  // Mehr hinein: Stern, Herz, Stern, Herz springen im Takt in die Tasse
  const m0 = T.mehr, mx = x + 25, my = G - 215; let pu = 0; for (const q of FLUG) pu += pulse(t, q.t1, .28);
  picAt(c, t, m0, T.warm - .05, mx, G, c => { c.scale(1 + .06 * pu, 1 - .07 * pu); picMug(c, 215, { handle: S.red }); });
  FLUG.forEach((q, i) => { const u = P(t, q.t0, q.t1); if (u <= 0 || u >= 1 || t > T.warm) return; const [px, py] = bogen(mx + [-330, 330, -230, 250][i], G - 120, mx, my + 20, 130, u); c.save(); c.beginPath(); c.rect(0, 1085, W, 600); c.clip(); if (q.k === 'herz') heartPath(c, px, py, 34, u * 2); else star4(c, px, py, 46, u * 4); c.fillStyle = q.k === 'herz' ? S.red : S.ink; c.fill(); c.restore(); });
  label(c, t, m0 + .05, T.warm - .1, 'GANZ VIEL PLATZ', mx - 10);
  // Wärme: Kerze
  if (t > T.warm && t < T.zeit) for (let k = 0; k < 9; k++) { const an = -Math.PI + k / 8 * Math.PI, p = E.outBack(P(t, T.warm + .16 + k * .02, T.warm + .4 + k * .02), 2) * (1 - P(t, T.zeit - .2, T.zeit - .05)), r0 = 100 + 6 * Math.sin(t * 8), cy = G - 232; if (k === 4) continue; inkLine(c, [[x + Math.cos(an) * r0, cy + Math.sin(an) * r0], [x + Math.cos(an) * (r0 + 36 * p), cy + Math.sin(an) * (r0 + 36 * p)]], 9, S.ink, p > .05 ? 1 : 0); }
  picAt(c, t, T.warm, T.zeit - .05, x, G, c => picKerze(c, 315, t));
  label(c, t, T.warm + .05, T.zeit - .1, 'KERZENSCHEIN', x);
  // Zeit füreinander: zwei Figuren rücken zusammen, dazwischen ein Herz
  const zu = E.inOutCubic(P(t, T.zeit + .15, T.zeit + .55)), ab = lerp(210, 92, zu), wp = 5 * Math.sin(t * 5);
  for (const sd of [-1, 1]) picAt(c, t, T.zeit, T.herz - .05, x + sd * ab, G, c => { c.rotate(sd * -.035 * zu); picFigure(c, 285); if (zu > .9) inkLine(c, [[-sd * 25, -165], [-sd * 62, -120 + wp * .3], [-sd * 90, -150]], 20); });
  picAt(c, t, T.zeit + .52, T.herz - .05, x, G - 318 + wp, c => { heartPath(c, 0, 0, 40); c.fillStyle = S.red; c.fill(); });
  label(c, t, T.zeit + .05, T.herz - .1, 'GEMEINSAM', x);
  // Ganz viel Herz: Geschenk, daraus steigt das geschlossene Herz
  const auf = E.outBack(P(t, T.zu - .5, T.zu - .2), 2), weg = E.inOutCubic(P(t, T.zu - .12, T.zu + .25));
  picAt(c, t, T.herz, T.baum - .22, x, G, c => { const q = pulse(t, T.zu, .4); c.scale(1 + .06 * q, 1 - .06 * q); picGift(c, 185, { bow: S.red, lid: auf, lidOff: weg }); }, t < T.zu - .5 ? { rot: .02 * Math.sin(t * 26) * P(t, T.herz + .4, T.herz + .7) } : {});
  label(c, t, T.herz + .05, T.baum - .25, 'FÜR DICH', x);
}

/* ---------- Schluss: der Gruß ---------- */
function gruss(c, t) {
  if (t < T.titel) return; const f1 = 'italic 600 132px Fraunces', L = lay(c, 'Weihnachten', 'italic 600 100px Fraunces', -1), sz = Math.min(164, Math.floor(100 * 850 / L.total)), f2 = `italic 600 ${sz}px Fraunces`;
  const v = c.createLinearGradient(0, 0, 0, 590); v.addColorStop(0, 'rgba(26,5,16,.10)'); v.addColorStop(.5, 'rgba(26,5,16,.34)'); v.addColorStop(1, 'rgba(26,5,16,0)'); c.save(); c.globalAlpha = P(t, T.titel, T.titel + .5); c.fillStyle = v; c.fillRect(0, 0, W, 590); c.restore();
  const o = { t, st: .035, dur: .5, dy: 34, sc: .82, ease: back(1.7), color: '#FFF4EC', shadow: ['rgba(255,166,92,.75)', 34, 0], ls: -1 };
  kin(c, 'Frohe', 540, 292, { ...o, font: f1, t0: T.titel }); kin(c, 'Weihnachten', 540, 430, { ...o, font: f2, t0: T.titel + .22 });
  // Lichtpunkt, der die Buchstaben „schreibt“
  const w = P(t, T.titel, T.titel + .85); if (w > 0 && w < 1) { c.save(); c.globalCompositeOperation = 'lighter'; for (let k = 0; k < 22; k++) { const u = E.inOutSine(clamp(w - k * .012)), x = lerp(110, 980, u), y = 395 - 70 * Math.sin(u * Math.PI * 2); licht(c, x, y, k ? 26 - k : 80, 'gold', (1 - k / 22) * (1 - P(w, .8, 1))); } c.restore(); }
  for (const [x, y, d, r] of [[168, 268, .9, 30], [905, 318, 1.15, 24], [742, 232, 1.4, 20]]) { const p = P(t, T.titel + d, T.titel + d + .35); if (p > 0) sparkle(c, x, y, r * E.outBack(p, 2.2) * (.8 + .2 * Math.sin(t * 4 + x)), .3 * Math.sin(t + x), .95, '#FFE3B4'); }
  const q = E.outCubic(P(t, T.titel + B, T.titel + B + .5)); if (q > 0) { c.save(); c.shadowColor = 'rgba(40,6,18,.8)'; c.shadowBlur = 18; txt(c, 'wünscht dir Herzbloom', 540, 500 + (1 - q) * 18, 'italic 560 54px Fraunces', '#FFD3DA', 'center', 0, q); c.restore(); }
}
function karte(c, t) { const p = E.outBack(P(t, T.karte, T.karte + .55), 1.4); if (p <= 0) return; c.save(); c.translate(0, (1 - p) * 640); followCard(c, t, -5, T.tipp, { y: 1368, sub: 'Shop-Eröffnung · 01.01.2027' }); c.restore(); }

function compose(c, t) {
  buehne(c, t); ground(c, t, T.rahmen, T.baum - .2);
  pictos(c, t); captions(c, t);
  const r = S.red; if (layoutK(t) < .5) S.red = '#FF5876'; if (t < T.baum) loopHeart(c, t); S.red = r;
  gruss(c, t); karte(c, t);
}
const N_ = {}; for (const n of ['far_a', 'far_m', 's1_a', 's1_b', 's1_c', 's1_m', 's2_a', 's2_b', 's2_m', 's3_a', 's3_c', 's3_m', 's4_a', 's4_b', 's4_c', 's4_m', 's5_a', 's5_c', 's5_a2', 's5_c2', 's5_m']) N_[n] = `assets/${n}.jpg`;
startVideo({
  images: { ...N_, avatar: '../../web/assets/herzbloom-avatar.png' }, fonts: ['italic 650 58px Fraunces', 'italic 560 54px Fraunces'], init: glInit, compose,
  fx: { shakes: [[T.stern, 9], [T.rahmen, 3], [T.zu, 5], [T.titel, 5]], blurs: [[T.rahmen, .03], [T.baum, .035]], flashes: [[T.stern, .30, .4, '255,220,170'], [T.zu, .16, .3, '255,236,240'], [T.baum, .5, .5, '255,226,186'], [T.titel, .26, .5, '255,228,196']], vign: t => .8 - .65 * layoutK(t) },
});
