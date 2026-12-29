/* test-graph engine: graph coverage as the book does it (Ammann and Offutt, 2nd ed., ch 7). Pure JS, no DOM, deterministic.
   Defines TGE (the engine object). main.js puts it into API; _verify/engine.test.js loads this file alone in node.
   Rules followed (CONVENTIONS.md, book 7.2.1 to 7.4, deck 4 to 7):
   - simple paths are listed by length (length 0 first), each path extended in table order with successors in edge order;
     mark '*' = a cycle (first node = last node); mark '!' = cannot be extended (every successor of the last node is
     already in the path and is not its first node, or there is none). A prime path = a marked path that also cannot be
     extended at its start.
   - touring: direct = contiguous subpath; sidetrip = every edge of q in p in the same order, leaving and coming back to
     the same node; detour = every node of q in p in the same order. Data flow sidetrips must be def-clear.
   - du-paths: simple, def-clear from a def to a use; a use at the def node itself counts only around a cycle (a use in
     the same node is local, book 7.3.2); a use on an edge (p-use) ends the path with that edge.
   - coupling (7.4): last-defs reach the call site (or the return) def-clear; first-uses are reached def-clear and
     use-clear from the callee entry (or after the call site). */
var TGE=(function(){
'use strict';

/* ---------------- helpers ---------------- */
function K(x){return String(x)}
function fail(m){throw new Error(m)}
function arr(x){return x==null?[]:Array.isArray(x)?x:[x]}
function fmt(p){return '['+arr(p).join(', ')+']'}
function fmtEdge(e){return '('+e[0]+', '+e[1]+')'}
function eKey(a,b){return K(a)+','+K(b)}
function samePath(a,b){if(a.length!==b.length)return false;for(var i=0;i<a.length;i++)if(K(a[i])!==K(b[i]))return false;return true}
function pkey(p){return p.map(K).join('\u0001')}
function inPath(p,n){var k=K(n);for(var i=0;i<p.length;i++)if(K(p[i])===k)return true;return false}
function isSub(q,p){/* q is a contiguous subpath of p */var n=q.length,m=p.length;if(n>m)return false;
  for(var i=0;i+n<=m;i++){var ok=true;for(var j=0;j<n;j++)if(K(p[i+j])!==K(q[j])){ok=false;break}if(ok)return true}return false}
function hasOwn(o,k){return Object.prototype.hasOwnProperty.call(o,k)}
function normEdgeKey(s){return String(s).replace(/[()\[\]\s]/g,'')}

/* ---------------- graph ---------------- */
function graph(o){
  if(!o||typeof o!=='object')fail('graph() needs an object like {nodes:[1,2], edges:[[1,2]], init:[1], final:[2]}.');
  if(o._tg)return o;
  var idOf={},keys=[];
  function add(n,listed){
    if(n==null||n===''||(typeof n!=='number'&&typeof n!=='string'))fail('A node id must be a number or a string, not '+JSON.stringify(n)+'.');
    var k=K(n);if(hasOwn(idOf,k)){if(listed)fail('Node '+k+' is listed twice in nodes.');return}idOf[k]=n;keys.push(k)}
  if(o.nodes)arr(o.nodes).forEach(function(n){add(n,true)});
  var edges=arr(o.edges).map(function(e,i){
    if(!Array.isArray(e)||e.length!==2)fail('Edge '+(i+1)+' must be a pair like [1, 2], not '+JSON.stringify(e)+'.');
    if(!o.nodes){add(e[0]);add(e[1])}
    e.forEach(function(n){if(!hasOwn(idOf,K(n)))fail('Edge '+fmtEdge(e)+' uses node '+n+', which is not in nodes.')});
    return [idOf[K(e[0])],idOf[K(e[1])]]});
  if(!o.nodes){arr(o.init).forEach(function(n){add(n)});arr(o.final).forEach(function(n){add(n)})}
  if(!keys.length)fail('The graph has no nodes.');
  var seen={};edges.forEach(function(e){var k=eKey(e[0],e[1]);if(seen[k])fail('Edge '+fmtEdge(e)+' is listed twice.');seen[k]=1});
  var succ={},pred={};keys.forEach(function(k){succ[k]=[];pred[k]=[]});
  edges.forEach(function(e){succ[K(e[0])].push(e[1]);pred[K(e[1])].push(e[0])});
  function nodeList(x,what){return arr(x).map(function(n){if(!hasOwn(idOf,K(n)))fail(what+' node '+n+' is not in nodes.');return idOf[K(n)]})}
  var init=o.init!=null?nodeList(o.init,'Initial'):keys.filter(function(k){return !pred[k].length}).map(function(k){return idOf[k]});
  var fin=o.final!=null?nodeList(o.final,'Final'):keys.filter(function(k){return !succ[k].length}).map(function(k){return idOf[k]});
  function nodeSets(x,what){var r={};if(!x)return r;Object.keys(x).forEach(function(k){if(!hasOwn(idOf,K(k)))fail(what+' names node '+k+', which is not in nodes.');r[K(k)]=arr(x[k]).map(String)});return r}
  function edgeSets(x,what){var r={};if(!x)return r;Object.keys(x).forEach(function(k){var nk=normEdgeKey(k);if(!seen[nk])fail(what+' names edge ('+nk.replace(',',', ')+'), which is not in edges.');r[nk]=arr(x[k]).map(String)});return r}
  var labels={};if(o.labels)Object.keys(o.labels).forEach(function(k){if(!hasOwn(idOf,K(k)))fail('labels names node '+k+', which is not in nodes.');labels[K(k)]=String(o.labels[k])});
  var edgeLabels={};if(o.edgeLabels)Object.keys(o.edgeLabels).forEach(function(k){var nk=normEdgeKey(k);if(!seen[nk])fail('edgeLabels names edge ('+nk+'), which is not in edges.');edgeLabels[nk]=String(o.edgeLabels[k])});
  return {_tg:true,nodes:keys.map(function(k){return idOf[k]}),edges:edges,init:init,final:fin,idOf:idOf,succ:succ,pred:pred,edgeSet:seen,
    defs:nodeSets(o.defs,'defs'),uses:nodeSets(o.uses,'uses'),edgeDefs:edgeSets(o.edgeDefs,'edgeDefs'),edgeUses:edgeSets(o.edgeUses,'edgeUses'),
    labels:labels,edgeLabels:edgeLabels,title:o.title||''};
}
function G_(G){return G&&G._tg?G:graph(G)}
function S(G,n){return G.succ[K(n)]||[]}
function P(G,n){return G.pred[K(n)]||[]}
function hasEdge(G,a,b){return !!G.edgeSet[eKey(a,b)]}
function has(list,v){return !!list&&list.indexOf(v)>=0}
function defAt(G,n,v){return has(G.defs[K(n)],v)}
function useAt(G,n,v){return has(G.uses[K(n)],v)}
function edgeDef(G,a,b,v){return has(G.edgeDefs[eKey(a,b)],v)}
function edgeUse(G,a,b,v){return has(G.edgeUses[eKey(a,b)],v)}
function isInit(G,n){return inPath(G.init,n)}
function isFinal(G,n){return inPath(G.final,n)}
function norm(G,p){return arr(p).map(function(x){return hasOwn(G.idOf,K(x))?G.idOf[K(x)]:x})}
function vars(G){G=G_(G);var out=[],s={};function a(l){arr(l).forEach(function(v){if(!s[v]){s[v]=1;out.push(v)}})}
  G.nodes.forEach(function(n){a(G.defs[K(n)]);a(G.uses[K(n)])});Object.keys(G.edgeDefs).forEach(function(k){a(G.edgeDefs[k])});Object.keys(G.edgeUses).forEach(function(k){a(G.edgeUses[k])});return out}
function reach(G,from){G=G_(G);var seen={},out=[],q=arr(from==null?G.init:from).slice();
  q.forEach(function(n){seen[K(n)]=1});while(q.length){var n=q.shift();out.push(n);S(G,n).forEach(function(s){if(!seen[K(s)]){seen[K(s)]=1;q.push(s)}})}
  return G.nodes.filter(function(n){return seen[K(n)]})}

/* ---------------- paths ---------------- */
function whyNotPath(G,p){G=G_(G);p=arr(p);if(!p.length)return 'The path is empty.';
  for(var i=0;i<p.length;i++)if(!hasOwn(G.idOf,K(p[i])))return 'There is no node '+p[i]+' in this graph.';
  for(i=0;i+1<p.length;i++)if(!hasEdge(G,p[i],p[i+1]))return 'There is no edge from '+p[i]+' to '+p[i+1]+'.';
  return null}
function isPath(G,p){return whyNotPath(G,p)===null}
function whyNotTestPath(G,p){G=G_(G);var w=whyNotPath(G,p);if(w)return w;p=norm(G,p);
  if(!isInit(G,p[0]))return 'A test path starts at an initial node; '+p[0]+' is not initial.';
  if(!isFinal(G,p[p.length-1]))return 'A test path ends at a final node; '+p[p.length-1]+' is not final.';return null}
function isTestPath(G,p){return whyNotTestPath(G,p)===null}
function repeatAt(p){/* first node that repeats inside the path (simple paths allow only first = last) */
  var seen={};for(var i=0;i<p.length;i++){var k=K(p[i]);if(seen[k]&&!(i===p.length-1&&k===K(p[0])&&!hasRepeatBefore(p)))return p[i];seen[k]=1}return null}
function hasRepeatBefore(p){var s={};for(var i=0;i<p.length-1;i++){if(s[K(p[i])])return true;s[K(p[i])]=1}return false}
function isSimple(p){return repeatAt(p)===null}
function isCycle(p){return p.length>1&&K(p[0])===K(p[p.length-1])}
function endExt(G,p){/* a successor that keeps the path simple, or undefined */if(isCycle(p))return undefined;var last=p[p.length-1],s=S(G,last);
  for(var i=0;i<s.length;i++)if(K(s[i])===K(p[0])||!inPath(p,s[i]))return s[i];return undefined}
function startExt(G,p){if(isCycle(p))return undefined;var pr=P(G,p[0]);
  for(var i=0;i<pr.length;i++)if(K(pr[i])===K(p[p.length-1])||!inPath(p,pr[i]))return pr[i];return undefined}

var MAXROWS=60000;
/* primeSteps(G): the book's table. {levels:[{len, rows:[{n, path, mark, prime, why, by}]}], count, primes:[paths]} */
function primeSteps(G){G=G_(G);var levels=[],cur=G.nodes.map(function(n){return [n]}),len=0,n=0,all=[];
  while(cur.length){var lv={len:len,rows:[]};
    cur.forEach(function(p){var mark=isCycle(p)?'*':(endExt(G,p)===undefined?'!':'');var r={n:++n,path:p,mark:mark};lv.rows.push(r);all.push(r)});
    if(all.length>MAXROWS)fail('This graph has more than '+MAXROWS+' simple paths; the table is too big to list.');
    levels.push(lv);var next=[];
    lv.rows.forEach(function(r){if(r.mark)return;var p=r.path;S(G,p[p.length-1]).forEach(function(s){if(K(s)===K(p[0])||!inPath(p,s))next.push(p.concat([s]))})});
    cur=next;len++}
  var primes=[];all.forEach(function(r){var se=r.mark?startExt(G,r.path):undefined;r.prime=!!r.mark&&se===undefined;
    r.why=r.prime?'':(r.mark?'start':'end');if(r.prime)primes.push(r.path)});
  all.forEach(function(r){if(r.prime){r.by=null;return}for(var i=0;i<primes.length;i++)if(primes[i].length>r.path.length&&isSub(r.path,primes[i])){r.by=primes[i];break}});
  return {levels:levels,count:all.length,primes:primes}}
function simplePaths(G){var t=primeSteps(G),out=[];t.levels.forEach(function(l){l.rows.forEach(function(r){out.push(r.path)})});return out}
function primePaths(G){return primeSteps(G).primes}

/* ---------------- data flow ---------------- */
/* du-paths of v from def node d: [{path, use (node id or [a,b]), at:'node'|'edge'}] in DFS order */
function duFrom(G,v,d){var out=[];
  function rec(p){var x=p[p.length-1],first=p.length===1;
    if(!first&&useAt(G,x,v))out.push({path:p.slice(),use:x,at:'node'});
    if(!first&&(defAt(G,x,v)||K(x)===K(d)))return;            /* a redefinition (or back at the def) ends the path */
    S(G,x).forEach(function(y){if(edgeDef(G,x,y,v))return;
      var cyc=K(y)===K(d),simple=cyc||!inPath(p,y);if(!simple)return;
      var q=p.concat([y]);
      if(edgeUse(G,x,y,v))out.push({path:q,use:[x,y],at:'edge'});
      rec(q)})}
  if(defAt(G,d,v))rec([d]);return out}
function pairLabel(d,u){return '('+d+', '+(Array.isArray(u)?'('+u[0]+','+u[1]+')':u)+')'}
/* duPairs(G, v): [{v, def, use, at, label, paths}] one per def location and use location (node or edge), as deck 6 lists them */
function duPairs(G,v){G=G_(G);if(v==null)fail('duPairs needs a variable name.');var out=[];
  G.nodes.forEach(function(d){var m={},order=[];duFrom(G,v,d).forEach(function(x){var k=Array.isArray(x.use)?'e'+eKey(x.use[0],x.use[1]):'n'+K(x.use);
      if(!m[k]){m[k]={v:v,def:d,use:x.use,at:x.at,label:pairLabel(d,x.use),paths:[]};order.push(k)}
      if(!m[k].paths.some(function(p){return samePath(p,x.path)}))m[k].paths.push(x.path)});
    order.forEach(function(k){out.push(m[k])})});
  return out}
/* duPaths(G, v): the distinct du-paths of v (arrays) */
function duPaths(G,v){G=G_(G);if(v==null)fail('duPaths needs a variable name.');var out=[],s={};
  G.nodes.forEach(function(d){duFrom(G,v,d).forEach(function(x){var k=pkey(x.path);if(!s[k]){s[k]=1;out.push(x.path)}})});return out}
function defClearSeg(G,p,i,j,v){/* positions i..j of p: nodes strictly inside and every edge on it free of defs of v */
  for(var m=i+1;m<j;m++)if(defAt(G,p[m],v))return false;
  for(m=i;m<j;m++)if(edgeDef(G,p[m],p[m+1],v))return false;return true}

/* ---------------- touring ---------------- */
function tourDirect(p,q){return isSub(q,p)}
function tourSidetrip(p,q,G,v){var k=q.length-1;if(k<=0)return inPath(p,q[0]);var df=!!G&&v!=null;
  function m(j,pos,s){/* p[pos] is q[j]; the tour started at s */
    if(j===k)return !df||defClearSeg(G,p,s,pos,v);
    for(var b=pos;b+1<p.length;b++){if(K(p[b])!==K(q[j])||K(p[b+1])!==K(q[j+1]))continue;
      if(j===0&&b>pos)continue;                 /* a loop before leaving the first node is the same as starting later */
      if(m(j+1,b+1,s))return true}
    return false}
  for(var s=0;s<p.length;s++)if(K(p[s])===K(q[0])&&m(0,s,s))return true;return false}
/* tours(testPath, req, {G, v}) -> 'direct' | 'sidetrip' | 'detour' | null (the strictest way the test path tours req).
   With G and v (data flow), a sidetrip must be def-clear for v and detours are not used. */
function tours(p,q,o){o=o||{};var G=o.G?G_(o.G):null;if(G){p=norm(G,p);q=norm(G,q)}p=arr(p);q=arr(q);if(!p.length||!q.length)return null;
  if(tourDirect(p,q))return 'direct';
  if(tourSidetrip(p,q,G,o.v))return 'sidetrip';
  if(o.v!=null)return null;
  var j=0;for(var i=0;i<p.length&&j<q.length;i++)if(K(p[i])===K(q[j]))j++;
  return j===q.length?'detour':null}
var LEVEL={direct:1,sidetrip:2,detour:3};

/* ---------------- test requirements ---------------- */
function crName(c){return String(c||'').toUpperCase().replace(/[^A-Z]/g,'')}
function tr(G,crit,o){G=G_(G);o=o||{};var c=crName(crit),R=reach(G),Rk={};R.forEach(function(n){Rk[K(n)]=1});
  function P_(p,label){return {label:label||fmt(p),path:p,paths:[p]}}
  if(c==='NC')return R.map(function(n){return P_([n],String(n))});
  if(c==='EC'){var out=[],touched={};G.edges.forEach(function(e){if(Rk[K(e[0])]){out.push(P_(e.slice(),fmtEdge(e)));touched[K(e[0])]=touched[K(e[1])]=1}});
    R.forEach(function(n){if(!touched[K(n)])out.push(P_([n],String(n)))});return out}
  if(c==='EPC'){var o2=[],inPair={},onEdge={};
    R.forEach(function(a){S(G,a).forEach(function(b){onEdge[K(a)]=onEdge[K(b)]=1;S(G,b).forEach(function(cc){o2.push(P_([a,b,cc]));inPair[eKey(a,b)]=inPair[eKey(b,cc)]=1})})});
    G.edges.forEach(function(e){if(Rk[K(e[0])]&&!inPair[eKey(e[0],e[1])])o2.push(P_(e.slice()))});
    R.forEach(function(n){if(!onEdge[K(n)])o2.push(P_([n]))});return o2}
  if(c==='PPC')return primePaths(G).map(function(p){return P_(p)});
  if(c==='SPC')return arr(o.paths).map(function(p){return P_(norm(G,p))});
  if(c==='CPC'){var cyc=primePaths(G).some(isCycle);if(cyc)fail('Complete path coverage is infinite here: the graph has a loop.');
    var tp=[];(function rec(p){var x=p[p.length-1];if(isFinal(G,x))tp.push(p.slice());S(G,x).forEach(function(y){rec(p.concat([y]))})});
    var res=[];G.init.forEach(function(i){(function rec(p){var x=p[p.length-1];if(isFinal(G,x))res.push(P_(p.slice()));S(G,x).forEach(function(y){rec(p.concat([y]))})})([i])});return res}
  if(c==='ADC'||c==='AUC'||c==='ADUPC'){var vs=o.v!=null?arr(o.v):vars(G),one=o.v!=null&&arr(o.v).length===1,out3=[];
    vs.forEach(function(v){var pre=one?'':v+': ';
      if(c==='ADC'){G.nodes.forEach(function(d){var ps=duFrom(G,v,d).map(function(x){return x.path}),u=[],s={};ps.forEach(function(p){if(!s[pkey(p)]){s[pkey(p)]=1;u.push(p)}});
        if(u.length)out3.push({label:pre+'du('+d+', '+v+')',v:v,def:d,paths:u})})}
      else if(c==='AUC')duPairs(G,v).forEach(function(pr){out3.push({label:pre+pr.label,v:v,def:pr.def,use:pr.use,paths:pr.paths})});
      else duPaths(G,v).forEach(function(p){out3.push({label:pre+fmt(p),v:v,def:p[0],path:p,paths:[p]})})});
    return out3}
  fail('Unknown criterion '+JSON.stringify(crit)+'. Use NC, EC, EPC, PPC, SPC, CPC, ADC, AUC or ADUPC.')}
function trList(G,crit,o){if(Array.isArray(crit))return crit.map(function(t){return t&&t.paths?t:{label:fmt(t),path:norm(G,t),paths:[norm(G,t)]}});return tr(G,crit,o)}
function tourTR(G,p,t,mode){var best=null;t.paths.forEach(function(q){var h=tours(p,q,{G:G,v:t.v});if(h&&(!best||LEVEL[h]<LEVEL[best]))best=h});
  return best&&LEVEL[best]<=LEVEL[mode]?best:(best&&mode==='all'?best:null)}

function parseTests(G,tests){return typeof tests==='string'?parsePaths(tests,G):arr(tests).map(function(t){return norm(G,arr(t))})}
/* satisfies(G, tests, crit, {tour:'direct'|'sidetrip'|'detour', v, paths}) */
function satisfies(G,tests,crit,o){G=G_(G);o=o||{};var mode=o.tour||'direct';if(!LEVEL[mode])fail('tour must be direct, sidetrip or detour.');
  var T=parseTests(G,tests),R=trList(G,crit,o),bad=[];
  T.forEach(function(p,i){var w=whyNotTestPath(G,p);if(w)bad.push({i:i,why:w})});
  var badI={};bad.forEach(function(b){badI[b.i]=1});
  var cover=R.map(function(t){return T.map(function(p,i){return badI[i]?null:tourTR(G,p,t,'all')})});
  var met=R.map(function(t,r){return cover[r].some(function(h){return h&&LEVEL[h]<=LEVEL[mode]})});
  var perTest=T.map(function(p,i){return R.filter(function(t,r){var h=cover[r][i];return h&&LEVEL[h]<=LEVEL[mode]}).map(function(t){return t.label})});
  return {ok:met.every(Boolean)&&R.length>0||(R.length===0),tr:R,met:met,missing:R.filter(function(t,r){return !met[r]}).map(function(t){return t.label}),perTest:perTest,cover:cover,bad:bad,tests:T}}
function minimal(G,tests,crit,o){G=G_(G);var T=parseTests(G,tests),s=satisfies(G,T,crit,o);
  if(!s.ok)return {minimal:false,ok:false,removable:[],missing:s.missing};
  var rem=[];T.forEach(function(p,i){var rest=T.filter(function(x,j){return j!==i});if(satisfies(G,rest,s.tr,o).ok)rem.push(i)});
  return {minimal:rem.length===0,ok:true,removable:rem,missing:[]}}
/* minimumSize(G, crit, {tour, maxLen, v}): the fewest test paths that satisfy crit, searching every test path up to maxLen edges */
function minimumSize(G,crit,o){G=G_(G);o=o||{};var mode=o.tour||'direct',R=trList(G,crit,o),maxLen=o.maxLen||Math.max(6,2*G.nodes.length+2),cands=[],LIM=o.maxPaths||40000;
  G.init.forEach(function(i){(function rec(p){if(cands.length>LIM)return;var x=p[p.length-1];if(isFinal(G,x))cands.push(p.slice());if(p.length-1>=maxLen)return;S(G,x).forEach(function(y){rec(p.concat([y]))})})([i])});
  var cov=cands.map(function(p){var s=[];R.forEach(function(t,r){if(tourTR(G,p,t,mode))s.push(r)});return s});
  var can={};R.forEach(function(t,r){can[r]=[]});cov.forEach(function(s,ci){s.forEach(function(r){can[r].push(ci)})});
  var unreachable=R.filter(function(t,r){return !can[r].length}).map(function(t){return t.label});
  var need=R.map(function(t,r){return r}).filter(function(r){return can[r].length});
  /* drop dominated candidates */
  var keep=[];cov.forEach(function(s,ci){var dom=false;for(var j=0;j<cov.length&&!dom;j++){if(j===ci)continue;var t=cov[j];if(t.length<s.length)continue;
      if(t.length===s.length&&j>ci)continue;var tt={};t.forEach(function(r){tt[r]=1});if(s.every(function(r){return tt[r]}))dom=true}if(!dom&&s.length)keep.push(ci)});
  var best=null;function search(chosen,covered,left){if(best&&chosen.length>=best.length)return;if(!left.length){best=chosen.slice();return}
    var pick=null,pc=1e9;left.forEach(function(r){var c=can[r].filter(function(ci){return keep.indexOf(ci)>=0}).length;if(c<pc){pc=c;pick=r}});
    can[pick].filter(function(ci){return keep.indexOf(ci)>=0}).forEach(function(ci){var s={};cov[ci].forEach(function(r){s[r]=1});
      search(chosen.concat([ci]),covered,left.filter(function(r){return !s[r]}))})}
  search([],{},need);
  return {size:best?best.length:0,tests:best?best.map(function(ci){return cands[ci]}):[],untourable:unreachable,maxLen:maxLen}}

/* ---------------- coupling (7.4) ---------------- */
function uName(n){return /\(/.test(n)?n:n+'()'}
function useHere(G,n,v){if(useAt(G,n,v))return true;return S(G,n).some(function(y){return edgeUse(G,n,y,v)})}
function lastDefsTo(G,v,targets){var out=[],seen={},q=[];arr(targets).forEach(function(t){q.push(t)});var tk={};arr(targets).forEach(function(t){tk[K(t)]=1});
  while(q.length){var x=q.shift();P(G,x).forEach(function(p){if(edgeDef(G,p,x,v))return;if(seen[K(p)])return;seen[K(p)]=1;
      if(defAt(G,p,v)){out.push(p);return}q.push(p)})}
  return G.nodes.filter(function(n){return out.some(function(o){return K(o)===K(n)})})}
function firstUsesFrom(G,v,start,inclusive){if(inclusive&&useHere(G,start,v))return [start];var out=[],seen={},q=[start];seen[K(start)]=1;
  if(inclusive&&defAt(G,start,v)&&!G.init.some(function(i){return K(i)===K(start)}))return [];
  while(q.length){var x=q.shift();S(G,x).forEach(function(y){if(edgeDef(G,x,y,v))return;if(seen[K(y)])return;seen[K(y)]=1;
      if(useHere(G,y,v)){out.push(y);return}if(defAt(G,y,v))return;q.push(y)})}
  return G.nodes.filter(function(n){return out.some(function(o){return K(o)===K(n)})})}
/* coupling({units:{name: graph}, calls:[{caller, node, callee, actuals, formals, returns:{from, to} | [..], returnNodes?}], globals:[names]}) */
function coupling(o){if(!o||!o.units)fail('coupling() needs {units:{name: graph}, calls:[...]}.');var U={};
  Object.keys(o.units).forEach(function(n){U[n]=G_(o.units[n])});
  var lastDefs=[],firstUses=[],pairs=[],seen={};
  function LD(unit,v,node,call,kind){var k=[unit,v,node,call].join('|');if(!seen['L'+k]){seen['L'+k]=1;lastDefs.push({unit:unit,v:v,node:node,call:call,kind:kind})}}
  function FU(unit,v,node,call,kind){var k=[unit,v,node,call].join('|');if(!seen['F'+k]){seen['F'+k]=1;firstUses.push({unit:unit,v:v,node:node,call:call,kind:kind})}}
  function pair(a,b,call,kind){var label='('+uName(a.unit)+', '+a.v+', '+a.node+') \u2192 ('+uName(b.unit)+', '+b.v+', '+b.node+')';if(seen['P'+label])return;seen['P'+label]=1;
    pairs.push({from:a,to:b,call:call,kind:kind,label:label})}
  function link(fromU,fromV,defs,toU,toV,uses,ci,kind){defs.forEach(function(d){LD(fromU,fromV,d,ci,kind)});uses.forEach(function(u){FU(toU,toV,u,ci,kind)});
    defs.forEach(function(d){uses.forEach(function(u){pair({unit:fromU,v:fromV,node:d},{unit:toU,v:toV,node:u},ci,kind)})})}
  arr(o.calls).forEach(function(c,ci){var A=U[c.caller],B=U[c.callee];if(!A)fail('Call '+(ci+1)+': no unit named '+c.caller+'.');if(!B)fail('Call '+(ci+1)+': no unit named '+c.callee+'.');
    if(!hasOwn(A.idOf,K(c.node)))fail('Call '+(ci+1)+': '+c.caller+' has no node '+c.node+'.');var site=A.idOf[K(c.node)],entry=B.init[0];
    var act=arr(c.actuals),frm=arr(c.formals);if(act.length!==frm.length)fail('Call '+(ci+1)+': '+act.length+' actual parameters but '+frm.length+' formal ones.');
    act.forEach(function(x,i){if(x==null||frm[i]==null)return;link(c.caller,x,lastDefsTo(A,x,[site]),c.callee,frm[i],firstUsesFrom(B,frm[i],entry,true),ci,'param')});
    var exits=c.returnNodes?norm(B,c.returnNodes):B.final;
    arr(c.returns).forEach(function(r){if(!r)return;var defs=[];exits.forEach(function(x){(defAt(B,x,r.from)?[x]:lastDefsTo(B,r.from,[x])).forEach(function(d){if(!inPath(defs,d))defs.push(d)})});
      defs=B.nodes.filter(function(n){return inPath(defs,n)});link(c.callee,r.from,defs,c.caller,r.to,firstUsesFrom(A,r.to,site,false),ci,'return')});
    arr(o.globals).forEach(function(g){link(c.caller,g,lastDefsTo(A,g,[site]),c.callee,g,firstUsesFrom(B,g,entry,true),ci,'global');
      var defs=[];exits.forEach(function(x){(defAt(B,x,g)?[x]:lastDefsTo(B,g,[x])).forEach(function(d){if(!inPath(defs,d))defs.push(d)})});
      defs=B.nodes.filter(function(n){return inPath(defs,n)});link(c.callee,g,defs,c.caller,g,firstUsesFrom(A,g,site,false),ci,'global')})});
  return {lastDefs:lastDefs,firstUses:firstUses,pairs:pairs}}

/* ---------------- parsing typed paths ---------------- */
/* parsePaths(text, G?) accepts [1,2,3]  1 2 3  1-2-3  1,2,3  (1,2)  one per line or separated by ';'; "t1 = [1,2]" labels are dropped */
function tok(s,G){s=s.trim();if(G&&hasOwn(G.idOf,s))return G.idOf[s];return /^-?\d+$/.test(s)?Number(s):s}
function parsePaths(text,G){if(G)G=G_(G);if(Array.isArray(text))return text.map(function(p){return G?norm(G,arr(p)):arr(p)});
  var s=String(text||'').replace(/[\u2192\u27f6]|->|=>/g,' ').replace(/[\u2013\u2014]/g,'-'),out=[];
  function one(chunk){chunk=chunk.replace(/^\s*[A-Za-z]*\d*\s*[:=]\s*(?=[\[(\d])/,'');var t=chunk.split(/[\s,\-]+/).filter(Boolean);if(t.length)out.push(t.map(function(x){return tok(x,G)}))}
  s.split(/[\n;]+/).forEach(function(line){if(!line.trim())return;
    if(/[\[(]/.test(line)){var re=/[\[(]([^\])]*)[\])]/g,m;while((m=re.exec(line)))one(m[1])}else one(line)});
  return out}

/* ---------------- checking a typed list ---------------- */
function keyFor(G,crit,o){var c=crName(crit);
  if(c==='SIMPLE')return simplePaths(G);
  if(c==='DU'||c==='DUPATHS'||c==='ADUPC'){if(o.v==null)fail('Checking du-paths needs {v}.');return duPaths(G,o.v)}
  if(c==='TESTS'||c==='TESTPATHS')return null;
  return tr(G,c,o).map(function(t){return t.path})}
var NOUN={NC:'node',EC:'edge',EPC:'edge pair',PPC:'prime path',SIMPLE:'simple path',DU:'du-path',DUPATHS:'du-path',ADUPC:'du-path'};
/* checkPaths(G, list or text, crit, {v}) -> {ok, correct, missing, extra, invalid, messages:[{index, path, msg}], first, text} */
function checkPaths(G,list,crit,o){G=G_(G);o=o||{};var c=crName(crit),L=parsePaths(list,G),key=keyFor(G,c,o),noun=NOUN[c]||'path';
  if(c==='NC')L=[].concat.apply([],L).map(function(n){return [n]});
  var msgs=[],correct=[],extra=[],invalid=[],seen={},keyK={};(key||[]).forEach(function(p){keyK[pkey(p)]=p});
  function M(i,p,m){msgs.push({index:i,path:fmt(p),msg:m})}
  L.forEach(function(p,i){var w=whyNotPath(G,p);if(w){invalid.push(p);M(i,p,w);return}
    var k=pkey(p);if(seen[k]){M(i,p,fmt(p)+' is listed twice.');return}seen[k]=1;
    if(keyK[k]){correct.push(p);return}
    var bad=diagnose(G,p,c,o,L);invalid.push(p);extra.push(p);M(i,p,bad)});
  var missing=(key||[]).filter(function(p){return !seen[pkey(p)]});
  if(c==='NC')missing.forEach(function(p){M(-1,p,'Node '+p[0]+' is missing.')});
  else if(c==='EC')missing.forEach(function(p){M(-1,p,p.length===2?'An edge leaving '+p[0]+' is missing.':'Node '+p[0]+' is missing.')});
  else{var byStart={};missing.forEach(function(p){var s=K(p[0]);if(byStart[s])return;byStart[s]=1;
      var rot=isCycle(p)&&correct.some(function(q){return isCycle(q)&&q.length===p.length&&sameCycle(q,p)});
      M(-1,p,rot?fmt(p)+' is missing: a loop is listed once from every node on it.':'A'+(/^[aeiou]/.test(noun)?'n ':' ')+noun+' starting at '+p[0]+' is missing.')})}
  var first=msgs.length?msgs[0]:null;
  return {ok:!msgs.length,correct:correct,missing:missing,extra:extra,invalid:invalid,messages:msgs,first:first,text:first?(first.index>=0?first.path+': ':'')+first.msg:'All correct.'}}
function sameCycle(a,b){var x=a.slice(0,-1).map(K),y=b.slice(0,-1).map(K);if(x.length!==y.length)return false;var s=x.concat(x).join('\u0001');return s.indexOf(y.join('\u0001'))>=0}
function diagnose(G,p,c,o,L){
  if(c==='NC')return 'Node coverage lists single nodes; '+fmt(p)+' is a path.';
  if(c==='EC'){if(p.length!==2)return 'Edge coverage lists single edges; '+fmt(p)+' has length '+(p.length-1)+'.';return fmt(p)+' is not reachable from an initial node.'}
  if(c==='EPC'){if(p.length!==3)return 'Edge-pair coverage lists paths of length 2; '+fmt(p)+' has length '+(p.length-1)+'.';return fmt(p)+' is not reachable from an initial node.'}
  if(c==='DU'||c==='DUPATHS'||c==='ADUPC'){var v=o.v,r=repeatAt(p);if(r!=null)return 'Node '+r+' repeats inside the path.';
    if(!defAt(G,p[0],v))return v+' is not defined at node '+p[0]+', so a du-path cannot start there.';
    var last=p[p.length-1],endUse=p.length>1&&(useAt(G,last,v)||edgeUse(G,p[p.length-2],last,v));
    for(var i=1;i<p.length-1;i++)if(defAt(G,p[i],v))return v+' is defined again at node '+p[i]+', so the path is not def-clear.';
    if(!endUse)return v+' is not used at node '+last+(p.length>1?' or on the edge ('+p[p.length-2]+', '+last+')':'')+'.';
    return fmt(p)+' is not a du-path for '+v+'.'}
  var r2=repeatAt(p);if(r2!=null)return 'Node '+r2+' repeats inside the path.';
  if(c==='SIMPLE')return fmt(p)+' is not in the list of simple paths.';
  /* PPC: simple but not prime */
  var cont=null;for(var j=0;j<L.length;j++){var q=L[j];if(q.length>p.length&&isSub(p,q)&&isPath(G,q)&&isSimple(q)){cont=q;break}}
  if(cont)return fmt(p)+' is a subpath of '+fmt(cont)+', so it is not prime.';
  var e=endExt(G,p);if(e!==undefined)return 'This path can still be extended at its end: '+fmt(p.concat([e]))+' is still a simple path.';
  var s=startExt(G,p);if(s!==undefined)return 'This path can still be extended at its start: '+fmt([s].concat(p))+' is still a simple path.';
  return fmt(p)+' is not a prime path.'}

/* ---------------- comparing a drawn graph with the key ---------------- */
function nlabel(G,n){var l=G.labels[K(n)];return l==null?null:String(l).trim().toLowerCase().replace(/\s+/g,' ')}
function mapCost(A,B,m){/* differences left after explaining split or merged nodes (a grouping mistake costs 1) */
  var inv={};Object.keys(m).forEach(function(k){if(m[k]!=null)inv[K(m[k])]=k});
  var miss=A.edges.filter(function(e){var a=m[K(e[0])],b=m[K(e[1])];return a==null||b==null||!hasEdge(B,a,b)}).length;
  var extra=B.edges.filter(function(e){var a=inv[K(e[0])],b=inv[K(e[1])];return a==null||b==null||!hasEdge(A,a,b)}).length;
  var c=miss+extra,un=0,grp=0;
  A.nodes.forEach(function(n){var x=m[K(n)];if(x==null){un++;var ps=P(A,n),ss=S(A,n);if(ps.length===1&&ss.length===1){var a=m[K(ps[0])],b=m[K(ss[0])];if(a!=null&&b!=null&&hasEdge(B,a,b))grp++}return}
    if(isInit(A,n)!==isInit(B,x))c++;if(isFinal(A,n)!==isFinal(B,x))c++});
  B.nodes.forEach(function(x){if(hasOwn(inv,K(x)))return;un++;var ps=P(B,x),ss=S(B,x);if(ps.length===1&&ss.length===1){var a=inv[K(ps[0])],b=inv[K(ss[0])];if(a!=null&&b!=null&&hasEdge(A,a,b))grp++}});
  return c+un-3*grp}
function bestMap(A,B){var an=A.nodes.slice(),bn=B.nodes.slice(),best=null,bestC=1e9,steps=0,LIM=200000,maxNull=Math.max(0,an.length-bn.length)+1,slack=3*(maxNull+Math.max(0,bn.length-an.length)+1);
  /* order key nodes by BFS from init so partial costs bite early */
  var order=reach(A);an.forEach(function(n){if(!inPath(order,n))order.push(n)});
  function partial(m,done){var c=0;A.edges.forEach(function(e){if(!(K(e[0]) in done&&K(e[1]) in done))return;var a=m[K(e[0])],b=m[K(e[1])];if(a==null||b==null||!hasEdge(B,a,b))c++});
    var inv={};Object.keys(m).forEach(function(k){if(m[k]!=null)inv[K(m[k])]=k});
    B.edges.forEach(function(e){var a=inv[K(e[0])],b=inv[K(e[1])];if(a!=null&&b!=null&&!hasEdge(A,a,b))c++});return c}
  function rec(i,m,used,done,nulls){if(++steps>LIM)return;if(i===order.length){var c=mapCost(A,B,m);if(c<bestC){bestC=c;best=Object.assign({},m)}return}
    var n=order[i],ln=nlabel(A,n),cands=bn.filter(function(x){return !used[K(x)]});
    if(ln!=null){var lab=cands.filter(function(x){return nlabel(B,x)===ln});if(lab.length)cands=lab}
    cands.sort(function(x,y){return sc(n,y)-sc(n,x)});
    (nulls<maxNull?cands.concat([null]):cands).forEach(function(x){m[K(n)]=x;done[K(n)]=1;if(x!=null)used[K(x)]=1;
      if(partial(m,done)-slack<bestC)rec(i+1,m,used,done,nulls+(x==null?1:0));if(x!=null)delete used[K(x)];delete done[K(n)];delete m[K(n)]})}
  function sc(n,x){var s=0;if(S(A,n).length===S(B,x).length)s+=2;if(P(A,n).length===P(B,x).length)s+=2;if(isInit(A,n)===isInit(B,x))s++;if(isFinal(A,n)===isFinal(B,x))s++;if(K(n)===K(x))s+=0.5;return s}
  rec(0,{},{},{},0);return best||{}}
/* compareGraphs(key, answer, {numbered}) -> {ok, map, missingEdges, extraEdges, missingNodes, extraNodes, init:{missing,extra}, final:{missing,extra}, messages} */
function compareGraphs(key,ans,o){var A=G_(key),B=G_(ans);o=o||{};var numbered=o.numbered!==false,m={};
  if(numbered)A.nodes.forEach(function(n){m[K(n)]=hasOwn(B.idOf,K(n))?B.idOf[K(n)]:null});else m=bestMap(A,B);
  var inv={};Object.keys(m).forEach(function(k){if(m[k]!=null)inv[K(m[k])]=A.idOf[k]});
  function nm(x){return x==null?'?':x}
  var missingNodes=A.nodes.filter(function(n){return m[K(n)]==null}),extraNodes=B.nodes.filter(function(x){return !hasOwn(inv,K(x))});
  var missingEdges=A.edges.filter(function(e){var a=m[K(e[0])],b=m[K(e[1])];return a==null||b==null||!hasEdge(B,a,b)});
  var extraEdges=B.edges.filter(function(e){var a=inv[K(e[0])],b=inv[K(e[1])];return a==null||b==null||!hasEdge(A,a,b)});
  var init={missing:[],extra:[]},fin={missing:[],extra:[]};
  A.nodes.forEach(function(n){var x=m[K(n)];if(x==null)return;if(isInit(A,n)&&!isInit(B,x))init.missing.push(x);if(!isInit(A,n)&&isInit(B,x))init.extra.push(x);
    if(isFinal(A,n)&&!isFinal(B,x))fin.missing.push(x);if(!isFinal(A,n)&&isFinal(B,x))fin.extra.push(x)});
  var msgs=[];function your(x){return numbered?String(x):'your node '+x}
  /* grouping: a key node left out between two nodes the answer joins directly, or an answer node splitting a key edge */
  var grouped={};
  missingNodes.forEach(function(n){var ps=P(A,n),ss=S(A,n);if(ps.length===1&&ss.length===1){var a=m[K(ps[0])],b=m[K(ss[0])];
      if(a!=null&&b!=null&&hasEdge(B,a,b)){msgs.push('Node '+n+' is missing: in the key, '+ps[0]+' goes to '+n+' and then to '+ss[0]+'. Its statements may be merged into '+ps[0]+' or '+ss[0]+'.');grouped['m'+K(n)]=1;grouped[eKey(a,b)]=1}}});
  extraNodes.forEach(function(x){var ps=P(B,x),ss=S(B,x);if(ps.length===1&&ss.length===1){var a=inv[K(ps[0])],b=inv[K(ss[0])];
      if(a!=null&&b!=null&&hasEdge(A,a,b)){msgs.push(cap(your(x))+' is extra: in the key, '+a+' goes straight to '+b+', so those statements form one node.');grouped['x'+K(x)]=1;grouped['k'+eKey(a,b)]=1}}});
  missingNodes.forEach(function(n){if(!grouped['m'+K(n)])msgs.push('Node '+n+' is missing.')});
  extraNodes.forEach(function(x){if(!grouped['x'+K(x)])msgs.push(cap(your(x))+' is not in the key.')});
  missingEdges.forEach(function(e){var a=m[K(e[0])],b=m[K(e[1])];if(grouped['k'+eKey(e[0],e[1])])return;if(a==null||b==null)return;
    msgs.push('An edge is missing: '+(numbered?'from '+a+' to '+b:'your '+a+' should go to your '+b+' (key edge '+fmtEdge(e)+')')+'.')});
  extraEdges.forEach(function(e){var a=inv[K(e[0])],b=inv[K(e[1])];if(grouped[eKey(e[0],e[1])])return;if(a==null||b==null)return;
    msgs.push('The edge from '+your(e[0])+' to '+e[1]+' is not in the key.')});
  init.missing.forEach(function(x){msgs.push(cap(your(x))+' should be an initial node.')});init.extra.forEach(function(x){msgs.push(cap(your(x))+' is not an initial node.')});
  fin.missing.forEach(function(x){msgs.push(cap(your(x))+' should be a final node.')});fin.extra.forEach(function(x){msgs.push(cap(your(x))+' is not a final node.')});
  return {ok:!msgs.length,map:m,missingNodes:missingNodes,extraNodes:extraNodes,missingEdges:missingEdges,extraEdges:extraEdges,init:init,final:fin,messages:msgs}}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}

return {graph:graph,isPath:isPath,isTestPath:isTestPath,whyNotPath:whyNotPath,whyNotTestPath:whyNotTestPath,isSimple:isSimple,
  simplePaths:simplePaths,primePaths:primePaths,primeSteps:primeSteps,tr:tr,tours:tours,satisfies:satisfies,minimal:minimal,minimumSize:minimumSize,
  duPairs:duPairs,duPaths:duPaths,coupling:coupling,checkPaths:checkPaths,parsePaths:parsePaths,compareGraphs:compareGraphs,
  fmt:fmt,vars:vars,reach:reach,_:{K:K,isSub:isSub,isCycle:isCycle,norm:norm,defAt:defAt,useAt:useAt,edgeUse:edgeUse,S:S,P:P,hasEdge:hasEdge,isInit:isInit,isFinal:isFinal,duFrom:duFrom,eKey:eKey}};
})();
