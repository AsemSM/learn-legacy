/* SWE 326 Chapter 1 (revision): practice items in multiple-choice forms (mcq, multi, tf, order, fill).
   Generated items: from:'new'. Items built from the book's midterm-part exercises carry no from (shown as Book) and keep
   the exercise in the private src field; ansFrom 'sol' = the key is the authors' published student solution,
   'ours' = worked out here (graph keys computed with the test-graph engine, _verify/keys.js). */
/* graphs drawn inside Practice items (q.fig, design/qbank.js): every item that names a graph shows it */
function rev_qf(G,L,o){return Object.assign({sys:'test-graph',G:G,layout:L,max:360,maxH:260},o||{})}
var rev_QF={
 g7:rev_qf({nodes:[1,2,3],edges:[[1,2],[1,3],[2,1],[2,3],[3,1]],init:[1],final:[3]},{1:[60,0],2:[0,100],3:[120,100]}),
 add:rev_qf({nodes:[1,2,3,4],edges:[[1,2],[1,4],[1,3],[2,4],[4,3]],init:[1],final:[3],edgeLabels:{'1,2':'a < b','1,4':'a = b','1,3':'a > b'}},{1:[60,0],2:[0,90],4:[60,170],3:[150,170]}),
 g4:rev_qf({nodes:[1,2,3,4],edges:[[1,2],[2,3],[3,2],[2,4]],init:[1],final:[4]},{1:[0,0],2:[0,80],3:[90,80],4:[0,160]}),
 g5:rev_qf({nodes:[1,2,3,4,5,6,7],edges:[[1,2],[1,7],[2,3],[2,4],[3,2],[4,5],[4,6],[5,6],[6,1]],init:[1],final:[7]},{1:[60,0],2:[60,80],3:[150,80],4:[60,160],5:[150,220],6:[-20,250],7:[170,0]}),
 f72:rev_qf({nodes:[1,2,3,4,5,6,7,8,9,10],edges:[[1,4],[1,5],[2,5],[3,6],[3,7],[4,8],[5,8],[5,9],[6,2],[6,10],[7,10],[9,6]],init:[1,2,3],final:[8,9,10]},
   {1:[70,40],2:[190,40],3:[310,40],4:[10,140],5:[130,140],6:[250,140],7:[370,140],8:[70,240],9:[190,240],10:[310,240]},{max:420}),
 s18:rev_qf({nodes:[0,1,2,3,4,5,6],edges:[[0,1],[0,2],[1,2],[2,3],[2,4],[3,6],[4,6],[4,5],[5,4]],init:[0],final:[6]},{0:[60,20],1:[15,80],2:[60,140],3:[20,210],4:[100,210],5:[140,265],6:[60,285]}),
 gI:rev_qf({nodes:[1,2,3,4,5,6,7,8],edges:[[1,2],[2,3],[2,8],[3,4],[3,5],[4,3],[5,6],[5,7],[6,7],[7,2]],init:[1],final:[8]},
   {1:[0,0],2:[0,70],8:[-100,70],3:[0,140],4:[90,140],5:[0,210],6:[90,250],7:[0,300]},{notes:{1:'def x',4:'def x',6:'use x',8:'use x'},maxH:300}),
 gIII:rev_qf({nodes:[1,2,3,4,5,6],edges:[[1,2],[2,3],[3,4],[3,5],[4,5],[5,2],[2,6]],init:[1],final:[6]},
   {1:[0,0],2:[0,70],6:[-100,70],3:[0,140],4:[90,190],5:[0,250]},{notes:{1:'def x',4:'def x',3:'use x',5:'use x',6:'use x'},maxH:280}),
 sw:rev_qf({nodes:[1,2,3,4,5],edges:[[1,2],[1,3],[1,4],[2,5],[3,5],[4,5]],init:[1],final:[5],labels:{1:'read (c);',5:'print (y);'},edgeLabels:{'1,2':"c == 'N'",'1,3':"c == 'Y'",'1,4':'default'}},{1:[0,0],2:[-80,90],3:[0,90],4:[80,90],5:[0,180]})
};
var QB_INFO={title:'Practice questions',chapter:'Chapter 1',skipped:'Written problem sets for these exercises (drawing graphs, listing every path) come later.'};

QB.push(
/* ---------- 1 Why we test ---------- */
{id:'R1-N1',from:'new',sec:1,kind:'mcq',form:'Generated: validation or verification',src:'deck 1 V&V; book 1.2 light switch',ansFrom:'ours',
 prompt:'<p>Users need the lights in front of a projector screen to be controlled on their own. The written specification never says so, and the installed lights cannot be controlled on their own. Which statement is right?</p>',
 o:['It fails verification and passes validation, since the installation breaks a need','It fails both, since the users are unhappy with the result','It passes verification and fails validation, since the spec itself is wrong','It passes both, since nothing written down was broken'],a:2,
 miss:{0:{why:'That swaps the two checks. Verification compares the product with its specification, and the specification was met.',tag:'vv-swap'},1:{why:'That ties verification to user satisfaction. Verification only asks whether the product conforms to its specification.',tag:'vv-swap'},3:{why:'That stops at the specification. Validation asks whether the product does what users really need, and it does not.',tag:'vv-validation-spec'}},
 why:'Verification: is the product built right, that is, does it conform to its spec? Yes. Validation: is it the right product for the users? No. Validation exposes flaws in specifications.',
 whyNot:{0:'The spec was met, so verification passes.',1:'Verification passes because the spec was met.',3:'Validation fails: the users\' need is not met.'}},

{id:'R1-N2',from:'new',sec:1,kind:'order',form:'Generated: ordering',src:'deck 1 Beizer levels',ansFrom:'ours',
 prompt:'<p>Put Beizer\'s levels of testing thinking in order, from level 1 (worst) to level 5 (best).</p>',
 items:['There is no difference between testing and debugging','The purpose of testing is to show correctness','The purpose of testing is to show that the software does not work','The purpose of testing is to reduce the risk of using the software','Testing is a mental discipline that helps all IT professionals develop higher quality software'],
 miss:{1:{why:'Moving "show correctness" later treats it as mature. It is level 2: correctness cannot be shown, so it has no stopping rule.',tag:'beizer-order'},2:{why:'Moving "show that it does not work" assumes finding failures is the top goal. It is level 3, which still sets testers against developers.',tag:'beizer-order'},3:{why:'Moving "reduce risk" down misses that it comes from accepting that testing cannot prove correctness.',tag:'beizer-order'}},
 why:'1 testing = debugging; 2 show correctness; 3 show it does not work; 4 reduce risk; 5 a mental discipline for quality.'},

{id:'R1-N3',from:'new',sec:1,kind:'fill',form:'Generated: match the level',src:'deck 1 s06 V model; book 2.3',ansFrom:'ours',imp:1,keyWhy:'The V model pairs are a definition-level MCQ.',
 prompt:'<p>In the V model, which test level checks the product of each development activity?</p>',
 parts:[{label:'Requirements analysis',sel:['System test','Acceptance test','Integration test'],a:1,miss:{0:{why:'That pairs requirements with the system level. System testing checks against the architectural design.',tag:'vmodel-pair'},2:{why:'Integration testing checks subsystem design, near the bottom of the V.',tag:'vmodel-pair'}}},
  {label:'Architectural design',sel:['Module test','Acceptance test','System test'],a:2,miss:{0:{why:'Module testing checks detailed design.',tag:'vmodel-pair'},1:{why:'Acceptance testing checks the requirements, one level higher.',tag:'vmodel-pair'}}},
  {label:'Subsystem design',sel:['Integration test','Unit test','System test'],a:0,miss:{1:{why:'Unit testing checks implementation.',tag:'vmodel-pair'},2:{why:'System testing checks architectural design, one level higher.',tag:'vmodel-pair'}}},
  {label:'Detailed design',sel:['Unit test','Module test','Integration test'],a:1,miss:{0:{why:'Unit testing checks implementation, one level lower.',tag:'vmodel-pair'},2:{why:'Integration testing checks subsystem design, one level higher.',tag:'vmodel-pair'}}}],
 why:'Requirements: acceptance. Architectural design: system. Subsystem design: integration. Detailed design: module. Implementation: unit.'},

/* ---------- 2 Faults and RIPR ---------- */
{id:'R1-N4',from:'new',sec:2,kind:'tf',form:'Generated: true or false',src:'deck 1 s14 to s17; book 1.1, 2.1',ansFrom:'ours',
 prompt:'<p>True or false?</p>',
 st:[{t:'A fault can sit in a program that never fails on any test you run.',a:true,why:'A test must reach the fault, infect the state, propagate and reveal; many inputs stop earlier.',miss:{why:'That expects every fault to show. Inputs can miss the fault or hide its error.',tag:'fault-always-fails'}},
  {t:'An error state that does not reach the output is still an error.',a:true,why:'An error is an incorrect internal state, whether or not it propagates.',miss:{why:'That merges error and failure. A wrong internal state is an error even if the output is right.',tag:'ripr-error-vs-failure'}},
  {t:'Testing is the process of finding the fault once a failure is seen.',a:false,why:'That is debugging. Testing evaluates software by observing its execution.',miss:{why:'That calls debugging testing. Finding a fault from a failure is debugging.',tag:'test-vs-debug'}},
  {t:'A large enough test set can show that a program has no failures.',a:false,why:'Testing shows only the presence of failures, never their absence; finding all failures is undecidable.',miss:{why:'That reads passing tests as proof. Testing can only show that failures exist.',tag:'testing-proves'}}]},

{id:'R1-B1',sec:2,kind:'mcq',form:'Book exercise as multiple choice',src:'Ch 1 Ex 5 (findLast), parts c and d; instructor-only solution, worked out here',ansFrom:'ours',imp:1,keyWhy:'The four faulty methods are the standard RIPR exercise.',
 prompt:'<p><code>findLast</code> should return the last index of y in x, or -1.</p><pre class="code">public int findLast (int[] x, int y)\n{\n  for (int i=x.length-1; i &gt; 0; i--)\n  {\n    if (x[i] == y)\n    {\n      return i;\n    }\n  }\n  return -1;\n}</pre><p>The fault is <code>i &gt; 0</code> (it should be <code>i &gt;= 0</code>). Which test reaches an error state but no failure?</p>',
 o:['x = [2, 3, 5], y = 2','x = [2, 3, 5], y = 7','x = [2, 3, 5], y = 5','x = null, y = 2'],a:1,
 miss:{0:{why:'That one fails: 2 sits at index 0, which the loop never checks, so it returns -1 instead of 0.',tag:'ripr-error-vs-failure'},2:{why:'That one returns at i = 2 on the first test of the condition, where i &gt; 0 and i &gt;= 0 agree: no error state.',tag:'ripr-no-infection'},3:{why:'That one never reaches the condition: x.length throws first, so the fault is not even executed.',tag:'ripr-reach'}},
 why:'With y = 7 the loop runs down to i = 0 and stops without checking x[0], where the correct loop would check it: an error state (the program counter is wrong). x[0] is 2, not 7, so both versions return -1: no failure.',
 whyNot:{0:'It returns -1 instead of 0: a failure.',2:'It returns 2 before i reaches 0: no error.',3:'The fault is never reached.'}},

{id:'R1-B2',sec:2,kind:'mcq',form:'Book exercise as multiple choice',src:'Ch 1 Ex 5 (countPositive), part d; instructor-only solution, worked out here',ansFrom:'ours',
 prompt:'<p><code>countPositive</code> counts the positive elements of x, but its test is <code>if (x[i] &gt;= 0) count++;</code>. Which input executes the fault and gives an error state but no failure?</p>',
 o:['x = [-4, 2, 0, 2], which holds a zero','x = [1, 2, 3], all positive','x = [ ], an empty array','None: every error here fails'],a:3,
 miss:{0:{why:'That input counts the 0 and returns 3 instead of 2: a failure, not a hidden error.',tag:'ripr-error-vs-failure'},1:{why:'Without a 0, x[i] &gt;= 0 and x[i] &gt; 0 always agree, so no error state appears.',tag:'ripr-no-infection'},2:{why:'An empty array never enters the loop body, so the fault does not run.',tag:'ripr-reach'}},
 why:'The only wrong state is a count that went up for a 0. count is only ever increased and is returned, so once it is wrong the output is wrong: every error propagates.',
 whyNot:{0:'It fails: 3 instead of 2.',1:'No error state: no zeros.',2:'The fault never executes.'}},

{id:'R1-B3',sec:2,kind:'mcq',form:'Book exercise as multiple choice',src:'Ch 1 Ex 5 (oddOrPos), part b; authors\' solution',ansFrom:'sol',
 prompt:'<p><code>oddOrPos</code> counts the values of x that are odd or positive. Its test is <code>if (x[i]%2 == 1 || x[i] &gt; 0)</code>, which misses negative odd numbers (for them x[i]%2 is -1). Which test does not execute the fault?</p>',
 o:['x = [1, 2, 3]','x = [-3, -2, 0, 1, 4]','x = [ ]','x = [-2, 4]'],a:2,
 miss:{0:{why:'The loop body runs, so the faulty test is executed; it just gives the right answer here.',tag:'ripr-reach'},1:{why:'That is the failing test from the exercise: it executes the fault and returns 2 instead of 3.',tag:'ripr-reach'},3:{why:'The faulty condition is evaluated for -2 and 4; it only happens to be right.',tag:'ripr-reach'}},
 why:'With an empty array the loop body never runs, so the faulty if is never evaluated (null also works). Every non-empty array executes it.',
 whyNot:{0:'The condition runs for each element.',1:'The condition runs, and the result is wrong.',3:'The condition runs for both elements.'}},

{id:'R1-B4',sec:2,kind:'tf',form:'Book exercise as true or false',src:'Ch 1 Ex 5 (lastZero), parts a to d; authors\' solution, version v1',ansFrom:'sol',
 prompt:'<p><code>lastZero</code> should return the last index of 0 in x, but its loop runs <code>for (int i = 0; i &lt; x.length; i++)</code> and returns the first 0 it finds. Take the repair that counts down from the end. True or false?</p>',
 st:[{t:'x = [0, 1, 0] gives a failure: the method returns 0 instead of 2.',a:true,why:'It returns the first zero, at index 0.',miss:{why:'Expected 2, actual 0: the output is wrong.',tag:'ripr-error-vs-failure'}},
  {t:'x = [1, 0, 3] runs into an error state yet returns the right answer.',a:true,why:'i starts at 0 instead of x.length - 1, an error state, but the only zero is at 1, so 1 is returned either way.',miss:{why:'That expects a wrong state to give a wrong output. Here the single zero hides the error.',tag:'ripr-error-vs-failure'}},
  {t:'Some non-null input never executes the fault.',a:false,why:'Every input starts the loop, so every input executes the faulty for statement.',miss:{why:'That looks for inputs that skip the loop. The for statement itself is the fault, and every run starts it.',tag:'ripr-reach'}}]},

/* ---------- 3 Test cases and MDTD ---------- */
{id:'R1-N5',from:'new',sec:3,kind:'fill',form:'Generated: match the part',src:'deck 1 s27 to s29; book 3.2',ansFrom:'ours',imp:1,keyWhy:'Test case parts and their RIPR roles are core definitions.',
 prompt:'<p>Which part of a test case does each job?</p>',
 parts:[{label:'Puts the software into the right state to receive the test inputs',sel:['Postfix values','Prefix values','Exit values'],a:1,miss:{0:{why:'Postfix values are sent after the test case values, not before.',tag:'prefix-postfix'},2:{why:'Exit values end the program or return it to a stable state.',tag:'prefix-postfix'}}},
  {label:'Needed to see the results of the test case values',sel:['Verification values','Expected results','Prefix values'],a:0,miss:{1:{why:'Expected results are what a correct program produces; they are compared, not sent.',tag:'verification-vs-expected'},2:{why:'Prefix values come before the test, to reach the right state.',tag:'prefix-postfix'}}},
  {label:'Used by the test oracle to decide pass or fail',sel:['Test case values','Verification values','Expected results'],a:2,miss:{0:{why:'Test case values are the inputs, not the yardstick.',tag:'verification-vs-expected'},1:{why:'Verification values make results visible; the expected results judge them.',tag:'verification-vs-expected'}}},
  {label:'Serves propagation in the RIPR model',sel:['Prefix values','Postfix values','Test case values'],a:1,miss:{0:{why:'Prefix values serve reachability.',tag:'ripr-parts'},2:{why:'Test case values serve infection.',tag:'ripr-parts'}}}],
 why:'Prefix: reach. Test case values: infect. Postfix (verification and exit values): propagate. Expected results: reveal.'},

{id:'R1-N6',from:'new',sec:3,kind:'mcq',form:'Generated: name the task',src:'deck 1 s31 to s33; book 2.5',ansFrom:'ours',
 prompt:'<p>A tester takes input values already chosen to satisfy edge coverage and writes them into JUnit scripts that run unattended. Which MDTD task is this?</p>',
 o:['Test design','Test execution','Test evaluation','Test automation'],a:3,
 miss:{0:{why:'Design produced the values; turning them into scripts is the next task.',tag:'mdtd-task'},1:{why:'Execution is running the scripts and recording results, which comes after they exist.',tag:'mdtd-task'},2:{why:'Evaluation judges results after execution; writing assertions is part of automation.',tag:'mdtd-task'}},
 why:'Test automation is embedding test values into executable scripts. Design chooses the values; execution runs them; evaluation judges the results.',
 whyNot:{0:'The values were already designed.',1:'Nothing runs yet.',2:'There are no results yet.'}},

/* ---------- 4 Criteria and subsumption ---------- */
{id:'R1-B5',sec:4,kind:'tf',form:'Book exercise as true or false',src:'Ch 5 Ex 1 a to c; authors\' solution for a and b',ansFrom:'sol',
 prompt:'<p>Criterion C1 subsumes C2. Test set T1 satisfies C1 and test set T2 satisfies C2, on the same program P. True or false?</p>',
 st:[{t:'T1 necessarily satisfies C2.',a:true,why:'That is the definition of subsumption.',miss:{why:'Subsumption means every set satisfying C1 satisfies C2, T1 included.',tag:'subsume-direction'}},
  {t:'T2 necessarily satisfies C1.',a:false,why:'Nothing makes the weaker criterion\'s tests meet the stronger criterion\'s requirements.',miss:{why:'That reverses the direction of subsumption.',tag:'subsume-direction'}},
  {t:'If T2 reveals a fault in P, T1 must reveal it too.',a:false,why:'Subsumption compares test requirements, not faults found; T1 may use different inputs that miss it.',miss:{why:'That reads subsumption as "finds more faults". It only says T1 meets C2\'s requirements.',tag:'subsume-faults'}}]},

{id:'R1-N7',from:'new',sec:4,kind:'mcq',form:'Generated: coverage level',src:'deck 1 s42; book 5.1 jelly beans',ansFrom:'ours',
 prompt:'<p>A flavor criterion gives one TR per flavor: six TRs. Tangerine beans are too rare to find, so a test set tastes the other five flavors. What is its coverage level?</p>',
 o:['100%','5/6, about 83%','0%','1/6, about 17%'],a:1,
 miss:{0:{why:'That drops the infeasible TR before counting. Coverage level divides by the size of TR as given.',tag:'coverage-level'},2:{why:'That treats coverage as all or nothing. The level is a ratio.',tag:'coverage-level'},3:{why:'That counts the unmet requirement. Coverage level is the satisfied requirements over the size of TR.',tag:'coverage-level'}},
 why:'Coverage level = requirements satisfied / size of TR = 5/6.',
 whyNot:{0:'Tangerine is still in TR.',2:'Five of six are met.',3:'Count the met ones.'}},

{id:'R1-N8',from:'new',sec:4,kind:'multi',form:'Generated: select all (zero, one or more)',src:'deck 1 s41, deck 4 s03',ansFrom:'ours',
 prompt:'<p>Which of these are among the four structures that test criteria are defined on? Select all that apply.</p>',
 o:['Input domain characterizations','Graphs','Execution time profiles','Logical expressions','Syntactic structures (grammars)'],a:[0,1,3,4],
 miss:{0:{why:'Leaving this out forgets input space partitioning, the first criterion family.',tag:'four-structures'},2:{why:'Timing is not one of the four; they are input domains, graphs, logic and syntax.',tag:'four-structures'},4:{why:'Leaving out grammars forgets syntax-based criteria such as Stream ::= action*.',tag:'four-structures'}},
 why:'Input domains, graphs, logical expressions and syntactic structures.'},

/* ---------- 5 Testability ---------- */
{id:'R1-N9',from:'new',sec:5,kind:'fill',form:'Generated: match the factor',src:'deck 2 s06 to s10',ansFrom:'ours',imp:1,keyWhy:'The five factors and their examples are a definition list.',
 prompt:'<p>Which testability factor does each example improve?</p>',
 parts:[{label:'Meaningful error messages and metrics',sel:['Controllability','Observability','Stability'],a:1,miss:{0:{why:'Controllability is about setting the state, not seeing it.',tag:'testability-factor'},2:{why:'Stability is about how often the software changes in test-breaking ways.',tag:'testability-factor'}}},
  {label:'APIs for setup and teardown, mockable dependencies',sel:['Controllability','Understandability','Decomposability'],a:0,miss:{1:{why:'Understandability is about documentation and clear code.',tag:'testability-factor'},2:{why:'Decomposability is isolating components; setup APIs control state.',tag:'testability-factor'}}},
  {label:'Modular design, separation of concerns',sel:['Observability','Stability','Decomposability'],a:2,miss:{0:{why:'Observability is about seeing internal behavior.',tag:'testability-factor'},1:{why:'Stability concerns change over time.',tag:'testability-factor'}}},
  {label:'Consistent naming and documentation',sel:['Understandability','Observability','Controllability'],a:0,miss:{1:{why:'Observability needs outputs and logs, not names.',tag:'testability-factor'},2:{why:'Controllability needs ways to set inputs and state.',tag:'testability-factor'}}}],
 why:'Observability: see inside. Controllability: set the state. Decomposability: isolate parts. Stability: few test-breaking changes. Understandability: testers understand the system.'},

{id:'R1-N10',from:'new',sec:5,kind:'mcq',form:'Generated: design for testability',src:'deck 2 s11 to s16',ansFrom:'ours',
 prompt:'<p>A <code>ReportService</code> creates its own database connection inside its constructor. Which change makes it easiest to test with a mock database?</p>',
 o:['Add logging of every query so failures can be seen','Pass the connection in through the constructor','Split the class into many fine-grained helper classes','Expose the connection as a public field for tests'],a:1,
 miss:{0:{why:'Logging helps observability, but the test still cannot replace the real database.',tag:'di-vs-logging'},2:{why:'Smaller classes do not change who creates the connection; the dependency is still hardcoded.',tag:'di-granularity'},3:{why:'Exposing internal state widens the attack surface, a named trade-off, and the constructor still builds the real connection.',tag:'testability-security'}},
 why:'Dependency injection: pass dependencies in instead of hardcoding them, so a mock can be substituted.',
 whyNot:{0:'Observability, not control.',2:'Still hardcoded.',3:'The real connection is still created.'}},

/* ---------- 6 Input space partitioning ---------- */
{id:'R1-B6',sec:6,kind:'multi',form:'Book exercise as select all',src:'6.1 Ex 2 (car characteristics); authors\' solution',ansFrom:'sol',
 prompt:'<p>Characteristics of a car: Where Made {North America, Europe, Asia}; Energy Source {gas, electric, hybrid}; Size {2-door, 4-door, hatch-back}. Which partitions break a rule? Select all that apply.</p>',
 o:['Where Made: it is not complete','Energy Source: it is not disjoint','Size: it is not disjoint','Size: it is not complete'],a:[0,2],
 miss:{0:{why:'Leaving this out misses cars made elsewhere, such as South America: add "other".',tag:'isp-complete'},1:{why:'Gas, electric and hybrid do not overlap here; hybrid is its own block.',tag:'isp-disjoint'},2:{why:'Leaving this out misses that a hatch-back can be 2-door or 4-door: one car fits two blocks.',tag:'isp-disjoint'},3:{why:'Every car has some size class here; the problem is overlap, not a gap.',tag:'isp-complete'}},
 why:'Where Made is incomplete (add other). Size overlaps (a hatch-back has 2 or 4 doors); split it into Side Doors {2, 4} and Hatch-back {yes, no}.'},

{id:'R1-B7',sec:6,kind:'mcq',form:'Book exercise as multiple choice',src:'6.1 Ex 3 a (search, location of element); instructor-only, worked out here',ansFrom:'ours',
 prompt:'<p>For <code>search (List list, Object element)</code>, the characteristic "Location of element in list" has blocks: element is first; element is last; element is in some other position. Which input shows that the blocks are not disjoint?</p>',
 o:['list = [3, 1, 7], element = 1','list = [1, 7, 5], element = 2','list = [3], element = 3','list = null, element = 3'],a:2,
 miss:{0:{why:'1 is in the middle only: it fits exactly one block.',tag:'isp-disjoint'},1:{why:'2 is not in the list: it fits no block, which shows incompleteness, not overlap.',tag:'isp-complete-vs-disjoint'},3:{why:'A null list throws an exception; it shows a missing block, not two blocks at once.',tag:'isp-complete-vs-disjoint'}},
 why:'In a one-element list the element is both first and last, so it sits in two blocks.',
 whyNot:{0:'One block only.',1:'No block: incompleteness.',3:'No block: incompleteness.'}},

{id:'R1-B8',sec:6,kind:'fill',form:'Book exercise as fill in',src:'6.2 Ex 5 a to d (calculator); authors\' solution',ansFrom:'sol',imp:1,keyWhy:'Counting tests per criterion is the classic ISP question.',
 prompt:'<p>Characteristics: Value 1 {&lt; 0, 0, &gt; 0}; Value 2 {&lt; 0, 0, &gt; 0}; Operation {+, −, ×, ÷}. How many tests does each criterion need?</p>',
 parts:[{label:'Each Choice',sel:['3','4','10'],a:1,miss:{0:{why:'That uses the smallest characteristics. EC needs at least the largest block count, 4.',tag:'isp-count-mixup'},2:{why:'That adds all blocks. EC only needs the largest characteristic\'s count.',tag:'isp-count-mixup'}}},
  {label:'Base Choice',sel:['8','7','12'],a:0,miss:{1:{why:'That forgets the base test: 1 + 2 + 2 + 3 = 8.',tag:'bc-forget-base'},2:{why:'That is the pair-wise lower bound, 4 × 3.',tag:'isp-count-mixup'}}},
  {label:'All Combinations',sel:['10','24','36'],a:2,miss:{0:{why:'That adds the block counts; ACoC multiplies them.',tag:'isp-count-mixup'},1:{why:'That multiplies only two characteristics: 3 × 3 × 4 = 36.',tag:'isp-count-mixup'}}},
  {label:'Pair-Wise (at least)',sel:['12','9','16'],a:0,miss:{1:{why:'That multiplies the two smaller characteristics. Use the two largest: 4 × 3.',tag:'pw-two-largest'},2:{why:'That squares the largest; PW multiplies the two largest, 4 × 3.',tag:'pw-two-largest'}}}],
 why:'EC: max = 4. BC: 1 + (3−1) + (3−1) + (4−1) = 8. ACoC: 3 × 3 × 4 = 36. PW: at least 4 × 3 = 12, and 12 tests do it.'},

{id:'R1-B9',sec:6,kind:'mcq',form:'Book exercise as multiple choice',src:'6.2 Ex 1 to 3 (triang, Table 6.2 second categorization); authors\' solution',ansFrom:'sol',
 prompt:'<p>Each side of <code>triang</code> has four blocks (&gt; 1, = 1, = 0, &lt; 0). Side 1 gets two base choices (&gt; 1 and = 1), the other sides one (&gt; 1). How many distinct tests does Multiple Base Choice give, once duplicates are removed?</p>',
 o:['18','10','16','64'],a:2,
 miss:{0:{why:'That is the formula M + Σ M(B<sub>i</sub> − m<sub>i</sub>) before duplicates are removed: (0, 2, 2) and (−1, 2, 2) come from both base tests.',tag:'mbc-formula'},1:{why:'That is single Base Choice, 1 + 3 + 3 + 3. With two base tests every term doubles.',tag:'mbc-formula'},3:{why:'64 = 4 × 4 × 4 is All Combinations; MBC varies one characteristic at a time.',tag:'isp-count-mixup'}},
 why:'M + Σ M(B<sub>i</sub> − m<sub>i</sub>) = 2 + 2(4−2) + 2(4−1) + 2(4−1) = 18. (0, 2, 2) and (−1, 2, 2) come from both base tests, so 16 distinct tests remain: the formula is an upper bound.',
 whyNot:{0:'Two tests repeat.',1:'That is BC with one base test.',3:'That is ACoC.'}},

{id:'R1-B10',sec:6,kind:'multi',form:'Book exercise as select all',src:'6.2 Ex 4 a to e (intersection); instructor-only, worked out here',ansFrom:'ours',
 prompt:'<p>For <code>intersection (Set s1, Set s2)</code>: Validity of s1 {s1 = null; s1 = {}; s1 has at least one element}. Relation between s1 and s2 {same set; s1 subset of s2; s2 subset of s1; no elements in common}. Which statements are true? Select all that apply.</p>',
 o:['Validity of s1 is complete and disjoint','The relation partition is not complete: s1 = {1, 2}, s2 = {2, 3} fits no block','The relation partition is disjoint','Base Choice on the two partitions as written gives 6 tests'],a:[0,1,3],
 miss:{0:{why:'Leaving this out: every s1 is null, empty, or has an element, and never two of these.',tag:'isp-complete'},1:{why:'Leaving this out misses partly overlapping sets, which are in no block.',tag:'isp-complete'},2:{why:'Equal sets are also subsets of each other, so one pair fits three blocks: not disjoint.',tag:'isp-disjoint'},3:{why:'Leaving this out: 1 + (3 − 1) + (4 − 1) = 6.',tag:'bc-forget-base'}},
 why:'Validity is fine. Relation is incomplete (partial overlap) and not disjoint (equal sets are subsets too). BC: 1 + 2 + 3 = 6.'},

{id:'R1-N11',from:'new',sec:6,kind:'mcq',form:'Generated: constraints',src:'deck 3 s72; book 6.3',ansFrom:'ours',
 prompt:'<p>A Base Choice test combines "less than zero" for one side with "scalene" for the classification, which cannot happen together. What does the tester do?</p>',
 o:['Drop the test, as every criterion does','Keep it; infeasible tests still count','Change one value to another non-base choice','Switch to All Combinations instead'],a:2,
 miss:{0:{why:'Dropping is the rule for ACoC, PW and TW. For BC and MBC the tester changes a value instead.',tag:'constraint-handling'},1:{why:'An infeasible combination cannot become a test case at all.',tag:'constraint-handling'},3:{why:'ACoC has even more infeasible combinations; constraints are a property of the IDM.',tag:'constraint-handling'}},
 why:'For BC and MBC, change a value to another non-base choice to find a feasible combination; for ACoC, PW and TW, drop the infeasible pairs.',
 whyNot:{0:'Dropping is for AC, PW, TW.',1:'It cannot run.',3:'The constraint stays.'}},

{id:'R1-N12',from:'new',sec:6,kind:'tf',form:'Generated: true or false',src:'deck 3 s71; book Figure 6.2',ansFrom:'ours',
 prompt:'<p>Subsumption among the input space criteria. True or false?</p>',
 st:[{t:'Pair-Wise subsumes Base Choice.',a:false,why:'Neither subsumes the other; both subsume Each Choice.',miss:{why:'That puts PW above BC. They sit side by side.',tag:'isp-subsume'}},
  {t:'Multiple Base Choice subsumes Base Choice.',a:true,why:'MBC with one base choice per characteristic is BC.',miss:{why:'MBC includes BC\'s tests for each base test.',tag:'isp-subsume'}},
  {t:'t-Wise with t equal to the number of characteristics is All Combinations.',a:true,why:'Combining every group of Q characteristics is every combination.',miss:{why:'With t = Q every characteristic is combined at once.',tag:'isp-subsume'}},
  {t:'Each Choice subsumes Pair-Wise.',a:false,why:'Reversed: Pair-Wise subsumes Each Choice.',miss:{why:'EC is the weakest; it subsumes nothing.',tag:'subsume-direction'}}]},

/* ---------- 7 Graphs and paths ---------- */
{id:'R1-B11',sec:7,kind:'multi',form:'Book exercise as select all',src:'7.2.2 Ex 7 a; authors\' solution',ansFrom:'sol',
 prompt:'<p>In the graph below, node 1 is the only initial node and node 3 the only final node. Which are test paths? Select all that apply.</p>',fig:rev_QF.g7,
 o:['[1, 2, 3, 1]','[1, 3, 1, 2, 3]','[1, 2, 3, 1, 2, 1, 3]','[2, 3, 1, 3]','[1, 2, 3, 2, 3]'],a:[1,2],
 miss:{0:{why:'It ends at 1, which is not a final node.',tag:'test-path-ends'},1:{why:'Leaving this out: it starts at 1, ends at 3, and every step is an edge.',tag:'test-path-ends'},2:{why:'Leaving this out: repeated nodes are fine in a test path; it starts at 1 and ends at 3.',tag:'test-path-repeats'},3:{why:'It starts at 2, which is not an initial node.',tag:'test-path-ends'},4:{why:'(3, 2) is not an edge, so it is not even a path.',tag:'path-edge-missing'}},
 why:'p2 and p3. p1 does not end at a final node, p4 does not start at an initial node, and p5 uses the missing edge (3, 2).'},

{id:'R1-B12',sec:7,kind:'mcq',form:'Book exercise as multiple choice',src:'7.1 Ex 4 (Figure 7.5); authors\' solution',ansFrom:'sol',
 prompt:'<p>The graph below models a method that takes two integers a and b. Node 1 branches on how a compares with b; node 3 is the final node. Which input gives a test path that takes the edge (2, 4)?</p>',fig:rev_QF.add,
 o:['a = 1, b = 1','a = 2, b = 1','a = 0, b = 1','Any input, since every path reaches 4'],a:2,
 miss:{0:{why:'a = b goes straight from 1 to 4: the path [1, 4, 3] skips node 2.',tag:'edge-condition'},1:{why:'a &gt; b goes from 1 to 3 and never reaches 2 or 4.',tag:'edge-condition'},3:{why:'a &gt; b ends at 3 directly, and a = b skips 2.',tag:'edge-condition'}},
 why:'Only a &lt; b leads to node 2, and from 2 the only edge is (2, 4): path [1, 2, 4, 3].',
 whyNot:{0:'Path [1, 4, 3].',1:'Path [1, 3].',3:'Two of three branches avoid (2, 4).'}},

{id:'R1-N13',from:'new',sec:7,kind:'mcq',form:'Generated: definitions',src:'deck 4 s05 to s10',ansFrom:'ours',
 prompt:'<p>Which statement about paths is correct?</p>',
 o:['A single node is a path of length 1, since it holds one node','In a SESE graph, N<sub>0</sub> and N<sub>f</sub> each hold exactly one node','A test path must visit every node of the graph','In deterministic software one test can execute several test paths'],a:1,
 miss:{0:{why:'Length counts edges, so a single node has length 0.',tag:'path-length'},2:{why:'A test path only has to start at an initial node and end at a final node.',tag:'test-path-ends'},3:{why:'Deterministic software runs one and only one test path per test; many tests may share one.',tag:'test-path-mapping'}},
 why:'SESE: single entry, single exit, so N0 and Nf each have exactly one node.',
 whyNot:{0:'Length is edges: 0.',2:'Not required.',3:'One test, one test path.'}},

/* ---------- 8 Structural coverage ---------- */
{id:'R1-B13',sec:8,kind:'mcq',form:'Book exercise as multiple choice',src:'7.2.2 Ex 4 b to d; authors\' solution',ansFrom:'sol',
 prompt:'<p>Look at the graph below: initial node 1, final node 4, and a loop between 2 and 3. Which statement is correct?</p>',fig:rev_QF.g4,
 o:['[1, 2, 3, 2, 4] alone meets edge-pair coverage','Some test set meets node coverage without edge coverage','[1, 2, 4] and [1, 2, 3, 2, 3, 2, 4] together meet edge-pair coverage','[1, 2, 4] alone meets edge coverage'],a:2,
 miss:{0:{why:'It never tours [3, 2, 3] or [1, 2, 4]: one pass round the loop is not enough.',tag:'epc-loop-twice'},1:{why:'Not possible here: any test path that visits 3 takes both (2, 3) and (3, 2).',tag:'nc-vs-ec'},3:{why:'It skips (2, 3) and (3, 2), and never visits node 3.',tag:'nc-vs-ec'}},
 why:'Edge pairs: [1, 2, 3], [1, 2, 4], [2, 3, 2], [3, 2, 3], [3, 2, 4]. The two paths tour them all.',
 whyNot:{0:'Misses [1, 2, 4] and [3, 2, 3].',1:'Visiting 3 forces both its edges.',3:'Misses node 3.'}},

{id:'R1-B14',sec:8,kind:'multi',form:'Book exercise as select all',src:'7.2.2 Ex 5 b, c; instructor-only, worked out here (engine)',ansFrom:'ours',
 prompt:'<p>The graph below has initial node 1 and final node 7. Three test paths are run:</p><p>p1 = [1, 2, 4, 5, 6, 1, 7]<br>p2 = [1, 2, 3, 2, 4, 6, 1, 7]<br>p3 = [1, 2, 3, 2, 4, 5, 6, 1, 7]</p><p>Which edge-pair requirements are NOT toured? Select all that apply.</p>',fig:rev_QF.g5,
 o:['[3, 2, 3]','[2, 4, 6]','[6, 1, 2]','[6, 1, 7]','[4, 6, 1]'],a:[0,2],
 miss:{0:{why:'Leaving this out: no path goes round 2-3-2 twice, so [3, 2, 3] is never toured.',tag:'epc-loop-twice'},1:{why:'p2 tours [2, 4, 6].',tag:'epc-listing'},2:{why:'Leaving this out: every path leaves 1 for 7 after 6, so [6, 1, 2] never appears.',tag:'epc-loop-twice'},3:{why:'All three paths end with 6, 1, 7.',tag:'epc-listing'},4:{why:'p2 tours [4, 6, 1].',tag:'epc-listing'}},
 why:'Of the 12 edge pairs, only [3, 2, 3] and [6, 1, 2] are missing: each needs a loop taken twice.'},

{id:'R1-N14',from:'new',sec:8,kind:'mcq',form:'Generated: why the definition says it',src:'deck 4 s14, s15; book 7.2.1',ansFrom:'ours',
 prompt:'<p>Edge Coverage is defined as "each reachable path of length <b>up to</b> 1, inclusive" rather than "of length 1". Why?</p>',
 o:['So a node with no edges is still covered','So loops run both zero times and once','So infeasible edges can be dropped from TR','So that EC also covers pairs of edges'],a:0,
 miss:{1:{why:'Loop counts are what prime paths address, not EC\'s wording.',tag:'up-to-one'},2:{why:'Infeasibility is handled by best effort touring, not by "up to".',tag:'up-to-one'},3:{why:'Up to 1 means length 0 or 1: nodes and single edges. Pairs of edges have length 2, which is edge-pair coverage.',tag:'up-to-one'}},
 why:'Length 0 paths are the nodes. Including them makes EC require every node too, so EC subsumes NC even on a graph with an isolated node.',
 whyNot:{1:'That is PPC\'s job.',2:'Unrelated.',3:'Pairs are length 2.'}},

/* ---------- 9 Prime paths and touring ---------- */
{id:'R1-B15',sec:9,kind:'mcq',form:'Book exercise as multiple choice',src:'7.2.2 Ex 6 a (Figure 7.2); authors\' solution',ansFrom:'sol',
 prompt:'<p>The graph below has initial nodes 1, 2 and 3 and final nodes 8, 9 and 10. How many prime paths does it have?</p>',fig:rev_QF.f72,
 o:['10','11','14','7'],a:2,
 miss:{0:{why:'That leaves out the cycles. The loop 2, 5, 9, 6 gives four prime paths that start and end at the same node, such as [2, 5, 9, 6, 2].',tag:'prime-cycle-missed'},1:{why:'That lists the loop only once. Every rotation is its own prime path: [2, 5, 9, 6, 2], [5, 9, 6, 2, 5], [6, 2, 5, 9, 6] and [9, 6, 2, 5, 9].',tag:'prime-loop-rotations'},3:{why:'That keeps only the paths from an initial node to a final node. A prime path may start and end anywhere, like [9, 6, 2, 5, 8].',tag:'prime-count'}},
 why:'14: [1,4,8], [1,5,8], [1,5,9,6,2], [1,5,9,6,10], [2,5,9,6,2], [2,5,9,6,10], [3,6,2,5,8], [3,6,2,5,9], [3,6,10], [3,7,10], [5,9,6,2,5], [6,2,5,9,6], [9,6,2,5,8], [9,6,2,5,9].',
 whyNot:{0:'The four cycles count.',1:'Each rotation counts.',3:'Prime paths need not start at an initial node.'}},

{id:'R1-B16',sec:9,kind:'mcq',form:'Book exercise as multiple choice',src:'7.2.2 Ex 5 d; instructor-only, worked out here (engine)',ansFrom:'ours',
 prompt:'<p>In the graph below, does the test path [1, 2, 3, 2, 4, 6, 1, 2, 4, 5, 6, 1, 7] tour the simple path [3, 2, 4, 5, 6]?</p>',fig:rev_QF.g5,
 o:['Directly: all five nodes appear in it','Only with a detour, since 4 goes to 6 first','No: after 3, 2, 4 it goes to 6, so it never tours it','With the sidetrip [4, 6, 1, 2, 4]'],a:3,
 miss:{0:{why:'The nodes appear, but not as one run: after 3, 2, 4 comes 6.',tag:'tour-direct-contiguous'},1:{why:'Every edge of q, (3,2), (2,4), (4,5), (5,6), does appear in order, so it is a sidetrip, stricter than a detour.',tag:'sidetrip-vs-detour'},2:{why:'Leaving and coming back to the same node is exactly a sidetrip.',tag:'tour-extra-nodes'}},
 why:'It takes (3, 2) and (2, 4), leaves at 4 through 6, 1, 2 and returns to 4, then takes (4, 5) and (5, 6): every edge of q in order. The sidetrip is [4, 6, 1, 2, 4].',
 whyNot:{0:'Not consecutive.',1:'Every edge appears, so sidetrip.',2:'It does tour it, with a sidetrip.'}},

{id:'R1-B17',sec:9,kind:'mcq',form:'Book exercise as multiple choice',src:'7.2.2 Ex 7 d; authors\' solution',ansFrom:'sol',
 prompt:'<p>In the graph below, how does the test path [1, 2, 3, 1, 2, 1, 3] tour the prime path [3, 1, 3]?</p>',fig:rev_QF.g7,
 o:['Directly','With the sidetrip [1, 2, 1]','With a detour through 2','It does not tour it'],a:1,
 miss:{0:{why:'3, 1, 3 never appear consecutively in p3.',tag:'tour-direct-contiguous'},2:{why:'Both edges (3, 1) and (1, 3) appear, so no edge is skipped: a sidetrip, not a detour.',tag:'sidetrip-vs-detour'},3:{why:'It does: (3, 1), then 1, 2, 1 back to 1, then (1, 3).',tag:'tour-extra-nodes'}},
 why:'p3 takes (3, 1), leaves 1 for 2 and returns to 1, then takes (1, 3): the sidetrip is [1, 2, 1].',
 whyNot:{0:'Not consecutive.',2:'No edge skipped.',3:'It tours it with a sidetrip.'}},

{id:'R1-N15',from:'new',sec:9,kind:'multi',form:'Generated: select all (zero, one or more)',src:'deck 4 s24, s25',ansFrom:'ours',imp:1,keyWhy:'This graph is the worked prime path example.',
 prompt:'<p>The graph below has initial node 0 and final node 6. Which of these are prime paths? Select all that apply.</p>',fig:rev_QF.s18,
 o:['[0, 2, 4, 5]','[2, 4, 5, 4]','[5, 4, 5]','[1, 2, 4, 6]','[0, 1, 2, 3, 6]'],a:[0,2,4],
 miss:{0:{why:'Leaving this out: it cannot grow at the end (5 goes only to 4) or the start (0 has no predecessor).',tag:'prime-extend'},1:{why:'4 repeats and is not the first node, so it is not even simple.',tag:'simple-path'},2:{why:'Leaving this out: it is a cycle, and no longer simple path contains it.',tag:'prime-loop-rotations'},3:{why:'It extends at the start to [0, 1, 2, 4, 6], so it is a proper subpath of a simple path.',tag:'prime-extend'},4:{why:'Leaving this out: it runs from the initial to the final node with nothing to add.',tag:'prime-extend'}},
 why:'The nine prime paths: [0,1,2,3,6], [0,1,2,4,5], [0,1,2,4,6], [0,2,3,6], [0,2,4,5], [0,2,4,6], [5,4,6], [4,5,4], [5,4,5].'},

{id:'R1-N16',from:'new',sec:9,kind:'tf',form:'Generated: true or false',src:'deck 4 s21, s22, s28',ansFrom:'ours',
 prompt:'<p>True or false?</p>',
 st:[{t:'PPC subsumes EC.',a:true,why:'Every path of length 0 and 1 lies inside some prime path.',miss:{why:'PPC tours all paths of length 0 and 1.',tag:'ppc-subsume'}},
  {t:'PPC subsumes EPC on every graph.',a:false,why:'Not with a self-loop: [m, n, n], [n, n, n] and [n, n, o] are not simple, so no prime path contains them.',miss:{why:'Self-loops create edge pairs that are not simple paths.',tag:'ppc-epc-selfloop'}},
  {t:'Best effort touring first satisfies TRs without sidetrips, then allows sidetrips for the rest.',a:true,why:'That is its definition.',miss:{why:'Direct tours first, sidetrips only where needed.',tag:'best-effort'}},
  {t:'Always allowing sidetrips makes a criterion stronger.',a:false,why:'It weakens the criterion; disallowing them creates more infeasible TRs.',miss:{why:'Sidetrips relax the tour, so they weaken.',tag:'best-effort'}}]},

{id:'R1-B18',sec:9,kind:'mcq',form:'Book exercise as multiple choice',src:'7.2.2 Ex 5 f, g; instructor-only, worked out here (engine)',ansFrom:'ours',
 prompt:'<p>The graph below is run with three test paths:</p><p>p1 = [1, 2, 4, 5, 6, 1, 7]<br>p2 = [1, 2, 3, 2, 4, 6, 1, 7]<br>p3 = [1, 2, 3, 2, 4, 5, 6, 1, 7]</p><p>Which set achieves node coverage but not edge coverage?</p>',fig:rev_QF.g5,
 o:['{p1}','{p1, p2}','{p3}','{p1, p2, p3}'],a:2,
 miss:{0:{why:'p1 never visits node 3, so it misses NC too.',tag:'nc-vs-ec'},1:{why:'p1 and p2 together take all nine edges: that is EC.',tag:'nc-vs-ec'},3:{why:'The three together take every edge, so EC is met.',tag:'nc-vs-ec'}},
 why:'p3 visits all seven nodes but never takes (4, 6). {p1, p2} achieves EC but not PPC.',
 whyNot:{0:'Misses node 3.',1:'That meets EC.',3:'That meets EC.'}},

/* ---------- 10 Data flow ---------- */
{id:'R1-B19',sec:10,kind:'mcq',form:'Book exercise as multiple choice',src:'7.2.3 Ex 1 Graph I b; authors\' solution',ansFrom:'sol',
 prompt:'<p>In the graph below, x is defined at nodes 1 and 4 and used at nodes 6 and 8:</p><p class="rev-eq">def(1) = def(4) = use(6) = use(8) = {x}</p><p>How many du-paths does x have?</p>',fig:rev_QF.gI,
 o:['4','5','7','3'],a:1,
 miss:{0:{why:'That counts du-pairs, not du-paths. The pair (4, 8) has two du-paths: [4, 3, 5, 7, 2, 8] and [4, 3, 5, 6, 7, 2, 8].',tag:'du-paths-per-pair'},2:{why:'That keeps paths that pass node 2 twice, such as [1, 2, 3, 5, 7, 2, 8]. A du-path must be simple.',tag:'path-not-simple'},3:{why:'That stops each path at the first use it meets, so it drops [4, 3, 5, 6, 7, 2, 8] and [4, 3, 5, 6]. A du-path may pass one use on its way to another.',tag:'du-paths-per-pair'}},
 why:'[1, 2, 8], [1, 2, 3, 5, 6], [4, 3, 5, 6], [4, 3, 5, 7, 2, 8], [4, 3, 5, 6, 7, 2, 8].',
 whyNot:{0:'(4, 8) has two.',2:'du-paths are simple.',3:'Count every du-path of every pair.'}},

{id:'R1-B20',sec:10,kind:'mcq',form:'Book exercise as multiple choice',src:'7.2.3 Ex 1 Graph I e; authors\' solution',ansFrom:'sol',
 prompt:'<p>In the graph below, x is defined at 1 and 4 and used at 6 and 8. Four test paths:</p><p>t1 = [1, 2, 8]<br>t3 = [1, 2, 3, 5, 6, 7, 2, 8]<br>t4 = [1, 2, 3, 4, 3, 5, 7, 2, 8]<br>t5 = [1, 2, 3, 4, 3, 4, 3, 5, 6, 7, 2, 8]</p><p>Which is a minimal test set for all-uses coverage (direct tours)?</p>',fig:rev_QF.gI,
 o:['{t1, t4}','{t1, t3, t4, t5}','{t3, t5}','{t1, t3, t5}'],a:3,
 miss:{0:{why:'It misses (1, 6) and (4, 6): t4 never reaches node 6 after a def.',tag:'adc-vs-auc'},1:{why:'That is all-du-paths; for all-uses t4 adds nothing that t5 lacks, so the set is not minimal.',tag:'auc-vs-adupc'},2:{why:'It misses (1, 8): only t1 goes from the def at 1 to 8 def-clear.',tag:'adc-vs-auc'}},
 why:'Pairs (1, 8): t1. (1, 6): t3. (4, 6) and (4, 8): t5. Drop any one and a pair is lost.',
 whyNot:{0:'Misses (1, 6) and (4, 6).',1:'Not minimal for AUC.',2:'Misses (1, 8).'}},

{id:'R1-B21',sec:10,kind:'mcq',form:'Book exercise as multiple choice',src:'7.2.3 Ex 1 Graph III c; authors\' solution',ansFrom:'sol',
 prompt:'<p>In the graph below, x is defined at nodes 1 and 4 and used at 3, 5 and 6. Why does the test path [1, 2, 3, 4, 5, 2, 6] not tour the du-path [1, 2, 6], not even with a sidetrip?</p>',fig:rev_QF.gIII,
 o:['Because [1, 2, 6] is not a simple path','Because the sidetrip passes node 4, which redefines x','Because sidetrips are never allowed for data flow','Because the sidetrip passes nodes 3 and 5, which use x'],a:1,
 miss:{0:{why:'[1, 2, 6] is simple; t1 = [1, 2, 3, 5, 2, 6] does tour it with a sidetrip.',tag:'def-clear'},2:{why:'Def-clear sidetrips are allowed; this one is not def-clear.',tag:'df-sidetrip'},3:{why:'Uses on the way do no harm; only a new def breaks a def-clear path. The trouble is node 4.',tag:'def-clear'}},
 why:'For data flow a sidetrip must be def-clear for x. t2 leaves 2 through 3, 4, 5 and back to 2, but node 4 defines x on the way.',
 whyNot:{0:'It is simple.',2:'Def-clear sidetrips are allowed.',3:'Uses do not break def-clearness.'}},

{id:'R1-N17',from:'new',sec:10,kind:'fill',form:'Generated: match the criterion',src:'deck 5 s12 to s14; book 7.2.3',ansFrom:'ours',imp:1,keyWhy:'The quantifier is the whole difference between AUC and ADUPC.',
 prompt:'<p>Complete each definition.</p>',
 parts:[{label:'ADC: for each S = du(n, v), TR contains',sel:['every path d in S','at least one path d in S','one path per use in S'],a:1,miss:{0:{why:'Every path is ADUPC\'s quantifier.',tag:'adc-vs-auc'},2:{why:'One per use is AUC, which groups by def-use pair.',tag:'adc-vs-auc'}}},
  {label:'AUC: for each S = du(ni, nj, v), TR contains',sel:['at least one path d in S','every path d in S','the shortest path in S only'],a:0,miss:{1:{why:'That is ADUPC.',tag:'auc-vs-adupc'},2:{why:'Any one du-path will do, not the shortest.',tag:'auc-vs-adupc'}}},
  {label:'ADUPC: for each S = du(ni, nj, v), TR contains',sel:['at least one path d in S','every prime path in S','every path d in S'],a:2,miss:{0:{why:'That is AUC.',tag:'auc-vs-adupc'},1:{why:'du-paths need not be prime; ADUPC takes every du-path.',tag:'auc-vs-adupc'}}}],
 why:'ADC: one per def-path set du(n, v). AUC: one per def-pair set du(ni, nj, v). ADUPC: every path of every def-pair set.'},

{id:'R1-N18',from:'new',sec:10,kind:'mcq',form:'Generated: why it holds',src:'deck 5 s17; book 7.2.4',ansFrom:'ours',
 prompt:'<p>Why does all-uses coverage subsume edge coverage?</p>',
 o:['Because every du-path is also a prime path of the graph','Because each decision edge carries a use, and AUC reaches every use','Because all-uses always needs more tests than edge coverage','Because every node of a CFG defines at least one variable'],a:1,
 miss:{0:{why:'du-paths are simple, and that is why PPC subsumes ADUPC; it says nothing about AUC and EC.',tag:'df-subsume-reason'},2:{why:'More tests do not guarantee every edge; subsumption is about requirements.',tag:'subsume-faults'},3:{why:'The argument is about uses on edges, not defs on nodes.',tag:'df-subsume-reason'}},
 why:'Each edge out of a decision carries a use; AUC must reach that use, so it takes the edge.',
 whyNot:{0:'That is PPC over ADUPC.',2:'Count is irrelevant.',3:'Defs are not the reason.'}},

/* ---------- 11 Graphs for source code ---------- */
{id:'R1-B22',sec:11,kind:'mcq',form:'Book exercise as multiple choice',src:'7.3 Ex 1 b to d (w, x fragment); instructor-only, worked out here (engine)',ansFrom:'ours',imp:1,keyWhy:'This fragment is the worked example for CFGs and du-paths.',
 prompt:'<pre class="code">w = x;            // node 1\nif (m &gt; 0) { w++; }          // node 2\nelse { w = 2*w; }           // node 3\n// node 4 (no executable statement)\nif (y &lt;= 10) { x = 5*y; }    // node 5\nelse { x = 3*y+5; }         // node 6\nz = w + x;        // node 7</pre><p>Is there a du-path with respect to w from node 1 to node 7?</p>',
 o:['Yes: [1, 2, 4, 5, 7] is one','Yes: [1, 3, 4, 6, 7] is one','No: node 1 does not define w','No: nodes 2 and 3 both redefine w'],a:3,
 miss:{0:{why:'Node 2 runs w++, a new def of w, so the path is not def-clear from 1.',tag:'def-clear'},1:{why:'Node 3 runs w = 2*w, which redefines w.',tag:'def-clear'},2:{why:'w = x does define w at node 1.',tag:'def-at-assign'}},
 why:'Defs of w: 1, 2, 3. Uses: 2, 3, 7. Both branches redefine w, so the def at 1 reaches only the uses at 2 and 3.',
 whyNot:{0:'Not def-clear.',1:'Not def-clear.',2:'It does.'}},

{id:'R1-B23',sec:11,kind:'multi',form:'Book exercise as select all',src:'7.3 Ex 1 e; instructor-only, worked out here (engine)',ansFrom:'ours',
 prompt:'<p>Same fragment. Which are du-paths with respect to w? Select all that apply.</p>',
 o:['[1, 2]','[1, 2, 4, 5, 7]','[2, 4, 6, 7]','[3, 4, 5, 7]','[2, 4, 3]'],a:[0,2,3],
 miss:{0:{why:'Leaving this out: w = x at 1 reaches the use in w++ at 2.',tag:'def-clear'},1:{why:'Node 2 redefines w, so it is not def-clear.',tag:'def-clear'},2:{why:'Leaving this out: the def at 2 reaches z = w + x at 7 with nothing in between redefining w.',tag:'def-clear'},3:{why:'Leaving this out: the def at 3 reaches 7 the same way.',tag:'def-clear'},4:{why:'There is no edge from 4 to 3.',tag:'path-edge-missing'}},
 why:'w: [1, 2], [1, 3], [2, 4, 5, 7], [2, 4, 6, 7], [3, 4, 5, 7], [3, 4, 6, 7]. x: [5, 7], [6, 7].'},

{id:'R1-N19',from:'new',sec:11,kind:'mcq',form:'Generated: CFG facts',src:'deck 6 s04 to s08',ansFrom:'ours',
 prompt:'<p>In the CFG for computeStats, why are i = 0 (node 2) and the test i &lt; length (node 3) separate nodes, when they sit on one line of code?</p>',
 o:['So the loop edge can skip i = 0','Because each line of code becomes a node','Because i = 0 is a def and the test a use','Because the test runs after the body, at the bottom of the loop'],a:0,
 miss:{1:{why:'Nodes are basic blocks, not lines; one line can hold three parts of a for loop.',tag:'loop-to-init'},2:{why:'Defs and uses can share a node, as node 4 shows; the split is about control flow.',tag:'cfg-node-split'},3:{why:'That describes a do-while. A for loop tests before each pass, and the body returns to the test, so the test needs a node apart from i = 0.',tag:'loop-to-init'}},
 why:'The body (4) goes back to the test (3). If i = 0 shared the node, every iteration would reset i.',
 whyNot:{1:'Blocks, not lines.',2:'Control flow decides.',3:'That is a do-while.'}},

{id:'R1-N20',from:'new',sec:11,kind:'mcq',form:'Generated: defs and uses',src:'deck 5 s06, s07; book 7.3.2',ansFrom:'ours',
 prompt:'<p>In patternIndex, NOTFOUND is set to -1 in node 2 and then used in the same node to set rtnIndex. Why is NOTFOUND not in use(2)?</p>',
 o:['Constants are never treated as variables','It is a local use: no other def reaches it','Uses are only ever placed on edges','NOTFOUND is never read anywhere else in the method'],a:1,
 miss:{0:{why:'NOTFOUND is in def(2), so it is treated as a variable; the reason is locality.',tag:'local-use'},2:{why:'Uses sit on nodes too, like use(5) = {iSub}.',tag:'local-use'},3:{why:'Node 8 runs rtnIndex = NOTFOUND, so use(8) = {NOTFOUND}. Only the read in node 2 is left out.',tag:'local-use'}},
 why:'Data flow counts only global uses. A use right after a def in the same block always sees that def, so it is local. The same holds for var and sd in node 8 of computeStats.',
 whyNot:{0:'It is in def(2).',2:'Nodes have uses too.',3:'Node 8 reads it.'}},

{id:'R1-N21',from:'new',sec:11,kind:'mcq',form:'Generated: du-paths and loops',src:'deck 6 s13',ansFrom:'ours',
 prompt:'<p>Which computeStats du-path requires a loop to run at least twice?</p>',
 o:['[2, 3, 4]','[1, 2, 3, 5]','[4, 3, 5]','[7, 6, 7]'],a:3,
 miss:{0:{why:'[2, 3, 4] enters the loop once.',tag:'du-loop-iterations'},1:{why:'[1, 2, 3, 5] expects the first loop not to be entered.',tag:'du-loop-iterations'},2:{why:'[4, 3, 5] needs one iteration: the body ran once, then the loop exits.',tag:'du-loop-iterations'}},
 why:'[7, 6, 7] goes from the body back to the body: a def in one iteration used in the next. [4, 3, 4] is the other one.',
 whyNot:{0:'One iteration.',1:'Zero iterations.',2:'One iteration.'}},

{id:'R1-N22',from:'new',sec:11,kind:'mcq',form:'Generated: switch CFG',src:'deck 6 s03; book 7.3.1',ansFrom:'ours',
 prompt:'<p>The CFG below is drawn for a switch on c with three cases, each ending in break. The programmer forgets the break in case \'N\' (node 2). How does the graph change?</p>',fig:rev_QF.sw,
 o:['Node 2 loses its edge to 5 and gets an edge to 3','Node 2 gets a self-loop','Nothing changes; breaks are not drawn','Node 1 gets a second edge to 5'],a:0,
 miss:{1:{why:'Without break, control falls through to the next case, not back to itself.',tag:'switch-fallthrough'},2:{why:'Breaks decide where control goes, so they shape the edges.',tag:'switch-fallthrough'},3:{why:'The switch node still branches to the cases; the change is after case N.',tag:'switch-fallthrough'}},
 why:'Java falls through to the next case, so the edge (2, 5) becomes (2, 3).',
 whyNot:{1:'Falls through.',2:'Edges change.',3:'Not at node 1.'}}
);
