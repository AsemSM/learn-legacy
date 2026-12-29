/* SWE 326 Chapter 1: Revision, from test design to data flow (decks 1 to 6 of the course).
   Two speeds: the concept sections (why test, RIPR, test cases, MDTD, criteria, testability, input space partitioning) are
   fast reading slides with the facts in right-side tables; the graph sections (paths, structural coverage, prime paths,
   touring, data flow, graphs for source code) show every procedure in full on the professor's graphs, drawn at his
   coordinates with the test-graph system. Slide ids are stable; never rename them. Plan: STORY.md. */
var LESSON={name:'Revision: from test design to data flow',
  sections:['Start','Why we test','Faults and RIPR','Test cases and MDTD','Criteria and subsumption','Testability','Input space partitioning',
    'Graphs and paths','Structural coverage','Prime paths and touring','Data flow','Graphs for source code'],
  keyPoints:[
   'Validation: are we building the right product? Verification: are we building the product right? Testing shows the presence of failures, never their absence.',
   'Fault: a flaw in code, design or requirements. Error: an incorrect internal state. Failure: observable incorrect behavior. A failure is seen only after reachability, infection, propagation and revealability (RIPR).',
   'A test case is test case values, prefix values, postfix values (verification and exit values) and expected results. A test set is a set of test cases.',
   'A criterion yields test requirements; T satisfies C when every tr in TR is met by at least one test. C1 subsumes C2 when every test set that satisfies C1 also satisfies C2.',
   'Input space partitioning: blocks must be complete and disjoint. Tests needed: ACoC the product of block counts, EC the largest, PW at least the two largest multiplied, BC 1 + sum(B - 1).',
   'NC: each reachable node. EC: each path of length up to 1. EPC: up to 2. PPC: each prime path, the simple paths that are not proper subparts of another simple path.',
   'Sidetrip: every edge of q in p in order. Detour: every node of q in p in order. PPC subsumes EC but not EPC when the graph has a self-loop.',
   'A du-path is simple and def-clear. ADC: at least one du-path per def. AUC: at least one per def-use pair. ADUPC: every du-path. PPC subsumes ADUPC, AUC subsumes EC.'],
  reading:'Introduction to Software Testing, 2nd edition: chapters 1 and 2, sections 3.1 and 3.2, chapter 5, chapter 6, sections 7.1 to 7.3'};

function rev_esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
/* table: head = ['A','B'], rows = [[html, html], ...] */
function rev_tab(head,rows,cls){return '<table class="plain rev-tab'+(cls?' '+cls:'')+'">'+(head?'<tr>'+head.map(function(h){return '<th>'+h+'</th>'}).join('')+'</tr>':'')+
  rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</table>'}
/* code block; hl = indexes of lines to mark */
function rev_code(lines,hl){return '<pre class="code rev-pre">'+lines.map(function(l,i){var t=rev_esc(l);return hl&&hl.indexOf(i)>=0?'<span class="hl">'+t+'</span>':t+(i<lines.length-1?'\n':'')}).join('')+'</pre>'}
function rev_cap(t){return '<p class="muted rev-cap">'+t+'</p>'}

var rev_SQUARE=['int square (int x) {','  if (x == 0)','    return 0;','  else','    return x*2;    // fault','}','int add (int a, int b) {','  return a+b;','}',
  '// r1 = add (a, b);  r2 = square (x);','// the program uses the larger of r1 and r2'];
var rev_INDEXOF=['/* Return index of element n at the','   first position it appears,','   -1 if it is not present */','public int indexOf (Array arr, Element n)','{',
  '  for (int i=0; i < arr.size(); i++)','    if (arr.get(i).equals(n))','      return i;','  return -1;','}'];

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 326 · Chapter 1',h:'Revision: how a tester chooses tests and knows when to stop',hero:true,
 idea:'<p>Even a method that averages three integers has more possible inputs than anyone could run. Every tester therefore faces two questions: <b>which inputs do I choose</b>, and <b>when do I have enough?</b> This chapter retells the first half of the course as one answer.</p>'+
  '<p>It runs at two speeds. The first six sections are fast: why we test, how a fault becomes a failure, what a test case holds, criteria and subsumption, testability, and input space partitioning. Their facts sit in tables, ready for multiple-choice questions.</p>'+
  '<p>The last five slow down. Graphs, prime paths, touring, data flow and control flow graphs come back in later chapters on call graphs, state machines and activity graphs, so each one is done in full.</p>',
 b:rev_tab(['Section','What you will be able to do'],[
   ['Why we test','Name the test level for each development activity; tell validation from verification'],
   ['Faults and RIPR','Say whether a test reaches, infects, propagates and reveals'],
   ['Test cases and MDTD','Name every part of a test case and every test task'],
   ['Criteria and subsumption','Read a coverage definition; tell minimal from minimum'],
   ['Testability','Name the factors and the designs that help'],
   ['Input space partitioning','Check a partition; count tests for each criterion'],
   ['Graphs to source code','List TRs, prime paths and du-paths; build a CFG and tour it']]),
 key:'Two questions run through everything: which tests, and how many are enough.'},

/* ===================== 1 Why we test ===================== */
{id:'why-test',s:1,t:'Why we test',h:'Software failures cost lives and money, and late faults cost most',
 idea:'<p>Faulty software kills people. The <b>Therac-25</b> radiation therapy machine (1982) had a race condition that sometimes gave doses up to 250 times higher than normal; at least three patients died. The <b>Ariane 5</b> rocket (1996) exploded 37 seconds after liftoff because of an unhandled floating-point conversion. Its guidance system had worked on Ariane 4, whose flight plan never triggered the bug, so it was reused without testing.</p>'+
  '<p>Faults also cost more the longer they hide. Most <b>appear</b> in design and implementation, yet many are only <b>detected</b> in system testing, where a fix costs ten times as much (right). The cost of not testing is far higher than the cost of testing.</p>',
 b:rev_tab(['Phase where a fault is found and fixed','Relative cost'],[
   ['Requirements, design, unit testing','1 unit'],['Integration testing','5 units'],['System testing','10 units'],['After deployment','50 units']])+
  rev_cap('Faults appeared: about 10% in requirements, 40% in design, 50% in implementation. Detected: only about 5% in requirements, over 35% in system testing.'),
 key:'Therac-25: race condition. Ariane 5: unhandled conversion, reused untested. Late faults cost most.'},

{id:'v-model',s:1,t:'Why we test',h:'What should be tested: a test level for every development activity',
 idea:'<p>Tests can be designed from requirements, design documents or code, so testing is not one step at the end. The <b>V model</b> pairs each development activity with the test level that checks its product; test design information flows across the V as soon as each activity ends.</p>'+
  '<p><b>Acceptance testing</b> checks the software against the requirements (the users\' needs) and <b>system testing</b> against the architectural design. <b>Integration testing</b> checks that the modules of a subsystem communicate correctly, <b>module testing</b> checks one class or file in isolation, and <b>unit testing</b> checks single methods. Each level hunts a different kind of fault. So what should be tested? Everything.</p>',
 b:'<div id="rev-vmodel"></div>',after:'rev_vmodel',
 key:'Requirements: acceptance. Architecture: system. Subsystem design: integration. Detailed design: module. Implementation: unit.'},

{id:'vv-beizer',s:1,t:'Why we test',h:'Validation, verification, and five levels of thinking about testing',
 idea:'<p><b>Validation</b>: are we building the right product? The software should do what the user really requires. <b>Verification</b>: are we building the product right? It should conform to its specification. If a spec forgets that users want the front lights controlled on their own, the lights pass verification yet fail validation: validation exposes flaws in specifications.</p>'+
  '<p>Beizer ranked ways of thinking about testing in five levels (right). Level 2 has no stopping rule, because correctness cannot be shown: testing shows only the <b>presence</b> of failures, not their absence, and finding all failures is <b>undecidable</b>. Level 3 sets testers against developers; level 4 accepts that some risk always remains and works to reduce it.</p>',
 b:rev_tab(['Level','Testing is ...'],[
   ['1','no different from debugging'],['2','to show correctness'],['3','to show that the software does not work'],
   ['4','not to prove anything specific, but to reduce the risk of using the software'],['5','a mental discipline that helps all IT professionals develop higher quality software']])+
  rev_cap('Some texts number the same levels 0 to 4; the order is what matters.'),
 key:'Validation: the right product. Verification: the product right. Testing shows the presence of failures, never their absence.'},

/* ===================== 2 Faults and RIPR ===================== */
{id:'fault-error-failure',s:2,t:'Faults and RIPR',h:'Fault, error, failure',
 idea:'<p>A <b>fault</b> (defect, bug) is a flaw in the software\'s code, design or requirements that may cause incorrect behavior. It is static: it sits in the text whether or not anything runs. A <b>software error</b> is an incorrect internal state that is the manifestation of some fault. A <b>failure</b> is the observable incorrect behavior of the software when a fault is executed.</p>'+
  '<p>The <b>state</b> is the value of every live variable plus the <b>program counter</b>, the next statement to run. A state is in error once it differs from what a correct program would hold.</p>'+
  '<p>Does every input that runs a fault cause a failure? And from a failure, how do we find the fault? That search is <b>debugging</b>; testing only runs the software and watches.</p>',
 b:rev_tab(['Word','Where it lives','In the example on the next screen'],[
   ['Fault','In the text of the program','<code>return x*2;</code> where <code>x*x</code> was meant'],
   ['Error','In the running state','<code>square</code> returns 6 for x = 3; the correct state holds 9'],
   ['Failure','In what the outside world sees','The program reports 6 instead of 9']]),
 key:'Fault: a static flaw. Error: an incorrect internal state. Failure: observable incorrect behavior.'},

{id:'ripr-walk',s:2,t:'Faults and RIPR',h:'Four inputs, four places a fault can hide: the RIPR model',
 idea:'<p>The program on the right adds a and b, squares x, and uses the larger result. <code>square</code> has a fault: <code>x*2</code> instead of <code>x*x</code>. Try each input.</p>'+
  '<p>With x = 0 the faulty line never runs. With x = 2 it runs, but x*2 and x*x are both 4, so the state stays correct. With x = 3, a = b = 10, the state is wrong (6, not 9), but r1 = 20 is larger either way, so the output is right. With x = 3, a = b = 2, the wrong 6 beats r1 = 4 and the output is wrong.</p>'+
  '<p>Each input stops at one condition of the <b>RIPR model</b>. A failure is observed only if a test <b>reaches</b> the fault, the state is <b>infected</b>, the error <b>propagates</b> to the output, and the tester <b>reveals</b> it by checking that part of the output.</p>',
 b:'<div id="rev-ripr"></div>',after:'rev_ripr',
 key:'Reachability, Infection, Propagation, Revealability: all four before a fault shows as a failure.'},

{id:'check-ripr',s:2,t:'Check · RIPR',h:'Which condition failed?',
 q:'<p>For the square/add program, a test uses x = 5, a = 20, b = 10. <code>square</code> returns 10 where 25 is correct, and the program prints 30, which is the right answer. Which RIPR condition does this test fail?</p>',
 o:['Reachability: the faulty line never runs for this input','Infection: the state stays correct after the faulty line','Propagation: the wrong value never reaches the output','Revealability: the tester checks the wrong part of the output'],a:2,
 why:'The faulty line runs (reached) and returns 10 instead of 25 (infected). But r1 = 30 is larger than both 10 and 25, so the output is 30 either way: the error does not propagate.',
 miss:{0:{why:'That expects the fault to be skipped. Only x = 0 takes the other branch; x = 5 runs <code>return x*2</code>.',tag:'ripr-reach'},1:{why:'That reads a correct output as a correct state. Right after the faulty line r2 is 10, not 25, so the state is infected.',tag:'ripr-error-vs-failure'},3:{why:'That blames the observer. Nothing is wrong in the output for any tester to see, so revealability never comes into play.',tag:'ripr-reveal'}},
 whyNot:{0:'x is not 0, so the faulty line runs.',1:'r2 holds 10 where the correct program holds 25: that is an error state.',3:'The output is correct, so there is nothing to reveal.'},
 hint:'Compare what the correct program would print with what this one prints.'},

/* ===================== 3 Test cases and MDTD ===================== */
{id:'test-case-parts',s:3,t:'Test cases and MDTD',h:'A test case is more than input values',
 idea:'<p>A <b>test case</b> is a multipart artifact. Its core is the <b>test case values</b>, the inputs the test is designed around, and the <b>expected results</b>, what a correct program produces. A <b>test oracle</b> uses the expected results to decide pass or fail.</p>'+
  '<p><b>Prefix values</b> put the software into the right state to receive the test case values. <b>Postfix values</b> are sent afterwards: <b>verification values</b> to see the results, and <b>exit values</b> to terminate the program or return it to a stable state.</p>'+
  '<p>Each part serves one RIPR condition. To test a cart\'s shipping estimate, the prefix builds a cart for a preferred customer, the values pick overnight shipping, the postfix asks for the total, and the expected result reveals any difference.</p>',
 b:rev_tab(['Part','What it is','Serves'],[
   ['Prefix values','Inputs that put the software in the right state','Reachability'],
   ['Test case values','The inputs the test is designed around','Infection'],
   ['Postfix values','Verification values, then exit values','Propagation'],
   ['Expected results','What a correct program produces','Revealability']])+
  rev_tab(['Term','Meaning'],[
   ['Test case','Test case values, prefix values, postfix values and expected results for one complete run and evaluation'],
   ['Test set','A set of test cases'],
   ['Executable test script','A test case prepared to run automatically and produce a report']]),
 key:'Prefix: reach. Test case values: infect. Postfix (verification, exit): propagate. Expected results: reveal.'},

{id:'mdtd-tasks',s:3,t:'Test cases and MDTD',h:'Who designs the tests: four tasks and two ways to design',
 idea:'<p>Tests can be designed from the inside or the outside. <b>White-box testing</b> uses knowledge of the program\'s internals: branches, loops, internal state. <b>Black-box testing</b> treats the program as a box and works from its specification and requirements. <b>Grey-box testing</b> sits between, for example designing from design documents.</p>'+
  '<p>Building tests splits into four tasks, each needing different skills. <b>Test design</b> creates the input values, either <b>criteria-based</b> (values that satisfy a coverage criterion; technical and mathematical) or <b>human-based</b> (values from domain knowledge and testing experience). <b>Test automation</b> embeds the values into executable scripts. <b>Test execution</b> runs them and records the results. <b>Test evaluation</b> judges the results and reports to developers.</p>'+
  '<p>One criteria-based designer can supply many automators, executors and evaluators, which is why the tasks are kept apart.</p>',
 b:rev_tab(['Task','What it produces','Needs'],[
   ['Test design (criteria-based)','Values that meet a criterion','Discrete math, programming, testing'],
   ['Test design (human-based)','Values from domain knowledge','Knowledge of the domain and of users'],
   ['Test automation','Executable test scripts','Programming'],
   ['Test execution','Recorded test results','Care; little technical background'],
   ['Test evaluation','Pass or fail, reports to developers','Domain, testing, psychology']]),
 key:'Four test tasks: design (criteria-based or human-based), automation, execution, evaluation.'},

{id:'mdtd-flow',s:3,t:'Test cases and MDTD',h:'Model-driven test design: from a software artifact to pass or fail',
 idea:'<p><b>Model-driven test design</b> (MDTD) moves test design up to a mathematical model. Follow the figure: <b>analysis</b> turns an artifact into a model; a <b>criterion</b> yields test requirements; they are <b>refined</b> into test specs; we <b>generate</b> input values and add prefix, postfix and expected values to get test cases; then we <b>automate</b>, <b>execute</b> and <b>evaluate</b>.</p>'+
  '<p>The top half is the <b>design abstraction level</b>, the bottom the <b>implementation abstraction level</b>. Human-based design reaches the requirements without a model.</p>'+
  '<p>For <code>indexOf</code> the model is a control flow graph, with a node per group of statements and an edge per branch: edges (1,2), (2,3), (3,2), (3,4), (2,5), initial node 1, final nodes 4 and 5. Test paths [1, 2, 3, 2, 5] and [1, 2, 3, 2, 3, 4] cover every edge; values come last.</p>',
 b:'<div id="rev-mdtd"></div>',after:'rev_mdtd',
 key:'Artifact, model, requirements, specs, values, test cases, scripts, results, pass or fail.'},

/* ===================== 4 Criteria and subsumption ===================== */
{id:'criteria-structures',s:4,t:'Criteria and subsumption',h:'Test requirements, criteria, and the four structures',
 idea:'<p>How do we measure whether tests covered a program? The whole input space is too big. Covering every node or edge of a control flow graph, every logical expression, or every rule of an input grammar are all possible measures, each with blind spots.</p>'+
  '<p>Two words make any measure precise. A <b>test requirement</b> is a specific thing that must be satisfied or covered during testing, such as "execute statement 42". A <b>test criterion</b> is a collection of rules and a process that define test requirements; TR is the set a criterion produces on one artifact.</p>'+
  '<p>Researchers have defined dozens of criteria, but they all sit on four kinds of structure (right).</p>',
 b:rev_tab(['Structure','An example from the slides'],[
   ['Input domain characterization','A: {0, 1, &gt;1}, B: {600, 700, 800}, C: {swe, cs, isa, infs}'],
   ['Graphs','Nodes and edges of a control flow graph'],
   ['Logical expressions','(not X or not Y) and A and B'],
   ['Syntactic structures','Stream ::= action*, action ::= actG | actB']]),
 key:'Test requirement: what must be covered. Criterion: the rules that define TR.'},

{id:'coverage-subsumption',s:4,t:'Criteria and subsumption',h:'Coverage, infeasible requirements, subsumption, minimal and minimum',
 idea:'<p><b>Coverage</b>: given the TR of criterion C, a test set T satisfies C if and only if for every test requirement tr in TR, at least one test t in T satisfies tr. The <b>coverage level</b> is the number of satisfied requirements over the size of TR. Some requirements are <b>infeasible</b> (dead code); deciding feasibility is undecidable for most criteria, so 100% coverage is impossible in practice.</p>'+
  '<p>C1 <b>subsumes</b> C2 if and only if every set of test cases that satisfies C1 also satisfies C2. Covering every branch covers every statement, so branch coverage subsumes statement coverage.</p>'+
  '<p>A satisfying test set is <b>minimal</b> if removing any single test breaks coverage, and <b>minimum</b> if no smaller test set satisfies TR at all.</p>',
 b:rev_tab(['If C1 subsumes C2 and ...','Then'],[
   ['T1 satisfies C1','T1 also satisfies C2 (that is the definition)'],
   ['T2 satisfies C2','T2 need not satisfy C1'],
   ['T2 reveals a fault','T1 need not reveal it: subsumption compares requirements, not fault finding']]),
 key:'Satisfy C: every tr met by at least one test. Minimal: no test can go. Minimum: no smaller set exists.'},

{id:'check-minimal',s:4,t:'Check · Minimal or minimum',h:'Which word fits?',
 q:'<p>TR = {a, b, c}. T = {t1, t2} where t1 meets a and b, and t2 meets b and c. Some other single test t3 would meet a, b and c. Which statement is true?</p>',
 o:['T is minimal and minimum, since dropping either test breaks coverage','T is minimal but not minimum, since a one-test set exists','T is minimum but not minimal, since t3 shows T is too big','T is neither, since b is met by both of its tests'],a:1,
 why:'Dropping t1 loses a and dropping t2 loses c, so no single test can go: T is minimal. But {t3} satisfies TR with one test, so T is not minimum.',
 miss:{0:{why:'That treats "no test can be dropped" as "no smaller set exists". Minimal looks inside T; minimum compares with every possible set.',tag:'minimal-vs-minimum'},2:{why:'That swaps the two words. A set that is minimum is always minimal; the reverse is not true.',tag:'minimal-vs-minimum'},3:{why:'That counts overlap as redundancy. Overlap on b is allowed; minimal only asks whether a whole test can go.',tag:'minimal-overlap'}},
 whyNot:{0:'{t3} is smaller and satisfies TR, so T is not minimum.',2:'A minimum set is always minimal, so this combination cannot happen.',3:'No single test can be removed, so T is minimal.'},
 hint:'Minimal: can a test be dropped? Minimum: is there any smaller set?'},

/* ===================== 5 Testability ===================== */
{id:'testability',s:5,t:'Testability',h:'Testability: how easily testing can reveal a fault',
 idea:'<p><b>Testability</b> is the degree to which a system or component makes it easy to set test criteria and to run tests that check them. "If it\'s hard to test, it\'s probably hard to maintain." Two problems decide most of it.</p>'+
  '<p><b>Observability</b>: how easy it is to observe a program\'s behavior, its outputs and its effects on the environment and other components. <b>Controllability</b>: how easy it is to give it the inputs it needs, in values, operations and behaviors. Embedded software scores low on both: no human-readable output, and inputs from sensors that may be hard or dangerous to drive. Simulation software that bypasses the hardware is the usual fix.</p>'+
  '<p>The table adds three more factors.</p>',
 b:rev_tab(['Factor','The question it asks','Example'],[
   ['Observability','Can you see what the system is doing internally?','Logging, metrics, meaningful error messages'],
   ['Controllability','Can you control the state of the system easily?','APIs for setup and teardown, mockable dependencies'],
   ['Decomposability','Can you isolate components for testing?','Modular design, separation of concerns'],
   ['Stability','Does the software change often in ways that break tests?','Brittle tests vs resilient tests'],
   ['Understandability','Can testers understand how the system works?','Documentation, clear code, consistent naming']]),
 key:'Testability factors: observability, controllability, decomposability, stability, understandability.'},

{id:'testable-design',s:5,t:'Testability',h:'Designing testable software, and what it costs',
 idea:'<p>Four design habits raise testability. <b>Dependency injection</b> passes a class its dependencies instead of hardcoding them: a class that creates its own database connection is hard to test, while one that receives it can be given a mock database. <b>Separation of concerns</b> divides the system into parts with clear jobs (GUI, logic, data layer), each testable alone. <b>Interfaces and contracts</b>: program to <code>IPaymentGateway</code>, not <code>StripePaymentGateway</code>, so a stub can stand in. <b>Low coupling</b> (few dependencies, so changes do not cascade) with <b>high cohesion</b> (each module does one thing well): split a <code>UserService</code> that handles auth, profile, logging and the database into <code>AuthService</code>, <code>ProfileService</code> and <code>AuditLogger</code>.</p>'+
  '<p>None of this is free. The table lists the challenges and the trade-offs.</p>',
 b:rev_tab(['Challenge','Why'],[
   ['Cost vs benefit','Extra effort up front; the return is not visible in the short term'],
   ['Existing codebases','Often lack modularity; refactoring may cost more than it returns'],
   ['Time pressure','Testability may be sacrificed for speed to market']])+
  rev_tab(['Trade-off','The tension'],[
   ['Testability vs performance','Extra logging or instrumentation can slow the system'],
   ['Testability vs security','Exposing internal state for tests may widen the attack surface'],
   ['Testability vs complexity','Too many testing hooks or layers overcomplicate the design'],
   ['Granularity of tests','Fine-grained tests find more defects but cost more to maintain']]),
 key:'Dependency injection, separation of concerns, interfaces, low coupling with high cohesion. Trade-offs: performance, security, complexity, granularity.'},

/* ===================== 6 Input space partitioning ===================== */
{id:'isp-partitions',s:6,t:'Input space partitioning',h:'Characteristics, partitions and blocks',
 idea:'<p>All testing chooses elements from the input space. <b>Input space partitioning</b>, the first criterion family, uses no knowledge of the implementation. A <b>characteristic</b> is a property of the input that matters for testing: x for <code>sqrt(x)</code>, or a username\'s length for a login form.</p>'+
  '<p>Each <b>partition</b> is based on one characteristic and splits the domain into <b>blocks</b> that must be <b>complete</b> (they cover the domain) and <b>disjoint</b> (no input sits in two blocks). A test picks one value per block.</p>'+
  '<p>For a program that reports whether a file is sorted ascending, descending or arbitrarily, those three blocks fail: a file of length 0 or 1 is in all three. The fix gives each characteristic one property (right).</p>',
 b:rev_tab(['Partition','Blocks','Problem'],[
   ['Order of the file','Ascending; descending; arbitrary','A file of length 0 or 1 is in all three blocks'],
   ['Sorted ascending','True (includes length 0 or 1); false','Complete and disjoint'],
   ['Sorted descending','True (includes length 0 or 1); false','Complete and disjoint']])+
  rev_cap('Disjoint: b<sub>i</sub> ∩ b<sub>j</sub> = ∅ for i ≠ j. Complete: the union of all blocks in B<sub>q</sub> is the domain D.'),
 key:'One characteristic per partition; blocks complete and disjoint; one value per block.'},

{id:'idm-steps',s:6,t:'Input space partitioning',h:'The input domain model in five steps, two ways',
 idea:'<p>An <b>input domain model</b> (IDM) groups inputs that should behave the same way for a chosen functionality. Building one takes five steps: (1) identify the testable functions; (2) find all the parameters, including state variables, files and databases; (3) model the domain as characteristics, each partitioned into blocks of values; (4) apply a criterion to choose combinations of blocks; (5) refine the combinations into test inputs.</p>'+
  '<p>Step 3 can be done two ways. The <b>interface-based</b> approach takes characteristics straight from each parameter: simple, partly automatable, but blind to relationships among parameters. The <b>functionality-based</b> approach takes them from the behavior: harder to design, but it can use relationships such as transferAmount ≤ balance, may give better or fewer tests, and can start from the requirements. Either way, characteristics come from the input domain, not the source code.</p>',
 b:rev_tab(['findElement (list, element)','Characteristics and blocks'],[
   ['Interface-based','element is null (true, false); list is empty (true, false)'],
   ['Functionality-based','occurrences of element in list (0, 1, &gt;1); element first in list (true, false); element last in list (true, false)']])+
  rev_tab(['Ways to find blocks'],[['Valid and invalid values (a string for an integer input)'],['Sub-partition a block (negative and positive)'],['Boundaries (array sizes)'],['Normal use values'],['Enumerated types (student, staff, faculty)'],['Then check completeness and disjointness']]),
 key:'Five steps: functions, parameters, model (characteristics and blocks), criterion, refine to inputs. Interface-based: per parameter. Functionality-based: per behavior.'},

{id:'idm-triang',s:6,t:'Input space partitioning',h:'Checking an IDM: the triangle classifier',
 idea:'<p><code>triang (Side1, Side2, Side3)</code> returns Scalene, Isosceles, Equilateral or Invalid. An interface-based IDM takes each side\'s relation to 0: less than, equal to, greater than. That partitions the integers soundly, and all combinations give 3 × 3 × 3 = 27 tests. A four-block version (&lt; 0, = 0, = 1, &gt; 1) breaks once the sides are doubles: 0.5 fits no block.</p>'+
  '<p>A functionality-based IDM uses the geometric class. Every equilateral triangle is also isosceles, so the blocks overlap until the second becomes "isosceles, not equilateral". Values (4, 5, 6), (3, 3, 4), (3, 3, 3), (3, 4, 8) then cover the four blocks.</p>'+
  '<p>Big programs often use several small IDMs, which may overlap.</p>',
 b:rev_tab(['IDM','Blocks per characteristic','Verdict'],[
   ['Relation of each side to 0 (int)','&lt; 0, = 0, &gt; 0','Complete and disjoint; ACoC 27 tests'],
   ['Each side, four blocks (double)','&lt; 0, = 0, = 1, &gt; 1','Incomplete: values between 0 and 1'],
   ['Geometric classification','scalene, isosceles, equilateral, invalid','Not disjoint: equilateral is isosceles'],
   ['Fixed classification','scalene, isosceles not equilateral, equilateral, invalid','Values (4,5,6), (3,3,4), (3,3,3), (3,4,8)'],
   ['Four characteristics','Scalene, Isosceles, Equilateral, Valid: each true or false','Another valid design']]),
 key:'Check every IDM: doubles between 0 and 1, and equilateral inside isosceles, are the classic slips.'},

{id:'idm-fixes',s:6,t:'Input space partitioning',h:'Three IDMs with mistakes, and their fixes',
 idea:'<p>Practice spotting the two failures on three specifications. <code>setTemperature (Mode mode, int targetTemp, boolean humidityOverride)</code> accepts targetTemp between 45 and 90 and modes HEAT, COOL, OFF. A first IDM forgot OFF, let 70 sit in two blocks, and had no block for invalid temperatures.</p>'+
  '<p><code>calculateFare (basePrice, age, travelDate)</code> gives students aged 16 to 25 a 20% discount, never on BLACKOUT dates. A timing characteristic with blocks "any date" and "blackout dates" overlaps, since a blackout date is also any date.</p>'+
  '<p><code>validateParking (permitCode, currentHour)</code> takes hours 0 to 23; the RED zone is closed 16:00 to 18:00. Blocks 0 ≤ hour &lt; 16, 16 &lt; hour ≤ 18, 18 &lt; hour ≤ 23 leave out hour 16 and every invalid hour.</p>',
 b:rev_tab(['Function','Mistake','Fixed blocks'],[
   ['setTemperature','OFF missing; 70 in two blocks; no invalid temperatures','mode: HEAT, COOL, OFF; targetTemp: &lt;45, [45, 90], &gt;90; humidity: true, false'],
   ['calculateFare','"Any date" overlaps "blackout dates"','age: 0-15, 16-25, 26+; timing: non-blackout, blackout'],
   ['validateParking','Hour 16 and invalid hours fit no block','zone: RED-, BLUE-, anything else; hour: &lt;0, 0≤h&lt;16, 16≤h≤18, 18&lt;h≤23, &gt;23']]),
 key:'Missing values break completeness; shared values break disjointness. Include invalid blocks and check each boundary lands in exactly one block.'},

{id:'isp-criteria',s:6,t:'Input space partitioning',h:'Step 4: choosing combinations of blocks',
 idea:'<p>A criterion decides which combinations of blocks become tests. Write B<sub>i</sub> for the number of blocks of characteristic i.</p>'+
  '<p><b>All Combinations (ACoC)</b>: all combinations of blocks from all characteristics must be used; tests = the product of the B<sub>i</sub>. <b>Each Choice (EC)</b>: one value from each block for each characteristic must be used in at least one test case; at least max B<sub>i</sub> tests, cheap but blind to interactions. <b>Pair-Wise (PW)</b>: a value from each block for each characteristic must be combined with a value from every block for each other characteristic; at least the two largest B<sub>i</sub> multiplied.</p>'+
  '<p>For [A, B], [J, K], [Y, Z]: ACoC needs 8 tests, EC 2. There are C(3, 2) × 2² = 12 pairs and a test covers 3, so PW needs 4.</p>',
 b:'<div id="rev-pairs"></div>'+rev_cap('For 61 parameters (29 with 2 values, 17 with 3, 15 with 4), all combinations are 7.4 × 10<sup>25</sup> tests and pair-wise at least 4 × 4 = 16; choosing a minimum pair-wise set is NP-hard. Each Choice is also written ECC: it is not Edge Coverage.'),after:'rev_pairs',
 key:'ACoC: the product. EC: at least the largest. PW: at least the two largest multiplied.'},

{id:'isp-base-choice',s:6,t:'Input space partitioning',h:'t-wise, base choice, and counting on one IDM',
 idea:'<p><b>t-Wise (TW)</b> combines a value from each block for each group of t characteristics: at least (max B<sub>i</sub>)<sup>t</sup> tests when all characteristics have the same size. With t = Q, the number of characteristics, it is all combinations; it is expensive and its benefits are unclear.</p>'+
  '<p><b>Base Choice (BC)</b> uses domain knowledge: a base choice block is chosen for each characteristic, and the base test uses them all. Each further test holds all but one base choice constant and uses a non-base choice of the remaining characteristic: 1 + Σ(B<sub>i</sub> − 1) tests. <b>Multiple Base Choice (MBC)</b> allows several base choices: M + Σ M(B<sub>i</sub> − m<sub>i</sub>), an upper bound, since tests can repeat.</p>'+
  '<p>Switch the criterion on the right and watch the count.</p>',
 b:'<div id="rev-isp"></div>',after:'rev_isp',
 key:'BC: 1 + Σ(B − 1). MBC: M + Σ M(B − m). TW with t = Q is ACoC.'},

{id:'isp-constraints',s:6,t:'Input space partitioning',h:'Which criterion subsumes which, and step 5: constraints',
 idea:'<p>The figure shows subsumption among the combination criteria: All Combinations subsumes t-Wise and Multiple Base Choice; t-Wise subsumes Pair-Wise; Multiple Base Choice subsumes Base Choice; Pair-Wise and Base Choice both subsume Each Choice. Pair-Wise and Base Choice do not subsume each other.</p>'+
  '<p>Step 5 turns block combinations into inputs, and some combinations are infeasible: "less than zero" and "scalene" cannot hold together. These <b>constraints</b> are of two kinds: a block of one characteristic <b>cannot</b> be combined with a specific block of another, or it can <b>only</b> be combined with a specific block of another.</p>'+
  '<p>How to handle them depends on the criterion. For ACoC, PW and TW, drop the infeasible combinations. For BC and MBC, change a value to another non-base choice until the combination is feasible.</p>',
 b:'<div id="rev-ispsub"></div>',after:'rev_ispsub',
 key:'Constraints: ACoC, PW and TW drop infeasible combinations; BC and MBC change a non-base value.'},

{id:'check-isp',s:6,t:'Check · Counting tests',h:'How many tests?',
 q:'<p>An IDM has three characteristics with 4, 3 and 2 blocks. How many tests does Base Choice need?</p>',
 o:['7 tests: the base test plus one per non-base block','24 tests, one for each combination of blocks','12 tests: the two largest block counts multiplied','4 tests: one per block of the largest characteristic'],a:0,
 why:'1 + (4 − 1) + (3 − 1) + (2 − 1) = 1 + 3 + 2 + 1 = 7.',
 miss:{1:{why:'That is All Combinations, 4 × 3 × 2. Base Choice varies one characteristic at a time.',tag:'isp-count-mixup'},2:{why:'That is the Pair-Wise lower bound. Base Choice does not combine pairs.',tag:'isp-count-mixup'},3:{why:'That is the Each Choice minimum. Base Choice needs a separate test for every non-base block.',tag:'isp-count-mixup'}},
 whyNot:{1:'24 is the All Combinations count.',2:'12 is the Pair-Wise lower bound.',3:'4 is the Each Choice minimum.'},
 hint:'One base test, then one test for each block that is not a base choice.'}
);

var rev_STATS=['public static void computeStats (int [ ] numbers)','{','  int length = numbers.length;','  double med, var, sd, mean, sum, varsum;','','  sum = 0;',
  '  for (int i = 0; i < length; i++)','  {','    sum += numbers [ i ];','  }','  med   = numbers [ length / 2 ];','  mean = sum / (double) length;','  varsum = 0;',
  '  for (int i = 0; i < length; i++)','  {','    varsum = varsum + ((numbers [ i ] - mean) * (numbers [ i ] - mean));','  }','  var = varsum / ( length - 1.0 );','  sd  = Math.sqrt ( var );',
  '  System.out.println ("length: " + length);','  System.out.println ("mean: " + mean);','  System.out.println ("median: " + med);','  System.out.println ("variance: " + var);','  System.out.println ("standard deviation: " + sd);','}'];
var rev_WX=['w = x;            // node 1','if (m > 0)','{','   w++;           // node 2','}','else','{','   w = 2*w;       // node 3','}',
  '// node 4 (no executable statement)','if (y <= 10)','{','   x = 5*y;       // node 5','}','else','{','   x = 3*y+5;     // node 6','}','z = w + x;        // node 7'];

S.push(
/* ===================== 7 Graphs and paths ===================== */
{id:'graph-def',s:7,t:'Graphs and paths',h:'What a graph is, and when it is not a valid one',
 idea:'<p>Graphs are the most commonly used abstraction for testing. They come from control flow graphs of code, from design structure, from finite state machines and statecharts, and from use cases, and tests usually aim to cover the graph in some way.</p>'+
  '<p>A graph has four parts: a set N of nodes, not empty; a set N<sub>0</sub> of <b>initial nodes</b>, not empty; a set N<sub>f</sub> of <b>final nodes</b>, not empty; and a set E of edges, each from one node to another, written (n<sub>i</sub>, n<sub>j</sub>), where n<sub>i</sub> is the <b>predecessor</b> and n<sub>j</sub> the <b>successor</b>. An initial node has an arrow coming in from nowhere; a final node has a heavy border.</p>'+
  '<p>On the right, the first graph has one initial node and the second has three. The third has N<sub>0</sub> = { }: a test has nowhere to start, so it is not a valid graph for testing.</p>',
 b:'<div id="rev-g3"></div>',after:'rev_g3',
 key:'A graph: N, N0, Nf (none empty) and E. No initial node means no test can start.'},

{id:'paths-reach',s:7,t:'Graphs and paths',h:'Paths, length, subpaths and reach',
 idea:'<p>A <b>path</b> is a sequence of nodes [n<sub>1</sub>, n<sub>2</sub>, ..., n<sub>M</sub>] in which each pair of neighbours is an edge. Its <b>length</b> is the number of edges, so a single node is a path of length 0. A <b>subpath</b> of p is a run of consecutive nodes taken from p.</p>'+
  '<p>In this graph, [0, 3, 7], [1, 4, 8, 5, 1] and [2, 6, 9] are paths. [0, 7] is not: no edge joins 0 to 7.</p>'+
  '<p><b>Reach(n)</b> is the part of the graph that can be reached from n. Reach(0) = {0, 3, 4, 7, 8, 5, 1, 9}; Reach({0, 2}) is the whole graph G; Reach([2, 6]) = {2, 6, 9}. This is <b>syntactic reach</b>: a path exists in the graph. <b>Semantic reach</b> is stronger: some test can actually execute that path.</p>',
 b:'<div id="rev-g10"></div>',after:'rev_g10',
 key:'Length = number of edges; one node is a path of length 0. Syntactic reach: a path exists. Semantic reach: a test runs it.'},

{id:'test-paths',s:7,t:'Graphs and paths',h:'Test paths, SESE graphs, visits and tours',
 idea:'<p>A <b>test path</b> is a path that starts at an initial node and ends at a final node. It stands for the execution of test cases: some test paths can be executed by many tests, and some by no test at all. When N<sub>0</sub> and N<sub>f</sub> each hold exactly one node, the graph is <b>SESE</b> (single-entry, single-exit), like the double diamond with its four test paths.</p>'+
  '<p>A test path p <b>visits</b> a node or edge that is in p, and <b>tours</b> a subpath q that is a subpath of p. [0, 1, 3, 4, 6] visits nodes 0, 1, 3, 4, 6 and edges (0, 1), (1, 3), (3, 4), (4, 6), and tours [0, 1, 3], [1, 3, 4, 6] and more.</p>'+
  '<p><b>path(t)</b> is the test path executed by test t, and <b>path(T)</b> the set for test set T. In deterministic software each test executes one and only one test path.</p>',
 b:'<div id="rev-gdd"></div>',after:'rev_gdd',
 key:'Test path: initial node to final node. Visit: a node or edge in p. Tour: q is a subpath of p.'},

/* ===================== 8 Structural coverage ===================== */
{id:'nc-ec',s:8,t:'Structural coverage',h:'Node coverage and edge coverage',
 idea:'<p>Graph criteria state their <b>test requirements</b> as properties of test paths. A set of tests T <b>satisfies</b> criterion C on a graph if and only if for every test requirement tr in TR, some test path in path(T) meets tr. <b>Structural</b> criteria use only nodes and edges; <b>data flow</b> criteria also need variables.</p>'+
  '<p><b>Node Coverage (NC)</b>: TR contains each reachable node in G. <b>Edge Coverage (EC)</b>: TR contains each reachable path of length up to 1, inclusive, in G.</p>'+
  '<p>On this graph, [0, 1, 2] visits every node, so it meets NC. It never takes the edge (0, 2), so EC also needs [0, 2]. Why "up to 1"? A graph with a single node has no edges; including length 0 makes EC still visit that node, so EC subsumes NC.</p>',
 b:'<div id="rev-gnc"></div>',after:'rev_gnc',
 key:'NC: each reachable node. EC: each reachable path of length up to 1, so nodes and edges.'},

{id:'structural-example',s:8,t:'Structural coverage',h:'Edge pairs, complete paths, specified paths',
 idea:'<p><b>Edge-Pair Coverage (EPC)</b>: TR contains each reachable path of length up to 2, inclusive, in G; "up to 2" covers graphs with fewer than two edges. <b>Complete Path Coverage (CPC)</b>: TR contains all paths in G. <b>Specified Path Coverage (SPC)</b>: TR contains a set S of test paths, where S is supplied as a parameter, such as usage scenarios from a customer.</p>'+
  '<p>The matrix lists each criterion\'s TR on this graph against test paths that meet it. NC has 7 TRs, EC 9 edges, EPC 11 edge pairs; EPC needs a test path that goes round the 4-5 loop twice to tour [5, 4, 5].</p>'+
  '<p>CPC would list [0, 1, 2, 4, 5, 4, 6], then [0, 1, 2, 4, 5, 4, 5, 4, 6], and so on without end: a loop gives infinitely many paths.</p>',
 b:'<div id="rev-gs18"></div>',after:'rev_gs18',
 key:'EPC: paths of length up to 2. CPC: all paths, impossible with a loop. SPC: a set of paths given as a parameter.'},

{id:'loops-prime',s:8,t:'Structural coverage',h:'Loops, simple paths and prime paths',
 idea:'<p>A loop makes CPC infeasible and SPC subjective, since its results vary with the tester. The fixes came in decades: execute cycles once (1970s), each loop exactly once (1980s), loops 0 times, once and more than once (1990s), and since the 2000s, prime paths.</p>'+
  '<p>A path from n<sub>i</sub> to n<sub>j</sub> is <b>simple</b> if no node appears more than once, except that the first and last nodes may be the same. It has no internal loops, though the whole path may be a loop. A <b>prime path</b> is a simple path that does not appear as a proper subpath of any other simple path.</p>'+
  '<p>This graph has 23 simple paths but only 8 prime paths. Six are the two loops through 3 and 0, each read from each of its three nodes; the other two, [1, 3, 0, 2] and [2, 3, 0, 1], cross from one loop to the other.</p>',
 b:'<div id="rev-gs20"></div>',after:'rev_gs20',
 key:'Simple: no node repeats, except first = last. Prime: a simple path that is not a proper subpath of another simple path.'},

/* ===================== 9 Prime paths and touring ===================== */
{id:'prime-method',s:9,t:'Prime paths and touring',h:'Finding prime paths: grow, mark, keep the maximal ones',
 idea:'<p>List the simple paths by length. Length 0 is every node, length 1 every edge. Each later length extends every unmarked path by each successor of its last node, unless that node is already in the path and is not the first.</p>'+
  '<p>Two marks stop a path. <b>!</b> means it cannot be extended: no successor of its last node can be added, like [6] or [2, 4, 5]. <b>*</b> means it is already a cycle, like [4, 5, 4]. A path with neither mark always grows, so it is never prime.</p>'+
  '<p>Step through the table. When nothing can grow, a marked path is prime if it cannot be extended at its start either: [2, 3, 6] ! is not, because [0, 2, 3, 6] contains it. This graph has 38 simple paths and 9 prime paths, which read as the 4-5 loop taken 0 times, once, and more than once.</p>',
 b:'<div id="rev-gstep"></div>',after:'rev_gstep',
 key:'Grow by length; ! = cannot extend, * = cycle; prime = marked and not extendable at the start either.'},

{id:'prime-test-paths',s:9,t:'Prime paths and touring',h:'Prime path coverage, and test paths to tour it',
 idea:'<p><b>Prime Path Coverage (PPC)</b>: TR contains each prime path in G. It is simple, elegant and finite, and it requires loops to be executed as well as skipped.</p>'+
  '<p>To build test paths by hand, take the longest prime path not yet toured and extend it back to an initial node and on to a final node. [0, 1, 2, 4, 5] becomes [0, 1, 2, 4, 5, 4, 6], which also tours [4, 5, 4] and [5, 4, 6]. Going round twice, [0, 2, 4, 5, 4, 5, 4, 6] adds [0, 2, 4, 5] and [5, 4, 5]. Each prime path left gets its own test path.</p>'+
  '<p>Six of the nine prime paths start at node 0, which has no incoming edge, so one test path can tour only one of them: six test paths is the minimum here. Remove any one in the matrix and a prime path drops.</p>',
 b:'<div id="rev-gppc"></div>',after:'rev_gppc',
 key:'PPC: each prime path. Extend the longest untoured prime path to an initial and a final node; repeat.'},

{id:'touring',s:9,t:'Prime paths and touring',h:'Touring with sidetrips and detours',
 idea:'<p>Prime paths have no internal loops, but a test path may be forced through one, for example a loop body that cannot be skipped. So touring is relaxed in two steps.</p>'+
  '<p>Test path p <b>tours</b> subpath q if q is a subpath of p. p tours q <b>with sidetrips</b> if and only if every edge in q is also in p in the same order: the tour may leave q, as long as it comes back to the same node. p tours q <b>with detours</b> if and only if every node in q is also in p in the same order: it may leave from n<sub>i</sub> and come back at a successor of n<sub>i</sub>, skipping an edge of q.</p>'+
  '<p>Take q = [0, 1, 2, 4, 5]. [0, 1, 2, 4, 5] tours it directly. [0, 1, 2, 3, 2, 4, 5] leaves at 2 and returns to 2: a sidetrip. [0, 1, 2, 3, 4, 5] never takes edge (2, 4): only a detour.</p>',
 b:'<div id="rev-gtour"></div>',after:'rev_gtour',
 key:'Sidetrip: every edge of q, in order (return to the same node). Detour: every node of q, in order (an edge is skipped).'},

{id:'ppc-epc',s:9,t:'Prime paths and touring',h:'Why PPC does not subsume EPC, and infeasible prime paths',
 idea:'<p>PPC tours every path of length 0 and 1, so it subsumes NC and EC. It does not always subsume EPC. Node 1 here has a self-loop, which creates the edge pairs [0, 1, 1], [1, 1, 1] and [1, 1, 2]. None of them is even a simple path, since node 1 repeats, so none is part of any prime path, and PPC can be met without touring them. If a graph has no self-loops, PPC subsumes EPC.</p>'+
  '<p>An infeasible prime path can also hide feasible simple paths inside it. The fix is to replace the infeasible prime path with the relevant feasible simple subpaths.</p>',
 b:'<div id="rev-gself"></div>',after:'rev_gself',
 key:'PPC subsumes NC and EC; it subsumes EPC only when there are no self-loops.'},

{id:'infeasible-touring',s:9,t:'Prime paths and touring',h:'Infeasible requirements, best effort touring, subsumption',
 idea:'<p>An <b>infeasible</b> test requirement cannot be satisfied: an unreachable statement (dead code), or a subpath that runs only if a contradiction holds, such as X &gt; 0 and X &lt; 0. Most criteria have some, and it is usually undecidable whether all TRs are feasible.</p>'+
  '<p>Without sidetrips, structural criteria have many more infeasible TRs; always allowing sidetrips weakens the criteria. The practical answer is <b>best effort touring</b>: satisfy as many TRs as possible without sidetrips, then allow sidetrips to try to satisfy the rest.</p>'+
  '<p>The chart collects the structural subsumptions. CPC subsumes PPC and EPC; PPC and EPC each subsume EC; EC subsumes NC.</p>',
 b:'<div id="rev-gsub1"></div>',after:'rev_gsub1',
 key:'Best effort touring: tour directly where possible, sidetrips only for what is left. CPC over PPC and EPC, both over EC, EC over NC.'},

{id:'check-tour',s:9,t:'Check · Touring',h:'Direct, sidetrip or detour?',
 q:'<p>In the touring graph (edges (0,1), (1,2), (2,3), (3,2), (2,4), (3,4), (4,5)), how does the test path [0, 1, 2, 3, 2, 3, 4, 5] tour the prime path [0, 1, 2, 4, 5]?</p>',
 o:['Directly, because it starts at 0 and ends at 5','With a sidetrip, because it leaves at 2 and comes back to 2','With a detour, because it never takes the edge (2, 4)','It does not tour it, because node 3 is not in the prime path'],a:2,
 why:'Nodes 0, 1, 2, 4, 5 appear in order, so it is a detour. The edge (2, 4) never appears: the path reaches 4 from 3. The trip 2, 3, 2 does come back to 2, but then 3, 4 skips the edge, so a sidetrip is not enough.',
 miss:{0:{why:'That checks only the end points. A direct tour needs [0, 1, 2, 4, 5] as one run of consecutive nodes.',tag:'tour-endpoints'},1:{why:'That stops at the first loop. After returning to 2 the path goes 3, 4, so the edge (2, 4) is still never taken.',tag:'sidetrip-vs-detour'},3:{why:'That forbids extra nodes. Sidetrips and detours exist exactly so that extra nodes are allowed.',tag:'tour-extra-nodes'}},
 whyNot:{0:'[0, 1, 2, 4, 5] is not a subpath of it.',1:'Every edge of q must appear; (2, 4) does not.',3:'Detours allow extra nodes as long as q\'s nodes appear in order.'},
 hint:'Look for the edge (2, 4) in the test path.'},

/* ===================== 10 Data flow ===================== */
{id:'defs-uses',s:10,t:'Data flow',h:'Definitions, uses and du-pairs',
 idea:'<p>Structural criteria ignore what the code computes. <b>Data flow</b> criteria check that values are created and then used correctly. A <b>definition</b> (def) is a location where a value for a variable is stored into memory; a <b>use</b> is a location where a variable\'s value is accessed. def(n) and use(n) are the sets of variables defined and used at node n; def(e) and use(e) do the same for an edge e.</p>'+
  '<p>Here node 1 runs X = 42, node 5 runs Z = X*2 and node 6 runs Z = X-8. So def(1) = {X}, def(5) = def(6) = {Z}, and use(5) = use(6) = {X}.</p>'+
  '<p>A <b>du-pair</b> is a pair of locations (l<sub>i</sub>, l<sub>j</sub>) such that a variable v is defined at l<sub>i</sub> and used at l<sub>j</sub>. X has two: (1, 5) and (1, 6).</p>',
 b:'<div id="rev-gx"></div>',after:'rev_gx',
 key:'Def: a value stored. Use: a value read. du-pair: a def of v at li and a use of v at lj.'},

{id:'def-clear',s:10,t:'Data flow',h:'Def-clear paths and du-paths, on patternIndex',
 idea:'<p>A def does not always reach a use: another def may overwrite the value first. A path from l<sub>i</sub> to l<sub>j</sub> is <b>def-clear</b> with respect to v if v is not given another value on any node or edge in between. If a def-clear path exists, the def of v at l<sub>i</sub> <b>reaches</b> the use at l<sub>j</sub>.</p>'+
  '<p>A <b>du-path</b> is a simple subpath that is def-clear with respect to v, from a def of v to a use of v. <b>du(n<sub>i</sub>, n<sub>j</sub>, v)</b>, a <b>def-pair set</b>, is the set of du-paths from n<sub>i</sub> to n<sub>j</sub>; <b>du(n<sub>i</sub>, v)</b>, a <b>def-path set</b>, is the set of du-paths that start at n<sub>i</sub>.</p>'+
  '<p>patternIndex searches a subject string for a pattern. isPat is set at node 5; [5, 6, 10, 3] is def-clear for it. [5, 6, 7, 8, 10, 3] is not, because node 8 sets isPat again.</p>',
 b:'<div id="rev-gpi"></div>',after:'rev_gpi',
 key:'Def-clear: no redefinition of v in between. du-path: simple and def-clear, from a def of v to a use of v.'},

{id:'du-sets',s:10,t:'Data flow',h:'du(10, iSub): one def, eight du-paths',
 idea:'<p>iSub is defined at node 10 by <code>iSub++</code>. That statement reads iSub before writing it, so iSub is in both def(10) and use(10). The constant NOTFOUND, by contrast, is used in node 2 right after its def in the same node: a <b>local</b> use that no def elsewhere can reach, so it is left out of use(2).</p>'+
  '<p>The def-path set du(10, iSub) holds eight du-paths, ending at every use the def reaches: [10, 3, 4], [10, 3, 4, 5], [10, 3, 4, 5, 6, 7, 8], [10, 3, 4, 5, 6, 7, 9], [10, 3, 4, 5, 6, 10], [10, 3, 4, 5, 6, 7, 8, 10], [10, 3, 4, 10] and [10, 3, 11]. All are simple.</p>'+
  '<p>Grouped by use they form def-pair sets: du(10, 4, iSub) = {[10, 3, 4]}, while du(10, 10, iSub) has three paths, one for each way back round the loop.</p>',
 b:'<div id="rev-gpi2"></div>',after:'rev_gpi2',
 key:'iSub++ is a use and a def. A use right after a def in the same node is local and not counted.'},

{id:'df-criteria',s:10,t:'Data flow',h:'All-defs, all-uses, all-du-paths',
 idea:'<p>A test path p <b>du-tours</b> subpath d with respect to v if p tours d and the part taken is def-clear for v; sidetrips may be used, as with earlier touring. Three criteria follow.</p>'+
  '<p><b>All-defs coverage (ADC)</b>: for each set of du-paths S = du(n, v), TR contains <b>at least one</b> path d in S: every def reaches some use. <b>All-uses coverage (AUC)</b>: for each set of du-paths to uses S = du(n<sub>i</sub>, n<sub>j</sub>, v), TR contains <b>at least one</b> path d in S: every def reaches every use. <b>All-du-paths coverage (ADUPC)</b>: for each set S = du(n<sub>i</sub>, n<sub>j</sub>, v), TR contains <b>every</b> path d in S.</p>'+
  '<p>For X here: one def, so ADC needs one path, [1, 2, 4, 5]. Two uses, so AUC needs two. Two du-paths reach each use, so ADUPC needs four.</p>',
 b:'<div id="rev-gxc"></div>',after:'rev_gxc',
 key:'ADC: one du-path per def. AUC: one du-path per def-use pair. ADUPC: every du-path.'},

{id:'df-subsumption',s:10,t:'Data flow',h:'Where data flow fits in subsumption',
 idea:'<p>AUC subsumes ADC: reaching every use reaches at least one. ADUPC subsumes AUC: taking every du-path to a use takes at least one. AUC also subsumes EC: each edge leaving a decision uses the decision\'s variables, so reaching every use takes every edge.</p>'+
  '<p>And PPC subsumes ADUPC, because every du-path is a simple path and so lies inside some prime path. Prime paths are also much easier to compute than data flow relations, which is why PPC is usually preferred over ADUPC.</p>'+
  '<p>These results assume that every use is preceded by a def, every def reaches at least one use, and each decision uses the same variables on every out-edge.</p>',
 b:'<div id="rev-gsub2"></div>',after:'rev_gsub2',
 key:'ADUPC over AUC over ADC; AUC over EC; PPC over ADUPC.'},

{id:'check-df',s:10,t:'Check · Data flow',h:'How many paths does each criterion need?',
 q:'<p>Variable y is defined only at node 1 and used at nodes 4 and 7. There are two du-paths from 1 to 4 and three from 1 to 7. How many du-paths must the TR of each criterion name?</p>',
 o:['ADC 2, AUC 2, ADUPC 5','ADC 1, AUC 2, ADUPC 2','ADC 1, AUC 5, ADUPC 5','ADC 1, AUC 2, ADUPC 5'],a:3,
 why:'One def: ADC needs one du-path from it. Two def-use pairs, (1, 4) and (1, 7): AUC needs one path for each. ADUPC needs all 2 + 3 = 5.',
 miss:{0:{why:'That gives all-defs one path per use. ADC asks for one path per def, whichever use it reaches.',tag:'adc-vs-auc'},2:{why:'That gives all-uses every path. AUC needs at least one path per def-use pair, not all of them.',tag:'auc-vs-adupc'},1:{why:'That gives all-du-paths one path per pair. ADUPC needs every du-path of every pair.',tag:'auc-vs-adupc'}},
 whyNot:{0:'ADC counts defs, and there is one def.',1:'ADUPC counts every du-path: five.',2:'AUC counts pairs: two.'},
 hint:'ADC counts defs, AUC counts def-use pairs, ADUPC counts du-paths.'},

/* ===================== 11 Graphs for source code ===================== */
{id:'cfg-basics',s:11,t:'Graphs for source code',h:'Control flow graphs for if, while and switch',
 idea:'<p>A <b>control flow graph</b> (CFG) models all executions of a method by describing its control structures. Nodes are statements or sequences of statements (basic blocks); edges are transfers of control. A <b>basic block</b> is a sequence of statements such that if the first one is executed, all of them are: no branches inside.</p>'+
  '<p>An if without an else has three nodes: the decision, the then block, and the node after. A test with x &lt; y visits all three, yet skips the edge from 1 to 3. A while loop gets its own decision node (2): the body returns to it, never to the initialization x = 0, which runs once. A switch is one node with an edge per case; each break jumps to the node after the switch, and a missing break adds an edge into the next case instead.</p>',
 b:'<div id="rev-gcfg"></div>',after:'rev_gcfg',
 key:'CFG nodes are basic blocks, edges transfers of control. A loop edge goes back to the test node, not the initialization.'},

{id:'stats-cfg',s:11,t:'Graphs for source code',h:'Building the CFG for computeStats',
 idea:'<p>computeStats prints the length, mean, median, variance and standard deviation of an array. Build its graph one group of statements at a time.</p>'+
  '<p>Node 1 holds everything before the first loop: the parameter numbers, length = numbers.length and sum = 0. The for header splits three ways: i = 0 is node 2, the test i &lt; length is node 3, and the body with i++ is node 4, which goes back to 3. When the test fails, node 5 holds med, mean, varsum = 0 and the second i = 0, which always run together. The second loop repeats the pattern with test 6 and body 7. Node 8 computes var and sd and prints.</p>'+
  '<p>The result: 8 nodes and 9 edges, with two loops, [3, 4, 3] and [6, 7, 6].</p>',
 b:'<div id="rev-gstats"></div>',after:'rev_gstats',
 key:'computeStats: 8 nodes, 9 edges. A for loop splits into init, test and body-with-increment nodes.'},

{id:'stats-structural',s:11,t:'Graphs for source code',h:'Edge, edge-pair and prime path TRs for computeStats',
 idea:'<p>With the CFG drawn, the structural TRs are mechanical. EC has the 9 edges, and one test path meets them all: [1, 2, 3, 4, 3, 5, 6, 7, 6, 8], each loop once. EPC has 12 edge pairs and needs three test paths: each loop once, both loops skipped, and each loop twice for [4, 3, 4] and [7, 6, 7].</p>'+
  '<p>PPC has 10 prime paths, toured by five test paths. Look at what they ask of the loops, though. Both loops run length times, so a path that enters one loop and skips the other, like [1, 2, 3, 4, 3, 5, 6, 8], cannot happen, and skipping both needs an empty array, where numbers[length / 2] fails. The TRs are mechanical; feasibility is not.</p>',
 b:'<div id="rev-gstats2"></div>',after:'rev_gstats2',
 key:'computeStats: EC 9 TRs (1 test path), EPC 12 (3), PPC 10 (5). Both loops run the same number of times.'},

{id:'stats-defs-uses',s:11,t:'Graphs for source code',h:'Defs, uses and du-pairs for computeStats',
 idea:'<p>For data flow, write on each node what it defines and uses, and on each decision edge the variables its test reads. Node 4, <code>sum += numbers[i]; i++</code>, uses and defines both sum and i. Node 5 uses numbers, length and sum, and defines med, mean, varsum and i. The test i &lt; length puts uses of {i, length} on the edges (3, 4), (3, 5), (6, 7) and (6, 8).</p>'+
  '<p>Node 8 defines var and sd and uses them in the same node, in the print. That use is local, so var and sd have no du-pair and no du-path to cover.</p>'+
  '<p class="muted">Some tables list (8, 8) for var and sd with "no path needed"; by the local-use rule it is not a du-pair at all.</p>'+
  '<p>Pairs follow per variable. length, defined at 1, pairs with nodes 5 and 8 and with the four decision edges: six du-pairs, written like (1, (3, 4)). Pick a variable on the right to see its pairs and du-paths.</p>',
 b:'<div id="rev-gstats3"></div>',after:'rev_gstats3',
 key:'Uses in a decision sit on its out-edges: (3,4), (3,5), (6,7), (6,8) use i and length.'},

{id:'stats-du',s:11,t:'Graphs for source code',h:'Twelve distinct du-paths, sorted by what the loops must do',
 idea:'<p>Each du-pair contributes its du-paths. sum, redefined in the loop, has the pair (4, 4) with du-path [4, 3, 4]: the def at 4 reaches its own use only by going round the loop once more.</p>'+
  '<p>Many variables share paths: [1, 2, 3, 4] serves numbers, sum and length alike. The table lists 32 du-paths, but only <b>12 are distinct</b>. They sort by what the loops must do: 4 expect a loop not to be entered, like [2, 3, 5]; 6 require at least one iteration, like [2, 3, 4]; and 2 require at least two, [4, 3, 4] and [7, 6, 7].</p>'+
  '<p class="muted">The figure of 38 sometimes given counts six pairs for i, such as (2, 7), that have no def-clear path, because node 5 sets i again.</p>',
 b:'<div id="rev-gstats4"></div>',after:'rev_gstats4',
 key:'12 distinct du-paths: 4 skip a loop, 6 need one iteration, 2 need two.'},

{id:'worked-wx',s:11,t:'Graphs for source code',h:'Worked example: from a code fragment to every du-path',
 idea:'<p>Here is the whole procedure on a fragment with two decisions, numbered by its comments.</p>'+
  '<p>The CFG: node 1 branches on m &gt; 0 to 2 or 3; both reach the empty join node 4; 4 branches on y &lt;= 10 to 5 or 6; both reach 7. <b>Defs of w</b>: 1, 2 and 3 (<code>w++</code> and <code>w = 2*w</code> both write w). <b>Uses of w</b>: 2, 3 and 7.</p>'+
  '<p>Is there a du-path for w from 1 to 7? No. Every path from 1 to 7 passes through 2 or 3, and both redefine w, so no path from 1 to 7 is def-clear.</p>'+
  '<p>The du-paths for w are [1, 2], [1, 3], [2, 4, 5, 7], [2, 4, 6, 7], [3, 4, 5, 7] and [3, 4, 6, 7]. x is defined at 5 and 6 and used at 7, giving [5, 7] and [6, 7]; its use at 1 comes from outside the fragment.</p>',
 b:'<div id="rev-gwx"></div>',after:'rev_gwx',
 key:'Draw the CFG, list defs and uses per node, then follow each def forward until v is redefined.'},

{id:'check-cfg',s:11,t:'Check · CFG',h:'Where does the loop edge go?',
 q:'<p>A student draws the CFG for <code>x = 0; while (x &lt; y) { y = f(x, y); x = x + 1; }</code> with node 1 for x = 0, node 2 for the test, node 3 for the body and node 4 after the loop. Which edge leaves node 3?</p>',
 o:['(3, 1), so that x = 0 runs again before each test','(3, 2), back to the test of the loop','(3, 4), straight out of the loop after one pass','(3, 3), a self-loop for each extra iteration'],a:1,
 why:'After the body, control goes back to the loop test at node 2. Going back to 1 would rerun x = 0 on every iteration.',
 miss:{0:{why:'That is the common beginner mistake: the initialization runs once, before the loop, so the loop edge must skip it.',tag:'loop-to-init'},2:{why:'That makes the loop run at most once. The body always returns to the test, which decides whether to leave.',tag:'loop-exit-from-body'},3:{why:'That repeats the body without testing x &lt; y. Every iteration passes through the decision node.',tag:'loop-self-edge'}},
 whyNot:{0:'x = 0 runs only once.',2:'The exit edge leaves from the test node 2, not from the body.',3:'The body never repeats without the test.'},
 hint:'Which node decides whether the loop runs again?'},

{id:'finish',s:11,t:'Finish',finish:true}
);
