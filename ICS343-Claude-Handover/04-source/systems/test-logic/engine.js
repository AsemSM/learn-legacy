/* test-logic engine (pure JS, no DOM): predicates, truth tables in the slides' row order, determination p_c by XOR with
   the slides' simplification steps, GACC/CACC/RACC pairs, criteria checks for a set of rows, equivalence, typed-row parsing.
   Loaded by the system wrapper (tools/build.py) and by _verify/engine.test.js (new Function(src + 'return TL_ENGINE')). */
var TL_ENGINE=(function(){
'use strict';
var SYM={not:'¬',and:'∧',or:'∨',xor:'⊕',imp:'→',iff:'↔'};
var JAVA={not:'!',and:'&&',or:'||',xor:'^',imp:'->',iff:'<->'};
var WORDS={not:'not',and:'and',or:'or',xor:'xor',imp:'implies',iff:'iff'};
/* precedence, high to low: not, and, or, xor (book 8.1.5 sidebar), then implies, iff */
var PREC={and:5,or:4,xor:3,imp:2,iff:1};
var BIN=['and','or','xor','imp','iff'];
function isBin(n){return n&&BIN.indexOf(n.t)>=0}
function err(m){var e=new Error(m);e.logic=true;return e}

/* ---------------------------------------------------------------- lexer */
var IDC=/[A-Za-z0-9_$]/;
function lex(s){
  var toks=[],i=0,n=s.length,tStart=-1;
  function endText(at){if(tStart>=0){var raw=s.slice(tStart,at);if(raw.trim())toks.push({k:'text',s:tStart,e:at});tStart=-1}}
  function op(k,len){endText(i);toks.push({k:k,s:i,e:i+len});i+=len}
  while(i<n){
    var ch=s[i],rest=s.slice(i,i+3),prev=i>0?s[i-1]:'';
    if(ch==='¬'||ch==='~'){op('not',1);continue}
    if(ch==='!'&&s[i+1]!=='='){op('not',1);continue}
    if(ch==='∧'||ch==='⋀'){op('and',1);continue}
    if(ch==='&'){op('and',s[i+1]==='&'?2:1);continue}
    if(ch==='∨'||ch==='⋁'){op('or',1);continue}
    if(ch==='|'){op('or',s[i+1]==='|'?2:1);continue}
    if(ch==='⊕'||ch==='^'){op('xor',1);continue}
    if(ch==='↔'||ch==='⇔'){op('iff',1);continue}
    if(rest==='<->'||rest==='<=>'){op('iff',3);continue}
    if(ch==='→'||ch==='⇒'){op('imp',1);continue}
    if(s.slice(i,i+2)==='->'){op('imp',2);continue}
    if(s.slice(i,i+2)==='=>'&&!/[<>=!]/.test(prev)){op('imp',2);continue}
    if(ch==='('){op('(',1);continue}
    if(ch===')'){op(')',1);continue}
    if(!IDC.test(prev)&&/[A-Za-z]/.test(ch)){
      var m=/^(not|and|or|xor|iff|implies)(?![A-Za-z0-9_$])/i.exec(s.slice(i));
      if(m){var w=m[1].toLowerCase();op(w==='implies'?'imp':w,m[1].length);continue}
    }
    if(tStart<0)tStart=i;i++;
  }
  endText(n);
  return toks;
}

/* ---------------------------------------------------------------- parser */
function normKey(t){return t.replace(/\s+/g,'')}
function normText(t){return t.replace(/\s+/g,' ').trim()}
function parse(text){
  if(text&&text.t&&text.clauses)return text;            /* already parsed */
  if(text&&typeof text==='object'&&text.src)return parse(text.src);
  var src=String(text==null?'':text);
  if(!src.trim())throw err('The predicate is empty.');
  var toks=lex(src),pos=0,clauses=[],byKey={};
  function peek(){return toks[pos]}
  function next(){return toks[pos++]}
  function atom(s,e){
    var raw=normText(src.slice(s,e));
    var low=raw.toLowerCase();
    if(low==='true')return {t:'c',v:true};
    if(low==='false')return {t:'c',v:false};
    if(/[A-Za-z0-9_$)]\s+[A-Za-z_$]/.test(raw)&&!/[<>=!+\-*\/%]/.test(raw))throw err('Two clauses stand next to each other without an operator: "'+raw+'".');
    var k=normKey(raw);
    if(!byKey[k]){byKey[k]={key:k,name:raw,i:clauses.length};clauses.push(byKey[k])}
    return {t:'v',k:k};
  }
  /* an atom: text, then any number of balanced (...) groups glued to it (f(z), x < (y + 1)) and more text */
  function textAtom(){
    var t=next(),s=t.s,e=t.e;
    while(peek()&&peek().k==='('){var d=0;do{var u=next();if(!u)throw err('A "(" is not closed.');if(u.k==='(')d++;else if(u.k===')')d--;e=u.e}while(d>0);
      if(peek()&&peek().k==='text'){e=next().e}}
    return atom(s,e);
  }
  function primary(){
    var t=peek();
    if(!t)throw err('The predicate ends too early: an operand is missing.');
    if(t.k==='not'){next();return {t:'not',a:primary()}}
    if(t.k==='('){
      var s=t.s,nc=clauses.length;next();var x=expr(0);var c=next();
      if(!c||c.k!==')')throw err('A "(" is not closed.');
      /* (a + b) < c: a parenthesised group followed by relational text is one atom */
      var nx=peek();
      if(nx&&nx.k==='text'&&/^\s*[<>=!+\-*\/%.]/.test(src.slice(nx.s,nx.e))){
        clauses.splice(nc).forEach(function(c0){delete byKey[c0.key]});
        var e=next().e;while(peek()&&peek().k==='('){var d=0;do{var u=next();if(!u)throw err('A "(" is not closed.');if(u.k==='(')d++;else if(u.k===')')d--;e=u.e}while(d>0)}
        return atom(s,e);
      }
      return x;
    }
    if(t.k==='text')return textAtom();
    if(t.k===')')throw err('There is a ")" with no operand before it.');
    throw err('An operand is missing before "'+src.slice(t.s,t.e)+'".');
  }
  function expr(minP){
    var left=primary();
    for(;;){
      var t=peek();if(!t)break;
      if(t.k==='text')throw err('Two clauses stand next to each other without an operator: "'+normText(src.slice(t.s,t.e))+'".');
      if(t.k==='(')throw err('An operator is missing before "(".');
      var p=PREC[t.k];if(!p||p<minP)break;
      next();
      var right=expr(t.k==='imp'?p:p+1);   /* implies is right associative */
      left={t:t.k,a:left,b:right};
    }
    return left;
  }
  var tree=expr(0);
  if(pos<toks.length){var t=toks[pos];throw err(t.k===')'?'There is a ")" with no matching "(".':'Unexpected "'+src.slice(t.s,t.e)+'".')}
  var cl=clauses.map(function(c){return {name:c.name,key:c.key}}),nm={};cl.forEach(function(c){nm[c.key]=c.name});
  return {t:'P',src:src,tree:tree,clauses:cl,text:show(tree,{names:nm})};
}
function P_(P){return P&&P.t==='P'?P:parse(P)}
function clauses(P){return P_(P).clauses.map(function(c){return c.name})}
function cIndex(P,c){
  P=P_(P);
  if(typeof c==='number'){if(c<0||c>=P.clauses.length)throw err('There is no clause number '+c+'.');return c}
  var k=normKey(String(c));
  for(var i=0;i<P.clauses.length;i++)if(P.clauses[i].key===k)return i;
  /* a clause written with outer parentheses: "(a < b)" */
  var k2=k.replace(/^\((.*)\)$/,'$1');
  for(i=0;i<P.clauses.length;i++)if(P.clauses[i].key===k2)return i;
  throw err('"'+c+'" is not a clause of '+P.text+'.');
}

/* ---------------------------------------------------------------- printing */
var NAMES={};   /* key -> display name, filled per call through ctx */
function isSimpleName(s){return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(s)||/^[A-Za-z_$][A-Za-z0-9_$.]*\s*\([^()]*\)$/.test(s)}
function show(n,o,top){
  o=o||{};var S=o.ascii==='java'?JAVA:o.ascii==='words'?WORDS:SYM;
  function nm(k){var s=(o.names&&o.names[k])||NAMES[k]||k;return s}
  function lit(n){return n.t==='c'||n.t==='v'||(n.t==='not'&&(n.a.t==='v'||n.a.t==='c'))}
  function go(n,ctx){  /* ctx: 'top' | 'opnd' | 'left-same' | 'not' */
    if(n.t==='c')return n.v?'true':'false';
    if(n.t==='v'){var s=nm(n.k);return (ctx==='top'||isSimpleName(s))?s:'('+s+')'}
    if(n.t==='not')return S.not+(o.ascii==='words'?' ':'')+go(n.a,'not');
    var l=go(n.a,(n.a.t===n.t&&(n.t==='and'||n.t==='or'))?'left-same':'opnd'),
        r=go(n.b,'opnd'),body=l+' '+S[n.t]+' '+r;
    return (ctx==='top'||ctx==='left-same')?body:'('+body+')';
  }
  return go(n,top===false?'opnd':'top');
}
function nameMap(P){var m={};P.clauses.forEach(function(c){m[c.key]=c.name});return m}
function showP(P,n,o){var oo={};for(var k in o||{})oo[k]=o[k];oo.names=nameMap(P);return show(n,oo)}

/* ---------------------------------------------------------------- evaluation */
function ev(n,env){
  switch(n.t){
    case 'c':return n.v;
    case 'v':if(!(n.k in env))throw err('No value for clause '+n.k+'.');return !!env[n.k];
    case 'not':return !ev(n.a,env);
    case 'and':return ev(n.a,env)&&ev(n.b,env);
    case 'or':return ev(n.a,env)||ev(n.b,env);
    case 'xor':return ev(n.a,env)!==ev(n.b,env);
    case 'imp':return !ev(n.a,env)||ev(n.b,env);
    case 'iff':return ev(n.a,env)===ev(n.b,env);
  }
  throw err('bad node');
}
function vars(n,acc){acc=acc||[];if(n.t==='v'){if(acc.indexOf(n.k)<0)acc.push(n.k)}else if(n.t==='not')vars(n.a,acc);else if(isBin(n)){vars(n.a,acc);vars(n.b,acc)}return acc}
/* row r (1-based) of a table over keys: row 1 all true, counting down in binary */
function rowEnv(keys,r){var env={},m=keys.length;for(var j=0;j<m;j++)env[keys[j]]=!(((r-1)>>(m-1-j))&1);return env}
function rowOf(keys,env){var r=0,m=keys.length;for(var j=0;j<m;j++)if(!env[keys[j]])r|=1<<(m-1-j);return r+1}

/* ---------------------------------------------------------------- truth table */
/* rows that cannot happen: opts.infeasible [row numbers] and/or opts.constraint, a predicate over the same clauses that
   every feasible row must satisfy (book 8.1.2 valve example: '(¬a ↔ b) ∧ ¬(b ∧ c)') */
function infeasSet(opts,P){var s={};((opts&&opts.infeasible)||[]).forEach(function(r){s[+r]=true});
  if(opts&&opts.constraint&&P){var Q=P_(opts.constraint),keys=P.clauses.map(function(c){return c.key});
    Q.clauses.forEach(function(c){if(keys.indexOf(c.key)<0)throw err('The constraint uses "'+c.name+'", which is not a clause of '+P.text+'.')});
    for(var r=1;r<=(1<<keys.length);r++)if(!ev(Q.tree,rowEnv(keys,r)))s[r]=true}
  return s}
function table(P,opts){
  P=P_(P);var keys=P.clauses.map(function(c){return c.key}),N=1<<keys.length,inf=infeasSet(opts),rows=[];
  for(var r=1;r<=N;r++){
    var env=rowEnv(keys,r),v={},vals=[],det={};if(r===1)inf=infeasSet(opts,P);
    P.clauses.forEach(function(c){v[c.name]=env[c.key];vals.push(env[c.key])});
    var p=ev(P.tree,env);
    P.clauses.forEach(function(c){var e2={};for(var k in env)e2[k]=env[k];e2[c.key]=!env[c.key];det[c.name]=ev(P.tree,e2)!==p});
    rows.push({n:r,v:v,vals:vals,p:p,det:det,infeasible:!!inf[r]});
  }
  return {P:P.text,clauses:clauses(P),rows:rows};
}
function evalRow(P,r){P=P_(P);var keys=P.clauses.map(function(c){return c.key});return ev(P.tree,rowEnv(keys,r))}

/* ---------------------------------------------------------------- simplification machinery */
function C(v,fresh){var n={t:'c',v:!!v};if(fresh)n.fresh=1;return n}
function NOT(a){return {t:'not',a:a}}
function B(t,a,b){return {t:t,a:a,b:b}}
function key(n){
  switch(n.t){
    case 'c':return n.v?'1':'0';
    case 'v':return 'v:'+n.k;
    case 'not':return '!'+key(n.a);
    case 'and':case 'or':return n.t+'('+flat(n,n.t).map(key).sort().join(',')+')';
    case 'xor':case 'iff':return n.t+'('+[key(n.a),key(n.b)].sort().join(',')+')';
    case 'imp':return 'imp('+key(n.a)+','+key(n.b)+')';
  }
}
function flat(n,t,acc){acc=acc||[];if(n.t===t){flat(n.a,t,acc);flat(n.b,t,acc)}else acc.push(n);return acc}
function chain(t,list){var x=list[0];for(var i=1;i<list.length;i++)x=B(t,x,list[i]);return x}
function strip(n){if(n.t==='c')return C(n.v);if(n.t==='v')return n;if(n.t==='not')return NOT(strip(n.a));return B(n.t,strip(n.a),strip(n.b))}
/* negation normal form of a node (used only to compare complements) */
function nnf(n,neg){
  if(n.t==='c')return C(neg?!n.v:n.v);
  if(n.t==='v')return neg?NOT(n):n;
  if(n.t==='not')return nnf(n.a,!neg);
  if(n.t==='and'||n.t==='or'){var t=neg?(n.t==='and'?'or':'and'):n.t;return B(t,nnf(n.a,neg),nnf(n.b,neg))}
  var x=strip(n);return neg?NOT(x):x;
}
function nkey(n){return key(nnf(n,false))}
function compl(x,y){return key(nnf(x,true))===key(nnf(y,false))}
/* does list L (conjuncts of an and, or disjuncts of an or) contain a member e whose complement, flattened, is all in L? */
function hasCompl(L,t){
  var keys={};L.forEach(function(x){keys[nkey(x)]=true});
  for(var i=0;i<L.length;i++){
    var c=nnf(L[i],true),parts=flat(c,t);
    if(parts.every(function(p){return keys[key(p)]}))return true;
  }
  return false;
}
function hasConst(n){return n.t==='c'||(n.t==='not'&&hasConst(n.a))||(isBin(n)&&(hasConst(n.a)||hasConst(n.b)))}
var ORDER={};   /* clause key -> position in the predicate, set by det() */
function firstIdx(n){var v=vars(n);return v.length?Math.min.apply(null,v.map(function(k){return k in ORDER?ORDER[k]:99})):99}
function byOrder(L){return L.map(function(x,i){return [firstIdx(x),isLit(x)?0:1,i,x]}).sort(function(p,q){return p[0]-q[0]||p[1]-q[1]||p[2]-q[2]}).map(function(p){return p[3]})}
function hasImp(n){return n.t==='imp'||n.t==='iff'||(n.t==='not'&&hasImp(n.a))||(isBin(n)&&(hasImp(n.a)||hasImp(n.b)))}
function isLit(n){return n.t==='v'||(n.t==='not'&&n.a.t==='v')}

/* pass 1: complement and idempotence laws (x ∨ ¬x, x ∧ ¬x, x ⊕ x, x ⊕ ¬x, x ∧ x, x ∨ x ...) */
function passCompl(n,laws){
  if(n.t==='c'||n.t==='v')return n;
  if(n.t==='not')return NOT(passCompl(n.a,laws));
  var a=passCompl(n.a,laws),b=passCompl(n.b,laws),x=B(n.t,a,b);
  if(hasConst(a)||hasConst(b))return x;   /* constants are the constant pass's job, one law per line as on the slides */
  if(n.t==='and'||n.t==='or'){
    var L=flat(x,n.t);
    if(L.some(function(y){return y.t==='c'}))return x;
    if(hasCompl(L,n.t)){laws.push(n.t==='and'?'x ∧ ¬x = false':'x ∨ ¬x = true');return C(n.t==='or',1)}
    var seen={},out=[];L.forEach(function(y){var k=key(y);if(!seen[k]){seen[k]=1;out.push(y)}});
    if(out.length<L.length){laws.push(n.t==='and'?'x ∧ x = x':'x ∨ x = x');return chain(n.t,out)}
    return x;
  }
  if(n.t==='xor'){if(key(a)===key(b)){laws.push('x ⊕ x = false');return C(false,1)}if(compl(a,b)){laws.push('x ⊕ ¬x = true');return C(true,1)}}
  if(n.t==='iff'){if(key(a)===key(b)){laws.push('x ↔ x = true');return C(true,1)}if(compl(a,b)){laws.push('x ↔ ¬x = false');return C(false,1)}}
  if(n.t==='imp'&&key(a)===key(b)){laws.push('x → x = true');return C(true,1)}
  return x;
}
/* pass 2: constants. Annihilators and constant-with-constant always fire; identities (true ∧ x = x, x ⊕ false = x,
   true ⊕ x = ¬x ...) fire only with a constant that was already on the line, so the slides' middle lines appear
   ("= b ⊕ false", "= true ⊕ b", "= (a ∧ true) ⊕ (a ∧ c)"). any=true lets every identity fire (used after expansion). */
function passConst(n,laws,any){
  if(n.t==='c'||n.t==='v')return n;
  if(n.t==='not'){var a0=passConst(n.a,laws,any);if(a0.t==='c'){laws.push('¬'+(a0.v?'true = false':'false = true'));return C(!a0.v,a0.fresh)}return NOT(a0)}
  var a=passConst(n.a,laws,any),b=passConst(n.b,laws,any),t=n.t,S=SYM[t];
  function ok(c){return c.t==='c'&&(any||!c.fresh)}
  if(a.t==='c'&&b.t==='c'){var v=ev(B(t,a,b),{});laws.push((a.v?'true':'false')+' '+S+' '+(b.v?'true':'false')+' = '+(v?'true':'false'));return C(v,1)}
  if(t==='and'){
    if((a.t==='c'&&!a.v)||(b.t==='c'&&!b.v)){laws.push('false ∧ x = false');return C(false,1)}
    if(ok(a)&&a.v){laws.push('true ∧ x = x');return b}
    if(ok(b)&&b.v){laws.push('true ∧ x = x');return a}
  }
  if(t==='or'){
    if((a.t==='c'&&a.v)||(b.t==='c'&&b.v)){laws.push('true ∨ x = true');return C(true,1)}
    if(ok(a)&&!a.v){laws.push('false ∨ x = x');return b}
    if(ok(b)&&!b.v){laws.push('false ∨ x = x');return a}
  }
  if(t==='xor'){
    var c=ok(a)?a:ok(b)?b:null,o=c===a?b:a;
    if(c){if(c.v){laws.push('true ⊕ x = ¬x');return NOT(o)}laws.push('false ⊕ x = x');return o}
  }
  if(t==='iff'){
    var c2=ok(a)?a:ok(b)?b:null,o2=c2===a?b:a;
    if(c2){if(c2.v){laws.push('true ↔ x = x');return o2}laws.push('false ↔ x = ¬x');return NOT(o2)}
  }
  if(t==='imp'){
    if(a.t==='c'&&!a.v){laws.push('false → x = true');return C(true,1)}
    if(b.t==='c'&&b.v){laws.push('x → true = true');return C(true,1)}
    if(ok(a)&&a.v){laws.push('true → x = x');return b}
    if(ok(b)&&!b.v){laws.push('x → false = ¬x');return NOT(a)}
  }
  return B(t,a,b);
}
function unfresh(n){if(n.t==='c')return C(n.v);if(n.t==='v')return n;if(n.t==='not')return NOT(unfresh(n.a));return B(n.t,unfresh(n.a),unfresh(n.b))}
/* pass 3: double negation and De Morgan, one level at each outermost negation */
function passNeg(n,laws){
  if(n.t==='c'||n.t==='v')return n;
  if(n.t==='not'){
    var a=n.a;
    if(a.t==='not'){laws.push('¬¬x = x');return passNeg(a.a,laws)}
    if(a.t==='and'){laws.push('De Morgan: ¬(x ∧ y) = ¬x ∨ ¬y');return B('or',dneg(NOT(a.a)),dneg(NOT(a.b)))}
    if(a.t==='or'){laws.push('De Morgan: ¬(x ∨ y) = ¬x ∧ ¬y');return B('and',dneg(NOT(a.a)),dneg(NOT(a.b)))}
    if(a.t==='imp'){laws.push('¬(x → y) = x ∧ ¬y');return B('and',a.a,dneg(NOT(a.b)))}
    return NOT(passNeg(a,laws));
  }
  return B(n.t,passNeg(n.a,laws),passNeg(n.b,laws));
}
function dneg(n){return n.t==='not'&&n.a.t==='not'?dneg(n.a.a):n}
function pushNeg(n,laws){ /* full: ¬ moved all the way in over ∧ and ∨ */
  if(n.t!=='not')return n;var a=n.a;
  if(a.t==='not'){laws.push('¬¬x = x');return pushNeg(a.a,laws)}
  if(a.t==='c'){laws.push('¬'+(a.v?'true = false':'false = true'));return C(!a.v,1)}
  if(a.t==='and'){laws.push('De Morgan: ¬(x ∧ y) = ¬x ∨ ¬y');return B('or',pushNeg(NOT(a.a),laws),pushNeg(NOT(a.b),laws))}
  if(a.t==='or'){laws.push('De Morgan: ¬(x ∨ y) = ¬x ∧ ¬y');return B('and',pushNeg(NOT(a.a),laws),pushNeg(NOT(a.b),laws))}
  return n;
}
/* pass 4: absorption: x ∧ (¬x ∨ y) = x ∧ y, x ∧ (x ∨ y) = x, and their duals */
function passAbsorb(n,laws){
  if(n.t==='c'||n.t==='v')return n;
  if(n.t==='not')return NOT(passAbsorb(n.a,laws));
  var a=passAbsorb(n.a,laws),b=passAbsorb(n.b,laws),x=B(n.t,a,b);
  if(n.t!=='and'&&n.t!=='or')return x;
  var t=n.t,u=t==='and'?'or':'and',L=flat(x,t),changed=false;
  var out=[];
  for(var i=0;i<L.length;i++){
    var y=L[i];
    if(y.t===u){
      var others=L.filter(function(z,j){return j!==i}),okeys={};others.forEach(function(z){okeys[nkey(z)]=1});
      var D=flat(y,u);
      if(D.some(function(d){return okeys[nkey(d)]})){laws.push(t==='and'?'x ∧ (x ∨ y) = x':'x ∨ (x ∧ y) = x');changed=true;continue}
      var keep=D.filter(function(d){return !others.some(function(z){return compl(z,d)})});
      if(keep.length<D.length&&keep.length>0){laws.push(t==='and'?'x ∧ (¬x ∨ y) = x ∧ y':'x ∨ (¬x ∧ y) = x ∨ y');changed=true;out.push(chain(u,keep));continue}
    }
    out.push(y);
  }
  if(!changed)return x;
  if(!out.length)return x;
  return chain(t,byOrder(out));
}
/* pass 5: x ⊕ y = (x ∧ ¬y) ∨ (¬x ∧ y), the identity the slides use (deck 11 s29) */
function passExpand(n,laws){
  if(n.t==='c'||n.t==='v')return n;
  if(n.t==='not')return NOT(passExpand(n.a,laws));
  var a=passExpand(n.a,laws),b=passExpand(n.b,laws);
  if(n.t==='xor'&&!(isLit(a)&&isLit(b))){laws.push('x ⊕ y = (x ∧ ¬y) ∨ (¬x ∧ y)');if(a.t==='not'||b.t==='not')laws.push('¬¬x = x');return B('or',B('and',a,dneg(NOT(b))),B('and',dneg(NOT(a)),b))}
  return B(n.t,a,b);
}
/* combined pass after an expansion: De Morgan all the way in, complements, constants, idempotence in one sweep */
function passAll(n,laws){
  if(n.t==='c'||n.t==='v')return n;
  if(n.t==='not'){var a=passAll(n.a,laws);var r=pushNeg(NOT(a),laws);return r.t==='not'?r:passAll(r,laws)}
  var x=B(n.t,passAll(n.a,laws),passAll(n.b,laws));
  x=passConst(x,laws,true);if(!isBin(x))return x;
  x=passCompl(x,laws);
  if((x.t==='and'||x.t==='or')){var L=flat(x,x.t);if(L.every(isLit))x=chain(x.t,byOrder(L))}   /* b ∨ a reads as a ∨ b */
  return x;
}

/* ---------------------------------------------------------------- minimal form (Quine-McCluskey, small n) */
function minimal(n){
  var ks=vars(n).sort(function(x,y){return (x in ORDER?ORDER[x]:99)-(y in ORDER?ORDER[y]:99)}),m=ks.length,N=1<<m,on=[],off=[];
  for(var r=0;r<N;r++){var env={};for(var j=0;j<m;j++)env[ks[j]]=!!((r>>(m-1-j))&1);(ev(n,env)?on:off).push(r)}
  if(!on.length)return C(false);if(!off.length)return C(true);
  function sop(mins,neg){
    /* implicants as [mask,value]: mask bit 1 = variable present */
    var full=(1<<m)-1,cur=mins.map(function(x){return [full,x]}),primes=[],guard=0;
    while(cur.length&&guard++<20){
      var used={},nxt=[],seen={};
      for(var i=0;i<cur.length;i++)for(var j=i+1;j<cur.length;j++){
        var A=cur[i],Bb=cur[j];if(A[0]!==Bb[0])continue;var d=(A[1]^Bb[1])&A[0];
        if(d&&!(d&(d-1))){var nm=A[0]&~d,nv=A[1]&nm,k=nm+':'+nv;used[i]=used[j]=1;if(!seen[k]){seen[k]=1;nxt.push([nm,nv])}}
      }
      cur.forEach(function(c,i){if(!used[i])primes.push(c)});cur=nxt;
    }
    var uniq={},P=[];primes.forEach(function(p){var k=p[0]+':'+p[1];if(!uniq[k]){uniq[k]=1;P.push(p)}});
    function covers(p,x){return (x&p[0])===p[1]}
    function lits(p){var c=0;for(var j=0;j<m;j++)if(p[0]&(1<<j))c++;return c}
    /* exact minimum cover by literal count (P is small for the predicates in this course) */
    var best=null,bestCost=1e9;
    (function search(idx,chosen,cost){
      if(cost>=bestCost)return;
      var left=mins.filter(function(x){return !chosen.some(function(p){return covers(p,x)})});
      if(!left.length){best=chosen.slice();bestCost=cost;return}
      var x=left[0];
      P.filter(function(p){return covers(p,x)}).forEach(function(p){chosen.push(p);search(idx,chosen,cost+lits(p)+1);chosen.pop()});
    })(0,[],0);
    var terms=best.map(function(p){
      var L=[];for(var j=0;j<m;j++){var bit=1<<(m-1-j);if(p[0]&bit){var v={t:'v',k:ks[j]};L.push(((p[1]&bit)?!neg:neg)?v:NOT(v))}}
      return L.length?chain(neg?'or':'and',L):C(!neg);
    });
    return {n:chain(neg?'and':'or',terms),cost:best.reduce(function(s,p){return s+lits(p)},0)};
  }
  var s=sop(on,false),p=sop(off,true);
  return p.cost<s.cost?p.n:s.n;
}
function litCount(n){if(n.t==='v')return 1;if(n.t==='c')return 0;if(n.t==='not')return litCount(n.a);return litCount(n.a)+litCount(n.b)}
function sameFn(x,y){var ks=vars(x);vars(y,ks);for(var r=0;r<(1<<ks.length);r++){var env={};for(var j=0;j<ks.length;j++)env[ks[j]]=!!((r>>j)&1);if(ev(x,env)!==ev(y,env))return false}return true}

/* ---------------------------------------------------------------- determination */
function subst(n,k,v){if(n.t==='v')return n.k===k?C(v):n;if(n.t==='c')return C(n.v);if(n.t==='not')return NOT(subst(n.a,k,v));return B(n.t,subst(n.a,k,v),subst(n.b,k,v))}
function det(P,c){
  P=P_(P);var ci=cIndex(P,c),cl=P.clauses[ci],names=nameMap(P),o={names:names};
  ORDER={};P.clauses.forEach(function(x,i){ORDER[x.key]=i});
  var target=B('xor',subst(P.tree,cl.key,true),subst(P.tree,cl.key,false));
  var steps=[{text:'= '+show(target,o),laws:['replace '+cl.name+' by true, then by false']}];
  var cur=target,guard=0,expanded=false;
  while(guard++<14){
    var laws=[],nx=null;
    cur=unfresh(cur);
    var tries=[function(){return passCompl(cur,laws)},function(){return passConst(cur,laws,false)},function(){return passNeg(cur,laws)},function(){return passAbsorb(cur,laws)}];
    for(var i=0;i<tries.length&&!nx;i++){laws=[];var r=tries[i]();if(show(r,o)!==show(cur,o))nx=r}
    expanded=false;
    if(!nx&&!hasConst(cur)){laws=[];var r2=passExpand(cur,laws);if(show(r2,o)!==show(cur,o)){nx=r2;expanded=true}}
    if(!nx)break;
    steps.push({text:'= '+show(nx,o),laws:uniq(laws)});
    cur=nx;
    if(expanded){
      laws=[];var all=passAll(cur,laws);if(show(all,o)!==show(cur,o)){steps.push({text:'= '+show(all,o),laws:uniq(laws)});cur=all}
    }
  }
  cur=unfresh(cur);
  var mn=minimal(cur);
  if(litCount(mn)<litCount(cur)||(mn.t==='c'&&cur.t!=='c')||(hasImp(cur)&&litCount(mn)<=litCount(cur))){steps.push({text:'= '+show(mn,o),laws:['simplest equivalent form (check it with a truth table)']});cur=mn}
  var t=table(P),rows=t.rows.filter(function(r){return r.det[cl.name]}).map(function(r){return r.n});
  var value=cur.t==='c'?cur.v:null;
  return {clause:cl.name,P:P.text,head:'p_'+cl.name+' = p_{'+cl.name+'=true} ⊕ p_{'+cl.name+'=false}',
    steps:steps,lines:steps.map(function(s){return s.text}),final:show(cur,o),expr:cur,value:value,rows:rows,
    always:value===true,never:value===false};
}
function uniq(a){var s={},o=[];a.forEach(function(x){if(!s[x]){s[x]=1;o.push(x)}});return o}

/* ---------------------------------------------------------------- active clause pairs */
var CRITS=['PC','CC','CoC','GACC','CACC','RACC'];
function normCrit(c){var u=String(c||'').toUpperCase();if(u==='COC')return 'CoC';if(CRITS.indexOf(u)<0)throw err('Unknown criterion "'+c+'": use PC, CC, CoC, GACC, CACC or RACC.');return u}
function pairs(P,c,crit,opts){
  P=P_(P);var ci=cIndex(P,c),cl=P.clauses[ci],cr=normCrit(crit||'GACC');
  if(['GACC','CACC','RACC'].indexOf(cr)<0)throw err('pairs() takes GACC, CACC or RACC.');
  var t=table(P,opts),T=t.rows.filter(function(r){return r.v[cl.name]&&r.det[cl.name]&&!r.infeasible}),
      F=t.rows.filter(function(r){return !r.v[cl.name]&&r.det[cl.name]&&!r.infeasible}),out=[];
  T.forEach(function(i){F.forEach(function(j){
    if(cr==='CACC'&&i.p===j.p)return;
    if(cr==='RACC'&&!t.clauses.every(function(n){return n===cl.name||i.v[n]===j.v[n]}))return;
    out.push([i.n,j.n]);
  })});
  return out;
}
function pairCheck(P,c,i,j){
  P=P_(P);var ci=cIndex(P,c),cl=P.clauses[ci],t=table(P),A=t.rows[i-1],Bq=t.rows[j-1];
  if(!A||!Bq)throw err('Row '+(!A?i:j)+' is not in the table (rows 1 to '+t.rows.length+').');
  var differs=A.v[cl.name]!==Bq.v[cl.name],determines=A.det[cl.name]&&Bq.det[cl.name],pDiff=A.p!==Bq.p,
      minorDiff=t.clauses.filter(function(n){return n!==cl.name&&A.v[n]!==Bq.v[n]});
  var gacc=differs&&determines;
  return {clause:cl.name,rows:[i,j],majorDiffers:differs,determinesBoth:determines,determinesA:A.det[cl.name],determinesB:Bq.det[cl.name],
    pDiffers:pDiff,minorsEqual:!minorDiff.length,minorDiff:minorDiff,GACC:gacc,CACC:gacc&&pDiff,RACC:gacc&&!minorDiff.length};
}

/* ---------------------------------------------------------------- criteria over a set of rows */
function rowsArg(rows){
  if(typeof rows==='string')rows=parseRows(rows).rows;
  if(rows&&rows.rows)rows=rows.rows;
  var o=[];(rows||[]).forEach(function(x){if(Array.isArray(x))x.forEach(function(y){o.push(+y)});else o.push(+x)});
  return o.filter(function(x,i){return o.indexOf(x)===i});
}
function criteria(P,rows,crit,opts){
  P=P_(P);
  if(crit==null||crit==='all'){var all={};CRITS.forEach(function(c){all[c]=criteria(P,rows,c,opts)});return all}
  if(Array.isArray(crit)){var o={};crit.forEach(function(c){o[normCrit(c)]=criteria(P,rows,c,opts)});return o}
  var cr=normCrit(crit),t=table(P,opts),R=rowsArg(rows),bad=R.filter(function(r){return !(r>=1&&r<=t.rows.length)});
  if(bad.length)throw err('Row '+bad[0]+' is not in the table (rows 1 to '+t.rows.length+').');
  var sel=R.map(function(r){return t.rows[r-1]}),trs=[],used=sel.filter(function(r){return r.infeasible}).map(function(r){return r.n});
  var feas=t.rows.filter(function(r){return !r.infeasible});
  sel=sel.filter(function(r){return !r.infeasible});
  function tr(o){trs.push(o)}
  if(cr==='PC'){
    [true,false].forEach(function(v){var by=sel.filter(function(r){return r.p===v})[0],can=feas.some(function(r){return r.p===v});
      tr({id:'p='+v,text:'p is '+v,ok:!!by,by:by?[by.n]:[],infeasible:!can})});
  }else if(cr==='CC'){
    t.clauses.forEach(function(n){[true,false].forEach(function(v){var by=sel.filter(function(r){return r.v[n]===v})[0],can=feas.some(function(r){return r.v[n]===v});
      tr({id:n+'='+v,clause:n,text:n+' is '+v,ok:!!by,by:by?[by.n]:[],infeasible:!can})})});
  }else if(cr==='CoC'){
    t.rows.forEach(function(r){var by=sel.some(function(s){return s.n===r.n});tr({id:'row'+r.n,text:'row '+r.n,ok:by,by:by?[r.n]:[],infeasible:r.infeasible})});
  }else{
    t.clauses.forEach(function(n){
      var ps=pairs(P,n,cr,opts),has=ps.filter(function(pr){return R.indexOf(pr[0])>=0&&R.indexOf(pr[1])>=0})[0];
      tr({id:n,clause:n,text:'a '+cr+' pair for '+n,ok:!!has,by:has||[],infeasible:!ps.length,options:ps});
    });
  }
  var missing=trs.filter(function(x){return !x.ok&&!x.infeasible}),inf=trs.filter(function(x){return x.infeasible});
  return {crit:cr,ok:!missing.length,trs:trs,missing:missing.map(function(x){return x.text}),infeasible:inf.map(function(x){return x.text}),
    infeasibleRowsUsed:used};
}

/* ---------------------------------------------------------------- equivalence */
function equiv(e1,e2){
  var A=P_(e1),Bp=P_(e2),keys=[],names={};
  A.clauses.concat(Bp.clauses).forEach(function(c){if(keys.indexOf(c.key)<0){keys.push(c.key);names[c.key]=c.name}});
  var N=1<<keys.length;
  for(var r=1;r<=N;r++){var env=rowEnv(keys,r);if(ev(A.tree,env)!==ev(Bp.tree,env)){
    var as={};keys.forEach(function(k){as[names[k]]=env[k]});
    return {equal:false,clauses:keys.map(function(k){return names[k]}),counter:as,left:ev(A.tree,env),right:ev(Bp.tree,env)}}}
  return {equal:true,clauses:keys.map(function(k){return names[k]})};
}

/* ---------------------------------------------------------------- typed row answers */
function parseRows(text){
  var s=String(text==null?'':text).trim(),pairs=[],rows=[],error=null;
  if(!s)return {pairs:pairs,rows:rows,error:'Nothing typed.'};
  var grp=/[\(\[\{]\s*(\d+)\s*[,;\s]\s*(\d+)\s*[\)\]\}]/g,dash=/(\d+)\s*(?:-|\u2013|\/|&|and)\s*(\d+)/g,m,left=s;
  if(/[\(\[\{]/.test(s)){
    while((m=grp.exec(s))){pairs.push([+m[1],+m[2]])}
    left=s.replace(grp,' ');
  }else if(dash.test(s)){
    dash.lastIndex=0;while((m=dash.exec(s))){pairs.push([+m[1],+m[2]])}
    left=s.replace(dash,' ');
  }
  var rest=left.replace(/[,;\s]+/g,' ').trim();
  if(pairs.length){if(rest&&/\d/.test(rest))error='Some numbers are not in a pair: '+rest+'.';else if(rest)error='Could not read: '+rest+'.'}
  else{
    var nums=s.split(/[\s,;]+/).filter(Boolean);
    if(nums.some(function(x){return !/^\d+$/.test(x)}))error='Type row numbers like 1, 5 or pairs like (1, 5), (2, 6).';
    rows=nums.filter(function(x){return /^\d+$/.test(x)}).map(Number);
  }
  pairs.forEach(function(p){rows.push(p[0],p[1])});
  return {pairs:pairs,rows:rows.filter(function(x,i){return rows.indexOf(x)===i}),error:error};
}
function samePairs(expected,given,ordered){
  function k(p){return ordered?p[0]+','+p[1]:Math.min(p[0],p[1])+','+Math.max(p[0],p[1])}
  var E={},G={};expected.forEach(function(p){E[k(p)]=p});(given.pairs||given).forEach(function(p){G[k(p)]=p});
  var missing=expected.filter(function(p){return !G[k(p)]}),extra=(given.pairs||given).filter(function(p){return !E[k(p)]});
  return {ok:!missing.length&&!extra.length,missing:missing,extra:extra};
}

/* ---------------------------------------------------------------- concrete values (relational clauses) */
function arith(text,vals){
  var toks=String(text).match(/\d+(\.\d+)?|[A-Za-z_$][A-Za-z0-9_$]*|<=|>=|==|!=|[<>=+\-*\/%()]/g)||[],i=0;
  function peek(){return toks[i]}function nx(){return toks[i++]}
  function prim(){var t=nx();if(t==='('){var v=rel();nx();return v}if(t==='-')return -prim();
    if(/^\d/.test(t))return +t;if(t==='true')return true;if(t==='false')return false;
    if(!(t in vals))throw err('No value for '+t+'.');var v2=vals[t];return typeof v2==='string'&&/^-?\d+(\.\d+)?$/.test(v2)?+v2:v2}
  function mul(){var v=prim();while(/^[*\/%]$/.test(peek()||'')){var o=nx(),w=prim();v=o==='*'?v*w:o==='/'?(Number.isInteger(v)&&Number.isInteger(w)?Math.trunc(v/w):v/w):v%w}return v}
  function add(){var v=mul();while(/^[+\-]$/.test(peek()||'')){var o=nx(),w=mul();v=o==='+'?v+w:v-w}return v}
  function rel(){var v=add();var o=peek();if(/^(<|<=|>|>=|==|!=|=)$/.test(o||'')){nx();var w=add();
    return o==='<'?v<w:o==='<='?v<=w:o==='>'?v>w:o==='>='?v>=w:o==='!='?v!==w:v===w}return v}
  var r=rel();if(i<toks.length)throw err('Could not read "'+text+'".');return r;
}
function evalClauses(P,values){
  P=P_(P);var env={},cv={},missing=[];
  var byName={};for(var k0 in values)byName[normKey(k0)]=values[k0];
  P.clauses.forEach(function(c){
    var v;if(c.key in byName)v=byName[c.key];else try{v=arith(c.name,values)}catch(e){v=undefined}
    if(typeof v==='string')v=/^(t|true)$/i.test(v);
    if(typeof v!=='boolean'){missing.push(c.name);return}
    env[c.key]=v;cv[c.name]=v;
  });
  if(missing.length)return {clauses:cv,missing:missing,p:null,row:null};
  var keys=P.clauses.map(function(c){return c.key});
  return {clauses:cv,missing:[],p:ev(P.tree,env),row:rowOf(keys,env)};
}

return {SYM:SYM,parse:parse,clauses:clauses,table:table,evalRow:evalRow,det:det,pairs:pairs,pairCheck:pairCheck,criteria:criteria,
  equiv:equiv,parseRows:parseRows,samePairs:samePairs,evalClauses:evalClauses,
  show:function(P,o){P=P_(P);return showP(P,P.tree,o)},
  _:{show:show,key:key,ev:ev,minimal:minimal,sameFn:sameFn,lex:lex,vars:vars,rowEnv:rowEnv}};
})();
