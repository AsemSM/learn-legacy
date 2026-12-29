import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch()
    for name,w,h in [('d',1300,860),('m',390,844)]:
        g=b.new_page(viewport={'width':w,'height':h},reduced_motion='reduce');er=[];g.on('pageerror',lambda e:er.append(str(e)))
        g.goto('file:///'+os.path.abspath('_build/db321/index.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
        g.evaluate("QBK.openItem('X8A-48')");g.wait_for_timeout(300);g.click('[data-oup]');g.wait_for_timeout(300)
        if g.locator('[data-och=all]').count():g.locator('[data-och=all]').first.click();g.wait_for_timeout(300)
        g.screenshot(path=f'_build/shots/p_{name}0.png')
        print(name,g.evaluate("()=>[...document.querySelectorAll('[data-pf]')].map(x=>x.textContent).join(' | ')"))
        g.click('[data-pf=pick]');g.wait_for_timeout(300)
        print('rows',g.locator('.pg-q').count(),'tags',g.locator('.pg-q .pick').count(),'overflow',g.evaluate("document.documentElement.scrollWidth-innerWidth"));g.screenshot(path=f'_build/shots/p_{name}1.png')
        g.click('.pg-pick .pg-go');g.wait_for_timeout(400);print(g.locator('.qp-pos').inner_text());seq=[]
        g.screenshot(path=f'_build/shots/p_{name}2.png')
        bad=0
        for k in range(111):
            g.locator('[data-onext]').first.click();g.wait_for_timeout(15)
            if not g.locator('.qb-pick').count():bad+=1
        print('end',g.locator('.qp-pos').inner_text(),'untagged',bad,'last button',g.locator('[data-onext]').first.inner_text())
        g.locator('[data-oup]').click();g.wait_for_timeout(300);print('back, filter on:',g.locator('[data-pf=pick]').get_attribute('aria-pressed'),'errors',er)
        g.locator('[data-och=ch9a]').first.click();g.wait_for_timeout(300);g.click('[data-pf=pick]');g.wait_for_timeout(200);print('ch9a rows',g.locator('.pg-q').count())
        g.close()
    b.close()
