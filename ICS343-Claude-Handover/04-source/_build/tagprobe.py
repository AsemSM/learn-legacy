import os,json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1100,'height':760},reduced_motion='reduce')
    g.goto('file:///'+os.path.abspath('_build/db321/index.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
    g.evaluate("QBK.openItem('X6-1')");g.wait_for_timeout(300)
    print(g.evaluate("()=>[document.documentElement.className,...document.querySelectorAll('.qp-qh>*')].map(e=>e.outerHTML?e.outerHTML+' '+getComputedStyle(e).display:e).join('\\n')"))
    g.evaluate("()=>document.querySelector('[data-oup]').click()");g.wait_for_timeout(400)
    print(g.evaluate("()=>[...document.querySelectorAll('.qp-row,.pg-row,[data-open]')].slice(0,2).map(e=>e.outerHTML.slice(0,700)).join('\\n')"))
    b.close()
