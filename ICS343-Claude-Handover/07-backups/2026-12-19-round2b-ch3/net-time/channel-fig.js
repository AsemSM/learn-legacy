/* net-time, figures for waiting and sharing. Defines NTCF. All built on NTF.frame / choose; every figure opens complete. */
var NTCF=(function(){
'use strict';
var E=NTC,T=NTF;
var CSS=[
'.net-time-w svg .ln{stroke:var(--fk-ink);stroke-width:1.5;fill:none}.net-time-w svg .thin{stroke:var(--fk-hair);stroke-width:1.2;fill:none}.net-time-w svg .dash2{stroke:var(--fk-ink2);stroke-width:1.2;stroke-dasharray:4 4;fill:none}',
'.net-time-w svg .sh{fill:var(--fk-hit-fill);stroke:none}.net-time-w svg .vu{fill:var(--fk-b-fill);stroke:var(--fk-b);stroke-width:1.2;stroke-dasharray:4 3}',
'.net-time-w svg .x{stroke:var(--fk-hit);stroke-width:3;fill:none;stroke-linecap:round}.net-time-w svg text.hit{fill:var(--fk-hit);font-weight:700}.net-time-w svg text.ok{fill:var(--fk-ok);font-weight:700}.net-time-w svg text.b{font-weight:700}.net-time-w svg text.s{font-size:14px;fill:var(--fk-ink2)}',
'.net-time-w svg .wa{stroke:var(--fk-a);stroke-width:2.2;fill:none}.net-time-w svg .wb{stroke:var(--fk-b);stroke-width:2.2;stroke-dasharray:7 4;fill:none}.net-time-w svg .both{fill:var(--fk-hit);opacity:.28;stroke:none}',
'.net-time-w svg .cv{fill:none;stroke-width:2.6}.net-time-w svg .cv.p{stroke:var(--fk-b);stroke-dasharray:8 4}.net-time-w svg .cv.s{stroke:var(--fk-a)}.net-time-w svg .dot{stroke:var(--fk-paper);stroke-width:2}.net-time-w svg .dot.p{fill:var(--fk-b)}.net-time-w svg .dot.s{fill:var(--fk-a)}',
'.net-time-w svg .box{fill:var(--fk-paper);stroke:var(--fk-ink);stroke-width:1.5}.net-time-w svg .box.hot{fill:var(--fk-a-fill);stroke:var(--fk-a)}.net-time-w svg .box.bad{fill:var(--fk-hit-fill);stroke:var(--fk-hit)}.net-time-w svg .box.good{fill:var(--fk-ok-fill);stroke:var(--fk-ok)}.net-time-w svg .box.busy{fill:var(--fk-hair);stroke:var(--fk-ink2)}',
/* a question card sizes a figure by its content, so give it a width there */
'.qb-fig .net-time-w.wide{width:100%;min-width:min(540px,76vw)}',
'.fk .net-time-w.wide svg{max-width:var(--net-time-max,620px)}',
'@media (max-width:520px){.fk .net-time-w svg text.s{font-size:17px}.fk .net-time-w.xl svg text,.fk .net-time-w.xl svg text.s{font-size:21.4px}}'
].join('\n');
function css(){if(typeof document==='undefined'||document.getElementById('net-time-c-css'))return;var s=document.createElement('style');s.id='net-time-c-css';s.textContent=CSS;document.head.appendChild(s)}
function fr(h,o,wide){css();var F=T.frame(h,o);if(wide)F.w.classList.add('wide');if(wide===1)F.w.classList.add('xl');return F}
function ln(k){return k?' data-ln="'+k+'"':''}
function tx(x,y,s,c,a){return '<text x="'+x+'" y="'+y+'"'+(c?' class="'+c+'"':'')+' text-anchor="'+(a||'middle')+'">'+s+'</text>'}
function svg(w,h,d,b){return '<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+d+'"><defs><marker id="ntar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L8 4L0 8Z" fill="var(--fk-ink)"/></marker></defs>'+b+'</svg>'}
function dim(x0,x1,y,s,k){return '<g'+ln(k)+'><path class="ln" d="M'+(x0+1)+' '+y+'H'+(x1-1)+'" marker-start="url(#ntar)" marker-end="url(#ntar)"/><path class="ln" d="M'+x0+' '+(y-6)+'v12M'+x1+' '+(y-6)+'v12"/>'+(s?tx((x0+x1)/2,y+19,s,'b'):'')+'</g>'}
function xx(x,y,r){r=r||8;return '<path class="x" d="M'+(x-r)+' '+(y-r)+'l'+2*r+' '+2*r+'M'+(x+r)+' '+(y-r)+'l'+-2*r+' '+2*r+'"/>'}

/* stopWait(h,{tr,pg,ack,states:[{label,lose,say}],at}) */
function stopWait(h,o){var F=fr(h,{title:'Stop-and-Wait over time',max:o.max||520,caption:o.caption}),S=o.states||[{lose:o.lose}],R=S.map(function(s){return E.stopWait({tr:o.tr,pg:o.pg,ack:o.ack,slack:o.slack,lose:s.lose})}),tm=o.tmax||Math.max.apply(null,R.map(function(r){return r.end}))*1.07;
  T.choose(F,o.control||'',S.map(function(s){return s.label}),o.at,function(i){var it=[],r=R[i];r.events.forEach(function(e){
    if(e.k==='frame'){it.push({kind:'frame',from:0,to:1,t0:e.t0,tr:o.tr,pg:o.pg,cut:e.lost?.55:1,tone:e.lost?'hit':'a',label:e.lost?'lost':e.again?'same frame again':'frame',ln:e.again?'again':'sent'});}
    else if(e.k==='ack')it.push({kind:'frame',from:1,to:0,t0:e.t0,tr:o.ack,pg:o.pg,cut:e.lost?.55:1,tone:e.lost?'hit':'b',label:e.lost?'ACK lost':'ACK',ln:'ack'});
    else if(e.k==='timeout'){it.push({kind:'span',node:0,side:'l',t0:0,t1:e.t,label:['timer','runs out'],ln:'timer'})}
    else if(e.k==='dup')it.push({kind:'mark',node:1,side:'r',t:e.t,label:['a copy:','dropped'],ln:'dup'});
    else if(e.k==='next'){if(r.sends===1)it.push({kind:'span',node:0,side:'l',t0:0,t1:e.t,label:['one frame,','then wait'],ln:'wait'});it.push({kind:'mark',node:0,side:'l',t:e.t,label:'next frame',ln:'next',dy:0})}});
    return T.diagram({nodes:[{name:'Sender'},{name:'Receiver'}],items:it,tmax:tm,height:o.height||400,w:440,padL:108,padR:92,desc:S[i].label||'Stop-and-Wait'})+(S[i].say?'<p class="net-time-say">'+S[i].say+'</p>':'')});return F}

/* lanes(h,{n, frames:[{s,t}], tmax, len, slots:count, marks:bool, names}) : one row per station, time to the right. Destroyed frames are crossed. */
function lanesSvg(o){var n=o.n,L=98,W=o.w||560,row=38,top=o.slots?30:12,H=top+n*row+34,k=(W-L-14)/o.tmax,ok=E.survivors(o.frames,o.len||1),b='',i;
  if(o.slots)for(i=0;i<=o.slots;i++){b+='<path class="dash2" d="M'+(L+i*k)+' '+(top-6)+'V'+(top+n*row)+'"/>';if(i<o.slots)b+='<g'+ln('slot:'+(i+1))+'>'+tx(L+(i+.5)*k,18,o.slotNames===false?'':'slot '+(i+1),'s')+'</g>'}
  for(i=0;i<n;i++){b+=tx(0,top+i*row+24,(o.names&&o.names[i])||'Station '+(i+1),'','start')+'<path class="thin" d="M'+L+' '+(top+(i+1)*row-5)+'H'+(W-4)+'"/>'}
  o.frames.forEach(function(f,j){var x=L+f.t*k,y=top+(f.s-1)*row+8,w=(o.len||1)*k,dead=o.mark!==false&&!ok[j];b+='<g'+ln((ok[j]?'alive':'dead')+' f:'+(j+1))+'><rect class="box '+(o.mark===false?'hot':dead?'bad':'good')+'" x="'+x.toFixed(1)+'" y="'+y+'" width="'+w.toFixed(1)+'" height="22" rx="2"/>'+(o.mark===false?'':dead?xx(x+w/2,y+11,6):tx((x+w/2).toFixed(1),y+16,'ok','ok'))+'</g>'});
  b+='<path class="ln" d="M'+L+' '+(H-26)+'H'+(W-6)+'" marker-end="url(#ntar)"/>'+(o.ticks?o.ticks.map(function(t){return '<path class="ln" d="M'+(L+t*k)+' '+(H-30)+'v8"/>'+tx(L+t*k,H-5,t,'s')}).join('')+tx(0,H-5,o.unit||'ms','s','start'):tx(W-6,H-6,'time','s','end'));
  return svg(W,H,o.desc||(o.mark===false?'Frames of '+n+' stations on one shared channel':'Frames of '+n+' stations; '+ok.filter(Boolean).length+' of '+ok.length+' survive'),b)}
function lanes(h,o){var F=fr(h,{title:'Frames on a shared channel',max:o.max||620,caption:o.caption},1);F.w.innerHTML=lanesSvg(o);return F}

/* vulnerable(h,{states:['pure','slotted'], tfr:'1 ms'}) : our frame, the latest earlier and the latest later one that still hit it */
function vulnSvg(k){var W=520,H=268,u=118,x=250,P=k==='pure',y=44,b='';
  b+='<rect class="vu" data-ln="window" x="'+(P?x-u:x)+'" y="24" width="'+(P?2*u:u)+'" height="168"/>';
  [x-u,x,x+u].forEach(function(q,i){b+='<path class="dash2" d="M'+q+' 24V200"/>'+tx(q,218,['t − T','t','t + T'][i]+(i===1?'':'<tspan dy="4" font-size="11">fr</tspan>'),'b')});
  function f(X,Y,n,c,k2){return '<g'+ln(k2)+'><rect class="box '+c+'" x="'+X+'" y="'+Y+'" width="'+u+'" height="32" rx="2"/>'+tx(X+u/2,Y+21,n,'b')+'</g>'}
  if(P)b+=f(x-u+22,y,'A','bad','fa')+f(x,y+46,'our frame B','hot','fb')+f(x+u-22,y+92,'C','bad','fc');
  else b+=f(x-u,y,'A, slot before','good','fa')+f(x,y+46,'our frame B','hot','fb')+f(x,y+92,'C, same slot','bad','fc');
  b+=dim(P?x-u:x,x+u,232,'','vt')+tx(P?x:x+u/2,260,'vulnerable time = '+(P?'2 × T':'T')+'<tspan dy="4" font-size="11">fr</tspan>','b');return svg(W,H,k+' ALOHA: the time in which another start destroys our frame',b)}
function vulnFig(h,o){var F=fr(h,{title:'Vulnerable time',max:o.max||560,caption:o.caption},1),S=o.states||['pure','slotted'];T.choose(F,'',S.length>1?S.map(function(s){return s==='pure'?'Pure ALOHA':'Slotted ALOHA'}):[''],o.at,function(i){return vulnSvg(S[i])});return F}

/* curve(h,{pick:[.25,.5,1,2], at}) : S against G, both protocols; the pick moves the two dots */
function curveSvg(g,o){o=o||{};var W=500,H=316,L=56,B=46,X=function(v){return L+(W-L-18)*v/3},Y=function(v){return H-B-(H-B-34)*v/.4},b='',i,p;
  [0,.1,.2,.3,.4].forEach(function(v){b+='<path class="thin" d="M'+L+' '+Y(v)+'H'+(W-18)+'"/>'+tx(L-8,Y(v)+5,v.toFixed(1),'s','end')});[0,1,2,3].forEach(function(v){b+=tx(X(v),H-B+20,v,'s')});
  b+='<path class="ln" d="M'+L+' 26V'+(H-B)+'H'+(W-10)+'"/>'+tx(W-18,H-6,'G, frames started per frame time','s','end')+tx(L-26,14,'S, frames that get through per frame time','s','start');
  ['s','p'].forEach(function(k){if(o.only&&o.only!==k)return;p='';for(i=0;i<=90;i++){var v=i/30;p+=(i?'L':'M')+X(v).toFixed(1)+' '+Y(v*Math.exp((k==='s'?-1:-2)*v)).toFixed(1)}b+='<g data-ln="curve:'+k+'"><path class="cv '+k+'" d="'+p+'"/>'+(o.names===false?'':k==='s'?tx(X(1.75),Y(.335),'slotted','b','start'):tx(X(1.02),Y(.155),'pure','b','start'))+'</g>';
    if(g!=null){var S=g*Math.exp((k==='s'?-1:-2)*g);b+='<circle class="dot '+k+'" data-ln="dot:'+k+'" cx="'+X(g).toFixed(1)+'" cy="'+Y(S).toFixed(1)+'" r="7"/>'}});
  return svg(W,H,'Throughput S against load G. Pure peaks at 0.184 for G = 0.5, slotted at 0.368 for G = 1',b)}
function curve(h,o){var F=fr(h,{title:'Throughput of ALOHA',max:o.max||560,caption:o.caption},1),P=o.pick||[.25,.5,1,2],N={0.25:'¼',0.5:'½'};T.choose(F,'G =',P.map(function(g){return N[g]||String(g)}),o.at,function(i){var g=P[i],a=E.aloha({g:g,tfr:1e3}),s=E.aloha({g:g,tfr:1e3,slotted:1});
  return curveSvg(g)+'<table class="net-time-tab"><thead><tr><th>G = '+(N[g]||g)+'</th><th class="r">S</th><th class="r">&ensp;Frames through in 1000 frame times</th></tr></thead><tbody><tr data-ln="row:p"><td>Pure, dashed</td><td class="r">'+a.S.toFixed(3)+'</td><td class="r">'+Math.round(a.ok)+'</td></tr><tr data-ln="row:s"><td>Slotted, solid</td><td class="r">'+s.S.toFixed(3)+'</td><td class="r">'+Math.round(s.ok)+'</td></tr></tbody></table>'});return F}

/* cable(opts) -> SVG: stations along the cable, time down. stations:[{n,x:0..1,sub}], tx:[{at:i,t0,t1,tone:'a'|'b',ln}], tp (end to end), tmax,
   marks:[{at,t,label,side,hit,ln}], spans:[{at|'L'|'R',t0,t1,label,ln}], meet:{x,t,label}, lines:true draws first bits only */
function cable(o){var W=o.w||460,L=o.padL==null?86:o.padL,R=o.padR==null?86:o.padR,top=48,H=o.height||380,X=function(f){return L+(W-L-R)*f},Y=function(t){return top+(H-top-16)*t/o.tmax},b='',c='',id='ntc'+(cable.k=(cable.k||0)+1),D='';
  function poly(q){var x0=o.stations[q.at].x,p=[];[[0,Math.abs(x0)],[x0,0],[1,1-x0]].forEach(function(z){p.push([z[0],q.t0+z[1]*o.tp])});var lo=[[0,q.t1+x0*o.tp],[x0,q.t1],[1,q.t1+(1-x0)*o.tp]];return {up:p,lo:lo,d:'M'+p.concat(lo.slice().reverse()).map(function(z){return X(z[0]).toFixed(1)+' '+Y(z[1]).toFixed(1)}).join('L')+'Z'}}
  o.tx.forEach(function(q,i){var P=poly(q);if(!o.lines)b+='<path class="fr '+(q.tone||'ab'[i])+'"'+ln(q.ln)+' d="'+P.d+'"/>';else b+='<path class="w'+(q.tone||'ab'[i])+'"'+ln(q.ln)+' d="M'+P.up.map(function(z){return X(z[0]).toFixed(1)+' '+Y(z[1]).toFixed(1)}).join('L')+'"/>';
    if(q.label){var lx=q.lx==null?.5:q.lx,tt=q.t0+Math.abs(lx-o.stations[q.at].x)*o.tp+(q.t1-q.t0)/2;b+=tx(X(lx),Y(tt)+5,q.label,'b')}});
  if(!o.lines&&o.tx.length===2){D='<clipPath id="'+id+'"><path d="'+poly(o.tx[0]).d+'"/></clipPath>';b+='<path class="both" data-ln="both" clip-path="url(#'+id+')" d="'+poly(o.tx[1]).d+'"/>'}
  if(o.quiet)b+='<g'+ln('quiet')+'><path class="vu" d="M'+X(0)+' '+Y(0)+'H'+X(1)+'V'+Y(o.tp).toFixed(1)+'Z"/>'+tx(X(.66),Y(o.tp*.28)+5,o.quiet,'s')+'</g>';
  var a='<path class="ln" d="M'+X(0)+' 36H'+X(1)+'"/>';o.stations.forEach(function(s,i){var x=X(s.x);a+='<g'+ln('st:'+s.n)+'><path class="'+(s.x===0||s.x===1?'ln':'dash2')+'" d="M'+x+' 36V'+(H-6)+'"/><circle cx="'+x+'" cy="36" r="4" fill="var(--fk-ink)"/>'+tx(x,24,s.n,'nm')+'</g>'});
  (o.spans||[]).forEach(function(s){var x=X(o.stations[s.at].x),d=s.side==='r'?1:-1,y0=Y(s.t0),y1=Y(s.t1),l=[].concat(s.label);c+='<g'+ln(s.ln)+'><path class="br" d="M'+(x+d*(6+(s.off||0)))+' '+y0.toFixed(1)+'h'+d*8+'V'+y1.toFixed(1)+'h'+(-d*8)+'"/>'+l.map(function(q,i){return tx(x+d*(19+(s.off||0)),((y0+y1)/2-(l.length-1)*9+5+i*18).toFixed(1),q,'',d<0?'end':'start')}).join('')+'</g>'});
  (o.marks||[]).forEach(function(m){var x=X(o.stations[m.at].x),d=m.side==='r'?1:-1,y=Y(m.t);c+='<g'+ln(m.ln)+'>'+(m.hit?'<rect x="'+(x-6)+'" y="'+(y-6).toFixed(1)+'" width="12" height="12" fill="var(--fk-hit)"/>':'<circle cx="'+x+'" cy="'+y.toFixed(1)+'" r="5" fill="var(--fk-ink)"/>')+[].concat(m.label).map(function(q,i){return tx(x+d*12,(y+5+(m.dy||0)+i*17).toFixed(1),q,m.hit?'hit':'s',d<0?'end':'start')}).join('')+'</g>'});
  if(o.meet)c+='<g'+ln('meet')+'>'+xx(X(o.meet.x),Y(o.meet.t),7)+(o.meet.label?tx(X(o.meet.x)+(o.meet.dx||0),Y(o.meet.t)+(o.meet.dy||-14),o.meet.label,'hit'):'')+'</g>';
  return svg(W,H,o.desc||'Stations along a cable; time runs down',(D?'<defs>'+D+'</defs>':'')+b+a+c)}
function cableFig(h,o){var F=fr(h,{title:o.title||'A shared cable over time',max:o.max||560,caption:o.caption},2),S=o.states||[{}];T.choose(F,o.control||'',S.map(function(s){return s.label||''}),o.at,function(i){var q={},k;for(k in o)q[k]=o[k];for(k in S[i])q[k]=S[i][k];return cable(q)+(q.say?'<p class="net-time-say">'+q.say+'</p>':'')});return F}
/* pair(o:{tp,tfr,b,names,unit}) : the two-station picture straight from the engine (who starts, who stops, who notices) */
function pair(o){var r=E.two({tp:o.tp,tfr:o.tfr,a:0,b:o.b}),u=' '+(o.unit||'μs'),cd=o.cd!==false,aE=cd&&r.aSees?r.atA:o.tfr,bE=cd&&r.bSees?r.atB:o.b+o.tfr,N=o.names||['A','B'],tm=o.tmax||Math.max(aE,bE)+o.tp*.9;
  return {stations:[{n:N[0],x:0},{n:N[1],x:1}],tp:o.tp,tmax:tm,tx:r.bSends===false?[{at:0,t0:0,t1:o.tfr,ln:'sa'}]:[{at:0,t0:0,t1:aE,ln:'sa'},{at:1,t0:o.b,t1:bE,ln:'sb'}],meet:r.collide?{x:r.meetAt,t:r.meet}:null,
    marks:(o.marks!==false?[{at:0,t:0,label:'starts, 0'+u,ln:'a0',dy:4},{at:1,t:o.b,label:r.bSends===false?'senses busy':'starts, '+o.b+u,side:'r',ln:'b0'}].concat(r.collide?[{at:1,t:r.atB,label:(r.bSees&&cd?'notices, ':'hears '+N[0]+', ')+r.atB+u,side:'r',hit:r.bSees,ln:'b1',dy:(r.atB-o.b)/tm<.06?12:0},{at:0,t:r.atA,label:(r.aSees&&cd?'notices, ':'too late, ')+r.atA+u,hit:r.aSees,ln:'a1'}].concat(r.aSees&&cd?[]:[{at:0,t:o.tfr,label:'done, '+o.tfr+u,ln:'aend',dy:-6}]):[]):[]),r:r}}

/* energy(h) : three levels on the channel */
function energySvg(o){var W=520,H=176,B=130,b='<path class="ln" d="M40 12V'+B+'H508" marker-end="url(#ntar)"/>'+tx(34,B+5,'0','s','end')+tx(34,B-40,'E','s','end')+tx(34,B-88,'2E','s','end')+tx(506,B+36,'time','s','end')+'<path class="thin" d="M40 '+(B-45)+'H500M40 '+(B-92)+'H500"/>';
  (o.parts||[['P',70,0],['Q',120,1],['R',80,2],['S',130,1]]).reduce(function(x,p){b+='<g'+ln('e:'+p[2])+'>'+(p[2]?'<rect class="box '+(p[2]===2?'bad':'hot')+'" x="'+x+'" y="'+(B-(p[2]===2?92:45))+'" width="'+p[1]+'" height="'+(p[2]===2?92:45)+'"/>':'')+tx(x+p[1]/2,B+20,p[0],'b')+'</g>';return x+p[1]},44);return svg(W,H,'Energy level on the channel over time',b)}
var API={stopWait:stopWait,lanes:lanes,vulnerable:vulnFig,curve:curve,cable:cableFig,energy:function(h,o){var F=fr(h,{title:'Energy on the channel',max:o.max||560,caption:o.caption},1);F.w.innerHTML=energySvg(o);return F},
  pair:function(h,o){var b=pair(o),k;for(k in o)if(k!=='marks'&&k!=='tmax'&&k!=='names')b[k]=o[k];return cableFig(h,b)}};
return {KIND:API,lanesSvg:lanesSvg,vulnSvg:vulnSvg,curveSvg:curveSvg,cable:cable,pair:pair,energySvg:energySvg,svg:svg,tx:tx,xx:xx,dim:dim,frame:fr}})();
