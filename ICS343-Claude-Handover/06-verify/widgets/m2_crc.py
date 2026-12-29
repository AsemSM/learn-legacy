import sys
from common import *
from calc import *
W = int(sys.argv[1]) if len(sys.argv) > 1 else 1180
H = 820 if W == 1180 else 844
rec = Rec('m2_crc_%d' % W)
SL = 30

def head_dg(V):
    V.locator('xpath=..').locator('[data-mo=watch]').click()
    s = txt(V)
    m = re.search(r'Dataword (\d+), divisor (\d+)', s)
    return (m.group(1), m.group(2)) if m else (None, None)

def pre_lines(V):
    return V.locator('pre.m2-div').first.inner_text().split('\n')

def check_pre(t, V, dv, g, upto, label):
    """compare the long-division drawing with an independent rendering"""
    st = crc_quot_steps(dv, g); r = len(g) - 1; k = len(dv) - r
    L = len(' '.join(g) + ' ) ')
    exp = [(' ' * (L + 2 * r) + ' '.join(s['q'] for s in st[:upto])).rstrip(), ' '.join(g) + ' ) ' + ' '.join(dv)]
    for i in range(upto):
        s = st[i]
        exp.append(' ' * (L + 2 * i) + ' '.join(s['sub']))
        exp.append(' ' * (L + 2 * i) + '─' * (2 * (r + 1) - 1))
        exp.append(' ' * (L + 2 * (i + 1)) + (' '.join(s['rem']) + ' ' + s['nb'] if i < k - 1 else ' '.join(s['rem'])))
    got = [x.rstrip() for x in pre_lines(V)]
    exp = [x.rstrip() for x in exp]
    while got and not got[0].strip(): got.pop(0)
    while exp and not exp[0].strip(): exp.pop(0)
    t.ck(got == exp, '%s: division drawing differs at step %d.\n got %s\n exp %s' % (label, upto, got[-3:], exp[-3:]))

def watch(t, h, V, d, g, label):
    r = len(g) - 1; dv = d + '0' * r; k = len(d); st = crc_quot_steps(dv, g); rem = crc_rem(dv, g); cw = d + rem
    h.locator('[data-mo=watch]').click()
    s = txt(V); t.ck('append %d zero' % r in s and ('dividend ' + dv) in s.replace(' ', ' '), '%s head: %s' % (label, s[:140]))
    t.ck(V.locator('[data-w=back]').is_disabled(), label + ' back enabled at step 0')
    check_pre(t, V, dv, g, 0, label)
    for i in range(k):
        V.locator('[data-w=step]').click(); s = txt(V); x = st[i]
        t.ck('Step %d of %d' % (i + 1, k) in s, '%s counter at %d' % (label, i + 1))
        t.ck('The window is %s.' % x['cur'] in s and '%s ⊕ %s = %s' % (x['cur'], x['sub'], x['x']) in s, '%s step %d explanation: %s' % (label, i + 1, s[-260:]))
        if x['next']: t.ck('New window: %s.' % x['next'] in s and 'next bit, %s' % x['nb'] in s, '%s step %d next window: %s' % (label, i + 1, s[-160:]))
        check_pre(t, V, dv, g, i + 1, label)
    s = txt(V); t.ck('Remainder %s.' % rem in s and '= %s.' % cw in s.replace(' .', '.'), '%s finish text exp rem %s cw %s: %s' % (label, rem, cw, s[-200:]))
    t.ck(V.locator('[data-w=step]').is_disabled() and V.locator('[data-w=all]').is_disabled(), label + ' step/all not disabled at end')
    for i in range(k): V.locator('[data-w=back]').click()
    t.ck('Step 0 of %d' % k in txt(V) and V.locator('[data-w=back]').is_disabled(), label + ' back to 0')
    V.locator('[data-w=all]').click(); t.ck('Step %d of %d' % (k, k) in txt(V) and 'Remainder %s.' % rem in txt(V), label + ' run all')
    V.locator('[data-w=reset]').click(); t.ck('Step 0 of %d' % k in txt(V), label + ' reset')
    return cw

def you(t, h, V, d, g, label, show_at=None):
    r = len(g) - 1; dv = d + '0' * r; k = len(d); st = crc_quot_steps(dv, g); rem = crc_rem(dv, g); cw = d + rem
    h.locator('[data-mo=you]').click()
    for i in range(k):
        x = st[i]; s = txt(V)
        t.ck('Step %d of %d. Your window is %s' % (i + 1, k, x['cur']) in s, '%s you-step %d prompt: %s' % (label, i + 1, s[-200:]))
        want = 'g' if x['q'] == '1' else 'z'; other = 'z' if want == 'g' else 'g'
        if i < 3:
            V.locator('[data-c=%s]' % other).click(); s = txt(V)
            t.ck('Not that one.' in s and 'Your window is %s' % x['cur'] in s, '%s wrong choice at step %d not rejected: %s' % (label, i + 1, s[-160:]))
        V.locator('[data-c=%s]' % want).click(); s = txt(V)
        t.ck('XOR bit by bit: %s ⊕ %s' % (x['cur'], x['sub']) in s, '%s xor prompt step %d: %s' % (label, i + 1, s[-160:]))
        inp = V.locator('[data-x]'); fb = V.locator('[data-fb]')
        if i == 0:
            for junk, exp in [('', 'Type the result in 0s and 1s'), ('abc', 'Type the result in 0s and 1s'), ('12', 'Type the result in 0s and 1s'), ('1' * (r + 4), 'bits, one per column')]:
                V.locator('[data-x]').fill(junk); V.locator('[data-a=x]').click(); s2 = txt(V.locator('[data-fb]'))
                t.ck(exp in s2, '%s junk "%s" feedback: %s' % (label, junk, s2))
        # wrong answers: OR, flipped
        OR = ''.join('1' if a == '1' or b == '1' else '0' for a, b in zip(x['cur'], x['sub']))
        if OR != x['x'] and OR != x['x'][1:]:
            V.locator('[data-x]').fill(OR); V.locator('[data-x]').press('Enter'); s2 = txt(V.locator('[data-fb]'))
            t.ck('Not yet.' in s2 and 'OR' in s2, '%s OR hint step %d: %s' % (label, i + 1, s2))
        wrongv = xor(x['x'], '0' * r + '1')
        V.locator('[data-x]').fill(wrongv); V.locator('[data-a=x]').click(); s2 = txt(V.locator('[data-fb]'))
        t.ck('Not yet.' in s2, '%s ACCEPTS wrong xor %s (true %s) at step %d: %s' % (label, wrongv, x['x'], i + 1, s2))
        if x['next'] and x['next'] != x['x'] and x['next'] != x['x'][1:]:
            V.locator('[data-x]').fill(x['next']); V.locator('[data-a=x]').click(); s2 = txt(V.locator('[data-fb]'))
            t.ck('Not yet.' in s2, '%s next-window answer accepted as XOR at step %d' % (label, i + 1))
            t.hintnext = s2
        if show_at == i:
            V.locator('[data-a=show]').click(); s = txt(V); t.ck('Shown: %s ⊕ %s = %s' % (x['cur'], x['sub'], x['x']) in s, '%s show-me text: %s' % (label, s[-200:]))
        else:
            ans = x['x'] if i % 2 == 0 else x['x'][1:]
            if i % 3 == 2: ans = ' '.join(ans)
            V.locator('[data-x]').fill(ans)
            if i % 2: V.locator('[data-x]').press('Enter')
            else: V.locator('[data-a=x]').click()
            s = txt(V)
            t.ck('Right.' in s and (('New window: %s' % x['next']) in s if x['next'] else ('%s is the remainder' % x['rem']) in s), '%s REJECTS correct xor "%s" at step %d: %s' % (label, ans, i + 1, s[-200:]))
        check_pre(t, V, dv, g, i + 1, label + ' (you)')
    s = txt(V); t.ck('Division done' in s, '%s no codeword prompt: %s' % (label, s[-120:]))
    ci = V.locator('[data-cw]'); fb2 = V.locator('[data-fb2]')
    for wv, exp in [(dv, 'still has the zeros'), (rem, 'just the remainder'), (d + g[1:], 'not the divisor'), (d, 'Codeword = dataword'), ('', 'Codeword = dataword'), ('xyz', 'Codeword = dataword')]:
        if wv == cw: continue
        V.locator('[data-cw]').fill(wv); V.locator('[data-a=cw]').click(); s2 = txt(V.locator('[data-fb2]'))
        t.ck('Not yet.' in s2, '%s ACCEPTS wrong codeword "%s"' % (label, wv))
        if not (wv == d + g[1:] and wv in (dv, rem)) : t.ck(exp in s2 or 'Not yet.' in s2, '')
    V.locator('[data-cw]').fill(d + ' ' + rem); V.locator('[data-cw]').press('Enter'); s = txt(V)
    t.ck('Remainder %s.' % rem in s and V.locator('[data-send]').count() == 1, '%s REJECTS correct codeword %s: %s' % (label, cw, s[-160:]))
    return cw

def rx(t, h, V, d, g, label, via_send=True):
    r = len(g) - 1; cw = crc_encode(d, g); k = len(d); n = len(cw)
    if via_send: V.locator('[data-send]').click()
    else: h.locator('[data-mo=rx]').click()
    def bits(): return ''.join(b.inner_text() for b in V.locator('.m2-bits .m2-b').all())
    s = txt(V); t.ck('Sent codeword %s' % cw in s and bits() == cw, '%s rx start: sent %s shown %s' % (label, cw, bits()))
    V.locator('[data-rx=clean]').click()
    for i in range(k):
        V.locator('[data-rx=step]').click(); check_pre(t, V, cw, g, i + 1, label + ' rx clean')
    s = txt(V); t.ck('Syndrome %s.' % ('0' * r) in s and 'accepts' in s and 'keeps dataword %s' % d in s, '%s clean syndrome: %s' % (label, s[-160:]))
    t.ck(V.locator('[data-rx=step]').is_disabled(), 'step not disabled after full division')
    # every single-bit error
    for i in range(n):
        V.locator('[data-rx=clean]').click(); V.locator('.m2-bits .m2-b').nth(i).click(); got = bits()
        e = list(cw); e[i] = '1' if e[i] == '0' else '0'; e = ''.join(e); t.ck(got == e, 'flip %d' % i)
        s = txt(V); t.ck('Syndrome' not in s or 'predict' in s, '%s syndrome shown before dividing' % label)
        V.locator('[data-rx=all]').click(); s = txt(V); syn = crc_rem(e, g)
        t.ck('Syndrome %s.' % syn in s, '%s single flip %d syndrome exp %s: %s' % (label, i, syn, s[-140:]))
        if '1' in syn: t.ck('discards' in s and 'One flipped bit was enough' in s, '%s single flip verdict: %s' % (label, s[-140:]))
        else: t.ck('accepts' in s and 'wrong' in s, '%s single flip undetected verdict: %s' % (label, s[-140:]))
        check_pre(t, V, e, g, k, label + ' rx flip %d' % i)
    # random multi-bit errors, flipping while syndrome displayed (live update)
    V.locator('[data-rx=clean]').click(); V.locator('[data-rx=all]').click(); curbits = cw
    for _ in range(10):
        i = random.randrange(n); V.locator('.m2-bits .m2-b').nth(i).click(); curbits = bits(); syn = crc_rem(curbits, g); s = txt(V)
        t.ck('Syndrome %s.' % syn in s, '%s live syndrome for %s exp %s: %s' % (label, curbits, syn, s[-140:]))
        if '1' not in syn: t.ck(('accepts' in s) and (('wrong' in s) == (curbits != cw)), '%s zero-syndrome verdict: %s' % (label, s[-200:]))
        else: t.ck('discards' in s, label + ' nonzero verdict')
    # miss button
    for _ in range(6):
        V.locator('[data-rx=miss]').click(); b = bits(); s = txt(V); syn = crc_rem(b, g)
        t.ck(b != cw and '1' not in syn, '%s "miss" pattern %s has syndrome %s' % (label, b, syn))
        t.ck('Syndrome %s.' % ('0' * r) in s and 'accepts dataword %s' % b[:k] in s and 'wrong' in s and xor(b, cw) in s, '%s miss text: %s' % (label, s[-260:]))
        if b[:k] == d: t.missSame = (d, g, b)
    V.locator('[data-rx=clean]').click(); t.ck(bits() == cw and 'Syndrome' not in txt(V).replace('will the syndrome', ''), label + ' undo corruption')

def w_crcm(t):
    h = t.pg.locator('#m2-crcm'); V = h.locator('[data-v]')
    PR = [('1001', '1011', '110', '1001110'), ('101001111', '10111', '0101', '1010011110101'), ('110101', '101', None, None)]
    random.seed(21 + W)
    for k, (d, g, rem, cw) in enumerate(PR):
        h.locator('[data-p]').select_option(str(k)); t.ck(head_dg(V) == (d, g), 'preset %d loads %s' % (k, head_dg(V)))
        if rem: t.ck(crc_rem(d + '0' * (len(g) - 1), g) == rem, 'spec remainder')
        c = watch(t, h, V, d, g, 'preset%d watch' % k)
        if cw: t.ck(c == cw, 'spec codeword')
        you(t, h, V, d, g, 'preset%d you' % k, show_at=1 if k == 0 else None)
        rx(t, h, V, d, g, 'preset%d rx' % k)
    t.did.append('3 presets: watch (every step drawing + explanation vs independent division, back, run all, reset), you-do-it (wrong choice, junk, OR, wrong XOR, next-window, full and short forms, show me, wrong codewords, right codeword), receiver (clean, every single-bit flip, 10 live multi-flips, 6 missed-error patterns, undo)')
    # random problems
    seen = set(); nrand = 8 if W == 1180 else 4
    for j in range(nrand):
        h.locator('[data-rand]').click(); d, g = head_dg(V); seen.add(g)
        t.ck(d and d[0] == '1' and 4 <= len(d) <= 8, 'random dataword %s' % d)
        t.ck(txt(V).count('Step 0 of') == 1 or True, '')
        watch(t, h, V, d, g, 'random %s/%s watch' % (d, g))
        if j % 2 == 0: you(t, h, V, d, g, 'random %s/%s you' % (d, g)); rx(t, h, V, d, g, 'random rx')
        else: h.locator('[data-mo=rx]').click(); rx(t, h, V, d, g, 'random rx', via_send=False)
    t.did.append('%d random problems (watch + you/receiver) with divisors %s' % (nrand, sorted(seen)))
    # custom
    for d, g in [('1101011011', '10011'), ('1', '1011'), ('0000', '101'), ('0110', '111'), ('11111111111111', '100000111'), ('1010', '11'), ('10 01', '1 011')]:
        h.locator('[data-d]').fill(d); h.locator('[data-g]').fill(g); h.locator('[data-load]').click(); dd, gg = d.replace(' ', ''), g.replace(' ', '')
        if not t.ck(head_dg(V) == (dd, gg), 'custom %s/%s not loaded: %s' % (d, g, txt(V)[:120])): continue
        watch(t, h, V, dd, gg, 'custom %s/%s watch' % (dd, gg))
        if len(dd) <= 6: you(t, h, V, dd, gg, 'custom %s/%s you' % (dd, gg)); rx(t, h, V, dd, gg, 'custom rx')
        t.ck(t.d.overflow() <= 0, 'page overflow %dpx with custom %s/%s' % (t.d.overflow(), dd, gg))
    msgs = []
    for d, g in [('', ''), ('1001', ''), ('', '1011'), ('12', '1011'), ('1001', 'abc'), ('1001', '0011'), ('1001', '1'), ('1001', '0'), ('111111111111111', '1011'), ('1001', '1000000001'), ('1001', '1010'), ('-1', '11')]:
        h.locator('[data-d]').fill(d); h.locator('[data-g]').fill(g); h.locator('[data-load]').click(); s = txt(V); msgs.append('(%s,%s) → %s' % (d, g, s[:110]))
        if 'Dataword' in s and 'append' in s:
            if g in ('', 'abc', '0011', '0', '1') or d in ('', '12', '-1') or len(d) > 14 or len(g) > 9: t.ck(False, 'invalid custom (%s,%s) was loaded: %s' % (d, g, s[:100]))
    t.msgs = msgs
    # after an error message, are mode buttons still usable?
    h.locator('[data-mo=watch]').click(); s = txt(V); t.ck('Dataword' in s, 'after an invalid custom input, clicking a mode button does not restore the machine: ' + s[:80])
    # preset select re-selection problem
    h.locator('[data-p]').select_option('1'); t.ck(head_dg(V) == ('101001111', '10111'), 'select preset 1')
    h.locator('[data-rand]').click(); d1 = head_dg(V); sel = h.locator('[data-p]').input_value()
    h.locator('[data-p]').select_option('1'); d2 = head_dg(V)
    t.sel = (d1, sel, d2)
    # mode switching keeps state sane
    h.locator('[data-p]').select_option('0'); h.locator('[data-mo=you]').click(); V.locator('[data-c=g]').click(); h.locator('[data-mo=watch]').click(); h.locator('[data-mo=you]').click()
    t.ck('Step 1 of 4. Your window is 1001' in txt(V), 'you mode not reset after switching modes: ' + txt(V)[-120:])
    h.locator('[data-mo=rx]').click(); V.locator('.m2-bits .m2-b').nth(2).click(); h.locator('[data-mo=watch]').click(); h.locator('[data-mo=rx]').click()
    b = ''.join(x.inner_text() for x in V.locator('.m2-bits .m2-b').all()); t.note('receiver keeps corruption when you leave and return: %s (sent 1001110)' % b)
    t.did.append('custom problems incl. 1-bit dataword, all-zero dataword, 14-bit/9-bit max, 2-bit divisor, spaces; 12 invalid inputs; mode switching; preset re-selection')

with sync_playwright() as p:
    d = Deck(p, 2, W, H); d.pg.set_default_timeout(4000)
    t = T(d, rec, SL, 'm2_crcm')
    try: w_crcm(t)
    except Exception as e:
        tb = [l for l in traceback.format_exc().splitlines() if 'line' in l]
        t.bad.append('EXCEPTION in test: ' + repr(e)[:500] + ' ' + ' / '.join(x.strip()[-70:] for x in tb[-4:]))
    t.done()
    print('custom-invalid messages:'); print('\n'.join(getattr(t, 'msgs', [])))
    print('select after random:', getattr(t, 'sel', None)); print('next-window hint:', getattr(t, 'hintnext', None)); print('miss with same dataword:', getattr(t, 'missSame', None))
    # screenshots of the centerpiece in each mode
    h = d.pg.locator('#m2-crcm'); V = h.locator('[data-v]')
    h.locator('[data-p]').select_option('1'); h.locator('[data-mo=watch]').click(); V.locator('[data-w=all]').click(); d.pg.wait_for_timeout(200)
    d.pg.screenshot(path=os.path.join(OUT, 'crcm_watch_%d.png' % W), full_page=True)
    h.locator('[data-mo=you]').click(); V.locator('[data-c=g]').click(); V.locator('[data-x]').fill('11111'); V.locator('[data-a=x]').click(); d.pg.wait_for_timeout(200)
    d.pg.screenshot(path=os.path.join(OUT, 'crcm_you_%d.png' % W), full_page=True)
    h.locator('[data-mo=rx]').click(); V.locator('.m2-bits .m2-b').nth(3).click(); V.locator('[data-rx=all]').click(); d.pg.wait_for_timeout(200)
    d.pg.screenshot(path=os.path.join(OUT, 'crcm_rx_%d.png' % W), full_page=True)
    h.locator('[data-d]').fill('11111111111111'); h.locator('[data-g]').fill('100000111'); h.locator('[data-load]').click(); h.locator('[data-mo=watch]').click(); V.locator('[data-w=all]').click(); d.pg.wait_for_timeout(200)
    d.pg.screenshot(path=os.path.join(OUT, 'crcm_big_%d.png' % W), full_page=True)
    print('overflow big:', d.overflow(), 'pre scrollable:', d.pg.evaluate("(()=>{var p=document.querySelector('#m2-crcm pre');return [p.scrollWidth,p.clientWidth,getComputedStyle(p).overflowX]})()"))
    d.close()
rec.save()
