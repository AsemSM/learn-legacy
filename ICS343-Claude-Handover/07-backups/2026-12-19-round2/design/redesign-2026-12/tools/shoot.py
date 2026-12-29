"""Screenshots of the mockups at 1600x900, 1180x800, 390x844 (light; dark at 1600 and 390), offline (all web requests blocked).
usage: python shoot.py [file-prefix ...]   output: ../shots/after/"""
import os, sys, glob
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT=os.path.join(D,'shots','after'); os.makedirs(OUT,exist_ok=True)
pre=sys.argv[1:]
files=[f for f in sorted(glob.glob(os.path.join(D,'0*.html'))) if not pre or any(os.path.basename(f).startswith(p) for p in pre)]
with sync_playwright() as p:
    b=p.chromium.launch()
    for f in files:
        n=os.path.basename(f)[:-5]
        for W,H,th in [(1600,900,'light'),(1600,900,'dark'),(1180,800,'light'),(390,844,'light'),(390,844,'dark')]:
            pg=b.new_page(viewport={'width':W,'height':H}); pg.route('http*://**',lambda r:r.abort())
            pg.goto('file:///'+f.replace('\\','/')+'?theme='+th); pg.wait_for_timeout(300)
            pg.screenshot(path=os.path.join(OUT,f'{n}-{W}-{th}.png'))
            if W==390: pg.screenshot(path=os.path.join(OUT,f'{n}-{W}-{th}-full.png'),full_page=True)
            over=pg.evaluate("document.documentElement.scrollWidth>innerWidth+1")
            if over: print('horizontal overflow',n,W)
            pg.close()
    b.close()
