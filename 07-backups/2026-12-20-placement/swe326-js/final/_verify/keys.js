// Checks every key of chapter final (the eight timed problem sets fin-1 to fin-8 and the mixed MCQ set) with the
// test-graph and test-logic engines. Run: node courses/swe326/final/_verify/keys.js   (prints "ALL n CHECKS PASS" or failures)
const fs=require('fs'),path=require('path'),vm=require('vm');
const R=path.join(__dirname,'../../../..');
const TG=new Function(fs.readFileSync(path.join(R,'systems/test-graph/engine.js'),'utf8')+'\nreturn TGE;')();
const {E}=require(path.join(R,'systems/test-logic/_verify/load.js'));
let n=0;const fails=[];
const ok=(c,m)=>{n++;if(!c)fails.push(m)};
const eq=(a,b,m)=>{n++;const A=JSON.stringify(a),B=JSON.stringify(b);if(A!==B)fails.push(m+'\n   got  '+A+'\n   want '+B)};
const same=(x,y,m)=>{n++;if(!E.equiv(x,y).equal)fails.push(m+': '+x+' vs '+y)};
const S=a=>JSON.stringify(a.map(p=>p.map(String)).map(p=>p.join(',')).sort());
const load=set=>{const ctx={QB:[]};ctx.QB.push=(...a)=>ctx.QB.splice(ctx.QB.length,0,...a);vm.createContext(ctx);const d=path.join(R,'courses/swe326/booklets',set);
  vm.runInContext(fs.readFileSync(path.join(d,'booklet.js'),'utf8').replace('BOOKLET=','this.BOOKLET='),ctx);vm.runInContext(fs.readFileSync(path.join(d,'questions.js'),'utf8'),ctx);
  ctx.Q=id=>ctx.QB.find(q=>q.id===id);ctx.B=ctx.BOOKLET.booklet;return ctx};
const tg=b=>TG.graph({nodes:b.graph.nodes,edges:b.graph.edges.split(',').map(s=>s.trim().split('-')),init:b.graph.initial,final:b.graph.final});
// every subset of the tests that satisfies crit and is minimal
function minimalSets(G,T,crit){const k=Object.keys(T),out=[];for(let m=1;m<1<<k.length;m++){const s=k.filter((x,i)=>m>>i&1),ps=s.map(x=>T[x].path);
  if(TG.satisfies(G,ps,crit).ok&&TG.minimal(G,ps,crit).minimal)out.push(s)}return out}

/* ---------- 1 call graph ---------- */
{const c=load('fin-1-callgraph'),G=tg(c.B),T=c.B.tests;
 ok(G.nodes.length===5&&G.edges.length===5,'cg: 5 nodes, 5 edges');
 // trace the code for each test
 const run=x=>{const p=['g1'];let w;if(x>0){p.push('g2');w=x-1;p.push('g4')}else{p.push('g3');if(x===0){w=x;p.push('g4')}}if(w!==undefined&&w>5)p.push('g5');return p};
 for(const k in T){const x=+T[k].call.match(/\((-?\d+)\)/)[1];eq(run(x),T[k].path,'cg: '+k+' path traced from the code');ok(TG.isTestPath(G,T[k].path),'cg: '+k+' is a test path')}
 eq(minimalSets(G,T,'NC').map(s=>s.join()).sort(),c.Q('B-fin-1-callgraph-3').a.keys.map(s=>s.join()).sort(),'cg: minimal NC sets');
 eq(minimalSets(G,T,'EC').map(s=>s.join()).sort(),c.Q('B-fin-1-callgraph-4').a.keys.map(s=>s.join()).sort(),'cg: minimal EC sets');
 const P=TG.primePaths(G);eq(S(P),S([['g1','g2','g4','g5'],['g1','g3','g4','g5']]),'cg: prime paths');
 const unc=P.filter(p=>!Object.values(T).some(t=>TG.tours(t.path,p)==='direct'));eq(S(unc),S(c.Q('B-fin-1-callgraph-5').a.boxes[1].paths),'cg: uncovered prime path');
 let feas=false;for(let x=-50;x<=50;x++)if(run(x).join()==='g1,g3,g4,g5')feas=true;ok(!feas,'cg: [g1, g3, g4, g5] infeasible for x in -50..50');}

/* ---------- 2 coupling ---------- */
{const c=load('fin-2-coupling');
 const price={nodes:[1,2,3,4,5,6,7,8],edges:[[1,2],[2,3],[3,4],[3,5],[4,5],[5,6],[6,7],[6,8],[7,8]],init:[1],final:[8],defs:{1:['qty','member'],2:['rate'],4:['rate'],7:['total']},uses:{3:['member'],5:['qty','rate'],6:['total'],7:['total'],8:['total']}};
 const cost={nodes:[10,11,12,13,14],edges:[[10,11],[11,12],[12,13],[12,14],[13,14]],init:[10],final:[14],defs:{10:['n','r'],11:['c'],13:['c']},uses:{11:['n','r'],12:['n'],13:['n','r'],14:['c']}};
 const cp=TG.coupling({units:{price,cost},calls:[{caller:'price',node:5,callee:'cost',actuals:['qty','rate'],formals:['n','r'],returns:{from:'c',to:'total'}}]});
 eq(cp.lastDefs.map(d=>d.v+d.node).sort(),['c11','c13','qty1','rate2','rate4'],'coupling: last-defs');
 eq(cp.firstUses.map(d=>d.v+d.node).sort(),['n11','r11','total6'],'coupling: first-uses');
 const labels=cp.pairs.map(p=>p.label).sort();eq(labels,Object.values(c.finq2_NAME).sort(),'coupling: the 5 pairs');
 const q=c.Q('B-fin-2-coupling-5');ok(q.a.goal(q.a.run(...q.a.key)),'coupling: key inputs tour all 5 pairs');
 ok(!q.a.goal(q.a.run(5,0,10,1)),'coupling: two small qty runs miss a return pair');
 eq([c.finq2_run(5,false).out,c.finq2_run(25,true).out],[50,170],'coupling: expected results 50 and 170');}

/* ---------- 3 sequencing ---------- */
{const c=load('fin-3-sequence'),G=tg(c.B),L=c.B.graph.label;
 const call=v=>(L[v]||'').replace(/\(.*$/,'');
 const simple=[];(function walk(p){simple.push(p.slice());const last=p[p.length-1];for(const [a,b] of G.edges)if(String(a)===last&&!p.includes(String(b))){p.push(String(b));walk(p);p.pop()}})
 ;G.nodes.forEach(s=>{(function walk(p){simple.push(p.slice());const last=p[p.length-1];for(const [a,b] of G.edges)if(String(a)===last&&!p.includes(String(b))){p.push(String(b));walk(p);p.pop()}})([String(s)])});
 const uniq=[...new Set(simple.map(p=>p.join()))].map(s=>s.split(','));
 const mid=(p,f)=>p.slice(1,-1).every(v=>call(v)!==f);
 const must=uniq.filter(p=>p.length>1&&(
   (call(p[0])==='close'&&call(p[p.length-1])==='write'&&mid(p,'open'))||   // rule 3
   (call(p[0])==='close'&&call(p[p.length-1])==='close'&&mid(p,'open'))||   // rule 5
   (call(p[0])==='open'&&call(p[p.length-1])==='open'&&mid(p,'close'))));   // rule 6
 const init=uniq.filter(p=>p[0]==='1'&&['write','close'].includes(call(p[p.length-1]))&&p.every(v=>call(v)!=='open'));  // rules 1, 2
 eq(S(must.concat(init)),S(c.Q('B-fin-3-sequence-2').a.boxes[0].paths),'sequence: must violations');
 const should=uniq.filter(p=>p.length>1&&call(p[0])==='open'&&call(p[p.length-1])==='close'&&p.slice(1,-1).every(v=>!['write','close','open'].includes(call(v))));
 eq(S(should),S(c.Q('B-fin-3-sequence-3').a.boxes[0].paths),'sequence: should violations');
 const q=c.Q('B-fin-3-sequence-4'),r=q.a.run(...q.a.key);ok(TG.isTestPath(G,r.path)&&TG.tours(r.path,q.a.goal.tours)==='direct','sequence: key test tours [1, 2, 4, 6]');
 ok(TG.tours(q.a.run(2,0).path,q.a.goal.tours)!=='direct','sequence: items > 0 does not tour [1, 2, 4, 6] directly');}

/* ---------- 4 FSM ---------- */
{const c=load('fin-4-fsm'),G=tg(c.B);
 const name=s=>(s.on?'On':'Off')+s.level,M={power:s=>({on:!s.on,level:s.level}),brighter:s=>({on:s.on,level:s.on&&s.level<3?s.level+1:s.level}),reset:s=>({on:s.on,level:1})};
 const states=[];for(const on of [false,true])for(const level of [1,2,3])states.push({on,level});
 ok(states.length===6&&G.nodes.length===6,'fsm: 6 states');
 const E2=[];const per={};for(const s of states)for(const m in M){const t=M[m](s);if(name(t)!==name(s)){E2.push([name(s),name(t)]);per[m]=(per[m]||0)+1}}
 eq(S(E2),S(G.edges),'fsm: transitions computed from the code match the drawn FSM');eq([per.power,per.brighter,per.reset],[6,2,4],'fsm: 6, 2 and 4 transitions per method');
 const seq=c.Q('B-fin-4-fsm-3').steps.slice(-1)[0].replace(/<[^>]*>/g,'').split(':')[0].split(',').map(s=>s.trim());
 let s={on:false,level:1};const walk=[name(s)];for(const m of seq){s=M[m](s);walk.push(name(s))}
 eq(seq.length,20,'fsm: the sequence has 20 calls');const Gf=TG.graph({nodes:G.nodes,edges:G.edges,init:['Off1'],final:[walk[walk.length-1]]});ok(TG.satisfies(Gf,[walk],'EC').ok,'fsm: the sequence covers all 12 transitions');}

/* ---------- 5 use case ---------- */
{const c=load('fin-5-usecase'),G=tg(c.B);
 ok(G.nodes.length===12&&G.edges.length===14,'usecase: 12 nodes, 14 edges');
 const t1=['1','2','3','12'],t2=['1','2','4','5','6','12'],t3=['1','2','4','5','6','7','8','9','6','7','8','10','11','12'];
 [t1,t2,t3].forEach((p,i)=>ok(TG.isTestPath(G,p),'usecase: t'+(i+1)+' is a test path'));
 ok(TG.satisfies(G,[t1,t3],'NC').ok&&TG.minimal(G,[t1,t3],'NC').minimal,'usecase: NC set of 2');
 ok(TG.satisfies(G,[t1,t2,t3],'EC').ok&&TG.minimal(G,[t1,t2,t3],'EC').minimal,'usecase: EC set of 3');
 eq(TG.minimumSize(G,'NC').size,2,'usecase: NC minimum is 2');eq(TG.minimumSize(G,'EC').size,3,'usecase: EC minimum is 3');
 eq(G.edges.filter(e=>String(e[1])==='12').length,3,'usecase: 3 edges into the final node');}

/* ---------- 6 PC, CC, CoC ---------- */
{const P='a ∧ (¬b ∨ c)',T=E.table(P).rows.map(r=>r.p);
 eq(E.clauses(P).length,3,'pc-cc: 3 clauses');eq(T.map((v,i)=>v?i+1:0).filter(Boolean),[1,3,4],'pc-cc: p true in rows 1, 3, 4');
 const comp=[[1,8],[2,7],[3,6],[4,5]].filter(([x,y])=>T[x-1]===T[y-1]);eq(comp,[[2,7]],'pc-cc: only rows 2 and 7 meet CC without PC');
 ok(T[0]&&!T[4],'pc-cc: rows 1 and 5 meet PC');eq(T.length,8,'pc-cc: CoC needs 8 tests');
 const ev=(x,done,y)=>x>0&&(!done||y===1);ok(!ev(1,true,0)&&!ev(0,false,1),'pc-cc: the inputs for rows 2 and 7 give false twice');}

/* ---------- 7 determination and pairs ---------- */
{const c=load('fin-7-acc'),P='(a ∧ ¬b) ∨ c';
 ['1','2','3'].forEach(k=>{const q=c.Q('B-fin-7-acc-'+k);same(E.det(P,q.a.major).final,q.a.expr,'acc: p_'+q.a.major)});
 eq(E.pairs(P,'c','GACC').length,9,'acc: GACC c has 9 pairs');eq(E.pairs(P,'c','CACC').length,9,'acc: CACC c has 9 pairs');
 eq(E.pairs(P,'c','RACC'),[[1,2],[5,6],[7,8]],'acc: RACC c pairs');
 eq(E.pairs(P,'a','CACC'),[[4,8]],'acc: CACC a');eq(E.pairs(P,'b','CACC'),[[2,4]],'acc: CACC b');
 eq(E.table(P).rows.map(r=>r.p),[true,false,true,true,true,false,true,false],'acc: the table in the booklet');
 // smallest CACC row set for all three clauses
 let best=null;for(let m=1;m<256;m++){const rows=[1,2,3,4,5,6,7,8].filter((r,i)=>m>>i&1);if(best&&rows.length>=best.length)continue;
   if(['a','b','c'].every(k=>E.pairs(P,k,'CACC').some(([x,y])=>rows.includes(x)&&rows.includes(y))))best=rows}
 eq(best.length,4,'acc: smallest CACC set has 4 rows');
 ok(['a','b','c'].every(k=>E.pairs(P,k,'CACC').some(([x,y])=>[1,2,4,8].includes(x)&&[1,2,4,8].includes(y))),'acc: {1, 2, 4, 8} meets CACC');}

/* ---------- 8 source code ---------- */
{const c=load('fin-8-source');
 same(E.det('(a ∧ ¬b) ∨ c','a').final,c.Q('B-fin-8-source-3').a.expr,'source: p_a');same(E.det('(a ∧ ¬b) ∨ c','b').final,'a ∧ ¬c','source: p_b as the prompt states');
 for(const k of ['4','5']){const q=c.Q('B-fin-8-source-'+k);ok(q.a.goal(q.a.run(...q.a.key)),'source: key of part '+k+' passes its checker')}
 const q5=c.Q('B-fin-8-source-5');ok(!q5.a.goal(q5.a.run(86,1,4,86,0,4)),'source: the trap (86, late, 4) is rejected: a turns false');
 const q4=c.Q('B-fin-8-source-4');ok(!q4.a.goal(q4.a.run(88,0,6,80,0,6)),'source: bonus 6 makes c true, so a does not determine p');
 eq([c.finq8_run(88,0,2).out,c.finq8_run(80,0,2).out,c.finq8_run(96,1,4).out,c.finq8_run(96,0,4).out],['A','B','B','A'],'source: expected results');
 eq(c.finq8_run(-1,0,0).out,'X','source: a negative score returns at line 4');}

/* ---------- the mixed MCQ set ---------- */
{const ctx={QB:[]};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'../questions.js'),'utf8'),ctx);const Q=id=>ctx.QB.find(q=>q.id===id);
 const g=f=>TG.graph({nodes:f.G.nodes,edges:f.G.edges,init:f.G.init,final:f.G.final});
 const m5=Q('FIN-M5'),G5=g(m5.fig),P5=TG.primePaths(G5);eq(String(P5.length),m5.o[m5.a],'M5: prime path count');
 eq(String(P5.filter(p=>!(p.length>1&&p[0]===p[p.length-1])).length),m5.o[0],'M5: without cycles');eq(String(TG.simplePaths(G5).length),m5.o[3],'M5: simple path count');
 const m6=Q('FIN-M6');eq(TG.tours([1,2,6,3,4],[1,2,3,4],{G:g(m6.fig)}),'detour','M6: detour');ok(TG.isTestPath(g(m6.fig),[1,2,6,3,4]),'M6: p is a test path');
 eq(String(1+(3-1)+(2-1)+(4-1)),Q('FIN-M4').o[Q('FIN-M4').a],'M4: base choice count');
 eq(String(4*2*3),Q('FIN-M13').o[Q('FIN-M13').a],'M13: state count');
 const m17=Q('FIN-M17');same(E.det('a ∨ (b ∧ ¬c)','b').final,m17.o[m17.a],'M17: p_b');same('¬(¬a ∧ ¬c)',m17.o[0],'M17: option 0 is the negation');
 [1,2].forEach(i=>{n++;if(E.equiv(m17.o[i],m17.o[m17.a]).equal)fails.push('M17: option '+i+' must not be equivalent')});
 const m18=Q('FIN-M18'),I='a ↔ (b ∨ c)';eq(String(E.pairs(I,'a','CACC').length),m18.o[m18.a],'M18: CACC count');eq(String(E.pairs(I,'a','GACC').length),m18.o[0],'M18: GACC count');eq(String(E.pairs(I,'a','RACC').length),m18.o[1],'M18: RACC count');
 const t19=E.table('a ∧ ¬b').rows.map(r=>r.p);ok(!t19[0]&&!t19[3],'M19: p false in TT and FF');
 ok(E.pairs('a ↔ b','a','GACC').some(([x,y])=>x===1&&y===4),'M20: (TT, FF) is a GACC pair for a ↔ b');
 const m16=Q('FIN-M16'),G16=g(m16.fig);eq(TG.minimumSize(G16,'EC').size,4,'M16: EC needs 4 test paths');eq(G16.edges.filter(e=>e[1]===6).length,4,'M16: 4 edges into 6');
 const r21=n0=>n0>0;ok(r21(1)&&!r21(0),'M21: line 5 reached iff n > 0');}

if(fails.length){console.log(fails.length+' of '+n+' CHECKS FAIL:\n'+fails.join('\n'));process.exitCode=1}else console.log('ALL '+n+' CHECKS PASS');
