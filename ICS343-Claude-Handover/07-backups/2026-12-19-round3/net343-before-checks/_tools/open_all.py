"""Opens every Practice item and every problem set of a built deck: no page error, nothing wider than the page, every np-grid draws its blanks.
  python -P courses/net343/_tools/open_all.py [html] [width]"""
import sys,os
from playwright.sync_api import sync_playwright
f=sys.argv[1] if len(sys.argv)>1 else '_build/net343/index.html'; w=int(sys.argv[2]) if len(sys.argv)>2 else 390
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':w,'height':844}); er=[]; cur=['']; pg.on('pageerror',lambda e:er.append((cur[0],str(e)[:160])))
    pg.goto('file:///'+os.path.abspath(f).replace('\\','/')+'#practice'); pg.wait_for_timeout(1200)
    sets=pg.evaluate("QBK.booklets().map(b=>b.id)"); ids=pg.evaluate("QBK.items.filter(q=>!q.bk).map(q=>[q.id,q.kind])"); bad=[]
    for i,k in ids:
        cur[0]=i; pg.evaluate("i=>QBK.openItem(i)",i); pg.wait_for_timeout(25)
        r=pg.evaluate("[document.documentElement.scrollWidth,document.querySelectorAll('.qb-item').length,document.querySelectorAll('.np-i').length]")
        if r[0]>w or not r[1] or (k=='np-grid' and not r[2]): bad.append((i,k,r))
    for s in sets:
        cur[0]=s; pg.evaluate("s=>QBK.booklet(s)",s)
        try: pg.wait_for_function("s=>document.querySelector('.tp-bk[data-set=\"'+s+'\"]')&&document.querySelector('.tp-part')",arg=s,timeout=5000)
        except Exception: bad.append((s,'did not open')); continue
        r=pg.evaluate("[document.documentElement.scrollWidth,document.querySelectorAll('.tp-part').length]")
        if r[0]>w or not r[1]: bad.append((s,r))
    print(len(ids),'items',len(sets),'sets; page errors',er[:8],'; bad',bad[:20],len(bad)); b.close()
