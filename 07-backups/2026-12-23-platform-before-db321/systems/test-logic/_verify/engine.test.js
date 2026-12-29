/* test-logic engine and trace kit checks: deck 11 (s08 to s29), book 8.1 worked examples, exercises 8.1 and 8.3 against
   the authors' student solutions (courses/swe326/_src/solutions/sol-8_1.md, sol-8_3.md), and the two reference twins.
   run: node systems/test-logic/_verify/engine.test.js     (prints "ALL n CHECKS PASS" or the failures; exit code 1 on failure) */
const {E,trace,twins}=require('./load.js');
let n=0,fails=[];
function ok(cond,msg){n++;if(!cond)fails.push(msg)}
function eq(a,b,msg){n++;const A=JSON.stringify(a),B=JSON.stringify(b);if(A!==B)fails.push(msg+'\n     got      '+A+'\n     expected '+B)}
const strip=s=>{s=s.replace(/^=\s*/,'').trim();if(/^\(.*\)$/.test(s)){let d=0,ok=true;for(let i=0;i<s.length;i++){if(s[i]==='(')d++;else if(s[i]===')')d--;if(d===0&&i<s.length-1){ok=false;break}}if(ok)s=s.slice(1,-1)}return s.replace(/\s+/g,' ')};
function same(e1,e2,msg){n++;const r=E.equiv(e1,e2);if(!r.equal)fails.push(msg+': '+e1+' is not equivalent to '+e2+' (counterexample '+JSON.stringify(r.counter)+')')}
/* the p_c function of P and clause c, as a predicate over the other clauses, by brute force */
function pcRows(P,c){return E.table(P).rows.filter(r=>r.det[c]).map(r=>r.n)}
/* every line of det() must be equivalent to the final p_c (the slides' derivation never changes the meaning) */
function stepsValid(P,c){const d=E.det(P,c);const fin=d.final;d.lines.forEach((l,i)=>{const t=l.replace(/^=\s*/,'');same(t,fin,`det(${P}, ${c}) line ${i+1} "${t}"`)});
  /* and the final expression must be true exactly on the rows where c determines p */
  const t=E.table(P),keys=E.clauses(P),F=E.parse(fin);
  t.rows.forEach(r=>{const vals={};keys.forEach(k=>{if(k!==c)vals[k]=r.v[k]});const fc=E.clauses(F);const env={};fc.forEach(k=>env[k]=vals[k]);
    const v=fc.length?E.evalClauses(F,env).p:(fin==='true');ok(v===r.det[c],`det(${P}, ${c}) final ${fin} at row ${r.n}: ${v} vs determination ${r.det[c]}`)});
  return d}
function lines(P,c,want,msg){const d=stepsValid(P,c);eq(d.lines.map(strip),want.map(strip),msg)}
const X=(A,B)=>{const o=[];A.forEach(i=>B.forEach(j=>o.push([i,j])));return o.sort((p,q)=>p[0]-q[0]||p[1]-q[1])};
const S=a=>a.slice().sort((p,q)=>p[0]-q[0]||p[1]-q[1]);

/* ============================== deck 11 ============================== */
/* s05: four clauses */
eq(E.clauses('(a < b) ∧ f (z) ∧ D ∧ (m >= n*o)'),['a < b','f (z)','D','m >= n*o'],'s05 clauses');
/* s08: PC values */
const S8='((a < b) ∨ D) ∧ (m >= n*o)';
eq(E.evalClauses(S8,{a:5,b:10,D:true,m:1,n:1,o:1}).p,true,'s08 predicate = true');
eq(E.evalClauses(S8,{a:10,b:5,D:false,m:1,n:1,o:1}).p,false,'s08 predicate = false');
/* s09: CC two tests = rows 1 and 8 */
const t1=E.evalClauses(S8,{a:5,b:10,D:true,m:1,n:1,o:1}),t2=E.evalClauses(S8,{a:10,b:5,D:false,m:1,n:2,o:2});
eq([t1.row,t2.row],[1,8],'s09 CC tests are rows 1 and 8');
ok(E.criteria(S8,[1,8],'CC').ok,'s09 rows 1, 8 satisfy CC');
/* s10: a ∨ B: CC without PC */
ok(E.criteria('a ∨ B',[2,3],'CC').ok&&!E.criteria('a ∨ B',[2,3],'PC').ok,'s10 CC does not ensure PC');
/* s11: CoC table */
eq(E.table(S8).rows.map(r=>r.p?'T':'F').join(''),'TFTFTFFF','s11 table p column');
eq(E.table(S8).rows.map(r=>r.vals.map(v=>v?'T':'F').join('')),['TTT','TTF','TFT','TFF','FTT','FTF','FFT','FFF'],'s11 row order');
ok(E.criteria(S8,[1,2,3,4,5,6,7,8],'CoC').ok&&!E.criteria(S8,[1,2,3,4,5,6,7],'CoC').ok,'s11 CoC needs all 8 rows');
/* s14: determination for A ∨ B and A ∧ B */
eq(E.det('A ∨ B','A').final,'¬B','s14 A ∨ B: A determines p when B is false');
eq(E.det('A ∨ B','B').final,'¬A','s14 A ∨ B: B determines p when A is false');
eq(E.det('A ∧ B','A').final,'B','s14 A ∧ B: A determines p when B is true');
eq(E.det('A ∧ B','B').final,'A','s14 A ∧ B: B determines p when A is true');
/* s16: p = a ∨ (b ∧ c), (a=T,b=F,c=T) and (a=F,b=F,c=F): rows 3 and 8 */
const s16=E.pairCheck('a ∨ (b ∧ c)','a',3,8);
ok(s16.GACC&&s16.CACC&&!s16.RACC,'s16 pair (3, 8): GACC and CACC, not RACC');
eq(s16.minorDiff,['c'],'s16 the minor clause c differs');
/* s17: GACC without PC on A ↔ B; s18: CACC gives PC */
ok(E.criteria('A ↔ B',[1,4],'GACC').ok&&!E.criteria('A ↔ B',[1,4],'PC').ok,'s17 GACC without PC (A ↔ B, rows 1 and 4)');
['GACC','CACC','RACC'].forEach(c=>{});
ok(!E.criteria('A ↔ B',[1,4],'CACC').ok,'s18 rows 1, 4 do not satisfy CACC');
for(let a=1;a<=4;a++)for(let b=a;b<=4;b++)for(let c=b;c<=4;c++){const R=[...new Set([a,b,c])];if(E.criteria('A ↔ B',R,'CACC').ok)ok(E.criteria('A ↔ B',R,'PC').ok,'s18 CACC subsumes PC on A ↔ B: '+R)}
/* s20: a ∧ (b ∨ c): CACC nine pairs {1,2,3}x{5,6,7}, RACC (1,5),(2,6),(3,7) */
const s20='a ∧ (b ∨ c)';
eq(E.table(s20).rows.map(r=>r.p?'T':'F').join(''),'TTTFFFFF','s20 table');
eq(E.pairs(s20,'a','CACC'),X([1,2,3],[5,6,7]),'s20 CACC pairs for a');
eq(E.pairs(s20,'a','GACC'),X([1,2,3],[5,6,7]),'s20 GACC pairs for a (same nine)');
eq(E.pairs(s20,'a','RACC'),[[1,5],[2,6],[3,7]],'s20 RACC pairs for a');
eq(E.det(s20,'a').rows,[1,2,3,5,6,7],'s20 p_a: b = true or c = true');
/* the pair matrix's second predicate: a ↔ (b ∧ c) separates the three criteria */
eq(['GACC','CACC','RACC'].map(c=>E.pairs('a ↔ (b ∧ c)','a',c).length),[16,10,4],'pair matrix: a ↔ (b ∧ c) gives 16 / 10 / 4');
/* s21: (a > b ∧ b > c) ∨ c > a: row 1 infeasible; check by search that only row 1 has no witness */
const s21='(a > b ∧ b > c) ∨ c > a';
eq(E.clauses(s21),['a > b','b > c','c > a'],'s21 clauses');
{const seen={};for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++)seen[E.evalClauses(s21,{a,b,c}).row]=1;
 eq([1,2,3,4,5,6,7,8].filter(r=>!seen[r]),[1],'s21 only row 1 (all three true) has no values');
 const crit=E.criteria(s21,[2,3,4,5,6,7,8],'CoC',{infeasible:[1]});ok(crit.ok&&crit.infeasible.length===1,'s21 CoC met once row 1 is marked infeasible')}
/* s27 */
lines('a ∨ b','a',['(true ∨ b) ⊕ (false ∨ b)','true ⊕ b','¬b'],'s27 p = a ∨ b');
lines('a ∧ b','a',['(true ∧ b) ⊕ (false ∧ b)','b ⊕ false','b'],'s27 p = a ∧ b');
lines('a ∨ (b ∧ c)','a',['(true ∨ (b ∧ c)) ⊕ (false ∨ (b ∧ c))','true ⊕ (b ∧ c)','¬(b ∧ c)','¬b ∨ ¬c'],'s27 p = a ∨ (b ∧ c)');
eq([E.det('A ↔ B','A').final,E.det('A ↔ B','B').final],['true','true'],'s27 question: p = A ↔ B, p_A and p_B');
/* s28 */
lines('( a ∧ b ) ∨ ( a ∧ ¬ b)','a',['((true ∧ b) ∨ (true ∧ ¬b)) ⊕ ((false ∧ b) ∨ (false ∧ ¬b))','(b ∨ ¬b) ⊕ false','true ⊕ false','true'],'s28 p_a');
lines('( a ∧ b ) ∨ ( a ∧ ¬ b)','b',['((a ∧ true) ∨ (a ∧ ¬true)) ⊕ ((a ∧ false) ∨ (a ∧ ¬false))','(a ∨ false) ⊕ (false ∨ a)','a ⊕ a','false'],'s28 p_b');
ok(E.det('(a ∧ b) ∨ (a ∧ ¬b)','b').never&&E.det('(a ∧ b) ∨ (a ∧ ¬b)','a').always,'s28 a always determines p, b never');
ok(E.criteria('(a ∧ b) ∨ (a ∧ ¬b)',[1,2,3,4],'CACC').infeasible.length===1,'s28 CACC for b is infeasible');
/* s29 */
lines('a ∧ (b ∨ c)','a',['(true ∧ (b ∨ c)) ⊕ (false ∧ (b ∨ c))','(b ∨ c) ⊕ false','(b ∨ c)'],'s29 p_a');
lines('a ∧ (b ∨ c)','b',['(a ∧ (true ∨ c)) ⊕ (a ∧ (false ∨ c))','(a ∧ true) ⊕ (a ∧ c)','a ⊕ (a ∧ c)','(a ∧ ¬(a ∧ c)) ∨ (¬a ∧ (a ∧ c))','(a ∧ (¬a ∨ ¬c))','(a ∧ ¬c)'],'s29 p_b');
same(stepsValid('a ∧ (b ∨ c)','c').final,'a ∧ ¬b','s29 "try the same predicate for p_c" (book: a ∧ ¬b)');

/* ============================== book 8.1 worked examples ============================== */
/* 8.1.1: p = a ∨ b: T23 is CC not PC; T24 is PC not CC */
ok(E.criteria('a ∨ b',[2,3],'CC').ok&&!E.criteria('a ∨ b',[2,3],'PC').ok,'8.1.1 T23');
ok(E.criteria('a ∨ b',[2,4],'PC').ok&&!E.criteria('a ∨ b',[2,4],'CC').ok,'8.1.1 T24');
eq(E.table('(a ∨ b) ∧ c').rows.map(r=>r.p?'T':'F').join(''),'TFTFTFFF','8.1.1 (a ∨ b) ∧ c table');
eq(E.evalClauses('((a > b) ∨ C) ∧ p(x)',{a:5,b:4,C:true,'p(x)':true}).p,true,'8.1.1 PC test 1');
eq(E.evalClauses('((a > b) ∨ C) ∧ p(x)',{a:5,b:6,C:false,'p(x)':false}).p,false,'8.1.1 PC test 2');
/* 8.1.2: ACC for a ∨ b: three distinct requirements TF, FT, FF */
eq([E.pairs('a ∨ b','a','GACC'),E.pairs('a ∨ b','b','GACC')],[[[2,4]],[[3,4]]],'8.1.2 ACC on a ∨ b');
ok(E.criteria('a ↔ b',[1,4],'GACC').ok&&!E.criteria('a ↔ b',[1,4],'PC').ok,'8.1.2 a ↔ b: {TT, FF} is GACC without PC');
ok(E.criteria('a ↔ b',[1,2,3],'CACC').ok,'8.1.2 a ↔ b: {TT, TF, FT} is CACC');
eq([E.pairCheck('a ↔ b','a',1,3).CACC,E.pairCheck('a ↔ b','b',1,2).CACC],[true,true],'8.1.2 a ↔ b CACC pairs {TT, FT} and {TT, TF}');
ok(E.pairCheck('a ∧ (b ∨ c)','a',2,7).CACC,'8.1.2 {TTF, FFT} is a CACC pair for a');
/* 8.1.2 valve example: constraints ¬a ↔ b and ¬(b ∧ c): feasible rows 3, 4, 6; RACC infeasible for a, CACC (3, 6) */
{const o={constraint:'(¬a ↔ b) ∧ ¬(b ∧ c)'};
 eq(E.table('a ∧ (b ∨ c)',o).rows.filter(r=>!r.infeasible).map(r=>r.n),[3,4,6],'8.1.2 valve: feasible rows');
 eq(E.pairs('a ∧ (b ∨ c)','a','RACC',o),[],'8.1.2 valve: RACC infeasible for a');
 eq(E.pairs('a ∧ (b ∨ c)','a','CACC',o),[[3,6]],'8.1.2 valve: CACC still feasible for a')}
/* 8.1.5 direct method */
lines('a ∨ b','a',['(true ∨ b) ⊕ (false ∨ b)','true ⊕ b','¬b'],'8.1.5 p = a ∨ b');
eq(E.det('a ∨ b','b').final,'¬a','8.1.5 by symmetry p_b = ¬a');
lines('a ∧ b','a',['(true ∧ b) ⊕ (false ∧ b)','b ⊕ false','b'],'8.1.5 p = a ∧ b');
eq(E.det('a ∧ b','b').final,'a','8.1.5 p_b = a');
lines('a ↔ b','a',['(true ↔ b) ⊕ (false ↔ b)','b ⊕ ¬b','true'],'8.1.5 p = a ↔ b');
lines('a ∧ b ∨ a ∧ ¬b','b',['((a ∧ true) ∨ (a ∧ ¬true)) ⊕ ((a ∧ false) ∨ (a ∧ ¬false))','(a ∨ false) ⊕ (false ∨ a)','a ⊕ a','false'],'8.1.5 p = a ∧ b ∨ a ∧ ¬b (precedence ∧ before ∨)');
lines('a ∧ (b ∨ c)','a',['(true ∧ (b ∨ c)) ⊕ (false ∧ (b ∨ c))','(b ∨ c) ⊕ false','b ∨ c'],'8.1.5 a ∧ (b ∨ c) p_a');
{const d=E.det('a ∧ (b ∨ c)','b');eq(d.lines.slice(0,3).map(strip),['(a ∧ (true ∨ c)) ⊕ (a ∧ (false ∨ c))','(a ∧ true) ⊕ (a ∧ c)','a ⊕ (a ∧ c)'],'8.1.5 p_b first lines');eq(d.final,'a ∧ ¬c','8.1.5 p_b = a ∧ ¬c')}
eq(E.det('a ∧ (b ∨ c)','c').final,'a ∧ ¬b','8.1.5 p_c = a ∧ ¬b');
/* 8.1.5 tabular shortcut */
eq([pcRows('a ∧ (b ∨ c)','a'),pcRows('a ∧ (b ∨ c)','b'),pcRows('a ∧ (b ∨ c)','c')],[[1,2,3,5,6,7],[2,4],[3,4]],'8.1.5 tabular p_a, p_b, p_c rows');
eq(['GACC','CACC','RACC'].map(c=>E.pairs('a ∧ (b ∨ c)','a',c).length),[9,9,3],'8.1.5 tabular: 9 GACC, 9 CACC, 3 RACC pairs for a');
['b','c'].forEach(c=>eq(['GACC','CACC','RACC'].map(k=>E.pairs('a ∧ (b ∨ c)',c,k)),[[c==='b'?[2,4]:[3,4]],[c==='b'?[2,4]:[3,4]],[c==='b'?[2,4]:[3,4]]],'8.1.5 tabular: GACC = CACC = RACC for '+c));
/* 8.1.5 sidebar laws hold */
[['¬(¬a)','a'],['¬a ∨ a','true'],['¬a ∧ a','false'],['a ∨ ¬a ∧ b','a ∨ b'],['a ⊕ b','(a ∧ ¬b) ∨ (¬a ∧ b)'],['a ⊕ b','(a ∨ b) ∧ (¬a ∨ ¬b)'],['a ⊕ b','(a ∨ b) ∧ ¬(a ∧ b)'],
 ['a ∧ (b ∨ c)','(a ∧ b) ∨ (a ∧ c)'],['a ∨ (b ∧ c)','(a ∨ b) ∧ (a ∨ c)'],['¬(a ∨ b)','¬a ∧ ¬b'],['¬(a ∧ b)','¬a ∨ ¬b'],['true ⊕ a','¬a'],['(a ⊕ b) ⊕ c','a ⊕ (b ⊕ c)']].forEach(p=>same(p[0],p[1],'8.1.5 sidebar law'));

/* ============================== exercises 8.1 ============================== */
eq(E.clauses('(( f <= g) ∧ ( X > 0)) ∨ ( M ∧ (e < d + c))'),['f <= g','X > 0','M','e < d + c'],'8.1 Q1 clauses (solution: four)');
eq(E.clauses('(G ∨ ((m > a ) ∨ (s <= o + n )) ∧ U )'),['G','m > a','s <= o + n','U'],'8.1 Q2 clauses');
{const Q3='((mouseType = wireless) ∧ ((retail > 100) ∨ (stock > 20))) ∨ (¬(mouseType = wireless) ∧ (retail > 50))';
 eq(E.clauses(Q3),['mouseType = wireless','retail > 100','stock > 20','retail > 50'],'8.1 Q3 solution predicate clauses');
 eq(E.evalClauses(Q3,{mouseType:1,wireless:1,retail:120,stock:0}).p,true,'8.1 Q3 a wireless mouse at $120 is listed');
 eq(E.evalClauses(Q3,{mouseType:0,wireless:1,retail:60,stock:0}).p,true,'8.1 Q3 a wired mouse at $60 is listed');
 eq(E.evalClauses(Q3,{mouseType:1,wireless:1,retail:60,stock:5}).p,false,'8.1 Q3 a wireless mouse at $60 with 5 in stock is not listed')}
/* Q4: (a) clauses, (b) p_c against the solutions, (c) tables, (d)-(f) pairs. Solutions exist for ii, iii, iv, vi, vii, viii. */
const Q4={
 i:{p:'a ∧ (¬b ∨ c)',pc:{a:'¬b ∨ c',b:'a ∧ ¬c',c:'a ∧ b'},src:'worked out here (instructor solution only)'},
 ii:{p:'a ∨ (b ∧ c)',pc:{a:'¬b ∨ ¬c',b:'¬a ∧ c',c:'¬a ∧ b'},
   G:{a:X([2,3,4],[6,7,8]),b:[[5,7]],c:[[5,6]]},C:'G',R:{a:[[2,6],[3,7],[4,8]],b:[[5,7]],c:[[5,6]]}},
 iii:{p:'a ∧ b',pc:{a:'b',b:'a'},G:{a:[[1,3]],b:[[1,2]]},C:'G',R:'G'},
 iv:{p:'a → (b → c)',pc:{a:'b ∧ ¬c',b:'a ∧ ¬c',c:'a ∧ b'},G:{a:[[2,6]],b:[[2,4]],c:[[1,2]]},C:'G',R:'G'},
 v:{p:'a ⊕ b',pc:{a:'true',b:'true'},src:'worked out here (instructor solution only)'},
 vi:{p:'a ↔ (b ∧ c)',pc:{a:'true',b:'c',c:'b'},G:{a:X([1,2,3,4],[5,6,7,8]),b:X([1,5],[3,7]),c:X([1,5],[2,6])},
   C:{a:S([[1,5]].concat(X([2,3,4],[6,7,8]))),b:[[1,3],[5,7]],c:[[1,2],[5,6]]},R:{a:[[1,5],[2,6],[3,7],[4,8]],b:[[1,3],[5,7]],c:[[1,2],[5,6]]}},
 vii:{p:'(a ∨ b) ∧ (c ∨ d)',pc:{a:'¬b ∧ (c ∨ d)',b:'¬a ∧ (c ∨ d)',c:'¬d ∧ (a ∨ b)',d:'¬c ∧ (a ∨ b)'},
   G:{a:X([5,6,7],[13,14,15]),b:X([9,10,11],[13,14,15]),c:X([2,6,10],[4,8,12]),d:X([3,7,11],[4,8,12])},C:'G',
   R:{a:[[5,13],[6,14],[7,15]],b:[[9,13],[10,14],[11,15]],c:[[2,4],[6,8],[10,12]],d:[[3,4],[7,8],[11,12]]}},
 viii:{p:'(¬a ∧ ¬b) ∨ (a ∧ ¬c) ∨ (¬a ∧ c)',pc:{a:'b ∨ c',b:'¬a ∧ ¬c',c:'a ∨ b'},
   G:{a:X([1,2,3],[5,6,7]),b:[[6,8]],c:X([1,3,5],[2,4,6])},
   C:{a:[[1,5],[1,7],[2,6],[3,5],[3,7]],b:[[6,8]],c:S([[1,2],[1,4],[3,2],[3,4],[5,6]])},R:{a:[[1,5],[2,6],[3,7]],b:[[6,8]],c:[[1,2],[3,4],[5,6]]}},
 ix:{p:'a ∨ b ∨ (c ∧ d)',pc:{a:'¬b ∧ (¬c ∨ ¬d)',b:'¬a ∧ (¬c ∨ ¬d)',c:'¬a ∧ ¬b ∧ d',d:'¬a ∧ ¬b ∧ c'},src:'worked out here (instructor solution only)'},
 x:{p:'(a ∧ b) ∨ (b ∧ c) ∨ (a ∧ c)',pc:{a:'b ⊕ c',b:'a ⊕ c',c:'a ⊕ b'},src:'worked out here (instructor solution only)'}};
const Q4report=[];
Object.keys(Q4).forEach(k=>{const q=Q4[k],cl=E.clauses(q.p);
  eq(cl,Object.keys(q.pc),'8.1 Q4 ('+k+') (a) clauses');
  cl.forEach(c=>{const d=stepsValid(q.p,c);same(d.final,q.pc[c],'8.1 Q4 ('+k+') (b) p_'+c);Q4report.push('('+k+') p_'+c+' = '+d.final)});
  const t=E.table(q.p);eq(t.rows.length,1<<cl.length,'8.1 Q4 ('+k+') (c) rows');
  if(q.G){const G=q.G,C=q.C==='G'?q.G:q.C,R=q.R==='G'?C:q.R;
    cl.forEach(c=>{eq(E.pairs(q.p,c,'GACC'),S(G[c]),'8.1 Q4 ('+k+') (d) GACC pairs for '+c);
      eq(E.pairs(q.p,c,'CACC'),S(C[c]),'8.1 Q4 ('+k+') (e) CACC pairs for '+c);
      eq(E.pairs(q.p,c,'RACC'),S(R[c]),'8.1 Q4 ('+k+') (f) RACC pairs for '+c)})}
});
/* Q4 (c): the solution's p columns, read from sol-8_1.md (blank cells are F) */
eq(E.table('a ∨ (b ∧ c)').rows.map(r=>r.p?'T':'F').join(''),'TTTTTFFF','8.1 Q4 (ii) (c) p column');
eq(E.table('a → (b → c)').rows.map(r=>r.p?'T':'F').join(''),'TFTTTTTT','8.1 Q4 (iv) (c) p column');
eq(E.table('a ↔ (b ∧ c)').rows.map(r=>r.p?'T':'F').join(''),'TFFFFTTT','8.1 Q4 (vi) (c) p column');
eq(E.table('(¬a ∧ ¬b) ∨ (a ∧ ¬c) ∨ (¬a ∧ c)').rows.map(r=>r.p?'T':'F').join(''),'FTFTTFTT','8.1 Q4 (viii) (c) p column');
/* Q5: GACC does not subsume PC with xor: rows 1 and 4 */
ok(E.criteria('a ⊕ b',[1,4],'GACC').ok&&!E.criteria('a ⊕ b',[1,4],'PC').ok,'8.1 Q5 a ⊕ b: rows {1, 4} satisfy GACC, p is false in both');

/* ============================== 8.3 ============================== */
const TH='(a || (b && c)) && d';
lines(TH,'a',['((true ∨ (b ∧ c)) ∧ d) ⊕ ((false ∨ (b ∧ c)) ∧ d)','(true ∧ d) ⊕ (b ∧ c ∧ d)','d ⊕ (b ∧ c ∧ d)','(d ∧ ¬(b ∧ c ∧ d)) ∨ (¬d ∧ (b ∧ c ∧ d))','d ∧ (¬b ∨ ¬c ∨ ¬d)','(¬b ∨ ¬c) ∧ d'],'8.3.3 Thermostat p_a (book: = (¬b ∨ ¬c) ∧ d)');
same(E.det(TH,'b').final,'¬a ∧ c ∧ d','8.3.3 p_b');same(E.det(TH,'c').final,'¬a ∧ b ∧ d','8.3.3 p_c');same(E.det(TH,'d').final,'a ∨ (b ∧ c)','8.3.3 p_d');
['a','b','c','d'].forEach(c=>stepsValid(TH,c));
/* Table 8.4: a: TtFt/FtFt (rows 3, 11); b: fTtt/fFtt (9, 13); c: ftTt/ftFt (9, 11); d: tttT/tttF (1, 2) */
[['a',3,11],['b',9,13],['c',9,11],['d',1,2]].forEach(x=>ok(E.pairCheck(TH,x[0],x[1],x[2]).CACC,'8.3 Table 8.4 CACC pair for '+x[0]+': rows '+x[1]+', '+x[2]));
ok(E.criteria(TH,[3,11,9,13,1,2],'CACC').ok,'8.3 Table 8.4: the six tests satisfy CACC');
/* Table 8.2 reachability of line 40: the book's simplification is wrong (errata) */
ok(!E.equiv('!((a || (b && c)) && d)','!c || (!a && (!b || !d))').equal,'8.3 Table 8.2 text: "!c || (!a && (!b || !d))" is NOT the negation (book error)');
same('!((a || (b && c)) && d)','!d || (!a && (!b || !c))','8.3 reachability of line 42, corrected');
/* the Thermostat twin against the book's worked values (dTemp = 69 via setSetting) */
const TW=twins.thermostat;
const pat=r=>['a','b','c','d'].map(k=>r.clauses[k].value?'t':'f').join('');
{const r=trace.run(TW,{});eq([pat(r),r.ret,r.lines.slice(0,5)],['tttt',true,[24,26,28,30,33]],'8.3.1 Figure 8.4: PC true test (63, 5, true, 70, 10, 12)')}
eq(pat(trace.run(TW,{curTemp:66,override:false,overTemp:67,timeSinceLastRun:8})),'ffff','8.3.2 Figure 8.5: all clauses false (66, false, 67, 8)');
eq(trace.run(TW,{curTemp:66,override:false,overTemp:67,timeSinceLastRun:8}).ret,false,'8.3.2 all-false test returns false');
{const r=trace.run(TW,{curTemp:66,override:false,overTemp:67,timeSinceLastRun:8});eq(['b','c','d'].map(k=>r.clauses[k].evaluated),[true,false,false],'8.3.2 short circuit: with all false, c and d are not evaluated')}
{const r=trace.run(TW,{});eq(['b','c'].map(k=>r.clauses[k].evaluated),[false,false],'8.3.2 short circuit: with all true, b and c are not evaluated')}
const CACC6=[{curTemp:63,override:true,overTemp:65,timeSinceLastRun:12,want:'ttft'},{curTemp:66,override:true,overTemp:65,timeSinceLastRun:12,want:'ftft'},
 {curTemp:66,override:true,overTemp:72,timeSinceLastRun:12,want:'fttt'},{curTemp:66,override:false,overTemp:70,timeSinceLastRun:12,want:'fftt'},
 {curTemp:63,override:true,overTemp:70,timeSinceLastRun:12,want:'tttt'},{curTemp:63,override:true,overTemp:70,timeSinceLastRun:8,want:'tttf'}];
const book84=[];
CACC6.forEach((t,i)=>{const inp=Object.assign({},t);delete inp.want;const got=pat(trace.run(TW,inp));book84.push(got);
  if(i===3)eq(got,'ffft','8.3.3 test 4 as printed: overTemp 70 gives c = (66 < 65) = false, not true (book error)');
  else eq(got,t.want,'8.3.3 CACC test '+(i+1))});
eq(pat(trace.run(TW,{curTemp:66,override:false,overTemp:72,timeSinceLastRun:12})),'fftt','8.3.3 test 4 corrected (overTemp 72) gives f F t t');
ok(trace.check(TW,'curTemp = 66, override = false, overTemp = 72',{clauses:{a:false,b:false,c:true,d:true},preds:{'28-30':false}}).ok,'trace.check: corrected test 4 by typed text');
ok(!trace.check(TW,'curTemp = 66, override = false, overTemp = 70',{clauses:{c:true}}).ok,'trace.check: the printed test 4 fails the goal c = true');
eq(trace.run(TW,{}).vars.timeNeeded.value,-7,'line 35: timeNeeded = curTemp - overTemp = 63 - 70');
/* trash / takeOut (exercise 7.4 Q4) */
const TR=twins.trash;
eq([0,4,6].map(x=>{const r=trace.run(TR,{x});return [r.vars.m.value,r.vars.n.value]}),[[0,0],[4,16],[4,12]],'7.4 Q4 x = 0, 4, 6 give (m, n) = (0,0), (4,16), (4,12)');
eq([0,4,6].map(x=>trace.run(TR,'x = '+x).out[0]),['o is: 0','o is: 200','o is: 192'],'7.4 Q4 printed output');
eq(trace.run(TR,{x:6}).lines,[1,5,6,7,8,9,12,15,19,20,21,24,12,13],'7.4 Q4 x = 6 executed lines');
{let both=false;for(let x=-20;x<=20;x++)if(trace.check(TR,{x},{lines:[9,23]}).ok)both=true;ok(!both,'7.4 Q4 the pair (n at line 9, b at line 23) is infeasible: no x runs both')}
ok(trace.check(TR,'6',{lines:[9,21],vars:{n:12}}).ok,'trace.check by a bare value');
eq(trace.parseInputs(TR,'y = 3').error,'y is not an input of trash(x) and takeOut(a, b) (inputs: x).','trace.parseInputs error message');
/* exercise 8.3 Q5 (c): checkIt output for all eight rows (solution's output listing) */
eq(E.table('a && (b || c)').rows.map(r=>trace.run(twins.checkIt,{a:r.v.a,b:r.v.b,c:r.v.c}).out[0]),
  ['P is true','P is true','P is true','P isn’t true','P isn’t true','P isn’t true','P isn’t true','P isn’t true'],'8.3 Q5 (c) checkIt() output per row');
/* exercise 8.3 Q7 (a): GACC for A || B || C is rows 4, 6, 7, 8; GACC = CACC = RACC */
['A','B','C'].forEach((c,i)=>eq(['GACC','CACC','RACC'].map(k=>E.pairs('A || B || C',c,k)),[[[[4,8],[6,8],[7,8]][i]],[[[4,8],[6,8],[7,8]][i]],[[[4,8],[6,8],[7,8]][i]]],'8.3 Q7 (a) pairs for '+c));
ok(E.criteria('A || B || C',[4,6,7,8],'GACC').ok,'8.3 Q7 (a) T_GACC = {4, 6, 7, 8}');
/* Q7 (b), (c): edge coverage on fragment Q: both branches of the three ifs */
function edgeCov(tests){const seen={};tests.forEach(t=>{const r=trace.run(twins.fragmentQ,{A:t[0],B:t[1],C:t[2]});r.predLog.forEach(p=>seen[p.id+':'+p.value]=1)});return ['1','6','11'].every(id=>seen[id+':true']&&seen[id+':false'])}
const T_=true,F_=false;
ok(edgeCov([[T_,F_,F_],[F_,T_,F_],[F_,F_,T_],[F_,F_,F_]]),'8.3 Q7 (b) the GACC tests give edge coverage on fragment Q (solution: yes)');
const EDGE=[[[T_,T_,T_],[F_,T_,T_]],[[T_,T_,F_],[F_,T_,T_]],[[T_,F_,T_],[F_,T_,T_]],[[T_,F_,F_],[F_,T_,T_]],[[T_,T_,T_],[F_,T_,F_]],[[T_,T_,F_],[F_,T_,F_]],[[T_,F_,T_],[F_,T_,F_]],[[T_,F_,F_],[F_,T_,F_]]];
EDGE.forEach((e,i)=>ok(edgeCov(e.concat([[F_,F_,T_],[F_,F_,F_]])),'8.3 Q7 (c) T_EDGE:'+(i+1)+' gives edge coverage'));
ok(!edgeCov([[T_,F_,F_],[F_,T_,F_],[F_,F_,T_]]),'8.3 Q7 (c) without (F, F, F) the false edge of C is missed');
/* exercise 8.3 Q6: twoPred, RACC for z && x+y == 10 with z = (x < y) */
{const run=(x,y)=>trace.run(twins.twoPred,{x,y});const r=run(4,6);eq([r.clauses.z.value,r.clauses['x+y == 10'].value,r.ret],[true,true,'A'],'8.3 Q6 twoPred(4, 6) returns "A"');
 eq(run(6,4).clauses.z.value,false,'8.3 Q6 twoPred(6, 4): z is false');eq(run(6,4).clauses['x+y == 10'].evaluated,false,'8.3 Q6 short circuit when z is false')}

/* ============================== parsing and helpers ============================== */
eq(E.parse('a and not b or c -> d <-> e').text,'(((a ∧ ¬b) ∨ c) → d) ↔ e','ascii operators and precedence');
eq(E.parse('a -> b -> c').text,'a → (b → c)','→ groups to the right');
eq(E.parse('!(x != y) && f(z)').text,'¬(x != y) ∧ f(z)','!= stays in a clause; ! is not');
eq(E.parse('x < (y + 1) || (a + b) < c').text,'(x < (y + 1)) ∨ ((a + b) < c)','parenthesised arithmetic in clauses');
['a ∧ (b','a ∧','a b','(a))','∧ a'].forEach(s=>{let t=false;try{E.parse(s)}catch(e){t=/./.test(e.message)}ok(t,'parse error for "'+s+'"')});
eq(E.parseRows('(2, 6), (3, 7)').pairs,[[2,6],[3,7]],'parseRows pairs');eq(E.parseRows('2-6').pairs,[[2,6]],'parseRows dash');
eq(E.parseRows('1, 4, 5').rows,[1,4,5],'parseRows rows');ok(!!E.parseRows('(2,6), 7').error,'parseRows loose number');
eq(E.samePairs(E.pairs('a ∧ (b ∨ c)','a','RACC'),E.parseRows('(5,1),(2,6),(3,7)')).ok,true,'samePairs ignores order inside a pair');
ok(E.equiv('a and not c','¬c ∧ a').equal&&!E.equiv('a ∧ c','a').equal,'equiv');
/* every det() over every clause of a batch of predicates: steps stay equivalent */
['a','¬a','a ∧ b ∧ c','(a ∨ b) ∧ (¬a ∨ c)','(a ↔ b) ∧ c','(a ∧ b) ↔ (c ∧ d)','a ⊕ b ⊕ c','(a → b) ∧ (b → c)','¬(a ∧ (b ∨ ¬c)) ∨ d','(a ∨ b) ⊕ (c ∧ d)'].forEach(p=>E.clauses(p).forEach(c=>stepsValid(p,c)));

if(fails.length){console.log(fails.length+' of '+n+' CHECKS FAIL:\n  '+fails.join('\n  '));process.exit(1)}
console.log('ALL '+n+' CHECKS PASS');
if(process.argv.includes('-v'))console.log(Q4report.join('\n'));
