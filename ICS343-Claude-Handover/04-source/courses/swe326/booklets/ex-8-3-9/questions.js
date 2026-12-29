/* Parts of book exercise 8.3, question 9 (Quadratic), one item each. Keys: ch12/_verify/keys_q8_q9.js. */
var Bq839_PRED='<p><b>1. The predicates.</b> Three decisions, each with one clause:</p><p>Line 12: &nbsp;a: <code>argv.length == 3</code><br>Line 35: &nbsp;b: <code>ok</code><br>Line 48: &nbsp;c: <code>D &lt; 0.0</code></p>';
var Bq839_REACH='<p><b>2. Reachability.</b> All three are reached by every run: line 12 first, then Root is always called (line 34), so line 48 runs, then line 35.</p><p>12: True &nbsp;&nbsp; 48: True &nbsp;&nbsp; 35: True</p>';
var Bq839_INT='<p><b>3. Internal variables.</b> ok and D are not inputs:</p><p>D = Y·Y − 4·X·Z<br>ok = true exactly when D &lt; 0.0 is false</p><p>So b and c are tied: c true forces b false, c false forces b true. X, Y, Z come from the arguments only when there are three integers; otherwise they are 8, 10, −33, which give D = 100 + 1056 = 1156, so c false and b true.</p>';
var Bq839_TESTS='<table class="plain"><tr><th>Test</th><th>Arguments</th><th>D</th><th>Rows covered</th><th>Expected output</th></tr>'+
 '<tr><td>t1</td><td>1 1 1</td><td>1 − 4 = −3</td><td>12 T, 48 T, 35 F</td><td>No solution.</td></tr>'+
 '<tr><td>t2</td><td>(none)</td><td>1156</td><td>12 F, 48 F, 35 T</td><td>Quadratic: Root 1 = 1.5, Root 2 = -2.75</td></tr></table>';
function Bq839_q(id,part,name,extra){return {id:id, part:part, kind:'tp-steps', ansFrom:'ours',
 prompt:'<p>Complete a test set for '+name+': fill in the "don\'t care" values, make sure each test reaches its predicates, and give the expected output of each test.</p>',
 a:'paper',
 steps:[Bq839_PRED,Bq839_REACH,Bq839_INT].concat(extra).concat(['<p><b>The answer.</b> Two tests:</p>'+Bq839_TESTS]),
 why:'t1: java Quadratic 1 1 1 prints "No solution."; t2: java Quadratic (no arguments) prints "Quadratic: Root 1 = 1.5, Root 2 = -2.75".'}}
QB.push(
Bq839_q('B-ex-8-3-9-1','a','Predicate Coverage (PC)',[
 '<p><b>4. The rows PC needs.</b> Each predicate true and false: 12 T and F, 35 T and F, 48 T and F.</p>',
 '<p><b>5. Choose the tests.</b> Line 12 false needs a run without three arguments; it then uses the defaults, so 48 is false and 35 true. Line 12 true with three integers lets us pick D: 1 1 1 gives D = −3, so 48 is true and 35 false. Those two runs meet all six requirements.</p>']),
Bq839_q('B-ex-8-3-9-2','b','Clause Coverage (CC)',[
 '<p><b>4. CC equals PC here.</b> Each predicate has a single clause, so each clause true and false is each predicate true and false: the same six requirements, and the PC tests meet them.</p>']),
Bq839_q('B-ex-8-3-9-3','c','Combinatorial Coverage (CoC)',[
 '<p><b>4. CoC equals PC here.</b> With one clause per predicate, every combination of clause values is just T and F for that clause. The same six requirements again.</p>',
 '<p><b>5. Not needed, and not possible.</b> CoC looks inside each predicate, not across them, so b and c need not appear in all four combinations. They could not anyway: b true with c true, or b false with c false, is infeasible, since ok is true exactly when D &lt; 0.0 is false.</p>']),
Bq839_q('B-ex-8-3-9-4','d','Correlated Active Clause Coverage (CACC)',[
 '<p><b>4. Determination with one clause.</b> For p = a, p<sub>a</sub> = true ⊕ false = true: the single clause always determines p. So CACC needs the clause true once and false once with p differing, which is PC again.</p>',
 '<p><b>5. Pairs.</b> Line 12: (t1, t2). Line 48: (t1, t2). Line 35: (t2, t1), the run with b true listed first.</p>'])
);
