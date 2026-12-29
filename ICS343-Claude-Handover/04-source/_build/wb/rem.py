import os,collections
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch()
    for c in ('index','swe326','swe363'):
        g=b.new_page(viewport={'width':1500,'height':950});g.goto('file:///'+os.path.abspath(f'_build/wb/{c}.html').replace('\\','/'))
        g.evaluate("(()=>{var k=document.documentElement.className.match(/course-([a-z0-9-]+)/)[1];localStorage.setItem('u1:'+k+':pal','work');localStorage.setItem('u1:prefs','{\"theme\":\"dark\"}')})()");g.reload();g.wait_for_function("document.getElementById('palBtn')")
        r=g.evaluate("""()=>{var o=[];for(var i=0;i<__u1.S.length;i++){__u1.go(i);document.querySelectorAll('#slide .remember .rt,#slide .remember .rt *').forEach(e=>{if(e.closest('svg'))return;var c=getComputedStyle(e);o.push([__u1.S[i].ch,i,e.tagName+'.'+e.className,c.color,c.backgroundColor,e.textContent.slice(0,20)])})}return o}""")
        print(c,collections.Counter((x[3],x[4],x[2] if x[3]!='rgb(20, 21, 24)' or x[4]!='rgba(0, 0, 0, 0)' else '*') for x in r).most_common(12))
        if c=='index':
            f=[]
            for ch in ('ch7','ch8'):
                for i in list(dict.fromkeys(x[1] for x in r if x[0]==ch and '.nt' in x[2]))[:4]:
                    g.evaluate("i=>__u1.go(i)",i);g.evaluate('document.fonts.ready.then(()=>1)')
                    if not g.locator('#slide .remember').first.is_visible(): continue
                    q=f'_build/wb/rem-{ch}-{i}.png';g.locator('#slide .remember').first.screenshot(path=q,timeout=5000);f.append(q)
            print(len(f));os.system('python -P _build/wb/sheet.py _build/wb/rem.png 2 700 '+' '.join(f))
