"""Teaching-figure guard (design/visuals/VISUAL-LANGUAGE.md). Must print  ERRORS [].
usage: python -P tests/test_figures.py [course.html] [--strict] [--write-baseline]
Opens every teaching slide that carries a model (a slide with an AFTER hook, not a quick check, not a Practice/Activity
slide) at 1180 x 820, with no clicks, and measures the figure in its first state:
  controls  kinds of input in the figure: every visible button, input, select or role=slider counts once, except that the
            panels of one small-multiples row (.sm > button) count as one kind and "Play it" (.replay) as one. Limit 2.
  complete  a step player must open on its last step (complete first); a figure must not open on a "Step 1 of N" counter.
  height    pixels of the figure area at 1180 px. Limit 700 (warning above 560).
  kit       slides drawn with the figure kit (.fk) are held to the limits strictly; so are slides not in the baseline.
Older figures that break a limit are listed in tests/figures_baseline.json (legacy debt, reported as warnings). A slide
that is not in the baseline, or a .fk figure, fails. --write-baseline rewrites the baseline from the current build
(only after a deliberate review); --strict fails on every breach, baseline or not."""
import os, sys, re, json
sys.stdout.reconfigure(encoding="utf-8")
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
args = sys.argv[1:]
PATH = next((a for a in args if a.lower().endswith('.html')), os.path.join(R, '_build', 'ics343', 'index.html'))
URL = 'file:///' + os.path.abspath(PATH).replace('\\', '/')
STRICT = '--strict' in args; WRITE = '--write-baseline' in args
BASE = os.path.join(R, 'tests', 'figures_baseline.json')
MAX_CONTROLS, MAX_H, WARN_H = 2, 700, 560
QUESTION_T = re.compile(r'^(Practice|Activity|Class question|Warm-up|D\d|Check|Review)\b')
LIST = """(()=>{var u=window.__u1;return u.S.map(function(s,i){return {i:i,ch:s.ch,id:s.id,t:s.t||'',h:s.h||'',after:!!s.after,q:!!s.q,qset:!!s.qset}})})()"""
MEASURE = """(()=>{var p=document.querySelector('#slide .panel');if(!p)return null;
 var vis=function(e){return e.offsetParent!==null||e.getClientRects().length>0};
 var els=[].filter.call(p.querySelectorAll('button,input,select,[role=slider]'),vis),kinds=0,sm=false,play=false;
 els.forEach(function(e){if(e.matches('.sm > button')){if(!sm){sm=true;kinds++}}else if(e.matches('.replay')){if(!play){play=true;kinds++}}else kinds++});
 var n=p.querySelector('[data-n]'),txt=n?n.textContent:'',m=/Step\\s+(\\d+)\\s+of\\s+(\\d+)/.exec(txt);
 return {controls:kinds,h:Math.round(p.getBoundingClientRect().height),fk:!!p.querySelector('.fk'),step:m?[+m[1],+m[2]]:null}})()"""
errs, warns, rows = [], [], []
base = json.load(open(BASE, encoding='utf-8')) if os.path.exists(BASE) else {}
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1180, 'height': 820})
    pg.route(re.compile(r'^https?://'), lambda r: r.abort())
    pg.on('pageerror', lambda e: errs.append(f'page error: {e}'))
    pg.goto(URL); pg.wait_for_timeout(300); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_timeout(400)
    for s in pg.evaluate(LIST):
        if not s['after'] or s['q'] or s['qset'] or QUESTION_T.match(s['t']): continue
        pg.evaluate(f"window.__u1.go({s['i']})"); pg.wait_for_timeout(120)
        m = pg.evaluate(MEASURE)
        if not m: continue
        key = f"{s['ch']}:{s['id']}"; bad = []
        if m['controls'] > MAX_CONTROLS: bad.append(f"{m['controls']} kinds of control (limit {MAX_CONTROLS})")
        if m['step'] and m['step'][0] != m['step'][1]: bad.append(f"opens on step {m['step'][0]} of {m['step'][1]}, not the complete figure")
        if m['h'] > MAX_H: bad.append(f"{m['h']} px tall at 1180 (limit {MAX_H})")
        elif m['h'] > WARN_H and m['fk']: warns.append(f"{key}: {m['h']} px tall (aim under {WARN_H})")
        rows.append({'key': key, 'h': s['h'], **m, 'bad': bad})
        if not bad: continue
        msg = f"{key} \"{s['h']}\": " + '; '.join(bad)
        if STRICT or m['fk'] or key not in base: errs.append(msg)
        else: warns.append('legacy ' + msg)
    b.close()
if WRITE:
    json.dump({r['key']: '; '.join(r['bad']) for r in rows if r['bad'] and not r['fk']}, open(BASE, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
    print('baseline written:', sum(1 for r in rows if r['bad'] and not r['fk']), 'legacy figures')
fk = [r for r in rows if r['fk']]
print(f"teaching figures: {len(rows)}; on the figure kit: {len(fk)}; legacy breaches: {sum(1 for w in warns if w.startswith('legacy'))}")
for w in warns: print('warning:', w)
gone = [k for k in base if not any(r['key'] == k and r['bad'] for r in rows)]
if gone: print('fixed since the baseline (remove from tests/figures_baseline.json):', ', '.join(gone))
for e in errs: print('error:', e)
print('ERRORS', errs)
