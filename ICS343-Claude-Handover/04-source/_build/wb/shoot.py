"""shoot.py html outdir look theme [screens] [d|m|dm]"""
import os,sys
from playwright.sync_api import sync_playwright
html,out,look,theme=sys.argv[1:5]
want=sys.argv[5].split(',') if len(sys.argv)>5 and sys.argv[5]!='all' else None
vp=sys.argv[6] if len(sys.argv)>6 else 'dm'
U='file:///'+os.path.abspath(html).replace('\\','/');os.makedirs(out,exist_ok=True)
GO="(k)=>{var a=k.split('/');var i=k=='ch7/one-packet'?__u1.S.findIndex(s=>s.ch=='ch7')+1:__u1.S.findIndex(s=>s.ch==a[0]&&s.id==a[1]);if(i<0)throw Error('no '+k);__u1.go(i)}"
SC=[('home',None),('text','ch6/three-ways'),('figure','ch6/block-a-port'),('figure2','ch6/learning'),('table','ch3b/start'),('key','ch7/one-packet'),('check','ch6/check-learning'),('practice',"QBK.home&&document.getElementById('qbBtn').click()"),('question',"QBK.openItem('Q3B-27')"),('set',"QBK.booklet('ch8-drill')"),('tutor','ch6/three-ways'),('notebook',"document.getElementById('nbBtn').click()"),('open',"document.getElementById('qbBtn').click();document.querySelector('.qp-sc').click()"),('notes',"__u1.go(__u1.S.findIndex(s=>s.id=='three-ways'));document.getElementById('nPill').click()"),('mock',"QBK.mock(QBK.mocks()[0].id)"),('chapters',"document.getElementById('crumbBtn').click();scrollTo(0,700)"),('peek',"__u1.go(__u1.S.findIndex(s=>s.id=='three-ways'));document.querySelector('#slide .lk').click()"),('mid',"QBK.home&&document.getElementById('qbBtn').click();scrollTo(0,650)")]
with sync_playwright() as p:
    b=p.chromium.launch()
    for tag,w,h in [('d',1500,950),('m',390,844)]:
        if tag not in vp: continue
        c=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce',color_scheme=theme);g=c.new_page();g.set_default_timeout(8000)
        g.on('pageerror',lambda e:print('pageerror',e))
        g.goto(U);g.evaluate("([l,t])=>{localStorage.clear();var k=(document.documentElement.className.match(/(?:^|\\s)course-([a-z0-9-]+)/)||[0,'course'])[1];localStorage.setItem('u1:'+k+':pal',l);localStorage.setItem('u1:prefs',JSON.stringify({theme:t}))}",[look,theme])
        for n,a in SC:
            if want and n not in want: continue
            try:
                g.goto('about:blank');g.goto(U.split('#')[0]);g.wait_for_function("window.__u1&&document.getElementById('palBtn')")
                g.evaluate("document.fonts.ready.then(()=>1)")
                if n=='home': g.evaluate("document.getElementById('crumbBtn').click()")
                elif a in('TABLE','KEY'):
                    sel='#slide table:not(.fk *):not(.panel *)' if a=='TABLE' else '#slide .remember,#slide .key,#slide mark,#slide [class*=remem],#slide .rem'
                    i=g.evaluate("(q)=>{for(var i=0;i<__u1.S.length;i++){var s=__u1.S[i];if(s.q||s.qset||i%3&&0)continue;__u1.go(i);if(document.querySelector(q))return i}return -1}",sel)
                    if i<0: print('none',n);continue
                elif '/' in a and '.' not in a: g.evaluate(GO,a)
                else: g.evaluate(a)
                g.wait_for_timeout(350)
                if n=='check': g.locator('#slide .opt').first.click()
                if n=='question': g.evaluate("(()=>{var o=[...document.querySelectorAll('.opt')].filter(e=>e.offsetParent);if(o[1])o[1].click()})()")
                if n=='tutor': g.evaluate("document.getElementById('tutorBtn').click()")
                g.wait_for_timeout(450)
                g.screenshot(path=f'{out}/{n}-{tag}.png')
            except Exception as e: print('FAIL',n,tag,str(e)[:200])
    b.close()
