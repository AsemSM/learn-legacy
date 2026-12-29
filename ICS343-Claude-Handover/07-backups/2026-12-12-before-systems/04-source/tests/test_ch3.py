import os as _os
_B='/'+_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))).replace('\\','/')+'/_build'
_os.makedirs(_B[1:]+'/shots',exist_ok=True)
import sys
from playwright.sync_api import sync_playwright
path='file://'+(sys.argv[1] if len(sys.argv)>1 else _B+'/ics343-ch3-datalink.html')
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
            for sel in ['[data-a=step]','[data-q]','[data-go]','.choice button','[data-a=chk]','.opt','[data-n]','[data-l]','[data-k]','[data-new]','[data-x]','[data-m=sw]']:
                el=pg.query_selector('#slide '+sel)
                if el:
                    try: el.click(timeout=600)
                    except Exception: pass
            sw=pg.evaluate('document.documentElement.scrollWidth')
            if sw>W: errs.append(f'{W}: overflow slide {k+1}: {sw}')
            if k==n-1: break
            pg.click('#next')
        print(W,n)
    b.close()
print('ERRORS',errs)
