/* Timed problem (not in the book): determination by XOR and GACC, CACC, RACC pairs, owner: final. Recipe slides
   final:determination and final:acc-pairs. Keys from test-logic det and pairs, checked by courses/swe326/final/_verify/keys.js. */
BOOKLET={
 title:'Timed problem 7: determination and pairs (20 minutes)',
 intro:'Not in the book. One predicate, the whole written procedure: p<sub>c</sub> for each clause by XOR, then the GACC, CACC and RACC pairs, then a smallest CACC test set.',
 booklet:{
  system:'test-practice', group:'Timed problems', chapter:'final', chip:'Timed problem', unit:'part',
  label:'The problem', hint:'the predicate, kept open',
  ex:'Generated problem, written for this course', key:'here',
  views:[{kind:'text', title:'Predicate', html:'<p style="font-size:1.15em">p = (a ∧ ¬b) ∨ c</p><p>Rows are numbered from 1, all clauses true first, counting down in binary. Pairs are written (row with the clause true, row with it false).</p>'+
   '<table class="plain"><tr><th>row</th><th>a</th><th>b</th><th>c</th><th>p</th></tr>'+[[1,'T','T','T','T'],[2,'T','T','F','F'],[3,'T','F','T','T'],[4,'T','F','F','T'],[5,'F','T','T','T'],[6,'F','T','F','F'],[7,'F','F','T','T'],[8,'F','F','F','F']]
   .map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</table>'}]
 }};
