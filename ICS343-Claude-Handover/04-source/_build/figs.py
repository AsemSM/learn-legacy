import os,sys
from playwright.sync_api import sync_playwright
from PIL import Image
pal,th,out,w=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]);ids=sys.argv[5].split(',')
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':w,'height':1000},color_scheme=th,reduced_motion='reduce',device_scale_factor=1)
    g.goto('file:///'+os.path.abspath('_build/db321/'+(sys.argv[6] if len(sys.argv)>6 else 'all3')+'.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
    g.evaluate("([p,t])=>{document.documentElement.dataset.pal=p;document.documentElement.dataset.theme=t}",[pal,th]);I=[]
    ALL=g.evaluate("__u1.S.map(s=>s.id)");CH=g.evaluate("__u1.S.map(s=>s.id+'|'+JSON.stringify(s).slice(0,0))")
    for i in ids:
        k,n=(i.split(':')+['0'])[:2];ix=[j for j,x in enumerate(ALL) if x==k][int(n)]
        g.evaluate("i=>__u1.go(i)",ix);g.wait_for_timeout(350);q=g.locator('#slide .panel').first;q.screenshot(path='_build/shots/r2/_f'+out+'.png');I.append(Image.open('_build/shots/r2/_f'+out+'.png').convert('RGB').copy())
    b.close()
cols=4;cw=max(x.width for x in I);rows=[I[r:r+cols] for r in range(0,len(I),cols)];H=sum(max(x.height for x in r)+16 for r in rows)
W=Image.new('RGB',(cols*(cw+16),H),(90,90,90));y=0
for r in rows:
    for c,x in enumerate(r): W.paste(x,(c*(cw+16),y))
    y+=max(x.height for x in r)+16
s=min(1,2000/W.width,2600/W.height);W.resize((int(W.width*s),int(W.height*s))).save(f'_build/shots/r2/{out}.png')
