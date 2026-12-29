import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch()
    for w,h in ((1300,860),(390,844)):
        g=b.new_page(viewport={'width':w,'height':h},reduced_motion='reduce');er=[];g.on('pageerror',lambda e:er.append(str(e)))
        g.goto('file:///'+os.path.abspath('_build/_mcq_try.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
        g.evaluate("QBK.openItem('B9-4-4-5m')");g.wait_for_timeout(300);g.screenshot(path=f'_build/shots/q{w}.png')
        g.click('[data-oup]');g.wait_for_timeout(200);g.click('.pg-tabs [data-och=all]');g.wait_for_timeout(200)
        print(g.evaluate("()=>[...document.querySelectorAll('[data-pf]')].map(x=>x.textContent).join(' | ')"))
        g.click('[data-pf=pick]');g.click('.pg-pick .pg-go');g.wait_for_timeout(300);n=int(g.locator('.qp-pos').inner_text().split(' of ')[1].split(',')[0]);bad=[];
        for k in range(n):
            r=g.evaluate("()=>{const c=document.querySelector('.qp-qcard');return [(c.querySelector('.qp-qk')||{}).textContent,c.querySelectorAll('[data-i],.opt,[role=radio]').length,document.documentElement.scrollWidth-innerWidth]}")
            if r[0]!='Multiple choice' or r[2]>0:bad.append((k,r))
            if k==0:print(r)
            if k<n-1:g.locator('[data-onext]').first.click();g.wait_for_timeout(8)
        print(w,'walked',n,'not mcq',bad[:5],'errors',er[:3]);g.close()
    b.close()
