/* Timed problem 8, one item per part. Every item from:'new'; keys in courses/swe326/final/_verify/keys.js. */
/* a run of grade, with the clause values at line 8 (null when line 8 is not reached) */
function finq8_run(score,late,bonus){if(score<0)return {out:'X',reached:false};var total=score+bonus;if(late)total=total-10;
  var a=total>=90,b=!!late,c=bonus>5;return {out:(a&&!b)||c?'A':'B',reached:true,a:a,b:b,c:c,total:total}}
function finq8_pair(major,v){var L=['score','late','bonus'];
  if(v[1]!==0&&v[1]!==1||v[4]!==0&&v[4]!==1)return {ok:false,path:[],note:'late must be 1 or 0.'};
  var r1=finq8_run(v[0],v[1],v[2]),r2=finq8_run(v[3],v[4],v[5]);
  if(!r1.reached||!r2.reached)return {ok:false,path:[],note:'a test with a negative score returns at line 4 and never reaches line 8.'};
  var minors=['a','b','c'].filter(function(k){return k!==major}),T=function(x){return x?'true':'false'};
  if(!r1[major])return {ok:false,path:[],note:'in test 1 clause '+major+' is false (total = '+r1.total+'); test 1 needs it true.'};
  if(r2[major])return {ok:false,path:[],note:'in test 2 clause '+major+' is true (total = '+r2.total+'); test 2 needs it false.'};
  var det=function(r){var x=Object.assign({},r),y=Object.assign({},r);x[major]=true;y[major]=false;var p=function(s){return (s.a&&!s.b)||s.c};return p(x)!==p(y)};
  if(!det(r1))return {ok:false,path:[],note:'in test 1, '+major+' does not determine p: '+minors.map(function(k){return k+' is '+T(r1[k])}).join(' and ')+' (total = '+r1.total+').'};
  if(!det(r2))return {ok:false,path:[],note:'in test 2, '+major+' does not determine p: '+minors.map(function(k){return k+' is '+T(r2[k])}).join(' and ')+' (total = '+r2.total+').'};
  return {ok:true,path:[]}}
QB.push(
{id:'B-fin-8-source-1', part:'a', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>List the predicates of <code>grade</code>, with their line numbers, and the reachability condition of each.</p>',
 steps:[
  'Predicates: line 3, <code>score &lt; 0</code>; line 6, <code>late</code>; line 8, <code>(total &gt;= 90 &amp;&amp; !late) || bonus &gt; 5</code>.',
  'Line 3 is the first statement: it is always reached. Reachability: true.',
  'Line 6 is reached only when line 3 did not return: <code>score &gt;= 0</code>. Line 7 changes <code>total</code> but returns nothing, so line 8 has the same condition.',
  '<p>Line 3: true. Line 6: <code>score &gt;= 0</code>. Line 8: <code>score &gt;= 0</code>.</p>'
 ],
 why:'Line 3 (score < 0): always; line 6 (late): score >= 0; line 8: score >= 0.'},

{id:'B-fin-8-source-2', part:'b', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Abbreviate the clauses of line 8 and write the predicate. Which variable is internal, and how is it written in terms of the inputs?</p>',
 steps:[
  'Three clauses: a = <code>total &gt;= 90</code>, b = <code>late</code>, c = <code>bonus &gt; 5</code>. <code>!late</code> is not a new clause; it is ¬b.',
  'The predicate: p = (a ∧ ¬b) ∨ c.',
  '<code>total</code> is internal: a test cannot set it. Lines 5 and 7 give it: total = score + bonus, minus 10 when late is true.',
  'So a is <code>score + bonus &gt;= 90</code> when late is false, and <code>score + bonus &gt;= 100</code> when late is true. <b>late appears in two clauses</b>: b directly, and a through total.'
 ],
 why:'a: total >= 90, b: late, c: bonus > 5; p = (a ∧ ¬b) ∨ c; total = score + bonus − (10 if late).'},

{id:'B-fin-8-source-3', part:'c', kind:'tp-formula', from:'new', ansFrom:'ours',
 prompt:'<p>Give p<sub>a</sub>, the condition under which a determines p.</p>',
 a:{expr:'¬b ∧ ¬c', show:'¬b ∧ ¬c', lhs:'p_a', of:'(a ∧ ¬b) ∨ c', major:'a'},
 steps:[
  'p<sub>a</sub> = ((true ∧ ¬b) ∨ c) ⊕ ((false ∧ ¬b) ∨ c) = (¬b ∨ c) ⊕ c.',
  'Expand the XOR and simplify: ((¬b ∨ c) ∧ ¬c) ∨ (b ∧ ¬c ∧ c) = ¬b ∧ ¬c.',
  'p<sub>a</sub> = <b>¬b ∧ ¬c</b>: late false and <code>bonus &lt;= 5</code>.'
 ],
 why:'p_a = ¬b ∧ ¬c: late false, bonus at most 5.'},

{id:'B-fin-8-source-4', part:'d', kind:'tp-inputs', from:'new', ansFrom:'ours',
 prompt:'<p>Give two tests that satisfy CACC for clause a: test 1 with a true, test 2 with a false, and a determining p in both. Give the expected result of each.</p>',
 a:{call:'', params:['score1','late1','bonus1','score2','late2','bonus2'], key:[88,0,2,80,0,2],
    goal:function(out){return !!out.ok}, run:function(){return finq8_pair('a',[].slice.call(arguments))}},
 steps:[
  'Reachability: <code>score &gt;= 0</code> in both tests. Determination: p<sub>a</sub> = ¬b ∧ ¬c, so late is false and <code>bonus &lt;= 5</code> in both.',
  'Test 1, a true: with late false, <code>score + bonus &gt;= 90</code>. Take bonus 2 and score 88: total 90.',
  'Test 2, a false: <code>score + bonus &lt; 90</code>. Keep bonus 2 and late false and lower the score to 80: total 82.',
  '<b>grade (88, false, 2)</b> returns <code>\'A\'</code> and <b>grade (80, false, 2)</b> returns <code>\'B\'</code>: a flips and p flips with it.'
 ],
 why:'For example grade (88, false, 2) = A and grade (80, false, 2) = B.'},

{id:'B-fin-8-source-5', part:'e', kind:'tp-inputs', from:'new', ansFrom:'ours',
 prompt:'<p>Now clause b. p<sub>b</sub> = a ∧ ¬c. Give two tests: test 1 with b true (late), test 2 with b false, and b determining p in both. Watch clause a.</p>',
 a:{call:'', params:['score1','late1','bonus1','score2','late2','bonus2'], key:[96,1,4,96,0,4],
    goal:function(out){return !!out.ok}, run:function(){return finq8_pair('b',[].slice.call(arguments))}},
 steps:[
  'Both tests need a true and c false: <code>total &gt;= 90</code> and <code>bonus &lt;= 5</code>, with <code>score &gt;= 0</code>.',
  'The trap: late is in clause a too. With score 86 and bonus 4, late false gives total 90 (a true), but late true gives total 80: a turns false and b no longer determines p.',
  'So pick values where a holds even after the 10 is taken off: <code>score + bonus &gt;= 100</code>. Score 96 and bonus 4: total 90 when late, 100 when not.',
  '<b>grade (96, true, 4)</b> returns <code>\'B\'</code> and <b>grade (96, false, 4)</b> returns <code>\'A\'</code>.'
 ],
 why:'For example grade (96, true, 4) = B and grade (96, false, 4) = A; score + bonus must be at least 100 so that a stays true when late.'}
);
