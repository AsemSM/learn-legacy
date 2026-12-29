"""The combined course deck (tools/build.py <course>): must print  ERRORS [].
usage: python -P tests/test_course.py [course] [--no-build] [--quick]      (course defaults to ics343)
  Nothing about the course is hard-coded: the chapter list, slide counts, quick-check counts, book question ids and calc ops
  are read from the built course (window.__u1, QB, window.__u1.calcNS). Some checks need 2 or 3 chapters and are skipped (noted) with fewer.
  - builds _build/<course>/index.html (unless --no-build)
  - clicks through every slide of every chapter at 390 and 1180 px, using the first control on each slide:
    no page errors, no sideways overflow; chapter edges move into the next chapter's first slide
  - rail: "All chapters" and the current chapter only; collapsed rail (course button + section rings); phone sheet;
    the crumb is a path whose first part opens the course page (#home, its own history entry: Esc and Back leave it);
    a chapter card resumes that chapter and offers the way back with a toast
  - progress bar, slide count and quick-check numbering scoped to the chapter; Finish offers the next chapter and its Practice
  - router: #home #<ch> #<ch>-<id> #practice #practice-<ch> #practice-<ch>-<ch> #mixed (a 10-question mixed queue) #q-<id>,
    bad hashes ignored (with ics343: #ch4 #ch6-<id> #practice-ch6 #practice-ch4-ch6 #q-<first ch4 question>)
  - storage: slide ids on disk, nothing keyed by index, u1:prefs
  - tutor (mock sample): <= 4 tools, every description <= 1000 bytes UTF-8, calc help (this chapter's ops and every namespace)
    / help ns / find / ns.op / bare names in every chapter, TUTOR_SYS and thread keys follow the chapter
  - kit rule: predict / typeCheck on a teaching slide (not a check, not a "Practice ·" slide) fails for every chapter
  - 44 px touch targets for the course-level controls on the phone
  - screenshots: _build/shots/course-*.png"""
import os, sys, re, json, subprocess, time
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS = os.path.join(R, '_build', 'shots'); os.makedirs(SHOTS, exist_ok=True)
args = sys.argv[1:]          # --routes: only the rail, links and Home part
COURSE = next((a for a in args if not a.startswith('-')), 'ics343')
OUT = os.path.join(R, '_build', COURSE, 'index.html')
if os.environ.get('HTML'): OUT = os.path.abspath(os.environ['HTML']); args.append('--no-build')   # test a file built under another name
URL = 'file:///' + OUT.replace('\\', '/')
errs = []; notes = []
def bad(*a): errs.append(a)

if '--no-build' not in args:
    r = subprocess.run([sys.executable, '-P', os.path.join(R, 'tools', 'build.py'), COURSE], capture_output=True, text=True, encoding='utf-8')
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
    # systems/reading: open every beat, so Next moves one slide (beat stepping is checked by systems/reading/_verify)
    pg.evaluate("localStorage.setItem('u1:reading','all')")
    pg.goto(URL + hash_)
    if hash_: pg.wait_for_timeout(150)      # a link opened on a running page is routed by an event: let it finish before the reload
    pg.reload(); pg.wait_for_timeout(500)
    # a course with home.open = 'home' opens on the course page: a test that asks for no place starts at the first slide
    if not hash_ and pg.evaluate("!!(window.__u1.course.home&&window.__u1.course.home.open==='home')"): pg.evaluate('window.__u1.go(0)'); pg.wait_for_timeout(100)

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
    CH = U(pg, 'return u.CH.map(function(c){return {id:c.id,num:c.num,name:c.name,first:c.first,last:c.last}})')
    big = {c['id'] for c in CH if c['last'] - c['first'] + 1 > 100}      # --quick visits every 6th slide of a chapter over 100 slides
    n = len(S); print(W, 'slides', n, [(c['id'], c['last'] - c['first'] + 1) for c in CH])
    t0 = time.time()
    for k in range(n):
        if quick and S[k]['ch'] in big and k % 6 and not S[k]['finish'] and not S[k]['hero']:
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
            if next(x for x in CH if x['id'] == S[k + 1]['ch'])['name'] not in pg.evaluate("document.getElementById('lname').textContent"): bad('crumb after edge', W, pg.evaluate("document.getElementById('lname').textContent"))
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
    for ch, v in seen_bad.items(): bad('kit rule', ch, sorted(v)[:12], len(v))
    # storage: ids, not indexes
    keys = pg.evaluate("Object.keys(localStorage).sort()")
    for k in keys:
        if not (k.startswith('u1:')): bad('unexpected storage key', k)
    for c in CH:
        sv = pg.evaluate(f"JSON.parse(localStorage.getItem('u1:{COURSE}:{c['id']}:seen')||'{{}}')")
        if not sv or any(re.match(r'^\d+$', x) for x in sv): bad('seen not keyed by slide id', c['id'], list(sv)[:5])
    pos = pg.evaluate(f"JSON.parse(localStorage.getItem('u1:{COURSE}:pos'))")
    if not pos or pos.get('ch') != S[-1]['ch'] or pos.get('id') != S[-1]['id']: bad('course pos', pos)
    pg.close()

def chapters(pg):
    """The course as built: chapter ids, numbers, slide ranges, section and quick-check counts."""
    return U(pg, 'return u.CH.map(function(c,k){return {k:k,id:c.id,num:c.num,title:c.title,first:c.first,last:c.last,'
                 'checks:u.S.slice(c.first,c.last+1).filter(function(s){return s.q}).length}})')
def book(pg): return pg.evaluate('(window.__qbItems||[]).map(function(q){return [q.id,q.ch]})')
def at(ci, off): return f'Math.min(u.CH[{ci}].first+{off},u.CH[{ci}].last)'

def rail_and_routes(b):
    # ---------- wide: rail open, collapsed, crumb panel, routes, finish
    pg = page(b, 1180, 820); fresh(pg)
    CH = chapters(pg); code = U(pg, 'return u.course.code'); QBI = book(pg)
    n = len(CH); A, B, Z = CH[0], CH[1 % n], CH[-1]        # with ics343: ch3, ch4, ch6
    has_q = lambda c: any(x[1] == c['id'] for x in QBI)
    if n < 3: notes.append(('rail/routes', f'{n} chapter(s): checks that need two or three chapters are skipped'))
    fresh(pg, '#' + B['id'])
    c = cur(pg)
    if c['ch'] != B['id'] or not c['hero']: bad(f"#{B['id']} did not open Chapter {B['num']}", c)
    # a look may start with the panel folded at this width (petrol does below 1480 px): unfold it, then every check below is the same
    if pg.evaluate("document.body.classList.contains('rail-on')"): pg.click('#sideToggle'); pg.wait_for_timeout(300)
    if pg.locator('#side .u1-back[data-home]').count() != 1: bad('rail: All chapters row')
    if pg.locator('#side .u1-secs').count() != 1 or pg.get_attribute('#side .u1-secs', 'data-ch') != B['id']: bad('rail shows only the current chapter', pg.locator('#side .u1-secs').count())
    if B['title'] not in pg.inner_text('#side .u1-chhead'): bad('rail chapter heading', pg.inner_text('#side .u1-chhead'))
    if pg.inner_text('#crumbBtn') != code or B['title'] not in pg.inner_text('#lname'): bad('crumb path', pg.inner_text('#crumbBtn'), pg.inner_text('#lname'))
    nseg = pg.locator('.prog .bar .seg').count()
    if nseg != U(pg, f"return u.CH[{B['k']}].secs.length"): bad('segments are not the chapter sections', nseg)
    U(pg, f"u.go({at(B['k'], 3)});return 0"); pg.wait_for_timeout(150)
    pg.screenshot(path=os.path.join(SHOTS, 'course-rail-open-1180.png'))
    pg.click('#sideToggle'); pg.wait_for_timeout(300)
    if pg.locator('#side .u1-r-ch').count(): bad('collapsed rail still has chapter squares')
    if pg.locator('#side .r-sec:not(.u1-r-home)').count() != U(pg, f"return u.CH[{B['k']}].secs.length"): bad('collapsed rail section rings')
    pg.screenshot(path=os.path.join(SHOTS, 'course-rail-collapsed-1180.png'))
    pg.click('#side .u1-r-home'); pg.wait_for_timeout(200)
    if pg.is_hidden('#course'): bad('collapsed rail course button did not open the course page')
    pg.keyboard.press('Escape'); pg.wait_for_timeout(150)
    pg.click('#sideToggle'); pg.wait_for_timeout(250)
    # rail "All chapters" -> course page -> a chapter card resumes that chapter, with a toast back
    here = cur(pg)
    pg.click('#side .u1-back[data-home]'); pg.wait_for_timeout(200)
    if pg.is_hidden('#course'): bad('rail All chapters did not open the course page')
    if pg.locator('#course :is(.u1-chc,.u1-cc,.hs-c)').count() != n: bad('course page chapter cards', pg.locator('#course :is(.u1-chc,.u1-cc,.hs-c)').count())
    if pg.locator('#course :is(.btn.primary,.hs-go)').count() != 1: bad('course page should have one primary action', pg.locator('#course :is(.btn.primary,.hs-go)').count())
    pg.click(f'#course :is(.u1-chc,.u1-cc,.hs-c) >> nth=0 >> :is(.u1-chm,.u1-cc-go,.hs-cm)'); pg.wait_for_timeout(250)
    if cur(pg)['ch'] != A['id']: bad(f"course page chapter card did not open {A['id']}", cur(pg))
    if n >= 2:
        if not pg.locator('.toast.u1-toast').count(): bad('no way-back toast after a chapter switch')
        else:
            pg.click('.toast.u1-toast button'); pg.wait_for_timeout(200)
            if cur(pg)['k'] != here['k']: bad('way-back toast did not return to the slide', cur(pg), here)
    # crumb -> course page (its own history entry), Esc and Back leave it
    pg.click('#crumbBtn'); pg.wait_for_timeout(200)
    if pg.is_hidden('#course'): bad('crumb did not open the course page')
    if pg.evaluate('location.hash') != '#home': bad('course page hash', pg.evaluate('location.hash'))
    pg.screenshot(path=os.path.join(SHOTS, 'course-page-1180.png'), full_page=True)
    pg.go_back(); pg.wait_for_timeout(250)
    if not pg.is_hidden('#course') or cur(pg)['k'] != here['k']: bad('Back did not leave the course page', cur(pg))
    pg.click('#crumbBtn'); pg.wait_for_timeout(200)
    pg.keyboard.press('Escape'); pg.wait_for_timeout(100)
    if not pg.is_hidden('#course'): bad('Esc did not close the course page')
    # routes
    def route(h):
        pg.evaluate(f"location.hash='{h}'"); pg.wait_for_timeout(250)
    zid = U(pg, f"return u.S[{at(Z['k'], 5)}].id")
    route(f"#{Z['id']}-{zid}")
    if cur(pg)['id'] != zid or cur(pg)['ch'] != Z['id']: bad(f"#{Z['id']}-<id>", cur(pg))
    route('#practice'); r = pg.evaluate('(()=>{var r=QBK.route();return [document.body.classList.contains("practice"),r.p]})()')
    if r != [True, 'home']: bad('#practice', r)
    pg.screenshot(path=os.path.join(SHOTS, 'course-practice-home-1180.png'))
    route(f"#practice-{Z['id']}"); r = pg.evaluate('(()=>{var r=QBK.route();return [r.p,QBK.chapters().ids]})()')
    if r != ['home', [Z['id']]]: bad(f"#practice-{Z['id']} (Practice home on Chapter {Z['num']})", r)
    if n >= 2 and pg.locator(f'.qp-chs [data-chs="{Z["id"]}"][aria-pressed="true"]').count() != 1 and pg.locator(f'[data-och="{Z["id"]}"][aria-current]').count() != 1 and pg.locator('[data-och]').count() and pg.locator(f'[data-och="{Z["id"]}"]').count(): bad(f"#practice-{Z['id']} picker")  # old chips, or the SWE chapter strip; a chapter without questions has no strip tab   # one chapter: qbank.js shows no chapter picker
    if n >= 2:
        two = [c['id'] for c in (CH[1:3] if n >= 3 else CH[0:2])]
        route('#practice-' + '-'.join(two)); r = pg.evaluate('QBK.chapters().ids')
        if r != two: bad('#practice-' + '-'.join(two), r)
    qs = [x[0] for x in QBI if x[1] == B['id']] or [x[0] for x in QBI]
    if qs:
        qid = qs[0]
        route(f'#q-{qid}'); r = pg.evaluate('(()=>{var r=QBK.route();return [r.p,r.id]})()')
        if r != ['q', qid]: bad(f'#q-{qid}', r)
        if pg.evaluate('location.hash') != f'#q-{qid}': bad('hash while on a question', pg.evaluate('location.hash'))
        route('#mixed')
        r = pg.evaluate('(()=>{var r=QBK.route();return [document.body.classList.contains("practice"),r.p,r.sc&&r.sc.t,(r.seq||[]).length,location.hash]})()')
        if r[:3] != [True, 'q', 'mix'] or r[3] != min(10, len(QBI)) or r[4] != '#mixed': bad('#mixed', r)
    else: notes.append(('rail/routes', 'no book questions: #q-<id> and #mixed skipped'))
    route('#home')
    if pg.is_hidden('#course'): bad('#home')
    pg.keyboard.press('Escape')
    route('#' + B['id']); before = cur(pg)
    if before['ch'] != B['id'] or pg.evaluate('document.body.classList.contains("practice")'): bad(f"#{B['id']} from practice", before)
    route('#not%20valid'); route('#zz9-nothing')
    if cur(pg)['k'] != before['k']: bad('a bad hash moved the deck')
    # finish slide of the first chapter offers the next chapter and its practice
    U(pg, 'u.go(u.CH[0].last);return 0'); pg.wait_for_timeout(200)
    if not cur(pg)['finish']: bad(f"{A['id']} last slide is not its Finish", cur(pg))
    if n >= 2:
        N2 = CH[1]
        t = pg.inner_text('#slide')
        if f"Chapter {N2['num']}" not in t or (has_q(N2) and f"Practice Chapter {N2['num']}" not in t): bad('finish next chapter card', t[:300])
        pg.screenshot(path=os.path.join(SHOTS, 'course-finish-1180.png'), full_page=True)
        if has_q(N2):
            pg.click('#nextPr'); pg.wait_for_timeout(250)
            r = pg.evaluate('(()=>{var r=QBK.route();return [document.body.classList.contains("practice"),r.p,QBK.chapters().ids]})()')
            if r != [True, 'home', [N2['id']]]: bad(f"Practice Chapter {N2['num']} from the finish slide (Practice home on Chapter {N2['num']})", r)
            U(pg, 'u.go(u.CH[0].last);return 0'); pg.wait_for_timeout(150)
        pg.click('#nextCh'); pg.wait_for_timeout(150)
        if cur(pg)['ch'] != N2['id']: bad(f"Start Chapter {N2['num']} from the finish slide", cur(pg))
    # the quick-check eyebrow counts within the chapter
    k = U(pg, f"for(var k=u.CH[{Z['k']}].first;k<=u.CH[{Z['k']}].last;k++)if(u.S[k].q)return k;return -1")
    if k >= 0:
        U(pg, f'u.go({k});return 0'); pg.wait_for_timeout(100)
        eb = pg.inner_text('#slide .eyebrow')
        if not eb.startswith(f"Quick check 1 of {Z['checks']}"): bad('quick check eyebrow', eb, 'expected 1 of', Z['checks'])
    else: k = cur(pg)['k']
    # resume: reload keeps the slide and shows the toast
    pg.evaluate("history.replaceState(null,'',location.pathname)"); pg.reload(); pg.wait_for_timeout(500)
    if cur(pg)['k'] != k: bad('resume after reload', cur(pg)['k'], k)
    # with home.open = 'home' the course page opens instead, and its Continue card holds the slide
    if pg.evaluate("!!(window.__u1.course.home&&window.__u1.course.home.open==='home')"):
        if pg.evaluate("document.getElementById('course').hidden"): bad('home did not open')
    elif not pg.locator('.toast').count(): bad('no resume toast')
    pg.close()

    # ---------- phone
    pg = page(b, 390, 844); fresh(pg, '#' + Z['id'])
    pg.click('#openContents'); pg.wait_for_timeout(200)
    if pg.locator('#sheetBody .u1-back[data-home]').count() != 1 or pg.locator('#sheetBody .u1-secs').count() != 1: bad('phone sheet: All chapters and the current chapter')
    sm = small_targets(pg, '#sheetBody .u1-back,#sheetBody .sec-h')   # the filter chips and top pills are lesson.css's own (36-40 px)
    if sm: bad('phone sheet small targets', sm[:6])
    pg.screenshot(path=os.path.join(SHOTS, 'course-sheet-390.png'))
    pg.click('#sheetBody .u1-back[data-home]'); pg.wait_for_timeout(200)
    if pg.is_hidden('#course') or not pg.is_hidden('#sheet'): bad('sheet All chapters did not open the course page')
    pg.click(f'#course :is(.u1-chc,.u1-cc,.hs-c) >> nth={B["k"]} >> :is(.u1-chm,.u1-cc-go,.hs-cm)'); pg.wait_for_timeout(250)
    if cur(pg)['ch'] != B['id']: bad('course page card on the phone', cur(pg))
    pg.screenshot(path=os.path.join(SHOTS, f"course-{B['id']}-hero-390.png"))
    sm = small_targets(pg, '.nav .btn')
    if sm: bad('bottom bar small targets', sm)
    # the crumb is hidden on the phone; "All chapters" in the sheet opens the course page
    pg.click('#openContents'); pg.wait_for_timeout(150); pg.click('#sheetBody .u1-back[data-home]'); pg.wait_for_timeout(200)
    if pg.is_hidden('#course'): bad('sheet All chapters did not open the course page')
    sm = small_targets(pg, '#course button')
    if sm: bad('course page small targets', sm)
    overflow(pg, 390, 'course page')
    pg.screenshot(path=os.path.join(SHOTS, 'course-page-390.png'), full_page=True)
    pg.go_back(); pg.wait_for_timeout(200)
    U(pg, f"u.go(u.CH[{B['k']}].last);return 0"); pg.wait_for_timeout(200)
    overflow(pg, 390, f"finish {B['id']}"); pg.screenshot(path=os.path.join(SHOTS, 'course-finish-390.png'), full_page=True)
    sm = small_targets(pg, '#slide .u1-next button')
    if sm: bad('finish next-chapter small targets', sm)
    pg.click('#qbBtn'); pg.wait_for_timeout(250); overflow(pg, 390, 'practice home')
    pg.screenshot(path=os.path.join(SHOTS, 'course-practice-home-390.png'))
    pg.close()
    for W in (820,):
        pg = page(b, W, 1180); fresh(pg, '#' + B['id'])
        overflow(pg, W, f"{B['id']} hero"); pg.screenshot(path=os.path.join(SHOTS, f"course-{B['id']}-{W}.png"))
        pg.evaluate("location.hash='#home'"); pg.wait_for_timeout(200); overflow(pg, W, 'course page')
        if pg.is_hidden('#course'): bad('#home at', W)
        pg.screenshot(path=os.path.join(SHOTS, f'course-page-{W}.png')); pg.keyboard.press('Escape')
        U(pg, f"u.go({at(B['k'], 6)});return 0"); pg.wait_for_timeout(150); overflow(pg, W, f"{B['id']} slide 7")
        pg.screenshot(path=os.path.join(SHOTS, f'course-rail-{W}.png'))
        pg.close()

def tutor(b):
    pg = page(b, 1180, 820, mock=True); fresh(pg)
    CH = chapters(pg); ids = [c['id'] for c in CH]
    OPS = pg.evaluate('Object.keys(window.__u1.calcNS).reduce(function(o,n){o[n]=Object.keys(window.__u1.calcNS[n].ops);return o},{})')
    word = next((o for c in ids for o in OPS.get(c, [])), None)      # an op name to search for (with ics343: ch3's first op)
    tkey = f"Object.keys(JSON.parse(localStorage.getItem('u1:{COURSE}:tutor2')||'{{}}').threads||{{}})"
    for ch in CH:
        c = ch['id']
        U(pg, f"u.go({at(ch['k'], 2)});return 0"); pg.wait_for_timeout(150)
        if pg.is_hidden('#tutor'): pg.click('#tutorBtn'); pg.wait_for_timeout(150)
        pg.fill('#tAsk', 'test question'); pg.click('#tSend'); pg.wait_for_timeout(300)
        call = pg.evaluate('window.__calls[window.__calls.length-1]')
        tools = call['tools']
        if len(tools) > 4: bad('more than 4 tools', len(tools))
        for t in tools:
            nb = len(t['description'].encode('utf-8'))
            if nb > 1000: bad('tool description over 1000 bytes', c, t['name'], nb)
        if tools[0]['name'] != 'calc' or f'current chapter is {c}' not in tools[0]['description']: bad('calc description', c, tools[0]['description'][:160])
        if f"Chapter {ch['num']}" not in call['c']: bad('TUTOR_SYS does not name the chapter', c)
        ex = lambda inp: json.loads(pg.evaluate("(i)=>window.__toolsLive[0].execute(i)", inp))
        h = ex({'op': 'help', 'args': {}})
        if h.get('ns') != c or (OPS.get(c) and not h.get('ops')): bad('calc help', c, str(h)[:200])
        if sorted(h.get('namespaces') or {}) != sorted(ids): bad('calc help does not list every namespace', c, h.get('namespaces'))
        for other in ids:
            h2 = ex({'op': 'help', 'args': {'ns': other}})
            if h2.get('ns') != other or (OPS.get(other) and not h2.get('ops')) or not all(k.startswith(other + '.') for k in h2.get('ops') or {}): bad('calc help ns', c, other, str(h2)[:120])
        if word:
            f = ex({'op': 'help', 'args': {'find': word}})
            if not f.get('count'): bad('calc find', word, str(f)[:200])
        keys = pg.evaluate(tkey)
        sid = U(pg, 'return u.S[u.cur()].gid')
        if sid not in keys: bad('thread key is not ch:slide-id', sid, keys)
        notes.append(('tutor', c, len(tools), [len(t['description'].encode('utf-8')) for t in tools]))
    # dispatcher, from the first chapter: ns.op runs that namespace's op; a bare name the current chapter has resolves there
    # first; a bare name only one namespace has resolves there; an unknown op gives an error with a hint
    U(pg, f"u.go({at(0, 2)});return 0"); pg.wait_for_timeout(100)
    pg.evaluate("""()=>{window.__hit=[];window.__fnSave={};Object.keys(window.__u1.calcNS).forEach(function(n){var F=window.__u1.calcNS[n].fn;window.__fnSave[n]=Object.assign({},F);
      Object.keys(F).forEach(function(o){F[o]=function(){window.__hit.push(n+'.'+o);return {ok:1}}})})}""")
    def via(op): return pg.evaluate("(op)=>{window.__hit=[];try{window.__u1.calc.run(op,{})}catch(e){};return window.__hit}", op)
    c0 = ids[0]; nchk = 0
    for x in ids:
        for o in OPS.get(x, []):
            nchk += 1
            if via(f'{x}.{o}') != [f'{x}.{o}']: bad('ns.op did not run that op', f'{x}.{o}', via(f'{x}.{o}'))
    for o in OPS.get(c0, []):
        nchk += 1
        if via(o) != [f'{c0}.{o}']: bad(f'bare {o} in {c0} did not resolve in the current chapter', via(o))
    for x in ids[1:]:
        for o in OPS.get(x, []):
            if o in OPS.get(c0, []) or sum(o in OPS.get(y, []) for y in ids) != 1: continue
            nchk += 1
            if via(o) != [f'{x}.{o}']: bad(f'bare unique op {o} did not resolve to {x}', via(o))
    pg.evaluate("()=>{Object.keys(window.__fnSave).forEach(function(n){Object.assign(window.__u1.calcNS[n].fn,window.__fnSave[n])})}")
    notes.append(('calc dispatcher checks', nchk))
    r = json.loads(pg.evaluate("JSON.stringify(window.__u1.calc.run('nosuchop',{}))"))
    if 'error' not in r or 'hint' not in r: bad('unknown op', r)
    # whole-chapter mode is about the chapter
    Z = CH[-1]
    U(pg, f"u.go({at(Z['k'], 3)});return 0"); pg.wait_for_timeout(100)
    pg.click('#tMode [data-m="chapter"]'); pg.wait_for_timeout(100)
    pg.locator('#tBtns button').first.click(); pg.wait_for_timeout(300)
    c = pg.evaluate('window.__calls[window.__calls.length-1].c')
    if f"Chapter {Z['num']}" not in c or (len(CH) > 1 and f"Ch {CH[0]['num']}" in c.split('OUTLINE:')[1][:400]): bad('chapter mode context', c[:300])
    keys = pg.evaluate(tkey)
    if f"{Z['id']}:chapter" not in keys: bad('chapter thread key', keys)
    pg.close()

with sync_playwright() as p:
    b = p.chromium.launch()
    quick = '--quick' in args
    for W in (() if '--routes' in args else (1180, 390)):
        try: click_through(b, W, quick)
        except Exception as e: bad('EXCEPTION click-through', W, str(e)[:500])
    try: rail_and_routes(b)
    except Exception as e: bad('EXCEPTION rail/routes', str(e)[:500])
    try: tutor(b)
    except Exception as e: bad('EXCEPTION tutor', str(e)[:500])
    b.close()
for n in notes: print('note:', n)
print('ERRORS', errs)
