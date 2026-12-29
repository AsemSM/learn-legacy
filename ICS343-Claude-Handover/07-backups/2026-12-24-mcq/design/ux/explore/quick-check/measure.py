# Measures each prototype at 1280x860 and 390x844 (dark). Writes measurements.json and prints a table.
# (a) clicks/taps + pointer travel: pointer starts on the nav "Next" button (the student just arrived with it),
#     taps the answer (right first try, and wrong then right), reads, then hits the primary Continue.
#     Scroll needed (px) = how far the page must move to see the whole explanation and reach Continue.
# (b) explanation (the "why" paragraph) fully visible right after the answering tap, with no scroll by user or script;
#     also whether the why-not lines and Continue are visible. Checked with the real answer (B) and a test copy where the answer is D.
# (c) visible elements inside the slide before answering (visible leaf elements, dots count one each) and controls.
# (d) characters per line of the explanation (mean / max over its line boxes).
# (e) touch targets at 390 wide: every button/summary in the slide and nav, before and after; fails if either side < 44px.
import json, math, pathlib
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).parent
VS = ['v0-current', 'v1-inline', 'v2-grid', 'v3-answer-list']
WHY = '.fb .why, .qfb .why, .qband .why, .opt.right .ex'
WN = '.fb .others, .qfb ul, .qband .wn, .opt.wrong .ex, .opt.rest .ex'
JS_FRAME = """()=>{const t=document.querySelector('header.top').getBoundingClientRect().bottom,n=document.querySelector('.nav').getBoundingClientRect().top;return [t,n]}"""
JS_BOX = """(s)=>{const es=[...document.querySelectorAll(s)].filter(e=>e.offsetParent!==null);if(!es.length)return null;
  let r=es.map(e=>e.getBoundingClientRect());return {top:Math.min(...r.map(x=>x.top)),bottom:Math.max(...r.map(x=>x.bottom)),x:r[0].x+r[0].width/2,y:r[0].y+r[0].height/2}}"""
JS_LEAVES = """()=>{const sl=document.getElementById('slide'),H=innerHeight;let n=0,c=0;
  const vis=e=>{const r=e.getBoundingClientRect(),cs=getComputedStyle(e);return r.width>0&&r.height>0&&r.bottom>0&&r.top<H&&cs.visibility!=='hidden'&&+cs.opacity>0};
  sl.querySelectorAll('*').forEach(e=>{if(e.closest('svg')&&e.tagName!=='svg')return;if(!vis(e))return;
    const kids=[...e.children].filter(k=>vis(k)&&!(k.closest('svg')&&k.tagName!=='svg'));
    if(e.matches('button,summary,a'))c++;
    if(!kids.length||e.tagName==='svg')n++});return [n,c]}"""
JS_CPL = """(s)=>{const e=document.querySelector(s);if(!e)return null;const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);const lines={};let t;
  while(t=w.nextNode()){for(let i=0;i<t.length;i++){if(/\\s/.test(t.data[i]))continue;const r=document.createRange();r.setStart(t,i);r.setEnd(t,i+1);const b=r.getClientRects()[0];if(!b)continue;
    const k=Math.round(b.top/4);lines[k]=lines[k]||{n:0,l:1e9,r:0};lines[k].n++;lines[k].l=Math.min(lines[k].l,b.left);lines[k].r=Math.max(lines[k].r,b.right)}}
  const L=Object.values(lines);const full=e.textContent.replace(/\\s+/g,' ').trim().length;const nb=L.reduce((a,x)=>a+x.n,0);
  const per=L.map(x=>x.n*full/nb);return {lines:L.length,mean:Math.round(full/L.length),max:Math.round(Math.max(...per)),width:Math.round(Math.max(...L.map(x=>x.r))-Math.min(...L.map(x=>x.l)))}}"""
JS_TARGETS = """()=>[...document.querySelectorAll('#slide button,#slide summary,#slide a,.nav button')].filter(e=>e.offsetParent!==null).map(e=>{const r=e.getBoundingClientRect();return {t:(e.id||e.className||e.tagName)+' '+e.textContent.trim().slice(0,18),w:Math.round(r.width),h:Math.round(r.height)}})"""

def d(a, b): return math.hypot(a[0]-b[0], a[1]-b[1])

res = {}
with sync_playwright() as p:
    br = p.chromium.launch()
    for W, H, tag in ((1280, 860, 'desk'), (390, 844, 'phone')):
        ctx = br.new_context(viewport={'width': W, 'height': H}, color_scheme='dark')
        pg = ctx.new_page()
        for v in VS:
            r = res.setdefault(v, {}).setdefault(tag, {})
            url = (HERE/f'{v}.html').as_uri()
            # (c) before answering
            pg.goto(url+'?state=before'); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(150)
            r['visible_leaves'], r['controls'] = pg.evaluate(JS_LEAVES)
            tgt = pg.evaluate(JS_TARGETS)
            for path, picks in (('right_first', ['right']), ('wrong_then_right', ['wrong', 'right'])):
                for ans in ('B', 'D'):
                    pg.goto(url+('?a=3' if ans == 'D' else '')); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(150)
                    a = pg.evaluate("D.a")
                    nx = pg.evaluate(JS_BOX, '#next'); pos = (nx['x'], nx['y']); travel = 0; clicks = 0
                    for k in picks:
                        j = a if k == 'right' else (a+1) % 4
                        bx = pg.evaluate(JS_BOX, f'.opt[data-j="{j}"]')
                        travel += d(pos, (bx['x'], bx['y'])); pos = (bx['x'], bx['y']); clicks += 1
                        pg.click(f'.opt[data-j="{j}"]'); pg.wait_for_timeout(120)
                    top, navt = pg.evaluate(JS_FRAME)
                    why = pg.evaluate(JS_BOX, WHY); wn = pg.evaluate(JS_BOX, WN)
                    inslide = pg.evaluate("(()=>{const c=document.getElementById('cont');return !!(c&&c.offsetParent)})()")
                    cont = pg.evaluate(JS_BOX, '#cont') if inslide else pg.evaluate(JS_BOX, '#next')
                    vis = lambda b: b is not None and b['top'] >= top-1 and b['bottom'] <= navt+1
                    need = max(why['bottom'], wn['bottom'] if wn else 0, cont['bottom'] if inslide else 0)
                    scroll = max(0, round(need - navt + 8))
                    cy = cont['y'] - (scroll if inslide else 0)
                    travel += d(pos, (cont['x'], cy)); clicks += 1
                    key = f'{path}_{ans}'
                    r[key] = {'clicks': clicks, 'travel_px': round(travel), 'scroll_px': scroll,
                              'why_visible': vis(why), 'whynot_visible': vis(wn), 'continue_visible': vis(cont) if inslide else True, 'continue_in':'slide' if inslide else 'nav'}
                    if path == 'right_first' and ans == 'B':
                        r['cpl_why'] = pg.evaluate(JS_CPL, WHY.split(', ')[['v0-current','v1-inline','v2-grid','v3-answer-list'].index(v)])
                        tgt += pg.evaluate(JS_TARGETS)
            if tag == 'phone':
                seen = {}
                for t in tgt: seen[t['t']] = t
                r['small_targets'] = [f"{t['t']} {t['w']}x{t['h']}" for t in seen.values() if min(t['w'], t['h']) < 44]
                r['targets_checked'] = len(seen)
        ctx.close()
    br.close()
(HERE/'measurements.json').write_text(json.dumps(res, indent=1), encoding='utf8')
for v in VS:
    for tag in ('desk', 'phone'):
        r = res[v][tag]; a = r['right_first_B']; b = r['wrong_then_right_B']; c = r['right_first_D']
        print(f"{v:15} {tag:5} leaves={r['visible_leaves']:3} ctl={r['controls']:2} | right1 B: {a['clicks']}cl {a['travel_px']}px scroll {a['scroll_px']} why={a['why_visible']} wn={a['whynot_visible']} cont={a['continue_visible']}"
              f" | wrong>right B: {b['clicks']}cl {b['travel_px']}px | D: why={c['why_visible']} scroll {c['scroll_px']} | cpl {r['cpl_why']}"
              + (f" | small {r['small_targets']} of {r['targets_checked']}" if tag == 'phone' else ''))
