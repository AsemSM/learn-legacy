import os
from playwright.sync_api import sync_playwright
V={'now':' ','noshadow':'*{box-shadow:none!important}','nomask':'*{-webkit-mask:none!important;mask:none!important}','norim':'*::after{display:none!important}','noart':'.ha,.u1-cc svg{display:none!important}','nobg':'body,html,body::before,html::before,body::after{background:#07080b!important}','notrans':'*{transition:none!important;animation:none!important}'}
with sync_playwright() as p:
    b=p.chromium.launch(channel='chromium',args=['--enable-gpu','--use-angle=d3d11','--ignore-gpu-blocklist','--force-device-scale-factor=1.25'])
    for k,c in V.items():
        g=b.new_page(viewport={'width':1536,'height':730},color_scheme='dark')
        g.goto('file:///'+os.path.abspath('_build/db321/all2.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length');g.add_style_tag(content=c);g.wait_for_timeout(900)
        g.evaluate("()=>{window.__f=[];let l=performance.now();(function t(n){__f.push(n-l);l=n;requestAnimationFrame(t)})(l)}");g.mouse.move(700,400)
        o=[]
        for d in(70,-70,70):
            g.evaluate("__f.length=0")
            for i in range(20): g.mouse.wheel(0,d);g.wait_for_timeout(25)
            o.append(g.evaluate("()=>{const f=__f.slice(1).sort((a,b)=>a-b);return [f.length,+f[Math.floor(f.length*.95)].toFixed(0),+f[f.length-1].toFixed(0)]}"))
        print(k,o,flush=True);g.close()
    b.close()
