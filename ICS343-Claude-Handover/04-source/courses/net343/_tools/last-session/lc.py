import sys,os
from playwright.sync_api import sync_playwright
f,o=sys.argv[1:3];er=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for w,h,n in[(1366,1000,'d'),(390,844,'m')]:
        g=b.new_page(viewport={'width':w,'height':h},color_scheme='dark');g.route('**/fonts.g*/**',lambda r:r.abort());g.on('pageerror',lambda e:er.append(str(e)))
        g.goto('file:///'+os.path.abspath(f).replace('\\','/')+'#eve-linecode-play',wait_until='domcontentloaded');g.wait_for_selector('.eve-lc-c');g.wait_for_timeout(500)
        g.locator('[data-c=ami] svg').click(position={'x':100,'y':30});g.wait_for_timeout(200)
        g.screenshot(path=f'{o}-{n}.png')
        if n=='d':
            R=g.evaluate("""()=>{let bad=0,n=0;const L=c=>document.querySelector('[data-c="'+c+'"] .eve-lc-s').getAttribute('d');const seen={};
             for(let k=0;k<8;k++){document.querySelectorAll('.eve-lc-bits button')[k].click();n++;if(!L('dmanchester').startsWith('M-14'))bad++}
             return [n,bad,[...document.querySelectorAll('.eve-lc-c')].map(x=>x.querySelector('h3').textContent+': '+x.querySelector('.eve-lc-w').textContent),document.documentElement.scrollWidth-innerWidth]}""");print(R)
            g.evaluate("document.querySelector('[data-c=pseudo]').scrollIntoView({block:'end'})");g.wait_for_timeout(300);g.screenshot(path=f'{o}-d2.png')
        else:print('overflow',g.evaluate('document.documentElement.scrollWidth-innerWidth'))
print('err',er)
