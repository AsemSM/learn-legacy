import sys
from common import *
from calc import *
W = int(sys.argv[1]) if len(sys.argv) > 1 else 1180
H = 820 if W == 1180 else 844
rec = Rec('m2_a_%d' % W)

def w_burstrow(t):
    h = t.pg.locator('#m2-burstrow'); sent = '0100011010001101'
    def rxbtn(i): return h.locator('.m2-bits').nth(1).locator('.m2-b').nth(i)
    def note(): return txt(h.locator('p.note'))
    t.ck('No bit changed' in note(), 'initial note')
    t.ck(h.locator('.m2-bits').nth(0).locator('.m2-b').nth(0).is_disabled(), 'sent row should be locked')
    rxbtn(5).click(); t.ck('Single-bit error' in note() and 'only bit 6 changed' in note(), 'single: ' + note())
    t.ck(rxbtn(5).inner_text() == ('1' if sent[5] == '0' else '0'), 'bit not flipped')
    rxbtn(9).click(); s = note(); t.ck('length 5' in s and 'from bit 6 to bit 10' in s and '2 bits actually changed' in s and 'the 3 shaded' in s, 'burst 6..10: ' + s)
    rxbtn(5).click(); t.ck('only bit 10 changed' in note(), 'unflip: ' + note())
    h.locator('[data-x=slide]').click(); s = note(); t.ck('length 5' in s and 'from bit 4 to bit 8' in s and '3 bits actually changed' in s and 'the 2 shaded' in s, 'slide example: ' + s)
    got = ''.join(rxbtn(i).inner_text() for i in range(16)); exp = list(sent)
    for j in (3, 4, 7): exp[j] = '1' if exp[j] == '0' else '0'
    t.ck(got == ''.join(exp), 'slide example bits %s' % got)
    h.locator('[data-x=reset]').click(); t.ck('No bit changed' in note(), 'reset')
    for i in range(16): rxbtn(i).click()
    s = note(); t.ck('length 16' in s and '16 bits actually changed.' in s, 'all 16: ' + s)
    rxbtn(0).click(); rxbtn(15).click(); s = note(); t.ck('length 14' in s and 'from bit 2 to bit 15' in s, 'edges: ' + s)
    h.locator('[data-x=reset]').click(); rxbtn(0).click(); rxbtn(1).click(); s = note(); t.ck('length 2' in s and '2 bits actually changed.' in s, 'adjacent: ' + s)
    t.did.append('flipped single, pair with gap, unflip, slide example, reset, all 16, edges, adjacent')

def w_burst(t):
    h = t.pg.locator('#m2-burstcalc'); o = h.locator('[data-o]')
    r, tt, u, v = h.locator('#m2bcr'), h.locator('#m2bct'), h.locator('[data-u]'), h.locator('[data-v]')
    t.ck('10,000 bits' in txt(o), 'default 1 Mbps x 10 ms: ' + txt(o))
    cases = [('1500', '1', '2', '0.001', '3 bits'), ('12', '1000', '2', '0.001', '24 bits'), ('100', '1000', '2', '0.001', '200 bits'), ('100', '1000000', '2', '0.001', '200,000 bits'),
             ('1', '1000000000', '1', '1', '1,000,000,000 bits'), ('1', '1000', '100', '0.000001', '0.1 bits'), ('56', '1000', '20', '0.000001', '1.12 bits'), ('2.5', '1000000', '0.5', '0.001', '1,250 bits')]
    for a, ua, b, ub, exp in cases:
        r.fill(a); u.select_option(ua); tt.fill(b); v.select_option(ub); s = txt(o)
        t.ck(exp in s, 'calc %s×%s , %s×%s expected "%s": %s' % (a, ua, b, ub, exp, s))
    r.fill('1'); u.select_option('1000'); tt.fill('100'); v.select_option('0.000001'); t.ck('Less than one bit' in txt(o), 'sub-bit note missing: ' + txt(o))
    for a, b in [('0', '10'), ('-5', '10'), ('', '10'), ('abc', '10'), ('5', '0'), ('5', '-1'), ('5', '')]:
        r.fill(a); tt.fill(b); s = txt(o); t.ck('Type a positive rate and duration' in s, 'invalid (%s,%s) not rejected: %s' % (a, b, s))
    r.fill('1e30'); tt.fill('1e30'); s = txt(o); t.note('huge input shows: ' + s[:110])
    r.fill('5x'); tt.fill('2'); s = txt(o)
    if 'Type a positive' not in s: t.note('"5x" silently read as 5: ' + s[:80])
    u.select_option('1000000'); v.select_option('0.000001'); r.fill('1'); tt.fill('0.5'); t.note('0.5 µs shows: ' + txt(o)[:90])
    t.did.append('calculator: default, 8 computed cases incl. all units, sub-bit, 0/negative/empty/junk/huge')
    fields(t, 'm2-b1', [['3', '24', '200', '200000'], ['3 bits', '24 bits', '200 bits', '200,000'], [' 3', '24.0', '2e2', '200 000']],
           [(['3000', '24', '200', '200'], [0, 3], '0.002 s'), (['3', '', '', ''], [], None), (['x', '24', 'abc', '-200000'], [0, 2, 3], None), (['6', '48', '400', '400000'], [0, 1, 2, 3], None)],
           ['3', '24', '200', '200000'])

def w_cases(t):
    predict(t, 'm2-cases', 1, 4); t.ck(math.comb(8, 2) == 28, '')
def w_b2a(t):
    fields(t, 'm2-b2a', [['20', '25', '5', '256', '768'], ['20 bits', '25 bits', '5', '256', '768']],
           [(['25', '20', '5', '1024', '1024'], [0, 1, 3, 4], '1024'), (['20', '25', '45', '256', '512'], [2, 4], None), (['', '', '', '', 'junk'], [4], None)], ['20', '25', '5', '256', '768'])
def w_chan(t):
    C = {'00': '000', '01': '011', '10': '101', '11': '110'}; inv = {v: k for k, v in C.items()}
    h = t.pg.locator('#m2-chan')
    for d in C:
        h.locator('[data-d="%s"]' % d).click()
        t.ck('Codeword on the wire: ' + C[d] in txt(h), 'codeword for %s' % d)
        for mask in range(8):
            cur = ''.join(h.locator('.m2-b').nth(i).inner_text() for i in range(3))
            want = ''.join(str(int(C[d][i]) ^ ((mask >> (2 - i)) & 1)) for i in range(3))
            for i in range(3):
                if cur[i] != want[i]: h.locator('.m2-b').nth(i).click()
            s = txt(h.locator('p.note')); nf = bin(mask).count('1')
            if mask == 0: t.ck('is valid' in s and 'extracts ' + d in s and 'nothing was flipped' in s, 'd=%s clean: %s' % (d, s))
            elif want in inv: t.ck('also valid' in s and 'extracts ' + inv[want] in s and 'you sent ' + d in s and '%d errors, undetected' % nf in s, 'd=%s rx=%s: %s' % (d, want, s))
            else: t.ck('not in the table' in s and 'discards' in s and ('(%d bit' % nf) in s, 'd=%s rx=%s: %s' % (d, want, s))
            if nf == 1: t.ck(want not in inv, 'single flip gave valid word?!')
    t.ck('You found both' in txt(h), 'completion message missing')
    t.did.append('all 4 datawords × all 8 error patterns, compared with independent table')
def w_hd(t):
    h = t.pg.locator('#m2-hd'); a, b, o = h.locator('[data-a]'), h.locator('[data-b]'), h.locator('[data-o]')
    t.ck('d(10101, 11110) = 3' in txt(o), 'default: ' + txt(o))
    random.seed(5)
    for _ in range(12):
        n = random.randint(1, 16); x = ''.join(random.choice('01') for _ in range(n)); y = ''.join(random.choice('01') for _ in range(n))
        a.fill(x); b.fill(y); s = txt(o); d = hd(x, y)
        t.ck('d(%s, %s) = %d' % (x, y, d) in s and ' '.join(xor(x, y)) in s, 'hd %s %s exp %d: %s' % (x, y, d, s[-80:]))
    a.fill('1 0 1 0'); b.fill('0101'); t.ck('= 4' in txt(o), 'spaces not tolerated: ' + txt(o))
    a.fill('000'); b.fill('000'); s = txt(o); t.ck('d(000, 000) = 0' in s and '0 ones' in s, 'zero distance: ' + s)
    a.fill('1'); b.fill('0'); s = txt(o); t.ck('1 one,' in s and '= 1' in s, 'singular: ' + s)
    a.fill('101'); b.fill('10'); t.ck('same size' in txt(o) and '3 and 2 bits' in txt(o), 'length mismatch: ' + txt(o))
    for x, y in [('', '101'), ('102', '101'), ('abc', 'def'), ('-1', '1')]:
        a.fill(x); b.fill(y); t.ck('Type two words of 0s and 1s' in txt(o), 'invalid (%s,%s): %s' % (x, y, txt(o)))
    a.fill('1' * 60); b.fill('0' * 60); t.ck('= 60' in txt(o), 'long words'); ov = t.d.overflow(); t.ck(ov <= 0, '60-bit words overflow page by %dpx' % ov)
    a.fill('10101'); b.fill('11110')
    t.did.append('XOR tool: default, 12 random pairs vs independent calc, spaces, zero, unequal length, empty/non-binary, 60-bit')
    typecheck(t, 'm2-hdq', ['3', ' 3 '], [('2', 'missed one'), ('5', 'word length'), ('4', None), ('0', None)], 'Answer: 3')
    h2 = t.pg.locator('#m2-hdq')
    for v in ['three', '3.0', 'd=3', '03']:
        h2.locator('input').fill(v); h2.locator('[data-a=chk]').click()
        if not txt(h2.locator('[data-fb]')).startswith('Correct'): t.note('"%s" not accepted' % v)
def w_dminp(t): predict(t, 'm2-dminp', 1, 4)
def w_code(t):
    h = t.pg.locator('#m2-code'); inp, o = h.locator('[data-c]'), h.locator('[data-o]')
    def info(words):
        S = set(words); ds = [hd(a, b) for a, b in itertools.combinations(words, 2)]; dmin = min(ds)
        lin = all(xor(a, b) in S for a in words for b in words)
        cyc = all((c[1:] + c[0]) in S for c in words)
        return dmin, dmin - 1, (dmin - 1) // 2, lin, cyc
    def verify(words, label):
        s = txt(o); dmin, det, cor, lin, cyc = info(words)
        t.ck('dmin = %d' % dmin in s, '%s dmin exp %d: %s' % (label, dmin, s[:90]))
        t.ck('detect up to %d' % det in s and 'correct up to %d' % cor in s, '%s detect/correct exp %d/%d: %s' % (label, det, cor, s[:200]))
        t.ck(('Not linear' in s) == (not lin), '%s linear exp %s: %s' % (label, lin, s[-200:]))
        if lin: t.ck(('Cyclic too' in s) == cyc, '%s cyclic exp %s' % (label, cyc))
        return s
    for k in range(4):
        h.locator('[data-p="%d"]' % k).click(); words = inp.input_value().split(); s = verify(words, 'preset%d' % k)
        if k == 1: t.ck('01011 ⊕ 10111 = 11100' in s, 'P3-5 counterexample: ' + s)
        if k == 0: t.ck(h.locator('table').count() == 1, 'distance table missing for 4 words')
        if k == 3: t.ck('dmin = 3' in s and 'Linear' in s and 'Cyclic too' in s, 'Table 3.3: ' + s)
        if k == 2: t.ck('dmin = 2' in s, 'parity code dmin')
    h.locator('[data-p="1"]').click(); words = inp.input_value().split()
    cells = [[c.inner_text().strip() for c in r.locator('td').all()] for r in h.locator('table tr').all()[1:]]
    for i, a in enumerate(words):
        for j, b in enumerate(words):
            t.ck(cells[i][j] == ('·' if i == j else str(hd(a, b))), 'table cell %d,%d = %s' % (i, j, cells[i][j]))
    random.seed(11)
    for _ in range(10):
        n = random.randint(3, 7); k = random.randint(2, 6); ws = list({''.join(random.choice('01') for _ in range(n)) for _ in range(k)})
        if len(ws) < 2: continue
        inp.fill(' '.join(ws)); verify(ws, 'random ' + ' '.join(ws))
    inp.fill('000, 111'); verify(['000', '111'], 'comma separated')
    inp.fill('{00000, 11111}'); verify(['00000', '11111'], 'braces')
    for bad, msg in [('', 'at least two'), ('101', 'at least two'), ('101 10', 'same length'), ('101 1a1', 'at least two'), ('12 34', 'at least two')]:
        inp.fill(bad); t.ck(msg in txt(o), 'invalid "%s": %s' % (bad, txt(o)[:80]))
    inp.fill('101 101'); s = txt(o)
    if 'detect up to -1' in s or 'dmin = 0' in s: t.ck(False, 'duplicate codewords "101 101" shows "%s" (negative error counts; should say codewords must be distinct)' % s[:170])
    big = ' '.join(format(i, '06b') for i in range(64)); inp.fill(big); s = txt(o); t.ck('dmin = 1' in s and 'Linear' in s, '64-word code: ' + s[:100]); t.ck(t.d.overflow() <= 0, 'overflow with 64 words')
    inp.fill('000 011 101 110')
    t.did.append('4 presets verified (dmin, s, t, linear, cyclic, counterexample, table cells), 10 random codes vs independent calc, comma/brace input, empty/single/unequal/non-binary/duplicate/64-word')
def w_b2(t):
    t.ck([hd('10000', '00000'), hd('10101', '10000'), hd('00000', '11111'), hd('00000', '00000')] == [1, 2, 5, 0], 'key')
    fields(t, 'm2-b2', [['1', '2', '5', '0', '3'], ['1', '2', '5', '0.0', ' 3 ']], [(['1', '2', '5', '0', '2'], [4], 'two flips'), (['1', '2', '5', '0', '5'], [4], '2t + 1'), (['0', '3', '4', '1', '3'], [0, 1, 2, 3], None), (['a', '', '', '', ''], [0], None)], ['1', '2', '5', '0', '3'])
def w_c54(t):
    typecheck(t, 'm2-c54', ['11011', '1101 1', ' 11011 '], [('11010', 'Three is odd'), ('1101', 'fifth bit'), ('10111', None), ('1', None), ('110111', None)], 'Answer: 11011', junk=('abc', '???', '2', '11011000'))
def w_par5(t):
    predict(t, 'm2-par5p', 2, 3)
    h = t.pg.locator('#m2-par5'); sent = '10111'
    def cur(): return ''.join(h.locator('.m2-b').nth(i).inner_text() for i in range(5))
    def verify(label):
        r = cur(); s = txt(h.locator('p.note')); ones = r.count('1'); syn = ones % 2
        t.ck('= %d → mod 2 = %d' % (ones, syn) in s, '%s syndrome exp %d (%d ones): %s' % (label, syn, ones, s))
        if syn: t.ck('discards' in s, '%s should discard: %s' % (label, s))
        else:
            t.ck('accepts' in s and ('dataword ' + r[:4]) in s, '%s should accept %s: %s' % (label, r[:4], s))
            t.ck(('wrong' in s) == (r[:4] != sent[:4]), '%s wrong-dataword flag: %s' % (label, s))
        return s
    exp = {0: '10111', 1: '11111', 2: '10110', 3: '00110', 4: '01011'}
    for k in range(5):
        h.locator('[data-s="%d"]' % k).click(); t.ck(cur() == exp[k], 'scenario %d gives %s expected %s' % (k, cur(), exp[k])); s = verify('scenario %d' % k)
        if k == 2: t.ck('only the parity bit flipped' in s, 'scenario 2 text')
    h.locator('[data-s="0"]').click()
    for mask in range(32):
        want = ''.join(str(int(sent[i]) ^ ((mask >> (4 - i)) & 1)) for i in range(5)); c = cur()
        for i in range(5):
            if c[i] != want[i]: h.locator('.m2-b').nth(i).click()
        verify('pattern %s' % want)
    labs = [x.inner_text() for x in h.locator('.m2-cell small').all()]
    btns = [b.inner_text() for b in h.locator('[data-s]').all()]
    t.note('bit labels: %s; scenario buttons: %s' % (labs, btns))
    t.did.append('5 scenario buttons, all 32 flip patterns vs independent parity calc')
def w_p2ds(t): step_player(t, 'm2-p2ds', 3)
def w_p2d(t):
    predict(t, 'm2-p2dp', 2, 3)
    h = t.pg.locator('#m2-p2d'); rows = ['1100111', '1011101', '0111001', '0101001']
    M = [list(r + str(r.count('1') % 2)) for r in rows]; M.append([str(sum(int(M[i][j]) for i in range(4)) % 2) for j in range(8)])
    def grid(): return [[h.locator('[data-r="%d"][data-c="%d"]' % (i, j)).inner_text() for j in range(8)] for i in range(5)]
    t.ck(grid() == M, 'initial grid differs from independent 2D parity: %s' % grid())
    def verify(label):
        G = grid(); rf = [sum(map(int, r)) % 2 for r in G]; cf = [sum(int(G[i][j]) for i in range(5)) % 2 for j in range(8)]
        nf = sum(G[i][j] != M[i][j] for i in range(5) for j in range(8)); nr, nc = sum(rf), sum(cf); s = txt(h.locator('p.note'))
        trs = h.locator('table tr').all()
        rmk = [('✗' in trs[i].locator('td').last.inner_text()) for i in range(5)]; cmk = [('✗' in c.inner_text()) for c in trs[5].locator('td').all()]
        t.ck(rmk == [bool(x) for x in rf] and cmk == [bool(x) for x in cf], '%s: fail marks rows %s cols %s expected %s %s' % (label, rmk, cmk, rf, cf))
        if nr == 0 and nc == 0:
            t.ck(('undetected' in s) == (nf > 0), '%s: %s' % (label, s))
            if nf: t.ck('%d bits are wrong' % nf in s, label + ' count: ' + s)
        elif nr == 1 and nc == 1:
            t.ck('row %d, column %d' % (rf.index(1) + 1, cf.index(1) + 1) in s, '%s locate: %s' % (label, s)); t.ck(('Careful' in s) == (nf != 1), label + ' careful flag: ' + s)
        else: t.ck('%d row' % nr in s and '%d column' % nc in s and 'cannot pin down' in s, '%s: %s' % (label, s))
        return s
    for k in range(4):
        h.locator('[data-ps="%d"]' % k).click(); s = verify('preset %d' % k)
        if k == 0: t.ck('row 2, column 3' in s, 'preset 1 error')
        if k == 3: t.ck('undetected' in s and '4 bits' in s, 'preset corners: ' + s)
    h.locator('[data-ps="-1"]').click(); t.ck(grid() == M and 'Every row and column passes. Tap' in txt(h.locator('p.note')), 'reset')
    random.seed(3)
    for _ in range(25):
        i, j = random.randrange(5), random.randrange(8); h.locator('[data-r="%d"][data-c="%d"]' % (i, j)).click(); verify('random flips')
    h.locator('[data-ps="-1"]').click()
    for (i, j) in [(0, 0), (4, 7), (4, 2), (3, 7), (2, 5)]:
        h.locator('[data-r="%d"][data-c="%d"]' % (i, j)).click(); s = verify('single %d,%d' % (i, j)); t.ck('row %d, column %d' % (i + 1, j + 1) in s, 'single at %d,%d: %s' % (i, j, s)); h.locator('[data-r="%d"][data-c="%d"]' % (i, j)).click()
    t.did.append('initial grid vs independent calc, 4 presets, reset, 25 random flips (fail marks + verdict), 5 single errors incl. parity cells')
def w_b3(t):
    data = ['1001011', '0001100', '1000000', '1110111']; key = [str(x.count('1') % 2) for x in data]
    t.ck(key == ['0', '0', '1', '0'], 'key')
    fields(t, 'm2-b3', [key], [(['1', '1', '0', '1'], [0, 1, 2, 3], None), (['0', '0', '0', '0'], [2], None), (['2', '', '', ''], [0], None)], ['a. 1001011 0', 'c. 1000000 1'])
    h = t.pg.locator('#m2-b3'); acc = []
    for junk in ['20', 'x0', '00', 'no', '-0', '0.0', 'even']:
        h.locator('[data-f="0"]').fill(junk)
        for k in (1, 2, 3): h.locator('[data-f="%d"]' % k).fill('')
        h.locator('[data-a=chk]').click()
        if h.locator('[data-m="0"]').inner_text().strip() == '✓': acc.append(junk)
    if acc: t.note('field a (answer 0) also accepts %s because non-binary characters are stripped' % acc)
def w_cyc(t):
    T33 = ['0000000', '0001011', '0010110', '0011101', '0100111', '0101100', '0110001', '0111010', '1000101', '1001110', '1010011', '1011000', '1100010', '1101001', '1110100', '1111111']
    mine = sorted(crc_encode(format(i, '04b'), '1011') for i in range(16)); t.ck(mine == T33, 'table 3.3 differs from CRC(1011) codewords')
    h = t.pg.locator('#m2-cyc')
    opts = [o.inner_text() for o in h.locator('[data-w] option').all()]; t.ck(opts == T33, 'select options')
    for w in T33:
        h.locator('[data-w]').select_option(w); cur = w
        for k in range(8):
            d = 'l' if k < 4 else 'r'; h.locator('[data-r="%s"]' % d).click(); cur = cur[1:] + cur[0] if d == 'l' else cur[-1] + cur[:-1]
            s = txt(h.locator('p.note').nth(0)); t.ck('Current word ' + cur in s and 'in the table' in s and 'not in the table' not in s and 'dataword ' + cur[:4] in s, 'rotate %s: %s' % (w, s))
    for a in ['0010110', '1011000', '1110100']:
        h.locator('[data-w]').select_option(a)
        for b in T33:
            h.locator('[data-w2]').select_option(b); s = txt(h.locator('p.note').nth(1)); x = xor(a, b)
            t.ck('%s ⊕ %s = %s' % (a, b, x) in s and 'also a codeword' in s, 'xor %s %s: %s' % (a, b, s))
    h.locator('[data-w]').select_option('0010110'); h.locator('[data-w2]').select_option('1111111'); t.ck('= 1101001' in txt(h), 'WN example')
    h.locator('[data-w]').select_option('1011000'); h.locator('[data-r="l"]').click(); sv = h.locator('[data-w]').input_value(); t.ck(sv == '0110001', 'after rotate the dropdown shows %s but current word is 0110001' % sv)
    t.did.append('all 16 codewords rotated 4× left and 4× right, 48 XOR pairs, table vs independent CRC codewords')
def w_x(t):
    typecheck(t, 'm2-x', ['0010', '0 0 1 0'], [('1011', 'OR'), ('1001', 'AND'), ('10', 'leading zeros'), ('0001', None), ('0100', None)], 'Answer: 0010', junk=('abc', '2', '00100'))
def w_enc(t): step_player(t, 'm2-enc', 5)
def w_dec(t): step_player(t, 'm2-dec', 2)
def w_b4(t):
    rem = crc_rem('101001111' + '0000', '10111'); t.ck(rem == '0101', 'independent remainder %s' % rem)
    fields(t, 'm2-b4', [['4', '0101', '1010011110101'], ['4', '0 1 0 1', '101001111 0101']],
           [(['5', '0101', '1010011110101'], [0], '5 − 1'), (['4', '101', '1010011110101'], [1], 'leading zero'), (['4', '0101', '1010011110000'], [2], 'Replace the four zeros'), (['3', '1010', '101001111'], [0, 1, 2], None), (['', 'xyz', ''], [1], None)], ['4', '0101', '1010011110101'])
def w_poly(t):
    h = t.pg.locator('#m2-poly'); i, o = h.locator('[data-i]'), h.locator('[data-o]')
    def norm(s): return s.replace(' ', '')
    t.ck('x6 + x + 1' in txt(o) and 'Degree 6, so 7 bits' in txt(o), 'default: ' + txt(o))
    random.seed(2)
    for _ in range(10):
        n = random.randint(1, 20); b = '1' + ''.join(random.choice('01') for _ in range(n - 1)); i.fill(b); s = txt(o)
        t.ck(norm(poly(b)) in norm(s) and 'Degree %d, so %d bits' % (n - 1, n) in s, 'bits→poly %s exp %s: %s' % (b, poly(b), s))
        if n > 1:
            p = ' + '.join(('1' if e == 0 else 'x' if e == 1 else 'x^%d' % e) for e in [n - 1 - j for j, c in enumerate(b) if c == '1']); i.fill(p); s = txt(o)
            t.ck('= ' + b in s, 'poly→bits %s exp %s: %s' % (p, b, s))
    for p, b in [('x^6+x+1', '1000011'), ('1 + x + x^6', '1000011'), ('X^3 + 1', '1001'), ('x3+x2', '1100'), ('x', '10'), ('x^4 + x^2 + x + 1', '10111'), ('x^32+x^26+x^23+x^22+x^16+x^12+x^11+x^10+x^8+x^7+x^5+x^4+x^2+x+1', '100000100110000010001110110110111')]:
        i.fill(p); s = txt(o); t.ck('= ' + b in s, 'poly "%s" exp %s: %s' % (p, b, s[:120]))
    i.fill('0011'); s = txt(o); t.ck('x + 1' in s and 'Leading zeros' in s, 'leading zeros: ' + s)
    for v in ['0', '1', 'x^2 + x^2', 'x² + 1', 'x^2 + x + 1 + 1']:
        i.fill(v); t.note('input "%s" shows: %s' % (v, txt(o)[:90]))
    for bad in ['', 'abc', '2x', 'x^', 'x^99', 'x+', '12']:
        i.fill(bad); s = txt(o); t.ck(len(s) > 0 and '=' not in s, 'invalid "%s" shows: %s' % (bad, s))
    i.fill('1000011'); t.ck(t.d.overflow() <= 0, 'overflow')
    t.did.append('converter: 10 random bit strings both directions, 7 named polynomials incl. CRC-32, leading zeros, empty/junk/too-large')
    typecheck(t, 'm2-polyq', ['x^4+x^2+x+1', 'x^4 + x^2 + x + 1', 'X^4+X^2+X+1', '1+x+x^2+x^4', 'x4+x2+x+1'],
              [('x^5+x^3+x^2+x', 'top power is 4'), ('x^4+x^3+x+1', None), ('x^4+x^2+x', None), ('10111', None), ('x^4+x^2+1', None)], 'x^4+x^2+x+1', junk=('abc', '???', '23'))
    h2 = t.pg.locator('#m2-polyq')
    for v in ['x⁴ + x² + x + 1', 'x^4+x^2+x^1+1', 'x^4+x^2+x+x^0', 'x**4+x**2+x+1', 'x^4 + x^2 + x + 1.']:
        h2.locator('input').fill(v); h2.locator('[data-a=chk]').click()
        if not txt(h2.locator('[data-fb]')).startswith('Correct'): t.note('equivalent form "%s" rejected' % v)
def w_std(t):
    fields(t, 'm2-std', [['32', '33', '32'], ['32', '33 bits', '32 bits']], [(['32', '32', '33'], [1, 2], 'degree + 1'), (['33', '33', '32'], [0], None), (['31', '32', '31'], [0, 1, 2], None)], ['32', '33'])
def w_perf(t):
    h = t.pg.locator('#m2-perf'); g, L, o = h.locator('[data-g]'), h.locator('[data-l]'), h.locator('[data-o]')
    def verify(gen, burst):
        s = txt(o); r = len(gen) - 1; single = gen.count('1') > 1 and gen[-1] == '1'; odd = gen.count('1') % 2 == 0
        t.ck('degree r = %d' % r in s, 'g=%s degree: %s' % (gen, s[:80]))
        sp = s.split('Single-bit errors:')[1].split('Odd number')[0]; t.ck(('always detected' in sp) == single, 'g=%s single exp %s: %s' % (gen, single, sp))
        op = s.split('Odd number of errors:')[1].split('Burst of')[0]; t.ck(('always detected' in op) == odd, 'g=%s odd exp %s: %s' % (gen, odd, op))
        if 'Burst of %d:' % burst in s:
            bp = s.split('Burst of %d:' % burst)[1]
            t.out.append('g=%s(r=%d) L=%d → %s' % (gen if len(gen) < 12 else 'CRC-32', r, burst, bp[:150]))
        else: t.ck(False, 'g=%s L=%d: no burst line: %s' % (gen, burst, s[-80:]))
        return s
    t.out = []
    presets = ['100000111', '100000100110000010001110110110111', '1100101', '101', '100', '111']
    for k, gen in enumerate(presets):
        h.locator('[data-p="%d"]' % k).click(); t.ck(g.input_value() == gen, 'preset %d value' % k)
        for b in [1, len(gen) - 2, len(gen) - 1, len(gen), len(gen) + 1, 55]:
            if b < 1: continue
            L.fill(str(b)); verify(gen, b)
    h.locator('[data-p="0"]').click(); L.fill('9'); s = txt(o); t.ck('0.992' in s, 'CRC-8 burst 9 should show 0.992: ' + s[-160:])
    L.fill('15'); s = txt(o); t.ck('0.996' in s, 'CRC-8 burst 15 should show 0.996: ' + s[-160:])
    for bad in ['', 'abc', '0', '-3', '1.5']:
        L.fill(bad); s = txt(o); t.out.append('L="%s" → %s' % (bad, s.split('divisible by x + 1.')[-1][-110:]))
    L.fill('9')
    for bad in ['', 'abc', '2', '0', '1', '0101', '000', '10']:
        g.fill(bad); s = txt(o); t.out.append('generator "%s" → %s' % (bad, s[:200]))
    h.locator('[data-p="0"]').click(); L.fill('9')
    open(os.path.join(OUT, 'perf_out_%d.txt' % W), 'w', encoding='utf-8').write('\n'.join(t.out))
    t.did.append('6 presets × 6 burst lengths vs independent rules; invalid L and generator inputs (texts in perf_out)')
def w_c32(t): step_player(t, 'm2-c32', 4)
def w_b5(t):
    t.ck(abs(1 - 0.5 ** 7 - 0.9921875) < 1e-12 and abs(1 - 0.5 ** 8 - 0.99609375) < 1e-12, 'key')
    fields(t, 'm2-b5', [[0, 2, '0.992', '0.996'], [0, 2, '0.9921875', '0.99609375'], [0, 2, '.992', '.996'], [0, 2, '0.9922', '0.9961']],
           [([1, 2, '0.992', '0.996'], [0], None), ([0, 0, '0.992', '0.996'], [1], None), ([0, 4, '0.996', '0.992'], [1, 2, 3], 'r + 1'), ([2, 3, '0.5', '1'], [0, 1, 2, 3], None), (['', '', 'abc', ''], [2], None)], ['101', '10111 and 101101', '0.9921875', '0.99609375'])
    h = t.pg.locator('#m2-b5')
    for a, b in [('99.2%', '99.6%'), ('127/128', '255/256'), ('0.99', '1.0'), ('1-(1/2)^7', '1-(1/2)^8'), ('99.2', '99.6')]:
        h.locator('[data-f="2"]').fill(a); h.locator('[data-f="3"]').fill(b); h.locator('[data-a=chk]').click()
        m = [h.locator('[data-m="%d"]' % k).inner_text().strip() for k in (2, 3)]
        t.note('probability typed as "%s" / "%s" → marks %s' % (a, b, m))
def w_ck4(t): step_player(t, 'm2-ck4', 4)
def w_wrapq(t):
    t.ck(sum([0x3456, 0xABCC, 0x02BC, 0xEEEE]) == 0x1D1CC and cksum([0x3456, 0xABCC, 0x02BC, 0xEEEE], 16) == (0xD1CD, 0x2E32), 'independent key')
    typecheck(t, 'm2-wrapq', ['D1CD', 'd1cd', '0xD1CD', '0xd1cd', ' D1CD '], [('D1CC', 'carry'), ('0xD1CC', 'carry'), ('2E32', 'complement'), ('1D1CC', None), ('D1CE', None)], 'Answer: D1CD', junk=('xyz', '???', '53709', '-1'))
def w_cks(t):
    h = t.pg.locator('#m2-cks')
    def rxvals(): return [x.input_value() for x in h.locator('input[data-rx]').all()]
    def setrx(j, v):
        el = h.locator('input[data-rx="%d"]' % j); el.fill(v); el.press('Tab'); t.pg.wait_for_timeout(30)
    def verify(label, bits, sent):
        vals = rxvals()
        try: R = [int(v, 16) if bits == 16 else int(v) for v in vals]
        except Exception: return ''
        sm, comp = cksum(R, bits); rxpre = h.locator('pre').nth(1).inner_text(); note = txt(h.locator('p.note').last)
        exp = ('0x%04X' % comp) if bits == 16 else format(comp, '04b')
        t.ck(('Complement → ' + exp) in rxpre, '%s receiver complement exp %s: %s' % (label, exp, rxpre))
        t.ck(('Sum = 0x%X' % sum(R) if bits == 16 else 'Sum = %d = %s' % (sum(R), format(sum(R), 'b'))) in rxpre, '%s receiver sum: %s' % (label, rxpre))
        if comp == 0: t.ck('accepts' in note and (('undetected' in note) == (R != sent)), '%s verdict: %s' % (label, note))
        else: t.ck('rejects' in note, '%s verdict: %s' % (label, note))
        return note
    data16 = [0x3456, 0xABCC, 0x02BC, 0xEEEE]; sent16 = data16 + [0x2E32]
    s = txt(h); t.ck('0x2E32' in s and 'Sum = 0x1D1CC' in s and '0x1 + 0xD1CC = 0xD1CD' in s, '16-bit sender: ' + s[:300])
    t.ck(rxvals() == ['0x3456', '0xABCC', '0x02BC', '0xEEEE', '0x2E32'], 'rx defaults %s' % rxvals()); verify('16 clean', 16, sent16)
    exp = {'a': sent16, 'b': [0x3456, 0xABCE, 0x02BC, 0xEEEE, 0x2E32], 'c': [0x3456, 0xABCE, 0x02BA, 0xEEEE, 0x2E32], 's': [0xABCC, 0x3456, 0x02BC, 0xEEEE, 0x2E32]}
    for sc in 'abcs':
        h.locator('[data-sc="%s"]' % sc).click(); t.ck([int(v, 16) for v in rxvals()] == exp[sc], 'scenario %s values %s' % (sc, rxvals())); n = verify('16 scenario ' + sc, 16, sent16)
        if sc == 'b': t.ck('0xFFFD' in txt(h.locator('pre').nth(1)) and 'rejects' in n, 'scenario b should be 0xFFFD reject')
        if sc in 'cs': t.ck('undetected' in n, 'scenario %s should be undetected: %s' % (sc, n))
    random.seed(8)
    h.locator('[data-sc="a"]').click()
    for _ in range(8):
        setrx(random.randrange(5), random.choice(['0x%04X', '%04x', '%X']) % random.randrange(65536)); verify('16 random edit', 16, sent16)
    for j in range(5): setrx(j, 'FFFF')
    verify('16 all FFFF', 16, sent16)
    for bad in ['', 'xyz', '12345', '-1', '0x', 'GG']:
        setrx(0, bad); s = txt(h); t.ck('up to 4 hex digits' in s, '16-bit invalid "%s" not flagged' % bad)
    h.locator('[data-sc="a"]').click()
    h.locator('[data-ws="4"]').click(); s = txt(h); data4 = [7, 11, 12, 0, 6]; sent4 = data4 + [9]
    t.ck('Sum = 36 = 100100' in s and '10 + 0100 = 0110 (6)' in s and '1001 (9)' in s, '4-bit sender: ' + s[:300]); t.ck(rxvals() == ['7', '11', '12', '0', '6', '9'], '4-bit rx defaults %s' % rxvals()); verify('4 clean', 4, sent4)
    for sc in 'abcs':
        h.locator('[data-sc="%s"]' % sc).click(); n = verify('4 scenario ' + sc, 4, sent4)
        if sc == 'b': t.ck('rejects' in n, '4-bit b should reject')
        if sc in 'cs': t.ck('undetected' in n, '4-bit %s should be undetected: %s' % (sc, n))
    h.locator('[data-sc="a"]').click()
    for _ in range(8):
        setrx(random.randrange(6), str(random.randrange(16))); verify('4 random edit', 4, sent4)
    for j in range(6): setrx(j, '15')
    verify('4 all 15', 4, sent4)
    for j in range(6): setrx(j, '0')
    n = verify('4 all 0', 4, sent4); t.note('all-zero block (4-bit) verdict: ' + n)
    for bad in ['', '16', '-1', 'a', '3.5', '0x7']:
        setrx(0, bad); s = txt(h); t.ck('whole number from 0 to 15' in s, '4-bit invalid "%s" not flagged' % bad)
    h.locator('[data-ws="16"]').click(); t.ck(rxvals()[0] == '0x3456', 'back to 16-bit'); t.ck(t.d.overflow() <= 0, 'overflow')
    t.did.append('16-bit: sender values, 4 scenarios, 8 random edits (3 hex formats), all-FFFF, invalid; 4-bit: same; receiver sum/wrap/complement vs independent calc')
def w_swap(t): predict(t, 'm2-swap', 2, 3)
def w_corr(t):
    fields(t, 'm2-corr', [['5', '21', '1'], ['5', '21', '1 error']], [(['3', '21', '1'], [0], '2t + 1'), (['5', '21', '2'], [2], 'detect'), (['4', '20', '0'], [0, 1, 2], None), (['', '11', ''], [1], None)], ['5', '21', '1'])
def w_hamr(t):
    h = t.pg.locator('#m2-hamr'); i, o = h.locator('#m2hm'), h.locator('[data-o]')
    t.ck('r = 4 parity bits' in txt(o) and '14 bits' in txt(o), 'default: ' + txt(o))
    for m in [1, 2, 3, 4, 5, 7, 8, 11, 12, 26, 27, 57, 58, 120, 121, 247, 248, 500]:
        i.fill(str(m)); s = txt(o); r = ham_r(m); t.ck('So r = %d parity bits' % r in s and 'has %d bits' % (m + r) in s, 'm=%d exp r=%d n=%d: %s' % (m, r, m + r, s[-90:]))
        t.ck('2%d = %d ≥ %d + %d + 1 = %d? yes' % (r, 2 ** r, m, r, m + r + 1) in s, 'm=%d final line: %s' % (m, s[-140:]))
    for bad in ['0', '-4', '', 'abc', '501', '100000']:
        i.fill(bad); s = txt(o); t.ck('whole number of data bits, 1 to 500' in s, 'invalid "%s": %s' % (bad, s))
    i.fill('10.9'); s = txt(o); t.note('"10.9" → ' + s[-60:])
    i.fill('10')
    t.did.append('18 values of m incl. boundaries vs independent r; 0/negative/empty/junk/too large')
def w_hcov(t):
    h = t.pg.locator('#m2-hcov')
    for q in (1, 2, 4, 8):
        h.locator('[data-q="%d"]' % q).click(); s = txt(h.locator('p.note')); exp = ', '.join(str(p) for p in range(1, 12) if p & q)
        t.ck(exp in s and ("%ds place" % q) in s, 'r%d coverage exp %s: %s' % (q, exp, s))
        hi = [c.inner_text().strip() for c in h.locator('table tr').nth(0).locator('td').all() if 'font-weight' in (c.get_attribute('style') or '')]
        t.ck(sorted(map(int, hi)) == [p for p in range(1, 12) if p & q], 'r%d highlighted cells %s' % (q, hi))
    binrow = [c.inner_text().strip() for c in h.locator('table tr').nth(1).locator('td').all()]; t.ck(binrow == [format(p, '04b') for p in range(11, 0, -1)], 'binary row %s' % binrow)
    holds = [c.inner_text().strip() for c in h.locator('table tr').nth(2).locator('td').all()]; t.ck(holds == [('r%d' % p if p & (p - 1) == 0 else 'd') for p in range(11, 0, -1)], 'holds row %s' % holds)
    t.did.append('r1/r2/r4/r8 coverage and highlighted cells vs independent calc; binary and holds rows')
    fields(t, 'm2-hcovq', [['r1 r2 r8'], ['r8 r2 r1'], ['1,2,8'], ['1 2 8'], ['r1, r2, r8'], ['r1,r2 and r8'], ['R1 R2 R8'], ['128']],
           [(['r1 r2 r4 r8'], [0], '4s place'), (['r1 r2'], [0], None), (['r4'], [0], '4s place'), (['r8'], [0], None), (['abc'], [0], None), (['11'], [0], None)], ['r1r2r8'])
def w_hsend(t): step_player(t, 'm2-hsend', 5)
def w_hrecv(t): step_player(t, 'm2-hrecv', 5)
def w_ham(t):
    h = t.pg.locator('#m2-ham')
    def cur(): return ''.join(b.inner_text() for b in h.locator('.m2-bits .m2-b').all())
    def verify(label, cw):
        r = cur(); n = len(r); s = txt(h.locator('p.note')); syn, checks = ham_syn(r); nf = hd(r, cw)
        rows = h.locator('table tr').all()[1:]
        t.ck(len(rows) == len(checks), label + ' check rows')
        for row, (q, o) in zip(rows, checks):
            c = [x.inner_text().strip() for x in row.locator('td').all()]
            t.ck(c[0] == 'P%d' % q and c[2] == str(o) and (('fails' in c[3]) == (o % 2 == 1)) and c[1].replace(' ', '') == ','.join(str(p) for p in range(1, n + 1) if p & q), '%s row P%d: %s (exp ones %d)' % (label, q, c, o))
        t.ck('= %d.' % syn in s or '= %d ' % syn in s, '%s syndrome exp %d: %s' % (label, syn, s))
        if syn == 0: t.ck(('no error' in s) and (('bits are wrong' in s) == (nf > 0)), label + ' zero-syndrome text: ' + s)
        elif syn > n: t.ck('does not exist' in s, label + ' outside: ' + s)
        else:
            fixed = list(r); fixed[n - syn] = '1' if fixed[n - syn] == '0' else '0'; fixed = ''.join(fixed)
            t.ck('flips bit %d → %s' % (syn, fixed) in s, '%s fix exp bit %d → %s: %s' % (label, syn, fixed, s))
            t.ck(('Correct fix' in s) == (nf == 1) and ('Wrong fix' in s) == (nf != 1), '%s fix verdict (nf=%d): %s' % (label, nf, s))
            if nf == 1: t.ck(fixed == cw, label + ' single error not restored')
        return s
    cw = ham_enc('1001101'); t.ck(cw == '10011100101' and cur() == cw, 'default codeword %s' % cur()); verify('default', cw)
    for i in range(11):
        h.locator('.m2-bits .m2-b').nth(i).click(); s = verify('single flip pos %d' % (11 - i), cw); t.ck('= %d.' % (11 - i) in s, 'syndrome should be %d: %s' % (11 - i, s)); h.locator('.m2-bits .m2-b').nth(i).click()
    random.seed(4)
    for _ in range(12):
        for i in random.sample(range(11), random.choice([2, 2, 3])): h.locator('.m2-bits .m2-b').nth(i).click()
        s = verify('multi-flip', cw); t.multi = s; h.locator('[data-enc]').click()
    t.note('multi-error text example: ' + t.multi[-170:])
    for data in ['1', '0', '11', '1011', '0000', '1111111', '10101010101', '00000000000', '1 0 1 1']:
        h.locator('#m2hd').fill(data); h.locator('[data-enc]').click(); dd = data.replace(' ', ''); cw2 = ham_enc(dd); r = ham_r(len(dd))
        t.ck(cur() == cw2 and 'm = %d, so r = %d and n = %d' % (len(dd), r, len(dd) + r) in txt(h), 'encode %s exp %s got %s' % (data, cw2, cur())); verify('enc ' + data, cw2)
        n = len(cw2)
        for i in random.sample(range(n), min(n, 3)):
            h.locator('.m2-bits .m2-b').nth(i).click(); verify('enc %s flip %d' % (data, n - i), cw2); h.locator('.m2-bits .m2-b').nth(i).click()
    h.locator('#m2hd').fill('10101010101'); h.locator('[data-enc]').click(); t.ck(t.d.overflow() <= 0, 'overflow at 15-bit codeword')
    for bad in ['', 'abc', '102', '111111111111', '-1']:
        h.locator('#m2hd').fill(bad); h.locator('[data-enc]').click(); s = txt(h); t.ck('Type 1 to 11 data bits' in s, 'invalid "%s" not flagged: %s' % (bad, s[:80]))
    h.locator('#m2hd').fill('1001101'); h.locator('[data-enc]').click(); t.ck(cur() == cw, 'recover after invalid input')
    h.locator('#m2hd').fill('1011'); h.locator('#m2hd').press('Enter'); t.pg.wait_for_timeout(50)
    if cur() != ham_enc('1011'): t.note('pressing Enter in the dataword box does not encode (must click Encode)')
    t.did.append('default; every single-bit error (11) located and fixed; 12 multi-bit patterns; 9 other datawords (1–11 bits) encoded vs independent Hamming + flips; invalid input')
def w_b7(t):
    fields(t, 'm2-b7', [['7', '4', '4', '14']], [(['8', '4', '3', '14'], [0, 2], 'subtract 1'), (['7', '3', '4', '13'], [1, 3], None), (['', '', 'x', ''], [2], None)], ['7', '4', '14'])

TESTS = [(2, 'm2_burstrow', w_burstrow), (3, 'm2_burst', w_burst), (7, 'm2_cases', w_cases), (8, 'm2_b2a', w_b2a), (10, 'm2_chan', w_chan), (12, 'm2_hd', w_hd), (13, 'm2_dminp', w_dminp), (14, 'm2_code', w_code), (15, 'm2_b2', w_b2),
         (18, 'm2_c54', w_c54), (20, 'm2_par5', w_par5), (22, 'm2_p2ds', w_p2ds), (23, 'm2_p2d', w_p2d), (24, 'm2_b3', w_b3), (27, 'm2_cyc', w_cyc), (28, 'm2_x', w_x), (29, 'm2_enc', w_enc), (31, 'm2_dec', w_dec), (33, 'm2_b4', w_b4),
         (36, 'm2_poly', w_poly), (37, 'm2_std', w_std), (38, 'm2_perf', w_perf), (39, 'm2_c32', w_c32), (40, 'm2_b5', w_b5), (42, 'm2_ck4', w_ck4), (43, 'm2_wrapq', w_wrapq), (44, 'm2_cks', w_cks), (45, 'm2_swap', w_swap), (49, 'm2_corr', w_corr),
         (51, 'm2_hamr', w_hamr), (52, 'm2_hcov', w_hcov), (53, 'm2_hsend', w_hsend), (54, 'm2_hrecv', w_hrecv), (55, 'm2_ham', w_ham), (56, 'm2_b7', w_b7)]
only = sys.argv[2].split(',') if len(sys.argv) > 2 else None
with sync_playwright() as p:
    d = Deck(p, 2, W, H); d.pg.set_default_timeout(4000)
    for s, hk, fn in TESTS:
        if only and hk not in only: continue
        run(d, rec, s, hk, fn)
    d.close()
if not only: rec.save()
for r in rec.rows:
    if 'NOTE' in r['details'] and r['ok']: print('  notes', r['hook'], '::', r['details'][:1500])
