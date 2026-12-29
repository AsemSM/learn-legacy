/* ===================== FIGURE KIT (design/figures.js) =====================
   Teaching figures, drawn like a textbook, not like the app's UI. Rules: design/visuals/VISUAL-LANGUAGE.md.
   - Self-contained: injects its own CSS once (figure tokens --fk-*, separate from the app's UI tokens).
   - Complete first: every figure opens on its finished, labelled state. Motion only runs on "Play it".
   - Exposes one global, window.FIGK. Chapter widgets use it inside their AFTER hooks.
   Include once in the page script, before the chapters (tools/build.py order list). */
(function(G){
'use strict';
if(!G||G.FIGK)return;
var D=G.document;
var CSS=[
/* tokens: light */
':root{--fk-ink:#1d2127;--fk-ink2:#5c6470;--fk-hair:#c7ccd4;--fk-paper:var(--bg,#fff);',
'--fk-a:#2d6593;--fk-a-fill:rgba(45,101,147,.15);--fk-b:#9c6a06;--fk-b-fill:rgba(156,106,6,.15);',
'--fk-hit:#c0391f;--fk-hit-fill:rgba(192,57,31,.14);--fk-ok:#2b7149;--fk-ok-fill:rgba(43,113,73,.12);',
'--fk-mark:rgba(240,184,60,.5);--fk-domain:#b83d72;--fk-domain-fill:rgba(184,61,114,.07);',
'--fk-f-label:var(--f-ui,"Source Sans 3","Segoe UI",system-ui,sans-serif);--fk-f-note:var(--f-read,"Literata",Georgia,serif);--fk-f-mono:var(--f-mono,"IBM Plex Mono",ui-monospace,Consolas,monospace)}',
/* tokens: dark (same switch as lesson.css) */
':root[data-theme="dark"]{--fk-ink:#e4e7eb;--fk-ink2:#a5adb9;--fk-hair:#3b4048;--fk-a:#8fbbe3;--fk-a-fill:rgba(143,187,227,.17);--fk-b:#e2b24e;--fk-b-fill:rgba(226,178,78,.16);--fk-hit:#f08068;--fk-hit-fill:rgba(240,128,104,.18);--fk-ok:#7cc39a;--fk-ok-fill:rgba(124,195,154,.14);--fk-mark:rgba(226,178,78,.34);--fk-domain:#e88cb4;--fk-domain-fill:rgba(232,140,180,.08)}',
'@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--fk-ink:#e4e7eb;--fk-ink2:#a5adb9;--fk-hair:#3b4048;--fk-a:#8fbbe3;--fk-a-fill:rgba(143,187,227,.17);--fk-b:#e2b24e;--fk-b-fill:rgba(226,178,78,.16);--fk-hit:#f08068;--fk-hit-fill:rgba(240,128,104,.18);--fk-ok:#7cc39a;--fk-ok-fill:rgba(124,195,154,.14);--fk-mark:rgba(226,178,78,.34);--fk-domain:#e88cb4;--fk-domain-fill:rgba(232,140,180,.08)}}',
/* the engine wraps every model in a .panel card; a figure sits on the page instead */
'.panel.fk-bare{background:none!important;border:0!important;box-shadow:none!important;padding:0!important;border-radius:0!important}',
/* the figure */
'.fk{margin:22px 0 6px;color:var(--fk-ink)}',
'.fk svg{display:block;width:100%;height:auto;max-width:var(--fk-max,560px);margin:0 auto;overflow:visible;touch-action:pan-y}',
'.fk svg text{font-family:var(--fk-f-label);fill:var(--fk-ink);font-size:15px;font-variant-numeric:tabular-nums}',
'.fk svg .s{font-size:13.5px;fill:var(--fk-ink2)}',
'.fk svg .b{font-weight:700}',
'.fk svg .big{font-size:20px;font-weight:600}',
'.fk svg .mono{font-family:var(--fk-f-mono)}',
'.fk svg .n{font-family:var(--fk-f-note);font-style:italic;font-size:15px;fill:var(--fk-ink)}',
'.fk svg .ko{paint-order:stroke;stroke:var(--fk-paper);stroke-width:5px;stroke-linejoin:round}',
'.fk svg .ink{stroke:var(--fk-ink);stroke-width:1.5;fill:none}',
'.fk svg .hair{stroke:var(--fk-hair);stroke-width:1;fill:none}',
'.fk svg .lead{stroke:var(--fk-ink2);stroke-width:1;fill:none}',
'.fk svg .dev{fill:var(--fk-paper);stroke:var(--fk-ink);stroke-width:1.5}',
'.fk svg .cell{fill:none;stroke:var(--fk-ink2);stroke-width:1}',
'.fk svg .grab{cursor:grab}.fk svg .grab:active{cursor:grabbing}',
'.fk :focus-visible{outline:2px solid var(--fk-a);outline-offset:3px;border-radius:2px}',
'@media (max-width:520px){.fk svg text{font-size:18px}.fk svg .s{font-size:16.5px}.fk svg .n{font-size:17px}.fk svg .big{font-size:22px}}',
/* caption: the one idea, then the professor's slide */
'.fk figcaption{max-width:var(--fk-max,560px);margin:12px auto 0;font:400 16px/1.5 var(--fk-f-note);color:var(--fk-ink)}',
'.fk figcaption .src{display:block;margin-top:4px;font:400 13.5px/1.45 var(--fk-f-label);color:var(--fk-ink2)}',
'.fk .replay{display:inline-flex;align-items:center;gap:6px;margin:0 0 0 10px;padding:0 2px;min-height:44px;border:0;background:none;color:var(--fk-ink2);font:600 14.5px var(--fk-f-label);cursor:pointer;text-decoration:underline;text-underline-offset:3px;text-decoration-color:var(--fk-hair);vertical-align:middle}',
'.fk .replay:hover{color:var(--fk-ink)}',
'.fk .replay svg{width:15px;height:15px;display:inline;margin:0}',
'.fk ol.beats{max-width:var(--fk-max,560px);margin:10px auto 0;padding-left:22px;font:400 15.5px/1.5 var(--fk-f-note);color:var(--fk-ink)}',
'.fk ol.beats li{opacity:1;transition:opacity .3s ease-out;margin:2px 0}',
'.fk.playing ol.beats li{opacity:.45}.fk.playing ol.beats li.on{opacity:1}',
/* small multiples: 2 to 6 panels side by side; a tappable panel replays its own state */
'.fk .sm{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;max-width:var(--fk-max,560px);margin:16px auto 0}',
'@media (min-width:640px){.fk .sm.c4{grid-template-columns:repeat(4,minmax(0,1fr))}.fk .sm.c3{grid-template-columns:repeat(3,minmax(0,1fr))}}',
'.fk .sm.c3{grid-template-columns:repeat(3,minmax(0,1fr))}@media (max-width:520px){.fk .sm.c3{grid-template-columns:1fr}}',
'.fk .sm>*{box-sizing:border-box;display:block;min-width:0;padding:10px 10px 12px;border:1px solid var(--fk-hair);color:var(--fk-ink);font:400 14.5px/1.4 var(--fk-f-label);text-align:left;background:none;transition:opacity .3s ease-out}',
'.fk .sm>button{all:unset;box-sizing:border-box;display:block;min-width:0;padding:10px 10px 12px;border:1px solid var(--fk-hair);color:var(--fk-ink);font:400 14.5px/1.4 var(--fk-f-label);cursor:pointer;transition:opacity .3s ease-out}',
'.fk .sm>button:hover{border-color:var(--fk-ink2)}',
'.fk .sm>button:focus-visible{outline:2px solid var(--fk-a);outline-offset:2px}',
'.fk .sm .hd{font-weight:700;font-size:15.5px;font-variant-numeric:tabular-nums}',
'.fk .sm .hd span{color:var(--fk-ink2);font-weight:400;margin-right:6px}',
'.fk .sm .vd{margin:4px 0 8px;font-weight:700}.fk .sm .vd.hit{color:var(--fk-hit)}.fk .sm .vd.ok{color:var(--fk-ok)}',
'.fk .sm .vd small{display:block;font-weight:400;color:var(--fk-ink2);font-size:13.5px}',
'.fk .sm .fk-nb{border-top:1px solid var(--fk-hair);padding-top:6px}',
'.fk .sm .fk-nb div{padding:3px 4px;font-variant-numeric:tabular-nums}',
'.fk .sm .fk-nb div.new{background:var(--fk-mark)}',
'.fk .sm .fk-nb div.empty{border-bottom:1px dashed var(--fk-hair);height:1.4em;padding:3px 0 0}',
'.fk .sm .dim{opacity:.38}.fk .sm>.dim{opacity:.38}',
'.fk .sm svg{max-width:100%;margin:6px 0 0}',
/* a figure table (the professor's table, set like a book table, not a UI table) */
'.fk table.fkt{border-collapse:collapse;margin:14px auto 0;font:400 15px/1.4 var(--fk-f-label);font-variant-numeric:tabular-nums;color:var(--fk-ink)}',
'.fk table.fkt th,.fk table.fkt td{padding:6px 10px;border-bottom:1px solid var(--fk-hair);text-align:left;vertical-align:top}',
'.fk table.fkt th{font-weight:700;border-bottom-color:var(--fk-ink2)}',
'.fk table.fkt .hi{background:var(--fk-mark)}',
'.fk table.fkt.tight th,.fk table.fkt.tight td{padding:3px 8px}.fk table.fkt.tight caption{padding:8px 0 2px!important}',
'.fk .fkt-wrap{overflow-x:auto;max-width:100%}',
'@media (prefers-reduced-motion:reduce){.fk ol.beats li,.fk .sm>*{transition:none}}',
/* count-annotated bit grid (FIGK.bitGrid): rows of bits, a count beside each row and under each column, flipped bits outlined,
   failing rows and columns tinted. Teaching system piece (design/teaching/TEACHING-SYSTEM.md); HTML, so it reads on any width. */
'.fk .fk-bgw{overflow-x:auto;max-width:100%;display:flex;justify-content:center}',
'.fk table.fk-bg{border-collapse:separate;border-spacing:3px;font-family:var(--fk-f-mono);color:var(--fk-ink);margin:0 auto}',
'.fk table.fk-bg td,.fk table.fk-bg th{border:0;padding:0}',
'.fk table.fk-bg td.b{width:32px;height:32px;text-align:center;vertical-align:middle;border:1px solid var(--fk-hair);font-size:15.5px;font-variant-numeric:tabular-nums}',
'.fk table.fk-bg td.pc{border-left:2.5px solid var(--fk-ink2)}',
'.fk table.fk-bg td.new{background:var(--fk-b-fill);color:var(--fk-b);font-weight:700}',
'.fk table.fk-bg td.hit{background:var(--fk-hit-fill)}',
'.fk table.fk-bg td.flip{outline:2px solid var(--fk-hit);outline-offset:-2px;color:var(--fk-hit);font-weight:700}',
'.fk table.fk-bg tr.sep td.b{border-top:2.5px solid var(--fk-ink2)}',
'.fk table.fk-bg th.rl{font:500 13.5px var(--fk-f-label);color:var(--fk-ink2);text-align:right;padding-right:10px;white-space:nowrap}',
'.fk table.fk-bg th.ch{font:500 12.5px var(--fk-f-label);color:var(--fk-ink2);height:20px}',
'.fk table.fk-bg td.cnt{font:400 14px var(--fk-f-label);color:var(--fk-ink2);padding-left:10px;white-space:nowrap}',
'.fk table.fk-bg td.cnt b{color:var(--fk-hit);font-weight:600}',
'.fk table.fk-bg td.cc{font:500 14px var(--fk-f-label);color:var(--fk-a);text-align:center;height:24px}',
'.fk table.fk-bg td.cc.hit{color:var(--fk-hit);font-weight:700;background:none}',
'@media (max-width:520px){.fk table.fk-bg td.b{width:25px;height:27px;font-size:14px}}'
].join('\n');

function css(){if(!D||!D.head||D.getElementById('fk-css'))return;var s=D.createElement('style');s.id='fk-css';s.textContent=CSS;D.head.appendChild(s)}

var NS='http://www.w3.org/2000/svg';
function motion(){return !(G.matchMedia&&G.matchMedia('(prefers-reduced-motion: reduce)').matches)}
function el(tag,attrs,parent){var e=D.createElementNS(NS,tag);for(var k in attrs)if(attrs[k]!=null)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e}
/* text: str may contain \n for several lines (line height lh) */
function text(parent,x,y,str,cls,anchor,lh){var t=el('text',{x:x,y:y},parent);if(cls)t.setAttribute('class',cls);if(anchor)t.setAttribute('text-anchor',anchor);
  var parts=String(str).split('\n');if(parts.length===1)t.textContent=parts[0];else parts.forEach(function(p,i){var s=el('tspan',{x:x,dy:i?(lh||19):0},t);s.textContent=p});return t}
/* text with a subscript: sub(g, x, y, 'W', '2N', cls, anchor, tail) draws W with 2N lowered, then tail */
function sub(g,x,y,base,s,cls,anchor,tail){var t=el('text',{x:x,y:y},g);if(cls)t.setAttribute('class',cls);if(anchor)t.setAttribute('text-anchor',anchor);
  var a=el('tspan',{},t);a.textContent=base;var b=el('tspan',{dy:4,'font-size':'0.72em'},t);b.textContent=s;if(tail){var c=el('tspan',{dy:-4},t);c.textContent=tail}return t}
function pt(svg,ev){var p=svg.createSVGPoint();p.x=ev.clientX;p.y=ev.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())}
function playButton(label){var b=D.createElement('button');b.type='button';b.className='replay';
  b.innerHTML='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.2 8a4.8 4.8 0 1 0 1.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M4.4 1.8v3.1H1.3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span></span>';
  b.querySelector('span').textContent=label||'Play it';return b}
/* run a timeline for `total` seconds calling tick(t); stops by itself when the host leaves the page */
function run(total,tick,done,host){var t0=null,raf=0,live=true;function f(ts){if(!live)return;if(host&&!host.isConnected){live=false;return}if(t0===null)t0=ts;var t=Math.min((ts-t0)/1000,total);tick(t);if(t<total)raf=G.requestAnimationFrame(f);else{live=false;if(done)done()}}
  raf=G.requestAnimationFrame(f);return function(){live=false;G.cancelAnimationFrame(raf)}}
function easeOut(x){return 1-Math.pow(1-x,3)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* figure(host, {viewBox, max, title, desc, caption(html), src(text), beats:[html], label})
   Builds <figure class="fk"> in host and removes the app's card around it. Returns {fig, svg, cap, beats, play(label, fn)} */
var FID=0;
function figure(host,o){css();o=o||{};var id='fk'+(++FID);
  var p=host.closest&&host.closest('.panel');if(p)p.classList.add('fk-bare');
  var h='<figure class="fk" style="--fk-max:'+(o.max||520)+'px">';
  if(o.viewBox)h+='<svg viewBox="'+o.viewBox+'" role="img" aria-labelledby="'+id+'t'+(o.desc?' '+id+'d':'')+'"'+(o.focus?' tabindex="0"':'')+'><title id="'+id+'t">'+esc(o.title||'')+'</title>'+(o.desc?'<desc id="'+id+'d">'+esc(o.desc)+'</desc>':'')+'</svg>';
  if(o.html)h+=o.html;
  if(o.beats&&o.beats.length)h+='<ol class="beats">'+o.beats.map(function(b){return '<li'+(b.t!=null?' data-t="'+b.t+'"':'')+'>'+(b.html||b)+'</li>'}).join('')+'</ol>';
  h+='<figcaption>'+(o.caption||'')+(o.src?'<span class="src">'+o.src+'</span>':'')+'</figcaption></figure>';
  host.innerHTML=h;
  var fig=host.querySelector('figure'),cap=fig.querySelector('figcaption');
  return {fig:fig,svg:fig.querySelector(':scope > svg'),cap:cap,beats:[].slice.call(fig.querySelectorAll('ol.beats li')),
    play:function(label,fn){var b=playButton(label);var src=cap.querySelector('.src');cap.insertBefore(b,src);b.onclick=fn;return b}};
}

/* ---------------- drawn devices (line art, as on the professor's slides) ---------------- */
/* desktop computer: screen, stand, keyboard; (x,y) = top centre of the screen; returns the y of its base */
function pc(g,x,y,s){s=s||1;var w=30*s,h=21*s;el('rect',{x:x-w/2,y:y,width:w,height:h,rx:2,'class':'dev'},g);
  el('path',{d:'M'+(x-6*s)+' '+(y+h)+'v'+5*s+'h'+12*s+'v'+(-5*s)+'M'+(x-13*s)+' '+(y+h+9*s)+'h'+26*s,'class':'ink','stroke-width':1.3},g);return y+h+9*s}
/* laptop: (x,y) = top centre of the lid; returns base y */
function laptop(g,x,y,s){s=s||1;el('rect',{x:x-22*s,y:y,width:44*s,height:28*s,rx:2,'class':'dev'},g);
  el('path',{d:'M'+(x-30*s)+' '+(y+34*s)+'h'+60*s+'l'+(-5*s)+' '+(-6*s)+'h'+(-50*s)+'z',fill:'var(--fk-paper)',stroke:'var(--fk-ink)','stroke-width':1.5,'stroke-linejoin':'round'},g);return y+34*s}
/* switch: 1U box with RJ45 sockets at xs[]; returns socket centres */
function switchBox(g,x,y,w,xs,label){el('rect',{x:x,y:y,width:w,height:52,rx:3,'class':'dev'},g);if(label)text(g,x+12,y+20,label,'s');
  xs.forEach(function(px,i){el('path',{d:'M'+(px-11)+' '+(y+25)+'h22v13h-6v3h-10v-3h-6z',fill:'none',stroke:'var(--fk-ink)','stroke-width':1.3},g);text(g,px,y+19,String(i+1),'s','middle')});
  return xs.map(function(px){return {x:px,y:y+38}})}
/* bridge: the slide's small box; (x,y) = centre */
function bridge(g,x,y,label){var b=el('g',{transform:'translate('+x+' '+y+')'},g);
  el('path',{d:'M-17 -8l6 -6h28l-6 6zM17 -8l6 -6v24l-6 6z',fill:'var(--fk-a-fill)',stroke:'var(--fk-a)','stroke-width':1.3,'stroke-linejoin':'round'},b);
  el('rect',{x:-17,y:-8,width:34,height:24,fill:'var(--fk-paper)',stroke:'var(--fk-a)','stroke-width':1.6},b);
  var t=text(b,0,9,label||'Bridge','s','middle');t.setAttribute('style','fill:var(--fk-a);font-size:10.5px;font-weight:600');return b}
/* envelope (a frame in flight), centred on 0,0 */
function envelope(g,role){var e=el('g',{},g),c='var(--fk-'+(role||'a')+')';el('rect',{x:-9,y:-6,width:18,height:12,fill:'var(--fk-paper)',stroke:c,'stroke-width':1.6},e);el('path',{d:'M-9 -6l9 7 9 -7',fill:'none',stroke:c,'stroke-width':1.3},e);return e}
function arrow(g,x1,y1,x2,y2,c,w){c=c||'var(--fk-ink2)';el('path',{d:'M'+x1+' '+y1+'L'+x2+' '+y2,stroke:c,'stroke-width':w||1.2,fill:'none'},g);
  var a=Math.atan2(y2-y1,x2-x1),L=7;el('path',{d:'M'+(x2-L*Math.cos(a-0.45))+' '+(y2-L*Math.sin(a-0.45))+'L'+x2+' '+y2+'L'+(x2-L*Math.cos(a+0.45))+' '+(y2-L*Math.sin(a+0.45)),stroke:c,'stroke-width':w||1.2,fill:'none','stroke-linejoin':'round'},g)}
/* leader line with a dot at the target */
function leader(g,x1,y1,x2,y2){el('path',{d:'M'+x1+' '+y1+'L'+x2+' '+y2,'class':'lead'},g);el('circle',{cx:x2,cy:y2,r:2,fill:'var(--fk-ink2)'},g)}

/* ---------------- bit and byte cells ----------------
   bitRow(g, x, y, '0110', {w, h, fs, roles:{index:'a'|'b'|'hit'|'ok'|'mark'}, bold:{index:1}, gapAfter:[i], cls})
   returns the cell centres */
function bitRow(g,x,y,bits,o){o=o||{};var w=o.w||26,h=o.h||30,fs=o.fs||16,roles=o.roles||{},cx=[],xx=x,gaps=o.gapAfter||[];
  String(bits).split('').forEach(function(c,i){var r=roles[i],st='';
    if(r==='mark')st='fill:var(--fk-mark);stroke:var(--fk-ink2)';else if(r)st='fill:var(--fk-'+r+'-fill,var(--fk-mark));stroke:var(--fk-'+r+');stroke-width:1.5';
    el('rect',{x:xx,y:y,width:w,height:h,'class':'cell',style:st||null},g);
    var t=text(g,xx+w/2,y+h/2+fs*0.36,c,'mono'+(o.bold&&o.bold[i]?' b':'')+(o.cls?' '+o.cls:''),'middle');t.setAttribute('font-size',fs);if(r&&r!=='mark')t.style.fill='var(--fk-'+r+')';
    cx.push(xx+w/2);xx+=w+(gaps.indexOf(i)>=0?(o.gap||8):0)});
  return cx}

/* ---------------- small multiples ----------------
   multiples(parent, panels, {cols, tap}) panels: [{html, label}] ; tap(i) makes them buttons. Returns the elements. */
function multiples(parent,panels,o){o=o||{};var d=D.createElement('div');d.className='sm c'+(o.cols||panels.length);
  var els=panels.map(function(p,i){var b=D.createElement(o.tap?'button':'div');if(o.tap){b.type='button';b.onclick=function(){o.tap(i)}}
    b.innerHTML=p.html;if(p.label)b.setAttribute('aria-label',p.label);d.appendChild(b);return b});
  parent.appendChild(d);return els}

/* ---------------- ladder (sequence) diagram ----------------
   ladder(g, {cols:[{name, x, sub}], y0, dy, msgs:[{a, b, label, role}], groups:[{from, to, label, x, anchor}]})
   a and b are column indexes; time runs down, one row per message. Returns the y after the last row. */
function ladder(g,o){var y0=o.y0||40,dy=o.dy||34,n=o.msgs.length,yEnd=y0+20+n*dy;
  o.cols.forEach(function(c){var t=text(g,c.x,y0-14,c.name,'b','middle');if(c.sub)text(g,c.x,y0+2,c.sub,'s','middle');el('path',{d:'M'+c.x+' '+(y0+8)+'V'+yEnd,'class':'ink','stroke-width':c.thick?2.5:1.2},g)});
  o.msgs.forEach(function(m,i){var y=y0+20+i*dy+dy/2,xa=o.cols[m.a].x,xb=o.cols[m.b].x,dir=xb>xa?1:-1,col=m.role?'var(--fk-'+m.role+')':'var(--fk-ink)';
    arrow(g,xa+dir*3,y,xb-dir*3,y+(o.slant||6),col,m.role?2:1.4);
    var t=text(g,(xa+xb)/2,y-5,m.label,'s ko'+(m.role?' b':''),'middle');if(m.role)t.style.fill=col});
  (o.groups||[]).forEach(function(G2){var ya=y0+20+G2.from*dy+6,yb=y0+20+(G2.to+1)*dy-4,x=G2.x;
    el('path',{d:'M'+x+' '+ya+'h6V'+yb+'h-6','class':'lead'},g);text(g,x+12,(ya+yb)/2+5,G2.label,G2.cls||'s','start')});
  return yEnd}

/* ---------------- space-time diagram ----------------
   spaceTime(F, cfg) draws into F.svg (from figure()). Time runs down.
   cfg: {X0,X1: x of cable ends, Y0: y of time 0, K: px per time unit, tmax, tick, unit:'µs',
         stations:[{name, x(px), drag?}], cableY, topLabel,
         frames:[{x(px station), t0, t1, role, label, lt(time for label), lx}], tp: time end to end,
         marks:[{t (appears at), x, ty (y in time), kind:'dot'|'x'|'ring', role, lines, side:'l'|'r', dy, bold}],
         notes:[{t, x, ty, lines, anchor, bold}], holds:[t...], speed, scrub:'axis'|'any'}
   Returns {show(t, complete), redraw(cfg), stop()} and wires Play it, scrub and arrow keys. Complete on load. */
function spaceTime(F,cfg){var svg=F.svg,state={cfg:cfg},stopFn=null,kt=null;
  var root=el('g',{},svg),cid='fkc'+(++FID);
  function y(t){return state.cfg.Y0+state.cfg.K*t}
  function build(){var c=state.cfg;root.innerHTML='';
    var defs=el('defs',{},root),cp=el('clipPath',{id:cid},defs);state.cr=el('rect',{x:-50,y:-50,width:2000,height:4000},cp);
    var cy=c.cableY||64;
    el('path',{d:'M'+(c.X0-20)+' '+cy+'H'+(c.X1+20),'class':'ink','stroke-width':3},root);
    (c.stations||[]).forEach(function(s){var g=el('g',{},root);if(s.drag)state.dragG=g;pc(g,s.x,10);el('path',{d:'M'+s.x+' 40V'+cy,'class':'ink'},g);
      var lb=text(g,s.x+(s.x<(c.X0+c.X1)/2?-24:24),30,s.name,'b',s.x<(c.X0+c.X1)/2?'end':'start');lb.setAttribute('font-size','18');
      el('path',{d:'M'+s.x+' '+c.Y0+'V'+y(c.tmax),'class':'hair','stroke-dasharray':'4 4'},root)});
    if(c.topLabel)text(root,(c.X0+c.X1)/2,cy+20,c.topLabel,'s','middle');
    text(root,58,c.Y0-12,c.unit||'µs','s','end');
    for(var t=0;t<=c.tmax;t+=(c.tick||10)){text(root,58,y(t)+5,String(t),'s','end');el('path',{d:'M66 '+y(t)+'H'+(c.X1+6),'class':'hair',opacity:.55},root)}
    var G2=el('g',{'clip-path':'url(#'+cid+')'},root);
    (c.frames||[]).forEach(function(f){var col='var(--fk-'+f.role+')',L=c.X0,R=c.X1,span=R-L,p=f.x,tp=c.tp;
      function tt(x,t0){return t0+Math.abs(x-p)/span*tp}
      var pts=[[L,tt(L,f.t0)],[p,f.t0],[R,tt(R,f.t0)],[R,tt(R,f.t1)],[p,f.t1],[L,tt(L,f.t1)]];
      el('polygon',{points:pts.map(function(q){return q[0]+','+y(q[1])}).join(' '),fill:'var(--fk-'+f.role+'-fill)',stroke:col,'stroke-width':1.5,'stroke-linejoin':'round'},G2);
      el('path',{d:'M'+p+' '+y(f.t0)+'V'+y(f.t1),stroke:col,'stroke-width':6},G2);
      if(f.label){var lt=text(G2,f.lx!=null?f.lx:p+(p<(L+R)/2?14:-14),y(f.lt!=null?f.lt:(f.t0+f.t1)/2),f.label,'s ko',f.lx!=null?(f.la||'start'):(p<(L+R)/2?'start':'end'));lt.style.fill=col;lt.style.fontWeight='600'}});
    state.marks=[];
    (c.marks||[]).forEach(function(m){var g=el('g',{'data-t':m.t},root),yy=y(m.ty!=null?m.ty:m.t),col='var(--fk-'+(m.role||'ink')+')';
      if(m.kind==='x')el('path',{d:'M'+(m.x-6)+' '+(yy-6)+'l12 12m0 -12l-12 12',stroke:col,'stroke-width':2.5},g);
      else if(m.kind==='ring')el('circle',{cx:m.x,cy:yy,r:5,fill:'var(--fk-paper)',stroke:col,'stroke-width':2},g);
      else if(m.kind==='dot')el('circle',{cx:m.x,cy:yy,r:4.5,fill:col},g);
      if(m.lines){var r=m.side!=='l',x=m.x+(r?14:-14);m.lines.forEach(function(L,i){var t=text(g,x,yy+(m.dy||0)+i*17,L,(i===0&&m.bold?'b ':'s ')+'ko',r?'start':'end');if(i===0&&m.bold)t.style.fill=col})}
      state.marks.push(g)});
    (c.notes||[]).forEach(function(n){var g=el('g',{'data-t':n.t||0},root);n.lines.forEach(function(L,i){text(g,n.x,y(n.ty)+i*20,L,'n'+(n.bold&&n.bold.indexOf(i)>=0?' b':''),n.anchor||'end')});state.marks.push(g)});
    if(c.extra)c.extra(root,y);
    state.now=el('g',{opacity:0},root);state.nl=el('path',{d:'',stroke:'var(--fk-ink)','stroke-width':1,'stroke-dasharray':'2 3'},state.now);state.nt=text(state.now,0,0,'','b ko','middle');
    state.axis=el('rect',{x:0,y:c.Y0-10,width:104,height:c.K*c.tmax+20,fill:'transparent',style:'touch-action:none;cursor:ns-resize'},root);
    show(0,true)}
  function show(t,complete){var c=state.cfg;state.cr.setAttribute('height',complete?y(c.tmax)+52:Math.max(0,y(t)+50));state.cr.setAttribute('y',-50);
    state.marks.forEach(function(g){g.style.opacity=(complete||t>=+g.getAttribute('data-t'))?1:0});
    F.beats.forEach(function(li){li.classList.toggle('on',complete||t>=+li.getAttribute('data-t'))});
    F.fig.classList.toggle('playing',!complete);
    state.now.setAttribute('opacity',complete?0:1);state.nl.setAttribute('d','M62 '+y(t)+'H'+(c.X1+8));state.nt.setAttribute('y',y(t)-7);state.nt.setAttribute('x',(c.X0+c.X1)/2);state.nt.textContent='t = '+Math.round(t)+' '+(c.unit||'µs')}
  function stop(){if(stopFn){stopFn();stopFn=null}}
  build();
  var holds=function(){return state.cfg.holds||[]};
  function timeAt(sec){var c=state.cfg,H=holds(),SP=c.speed||14,HOLD=1.1,t=0,s=sec;for(var i=0;i<=H.length;i++){var next=i<H.length?H[i]:c.tmax,dur=(next-t)/SP;if(s<=dur)return t+s*SP;s-=dur;t=next;if(i<H.length){if(s<=HOLD)return t;s-=HOLD}}return c.tmax}
  F.play(cfg.playLabel||'Play it',function(){stop();if(!motion()){show(0,true);return}var c=state.cfg,total=c.tmax/(c.speed||14)+holds().length*1.1;
    stopFn=run(total,function(s){show(timeAt(s),false)},function(){stopFn=null;show(0,true)},svg)});
  var drag=false;function scrub(ev){var c=state.cfg,p=pt(svg,ev);show(Math.max(0,Math.min(c.tmax,(p.y-c.Y0)/c.K)),false)}
  svg.addEventListener('pointerdown',function(ev){if(state.busy)return;var p=pt(svg,ev),any=state.cfg.scrub==='any'&&ev.pointerType==='mouse';if(!any&&p.x>104)return;stop();drag=true;try{svg.setPointerCapture(ev.pointerId)}catch(e){}scrub(ev)});
  svg.addEventListener('pointermove',function(ev){if(drag)scrub(ev)});
  function end(){if(drag){drag=false}}
  svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);
  svg.addEventListener('keydown',function(ev){if(ev.target!==svg)return;var c=state.cfg;if(ev.key==='ArrowDown'||ev.key==='ArrowUp'){ev.preventDefault();ev.stopPropagation();stop();kt=Math.max(0,Math.min(c.tmax,(kt===null?0:kt)+(ev.key==='ArrowDown'?1:-1)));show(kt,false)}
    if(ev.key==='End'||ev.key==='Escape'){kt=null;show(0,true)}});
  svg.addEventListener('blur',function(){kt=null;show(0,true)});
  return {show:show,stop:stop,state:state,y:y,redraw:function(c2){stop();state.cfg=c2;build()}}}


/* bitGrid(rows, o) -> HTML string of a count-annotated bit grid; wrap it with figure() or put it in a slide's b.
   rows: array of bit strings (all the same length). o: {rowLabels:[...], colLabels:[...], lastRowSep:true (a parity row under a rule),
   parityCol:true (rule before the last column), flipped:[[r,c],...], failRows:[r...], failCols:[c...], newCells:[[r,c],...] (amber, just computed),
   rowCounts:true|false (default true), rowNote:function(r,count,failed){return html}, colCounts:true|false (default false)} */
function bitGrid(rows,o){o=o||{};rows=rows||[];var n=rows.length?rows[0].length:0;
  function has(list,r,c){return (list||[]).some(function(x){return x[0]===r&&x[1]===c})}
  var fr=o.failRows||[],fc=o.failCols||[],h='<div class="fk-bgw"><table class="fk-bg"><tbody>';
  if(o.colLabels){h+='<tr><th></th>';for(var c=0;c<n;c++)h+='<th class="ch">'+esc(o.colLabels[c]==null?'':o.colLabels[c])+'</th>';h+='<th></th></tr>'}
  rows.forEach(function(row,r){var sep=o.lastRowSep&&r===rows.length-1;h+='<tr'+(sep?' class="sep"':'')+'><th class="rl">'+esc((o.rowLabels||[])[r]||'')+'</th>';
    var cnt=0;for(var c=0;c<n;c++){var b=row.charAt(c);if(b==='1')cnt++;
      var cl=['b'];if(o.parityCol&&c===n-1)cl.push('pc');if(has(o.newCells,r,c))cl.push('new');if(fr.indexOf(r)>=0||fc.indexOf(c)>=0)cl.push('hit');if(has(o.flipped,r,c))cl.push('flip');
      h+='<td class="'+cl.join(' ')+'">'+esc(b)+'</td>'}
    var failed=fr.indexOf(r)>=0;
    if(o.rowCounts!==false)h+='<td class="cnt">'+(o.rowNote?o.rowNote(r,cnt,failed):cnt+' ones'+(failed?' <b>fails</b>':''))+'</td>';
    h+='</tr>'});
  if(o.colCounts){h+='<tr><th class="rl">'+esc(o.colCountLabel||'1s down')+'</th>';
    for(var c=0;c<n;c++){var t=0;rows.forEach(function(row){if(row.charAt(c)==='1')t++});h+='<td class="cc'+(fc.indexOf(c)>=0?' hit':'')+'">'+t+'</td>'}
    h+='<td></td></tr>'}
  return h+'</tbody></table></div>'}
G.FIGK={css:css,NS:NS,motion:motion,el:el,text:text,pt:pt,playButton:playButton,run:run,easeOut:easeOut,esc:esc,figure:figure,sub:sub,
  pc:pc,laptop:laptop,switchBox:switchBox,bridge:bridge,envelope:envelope,arrow:arrow,leader:leader,bitRow:bitRow,multiples:multiples,spaceTime:spaceTime,ladder:ladder,bitGrid:bitGrid};
})(typeof window!=='undefined'?window:this);
