/* Parts of Book exercise 8.3, question 3, one item each (generated; see booklet.js). */
QB.push(
{id:'B-ex-8-3-3-1',
 part:'CACC',
 kind:'tp-steps',
 ansFrom:'ours',
 prompt:'<p>Derive the CACC rows for p = (a ∨ (b ∧ c)) ∧ d, remove duplicates, and give each test\'s input values and expected result.</p>',
 a:'paper',
 steps:[
  '<p><b>1. The predicate and its clauses.</b> Lines 28 to 30, with one letter per clause:</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">a: curTemp &lt; dTemp − thresholdDiff\nb: override\nc: curTemp &lt; overTemp − thresholdDiff\nd: timeSinceLastRun &gt; minLag\np = (a ∨ (b ∧ c)) ∧ d</p>',
  '<p><b>2. Reachability and dTemp.</b> Lines 28 to 30 are reached by every run (condition True). dTemp is internal: the setup calls store 69 for weekday mornings, so line 26 sets dTemp = 69. Take thresholdDiff = 5 and minLag = 10 in every test.</p>',
  '<p><b>3. Where each clause determines p</b> (by p<sub>c</sub> = p<sub>c=true</sub> ⊕ p<sub>c=false</sub>):</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">p<sub>a</sub> = (¬b ∨ ¬c) ∧ d\np<sub>b</sub> = ¬a ∧ c ∧ d\np<sub>c</sub> = ¬a ∧ b ∧ d\np<sub>d</sub> = a ∨ (b ∧ c)</p>',
  '<p><b>4. The rows.</b> Each clause true then false, minor clauses chosen from its p<sub>c</sub> (major in capitals); p differs inside each pair:</p><table class="plain"><tr><th>Major</th><th>a b c d</th><th>Truth-table row</th><th>p</th></tr><tr><td>a</td><td>T t f t / F t f t</td><td>3 / 11</td><td>T / F</td></tr><tr><td>b</td><td>f T t t / f F t t</td><td>9 / 13</td><td>T / F</td></tr><tr><td>c</td><td>f t T t / f t F t</td><td>9 / 11</td><td>T / F</td></tr><tr><td>d</td><td>t t t T / t t t F</td><td>1 / 2</td><td>T / F</td></tr></table>',
  '<p><b>5. Remove duplicates.</b> a\'s false row (11) is c\'s false row, and b\'s true row (9) is c\'s true row. Eight rows, six distinct tests: rows 3, 11, 9, 13, 1, 2.</p>',
  '<p><b>6. Solve each row for inputs</b>, reusing the values found for PC and CC. Watch clause c: once a is false (curTemp 66), overTemp 70 makes c false, so c true needs overTemp 72; c false with curTemp 63 needs overTemp ≤ 68, so 65.</p>',
  '<p><b>The answer.</b> Every test: setting 69, thresholdDiff 5, minLag 10.</p><table class="plain"><tr><th>Test</th><th>Row</th><th>curTemp</th><th>override</th><th>overTemp</th><th>timeSinceLastRun</th><th>Expected</th></tr><tr><td>1</td><td>T t f t</td><td>63</td><td>true</td><td>65</td><td>12</td><td>true</td></tr><tr><td>2</td><td>F t f t</td><td>66</td><td>true</td><td>65</td><td>12</td><td>false</td></tr><tr><td>3</td><td>f T t t</td><td>66</td><td>true</td><td>72</td><td>12</td><td>true</td></tr><tr><td>4</td><td>f F t t</td><td>66</td><td>false</td><td>72</td><td>12</td><td>false</td></tr><tr><td>5</td><td>t t t T</td><td>63</td><td>true</td><td>70</td><td>12</td><td>true</td></tr><tr><td>6</td><td>t t t F</td><td>63</td><td>true</td><td>70</td><td>8</td><td>false</td></tr></table><p>Pairs: a (1, 2), b (3, 4), c (3, 2), d (5, 6); each flips the result. Test 4 needs overTemp 72 (with 70, c is false and b no longer decides p).</p>'],
 why:'Six tests: T t f t (63, true, 65, 12; true), F t f t (66, true, 65, 12; false), f T t t (66, true, 72, 12; true), f F t t (66, false, 72, 12; false), t t t T (63, true, 70, 12; true), t t t F (63, true, 70, 8; false).'}
);
