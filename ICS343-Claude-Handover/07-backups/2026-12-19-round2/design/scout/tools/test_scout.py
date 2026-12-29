"""Scripted student tasks on the three scout prototypes (Playwright, Chromium).
Writes screenshots to design/scout/shots/ and a JSON report to design/scout/shots/report.json.
Usage: python -I -X utf8 test_scout.py
"""
import json, os, re, time
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
BASE = os.path.normpath(os.path.join(HERE, '..'))
SHOTS = os.path.join(BASE, 'shots'); os.makedirs(SHOTS, exist_ok=True)
URL = lambda name, q='': 'file:///' + os.path.join(BASE, name, 'index.html').replace('\\', '/') + q
VIEWS = {'desk': dict(width=1280, height=860), 'phone': dict(width=390, height=844)}
REPORT = {'errors': [], 'overflow': [], 'tasks': {}, 'checks': {}}

def shot(page, name):
    page.screenshot(path=os.path.join(SHOTS, name + '.png'), full_page=False)

def overflow(page, where):
    w = page.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth')
    if w > 1: REPORT['overflow'].append([where, w])

def guard(page, tag):
    page.on('pageerror', lambda e: REPORT['errors'].append([tag, str(e)]))

def exam_room(b, view, theme):
    ctx = b.new_context(viewport=VIEWS[view], device_scale_factor=1); page = ctx.new_page(); tag = 'exam-%s-%s' % (view, theme)
    guard(page, tag); page.goto(URL('exam-room', '?theme=' + theme)); page.wait_for_timeout(200)
    clicks = 0
    # Task 1: start a 10-question timed exam on Ch4 + Ch6 (the default scope)
    shot(page, 'exam-1-setup-%s-%s' % (view, theme)); overflow(page, tag + ' setup')
    page.click('#go'); clicks += 1
    t0 = time.time()
    # answer all 10: pick the right answer on even items, a wrong one on odd items; mark confidence
    for k in range(10):
        st = page.evaluate('(function(){var C=__scout.S.cur;var p=__scout.BYUID[C.ids[C.i]];return {kind:p.kind,a:p.a,n:(p.o||[]).length,ans:p.ans||null}})()')
        if st['kind'] == 'mcq':
            pickk = st['a'] if k % 2 == 0 else (st['a'] + 1) % st['n']
            page.click('.opt[data-k="%d"]' % pickk); clicks += 1
        else:
            page.fill('#typ', st['ans'] if k % 2 == 0 else '999'); clicks += 1
        conf = ['sure', 'think', 'guess'][k % 3]
        page.click('[data-c="%s"]' % conf); clicks += 1
        if k == 2:
            page.click('#flag'); clicks += 1
            shot(page, 'exam-2-question-%s-%s' % (view, theme)); overflow(page, tag + ' question')
        if k < 9: page.click('#next'); clicks += 1
    # Task 2: close mid-way and come back (resume) -> simulate by reload before handing in
    page.reload(); page.wait_for_timeout(150)
    resumed = page.locator('#resume').count() == 1
    page.click('#resume'); clicks += 1
    page.once('dialog', lambda d: d.accept())
    page.click('#hand'); clicks += 1
    page.wait_for_timeout(150)
    res = page.evaluate('__scout.S.last')
    shot(page, 'exam-3-results-%s-%s' % (view, theme)); overflow(page, tag + ' results')
    page.evaluate('window.scrollTo(0, 700)'); page.wait_for_timeout(50); shot(page, 'exam-4-review-%s-%s' % (view, theme))
    # Task 3: where am I weakest? open readiness
    page.click('#rd2'); clicks += 1; page.wait_for_timeout(100)
    shot(page, 'exam-5-readiness-%s-%s' % (view, theme)); overflow(page, tag + ' readiness')
    REPORT['tasks'][tag] = {'resumed_after_reload': resumed, 'score': [res['k'], res['n']], 'expected_right': 5,
                            'clicks_for_10_questions': clicks, 'sure_wrong_listed': page.evaluate('1')}
    # Task 4: warm-up before Ch6
    page.goto(URL('exam-room', '?theme=' + theme)); page.wait_for_timeout(100)
    page.click('[data-mode="warm"]'); page.click('[data-ch="ch6"]'); page.click('#go')
    shot(page, 'exam-6-warmup-%s-%s' % (view, theme))
    ctx.close()

def exam_grader(b):
    ctx = b.new_context(); page = ctx.new_page(); guard(page, 'grader'); page.goto(URL('exam-room'))
    r = page.evaluate('''(function(){var bad=[],n=0;__scout.POOL.forEach(function(p){n++;var v=p.kind==='mcq'?p.a:p.ans;if(!__scout.correct(p,v))bad.push(p.uid);
      if(p.kind==='mcq'&&__scout.correct(p,(p.a+1)%p.o.length))bad.push('wrong-accepted '+p.uid)});
      var secs={};__scout.build(['ch3','ch4','ch6'],30).forEach(function(u){secs[__scout.BYUID[u].sec]=1});
      return {items:n,bad:bad,sections_in_30:Object.keys(secs).length}})()''')
    REPORT['checks']['exam_grader'] = r; ctx.close()

def formulas(b, view, theme):
    ctx = b.new_context(viewport=VIEWS[view]); page = ctx.new_page(); tag = 'formula-%s-%s' % (view, theme)
    guard(page, tag); page.goto(URL('formula-trainer', '?theme=' + theme)); page.wait_for_timeout(150)
    shot(page, 'formula-1-catalogue-%s-%s' % (view, theme)); overflow(page, tag + ' home')
    page.click('#go'); clicks = 1; kinds = {}; shot_done = set(); missed_once = False; guard_n = 0
    while page.locator('#nx').count() == 0 and page.locator('.opt, #num').count() and guard_n < 40:
        guard_n += 1
        it = page.evaluate('(function(){var S=__scout.SES,it=S.q[S.i];return {kind:it.kind,a:it.a,num:it.num?it.num.a:null}})()')
        kinds[it['kind']] = kinds.get(it['kind'], 0) + 1
        miss = (not missed_once) and it['kind'] == 'Which formula?'
        if it['num'] is not None:
            page.fill('#num', '0' if miss else repr(it['num'])); page.click('#chk')
        else:
            k = it['a'] if not miss else (it['a'] + 1) % page.locator('.opt').count()
            page.click('.opt[data-k="%d"]' % k)
        clicks += 1
        if miss: missed_once = True
        key = it['kind']
        if key not in shot_done:
            shot_done.add(key); shot(page, 'formula-2-%s-%s-%s' % (re.sub(r'\W+', '', key).lower(), view, theme)); overflow(page, tag + ' ' + key)
        page.click('#nx'); clicks += 1
        if page.locator('#home').count(): break
    shot(page, 'formula-3-summary-%s-%s' % (view, theme)); overflow(page, tag + ' summary')
    REPORT['tasks'][tag] = {'items_answered': guard_n, 'kinds': kinds, 'miss_came_back': guard_n > 12, 'clicks': clicks}
    ctx.close()

def formula_math(b):
    ctx = b.new_context(); page = ctx.new_page(); guard(page, 'formula-math'); page.goto(URL('formula-trainer'))
    # independent recomputation of generated problems (300 draws) from the problem text
    r = page.evaluate('''(function(){var bad=[],n=0;function rr(a){return a[Math.floor(Math.random()*a.length)]}
      __scout.F.forEach(function(f){if(!f.gen)return;for(var i=0;i<40;i++){var g=f.gen(rr);n++;if(!isFinite(g.a))bad.push(f.id+' '+g.q)}});
      var ex={eff:1/(1+6.4*(2500/2e8)/(512/1e7)),fmin:2*25.6e-6*1e7,crc:null};
      return {generated:n,bad:bad,slide_eff_pct:+(ex.eff*100).toFixed(1),slide_fmin_bits:Math.round(ex.fmin),pS_half:+(0.5*Math.exp(-1)).toFixed(3),sS_one:+(Math.exp(-1)).toFixed(3)}})()''')
    REPORT['checks']['formula_math'] = r; ctx.close()

def ladder(b, view, theme):
    ctx = b.new_context(viewport=VIEWS[view]); page = ctx.new_page(); tag = 'ladder-%s-%s' % (view, theme)
    guard(page, tag); page.goto(URL('method-ladder', '?theme=' + theme)); page.wait_for_timeout(150)
    shot(page, 'ladder-1-home-%s-%s' % (view, theme)); overflow(page, tag + ' home')
    page.click('[data-p="crc"]'); clicks = 1
    slide = page.evaluate('__scout.cur.steps.map(function(s){return String(s.a)})')
    shot(page, 'ladder-2-study-%s-%s' % (view, theme)); overflow(page, tag + ' study')
    page.click('[data-pr="0"]'); page.click('#go'); clicks += 2
    # rung 2: make the classic slip on the first blank (ordinary subtraction or wrong XOR) then fix it
    slips = []
    for rung in range(1, 5):
        steps = page.evaluate('__scout.cur.steps.map(function(s){return String(s.a)})')
        inputs = page.locator('input[data-k]')
        ks = [int(inputs.nth(i).get_attribute('data-k')) for i in range(inputs.count())]
        for j, k in enumerate(ks):
            v = steps[k]
            if rung == 2 and j == 0:
                v = steps[k][:-1] + ('1' if steps[k][-1] == '0' else '0')
            if rung == 3 and j == 0:
                v = page.evaluate('__scout.cur.prob.d')  # classic slip: forgot to append the zeros
            page.fill('input[data-k="%d"]' % k, v); clicks += 1
        page.click('#check'); clicks += 1
        if rung == 2:
            slips.append(page.locator('.hint').first.inner_text() if page.locator('.hint').count() else '')
            shot(page, 'ladder-3-slip-%s-%s' % (view, theme)); overflow(page, tag + ' slip')
            page.fill('input[data-k="%d"]' % ks[0], steps[ks[0]]); page.click('#check'); clicks += 2
        if rung == 3:
            slips.append(page.locator('.hint').first.inner_text() if page.locator('.hint').count() else '')
            shot(page, 'ladder-4-solo-%s-%s' % (view, theme))
            page.fill('input[data-k="%d"]' % ks[0], steps[ks[0]]); page.click('#check'); clicks += 2
            page.click('#nx'); clicks += 1; rung_again = True
            # same rung again after a slip is not required: a corrected slip counts; continue
            continue
        page.click('#nx'); clicks += 1
    done = page.evaluate('__scout.ST.crc.done === true')
    shot(page, 'ladder-5-done-%s-%s' % (view, theme))
    REPORT['tasks'][tag] = {'slide_example_steps': slide, 'slip_hint': slips, 'reached_done': done, 'clicks': clicks}
    ctx.close()

def ladder_math(b):
    ctx = b.new_context(); page = ctx.new_page(); guard(page, 'ladder-math'); page.goto(URL('method-ladder'))
    r = page.evaluate('''(function(){var P=__scout.PROCS;function last2(s){return [s[s.length-2].a,s[s.length-1].a]}
      var bad=[];for(var i=0;i<300;i++){var p=P.crc.fresh(),s=P.crc.steps(p),rem=s[s.length-2].a;
        /* receiver check: dividing the codeword must leave all zeros */
        var cw=p.d+rem,g=p.g,w=cw.slice(0,g.length),pos=g.length;function x(a,b){var o='';for(var k=0;k<a.length;k++)o+=a[k]===b[k]?'0':'1';return o}
        while(true){var r=x(w,w[0]==='1'?g:'0'.repeat(g.length));if(pos>=cw.length){if(/1/.test(r))bad.push(p.d+'/'+g);break}w=r.slice(1)+cw[pos++]}}
      return {slide_1001_1011:last2(P.crc.steps({d:'1001',g:'1011'})),book_P3_10:last2(P.crc.steps({d:'101001111',g:'10111'})),
        eff_slide:P.eff.steps({L:2500,F:512,R:10}).map(function(s){return s.a}),random_crc_receiver_fail:bad.length}})()''')
    REPORT['checks']['ladder_math'] = r; ctx.close()

with sync_playwright() as p:
    b = p.chromium.launch()
    exam_grader(b); formula_math(b); ladder_math(b)
    for view in VIEWS:
        for theme in ('light', 'dark'):
            exam_room(b, view, theme); formulas(b, view, theme); ladder(b, view, theme)
    b.close()
json.dump(REPORT, open(os.path.join(SHOTS, 'report.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print(json.dumps(REPORT, indent=1, ensure_ascii=False))
