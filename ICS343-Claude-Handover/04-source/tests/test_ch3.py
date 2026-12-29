"""One chapter of the combined course, clicked through slide by slide. Must print  ERRORS [].
usage: python -P tests/test_ch3.py [chapter] [course.html]     (defaults: ch3, _build/ics343/index.html; build first)
Opens #<chapter>, presses the first of many common controls on every slide of that chapter at 390 and 1180 px and
reports page errors and sideways overflow. Works for any chapter id (ch3, ch4, ch6, ...).
Until 2026-12-13 this ran on the standalone Ch3 deck from build_all.py (now in 07-backups/2026-12-13-legacy-build/)."""
import os, sys, re
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
args = sys.argv[1:]
CH = next((a for a in args if re.match(r'^[a-z][a-z0-9]*$', a)), 'ch3')
PATH = next((a for a in args if a.lower().endswith('.html')), os.path.join(R, '_build', 'ics343', 'index.html'))
URL = 'file:///' + os.path.abspath(PATH).replace('\\', '/')
errs = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for W, H in ((390, 844), (1180, 820)):
        pg = b.new_page(viewport={'width': W, 'height': H})
        pg.route(re.compile(r'^https?://'), lambda r: r.abort())
        pg.on('pageerror', lambda e, W=W: errs.append(f'{W}: {e}'))
        pg.goto(URL); pg.wait_for_timeout(200); pg.evaluate('localStorage.clear()')
        pg.goto(URL + '#' + CH); pg.reload(); pg.wait_for_timeout(400)
        def ch_now(): return pg.evaluate('(()=>{var u=window.__u1;return u.S[u.cur()].ch})()')
        if ch_now() != CH: errs.append(f'{W}: #{CH} did not open {CH} (got {ch_now()})')
        n = int(pg.inner_text('#pnum').split('/')[1])
        for k in range(n):
            for sel in ['[data-a=step]', '[data-q]', '[data-go]', '.choice button', '[data-a=chk]', '.opt', '[data-n]', '[data-l]', '[data-k]', '[data-new]', '[data-x]', '[data-m=sw]']:
                el = pg.query_selector('#slide ' + sel)
                if el:
                    try: el.click(timeout=600)
                    except Exception: pass
            sw = pg.evaluate('document.documentElement.scrollWidth')
            if sw > W: errs.append(f'{W}: overflow slide {k + 1}: {sw}')
            if ch_now() != CH: errs.append(f'{W}: slide {k + 1} left the chapter'); break
            if k == n - 1: break
            pg.click('#next')
        print(CH, W, n)
        pg.close()
    b.close()
print('ERRORS', errs)
