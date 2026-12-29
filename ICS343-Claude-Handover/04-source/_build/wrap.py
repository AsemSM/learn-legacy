import os,sys
from playwright.sync_api import sync_playwright
w=int(sys.argv[1])
with sync_playwright() as p:
    b=p.chromium.launch();E=[];g=b.new_page(viewport={'width':w,'height':860},color_scheme='dark',reduced_motion='reduce');g.on('pageerror',lambda e:E.append(str(e)[:200]))
    g.goto('file:///'+os.path.abspath('_build/db321/all2.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
    n=g.evaluate("__u1.S.length");bad=[]
    for i in range(n):
        g.evaluate("i=>__u1.go(i)",i);g.wait_for_timeout(90)
        r=g.evaluate("""()=>{const o=[];const lum=c=>{const m=c.match(/[\\d.]+/g).map(Number);return m};
        document.querySelectorAll('#slide figure mark,#slide .panel mark').forEach(m=>{const s=getComputedStyle(m);if(/url/.test(s.backgroundImage))o.push('pen on '+m.textContent.slice(0,30))});
        document.querySelectorAll('#slide .db-kit-l').forEach(l=>{const h=l.getBoundingClientRect().height,x=parseFloat(getComputedStyle(l).lineHeight);if(h>x*2.5)o.push('breaks '+Math.round(h/x)+'x '+l.textContent.trim().slice(0,50))});
        const sl=document.querySelector('#slide');if(sl.scrollWidth>sl.clientWidth+2)o.push('wide');return o}""")
        if r: bad.append((g.evaluate("i=>__u1.S[i].id",i),sorted(set(r))[:4]))
    print(w,n,'slides',bad,E);b.close()
