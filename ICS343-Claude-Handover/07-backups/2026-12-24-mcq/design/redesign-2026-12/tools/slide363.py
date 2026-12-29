"""One SWE 363 slide before/after: python slide363.py <tag>  -> ../shots/phase2/363-<slide>-<theme>-<tag>.png"""
import os,sys
from playwright.sync_api import sync_playwright
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));OUT=os.path.join(D,'shots','phase2');os.makedirs(OUT,exist_ok=True)
U='file:///'+os.path.abspath(os.path.join(D,'..','..','_build','swe363','index.html')).replace('\\','/')
tag=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch()
    for th in ('light','dark'):
        for W,H in ((1600,900),(390,844)):
            pg=b.new_page(viewport={'width':W,'height':H},color_scheme=th);pg.route('http*://**',lambda r:r.abort())
            pg.goto(U+'#ch6-order-rule');pg.wait_for_timeout(1200)
            pg.screenshot(path=os.path.join(OUT,f'363-order-rule-{W}-{th}-{tag}.png'));pg.close()
    b.close()
