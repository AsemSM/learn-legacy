/* Parts of Book exercise 8.3, question 7, one item each (generated; see booklet.js). */
QB.push(
{id:'B-ex-8-3-7-1',
 part:'a',
 kind:'tp-steps',
 ansFrom:'sol',
 prompt:'<p>Give a GACC test set for fragment P. (GACC, CACC and RACC yield identical test sets here.)</p>',
 a:'paper',
 steps:[
  '<p><b>1. Determination.</b> In A ∨ B ∨ C, a clause decides p only when the other two are false:</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">p<sub>A</sub> = ¬B ∧ ¬C   p<sub>B</sub> = ¬A ∧ ¬C   p<sub>C</sub> = ¬A ∧ ¬B</p>',
  '<p><b>2. Pairs.</b> Each clause true with the others false, against all three false (rows from TTT = 1): A (4, 8), B (6, 8), C (7, 8).</p>',
  '<p><b>The answer.</b> Four tests, rows 4, 6, 7, 8:</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">T_GACC = {(T, F, F), (F, T, F), (F, F, T), (F, F, F)}</p>'],
 why:'{(T, F, F), (F, T, F), (F, F, T), (F, F, F)}'},

{id:'B-ex-8-3-7-2',
 part:'b',
 kind:'tp-steps',
 ansFrom:'sol',
 prompt:'<p>Does the GACC test set for fragment P satisfy Edge Coverage on fragment Q?</p>',
 a:'paper',
 steps:[
  '<p><b>1. Trace each test through Q.</b> (T, F, F): A true, first m() and return. (F, T, F): A false, B true, second m(). (F, F, T): A, B false, C true, third m(). (F, F, F): every if false, no m().</p>',
  '<p><b>2. Edges.</b> A is taken true and false, B true and false, C true and false: every edge of Q.</p>',
  '<p><b>The answer.</b> Yes.</p>'],
 why:'Yes: the four tests take every if of Q both ways.'},

{id:'B-ex-8-3-7-3',
 part:'c',
 kind:'tp-steps',
 ansFrom:'sol',
 prompt:'<p>Write down an Edge Coverage test set for fragment Q. Make your test set include as few tests from the GACC test set as possible.</p>',
 a:'paper',
 steps:[
  '<p><b>1. What every answer needs.</b> C false is only seen when A, B, C are all false: (F, F, F). C true is only reached with A and B false: (F, F, T). Both are GACC tests, so they cannot be avoided.</p>',
  '<p><b>2. The other two edges.</b> To take A true, any (T, ?, ?) will do. To take B true, A must be false: (F, T, ?). Choose values that are not GACC tests: (T, T, T) and (F, T, T).</p>',
  '<p><b>The answer.</b></p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">T_EDGE = {(T, T, T), (F, T, T), (F, F, T), (F, F, F)}</p><p>Only two of these are GACC tests, the fewest possible. With don\'t-care values: {(T, −, −), (F, T, −), (F, F, T), (F, F, F)}.</p>'],
 why:'For example {(T, T, T), (F, T, T), (F, F, T), (F, F, F)}; (F, F, T) and (F, F, F) are in every answer.'}
);
