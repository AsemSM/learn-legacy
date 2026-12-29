// Module demo (the book's index.html, hello.js, goodbye.js) and its near-miss changes, run in Chromium.
// Each variant is served by real Express static (except file://). Records alerts and errors.
const { chromium } = require("playwright-core");
const express = require("../e5/node_modules/express");
const fs = require("fs"), path = require("path");
const D = path.join(__dirname, "demo");
const HELLO = 'function sayHello() {\n   alert("Hello!");\n}\nfunction sayHi() {\n   alert("Hi!");\n}\nexport { sayHello, sayHi };\n';
const BYE = 'function sayGoodbye() {\n   alert("Goodbye!");\n}\nexport default sayGoodbye;\n';
const page = (s, imp1, imp2, calls) => `<!DOCTYPE html>\n<html lang="en">\n<head><title>Module Demo</title></head>\n<body>\n<h1>Module Demo</h1>\n<script${s}>\n${imp1}\n${imp2}\n${calls}\n</script>\n</body>\n</html>`;
const I1 = 'import { sayHello, sayHi } from "./hello.js";', I2 = 'import sayGoodbye from "./goodbye.js";', C = 'sayHello();\nsayHi();\nsayGoodbye();';
const V = {
  ok: [page(' type="module"', I1, I2, C), HELLO],
  nocall: [page(' type="module"', I1, I2, 'sayHello();\nsayGoodbye();'), HELLO],
  noimport: [page(' type="module"', 'import { sayHello } from "./hello.js";', I2, C), HELLO],
  noexport: [page(' type="module"', I1, I2, C), HELLO.replace('export { sayHello, sayHi };', 'export { sayHello };')],
  notype: [page('', I1, I2, C), HELLO],
  bare: [page(' type="module"', 'import { sayHello, sayHi } from "hello.js";', I2, C), HELLO],
  braces: [page(' type="module"', I1, 'import { sayGoodbye } from "./goodbye.js";', C), HELLO],
  rename: [page(' type="module"', I1, 'import bye from "./goodbye.js";', 'sayHello();\nsayHi();\nbye();'), HELLO],
};
(async () => {
  const app = express(); app.use(express.static(D));
  const srv = await new Promise(r => { const s = app.listen(0, () => r(s)); }); const port = srv.address().port;
  const b = await chromium.launch({ executablePath: process.env.LOCALAPPDATA + "/ms-playwright/chromium-1259/chrome-win64/chrome.exe" });
  const runs = Object.keys(V).map(k => [k, `http://localhost:${port}/${k}/index.html`]);
  runs.push(["file://", "file:///" + path.join(D, "ok", "index.html").replace(/\\/g, "/")]);
  for (const [k, [html, hello]] of Object.entries(V)) { fs.mkdirSync(path.join(D, k), { recursive: true });
    fs.writeFileSync(path.join(D, k, "index.html"), html); fs.writeFileSync(path.join(D, k, "hello.js"), hello); fs.writeFileSync(path.join(D, k, "goodbye.js"), BYE); }
  for (const [name, url] of runs) {
    const p = await b.newPage(); const out = [];
    p.on("dialog", d => { out.push("alert " + d.message()); d.accept(); });
    p.on("console", m => { if (m.type() === "error") out.push("console.error " + m.text()); });
    p.on("pageerror", e => out.push("Uncaught " + e.name + ": " + e.message));
    await p.goto(url); await p.waitForTimeout(500); console.log(name + ": " + (out.join(" | ") || "(nothing)")); await p.close();
  }
  await b.close(); srv.close();
})();
