import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1600,'height':900},color_scheme='dark')
    g.goto('file:///'+os.path.abspath('_build/db321/all3.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
    g.evaluate("[...document.querySelectorAll('button,a')].find(x=>/Questions from every chapter/.test(x.textContent)).click()");g.wait_for_timeout(500);g.evaluate("document.querySelector('[data-omk]').click()");g.wait_for_timeout(500)
    print(g.evaluate("()=>{const o=[];let e=[...document.querySelectorAll('button')].find(x=>/Start the paper/.test(x.textContent));while(e&&e!==document.body){const s=getComputedStyle(e),r=e.getBoundingClientRect();o.push([e.tagName,e.id,e.className,Math.round(r.left),Math.round(r.right),s.maxWidth,s.margin,s.display,s.gridTemplateColumns,s.justifyContent,s.justifySelf,s.float].join(' '));e=e.parentElement}return o.join('\\n')+'\\n'+document.querySelector('header.top').outerHTML.slice(0,200)}"));b.close()
