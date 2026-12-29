const { MongoMemoryServer } = require("mongodb-memory-server");
const mongoose = require("mongoose");
const which = process.argv[2] || "express";
const express = require(which);
const cors = require("cors");
(async () => {
  const mem = await MongoMemoryServer.create();
  await require("./db")(mem.getUri() + "musicdb");
  const app = express();
  if (process.argv[3] === "cors") app.use(cors());
  app.use(express.json());
  app.use("/api/songs", require("./routes/songs")(express));
  // extra probes
  app.get("/probe/204json", (req, res) => res.status(204).json({ a: 1 }));
  app.get("/probe/send201", (req, res) => res.sendStatus(201));
  app.post("/probe/body", (req, res) => res.json({ body: req.body === undefined ? "UNDEFINED" : req.body }));
  app.get("/probe/throw", async (req, res) => { throw new Error("boom"); });
  const server = app.listen(0);
  const base = "http://localhost:" + server.address().port;
  console.log("express", require(which + "/package.json").version, "mongoose", mongoose.version);
  async function show(label, url, opts) {
    try {
      const r = await fetch(base + url, opts);
      const text = await r.text();
      console.log(label, "->", r.status, JSON.stringify(r.statusText), "ok=" + r.ok, "| ct:", r.headers.get("content-type"), "| acao:", r.headers.get("access-control-allow-origin"), "| body:", text.slice(0, 200));
      return { r, text };
    } catch (e) { console.log(label, "-> FETCH REJECTS", e.name, e.message); }
  }
  const J = { "Content-Type": "application/json" };
  await show("GET all empty", "/api/songs");
  const p1 = await show("POST Hello", "/api/songs", { method: "POST", headers: J, body: JSON.stringify({ title: "Hello", artist: "Adele" }) });
  await show("POST Hello again", "/api/songs", { method: "POST", headers: J, body: JSON.stringify({ title: "Hello", artist: "Adele" }) });
  await show("POST Uptown Funk", "/api/songs", { method: "POST", headers: J, body: JSON.stringify({ title: "Uptown Funk", artist: "Bruno Mars", popularity: 10, releaseDate: "2014-11-10", genre: ["funk", "boogie"] }) });
  await show("POST no title", "/api/songs", { method: "POST", headers: J, body: JSON.stringify({ artist: "Nobody" }) });
  await show("POST popularity 50", "/api/songs", { method: "POST", headers: J, body: JSON.stringify({ title: "Loud", popularity: 50 }) });
  await show("POST no Content-Type header", "/api/songs", { method: "POST", body: JSON.stringify({ title: "NoCT", artist: "X" }) });
  await show("POST body object not stringified (with JSON header)", "/api/songs", { method: "POST", headers: J, body: { title: "Obj" } });
  await show("POST body object not stringified (no header)", "/api/songs", { method: "POST", body: { title: "Obj" } });
  await show("probe body no CT", "/probe/body", { method: "POST", body: JSON.stringify({ a: 1 }) });
  await show("probe body text/plain CT", "/probe/body", { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ a: 1 }) });
  await show("probe body JSON", "/probe/body", { method: "POST", headers: J, body: JSON.stringify({ a: 1, n: 24 }) });
  await show("probe body malformed JSON", "/probe/body", { method: "POST", headers: J, body: "{title:'x'}" });
  const id = JSON.parse(p1.text)._id;
  console.log("id length", id.length);
  await show("GET one valid", "/api/songs/" + id);
  await show("GET valid but missing id", "/api/songs/66901e8c09a55e28d1acc296");
  await show("GET bad id", "/api/songs/someid");
  await show("GET ?genre=funk", "/api/songs?genre=funk");
  await show("GET ?genre=rap", "/api/songs?genre=rap");
  await show("GET ?Genre=funk (count)", "/api/songs?Genre=funk");
  await show("GET /api/songs/ trailing", "/api/songs/");
  await show("GET /songs (no /api)", "/songs");
  await show("GET /api/song/ id (singular)", "/api/song/" + id);
  await show("PUT title+pop", "/api/songs/" + id, { method: "PUT", headers: J, body: JSON.stringify({ title: "Hello There!", popularity: 8 }) });
  await show("PUT same again (idempotent)", "/api/songs/" + id, { method: "PUT", headers: J, body: JSON.stringify({ title: "Hello There!", popularity: 8 }) });
  await show("GET after PUT", "/api/songs/" + id);
  await show("PUT missing id", "/api/songs/66901e8c09a55e28d1acc296", { method: "PUT", headers: J, body: JSON.stringify({ title: "X" }) });
  await show("PUT bad id", "/api/songs/someid", { method: "PUT", headers: J, body: JSON.stringify({ title: "X" }) });
  await show("PUT popularity 50 (no validators)", "/api/songs/" + id, { method: "PUT", headers: J, body: JSON.stringify({ popularity: 50 }) });
  await show("PUT popularity 'abc'", "/api/songs/" + id, { method: "PUT", headers: J, body: JSON.stringify({ popularity: "abc" }) });
  await show("PUT title '' (no validators)", "/api/songs/" + id, { method: "PUT", headers: J, body: JSON.stringify({ title: "" }) });
  await show("GET after bad PUTs", "/api/songs/" + id);
  await show("PUT with _id same in body", "/api/songs/" + id, { method: "PUT", headers: J, body: JSON.stringify({ _id: id, title: "Same id" }) });
  await show("PUT with _id different in body", "/api/songs/" + id, { method: "PUT", headers: J, body: JSON.stringify({ _id: "66901e8c09a55e28d1acc296", title: "Diff id" }) });
  await show("PUT /api/songs (book 7.5 url, no id)", "/api/songs", { method: "PUT", headers: J, body: JSON.stringify({ _id: id, title: "X" }) });
  await show("PUT no CT header", "/api/songs/" + id, { method: "PUT", body: JSON.stringify({ title: "NoCT" }) });
  await show("DELETE", "/api/songs/" + id, { method: "DELETE" });
  await show("DELETE again", "/api/songs/" + id, { method: "DELETE" });
  await show("DELETE bad id", "/api/songs/someid", { method: "DELETE" });
  await show("DELETE /api/songs no id", "/api/songs", { method: "DELETE" });
  await show("PATCH (no route)", "/api/songs/" + id, { method: "PATCH", headers: J, body: "{}" });
  await show("204 with json", "/probe/204json");
  await show("sendStatus 201", "/probe/send201");
  await show("async throw", "/probe/throw");
  // fetch details
  const r404 = await fetch(base + "/api/songs/66901e8c09a55e28d1acc296", { method: "DELETE" });
  console.log("fetch on 404: resolved, ok", r404.ok, "status", r404.status);
  try { await r404.json(); } catch (e) { console.log("json() on empty 404 body:", e.name, e.message); }
  const rNull = await fetch(base + "/api/songs/66901e8c09a55e28d1acc296");
  const v = await rNull.json(); console.log("json() of missing song:", v, "ok", rNull.ok);
  try { console.log(v.title); } catch (e) { console.log("v.title:", e.name, e.message); }
  const r400 = await fetch(base + "/api/songs/someid"); try { await r400.json(); } catch (e) { console.log("json() on 400 text body:", e.name, e.message.slice(0,80)); }
  const rAll = await fetch(base + "/api/songs"); const pj = rAll.json(); console.log("json() without await:", Object.prototype.toString.call(pj), "title of [0]:", pj[0]);
  const songs = await pj; console.log("songs[0].title", songs[0].title, "songs.title", songs.title);
  try { await rAll.json(); } catch (e) { console.log("json() twice:", e.name, e.message); }
  const rDefault = await fetch(base + "/probe/body", { method: "POST", body: "x" }); console.log("fetch with string body default CT ->", (await rDefault.json()).body);
  try { await fetch("http://localhost:1/api/songs"); } catch (e) { console.log("fetch to dead server rejects:", e.name, e.message); }
  console.log("JSON.stringify of Date:", JSON.stringify({ d: new Date(2014, 10, 10) }));
  server.close(); await mongoose.disconnect(); await mem.stop();
})().catch(e => { console.error("FATAL", e); process.exit(1); });
