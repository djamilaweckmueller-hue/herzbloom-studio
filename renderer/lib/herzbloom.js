'use strict';
/* Herzbloom – gemeinsame Bibliothek für alle Videos (aus dem Herztassen-Video, 21.12.2026).
   Wird vor dem main.js eines Videos geladen. Ein Video legt nur Szenen, Kamera und compose(c, t) an. */
const W = 1080, H = 1920, FPS = window.VIDEO_FPS || 60, DUR = window.VIDEO_DUR || 15;
const TAU = Math.PI * 2;
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');
const A = {};

/* ---------------- utils ---------------- */
const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
const lerp = (a, b, t) => a + (b - a) * t;
const P = (t, a, b) => clamp((t - a) / (b - a));
const E = {
  lin: t => t,
  outCubic: t => 1 - Math.pow(1 - t, 3),
  inCubic: t => t * t * t,
  inQuart: t => t * t * t * t,
  outQuart: t => 1 - Math.pow(1 - t, 4),
  outQuint: t => 1 - Math.pow(1 - t, 5),
  inOutCubic: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  inOutQuint: t => t < .5 ? 16 * t ** 5 : 1 - Math.pow(-2 * t + 2, 5) / 2,
  inOutSine: t => -(Math.cos(Math.PI * t) - 1) / 2,
  outExpo: t => t >= 1 ? 1 : 1 - Math.pow(2, -10 * t),
  inExpo: t => t <= 0 ? 0 : Math.pow(2, 10 * t - 10),
  inOutExpo: t => t <= 0 ? 0 : t >= 1 ? 1 : t < .5 ? Math.pow(2, 20 * t - 10) / 2 : (2 - Math.pow(2, -20 * t + 10)) / 2,
  outBack: (t, s = 1.70158) => t <= 0 ? 0 : 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2),
  outElastic: t => t <= 0 ? 0 : t >= 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - .75) * (TAU / 3)) + 1,
};
const back = s => t => E.outBack(t, s);
function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function mk(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function pulse(t, t0, d) { if (t < t0) return 0; const x = (t - t0) / d; return Math.exp(-x * 3) * (1 - Math.exp(-x * 40)); }
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function loadImg(n, src) { return new Promise((res, rej) => { const i = new Image(); i.onload = () => { A[n] = i; res(); }; i.onerror = rej; i.src = src; }); }

/* ---------------- palette ---------------- */
const C = {
  wineDeep: '#2E0711', wine: '#4A0F1F', burgundy: '#7E2235', berry: '#A33A52', rose: '#D97A8E',
  blush: '#F7C6CF', cream: '#FFF4EC', gold: '#E2BE7A', ink: '#3B0D18', hot: '#FF5C7A'
};

/* ---------------- heart geometry ---------------- */
const HEART = (() => { const p = []; const n = 140; for (let i = 0; i < n; i++) { const a = i / n * TAU; const x = Math.pow(Math.sin(a), 3); const y = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16 - 0.158; p.push([x, y]); } return p; })();
function heartPath(c, x, y, s, rot = 0) {
  const cs = Math.cos(rot), sn = Math.sin(rot);
  c.beginPath();
  HEART.forEach(([hx, hy], i) => { const X = x + (hx * cs - hy * sn) * s, Y = y + (hx * sn + hy * cs) * s; i ? c.lineTo(X, Y) : c.moveTo(X, Y); });
  c.closePath();
}
function star4(c, x, y, r, rot = 0) {
  c.beginPath();
  for (let k = 0; k < 4; k++) {
    const a = rot + k * Math.PI / 2, a2 = a + Math.PI / 2, am = a + Math.PI / 4;
    const ox = x + Math.cos(a) * r, oy = y + Math.sin(a) * r;
    if (!k) c.moveTo(ox, oy);
    c.quadraticCurveTo(x + Math.cos(am) * r * .13, y + Math.sin(am) * r * .13, x + Math.cos(a2) * r, y + Math.sin(a2) * r);
  }
  c.closePath();
}

/* ---------------- text ---------------- */
const LC = new Map();
function lay(c, text, font, ls = 0) {
  const k = text + '|' + font + '|' + ls; let L = LC.get(k); if (L) return L;
  c.save(); c.font = font; c.letterSpacing = ls + 'px';
  const chars = [...text], xs = [], ws = [];
  for (let i = 0; i < chars.length; i++) { xs.push(c.measureText(chars.slice(0, i).join('')).width); ws.push(c.measureText(chars[i]).width - ls); }
  const total = c.measureText(text).width - ls;
  c.restore(); L = { chars, xs, ws, total }; LC.set(k, L); return L;
}
function kin(c, text, x, y, o) {
  const L = lay(c, text, o.font, o.ls || 0);
  const x0 = o.align === 'left' ? x : o.align === 'right' ? x - L.total : x - L.total / 2;
  const n = L.chars.length, R = rng(o.seed || 7);
  c.save(); c.font = o.font; c.letterSpacing = '0px'; c.textBaseline = 'alphabetic'; c.fillStyle = o.color;
  if (o.mask) { c.beginPath(); c.rect(x0 - 300, y - o.mask[0], L.total + 600, o.mask[0] + o.mask[1]); c.clip(); }
  for (let i = 0; i < n; i++) {
    const r1 = R() * 2 - 1, r2 = R() * 2 - 1;
    const st = o.t0 + i * (o.st || 0);
    const p = (o.ease || E.outCubic)(P(o.t, st, st + (o.dur || .4)));
    if (p <= 0 && P(o.t, st, st + (o.dur || .4)) <= 0) continue;
    let q = 0;
    if (o.out) { const so = o.out.t0 + (o.out.rev ? (n - 1 - i) : i) * (o.out.st || 0); q = (o.out.ease || E.inCubic)(P(o.t, so, so + o.out.dur)); if (q >= 1) continue; }
    const ch = L.chars[i], w = L.ws[i], cx = x0 + L.xs[i] + w / 2;
    c.save();
    c.translate(cx + (1 - p) * (o.dx || 0) * (o.randX ? r1 : 1) + q * ((o.out && o.out.dx) || 0) * r1,
      y + (1 - p) * (o.dy || 0) + q * ((o.out && o.out.dy) || 0) * (o.out && o.out.randY ? (0.6 + 0.4 * Math.abs(r2)) : 1));
    const rot = (1 - p) * (o.rot || 0) * (o.randRot ? r1 : 1) + q * ((o.out && o.out.rot) || 0) * r2;
    if (rot) c.rotate(rot);
    const s = lerp(o.sc ?? 1, 1, p) * lerp(1, (o.out && o.out.sc) ?? 1, q);
    if (s !== 1) c.scale(s, s);
    c.globalAlpha = (o.nofade ? 1 : clamp(p * 1.6)) * (1 - q) * (o.alpha ?? 1);
    if (o.shadow) { c.shadowColor = o.shadow[0]; c.shadowBlur = o.shadow[1]; c.shadowOffsetY = o.shadow[2] || 0; }
    if (o.stroke) { c.lineWidth = o.stroke[1]; c.strokeStyle = o.stroke[0]; c.lineJoin = 'round'; c.strokeText(ch, -w / 2, 0); c.shadowColor = 'transparent'; }
    c.fillText(ch, -w / 2, 0);
    c.restore();
  }
  c.restore();
  return { x0, w: L.total };
}
function txt(c, s, x, y, font, color, align = 'center', ls = 0, alpha = 1) {
  c.save(); c.font = font; c.letterSpacing = ls + 'px'; c.fillStyle = color; c.textAlign = align; c.globalAlpha *= alpha; c.textBaseline = 'alphabetic';
  // compensate trailing letter-spacing for centered text
  c.fillText(s, align === 'center' ? x + ls / 2 : x, y); c.restore();
}

/* ---------------- photo camera ---------------- */
function photo(c, img, cam, alpha = 1, region) {
  let { fx, fy, s, px, py } = cam; const sc = (W / img.width) * s;
  const [x0, y0, x1, y1] = region || [0, 0, W, H];
  fx = clamp(fx, (px - x0) / sc, img.width - (x1 - px) / sc);
  fy = clamp(fy, (py - y0) / sc, img.height - (y1 - py) / sc);
  if (alpha > 0) { c.save(); c.globalAlpha = alpha; c.imageSmoothingQuality = 'high'; c.drawImage(img, px - fx * sc, py - fy * sc, img.width * sc, img.height * sc); c.restore(); }
  return { fx, fy, sc, px, py };
}
const i2c = (m, ix, iy) => [m.px + (ix - m.fx) * m.sc, m.py + (iy - m.fy) * m.sc];
function mixCam(a, b, q) { return { fx: lerp(a.fx, b.fx, q), fy: lerp(a.fy, b.fy, q), s: lerp(a.s, b.s, q), px: lerp(a.px, b.px, q), py: lerp(a.py, b.py, q) }; }

/* ---------------- sprites & precomputed ---------------- */
let SOFT, SOFT2, GRAIN = [], VIGN, HEARTSPR = {}, TEX, TEXC, TW = 2048, TH = 0;
const SNOW = [], BOKEH = [], DUST = [], CONF = [];
function softDot(sz, hard) {
  const c = mk(sz, sz), g = c.getContext('2d'); const gr = g.createRadialGradient(sz / 2, sz / 2, 0, sz / 2, sz / 2, sz / 2);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(hard, 'rgba(255,255,255,.85)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, sz, sz); return c;
}
function heartSprite(col) {
  const c = mk(128, 128), g = c.getContext('2d'); heartPath(g, 64, 66, 56); g.fillStyle = col; g.fill();
  const gr = g.createLinearGradient(20, 10, 100, 110); gr.addColorStop(0, 'rgba(255,255,255,.35)'); gr.addColorStop(.5, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(0,0,0,.18)');
  g.fillStyle = gr; heartPath(g, 64, 66, 56); g.fill(); return c;
}
function initFX() {
  SOFT = softDot(64, .25); SOFT2 = softDot(64, .02);
  for (let k = 0; k < 3; k++) {
    const c = mk(540, 960), g = c.getContext('2d'), id = g.createImageData(540, 960), R = rng(100 + k);
    for (let i = 0; i < id.data.length; i += 4) { const v = R() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; }
    g.putImageData(id, 0, 0); GRAIN.push(c);
  }
  VIGN = mk(W, H); { const g = VIGN.getContext('2d'); const gr = g.createRadialGradient(W / 2, H * .46, H * .28, W / 2, H * .5, H * .78); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.55)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
  for (const [k, col] of Object.entries({ hot: '#FF5C7A', rose: '#E8899B', blush: '#F9CFD7', red: '#C8243F', cream: '#FFF1E6', gold: '#E9C27F', wine: '#8E2236' })) HEARTSPR[k] = heartSprite(col);
  let R = rng(11);
  for (let i = 0; i < 230; i++) SNOW.push({ x: R() * W, y: R() * H, z: Math.pow(R(), 1.6) * .95 + .05, ph: R() * TAU, f: .4 + R() * 1.4 });
  R = rng(21);
  for (let i = 0; i < 26; i++) BOKEH.push({ x: R() * W, y: R() * H, r: 25 + R() * 110, sp: 10 + R() * 40, a: .05 + R() * .12, gold: R() < .35, ph: R() * TAU });
  R = rng(31);
  for (let i = 0; i < 90; i++) DUST.push({ x: R() * W, y: R() * H, r: 1 + R() * 3.2, sp: 15 + R() * 60, ph: R() * TAU, f: 1 + R() * 4 });
  R = rng(41);
  const kinds = ['hot', 'rose', 'blush', 'red', 'cream', 'gold', 'petal', 'petal', 'hot', 'blush'];
  for (let i = 0; i < 90; i++) { const a = -Math.PI / 2 + (R() * 2 - 1) * 1.25; const v = 900 + R() * 1700; CONF.push({ vx: Math.cos(a) * v * (0.8 + R() * .5), vy: Math.sin(a) * v, kind: kinds[(R() * kinds.length) | 0], s: 14 + R() * 30, spin: (R() * 2 - 1) * 9, ph: R() * TAU, drag: .8 + R() * 1.4, delay: R() * .08 }); }
  if (A.bouquet) buildTexBase();
}

/* ---------------- mug texture ---------------- */
let TEXBASE, TFONT = 0;
const PINK = '#F0D8DA';
function buildTexBase() {
  const R = 225, Hm = 540; TH = Math.round(TW * Hm / (TAU * R));
  TEXBASE = mk(TW, TH); const g = TEXBASE.getContext('2d');
  g.fillStyle = '#FBFBFA'; g.fillRect(0, 0, TW, TH);
  const pt = TH * .115, pb = TH * .925;
  g.fillStyle = PINK; g.fillRect(TW * .03, pt, TW * .94, pb - pt);
  // gentle print texture
  const bh = (pb - pt) * .84, bw = bh * A.bouquet.width / A.bouquet.height;
  for (const u of [95 / 360, 265 / 360]) g.drawImage(A.bouquet, u * TW - bw / 2, pt + (pb - pt) * .5 - bh / 2 + 4, bw, bh);
  TEX = mk(TW, TH); TEXC = TEX.getContext('2d');
  // font size such that "Name + Name" spans ~81deg of arc
  g.font = '700 100px OpenSans'; const w100 = g.measureText('Name + Name').width;
  TFONT = Math.round(100 * (TW * 81 / 360) / w100);
}
let texKey = '';
function updateTex(l1, l2, o = {}) {
  const key = [l1, l2, o.c1, o.c2, o.s1, o.s2, o.ph1, o.ph2].join('|'); if (key === texKey) return; texKey = key;
  const g = TEXC; g.drawImage(TEXBASE, 0, 0);
  const pt = TH * .115, pb = TH * .925, ph = pb - pt;
  const cx = TW * .5; const y1 = pt + ph * .45, y2 = pt + ph * .675;
  g.font = `700 ${TFONT}px OpenSans`; g.textBaseline = 'middle'; g.textAlign = 'center'; g.letterSpacing = '0px';
  const line = (s, y, caret, sel, placeholder) => {
    const w = g.measureText(s || ' ').width;
    if (sel) { g.fillStyle = 'rgba(214,74,108,.30)'; g.fillRect(cx - w / 2 - 10, y - TFONT * .62, w + 20, TFONT * 1.24); }
    g.fillStyle = placeholder ? '#1d1a1a' : '#151212'; g.fillText(s, cx, y + TFONT * .02);
    if (caret) { g.fillStyle = '#C2425D'; g.fillRect(cx + w / 2 + 6, y - TFONT * .55, 7, TFONT * 1.1); }
  };
  line(l1, y1, o.c1, o.s1, o.ph1); line(l2, y2, o.c2, o.s2, o.ph2);
}

/* ---------------- mug renderer ---------------- */
const HANDLE = (() => {
  // heart rotated -45deg (cleft up-left, tip down-right), then mapped to (u outward, v vertical) for a LEFT handle
  const a = -Math.PI / 4, cs = Math.cos(a), sn = Math.sin(a);
  const pts = HEART.map(([x, y]) => [x * cs - y * sn, x * sn + y * cs]);
  let mnx = 1e9, mxx = -1e9, mny = 1e9, mxy = -1e9; pts.forEach(([x, y]) => { mnx = Math.min(mnx, x); mxx = Math.max(mxx, x); mny = Math.min(mny, y); mxy = Math.max(mxy, y); });
  return pts.map(([x, y]) => [(mxx - x) / (mxx - mnx), (y - (mny + mxy) / 2) / (mxy - mny)]); // u01: 0 at body, 1 outermost; v: -.5..+.5
})();
function drawHandle(c, R, Hm, phi, ry) {
  const sn = Math.sin(phi), cs = Math.cos(phi);
  const pts = HANDLE.map(([u, v]) => { const r = R + (-0.07 + u * 1.12) * R; return [r * sn, v * Hm * .66 - Hm * .02 + (ry / R) * r * cs]; });
  const path = () => { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); };
  const w = R * .145;
  c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
  path(); c.strokeStyle = 'rgba(40,10,18,.25)'; c.lineWidth = w + 7; c.stroke();
  path(); c.strokeStyle = '#D9D3D3'; c.lineWidth = w + 3; c.stroke();
  path(); c.strokeStyle = '#F7F5F4'; c.lineWidth = w; c.stroke();
  c.translate(-w * .16 * Math.sign(sn || 1), -w * .2);
  path(); c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = w * .3; c.stroke();
  c.restore();
}
function drawMug(c, cx, cy, sc, rot, opt = {}) {
  const R = 225, Hm = 540, ry = R * .14;
  const phiH = -rot;
  c.save(); c.translate(cx, cy); c.scale(sc, sc);
  // contact shadow
  c.save(); c.translate(0, Hm / 2 + ry * .8); c.scale(1, .16);
  let gr = c.createRadialGradient(0, 0, 0, 0, 0, R * 1.5); gr.addColorStop(0, 'rgba(10,0,4,.55)'); gr.addColorStop(.6, 'rgba(10,0,4,.25)'); gr.addColorStop(1, 'rgba(10,0,4,0)');
  c.fillStyle = gr; c.beginPath(); c.arc(0, 0, R * 1.5, 0, TAU); c.fill(); c.restore();
  if (Math.cos(phiH) < 0) drawHandle(c, R, Hm, phiH, ry);
  const top = -Hm / 2;
  c.imageSmoothingQuality = 'high';
  for (let x = -R; x < R; x += 1) {
    const xs = clamp((x + .5) / R, -.9999, .9999); const a = Math.asin(xs);
    let u = ((a + rot) / TAU) % 1; if (u < 0) u += 1;
    const sw = clamp(TW / (TAU * R * Math.cos(a)), 1, 24);
    let sx = u * TW - sw / 2; if (sx < 0) sx = 0; if (sx + sw > TW) sx = TW - sw;
    const yo = ry * Math.sqrt(1 - xs * xs);
    c.drawImage(TEX, sx, 0, sw, TH, x, top + yo, 1.7, Hm);
  }
  // shading
  const body = () => { c.beginPath(); c.moveTo(R, top); c.ellipse(0, top, R, ry, 0, 0, Math.PI); c.lineTo(-R, Hm / 2); c.ellipse(0, Hm / 2, R, ry, 0, Math.PI, 0, true); c.closePath(); };
  body(); gr = c.createLinearGradient(-R, 0, R, 0);
  gr.addColorStop(0, 'rgba(70,20,32,.42)'); gr.addColorStop(.1, 'rgba(70,20,32,.16)'); gr.addColorStop(.3, 'rgba(70,20,32,0)'); gr.addColorStop(.7, 'rgba(70,20,32,0)'); gr.addColorStop(.88, 'rgba(70,20,32,.14)'); gr.addColorStop(1, 'rgba(70,20,32,.45)');
  c.fillStyle = gr; c.fill();
  body(); gr = c.createLinearGradient(-R, 0, R, 0);
  gr.addColorStop(.12, 'rgba(255,255,255,0)'); gr.addColorStop(.2, 'rgba(255,255,255,.38)'); gr.addColorStop(.27, 'rgba(255,255,255,0)'); gr.addColorStop(.93, 'rgba(255,190,205,0)'); gr.addColorStop(.975, 'rgba(255,190,205,.35)'); gr.addColorStop(1, 'rgba(255,190,205,0)');
  c.fillStyle = gr; c.fill();
  body(); gr = c.createLinearGradient(0, top, 0, Hm / 2 + ry); gr.addColorStop(0, 'rgba(255,255,255,.06)'); gr.addColorStop(.85, 'rgba(60,15,25,0)'); gr.addColorStop(1, 'rgba(60,15,25,.22)'); c.fillStyle = gr; c.fill();
  // opening
  c.beginPath(); c.ellipse(0, top, R, ry, 0, 0, TAU); c.fillStyle = '#F3F1F0'; c.fill();
  c.beginPath(); c.ellipse(0, top + 1.5, R - 11, ry - 4.5, 0, 0, TAU);
  gr = c.createLinearGradient(0, top - ry, 0, top + ry); gr.addColorStop(0, '#B9B2B2'); gr.addColorStop(.55, '#D6D1D0'); gr.addColorStop(1, '#ECE9E8'); c.fillStyle = gr; c.fill();
  c.beginPath(); c.ellipse(0, top, R - 1, ry - .5, 0, 0, TAU); c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 2.5; c.stroke();
  if (Math.cos(phiH) >= 0) drawHandle(c, R, Hm, phiH, ry);
  c.restore();
  return { R: R * sc, Hm: Hm * sc, ry: ry * sc, top: cy + top * sc };
}

/* ---------------- fx ---------------- */
function snow(c, t, alpha, layer = 0) {
  c.save();
  for (const s of SNOW) {
    if (layer === 1 && s.z < .8) continue; if (layer === 0 && s.z >= .8) continue;
    const sp = 70 + s.z * 420; const y = ((s.y + sp * t) % (H + 160)) - 80;
    const x = (((s.x + (40 + 120 * s.z) * t + Math.sin(t * s.f + s.ph) * 26 * s.z) % (W + 80)) + W + 80) % (W + 80) - 40;
    const r = 2 + s.z * s.z * 26;
    c.globalAlpha = alpha * (.25 + .6 * s.z) * (s.z > .8 ? .55 : 1);
    c.drawImage(s.z > .8 ? SOFT2 : SOFT, x - r, y - r, r * 2, r * 2);
  }
  c.restore();
}
function hearts(c, list) { for (const h of list) { const spr = HEARTSPR[h.k] || HEARTSPR.hot; c.save(); c.globalAlpha = h.a ?? 1; c.translate(h.x, h.y); c.rotate(h.r || 0); c.drawImage(spr, -h.s, -h.s, h.s * 2, h.s * 2); c.restore(); } }
function glow(c, x, y, r, col, a = 1) { c.save(); c.globalAlpha = a; c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.restore(); }
function sparkle(c, x, y, r, rot, a = 1, col = '#FFFFFF') {
  if (r <= 0 || a <= 0) return;
  glow(c, x, y, r * 2.2, 'rgba(255,220,230,.55)', a);
  c.save(); c.globalAlpha = a; star4(c, x, y, r, rot); c.fillStyle = col; c.shadowColor = 'rgba(255,200,215,.9)'; c.shadowBlur = r * .5; c.fill(); c.restore();
}
function scribble(c, x0, x1, y, p, seed, col, w) {
  if (p <= 0) return; const R = rng(seed); const pts = []; const n = 40;
  for (let i = 0; i <= n; i++) { const u = i / n; pts.push([lerp(x0, x1, u), y + Math.sin(u * 9.5 + 1) * 7 + (R() - .5) * 3 - u * 10]); }
  let len = 0; for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  c.save(); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.setLineDash([len, len]); c.lineDashOffset = len * (1 - p); c.stroke(); c.restore();
}
function bubble(c, x, y, w, h, tx, ty, p, fill) {
  if (p <= 0) return false;
  const s = E.outBack(p, 2.2); const ox = tx, oy = ty;
  c.save(); c.translate(ox, oy); c.scale(s, s); c.translate(-ox, -oy);
  c.shadowColor = 'rgba(20,0,8,.45)'; c.shadowBlur = 40; c.shadowOffsetY = 14;
  c.fillStyle = fill; rr(c, x, y, w, h, 46); c.fill();
  c.beginPath(); const bx = clamp(tx, x + 70, x + w - 70); const by = ty < y ? y + 2 : y + h - 2;
  c.moveTo(bx - 34, by); c.quadraticCurveTo(bx - 10, (by + ty) / 2, tx, ty); c.quadraticCurveTo(bx + 4, (by + ty) / 2 + 6, bx + 36, by); c.closePath(); c.fill();
  c.restore();
  return s;
}

/* ---------------- weitere Effekte (ab 22.12.) ---------------- */
// Herz-Konfetti ab Zeitpunkt t0 aus dem Punkt (ox, oy)
function confettiAt(c, t, t0, ox, oy, life = 2.1) {
  if (t < t0) return; const g = 2300;
  for (const p of CONF) {
    const tt = t - t0 - p.delay; if (tt <= 0) continue;
    const k = p.drag; const ex = (1 - Math.exp(-k * tt)) / k;
    const x = ox + p.vx * ex + Math.sin(tt * 4 + p.ph) * 30 * tt;
    const y = oy + p.vy * ex + .5 * g * tt * tt * .55;
    const a = 1 - P(tt, life - .5, life);
    if (a <= 0) continue;
    if (p.kind === 'petal') { c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(p.ph + p.spin * tt); c.scale(1, Math.cos(tt * 7 + p.ph)); c.beginPath(); c.ellipse(0, 0, p.s * .55, p.s * .32, 0, 0, TAU); c.fillStyle = '#E58BA0'; c.fill(); c.restore(); }
    else hearts(c, [{ x, y, s: p.s * .6, k: p.kind, a, r: p.ph + p.spin * tt * .3 }]);
  }
}
// Herz-Umriss, der sich wie von Hand zeichnet (p = 0 … 1)
function heartStroke(c, x, y, s, p, col, w, seed = 3, rot = 0) {
  if (p <= 0) return;
  const R = rng(seed); const cs = Math.cos(rot), sn = Math.sin(rot);
  for (let pass = 0; pass < 2; pass++) {
    const pts = HEART.map(([hx, hy], i) => { const j = 1 + (R() - .5) * .035; const X = hx * s * j, Y = hy * s * j; return [x + X * cs - Y * sn + pass * 5, y + X * sn + Y * cs + pass * 3]; });
    pts.push(pts[0], pts[1]);
    let len = 0; for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    c.save(); c.beginPath(); pts.forEach(([X, Y], i) => i ? c.lineTo(X, Y) : c.moveTo(X, Y));
    c.strokeStyle = col; c.lineWidth = pass ? w * .45 : w; c.globalAlpha *= pass ? .55 : 1; c.lineCap = 'round'; c.lineJoin = 'round';
    c.setLineDash([len, len]); c.lineDashOffset = len * (1 - clamp(p * (pass ? .96 : 1))); c.stroke(); c.restore();
  }
}
// Kreis-Sticker aus einem Bildausschnitt (ix, iy, ir in Bildpunkten)
function sticker(c, img, ix, iy, ir, x, y, r, rot = 0, a = 1) {
  if (a <= 0 || r <= 0) return;
  c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(rot);
  c.shadowColor = 'rgba(30,0,10,.45)'; c.shadowBlur = 30; c.shadowOffsetY = 12;
  c.beginPath(); c.arc(0, 0, r + 12, 0, TAU); c.fillStyle = '#FFF8F4'; c.fill(); c.shadowColor = 'transparent';
  c.beginPath(); c.arc(0, 0, r, 0, TAU); c.clip(); c.imageSmoothingQuality = 'high';
  c.drawImage(img, ix - ir, iy - ir, ir * 2, ir * 2, -r, -r, r * 2, r * 2);
  c.restore();
}
// dunkler Verlauf von oben, damit Text auf hellen Bildern lesbar bleibt
function topShade(c, a = 1, h = 820, col = '46,7,17') {
  if (a <= 0) return; const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, `rgba(${col},${.62 * a})`); g.addColorStop(.55, `rgba(${col},${.28 * a})`); g.addColorStop(1, `rgba(${col},0)`);
  c.fillStyle = g; c.fillRect(0, 0, W, h);
}
// schräge Farbstreifen als Übergang; drawAfter zeichnet die nächste Szene
function wipeAt(c, t, t0, drawAfter, bands = ['#EFA3B2', '#A33A52', null], ang = -.42) {
  for (let k = 0; k < bands.length; k++) {
    const p = E.inOutCubic(P(t, t0 + k * .07, t0 + .4 + k * .07)); if (p <= 0) continue;
    const e = lerp(1500, -1500, p);
    c.save(); c.translate(540, 960); c.rotate(ang);
    c.beginPath(); c.rect(-1600, e, 3200, 3200); c.clip();
    if (bands[k]) { c.fillStyle = bands[k]; c.fillRect(-1600, e, 3200, 3200); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-1600, e, 3200, 5); }
    else { c.rotate(-ang); c.translate(-540, -960); drawAfter(c, t); }
    c.restore();
  }
}

/* ---------------- Bildaufbau: Kamera-Wackler, Zoom-Unschärfe, Blitze, Vignette, Körnung ---------------- */
let FR, FRC, TMP, TMPC;
// fx = { shakes: [[t0, stärke]], blurs: [[t0, stärke]], blur(t) optional, flashes: [[t0, alpha, dauer, 'r,g,b']] }
function renderWith(compose, fx, t, frame) {
  FRC.setTransform(1, 0, 0, 1, 0, 0); FRC.globalAlpha = 1; FRC.globalCompositeOperation = 'source-over';
  FRC.fillStyle = '#000'; FRC.fillRect(0, 0, W, H);
  compose(FRC, t);
  let dx = 0, dy = 0, dr = 0, amp = 0;
  (fx.shakes || []).forEach(([t0, a], i) => { if (t < t0) return; const e = Math.exp(-(t - t0) * 9) * a; amp += e; dx += Math.sin((t - t0) * 70 + i) * e; dy += Math.cos((t - t0) * 61 + i * 2) * e; dr += Math.sin((t - t0) * 43 + i) * e * .0009; });
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const os = 1 + amp / 260;
  ctx.save(); ctx.translate(W / 2 + dx, H / 2 + dy); ctx.rotate(dr); ctx.scale(os, os); ctx.drawImage(FR, -W / 2, -H / 2); ctx.restore();
  let zb = fx.blur ? fx.blur(t) : 0;
  for (const [t0, a] of (fx.blurs || [])) zb += a * Math.exp(-Math.abs(t - t0) * 20);
  if (zb > .004) {
    TMPC.drawImage(cv, 0, 0);
    ctx.save(); for (let k = 1; k <= 6; k++) { const s = 1 + zb * k / 6; ctx.globalAlpha = .16; ctx.drawImage(TMP, W / 2 - W * s / 2, H / 2 - H * s / 2, W * s, H * s); } ctx.restore();
  }
  for (const [t0, a, d, col] of (fx.flashes || [])) { const v = t >= t0 ? a * (1 - E.outCubic(P(t, t0, t0 + d))) : 0; if (v > 0) { ctx.fillStyle = `rgba(${col},${v})`; ctx.fillRect(0, 0, W, H); } }
  const vg = typeof fx.vign === 'function' ? fx.vign(t) : (fx.vign ?? 1);   // Vignette (hell gestaltete Videos: weniger)
  if (vg > 0) { ctx.globalAlpha = vg; ctx.drawImage(VIGN, 0, 0); ctx.globalAlpha = 1; }
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = .075;
  const gi = GRAIN[frame % 3], R = rng(frame * 13 + 5), ox = -R() * 200, oy = -R() * 200;
  ctx.drawImage(gi, ox, oy, 1280, 2275); ctx.restore();
}
// Start eines Videos: Bilder und Schriften laden, Effekte vorbereiten, renderFrame bereitstellen
function startVideo({ images, fonts = [], init, compose, fx }) {
  window.ready = (async () => {
    await Promise.all(Object.entries(images).map(([k, src]) => loadImg(k, src)));
    await Promise.all(['italic 600 100px Fraunces', '600 100px Fraunces', '800 40px Manrope', '700 40px Manrope', ...fonts].map(f => document.fonts.load(f)));
    await document.fonts.ready;
    FR = mk(W, H); FRC = FR.getContext('2d'); TMP = mk(W, H); TMPC = TMP.getContext('2d');
    initFX(); if (init) init();
    return true;
  })();
  window.renderFrame = (i) => renderWith(compose, fx, i / FPS, i);
  window.grab = (q) => cv.toDataURL('image/jpeg', q || .95);
}
