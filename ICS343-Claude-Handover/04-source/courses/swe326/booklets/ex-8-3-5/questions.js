/* Parts of Book exercise 8.3, question 5, one item each (generated; see booklet.js). */
QB.push(
{id:'B-ex-8-3-5-1',
 part:'a',
 kind:'tp-steps',
 ansFrom:'ours',
 prompt:'<p>Transform checkIt() to checkItExpand(), a method where each if statement tests exactly one boolean variable. Instrument checkItExpand() to record which edges are traversed ("print" statements are fine for this).</p>',
 a:'paper',
 steps:[
  '<p><b>1. Split the and.</b> a &amp;&amp; (b || c) is true only when a is true, so the outer if tests a alone; its else is the first "isn\'t true" exit.</p>',
  '<p><b>2. Split the or.</b> Inside, (b || c) is true when b is true, or when b is false and c is true: test b, and in its else test c.</p>',
  '<p><b>3. Number the exits.</b> Each print gets a number, so the output records the edge taken: 1 (a, b), 2 (a, not b, c), 3 (a, not b, not c), 4 (not a).</p>',
  '<p><b>The answer.</b></p><pre class="code">public static void checkItExpand (boolean a, boolean b, boolean c)\n{\n  if (a)\n  {\n     if (b)\n        System.out.println ("1: P is true");\n     else if (c)\n        System.out.println ("2: P is true");\n     else\n        System.out.println ("3: P isn’t true");\n  }\n  else\n     System.out.println ("4: P isn’t true");\n}</pre>'],
 why:'if (a) { if (b) print 1; else if (c) print 2; else print 3; } else print 4.'},

{id:'B-ex-8-3-5-2',
 part:'b',
 kind:'tp-steps',
 ansFrom:'ours',
 prompt:'<p>Derive a GACC test set T1 for checkIt(). Derive an Edge Coverage test set T2 for checkItExpand(). Build T2 so that it does not satisfy GACC on the predicate in checkIt().</p>',
 a:'paper',
 steps:[
  '<p><b>1. Determination</b> for p = a ∧ (b ∨ c):</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">p<sub>a</sub> = b ∨ c\np<sub>b</sub> = a ∧ ¬c\np<sub>c</sub> = a ∧ ¬b</p>',
  '<p><b>2. GACC rows</b> (rows numbered from TTT = 1). a: a true and false with b ∨ c true, e.g. (2, 6). b: a true, c false, e.g. (2, 4). c: a true, b false, e.g. (3, 4).</p>',
  '<p><b>3. T1</b> = rows 2, 3, 4, 6:</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">T1 = {(T, T, F), (T, F, T), (T, F, F), (F, T, F)}</p>',
  '<p><b>4. Edges of checkItExpand.</b> Four exits, 1 to 4, plus both sides of each if. One test per exit covers every edge: (T, T, ?), (T, F, T), (T, F, F), (F, ?, ?).</p>',
  '<p><b>5. Break GACC on purpose.</b> For the a = false test, make b ∨ c false: then a does not determine p in that test, and no pair for a exists. Take (F, F, F), and (T, T, T) for exit 1.</p>',
  '<p><b>The answer.</b></p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">T2 = {(T, T, T), (T, F, T), (T, F, F), (F, F, F)}</p><p>T2 covers every edge of checkItExpand, but its only a-false test has b ∨ c false, so GACC for a fails.</p>'],
 why:'T1 = {TTF, TFT, TFF, FTF}; T2 = {TTT, TFT, TFF, FFF} covers every edge of checkItExpand but has no GACC pair for a.'},

{id:'B-ex-8-3-5-3',
 part:'c',
 kind:'tp-steps',
 ansFrom:'sol',
 prompt:'<p>Run both T1 and T2 on both checkIt() and checkItExpand(). What does each print?</p>',
 a:'paper',
 steps:[
  '<p><b>1. checkIt</b> prints "P is true" exactly when a ∧ (b ∨ c): rows TTT, TTF, TFT. Numbered by its branch, the output is 1 (true) or 3 (false).</p>',
  '<p><b>2. checkItExpand</b> prints the exit it reached: 1 for (T, T, ?), 2 for (T, F, T), 3 for (T, F, F), 4 for (F, ?, ?).</p>',
  '<p><b>The answer.</b></p><table class="plain"><tr><th>Test</th><th>a b c</th><th>checkIt()</th><th>checkItExpand()</th></tr><tr><td>T1</td><td>T T F</td><td>1: P is true</td><td>1: P is true</td></tr><tr><td>T1</td><td>T F T</td><td>1: P is true</td><td>2: P is true</td></tr><tr><td>T1</td><td>T F F</td><td>3: P isn’t true</td><td>3: P isn’t true</td></tr><tr><td>T1</td><td>F T F</td><td>3: P isn’t true</td><td>4: P isn’t true</td></tr><tr><td>T2</td><td>T T T</td><td>1: P is true</td><td>1: P is true</td></tr><tr><td>T2</td><td>T F T</td><td>1: P is true</td><td>2: P is true</td></tr><tr><td>T2</td><td>T F F</td><td>3: P isn’t true</td><td>3: P isn’t true</td></tr><tr><td>T2</td><td>F F F</td><td>3: P isn’t true</td><td>4: P isn’t true</td></tr></table><p>Both methods agree on every input; only the edges differ. T2 reaches every edge of the expanded code, yet never shows a deciding the outcome.</p>'],
 why:'Same verdict from both methods on every test; checkItExpand reports exits 1, 2, 3, 4.'}
);
