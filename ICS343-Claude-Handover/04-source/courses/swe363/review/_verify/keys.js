// Runs the code behind every review Practice item and check slide. Node 24, Express 5, Mongoose 9, MongoDB 8 (memory server).
const express = require("express"), mongoose = require("mongoose"), jwt = require("jwt-simple"), bcrypt = require("bcryptjs");
const { MongoMemoryServer } = require("mongodb-memory-server");
const { execFileSync } = require("child_process"), fs = require("fs"), path = require("path");
const out = []; const log = (id, what, r) => { const l = `| ${id} | ${what} | ${r} |`; out.push(l); console.log(l); };
function listen(app) { return new Promise(r => { const s = app.listen(0, () => r(s)); }); }

(async () => {
  // R-N1: + joins strings
  { const scores = ["90", "85"]; let total = 0; scores.forEach(s => total += s); log("R-N1", "forEach total += string, then / 2", String(total / 2)); }
  // R-N2: sort as text, same array
  { const a = [3, 20, 100]; const b = a.sort(); const n = b.push(7);
    log("R-N2", "a.sort() then b.push(7)", `a=${JSON.stringify(a)} len=${a.length} a===b ${a === b} push returned ${n}`); }
  // R-N5: Mongoose results when nothing matches
  const mongod = await MongoMemoryServer.create(); await mongoose.connect(mongod.getUri());
  const Song = mongoose.model("Song", new mongoose.Schema({ title: { type: String, required: true }, artist: String, genre: [String], popularity: { type: Number, min: 1, max: 10 } }));
  await Song.create({ title: "Uptown Funk", artist: "Bruno Mars", genre: ["funk"], popularity: 8 });
  { const f = await Song.find({ genre: "jazz" }), o = await Song.findOne({ genre: "jazz" }),
      d = await Song.deleteOne({ genre: "jazz" }), u = await Song.updateOne({ genre: "jazz" }, { title: "x" });
    log("R-N5", "find / findOne / deleteOne / updateOne on no match",
      `find.length===0 ${f.length === 0}; find===null ${f === null}; findOne===null ${o === null}; deleteOne.matchedCount===0 ${d.matchedCount === 0} (${JSON.stringify(d)}); updateOne.matchedCount===0 ${u.matchedCount === 0}`); }
  // check-find
  { const list = await Song.find({ title: "Zoe" }); log("check-find", "await Song.find(no match)", JSON.stringify(list)); }

  // Music API for R-N4, R-N12, R-N14
  const app = express(); app.use(express.json()); const router = express.Router();
  router.get("/:id", async (req, res) => { try { const song = await Song.findById(req.params.id); res.json(song); } catch (ex) { res.status(400).send(ex.message); } });
  router.put("/:id", async (req, res) => { try { const r = await Song.updateOne({ _id: req.params.id }, req.body); if (r.matchedCount === 0) res.sendStatus(404); else res.sendStatus(204); } catch (ex) { res.status(400).send(ex.message); } });
  router.delete("/:id", async (req, res) => { try { const r = await Song.deleteOne({ _id: req.params.id }); if (r.deletedCount === 0) res.sendStatus(404); else res.sendStatus(204); } catch (ex) { res.status(400).send(ex.message); } });
  app.use("/api/songs", router);
  const s1 = await listen(app); const base = `http://localhost:${s1.address().port}`;
  const real = (await Song.findOne())._id.toString(), absent = "66901e8c09a55e28d1acc296";
  async function loadSong(id) { try { const response = await fetch(base + "/api/songs/" + id); const song = await response.json(); return song.title; } catch (err) { return "Error"; } }
  log("R-N4", "loadSong(real / valid absent / 'abc')", `${await loadSong(real)} / ${await loadSong(absent)} / ${await loadSong("abc")}`);
  { const g = await fetch(base + "/api/songs/" + absent); log("R-N4b", "GET valid absent id", `${g.status} ok=${g.ok} body=${await g.text()}`); }
  { const p1 = await fetch(base + "/api/songs/" + real, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ popularity: 9 }) });
    const p2 = await fetch(base + "/api/songs/" + real, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ popularity: 9 }) });
    const p3 = await fetch(base + "/api/songs/" + real, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ popularity: 50 }) });
    const d1 = await fetch(base + "/api/songs/" + real, { method: "DELETE" }), d2 = await fetch(base + "/api/songs/" + real, { method: "DELETE" });
    log("R-N12", "PUT twice same body; PUT popularity 50; DELETE twice", `${p1.status}, ${p2.status}; ${p3.status}; ${d1.status}, ${d2.status} body2=${await d2.text()}`); }
  for (const u of ["/api/songs/", "/api/Songs/" + absent, "/api/song/" + absent, "/api/songs/" + absent + "/x"]) {
    const r = await fetch(base + u); log("R-N14", "GET " + u.replace(absent, "<id>"), `${r.status} ${(await r.text()).slice(0, 40)}`); }
  s1.close();

  // R-N6: middleware placed between routes
  { const notes = []; const a = express(); a.use(express.json());
    a.get("/api/notes", (req, res) => res.json(notes));
    a.use(function (req, res, next) { if (!req.headers["x-auth"]) return res.status(401).json({ error: "Missing token" }); next(); });
    a.post("/api/notes", (req, res) => { notes.push(req.body); res.sendStatus(201); });
    const s = await listen(a); const b = `http://localhost:${s.address().port}`;
    const r1 = await fetch(b + "/api/notes"), r2 = await fetch(b + "/api/notes", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" }),
      r3 = await fetch(b + "/api/other"), r4 = await fetch(b + "/api/notes", { method: "POST", headers: { "Content-Type": "application/json", "X-Auth": "abc" }, body: "{}" });
    log("R-N6", "GET notes / POST no header / GET other / POST X-Auth abc", `${r1.status} / ${r2.status} / ${r3.status} / ${r4.status}`); s.close(); }
  // R-N7: req.params is a string
  { const items = [{ id: 7, name: "Lamp" }]; const a = express(); const r = express.Router();
    r.get("/:id", (req, res) => { const item = items.find(i => i.id === req.params.id); if (!item) return res.sendStatus(404); res.json(item); });
    a.use("/api/items", r); const s = await listen(a); const x = await fetch(`http://localhost:${s.address().port}/api/items/7`);
    log("R-N7", "GET /api/items/7 with ids as numbers", `${x.status} ok=${x.ok} body=${await x.text()} typeof=${typeof "7"}`); s.close(); }
  // R-N8 and check-header: X-Auth null, header case
  { const a = express(); let seen;
    a.get("/api/status", (req, res) => { seen = [req.headers["x-auth"], req.headers["X-Auth"]]; const t = req.headers["x-auth"];
      if (!t) return res.status(401).json({ error: "Missing X-Auth header" });
      try { jwt.decode(t, "supersecret"); res.json({ status: "ok" }); } catch (ex) { res.status(401).json({ error: "Invalid JWT" }); } });
    const s = await listen(a); const r = await fetch(`http://localhost:${s.address().port}/api/status`, { headers: { "X-Auth": null } });
    log("R-N8", "fetch with headers {X-Auth: null}", `${r.status} ${await r.text()}; server saw x-auth=${JSON.stringify(seen[0])} X-Auth=${JSON.stringify(seen[1])}`); s.close(); }
  { const f = path.join(__dirname, "ls.json"); try { fs.unlinkSync(f) } catch {}
    const o = execFileSync(process.execPath, ["--experimental-webstorage", "--localstorage-file=" + f, "-e", "console.log(JSON.stringify(localStorage.getItem('token')), typeof localStorage.getItem('token'))"]).toString().trim();
    log("R-N8b", "localStorage.getItem missing key (Node webstorage)", o); }
  // R-N9: bcrypt
  { const h1 = bcrypt.hashSync("opensesame", 10), h2 = bcrypt.hashSync("opensesame", 10);
    log("R-N9", "two hashSync, compareSync forms", `h1===h2 ${h1 === h2}; compare(pw,h2) ${bcrypt.compareSync("opensesame", h2)}; len ${h1.length}; compare(h1,pw) ${bcrypt.compareSync(h1, "opensesame")}; compare(OpenSesame,h1) ${bcrypt.compareSync("OpenSesame", h1)}`); }
  // R-N10: ES module import forms
  { const d = path.join(__dirname, "esm"); fs.mkdirSync(d, { recursive: true });
    fs.writeFileSync(path.join(d, "hello.mjs"), 'export default function greet() { return "Hi"; }\nexport const name = "Alex";\n');
    const forms = { A: 'import greet, { name } from "./hello.mjs"; console.log(greet(), name);', B: 'import { greet, name } from "./hello.mjs"; console.log(greet(), name);',
      C: 'import greet, name from "./hello.mjs"; console.log(greet(), name);', D: 'import { default as hi, name } from "./hello.mjs"; console.log(hi(), name);' };
    for (const k in forms) { const f = path.join(d, k + ".mjs"); fs.writeFileSync(f, forms[k]);
      let r; try { r = execFileSync(process.execPath, [f], { stdio: "pipe" }).toString().trim(); } catch (e) { r = (e.stderr.toString().match(/(SyntaxError[^\n]*)/) || [, "error"])[1]; }
      log("R-N10", k + ": " + forms[k].split(";")[0], r); } }
  // check-ok: fetch on 404
  { const a = express(); const s = await listen(a); const r = await fetch(`http://localhost:${s.address().port}/nothing`); log("check-ok", "fetch a 404", `resolved status ${r.status} ok=${r.ok}`); s.close(); }

  await mongoose.disconnect(); await mongod.stop();
  fs.writeFileSync(path.join(__dirname, "KEYS-node.txt"), out.join("\n") + "\n");
})().catch(e => { console.error(e); process.exit(1); });
