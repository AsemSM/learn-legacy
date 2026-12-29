"""Hovers every linked word of every slide and reports the ones that change nothing in the figure:
   MISS = no part with that key is drawn, on any tab of the figure, SAME = the part is there but its look does not change, HIDDEN = the part is not visible.
   python -P courses/net343/_tools/link_all.py [html] [look] [chapters or ch:slide, with commas]"""
import sys,os
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
f=sys.argv[1] if len(sys.argv)>1 else '_build/net343/index.html';look=sys.argv[2] if len(sys.argv)>2 else 'aglass';only=sys.argv[3].split(',') if len(sys.argv)>3 else None
JS=r"""async()=>{const sl=document.querySelector('#slide'),out=[];let n=0;
 const P=['fill','stroke','strokeWidth','backgroundColor','backgroundImage','boxShadow','outlineWidth','fontWeight','color','opacity','borderTopColor','borderTopWidth','filter','strokeDasharray'];
 const seen=e=>{const r=e.getBoundingClientRect();if(r.width<1&&r.height<1)return false;for(let x=e;x&&x!==sl;x=x.parentElement){const c=getComputedStyle(x);if(c.display==='none'||c.visibility==='hidden'||+c.opacity<.06)return false}return true};
 const snap=L=>L.map(e=>{const c=getComputedStyle(e);return P.map(p=>c[p]).join('|')});
 const W=[...sl.querySelectorAll('.lk[data-ln],.nt[data-ln]')].filter(w=>!w.closest('.rd-fig')&&w.getBoundingClientRect().width>0);
 const all=[...sl.querySelectorAll('.rd-fig *')].filter(e=>!e.closest('style,script'));if(!all.length)return {n:0,out};
 const st=document.createElement('style');st.textContent='#slide *{transition:none!important}';document.head.appendChild(st);
 const ev=(w,t)=>w.dispatchEvent(new PointerEvent(t,{bubbles:false,pointerType:'mouse'}));
 for(const w of W){n++;ev(w,'pointerenter');if(!sl.querySelector('.rd-fig .rd-hov')&&w.classList.contains('lk'))for(let t=0;t<40&&!sl.querySelector('.rd-fig .rd-hov');t++)await new Promise(r=>setTimeout(r,25));const hit=[...sl.querySelectorAll('.rd-fig .rd-hov')];
  const boxed=w.classList.contains('on'),set=[...new Set(hit.flatMap(e=>[e,...e.querySelectorAll('*')]))],b=snap(set);ev(w,'pointerleave');const c0=snap(set);
  const lit=set.some((e,i)=>b[i]!==c0[i]&&seen(e)&&(e.tagName!=='g'||getComputedStyle(e).filter!==b[i].split('|')[12]));
  if(!lit&&!(w.classList.contains('nt')&&!w.classList.contains('lk')&&!hit.length&&!boxed))out.push([!hit.length?'MISS':hit.some(seen)?'SAME':'HIDDEN',w.classList.contains('nt')?'nt':'lk',w.dataset.ln,w.textContent.trim().slice(0,40),hit[0]?hit[0].tagName+'.'+(hit[0].getAttribute('class')||''):''])}
 st.remove();return {n,out}}"""
def work(part):
    with sync_playwright() as p:
        b=p.chromium.launch();c=b.new_context(viewport={'width':1500,'height':950},reduced_motion='reduce');c.add_init_script("localStorage.setItem('u1:reading','all');localStorage.setItem('u1:net343:pal:start','aglass');localStorage.setItem('u1:net343:pal','%s');localStorage.setItem('u1:prefs',JSON.stringify({theme:'%s'}))"%(look.split('-')[0],'light' if look.endswith('light') else 'dark'))
        g=c.new_page();g.goto('file:///'+os.path.abspath(f).replace('\\','/'));g.wait_for_function('window.__u1&&__u1.S.length')
        ids=g.evaluate("__u1.S.map((s,k)=>[k,s.ch,s.id])");R=[]
        for k,ch,i in ids:
            if (only and ch not in only and ch+':'+i not in only) or (part is not None and k%4!=part): continue
            g.evaluate('k=>__u1.go(k)',k);g.wait_for_timeout(70);r=g.evaluate(JS);R.append((k,ch+':'+i,r['n'],r['out']))
        b.close();return R
with ThreadPoolExecutor(4) as ex: R=sorted(sum(ex.map(work,[0,1,2,3]),[]))
from collections import Counter
C=Counter();n=0
for k,s,m,o in R:
    n+=m
    for x in o: C[x[0]+' '+x[1]]+=1;print(s,*x,sep=' | ')
print(look,len(R),'slides',n,'linked words; dead:',dict(C))
