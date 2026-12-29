"""other courses: home, 5 slides spread out, practice"""
import os,sys
from playwright.sync_api import sync_playwright
c=sys.argv[1];U='file:///'+os.path.abspath(f'_build/wb/{c}.html').replace('\\','/');O='_build/wb/'+c;os.makedirs(O,exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch();x=b.new_context(viewport={'width':1500,'height':950},reduced_motion='reduce');g=x.new_page();g.goto(U)
    g.evaluate("([c])=>{localStorage.clear();localStorage.setItem('u1:'+c+':pal','work');localStorage.setItem('u1:prefs','{\"theme\":\"dark\"}')}",[c]);g.reload();g.wait_for_function("document.getElementById('palBtn')")
    ix=g.evaluate("""(()=>{var o=[],k=[];for(var i=0;i<__u1.S.length&&o.length<400;i++){if(!__u1.S[i].q&&!__u1.S[i].qset)k.push(i)}return k})()""")
    pick={}
    for i in ix[::3]:
        g.evaluate("i=>__u1.go(i)",i)
        for n,q in (('live','#slide .wl,#slide .wlb'),('code','#slide pre.code'),('table','#slide table:not(.fk *)'),('fig','#slide .fk'),('panel','#slide .panel:not([class*="-bare"])')):
            if n not in pick and g.evaluate("q=>!!document.querySelector(q)",q): pick[n]=i
        if len(pick)==5:break
    print(c,pick);J={'home':"document.getElementById('crumbBtn').click()",'practice':"document.getElementById('qbBtn').click()"};J.update({n:f'__u1.go({i})' for n,i in pick.items()})
    f=[]
    for n,j in J.items():
        g.goto('about:blank');g.goto(U);g.wait_for_function("document.getElementById('palBtn')");g.evaluate(j);g.wait_for_timeout(700);g.screenshot(path=f'{O}/{n}.png');f.append(f'{O}/{n}.png')
os.system(f'python -P _build/wb/sheet.py _build/wb/{c}.png 3 640 '+' '.join(f))
