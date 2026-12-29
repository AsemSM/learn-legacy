/* node courses/net343/ch8/_verify/check_keys.js : bank calculation keys and own items against the net-route engine */
const fs=require('fs'),path=require('path'),R=path.resolve(__dirname,'../../../..'),E=require(R+'/systems/net-route/engine.js');
let n=0,bad=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log('BAD',m)}};
const QB=[],K={use:()=>E};new Function('QB','K',fs.readFileSync(R+'/courses/net343/ch8/questions.js','utf8')+fs.readFileSync(R+'/courses/net343/ch8/bank.js','utf8'))(QB,K);
const B={},I=Infinity;QB.forEach(q=>B[q.id]=q);const key=k=>String(B['Q8-'+k].o[B['Q8-'+k].a]);const is=(k,...t)=>t.forEach(x=>ok(key(k).includes(x),`Q8-${k}: key "${key(k)}" has no "${x}"`));
const G7=E.graph(E.G7),G4=E.graph(E.G4),SQ=E.graph('A-B 5, A-C 4, B-D 2, C-D 6');
is(2,''+12*11);is(3,'12');is(4,''+E.tree(G7,'A').D.F);is(5,E.tree(G7,'D').paths.G.join(' → '),'cost '+E.tree(G7,'D').D.G);is(8,'8');
is(10,'4');const c=E.converged(G4);is(12,'[2, 0, 5, 5, 4, ∞, ∞]');is(13,'F changes','6');is(14,'['+'ABCD'.split('').map(y=>E.fmt(E.dvInit(G4).D.C[y])).join(', ')+']');is(15,'[5, 2, 0, 4]');
const adv=(x,v,m)=>{const a=E.advertise(c,x,v,m);return '['+'ABCD'.split('').map(y=>E.fmt(a[y])).join(', ')+']'};is(16,adv('A','B','poison'));is(17,adv('D','B','poison'));is(19,'C is left out');
ok(E.tree(E.change(G4,'A-D',1),'B').D.D===4,'q20');is(20,'from 5 to 4');is(21,''+E.tree(E.change(G4,'B-C'),'A').D.C);const g5=E.graph('A-B 3, A-D 6, B-C 2, B-D 5, C-D 4, D-E 1'),t=E.table(g5,'B').find(r=>r.dest==='E');is(22,'Cost '+t.cost,'next hop '+t.next);
is(24,'3, through B');is(29,''+E.lsdb(G7).flat().filter(v=>v===I).length);const d=E.dijkstra(G7,'A');is(34,'Iteration '+d.order.indexOf('C'),'cost '+d.D.C);ok(E.table(G7,'A').filter(r=>r.next==='D').map(r=>r.dest).join()==='D','q35');is(35,'Only D');
const tb=Object.fromEntries(E.table(G7,'B').map(r=>[r.dest,r.next]));is(36,'To D: '+tb.D,'to F: '+tb.F,'to G: '+tb.G);is(37,E.dijkstra(SQ,'A').order.slice(1).join(', '));
const tr=(G,r)=>E.tree(G,r).edges.map(e=>e.slice().sort().join('')).sort().join(' '),pic=k=>B['Q8-'+k].fig[1].list[B['Q8-'+k].a].tree.map(e=>e.slice().sort().join('')).sort().join(' ');ok(pic(9)===tr(G7,'G'),'q9 '+pic(9));ok(pic(38)===tr(SQ,'A'),'q38 '+pic(38));
const a5='A-B 1, B-C 1, A-D 1, B-E 1, C-E 1';is(43,E.pvStable(a5).D.E.join(', '));ok(!E.pvStable(a5,{C:['B']}).C.A.length,'q44');is(44,'Empty');
/* q45: A itself picks its paths: fewest nodes, C never in the middle (breadth-first, C is not expanded) */
const P45=E.graph('A-B 1, A-C 1, B-C 1, B-D 1, C-D 1, C-E 1, D-E 1'),seen={A:1},es=[];for(let f=['A'];f.length;){const nx=[];f.forEach(x=>{if(x==='C')return;E.nbr(P45,x).forEach(y=>{if(!seen[y]){seen[y]=1;es.push([x,y].sort().join(''));nx.push(y)}})});f=nx}ok(es.sort().join(' ')===pic(45),'q45 '+es);
const ch={N1:['R1'],N2:['R1','R2'],N3:['R2','R3'],N4:['R3','R4'],N5:['R4']},h=E.netTables(ch);is(52,''+h.R1.N5[0]);is(53,'Cost '+h.R3.N1[0],h.R3.N1[1]);const u=E.ripReceive({N1:[1,''],N2:[1,'']},'R2',{N1:[2,''],N2:[1,''],N3:[1,''],N4:[2,''],N5:[3,'']}).table;is(54,'N4: '+u.N4.join(' via '),'N5: '+u.N5.join(' via '));
is(55,'16');const one=(o,w,m)=>E.ripReceive({N:o},w,{N:[m,'']}).table.N;is(56,'Cost '+one([3,'R2'],'R2',5).join(' via '));is(57,'Cost '+one([4,'R3'],'R2',2).join(' via '));is(58,'Cost '+one([2,'R3'],'R2',4).join(' via '));
is(59,`(1, 6, ${[70,90,110,210].filter(x=>x<120).length})`);is(60,'(1, 10, 0)');is(65,''+E.netTables({N1:['R1'],N2:['R1','R2'],N3:['R2','R3'],N4:['R3']},{N1:4,N2:2,N3:6,N4:3}).R3.N1[0]);is(73,''+(E.ibgp(4)+E.ibgp(3)+3));is(74,''+E.ibgp(6));
is(81,['The LOCAL-PREF 400 route','The LOCAL-PREF 300 route'][E.bgpBest('AS1',[{pref:400,path:[1,2,3]},{pref:300,path:[1,2]}]).best]);is(82,'(AS4, AS9)');is(83,'Drops');is(80,'200.10.8.0/22');is(66,'89');
/* own items: every blank, in order */
const g=(id,vals)=>{const out=[];B[id].a.rows.forEach(r=>r.forEach(c=>{(c&&c.parts||[c]).forEach(x=>{if(x&&typeof x==='object'&&'a'in x)out.push(Array.isArray(x.a)?x.a[0]:x.a)})}));ok(JSON.stringify(out)===JSON.stringify(vals.map(String)),id+' '+JSON.stringify(out)+' vs '+JSON.stringify(vals))};
const te=Object.fromEntries(E.table(G7,'E').map(r=>[r.dest,r]));g('G8-1',['A','C','D','G'].flatMap(k=>[te[k].cost,te[k].next]));g('G8-2',[11,10,'∞',9,9,'d']);
const s=E.dvInit(G7),r=E.receive({x:'C',D:s.D.C,N:s.N.C,w:'B',c:5,V:s.D.B}).D;g('G8-3',[r.A,r.B,r.C,'∞',E.fmt(r.D),9,r.E,'∞',r.F,'∞',r.G]);
g('G8-4',E.countToInfinity().slice(1,3).flatMap(x=>[x.A,x.B]).map(E.fmt).concat([E.countToInfinity()[3].B,E.countToInfinity()[4].A]));
const M=E.lsdb(E.GH);g('G8-6',[[0,2],[0,3],[0,4],[1,1],[1,3],[2,3],[2,4],[3,4],[4,1]].map(q=>E.fmt(M[q[0]][q[1]])));
const w=d.rows,cell=(k,x)=>w[k].D[x]===I?'∞':w[k].D[x]+' '+w[k].P[x];g('G8-7',[w[3].added,cell(3,'C'),cell(3,'F'),cell(3,'G'),w[4].added,cell(4,'F'),cell(4,'G')]);
const P6='A-B 1, B-C 1, B-D 1, C-D 1, C-E 1, D-E 1',q=E.pvReceive(P6,E.pvInit(P6),'A','B').P.A;g('G8-9',['A','B','C','D','E'].map(y=>q[y].join(', ')||'-'));g('G8-11',[600+180,16,600+180+120]);
const o5=E.netTables(ch,{N1:2,N2:7,N3:1,N4:4,N5:3});g('G8-13',[h.R1.N5[0],o5.R1.N5[0],'N4, N3, N2, N1',h.R4.N1[0],o5.R4.N1[0],h.R2.N3[0],o5.R2.N3[0]]);
ok(E.bgpBest('AS6',[{pref:100,path:['AS2','AS9']},{pref:400,path:['AS3','AS6','AS9']},{pref:300,path:['AS4','AS5','AS9']},{pref:300,path:['AS1','AS2','AS7','AS9']},{pref:200,path:['AS8','AS9']}]).best===2,'G8-15');
QB.forEach(q=>{if(q.kind==='mcq'){ok(q.o.length===4&&q.a>=0&&q.a<4,q.id+' shape');if(q.miss)ok(!(q.a in q.miss)&&Object.keys(q.miss).length===3,q.id+' miss map')}});
console.log('ch8 keys: '+n+' checks, '+bad+' bad; '+QB.length+' items');
process.exit(bad?1:0);
