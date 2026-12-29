/* Timed problem (not in the book): clauses, the truth table, PC, CC and CoC, owner: final. Recipe slide final:pc-cc-coc.
   Keys checked by courses/swe326/final/_verify/keys.js (test-logic table and evalRow). */
BOOKLET={
 title:'Timed problem 6: PC, CC and CoC on one predicate (10 minutes)',
 intro:'Not in the book. One predicate from an if statement: list its clauses, build its truth table, give tests for predicate, clause and combinatorial coverage, and find a clause coverage set that misses predicate coverage.',
 booklet:{
  system:'test-practice', group:'Timed problems', chapter:'final', chip:'Timed problem', unit:'part',
  label:'The problem', hint:'the predicate, kept open',
  ex:'Generated problem, written for this course', key:'here',
  views:[
   {kind:'code', title:'Code', name:'fragment', nums:false, code:'if (x > 0 && (!done || y == 1))\n   send ();'},
   {kind:'text', title:'Notation', html:'<p>Write the clauses as a = (x &gt; 0), b = done, c = (y == 1), so that p = a ∧ (¬b ∨ c).</p><p>Rows are numbered from 1, all clauses true first, counting down in binary.</p>'}
  ]
 }
};
