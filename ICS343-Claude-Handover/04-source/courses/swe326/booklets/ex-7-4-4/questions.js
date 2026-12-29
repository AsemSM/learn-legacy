/* The parts of exercise 7.4 Q4, one item each. Key worked out here (the authors' solution is instructor-only). */
var ch7q4_TO={nodes:['15','19','20','21','23','24'], edges:'15-19, 19-20, 20-21, 20-23, 21-24, 23-24', initial:['15'], final:['24'],
  pos:{15:[1,0],19:[1,1],20:[1,2],21:[0,3],23:[2,3],24:[1,4]}};
/* the trash twin from test-logic (the same code the deck's trace panel runs), with a plain fallback */
function ch7q4_run(x){try{var L=K.use('test-logic'),r=L.trace.run(L.twins.trash,{x:x});if(r&&r.lines)return r.lines}catch(e){}
  var m=0,L2=[1,5,6],n,a,e;if(x>0){m=4;L2.push(7)}L2.push(8);if(x>5){n=3*m;L2.push(9)}else{n=4*m;L2.push(11)}L2.push(12,15,19,20);a=m;if(a>0)L2.push(21);else L2.push(23);L2.push(24,12,13);return L2}
function ch7q4_pairs(x){var L=ch7q4_run(x),m=L.indexOf(7)>=0?7:5,n=L.indexOf(9)>=0?9:11,b=L.indexOf(21)>=0?21:23;
  return ['(trash(), m, '+m+') → (takeOut(), a, 19)','(trash(), n, '+n+') → (takeOut(), b, '+b+')','(takeOut(), e, '+b+') → (trash(), o, 13)']}
var ch7q4_FEAS=['(trash(), m, 5) → (takeOut(), a, 19)','(trash(), m, 7) → (takeOut(), a, 19)','(trash(), n, 9) → (takeOut(), b, 21)','(trash(), n, 11) → (takeOut(), b, 21)',
  '(trash(), n, 11) → (takeOut(), b, 23)','(takeOut(), e, 21) → (trash(), o, 13)','(takeOut(), e, 23) → (trash(), o, 13)'];
QB.push(
{id:'B-ex-7-4-4-1', part:'a', kind:'tp-steps', ansFrom:'ours', a:'paper',
 prompt:'<p>Give all call sites using the line numbers given.</p>',
 steps:[
  'A call site is the statement, or the CFG node, where one unit calls another. Read both methods line by line and look for calls.',
  'trash calls takeOut at <span data-wl="line:trash.java:12">line 12</span>: <code>int o = takeOut (m, n);</code>. takeOut makes no call of its own. (Line 13 calls the library method println, which is not one of the two units.)',
  'At that call, the actual parameters <code>m</code> and <code>n</code> are mapped to the formal parameters <code>a</code> and <code>b</code>, and the value returned at line 24, <code>e</code>, is assigned to <code>o</code> at line 12.',
  '<p>One call site: <b>line 12</b>, trash() → takeOut(), with m → a, n → b, and the return value e → o.</p>'
 ],
 why:'Line 12: trash() calls takeOut (m, n); m → a, n → b, and e comes back into o.'},

{id:'B-ex-7-4-4-2',imp:1,keyWhy:'Last-defs and first-uses at each call site is the ch7 core step.', part:'b', kind:'tp-steps', ansFrom:'ours', a:'paper',
 prompt:'<p>Give all pairs of last-defs and first-uses.</p>',
 steps:[
  {html:'Draw each CFG with the line numbers as node ids. trash: 1 (entry, x), 5 (m = 0), 6 (x &gt; 0), 7 (m = 4), 8 (x &gt; 5), 9 (n = 3*m), 11 (n = 4*m), 12 (the call), 13 (print o).', fig:{graph:'set'}},
  {html:'takeOut: 15 (entry, a and b receive their values), 19 (d = 42*a), 20 (a &gt; 0), 21 (e = 2*b+d), 23 (e = b+d), 24 (return e).', fig:{graph:ch7q4_TO}},
  {html:'Last-defs of <code>m</code> before the call: 7 always reaches 12 def-clear; 5 reaches it when x &le; 0, along [5, 6, 8, 11, 12], because 7 is skipped. Both are last-defs.', fig:{graph:'set', hl:{nodes:['5','7','12'], edges:[['5','6'],['6','8'],['8','11'],['11','12']]}}},
  'Last-defs of <code>n</code>: 9 and 11, one on each branch of x &gt; 5; each goes straight to 12.',
  {html:'First-uses in takeOut, from the entry 15 along def-clear and use-clear paths. <code>a</code> is used first at 19 (d = 42*a); 20 comes after that use. <code>b</code> is not used at 19 or 20, so it is used first at 21 and at 23, one on each branch.', fig:{graph:ch7q4_TO, hl:{nodes:['19','21','23']}}},
  'The return value: <code>e</code> is last defined at 21 or 23 before <code>return (e)</code>. In trash the value is assigned to <code>o</code> at 12, which is the transfer, not a use; its first-use is the print at 13.',
  '<p>Pair every last-def with every first-use of the same value: 2 + 4 + 2 = 8 coupling du-pairs.</p><p><code>(trash(), m, 5) → (takeOut(), a, 19)</code><br><code>(trash(), m, 7) → (takeOut(), a, 19)</code><br><code>(trash(), n, 9) → (takeOut(), b, 21)</code><br><code>(trash(), n, 9) → (takeOut(), b, 23)</code><br><code>(trash(), n, 11) → (takeOut(), b, 21)</code><br><code>(trash(), n, 11) → (takeOut(), b, 23)</code><br><code>(takeOut(), e, 21) → (trash(), o, 13)</code><br><code>(takeOut(), e, 23) → (trash(), o, 13)</code></p>'
 ],
 why:'m: 5, 7 → a at 19. n: 9, 11 → b at 21, 23. e: 21, 23 → o at 13. Eight pairs.'},

{id:'B-ex-7-4-4-3', part:'c', kind:'tp-inputs', ansFrom:'ours',
 prompt:'<p>Provide test inputs that satisfy all-coupling-uses (note that trash() only has one input).</p><p class="muted">Give x for each of three tests, t1 to t3.</p>',
 a:{call:'', params:['t1','t2','t3'], key:[0,4,6],
    goal:function(out){return !!out.ok},
    run:function(x1,x2,x3){var got={},per=[x1,x2,x3].map(function(x){var p=ch7q4_pairs(x);p.forEach(function(s){got[s]=1});return p}),
      miss=ch7q4_FEAS.filter(function(s){return !got[s]});
      if(!miss.length)return {ok:true,path:[]};
      return {ok:false,path:[],note:'these runs miss '+miss.length+(miss.length>1?' feasible pairs, for example ':' feasible pair, ')+miss[0]+'. Each run tours three pairs, one for m, one for n and one for the return value.'}}},
 steps:[
  'All-coupling-uses: for every last-def, a path to every first-use. Part (b) gives 8 coupling du-pairs. One run of trash takes one last-def of m, one of n and one of e, so it tours exactly three pairs.',
  'Group the inputs by the branches they take. x &le; 0: m = 0 from line 5, n = 4*0 = 0 from line 11, a = 0, so line 23 runs. 1 &le; x &le; 5: m = 4 from line 7, n = 16 from line 11, a = 4, so line 21 runs. x &gt; 5: m = 4, n = 3*4 = 12 from line 9, line 21 again.',
  'Check every pair. (n, 9) → (b, 23) needs line 9, so x &gt; 5; but then m = 4 and a = 4 &gt; 0, so line 21 runs, never 23. No input tours it: the pair is <b>infeasible</b>. The other seven are feasible.',
  'Pick one x from each group: x = 0 tours (m, 5) → (a, 19), (n, 11) → (b, 23), (e, 23) → (o, 13). x = 4 tours (m, 7) → (a, 19), (n, 11) → (b, 21), (e, 21) → (o, 13). x = 6 adds (n, 9) → (b, 21). Together: all seven feasible pairs.',
  '<p>Tests: <b>x = 0, x = 4, x = 6</b> (any x &le; 0, any x from 1 to 5, any x &gt; 5). They print o is: 0, o is: 200 and o is: 192.</p><p>(trash(), n, 9) → (takeOut(), b, 23) is infeasible: x &gt; 5 forces m = 4, so a &gt; 0 and line 21 runs.</p>'
 ],
 why:'x = 0, 4, 6 (one from x ≤ 0, 1 to 5, above 5); (trash(), n, 9) → (takeOut(), b, 23) is infeasible.'}
);
