/* Parts of book exercise 8.3, question 8 (patternIndex), one item each. Keys: ch12/_verify/keys_q8_q9.js. */
var Bq838_PRED='<p>Line 9: &nbsp;a ∧ b<br>a: <code>isPat == false</code><br>b: <code>iSub + patternLen - 1 &lt; subjectLen</code></p>'+
 '<p>Line 11: &nbsp;c: <code>subject.charAt (iSub) == pattern.charAt (0)</code><br>Line 15: &nbsp;d: <code>iPat &lt; patternLen</code><br>Line 17: &nbsp;e: <code>subject.charAt (iSub + iPat) != pattern.charAt (iPat)</code></p>';
var Bq838_REACH='<p><b>Reachability.</b> Each predicate sits inside the one before it:</p><p>9: True<br>11: a ∧ b<br>15: a ∧ b ∧ c<br>17: a ∧ b ∧ c ∧ d</p>'+
 '<p>isPat, iSub and iPat are internal variables: no test sets them. They are controlled by where the pattern sits in the subject. Keep the pattern non-empty: an empty pattern reaches line 11 and pattern.charAt (0) throws an exception.</p>';
var Bq838_T1='<p><b>t1: subject "brown owl", pattern "wl".</b> iSub 0 to 2: no "w" (11 false). iSub 3: "w" matches (11 true), iPat 1 &lt; 2 (15 true), "n" is not "l" (17 true), so the match is dropped. iSub 7: "w" matches, iPat 1: "l" equals "l" (17 false), iPat 2 &lt; 2 fails (15 false), isPat stays true. iSub 8: a is false, and 8 + 2 − 1 &lt; 9 is false (line 9 F F), so the loop ends. Returns 7.</p>';
var Bq838_T2='<p><b>t2: subject "brown fox", pattern "dog".</b> No "d" anywhere (11 false every time). At iSub 7, 7 + 3 − 1 &lt; 9 fails with isPat false: line 9 is T F, and b is read as false. Returns -1.</p>';
function Bq838_tab(rows){return '<table class="plain"><tr><th>Test</th><th>subject</th><th>pattern</th><th>Rows covered</th><th>Expected result</th></tr>'+rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</table>'}
QB.push(
{id:'B-ex-8-3-8-1', part:'a', kind:'tp-steps', ansFrom:'ours',
 prompt:'<p>Complete a test set for Predicate Coverage (PC): fill in the "don\'t care" values, make sure each test reaches its predicates, and give the expected output of each test.</p>',
 a:'paper',
 steps:[
  '<p><b>1. Find the predicates and name the clauses.</b> There are four decisions, one per loop or if:</p>'+Bq838_PRED,
  Bq838_REACH,
  '<p><b>2. The rows PC needs.</b> Each predicate true once and false once: line 9 true and false, line 11 true and false, line 15 true and false, line 17 true and false. Eight requirements.</p>',
  '<p><b>3. Use the loops.</b> One run evaluates each predicate many times, so a single test can meet several requirements. Pick a subject where the first letter of the pattern appears twice: once followed by the wrong letter, once by the right one.</p>'+Bq838_T1,
  '<p><b>4. The answer.</b> One test meets all eight requirements:</p>'+Bq838_tab([['t1','"brown owl"','"wl"','9: T, F &nbsp; 11: T, F &nbsp; 15: T, F &nbsp; 17: T, F','returns 7']])],
 why:'One test, patternIndex ("brown owl", "wl"), returns 7 and makes every predicate true and false.'},

{id:'B-ex-8-3-8-2', part:'b', kind:'tp-steps', ansFrom:'ours',
 prompt:'<p>Complete a test set for Clause Coverage (CC): fill in the "don\'t care" values, make sure each test reaches its predicates, and give the expected output of each test.</p>',
 a:'paper',
 steps:[
  '<p><b>1. The clauses.</b> Same predicates as for PC:</p>'+Bq838_PRED+'<p>Lines 11, 15 and 17 have one clause each, so CC there is PC. Only line 9 adds work: a and b must each be true and false.</p>',
  '<p><b>2. What t1 already gives.</b> Test t1 ("brown owl", "wl", from PC) has line 9 as T T and, at the end, F F. So a is true and false, and b is true.</p>',
  '<p><b>3. Watch short circuit.</b> In t1, b is false only in the row where a is false, and Java does not evaluate b once a is false. To see b false while it is actually read, line 9 must be T F: isPat still false and the subject used up, so the pattern is not found.</p>'+Bq838_T2,
  '<p><b>4. The answer.</b></p>'+Bq838_tab([['t1','"brown owl"','"wl"','9: T T, F F; 11, 15, 17: T and F','returns 7'],['t2','"brown fox"','"dog"','9: T T, T F; 11: F','returns -1']])],
 why:'t1 ("brown owl", "wl") returns 7; t2 ("brown fox", "dog") returns -1 and reads b as false.'},

{id:'B-ex-8-3-8-3', part:'c', kind:'tp-steps', ansFrom:'ours',
 prompt:'<p>Complete a test set for Combinatorial Coverage (CoC): fill in the "don\'t care" values, make sure each test reaches its predicates, and give the expected output of each test.</p>',
 a:'paper',
 steps:[
  '<p><b>1. The rows.</b> CoC needs every combination of clause values in each predicate. Lines 11, 15 and 17 have one clause: T and F, as for PC. Line 9 has two clauses, so four rows:</p><p>a b: &nbsp;T T, &nbsp;T F, &nbsp;F T, &nbsp;F F</p>',
  '<p><b>2. Reuse.</b> t1 ("brown owl", "wl") gives T T and F F and covers lines 11, 15, 17. t2 ("brown fox", "dog") gives T F.</p>',
  '<p><b>3. The missing row, F T.</b> isPat is true (a match was just found) while there is still room left in the subject. So the pattern must match early in a longer subject.</p><p><b>t3: subject "abab", pattern "ab".</b> iSub 0: "a" matches, "b" matches, isPat true. iSub 1: a is false and 1 + 2 − 1 &lt; 4 is true, row F T. Returns 0. (Java skips b here, but its value is set by the state: 2 &lt; 4.)</p>',
  '<p><b>4. The answer.</b></p>'+Bq838_tab([['t1','"brown owl"','"wl"','9: T T, F F; 11, 15, 17: T and F','returns 7'],['t2','"brown fox"','"dog"','9: T F','returns -1'],['t3','"abab"','"ab"','9: F T','returns 0']])],
 why:'t1 ("brown owl", "wl") returns 7, t2 ("brown fox", "dog") returns -1, t3 ("abab", "ab") returns 0.'},

{id:'B-ex-8-3-8-4', part:'d', kind:'tp-steps', ansFrom:'ours',
 prompt:'<p>Complete a test set for Correlated Active Clause Coverage (CACC): fill in the "don\'t care" values, make sure each test reaches its predicates, and give the expected output of each test.</p>',
 a:'paper',
 steps:[
  '<p><b>1. Determination for line 9, p = a ∧ b.</b></p><p>p<sub>a</sub> = b &nbsp;&nbsp; p<sub>b</sub> = a</p><p>So a decides p only when b is true, and b only when a is true.</p>',
  '<p><b>2. The CACC rows for line 9.</b></p><p>a: T T (p true) with F T (p false)<br>b: T T (p true) with T F (p false)</p><p>Rows needed: T T, T F, F T. F F is not needed. Lines 11, 15 and 17 have one clause each, so CACC there is PC: each true and false.</p>',
  '<p><b>3. A test with T F.</b> t2 ("brown fox", "dog") gives T T and T F, and line 11 false. Returns -1.</p>',
  '<p><b>4. A test with F T that also covers lines 11, 15, 17.</b> The pattern\'s first letter should appear once with the wrong letter after it, then once with the whole pattern, with room left over.</p><p><b>t4: subject "aabc", pattern "ab".</b> iSub 0: "a" matches (11 true), iPat 1 &lt; 2 (15 true), "a" is not "b" (17 true). iSub 1: "a" matches, "b" equals "b" (17 false), iPat 2 (15 false), isPat true. iSub 2: a false, 2 + 2 − 1 &lt; 4 true, row F T. Returns 1.</p>',
  '<p><b>5. The answer.</b> Two tests:</p>'+Bq838_tab([['t2','"brown fox"','"dog"','9: T T, T F; 11: F','returns -1'],['t4','"aabc"','"ab"','9: T T, F T; 11: T; 15: T, F; 17: T, F','returns 1']])+'<p>Pairs for line 9: a by (T T, F T) in t4; b by (T T, T F) in t2.</p>'],
 why:'t2 ("brown fox", "dog") returns -1; t4 ("aabc", "ab") returns 1. Line 9 rows T T, T F, F T; lines 11, 15, 17 true and false.'}
);
