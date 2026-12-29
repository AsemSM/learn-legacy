const { MongoMemoryServer } = require("mongodb-memory-server");
const jwt = require("jwt-simple");
const A = "http://localhost:8000/api";
async function call(label, method, path, body, headers = {}, raw) {
  const opt = { method, headers: { ...headers } };
  if (body !== undefined) { if (raw) { opt.body = body; } else { opt.headers["Content-Type"] = "application/json"; opt.body = JSON.stringify(body); } }
  const r = await fetch(A + path, opt); const t = await r.text();
  console.log(`## ${label}: ${method} /api${path} ${Object.keys(headers).join(",")} -> ${r.status} | ${t.replace(/\s+/g, " ").slice(0, 220)}`);
  return t;
}
(async () => {
  const mem = await MongoMemoryServer.create({ instance: { port: 27017, ip: "127.0.0.1,::1" } });
  require("./auth/server.js");
  console.log("mongoose", require("mongoose").version);
  await new Promise(r => setTimeout(r, 1200));
  await call("register bsmith", "POST", "/user", { username: "bsmith", password: "pass" });
  await call("register missing pw", "POST", "/user", { username: "x" });
  const tok = JSON.parse(await call("login ok", "POST", "/auth", { username: "bsmith", password: "pass" })).token;
  await call("login wrong pw", "POST", "/auth", { username: "bsmith", password: "Pass" });
  await call("login no user", "POST", "/auth", { username: "bmsith", password: "pass" });
  await call("login form-urlencoded (book login())", "POST", "/auth", new URLSearchParams({ username: "bsmith", password: "pass" }), {}, true);
  await call("login empty json", "POST", "/auth", {});
  await call("list (public)", "GET", "/messages");
  await call("post no token", "POST", "/messages", { username: "jojo", text: "hi" });
  await call("post bad token", "POST", "/messages", { username: "jojo", text: "hi" }, { "X-Auth": "abc" });
  await call("post token 'null' (localStorage empty)", "POST", "/messages", { username: "jojo", text: "hi" }, { "X-Auth": "null" });
  await call("post tampered", "POST", "/messages", { username: "jojo", text: "hi" }, { "X-Auth": tok.slice(0, -2) + "xx" });
  await call("post Bearer prefix", "POST", "/messages", { username: "jojo", text: "hi" }, { "X-Auth": "Bearer " + tok });
  await call("post token in Authorization instead", "POST", "/messages", { username: "jojo", text: "hi" }, { "Authorization": "Bearer " + tok });
  const other = jwt.encode({ username: "bsmith" }, "othersecret");
  await call("post token other secret", "POST", "/messages", { username: "jojo", text: "hi" }, { "X-Auth": other });
  await call("post expired", "POST", "/messages", { username: "jojo", text: "hi" }, { "X-Auth": jwt.encode({ username: "bsmith", exp: 1 }, "supersecret") });
  const m = JSON.parse(await call("post ok", "POST", "/messages", { username: "jojo", text: "Looking for a roommate." }, { "x-auth": tok }));
  await call("post ok but invalid body", "POST", "/messages", { username: "jojo" }, { "X-Auth": tok });
  await call("put no token", "PUT", "/messages/" + m._id, { text: "x" });
  await call("put ok", "PUT", "/messages/" + m._id, { text: "Found one!" }, { "X-Auth": tok });
  await call("delete no token", "DELETE", "/messages/" + m._id);
  await call("delete absent no token", "DELETE", "/messages/627d2e50fc4ebd4933877aae");
  await call("delete ok", "DELETE", "/messages/" + m._id, undefined, { "X-Auth": tok });
  await call("delete again", "DELETE", "/messages/" + m._id, undefined, { "X-Auth": tok });
  await call("get absent", "GET", "/messages/" + m._id);
  await mem.stop(); process.exit(0);
})();
