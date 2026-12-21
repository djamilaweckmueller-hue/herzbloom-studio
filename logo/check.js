const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => {
  const b64 = p => fs.readFileSync(path.join(__dirname, '..', 'web', 'fonts', p)).toString('base64');
  const svg = fs.readFileSync(path.join(__dirname, 'export', 'Herzbloom_Logo_dunkel.svg'), 'utf8');
  const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: 760, height: 380 } });
  await page.setContent(`<html><head><style>
  @font-face{font-family:F;src:url(data:font/woff2;base64,${b64('fraunces-latin-full-normal.woff2')});font-weight:100 900}
  @font-face{font-family:F;src:url(data:font/woff2;base64,${b64('fraunces-latin-full-italic.woff2')});font-weight:100 900;font-style:italic}
  body{margin:0;background:#fff} #s{position:absolute;left:0;top:0;opacity:.5} canvas{position:absolute;left:0;top:0}
  </style></head><body><canvas id=c width=760 height=380></canvas><div id=s>${svg}</div></body></html>`);
  await page.evaluate(async () => { await document.fonts.load('600 150px F'); await document.fonts.load('italic 600 150px F'); });
  const info = await page.evaluate(() => {
    // find the wordmark baseline/left in the svg: draw canvas text at same spot using path bbox of 'Herz'
    const paths = document.querySelectorAll('#s path'); const herz = paths[paths.length - 2];
    const bb = herz.getBBox();
    const c = document.getElementById('c').getContext('2d');
    c.font = '600 150px F'; const m = c.measureText('Herz'); const w1 = m.width;
    // align: canvas text left bearing = m.actualBoundingBoxLeft, ascent of 'H' top
    const x = bb.x + m.actualBoundingBoxLeft, y = bb.y + m.actualBoundingBoxAscent;
    c.fillStyle = 'rgba(0,160,255,.6)'; c.fillText('Herz', x, y);
    c.font = 'italic 600 150px F'; c.fillText('bloom', x + w1 + 2, y);
    return { bb: [bb.x, bb.y, bb.width, bb.height], canvasW: w1 };
  });
  console.log(JSON.stringify(info));
  await page.screenshot({ path: path.join(__dirname, 'check_overlay.png') }); await browser.close();
})();
