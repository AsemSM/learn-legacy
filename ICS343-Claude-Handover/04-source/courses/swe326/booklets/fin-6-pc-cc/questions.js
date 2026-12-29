/* Timed problem 6, one item per part. Every item from:'new'; keys in courses/swe326/final/_verify/keys.js. */
var finq6_T='<table class="plain"><tr><th>row</th><th>a</th><th>b</th><th>c</th><th>p</th></tr>'+
 [[1,'T','T','T','T'],[2,'T','T','F','F'],[3,'T','F','T','T'],[4,'T','F','F','T'],[5,'F','T','T','F'],[6,'F','T','F','F'],[7,'F','F','T','F'],[8,'F','F','F','F']]
 .map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</table>';
QB.push(
{id:'B-fin-6-pc-cc-1', part:'a', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>List the clauses of the predicate in the if statement.</p>',
 steps:[
  'A clause is a piece with no logical operator inside. The operators are <code>&amp;&amp;</code>, <code>||</code> and <code>!</code>.',
  '<code>x &gt; 0</code> is one clause, though it has a comparison. <code>!done</code> is the clause <code>done</code> with a not in front: not a new clause. <code>y == 1</code> is one clause.',
  '3 clauses: <code>x &gt; 0</code>, <code>done</code>, <code>y == 1</code>.'
 ],
 why:'x > 0, done, y == 1.'},

{id:'B-fin-6-pc-cc-2', part:'b', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Build the truth table of p = a ∧ (¬b ∨ c). In which rows is p true?</p>',
 steps:[
  '3 clauses give 2 × 2 × 2 = 8 rows. Row 1 is all true; count down in binary.',
  'p needs a, so rows 5 to 8 are false. With a true, ¬b ∨ c is false only when b is true and c false: row 2.',
  {html:'p is true in rows <b>1, 3 and 4</b>.'+finq6_T}
 ],
 why:'p true in rows 1, 3, 4; false in rows 2, 5, 6, 7, 8.'},

{id:'B-fin-6-pc-cc-3', part:'c', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Give two tests, with values for x, done and y, that satisfy Predicate Coverage.</p>',
 steps:[
  'PC needs one row with p true and one with p false. Take row 1 (TTT, p true) and row 5 (FTT, p false): they differ only in a.',
  'Row 1: x &gt; 0, done true, y == 1. For example <code>x = 1, done = true, y = 1</code>; the if is taken.',
  'Row 5: <code>x = 0, done = true, y = 1</code>; the if is not taken.',
  'Any row from {1, 3, 4} with any row from {2, 5, 6, 7, 8} works.'
 ],
 why:'One row with p true (1, 3 or 4) and one with p false; e.g. (x 1, done true, y 1) and (x 0, done true, y 1).'},

{id:'B-fin-6-pc-cc-4', part:'d', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Give two tests that satisfy Clause Coverage but not Predicate Coverage.</p>',
 steps:[
  'Two rows meet CC when every clause is true in one and false in the other: complementary rows, 1 and 8, 2 and 7, 3 and 6, 4 and 5.',
  'Now look at p in each pair: (1, 8) is T, F; (3, 6) is T, F; (4, 5) is T, F. Each of these meets PC too.',
  '(2, 7) is F, F: every clause flips, yet p stays false.',
  '<b>Rows 2 and 7</b>: <code>x = 1, done = true, y = 0</code> and <code>x = 0, done = false, y = 1</code>. Clause coverage does not give predicate coverage.'
 ],
 why:'Rows 2 and 7, e.g. (x 1, done true, y 0) and (x 0, done false, y 1): p is false in both.'},

{id:'B-fin-6-pc-cc-5', part:'e', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>How many tests does Combinatorial Coverage need here?</p>',
 steps:[
  'CoC asks for every combination of clause values: every row of the table.',
  '2 to the power 3 = <b>8 tests</b>, one per row. (Not 2 × 3 = 6.)'
 ],
 why:'8 tests, one per row.'}
);
