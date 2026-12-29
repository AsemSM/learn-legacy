import os,sys
from playwright.sync_api import sync_playwright
pal,th,w=sys.argv[1],sys.argv[2],int(sys.argv[3])
with sync_playwright() as p:
    b=p.chromium.launch();E=[]
    g=b.new_page(viewport={'width':w,'height':860},color_scheme=th,reduced_motion='reduce');g.on('pageerror',lambda e:E.append(str(e)[:200]));g.set_default_timeout(8000)
    g.goto('file:///'+os.path.abspath('_build/db321/all2.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length');g.wait_for_timeout(400)
    g.evaluate("([p,t])=>{document.documentElement.dataset.pal=p;document.documentElement.dataset.theme=t}",[pal,th])
    g.evaluate("__u1.go(__u1.S.findIndex(s=>/same-boxes$/.test(s.id)))");g.wait_for_timeout(600)
    print(pal,w,g.evaluate("""()=>{const f=document.querySelector('#slide figure,#slide .db-kit');const o=[];f.querySelectorAll('button,[role=button]').forEach(b=>o.push((b.getAttribute('aria-label')||b.textContent).slice(0,60)));return o}"""))
    a=g.locator('#slide [role=button][aria-label*="Clinic"],#slide [role=button][aria-label*="aximum"],#slide button[aria-label*="aximum"]')
    for i in [2,0,1,3]:
        g.evaluate("i=>{const a=[...document.querySelectorAll(\"#slide [role=button],#slide button\")].filter(x=>/^M(ax|in)imum beside/.test(x.getAttribute(\"aria-label\")||\"\"));a[i].dispatchEvent(new MouseEvent(\"click\",{bubbles:true}))}",i);g.wait_for_timeout(350)
        if g.locator('#slide .db-kit-sql mark').count() and g.locator('#slide .db-kit-sql pre').count()==3:break
    g.wait_for_timeout(400);q=g.locator('#slide .db-kit-sql').first
    print('pre',g.locator('#slide .db-kit-sql pre').count(),'marks',g.locator('#slide .db-kit-sql mark').count(),E)
    g.evaluate("document.querySelector('#slide .db-kit-sql').scrollIntoView({block:'center'})");g.wait_for_timeout(300);
    print(g.evaluate('''()=>{const o=[];document.querySelectorAll('html,body,body *').forEach(e=>{const r=e.getBoundingClientRect();for(const q of ['',':before',':after']){const s=getComputedStyle(e,q&&':'+q);if(q&&(s.content=='none'||s.display=='none'))continue;const h=q?parseFloat(s.height):r.height,w=q?parseFloat(s.width):r.width;if(w>1100&&h>200)o.push([e.tagName,e.id,(e.className.baseVal??e.className).toString().slice(0,60),q,s.position,'rad',s.borderRadius,'out',s.outlineStyle,s.outlineWidth,s.outlineColor,'bd',s.borderWidth,'sh',s.boxShadow.slice(0,60),'bg',s.backgroundImage.slice(0,50),Math.round(r.left),Math.round(r.top),Math.round(w),Math.round(h)].join(' '))}});return o.join('\\n')}'''));b.close()
