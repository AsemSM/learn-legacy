// Screenshot ch12 slides at 1600x900 (arg "phone": 390 wide, full page). Usage: node shots.js [phone] [ids...]; no ids = every slide.
const path = require("path"), fs = require("fs");
const { chromium } = require(path.join(__dirname, "../../../swe363/ch6/_verify/pw/node_modules/playwright-core"));
const deck = "file:///" + path.resolve(__dirname, "../../../../_build/swe326/only-ch12.html").replace(/\\/g, "/");
const phone = process.argv[2] === "phone";
let ids = process.argv.slice(phone ? 3 : 2);
if (!ids.length) { const src = fs.readFileSync(path.join(__dirname, "../content.js"), "utf8"); ids = [...src.matchAll(/\{id:'([a-z0-9-]+)',s:/g)].map(m => m[1]); }
(async () => {
  const b = await chromium.launch({ channel: "chromium" }).catch(() => chromium.launch());
  const p = await b.newPage({ viewport: phone ? { width: 390, height: 844 } : { width: 1600, height: 900 } });
  const errs = []; p.on("pageerror", e => errs.push(e.message));
  const out = path.join(__dirname, "shots"); fs.mkdirSync(out, { recursive: true });
  for (const id of ids) {
    await p.goto(deck + "#ch12-" + id, { timeout: 90000 }); await p.waitForTimeout(700);
    await p.screenshot({ path: path.join(out, (phone ? "m-" : "") + id + ".png"), fullPage: phone });
  }
  await b.close(); console.log("done", ids.length, errs.length ? "ERRORS: " + errs.join(" | ") : "no page errors");
})();
