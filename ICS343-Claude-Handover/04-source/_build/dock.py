import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1536,'height':730},color_scheme='dark')
    g.goto('file:///'+os.path.abspath('_build/db321/all.html').replace('\\','/'));g.wait_for_function('window.__u1&&__u1.S.length');g.evaluate("__u1.go(6)");g.wait_for_timeout(600)
    print(g.evaluate("""()=>{const o=[];let e=document.getElementById('next');while(e&&e!==document.body){const s=getComputedStyle(e),r=e.getBoundingClientRect();o.push([e.tagName,e.id,e.className,s.position,s.justifyContent,Math.round(r.left),Math.round(r.right),s.pointerEvents].join(' '));e=e.parentElement}
    o.push(document.documentElement.outerHTML.slice(0,200),document.body.className);
    const R=[];for(const s of document.styleSheets)for(const r of s.cssRules){const w=(q)=>{if(q.cssRules&&!q.selectorText)[...q.cssRules].forEach(w);else if(q.selectorText&&/(\\.ctl|\\.dock|\\.in\\b)/.test(q.selectorText)&&/justify-content|right|left|margin/.test(q.cssText))R.push((s.ownerNode.id||'css')+' '+q.cssText.slice(0,260))};w(r)}return o.concat(R).join('\\n')}"""))
    b.close()
