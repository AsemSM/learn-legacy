import os,io
from playwright.sync_api import sync_playwright
from PIL import Image
u='file:///'+os.getcwd().replace('\\','/')+'/../08-publish/net343/index.html'
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1600,'height':900}); er=[]; pg.on('pageerror',lambda e:er.append(str(e)))
    pg.goto(u+'#practice'); pg.wait_for_timeout(800); ims=[]
    S=lambda: ims.append(Image.open(io.BytesIO(pg.screenshot())).convert('RGB').resize((745,419)))
    print(pg.evaluate("QBK.mocks().map(m=>[m.id,m.title,m.n])")); pg.evaluate("QBK.mock(QBK.mocks()[0].id)"); pg.wait_for_timeout(500); S()
    t=[x for x in pg.locator('button:visible').all_inner_texts()]; print([x for x in t if 'tart' in x])
    pg.locator('button:visible',has_text='Start').last.click(); pg.wait_for_timeout(700); S()
    pg.evaluate("location.hash='practice'"); pg.wait_for_timeout(300)
    sid=pg.evaluate("[...new Set(QBOOK.map(b=>b.id))].filter(x=>/vlsm-1|crc-2/.test(x))") if pg.evaluate("typeof QBOOK!=='undefined'") else []
    print(sid,er)
    for s in sid[:2]:
        pg.evaluate("h=>{location.hash=h}",'#q-B-'+s+'-1'); pg.wait_for_timeout(800); S()
    W=Image.new('RGB',(1496,424*(-(-len(ims)//2))),'#888')
    for i,m in enumerate(ims): W.paste(m,((i%2)*750,(i//2)*424))
    W.save('_build/mk.png'); b.close()
