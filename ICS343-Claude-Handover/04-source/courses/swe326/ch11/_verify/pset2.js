const path = require("path");
const { chromium } = require(path.join(__dirname, "../../../swe363/ch6/_verify/pw/node_modules/playwright-core"));
const deck = "file:///" + path.resolve(__dirname, "../../../../_build/swe326/index.html").replace(/\\/g, "/");
(async () => {
  const b = await chromium.launch({ channel: "chromium" }).catch(() => chromium.launch());
  const p = await b.newPage({ viewport: { width: 1600, height: 900 } }); const errs = []; p.on("pageerror", e => errs.push(e.message));
  await p.goto(deck, { timeout: 90000 }); await p.waitForTimeout(800);
  await p.getByText("Practice").first().click(); await p.waitForTimeout(800);
  await p.getByText("question 4 (vi)").first().click(); await p.waitForTimeout(1000);
  for (const part of ["c", "e-a"]) {
    const card = p.locator('article[aria-label="Part ' + part + '"]');
    await card.scrollIntoViewIfNeeded();
    const btn = card.getByRole("button", { name: /Show the answer|Show all/ }).first();
    await btn.click().catch(e => console.log("no button", part));
    await p.waitForTimeout(600); await card.scrollIntoViewIfNeeded();
    await card.screenshot({ path: path.join(__dirname, "shots", "pset-part-" + part + ".png") });
  }
  console.log(errs.length ? errs.join(" | ") : "no page errors"); await b.close();
})();
