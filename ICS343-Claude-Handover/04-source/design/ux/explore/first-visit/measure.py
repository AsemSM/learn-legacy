"""Measures the three first-visit tasks in the live build and in the prototype flows (desktop 1280x860, phone 390x844).
Counts clicks (taps) and screens (distinct views, start included), plus scrolls needed to bring the target into view.
Also counts what is on the first screen and checks touch targets >= 44px on phone. Writes measure.json and prints a table."""
import json, pathlib
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).parent; PROTO = HERE / 'proto'
BUILD = (HERE / '../../../../_build/ics343/index.html').resolve().as_uri()

VIS = """()=>{const out=[];for(const e of document.querySelectorAll('a,button,input,textarea,select,[role=button],[onclick]')){
 if(e.closest('[hidden]'))continue;const r=e.getBoundingClientRect(),s=getComputedStyle(e);
 if(r.width<1||r.height<1||s.visibility==='hidden'||s.display==='none'||r.bottom<=0||r.top>=innerHeight||r.right<=0||r.left>=innerWidth)continue;
 if(e.parentElement&&e.parentElement.closest('button,a,[onclick]'))continue;
 out.push({t:(e.innerText||e.placeholder||e.getAttribute('aria-label')||'').trim().slice(0,40),w:Math.round(r.width),h:Math.round(r.height)})}return out}"""
WORDS = """()=>{let n=0;const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let t;while(t=w.nextNode()){const p=t.parentElement;if(!p||p.closest('[hidden],script,style'))continue;
 const r=p.getBoundingClientRect(),s=getComputedStyle(p);if(r.width<1||r.bottom<=0||r.top>=innerHeight||s.visibility==='hidden')continue;n+=t.textContent.trim().split(/\\s+/).filter(Boolean).length}return n}"""

def ctx_for(b, phone):
    return b.new_context(viewport={'width': 390, 'height': 844} if phone else {'width': 1280, 'height': 860}, is_mobile=phone, has_touch=phone)

class Run:
    def __init__(s, pg): s.pg, s.clicks, s.screens, s.scrolls = pg, 0, 1, 0
    def tap(s, loc, new_screen=True):
        loc = loc.first
        r = loc.bounding_box(); vh = s.pg.viewport_size['height']
        if r and (r['y'] + r['height'] > vh or r['y'] < 0): s.scrolls += 1
        loc.click(); s.pg.wait_for_timeout(900); s.clicks += 1; s.screens += int(new_screen)

def proto(name, phone): return (PROTO / f"{name}{'.m' if phone else ''}.html").as_uri()

def check_ch4(pg): return 'Local Area Networks' in pg.inner_text('body')[:3000] or 'ch4' in pg.url
def check_ch6(pg): return 'Connecting Devices and VLANs' in pg.inner_text('body')[:3000]

def flows(phone):
    F = {}
    # ---- current build ----
    def b_t1(pg):
        r = Run(pg); pg.goto(BUILD); pg.wait_for_timeout(1500)
        if phone: r.tap(pg.locator('#openContents'), False); r.tap(pg.locator('#sheet [data-home]'))
        else: r.tap(pg.locator('#crumbBtn'))
        r.tap(pg.locator('.u1-chc[aria-label="Chapter 4"] .u1-chm')); return r, check_ch4(pg)
    def b_t2(pg):
        r = Run(pg); pg.goto(BUILD); pg.wait_for_timeout(1500)
        if phone: r.tap(pg.locator('#openContents'), False); r.tap(pg.locator('#sheet [data-home]'))
        else: r.tap(pg.locator('#crumbBtn'))
        r.tap(pg.locator('.u1-chp[data-cpr="ch6"]')); return r, check_ch6(pg)
    def b_t3(pg):
        pg.goto(BUILD); pg.wait_for_timeout(1500)
        for _ in range(3): pg.click('#next'); pg.wait_for_timeout(300)
        want = pg.evaluate('location.hash'); r = Run(pg); pg.reload(); pg.wait_for_timeout(1500)
        ok1 = pg.evaluate('location.hash') == want
        pg.goto(BUILD.split('#')[0]); pg.wait_for_timeout(1500)  # bare link, no hash: boot resumes from storage
        return r, ok1 and pg.evaluate('location.hash') == want
    F['current'] = (b_t1, b_t2, b_t3)
    # ---- A: course page landing ----
    def a_t1(pg):
        pg.goto(proto('A-home', phone)); pg.wait_for_timeout(600); r = Run(pg)
        r.tap(pg.locator('.u1-chc[aria-label="Chapter 4"] .u1-chm')); return r, 'slide-ch4' in pg.url
    def a_t2(pg):
        pg.goto(proto('A-home', phone)); pg.wait_for_timeout(600); r = Run(pg)
        r.tap(pg.locator('.u1-chp[data-cpr="ch6"]')); return r, 'practice-ch6' in pg.url and check_ch6(pg)
    # ---- B: first slide + tip row ----
    def bb_t1(pg):
        pg.goto(proto('B-slide-ch3', phone)); pg.wait_for_timeout(600); r = Run(pg)
        r.tap(pg.locator('#fvCourse')); r.tap(pg.locator('.u1-chc[aria-label="Chapter 4"] .u1-chm')); return r, 'slide-ch4' in pg.url
    def bb_t2(pg):
        pg.goto(proto('B-slide-ch3', phone)); pg.wait_for_timeout(600); r = Run(pg)
        r.tap(pg.locator('#fvCourse')); r.tap(pg.locator('.u1-chp[data-cpr="ch6"]')); return r, 'practice-ch6' in pg.url
    F['A'] = (a_t1, a_t2, None); F['B'] = (bb_t1, bb_t2, None)
    return F

FIRST = {'current': None, 'A': 'A-home', 'B': 'B-slide-ch3'}
TOUCH_PAGES = ['A-home', 'B-slide-ch3', 'B-home', 'practice-ch6', 'review-empty', 'marked-empty', 'search-empty', 'tutor-outside',
               'base-review-empty', 'base-marked-empty']

res = {}
with sync_playwright() as p:
    b = p.chromium.launch()
    for phone in [False, True]:
        dev = 'phone' if phone else 'desk'
        for fam, fs in flows(phone).items():
            row = {}
            for k, f in enumerate(fs):
                if f is None:
                    row[f'T{k+1}'] = {'clicks': 0, 'screens': 1, 'scrolls': 0, 'ok': 'by rule: same boot resume as the build'}; continue
                c = ctx_for(b, phone); pg = c.new_page(); r, ok = f(pg)
                row[f'T{k+1}'] = {'clicks': r.clicks, 'screens': r.screens, 'scrolls': r.scrolls, 'ok': ok}; c.close()
            c = ctx_for(b, phone); pg = c.new_page()
            pg.goto(BUILD if FIRST[fam] is None else proto(FIRST[fam], phone)); pg.wait_for_timeout(1500)
            v = pg.evaluate(VIS); row['first'] = {'controls': len(v), 'words': pg.evaluate(WORDS),
                                                  'small': [x for x in v if x['h'] < 44 or x['w'] < 44] if phone else None}
            c.close(); res[f'{fam}-{dev}'] = row
    # touch targets on phone across every new page and the current screens
    tt = {}
    c = ctx_for(b, True); pg = c.new_page()
    for n in TOUCH_PAGES:
        pg.goto(proto(n, True)); pg.wait_for_timeout(500); v = pg.evaluate(VIS)
        tt[n] = {'controls': len(v), 'under44': [x for x in v if x['h'] < 44 or x['w'] < 44]}
    for n, h in [('live:first', ''), ('live:home', '#home'), ('live:practice-ch6', '#practice-ch6')]:
        pg.goto(BUILD + h); pg.wait_for_timeout(1500); v = pg.evaluate(VIS)
        tt[n] = {'controls': len(v), 'under44': [x for x in v if x['h'] < 44 or x['w'] < 44]}
    c.close(); b.close()
res['touch'] = tt
(HERE / 'measure.json').write_text(json.dumps(res, indent=1), encoding='utf-8')
for k, row in res.items():
    if k == 'touch': continue
    print(k, ' | '.join(f"{t}: {row[t]['clicks']}c/{row[t]['screens']}s/{row[t]['scrolls']}sc ok={row[t]['ok']}" for t in ['T1', 'T2', 'T3']),
          '| first:', row['first']['controls'], 'controls', row['first']['words'], 'words', '' if row['first']['small'] is None else f"small={len(row['first']['small'])}")
for n, x in tt.items(): print('touch', n, x['controls'], 'under44:', [(y['t'], y['w'], y['h']) for y in x['under44']])
