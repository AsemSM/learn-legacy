import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1500,'height':1000},reduced_motion='reduce');E=[];g.on('pageerror',lambda e:E.append(str(e)))
    g.goto('file:///'+os.path.abspath('_build/db321/index.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
    def go(i,c):
        g.evaluate("([i,c])=>__u1.go(__u1.S.findIndex(s=>(s.id===i||s.id.endsWith(':'+i)||s.id.endsWith('/'+i))&&(s.b||'').includes('id=\"'+c+'-')))",[i,c]);g.wait_for_timeout(400)
    go('depends','ch7');f=g.locator('#ch7-depends');f.get_by_text('PassengerNumber',exact=False).filter(has_text='PassengerName').last.click() if False else f.locator('button').nth(3).click();g.wait_for_timeout(300)
    print(f.inner_text()[-160:].replace('\n',' '));f.get_by_text('Add a second Mary Hutcher').click();g.wait_for_timeout(500);print('AFTER',f.inner_text()[-160:].replace('\n',' '))
    go('many-one','ch6');f=g.locator('#ch6-manyone');a=f.inner_html();print('R before', f.inner_text().count('R'))
    m=f.locator('[role=button],button,[tabindex="0"]');print(m.count(),[ (m.nth(i).get_attribute('aria-label') or m.nth(i).text_content())[:70] for i in range(min(8,m.count()))])
    m.nth(1).focus();g.keyboard.press('Enter');g.wait_for_timeout(400);print('changed',f.inner_html()!=a,'R after',f.inner_text().count('R'));print(E);b.close()
