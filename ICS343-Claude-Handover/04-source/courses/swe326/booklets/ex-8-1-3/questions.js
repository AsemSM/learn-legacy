/* Parts of Book exercise 8.1, question 3, one item each (generated; see booklet.js). */
QB.push(
{id:'B-ex-8-1-3-1',
 part:'a',
 kind:'tp-steps',
 ansFrom:'sol',
 prompt:'<p>Write the predicate (only the predicate) that represents the requirement.</p>',
 a:'paper',
 steps:[
  'Find the clauses: the mouse is wireless (mouseType = wireless), it retails for more than $100 (retail &gt; 100), the store has more than 20 (stock &gt; 20), it retails for more than $50 (retail &gt; 50).',
  'The first sentence: wireless AND (more than $100 OR more than 20 in stock): (mouseType = wireless) ∧ ((retail &gt; 100) ∨ (stock &gt; 20)).',
  'The second sentence: NOT wireless AND more than $50: ¬(mouseType = wireless) ∧ (retail &gt; 50).',
  '"Also list" joins the two groups with or: <b>((mouseType = wireless) ∧ ((retail &gt; 100) ∨ (stock &gt; 20))) ∨ (¬(mouseType = wireless) ∧ (retail &gt; 50))</b>. Any logically equivalent form is right.'],
 why:'((mouseType = wireless) ∧ ((retail > 100) ∨ (stock > 20))) ∨ (¬(mouseType = wireless) ∧ (retail > 50)).'}
);
