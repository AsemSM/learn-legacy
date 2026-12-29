import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1440,'height':900})
    g.goto('file:///'+os.path.abspath('_build/db321/index.html').replace('\\','/'));g.wait_for_function('window.__u1&&__u1.S.length');g.evaluate('__u1.go(2)');g.wait_for_timeout(400)
    print(g.evaluate("[...document.querySelectorAll('#side *')].slice(0,14).map(e=>e.tagName+'.'+e.className+' '+(e.textContent||'').slice(0,40))"),g.evaluate("document.querySelectorAll('.u1-chhead').length"));b.close()
