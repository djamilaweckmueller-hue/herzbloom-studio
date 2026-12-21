'use strict';
/* Herzbloom – Herztasse | 15s motion piece | deterministic canvas renderer */
const W = 1080, H = 1920, FPS = 60, DUR = 15;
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
function init() {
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
  buildTexBase();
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

/* ================= SCENE 1: booth / hook ================= */
function boothCam(t) {
  const p0 = E.outExpo(P(t, 0, 1.15));
  let s = lerp(1.65, 1.18, p0) + .02 * t, fx = 520, fy = 560, px = 540, py = 860;
  s += .05 * pulse(t, .533, .4) + .035 * pulse(t, 1.6, .3) + .05 * pulse(t, 2.133, .3);
  const q = E.inOutCubic(P(t, 2.32, 2.78));
  return { fx: lerp(fx, 560, q), fy: lerp(fy, 455, q), s: lerp(s, 1.3 + .02 * (t - 2.78), q), px, py: lerp(py, 470, q) };
}
function ringFX(c, t, m) {
  if (t < 2.1 || t > 2.95) return;
  const [hx, hy] = i2c(m, 705, 430);
  const fade = 1 - P(t, 2.7, 2.95);
  c.save(); c.lineCap = 'round';
  for (let k = 0; k < 3; k++) {
    const ph = ((t - 2.133) * 2.6 + k / 3);
    if (ph < 0) continue; const f = ph % 1; const r = 50 + f * 230;
    c.globalAlpha = (1 - f) * fade;
    c.beginPath(); c.arc(hx, hy, r, -0.95, 0.55); c.strokeStyle = 'rgba(46,7,17,.55)'; c.lineWidth = 20 * (1 - f * .5); c.stroke();
    c.beginPath(); c.arc(hx, hy, r, -0.95, 0.55); c.strokeStyle = C.cream; c.lineWidth = 11 * (1 - f * .5); c.stroke();
  }
  c.restore();
  const j = rng(Math.floor(t * 60));
  const p = E.outBack(P(t, 2.12, 2.3), 2.5) * fade;
  if (p > 0) {
    c.save(); c.translate(Math.min(hx - 20, 760) + (j() - .5) * 10, hy - 250 + (j() - .5) * 10); c.rotate(-.12 + (j() - .5) * .05); c.scale(p, p);
    c.font = 'italic 900 118px Fraunces'; c.textAlign = 'center'; c.lineJoin = 'round';
    c.strokeStyle = C.wineDeep; c.lineWidth = 26; c.strokeText('RRRING!', 0, 0);
    c.strokeStyle = C.cream; c.lineWidth = 12; c.strokeText('RRRING!', 0, 0);
    c.fillStyle = C.hot; c.fillText('RRRING!', 0, 0); c.restore();
  }
}
function sceneBooth(c, t) {
  const m = photo(c, A.booth, boothCam(t));
  let g = c.createLinearGradient(0, H * .42, 0, H); g.addColorStop(0, 'rgba(8,10,26,0)'); g.addColorStop(.5, 'rgba(8,10,26,.6)'); g.addColorStop(1, 'rgba(8,10,26,.9)');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  snow(c, t, 1, 0);
  ringFX(c, t, m);
  const out = 1.82;
  kin(c, 'NOCH KEIN', 540, 1330, { font: '800 50px Manrope', ls: 18, color: '#FFDDE5', t, t0: .1, st: .028, dur: .4, dy: 70, mask: [62, 18], out: { t0: out, st: .015, dur: .25, dy: -60 } });
  kin(c, 'Geschenk?', 540, 1515, { font: 'italic 700 182px Fraunces', color: C.cream, t, t0: .27, st: .03, dur: .32, dy: -380, rot: .6, randRot: true, sc: 1.7, ease: back(1.6), shadow: ['rgba(0,0,0,.55)', 34, 10], out: { t0: out + .03, st: .016, dur: .32, dy: -700, rot: 1.2, sc: .5, randY: true } });
  const sp = E.outCubic(P(t, .72, 1.05)) * (1 - P(t, out, out + .2));
  c.save(); c.globalAlpha = 1 - P(t, out, out + .2); scribble(c, 200, 880, 1572, sp, 5, C.hot, 12); c.restore();
  snow(c, t, 1, 1);
}

/* ================= SCENE 2: split-screen call ================= */
function splitY(t) {
  if (t < 4.4) return lerp(2380, 1005, E.outExpo(P(t, 2.38, 2.8)));
  return lerp(1005, -330, E.inOutCubic(P(t, 4.45, 4.85)));
}
function ladyCam(t, by) {
  const panel = { fx: 480, fy: 690, s: 1.04 + .015 * (t - 2.4), px: 540, py: by + 520 };
  const full = { fx: 470.5, fy: 836, s: 1.03, px: 540, py: 960 };
  let cam = mixCam(panel, full, E.inOutCubic(P(t, 4.45, 4.85)));
  cam = mixCam(cam, { fx: 585, fy: 650, s: 1.17, px: 540, py: 930 }, E.inOutSine(P(t, 4.85, 6.45)));
  cam.s += .045 * pulse(t, 5.333, .4) + .03 * pulse(t, 4.8, .3);
  return cam;
}
function drawLady(c, t, cam, region) {
  const a = E.inOutCubic(P(t, 4.77, 4.85));
  const m = photo(c, A.lady2, cam, a < 1 ? 1 : 0, region);
  if (a > 0) photo(c, A.lady1, cam, a, region);
  // lamp glow pulse (hotline lamp)
  if (t < 4.9) { const [lx, ly] = i2c(m, 112, 905); glow(c, lx, ly, 200 * m.sc, 'rgba(255,60,80,.55)', .35 + .35 * Math.max(0, Math.sin(t * 9))); }
  return m;
}
function cord(c, t, yl, yr, reveal) {
  if (reveal <= 0) return;
  const dx = W + 80, dy = yr - yl, L = Math.hypot(dx, dy), d = [dx / L, dy / L], n = [-d[1], d[0]];
  const N = 1100, loops = 30, r = 19;
  const pt = s => { const bx = -40 + dx * s, by = yl + dy * (bx + 40) / dx; const th = TAU * loops * s; return [bx + n[0] * r * Math.sin(th) + d[0] * r * .5 * Math.cos(th), by + n[1] * r * Math.sin(th) + d[1] * r * .5 * Math.cos(th)]; };
  const path = (ox = 0, oy = 0) => { c.beginPath(); for (let i = 0; i <= N * reveal; i++) { const [x, y] = pt(i / N); i ? c.lineTo(x + ox, y + oy) : c.moveTo(x + ox, y + oy); } };
  c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
  path(0, 6); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 15; c.stroke();
  path(); c.strokeStyle = '#3A0A15'; c.lineWidth = 13; c.stroke();
  path(); c.strokeStyle = '#A3304A'; c.lineWidth = 8.5; c.stroke();
  path(-1.5, -2); c.strokeStyle = 'rgba(255,190,205,.85)'; c.lineWidth = 2.4; c.stroke();
  c.restore();
  return s => { const bx = -40 + dx * s; return [bx, yl + dy * (bx + 40) / dx]; };
}
function sceneCall(c, t) {
  const by = splitY(t), yl = by + 60, yr = by - 60;
  // top: booth
  c.save(); c.beginPath(); c.moveTo(0, 0); c.lineTo(W, 0); c.lineTo(W, yr); c.lineTo(0, yl); c.closePath(); c.clip();
  const m = photo(c, A.booth, boothCam(t));
  let g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, 'rgba(8,10,26,.15)'); g.addColorStop(1, 'rgba(8,10,26,.35)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  snow(c, t, .9, 0); ringFX(c, t, m); snow(c, t, .9, 1);
  // man's bubble
  const bp = P(t, 3.2, 3.42) * (1 - E.inCubic(P(t, 4.3, 4.48)));
  const [mx, my] = i2c(m, 600, 520);
  if (bubble(c, 46, 690, 560, 200, mx - 40, my + 40, bp > 0 && t < 4.48 ? (t < 4.3 ? P(t, 3.2, 3.42) : 1 - P(t, 4.3, 4.48)) : 0, C.cream)) {
    const s = t < 4.3 ? E.outBack(P(t, 3.2, 3.42), 2.2) : E.outBack(1 - P(t, 4.3, 4.48), 2.2);
    c.save(); c.translate(mx - 40, my + 40); c.scale(s, s); c.translate(-(mx - 40), -(my + 40));
    const full1 = 'Hilfe! Ich brauch', full2 = 'ein Geschenk!';
    const n = Math.floor(P(t, 3.3, 3.85) * (full1.length + full2.length));
    txt(c, full1.slice(0, n), 92, 775, '800 46px Manrope', C.ink, 'left');
    txt(c, full2.slice(0, Math.max(0, n - full1.length)), 92, 838, '800 46px Manrope', C.berry, 'left');
    c.restore();
  }
  c.restore();
  // bottom: lady
  c.save(); c.beginPath(); c.moveTo(0, yl); c.lineTo(W, yr); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.clip();
  const lm = drawLady(c, t, ladyCam(t, by), [0, Math.max(0, Math.min(yl, yr)), W, H]);
  c.restore();
  // seam + cord
  c.save(); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  c.beginPath(); c.moveTo(-10, yl); c.lineTo(W + 10, yr); c.strokeStyle = C.cream; c.lineWidth = 8; c.stroke(); c.restore();
  const along = cord(c, t, yl, yr, E.outCubic(P(t, 2.5, 3.05)));
  if (along && t > 2.95) {
    const hl = [];
    for (let k = 0; k < 3; k++) { const s = ((t - 2.95) * .45 + k / 3) % 1; const [x, y] = along(s); const a = clamp(Math.sin(s * Math.PI) * 1.6) * (1 - P(t, 4.3, 4.45)); glow(c, x, y, 70, 'rgba(255,80,110,.6)', a); hl.push({ x, y, s: 30, k: 'hot', a, r: Math.sin(t * 6 + k) * .2 }); }
    hearts(c, hl);
  }
  // hotline label riding on the seam
  const cp = E.outBack(P(t, 2.9, 3.2), 1.8) * (1 - E.inCubic(P(t, 4.3, 4.45)));
  if (cp > 0) {
    c.save(); c.translate(540, by); c.rotate(Math.atan2(yr - yl, W)); c.scale(cp, cp);
    c.shadowColor = 'rgba(20,0,8,.55)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
    rr(c, -370, -46, 740, 92, 46); c.fillStyle = '#2E0711'; c.fill(); c.shadowColor = 'transparent';
    rr(c, -370, -46, 740, 92, 46); c.strokeStyle = 'rgba(247,198,207,.55)'; c.lineWidth = 2.5; c.stroke();
    const blink = .55 + .45 * Math.sin(t * 12);
    glow(c, -322, 0, 36, 'rgba(255,70,95,.8)', blink);
    c.beginPath(); c.arc(-322, 0, 11, 0, TAU); c.fillStyle = `rgba(255,80,105,${.5 + blink * .5})`; c.fill();
    txt(c, 'HERZBLOOM GESCHENK-NOTRUF', -292, 10, '800 26px Manrope', C.cream, 'left', 3);
    for (let k = 0; k < 7; k++) { const hh = 8 + 28 * Math.abs(Math.sin(t * 13 + k * 1.7) * Math.sin(t * 5.3 + k)); rr(c, 238 + k * 15, -hh / 2, 8, hh, 4); c.fillStyle = C.blush; c.fill(); }
    c.restore();
  }
}

/* ================= SCENE 3: idea ================= */
const TIP = [717, 398];
function sceneIdea(c, t) {
  const m = drawLady(c, t, ladyCam(t, -330));
  let g = c.createLinearGradient(0, H * .55, 0, H); g.addColorStop(0, 'rgba(46,7,17,0)'); g.addColorStop(.55, 'rgba(46,7,17,.45)'); g.addColorStop(1, 'rgba(46,7,17,.7)');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  kin(c, 'Ich hab da', 540, 1440, { font: 'italic 600 124px Fraunces', color: C.cream, t, t0: 4.98, st: .028, dur: .45, dy: 150, mask: [140, 40], shadow: ['rgba(30,0,10,.5)', 26, 6] });
  kin(c, 'was für dich.', 540, 1580, { font: 'italic 600 124px Fraunces', color: C.blush, t, t0: 5.2, st: .028, dur: .45, dy: 150, mask: [140, 40], shadow: ['rgba(30,0,10,.5)', 26, 6] });
  // sparkle at fingertip
  const [sx, sy] = i2c(m, TIP[0], TIP[1]);
  const p = E.outBack(P(t, 5.333, 5.6), 2.4);
  const grow = E.inCubic(P(t, 5.85, 6.25));
  const r = p * 70 * (1 + grow * 2.5) * (1 + .08 * Math.sin(t * 14));
  if (p > 0) {
    // rays
    c.save(); c.translate(sx, sy); c.rotate(t * .8); c.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 12; k++) { c.rotate(TAU / 12); const L = (160 + 60 * Math.sin(t * 5 + k)) * p * (1 + grow * 3); const gr = c.createLinearGradient(0, 0, L, 0); gr.addColorStop(0, 'rgba(255,215,225,.38)'); gr.addColorStop(1, 'rgba(255,215,225,0)'); c.fillStyle = gr; c.beginPath(); c.moveTo(0, -5); c.lineTo(L, 0); c.lineTo(0, 5); c.fill(); }
    c.restore();
    sparkle(c, sx, sy, r, t * 1.5, 1);
    sparkle(c, sx + 90, sy - 70, 26 * E.outBack(P(t, 5.45, 5.65), 3), -t * 2, 1);
    sparkle(c, sx - 70, sy - 110, 18 * E.outBack(P(t, 5.55, 5.75), 3), t * 2.5, 1);
  }
  return [sx, sy];
}

/* ================= SCENE 4: mug hero ================= */
const T_TYPE1 = [7.47, 7.98], T_TYPE2 = [8.08, 8.52];
function mugText(t) {
  const n1 = 'Mia + Ben', n2 = '12.05.2023';
  const blink = Math.floor(t * 3.2) % 2 === 0;
  let l1 = 'Name + Name', l2 = 'Datum', o = { ph1: true, ph2: true };
  if (t >= 7.3 && t < T_TYPE1[0]) o.s1 = true;
  if (t >= T_TYPE1[0]) { const k = Math.ceil(P(t, T_TYPE1[0], T_TYPE1[1]) * n1.length); l1 = n1.slice(0, k); o.ph1 = false; o.c1 = t < T_TYPE1[1] + .05 || (t < 8.08 && blink); }
  if (t >= 8.0 && t < T_TYPE2[0]) { o.s2 = true; o.c1 = false; }
  if (t >= T_TYPE2[0]) { const k = Math.ceil(P(t, T_TYPE2[0], T_TYPE2[1]) * n2.length); l2 = n2.slice(0, k); o.ph2 = false; o.c2 = t < T_TYPE2[1] + .05 || (t < 8.9 && blink); }
  return { l1, l2, o };
}
function mugPose(t) {
  const pi = P(t, 6.1, 6.95);
  let cy = lerp(-380, 835, E.outBack(pi, 1.15));
  let sc = lerp(.55, 1.08, E.outCubic(pi));
  let rot = Math.PI - (1 - E.outQuart(P(t, 6.1, 7.15))) * 3 * Math.PI;
  rot += .085 * Math.sin((t - 7.15) * 2.2) * P(t, 7.1, 7.4) * (1 - P(t, 8.75, 8.95));
  let cx = 540;
  const q = E.inOutCubic(P(t, 8.85, 9.6));
  rot = lerp(rot, 1.86, q); cx = lerp(cx, 600, q); sc = lerp(sc, 1.0, q); cy = lerp(cy, 830, q);
  rot += .05 * Math.sin((t - 9.6) * 2) * P(t, 9.6, 9.8);
  const o = E.inCubic(P(t, 10.1, 10.6));
  rot -= o * TAU * 1.1; sc *= 1 + o * .35; cy -= o * 40;
  return { cx, cy, sc, rot };
}
function sceneMug(c, t) {
  // background
  c.fillStyle = C.wineDeep; c.fillRect(0, 0, W, H);
  let gr = c.createRadialGradient(540, 820, 40, 540, 900, 1250); gr.addColorStop(0, '#B4465E'); gr.addColorStop(.38, '#741C31'); gr.addColorStop(.75, '#3E0B18'); gr.addColorStop(1, '#220510');
  c.fillStyle = gr; c.fillRect(0, 0, W, H);
  // rays
  c.save(); c.translate(540, 820); c.rotate(t * .12); c.globalAlpha = .07;
  for (let k = 0; k < 18; k++) { c.rotate(TAU / 18); c.beginPath(); c.moveTo(0, 0); c.lineTo(1600, -95); c.lineTo(1600, 95); c.closePath(); c.fillStyle = '#FFD9E1'; c.fill(); }
  c.restore();
  // marquee outline type
  c.save(); c.font = 'italic 800 300px Fraunces'; c.lineWidth = 2.5; c.strokeStyle = 'rgba(255,214,224,.10)';
  const mw = lay(c, 'Herztasse · ', 'italic 800 300px Fraunces').total; const off = -((t - 6) * 160) % mw;
  for (let k = -1; k < 3; k++) { c.strokeText('Herztasse · ', off + k * mw, 1230); c.strokeText('mit Liebe · ', -off - mw + k * mw, 560); }
  c.restore();
  // bokeh
  c.save(); c.globalCompositeOperation = 'lighter';
  for (const b of BOKEH) { const y = ((b.y - b.sp * t) % (H + 300) + H + 300) % (H + 300) - 150; const x = b.x + Math.sin(t * .7 + b.ph) * 30; c.globalAlpha = b.a; const g2 = c.createRadialGradient(x, y, 0, x, y, b.r); g2.addColorStop(0, b.gold ? 'rgba(255,210,140,.9)' : 'rgba(255,150,175,.9)'); g2.addColorStop(.7, b.gold ? 'rgba(255,210,140,.35)' : 'rgba(255,150,175,.35)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g2; c.beginPath(); c.arc(x, y, b.r, 0, TAU); c.fill(); }
  c.restore();
  // floating hearts
  { const R = rng(77); const hl = []; for (let i = 0; i < 16; i++) { const x = R() * W, y0 = R() * H, sp = 40 + R() * 90, s = 10 + R() * 22; const y = ((y0 - sp * t) % (H + 100) + H + 100) % (H + 100) - 50; hl.push({ x: x + Math.sin(t + i) * 20, y, s, k: R() < .5 ? 'rose' : 'blush', a: .22 + R() * .2, r: Math.sin(t * 1.3 + i) * .3 }); } hearts(c, hl); }
  const pose = mugPose(t);
  glow(c, pose.cx, pose.cy - 30, 560 * pose.sc, 'rgba(255,140,165,.42)', clamp(P(t, 6.2, 6.8)));
  const { l1, l2, o } = mugText(t); updateTex(l1, l2, o);
  // headline
  const hdOut = { t0: 10.05, st: .012, dur: .3, dy: -120 };
  kin(c, 'PERSONALISIERBAR', 540, 250, { font: '800 30px Manrope', ls: 12, color: C.blush, t, t0: 6.55, st: .018, dur: .4, dy: 40, mask: [40, 12], out: hdOut });
  kin(c, 'Die Herztasse', 540, 392, { font: '600 132px Fraunces', color: C.cream, t, t0: 6.62, st: .03, dur: .5, dy: 160, mask: [150, 44], shadow: ['rgba(20,0,8,.45)', 30, 8], out: hdOut });
  // badge
  const bp = E.outBack(P(t, 7.0, 7.35), 2) * (1 - E.inCubic(P(t, 8.7, 8.9)));
  const m = drawMug(c, pose.cx, pose.cy, pose.sc, pose.rot);
  if (bp > 0) {
    c.save(); c.translate(870, 600); c.rotate(-.25 + (1 - bp) * -2 + Math.sin(t * 2) * .05); c.scale(bp, bp);
    c.beginPath(); for (let k = 0; k <= 72; k++) { const a = k / 72 * TAU, r = 102 + 7 * Math.cos(a * 18); k ? c.lineTo(Math.cos(a) * r, Math.sin(a) * r) : c.moveTo(r, 0); } c.closePath();
    c.shadowColor = 'rgba(20,0,8,.45)'; c.shadowBlur = 24; c.shadowOffsetY = 8; c.fillStyle = C.gold; c.fill(); c.shadowColor = 'transparent';
    c.beginPath(); c.arc(0, 0, 82, 0, TAU); c.strokeStyle = 'rgba(74,15,31,.45)'; c.lineWidth = 2; c.setLineDash([5, 6]); c.stroke(); c.setLineDash([]);
    txt(c, 'DEIN', 0, -12, '800 30px Manrope', C.wine, 'center', 4);
    txt(c, 'UNIKAT', 0, 30, '800 36px Manrope', C.wine, 'center', 2);
    heartPath(c, 0, 58, 10); c.fillStyle = C.berry; c.fill();
    c.restore();
  }
  // completion sparkles on mug text
  for (const [t0, yy] of [[T_TYPE1[1], .48], [T_TYPE2[1], .66]]) {
    const p = P(t, t0, t0 + .5); if (p <= 0 || p >= 1) continue;
    const R = rng(Math.round(t0 * 100)); const ty = m.top + m.ry + m.Hm * yy;
    for (let k = 0; k < 9; k++) { const a = R() * TAU, d = (60 + R() * 170) * E.outCubic(p); sparkle(c, pose.cx + Math.cos(a) * d * 1.3, ty + Math.sin(a) * d * .6, (8 + R() * 14) * (1 - p), R() * 3, 1 - p); }
  }
  // configurator card
  cardUI(c, t);
  callouts(c, t, pose, m);
}
function field(c, x, y, w, h, label, value, placeholder, active, caret, sel, done) {
  txt(c, label, x + 4, y - 16, '800 22px Manrope', '#A0566A', 'left', 4);
  rr(c, x, y, w, h, 20); c.fillStyle = '#FFFFFF'; c.fill();
  rr(c, x, y, w, h, 20); c.strokeStyle = active ? '#C2425D' : '#EBC4CC'; c.lineWidth = active ? 3.5 : 2.5; c.stroke();
  c.save(); c.font = '700 44px Manrope'; c.letterSpacing = '0px'; c.textBaseline = 'middle';
  const s = value || placeholder; const tw = c.measureText(s).width;
  if (sel) { c.fillStyle = 'rgba(194,66,93,.22)'; c.fillRect(x + 26, y + h / 2 - 28, tw + 8, 56); }
  c.fillStyle = value ? C.ink : '#B89BA2'; c.fillText(s, x + 30, y + h / 2 + 2);
  if (caret) { c.fillStyle = '#C2425D'; c.fillRect(x + 32 + (value ? tw : 0), y + h / 2 - 25, 4, 50); }
  c.restore();
  if (done > 0) { c.save(); c.translate(x + w - 46, y + h / 2); c.scale(E.outBack(done, 3), E.outBack(done, 3)); c.beginPath(); c.arc(0, 0, 22, 0, TAU); c.fillStyle = '#C2425D'; c.fill(); c.beginPath(); c.moveTo(-10, 1); c.lineTo(-3, 8); c.lineTo(11, -7); c.strokeStyle = '#fff'; c.lineWidth = 5; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); c.restore(); }
}
function cardUI(c, t) {
  const pin = E.outExpo(P(t, 7.1, 7.5)), pout = E.inCubic(P(t, 8.72, 9.0));
  if (pin <= 0 || pout >= 1) return;
  const y = lerp(2050, 1290, pin) + pout * 800;
  c.save(); c.translate(540, y + 200); c.rotate((1 - pin) * .12 - pout * .08); c.translate(-540, -(y + 200));
  c.shadowColor = 'rgba(15,0,6,.55)'; c.shadowBlur = 60; c.shadowOffsetY = 24;
  rr(c, 110, y, 860, 410, 44); c.fillStyle = '#FFF7F3'; c.fill(); c.shadowColor = 'transparent';
  heartPath(c, 166, y + 58, 15); c.fillStyle = '#C2425D'; c.fill();
  txt(c, 'PERSONALISIEREN', 196, y + 68, '800 25px Manrope', '#7E2235', 'left', 5);
  txt(c, 'Live-Vorschau', 912, y + 68, '700 24px Manrope', '#B07A86', 'right', 0);
  const mt = mugText(t);
  const a1 = t < 8.0, a2 = t >= 8.0;
  const blink = Math.floor(t * 3.2) % 2 === 0;
  field(c, 160, y + 130, 760, 96, 'NAMEN', mt.o.ph1 ? '' : mt.l1, 'Name + Name', a1, a1 && (t >= T_TYPE1[0] ? (t < T_TYPE1[1] + .05 || blink) : blink), !!mt.o.s1, P(t, 7.98, 8.2));
  field(c, 160, y + 290, 760, 96, 'DATUM', mt.o.ph2 ? '' : mt.l2, 'TT.MM.JJJJ', a2, a2 && t < 8.9 && (t < T_TYPE2[1] + .05 || blink), !!mt.o.s2, P(t, 8.52, 8.74));
  c.restore();
}
function callouts(c, t, pose, m) {
  const items = [
    { t0: 9.55, label: 'Herz-Henkel', lx: 70, ly: 1300, target: () => { const phi = -pose.rot; const r = 225 * (1 + .75); return [pose.cx + Math.sin(phi) * r * pose.sc, pose.cy + 110 * pose.sc]; } },
    { t0: 9.8, label: 'Rosen-Motiv', lx: 610, ly: 1385, target: () => { const phi = 95 / 180 * Math.PI - pose.rot; return [pose.cx + Math.sin(phi) * 225 * pose.sc, pose.cy + 40 * pose.sc]; } },
  ];
  for (const it of items) {
    const p = P(t, it.t0, it.t0 + .45), out = P(t, 10.1, 10.3); if (p <= 0 || out >= 1) continue;
    const [tx, ty] = it.target();
    const w = lay(c, it.label, '800 36px Manrope', 1).total + 110;
    const ax = it.lx + w / 2, ay = it.ly - 46;
    c.save(); c.globalAlpha = 1 - out;
    // leader line
    const lp = E.outCubic(P(t, it.t0, it.t0 + .3));
    c.beginPath(); c.moveTo(tx, ty); c.lineTo(lerp(tx, ax, lp), lerp(ty, ay, lp)); c.strokeStyle = C.cream; c.lineWidth = 3; c.stroke();
    const dp = E.outBack(P(t, it.t0, it.t0 + .25), 3);
    c.beginPath(); c.arc(tx, ty, 11 * dp, 0, TAU); c.fillStyle = C.cream; c.fill();
    c.beginPath(); c.arc(tx, ty, 11 * dp + 10 + 8 * Math.sin(t * 8), 0, TAU); c.strokeStyle = 'rgba(255,244,236,.5)'; c.lineWidth = 2; c.stroke();
    const pp = E.outBack(P(t, it.t0 + .15, it.t0 + .45), 2.2);
    if (pp > 0) {
      c.translate(ax, it.ly); c.scale(pp, pp);
      c.shadowColor = 'rgba(15,0,6,.5)'; c.shadowBlur = 26; c.shadowOffsetY = 8;
      rr(c, -w / 2, -46, w, 92, 46); c.fillStyle = C.cream; c.fill(); c.shadowColor = 'transparent';
      heartPath(c, -w / 2 + 46, 1, 14); c.fillStyle = '#C2425D'; c.fill();
      txt(c, it.label, -w / 2 + 76, 13, '800 36px Manrope', C.wine, 'left', 1);
    }
    c.restore();
  }
}

/* ================= SCENE 5: payoff ================= */
function manCam(t) {
  const p = E.outQuart(P(t, 10.35, 11.8));
  return { fx: lerp(565, 500, p), fy: lerp(870, 790, p), s: lerp(1.42, 1.09, p) + .01 * (t - 10.6) + .03 * pulse(t, 10.667, .4), px: 540, py: lerp(830, 880, p) };
}
function sceneMan(c, t) {
  const m = photo(c, A.man, manCam(t));
  let g = c.createLinearGradient(0, H * .6, 0, H); g.addColorStop(0, 'rgba(46,7,17,0)'); g.addColorStop(.5, 'rgba(46,7,17,.55)'); g.addColorStop(1, 'rgba(46,7,17,.85)');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  // doodle circle around personalised text
  const dp = E.inOutCubic(P(t, 11.25, 11.7));
  if (dp > 0) {
    const [ex, ey] = i2c(m, 565, 880); const rx = 150 * m.sc, ry = 92 * m.sc;
    c.save(); c.beginPath(); const n = 80, turns = 1.12;
    for (let i = 0; i <= n * dp; i++) { const a = -2.2 + i / n * TAU * turns; const wob = 1 + .04 * Math.sin(i * .5) + i / n * .06; const X = ex + Math.cos(a) * rx * wob, Y = ey + Math.sin(a) * ry * wob - 6; i ? c.lineTo(X, Y) : c.moveTo(X, Y); }
    c.strokeStyle = C.hot; c.lineWidth = 9; c.lineCap = 'round'; c.lineJoin = 'round'; c.shadowColor = 'rgba(255,255,255,.6)'; c.shadowBlur = 10; c.stroke(); c.restore();
    const lp = E.outBack(P(t, 11.6, 11.9), 2.5);
    if (lp > 0) { c.save(); c.translate(ex + 10, ey - ry * 1.32); c.rotate(-.06); c.scale(lp, lp); c.font = 'italic 700 56px Fraunces'; c.textAlign = 'center'; c.lineJoin = 'round'; c.strokeStyle = C.cream; c.lineWidth = 10; c.strokeText('eure Namen!', 0, 0); c.fillStyle = C.hot; c.fillText('eure Namen!', 0, 0); c.restore(); }
  }
  // confetti
  confetti(c, t, i2c(m, 495, 985));
  kin(c, 'Geschenk', 540, 1525, { font: '700 150px Fraunces', color: C.cream, t, t0: 10.8, st: .03, dur: .45, dy: 170, mask: [160, 46], shadow: ['rgba(30,0,10,.5)', 28, 8] });
  kin(c, 'gerettet.', 540, 1670, { font: 'italic 700 150px Fraunces', color: C.blush, t, t0: 11.0, st: .03, dur: .45, dy: 170, mask: [160, 50], shadow: ['rgba(30,0,10,.5)', 28, 8] });
}
function confetti(c, t, [ox, oy]) {
  const t0 = 10.667; if (t < t0) return; const g = 2300;
  for (const p of CONF) {
    const tt = t - t0 - p.delay; if (tt <= 0) continue;
    const k = p.drag; const ex = (1 - Math.exp(-k * tt)) / k;
    const x = ox + p.vx * ex + Math.sin(tt * 4 + p.ph) * 30 * tt;
    const y = oy + p.vy * ex + .5 * g * tt * tt * .55;
    const a = 1 - P(tt, 1.6, 2.1);
    if (p.kind === 'petal') { c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(p.ph + p.spin * tt); c.scale(1, Math.cos(tt * 7 + p.ph)); c.beginPath(); c.ellipse(0, 0, p.s * .55, p.s * .32, 0, 0, TAU); c.fillStyle = '#E58BA0'; c.fill(); c.restore(); }
    else hearts(c, [{ x, y, s: p.s * .6, k: p.kind, a, r: p.ph + p.spin * tt * .3 }]);
  }
}

/* ================= SCENE 6: end card ================= */
function sceneEnd(c, t) {
  c.fillStyle = C.wine; c.fillRect(0, 0, W, H);
  let gr = c.createRadialGradient(540, 820, 50, 540, 900, 1200); gr.addColorStop(0, '#94304A'); gr.addColorStop(.45, '#5E1427'); gr.addColorStop(1, '#260510');
  c.fillStyle = gr; c.fillRect(0, 0, W, H);
  c.save(); c.translate(540, 700); c.rotate(-t * .08); c.globalAlpha = .06;
  for (let k = 0; k < 16; k++) { c.rotate(TAU / 16); c.beginPath(); c.moveTo(0, 0); c.lineTo(1700, -110); c.lineTo(1700, 110); c.closePath(); c.fillStyle = '#FFE2C2'; c.fill(); }
  c.restore();
  // dust
  c.save(); c.globalCompositeOperation = 'lighter';
  for (const d of DUST) { const y = ((d.y - d.sp * t) % H + H) % H; const tw = .35 + .65 * Math.abs(Math.sin(t * d.f + d.ph)); c.globalAlpha = tw * .8; c.drawImage(SOFT, d.x - d.r * 3, y - d.r * 3, d.r * 6, d.r * 6); }
  c.restore();
  // arch photo
  const ap = E.outQuint(P(t, 12.82, 13.4));
  const ax = 540, aw = 520, ah = 700, atop = 250;
  if (ap > 0) {
    c.save(); c.translate(ax, atop + ah); c.scale(lerp(.86, 1, ap), lerp(.86, 1, ap)); c.translate(-ax, -(atop + ah));
    const arch = (inset) => { const x0 = ax - aw / 2 - inset, x1 = ax + aw / 2 + inset, r = aw / 2 + inset, yb = atop + ah + inset; c.beginPath(); c.moveTo(x0, yb); c.lineTo(x0, atop + r - inset); c.arc(ax, atop + r - inset, r, Math.PI, 0); c.lineTo(x1, yb); c.closePath(); };
    // gold frames
    const reveal = E.outCubic(P(t, 12.85, 13.35));
    c.beginPath(); c.rect(0, atop + ah + 40 - (ah + 120) * reveal, W, (ah + 120) * reveal + 10); c.clip();
    arch(26); c.strokeStyle = 'rgba(226,190,122,.45)'; c.lineWidth = 2; c.stroke();
    c.save(); c.shadowColor = 'rgba(10,0,4,.6)'; c.shadowBlur = 50; c.shadowOffsetY = 20; arch(12); c.fillStyle = C.gold; c.fill(); c.restore();
    c.save(); arch(0); c.clip();
    const z = 1.0 + .06 * P(t, 12.8, 15);
    const sw = 620, sh = sw * ah / aw, sx = 465 - 150 - sw / 2 / z, sy = 790 - 360 - sh / 2 / z;
    c.drawImage(A.life, sx, sy, sw / z, sh / z, ax - aw / 2, atop, aw, ah);
    let vg = c.createLinearGradient(0, atop, 0, atop + ah); vg.addColorStop(.6, 'rgba(46,7,17,0)'); vg.addColorStop(1, 'rgba(46,7,17,.35)'); c.fillStyle = vg; c.fillRect(0, atop, W, ah);
    c.restore();
    c.restore();
  }
  // bloom mark
  const iy = 1078;
  for (let k = 0; k < 5; k++) {
    const p = E.outBack(P(t, 13.1 + k * .05, 13.45 + k * .05), 2.2); if (p <= 0) continue;
    const a = -Math.PI / 2 + k * TAU / 5 + (1 - p) * -1.2;
    const d = 33.5 * p;
    c.save(); c.translate(540 + Math.cos(a) * d, iy + Math.sin(a) * d); c.rotate(a - Math.PI / 2 + Math.PI); c.scale(p, p);
    heartPath(c, 0, 0, 25); c.fillStyle = [ '#F08DA2', C.blush, '#F08DA2', '#F08DA2', C.blush][k]; c.fill(); c.restore();
  }
  const cp = E.outBack(P(t, 13.35, 13.6), 3); if (cp > 0) { c.beginPath(); c.arc(540, iy, 8 * cp, 0, TAU); c.fillStyle = C.gold; c.fill(); }
  // wordmark
  const wf1 = '600 150px Fraunces', wf2 = 'italic 600 150px Fraunces';
  const w1 = lay(c, 'Herz', wf1).total, w2 = lay(c, 'bloom', wf2).total; const wx = 540 - (w1 + w2) / 2;
  kin(c, 'Herz', wx, 1270, { align: 'left', font: wf1, color: C.cream, t, t0: 13.333, st: .04, dur: .5, dy: 170, mask: [160, 50], shadow: ['rgba(10,0,4,.45)', 30, 8] });
  kin(c, 'bloom', wx + w1 + 2, 1270, { align: 'left', font: wf2, color: C.blush, t, t0: 13.49, st: .04, dur: .5, dy: 170, mask: [160, 50], shadow: ['rgba(10,0,4,.45)', 30, 8] });
  const tp = E.outCubic(P(t, 13.75, 14.15));
  if (tp > 0) { c.save(); c.globalAlpha = tp; c.translate(0, (1 - tp) * 24); txt(c, 'PERSONALISIERTE GESCHENKE MIT HERZ', 540, 1345, '700 27px Manrope', '#F2C9D0', 'center', 5); c.restore(); }
  // CTA
  const bp = E.outBack(P(t, 13.867, 14.2), 2.2);
  if (bp > 0) {
    c.save(); c.translate(540, 1490); c.scale(bp, bp);
    c.shadowColor = 'rgba(10,0,4,.5)'; c.shadowBlur = 40; c.shadowOffsetY = 14;
    rr(c, -330, -60, 660, 120, 60); c.fillStyle = C.cream; c.fill(); c.shadowColor = 'transparent';
    c.save(); rr(c, -330, -60, 660, 120, 60); c.clip();
    const sx = lerp(-600, 600, E.inOutCubic(P(t, 14.4, 14.85)));
    const sg = c.createLinearGradient(sx - 120, 0, sx + 120, 0); sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(.5, 'rgba(255,215,225,.95)'); sg.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = sg; c.save(); c.transform(1, 0, -.35, 1, 0, 0); c.fillRect(-800, -70, 1600, 140); c.restore(); c.restore();
    txt(c, 'Jetzt Tasse gestalten', -26, 14, '800 40px Manrope', C.wine, 'center', 0);
    const ax2 = 232 + 6 * Math.sin(t * 8); c.beginPath(); c.moveTo(ax2 - 18, 0); c.lineTo(ax2 + 14, 0); c.moveTo(ax2 + 1, -14); c.lineTo(ax2 + 15, 0); c.lineTo(ax2 + 1, 14);
    c.strokeStyle = C.wine; c.lineWidth = 6; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke();
    c.restore();
  }
  // feature row
  const feats = ['Eure Namen', 'Euer Datum', 'Herz-Henkel']; const fx0 = [250, 540, 830];
  feats.forEach((f, k) => { const p = E.outCubic(P(t, 14.15 + k * .08, 14.5 + k * .08)); if (p <= 0) return; c.save(); c.globalAlpha = p; c.translate(fx0[k], 1660 + (1 - p) * 30); heartPath(c, 0, -46, 13); c.fillStyle = '#F08DA2'; c.fill(); txt(c, f, 0, 0, '700 30px Manrope', C.cream, 'center', 0); c.restore(); });
}

/* ================= transitions & compositing ================= */
let FR, FRC, TMP, TMPC;
function wipeBands(c, t, drawAfter) {
  const ang = -.42; const bands = ['#EFA3B2', '#A33A52', null];
  for (let k = 0; k < 3; k++) {
    const p = E.inOutCubic(P(t, 12.45 + k * .07, 12.85 + k * .07)); if (p <= 0) continue;
    const e = lerp(1500, -1500, p);
    c.save(); c.translate(540, 960); c.rotate(ang);
    c.beginPath(); c.rect(-1600, e, 3200, 3200); c.clip();
    if (bands[k]) { c.fillStyle = bands[k]; c.fillRect(-1600, e, 3200, 3200); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-1600, e, 3200, 5); }
    else { c.rotate(-ang); c.translate(-540, -960); drawAfter(c, t); }
    c.restore();
  }
}
function compose(c, t) {
  c.save();
  if (t < 2.38) sceneBooth(c, t);
  else if (t < 4.85) sceneCall(c, t);
  else if (t < 6.05) sceneIdea(c, t);
  else if (t < 6.42) {
    const [sx, sy] = sceneIdea(c, t);
    const r = E.inQuart(P(t, 6.05, 6.42)) * 2300;
    c.save(); c.beginPath(); c.arc(sx, sy, r, 0, TAU); c.clip(); sceneMug(c, t); c.restore();
    c.save(); c.beginPath(); c.arc(sx, sy, r, 0, TAU); c.fillStyle = `rgba(255,236,240,${1 - P(r, 0, 1100)})`; c.fill(); c.restore();
    sparkle(c, sx, sy, 140 * (1 - P(t, 6.1, 6.35)), t * 1.5, 1 - P(t, 6.15, 6.35));
    c.beginPath(); c.arc(sx, sy, r, 0, TAU); c.strokeStyle = C.cream; c.lineWidth = 16 * (1 - P(t, 6.25, 6.42)); c.stroke();
  }
  else if (t < 10.35) sceneMug(c, t);
  else if (t < 10.667) {
    sceneMug(c, t);
    const p = E.inCubic(P(t, 10.35, 10.667)); const s = p * 2600; const pose = mugPose(t);
    c.save(); heartPath(c, 540, pose.cy, s); c.clip(); sceneMan(c, t); c.restore();
    heartPath(c, 540, pose.cy, s); c.strokeStyle = C.cream; c.lineWidth = 14; c.stroke();
  }
  else if (t < 12.45) sceneMan(c, t);
  else if (t < 13.0) { sceneMan(c, t); wipeBands(c, t, sceneEnd); }
  else sceneEnd(c, t);
  c.restore();
}
const SHAKES = [[.533, 16], [1.6, 7], [2.133, 9], [4.8, 6], [6.42, 14], [10.667, 12], [12.85, 6]];
function render(t, frame) {
  FRC.setTransform(1, 0, 0, 1, 0, 0); FRC.globalAlpha = 1; FRC.globalCompositeOperation = 'source-over';
  FRC.fillStyle = '#000'; FRC.fillRect(0, 0, W, H);
  compose(FRC, t);
  // shake
  let dx = 0, dy = 0, dr = 0, amp = 0;
  SHAKES.forEach(([t0, a], i) => { if (t < t0) return; const e = Math.exp(-(t - t0) * 9) * a; amp += e; dx += Math.sin((t - t0) * 70 + i) * e; dy += Math.cos((t - t0) * 61 + i * 2) * e; dr += Math.sin((t - t0) * 43 + i) * e * .0009; });
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const os = 1 + amp / 260;
  ctx.save(); ctx.translate(W / 2 + dx, H / 2 + dy); ctx.rotate(dr); ctx.scale(os, os); ctx.drawImage(FR, -W / 2, -H / 2); ctx.restore();
  // zoom blur on hits
  let zb = .16 * (1 - E.outCubic(P(t, 0, .35)));
  for (const [t0, a] of [[4.8, .03], [6.42, .08], [10.667, .06], [12.85, .04]]) zb += a * Math.exp(-Math.abs(t - t0) * 20);
  if (zb > .004) {
    TMPC.drawImage(cv, 0, 0);
    ctx.save(); for (let k = 1; k <= 6; k++) { const s = 1 + zb * k / 6; ctx.globalAlpha = .16; ctx.drawImage(TMP, W / 2 - W * s / 2, H / 2 - H * s / 2, W * s, H * s); } ctx.restore();
  }
  // flashes
  const fl = [[0, 1, .35, '255,255,255'], [6.42, .55, .3, '255,215,225'], [10.667, .45, .3, '255,240,235'], [5.333, .18, .25, '255,235,240'], [4.8, .28, .22, '255,240,244']];
  for (const [t0, a, d, col] of fl) { const v = t >= t0 ? a * (1 - E.outCubic(P(t, t0, t0 + d))) : 0; if (v > 0) { ctx.fillStyle = `rgba(${col},${v})`; ctx.fillRect(0, 0, W, H); } }
  // vignette & grain
  ctx.drawImage(VIGN, 0, 0);
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = .075;
  const gi = GRAIN[frame % 3], R = rng(frame * 13 + 5), ox = -R() * 200, oy = -R() * 200;
  ctx.drawImage(gi, ox, oy, 1280, 2275); ctx.restore();
}

window.ready = (async () => {
  await Promise.all([loadImg('booth', 'assets/4.jpg'), loadImg('lady1', 'assets/1.jpg'), loadImg('lady2', 'assets/2.jpg'), loadImg('man', 'assets/3.jpg'), loadImg('bouquet', 'assets/bouquet.png'), loadImg('life', 'assets/life.jpg')]);
  await Promise.all(['italic 700 100px Fraunces', '600 100px Fraunces', '800 40px Manrope', '700 40px Manrope', '700 40px OpenSans'].map(f => document.fonts.load(f)));
  await document.fonts.ready;
  FR = mk(W, H); FRC = FR.getContext('2d'); TMP = mk(W, H); TMPC = TMP.getContext('2d');
  init();
  return true;
})();
window.renderFrame = (i) => { render(i / FPS, i); };
window.grab = (q) => cv.toDataURL('image/jpeg', q || .95);
