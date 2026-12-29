import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();E=[]
    for w,h,n in((1600,900,'d'),(1600,900,'l'),(390,844,'m')):
        g=b.new_page(viewport={'width':w,'height':h},color_scheme='light' if n=='l' else 'dark',reduced_motion='reduce')
        g.on('pageerror',lambda e:E.append(str(e)[:300]))
        g.goto('file:///'+os.path.abspath('_build/db321/all3.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length');g.wait_for_timeout(400);n=='l' and g.evaluate("document.documentElement.dataset.theme='light'")
        g.evaluate("[...document.querySelectorAll('button,a')].find(x=>/Questions from every chapter/.test(x.textContent)).click()");g.wait_for_timeout(700)
        m=g.locator('[data-omk]');print(n,'cards',m.count())
        if not m.count(): continue
        m.first.scroll_into_view_if_needed();g.mouse.move(180,500);g.mouse.wheel(0,90);g.wait_for_timeout(700);g.screenshot(path=f'_build/shots/r2/mk-{n}1.png')
        m.first.click();g.wait_for_timeout(600);g.screenshot(path=f'_build/shots/r2/mk-{n}2.png')
        s=g.locator('button:visible',has_text='Start');print([x[:40] for x in g.locator('button:visible').all_inner_texts()][-12:])
        if s.count(): s.last.click();g.wait_for_timeout(700);g.screenshot(path=f'_build/shots/r2/mk-{n}3.png');print([x[:30] for x in g.locator('button:visible').all_inner_texts()][-14:])
        print('overflow',g.evaluate("document.documentElement.scrollWidth-innerWidth"))
    print(E);b.close()
