/* Generated follow-up to book exercise 7.4 Q4 (not in the book); the book set stays as the book asks it. Inputs are
   checked by running the test-logic trash twin; part (c) was checked by running the changed code for x = -20 to 20. */
QB.push(
{id:'B-ex-7-4-4-more-1', part:'a', kind:'tp-inputs', ansFrom:'ours', from:'new',
 prompt:'<p>Give an input x that tours the coupling du-pair <code>(trash(), n, 11) → (takeOut(), b, 21)</code>.</p>',
 a:{call:'trash', params:['x'], key:[4], runner:'trash', goal:{lines:[11,21]}},
 steps:[
  'The pair needs n set at line 11, so <code>x &gt; 5</code> must be false: x &le; 5.',
  'It also needs b used at line 21, so <code>a &gt; 0</code> in takeOut. a is m, which is 4 only when line 7 runs, that is when x &gt; 0.',
  'So 1 &le; x &le; 5. For example x = 4: m = 4, n = 16, a = 4, line 21 runs, and trash prints o is: 200.'
 ],
 why:'Any x from 1 to 5, for example x = 4.'},

{id:'B-ex-7-4-4-more-2', part:'b', kind:'tp-inputs', ansFrom:'ours', from:'new',
 prompt:'<p>Give an input x that tours the return pair <code>(takeOut(), e, 23) → (trash(), o, 13)</code>.</p>',
 a:{call:'trash', params:['x'], key:[0], runner:'trash', goal:{lines:[23,13]}},
 steps:[
  'e must be last defined at line 23, so <code>a &gt; 0</code> must be false in takeOut.',
  'a is m. m stays 0 only when line 7 is skipped, that is when x &le; 0.',
  'Line 13 always runs after the call, so any x &le; 0 works. For example x = 0: e = 0 at line 23, and trash prints o is: 0.'
 ],
 why:'Any x ≤ 0, for example x = 0.'},

{id:'B-ex-7-4-4-more-3', part:'c', kind:'tp-steps', ansFrom:'ours', from:'new', a:'paper',
 prompt:'<p>Suppose line 7 is changed to <code>m = -4;</code>. Which of the 8 coupling du-pairs are feasible now, and which inputs satisfy all-coupling-uses?</p>',
 steps:[
  'The graphs do not change, so the same 8 pairs exist. Only feasibility can change, so follow the values again.',
  'm is now 0 (x &le; 0) or -4 (x &gt; 0). Either way a &le; 0 in takeOut, so line 23 always runs and line 21 never does.',
  'Every pair that ends at line 21 is now infeasible: (n, 9) → (b, 21), (n, 11) → (b, 21) and (e, 21) → (o, 13). The pair that was infeasible before, (n, 9) → (b, 23), is now feasible: x &gt; 5 gives n = -12 and line 23.',
  '<p>Feasible: (m, 5) → (a, 19), (m, 7) → (a, 19), (n, 9) → (b, 23), (n, 11) → (b, 23), (e, 23) → (o, 13). The same three inputs still cover them: x = 0 (lines 5, 11, 23), x = 4 (7, 11, 23) and x = 6 (7, 9, 23).</p><p>One changed constant moved the infeasible pairs; the pair list stays the same, so always check feasibility by running the values.</p>'
 ],
 why:'Pairs ending at 21 become infeasible; (n, 9) → (b, 23) becomes feasible. x = 0, 4, 6 still satisfy all-coupling-uses.'}
);
