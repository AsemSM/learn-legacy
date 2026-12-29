"""Redesign checks (design/redesign-2026-12/PLAN.md): must print  ERRORS [].
usage: python -P tests/test_ink.py <course>   (build it first; reads _build/<course>/index.html)
Walks home, Practice, a question, and every 6th slide, light and dark, at 1600x900 and 390x844, with the network blocked.
  R8  reading text: numbers use lining figures; in "look":"ink" courses, Literata is inline (no web request needed), else a note
  R9  every visible input, select and textarea has a boundary of at least 3:1 against what is behind it (WCAG 1.4.11)
  R11 visible text under 14 px reaches APCA Lc 55 or more against its background (small labels, counts, captions)
  R12 no tracked capitals in the chrome except the KEY marker (RULES.md rule 3)"""
import os, sys, json
sys.stdout.reconfigure(encoding='utf-8', errors='replace')
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
course = (sys.argv[1:] or ['swe363'])[0]
URL = 'file:///' + os.path.abspath(os.path.join(R, '_build', course, 'index.html')).replace('\\', '/')
LIB = r'''
window.__ink=(function(){
 function rgb(s){var m=s.match(/[\d.]+/g);if(!m)return null;var v=m.map(Number);if(/color\(srgb/.test(s))v=[v[0]*255,v[1]*255,v[2]*255,v.length>3?v[3]:1];return [v[0],v[1],v[2],v.length>3?v[3]:1]}
 function bgOf(e){var stack=[];for(var q=e;q;q=q.parentElement){var c=rgb(getComputedStyle(q).backgroundColor);if(c&&c[3]>0){stack.push(c);if(c[3]>=.99)break}}
   var out=[255,255,255];if(document.documentElement.getAttribute('data-theme')==='dark'||matchMedia('(prefers-color-scheme: dark)').matches&&document.documentElement.getAttribute('data-theme')!=='light'){var b=rgb(getComputedStyle(document.body).backgroundColor);if(b&&b[3]>0)out=b.slice(0,3)}
   for(var i=stack.length-1;i>=0;i--){var c=stack[i];out=[0,1,2].map(function(k){return c[k]*c[3]+out[k]*(1-c[3])})}return out}
 function mix(c,b){return [0,1,2].map(function(k){return c[k]*c[3]+b[k]*(1-c[3])})}
 function L(c){return c.map(function(v){v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)}).reduce(function(a,v,i){return a+v*[.2126,.7152,.0722][i]},0)}
 function wcag(a,b){var x=L(a),y=L(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
 function apca(t,b){function Y(c){return Math.pow(c[0]/255,2.4)*.2126729+Math.pow(c[1]/255,2.4)*.7151522+Math.pow(c[2]/255,2.4)*.072175}function cl(y){return y<.022?y+Math.pow(.022-y,1.414):y}
   var yt=cl(Y(t)),yb=cl(Y(b));if(Math.abs(yb-yt)<.0005)return 0;var s;if(yb>yt){s=(Math.pow(yb,.56)-Math.pow(yt,.57))*1.14;return s<.1?0:(s-.027)*100}s=(Math.pow(yb,.65)-Math.pow(yt,.62))*1.14;return s>-.1?0:(s+.027)*100}
 function vis(e){var r=e.getBoundingClientRect();if(r.width<2||r.height<2||r.bottom<0||r.top>innerHeight)return false;var c=getComputedStyle(e);return c.visibility!=='hidden'&&c.display!=='none'&&+c.opacity>0.5}
 function nm(e){return e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(typeof e.className==='string'&&e.className?'.'+e.className.trim().split(/\s+/).slice(0,2).join('.'):'')}
 return {run:function(){var out=[];
  document.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=hidden]),select,textarea').forEach(function(e){if(!vis(e))return;var c=getComputedStyle(e);if(c.position==='absolute')return;/* an editor's input layer over its code view: the view is the boundary */var w=parseFloat(c.borderTopWidth);var bg=bgOf(e.parentElement||e);
    if(w<1&&e.parentElement&&parseFloat(getComputedStyle(e.parentElement).borderTopWidth)>=1&&e.parentElement.getBoundingClientRect().height<e.getBoundingClientRect().height+24){e=e.parentElement;c=getComputedStyle(e);w=1;bg=bgOf(e.parentElement||e)}
    if(w<1){var own=rgb(c.backgroundColor);if(own&&own[3]>0&&wcag(mix(own,bg),bg)>=3)return;out.push('R9 '+nm(e)+' has no visible boundary');return}
    var bc=rgb(c.borderTopColor);if(bc[3]===0){var m=c.boxShadow.match(/(rgba?\([^)]*\)|color\([^)]*\))\s+0px\s+0px\s+0px\s+(1|1\.5|2)px(?!\s*inset)/);if(m)bc=rgb(m[1])}var r=wcag(mix(bc,bg),bg);if(r<3)out.push('R9 '+nm(e)+' boundary '+r.toFixed(2)+':1')});
  var seen=0;document.querySelectorAll('body *').forEach(function(e){if(seen>400||e.closest('svg,pre,code,.qb-key,mark,[aria-hidden=true]'))return;var t=[].some.call(e.childNodes,function(n){return n.nodeType===3&&n.textContent.trim().length>1});if(!t||!vis(e))return;seen++;
    var c=getComputedStyle(e),fs=parseFloat(c.fontSize);
    if(c.textTransform==='uppercase'&&parseFloat(c.letterSpacing)>0)out.push('R12 '+nm(e)+' tracked capitals "'+e.textContent.trim().slice(0,24)+'"');
    var img=false;for(var q=e;q&&q!==document.body;q=q.parentElement){if(getComputedStyle(q).backgroundImage!=='none'){img=true;break}}
    if(fs<14&&!img){var col=rgb(c.color);var bg=bgOf(e);var lc=Math.abs(apca(mix(col,bg),bg));if(lc<55)out.push('R11 '+nm(e)+' '+fs+'px Lc '+lc.toFixed(1)+' "'+e.textContent.trim().slice(0,24)+'"')}});
  var p=document.querySelector('#slide .card .body p');if(p&&vis(p)&&!/lining-nums/.test(getComputedStyle(p).fontVariantNumeric))out.push('R8 slide prose numerals are not lining');
  return out}}})();'''
errs, notes = [], []
with sync_playwright() as pw:
    b = pw.chromium.launch()
    for W, H in ((1600, 900), (390, 844)):
        for th in ('light', 'dark'):
            pg = b.new_page(viewport={'width': W, 'height': H}, color_scheme=th)
            webreq = []
            pg.route('http*://**', lambda r: (webreq.append(r.request.url), r.abort()))
            pg.goto(URL); pg.wait_for_timeout(900); pg.add_script_tag(content=LIB)
            ink = pg.evaluate("document.documentElement.classList.contains('look-ink')")
            if W == 1600 and th == 'light':
                faces = pg.evaluate("[...document.fonts].filter(f=>/Literata/.test(f.family)&&f.status!=='error').length")
                if ink and any('Literata' in u for u in webreq): notes.append('R8 Literata still comes from the web (not inlined yet): ' + str(len(webreq)) + ' blocked requests')
            S = pg.evaluate('__u1.S.length')
            views = [('home', "location.hash='#home'"), ('practice', "location.hash='#practice'")]
            q = pg.evaluate("((window.__qbItems||[])[0]||{}).id||''")
            if q: views.append(('question', f"location.hash='#q-{q}'"))
            views += [(f'slide {k}', f"location.hash='';document.getElementById('course')&&(document.getElementById('course').hidden=true);__u1.go({k})") for k in range(0, S, 6)]
            for name, js in views:
                pg.evaluate(js); pg.wait_for_timeout(250)
                pg.evaluate("document.body&&document.body.classList.remove('practice')") if name.startswith('slide') else None
                for m in pg.evaluate('__ink.run()'): errs.append((f'{W}x{H} {th}', name, m))
            pg.close()
    b.close()
uniq = []
for e in errs:
    if (e[0], e[2]) not in [(u[0], u[2]) for u in uniq]: uniq.append(e)
for e in uniq: print(*e)
for n in sorted(set(notes)): print('NOTE', n)
print('ERRORS', json.dumps([list(e) for e in uniq][:60]) if uniq else '[]')
