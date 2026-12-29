/* net-route engine: pure, no DOM, runs in node. Defines NRE. Costs are integers, Infinity means unreachable (shown ∞).
   Every operation returns its steps, so one run feeds the figure, the paper solution and the answer key. */
var NRE=(function(){
var INF=Infinity;
function fail(m){throw new Error(m)}
function f(c){return c===INF||c==null?'∞':String(c)}
function has(o,k){return Object.prototype.hasOwnProperty.call(o,k)}
/* graph('A-B 2, B-C 5') or {edges:'...', nodes:[...], pos:{A:[x,y]}}; an edge with no number costs 1 */
function graph(o){if(o&&o._nr)return o;if(typeof o==='string')o={edges:o};if(!o||!o.edges)fail('Give the links, for example "A-B 2, B-C 5".');
  var E=(typeof o.edges==='string'?o.edges.split(',').map(function(s){var m=/^\s*(\w+)\s*-\s*(\w+)\s*[: ]?\s*(\d+|inf|∞)?\s*$/.exec(s);if(!m)fail('Cannot read the link "'+s.trim()+'".');return [m[1],m[2],m[3]==null?1:/\d/.test(m[3])?+m[3]:INF]}):o.edges.map(function(e){return [String(e[0]),String(e[1]),e[2]==null?1:e[2]]}));
  var N=(o.nodes||[]).map(String),C={};
  E.forEach(function(e){if(e[0]===e[1])fail('A link joins two different nodes.');[e[0],e[1]].forEach(function(n){if(N.indexOf(n)<0)N.push(n)})});
  if(!o.nodes)N.sort();N.forEach(function(n){C[n]={}});
  E.forEach(function(e){if(e[2]<0)fail('Costs cannot be negative.');C[e[0]][e[1]]=e[2];C[e[1]][e[0]]=e[2]});
  return {_nr:1,nodes:N,edges:E,c:C,pos:o.pos||null}}
function cost(G,a,b){return a===b?0:has(G.c[a],b)?G.c[a][b]:INF}
function nbr(G,a){return G.nodes.filter(function(n){return n!==a&&cost(G,a,n)<INF})}
/* a copy with one link changed: change(G,'A-C',Infinity) is a failure */
function change(G,link,c){var p=link.split('-');if(!has(G.c,p[0])||!has(G.c[p[0]],p[1]))fail('There is no link '+link+'.');
  return graph({nodes:G.nodes,pos:G.pos,edges:G.edges.map(function(e){return (e[0]===p[0]&&e[1]===p[1])||(e[0]===p[1]&&e[1]===p[0])?[e[0],e[1],c==null?INF:c]:e})})}
function root(G,s){if(G.nodes.indexOf(s)<0)fail('There is no node '+s+'.')}

/* Dijkstra. rows[0] = initialization, then one row per node added. Ties: alphabetical, or follow opt.order. */
function dijkstra(G,s,opt){G=graph(G);root(G,s);opt=opt||{};var D={},P={},T=[s],rows=[],ties=[],ord=opt.order?opt.order.slice():null;
  G.nodes.forEach(function(n){D[n]=cost(G,s,n);P[n]=D[n]<INF&&n!==s?s:null});
  function snap(added,calc,changed){return {step:rows.length,added:added,tree:T.slice(),D:Object.assign({},D),P:Object.assign({},P),calc:calc,changed:changed}}
  rows.push(snap(s,[],G.nodes.filter(function(n){return n!==s&&D[n]<INF})));
  while(T.length<G.nodes.length){var rest=G.nodes.filter(function(n){return T.indexOf(n)<0}),m=Math.min.apply(null,rest.map(function(n){return D[n]}));if(m===INF)break;
    var c=rest.filter(function(n){return D[n]===m}).sort(),w=c[0];if(c.length>1)ties.push({step:rows.length,nodes:c});
    if(ord){w=ord[T.length-1];if(c.indexOf(w)<0)return {ok:false,at:T.length,got:w,allowed:c,rows:rows}}
    T.push(w);var calc=[],ch=[];
    nbr(G,w).forEach(function(x){if(T.indexOf(x)>=0)return;var v=D[w]+cost(G,w,x),old=D[x],win=v<old;calc.push({x:x,old:old,via:D[w],link:cost(G,w,x),sum:v,win:win});if(win){D[x]=v;P[x]=w;ch.push(x)}});
    rows.push(snap(w,calc,ch))}
  return {ok:true,from:s,rows:rows,order:T.slice(),D:D,P:P,ties:ties}}
function pathTo(r,y){if(r.D[y]===INF)return [];var p=[y];while(p[0]!==r.from)p.unshift(r.P[p[0]]);return p}
function tree(G,s){G=graph(G);var r=dijkstra(G,s);return {root:s,D:r.D,P:r.P,edges:G.nodes.filter(function(n){return r.P[n]}).map(function(n){return [r.P[n],n]}),paths:G.nodes.reduce(function(o,n){o[n]=pathTo(r,n);return o},{})}}
/* every least-cost path from s to y (more than one when routes tie) */
function allPaths(G,s,y){G=graph(G);var D=dijkstra(G,s).D,out=[];(function go(n,t){if(n===s){out.push([s].concat(t));return}nbr(G,n).forEach(function(v){if(D[v]+cost(G,v,n)===D[n])go(v,[n].concat(t))})})(y,[]);return D[y]===INF?[]:out}
function table(G,s){var t=tree(G,s);return Object.keys(t.D).map(function(n){var p=t.paths[n];return {dest:n,cost:t.D[n],path:p,next:p.length>1?p[1]:'',direct:p.length===2}})}
function pathCost(G,p){G=graph(G);var s=0;for(var i=1;i<p.length;i++)s+=cost(G,p[i-1],p[i]);return s}

/* Bellman-Ford at x for y from the neighbors' values: terms in neighbor order, the minimum, the winners */
function bellman(G,x,y,Dn){G=graph(G);if(x===y)return {terms:[],min:0,next:null,winners:[]};
  var t=nbr(G,x).map(function(v){var d=v===y?0:Dn[v]==null?INF:Dn[v];return {v:v,link:cost(G,x,v),d:d,sum:cost(G,x,v)+d}}),m=t.length?Math.min.apply(null,t.map(function(q){return q.sum})):INF,w=t.filter(function(q){return q.sum===m&&m<INF}).map(function(q){return q.v});
  return {terms:t,min:m,next:w[0]||null,winners:w}}
function dvInit(G){G=graph(G);var D={},N={};G.nodes.forEach(function(x){D[x]={};N[x]={};G.nodes.forEach(function(y){D[x][y]=cost(G,x,y);N[x][y]=x===y?null:D[x][y]<INF?y:null})});return {D:D,N:N}}
/* the value x tells v about y. mode: plain, split (entry left out, undefined) or poison (∞) when v is x's next hop to y */
function says(S,x,v,y,mode){if(mode&&mode!=='plain'&&S.N[x][y]===v&&y!==v)return mode==='split'?undefined:INF;return S.D[x][y]}
function advertise(S,x,v,mode){var o={};Object.keys(S.D[x]).forEach(function(y){var d=says(S,x,v,y,mode);if(d!==undefined)o[y]=d});return o}
/* synchronous rounds: in round k every router uses only the vectors of round k-1 (they are frozen).
   dvRounds(G,{from:state, max, inf, mode, dests}) returns rounds[0] = the start, then one per round, up to the first with no change.
   Each round: D, N, changed:[{x,y,old,now,next,terms,winners}]. inf: a value at or above it counts as ∞ (16 in RIP). */
function dvRounds(G,o){G=graph(G);o=o||{};var S=o.from||dvInit(G),R=[{k:0,D:S.D,N:S.N,changed:[]}],max=o.max||60,Y=o.dests||G.nodes,cap=o.inf||INF,keep=!!o.keepTie;
  for(var k=1;k<=max;k++){var D={},N={},ch=[];
    G.nodes.forEach(function(x){D[x]=Object.assign({},S.D[x]);N[x]=Object.assign({},S.N[x]);Y.forEach(function(y){if(x===y)return;
      var dn={};nbr(G,x).forEach(function(v){var q=says(S,v,x,y,o.mode);dn[v]=q===undefined?INF:q});var b=bellman(G,x,y,dn),m=b.min>=cap?INF:b.min,nx=m===INF?null:b.next;
      if(b.winners.indexOf(S.N[x][y])>=0&&m<INF)nx=S.N[x][y];
      if(m!==S.D[x][y])ch.push({x:x,y:y,old:S.D[x][y],now:m,next:nx,terms:b.terms,winners:b.winners});D[x][y]=m;N[x][y]=nx})});
    S={D:D,N:N};R.push({k:k,D:D,N:N,changed:ch});if(!ch.length)break}
  return {rounds:R,stable:R.length-2,done:!R[R.length-1].changed.length}}
/* stable state of a graph, next hops from the least-cost trees (ties alphabetical) */
function converged(G){G=graph(G);var D={},N={};G.nodes.forEach(function(x){var t=table(G,x);D[x]={};N[x]={};t.forEach(function(r){D[x][r.dest]=r.cost;N[x][r.dest]=r.next||null})});return {D:D,N:N}}
/* a link fails in a stable network; the two ends drop every route that used it at once only if opt.drop */
function failure(G,link,o){G=graph(G);var S=converged(G);return dvRounds(change(G,link,INF),Object.assign({from:S},o||{}))}

/* one message: router x holds {D,N} rows and receives vector V from neighbor w over a link of cost c.
   rule 'slide': D[y] = min(D[y], c + V[y]). rule 'rip': the same, and a route whose next hop is w always takes w's new value. */
function receive(o){var D=Object.assign({},o.D),N=Object.assign({},o.N||{}),rows=[];
  Object.keys(o.V).concat(Object.keys(D).filter(function(y){return !has(o.V,y)})).sort(nat).forEach(function(y){if(!has(o.V,y)){rows.push({y:y,old:D[y],sum:null,now:D[y],why:'absent'});return}
    var old=has(D,y)?D[y]:INF,s=o.c+o.V[y];if(o.inf&&s>=o.inf)s=INF;var same=o.rule==='rip'&&N[y]===o.w,why='keep',now=old;
    if(y===o.x){rows.push({y:y,old:old,sum:s,now:old,why:'self'});return}
    if(!has(D,y)&&s<INF){now=s;why='new'}else if(s<old){now=s;why='better'}else if(same&&s!==old){now=s;why='same-next'}
    if(why!=='keep'){D[y]=now;N[y]=now===INF&&o.rule!=='rip'?null:o.w}rows.push({y:y,old:has(o.D,y)?o.D[y]:null,sum:s,now:now,why:why})});
  return {D:D,N:N,rows:rows}}
function nat(a,b){var x=/^(\D*)(\d*)$/.exec(a),y=/^(\D*)(\d*)$/.exec(b);return x&&y&&x[1]===y[1]?(+x[2])-(+y[2]):a<b?-1:a>b?1:0}
/* several single messages in a given order, with the rip rule. script: ['B>A','A>B',...]; state {A:{X:[1,'X']},...} for one destination set */
function messages(o){var S={D:{},N:{}},G=graph(o.G),steps=[];Object.keys(o.state).forEach(function(x){S.D[x]={};S.N[x]={};Object.keys(o.state[x]).forEach(function(y){S.D[x][y]=o.state[x][y][0];S.N[x][y]=o.state[x][y][1]})});
  steps.push({D:JSON.parse(JSON.stringify(S.D),rev),N:JSON.parse(JSON.stringify(S.N))});
  o.script.forEach(function(m){var p=m.split('>'),w=p[0],x=p[1],V=advertise(S,w,x,o.mode),r=receive({x:x,D:S.D[x],N:S.N[x],w:w,c:cost(G,w,x),V:V,rule:'rip',inf:o.inf||16});S.D[x]=r.D;S.N[x]=r.N;
    steps.push({from:w,to:x,sent:V,D:copy(S.D),N:copy(S.N),rows:r.rows})});return steps}
function rev(k,v){return v===null&&k!==''?INF:v}
function copy(o){var r={};Object.keys(o).forEach(function(k){r[k]=Object.assign({},o[k])});return r}
/* the two-node loop of the slides: A reaches X at cost 1, B through A at 2; the link A to X fails and B speaks first */
function countToInfinity(o){o=o||{};var inf=o.inf||16,a=inf,b=o.b||2,S=[{who:null,A:o.a||1,B:b},{who:'fail',A:INF,B:b}],g=0;
  while(g++<200){var na=b>=inf?INF:b+1;if(na>=inf)na=INF;S.push({who:'A',A:na,B:b});a=na;var nb=a+1>=inf?INF:a+1;S.push({who:'B',A:a,B:nb});b=nb;if(a===INF&&b===INF)break}
  return S}

/* link state */
function lsdb(G){G=graph(G);return G.nodes.map(function(a){return G.nodes.map(function(b){return cost(G,a,b)})})}
function lsp(G,x){G=graph(G);return nbr(G,x).map(function(n){return [n,cost(G,x,n)]})}
/* flooding one LSP: wave[n] = the hop in which n first hears it; sends = every copy sent, with the ones dropped as old */
function flood(G,s){G=graph(G);var W={},S=[],front=[[s,null]];W[s]=0;var h=0;while(front.length){h++;var nx=[],got={};front.forEach(function(p){nbr(G,p[0]).forEach(function(v){if(v===p[1])return;var drop=has(W,v)&&W[v]<h||!!got[v];S.push({hop:h,from:p[0],to:v,drop:drop});if(!has(W,v)){W[v]=h;got[v]=1;nx.push([v,p[0]])}})});front=nx}return {wave:W,sends:S}}

/* path vector. Paths are lists of nodes; [] is empty. avoid: {A:['C']} = A never uses C as a middle node.
   best: fewer nodes wins, a tie keeps the old path. */
function pvInit(G){G=graph(G);var P={};G.nodes.forEach(function(x){P[x]={};G.nodes.forEach(function(y){P[x][y]=x===y?[x]:cost(G,x,y)<INF?[x,y]:[]})});return P}
function pvReceive(G,P,x,w,avoid){G=graph(G);var av=avoid&&avoid[x]||[],R=Object.assign({},P[x]),rows=[];
  G.nodes.forEach(function(y){var q=P[w][y],old=P[x][y],cand=q.length?[x].concat(q):[],why='keep';if(!q.length)why='empty';else if(q.indexOf(x)>=0)why='loop';else if(cand.slice(1,-1).some(function(n){return av.indexOf(n)>=0}))why='policy';else if(!old.length||cand.length<old.length){R[y]=cand;why=old.length?'shorter':'new'}rows.push({y:y,old:old,got:q,cand:cand,now:R[y],why:why})});
  var Q=Object.assign({},P);Q[x]=R;return {P:Q,rows:rows}}
function pvStable(G,avoid){G=graph(G);var P=pvInit(G),ch=true,n=0;while(ch&&n++<50){ch=false;G.nodes.forEach(function(x){nbr(G,x).forEach(function(w){var r=pvReceive(G,P,x,w,avoid);if(r.rows.some(function(q){return q.now!==q.old}))ch=true;P=r.P})})}return P}

/* RIP tables: {N1:[1,''], N4:[2,'R2']}: cost in hops and next router ('' = directly connected) */
function ripReceive(old,w,tab){var D={},N={},V={};Object.keys(old).forEach(function(k){D[k]=old[k][0];N[k]=old[k][1]});Object.keys(tab).forEach(function(k){V[k]=tab[k][0]});
  var r=receive({D:D,N:N,V:V,w:w,c:1,rule:'rip',inf:16}),t={};Object.keys(r.D).sort(nat).forEach(function(k){t[k]=[r.D[k],r.N[k]||'']});return {table:t,rows:r.rows}}
/* networks and the routers attached: {N1:['R1'], N3:['R1','R2']}, optional cost per network (OSPF). Cost = sum of the networks crossed. */
function netTables(nets,costs){var R={},names=Object.keys(nets).sort(nat);names.forEach(function(n){nets[n].forEach(function(r){R[r]=1})});var rs=Object.keys(R).sort(nat),out={};
  function cn(n){return costs?costs[n]:1}
  rs.forEach(function(s){var d={},nx={},Q=[],done={};names.forEach(function(n){d[n]=INF;if(nets[n].indexOf(s)>=0){d[n]=cn(n);nx[n]=''}});
    while(true){var m=null;names.forEach(function(n){if(!done[n]&&d[n]<INF&&(m===null||d[n]<d[m]))m=n});if(m===null)break;done[m]=1;nets[m].forEach(function(r){if(r===s)return;names.forEach(function(n){if(nets[n].indexOf(r)<0)return;var v=d[m]+cn(n);if(v<d[n]){d[n]=v;nx[n]=nx[m]||r}})})}
    out[s]={};names.forEach(function(n){out[s][n]=[d[n],nx[n]||'']})});return out}
function ibgp(n){return n*(n-1)/2}
/* BGP choice: the loop check first, then highest LOCAL-PREF, then shortest AS-PATH */
function bgpBest(me,routes){var log=[],L=routes.map(function(r,i){return Object.assign({i:i},r)}).filter(function(r){var l=r.path.indexOf(me)>=0;if(l)log.push({drop:r.i,why:'loop'});return !l});if(!L.length)return {best:null,log:log};
  var p=Math.max.apply(null,L.map(function(r){return r.pref==null?100:r.pref}));L=L.filter(function(r){var k=(r.pref==null?100:r.pref)===p;if(!k)log.push({drop:r.i,why:'pref'});return k});
  var s=Math.min.apply(null,L.map(function(r){return r.path.length}));L=L.filter(function(r){var k=r.path.length===s;if(!k)log.push({drop:r.i,why:'length'});return k});return {best:L[0].i,tie:L.length>1,log:log}}
return {INF:INF,fmt:f,graph:graph,cost:cost,nbr:nbr,change:change,dijkstra:dijkstra,pathTo:pathTo,tree:tree,allPaths:allPaths,table:table,pathCost:pathCost,bellman:bellman,dvInit:dvInit,advertise:advertise,dvRounds:dvRounds,converged:converged,failure:failure,
  receive:receive,messages:messages,countToInfinity:countToInfinity,lsdb:lsdb,lsp:lsp,flood:flood,pvInit:pvInit,pvReceive:pvReceive,pvStable:pvStable,ripReceive:ripReceive,netTables:netTables,ibgp:ibgp,bgpBest:bgpBest,nat:nat,
  /* the slides' graph, the homework's graph, the second exercise graph, the four-node network of the bank and the book */
  G7:{edges:'A-B 2, A-D 3, B-C 5, B-E 4, C-F 4, C-G 3, D-E 5, E-F 2, F-G 1',pos:{A:[0,0],B:[92,0],C:[184,0],D:[0,84],E:[92,84],F:[184,84],G:[262,42]}},
  GH:{nodes:['S','R','A','B','C'],edges:'S-A 3, S-R 4, R-A 2, R-B 3, A-B 5, A-C 2, B-C 4',pos:{S:[0,60],A:[92,0],R:[92,120],C:[200,0],B:[200,120]}},
  GX:{edges:'A-B 4, A-C 5, A-D 3, B-C 2, B-F 3, B-G 4, C-D 6, C-E 4, C-F 4, D-E 3, E-F 2, F-G 5',pos:{A:[0,0],B:[160,0],C:[96,40],D:[0,104],E:[84,134],F:[174,102],G:[262,42]}},
  G4:{edges:'A-B 3, A-D 6, B-C 2, B-D 5, C-D 4',pos:{A:[0,0],B:[110,0],C:[110,96],D:[0,96]}}}
})();
if(typeof module!=='undefined')module.exports=NRE;
