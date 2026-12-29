import os,json,collections
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1536,'height':730},color_scheme='dark')
    g.goto('file:///'+os.path.abspath('_build/db321/all.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length');g.evaluate("__u1.go(3)");g.wait_for_timeout(600)
    b.start_tracing(page=g,path='_build/trace.json',categories=['devtools.timeline','disabled-by-default-blink.debug','disabled-by-default-devtools.timeline.stack','disabled-by-default-devtools.timeline'])
    for i in range(4): g.keyboard.press('ArrowRight');g.wait_for_timeout(500)
    b.stop_tracing();b.close()
T=json.load(open('_build/trace.json',encoding='utf-8'))['traceEvents']
C=collections.Counter();N=collections.Counter()
for e in T:
    if e['name']=='SelectorStats':
        for s in e['args'].get('selector_stats',{}).get('selector_timings',[]): C[s['selector'][:170]]+=s.get('elapsed (us)',0);N[s['selector'][:170]]+=s.get('match_attempts',0)
print('total ms',sum(C.values())/1000,len(C))
for s,v in C.most_common(22): print(round(v/1000,1),N[s],s)
U=[e for e in T if e['name']=='UpdateLayoutTree'];print('recalcs',len(U),[ (round(e['dur']/1000),e['args'].get('elementCount')) for e in U if e.get('dur',0)>4000][:24])
