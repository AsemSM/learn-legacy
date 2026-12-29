// The book's form submitted by Chromium to real Express: request order, Content-Type and body, and the page.
const { chromium } = require("playwright-core");
const express = require("../e5/node_modules/express");
const path = require("path");
(async () => {
  const app = express(); const seen = [];
  app.use((q, s, n) => { seen.push(q.method + " " + q.path + (q.get("content-type") ? " [" + q.get("content-type") + "]" : "")); n(); });
  app.use(express.static(path.join(__dirname, "formsite")));
  app.use(express.urlencoded({ extended: false }));
  app.post("/hello", (q, s) => { seen.push("req.body " + JSON.stringify(q.body)); s.send(`<h1>Hello, ${q.body.name}!</h1><p>You are ${q.body.age} years old.</p>`); });
  const srv = await new Promise(r => { const s = app.listen(0, () => r(s)); }); const port = srv.address().port;
  const b = await chromium.launch({ executablePath: process.env.LOCALAPPDATA + "/ms-playwright/chromium-1259/chrome-win64/chrome.exe" });
  const p = await b.newPage();
  await p.goto(`http://localhost:${port}/hello.html`); await p.fill("input[name=name]", "Tamika"); await p.fill("input[name=age]", "24");
  await Promise.all([p.waitForNavigation(), p.click("input[type=submit]")]);
  console.log(seen.join("\n")); console.log("page: " + (await p.innerText("body")).replace(/\n+/g, " | "));
  await b.close(); srv.close();
})();
