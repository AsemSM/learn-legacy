"""Phase 2 checks on the combined course (build first: python tools/build.py ics343). Must print  ERRORS [].
usage: python -P tests/test_phase2.py
  - Practice home opens on the chapter being read; the chapter picker (All, one, several), section cards grouped by chapter
    under folding chapter headings
  - #mixed: 10 questions from the chosen chapters, untried / to-review first, round-robin across chapters and sections,
    shown in the strip; the home box turns into "Continue the mix"; the queue survives a reload
  - Practice rail and phone sheet: All chapters, then chapter > section > questions; the collapsed rail has no chapter squares
  - storage: qb / qbnav / tutor2 go through DB (DB.onset sees them), keys unchanged
  - phone and tablet: "All chapters" in the contents sheet opens the course page; a chapter card switches and offers the way back
  - no sideways overflow at 390, 820, 1180; screenshots _build/shots/p2-*.png"""
import os, re, json
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(R, '_build', 'ics343', 'index.html')
SHOTS = os.path.join(R, '_build', 'shots'); os.makedirs(SHOTS, exist_ok=True)
URL = 'file:///' + OUT.replace('\\', '/')
errs = []
def bad(*a): errs.append(a)

def page(b, W, H=None):
    H = H or (844 if W < 600 else 1180 if W < 900 else 820)
    pg = b.new_page(viewport={'width': W, 'height': H}, color_scheme='dark', has_touch=(W < 900))
    pg.route(re.compile(r'^https?://'), lambda r: r.abort())
    pg.on('pageerror', lambda e, W=W: errs.append(('pageerror', W, str(e)[:300])))
    return pg
def fresh(pg, h=''):
    pg.goto(URL); pg.wait_for_timeout(200); pg.evaluate('localStorage.clear()'); pg.goto(URL + h); pg.reload(); pg.wait_for_timeout(500)
def shot(pg, name, full=False): pg.screenshot(path=os.path.join(SHOTS, 'p2-' + name + '.png'), full_page=full)
def over(pg, W, tag):
    sw = pg.evaluate('document.documentElement.scrollWidth')
    if sw > W: bad('overflow', W, tag, sw)
def small(pg, sel):
    return pg.evaluate("""(sel)=>[...document.querySelectorAll(sel)].filter(e=>e.offsetParent&&!e.disabled).map(e=>{var r=e.getBoundingClientRect();return [e.id||e.className||e.tagName,Math.round(r.width),Math.round(r.height)]}).filter(x=>x[1]<43.5||x[2]<43.5)""", sel)
def items(pg): return {q['id']: q for q in pg.evaluate('window.__qbItems')}
def chs(pg): return pg.evaluate('QBK.chapters().ids')
def route(pg): return pg.evaluate('(()=>{var r=QBK.route();return {p:r.p,id:r.id||null,s:r.s,t:r.sc&&r.sc.t,seq:r.seq||null}})()')

def practice(b, W):
    pg = page(b, W); fresh(pg, '#ch4')
    Q = items(pg)
    pg.click('#qbBtn'); pg.wait_for_timeout(250)
    if chs(pg) != ['ch4']: bad('practice did not open on the chapter being read', W, chs(pg))
    secs = [int(x) for x in pg.eval_on_selector_all('.qp-sc', 'e=>e.map(x=>x.dataset.osec)')]
    want = sorted(set(q['sec'] for q in Q.values() if q['ch'] == 'ch4'))
    if secs != want: bad('ch4 home cards', W, secs, want)
    if any('Ch 4 ·' in t for t in pg.eval_on_selector_all('.qp-sc-t', 'e=>e.map(x=>x.textContent)')): bad('section names still carry the Ch N prefix')
    over(pg, W, 'home ch4'); shot(pg, f'home-ch4-{W}', full=True)
    if W < 900:
        sm = small(pg, '.qp-chs .chip,.qp-mix button')
        if sm: bad('small targets on home', W, sm)
    # All: three chapter groups with headings, every section card in course order
    pg.click('.qp-scope-b'); pg.wait_for_timeout(100)
    if W < 900:
        sm = small(pg, '.qp-chs .chip')
        if sm: bad('small targets in the chapter picker', W, sm)
    pg.click('.qp-chs [data-chs="all"]'); pg.wait_for_timeout(150)
    if pg.locator('.qp-chg .qp-chh').count() != 3: bad('All: chapter headings', W, pg.locator('.qp-chh').count())
    secs = [int(x) for x in pg.eval_on_selector_all('.qp-sc', 'e=>e.map(x=>x.dataset.osec)')]
    if sorted(secs) != sorted(set(q['sec'] for q in Q.values())) or len(secs) != len(set(secs)): bad('All: section cards', W, secs)   # course order: each chapter's Class activities after its sections
    over(pg, W, 'home all'); shot(pg, f'home-all-{W}', full=True)
    # from All a chapter chip narrows; then chips add and remove
    pg.click('.qp-scope-b'); pg.wait_for_timeout(100)
    pg.click('.qp-chs [data-chs="ch6"]'); pg.wait_for_timeout(100)
    if chs(pg) != ['ch6']: bad('chip from All should narrow', chs(pg))
    pg.click('.qp-chs [data-chs="ch4"]'); pg.wait_for_timeout(100)
    if chs(pg) != ['ch4', 'ch6']: bad('chip should add', chs(pg))
    if pg.evaluate('location.hash') != '#practice-ch4-ch6': bad('hash for two chapters', pg.evaluate('location.hash'))
    if 'Chapters 4 and 6' not in pg.inner_text('.qp-head h2'): bad('title for two chapters', pg.inner_text('.qp-head h2'))
    shot(pg, f'home-ch4ch6-{W}')
    # mixed queue from Ch4 + Ch6
    pg.click('.qp-mix [data-omix="new"]'); pg.wait_for_timeout(200)
    r = route(pg)
    if r['p'] != 'q' or r['t'] != 'mix' or len(r['seq']) != 10: bad('mix route', W, r)
    seq = r['seq']; chs_ = [Q[i]['ch'] for i in seq]; sec_ = [Q[i]['sec'] for i in seq]
    if any(c not in ('ch4', 'ch6') for c in chs_): bad('mix outside the chosen chapters', chs_)
    if any(chs_[k] == chs_[k + 1] for k in range(min(len(chs_), 6) - 1)): bad('mix does not alternate chapters', chs_)
    if any(sec_[k] == sec_[k + 2] for k in range(len(sec_) - 2) if len(set(sec_)) > 4): bad('mix repeats a section too soon', sec_)
    if pg.locator('.qp-strip .qp-sq').count() != 10: bad('mix strip', pg.locator('.qp-strip .qp-sq').count())
    if pg.evaluate('location.hash') != '#mixed': bad('mix hash', pg.evaluate('location.hash'))
    if 'From' not in pg.inner_text('.qp-from'): bad('mix question names its chapter and section')
    over(pg, W, 'mix q'); shot(pg, f'mixed-q-{W}')
    # answer the first two (mcq or tf picks; anything else: show the answer) and come back to home
    for k in range(2):
        it = pg.locator('.qp-qcard .qb-item')
        if it.locator('.opt').count(): it.locator('.opt').first.click()
        elif it.locator('.qb-show').count(): it.locator('.qb-show').first.click(); pg.wait_for_timeout(80);
        elif it.locator('.qb-tf').count():
            for r_ in range(it.locator('.qb-tf').count()): it.locator(f'.qb-tf[data-k="{r_}"] button').first.click()
        pg.wait_for_timeout(80)
        sb = it.locator('[data-s="ok"]')
        if sb.count(): sb.click()
        pg.click('.qp-nav [data-onext]'); pg.wait_for_timeout(120)
    pg.click('.qp-qtop [data-oup]'); pg.wait_for_timeout(150)
    if 'Continue the mix' not in pg.inner_text('.qp-mix'): bad('mix box after two answers', pg.inner_text('.qp-mix'))
    shot(pg, f'home-mixlive-{W}')
    pg.reload(); pg.wait_for_timeout(500); pg.evaluate("location.hash='#mixed'"); pg.wait_for_timeout(250)
    if route(pg)['seq'] != seq: bad('#mixed after reload is not the same queue')
    if W >= 900:
        pg.click('#side .u1-ch-h[data-och="ch6"]'); pg.wait_for_timeout(150)
        if chs(pg) != ['ch6'] or route(pg)['p'] != 'home': bad('rail chapter row', chs(pg), route(pg))
        sec6 = pg.get_attribute('#side .u1-secs .sec-h[data-osec] >> nth=1', 'data-osec')
        pg.click(f'#side .sec-h[data-osec="{sec6}"]'); pg.wait_for_timeout(150)
        if pg.locator('#side .u1-ch').count() != 3 or pg.locator('#side .u1-secs').count() != 1 or not pg.locator('#side .qr-q').count(): bad('rail chapter > section > questions')
        shot(pg, f'rail-sec-{W}')
        pg.click('#sideToggle'); pg.wait_for_timeout(250)
        if pg.locator('#side .u1-r-ch').count(): bad('collapsed practice rail still has chapter squares')
        nums = pg.eval_on_selector_all('#side .r-sec[data-osec] text', 'e=>e.map(x=>x.textContent)')
        if not nums or max(int(x) for x in nums) > 9: bad('collapsed rail rings numbered within the chapter', nums)
        shot(pg, f'rail-collapsed-{W}')
        pg.click('#sideToggle'); pg.wait_for_timeout(200)
    else:
        pg.click('#openContents'); pg.wait_for_timeout(150)
        if pg.locator('#sheetBody .u1-ch').count() != 3: bad('phone sheet chapter rows in practice')
        sm = small(pg, '#sheetBody .u1-ch-h,#sheetBody .sec-h,#sheetBody .qr-q')
        if sm: bad('practice sheet small targets', sm[:5])
        over(pg, W, 'practice sheet'); shot(pg, f'sheet-practice-{W}')
        pg.click('#closeContents')
    # storage goes through DB, keys unchanged
    keys = pg.evaluate("Object.keys(localStorage).sort()")
    for k in keys:
        if not k.startswith('u1:'): bad('storage key', k)
    for k in ('u1:ics343:qb', 'u1:ics343:qbnav'):
        if k not in keys: bad('missing key', k)
    pg.close()

def storage(b):
    pg = page(b, 1180); fresh(pg, '#ch4')
    pg.evaluate("window.__sets=[];window.U1DB.onset=function(k){window.__sets.push(k)}")
    pg.click('#qbBtn'); pg.wait_for_timeout(150); pg.click('.qp-sc >> nth=0'); pg.click('.qp-qc >> nth=0'); pg.wait_for_timeout(150)
    pg.click('.qp-qcard .qb-mark'); pg.wait_for_timeout(80)
    sets = set(pg.evaluate('window.__sets'))
    for k in ('u1:ics343:qb', 'u1:ics343:qbnav'):
        if k not in sets: bad('not written through DB', k, sorted(sets))
    pg.close()

def switcher(b, W):
    pg = page(b, W); fresh(pg, '#ch6')
    if pg.locator('#chSwitch').count(): bad('the old chapter switcher is still in the top bar', W)
    top = pg.evaluate("document.querySelector('.top').getBoundingClientRect().height")
    if top > 132: bad('top bar too tall', W, top)
    pg.click('#openContents'); pg.wait_for_timeout(200)
    sm = small(pg, '#sheetBody .u1-back')
    if sm: bad('All chapters target', W, sm)
    pg.click('#sheetBody .u1-back[data-home]'); pg.wait_for_timeout(250)
    if pg.is_hidden('#course'): bad('All chapters did not open the course page', W)
    over(pg, W, 'course page'); shot(pg, f'course-page-{W}', full=True)
    sm = small(pg, '#course button')
    if sm: bad('course page targets', W, sm)
    pg.click('#course .u1-chc >> nth=1 >> .u1-chm'); pg.wait_for_timeout(250)
    if pg.evaluate('window.__u1.S[window.__u1.cur()].ch') != 'ch4': bad('switching to Ch4 from the course page', W)
    if not pg.locator('.toast.u1-toast').count() or 'Chapter 6' not in pg.inner_text('.toast.u1-toast'): bad('no way back to Chapter 6', W)
    pg.close()

with sync_playwright() as p:
    b = p.chromium.launch()
    for W in (1180, 820, 390):
        try: practice(b, W)
        except Exception as e: bad('EXCEPTION practice', W, str(e)[:400])
    try: storage(b)
    except Exception as e: bad('EXCEPTION storage', str(e)[:400])
    for W in (820, 390):
        try: switcher(b, W)
        except Exception as e: bad('EXCEPTION switcher', W, str(e)[:400])
    pg = page(b, 1180); fresh(pg, '#ch4')
    if pg.locator('#chSwitch').is_visible(): bad('chapter switcher shows on wide screens (the crumb does it there)')
    pg.close()
    b.close()
print('ERRORS', errs)
