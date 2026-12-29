// Runs every ch7 Practice key (and the fetch check) on real MongoDB 8, Mongoose 9, Express 5, Node fetch.
const { MongoMemoryServer } = require("mongodb-memory-server");
const mongoose = require("mongoose");
const express = require("express");
const { execFileSync } = require("child_process");
const out = (id, what, res) => console.log(`${id} | ${what} | ${res}`);
async function tr(fn) { try { return await fn(); } catch (e) { return "THROWS " + e.name + ": " + String(e.message).slice(0, 90); } }
(async () => {
  const mem = await MongoMemoryServer.create();
  await mongoose.connect(mem.getUri() + "mydb");
  console.log("versions: mongoose", mongoose.version, "express", require("express/package.json").version, "node", process.version);
  const db = mongoose.connection.db, autos = db.collection("autos");
  const AUTOS = [
    { _id: 100, make: "Ford", model: "Fusion", year: 2014, options: ["engine start", "moon roof"], price: 13500 },
    { _id: 200, make: "Honda", model: "Accord", year: 2013, options: ["spoiler", "alloy wheels", "sunroof"], price: 16900 },
    { _id: 300, make: "Dodge", model: "Avenger", year: 2012, options: ["leather seats"], price: 10800 },
    { _id: 400, make: "Toyota", model: "Corolla", year: 2013, options: ["antitheft"], price: 13400 }];
  const reset = async () => { await autos.deleteMany({}); await autos.insertMany(AUTOS.map(a => ({ ...a }))); };
  const ids = async q => (await autos.find(q).toArray()).map(d => d._id).join(",") || "(empty)";
  await reset();
  out("W7-N1", "find / findOne year>=2013", await ids({ year: { $gte: 2013 } }) + " / " + (await autos.findOne({ year: { $gte: 2013 } }))._id);
  const studentSchema = new mongoose.Schema({ name: { type: String, required: true }, gpa: { type: Number, min: 0, max: 4 }, birthDate: { type: Date, default: Date.now }, interests: [String] });
  const Student = mongoose.model("Student", studentSchema);
  out("W7-N2", "shell find/findOne 2016; Student.find/findOne Nobody; findById valid absent",
    [await ids({ year: { $gte: 2016 } }), await autos.findOne({ year: { $gte: 2016 } }), JSON.stringify(await Student.find({ name: "Nobody" })), await Student.findOne({ name: "Nobody" }), await Student.findById("66901e8c09a55e28d1acc296")].join(" ; "));
  out("W7-N3", "$and / one-object range / two keys / $or / year2013&price<15000",
    [await ids({ $and: [{ price: { $lte: 15000 } }, { options: { $in: ["sunroof", "antitheft", "moon roof"] } }] }), await ids({ price: { $gte: 13000, $lte: 14000 } }), await ids({ price: { $gte: 13000 }, price: { $lte: 14000 } }), await ids({ $or: [{ make: "Honda" }, { year: { $ne: 2013 } }] }), await ids({ year: 2013, price: { $lt: 15000 } })].join(" ; "));
  const r4 = await autos.updateOne({ price: { $gt: 10000 } }, { $set: { sold: true } });
  out("W7-N4", "updateOne price>10000 $set sold", `matched ${r4.matchedCount} modified ${r4.modifiedCount}; sold on ${await ids({ sold: true })}`);
  const SuperHero = mongoose.model("SuperHero", { _id: Number, universe: { type: String, enum: ["Marvel", "DC", "other"], default: "other" }, name: { type: String, required: true }, stamina: { type: Number, min: 1, max: 10 }, powers: [String], origin: { comic: String, year: Number } });
  const heroes = async () => { await SuperHero.deleteMany({}); await SuperHero.create([{ _id: 111, universe: "DC", name: "Wonder Woman", stamina: 9, powers: ["strength", "combat"], origin: { comic: "All Star Comics #8", year: 1941 } }, { _id: 222, universe: "DC", name: "Green Lantern", stamina: 5, powers: ["flying", "power ring"], origin: { comic: "All-American Comics #16", year: 1940 } }]); };
  const hs = async () => (await SuperHero.find().sort({ _id: 1 })).map(h => `${h._id}:${h.stamina}:${h.origin.year}`).join(" ");
  await heroes(); await SuperHero.updateOne({ "origin.year": { $gt: 1900 } }, { $set: { "origin.year": 1900 } });
  out("W7-N5", "updateOne origin.year>1900 $set 1900", await hs());
  await heroes(); out("W7-N6 a", "deleteOne(111)", await tr(() => SuperHero.deleteOne(111)));
  await heroes(); out("W7-N6 b", "deleteOne({id:111})", JSON.stringify(await tr(() => SuperHero.deleteOne({ id: 111 }))) + " left " + await hs());
  await heroes(); SuperHero.deleteOne({ _id: 111 }); await new Promise(r => setTimeout(r, 300)); out("W7-N6 c", "deleteOne({_id:111}) without await", "left " + await hs());
  await heroes(); out("W7-N6 d", "await deleteOne({_id:111})", JSON.stringify(await SuperHero.deleteOne({ _id: 111 })) + " left " + await hs());
  await Student.create([{ name: "A", birthDate: "2000-10-05" }, { name: "B", birthDate: "2000-10-05" }, { name: "C", birthDate: "2000-10-05" }]);
  out("W7-N26", "deleteOne 3 equal birth dates", (await Student.deleteOne({ birthDate: "2000-10-05" })).deletedCount);
  await Student.deleteMany({});
  out("W7-N8", "model Dog collection", mongoose.model("Dog", new mongoose.Schema({ n: String })).collection.collectionName);
  for (const [k, o] of [["gpa 5", { name: "Ali", gpa: 5 }], ["name ''", { name: "", gpa: 3 }], ["gpa '3.5'", { name: "Ali", gpa: "3.5" }], ["color", { name: "Ali", gpa: 3, color: "red" }], ["no birthDate", { name: "Ali", gpa: 3 }]])
    out("W7-N9", "save " + k, await tr(async () => { const s = await new Student(o).save(); const raw = await db.collection("students").findOne({ _id: s._id }); return "saved " + JSON.stringify(Object.keys(raw)) + " gpa " + raw.gpa; }));
  const t0 = Date.now(); const jack = await new Student({ name: "Jack White", gpa: 2.5 }).save();
  out("W7-N10", "Jack without birthDate", "birthDate is Date: " + (jack.birthDate instanceof Date) + ", within 5s of now: " + (Math.abs(jack.birthDate - t0) < 5000));
  await Student.deleteMany({});
  await Student.create([{ name: "Dana", gpa: 3.3, birthDate: "2008-01-15", interests: ["gardening", "biking"] }, { name: "Sue", gpa: 3.1, birthDate: "2006-11-02", interests: ["biking", "reading"] }, { name: "Greg", gpa: 3.2, birthDate: "1998-06-30", interests: ["fishing", "tennis"] }, { name: "Li", gpa: 4.0, birthDate: "2001-02-06", interests: ["rock climbing"] }, { name: "Mara", gpa: 2.6, birthDate: "2002-05-06", interests: ["dancing", "coding"] }]);
  for (const dir of ["desc", "asc"]) out("W7-N11", "chain sort " + dir, (await Student.find({ gpa: { $gte: 3 } }).where("interests").in(["fishing", "biking"]).sort({ birthDate: dir }).limit(2).exec()).map(s => s.name).join(", "));
  out("W7-N12", "findById('abc') in try/catch", await tr(() => Student.findById("abc")));
  // N13: route without async is a SyntaxError
  require("fs").writeFileSync(__dirname + "/noasync.js", 'app.get("/create", function(req, res) {\n  await stu.save();\n});\n');
  let n13; try { execFileSync(process.execPath, ["--check", __dirname + "/noasync.js"], { stdio: "pipe" }); n13 = "no error"; } catch (e) { n13 = String(e.stderr).split("\n").find(l => /SyntaxError/.test(l)); }
  out("W7-N13", "await inside a non-async callback (node --check)", n13);
  // N25
  await heroes(); const r25 = await SuperHero.updateMany({}, { $inc: { stamina: 1 } }); out("W7-N25", "updateMany({}, $inc stamina 1)", `matched ${r25.matchedCount} modified ${r25.modifiedCount}; ${await hs()}`);
  // ---- Music API on real Express 5 ----
  await mongoose.disconnect(); await mongoose.connect(mem.getUri() + "musicdb");
  const routes = require("./routes/songs")(express);
  const Song = mongoose.model("Song");
  const app = express(); app.use(express.json()); app.use("/api/songs", routes);
  const stage = express(); const router = express.Router(); stage.use(express.json());
  router.get("/songs", (req, res) => res.json([{ title: "We Found Love" }, { title: "Happy" }]));
  router.post("/songs", (req, res) => { console.log("    [stage B] req.body =", req.body); res.sendStatus(201); }); stage.use("/api", router);
  const s1 = app.listen(0), s2 = stage.listen(0);
  const B = "http://localhost:" + s1.address().port, B2 = "http://localhost:" + s2.address().port;
  const J = { "Content-Type": "application/json" };
  const show = async (url, o) => { const r = await fetch(url, o); const t = await r.text(); return `${r.status} ok=${r.ok} body=${t.slice(0, 70) || "(empty)"}`; };
  out("W7-N22", "stage B: GET /songs", await show(B2 + "/songs"));
  out("W7-N22", "stage B: GET /api/songs", await show(B2 + "/api/songs"));
  out("W7-N22", "stage B: POST text/plain", await show(B2 + "/api/songs", { method: "POST", headers: { "Content-Type": "text/plain" }, body: '{"title":"Stayin\' Alive"}' }));
  out("W7-N22", "stage B: POST JSON (sendStatus body)", await show(B2 + "/api/songs", { method: "POST", headers: J, body: '{"title":"Stayin\' Alive"}' }));
  const st = express(); st.use(express.json()); st.get("/api/songs", (req, res) => res.json([1, 2])); const s3 = st.listen(0);
  out("W7-N22", "app.get('/api/songs') instead", await show("http://localhost:" + s3.address().port + "/api/songs") + " ; /songs " + await show("http://localhost:" + s3.address().port + "/songs"));
  await Song.create([{ title: "Uptown Funk", artist: "Bruno Mars", popularity: 10, genre: ["funk", "boogie"] }, { _id: "56ec1e48960dd58447478cdf", title: "Hello", artist: "Adele", popularity: 9, genre: ["soul", "pop"] }, { title: "Royals", artist: "Lorde", popularity: 8, genre: ["pop"] }, { title: "Brick House", artist: "Commodores", popularity: 8, genre: ["disco", "funk"] }, { title: "Super Freak", artist: "Rick James", popularity: 8, genre: ["funk"] }]);
  const H = B + "/api/songs/56ec1e48960dd58447478cdf", GONE = B + "/api/songs/66901e8c09a55e28d1acc296";
  out("W7-N16", "GET valid absent id", await show(GONE));
  out("W7-N17", "?genre=rap", await show(B + "/api/songs?genre=rap"));
  out("W7-N17", "?Genre=funk count", (await (await fetch(B + "/api/songs?Genre=funk")).json()).length + " songs; ?genre=funk " + (await (await fetch(B + "/api/songs?genre=funk")).json()).length);
  out("W7-N17", "GET someid", await show(B + "/api/songs/someid"));
  out("W7-N18", "PUT same title", await show(H, { method: "PUT", headers: J, body: '{"title":"Hello"}' }));
  out("W7-N18", "PUT valid absent", await show(GONE, { method: "PUT", headers: J, body: '{"title":"Hello"}' }));
  out("W7-N18", "PUT someid", await show(B + "/api/songs/someid", { method: "PUT", headers: J, body: '{"title":"Hello"}' }));
  out("W7-N18", "PUT new title", await show(H, { method: "PUT", headers: J, body: '{"title":"Hello There!"}' }));
  out("W7-N18", "PUT popularity 50", await show(H, { method: "PUT", headers: J, body: '{"popularity":50}' }) + " stored " + (await Song.findById("56ec1e48960dd58447478cdf")).popularity);
  out("W7-N19", "DELETE twice", await show(H, { method: "DELETE" }) + " ; " + await show(H, { method: "DELETE" }));
  out("W7-N20", "POST without Content-Type", await show(B + "/api/songs", { method: "POST", body: JSON.stringify({ title: "Hello", artist: "Adele" }) }));
  out("check-fetch-post A", "POST text/javascript", await show(B + "/api/songs", { method: "POST", headers: { "Content-Type": "text/javascript" }, body: JSON.stringify({ title: "Hello" }) }));
  out("check-fetch-post B", "POST body: object", await show(B + "/api/songs", { method: "POST", headers: J, body: { title: "Hello" } }));
  out("check-fetch-post C / W7-N24", "POST correct", await show(B + "/api/songs", { method: "POST", headers: J, body: JSON.stringify({ title: "Hello", artist: "Adele" }) }));
  out("check-fetch-post D", "no method, body", await tr(() => fetch(B + "/api/songs", { headers: J, body: "{}" })));
  out("W7-N21", "DELETE /api/songs/888 (fetch)", await tr(async () => { const r = await fetch(B + "/api/songs/888", { method: "DELETE" }); return `resolved status ${r.status} ok ${r.ok}`; }));
  out("W7-N21", "DELETE missing valid id", await tr(async () => { const r = await fetch(GONE, { method: "DELETE" }); return `resolved status ${r.status} ok ${r.ok}`; }));
  out("W7-N23", "songs[0].artist / song.popularity", await (async () => { const songs = await (await fetch(B + "/api/songs")).json(); const one = await (await fetch(B + "/api/songs/" + songs[0]._id)).json(); return `${songs[0].artist} / songs.artist=${songs.artist} / ${one.popularity}`; })());
  s1.close(); s2.close(); s3.close(); await mongoose.disconnect(); await mem.stop(); process.exit(0);
})().catch(e => { console.error("FATAL", e); process.exit(1); });
