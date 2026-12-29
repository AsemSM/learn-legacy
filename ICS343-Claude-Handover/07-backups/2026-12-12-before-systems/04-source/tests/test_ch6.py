import os as _os
_B='/'+_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))).replace('\\','/')+'/_build'
_os.makedirs(_B[1:]+'/shots',exist_ok=True)
import sys
from playwright.sync_api import sync_playwright
path='file://'+_B+'/ics343-ch6-devices-vlans.html'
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
            for sel in ['[data-a=step]','[data-q]','[data-go]','.choice button','[data-a=chk]','.opt','[data-n]','[data-l]','[data-k]','[data-new]','[data-x]','[data-m=sw]','[data-tap]','[data-p]','[data-set=one]','[data-dst=net]','[data-rule=mac]','[data-ev=move]','[data-yv="1"]','[data-w=post]']:
                el=pg.query_selector('#slide '+sel)
                if el:
                    try: el.click(timeout=600)
                    except Exception: pass
            sw=pg.evaluate('document.documentElement.scrollWidth')
            if sw>W: errs.append(f'{W}: overflow slide {k+1}: {sw}')
            if k==n-1: break
            pg.click('#next')
        print(W,n)
    pg=b.new_page(viewport={'width':1180,'height':1000})
    pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
    pg.goto(path)
    for t,name in (('Watch the table fill','bethe'),('Move the root, cut a cable','stp'),('A VLAN = a broadcast domain','vlan')):
        pg.fill('#find',t.split()[-1]); pg.wait_for_timeout(150); pg.click('.side >> text='+t)
        if name=='bethe':
            pg.click('#slide [data-q="A>B"]'); pg.click('#slide [data-q="B>A"]')
            assert 'Forward (port 1)' in pg.inner_text('#slide [data-log]')
        if name=='stp':
            pg.click('#slide [data-l="S1-S3"]',force=True); pg.wait_for_timeout(100)
            assert 'was blocking' in pg.inner_text('#slide [data-m]')
        if name=='vlan': pg.click('#slide [data-k="3"]')
        pg.wait_for_timeout(200); pg.screenshot(path=_B[1:]+f'/shots/{name}.png',full_page=True)
    b.close()
print('ERRORS',errs)
