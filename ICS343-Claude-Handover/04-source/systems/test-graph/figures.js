/* test-graph figures: graphs drawn like the book and deck 4 (circles with ids, a short arrow into each initial node,
   a heavy ring on each final node, open arrowheads), on the figure kit (design/figures.js, window.FIGK) and its
   theme tokens (--fk-ink, --fk-a, --fk-hit ...), so light and dark both work. Every figure opens complete.
   Defines TGF: figure, primeStepper, matrix, tourFigure, dataflow (README.md). CSS classes start with test-graph-. */
var TGF=(function(){
var D=typeof document!=='undefined'?document:null,NS='http://www.w3.org/2000/svg',E=TGE,K=E._.K,S=E._.S,P=E._.P;
function fail(m){throw new Error(m)}
function FK(){var f=typeof window!=='undefined'&&window.FIGK;if(!f)fail('test-graph figures need the figure kit (design/figures.js).');return f}
function hostOf(h){var e=typeof h==='string'?D.getElementById(h):h;if(!e)fail('test-graph: no host element '+h+'.');return e}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function el(tag,a,p){var e=D.createElementNS(NS,tag);for(var k in a)if(a[k]!=null)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function tx(p,x,y,s,cls,anchor){var t=el('text',{x:x,y:y,'class':cls||null,'text-anchor':anchor||null},p);t.textContent=s;return t}
function fmt(p){return E.fmt(p)}
function cap1(x){return x.charAt(0).toUpperCase()+x.slice(1)}
var CSS=[
'.test-graph-w{container-type:inline-size}',
'.test-graph-split{display:grid;grid-template-columns:minmax(0,1fr);gap:8px 22px;align-items:start;max-width:var(--fk-max,560px);margin:0 auto}',
'@container (min-width:600px){.test-graph-split{grid-template-columns:minmax(0,var(--test-graph-gw,38%)) minmax(0,1fr)}}',
'.test-graph-g svg{display:block;width:100%;height:auto;margin:0 auto;overflow:visible}',
'@container (max-width:599px){.test-graph-g svg{max-height:360px}.fk table.fkt.test-graph-m td,.fk table.fkt.test-graph-m th{padding:2px 4px}.fk table.fkt.test-graph-m td.test-graph-tr{font-size:12px;letter-spacing:-.02em}.test-graph-tb{min-width:30px;padding:2px 4px}}',
'.fk table.fkt.test-graph-m th.sm.test-graph-th{display:table-cell;max-width:none;margin:0;padding:2px 4px;border:0;border-bottom:1px solid var(--fk-ink2);text-align:center}',
'.fk table.fkt.test-graph-m th.sm.test-graph-th>button.test-graph-tb{box-sizing:border-box;cursor:pointer;padding:2px 6px;border-radius:5px;border:1px solid var(--fk-hair);font:700 13.5px var(--fk-f-label);color:var(--fk-ink);min-height:28px;min-width:34px;text-align:center;display:inline-block}',
'.fk table.fkt.test-graph-m th.sm.test-graph-th>button.test-graph-tb[aria-pressed=false]{text-decoration:line-through;color:var(--fk-ink2);border-style:dashed}',
'.test-graph-leg{margin:6px 0 0;font:400 13px/1.4 var(--fk-f-label);color:var(--fk-ink2)}',
'.fk svg.test-graph-svg text{font-size:15px}',
'.fk svg.test-graph-svg .test-graph-id{font-weight:600}',
'.fk svg.test-graph-svg .test-graph-el{font-size:13px;fill:var(--fk-ink2)}',
'.fk svg.test-graph-svg .test-graph-note{font-size:13px;fill:var(--fk-ink2)}',
'.fk svg.test-graph-svg .test-graph-num{font-size:12px;font-weight:700}',
'@media (max-width:520px){.fk svg.test-graph-svg text{font-size:17px}.fk svg.test-graph-svg .test-graph-el,.fk svg.test-graph-svg .test-graph-note{font-size:15px}}',
'.test-graph-cols{display:flex;flex-wrap:wrap;gap:6px 16px;font:400 13.5px/1.5 var(--fk-f-mono);color:var(--fk-ink);font-variant-numeric:tabular-nums}',
'.test-graph-col{min-width:0}',
'.test-graph-col>b{display:block;font:600 13px/1.6 var(--fk-f-label);color:var(--fk-ink2);border-bottom:1px solid var(--fk-hair);margin-bottom:2px}',
'.test-graph-row{display:block;white-space:nowrap;padding:0 4px;margin:0 -4px;border-radius:3px;cursor:pointer;transition:background-color .2s ease-out,color .2s ease-out}',
'.test-graph-row:hover{background:var(--fk-hair)}',
'.test-graph-row.test-graph-x{color:var(--fk-ink2);text-decoration:line-through;text-decoration-color:var(--fk-ink2);opacity:.75}',
'.test-graph-row.test-graph-p{font-weight:700}',
'.test-graph-row.test-graph-on,.test-graph-row.test-graph-on:hover{background:var(--fk-a-fill);color:var(--fk-ink)}',
'.test-graph-row.test-graph-by{background:var(--fk-mark)}',
'.test-graph-say{max-width:var(--fk-max,560px);margin:10px auto 0;font:400 15.5px/1.5 var(--fk-f-note);color:var(--fk-ink);min-height:3em}',
'.test-graph-say code{font:500 14px var(--fk-f-mono)}',
'.test-graph-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;max-width:var(--fk-max,560px);margin:8px auto 0;font:500 14px var(--fk-f-label);color:var(--fk-ink2)}',
'.fk .sm.test-graph-nav{display:inline-flex;gap:6px;margin:0;max-width:none;grid-template-columns:none}',
'.fk .sm.test-graph-nav>button{all:unset;box-sizing:border-box;min-height:36px;min-width:44px;padding:4px 12px;border:1px solid var(--fk-hair);border-radius:6px;font:600 14px var(--fk-f-label);color:var(--fk-ink);cursor:pointer;text-align:center}',
'.fk .sm.test-graph-nav>button:hover{border-color:var(--fk-ink2)}.fk .sm.test-graph-nav>button:disabled{opacity:.4;cursor:default}',
'.fk .sm.test-graph-nav>button:focus-visible{outline:2px solid var(--fk-a);outline-offset:2px}',
'.test-graph-tw{overflow-x:auto;max-width:100%}',
'.fk table.fkt.test-graph-m{margin:0;font-size:14px}',
'.fk table.fkt.test-graph-m td,.fk table.fkt.test-graph-m th{padding:2px 7px;white-space:nowrap}',
'.fk table.fkt.test-graph-m td.test-graph-tr{font-family:var(--fk-f-mono);font-size:13px}',
'.fk table.fkt.test-graph-m td.test-graph-c{text-align:center;cursor:pointer;font-weight:700;color:var(--fk-a);min-width:30px}',
'.fk table.fkt.test-graph-m td.test-graph-c.test-graph-s{color:var(--fk-b)}',
'.fk table.fkt.test-graph-m td.test-graph-c.test-graph-on{background:var(--fk-a-fill)}',
'.fk table.fkt.test-graph-m td.test-graph-n{text-align:right;color:var(--fk-ink2)}',
'.fk table.fkt.test-graph-m tr.test-graph-miss td{color:var(--fk-hit)}',
'.fk table.fkt.test-graph-m tr.test-graph-miss td.test-graph-tr{text-decoration:underline wavy var(--fk-hit);text-underline-offset:3px}',
'.fk table.fkt.test-graph-m .test-graph-off{opacity:.35}',
'.test-graph-tb{all:unset;box-sizing:border-box;cursor:pointer;padding:2px 6px;border-radius:5px;border:1px solid var(--fk-hair);font:700 13.5px var(--fk-f-label);color:var(--fk-ink);min-height:28px;min-width:34px;text-align:center}',
'.test-graph-tb[aria-pressed=false]{text-decoration:line-through;color:var(--fk-ink2);border-style:dashed}',
'.test-graph-tb:focus-visible{outline:2px solid var(--fk-a);outline-offset:2px}',
'.test-graph-strip{display:flex;flex-wrap:wrap;gap:2px;max-width:var(--fk-max,560px);margin:10px auto 0;font:400 14px var(--fk-f-mono)}',
'.test-graph-strip>span{display:inline-flex;flex-direction:column;align-items:center;min-width:34px;padding:2px 3px 3px;border-radius:4px;cursor:pointer;border:1px solid transparent}',
'.test-graph-strip>span b{font-weight:600}.test-graph-strip>span i{font-style:normal;font-size:12.5px;color:var(--fk-ink2)}',
'.test-graph-strip>span.test-graph-u b{text-decoration:underline;text-underline-offset:3px}',
'.test-graph-strip>span.test-graph-d i{color:var(--fk-b);font-weight:700}',
'.test-graph-strip>span.test-graph-now{border-color:var(--fk-a);background:var(--fk-a-fill)}',
'.test-graph-strip>span.test-graph-later{opacity:.35}',
'.test-graph-sm3{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;max-width:var(--fk-max,560px);margin:0 auto}',
'.test-graph-sm3>div{border-top:1px solid var(--fk-hair);padding-top:6px}',
'@container (min-width:540px){.test-graph-sm3>div{display:grid;grid-template-columns:150px minmax(0,1fr);gap:12px;align-items:center}.test-graph-sm3 .test-graph-h span{display:block;margin:2px 0 0}}',
'.test-graph-sm3 .test-graph-h{font:700 15px/1.4 var(--fk-f-label);color:var(--fk-ink)}.test-graph-sm3 .test-graph-h span{font-weight:400;color:var(--fk-ink2);font-family:var(--fk-f-mono);font-size:13.5px;margin-left:8px}',
'@media (prefers-reduced-motion:reduce){.test-graph-row{transition:none}}'
].join('\n');
function css(){if(!D||D.getElementById('test-graph-css'))return;var s=D.createElement('style');s.id='test-graph-css';s.textContent=CSS;D.head.appendChild(s)}

/* ---------------- layout ---------------- */
function radius(n){var s=String(n);return Math.max(17,s.length*4.7+9)}
function autoLayout(G){var st={},back={},layer={},N=G.nodes.length;
  function dfs(n){st[K(n)]=1;S(G,n).forEach(function(m){if(st[K(m)]===1)back[E._.eKey(n,m)]=1;else if(!st[K(m)])dfs(m)});st[K(n)]=2}
  G.init.forEach(function(n){if(!st[K(n)])dfs(n)});G.nodes.forEach(function(n){if(!st[K(n)])dfs(n)});
  G.nodes.forEach(function(n){layer[K(n)]=0});
  for(var it=0;it<N;it++){var ch=false;G.edges.forEach(function(e){if(back[E._.eKey(e[0],e[1])]||K(e[0])===K(e[1]))return;if(layer[K(e[1])]<layer[K(e[0])]+1){layer[K(e[1])]=layer[K(e[0])]+1;ch=true}});if(!ch)break}
  var rows=[];G.nodes.forEach(function(n){var l=layer[K(n)];(rows[l]=rows[l]||[]).push(n)});rows=rows.filter(Boolean);
  var idx={};function setIdx(){rows.forEach(function(r){r.forEach(function(n,i){idx[K(n)]=i-(r.length-1)/2})})}setIdx();
  for(var pass=0;pass<2;pass++){rows.forEach(function(r,li){if(!li)return;var bc={};r.forEach(function(n,i){var ps=P(G,n).filter(function(p){return !back[E._.eKey(p,n)]&&layer[K(p)]<li});
      bc[K(n)]=ps.length?ps.reduce(function(s,p){return s+idx[K(p)]},0)/ps.length:idx[K(n)]});
    r.sort(function(a,b){return bc[K(a)]-bc[K(b)]})});setIdx()}
  var pos={};rows.forEach(function(r,li){r.forEach(function(n){pos[K(n)]={x:idx[K(n)]*86,y:li*80}})});return pos}
function place(G,layout){var pos={};
  if(layout){var pts=[];G.nodes.forEach(function(n){var L=layout[K(n)];if(!L)fail('layout has no position for node '+n+'.');pts.push(L)});
    var d=1e9;for(var i=0;i<pts.length;i++)for(var j=i+1;j<pts.length;j++){var dd=Math.hypot(pts[i][0]-pts[j][0],pts[i][1]-pts[j][1]);if(dd>0&&dd<d)d=dd}
    var s=d<1e9?Math.max(0.3,Math.min(80,70/d)):1;G.nodes.forEach(function(n,i){pos[K(n)]={x:pts[i][0]*s,y:pts[i][1]*s}})}
  else pos=autoLayout(G);
  return pos}

/* ---------------- edge geometry ---------------- */
function quad(a,b,ra,rb,bend){var dx=b.x-a.x,dy=b.y-a.y,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,cx=(a.x+b.x)/2+nx*bend,cy=(a.y+b.y)/2+ny*bend;
  function toward(p,r){var vx=cx-p.x,vy=cy-p.y,l=Math.hypot(vx,vy)||1;return {x:p.x+vx/l*r,y:p.y+vy/l*r}}
  var s=toward(a,ra),e=toward(b,rb);return {s:s,c:{x:cx,y:cy},e:e,nx:nx,ny:ny,d:'M'+r1(s.x)+' '+r1(s.y)+'Q'+r1(cx)+' '+r1(cy)+' '+r1(e.x)+' '+r1(e.y),
    mid:{x:.25*s.x+.5*cx+.25*e.x,y:.25*s.y+.5*cy+.25*e.y},ang:Math.atan2(e.y-cy,e.x-cx)}}
function r1(v){return Math.round(v*10)/10}
function qAt(g,t){var u=1-t;return {x:u*u*g.s.x+2*u*t*g.c.x+t*t*g.e.x,y:u*u*g.s.y+2*u*t*g.c.y+t*t*g.e.y}}
function loopGeom(p,r,th,grow){grow=grow||0;var a1=th-0.6,a2=th+0.6,R=r+38+grow,s={x:p.x+r*Math.cos(a1),y:p.y+r*Math.sin(a1)},e={x:p.x+r*Math.cos(a2),y:p.y+r*Math.sin(a2)},
  c1={x:p.x+R*Math.cos(th-0.85),y:p.y+R*Math.sin(th-0.85)},c2={x:p.x+R*Math.cos(th+0.85),y:p.y+R*Math.sin(th+0.85)};
  return {d:'M'+r1(s.x)+' '+r1(s.y)+'C'+r1(c1.x)+' '+r1(c1.y)+' '+r1(c2.x)+' '+r1(c2.y)+' '+r1(e.x)+' '+r1(e.y),e:e,ang:Math.atan2(e.y-c2.y,e.x-c2.x),
    mid:{x:p.x+(r+28+grow)*Math.cos(th),y:p.y+(r+28+grow)*Math.sin(th)},loop:true,th:th}}
function arrowHead(g,e,ang,col,w){var L=8.5;el('path',{d:'M'+r1(e.x-L*Math.cos(ang-0.42))+' '+r1(e.y-L*Math.sin(ang-0.42))+'L'+r1(e.x)+' '+r1(e.y)+'L'+r1(e.x-L*Math.cos(ang+0.42))+' '+r1(e.y-L*Math.sin(ang+0.42)),
  fill:'none',stroke:col,'stroke-width':w||1.5,'stroke-linejoin':'round','stroke-linecap':'round'},g)}

/* draw(G, layout, {notes:{node:'text'}, edgeLabels?, initDir}) -> {svg markup parts, api}. Builds into an <svg>. */
function build(svg,G,layout,o){o=o||{};var pos=place(G,layout),R={},geo={},g=el('g',{},svg);
  G.nodes.forEach(function(n){R[K(n)]=radius(n)});
  var cen={x:0,y:0};G.nodes.forEach(function(n){cen.x+=pos[K(n)].x/G.nodes.length;cen.y+=pos[K(n)].y/G.nodes.length});
  function collide(gm,a,b){for(var i=0;i<G.nodes.length;i++){var n=G.nodes[i];if(K(n)===K(a)||K(n)===K(b))continue;var p=pos[K(n)],r=R[K(n)]+6;
      for(var t=0.08;t<0.95;t+=0.07){var q=qAt(gm,t);if(Math.hypot(q.x-p.x,q.y-p.y)<r)return true}}return false}
  G.edges.forEach(function(e){var a=e[0],b=e[1],ka=K(a),kb=K(b),key=E._.eKey(a,b);
    if(ka===kb){var nb=S(G,a).concat(P(G,a)).filter(function(m){return K(m)!==ka}),vx=0,vy=0;
      nb.forEach(function(m){var d=Math.hypot(pos[K(m)].x-pos[ka].x,pos[K(m)].y-pos[ka].y)||1;vx+=(pos[K(m)].x-pos[ka].x)/d;vy+=(pos[K(m)].y-pos[ka].y)/d});
      var th=nb.length?Math.atan2(-vy,-vx):-Math.PI/2;
      /* prefer a side: the four diagonals and sides, the one farthest from the neighbours */
      var best=th,bs=-9;[0,Math.PI/4,Math.PI/2,3*Math.PI/4,Math.PI,-3*Math.PI/4,-Math.PI/2,-Math.PI/4].forEach(function(t){var s=Math.cos(t-th)*0.6-(o.loopAvoid?0:0);
        var minD=9;nb.forEach(function(m){var ang=Math.atan2(pos[K(m)].y-pos[ka].y,pos[K(m)].x-pos[ka].x),dd=Math.abs(Math.atan2(Math.sin(ang-t),Math.cos(ang-t)));if(dd<minD)minD=dd});s+=minD;if(s>bs){bs=s;best=t}});
      geo[key]=loopGeom(pos[ka],R[ka],best);return}
    var bend=G.edgeSet[E._.eKey(b,a)]?16:0,gm=quad(pos[ka],pos[kb],R[ka],R[kb],bend);
    if(collide(gm,a,b)){var mx=(pos[ka].x+pos[kb].x)/2-cen.x,my=(pos[ka].y+pos[kb].y)/2-cen.y,sg=(gm.nx*mx+gm.ny*my)>=0?1:-1;
      var tries=[30,-30,50,-50,75,-75,105,-105].map(function(t){return bend+sg*t});for(var i=0;i<tries.length;i++){var g2=quad(pos[ka],pos[kb],R[ka],R[kb],tries[i]);if(!collide(g2,a,b)){gm=g2;break}}}
    geo[key]=gm});
  var eg=el('g',{},g),ng=el('g',{},g),lg=el('g',{},g),og=el('g',{},g),edges={},nodes={};
  G.edges.forEach(function(e){var key=E._.eKey(e[0],e[1]),gm=geo[key],w=el('g',{'data-e':key},eg);
    el('path',{d:gm.d,fill:'none',stroke:'var(--fk-ink)','stroke-width':1.5},w);arrowHead(w,gm.e,gm.ang,'var(--fk-ink)');edges[key]=w;
    var lab=G.edgeLabels[key]||(o.edgeLabels&&o.edgeLabels[key]);
    if(lab){var nx=gm.loop?Math.cos(gm.th):(gm.nx||0),ny=gm.loop?Math.sin(gm.th):(gm.ny||0),off=gm.loop?12:10,x=gm.mid.x+nx*off,y=gm.mid.y+ny*off+4;
      tx(lg,r1(x),r1(y),lab,'test-graph-el ko',Math.abs(nx)<0.3?'middle':(nx>0?'start':'end'))}});
  G.nodes.forEach(function(n){var k=K(n),p=pos[k],r=R[k],w=el('g',{'data-n':k},ng);
    if(E._.isInit(G,n)){var dir=(o.initDir&&o.initDir[k])||'top',v={top:[0,-1],left:[-1,0],right:[1,0],bottom:[0,1]}[dir]||[0,-1],a={x:p.x+v[0]*(r+24),y:p.y+v[1]*(r+24)},b2={x:p.x+v[0]*(r+1),y:p.y+v[1]*(r+1)};
      el('path',{d:'M'+r1(a.x)+' '+r1(a.y)+'L'+r1(b2.x)+' '+r1(b2.y),stroke:'var(--fk-ink)','stroke-width':1.5,fill:'none'},w);arrowHead(w,b2,Math.atan2(b2.y-a.y,b2.x-a.x),'var(--fk-ink)')}
    var c=el('circle',{cx:r1(p.x),cy:r1(p.y),r:r,fill:'var(--fk-paper)',stroke:'var(--fk-ink)','stroke-width':E._.isFinal(G,n)?3.4:1.5},w);
    tx(w,r1(p.x),r1(p.y+5),String(n),'test-graph-id','middle');nodes[k]={g:w,c:c};
    var note=(o.notes&&o.notes[k])!=null?o.notes[k]:(G.labels[k]!=null&&!o.noLabels?G.labels[k]:null);
    if(note!=null&&note!==''){var side=(o.noteSide&&o.noteSide[k])||'right',lines=String(note).split('\n');
      lines.forEach(function(L,i){tx(lg,r1(p.x+(side==='left'?-(r+7):r+7)),r1(p.y+5+(i-(lines.length-1)/2)*16),L,'test-graph-note ko',side==='left'?'end':'start')})}});
  /* bounding box */
  var bb=svg.getBBox?null:null,minX=1e9,minY=1e9,maxX=-1e9,maxY=-1e9;
  function grow(x,y){if(x<minX)minX=x;if(y<minY)minY=y;if(x>maxX)maxX=x;if(y>maxY)maxY=y}
  G.nodes.forEach(function(n){var p=pos[K(n)],r=R[K(n)];grow(p.x-r,p.y-r-(E._.isInit(G,n)?26:0));grow(p.x+r,p.y+r)});
  Object.keys(geo).forEach(function(k){var gm=geo[k];if(gm.loop){grow(gm.mid.x-12,gm.mid.y-12);grow(gm.mid.x+12,gm.mid.y+12)}else{var q=qAt(gm,.5);grow(q.x,q.y)}});
  return {g:g,eg:eg,og:og,pos:pos,R:R,geo:geo,edges:edges,nodes:nodes,box:function(){return [minX,minY,maxX,maxY]},grow:grow}}
/* the svg gets its viewBox from the drawn content (getBBox once it is in the page; estimate before) */
function fitBox(svg,B,pad,maxH){pad=pad==null?12:pad;var b;try{b=B.g.getBBox()}catch(e){b=null}
  var x0,y0,w,h;if(b&&b.width){x0=b.x;y0=b.y;w=b.width;h=b.height}else{var bx=B.box();x0=bx[0];y0=bx[1];w=bx[2]-bx[0];h=bx[3]-bx[1]}
  svg.setAttribute('viewBox',r1(x0-pad)+' '+r1(y0-pad)+' '+r1(w+2*pad)+' '+r1(h+2*pad));
  if(maxH)svg.style.maxWidth=Math.round(Math.min(svg._tgMax||9999,maxH*(w+2*pad)/(h+2*pad),1.2*(w+2*pad)))+'px';return {w:w+2*pad,h:h+2*pad}}

/* ---------------- highlighting ---------------- */
var ROLES={a:1,b:1,hit:1,ok:1};
function paint(B,G,hl){/* hl: {path, nodes, edges, role} or a list of them; later items win */
  Object.keys(B.edges).forEach(function(k){var w=B.edges[k];[].forEach.call(w.querySelectorAll('path'),function(p){p.setAttribute('stroke','var(--fk-ink)');p.setAttribute('stroke-width',p===w.firstChild?1.5:1.5)});w.style.opacity=''});
  Object.keys(B.nodes).forEach(function(k){var c=B.nodes[k].c;c.setAttribute('stroke','var(--fk-ink)');c.setAttribute('fill','var(--fk-paper)');B.nodes[k].g.style.opacity=''});
  var list=hl?(Array.isArray(hl)?hl:[hl]):[];var dimAll=list.some(function(h){return h&&h.dimRest});
  if(dimAll){Object.keys(B.edges).forEach(function(k){B.edges[k].style.opacity='.45'});Object.keys(B.nodes).forEach(function(k){B.nodes[k].g.style.opacity='.55'})}
  list.forEach(function(h){if(!h)return;var role=ROLES[h.role]?h.role:'a',col='var(--fk-'+role+')',fill='var(--fk-'+role+'-fill)',ns=(h.nodes||[]).slice(),es=(h.edges||[]).slice();
    if(h.path){var p=E._.norm(G,h.path);p.forEach(function(n){ns.push(n)});for(var i=0;i+1<p.length;i++)es.push([p[i],p[i+1]])}
    ns.forEach(function(n){var x=B.nodes[K(n)];if(!x)return;x.c.setAttribute('stroke',col);x.c.setAttribute('fill',fill);x.g.style.opacity=''});
    es.forEach(function(e){var w=B.edges[E._.eKey(e[0],e[1])];if(!w)return;[].forEach.call(w.querySelectorAll('path'),function(p,i){p.setAttribute('stroke',col);p.setAttribute('stroke-width',i===0?2.8:2.2)});w.style.opacity=''})})}
/* a walk drawn beside the edges: dashed, numbered in order (book Figure 7.9, deck 4 s27) */
function walk(B,G,path,o){o=o||{};var g=el('g',{'class':'test-graph-walk'},B.og),col='var(--fk-'+(o.role||'b')+')',p=E._.norm(G,path),used={};
  for(var i=0;i+1<p.length;i++){var key=E._.eKey(p[i],p[i+1]),gm=B.geo[key];if(!gm)continue;var rep=(used[key]=(used[key]||0)+1)-1,d,e,ang,mid;
    if(gm.loop){var L=loopGeom(B.pos[K(p[i])],B.R[K(p[i])],gm.th,10+rep*8);d=L.d;e=L.e;ang=L.ang;mid=L.mid}
    else{var off=9+rep*7,sh=function(q){return {x:q.x+gm.nx*off,y:q.y+gm.ny*off}},s=sh(gm.s),c=sh(gm.c),ee=sh(gm.e),
        lA=Math.hypot(ee.x-s.x,ee.y-s.y),cut=Math.min(6,lA/5),ux=(ee.x-s.x)/(lA||1),uy=(ee.y-s.y)/(lA||1);s={x:s.x+ux*cut,y:s.y+uy*cut};ee={x:ee.x-ux*cut,y:ee.y-uy*cut};
      d='M'+r1(s.x)+' '+r1(s.y)+'Q'+r1(c.x)+' '+r1(c.y)+' '+r1(ee.x)+' '+r1(ee.y);e=ee;ang=Math.atan2(ee.y-c.y,ee.x-c.x);mid={x:.25*s.x+.5*c.x+.25*ee.x+gm.nx*9,y:.25*s.y+.5*c.y+.25*ee.y+gm.ny*9}}
    el('path',{d:d,fill:'none',stroke:col,'stroke-width':2,'stroke-dasharray':'3 3.5'},g);arrowHead(g,e,ang,col,1.6);
    if(o.numbers!==false){var t=tx(g,r1(mid.x),r1(mid.y+4),String(i+1),'test-graph-num ko','middle');t.style.fill=col}}
  return g}

/* ---------------- figure(host, {G, layout, highlight, caption, src, notes, max}) ---------------- */
function figure(host,o){css();o=o||{};var G=E.graph(o.G||o.graph),h=hostOf(host);
  var F=FK().figure(h,{viewBox:'0 0 10 10',title:o.title||G.title||'Graph',caption:o.caption||'',src:o.src||'',max:o.max||460});
  F.svg.setAttribute('class','test-graph-svg');F.svg._tgMax=o.max||460;
  var B=build(F.svg,G,o.layout,o);fitBox(F.svg,B,12,o.maxH||420);paint(B,G,o.highlight);
  if(o.walk)walk(B,G,o.walk,{role:'b'});
  return {fig:F.fig,svg:F.svg,set:function(hl){paint(B,G,hl)},walk:function(p,opt){[].forEach.call(B.og.querySelectorAll('.test-graph-walk'),function(x){x.remove()});if(p)walk(B,G,p,opt)},G:G}}

/* a figure shell with a graph and an HTML part beside it */
function shell(host,o,G,html){css();var h=hostOf(host);
  var F=FK().figure(h,{html:'<div class="test-graph-w"><div class="test-graph-split" style="--test-graph-gw:'+(o.graphWidth||'38%')+'"><div class="test-graph-g"><svg class="test-graph-svg" role="img" aria-label="'+esc(o.title||'The graph')+'"></svg></div><div class="test-graph-r">'+html+'</div></div></div>',
    caption:o.caption||'',src:o.src||'',max:o.max||900});
  var svg=F.fig.querySelector('.test-graph-g svg'),B=build(svg,G,o.layout,o);fitBox(svg,B,10,o.maxH||300);return {F:F,svg:svg,B:B,R:F.fig.querySelector('.test-graph-r')}}
function nav(){return '<span class="sm test-graph-nav"><button type="button" data-k="back" aria-label="Back">Back</button><button type="button" data-k="next" aria-label="Next">Next</button></span>'}

/* ---------------- primeStepper(host, {G, layout}) ---------------- */
function primeStepper(host,o){o=o||{};var G=E.graph(o.G||o.graph),T=E.primeSteps(G),L=T.levels.length,last=L;/* steps 0..L-1 grow, L = strike out */
  var cols=T.levels.map(function(l){return '<div class="test-graph-col" data-l="'+l.len+'"><b>Len '+l.len+'</b>'+l.rows.map(function(r){return '<span class="test-graph-row" tabindex="0" role="button" data-n="'+r.n+'">'+esc(fmt(r.path)+(r.mark?' '+r.mark:''))+'</span>'}).join('')+'</div>'}).join('');
  var X=shell(host,o,G,'<div class="test-graph-cols">'+cols+'</div>'),fig=X.F.fig,byN={};T.levels.forEach(function(l){l.rows.forEach(function(r){byN[r.n]=r})});
  var bar=D.createElement('div');bar.className='test-graph-bar';bar.innerHTML=nav()+'<span data-k="where"></span>';var say=D.createElement('p');say.className='test-graph-say';say.setAttribute('aria-live','polite');
  X.F.cap.parentNode.insertBefore(bar,X.F.cap);X.F.cap.parentNode.insertBefore(say,X.F.cap);
  var step=last,sel=null;
  function stepText(s){if(s===last)return 'Every path without a mark extends, so it is not prime. Of the marked ones, strike those that sit inside a longer simple path. '+T.primes.length+' of the '+T.count+' simple paths are prime.';
    if(s===0)return 'Length 0: every node is a path. A node with no way out is marked <b>!</b>.';
    return 'Length '+s+': extend each unmarked path of length '+(s-1)+' by one edge, unless the new node is already in it and is not the first. <b>*</b> = a cycle, <b>!</b> = cannot be extended.'}
  function why(r){var p=r.path,last2=p[p.length-1];
    if(step===last&&!r.prime)return '<code>'+esc(fmt(p))+'</code> '+(r.mark?'is marked, but it sits inside':'can still be extended, so it sits inside')+' <code>'+esc(fmt(r.by))+'</code>: not prime.';
    if(step===last&&r.prime)return '<code>'+esc(fmt(p))+'</code> is prime: '+(r.mark==='*'?'it is a cycle, and no simple path contains it.':'it cannot grow at either end.');
    if(r.mark==='*')return '<code>'+esc(fmt(p))+'</code> is a cycle (it ends where it starts), so it cannot grow: <b>*</b>.';
    if(r.mark==='!'){var s=S(G,last2);return '<code>'+esc(fmt(p))+'</code> cannot grow: '+(s.length?last2+' goes only to '+s.join(', ')+', already in the path':last2+' has no outgoing edge')+': <b>!</b>.'}
    var nx=S(G,last2).filter(function(x){return K(x)===K(p[0])||!E._.norm(G,p).some(function(y){return K(y)===K(x)})});
    return '<code>'+esc(fmt(p))+'</code> grows to '+nx.map(function(x){return '<code>'+esc(fmt(p.concat([x])))+'</code>'}).join(' and ')+' at the next length.'}
  function show(){[].forEach.call(fig.querySelectorAll('.test-graph-col'),function(c){var l=+c.getAttribute('data-l');c.style.visibility=(step===last||l<=step)?'':'hidden'});
    [].forEach.call(fig.querySelectorAll('.test-graph-row'),function(e){var r=byN[e.getAttribute('data-n')];e.classList.toggle('test-graph-x',step===last&&!r.prime);e.classList.toggle('test-graph-p',step===last&&r.prime);
      e.classList.toggle('test-graph-on',!!sel&&sel.n===r.n);e.classList.toggle('test-graph-by',!!sel&&step===last&&!sel.prime&&sel.by&&E._.isSub(r.path,sel.by)&&r.path.length===sel.by.length&&r.prime)});
    bar.querySelector('[data-k=back]').disabled=step===0;bar.querySelector('[data-k=next]').disabled=step===last;
    bar.querySelector('[data-k=where]').textContent=step===last?'All lengths, prime paths kept':'Paths of length 0 to '+step;
    say.innerHTML=sel&&(step===last||sel.path.length-1<=step)?why(sel):stepText(step);
    var hl=[];if(sel){if(step===last&&!sel.prime&&sel.by)hl.push({path:sel.by,role:'b'});hl.push({path:sel.path,role:'a'})}paint(X.B,G,hl)}
  bar.addEventListener('click',function(ev){var b=ev.target.closest('button');if(!b)return;step=Math.max(0,Math.min(last,step+(b.getAttribute('data-k')==='next'?1:-1)));if(sel&&step<last&&sel.path.length-1>step)sel=null;show()});
  function pick(e){var r=byN[e.getAttribute('data-n')];sel=sel&&sel.n===r.n?null:r;show()}
  fig.addEventListener('click',function(ev){var e=ev.target.closest('.test-graph-row');if(e)pick(e)});
  fig.addEventListener('keydown',function(ev){var e=ev.target.closest&&ev.target.closest('.test-graph-row');if(e&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();pick(e)}});
  show();return {fig:fig,steps:T,go:function(s){step=Math.max(0,Math.min(last,s));show()},select:function(path){sel=null;T.levels.forEach(function(l){l.rows.forEach(function(r){if(E._.isSub(r.path,path)&&r.path.length===path.length)sel=r})});show()}}}

function legend(cover,mode){var has={};cover.forEach(function(r){r.forEach(function(h){if(h)has[h]=1})});if(!has.sidetrip&&!has.detour)return '';
  var parts=['+ tours directly'];if(has.sidetrip)parts.push('+! tours with a sidetrip');if(has.detour)parts.push('+d tours with a detour');
  return '<p class="test-graph-leg">'+parts.join('; ')+(mode==='direct'?' (only direct tours count here)':mode==='sidetrip'&&has.detour?' (detours do not count here)':'')+'.</p>'}
/* ---------------- matrix(host, {G, layout, tests, crit, v, tour, names}) ---------------- */
function matrix(host,o){o=o||{};var G=E.graph(o.G||o.graph),tests=E.parsePaths(o.tests,G),mode=o.tour||'direct',sat=E.satisfies(G,tests,o.crit||'EC',{v:o.v,tour:mode,paths:o.paths}),R=sat.tr,
  names=o.names||tests.map(function(t,i){return 't'+(i+1)}),on=tests.map(function(){return true}),sel=null;
  var head='<tr><th>TR</th>'+names.map(function(n,i){return '<th class="sm test-graph-th"><button type="button" class="test-graph-tb" aria-pressed="true" data-t="'+i+'" title="Include or leave out '+esc(n)+'">'+esc(n)+'</button></th>'}).join('')+'<th class="test-graph-n">#</th></tr>';
  var body=R.map(function(t,r){return '<tr data-r="'+r+'"><td class="test-graph-tr">'+esc(t.label)+'</td>'+tests.map(function(p,i){var h=sat.cover[r][i],ok=h==='direct'||(h==='sidetrip'&&mode!=='direct')||(h&&mode==='detour');
      return '<td class="test-graph-c'+(h==='sidetrip'||h==='detour'?' test-graph-s':'')+'" data-r="'+r+'" data-t="'+i+'" tabindex="'+(h?0:-1)+'" title="'+(h?esc(names[i]+' tours '+t.label+(h==='direct'?' directly':' with a '+h)):'')+'">'+(h==='direct'?'+':h==='sidetrip'?'+!':h==='detour'?'+d':'')+'</td>'}).join('')+'<td class="test-graph-n"></td></tr>'}).join('');
  var X=shell(host,o,G,'<div class="test-graph-tw"><table class="fkt tight test-graph-m">'+'<thead>'+head+'</thead><tbody>'+body+'</tbody></table></div>'+legend(sat.cover,mode)),fig=X.F.fig;
  var say=D.createElement('p');say.className='test-graph-say';say.setAttribute('aria-live','polite');X.F.cap.parentNode.insertBefore(say,X.F.cap);
  function counts(){return R.map(function(t,r){var n=0;tests.forEach(function(p,i){var h=sat.cover[r][i];if(on[i]&&h&&(h==='direct'||mode!=='direct'&&(h==='sidetrip'||mode==='detour')))n++});return n})}
  function andList(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1]}
  function summary(c){var miss=R.filter(function(t,r){return !c[r]}).map(function(t){return '<code>'+esc(t.label)+'</code>'}),off=names.filter(function(n,i){return !on[i]});
    if(miss.length)return (off.length?'Without '+off.join(', ')+', ':'')+andList(miss)+(miss.length>1?' are':' is')+' not toured, so the criterion is not met.';
    var act=tests.map(function(p,i){return i}).filter(function(i){return on[i]}),rem=act.filter(function(i){return R.every(function(t,r){var h=sat.cover[r][i],own=on[i]&&h&&(h==='direct'||mode!=='direct');return !own||c[r]>1})});
    var base='All '+R.length+' requirements are toured'+(off.length?' without '+off.join(', '):'')+'. ';
    return base+(rem.length?andList(rem.map(function(i){return names[i]}))+(rem.length>1?' each tour':' tours')+' nothing the others miss, so this set is not minimal.':'No test can be left out, so this set is minimal.')}
  function show(){var c=counts();[].forEach.call(fig.querySelectorAll('tbody tr'),function(tr){var r=+tr.getAttribute('data-r');tr.classList.toggle('test-graph-miss',!c[r]);tr.querySelector('.test-graph-n').textContent=c[r]});
    [].forEach.call(fig.querySelectorAll('[data-t]'),function(e){var i=+e.getAttribute('data-t');if(e.tagName==='BUTTON')e.setAttribute('aria-pressed',on[i]?'true':'false');else e.classList.toggle('test-graph-off',!on[i])});
    [].forEach.call(fig.querySelectorAll('td.test-graph-c'),function(e){e.classList.toggle('test-graph-on',!!sel&&+e.getAttribute('data-r')===sel[0]&&+e.getAttribute('data-t')===sel[1])});
    [].forEach.call(X.B.og.querySelectorAll('.test-graph-walk'),function(x){x.remove()});
    if(sel){var t=R[sel[0]],p=tests[sel[1]],h=sat.cover[sel[0]][sel[1]],q=t.paths.filter(function(q){return E.tours(p,q,{G:G,v:t.v})})[0]||t.paths[0];
      paint(X.B,G,[{path:p,role:'b',dimRest:true},{path:q,role:'a'}]);
      say.innerHTML='<b>'+esc(names[sel[1]])+'</b> = <code>'+esc(fmt(p))+'</code> tours <code>'+esc(fmt(q))+'</code> '+(h==='direct'?'directly.':'with a '+h+'.')+' '+summary(c)}
    else{paint(X.B,G,null);say.innerHTML=summary(c)}}
  fig.addEventListener('click',function(ev){var b=ev.target.closest('button.test-graph-tb');if(b){var i=+b.getAttribute('data-t');on[i]=!on[i];if(sel&&sel[1]===i)sel=null;show();return}
    var td=ev.target.closest('td.test-graph-c');if(td&&td.textContent){var k=[+td.getAttribute('data-r'),+td.getAttribute('data-t')];sel=sel&&sel[0]===k[0]&&sel[1]===k[1]?null:k;show()}});
  fig.addEventListener('keydown',function(ev){var td=ev.target.closest&&ev.target.closest('td.test-graph-c');if(td&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();td.click()}});
  show();return {fig:fig,sat:sat,toggle:function(i,v){on[i]=v==null?!on[i]:!!v;show()},select:function(r,t){sel=r==null?null:[r,t];show()}}}

/* ---------------- tourFigure(host, {G, layout, req, paths, names}) ---------------- */
var TOURWORD={direct:'Tours it directly',sidetrip:'Tours it with a sidetrip',detour:'Tours it with a detour'};
function tourFigure(host,o){css();o=o||{};var G=E.graph(o.G||o.graph),req=E._.norm(G,o.req),paths=E.parsePaths(o.paths,G),h=hostOf(host);
  var F=FK().figure(h,{html:'<div class="test-graph-w"><div class="test-graph-sm3">'+paths.map(function(p,i){return '<div><div class="test-graph-h"></div><svg class="test-graph-svg" role="img"></svg></div>'}).join('')+'</div></div>',caption:o.caption||'',src:o.src||'',max:o.max||560});
  var boxes=F.fig.querySelectorAll('.test-graph-sm3>div');
  paths.forEach(function(p,i){var box=boxes[i],svg=box.querySelector('svg'),B=build(svg,G,o.layout,o),how=E.tours(p,req,o.v!=null?{G:G,v:o.v}:null);
    paint(B,G,{path:req,role:'a'});walk(B,G,p,{role:'b'});fitBox(svg,B,14,o.maxH||Math.round(450/Math.max(1,paths.length)));svg.setAttribute('aria-label',(o.names?o.names[i]:'Test path')+' '+fmt(p)+': '+(how?TOURWORD[how]:'does not tour '+fmt(req)));
    box.querySelector('.test-graph-h').innerHTML=esc(o.names?o.names[i]:(how?TOURWORD[how]:'Does not tour it'))+'<span>'+esc(fmt(p))+'</span>'});
  return {fig:F.fig}}

/* ---------------- dataflow(host, {G, layout, v, path}) ---------------- */
function dataflow(host,o){o=o||{};var G=E.graph(o.G||o.graph),v=o.v,p=E.parsePaths([o.path],G)[0],defsOf=G.nodes.filter(function(n){return E._.defAt(G,n,v)}),nm={};
  defsOf.forEach(function(n,i){nm[K(n)]=v+(defsOf.length>1?i+1:'')});
  var notes={};G.nodes.forEach(function(n){var d=E._.defAt(G,n,v),u=E._.useAt(G,n,v);if(d||u)notes[K(n)]=(u&&d?'use, def '+nm[K(n)]:d?'def '+nm[K(n)]:'use')});
  if(o.notes)Object.keys(o.notes).forEach(function(k){notes[k]=o.notes[k]});
  var el2={};G.edges.forEach(function(e){if(E._.edgeUse(G,e[0],e[1],v))el2[E._.eKey(e[0],e[1])]='use'});
  /* walk: the current def after each position, and the du-pairs met */
  var cur=null,rows=[],met=[];
  p.forEach(function(n,i){var useN=E._.useAt(G,n,v),useE=i>0&&E._.edgeUse(G,p[i-1],n,v),r={n:n,i:i,from:cur,uses:[]};
    if(useE&&cur)r.uses.push({at:[p[i-1],n],def:cur});if(useN&&cur&&!(i===cur.i))r.uses.push({at:n,def:cur});
    r.uses.forEach(function(u){var seg=p.slice(u.def.i,i+1);met.push({def:u.def.n,use:u.at,seg:seg,simple:E.isSimple(seg),i:i})});
    if(E._.defAt(G,n,v))cur={n:n,i:i};r.cur=cur;rows.push(r)});
  var strip='<div class="test-graph-strip" role="list">'+rows.map(function(r,i){var u=r.uses.length,d=E._.defAt(G,r.n,v);return '<span role="listitem" data-i="'+i+'" class="'+(u?'test-graph-u ':'')+(d?'test-graph-d':'')+'"><b>'+esc(r.n)+'</b><i>'+(r.cur?esc(nm[K(r.cur.n)]):'-')+'</i></span>'}).join('')+'</div>';
  var X=shell(host,Object.assign({graphWidth:'50%',maxH:360},o,{notes:notes,edgeLabels:el2}),G,'<div class="test-graph-cur"></div>'),fig=X.F.fig;
  var bar=D.createElement('div');bar.className='test-graph-bar';bar.innerHTML=nav()+'<span data-k="where"></span>';
  var sw=D.createElement('div');sw.innerHTML=strip;var say=D.createElement('p');say.className='test-graph-say';say.setAttribute('aria-live','polite');
  X.F.cap.parentNode.insertBefore(sw.firstChild,X.F.cap);X.F.cap.parentNode.insertBefore(bar,X.F.cap);X.F.cap.parentNode.insertBefore(say,X.F.cap);
  var pos=p.length-1,panel=X.R.querySelector('.test-graph-cur');
  function pairTxt(m){return '('+m.def+', '+(Array.isArray(m.use)?'('+m.use[0]+','+m.use[1]+')':m.use)+')'}
  function show(){var r=rows[pos];
    [].forEach.call(fig.querySelectorAll('.test-graph-strip>span'),function(s){var i=+s.getAttribute('data-i');s.classList.toggle('test-graph-now',i===pos);s.classList.toggle('test-graph-later',i>pos)});
    bar.querySelector('[data-k=back]').disabled=pos===0;bar.querySelector('[data-k=next]').disabled=pos===p.length-1;
    bar.querySelector('[data-k=where]').textContent='Node '+r.n+', position '+(pos+1)+' of the path';
    var sofar=met.filter(function(m){return m.i<=pos});
    panel.innerHTML='<table class="fkt tight"><tr><th>du-pair of '+esc(v)+'</th><th>toured along</th></tr>'+(sofar.length?sofar.map(function(m){return '<tr><td>'+esc(pairTxt(m))+'</td><td><code>'+esc(fmt(m.seg))+'</code>'+(m.simple?'':' (not simple: a sidetrip)')+'</td></tr>'}).join(''):'<tr><td colspan="2">none yet</td></tr>')+'</table>';
    var t=[];if(r.uses.length){var where=r.uses.map(function(u){return Array.isArray(u.at)?'the edge ('+u.at[0]+', '+u.at[1]+')':'node '+r.n}),d0=r.uses[0].def;
      t.push(cap1(where.join(' and '))+' use'+(where.length>1?'':'s')+' '+esc(v)+'. The value comes from '+esc(nm[K(d0.n)])+' at node '+d0.n+(K(d0.n)===K(r.n)?', around the loop':'')+', and nothing redefined it on the way: the path is def-clear.')}
    else if(E._.useAt(G,r.n,v)&&!r.from)t.push('Node '+r.n+' uses '+esc(v)+', but no def came first on this path.');
    if(E._.defAt(G,r.n,v))t.push((r.uses.length?'Then node '+r.n+' defines ':'Node '+r.n+' defines ')+esc(v)+(r.from&&K(r.from.n)===K(r.n)?' again ('+esc(nm[K(r.n)])+').':' ('+esc(nm[K(r.n)])+')'+(r.from?': '+esc(nm[K(r.from.n)])+' reaches no use after this.':'.')));
    if(!t.length)t.push(r.cur?'Node '+r.n+' neither defines nor uses '+esc(v)+': '+esc(nm[K(r.cur.n)])+' is still the current value.':'No def of '+esc(v)+' yet.');
    say.innerHTML=t.join(' ');
    var hl=[{path:p.slice(0,pos+1),role:'b'}];if(r.cur)hl.push({path:p.slice(r.cur.i,pos+1),role:'a'});hl.push({nodes:[r.n],role:r.uses.length?'ok':'a'});paint(X.B,G,hl)}
  bar.addEventListener('click',function(ev){var b=ev.target.closest('button');if(!b)return;pos=Math.max(0,Math.min(p.length-1,pos+(b.getAttribute('data-k')==='next'?1:-1)));show()});
  fig.addEventListener('click',function(ev){var s=ev.target.closest('.test-graph-strip>span');if(s){pos=+s.getAttribute('data-i');show()}});
  show();return {fig:fig,go:function(i){pos=Math.max(0,Math.min(p.length-1,i));show()},met:met}}

return {figure:figure,primeStepper:primeStepper,matrix:matrix,tourFigure:tourFigure,dataflow:dataflow};
})();
