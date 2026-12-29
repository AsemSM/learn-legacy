"""Round 3 mockups: the live SWE 326 deck (rev + ch11) dressed in SWE 363's final look (course-swe363 + its course.css + ui-palette),
plus v3/r3.css and the v3 reading slide. Nothing in the shared runtime is edited; everything is injected in the browser.
usage: python -P design/redesign-2026-12/v3/tools/r3_shoot.py   (build first: python -P tools/build.py swe326 --only rev,ch11 --out _build/swe326-audit.html)"""
import os, sys
from playwright.sync_api import sync_playwright
V3 = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
R = os.path.abspath(os.path.join(V3, '..', '..', '..'))
URL = 'file:///' + os.path.join(R, '_build', 'swe326-audit.html').replace('\\', '/')
URL363 = 'file:///' + os.path.join(R, '_build', 'swe363', 'index.html').replace('\\', '/')
CSS363 = open(os.path.join(R, 'courses', 'swe363', 'course.css'), encoding='utf-8').read()
R3 = open(os.path.join(V3, 'r3.css'), encoding='utf-8').read()
OUT = os.path.join(V3, 'shots', 'r3'); os.makedirs(OUT, exist_ok=True)
FONTS = 'https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap'
PROSE = '''<div class="r3p">
<p class="r3lede">Structural criteria ignore what the code computes. <span class="r3key"><b>Data flow</b> criteria check that values are created and then used correctly.</span></p>
<ol class="r3beats">
 <li class="r3beat r3done"><div><div class="r3bt">Defs and uses</div><div class="r3bs">A def stores a value of a variable; a use reads it.</div></div></li>
 <li class="r3beat r3now"><div><div class="r3bt">Read them off the graph</div><div class="r3bb">
  <p><span class="r3lk">Node 1</span> runs <span class="r3nt">X = 42</span>; <span class="r3lk r3on">node 5</span> and <span class="r3lk">node 6</span> read X and set Z. So the <span class="r3peekwrap"><span class="r3lk r3on">def</span><span class="r3peek"><b>definition (def)</b>A location where a value for a variable is stored into memory.</span></span> and use sets are:</p>
  <div class="r3disp"><div>def(1) = {X}</div><div>def(5) = def(6) = {Z}</div><div>use(5) = use(6) = {X}</div></div></div></div></li>
 <li class="r3beat r3later"><div><div class="r3bt">du-pairs: a def and a use it can reach</div></div></li>
</ol>
<div class="r3stepper"><span class="r3dots"><i class="r3on"></i><i class="r3on"></i><i></i></span><span>Step 2 of 3</span><b>Next step</b></div></div>'''
FIG = '''<svg class="r3fig" viewBox="0 0 560 330"><defs><marker id="ah3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="r3arrow" d="M0 1 10 5 0 9z"/></marker></defs>
<g marker-end="url(#ah3)"><path class="r3edge" d="M8 165H46" marker-end="url(#ah3)"/><path class="r3edge" d="M88 150 152 104" marker-end="url(#ah3)"/><path class="r3edge" d="M88 180 152 226" marker-end="url(#ah3)"/><path class="r3edge" d="M198 104 262 150" marker-end="url(#ah3)"/><path class="r3edge" d="M198 226 262 180" marker-end="url(#ah3)"/><path class="r3edge" d="M308 150 372 104" marker-end="url(#ah3)"/><path class="r3edge" d="M308 180 372 226" marker-end="url(#ah3)"/><path class="r3edge" d="M418 104 482 150" marker-end="url(#ah3)"/><path class="r3edge" d="M418 226 482 180" marker-end="url(#ah3)"/></g>
<circle class="r3node r3d" cx="68" cy="165" r="21"/><text class="r3nid" x="68" y="171" text-anchor="middle">1</text>
<circle class="r3node" cx="175" cy="90" r="21"/><text class="r3nid" x="175" y="96" text-anchor="middle">2</text>
<circle class="r3node" cx="175" cy="240" r="21"/><text class="r3nid" x="175" y="246" text-anchor="middle">3</text>
<circle class="r3node" cx="285" cy="165" r="21"/><text class="r3nid" x="285" y="171" text-anchor="middle">4</text>
<circle class="r3halo" cx="395" cy="90" r="27"/><circle class="r3node r3u" cx="395" cy="90" r="21"/><text class="r3nid" x="395" y="96" text-anchor="middle">5</text>
<circle class="r3node r3u" cx="395" cy="240" r="21"/><text class="r3nid" x="395" y="246" text-anchor="middle">6</text>
<circle class="r3node" cx="505" cy="165" r="21"/><circle class="r3node" cx="505" cy="165" r="16" style="fill:none"/><text class="r3nid" x="505" y="171" text-anchor="middle">7</text>
<text class="r3stmt" x="68" y="214" text-anchor="middle">X = 42</text><text class="r3du r3d" x="68" y="236" text-anchor="middle">def X</text>
<text class="r3stmt" x="395" y="40" text-anchor="middle">Z = X*2</text><text class="r3du r3u" x="395" y="60" text-anchor="middle">use X, def Z</text>
<text class="r3stmt" x="395" y="290" text-anchor="middle">Z = X-8</text><text class="r3du r3u" x="395" y="310" text-anchor="middle">use X, def Z</text></svg>
<p class="r3cap">Hover a dotted term to light its node. Solid ring: def of X. Dashed ring: use of X.</p>'''
# chapter-card glyphs for SWE 326, drawn like SWE 363's (line art, currentColor, 78 x 54)
GLYPH = {
 'rev': '<svg class="u1-cc-g" viewBox="0 0 78 54" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="9" cy="27" r="5"/><circle cx="33" cy="11" r="5"/><circle cx="33" cy="43" r="5"/><circle cx="57" cy="27" r="5"/><circle cx="71" cy="27" r="3.5"/><path d="M13 24l15-10M13 30l15 10M38 13l15 11M38 41l15-11M62 27h5"/></svg>',
 'ch11': '<svg class="u1-cc-g" viewBox="0 0 78 54" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="4" y="4" width="70" height="46" rx="3"/><path d="M4 16h70M22 4v46M40 4v46M58 4v46" opacity=".6"/><g fill="currentColor" stroke="none" font-size="9" font-family="monospace" text-anchor="middle"><text x="13" y="13">a</text><text x="31" y="13">b</text><text x="49" y="13">p</text><text x="13" y="28">T</text><text x="31" y="28">T</text><text x="49" y="28">T</text><text x="13" y="40">T</text><text x="31" y="40">F</text><text x="49" y="40">F</text></g></svg>'}
LOOKS = [('paper', 'classic', 'light'), ('night', 'classic', 'dark'), ('liquid', 'aglass', 'dark'), ('work', 'work', 'dark')]
def dress(pg, pal, theme):
    pg.evaluate("""([css,r3,fonts,pal,theme])=>{var h=document.documentElement;h.classList.add('course-swe363');h.classList.remove('look-ink');h.setAttribute('data-theme',theme);
      var l=document.createElement('link');l.rel='stylesheet';l.href=fonts;document.head.appendChild(l);
      var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);var t=document.createElement('style');t.textContent=r3;document.head.appendChild(t);
      var p=document.getElementById('palBtn');if(p){p.value=pal;p.dispatchEvent(new Event('change',{bubbles:true}))}}""", [CSS363, R3, FONTS, pal, theme])
    pg.wait_for_timeout(500)
def slide(pg):
    pg.evaluate("document.getElementById('course')&&(document.getElementById('course').hidden=true);__u1.go(44)"); pg.wait_for_timeout(500)
    pg.evaluate("""([prose,fig])=>{var p=document.querySelector('#slide .card .body p');var col=p.parentElement;var rem=document.querySelector('#slide .remember');
      [...col.children].forEach(c=>{if(!c.classList.contains('remember')&&!(rem&&rem.contains(c))&&c.textContent.trim()!=='Remember'&&!c.contains(rem))c.remove()});
      col.insertAdjacentHTML('afterbegin',prose);var pn=document.querySelector('#slide .panel');if(pn){pn.innerHTML=fig;
        if(innerWidth>760&&rem){var box=document.createElement('div');box.className='r3rem';box.appendChild(rem);pn.appendChild(box)}}}""", [PROSE, FIG])
    pg.wait_for_timeout(300)
def home(pg):
    pg.evaluate("location.hash='#home'"); pg.wait_for_timeout(700)
    pg.evaluate("""(g)=>{document.querySelectorAll('.u1-cc').forEach((c,i)=>{var hd=c.querySelector('.u1-cc-hd');if(hd&&!hd.querySelector('.u1-cc-g'))hd.insertAdjacentHTML('beforeend',i==0?g.rev:g.ch11)})}""", GLYPH)
    pg.wait_for_timeout(200)
with sync_playwright() as pw:
    b = pw.chromium.launch()
    for W, H, sz in ((1600, 900, 'd'), (390, 844, 'm')):
        for name, pal, theme in LOOKS:
            pg = b.new_page(viewport={'width': W, 'height': H}, color_scheme=theme)
            pg.goto(URL); pg.wait_for_timeout(1300); dress(pg, pal, theme)
            slide(pg); pg.wait_for_timeout(600); pg.screenshot(path=os.path.join(OUT, f'reading-{sz}-{name}.png'))
            home(pg); pg.screenshot(path=os.path.join(OUT, f'home-{sz}-{name}.png'))
            if sz == 'd':
                pg.evaluate("document.querySelector('#course').scrollTop=360;window.scrollTo(0,360)"); pg.wait_for_timeout(300)
                pg.screenshot(path=os.path.join(OUT, f'home2-{sz}-{name}.png'))
            pg.evaluate("location.hash='#practice-rev'"); pg.wait_for_timeout(700); pg.screenshot(path=os.path.join(OUT, f'practice-{sz}-{name}.png'))
            pg.evaluate("location.hash='#practice'"); pg.wait_for_timeout(700)
            pg.evaluate("var e=document.querySelector('.qp-bks');e&&e.scrollIntoView()"); pg.wait_for_timeout(300)
            pg.screenshot(path=os.path.join(OUT, f'psets-{sz}-{name}.png'))
            pg.close()
    # SWE 363 final, fresh build, same looks, for the side by side
    for W, H, sz in ((1600, 900, 'd'), (390, 844, 'm')):
        for name, pal, theme in LOOKS:
            pg = b.new_page(viewport={'width': W, 'height': H}, color_scheme=theme); pg.goto(URL363); pg.wait_for_timeout(1500)
            pg.evaluate("([pal,theme])=>{document.documentElement.setAttribute('data-theme',theme);var p=document.getElementById('palBtn');p.value=pal;p.dispatchEvent(new Event('change',{bubbles:true}))}", [pal, theme]); pg.wait_for_timeout(400)
            pg.evaluate("document.getElementById('course')&&(document.getElementById('course').hidden=true);__u1.go(40)"); pg.wait_for_timeout(600)
            pg.screenshot(path=os.path.join(OUT, f'363-reading-{sz}-{name}.png'))
            pg.evaluate("location.hash='#home'"); pg.wait_for_timeout(700); pg.screenshot(path=os.path.join(OUT, f'363-home-{sz}-{name}.png'))
            pg.evaluate("location.hash='#practice'"); pg.wait_for_timeout(700); pg.screenshot(path=os.path.join(OUT, f'363-practice-{sz}-{name}.png'))
            pg.close()
# check: in the glass look every visible floating surface must have a real backdrop blur and a see-through fill
FLOAT = '.r3peek,#tutor,.toast,.rail-tip,.try-cue,.qp-mk-dlg,.qp-mk-sheet,[role=tooltip],[role=menu],[role=dialog]'
with sync_playwright() as pw:
    b = pw.chromium.launch(); pg = b.new_page(viewport={'width': 1600, 'height': 900}, color_scheme='dark')
    pg.goto(URL); pg.wait_for_timeout(1300); dress(pg, 'aglass', 'dark'); slide(pg)
    t = pg.query_selector('#tutorBtn')
    if t: t.click(); pg.wait_for_timeout(600)
    bad = pg.evaluate('''(sel)=>[...document.querySelectorAll(sel)].filter(e=>e.offsetWidth>40&&e.offsetHeight>20&&getComputedStyle(e).visibility!=='hidden').map(e=>{var c=getComputedStyle(e);
        var m=(c.backgroundColor.match(/[\d.]+/g)||[]).map(Number);var a=m.length>3?m[3]:(m.length?1:0);
        var ok=/blur\(/.test(c.backdropFilter||c.webkitBackdropFilter||'')&&a<.8;return ok?null:(e.tagName+(e.id?'#'+e.id:'')+'.'+e.className+' backdrop='+c.backdropFilter+' fill-alpha='+a)}).filter(Boolean)''', FLOAT)
    print('FLOATING GLASS ERRORS', bad)
    if bad: sys.exit(1)
print('done', OUT)
