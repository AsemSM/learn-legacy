import os,sys
from playwright.sync_api import sync_playwright
f=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--force-device-scale-factor=1.25']);g=b.new_page(viewport={'width':1536,'height':730},color_scheme='dark')
    g.goto('file:///'+os.path.abspath(f).replace('\\','/'));g.wait_for_function('window.__u1&&__u1.S.length');g.wait_for_timeout(600)
    c=g.context.new_cdp_session(g);c.send('Performance.enable')
    M=lambda:{m['name']:m['value'] for m in c.send('Performance.getMetrics')['metrics']}
    g.evaluate("()=>{window.__f=[];let l=performance.now();(function t(n){__f.push(n-l);l=n;requestAnimationFrame(t)})(l);window.__lt=[];new PerformanceObserver(o=>o.getEntries().forEach(e=>__lt.push(Math.round(e.duration)))).observe({entryTypes:['longtask']})}")
    def fr(n,act):
        a=M();g.evaluate("__f.length=0;__lt.length=0");act();z=M()
        r=g.evaluate("()=>{const f=__f.slice(1).sort((a,b)=>a-b);return {n:f.length,p50:+f[f.length>>1].toFixed(1),p95:+f[Math.floor(f.length*.95)].toFixed(1),max:+f[f.length-1].toFixed(0),long:__lt.slice(0,8)}}")
        print(n,r,{k:round((z[k]-a[k])*1000) for k in('ScriptDuration','LayoutDuration','RecalcStyleDuration')})
    fr('home idle',lambda:g.wait_for_timeout(1500))
    def scr():
        g.mouse.move(700,400)
        for i in range(25): g.mouse.wheel(0,60);g.wait_for_timeout(30)
    fr('home scroll',scr)
    g.evaluate("__u1.go(__u1.S.findIndex(s=>/many/i.test(s.id||'')&&s.h)||8)");g.wait_for_timeout(900)
    print(g.evaluate("location.hash"),g.evaluate("""()=>{const o=[];document.querySelectorAll('body *').forEach(e=>{const s=getComputedStyle(e);if(e.getClientRects().length&&((s.backdropFilter&&s.backdropFilter!='none')||(s.filter&&s.filter!='none')||(s.maskImage&&s.maskImage!='none')))o.push((e.id||(e.className.baseVal??e.className)).toString().slice(0,40)+' | '+s.backdropFilter.slice(0,60)+' | '+s.filter.slice(0,50)+' | '+s.maskImage.slice(0,30))});return o.length+'\\n'+o.slice(0,40).join('\\n')}"""))
    fr('slide idle',lambda:g.wait_for_timeout(1500));fr('slide scroll',scr)
    def mv():
        for i in range(40): g.mouse.move(300+i*22,200+i*9);g.wait_for_timeout(16)
    fr('mouse move',mv)
    def nx():
        for i in range(8): g.keyboard.press('ArrowRight');g.wait_for_timeout(450)
    fr('next x8',nx)
    print('running anims',g.evaluate("document.getAnimations().filter(a=>a.playState=='running').map(a=>(a.animationName||a.transitionProperty)+' '+(a.effect.target.id||a.effect.target.className)).slice(0,15)"))
    b.close()
