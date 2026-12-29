# UX walkthrough of the built course: many states, desktop 1280x860 and phone 390x844, dark and light.
# usage: python walk.py <out-dir> [dark|light|both]
import sys, pathlib, re
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).parent
URL = (HERE.parents[2] / '_build' / 'ics343' / 'index.html').as_uri()
OUT = pathlib.Path(sys.argv[1]); OUT.mkdir(parents=True, exist_ok=True)
SCH = {'dark': ['dark'], 'light': ['light'], 'both': ['dark', 'light']}[sys.argv[2] if len(sys.argv) > 2 else 'both']
SEED = """(function(){var Q=QBK.items,R={},t=Date.now()-86400000;Q.filter(function(q){return q.ch==='ch3'}).slice(0,30).forEach(function(q,j){if(j%3==0)R[q.id]={r:'ok',t:t+j};else if(j%5==1)R[q.id]={r:'no',t:t+j};else if(j%7==2)R[q.id]={r:'half',t:t+j,m:1}});__u1.DB.setJ(__u1.course.key+':qb',R)})()"""
errs = []; notes = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for th in SCH:
        for tag, W, H in (('desk', 1280, 860), ('phone', 390, 844)):
            ctx = b.new_context(viewport={'width': W, 'height': H}, color_scheme=th, is_mobile=W < 900, has_touch=W < 900)
            pg = ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)[:200])); pg.route(re.compile(r'^https?://fonts'), lambda r: r.continue_())
            pg.goto(URL); pg.wait_for_timeout(300); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_timeout(900); pg.evaluate(SEED)
            def snap(n, full=False):
                pg.wait_for_timeout(400); pg.evaluate("document.querySelectorAll('.toast').forEach(function(t){t.remove()})")
                pg.screenshot(path=str(OUT / f'{n}-{tag}-{th}.png'), full_page=full)
                sw = pg.evaluate('document.documentElement.scrollWidth')
                if sw > W: notes.append(('overflow', n, tag, th, sw))
                if W < 900:
                    sm = pg.evaluate("""[...document.querySelectorAll('button,a,input,select,summary,[role=button]')].filter(e=>e.offsetParent&&!e.disabled&&getComputedStyle(e).visibility!=='hidden').map(e=>{var r=e.getBoundingClientRect();return [(e.id||e.className||e.tagName).toString().slice(0,40),Math.round(r.width),Math.round(r.height)]}).filter(x=>(x[1]<43.5||x[2]<43.5)&&x[1]>0)""")
                    if sm: notes.append(('small', n, tag, th, sm[:8]))
            def go(expr): pg.evaluate('(function(){var u=__u1;' + expr + '})()'); pg.wait_for_timeout(500)
            snap('01-start')
            go('u.go(u.CH[0].first+3)'); snap('02-ch3-slide4', True)
            go('for(var k=u.CH[0].first;k<=u.CH[0].last;k++)if(u.S[k].q){u.go(k);break}'); snap('03-ch3-check', True)
            go('u.go(u.CH[0].first+40)'); snap('04-ch3-slide41', True)
            go('u.go(u.CH[1].first+12)'); snap('05-ch4-slide13', True)
            go('u.go(u.CH[2].first+20)'); snap('06-ch6-slide21', True)
            go('u.go(u.CH[1].last)'); snap('07-ch4-finish', True)
            go('u.route("#home")'); snap('08-course', True)
            go('u.route("#practice-ch3")'); snap('09-practice-ch3', True)
            go('u.route("#practice")'); snap('10-practice-all', True)
            go('QBK.section(QBK.items.filter(function(q){return q.ch==="ch3"})[0].sec)'); snap('11-section', True)
            go('u.route("#q-"+QBK.items.filter(function(q){return q.ch==="ch4"})[2].id)'); snap('12-question', True)
            go('u.route("#mixed")'); snap('13-mixed')
            # tutor panel
            go('u.go(u.CH[1].first+5)')
            try:
                pg.click('#tutorBtn'); pg.wait_for_timeout(500); snap('14-tutor')
                pg.click('#tClose'); pg.wait_for_timeout(200)
            except Exception as e: notes.append(('tutor', str(e)[:120]))
            # search
            if W >= 900:
                pg.fill('#find', 'collision'); pg.wait_for_timeout(400); snap('15-search')
                pg.fill('#find', 'qzxv'); pg.wait_for_timeout(300); snap('16-search-empty')
                pg.fill('#find', ''); pg.click('#sideToggle'); pg.wait_for_timeout(300); snap('17-rail-collapsed'); pg.click('#sideToggle')
            else:
                pg.click('#openContents'); pg.wait_for_timeout(300); snap('15-sheet', True)
                pg.fill('#find2', 'collision'); pg.wait_for_timeout(400); snap('16-sheet-search')
                pg.click('#closeContents')
            # practice empty state: a filter with nothing
            go('u.route("#practice-ch6")'); snap('18-practice-ch6-fresh', True)
            ctx.close()
    b.close()
print('errors', errs)
for n in notes: print(n)
