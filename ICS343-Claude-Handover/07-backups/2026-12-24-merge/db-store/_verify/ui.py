"""Presses every control of the chapter 8 figures. python -P systems/db-store/_verify/ui.py ch8a|ch8b html [width height look]
Looks: glass-dark glass-light grey-light grey-dark work. Checks: the mouse alone changes nothing, no press throws or overflows,
the card keeps its height on a desktop, arrow keys and focus work, reduced motion is instant, question figures say nothing."""
import sys,os,json
from playwright.sync_api import sync_playwright
CH,f=sys.argv[1:3];w,h=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (1600,900);look=sys.argv[5] if len(sys.argv)>5 else 'glass-dark';n=bad=0
def ok(c,m):
    global n,bad;n+=1
    if not c: bad+=1;print('FAIL',m)
V="[...document.querySelectorAll('.st')].filter(e=>e.offsetWidth)[0]"
SNAP="()=>{const r="+V+";return [...r.querySelectorAll('*')].filter(e=>!e.closest('button')).map(e=>{const c=getComputedStyle(e);return (e.getAttribute('class')||'')+c.backgroundColor+c.color+c.boxShadow+c.opacity+c.stroke}).join('|')+r.innerText}"
STATE="()=>{const r="+V+";if(!r)return null;const R=r.getBoundingClientRect(),b=[];r.querySelectorAll('.st-b,.st-r,p,button,table').forEach(e=>{const q=e.getBoundingClientRect();if(q.width&&(q.right>R.right+2||q.left<R.left-2)&&!e.closest('[data-ghost]'))b.push(e.tagName+'.'+e.className+' '+Math.round(q.left-R.left)+' '+Math.round(q.right-R.right))});const t=r.innerText;return {h:Math.round(R.height),out:b.slice(0,2),word:(t.match(/undefined|NaN|\\[object|\\u2014|null\\b/)||[''])[0],sw:document.documentElement.scrollWidth-innerWidth}}"
BT="()=>{const r="+V+";return r?[...r.querySelectorAll('button,input')].filter(e=>e.offsetWidth&&!e.disabled).length:0}"
CL="i=>{const r="+V+",b=[...r.querySelectorAll('button,input')].filter(e=>e.offsetWidth&&!e.disabled)[i];if(!b)return '';if(b.type==='range'){b.value=(+b.value+370)%1000;b.dispatchEvent(new Event('input'))}else{b.focus();b.click()}return b.textContent}"
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':w,'height':h});pg.add_init_script("try{localStorage['u1:db321:look']='%s'}catch(e){}"%look);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]))
    pg.goto('file:///'+os.path.abspath(f).replace('\\','/'));pg.wait_for_timeout(700)
    ids=[x['id'] for x in json.load(open(f'courses/db321/{CH}/ids.lock.json',encoding='utf-8'))['slides'] if not x['id'].startswith('q-') and x['id']!='finish'];press=0
    for i in ids:
        if os.environ.get('V'): print('at',i)
        pg.evaluate("i=>{location.hash=i}",f'#{CH}-{i}');pg.wait_for_timeout(500)
        if not pg.evaluate('()=>!!'+V): ok(False,i+' has no figure');continue
        if w>900:
            pg.mouse.move(5,5);pg.wait_for_timeout(260);a=pg.evaluate(SNAP);R=pg.evaluate('()=>{const r='+V+'.getBoundingClientRect();return [r.left,r.top,r.width,Math.min(r.height,innerHeight-r.top-90)]}')
            for k in range(24):
                pg.mouse.move(R[0]+R[2]*((k*7)%24+.5)/24,R[1]+R[3]*(k+.5)/24)
                if k%6==5: pg.wait_for_timeout(230);ok(pg.evaluate(SNAP)==a,i+' the mouse alone changed the figure')
            pg.mouse.move(5,5)
        s0=pg.evaluate(STATE);ok(not s0['out'] and not s0['word'],f'{i} opens {s0}');N=pg.evaluate(BT)
        for k in range(min(N,40)):
            tab=pg.evaluate('k=>{const r='+V+',b=[...r.querySelectorAll("button,input")].filter(e=>e.offsetWidth&&!e.disabled)[k];return !!(b&&b.closest(".db-kit-tabs"))}',k);t=pg.evaluate(CL,k);press+=1;pg.wait_for_timeout(15 if k%3 else 380);s=pg.evaluate(STATE)
            if tab: s0=s;continue
            if k%3==0:
                ok(not s['out'] and s['sw']<=0,f'{i} press {k} {t!r} {s}')
                if w>900: ok(abs(s['h']-s0['h'])<=2,f"{i} press {k} {t!r} height {s0['h']} to {s['h']}")
                ok(pg.evaluate('()=>{const r='+V+';return document.activeElement&&(r.contains(document.activeElement)||document.activeElement.disabled)}'),f'{i} press {k} {t!r} lost the focus')
            ok(not s['word'],f"{i} press {k} {t!r} says {s['word']}")
        pg.wait_for_timeout(1500);ok(pg.evaluate('()=>'+V+'.getAnimations({subtree:true}).filter(a=>a.playState==="running").length')==0,i+' still moves')
    pg.emulate_media(reduced_motion='reduce')
    for i in ids[:40]:
        pg.evaluate("i=>{location.hash=i}",f'#{CH}-{i}');pg.wait_for_timeout(200)
        if pg.evaluate(BT): pg.evaluate(CL,1);ok(pg.evaluate('()=>'+V+'.getAnimations({subtree:true}).filter(a=>a.playState==="running"&&a.effect.getComputedTiming().duration>30).length')==0,i+' moves under reduced motion')
    pg.evaluate("location.hash='#practice'");pg.wait_for_timeout(600);Q=pg.evaluate("QBK.items.filter(q=>q.fig&&q.fig.sys==='db-store').map(q=>q.id)")
    for q in Q:
        pg.evaluate("i=>QBK.openItem(i)",q);pg.wait_for_timeout(200);r=pg.evaluate('()=>{const r='+V+';return r?[r.querySelectorAll(".st-hit,.st-on,.st-sel").length,[...r.querySelectorAll(".st-say")].map(e=>e.innerText).join("").trim(),r.querySelectorAll("button").length]:null}');ok(r==[0,'',0],f'question {q} shows {r}');s=pg.evaluate(STATE);ok(s and not s['out'] and not s['word'],f'question {q} {s}')
    print('ui',CH,w,look,':',n-bad,'of',n,'ok;',len(ids),'slides,',press,'presses,',len(Q),'question figures; errors',er[:4]);b.close()
