// Runs the Practice keys of ch8/questions.js that need a server, jwt-simple or bcryptjs.
// The code is taken from the deck itself (ch8/content.js), written to ./deck/, and run for real:
// Node 24, Express 5, jwt-simple 0.6.1, bcryptjs 3, Mongoose 9 (await routes) and Mongoose 6 (the book's callback routes),
// MongoDB 8 from mongodb-memory-server. Usage: node practice-keys.js > log-keys.txt
const fs = require("fs"), path = require("path"), Module = require("module");
const src = fs.readFileSync(path.join(__dirname, "..", "content.js"), "utf8");
global.S = []; eval(src.replace(/^S\.push\([\s\S]*$/m, ""));
const D = path.join(__dirname, "deck");
function put(rel, code) { const f = path.join(D, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, code); }
const L = (...a) => console.log(...a);
const wait = ms => new Promise(r => setTimeout(r, ms));
async function call(tag, port, method, url, { body, ctype, headers } = {}) {
  const h = Object.assign({}, headers || {}); if (body !== undefined) h["Content-Type"] = ctype || "application/json";
  try {
    const r = await fetch(`http://localhost:${port}${url}`, { method, headers: h, body: body === undefined ? undefined : (typeof body === "string" ? body : JSON.stringify(body)) });
    const t = await r.text(); L(`${tag}: ${method} ${url} -> ${r.status} ${t.replace(/\s+/g, " ").slice(0, 160)}`); return { status: r.status, text: t };
  } catch (e) { L(`${tag}: ${method} ${url} -> THROWS ${e.message}`); return { error: e.message }; }
}
let mongooseName = "mongoose";
const orig = Module._resolveFilename;
Module._resolveFilename = function (r, ...a) { return orig.call(this, r === "mongoose" ? mongooseName : r, ...a); };
(async () => {
  const jwt = require("jwt-simple"), bcrypt = require("bcryptjs");
  /* N3, N4: JWT facts */
  const tok = jwt.encode({ username: "bsmith" }, "supersecret");
  L("N3 token = book bsmith token:", tok === ch8_BSMITH);
  L("N3 middle part decoded without secret:", Buffer.from(tok.split(".")[1], "base64url").toString());
  L("N3 header decoded without secret:", Buffer.from(tok.split(".")[0], "base64url").toString());
  const swapped = [tok.split(".")[0], Buffer.from('{"username":"jwhite"}').toString("base64url"), tok.split(".")[2]].join(".");
  try { L("N4 decode swapped:", jwt.decode(swapped, "supersecret")); } catch (e) { L("N3/N4 decode swapped payload THROWS:", e.message); }
  const oneChar = tok.slice(0, 40) + (tok[40] === "A" ? "B" : "A") + tok.slice(41);
  try { L(jwt.decode(oneChar, "supersecret")); } catch (e) { L("N3 one character changed THROWS:", e.message); }
  const minted = jwt.encode({ username: "jwhite" }, "supersecret");
  L("N3 token minted by anyone with the secret decodes:", JSON.stringify(jwt.decode(minted, "supersecret")));
  /* N9, N10: bcrypt */
  const h1 = bcrypt.hashSync("opensesame", 10), h2 = bcrypt.hashSync("opensesame", 10);
  L("N9 two hashes differ:", h1 !== h2, "| length:", h1.length, "| prefix:", h1.slice(0, 7), "| compareSync(pw, hash) with 2 args:", bcrypt.compareSync("opensesame", h1));
  const hq = bcrypt.hashSync("qwerty", 10);
  if (bcrypt.compareSync("Qwerty", hq)) L("N10 prints: Same!"); else L("N10 prints: Not the same");
  /* N5, N6, N7: the textbook's jwt-simple server (Figure 8.2.2), port 8080 */
  put("jwt/server.js", ch8_JWT_SRV);
  require(path.join(D, "jwt/server.js")); await wait(300);
  await call("N5 no X-Auth", 8080, "GET", "/api/status");
  await call("N5 X-Auth: jwhite", 8080, "GET", "/api/status", { headers: { "X-Auth": "jwhite" } });
  await call("N5 X-Auth: bsmith token", 8080, "GET", "/api/status", { headers: { "X-Auth": tok } });
  await call("N6 X-Auth: String(null)", 8080, "GET", "/api/status", { headers: { "X-Auth": String(null) } });
  await call("N7 Authorization instead", 8080, "GET", "/api/status", { headers: { "Authorization": tok } });
  await call("N7 GET with body", 8080, "GET", "/api/status", { body: { "X-Auth": tok } });
  await call("check bad login bmsith/opensesame", 8080, "POST", "/api/auth", { body: "username=bmsith&password=opensesame", ctype: "application/x-www-form-urlencoded" });
  const { JSDOM } = require("jsdom"); const w = new JSDOM("", { url: "http://localhost:8080/" }).window;
  w.localStorage.setItem("token", tok);
  try { w.localStorage.token(); } catch (e) { L("N7 localStorage.token() THROWS:", e.constructor.name + ": " + e.message); }
  L("N6 getItem of a missing key:", w.localStorage.getItem("nothing"), "| as a header value:", String(new Headers({ "X-Auth": w.localStorage.getItem("nothing") }).get("x-auth")));
  /* N8: the book's login()/displayStatus() with jsdom localStorage against the users API (plain passwords) */
  const { MongoMemoryServer } = require("mongodb-memory-server");
  const mem = await MongoMemoryServer.create({ instance: { port: 27017, ip: "127.0.0.1,::1" } });
  /* Mongoose 9: users API with bcrypt (N12) on port 8090 */
  put("users/db.js", ch8_UDB.replace("userdb", "message_db")); put("users/models/user.js", ch8_UMODEL); put("users/api/users.js", ch8_USERS);
  put("users/server.js", ch8_USRV.replace('app.use(express.static("public"));\n', "").replace("app.listen(8080);", "app.listen(8090);"));
  require(path.join(D, "users/server.js")); await wait(800);
  const form = s => ({ body: s, ctype: "application/x-www-form-urlencoded" });
  await call("N12 add pgreen", 8090, "POST", "/api/user", form("username=pgreen&password=opensesame&status=Hiking"));
  const User = require(path.join(D, "users/models/user.js"));
  const pg = await User.findOne({ username: "pgreen" }); L("N12 stored password:", pg.password.slice(0, 7) + "... length " + pg.password.length);
  await call("N12 wrong password", 8090, "POST", "/api/auth", form("username=pgreen&password=OpenSesame"));
  await call("N12 unknown user", 8090, "POST", "/api/auth", form("username=pgren&password=opensesame"));
  await call("N12 right password", 8090, "POST", "/api/auth", form("username=pgreen&password=opensesame"));
  await call("N12 username only", 8090, "POST", "/api/user", form("username=pgreen"));
  /* N8: book client functions against the same API (jsdom localStorage, Node fetch) */
  const lw = new JSDOM('<ul></ul>', { url: "http://localhost:8090/" }).window;
  const run = new Function("fetch", "localStorage", "document", ch8_LOGIN_JS.replace(/fetch\("\/api/g, 'fetch("http://localhost:8090/api') + "\nreturn { login, displayStatus };");
  const fns = run(fetch, lw.localStorage, lw.document);
  L("N8 before any login, stored:", lw.localStorage.getItem("token"));
  await fns.login("pgreen", "wrong"); L("N8 after wrong password, stored:", lw.localStorage.getItem("token"));
  await fns.login("pgreen", "opensesame"); L("N8 after right password, stored:", (lw.localStorage.getItem("token") || "").slice(0, 20) + "...");
  await fns.displayStatus(); L("N8 status list:", lw.document.querySelector("ul").innerHTML);
  lw.localStorage.removeItem("token"); lw.document.querySelector("ul").innerHTML = "";
  await fns.displayStatus(); L("N8 after removeItem, list:", JSON.stringify(lw.document.querySelector("ul").innerHTML));
  /* N13: which file */
  L("N13 port in server.js:", /const port = 8000/.test(ch8_SRV), "| message_db in db.js:", /message_db/.test(ch8_DB), "| required text in model:", /text:\s+\{ type: String, required: true \}/.test(ch8_MODEL), "| router.put in api/messages.js:", /router\.put\("\/:id"/.test(ch8_ROUTES));
  /* N14, W2: the Message Board server with await routes on Mongoose 9, port 8000 */
  put("board/server.js", ch8_SRV.replace('app.use(morgan("dev"));', "")); put("board/db.js", ch8_DB); put("board/models/message.js", ch8_MODEL); put("board/api/messages.js", ch8_ROUTES);
  require(path.join(D, "board/server.js")); await wait(800);
  const M = "/api/messages";
  const a = JSON.parse((await call("N14 POST valid", 8000, "POST", M, { body: { username: "sam", text: "Free couch!" } })).text);
  await call("N14 PUT existing", 8000, "PUT", `${M}/${a._id}`, { body: { text: "Sold" } });
  await call("N14 GET absent", 8000, "GET", `${M}/627d2e50fc4ebd4933877aae`);
  await call("N14 GET abc", 8000, "GET", `${M}/abc`);
  await call("check DELETE ?id=", 8000, "DELETE", `${M}?id=${a._id}`);
  await call("W2 before fix: DELETE absent", 8000, "DELETE", `${M}/627d2e50fc4ebd4933877aae`);
  const Message = require(path.join(D, "board/models/message.js"));
  L("W2 deleteOne result:", JSON.stringify(await Message.deleteOne({ _id: "627d2e50fc4ebd4933877aae" })));
  /* Mongoose 6, the book's callback routes (N15, N16), port 8001 */
  mongooseName = "mongoose6";
  put("cb/server.js", ch8_SRV.replace('app.use(morgan("dev"));', "").replace("const port = 8000;", "const port = 8001;")); put("cb/db.js", ch8_DB.replace("message_db", "message_db6")); put("cb/models/message.js", ch8_MODEL); put("cb/api/messages.js", ch8_ROUTES_CB.join("\n"));
  require(path.join(D, "cb/server.js")); await wait(800);
  L("Mongoose for the callback server:", require("mongoose6").version);
  const b = JSON.parse((await call("N15 POST", 8001, "POST", M, { body: { username: "jojo", text: "Looking for a roommate." } })).text);
  await call("N15 DELETE first", 8001, "DELETE", `${M}/${b._id}`);
  await call("N15 DELETE second", 8001, "DELETE", `${M}/${b._id}`);
  await call("N16 GET abc", 8001, "GET", `${M}/abc`);
  await call("N14 GET absent (callback)", 8001, "GET", `${M}/627d2e50fc4ebd4933877aae`);
  /* W2 after the fix, on Mongoose 9 */
  mongooseName = "mongoose";
  put("fix/server.js", ch8_SRV.replace('app.use(morgan("dev"));', "").replace("const port = 8000;", "const port = 8002;")); put("fix/db.js", ch8_DB); put("fix/models/message.js", ch8_MODEL.replace('db.model("Message"', 'db.model("MessageFix"'));
  put("fix/api/messages.js", ch8_ROUTES.replace("if (result.matchedCount === 0) {\n         res.sendStatus(404);\n      }\n      else {\n         res.sendStatus(204);\n      }\n   }\n   catch (err) {\n      res.status(400).send(err);\n   }\n});\nmodule.exports", "if (result.deletedCount === 0) {\n         res.sendStatus(404);\n      }\n      else {\n         res.sendStatus(204);\n      }\n   }\n   catch (err) {\n      res.status(400).send(err);\n   }\n});\nmodule.exports"));
  require(path.join(D, "fix/server.js")); await wait(800);
  await call("W2 after fix: DELETE absent", 8002, "DELETE", `${M}/627d2e50fc4ebd4933877aae`);
  /* W1: the guard's truth table */
  for (const [u, t] of [["", ""], ["sam", ""], ["", "hi"], ["sam", "hi"]]) L(`W1 guard username=${JSON.stringify(u)} text=${JSON.stringify(t)} ->`, Boolean(u && t));
  await mem.stop(); process.exit(0);
})();
