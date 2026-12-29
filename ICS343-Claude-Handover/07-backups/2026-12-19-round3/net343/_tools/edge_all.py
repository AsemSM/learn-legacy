"""Opens every slide in every look and reports text that touches the edge of the box drawn around it (it looks chopped),
   and text too close in contrast to what is behind it.   python -P courses/net343/_tools/edge_all.py [html] [width] [looks] [course]"""
import sys,os,json
from playwright.sync_api import sync_playwright
f=sys.argv[1] if len(sys.argv)>1 else '_build/net343/index.html'; w=int(sys.argv[2]) if len(sys.argv)>2 else 1500
looks=(sys.argv[3] if len(sys.argv)>3 else 'classic-light,classic,aglass,work').split(','); C=sys.argv[4] if len(sys.argv)>4 else 'net343'
JS=r"""()=>{const out=[],seen=new Set(),root=document.querySelector('#slide')||document.body;
 const A=c=>{const m=c.match(/[\d.]+/g);return !m?0:m.length>3?+m[3]:1};
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
 while(n=w.nextNode()){const t=n.textContent.trim();if(!t)continue;const p=n.parentElement;if(!p||p.closest('svg,button,select,pre,kbd,code,mark,[hidden]'))continue;
  const g=document.createRange();g.selectNodeContents(n);const rs=[...g.getClientRects()].filter(r=>r.width>1);if(!rs.length)continue;
  const L=Math.min(...rs.map(r=>r.left)),R=Math.max(...rs.map(r=>r.right));
  for(let e=p,k=0;e&&e!==root&&k<7;e=e.parentElement,k++){const s=getComputedStyle(e),b=e.getBoundingClientRect();if(b.width<120)continue;
   const rad=parseFloat(s.borderTopLeftRadius)||0,box=(A(s.backgroundColor)>.02||s.backgroundImage!=='none'||(parseFloat(s.borderLeftWidth)>0&&A(s.borderLeftColor)>.05));
   if(!box||s.display.startsWith('inline')&&b.width<200)continue;
   const l=L-b.left,r=b.right-R,need=rad>=10?8:5;
   if((l<need&&l>-30)||(r<need&&r>-30&&R<=b.right+30)){const id=(e.className||e.tagName)+'';if(!seen.has(id)){seen.add(id);out.push([e.tagName+'.'+String(e.className).slice(0,50),Math.round(l),Math.round(r),'r'+rad,t.slice(0,40)])}}
   break}}
 return out}"""
with sync_playwright() as p:
    b=p.chromium.launch()
    for lk in looks:
        c=b.new_context(viewport={'width':w,'height':1000}); pal=lk.split('-')[0]; th='light' if lk.endswith('light') else 'dark'
        c.add_init_script("try{localStorage.setItem('u1:%s:pal','%s');localStorage.setItem('u1:prefs',JSON.stringify({theme:'%s'}))}catch(e){}"%(C,pal,th)); g=c.new_page()
        u='file:///'+os.path.abspath(f).replace('\\','/'); g.goto(u+'#all'); g.wait_for_timeout(1500)
        g.wait_for_function('window.__u1&&__u1.S.length'); ids=g.evaluate("__u1.S.map(s=>s.ch+':'+s.id)")
        n=0;T={}
        for k,i in enumerate(ids):
            g.evaluate('k=>__u1.go(k)',k); g.evaluate('()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
            for x in g.evaluate(JS): T.setdefault(x[0],[]).append((i,x[1:])); n+=1
        print('==',lk,len(ids),'slides',n,'hits'); [print('  ',k,len(v),v[0]) for k,v in sorted(T.items(),key=lambda z:-len(z[1]))]
    b.close()
