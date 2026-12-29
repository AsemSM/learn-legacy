import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1100,'height':760},reduced_motion='reduce')
    g.goto('file:///'+os.path.abspath('_build/db321/index.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
    print(g.evaluate("()=>{const c={};QB.forEach(q=>c[q.from]=(c[q.from]||0)+1);return JSON.stringify([c,Object.keys(QB.find(q=>q.id==='X6-1'))])}"))
    b.close()
