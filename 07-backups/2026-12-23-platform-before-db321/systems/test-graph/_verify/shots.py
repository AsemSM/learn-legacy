"""Screenshot every figure slide of the private demo course at 1600x900 and 390x844 (full page), and print each
figure's height. usage: python -P systems/test-graph/_verify/shots.py <out-dir> [slide-id ...]
Build first: python -P tools/build.py tgdemo1"""
import os, sys, json
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
URL = 'file:///' + os.path.join(R, '_build', 'tgdemo1', 'index.html').replace('\\', '/')
out = sys.argv[1]; want = sys.argv[2:]; os.makedirs(out, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch()
    for w, h, tag in ((1600, 900, 'd'), (390, 844, 'm')):
        pg = b.new_page(viewport={'width': w, 'height': h})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(URL); pg.wait_for_timeout(400)
        for s in pg.evaluate('window.__u1.S.map(function(s,i){return {i:i,id:s.id,after:!!s.after}})'):
            if not s['after'] or (want and s['id'] not in want): continue
            pg.evaluate(f"window.__u1.go({s['i']})"); pg.wait_for_timeout(250)
            hh = pg.evaluate("(()=>{var p=document.querySelector('#slide .panel');return p?Math.round(p.getBoundingClientRect().height):0})()")
            pg.screenshot(path=os.path.join(out, f"{tag}-{s['id']}.png"), full_page=(tag == 'm'))
            print(tag, s['id'], 'figure height', hh)
        if errs: print('PAGE ERRORS', errs)
        pg.close()
    b.close()
