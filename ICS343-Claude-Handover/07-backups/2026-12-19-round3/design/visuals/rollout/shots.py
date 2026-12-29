"""Before/after screenshots of rebuilt teaching figures, from the combined build.
usage: python -P design/visuals/rollout/shots.py before|after ch:slide-id [ch:slide-id ...]
Writes design/visuals/rollout/shots/<ch>-<id>-<tag>-<theme>-<desktop|phone>.png (the slide area only) and prints
the figure height and control count at 1280 px."""
import os, sys, re, json
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'shots'); os.makedirs(OUT, exist_ok=True)
URL = 'file:///' + os.environ.get('FIG_BUILD', os.path.join(R, '_build', 'ics343', 'index.html')).replace('\\', '/')
tag = sys.argv[1]; targets = sys.argv[2:]
MEASURE = """(()=>{var s=document.getElementById('slide');var p=s.querySelector('.panel');if(!p)return null;var r=p.getBoundingClientRect();
 var n=[].filter.call(p.querySelectorAll('button,input,select,[role=slider]'),function(e){return e.offsetParent!==null}).length;return {h:Math.round(r.height),controls:n}})()"""
HIDE = """[].forEach.call(document.querySelectorAll('body *'),function(e){var p=getComputedStyle(e).position;if((p==='fixed'||p==='sticky')&&!e.contains(document.getElementById('slide')))e.style.visibility='hidden'})"""
with sync_playwright() as pw:
    b = pw.chromium.launch()
    for t in targets:
        ch, sid = t.split(':', 1)
        for theme in os.environ.get('FIG_THEMES', 'dark').split(','):
            for W, H, dev in ((1280, 900, 'desktop'), (390, 844, 'phone')):
                pg = b.new_page(viewport={'width': W, 'height': H}, color_scheme=theme)
                pg.route(re.compile(r'^https?://'), lambda r: r.abort())
                errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
                pg.goto(URL); pg.evaluate("localStorage.clear();localStorage.setItem('u1:prefs',JSON.stringify({theme:'%s'}))" % theme)
                pg.goto(URL + '#' + ch + '-' + sid); pg.reload(); pg.wait_for_timeout(700)
                pg.evaluate(HIDE)
                m = pg.evaluate(MEASURE)
                sw = pg.evaluate('document.documentElement.scrollWidth')
                pg.query_selector('#slide').screenshot(path=os.path.join(OUT, f'{ch}-{sid}-{tag}-{theme}-{dev}.png'))
                if True: print(t, theme, dev, m, 'overflow' if sw > W else '', errs or '')
                elif errs: print(t, dev, theme, errs)
                pg.close()
    b.close()
