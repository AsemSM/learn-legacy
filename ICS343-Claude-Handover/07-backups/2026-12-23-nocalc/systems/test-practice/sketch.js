/* sketch.js: the sketch pad, as quick as paper. Click empty space for a node (named from the item's list, else 1, 2, 3 ...);
   drag from a node to another for an edge, back onto itself for a self-loop, or to empty space for a new node with the edge.
   Click a node or edge to select it: rename it, mark it initial or final, or delete it (Delete key or the button).
   Clicking a line of the exercise's code adds that line's node. No layout or styling tools: layout never matters.
   State (saved as the answer): {n:[{id,l,x,y}] with x, y from 0 to 1, e:[[id,id]], ini:[id], fin:[id], k: next id}. */
function tpPadState(s){s=s&&s.n?JSON.parse(JSON.stringify(s)):{n:[],e:[],ini:[],fin:[],k:1};s.ini=s.ini||[];s.fin=s.fin||[];s.e=s.e||[];s.k=s.k||s.n.length+1;return s}
function tpPadGraph(s){var L={};s.n.forEach(function(n){L[n.id]=n.l});
 return {nodes:s.n.map(function(n){return n.l}),edges:s.e.map(function(e){return [L[e[0]],L[e[1]]]}),initial:s.ini.map(function(i){return L[i]}),final:s.fin.map(function(i){return L[i]})}}
function tpPad(host,o){var two={},mode='node',pend=null,S=tpPadState(o.state),sel=null,drag=null,hist=[],marks=null,locked=!!o.locked,W=600,H=340,R=TP_R,names=(o.names||[]).map(String);
 host.innerHTML='<div class="tp-pad"><div class="tp-pad-box"><div class="tp-pad-bar" role="toolbar" aria-label="Sketch tools"></div>'+
  '<svg class="tp-cv'+(locked?' tp-locked':'')+'" tabindex="0" role="application" aria-label="Sketch pad. Node tool: click to add a node. Edge tool: click two nodes. Initial and final tool: click a node. Delete removes the selected node or edge."></svg>'+
  '<div class="tp-pad-sel" aria-live="polite"></div></div>'+
  '<p class="tp-key" hidden></p>'+
  (locked?'':'<details class="tp-type"><summary>Or type the edges</summary><div class="ctl"><input class="tp-in tp-tin" aria-label="Edges, like 1-2, 2-3, 3-2" placeholder="'+esc(o.typeHint||'1-2, 2-3, 3-2')+'" autocomplete="off" spellcheck="false"><button type="button" class="tp-tgo">Draw them</button></div></details>')+'</div>';
 var bar=host.querySelector('.tp-pad-bar'),svg=host.querySelector('svg'),key=host.querySelector('.tp-key'),help=host.querySelector('.tp-pad-sel');
 function byId(id){return S.n.filter(function(n){return n.id===id})[0]}
 function size(){var b=svg.getBoundingClientRect();W=Math.max(200,b.width||600);H=Math.max(160,b.height||340);svg.setAttribute('viewBox','0 0 '+W.toFixed(0)+' '+H.toFixed(0))}
 var M=R+8;function px(n){return {x:M+n.x*(W-2*M),y:M+n.y*(H-2*M)}}
 function un(p){return {x:Math.min(1,Math.max(0,(p.x-M)/(W-2*M))),y:Math.min(1,Math.max(0,(p.y-M)/(H-2*M)))}}
 function pt(e){var b=svg.getBoundingClientRect();return {x:(e.clientX-b.left)*W/(b.width||W),y:(e.clientY-b.top)*H/(b.height||H)}}
 function nodeAt(p){var best=null,bd=(R+6)*(R+6);S.n.forEach(function(n){var q=px(n),d=(q.x-p.x)*(q.x-p.x)+(q.y-p.y)*(q.y-p.y);if(d<=bd){bd=d;best=n}});return best}
 function snap(){hist.push(JSON.stringify(S));if(hist.length>60)hist.shift()}
 function changed(){marks=null;key.hidden=true;draw();tools();if(o.onchange)o.onchange(tpPadState(S))}
 function nextName(){var used=S.n.map(function(n){return tpNorm(n.l)});for(var k=0;k<names.length;k++)if(used.indexOf(tpNorm(names[k]))<0)return names[k];
  for(var i=1;;i++)if(used.indexOf(String(i))<0)return String(i)}
 function addNode(p,label){snap();var u=un(p),n={id:'n'+(S.k++),l:label||nextName(),x:+u.x.toFixed(4),y:+u.y.toFixed(4)};S.n.push(n);return n}
 function addEdge(a,b){if(S.e.some(function(e){return e[0]===a.id&&e[1]===b.id}))return false;snap();S.e.push([a.id,b.id]);return true}
 function del(){if(!sel)return;snap();if(sel.t==='n'){var id=sel.id;S.n=S.n.filter(function(n){return n.id!==id});S.e=S.e.filter(function(e){return e[0]!==id&&e[1]!==id});S.ini=S.ini.filter(function(x){return x!==id});S.fin=S.fin.filter(function(x){return x!==id})}
  else S.e.splice(sel.k,1);sel=null;changed()}
 function toggle(list){if(!sel||sel.t!=='n')return;snap();var L=S[list],k=L.indexOf(sel.id);if(k>=0)L.splice(k,1);else L.push(sel.id);changed()}
 function select(s){sel=s;draw();tools();if(TP.bk&&TP.bk.litNodes&&o.lit&&o.lit())TP.bk.litNodes(s&&s.t==='n'?[byId(s.id).l]:[])}
 /* a free spot for a node added from a code line: down a column, then the next column */
 function freeSpot(){for(var c=0;c<6;c++)for(var r=0;r<6;r++){var u={x:.5+(c%2?1:-1)*Math.ceil(c/2)*.2,y:r/5};if(u.x<0||u.x>1)continue;var p=px(u);if(!S.n.some(function(n){var q=px(n);return Math.abs(q.x-p.x)<R*2.6&&Math.abs(q.y-p.y)<R*2.6}))return p}
  return {x:W/2+((S.n.length*37)%(W/2))-W/4,y:H/2}}
 function draw(){size();var s='';two={};S.e.forEach(function(e){two[e[0]+'>'+e[1]]=1});
  var mk=marks||{},xE=mk.extraE||[],xN=mk.badN||{};
  /* bend an edge when the reverse edge exists or a node sits on its straight line */
  function bend(a,b,A,B){if(a===b)return 0;if(two[b.id+'>'+a.id])return .16;return S.n.some(function(n){if(n===a||n===b)return false;var p=px(n),dx=B.x-A.x,dy=B.y-A.y,L=dx*dx+dy*dy||1,t=((p.x-A.x)*dx+(p.y-A.y)*dy)/L;
   if(t<=0||t>=1)return false;var qx=A.x+t*dx-p.x,qy=A.y+t*dy-p.y;return qx*qx+qy*qy<(R+6)*(R+6)})?.2:0}
  S.e.forEach(function(e,k){var a=byId(e[0]),b=byId(e[1]);if(!a||!b)return;var A=px(a),B=px(b),g=tpGeom(A,a===b?A:B,R,bend(a,b,A,B)),on=sel&&sel.t==='e'&&sel.k===k,bad=xE.indexOf(k)>=0;
   s+='<g class="tp-edge'+(on?' tp-sel':'')+(bad?' tp-x':'')+'" data-k="'+k+'"><path class="tp-se-hit" d="'+g.d+'"/><path class="tp-se" d="'+g.d+'"/>'+tpArrow(g.ax,g.ay,g.ang,on?'tp-ah tp-ah-sel':bad?'tp-ah tp-ah-bad':'tp-ah')+(bad?'<text class="tp-tag" x="'+(g.mx+8).toFixed(1)+'" y="'+(g.my+4).toFixed(1)+'" style="text-anchor:start">extra: '+esc(a.l)+' to '+esc(b.l)+'</text>':'')+'</g>'});
  (mk.missE||[]).forEach(function(e){var a=byId(e[0]),b=byId(e[1]);if(!a||!b)return;var A=px(a),B=px(b),g=tpGeom(A,a===b?A:B,R,two[e[1]+'>'+e[0]]&&a!==b?-.16:bend(a,b,A,B)||.08);
   s+='<g class="tp-mg"><path class="tp-miss" d="'+g.d+'"/>'+tpArrow(g.ax,g.ay,g.ang,'tp-ah tp-ah-bad')+'<text class="tp-tag" x="'+(g.mx+8).toFixed(1)+'" y="'+(g.my-6).toFixed(1)+'" text-anchor="start" style="text-anchor:start">missing: '+esc(a.l)+' to '+esc(b.l)+'</text></g>'});
  S.n.forEach(function(n){var p=px(n),fin=S.fin.indexOf(n.id)>=0,ini=S.ini.indexOf(n.id)>=0,on=(sel&&sel.t==='n'&&sel.id===n.id)||pend===n.id,bad=xN[n.id],lb=String(n.l);
   s+='<g class="tp-node'+(fin?' tp-fin':'')+(on?' tp-sel':'')+(bad?' tp-x':'')+(drag&&drag.hot===n.id?' tp-hot':'')+'" data-id="'+esc(n.id)+'">'+
    (ini?'<path class="tp-ini" d="M'+(p.x-R-18)+' '+(p.y-R-12)+'L'+(p.x-R*.72-2)+' '+(p.y-R*.72-2)+'"/>'+tpArrow(p.x-R*.72,p.y-R*.72,Math.atan2(12,18),'tp-ah'):'')+
    '<circle class="tp-sn-c" cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="'+R+'"/>'+
    '<text class="tp-sn-t" x="'+p.x.toFixed(1)+'" y="'+(p.y+.5).toFixed(1)+'"'+(lb.length>3?' style="font-size:11.5px"':'')+'>'+esc(lb)+'</text>'+
    (bad?'<text class="tp-tag" x="'+p.x.toFixed(1)+'" y="'+(p.y>H-R-24?p.y-R-8:p.y+R+15).toFixed(1)+'">'+esc(bad)+'</text>':'')+'</g>'});
  if(drag&&drag.rub)s+='<path class="tp-rub" d="M'+drag.rub[0].toFixed(1)+' '+drag.rub[1].toFixed(1)+'L'+drag.rub[2].toFixed(1)+' '+drag.rub[3].toFixed(1)+'"/>';
  if(!S.n.length)s+='<text class="tp-empty" x="'+(W/2)+'" y="'+(H/2)+'">'+(locked?'Nothing was drawn.':'Click anywhere to place the first node.')+'</text>';
  svg.innerHTML=s}
 /* the bar: three tools in one segmented control, Undo, Clear, and what the tool does; it never reflows while drawing.
    The row under the canvas shows the selection (name, Delete) or the reminder that layout never counts. */
 var HINT={node:'Click to place a node; drag from node to node for an edge',edge:'Click one node, then the next (the same node twice for a loop)',mark:'Click a node: initial, final, both, neither'};
 function tools(){if(locked){bar.hidden=true;help.hidden=true;return}
  if(!bar.firstChild){bar.innerHTML='<div class="tp-seg" role="group" aria-label="Tool">'+[['node','Node'],['edge','Edge'],['mark','Initial and final']].map(function(t){return '<button type="button" class="tp-sg" data-m="'+t[0]+'" aria-pressed="false">'+t[1]+'</button>'}).join('')+'</div>'+
    '<button type="button" class="tp-pb" data-a="undo">Undo</button><button type="button" class="tp-pb" data-a="clear">Clear</button><span class="tp-pad-hint"></span>';
   bar.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){mode=b.dataset.m;pend=null;sel=null;draw();tools()}});
   bar.querySelectorAll('[data-a]').forEach(function(b){b.onclick=function(){var a=b.dataset.a;
    if(a==='undo'&&hist.length){S=JSON.parse(hist.pop());sel=null;pend=null;changed()}
    else if(a==='clear'){snap();S={n:[],e:[],ini:[],fin:[],k:S.k};sel=null;pend=null;changed()}}})}
  bar.querySelectorAll('[data-m]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.m===mode))});
  bar.querySelector('[data-a="undo"]').disabled=!hist.length;bar.querySelector('[data-a="clear"]').disabled=!S.n.length;
  bar.querySelector('.tp-pad-hint').textContent=o.help&&mode==='node'?o.help:HINT[mode];
  var n=sel&&sel.t==='n'?byId(sel.id):null,e=sel&&sel.t==='e'?S.e[sel.k]:null;
  if(n){help.innerHTML='<span class="tp-sel-w">Node</span><label class="tp-pl">Name <input class="tp-lbl" maxlength="12" autocomplete="off" spellcheck="false"></label><button type="button" class="tp-pb" data-x="del">Delete</button>';
   var li=help.querySelector('.tp-lbl');li.value=n.l;li.onfocus=function(){snap()};
   li.oninput=function(){var v=li.value.trim();if(v){n.l=v;marks=null;key.hidden=true;draw();if(o.onchange)o.onchange(tpPadState(S))}};
   li.onkeydown=function(ev){if(ev.key==='Enter'){ev.preventDefault();svg.focus()}}}
  else if(e)help.innerHTML='<span class="tp-sel-w">Edge '+esc(byId(e[0]).l)+' \u2192 '+esc(byId(e[1]).l)+'</span><button type="button" class="tp-pb" data-x="del">Delete</button>';
  else help.innerHTML='<span class="tp-sel-n">'+(pend?'From '+esc(byId(pend).l)+': click the node the edge goes to.':'Only structure is checked. Where you put the nodes never counts.')+'</span>';
  var db=help.querySelector('[data-x="del"]');if(db)db.onclick=del}
 function cycle(n){snap();var a=S.ini.indexOf(n.id)>=0,b=S.fin.indexOf(n.id)>=0,k=(a?1:0)+(b?2:0),nk=(k+1)%4;
  S.ini=S.ini.filter(function(x){return x!==n.id});S.fin=S.fin.filter(function(x){return x!==n.id});if(nk&1)S.ini.push(n.id);if(nk&2)S.fin.push(n.id);changed()}
 if(!locked){
  svg.addEventListener('pointerdown',function(e){if(e.button>0)return;var p=pt(e),n=nodeAt(p),eg=!n&&e.target.closest&&e.target.closest('.tp-edge');
   drag={x0:p.x,y0:p.y,from:n,edge:eg?+eg.dataset.k:null,moved:false,left:false,hot:null,rub:null};try{svg.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault();svg.focus({preventScroll:true})});
  svg.addEventListener('pointermove',function(e){if(!drag)return;var p=pt(e),dx=p.x-drag.x0,dy=p.y-drag.y0;if(dx*dx+dy*dy>49)drag.moved=true;if(!drag.from||!drag.moved)return;
   var a=px(drag.from);if((p.x-a.x)*(p.x-a.x)+(p.y-a.y)*(p.y-a.y)>R*R*1.6)drag.left=true;var h=nodeAt(p);drag.hot=h?h.id:null;drag.rub=[a.x,a.y,p.x,p.y];draw()});
  function up(e){if(!drag)return;var d=drag,p=pt(e);drag=null;
   if(d.from){if(!d.moved){var f=d.from;
     if(mode==='edge'){if(pend){var a0=byId(pend);pend=null;addEdge(a0,f);sel=null;changed()}else{pend=f.id;sel=null;draw();tools()}return}
     if(mode==='mark'){cycle(f);return}
     select(sel&&sel.t==='n'&&sel.id===f.id?null:{t:'n',id:f.id});return}
    var t=nodeAt(p);if(t&&(t!==d.from||d.left)){addEdge(d.from,t);sel=null;pend=null;changed();return}
    if(!t&&mode!=='mark'){var nn=addNode(p);S.e.push([d.from.id,nn.id]);sel=null;pend=null;changed();return}draw();return}
   if(d.edge!=null&&!d.moved){pend=null;select(sel&&sel.t==='e'&&sel.k===d.edge?null:{t:'e',k:d.edge});return}
   if(!d.moved){if(mode==='node'){addNode(p);sel=null;changed()}else{pend=null;sel=null;draw();tools()}}else draw()}
  svg.addEventListener('pointerup',up);
  svg.addEventListener('pointercancel',function(){drag=null;draw()});
  /* keys reach the pad through one window-level capture listener: Practice's own key handler (design/qbank.js) listens on the
     document in the capture phase and stops every key, so a listener on the svg would never hear Delete */
  svg._tpKey=function(e){if(locked)return false;if((e.key==='Delete'||e.key==='Backspace')&&sel){del();return true}if(e.key==='Escape'&&sel){select(null);return true}
   if((e.key==='i'||e.key==='f')&&sel&&sel.t==='n'&&!e.ctrlKey&&!e.metaKey){toggle(e.key==='i'?'ini':'fin');return true}
   if((e.key==='z'||e.key==='Z')&&(e.ctrlKey||e.metaKey)&&hist.length){S=JSON.parse(hist.pop());sel=null;changed();return true}return false};
  if(!TP.keyOn){TP.keyOn=1;window.addEventListener('keydown',function(e){var t=e.target;if(t&&t._tpKey&&t._tpKey(e)){e.stopPropagation();e.preventDefault()}},true)}
  var tin=host.querySelector('.tp-tin'),tgo=host.querySelector('.tp-tgo');
  tgo.onclick=function(){var r=tpEdgeText(tin.value);if(!r.edges.length)return;snap();var G0=tpGraph({edges:r.edges}),lay=tpLayout(G0),have={};S.n.forEach(function(n){have[tpNorm(n.l)]=n});
   G0.nodes.forEach(function(l){if(!have[tpNorm(l)]){var n={id:'n'+(S.k++),l:l,x:lay.P[l].x,y:lay.P[l].y};S.n.push(n);have[tpNorm(l)]=n}});
   r.edges.forEach(function(e){var a=have[tpNorm(e[0])],b=have[tpNorm(e[1])];if(!S.e.some(function(x){return x[0]===a.id&&x[1]===b.id}))S.e.push([a.id,b.id])});sel=null;changed()};
  tin.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();tgo.click()}}}
 if(typeof ResizeObserver!=='undefined'){var ro=new ResizeObserver(function(){if(!svg.isConnected){ro.disconnect();return}var b=svg.getBoundingClientRect();if(Math.abs(b.width-W)>2)draw()});ro.observe(svg)}
 draw();tools();
 var api={
  state:function(){return tpPadState(S)},graph:function(){return tpPadGraph(S)},
  live:function(){return !locked&&svg.isConnected},
  lock:function(){locked=true;svg.classList.add('tp-locked');sel=null;var d=host.querySelector('.tp-type');if(d)d.remove();draw();tools()},
  addNamed:function(l){var ex=S.n.filter(function(n){return tpNorm(n.l)===tpNorm(l)})[0];if(ex){select({t:'n',id:ex.id});return}var n=addNode(freeSpot(),String(l));sel={t:'n',id:n.id};changed()},
  /* r from tpCompare(key, this graph): marks on the student's own sketch */
  mark:function(r){var L={};S.n.forEach(function(n){L[n.l]=n.id});var inv={};Object.keys(r.map).forEach(function(a){inv[r.map[a]]=a});
   var extraE=[];r.extraEdges.forEach(function(e){S.e.forEach(function(x,k){if(byId(x[0]).l===e[0]&&byId(x[1]).l===e[1])extraE.push(k)})});
   var missE=r.missEdges.filter(function(e){return inv[e[0]]&&inv[e[1]]}).map(function(e){return [L[inv[e[0]]],L[inv[e[1]]]]}),badN={};
   r.extraNodes.forEach(function(a){badN[L[a]]='extra'});
   r.ini.extra.forEach(function(a){badN[L[a]]='not initial'});r.fin.extra.forEach(function(a){badN[L[a]]=badN[L[a]]?'not initial or final':'not final'});
   r.ini.miss.forEach(function(k){if(inv[k])badN[L[inv[k]]]='initial?'});r.fin.miss.forEach(function(k){if(inv[k])badN[L[inv[k]]]=badN[L[inv[k]]]==='initial?'?'initial and final?':'final?'});
   marks={extraE:extraE,missE:missE,badN:badN};draw()}};
 return api}
