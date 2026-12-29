"""A response that never ends: real Node http + Chromium vs the web-live server panel (http and Express res.write).
usage: python -P systems/web-live/_verify/test_noend.py [webdemo1.html]"""
import os, sys, subprocess, time
sys.stdout.reconfigure(encoding='utf-8')
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
PATH = next((a for a in sys.argv[1:] if a.endswith('.html')), os.path.join(R, '..', '08-publish', 'webdemo1.html'))
HTTP = 'const http = require("http");\nhttp.createServer(function (req, res) {\n  res.writeHead(200, { "Content-Type": "text/html" });\n  res.write("<h1>Hello, Node.js!</h1>");\n}).listen(3000);'
fails = 0
with sync_playwright() as p:
    b = p.chromium.launch()
    node = subprocess.Popen(['node', '-e', HTTP.replace('listen(3000)', 'listen(39123)')]); time.sleep(0.8)
    pg = b.new_page()
    try: pg.goto('http://127.0.0.1:39123/', timeout=1500)
    except Exception: pass
    pg.wait_for_timeout(1500)
    real = (pg.evaluate('document.body ? document.body.innerText : null'), pg.evaluate('document.readyState'))
    node.kill(); pg.close()
    print('real Chromium:', real)
    for name, code in [('http', HTTP), ('express', 'const express = require("express");\nconst app = express();\napp.get("/", (req, res) => { res.status(200).type("html"); res.write("<h1>Hello, Node.js!</h1>"); });\napp.listen(3000);')]:
        pg = b.new_page(); pg.goto('file:///' + os.path.abspath(PATH).replace('\\', '/')); pg.wait_for_timeout(400)
        pg.evaluate("""c=>{var d=document.createElement('div');d.id='ne';document.body.appendChild(d);U1.systems['web-live'].api.panel(d,{mode:'server',files:{'server.js':c},requests:['GET /']})}""", code)
        pg.wait_for_timeout(1500)
        fr = pg.query_selector('#ne iframe.wl-frame').content_frame()
        shown = fr.evaluate('document.body.innerText'); st = pg.inner_text('#ne .wl-pst')
        pg.evaluate("document.querySelector('#ne .wl-vnet').open=true"); net = pg.inner_text('#ne .wl-net')
        ok = shown.strip() == (real[0] or '').strip() and real[1] == 'loading' and '200' in st and 'still loading' in st and 'still loading' in net
        fails += not ok
        print(('ok   ' if ok else 'FAIL ') + f'{name}: screen {shown!r}, status {st!r}, network {net!r}')
        pg.close()
    b.close()
sys.exit(1 if fails else 0)
