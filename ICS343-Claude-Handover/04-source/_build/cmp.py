import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch()
    for n,f in(('343','_build/regr/net343.html'),('321','_build/db321/r1.html')):
        g=b.new_page(viewport={'width':1600,'height':900},color_scheme='dark');g.goto('file:///'+os.path.abspath(f).replace('\\','/'));g.wait_for_function('window.__u1&&__u1.S.length');g.wait_for_timeout(1500)
        g.screenshot(path=f'_build/shots/lead/cmp-{n}-home.png')
        print(n,g.evaluate("[document.documentElement.outerHTML.slice(0,300),document.body.className]"))
        g.evaluate('__u1.go(8)');g.wait_for_timeout(1500);g.screenshot(path=f'_build/shots/lead/cmp-{n}-slide.png')
        print(g.evaluate("[...document.querySelectorAll('header button,.top button')].map(e=>e.getAttribute('aria-label')||e.innerText)"))
    b.close()
