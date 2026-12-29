import os,json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch()
    g=b.new_page(viewport={'width':1536,'height':1000},reduced_motion='reduce')
    g.goto('file:///'+os.path.abspath('_build/db321/all3.html').replace('\\','/'),wait_until='domcontentloaded');g.wait_for_function('window.__u1&&__u1.S.length')
    g.evaluate("i=>__u1.go(__u1.S.findIndex(s=>s.id===i))",'media');g.wait_for_timeout(1500)
    print(g.evaluate("[...document.querySelectorAll('.st-hint,.st-med text')].slice(0,14).map(e=>e.textContent.slice(0,20)+' > '+getComputedStyle(e).fontFamily+' '+getComputedStyle(e).fontWeight)"))
    print(g.evaluate("[...document.fonts].filter(f=>f.status!='unloaded').map(f=>f.family+' '+f.weight+' '+f.status)"))
    c=g.context.new_cdp_session(g);c.send('DOM.enable');c.send('CSS.enable');d=c.send('DOM.getDocument',{'depth':0})['root']['nodeId']
    for s in ('.st-hint','.st-med text.st-ax','.st-med text:not(.st-ax)','.st-med text:last-of-type'):
        n=c.send('DOM.querySelector',{'nodeId':d,'selector':'#slide '+s})['nodeId'];print(s,[(f['familyName'],f['glyphCount']) for f in c.send('CSS.getPlatformFontsForNode',{'nodeId':n})['fonts']])
    b.close()
