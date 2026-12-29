"""Screenshots and checks of chapter figures. python -P systems/db-kit/_verify/shots.py html outdir width height light|dark [slide ids | q | q:question-id ...]
CH=ch7 in the environment checks another chapter (default ch6)"""
import sys,os,re,json
from playwright.sync_api import sync_playwright
CH=os.environ.get('CH','ch6');f,out,w,h,th=sys.argv[1:6];ids=sys.argv[6:];w=int(w);h=int(h);os.makedirs(out,exist_ok=True)
CHK=r"""()=>{const b=[];document.querySelectorAll('.db-kit').forEach(k=>{['ink','ink2','hair','paper','a','a-fill','b','hit','hit-fill','ok','mark'].forEach(v=>{if(!getComputedStyle(k).getPropertyValue('--fk-'+v).trim())b.push('no colour --fk-'+v)});
 k.querySelectorAll('*').forEach(e=>{if(e.closest('.db-kit-sr')||e.closest('[aria-hidden=true]')&&!e.closest('svg.db-kit-w'))return;const r=e.getBoundingClientRect();if(!r.width)return;
  if((r.right>innerWidth+1||r.left<-1)&&!e.closest('.db-kit-d'))b.push('off screen '+e.tagName+'.'+(e.getAttribute('class')||''));
  if(e.children.length===0&&e.textContent.trim()){const s=parseFloat(getComputedStyle(e).fontSize);if(s<13)b.push('font '+s+' '+e.textContent.slice(0,20))}});
 k.querySelectorAll('.db-kit-mb,.db-kit-btn,.db-kit-tabs button,.db-kit-kt th button,.db-nf-pick button,.db-nf-sw button').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.width<43.5||r.height<43.5))b.push('small '+r.width+'x'+r.height)});
 k.querySelectorAll('.db-kit-d :is(th,td)').forEach(c=>{const w=document.createTreeWalker(c,4);let t;while(t=w.nextNode())if(t.data.trim()&&!/[\s-]/.test(t.data.trim())){const g=document.createRange();g.selectNodeContents(t);const q=g.getClientRects();if(q.length>1&&q[q.length-1].top>q[0].top+4)b.push('word broken '+t.data)}});
 if(k.offsetWidth)k.querySelectorAll('.db-kit-d>div').forEach(d=>{if(d.scrollWidth>d.clientWidth+1)b.push('scrolls '+d.scrollWidth+'>'+d.clientWidth)})});
 const F=document.querySelector('.db-kit');let y=0;document.querySelectorAll('.db-kit').forEach(k=>y=Math.max(y,k.getBoundingClientRect().bottom+scrollY));return {bad:[...new Set(b)].slice(0,6),bottom:Math.round(y),w:F?Math.round(F.getBoundingClientRect().width):0,ln:[...document.querySelectorAll('.lk[data-ln]')].flatMap(s=>s.dataset.ln.split(' ')).filter(k=>![...document.querySelectorAll('.db-kit [data-ln]')].some(e=>e.dataset.ln.split(' ').includes(k)))}}"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':w,'height':h},color_scheme=th);er=[]
    pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.on('console',lambda m:er.append(m.text[:200]) if m.type in('error','warning') and 'ERR_' not in m.text else None)
    u='file:///'+os.path.abspath(f).replace('\\','/');pg.goto(u);pg.wait_for_timeout(700)
    if not ids: ids=[x['id'] for x in json.load(open(f'courses/db321/{CH}/ids.lock.json',encoding='utf-8'))['slides'] if x['id']!='finish']
    if ids==['q']: ids=pg.evaluate("QBK.items.filter(q=>q.fig).map(q=>'q:'+q.id)");print(len(ids),'question figures')
    for i in ids:
        if i.startswith('q:'):
            if '#practice' not in pg.url: pg.evaluate("location.hash='#practice'");pg.wait_for_timeout(700)
            pg.evaluate("i=>QBK.openItem(i)",i[2:])
        else: pg.evaluate("i=>{location.hash=i}",f'#{CH}-{i}')
        pg.wait_for_timeout(230);r=pg.evaluate(CHK)
        if not i.startswith('q:') or r['bad']: print(i,r)
        pg.screenshot(path=f"{out}/{re.sub(r'[^a-zA-Z0-9-]','_',i)}.png",full_page=w<600)
    print('errors',er);b.close()
