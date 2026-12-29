// Screenshot each ch9 problem set in Practice (1600x900). Usage: node pset.js
const path = require("path");
const { chromium } = require(path.join(__dirname, "../../../swe363/ch6/_verify/pw/node_modules/playwright-core"));
const deck = "file:///" + path.resolve(__dirname, "../../../../_build/swe326/only-ch9.html").replace(/\\/g, "/");
const sets = [["two ATM use cases","ex-7-6-1"],["The ATM withdraw graph, one step further","ex-7-6-atm"],["A library kiosk, one step further","ex-7-6-draw"]];
(async () => {
  const b = await chromium.launch({ channel: "chromium" }).catch(() => chromium.launch());
  for (const [want, nm] of sets) {
    const p = await b.newPage({ viewport: { width: 1600, height: 900 } }); const errs = []; p.on("pageerror", e => errs.push(e.message));
    await p.goto(deck, { timeout: 90000 }); await p.waitForTimeout(800);
    await p.getByRole("button", { name: /^Practice$/ }).first().click().catch(() => p.getByText("Practice").first().click());
    await p.waitForTimeout(800);
    await p.getByText(want).first().click(); await p.waitForTimeout(1200);
    const sh = await p.getByText(/Show all/).first(); if (await sh.count()) { await sh.click().catch(()=>{}); await p.waitForTimeout(500); }
    await p.screenshot({ path: path.join(__dirname, "shots", "pset-" + nm + ".png"), fullPage: true });
    console.log(nm, errs.length ? errs.join(" | ") : "no page errors"); await p.close();
  }
  await b.close();
})();
