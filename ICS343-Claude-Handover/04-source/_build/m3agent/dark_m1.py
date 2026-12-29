import os
from playwright.sync_api import sync_playwright
B=os.path.dirname(os.path.abspath(__file__));DECK='file:///'+os.path.join(B,'ch3-m1.html').replace('\\','/')
SH=os.path.join(os.path.dirname(B),'shots')
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844},color_scheme='dark')
    pg.goto(DECK);pg.evaluate('localStorage.clear()');pg.reload()
    n=int(pg.inner_text('#pnum').split('/')[1])
    for k in range(n):
        for h in ('m1_escq','m1_links','m1_cases'):
            if pg.query_selector('#'+h):
                if h=='m1_escq': pg.click('#m1_escq [data-ru=flag]')
                pg.evaluate("(id)=>document.getElementById(id).scrollIntoView({block:'start'})",h);pg.wait_for_timeout(150)
                pg.screenshot(path=os.path.join(SH,f'ch3-m1-{h}-dark-390.png'))
        if k<n-1: pg.click('#next')
    b.close()
