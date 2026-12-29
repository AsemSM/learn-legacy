// usage: node run-book.js <6|9>
const ver = process.argv[2];
const Module = require("module");
const orig = Module._resolveFilename;
if (ver === "6") Module._resolveFilename = function (r, ...a) { return orig.call(this, r === "mongoose" ? "mongoose6" : r, ...a); };
const { MongoMemoryServer } = require("mongodb-memory-server");
const B = "http://localhost:8000/api/messages";
async function call(label, method, url, body, raw) {
  const opt = { method, headers: {} };
  if (body !== undefined) { opt.headers["Content-Type"] = raw || "application/json"; opt.body = raw ? body : JSON.stringify(body); }
  try {
    const r = await fetch(url, opt);
    const t = await r.text();
    console.log(`## ${label}: ${method} ${url.replace(B, "/api/messages")} -> ${r.status} ${r.statusText} | ct=${r.headers.get("content-type")} | acao=${r.headers.get("access-control-allow-origin")} | body=${t.slice(0, 300)}`);
    return t;
  } catch (e) { console.log(`## ${label}: FETCH FAIL ${e.cause ? e.cause.code : e.message}`); }
}
(async () => {
  const mem = await MongoMemoryServer.create({ instance: { port: 27017, ip: "127.0.0.1,::1" } });
  require("./book/server.js");
  const mongoose = require("mongoose");
  console.log("mongoose version", mongoose.version);
  await new Promise(r => setTimeout(r, 1500));
  await call("list empty", "GET", B);
  const a = await call("post jojo", "POST", B, { username: "jojo", text: "Looking for a roommate." });
  await new Promise(r => setTimeout(r, 30));
  const b = await call("post bookkid", "POST", B, { username: "bookkid223", text: "Anyone need a ride?" });
  await call("post missing text", "POST", B, { username: "x" });
  await call("post extra field", "POST", B, { username: "x", text: "y", likes: 5 });
  await call("post form-urlencoded", "POST", B, "username=a&text=b", "application/x-www-form-urlencoded");
  await call("list", "GET", B);
  let id; try { id = JSON.parse(a)._id; } catch { id = "627d2e50fc4ebd4933877aae"; }
  await call("get one", "GET", B + "/" + id);
  await call("get valid-but-absent", "GET", B + "/627d2e50fc4ebd4933877aae");
  await call("get bad id", "GET", B + "/abc");
  await call("put text", "PUT", B + "/" + id, { text: "Found one!" });
  await call("put empty text", "PUT", B + "/" + id, { text: "" });
  await call("put absent", "PUT", B + "/627d2e50fc4ebd4933877aae", { text: "z" });
  await call("get after put", "GET", B + "/" + id);
  await call("delete", "DELETE", B + "/" + id);
  await call("delete again", "DELETE", B + "/" + id);
  await call("delete bad id", "DELETE", B + "/abc");
  await call("delete no id", "DELETE", B);
  await call("query id", "DELETE", B + "?id=" + id);
  await call("list end", "GET", B);
  await mongoose.disconnect(); await mem.stop(); process.exit(0);
})();
