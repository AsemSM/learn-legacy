// http server without end(): what does fetch see, and what does Chromium render?
const http = require("http"); const { chromium } = require("playwright-core");
(async () => {
  const srv = http.createServer((q, s) => { s.writeHead(200, { "Content-Type": "text/html" }); s.write("<h1>Hello, Node.js!</h1>"); });
  await new Promise(r => srv.listen(0, r)); const port = srv.address().port;
  const ac = new AbortController(); setTimeout(() => ac.abort(), 1500);
  try { const r = await fetch("http://localhost:" + port + "/", { signal: ac.signal }); console.log("fetch headers arrived:", r.status, r.headers.get("content-type"));
    try { await r.text(); console.log("body finished"); } catch (e) { console.log("body never finished:", e.name); } } catch (e) { console.log("fetch:", e.name); }
  const b = await chromium.launch({ executablePath: process.env.LOCALAPPDATA + "/ms-playwright/chromium-1259/chrome-win64/chrome.exe" });
  const p = await b.newPage(); p.goto("http://localhost:" + port + "/").catch(() => {});
  await p.waitForTimeout(2500); console.log("Chromium body after 2.5 s:", JSON.stringify(await p.evaluate(() => document.body ? document.body.innerText : null)), "readyState:", await p.evaluate(() => document.readyState));
  await b.close(); srv.closeAllConnections(); srv.close();
})();
