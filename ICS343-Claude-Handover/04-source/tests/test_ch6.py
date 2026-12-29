"""Chapter 6 inside the combined course (build first: python -P tools/build.py ics343). Must print  ERRORS [].
usage: python -P tests/test_ch6.py [course.html]     (default _build/ics343/index.html)
Clicks through every Ch6 slide at 390 and 1180 px pressing many Ch6 controls per slide (no page errors, no sideways
overflow), then checks the switch-learning model (forward after learning), the spanning tree model (a cut link
unblocks another) and screenshots the VLAN model.
Until 2026-12-13 this ran on the standalone Ch6 deck from build_all.py (now in 07-backups/2026-12-13-legacy-build/)."""
import os, sys, re
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS = os.path.join(R, '_build', 'shots'); os.makedirs(SHOTS, exist_ok=True)
PATH = sys.argv[1] if len(sys.argv) > 1 else os.path.join(R, '_build', 'ics343', 'index.html')
URL = 'file:///' + os.path.abspath(PATH).replace('\\', '/')
CH = 'ch6'
errs = []
def open_chapter(pg):
    pg.goto(URL); pg.wait_for_timeout(200); pg.evaluate('localStorage.clear()')
    pg.goto(URL + '#' + CH); pg.reload(); pg.wait_for_timeout(400)
def chapter_of(pg): return pg.evaluate('(()=>{var u=window.__u1;return u.S[u.cur()].ch})()')
with sync_playwright() as p:
    b = p.chromium.launch()
    for W, H in ((390, 844), (1180, 820)):
        pg = b.new_page(viewport={'width': W, 'height': H})
        pg.route(re.compile(r'^https?://'), lambda r: r.abort())
        pg.on('pageerror', lambda e, W=W: errs.append(f'{W}: {e}'))
        open_chapter(pg)
        if chapter_of(pg) != CH: errs.append(f'{W}: #{CH} did not open {CH} (got {chapter_of(pg)})')
        n = int(pg.inner_text('#pnum').split('/')[1])
        for k in range(n):
            for sel in ['[data-a=step]', '[data-q]', '[data-go]', '.choice button', '[data-a=chk]', '.opt', '[data-n]', '[data-l]', '[data-k]', '[data-new]', '[data-x]', '[data-m=sw]', '[data-tap]', '[data-p]', '[data-set=one]', '[data-dst=net]', '[data-rule=mac]', '[data-ev=move]', '[data-yv="1"]', '[data-w=post]']:
                el = pg.query_selector('#slide ' + sel)
                if el:
                    try: el.click(timeout=600)
                    except Exception: pass
            sw = pg.evaluate('document.documentElement.scrollWidth')
            if sw > W: errs.append(f'{W}: overflow slide {k + 1}: {sw}')
            if chapter_of(pg) != CH: errs.append(f'{W}: slide {k + 1} left the chapter'); break
            if k == n - 1: break
            pg.click('#next')
        print(W, n)
        pg.close()
    pg = b.new_page(viewport={'width': 1180, 'height': 1000})
    pg.route(re.compile(r'^https?://'), lambda r: r.abort())
    open_chapter(pg)
    for t, name in (('Watch the table fill', 'bethe'), ('Move the root, cut a cable', 'stp'), ('A VLAN = a broadcast domain', 'vlan')):
        pg.fill('#find', t.split()[-1]); pg.wait_for_timeout(150); pg.click('.side >> text=' + t)
        try:
            if name == 'bethe':
                # worked solution of slide 17 (complete on load): frame 2, B>A, is forwarded on port 1 only
                if 'port 1 only' not in pg.inner_text('#slide .sm > :nth-child(2)'): errs.append('switch figure: B>A not forwarded on port 1')
                pg.click('#slide .sm > :nth-child(2)')
            if name == 'stp':
                pg.click('#slide [data-l="S1-S3"]', force=True); pg.wait_for_timeout(100)
                if 'was blocking' not in pg.inner_text('#slide [data-m]'): errs.append('spanning tree model: cutting S1-S3 did not unblock a link')
            if name == 'vlan': pg.click('#slide [data-k="3"]')
        except Exception as e: errs.append(f'{name}: {str(e)[:200]}')
        pg.wait_for_timeout(200); pg.screenshot(path=os.path.join(SHOTS, f'{name}.png'), full_page=True)
    b.close()
print('ERRORS', errs)
