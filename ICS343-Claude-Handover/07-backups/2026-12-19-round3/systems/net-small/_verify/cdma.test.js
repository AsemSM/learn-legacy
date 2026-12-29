/* node systems/net-small/_verify/cdma.test.js */
var W=require('../cdma.js'),n=0,bad=0;function eq(m,a,b){n++;if(JSON.stringify(a)!==JSON.stringify(b)){bad++;console.log('BAD',m,JSON.stringify(a),'want',JSON.stringify(b))}}
eq('W4',W.walsh(4),[[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]]);
var e=W.cdmaEncode({bits:[1,0,null,1]});eq('slide E2',e.channel,[1,1,-1,3]);eq('E2 st2',[W.cdmaDecode({channel:e.channel,chip:W.walsh(4)[1]}).sum,W.cdmaDecode({channel:e.channel,chip:W.walsh(4)[1]}).bit],[-4,0]);eq('E2 st3',W.cdmaDecode({channel:e.channel,chip:W.walsh(4)[2]}).bit,null);
eq('Q109',W.cdmaEncode({bits:[0,1,1,null]}).channel,[1,-1,-1,-3]);eq('slide s20',W.cdmaEncode({bits:[0,0,null,1]}).channel,[-1,-1,-3,1]);
[2,4,8,16].forEach(function(N){var T=W.walsh(N);T.forEach(function(a,i){T.forEach(function(b,j){eq('orthogonal',W.chipDot(a,b),i===j?N:0)});
  a.forEach(function(v,j){var x=i&j,p=0;while(x){p^=x&1;x>>=1}eq('second method: parity of i AND j',v,p?-1:1)})})});
for(var k=0;k<200;k++){var N=[2,4,8][k%3],b=[];for(var i=0;i<N;i++)b.push([0,1,null][Math.floor(Math.random()*3)]);var c=W.cdmaEncode({bits:b});eq('round trip',c.chips.map(function(h){return W.cdmaDecode({channel:c.channel,chip:h}).bit}),b)}
console.log('cdma: '+n+' checks, '+bad+' bad');process.exit(bad?1:0);
