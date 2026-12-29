"""Round 5 screenshots (copy of v4/shoot.py; seeds the first problem set too; view "tabs" shows a set's part tabs): a build in the three looks, with some progress seeded, as contact sheets.
usage: python -P design/redesign-2026-12/v4/shoot.py <build.html> <course id> <tag> [--views home,sec,q,ps,sheet,slide] [--sizes d,m] [--looks grey,glass,work]
Writes shots/<tag>-<size>.jpg (rows = views, columns = looks). Waits on conditions (fonts, idle frames), not fixed times."""
import os, sys, io
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(H, 'shots'); os.makedirs(OUT, exist_ok=True)
a = sys.argv[1:]
def opt(n, d): return a[a.index(n) + 1] if n in a else d
URL = 'file:///' + os.path.abspath(a[0]).replace('\\', '/'); CID = a[1]; TAG = a[2]
VIEWS = opt('--views', 'home,sec,q,ps,sheet,slide').split(','); SIZES = opt('--sizes', 'd,m').split(',')
LOOKS = {'grey': ('classic', 'light'), 'greyd': ('classic', 'dark'), 'glass': ('aglass', 'dark'), 'work': ('work', 'dark')}
LK = opt('--looks', 'grey,glass,work').split(',')
SEED = """([cid,pal,theme])=>{var R={},QB=window.__qbItems,st=['ok','ok','no','ok','half','ok'];QB.forEach(function(q,k){if(k%3!==2&&k%40<22)R[q.id]={r:st[k%6],t:1}});QB.slice(0,3).forEach(function(q){(R[q.id]=R[q.id]||{r:'ok',t:1}).m=1});
 localStorage.setItem('u1:'+cid+':qb',JSON.stringify(R));localStorage.setItem('u1:'+cid+':pal',pal);
 var p=JSON.parse(localStorage.getItem('u1:prefs')||'{}');p.theme=theme;localStorage.setItem('u1:prefs',JSON.stringify(p))}"""
BKSEED = """(cid)=>{document.querySelector('[data-obk]').click();var ids=[].map.call(document.querySelectorAll('.qp-bk [data-ostep]'),function(b){return b.getAttribute('data-ostep')});
 var k='u1:'+cid+':qb',R=JSON.parse(localStorage.getItem(k)||'{}');ids.slice(0,3).forEach(function(id,j){R[id]={r:['ok','no','ok'][j],t:1}});localStorage.setItem(k,JSON.stringify(R));location.hash='#home'}"""
SETTLE = "()=>document.fonts.ready.then(()=>new Promise(r=>{var n=0;(function f(){n++<20?requestAnimationFrame(f):r()})()}))"
def settle(pg): pg.evaluate(SETTLE)
def view(pg, v):
    if v == 'home': pg.evaluate("location.hash='#home'"); pg.wait_for_selector('#course:not([hidden])')
    else: pg.evaluate("var c=document.getElementById('course');if(c)c.hidden=true;document.body.classList.remove('u1-cp-open')")
    if v == 'sec': pg.evaluate("location.hash='#practice-'+__u1.CH[1].id"); pg.wait_for_selector('.qp-sc')
    if v == 'all': pg.evaluate("location.hash='#practice'"); pg.wait_for_selector('.qp-home')
    if v == 'secopen':
        pg.evaluate("location.hash='#practice-'+__u1.CH[1].id"); pg.wait_for_selector('.qp-sc'); pg.evaluate("document.querySelector('.qp-sp:not([hidden])')||document.querySelector('[data-tsec]').click()")
    if v in ('q', 'qans'):
        pg.evaluate("location.hash='#practice-'+__u1.CH[1].id"); pg.wait_for_selector('.qp-sc'); pg.evaluate("document.querySelector('.qp-sp:not([hidden])')||document.querySelector('.qp-sc[data-tsec]').click()"); settle(pg)
        pg.evaluate("document.querySelector('.qp-sp:not([hidden]) [data-open]').click()"); pg.wait_for_selector('.qp-qcard')
    if v in ('ps', 'sheet'):
        pg.evaluate("location.hash='#practice'"); pg.wait_for_selector('.qp-home'); pg.evaluate("var e=document.querySelector('.qp-bks');e&&e.scrollIntoView()")
        if v == 'sheet': pg.evaluate("document.querySelector('[data-obk]').click()"); pg.wait_for_selector('.qp-bk'); pg.evaluate("scrollTo(0,0)")
    if v == 'tabs':
        pg.evaluate("location.hash='#practice'"); pg.wait_for_selector('.qp-home'); pg.evaluate("document.querySelector('[data-obk]').click()"); pg.wait_for_selector('.qp-bk'); settle(pg)
        pg.evaluate("var a=document.querySelector('.qp-bk .qp-strip');if(a&&innerWidth<600){scrollTo(0,a.getBoundingClientRect().top+scrollY-140)}else scrollTo(0,0)")
    if v == 'slide': pg.evaluate("__u1.go(%s)" % opt('--slide', '44'))
    if v in ('check', 'tutor'):
        pg.evaluate("__u1.go(__u1.S.findIndex(function(s){return s.q}))"); settle(pg)
        if v == 'tutor': pg.evaluate("document.getElementById('tutorBtn').click()")
    if v == 'finish': pg.evaluate("__u1.go(__u1.S.findIndex(function(s){return s.finish}))")
    if v == 'note': pg.evaluate("[].find.call(document.querySelectorAll('#modeSw button'),function(b){return /Notebook/.test(b.textContent)}).click()")
    if v == 'peek':
        pg.evaluate("__u1.go(%s)" % opt('--slide', '44')); settle(pg); pg.hover('#slide .body dfn, #slide .body [data-peek], #slide .body .rd-t, #slide .body .rd-term', timeout=3000); pg.wait_for_timeout(400)
    if v == 'list': pg.evaluate("location.hash='#practice-'+__u1.CH[1].id"); pg.wait_for_selector('.qp-sc'); pg.evaluate("document.querySelector('[data-osec]').click()")
    settle(pg)
def one(job):
    size, look = job; W, Ht = (1440, 860) if size == 'd' else (390, 844); pal, theme = LOOKS[look]; out = []
    with sync_playwright() as pw:
        b = pw.chromium.launch(); ctx = b.new_context(viewport={'width': W, 'height': Ht}, color_scheme=theme, reduced_motion='reduce', has_touch=size == 'm')
        pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
        pg.goto(URL); pg.wait_for_function('!!window.__u1&&!!window.__qbItems'); pg.evaluate(SEED, [CID, pal, theme]); pg.reload(); pg.wait_for_function('!!window.__u1&&!!window.__qbItems'); settle(pg)
        if pg.evaluate("location.hash='#practice';!!document.querySelector('[data-obk]')||new Promise(r=>setTimeout(()=>r(!!document.querySelector('[data-obk]')),400))"):
            pg.evaluate(BKSEED, CID); pg.reload(); pg.wait_for_function('!!window.__u1&&!!window.__qbItems'); settle(pg)
        for v in VIEWS:
            try: view(pg, v); out.append(pg.screenshot())
            except Exception as e: errs.append(v + ': ' + str(e)[:200]); out.append(None)
        b.close()
    if errs: print(size, look, errs)
    return out
def main():
    jobs = [(s, l) for s in SIZES for l in LK]
    with ThreadPoolExecutor(3) as ex: res = list(ex.map(one, jobs))
    for s in SIZES:
        cols = [r for j, r in zip(jobs, res) if j[0] == s]; w = int(opt('--w', '760' if s == 'd' else '330')); ims = [[(Image.open(io.BytesIO(x)).convert('RGB') if x else None) for x in c] for c in cols]
        h = int(w * (860 / 1440 if s == 'd' else 844 / 390))
        if s == 'd': sh = Image.new('RGB', (w * len(cols) + 8 * (len(cols) - 1), (h + 8) * len(VIEWS)), '#d33'); pos = lambda ci, vi: (ci * (w + 8), vi * (h + 8))
        else: sh = Image.new('RGB', ((w + 8) * len(VIEWS), (h + 8) * len(cols)), '#d33'); pos = lambda ci, vi: (vi * (w + 8), ci * (h + 8))
        for ci, c in enumerate(ims):
            for vi, im in enumerate(c):
                if im: sh.paste(im.resize((w, h), Image.LANCZOS), pos(ci, vi))
        p = os.path.join(OUT, f'{TAG}-{s}.jpg'); sh.save(p, quality=86); print(p, sh.size)
if __name__ == '__main__': main()
