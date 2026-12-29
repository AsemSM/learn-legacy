/* node systems/net-switch/_verify/engine.test.js */
var E=require('../engine.js'),n=0,bad=0;function eq(a,b,m){n++;a=JSON.stringify(a);b=JSON.stringify(b);if(a!==b){bad++;console.log('FAIL',m,a,b)}}
function thr(f,m){n++;try{f();bad++;console.log('NO THROW',m)}catch(e){}}
var R=(function(s){return function(k){s=(s*1103515245+12345)%2147483648;return Math.floor(s/2147483648*k)}})(7);
/* slides and book: addresses */
eq(E.line('47:20:1B:2E:08:EE').sent,'11100010 00000100 11011000 01110100 00010000 01110111','deck ch4 s8');
eq(E.line('1A:2B:3C:4D:5E:6F').sent,'01011000 11010100 00111100 10110010 01111010 11110110','P4-2');
eq(['4A:30:10:21:10:1A','47:20:1B:2E:08:EE','FF:FF:FF:FF:FF:FF','07:01:02:03:04:05','A2:34:45:11:92:F1'].map(function(x){return E.type(x).type}),['unicast','multicast','broadcast','multicast','unicast'],'Example 4.2, P4-3 published');
eq(E.macStr('01011010 00010001 01010101 00011000 10101010 00001111'.split(' ').map(function(x){return parseInt(x,2)})),'5A:11:55:18:AA:0F','P4-1');
/* sizes, times */
eq([E.size(30).padding,E.size(0).frame,E.size(1500).frame,E.size(46).wire*8,E.size(46).padding],[16,64,1518,576,0],'sizes');
eq([E.txTime(12144,100).toFixed(2),E.txTime(512,10),E.txTime(512,100),E.txTime(512,1000),E.prop(2500),E.prop(2500)+10],['121.44',51.2,5.12,0.512,12.5,22.5],'times');
var e=E.efficiency({m:2500,bits:512,mbps:10});eq([e.a.toFixed(2),Math.round(e.eff*100),Math.round(E.efficiency({m:2500,bits:12144,mbps:10}).eff*100)],['0.24',39,94],'deck ch4 s15');
eq([E.maxLength(10),E.maxLength(100),E.maxLength(1000),E.maxLength(1000,4096),E.minFrame(1000,10),E.frames(4000),E.destroyed(2,8000,10),E.destroyed(2,8000,100)],[2500,250,25,200,100,3,3,25],'lengths, P4-6');
eq([E.perStation(12,1).toFixed(2),E.perStation(12,4).toFixed(2)],['0.83','3.33'],'bridging');
/* CRC-32 check value, frame round trips */
eq(E.crc32('123456789'.split('').map(function(c){return c.charCodeAt(0)})).toString(16),'cbf43926','CRC-32 check value');
var f=E.frame('FF FF FF FF FF FF 02 00 00 00 00 0A 08 06'+' 00'.repeat(46));eq([f.dstType,f.src,f.proto],['broadcast','02:00:00:00:00:0A','ARP'],'reply item 5');
var i,k;for(i=0;i<200;i++){var d=[];for(k=0;k<6;k++)d.push(R(256));var s=[R(128)*2,R(256),R(256),R(256),R(256),R(256)],len=R(200),pl=[];for(k=0;k<len;k++)pl.push(R(256));
 var b=E.build({dst:d,src:s,type:'0800',data:pl}),g=E.frame(b.bytes,{fcs:true});eq([g.dst,g.src,g.proto,g.fields[4].note,b.bytes.length,E.fromLine(E.line(d).sent)],[E.macStr(d),E.macStr(s),'IP','no error',Math.max(64,len+18),E.macStr(d)],'round trip');
 eq(E.type(d).type,d.every(function(x){return x===255})?'broadcast':d[0]%2?'multicast':'unicast','type');var c=b.bytes.slice();c[R(c.length)]^=1<<R(8);eq(E.frame(c,{fcs:true}).fields.slice(-1)[0].note,'error','one flipped bit')}
var A=E.buildArp({op:'request',senderMac:'02:00:00:00:00:0A',senderIp:'192.168.1.10',targetIp:'192.168.1.1'}),ar=E.arp(A);eq([A.length,ar.kind,ar.senderIp,ar.targetIp,ar.targetMac],[28,'request','192.168.1.10','192.168.1.1','00:00:00:00:00:00'],'arp');
eq([E.nextHop({from:'192.168.1.10',to:'192.168.1.20',prefix:24,router:'192.168.1.1'}).ask,E.nextHop({from:'192.168.1.10',to:'8.8.8.8',prefix:24,router:'192.168.1.1'}).ask],['192.168.1.20','192.168.1.1'],'next hop');
/* learning: deck ch6 s16, s18 */
var P={A:1,B:2,C:3,D:4},l=E.learn({ports:P,frames:[['A','D'],['D','B'],['B','A'],['C','D']]});
eq(l.steps.map(function(x){return [x.act,x.out]}),[['flood',[2,3,4]],['flood',[1,2,3]],['forward',[1]],['forward',[4]]],'s16');eq(l.steps[2].table,{A:1,D:4,B:2},'Q77');
l=E.learn({ports:P,frames:[['A','B'],['B','A'],['C','A'],['D','C']]});eq([l.floods,l.steps.map(function(x){return x.out.join()}),l.table],[1,['2,3,4','1','1','3'],{A:1,B:2,C:3,D:4}],'s18');
eq(E.learn({ports:{1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8},vlan:{1:1,2:1,5:1,3:2,4:2,6:2,7:3,8:3},frames:[['2','*']]}).steps[0].out,[1,5],'Q110');
/* second method: replay a random trace by scanning the history */
for(i=0;i<200;i++){var fr=[],nm='ABCDEF'.split(''),pp={},vv={};nm.forEach(function(x,j){pp[x]=j+1;vv[x]=R(2)+1});for(k=0;k<8;k++){var a=nm[R(6)],z=nm[R(6)];if(a!==z)fr.push([a,z])}
 var useV=i%2,r=E.learn({ports:pp,frames:fr,vlan:useV?vv:null});fr.forEach(function(x,j){var seen=fr.slice(0,j).some(function(y){return y[0]===x[1]}),same=!useV||vv[x[0]]===vv[x[1]];
  var want=seen?(same?[pp[x[1]]]:[]):nm.filter(function(q){return q!==x[0]&&(!useV||vv[q]===vv[x[0]])}).map(function(q){return pp[q]});eq(r.steps[j].out,want,'replay '+i)})}
/* domains */
var D=E.domains({nodes:{SW:'switch',H1:'hub',H2:'hub',A:'host',B:'host',C:'host',D:'host',E:'host',F:'host'},links:[['SW','H1'],['SW','H2'],['SW','F'],['H1','A'],['H1','B'],['H1','C'],['H2','D'],['H2','E']]});eq([D.nc,D.nb],[3,1],'Q66');
D=E.domains({nodes:{SW:'switch',R:'router',A:'host',B:'host',S2:'switch',C:'host'},links:[['A','SW',{full:1}],['B','SW',{full:1}],['SW','R',{full:1}],['R','S2',{full:1}],['S2','C',{full:1}]]});eq([D.nc,D.nb],[0,2],'router splits broadcasts');
D=E.domains({nodes:{SA:'switch',SB:'switch',A:'host',B:'host',C:'host',D:'host'},links:[['A','SA',{vlan:1}],['B','SA',{vlan:2}],['C','SB',{vlan:1}],['D','SB',{vlan:2}],['SA','SB',{trunk:1}]]});eq([D.nb,D.broadcast.map(function(x){return x.hosts.join('')}).sort()],[2,['AC','BD']],'vlans over a trunk');
for(i=0;i<200;i++){/* second method: flood fill host to host */var N={},L=[],sw=1+R(4),hosts=[];for(k=0;k<sw;k++)N['X'+k]=['hub','switch','router'][R(3)];for(k=1;k<sw;k++)L.push(['X'+k,'X'+R(k)]);for(k=0;k<6;k++){N['h'+k]='host';hosts.push('h'+k);L.push(['h'+k,'X'+R(sw)])}
 var dd=E.domains({nodes:N,links:L});['collision','broadcast'].forEach(function(kind){hosts.forEach(function(h){var seen={},q=[h];seen[h]=1;while(q.length){var u=q.pop();if(u!==h&&(N[u]==='host'||N[u]==='router'||kind==='collision'&&N[u]==='switch'))continue;L.forEach(function(x){var v=x[0]===u?x[1]:x[1]===u?x[0]:null;if(v&&!seen[v]){seen[v]=1;q.push(v)}})}
  var mine=hosts.filter(function(x){return seen[x]}).sort(),g=dd[kind].filter(function(x){return x.hosts.indexOf(h)>=0});eq([g.length,g[0].hosts],[1,mine],kind+' '+i)})})}
eq(E.loop(4).map(function(x){return [x.lan,x.copies]}),[[1,1],[2,2],[1,2],[2,2],[1,2]],'loop s19');
/* spanning tree: deck ch6 s22, s24, s26; Q89, Q90 */
var t=E.stp({switches:{S1:1,S2:12,S3:20,S4:31},links:[['S1','S2'],['S1','S3'],['S2','S3'],['S3','S4']]});eq([t.root,t.blocked],['S1',['S2-S3']],'s22');
t=E.stp({switches:{S1:42,S2:17,S3:8,S4:25},links:[['S1','S2'],['S1','S3'],['S2','S3'],['S3','S4']]});eq([t.root,t.blocked],['S3',['S1-S2']],'s24');
var BK={switches:{S1:1,S2:2,S3:3,S4:4,S5:5},lans:{LAN1:['S1:1','S2:1'],LAN2:['S1:2','S3:1','S4:1'],LAN3:['S2:2','S3:2','S5:1'],LAN4:['S4:2','S3:3','S5:2']},prefer:{LAN4:'S4',LAN3:'S2',S5:'LAN4'},all:true};
t=E.stp(BK);eq([t.root,t.blocked,t.dist],['S1',['S3-LAN3','S3-LAN4','S5-LAN3'],{S1:0,S2:1,S3:1,S4:1,S5:2,LAN1:1,LAN2:1,LAN3:2,LAN4:2}],'s26');eq(t.valid.length,8,'s26 ties: 2 x 2 x 2');
t=E.stp({switches:{A:50,B:14,C:37,D:22},links:[['A','B'],['B','C'],['B','D'],['A','D'],['C','D']]});eq([t.root,t.blocked],['B',['A-D','C-D']],'Q89');
t=E.stp({switches:{S1:1,S2:2,S3:3,S4:4},lans:{LAN1:['S1:1','S2:1'],LAN2:['S1:2','S3:1'],LAN3:['S2:2','S4:1'],LAN4:['S3:2','S4:2']},all:true});eq([t.valid.every(function(v){return v.length===1&&/^S4/.test(v[0])}),t.valid.length],[true,2],'Q87');
for(i=0;i<200;i++){/* second method: BFS distances, tree size, and every valid set spans with the same distances */var m=3+R(4),sws={},ln=[],id=[];for(k=0;k<m;k++){var q;do{q=1+R(90)}while(id.indexOf(q)>=0);id.push(q);sws['S'+k]=q;if(k)ln.push(['S'+R(k),'S'+k])}
 for(k=0;k<3;k++){var x=R(m),y=R(m);if(x!==y&&!ln.some(function(w){return w.indexOf('S'+x)>=0&&w.indexOf('S'+y)>=0}))ln.push(['S'+x,'S'+y])}
 t=E.stp({switches:sws,links:ln,all:true});var rt='S'+id.indexOf(Math.min.apply(0,id));eq(t.root,rt,'root');eq(ln.length-(m-1),t.blocked.length,'count');
 t.valid.forEach(function(v){var use=ln.filter(function(w){return v.indexOf(w.join('-'))<0}),ds={},qq=[rt];ds[rt]=0;while(qq.length){var u=qq.shift();use.forEach(function(w){var o=w[0]===u?w[1]:w[1]===u?w[0]:null;if(o&&ds[o]==null){ds[o]=ds[u]+1;qq.push(o)}})}
  eq(Object.keys(sws).every(function(s){return ds[s]===t.dist[s]}),true,'distances kept')})}
thr(function(){E.bytes('ABC')},'odd');thr(function(){E.mac('AA:BB')},'short');thr(function(){E.size(1501)},'big');thr(function(){E.stp({switches:{A:1,B:1},links:[]})},'same id');
console.log(n+' checks, '+bad+' bad');process.exit(bad?1:0);
