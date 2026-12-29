import os,io
from playwright.sync_api import sync_playwright
from PIL import Image
u='file:///'+os.getcwd().replace('\\','/')+'/../08-publish/net343/index.html'
V=[('#home',0),('#practice',0),('#practice-ch7',0),('#ch8-dijkstra',1),('#q-Q7-31',1)]
with sync_playwright() as p:
    b=p.chromium.launch(); ims=[]
    for look in ('classic','dark'):
        pg=b.new_page(viewport={'width':1600,'height':900},color_scheme='dark' if look=='dark' else 'light')
        pg.goto(u); pg.wait_for_timeout(700)
        if look=='dark':
            opts=pg.evaluate("[...document.querySelectorAll('select option')].map(o=>[o.value,o.textContent])"); print(opts)
            v=[o[0] for o in opts if 'ark glass' in o[1]]
            if v: pg.locator('select:has(option[value="%s"])'%v[0]).first.select_option(v[0]); pg.wait_for_timeout(500)
        for h,_ in V:
            pg.evaluate("h=>{location.hash=h}",h); pg.wait_for_timeout(700); ims.append(Image.open(io.BytesIO(pg.screenshot())).convert('RGB').resize((740,416)))
    S=Image.new('RGB',(1490,5*420),'#888')
    for i,m in enumerate(ims): S.paste(m,((i//5)*746,(i%5)*420))
    S.save('_build/views.png'); b.close()
