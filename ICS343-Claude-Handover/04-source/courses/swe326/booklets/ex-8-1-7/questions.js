/* Parts of Book exercise 8.1, question 7, one item each (generated; see booklet.js). */
QB.push(
{id:'B-ex-8-1-7-1',
 part:'a',
 kind:'tp-steps',
 ansFrom:'sol',
 prompt:'<p>Refine GACC, CACC and RACC so that the constraints on the minor clauses are made more formal.</p>',
 a:'paper',
 steps:[
  'For each i, <b>GACC</b> has two test requirements: c<sub>i</sub> = T ∧ p<sub>c<sub>i</sub></sub> = T, and c<sub>i</sub> = F ∧ p<sub>c<sub>i</sub></sub> = T. The values of the minor clauses c<sub>j</sub> may differ between the two tests.',
  'For each i, <b>CACC</b> has the same two requirements, c<sub>i</sub> = T ∧ p<sub>c<sub>i</sub></sub> = T and c<sub>i</sub> = F ∧ p<sub>c<sub>i</sub></sub> = T. Additionally, the value of p in the first test must differ from the value of p in the second. The minor clauses may differ.',
  'For each i, <b>RACC</b> has the same two requirements. Additionally, c<sub>i</sub> is the only difference between the two tests: every minor clause c<sub>j</sub> has the same value in both.'],
 why:'GACC: c_i = T ∧ p_ci and c_i = F ∧ p_ci. CACC: also p differs. RACC: also every c_j equal.'}
);
