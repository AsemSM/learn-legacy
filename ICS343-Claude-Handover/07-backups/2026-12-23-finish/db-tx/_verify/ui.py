"""Presses every figure of 9A and 9B in a built course. python -P systems/db-tx/_verify/ui.py built.html [width height]
Every button and every step in turn: no error, nothing outside the figure, no travelling value left behind. The mouse resting anywhere changes nothing.
Every linked word finds its part. Arrow keys step. Reduced motion shows no travelling value. Question figures have nothing to press."""
import sys,os,json
from playwright.sync_api import sync_playwright
f=sys.argv[1];w=int(sys.argv[2]) if len(sys.argv)>2 else 1600;h=int(sys.argv[3]) if len(sys.argv)>3 else 900;bad=[];n=0
def ok(m,c):
    global n;n+=1
    if not c: bad.append(m)
STATE="()=>[...document.querySelectorAll('.db-tx')].map(e=>e.innerHTML.replace(/ (rd-on|rd-hov)/g,'')).join('')+[...document.querySelectorAll('.db-tx *')].map(e=>{const c=getComputedStyle(e);return c.opacity+c.backgroundColor+c.boxShadow+c.borderColor}).join()"
OUT="()=>{const b=[];document.querySelectorAll('.db-tx').forEach(k=>{const K=k.getBoundingClientRect();k.querySelectorAll('*').forEach(e=>{if(e.closest('.db-kit-sr,.db-tx-fly'))return;const r=e.getBoundingClientRect();if(r.width&&getComputedStyle(e).visibility!='hidden'&&(r.right>K.right+2||r.left<K.left-2))b.push((e.getAttribute('class')||e.tagName)+' '+e.textContent.slice(0,20))})});return b.slice(0,3)}"
with sync_playwright() as p:
    b=p.chromium.launch()
    for calm in (False,True):
        pg=b.new_page(viewport={'width':w,'height':h},reduced_motion='reduce' if calm else 'no-preference');er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.goto('file:///'+os.path.abspath(f).replace('\\','/'));pg.wait_for_timeout(600)
        for ch in ('ch9a','ch9b'):
            for s in json.load(open(f'courses/db321/{ch}/ids.lock.json',encoding='utf-8'))['slides']:
                i=f"{ch} {s['id']}";pg.evaluate("i=>{location.hash=i}",f"#{ch}-{s['id']}");pg.wait_for_timeout(160)
                if not pg.evaluate("i=>location.hash.slice(1)===i",f"{ch}-{s['id']}") or not pg.query_selector('.db-tx'): continue
                miss=pg.evaluate("()=>[...document.querySelectorAll('.lk[data-ln]')].flatMap(s=>s.dataset.ln.split(' ')).filter(k=>![...document.querySelectorAll('.db-tx [data-ln]')].some(e=>e.dataset.ln.split(' ').includes(k)&&e.getBoundingClientRect().width))");ok(f'{i}: no part for {miss}',not miss)
                q=s['id'].startswith('q-');B=pg.query_selector_all('.db-tx button,.db-tx [tabindex="0"]')
                if q: ok(f'{i}: a question figure has something to press',not B);continue
                if not calm:
                    pg.mouse.move(2,2);pg.wait_for_timeout(260);a=pg.evaluate(STATE);R=pg.evaluate("()=>[...document.querySelectorAll('.db-tx .db-tx-o,.db-tx .db-tx-v,.db-tx td,.db-tx th,.db-tx .db-tx-c,.db-tx .db-tx-m,.db-tx code')].filter(e=>e.getBoundingClientRect().width).filter((_,i)=>i%4==0).slice(0,12).map(e=>{const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})")
                    for x,y in R:
                        if y>h: continue
                        pg.mouse.move(x,y);pg.wait_for_timeout(30);ok(f'{i}: the mouse at {x:.0f},{y:.0f} changes the figure',pg.evaluate(STATE)==a)
                    pg.mouse.move(2,2)
                # every tab, and every step in each tab
                T=pg.evaluate("()=>document.querySelectorAll('.db-tx .db-kit-tabs button').length")
                for t in range(max(1,T)):
                    if T: pg.evaluate("t=>document.querySelectorAll('.db-tx .db-kit-tabs button')[t].click()",t)
                    C=pg.evaluate("()=>[...document.querySelectorAll('.db-tx button')].filter(b=>b.offsetWidth&&!b.closest('.db-kit-tabs')).length")
                    for k in range(C):
                        r=pg.evaluate("""k=>{const b=[...document.querySelectorAll('.db-tx button')].filter(b=>b.offsetWidth&&!b.closest('.db-kit-tabs'))[k];if(!b)return 0;b.click();return document.querySelectorAll('.db-tx-fly').length}""",k);o=pg.evaluate(OUT);ok(f'{i} tab {t} button {k}: outside {o}',not o);ok(f'{i}: moves under reduced motion',not(calm and r))
                    N=pg.evaluate("()=>{const x=[...document.querySelectorAll('.db-tx .db-kit-nav')].filter(e=>e.offsetWidth&&/ of |Before/.test(e.textContent))[0];if(!x)return 0;const b=x.querySelectorAll('button');for(let q=0;q<40&&!b[0].disabled;q++)b[0].click();return 1}")
                    if N:
                        for k in range(30):
                            r=pg.evaluate("()=>{const x=[...document.querySelectorAll('.db-tx .db-kit-nav')].filter(e=>e.offsetWidth&&/ of |Before/.test(e.textContent))[0],b=x.querySelectorAll('button')[1];if(b.textContent!=='Next')return 'end';b.click();return x.closest('.db-tx').querySelector('.db-tx-say').textContent+'|'+document.querySelectorAll('.db-tx-fly').length}")
                            if r=='end': break
                            ok(f'{i}: empty or broken sentence "{r}"',len(r)>12 and 'undefined' not in r and 'NaN' not in r);ok(f'{i}: moves under reduced motion',not calm or r.endswith('|0'));o=pg.evaluate(OUT);ok(f'{i} tab {t} step {k+1}: outside {o}',not o)
                        ok(f'{i}: steps end',k<29);u=pg.evaluate("()=>location.hash");g=pg.evaluate("()=>{const x=[...document.querySelectorAll('.db-tx .db-kit-nav')].filter(e=>e.offsetWidth&&/ of |Before/.test(e.textContent))[0];x.querySelector('button').focus();return x.lastChild.textContent}");pg.keyboard.press('ArrowLeft');pg.wait_for_timeout(60)
                        ok(f'{i}: left arrow steps back and stays on the slide',pg.evaluate("()=>location.hash")==u and pg.evaluate("()=>[...document.querySelectorAll('.db-tx .db-kit-nav')].filter(e=>e.offsetWidth&&/ of |Before/.test(e.textContent))[0].lastChild.textContent")!=g)
                pg.wait_for_timeout(560);ok(f'{i}: a travelling value stays',pg.evaluate("()=>!document.querySelector('.db-tx-fly')"))
        ok(f'errors {er[:4]}',not er);pg.close()
    b.close()
print(n,'checks,',len(bad),'failed');print('\n'.join(bad[:25]))
