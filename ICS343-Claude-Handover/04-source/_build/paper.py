import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();E=[];g=b.new_page(viewport={'width':1536,'height':860},color_scheme='dark',reduced_motion='reduce');g.on('pageerror',lambda e:E.append(str(e)[:200]))
    g.goto('file:///'+os.path.abspath('_build/db321/all3.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
    g.evaluate("[...document.querySelectorAll('button,a')].find(x=>/Questions from every chapter/.test(x.textContent)).click()");g.wait_for_timeout(400);g.evaluate("document.querySelector('[data-omk]').click()");g.wait_for_timeout(400)
    g.locator('button:visible',has_text='Start the paper').click();g.wait_for_timeout(500)
    print('options',g.evaluate("document.querySelectorAll('.qp-mk-paper .qb-q,.qp-mk-q').length"))
    g.screenshot(path='_build/shots/r2/pp1.png')
    g.locator('button:visible',has_text='Submit').first.click();g.wait_for_timeout(500);g.screenshot(path='_build/shots/r2/pp2.png')
    c=g.locator('[role=dialog] button:visible,.qp-mk-dlg button:visible');print(c.all_inner_texts())
    [x.click() for x in [c.filter(has_text='Submit').first] if c.count()];g.wait_for_timeout(700);g.screenshot(path='_build/shots/r2/pp3.png');print(E);b.close()
from PIL import Image
W=Image.new('RGB',(3072,1720));[W.paste(Image.open(f'_build/shots/r2/pp{k+1}.png'),((k%2)*1536,(k//2)*860)) for k in range(3)];W.resize((1700,952)).save('_build/shots/r2/pp.png')
