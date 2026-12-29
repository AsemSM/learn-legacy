import sys,os,io
from playwright.sync_api import sync_playwright
from PIL import Image
L=[a.split(':') for a in sys.argv[2:]]
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1600,'height':900}); ims=[]; cur=None
    for ch,sid in L:
        if ch!=cur: pg.goto('file:///'+os.getcwd().replace('\\','/')+f'/_build/net343/only-{ch}.html'); pg.wait_for_timeout(500); pg.evaluate("localStorage.setItem('u1:reading','all')"); pg.reload(); pg.wait_for_timeout(700); cur=ch
        pg.evaluate("h=>{location.hash=h}",f'#{ch}-{sid}'); pg.wait_for_timeout(500)
        print(ch,sid,pg.evaluate("(()=>{const e=document.querySelector('.remember');return e?Math.round(e.getBoundingClientRect().bottom):null})()")); ims.append(Image.open(io.BytesIO(pg.screenshot())).convert('RGB').crop((290,60,1600,900)).resize((745,478)))
    S=Image.new('RGB',(1496,482*(-(-len(ims)//2))),'#888')
    for i,m in enumerate(ims): S.paste(m,((i%2)*750,(i//2)*482))
    S.save(sys.argv[1]); b.close()
