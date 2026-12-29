"""Baseline (current Classic grey values, ?look=baseline) next to proposed (Direction A), same markup and content.
usage: python compare.py   output: ../shots/compare/<page>-<size>-<theme>.png (left baseline, right proposed)"""
import os, glob
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT=os.path.join(D,'shots','compare'); os.makedirs(OUT,exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch()
    for f in sorted(glob.glob(os.path.join(D,'0*.html'))):
        n=os.path.basename(f)[:-5]
        for W,H,th in [(1600,900,'light'),(1600,900,'dark'),(390,844,'light')]:
            ims=[]
            for look in ('baseline',None):
                pg=b.new_page(viewport={'width':W,'height':H})
                if look is None: pg.route('http*://**',lambda r:r.abort())
                pg.goto('file:///'+f.replace('\\','/')+'?theme='+th+('&look='+look if look else '')); pg.wait_for_timeout(1500 if look else 300)
                path=os.path.join(OUT,'_tmp.png'); pg.screenshot(path=path); ims.append(Image.open(path).copy()); pg.close()
            c=Image.new('RGB',(W*2+24,H+36),'#888'); d=ImageDraw.Draw(c)
            for i,(im,lab) in enumerate(zip(ims,['Baseline: Classic grey today','Proposed: Direction A'])):
                c.paste(im,(i*(W+24),36)); d.text((i*(W+24)+8,10),lab,fill='white')
            if W>1000: c=c.resize((c.width//2,c.height//2))
            c.save(os.path.join(OUT,f'{n}-{W}-{th}.png'))
    os.remove(os.path.join(OUT,'_tmp.png'))
    b.close()
