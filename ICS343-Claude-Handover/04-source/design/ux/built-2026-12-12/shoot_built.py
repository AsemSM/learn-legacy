# Screenshots of the built course after the redesign: course page, practice (one chapter, all chapters), a section, a question,
# a chapter switch. Desktop 1280x860 and phone 390x844, dark (light with --light). Seeds some saved answers first.
import sys, pathlib
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).parent
URL = (HERE.parents[2] / '_build' / 'ics343' / 'index.html').as_uri()
SCHEMES = ['dark', 'light'] if '--light' in sys.argv else ['dark']
SEED = """(function(){var Q=QBK.items,R={},t=Date.now()-86400000;Q.filter(function(q){return q.ch==='ch3'}).slice(0,30).forEach(function(q,j){if(j%3==0)R[q.id]={r:'ok',t:t+j};else if(j%5==1)R[q.id]={r:'no',t:t+j};else if(j%7==2)R[q.id]={r:'half',t:t+j,m:1}});
 __u1.DB.setJ(__u1.course.key+':qb',R)})()"""
errs = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for scheme in SCHEMES:
        for tag, w, h in [('desk', 1280, 860), ('phone', 390, 844)]:
            ctx = b.new_context(viewport={'width': w, 'height': h}, color_scheme=scheme, is_mobile=w < 600, has_touch=w < 600)
            pg = ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.goto(URL + '#ch3'); pg.wait_for_timeout(1200); pg.evaluate(SEED)
            pg.goto(URL + '#ch4'); pg.reload(); pg.wait_for_timeout(1200)
            pg.evaluate("(function(){var c=__u1.CH.filter(function(x){return x.id=='ch4'})[0];__u1.go(c.first+8)})()"); pg.wait_for_timeout(300)
            pg.evaluate("document.querySelectorAll('.toast').forEach(function(t){t.remove()})")
            def snap(n, full=True):
                pg.wait_for_timeout(450); pg.screenshot(path=str(HERE / f'{n}-{tag}-{scheme}.png'), full_page=full)
            snap('01-lesson', False)
            pg.click('#crumbBtn' if w >= 900 else '#openContents'); pg.wait_for_timeout(300)
            if w < 900: pg.click('#sheetBody .u1-back'); pg.wait_for_timeout(300)
            snap('02-course')
            pg.click('#course .u1-chc >> nth=0 >> .u1-chm'); pg.wait_for_timeout(500)
            snap('03-chapter-switch', False)
            pg.evaluate("location.hash='#practice-ch3'"); pg.wait_for_timeout(600); snap('04-practice-one-chapter')
            pg.click('.qp-scope-b'); pg.wait_for_timeout(200); snap('05-practice-picker', False)
            pg.click('.qp-chs [data-chs="all"]'); pg.wait_for_timeout(300); snap('06-practice-all-chapters')
            si = pg.evaluate("(function(){var c={};QBK.items.forEach(function(q){if(q.ch==='ch3')c[q.sec]=(c[q.sec]||0)+1});var b=null;Object.keys(c).forEach(function(k){if(b===null||c[k]>c[b])b=k});return +b})()")
            pg.evaluate(f"QBK.section({si})"); pg.wait_for_timeout(400); snap('07-section')
            pg.click('.qp-next [data-start]'); pg.wait_for_timeout(400); snap('08-question', False)
            ctx.close()
    b.close()
print('page errors:', errs)
