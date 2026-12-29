// Runs every command of every database view in widgets.js on the deck's engine AND on real MongoDB 8, compares.
const fs = require("fs"), vm = require("vm");
const { MongoMemoryServer } = require("mongodb-memory-server");
const { MongoClient, ObjectId } = require("mongodb");
const src = fs.readFileSync(__dirname + "/../widgets.js", "utf8");
const part = src.slice(src.indexOf("/*CH7-DB-START*/"), src.indexOf("/*CH7-DB-END*/"));
const ctx = {}; vm.createContext(ctx); vm.runInContext(part + "\nthis.E={ch7_run,ch7_parse,ch7_DBV,ch7_oid};", ctx);
const E = ctx.E;
function toReal(v) { if (v && v.$oid) return new ObjectId(v.$oid); if (v instanceof Date || (v && v.constructor && v.constructor.name === "Date")) return new Date(+v);
  if (Array.isArray(v)) return v.map(toReal); if (v && typeof v === "object") { const o = {}; for (const k in v) o[k] = toReal(v[k]); return o; } return v; }
function norm(v) { if (v instanceof ObjectId) return "oid:" + v.toHexString(); if (v && v.$oid) return "oid:" + v.$oid;
  if (v instanceof Date || (v && v.constructor && v.constructor.name === "Date")) return "DATE";
  if (Array.isArray(v)) return v.map(norm); if (v && typeof v === "object") { const o = {}; for (const k in v) o[k] = norm(v[k]); return o; } return v; }
(async () => {
  const mem = await MongoMemoryServer.create(); const c = await new MongoClient(mem.getUri()).connect(); const db = c.db("mydb");
  let ok = 0, bad = 0;
  for (const [name, set] of Object.entries(E.ch7_DBV)) for (const op of set.ops) {
    // 1. the parser reads the command the same way JavaScript does
    const argText = op.cmd.replace(/^db\.\w+\.\w+\(/, "").replace(/\)$/, "");
    const jsArgs = new Function("ObjectId", "ISODate", "return [" + argText + "]")(h => ({ $oid: h }), s => new Date(s));
    const pArgs = E.ch7_parse(op.cmd).args;
    if (JSON.stringify(norm(jsArgs)) !== JSON.stringify(norm(pArgs))) { console.log("PARSE MISMATCH", op.cmd); bad++; }
    // 2. engine
    let base = set.docs; if (op.pre != null) base = E.ch7_run(base, set.ops[op.pre].cmd, set.ops[op.pre].ids).docs;
    const r = E.ch7_run(base, op.cmd, op.ids);
    const eng = { hits: r.hits, count: r.count, err: r.err && r.err.name, docs: norm(r.docs), found: r.found === null ? null : r.found ? (Array.isArray(r.found) ? r.found.length : 1) : undefined };
    // 3. real MongoDB
    const col = db.collection(set.coll); await col.deleteMany({}); await col.insertMany(toReal(set.docs));
    const p = E.ch7_parse(op.cmd); const real = { hits: [], count: null, err: null, found: undefined };
    const prep = (cmd, ids) => { const q = E.ch7_parse(cmd); if (/^insert/.test(q.fn)) { const list = q.fn === "insertOne" ? [q.args[0]] : q.args[0];
      const fixed = list.map((d, k) => d._id === undefined ? Object.assign({ _id: { $oid: ids[k] } }, d) : d); q.args[0] = q.fn === "insertOne" ? fixed[0] : fixed; } return q; };
    if (op.pre != null) { const q = prep(set.ops[op.pre].cmd, set.ops[op.pre].ids); await col[q.fn](...toReal(q.args)); }
    const q = prep(op.cmd, op.ids || []);
    try {
      const before = await col.find({}).toArray();
      if (q.fn === "find") { const docs = await col.find(...toReal(q.args)).toArray(); real.hits = docs.map(d => String(d._id instanceof ObjectId ? d._id.toHexString() : d._id)); real.found = docs.length; }
      else if (q.fn === "findOne") { const d = await col.findOne(...toReal(q.args)); real.found = d ? 1 : null; real.hits = d ? [String(d._id instanceof ObjectId ? d._id.toHexString() : d._id)] : []; }
      else if (/^insert/.test(q.fn)) { await col[q.fn](...toReal(q.args)); const after = await col.find({}).toArray(); real.hits = after.slice(before.length).map(d => String(d._id instanceof ObjectId ? d._id.toHexString() : d._id)); }
      else if (/^update/.test(q.fn)) { const filt = toReal(q.args[0]); const m = await col.find(filt).toArray(); const res = await col[q.fn](filt, toReal(q.args[1]));
        real.count = { matchedCount: res.matchedCount, modifiedCount: res.modifiedCount }; real.hits = (q.fn === "updateOne" ? m.slice(0, 1) : m).map(d => String(d._id instanceof ObjectId ? d._id.toHexString() : d._id)); if (!res.matchedCount) real.hits = []; }
      else if (/^delete/.test(q.fn)) { const filt = toReal(q.args[0]); const m = await col.find(filt).toArray(); const res = await col[q.fn](filt);
        real.count = { deletedCount: res.deletedCount }; real.hits = (q.fn === "deleteOne" ? m.slice(0, 1) : m).map(d => String(d._id instanceof ObjectId ? d._id.toHexString() : d._id)); }
    } catch (e) { real.err = e.name; real.msg = e.message; }
    real.docs = norm(await col.find({}).toArray());
    const a = JSON.stringify(eng), b = JSON.stringify({ hits: real.hits, count: real.count, err: real.err, docs: real.docs, found: real.found });
    if (a === b) { ok++; console.log("OK  ", name, "|", op.cmd.slice(0, 90), "|", JSON.stringify(eng.count || eng.found), eng.err || "", real.msg ? "| " + real.msg.slice(0, 110) : ""); }
    else { bad++; console.log("DIFF", name, op.cmd, "\n engine", a, "\n real  ", b, real.msg || ""); }
  }
  console.log(`\n${ok} identical, ${bad} different`); await c.close(); await mem.stop(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
