/* net-practice drills, shared part (no DOM): a generator per paper procedure, gen(seed) -> one problem with its key.
   NPG.add(name, {title, gen(R, seed)}) where R is a seeded random source; gen returns null for a degenerate draw and is asked again.
   A problem is {prompt, fig?, a:{head, rows, order}, steps, why, d:{the given numbers, for the tests}}. Same seed, same problem.
   Small number spaces use NPG.list, which walks a shuffled list, so seeds in a row never repeat. Tested by _verify/drill.test.js. */
var NPG=(function(){
 var G={},L={},dep=function(id){return K.use(id)};
 function rnd(seed){var a=(seed*2654435761+1013904223)>>>0;function f(){a=(a+0x6D2B79F5)|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}
  f.int=function(lo,hi){return lo+Math.floor(f()*(hi-lo+1))};f.pick=function(x){return x[Math.floor(f()*x.length)]};
  f.shuffle=function(x){x=x.slice();for(var i=x.length-1;i>0;i--){var j=Math.floor(f()*(i+1)),t=x[i];x[i]=x[j];x[j]=t}return x};
  f.bits=function(n){var s='';while(n--)s+=f()<.5?'0':'1';return s};f();return f}
 /* a blank: o = {norm, w, ask, sel, tol, slips:{value:[why, tag]}}; a slip equal to the key, or with no value, is left out */
 function b(a,o){o=o||{};var x={a:a,norm:o.norm||'text'},S={};['w','ask','sel','tol','ph'].forEach(function(k){if(o[k]!=null)x[k]=o[k]});
  Object.keys(o.slips||{}).forEach(function(k){var s=o.slips[k];if(!s||k===''||/undefined|null|NaN/.test(k)||NPE.right(x,k))return;S[k]={why:s[0],tag:s[1]}});x.slips=S;return x}
 function num(a,o){return b(String(a),Object.assign({norm:'num'},o))}
 return {gens:G,rnd:rnd,b:b,num:num,h:function(t){return {head:t}},setDep:function(f){dep=f},use:function(id){return dep(id)},
  add:function(name,o){G[name]=o},
  list:function(name,seed,make){var l=L[name]||(L[name]=rnd(7).shuffle(make()));return l[((seed%l.length)+l.length)%l.length]},
  /* n different draws from a fixed random source, as a list: draw(R) returns plain data or null */
  draws:function(name,seed,n,draw){return this.list(name,seed,function(){var R=rnd(11),S={},L=[];for(var i=0;i<n*200&&L.length<n;i++){var x=draw(R),k=JSON.stringify(x);if(x&&!S[k]){S[k]=1;L.push(x)}}return L})},
  comma:function(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',')},
  gen:function(name,seed){var g=G[name];if(!g)throw new Error('net-practice: no drill generator called '+name);var R=rnd(seed);
   for(var i=0;i<600;i++){var p=g.gen(R,seed);if(p){p.steps=p.steps.filter(Boolean);return p}}throw new Error('net-practice: drill '+name+' found no problem for seed '+seed)}}})();
