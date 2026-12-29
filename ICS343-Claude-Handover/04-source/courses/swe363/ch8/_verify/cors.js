const express = require("express"); const cors = require("cors");
const { chromium } = require("playwright-core");
const log = [];
const mk = (port, useCors) => { const a = express(); a.use(express.json()); a.use((req, res, next) => { log.push(port + " " + req.method + " " + req.path + " origin=" + req.headers.origin); next(); }); if (useCors) a.use(cors()); a.get("/api/messages", (q, s) => s.json([{ text: "hi" }])); a.post("/api/messages", (q, s) => s.status(201).json(q.body)); a.delete("/api/messages/1", (q, s) => s.sendStatus(204)); return a.listen(port); };
mk(8030, false); mk(8031, true);
const page = express(); page.get("/", (q, s) => s.send("<p>client</p>")); page.listen(1234);
(async () => {
  const br = await chromium.launch({ executablePath: process.env.LOCALAPPDATA + "/ms-playwright/chromium-1259/chrome-win64/chrome.exe" });
  const p = await br.newPage(); p.on("console", m => console.log("[browser console]", m.text().slice(0, 160)));
  await p.goto("http://localhost:1234/");
  for (const port of [8030, 8031]) {
    const r = await p.evaluate(async (port) => { const out = []; for (const [m, path, body] of [["GET", "/api/messages"], ["POST", "/api/messages", { text: "x" }], ["DELETE", "/api/messages/1"]]) { try { const r = await fetch(`http://localhost:${port}${path}`, { method: m, headers: body ? { "Content-Type": "application/json", "X-Auth": "tok" } : {}, body: body && JSON.stringify(body) }); out.push(m + " " + r.status); } catch (e) { out.push(m + " " + e.name + ": " + e.message); } } return out; }, port);
    console.log(port === 8030 ? "without cors():" : "with cors():", r.join(" | "));
  }
  console.log("server saw:\n " + log.join("\n "));
  await br.close(); process.exit(0);
})();
