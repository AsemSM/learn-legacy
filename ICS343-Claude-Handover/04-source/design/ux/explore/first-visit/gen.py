"""Builds the static prototypes from the live build.

Each page is a snapshot of a real screen of _build/ics343/index.html (fresh student, empty localStorage), with the
build's own CSS, fonts and text, scripts removed, then edited in place. Two DOMs per page: desktop (X.html, taken at
1280x860) and phone (X.m.html, taken at 390x844), because the engine draws a different chrome on each.
Clickable parts of a flow carry an inline onclick to the next static page.

  A-*        Variant A: the course page is the landing page on a first visit
  B-*        Variant B: the first slide stays the landing page, with a one-time tip row
  slide-ch4, practice-ch6     shared flow targets (practice-ch6 carries the new "nothing answered" state)
  base-review-empty, base-marked-empty   current empty filter states, rebuilt (they are hard to reach on a fresh copy)
  review-empty, marked-empty, search-empty, tutor-outside   the new empty states
"""
import pathlib
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).parent
BUILD = (HERE / '../../../../_build/ics343/index.html').resolve().as_uri()
PROTO = HERE / 'proto'; PROTO.mkdir(exist_ok=True)

CSS = r"""
/* first-visit prototype additions: build tokens only */
.fv-how{position:relative;margin:26px 0 6px;padding:20px 24px 18px;border:1px solid var(--line);border-radius:16px;background:var(--card);font-family:var(--f-ui)}
.fv-how h2{font:600 19px/1.3 var(--f-head);color:var(--ink);margin:0 0 12px}
.fv-how ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.fv-how li{display:grid;grid-template-columns:92px 1fr;gap:14px;font:400 16px/1.5 var(--f-ui);color:var(--text)}
.fv-how li b{color:var(--ink);font-weight:600}
.fv-x{position:absolute;top:10px;right:10px;min-height:44px;min-width:44px;padding:0 14px;border:0;border-radius:10px;background:transparent;color:var(--accent);font:600 15px var(--f-ui);cursor:pointer}
.fv-x:hover{background:var(--accent-soft)}
.u1-hero .fv-lede{font:400 16px/1.5 var(--f-read);color:var(--text);max-width:52ch}
.fv-tip{display:flex;align-items:center;flex-wrap:wrap;gap:12px 18px;margin:0 0 22px;padding:12px 14px 12px 18px;border:1px solid var(--accent-line);border-radius:12px;background:var(--accent-soft);font:400 16px/1.45 var(--f-ui);color:var(--text)}
.fv-tip p{margin:0;flex:1 1 320px}
.fv-tip b{color:var(--ink);font-weight:600}
.fv-tip-b{display:flex;gap:6px;align-items:center}
.fv-btn{min-height:44px;padding:0 16px;border:1px solid var(--accent-line);border-radius:10px;background:var(--card);color:var(--ink);font:600 15px var(--f-ui);cursor:pointer}
.fv-btn:hover{border-color:var(--accent)}
.fv-quiet{min-height:44px;padding:0 12px;border:0;border-radius:10px;background:transparent;color:var(--accent);font:600 15px var(--f-ui);cursor:pointer}
.fv-quiet:hover{background:color-mix(in srgb,var(--accent) 10%,transparent)}
.fv-later{margin:10px 2px 0;font:400 15px/1.5 var(--f-ui);color:var(--muted)}
.fv-empty{display:grid;gap:8px;max-width:640px;padding:22px 24px;border:1px solid var(--line);border-radius:14px;background:var(--card)}
.fv-empty-t{margin:0;font:600 19px/1.35 var(--f-head);color:var(--ink)}
.fv-empty-s{margin:0;font:400 16.5px/1.5 var(--f-read);color:var(--text)}
.fv-empty-b{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-top:8px}
.fv-empty-b .btn{min-height:44px}
.fv-sempty{display:grid;gap:10px;padding:6px 10px 0;font:400 15px/1.5 var(--f-ui);color:var(--text)}
.fv-sempty p{margin:0}
.fv-sempty b{color:var(--ink);font-weight:600;overflow-wrap:anywhere}
.fv-sempty .fv-terms{display:flex;flex-wrap:wrap;gap:8px}
.fv-sempty .fv-terms button{min-height:44px;padding:0 14px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);font:600 15px var(--f-mono);cursor:pointer}
.fv-sempty .fv-alt{justify-self:start;min-height:44px;padding:0;border:0;background:none;color:var(--accent);font:600 15px var(--f-ui);cursor:pointer;text-align:left}
.fv-tnone{display:grid;gap:12px;margin:8px 0 0;padding:20px;border:1px solid var(--line);border-radius:14px;background:var(--card)}
.fv-tnone h3{margin:0;font:600 19px/1.35 var(--f-head);color:var(--ink)}
.fv-tnone p{margin:0;font:400 16px/1.5 var(--f-ui);color:var(--text)}
.fv-tnone .fv-tnone-b{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}
@media (max-width:600px){.fv-how{padding:18px 16px 14px}.fv-how li{grid-template-columns:1fr;gap:2px}.fv-tip{padding:12px 12px 10px 14px}.fv-tip-b{width:100%;justify-content:flex-end}}
"""

FINAL = r"""(css)=>{
  document.querySelectorAll('script,.toast,#railTip').forEach(e=>e.remove());
  document.documentElement.removeAttribute('data-theme');
  const s=document.createElement('style');s.id='fv';s.textContent=css;document.head.appendChild(s);
  const js=document.createElement('script');
  js.textContent="document.addEventListener('click',function(e){var x=e.target.closest('[data-fv-hide]');if(x){var t=x.closest(x.dataset.fvHide);if(t)t.hidden=true}})";
  document.body.appendChild(js);
  return '<!DOCTYPE html>\n'+document.documentElement.outerHTML}"""

def link(sel, href, nth=0):
    return f"""(()=>{{const e=document.querySelectorAll({sel!r})[{nth}];if(e)e.setAttribute('onclick',"location.href='{href}'")}})();"""

def wait(pg, ms=2200):
    pg.wait_for_timeout(ms)

# ---------------- page edits (JS run inside the snapshot before serialising). {m} is '' or '.m' ----------------
def A_home(m):
    return """
const hero=document.querySelector('.u1-hero');
hero.innerHTML='<span class="u1-w">Chapter 3, 234 slides</span><span class="u1-t">The Data-Link Layer</span>'+
 '<span class="fv-lede">Framing, error detection, HDLC and PPP, and how stations take turns on a shared link.</span>'+
 '<span class="u1-hf"><span class="u1-s">Or pick any chapter below</span><span class="btn primary">Start Chapter 3</span></span>';
const pr=document.querySelector('.u1-prac');
pr.querySelector('.u1-big').textContent=pr.querySelector('.u1-big').textContent.replace(/^0 of (\\d+) done$/,'$1 questions');
const ss=pr.querySelectorAll('.u1-s');ss[ss.length-1].textContent='None tried yet';
document.querySelector('.u1-chc[aria-label="Chapter 3"] .u1-cx .u1-s').textContent='Not started, 234 slides';
const how=document.createElement('section');how.className='fv-how';how.setAttribute('aria-label','How this works');
how.innerHTML='<h2>How this works</h2><ul>'+
 '<li><b>Learn</b><span>Read a chapter\\'s slides in order with Next or the arrow keys. Some slides end with a quick check.</span></li>'+
 '<li><b>Practice</b><span>The book\\'s questions for each chapter. The ones you miss come back for review.</span></li>'+
 '<li><b>Saved here</b><span>Your place and your answers stay in this browser, so you pick up where you stopped.</span></li>'+
 '</ul><button type="button" class="fv-x" data-fv-hide=".fv-how">Got it</button>';
document.querySelector('.u1-cp-top').after(how);
""" + link('.u1-hero', f'A-slide-ch3{m}.html') + link('.u1-chc[aria-label="Chapter 3"] .u1-chm', f'A-slide-ch3{m}.html') \
    + link('.u1-chc[aria-label="Chapter 4"] .u1-chm', f'slide-ch4{m}.html') + link('.u1-chp[data-cpr="ch6"]', f'practice-ch6{m}.html')

def A_slide(m):
    return link('#crumbBtn', f'A-home{m}.html') + link('#sheet [data-home]', f'A-home{m}.html') + link('#side [data-home]', f'A-home{m}.html')

def B_slide(m):
    return """
const tip=document.createElement('div');tip.className='fv-tip';tip.setAttribute('role','note');
tip.innerHTML='<p><b>New here?</b> Read this chapter in order with Next. Other chapters and the book\\'s questions are on the course page.</p>'+
 '<div class="fv-tip-b"><button type="button" class="fv-btn" id="fvCourse">Course page</button><button type="button" class="fv-quiet" data-fv-hide=".fv-tip">Got it</button></div>';
document.querySelector('#slide h1.hero').before(tip);
""" + link('#fvCourse', f'B-home{m}.html') + link('#crumbBtn', f'B-home{m}.html') + link('#side [data-home]', f'B-home{m}.html')

def B_home(m):
    return """
const hero=document.querySelector('.u1-hero');hero.querySelector('.u1-hf .u1-s').textContent='Chapter 3 opens with an overview';
""" + link('.u1-hero', f'B-slide-ch3{m}.html') + link('.u1-chc[aria-label="Chapter 4"] .u1-chm', f'slide-ch4{m}.html') \
    + link('.u1-chp[data-cpr="ch6"]', f'practice-ch6{m}.html')

def ch4(m):
    return ''

PRACTICE = """
const l=document.querySelector('.qp-lists');
const p=document.createElement('p');p.className='fv-later';
p.textContent='Questions you miss and questions you mark will collect here, next to Key questions.';
l.after(p);
"""

def filt_page(kind, new):
    # turn the section page into its filtered, empty state; new=True uses the proposed markup
    return """
const sec=document.querySelector('.qp h1, .qp-sec h1, h1.qp-h1');const sname=(document.querySelector('.qp h1')||{}).textContent||'this section';
let f=document.querySelector('.qp-filters');
const lab={wrong:'To review',marked:'Marked'}['KIND'];
if(!f){const h=document.querySelector('.qp-lh2');f=document.createElement('div');f.className='qp-filters';f.innerHTML='<div class="qp-chips qp-seg" role="group" aria-label="Show"></div>';h.appendChild(f)}
const g=f.querySelector('.qp-seg');g.querySelectorAll('[aria-pressed]').forEach(b=>b.setAttribute('aria-pressed','false'));
const c=document.createElement('button');c.type='button';c.className='chip';c.setAttribute('aria-pressed','true');c.innerHTML=lab+'<span class="n">0</span>';g.appendChild(c);
const grid=document.querySelector('.qp-qgrid');const n=grid.querySelectorAll('.qp-card').length;const q1=(grid.querySelector('.qp-id')||{}).textContent||'';
const box=document.createElement('div');
if(NEW){
 box.className='fv-empty';
 box.innerHTML=('KIND'==='wrong'
  ?'<p class="fv-empty-t">Nothing to review in '+sname+'</p><p class="fv-empty-s">A question lands here when you get it wrong or only partly right. You have not answered any in this section yet.</p>'
  :'<p class="fv-empty-t">Nothing marked in '+sname+'</p><p class="fv-empty-s">Tap Mark on any question to keep it in this list, for example one you want to ask about in class.</p>')+
  '<div class="fv-empty-b"><button type="button" class="btn primary">Start with '+q1+'</button><button type="button" class="qp-link">Show all '+n+' questions</button></div>';
}else{
 box.className='qp-empty';
 box.innerHTML='<p>'+('KIND'==='wrong'?'Nothing to review in this section. Questions you miss will wait for you in this list.':'Nothing marked in this section. Use Mark on a question to keep it for later.')+'</p><button type="button" class="qp-link" data-oclear>Show all questions</button>';
}
grid.replaceWith(box);
""".replace('KIND', kind).replace('NEW', 'true' if new else 'false')

SEARCH = """
const host=document.querySelector(SCOPE);
const e=host.querySelector('p.empty');
host.querySelectorAll('button').forEach(b=>{if(/Find by meaning/.test(b.textContent))b.remove()});
const d=document.createElement('div');d.className='fv-sempty';
d.innerHTML='<p><b>No slide uses \\u201czzqx bluetooth\\u201d</b></p><p>Search matches whole words on the slides. Try one word, or one of these:</p>'+
 '<div class="fv-terms"><button type="button">CRC</button><button type="button">CSMA/CD</button><button type="button">VLAN</button></div>'+
 '<button type="button" class="fv-alt">Search the book questions instead</button>';
e.replaceWith(d);
"""

TUTOR = """
const t=document.getElementById('tutor');
['tBtns','tNote','tThread'].forEach(id=>{const x=document.getElementById(id);if(x)x.hidden=true});
const ti=t.querySelector('.t-in');if(ti)ti.hidden=true;
const d=document.createElement('div');d.className='fv-tnone';
d.innerHTML='<h3>The tutor needs Claude</h3><p>It answers questions about this slide when this page is open inside the Claude app or website. In a plain browser it cannot reply.</p>'+
 '<p>Everything else works here: the slides, the checks, Practice and your Notebook.</p>'+
 '<div class="fv-tnone-b"><button type="button" class="btn primary">Back to the slide</button><button type="button" class="btn">Open the Notebook</button></div>';
document.getElementById('tMode').after(d);
"""

def section_nav(pg):
    pg.goto(BUILD + '#practice-ch6'); wait(pg)
    pg.locator('.qp-sc', has_text='Loops and spanning tree').first.click(); wait(pg, 1200)

PAGES = [
    # name, route or callable, js(m)
    ('A-home', '#home', A_home),
    ('A-slide-ch3', '', A_slide),
    ('B-slide-ch3', '', B_slide),
    ('B-home', '#home', B_home),
    ('slide-ch4', '#ch4', ch4),
    ('practice-ch6', '#practice-ch6', lambda m: PRACTICE),
    ('base-review-empty', section_nav, lambda m: filt_page('wrong', False)),
    ('base-marked-empty', section_nav, lambda m: filt_page('marked', False)),
    ('review-empty', section_nav, lambda m: filt_page('wrong', True)),
    ('marked-empty', section_nav, lambda m: filt_page('marked', True)),
    ('search-empty', 'search', lambda m: SEARCH.replace('SCOPE', "'#sheet'" if m else "'#side'")),
    ('tutor-outside', 'tutor', lambda m: TUTOR),
]

with sync_playwright() as p:
    b = p.chromium.launch()
    for m, (w, h) in [('', (1280, 860)), ('.m', (390, 844))]:
        for name, route, js in PAGES:
            ctx = b.new_context(viewport={'width': w, 'height': h}, is_mobile=bool(m), has_touch=bool(m))
            pg = ctx.new_page()
            pg.goto(BUILD); wait(pg)
            if callable(route):
                route(pg)
            elif route == 'search':
                if m:
                    pg.click('#openContents'); wait(pg, 600); pg.fill('#find2', 'zzqx bluetooth')
                else:
                    pg.fill('#find', 'zzqx bluetooth')
                wait(pg, 800)
            elif route == 'tutor':
                pg.click('#tutorBtn'); wait(pg, 1200)
            elif route:
                pg.goto(BUILD + route); wait(pg)
            code = js(m)
            if code:
                pg.evaluate('()=>{' + code + '}')
            html = pg.evaluate(FINAL, CSS)
            (PROTO / f'{name}{m}.html').write_text(html, encoding='utf-8')
            ctx.close()
            print('wrote', name + m)
    b.close()
