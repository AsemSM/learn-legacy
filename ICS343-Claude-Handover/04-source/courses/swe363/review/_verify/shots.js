// Screenshot every review slide at 1600x900 (and 390x844 with arg "phone"). Run from anywhere.
const path = require("path");
const { chromium } = require(path.join(__dirname, "../../ch6/_verify/pw/node_modules/playwright-core"));
const deck = "file:///" + path.resolve(__dirname, "../../../../_build/swe363/only-review.html").replace(/\\/g, "/");
const ids = process.argv.slice(3).length ? process.argv.slice(3) : ["start","booklet","js-convert","js-arrays","js-functions","json-fetch","react-jsx","react-state","react-forms","modules-npm","express-routes","express-middleware","mongo-shell","mongoose","rest-status","auth-jwt","auth-hash","mern-fails","book-vs-code","check-fetch","check-find","check-header"];
const phone = process.argv[2] === "phone";
(async () => {
  const b = await chromium.launch({ channel: "chromium" }).catch(() => chromium.launch());
  const p = await b.newPage({ viewport: phone ? { width: 390, height: 844 } : { width: 1600, height: 900 } });
  const out = path.join(__dirname, "shots"); require("fs").mkdirSync(out, { recursive: true });
  for (const id of ids) {
    await p.goto(deck + "#review-" + id); await p.waitForTimeout(id.match(/convert|arrays|routes/) ? 3500 : 900);
    await p.screenshot({ path: path.join(out, (phone ? "m-" : "") + id + ".png"), fullPage: phone });
  }
  await b.close(); console.log("done", ids.length);
})();
