import os,sys
from playwright.sync_api import sync_playwright
U='file:///'+os.path.abspath('_build/db321/p.html').replace('\\','/')
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1500,'height':900},reduced_motion='reduce');er=[];g.on('pageerror',lambda e:er.append(str(e)))
    g.goto(U,wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
    if sys.argv[1]=='slides':
        for pal,th in [('aglass','dark')]:
            g.evaluate("([p,t])=>{document.documentElement.dataset.pal=p;document.documentElement.dataset.theme=t}",[pal,th])
            for s in ['row-storage','count-scan','binary','fan-out','few-levels','reads','q-levels','q-reads','one-calculation','deep']:
                g.evaluate("s=>__u1.go(__u1.S.findIndex(x=>x.id===s))",s);g.wait_for_timeout(500);g.screenshot(path=f'_build/shots/r5/{s}.png')
    else:
        g.evaluate("()=>{document.documentElement.dataset.pal='aglass';document.documentElement.dataset.theme='dark'}")
        print(g.evaluate("()=>[typeof QBK,Object.keys(window.QBK||{})].join(' ')"))
        g.evaluate("()=>QBK.home()");g.wait_for_timeout(500)
        i=g.evaluate("()=>{const L=__u1.QB||QB;return L.length}") if g.evaluate("()=>!!(__u1.QB||window.QB)") else None;print('qb',i)
        print('chips',g.evaluate("()=>[...document.querySelectorAll('[data-pf]')].map(b=>b.textContent)"));g.screenshot(path='_build/shots/r5/p_home.png')
        g.click('[data-pf=in]');g.wait_for_timeout(300);print('in rows',g.evaluate("()=>[document.querySelectorAll('.pg-q').length,document.querySelectorAll('.pg-k.out').length]"))
        g.click('[data-pf=out]');g.wait_for_timeout(300);print('out rows',g.evaluate("()=>[document.querySelectorAll('.pg-q').length,document.querySelectorAll('.pg-k.out').length]"));g.screenshot(path='_build/shots/r5/p_out.png')
        g.click('.pg-q');g.wait_for_timeout(500);g.screenshot(path='_build/shots/r5/p_q.png')
        n=0
        for k in range(12):
            g.evaluate("()=>QBK.home()");g.wait_for_timeout(120);g.evaluate("()=>{const d=document.querySelector('.pg-mix');if(d)d.open=true}")
            g.evaluate("()=>{const a=document.querySelector('[data-mxn=\"all\"]')||document.querySelector('[data-mxn]');if(a)a.click()}");g.wait_for_timeout(80)
            t=g.evaluate("()=>{const s=document.querySelector('.qp-mx-sum');return s&&s.textContent}")
            if k==0:print('mix',t)
            break
        g.set_viewport_size({'width':390,'height':844});g.evaluate("()=>QBK.home()");g.wait_for_timeout(300);g.click('[data-pf=out]');g.wait_for_timeout(300);g.screenshot(path='_build/shots/r5/m_out.png');print('overflow',g.evaluate("()=>document.documentElement.scrollWidth"))
        g.evaluate("()=>__u1.go&&0");g.click('.pg-q');g.wait_for_timeout(400);g.screenshot(path='_build/shots/r5/m_q.png')
    print('errors',er);b.close()
