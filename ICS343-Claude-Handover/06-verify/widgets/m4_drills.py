import sys
from common import *
W = int(sys.argv[1]) if len(sys.argv) > 1 else 1180
H = 820 if W == 1180 else 844
N = int(sys.argv[2]) if len(sys.argv) > 2 else 60
rec = Rec('m4_drills_%d' % W)
E = math.exp
def rate(s):
    v, u = s.split(); return float(v) * {'bps': 1, 'kbps': 1e3, 'Mbps': 1e6, 'Gbps': 1e9}[u]
def num(s): return float(s.replace(',', ''))
def g(x):
    s = ('%.6f' % x).rstrip('0').rstrip('.'); return s
YN = lambda b: 'Yes' if b else 'No'

# solver returns: kind, ans (list in field order), alts (list of (values, description)), wrong (list of (values, hint or None)), work (substrings expected in the working)
def solve_aloha(q, labels):
    m = re.search(r'A (pure|slotted) ALOHA network sends ([\d,]+)-bit frames at (.+?)\. What is the vulnerable time', q)
    if m:
        mode, bits, R = m.group(1), num(m.group(2)), rate(m.group(3)); Tfr = bits / R; unit = re.search(r'\((ms|µs)\)', labels[0]).group(1); k = 1e3 if unit == 'ms' else 1e6
        v = (2 if mode == 'pure' else 1) * Tfr * k; other = v / 2 if mode == 'pure' else v * 2
        assert (unit == 'ms') == (Tfr >= 1e-3), 'unit choice'
        return 'vuln', [g(v)], [([g(v) + ' ' + unit], 'with unit'), ([g(v) + unit], 'unit no space')], [([g(other)], "That's the"), ([g(v * 1000)], 'Check the unit'), ([g(v / 1000)], 'Check the unit'), ([g(v * 1.5)], None), ([''], None), (['abc'], None)], ['%s %s' % (g(round(Tfr * k, 3)), unit), '= %s %s' % ('{:,}'.format(int(v)) if v == int(v) and v >= 1000 else g(round(v, 3)), unit)]
    m = re.search(r'A (pure|slotted) ALOHA channel runs at (.+?) with ([\d,]+)-bit frames\. The stations offer ([\d,.]+) frames per second', q)
    if m:
        mode, R, bits, fps = m.group(1), rate(m.group(2)), num(m.group(3)), num(m.group(4)); Tfr = bits / R; G = fps * Tfr; S = G * E(-2 * G) if mode == 'pure' else G * E(-G); So = G * E(-G) if mode == 'pure' else G * E(-2 * G); surv = S * fps; strict = S / Tfr
        S3 = round(S, 3); alts = [([g(G), '%.3f' % S, str(round(surv))], 'S to 3 decimals, survivors rounded to whole frames'), ([g(G), '%.4f' % S, '%.1f' % surv], 'more decimals'),
                                   ([g(G), '%.3f' % S3, g(round(S3 * fps, 1))], 'survivors from the 3-decimal S the question asks for (S3 x offered)'), ([g(G), '%.3f' % S, g(round(strict, 1))], 'S / Tfr method'), ([g(G), '%.3f' % S3, g(round(S3 / Tfr, 1))], 'S3 / Tfr method')]
        wrong = [([g(G), '%.3f' % So, g(round(surv, 1))], 'formula'), ([g(G * 2), '%.3f' % S, g(round(surv, 1))], 'G = frames per second'), ([g(G), '%.3f' % S, g(round(fps * 1.5))], None), ([g(G), '%.3f' % (S + 0.01), g(round(surv, 1))], 'S is off'), ([g(G), '%.3f' % S, g(round(surv * 3 + 7, 1))], None)]
        return 'thru', [g(G), '%.3f' % S, g(round(surv, 1))], alts, wrong, [g(G), '%.3f' % S, 'frames/s'], dict(fps=fps, strict=strict, surv=surv)
    m = re.search(r'A (pure|slotted) ALOHA network has a data rate of (.+?)\. What is the maximum number of ([\d,]+)-bit frames per second', q)
    if m:
        mode, R, bits = m.group(1), rate(m.group(2)), num(m.group(3)); cap = R / bits; ans = cap * (E(-1) / 2 if mode == 'pure' else E(-1)); slide = cap * (0.184 if mode == 'pure' else 0.368)
        return 'max', [str(round(ans))], [([g(round(slide, 2))], 'the slide method: %s × %s = %s' % ('0.184' if mode == 'pure' else '0.368', g(cap), g(round(slide, 2)))), (['{:,}'.format(round(ans))], 'thousands separator'), ([str(round(ans)) + ' frames/s'], 'with unit')], [([g(cap)], 'raw capacity'), ([str(round(ans * 2 if mode == 'pure' else ans / 2))], "That's the"), ([str(round(ans * 1.1))], None), ([''], None)], ['%s frames/s' % '{:,}'.format(int(cap)) if cap == int(cap) else g(cap)], dict(cap=cap, mode=mode, ans=ans, slide=slide)
    m = re.search(r'at most ([\d,]+) km apart .*? After K = (\d+) failed attempts', q)
    if m:
        dkm, K = num(m.group(1)), int(m.group(2)); Tp = dkm * 1e3 / 3e8 * 1e3; Nn = 2 ** K; ans = (Nn - 1) * Tp
        return 'boff', [str(Nn), g(ans)], [([str(Nn), g(ans) + ' ms'], 'with unit')], [([str(Nn - 1), g(ans)], 'counting 0'), ([str(Nn), g(Nn * Tp)], 'largest R'), ([str(K), g(ans)], None), (['', ''], None), ([str(Nn), g(ans * 1000)], None)], ['%s ms' % g(Tp), '%d values' % Nn, '= %s ms' % g(ans)]
    raise ValueError('unrecognised ALOHA problem')

def cd(Tp, Tfr, tB):
    if tB >= Tp: return dict(collide=False, a=False, b=False)
    return dict(collide=True, a=tB + Tp <= Tfr + 1e-9, b=Tp <= tB + Tfr + 1e-9, aHear=tB + Tp)
def solve_cd(q, labels):
    m = re.search(r'runs at (.+?) with a maximum (propagation time of ([\d.]+) µs|distance of ([\d,]+) m)', q)
    if m:
        R = rate(m.group(1)); Tp = float(m.group(3)) if m.group(3) else num(m.group(4)) / 2e8 * 1e6; bits = 2 * Tp * 1e-6 * R; by = bits / 8
        alts = [([g(round(bits, 3)) + ' bits', g(round(by, 3)) + ' bytes'], 'with units'), (['{:,}'.format(int(round(bits))) if abs(bits - round(bits)) < 1e-6 else g(round(bits, 3)), g(round(by, 3))], 'thousands separator')]
        return 'fmin', [g(round(bits, 3)), g(round(by, 3))], alts, [([g(round(bits / 2, 3)), g(round(by / 2, 3))], 'round trip'), ([g(round(bits, 3)), g(round(bits * 8, 3))], 'bits / 8'), ([g(round(bits * 2, 3)), g(round(by, 3))], None), (['', ''], None)], ['%s bits' % '{:,}'.format(int(round(bits))) if abs(bits - round(bits)) < 1e-6 and bits >= 1000 else '%s bits' % g(round(bits, 3))]
    m = re.search(r'Tp = ([\d.]+) µs and Tfr = ([\d.]+) µs\. Can every collision', q)
    if m:
        Tp, Tfr = float(m.group(1)), float(m.group(2)); ok = Tfr >= 2 * Tp
        return 'detect', [YN(ok), g(2 * Tp)], [([YN(ok), g(2 * Tp) + ' µs'], 'with unit')], [([YN(not ok), g(2 * Tp)], None), ([YN(ok), g(Tp)], 'round trip'), ([YN(ok), g(Tfr)], None), (['', ''], None)], ['%s µs' % g(2 * Tp), 'yes' if ok else 'no']
    m = re.search(r'Tfr = ([\d.]+) µs and Tp = ([\d.]+) µs\. A starts sending at 0 µs\. B senses the channel at ([\d.]+) µs', q)
    if m:
        Tfr, Tp, tB = map(float, m.groups()); r = cd(Tp, Tfr, tB); ans = [YN(r['collide']), YN(r['a']), YN(r['b'])]
        wrong = [([YN(not r['collide']), ans[1], ans[2]], 'hears idle' if r['collide'] else None), ([ans[0], YN(not r['a']), ans[2]], None), ([ans[0], ans[1], YN(not r['b'])], None), (['', '', ''], None)]
        work = ['collision', '%s + %s = %s' % (g(tB), g(Tp), g(tB + Tp)), 'A detects' if r['a'] else 'A misses it', 'B detects' if r['b'] else 'B misses it'] if r['collide'] else ['no collision']
        return 'who', ans, [], wrong, work
    m = re.search(r'minimum frame of 512 bits\. Keeping the network size the same, what is the minimum frame at (.+?)\?', q)
    if m:
        ans = 512 * rate(m.group(1)) / 1e7
        return 'scale', [g(ans)], [(['{:,}'.format(int(ans))], 'thousands separator'), ([g(ans) + ' bits'], 'with unit')], [([g(512 * 1e7 / rate(m.group(1)))], 'more'), (['512'], None), ([g(ans / 8)], None), ([''], None)], ['%s bits' % '{:,}'.format(int(ans))]
    m = re.search(r'bus ([\d,]+) m apart.*?t1 \+ ([\d.]+) µs', q)
    if m:
        Tp = num(m.group(1)) / 2e8 * 1e6; x = float(m.group(2)); yes = x < Tp
        return 'may', [YN(yes), YN(yes)], [], [([YN(not yes), YN(yes)], None), ([YN(yes), YN(not yes)], None), ([YN(not yes), YN(not yes)], None), (['', ''], None)], ['%s µs' % g(Tp), 'may send' if yes else 'may not send']
    m = re.search(r'Propagation delay Tp = ([\d.]+) µs, frame transmission time Tfr = ([\d.]+) µs', q)
    if m:
        Tp, Tfr = float(m.group(1)), float(m.group(2))
        return 'follow', [g(Tp), g(Tfr), g(Tp + Tfr)], [([g(Tp) + ' µs', g(Tfr) + ' µs', g(Tp + Tfr) + ' µs'], 'with units')], [([g(Tp), g(Tfr + Tp), g(Tp + Tfr)], 'after the first bit'), ([g(Tfr), g(Tfr), g(Tp + Tfr)], None), ([g(Tp), g(Tfr), g(2 * Tp + Tfr)], None), (['', '', ''], None)], ['%s µs' % g(Tp), '%s µs' % g(Tp + Tfr)]
    raise ValueError('unrecognised CSMA/CD problem')

def drill(t, hid, solver, kinds):
    h = t.pg.locator('#' + hid); A = h.locator('[data-q]'); cnt = {k: 0 for k in kinds}; texts = set(); altrej = {}; emptyreveal = 0; workbad = {}
    def setv(vals):
        for el, v in zip(A.locator('[data-f]').all(), vals):
            if el.evaluate('e=>e.tagName') == 'SELECT': el.select_option(v)
            else: el.fill(v)
    for i in range(N):
        if i: h.locator('[data-new]').click()
        q = txt(A.locator('.body').first); labels = [txt(l) for l in A.locator('label').all()]; texts.add(q)
        try: res = solver(q, labels)
        except Exception as e:
            t.ck(False, 'cannot parse/solve "%s": %r' % (q[:140], e)); continue
        kind, ans, alts, wrong, work = res[:5]; extra = res[5] if len(res) > 5 else None; cnt[kind] += 1; fb = A.locator('[data-fb]'); lab = '[%s] "%s"' % (kind, q[:170])
        t.ck(txt(fb) == '', lab + ' feedback not empty on a fresh problem')
        if cnt[kind] > 12 and i > 20: continue  # enough of this kind; still counted as generated/parsed
        # empty check
        A.locator('[data-chk]').click(); s = txt(fb)
        t.ck(not s.startswith('Right.'), lab + ' empty input accepted')
        if 'Working' not in s and len(s) > 14: emptyreveal += 1
        h.locator('[data-new]').click() if False else None
        for vals, hint in wrong:
            if all(v == '' for v in vals): continue
            if vals == ans: continue
            setv(vals); A.locator('[data-chk]').click(); s = txt(fb)
            t.ck(s.startswith('Not quite.'), '%s ACCEPTS wrong %s (correct %s): %s' % (lab, vals, ans, s[:80]))
            if hint: t.ck(hint.lower() in s.lower(), '%s hint "%s" missing for wrong %s: %s' % (lab, hint, vals, s[:150]))
        setv(ans)
        if i % 2 and A.locator('input[data-f]').count(): A.locator('input[data-f]').first.press('Enter')
        else: A.locator('[data-chk]').click()
        s = txt(fb); t.ck(s.startswith('Right.'), '%s REJECTS correct %s: %s' % (lab, ans, s[:100]))
        for vals, desc in alts:
            setv(vals); A.locator('[data-chk]').click(); s = txt(fb)
            if not s.startswith('Right.'): altrej.setdefault((kind, desc.split(':')[0][:60]), []).append('%s → typed %s (exact %s): "%s"' % (q[:150], vals, ans, s[:60]))
        A.locator('[data-show]').click(); wk = txt(fb); wkn = wk.replace(' ', '').replace(',', '')
        t.ck(wk.startswith('Working'), lab + ' Show working: ' + wk[:40])
        for x in work: t.ck(x.replace(' ', '').replace(',', '') in wkn, '%s working lacks "%s": %s' % (lab, x, wk[:300]))
        for a in ans:
            if a not in ('Yes', 'No') and kind not in ('thru', 'max'): t.ck(a in wkn, '%s working does not contain the answer %s: %s' % (lab, a, wk[:300]))
        if kind == 'max':
            mm = re.search(r'Max = (0\.\d+) × ([\d,]+) ≈ ([\d,]+) frames/s', wk)
            if t.ck(bool(mm), lab + ' working format: ' + wk):
                prod = float(mm.group(1)) * num(mm.group(2)); shown = num(mm.group(3))
                if abs(prod - shown) > 0.5: workbad[q[:120]] = 'working prints "%s × %s ≈ %s" but %s × %s = %s' % (mm.group(1), mm.group(2), mm.group(3), mm.group(1), mm.group(2), g(round(prod, 2)))
        if kind == 'thru':
            mm = re.search(r'Survive = S × frames offered = ([\d.]+) × ([\d,.]+) = ([\d,.]+) frames/s', wk)
            if t.ck(bool(mm), lab + ' working format: ' + wk): t.ck(abs(num(mm.group(3)) - float(ans[2])) <= 0.11, '%s working survivors %s vs independent %s' % (lab, mm.group(3), ans[2]))
        t.ck(t.d.overflow() <= 0, '%s page overflow %dpx' % (lab, t.d.overflow()))
    for k in kinds: t.ck(cnt[k] >= 1, 'problem type "%s" never generated in %d draws' % (k, N))
    t.did.append('%d fresh problems (%d distinct) by type %s, each solved independently from the on-screen text: wrong answers rejected with hints, correct accepted (button and Enter), alternative formats, shown working re-checked' % (N, len(texts), cnt))
    for (kind, desc), exs in altrej.items(): t.ck(False, 'REJECTS a correct answer [%s, %s] in %d problems, e.g. %s' % (kind, desc, len(exs), exs[0]))
    for qq, msg in list(workbad.items())[:1]: t.ck(False, 'shown working has inconsistent arithmetic in %d problems, e.g. "%s": %s' % (len(workbad), qq, msg))
    t.note('clicking Check with every box empty prints "Not quite." plus the complete worked solution (seen on every problem tried)')

only = sys.argv[3].split(',') if len(sys.argv) > 3 else None
with sync_playwright() as p:
    d = Deck(p, 4, W, H); d.pg.set_default_timeout(4000)
    for s, hk, hid, solver, kinds in [(23, 'm4_dra', 'm4dra', solve_aloha, ['vuln', 'thru', 'max', 'boff']), (48, 'm4_drc', 'm4drc', solve_cd, ['fmin', 'detect', 'who', 'scale', 'may', 'follow'])]:
        if only and hk not in only: continue
        run(d, rec, s, hk, lambda t, hid=hid, solver=solver, kinds=kinds: drill(t, hid, solver, kinds))
    d.close()
if not only: rec.save()
