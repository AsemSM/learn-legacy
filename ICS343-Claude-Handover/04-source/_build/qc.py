import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1600,'height':900});g.on('pageerror',lambda e:print('ERR',str(e)[:300]))
    g.goto('file:///'+os.path.abspath('_build/db321/c6.html').replace('\\','/'));g.wait_for_function('window.__u1&&__u1.S.length')
    print(g.evaluate("__u1.S.map((s,k)=>s.q?[k,s.id,!!s.qfig,s.qafter,s.kind]:0).filter(Boolean)"))
    g.evaluate('__u1.go(3)');g.wait_for_timeout(600)
    print(g.evaluate("(()=>{const x=document.querySelector('.qc-fig');return x?[x.outerHTML.slice(0,500),x.offsetWidth,x.offsetHeight,getComputedStyle(x).display]:'no .qc-fig'})()"))
    print(g.evaluate("(()=>{try{const A=__u1.AFTER||null;return A?Object.keys(A).filter(k=>/_q/.test(k)):\"AFTER not exposed\"}catch(e){return String(e)}})()"))
    g.wait_for_timeout(1500);print(g.evaluate("document.querySelector(\".qc-fig\").innerHTML.length"))
    b.close()
