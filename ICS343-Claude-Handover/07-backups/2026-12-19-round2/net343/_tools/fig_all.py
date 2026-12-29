"""Opens every Practice item that shows or names a figure and reports any drawing that is empty, collapsed or off the card.
  python -P courses/net343/_tools/fig_all.py [html] [width] [shots folder]"""
import sys,os,json
from playwright.sync_api import sync_playwright
f=sys.argv[1] if len(sys.argv)>1 else '_build/net343/index.html'; w=int(sys.argv[2]) if len(sys.argv)>2 else 1500; out=sys.argv[3] if len(sys.argv)>3 else None
WORDS=r"\b(figure|diagram|shown|drawing|picture|graph|topology|waveform|table|below|above|network)\b"
JS=r"""()=>{const c=document.querySelector('.qb-item');if(!c)return {err:'no item'};const R=c.getBoundingClientRect(),bad=[];let n=0;
 const V=[...c.querySelectorAll('svg')].filter(s=>!s.closest('button')&&!s.closest('summary')&&!s.closest('.qb-tools')&&(s.closest('.qb-q,.qb-fig')||s.viewBox.baseVal&&s.viewBox.baseVal.width>60));
 V.forEach(s=>{const r=s.getBoundingClientRect();n++;if(r.width<80||r.height<24)bad.push('svg '+Math.round(r.width)+'x'+Math.round(r.height));else if(r.right>R.right+2)bad.push('svg off card');
  else{let t=0;try{const b=s.getBBox();if(b.width<20||b.height<8)bad.push('svg empty')}catch(e){}}});
 c.querySelectorAll('.qb-fig1,.qb-q table,.qb-q pre,.qb-q img').forEach(h=>{const r=h.getBoundingClientRect();n++;if(r.width<60||r.height<16)bad.push(h.tagName+'.'+h.className+' '+Math.round(r.width)+'x'+Math.round(r.height))});
 c.querySelectorAll('.qb-fig1').forEach(h=>{if([...h.children].every(x=>x.getBoundingClientRect().width<60))bad.push('figure children collapsed')});
 return {n,bad,text:(c.querySelector('.qb-q')||c).innerText.slice(0,170)}}"""
import re
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':w,'height':1000})
    pg.goto('file:///'+os.path.abspath(f).replace('\\','/')+'#practice'); pg.wait_for_timeout(1200)
    ids=pg.evaluate("QBK.items.filter(q=>!q.bk).map(q=>q.id)"); bad=[];no=[];k=0
    for i in ids:
        pg.evaluate("i=>QBK.openItem(i)",i); pg.evaluate("()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))")
        r=pg.evaluate(JS)
        if r.get('err'): bad.append((i,r['err'])); continue
        if r['n']:
            k+=1
            if out: pg.locator('.qb-item').first.screenshot(path=out+'/'+re.sub(r'\W','_',i)+'.png')
        if r['bad']: bad.append((i,r['bad']))
        if not r['n'] and re.search(WORDS,r['text'],re.I): no.append((i,r['text'].replace('\n',' ')))
    print(len(ids),'items,',k,'with a drawing or table,',len(bad),'BAD'); [print('BAD',*x) for x in bad]
    print(len(no),'name one but show none:'); [print(' ?',*x) for x in no]; b.close()
