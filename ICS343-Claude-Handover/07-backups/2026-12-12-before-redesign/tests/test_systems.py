"""Systems layer checks (build first: python -P tools/build.py ics343). Must print  ERRORS [].
usage: python -P tests/test_systems.py [before.html]
  - the build packs systems/net-stp before the chapters and U1.kinds has 'ports' from it; qbank.js has no ports code left
  - every ports question (P6-6, P6-7) in Practice renders and grades exactly as in a build from before the move:
    the HTML of the work box and the result box, the saved record, the tutor's answer and key text and the kind label,
    compared step by step (first look, a wrong try, a valid tie tree, the solutions file tree, Show the tree, after a reload)
    at 1180 and 390 px. The reference defaults to 07-backups/2026-12-12-before-systems/index.before.html; without it
    only the structural checks run.
  - the legacy standalone Ch6 deck from build_all.py (if _build/systest/ch6.html exists) renders and grades the same too"""
import os, re, sys, json
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AFTER = os.path.join(R, '_build', 'ics343', 'index.html')
BEFORE = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(R), '07-backups', '2026-12-12-before-systems', 'index.before.html')
LEGACY = os.path.join(R, '_build', 'systest', 'ch6.html')
errs = []
def bad(*a): errs.append(a)
def url(p): return 'file:///' + p.replace('\\', '/')

src = open(AFTER, encoding='utf-8').read()
a, b, c = src.find('U1.system(\'net-stp\''), src.find("U1.chapter('ch3'"), src.find('===================== design/qbank.js')
if not (0 < a < b): bad('net-stp is not packed before the chapters', a, b)
qb = open(os.path.join(R, 'design', 'qbank.js'), encoding='utf-8').read()
if re.search(r'\bports\s*:', qb) or 'Build the tree' in qb or 'q.valid' in qb: bad('design/qbank.js still has ports code')
tu = open(os.path.join(R, 'design', 'tutor2.js'), encoding='utf-8').read()
if "'ports'" in tu: bad('design/tutor2.js still names the ports kind')

STEPS = ['first', 'wrong', 'tie', 'solution', 'show', 'reload']
def capture(p, path, W, qid):
    """Returns {step: snapshot} for one ports question."""
    br = p.chromium.launch(); pg = br.new_page(viewport={'width': W, 'height': 900 if W > 600 else 844}, color_scheme='dark', has_touch=W < 900)
    pg.route(re.compile(r'^https?://'), lambda r: r.abort())
    pg.on('pageerror', lambda e: bad('pageerror', path[-40:], W, str(e)[:200]))
    out = {}
    print('  capture', os.path.basename(path), W, qid, flush=True)
    def open_q():
        pg.goto(url(path) + '#q-' + qid); pg.reload(); pg.wait_for_timeout(400)
        if not pg.query_selector(f'.qbv .qb-item[data-qid="{qid}"] .qb-work'):
            pg.evaluate(f"QBK.openItem('{qid}')"); pg.wait_for_timeout(300)   # the legacy deck has no #q- route
    def snap(tag):
        out[tag] = pg.evaluate("""(id)=>{var it=document.querySelector('.qbv .qb-item[data-qid="'+id+'"]');if(!it)return null;
          var R=JSON.parse(localStorage.getItem(Object.keys(localStorage).filter(k=>k.endsWith(':qb'))[0])||'{}'),r=Object.assign({},R[id]||{});delete r.t;
          var q=(window.__qbItems||[]).filter(x=>x.id===id)[0];
          return {work:it.querySelector('.qb-work').innerHTML,res:it.querySelector('.qb-res').innerHTML,rec:r,
            ans:typeof qbAnswerText==='function'&&q?qbAnswerText(q,r):null,key:typeof qbKey==='function'&&q?qbKey(q):null,
            kindLabel:[...document.querySelectorAll('.qbv *')].some(e=>e.childElementCount===0&&e.textContent.trim()==='Build the tree')}}""", qid)
    def fresh():
        # reload straight after clearing: a hash change on the old page would save its in-memory answers again
        pg.goto(url(path)); pg.wait_for_timeout(200); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_timeout(200); open_q()
    def item(): return pg.locator(f'.qbv .qb-item[data-qid="{qid}"]')
    def block(ids):
        for e in ids: item().locator(f'.qb-plist [data-e="{e}"]').click(timeout=5000)
        item().locator('.qb-check').click(); pg.wait_for_timeout(80)
    fresh(); snap('first')
    q = pg.evaluate(f"(window.__qbItems||[]).filter(x=>x.id==='{qid}')[0]")
    edges = [e['id'] for e in q['graph']['edges']]
    wrong = [e for e in edges if all(e not in v for v in q['valid'])][:1] or edges[:1]
    block(wrong); snap('wrong')
    fresh(); block(q['valid'][-1]); snap('tie')
    fresh(); block(q['valid'][0]); snap('solution')
    open_q(); snap('reload')
    fresh(); item().locator('.qb-show').click(); pg.wait_for_timeout(80); snap('show')
    br.close()
    return out

with sync_playwright() as p:
    pg = p.chromium.launch().new_page(); pg.goto(url(AFTER)); pg.wait_for_timeout(400)
    info = pg.evaluate("({kinds:Object.keys(U1.kinds),sys:U1.kinds.ports&&U1.kinds.ports.system,label:U1.kinds.ports&&U1.kinds.ports.label,err:U1.systems['net-stp']&&U1.systems['net-stp'].error})")
    if info['kinds'] != ['ports'] or info['sys'] != 'net-stp' or info['label'] != 'Build the tree' or info['err']: bad('registry', info)
    for qid in ('P6-6', 'P6-7'):
        for W in (1180, 390):
            now = capture(p, AFTER, W, qid)
            for st in STEPS:
                if not now.get(st): bad('no render', qid, W, st); continue
            if now['solution'] and now['solution']['rec'].get('r') != 'ok': bad('valid tree not graded ok', qid, W, now['solution']['rec'])
            if now['tie'] and now['tie']['rec'].get('r') != 'ok': bad('tie tree not graded ok', qid, W, now['tie']['rec'])
            if now['wrong'] and now['wrong']['rec'].get('r'): bad('wrong tree was graded', qid, W, now['wrong']['rec'])
            if now['show'] and now['show']['rec'].get('r') != 'no': bad('show tree not graded no', qid, W, now['show']['rec'])
            refs = [('before', BEFORE)] if os.path.exists(BEFORE) else []
            if os.path.exists(LEGACY) and W == 1180: refs.append(('legacy ch6 deck (after)', LEGACY))
            for name, path in refs:
                old = capture(p, path, W, qid)
                for st in STEPS:
                    for f in ('work', 'res', 'rec', 'ans', 'key', 'kindLabel'):
                        x, y = (old.get(st) or {}).get(f), (now.get(st) or {}).get(f)
                        if name.startswith('legacy') and f == 'kindLabel': continue
                        if x != y: bad('differs from ' + name, qid, W, st, f, str(x)[:160], str(y)[:160])
            print(qid, W, 'checked', ', '.join(STEPS), 'against', ', '.join(n for n, _ in refs) or 'nothing (no reference build)', flush=True)
print('ERRORS', errs)
