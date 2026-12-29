"""Theme toggle (build first: python -P tools/build.py ics343). Must print  ERRORS [].
usage: python -P tests/test_theme.py [--shots]
  - with no saved choice the page follows the system (dark and light colour schemes), and the button's pressed state says so
  - a tap flips data-theme, the page colours, the button state and saves u1:prefs.theme; a second tap flips back
  - the choice survives a reload and is on <html> before the first paint (checked in the first animation frame, before boot)
  - with prefers-reduced-motion the switch is instant (no view transition class left behind)
  - phone: the button is reachable (top bar, or the contents sheet below 420 px) and 44 px
  - --shots: the toggle in both themes, desktop and phone, and three slides with diagrams in light and dark -> design/ux/theme/"""
import os, re, sys
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URL = 'file:///' + os.path.join(R, '_build', 'ics343', 'index.html').replace('\\', '/')
SHOTS = os.path.join(R, 'design', 'ux', 'theme')
errs = []
def bad(*a): errs.append(a)
FIRST = """window.__first=null;requestAnimationFrame(function(){window.__first=document.documentElement.getAttribute('data-theme')+'|'+getComputedStyle(document.body||document.documentElement).backgroundColor})"""
def bg(pg): return pg.evaluate("getComputedStyle(document.body).backgroundColor")
def state(pg): return pg.evaluate("[document.documentElement.getAttribute('data-theme'),document.getElementById('themeBtn').getAttribute('aria-pressed'),(JSON.parse(localStorage.getItem('u1:prefs')||'{}')).theme||null]")

with sync_playwright() as p:
    b = p.chromium.launch()
    for scheme in ('dark', 'light'):
        ctx = b.new_context(viewport={'width': 1180, 'height': 820}, color_scheme=scheme)
        ctx.add_init_script(FIRST)
        pg = ctx.new_page(); pg.route(re.compile(r'^https?://'), lambda r: r.abort())
        pg.on('pageerror', lambda e: errs.append(('pageerror', str(e)[:200])))
        pg.goto(URL); pg.wait_for_timeout(200); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_timeout(500)
        st = state(pg)
        if st != [None, 'true' if scheme == 'dark' else 'false', None]: bad('system default', scheme, st)
        b0 = bg(pg)
        pg.click('#themeBtn'); pg.wait_for_timeout(1600)
        want = 'light' if scheme == 'dark' else 'dark'
        st = state(pg)
        if st != [want, 'true' if want == 'dark' else 'false', want]: bad('after one tap', scheme, st)
        if bg(pg) == b0: bad('page colour did not change', scheme, b0)
        if pg.evaluate("document.documentElement.classList.contains('u1-vt')||document.documentElement.classList.contains('u1-fade')"): bad('transition class left behind', scheme)
        pg.reload(); pg.wait_for_timeout(500)
        first = pg.evaluate('window.__first') or ''
        if not first.startswith(want + '|'): bad('saved theme not applied before first paint', scheme, first)
        if state(pg)[0] != want: bad('theme lost on reload', scheme, state(pg))
        pg.click('#themeBtn'); pg.wait_for_timeout(1600)
        if state(pg)[0] != scheme: bad('second tap did not flip back', scheme, state(pg))
        ctx.close()
    # no View Transitions API (as inside Claude's frame): the disc wipe runs, the theme flips, the disc goes away
    ctx = b.new_context(viewport={'width': 1180, 'height': 820}, color_scheme='dark')
    ctx.add_init_script("try{delete Document.prototype.startViewTransition}catch(e){}")
    pg = ctx.new_page(); pg.goto(URL); pg.wait_for_timeout(200); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_timeout(500)
    pg.click('#themeBtn'); pg.wait_for_timeout(200)
    if not pg.locator('.u1-wipe').count(): bad('no disc wipe without the View Transitions API')
    if '--shots' in sys.argv: os.makedirs(SHOTS, exist_ok=True); pg.screenshot(path=os.path.join(SHOTS, 'wipe-midway-no-vt.png'))
    pg.wait_for_timeout(1400)
    if state(pg)[0] != 'light' or pg.locator('.u1-wipe').count(): bad('wipe did not finish', state(pg))
    ctx.close()
    # reduced motion: instant, nothing left behind
    ctx = b.new_context(viewport={'width': 1180, 'height': 820}, color_scheme='dark', reduced_motion='reduce')
    pg = ctx.new_page(); pg.goto(URL); pg.wait_for_timeout(200); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_timeout(400)
    pg.click('#themeBtn'); pg.wait_for_timeout(30)
    if state(pg)[0] != 'light' or pg.evaluate("document.documentElement.classList.contains('u1-vt')"): bad('reduced motion switch', state(pg))
    ctx.close()
    # phone: reachable and 44 px
    for W in (390, 360):
        ctx = b.new_context(viewport={'width': W, 'height': 844}, color_scheme='dark', has_touch=True, is_mobile=True)
        pg = ctx.new_page(); pg.goto(URL); pg.wait_for_timeout(200); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_timeout(400)
        btn = '#themeBtn'
        if not pg.is_visible(btn):
            pg.click('#openContents'); pg.wait_for_timeout(200); btn = '#themeBtn2'
        if not pg.is_visible(btn): bad('no theme button on the phone', W); ctx.close(); continue
        box = pg.locator(btn).bounding_box()
        if box['width'] < 43.5 or box['height'] < 43.5: bad('phone theme button too small', W, box)
        if pg.evaluate('document.documentElement.scrollWidth') > W: bad('overflow', W)
        pg.click(btn); pg.wait_for_timeout(1600)
        if state(pg)[0] != 'light': bad('phone flip', W, state(pg))
        ctx.close()
    if '--shots' in sys.argv:
        os.makedirs(SHOTS, exist_ok=True)
        for tag, W, H in (('desk', 1280, 860), ('phone', 390, 844)):
            for th in ('dark', 'light'):
                ctx = b.new_context(viewport={'width': W, 'height': H}, color_scheme='dark', has_touch=W < 900, is_mobile=W < 900)
                pg = ctx.new_page(); pg.goto(URL + '#ch4'); pg.wait_for_timeout(200)
                pg.evaluate(f"localStorage.clear();localStorage.setItem('u1:prefs',JSON.stringify({{theme:'{th}'}}))"); pg.reload(); pg.wait_for_timeout(900)
                pg.evaluate("document.querySelectorAll('.toast').forEach(function(t){t.remove()})")
                pg.screenshot(path=os.path.join(SHOTS, f'toggle-{tag}-{th}.png'), clip={'x': 0, 'y': 0, 'width': W, 'height': 140 if W < 900 else 80})
                # three slides with diagrams: the first slides with a .dg figure or an svg in a panel, one per chapter
                ks = pg.evaluate("""(function(){var u=__u1,o=[];u.CH.forEach(function(c){for(var k=c.first+2;k<=c.last;k++){var s=u.S[k];if((s.dg||/<svg|class="dg|panel/.test(s.b||''))&&!s.q){o.push(k);break}}});return o})()""")
                for n, k in enumerate(ks[:3]):
                    pg.evaluate(f'__u1.go({k})'); pg.wait_for_timeout(700)
                    pg.screenshot(path=os.path.join(SHOTS, f'slide{n + 1}-{tag}-{th}.png'), full_page=True)
                ctx.close()
        # the reveal mid-way (desktop, dark to light)
        ctx = b.new_context(viewport={'width': 1280, 'height': 860}, color_scheme='dark')
        pg = ctx.new_page(); pg.goto(URL + '#ch4'); pg.wait_for_timeout(200); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_timeout(900)
        pg.evaluate("document.querySelectorAll('.toast').forEach(function(t){t.remove()})")
        pg.click('#themeBtn'); pg.wait_for_timeout(260); pg.screenshot(path=os.path.join(SHOTS, 'reveal-midway-desk.png'))
        ctx.close()
    b.close()
print('ERRORS', errs)
