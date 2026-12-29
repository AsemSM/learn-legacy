import os,io,sys
from playwright.sync_api import sync_playwright
from PIL import Image
c,mode=sys.argv[1:3];m=mode=='m';w,h=(390,844) if m else (1500,900)
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':w,'height':h},reduced_motion='reduce');E=[];I=[];bad=[]
    g.on('pageerror',lambda e:E.append(str(e)[:150]))
    g.goto('file:///'+os.path.abspath('_build/db321/index.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
    ks=g.evaluate("c=>__u1.S.map((s,i)=>[i,s.id,(s.b||'').includes('id=\"'+c+'-')]).filter(x=>x[2])",c)
    for k,i,_ in ks:
        g.evaluate('k=>__u1.go(k)',k);g.wait_for_timeout(180);o=g.evaluate('document.documentElement.scrollWidth-innerWidth')
        if o>0:bad.append((i,o))
        I.append(Image.open(io.BytesIO(g.screenshot(full_page=True))).convert('RGB'))
    print(c,mode,len(I),'slides, sideways scroll',bad,'errors',E,'tallest',max(i.height for i in I));b.close()
n=10 if m else 5;s=.42 if m else .4
J=[i.resize((int(i.width*s),int(i.height*s)),Image.LANCZOS) for i in I];R=[J[x:x+n] for x in range(0,len(J),n)];hs=[max(i.height for i in r) for r in R]
O=Image.new('RGB',(J[0].width*n,sum(hs)));y=0
for r,hh in zip(R,hs):
    for k,i in enumerate(r):O.paste(i,(k*J[0].width,y))
    y+=hh
O.save(f'_build/shots/f_{c}{mode}.png')
