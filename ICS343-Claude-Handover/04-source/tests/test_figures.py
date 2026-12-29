"""Teaching-figure guard (design/visuals/VISUAL-LANGUAGE.md). Must print  ERRORS [].
usage: python -P tests/test_figures.py [course.html] [--strict] [--write-baseline]
Opens every teaching slide that carries a model (a slide with an AFTER hook, not a quick check, not a Practice/Activity
slide) at 1180 x 820, with no clicks, and measures the figure in its first state:
  controls  kinds of input in the figure: every visible button, input, select or role=slider counts once, except that the
            panels of one small-multiples row (.sm > button) count as one kind and "Play it" (.replay) as one, and a web-live guess row (.wl-gc > button plus .wl-justrun: one choice, made once) as one, and a web-live file tab list (.wl-ftab) as one. Limit 2.
  complete  a step player must open on its last step (complete first); a figure must not open on a "Step 1 of N" counter.
  height    pixels of the figure area at 1180 px. Limit 700 (warning above 560).
  presets   no button or label that loads the professor's example ("Slide example", "Preset", "Load ...", a "Try" row):
            the figure must already open on it.
  opening   the first state is the professor's example, not an empty or instruction-first state ("No bit changed",
            "Nobody is sending", "Tap ... to start", "Pick a ...").
  joins     no sloppy joins in visible labels: a middle dot used as a separator between words ("Received · tap bits"),
            or a pipe between phrases. (A dot between math terms, like
            "row 2 · row 3" or "channel · c1", is multiplication and is allowed.)
  kit       slides drawn with the figure kit (.fk) are held to the limits strictly; so are slides not in the baseline.
Older figures that break a limit are listed in tests/figures_baseline.json with the codes of the rules they break
(controls, step, height, presets, opening, joins); those breaches are legacy debt, reported as warnings. Any other breach
fails, and a .fk figure always fails. --write-baseline rewrites the baseline from the current build
(only after a deliberate review); --strict fails on every breach, baseline or not."""
import os, sys, re, json
sys.stdout.reconfigure(encoding="utf-8")
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
args = sys.argv[1:]
PATH = next((a for a in args if a.lower().endswith('.html')), None) or next((os.path.join(R, '_build', a, 'index.html') for a in args if os.path.isdir(os.path.join(R, '_build', a))), os.path.join(R, '_build', 'ics343', 'index.html'))
URL = 'file:///' + os.path.abspath(PATH).replace('\\', '/')
STRICT = '--strict' in args; WRITE = '--write-baseline' in args
BASE = os.path.join(R, 'tests', 'figures_baseline.json')
MAX_CONTROLS, MAX_H, WARN_H = 2, 700, 560
QUESTION_T = re.compile(r'^(Practice|Activity|Class question|Warm-up|D\d|Check|Review)\b')
LIST = """(()=>{var u=window.__u1;return u.S.map(function(s,i){return {i:i,ch:s.ch,id:s.id,t:s.t||'',h:s.h||'',after:!!s.after,q:!!s.q,qset:!!s.qset}})})()"""
MEASURE = """(()=>{var p=document.querySelector('#slide .panel');if(!p)return null;
 var vis=function(e){return e.offsetParent!==null||e.getClientRects().length>0};
 var els=[].filter.call(p.querySelectorAll('button,input,select,[role=slider]'),vis),kinds=0,sm=false,play=false,gc=false,ft=false;
 els.forEach(function(e){if(e.matches('.wl-ftab,[role=tab]')){if(!ft){ft=true;kinds++}}else if(e.matches('.wl-gc > button,.wl-justrun')){if(!gc){gc=true;kinds++}}else if(e.matches('.sm > button')){if(!sm){sm=true;kinds++}}else if(e.matches('.replay')){if(!play){play=true;kinds++}}else kinds++});
 var n=p.querySelector('[data-n]'),txt=n?n.textContent:'',m=/Step\\s+(\\d+)\\s+of\\s+(\\d+)/.exec(txt);
 var PRE=/^(slide examples?|the slide'?s? examples?|examples?|presets?|load( |$)|load the|try( |:|$)|use the slide)/i,LBL=/^(slide examples?|examples?|presets?|try:?)$/i,presets=[];
 [].forEach.call(p.querySelectorAll('button,.chip'),function(e){if(!vis(e))return;var t=(e.textContent||'').trim();if(PRE.test(t))presets.push(t.slice(0,40))});
 [].forEach.call(p.querySelectorAll('.lbl,label'),function(e){if(!vis(e))return;var t=(e.textContent||'').trim();if(LBL.test(t))presets.push(t.slice(0,40))});
 var labels=[].filter.call(p.querySelectorAll('button,.lbl,label,th,figcaption,text,.hd,.vd,span.lbl,p.lbl'),vis).map(function(e){return (e.textContent||'').replace(/\\s+/g,' ').trim()});
 var joins=[];labels.forEach(function(t){var a=/([A-Za-z]{3,})\\s+·\\s+([A-Za-z]{3,})/.exec(t);if(a)joins.push(t.slice(0,50));else if(/[a-z]{3,} \\| [a-z]{3,}/i.test(t))joins.push(t.slice(0,50))});
 var first=[].filter.call(p.querySelectorAll('p,.note,.wl'),vis).map(function(e){return e.textContent.trim()}).filter(Boolean);
 var EMPTY=/^(no bit changed|nobody is sending|nothing (is )?(sent|sending|selected)|tap .{0,40} to (start|begin)|press .{0,30} to (start|begin)|pick an? |choose an? |select an? )/i;
 var opening=first.filter(function(t){return EMPTY.test(t)}).map(function(t){return t.slice(0,60)});
 return {controls:kinds,h:Math.round(p.getBoundingClientRect().height),fk:!!p.querySelector('.fk'),step:m?[+m[1],+m[2]]:null,presets:presets,joins:joins,opening:opening}})()"""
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
        if m['controls'] > MAX_CONTROLS: bad.append(('controls', f"{m['controls']} kinds of control (limit {MAX_CONTROLS})"))
        if m['step'] and m['step'][0] != m['step'][1]: bad.append(('step', f"opens on step {m['step'][0]} of {m['step'][1]}, not the complete figure"))
        if m['h'] > MAX_H: bad.append(('height', f"{m['h']} px tall at 1180 (limit {MAX_H})"))
        elif m['h'] > WARN_H and m['fk']: warns.append(f"{key}: {m['h']} px tall (aim under {WARN_H})")
        if m['presets']: bad.append(('presets', 'buttons or labels to reach the example: ' + ', '.join(sorted(set(m['presets'])))))
        if m['opening']: bad.append(('opening', 'opens empty or on instructions: ' + ' / '.join(m['opening'][:2])))
        if m['joins']: bad.append(('joins', 'sloppy joins in labels: ' + ' / '.join(sorted(set(m['joins']))[:3])))
        rows.append({'key': key, 'h': s['h'], **m, 'bad': bad})
        if not bad: continue
        b0 = base.get(key, [])
        if isinstance(b0, str):   # old baseline format: a sentence; map it to codes
            b0 = [c for c, w in (('controls', 'kinds of control'), ('step', 'opens on step'), ('height', 'px tall')) if w in b0]
        new = [x for x in bad if STRICT or m['fk'] or x[0] not in b0]
        old = [x for x in bad if x not in new]
        if new: errs.append(f"{key} \"{s['h']}\": " + '; '.join(x[1] for x in new))
        if old: warns.append(f"legacy {key} \"{s['h']}\": " + '; '.join(x[1] for x in old))
    b.close()
if WRITE:
    json.dump({r['key']: sorted({c for c, _ in r['bad']}) for r in rows if r['bad'] and not r['fk']}, open(BASE, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
    print('baseline written:', sum(1 for r in rows if r['bad'] and not r['fk']), 'legacy figures')
fk = [r for r in rows if r['fk']]
print(f"teaching figures: {len(rows)}; on the figure kit: {len(fk)}; legacy breaches: {sum(1 for w in warns if w.startswith('legacy'))}")
for w in warns: print('warning:', w)
gone = [k for k in base if not any(r['key'] == k and r['bad'] for r in rows)]
if gone: print('fixed since the baseline (remove from tests/figures_baseline.json):', ', '.join(gone))
for e in errs: print('error:', e)
print('ERRORS', errs)
