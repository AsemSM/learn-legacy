import os,sys
from playwright.sync_api import sync_playwright
f,o=sys.argv[1:3]; pals=sys.argv[3].split(',')
with sync_playwright() as p:
    b=p.chromium.launch()
    for pal in pals:
        g=b.new_page(viewport={'width':1600,'height':900},color_scheme='dark');g.on('pageerror',lambda e:print('ERR',str(e)[:200]))
        g.goto('file:///'+os.path.abspath(f).replace('\\','/'));g.wait_for_function('window.__u1&&__u1.S.length');g.wait_for_timeout(700)
        if g.locator('#palBtn').count(): g.select_option('#palBtn',pal)
        else: print('NO PICKER')
        g.wait_for_timeout(500);g.screenshot(path=f'_build/shots/lead/{o}-{pal}-home.png')
        for k in(15,17):
            g.evaluate('k=>__u1.go(k)',k);g.wait_for_timeout(700);g.screenshot(path=f'_build/shots/lead/{o}-{pal}-{k}.png')
        g.locator('button:visible',has_text='Practice').first.click();g.wait_for_timeout(700);g.screenshot(path=f'_build/shots/lead/{o}-{pal}-prac.png');g.close()
    b.close()
