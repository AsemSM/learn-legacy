import os,sys,json
from playwright.sync_api import sync_playwright
f=sys.argv[1];css=dict(base='',nobd='*{backdrop-filter:none!important}',nolens='[data-lens]{backdrop-filter:blur(5px)!important}',plain='*{backdrop-filter:none!important;box-shadow:none!important;mask-image:none!important}')
with sync_playwright() as p:
    b=p.chromium.launch(channel='chromium',args=['--enable-gpu','--use-angle=d3d11','--ignore-gpu-blocklist','--force-device-scale-factor=1.25'])
    for k in sys.argv[2].split(','):
        g=b.new_page(viewport={'width':1536,'height':730},color_scheme='dark')
        g.goto('file:///'+os.path.abspath(f).replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length');g.add_style_tag(content=css[k]+' ');g.wait_for_timeout(700)
        if k=='base':print(g.evaluate("(()=>{const c=document.createElement('canvas').getContext('webgl');const e=c&&c.getExtension('WEBGL_debug_renderer_info');return e?c.getParameter(e.UNMASKED_RENDERER_WEBGL):'none'})()"))
        g.evaluate("()=>{window.__f=[];let l=performance.now();(function t(n){__f.push(n-l);l=n;requestAnimationFrame(t)})(l)}")
        def st(n):
            r=g.evaluate("()=>{const f=__f.slice(1).sort((a,b)=>a-b);return [f.length,+f[f.length>>1].toFixed(0),+f[Math.floor(f.length*.95)].toFixed(0),+f[f.length-1].toFixed(0)]}");print(k,n,'frames/p50/p95/max',r,flush=True);g.evaluate("__f.length=0")
        g.evaluate("__f.length=0");g.mouse.move(700,400)
        for i in range(20): g.mouse.wheel(0,60);g.wait_for_timeout(30)
        st('home scroll');g.evaluate("__u1.go(3)");g.wait_for_timeout(700);g.evaluate("__f.length=0")
        for i in range(6): g.keyboard.press('ArrowRight');g.wait_for_timeout(400)
        st('next')
        for i in range(20): g.mouse.wheel(0,40);g.wait_for_timeout(30)
        st('slide scroll');g.close()
    b.close()
