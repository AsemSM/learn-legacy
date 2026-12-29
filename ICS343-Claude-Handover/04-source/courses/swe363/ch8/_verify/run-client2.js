// scenario: production build load (one GET?) and server unreachable at load
const { JSDOM } = require("jsdom");
const wait = ms => new Promise(r => setTimeout(r, ms));
const mode = process.argv[2];
const dom = new JSDOM('<!doctype html><div id="root"></div>', { url: "http://localhost:1234/" });
const w = dom.window;
for (const k of Object.getOwnPropertyNames(w)) { if (!(k in global)) { try { global[k] = w[k]; } catch {} } }
global.window = w; global.document = w.document; global.navigator = w.navigator;
const nf = global.fetch;
global.fetch = async (u, o = {}) => { console.log("[fetch]", o.method || "GET", u); if (mode === "down") return nf("http://localhost:9/api"); return new Response(JSON.stringify([{ _id: "1", username: "jojo", text: "Looking for a roommate.", posted: new Date(Date.now() - 6 * 3600e3).toISOString() }, { _id: "2", username: "bookkid223", text: "Anyone need a ride?", posted: new Date(Date.now() - 5 * 60e3).toISOString() }]), { status: 200 }); };
process.on("unhandledRejection", e => console.log("[unhandledRejection]", e.name + ": " + e.message + (e.cause ? " cause=" + e.cause.code : "")));
console.warn = () => {};
(async () => {
  require(mode === "dev" || mode === "down" ? "./client.out.js" : "./client.prod.js");
  await wait(1500);
  const root = document.getElementById("root");
  console.log("spinner", !!root.querySelector(".spinner-border"), "| text:", root.textContent.replace(/\s+/g, " "));
  process.exit(0);
})();
