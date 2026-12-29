import os,sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
    g.goto('file:///'+os.path.abspath('_build/db321/p.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
    if len(sys.argv)>1:g.add_style_tag(content=sys.argv[1])
    for q in ['X6-27','X8A-44','X8A-39']:
        g.evaluate("q=>QBK.openItem(q)",q);g.wait_for_timeout(400)
        print(q,g.evaluate("()=>{const m=document.querySelector('.qb-meta');const f=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return [e.className,r.left|0,r.right|0,r.top|0,e.scrollWidth-e.clientWidth,s.flex,s.overflow]};return JSON.stringify([getComputedStyle(m).display,getComputedStyle(m).flexWrap,f(m.parentElement),f(m),...[...m.children].map(f)])}"))
        print('  prev',g.evaluate("()=>{const m=document.querySelector('.qb-meta').closest('.qp-qcard');const h=m.querySelector('.qp-qh');return h?h.outerHTML.slice(0,600)+' | '+JSON.stringify(h.getBoundingClientRect())+getComputedStyle(h).cssText.slice(0,0):null}"))
        g.screenshot(path=f'_build/shots/r5/m_{q}.png',clip={'x':0,'y':180,'width':390,'height':260})
    b.close()
