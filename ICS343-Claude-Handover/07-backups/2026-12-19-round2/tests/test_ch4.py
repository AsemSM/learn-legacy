"""Chapter 4 inside the combined course (build first: python -P tools/build.py ics343). Must print  ERRORS [].
usage: python -P tests/test_ch4.py [course.html]     (default _build/ics343/index.html)
Clicks through every Ch4 slide at 390 and 1180 px pressing many Ch4 controls per slide (no page errors, no sideways
overflow), opens the tutor on the last slide, and screenshots the collision and Manchester models.
Until 2026-12-13 this ran on the standalone Ch4 deck from build_all.py (now in 07-backups/2026-12-13-legacy-build/)."""
import os, sys, re
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS = os.path.join(R, '_build', 'shots'); os.makedirs(SHOTS, exist_ok=True)
PATH = sys.argv[1] if len(sys.argv) > 1 else os.path.join(R, '_build', 'ics343', 'index.html')
URL = 'file:///' + os.path.abspath(PATH).replace('\\', '/')
CH = 'ch4'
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
            for sel in ['[data-a=step]', '.choice button', '[data-a=chk]', '.opt', '[data-l=c]', '[data-l=d]', '[data-p]', '[data-pa]', '[data-flip]', '[data-cut]', '[data-m=half]', '[data-fv]', '.mw-bits button', '.dm-ch button', '[data-pe]']:
                el = pg.query_selector('#slide ' + sel)
                if el and el.is_enabled():
                    try: el.click(timeout=800)
                    except Exception: pass
            sw = pg.evaluate('document.documentElement.scrollWidth')
            if sw > W: errs.append(f'{W}: overflow on slide {k + 1}: {sw}')
            if chapter_of(pg) != CH: errs.append(f'{W}: slide {k + 1} left the chapter'); break
            if k == n - 1: break
            pg.click('#next')
        pg.click('#tutorBtn'); pg.wait_for_timeout(300)
        note = pg.inner_text('#tNote')
        if W == 1180: pg.screenshot(path=os.path.join(SHOTS, 'finish.png'))
        print(W, n, 'tutor note:', note[:80])
        pg.click('#tClose')
        pg.close()
    pg = b.new_page(viewport={'width': 1180, 'height': 900})
    pg.route(re.compile(r'^https?://'), lambda r: r.abort())
    open_chapter(pg)
    pg.fill('#find', 'collision'); pg.wait_for_timeout(200)
    pg.click('#side >> text=Can A hear the collision?')
    pg.focus('#slide [data-grip]'); [pg.keyboard.press('ArrowRight') for _ in range(3)]; pg.wait_for_timeout(100)   # drag B past dmax (5720 m)
    if 'never hears' not in (pg.get_attribute('#slide [data-grip]', 'aria-valuetext') or ''): errs.append('collision figure: B past dmax should mean A never hears the collision')
    pg.screenshot(path=os.path.join(SHOTS, 'centerpiece.png'), full_page=True)
    pg.fill('#find', 'signal'); pg.wait_for_timeout(200)
    pg.click('#side >> text=The clock is hidden inside the signal')
    pg.screenshot(path=os.path.join(SHOTS, 'manchester.png'), full_page=True)
    b.close()
print('ERRORS', errs)
