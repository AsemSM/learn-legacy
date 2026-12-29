"""Progress from the old single-chapter decks lands on the right slides of the combined deck. Must print  ERRORS [].
usage: python -P tests/test_migrate.py [course]   (course defaults to ics343; uses _build/<course>/index.html; run tools/build.py first)
The chapter list comes from the built course; only chapters with a legacy key (a "legacy" block in ids.lock.json and
courses/<course>/legacy/<ch>.order.json) are tested, the rest are skipped. With none, it prints that and ERRORS [].
Seeds the old index-based keys (e.g. ics343-ch3-datalink-v1 ... :seen :ans :first :late :marked :pos :qb :qbnav :tutor2 :rail)
from courses/<course>/legacy/<ch>.order.json, opens the combined deck, and checks:
  - every old slide whose id still exists shows as seen on the slide with the same id, and that slide's text matches the old one
  - answers carry only to checks with the same options hash; they show on the check slide itself in the UI
  - marked slides, the per-chapter position and the course position
  - book-question records copied (records already in the course store win), qbnav dropped
  - tutor threads rekeyed to ch:<slide id> and shown when the tutor opens on that slide; notes carry ch
  - old keys untouched; a second load changes nothing; Copy my progress / Paste progress round-trips
Prints how many old slides map and how many are orphaned per chapter."""
import os, sys, re, json, difflib
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
COURSE = next((a for a in sys.argv[1:] if not a.startswith('-')), 'ics343')
URL = 'file:///' + os.path.join(R, '_build', COURSE, 'index.html').replace('\\', '/')
errs = []
def bad(*a): errs.append(a)
def jl(p): return json.load(open(p, encoding='utf-8'))

def legacy_chapters(chs):
    """chapter id -> (legacy order snapshot, ids.lock.json) for the chapters of the built course that have a legacy key"""
    leg, lock = {}, {}
    for c in chs:
        lp = os.path.join(R, 'courses', COURSE, c, 'ids.lock.json'); op = os.path.join(R, 'courses', COURSE, 'legacy', c + '.order.json')
        if not (os.path.exists(lp) and os.path.exists(op)): continue
        L = jl(lp)
        if not L.get('legacy'): continue
        leg[c] = jl(op); lock[c] = L
    return leg, lock

def seed():
    """old keys -> values, and what we expect"""
    data, exp = {}, {}
    for c, L in LEG.items():
        key = L['key']; sl = L['slides']
        seen = {str(k): 1 for k in range(len(sl)) if k % 3 != 2}          # two thirds seen
        checks = [k for k, s in enumerate(sl) if s['q']]
        ans, first, late = {}, {}, {}
        for n, k in enumerate(checks):
            a = sl[k]['a']
            if n % 3 == 0: ans[str(k)] = a; first[str(k)] = a                       # right first time
            elif n % 3 == 1: ans[str(k)] = a; first[str(k)] = (a + 1) % 4; late[str(k)] = 1   # right on the retry
        marked = {str(k): 1 for k in range(5, len(sl), 17)}
        pos = len(sl) // 2
        data[key + ':seen'] = seen; data[key + ':ans'] = ans; data[key + ':first'] = first; data[key + ':late'] = late
        data[key + ':marked'] = marked; data[key + ':pos'] = pos; data[key + ':rail'] = 1; data[key + ':qbnav'] = {'last': 'x'}
        tk = next(k for k in range(3, len(sl)) if not sl[k]['q'] and not sl[k]['after'].startswith('qs'))
        data[key + ':tutor2'] = {'threads': {str(tk): {'t': 1000 + len(sl), 'turns': [{'role': 'user', 'content': 'old q'}, {'role': 'assistant', 'content': '>> old a'}],
                                                       'shown': [{'me': f'OLD QUESTION {c}'}, {'ai': '>> old answer', 'label': 'Reply'}]},
                                             'chapter': {'t': 5, 'turns': [], 'shown': [{'me': 'whole chapter'}]}},
                                 'hint': {str(tk): 1}, 'notes': [{'x': f'rule from {c}', 't': 7, 'from': str(tk)}]}
        exp[c] = dict(key=key, seen=seen, ans=ans, first=first, late=late, marked=marked, pos=pos, tk=tk)
    return data, exp

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1180, 'height': 820}, color_scheme='dark')
    pg.route(re.compile(r'^https?://'), lambda r: r.abort())
    pg.on('pageerror', lambda e: errs.append(('pageerror', str(e)[:300])))
    pg.goto(URL); pg.wait_for_timeout(300); pg.evaluate('localStorage.clear()')
    CHS = pg.evaluate('window.__u1.CH.map(c=>c.id)')
    LEG, LOCK = legacy_chapters(CHS)
    print('chapters', CHS, 'with a legacy key', list(LEG), 'skipped', [c for c in CHS if c not in LEG])
    if not LEG:
        b.close(); print('no chapter has a legacy key: nothing to migrate'); print('ERRORS', errs); sys.exit(0)
    LC = list(LEG); UC = LC[1 % len(LC)]          # the chapter used for the UI checks (with ics343: ch4)
    data, exp = seed()
    # book question records: one per chapter in the old store, plus one already in the course store that must win
    qids = pg.evaluate("window.__qbItems.map(q=>[q.id,q.ch])")
    qfirst = {}
    for q, c in qids: qfirst.setdefault(c, []).append(q)
    QC = [c for c in LC if len(qfirst.get(c, [])) >= 2]           # legacy chapters with two book questions to carry
    for c in QC:
        data[LEG[c]['key'] + ':qb'] = {qfirst[c][0]: {'r': 'ok', 't': 111, 'v': 0}, qfirst[c][1]: {'r': 'no', 't': 112, 'm': 1}}
    QW = UC if UC in QC else (QC[0] if QC else None)              # the chapter whose existing course record must win
    pg.evaluate("([d,c,q])=>{localStorage.clear();Object.keys(d).forEach(k=>localStorage.setItem(k,JSON.stringify(d[k])));if(q)localStorage.setItem('u1:'+c+':qb',JSON.stringify({[q]:{r:'half',t:999}}))}",
                [data, COURSE, qfirst[QW][1] if QW else None])
    pg.goto(URL); pg.wait_for_timeout(700)
    mig = pg.evaluate('window.__u1.migrate')
    if sorted(mig['ran']) != sorted(LC) or mig['errors']: bad('migration run', mig)
    S = pg.evaluate("window.__u1.S.map(s=>({ch:s.ch,id:s.id,t:s.t||'',h:s.h||'',q:s.q||'',a:('a' in s)?s.a:null}))")
    gidx = {s['ch'] + ':' + s['id']: k for k, s in enumerate(S)}
    seen_now = pg.evaluate("window.__u1.store.get('seen',{})"); ans_now = pg.evaluate("window.__u1.store.get('ans',{})")
    first_now = pg.evaluate("window.__u1.store.get('first',{})"); late_now = pg.evaluate("window.__u1.store.get('late',{})")
    marked_now = pg.evaluate("window.__u1.store.get('marked',{})")
    for c, L in LEG.items():
        ids = LOCK[c]['legacy']['ids']; e = exp[c]; sl = L['slides']
        mapped = orphan = wrongtext = 0; carried_ans = 0; dropped_ans = 0
        for k, o in enumerate(sl):
            g = gidx.get(c + ':' + ids[k])
            if g is None: orphan += 1; continue
            mapped += 1; s = S[g]
            if not ids[k].startswith('practice-s'):
                r = difflib.SequenceMatcher(None, f"{o['h']}|{o['q']}", f"{s['h']}|{s['q']}").ratio()
                if r < 0.6 and o['h'] != s['h']: wrongtext += 1; bad('landed on a different slide', c, k, o['h'] or o['t'], '->', s['h'] or s['t'])
            if str(k) in e['seen'] or str(k) in e['ans'] or str(k) in e['first']:
                if str(g) not in seen_now: bad('seen not carried', c, k, ids[k])
            if str(k) in e['marked'] and str(g) not in marked_now: bad('marked not carried', c, k)
            if str(k) in e['ans']:
                same = o['q'] and s['q'] and o['q'] == s['q'] and o['a'] == s['a']
                if str(g) in ans_now:
                    carried_ans += 1
                    if ans_now[str(g)] != e['ans'][str(k)] or first_now.get(str(g)) != e['first'][str(k)]: bad('answer changed', c, k)
                    if str(k) in e['late'] and str(g) not in late_now: bad('late lost', c, k)
                else:
                    dropped_ans += 1
                    if same: bad('answer dropped although the check is unchanged', c, k, o['q'][:60])
        print(f"{c}: {len(sl)} old slides, {mapped} map, {orphan} orphaned, answers carried {carried_ans}, dropped (check changed) {dropped_ans}")
        # positions
        pid = pg.evaluate(f"JSON.parse(localStorage.getItem('u1:{COURSE}:{c}:pos'))")
        if pid is None or c + ':' + pid not in gidx: bad('chapter position', c, pid)
        elif ids[e['pos']] in [s['id'] for s in S if s['ch'] == c] and pid != ids[e['pos']]: bad('chapter position not the old slide', c, pid, ids[e['pos']])
    cpos = pg.evaluate(f"JSON.parse(localStorage.getItem('u1:{COURSE}:pos'))")
    newest = max(LC, key=lambda c: len(LEG[c]['slides']))       # seed() gives each old tutor thread the time 1000 + old slide count
    if not cpos or cpos.get('ch') != newest: bad(f'course position should be the chapter used last ({newest} has the newest tutor time)', cpos)
    # UI: the migrated answer shows on the check itself, the old marked slides list, the old thread opens on its slide
    c = UC; e = exp[c]; ids = LOCK[c]['legacy']['ids']
    k = next(int(x) for x in e['ans'] if not (int(x) in []))
    g = gidx[c + ':' + ids[k]]
    pg.evaluate(f'window.__u1.go({g})'); pg.wait_for_timeout(200)
    if not pg.locator('#slide .opt.right').count(): bad('migrated answer not shown on the check', c, k)
    if LEG[c]['slides'][k]['q'][:40] not in pg.inner_text('#slide h1').replace('\n', ' ')[:200] and LEG[c]['slides'][k]['q'][:20] not in pg.inner_text('#slide'): bad('check text differs', c, k)
    # the old rail preference (collapsed) carried over, so the marked count sits in the rail foot
    if not pg.locator('#side .r-mk').count() and 'Marked for review' not in pg.inner_text('#side'): bad('marked slides not shown in the rail or outline')
    tk = e['tk']; g = gidx[c + ':' + ids[tk]]
    pg.evaluate(f'window.__u1.go({g})'); pg.wait_for_timeout(150); pg.click('#tutorBtn'); pg.wait_for_timeout(250)
    if f'OLD QUESTION {c}' not in pg.inner_text('#tThread'): bad('old tutor thread not on its slide', pg.inner_text('#tThread')[:200])
    pg.click('#tClose')
    t2 = pg.evaluate(f"JSON.parse(localStorage.getItem('u1:{COURSE}:tutor2'))")
    for c2 in LEG:
        kk = f"{c2}:{LOCK[c2]['legacy']['ids'][exp[c2]['tk']]}"
        if kk not in t2['threads']: bad('thread not rekeyed', c2, kk)
        if f'{c2}:chapter' not in t2['threads']: bad('chapter thread not rekeyed', c2)
        if not any(n.get('ch') == c2 and n['x'] == f'rule from {c2}' for n in t2['notes']): bad('note without ch', c2)
    old = pg.evaluate(f"JSON.parse(localStorage.getItem('u1:{COURSE}:notes-old')||'[]')")
    for c2 in LEG:
        if not any(n.get('ch') == c2 and n['x'] == f'rule from {c2}' for n in old): bad('old tutor note not in notes-old', c2)
        if kk not in t2['hint']: bad('hint not rekeyed', c2)
    qb = pg.evaluate(f"JSON.parse(localStorage.getItem('u1:{COURSE}:qb'))") or {}
    for c2 in QC:
        if qb.get(qfirst[c2][0], {}).get('r') != 'ok': bad('qb record not copied', c2)
    if QW and qb.get(qfirst[QW][1], {}).get('r') != 'half': bad('existing course qb record was overwritten')
    pg.click('#qbBtn'); pg.wait_for_timeout(200)
    pg.click('.qp-scope-b'); pg.wait_for_timeout(100); pg.click('.qp-chs [data-chs="all"]'); pg.wait_for_timeout(150)   # Practice opens on the chapter being read; count every chapter
    if not re.search(rf'\b{2 * len(QC)} of \d+ done', pg.inner_text('.qp-home .qp-sub')): bad('practice home does not count migrated answers', pg.inner_text('.qp-home .qp-sub'))
    pg.click('#learnBtn'); pg.wait_for_timeout(100)
    if pg.evaluate("localStorage.getItem('u1:" + COURSE + ":qbnav')") and 'x' in (pg.evaluate("localStorage.getItem('u1:" + COURSE + ":qbnav')") or ''): bad('qbnav was carried')
    prefs = pg.evaluate("JSON.parse(localStorage.getItem('u1:prefs'))")
    if not prefs or prefs.get('rail') != 1: bad('prefs', prefs)
    # old keys untouched
    for k2, v in data.items():
        now = pg.evaluate(f"localStorage.getItem({json.dumps(k2)})")
        if now is None or json.loads(now) != v: bad('old key changed or removed', k2)
    meta = pg.evaluate("JSON.parse(localStorage.getItem('u1:meta'))")
    # the old decks, plus 'notes-old' (engine/migrate.js copies the old tutor-saved lines to u1:<course>:notes-old)
    if sorted(meta.get('migrated', {})) != sorted([L['key'] for L in LEG.values()] + ['notes-old']): bad('meta.migrated', meta)
    # second load: nothing changes
    snap = pg.evaluate("JSON.stringify(Object.keys(localStorage).filter(k=>/^u1:" + COURSE + ":[a-z][a-z0-9]*:(seen|ans|first|late|marked)$/.test(k)).sort().map(k=>[k,localStorage.getItem(k)]))")
    pg.reload(); pg.wait_for_timeout(500)
    if pg.evaluate('window.__u1.migrate.ran.length'): bad('migration ran twice')
    snap2 = pg.evaluate("JSON.stringify(Object.keys(localStorage).filter(k=>/^u1:" + COURSE + ":[a-z][a-z0-9]*:(seen|ans|first|late|marked)$/.test(k)).sort().map(k=>[k,localStorage.getItem(k)]))")
    if snap != snap2: bad('second load changed progress')
    # copy -> paste on a clean browser
    pg.click('#crumbBtn'); pg.wait_for_timeout(150)
    pg.evaluate("navigator.clipboard&&(navigator.clipboard.writeText=function(t){window.__copied=t;return Promise.resolve()})")
    pg.click('#cpMove'); pg.wait_for_timeout(100); pg.click('#cpCopy'); pg.wait_for_timeout(200)
    txt = pg.evaluate('window.__copied') or pg.evaluate("(document.querySelector('#cpOut textarea')||{}).value")
    if not txt or 'u1-progress' not in txt: bad('copy my progress', (txt or '')[:80])
    pg2 = b.new_page(viewport={'width': 390, 'height': 844}, color_scheme='dark')
    pg2.route(re.compile(r'^https?://'), lambda r: r.abort()); pg2.on('pageerror', lambda e: errs.append(('pageerror2', str(e)[:300])))
    pg2.goto(URL); pg2.wait_for_timeout(300); pg2.evaluate('localStorage.clear()'); pg2.reload(); pg2.wait_for_timeout(400)
    pg2.click('#openContents'); pg2.wait_for_timeout(100); pg2.click('#sheetBody .u1-back[data-home]'); pg2.wait_for_timeout(150)
    pg2.click('#cpMove'); pg2.wait_for_timeout(100); pg2.click('#cpPaste'); pg2.fill('#cpIn', txt or ''); pg2.click('#cpApply'); pg2.wait_for_timeout(1500)
    s2 = pg2.evaluate("Object.keys(window.__u1.store.get('seen',{})).length"); s1 = len(seen_now)
    if s2 < s1: bad('paste progress', s2, s1)
    pg2.close()
    b.close()
print('ERRORS', errs)
