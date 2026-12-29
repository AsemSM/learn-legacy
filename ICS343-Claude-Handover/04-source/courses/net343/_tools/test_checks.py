"""Answers every table check on the slides in the real page: all right (must say Correct, and still say it after a reload), and with
   one known slip (must be refused with that slip's reason).   python -P courses/net343/_tools/test_checks.py [html] [width] [shots folder]"""
import re
import sys,os
from playwright.sync_api import sync_playwright
f=sys.argv[1] if len(sys.argv)>1 else '_build/net343/index.html';w=int(sys.argv[2]) if len(sys.argv)>2 else 1500;out=sys.argv[3] if len(sys.argv)>3 else None
FILL="""(v)=>{const L=[...document.querySelectorAll('#slide .np-i')].sort((a,b)=>a.dataset.n-b.dataset.n);if(L.length!==v.length)return 'blanks '+L.length+' of '+v.length;L.forEach((e,i)=>{e.value=v[i];e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))});const b=[...document.querySelectorAll('#slide .qb-work button')].find(x=>/^Check/.test(x.textContent.trim()));if(!b)return 'no check button';b.click();return ''}"""
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':w,'height':950},reduced_motion='reduce');er=[];bad=[];g.on('pageerror',lambda e:er.append(str(e)[:160]))
    g.goto('file:///'+os.path.abspath(f).replace('\\','/'));g.wait_for_function('window.__u1&&__u1.S.length')
    L=g.evaluate("""()=>{const E=U1.K.use('net-practice').engine;return __u1.S.map((s,k)=>({k,s})).filter(x=>x.s.kind==='np-grid').map(x=>{const B=E.blanks(x.s.ka).map(y=>y.b),key=B.map(q=>String(E.keys(q)[0]));let wr=null,why='';B.some((q,i)=>{const z=Object.keys(q.slips||{})[0];if(z==null)return false;wr=key.slice();wr[i]=z;why=q.slips[z].why;return true});return {k:x.k,id:x.s.ch+':'+x.s.id,key,wr,why}})}""")
    txt=lambda:g.evaluate("document.querySelector('#slide').innerText");ok=lambda:g.evaluate("!!document.querySelector('#slide aside .fb.ok')")
    for x in L:
        g.evaluate('k=>__u1.go(k)',x['k']);sw=g.evaluate("document.documentElement.scrollWidth")
        if sw>w: bad.append((x['id'],'page wide',sw))
        if x['wr']:
            e=g.evaluate(FILL,x['wr'])
            t=txt()
            plain=g.evaluate("h=>{const d=document.createElement('div');d.innerHTML=h;return d.textContent}",x['why'])
            if e or ok() or re.sub(r'[\W_]','',plain[:40]) not in re.sub(r'[\W_]','',t): bad.append((x['id'],'slip',e,plain[:60],t[-200:].replace('\n',' ')))
            if out and len(os.listdir(out))<12: g.screenshot(path=out+'/'+x['id'].replace(':','_')+'.png')
            g.evaluate("()=>{const k=Object.keys(localStorage).filter(k=>k.startsWith('u1:net343'));k.forEach(x=>localStorage.removeItem(x))}");g.evaluate("id=>{history.replaceState(null,'','#'+id.replace(':','-'))}",x['id']);g.reload();g.wait_for_function('window.__u1&&__u1.S.length')
            g.evaluate('k=>__u1.go(k)',x['k'])
        e=g.evaluate(FILL,x['key'])
        if e or not ok(): bad.append((x['id'],'key refused',e,txt()[-160:].replace('\n',' ')));continue
        g.reload();g.wait_for_function('window.__u1&&__u1.S.length');g.evaluate('k=>__u1.go(k)',x['k'])
        if not ok(): bad.append((x['id'],'right answer lost after a reload'))
    print(w,len(L),'table checks; page errors',er[:3],'; bad',len(bad));[print(' ',*x) for x in bad[:20]];b.close()
