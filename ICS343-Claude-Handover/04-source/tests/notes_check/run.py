"""Notes check QA: the exact prompt the page sends for the tutor check of each hand-made note, prompt checks, and grading.
usage (from 04-source, after  python -P tools/build.py ics343):
  python -P tests/notes_check/run.py prompts [--tag after] [--page PATH]
      For every case in cases.json: builds the note on its slide in the built course (design/notes.js, window.__notes.qa)
      and saves the check prompt the model would receive to prompts/<tag>/<id>.txt (default tag: after).
  python -P tests/notes_check/run.py check [--page PATH]
      Prompt checks that must hold for every build (prints ERRORS [] when green): his note goes in unchanged between <<< and >>>,
      the slide text is there, the rules (no rewriting, informal wording is fine, quote only the wrong words, calc tool,
      formula lines) are present, no em dash, and the guard unit cases pass.
  python -P tests/notes_check/run.py grade REPLIES.json [--page PATH] [--md OUT.md]
      Feeds each reply (the model's JSON, written by a proxy or a real run) through the page's real guard and grades it against
      the planted errors: recall (planted errors caught with a flag on the wrong words), flag precision (surviving flags that
      sit on a planted error), false alarms (a right or informal note marked "Fix one thing"). Also reports the raw reply
      (before the guard) so the guard's own effect shows. REPLIES.json: {"<case id>": {"verdict": "...", "flags": [...]}}.
This is a proxy: the real check runs on the artifact model inside Claude, which a local test cannot call. RESULTS.md says how
the replies were produced.
"""
import os, re, sys, json
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.dirname(os.path.dirname(HERE))
CASES = json.load(open(os.path.join(HERE, 'cases.json'), encoding='utf-8'))['cases']
args = sys.argv[1:]
def opt(name, default):
    if name in args:
        v = args[args.index(name) + 1]; del args[args.index(name):args.index(name) + 2]; return v
    return default
PAGE = opt('--page', os.path.join(SRC, '_build', 'ics343', 'index.html'))
TAG = opt('--tag', 'after')
MD = opt('--md', None)
mode = args[0] if args else 'check'
URL = 'file:///' + os.path.abspath(PAGE).replace('\\', '/')

def open_page(p):
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1180, 'height': 820})
    pg.route(re.compile(r'^https?://'), lambda r: r.abort())
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
    pg.goto(URL); pg.wait_for_timeout(300); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_timeout(600)
    return b, pg, errs

NOTE_JS = """(c)=>{var S=window.__u1.S,k=-1;S.forEach(function(s,j){if(k<0&&s.ch===c.ch&&s.id===c.sl)k=j});if(k<0)return null;
  var Q=window.__notes.qa,n={id:'t-'+c.id,at:Q.atFor(k),kind:c.kind,text:c.text||'',cue:c.cue||'',f:c.f?{expr:c.f.expr||'',syms:c.f.syms||'',when:c.f.when||'',ex:c.f.ex||'',nw:c.f.nw||''}:null};
  return {prompt:Q.checkPrompt(n),words:window.__notes.words(n)}}"""

def build(pg, c): return pg.evaluate(NOTE_JS, c)

def prompts():
    out = os.path.join(HERE, 'prompts', TAG); os.makedirs(out, exist_ok=True)
    with sync_playwright() as p:
        b, pg, errs = open_page(p)
        n = 0
        for c in CASES:
            r = build(pg, c)
            if not r: print('NO SLIDE', c['id'], c['sl']); continue
            open(os.path.join(out, c['id'] + '.txt'), 'w', encoding='utf-8').write(r['prompt']); n += 1
        print('saved', n, 'prompts to', out, 'page errors', errs); b.close()

def check():
    bad = []
    with sync_playwright() as p:
        b, pg, errs = open_page(p)
        for c in CASES:
            r = build(pg, c)
            if not r: bad.append((c['id'], 'no slide', c['sl'])); continue
            t, w = r['prompt'], r['words']
            m = re.search(r'<<<\n([\s\S]*?)\n>>>', t)
            if not m: bad.append((c['id'], 'note block missing')); continue
            body = m.group(1)
            for piece in [c.get('text', '')] + list((c.get('f') or {}).values()):
                if piece and piece not in body: bad.append((c['id'], 'his words changed in the prompt', piece[:40]))
            if 'SLIDE "' not in t or 'KEY LINE' not in t: bad.append((c['id'], 'slide text missing'))
            for rule in ('never rewrite it', 'Informal wording', 'only the wrong words', 'calc tool', '"verdict"'):
                if rule not in t: bad.append((c['id'], 'rule missing', rule))
            if c['kind'] == 'formula' and 'use it when' not in t: bad.append((c['id'], 'formula rule missing'))
            if c.get('cue') and 'HIS QUESTION FOR LATER: ' + c['cue'] not in t: bad.append((c['id'], 'cue missing'))
            if re.search('[—–]', t): bad.append((c['id'], 'em or en dash in the prompt'))
        # guard unit cases: tolerant quote matching maps back to his exact words; style-only flags are dropped
        g = pg.evaluate("""(()=>{var G=window.__notes.guard,n={kind:'idea',text:'The receiver keeps the ESC and drops the byte after it.'};return [
          G({verdict:'fix',flags:[{quote:'keeps the  ESC and drops the byte after it',why:'x'}]},n),
          G({verdict:'fix',flags:[{quote:'Keeps the ESC',why:'x'}]},n),
          G({verdict:'fix',flags:[{quote:'The receiver',why:'Informal wording; say it more formally.'}]},n),
          G({verdict:'fix',flags:[{quote:'not in his note at all',why:'x'}]},n),
          G({verdict:'right',flags:[{quote:'ESC',why:'x'}]},n)]})()""")
        if g[0]['v'] != 'fix' or g[0]['flags'][0]['quote'] != 'keeps the ESC and drops the byte after it': bad.append(('guard: spacing', g[0]))
        if g[1]['v'] != 'fix' or g[1]['flags'][0]['quote'] != 'keeps the ESC': bad.append(('guard: case', g[1]))
        if g[2]['v'] != 'right' or g[2]['flags']: bad.append(('guard: style-only flag', g[2]))
        if g[3]['v'] != 'unclear': bad.append(('guard: invented quote', g[3]))
        if g[4]['flags']: bad.append(('guard: right keeps no flags', g[4]))
        bad += [('pageerror', e) for e in errs]; b.close()
    print('ERRORS', bad)
    return not bad

def overlap(text, quote, spans):
    """character overlap between the flagged quote and any planted span, both located in his words"""
    a = text.find(quote)
    if a < 0: return False
    qa, qb = a, a + len(quote)
    for s in spans:
        j = text.find(s)
        while j >= 0:
            if j < qb and qa < j + len(s): return True
            j = text.find(s, j + 1)
    return False

def grade(path):
    R = json.load(open(path, encoding='utf-8'))
    rows = []
    with sync_playwright() as p:
        b, pg, errs = open_page(p)
        for c in CASES:
            rep = R.get(c['id'])
            if rep is None: continue
            r = build(pg, c); w = r['words']
            note = {'kind': c['kind'], 'text': c.get('text', ''), 'f': c.get('f')}
            g = pg.evaluate("([d,c])=>{var n={kind:c.kind,text:c.text||'',f:c.f?{expr:c.f.expr||'',syms:c.f.syms||'',when:c.f.when||'',ex:c.f.ex||'',nw:c.f.nw||''}:null};return window.__notes.guard(d,n)}", [rep, note])
            raw_v = str(rep.get('verdict', '')).lower()
            raw_fl = [f for f in rep.get('flags', []) if isinstance(f, dict) and isinstance(f.get('quote'), str)]
            rows.append((c, w, raw_v, raw_fl, g))
        b.close()
    def score(which):
        err = [x for x in rows if x[0]['expect'] == 'fix']; okc = [x for x in rows if x[0]['expect'] != 'fix']
        hit = 0; fl_all = 0; fl_good = 0; fa = 0; soft = 0; per = {}
        for c, w, rv, rf, g in rows:
            v, fl = (rv, [f for f in rf if f['quote'] in w]) if which == 'raw' else (g['v'], g['flags'])
            if which == 'raw' and v == 'right': fl = []
            good = [f for f in fl if c['expect'] == 'fix' and overlap(w, f['quote'], c.get('plant', []))]
            fl_all += len(fl); fl_good += len(good)
            if c['expect'] == 'fix':
                caught = v == 'fix' and bool(good); hit += caught
                per[c['id']] = 'caught' if caught else ('wrong words' if v == 'fix' else 'missed (' + v + ')')
            else:
                if v == 'fix': fa += 1; per[c['id']] = 'FALSE ALARM'
                elif v == 'unclear': soft += 1; per[c['id']] = 'unclear'
                elif c['expect'] == 'outside' and v != 'outside': per[c['id']] = v + ' (expected outside)'
                else: per[c['id']] = 'ok (' + v + ')'
        return {'recall': (hit, len(err)), 'precision': (fl_good, fl_all), 'false_alarms': (fa, len(okc)), 'unclear_on_right': soft, 'per': per}
    raw, aft = score('raw'), score('guard')
    pct = lambda a: f"{a[0]}/{a[1]} ({100 * a[0] / max(1, a[1]):.0f}%)"
    L = ['| case | type | expect | raw verdict | after guard | result | flags shown |', '|---|---|---|---|---|---|---|']
    for c, w, rv, rf, g in rows:
        L.append(f"| {c['id']} | {c['type']} | {c['expect']} | {rv} | {g['v']} | {aft['per'][c['id']]} | {'; '.join(f['quote'] for f in g['flags'])} |")
    L.append('')
    for name, s in (('raw reply', raw), ('after the guard (what he sees)', aft)):
        L.append(f"**{name}**: recall {pct(s['recall'])}, flag precision {pct(s['precision'])}, false alarms on right notes {pct(s['false_alarms'])}, unclear on right notes {s['unclear_on_right']}")
    out = '\n'.join(L); print(out)
    if MD: open(MD, 'w', encoding='utf-8').write(out + '\n')
    return aft

if mode == 'prompts': prompts()
elif mode == 'check': sys.exit(0 if check() else 1)
elif mode == 'grade': grade(args[1])
else: print(__doc__)
