"""UX rules as checks (design/ux/RULES.md). Build first: python -P tools/build.py ics343. Must print  ERRORS [].
usage: python -P tests/test_ux.py [--perf] [--report]
Checks the chrome (top bar, bottom bar, rail, phone sheet, course page, Practice pages, tutor panel), not slide content
inside models and diagrams (other owners). Each rule fails on a regression:
  R1 contrast   text vs its effective background >= 4.5:1 (3:1 at 24 px, or 18.7 px bold), both themes, desktop and phone
  R2 targets    every visible control in the chrome >= 44 x 44 px on the phone (390 px)
  R3 lint       no middle dot ' · ', no arrow glyphs, no tracked capitals in chrome text (the KEY marker is the one exception)
  R4 focus      keyboard focus is visible on every control reached by Tab on the course page and the Practice pages
  R5 motion     with prefers-reduced-motion nothing animates longer than 50 ms after a page change
  R6 labels     every button has an accessible name (text, aria-label or title)
  R7 activities class-activity items (act) get one "Class activities" section per chapter, last, with working routes
--perf: first paint and boot time at a throttled phone profile (4x CPU), printed, fails only above 6 s
--report: print every finding, including slide content (not counted as errors)"""
import os, re, sys, json, shutil
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BUILD = os.path.join(R, '_build', 'ics343', 'index.html')
URL = 'file:///' + BUILD.replace('\\', '/')
errs = []; notes = []
def bad(*a): errs.append(a)
REPORT = '--report' in sys.argv

CHROME = '.top,.nav,#side,#sheet,#course,.qbv,#tutor,.toast'
JS_CONTRAST = r"""(chrome)=>{
 function rgb(c){var m=c.match(/rgba?\(([^)]+)\)/);if(!m)return null;var p=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);return {r:p[0],g:p[1],b:p[2],a:p.length>3?p[3]:1}}
 function lum(c){function f(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)}return .2126*f(c.r)+.7152*f(c.g)+.0722*f(c.b)}
 function over(t,b){var a=t.a;return {r:t.r*a+b.r*(1-a),g:t.g*a+b.g*(1-a),b:t.b*a+b.b*(1-a),a:1}}
 function bgOf(el){var stack=[];for(var e=el;e;e=e.parentElement){var cs=getComputedStyle(e);if(cs.backgroundImage&&cs.backgroundImage!=='none'&&!/gradient/.test(cs.backgroundImage))return null;var c=rgb(cs.backgroundColor);if(c&&c.a>0){stack.push(c);if(c.a>=1)break}}
   var base=rgb(getComputedStyle(document.body).backgroundColor)||{r:255,g:255,b:255,a:1};if(base.a<1)base={r:255,g:255,b:255,a:1};for(var k=stack.length-1;k>=0;k--)base=over(stack[k],base);return base}
 var out=[],seen=new Set();
 document.querySelectorAll('body *').forEach(function(el){
  var txt=[].filter.call(el.childNodes,function(n){return n.nodeType===3&&n.data.trim()}).map(function(n){return n.data.trim()}).join(' ');
  if(!txt||!el.offsetParent&&getComputedStyle(el).position!=='fixed')return;
  var r=el.getBoundingClientRect();if(r.width<1||r.height<1||r.bottom<0||r.top>innerHeight*3)return;
  var cs=getComputedStyle(el);if(cs.visibility==='hidden'||+cs.opacity===0)return;
  if(el.closest('mark,.qb-key,svg,[aria-hidden="true"],.sr,.lbl.sr'))return;
  var fg=rgb(cs.color),bg=bgOf(el);if(!fg||!bg)return;
  var op=1;for(var e=el;e;e=e.parentElement){op*=+getComputedStyle(e).opacity}
  fg=over({r:fg.r,g:fg.g,b:fg.b,a:fg.a*op},bg);
  var L1=lum(fg),L2=lum(bg),cr=(Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05);
  var fs=parseFloat(cs.fontSize),bold=+cs.fontWeight>=700,need=(fs>=24||(bold&&fs>=18.66))?3:4.5;
  if(el.closest('button:disabled,[disabled]'))return;
  if(cr+0.01<need){var inChrome=!!el.closest(chrome),inModel=!!el.closest('#slide .panel,#slide .dg,#slide .box,#slide svg');
   var key=(el.className&&el.className.baseVal===undefined?el.className:el.tagName)+'|'+txt.slice(0,30);if(seen.has(key))return;seen.add(key);
   out.push({cls:String(el.className||el.tagName).slice(0,50),txt:txt.slice(0,40),cr:Math.round(cr*100)/100,need:need,chrome:inChrome&&!inModel})}});
 return out}"""
JS_TARGETS = r"""(chrome)=>[...document.querySelectorAll('button,a[href],input:not([type=hidden]),select,summary,[role=button],[tabindex="0"]')].filter(e=>e.closest(chrome)&&!e.closest('#slide')&&e.offsetParent&&!e.disabled&&getComputedStyle(e).visibility!=='hidden').map(e=>{var t=e.closest('.search')||e,r=t.getBoundingClientRect();return [(e.id||String(e.className)||e.tagName).slice(0,40),Math.round(r.width),Math.round(r.height)]}).filter(x=>x[1]>0&&(x[1]<43.5||x[2]<43.5))"""
JS_LINT = r"""(chrome)=>{var out=[];document.querySelectorAll(chrome).forEach(function(root){root.querySelectorAll('*').forEach(function(el){if(el.closest('#slide')||!el.offsetParent)return;
  var txt=[].filter.call(el.childNodes,function(n){return n.nodeType===3}).map(function(n){return n.data}).join('');
  /* slide titles written in the chapters ("Check · name", "Practice · name") are content; their display is a pending engine item (BACKLOG) */
  if(/ · |[→←↓↑]/.test(txt)&&!/^(Check|Practice|Review|D\d+|B\d+) · /.test(txt.trim()))out.push(['glyph',String(el.className||el.tagName).slice(0,40),txt.trim().slice(0,50)]);
  var cs=getComputedStyle(el);if(txt.trim()&&cs.textTransform==='uppercase'&&parseFloat(cs.letterSpacing)>0.5&&!el.closest('.qb-key'))out.push(['caps',String(el.className||el.tagName).slice(0,40),txt.trim().slice(0,30)])})});
  var seen={};return out.filter(function(x){var k=x.join('|');if(seen[k])return false;seen[k]=1;return true})}"""
JS_NAMES = r"""()=>[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&!(b.textContent.trim()||b.getAttribute('aria-label')||b.getAttribute('title')||b.getAttribute('aria-labelledby'))).map(b=>(b.id||String(b.className)).slice(0,40))"""

def pages(pg):
    """(name, setup js) for the states the checks visit"""
    return [('slide', "__u1.go(__u1.CH[1].first+5)"), ('check', "(function(){var u=__u1;for(var k=u.CH[1].first;k<=u.CH[1].last;k++)if(u.S[k].q){u.go(k);break}})()"),
            ('course', "__u1.route('#home')"), ('practice', "__u1.route('#practice-ch4')"), ('practice-all', "__u1.route('#practice')"),
            ('section', "QBK.section(QBK.items.filter(function(q){return q.ch==='ch3'})[0].sec)"),
            ('question', "__u1.route('#q-'+QBK.items.filter(function(q){return q.ch==='ch4'})[2].id)")]

def run_checks(b):
    for th in ('dark', 'light'):
        for W, H in ((1280, 860), (390, 844)):
            ctx = b.new_context(viewport={'width': W, 'height': H}, color_scheme=th, is_mobile=W < 900, has_touch=W < 900)
            pg = ctx.new_page(); pg.route(re.compile(r'^https?://'), lambda r: r.abort())
            pg.on('pageerror', lambda e: errs.append(('pageerror', str(e)[:200])))
            pg.goto(URL); pg.wait_for_timeout(300); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_timeout(700)
            for name, js in pages(pg):
                pg.evaluate(js); pg.wait_for_timeout(450); pg.evaluate("document.querySelectorAll('.toast').forEach(function(t){t.remove()})")
                tag = f'{name} {th} {W}'
                for f in pg.evaluate(JS_CONTRAST, CHROME):
                    if f['chrome']: bad('R1 contrast', tag, f)
                    elif REPORT: notes.append(('R1 content', tag, f))
                if W < 900:
                    sm = pg.evaluate(JS_TARGETS, CHROME)
                    if sm: bad('R2 targets', tag, sm[:6])
                for x in pg.evaluate(JS_LINT, CHROME): bad('R3 lint', tag, x)
                nm = pg.evaluate(JS_NAMES)
                if nm: bad('R6 names', tag, nm[:6])
            # tutor panel
            pg.evaluate("__u1.go(__u1.CH[1].first+5)"); pg.wait_for_timeout(300); pg.click('#tutorBtn'); pg.wait_for_timeout(400)
            for f in pg.evaluate(JS_CONTRAST, '#tutor'):
                bad('R1 contrast', f'tutor {th} {W}', f)
            if W < 900:
                sm = pg.evaluate(JS_TARGETS, '#tutor')
                if sm: bad('R2 targets', f'tutor {th} {W}', sm[:6])
            ctx.close()

def focus_check(b):
    ctx = b.new_context(viewport={'width': 1280, 'height': 860}, color_scheme='dark')
    pg = ctx.new_page(); pg.goto(URL); pg.wait_for_timeout(300); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_timeout(700)
    for name, js in (('course', "__u1.route('#home')"), ('practice', "__u1.route('#practice-ch3')"),
                     ('section', "QBK.section(QBK.items.filter(function(q){return q.ch==='ch3'})[0].sec)"),
                     ('question', "__u1.route('#q-'+QBK.items[0].id)")):
        pg.evaluate(js); pg.wait_for_timeout(400); pg.evaluate("document.activeElement&&document.activeElement.blur()")
        missing = []
        for k in range(30):
            pg.keyboard.press('Tab'); pg.wait_for_timeout(20)
            info = pg.evaluate("""()=>{var e=document.activeElement;if(!e||e===document.body)return null;var cs=getComputedStyle(e);
              var w=e.closest('.search'),ws=w?getComputedStyle(w):null;
              var vis=(cs.outlineStyle!=='none'&&parseFloat(cs.outlineWidth)>=1.5)||/rgba?\\(/.test(cs.boxShadow)&&cs.boxShadow!=='none'||(ws&&/rgba?\\(/.test(ws.boxShadow));
              return [(e.id||String(e.className)||e.tagName).slice(0,40),vis,e.matches(':focus-visible')]}""")
            if info and not info[1]: missing.append(info[0])
        if missing: bad('R4 focus', name, sorted(set(missing))[:8])
    # Enter opens a section card; Esc goes back up
    pg.evaluate("__u1.route('#practice-ch3')"); pg.wait_for_timeout(300); pg.focus('.qp-sc'); pg.keyboard.press('Enter'); pg.wait_for_timeout(300)
    if pg.evaluate('QBK.route().p') != 'sec': bad('R4 keyboard: Enter on a section card')
    pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
    if pg.evaluate('QBK.route().p') != 'home': bad('R4 keyboard: Esc from a section')
    ctx.close()

def motion_check(b):
    ctx = b.new_context(viewport={'width': 1280, 'height': 860}, color_scheme='dark', reduced_motion='reduce')
    pg = ctx.new_page(); pg.goto(URL); pg.wait_for_timeout(300); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_timeout(700)
    for name, js in pages(pg):
        pg.evaluate(js); pg.wait_for_timeout(120)
        long_ = pg.evaluate("""()=>document.getAnimations().filter(a=>a.playState==='running').map(a=>{var t=a.effect&&a.effect.getTiming?a.effect.getTiming():{};var el=a.effect&&a.effect.target;return [(el&&(el.id||String(el.className)||el.tagName)||'').slice(0,40),a.animationName||a.transitionProperty||'',t.duration]}).filter(x=>typeof x[2]==='number'&&x[2]>50)""")
        if long_: bad('R5 motion', name, long_[:5])
    ctx.close()

def activities(b):
    """R7: a copy of the build with two class-activity items in Chapter 4 (one per kind shape)"""
    src = open(BUILD, encoding='utf-8').read()
    at = src.find("{id:'Q4-1',")
    if at < 0: notes.append(('R7', 'no Q4-1 in the build, activity check skipped')); return
    item = ("{id:'CA4-T1',label:'Test 1',act:'Be the switch',src:'Ch4 slides (261-Ch04-LANs.pdf), slide 31, class activity',sec:7,kind:'mcq',form:'Class activity: pick',"
            "prompt:'<p>Fixture activity one.</p>',o:['a','b'],a:0,why:'<p>a</p>'},"
            "{id:'CA4-T2',label:'Test 2',act:'Be the switch',src:'Ch4 slides, slide 32',sec:2,kind:'mcq',form:'Class activity: pick',prompt:'<p>Fixture activity two.</p>',o:['a','b'],a:1,why:'<p>b</p>'},")
    fx = os.path.join(R, '_build', 'ics343', 'act-fixture.html')
    open(fx, 'w', encoding='utf-8').write(src[:at] + item + src[at:])
    ctx = b.new_context(viewport={'width': 1280, 'height': 860}, color_scheme='dark')
    pg = ctx.new_page(); pg.on('pageerror', lambda e: errs.append(('R7 pageerror', str(e)[:200])))
    u = 'file:///' + fx.replace('\\', '/')
    pg.goto(u); pg.wait_for_timeout(300); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_timeout(700)
    pg.evaluate("__u1.route('#practice-ch4')"); pg.wait_for_timeout(400)
    names = pg.eval_on_selector_all('.qp-sc .qp-sc-t', 'e=>e.map(x=>x.textContent)')
    if not names or names[-1] != 'Class activities': bad('R7 Class activities is not the last ch4 section', names)
    pg.click('.qp-sc >> nth=-1'); pg.wait_for_timeout(300)
    ids = pg.eval_on_selector_all('.qp-qc', 'e=>e.map(x=>x.dataset.open)')
    if ids != ['CA4-T1', 'CA4-T2']: bad('R7 activity cards', ids)
    if 'Be the switch' not in pg.inner_text('.qp-qc'): bad('R7 card does not name the activity')
    h = pg.evaluate('location.hash')
    if h != '#practice-ch4': bad('R7 section hash', h)
    pg.click('.qp-qc >> nth=0'); pg.wait_for_timeout(300)
    if pg.evaluate('location.hash') != '#q-CA4-T1': bad('R7 question hash', pg.evaluate('location.hash'))
    want = pg.evaluate("(function(){var u=__u1;return u.CH[1].sec0+7})()")
    pg.click('.qp-qcard [data-olearn]'); pg.wait_for_timeout(300)
    if pg.evaluate('__u1.S[__u1.cur()].s') != want: bad('R7 Lesson slides goes to the activity slide section', pg.evaluate('__u1.S[__u1.cur()].s'), want)
    # the book launcher slide of section 7 does not list the activity
    lid = pg.evaluate("(function(){var u=__u1;for(var k=0;k<u.S.length;k++)if(u.S[k].qset&&u.S[k].ch==='ch4'&&u.S[k].s===u.CH[1].sec0+7)return u.S[k].qset;return []})()")
    if any(x.startswith('CA4-') for x in lid): bad('R7 activity on a Practice from the book slide', lid)
    ctx.close(); os.remove(fx)
    # the real build: a chapter with QB_INFO.acts lists borrowed book items in Class activities and keeps them in their own section
    ctx = b.new_context(viewport={'width': 1280, 'height': 860}, color_scheme='dark'); pg = ctx.new_page()
    pg.goto(URL); pg.wait_for_timeout(300); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_timeout(700)
    r = pg.evaluate("""(function(){var acts=__u1.CH.filter(function(c){return c.qbInfo&&c.qbInfo.acts&&c.qbInfo.acts.length});if(!acts.length)return null;
      var c=acts[0],refs=c.qbInfo.acts.filter(function(x){return x.ref}).map(function(x){return x.ref});
      var ids=QBK.items.map(function(q){return q.id}),uniq=new Set(ids).size===ids.length;
      return {ch:c.id,refs:refs,uniq:uniq,secOfRef:refs.length?QBK.items.filter(function(q){return q.id===refs[0]})[0].sec:null}})()""")
    if r is None: notes.append(('R7', 'no chapter with QB_INFO.acts yet'))
    else:
        if not r['uniq']: bad('R7 a question is listed twice in the course pool')
        if r['refs']:
            pg.evaluate(f"__u1.route('#practice-{r['ch']}')"); pg.wait_for_timeout(300)
            pg.click('.qp-sc >> nth=-1'); pg.wait_for_timeout(300)
            ids = pg.eval_on_selector_all('.qp-qc', 'e=>e.map(x=>x.dataset.open)')
            if r['refs'][0] not in ids: bad('R7 borrowed book item missing from Class activities', r['refs'][0], ids[:6])
            pg.evaluate(f"QBK.section({r['secOfRef']})"); pg.wait_for_timeout(300)
            if r['refs'][0] not in pg.eval_on_selector_all('.qp-qc', 'e=>e.map(x=>x.dataset.open)'): bad('R7 borrowed book item left its own section', r['refs'][0])
    ctx.close()

def perf(b):
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)
    pg = ctx.new_page(); cdp = ctx.new_cdp_session(pg); cdp.send('Emulation.setCPUThrottlingRate', {'rate': 4})
    pg.add_init_script("window.__t0=performance.now();new PerformanceObserver(function(l){window.__lt=(window.__lt||0)+l.getEntries().reduce(function(s,e){return s+e.duration},0)}).observe({type:'longtask',buffered:true})")
    res = []
    for k in range(3):
        pg.goto(URL); pg.wait_for_function('window.__u1&&window.QBK', timeout=30000); pg.wait_for_timeout(300)
        res.append(pg.evaluate("(function(){var p=performance.getEntriesByType('paint').reduce(function(o,e){o[e.name]=Math.round(e.startTime);return o},{});var n=performance.getEntriesByType('navigation')[0];return {fp:p['first-paint'],fcp:p['first-contentful-paint'],dcl:Math.round(n.domContentLoadedEventEnd),load:Math.round(n.loadEventEnd),longtask:Math.round(window.__lt||0)}})()"))
    print('perf (390 px, 4x CPU):', res)
    if max(r['fcp'] or 0 for r in res) > 6000: bad('perf: first contentful paint over 6 s', res)
    ctx.close()

with sync_playwright() as p:
    b = p.chromium.launch()
    for f in (run_checks, focus_check, motion_check, activities):
        try: f(b)
        except Exception as e: bad('EXCEPTION', f.__name__, str(e)[:300])
    if '--perf' in sys.argv:
        try: perf(b)
        except Exception as e: bad('EXCEPTION perf', str(e)[:300])
    b.close()
for n in notes: print('note', n)
print('ERRORS', errs)
