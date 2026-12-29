import sys
from common import *
from calc import *
W = int(sys.argv[1]) if len(sys.argv) > 1 else 1180
H = 820 if W == 1180 else 844
N = int(sys.argv[2]) if len(sys.argv) > 2 else 18
rec = Rec('m2_drills_%d' % W)
WRAPJS = """(root)=>{var out=[];root.querySelectorAll('pre').forEach(function(p){var cs=getComputedStyle(p),lh=parseFloat(cs.lineHeight),pad=parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom),n=p.textContent.replace(/\\n+$/,'').split('\\n').length,rows=Math.round((p.clientHeight-pad)/lh);if(rows>n)out.push(n+' text lines drawn as '+rows+' rows (white-space:'+cs.whiteSpace+')')});return out}"""

def rate(s):
    v, u = s.split(); return float(v) * {'bps': 1, 'kbps': 1e3, 'Mbps': 1e6, 'Gbps': 1e9}[u]
def dur(s):
    v, u = s.split(); return float(v) * {'s': 1, 'ms': 1e-3, 'µs': 1e-6}[u]

# each solver: text -> dict(ans=[per-field correct values or select index], alts=[alternative correct sets], wrong=[(set, hint or None)], work=[substrings expected in working])
def s_burst(q):
    m = re.search(r'lasts (.+?) on a link running at (.+?)\. What', q); b = rate(m.group(2)) * dur(m.group(1)); bi = int(round(b)); assert abs(b - bi) < 1e-6
    return dict(ans=[str(bi)], alts=[['{:,}'.format(bi)], ['%d bits' % bi], ['%.1f' % bi]], wrong=[([str(bi * 1000)], 'Off by 1000'), ([str(bi + 1)], None), (['abc'], None), (['-%d' % bi], None)] + ([([('%g' % (bi / 8))], 'bytes')] if bi % 8 == 0 else []), work=['{:,} bits'.format(bi)])
def s_parbit(q):
    m = re.search(r'Using (even|odd) parity, find the parity bit for the data (\d+)', q); o = m.group(2).count('1'); p = o % 2 if m.group(1) == 'even' else (o + 1) % 2
    return dict(ans=[str(p)], alts=[[' %d ' % p]], wrong=[([str(1 - p)], 'parity'), (['2'], None), (['x'], None)], work=['has %d ones' % o, 'parity bit is %d' % p, m.group(2) + str(p)])
def s_parrx(q):
    m = re.search(r'uses (even|odd) parity .*? receives (\d+)\.', q); o = m.group(2).count('1'); ok = (o % 2 == 0) if m.group(1) == 'even' else (o % 2 == 1)
    return dict(ans=[0 if ok else 1], alts=[], wrong=[([1 if ok else 0], None)], work=['has %d ones' % o, 'accepted' if ok else 'discarded'])
def s_hdpair(q):
    m = re.search(r'd\((\d+), (\d+)\)', q); a, b = m.groups(); d = hd(a, b); n = len(a)
    return dict(ans=[str(d)], alts=[[' %d' % d]], wrong=[([str(d + 1)], None), (['abc'], None)] + ([([str(n - d)], 'agree')] if n - d != d else []), work=['%s ⊕ %s = %s' % (a, b, xor(a, b)), 'd = %d' % d])
def s_hdcode(q):
    ws = re.search(r'codewords: ([\d, ]+)\.', q).group(1).split(', '); assert len(ws) == 4
    dm = min(hd(a, b) for a, b in itertools.combinations(ws, 2)); s, tt = dm - 1, (dm - 1) // 2
    wr = [([str(dm), str(dm), str(tt)], 's + 1'), ([str(dm + 1), str(s), str(tt)], None), ([str(dm), str(s), str(tt + 1)], '2t + 1')]
    return dict(ans=[str(dm), str(s), str(tt)], alts=[], wrong=wr, work=['dmin = %d' % dm, '= %d. Correct' % s] + ['d(%s, %s) = %d' % (a, b, hd(a, b)) for a, b in itertools.combinations(ws, 2)])
def s_crctx(q):
    m = re.search(r'Dataword (\d+), divisor (\d+)\.', q); d, g = m.groups(); r = len(g) - 1; rem = crc_rem(d + '0' * r, g); cw = d + rem
    wrong = [([xor(rem, '0' * (r - 1) + '1'), cw], None), ([rem, d + '0' * r], 'ends in zeros') if rem != '0' * r else ([rem, d], None), (['abc', ''], None)]
    if rem[0] == '0' and '1' in rem: wrong.append(([rem.lstrip('0'), cw], 'always has %d bits' % r))
    return dict(ans=[rem, cw], alts=[[' '.join(rem), d + ' ' + rem]], wrong=wrong, work=['Remainder %s' % rem, '= %s' % cw], d=d, g=g)
def s_crcrx(q):
    m = re.search(r'divisor (\d+) and receives (\d+)\.', q); g, c = m.groups(); syn = crc_rem(c, g); acc = '1' not in syn
    return dict(ans=[syn, 0 if acc else 1], alts=[], wrong=[([syn, 1 if acc else 0], None), ([xor(syn, '0' * (len(g) - 2) + '1'), 0 if acc else 1], None), ([syn + '0', 0 if acc else 1], 'does not append zeros')], work=['Syndrome %s' % syn, 'accepts' if acc else 'discards'])
def s_ck4(q):
    it = [int(x) for x in re.search(r'The data is ([\d, ]+)\.', q).group(1).split(', ')]; sm, c = cksum(it, 4); s = sum(it)
    wrong = [([str(sm)], 'wrapped sum') if sm != c else ([str((c + 1) % 16)], None), ([str((c + 3) % 16)], None), (['16'], None), (['x'], None)]
    nc = 15 - (s % 16)
    if nc != c and nc != sm: wrong.append(([str(nc)], 'dropped the carry'))
    return dict(ans=[str(c)], alts=[[format(c, '04b')], [' %d ' % c]], wrong=wrong, work=['Sum = %d = %s' % (s, format(s, 'b')), '%s (%d)' % (format(c, '04b'), c)])
def s_ck16(q):
    it = [int(x, 16) for x in re.findall(r'0x([0-9A-F]{4})', q)]; assert len(it) == 3; sm, c = cksum(it, 16)
    return dict(ans=['0x%04X' % c], alts=[['%04X' % c], ['%04x' % c], ['0x%04x' % c]], wrong=[(['0x%04X' % sm], 'wrapped sum') if sm != c else (['0x0001'], None), (['0x%04X' % ((c + 1) & 0xFFFF)], None), ([str(c) if not re.fullmatch(r'[0-9a-fA-F]{1,4}', str(c)) else 'zz'], None), (['xyz'], None)], work=['Sum = 0x%X' % sum(it), '0x%04X' % c])
def s_ckrx(q):
    m = re.search(r'gets the data ([\d, ]+) and the checksum (\d+)\.', q); it = [int(x) for x in m.group(1).split(', ')] + [int(m.group(2))]; sm, c = cksum(it, 4); acc = c == 0
    wrong = [([str(c), 1 if acc else 0], None), ([str((c + 1) % 16), 0 if acc else 1], None)]
    if sm != c: wrong.append(([str(sm), 0 if acc else 1], 'before complementing'))
    return dict(ans=[str(c), 0 if acc else 1], alts=[[format(c, '04b'), 0 if acc else 1]], wrong=wrong, work=['Sum = %d = %s' % (sum(it), format(sum(it), 'b')), 'Complement = %d' % c, 'accept' if acc else 'reject'])
def s_hamsize(q):
    m = int(re.search(r'protect (\d+) data bits', q).group(1)); r = ham_r(m)
    return dict(ans=[str(r), str(m + r)], alts=[['%d bits' % r, '%d bits' % (m + r)]], wrong=[([str(r - 1), str(m + r - 1)], 'falls short'), ([str(r + 1), str(m + r + 1)], None), ([str(r), str(m)], None)], work=['r = %d' % r, '= %d bits' % (m + r)])
def s_hamfix(q):
    c = re.search(r'Received (\d{7})\.', q).group(1); syn, checks = ham_syn(c)
    wrong = [([str((syn + 1) % 8)], None), (['8'], None), (['x'], None)]
    rev = int(format(syn, '03b')[::-1], 2)
    if rev != syn and 1 <= rev <= 7: wrong.append(([str(rev)], 'backwards'))
    w = ['P%d: positions %s → %d ones' % (q_, ', '.join(str(p) for p in range(1, 8) if p & q_), o) for q_, o in checks] + ['= %d' % syn]
    if syn:
        fx = list(c); fx[7 - syn] = '1' if fx[7 - syn] == '0' else '0'; w.append('flip position %d: %s' % (syn, ''.join(fx)))
        # the corrected word must be a valid codeword
        assert ham_syn(''.join(fx))[0] == 0
    return dict(ans=[str(syn)], alts=[[' %d' % syn]], wrong=wrong, work=w)

DR = [(4, 'm2_dburst', 'm2-dburst', [(None, s_burst)]),
      (16, 'm2_dhd', 'm2-dhd', [('pair', s_hdpair), ('code', s_hdcode)]),
      (25, 'm2_dpar', 'm2-dpar', [('bit', s_parbit), ('rx', s_parrx)]),
      (34, 'm2_dcrc', 'm2-dcrc', [('tx', s_crctx), ('rx', s_crcrx)]),
      (46, 'm2_dck', 'm2-dck', [('c4', s_ck4), ('c16', s_ck16), ('rx', s_ckrx)]),
      (57, 'm2_dham', 'm2-dham', [('size', s_hamsize), ('fix', s_hamfix)])]

def drill(t, hid, cats):
    h = t.pg.locator('#' + hid); A = h.locator('[data-q]'); seen = {}
    def setv(vals):
        for k, v in enumerate(vals):
            el = A.locator('[data-f="%d"]' % k)
            if el.evaluate('e=>e.tagName') == 'SELECT': el.select_option('' if v == '' else str(v))
            else: el.fill(str(v))
    def marks(n): return [A.locator('[data-m="%d"]' % k).inner_text().strip() for k in range(n)]
    for cat, solver in cats:
        if cat: h.locator('[data-c="%s"]' % cat).click()
        texts = set(); stats = dict(n=0, alts=0, wrongs=0, hints=0)
        for i in range(N):
            if i: h.locator('[data-new]').click()
            q = txt(A.locator('.body').first); texts.add(q)
            try: S = solver(q)
            except Exception as e:
                t.ck(False, '[%s] cannot parse/solve "%s": %r' % (cat, q[:120], e)); continue
            n = len(S['ans']); fb = A.locator('[data-fb]'); lab = '[%s] "%s"' % (cat or '', q[:150])
            A.locator('[data-a=chk]').click(); t.ck('Type an answer first' in txt(fb), lab + ' empty check: ' + txt(fb)[:60])
            order = i % 3
            if order == 2:  # open working first
                A.locator('[data-a=work]').click()
            for vals, hint in S['wrong']:
                setv(vals); A.locator('[data-a=chk]').click(); s = txt(fb); stats['wrongs'] += 1
                t.ck(s.startswith('Not yet.'), '%s ACCEPTS wrong %s (correct %s): %s' % (lab, vals, S['ans'], s[:80]))
                exp = ['✗' if (str(v) != str(a) and v != '') else ('' if v == '' else '✓') for v, a in zip(vals, S['ans'])]
                if hint:
                    stats['hints'] += 1; t.ck(hint.lower() in s.lower(), '%s hint "%s" missing for %s: %s' % (lab, hint, vals, s[:140]))
            setv(S['ans'])
            if order == 1 and A.locator('input[data-f]').count(): A.locator('input[data-f]').first.press('Enter')
            else: A.locator('[data-a=chk]').click()
            s = txt(fb); m = marks(n)
            t.ck(s.startswith('Right.') and all(x == '✓' for x in m), '%s REJECTS correct %s: marks %s, fb %s' % (lab, S['ans'], m, s[:80]))
            for alt in S['alts']:
                setv(alt); A.locator('[data-a=chk]').click(); s = txt(fb); stats['alts'] += 1
                t.ck(s.startswith('Right.'), '%s REJECTS correct answer in format %s: %s' % (lab, alt, s[:80]))
            A.locator('[data-a=work]').click(); wk = txt(fb); wkn = wk.replace(' ', '')
            for x in S['work']: t.ck(x.replace(' ', '') in wkn, '%s working lacks "%s": %s' % (lab, x, wk[:400]))
            if solver is s_crctx or solver is s_crcrx:
                # verify the drawn division in the working against an independent one
                pre = A.locator('pre.m2-div')
                if pre.count():
                    lines = [x.rstrip() for x in pre.first.inner_text().split('\n') if x.strip()]
                    if solver is s_crctx: dv, g = S['d'] + '0' * (len(S['g']) - 1), S['g']
                    else:
                        mm = re.search(r'divisor (\d+) and receives (\d+)\.', q); g, dv = mm.groups()
                    st = crc_quot_steps(dv, g); t.ck(lines[0].replace(' ', '') == ''.join(x['q'] for x in st), lab + ' quotient line %s' % lines[0])
                    t.ck(lines[-1].replace(' ', '') == crc_rem(dv, g), lab + ' last row of working %s' % lines[-1])
                    subs = [l.replace(' ', '') for l in lines[2::3]]; t.ck(subs == [x['sub'] for x in st], lab + ' subtracted rows differ')
                    wr = t.pg.evaluate(WRAPJS, A.element_handle())
                    if wr: t.wrap = (q[:80], wr)
                else: t.ck(False, lab + ' no division shown in working')
            stats['n'] += 1
            t.ck(t.d.overflow() <= 0, '%s page overflow %dpx' % (lab, t.d.overflow()))
        t.ck(len(texts) >= min(N, 8), '[%s] only %d distinct problems in %d draws' % (cat, len(texts), N))
        t.did.append('%s: %d fresh problems solved independently (%d distinct); empty check, %d wrong answers rejected (%d hints verified), correct accepted, %d alt-format checks, working verified' % (cat or 'drill', stats['n'], len(texts), stats['wrongs'], stats['hints'], stats['alts']))
    if getattr(t, 'wrap', None): t.ck(False, 'long-division in "Show working" is line-wrapped (broken layout): %s' % (t.wrap,))

only = sys.argv[3].split(',') if len(sys.argv) > 3 else None
with sync_playwright() as p:
    d = Deck(p, 2, W, H); d.pg.set_default_timeout(4000)
    for s, hk, hid, cats in DR:
        if only and hk not in only: continue
        run(d, rec, s, hk, lambda t, hid=hid, cats=cats: drill(t, hid, cats))
    d.close()
if not only: rec.save()
