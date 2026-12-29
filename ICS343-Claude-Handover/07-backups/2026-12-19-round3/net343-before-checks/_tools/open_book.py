"""Open-book probe: can a student answer every practice question from the slides alone?
  python -P courses/net343/_tools/open_book.py ch7 ch8 ...   writes _build/open-<ch>.txt (rendered slides, then every MCQ without its key) and _build/open-<ch>.key.json
A fresh agent answers from the slides only and lists the questions the slides do not teach (prompt in RECIPE.md)."""
import sys,os,json,subprocess,re
from playwright.sync_api import sync_playwright
R=os.getcwd()
for ch in sys.argv[1:]:
    h=f'_build/net343/only-{ch}.html'; subprocess.run([sys.executable,'-P','tools/build.py','net343','--only',ch],capture_output=True); subprocess.run([sys.executable,'-P','tools/cold_reader.py','net343',ch,'--out',f'_build/open-{ch}.txt'],capture_output=True)
    with sync_playwright() as p:
        b=p.chromium.launch(); pg=b.new_page(); pg.goto('file:///'+R.replace('\\','/')+'/'+h); pg.wait_for_function('typeof QBK==="object"&&!!QBK.items')
        Q=pg.evaluate("""()=>{const t=x=>{const d=document.createElement('div');d.innerHTML=String(x).replace(/<sup>/g,'^').replace(/<(br|\\/p|\\/tr|\\/td|\\/th)>/g,' $&');return d.textContent.replace(/\\s+/g,' ').trim()};
          return QBK.items.filter(q=>q.kind==='mcq').map(q=>({id:q.id,q:t(q.prompt),o:q.o.map(t),a:q.a,fig:!!q.fig||/<svg|<img/.test(q.prompt)}))}"""); b.close()
    with open(f'_build/open-{ch}.txt','a',encoding='utf-8') as f:
        f.write('\n\n########## QUESTIONS ##########\n')
        for q in Q: f.write(f"\n{q['id']}{' [has a figure you cannot see; skip if it is needed]' if q['fig'] else ''}. {q['q']}\n"+''.join(f"   {i}) {o}\n" for i,o in enumerate(q['o'])))
    json.dump({q['id']:q['a'] for q in Q},open(f'_build/open-{ch}.key.json','w')); print(ch,len(Q))
