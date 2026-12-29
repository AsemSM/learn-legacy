/* Parts of Book exercise 8.3, question 2, one item each (generated; see booklet.js). */
QB.push(
{id:'B-ex-8-3-2-1',
 part:'CC',
 kind:'tp-steps',
 ansFrom:'ours',
 prompt:'<p>Find values that make each clause of lines 28 to 30 true and false. Group them into tests and give each test\'s expected result.</p>',
 a:'paper',
 steps:[
  '<p><b>1. The predicate and its clauses.</b> Lines 28 to 30, with one letter per clause:</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">a: curTemp &lt; dTemp − thresholdDiff\nb: override\nc: curTemp &lt; overTemp − thresholdDiff\nd: timeSinceLastRun &gt; minLag\np = (a ∨ (b ∧ c)) ∧ d</p>',
  '<p><b>2. Reachability and dTemp.</b> Lines 28 to 30 are reached by every run (condition True). dTemp is internal: the setup calls store 69 for weekday mornings, so line 26 sets dTemp = 69. Take thresholdDiff = 5 and minLag = 10 in every test.</p>',
  '<p><b>3. The requirements.</b> Clause coverage needs each clause true and each clause false: a, b, c, d each T and F, eight requirements. The true values come from the predicate coverage test (curTemp 63, override true, overTemp 70, timeSinceLastRun 12).</p>',
  '<p><b>4. Solve each false value.</b></p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">a false: curTemp ≥ 64            → 66\nb false: override = false\nd false: timeSinceLastRun ≤ 10   → 8</p>',
  '<p><b>5. Recheck the clause that shares variables.</b> c uses curTemp too. With curTemp 66:</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">c false: 66 ≥ overTemp − 5   → overTemp ≤ 71 → 67\nc true:  66 &lt; overTemp − 5   → overTemp &gt; 71 → 72</p>',
  '<p><b>6. Group into tests.</b> Two tests are enough: every clause true, and every clause false. Mind the drawbacks: these two also just satisfy predicate coverage, and by short circuit b and c are never evaluated in the first test, c and d never in the second.</p>',
  '<p><b>The answer.</b> Every test: setting 69, thresholdDiff 5, minLag 10.</p><table class="plain"><tr><th>Test</th><th>Row</th><th>curTemp</th><th>override</th><th>overTemp</th><th>timeSinceLastRun</th><th>Expected</th></tr><tr><td>1</td><td>T T T T</td><td>63</td><td>true</td><td>70</td><td>12</td><td>true</td></tr><tr><td>2</td><td>F F F F</td><td>66</td><td>false</td><td>67</td><td>8</td><td>false</td></tr></table><p>To evaluate every clause in both values, use one test per clause value instead (8 runs), for example a false with curTemp 66, override true, overTemp 72: then b, c and d are read.</p>'],
 why:'Test 1: curTemp 63, override true, overTemp 70, timeSinceLastRun 12, expected true. Test 2: curTemp 66, override false, overTemp 67, timeSinceLastRun 8, expected false (setting 69, thresholdDiff 5, minLag 10).'}
);
