/* fig.js: drawing graphs. tpGeom gives the shape of one edge (straight, bent, or a self-loop) for both the worked figure
   and the sketch pad. tpFigure draws a worked graph: test-graph's figure() when that engine has it, else the plain SVG
   here (book style: circles, arrowheads, an arrow in from nowhere for an initial node, a double ring for a final node). */
var TP_R=19;
function tpArrow(x,y,ang,cls){var s=9,w=4.6,c=Math.cos(ang),n=Math.sin(ang);
 return '<path class="'+cls+'" d="M'+x.toFixed(1)+' '+y.toFixed(1)+'L'+(x-s*c+w*n).toFixed(1)+' '+(y-s*n-w*c).toFixed(1)+'L'+(x-s*c-w*n).toFixed(1)+' '+(y-s*n+w*c).toFixed(1)+'Z"/>'}
/* a, b: {x,y}; bend: 0 straight, else the sideways offset of the middle as a share of the length. Returns {d, ax, ay, ang, mx, my} */
function tpGeom(a,b,r,bend){r=r||TP_R;
 if(a===b||(a.x===b.x&&a.y===b.y)){var x=a.x,y=a.y-r+2,L=r*1.25;
  return {d:'M'+(x-7)+' '+y+'C'+(x-L)+' '+(y-L*1.7)+' '+(x+L)+' '+(y-L*1.7)+' '+(x+7)+' '+y,ax:x+7,ay:y,ang:Math.PI*0.62,mx:x,my:y-L*1.3}}
 var dx=b.x-a.x,dy=b.y-a.y,len=Math.sqrt(dx*dx+dy*dy)||1,ux=dx/len,uy=dy/len;
 if(!bend){var sx=a.x+ux*r,sy=a.y+uy*r,ex=b.x-ux*(r+1),ey=b.y-uy*(r+1);
  return {d:'M'+sx.toFixed(1)+' '+sy.toFixed(1)+'L'+ex.toFixed(1)+' '+ey.toFixed(1),ax:ex,ay:ey,ang:Math.atan2(uy,ux),mx:(sx+ex)/2,my:(sy+ey)/2}}
 var cx=(a.x+b.x)/2-uy*len*bend,cy=(a.y+b.y)/2+ux*len*bend;
 function toward(p,q,d){var vx=q.x-p.x,vy=q.y-p.y,l=Math.sqrt(vx*vx+vy*vy)||1;return {x:p.x+vx/l*d,y:p.y+vy/l*d}}
 var s=toward(a,{x:cx,y:cy},r),e=toward(b,{x:cx,y:cy},r+1);
 return {d:'M'+s.x.toFixed(1)+' '+s.y.toFixed(1)+'Q'+cx.toFixed(1)+' '+cy.toFixed(1)+' '+e.x.toFixed(1)+' '+e.y.toFixed(1),ax:e.x,ay:e.y,ang:Math.atan2(e.y-cy,e.x-cx),mx:(s.x+2*cx+e.x)/4,my:(s.y+2*cy+e.y)/4}}
function tpGaps(v){var u=tpUniq(v).sort(function(a,b){return a-b}),g=[];for(var k=1;k<u.length;k++)g.push(u[k]-u[k-1]);return g.length?g:[1]}
/* layered layout: layer = longest path from an initial node, back edges ignored; G.pos (any units) wins when given */
function tpLayout(G){var P={};
 if(G.pos){var xs=[],ys=[];G.nodes.forEach(function(n){var p=G.pos[n]||[0,0];xs.push(p[0]);ys.push(p[1])});
  var x0=Math.min.apply(0,xs),x1=Math.max.apply(0,xs),y0=Math.min.apply(0,ys),y1=Math.max.apply(0,ys);
  G.nodes.forEach(function(n,k){P[n]={x:x1>x0?(xs[k]-x0)/(x1-x0):.5,y:y1>y0?(ys[k]-y0)/(y1-y0):.5}});
  return {P:P,cols:x1>x0?Math.round((x1-x0)/Math.min.apply(0,tpGaps(xs)))+1:1,rows:y1>y0?Math.round((y1-y0)/Math.min.apply(0,tpGaps(ys)))+1:1}}
 var adj=tpAdj(G),start=G.initial.length?G.initial.slice():G.nodes.filter(function(n){return !G.edges.some(function(e){return e[1]===n&&e[0]!==n})});
 if(!start.length&&G.nodes.length)start=[G.nodes[0]];
 var st={},back={},order=[];function dfs(n){st[n]=1;(adj[n]||[]).forEach(function(m){if(st[m]===1)back[n+'>'+m]=1;else if(!st[m])dfs(m)});st[n]=2;order.push(n)}
 start.forEach(function(n){if(!st[n])dfs(n)});G.nodes.forEach(function(n){if(!st[n])dfs(n)});
 var L={};order.reverse().forEach(function(n){if(L[n]==null)L[n]=0;(adj[n]||[]).forEach(function(m){if(!back[n+'>'+m]&&m!==n)L[m]=Math.max(L[m]||0,L[n]+1)})});
 var layers=[];G.nodes.forEach(function(n){(layers[L[n]]=layers[L[n]]||[]).push(n)});layers=layers.filter(Boolean);
 var wide=Math.max.apply(0,layers.map(function(l){return l.length}));
 layers.forEach(function(l,y){l.forEach(function(n,k){P[n]={x:wide>1?(k+(wide-l.length)/2)/(wide-1):.5,y:layers.length>1?y/(layers.length-1):.5}})});
 return {P:P,cols:wide,rows:layers.length}}
/* the SVG of a graph. o.hl = {path:[...]} or {nodes:[...], edges:[[a,b]]}; o.w = width to fit */
function tpGraphSVG(G,o){o=o||{};G=tpGraph(G);var lay=tpLayout(G),cw=Math.min(118,Math.max(78,(o.w||460)/Math.max(lay.cols,1))),rh=84,pad=34;
 var W=Math.max(140,(lay.cols-1)*cw+pad*2+20),H=Math.max(90,(lay.rows-1)*rh+pad*2+12),P={};
 G.nodes.forEach(function(n){var p=lay.P[n];P[n]={x:pad+10+p.x*(W-pad*2-20),y:pad+6+p.y*(H-pad*2-12)}});
 var hl=o.hl||null,onN={},onE={};if(hl){var hp=hl.path||[];hp.forEach(function(n,k){onN[n]=1;if(k)onE[hp[k-1]+'>'+n]=1});(hl.nodes||[]).forEach(function(n){onN[n]=1});(hl.edges||[]).forEach(function(e){onE[e[0]+'>'+e[1]]=1;onN[e[0]]=onN[e[1]]=1})}
 var s='<svg viewBox="0 0 '+W.toFixed(0)+' '+H.toFixed(0)+'" width="'+W.toFixed(0)+'" role="img" aria-label="'+esc(o.label||('Graph with '+G.nodes.length+' nodes and '+G.edges.length+' edges'))+'" class="'+(hl?'tp-g-hl':'')+'">';
 /* bend an edge only when a node sits on its straight line, or when the reverse edge exists */
 function blocked(a,b){return G.nodes.some(function(n){var p=P[n];if(p===a||p===b)return false;var dx=b.x-a.x,dy=b.y-a.y,L=dx*dx+dy*dy||1,t=((p.x-a.x)*dx+(p.y-a.y)*dy)/L;if(t<=0||t>=1)return false;
  var qx=a.x+t*dx-p.x,qy=a.y+t*dy-p.y;return qx*qx+qy*qy<(TP_R+6)*(TP_R+6)})}
 G.edges.forEach(function(e){var a=P[e[0]],b=P[e[1]],two=tpHasEdge(G,e[1],e[0])&&e[0]!==e[1],skip=e[0]!==e[1]&&blocked(a,b);
  var g=tpGeom(a,e[0]===e[1]?a:b,TP_R,two?.16:skip?.22:0),on=onE[e[0]+'>'+e[1]];
  s+='<g class="tp-g-e-g"><path class="tp-g-e'+(hl?(on?' tp-on':' tp-off'):'')+'" d="'+g.d+'"/>'+tpArrow(g.ax,g.ay,g.ang,hl&&on?'tp-ah-on':'tp-ah')+'</g>'});
 G.nodes.forEach(function(n){var p=P[n],fin=G.final.indexOf(n)>=0,ini=G.initial.indexOf(n)>=0,lb=String(G.label[n]||n),cls=hl?(onN[n]?' tp-on':' tp-off'):'';
  s+='<g class="tp-g-n'+(fin?' tp-fin':'')+cls+'">'+(ini?'<path class="tp-g-ini" d="M'+(p.x-TP_R-20)+' '+(p.y-TP_R-14)+'L'+(p.x-TP_R*.72-2)+' '+(p.y-TP_R*.72-2)+'"/>'+tpArrow(p.x-TP_R*.72,p.y-TP_R*.72,Math.atan2(14,20),'tp-ah'):'')+
   '<circle cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="'+TP_R+'"/>'+
   '<text x="'+p.x.toFixed(1)+'" y="'+(p.y+.5).toFixed(1)+'"'+(lb.length>3?' style="font-size:12px"':'')+'>'+esc(lb)+'</text></g>'});
 return s+'</svg>'}
function tpFigure(host,G,o){o=o||{};G=tpGraph(G);var T=tpUse('test-graph');
 if(T&&T.figure&&T.graph&&!o.local){try{host.innerHTML='';T.figure(host,{G:T.graph(tpSpec(G)),layout:G.layout||G.pos||null,highlight:o.hl||null,max:o.w||460});if(host.firstChild)return}catch(e){if(typeof console!=='undefined')console.warn('test-practice: test-graph figure failed',e)}}
 host.innerHTML=tpGraphSVG(G,{hl:o.hl,w:o.w||host.clientWidth||460,label:o.label})}
