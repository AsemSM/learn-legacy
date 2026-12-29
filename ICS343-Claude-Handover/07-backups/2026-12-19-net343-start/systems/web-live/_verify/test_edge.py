"""Edge cases of the web-live runtime in a real browser, through the API on the demo page (U1.systems['web-live'].api):
loop guard, console formatting, async order, fetch traps, Express 4 vs 5 async errors.
usage: python -P systems/web-live/_verify/test_edge.py [webdemo1.html]"""
import os, sys, time
sys.stdout.reconfigure(encoding='utf-8')
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
PATH = next((a for a in sys.argv[1:] if a.endswith('.html')), os.path.join(R, '..', '08-publish', 'webdemo1.html'))
URL = 'file:///' + os.path.abspath(PATH).replace('\\', '/')
CASES = [
  ('js', {'a.js': 'let n = 0;\nfor (let i = 0; i < 3; i++) n += i;\nfor (const x of [1, 2]) n += x;\nlet j = 0; while (j < 4) j++;\ndo { j++ } while (j < 6);\nconst s = "while(true){}", r = /for(;;)/;\nconsole.log(n, j, s, r);'}, {}, ['6 6 while(true){} /for(;;)/']),
  ('js', {'a.js': 'console.log("before");\nwhile (true) {}'}, {}, ['before', 'Stopped: a loop ran']),
  ('js', {'a.js': 'for (;;);'}, {}, ['Stopped: a loop ran']),
  ('js', {'a.js': 'console.log(1);\nsetTimeout(() => console.log(4), 0);\nPromise.resolve().then(() => console.log(3));\nconsole.log(2);'}, {}, ['1\n2\n3\n4']),
  ('js', {'a.js': 'async function f() { return 1 }\nconsole.log(f());\nconsole.log(new Promise(() => {}));\nconsole.log({ a: [1, { b: "x" }] }, [1], [], "s", null, undefined, 0.1 + 0.2);'}, {}, ['Promise {<fulfilled>: 1}', 'Promise {<pending>}', "{a: [1, {b: 'x'}]} [1] [] s null undefined 0.30000000000000004"]),
  ('js', {'a.js': 'console.log({ a: [1, { b: "x" }] }, [1, 2]);\nasync function f() { return 1 }\nconsole.log(f());'}, {'node': True}, ["{ a: [ 1, { b: 'x' } ] } [ 1, 2 ]", 'Promise { 1 }']),
  ('js', {'a.js': 'const o = null;\no.x;'}, {}, ["Uncaught TypeError: Cannot read properties of null (reading 'x')", 'a.js:2']),
  ('dom', {'index.html': '<!DOCTYPE html>\n<html>\n<head>\n<script>\ndocument.getElementById("t").textContent = "hi";\n</script>\n</head>\n<body><p id="t">old</p></body>\n</html>'}, {}, ['Uncaught TypeError', 'index.html:5']),
  ('dom', {'index.html': '<body><p id="t">old</p>\n<script>\ndocument.addEventListener("DOMContentLoaded", () => { document.getElementById("t").textContent = "ready"; console.log("ready") });\n</script></body>'}, {}, ['ready']),
  ('server', {'server.js': 'const express = require("express");\nconst app = express();\napp.get("/a", async (req, res) => { throw new Error("async boom"); });\napp.listen(3000);'}, {'requests': ['GET /a']}, ['async boom', '500 Internal']),
  ('server', {'server.js': 'const express = require("express");\nconst app = express();\napp.get("/a", async (req, res) => { throw new Error("async boom"); });\napp.listen(3000);'}, {'requests': ['GET /a'], 'express': 4}, ['async boom', 'stopped: the server process crashed']),
  ('server', {'server.js': 'const express = require("express");\nconst app = express();\napp.use(express.json());\napp.post("/m", (req, res) => res.json({ body: req.body }));\napp.listen(3000);'}, {'requests': [{'method': 'POST', 'url': '/m', 'body': '{"text":"hi"}', 'ctype': 'text/plain'}]}, ['Response body\n\n{}', 'Request body (text/plain)']),
  ('server', {'server.js': 'const express = require("expres");'}, {'requests': ['GET /']}, ["Cannot find module 'expres'", 'refused']),
  ('dom', {'index.html': '<p id="t">...</p>\n<script>\nfetch("https://api.example.com/weather?city=Dhahran").then(r => r.json()).then(d => { console.log(d.city, d.temp); });\n</script>',
           'weather-api.js': 'const express = require("express");\nconst app = express();\napp.get("/weather", (req, res) => res.json({ city: req.query.city, temp: 31 }));\napp.listen(443);'},
   {'hosts': {'api.example.com': 'weather-api.js'}, 'hidden': ['weather-api.js']}, ['Dhahran 31', 'GET https://api.example.com/weather?city=Dhahran 200']),
  ('react', {'src/index.html': '<!DOCTYPE html>\n<html><body><div id="root"></div>\n<script type="module" src="index.js"></script>\n<script src="missing.js"></script></body></html>',
             'src/index.js': "import { createRoot } from 'react-dom/client';\nimport App from './App';\ncreateRoot(document.getElementById('root')).render(<App />);",
             'src/App.js': "export default function App() { console.log('rendered'); return <p>Hi</p>; }"}, {}, ['rendered', 'missing.js 404']),
  ('server', {'server.js': 'const express = require("express");\nconst jwt = require("jwt-simple");\nconst app = express();\nconst secret = "supersecret";\napp.get("/api/status", (req, res) => {\n  try { const u = jwt.decode(req.headers["x-auth"], secret); res.json({ user: u.username }); }\n  catch (e) { res.status(401).json({ error: e.message }); }\n});\nconsole.log(jwt.encode({ username: "jwhite" }, secret));\napp.listen(3000);'},
   {'requests': [{'method': 'GET', 'url': '/api/status', 'headers': {'X-Auth': 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VybmFtZSI6Imp3aGl0ZSJ9.9vY18rr4uDPgbgYfa_yS6guVtYjgHnSULubGlO5wkK8'}}]},
   ['eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VybmFtZSI6Imp3aGl0ZSJ9.', 'Request headers', '{"user":"jwhite"}']),
  ('server', {'server.js': 'const express = require("express");\nconst jwt = require("jwt-simple");\nconst app = express();\napp.get("/a", (req, res) => { try { jwt.decode(req.headers["x-auth"], "k"); res.send("ok"); } catch (e) { res.status(401).send(e.message); } });\napp.listen(3000);'},
   {'requests': [{'method': 'GET', 'url': '/a', 'headers': {'X-Auth': 'jwhite'}}]}, ['Not enough or too many segments']),
  ('js', {'a.js': 'const bcrypt = require("bcryptjs");\nconst h = bcrypt.hashSync("secret123", 10);\nconsole.log(h.length, h.slice(0, 7), bcrypt.compareSync("secret123", h), bcrypt.compareSync("nope", h));'}, {'node': True}, ['60 $2b$10$ true false']),
  ('dom', {'index.html': '<script>\nlocalStorage.setItem("token", 42);\nconsole.log(typeof localStorage.getItem("token"), localStorage.getItem("missing"), localStorage.length, localStorage.token);\nlocalStorage.removeItem("token"); console.log(localStorage.length);\n</script>'}, {}, ["string null 1 42", "0"]),
  ('dom', {'proj/public/index.html': '<p id="t">x</p><script src="app.js"></script><link rel="stylesheet" href="style.css">',
           'proj/public/app.js': 'console.log("app.js ran");', 'proj/public/style.css': 'p{color:red}',
           'proj/server.js': 'const express = require("express");\nconst path = require("path");\nconst app = express();\napp.use(express.static("public"));\napp.get("/abs", (req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));\napp.listen(3000);'},
   {'server': 'proj/server.js'}, ['app.js ran']),
]
fails = 0
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1180, 'height': 900})
    pg.goto(URL); pg.wait_for_timeout(500)
    for i, (mode, files, extra, wants) in enumerate(CASES):
        pg.evaluate("""([i,mode,files,extra])=>{var d=document.createElement('div');d.id='edge'+i;document.body.appendChild(d);
          window['P'+i]=U1.systems['web-live'].api.panel(d,Object.assign({mode:mode,files:files},extra))}""", [i, mode, files, extra])
        t = time.time(); got = ''
        while time.time() - t < 15:
            pg.wait_for_timeout(200)
            got = pg.evaluate(f"""(()=>{{var d=document.getElementById('edge{i}');var c=d.querySelector('.wl-con');var n=d.querySelector('.wl-net');var dt=d.querySelector('.wl-vnet');if(dt){{dt.open=true;[].forEach.call(dt.querySelectorAll('details'),function(x){{x.open=true}})}}var f=d.querySelector('.wl-pst');
              return (c?[].map.call(c.querySelectorAll('.wl-cl'),function(r){{var a=r.querySelector('.wl-at');return r.querySelector('pre').innerText+(a?'\\n'+a.innerText:'')}}).join('\\n'):'')+'\\n'+(n?n.innerText:'')+'\\n'+(f?f.innerText:'')}})()""")
            if all(w in got for w in wants): break
        resp = pg.evaluate('1+1') == 2
        okk = all(w in got for w in wants) and resp
        fails += not okk
        print(('ok   ' if okk else 'FAIL ') + f'case {i} ({mode}): wants {wants}' + ('' if okk else f'\n     got {got!r}'), flush=True)
        pg.evaluate(f"document.getElementById('edge{i}').remove()")
    b.close()
print(f'{len(CASES) - fails}/{len(CASES)} edge cases ok')
sys.exit(1 if fails else 0)
