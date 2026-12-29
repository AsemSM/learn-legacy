const express = require("express");
const app = express();
app.delete("/x", (req, res) => res.sendStatus(204));
app.get("/r", (req, res) => res.redirect("/x2")); app.get("/x2", (req, res) => res.json([1]));
app.get("/s/:c", (req, res) => res.sendStatus(+req.params.c));
const srv = app.listen(0, async () => {
  const b = "http://localhost:" + srv.address().port;
  const r = await fetch(b + "/x", { method: "DELETE" });
  console.log("204 ok", r.ok, "text:", JSON.stringify(await r.clone().text()));
  try { await r.json(); } catch (e) { console.log("json() on 204:", e.name, e.message); }
  for (const c of [200, 201, 204, 299, 300, 304, 400, 404, 500]) { const x = await fetch(b + "/s/" + c, {redirect:"manual"}); console.log(c, "ok=", x.ok); }
  try { await fetch("/api/songs"); } catch (e) { console.log("relative URL in Node:", e.name, e.message); }
  const rr = await fetch(b + "/r"); console.log("redirect followed:", rr.status, rr.redirected, await rr.json());
  srv.close();
});
