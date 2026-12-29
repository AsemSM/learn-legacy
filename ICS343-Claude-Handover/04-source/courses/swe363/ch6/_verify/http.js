const http = require("http");
async function go(handler, paths) {
  const s = http.createServer(handler); await new Promise(r => s.listen(0, r)); const port = s.address().port;
  for (const p of paths) { const ac = new AbortController(); const to = setTimeout(() => ac.abort(), 600);
    try { const r = await fetch(`http://localhost:${port}${p}`, { signal: ac.signal }); console.log(p, r.status, r.headers.get("content-type"), JSON.stringify(await r.text())); } catch (e) { console.log(p, "NO RESPONSE"); } clearTimeout(to); }
  s.closeAllConnections(); s.close();
}
(async () => {
  await go(function (request, response) { console.log("  callback for", request.method, request.url); response.writeHead(200, { "Content-Type": "text/html" }); response.write("<h1>Hello, Node.js!</h1>"); response.end(); }, ["/", "/anything?x=1", "/favicon.ico"]);
  await go(function (q, r) { r.writeHead(200, { "Content-Type": "text/html" }); r.write("<h1>no end</h1>"); }, ["/"]);
  await go(function (q, r) { r.write("plain"); r.end(); }, ["/"]);
  await go(function (q, r) { r.end("<p>end only</p>"); }, ["/"]);
})();
