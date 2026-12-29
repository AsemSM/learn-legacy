/* Mock final 2, part 3, one item per part. Every item from:'new'; keys checked in courses/swe326/final/_verify/mocks.js. */
function mk2s_run(units,senior){var ids=['units','base12'],L=12;if(units>0){ids.push(senior?'rate4':'rate2');L=14}if(units>50)L=16;ids.push('c'+L);return ids}
var mk2s_NAME={units:'(bill(), units, 1) → (charge(), u, 13)',rate2:'(bill(), rate, 2) → (charge(), r, 14)',rate4:'(bill(), rate, 4) → (charge(), r, 14)',
 base12:'(bill(), base, 5) → (charge(), b, 12)',c12:'(charge(), c, 12) → (bill(), amount, 7)',c14:'(charge(), c, 14) → (bill(), amount, 7)',c16:'(charge(), c, 16) → (bill(), amount, 7)'};
QB.push(
{id:'B-mock-final-2-second-1', part:'a', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Give the call site and the interface: which actual parameter goes to which formal parameter, and where the returned value goes.</p>',
 steps:[
  'The call is on line 6: <code>bill</code> is the caller, <code>charge</code> the callee.',
  'Actuals in order <code>units</code>, <code>rate</code>, <code>base</code>; formals <code>u</code>, <code>r</code>, <code>b</code>.',
  '<code>charge</code> returns <code>c</code> (line 17) and line 6 stores it in <code>amount</code>.',
  'Call site 6; <code>units</code> → <code>u</code>, <code>rate</code> → <code>r</code>, <code>base</code> → <code>b</code>, return <code>c</code> → <code>amount</code>.'],
 why:'Call site 6; units → u, rate → r, base → b; c is returned into amount.'},

{id:'B-mock-final-2-second-2', part:'b', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>List the last-defs and the first-uses of every coupling variable. Watch <code>b</code> and <code>r</code>.</p>',
 steps:[
  'Caller side: <code>units</code> {1}; <code>rate</code> is defined on 2 and 4, and each reaches line 6 on its own branch: {2, 4}; <code>base</code> {5}.',
  'Return side: <code>c</code> is defined on 12, 14 and 16. u ≤ 0 skips 14 and 16, so 12 reaches the return; 0 &lt; u ≤ 50 skips 16, so 14 does; u &gt; 50 runs 16. So {12, 14, 16}.',
  'First-uses in <code>charge</code>: <code>u</code> is first read on 13. <code>b</code> is read on 12 and on 14, but 12 comes first on every path, so only 12 is a first-use. <code>r</code> is read only on 14, so 14 is its first-use, even though some runs never reach it.',
  'Back in <code>bill</code>: line 6 stores the value; line 7 reads it first.',
  'Last-defs: units {1}, rate {2, 4}, base {5}, c {12, 14, 16}. First-uses: u {13}, r {14}, b {12}, amount {7}.'],
 why:'Last-defs units 1, rate 2 and 4, base 5, c 12, 14, 16; first-uses u 13, r 14, b 12, amount 7.'},

{id:'B-mock-final-2-second-3', part:'c', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>List every coupling du-pair.</p>',
 steps:[
  'Pair each last-def with each first-use of the same value: units 1 × 1, rate 2 × 1, base 1 × 1, and the return 3 × 1.',
  '1 + 2 + 1 + 3 = 7 pairs.',
  '(bill(), units, 1) → (charge(), u, 13); (bill(), rate, 2) → (charge(), r, 14); (bill(), rate, 4) → (charge(), r, 14); (bill(), base, 5) → (charge(), b, 12); (charge(), c, 12) → (bill(), amount, 7); (charge(), c, 14) → (bill(), amount, 7); (charge(), c, 16) → (bill(), amount, 7).'],
 why:'Seven pairs: units 1 to u 13; rate 2 and 4 to r 14; base 5 to b 12; c 12, 14 and 16 to amount 7.'},

{id:'B-mock-final-2-second-4', part:'d', kind:'tp-inputs', from:'new', ansFrom:'ours',
 prompt:'<p>Give the fewest tests that satisfy All-Coupling-Use, and the value <code>bill</code> returns for each. Give senior as 1 for true, 0 for false.</p>',
 a:{call:'', params:['units1','senior1','units2','senior2','units3','senior3'], key:[0,0,20,0,60,1],
    goal:function(out){return !!out.ok},
    run:function(u1,s1,u2,s2,u3,s3){if([s1,s2,s3].some(function(s){return s!==0&&s!==1}))return {ok:false,path:[],note:'senior must be 1 or 0.'};
      var got={};[[u1,s1],[u2,s2],[u3,s3]].forEach(function(t){mk2s_run(t[0],t[1]===1).forEach(function(k){got[k]=1})});
      var miss=Object.keys(mk2s_NAME).filter(function(k){return !got[k]});
      if(!miss.length)return {ok:true,path:[]};
      return {ok:false,path:[],note:'these tests miss '+miss.length+(miss.length>1?' pairs, for example ':' pair, ')+mk2s_NAME[miss[0]]+'.'}}},
 steps:[
  'The three return pairs need three different ranges of units: u ≤ 0 (12 reaches the return), 0 &lt; u ≤ 50 (14), u &gt; 50 (16). One run takes one range, so at least 3 tests.',
  'The two rate pairs need r read on 14, so units above 0, once with senior false (2 reaches the call) and once with senior true (4).',
  'Every run tours the units and base pairs.',
  'bill (0, false): c = 10, returns 10. bill (20, false): c = 10 + 20 × 4 = 90, returns 90. bill (60, true): c = 10 + 60 × 3 + 2 × 10 = 210, capped, returns 200.',
  '3 tests: bill (0, false) = 10, bill (20, false) = 90, bill (60, true) = 200 (the senior values of the last two may be swapped).'],
 why:'For example bill (0, false) = 10, bill (20, false) = 90, bill (60, true) = 200.'},

{id:'B-mock-final-2-second-5', part:'e', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p><b>Change 1.</b> Line 12 becomes <code>int c = 0;</code> (nothing else changes). What happens to the coupling TR? Do your three tests still satisfy All-Coupling-Use?</p>',
 steps:[
  'Line 12 no longer reads <code>b</code>. Now <code>b</code> is first read on 14, so its first-use moves from 12 to 14.',
  'The pair (bill(), base, 5) → (charge(), b, 12) disappears, and (bill(), base, 5) → (charge(), b, 14) appears. c is still defined on 12, so the three return pairs stay. Still 7 pairs.',
  'The test with units 0 never reaches 14, so it no longer tours a base pair. The tests with units 20 and 60 do.',
  'The base pair moves from b 12 to b 14; the other six stay. The same three tests still satisfy All-Coupling-Use; bill (0, false) now returns 0.'],
 why:'(base, 5) → (b, 12) is replaced by (base, 5) → (b, 14); still 7 pairs and the same 3 tests work; bill (0, false) returns 0.'},

{id:'B-mock-final-2-second-6', part:'f', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p><b>Change 2</b>, on the original code. Line 15 becomes <code>if (u &gt; 0)</code>. What happens to the coupling TR, and to the number of tests?</p>',
 steps:[
  'The graph is the same, so the same 7 pairs are listed. But look at the def of c on 14: it runs only when u &gt; 0, and then line 15 is true too, so 16 always overwrites c.',
  'No input takes 14 to the return def-clear: (charge(), c, 14) → (bill(), amount, 7) becomes infeasible. A tester drops it from the TR (best effort) and reports it.',
  'The six other pairs still need: one test with units ≤ 0 (the pair from 12), and two with units above 0 for the two rate pairs (they now also reach 16). Still 3 tests.',
  'One pair becomes infeasible: 6 pairs can be toured, still with 3 tests. bill (20, false) now returns 10 + 80 + 2 × (20 - 50) = 30.'],
 why:'(c, 14) → (amount, 7) becomes infeasible; 6 feasible pairs, still 3 tests; bill (20, false) returns 30.'}
);
