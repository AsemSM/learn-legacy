"""python -P _build/qa/audit.py <ch> <mode phone|dark|work> [ids comma | every=N] [--nosheet]
metrics for every teaching slide and contact sheets _build/qa/s/<ch>-<mode>-N.png"""
import sys,os,io,re
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
ch,mode=sys.argv[1],sys.argv[2]; pick=sys.argv[3] if len(sys.argv)>3 and not sys.argv[3].startswith('--') else ''
W,H=(390,844) if mode=='phone' else (1600,900)
os.makedirs('_build/qa/s',exist_ok=True)
M="""()=>{const p=document.querySelector('#slide');const vis=e=>e.getClientRects().length>0&&getComputedStyle(e).visibility!='hidden';const o={};
 const r=document.querySelector('#slide .remember');o.rem=r?Math.round(r.getBoundingClientRect().bottom+scrollY):0;o.h=document.documentElement.scrollHeight;o.dw=document.documentElement.scrollWidth-innerWidth;
 o.scroll=[];p.querySelectorAll('*').forEach(e=>{if(vis(e)&&!(e instanceof SVGElement)&&e.scrollWidth>e.clientWidth+2&&e.clientWidth>20){const s=getComputedStyle(e).overflowX;if(s=='auto'||s=='scroll'||s=='hidden')o.scroll.push((e.className||e.tagName)+' '+s+' '+e.scrollWidth+'>'+e.clientWidth)}});
 const sm={};const tx=[];const pan=p.querySelector('.panel')||p;
 pan.querySelectorAll('*').forEach(e=>{if(!vis(e))return;const t=[...e.childNodes].filter(n=>n.nodeType==3&&n.data.trim()).map(n=>n.data.trim()).join(' ');if(!t)return;let f=parseFloat(getComputedStyle(e).fontSize);if(e instanceof SVGElement){const m=e.getScreenCTM();if(m)f*=Math.hypot(m.a,m.b)}
  if(f<12.95&&!e.closest('sup,sub')&&e.tagName!='SUB'&&e.tagName!='SUP'){const k=f.toFixed(1);(sm[k]=sm[k]||[]).push(t.slice(0,14))}});
 o.small=Object.entries(sm).map(([k,v])=>k+'px x'+v.length+' ['+v.slice(0,3).join('|')+']');
 o.ov=[];o.out=[];pan.querySelectorAll('svg').forEach(s=>{if(!vis(s))return;const sr=s.getBoundingClientRect();if(sr.width<60)return;const T=[...s.querySelectorAll('text')].filter(t=>vis(t)&&t.textContent.trim()&&+getComputedStyle(t).opacity>0.05).map(t=>{const b=t.getBoundingClientRect();return{t:t.textContent.trim().slice(0,18),b,tr:t.getAttribute('transform')}});
  T.forEach((a,i)=>{const b=a.b;if(getComputedStyle(s).overflow!='visible'&&(b.left<sr.left-1||b.right>sr.right+1||b.top<sr.top-2||b.bottom>sr.bottom+2))o.out.push(a.t);if(b.right>innerWidth+1||b.left<-1)o.out.push('VP '+a.t);
   for(let j=i+1;j<T.length;j++){const c=T[j].b;const x=Math.min(b.right,c.right)-Math.max(b.left,c.left),y=Math.min(b.bottom,c.bottom)-Math.max(b.top,c.top);if(x>2&&y>Math.min(b.height,c.height)*.3)o.ov.push(a.t+' x '+T[j].t)}})});
 o.ov=o.ov.slice(0,5);o.out=o.out.slice(0,5);
 o.wrap=[...pan.querySelectorAll('button')].filter(vis).filter(b=>{const l=parseFloat(getComputedStyle(b).lineHeight)||20;return b.getBoundingClientRect().height>l*2.6+18}).map(b=>b.textContent.trim().slice(0,24)).slice(0,3);
 return o}"""
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':W,'height':H}); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    pg.goto('file:///'+os.path.abspath(f'_build/qa/{ch}.html').replace('\\','/')); pg.wait_for_timeout(600)
    if mode!='phone':
        pg.evaluate("v=>{const s=[...document.querySelectorAll('select')].find(s=>[...s.options].some(o=>o.value=='aglass'));s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}))}",{'dark':'aglass','work':'work','classic':'classic'}[mode]); pg.wait_for_timeout(500)
    S=pg.evaluate("window.__u1.S.map((s,i)=>({i,id:s.id,t:s.t||'',q:!!(s.q||s.qset),a:!!s.after}))")
    S=[s for s in S if not s['q'] and not re.match(r'^(Practice|Activity|Class question|Warm-up|D\d|Check|Review)\b',s['t'])]
    if pick.startswith('every='): S=S[1::int(pick[6:])]
    elif pick: S=[s for s in S if s['id'] in pick.split(',') or str(s['i']) in pick.split(',')]
    ims=[]
    for s in S:
        pg.evaluate(f"window.__u1.go({s['i']})"); pg.wait_for_timeout(350)
        m=pg.evaluate(M); fl=[]
        if mode!='phone' and m['rem']>830: fl.append(f"REM {m['rem']}")
        if m['dw']>0: fl.append(f"PAGE+{m['dw']}")
        for k in ('scroll','small','ov','out','wrap'):
            if m[k]: fl.append(k+': '+'; '.join(m[k]))
        print(s['i'],s['id'],f"h{m['h']}" if mode=='phone' else f"rem{m['rem']}",' || '.join(fl))
        if '--nosheet' not in sys.argv:
            im=Image.open(io.BytesIO(pg.screenshot(full_page=(mode=='phone')))).convert('RGB'); ImageDraw.Draw(im).text((4,4),f"{s['i']} {s['id']}",fill='#e00',font_size=22 if mode=='phone' else 34); ims.append(im)
    b.close(); print('ERR',er)
if mode=='phone': per,cols,tw=7,7,280
else: per,cols,tw=6,2,950
for n in range(0,len(ims),per):
    G=[i.resize((tw,int(i.height*tw/i.width)),Image.LANCZOS) for i in ims[n:n+per]]
    if mode=='phone':
        S=Image.new('RGB',((tw+6)*len(G),min(1900,max(i.height for i in G))),'#888')
        for k,i in enumerate(G): S.paste(i,((tw+6)*k,0))
    else:
        th=G[0].height; G=[i.crop((int(tw*.0),0,tw,th)) for i in G]; S=Image.new('RGB',((tw+6)*cols,(th+6)*-(-len(G)//cols)),'#888')
        for k,i in enumerate(G): S.paste(i,((tw+6)*(k%cols),(th+6)*(k//cols)))
    S.save(f'_build/qa/s/{ch}-{mode}-{n//per}.png')
