/* net-route figures: one weighted graph (the slides' layout and letters) beside the table being filled. Built on the figure kit
   (window.FIGK) and its tokens, so light and dark both work. Every figure opens complete. Defines NRF. Classes start with net-route-. */
var NRF=(function(){
var D=typeof document!=='undefined'?document:null,NS='http://www.w3.org/2000/svg',E=NRE;
function fail(m){throw new Error(m)}
function FK(){var f=typeof window!=='undefined'&&window.FIGK;if(!f)fail('net-route figures need the figure kit.');return f}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function el(t,a,p){var e=D.createElementNS(NS,t);for(var k in a)if(a[k]!=null)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function tx(p,x,y,s,c,an){var t=el('text',{x:x,y:y,'class':c,'text-anchor':an||'middle'},p);t.textContent=s;return t}
var CSS=[
'.net-route-w{container-type:inline-size}',
'.net-route-split{display:grid;grid-template-columns:minmax(0,1fr);gap:10px 26px;align-items:center;max-width:var(--fk-max,860px);margin:0 auto}',
'@container (min-width:600px){.net-route-split{grid-template-columns:minmax(0,var(--net-route-gw,42%)) minmax(0,1fr)}.net-route-split.net-route-stack{grid-template-columns:minmax(0,1fr)}}',
'.net-route-g svg{display:block;width:100%;height:auto;margin:0 auto;overflow:visible}',
'.fk svg.net-route-svg text{font-size:15px;fill:var(--fk-ink);font-family:var(--fk-f-label)}',
'.fk svg.net-route-svg .net-route-id{font-weight:700;font-size:16px}',
'.fk svg.net-route-svg .net-route-c{font-size:14.5px;font-weight:600}',
'.fk svg.net-route-svg .net-route-d{font-size:15.5px;font-weight:700;fill:var(--fk-a)}',
'.fk svg.net-route-svg .net-route-s{font-size:13.5px;fill:var(--fk-ink2)}',
'.fk svg.net-route-net .net-route-s{font-size:15.5px}.fk svg.net-route-net .net-route-c{font-size:15.5px}',
'.net-route-n circle{fill:var(--fk-paper,#fff);stroke:var(--fk-ink);stroke-width:1.6}',
'.net-route-n.net-route-in circle{fill:var(--fk-a-fill);stroke:var(--fk-a);stroke-width:2.2}',
'.net-route-n.net-route-root circle{fill:var(--fk-ink)}.fk svg.net-route-svg .net-route-root .net-route-id{fill:var(--fk-paper,#fff)}',
'.net-route-n.net-route-now circle{stroke:var(--fk-b);stroke-width:3.2}',
'.net-route-e.net-route-dim{opacity:.35}',
'.net-route-e line{stroke:var(--fk-ink2);stroke-width:1.4}',
'.net-route-e.net-route-tr line{stroke:var(--fk-a);stroke-width:3.4}.net-route-e.net-route-tr path{stroke:var(--fk-a);stroke-width:2.6;fill:none}',
'.net-route-e.net-route-ten line{stroke:var(--fk-a);stroke-width:2.2;stroke-dasharray:6 5}.net-route-e.net-route-ten path{stroke:var(--fk-a);stroke-width:2;fill:none}',
'.net-route-e.net-route-alt line{stroke:var(--fk-b);stroke-width:3.2}.net-route-e.net-route-alt path{stroke:var(--fk-b);stroke-width:2.6;fill:none}',
'.net-route-e.net-route-cut line{stroke:var(--fk-hit);stroke-dasharray:3 6}.net-route-e.net-route-cut path{stroke:var(--fk-hit);stroke-width:3;fill:none}',
'.net-route-cb{fill:var(--fk-paper,#fff)}','.fk .sm.net-route-pics{grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr))}.fk .sm.net-route-pics.net-route-one{grid-template-columns:1fr}',
'.net-route-ar line{stroke:var(--fk-b);stroke-width:2.4}.net-route-ar path{stroke:var(--fk-b);stroke-width:2.2;fill:none}.net-route-ar.net-route-loop line,.net-route-ar.net-route-loop path{stroke:var(--fk-hit)}',
'.net-route-pk line{stroke:var(--fk-b);stroke-width:2}.net-route-pk path{stroke:var(--fk-b);stroke-width:2;fill:none}',
'.net-route-tw{overflow-x:auto;max-width:100%}',
'.fk table.fkt.net-route-t{margin:0 auto;font-size:14.5px}',
'.fk table.fkt.net-route-t td,.fk table.fkt.net-route-t th{padding:4px 8px;text-align:center;white-space:nowrap;vertical-align:middle;font-variant-numeric:tabular-nums}',
'.fk table.fkt.net-route-t td:first-child,.fk table.fkt.net-route-t th:first-child{text-align:left}',
'.fk table.fkt.net-route-t th{font-size:13.5px}',
'.fk table.fkt.net-route-t td.net-route-ch{background:var(--fk-mark);font-weight:700}',
'.fk table.fkt.net-route-t td.net-route-inf{color:var(--fk-ink2)}',
'.fk table.fkt.net-route-t td.net-route-bad{color:var(--fk-hit);font-weight:700}',
'.fk table.fkt.net-route-t td.net-route-wr{white-space:normal;text-align:left}',
'.fk table.fkt.net-route-t td .net-route-min{display:inline-block;outline:2px solid var(--fk-b);outline-offset:2px;border-radius:3px;padding:0 2px}',
'.fk table.fkt.net-route-t tr.net-route-later td:not(:first-child){color:transparent;background:none}.fk table.fkt.net-route-t tr.net-route-later td:not(:first-child)>*{visibility:hidden}','.fk table.fkt.net-route-t tr.net-route-cur td:not(:first-child){animation:net-route-in .35s ease-out both}@keyframes net-route-in{from{opacity:0;transform:translateY(-6px)}}','.fk table.fkt.net-route-t tr.net-route-before td{color:var(--fk-ink2);border-bottom:0}.fk table.fkt.net-route-t tr.net-route-before td:first-child{font-weight:600;white-space:normal}','@media (prefers-reduced-motion:reduce){.fk table.fkt.net-route-t tr.net-route-cur td:not(:first-child){animation:none}}',
'.fk table.fkt.net-route-t tr.net-route-cur td{border-bottom-color:var(--fk-a)}',
'table.net-route-t i.net-route-p{font-style:normal;font-size:13px;opacity:.75;margin-left:3px}',
'.fk .sm.net-route-bx{display:inline-block;margin:0;max-width:none;width:auto}.fk .sm>button.net-route-b{all:unset;box-sizing:border-box;cursor:pointer;min-width:44px;min-height:32px;padding:3px 10px;border:1px solid var(--fk-hair);border-radius:6px;font:600 14px var(--fk-f-label);color:var(--fk-ink);text-align:center}',
'.fk .sm>button.net-route-b:hover{border-color:var(--fk-ink2)}.fk .sm>button.net-route-b[aria-pressed=true]{background:var(--fk-a-fill);border-color:var(--fk-a)}.fk .sm>button.net-route-b:focus-visible{outline:2px solid var(--fk-a);outline-offset:2px}',
'.fk .sm.net-route-bx>button.net-route-b{min-width:38px}@media (pointer:coarse){.fk .sm>button.net-route-b{min-height:44px;min-width:44px}}',
'.fk .sm.net-route-bar>span{border:0;padding:0;font:500 14px var(--fk-f-label)}.fk .sm.net-route-bar{max-width:none;display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;justify-content:center;margin:0 0 10px;font:500 14px var(--fk-f-label);color:var(--fk-ink2)}',
'.net-route-say{margin:10px auto 0;font:400 15px/1.55 var(--fk-f-note);color:var(--fk-ink);text-align:center;min-height:1.6em}',
'.net-route-say b{font-weight:700}.net-route-eq{display:block;font:500 14px/1.6 var(--fk-f-mono,monospace);white-space:normal}',
'.net-route-h{font:700 14px/1.4 var(--fk-f-label);color:var(--fk-ink);text-align:center;margin:0 0 4px}',
'.net-route-sh rect{fill:none;stroke:var(--fk-ink2);stroke-width:1.2}.net-route-sh rect.net-route-cb{fill:var(--fk-paper,#fff)}.net-route-sh rect.net-route-lan{fill:var(--fk-a-fill);stroke:var(--fk-a)}',
'.net-route-ln{stroke:var(--fk-ink);stroke-width:1.6;fill:none}.net-route-ln.net-route-wan{stroke-dasharray:6 4}.net-route-se{stroke:var(--fk-b);stroke-width:2.8;fill:none}.net-route-se.net-route-ib{stroke-dasharray:5 5;stroke-width:1.8;stroke:var(--fk-a)}',
'@media (max-width:520px){.fk .sm.net-route-bar.net-route-many{gap:5px}.fk .sm.net-route-bar.net-route-many>span{flex:1 0 100%;text-align:center}.fk .sm.net-route-bar.net-route-many>button.net-route-b{padding:3px 6px;min-width:40px}.fk svg.net-route-svg text{font-size:16px}.fk svg.net-route-svg .net-route-id{font-size:17px}.fk svg.net-route-svg .net-route-c,.fk svg.net-route-svg .net-route-s{font-size:15.5px}.fk svg.net-route-svg .net-route-d{font-size:17px}.fk svg.net-route-net text.net-route-s,.fk svg.net-route-net text.net-route-c,.fk svg.net-route-net text.net-route-id{font-size:20.8px}.fk svg.net-route-long text.net-route-s,.fk svg.net-route-long text.net-route-c{font-size:18px}.fk svg.net-route-long text.net-route-id{font-size:21px}.fk table.fkt.net-route-t{font-size:13.5px}.fk table.fkt.net-route-t td,.fk table.fkt.net-route-t th{padding:4px 5px}.fk table.fkt.net-route-t th{font-size:13px}}'
].join('\n');
function css(){if(!D||D.getElementById('net-route-css'))return;var s=D.createElement('style');s.id='net-route-css';s.textContent=CSS;D.head.appendChild(s)}
function ek(a,b){return a<b?a+','+b:b+','+a}
function spec(g){return typeof g==='string'&&E[g]?E[g]:g}
function rnd(v){return Math.round(v*10)/10}
function head(p,x,y,an,L){L=L||8;el('path',{d:'M'+rnd(x-L*Math.cos(an-.45))+' '+rnd(y-L*Math.sin(an-.45))+'L'+rnd(x)+' '+rnd(y)+'L'+rnd(x-L*Math.cos(an+.45))+' '+rnd(y-L*Math.sin(an+.45))},p)}
var RR=16;
function layout(G){if(G.pos)return G.pos;var P={},n=G.nodes.length;G.nodes.forEach(function(x,i){var a=-Math.PI/2+2*Math.PI*i/n;P[x]=[130+110*Math.cos(a),95+80*Math.sin(a)]});return P}

/* draw(svg, G, st): st = {root, tree:[[parent,child]], ten:[[parent,child]] dashed, alt:[[a,b]] second colour, inn:[nodes], now:node,
   costs:{node:text}, cut:['A-C'], next:{node:next hop} side arrows, loop:[nodes] red arrows, dim, noCost, flat (no arrowheads), mid:{'A,B':0.4}} */
function draw(svg,G,st){st=st||{};var P=layout(G),k=st.scale||1.22;svg.innerHTML='';svg.setAttribute('class','net-route-svg');
  var p={};G.nodes.forEach(function(n){p[n]={x:P[n][0]*k,y:P[n][1]*k}});
  function index(list){var o={};(list||[]).forEach(function(e){o[ek(e[0],e[1])]=e});return o}
  var tr=index(st.tree),te=index(st.ten),al=index(st.alt),cu=index((st.cut||[]).map(function(s){return s.split('-')}));
  var eg=el('g',{},svg),ag=el('g',{},svg),ng=el('g',{},svg);
  G.edges.forEach(function(e){var key=ek(e[0],e[1]),t=tr[key]||al[key]||te[key],a=p[t?t[0]:e[0]],b=p[t?t[1]:e[1]],dx=b.x-a.x,dy=b.y-a.y,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,r=RR+1.5;
    var cls='net-route-e'+(cu[key]?' net-route-cut':tr[key]?' net-route-tr':al[key]?' net-route-alt':te[key]?' net-route-ten':st.dim?' net-route-dim':'');
    var g=el('g',{'class':cls,'data-e':key},eg);el('line',{x1:rnd(a.x+ux*r),y1:rnd(a.y+uy*r),x2:rnd(b.x-ux*r),y2:rnd(b.y-uy*r)},g);
    if(t&&!cu[key]&&!st.flat)head(g,b.x-ux*r,b.y-uy*r,Math.atan2(dy,dx),9);
    var m=st.mid&&st.mid[key]!=null?st.mid[key]:.5,q=key.split(','),q0=p[q[0]],q1=p[q[1]],mx=q0.x+(q1.x-q0.x)*m,my=q0.y+(q1.y-q0.y)*m;
    if(cu[key]){el('path',{d:'M'+rnd(mx-7)+' '+rnd(my-7)+'l14 14M'+rnd(mx+7)+' '+rnd(my-7)+'l-14 14'},g)}
    else if(!st.noCost){var s=E.fmt(e[2]);el('rect',{'class':'net-route-cb',x:rnd(mx-(s.length*4.5+4)),y:rnd(my-10),width:rnd(s.length*9+8),height:20,rx:4},g);tx(g,rnd(mx),rnd(my+5),s,'net-route-c')}});
  /* the direction with the most room for a node's cost */
  function side(n){var A=[];G.edges.forEach(function(e){var o=e[0]===n?e[1]:e[1]===n?e[0]:null;if(o)A.push(Math.atan2(p[o].y-p[n].y,p[o].x-p[n].x))});var best=null;
    [-90,90,0,180,-45,45,-135,135].forEach(function(d,i){var r=d*Math.PI/180,m=Math.PI;A.forEach(function(a){var q=Math.abs(a-r)%(2*Math.PI);m=Math.min(m,Math.min(q,2*Math.PI-q))});m=Math.min(m,1.35)-i*.01;if(!best||m>best.m+.001)best={m:m,r:r}});return best.r}
  Object.keys(st.next||{}).forEach(function(n){var m=st.next[n];if(!m||!p[m])return;var a=p[n],b=p[m],dx=b.x-a.x,dy=b.y-a.y,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,ox=-uy*10,oy=ux*10,r=RR+2,lp=st.loop||[],q=lp.indexOf(n)>=0&&lp.indexOf(m)>=0;
    var g=el('g',{'class':'net-route-ar'+(q?' net-route-loop':''),'data-ln':'next:'+n},ag);el('line',{x1:rnd(a.x+ux*r+ox),y1:rnd(a.y+uy*r+oy),x2:rnd(a.x+ux*(L-r)+ox),y2:rnd(a.y+uy*(L-r)+oy)},g);head(g,a.x+ux*(L-r)+ox,a.y+uy*(L-r)+oy,Math.atan2(dy,dx),8)});
  G.nodes.forEach(function(n){var c='net-route-n'+(n===st.root?' net-route-root':(st.inn||[]).indexOf(n)>=0?' net-route-in':'')+(n===st.now?' net-route-now':''),g=el('g',{'class':c,'data-n':n},ng);
    el('circle',{cx:rnd(p[n].x),cy:rnd(p[n].y),r:RR},g);tx(g,rnd(p[n].x),rnd(p[n].y+5.5),n,'net-route-id');
    if(st.costs&&st.costs[n]!=null){var r=side(n),R=RR+13,x=p[n].x+Math.cos(r)*(R+(Math.abs(Math.cos(r))>.3?4+3*String(st.costs[n]).length:0)),y=p[n].y+Math.sin(r)*R+5.5;tx(g,rnd(x),rnd(y),st.costs[n],'net-route-d')}});
  var X=G.nodes.map(function(n){return p[n].x}),Y=G.nodes.map(function(n){return p[n].y}),pad=st.costs||st.pad?38:24,x0=Math.min.apply(null,X)-pad,y0=Math.min.apply(null,Y)-pad,w=Math.max.apply(null,X)+pad-x0,h=Math.max.apply(null,Y)+pad-y0;
  svg.setAttribute('viewBox',[rnd(x0),rnd(y0),rnd(w),rnd(h)].join(' '));svg.style.maxWidth=rnd(Math.min(w*1.3,st.maxW||999))+'px'}

/* HTML parts */
function hostOf(host){css();var h=typeof host==='string'?D.getElementById(host):host;if(!h)fail('net-route: no host.');return h}
/* tab(head, rows): a cell is text, or {h:html, c:class, ln:link key}; a row may be {attr, cells} */
function tab(head,rows,o){o=o||{};return (o.title?'<p class="net-route-h">'+o.title+'</p>':'')+'<div class="net-route-tw"><table class="fkt net-route-t nt-tab'+(o.cls?' '+o.cls:'')+'">'+(head?'<tr>'+head.map(function(x){return '<th>'+x+'</th>'}).join('')+'</tr>':'')+
  rows.map(function(r){return '<tr'+(r.attr?' '+r.attr:'')+'>'+(r.cells||r).map(function(c){return c&&c.h!=null?'<td'+(c.c?' class="'+c.c+'"':'')+(c.ln?' data-ln="'+c.ln+'"':'')+'>'+c.h+'</td>':'<td'+(c==='∞'?' class="net-route-inf"':'')+'>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</table></div>'}
function btn(t,on,d){return '<button type="button" class="net-route-b" aria-pressed="'+(!!on)+'"'+(d!=null?' data-k="'+d+'"':'')+'>'+t+'</button>'}
function cellBtn(t,on){return '<span class="sm net-route-bx">'+btn(t,on,t)+'</span>'}
function bar(list,on,label){return '<div class="sm net-route-bar'+(list.length>6?' net-route-many':'')+'">'+(label?'<span>'+label+'</span>':'')+list.map(function(t,i){return btn(t,i===on,i)}).join('')+'</div>'}
function wire(root,fn){var B=[].slice.call(root.querySelectorAll('.net-route-b'));B.forEach(function(b){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});fn(+b.getAttribute('data-k'))})})}
function rowsTo(R,k){[].forEach.call(R.querySelectorAll('tr[data-k]'),function(t){var i=+t.getAttribute('data-k');t.classList.toggle('net-route-later',i>k);t.classList.toggle('net-route-cur',i===k)})}
function mapf(d){var r={};Object.keys(d).forEach(function(k){r[k]=E.fmt(d[k])});return r}
function treeState(G,s,costs){var t=E.tree(G,s);return {root:s,tree:t.edges,inn:G.nodes,dim:true,costs:costs===false?null:mapf(t.D)}}

/* board(host, {G, state, html, below, gw, stack}): the graph beside an HTML part; returns {paint(state), fig, R, svg, G} */
function board(host,o){var h=hostOf(host),G=E.graph(spec(o.G));
  var F=FK().figure(h,{html:'<div class="net-route-w">'+(o.over||'')+'<div class="net-route-split'+(o.stack?' net-route-stack':'')+'" style="--net-route-gw:'+(o.gw||'42%')+'"><div class="net-route-g"><svg role="img" aria-label="'+esc(o.title||'The network as a weighted graph')+'"></svg></div><div class="net-route-r">'+(o.html||'')+'</div></div>'+(o.below||'')+'</div>',caption:o.caption||'',max:o.max||880});
  var svg=F.fig.querySelector('.net-route-g svg');function paint(st){draw(svg,G,Object.assign({},o.state||{},st||{}))}paint();
  return {paint:paint,fig:F.fig,R:F.fig.querySelector('.net-route-r'),svg:svg,G:G}}
/* figure(host, {G, treeOf | state keys, html}): one graph, for questions and static slides. show:'graphs' | 'chain' | 'internet' for the others */
function figure(host,o){if(o.show==='chain')return chain(host,o);if(o.show==='internet')return internet(host,o);if(o.show==='graphs')return graphs(host,o);
  var h=hostOf(host),G=E.graph(spec(o.G)),F=FK().figure(h,{html:'<div class="net-route-g"><svg role="img" aria-label="'+esc(o.title||'The network as a weighted graph')+'"></svg></div>'+(o.html?'<div style="margin-top:10px">'+o.html+'</div>':''),caption:o.caption||'',max:o.max||440});
  var st=Object.assign({},o);if(o.treeOf)Object.assign(st,treeState(G,o.treeOf,o.showCosts));draw(F.fig.querySelector('svg'),G,st);return F}
/* the same figure as an HTML string, for a quick check's question */
function html(o){var h=D.createElement('div');figure(h,o);return h.innerHTML}
/* several small pictures with a name each (picture options) */
function graphs(host,o){var h=hostOf(host),nm=function(q,i){return q.label||'Picture '+(i+1)},F=FK().figure(h,{html:'<div class="sm net-route-pics'+(o.one?' net-route-one':'')+'">'+o.list.map(function(q,i){return '<div><span class="hd">'+nm(q,i)+'</span><svg role="img" aria-label="'+esc(nm(q,i))+'"></svg></div>'}).join('')+'</div>',max:o.max||560});
  [].forEach.call(F.fig.querySelectorAll('.sm svg'),function(s,i){draw(s,E.graph(spec(o.list[i].G||o.G)),o.list[i])});return F}

/* Dijkstra: the paper table, one row per step; a step button replays the graph at that moment */
function dijkstraRows(r,G,plain){var cols=G.nodes.filter(function(n){return n!==r.from});return {cols:cols,rows:r.rows.map(function(w,i){var nx=r.rows[i+1];
  return {attr:'data-k="'+i+'"',cells:[plain?String(i):{h:cellBtn(i,i===r.rows.length-1)},i?w.added:r.from].concat(cols.map(function(c){if(w.tree.indexOf(c)>=0)return '';
    var s=w.D[c]===E.INF?'∞':w.D[c]+'<i class="net-route-p">'+w.P[c]+'</i>';return {h:nx&&nx.added===c?'<span class="net-route-min">'+s+'</span>':s,c:w.changed.indexOf(c)>=0&&i?'net-route-ch':w.D[c]===E.INF?'net-route-inf':''}}))}})}}
function dijkstraState(r,k,G){var w=r.rows[k],tree=[],ten=[];G.nodes.forEach(function(n){if(w.P[n])(w.tree.indexOf(n)>=0?tree:ten).push([w.P[n],n])});return {root:r.from,tree:tree,ten:ten,inn:w.tree,now:k?w.added:null,alt:w.calc.map(function(q){return [q.via,q.x]}),costs:mapf(w.D),dim:true}}
function dijkstraSay(r,k,G){var w=r.rows[k];if(!k)return r.from+' knows its own links. Every other cost is ∞.';
  var c=w.calc.map(function(q){return 'D('+q.x+') = min('+E.fmt(q.old)+', '+q.via+' + '+q.link+') = '+E.fmt(Math.min(q.old,q.sum))});
  var b=r.rows[k-1],o=G?G.nodes.filter(function(n){return b.tree.indexOf(n)<0&&b.D[n]<E.INF}).sort(function(x,y){return b.D[x]-b.D[y]||(x<y?-1:1)}).map(function(n){return n+' '+b.D[n]}):[];
  return (o.length>1?'Smallest of '+o.join(', ')+': <b>'+w.added+'</b> joins.':'<b>'+w.added+'</b> joins with cost '+w.D[w.added]+'.')+(c.length?'<span class="net-route-eq">'+c.join('<br>')+'</span>':' It has no neighbor left outside the tree.')}
function dijkstraTable(g,src){var G=E.graph(spec(g)),T=dijkstraRows(E.dijkstra(G,src),G,true);return tab(['Step','Added'].concat(T.cols),T.rows)}
function dijkstraFig(host,o){var G=E.graph(spec(o.G)),r=E.dijkstra(G,o.from),T=dijkstraRows(r,G),L=r.rows.length-1;
  var B=board(host,{G:o.G,gw:o.gw||'40%',stack:o.stack,max:o.max,state:{maxW:o.maxW},title:o.title||'Dijkstra from '+o.from,html:tab(['Step','Added'].concat(T.cols),T.rows),below:'<div class="net-route-say" aria-live="polite" style="min-height:5em"></div>',caption:o.caption}),say=B.fig.querySelector('.net-route-say');
  function show(k){B.paint(dijkstraState(r,k,G));say.innerHTML=dijkstraSay(r,k,G);rowsTo(B.R,k)}
  wire(B.R,show);show(o.at==null?L:o.at);return B}

/* every router's vector, one column each, round by round (frozen rounds) */
function vectorTable(G,w,t){var ch={};w.changed.forEach(function(c){ch[c.x+','+c.y]=1});return tab(['To'].concat(G.nodes),G.nodes.map(function(y){return [y].concat(G.nodes.map(function(x){return {h:E.fmt(w.D[x][y]),c:ch[x+','+y]?'net-route-ch':w.D[x][y]===E.INF?'net-route-inf':''}}))}).concat(t&&t.before?[{attr:'class="net-route-before" data-ln="before"',cells:['to '+t.y+', round '+(w.k-1)].concat(G.nodes.map(function(x){var s=E.fmt(t.before.D[x][t.y]);return {h:E.nbr(G,t.x).indexOf(x)>=0?'<span class="net-route-min">'+s+'</span>':s}}))}]:[]))}
/* trace {x,y}: how x got its cost to y in this round, from the row of the round before */
function traceSay(G,R,k,t){if(!k)return t.x+' has no route to '+t.y+' yet.';var D={};G.nodes.forEach(function(n){D[n]=R[k-1].D[n][t.y]});var b=E.bellman(G,t.x,t.y,D);
  return '<b>'+t.x+' to '+t.y+':</b> '+b.terms.map(function(q){return q.v+' said '+E.fmt(q.d)}).join(', ')+' in the round before.<span class="net-route-eq">min('+b.terms.map(function(q){return q.link+' + '+E.fmt(q.d)}).join(', ')+') = '+E.fmt(b.min)+(b.next?', through '+b.next:'')+'</span>'}
function vectorsFig(host,o){var G=E.graph(spec(o.G)),run=E.dvRounds(G),R=run.rounds.slice(0,run.stable+1),L=o.at==null?R.length-1:o.at;
  var B=board(host,{G:o.G,gw:o.gw||'42%',stack:o.stack,max:o.max,state:o.state,title:'The network',html:(o.fixed?'':bar(R.map(function(w,i){return i?'Round '+i:'At boot'}),L))+'<div class="net-route-v"></div>'+(o.trace?'<div class="net-route-say" aria-live="polite" style="min-height:3.4em"></div>':''),caption:o.caption});
  function show(k){B.R.querySelector('.net-route-v').innerHTML=vectorTable(G,R[k],o.trace&&{x:o.trace.x,y:o.trace.y,before:R[k-1]});if(o.trace)B.R.querySelector('.net-route-say').innerHTML=traceSay(G,R,k,o.trace)}
  show(L);if(!o.fixed)wire(B.R,show);return B}

/* one destination, one row per round, after a link fails: costs and next hops; the graph shows who points at whom */
function loopOf(N){var L=[];Object.keys(N).forEach(function(s){var seen=[],n=s;while(N[n]&&seen.indexOf(n)<0){seen.push(n);n=N[n]}if(seen.indexOf(n)>=0)seen.slice(seen.indexOf(n)).forEach(function(x){if(L.indexOf(x)<0)L.push(x)})});return L}
function failRun(o){var G=E.graph(spec(o.G)),y=o.dest,run=E.failure(G,o.link,{dests:[y],mode:o.mode,inf:o.inf});return {G:G,y:y,R:run.rounds.slice(0,run.stable+1),xs:G.nodes.filter(function(n){return n!==y})}}
function failCalc(w){return w.changed.map(function(q){return '<span class="net-route-eq">'+q.x+': min('+q.terms.map(function(t){return t.link+' + '+E.fmt(t.d)}).join(', ')+') = '+E.fmt(q.now)+(q.next?' via '+q.next:'')+'</span>'}).join('')}
function failRows(q,plain){var L=q.R.length-1;return q.R.map(function(w,i){return {attr:'data-k="'+i+'"',cells:[plain?String(i):{h:cellBtn(i,i===L)}].concat(q.xs.map(function(x){return {h:E.fmt(w.D[x][q.y])+(w.N[x][q.y]?'<i class="net-route-p">'+w.N[x][q.y]+'</i>':''),c:w.changed.some(function(z){return z.x===x})?'net-route-ch':''}}))}})}
function failHead(q){return ['Round'].concat(q.xs.map(function(x){return x+' to '+q.y}))}
function failTable(o){var q=failRun(o);return tab(failHead(q),failRows(q,true))}
function failFig(host,o){var q=failRun(o),y=q.y,R=q.R,L=o.at==null?R.length-1:o.at;
  var B=board(host,{G:o.G,gw:o.gw||'44%',max:o.max,html:tab(failHead(q),failRows(q)),below:'<div class="net-route-say" aria-live="polite" style="min-height:4.8em"></div>',title:'The network after '+o.link+' fails'}),say=B.fig.querySelector('.net-route-say');
  function show(k){var w=R[k],N={},c={};q.xs.forEach(function(x){N[x]=w.N[x][y];c[x]=E.fmt(w.D[x][y])});c[y]='0';B.paint({root:y,costs:c,next:N,loop:loopOf(N),cut:k?[o.link]:[]});rowsTo(B.R,k);
    say.innerHTML=!k?'Before the failure. Each arrow is a next hop toward '+y+'.':failCalc(w)}
  wire(B.R,show);show(L);return B}

/* networks in a row with routers between them (RIP hops, OSPF costs): {nets, costs:[..], spans:[{from:'R1',to:'N4',text}], html} */
function chain(host,o){var h=hostOf(host),W=(o.nets||[1,2,3,4]).length*96,F=FK().figure(h,{html:(o.over||'')+'<div class="net-route-g"><svg role="img" aria-label="Networks in a row, with a router between each two"></svg></div>'+(o.html||''),caption:o.caption||'',max:o.max||Math.min(760,W*1.35)}),svg=F.fig.querySelector('.net-route-g svg');
  chainInto(svg,o);return {fig:F.fig,svg:svg,paint:function(x){chainInto(svg,Object.assign({},o,x))}}}
function chainInto(svg,o){var names=o.nets||['N1','N2','N3','N4'],n=names.length,W=n*96;svg.innerHTML='';svg.setAttribute('class','net-route-svg'+(n>4?' net-route-long':''));
  var g=el('g',{'class':'net-route-sh'},svg);el('line',{'class':'net-route-ln',x1:30,x2:W-66,y1:46,y2:46},g);
  names.forEach(function(nm,i){var x=i*96+4,b=el('g',{'data-n':nm},g);el('rect',{x:x,y:28,width:56,height:36,rx:3,'class':'net-route-cb'},b);el('rect',{x:x,y:28,width:56,height:36,rx:3,'class':'net-route-lan'},b);tx(b,x+28,51,nm,'net-route-id');if(o.costs)tx(b,x+28,18,'cost '+o.costs[i],'net-route-s')});
  names.forEach(function(nm,i){if(i>=n-1)return;var x=i*96+4,r=el('g',{'class':'net-route-n','data-n':'R'+(i+1)},g);el('circle',{cx:x+74,cy:46,r:15},r);tx(r,x+74,51,'R'+(i+1),'net-route-c')});
  var y=84;(o.spans||[]).forEach(function(s){var ri=+s.from.slice(1)-1,x1=ri*96+78,x2=names.indexOf(s.to)*96+32,k=el('g',{'class':'net-route-pk','data-ln':'span:'+s.from},g);
    el('line',{x1:x1,y1:y,x2:x2,y2:y},k);el('line',{x1:x1,y1:62,x2:x1,y2:y},k);el('line',{x1:x2,y1:y,x2:x2,y2:69},k);head(k,x2,66,-Math.PI/2,8);if(x2-x1<90)tx(k,x1-8,y-4,s.text,'net-route-s','end');else tx(k,(x1+x2)/2,y+17,s.text,'net-route-s');y+=34});
  var top=o.costs?2:20;svg.setAttribute('viewBox','0 '+top+' '+(W-34)+' '+((o.spans?y-10:72)-top));svg.style.maxWidth=((W-34)*1.35)+'px'}

/* the slides' internet with four autonomous systems. sessions: 'none' | 'ebgp' | 'ibgp' (both kinds); hot: ['R7','R6','R2'] a path; now:[routers] */
var IX={R5:[46,90],R1:[178,62],R2:[178,142],R4:[330,62],R3:[330,142],R9:[468,90],R6:[196,246],R7:[316,246],R8:[256,312]},
 IL=[['R1','R2','N1'],['R1','R4','N2',1],['R2','R3','N3',1],['R4','R3','N4'],['R5','R1','N5',1],['R2','R6','N6',1],['R4','R9','N7',1],['R6','R7','N10'],['R6','R8','N11'],['R7','R8','N12']],
 IA=[['AS2',4,36,84,116],['AS1',132,30,244,148],['AS4',426,30,86,132],['AS3',150,214,212,126]],IN={R5:['N8','N9'],R9:['N13','N14','N15']},
 EB=[['R5','R1'],['R2','R6'],['R4','R9']],IB=[['R1','R2'],['R1','R3'],['R1','R4'],['R2','R3'],['R2','R4'],['R3','R4'],['R6','R7'],['R6','R8'],['R7','R8']];
function internetInto(svg,o){svg.innerHTML='';svg.setAttribute('class','net-route-svg net-route-net');var g=el('g',{'class':'net-route-sh'},svg),s=o.sessions||'none',lab=[];
  function line(a,b,c,k){return el('line',{'class':c,'data-ln':k,x1:IX[a][0],y1:IX[a][1],x2:IX[b][0],y2:IX[b][1]},g)}
  IA.forEach(function(a){var b=el('g',{'data-ln':'as:'+a[0]},g);el('rect',{x:a[1],y:a[2],width:a[3],height:a[4],rx:8},b);if(a[0]==='AS3')tx(b,a[1]-8,a[2]+18,a[0],'net-route-id','end');else tx(b,a[1]+8,a[2]-6,a[0],'net-route-id','start')});
  if(s!=='ibgp')IL.forEach(function(l){var a=IX[l[0]],b=IX[l[1]],q=el('g',{'data-ln':'net:'+l[2]},g),out=EB.some(function(e){return e.indexOf(l[0])>=0&&e.indexOf(l[1])>=0});if(out&&s==='ebgp')return;
    el('line',{'class':'net-route-ln'+(l[3]?' net-route-wan':''),x1:a[0],y1:a[1],x2:b[0],y2:b[1]},q);var mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;lab.push(function(){var w=el('g',{'data-ln':'net:'+l[2]},g);el('rect',{'class':'net-route-cb',x:mx-18,y:my-10,width:36,height:20,rx:3,style:'stroke:none'},w);tx(w,mx,my+5,l[2],'net-route-s')})});
  if(s==='ibgp')IB.forEach(function(e){line(e[0],e[1],'net-route-se net-route-ib','ibgp')});
  if(s!=='none')EB.forEach(function(e){line(e[0],e[1],'net-route-se','ebgp')});
  var h=o.hot||[];for(var i=1;i<h.length;i++){var a=IX[h[i-1]],b=IX[h[i]],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),k=el('g',{'class':'net-route-ar'},g);el('line',{x1:rnd(a[0]+dx/L*18),y1:rnd(a[1]+dy/L*18),x2:rnd(b[0]-dx/L*18),y2:rnd(b[1]-dy/L*18)},k);head(k,b[0]-dx/L*18,b[1]-dy/L*18,Math.atan2(dy,dx),9)}
  (o.arrows||[]).forEach(function(q){var a=IX[q[0]],b=IX[q[1]],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),k=el('g',{'class':'net-route-ar'},g);el('line',{x1:rnd(a[0]+dx/L*18),y1:rnd(a[1]+dy/L*18),x2:rnd(b[0]-dx/L*18),y2:rnd(b[1]-dy/L*18)},k);head(k,b[0]-dx/L*18,b[1]-dy/L*18,Math.atan2(dy,dx),10)});
  Object.keys(IX).forEach(function(r){var c=IX[r],n=el('g',{'class':'net-route-n'+(h.indexOf(r)>=0||(o.now||[]).indexOf(r)>=0?' net-route-in':''),'data-n':r},g);el('circle',{cx:c[0],cy:c[1],r:16,style:'fill:var(--fk-paper,#fff)'},n);el('circle',{cx:c[0],cy:c[1],r:16},n);tx(n,c[0],c[1]+5,r,'net-route-c')});
  lab.forEach(function(f){f()});
  Object.keys(IN).forEach(function(r){IN[r].forEach(function(n,i,A){tx(g,IX[r][0],A.length===3?[58,126,146][i]:[62,130][i],n,'net-route-s').setAttribute('data-ln','net:'+n)})});
  svg.setAttribute('viewBox','0 8 516 338');svg.style.maxWidth=(o.maxW||600)+'px'}
function internet(host,o){o=o||{};var h=hostOf(host),F=FK().figure(h,{html:(o.over||'')+'<div class="net-route-g"><svg role="img" aria-label="Four autonomous systems: AS1 in the middle joins AS2, AS3 and AS4"></svg></div><div class="net-route-r">'+(o.html||'')+'</div>',caption:o.caption||'',max:o.max||640}),svg=F.fig.querySelector('.net-route-g svg');
  internetInto(svg,o);return {fig:F.fig,svg:svg,R:F.fig.querySelector('.net-route-r'),paint:function(x){internetInto(svg,Object.assign({},o,x))}}}
return {css:css,draw:draw,board:board,tab:tab,bar:bar,btn:btn,wire:wire,rowsTo:rowsTo,figure:figure,treeState:treeState,dijkstraFig:dijkstraFig,dijkstraTable:dijkstraTable,vectorsFig:vectorsFig,cellBtn:cellBtn,dijkstraState:dijkstraState,vectorTable:vectorTable,
  failFig:failFig,html:html,failTable:failTable,failCalc:failCalc,failRun:failRun,chain:chain,internet:internet,mapf:mapf,esc:esc,loopOf:loopOf}
})();
