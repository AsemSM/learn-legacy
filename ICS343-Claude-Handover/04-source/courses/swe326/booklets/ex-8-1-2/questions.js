/* Parts of Book exercise 8.1, question 2, one item each (generated; see booklet.js). */
QB.push(
{id:'B-ex-8-1-2-1',
 part:'a',
 kind:'tp-steps',
 ansFrom:'ours',
 prompt:'<p>List all the clauses for the predicate.</p>',
 a:'paper',
 steps:[
  'Split at the logical operators ∨ and ∧. The pieces are G, m &gt; a, s &lt;= o + n and U.',
  'm &gt; a and s &lt;= o + n are relational expressions (the + is arithmetic); G and U are boolean variables.',
  'Four clauses: <b>G</b>, <b>m &gt; a</b>, <b>s &lt;= o + n</b> and <b>U</b>. (Since ∧ binds tighter than ∨, p reads G ∨ (((m &gt; a) ∨ (s &lt;= o + n)) ∧ U), but the clauses are the same either way.)'],
 why:'G, m > a, s <= o + n, U.'}
);
