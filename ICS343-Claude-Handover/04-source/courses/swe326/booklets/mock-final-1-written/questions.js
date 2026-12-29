/* Mock final 1, part 2, one item per part. Every item from:'new'; keys checked in courses/swe326/final/_verify/mocks.js. */
QB.push(
/* ---------- Task 1: coupling between unlock and check (ch7) ---------- */
{id:'B-mock-final-1-written-1', part:'a', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p><b>Task 1, coupling.</b> Give the call site between <code>unlock</code> and <code>check</code>, and the interface: which actual parameter goes to which formal parameter, and where the returned value goes.</p>',
 steps:[
  'The call is on line 19: <code>unlock</code> is the caller, <code>check</code> the callee, so the call site is 19.',
  'Actual parameters, in order: <code>code</code> and <code>left</code>. Formal parameters of <code>check</code>: <code>c</code> and <code>n</code>. So <code>code</code> → <code>c</code> and <code>left</code> → <code>n</code>.',
  '<code>check</code> returns <code>good</code> (line 33), and line 19 stores it in <code>ok</code>: <code>good</code> → <code>ok</code>.',
  'The field <code>tries</code> is read on line 18 but never passed: it is shared data between the methods, not a parameter of this call, so it is not in the interface.',
  'Call site 19; <code>code</code> → <code>c</code>, <code>left</code> → <code>n</code>, return <code>good</code> → <code>ok</code>.'],
 why:'Call site 19; code → c, left → n; good is returned into ok.'},

{id:'B-mock-final-1-written-2', part:'b', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>List the last-defs and the first-uses of every coupling variable.</p>',
 steps:[
  'Last-defs in the caller, before the call: <code>code</code> is a parameter of <code>unlock</code>, defined on line 17 and never changed: {17}. <code>left</code> is defined on line 18: {18}.',
  'Last-defs of the returned value inside <code>check</code>: <code>good</code> is defined on 30 and on 32. When <code>n</code> is above 0, the run goes 30, 31, 33, so 30 reaches the return def-clear. When <code>n</code> is 0 or less, 32 overwrites it. So {30, 32}.',
  'First-uses in the callee: <code>c</code> is read on 30, first on every path: {30}. <code>n</code> is read on 31: {31}.',
  'First-use of the returned value back in <code>unlock</code>: line 19 only stores it in <code>ok</code> (the transfer). The next line reads it: {20}.',
  'Last-defs: <code>code</code> {17}, <code>left</code> {18}, <code>good</code> {30, 32}. First-uses: <code>c</code> {30}, <code>n</code> {31}, <code>ok</code> {20}.'],
 why:'Last-defs code 17, left 18, good 30 and 32; first-uses c 30, n 31, ok 20.'},

{id:'B-mock-final-1-written-3', part:'c', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>List every coupling du-pair, written as (unit, variable, line) → (unit, variable, line).</p>',
 steps:[
  'Pair every last-def of a value with every first-use it can reach across the call.',
  '<code>code</code> → <code>c</code>: one last-def, one first-use, one pair. <code>left</code> → <code>n</code>: one pair.',
  'The return, <code>good</code> → <code>ok</code>: two last-defs, one first-use, two pairs.',
  'Four pairs: (unlock(), code, 17) → (check(), c, 30); (unlock(), left, 18) → (check(), n, 31); (check(), good, 30) → (unlock(), ok, 20); (check(), good, 32) → (unlock(), ok, 20).'],
 why:'Four coupling du-pairs: code 17 to c 30, left 18 to n 31, good 30 to ok 20, good 32 to ok 20.'},

{id:'B-mock-final-1-written-4', part:'d', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>A test here is a sequence of calls on a new Locker. Give one test that satisfies All-Coupling-Use, and say what each <code>unlock</code> call in it returns.</p>',
 steps:[
  'Every call of <code>unlock</code> tours the <code>code</code> and the <code>left</code> pairs. The work is in the two return pairs.',
  'The pair from 30 needs <code>n</code> above 0, that is <code>left</code> above 0, so <code>tries</code> below 3: any first call does it.',
  'The pair from 32 needs <code>n</code> = 0 or less, so <code>tries</code> must be 3 when <code>unlock</code> is called. <code>tries</code> only grows while the Locker is locked (line 25), so we must close it, lock it, and fail three times first.',
  'Test: <code>close ()</code>, <code>lock ()</code>, <code>unlock (1, false)</code> three times, then <code>unlock (4321, false)</code>. The first three calls tour the pair from 30 and return false (bad code). The last call has <code>left</code> = 0, tours the pair from 32, and returns false even though the code is right.',
  'One test is enough: close, lock, three bad unlocks, then unlock (4321, false). It returns false, false, false, false.'],
 why:'For example close (), lock (), unlock (1, false) × 3, unlock (4321, false): all four pairs; every unlock returns false.'},

/* ---------- Task 2: the Locker as an FSM (ch8) ---------- */
{id:'B-mock-final-1-written-5', part:'e', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p><b>Task 2, finite state machine.</b> Model the Locker by its state variables. How many combinations of values are there, and which of them can a Locker actually reach? Explain the ones it cannot.</p>',
 steps:[
  'The state variables are the fields: <code>open</code> (2 values), <code>locked</code> (2 values) and <code>tries</code>. <code>tries</code> stops growing at 3 (line 25), so it holds 0, 1, 2 or 3: 4 values. Candidates: 2 × 2 × 4 = 16.',
  'Open and locked together cannot happen: <code>lock</code> works only when the door is closed (line 14), and <code>openDoor</code> only when it is unlocked (line 10).',
  '<code>tries</code> above 0 needs the Locker locked: it only grows on line 26, under <code>locked</code>, and every successful unlock sets it back to 0 (line 22). So unlocked means tries 0.',
  'Reachable: Open (open, unlocked, 0), Closed (closed, unlocked, 0), and four locked states L0, L1, L2, L3 for tries 0 to 3.',
  '16 combinations, 6 reachable states: Open, Closed, L0, L1, L2, L3.'],
 why:'16 combinations; 6 reachable: Open, Closed, L0, L1, L2, L3.'},

{id:'B-mock-final-1-written-6', part:'f', kind:'tp-sketch', from:'new', ansFrom:'ours',
 prompt:'<p>Draw the FSM: every reachable state, and every transition with the call that causes it. Leave out self-loops (calls that change nothing). The initial state is Open.</p>',
 a:{graph:'set', names:['Open','Closed','L0','L1','L2','L3'], numbered:true, marks:true, typeHint:'Open-Closed, Closed-L0, ...',
    finalWhy:'A Locker has no last call, so no state is final.'},
 steps:[
  'Try every call in every state. <code>close ()</code>: Open → Closed. <code>openDoor ()</code>: Closed → Open. <code>lock ()</code>: Closed → L0. Everywhere else these three change nothing.',
  'A successful <code>unlock</code> (right code, or master while tries is below 3) sets locked false and tries 0: L0 → Closed, L1 → Closed, L2 → Closed.',
  'A bad code while locked adds one try: L0 → L1, L1 → L2, L2 → L3.',
  'In L3, <code>left</code> is 0, so <code>check</code> returns false even for 4321, and the master key needs tries below 3. Nothing leaves L3.',
  {html:'6 states, 9 transitions; initial state Open.', fig:{graph:'set'}}],
 why:'Open-Closed (close), Closed-Open (openDoor), Closed-L0 (lock), L0-Closed, L1-Closed, L2-Closed (unlock success), L0-L1, L1-L2, L2-L3 (bad code).'},

{id:'B-mock-final-1-written-7', part:'g', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>Give the shortest single sequence of calls, on a new Locker, that takes every transition of your FSM (edge coverage). Write <b>good</b> for unlock (4321, false) and <b>bad</b> for unlock (1, false). How many calls is it, and what does it tell you about state L3?</p>',
 steps:[
  'L3 has no way out, so the sequence must end there: L2 → L3 is the last transition.',
  'Each of L0 → Closed, L1 → Closed and L2 → Closed returns to Closed, and the next locked state has to be reached again through lock: Closed → L0 is taken four times (three returns plus the final trip to L3).',
  'Climb one step higher each round: lock, good; lock, bad, good; lock, bad, bad, good; then lock, bad, bad, bad into L3. Do Open → Closed → Open → Closed at the start.',
  'A search over all walks confirms nothing shorter covers the 9 transitions. L3 is a trap: the Locker is locked for good, even for the master key. That is worth reporting as a possible fault in the design.',
  'The 16 calls: close, openDoor, close, lock, good, lock, bad, good, lock, bad, bad, good, lock, bad, bad, bad'],
 why:'16 calls: close, openDoor, close, lock, good, lock, bad, good, lock, bad, bad, good, lock, bad, bad, bad. L3 cannot be left.'},

/* ---------- Task 3: the predicate on line 20 (ch11, ch12) ---------- */
{id:'B-mock-final-1-written-8', part:'h', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p><b>Task 3, logic coverage.</b> Write the predicate on line 20 with one letter per clause, in the order they appear, with the grouping Java gives it.</p>',
 steps:[
  'The clauses: a = <code>locked</code>, b = <code>ok</code>, c = <code>master</code>, d = <code>tries &lt; 3</code>.',
  'In Java <code>&amp;&amp;</code> binds tighter than <code>||</code>, so the line reads (locked &amp;&amp; ok) || (master &amp;&amp; tries &lt; 3).',
  'p = (a ∧ b) ∨ (c ∧ d). Four clauses, so the truth table has 16 rows.'],
 why:'p = (a ∧ b) ∨ (c ∧ d).'},

{id:'B-mock-final-1-written-9', part:'i', kind:'tp-formula', from:'new', ansFrom:'ours',
 prompt:'<p>Compute and simplify p<sub>a</sub>, the condition under which a determines p.</p>',
 a:{expr:'b ∧ (¬c ∨ ¬d)', show:'b ∧ (¬c ∨ ¬d)', lhs:'p_a', of:'(a ∧ b) ∨ (c ∧ d)', major:'a'},
 steps:[
  'p<sub>a</sub> = p<sub>a=true</sub> ⊕ p<sub>a=false</sub>.',
  '= (b ∨ (c ∧ d)) ⊕ (c ∧ d) &nbsp;<span class="muted">(true ∧ b = b; false ∧ b = false)</span>',
  '= (b ∨ x) ⊕ x with x = c ∧ d: this is true exactly when b is true and x is false.',
  '= b ∧ ¬(c ∧ d) = b ∧ (¬c ∨ ¬d) &nbsp;<span class="muted">(De Morgan)</span>',
  'So p<sub>a</sub> = <b>b ∧ (¬c ∨ ¬d)</b>: ok is true and the master path is off.'],
 why:'p_a = b ∧ (¬c ∨ ¬d).'},

{id:'B-mock-final-1-written-10', part:'j', kind:'tp-formula', from:'new', ansFrom:'ours',
 prompt:'<p>Compute and simplify p<sub>d</sub>.</p>',
 a:{expr:'(¬a ∨ ¬b) ∧ c', show:'(¬a ∨ ¬b) ∧ c', lhs:'p_d', of:'(a ∧ b) ∨ (c ∧ d)', major:'d'},
 steps:[
  'p<sub>d</sub> = ((a ∧ b) ∨ c) ⊕ (a ∧ b) &nbsp;<span class="muted">(c ∧ true = c; c ∧ false = false)</span>',
  'With y = a ∧ b this is (y ∨ c) ⊕ y: true exactly when c is true and y is false.',
  '= ¬(a ∧ b) ∧ c = (¬a ∨ ¬b) ∧ c',
  'So p<sub>d</sub> = <b>(¬a ∨ ¬b) ∧ c</b>: the master key is used and the first half is false.'],
 why:'p_d = (¬a ∨ ¬b) ∧ c.'},

{id:'B-mock-final-1-written-11', part:'k', kind:'tp-pairs', from:'new', ansFrom:'ours',
 prompt:'<p>List all pairs of rows that satisfy CACC with respect to clause <b>a</b> (rows 1 to 16, row 1 all true, a changing slowest).</p>',
 a:{pred:'(a ∧ b) ∨ (c ∧ d)', clause:'a', crit:'CACC'},
 steps:[
  'Rows with a true are 1 to 8, with a false 9 to 16. p<sub>a</sub> = b ∧ (¬c ∨ ¬d) needs b true and (c, d) not both true.',
  'With a true: rows 2, 3, 4 (b true; c, d = TF, FT, FF). With a false: rows 10, 11, 12.',
  'In rows 2, 3, 4 p is true (a ∧ b); in rows 10, 11, 12 p is false. So every true row pairs with every false row: p differs in each pair, as CACC needs.',
  'Nine pairs: (2, 10), (2, 11), (2, 12), (3, 10), (3, 11), (3, 12), (4, 10), (4, 11), (4, 12).'],
 why:'(2,10) (2,11) (2,12) (3,10) (3,11) (3,12) (4,10) (4,11) (4,12).'},

{id:'B-mock-final-1-written-12', part:'l', kind:'tp-steps', from:'new', ansFrom:'ours', a:'paper',
 prompt:'<p>The Locker cannot produce every row. Which rows can no test reach, and why? Which CACC and RACC pairs for <b>a</b> are left, and give the two tests (call sequences) for the pair that is left.</p>',
 steps:[
  'b (ok) true needs <code>left</code> above 0, so <code>tries</code> below 3: b true forces d true. Rows with b true and d false cannot happen: 2, 4, 10, 12.',
  'a (locked) false means the Locker is unlocked, and then tries is 0 (Task 2): a false forces d true. Rows with a false and d false cannot happen: 10, 12, 14, 16.',
  'Of a\'s nine CACC pairs, only (3, 11) uses two possible rows. The RACC pairs are (2, 10), (3, 11) and (4, 12), so RACC is left with (3, 11) too.',
  'Row 3 (a, b, d true, c false): close, lock, unlock (4321, false), which returns true. Row 11 (a false, b, d true, c false): close, unlock (4321, false), which returns false: a flips and p flips with it.',
  'Infeasible rows: 2, 4, 10, 12, 14 and 16. For a, CACC and RACC each keep one pair, (3, 11).'],
 why:'Rows 2, 4, 10, 12, 14 and 16 are infeasible; for a only (3, 11) is left, for CACC and RACC.'}
);
