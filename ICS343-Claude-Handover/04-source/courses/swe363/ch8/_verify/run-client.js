const Module = require("module");
const orig = Module._resolveFilename;
Module._resolveFilename = function (r, ...a) { return orig.call(this, r === "mongoose" ? "mongoose6" : r, ...a); };
const { MongoMemoryServer } = require("mongodb-memory-server");
const { JSDOM } = require("jsdom");
const L = (...a) => console.log(...a);
const wait = ms => new Promise(r => setTimeout(r, ms));
let rule = null;
(async () => {
  const mem = await MongoMemoryServer.create({ instance: { port: 27017, ip: "127.0.0.1,::1" } });
  process.env.SILENT = 1;
  require("./book/server.js");
  await wait(1200);
  const B = "http://localhost:8000/api/messages";
  const post = b => fetch(B, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b) }).then(r => r.json());
  const m1 = await post({ username: "jojo", text: "Looking for a roommate." }); await wait(50);
  const m2 = await post({ username: "bookkid223", text: "Anyone need a ride?" });
  L("seeded", m1._id, m2._id);
  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', { url: "http://localhost:1234/", pretendToBeVisual: true });
  const w = dom.window;
  for (const k of Object.getOwnPropertyNames(w)) { if (!(k in global)) { try { global[k] = w[k]; } catch {} } }
  global.window = w; global.document = w.document; global.navigator = w.navigator;
  const nodeFetch = global.fetch;
  global.fetch = async (url, opt = {}) => {
    const m = opt.method || "GET";
    if (rule) { const r = rule(m, String(url)); if (r) { L(`   [fetch] ${m} ${url} -> MOCK ${r.status}`); return r; } }
    try { const r = await nodeFetch(url, opt); L(`   [fetch] ${m} ${String(url).replace(B, "/api/messages")} ${opt.body ? "body=" + opt.body : ""} -> ${r.status}`); return r; }
    catch (e) { L(`   [fetch] ${m} ${url} -> THROWS ${e.name}: ${e.message}`); throw e; }
  };
  console.log = ((o) => (...a) => { if (a[0] instanceof Response) o("   [console.log] Response{status:" + a[0].status + ", ok:" + a[0].ok + ", url:" + a[0].url.replace(B, "/api/messages") + "}"); else o(...a); })(console.log);
  const L2 = console.log;
  console.error = (...a) => L2("   [console.error]", String(a[0] && a[0].message || a[0]).slice(0, 200));
  console.warn = (...a) => L2("   [console.warn]", String(a[0]).slice(0, 200));
  process.on("unhandledRejection", e => L2("   [unhandledRejection]", e.name + ": " + e.message));
  window.addEventListener("error", e => { L2("   [window error]", e.message); });
  const root = document.getElementById("root");
  const screen = (label) => {
    const cards = [...root.querySelectorAll(".card")].map(c => c.querySelector(".card-body").textContent.trim() + " | " + c.querySelector(".card-footer").textContent.trim());
    const inputs = [...root.querySelectorAll("input,textarea")].map(i => i.id + "=" + JSON.stringify(i.value));
    L2(`>> [${label}] path=${location.pathname} h1=${root.querySelector("h1") ? "yes" : "NO"} spinner=${!!root.querySelector(".spinner-border")} cards=${JSON.stringify(cards)} inputs=${inputs.join(",")} buttons=${[...root.querySelectorAll("button,a.btn")].map(b => b.textContent.trim() || b.getAttribute("aria-label")).join("/")}`);
  };
  const go = async (p) => { history.pushState({}, "", p); window.dispatchEvent(new w.PopStateEvent("popstate")); await wait(400); };
  const setVal = (el, v) => { const proto = el.tagName === "TEXTAREA" ? w.HTMLTextAreaElement.prototype : w.HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(proto, "value").set.call(el, v); el.dispatchEvent(new w.Event("input", { bubbles: true })); };
  const btn = t => [...root.querySelectorAll("button,a")].find(b => b.textContent.trim() === t);
  L2("== A load /");
  require("./client.out.js");
  await wait(0); screen("immediately");
  await wait(500); screen("after fetch");
  L2("== B click X on first card");
  root.querySelector(".card .btn-close").click(); screen("same tick"); await wait(300); screen("after");
  L2("== C Add Message button");
  btn("Add Message").click(); await wait(100); screen("add form");
  setVal(document.getElementById("username"), "sam"); setVal(document.getElementById("messageText"), "Free couch!"); await wait(50); screen("typed");
  btn("Add").click(); await wait(500); screen("after Add");
  L2("== D Add with empty fields");
  btn("Add Message").click(); await wait(100); btn("Add").click(); await wait(500); screen("after empty Add");
  L2("== E pencil edit");
  root.querySelector(".card a").click(); await wait(10); screen("edit same tick"); await wait(400); screen("edit loaded");
  setVal(document.getElementById("messageText"), "Free couch! Still here."); await wait(50);
  btn("Save").click(); await wait(500); screen("after Save");
  L2("== F Save unchanged");
  root.querySelector(".card a").click(); await wait(400); btn("Save").click(); await wait(500); screen("after Save unchanged");
  L2("== G Cancel edit");
  root.querySelector(".card a").click(); await wait(400); btn("Cancel").click(); await wait(300); screen("after Cancel");
  L2("== M Save with empty text");
  root.querySelector(".card a").click(); await wait(400); setVal(document.getElementById("messageText"), ""); await wait(30); btn("Save").click(); await wait(500); screen("after Save empty");
  L2("== H edit absent id");
  await go("/edit/627d2e50fc4ebd4933877aae"); screen("edit absent");
  L2("== I edit bad id");
  await go("/edit/abc"); screen("edit abc");
  L2("== N unknown route");
  await go("/foo"); screen("foo");
  L2("== J DELETE fails 500");
  await go("/"); rule = (m) => m === "DELETE" ? new Response("err", { status: 500 }) : null;
  root.querySelector(".card .btn-close").click(); await wait(300); screen("after failed delete");
  rule = null; await go("/add"); await go("/"); screen("back to list");
  L2("== K GET list 500");
  rule = (m, u) => m === "GET" && u === B ? new Response("err", { status: 500 }) : null;
  await go("/add"); await go("/"); await wait(300); screen("list 500");
  L2("== L server unreachable");
  rule = (m, u) => m === "GET" && u === B ? (() => { throw new TypeError("fetch failed"); })() : null;
  try { await go("/add"); await go("/"); } catch (e) { L2("go threw", e.message); }
  await wait(300); screen("list unreachable");
  await mem.stop(); process.exit(0);
})();
