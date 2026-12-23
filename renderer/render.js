// Rendert Einzelbilder eines Videos im Browser (Playwright + Canvas).
// Aufruf:  VIDEO=videos/2026-12-22 node render.js stills 1.0,2.5,…   (Kontrollbilder nach stills/<name>/)
//          VIDEO=videos/2026-12-22 node render.js part k n           (k-ter von n Teilen aller Frames nach frames/<name>/)
//          VIDEO=videos/2026-12-22 node render.js range a b          (Frames a … b-1)
// VIDEO ist der Ordner unter renderer/ mit index.html (Standard: web = Herztassen-Video vom 21.12.).
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const http = require('http');
const root = __dirname;
const VIDEO = (process.env.VIDEO || 'web').replace(/\/+$/, '');
const NAME = VIDEO === 'web' ? '' : path.basename(VIDEO);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png' };
function serve() { return new Promise(r => { const s = http.createServer((q, res) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root)) { res.writeHead(403); res.end(); return; } fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); res.end(d); }); }); s.listen(0, '127.0.0.1', () => r(s)); }); }
(async () => {
  const [mode, a, b] = process.argv.slice(2);
  const srv = await serve(); const port = srv.address().port;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  let failed = false;
  page.on('console', m => { if (m.type() === 'error') { console.log('PAGE', m.text()); failed = true; } });
  page.on('pageerror', e => { console.log('PAGEERR', e.message); failed = true; });
  await page.goto(`http://127.0.0.1:${port}/${VIDEO}/index.html`);
  await page.evaluate(() => window.ready);
  const fps = await page.evaluate('FPS'), dur = await page.evaluate('DUR');
  const total = Math.round(fps * dur);
  const outDir = path.join(root, mode === 'stills' ? 'stills' : 'frames', NAME);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'fps.txt'), String(fps));
  fs.writeFileSync(path.join(outDir, 'dur.txt'), String(dur));
  const save = async (i, name) => {
    const url = await page.evaluate(i => { window.renderFrame(i); return window.grab(.95); }, i);
    fs.writeFileSync(path.join(outDir, name), Buffer.from(url.split(',')[1], 'base64'));
  };
  const t0 = Date.now();
  if (mode === 'stills') { for (const t of a.split(',')) { const i = Math.min(total - 1, Math.round(parseFloat(t) * fps)); await save(i, `t${parseFloat(t).toFixed(2)}.jpg`); } }
  else {
    let s = +a, e = +b;
    if (mode === 'part') { const step = Math.ceil(total / +b); s = +a * step; e = Math.min(total, s + step); }
    for (let i = s; i < e; i++) await save(i, `f${String(i).padStart(5, '0')}.jpg`);
  }
  console.log('done', mode, a, b || '', ((Date.now() - t0) / 1000).toFixed(1) + 's');
  await browser.close(); srv.close();
  if (failed) process.exit(1);
})();
