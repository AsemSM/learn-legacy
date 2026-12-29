// Screenshot chapter final slides (1600x900; arg "phone": 390 wide, full page) and the problem sets. Usage:
// node shots.js <built html> <outdir> [phone] [ids...]; ids may be slide ids or q-<item id>.
const path = require("path"), fs = require("fs");
const { chromium } = require(path.join(__dirname, "../../../swe363/ch6/_verify/pw/node_modules/playwright-core"));
const deck = "file:///" + path.resolve(process.argv[2]).replace(/\\/g, "/"), out = process.argv[3];
const phone = process.argv[4] === "phone";
let ids = process.argv.slice(phone ? 5 : 4);
if (!ids.length) { const src = fs.readFileSync(path.join(__dirname, "../content.js"), "utf8"); ids = [...src.matchAll(/\{id:'([a-z0-9-]+)',s:/g)].map(m => m[1]); }
(async () => {
  const b = await chromium.launch({ channel: "chromium" }).catch(() => chromium.launch());
  const p = await b.newPage({ viewport: phone ? { width: 390, height: 844 } : { width: 1600, height: 900 } });
  const errs = []; p.on("pageerror", e => errs.push(e.message));
  fs.mkdirSync(out, { recursive: true });
  for (const id of ids) {
    const q = id.startsWith("q-") || id.startsWith("practice");
    await p.goto(deck + "#final-" + (q ? "start" : id), { timeout: 90000 }); await p.waitForTimeout(900);
    if (q) { await p.evaluate(h => { location.hash = h }, id); await p.waitForTimeout(1500); }
    await p.screenshot({ path: path.join(out, (phone ? "m-" : "") + id + ".png"), fullPage: phone });
  }
  await b.close(); console.log("done", ids.length, errs.length ? "ERRORS: " + errs.join(" | ") : "no page errors");
})();
