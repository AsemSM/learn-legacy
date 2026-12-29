// Draw a Practice item's fig into the page and screenshot it. Usage: node qfig.js D9-N6 [D9-N8 ...]
const path = require("path");
const { chromium } = require(path.join(__dirname, "../../../swe363/ch6/_verify/pw/node_modules/playwright-core"));
const deck = "file:///" + path.resolve(__dirname, "../../../../_build/swe326/only-ch9.html").replace(/\\/g, "/");
(async () => {
  const b = await chromium.launch({ channel: "chromium" }).catch(() => chromium.launch());
  const p = await b.newPage({ viewport: { width: 1600, height: 900 } }); const errs = []; p.on("pageerror", e => errs.push(e.message));
  await p.goto(deck, { timeout: 90000 }); await p.waitForTimeout(800);
  for (const id of process.argv.slice(2)) {
    await p.evaluate(id => { const q = (QBK.items||[]).find(x => x.id === id); let d = document.getElementById("qf"); if (!d) { d = document.createElement("div"); d.id = "qf"; d.style.cssText = "position:fixed;left:0;top:0;width:760px;background:var(--fk-paper,#fff);z-index:99999;padding:12px"; document.body.appendChild(d); } d.innerHTML = q.prompt + '<div id="qf2"></div>'; QBK.figOf(document.getElementById("qf2"), q); }, id);
    await p.waitForTimeout(300); await p.locator("#qf").screenshot({ path: path.join(__dirname, "shots", "q-" + id + ".png") });
  }
  console.log(errs.length ? errs.join(" | ") : "no page errors"); await b.close();
})();
