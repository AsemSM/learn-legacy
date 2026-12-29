// Screenshot one ch11 problem set in Practice (1600x900 and 390 wide). Usage: node pset.js [setTitleText]
const path = require("path");
const { chromium } = require(path.join(__dirname, "../../../swe363/ch6/_verify/pw/node_modules/playwright-core"));
const deck = "file:///" + path.resolve(__dirname, "../../../../_build/swe326/only-ch7.html").replace(/\\/g, "/");
const want = process.argv[2] || "question 1: the Watch";
(async () => {
  const b = await chromium.launch({ channel: "chromium" }).catch(() => chromium.launch());
  for (const vp of [{ width: 1600, height: 900 }, { width: 390, height: 844 }]) {
    const p = await b.newPage({ viewport: vp }); const errs = []; p.on("pageerror", e => errs.push(e.message));
    await p.goto(deck, { timeout: 90000 }); await p.waitForTimeout(800);
    await p.getByRole("button", { name: /^Practice$/ }).first().click().catch(() => p.getByText("Practice").first().click());
    await p.waitForTimeout(800);
    await p.getByText(want).first().click(); await p.waitForTimeout(1200);
    await p.screenshot({ path: path.join(__dirname, "shots", "pset-" + vp.width + ".png"), fullPage: vp.width < 500 });
    console.log(vp.width, errs.length ? errs.join(" | ") : "no page errors");
    await p.close();
  }
  await b.close();
})();
