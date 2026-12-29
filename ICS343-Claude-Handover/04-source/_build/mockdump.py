import os,json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(); pg.goto('file:///'+os.getcwd().replace('\\','/')+'/_build/lead.html'); pg.wait_for_timeout(1500)
    D=pg.evaluate("""()=>{const t=x=>{const d=document.createElement('div');d.innerHTML=String(x==null?'':x).replace(/<sup>/g,'^').replace(/<\\/(p|tr|td|th)>/g,' | $&');return d.textContent.replace(/\\s+/g,' ').trim()};
     return (typeof QBOOK!=='undefined'?QBOOK:[]).filter(b=>b.mock).map(b=>({id:b.id,items:b.items.map(q=>({id:q.id,kind:q.kind,q:t(q.prompt),fig:!!q.fig||/<svg/.test(q.prompt),o:(q.o||[]).map(t),a:q.a,rows:q.kind==='np-grid'?[q.a.head||[]].concat(q.a.rows).map(r=>r.map(c=>c&&typeof c==='object'&&'a' in c?'[ ]':c&&c.parts?c.parts.map(x=>typeof x==='object'?'[ ]':t(x)).join(' '):t(c&&c.head||c)).join(' | ')):null}))}))}""")
    b.close()
K={}
with open('_build/mocks-blind.txt','w',encoding='utf-8') as f:
    for m in D:
        f.write('\n##### '+m['id']+'\n')
        for q in m['items']:
            f.write(f"\n{q['id']}{' [figure not shown]' if q['fig'] else ''}. {q['q']}\n"+''.join(f'   {i}) {o}\n' for i,o in enumerate(q['o']))+('\n'.join('   '+r for r in q['rows'])+'\n' if q['rows'] else '')); K[q['id']]=q['a']
json.dump(K,open('_build/mocks-key.json','w',encoding='utf-8'),ensure_ascii=False); print(len(K))
