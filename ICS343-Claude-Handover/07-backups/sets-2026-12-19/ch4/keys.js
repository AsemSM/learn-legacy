/* node courses/net343/ch4/_verify/keys.js: bank and own calculation keys against systems/net-switch */
var E=require('../../../../systems/net-switch/engine.js'),fs=require('fs'),QB=[];eval(fs.readFileSync(__dirname+'/../bank.js','utf8'));eval(fs.readFileSync(__dirname+'/../questions.js','utf8').replace(/^var /gm,''));
var I={};QB.forEach(function(q){I[q.id]=q});var n=0,bad=0;function has(id,t){n++;var q=I['Q4-'+id],k=q&&String(q.o[q.a]).replace(/,/g,'');if(!q||k.indexOf(String(t))<0){bad++;console.log('BAD Q4-'+id,k,'want',t)}}
function cell(id,r,c,v){n++;var x=I[id].a.rows[r][c],a=[].concat(x.a)[0];if(String(a).toLowerCase().replace(/[:\s]/g,'')!==String(v).toLowerCase().replace(/[:\s]/g,'')){bad++;console.log('BAD',id,r,c,a,'want',v)}}
has(1,1000/10+' times');has(3,E.txTime(1518*8,100).toFixed(2)+' ');has(4,50*8/1000+' s');has(14,100*5/4);has(16,E.maxLength(100)+' m');has(22,E.txTime(512,1000));has(23,E.maxLength(1000)+' m');has(24,512-100);
has(36,E.size(46).wire*8);has(38,E.size(30).padding+' ');has(39,E.frames(4000));has(40,(10/E.size(10).frame*100).toFixed(1));has(49,'5A:11:55:18:AA:0F');has(50,E.line('1A:2B:3C:4D:5E:6F').sent);has(51,E.line('47:20:1B:2E:08:EE').firstBit+' so the address is '+E.type('47:20:1B:2E:08:EE').type);
has(52,E.prop(2500)+10);has(53,E.minFrame(1000,10)+' bits');has(54,Math.round(E.efficiency({m:2500,bits:512,mbps:10}).eff*100)+'%');has(55,Math.round(E.efficiency({m:2500,bits:12144,mbps:10}).eff*100)+'%');
has(57,(100*10*10e6*8/28800/1e6).toFixed(2));has(58,10*8+' Mbps so Fast');has(59,10*250/1000+' Mbps');has(60,Math.round(50*10*1e5*8/3600/1e3));has(61,E.destroyed(2,8000,10));has(62,E.destroyed(2,8000,100));
has(34,'10101011');
n++;if(E.type(I['Q4-44'].o[I['Q4-44'].a]).type!=='multicast'||I['Q4-44'].o.filter(function(o){return E.type(o).type==='multicast'}).length!==1){bad++;console.log('BAD 44')}
n++;if(I['Q4-221'].o.map(function(o){return E.type(o).type}).filter(function(t){return t==='multicast'}).length!==1||E.type(I['Q4-221'].o[I['Q4-221'].a]).type!=='multicast'){bad++;console.log('BAD 221')}
has(46,'Multicast');
[20,46,500,1500].forEach(function(p,r){var z=E.size(p);cell('G4-4',r,1,z.padding);cell('G4-4',r,2,z.data);cell('G4-4',r,3,z.frame)});
[64,1518].forEach(function(b,r){cell('G4-7',r,1,b*8);[10,100,1000].forEach(function(m,c){cell('G4-7',r,c+2,+E.txTime(b*8,m).toFixed(4))})});
var f=E.frame(I['G4-8'].fig.hex);cell('G4-8',0,1,f.dst);cell('G4-8',1,1,f.dstType);cell('G4-8',2,1,f.src);cell('G4-8',3,1,f.type);cell('G4-8',4,1,f.proto);
E.line('5B08C4000000').rows.slice(0,3).forEach(function(x,r){cell('G4-9',r,1,x.bin);cell('G4-9',r,2,x.sent)});
[1,2,4,24].forEach(function(s,r){cell('G4-15',r,1,s);cell('G4-15',r,2,24/s);cell('G4-15',r,3,+E.perStation(24,s).toFixed(2))});
[[100,512],[1000,512],[1000,4096]].forEach(function(x,r){cell('G4-18',r+1,2,E.txTime(x[1],x[0]));cell('G4-18',r+1,3,E.maxLength(x[0],x[1]))});
I['G4-16'].fig.forEach(function(g,i){n++;var N={};g.nodes.forEach(function(x){N[x.id]=x.t||'host'});var d=E.domains({nodes:N,links:g.links.map(function(l){return [l.a,l.b]})}).nc,p=I['G4-16'].parts[i];if(+p.sel[p.a]!==d){bad++;console.log('BAD G4-16',i,d)}});
n++;if(E.nextHop({from:'172.16.5.20',to:'172.16.9.7',prefix:24,router:'172.16.5.1'}).ask!=='172.16.5.1')bad++;
console.log(QB.length+' items, '+n+' key checks, '+bad+' bad');process.exit(bad?1:0);
