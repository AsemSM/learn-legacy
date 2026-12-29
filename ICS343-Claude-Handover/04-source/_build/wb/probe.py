import os
from playwright.sync_api import sync_playwright
U='file:///'+os.path.abspath('_build/wb/index.html').replace('\\','/')
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1500,'height':950});g.goto(U)
    g.wait_for_timeout(500)
    print(g.evaluate("Object.keys(window.__u1)"),g.evaluate("window.QBK?Object.keys(QBK):0"))
    print(g.evaluate("QBK.booklets&&JSON.stringify(QBK.booklets()).slice(0,900)"))
    print(g.evaluate("""[...document.querySelectorAll('button[id],a[id]')].map(x=>x.id+':'+x.textContent.trim().slice(0,30)).join(' | ')"""))
    r=g.evaluate("""__u1.S.map((s,i)=>[i,s.ch,s.id,s.t||'',!!s.q,!!s.after,/<table/.test(JSON.stringify(s)+(s.after||'')),(s.h||'').slice(0,40)]).filter(x=>x[1]=='ch3'||x[1]=='ch5'||x[1]=='ch6').slice(0,110)""")
    for x in r: print(x)
