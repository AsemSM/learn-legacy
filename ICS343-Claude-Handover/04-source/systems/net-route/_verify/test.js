/* node systems/net-route/_verify/test.js : the slides' examples, the homework numbers, published answers, random cases against Floyd-Warshall */
const E=require('../engine.js'),as=require('assert');let n=0;const eq=(a,b,m)=>{n++;as.deepStrictEqual(a,b,m)},I=Infinity;
const row=(D,k)=>k.split('').map(x=>D[x]);
// slides: trees of the 7-node graph, all roots
const T={A:[0,2,7,3,6,8,9],B:[2,0,5,5,4,6,7],C:[7,5,0,10,6,4,3],D:[3,5,10,0,5,7,8],E:[6,4,6,5,0,2,3],F:[8,6,4,7,2,0,1],G:[9,7,3,8,3,1,0]};
for(const r in T)eq(row(E.tree(E.G7,r).D,'ABCDEFG'),T[r],'tree '+r);
const d=E.dijkstra(E.G7,'A');eq(d.order,[...'ABDECFG']);eq(d.rows[4].D.G,10);eq(d.rows[4].added,'C');eq(d.rows[5].D.G,9);eq(d.rows[1].D,{A:0,B:2,C:7,D:3,E:6,F:I,G:I});eq(d.ties.length,0);
// slides: boot vectors and B's two updates
const s=E.dvInit(E.G7);eq(row(s.D.E,'ABCDEFG'),[I,4,I,5,0,2,I]);
let r1=E.receive({x:'B',D:s.D.B,N:s.N.B,w:'A',c:2,V:s.D.A});eq(row(r1.D,'ABCDEFG'),[2,0,5,5,4,I,I]);
let r2=E.receive({x:'B',D:r1.D,N:r1.N,w:'E',c:4,V:s.D.E});eq(row(r2.D,'ABCDEFG'),[2,0,5,5,4,6,I]);
// slides: count to infinity
const c=E.countToInfinity().map(x=>[x.A,x.B]);eq(c.slice(0,5),[[1,2],[I,2],[3,2],[3,4],[5,4]]);eq(c[c.length-1],[I,I]);
// slides: second exercise graph
const x=E.table(E.GX,'A');eq(x.map(t=>t.cost),[0,4,5,3,6,7,8]);eq(x.map(t=>t.direct||!t.next?'-':t.next),['-','-','-','-','D','B','B']);
// slides: path vectors
const P5='A-B, B-C, B-D, C-D, C-E, D-E';let p=E.pvInit(P5);eq(p.C.A,[]);let q=E.pvReceive(P5,p,'C','B');eq(q.P.C.A,[...'CBA']);let q2=E.pvReceive(P5,q.P,'C','D');eq(q2.P.C,q.P.C);
// slides: RIP and OSPF chains, the RIP autonomous system
const ch={N1:['R1'],N2:['R1','R2'],N3:['R2','R3'],N4:['R3']};eq(E.netTables(ch).R1,{N1:[1,''],N2:[1,''],N3:[2,'R2'],N4:[3,'R2']});eq(E.netTables(ch,{N1:4,N2:5,N3:3,N4:4}),{R1:{N1:[4,''],N2:[5,''],N3:[8,'R2'],N4:[12,'R2']},R2:{N1:[9,'R1'],N2:[5,''],N3:[3,''],N4:[7,'R3']},R3:{N1:[12,'R2'],N2:[8,'R2'],N3:[3,''],N4:[4,'']}});
const as4={N1:['R1'],N2:['R1'],N3:['R1','R2'],N4:['R2','R3'],N5:['R2','R4'],N6:['R3','R4']};const f=E.netTables(as4);eq(f.R1,{N1:[1,''],N2:[1,''],N3:[1,''],N4:[2,'R2'],N5:[2,'R2'],N6:[3,'R2']});eq(f.R4,{N1:[3,'R2'],N2:[3,'R2'],N3:[2,'R2'],N4:[2,f.R4.N4[1]],N5:[1,''],N6:[1,'']});
eq(E.ripReceive({N1:[1,''],N2:[1,''],N3:[1,'']},'R2',{N3:[1,''],N4:[1,''],N5:[1,'']}).table,{N1:[1,''],N2:[1,''],N3:[1,''],N4:[2,'R2'],N5:[2,'R2']});
eq(E.ripReceive({N7:[3,'R2']},'R2',{N7:[5,'']}).table.N7,[6,'R2']);eq(E.ripReceive({N9:[2,'R3']},'R2',{N9:[4,'']}).table.N9,[2,'R3']);eq(E.ripReceive({N7:[3,'R2']},'R2',{N7:[I,'']}).table.N7[0],I);
// homework graph: costs from S, then A-C fails, column C
eq(row(E.tree(E.GH,'S').D,'SRABC'),[0,4,3,7,5]);
const R=E.failure(E.GH,'A-C',{dests:['C']}).rounds.map(k=>'SRAB'.split('').map(z=>k.D[z].C));eq(R,[[5,4,2,4],[5,4,6,4],[8,7,6,4],[9,7,9,4],[11,7,9,4],[11,7,9,4]]);
// published odd answers: P8-1, P8-9, P8-13 and the book network after good and bad news
eq(E.bellman({edges:'x-a 2, x-b 1, x-c 3, x-d 1, a-y 99, b-y 99, c-y 99, d-y 99'},'x','y',{a:5,b:6,c:4,d:3}).min,4);
const c4=E.converged(E.G4);eq(E.advertise(c4,'A','B','split'),{A:0,B:3,D:6});eq(E.advertise(c4,'A','B','poison'),{A:0,B:3,C:I,D:6});eq(E.advertise(c4,'D','B','poison'),{A:6,B:5,C:4,D:0});
eq(E.table(E.G7,'B').map(t=>[t.cost,t.next]),[[2,'A'],[0,''],[5,'C'],[5,'A'],[4,'E'],[6,'E'],[7,'E']]);
eq(E.tree(E.change(E.graph(E.G4),'A-D',1),'B').D,{A:3,B:0,C:2,D:4});eq(E.tree(E.change(E.graph(E.G4),'B-C'),'A').D.C,10);
eq(E.ibgp(4)+E.ibgp(3)+3,12);eq(E.bgpBest('AS1',[{path:['AS7','AS2','AS9'],pref:400},{path:['AS4','AS9'],pref:300}]).best,0);eq(E.bgpBest('AS5',[{path:['AS3','AS5','AS8']}]).best,null);
eq(E.flood(E.G7,'A').wave,{A:0,B:1,D:1,C:2,E:2,F:3,G:3});eq(E.lsdb(E.G7).flat().filter(v=>v===I).length,24);
// random graphs: Dijkstra, tables and stable distance vectors against Floyd-Warshall; every alternative order accepted
let seed=7;const rnd=k=>(seed=(seed*1103515245+12345)%2147483648)/2147483648*k|0;
for(let t=0;t<200;t++){const N=3+rnd(5),L='ABCDEFGH'.slice(0,N).split(''),ed=[];for(let i=1;i<N;i++)ed.push([L[i],L[rnd(i)],1+rnd(9)]);for(let k=0;k<N;k++){const a=L[rnd(N)],b=L[rnd(N)];if(a!==b&&!ed.some(e=>e.includes(a)&&e.includes(b)))ed.push([a,b,1+rnd(9)])}
 const G=E.graph({edges:ed}),F={};L.forEach(a=>{F[a]={};L.forEach(b=>F[a][b]=E.cost(G,a,b))});L.forEach(k=>L.forEach(i=>L.forEach(j=>{F[i][j]=Math.min(F[i][j],F[i][k]+F[k][j])})));
 const V=E.dvRounds(G);as(V.done);L.forEach(a=>{eq(E.dijkstra(G,a).D,F[a]);eq(V.rounds.at(-1).D[a],F[a]);E.table(G,a).forEach(r=>eq(E.pathCost(G,r.path),r.cost));E.allPaths(G,a,L[0]).forEach(p=>eq(E.pathCost(G,p),F[a][L[0]]))});
 const o=E.dijkstra(G,'A').order;eq(E.dijkstra(G,'A',{order:o.slice(1)}).ok,true);
 const g=ed[rnd(ed.length)],H=E.change(G,g[0]+'-'+g[1]),Q=E.failure(G,g[0]+'-'+g[1],{inf:60,max:200}),W=E.converged(H);as(Q.done);L.forEach(a=>L.forEach(b=>eq(Q.rounds.at(-1).D[a][b],W.D[a][b]===I?I:W.D[a][b])))}
console.log('net-route engine: '+n+' checks, 0 bad');
