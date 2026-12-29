import sys
from playwright.sync_api import sync_playwright
D='C:/Users/Asems/OneDrive/Desktop/University/ICS343-Claude-Handover/ICS343-Claude-Handover/04-source/design/wide/'
SL=['ch4-change-the-data-size-watch-the-padding','ch4-who-gets-how-much-bandwidth','ch4-the-seven-fields','ch4-how-much-of-the-time-is-useful','ch4-finding-a-mac-address-from-an-ip','ch4-why-a-frame-cant-be-too-short','ch6-the-receptionist-who-knows-every-desk','ch3-from-alice-to-bob-link-by-link']
file=sys.argv[1]; tag=sys.argv[2]; sizes=[tuple(map(int,s.split('x'))) for s in sys.argv[3].split(',')]
only=sys.argv[4].split(',') if len(sys.argv)>4 else None
with sync_playwright() as p:
    b=p.chromium.launch()
    for W,H in sizes:
        pg=b.new_page(viewport={'width':W,'height':H})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
        pg.goto('file:///'+D+file+'#nodemo'); pg.evaluate('localStorage.clear()'); pg.reload()
        for n,s in enumerate(SL,1):
            if only and str(n) not in only: continue
            pg.goto('file:///'+D+file+'#'+s); pg.wait_for_timeout(700)
            sw=pg.evaluate('document.documentElement.scrollWidth'); sh=pg.evaluate('Math.round(document.getElementById("slide").getBoundingClientRect().bottom+scrollY)')
            ov=pg.evaluate("""()=>[].slice.call(document.querySelectorAll('#slide *')).filter(e=>{var r=e.getBoundingClientRect(),p=document.getElementById('slide').getBoundingClientRect();return r.width>0&&r.right>p.right+2&&!e.closest('.dg,.tbl,table,pre,.xs')}).slice(0,5).map(e=>e.tagName+'.'+e.className)""")
            pg.screenshot(path=f'{D}shots/{n}-{s.split("-",1)[0]}-{tag}-{W}.png',full_page=False)
            print(W,n,s,'scrollW',sw,'scrollH',sh,'over',ov,errs)
        pg.close()
    b.close()
