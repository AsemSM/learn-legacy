/* net-switch figures (on the figure kit, design/figures.js). Every figure opens complete; at most one control, a row of states.
   Entry for questions: figure(host, {fig:'lan'|'topo'|'domains'|'stp'|'dump'|'fields'|'strip'|'table', ...}). README.md has one example each. */
var NSF=(function(E){
var D=typeof document!=='undefined'?document:null;
function FK(){var f=typeof window!=='undefined'&&window.FIGK;if(!f)throw new Error('net-switch figures need the figure kit.');return f}
function hostOf(h){var e=typeof h==='string'?D.getElementById(h):h;if(!e)throw new Error('net-switch: no host '+h);return e}
function x(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
var CSS=[
'.net-switch svg .z{fill:none;stroke-linecap:round;stroke-linejoin:round}',
'.net-switch svg .w{stroke:var(--fk-ink);stroke-width:1.6;fill:none}',
'.net-switch svg .w.dim{stroke:var(--fk-hair)}',
'.net-switch svg .w.in{stroke:var(--fk-a);stroke-width:3.4}',
'.net-switch svg .w.ok{stroke:var(--fk-ok);stroke-width:3.4}',
'.net-switch svg .w.hit{stroke:var(--fk-hit);stroke-width:3;stroke-dasharray:7 4}',
'.net-switch svg .w.tree{stroke:var(--fk-ok);stroke-width:3.6}',
'.net-switch svg .w.block{stroke:var(--fk-hit);stroke-width:2.2;stroke-dasharray:3 7}',
'.net-switch svg .w.cut{stroke:var(--fk-hair);stroke-width:1.6;stroke-dasharray:2 5}',
'.net-switch svg .w.trunk{stroke-width:4}',
'.net-switch sub,.net-switch sup{font-size:13px;line-height:0}','.net-switch svg .env{fill:var(--fk-mark);stroke:var(--fk-ink);stroke-width:1.6;stroke-linejoin:round}.net-switch svg .badge{fill:var(--fk-mark);stroke:var(--fk-ink);stroke-width:1.4}',
'.net-switch svg .ar{fill:var(--fk-ink)}.net-switch svg .ar.in{fill:var(--fk-a)}.net-switch svg .ar.ok{fill:var(--fk-ok)}.net-switch svg .ar.hit{fill:var(--fk-hit)}',
'.net-switch svg .box{fill:var(--fk-paper);stroke:var(--fk-ink);stroke-width:1.6}',
'.net-switch svg .box.sw{fill:var(--fk-a-fill);stroke:var(--fk-a)}.net-switch svg .box.hub{fill:var(--fk-b-fill);stroke:var(--fk-b)}',
'.net-switch svg .box.root{fill:var(--fk-mark);stroke:var(--fk-ink);stroke-width:2.4}.net-switch svg .under{fill:var(--fk-paper)}',
'.net-switch svg .pn{font-size:14px;font-weight:600}',
'.net-switch{min-width:0}.fk .net-switch svg text{font-size:15px}.fk .net-switch svg .s{font-size:14px}.fk .net-switch svg .n{font-size:15px}.fk .net-switch svg .big{font-size:20px}.fk .net-switch svg .pn{font-size:14px}',
'.net-switch svg .t-in{fill:var(--fk-a);font-weight:600}.net-switch svg .t-ok{fill:var(--fk-ok);font-weight:600}.net-switch svg .t-hit{fill:var(--fk-hit);font-weight:600}',
'.fk .sm.net-switch-bar{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:0 auto 12px;max-width:none}',
'.fk .sm.net-switch-bar>button{all:unset;box-sizing:border-box;min-height:40px;padding:0 13px;border:1.5px solid var(--fk-hair);border-radius:8px;color:var(--fk-ink);font:600 14.5px/38px var(--fk-f-label);cursor:pointer;text-align:center}',
'.fk .sm.net-switch-bar>button:hover{border-color:var(--fk-ink2)}.fk .sm.net-switch-bar>button:focus-visible{outline:2px solid var(--fk-a);outline-offset:2px}',
'.fk .sm.net-switch-bar>button[aria-pressed=true]{background:var(--fk-a-fill);border-color:var(--fk-a);box-shadow:inset 0 0 0 1px var(--fk-a)}',
'@media (max-width:600px){.fk .sm.net-switch-bar>button{min-height:44px;line-height:42px}}',
'.net-switch-low{display:flex;flex-wrap:wrap;gap:10px 26px;align-items:flex-start;justify-content:center;margin:10px 0 0}',
'.net-switch-say{font:400 15.5px/1.45 var(--fk-f-label);color:var(--fk-ink);margin:0;max-width:30ch;flex:1 1 200px}',
'.net-switch-say.wide{max-width:60ch;text-align:center}',
'.net-switch-say b{font-weight:700}',
'.net-switch table.net-switch-t{border-collapse:collapse;font:400 14.5px/1.3 var(--fk-f-label);color:var(--fk-ink);margin:0;width:auto;background:none}',
'.net-switch-t caption{text-align:left;font-weight:600;color:var(--fk-ink2);font-size:13.5px;padding:0 8px 3px;white-space:nowrap}',
'.net-switch table.net-switch-t tr>th,.net-switch table.net-switch-t tr>td{border:1px solid var(--fk-hair)!important;padding:4px 11px;text-align:left;background:none;color:inherit}.net-switch-t th{font-weight:600;color:var(--fk-ink2)}',
'.net-switch table.net-switch-t tr>td.m{font-family:var(--fk-f-mono);font-size:13.5px}.net-switch table.net-switch-t tr.new>td{background:var(--fk-mark)}.net-switch table.net-switch-t tr.none>td{color:var(--fk-ink2)}',
'.net-switch-dump{font:500 16px/1.9 var(--fk-f-mono);color:var(--fk-ink);display:grid;grid-template-columns:auto 1fr;gap:0 16px;width:max-content;max-width:100%;margin:0 auto}',
'.net-switch-dump i{font:400 13.5px/2.25 var(--fk-f-label);color:var(--fk-ink2)}.net-switch-dump span{display:flex;flex-wrap:wrap;gap:0 11px}.net-switch-dump b{font-weight:500}',
'@media (max-width:600px){.net-switch-dump{font-size:15px;gap:0 9px}.net-switch-dump i{font-size:13px;line-height:2.15}.net-switch-dump span{gap:0 6px}}',
'.net-switch-f{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}',
'.net-switch-f>div{border:1.5px solid var(--fk-hair);border-radius:8px;padding:7px 11px 8px;min-width:0;background:var(--fk-paper)}',
'.net-switch-f .nm{display:block;font:600 14px/1.3 var(--fk-f-label);color:var(--fk-ink2)}.net-switch-f .by{display:block;font:600 16.5px/1.6 var(--fk-f-mono);color:var(--fk-ink);overflow-wrap:anywhere}.net-switch-f .vl{display:block;font:600 14px/1.35 var(--fk-f-label);color:var(--fk-a)}',
'.net-switch-f>div.hot{border-color:var(--fk-a);background:var(--fk-a-fill)}.net-switch-f>div.b{border-color:var(--fk-b);background:var(--fk-b-fill)}.net-switch-f>div.b .vl{color:var(--fk-b)}'];
function css(){if(FK().css)FK().css();if(D.getElementById('net-switch-css'))return;var s=D.createElement('style');s.id='net-switch-css';s.textContent=CSS.join('\n');D.head.appendChild(s)}
function shell(host,o,html){css();var h=hostOf(host);if(h.classList.contains('qb-fig1')){var one=h.parentNode&&h.parentNode.children.length<2;h.style.flex='1 1 '+(one?Math.min(o.max||600,560):260)+'px';h.style.maxWidth=(o.max||600)+'px'}var F=FK().figure(h,{html:'<div class="net-switch">'+html+'</div>',caption:o.caption||'',max:o.max||600});
  F.root=F.fig.querySelector('.net-switch');F.fig.style.margin=o.margin||'6px 0';if(!o.caption)F.cap.style.display='none';return F}
/* an svg drawn at its real width: paint(svg,W) runs now and whenever the width changes, so text and devices keep their size on a phone.
   Returns {svg, redraw}. paint returns the height. */
function stage(root,o,paint){var s=D.createElementNS('http://www.w3.org/2000/svg','svg'),last=0;s.setAttribute('role','img');s.setAttribute('aria-label',o.title||'');root.appendChild(s);
  function go(){var W=Math.max(250,Math.min(o.max||600,Math.floor(root.clientWidth||560)));last=W;s.innerHTML='';s.style.width=W+'px';s.style.maxWidth='100%';var H=paint(s,W);s.setAttribute('viewBox','0 0 '+W+' '+H)}
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(function(){if(root.isConnected&&root.clientWidth&&Math.abs(Math.min(o.max||600,root.clientWidth)-last)>2)go()}).observe(root);
  return {svg:s,redraw:go}}
function low(root){var d=D.createElement('div');d.className='net-switch-low';root.appendChild(d);return d}
/* a row of states: calls draw(i); opens on index open */
function bar(root,labels,open,draw,name){if(labels.length<2){draw(open||0);return}
  var b=D.createElement('div');b.className='sm net-switch-bar';b.setAttribute('role','group');b.setAttribute('aria-label',name||'Show');
  b.innerHTML=labels.map(function(l,i){return '<button type="button" aria-pressed="'+(i===open)+'">'+l+'</button>'}).join('');root.insertBefore(b,root.firstChild);
  var bs=[].slice.call(b.children);bs.forEach(function(e,i){e.onclick=function(){bs.forEach(function(q,j){q.setAttribute('aria-pressed',String(i===j))});draw(i)}});draw(open)}

/* ---------- one device or host, drawn around its centre ---------- */
var SZ={host:[16,13],hub:[36,14],'switch':[38,16],bridge:[34,15],router:[25,25],lan:[38,17],server:[12,19],net:[46,20],bus:[0,0]};
function half(n){var s=SZ[n.t]||SZ.host;return [n.w?n.w/2:s[0],n.h?n.h/2:s[1]]}
function isHost(n){return n.t==='host'||!n.t}
function node(g0,n){var K=FK(),g=K.el('g',{'data-n':n.id,'data-ln':n.ln||('n:'+n.id)},g0),X=n.x,Y=n.y,h=half(n),lab=n.label==null?n.id:n.label,c=n.cls?' '+n.cls:'',ko=n.nk?'':' ko';
  if(isHost(n)){K.el('rect',{x:X-16,y:Y-13,width:32,height:21,rx:2,'class':'box'+c},g);K.el('path',{d:'M'+(X-5)+' '+(Y+8)+'v4h10v-4M'+(X-11)+' '+(Y+14)+'h22','class':'ink'},g);if(lab)K.text(g,X,Y+(n.up?-20:31),lab,'b'+ko,'middle')}
  else if(n.t==='server'){K.el('rect',{x:X-11,y:Y-19,width:22,height:33,rx:2,'class':'box'},g);K.el('path',{d:'M'+(X-6)+' '+(Y-12)+'h12M'+(X-6)+' '+(Y-6)+'h12','class':'ink'},g);if(lab)K.text(g,X,Y+31,lab,'b ko','middle')}
  else if(n.t==='bus'){K.el('path',{d:'M'+(X-n.w/2)+' '+Y+'h'+n.w,'class':'ink',style:'stroke-width:5'},g);if(lab)K.text(g,X-n.w/2,Y+22,lab,'s')}
  else if(n.t==='router'){K.el('circle',{cx:X,cy:Y,r:25,'class':'under'},g);K.el('circle',{cx:X,cy:Y,r:25,'class':'box'+c},g);K.text(g,X,Y+5,lab,'b','middle')}
  else if(n.t==='lan'||n.t==='net'){K.el('ellipse',{cx:X,cy:Y,rx:h[0],ry:h[1],'class':'under'},g);K.el('ellipse',{cx:X,cy:Y,rx:h[0],ry:h[1],'class':'box'+c},g);K.text(g,X,Y+5,lab,n.t==='net'?'s':'','middle')}
  else{K.el('rect',{x:X-h[0],y:Y-h[1],width:h[0]*2,height:h[1]*2,rx:5,'class':'under'},g);K.el('rect',{x:X-h[0],y:Y-h[1],width:h[0]*2,height:h[1]*2,rx:5,'class':'box '+(n.t==='hub'?'hub':'sw')+c},g);K.text(g,X,Y+5,lab,'b','middle')}
  if(n.sub)K.text(g,X+(n.sdx||0),Y+(n.sdy!=null?n.sdy:isHost(n)||n.t==='server'?48:h[1]+18),n.sub,(n.subc||'s')+ko,n.sa||'middle').innerHTML=n.sub;
  if(n.badge!=null){var bx=X+(n.bdx==null?h[0]:n.bdx),by=Y+(n.bdy==null?-h[1]:n.bdy);K.el('circle',{cx:bx,cy:by,r:11,'class':'under'},g);K.el('circle',{cx:bx,cy:by,r:11,'class':'badge'},g);K.text(g,bx,by+5,String(n.badge),'b','middle')}
  return g}
/* frames on the move: legs [{p:[[x,y],...], at, ms, show:[elements]}]. Each is a small envelope that runs along its points; the elements in
   show stay hidden until the leg starts. Nothing moves with reduced motion, and the end state is the drawing as it stands. */
function still(){return typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches}
function fly(svg,legs){if(still()||typeof requestAnimationFrame==='undefined')return;var t0=null,L=legs.map(function(l){(l.show||[]).forEach(function(e){e.style.opacity=0});
    var g=FK().el('g',{opacity:0,'aria-hidden':'true'},svg);FK().el('path',{d:'M-11 -7.5h22v15h-22z','class':'under'},g);FK().el('path',{d:'M-11 -7.5h22v15h-22zM-11 -7.5L0 1.5L11 -7.5','class':'env'},g);
    var d=[0],n=l.p.length;for(var i=1;i<n;i++)d[i]=d[i-1]+Math.hypot(l.p[i][0]-l.p[i-1][0],l.p[i][1]-l.p[i-1][1]);return {l:l,g:g,d:d,on:false}});
  function step(t){if(!svg.isConnected)return;if(t0===null)t0=t;var left=false;L.forEach(function(q){var l=q.l,k=(t-t0-l.at)/l.ms;if(k<0){left=true;return}
      if(!q.on){q.on=true;(l.show||[]).forEach(function(e){e.style.opacity=''})}if(k>=1){q.g.setAttribute('opacity',0);return}left=true;
      k=k<.5?2*k*k:1-2*(1-k)*(1-k);var D=q.d[q.d.length-1]*k,i=1;while(i<q.d.length-1&&q.d[i]<D)i++;var a=l.p[i-1],b=l.p[i],f=(D-q.d[i-1])/((q.d[i]-q.d[i-1])||1);
      q.g.setAttribute('opacity',1);q.g.setAttribute('transform','translate('+(a[0]+(b[0]-a[0])*f)+' '+(a[1]+(b[1]-a[1])*f)+')')});
    if(left)requestAnimationFrame(step)}
  requestAnimationFrame(step)}
/* the point where a line from a to b leaves a's outline */
function edgePt(a,b){var h=half(a),dx=b.x-a.x,dy=b.y-a.y,L=Math.sqrt(dx*dx+dy*dy)||1,u=dx/L,v=dy/L,r;
  if(a.t==='router')r=25;else if(a.t==='lan'||a.t==='net')r=1/Math.sqrt(u*u/(h[0]*h[0])+v*v/(h[1]*h[1]));else r=Math.min(u?Math.abs(h[0]/u):1e9,v?Math.abs(h[1]/v):1e9);
  r=Math.min(L/2,r);return {x:a.x+u*r,y:a.y+v*r,u:u,v:v}}
function arrow(g,x0,y0,u,v,c){var s=10;FK().el('path',{d:'M'+x0+' '+y0+'L'+(x0-u*s-v*s*.55)+' '+(y0-v*s+u*s*.55)+'L'+(x0-u*s+v*s*.55)+' '+(y0-v*s-u*s*.55)+'z','class':'ar '+(c||'')},g)}
/* links: {a,b,cls,pa,pb,label,arrow:'b'|'a'|'ab'}; pa, pb = the port number at each end */
function link(g0,N,l){var K=FK(),a=N[l.a],b=N[l.b];if(!a||!b)return;var p,q,g=K.el('g',{'data-e':l.a+','+l.b,'data-ln':l.ln||('e:'+l.a+'-'+l.b+' e:'+l.b+'-'+l.a)},g0);
  if(a.t==='bus'){p={x:b.x,y:a.y,u:0,v:b.y<a.y?-1:1};q=edgePt(b,{x:b.x,y:a.y})}
  else if(b.t==='bus'){p=edgePt(a,{x:a.x,y:b.y});q={x:a.x,y:b.y,u:0,v:a.y<b.y?-1:1}}
  else{p=edgePt(a,b);q=edgePt(b,a)}
  var d='M'+p.x+' '+p.y+'L'+q.x+' '+q.y;K.el('path',{d:d,stroke:'transparent','stroke-width':16,fill:'none'},g);K.el('path',{d:d,'class':'w '+(l.cls||'')},g);
  var ar=l.arrow||'';if(/b/.test(ar))arrow(g,q.x,q.y,-q.u,-q.v,l.cls);if(/a/.test(ar))arrow(g,p.x,p.y,-p.u,-p.v,l.cls);
  [[l.pa,p],[l.pb,q]].forEach(function(z){if(z[0]==null||z[0]==='')return;var e=z[1],s=e.u<-.01||(Math.abs(e.u)<.01&&e.v<0)?-1:1;K.text(g,e.x+e.u*14-e.v*12*s,e.y+e.v*14+e.u*12*s*-1+5,String(z[0]),'pn ko','middle')});
  if(l.label)K.text(g,(p.x+q.x)/2+(l.dx||0),(p.y+q.y)/2+(l.dy==null?5:l.dy),l.label,(l.lc||'s')+' ko',l.la||'middle');
  return g}
/* zones: one translucent band under the links and nodes of a domain */
function zone(g0,N,z){var K=FK(),col='var(--fk-'+(z.c||'domain')+')',g=K.el('g',{opacity:z.o||.2,'data-ln':z.ln||'zone'},g0);
  (z.links||[]).forEach(function(l){var a=N[l[0]],b=N[l[1]];if(!a||!b)return;var p=a,q=b;if(a.t==='bus')p={x:b.x,y:a.y};if(b.t==='bus')q={x:a.x,y:b.y};
    if((z.stop||{})[l[0]])p=edgePt(a,b);if((z.stop||{})[l[1]])q=edgePt(b,a);K.el('path',{d:'M'+p.x+' '+p.y+'L'+q.x+' '+q.y,'class':'z',style:'stroke:'+col+';stroke-width:34;stroke-linecap:'+((z.stop||{})[l[0]]||(z.stop||{})[l[1]]?'butt':'round')},g)});
  (z.nodes||[]).forEach(function(n){var m=N[n];if(!m)return;var h=half(m);if(m.t==='bus')K.el('path',{d:'M'+(m.x-m.w/2)+' '+m.y+'h'+m.w,'class':'z',style:'stroke:'+col+';stroke-width:34'},g);
    else K.el('rect',{x:m.x-h[0]-12,y:m.y-h[1]-12,width:h[0]*2+24,height:Math.max(h[1]*2+24+(isHost(m)?18:0),isHost(m)&&m.sub?h[1]+20+(m.sdy!=null?m.sdy:48):0),rx:16,style:'fill:'+col},g)});
  if(z.label)K.text(g0,z.x,z.y,z.label,'b ko','middle').setAttribute('style','fill:'+col)}

/* ---------- topo: any small network. o.w is the width the coordinates were written for; x stretches to the real width, sizes do not ---------- */
function drawTopo(svg,o,W){var k=W/(o.w||W),N={},ns=o.nodes.map(function(n){var m=Object.assign({},n,{x:n.x*k});if(n.w&&(n.t==='bus'||n.grow))m.w=n.w*k;return m});ns.forEach(function(n){N[n.id]=n});
  (o.zones||[]).forEach(function(z){(z.nodes||[]).forEach(function(n){if(N[n])N[n].nk=true});zone(svg,N,z.x?Object.assign({},z,{x:z.x*k}):z)});(o.links||[]).forEach(function(l){link(svg,N,l)});ns.forEach(function(n){node(svg,n)});
  (o.notes||[]).forEach(function(t){FK().text(svg,t.x*k,t.y,t.t,(t.c||'n')+' ko',t.a||'middle')});return o.h}
function topo(host,o){var F=shell(host,o,''),S=o.states||[{label:'',say:o.say}],cur=0,g=stage(F.root,o,function(svg,W){var z=S[cur],m=z.nodes||{};
    return drawTopo(svg,{w:o.w,h:o.h,nodes:o.nodes.map(function(n){return Object.assign({},n,m[n.id]||{})}).filter(function(n){return !n.gone}),links:z.links||o.links,zones:z.zones||o.zones,notes:z.notes||o.notes},W)}),say=low(F.root);
  bar(F.root,S.map(function(z){return z.label}),o.open==null?S.length-1:o.open,function(i){cur=i;g.redraw();var z=S[i];
    say.innerHTML=(z.html||'')+(z.say?'<p class="net-switch-say'+(z.html?'':' wide')+'" aria-live="polite">'+z.say+'</p>':'')},o.name);
  return F}

/* ---------- lan: one switch (or hub), the stations on its ports, its table ---------- */
function tableHtml(T,o){o=o||{};var ks=Object.keys(T);return '<table class="net-switch-t"><caption>'+(o.caption||'Switching table')+'</caption><tr><th>'+(o.macs?'Address':'Station')+'</th><th>Port</th>'+(o.vlan?'<th>VLAN</th>':'')+'</tr>'+
  (ks.length?ks.map(function(k){return '<tr'+(o.fresh===k?' class="new"':'')+' data-ln="t:'+x(k)+'"><td'+(o.macs?' class="m"':'')+'>'+x(o.macs&&o.macs[k]?o.macs[k]:k)+'</td><td>'+T[k]+'</td>'+(o.vlan?'<td>'+o.vlan[k]+'</td>':'')+'</tr>'}).join(''):'<tr class="none"><td colspan="3">empty</td></tr>')+'</table>'}
var VC={1:'a',2:'b',3:'domain'};
function lan(host,o){var H=o.hosts,n=H.length,P={};H.forEach(function(h,i){P[h]=o.ports?o.ports[h]:i+1});
  var cur=0,run=o.frames&&o.frames.length?E.learn({ports:P,frames:o.frames,hub:o.hub,vlan:o.vlan,table:o.table}):{steps:[]},K=FK();
  var F=shell(host,o,''),move=!!o.fly,seen=0,G=stage(F.root,{title:o.title||(o.hub?'A hub':'A switch')+' with stations '+H.join(', '),max:o.max},paint),L=low(F.root);
  var st=run.steps.slice(),labs=st.map(function(z,i){return (st.length>1?(i+1)+'. ':'')+z.src+' → '+(z.dst==='*'?'all':z.dst)});if(o.start){st.unshift(null);labs.unshift('Before')}
  function paint(s,W){var z=st[cur]||null,sy=34,hy=124,gap=Math.min(130,(W-8)/n),x0=(W-gap*(n-1))/2,vw=Math.min(64,gap-4),go=null,outs=[];
    H.forEach(function(h,j){var X=x0+gap*j,p=P[h],isIn=!!z&&z['in']===p,isOut=!!z&&z.out.indexOf(p)>=0,bad=!!z&&(z.act==='flood'||z.act==='repeat'),mine=!!z&&(z.dst===h||z.dst==='*'),c=isIn?'in':isOut?(bad?'hit':'ok'):z?'dim':'',g;
      var vc=o.vlan&&VC[o.vlan[h]];if(vc)K.el('rect',{x:X-vw/2,y:hy-24,width:vw,height:o.nolab?66:82,rx:10,style:'fill:var(--fk-'+vc+');fill-opacity:.2;stroke:var(--fk-'+vc+');stroke-width:1.4'},s);
      g=K.el('g',{'data-ln':'p:'+p},s);K.el('path',{d:'M'+X+' '+(sy+26)+'V'+(hy-14),'class':'w '+c},g);if(isIn)arrow(g,X,sy+27,0,-1,'in');if(isOut){arrow(g,X,hy-15,0,1,c);outs.push([X,g])}if(isIn)go=X;
      node(s,{id:h,t:'host',nk:!!vc,x:X,y:hy,label:o.nolab?'':h,sdy:o.nolab?32:null,sub:z&&!o.plain?(isIn?'sends':isOut?(mine?'keeps it':'drops it'):'nothing'):o.vlan?(o.vshort||gap<58?'':'VLAN ')+o.vlan[h]:'',subc:isIn?'t-in':isOut&&mine?'t-ok':'s'})});
    var ov=Math.min(34,x0-2),bx=x0-ov,bw=gap*(n-1)+2*ov;K.el('rect',{x:bx,y:sy-24,width:bw,height:50,rx:5,'class':'box '+(o.hub?'hub':'sw'),'data-ln':'sw'},s);K.text(s,bx+bw/2,sy-5,o.hub?'Hub':'Switch','b','middle');
    H.forEach(function(h,j){K.text(s,x0+gap*j,sy+20,String(P[h]),'pn','middle')});
    if(move&&z&&go!=null){move=false;fly(s,[{p:[[go,hy-24],[go,sy]],at:0,ms:520}].concat(outs.map(function(q){return {p:[[go,sy],[q[0],sy],[q[0],hy-24]],at:560,ms:760,show:[q[1]]}})))}
    return o.vlan?190:z&&!o.plain?184:168}
  function draw(i){cur=i;move=seen++>0||!!o.fly;G.redraw();move=false;var z=st[i]||null,T=z?z.table:(o.table||{}),html=o.hub||o.noTable?'':tableHtml(T,{macs:o.macs,vlan:o.vlanCol?o.vlan:null,fresh:z&&z.learned?z.learned.station:null,caption:o.tcap||(z?'Table after this frame':'Switching table')});
    if(o.log)html+='<table class="net-switch-t"><caption>On paper, one line per frame</caption><tr><th>Frame</th><th>Action</th><th>Ports out</th><th>New entry</th></tr>'+run.steps.map(function(q,k){var on=k<=i-(o.start?1:0),me=on&&q===z;
      return '<tr'+(me?' class="new"':'')+'><td>'+q.src+' to '+(q.dst==='*'?'all':q.dst)+'</td>'+(on?'<td>'+q.act+'</td><td>'+q.out.join(', ')+'</td><td>'+(q.learned?q.src+' at '+q['in']:'none')+'</td>':'<td>&nbsp;</td><td></td><td></td>')+'</tr>'}).join('')+'</table>';
    var say=z&&!o.quiet?'<b>'+(z.act==='flood'?'Flood: ':z.act==='forward'?'Forward: ':z.act==='filter'?'Drop: ':'Repeat: ')+'</b>'+(z.out.length?'port'+(z.out.length>1?'s ':' ')+z.out.join(', ')+'. ':'')+z.why+(z.learned?' It learns '+z.src+' at port '+z['in']+'.':''):(o.say||'');
    L.innerHTML=html+(say?'<p class="net-switch-say'+(html?'':' wide')+'" aria-live="polite">'+say+'</p>':'')}
  bar(F.root,labs.length?labs:[''],o.open==null?Math.max(0,labs.length-1):o.open,draw,'Frames in order');return F}

/* ---------- domains: a topo with its collision or broadcast domains painted ---------- */
function domains(host,o){var nd={};o.nodes.forEach(function(n){nd[n.id]=n.t==='server'?'host':n.t||'host'});var R=E.domains({nodes:nd,links:o.links.map(function(l){return [l.a,l.b,l]})});
  function z(kind){return R[kind].map(function(g,i){var ls=g.links.map(function(l){return l.split('-')}),ns=[],stop={};ls.forEach(function(l){l.forEach(function(q){var t=nd[q];if(t==='router'||kind==='collision'&&(t==='switch'||t==='bridge')){stop[q]=1;return}if(ns.indexOf(q)<0)ns.push(q)})});
    return {links:ls,nodes:ns,stop:stop,c:kind==='broadcast'&&g.vlan?VC[g.vlan]:'domain',ln:'d:'+(i+1)}})}
  var kinds=o.kind==='both'?['collision','broadcast']:[o.kind||'none'];
  return topo(host,Object.assign({},o,{open:o.open==null?0:o.open,name:'Domains',states:kinds.map(function(k){return {label:k==='collision'?'Collision domains':'Broadcast domains',zones:k==='none'?[]:z(k),
    say:k==='none'||o.quiet?'':'<b>'+R[k].length+' '+k+' domain'+(R[k].length===1?'':'s')+'.</b>'+(o.says&&o.says[k]?' '+o.says[k]:'')}})}))}

/* ---------- stp: a spanning tree over switches, or over switches and LANs ---------- */
function stp(host,o){var lanIds=o.lans?Object.keys(o.lans):[];
  function run(cut){var base=o.lans?{lans:lanIds.reduce(function(r,l){r[l]=o.lans[l].filter(function(q){return q.split(':')[0]+'-'+l!==cut});return r},{})}:{links:o.links.filter(function(q){return q.join('-')!==cut})};
    return E.stp(Object.assign({switches:o.switches,prefer:cut?null:o.prefer},base))}
  var all=o.lans?[].concat.apply([],lanIds.map(function(l){return o.lans[l].map(function(q){var p=q.split(':');return {a:p[0],b:l,pa:p[1],id:p[0]+'-'+l}})})):o.links.map(function(q){return {a:q[0],b:q[1],id:q.join('-')}});
  /* mode: wired, root (only the root marked), paths (hops from the root at every node), join (the tree, nothing blocked yet), tree */
  function state(label,mode,cut){var R=mode==='wired'?null:run(cut),nodes={};if(R){nodes[R.root]={cls:'root',sub:(o.noId?'':'ID '+o.switches[R.root]+', ')+'root',subc:'b'};
      if(o.grow&&!cut&&mode!=='root')Object.keys(R.dist).forEach(function(n){nodes[n]=Object.assign({badge:R.dist[n]},nodes[n],(o.badge||{})[n])})}
    return {label:label,nodes:nodes,links:all.map(function(l){var c=l.id===cut?'cut':!R||mode==='root'||mode==='paths'?'':R.blocked.indexOf(l.id)>=0?mode==='join'?'':'block':'tree';return Object.assign({cls:c,label:l.id===cut?'cut':c==='block'?'blocked':'',lc:c==='block'?'t-hit':'s'},l)}),
      say:(o.says&&o.says[cut||mode])||(R&&!o.quiet?'Root: '+R.root+'. Blocked: '+(R.blocked.map(function(b){return b.replace('-',' to ')}).join(', ')||'nothing')+'.':'')}}
  var S=[];if(o.show!=='tree')S.push(state('As wired','wired'));if(o.grow)S.push(state('1. Root','root'),state('2. Paths','paths'),state('3. Join','join'),state('4. Block','tree'));else if(o.show!=='wired')S.push(state('The tree','tree'));(o.fails||[]).forEach(function(c){S.push(state(c.replace('-',' to ')+' fails','tree',c))});
  return topo(host,Object.assign({},o,{states:S,open:o.open==null?(o.grow?4:o.show==='wired'||o.show==='tree'?0:1):o.open,name:'State of the network',links:[],
    nodes:Object.keys(o.switches).map(function(k){return {id:k,t:'switch',x:o.pos[k][0],y:o.pos[k][1],sub:o.noId?'':'ID '+o.switches[k],sdy:o.sdy&&o.sdy[k],sdx:o.sdx&&o.sdx[k],sa:o.sa&&o.sa[k]}})
      .concat(lanIds.map(function(l){return {id:l,t:'lan',x:o.pos[l][0],y:o.pos[l][1],label:l.replace(/(\D)(\d)/,'$1 $2')}}))}))}

/* ---------- bytes: raw dump, the same bytes cut into fields, the frame as a bar ---------- */
function dump(host,o){var b=E.bytes(o.hex),per=o.per||8,h='<div class="net-switch-dump" role="group" aria-label="Bytes in hexadecimal">';
  for(var i=0;i<b.length;i+=per)h+='<i>bytes '+(i+1)+' to '+Math.min(b.length,i+per)+'</i><span>'+b.slice(i,i+per).map(function(q,j){return '<b data-ln="b:'+(i+j+1)+'">'+E.h2(q)+'</b>'}).join('')+'</span>';
  return shell(host,o,h+'</div>'+(o.after||''))}
function fieldsHtml(L){return '<div class="net-switch-f">'+L.map(function(f){return '<div class="'+(f.c||'')+'" data-ln="f:'+f.k+'"><span class="nm">'+f.name+'</span><span class="by">'+f.hex+'</span>'+(f.value?'<span class="vl">'+f.value+'</span>':'')+'</div>'}).join('')+'</div>'}
function fields(host,o){var R=E.frame(o.hex,{fcs:o.fcs}),L=R.fields.map(function(f){var h=f.hex;if(f.k==='data'&&f.n>12)h=f.bytes.slice(0,8).map(E.h2).join(' ')+' ...';
    return {k:f.k,name:f.name,hex:h,c:(o.hot||[]).indexOf(f.k)>=0?'hot':'',value:o.raw?'':f.k==='dst'?f.note:f.k==='src'?'the sender':f.k==='data'?f.n+' bytes':f.k==='crc'?f.note:f.value}});
  return shell(host,o,(o.before||'')+fieldsHtml(L)+(o.after||''))}
var PARTS=[['pre','Preamble','7'],['sfd','SFD','1'],['dst','Destination address','6'],['src','Source address','6'],['type','Type','2'],['data','Data and padding','46 to 1500'],['crc','CRC','4']];
function strip(host,o){var F=shell(host,o,''),K=FK(),P=o.payloads||[null],cur=o.open||0;
  function cellStyle(j,q){return j<2?'stroke-dasharray:5 4;fill:none':j===5?'fill:var(--fk-a-fill)':q?'fill:var(--fk-mark)':''}
  function tall(s,W,Z){var y=4,b=Math.min(190,W-110),lab=Z?'the frame: '+Z.frame+' bytes':'the frame: 64 to 1518 bytes';
    PARTS.forEach(function(p,j){if(j===2){K.text(s,4,y+17,lab,'b');y+=26}if(j===0){K.text(s,4,y+13,'physical layer, sent first','s');y+=20}
      var q=o.mark===p[0],pad=j===5&&Z&&Z.padding,h=j===5?44:30,g=K.el('g',{'data-ln':'f:'+p[0]},s);K.el('rect',{x:4,y:y,width:b,height:h,'class':'box',style:cellStyle(j,q)},g);
      K.text(g,14,y+h/2+5,q?'?':j===5&&Z?'Data':p[1],q?'big':'');K.text(g,b+16,y+h/2+5,(j===5&&Z?Z.payload:p[2])+' bytes','pn');y+=h+4;
      if(pad){g=K.el('g',{'data-ln':'f:pad'},s);K.el('rect',{x:4,y:y,width:b,height:30,'class':'box',style:'fill:var(--fk-b-fill);stroke:var(--fk-b)'},g);K.text(g,14,y+20,'Padding','b');K.text(g,b+16,y+20,Z.padding+' bytes','pn');y+=34}});return y+4}
  function paint(s,W){var n=P[cur],Z=n==null?null:E.size(n);if(W<540)return tall(s,W,Z);
    var ws=[74,40,98,74,48,0,48],x0=5,a=5+ws[0]+ws[1];ws[5]=W-10-ws.reduce(function(p,q){return p+q},0);
    PARTS.forEach(function(p,j){var w=ws[j],g=K.el('g',{'data-ln':'f:'+p[0]},s),q=o.mark===p[0],nm=q?'?':p[1],two=nm.split(' '),m=x0+w/2;
      K.el('rect',{x:x0,y:34,width:w,height:48,'class':'box',style:cellStyle(j,q)},g);
      if(j===5&&Z){var dw=Z.padding?w*Math.min(.6,Math.max(.3,Z.payload/46)):w;K.text(g,x0+dw/2,63,'Data','b','middle');K.text(g,x0+dw/2,101,String(Z.payload),'pn','middle');
        if(Z.padding){var gp=K.el('g',{'data-ln':'f:pad'},g);K.el('rect',{x:x0+dw,y:34,width:w-dw,height:48,style:'fill:var(--fk-b-fill);stroke:var(--fk-b);stroke-width:1.6'},gp);K.text(gp,x0+dw+(w-dw)/2,63,'Padding','b','middle');K.text(gp,x0+dw+(w-dw)/2,101,String(Z.padding),'pn','middle')}}
      else{if(two.length===2){K.text(g,m,55,two[0],'','middle');K.text(g,m,74,two[1],'','middle')}else if(j===5){K.text(g,m,55,'Data and','','middle');K.text(g,m,74,'padding','','middle')}else K.text(g,m,q?66:63,nm,q?'big':'','middle');K.text(g,m,101,p[2],'pn','middle')}
      x0+=w});
    K.text(s,5,18,'physical layer','s');K.el('path',{d:'M'+(a+3)+' 29v-6H'+(W-6)+'v6','class':'lead'},s);K.text(s,(a+W)/2,17,Z?'the frame: '+Z.frame+' bytes':'the frame: 64 to 1518 bytes','b ko','middle');
    if(!o.noFoot)K.text(s,W/2,126,'number of bytes in each field; the left end is sent first','s','middle');return o.noFoot?110:134}
  var G=stage(F.root,{title:'The Ethernet frame, field by field',max:o.max||720},paint),L=low(F.root);
  bar(F.root,P.map(function(q){return q+' bytes of data'}),cur,function(i){cur=i;G.redraw();var Z=P[i]==null?null:E.size(P[i]);L.innerHTML=Z&&o.say?'<p class="net-switch-say wide" aria-live="polite">'+o.say(Z)+'</p>':''},'Data from above');return F}
function table(host,o){return shell(host,o,'<div class="net-switch-low">'+tableHtml(o.table,o)+'</div>')}
var KINDS={lan:lan,topo:topo,domains:domains,stp:stp,dump:dump,fields:fields,strip:strip,table:table};
function figure(host,o){var f=KINDS[o&&o.fig];if(!f)throw new Error('net-switch figure: unknown fig "'+(o&&o.fig)+'"');return f(host,o)}
return {css:css,figure:figure,lan:lan,topo:topo,domains:domains,stp:stp,dump:dump,fields:fields,fieldsHtml:fieldsHtml,strip:strip,table:table,tableHtml:tableHtml,shell:shell,bar:bar,low:low,stage:stage,node:node,link:link,drawTopo:drawTopo,arrow:arrow,fly:fly,still:still};
})(NSE);
