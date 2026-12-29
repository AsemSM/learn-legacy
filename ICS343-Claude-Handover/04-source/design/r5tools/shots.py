# usage: shots.py outdir prefix
import sys
from playwright.sync_api import sync_playwright
out,pre=sys.argv[1],sys.argv[2]
F={'ch4':'/home/claude/ch4/ics343-ch4-lans.html','ch6':'/home/claude/ch6/ics343-ch6-devices-vlans.html'}
def go(pg,lk,n,rail='0'):
    pg.evaluate(f"localStorage.clear();localStorage.setItem('{lk}:pos','{n-1}');localStorage.setItem('{lk}:rail','{rail}')")
    pg.reload();pg.wait_for_timeout(350)
    pg.evaluate("document.querySelectorAll('.toast,.try-cue').forEach(t=>t.remove())")
with sync_playwright() as p:
    b=p.chromium.launch()
    for scheme in ('dark','light'):
      for W,H in ((390,844),(1180,820)):
        if scheme=='light' and W==390: continue
        c=b.new_context(viewport={'width':W,'height':H},color_scheme=scheme,has_touch=W<1000,is_mobile=W<500,device_scale_factor=1)
        pg=c.new_page()
        pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.goto('file://'+F['ch4']);pg.wait_for_timeout(300)
        lk=pg.evaluate("(()=>{var m=document.documentElement.outerHTML.match(/key:'([^']+)'/);return m[1]})()")
        tag=f'{pre}-{scheme}-{W}'
        if scheme=='dark':
            go(pg,lk,1);pg.screenshot(path=f'{out}/{tag}-hero.png')
        go(pg,lk,4);pg.screenshot(path=f'{out}/{tag}-concept.png')
        if scheme=='dark':
            # scroll so text sits under top bar, to judge glass
            pg.mouse.wheel(0,260);pg.wait_for_timeout(250);pg.screenshot(path=f'{out}/{tag}-concept-scrolled.png')
        go(pg,lk,5)
        opts=pg.query_selector_all('#slide .opt'); opts[1].click(); pg.wait_for_timeout(250)
        pg.screenshot(path=f'{out}/{tag}-qcheck.png')
        if scheme=='dark':
            go(pg,lk,11)
            for i in range(2): pg.click('#slide [data-a=step]');pg.wait_for_timeout(120)
            el=pg.query_selector('#slide .sp-ctl'); el.scroll_into_view_if_needed(); pg.evaluate("scrollBy(0,-90)"); pg.wait_for_timeout(200)
            pg.screenshot(path=f'{out}/{tag}-step.png')
            if W>1000:
                go(pg,lk,6,'1');pg.screenshot(path=f'{out}/{tag}-rail-collapsed.png')
                go(pg,lk,6,'0');pg.screenshot(path=f'{out}/{tag}-rail-expanded.png')
            else:
                go(pg,lk,6)
            pg.click('#tutorBtn');pg.wait_for_timeout(400);pg.screenshot(path=f'{out}/{tag}-tutor.png')
            # finish
            go(pg,lk,49);pg.screenshot(path=f'{out}/{tag}-finish.png')
        if errs:print('ERR',errs)
        c.close()
    b.close()
