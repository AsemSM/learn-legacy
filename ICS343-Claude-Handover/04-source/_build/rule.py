import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1536,'height':1000},reduced_motion='reduce')
    g.goto('file:///'+os.path.abspath('_build/db321/p.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
    for i,s in (('media','.st-med text'),('acid','svg text'),('phantom','svg text')):
        g.evaluate("i=>__u1.go(__u1.S.findIndex(s=>s.id===i))",i);g.wait_for_timeout(500)
        print(i,g.evaluate("""s=>{const e=document.querySelector('#slide '+s);if(!e)return 0;const o=[];const w=r=>{for(const x of r){if(x.cssRules&&!x.selectorText)w(x.cssRules);else if(x.selectorText&&(x.style.fontFamily||x.style.font)){try{if(e.matches(x.selectorText))o.push(x.selectorText.slice(0,120)+' {'+(x.style.fontFamily||x.style.font).slice(0,60)+' '+x.style.getPropertyPriority('font-family'))}catch(_){}}}};for(const t of document.styleSheets){try{w(t.cssRules)}catch(_){}};return [getComputedStyle(e).fontFamily.slice(0,30),getComputedStyle(e).getPropertyValue('--fk-f-label').slice(0,60),e.closest('[class*=db-tx],.st,.db-kit').className.toString(),...o]}""",s))
    b.close()
