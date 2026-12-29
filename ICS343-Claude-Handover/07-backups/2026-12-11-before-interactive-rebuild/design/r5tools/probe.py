import sys
from playwright.sync_api import sync_playwright
f={'ch4':'/home/claude/ch4/ics343-ch4-lans.html','ch6':'/home/claude/ch6/ics343-ch6-devices-vlans.html'}[sys.argv[1]]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1180,'height':820})
    pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
    pg.goto('file://'+f);pg.evaluate('localStorage.clear()');pg.reload()
    n=int(pg.inner_text('#pnum').split('/')[1])
    for k in range(n):
        r=pg.evaluate("""(()=>{const s=document.querySelector('#slide');return [s.querySelector('h1')?.innerText.slice(0,50),!!s.querySelector('mark,.remember'),!!s.querySelector('.opt'),!!s.querySelector('[data-a=step]'),!!s.querySelector('.dg')]})()""")
        print(k+1,r)
        if k<n-1: pg.click('#next')
    b.close()
