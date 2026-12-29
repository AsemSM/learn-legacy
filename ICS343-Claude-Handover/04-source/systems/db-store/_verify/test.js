/* db-store numbers against the book, and the tree rules on many random inserts */
var X=require('../engine.js');
var n=0,bad=0;function eq(name,a,b){n++;a=JSON.stringify(a);b=JSON.stringify(b);if(a!==b){bad++;console.log('FAIL',name,a,'expected',b)}}
eq('30 byte rows',X.fit(4096,30),{rows:136,unused:16,used:4080});eq('1.5 KB',X.fit(4096,1536).unused,1024);eq('link',X.fit(4096,36).unused,28);eq('8.1.6',X.fit(16384,100).unused,84);
var L=X.layout({blockBytes:4096,count:1e6,cols:[{name:'Name',bytes:20},{name:'PostalCode',bytes:5},{name:'Income',bytes:8}],queries:[{label:'a',cols:['Income']},{label:'b',cols:['Income','PostalCode']},{label:'c',cols:['Name','PostalCode','Income'],one:true}]});
eq('layout',[L.row,L.queries.map(function(q){return [q.byRow,q.byCol]})],[8065,[[8065,1954],[8065,3176],[1,3]]]);
eq('units',X.units({block:8192,page:2048,sector:512,need:2}),{pages:4,sectors:16,read:1});
var h=X.heap(X.DATA.heap(),[{del:'552'},{del:'1107'}]);eq('heap list',h.list,[1,3,5]);h=X.heap(X.DATA.heap(),[{del:'552'},{del:'1107'},{add:['28']},{add:['9']},{add:['10']}]);eq('heap fill',[h.list,h.slots.map(function(r){return r[0]})],[[6],['14','28','894','9','4991','10']]);
var li=X.linkInsert(X.DATA.sorted(),'FlightNumber',['666']);eq('sorted',[li.pos,li.moved,li.links],[2,4,2]);
var K12=['ATL','DME','DUB','DXB','FRA','HKG','LAX','ORD','ORD','PHL','SEA','SJC'],sp=X.splitBlock(K12,'PIT',12);eq('split',[sp.left.length,sp.right],[6,['LAX','ORD','ORD','PHL','PIT','SEA','SJC']]);
eq('mod',X.mod(1107,10),{q:110,r:7});var F=X.DATA.flights(),A=F.rows.concat([['1009'],['419'],['2339']]),H=X.hash(A,10,3);eq('bucket 9',H.chains[9].map(function(b){return b.map(function(r){return r[0]})}),[['799','1009','419'],['2339']]);eq('read 2339',X.hashRead(H,2339,10).blocks,2);
var D=X.index({table:F,on:'Airport',kind:'dense',per:6}),S=X.index({table:F,on:'Airport',kind:'sparse',per:6});eq('sparse entries',S.entries.map(function(e){return e.k}),['ATL','FRA','ORD']);eq('dense entries',D.entries.map(function(e){return e.k}),K12);
var a=X.lookup(D,'LAX'),b=X.lookup(S,'LAX');eq('LAX',[a.index,a.table,b.index,b.table,b.rows.length],[[0,1],[1],[0],[1],1]);eq('ORD both',[X.lookup(D,'ORD').rows.length,X.lookup(S,'ORD').rows.length,X.lookup(S,'ORD').table],[2,2,[1,2]]);eq('group',X.index({table:F,on:'Airport',kind:'dense',group:true}).entries.length,11);
eq('binary',X.binary(X.DATA.search,'DUB').map(function(s){return [s.first,s.mid,s.last]}),[[0,4,8],[0,1,3],[2,2,3]]);eq('halves',[X.log2(25000),X.halves(25000).length-1],[15,15]);
eq('8.4 sizes',X.sizes({rows:1e7,rowBytes:100,entry:10,blockBytes:4000}),{fan:400,per:40,table:250000,dense:[25000,63,1],sparse:[625,2,1]});
eq('8.4 table',[100,400].map(function(f){return [1e6,1e9].map(function(r){return [X.levels(r,f).length,X.levels(r/40,f).length]})}),[[[3,3],[5,4]],[[3,2],[4,3]]]);
eq('8.4.3',[X.levels(1e6,315).length,X.levels(1e6/20,315).length],[3,2]);
var C={rows:1e7,rowBytes:100,entry:10,blockBytes:4000};eq('cost',X.cost(C).reads,{table:250000,index:25001,binary:16,multi:4});eq('8.3.6',X.flat(1e8,20,8000),250000);
eq('scan',[X.scan(C,1).index,X.scan(C,249996).better,X.scan(C,249997).better,X.scan(C,1e7).index],[4,'index','table',250003]);
[C,Object.assign({index:'single'},C)].forEach(function(o){var c=X.scan(o,1).cross;eq('cross',[X.scan(o,c-1).better,X.scan(o,c).better],['index','table'])});
/* trees: structure and search checked by brute force */
function check(T,keys,label){var ok=true;function no(m){if(ok)console.log(label,m);ok=false}
  var all=[];T.tb.forEach(function(b){var r=T.n[b].r;if(!r.length||r.length>T.per)no('table block size');all=all.concat(r)});if(X.sorted(all).join()!==X.sorted(keys).join())no('rows lost');if(!T.dense&&all.join()!==X.sorted(all).join())no('table order');
  if(T.lv[0].length!==1)no('top');T.lv.forEach(function(l,d){var ch=[];l.forEach(function(i){var e=T.n[i].e;if(!e.length||e.length>T.cap)no('block size');e.forEach(function(x){ch.push(x)})});var ks=ch.map(function(x){return x.k});if(ks.join()!==X.sorted(ks).join())no('entry order');
    if(d<T.lv.length-1){if(ch.map(function(x){return x.to}).join()!==T.lv[d+1].join())no('children');ch.forEach(function(x){if(T.n[x.to].e[0].k!==x.k)no('first key '+x.k)})}else if(!T.dense){if(ch.map(function(x){return x.to}).join()!==T.tb.join())no('blocks');ch.forEach(function(x){if(T.n[x.to].r[0]!==x.k)no('first row '+x.k)})}else if(ch.length!==all.length)no('dense size')});
  X.sorted(keys).concat(['AAA','ZZZ','HZZ']).forEach(function(v){var s=X.search(T,v),w=all.filter(function(k){return k===v}).length;if(s.rows!==w)no('search '+v+' '+s.rows+' of '+w)});return ok}
var seed=7;function rnd(m){seed=(seed*1103515245+12345)%2147483648;return Math.floor(seed/65536)%m}function code(){return String.fromCharCode(65+rnd(9),65+rnd(4),65+rnd(3))}
for(var q=0;q<120;q++){var ks=[];for(var i=0;i<6+rnd(6);i++)ks.push(code());var T=X.tree({keys:ks,per:2+rnd(3),cap:2+rnd(3),dense:q%2===1}),ok=check(T,ks,'build'+q);for(i=0;i<18&&ok;i++){var v=code(),st=X.insert(T,v);T=st[st.length-1].tree;ks.push(v);ok=check(T,ks,'insert '+q+'.'+i+' '+v)}eq('random tree '+q,ok,true)}
var G=X.insert(X.tree({keys:X.DATA.grow,per:4,cap:2}),'FSK'),G2=X.insert(X.tree({keys:X.DATA.airports,per:4,cap:4}),'FSK');
var BT=X.btree({keys:X.DATA.airports,per:4,cap:4}),PT=X.tree({keys:X.DATA.airports,per:4,cap:4});
if(process.argv[2]){[G,G2].forEach(function(g){console.log(g.map(function(s){return s.step+': '+s.say}).join('\n'))});console.log('b top',JSON.stringify(BT.n.top.e),PT.lv.map(function(l){return l.length}))}
X.DATA.airports.forEach(function(v){eq('b '+v,X.bsearch(BT,v).found,true)});
eq('bits',X.combine(X.bits(X.DATA.bitmap(),'Airline','Air India'),X.bits(X.DATA.bitmap(),'Airport','DXB'),'AND'),[0,0,0,1,0,0,0,1,0,0]);
eq('explain',X.explain({table:'Address',type:'ALL',key:null,rows:603,filtered:33.33}).keeps.toFixed(0),'201');
var P=X.cluster({left:X.DATA.airline(),right:X.DATA.trips(),key:'AirlineName',cap:4});eq('cluster',[P.blocks.length,P.has(function(x){return x.t===0}),P.alone],[3,[0,1,2],[2,2]]);
eq('grow',[G.map(function(s){return s.step}),G[2].tree.lv.length],[['table','split','top'],3]);
eq('top level of the chapter',[PT.n[PT.lv[0][0]].e.map(function(e){return e.k}),X.search(PT,'FRA').count,BT.n.top.e[1].k],[['ATL','MIN','SEA'],3,'MIN']);
var CD=X.DATA.compare();function tc(q){var t=X.touch(CD,q);return X.STRUCT.map(function(s){return t[s].count})}eq('compare',[tc({key:1107}),tc({from:750,to:900}),tc({join:'American'}),tc({all:true})],[[3,2,1,4],[3,1,5,4],[4,4,6,2],[1,1,1,4]]);
eq('human',[.1,100,10000].map(function(u){return X.human(u,.1).s}),[1,1000,100000]);
console.log(n-bad+' of '+n+' ok');process.exit(bad?1:0);
