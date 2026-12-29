import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1536,'height':1000},reduced_motion='reduce')
    g.goto('file:///'+os.path.abspath('_build/db321/all3.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
    for id,sel in (('media','.st-med text'),('acid','svg text'),('balanced','.st-wr path')):
        g.evaluate("i=>__u1.go(__u1.S.findIndex(s=>s.id===i))",id)
        for t in (100,1200):
            g.wait_for_timeout(t);print(id,t,g.evaluate("s=>[...document.querySelectorAll('#slide '+s)].slice(0,12).map(e=>e.tagName=='path'?e.getAttribute('d'):[e.textContent,getComputedStyle(e).fontFamily.slice(0,30),getComputedStyle(e).fontVariantNumeric,getComputedStyle(e).fontFeatureSettings].join('|'))",sel))
    b.close()
