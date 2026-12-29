"""Screenshots of every Practice page type and state into _build/shots/practice-*.png.
usage (from 04-source, after building the three decks into _build):  python design/ux/tools/practice_shots.py"""
import os, re, sys, json
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
B = R.replace('\\', '/') + '/_build'; OUT = B + '/shots'; os.makedirs(OUT, exist_ok=True)
DECK = {'ch4': 'ics343-ch4-lans.html', 'ch6': 'ics343-ch6-devices-vlans.html', 'ch3': 'ics343-ch3-datalink.html'}
errs = []

def answer(pg, q, right=True):
    it = pg.locator('.qp-qcard .qb-item'); k = q['kind']
    if k == 'mcq': it.locator('.opt[data-j="%d"]' % (q['a'] if right else (q['a'] + 1) % len(q['o']))).click()
    elif k == 'tf':
        for r, s in enumerate(q['st']): it.locator('.qb-tf[data-k="%d"] button[data-v="%d"]' % (r, (1 if s['a'] else 0) if (right or r) else (0 if s['a'] else 1))).click()
    elif k == 'multi':
        for j in (q['a'] if right else [x for x in range(len(q['o'])) if x not in q['a']][:1] + q['a'][:1]): it.locator('.opt[data-j="%d"]' % j).click()
        it.locator('.qb-check').click()
    elif k in ('fill', 'type'):
        parts = q.get('parts') or [{'ans': q.get('answers'), 'num': q.get('num')} if q.get('num') is not None else {'ans': q.get('answers')}]
        ins = it.locator('.qb-part .in')
        for n, pp in enumerate(parts):
            if pp.get('sel'): ins.nth(n).select_option(str(pp['a'] if right else (pp['a'] + 1) % len(pp['sel'])))
            elif pp.get('num') is not None: ins.nth(n).fill(str(pp['num']) if right else '1-(1/2)^6')
            else: ins.nth(n).fill(pp['ans'][0] if right else 'zz')
        it.locator('.qb-check').click()
    elif k == 'order':
        n = len(q['items'])
        for j in (range(n) if right else reversed(range(n))): it.locator('.qb-oi[data-it="%d"]' % j).click()
        it.locator('.qb-check').click()
    elif k == 'written':
        it.locator('textarea').fill('A unicast address is for one station, a multicast address for a group, and broadcast for all.')
        it.locator('.qb-grade').click(); pg.wait_for_timeout(200); it.locator('[data-s="%s"]' % ('ok' if right else 'half')).click()
    elif k == 'ports':
        for e in (q['valid'][0] if right else q['valid'][0][:1]): it.locator('.qb-plist [data-e="%s"]' % e).click()
        it.locator('.qb-check').click()
    pg.wait_for_timeout(350)

def page(b, deck, W, H, scheme='dark'):
    pg = b.new_page(viewport={'width': W, 'height': H}, color_scheme=scheme, has_touch=W < 900)
    pg.route(re.compile(r'^https?:'), lambda r: r.abort())
    pg.on('pageerror', lambda e: errs.append((deck, W, str(e))))
    pg.goto('file:///' + B + '/' + DECK[deck]); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_timeout(500)
    pg.mouse.move(5, 300)
    return pg, {q['id']: q for q in pg.evaluate('window.__qbItems')}
def shot(pg, name, full=True):
    pg.mouse.move(3, 400); pg.wait_for_timeout(450)
    sw = pg.evaluate('document.documentElement.scrollWidth')
    if sw > pg.viewport_size['width']: errs.append((name, 'overflow', sw))
    pg.screenshot(path=OUT + '/practice-' + name + '.png', full_page=full)
def openq(pg, qid): pg.evaluate('id=>QBK.openItem(id)', qid); pg.wait_for_timeout(250)

with sync_playwright() as p:
    b = p.chromium.launch()
    for W, H in ((1180, 820), (390, 844), (820, 1180)):
        # ---- Ch4: home fresh, section, each kind unanswered / right / wrong
        pg, Q = page(b, 'ch4', W, H)
        pg.click('#qbBtn'); shot(pg, 'home-fresh-%d' % W, full=(W != 1180))
        kinds = {}
        for q in Q.values(): kinds.setdefault(q['kind'], q)
        for k, q in kinds.items():
            openq(pg, q['id']); shot(pg, 'q-%s-open-%d' % (k, W))
            answer(pg, q, True); shot(pg, 'q-%s-right-%d' % (k, W))
            pg.click('.qp-qcard .qb-again'); pg.wait_for_timeout(100); answer(pg, q, False)
            if k in ('fill', 'type') and not pg.locator('.qp-qcard .qb-fb').count():
                shot(pg, 'q-%s-hint-%d' % (k, W)); pg.click('.qp-qcard .qb-show'); pg.wait_for_timeout(300)
            shot(pg, 'q-%s-wrong-%d' % (k, W))
        openq(pg, 'P4-2'); answer(pg, Q['P4-2'], True); pg.click('.qp-qcard .qb-mark')
        pg.click('.qp-goto [data-ohome]'); shot(pg, 'home-progress-%d' % W)
        pg.click('.qp-chips [data-f="wrong"]'); shot(pg, 'home-filter-review-%d' % W)
        pg.click('.qp-home .qp-qc'); shot(pg, 'q-in-review-queue-%d' % W)
        pg.click('.qp-qtop [data-oup]'); pg.click('.qp-chips [data-f="marked"]'); shot(pg, 'home-filter-marked-%d' % W)
        pg.click('.qp-chips [data-f="all"]')
        pg.click('.qp-sc[data-osec="3"]'); shot(pg, 'section-%d' % W)
        pg.click('.qp-chips [data-f="todo"]'); shot(pg, 'section-filter-nottried-%d' % W)
        pg.click('.qp-chips [data-f="all"]')
        pg.evaluate('QBK.section(1)'); pg.wait_for_timeout(200); pg.click('.qp-chips [data-f="marked"]'); shot(pg, 'section-empty-%d' % W)
        pg.click('[data-oclear]')
        if W >= 900:
            openq(pg, 'P4-3'); pg.click('#sideToggle'); shot(pg, 'q-rail-collapsed-%d' % W, full=False); pg.click('#sideToggle')
            pg.click('#tutorBtn'); shot(pg, 'q-tutor-open-%d' % W, full=False); pg.click('#tClose')
        else:
            openq(pg, 'P4-3'); pg.click('#openContents'); shot(pg, 'sheet-%d' % W, full=False); pg.click('#closeContents')
        # the lesson slide that leads in
        pg.click('#learnBtn')
        if W >= 900: pg.fill('#find', 'Practice from the book'); pg.wait_for_timeout(250); pg.click('#side .item.prac >> nth=2'); pg.fill('#find', '')
        else: pg.click('#openContents'); pg.fill('#find2', 'Practice from the book'); pg.wait_for_timeout(250); pg.click('#sheetBody .item.prac >> nth=2')
        shot(pg, 'slide-launcher-%d' % W)
        pg.close()
        # ---- Ch6: true/false, order, build the tree
        pg, Q = page(b, 'ch6', W, H); pg.click('#qbBtn')
        for k in ('tf', 'order', 'ports'):
            q = [x for x in Q.values() if x['kind'] == k][0]
            openq(pg, q['id']); shot(pg, 'q-%s-open-%d' % (k, W)); answer(pg, q, True); shot(pg, 'q-%s-right-%d' % (k, W))
            pg.click('.qp-qcard .qb-again'); pg.wait_for_timeout(100); answer(pg, q, False)
            if k in ('order', 'ports') and not pg.locator('.qp-qcard .qb-fb').count():
                (pg.click('.qp-qcard .qb-show2') if k == 'order' else pg.click('.qp-qcard .qb-show')); pg.wait_for_timeout(300)
            shot(pg, 'q-%s-wrong-%d' % (k, W))
        pg.close()
        # ---- Ch3: the big deck
        pg, Q = page(b, 'ch3', W, H); pg.click('#qbBtn'); shot(pg, 'ch3-home-%d' % W, full=(W != 1180))
        ids = [q['id'] for q in Q.values() if q['sec'] == 2]
        for n, qid in enumerate(ids[:9]):
            openq(pg, qid); answer(pg, Q[qid], n % 4 != 2)
            if not pg.locator('.qp-qcard .qb-fb').count() and pg.locator('.qp-qcard .qb-show').count(): pg.click('.qp-qcard .qb-show')
        openq(pg, ids[9]); shot(pg, 'ch3-q-strip-%d' % W)
        pg.click('.qp-qtop [data-oup]'); shot(pg, 'ch3-section-%d' % W)
        pg.click('.qp-back[data-ohome]'); shot(pg, 'ch3-home-progress-%d' % W, full=(W != 1180))
        pg.close()
    # ---- light mode once
    pg, Q = page(b, 'ch4', 1180, 820, 'light'); pg.click('#qbBtn')
    openq(pg, 'Q4-2'); answer(pg, Q['Q4-2'], True); openq(pg, 'P4-3'); answer(pg, Q['P4-3'], False); shot(pg, 'light-q-1180')
    pg.click('.qp-goto [data-ohome]'); shot(pg, 'light-home-1180'); pg.click('.qp-sc[data-osec="3"]'); shot(pg, 'light-section-1180'); pg.close()
    pg, Q = page(b, 'ch4', 390, 844, 'light'); pg.click('#qbBtn'); openq(pg, 'P4-3'); answer(pg, Q['P4-3'], True); shot(pg, 'light-q-390'); pg.close()
    b.close()
print('ERRORS', errs)
