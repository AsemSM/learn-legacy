const express = require("express"); const { chromium } = require("playwright-core");
const a = express(); a.get("/", (q, s) => s.send("<p>x</p>")); a.get("/h", (q, s) => s.json({ xauth: q.headers["x-auth"] ?? "(absent)" })); a.listen(1235);
(async () => {
  const br = await chromium.launch({ executablePath: process.env.LOCALAPPDATA + "/ms-playwright/chromium-1259/chrome-win64/chrome.exe" });
  const ctx = await br.newContext(); const p = await ctx.newPage();
  await p.goto("http://localhost:1235/");
  console.log("before setItem:", await p.evaluate(() => JSON.stringify(localStorage.getItem("token"))));
  console.log("null header sent as:", await p.evaluate(async () => (await (await fetch("/h", { headers: { "X-Auth": localStorage.getItem("token") } })).json()).xauth));
  await p.evaluate(() => localStorage.setItem("token", "abc.def.ghi"));
  await p.reload(); console.log("after reload:", await p.evaluate(() => localStorage.getItem("token")));
  const p2 = await ctx.newPage(); await p.close(); await p2.goto("http://localhost:1235/"); console.log("new tab same origin after closing first:", await p2.evaluate(() => localStorage.getItem("token")));
  await p2.goto("http://127.0.0.1:1235/"); console.log("other origin (127.0.0.1):", await p2.evaluate(() => JSON.stringify(localStorage.getItem("token"))));
  await p2.goto("http://localhost:1235/"); await p2.evaluate(() => localStorage.setItem("n", 5)); console.log("setItem number ->", await p2.evaluate(() => typeof localStorage.getItem("n")));
  await p2.evaluate(() => localStorage.removeItem("token")); console.log("after removeItem:", await p2.evaluate(() => JSON.stringify(localStorage.getItem("token"))));
  await br.close(); process.exit(0);
})();
