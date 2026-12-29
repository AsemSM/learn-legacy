/* Parts of Book exercise 8.3, question 11, one item each (generated; see booklet.js). */
QB.push(
{id:'B-ex-8-3-11-1',
 part:'a',
 kind:'tp-steps',
 ansFrom:'ours',
 prompt:'<p>Complete the test set for predicate coverage (PC): fill in the "don\'t care" values, ensure reachability, and derive the expected output.</p>',
 a:'paper',
 steps:[
  'List the requirements: each of the ten predicates true and false, each while reached.',
  'Start with tests that cover many lines at once. (3, 4, 5) makes lines 5, 12, 14, 16 and 20 false and line 18 true. (3, 3, 3) makes 12, 14, 16 and 28 true and 18 false.',
  'Add one test per requirement still open: a zero side for line 5; (1, 2, 3) for line 20 true; (3, 3, 4) for 28 false and 30 true; (2, 2, 5) for 30, 32 and 34 false; (3, 4, 3) for 32 true; (4, 3, 3) for 34 true.',
  'Every value is set, so no "don\'t care" values remain; each test meets the reachability of the lines it is used for. Expected outputs come from following the code.',
  'The full answer, eight tests (removing any one loses a requirement):<table class="plain"><tr><th>Test</th><th>S1</th><th>S2</th><th>S3</th><th>Expected</th><th>Rows it gives</th></tr><tr><td>t1</td><td>0</td><td>4</td><td>5</td><td>4 (not a triangle)</td><td>5: T F F</td></tr><tr><td>t2</td><td>3</td><td>4</td><td>5</td><td>1 (scalene)</td><td>5: F F F; 12: F; 14: F; 16: F; 18: T; 20: F F F</td></tr><tr><td>t3</td><td>1</td><td>2</td><td>3</td><td>4 (not a triangle)</td><td>5: F F F; 12: F; 14: F; 16: F; 18: T; 20: T F F</td></tr><tr><td>t4</td><td>3</td><td>3</td><td>3</td><td>3 (equilateral)</td><td>5: F F F; 12: T; 14: T; 16: T; 18: F; 28: T</td></tr><tr><td>t5</td><td>3</td><td>3</td><td>4</td><td>2 (isosceles)</td><td>5: F F F; 12: T; 14: F; 16: F; 18: F; 28: F; 30: T T</td></tr><tr><td>t6</td><td>2</td><td>2</td><td>5</td><td>4 (not a triangle)</td><td>5: F F F; 12: T; 14: F; 16: F; 18: F; 28: F; 30: T F; 32: F T; 34: F T</td></tr><tr><td>t7</td><td>3</td><td>4</td><td>3</td><td>2 (isosceles)</td><td>5: F F F; 12: F; 14: T; 16: F; 18: F; 28: F; 30: F T; 32: T T</td></tr><tr><td>t8</td><td>4</td><td>3</td><td>3</td><td>2 (isosceles)</td><td>5: F F F; 12: F; 14: F; 16: T; 18: F; 28: F; 30: F T; 32: F T; 34: T T</td></tr></table>'],
 why:'(0, 4, 5) 4, (3, 4, 5) 1, (1, 2, 3) 4, (3, 3, 3) 3, (3, 3, 4) 2, (2, 2, 5) 4, (3, 4, 3) 2, (4, 3, 3) 2.'},

{id:'B-ex-8-3-11-2',
 part:'b',
 kind:'tp-steps',
 ansFrom:'ours',
 prompt:'<p>Complete the test set for clause coverage (CC): fill in the "don\'t care" values, ensure reachability, and derive the expected output.</p>',
 a:'paper',
 steps:[
  'Start from the PC set: it already gives every one-clause predicate both values.',
  'Line 5 needs S2 ≤ 0 and S3 ≤ 0 true: add (3, 0, 5) and (3, 4, 0).',
  'Line 20 needs S2 + S3 ≤ S1 and S1 + S3 ≤ S2 true, with all sides different: add (3, 1, 2) and (1, 3, 2).',
  'Lines 32 and 34 need their sum clause false while reached: add (2, 5, 2) and (5, 2, 2). Line 30 already has T T, T F and F T.',
  'The full answer, fourteen tests:<table class="plain"><tr><th>Test</th><th>S1</th><th>S2</th><th>S3</th><th>Expected</th><th>Rows it gives</th></tr><tr><td>t1</td><td>0</td><td>4</td><td>5</td><td>4 (not a triangle)</td><td>5: T F F</td></tr><tr><td>t2</td><td>3</td><td>0</td><td>5</td><td>4 (not a triangle)</td><td>5: F T F</td></tr><tr><td>t3</td><td>3</td><td>4</td><td>0</td><td>4 (not a triangle)</td><td>5: F F T</td></tr><tr><td>t4</td><td>3</td><td>4</td><td>5</td><td>1 (scalene)</td><td>5: F F F; 12: F; 14: F; 16: F; 18: T; 20: F F F</td></tr><tr><td>t5</td><td>1</td><td>2</td><td>3</td><td>4 (not a triangle)</td><td>5: F F F; 12: F; 14: F; 16: F; 18: T; 20: T F F</td></tr><tr><td>t6</td><td>3</td><td>1</td><td>2</td><td>4 (not a triangle)</td><td>5: F F F; 12: F; 14: F; 16: F; 18: T; 20: F T F</td></tr><tr><td>t7</td><td>1</td><td>3</td><td>2</td><td>4 (not a triangle)</td><td>5: F F F; 12: F; 14: F; 16: F; 18: T; 20: F F T</td></tr><tr><td>t8</td><td>3</td><td>3</td><td>3</td><td>3 (equilateral)</td><td>5: F F F; 12: T; 14: T; 16: T; 18: F; 28: T</td></tr><tr><td>t9</td><td>3</td><td>3</td><td>4</td><td>2 (isosceles)</td><td>5: F F F; 12: T; 14: F; 16: F; 18: F; 28: F; 30: T T</td></tr><tr><td>t10</td><td>2</td><td>2</td><td>5</td><td>4 (not a triangle)</td><td>5: F F F; 12: T; 14: F; 16: F; 18: F; 28: F; 30: T F; 32: F T; 34: F T</td></tr><tr><td>t11</td><td>3</td><td>4</td><td>3</td><td>2 (isosceles)</td><td>5: F F F; 12: F; 14: T; 16: F; 18: F; 28: F; 30: F T; 32: T T</td></tr><tr><td>t12</td><td>2</td><td>5</td><td>2</td><td>4 (not a triangle)</td><td>5: F F F; 12: F; 14: T; 16: F; 18: F; 28: F; 30: F T; 32: T F; 34: F T</td></tr><tr><td>t13</td><td>4</td><td>3</td><td>3</td><td>2 (isosceles)</td><td>5: F F F; 12: F; 14: F; 16: T; 18: F; 28: F; 30: F T; 32: F T; 34: T T</td></tr><tr><td>t14</td><td>5</td><td>2</td><td>2</td><td>4 (not a triangle)</td><td>5: F F F; 12: F; 14: F; 16: T; 18: F; 28: F; 30: F T; 32: F T; 34: T F</td></tr></table>'],
 why:'The PC set plus (3, 0, 5), (3, 4, 0), (3, 1, 2), (1, 3, 2), (2, 5, 2), (5, 2, 2).'},

{id:'B-ex-8-3-11-3',
 part:'c',
 kind:'tp-steps',
 ansFrom:'ours',
 prompt:'<p>Complete the test set for combinatorial coverage (CoC): fill in the "don\'t care" values, ensure reachability, and derive the expected output.</p>',
 a:'paper',
 steps:[
  'CoC needs every feasible row of every predicate. One-clause lines need T and F; lines 30, 32, 34 need T T, T F, F T (F F is infeasible, part (f) of question 10).',
  'Line 20 needs T F F, F T F, F F T and F F F; the rows with two or three true sums are infeasible, since two of them together force a side ≤ 0.',
  'Line 5 needs all eight rows, and all are feasible: each side can be 0 or positive on its own. Add (0, 0, 0), (0, 0, 5), (0, 4, 0) and (3, 0, 0) to the CC set.',
  'The full answer, eighteen tests:<table class="plain"><tr><th>Test</th><th>S1</th><th>S2</th><th>S3</th><th>Expected</th><th>Rows it gives</th></tr><tr><td>t1</td><td>0</td><td>0</td><td>0</td><td>4 (not a triangle)</td><td>5: T T T</td></tr><tr><td>t2</td><td>0</td><td>0</td><td>5</td><td>4 (not a triangle)</td><td>5: T T F</td></tr><tr><td>t3</td><td>0</td><td>4</td><td>0</td><td>4 (not a triangle)</td><td>5: T F T</td></tr><tr><td>t4</td><td>0</td><td>4</td><td>5</td><td>4 (not a triangle)</td><td>5: T F F</td></tr><tr><td>t5</td><td>3</td><td>0</td><td>0</td><td>4 (not a triangle)</td><td>5: F T T</td></tr><tr><td>t6</td><td>3</td><td>0</td><td>5</td><td>4 (not a triangle)</td><td>5: F T F</td></tr><tr><td>t7</td><td>3</td><td>4</td><td>0</td><td>4 (not a triangle)</td><td>5: F F T</td></tr><tr><td>t8</td><td>3</td><td>4</td><td>5</td><td>1 (scalene)</td><td>5: F F F; 12: F; 14: F; 16: F; 18: T; 20: F F F</td></tr><tr><td>t9</td><td>1</td><td>2</td><td>3</td><td>4 (not a triangle)</td><td>5: F F F; 12: F; 14: F; 16: F; 18: T; 20: T F F</td></tr><tr><td>t10</td><td>3</td><td>1</td><td>2</td><td>4 (not a triangle)</td><td>5: F F F; 12: F; 14: F; 16: F; 18: T; 20: F T F</td></tr><tr><td>t11</td><td>1</td><td>3</td><td>2</td><td>4 (not a triangle)</td><td>5: F F F; 12: F; 14: F; 16: F; 18: T; 20: F F T</td></tr><tr><td>t12</td><td>3</td><td>3</td><td>3</td><td>3 (equilateral)</td><td>5: F F F; 12: T; 14: T; 16: T; 18: F; 28: T</td></tr><tr><td>t13</td><td>3</td><td>3</td><td>4</td><td>2 (isosceles)</td><td>5: F F F; 12: T; 14: F; 16: F; 18: F; 28: F; 30: T T</td></tr><tr><td>t14</td><td>2</td><td>2</td><td>5</td><td>4 (not a triangle)</td><td>5: F F F; 12: T; 14: F; 16: F; 18: F; 28: F; 30: T F; 32: F T; 34: F T</td></tr><tr><td>t15</td><td>3</td><td>4</td><td>3</td><td>2 (isosceles)</td><td>5: F F F; 12: F; 14: T; 16: F; 18: F; 28: F; 30: F T; 32: T T</td></tr><tr><td>t16</td><td>2</td><td>5</td><td>2</td><td>4 (not a triangle)</td><td>5: F F F; 12: F; 14: T; 16: F; 18: F; 28: F; 30: F T; 32: T F; 34: F T</td></tr><tr><td>t17</td><td>4</td><td>3</td><td>3</td><td>2 (isosceles)</td><td>5: F F F; 12: F; 14: F; 16: T; 18: F; 28: F; 30: F T; 32: F T; 34: T T</td></tr><tr><td>t18</td><td>5</td><td>2</td><td>2</td><td>4 (not a triangle)</td><td>5: F F F; 12: F; 14: F; 16: T; 18: F; 28: F; 30: F T; 32: F T; 34: T F</td></tr></table>'],
 why:'The CC set plus (0, 0, 0), (0, 0, 5), (0, 4, 0), (3, 0, 0); infeasible: line 20 with two or more true sums, and F F on lines 30, 32, 34.'},

{id:'B-ex-8-3-11-4',
 part:'d',
 kind:'tp-steps',
 ansFrom:'ours',
 prompt:'<p>Complete the test set for correlated active clause coverage (CACC): fill in the "don\'t care" values, ensure reachability, and derive the expected output.</p>',
 a:'paper',
 steps:[
  'Take the rows from question 10 (g): one-clause lines T and F; lines 5 and 20 the three single-true rows and F F F; lines 30, 32, 34 the rows T T, T F and F T.',
  'Check which tests already give them: the CC set has every one of these rows, so no test is added.',
  'Check the pairs flip each predicate: on line 32, (3, 4, 3) gives T T and p true, (4, 3, 3) gives F T and (2, 5, 2) gives T F, both p false.',
  'The full answer, the same fourteen tests as CC:<table class="plain"><tr><th>Test</th><th>S1</th><th>S2</th><th>S3</th><th>Expected</th><th>Rows it gives</th></tr><tr><td>t1</td><td>0</td><td>4</td><td>5</td><td>4 (not a triangle)</td><td>5: T F F</td></tr><tr><td>t2</td><td>3</td><td>0</td><td>5</td><td>4 (not a triangle)</td><td>5: F T F</td></tr><tr><td>t3</td><td>3</td><td>4</td><td>0</td><td>4 (not a triangle)</td><td>5: F F T</td></tr><tr><td>t4</td><td>3</td><td>4</td><td>5</td><td>1 (scalene)</td><td>5: F F F; 12: F; 14: F; 16: F; 18: T; 20: F F F</td></tr><tr><td>t5</td><td>1</td><td>2</td><td>3</td><td>4 (not a triangle)</td><td>5: F F F; 12: F; 14: F; 16: F; 18: T; 20: T F F</td></tr><tr><td>t6</td><td>3</td><td>1</td><td>2</td><td>4 (not a triangle)</td><td>5: F F F; 12: F; 14: F; 16: F; 18: T; 20: F T F</td></tr><tr><td>t7</td><td>1</td><td>3</td><td>2</td><td>4 (not a triangle)</td><td>5: F F F; 12: F; 14: F; 16: F; 18: T; 20: F F T</td></tr><tr><td>t8</td><td>3</td><td>3</td><td>3</td><td>3 (equilateral)</td><td>5: F F F; 12: T; 14: T; 16: T; 18: F; 28: T</td></tr><tr><td>t9</td><td>3</td><td>3</td><td>4</td><td>2 (isosceles)</td><td>5: F F F; 12: T; 14: F; 16: F; 18: F; 28: F; 30: T T</td></tr><tr><td>t10</td><td>2</td><td>2</td><td>5</td><td>4 (not a triangle)</td><td>5: F F F; 12: T; 14: F; 16: F; 18: F; 28: F; 30: T F; 32: F T; 34: F T</td></tr><tr><td>t11</td><td>3</td><td>4</td><td>3</td><td>2 (isosceles)</td><td>5: F F F; 12: F; 14: T; 16: F; 18: F; 28: F; 30: F T; 32: T T</td></tr><tr><td>t12</td><td>2</td><td>5</td><td>2</td><td>4 (not a triangle)</td><td>5: F F F; 12: F; 14: T; 16: F; 18: F; 28: F; 30: F T; 32: T F; 34: F T</td></tr><tr><td>t13</td><td>4</td><td>3</td><td>3</td><td>2 (isosceles)</td><td>5: F F F; 12: F; 14: F; 16: T; 18: F; 28: F; 30: F T; 32: F T; 34: T T</td></tr><tr><td>t14</td><td>5</td><td>2</td><td>2</td><td>4 (not a triangle)</td><td>5: F F F; 12: F; 14: F; 16: T; 18: F; 28: F; 30: F T; 32: F T; 34: T F</td></tr></table>'],
 why:'The fourteen CC tests also satisfy CACC here.'}
);
