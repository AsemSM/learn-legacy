/* SWE 326 Chapter 13: the mixed multiple-choice set on the whole course (decks 1 to 6, fuzz testing, and the written-problem
   chapters), new items, standalone. Every wrong option is a named slip with a miss reason and a tag shared with the
   chapters. The timed written problems are the booklets courses/swe326/booklets/fin-1-callgraph to fin-8-source.
   Every count and formula below is checked in final/_verify/keys.js. */
var QB_INFO={title:'Practice questions',chapter:'Chapter 13',skipped:''};

/* graph figures drawn by test-graph (fig field), as in rev */
function finq_g(G,layout,max){return {sys:'test-graph',G:G,layout:layout,max:max||300}}
var finq_F={
 prime:finq_g({nodes:[1,2,3,4,5],edges:[[1,2],[2,3],[3,4],[4,2],[2,5]],init:[1],final:[5]},{1:[0,0],2:[0,80],3:[100,80],4:[100,170],5:[0,170]}),
 ends:finq_g({nodes:[1,2,3,4,5,6],edges:[[1,2],[2,3],[2,4],[2,5],[2,6],[3,6],[4,6],[5,6]],init:[1],final:[6]},{1:[100,0],2:[100,80],3:[0,160],4:[100,160],5:[200,160],6:[100,250]}),
 tour:finq_g({nodes:[1,2,3,4,6],edges:[[1,2],[2,3],[3,4],[2,6],[6,3]],init:[1],final:[4]},{1:[0,0],2:[0,80],3:[0,160],4:[0,240],6:[90,120]})
};
function finq_pre(lines){return '<pre class="code">'+lines.map(function(l,i){return (i+1)+'  '+l}).join('\n')+'</pre>'}

QB.push(
/* ---------- decks 1 to 6 ---------- */
{id:'FIN-M1',from:'new',sec:4,kind:'mcq',form:'Generated: RIPR',src:'final mixed: deck 1 to 2',ansFrom:'ours',
 prompt:'<p>A test runs a faulty line, and the program state is wrong right after it. A later statement overwrites the wrong value, and the output is correct. Which part of the RIPR model did this test not meet?</p>',
 o:['Reachability: the faulty line was run','Infection: the state became wrong','Propagation: the wrong state reached the output','Revealability: the tester checked the output'],a:2,
 miss:{0:{why:'Reachability was met: the test ran the faulty line. The chain broke later.',tag:'ripr-reach'},1:{why:'Infection was met: the state was wrong right after the fault. What failed is that the wrong value never reached the output.',tag:'ripr-no-infection'},3:{why:'Revealability needs a wrong output for the oracle to see. Here the output was right, because the infection was overwritten before it got there.',tag:'ripr-parts'}},
 why:'Reachability and infection happened; the infected state was overwritten, so it never propagated to the output. Without propagation there is no failure to reveal.'},

{id:'FIN-M2',from:'new',sec:4,kind:'mcq',form:'Generated: verification and validation',src:'final mixed: deck 1',ansFrom:'ours',
 prompt:'<p>A team checks that every class matches its design document, and every check passes. After release, users find that the product does not do what they need. Which activity would have exposed this?</p>',
 o:['Validation against the intended use','Verification of each class against the design','Unit testing of each class','Integration testing of the calls'],a:0,
 miss:{1:{why:'Verification is what the team already did: checking the software against its design. The design itself was wrong for the users.',tag:'vv-swap'},2:{why:'Unit testing checks each class against its design, the same comparison the team made.',tag:'vmodel-pair'},3:{why:'Integration testing checks the connections between units against the design. The flaw is in what was specified, not in how units connect.',tag:'vmodel-pair'}},
 why:'Validation checks the software against its intended use, so it exposes flaws in the specifications. Software can pass verification and still fail validation.'},

{id:'FIN-M3',from:'new',sec:4,kind:'mcq',form:'Generated: partitions',src:'final mixed: deck 5 to 6',ansFrom:'ours',
 prompt:'<p>A tester partitions the characteristic "sign of x" for an integer x into two blocks: x &lt; 0 and x &gt; 0. What is wrong with this partition?</p>',
 o:['Not disjoint: x = 0 falls in both blocks','Nothing: every positive and every negative x has a block','Not complete and not disjoint at once','Not complete: x = 0 falls in no block'],a:3,
 miss:{0:{why:'0 is neither below nor above 0, so it is in no block, not in two. Disjoint means no value is in two blocks, and that holds here.',tag:'isp-disjoint'},1:{why:'Completeness asks for every value of the domain, 0 included. Positives and negatives leave 0 out.',tag:'isp-complete'},2:{why:'The blocks do not overlap, so they are disjoint. Only completeness fails.',tag:'isp-complete-vs-disjoint'}},
 why:'A partition must be complete (every value in some block) and disjoint (no value in two). Here no block holds 0, so the partition is not complete; it is still disjoint.'},

{id:'FIN-M4',from:'new',sec:4,kind:'mcq',form:'Generated: combination counts',src:'final mixed: deck 5 to 6',ansFrom:'ours',
 prompt:'<p>Three characteristics have 3, 2 and 4 blocks. How many tests does Base Choice Coverage need?</p>',
 o:['6','7','12','24'],a:1,
 miss:{0:{why:'That counts one test per non-base block, 2 + 1 + 3, and forgets the base test itself.',tag:'bc-forget-base'},2:{why:'That is Pair-Wise Coverage at its smallest: the two largest characteristics multiplied, 4 × 3.',tag:'pw-two-largest'},3:{why:'That is All Combinations Coverage: 3 × 2 × 4.',tag:'isp-count-mixup'}},
 why:'Base Choice: one base test, then one test per non-base block of each characteristic: 1 + (3 − 1) + (2 − 1) + (4 − 1) = 7.'},

{id:'FIN-M5',from:'new',sec:4,kind:'mcq',form:'Generated: prime paths',src:'final mixed: deck 3 to 4',ansFrom:'ours',
 prompt:'<p>The graph below has initial node 1 and final node 5. How many prime paths does it have?</p>',fig:finq_F.prime,
 o:['3','4','6','21'],a:2,
 miss:{0:{why:'That lists [1, 2, 5], [1, 2, 3, 4] and [3, 4, 2, 5], and forgets the cycles. A simple cycle that cannot be extended is prime too.',tag:'prime-cycle-missed'},1:{why:'That keeps one rotation of the loop 2, 3, 4. Each of [2, 3, 4, 2], [3, 4, 2, 3] and [4, 2, 3, 4] is its own prime path.',tag:'prime-loop-rotations'},3:{why:'That counts every simple path. A prime path is a simple path that is not inside a longer simple path.',tag:'simple-path'}},
 why:'Prime paths: [1, 2, 5], [1, 2, 3, 4], [3, 4, 2, 5], and the three rotations of the cycle: [2, 3, 4, 2], [3, 4, 2, 3], [4, 2, 3, 4]. Six in all.'},

{id:'FIN-M6',from:'new',sec:4,kind:'mcq',form:'Generated: touring',src:'final mixed: deck 3 to 4',ansFrom:'ours',
 prompt:'<p>In the graph below, how does the test path p = [1, 2, 6, 3, 4] tour the path q = [1, 2, 3, 4]?</p>',fig:finq_F.tour,
 o:['Directly','With a sidetrip, not directly','With a detour, not with a sidetrip','It does not tour q at all, since 6 is not in q'],a:2,
 miss:{0:{why:'A direct tour needs q as one unbroken piece of p. Here 6 sits between 2 and 3.',tag:'tour-direct-contiguous'},1:{why:'A sidetrip leaves q and comes back to the same node, so every edge of q is still in p. The edge (2, 3) is not: p leaves at 2 and comes back at 3.',tag:'sidetrip-vs-detour'},3:{why:'p does visit 1, 2, 3 and 4 in order. Touring with a detour allows exactly this.',tag:'tour-extra-nodes'}},
 why:'Every node of q appears in p in order, but the edge (2, 3) does not: p leaves q at 2 and returns at 3, a detour.'},

{id:'FIN-M7',from:'new',sec:4,kind:'mcq',form:'Generated: data flow criteria',src:'final mixed: deck 4',ansFrom:'ours',
 prompt:'<p>Variable x is defined at node 2 and used at nodes 5 and 7, and both uses can be reached from 2 by a def-clear path. One test already goes def-clear from 2 to 5. Which criterion still requires a def-clear path from 2 to 7?</p>',
 o:['All-Uses Coverage','All-Defs Coverage','Edge Coverage','Node Coverage'],a:0,
 miss:{1:{why:'All-Defs needs each def to reach at least one use. The path from 2 to 5 already does that for the def at 2.',tag:'adc-vs-auc'},2:{why:'Edge Coverage needs the edges on some path, but never asks that the path be def-clear from 2.',tag:'def-clear'},3:{why:'Node Coverage needs node 7 on some test path, not a def-clear path to it from the def at 2.',tag:'def-clear'}},
 why:'All-Uses needs every def to reach every use it can reach, so (2, 7) needs its own def-clear path. All-Defs is happy with one use per def.'},

{id:'FIN-M8',imp:1,keyWhy:'Subsumption direction is the classic mix-up.',from:'new',sec:4,kind:'mcq',form:'Generated: subsumption',src:'final mixed: deck 3',ansFrom:'ours',
 prompt:'<p>Criterion C1 subsumes criterion C2. Which statement is true?</p>',
 o:['Every test set that satisfies C2 also satisfies C1','A C1 test set always finds more faults than a C2 set','C1 always needs more tests than C2','Every test set that satisfies C1 also satisfies C2'],a:3,
 miss:{0:{why:'That turns the arrow round. The stronger criterion is C1: meeting it guarantees C2, not the other way.',tag:'subsume-direction'},1:{why:'Subsumption is about requirements met, not faults found. A C1 set is not guaranteed to find more faults.',tag:'subsume-faults'},2:{why:'Subsumption says nothing about size: a C1 set can be as small as a C2 set.',tag:'subsume-more-tests'}},
 why:'C1 subsumes C2 when every test set that satisfies C1 also satisfies C2: Edge Coverage subsumes Node Coverage, for example.'},

/* ---------- fuzz testing ---------- */
{id:'FIN-M9',from:'new',sec:4,kind:'mcq',form:'Generated: grey-box loop',src:'final mixed: deck 10',ansFrom:'ours',
 prompt:'<p>A grey-box fuzzer runs a mutated input, and the coverage map shows it reached code no earlier input reached. The program did not crash. What does the fuzzer do with the input?</p>',
 o:['Discards it, since only crashing inputs are ever saved','Keeps it in the corpus as a seed to mutate further','Reports it to the tester as a crash','Solves its path condition to find the next input'],a:1,
 miss:{0:{why:'Crashing inputs are saved as bugs, but an input that reaches new code is kept too: it is the feedback grey box is built on.',tag:'gb-novel-input'},2:{why:'Nothing crashed, so there is nothing to report. New coverage makes it a seed, not a bug.',tag:'seed-crash'},3:{why:'Solving path conditions is white-box fuzzing with symbolic execution. Grey box only reads coverage.',tag:'fuzz-grey-white'}},
 why:'A grey-box fuzzer keeps every input that covers something new and mutates it further, so it works its way deeper into the program.'},

{id:'FIN-M10',from:'new',sec:4,kind:'mcq',form:'Generated: instrumentation',src:'final mixed: deck 10',ansFrom:'ours',
 prompt:'<p>A fuzzer instruments a program by adding <code>cov[id]++</code> at the start of every basic block, each block with its own id. Which coverage does the map then measure?</p>',
 o:['Node coverage of the control flow graph','Edge coverage of the control flow graph','Path coverage of every path through the program','Data flow coverage of each variable'],a:0,
 miss:{1:{why:'A counter per block counts visits to nodes. Two different edges into the same block add to the same counter.',tag:'instr-edge'},2:{why:'The counters forget the order of blocks, so two different paths can leave the same map.',tag:'instr-path'},3:{why:'The counters know nothing about where a variable is defined or used.',tag:'instr-dataflow'}},
 why:'A basic block is a node of the control flow graph, so a counter per block records which nodes ran: node coverage.'},

/* ---------- chapter 7 ---------- */
{id:'FIN-M11',from:'new',sec:4,kind:'mcq',form:'Generated: first-use',src:'final mixed: deck 7',ansFrom:'ours',
 prompt:'<p>In the caller below, which line holds the first-use of the value that <code>sum</code> returns?</p>'+finq_pre(['int s = sum (a, b);','log (s);','s = s * 2;','show (s);']),
 o:['Line 1','Line 2','Line 3','Line 4'],a:1,
 miss:{0:{why:'Line 1 only stores the returned value in s. That is the transfer, not a use.',tag:'transfer-as-use'},2:{why:'Line 3 reads s too, but line 2 always reads it first, so the path to line 3 is not use-clear.',tag:'use-clear-ignored'},3:{why:'Line 4 reads the s that line 3 redefined, not the returned value.',tag:'def-clear'}},
 why:'After the transfer at line 1, the returned value is first read at line 2, by a def-clear and use-clear path.'},

{id:'FIN-M12',from:'new',sec:4,kind:'mcq',form:'Generated: coupling criteria',src:'final mixed: deck 7',ansFrom:'ours',
 prompt:'<p>At one call site, an actual parameter has last-defs at lines 3 and 5, and its formal parameter has first-uses at lines 12 and 14. What does All-Coupling-Def require?</p>',
 o:['Lines 3 and 5 each reach at least one first-use','All four pairs: each last-def with each first-use','Every def-clear path of all four pairs','Lines 12 and 14 each reached from one last-def'],a:0,
 miss:{1:{why:'Every last-def to every first-use is All-Coupling-Use. All-Coupling-Def asks one first-use per last-def.',tag:'adc-vs-auc'},2:{why:'Every def-clear path of every pair is All-Coupling-du-Paths, the strongest of the three.',tag:'auc-vs-adupc'},3:{why:'That counts from the first-use side. The criterion is about each last-def, the definitions.',tag:'coupling-def-vs-use-side'}},
 why:'All-Coupling-Def: for each last-def, at least one coupling du-path to at least one first-use. Here that is two pairs, one starting at 3 and one at 5.'},

/* ---------- chapter 8 ---------- */
{id:'FIN-M13',from:'new',sec:4,kind:'mcq',form:'Generated: counting states',src:'final mixed: deck 8',ansFrom:'ours',
 prompt:'<p>A class keeps a mode field with 4 values, a door field (open or closed), and a speed field whose values fall into 3 ranges that behave alike. Modelling the state variables, how many states does its finite state machine have?</p>',
 o:['9','12','8','24'],a:3,
 miss:{0:{why:'That adds the counts, 4 + 2 + 3. A state is one combination of values, so the counts multiply.',tag:'fsm-state-count'},1:{why:'That leaves the door out, 4 × 3. Only constants are dropped, and the door changes.',tag:'fsm-state-values'},2:{why:'That leaves the speed out, 4 × 2. Grouping speed into 3 ranges keeps it as a variable with 3 values.',tag:'fsm-state-values'}},
 why:'Each state is one set of values: 4 × 2 × 3 = 24.'},

{id:'FIN-M14',from:'new',sec:4,kind:'mcq',form:'Generated: static checking',src:'final mixed: deck 8',ansFrom:'ours',
 prompt:'<p>Static checking finds a path through a client method from a close() to a write() with no open() between. What does that show?</p>',
 o:['The client fails on every run','Only a should rule is broken, so only a potential fault','A must rule may be broken: a fault if a run takes it','Nothing until a dynamic test has actually taken that path'],a:2,
 miss:{0:{why:'A path in the graph is not a run. It may be taken only for some inputs, or never.',tag:'seq-static-is-run'},1:{why:'"A write must not follow a close unless an open is between" is a must rule; the should rule is a write before every close.',tag:'seq-must-should'},3:{why:'The static result is already worth reporting: a possible violation. Dynamic checking then tries to take the path.',tag:'seq-what-is'}},
 why:'The path breaks a must rule in the graph. It is a fault if the path is feasible; the graph alone cannot say whether some input takes it.'},

/* ---------- chapter 9 ---------- */
{id:'FIN-M15',from:'new',sec:4,kind:'mcq',form:'Generated: drawing the graph',src:'final mixed: deck 9',ansFrom:'ours',
 prompt:'<p>An alternative in a use case reads: "If the PIN does not match, the system prompts for a new PIN." How does it appear in the activity diagram drawn from the use case?</p>',
 o:['As an action state placed right after Enter PIN','As a separate use case in the diagram','As a final node after Check PIN','As a branch with a guarded edge back to the prompt'],a:3,
 miss:{0:{why:'An alternative is a choice during the run, so it is a sequential branch (a diamond) with guards, not a box.',tag:'uc-alt-as-step'},1:{why:'The use case diagram holds whole use cases. Alternatives live inside one use case\'s text and graph.',tag:'uc-diagram-nc'},2:{why:'The run does not end there: it goes back to prompt for the PIN.',tag:'final-node-meaning'}},
 why:'Alternatives become sequential branches. The edge [PIN does not match] leads back to Prompt for PIN, which forms the PIN loop.'},

{id:'FIN-M16',from:'new',sec:4,kind:'mcq',form:'Generated: edge coverage',src:'final mixed: deck 9',ansFrom:'ours',
 prompt:'<p>The graph below is the shape of an activity diagram: initial node 1, one final node, 6, with four edges into it. What is the smallest number of test paths that satisfies edge coverage?</p>',fig:finq_F.ends,
 o:['1, since there is one final node','4, since each path ends by one of those edges','2, the main path plus one with every alternative','The number of action states in the graph'],a:1,
 miss:{0:{why:'That counts final nodes. Each test path ends with exactly one edge into the final node, so four such edges need four paths.',tag:'uc-final-count'},2:{why:'One path cannot take several alternatives that each end the run. Each ending edge is its own test.',tag:'test-path-ends'},3:{why:'Edge coverage is about edges, and action states are nodes; the count comes from the edges that end runs.',tag:'nc-vs-ec'}},
 why:'Every test path ends at the final node through exactly one of its four incoming edges, so at least 4 paths are needed; other edges ride along on them.'},

{id:'FIN-M24',from:'new',sec:4,kind:'mcq',form:'Generated: scenarios',src:'final mixed: deck 9',ansFrom:'ours',
 prompt:'<p>A use case lets the customer retry a rejected payment with no limit. How many scenarios (complete paths through its activity diagram) are there?</p>',
 o:['Infinitely many, until the text bounds the loop','Two: the loop taken once and not taken','One per edge of the loop','One per final node of the graph'],a:0,
 miss:{1:{why:'With no limit, the loop can be taken two, three or any number of times; each count is a different complete path.',tag:'uc-loop-count'},2:{why:'That counts edges. A scenario is a whole path from start to end, and the loop multiplies them.',tag:'uc-loop-count'},3:{why:'Many complete paths can end at the same final node.',tag:'uc-final-count'}},
 why:'An unbounded loop gives infinitely many complete paths. The use case must bound it (say three tries) before scenarios can be counted.'},

/* ---------- chapter 11 ---------- */
{id:'FIN-M17',from:'new',sec:4,kind:'mcq',form:'Generated: determination',src:'final mixed: deck 11',ansFrom:'ours',
 prompt:'<p>For the predicate p = a ∨ (b ∧ ¬c), which is p<sub>b</sub>, the condition under which b determines p?</p>',
 o:['a ∨ c','¬a ∨ ¬c','b ∧ ¬c','¬a ∧ ¬c'],a:3,
 miss:{0:{why:'That is the negation of the answer: the rows where b does not determine p.',tag:'pc-negated'},1:{why:'That joins the two conditions with or. b decides only when a is false and c is false, both at once.',tag:'pc-and-or-swap'},2:{why:'The major clause b cannot be in its own p<sub>b</sub>: it was replaced by true and by false.',tag:'pc-has-major'}},
 why:'p<sub>b</sub> = (a ∨ ¬c) ⊕ a = ¬a ∧ ¬c: b decides p when a is false and c is false.'},

{id:'FIN-M18',from:'new',sec:4,kind:'mcq',form:'Generated: counting pairs',src:'final mixed: deck 11',ansFrom:'ours',
 prompt:'<p>For p = a ↔ (b ∨ c), with rows numbered all-true first, how many pairs of rows satisfy CACC for clause a?</p>',
 o:['16','4','10','9'],a:2,
 miss:{0:{why:'That is every GACC pair. a determines p in every row, but CACC also needs p to differ, and in 6 of the 16 pairs it does not.',tag:'cacc-p-same'},1:{why:'That is RACC: (1, 5), (2, 6), (3, 7), (4, 8), the pairs with b and c fixed.',tag:'racc-minors-same'},3:{why:'That pairs rows 1, 2, 3 with 5, 6, 7 and misses (4, 8), where p goes from false to true.',tag:'pairs-missed'}},
 why:'p<sub>a</sub> is true in every row. p is true in rows 1, 2, 3 and 8, false in 4, 5, 6 and 7. CACC pairs: rows 1, 2, 3 with 5, 6, 7 (9 pairs) and (4, 8): 10.'},

{id:'FIN-M19',from:'new',sec:4,kind:'mcq',form:'Generated: PC and CC',src:'final mixed: deck 11',ansFrom:'ours',
 prompt:'<p>For p = a ∧ ¬b, two tests use a = true, b = true and a = false, b = false. Which criteria does this test set satisfy?</p>',
 o:['Both predicate and clause coverage','Clause coverage only','Predicate coverage only','Neither of the two'],a:1,
 miss:{0:{why:'p = true ∧ false = false in the first test and false ∧ true = false in the second: p is never true.',tag:'cc-implies-pc'},2:{why:'That swaps them: each clause is true once and false once, which is clause coverage; p is false both times.',tag:'cc-pc-swap'},3:{why:'¬b is not a separate clause; the clause is b, and it is true once and false once.',tag:'negated-not-clause'}},
 why:'a and b each take both values, so CC holds. p is false in both tests, so PC does not: CC does not subsume PC.'},

{id:'FIN-M20',from:'new',sec:4,kind:'mcq',form:'Generated: subsumption',src:'final mixed: deck 11',ansFrom:'ours',
 prompt:'<p>Which of these criteria subsumes predicate coverage?</p>',
 o:['Clause Coverage','General Active Clause Coverage','Correlated Active Clause Coverage','None of the active clause criteria'],a:2,
 miss:{0:{why:'Two tests can flip every clause and leave p with the same value, so CC does not subsume PC.',tag:'cc-implies-pc'},1:{why:'GACC lets the minor clauses change, so p can stay the same: for a ↔ b, the rows TT and FF meet GACC with p true in both.',tag:'gacc-implies-pc'},3:{why:'CACC demands that p differ within each pair, so it always gives p true and p false.',tag:'subsumption-reversed'}},
 why:'CACC requires p to take both values in each pair, so any CACC set meets PC. GACC and CC do not.'},

/* ---------- chapter 12 ---------- */
{id:'FIN-M21',from:'new',sec:4,kind:'mcq',form:'Generated: reachability',src:'final mixed: deck 12',ansFrom:'ours',
 prompt:'<p>What is the reachability condition of the predicate at line 5?</p>'+finq_pre(['if (n <= 0)','   return 0;','if (k > n)','   k = n;','if (k > 2 && flag)','   return 1;']),
 o:['n &gt; 0','true','n &gt; 0 ∧ k &gt; n','n &lt;= 0'],a:0,
 miss:{1:{why:'Line 2 returns when n &lt;= 0, so not every run reaches line 5.',tag:'reach-ignored'},2:{why:'Line 4 does not return: both ways out of the if at line 3 reach line 5. Only the return at line 2 matters.',tag:'reach-branch-joined'},3:{why:'That is the condition for the return at line 2, the runs that never reach line 5.',tag:'reach-negation-swap'}},
 why:'Only the return at line 2 can stop a run before line 5, so line 5 is reached exactly when n &gt; 0.'},

{id:'FIN-M22',from:'new',sec:4,kind:'mcq',form:'Generated: internal variables',src:'final mixed: deck 12',ansFrom:'ours',
 prompt:'<p>In a method, clause a is <code>total &gt; 50</code>, where <code>total</code> is a local variable computed from two inputs. How does a test make a true?</p>',
 o:['Assign total directly in the test','Edit the method to make total a parameter','Mark the row infeasible, since total is not an input','Choose inputs whose computation gives total &gt; 50'],a:3,
 miss:{0:{why:'A test can only set the inputs; total is internal to the method.',tag:'internal-uncontrollable'},1:{why:'Changing the method means testing a different method. Control comes through the inputs.',tag:'control-edit-code'},2:{why:'Internal does not mean uncontrollable: solve the computation backward for the inputs.',tag:'infeasible-all'}},
 why:'Write total in terms of the inputs and solve backward: choose input values whose computation makes total &gt; 50.'},

{id:'FIN-M23',from:'new',sec:4,kind:'mcq',form:'Generated: short circuit',src:'final mixed: deck 12',ansFrom:'ours',
 prompt:'<p>A Java method has <code>if (a &amp;&amp; b)</code>. A test makes a false. What happens to clause b in that test?</p>',
 o:['b is evaluated as usual, and its value is tested','b is skipped, so this test says nothing about b','b is evaluated only when it has a side effect in it','b is taken as false, since a false comes first'],a:1,
 miss:{0:{why:'Java stops at the first false operand of &amp;&amp;: b never runs when a is false.',tag:'short-circuit-ignored'},2:{why:'Short circuit does not look at side effects: b is skipped either way, and a side effect in it is skipped too.',tag:'side-effect-ignored'},3:{why:'b is not given any value; it is simply not evaluated, so its value is unknown in this test.',tag:'java-eval-order'}},
 why:'With a false, a &amp;&amp; b is false without evaluating b, so the test exercises nothing about b.'}
);
