"""Hidden-view guard: figures open complete. Must print  ERRORS [].
usage: python -P tests/test_hidden_views.py <built html> [--only ch]
For every slide whose figure has a view switch (select, [role=tab], a bar of 2+ toggle buttons, details), records the
figure text as the slide opens, then switches through every other view and records the text that exists ONLY there.
  error  a token the slide's prose cites (a "step 10", a "quoted word", a Capitalised term) appears in hidden-only text
         and nowhere in the opening view: the reader is told about something they cannot see.
  warn   any other hidden-only text, listed per slide.
Fix by making the figure open complete (all views visible at once) or by naming only what the opening view shows."""
import os, sys, re
sys.stdout.reconfigure(encoding="utf-8")
from playwright.sync_api import sync_playwright
args = sys.argv[1:]
PATH = next((a for a in args if a.lower().endswith('.html')), None)
ONLY = args[args.index('--only') + 1] if '--only' in args else None
if not PATH: print(__doc__); sys.exit(1)
URL = 'file:///' + os.path.abspath(PATH).replace('\\', '/')
LIST = "(()=>window.__u1.S.map(function(s,i){return {i:i,ch:s.ch,id:s.id}}))()"
# figure root = the .fk (else .panel) holding the first switch; returns switch descriptors
FIND = r"""(()=>{var s=document.getElementById('slide');if(!s)return null;
 var vis=function(e){return e.getClientRects().length>0};
 var sw=[].filter.call(s.querySelectorAll('select,[role=tab],details'),vis);
 var bars=new Map();[].forEach.call(s.querySelectorAll('button'),function(b){if(!vis(b)||b.matches('.replay,#next,#prev')||b.closest('nav,header'))return;var p=b.parentElement;bars.set(p,(bars.get(p)||[]).concat([b]))});
 var root=null,sels=[];
 bars.forEach(function(v,p){if(v.length>=2&&p.closest('.fk,.panel'))sels.push(p)});
 var first=sw[0]||sels[0];if(!first)return null;
 root=first.closest('.fk')||first.closest('.panel');if(!root)return null;
 root.setAttribute('data-hv','1');
 var tag=function(e,k){e.setAttribute('data-hvk',k)};var n=0,items=[];
 sw.forEach(function(e){if(!root.contains(e))return;tag(e,n);items.push({k:n,kind:e.tagName==='SELECT'?'select':e.tagName==='DETAILS'?'details':'tab',n:e.tagName==='SELECT'?e.options.length:1});n++});
 sels.forEach(function(p){if(!root.contains(p))return;[].forEach.call(p.children,function(b){if(b.tagName==='BUTTON'){tag(b,n);items.push({k:n,kind:'btn',n:1});n++}})});
 return items})()"""
TEXT = r"""(()=>{var r=document.querySelector('[data-hv]');if(!r)return [];
 var o=[];(r.innerText||'').split('\n').forEach(function(t){t=t.trim();if(t)o.push(t)});
 [].forEach.call(r.querySelectorAll('text'),function(t){var x=(t.textContent||'').trim();if(x)o.push(x)});
 [].forEach.call(r.querySelectorAll('select'),function(e){[].forEach.call(e.options,function(p){})});
 return o})()"""
PROSE = r"""(()=>{var s=document.getElementById('slide').cloneNode(true);[].forEach.call(s.querySelectorAll('[data-hv]'),function(e){e.remove()});return s.innerText||''})()"""
def tokens(prose):
    t = set()
    for m in re.finditer(r'\b(step|case|row|option|view|test|path|tab|line|figure|part)s?\s+(\d+|[A-Z])\b', prose, re.I): t.add(m.group(0).lower())
    for m in re.finditer(r'[“"]([^"”\n]{2,40})[”"]', prose): t.add(m.group(1).lower())
    return t
def caps(prose):   # Capitalised terms are only a warning: too many coincidences with code and names
    return {m.group(1).lower() for m in re.finditer(r'(?<=[a-z,;(] )([A-Z][a-z]{3,}(?:\s[A-Z][a-z]{3,})*)\b', prose)}
WALK = re.compile(r'\b(press|click|tap|step through|(choose|pick|select)\b[^.]{0,40}\bon the (right|left)|use the (buttons?|tabs?|menu))\b', re.I)
def norm(x): return re.sub(r'\W+', ' ', x.lower()).strip()
errs, warns, nsl = [], [], 0
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1180, 'height': 820})
    pg.route(re.compile(r'^https?://'), lambda r: r.abort())
    pg.on('pageerror', lambda e: errs.append(f'page error: {e}'))
    pg.goto(URL); pg.wait_for_timeout(300); pg.evaluate("localStorage.clear();localStorage.setItem('u1:reading','all')"); pg.reload(); pg.wait_for_timeout(400)
    def opn(i): pg.evaluate(f"window.__u1.go({i})"); pg.wait_for_timeout(120)
    for s in pg.evaluate(LIST):
        if ONLY and s['ch'] != ONLY: continue
        if re.match(r'practice', s['id']): continue   # question cards: tabs there are the questions
        opn(s['i']); items = pg.evaluate(FIND)
        if not items: continue
        nsl += 1
        prose = pg.evaluate(PROSE); base = pg.evaluate(TEXT); basel = ' \n'.join(base).lower(); bset = set(base)
        hid = {}; src = {}
        for it in items:
            for v in range(it['n'] if it['kind'] == 'select' else 1):
                opn(s['i']); pg.evaluate(FIND)
                sel = f"[data-hvk='{it['k']}']"
                try:
                    if it['kind'] == 'select': pg.evaluate("([q,v])=>{var e=document.querySelector(q);e.selectedIndex=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}", [sel, v])
                    elif it['kind'] == 'details': pg.evaluate("q=>{document.querySelector(q).open=true}", sel)
                    else: pg.evaluate("q=>document.querySelector(q).click()", sel)
                    pg.wait_for_timeout(60)
                except Exception: continue
                for t in pg.evaluate(TEXT):
                    if t not in bset: hid[t] = 1; src.setdefault(t, pg.evaluate("q=>{var e=document.querySelector(q);if(!e)return '?';return e.tagName+':'+((e.tagName=='SELECT'?e.options[e.selectedIndex].text:e.textContent)||'').trim().slice(0,30)}", sel))
        if not hid: continue
        key = f"{s['ch']}:{s['id']}"; ht = ' \n'.join(hid).lower()
        pn = norm(prose)
        # an echo: a hidden line the prose already says (or a prose sentence the hidden line repeats) is not new information
        hid2 = [h for h in hid if norm(h) not in pn]
        ht = ' \n'.join(hid2).lower()
        def seen_in_table(t):   # "row 4" / "tests 1": the number is a row label in the opening figure's table
            m = re.search(r'\b(rows?|tests?|cases?)\s+(\d+)', t)
            return bool(m) and any(re.match(m.group(2) + r'\t', x) for x in base)
        cited = sorted(t for t in tokens(prose) if re.search(r'(?<!\w)' + re.escape(t) + r'(?!\w)', ht) and t not in basel and not seen_in_table(t))
        walk = bool(WALK.search(prose))
        if False: print('DETAIL', key, cited, WALK.findall(prose), [x[:160] for x in re.split(r'(?<=[.!?])\s+|\n', prose) if any(t in x.lower() for t in cited)][:2], [(h[:90], src[h]) for h in hid2 if any(t in h.lower() for t in cited)][:2])
        capw = sorted(t for t in caps(prose) if t in ht and t not in basel)
        if cited and '--detail' in args:
            for t in cited:
                print('DETAIL', key, repr(t)); print('  prose:', [x.strip()[:200] for x in re.split(r'(?<=[.!?])\s+|\n', prose) if t in x.lower()][:2]); print('  hidden:', [(h[:100], src[h]) for h in hid if t in h.lower()][:2]); print('  default fig:', ' | '.join(base)[:200])
        if cited and walk: warns.append(f"{key}: prose says press/choose/step, so a walkthrough; hidden view holds {cited[:4]}")
        elif cited: errs.append(f"{key}: prose cites {cited[:5]} that only a non-default view shows")
        else: warns.append(f"{key}{' (terms ' + str(capw[:3]) + ')' if capw else ''}: hidden-only text ({len(hid)}): " + ' | '.join(list(hid)[:4])[:160])
    b.close()
print(f"slides with view switches: {nsl}")
for w in warns: print('WARN', w)
print('ERRORS', errs)
