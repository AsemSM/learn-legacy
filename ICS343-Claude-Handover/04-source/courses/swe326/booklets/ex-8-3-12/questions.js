/* Parts of Book exercise 8.3, question 12, one item each (generated; see booklet.js). */
QB.push(
{id:'B-ex-8-3-12-1',
 part:'a',
 kind:'tp-steps',
 ansFrom:'ours',
 prompt:'<p>Develop tests that achieve RACC for the predicate in the original isSatisfactory() method, with expected results.</p>',
 a:'paper',
 steps:[
  '<p><b>1. Letters.</b> g = good, f = fast, c = cheap:</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">p = (g ∧ f) ∨ (g ∧ c) ∨ (f ∧ c)</p>',
  '<p><b>2. Determination.</b> p is "at least two of three", so a clause decides p exactly when the other two disagree:</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">p<sub>g</sub> = f ⊕ c   p<sub>f</sub> = g ⊕ c   p<sub>c</sub> = g ⊕ f</p>',
  '<p><b>3. RACC pairs</b> (minor clauses fixed; rows from TTT = 1):</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">g: (2, 6) or (3, 7)\nf: (2, 4) or (5, 7)\nc: (3, 4) or (5, 6)</p>',
  '<p><b>4. Share rows.</b> Choose g (2, 6), f (2, 4), c (3, 4): four rows, 2, 3, 4, 6.</p>',
  '<p><b>The answer.</b></p><table class="plain"><tr><th>Row</th><th>good</th><th>fast</th><th>cheap</th><th>Expected</th></tr><tr><td>2</td><td>true</td><td>true</td><td>false</td><td>true</td></tr><tr><td>3</td><td>true</td><td>false</td><td>true</td><td>true</td></tr><tr><td>4</td><td>true</td><td>false</td><td>false</td><td>false</td></tr><tr><td>6</td><td>false</td><td>true</td><td>false</td><td>false</td></tr></table>'],
 why:'Rows 2, 3, 4, 6: (T, T, F) true, (T, F, T) true, (T, F, F) false, (F, T, F) false.'},

{id:'B-ex-8-3-12-2',
 part:'b',
 kind:'tp-steps',
 ansFrom:'ours',
 prompt:'<p>The method is refactored into three ifs (the Refactored tab). The RACC tests from part (a) do not satisfy RACC on the refactored method. List what is missing, and add the missing tests.</p>',
 a:'paper',
 steps:[
  '<p><b>1. Predicates and reachability.</b> Each if is reached only when the ones before it were false:</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">line 3: g ∧ f   reached always\nline 4: g ∧ c   reached when ¬(g ∧ f)\nline 5: f ∧ c   reached when ¬(g ∧ f) ∧ ¬(g ∧ c)</p>',
  '<p><b>2. RACC per predicate.</b> In x ∧ y, x decides when y is true: x needs (T, T) and (F, T), and y needs (T, T) and (T, F). Add the reachability condition to each row:</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">line 4, g: (T, T) → T F T   (F, T) → F ? T\nline 4, c: (T, T) → T F T   (T, F) → T F F\nline 5, f: (T, T) → F T T   (F, T) → F F T\nline 5, c: (T, T) → F T T   (T, F) → F T F</p>',
  '<p><b>3. Run the old tests.</b> T T F stops at line 3 (true). T F T reaches line 4 (true). T F F and F T F reach line 5 (both false). So line 3 is covered, but line 4 never sees g false with c true, and line 5 never sees f ∧ c true or f false with c true.</p>',
  '<p><b>The answer.</b> Missing: line 4 with g false and c true; line 5 with f and c both true, and with f false and c true. Two tests add them:</p><table class="plain"><tr><th>good</th><th>fast</th><th>cheap</th><th>Reaches</th><th>Expected</th></tr><tr><td>false</td><td>true</td><td>true</td><td>line 5 true</td><td>true</td></tr><tr><td>false</td><td>false</td><td>true</td><td>line 5 false</td><td>false</td></tr></table><p>(F, T, T) gives line 4 (F, T) and line 5 (T, T); (F, F, T) gives line 5 (F, T).</p>'],
 why:'Add (good, fast, cheap) = (F, T, T), expected true, and (F, F, T), expected false.'}
);
