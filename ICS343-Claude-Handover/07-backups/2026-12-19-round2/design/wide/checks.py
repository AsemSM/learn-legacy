from playwright.sync_api import sync_playwright
D='C:/Users/Asems/OneDrive/Desktop/University/ICS343-Claude-Handover/ICS343-Claude-Handover/04-source/design/wide/'
U='file:///'+D+'demo.html'
with sync_playwright() as p:
    b=p.chromium.launch()
    pg=b.new_page(viewport={'width':1440,'height':900}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(U+'#nodemo'); pg.evaluate('localStorage.clear()'); pg.close()
    pg=b.new_page(viewport={'width':1440,'height':900}); pg.on('pageerror',lambda e:errs.append(str(e))); pg.goto(U); pg.wait_for_timeout(600)
    print('index open on load:', pg.is_visible('#wdIndex'))
    pg.screenshot(path=D+'shots/0-index-1440.png')
    pg.click('#wdIndex a[href="#ch4-the-seven-fields"]'); pg.wait_for_timeout(600)
    print('after link:', pg.url.split('#')[1], 'index hidden', not pg.is_visible('#wdIndex'), pg.evaluate("document.getElementById('slide').className"))
    # toggle off -> original order
    pg.click('#wdTog'); pg.wait_for_timeout(300)
    print('off:', pg.evaluate("[document.getElementById('slide').className,[].map.call(document.getElementById('slide').children,c=>c.className).join('|')]"))
    pg.screenshot(path=D+'shots/toggle-off-1440.png')
    pg.click('#wdTog'); pg.wait_for_timeout(300)
    print('on again:', pg.evaluate("document.getElementById('slide').className"))
    # interact with padding model
    pg.goto(U+'#ch4-change-the-data-size-watch-the-padding'); pg.wait_for_timeout(600)
    btns=pg.query_selector_all('#slide .wd-b .panel button')
    print('padding buttons',len(btns)); 
    if len(btns)>3: btns[3].click(); pg.wait_for_timeout(200)
    print('padding text after click:', pg.inner_text('#slide .wd-b .panel')[-160:].replace('\n',' '))
    # stepper in stacked mode
    pg.goto(U+'#ch4-finding-a-mac-address-from-an-ip'); pg.wait_for_timeout(600)
    for k in range(2): pg.click('#slide [data-a=step]'); pg.wait_for_timeout(300)
    print('stepper', pg.evaluate("document.getElementById('slide').className"), pg.evaluate("document.documentElement.scrollWidth"))
    pg.screenshot(path=D+'shots/5-ch4-after-1440-step3.png')
    # tutor open: should fall back
    pg.click('#tutorBtn'); pg.wait_for_timeout(500)
    print('tutor open:', pg.evaluate("document.getElementById('slide').className"))
    pg.click('#tClose'); pg.wait_for_timeout(500)
    print('tutor closed:', pg.evaluate("document.getElementById('slide').className"))
    # sidebar hidden
    pg.click('#sideToggle'); pg.wait_for_timeout(700)
    pg.goto(U+'#ch4-who-gets-how-much-bandwidth'); pg.wait_for_timeout(700)
    print('sidebar hidden:', pg.evaluate("[document.getElementById('slide').className,document.querySelector('.main').clientWidth]"))
    pg.screenshot(path=D+'shots/2-ch4-after-1440-sidebar-hidden.png')
    pg.click('#sideToggle'); pg.wait_for_timeout(500)
    # walk all ch4 and ch6 slides at 1440 and 1920 for overflow / errors
    for W,H in ((1440,900),(1920,1080)):
        pg.set_viewport_size({'width':W,'height':H})
        for ch in ('ch4','ch6'):
            pg.goto(U+'#'+ch+'-x'); pg.wait_for_timeout(300)
            first=pg.evaluate("__u1.CH.filter(c=>c.id==='%s')[0].first"%ch); last=pg.evaluate("__u1.CH.filter(c=>c.id==='%s')[0].last"%ch)
            stats={}
            for k in range(first,last+1):
                pg.evaluate('__u1.go(%d)'%k); pg.wait_for_timeout(150)
                r=pg.evaluate("""()=>{var s=document.getElementById('slide');var xs=[].filter.call(s.querySelectorAll('.wd-b .dg,.wd-b .tbl,.wd-b table'),e=>e.scrollWidth>e.clientWidth+4).length;
                  return [location.hash,s.className,s.dataset.wd||'',document.documentElement.scrollWidth,xs]}""")
                key=(r[2]+(' stack' if 'wd-stack' in r[1] else '')+(' band' if 'wd-band' in r[1] else '')) or 'none'
                stats[key]=stats.get(key,0)+1
                if r[3]>W or r[4]: print('  PROBLEM',W,r)
            print(W,ch,stats)
    print('errors',errs)
    b.close()
