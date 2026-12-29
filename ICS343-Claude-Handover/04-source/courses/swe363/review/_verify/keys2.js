// Second batch: R-N6 (route-level and app-level checkToken), R-N7 (req.query.age), R-N10 E (bare specifier), R-N13 (mount path).
const express = require("express"), { execFileSync } = require("child_process"), fs = require("fs"), path = require("path");
function listen(app) { return new Promise(r => { const s = app.listen(0, () => r(s)); }); }
const log = (id, what, r) => console.log(`| ${id} | ${what} | ${r} |`);
(async () => {
  { const notes = []; const app = express();
    function checkToken(req, res, next) { if (!req.headers["x-auth"]) return res.status(401).json({ error: "Missing token" }); next(); }
    app.use(express.json());
    app.post("/api/notes", checkToken, function (req, res) { notes.push(req.body); res.sendStatus(201); });
    app.use(checkToken);
    app.delete("/api/notes/:id", function (req, res) { res.sendStatus(204); });
    app.use(function (req, res) { res.status(404).json({ error: "No such route" }); });
    const s = await listen(app), b = `http://localhost:${s.address().port}`, J = { "Content-Type": "application/json" };
    const r = [await fetch(b + "/api/notes", { method: "POST", headers: J, body: "{}" }), await fetch(b + "/api/notes/5", { method: "DELETE" }),
      await fetch(b + "/api/notes"), await fetch(b + "/api/notes", { method: "POST", headers: { ...J, "X-Auth": "abc" }, body: "{}" }),
      await fetch(b + "/api/x", { headers: { "X-Auth": "abc" } })];
    log("R-N6", "no header: POST notes / DELETE notes/5 / GET notes; POST with X-Auth abc; GET /api/x with abc", r.map(x => x.status).join(" / ")); s.close(); }
  { const app = express(); app.get("/hello", function (req, res) { res.send("Next year you will be " + (req.query.age + 1)); });
    const s = await listen(app); const r = await fetch(`http://localhost:${s.address().port}/hello?age=21`); log("R-N7", "GET /hello?age=21", await r.text()); s.close(); }
  { const app = express(); const router = express.Router(); router.get("/:id", (req, res) => res.send("Song " + req.params.id)); app.use("/api/songs", router);
    const s = await listen(app), b = `http://localhost:${s.address().port}`;
    for (const u of ["/api/songs/", "/api/song/5", "/api/songs/5/x", "/api/Songs/5"]) { const r = await fetch(b + u); log("R-N13", "GET " + u, r.status + " " + (await r.text()).replace(/\s+/g, " ").slice(0, 60)); }
    s.close(); }
  { const d = path.join(__dirname, "esm"), f = path.join(d, "E.mjs"); fs.writeFileSync(f, 'import greet, { name } from "hello.mjs"; console.log(greet(), name);');
    let r; try { r = execFileSync(process.execPath, [f], { stdio: "pipe" }).toString().trim(); } catch (e) { r = (e.stderr.toString().match(/(Error[^\n]*)/) || [, "error"])[1]; }
    log("R-N10", "E: bare specifier hello.mjs (Node; Chromium: Failed to resolve module specifier, ch6 verify)", r); }
})();
