"""Contact sheets of every slide. python -P courses/db321/_tools/shots.py <html> <out prefix> [w h] [light|dark] [first last]"""
import sys,os
from playwright.sync_api import sync_playwright
from PIL import Image
import io
f,o=sys.argv[1:3];w,h=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (1600,900);th=sys.argv[5] if len(sys.argv)>5 else 'light'
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':w,'height':h},reduced_motion='reduce',color_scheme=th);E=[]
    g.on('pageerror',lambda e:E.append(str(e)[:200]))
    g.goto('file:///'+os.path.abspath(f).replace('\\','/'));g.wait_for_function('window.__u1&&__u1.S.length')
    n=g.evaluate('__u1.S.length');a,z=(int(sys.argv[6]),int(sys.argv[7])) if len(sys.argv)>7 else (0,n)
    I=[];over=[]
    for k in range(a,min(z,n)):
        g.evaluate('k=>__u1.go(k)',k);g.wait_for_timeout(120)
        d=g.evaluate("""()=>{const e=document.documentElement,s=[...document.querySelectorAll('#slide *')].filter(x=>x.scrollWidth>x.clientWidth+2&&getComputedStyle(x).overflowX!=='visible').map(x=>x.className).slice(0,3);return [e.scrollWidth-innerWidth,e.scrollHeight-innerHeight,String(s)]}""")
        over.append((k,g.evaluate('k=>__u1.S[k].id',k),d));I.append(Image.open(io.BytesIO(g.screenshot(full_page=w<600))))
    b.close()
print('ERRORS',E);print([x for x in over if x[2][0]>0 or x[2][2] or (w>600 and x[2][1]>0)])
per=4 if w>600 else 6;c=2 if w>600 else 6
for s in range(0,len(I),per):
    J=I[s:s+per];H=max(i.height for i in J);sh=Image.new('RGB',(w*c,H*(-(-len(J)//c))),'white')
    for k,i in enumerate(J):sh.paste(i,(k%c*w,k//c*H))
    sc=min(1,2000/sh.width,(2000/sh.height));sh=sh.resize((int(sh.width*sc),int(sh.height*sc)),Image.LANCZOS);sh.save(f'{o}-{s//per+1}.png')
print(len(I),'slides')
