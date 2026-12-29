import os,io,sys
from playwright.sync_api import sync_playwright
from PIL import Image
L=[('ch6','part-key'),('ch6','weak-idea'),('ch6','many-many'),('ch6','plural'),('ch8a','row-storage'),('ch8a','binary'),('ch8b','fan-out'),('ch8b','grow'),('ch8b','grow'),('ch8b','show-index'),('ch9a','two-phase'),('ch9b','start'),('ch9b','redo')]
m=sys.argv[1]=='m';w,h=(390,844) if m else (1500,900)
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':w,'height':h},reduced_motion='reduce',device_scale_factor=1);E=[]
    g.on('pageerror',lambda e:E.append(str(e)[:150]))
    g.goto('file:///'+os.path.abspath('_build/db321/index.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
    ids=g.evaluate("""__u1.S.map(s=>[s.id,((s.b||'').match(/id="(ch[0-9ab]+)-/)||['',''])[1]])""");I=[]
    for c,i in L:
        k=ids.index([i,c]);g.evaluate('k=>__u1.go(k)',k);g.wait_for_timeout(300)
        print(c,i,g.evaluate("()=>[document.documentElement.scrollWidth-innerWidth,document.documentElement.scrollHeight]"));I.append(Image.open(io.BytesIO(g.screenshot(full_page=True))))
    print('errors',E);b.close()
per=7 if m else 6
for s in range(0,len(I),per):
    J=I[s:s+per];c=per if m else 3;s2=.62 if m else .5
    J=[i.crop((0,0,i.width,min(i.height,2600 if m else 1300))) for i in J];J=[i.resize((int(i.width*s2),int(i.height*s2)),Image.LANCZOS) for i in J]
    W=J[0].width;R=[J[x:x+c] for x in range(0,len(J),c)];hs=[max(i.height for i in r) for r in R];O=Image.new('RGB',(W*c,sum(hs)));y=0
    for r,hh in zip(R,hs):
        for k,i in enumerate(r):O.paste(i,(k*W,y))
        y+=hh
    O.save(f'_build/shots/mg/{"m" if m else "d"}{s//per+1}.png')
