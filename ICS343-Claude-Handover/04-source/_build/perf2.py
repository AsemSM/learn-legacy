import os,sys
from playwright.sync_api import sync_playwright
V={'base':'','nolens':'[data-lens]{backdrop-filter:blur(5px)!important}','nobd':'*{backdrop-filter:none!important}','nobd-nofix':'*{backdrop-filter:none!important}body,html{background-attachment:scroll!important}','nobd-nomask':'*{backdrop-filter:none!important;mask-image:none!important;filter:none!important}'}
k=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1536,'height':730},color_scheme='dark')
    g.goto('file:///'+os.path.abspath('_build/db321/all.html').replace('\\','/'));g.wait_for_function('window.__u1&&__u1.S.length');g.add_style_tag(content=V[k]);g.wait_for_timeout(700)
    g.evaluate("()=>{window.__f=[];let l=performance.now();(function t(n){__f.push(n-l);l=n;requestAnimationFrame(t)})(l)}")
    def st(n):
        r=g.evaluate("()=>{const f=__f.slice(1).sort((a,b)=>a-b);return [f.length,+f[f.length>>1].toFixed(0),+f[Math.floor(f.length*.95)].toFixed(0)]}");print(k,n,'frames/p50/p95',r,flush=True);g.evaluate("__f.length=0")
    g.evaluate("__f.length=0");g.mouse.move(700,400)
    for i in range(20): g.mouse.wheel(0,60);g.wait_for_timeout(30)
    st('home scroll');g.evaluate("__u1.go(3)");g.wait_for_timeout(700);g.evaluate("__f.length=0")
    for i in range(6): g.keyboard.press('ArrowRight');g.wait_for_timeout(400)
    st('next')
    b.close()
