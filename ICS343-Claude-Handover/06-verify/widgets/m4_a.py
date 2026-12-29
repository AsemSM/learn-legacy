import sys
from common import *
W = int(sys.argv[1]) if len(sys.argv) > 1 else 1180
H = 820 if W == 1180 else 844
rec = Rec('m4_a_%d' % W)
E = math.exp
def fmt(x, d=3):
    s = ('%.' + str(d) + 'f') % (x + 0.0)
    if '.' in s: s = s.rstrip('0').rstrip('.')
    return '0' if s == '-0' else s
def commas(x):
    p = str(x).split('.'); p[0] = '{:,}'.format(int(p[0])); return '.'.join(p)
def setrange(loc, v):
    loc.evaluate("(e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))}", str(v))
def kbd_range(t, loc, label):
    v0 = float(loc.input_value()); loc.focus(); loc.press('ArrowRight'); v1 = float(loc.input_value()); loc.press('ArrowLeft')
    t.ck(v1 != v0, label + ' slider does not respond to keyboard')

def w_coll(t): predict(t, 'm4coll', 3, 4)
def w_tax(t):
    FAM = {'ALOHA': 0, 'CSMA': 0, 'CSMA/CD': 0, 'CSMA/CA': 0, 'Reservation': 1, 'Polling': 1, 'Token passing': 1, 'FDMA': 2, 'TDMA': 2, 'CDMA': 2}
    NAMES = ['Random access', 'Controlled access', 'Channelization']
    h = t.pg.locator('#m4tax')
    for rnd, wrong_at in enumerate([set(), {1, 4, 8}, set(range(10))]):
        seen = []
        for k in range(10):
            s = txt(h); m = re.search(r'(\d+) of 10\. Where does (.+?) belong\?', s)
            if not t.ck(bool(m) and int(m.group(1)) == k + 1, 'round %d item %d prompt: %s' % (rnd, k, s[:80])): return
            name = m.group(2); seen.append(name); a = FAM[name]; pick = a if k not in wrong_at else (a + 1) % 3
            h.locator('[data-j="%d"]' % pick).click(); s = txt(h.locator('[data-fb]'))
            if pick == a: t.ck(s.startswith('Right.'), '%s → %s should be right: %s' % (name, NAMES[pick], s[:60]))
            else: t.ck(s.startswith("It's " + NAMES[a]), '%s → %s should be corrected to %s: %s' % (name, NAMES[pick], NAMES[a], s[:60]))
            t.ck(all(h.locator('[data-j="%d"]' % j).is_disabled() for j in range(3)), 'choices not locked')
            t.ck('right' in h.locator('[data-j="%d"]' % a).get_attribute('class'), 'right family not highlighted for ' + name)
            h.locator('[data-nx]').click()
        t.ck(sorted(seen) == sorted(FAM), 'round %d items %s' % (rnd, seen))
        s = txt(h); t.ck('%d of 10 sorted right' % (10 - len(wrong_at)) in s, 'round %d score exp %d: %s' % (rnd, 10 - len(wrong_at), s))
        t.ck(('map is in your head' in s) == (not wrong_at), 'end message: ' + s)
        h.locator('[data-again]').click()
    t.did.append('3 full rounds of 10 (all right → 10/10, 3 wrong → 7/10, all wrong → 0/10), feedback and score checked, Sort again')
def w_pure(t):
    predict(t, 'm4pq', 0, 4)
    f = t.pg.locator('#m4pfig'); oks = f.locator('svg text', has_text='OK').count(); t.ck(oks == 2, 'reveal should mark 2 survivors, shows %d' % oks)
    # independent survivor count from frame intervals
    PF = [[(0, 1), (1.6, 2.6)], [(1.3, 2.3), (3.7, 4.7)], [(1.1, 2.1), (5.5, 6.5)], [(1.5, 2.5), (4.2, 5.2)]]
    fr = [(i, a, b) for i, r in enumerate(PF) for a, b in r]; surv = [x for x in fr if not any(y != x and y[1] < x[2] and x[1] < y[2] for y in fr)]
    t.ck([(s[0], s[1]) for s in surv] == [(0, 0), (2, 5.5)], 'independent survivors %s' % surv)
    rects = f.locator('svg rect[rx="3"]').count(); t.ck(rects == 8, '%d frames drawn' % rects)
    t.did.append('figure: 8 frames, reveal marks exactly the 2 survivors (independent overlap check)')
def w_slot(t):
    predict(t, 'm4sq', 1, 4)
    f = t.pg.locator('#m4sfig'); oks = f.locator('svg text', has_text='OK').count(); t.ck(oks == 4, 'reveal should mark 4 survivors, shows %d' % oks)
    t.did.append('figure reveal marks 4 survivors')
def flow_hi(h):
    return h.evaluate("""e=>{var o=[];e.querySelectorAll('svg rect,svg polygon').forEach(function(n){if((n.getAttribute('style')||'').indexOf('stroke-width:2.2')>=0){var x=n.nextElementSibling;o.push(x?x.textContent:'?')}});return o}""")
def w_aflow(t):
    h = t.pg.locator('#m4aflow'); seq = []
    for k in range(7):
        seq.append(flow_hi(h))
        if k < 6: h.locator('[data-a=step]').click()
    t.note('highlighted boxes per step: %s' % seq); h.locator('[data-a=reset]').click(); step_player(t, 'm4aflow', 7)
def w_cdflow(t):
    h = t.pg.locator('#m4cdflow'); seq = []
    for k in range(7):
        seq.append(flow_hi(h))
        if k < 6: h.locator('[data-a=step]').click()
    t.note('highlighted boxes per step: %s' % seq); h.locator('[data-a=reset]').click(); step_player(t, 'm4cdflow', 7)
def w_why(t): step_player(t, 'm4why', 4)
def w_first(t): step_player(t, 'm4first', 4)
def w_backoff(t):
    h = t.pg.locator('#m4boff'); K = h.locator('[data-i=K]'); u = h.locator('[data-i=u]'); un = h.locator('[data-i=unit]'); o = h.locator('[data-o]')
    kbd_range(t, K, 'K')
    for unit, uv in [('ms', 2), ('µs', 51.2), ('ms', 0.5)]:
        un.select_option(unit); u.fill(str(uv))
        for k in range(16):
            setrange(K, k); s = txt(o); N = 2 ** k
            t.ck(txt(h.locator('[data-v]')) == str(k), 'K label')
            if k == 0: t.ck('R can only be 0' in s, 'K=0 text: ' + s)
            else: t.ck('K = %d' % k in s and '2%d − 1 = %s' % (k, commas(N - 1)) in s and '%s choices' % commas(N) in s, 'K=%d choices text: %s' % (k, s))
            t.ck('Longest wait: %s %s' % (commas(fmt((N - 1) * uv)), unit) in s, 'K=%d u=%s longest exp %s: %s' % (k, uv, commas(fmt((N - 1) * uv)), s[-80:]))
            cells = h.locator('[data-cells] span').all()
            if N <= 32:
                ct = [txt(c) for c in cells]; t.ck(ct == ['R=%d %s %s' % (r, fmt(r * uv), unit) for r in range(N)], 'K=%d cells %s' % (k, ct[:4]))
            else: t.ck('too many to draw' in txt(h.locator('[data-cells]')), 'K=%d cell placeholder' % k)
    un.select_option('ms'); u.fill('2'); setrange(K, 3); s = txt(o); t.ck('{0, 2, 4, 6, 8, 10, 12, 14} ms' in s and 'Longest wait: 14 ms' in s, 'K=3, 2 ms: ' + s)
    picks = set()
    for _ in range(25):
        h.locator('[data-roll]').click(); s = txt(o); m = re.search(r'Picked R = (\d+), so this station waits ([\d.]+) ms', s)
        if t.ck(bool(m), 'roll text: ' + s[-80:]):
            r = int(m.group(1)); picks.add(r); t.ck(0 <= r <= 7 and float(m.group(2)) == r * 2, 'roll R=%s wait %s' % (m.group(1), m.group(2)))
    t.ck(len(picks) >= 5, 'random R not varied: %s' % picks)
    for bad in ['0', '-2', '', 'abc']:
        u.fill(bad); t.ck('Type a positive unit' in txt(o), 'invalid unit "%s": %s' % (bad, txt(o)[:60]))
    stale = h.locator('[data-cells] span').count()
    if stale: t.note('with an invalid unit the old R cells (%d) stay on screen under the error message' % stale)
    u.fill('1e9'); s = txt(o); t.note('unit 1e9 → ' + s[-70:]); u.fill('0.0001'); s = txt(o); t.note('unit 0.0001 → ' + s[-90:])
    u.fill('2'); setrange(K, 15); t.ck(t.d.overflow() <= 0, 'overflow K=15')
    setrange(K, 5); t.ck(t.d.overflow() <= 0, 'overflow K=5 (32 cells)'); setrange(K, 2)
    t.did.append('K = 0..15 × 3 units: choices, longest wait and every cell vs independent calc; 25 random picks; invalid/huge/tiny unit; keyboard')
    typecheck(t, 'm4boffq', ['14', '14 ms', '14ms', '14.0', ' 14 '], [('16', 'only goes up to'), ('6', 'K = 2'), ('7', 'largest R'), ('8', 'how many values'), ('12', None), ('28', None)], 'Answer: 14')
    try_formats(t, 'm4boffq', ['0.014 s', '14 milliseconds', '7 x 2 = 14', '14,0', 'fourteen'])
def vuln(t, hid, start_mode):
    h = t.pg.locator('#' + hid); xs = h.locator('[data-x]'); note = h.locator('[data-t]')
    t.ck(h.locator('[data-m=%s]' % start_mode).get_attribute('aria-pressed') == 'true', 'start mode should be ' + start_mode)
    kbd_range(t, xs, 'offset')
    for mode in [start_mode, 'slot' if start_mode == 'pure' else 'pure']:
        h.locator('[data-m=%s]' % mode).click()
        for i in range(-36, 37):
            x = i * 0.05; setrange(xs, '%.2f' % x); s = txt(note); svg = txt(h.locator('svg'))
            if mode == 'pure':
                hit = abs(x) < 1 - 1e-9; t.ck(('both destroyed' in s) == hit and ('both survive' in s) == (not hit), 'pure x=%.2f exp collide=%s: %s' % (x, hit, s[:110]))
                t.ck('vulnerable time = 2 × Tfr' in svg, 'pure window label: ' + svg[-40:])
                if abs(x) > 1e-9: t.ck(('%s Tfr %s A' % (fmt(abs(x), 2), 'before' if x < 0 else 'after')) in s, 'pure x=%.2f wording: %s' % (x, s[:60]))
            else:
                start = math.ceil(x - 1e-9); hit = start == 0  # ready in (t-Tfr, t]
                t.ck(("That's A's slot: both destroyed" in s) == hit and ('both survive' in s) == (not hit), 'slotted x=%.2f exp collide=%s: %s' % (x, hit, s[:140]))
                lab = 't' if start == 0 else ('t + %sTfr' % ('' if start == 1 else start) if start > 0 else 't − %sTfr' % ('' if start == -1 else -start))
                t.ck(('slot boundary ' + lab + '.') in s, 'slotted x=%.2f boundary exp "%s": %s' % (x, lab, s[:140]))
                t.ck('vulnerable time = Tfr' in svg, 'slotted window label')
    h.locator('[data-m=%s]' % start_mode).click(); setrange(xs, 0.5)
    t.did.append('%s: both versions, all 73 slider positions (−1.8…1.8) vs independent collision rule, boundaries ±Tfr and 0, keyboard' % hid)
def w_vulnP(t): vuln(t, 'm4vuln', 'pure')
def w_vulnS(t): vuln(t, 'm4vuln2', 'slot')
def w_cfq(t):
    typecheck(t, 'm4cfq', ['8', '8 ms', '8ms', '8.0', '8 milliseconds'], [('4', 'twice'), ('0.25', 'Flip'), ('.5', 'Flip'), ('16', None), ('2', None)], 'Answer: 8')
    try_formats(t, 'm4cfq', ['0.008 s', '0.008', '8000 µs', '8e-3 s', '2 x 4 = 8'])
def w_d1(t):
    typecheck(t, 'm4d1', ['2, 1', '2 1', '2,1', '2 ms, 1 ms', '2ms,1ms', 'pure 2, slotted 1', '2; 1', '2 / 1'], [('1, 2', 'Swapped'), ('1, 0.5', 'itself'), ('2, 2', 'halves'), ('2000, 1000', 'µs'), ('2', None), ('1', None), ('2, 1, 3', None), ('4, 2', None)], 'Answer: 2, 1')
    try_formats(t, 'm4d1', ['2-1', '2 and 1', '0.002, 0.001', '2.0, 1.0', 'pure = 2 ms and slotted = 1 ms', '2 ms 1 ms', '2ms/1ms'])
def w_curve(t):
    h = t.pg.locator('#m4curve'); gi = h.locator('[data-g]'); note = h.locator('[data-t]'); kbd_range(t, gi, 'G')
    def verify(G):
        s = txt(note); sp, ss = G * E(-2 * G), G * E(-G)
        t.ck('pure S = %s × e−%s = %.3f' % (fmt(G, 2), fmt(2 * G, 2), sp) in s and 'slotted S = %s × e−%s = %.3f' % (fmt(G, 2), fmt(G, 2), ss) in s, 'G=%.2f exp %.3f / %.3f: %s' % (G, sp, ss, s[:130]))
        t.ck('about %d (pure) or %d (slotted)' % (round(sp * 1000), round(ss * 1000)) in s, 'G=%.2f per-1000 counts: %s' % (G, s[-150:]))
    for i in range(0, 81): setrange(gi, '%.2f' % (i * 0.05)); verify(i * 0.05)
    for j in ['0.25', '0.5', '1', '2']:
        h.locator('[data-j="%s"]' % j).click(); t.ck(float(gi.input_value()) == float(j), 'jump %s' % j); verify(float(j))
    h.locator('[data-j="0.5"]').click(); t.ck('= 0.184' in txt(note), 'peak pure'); h.locator('[data-j="1"]').click(); t.ck('= 0.368' in txt(note), 'peak slotted')
    # peaks really are at 1/2 and 1
    t.ck(max(range(0, 401), key=lambda i: (i / 100) * E(-2 * i / 100)) == 50 and max(range(0, 401), key=lambda i: (i / 100) * E(-i / 100)) == 100, 'peak positions')
    svg = txt(h.locator('svg')); t.ck('max 0.368' in svg and 'max 0.184' in svg, 'peak labels')
    t.did.append('all 81 slider positions G=0…4: both S values and per-1000 counts vs independent formula; 4 jump buttons; peaks; keyboard')
def w_alab(t):
    h = t.pg.locator('#m4lab1'); gi = h.locator('[data-g]'); note = h.locator('[data-t]'); worst = 0
    for mode in ['pure', 'slot']:
        h.locator('[data-m=%s]' % mode).click()
        for G in [0.1, 0.25, 0.5, 0.75, 1, 1.5, 2, 3]:
            setrange(gi, G)
            for rep in range(3):
                if rep: h.locator('[data-run]').click()
                s = txt(note); m = re.search(r'In this window: (\d+) frames offered, (\d+) got through\. Over 3,000 frame times: (\d+) offered, (\d+) got through, so measured S = ([\d.]+)\. Formula .*? = ([\d.]+)\.', s)
                if not t.ck(bool(m), 'text parse: ' + s): continue
                shown, good, off, ok, Sm, Sf = int(m.group(1)), int(m.group(2)), int(m.group(3)), int(m.group(4)), float(m.group(5)), float(m.group(6))
                Sx = G * E(-2 * G) if mode == 'pure' else G * E(-G)
                t.ck(abs(Sf - Sx) < 0.0006, '%s G=%s formula shows %s exp %.3f' % (mode, G, Sf, Sx)); t.ck(abs(Sm - ok / 3000) < 0.0006, 'measured S != ok/3000')
                t.ck(abs(off / 3000 - G) < 0.12 * max(G, 0.3), '%s G=%s offered load %d/3000 not ≈ G' % (mode, G, off))
                worst = max(worst, abs(Sm - Sx)); t.ck(abs(Sm - Sx) < 0.04, '%s G=%s measured %.3f vs formula %.3f' % (mode, G, Sm, Sx))
                rects = h.locator('svg rect').evaluate_all("els=>els.map(e=>[parseFloat(e.getAttribute('x')),e.getAttribute('style').indexOf('good')>=0])")
                t.ck(len(rects) == shown and sum(1 for r in rects if r[1]) == good, '%s G=%s drawn %d/%d vs text %d/%d' % (mode, G, len(rects), sum(1 for r in rects if r[1]), shown, good))
                # independent colouring check on the drawn frames (frame length = 31 px)
                xs_ = sorted(rects)
                for i, (x, g) in enumerate(xs_):
                    if x > 20 + 17.5 * 31: continue
                    if mode == 'pure': alone = all(abs(x - y) >= 31 - 1e-6 for j, (y, _) in enumerate(xs_) if j != i)
                    else: alone = sum(1 for (y, _) in xs_ if abs(y - x) < 1e-6) == 1
                    if not t.ck(alone == g, '%s G=%s frame at x=%.1f coloured %s but independent overlap check says %s' % (mode, G, x, 'green' if g else 'red', 'alone' if alone else 'collides')): break
                if mode == 'slot': t.ck(all(abs(((x - 20) / 31) - round((x - 20) / 31)) < 1e-6 for x, _ in rects), 'slotted frames not on slot boundaries')
    t.note('largest |measured − formula| over 48 runs: %.3f' % worst)
    t.ck(t.d.overflow() <= 0, 'overflow')
    h.locator('[data-m=pure]').click(); setrange(gi, 0.5); kbd_range(t, gi, 'G')
    t.did.append('pure and slotted × 8 loads × 3 runs: formula value, measured ≈ formula, offered ≈ G, drawn frame counts, each drawn frame colour re-derived from overlaps, slot alignment')
def w_thq(t):
    t.ck(abs(2 * E(-4) - 0.0366) < 0.0001, 'key')
    typecheck(t, 'm4thq', ['0.037', '.037', '0.0366', '0.03663', ' 0.037 '], [('0.271', 'slotted'), ('2', "That's G"), ('37', None), ('0.184', None), ('0.073', None), ('0.04', None)], 'Answer: 0.037')
    try_formats(t, 'm4thq', ['3.7%', '0.0370', '0.036', '0.038', '3.7e-2', '0,037', 'S = 0.037', '2 x e^-4 = 0.037'])
def w_d2(t):
    t.ck(abs(E(-2) - 0.135) < 0.001 and abs(0.25 * E(-0.5) - 0.152) < 0.001 and abs(0.5 * E(-1) - 0.184) < 0.001, 'key'); predict(t, 'm4d2', 1, 4)
def w_slq(t):
    t.ck(abs(2 * E(-2) - 0.2707) < 0.0001, 'key')
    typecheck(t, 'm4slq', ['0.271', '.271', '0.2707', '0.27067'], [('0.037', 'pure formula'), ('0.368', 'maximum'), ('271', None), ('0.135', None), ('0.27', None), ('2', None)], 'Answer: 0.271')
    try_formats(t, 'm4slq', ['27.1%', '0.2710', '0.270', '0.272', 'S = 0.271'])
def w_d3(t):
    t.ck(abs(1e4 * E(-1) / 2 - 1839.4) < 0.1 and abs(1e4 * E(-1) - 3678.8) < 0.1, 'key')
    typecheck(t, 'm4d3', ['1840, 3680', '1839, 3679', '1840 3680', '1840,3680', '1,840, 3,680', '1839.4, 3678.8', '1840 frames/s, 3680 frames/s', '1839, 3680'],
              [('3680, 1840', 'Swapped'), ('10000, 10000', 'raw capacity'), ('10,000', 'raw capacity'), ('0.184, 0.368', 'fractions'), ('1840', None), ('184, 368', None), ('1840, 3680, 1', None)], 'Answer: 1840, 3680')
    try_formats(t, 'm4d3', ['1840 and 3680', '1840/3680', '1840; 3680', '1838, 3678', '1.84e3, 3.68e3', 'pure 1840 slotted 3680', '1,840,3,680', '1840-3680'])
def w_cs(t): predict(t, 'm4cs', 1, 2)
def w_sense(t):
    h = t.pg.locator('#m4sense'); xs = h.locator('[data-x]'); note = h.locator('[data-t]'); kbd_range(t, xs, 't'); ST = [('B', 0.25), ('C', 0.6), ('D', 1.0)]
    for i in range(0, 61):
        tt = i * 0.02; setrange(xs, '%.2f' % tt); s = txt(note); svg = txt(h.locator('svg'))
        idle = [n for n, p in ST if tt < p - 1e-9]
        t.ck(svg.count('senses idle') == len(idle) and svg.count('hears busy') == 3 - len(idle), 't=%.2f: idle stations exp %s, svg: %s' % (tt, idle, svg))
        if tt >= 1 - 1e-9: t.ck('Every station hears A' in s, 't=%.2f text: %s' % (tt, s))
        else: t.ck('%d%% of the cable' % round(tt * 100) in s and (' and '.join(idle) + ' still') in s, 't=%.2f text exp idle %s: %s' % (tt, idle, s))
    setrange(xs, 0); t.note('wording at t=0: ' + txt(note)); setrange(xs, 0.4)
    t.did.append('all 61 slider positions: which of B (0.25), C (0.6), D (1.0) hear busy vs independent rule, text; keyboard')
def w_d4(t):
    typecheck(t, 'm4d4', ['5, 10, 15', '5 10 15', '5,10,15', '5 µs, 10 µs, 15 µs', 'a=5 b=10 c=15'[0:0] or '5; 10; 15', '5.0, 10.0, 15.0'],
              [('5, 15, 15', 'after the first bit'), ('5, 10, 10', 'T fr + T p' if False else 'busy from'), ('10, 10, 15', 'only has to travel'), ('5, 10, 20', 'one way'), ('5, 10', None), ('15, 10, 5', None)], 'Answer: 5, 10, 15')
    try_formats(t, 'm4d4', ['a=5 b=10 c=15', 'a. 5 b. 10 c. 15', '5us 10us 15us', '5/10/15', '5-10-15', 'a) 5, b) 10, c) 15'])
def w_race(t):
    h = t.pg.locator('#m4race')
    for n in (2, 3, 4, 5):
        h.locator('[data-n="%d"]' % n).click()
        for p in (0.1, 0.3, 0.5, 0.9):
            h.locator('[data-p="%s"]' % p).click()
            for _ in range(4):
                h.locator('[data-run]').click(); svg = txt(h.locator('svg'))
                t.ck(svg.count('collide') + svg.count('alone ✓') + svg.count('still idle') == 3, 'n=%d p=%s: three rows expected: %s' % (n, p, svg[-200:]))
                m = re.search(r'1-persistent.*?(collide|alone ✓) (S[\d S+]+?)(?= Nonpersistent)', svg)
                if t.ck(bool(m), 'n=%d 1-persistent row parse: %s' % (n, svg[:200])):
                    t.ck(m.group(1) == 'collide' and m.group(2).strip() == ' + '.join('S%d' % i for i in range(1, n + 1)), 'n=%d 1-persistent should be all %d colliding: %s' % (n, n, m.group(0)[-60:]))
                # nonpersistent ticks vs verdict
                ticks = h.locator('svg').evaluate("""s=>{var o=[];s.querySelectorAll('line').forEach(function(l){var y1=+l.getAttribute('y1'),y2=+l.getAttribute('y2');if(Math.abs(y1-92)<0.5&&Math.abs(y2-104)<0.5)o.push((+l.getAttribute('x1')-150)/46)});return o}""")
                if len(ticks) == n:
                    ts = sorted(ticks); coll = ts[1] < ts[0] + 1
                    mm = re.search(r'Nonpersistent.*?(collide|alone ✓)', svg.split('p-persistent')[0])
                    if mm: t.ck((mm.group(1) == 'collide') == coll, 'n=%d nonpersistent ticks %s but verdict %s' % (n, ['%.2f' % x for x in ts], mm.group(1)))
            h.locator('[data-many]').click(); rows = [[txt(c) for c in r.locator('td').all()] for r in h.locator('[data-s] table tr').all()[1:]]
            hd_ = txt(h.locator('[data-s] table tr').first); t.ck('%d stations, p = %s' % (n, p) in hd_, 'stats header ' + hd_)
            if not t.ck(len(rows) == 3, 'stats rows'): continue
            c1, c2, c3 = [float(r[1].replace('%', '')) for r in rows]; i1, i2, i3 = [float(r[2].split()[0]) for r in rows]
            t.ck(c1 == 100 and i1 == 0, 'n=%d 1-persistent stats %s' % (n, rows[0]))
            e2 = (1 - (5 / 6) ** n) * 100; ei2 = 6 / (n + 1); t.ck(abs(c2 - e2) < 4.5 and abs(i2 - ei2) < 0.2, 'n=%d nonpersistent stats %s vs theory %.0f%% / %.2f slots' % (n, rows[1], e2, ei2))
            q = (1 - p) ** n; e3 = (1 - n * p * (1 - p) ** (n - 1) / (1 - q)) * 100; ei3 = q / (1 - q); t.ck(abs(c3 - e3) < 4.5 and abs(i3 - ei3) < max(0.2, 0.12 * ei3), 'n=%d p=%s p-persistent stats %s vs theory %.0f%% / %.2f slots' % (n, p, rows[2], e3, ei3))
            t.ck(t.d.overflow() <= 0, 'overflow')
    # stats disappear when settings change
    h.locator('[data-n="3"]').click(); t.ck(h.locator('[data-s] table').count() == 0, 'stale stats table after changing n')
    h.locator('[data-p="0.3"]').click()
    t.did.append('n = 2..5 × p = 0.1/0.3/0.5/0.9: 4 single runs each (1-persistent always collides with all n, nonpersistent verdict re-derived from drawn ticks), 2000-run stats vs closed-form theory')
def w_pp(t): predict(t, 'm4pp', 1, 4)
def w_tput(t):
    predict(t, 'm4tput [data-pq]'.replace('#', '') if False else 'm4tput', 2, 4)
    h = t.pg.locator('#m4tput'); t.ck(h.locator('[data-ch]').is_visible(), 'chart not revealed after predict')
    svg = txt(h.locator('svg')); t.ck('Pure ALOHA' in svg and '0.184, G = ½' in svg and '0.368, G = 1' in svg and '0.01-persistent CSMA' in svg, 'best view: ' + svg)
    h.locator('[data-v="1"]').click(); svg1 = txt(h.locator('svg')); t.ck('≈ 0.99' in svg1 and '≈ 0.9' in svg1, 'G=9 view: ' + svg1)
    t.ck(9 * E(-18) < 0.01 and 9 * E(-9) < 0.01, 'ALOHA at G=9 really ≈ 0'); t.note('G=9 view labels: ' + svg1)
    h.locator('[data-v="0"]').click(); t.ck('0.184' in txt(h.locator('svg')), 'back to best view')
    t.did.append('chart revealed; both views toggled; ALOHA values vs formula')
def w_abort(t):
    h = t.pg.locator('#m4abort'); note = h.locator('[data-t]')
    t.ck('A aborts at 25 µs and C at 15 µs' in txt(note) and '40 µs' in txt(note), 'with CD: ' + txt(note)); svg = txt(h.locator('svg')); t.ck('A detects at 25' in svg and 'C detects at 15' in svg, 'cd svg labels: ' + svg[-200:])
    h.locator('[data-c="0"]').click(); t.ck('whole 60 µs frames' in txt(note) and '85 µs' in txt(note), 'without CD: ' + txt(note)); t.ck('detects' not in txt(h.locator('svg')), 'no-CD svg still shows detection')
    h.locator('[data-c="1"]').click(); t.ck('aborts at 25' in txt(note), 'toggle back')
    # independent: Tp=15, A at 0, C at 10, Tfr=60
    t.ck(10 + 15 == 25 and 25 + 15 == 40 and 10 + 60 + 15 == 85, 'key')
    t.did.append('toggled with/without CD and back; times 15/25/40/85 µs re-derived')
def w_snake(t):
    h = t.pg.locator('#m4snake'); R, L, F = h.locator('[data-i=R]'), h.locator('[data-i=L]'), h.locator('[data-i=F]'); note = h.locator('[data-t]'); kbd_range(t, L, 'cable')
    for rv in ('1e7', '1e8', '1e9'):
        R.select_option(rv)
        for fv in ('512', '12144'):
            F.select_option(fv)
            for l in (100, 200, 500, 1000, 2500, 2600, 5000):
                setrange(L, l); s = txt(note); r_ = float(rv); bpm = r_ / 2e8; Lb = l * bpm; fm = int(fv) / bpm; ok = int(fv) >= 2 * Lb
                t.ck('= %s, so one bit is %s m long' % (fmt(bpm), fmt(1 / bpm)) in s, 'R=%s bits/m: %s' % (rv, s[:110]))
                t.ck('The %s m cable holds Lb = %s bits' % (commas(l), commas(fmt(Lb, 2))) in s, 'R=%s L=%d Lb exp %s: %s' % (rv, l, fmt(Lb, 2), s[60:200]))
                t.ck('is a %s m snake' % commas(round(fm)) in s and 'a = Lb / Fb = %s.' % fmt(Lb / int(fv), 4) in s, 'R=%s F=%s L=%d snake/a: %s' % (rv, fv, l, s[150:300]))
                t.ck(('still sending when a collision gets back' in s) == ok and ('shorter than the round trip' in s) == (not ok), 'R=%s F=%s L=%d verdict exp ok=%s: %s' % (rv, fv, l, ok, s[-150:]))
                svg = txt(h.locator('svg')); t.ck('%s m' % commas(2 * l) in svg, 'round trip label')
                clip = h.locator('svg').evaluate("""s=>{var vb=s.viewBox.baseVal,o=[];s.querySelectorAll('text').forEach(function(x){var b=x.getBBox();if(b.x+b.width>vb.width+1)o.push(x.textContent+' ends at '+Math.round(b.x+b.width)+' > '+vb.width)});return o}""")
                if clip: t.clip = (rv, fv, l, clip)
    if getattr(t, 'clip', None): t.ck(False, 'value label runs past the right edge of the picture and is cut off, e.g. R=%s F=%s L=%s: %s' % t.clip)
    R.select_option('1e7'); F.select_option('512'); setrange(L, 2500); t.ck('125 bits' in txt(note) and '10,240 m' in txt(note), 'default numbers: ' + txt(note))
    t.did.append('3 rates × 2 frames × 7 cable lengths: bits/m, bit length, Lb, snake length, a and verdict vs independent calc; label clipping; keyboard')
    typecheck(t, 'm4snq', ['250', '250 bits', '250bits', '250.0'], [('5', 'bits per meter'), ('0.2', 'meters per bit'), ('10', 'Multiply'), ('25', None), ('2500', None)], 'Answer: 250')
def w_mfq(t):
    t.ck(abs(1e7 * 20e-6 - 200) < 1e-9, 'key')
    typecheck(t, 'm4mfq', ['200', '200 bits', '200bits', '200.0'], [('100', 'round trip'), ('25', 'bytes'), ('400', 'doubles twice'), ('20', None), ('2000', None)], 'Answer: 200')
    try_formats(t, 'm4mfq', ['25 bytes', '200 b', '2e2', '0.2 kb'])
def cd(Tp, Tfr, tB):
    if tB >= Tp: return dict(collide=False, busy=tB < Tp + Tfr, bStart=(Tp + Tfr) if tB < Tp + Tfr else tB, a=False, b=False)
    return dict(collide=True, a=tB + Tp <= Tfr + 1e-9, b=Tp <= tB + Tfr + 1e-9, aHear=tB + Tp, meet=(tB + Tp) / 2)
def w_lab(t):
    h = t.pg.locator('#m4lab'); P2 = h.locator('[data-pr2]')
    def get(k): return float(h.locator('[data-i=%s]' % k).input_value())
    def run_case(label, preds=None, cdon=True):
        Tp, Tfr, tB = get('Tp'), get('Tfr'), get('tB'); r = cd(Tp, Tfr, tB); f = lambda x: fmt(x, 2)
        t.ck(txt(h.locator('[data-v=Tp]')) == f(Tp) and txt(h.locator('[data-v=Tfr]')) == f(Tfr) and txt(h.locator('[data-v=tB]')) == f(tB), label + ' slider labels')
        t.ck('= %s m' % commas(round(Tp * 200)) in txt(h.locator('[data-d]')), '%s distance label %s' % (label, txt(h.locator('[data-d]'))))
        rule = Tfr >= 2 * Tp - 1e-9; t.ck(('2 × Tp = %s µs: %s' % (f(2 * Tp), 'rule holds' if rule else 'rule broken')) == txt(h.locator('[data-r]')), '%s rule label: %s' % (label, txt(h.locator('[data-r]'))))
        t.ck(P2.locator('[data-rv]').count() == 1, label + ' no Reveal button')
        svg0 = txt(h.locator('svg')); t.ck('detects' not in svg0 and 'misses' not in svg0 and 'first bits meet' not in svg0, label + ' answer visible before reveal: ' + svg0[-120:])
        truth = dict(c=r['collide'], a=r['a'], b=r['b'])
        preds = preds if preds is not None else {k: random.choice([True, False]) for k in random.sample('cab', random.choice([0, 1, 2, 3, 3, 3]))}
        for k, v in preds.items():
            P2.locator('[data-y=%s]' % k if v else '[data-nn=%s]' % k).click()
        for k, v in preds.items():
            t.ck(P2.locator('[data-y=%s]' % k if v else '[data-nn=%s]' % k).get_attribute('aria-pressed') == 'true', label + ' prediction button not shown as pressed')
        P2.locator('[data-rv]').click(); s = txt(P2)
        if preds:
            got = sum(1 for k in 'cab' if k in preds and preds[k] == truth[k]); t.ck('%d of 3 called right' % got in s, '%s score exp %d (pred %s truth %s): %s' % (label, got, preds, truth, s[:200]))
            Q = dict(c='Do the frames collide?', a='Does A detect a collision?', b='Does B detect a collision?')
            for k in 'cab':
                mark = ('✓' if preds[k] == truth[k] else '✗') if k in preds else '·'
                t.ck('%s %s %s' % (mark, Q[k], 'Yes' if truth[k] else 'No') in s, '%s line for %s exp "%s … %s": %s' % (label, k, mark, truth[k], s[:220]))
        else: t.ck('called right' not in s, label + ' score shown with no predictions')
        if r['collide']:
            t.ck('Collide? Yes.' in s and 'The first bits meet at %s µs' % f(r['meet']) in s, '%s collide text (meet %s): %s' % (label, f(r['meet']), s[:400]))
            t.ck(('A detects? Yes.' in s) == r['a'] and ('A detects? No.' in s) == (not r['a']), '%s A detects exp %s: %s' % (label, r['a'], s))
            t.ck(('B detects? Yes.' in s) == r['b'] and ('B detects? No.' in s) == (not r['b']), '%s B detects exp %s: %s' % (label, r['b'], s))
            t.ck('%s + %s = %s µs' % (f(tB), f(Tp), f(r['aHear'])) in s, '%s aHear arithmetic exp %s: %s' % (label, f(r['aHear']), s))
            t.ck('(until %s µs)' % f(tB + Tfr) in s or 'B finished at %s µs' % f(tB + Tfr) in s, '%s B end time exp %s' % (label, f(tB + Tfr)))
            svg = txt(h.locator('svg')); t.ck(('A detects at %s' % f(r['aHear']) in svg) == r['a'] and ('B detects at %s' % f(Tp) in svg) == r['b'], '%s svg labels: %s' % (label, svg[-200:]))
            t.ck(('Turn it on' in s) == (not cdon), label + ' CD-off hint')
        else:
            t.ck('Collide? No.' in s and 'Nobody has a collision to detect' in s, '%s no-collision text: %s' % (label, s[:300]))
            if r['busy']: t.ck('senses busy' in s and '%s + %s = %s µs' % (f(Tp), f(Tfr), f(Tp + Tfr)) in s, '%s busy text: %s' % (label, s[:300]))
            else: t.ck('The channel is idle' in s and 'passed B at %s µs' % f(Tp + Tfr) in s, '%s idle text: %s' % (label, s[:300]))
        t.ck(('Tfr = %s µs %s 2 × Tp = %s µs' % (f(Tfr), '≥' if rule else '<', f(2 * Tp))) in s, '%s rule check line: %s' % (label, s[-260:]))
        ov = t.d.overflow(); t.ck(ov <= 0, '%s overflow %d' % (label, ov))
        P2.locator('[data-again]').click(); t.ck(P2.locator('[data-rv]').count() == 1 and P2.locator('[aria-pressed=true]').count() == 0, label + ' New call does not reset')
        return r
    # default is D7
    t.ck((get('Tp'), get('Tfr'), get('tB')) == (25, 40, 23), 'default should be D7 25/40/23')
    r = run_case('D7 default', dict(c=True, a=False, b=True)); t.ck(r['collide'] and not r['a'] and r['b'], 'D7 truth')
    run_case('D7 all wrong', dict(c=False, a=True, b=False)); run_case('D7 no predictions', {})
    PRE = [(25, 40, 23), (25.6, 51.2, 25.5), (25, 40, 30), (50, 120, 0), (3, 5, 2.5)]
    for i, pv in enumerate(PRE):
        h.locator('[data-pr="%d"]' % i).click(); t.ck((get('Tp'), get('Tfr'), get('tB')) == pv, 'preset %d values %s' % (i, (get('Tp'), get('Tfr'), get('tB')))); run_case('preset %d %s' % (i, pv))
    for k in ('Tp', 'Tfr', 'tB'): kbd_range(t, h.locator('[data-i=%s]' % k), k)
    random.seed(40 + W)
    cases = [(25, 50, 24.9), (25, 50, 25), (25, 40, 15), (25, 40, 15.1), (10, 2, 5), (10, 2, 0), (50, 2, 49.9), (1, 130, 0), (1, 2, 150), (20, 30, 50), (20, 30, 49.9), (20, 30, 20), (50, 130, 150), (30, 60, 0), (30, 59.9, 29.9), (12.5, 25, 12.4)]
    for _ in range(24 if W == 1180 else 10): cases.append((round(random.uniform(1, 50), 1), round(random.uniform(2, 130), 1), round(random.choice([random.uniform(0, 50), random.uniform(0, 150)]), 1)))
    nc = 0
    for (a, b, c) in cases:
        setrange(h.locator('[data-i=Tp]'), a); setrange(h.locator('[data-i=Tfr]'), b); setrange(h.locator('[data-i=tB]'), c)
        r = run_case('Tp=%s Tfr=%s tB=%s' % (a, b, c)); nc += r['collide']
    # CD off
    h.locator('[data-pr="0"]').click(); h.locator('[data-cd="0"]').click(); t.ck(h.locator('[data-cd="0"]').get_attribute('aria-pressed') == 'true', 'CD off not pressed')
    run_case('D7 with CD off', dict(c=True, a=False, b=True), cdon=False)
    h.locator('[data-cd="1"]').click()
    # changing a slider after reveal goes back to prediction
    P2.locator('[data-rv]').click(); setrange(h.locator('[data-i=tB]'), 10); t.ck(P2.locator('[data-rv]').count() == 1, 'moving a slider after reveal should return to prediction mode')
    # CD toggle after reveal: frames trimmed?
    h.locator('[data-pr="3"]').click(); P2.locator('[data-rv]').click()
    def bars(): return h.locator('svg').evaluate("s=>[].map.call(s.querySelectorAll('line[style*=\"stroke-width:7\"]'),l=>Math.round(+l.getAttribute('y2')- +l.getAttribute('y1')))")
    on = bars(); h.locator('[data-cd="0"]').click(); off = bars(); h.locator('[data-cd="1"]').click()
    t.ck(len(on) == 2 and len(off) == 2 and off[0] > on[0] and off[1] > on[1], 'CD on should cut the sending bars short vs CD off: on %s off %s' % (on, off))
    P2.locator('[data-again]').click(); b1 = bars(); h.locator('[data-cd="0"]').click(); b2 = bars(); h.locator('[data-cd="1"]').click()
    if b1 == b2: t.note('before Reveal, the "Collision detection On/Off" buttons change nothing visible (frames are drawn full length either way until Reveal)')
    h.locator('[data-pr="0"]').click()
    t.did.append('D7 with right/wrong/no predictions, 5 presets, %d slider settings incl. boundaries (tB=Tp, tB=Tp+Tfr, Tfr=2Tp, min/max) with random predictions (%d colliding): truths, score, ✓/✗ lines, every number in the verdict, rule check, SVG labels vs independent model; CD on/off; New call; keyboard' % (len(cases), nc))
def w_d5(t):
    predict(t, 'm4d5a', 1, 2)
    typecheck(t, 'm4d5b', ['5120, 51200, 512000', '5120 51200 512000', '5,120, 51,200, 512,000', '5120,51200,512000', '5120 bits, 51200 bits, 512000 bits'],
              [('51.2, 5.12, 0.512', 'more bits'), ('640, 6400, 64000', 'bytes'), ('5120, 51200', None), ('1024, 2048, 4096', None), ('512, 512, 512', None)], 'Answer: 5120, 51200, 512000')
    try_formats(t, 'm4d5b', ['5120; 51200; 512000', '5120/51200/512000', '5.12e3, 5.12e4, 5.12e5', '5120, 51,200, 512,000', '5,120,51,200,512,000', '5120 and 51200 and 512000'])
def w_en(t): predict(t, 'm4en', 2, 4)
def w_d6(t): predict(t, 'm4d6a', 1, 3); predict(t, 'm4d6b', 1, 2); t.ck(2000 / 2e8 * 1e6 == 10, 'key')
def w_d7(t):
    r = cd(25, 40, 23); t.ck(r['collide'] and not r['a'] and r['b'], 'key'); predict(t, 'm4d7a', 0, 2); predict(t, 'm4d7b', 1, 2); predict(t, 'm4d7c', 0, 2)

TESTS = [(3, 'm4_coll', w_coll), (4, 'm4_tax', w_tax), (8, 'm4_pure', w_pure), (9, 'm4_aflow', w_aflow), (10, 'm4_backoff', w_backoff), (11, 'm4_vulnP', w_vulnP), (12, 'm4_cfq', w_cfq), (13, 'm4_slot', w_slot), (14, 'm4_vulnS', w_vulnS), (15, 'm4_d1', w_d1),
         (17, 'm4_curve', w_curve), (18, 'm4_alab', w_alab), (19, 'm4_thq', w_thq), (20, 'm4_d2', w_d2), (21, 'm4_slq', w_slq), (22, 'm4_d3', w_d3), (25, 'm4_cs', w_cs), (26, 'm4_why', w_why), (27, 'm4_sense', w_sense), (28, 'm4_d4', w_d4),
         (32, 'm4_race', w_race), (33, 'm4_pp', w_pp), (34, 'm4_tput', w_tput), (37, 'm4_first', w_first), (38, 'm4_abort', w_abort), (40, 'm4_snake', w_snake), (41, 'm4_mfq', w_mfq), (42, 'm4_lab', w_lab), (43, 'm4_d5', w_d5), (44, 'm4_cdflow', w_cdflow),
         (45, 'm4_en', w_en), (46, 'm4_d6', w_d6), (47, 'm4_d7', w_d7)]
only = sys.argv[2].split(',') if len(sys.argv) > 2 else None
with sync_playwright() as p:
    d = Deck(p, 4, W, H); d.pg.set_default_timeout(4000)
    for s, hk, fn in TESTS:
        if only and hk not in only: continue
        run(d, rec, s, hk, fn)
    d.close()
if not only: rec.save()
for r in rec.rows:
    if 'NOTE' in r['details'] and r['ok']: print('  notes', r['hook'], '::', r['details'][:1700])
