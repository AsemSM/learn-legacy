/* node courses/net343/ch6/_verify/keys.js: bank, own items and problem sets of ch6 against systems/net-switch */
var E=require('../../../../systems/net-switch/engine.js'),fs=require('fs'),BK=__dirname+'/../../booklets/',n=0,bad=0;
function load(f){var QB=[];eval(fs.readFileSync(f,'utf8').replace(/^var /gm,''));return QB}
var I={};load(__dirname+'/../bank.js').concat(load(__dirname+'/../questions.js')).forEach(function(q){I[q.id]=q});
function no(m){bad++;console.log('BAD',m)}
function nz(s){return String(s).toLowerCase().replace(/[:\s]/g,'').split(',').sort().join()}
function key(x){return [].concat(x.a)[0]}
function cell(Q,r,c,v,m){n++;var x=Q.a.rows[r][c];if(typeof x==='string')x={a:x.replace(/, /g,',')};if(x.parts)x=x.parts[m];if(nz(key(x))!==nz(v))no((Q.id||'')+' '+r+','+c+' is '+key(x)+' want '+v)}
function bank(id,t){n++;var q=I['Q6-'+id];if(!q){console.log('note: Q6-'+id+' is not in the bank any more');return}var k=q.o[q.a];if(k.indexOf(t)<0)no('Q6-'+id+' '+k+' want '+t)}
function dom(o){var N={};o.nodes.forEach(function(x){N[x.id]=x.t||'host'});return E.domains({nodes:N,links:o.links.map(function(l){return [l.a,l.b]})})}
/* bank */
bank(64,2*10+' Mbps');bank(65,E.perStation(12,1).toFixed(2)+' Mbps before, '+E.perStation(12,4).toFixed(2));
var d=dom(eval('('+fs.readFileSync(__dirname+'/../bank.js','utf8').match(/"id": "Q6-66"[^\n]*"fig":(\{.*\})\}/)[1]+')'));bank(66,d.nc+' collision domains and '+d.nb+' broadcast');
var P={A:1,B:2,C:3,D:4},l=E.learn({ports:P,frames:[['A','B'],['B','A'],['C','A'],['D','C']]});bank(76,String(l.floods));
n++;l=E.learn({ports:P,frames:[['A','D'],['D','B'],['B','A']]});var want=Object.keys(l.table).map(function(k){return '<tr><td>'+k+'</td><td>'+l.table[k]+'</td></tr>'}).join('');if(I['Q6-77'].o[I['Q6-77'].a].indexOf(want)<0)no('Q6-77');
bank(78,E.learn({ports:P,table:{A:1,D:4},frames:[['D','B']]}).steps[0].out.join(', ').replace(/, (\d)$/,' and $1'));bank(86,'12');bank(90,String(9-5));
var N4={switches:{A:50,B:14,C:37,D:22},links:[['A','B'],['B','C'],['B','D'],['A','D'],['C','D']]},t=E.stp(N4);bank(88,t.root+' (ID 14)');n++;var lab=I['Q6-89'].o[I['Q6-89'].a].match(/blocked links ([^"]*)"/)[1];if(nz(lab.replace(/ to /g,'-'))!==nz(t.blocked.join()))no('Q6-89 '+lab);
t=E.stp({switches:{S1:1,S2:2,S3:3,S4:4},lans:{LAN1:['S1:1','S2:1'],LAN2:['S1:2','S3:1'],LAN3:['S2:2','S4:1'],LAN4:['S3:2','S4:2']},all:true});n++;if(!t.valid.every(function(v){return /^S4/.test(v[0])})||I['Q6-87'].o[I['Q6-87'].a]!=='S4')no('Q6-87');
bank(93,String(E.loop(1)[1].copies));bank(110,E.learn({ports:{1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8},vlan:{1:1,2:1,3:2,4:2,5:1,6:2,7:3,8:3},frames:[['2','*']]}).steps[0].out.join(' and '));
/* book trees, both ways of naming the ports */
[['P6-6',{S1:1,S2:2,S3:3,S4:4}],['P6-7',{S1:1,S2:2,S3:3}]].forEach(function(x){n++;var q=I[x[0]],L={},id={};q.graph.edges.forEach(function(e){(L[e.lan]=L[e.lan]||[]).push(e.sw+':'+(e.p||''));id[e.sw+'-'+e.lan]=e.id});
 var v=E.stp({switches:x[1],lans:L,all:true}).valid.map(function(s){return s.map(function(k){return id[k]}).sort().join()}).sort().join('|'),w=q.valid.map(function(s){return s.slice().sort().join()}).sort().join('|');if(v!==w)no(x[0]+' '+v+' / '+w)});
/* own items */
function trace(Q,o,c){E.learn(o).steps.forEach(function(s,r){if(c.act!=null)cell(Q,r,c.act,s.act);cell(Q,r,c.out,s.out.join()||'none');if(c.learn!=null)cell(Q,r,c.learn,s.learned?s.learned.station+'-'+s.learned.port:'none')})}
trace(I['G6-3'],{ports:{A:1,B:2,C:3,D:4,E:5},frames:[['C','A'],['A','C'],['E','B'],['A','E'],['B','A']]},{out:1,learn:2});
l=E.learn({ports:{B:2,C:3,A:4},table:{A:1,B:2},all:[1,2,3,4],frames:[['C','A'],['A','B'],['C','A']]}).steps;l.forEach(function(s,r){cell(I['G6-4'],r,1,s.out.join());cell(I['G6-4'],r,2,s.table.A)});
n++;if(E.learn({ports:{A:1,B:1,C:2,D:3},table:{A:1,B:1},frames:[['A','B']]}).steps[0].out.length)no('G6-5');
var f=I['G6-7'].fig;t=E.stp({switches:f.switches,links:f.links});cell(I['G6-7'],0,1,t.root);['S1','S2','S4','S5'].forEach(function(s,i){cell(I['G6-7'],1,1,t.dist[s],i)});cell(I['G6-7'],2,1,t.parent.S4);cell(I['G6-7'],3,1,t.tree.length);cell(I['G6-7'],4,1,t.blocked.join());
I['G6-8'].fig.forEach(function(g,r){d=dom(g);cell(I['G6-8'],r,1,d.nc);cell(I['G6-8'],r,2,d.nb)});
var p9={},v9=I['G6-10'].fig.vlan;for(var i=1;i<10;i++)p9[i]=i;[['3','*'],['8','*'],['4','7'],['1','2']].forEach(function(x,r){cell(I['G6-10'],r,1,E.learn({ports:p9,vlan:v9,table:p9,frames:[x]}).steps[0].out.join()||'none')});
trace(I['CA6-A3'],{ports:P,frames:[['A','B'],['B','A'],['C','A'],['D','C']]},{act:1,out:2,learn:3});
f=I['CA6-A4'].fig;t=E.stp({switches:f.switches,links:f.links});cell(I['CA6-A4'],0,1,t.root);cell(I['CA6-A4'],1,1,t.blocked.join());
/* problem sets */
function set(s){return load(BK+s+'/questions.js')}
var Q=set('ch6-be-the-switch'),P5={A:1,B:2,C:3,D:4,E:5};trace(Q[0],{ports:P5,frames:[['B','D'],['D','B'],['A','E'],['D','A'],['C','*'],['E','C']]},{act:1,out:2});var T4=E.learn({ports:P5,frames:[['B','D'],['D','B'],['A','E'],['D','A']]}).table;['A','B','C','D','E'].forEach(function(h,c){cell(Q[1],0,c,T4[h]||'none')});
/* two switches: run each with its own table and pass frames over port 3 */
Q=set('ch6-two-switches');var TX={},TY={};function one(T,port,local,fr,inp){var ps=Object.assign({},local);ps[fr[0]]=inp;var r=E.learn({ports:ps,all:[1,2,3],table:T,frames:[[fr[0],fr[1],inp]]});Object.assign(T,r.table);return r.steps[0].out}
[['A','D'],['D','A'],['B','A']].forEach(function(fr,r){var X={A:1,B:2},Y={C:1,D:2},ox=[],oy=[];if(X[fr[0]]){ox=one(TX,0,X,fr,X[fr[0]]);if(ox.indexOf(3)>=0)oy=one(TY,0,Y,fr,3)}else{oy=one(TY,0,Y,fr,Y[fr[0]]);if(oy.indexOf(3)>=0)ox=one(TX,0,X,fr,3)}cell(Q[0],r,1,ox.join()||'none');cell(Q[0],r,2,oy.join()||'none')});
['A','B','C','D'].forEach(function(h,c){cell(Q[1],0,c+1,TX[h]||'none');cell(Q[1],1,c+1,TY[h]||'none')});
Q=set('ch6-loop');E.loop(3).slice(1).forEach(function(x,r){cell(Q[0],r,1,x.lan===2?'LAN 1':'LAN 2');cell(Q[0],r,2,x.copies);cell(Q[0],r,3,x.table.A===1?2:1)});
Q=set('ch6-tree-1');var SW={S1:64,S2:11,S3:35,S4:9,S5:50,S6:22},LK=[['S1','S2'],['S1','S3'],['S2','S4'],['S3','S4'],['S3','S5'],['S4','S6'],['S5','S6'],['S1','S5']];t=E.stp({switches:SW,links:LK});cell(Q[0],0,1,t.root);['S1','S2','S3','S5','S6'].forEach(function(s,i){cell(Q[0],i+1,1,t.dist[s])});cell(Q[1],0,1,t.parent.S1);cell(Q[1],1,1,t.parent.S5);cell(Q[2],0,1,t.tree.length);cell(Q[2],1,1,t.blocked.join());
t=E.stp({switches:SW,links:LK.filter(function(x){return x.join('-')!=='S2-S4'})});cell(Q[3],0,1,t.parent.S1);cell(Q[3],1,1,t.parent.S2);cell(Q[3],2,1,t.dist.S2);cell(Q[3],3,1,t.blocked.join());
Q=set('ch6-tree-2');t=E.stp({switches:{S1:1,S2:2,S3:3,S4:4},lans:{LAN1:['S1:1','S2:1'],LAN2:['S1:2','S3:1'],LAN3:['S2:2','S4:1'],LAN4:['S2:3','S3:2','S4:2'],LAN5:['S4:3']}});['LAN1','LAN2','S2','S3','LAN3','LAN4','S4','LAN5'].forEach(function(x,r){cell(Q[0],r,1,t.dist[x])});cell(Q[1],0,1,t.parent.LAN3);cell(Q[1],1,1,t.parent.LAN4);cell(Q[1],2,1,t.parent.LAN5);cell(Q[1],3,1,t.parent.S4.replace('LAN','LAN '));cell(Q[2],0,1,t.roles.filter(function(r){return r.role==='blocked'}).map(function(r){return r.sw+'-'+r.port}).join());
Q=set('ch6-domains');var hs=['a','b','c','d','e','f','g','h'];function net(c,ex,at){var N={},L=ex.slice();Object.assign(N,c);hs.forEach(function(h,i){N[h]='host';L.push([h,at(i)])});return E.domains({nodes:N,links:L})}
[net({H:'hub'},[],function(){return 'H'}),net({S:'switch'},[],function(){return 'S'}),net({S:'switch',T:'switch'},[['S','T']],function(i){return i<4?'S':'T'}),net({S:'switch',T:'switch',R:'router'},[['S','R'],['R','T']],function(i){return i<4?'S':'T'})].forEach(function(x,r){cell(Q[0],r,1,x.nc);cell(Q[0],r,2,x.nb)});
Q=set('ch6-vlans');var X={1:1,2:1,3:2,4:3,5:2},Y={1:2,2:1,3:3,4:3,5:1};function bc(M,p,v){return Object.keys(M).filter(function(k){return M[k]===v&&+k!==p})}
cell(Q[0],0,1,bc(X,1,1).concat(6).join());cell(Q[0],2,1,bc(Y,0,1).join());cell(Q[1],0,1,bc(Y,3,3).concat(6).join());cell(Q[1],1,1,bc(X,0,3).join());cell(Q[1],2,1,bc(Y,3,3).length+bc(X,0,3).length);cell(Q[2],1,1,bc(X,0,2).length+bc(Y,0,2).length);var X2=Object.assign({},X,{5:1});cell(Q[3],2,1,bc(X2,1,1).concat(6).join());
console.log(Object.keys(I).length+' items, '+n+' key checks, '+bad+' bad');process.exit(bad?1:0);
