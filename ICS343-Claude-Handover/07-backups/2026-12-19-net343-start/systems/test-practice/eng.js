/* eng.js: the one door from test-practice to the two engines. A system reaches another at run time with K.use(id)
   (engine/registry.js); it is looked up when a part is drawn, so the order in course.json "systems" does not matter.
   Every helper here works on plain values: a graph G = {nodes:['1','2'], edges:[['1','2']], initial:[], final:[], pos, label}
   (node ids are strings), a path = ['1','2','3']. When test-graph / test-logic offer an op it is used; the small local
   versions below are the fallback (and what the checkers were first written against). */
function tpUse(id){try{return K.use(id)}catch(e){return null}}
function tpOp(id,name){var a=tpUse(id),f=a;if(!a)return null;String(name).split('.').forEach(function(k){f=f&&f[k]});return typeof f==='function'?f.bind(a):null}

/* ---------- graphs ---------- */
function tpUniq(a){var o=[];a.forEach(function(x){if(o.indexOf(x)<0)o.push(x)});return o}
function tpEq(p,q){return p.length===q.length&&p.every(function(x,k){return x===q[k]})}
function tpKey(p){return p.join('\u0001')}
function tpPathText(p){return '['+p.join(', ')+']'}
function tpEdgeShow(e,L){L=L||{};return (L[e[0]]||e[0])+' → '+(L[e[1]]||e[1])}
/* "1-2, 2-3, 3-2", "1->2", "(1,2)", "1 to 2", "[1, 2]": every pair of node ids joined by - -> → , or "to" */
function tpEdgeText(t){var out=[],rest=String(t||''),re=/[\[(]?\s*([A-Za-z0-9_]+)\s*(?:-+>?|→|–|,|\bto\b)\s*([A-Za-z0-9_]+)\s*[\])]?/g,m;
 while((m=re.exec(rest)))out.push([m[1],m[2]]);
 var left=rest.replace(re,' ').replace(/[\s,;{}]+/g,'');return {edges:out,junk:left}}
function tpGraph(spec){if(!spec)return null;if(spec._tp)return spec;var s=spec,nodes=(s.nodes||[]).map(String),edges=[],E=s.edges||[];
 if(typeof E==='string')E=tpEdgeText(E).edges;
 E.forEach(function(e){var a=String(e[0]),b=String(e[1]);if(nodes.indexOf(a)<0)nodes.push(a);if(nodes.indexOf(b)<0)nodes.push(b);if(!edges.some(function(x){return x[0]===a&&x[1]===b}))edges.push([a,b])});
 return {_tp:1,nodes:nodes,edges:edges,initial:(s.initial||[]).map(String),final:(s.final||[]).map(String),pos:s.pos||null,label:s.label||{},layout:s.layout||null}}
function tpAdj(G){var a={};G.nodes.forEach(function(n){a[n]=[]});G.edges.forEach(function(e){(a[e[0]]=a[e[0]]||[]).push(e[1])});return a}
function tpHasEdge(G,a,b){return G.edges.some(function(e){return e[0]===a&&e[1]===b})}
/* first mistake of one path in G: unknown node, missing edge, or (when asked) a repeated node */
function tpPathErr(G,p,simple){if(!p.length)return {why:'An empty path.',tag:'path-empty'};
 for(var k=0;k<p.length;k++)if(G.nodes.indexOf(p[k])<0)return {why:'There is no node '+p[k]+' in the graph.',tag:'path-unknown-node'};
 for(k=0;k+1<p.length;k++)if(!tpHasEdge(G,p[k],p[k+1]))return {why:'There is no edge from '+p[k]+' to '+p[k+1]+'.',tag:'path-missing-edge'};
 if(simple){for(k=1;k<p.length;k++){var j=p.indexOf(p[k]);if(j<k&&!(j===0&&k===p.length-1))return {why:'Node '+p[k]+' repeats, so the path is not simple.',tag:'path-not-simple'}}}
 return null}
function tpSub(q,p){if(q.length>p.length)return -1;for(var i=0;i+q.length<=p.length;i++){var ok=true;for(var j=0;j<q.length&&ok;j++)ok=p[i+j]===q[j];if(ok)return i}return -1}
function tpSimplePaths(G){var out=[],adj=tpAdj(G);
 function ext(p){out.push(p.slice());var last=p[p.length-1];if(p.length>1&&last===p[0])return;
  (adj[last]||[]).forEach(function(n){var k=p.indexOf(n);if(k<0||k===0)ext(p.concat([n]))})}
 G.nodes.forEach(function(n){ext([n])});return out}
function tpPrimes(G){var f=tpOp('test-graph','primePaths');if(f){try{var r=f(G);if(Array.isArray(r))return r.map(function(p){return p.map(String)})}catch(e){}}
 var S=tpSimplePaths(G);return S.filter(function(p){return !S.some(function(q){return q.length>p.length&&tpSub(p,q)>=0})})}
/* test requirements for a criterion: NC nodes, EC edges, EPC paths of length up to 2, PPC prime paths */
function tpTRs(G,crit){crit=String(crit||'').toUpperCase();
 if(crit==='NC')return G.nodes.map(function(n){return [n]});
 if(crit==='EC'){var o=G.edges.map(function(e){return e.slice()});G.nodes.forEach(function(n){if(!G.edges.some(function(e){return e[0]===n||e[1]===n}))o.push([n])});return o}
 if(crit==='EPC'){var two=[];G.edges.forEach(function(e){G.edges.forEach(function(f){if(f[0]===e[1])two.push([e[0],e[1],f[1]])})});
  var sh=tpTRs(G,'EC').filter(function(p){return !two.some(function(q){return tpSub(p,q)>=0})});return two.concat(sh)}
 if(crit==='PPC')return tpPrimes(G);
 throw new Error('test-practice: unknown criterion '+crit)}
/* does test path p tour requirement q: direct (subpath), sidetrip (q's edges in order), detour (q's nodes in order) */
function tpTours(p,q,mode){if(tpSub(q,p)>=0)return true;if(mode!=='sidetrip'&&mode!=='detour')return false;
 if(q.length<2)return p.indexOf(q[0])>=0;var k=0;
 if(mode==='detour'){for(var i=0;i<p.length&&k<q.length;i++)if(p[i]===q[k])k++;return k===q.length}
 var e=0;for(i=0;i+1<p.length&&e<q.length-1;i++)if(p[i]===q[e]&&p[i+1]===q[e+1])e++;return e===q.length-1}
/* tests: {name:path}; returns {ok, missing:[TR], by:{trKey:[names]}} */
function tpSatisfies(G,tests,crit,o){o=o||{};var f=tpOp('test-graph','satisfies');
 var names=Object.keys(tests),trs=tpTRs(G,crit),by={},missing=[];
 trs.forEach(function(q){var who=names.filter(function(n){return tpTours(tests[n],q,o.tour)});by[tpKey(q)]=who;if(!who.length)missing.push(q)});
 if(f){try{var r=f(G,names.map(function(n){return tests[n]}),crit,{tour:o.tour});if(r&&typeof r.ok==='boolean'&&r.ok!==!missing.length&&typeof console!=='undefined')console.warn('test-practice: satisfies differs from test-graph for '+crit)}catch(e){}}
 return {ok:!missing.length,missing:missing,by:by,trs:trs}}
/* which tests can be dropped with the criterion still met (none = minimal) */
function tpDroppable(G,tests,crit,o){var names=Object.keys(tests);return names.filter(function(n){var t={};names.forEach(function(m){if(m!==n)t[m]=tests[m]});return names.length>1&&tpSatisfies(G,t,crit,o).ok})}
/* the smallest size of a test set from pool that meets crit (minimum), by trying sizes 1..n */
function tpMinimum(G,pool,crit,o){var names=Object.keys(pool);for(var k=1;k<=names.length;k++){var hit=null;
  (function rec(st,ch){if(hit)return;if(ch.length===k){var t={};ch.forEach(function(n){t[n]=pool[n]});if(tpSatisfies(G,t,crit,o).ok)hit=ch.slice();return}
   for(var i=st;i<names.length;i++){ch.push(names[i]);rec(i+1,ch);ch.pop()}})(0,[]);if(hit)return hit}return null}

/* compare a drawn graph with the key. numbered: node names must match (case and spaces ignored); otherwise the best
   one-to-one match of nodes is searched (layout and names never matter). Returns
   {map:{ans:key}, missNodes:[key], extraNodes:[ans], missEdges:[[key,key]], extraEdges:[[ans,ans]], ini:{miss:[key],extra:[ans]}, fin:{...}, ok} */
function tpNorm(x){return String(x).replace(/\s+/g,'').toLowerCase()}
function tpCompare(key,ans,o){o=o||{};var K0=tpGraph(key),A=tpGraph(ans),map={},inv={};
 if(o.numbered!==false){A.nodes.forEach(function(a){var k=K0.nodes.filter(function(n){return tpNorm(n)===tpNorm(a)})[0];if(k&&!inv[k]){map[a]=k;inv[k]=a}})}
 else{/* best match: most shared edges, then initial/final agreement; small graphs only (the book's are under 12 nodes) */
  var kn=K0.nodes,an=A.nodes,best={s:-1,m:null},n0=Math.min(kn.length,an.length),steps=0;
  function score(m){var s=0;A.edges.forEach(function(e){if(m[e[0]]!=null&&m[e[1]]!=null&&tpHasEdge(K0,m[e[0]],m[e[1]]))s+=4});
   an.forEach(function(a){if(m[a]==null)return;if((A.initial.indexOf(a)>=0)===(K0.initial.indexOf(m[a])>=0))s++;if((A.final.indexOf(a)>=0)===(K0.final.indexOf(m[a])>=0))s++;if(tpNorm(a)===tpNorm(m[a]))s+=.5});return s}
  (function rec(i,m,used){if(++steps>200000)return;if(i===an.length){var s=score(m);if(s>best.s)best={s:s,m:Object.assign({},m)};return}
   for(var j=0;j<kn.length;j++)if(!used[kn[j]]){m[an[i]]=kn[j];used[kn[j]]=1;rec(i+1,m,used);delete used[kn[j]];delete m[an[i]]}
   if(an.length-i>n0-Object.keys(used).length)rec(i+1,m,used)})(0,{},{});
  map=best.m||{};Object.keys(map).forEach(function(a){inv[map[a]]=a})}
 var r={map:map,missNodes:K0.nodes.filter(function(n){return !inv[n]}),extraNodes:A.nodes.filter(function(a){return !map[a]}),
  missEdges:K0.edges.filter(function(e){return !(inv[e[0]]&&inv[e[1]]&&tpHasEdge(A,inv[e[0]],inv[e[1]]))}),
  extraEdges:A.edges.filter(function(e){return !(map[e[0]]&&map[e[1]]&&tpHasEdge(K0,map[e[0]],map[e[1]]))}),
  ini:{miss:K0.initial.filter(function(n){return !(inv[n]&&A.initial.indexOf(inv[n])>=0)}),extra:A.initial.filter(function(a){return !(map[a]&&K0.initial.indexOf(map[a])>=0)})},
  fin:{miss:K0.final.filter(function(n){return !(inv[n]&&A.final.indexOf(inv[n])>=0)}),extra:A.final.filter(function(a){return !(map[a]&&K0.final.indexOf(map[a])>=0)})}};
 r.ok=!r.missNodes.length&&!r.extraNodes.length&&!r.missEdges.length&&!r.extraEdges.length&&(o.marks===false||(!r.ini.miss.length&&!r.ini.extra.length&&!r.fin.miss.length&&!r.fin.extra.length));
 return r}

/* typed paths: "[1, 2, 3]" per entry, an optional label before it ("t1: [...]", "t1 = ..."); without brackets one path per line */
function tpParsePaths(t){var s=String(t||''),out=[],bad=[];
 function nodes(x){return x.split(/[\s,;]+|-+>|→/).map(function(y){return y.trim()}).filter(Boolean)}
 if(/[\[\]]/.test(s)){var re=/(?:([A-Za-z0-9_]+)\s*[:=]\s*)?\[([^\[\]]*)\]/g,m,last=0;
  while((m=re.exec(s))){var gap=s.slice(last,m.index).replace(/[\s,;{}]+/g,'');if(gap)bad.push(gap);last=re.lastIndex;out.push({label:m[1]||'',path:nodes(m[2])})}
  var tail=s.slice(last).replace(/[\s,;{}]+/g,'');if(tail)bad.push(tail)}
 else s.split(/\n|;/).forEach(function(line){line=line.trim();if(!line)return;var m=/^([A-Za-z0-9_]+)\s*[:=]\s*(.*)$/.exec(line);out.push({label:m?m[1]:'',path:nodes(m?m[2]:line)})});
 return {list:out.filter(function(x){return x.path.length}),bad:bad}}

/* ---------- logic (predicates) ---------- */
/* parse: not ! ¬ ~ | and && & ∧ | xor ^ ⊕ | or || | ∨ | implies -> → | iff <-> ↔ == =, parentheses, T F true false.
   Precedence high to low: not, and, xor, or, implies, iff. Returns {vars:[...], ev(env)} or throws Error with a plain message. */
function tpPred(text){var src=String(text||''),toks=[],i=0,m;
 var RE=/^\s*(<->|↔|==|=|->|→|&&|\|\||!|¬|~|∧|∨|⊕|\^|&|\||\(|\)|[A-Za-z_][A-Za-z0-9_]*|.)/;
 while(i<src.length&&(m=RE.exec(src.slice(i)))){if(m[1].trim())toks.push(m[1]);i+=m[0].length;if(!m[0].length)break}
 var W={not:'!','¬':'!','~':'!',and:'&','&&':'&','∧':'&',or:'|','||':'|','∨':'|',xor:'^','⊕':'^',implies:'>','->':'>','→':'>',iff:'=','<->':'=','↔':'=','==':'=','=':'='};
 toks=toks.map(function(t){var l=t.toLowerCase();return W[l]||W[t]||t});var p=0,vars=[];
 function peek(){return toks[p]}function eat(t){if(toks[p]===t){p++;return true}return false}
 function bin(next,op,f){return function(){var a=next();while(peek()===op){p++;var b=next();a=(function(x,y){return function(e){return f(x(e),y(e))}})(a,b)}return a}}
 function atom(){var t=toks[p++];if(t===undefined)throw new Error('The formula ends too soon.');
  if(t==='!'){var x=atom();return function(e){return !x(e)}}
  if(t==='('){var y=iff();if(!eat(')'))throw new Error('A bracket is not closed.');return y}
  if(/^(true|T)$/i.test(t)&&t!=='t')return function(){return true};
  if(/^(false|F)$/i.test(t)&&t!=='f')return function(){return false};
  if(/^[A-Za-z_][A-Za-z0-9_]*$/.test(t)){if(vars.indexOf(t)<0)vars.push(t);return function(e){return !!e[t]}}
  throw new Error('"'+t+'" is not a clause or operator I can read.')}
 var and=bin(atom,'&',function(a,b){return a&&b}),xor=bin(and,'^',function(a,b){return a!==b}),or=bin(xor,'|',function(a,b){return a||b});
 function imp(){var a=or();if(peek()==='>'){p++;var b=imp();return function(e){return !a(e)||b(e)}}return a}
 var iff=bin(imp,'=',function(a,b){return a===b});
 if(!toks.length)throw new Error('Write a formula.');var f=iff();if(p<toks.length)throw new Error('I could not read the formula from "'+toks[p]+'" on.');
 return {vars:vars,ev:f,text:src}}
/* truth table rows in the slides' order: row 1 all true, counting down in binary */
function tpRow(vars,k){var e={},n=vars.length;vars.forEach(function(v,j){e[v]=!(((k-1)>>(n-1-j))&1)});return e}
function tpEquiv(a,b,vars){var A=typeof a==='string'?tpPred(a):a,B=typeof b==='string'?tpPred(b):b,V=tpUniq((vars||[]).concat(A.vars,B.vars));
 var f=tpOp('test-logic','equiv');if(f){try{var r=f(A.text,B.text);if(typeof r==='boolean'&&!r)return {ok:false,row:null,vars:V};if(r&&typeof r==='object'&&'ok' in r&&!r.ok&&!r.row)return {ok:false,row:null,vars:V}}catch(e){}}
 for(var k=1;k<=1<<V.length;k++){var e=tpRow(V,k);if(A.ev(e)!==B.ev(e))return {ok:false,row:k,env:e,vars:V,a:A.ev(e),b:B.ev(e)}}return {ok:true,vars:V}}
/* active clause pairs for major clause c: rows (i, j), i with c true, j with c false. Each pair says what holds. */
function tpPairs(P,c,vars){var A=typeof P==='string'?tpPred(P):P,V=vars||A.vars,n=1<<V.length,out=[];
 function det(e){var x={},y={};for(var v in e){x[v]=e[v];y[v]=e[v]}x[c]=true;y[c]=false;return A.ev(x)!==A.ev(y)}
 for(var i=1;i<=n;i++){var ei=tpRow(V,i);if(!ei[c])continue;
  for(var j=1;j<=n;j++){var ej=tpRow(V,j);if(ej[c])continue;
   var same=V.every(function(v){return v===c||ei[v]===ej[v]}),di=det(ei),dj=det(ej),flip=A.ev(ei)!==A.ev(ej);
   out.push({i:i,j:j,det:di&&dj,detI:di,detJ:dj,flip:flip,same:same,GACC:di&&dj,CACC:di&&dj&&flip,RACC:di&&dj&&flip&&same})}}
 return out}

/* ---------- the engines first (test-graph, test-logic READMEs); the local versions above stay as the fallback ---------- */
function tpTG(){return tpUse('test-graph')}
function tpTL(){return tpUse('test-logic')}
/* test-graph takes {nodes, edges, init, final, labels}; ids stay strings here, so 'f1' and '3' both work */
function tpSpec(G){var o={nodes:G.nodes.slice(),edges:G.edges.map(function(e){return e.slice()}),final:G.final.slice()};if(G.initial.length)o.init=G.initial.slice();if(G.label&&Object.keys(G.label).length)o.labels=G.label;return o}
(function(){var prim=tpPrimes,sat=tpSatisfies,drop=tpDroppable;
 tpPrimes=function(G){var T=tpTG();if(T&&T.primePaths){try{return T.primePaths(tpSpec(G)).map(function(p){return p.map(String)})}catch(e){}}return prim(G)};
 /* verdict from the engine; the per-requirement "who covers it" lists stay local (they read the same TR list) */
 tpSatisfies=function(G,tests,crit,o){var r=sat(G,tests,crit,o),T=tpTG();if(T&&T.satisfies&&/^(NC|EC|EPC|PPC)$/i.test(crit)){try{var names=Object.keys(tests),e=T.satisfies(tpSpec(G),names.map(function(n){return tests[n]}),String(crit).toUpperCase(),{tour:(o&&o.tour)||'direct'});
   r.ok=!!e.ok;r.engine=e}catch(x){}}return r};
 tpDroppable=function(G,tests,crit,o){var T=tpTG(),names=Object.keys(tests);if(T&&T.minimal&&/^(NC|EC|EPC|PPC)$/i.test(crit)){try{var m=T.minimal(tpSpec(G),names.map(function(n){return tests[n]}),String(crit).toUpperCase(),{tour:(o&&o.tour)||'direct'});
   if(m&&Array.isArray(m.removable))return m.removable.map(function(i){return names[i]})}catch(x){}}return drop(G,tests,crit,o)};
})();
/* test-graph's checkPaths for a typed list against a criterion: {ok, text} (text = the first mistake in plain words) */
function tpCheckPathsTG(G,list,crit){var T=tpTG();if(!T||!T.checkPaths)return null;try{var r=T.checkPaths(tpSpec(G),list,crit);return {ok:!!r.ok,text:r.text||'',r:r}}catch(e){return null}}
function tpCompareTG(key,ans,o){var T=tpTG();if(!T||!T.compareGraphs)return null;try{return T.compareGraphs(tpSpec(key),tpSpec(ans),{numbered:o.numbered!==false})}catch(e){return null}}

/* logic: one shape for both sides (test-logic's): parse throws a plain Error; clauses; pairs [[i,j]]; pairCheck; equiv {equal, counter, left, right} */
var tpLog={
 parse:function(t){var L=tpTL();if(L&&L.parse)return L.parse(t);return tpPred(t)},
 clauses:function(P){var L=tpTL();if(L&&L.clauses)return L.clauses(P);return tpPred(P).vars},
 pairs:function(P,c,crit){var L=tpTL();if(L&&L.pairs)return L.pairs(P,c,crit);return tpPairs(P,c).filter(function(x){return x[crit]}).map(function(x){return [x.i,x.j]})},
 pairCheck:function(P,c,i,j){var L=tpTL();if(L&&L.pairCheck)return L.pairCheck(P,c,i,j);var x=tpPairs(P,c).filter(function(z){return (z.i===i&&z.j===j)||(z.i===j&&z.j===i)})[0];
  if(!x)return {majorDiffers:false,determinesBoth:false,determinesA:false,determinesB:false,pDiffers:false,minorsEqual:false};
  return {majorDiffers:true,determinesBoth:x.det,determinesA:x.i===i?x.detI:x.detJ,determinesB:x.i===i?x.detJ:x.detI,pDiffers:x.flip,minorsEqual:x.same,GACC:x.GACC,CACC:x.CACC,RACC:x.RACC}},
 equiv:function(a,b){var L=tpTL();if(L&&L.equiv)return L.equiv(a,b);var r=tpEquiv(a,b);return r.ok?{equal:true}:{equal:false,counter:r.env,left:r.a,right:r.b}},
 rows:function(P){return 1<<tpLog.clauses(P).length}};
