"""The combined course deck (tools/build.py ics343): must print  ERRORS [].
usage: python -P tests/test_course.py [--no-build] [--quick]
  - builds _build/ics343/index.html (unless --no-build)
  - clicks through every slide of every chapter at 390 and 1180 px, using the first control on each slide:
    no page errors, no sideways overflow; chapter edges move into the next chapter's first slide
  - rail: chapter rows with rings, only the current chapter open; collapsed rail; phone sheet; crumb opens the chapter panel
  - progress bar, slide count and quick-check numbering scoped to the chapter; Finish offers the next chapter and its Practice
  - router: #home #ch4 #ch6-<id> #practice #practice-ch6 #mixed #q-<id>, bad hashes ignored
  - storage: slide ids on disk, nothing keyed by index, u1:prefs
  - tutor (mock sample): <= 4 tools, every description <= 1000 bytes UTF-8, calc help/find/ns.op/bare names in every chapter,
    TUTOR_SYS and thread keys follow the chapter
  - kit rule: predict / typeCheck on a teaching slide (not a check, not a "Practice ·" slide) fails for ch4/ch6, reported for ch3
    (Ch3 is being rebuilt by its module agents)
  - 44 px touch targets for the course-level controls on the phone
  - screenshots: _build/shots/course-*.png"""
import os, sys, re, json, subprocess, time
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(R, '_build', 'ics343', 'index.html')
SHOTS = os.path.join(R, '_build', 'shots'); os.makedirs(SHOTS, exist_ok=True)
URL = 'file:///' + OUT.replace('\\', '/')
args = sys.argv[1:]
errs = []; notes = []
def bad(*a): errs.append(a)

if '--no-build' not in args:
    r = subprocess.run([sys.executable, '-P', os.path.join(R, 'tools', 'build.py'), 'ics343'], capture_output=True, text=True, encoding='utf-8')
    print(r.stdout.strip().splitlines()[-1] if r.stdout.strip() else r.stderr[-800:])
    if r.returncode: print(r.stdout[-3000:]); sys.exit(1)

MOCK = """window.__calls=[];window.claude={use:function(n){var s=function(turns,opts){window.__calls.push({c:turns[turns.length-1].content,tools:(opts.tools||[]).map(function(t){return {name:t.name,description:t.description,schema:t.inputSchema}})});
  window.__toolsLive=opts.tools||[];opts.onText&&opts.onText({text:'>> ok'});return Promise.resolve({text:'>> A short answer.\\n[[go:2]]'})};
 s.json=function(){return Promise.resolve({slides:[1],note:'x'})};s.limits=function(){return Promise.resolve({tools:{maxCount:4}})};return Promise.resolve(s)}};"""

def page(b, W, H=844, mock=False):
    pg = b.new_page(viewport={'width': W, 'height': H}, color_scheme='dark', has_touch=(W < 900))
    pg.route(re.compile(r'^https?://'), lambda r: r.abort())
    if mock: pg.add_init_script(MOCK)
    pg.on('pageerror', lambda e, W=W: errs.append(('pageerror', W, str(e)[:300])))
    return pg

def fresh(pg, hash_=''):
    pg.goto(URL); pg.wait_for_timeout(300); pg.evaluate('localStorage.clear()')
    pg.goto(URL + hash_); pg.reload(); pg.wait_for_timeout(500)

def U(pg, expr): return pg.evaluate('(()=>{var u=window.__u1;' + expr + '})()')
def cur(pg): return U(pg, 'var s=u.S[u.cur()];return {k:u.cur(),ch:s.ch,id:s.id,s:s.s,hero:!!s.hero,finish:!!s.finish,q:!!s.q,t:s.t||"",h:s.h||""}')
def overflow(pg, W, tag):
    sw = pg.evaluate('document.documentElement.scrollWidth')
    if sw > W: bad('overflow', W, tag, sw)
def small_targets(pg, sel):
    return pg.evaluate("""(sel)=>[...document.querySelectorAll(sel)].filter(e=>e.offsetParent&&!e.disabled).map(e=>{var r=e.getBoundingClientRect();return [e.id||e.className,Math.round(r.width),Math.round(r.height)]}).filter(x=>x[1]<43.5||x[2]<43.5)""", sel)

INTERACT = ['[data-a=step]', '.choice button', '[data-a=chk]', '.opt', '[data-l=c]', '[data-p]', '[data-pa]', '[data-flip]', '[data-cut]', '[data-m=half]']

def click_through(b, W, quick):
    H = 844 if W < 900 else 820
    pg = page(b, W, H); fresh(pg)
    S = U(pg, 'return u.S.map(function(s){return {ch:s.ch,id:s.id,q:!!s.q,t:s.t||"",prac:/^Practice ·/.test(s.t||""),hero:!!s.hero,finish:!!s.finish}})')
    CH = U(pg, 'return u.CH.map(function(c){return {id:c.id,num:c.num,first:c.first,last:c.last}})')
    n = len(S); print(W, 'slides', n, [(c['id'], c['last'] - c['first'] + 1) for c in CH])
    t0 = time.time()
    for k in range(n):
        if quick and S[k]['ch'] == 'ch3' and k % 6 and not S[k]['finish'] and not S[k]['hero']:
            U(pg, f'u.go({k + 1});return 0') if k < n - 1 else None; continue
        c = cur(pg)
        if c['k'] != k: bad('position', W, 'expected', k, 'got', c['k']); U(pg, f'u.go({k});return 0')
        for sel in INTERACT:
            el = pg.query_selector('#slide ' + sel)
            if el and el.is_visible() and el.is_enabled():
                try: el.click(timeout=600)
                except Exception: pass
                break
        overflow(pg, W, f"slide {k + 1} {S[k]['ch']}:{S[k]['id']}")
        # chapter-scoped counters
        ch = next(x for x in CH if x['first'] <= k <= x['last'])
        pn = pg.inner_text('#pnum')
        if pn != f"{k - ch['first'] + 1} / {ch['last'] - ch['first'] + 1}": bad('pnum', W, k, pn)
        if k == n - 1: break
        nxt = pg.inner_text('#next')
        edge = S[k + 1]['ch'] != S[k]['ch']
        if edge and 'Next chapter' not in nxt: bad('next label at chapter edge', W, k, nxt)
        if edge and W == 1180: pg.screenshot(path=os.path.join(SHOTS, f"course-edge-{S[k]['ch']}-{W}.png"))
        pg.click('#next'); pg.wait_for_timeout(30)
        if edge:
            c2 = cur(pg)
            if c2['ch'] != S[k + 1]['ch'] or not c2['hero']: bad('chapter edge did not land on the next hero', W, k, c2)
            if 'Ch ' + str(next(x for x in CH if x['id'] == S[k + 1]['ch'])['num']) not in pg.inner_text('#crumb'): bad('crumb after edge', W, pg.inner_text('#crumb'))
            if pg.inner_text('#pnum').split('/')[0].strip() != '1': bad('pnum did not restart', W, pg.inner_text('#pnum'))
            if W == 1180: pg.screenshot(path=os.path.join(SHOTS, f"course-edge-{S[k + 1]['ch']}-hero-{W}.png"))
    print(W, 'click-through', round(time.time() - t0), 's')
    calls = pg.evaluate('window.U1.kitCalls')
    seen_bad = {}
    for name, k in calls:
        if k < 0 or k >= n: continue
        s = S[k]
        if s['q'] or s['prac']: continue
        seen_bad.setdefault(s['ch'], set()).add(f"{name} on {s['id']}")
    for ch, v in seen_bad.items():
        msg = ('kit rule', ch, sorted(v)[:12], len(v))
        if ch == 'ch3': notes.append(msg)
        else: bad(*msg)
    # storage: ids, not indexes
    keys = pg.evaluate("Object.keys(localStorage).sort()")
    for k in keys:
        if not (k.startswith('u1:')): bad('unexpected storage key', k)
    for c in CH:
        sv = pg.evaluate(f"JSON.parse(localStorage.getItem('u1:ics343:{c['id']}:seen')||'{{}}')")
        if not sv or any(re.match(r'^\d+$', x) for x in sv): bad('seen not keyed by slide id', c['id'], list(sv)[:5])
    pos = pg.evaluate("JSON.parse(localStorage.getItem('u1:ics343:pos'))")
    if not pos or pos.get('ch') != S[-1]['ch'] or pos.get('id') != S[-1]['id']: bad('course pos', pos)
    pg.close()

def rail_and_routes(b):
    # ---------- wide: rail open, collapsed, crumb panel, routes, finish
    pg = page(b, 1180, 820); fresh(pg, '#ch4')
    c = cur(pg)
    if c['ch'] != 'ch4' or not c['hero']: bad('#ch4 did not open Chapter 4', c)
    if pg.locator('#side .u1-ch').count() != 3: bad('chapter rows', pg.locator('#side .u1-ch').count())
    if pg.locator('#side .u1-secs').count() != 1: bad('only the current chapter is open', pg.locator('#side .u1-secs').count())
    if pg.locator('#side .u1-ch.cur .u1-chn').inner_text() != 'Ch 4': bad('current chapter row')
    if 'ICS 343 · Ch 4' not in pg.inner_text('#crumb'): bad('crumb', pg.inner_text('#crumb'))
    nseg = pg.locator('.prog .bar .seg').count()
    if nseg != U(pg, 'return u.CH[1].secs.length'): bad('segments are not the chapter sections', nseg)
    U(pg, 'u.go(u.CH[1].first+3);return 0'); pg.wait_for_timeout(150)
    pg.screenshot(path=os.path.join(SHOTS, 'course-rail-open-1180.png'))
    pg.click('#sideToggle'); pg.wait_for_timeout(300)
    nr = pg.locator('#side .u1-r-ch').count()
    if nr != 3: bad('collapsed rail chapter squares', nr)
    if pg.locator('#side .r-sec:not(.u1-r-ch):not(.u1-r-home)').count() != U(pg, 'return u.CH[1].secs.length'): bad('collapsed rail section rings')
    pg.screenshot(path=os.path.join(SHOTS, 'course-rail-collapsed-1180.png'))
    pg.click('#side .u1-r-ch >> nth=2'); pg.wait_for_timeout(150)
    if cur(pg)['ch'] != 'ch6': bad('collapsed rail chapter square did not open ch6', cur(pg))
    pg.click('#sideToggle'); pg.wait_for_timeout(250)
    pg.click('#side .u1-ch-h[data-ch="ch3"]'); pg.wait_for_timeout(150)
    if cur(pg)['ch'] != 'ch3': bad('outline chapter row did not open ch3')
    # crumb -> course panel
    pg.click('#crumbBtn'); pg.wait_for_timeout(200)
    if pg.is_hidden('#course'): bad('crumb did not open the chapter panel')
    if pg.evaluate('location.hash') != '#home': bad('panel hash', pg.evaluate('location.hash'))
    if pg.locator('#course .u1-cp-ch').count() != 3: bad('panel chapters')
    pg.screenshot(path=os.path.join(SHOTS, 'course-panel-1180.png'))
    pg.keyboard.press('Escape'); pg.wait_for_timeout(100)
    if not pg.is_hidden('#course'): bad('Esc did not close the panel')
    # routes
    def route(h):
        pg.evaluate(f"location.hash='{h}'"); pg.wait_for_timeout(250)
    ch6 = U(pg, 'return u.S[u.CH[2].first+5].id')
    route(f'#ch6-{ch6}')
    if cur(pg)['id'] != ch6 or cur(pg)['ch'] != 'ch6': bad('#ch6-<id>', cur(pg))
    route('#practice'); r = pg.evaluate('(()=>{var r=QBK.route();return [document.body.classList.contains("practice"),r.p]})()')
    if r != [True, 'home']: bad('#practice', r)
    pg.screenshot(path=os.path.join(SHOTS, 'course-practice-home-1180.png'))
    route('#practice-ch6'); r = pg.evaluate('(()=>{var r=QBK.route();return [r.p,r.s]})()')
    if r[0] != 'sec' or U(pg, f"return u.S.filter(function(s){{return s.s=={r[1]}}})[0].ch") != 'ch6': bad('#practice-ch6', r)
    route('#q-P4-5'); r = pg.evaluate('(()=>{var r=QBK.route();return [r.p,r.id]})()')
    if r != ['q', 'P4-5']: bad('#q-P4-5', r)
    if pg.evaluate('location.hash') != '#q-P4-5': bad('hash while on a question', pg.evaluate('location.hash'))
    route('#mixed')
    if not pg.evaluate('document.body.classList.contains("practice")'): bad('#mixed')
    route('#home')
    if pg.is_hidden('#course'): bad('#home')
    pg.keyboard.press('Escape')
    route('#ch4'); before = cur(pg)
    if before['ch'] != 'ch4' or pg.evaluate('document.body.classList.contains("practice")'): bad('#ch4 from practice', before)
    route('#not%20valid'); route('#zz9-nothing')
    if cur(pg)['k'] != before['k']: bad('a bad hash moved the deck')
    # finish slide of ch3 offers Chapter 4 and its practice
    U(pg, 'u.go(u.CH[0].last);return 0'); pg.wait_for_timeout(200)
    if not cur(pg)['finish']: bad('ch3 last slide is not its Finish', cur(pg))
    t = pg.inner_text('#slide')
    if 'Chapter 4' not in t or 'Practice Chapter 4' not in t: bad('finish next chapter card', t[:300])
    pg.screenshot(path=os.path.join(SHOTS, 'course-finish-1180.png'), full_page=True)
    pg.click('#nextPr'); pg.wait_for_timeout(250)
    r = pg.evaluate('(()=>{var r=QBK.route();return [document.body.classList.contains("practice"),r.p,r.s]})()')
    if not r[0] or r[1] != 'sec' or U(pg, f"return u.S.filter(function(s){{return s.s=={r[2]}}})[0].ch") != 'ch4': bad('Practice Chapter 4 from the finish slide', r)
    U(pg, 'u.go(u.CH[0].last);return 0'); pg.wait_for_timeout(150)
    pg.click('#nextCh'); pg.wait_for_timeout(150)
    if cur(pg)['ch'] != 'ch4': bad('Start Chapter 4 from the finish slide', cur(pg))
    # the quick-check eyebrow counts within the chapter
    k = U(pg, 'for(var k=u.CH[2].first;k<=u.CH[2].last;k++)if(u.S[k].q)return k;return -1'); U(pg, f'u.go({k});return 0'); pg.wait_for_timeout(100)
    eb = pg.inner_text('#slide .eyebrow')
    if not eb.startswith('Quick check 1 of 13'): bad('quick check eyebrow', eb)
    # resume: reload keeps the slide and shows the toast
    pg.evaluate("history.replaceState(null,'',location.pathname)"); pg.reload(); pg.wait_for_timeout(500)
    if cur(pg)['k'] != k: bad('resume after reload', cur(pg)['k'], k)
    if not pg.locator('.toast').count(): bad('no resume toast')
    pg.close()

    # ---------- phone
    pg = page(b, 390, 844); fresh(pg, '#ch6')
    pg.click('#openContents'); pg.wait_for_timeout(200)
    if pg.locator('#sheetBody .u1-ch').count() != 3 or pg.locator('#sheetBody .u1-secs').count() != 1: bad('phone sheet chapter level')
    sm = small_targets(pg, '#sheetBody .u1-home,#sheetBody .u1-ch-h,#sheetBody .sec-h')   # the filter chips and top pills are lesson.css's own (36-40 px)
    if sm: bad('phone sheet small targets', sm[:6])
    pg.screenshot(path=os.path.join(SHOTS, 'course-sheet-390.png'))
    pg.click('#sheetBody .u1-ch-h[data-ch="ch4"]'); pg.wait_for_timeout(200)
    if cur(pg)['ch'] != 'ch4' or not pg.is_hidden('#sheet'): bad('sheet chapter row')
    pg.screenshot(path=os.path.join(SHOTS, 'course-ch4-hero-390.png'))
    sm = small_targets(pg, '.nav .btn')
    if sm: bad('bottom bar small targets', sm)
    # the top-bar title (and so the crumb) is hidden on the phone by lesson.css; the course row in the sheet opens the panel
    pg.click('#openContents'); pg.wait_for_timeout(150); pg.click('#sheetBody .u1-home'); pg.wait_for_timeout(200)
    if pg.is_hidden('#course'): bad('sheet course row did not open the panel')
    sm = small_targets(pg, '#course button')
    if sm: bad('panel small targets', sm)
    overflow(pg, 390, 'course panel')
    pg.screenshot(path=os.path.join(SHOTS, 'course-panel-390.png'))
    pg.click('#cpClose')
    U(pg, 'u.go(u.CH[1].last);return 0'); pg.wait_for_timeout(200)
    overflow(pg, 390, 'finish ch4'); pg.screenshot(path=os.path.join(SHOTS, 'course-finish-390.png'), full_page=True)
    sm = small_targets(pg, '#slide .u1-next button')
    if sm: bad('finish next-chapter small targets', sm)
    pg.click('#qbBtn'); pg.wait_for_timeout(250); overflow(pg, 390, 'practice home')
    pg.screenshot(path=os.path.join(SHOTS, 'course-practice-home-390.png'))
    pg.close()
    for W in (820,):
        pg = page(b, W, 1180); fresh(pg, '#ch4')
        overflow(pg, W, 'ch4 hero'); pg.screenshot(path=os.path.join(SHOTS, f'course-ch4-{W}.png'))
        pg.evaluate("location.hash='#home'"); pg.wait_for_timeout(200); overflow(pg, W, 'panel')
        if pg.is_hidden('#course'): bad('#home at', W)
        pg.screenshot(path=os.path.join(SHOTS, f'course-panel-{W}.png')); pg.keyboard.press('Escape')
        U(pg, 'u.go(u.CH[1].first+6);return 0'); pg.wait_for_timeout(150); overflow(pg, W, 'ch4 slide 7')
        pg.screenshot(path=os.path.join(SHOTS, f'course-rail-{W}.png'))
        pg.close()

def tutor(b):
    pg = page(b, 1180, 820, mock=True); fresh(pg)
    for c in ['ch3', 'ch4', 'ch6']:
        U(pg, f"u.go(u.CH.filter(function(c){{return c.id=='{c}'}})[0].first+2);return 0"); pg.wait_for_timeout(150)
        if pg.is_hidden('#tutor'): pg.click('#tutorBtn'); pg.wait_for_timeout(150)
        pg.fill('#tAsk', 'test question'); pg.click('#tSend'); pg.wait_for_timeout(300)
        call = pg.evaluate('window.__calls[window.__calls.length-1]')
        tools = call['tools']
        if len(tools) > 4: bad('more than 4 tools', len(tools))
        for t in tools:
            n = len(t['description'].encode('utf-8'))
            if n > 1000: bad('tool description over 1000 bytes', c, t['name'], n)
        if tools[0]['name'] != 'calc' or f'current chapter is {c}' not in tools[0]['description']: bad('calc description', c, tools[0]['description'][:160])
        if f'Chapter {c[2:]}' not in call['c']: bad('TUTOR_SYS does not name the chapter', c)
        ex = lambda inp: json.loads(pg.evaluate("(i)=>window.__toolsLive[0].execute(i)", inp))
        h = ex({'op': 'help', 'args': {}})
        if h.get('ns') != c or not h.get('ops'): bad('calc help', c, str(h)[:200])
        for other in ['ch3', 'ch4', 'ch6']:
            h2 = ex({'op': 'help', 'args': {'ns': other}})
            if not h2.get('ops') or not all(k.startswith(other + '.') for k in h2['ops']): bad('calc help ns', c, other, str(h2)[:120])
        f = ex({'op': 'help', 'args': {'find': 'crc'}})
        if not f.get('count'): bad('calc find crc', str(f)[:200])
        keys = pg.evaluate("Object.keys(JSON.parse(localStorage.getItem('u1:ics343:tutor2')||'{}').threads||{})")
        sid = U(pg, 'return u.S[u.cur()].gid')
        if sid not in keys: bad('thread key is not ch:slide-id', sid, keys)
        notes.append(('tutor', c, len(tools), [len(t['description'].encode('utf-8')) for t in tools]))
    # dispatcher: bare names resolve in the current chapter first; ns.op; unknown gives candidates
    U(pg, 'u.go(u.CH[0].first+2);return 0'); pg.wait_for_timeout(100)
    r = pg.evaluate("JSON.stringify(window.__u1.calc.run('ch4.frame',{data_bytes:20}))")
    if '64' not in r: bad('ch4.frame from ch3', r)
    r = pg.evaluate("(()=>{try{return JSON.stringify(window.__u1.calc.run('csma',{rate_bps:1e7,frame_bits:512}))}catch(e){return 'throw '+e.message}})()")
    r4 = pg.evaluate("JSON.stringify(window.__u1.calc.run('ch4.csma',{rate_bps:1e7,frame_bits:512}))")
    if r == r4: bad('bare csma in ch3 resolved to ch4', r)
    r = pg.evaluate("JSON.stringify(window.__u1.calc.run('frame',{data_bytes:20}))")
    if '64' not in r: bad('bare unique op frame did not resolve', r)
    r = json.loads(pg.evaluate("JSON.stringify(window.__u1.calc.run('nosuchop',{}))"))
    if 'error' not in r or 'hint' not in r: bad('unknown op', r)
    # whole-chapter mode is about the chapter
    U(pg, 'u.go(u.CH[2].first+3);return 0'); pg.wait_for_timeout(100)
    pg.click('#tMode [data-m="chapter"]'); pg.wait_for_timeout(100)
    pg.locator('#tBtns button').first.click(); pg.wait_for_timeout(300)
    c = pg.evaluate('window.__calls[window.__calls.length-1].c')
    if 'Chapter 6' not in c or 'Ch 3' in c.split('OUTLINE:')[1][:400]: bad('chapter mode context', c[:300])
    keys = pg.evaluate("Object.keys(JSON.parse(localStorage.getItem('u1:ics343:tutor2')||'{}').threads||{})")
    if 'ch6:chapter' not in keys: bad('chapter thread key', keys)
    pg.close()

with sync_playwright() as p:
    b = p.chromium.launch()
    quick = '--quick' in args
    for W in (1180, 390):
        try: click_through(b, W, quick)
        except Exception as e: bad('EXCEPTION click-through', W, str(e)[:500])
    try: rail_and_routes(b)
    except Exception as e: bad('EXCEPTION rail/routes', str(e)[:500])
    try: tutor(b)
    except Exception as e: bad('EXCEPTION tutor', str(e)[:500])
    b.close()
for n in notes: print('note:', n)
print('ERRORS', errs)
