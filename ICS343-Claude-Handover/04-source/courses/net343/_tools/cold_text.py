"""Plain text of every slide in order, one file per chapter, for a cold reader, plus early.txt: glossary terms that appear on a teaching
   slide before the slide that explains them.   python -P courses/net343/_tools/cold_text.py [html] [out folder]"""
import sys,os,re,json
from playwright.sync_api import sync_playwright
f=sys.argv[1] if len(sys.argv)>1 else '_build/net343/index.html';out=sys.argv[2] if len(sys.argv)>2 else '_build/cold'
G=json.load(open('courses/net343/glossary.json',encoding='utf-8'));ORD=json.load(open('courses/net343/course.json',encoding='utf-8'))
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1500,'height':950},reduced_motion='reduce')
    g.goto('file:///'+os.path.abspath(f).replace('\\','/'));g.wait_for_function('window.__u1&&__u1.S.length')
    S=g.evaluate("""async()=>{const R=[];for(let k=0;k<__u1.S.length;k++){const s=__u1.S[k];if(/^(Check|Practice)\b( ·|$)/.test(s.t||'')||s.kind||s.o){continue}
      __u1.go(k);await new Promise(r=>setTimeout(r,60));const d=document.createElement('div');d.innerHTML=(s.idea||'').replace(/<\\/(p|li|td|tr|h4)>/g,'$&\\n');
      const fig=[...document.querySelectorAll('#slide .fk,#slide .rd-fig,#slide table')].filter((e,i,a)=>!a.some(x=>x!==e&&x.contains(e))).map(e=>e.innerText||e.textContent).join(' | ').replace(/\\s+/g,' ');
      R.push({ch:s.ch,id:s.id,h:s.h||'',t:d.textContent.replace(/[ \\t]+/g,' ').replace(/\\n\\s*/g,'\\n').trim(),fig:fig.slice(0,420),key:(s.key||'').replace(/<[^>]+>/g,'')})}return R}""");b.close()
chs=[];[chs.append(s['ch']) for s in S if s['ch'] not in chs]
os.makedirs(out,exist_ok=True)
for c in chs:
    with open(f'{out}/{c}.txt','w',encoding='utf-8') as o:
        for s in S:
            if s['ch']==c:o.write(f"## {s['id']} | {s['h']}\n{s['t']}\n[figure] {s['fig']}\n[remember] {s['key']}\n\n")
T=G.get('terms',G);T=list(T.items()) if isinstance(T,dict) else [(x.get('term') or x.get('name'),x) for x in T]
pos={s['ch']+':'+s['id']:i for i,s in enumerate(S)};L=[]
for k,v in T:
    if not isinstance(v,dict) or v.get('home') not in pos:continue
    h=pos[v['home']];r=re.compile(r'(?<![\w-])'+re.escape(k)+r's?(?![\w-])',0 if k.isupper() else re.I)
    e=[S[i]['ch']+':'+S[i]['id'] for i in range(h) if r.search(S[i]['t']+' '+S[i]['key'])]
    if e:L.append(f"{k} | taught {v['home']} | used first {', '.join(e[:4])}{' +'+str(len(e)-4) if len(e)>4 else ''}")
open(out+'/early.txt','w',encoding='utf-8').write('\n'.join(L));print(len(S),'slides',chs,len(T),'terms',len(L),'early')
