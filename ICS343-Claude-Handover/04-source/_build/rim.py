import os,sys
from playwright.sync_api import sync_playwright
w,h=int(sys.argv[1]),int(sys.argv[2])
with sync_playwright() as p:
    b=p.chromium.launch();E=[];g=b.new_page(viewport={'width':w,'height':h},color_scheme='dark',reduced_motion='reduce');g.on('pageerror',lambda e:E.append(str(e)[:200]))
    g.goto('file:///'+os.path.abspath(sys.argv[3]).replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
    bad={};sticky=0
    J="""()=>{const o=[];document.querySelectorAll('#slide *').forEach(e=>{for(const q of [':before',':after']){const s=getComputedStyle(e,':'+q);if(s.content=='none'||s.display=='none'||s.position!='absolute')continue;const r=e.getBoundingClientRect(),W=parseFloat(s.width),H=parseFloat(s.height);if(getComputedStyle(e).position=='static'&&r.width&&(W>r.width+60||H>r.height+60))o.push((e.className.baseVal??e.className).toString().slice(0,40)+q)}});return [...new Set(o)]}"""
    for i in range(g.evaluate("__u1.S.length")):
        g.evaluate("i=>__u1.go(i)",i);g.wait_for_timeout(60);r=g.evaluate(J)
        g.evaluate("()=>{const a=[...document.querySelectorAll('#slide figure button,#slide .panel button')].filter(x=>!x.disabled).slice(0,3);a.forEach(x=>x.click())}");g.wait_for_timeout(60);r+=g.evaluate(J)
        sticky+=g.evaluate("[...document.querySelectorAll('#slide .panel,#slide figure')].filter(e=>getComputedStyle(e).position=='sticky').length")
        if r: bad[g.evaluate("i=>__u1.S[i].id",i)]=sorted(set(r))
    print(w,h,'escaping edges on',len(bad),'slides',list(bad.items())[:8],'sticky cards',sticky,'errors',E);b.close()
