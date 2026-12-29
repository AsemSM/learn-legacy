"""Layout scan of every slide: must print  ERRORS [].
usage: python -P tests/test_layout.py <course | path/to/deck.html> [--only ch4,ch6] [--sizes 1600x900,1180x800,390x844]
  A course name reads _build/<course>/index.html (build it first). For every slide at every size:
  - stack: two visible items placed in the same right-column grid cell of the wide layout (the bug where a caption or a
    second code block was drawn on top of a table or a terminal), or any two block-level siblings in the slide whose boxes
    intersect (both static or relative, not inside an SVG)
  - clip: text cut by overflow:hidden (content taller or wider than its box by more than 2 px) where no scroll is offered
  - past: an element whose right edge passes the viewport and is not inside a box that scrolls or clips it
  Inline text (code tokens wrapping), absolutely positioned layers and SVG internals are ignored on purpose."""
import os, sys, json
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
args = sys.argv[1:]
tgt = next((a for a in args if not a.startswith('-') and (args.index(a) == 0 or not args[args.index(a) - 1].startswith('--'))), 'swe363')
def opt(name, d):
    return args[args.index(name) + 1] if name in args else d
ONLY = [x for x in opt('--only', '').split(',') if x]
SIZES = [tuple(map(int, s.split('x'))) for s in opt('--sizes', '1600x900,1180x800,390x844').split(',')]
OUT = tgt if tgt.endswith('.html') else os.path.join(R, '_build', tgt, 'index.html')
URL = 'file:///' + os.path.abspath(OUT).replace('\\', '/')

SCAN = r'''(vw)=>{
 var sl=document.getElementById('slide'),out=[];if(!sl)return out;
 function vis(e){var r=e.getBoundingClientRect();if(r.width<2||r.height<2)return null;var c=getComputedStyle(e);if(c.visibility==='hidden'||c.display==='none'||+c.opacity===0)return null;return r}
 function nm(e){var c=(typeof e.className==='string'?e.className:'').trim().split(/\s+/).slice(0,2).join('.');return e.tagName.toLowerCase()+(c?'.'+c:'')+(e.id?'#'+e.id:'')}
 function hit(p,q){return Math.min(p.right,q.right)-Math.max(p.left,q.left)>4&&Math.min(p.bottom,q.bottom)-Math.max(p.top,q.top)>4}
 var BLOCK=/^(block|flex|grid|table|list-item|flow-root)$/;
 // 1. several slide children in the same grid cell (wide layout right column)
 var cells={};[].forEach.call(sl.children,function(e){var r=vis(e);if(!r)return;var c=getComputedStyle(e);if(c.position==='absolute'||c.position==='fixed')return;
   if(c.gridRowStart!=='auto'){var k=c.gridColumnStart+'/'+c.gridRowStart;(cells[k]=cells[k]||[]).push(e)}});
 Object.keys(cells).forEach(function(k){var l=cells[k];if(l.length>1)out.push('stack: '+l.map(nm).join(' + ')+' share grid cell '+k)});
 // 2. block siblings that intersect
 var all=sl.querySelectorAll('*');
 for(var i=0;i<all.length;i++){var p=all[i];if(p.closest('svg'))continue;var kids=[].filter.call(p.children,function(e){if(e.closest('svg'))return false;var c=getComputedStyle(e);return BLOCK.test(c.display)&&(c.position==='static'||c.position==='relative'||c.position==='sticky')&&c.float==='none'});
   if(kids.length<2)continue;var rs=kids.map(vis);
   for(var a=0;a<kids.length;a++)for(var b=a+1;b<kids.length;b++)if(rs[a]&&rs[b]&&hit(rs[a],rs[b])){var ca=getComputedStyle(p).display;if(ca==='grid'&&getComputedStyle(kids[a]).gridArea===getComputedStyle(kids[b]).gridArea&&p===sl)continue;out.push('overlap: '+nm(kids[a])+' x '+nm(kids[b])+' in '+nm(p))}}
 // 3. clipped text and 4. past the viewport
 for(var j=0;j<all.length;j++){var e=all[j];if(e.closest('svg'))continue;var r=vis(e);if(!r)continue;var c=getComputedStyle(e);
   if((c.overflowX==='hidden'||c.overflowY==='hidden'||c.overflow==='clip')&&e.textContent.trim()&&c.textOverflow!=='ellipsis'&&!/clamp/.test(c.webkitLineClamp+'')&&(c.webkitLineClamp==='none'||!c.webkitLineClamp)){
     if((c.overflowY==='hidden'&&e.scrollHeight>e.clientHeight+2)||(c.overflowX==='hidden'&&e.scrollWidth>e.clientWidth+2))out.push('clip: '+nm(e)+' '+e.scrollWidth+'x'+e.scrollHeight+' in '+e.clientWidth+'x'+e.clientHeight)}
   if(r.right>vw+1){var q=e.parentElement,held=false;while(q&&q!==document.body){var o=getComputedStyle(q);if(/auto|scroll|hidden|clip/.test(o.overflowX)){held=true;break}q=q.parentElement}if(!held)out.push('past: '+nm(e)+' right '+Math.round(r.right))}}
 return out.filter(function(x,n,a){return a.indexOf(x)===n}).slice(0,8)}'''

errs = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for (W, H) in SIZES:
        pg = b.new_page(viewport={'width': W, 'height': H}); pg.goto(URL); pg.wait_for_timeout(800)
        S = pg.evaluate('__u1.S.map(function(s){return [s.ch,s.id]})')
        for k, (ch, sid) in enumerate(S):
            if ONLY and ch not in ONLY: continue
            pg.evaluate('k=>__u1.go(k)', k); pg.wait_for_timeout(120)
            for m in pg.evaluate(SCAN, W): errs.append((f'{W}x{H}', f'{ch}:{sid}', m))
        pg.close()
    b.close()
for e in errs: print(*e)
print('ERRORS', json.dumps([list(e) for e in errs][:40]) if errs else '[]')
