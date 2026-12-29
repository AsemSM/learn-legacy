/* Parts of Book exercise 8.1, question 1, one item each (generated; see booklet.js). */
QB.push(
{id:'B-ex-8-1-1-1',
 part:'a',
 kind:'tp-steps',
 ansFrom:'sol',
 prompt:'<p>List all the clauses for the predicate.</p>',
 a:'paper',
 steps:[
  'A clause is a predicate with no logical operator (¬, ∧, ∨, →, ⊕, ↔) inside. Split the predicate at its operators: (f &lt;= g) ∧ (X &gt; 0) on the left of the ∨, M ∧ (e &lt; d + c) on the right.',
  'Each piece left is a clause. The + inside e &lt; d + c is arithmetic, so e &lt; d + c stays one relational clause.',
  'Four clauses: <b>f &lt;= g</b>, <b>X &gt; 0</b>, <b>M</b> and <b>e &lt; d + c</b>.'],
 why:'f <= g, X > 0, M, e < d + c.'}
);
