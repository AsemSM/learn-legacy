"""Snapshot the slide order of the LIVE decks in 08-publish, so saved progress (keyed by slide index)
can be migrated to stable slide ids later. Writes courses/ics343/legacy/<ch>.order.json.
usage: python -P tools/legacy_order.py"""
import os, re, json, hashlib, tempfile
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB=os.environ.get('LO_PUB') or os.path.join(R,'..','08-publish')
DECKS={'ch3':'ics343-ch3-datalink','ch4':'ics343-ch4-lans','ch6':'ics343-ch6-devices-vlans'}
JS="""()=>{const S=window.__S||[];const h=s=>{let x=0;for(const c of String(s))x=(x*31+c.charCodeAt(0))|0;return (x>>>0).toString(16)};
return {key:window.__KEY,slides:S.map((s,i)=>({i,s:s.s,t:s.t||'',h:s.h||'',q:s.q||'',a:('a' in s)?s.a:null,oh:s.o?h(s.o.join('|')):null,after:s.after||'',finish:!!s.finish,hero:!!s.hero,practice:!!(s.qbSec!=null||/Practice from the book/.test(s.t||'')),fp:[s.s,s.t||'',s.h||'',s.q||''].join('|')}))}}"""
out={}
with sync_playwright() as p:
    b=p.chromium.launch()
    for ch,name in DECKS.items():
        src=open(os.path.join(PUB,name+'.html'),encoding='utf-8').read()
        k=src.find('function stepPlayer(host,steps)'); assert k>0
        src=src[:k]+'window.__S=S;window.__KEY=LESSON.key;\n'+src[k:]
        f=os.path.join(tempfile.gettempdir(),'lo-'+name+'.html'); open(f,'w',encoding='utf-8').write(src)
        pg=b.new_page(); pg.route('**/*',lambda r:r.abort() if r.request.url.startswith('http') else r.continue_())
        pg.goto('file:///'+f.replace('\\','/')); pg.wait_for_timeout(800)
        d=pg.evaluate(JS); d['source']=name+'.html'; d['sha1']=hashlib.sha1(open(os.path.join(PUB,name+'.html'),'rb').read()).hexdigest()
        json.dump(d,open(os.path.join(os.environ.get('LO_OUT') or os.path.join(R,'courses','ics343','legacy'),ch+'.order.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=0)
        print(ch,d['key'],len(d['slides']),'slides')
    b.close()
