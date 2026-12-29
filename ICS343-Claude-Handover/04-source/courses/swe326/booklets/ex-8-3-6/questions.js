/* Parts of Book exercise 8.3, question 6, one item each (generated; see booklet.js). */
QB.push(
{id:'B-ex-8-3-6-1',
 part:'a',
 kind:'tp-steps',
 ansFrom:'ours',
 prompt:'<p>List test inputs for twoPred() that achieve Restricted Active Clause Coverage (RACC).</p>',
 a:'paper',
 steps:[
  '<p><b>1. Predicates.</b> Two decisions:</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">first if:   x &lt; y\nsecond if:  z &amp;&amp; x+y == 10</p>',
  '<p><b>2. The first if</b> has one clause, so RACC is just x &lt; y true and false; the tests below cover it.</p>',
  '<p><b>3. The second if.</b> Letters: z, and e for x+y == 10. p = z ∧ e, so p<sub>z</sub> = e and p<sub>e</sub> = z. RACC rows (TT = 1):</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">z: (1, 3)  TT and FT\ne: (1, 2)  TT and TF</p>',
  '<p><b>4. Resolve the internal variable.</b> z is not an input: z is true exactly when x &lt; y. So each row becomes a condition on x and y:</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">TT: x &lt; y and x + y = 10\nFT: x ≥ y and x + y = 10\nTF: x &lt; y and x + y ≠ 10</p>',
  '<p><b>The answer.</b></p><table class="plain"><tr><th>Row</th><th>x</th><th>y</th><th>z</th><th>x+y == 10</th><th>Returns</th></tr><tr><td>T T</td><td>4</td><td>6</td><td>true</td><td>true</td><td>"A"</td></tr><tr><td>F T</td><td>6</td><td>4</td><td>false</td><td>true</td><td>"B"</td></tr><tr><td>T F</td><td>1</td><td>2</td><td>true</td><td>false</td><td>"B"</td></tr></table><p>(4, 6) with (6, 4) is the pair for z; (4, 6) with (1, 2) is the pair for e. The first if is true in (4, 6) and false in (6, 4).</p>'],
 why:'(x, y) = (4, 6) returns "A"; (6, 4) and (1, 2) return "B".'}
);
