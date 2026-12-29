/* node courses/net343/ch7/_verify/keys.js : every np-grid key passes its own checker, no slip equals a key, and the numbers in the slides come from the engines */
var fs=require('fs'),path=require('path'),R=path.join(__dirname,'../../../..'),N=require(path.join(R,'systems/net-practice/engine.js')),A=require(path.join(R,'systems/net-addr/engine.js')),T=require(path.join(R,'systems/net-time/engine.js'));
var QB=[],n=0,bad=0;function no(m){bad++;console.log('FAIL',m)}
new Function('QB',fs.readFileSync(path.join(__dirname,'../questions.js'),'utf8'))(QB);
fs.readdirSync(path.join(R,'courses/net343/booklets')).filter(function(d){return /^ch7-/.test(d)}).forEach(function(d){new Function('QB',fs.readFileSync(path.join(R,'courses/net343/booklets',d,'questions.js'),'utf8'))(QB)});
QB.forEach(function(q){if(q.kind!=='np-grid')return;var L=N.blanks(q.a),c=N.check(q.a,L.map(function(x){return N.keys(x.b)[0]}));n+=L.length;if(!c.ok)no(q.id+' key does not pass, blank '+c.first);
  L.forEach(function(x,i){Object.keys(x.b.slips||{}).forEach(function(s){if(N.right(x.b,s))no(q.id+' blank '+i+': slip '+s+' is accepted as right')});if(x.b.sel&&x.b.sel.indexOf(x.b.a)<0)no(q.id+' sel')})});
var t=fs.readFileSync(path.join(__dirname,'../content.js'),'utf8');function has(s){if(t.indexOf(s)<0)no('slides no longer say '+s)}
has(A.block('200.107.16.17/18').last);has(A.block('167.199.170.82/27').last);has('= '+A.comma(T.delay({L:10000,R:1e8,d:40000,proc:20,queue:50,n:2}).total)+' µs');A.vlsm('14.24.74.0/24',[120,60,10]).free.forEach(function(f){has(f.cidr)});
if(A.vlsm('10.0.0.0/24',[100,70,20]).rounded!==288)no('288');
console.log(n+' blanks in '+QB.length+' items checked, '+bad+' failed');process.exit(bad?1:0);
