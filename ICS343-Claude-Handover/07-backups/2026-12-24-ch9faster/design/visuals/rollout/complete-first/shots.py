"""Screenshots of four step-through figures (complete-first stepPlayer, task 7 phase 1).
usage: python -P design/visuals/rollout/complete-first/shots.py before|after [page.html]
Opens each figure's slide cold (no clicks) at 1180 and 390 px and saves <label>-<hook>-<width>.png next to this file."""
import os, sys, re
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
R = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
label = sys.argv[1] if len(sys.argv) > 1 else 'after'
PATH = sys.argv[2] if len(sys.argv) > 2 else os.path.join(R, '_build', 'ics343', 'index.html')
URL = 'file:///' + os.path.abspath(PATH).replace('\\', '/')
FIGS = [('ch3', 'm1_sw'), ('ch3', 'm2_enc'), ('ch4', 'arp'), ('ch6', 'stpsteps')]
with sync_playwright() as p:
    b = p.chromium.launch()
    for W, H in ((1180, 900), (390, 844)):
        pg = b.new_page(viewport={'width': W, 'height': H}, color_scheme='light')
        pg.route(re.compile(r'^https?://'), lambda r: r.abort())
        pg.goto(URL); pg.wait_for_timeout(200); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_timeout(400)
        for ch, hook in FIGS:
            k = pg.evaluate(f'(()=>{{var u=window.__u1;for(var k=0;k<u.S.length;k++)if(u.S[k].ch==="{ch}"&&u.S[k].after==="{ch}:{hook}")return k;return -1}})()')
            if k < 0: print('not found', ch, hook); continue
            pg.evaluate(f'window.__u1.go({k})'); pg.wait_for_timeout(350)
            pg.add_style_tag(content='.top,.nav,.try-cue{visibility:hidden!important}'); el = pg.locator('#slide .panel').first if pg.locator('#slide .panel').count() else pg.locator('#slide')
            el.screenshot(path=os.path.join(HERE, f'{label}-{hook}-{W}.png'))
            print('shot', label, hook, W)
        pg.close()
    b.close()
