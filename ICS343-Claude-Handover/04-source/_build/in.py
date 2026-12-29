import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1536,'height':760})
    g.goto('file:///'+os.path.abspath('_build/db321/p.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
    g.evaluate("()=>{document.documentElement.dataset.pal='work';document.documentElement.dataset.theme='dark';__u1.go(9)}");g.wait_for_timeout(500)
    for x in g.evaluate("""()=>{const e=document.querySelector('.nav .in'),o=[document.documentElement.className];const w=(r,c)=>{for(const x of r){if(x.cssRules&&!x.selectorText)w(x.cssRules,c+' '+(x.conditionText||''));else if(x.selectorText){try{if(e.matches(x.selectorText)&&/width|margin|left/.test(x.cssText))o.push(c+' | '+x.cssText.slice(0,330))}catch(_){}}}};for(const t of document.styleSheets){try{w(t.cssRules,'')}catch(_){}}return o}"""):print(x)
    b.close()
