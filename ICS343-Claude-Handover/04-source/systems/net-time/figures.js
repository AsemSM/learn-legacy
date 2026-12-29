/* net-time figures: one space-time diagram for every chapter that needs one. Distance runs across, time runs down.
   Defines NTF. diagram() is the general renderer (nodes + items); delayFig() is the Ch7 view built on it. */
var NTF=(function(){
'use strict';
var D=typeof document==='undefined'?null:document,E=NTE,NS='http://www.w3.org/2000/svg';
var CSS=[
/* a host that shrinks to its content still gets a drawing of readable size */
'.net-time-w{min-width:min(280px,76vw);font-family:var(--fk-f-label);color:var(--fk-ink);font-size:15px;line-height:1.4}',
'.net-time-ctl{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;justify-content:center;margin:0 0 12px}.net-time-ctl .q{font-weight:600}',
'.fk .sm.net-time-seg{display:inline-flex;flex-wrap:wrap;max-width:none;margin:0;gap:6px;justify-content:center}',
'.fk .net-time-seg.net-time-seg>button{all:unset;box-sizing:border-box;min-height:44px;min-width:48px;padding:6px 12px;border:1px solid var(--fk-hair);border-radius:8px;font:600 15px/1.3 var(--fk-f-label);color:var(--fk-ink);text-align:center;cursor:pointer}',
'.fk .net-time-seg.net-time-seg>button:hover{border-color:var(--fk-ink2)}.fk .net-time-seg.net-time-seg>button:focus-visible{outline:2px solid var(--fk-a);outline-offset:2px}.fk .net-time-seg.net-time-seg>button[aria-pressed=true]{border-color:var(--fk-a);background:var(--fk-a-fill);box-shadow:inset 0 0 0 1px var(--fk-a)}',
'.fk .net-time-w svg{max-width:var(--net-time-max,500px)}.fk .net-time-w svg text{font-size:15px}.fk .net-time-w svg text.nm{font-weight:700}.fk .net-time-w svg text.t{font-size:14px;fill:var(--fk-ink2)}',
'@media (max-width:520px){.fk .net-time-w svg text{font-size:17.5px}.fk .net-time-w svg text.t{font-size:17px}}',
'.net-time-w .line{stroke:var(--fk-ink);stroke-width:1.6}.net-time-w .dash{stroke:var(--fk-ink2);stroke-width:1;stroke-dasharray:3 4;fill:none}',
'.net-time-w .fr{stroke-width:1.5;stroke-linejoin:round}.net-time-w .fr.a{fill:var(--fk-a-fill);stroke:var(--fk-a)}.net-time-w .fr.b{fill:var(--fk-b-fill);stroke:var(--fk-b)}.net-time-w .fr.c{fill:var(--fk-ok-fill);stroke:var(--fk-ok)}.net-time-w .fr.hit{fill:var(--fk-hit-fill);stroke:var(--fk-hit)}',
'.net-time-w .bx{stroke-width:1.5}.net-time-w .bx.proc{fill:var(--fk-ink2);stroke:var(--fk-ink2)}.net-time-w .bx.queue{fill:var(--fk-b-fill);stroke:var(--fk-b);stroke-dasharray:4 3}.net-time-w .br{stroke:var(--fk-ink);stroke-width:1.3;fill:none}',
'.net-time-tab{border-collapse:collapse;margin:12px auto 0;font-size:15px}.net-time-tab th{font:600 13.5px/1.3 var(--fk-f-label);color:var(--fk-ink2);text-align:left;padding:3px 14px 4px 0;border-bottom:1.5px solid var(--fk-ink2)}.net-time-tab td{padding:5px 14px 5px 0;border-bottom:1px solid var(--fk-hair);font-variant-numeric:tabular-nums}.net-time-tab td.r,.net-time-tab th.r{text-align:right;padding-right:0}.net-time-tab tr.sum td{font-weight:700;border-bottom:0}',
'.net-time-say{margin:10px 0 0;font-size:15.5px;line-height:1.45;text-align:center}'
].join('\n');
function css(){if(!D||D.getElementById('net-time-css'))return;var s=D.createElement('style');s.id='net-time-css';s.textContent=CSS;D.head.appendChild(s)}
function hostOf(h){return typeof h==='string'?D.getElementById(h):h}
function esc(s){return String(s).replace(/&(?!\w+;)/g,'&amp;').replace(/</g,'&lt;')}
function frame(host,o){css();var F=FIGK.figure(hostOf(host),{html:'<div class="net-time-w" role="group" aria-label="'+esc(o.title||'Space-time diagram')+'"></div>',caption:o.caption||'',max:o.max||560});F.w=F.fig.querySelector('.net-time-w');return F}
function ln(k){return k?' data-ln="'+k+'"':''}
/* diagram({nodes:[{name,sub}], tmax, height, items, w, padL, padR, desc}) -> SVG text.
   items: {kind:'frame',from,to,t0,tr,pg,tone,label,ln,cut:0..1,lx:0..1 label place}  a packet as a band; cut stops it part of the way
          {kind:'proc'|'queue',node,t0,t1,label,side,ln}          time spent inside a node
          {kind:'span',node,side:'l'|'r',t0,t1,label:[..],ln}     a bracket with its name
          {kind:'mark',node,side,t,label,ln}                      one moment on a node's line
          {kind:'hline',t,ln}                                      a dashed line of equal time */
function diagram(o){var W=o.w||440,H=o.height||360,top=44,L=o.padL==null?70:o.padL,R=o.padR==null?70:o.padR,n=o.nodes.length,tm=o.tmax;
  function x(i){return L+(W-L-R)*i/(n-1)}function y(t){return top+(H-top-14)*t/tm}
  var s='<svg viewBox="0 0 '+W+' '+H+'" data-play="y '+y(0).toFixed(2)+' '+((H-top-14)/tm).toFixed(4)+' '+W+' '+H+'" role="img" aria-label="'+esc(o.desc||'')+'">',a='',b='',c='';
  o.items.forEach(function(e){var X,sd,t;
    if(e.kind==='frame'){var x0=x(e.from),x1=x(e.to),k=e.cut||1,xe=x0+(x1-x0)*k,p=e.pg*k;
      a+='<g'+ln(e.ln)+'><path class="fr '+(e.tone||'a')+'" data-grow="1" d="M'+x0+' '+y(e.t0).toFixed(1)+'L'+xe+' '+y(e.t0+p).toFixed(1)+'L'+xe+' '+y(e.t0+p+e.tr).toFixed(1)+'L'+x0+' '+y(e.t0+e.tr).toFixed(1)+'Z"/>'+(e.label?'<text data-at="'+(e.t0+(p+e.tr)*.75)+'" text-anchor="middle" x="'+(x0+(xe-x0)*(e.lx||.5))+'" y="'+(y(e.t0+p*(e.lx||.5)+e.tr/2)+5).toFixed(1)+'">'+esc(e.label)+'</text>':'')+'</g>'}
    else if(e.kind==='proc'||e.kind==='queue'){X=x(e.node);sd=e.side==='r'?1:-1;t=(y(e.t0)+y(e.t1))/2+5;
      c+='<g'+ln(e.ln)+'><rect class="bx '+e.kind+'" x="'+(X-7)+'" y="'+y(e.t0).toFixed(1)+'" width="14" height="'+(y(e.t1)-y(e.t0)).toFixed(1)+'"/>'+(e.label?'<text x="'+(X+sd*13)+'" y="'+(t+(e.dy||0)).toFixed(1)+'" text-anchor="'+(sd<0?'end':'start')+'">'+esc(e.label)+'</text>':'')+'</g>'}
    else if(e.kind==='span'){X=x(e.node);sd=e.side==='r'?1:-1;var y0=y(e.t0),y1=y(e.t1),lab=[].concat(e.label),m=(y0+y1)/2-(lab.length-1)*9+5;
      c+='<g'+ln(e.ln)+'><path class="br" data-grow="1" d="M'+(X+sd*6)+' '+y0.toFixed(1)+'h'+sd*8+'V'+y1.toFixed(1)+'h'+(-sd*8)+'"/>'+lab.map(function(q,i){return '<text data-at="'+(e.at!=null?e.at:e.t1)+'" x="'+(X+sd*20)+'" y="'+(m+i*18).toFixed(1)+'" text-anchor="'+(sd<0?'end':'start')+'">'+esc(q)+'</text>'}).join('')+'</g>'}
    else if(e.kind==='mark'){X=x(e.node);sd=e.side==='r'?1:-1;c+='<g data-at="'+e.t+'"'+ln(e.ln)+'><circle cx="'+X+'" cy="'+y(e.t).toFixed(1)+'" r="4.5" fill="var(--fk-ink)"/>'+[].concat(e.label).map(function(q,i){return '<text class="t" x="'+(X+sd*11)+'" y="'+(y(e.t)+5+i*17+(e.dy||0)).toFixed(1)+'" text-anchor="'+(sd<0?'end':'start')+'">'+esc(q)+'</text>'}).join('')+'</g>'}
    else if(e.kind==='hline')b+='<path class="dash"'+ln(e.ln)+' d="M'+x(0)+' '+y(e.t).toFixed(1)+'H'+x(n-1)+'"/>'});
  o.nodes.forEach(function(q,i){b+='<g'+ln(q.ln||('node:'+q.name))+'><path class="line" d="M'+x(i)+' '+(top-10)+'V'+(H-4)+'"/><text class="nm" text-anchor="middle" x="'+x(i)+'" y="'+(q.sub?14:24)+'">'+esc(q.name)+'</text>'+(q.sub?'<text class="t" text-anchor="middle" x="'+x(i)+'" y="30">'+esc(q.sub)+'</text>':'')+'</g>'});
  return s+a+b+c+'</svg>'}
/* one control: states redraw the body */
function choose(F,label,items,at,draw,after){var cur=at||0,two=items&&items.length>1;F.w.innerHTML=(two?'<div class="net-time-ctl">'+(label?'<span class="q">'+label+'</span>':'')+'<span class="sm net-time-seg" role="group">'+items.map(function(t,i){return '<button type="button" data-i="'+i+'">'+t+'</button>'}).join('')+'</span></div>':'')+'<div class="bd"></div>';
  var bd=F.w.querySelector('.bd');function show(){bd.innerHTML=draw(cur);[].forEach.call(F.w.querySelectorAll('.fk .net-time-seg.net-time-seg>button'),function(b,i){b.setAttribute('aria-pressed',String(i===cur))});if(after)after(bd,cur)}
  if(two)F.w.querySelector('.net-time-seg').addEventListener('click',function(ev){var b=ev.target.closest('button');if(!b)return;cur=+b.getAttribute('data-i');show()});show()}
/* delayFig(host,{base:{L,R,d,v,proc,queue,n}, states:[{label,...changes}], at, control, names, table, tmax, height, moments:true}) */
function delayFig(host,o){var F=frame(host,{title:'Delays on a space-time diagram',caption:o.caption,max:o.max});
  var runs=(o.states||[{}]).map(function(s){var b={},k;for(k in o.base)b[k]=o.base[k];for(k in s)if(k!=='label')b[k]=s[k];return {o:b,d:E.delay(b)}}),tmax=o.tmax||Math.max.apply(null,runs.map(function(r){return r.d.total}));
  choose(F,o.control,o.states&&o.states.map(function(s){return s.label}),o.at,function(i){var r=runs[i],d=r.d,one=d.n===0&&!d.pr,nm=o.names||(function(){var a=['Source'];for(var k=1;k<=d.n;k++)a.push('R'+k);return a.concat('Dest.')})(),T=o.tmax?tmax:d.total*1.04,items=[];
    d.events.forEach(function(e){if(e.kind==='frame')items.push({kind:'frame',from:e.from,to:e.to,t0:e.t0,tr:e.tr,pg:e.pg,ln:'packet frame:'+(e.from+1),label:one?'the packet':'link '+(e.from+1)});
      else items.push({kind:e.kind,node:e.node,t0:e.t0,t1:e.t1,ln:e.kind+' '+e.kind+':'+e.node,label:e.kind==='proc'?'processing':'queue',side:e.kind==='proc'?'l':'r',dy:0})});
    if(one){items.push({kind:'hline',t:0,ln:'start'});items.push({kind:'span',node:0,side:'l',t0:0,t1:d.tr,label:['transmission',E.time(d.tr)],ln:'tr'});items.push({kind:'span',node:1,side:'r',t0:0,t1:d.pg,label:['propagation',E.time(d.pg)],ln:'pg'});
      if(o.moments){items.push({kind:'mark',node:0,side:'l',t:d.tr,label:'last bit leaves',ln:'lastout',dy:16});items.push({kind:'mark',node:1,side:'r',t:d.pg,label:'first bit arrives',ln:'firstin',dy:d.pg/T<.12?44:16})}}
    var h=diagram({nodes:nm.map(function(q){return {name:q}}),items:items,tmax:T,height:o.height||360,w:o.w||440,padL:o.padL!=null?o.padL:one?104:34,padR:o.padR!=null?o.padR:one?104:34,desc:'Time runs down. Transmission '+E.time(d.tr)+', propagation '+E.time(d.pg)+', total '+E.time(d.total)});
    if(o.table==='sum'){var L=d.n+1;h+='<table class="net-time-tab"><thead><tr><th>Delay</th><th class="r">Each</th><th class="r">&ensp;Times</th><th class="r">&ensp;Sum</th></tr></thead><tbody>'+[['Transmission','t:tr',d.tr,L],['Propagation','t:pg',d.pg,L],['Processing','t:pr',d.pr,L],['Queuing','t:qu',d.qu,d.n]].map(function(q){return '<tr data-ln="'+q[1]+'"><td>'+q[0]+'</td><td class="r">'+E.time(q[2])+'</td><td class="r">× '+q[3]+'</td><td class="r">&ensp;'+E.comma(q[2]*q[3])+' µs</td></tr>'}).join('')+'<tr class="sum" data-ln="t:total"><td>Total</td><td></td><td></td><td class="r">'+E.comma(d.total)+' µs</td></tr></tbody></table>'}
    if(o.table==='work'){var b=r.o,v=b.v||2e8;h+='<table class="net-time-tab"><tbody><tr data-ln="w:tr"><td>Transmission</td><td>'+E.comma(b.L)+' bits ÷ '+E.rate(b.R)+'</td><td class="r"><b>'+E.time(d.tr)+'</b></td></tr><tr data-ln="w:pg"><td>Propagation</td><td>'+E.dist(b.d)+' ÷ 2 × 10<sup>8</sup> m/s</td><td class="r"><b>'+E.time(d.pg)+'</b></td></tr></tbody></table>'}
    return h});return F}
var KIND={delay:delayFig,diagram:function(host,o){var F=frame(host,o);F.w.innerHTML=diagram(o);return F}};
function figure(host,o){if(!KIND[o.type])throw new Error('net-time figure: unknown type '+o.type);return KIND[o.type](host,o)}
return {figure:figure,diagram:diagram,delayFig:delayFig,choose:choose,frame:frame,css:css}})();
