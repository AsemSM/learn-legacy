// Checks every count and path ch9 states (slides, checks, Practice) with the test-graph engine.
// Run: node courses/swe326/ch9/_verify/keys.js
const fs=require('fs'),path=require('path');
const TG=new Function(fs.readFileSync(path.join(__dirname,'../../../../systems/test-graph/engine.js'),'utf8')+'\nreturn TGE;')();
const assert=(c,m)=>{if(!c){console.log('FAIL',m);process.exitCode=1}else console.log('ok  ',m)};
// ATM withdraw activity graph, nodes numbered in reading order (ch9 widgets ch9_ATM)
const E=[[1,2],[2,4],[2,3],[4,5],[5,6],[6,8],[6,7],[7,8],[7,9],[9,10],[10,12],[10,11],[11,4],[11,8],[12,13],[13,14],[14,15],[15,16],[15,19],[16,17],[16,19],[17,18],[17,19],[18,20],[18,19],[20,21],[21,22],[22,23]];
const G=TG.graph({edges:E,init:[1],final:[3,8,19,23]});
assert(G.nodes.length===23,'23 nodes');assert(E.length===28,'28 edges');
const P=[1,2,4,5,6,7,9,10],T=[12,13,14,15];
const NC=[[1,2,3],[1,2,4,5,6,8],[...P,12,13,14,15,19],[...P,11,4,5,6,7,9,10,...T,16,17,18,20,21,22,23]];
let s=TG.satisfies(G,NC,'NC');assert(s.ok,'NC: 4 tests cover 23 nodes');assert(TG.minimal(G,NC,'NC').minimal,'NC set minimal');
var L3=[...P,11,4,5,6,7,9,10,11,4,5,6,7,9,10,11,8];
const EC=[[1,2,3],[1,2,4,5,6,8],[1,2,4,5,6,7,8],L3,[...P,...T,19],[...P,...T,16,19],[...P,...T,16,17,19],[...P,...T,16,17,18,19],[...P,...T,16,17,18,20,21,22,23]];
s=TG.satisfies(G,EC,'EC');assert(s.ok,'EC: 9 tests cover 28 edges');assert(TG.minimal(G,EC,'EC').minimal,'EC set minimal');
const intoFinal=E.filter(e=>[3,8,19,23].includes(e[1])).length;assert(intoFinal===9,'9 edges end at a final node');
// infeasible graph path: 3rd try rule
assert(TG.isTestPath(G,[...P,11,8]),'[1,2,4,5,6,7,9,10,11,8] is a test path of the graph');
// complete paths with the 3-try limit: enumerate test paths where node 11 visited at most 3 times and 11->8 only on 3rd visit, 11->4 only before
function walk(p,tries,out,sem){const n=p[p.length-1];if(G.final.includes(n)){out.push(p.slice());return}
  for(const [a,b] of E){if(a!==n)continue;
    if(n===11&&b===8&&tries<3)continue; if(n===11&&b===4&&tries>=3)continue;
    if(sem&&tries>0&&(n===6&&b===8||n===7&&b===8))continue; // card cannot become expired or lost between tries
    p.push(b);walk(p,b===11?tries+1:tries,out,sem);p.pop()}}
var all=[];walk([1],0,all,false);let sem=[];walk([1],0,sem,true);
console.log('complete paths with the 3-try limit:',all.length,' that make sense (card does not change between tries):',sem.length);
assert(all.length===23,'23 complete paths with the limit');assert(sem.length===19,'19 scenarios');
// every scenario feasible set covers EC? scenario set = sem ; SPC with S=sem subsumes EC
s=TG.satisfies(G,sem,'EC');assert(s.ok,'all 19 scenarios cover every edge');
// favourite three scenarios miss edges
const fav=[[...P,...T,16,17,18,20,21,22,23],[...P,11,4,5,6,7,9,10,...T,16,17,18,20,21,22,23],[1,2,3]];
s=TG.satisfies(G,fav,'EC');console.log('3 favourite scenarios miss',s.missing.length,'edges:',s.missing.join(' '));
module.exports={G,E,NC,EC,sem};

// ---------- problem sets (booklets ex-7-6-1, ex-7-6-atm, ex-7-6-draw) ----------
{const vm=require('vm'),{A,B,C,plain}=require('./graphs.js');
 const load=set=>{const ctx={QB:[]};ctx.QB.push=(...a)=>ctx.QB.splice(ctx.QB.length,0,...a);vm.createContext(ctx);const d=path.join(__dirname,'../../booklets',set);
   vm.runInContext(fs.readFileSync(path.join(d,'booklet.js'),'utf8').replace('BOOKLET=','this.BOOKLET='),ctx);vm.runInContext(fs.readFileSync(path.join(d,'questions.js'),'utf8'),ctx);return ctx};
 const tg=b=>TG.graph({nodes:b.graph.nodes,edges:b.graph.edges.split(',').map(s=>s.trim().split('-')),init:b.graph.initial,final:b.graph.final});
 // bounded loop count: complete paths where the PIN loop (edge into the tries branch) is taken at most 3 times
 function complete(G,loopB,back,stop){const out=[];(function w(p,t){const n=p[p.length-1];if(G.final.map(String).includes(String(n))){out.push(p.slice());return}
   for(const [a,b] of G.edges){if(String(a)!==String(n))continue;let t2=t;if(String(b)===String(loopB))t2++;
     if(String(n)===String(loopB)&&String(b)===String(back)&&t>=3)continue;if(String(n)===String(loopB)&&String(b)===String(stop)&&t<3)continue;p.push(b);w(p,t2);p.pop()}})([1],0);return out}
 // ex-7-6-1: graphs A and B
 const GA=TG.graph(plain(A)),GB=TG.graph(plain(B));
 assert(GA.nodes.length===15&&plain(A).edges.length===15,'Get Balance graph: 15 nodes, 15 edges');
 assert(GB.nodes.length===17&&plain(B).edges.length===18,'Transfer Funds graph: 17 nodes, 18 edges');
 const cA=complete(GA,7,4,8),cB=complete(GB,7,4,8);
 assert(cA.length===8,'Get Balance: 8 scenarios (got '+cA.length+')');assert(cB.length===11,'Transfer Funds: 11 scenarios (got '+cB.length+')');
 assert(TG.satisfies(GA,cA,'EC').ok&&TG.satisfies(GB,cB,'EC').ok,'scenarios of both use cases cover every edge');
 assert(TG.minimumSize(GA,'EC').size===4&&TG.minimumSize(GB,'EC').size===5,'EC needs 4 (Get Balance) and 5 (Transfer Funds) tests');
 // ex-7-6-atm
 const atm=load('ex-7-6-atm'),Ba=atm.BOOKLET.booklet,Ga=tg(Ba),Ta=Ba.tests;
 assert(Ga.nodes.length===23&&Ga.edges.length===28,'ATM set graph matches the chapter (23 nodes, 28 edges)');
 for(const k in Ta)assert(TG.isTestPath(Ga,Ta[k].path),'ATM set '+k+' is a test path');
 for(const q of atm.QB.filter(q=>q.kind==='tp-tests'))for(const key of q.a.keys){const ps=key.map(k=>Ta[k].path);
   assert(TG.satisfies(Ga,ps,q.a.crit).ok&&TG.minimal(Ga,ps,q.a.crit).minimal,q.id+' key '+key.join(',')+' is a minimal '+q.a.crit+' set')}
 const q3=atm.QB.find(q=>q.id==='B-ex-7-6-atm-3');assert(JSON.stringify(q3.a.boxes[0].paths[0].map(Number))===JSON.stringify(L3),'atm-3 key is the 3-wrong-PIN run');
 // ex-7-6-draw
 const dr=load('ex-7-6-draw'),Bd=dr.BOOKLET.booklet,Gd=tg(Bd),Td=Bd.tests,Gc=TG.graph(plain(C));
 assert(JSON.stringify(Gd.edges.map(String).sort())===JSON.stringify(Gc.edges.map(String).sort()),'draw set graph matches the drawn figure C');
 for(const k in Td)assert(TG.isTestPath(Gd,Td[k].path),'draw set '+k+' is a test path');
 for(const q of dr.QB.filter(q=>q.kind==='tp-tests'))for(const key of q.a.keys){const ps=key.map(k=>Td[k].path);
   assert(TG.satisfies(Gd,ps,q.a.crit).ok&&TG.minimal(Gd,ps,q.a.crit).minimal,q.id+' key '+key.join(',')+' is a minimal '+q.a.crit+' set')}
 assert(TG.minimumSize(Gd,'EC').size===3,'draw set: EC needs 3 tests');
 const five=[Td.t1.path,Td.t2.path,Td.t3.path,Td.t4.path,Td.t5.path];assert(TG.satisfies(Gd,five,'EC').ok,'draw set: the five scenarios take every edge');
 // chapter numbers used in prose and questions
 assert(TG.minimumSize(G,'NC').size===4&&TG.minimumSize(G,'EC').size===9,'ATM: NC needs 4, EC needs 9');
 const cash=all.filter(p=>p[p.length-1]===23);assert(cash.length===3,'3 complete paths reach the cash (D9-N12)');
 const favN=TG.satisfies(G,fav,'EC');assert(28-favN.missing.length===21,'favourite three scenarios cover 21 of 28 edges');
}
