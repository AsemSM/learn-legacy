import os as _os
_B='/'+_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))).replace('\\','/')+'/_build'
_os.makedirs(_B[1:]+'/shots',exist_ok=True)
import sys
from playwright.sync_api import sync_playwright
path='file://'+_B+'/ics343-ch4-lans.html'
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for W,H in ((390,844),(1180,820)):
        pg=b.new_page(viewport={'width':W,'height':H})
        pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
        pg.on('pageerror',lambda e:errs.append(f'{W}: {e}'))
        pg.goto(path); pg.evaluate('localStorage.clear()'); pg.reload()
        n=int(pg.inner_text('#pnum').split('/')[1])
        for k in range(n):
            # interact
            for sel in ['[data-a=step]','.choice button','[data-a=chk]','.opt','[data-l=c]','[data-l=d]','[data-p]','[data-pa]','[data-flip]','[data-cut]','[data-m=half]','[data-fv]','.mw-bits button','.dm-ch button','[data-pe]']:
                el=pg.query_selector('#slide '+sel)
                if el and el.is_enabled():
                    try: el.click(timeout=800)
                    except Exception as e: pass
            sw=pg.evaluate('document.documentElement.scrollWidth')
            if sw>W: errs.append(f'{W}: overflow on slide {k+1}: {sw}')
            if k==n-1: break
            nx=pg.query_selector('#cont') or pg.query_selector('#next')
            pg.click('#next')
        # tutor open
        pg.click('#tutorBtn'); pg.wait_for_timeout(300)
        note=pg.inner_text('#tNote')
        if W==1180: pg.screenshot(path=_B[1:]+'/shots/finish.png')
        print(W,n,'tutor note:',note[:80])
        # centerpiece screenshot
        pg.click('#tClose')
        pg.evaluate("localStorage.clear()")
    pg=b.new_page(viewport={'width':1180,'height':900})
    pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
    pg.goto(path)
    idx=pg.evaluate("(()=>{return null})()")
    # navigate to collision slide by searching sidebar
    pg.fill('#find','collision'); pg.wait_for_timeout(200)
    pg.click('text=Can A hear the collision?')
    pg.click('[data-p="5600,64,1e7"]'); pg.wait_for_timeout(100)
    pg.screenshot(path=_B[1:]+'/shots/centerpiece.png',full_page=True)
    pg.fill('#find','signal'); pg.wait_for_timeout(200)
    pg.click('text=Type bits, see the signal')
    pg.screenshot(path=_B[1:]+'/shots/manchester.png',full_page=True)
    b.close()
print('ERRORS',errs)
