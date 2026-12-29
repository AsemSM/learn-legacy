import os,io
from playwright.sync_api import sync_playwright
from PIL import Image
K=[3,9,17,21,27,36]
with sync_playwright() as p:
    b=p.chromium.launch()
    for n,w,h in(('L',1600,900),('P',390,844)):
        g=b.new_page(viewport={'width':w,'height':h},reduced_motion='reduce');g.on('pageerror',lambda e:print('ERR',e));I=[]
        g.goto('file:///'+os.path.abspath('_build/db321/c6.html').replace('\\','/'));g.wait_for_function('window.__u1&&__u1.S.length')
        for k in K:
            g.evaluate('k=>__u1.go(k)',k);g.wait_for_timeout(250);print(n,k,g.evaluate("(()=>{const q=document.querySelector('.qc-fig');return [q.offsetHeight,document.documentElement.scrollWidth-innerWidth]})()"));I.append(Image.open(io.BytesIO(g.screenshot())))
        c=2 if w>600 else 6;s=Image.new('RGB',(w*c,h*(-(-len(I)//c))),'white')
        for i,m in enumerate(I):s.paste(m,(i%c*w,i//c*h))
        r=2000/s.width;s.resize((2000,int(s.height*r)),Image.LANCZOS).save(f'_build/shots/lead/qc{n}.png')
    b.close()
