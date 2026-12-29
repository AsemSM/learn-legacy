"""Clicks through every test-logic figure in the demo build and checks what it shows. Must print  UI OK.
usage: python -P systems/test-logic/_verify/ui.py [built index.html]   (default: _build/tldemo1/index.html)"""
import os, sys, re
sys.stdout.reconfigure(encoding='utf-8')
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
PATH = sys.argv[1] if len(sys.argv) > 1 else os.path.join(R, '_build', 'tldemo1', 'index.html')
URL = 'file:///' + os.path.abspath(PATH).replace('\\', '/')
fails, errs = [], []
def check(c, m):
    if not c: fails.append(m)
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1600, 'height': 900})
    pg.route(re.compile(r'^https?://'), lambda r: r.abort()); pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(URL); pg.wait_for_timeout(300)
    ids = pg.evaluate("window.__u1.S.map(function(s){return s.id})")
    def go(sid): pg.evaluate(f"window.__u1.go({ids.index(sid)})"); pg.wait_for_timeout(150)
    T = lambda sel: pg.locator('#slide ' + sel)
    # truth table: a lights rows 1,2,3,5,6,7; choose b -> rows 2,4; click b again -> none
    go('truth-table')
    on = lambda: pg.evaluate("[].map.call(document.querySelectorAll('#slide .test-logic-tt tr.on td.n'),function(t){return +t.textContent})")
    check(on() == [1, 2, 3, 5, 6, 7], 'truth table opens with a: ' + str(on()))
    T('.test-logic-seg button[data-v=b]').click(); check(on() == [2, 4], 'truth table b: ' + str(on()))
    check('a ∧ ¬c' in T('.test-logic-note').inner_text(), 'truth table note for b')
    T('.test-logic-seg button[data-v=b]').click(); check(on() == [], 'truth table b off')
    # comparator: 3, 8 -> GACC CACC not RACC; change to 1, 5 -> all three; 1, 2 -> none
    go('comparator')
    vd = lambda: T('.test-logic-verdict').inner_text()
    check('GACC and CACC' in vd() and 'not RACC' in vd(), 'comparator 3, 8: ' + vd())
    T('select[data-i="0"]').select_option('2'); T('select[data-i="1"]').select_option('6')
    check('all three' in vd(), 'comparator 2, 6: ' + vd())
    T('select[data-i="1"]').select_option('3'); check('not a pair' in vd(), 'comparator 2, 3: ' + vd())
    # pair matrix: 9 / 9 / 3 then a iff (b and c): 16 / 10 / 4
    go('pair-matrix')
    cnt = lambda: pg.evaluate("document.querySelectorAll('#slide .test-logic-pm td.k').length")
    got = []
    for ps in ['0', '1']:
        T(f'.test-logic-ps button[data-v="{ps}"]').click()
        for c in ['GACC', 'CACC', 'RACC']:
            T(f'.test-logic-cr button[data-v={c}]').click(); got.append(cnt())
    check(got == [9, 9, 3, 16, 10, 4], 'pair matrix counts ' + str(got))
    # flip: opens determining; set b and c false -> no difference
    go('flip')
    nt = lambda: T('.test-logic-note').inner_text()
    check('determines p here' in nt(), 'flip opens determining: ' + nt())
    T('button[data-c=b]').click(); T('button[data-c=c]').click()
    check('makes no difference' in nt(), 'flip b = c = false: ' + nt())
    # stepper: opens on Step 6 of 6; Back twice -> Step 4 of 6, two lines hidden
    go('xor-steps')
    cn = lambda: T('[data-n]').inner_text()
    check(cn() == 'Step 6 of 6', 'stepper opens complete: ' + cn())
    T('button[data-s="-1"]').click(); T('button[data-s="-1"]').click()
    hidden = pg.evaluate("document.querySelectorAll('#slide .test-logic-x li.later').length")
    check(cn() == 'Step 4 of 6' and hidden == 2, f'stepper back: {cn()} hidden {hidden}')
    # thermostat: edit curTemp to 66 and overTemp to 72, override stays true -> a false, c true; return true
    go('thermostat')
    def setv(name, v):
        T(f'button[data-i={name}]').click(); f = T('.test-logic-edit input'); f.fill(str(v)); f.press('Enter'); pg.wait_for_timeout(60)
    setv('curTemp', 66); setv('overTemp', 72)
    vals = pg.evaluate("[].map.call(document.querySelectorAll('#slide [data-part=clauses] table:first-of-type td.v'),function(t){return t.firstChild.textContent})")
    check(vals == ['false', 'true', 'true', 'true'], 'thermostat 66/72 clauses ' + str(vals))
    lit = pg.evaluate("[].map.call(document.querySelectorAll('#slide .test-logic-code li.on'),function(l){return +l.getAttribute('data-l')})")
    check(29 in lit and 33 in lit, 'thermostat lines lit ' + str(lit))
    T('button[data-i=override]').click(); pg.wait_for_timeout(60)
    lit = pg.evaluate("[].map.call(document.querySelectorAll('#slide .test-logic-code li.on'),function(l){return +l.getAttribute('data-l')})")
    check(42 in lit and 33 not in lit, 'thermostat override false goes to the else: ' + str(lit))
    setv('curTemp', 'abc'); check('whole number' in T('.test-logic-err').inner_text(), 'thermostat bad number message')
    # trash: x = 0 -> o is: 0, lines 11 and 23
    go('trash'); setv('x', 0)
    check('o is: 0' in T('.test-logic-out').first.inner_text(), 'trash x = 0 output')
    lit = pg.evaluate("[].map.call(document.querySelectorAll('#slide .test-logic-code li.on'),function(l){return +l.getAttribute('data-l')})")
    check(11 in lit and 23 in lit and 9 not in lit, 'trash x = 0 lines ' + str(lit))
    b.close()
if errs: fails.append('page errors: ' + '; '.join(errs))
print('UI OK' if not fails else 'UI FAIL\n  ' + '\n  '.join(fails))
sys.exit(1 if fails else 0)
