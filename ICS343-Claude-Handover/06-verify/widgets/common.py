from lib import *
import traceback, random

class T:
    """one widget test: collects problems"""
    def __init__(self, d, rec, slide, hook):
        self.d, self.rec, self.slide, self.hook = d, rec, slide, hook
        self.pg = d.pg; self.bad = []; self.notes = []; self.did = []
        d.L(slide); self.e0 = len(d.errs)
    def ck(self, cond, msg):
        if not cond and msg not in self.bad: self.bad.append(msg)
        return cond
    def note(self, m): self.notes.append(m)
    def fresh(self):
        self.d.reload_slide()
    def done(self):
        ov = self.d.overflow()
        if ov > 0: self.bad.append('horizontal page overflow %dpx' % ov)
        if len(self.d.errs) > self.e0: self.bad.append('JS errors: ' + '; '.join(self.d.errs[self.e0:])[:300])
        self.rec.add(self.d.mod, self.slide, self.hook, self.d.w, '; '.join(self.did), not self.bad, ' || '.join(self.bad[:12] + ['NOTE: ' + n for n in self.notes]))

def run(d, rec, slide, hook, fn):
    t = T(d, rec, slide, hook)
    try:
        fn(t)
    except Exception as e:
        tb = [l for l in traceback.format_exc().splitlines() if 'line' in l]
        t.bad.append('EXCEPTION in test: ' + repr(e)[:400] + ' ' + ' / '.join(x.strip()[-60:] for x in tb[-3:]))
    t.done()

def step_player(t, hid, n):
    h = t.pg.locator('#' + hid)
    st, bk, rs = h.locator('[data-a=step]'), h.locator('[data-a=back]'), h.locator('[data-a=reset]')
    t.ck(bk.is_disabled(), 'back enabled at step 1')
    t.ck('Step 1 of %d' % n in txt(h), 'counter not "Step 1 of %d": %s' % (n, txt(h.locator('[data-n]'))))
    for k in range(2, n + 1):
        st.click(); t.ck('Step %d of %d' % (k, n) in txt(h), 'counter wrong at %d' % k)
    t.ck(st.is_disabled() and 'Done' in st.inner_text(), 'step not disabled/Done at last step')
    for k in range(n - 1, 0, -1):
        bk.click(); t.ck('Step %d of %d' % (k, n) in txt(h), 'back counter wrong at %d' % k)
    t.ck(bk.is_disabled(), 'back enabled after returning to 1')
    st.click()
    if n > 2: st.click()
    rs.click(); t.ck('Step 1 of %d' % n in txt(h), 'reset did not return to step 1')
    t.did.append('stepped to last step (%d), back to first, reset' % n)

def predict(t, hid, a, nopt):
    """a = right index. Tests: right first; wrong then right; wrong twice."""
    def host(): return t.pg.locator('#' + hid)
    wrong = [j for j in range(nopt) if j != a]
    t.fresh(); h = host(); h.locator('[data-j="%d"]' % a).click()
    s = txt(h.locator('[data-r]'))
    t.ck('You called it' in s, 'right-first feedback missing: ' + s[:80])
    t.ck(all(h.locator('[data-j="%d"]' % j).is_disabled() for j in range(nopt)), 'options not locked after answer')
    t.ck('right' in (h.locator('[data-j="%d"]' % a).get_attribute('class') or ''), 'right option not marked')
    why = s
    t.fresh(); h = host(); h.locator('[data-j="%d"]' % wrong[0]).click()
    s = txt(h.locator('[data-r]'))
    if nopt > 2:
        t.ck('one more try' in s, 'no retry prompt after first wrong: ' + s[:80])
        t.ck(h.locator('[data-j="%d"]' % wrong[0]).is_disabled(), 'wrong option not disabled')
        h.locator('[data-j="%d"]' % a).click(); s = txt(h.locator('[data-r]'))
        t.ck('Right on the second try' in s, 'second-try feedback missing: ' + s[:80])
        t.fresh(); h = host(); h.locator('[data-j="%d"]' % wrong[0]).click(); h.locator('[data-j="%d"]' % wrong[1]).click()
        s = txt(h.locator('[data-r]'))
        t.ck('Not what happens' in s, 'two-wrong feedback missing: ' + s[:80])
        t.ck('right' in (h.locator('[data-j="%d"]' % a).get_attribute('class') or ''), 'right option not revealed after two wrong')
    else:
        t.ck('Not what happens' in s, 'wrong feedback missing (2 options): ' + s[:80])
        t.ck('right' in (h.locator('[data-j="%d"]' % a).get_attribute('class') or ''), 'right option not revealed')
    t.did.append('predict %s: right first, wrong then right, wrong twice (%d options)' % (hid, nopt))
    return why

def typecheck(t, hid, good, bad, ans_show, junk=('abc', '???', '-1', '9999999')):
    """good: list of strings that must be accepted. bad: list of (string, hint-substring or None)."""
    h = t.pg.locator('#' + hid); inp = h.locator('input'); fb = h.locator('[data-fb]')
    chk = h.locator('[data-a=chk]')
    inp.fill(''); chk.click(); s = txt(fb); t.ck('Type an answer first' in s, 'empty input feedback: ' + s[:60])
    inp.fill('   '); inp.press('Enter'); s = txt(fb); t.ck('Type an answer first' in s, 'blank input feedback: ' + s[:60])
    for g in good:
        inp.fill(g)
        if len(g) % 2: chk.click()
        else: inp.press('Enter')
        s = txt(fb)
        t.ck(s.startswith('Correct.'), 'REJECTS correct answer "%s": %s' % (g, s[:70]))
    for b, hint in bad:
        inp.fill(b); chk.click(); s = txt(fb)
        t.ck(s.startswith('Not yet.'), 'ACCEPTS wrong answer "%s": %s' % (b, s[:70]))
        if hint: t.ck(hint.lower() in s.lower(), 'hint for "%s" missing (%s): got "%s"' % (b, hint, s[:90]))
    for j in junk:
        inp.fill(j); chk.click(); s = txt(fb)
        t.ck(s.startswith('Not yet.'), 'ACCEPTS junk "%s": %s' % (j, s[:70]))
    h.locator('[data-a=show]').click(); s = txt(fb)
    t.ck(ans_show in s, 'Show answer lacks "%s": %s' % (ans_show, s[:90]))
    inp.fill(good[0]); chk.click(); t.ck(txt(fb).startswith('Correct.'), 'cannot check after Show answer')
    t.did.append('typeCheck %s: empty/blank, correct formats %s, %d wrong answers (hints checked), junk %s, show answer' % (hid, good, len(bad), list(junk)))

def try_formats(t, hid, vals, label='also tried'):
    """report (as notes) which alternative formats are accepted/rejected"""
    h = t.pg.locator('#' + hid); inp = h.locator('input'); fb = h.locator('[data-fb]'); acc = []; rej = []
    for v in vals:
        inp.fill(v); h.locator('[data-a=chk]').click(); (acc if txt(fb).startswith('Correct.') else rej).append(v)
    t.note('%s: accepted %s, rejected %s' % (label, acc, rej)); return acc, rej

def fields(t, hid, good_sets, bad_sets, show_has):
    """good_sets: list of lists (one value per field; for selects the option index as int). bad_sets: list of (values, expected X field indexes, hint substr or None)"""
    h = t.pg.locator('#' + hid); fb = h.locator('[data-fb]'); chk = h.locator('[data-a=chk]')
    n = h.locator('[data-f]').count()
    def setv(vals):
        for k, v in enumerate(vals):
            el = h.locator('[data-f="%d"]' % k)
            if el.evaluate('e=>e.tagName') == 'SELECT': el.select_option('' if v is None or v == '' else str(v))
            else: el.fill('' if v is None else str(v))
    def marks(): return [h.locator('[data-m="%d"]' % k).inner_text().strip() for k in range(n)]
    setv([''] * n); chk.click(); s = txt(fb); t.ck('Type your answers first' in s, 'empty feedback: ' + s[:60])
    for vals in good_sets:
        setv(vals); chk.click(); s = txt(fb); m = marks()
        t.ck(s.startswith('All correct.') and all(x == '✓' for x in m), 'REJECTS correct set %s: marks %s fb "%s"' % (vals, m, s[:60]))
    for vals, xs, hint in bad_sets:
        setv(vals); chk.click(); s = txt(fb); m = marks()
        t.ck(s.startswith('Not yet.'), 'ACCEPTS wrong set %s: %s' % (vals, s[:60]))
        for k in range(n):
            exp = '✗' if k in xs else ('' if (vals[k] in ('', None)) else '✓')
            t.ck(m[k] == exp, 'set %s field %d mark "%s" expected "%s"' % (vals, k, m[k], exp))
        if hint: t.ck(hint.lower() in s.lower(), 'hint missing for %s (%s): "%s"' % (vals, hint, s[:120]))
    h.locator('[data-a=show]').click(); s = txt(fb)
    for x in show_has: t.ck(x in s, 'Show answers lacks "%s": %s' % (x, s[:160]))
    setv(good_sets[0]); first = h.locator('input[data-f]').first
    if first.count(): first.press('Enter'); t.ck(txt(fb).startswith('All correct.'), 'Enter key does not check')
    t.did.append('fill-in %s: empty, correct sets %s, %d wrong sets (marks+hints), show answers, Enter key' % (hid, good_sets, len(bad_sets)))
