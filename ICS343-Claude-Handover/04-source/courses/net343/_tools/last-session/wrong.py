import sys,os,io
from playwright.sync_api import sync_playwright
from PIL import Image
f,out=sys.argv[1:3];err=[]
with sync_playwright() as p:
    g=p.chromium.launch().new_page(viewport={'width':1250,'height':1100},color_scheme='dark');g.route('**/fonts.g*/**',lambda r:r.abort());g.on('pageerror',lambda e:err.append(str(e)))
    g.goto('file:///'+os.path.abspath(f).replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.QBK&&__qbItems.length')
    ids=g.evaluate("__qbItems.filter(q=>q.exam&&(!q.kind||q.kind=='mcq')&&q.miss).map(q=>q.id)");print(len(ids))
    I=[];bad=[]
    for n,i in enumerate(ids[int(sys.argv[3])::int(sys.argv[4])]):
        w=g.evaluate("i=>{const q=__qbItems.find(q=>q.id==i);return +Object.keys(q.miss)[0]}",i)
        g.evaluate("i=>QBK.openItem(i)",i);g.wait_for_timeout(60)
        c=g.locator('.qp-qcard').first;c.locator('.opt').nth(w).click() if c.locator('.opt').count() else None
        b=c.locator('button',has_text='Check');
        if b.count():b.first.click()
        g.wait_for_timeout(60);t=c.inner_text()
        if n==0:print(t[:900])
        if not c.locator('.qb-miss').count() or not c.locator('.idea').count():bad.append(i)
        if i in ['ch13:F231-A9','F231-A9','F231-A34','Fx-B7']:g.wait_for_timeout(300);I.append(Image.open(io.BytesIO(c.screenshot())).convert('RGB'))
    print('bad',len(bad),bad[:5],'err',err)
    if I:
        R=Image.new('RGB',(sum(i.width for i in I),max(i.height for i in I)));x=0
        for i in I:R.paste(i,(x,0));x+=i.width
        R.thumbnail((2000,1500));R.save(out)
