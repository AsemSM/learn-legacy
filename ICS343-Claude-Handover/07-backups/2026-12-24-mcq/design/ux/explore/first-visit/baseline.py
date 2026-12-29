"""Baseline: the live build as a brand-new student sees it (localStorage empty).
Screens x 2 viewports x 2 schemes into shots/base-*.png, plus a text dump of the first screen."""
import pathlib, json
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).parent
BUILD = (HERE / '../../../../_build/ics343/index.html').resolve().as_uri()
OUT = HERE / 'shots'; OUT.mkdir(exist_ok=True)

def fresh(b, w, h, scheme):
    ctx = b.new_context(viewport={'width': w, 'height': h}, color_scheme=scheme, is_mobile=w < 600, has_touch=w < 600)
    return ctx, ctx.new_page()

def settle(pg, ms=900):
    pg.wait_for_timeout(ms)

def screens(pg, w):
    yield 'first', lambda: None
    def home():
        pg.goto(BUILD + '#home'); settle(pg)
    yield 'home', home
    def prac():
        pg.goto(BUILD + '#practice-ch6'); settle(pg)
    yield 'practice', prac
    def sec():
        pg.goto(BUILD + '#practice-ch6'); settle(pg)
        pg.locator('[data-osec]').first.click(); settle(pg)
    yield 'section', sec
    def filt():
        pg.goto(BUILD + '#practice-ch6'); settle(pg)
        pg.locator('[data-osec]').first.click(); settle(pg)
        c = pg.locator('.qp-filters [data-f="todo"]')
        if c.count(): c.first.click(); settle(pg)
        # force an empty filtered list via the hidden route: marked, through qbank state
        pg.evaluate("""()=>{const b=[...document.querySelectorAll('.qp-filters [data-f]')].map(x=>x.dataset.f);window.__fl=b}""")
    yield 'filter', filt
    def tutor():
        pg.goto(BUILD); settle(pg)
        pg.locator('#tutorBtn').first.click(force=True); settle(pg)
    yield 'tutor', tutor
    def search():
        pg.goto(BUILD); settle(pg)
        if w < 900:
            pg.locator('#openContents').click(); settle(pg, 500)
            inp = pg.locator('#find2')
        else:
            inp = pg.locator('#find')
        inp.fill('zzqx bluetooth'); settle(pg, 600)
    yield 'search', search

with sync_playwright() as p:
    b = p.chromium.launch()
    dump = {}
    for scheme in ['dark', 'light']:
        for tag, w, h in [('desk', 1280, 860), ('phone', 390, 844)]:
            for name, act in screens(None, w):
                ctx, pg = fresh(b, w, h, scheme)
                pg.goto(BUILD); settle(pg, 1200)
                # rebind closures to this page
                act = dict(screens(pg, w))[name]
                try:
                    act()
                except Exception as e:
                    print('ERR', name, tag, scheme, e)
                pg.screenshot(path=str(OUT / f'base-{name}-{tag}-{scheme}.png'))
                if scheme == 'dark':
                    dump[f'{name}-{tag}'] = {'hash': pg.evaluate('location.hash'),
                        'text': pg.evaluate("document.body.innerText.slice(0,1500)")}
                ctx.close()
    (HERE / 'baseline-dump.json').write_text(json.dumps(dump, indent=1), encoding='utf-8')
    b.close()
print('ok')
