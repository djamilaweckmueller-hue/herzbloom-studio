'use strict';
/* Herzbloom-Schema · Muster (23.12.2026): der Bloomy-Prolog vom 22.12. im neuen Aufbau.
   Vorlage für alle weiteren Videos: Kopiere diesen Ordner und ersetze Bilder, Untertitel und Piktogramme.
   Text der Inhaberin: „Hallo! Das ist Bloomy. Ab heute wohnt er bei Herzbloom – und hat ganz viel vor.“
   Takt 120 BPM: ein Schlag = 0,5 s; jeder Untertitel beginnt auf einem Schlag.
   Bilder 941×1672: 1 Box mit Tasse · 2 Bloomy lugt heraus · 3 Bloomy winkt · 4 Bloomy umarmt die Tasse. */

const G = S.ground;

schema({
  in: 2.96, d: .32, // Vollbild-Hook → Erklär-Layout (Wechsel 2,8–3,12 s)
  out: 16.5,        // Erklär-Layout → Vollbild-Schluss
  shots: [          // Bild im Rahmen: Brennpunkt f0 → f1 (Bildpunkte), Zoom z0 → z1
    { t: 0, img: 'b1', f0: [470, 870], f1: [500, 800], z0: 1.0, z1: 1.24 },
    { t: 6.5, img: 'b2', f0: [640, 790], f1: [665, 820], z0: 1.28, z1: 1.46 },
    { t: 10.5, img: 'b3', f0: [600, 760], f1: [640, 730], z0: 1.16, z1: 1.34 },
    { t: 12.5, img: 'b4', f0: [520, 950], f1: [540, 930], z0: 1.12, z1: 1.3 },
  ],
  caps: [
    [0.0, 'Diese *Box*'], [0.5, '*wackelt*'], [1.0, 'seit heute'], [1.5, 'Morgen.'], [2.0, 'Keiner weiß,'], [2.5, '*warum*.'],
    [3.0, 'Drinnen:'], [3.5, 'eine *Tasse*.'], [4.0, 'mit *Herz*-Henkel.'], [5.0, 'Aber Tassen'], [5.5, '*wackeln* nicht.'],
    [6.5, 'Also haben wir'], [7.0, '*reingeschaut* …'], [8.0, 'und da war'], [8.5, '*jemand*.'],
    [9.0, '*Klein*.'], [9.5, '*Flauschig*.'], [10.0, 'Mit *Schleife*.'],
    [10.5, 'Er sagt:'], [11.0, '*Hallo!*'], [11.5, 'Das ist'], [12.0, '*Bloomy*.'],
    [12.5, 'Ab heute'], [13.0, 'wohnt er bei'], [13.5, '*Herzbloom*.'], [14.5, 'und hat'], [15.0, 'ganz viel *vor*.'], [16.0, 'Was *genau*?'],
    [16.5, '*Folge* Bloomy,'], [17.5, 'dann verpasst'], [18.0, 'du *nichts*.'],
  ],
  // offenes Herz: öffnet sich mit der Frage „warum?“, schließt sich bei der Antwort „Bloomy.“
  loop: { open: 2.5, at: [540, 690], size: 230, close: 12.0, to: [670, 1250], toSize: 105, pulses: [5.5, 8.5] },
});

/* ---------- Effekte im Bild (werden auf den Rahmen beschnitten) ---------- */
function imgFX(c, t, m, R, shot) {
  if (shot === 0 && t > 4.0 && t < 5.2) { const [x, y] = m.at(250, 760); const a = 1 - P(t, 4.7, 5.2); sparkle(c, x, y, 46 * E.outBack(P(t, 4.0, 4.3), 2), t * 2, a); sparkle(c, x + 60, y - 70, 24 * E.outBack(P(t, 4.1, 4.4), 2), -t * 2, a); }
  if (shot === 1 && t > 8.5 && t < 9.6) { const [x, y] = m.at(690, 800); const a = 1 - P(t, 9.1, 9.6); sparkle(c, x + 90, y - 60, 40 * E.outBack(P(t, 8.5, 8.8), 2), t * 3, a); }
  if (shot === 3) rising(c, t, 12.5, 1 - P(t, 16.2, 16.6));
}
const RISE = (() => { const R = rng(55), a = []; for (let i = 0; i < 16; i++) a.push({ x: 120 + R() * 840, sp: 140 + R() * 200, d: R() * 1.6, s: 12 + R() * 18, ph: R() * TAU, k: ['hot', 'rose', 'blush', 'cream'][(R() * 4) | 0] }); return a; })();
function rising(c, t, t0, a) {
  for (const h of RISE) { const u = t - t0 - h.d; if (u < 0) continue; const y = 940 - u * h.sp; if (y < 180) continue;
    hearts(c, [{ x: h.x + Math.sin(u * 2 + h.ph) * 26, y, s: h.s, k: h.k, a: a * clamp(u * 3) * P(y, 180, 420) * .85, r: Math.sin(u * 3 + h.ph) * .3 }]); }
}

/* ---------- Piktogramme ---------- */
function pictos(c, t) {
  // 3,0–6,5: Box und Tasse. Die Box wackelt, die Tasse nicht.
  const shakeBox = t > 5.0 ? Math.sin(t * 38) * .06 * (1 - P(t, 6.2, 6.45)) : 0;
  picAt(c, t, 3.0, 6.45, 290, G, c => picGift(c, 280), { rot: shakeBox });
  if (t > 5.0 && t < 6.45) picShake(c, 290, G - 150, 190, t);
  label(c, t, 3.05, 6.4, 'DIE BOX', 290);
  const red = t >= 4.0, hp = pulse(t, 4.0, .4);
  picAt(c, t, 3.5, 6.45, 680, G, c => { c.scale(1 + .08 * hp, 1 + .08 * hp); picMug(c, 270, { handle: red ? S.red : S.ink }); });
  label(c, t, 3.55, 6.4, red ? 'HERZ-HENKEL' : 'DIE TASSE', 660);
  picAt(c, t, 5.5, 6.45, 850, G - 150, c => picMark(c, 0, 0, 160, '?', S.red, t, 1));

  // 6,5–10,5: Reinschauen. Augen im Spalt, dann taucht Bloomy auf.
  const lid = E.outBack(P(t, 7.0, 7.35), 2.4), lidOff = E.inOutCubic(P(t, 8.32, 8.6));
  const rise = E.outBack(P(t, 8.5, 8.85), 2.2), sq = pulse(t, 9.0, .35), wig = t > 9.5 && t < 10.0 ? Math.sin(t * 40) * .05 : 0;
  c.save(); c.beginPath(); c.rect(0, 0, W, G - 4); c.clip();   // Bloomy steckt hinter der Box, unter der Bodenlinie unsichtbar
  if (t > 8.45) picAt(c, t, 6.5, 10.45, 470, G + 84 - 179 * rise, c => { c.rotate(wig); c.scale(1 + .12 * sq, 1 - .12 * sq); picTeddy(c, 260, { bow: t >= 10.0 ? S.red : null }); }, { d: .01 });
  c.restore();
  picAt(c, t, 6.5, 10.45, 470, G, c => picGift(c, 300, { lid, lidOff, eyes: t > 7.15, t, look: Math.sin(t * 2) * 6 }));
  picAt(c, t, 8.5, 9.0, 720, G - 150, c => picMark(c, 0, 0, 170, '!', S.red, t, 2));
  label(c, t, 9.0, 9.45, 'KLEIN', 470); label(c, t, 9.5, 9.95, 'FLAUSCHIG', 470); label(c, t, 10.0, 10.45, 'MIT SCHLEIFE', 470);
  if (t >= 10.0 && t < 10.45) { const p = P(t, 10.0, 10.3); sparkle(c, 540, G - 340, 44 * E.outBack(p, 2), t * 3, 1 - p); }

  // 10,5–12,5: Bloomy sagt Hallo. Die Antwort schließt das Herz.
  const wave = t > 11.0 ? Math.sin((t - 11.0) * 11) * .45 + .5 : 0;
  picAt(c, t, 10.5, 12.45, 310, G, c => picTeddy(c, 355, { bow: S.red, wave }));
  picAt(c, t, 10.55, 11.9, 670, 1235, c => picBubble(c, 0, 0, 330, 140, { tail: [-195, 80], dots: t < 11.0 ? t : null, text: t >= 11.0 ? 'Hallo!' : null, size: 66 }), { d: .25 });
  label(c, t, 12.0, 12.45, 'BLOOMY', 310);

  // 12,5–14,5: Er zieht bei Herzbloom ein (hüpft zur Tür).
  const hop = P(t, 13.6, 14.15), hx = lerp(240, 650, E.inOutSine(hop)), hy = G - Math.sin(hop * Math.PI) * 110, hs = 1 - .55 * E.inCubic(hop);
  picAt(c, t, 13.0, 14.45, 650, G, c => { const g = pulse(t, 14.15, .4); c.scale(1 + .06 * g, 1 + .06 * g); picHouse(c, 335); });
  if (hop < 1) picAt(c, t, 12.5, 14.45, hx, hy, c => { c.scale(hs, hs); picTeddy(c, 230, { bow: S.red }); });
  label(c, t, 13.5, 14.45, 'HERZBLOOM', 650);

  // 14,5–16,5: Er hat viel vor – am 01.01. Was genau, bleibt offen.
  picAt(c, t, 15.0, 16.3, 460, G, c => picCalendar(c, 330, { top: 'JANUAR', text: '01.01.', circle: E.inOutCubic(P(t, 15.25, 15.75)) }));
  label(c, t, 15.05, 16.3, 'SHOP-ERÖFFNUNG', 460);
  picAt(c, t, 16.0, 16.3, 720, G - 20, c => picMark(c, 0, 0, 190, '?', S.red, t, 3));
}

function compose(c, t) {
  stage(c, t, imgFX);
  ground(c, t, 3.0, 16.3);
  pictos(c, t);
  captions(c, t);
  loopHeart(c, t);
  followCard(c, t, 16.75, 17.85, { sub: 'Personalisierte Geschenke' });
  endLine(c, t, 18.55, 'SHOP-ERÖFFNUNG · 01.01.2027', 1335);
  endLine(c, t, 18.85, 'Ab 2 Tassen 10 % sparen', 1425, { pill: S.red, font: '800 30px Manrope', ls: 1 });
}

startVideo({
  images: { b1: 'assets/1.jpg', b2: 'assets/2.jpg', b3: 'assets/3.jpg', b4: 'assets/4.jpg', avatar: '../../web/assets/herzbloom-avatar.png' },
  fonts: ['italic 650 58px Fraunces'],
  compose,
  fx: {
    shakes: [[.5, 9], [1.0, 11], [1.5, 13], [3.0, 4], [6.5, 4], [8.5, 6], [10.5, 4], [12.0, 9], [12.5, 4], [16.5, 6]],
    blurs: [[3.0, .035], [16.5, .04]],
    blur: t => .12 * (1 - E.outCubic(P(t, 0, .35))),
    flashes: [[0, 1, .35, '255,255,255'], [12.0, .25, .3, '255,236,240']],
    vign: t => .85 - .7 * layoutK(t),
  },
});
