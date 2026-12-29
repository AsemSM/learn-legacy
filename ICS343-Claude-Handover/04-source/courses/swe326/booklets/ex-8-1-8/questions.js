/* Parts of Book exercise 8.1, question 8, one item each (generated; see booklet.js). */
QB.push(
{id:'B-ex-8-1-8-1',
 part:'a',
 kind:'tp-steps',
 ansFrom:'ours',
 prompt:'<p>Find a predicate and a set of additional constraints so that CACC is infeasible with respect to some clause, but GACC is feasible.</p>',
 a:'paper',
 steps:[
  'CACC adds one demand to GACC: p must differ between the two tests. So look for a predicate where a clause determines p even when p cannot change. An equivalence does it: in p = a ↔ b, p<sub>a</sub> = true, so a determines p in every row.',
  'Add a constraint that ties the clauses: a and b always have the same value. For example, for an integer x, let a = (x &gt; 0) and b = (x &gt;= 1); they are equal for every integer. Rows 2 (T F) and 3 (F T) become infeasible.',
  'GACC for a: row 1 (a = T, b = T) and row 4 (a = F, b = F); a determines p in both. The pair (1, 4) is feasible, so <b>GACC is feasible</b>.',
  'CACC for a needs p to differ, but p = a ↔ b is true in both feasible rows 1 and 4. No pair is left, so <b>CACC is infeasible</b> for a (and for b, by symmetry). Predicate: (x &gt; 0) ↔ (x &gt;= 1) for an integer x; any predicate where the constraint fixes p while a clause still determines it works.'],
 why:'One answer: p = a ↔ b with the constraint a = b (a: x > 0, b: x >= 1 for integer x). GACC (1, 4) is feasible; p is always true, so no CACC pair exists.'}
);
