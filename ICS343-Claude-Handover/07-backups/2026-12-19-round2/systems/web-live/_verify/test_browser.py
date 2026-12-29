"""Browser check of the web-live demo (courses/webdemo1): every panel runs, no deck console errors, React renders after
the CDN loads, 390 px phone has no horizontal overflow, dark theme readable.
usage: python -P systems/web-live/_verify/test_browser.py [path/to/webdemo1.html] [--shots DIR]"""
import os, sys, re, json
sys.stdout.reconfigure(encoding='utf-8')
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
args = sys.argv[1:]
PATH = next((a for a in args if a.endswith('.html')), os.path.join(R, '..', '08-publish', 'webdemo1.html'))
SHOTS = args[args.index('--shots') + 1] if '--shots' in args else None
URL = 'file:///' + os.path.abspath(PATH).replace('\\', '/')
errs, notes = [], []
def ok(c, m):
    (notes if c else errs).append(('ok   ' if c else 'FAIL ') + m); print(('ok   ' if c else 'FAIL ') + m[:400], flush=True)
def slide_index(pg, sid):
    return pg.evaluate("id=>window.__u1.S.findIndex(s=>s.id===id)", sid)
def frame_of(pg, host_sel, n=0):
    el = pg.query_selector_all(host_sel + ' iframe.wl-frame:not(.wl-old)')
    return el[n].content_frame() if len(el) > n else None
def wait_text(fn, want, ms=15000, pg=None):
    import time
    t = time.time()
    while time.time() - t < ms / 1000:
        try:
            v = fn()
            if v and (want in v if isinstance(want, str) else want(v)): return v
        except Exception as e: v = str(e)
        pg.wait_for_timeout(150)
    return v
with sync_playwright() as p:
    b = p.chromium.launch()
    for theme in ('light', 'dark'):
        ctx = b.new_context(viewport={'width': 1180, 'height': 820}, color_scheme=theme)
        pg = ctx.new_page()
        deck_errs = []
        pg.on('pageerror', lambda e: deck_errs.append('pageerror: ' + str(e)))
        pg.on('console', lambda m: deck_errs.append('console.' + m.type + ': ' + m.text) if m.type == 'error' and not m.location.get('url', '').startswith('about:srcdoc') else None)
        pg.goto(URL); pg.wait_for_timeout(400)
        pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_timeout(400)
        def go(sid):
            pg.evaluate(f"window.__u1.go({slide_index(pg, sid)})"); pg.wait_for_timeout(500)
        # 1. js + guess
        go('js-guess')
        ok(pg.query_selector('#ch1-js .wl-guess') is not None, f'[{theme}] js panel opens on the guess')
        pg.click('#ch1-js .wl-gc button:nth-child(1)')
        con = wait_text(lambda: pg.inner_text('#ch1-js .wl-con'), 'NaN', pg=pg)
        ok('(3) [1, NaN, NaN]' in con, f'[{theme}] js prints (3) [1, NaN, NaN]: {con!r}')
        pg.wait_for_timeout(400)
        ok('You guessed' in pg.inner_text('#ch1-js .wl-yg') and 'Not quite' in pg.inner_text('#ch1-js .wl-verdict') and pg.is_visible('#ch1-js .wl-yg'), f'[{theme}] guess shown beside the result')
        if SHOTS: pg.screenshot(path=os.path.join(SHOTS, f'{theme}-js.png'))
        # 1b. rows
        go('rows-equality')
        rr = wait_text(lambda: pg.inner_text('#ch1-rows .wl-rows'), lambda v: v.count('→') == 6, pg=pg)
        ok('→ false' in rr and rr.count('→ true') == 4, f'[{theme}] rows show each result: {rr!r}')
        # 1c. sequence form
        go('sequence-only')
        sq = wait_text(lambda: pg.inner_text('#ch1-seq .wl-seq'), '201 Created', pg=pg)
        ok('POST /api/messages' in sq and 'Message.create' in sq, f'[{theme}] sequence form draws the POST: {sq[:160]!r}')
        ok('wl-lit' in (pg.get_attribute('#slide .wl-link[data-wl="msg:1"]', 'class') or ''), f'[{theme}] newest request lights its sentence (msg:1)')
        dbt = pg.inner_text('#ch1-seq .wl-db')
        ok('"Welcome"' in dbt and '"Hello"' in dbt and '2 documents' in dbt, f'[{theme}] database view shows the seeded and the posted document: {dbt[:120]!r}')
        pg.hover('#slide .wl-link[data-wl="line:server.js:14"]', position={'x': 4, 'y': 6}); pg.wait_for_timeout(200)
        ok(pg.query_selector('#ch1-seq .wl-l.hl[data-ln="14"]') is not None and pg.is_visible('#ch1-seq .wl-l.hl[data-ln="14"]'), f'[{theme}] linked prose opens the folded code at line 14')
        pg.mouse.move(5, 5); pg.wait_for_timeout(150)
        pg.select_option('#ch1-seq select.wl-req', '1'); pg.wait_for_timeout(700)
        ok('400 Bad Request' in pg.inner_text('#ch1-seq .wl-seq'), f'[{theme}] sequence form: empty POST gives 400')
        # 2. dom + variants
        go('dom-variants')
        fr = None
        for _ in range(40):
            fr = frame_of(pg, '#ch1-dom')
            if fr:
                try:
                    if fr.evaluate('document.querySelectorAll("li").length') == 2: break
                except Exception: pass
            pg.wait_for_timeout(150)
        lis = fr.evaluate('[...document.querySelectorAll("li")].map(l=>l.textContent)') if fr else None
        ok(lis == ['Milk', 'Bread'], f'[{theme}] dom with [0] removes Eggs: {lis}')
        pg.select_option('#ch1-dom select.wl-var', '1'); pg.wait_for_timeout(1200)
        fr = frame_of(pg, '#ch1-dom')
        lis = fr.evaluate('[...document.querySelectorAll("li")].map(l=>l.textContent)') if fr else None
        con = pg.inner_text('#ch1-dom .wl-con')
        ok(lis == ['Milk', 'Eggs', 'Bread'] and "Cannot read properties of undefined (reading '1')" in con, f'[{theme}] dom without [0]: list {lis}, console {con[:120]!r}')
        if SHOTS: pg.screenshot(path=os.path.join(SHOTS, f'{theme}-dom.png'))
        # 3. react, editable
        go('react-counter')
        txt = None
        for _ in range(100):
            fr = frame_of(pg, '#ch1-react')
            try:
                txt = fr.evaluate('document.body.innerText') if fr else None
                if txt and 'You clicked 0 times' in txt: break
            except Exception: pass
            pg.wait_for_timeout(200)
        ok(txt and 'You clicked 0 times' in txt, f'[{theme}] react renders after the CDN loads: {txt!r}')
        if fr:
            fr.click('button'); fr.click('button'); pg.wait_for_timeout(300)
            ok('You clicked 2 times' in fr.evaluate('document.body.innerText'), f'[{theme}] react counter counts clicks')
        pg.click('#slide .wl-link[data-wl="act:click button"]'); pg.wait_for_timeout(400)
        ok('You clicked 3 times' in fr.evaluate('document.body.innerText'), f'[{theme}] linked prose act:click clicks the button')
        pg.hover('#slide .wl-link[data-wl="line:4"]', position={'x': 4, 'y': 6}); pg.wait_for_timeout(150)
        ok(pg.query_selector('#ch1-react .wl-l.hl[data-ln="4"]') is not None, f'[{theme}] linked prose line:4 marks line 4 on hover')
        pg.mouse.move(5, 5); pg.wait_for_timeout(150)
        pg.click('#slide .wl-link[data-wl="step:3"]'); pg.wait_for_timeout(200)
        ok('Step 3 of 3' in pg.inner_text('#ch1-react .wl-steps') and 'wl-lit' in (pg.get_attribute('#slide .wl-link[data-wl="step:3"]', 'class') or ''), f'[{theme}] linked prose step:3 jumps the steps and lights its sentence')
        pg.click('#ch1-react .wl-steps [data-a=whole]'); pg.wait_for_timeout(150)
        ta = pg.query_selector('#ch1-react textarea.wl-ta')
        ta.fill(ta.input_value().replace('count + 1', 'count + 5')); pg.click('#ch1-react .wl-run')
        for _ in range(60):
            fr = frame_of(pg, '#ch1-react')
            try:
                if fr and 'You clicked 0' in fr.evaluate('document.body.innerText'): break
            except Exception: pass
            pg.wait_for_timeout(200)
        fr.click('button'); pg.wait_for_timeout(300)
        ok('You clicked 5 times' in fr.evaluate('document.body.innerText'), f'[{theme}] edited code runs (count + 5)')
        pg.click('#ch1-react .sp-link[data-a=step]'); pg.wait_for_timeout(200); pg.click('#ch1-react .wl-steps [data-a=step]'); pg.wait_for_timeout(100)
        ok('wl-lit' in (pg.get_attribute('#slide .wl-link[data-wl="step:2"]', 'class') or ''), f'[{theme}] the active step lights its sentence'); pg.wait_for_timeout(200)
        ok('Step 2 of 3' in pg.inner_text('#ch1-react .wl-steps') and pg.query_selector('#ch1-react .wl-l.hl[data-ln="8"]') is not None and 'next value' in pg.inner_text('#ch1-react .wl-steps'), f'[{theme}] steps mark lines and show state')
        if SHOTS: pg.screenshot(path=os.path.join(SHOTS, f'{theme}-react.png'))
        # 4. server
        go('express-order')
        pg.wait_for_timeout(800)
        fr = frame_of(pg, '#ch1-server')
        body = fr.evaluate('document.body.innerText') if fr else ''
        ok('Hello, Express!' in body, f'[{theme}] server GET /hello renders: {body!r}')
        con = pg.inner_text('#ch1-server .wl-con')
        ok('Listening on port 3000' in con and 'Received a request for: /hello' in con, f'[{theme}] server console: {con!r}')
        pg.select_option('#ch1-server select.wl-req', '1'); pg.wait_for_timeout(500)
        fr = frame_of(pg, '#ch1-server'); body = fr.evaluate('document.body.innerText')
        ok('Cannot GET /goodbye' in body and '404' in pg.inner_text('#ch1-server .wl-pst'), f'[{theme}] 404 page: {body!r}')
        pg.select_option('#ch1-server select.wl-req', '0'); pg.wait_for_timeout(300)
        pg.select_option('#ch1-server select.wl-var', '1'); pg.wait_for_timeout(900)
        con = pg.inner_text('#ch1-server .wl-con')
        ok('Received a request' not in con, f'[{theme}] use() after get(): middleware never runs for /hello: {con!r}')
        pg.select_option('#ch1-server select.wl-var', '2'); pg.wait_for_timeout(900)
        pg.click('#ch1-server .wl-vnet summary'); net = pg.inner_text('#ch1-server .wl-net')
        ok('pending' in net, f'[{theme}] no next(): request pending: {net!r}')
        if SHOTS: pg.screenshot(path=os.path.join(SHOTS, f'{theme}-server.png'))
        # 5. booklet
        go('booklet')
        txt = ''
        for _ in range(100):
            fr = frame_of(pg, '#ch1-booklet')
            try:
                txt = fr.evaluate('document.body.innerText') if fr else ''
                if 'Final exam is on Sunday.' in txt: break
            except Exception: pass
            pg.wait_for_timeout(200)
        ok('Welcome to the board!' in txt and 'Final exam is on Sunday.' in txt, f'[{theme}] booklet lists seeded messages: {txt!r}')
        fr.fill('input', 'Hello from the test'); fr.click('button'); pg.wait_for_timeout(900)
        txt = fr.evaluate('document.body.innerText')
        ok('Hello from the test' in txt, f'[{theme}] booklet POST adds the message')
        if pg.is_visible('#ch1-booklet .wlb-tabs'): pg.click('#ch1-booklet .wlb-tab[data-v=seq]')
        seq = pg.inner_text('#ch1-booklet .wlb-seq')
        ok('GET /api/messages' in seq and 'POST /api/messages' in seq and 'Message.create' in seq and '201 Created' in seq, f'[{theme}] sequence diagram: {seq[:300]!r}')
        if pg.is_visible('#ch1-booklet .wlb-tabs'): pg.click('#ch1-booklet .wlb-tab[data-v=screen]')
        fr.click('button'); pg.wait_for_timeout(900)
        if pg.is_visible('#ch1-booklet .wlb-tabs'): pg.click('#ch1-booklet .wlb-tab[data-v=seq]')
        seq = pg.inner_text('#ch1-booklet .wlb-seq')
        ok('400 Bad Request' in seq, f'[{theme}] empty post gives 400 in the sequence')
        pg.click('#ch1-booklet .wlb-seq .wls-click .wls-hit >> nth=0', timeout=5000); pg.wait_for_timeout(200)
        ok(pg.inner_text('#ch1-booklet .wlb-file') != '' and pg.query_selector('#ch1-booklet .wl-l.hl') is not None, f'[{theme}] clicking a message opens its code line: {pg.inner_text("#ch1-booklet .wlb-file")}')
        if SHOTS: pg.screenshot(path=os.path.join(SHOTS, f'{theme}-booklet.png'), full_page=True)
        ok(not deck_errs, f'[{theme}] no deck console errors: {deck_errs[:5]}')
        # phone width
        pg.set_viewport_size({'width': 390, 'height': 800})
        for sid in ('js-guess', 'rows-equality', 'dom-variants', 'react-counter', 'express-order', 'sequence-only', 'booklet'):
            go(sid); pg.wait_for_timeout(1500)
            over = pg.evaluate("""(()=>{var W=document.documentElement.clientWidth,bad=[];document.querySelectorAll('#slide *').forEach(e=>{var r=e.getBoundingClientRect();if(r.width&&r.right>W+2){var sc=e.closest('.wl-ed,.wl-con,.wl-net,.wlb-seq,.wl-seq,.wl-tree');if(!sc||sc===e)bad.push((e.className&&e.className.baseVal!==undefined?e.className.baseVal:e.className)+' '+e.tagName+' '+Math.round(r.right))}});return {sw:document.documentElement.scrollWidth,W:W,bad:bad.slice(0,6)}})()""")
            ok(over['sw'] <= over['W'] + 1 and not over['bad'], f'[{theme}] 390 px {sid}: no horizontal overflow {over}')
            if SHOTS and sid in ('booklet', 'express-order'): pg.screenshot(path=os.path.join(SHOTS, f'{theme}-phone-{sid}.png'))
        ctx.close()
    b.close()
print('\n'.join(notes + errs))
print(f'{len(notes)} ok, {len(errs)} failed')
sys.exit(1 if errs else 0)
