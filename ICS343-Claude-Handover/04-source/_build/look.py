import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch()
    for n,w,h in (('d',1600,900),('m',390,844)):
        g=b.new_page(viewport={'width':w,'height':h},color_scheme='dark',reduced_motion='reduce');E=[]
        g.on('pageerror',lambda e:E.append(str(e)[:200]))
        g.goto('file:///'+os.path.abspath('_build/db321/v.html').replace('\\','/'));g.wait_for_function('window.__u1&&__u1.S.length');g.wait_for_timeout(500)
        g.screenshot(path=f'_build/shots/r2/v-home-{n}.png')
        k=g.evaluate("__u1.S.findIndex(s=>s.id=='third')");g.evaluate('k=>__u1.go(k)',k);g.wait_for_timeout(600)
        g.screenshot(path=f'_build/shots/r2/v-third-{n}.png')
        if n=='d':
            L=g.locator('#slide .lk');print('links',L.count())
            for i in range(L.count()):
                L.nth(i).scroll_into_view_if_needed();t=L.nth(i).inner_text();a=g.evaluate("document.querySelector('#slide .ch7-fig').innerHTML.length");L.nth(i).hover();g.wait_for_timeout(600);h1=g.evaluate("document.querySelector('#slide .ch7-fig').innerHTML.length");L.nth(i).click();g.wait_for_timeout(700);c=g.evaluate("document.querySelector('#slide .ch7-fig').innerHTML.length");print(t,a,h1,c);g.keyboard.press('Escape')
        g.get_by_role('button',name='Practice').first.click() if g.get_by_role('button',name='Practice').count() else g.get_by_text('Practice',exact=True).first.click()
        g.wait_for_timeout(700);g.screenshot(path=f'_build/shots/r2/v-prac-{n}.png');print(n,E)
    b.close()
