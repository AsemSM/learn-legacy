// For every ch8 slide at 1600x900: where does the Remember line end (must be <= 830), and the figure's bottom. Usage: node fit.js
const path = require("path"), fs = require("fs");
const { chromium } = require(path.join(__dirname, "../../../swe363/ch6/_verify/pw/node_modules/playwright-core"));
const deck = "file:///" + path.resolve(__dirname, "../../../../_build/swe326/only-ch8.html").replace(/\\/g, "/");
const ids = [...fs.readFileSync(path.join(__dirname, "../content.js"), "utf8").matchAll(/\{id:'([a-z0-9-]+)',s:/g)].map(m => m[1]);
(async () => {
  const b = await chromium.launch({ channel: "chromium" }).catch(() => chromium.launch());
  const p = await b.newPage({ viewport: { width: 1600, height: 900 } }); const errs = []; p.on("pageerror", e => errs.push(e.message));
  for (const id of ids) {
    await p.goto(deck + "#ch8-" + id, { timeout: 90000 }); await p.waitForTimeout(500);
    const r = await p.evaluate(() => { const l = [...document.querySelectorAll('.rl')].find(e => e.offsetParent); return l ? Math.round(l.parentElement.getBoundingClientRect().bottom) : null });
    console.log((r && r > 830 ? 'LOW ' : 'ok  ') + id + ' ' + r);
  }
  await b.close(); console.log(errs.length ? "ERRORS: " + errs.join(" | ") : "no page errors");
})();
