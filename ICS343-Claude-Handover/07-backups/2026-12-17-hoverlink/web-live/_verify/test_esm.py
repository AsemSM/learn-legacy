"""ES modules in dom mode: the same pages in real Chromium (served over http) and in a web-live dom panel.
Each case lists what the console shows; the panel must show the same lines (Chromium's own words).
usage: python -P systems/web-live/_verify/test_esm.py [webdemo1.html]"""
import os, sys, threading, tempfile, http.server, functools, re
sys.stdout.reconfigure(encoding='utf-8')
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
PATH = next((a for a in sys.argv[1:] if a.endswith('.html')), os.path.join(R, '..', '08-publish', 'webdemo1.html'))
HELLO = 'export function sayHello() { console.log("Hello!"); }\nfunction sayHi() { console.log("Hi!"); }\nexport { sayHi };\n'
GOODBYE = 'function sayGoodbye() { console.log("Goodbye!"); }\nexport default sayGoodbye;\n'
def page(body): return '<!DOCTYPE html><html><body><h1>Module Demo</h1>' + body + '</body></html>'
CASES = {
  'ok': {'index.html': page('<script type="module">\nimport { sayHello, sayHi } from "./hello.js"; import sayGoodbye from "./goodbye.js"; sayHello(); sayHi(); sayGoodbye();\n</script>'), 'hello.js': HELLO, 'goodbye.js': GOODBYE},
  'notype': {'index.html': page('<script >\nimport { sayHello, sayHi } from "./hello.js"; sayHello();\n</script>'), 'hello.js': HELLO},
  'bare': {'index.html': page('<script type="module">\nimport { sayHello, sayHi } from "hello.js"; sayHello();\n</script>'), 'hello.js': HELLO},
  'noimport': {'index.html': page('<script type="module">\nimport { sayHello } from "./hello.js"; sayHello(); sayHi();\n</script>'), 'hello.js': HELLO},
  'noexport': {'index.html': page('<script type="module">\nconsole.log("start");\nimport { sayHello, sayBye } from "./hello.js"; sayHello();\n</script>'), 'hello.js': HELLO},
  'nofile': {'index.html': page('<script type="module">\nimport { sayHello } from "./helo.js"; sayHello();\n</script>'), 'hello.js': HELLO},
  'syntax': {'index.html': page('<script type="module">\nimport { sayHello } from "./hello.js"; sayHello();\n</script>'), 'hello.js': 'export function sayHello() { console.log("Hello!") \n'},
  'srcmodule': {'index.html': page('<script type="module" src="main.js"></script><script>console.log("classic first");</script>'), 'main.js': 'import { sayHello } from "./hello.js";\nsayHello();\nconsole.log(typeof this);', 'hello.js': HELLO},
  'classic': {'index.html': '<script>const max = 10;</script><script>const max = 10; console.log("second ran");</script><script src="f.js"></script>', 'f.js': 'const max = 10; console.log("flights ran");'},
}
def norm(lines):
    out = []
    for l in lines:
        l = re.sub(r'https?://(localhost|127\.0\.0\.1):\d+', 'http://localhost', l)
        l = re.sub(r'^Failed to load resource: the server responded with a status of 404.*', '404', l)
        l = re.sub(r'^GET http://localhost\S* net::ERR_ABORTED 404 \(Not Found\)$', '404', l)
        l = re.sub(r'^Uncaught ', '', l)
        l = l.split('\n')[0].strip()
        if l: out.append(l)
    return out
fails = 0
with sync_playwright() as p:
    b = p.chromium.launch()
    for name, files in CASES.items():
        d = tempfile.mkdtemp()
        for f, c in files.items(): open(os.path.join(d, f), 'w', encoding='utf-8').write(c)
        H = functools.partial(http.server.SimpleHTTPRequestHandler, directory=d)
        H.log_message = lambda *a: None
        srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); threading.Thread(target=srv.serve_forever, daemon=True).start()
        pg = b.new_page(); real = []
        pg.on('console', lambda m: real.append(m.text)); pg.on('pageerror', lambda e: real.append(f'{e.name}: {e.message}' if e.name else e.message))
        pg.goto(f'http://127.0.0.1:{srv.server_address[1]}/index.html'); pg.wait_for_timeout(500); pg.close(); srv.shutdown()
        pg = b.new_page(); pg.goto('file:///' + os.path.abspath(PATH).replace('\\', '/')); pg.wait_for_timeout(400)
        pg.evaluate("""f=>{var d=document.createElement('div');d.id='esm';document.body.appendChild(d);U1.systems['web-live'].api.panel(d,{mode:'dom',files:f})}""", files)
        pg.wait_for_timeout(2500)
        mine = pg.evaluate("""[...document.querySelectorAll('#esm .wl-cl pre')].map(p=>p.innerText)""")
        pg.close()
        a, m = norm(real), norm(mine)
        same = a == m
        fails += not same
        print(('ok   ' if same else 'FAIL ') + name + ('' if same else f'\n   chromium: {a}\n   web-live: {m}') + (f'   {a}' if same else ''))
    b.close()
print(f'{len(CASES) - fails}/{len(CASES)} module cases match Chromium')
sys.exit(1 if fails else 0)
