import os
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch()
    for f in ('r3-published','p'):
        g=b.new_page(viewport={'width':390,'height':1000},color_scheme='dark')
        g.goto('file:///'+os.path.abspath('_build/db321/'+f+'.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
        g.evaluate("()=>{document.documentElement.dataset.pal='aglass';document.documentElement.dataset.theme='dark';__u1.go(__u1.S.findIndex(s=>s.id==='media'))}")
        r=[]
        for t in range(8):
            g.wait_for_timeout(250);n=f'_build/shots/r2/bk-{f}.png';g.screenshot(path=n);im=Image.open(n).convert('L');h=im.histogram();r.append(sum(h[60:]))
        print(f,r,g.evaluate("performance.now()|0"));g.close()
    b.close()
