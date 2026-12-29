"""contact sheet: python -P _build/sheet.py <html> <out.png> <start> <end> [w h cols]  (slide numbers 0-based)"""
import sys,os,io
from playwright.sync_api import sync_playwright
from PIL import Image
f,o,a,z=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); w=int(sys.argv[5]) if len(sys.argv)>5 else 1600; h=int(sys.argv[6]) if len(sys.argv)>6 else 900; cols=int(sys.argv[7]) if len(sys.argv)>7 else 2
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':w,'height':h}); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    pg.goto('file:///'+os.path.abspath(f).replace('\\','/')); pg.wait_for_timeout(700); ims=[]
    for k in range(a,z):
        pg.evaluate(f"window.__u1.go({k})"); pg.wait_for_timeout(450); ims.append(Image.open(io.BytesIO(pg.screenshot())).convert('RGB'))
    tw=1500//cols if w>700 else 300; th=int(h*tw/w); rows=-(-len(ims)//cols); S=Image.new('RGB',(tw*cols+6*cols,(th+6)*rows),'#888')
    for i,m in enumerate(ims): S.paste(m.resize((tw,th),Image.LANCZOS),((tw+6)*(i%cols),(th+6)*(i//cols)))
    S.save(o); print(er,len(ims)); b.close()
