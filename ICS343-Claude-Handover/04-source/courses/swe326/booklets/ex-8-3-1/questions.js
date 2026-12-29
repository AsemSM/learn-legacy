/* Parts of Book exercise 8.3, question 1, one item each (generated; see booklet.js). */
QB.push(
{id:'B-ex-8-3-1-1',imp:1,keyWhy:'Inputs that reach and satisfy a predicate in code, the ch12 task.',
 part:'p = T',
 kind:'tp-inputs',
 ansFrom:'ours',
 prompt:'<p>Give inputs that make the predicate on lines 28 to 30 <b>true</b>, so turnHeaterOn returns true.</p>',
 a:{params:["setting","curTemp","thresholdDiff","override","overTemp","minLag","timeSinceLastRun"], call:'turnHeaterOn', runner:'thermostat', goal:{preds:{'28-30':true}, ret:true}, key:[69,63,5,1,70,10,12]},
 steps:[
  '<p><b>1. The predicate and its clauses.</b> Lines 28 to 30, with one letter per clause:</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">a: curTemp &lt; dTemp − thresholdDiff\nb: override\nc: curTemp &lt; overTemp − thresholdDiff\nd: timeSinceLastRun &gt; minLag\np = (a ∨ (b ∧ c)) ∧ d</p>',
  '<p><b>2. Reachability and dTemp.</b> Lines 28 to 30 are reached by every run (condition True). dTemp is internal: the setup calls store 69 for weekday mornings, so line 26 sets dTemp = 69. Take thresholdDiff = 5 and minLag = 10 in every test.</p>',
  '<p><b>3. The row.</b> p true needs d true and a ∨ (b ∧ c) true. The simplest row makes every clause true: a = b = c = d = T.</p>',
  '<p><b>4. Solve each clause in order</b>, putting in the values already fixed:</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">a: curTemp &lt; 69 − 5 = 64        → curTemp = 63\nb: override = true\nc: 63 &lt; overTemp − 5           → overTemp &gt; 68 → 70\nd: timeSinceLastRun &gt; 10        → 12</p>',
  '<p><b>The answer.</b> setting 69, curTemp 63, thresholdDiff 5, override true, overTemp 70, minLag 10, timeSinceLastRun 12. Expected: turnHeaterOn returns true (the heater goes on).</p>'],
 why:'For example setting 69, curTemp 63, thresholdDiff 5, override true, overTemp 70, minLag 10, timeSinceLastRun 12: every clause true, returns true.'},

{id:'B-ex-8-3-1-2',
 part:'p = F',
 kind:'tp-inputs',
 ansFrom:'ours',
 prompt:'<p>Give inputs that make the predicate on lines 28 to 30 <b>false</b>, so turnHeaterOn returns false.</p>',
 a:{params:["setting","curTemp","thresholdDiff","override","overTemp","minLag","timeSinceLastRun"], call:'turnHeaterOn', runner:'thermostat', goal:{preds:{'28-30':false}, ret:false}, key:[69,63,5,1,70,10,8]},
 steps:[
  '<p><b>1. The predicate and its clauses.</b> Lines 28 to 30, with one letter per clause:</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">a: curTemp &lt; dTemp − thresholdDiff\nb: override\nc: curTemp &lt; overTemp − thresholdDiff\nd: timeSinceLastRun &gt; minLag\np = (a ∨ (b ∧ c)) ∧ d</p>',
  '<p><b>2. Reachability and dTemp.</b> Lines 28 to 30 are reached by every run (condition True). dTemp is internal: the setup calls store 69 for weekday mornings, so line 26 sets dTemp = 69. Take thresholdDiff = 5 and minLag = 10 in every test.</p>',
  '<p><b>3. The row.</b> p is false as soon as d is false, whatever the left side is. Keep the true test and flip only d: a = b = c = T, d = F.</p>',
  '<p><b>4. Solve d false.</b> With minLag = 10:</p><p style="font-family:var(--f-mono,monospace);white-space:pre-wrap;border-left:3px solid var(--fk-hair,#ccc);padding-left:10px">timeSinceLastRun ≤ 10   → 8</p>',
  '<p><b>The answer.</b> setting 69, curTemp 63, thresholdDiff 5, override true, overTemp 70, minLag 10, timeSinceLastRun 8. Expected: turnHeaterOn returns false (the else branch, line 42, runs). Together with the first test this satisfies predicate coverage.</p>'],
 why:'For example the p true test with timeSinceLastRun 8: d false, returns false.'}
);
