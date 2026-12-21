const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => {
  const e = f => 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, 'export', f)).toString('base64');
  const html = `<html><body style="margin:0;font-family:sans-serif">
  <div style="display:grid;grid-template-columns:1fr 1fr;width:1600px">
   <div style="background:radial-gradient(circle at 50% 45%,#94304A,#4A0F1F 60%,#2E0711);height:520px;display:flex;align-items:center;justify-content:center"><img src="${e('Herzbloom_Logo_hell.png')}" style="width:560px"></div>
   <div style="background:#FFF4EC;height:520px;display:flex;align-items:center;justify-content:center"><img src="${e('Herzbloom_Logo_dunkel.png')}" style="width:560px"></div>
   <div style="background:#4A0F1F;height:260px;display:flex;align-items:center;justify-content:center"><img src="${e('Herzbloom_Logo_quer_hell.png')}" style="width:640px"></div>
   <div style="background:#ffffff;height:260px;display:flex;align-items:center;justify-content:center"><img src="${e('Herzbloom_Logo_quer_dunkel.png')}" style="width:640px"></div>
   <div style="background:#2E0711;height:360px;display:flex;align-items:center;justify-content:space-evenly"><img src="${e('Herzbloom_Icon_hell.png')}" style="width:220px"><img src="${e('Herzbloom_Profilbild.png')}" style="width:260px;border-radius:50%"></div>
   <div style="background:#F7E3E6;height:360px;display:flex;align-items:center;justify-content:space-evenly"><img src="${e('Herzbloom_Icon_dunkel.png')}" style="width:220px"><img src="${e('Herzbloom_Profilbild.png')}" style="width:110px;border-radius:50%"></div>
  </div></body></html>`;
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 1140 } });
  await p.setContent(html); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(__dirname, 'export', 'Herzbloom_Logo_Uebersicht.jpg'), type: 'jpeg', quality: 92 }); await b.close();
})();
