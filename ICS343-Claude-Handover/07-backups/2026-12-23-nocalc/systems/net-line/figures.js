/* net-line figures: every figure is drawn at the width of its box (one SVG unit is one pixel), so labels keep their size on a
   phone, and redraws when the box changes. All open complete. Linkable parts are <g data-ln="..."> (keys in README.md). */
var NLF=(function(){
var CSS=['.net-line-w{width:100%}',
'.fk .net-line-w svg{margin:0 auto;max-width:100%}',
'.fk .net-line-w svg text,.net-line-w svg text{font-size:14.5px;font-family:var(--fk-f-label);fill:var(--fk-ink);font-variant-numeric:tabular-nums}',
'.fk .net-line-w svg .s,.net-line-w svg .s{font-size:13.5px;fill:var(--fk-ink2)}',
'.fk .net-line-w svg .b,.net-line-w svg .b{font-weight:700}',
'.fk .net-line-w svg .net-line-bit,.net-line-w svg .net-line-bit{font:700 17px var(--fk-f-mono)}',
'.net-line-sig{fill:none;stroke:var(--fk-a);stroke-width:3;stroke-linejoin:miter}',
'.net-line-sig.net-line-b2{stroke:var(--fk-b)}.net-line-sig.net-line-b3{stroke:var(--fk-domain)}.net-line-sig.net-line-b4{stroke:var(--fk-ok)}.net-line-sig.net-line-ik{stroke:var(--fk-ink)}',
'.net-line-ax{stroke:var(--fk-ink2);stroke-width:1;fill:none}',
'.net-line-tk{stroke:var(--fk-hair);stroke-width:1;stroke-dasharray:4 4;fill:none}',
'.net-line-mid{stroke:var(--fk-hair);stroke-width:1;stroke-dasharray:1 4;fill:none}',
'.net-line-hit{fill:transparent;stroke:transparent}',
'.net-line-dot{fill:var(--fk-ink);stroke:var(--fk-ink);stroke-width:1.6}.net-line-dot.net-line-o{fill:var(--fk-paper)}',
'.net-line-flip{cursor:pointer}.net-line-flip rect{fill:var(--fk-a-fill);stroke:var(--fk-a);stroke-width:1.2}.net-line-flip:hover rect,.net-line-flip.net-line-ch rect{stroke-width:2.6}',
'.net-line-bad{fill:var(--fk-hit-fill);stroke:var(--fk-hit);stroke-width:1.5}',
'.net-line-br{stroke:var(--fk-ink);stroke-width:1.2;fill:none}',
'.net-line-u0{fill:var(--fk-a-fill);stroke:var(--fk-a)}.net-line-u1{fill:var(--fk-b-fill);stroke:var(--fk-b)}.net-line-u2{fill:var(--fk-domain-fill);stroke:var(--fk-domain)}.net-line-u3{fill:var(--fk-ok-fill);stroke:var(--fk-ok)}',
'.net-line-u0,.net-line-u1,.net-line-u2,.net-line-u3{stroke-width:1.6}',
'.net-line-none{fill:none;stroke:var(--fk-hair);stroke-width:1.2;stroke-dasharray:4 3}',
'.net-line-fb{fill:var(--fk-mark);stroke:var(--fk-ink);stroke-width:1.2}',
'.net-line-gd{fill:url(#net-line-hatch);stroke:var(--fk-ink2);stroke-width:1}',
'.net-line-area{fill:var(--fk-a-fill);stroke:var(--fk-a);stroke-width:2}',
'.net-line-pad{touch-action:none;user-select:none;-webkit-user-select:none;cursor:crosshair}',
'.net-line-pad .net-line-cell{fill:transparent}.net-line-pad .net-line-cell:hover{fill:var(--fk-a-fill)}',
'.net-line-cur{fill:none;stroke:var(--fk-b);stroke-width:2;stroke-dasharray:3 3;pointer-events:none}',
'.net-line-tip{font:400 14px/1.45 var(--f-ui,var(--fk-f-label));color:var(--muted,var(--fk-ink2));margin:0 0 6px}',
'.net-line-leg{font:400 14px/1.5 var(--fk-f-label);color:var(--fk-ink2);margin:8px auto 0;max-width:var(--fk-max,560px)}'].join('\n');
function css(){if(document.getElementById('net-line-css'))return;var s=document.createElement('style');s.id='net-line-css';s.textContent=CSS;document.head.appendChild(s)}
function f1(x){return Math.round(x*10)/10}
function e(x){return String(x==null?'':x).replace(/&(?!#?\w+;)/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function T(x,y,s,c,a){return '<text x="'+f1(x)+'" y="'+f1(y)+'"'+(c?' class="'+c+'"':'')+(a?' text-anchor="'+a+'"':'')+'>'+e(s)+'</text>'}
function P(d,c,x){return '<path d="'+d+'" class="'+c+'"'+(x||'')+'/>'}
function R(x,y,w,h,c,rx){return '<rect x="'+f1(x)+'" y="'+f1(y)+'" width="'+f1(Math.max(0,w))+'" height="'+f1(h)+'"'+(rx?' rx="'+rx+'"':'')+' class="'+c+'"/>'}
function G(ln,h,x){return '<g'+(ln?' data-ln="'+ln+'"':'')+(x||'')+'>'+h+'</g>'}
/* a span with two end ticks and its label */
function span(x1,x2,y,s,ln,below){var m=(x1+x2)/2,a=x2-x1>26?5:0;return G(ln,P('M'+f1(x1)+' '+(y-5)+'V'+(y+5)+'M'+f1(x2)+' '+(y-5)+'V'+(y+5)+'M'+f1(x1)+' '+y+'H'+f1(x2)+(a?'M'+f1(x1+a)+' '+(y-3)+'L'+f1(x1)+' '+y+'L'+f1(x1+a)+' '+(y+3)+'M'+f1(x2-a)+' '+(y-3)+'L'+f1(x2)+' '+y+'L'+f1(x2-a)+' '+(y+3):''),'net-line-br')+(s?T(m,below?y+18:y-8,s,'b','middle'):''))}
/* box: draws with paint(W) -> {h, s, after(svg)} at the real width, and again when the width changes */
function box(host,o,paint){css();host=typeof host==='string'?document.getElementById(host):host;if(!host)throw new Error('net-line: no host element');
 var F=FIGK.figure(host,{html:'<div class="net-line-w"></div>'+(o.legend?'<p class="net-line-leg">'+o.legend+'</p>':''),caption:o.caption||'',src:o.src||'',max:o.max||620}),w=F.fig.querySelector('.net-line-w'),W0=0;
 w.style.maxWidth=(o.max||620)+'px';w.style.margin='0 auto';if(!o.caption&&!o.src)F.cap.hidden=true;
 function width(){return Math.max(290,Math.min(o.max||620,Math.round(w.clientWidth||460)))}
 function draw(){var W=W0=width(),p=paint(W),H=Math.ceil(p.h);
  w.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" role="img" aria-label="'+e(o.title||p.title||'Figure').replace(/"/g,'&quot;')+'">'+p.s+'</svg>';if(p.after)p.after(w.firstChild)}
 draw();if(typeof ResizeObserver!=='undefined'){var ro=new ResizeObserver(function(){if(!w.isConnected){ro.disconnect();return}if(Math.abs(width()-W0)>6)draw()});ro.observe(w)}
 return {fig:F.fig,redraw:draw,host:w}}
function half(t){return t.perBit?[].concat.apply([],t.levels.map(function(x){return [x,x]})):t.levels}
function wavePath(L,x0,u,ym,a,pre){var d='',p=null;if(pre!=null){d='M'+f1(x0-12)+' '+f1(ym-pre*a)+'H'+f1(x0);p=pre}
 L.forEach(function(v,i){if(v==null){p=null;return}var x=x0+i*u/2,y=ym-v*a;d+=(p==null?'M'+f1(x)+' '+f1(y):(p!==v?'V'+f1(y):''))+'H'+f1(x+u/2);p=v});return d}
/* ---------- waves: line codes on one time ruler ---------- */
function waves(host,o){o=Object.assign({},o);var bits=String(o.bits||'').replace(/\s/g,''),ch=-1,n=bits.length||half(o.traces[0]).length/2,amp=o.amp||22,api;
 function paint(W){var x0=30,u=(W-x0-12)/n,s='',y=o.hide&&!o.numbers?8:34,top=y,i,hits='';
  var blocks=o.traces.map(function(t){var E=t.code&&!t.levels?NLE.encode({code:t.code,bits:bits,start:t.start,last:t.last}):null;return {t:t,E:E,C:t.code?NLE.CODES[t.code]:null,L:(E?E.levels:half(t)).map(function(v,i){return o.upto!=null&&i>=2*o.upto?null:v})}});
  blocks.forEach(function(b,k){var t=b.t,C=b.C,id=t.id||t.code||('t'+k),nm=t.name!=null?t.name:C?C.name:'',ny=y+18,ym=ny+12+amp,m=C&&C.mem&&b.E,uni=C&&C.fam==='unipolar';
   var run=0,rl=0;if(o.flat)b.L.forEach(function(v,i){rl=i&&v===b.L[i-1]?rl+.5:.5;run=Math.max(run,rl)});
   var memo=o.flat?'flat for '+(run===.5?'half a bit':run===1?'1 bit':run+' bits')+' at most':t.note!=null?t.note:m?(C.mem==='start'?'starts '+(b.E.start>0?'high':'low'):'last pulse was '+(b.E.last>0?'positive':'negative')):'',long=(nm+memo).length*7.4>W-x0-20;
   s+=T(x0,ny,nm,'b')+(memo&&!long?T(W-12,ny,memo,'s','end'):'');if(memo&&long){ny+=17;ym+=17;s+=T(x0,ny,memo,'s')}
   s+=P('M'+x0+' '+ym+'H'+(W-4)+'m-5 -3l5 3l-5 3','net-line-ax');
   s+=T(x0-15,ym-amp+5,uni?'V':'+','s','end')+T(x0-15,ym+5,'0','s','end')+(uni?'':T(x0-15,ym+amp+5,'−','s','end'));
   s+=G('tr:'+id,P(wavePath(b.L,x0,u,ym,amp,m&&C.mem==='start'?b.E.start:null),'net-line-sig'+(t.ink?' net-line-'+t.ink:'')));
   if(o.marks!==false&&m&&C.mem==='start')for(i=0;i<(o.upto!=null?o.upto:n);i++){var pv=i?b.L[2*i-1]:b.E.start,x=x0+i*u,inv=pv!==b.L[2*i];s+=G('st:'+(i+1)+' '+(inv?'inv':'noinv'),'<circle cx="'+f1(x)+'" cy="'+f1(ym-(inv?0:pv*amp))+'" r="4.6" class="net-line-dot'+(inv?'':' net-line-o')+'"/>')}
   if(t.mid||o.mid)for(i=0;i<n;i++)if(b.L[2*i]!==b.L[2*i+1]){var dn=b.L[2*i]>b.L[2*i+1]?1:-1,xm=x0+(i+.5)*u;s+=G('mid:'+(i+1),P('M'+f1(xm-5)+' '+f1(ym-dn*4)+'L'+f1(xm)+' '+f1(ym+dn*4)+'L'+f1(xm+5)+' '+f1(ym-dn*4),'net-line-sig'+(t.ink?' net-line-'+t.ink:'')))}
   y=ym+amp+16;if(t.answer){for(i=0;i<n;i++)s+=G('ans:'+id,T(x0+(i+.5)*u,y+8,t.answer[i],'net-line-bit','middle'));y+=24}});
  if(o.upto>0&&o.upto<n)s+=R(x0+(o.upto-1)*u+1,top-2,u-2,y-top-6,'net-line-none',4);
  for(i=0;i<n;i++)hits+=G('bit:'+(i+1),R(x0+i*u,top-2,u,y-top-4,o.bad===i+1?'net-line-bad':'net-line-hit',4));
  var g='';for(i=0;i<=n;i++)g+=P('M'+f1(x0+i*u)+' '+(top-4)+'V'+(y-6),'net-line-tk');
  for(i=0;i<n;i++){var cx=x0+(i+.5)*u,lab=o.hide?String(i+1):bits[i],bw=Math.min(u-5,34);if(o.hide&&!o.numbers)continue;
   g+=o.flip?G('b:'+(i+1),R(cx-bw/2,3,bw,25,'',5)+T(cx,21,lab,'net-line-bit','middle'),' class="net-line-flip'+(ch===i?' net-line-ch':'')+'" tabindex="0" role="button" data-i="'+i+'" aria-label="Bit '+(i+1)+' is '+lab+', press to flip it"'):G('b:'+(i+1),T(cx,21,lab,o.hide?'s':'net-line-bit','middle'))}
  return {h:y,s:g+hits+s,title:o.title||(o.hide?'Waveform':'Bits '+bits+' drawn as '+blocks.map(function(b){return b.t.name||b.C&&b.C.name||'a waveform'}).join(', ')),
   after:function(svg){if(o.flip)[].forEach.call(svg.querySelectorAll('.net-line-flip'),function(g){function go(){var i=+g.dataset.i;bits=bits.slice(0,i)+(bits[i]==='1'?'0':'1')+bits.slice(i+1);ch=i;api.redraw();if(o.onflip)o.onflip(bits,i);var q=api.host.querySelector('[data-i="'+i+'"]');if(q)q.focus({preventScroll:true})}
     g.onclick=go;g.onkeydown=function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();go()}}})}}}
 api=box(host,o,paint);api.set=function(x){if(x.bits!=null){bits=x.bits;n=bits.length}Object.assign(o,x);ch=-1;api.redraw()};api.bits=function(){return bits};return api}
/* ---------- multi: signals with named levels, the bits above each signal element ---------- */
function multi(host,o){return box(host,o,function(W){var x0=o.x0||62,s='',y=6;o.signals.forEach(function(g,k){var n=g.levels.length,u=(W-x0-12)/n,L=g.n,st=L>2?22:34,yb=y+58+(L-1)*st;
   s+=span(x0,W-12,y+18,g.note,'note:'+(k+1));g.levels.forEach(function(v,i){s+=P('M'+f1(x0+i*u)+' '+(y+26)+'V'+(yb+8),'net-line-tk')+G('el:'+(k+1)+','+(i+1),T(x0+(i+.5)*u,y+40,g.labels[i],'b','middle'))});s+=P('M'+f1(W-12)+' '+(y+26)+'V'+(yb+8),'net-line-tk');
   for(var j=0;j<L;j++)s+=T(x0-8,yb-j*st+5,'Level '+(j+1),'s','end')+P('M'+x0+' '+(yb-j*st)+'H'+(W-8),'net-line-mid');
   var d='';g.levels.forEach(function(v,i){var yy=yb-v*st;d+=(i?'V':'M'+x0+' ')+yy+'H'+f1(x0+(i+1)*u)});s+=G('sig:'+(k+1),P(d,'net-line-sig'+(k?' net-line-b2':'')));y=yb+30});return {h:y-8,s:s}})}
/* ---------- sine: one or more waves, each on its own axis, all sharing the same time ---------- */
function sine(host,o){return box(host,o,function(W){var x0=o.x0||14,x1=W-14,s='',y=0,w=x1-x0;
 o.rows.forEach(function(r,k){var amp=r.amp||o.amp||30,max=r.max||Math.max.apply(0,r.parts.map(function(p){return p.A}))||1,ny=y+18,hd=r.period||r.second?24:0,long=r.note&&((r.name||'')+r.note).length*7.2>W-28;if(long)ny+=0;
  var ym=ny+(long?17:0)+10+hd+amp,hy=ny+(long?17:0);
  s+=G('row:'+(k+1),T(x0,ny,r.name||'','b'))+(r.note?long?T(x0,ny+17,r.note,'s'):T(x1,ny,r.note,'s','end'):'');
  s+=P('M'+x0+' '+ym+'H'+(W-3)+'m-5 -3l5 3l-5 3','net-line-ax')+P('M'+x0+' '+(ym-amp-8)+'V'+(ym+amp+4),'net-line-ax');
  function val(t,ps){return ps.reduce(function(a,p){return a+p.A*Math.sin(2*Math.PI*p.f*(t-(p.d||0))+(p.ph||0)*Math.PI/180)},0)}
  function curve(ps,c,N,ln){var d='';for(var i=0;i<=N;i++){var t=o.T*i/N;d+=(i?'L':'M')+f1(x0+w*i/N)+' '+f1(ym-val(t,ps)/max*amp)}return G(ln,P(d,c))}
  var N=Math.max(200,Math.ceil(w/1.5)),p0=r.parts[0];
  if(r.square){var q='M'+x0+' '+ym,cy=Math.round(o.T*r.square*2);for(var i=0;i<cy;i++)q+='V'+f1(ym-(i%2?-1:1)*amp*.78)+'H'+f1(x0+w*(i+1)/(o.T*r.square*2));s+=G('square:'+(k+1),P(q+'V'+ym,'net-line-ax',' style="stroke-dasharray:4 3"'))}
  if(r.each)r.parts.forEach(function(p,j){s+=curve([p],'net-line-sig'+(j?' net-line-b'+(j+1):''),N,'part:'+(j+1))});
  else s+=curve(r.parts,'net-line-sig'+(r.ink?' net-line-'+r.ink:''),N,'wave:'+(k+1));
  if(r.peak){var xp=x0+w*((.25-(p0.ph||0)/360)/p0.f)/o.T;if(xp<x0)xp+=w/p0.f/o.T;s+=G('peak:'+(k+1),P('M'+f1(xp)+' '+ym+'V'+f1(ym-p0.A/max*amp),'net-line-br')+(r.period||r.second?T(xp+7,ym+17,r.peak,'b ko'):T(xp+6,ym-amp-3,r.peak,'b ko')))}
  if(r.period)s+=span(x0,x0+w/p0.f/o.T,hy+26,'','period:'+(k+1))+T(x0+w/p0.f/o.T+8,hy+31,r.period,'b');
  if(r.second)s+=span(x0,x0+w/o.T,hy+28,r.second,'second:'+(k+1));
  if(r.shift){var xs=x0+w*(r.shift[0]/p0.f)/o.T;s+=span(x0,xs,ym+amp+12,'','shift:'+(k+1))+T(xs+8,ym+amp+17,r.shift[1],'b')}
  y=ym+amp+(r.shift?30:14)});
 if(o.axis)s+=T(x1,y+8,o.axis,'s','end');return {h:y+(o.axis?14:0),s:s}})}
/* ---------- spectrum: lines or an area over a frequency axis, with the bandwidth measured ---------- */
function spectrum(host,o){return box(host,o,function(W){var pts=o.lines||o.area,fs=pts.map(function(p){return p[0]}),mn=Math.min.apply(0,fs),mx=Math.max.apply(0,fs),gap=(mx-mn||mx||1)*.12,lo=o.lo!=null?o.lo:mn-gap,hi=o.hi!=null?o.hi:mx+gap,A=o.A||Math.max.apply(0,pts.map(function(p){return p[1]})),
  x0=o.peak?52:16,x1=W-18,top=26,yb=top+(o.h||96),s=T(2,14,'Amplitude','s'),X=function(f){return x0+(x1-x0)*(f-lo)/(hi-lo)};
  s+=P('M'+x0+' '+(top-6)+'V'+yb+'H'+(W-4)+'m-5 -3l5 3l-5 3','net-line-ax');
  if(o.peak)s+=T(x0-6,top+9,o.peak,'s','end')+P('M'+x0+' '+(top+4)+'H'+f1(X(pts.reduce(function(a,p){return p[1]===A?p:a})[0])),'net-line-mid');
  if(o.area)s+=G('area',P('M'+pts.map(function(p){return f1(X(p[0]))+' '+f1(yb-(yb-top-4)*p[1]/A)}).join('L')+'L'+f1(X(mx))+' '+yb+'L'+f1(X(mn))+' '+yb+'z','net-line-area'));
  else pts.forEach(function(p,j){s+=G('f:'+p[0],P('M'+f1(X(p[0]))+' '+yb+'V'+f1(yb-Math.max(3,(yb-top-4)*p[1]/A)),'net-line-sig'+(o.colors&&j?' net-line-b'+(j+1):''),' style="stroke-width:'+(o.thick||5)+'"'))});
  (o.ticks||fs).forEach(function(t){var f=t.length?t[0]:t,l=t.length?t[1]:t;s+=T(X(f),yb+18,l,'','middle')});
  var y=yb+24;if(o.bw){s+=span(X(o.bwFrom!=null?o.bwFrom:mn),X(o.bwTo!=null?o.bwTo:mx),y+12,o.bw,'bw',true);y+=34}
  s+=T(x1,y+12,'Frequency'+(o.unit?' ('+o.unit+')':''),'s','end');return {h:y+18,s:s}})}
/* ---------- bands: FDM channels side by side, with guard bands ---------- */
function bands(host,o){return box(host,o,function(W){var F=NLE.fdm(o),x0=14,x1=W-14,f0=o.from||0,X=function(f){return x0+(x1-x0)*(f-f0)/F.total},u=o.unit||'kHz',h=44,yb=o.guard?96:60,n=F.channels.length,wd=X(F.channels[0][1])-X(F.channels[0][0]),
  s='<defs><pattern id="net-line-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V6" stroke="var(--fk-ink2)" stroke-width="1.6"/></pattern></defs>';
  F.channels.forEach(function(c,i){var a=X(c[0]),b=X(c[1]),r=Math.min(9,(b-a)/4);s+=G('ch:'+(i+1),'<path d="M'+f1(a)+' '+yb+'V'+f1(yb-h+r)+'q0 -'+f1(r)+' '+f1(r)+' -'+f1(r)+'H'+f1(b-r)+'q'+f1(r)+' 0 '+f1(r)+' '+f1(r)+'V'+yb+'z" class="net-line-u'+(i%4)+'"/>'+(wd>18?T((a+b)/2,yb-h/2+5,o.names?o.names[i]:wd>62?o.b+' '+u:String(o.b),'b','middle'):''));
   if(i&&o.guard)s+=G('guard guard:'+i,R(X(F.channels[i-1][1]),yb-h,a-X(F.channels[i-1][1]),h,'net-line-gd'));
   if(o.from!=null&&o.edges!==false)s+=T(a,yb+17,c[0],'s',i?'middle':'start')+(i===n-1?T(b,yb+17,c[1],'s','end'):'')});
  if(o.guard){var g1=X(F.channels[0][1]),g2=X(F.channels[1][0]);s+=G('guard',P('M'+f1((g1+g2)/2)+' '+(yb-h-3)+'V'+(yb-h-15),'net-line-br')+T(Math.max(80,(g1+g2)/2),yb-h-21,o.guardLabel||'guard band, '+(o.gtext||o.guard+' '+u),'b','middle'))}
  s+=P('M'+x0+' '+yb+'H'+(W-3)+'m-5 -3l5 3l-5 3','net-line-ax');var y=yb+(o.from!=null&&o.edges!==false?24:8);
  if(o.total!==false){s+=span(x0,x1,y+14,o.total||F.total+' '+u,'total',true);y+=34}return {h:y+20,s:s+T(x1,y+14,'Frequency','s','end')}})}
/* ---------- tdm: the inputs above, the link below, one time ruler, first unit sent at the left ---------- */
function tdm(host,o){return box(host,o,function(W){var I=o.inputs,n=I.length,k=Math.max.apply(0,I.map(function(x){return x.units.length})),x0=o.x0||Math.max(26,Math.max.apply(0,I.map(function(x){return x.name.length}))*7.6+12),x1=W-8,w=x1-x0,u=w/k,s='',y=o.T?30:8,fb=o.framing,f=NLE.slotFrames({inputs:I.map(function(x){return x.units}),slots:o.statSlots}),yt=y-4;
  if(o.T)s+=span(x0,x0+u,20,o.T,'in');
  for(var i=0;i<n;i++){s+=T(x0-8,y+20,I[i].name,'b','end')+P('M'+f1(x0)+' '+(y+30)+'H'+x1,'net-line-ax');
   I[i].units.forEach(function(q,j){if(q)s+=G('u:'+q+' src:'+(i+1),R(x0+j*u+3,y+4,u-6,24,'net-line-u'+(i%4),3)+T(x0+(j+.5)*u,y+21,q,'b','middle'))});y+=36}
  for(i=0;i<=k;i++)s+=P('M'+f1(x0+i*u)+' '+yt+'V'+(y+30),'net-line-tk');
  y+=14;
  function link(fr,label,sync){var z=T(sync&&!o.stat?x0:2,y+12,label,'b'),a0=x0,fw,q,ww,sc=o.statSlots||Math.max(1,n-1);y+=20;fw=sync?u:Math.min(u,w/fr.length);ww=fw-4;q=fb&&sync?Math.max(15,ww*.09):0;
    fr.forEach(function(F,j){var a=a0+j*fw+2,m=sync?n:sc,sw=(ww-q)/m;z+=G((sync?'frame:':'sframe:')+(j+1),R(a,y,ww,30,'net-line-none'));if(q)z+=G('fb fb:'+(j+1),R(a,y+2,q,26,'net-line-fb')+T(a+q/2,y+20,fb[j%fb.length],'b','middle'));
     F.forEach(function(c,i){var bx=a+q+i*sw;z+=c?G('u:'+c+' slot:'+(j+1)+','+(i+1),R(bx+1,y+2,sw-2,26,'net-line-u'+(I.findIndex(function(x){return x.units.indexOf(c)>=0})%4),2)+(sw>19?T(bx+sw/2,y+20,c,'b','middle'):'')):G('empty',R(bx+1,y+2,sw-2,26,'net-line-none',2))});
     z+=T(a+ww/2,y+46,'Frame '+(j+1),'s','middle')});y+=52;
    if(o.slot&&sync){var s1=(ww-q)/n;z+=span(a0+2+q,a0+2+q+s1,y+8,'','slot')+T(a0+2+q+s1+8,y+13,o.slot,'b');y+=20}return z}
  s+=link(f.sync,o.link||(o.stat?'Synchronous TDM':'The link'),true);
  if(o.stat){y+=12;s+=link(f.stat,'Statistical TDM',false)}
  return {h:y+(o.time===false?0:12),s:s+(o.time===false?'':T(x1,y+6,'time','s','end'))}})}
/* ---------- the wave pad: {code, bits, start, levels?, locked} -> {value(), set(), mark(bit), lock()} ---------- */
function pad(host,o){css();host=typeof host==='string'?document.getElementById(host):host;var C=NLE.CODES[o.code],bits=String(o.bits).replace(/\s/g,''),n=bits.length,L=(o.levels||[]).slice(),whole=!C.half,lv=C.levels,bad=0,cur=0,W0=0,down=false;while(L.length<2*n)L.push(null);
 host.innerHTML='<div class="net-line-w net-line-pad" tabindex="0" role="application" aria-label="Wave pad, '+n+' bits. Left and right arrows move, up and down arrows set the level."></div>';var w=host.firstChild;w.style.maxWidth='660px';
 function width(){return Math.max(280,Math.min(660,w.clientWidth||460))}
 function step(i,v){if(o.locked)return;if(whole){i-=i%2;L[i]=L[i+1]=v}else L[i]=v;bad=0}
 function draw(){var W=W0=width(),x0=30,per=Math.max(2,Math.min(n,Math.floor((W-x0-10)/(whole?42:56))));if(n%per===1&&per>2&&n>per)per--;
  var u=(W-x0-10)/per,rows=Math.ceil(n/per),z=32,s='',y=0;
  for(var r=0;r<rows;r++){var a=r*per,m=Math.min(per,n-a),top=y+30,H=z*lv.length,i,Y=function(v){return top+z*(lv.indexOf(v)+.5)};
   for(i=0;i<m;i++)s+=T(x0+(i+.5)*u,y+20,bits[a+i],'net-line-bit','middle')+(bad===a+i+1?R(x0+i*u,top,u,H,'net-line-bad',4):'');
   for(i=0;i<=m;i++)s+=P('M'+f1(x0+i*u)+' '+(y+8)+'V'+(top+H),'net-line-tk');
   lv.forEach(function(v){s+=P('M'+x0+' '+Y(v)+'H'+f1(x0+m*u),'net-line-mid')+T(x0-13,Y(v)+5,v>0?(C.fam==='unipolar'?'V':'+'):v<0?'−':'0','s','end')});
   var cells=whole?m:2*m,cw=whole?u:u/2,pv=a?L[2*a-1]:C.mem==='start'?(o.start==null?1:o.start):null,d='',p=pv;if(pv!=null)d='M'+(x0-9)+' '+Y(pv)+'H'+x0;
   for(i=0;i<2*m;i++){var v=L[2*a+i];if(v==null){p=null;continue}var x=x0+i*u/2;d+=(p==null?'M'+f1(x)+' '+Y(v):p!==v?'V'+Y(v):'')+'H'+f1(x+u/2);p=v}
   if(d)s+=P(d,'net-line-sig',' style="pointer-events:none"');
   for(i=0;i<cells;i++)lv.forEach(function(v,q){s+='<rect class="net-line-cell" x="'+f1(x0+i*cw)+'" y="'+(top+q*z)+'" width="'+f1(cw)+'" height="'+z+'" data-h="'+(whole?2*(a+i):2*a+i)+'" data-v="'+v+'"/>'});
   if(!o.locked&&document.activeElement===w&&cur>=2*a&&cur<2*(a+m))s+=R(x0+Math.floor((cur-2*a)/(whole?2:1))*cw+1,top+1,cw-2,H-2,'net-line-cur',3);
   y=top+H+14}
  w.innerHTML='<svg viewBox="0 0 '+W+' '+y+'" width="'+W+'" height="'+y+'" aria-hidden="true">'+s+'</svg>'}
 function at(ev){var t=document.elementFromPoint(ev.clientX,ev.clientY);if(!t||!w.contains(t)||!t.dataset||t.dataset.h==null)return;cur=+t.dataset.h;if(L[cur]!==+t.dataset.v){step(cur,+t.dataset.v);draw()}}
 w.addEventListener('pointerdown',function(ev){if(o.locked)return;down=true;w.focus({preventScroll:true});at(ev);ev.preventDefault()});w.addEventListener('pointermove',function(ev){if(down&&!o.locked)at(ev)});
 ['pointerup','pointercancel','pointerleave'].forEach(function(t){w.addEventListener(t,function(){down=false})});
 w.addEventListener('focus',function(){draw()});w.addEventListener('blur',function(){draw()});
 w.addEventListener('keydown',function(ev){if(o.locked)return;var st=whole?2:1,k=ev.key;if(k==='ArrowRight')cur=Math.min(2*n-st,cur+st);else if(k==='ArrowLeft')cur=Math.max(0,cur-st);else if(k==='ArrowUp'||k==='ArrowDown'){var j=lv.indexOf(L[cur]);j=j<0?(k==='ArrowUp'?0:lv.length-1):Math.max(0,Math.min(lv.length-1,j+(k==='ArrowUp'?-1:1)));step(cur,lv[j])}else return;ev.preventDefault();ev.stopPropagation();draw()});
 draw();if(typeof ResizeObserver!=='undefined'){var ro=new ResizeObserver(function(){if(!w.isConnected){ro.disconnect();return}if(Math.abs(width()-W0)>6)draw()});ro.observe(w)}
 return {value:function(){return L.slice()},set:function(x){L=x.slice();bad=0;draw()},mark:function(b){bad=b;draw()},lock:function(){o.locked=true;draw()}}}
/* figure(host, {kind, ...}): what a Practice item's fig:{sys:'net-line', kind:'waves', ...} calls */
var KINDS={waves:waves,multi:multi,sine:sine,spectrum:spectrum,bands:bands,tdm:tdm};
function figure(host,o){var f=KINDS[o.kind||'waves'];if(!f)throw new Error('net-line: unknown figure kind '+o.kind);return f(host,o)}
return {figure:figure,waves:waves,multi:multi,sine:sine,spectrum:spectrum,bands:bands,tdm:tdm,pad:pad,box:box,css:css,svg:{T:T,P:P,R:R,G:G,span:span}}
})();
