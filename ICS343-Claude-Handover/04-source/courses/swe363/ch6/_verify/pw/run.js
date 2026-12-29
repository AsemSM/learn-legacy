const { chromium } = require("playwright-core");
const express = require("../e5/node_modules/express");
const path = require("path");
(async () => {
  const app = express(); app.use(express.static(path.join(__dirname, "site")));
  const srv = await new Promise(r => { const s = app.listen(0, () => r(s)); }); const port = srv.address().port;
  const b = await chromium.launch({ executablePath: process.env.LOCALAPPDATA + "/ms-playwright/chromium-1259/chrome-win64/chrome.exe" });
  for (const [name, url] of [["ok", `http://localhost:${port}/ok.html`], ["notype", `http://localhost:${port}/notype.html`], ["bare", `http://localhost:${port}/bare.html`], ["noimport", `http://localhost:${port}/noimport.html`], ["classic", `http://localhost:${port}/classic.html`], ["file://", "file:///" + path.join(__dirname, "site", "ok.html").replace(/\\/g, "/")]]) {
    const p = await b.newPage(); const out = [];
    p.on("console", m => out.push("console:" + m.text())); p.on("pageerror", e => out.push("pageerror:" + e.message));
    await p.goto(url); await p.waitForTimeout(400); console.log("== " + name + "\n  " + out.join("\n  ")); await p.close();
  }
  await b.close(); srv.close();
})();
