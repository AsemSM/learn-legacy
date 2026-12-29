"""Screenshots of every test-logic figure slide in a built course, at 1600x900 and 390 px wide.
usage: python -P systems/test-logic/_verify/shots.py [built index.html] [out dir]   (default: _build/tldemo1/index.html)"""
import os, sys, re
sys.stdout.reconfigure(encoding='utf-8')
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
PATH = sys.argv[1] if len(sys.argv) > 1 else os.path.join(R, '_build', 'tldemo1', 'index.html')
import tempfile
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(tempfile.gettempdir(), 'test-logic-shots')
os.makedirs(OUT, exist_ok=True)
URL = 'file:///' + os.path.abspath(PATH).replace('\\', '/')
errs = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for (w, h, tag) in [(1600, 900, 'wide'), (390, 844, 'phone')]:
        for theme in (['light', 'dark'] if tag == 'wide' else ['light']):
            pg = b.new_page(viewport={'width': w, 'height': h})
            pg.route(re.compile(r'^https?://'), lambda r: r.abort())
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.goto(URL); pg.wait_for_timeout(300)
            pg.evaluate(f"document.documentElement.setAttribute('data-theme','{theme}')")
            slides = pg.evaluate("window.__u1.S.map(function(s,i){return {i:i,id:s.id,after:!!s.after}})")
            for s in slides:
                if not s['after']: continue
                pg.evaluate(f"window.__u1.go({s['i']})"); pg.wait_for_timeout(200)
                ht = pg.evaluate("(()=>{var p=document.querySelector('#slide .panel');return p?Math.round(p.getBoundingClientRect().height):0})()")
                ow = pg.evaluate("(()=>{var p=document.querySelector('#slide .panel');if(!p)return 0;return Math.max(0,p.scrollWidth-p.clientWidth)})()")
                f = os.path.join(OUT, f"{s['id']}-{tag}{'-dark' if theme=='dark' else ''}.png")
                pg.screenshot(path=f, full_page=True)
                print(f"{tag:5} {theme:5} {s['id']:14} figure {ht:4} px  overflow {ow}  {os.path.basename(f)}")
            pg.close()
    b.close()
print('page errors:', errs)
