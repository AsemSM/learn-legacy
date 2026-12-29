import os,io,sys
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch()
    for m in (0,1):
        w,h=(390,844) if m else (1500,900);g=b.new_page(viewport={'width':w,'height':h},reduced_motion='reduce');E=[];I=[];bad=[]
        g.on('pageerror',lambda e:E.append(str(e)[:150]))
        g.goto('file:///'+os.path.abspath(sys.argv[1]).replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
        ks=g.evaluate("()=>{const S=__u1.S,a=S.findIndex(s=>/Revision/.test(s.t||''));return S.map((s,i)=>i).filter(i=>i>=a&&!S[i].finish)}")
        for k in ks:
            g.evaluate('k=>__u1.go(k)',k);g.wait_for_timeout(150)
            if g.evaluate('document.documentElement.scrollWidth-innerWidth')>0:bad.append(k)
            if k==ks[4]:
                g.locator('.d-hide').first.click();c=g.locator('.d-cov td:nth-child(2)').first;x=c.evaluate('e=>getComputedStyle(e).color');c.click();print('hidden',x,'after tap',c.evaluate('e=>getComputedStyle(e).color'),g.locator('.d-hide').first.inner_text())
            I.append(Image.open(io.BytesIO(g.screenshot(full_page=True))).convert('RGB'))
        print('phone' if m else 'desktop',len(ks),'sideways',bad,'errors',E)
        n=7 if m else 4;s=.5 if m else .45;J=[i.resize((int(i.width*s),int(i.height*s))) for i in I];R=[J[x:x+n] for x in range(0,len(J),n)]
        O=Image.new('RGB',(J[0].width*n,sum(max(i.height for i in r) for r in R)));y=0
        for r in R:
            for q,i in enumerate(r):O.paste(i,(q*J[0].width,y))
            y+=max(i.height for i in r)
        O.save(f'_build/shots/rev{m}.png')
    b.close()
