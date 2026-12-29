import os,json
from playwright.sync_api import sync_playwright
os.makedirs('_build/shots/r6',exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch()
    for name,w,h in [('d',1100,760),('m',390,844)]:
        g=b.new_page(viewport={'width':w,'height':h},reduced_motion='reduce');er=[];g.on('pageerror',lambda e:er.append(str(e)))
        g.goto('file:///'+os.path.abspath('_build/db321/index.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
        g.evaluate("QBK.openItem('X8A-48')");g.wait_for_timeout(400);g.screenshot(path=f'_build/shots/r6/{name}_q.png')
        g.evaluate("()=>document.querySelector('[data-oup]').click()");g.wait_for_timeout(400)
        print(name,g.evaluate("()=>[...document.querySelectorAll('[data-pf]')].map(x=>x.textContent).join(' | ')"))
        for f in ['gen','book','out']:
            g.evaluate("f=>document.querySelector('[data-pf=\"'+f+'\"]').click()",f);g.wait_for_timeout(250)
            print(f,g.evaluate("()=>{const r=[...document.querySelectorAll('.pg-q')];return JSON.stringify([r.length,r.filter(x=>x.dataset.open[0]=='X').length,r.filter(x=>x.querySelector('.gen')).length,document.documentElement.scrollWidth-innerWidth])}"))
            if f in('gen','out'):g.screenshot(path=f'_build/shots/r6/{name}_{f}.png')
            g.evaluate("f=>document.querySelector('[data-pf=\"'+f+'\"]').click()",f);g.wait_for_timeout(150)
        print('errors',er);g.close()
    b.close()
from PIL import Image
W=Image.new('RGB',(2200+800,1700))
for k,(n,x,y) in enumerate([('d_q',0,0),('d_gen',1100,0),('d_out',0,800),('m_q',1100,800),('m_gen',1500,800),('m_out',1900,800)]):W.paste(Image.open(f'_build/shots/r6/{n}.png'),(x,y))
W.crop((0,0,2300,1650)).save('_build/shots/r6/A.png')
