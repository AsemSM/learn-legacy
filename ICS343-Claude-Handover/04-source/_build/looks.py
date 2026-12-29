import os,io
from playwright.sync_api import sync_playwright
from PIL import Image
V=['#ch7-start','#ch3c-stations','#ch3b-parity-bit','#ch8-split-horizon','#ch13-rsa-keys','#ch2-shannon']
with sync_playwright() as p:
    b=p.chromium.launch(); ims=[]
    for look,sch in (('aglass','dark'),('work','light')):
        pg=b.new_page(viewport={'width':1600,'height':900},color_scheme=sch); pg.goto('file:///'+os.getcwd().replace('\\','/')+'/_build/lead.html'); pg.wait_for_timeout(900)
        pg.locator('select:visible:has(option[value="%s"])'%look).first.select_option(look); pg.wait_for_timeout(400)
        for h in V: pg.evaluate("h=>{location.hash=h}",h); pg.wait_for_timeout(700); ims.append(Image.open(io.BytesIO(pg.screenshot())).convert('RGB').resize((745,419)))
    S=Image.new('RGB',(1496,424*6),'#888')
    for i,m in enumerate(ims): S.paste(m,((i//6)*750,(i%6)*424))
    S.save('_build/looks.png'); b.close()
