import os,sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch()
    for f,i in (('mrev','three-axes'),('m8b','b-trees'),('mrev','delete-parent')):
        g=b.new_page(viewport={'width':1600,'height':900},color_scheme='dark',reduced_motion='reduce')
        g.goto('file:///'+os.path.abspath(f'_build/db321/{f}.html').replace('\\','/'));g.wait_for_function('window.__u1&&__u1.S.length')
        g.evaluate("i=>__u1.go(__u1.S.findIndex(s=>s.id==i))",i);g.wait_for_timeout(400)
        print(f,i,g.evaluate("""()=>{const t=document.querySelector('#slide [aria-pressed],#slide [role=tab]');return [t.outerHTML.slice(0,200),t.parentElement.outerHTML.slice(0,160),getComputedStyle(t).padding,[...document.querySelectorAll('style[id]')].map(s=>s.id).join(' ')]}"""))
    b.close()
