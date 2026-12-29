import os,io
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch()
    for n,w,h in(('L',1600,900),('P',390,844)):
        g=b.new_page(viewport={'width':w,'height':h},reduced_motion='reduce');g.on('pageerror',lambda e:print('ERR',str(e)[:200]))
        g.goto('file:///'+os.path.abspath('_build/db321/r1.html').replace('\\','/'));g.wait_for_function('window.__u1&&__u1.S.length');g.wait_for_timeout(500)
        g.screenshot(path=f'_build/shots/lead/home{n}.png')
        g.evaluate('__u1.go(28)');g.wait_for_timeout(300)
        g.locator('button:visible',has_text='Practice').first.click();g.wait_for_timeout(500);g.screenshot(path=f'_build/shots/lead/prac{n}.png')
        print(n,g.evaluate("[...document.querySelectorAll('button,a')].filter(e=>e.offsetParent).map(e=>e.innerText.trim().slice(0,40)).filter(Boolean).slice(0,40)"))
    b.close()
