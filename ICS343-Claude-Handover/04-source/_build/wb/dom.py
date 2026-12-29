import os
from playwright.sync_api import sync_playwright
U='file:///'+os.path.abspath('_build/wb/before.html').replace('\\','/')
J="""(a)=>{var o=[];(function w(e,d){if(d>a[1]||!e||e.hidden)return;if(/SVG|svg|SCRIPT|STYLE/.test(e.tagName))return;var r=e.getBoundingClientRect();if(!r.width)return;var c=getComputedStyle(e);o.push('  '.repeat(d)+e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(typeof e.className=='string'&&e.className?'.'+e.className.trim().replace(/\\s+/g,'.'):'')+' '+[r.x,r.y,r.width,r.height].map(Math.round)+(c.backgroundColor!='rgba(0, 0, 0, 0)'?' bg':'')+(c.backgroundImage!='none'?' img':'')+(c.borderTopWidth!='0px'||c.borderLeftWidth!='0px'?' bd':'')+(c.boxShadow!='none'?' sh':''));var k=[...e.children];k.slice(0,a[2]).forEach(x=>w(x,d+1))})(document.querySelector(a[0]),0);return o.join('\\n')}"""
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':1500,'height':950});g=c.new_page();g.goto(U)
    g.evaluate("localStorage.setItem('u1:net343:pal','work');localStorage.setItem('u1:prefs','{\"theme\":\"dark\"}')")
    def S(n,js,q,d=9,k=3):
        g.goto('about:blank');g.goto(U);g.wait_for_timeout(500);g.evaluate(js);g.wait_for_timeout(500);print('=====',n);print(g.evaluate(J,[q,d,k]))
    S('home',"document.getElementById('crumbBtn').click()",'body',9,4)
    S('slide',"__u1.go(__u1.S.findIndex(s=>s.ch=='ch6'&&s.id=='block-a-port'))",'.layout',7,6)
    S('check',"__u1.go(__u1.S.findIndex(s=>s.ch=='ch6'&&s.id=='check-learning'))",'.main',7,6)
    S('prac',"document.getElementById('qbBtn').click()",'.layout',9,4)
    S('q',"QBK.openItem('Q3B-27')",'.layout',9,4)
    S('set',"QBK.booklet('ch8-drill')",'.main',9,4)
    S('nb',"document.getElementById('nbBtn').click()",'.layout',9,5)
    S('tut',"__u1.go(246);document.getElementById('tutorBtn').click()",'#tutor',6,6)
