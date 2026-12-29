"""The ending page of every chapter must open whatever the student answered: nothing, all checks wrong, all right, or marked.
   Seeds the saved answers the engine itself writes, reloads, and presses the real button before the ending page.
   python -P tests/test_finish.py path/to/deck.html   prints ERRORS []"""
import os,sys,json
from playwright.sync_api import sync_playwright
f=sys.argv[1];errs=[];n=0
with sync_playwright() as p:
    b=p.chromium.launch()
    for mode in ('none','wrong','right','marked'):
        g=b.new_page(viewport={'width':1500,'height':950},reduced_motion='reduce');g.route('**/fonts.g*/**',lambda r:r.abort());er=[];g.on('pageerror',lambda e:er.append(str(e)[:160]))
        g.goto('file:///'+os.path.abspath(f).replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
        if mode!='none':
            g.evaluate("""m=>{const o={},k={};__u1.S.forEach((s,i)=>{if(s.q){const a=s.a||0;o[i]=m==='right'?a:(a===0?1:0);k[i]=1}});if(m==='marked')__u1.store.set('marked',k);else{__u1.store.set('first',o);__u1.store.set('ans',o)}}""",mode)
            g.reload(wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
        for k,c in g.evaluate("__u1.S.map((s,k)=>[k,s.ch,s.finish]).filter(x=>x[2]).map(x=>[x[0],x[1]])"):
            er.clear();g.evaluate('k=>__u1.go(k-1)',k);g.click('#next');n+=1
            st=g.evaluate("[location.hash,!!document.querySelector('#restart')]")
            if er or not st[1] or not st[0].endswith('finish'): errs.append((mode,c,st,er[:1]))
            if mode=='wrong' and st[1]:
                r=g.evaluate("[...document.querySelectorAll('[data-rev]')].filter(x=>/undefined/.test(x.textContent)).length")
                if r: errs.append((mode,c,'undefined in the review list',r))
        g.close()
    b.close()
print(n,'endings opened');print('ERRORS',json.dumps(errs))
