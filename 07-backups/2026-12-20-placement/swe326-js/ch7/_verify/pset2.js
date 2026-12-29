const path = require("path");
const { chromium } = require(path.join(__dirname, "../../../swe363/ch6/_verify/pw/node_modules/playwright-core"));
const deck = "file:///" + path.resolve(__dirname, "../../../../_build/swe326/only-ch7.html").replace(/\\/g, "/");
(async () => {
  const b = await chromium.launch({ channel: "chromium" }).catch(() => chromium.launch());
  const p = await b.newPage({ viewport: { width: 1600, height: 900 } }); const errs = []; p.on("pageerror", e => errs.push(e.message));
  await p.goto(deck); await p.waitForTimeout(800);
  await p.getByRole("button", { name: /^Practice$/ }).first().click({timeout:5000}).catch(() => p.getByText("Practice").first().click()); await p.waitForTimeout(800);
  await p.getByText(process.argv[2]||"question 1: the Watch").first().click(); await p.waitForTimeout(1200);
  const n = await p.getByText("Show all").count();
  for (let i = 0; i < n; i++) { await p.getByText("Show all").nth(i).click().catch(()=>{}); await p.waitForTimeout(300); }
  await p.screenshot({ path: path.join(__dirname, "shots", "pset-all.png"), fullPage: true });
  console.log(n, errs.length ? errs.join(" | ") : "no page errors"); await b.close();
})();
