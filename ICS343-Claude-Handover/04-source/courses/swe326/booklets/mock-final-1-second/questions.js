/* Mock final 1, part 3, one item per part. Every item from:'new'; keys checked in courses/swe326/final/_verify/mocks.js. */
function mk1s_row(w,d,e){if(w<=0)return null;var zone=(d/100)|0;return [e,zone<2,w<=30]}
function mk1s_no(r){return 1+(r[0]?0:4)+(r[1]?0:2)+(r[2]?0:1)}
QB.push(
{id:'B-mock-final-1-second-1', part:'a', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Give the reachability condition for the predicate on line 5, and say what clause b, <code>zone &lt; 2</code>, means in terms of the inputs.</p>',
 steps:[
  'Line 5 runs only when line 2 is false: reachability is <code>weight &gt; 0</code>.',
  '<code>zone</code> is an internal variable: no test can set it. It is <code>dist / 100</code>, integer division, so zone &lt; 2 holds for every dist up to 199 (and for negative dist). zone = 2 starts at dist = 200.',
  'Reach: weight &gt; 0. Clause b is true exactly when dist &lt; 200.'],
 why:'Reachability weight > 0; b ⇔ dist < 200.'},

{id:'B-mock-final-1-second-2', part:'b', kind:'tp-formula', from:'new', ansFrom:'ours',
 prompt:'<p>Write p for line 5 with the letters a, b, c, then compute and simplify p<sub>a</sub>.</p>',
 a:{expr:'¬b ∧ c', show:'¬b ∧ c', lhs:'p_a', of:'(a ∨ b) ∧ c', major:'a'},
 steps:[
  'p = (a ∨ b) ∧ c.',
  'p<sub>a</sub> = p<sub>a=true</sub> ⊕ p<sub>a=false</sub> = c ⊕ (b ∧ c) &nbsp;<span class="muted">(true ∨ b = true; false ∨ b = b)</span>',
  'c ⊕ (b ∧ c) is true when c is true and b ∧ c is false, that is c true and b false.',
  'So p<sub>a</sub> = <b>¬b ∧ c</b>: express decides only when dist ≥ 200 and weight ≤ 30.'],
 why:'p_a = ¬b ∧ c.'},

{id:'B-mock-final-1-second-3', part:'c', kind:'tp-formula', from:'new', ansFrom:'ours',
 prompt:'<p>Compute and simplify p<sub>c</sub>.</p>',
 a:{expr:'a ∨ b', show:'a ∨ b', lhs:'p_c', of:'(a ∨ b) ∧ c', major:'c'},
 steps:[
  'p<sub>c</sub> = (a ∨ b) ⊕ false &nbsp;<span class="muted">(x ∧ true = x; x ∧ false = false)</span>',
  'x ⊕ false = x.',
  'So p<sub>c</sub> = <b>a ∨ b</b>. By the same steps p<sub>b</sub> = ¬a ∧ c.'],
 why:'p_c = a ∨ b.'},

{id:'B-mock-final-1-second-4', part:'d', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Find a smallest set of truth table rows that satisfies CACC for all three clauses. Say which pair serves each clause.</p>',
 steps:[
  'Clause a: p<sub>a</sub> = ¬b ∧ c leaves one pair, row 3 (T, F, T) with row 7 (F, F, T). p is true then false.',
  'Clause b: p<sub>b</sub> = ¬a ∧ c leaves one pair, row 5 (F, T, T) with row 7.',
  'Clause c: p<sub>c</sub> = a ∨ b; c true in rows 1, 3, 5, c false in rows 2, 4, 6, nine pairs. Reuse row 3 and add row 4 (T, F, F).',
  'Rows 3 and 7 are forced, 5 is forced, and c needs a row with c false, none of which is among 3, 5, 7: at least 4 rows.',
  'Rows 3, 4, 5, 7: a by (3, 7), b by (5, 7), c by (3, 4).'],
 why:'Rows 3, 4, 5 and 7: a (3, 7), b (5, 7), c (3, 4), or another c pair with one new row.'},

{id:'B-mock-final-1-second-5', part:'e', kind:'tp-inputs', from:'new', ansFrom:'ours',
 prompt:'<p>Give the two tests for clause a\'s pair: test 1 on row 3, test 2 on row 7. Give express as 1 for true, 0 for false.</p>',
 a:{call:'', params:['weight1','dist1','express1','weight2','dist2','express2'], key:[10,250,1,10,250,0],
    goal:function(out){return !!out.ok},
    run:function(w1,d1,e1,w2,d2,e2){if([e1,e2].some(function(e){return e!==0&&e!==1}))return {ok:false,path:[],note:'express must be 1 or 0.'};
      var r1=mk1s_row(w1,d1,e1===1),r2=mk1s_row(w2,d2,e2===1);
      if(!r1||!r2)return {ok:false,path:[],note:'a weight of 0 or less returns -1 at line 3, so line 5 is never reached.'};
      var n1=mk1s_no(r1),n2=mk1s_no(r2);
      if(n1===3&&n2===7)return {ok:true,path:[]};
      return {ok:false,path:[],note:'these inputs give rows '+n1+' and '+n2+'. Row 3 needs express true, dist 200 or more, weight 30 or less; row 7 the same with express false.'}}},
 steps:[
  'Both tests: weight &gt; 0 to reach line 5. Row 3 and row 7 both need b false (dist ≥ 200) and c true (weight ≤ 30).',
  'Test 1, row 3: <b>days (10, 250, true)</b>. zone = 2. p is true: returns 1.',
  'Test 2, row 7: <b>days (10, 250, false)</b>. p is false: returns 3 + 2 = 5.',
  'Only express changed, and the result went from 1 to 5: a determines p.'],
 why:'For example days (10, 250, true) = 1 and days (10, 250, false) = 5.'},

{id:'B-mock-final-1-second-6', part:'f', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Give inputs and expected results for the other two rows of your set. In which of your four tests does Java never evaluate <code>zone &lt; 2</code>, and does that break the CACC requirement for b?</p>',
 steps:[
  'Row 5 (F, T, T): express false, dist below 200, weight ≤ 30: <b>days (10, 150, false)</b> returns 1.',
  'Row 4 (T, F, F): express true, dist ≥ 200, weight above 30: <b>days (40, 250, true)</b>. p is false (c is false): returns 3 + 2 = 5.',
  'Short circuit: when express is true, <code>||</code> skips <code>zone &lt; 2</code>. That happens in the row 3 and row 4 tests.',
  'b\'s requirement is the pair (5, 7), and both have express false, so in both tests Java does evaluate zone &lt; 2. The skipped evaluations sit only in tests for a and c, where b is a minor clause.',
  'days (10, 150, false) = 1 and days (40, 250, true) = 5. zone &lt; 2 is skipped in the row 3 and row 4 tests; b\'s pair is unaffected.'],
 why:'days (10, 150, false) = 1; days (40, 250, true) = 5. b is not evaluated in the row 3 and 4 tests, which are not b\'s pair.'},

{id:'B-mock-final-1-second-7', part:'g', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p><b>The change.</b> A developer edits line 5 to <code>if ((express || zone &lt; 2) || weight &lt;= 30)</code>. What happens to the CACC test requirements? Which of your four tests survive, which go, and which new tests are needed (with expected results)?</p>',
 steps:[
  'The new predicate is p\' = a ∨ b ∨ c. Reachability is still weight &gt; 0.',
  'Determination: p<sub>a</sub> = ¬b ∧ ¬c, p<sub>b</sub> = ¬a ∧ ¬c, p<sub>c</sub> = ¬a ∧ ¬b. In an or, a clause decides only when every other clause is false.',
  'So each clause has exactly one CACC pair, all sharing row 8 (all false): a (4, 8), b (6, 8), c (7, 8). The TR changes from {a: (3, 7), b: (5, 7), c: nine pairs} to three pairs, and the only smallest set is rows 4, 6, 7, 8.',
  'Survive: the row 7 test days (10, 250, false), now returning 1, and the row 4 test days (40, 250, true), now returning 1. Go: the row 3 and row 5 tests (two clauses true, nothing decides).',
  'New: row 6, days (40, 150, false), returns 1; row 8, days (40, 250, false), returns 3 + 2 = 5. Final set: rows 4, 6, 7, 8.'],
 why:'p becomes a ∨ b ∨ c; pairs (4, 8), (6, 8), (7, 8). Keep the row 7 and row 4 tests (both now return 1); drop rows 3 and 5; add days (40, 150, false) = 1 and days (40, 250, false) = 5.'}
);
