import os,io
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1600,'height':900}); pg.goto('file:///'+os.getcwd().replace('\\','/')+'/_build/lead.html#practice'); pg.wait_for_timeout(900); print(pg.evaluate("document.body.scrollHeight")); ims=[]
    print(pg.evaluate("[...document.querySelectorAll('h3')].map(h=>h.textContent+' @'+Math.round(h.getBoundingClientRect().top))"))
    h=pg.locator('h3',has_text='Drills').first
    if h.count(): h.evaluate("e=>e.scrollIntoView({block:'start'})"); pg.mouse.wheel(0,-90); pg.wait_for_timeout(400); ims.append(Image.open(io.BytesIO(pg.screenshot())).convert('RGB'))
    pg.evaluate("(()=>{const c=document.querySelector('[data-obk=ch8-drill]');c.click()})()"); pg.wait_for_timeout(900); ims.append(Image.open(io.BytesIO(pg.screenshot())).convert('RGB'))
    S=Image.new('RGB',(1496,424),'#888'); [S.paste(m.resize((745,419)),(i*750,0)) for i,m in enumerate(ims)]; S.save('_build/dr.png'); b.close()
