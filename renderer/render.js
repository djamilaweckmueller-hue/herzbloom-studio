// usage: node render.js stills t1,t2,...  |  node render.js range start end
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const http = require('http');
const root = path.join(__dirname, 'web');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png' };
function serve() { return new Promise(r => { const s = http.createServer((q, res) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); res.end(d); }); }); s.listen(0, () => r(s)); }); }
(async () => {
  const [mode, a, b] = process.argv.slice(2);
  const srv = await serve(); const port = srv.address().port;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('console', m => { if (m.type() === 'error') console.log('PAGE', m.text()); });
  page.on('pageerror', e => console.log('PAGEERR', e.message));
  await page.goto(`http://localhost:${port}/index.html`);
  await page.evaluate(() => window.ready);
  const outDir = mode === 'stills' ? path.join(__dirname, 'stills') : path.join(__dirname, 'frames');
  fs.mkdirSync(outDir, { recursive: true });
  const save = async (i, name) => {
    const url = await page.evaluate(i => { window.renderFrame(i); return window.grab(.96); }, i);
    fs.writeFileSync(path.join(outDir, name), Buffer.from(url.split(',')[1], 'base64'));
  };
  const t0 = Date.now();
  if (mode === 'stills') { for (const t of a.split(',')) { const i = Math.round(parseFloat(t) * 60); await save(i, `t${parseFloat(t).toFixed(2)}.jpg`); } }
  else { for (let i = +a; i < +b; i++) await save(i, `f${String(i).padStart(5, '0')}.jpg`); }
  console.log('done', mode, ((Date.now() - t0) / 1000).toFixed(1) + 's');
  await browser.close(); srv.close();
})();
