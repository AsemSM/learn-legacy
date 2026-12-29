/* Parts of Book exercise 8.1, question 5, one item each (generated; see booklet.js). */
QB.push(
{id:'B-ex-8-1-5-1',
 part:'a',
 kind:'tp-steps',
 ansFrom:'ours',
 prompt:'<p>Show that GACC does not subsume PC when the exclusive or operator is used. Assume p = a ⊕ b.</p>',
 a:'paper',
 steps:[
  'Truth table: row 1 (T T) p = F, row 2 (T F) p = T, row 3 (F T) p = T, row 4 (F F) p = F.',
  'p<sub>a</sub> = (true ⊕ b) ⊕ (false ⊕ b) = ¬b ⊕ b = true, and likewise p<sub>b</sub> = true: each clause determines p in every row.',
  'So any row with a true and any row with a false form a GACC pair for a: (1, 3), (1, 4), (2, 3), (2, 4). For b: (1, 2), (1, 4), (3, 2), (3, 4).',
  'Pick (1, 4) for both clauses. The test set {1, 4} = {TT, FF} satisfies every GACC requirement: a is true then false, b is true then false, each while it determines p.',
  'But p is false in both rows 1 and 4, so p is never true: predicate coverage is not met. One test set that satisfies GACC but not PC shows that <b>GACC does not subsume PC</b>. (CACC would forbid (1, 4), since p must differ.)'],
 why:'{TT, FF} meets GACC for a and b, yet p = a ⊕ b is false in both tests.'}
);
