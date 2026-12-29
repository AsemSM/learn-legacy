import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1600,'height':900}); pg.goto('file:///'+os.path.abspath('_build/qa/ch7.html').replace('\\','/')); pg.wait_for_timeout(700)
    print(pg.evaluate("Object.keys(window.__u1).join()"))
    pg.evaluate("window.__u1.go(6)"); pg.wait_for_timeout(400)
    print(pg.evaluate("""()=>{const w=(e,d)=>d>7?'':' '.repeat(d)+e.tagName+'.'+(e.className.baseVal??e.className)+(e.id?'#'+e.id:'')+'\\n'+[...e.children].filter(c=>!/SCRIPT|STYLE/.test(c.tagName)&&c.getClientRects().length).slice(0,8).map(c=>w(c,d+1)).join('');return w(document.body,0)}""")[:5000])
    print(pg.evaluate("[...document.querySelectorAll('select')].map(s=>s.id+':'+[...s.options].map(o=>o.value).join()).join('\\n')"))
    b.close()
