import sys,os,io
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    g=p.chromium.launch().new_page(viewport={'width':1100,'height':1700},color_scheme='dark');g.route('**/fonts.g*/**',lambda r:r.abort())
    g.goto('file:///'+os.path.abspath(sys.argv[1]).replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.QBK&&__qbItems.length');I=[]
    for i in ['F241-B13','Fx-B28','Fx-B49','Fx-B70','Fx-B21']:
        g.evaluate("i=>QBK.openItem(__qbItems.map(q=>q.id).find(k=>k.endsWith(i)))",i);g.wait_for_timeout(350);c=g.locator('.qp-qcard').first
        if i=='Fx-B21':
            
            for _ in range(8):
                B=[b for b in c.locator('button:visible').all() if any(w in b.inner_text().lower() for w in('step','solution','show'))];print([b.inner_text() for b in c.locator('button:visible').all()])
                if not B:break
                B[0].click();g.wait_for_timeout(150)
        I.append(Image.open(io.BytesIO(c.screenshot())).convert('RGB'))
    R=Image.new('RGB',(sum(i.width for i in I),max(i.height for i in I)));x=0
    for i in I:R.paste(i,(x,0));x+=i.width
    R.crop((0,0,I[0].width*3,R.height)).save(sys.argv[2]+'1.png');R.crop((I[0].width*3,0,R.width,R.height)).save(sys.argv[2]+'2.png');print(R.size)
