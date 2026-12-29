const express = require("express"); const jwt = require("jsonwebtoken");
const app = express(); const secret = "supersecret";
app.get("/cap", (req, res) => res.json({ capital: req.headers["X-Auth"] ?? "undefined", lower: req.headers["x-auth"] ?? "undefined", get: req.get("X-Auth") ?? "undefined" }));
app.get("/me", (req, res) => {
  const header = req.headers.authorization;           // "Bearer <token>"
  if (!header) return res.status(401).json({ error: "Missing token" });
  const token = header.split(" ")[1];
  try { const payload = jwt.verify(token, secret); res.json({ username: payload.username }); }
  catch (err) { res.status(401).json({ error: err.name + ": " + err.message }); }
});
app.listen(8010, async () => {
  const ok = jwt.sign({ username: "bsmith" }, secret, { expiresIn: "1h" });
  const old = jwt.sign({ username: "bsmith" }, secret, { expiresIn: "-1s" });
  const t = async (l, h) => { const r = await fetch("http://localhost:8010" + (l === "cap" ? "/cap" : "/me"), { headers: h }); console.log(l, "->", r.status, await r.text()); };
  await t("cap", { "X-Auth": "abc" });
  await t("bearer ok", { Authorization: "Bearer " + ok });
  await t("no header", {});
  await t("token without Bearer", { Authorization: ok });
  await t("expired", { Authorization: "Bearer " + old });
  await t("Bearer null", { Authorization: "Bearer null" });
  await t("lowercase bearer", { Authorization: "bearer " + ok });
  process.exit(0);
});
