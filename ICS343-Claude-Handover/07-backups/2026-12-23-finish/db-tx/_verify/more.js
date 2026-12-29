/* checks of what the slides of 9A and 9B say, run by: node systems/db-tx/_verify/more.js */
var X=require('../engine.js'),n=0,bad=0;function ok(m,c){n++;if(!c){bad++;console.log('FAIL',m)}}function j(x){return JSON.stringify(x)}
var a=X.phases(['lock X','write X','lock Y','release X','write Y','release Y','commit']),b=X.phases(['lock X','write X','release X','lock Y','write Y','release Y','commit']);
ok('two-phase',a.ok&&a.turn===3);ok('broken',!b.ok&&b.broken===3);['release X','write X','fly'].forEach(function(q){var t=0;try{X.phases([q])}catch(e){t=1}ok('stops at '+q,t)});
var J=X.judge(['T1: write X = 5','T2: read X','T1: commit','T2: commit']);ok('serializable, not strict',J.serializable&&!J.strict&&j(J.orders)==='[["T1","T2"]]');
J=X.judge(['T1: read X','T2: write X = 5','T2: commit','T1: read X','T1: commit']);ok('strict, not serializable',J.strict&&!J.serializable);
J=X.judge(['T1: read B','T2: read A','T1: write A = 1','T2: write C = 1','T1: commit','T2: commit']);ok('check of 9A: T2 before T1',j(J.orders)==='[["T2","T1"]]'&&!J.serial);
J=X.judge(['T1: read X','T2: read X','T1: write X = 1','T2: write X = 2']);ok('both read then both write',!J.serializable);
var s={init:{X:1,Y:2},ops:['T1: read X','T2: read Y','T1: Y = X','T2: X = Y','T1: write Y','T2: write X','T1: commit','T2: commit']};ok('swap',j(X.lock(s,'snapshot').final)==='{"X":2,"Y":1}');ok('swap deadlock',!!X.lock(s,'rigorous').dead);
ok('swap repaired',X.matches(s,X.lock(s,'detect').final).length===1);ok('swap serial',X.matches(s,X.lock(s,'serial').final).length===1);
s={init:{X:9,Y:4},ops:['T2: write Y = 6','save','T2: rollback','T1: write X = 3','T1: commit','crash']};var L=X.log(Object.assign({until:'crash'},s)),d=L.frames[L.frames.length-1].disk;ok('disk is wrong twice',j(d)==='{"X":9,"Y":6}'&&j(X.truth(s))==='{"X":3,"Y":4}');
s={init:{X:1,Y:2,Z:3},ops:['T1: write X = 5','T2: write Y = 7','save','T1: commit','T3: write Z = 8','T2: rollback','crash']};ok('list T1,T2 / T2 / T2,T3 / T2,T3 / T2,T3 / T3',j(X.activeList(s).map(function(q){return q.list.join('')}))==='["T1T2","T2","T2T3","T2T3","T2T3","T3"]');
s.ops=['T1: write X = 5','T2: write Y = 7','save','T3: write Z = 8','T2: commit','T1: write X = 6','crash'];ok('check of 9B: T1 and T3',j(X.activeList(s).pop().list.sort())==='["T1","T3"]');
var A=X.acid();ok('acid',A.atomic.done.length===2&&!A.consistent.ok&&A.isolated.told.length===2);
console.log(n+' checks, '+bad+' failed');process.exit(bad?1:0);
