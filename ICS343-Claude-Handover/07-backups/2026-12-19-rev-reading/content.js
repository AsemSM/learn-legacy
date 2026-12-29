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
/* notation on its own short display line, and a worked-example line under a definition */
function rev_eq(t){return '<p class="rev-eq">'+t+'</p>'}
function rev_ex(t){return '<p class="rev-ex">'+t+'</p>'}

var rev_SQUARE=['int square (int x) {','  if (x == 0)','    return 0;','  else','    return x*2;    // fault','}','int add (int a, int b) {','  return a+b;','}',
  '// r1 = add (a, b);  r2 = square (x);','// the program uses the larger of r1 and r2'];
var rev_INDEXOF=['/* Return index of element n at the','   first position it appears,','   -1 if it is not present */','public int indexOf (Array arr, Element n)','{',
  '  for (int i=0; i < arr.size(); i++)','    if (arr.get(i).equals(n))','      return i;','  return -1;','}'];

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 326 · Chapter 1',h:'Revision: how a tester chooses tests and knows when to stop',hero:true,
 idea:'<p>A program has more inputs than anyone could ever run. <b>How does a tester pick a small set of tests and defend it as enough?</b> Every section here is one step of the answer.</p><p>The first six sections are quick reading: why we test, how a fault becomes a failure, what a test case holds, criteria, testability and input space partitioning. Their facts sit in tables on the right.</p><p>The last five slow down. Graphs, prime paths, touring, data flow and control flow graphs return in later chapters, so each method is done in full on a worked example.</p>',
 b:rev_tab(['Section','What you will be able to do'],[
   ['Why we test','Name the test level for each development activity; tell validation from verification'],
   ['Faults and RIPR','Say whether a test reaches, infects, propagates and reveals'],
   ['Test cases and MDTD','Name every part of a test case and every test task'],
   ['Criteria and subsumption','Read a coverage definition; tell minimal from minimum'],
   ['Testability','Name the factors and the designs that help'],
   ['Input space partitioning','Check a partition; count tests for each criterion'],
   ['Graphs to source code','List test requirements, prime paths and du-paths; build a control flow graph and tour it']]),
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
  '<p>Beizer ranked ways of thinking about testing in five levels (right). Level 2 has no stopping rule, because correctness cannot be shown: testing shows only the <b>presence</b> of failures, not their absence, and finding all failures is <b>undecidable</b> (no program can always settle it). Level 3 sets testers against developers; level 4 accepts that some risk always remains and works to reduce it.</p>',
 b:rev_tab(['Level','Testing is ...'],[
   ['1','no different from debugging'],['2','to show correctness'],['3','to show that the software does not work'],
   ['4','not to prove anything specific, but to reduce the risk of using the software'],['5','a mental discipline that helps all IT professionals develop higher quality software']])+
  rev_cap('Some texts number the same levels 0 to 4; the order is what matters.'),
 key:'Validation: the right product. Verification: the product right. Testing shows the presence of failures, never their absence.'},

/* ===================== 2 Faults and RIPR ===================== */
{id:'fault-error-failure',s:2,t:'Faults and RIPR',h:'Fault, error, failure',
 idea:'<p>A <b>fault</b> (defect, bug) is a flaw in the code, design or requirements that may cause incorrect behavior. It is static: it sits in the text whether or not anything runs.</p><p>A <b>software error</b> is an incorrect internal <b>state</b> that is the manifestation of some fault. The state is the value of every live variable (one that is in scope and may still be read) plus the program counter (which statement runs next).</p><p>A <b>failure</b> is the observable incorrect behavior of the software. The table follows one fault, in the method <code>square</code> on the right, through all three.</p><p>Finding the fault behind a failure is <b>debugging</b>; testing only runs the software and watches.</p>',
 b:rev_code(rev_SQUARE.slice(0,6),[4])+rev_tab(['Word','Where it lives','In square'],[
   ['Fault','In the text of the program','<code>return x*2;</code> where <code>x*x</code> was meant'],
   ['Error','In the running state','<code>square</code> returns 6 for x = 3; the correct state holds 9'],
   ['Failure','In what the outside world sees','The program reports 6 instead of 9']]),
 key:'Fault: a static flaw. Error: an incorrect internal state. Failure: observable incorrect behavior.'},

{id:'ripr-walk',s:2,t:'Faults and RIPR',h:'Four inputs, four places a fault can hide: the RIPR model',
 idea:'<p>The program on the right adds a and b, squares x, and prints the larger result. <code>square</code> has a fault: <code>x*2</code> where <code>x*x</code> was meant. Pick each input on the right:</p><ul class="rev-nodes"><li><b>x = 0</b> the faulty line never runs</li><li><b>x = 2</b> it runs, but x*2 = x*x = 4: no error</li><li><b>x = 3, a = b = 10</b> error (6, not 9), but r1 = 20 wins: output right</li><li><b>x = 3, a = b = 2</b> 6 beats r1 = 4: the output is wrong</li></ul><p>Each input stops at one condition of the <b>RIPR model</b>. <b>A failure is seen only if a test reaches the fault, infects the state, propagates the error to the output, and the tester reveals it</b> by checking that part of the output.</p>',
 b:'<div id="rev-ripr"></div>',after:'rev_ripr',
 key:'Reachability, Infection, Propagation, Revealability: all four must hold before a fault shows as a failure.'},

{id:'check-ripr',s:2,t:'Check · RIPR',h:'Which condition failed?',
 q:'<p>For the square/add program, a test uses x = 5, a = 20, b = 10. <code>square</code> returns 10 where 25 is correct, and the program prints 30, which is the right answer. Which RIPR condition does this test fail?</p>',
 o:['Reachability: the faulty line never runs for this input','Infection: the state stays correct after the faulty line','Propagation: the wrong value never reaches the output','Revealability: the tester checks the wrong part of the output'],a:2,
 why:'The faulty line runs (reached) and returns 10 instead of 25 (infected). But r1 = 30 is larger than both 10 and 25, so the output is 30 either way: the error does not propagate.',
 miss:{0:{why:'That expects the fault to be skipped. Only x = 0 takes the other branch; x = 5 runs <code>return x*2</code>.',tag:'ripr-reach'},1:{why:'That reads a correct output as a correct state. Right after the faulty line r2 is 10, not 25, so the state is infected.',tag:'ripr-error-vs-failure'},3:{why:'That blames the observer. Nothing is wrong in the output for any tester to see, so revealability never comes into play.',tag:'ripr-reveal'}},
 whyNot:{0:'x is not 0, so the faulty line runs.',1:'r2 holds 10 where the correct program holds 25: that is an error state.',3:'The output is correct, so there is nothing to reveal.'},
 hint:'Compare what the correct program would print with what this one prints.'},

/* ===================== 3 Test cases and MDTD ===================== */
{id:'test-case-parts',s:3,t:'Test cases and MDTD',h:'A test case is more than input values',
 idea:'<p>A <b>test case</b> holds more than inputs. Its core is the <b>test case values</b>, the inputs the test is designed around, and the <b>expected results</b>, what a correct program produces. A <b>test oracle</b> compares the two and says pass or fail.</p><p><b>Prefix values</b> come first and put the software into the right state. <b>Postfix values</b> come after: <b>verification values</b> to see the results, and <b>exit values</b> to stop the program or return it to a stable state.</p><p><b>Each part serves one RIPR condition</b> (table, right). Take an online shop that estimates the shipping cost of a shopping cart. To test that estimate, the prefix builds a cart for a preferred customer, the values pick overnight shipping, the postfix asks for the total, and the expected result reveals any difference.</p>',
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
 idea:'<p>Tests can be designed from the inside or the outside. <b>White-box testing</b> uses the program\'s internals: branches, loops, state. <b>Black-box testing</b> works from the specification and requirements. <b>Grey-box testing</b> sits between, for example working from design documents.</p><p>Building tests splits into <b>four tasks</b>, each needing different skills (table, right): test design, test automation, test execution and test evaluation.</p><p>Design comes in two kinds. <b>Criteria-based</b> design picks values that satisfy a coverage criterion: technical and mathematical. <b>Human-based</b> design picks values from domain knowledge and testing experience.</p><p>One criteria-based designer can feed many automators, executors and evaluators, which is why the tasks are kept apart.</p>',
 b:rev_tab(['Task','What it produces','Needs'],[
   ['Test design (criteria-based)','Values that meet a criterion','Discrete math, programming, testing'],
   ['Test design (human-based)','Values from domain knowledge','Knowledge of the domain and of users'],
   ['Test automation','Executable test scripts','Programming'],
   ['Test execution','Recorded test results','Care; little technical background'],
   ['Test evaluation','Pass or fail, reports to developers','Domain, testing, psychology']]),
 key:'Four test tasks: design (criteria-based or human-based), automation, execution, evaluation.'},

{id:'mdtd-flow',s:3,t:'Test cases and MDTD',h:'Model-driven test design: from a software artifact to pass or fail',
 idea:'<p><b>Model-driven test design</b> (MDTD) moves test design up to a model. Follow the figure on the right from the top left: <b>analysis</b> turns an artifact into a model, a <b>criterion</b> yields test requirements, they are refined into specs, values are generated and completed into test cases, then automated, executed and evaluated.</p><p>The top half is the <b>design abstraction level</b>, the bottom the <b>implementation abstraction level</b>. Human-based design skips the model.</p><p>For code, the model is usually a <b>control flow graph</b>: one node per group of statements, one edge per branch. Test paths through it are chosen first; input values come last. The graph sections later build such graphs in full.</p>',
 b:'<div id="rev-mdtd"></div>',after:'rev_mdtd',
 key:'Artifact, model, requirements, specs, values, test cases, scripts, results, pass or fail.'},

/* ===================== 4 Criteria and subsumption ===================== */
{id:'criteria-structures',s:4,t:'Criteria and subsumption',h:'Test requirements, criteria, and the four structures',
 idea:'<p>The input space is too big to cover, so coverage counts smaller things: nodes, edges, expressions, grammar rules.</p><p>Two words make any such measure precise. A <b>test requirement</b> is a specific thing that must be satisfied or covered during testing, such as "execute statement 42". A <b>test criterion</b> is a collection of rules and a process that define test requirements.</p><p><b>TR</b> is the set of test requirements a criterion produces on one artifact, such as the 50 statements of a 50-line method.</p><p>Dozens of criteria exist, but <b>they all sit on four structures</b> (right).</p>',
 b:rev_tab(['Structure','An example','What the example says'],[
   ['Input domain characterization','A: {0, 1, &gt;1}<br>B: {600, 700, 800}<br>C: {swe, cs, isa, infs}','Three characteristics of the input, A, B and C, each with its blocks: A a count (zero, one, more than one), B one of three numbers, C one of four majors. Tests pick one block from each.'],
   ['Graphs','Nodes and edges of a control flow graph','Tests are paths through the graph that must cover its nodes or edges.'],
   ['Logical expressions','(not X or not Y) and A and B','X, Y, A and B are conditions in the program, each true or false. Tests set them so the whole expression comes out true and false in chosen ways.'],
   ['Syntactic structures','Stream ::= action*<br>action ::= actG | actB','A grammar for valid input. ::= means "is made of", * means "zero or more times", | means "or": a stream is any number of actions, each an actG or an actB. Tests are inputs built from its rules.']]),
 key:'Test requirement: what must be covered. Criterion: the rules that define TR.'},

{id:'coverage-subsumption',s:4,t:'Criteria and subsumption',h:'Coverage, infeasible requirements, subsumption, minimal and minimum',
 idea:'<p><b>Coverage</b>: a test set T satisfies criterion C if and only if <b>for every</b> test requirement tr in TR, <b>at least one</b> test t in T satisfies tr. The <b>coverage level</b> is the satisfied requirements over the size of TR.</p><p>Some requirements are <b>infeasible</b>, like a statement in dead code, and deciding feasibility is undecidable for most criteria. So 100% is often out of reach.</p><p>C1 <b>subsumes</b> C2 if and only if every test set that satisfies C1 also satisfies C2. Covering every branch covers every statement, so branch coverage subsumes statement coverage.</p><p>A satisfying set is <b>minimal</b> if no single test can be removed, and <b>minimum</b> if no smaller set satisfies TR at all.</p>',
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
 idea:'<p><b>Testability</b> is the degree to which a system or component makes it easy to set test criteria and to run tests that check them. If it is hard to test, it is probably hard to maintain.</p><p>Two factors decide most of it. <b>Observability</b> is how easily we can see a program\'s behavior: its outputs and its effects on the environment and other components. <b>Controllability</b> is how easily we can give it the inputs it needs.</p><p>Embedded software scores low on both: no human-readable output, and inputs from sensors that may be hard or dangerous to drive. Simulation software that bypasses the hardware is the usual fix.</p><p>The table adds the three other factors.</p>',
 b:rev_tab(['Factor','The question it asks','Example'],[
   ['Observability','Can you see what the system is doing internally?','Logging, metrics, meaningful error messages'],
   ['Controllability','Can you control the state of the system easily?','APIs for setup and teardown, dependencies a test can swap for a stand-in'],
   ['Decomposability','Can you isolate components for testing?','Modular design, separation of concerns'],
   ['Stability','Does the software change often in ways that break tests?','Brittle tests vs resilient tests'],
   ['Understandability','Can testers understand how the system works?','Documentation, clear code, consistent naming']]),
 key:'Testability factors: observability, controllability, decomposability, stability, understandability.'},

{id:'testable-design',s:5,t:'Testability',h:'Designing testable software, and what it costs',
 idea:'<p>A test often replaces a real part, such as a database or a payment service, with a stand-in called a <b>test double</b>. A <b>stub</b> returns fixed answers; a <b>mock</b> also records how it was called, so the test can check those calls.</p><p>Four design habits raise testability; each lets a test swap in a double or isolate a part.</p><ul class="rev-nodes"><li><b>Dependency injection</b> pass a class its dependencies, such as its database connection, so a test can hand it a mock</li><li><b>Separation of concerns</b> GUI, logic and data layer, each testable alone</li><li><b>Interfaces</b> code against <code>IPaymentGateway</code>, so a stub can replace the real payment service, Stripe</li><li><b>Low coupling, high cohesion</b> split a <code>UserService</code> that does auth, profile and logging into three services</li></ul><p><b>None of this is free.</b> The table lists the challenges and trade-offs: performance, security, complexity and granularity.</p>',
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
 idea:'<p>All testing picks elements from the input space. <b>Input space partitioning</b>, the first criterion family, ignores the implementation.</p><p>A <b>characteristic</b> is a property of the input that matters for testing, such as the length of a username. A <b>partition</b> splits the domain on one characteristic into <b>blocks</b>, and a test picks one value per block.</p><p>The blocks must be <b>complete</b> (together they cover the domain) and <b>disjoint</b> (no input sits in two blocks).</p><p>For a program that reports whether a file is sorted ascending, descending or arbitrarily, those three blocks fail: a file of length 0 or 1 is in all three. <b>The fix gives each characteristic one property</b> (right).</p>',
 b:rev_tab(['Partition','Blocks','Problem'],[
   ['Order of the file','Ascending; descending; arbitrary','A file of length 0 or 1 is in all three blocks'],
   ['Sorted ascending','True (includes length 0 or 1); false','Complete and disjoint'],
   ['Sorted descending','True (includes length 0 or 1); false','Complete and disjoint']])+
  rev_cap('Disjoint: b<sub>i</sub> ∩ b<sub>j</sub> = ∅ for i ≠ j. Complete: the union of all blocks in B<sub>q</sub> is the domain D. Here B<sub>q</sub> is the partition of characteristic q, the set of its blocks b<sub>1</sub>, b<sub>2</sub>, ...'),
 key:'One characteristic per partition; blocks complete and disjoint; one value per block.'},

{id:'idm-steps',s:6,t:'Input space partitioning',h:'The input domain model in five steps, two ways',
 idea:'<p>An <b>input domain model</b> (IDM) groups inputs that should behave the same way. It is built in five steps:</p><ul class="rev-nodes"><li><b>1</b> identify the testable functions</li><li><b>2</b> find all the parameters, including state, files and databases</li><li><b>3</b> model the domain: characteristics, each split into blocks</li><li><b>4</b> apply a criterion to choose combinations of blocks</li><li><b>5</b> refine the combinations into test inputs</li></ul><p>Step 3 has two styles. <b>Interface-based</b>: one characteristic per parameter; simple, but blind to relations between parameters. <b>Functionality-based</b>: characteristics from the behavior, such as transferAmount &le; balance; harder, but often fewer and better tests. The table applies both to <code>findElement</code>.</p>',
 b:rev_tab(['findElement (list, element)','Characteristics and blocks'],[
   ['Interface-based','element is null (true, false); list is empty (true, false)'],
   ['Functionality-based','occurrences of element in list (0, 1, &gt;1); element first in list (true, false); element last in list (true, false)']])+
  rev_tab(['Ways to find blocks'],[['Valid and invalid values (a string for an integer input)'],['Sub-partition a block (negative and positive)'],['Boundaries (array sizes)'],['Normal use values'],['Enumerated types (student, staff, faculty)'],['Then check completeness and disjointness']]),
 key:'Five steps: functions, parameters, model (characteristics and blocks), criterion, refine to inputs. Interface-based: per parameter. Functionality-based: per behavior.'},

{id:'idm-triang',s:6,t:'Input space partitioning',h:'Checking an IDM: the triangle classifier',
 idea:'<p><code>triang (Side1, Side2, Side3)</code> returns Scalene, Isosceles, Equilateral or Invalid. Check two IDMs for it.</p><p><b>Interface-based</b>: each side\'s relation to 0, with blocks less than, equal to, greater than. That partitions the integers soundly; all combinations give 3 &times; 3 &times; 3 = 27 tests. A four-block version (&lt; 0, = 0, = 1, &gt; 1) breaks once sides are doubles: 0.5 fits no block.</p><p><b>Functionality-based</b>: the geometric class. Every equilateral triangle is also isosceles, so the blocks overlap until the second becomes "isosceles, not equilateral". One value per block:</p><p class="rev-eq">(4, 5, 6)&emsp; (3, 3, 4)&emsp; (3, 3, 3)&emsp; (3, 4, 8)</p>',
 b:rev_tab(['IDM','Blocks per characteristic','Verdict'],[
   ['Relation of each side to 0 (int)','&lt; 0, = 0, &gt; 0','Complete and disjoint; all combinations: 27 tests'],
   ['Each side, four blocks (double)','&lt; 0, = 0, = 1, &gt; 1','Incomplete: values between 0 and 1'],
   ['Geometric classification','scalene, isosceles, equilateral, invalid','Not disjoint: equilateral is isosceles'],
   ['Fixed classification','scalene, isosceles not equilateral, equilateral, invalid','Values (4,5,6), (3,3,4), (3,3,3), (3,4,8)'],
   ['Four characteristics','Scalene, Isosceles, Equilateral, Valid: each true or false','Another valid design']]),
 key:'Check every IDM: doubles between 0 and 1, and equilateral inside isosceles, are the classic slips.'},

{id:'idm-fixes',s:6,t:'Input space partitioning',h:'Three IDMs with mistakes, and their fixes',
 idea:'<p>Practice spotting the two failures, gaps and overlaps, on three specifications. The table on the right gives each fix.</p><p><b>setTemperature</b> (mode, targetTemp, humidityOverride) accepts 45 to 90 degrees and modes HEAT, COOL, OFF. A first IDM forgot OFF, put 70 in two blocks, and had no block for invalid temperatures.</p><p><b>calculateFare</b> (basePrice, age, travelDate) gives students aged 16 to 25 a 20% discount, never on BLACKOUT dates. Blocks "any date" and "blackout dates" overlap: a blackout date is also any date.</p><p><b>validateParking</b> (permitCode, currentHour) checks a permit such as "RED-2024": a zone, a dash, a year. The hour runs 0 to 23, and the RED zone is closed from 16:00 to 18:00 for cleaning, so zone is one characteristic and hour another. Hour blocks 0 &le; hour &lt; 16, 16 &lt; hour &le; 18 and 18 &lt; hour &le; 23 leave out hour 16 and every invalid hour.</p>',
 b:rev_tab(['Function','Mistake','Fixed blocks'],[
   ['setTemperature','OFF missing; 70 in two blocks; no invalid temperatures','mode: HEAT, COOL, OFF; targetTemp: &lt;45, [45, 90], &gt;90; humidity: true, false'],
   ['calculateFare','"Any date" overlaps "blackout dates"','age: 0-15, 16-25, 26+; timing: non-blackout, blackout'],
   ['validateParking','Hour 16 and invalid hours fit no block','zone: RED-, BLUE-, anything else; hour: &lt;0, 0≤h&lt;16, 16≤h≤18, 18&lt;h≤23, &gt;23']]),
 key:'Missing values break completeness; shared values break disjointness. Include invalid blocks and check each boundary lands in exactly one block.'},

{id:'isp-criteria',s:6,t:'Input space partitioning',h:'Step 4: choosing combinations of blocks',
 idea:'<p>Step 4: a criterion decides which combinations of blocks become tests. Write B<sub>i</sub> for the number of blocks of characteristic i. The grid on the right uses three characteristics, [A, B], [J, K] and [Y, Z].</p><p><b>All Combinations (ACoC)</b>: every combination of blocks. Tests = the product of the B<sub>i</sub>; here 2 &times; 2 &times; 2 = 8.</p><p><b>Each Choice (EC)</b>: every block used in at least one test. At least max B<sub>i</sub> tests; here 2.</p><p><b>Pair-Wise (PW)</b>: every block of each characteristic combined with every block of each other one. At least the two largest B<sub>i</sub> multiplied, here 2 &times; 2 = 4. Count it: the three characteristics make three pairings (AB with JK, AB with YZ, JK with YZ), each with 2 &times; 2 = 4 block pairs, so 12 pairs. One test holds one block of each characteristic and so covers 3 pairs, one per pairing: 12 / 3 = 4 tests.</p>',
 b:'<div id="rev-pairs"></div>'+rev_cap('For 61 parameters (29 with 2 values, 17 with 3, 15 with 4), all combinations are 7.4 × 10<sup>25</sup> tests and pair-wise at least 4 × 4 = 16; choosing a minimum pair-wise set is NP-hard. Each Choice is also written ECC: it is not Edge Coverage.'),after:'rev_pairs',
 key:'ACoC: the product. EC: at least the largest. PW: at least the two largest multiplied.'},

{id:'isp-base-choice',s:6,t:'Input space partitioning',h:'t-wise, base choice, and counting on one IDM',
 idea:'<p><b>t-Wise (TW)</b>: every block combined with every block of each group of t characteristics; at least (max B<sub>i</sub>)<sup>t</sup> tests. With t equal to the number of characteristics it is All Combinations.</p><p><b>Base Choice (BC)</b> uses domain knowledge. Pick a base block for each characteristic; the base test uses them all. Each further test changes one characteristic to a non-base block:</p><p class="rev-eq">BC = 1 + &Sigma;(B<sub>i</sub> &minus; 1)</p><p><b>Multiple Base Choice (MBC)</b> allows m<sub>i</sub> base blocks for characteristic i; M is the number of base tests built from them. On the right, extension has two base blocks (.pdf and .jpg) and size and source one each, so m = 1, 2, 1 and M = 2. Tests can repeat, so this is an upper bound:</p><p class="rev-eq">MBC = M + &Sigma; M(B<sub>i</sub> &minus; m<sub>i</sub>)</p><p>Switch the criterion on the right and watch the count.</p>',
 b:'<div id="rev-isp"></div>',after:'rev_isp',
 key:'BC: 1 + Σ(B − 1). MBC: M + Σ M(B − m). TW with t = Q is ACoC.'},

{id:'isp-constraints',s:6,t:'Input space partitioning',h:'Which criterion subsumes which, and step 5: constraints',
 idea:'<p>The figure on the right shows which combination criterion subsumes which. <b>Pair-Wise and Base Choice do not subsume each other</b>; both subsume Each Choice.</p><p>Step 5 turns block combinations into inputs, and some combinations are infeasible: a side "less than zero" and the class "scalene" cannot hold together. Such <b>constraints</b> come in two kinds: a block <b>cannot</b> be combined with a block of another characteristic, or it can <b>only</b> be combined with one.</p><p>The fix depends on the criterion:</p><ul class="rev-nodes"><li><b>ACoC, PW, TW</b> drop the infeasible combinations</li><li><b>BC, MBC</b> change a value to another non-base block until it is feasible</li></ul>',
 b:'<div id="rev-ispsub"></div>',after:'rev_ispsub',
 key:'Constraints: ACoC, PW and TW drop infeasible combinations; BC and MBC change a non-base value.'},

{id:'check-isp',s:6,t:'Check · Counting tests',h:'How many tests?',
 q:'<p>An IDM has three characteristics with 4, 3 and 2 blocks. How many tests does Base Choice need?</p>',
 o:['24','12','7','4'],a:2,
 why:'1 + (4 − 1) + (3 − 1) + (2 − 1) = 1 + 3 + 2 + 1 = 7.',
 miss:{0:{why:'That is All Combinations, 4 × 3 × 2. Base Choice varies one characteristic at a time.',tag:'isp-count-mixup'},1:{why:'That is the Pair-Wise lower bound, 4 × 3. Base Choice does not combine pairs.',tag:'isp-count-mixup'},3:{why:'That is the Each Choice minimum. Base Choice needs a separate test for every non-base block.',tag:'isp-count-mixup'}},
 whyNot:{0:'24 is the All Combinations count.',1:'12 is the Pair-Wise lower bound.',3:'4 is the Each Choice minimum.'},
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
 idea:'<p>Graphs are the most used model in testing: control flow graphs, state machines, use cases.</p><p>A <b>graph</b> has four parts: a set N of nodes, a set N<sub>0</sub> of <b>initial nodes</b>, a set N<sub>f</sub> of <b>final nodes</b> (none of the three empty), and a set E of edges. An edge (n<sub>i</sub>, n<sub>j</sub>) runs from a <b>predecessor</b> n<sub>i</sub> to a <b>successor</b> n<sub>j</sub>.</p><p>The first graph on the right, written out:</p><p class="rev-eq">N = {0, 1, 2, 3}&emsp; N<sub>0</sub> = {0}&emsp; N<sub>f</sub> = {3}</p><p class="rev-eq">E = {(0, 1), (0, 2), (1, 3), (2, 3)}</p><p><b>The third graph has no initial node</b> (no arrow from nowhere), so no test can start: it is not valid for testing.</p>',
 b:'<div id="rev-g3"></div>',after:'rev_g3',
 key:'A graph: N, N0, Nf (none empty) and E. No initial node means no test can start.'},

{id:'paths-reach',s:7,t:'Graphs and paths',h:'Paths, length, subpaths and reach',
 idea:'<p>A <b>path</b> is a sequence of nodes in which each pair of neighbours is an edge. Its <b>length</b> is the number of edges, so one node alone is a path of length 0. A <b>subpath</b> is a run of consecutive nodes taken from a path. In the graph on the right:</p><p class="rev-eq">[0, 3, 7]&emsp; [1, 4, 8, 5, 1]&emsp; [2, 6, 9]&emsp; paths</p><p class="rev-eq">[0, 7]&emsp; not a path: no edge from 0 to 7</p><p><b>Reach(n)</b> is the part of the graph that can be reached from n. Reach of a set of nodes, or of a path, is everything reachable from any node in it. Click the sets on the right to light them:</p><p class="rev-eq">Reach(0) = {0, 3, 4, 7, 8, 5, 1, 9}</p><p>This is <b>syntactic reach</b>: a path exists in the graph. <b>Semantic reach</b> is stronger: some test can actually run that path.</p>',
 b:'<div id="rev-g10"></div>',after:'rev_g10',
 key:'Length = number of edges; one node is a path of length 0. Syntactic reach: a path exists. Semantic reach: a test runs it.'},

{id:'test-paths',s:7,t:'Graphs and paths',h:'Test paths, SESE graphs, visits and tours',
 idea:'<p>A <b>test path</b> starts at an initial node and ends at a final node; it stands for one run of the program. Some test paths are run by many tests, some by none. A graph with exactly one initial and one final node is <b>SESE</b> (single entry, single exit), like the double diamond on the right with its four test paths.</p><p>A test path p <b>visits</b> every node and edge in it, and <b>tours</b> every subpath of it. Take one test path:</p><p class="rev-eq">p = [0, 1, 3, 4, 6]</p><p class="rev-ex">visits nodes 0, 1, 3, 4, 6 and edges (0, 1), (1, 3), (3, 4), (4, 6); tours [0, 1, 3], [1, 3, 4, 6] and more</p><p><b>path(t)</b> is the test path that test t runs. <b>In deterministic software each test runs one and only one test path.</b></p>',
 b:'<div id="rev-gdd"></div>',after:'rev_gdd',
 key:'Test path: initial node to final node. Visit: a node or edge in p. Tour: q is a subpath of p.'},

/* ===================== 8 Structural coverage ===================== */
{id:'nc-ec',s:8,t:'Structural coverage',h:'Node coverage and edge coverage',
 idea:'<p>On graphs, a test set T <b>satisfies</b> criterion C if, for every tr in TR (the things tests must do), some test path of T meets tr.</p><p><b>Node Coverage (NC)</b>: TR contains each reachable node. On the graph on the right:</p><p class="rev-eq">TR = {0, 1, 2}&emsp; [0, 1, 2] visits all three</p><p><b>Edge Coverage (EC)</b>: TR contains each reachable path of length up to 1, inclusive: every node and every edge. Here [0, 1, 2] never takes (0, 2), so EC also needs [0, 2].</p><p class="rev-eq">tests [0, 1, 2] and [0, 2]</p><p>"Up to 1" keeps a lone node with no edges in TR, so <b>EC subsumes NC</b>.</p><p>In the matrix, <b>+</b> means the test path contains the TR as consecutive nodes. <b>+d</b> means only that the TR\'s nodes appear in order with other nodes between, as [0, 1, 2] holds 0 and 2 but never takes (0, 2). That looser match is a <b>detour</b>; it does not count for these criteria.</p>',
 b:'<div id="rev-gnc"></div>',after:'rev_gnc',
 key:'NC: each reachable node. EC: each reachable path of length up to 1, so nodes and edges.'},

{id:'structural-example',s:8,t:'Structural coverage',h:'Edge pairs, complete paths, specified paths',
 idea:'<p><b>Edge-Pair Coverage (EPC)</b>: TR contains each reachable path of length up to 2, inclusive. <b>Complete Path Coverage (CPC)</b>: TR contains all paths. <b>Specified Path Coverage (SPC)</b>: TR contains a set S of test paths given as a parameter, such as a customer\'s usage scenarios.</p><p>The matrix on the right lists each TR of this graph against test paths that meet it. Only + counts, as before. A new mark, <b>+!</b>, means the test path leaves the TR partway and comes back to the same node before finishing it, as [0, 2, 4, 5, 4, 5, 4, 6] holds [2, 4, 6] with trips round the loop 4, 5, 4 in between: a <b>sidetrip</b>. The counts:</p><p class="rev-eq">NC 7 nodes&emsp; EC 9 edges&emsp; EPC 11 edge pairs</p><p>EPC needs a test path that goes round the 4-5 loop twice, to tour [5, 4, 5].</p><p><b>CPC cannot be met when there is a loop.</b> It would list [0, 1, 2, 4, 5, 4, 6], then [0, 1, 2, 4, 5, 4, 5, 4, 6], and so on without end.</p>',
 b:'<div id="rev-gs18"></div>',after:'rev_gs18',
 key:'EPC: paths of length up to 2. CPC: all paths, impossible with a loop. SPC: a set of paths given as a parameter.'},

{id:'loops-prime',s:8,t:'Structural coverage',h:'Loops, simple paths and prime paths',
 idea:'<p>Loops make CPC infeasible and SPC subjective. Ideas for loops grew over decades, from "run each loop once" to "0 times, once, more than once", and since the 2000s, prime paths.</p><p>A path is <b>simple</b> if no node appears more than once, except that the first and last may be the same. The whole path may be a loop, but it has no loop inside.</p><p>A <b>prime path</b> is a simple path that is not a proper subpath of any other simple path: it cannot be made longer and stay simple.</p><p>The graph on the right has <b>23 simple paths but only 8 prime paths</b>. Six are its two loops, each read from each of its three nodes; two cross from one loop to the other:</p><p class="rev-eq">[1, 3, 0, 2]&emsp; [2, 3, 0, 1]</p>',
 b:'<div id="rev-gs20"></div>',after:'rev_gs20',
 key:'Simple: no node repeats, except first = last. Prime: a simple path that is not a proper subpath of another simple path.'},

/* ===================== 9 Prime paths and touring ===================== */
{id:'prime-method',s:9,t:'Prime paths and touring',h:'Finding prime paths: grow, mark, keep the maximal ones',
 idea:'<p>The method lists simple paths by length, on the graph on the right:</p><ul class="rev-nodes"><li><b>1</b> length 0: every node; length 1: every edge</li><li><b>2</b> extend each path that has no mark yet (step 3 sets the marks) by each successor of its last node, unless that node is already in it and is not the first</li><li><b>3</b> mark <b>!</b> a path that cannot be extended, like [2, 4, 5]; mark <b>*</b> a cycle, like [4, 5, 4]</li><li><b>4</b> when nothing grows, a marked path is prime if it cannot be extended at its start either</li></ul><p>[2, 3, 6] ! is not prime, because [0, 2, 3, 6] contains it. <b>A path with no mark always grows, so it is never prime.</b></p><p>Result: 38 simple paths, 9 prime. Step through the table to watch it.</p>',
 b:'<div id="rev-gstep"></div>',after:'rev_gstep',
 key:'Grow by length; ! = cannot extend, * = cycle; prime = marked and not extendable at the start either.'},

{id:'prime-test-paths',s:9,t:'Prime paths and touring',h:'Prime path coverage, and test paths to tour it',
 idea:'<p><b>Prime Path Coverage (PPC)</b>: TR contains each prime path in the graph G. It is finite, and it makes loops run as well as be skipped.</p><p>To build test paths by hand, take the <b>longest untoured prime path</b> and extend it back to an initial node and on to a final node:</p><p class="rev-eq">[0, 1, 2, 4, 5] &rarr; [0, 1, 2, 4, 5, 4, 6]</p><p class="rev-ex">also tours [4, 5, 4] and [5, 4, 6]</p><p class="rev-eq">[0, 2, 4, 5, 4, 5, 4, 6]</p><p class="rev-ex">adds [0, 2, 4, 5] and [5, 4, 5]</p><p>Repeat until every prime path is toured. Six of the nine start at node 0, which has no incoming edge, so one test path tours only one of them: <b>six test paths is the minimum</b>.</p>',
 b:'<div id="rev-gppc"></div>',after:'rev_gppc',
 key:'PPC: each prime path. Extend the longest untoured prime path to an initial and a final node; repeat.'},

{id:'touring',s:9,t:'Prime paths and touring',h:'Touring with sidetrips and detours',
 idea:'<p>Prime paths have no loop inside, but a test path may be forced through one. So touring is relaxed in two steps. The examples use q = [0, 1, 2, 4, 5] on the graph on the right.</p><p>Test path p <b>tours</b> q directly if q is a subpath of p.</p><p class="rev-eq">[0, 1, 2, 4, 5]&emsp; direct</p><p>p tours q <b>with sidetrips</b> if every edge of q is in p, in the same order: p may leave q and come back to the same node.</p><p class="rev-eq">[0, 1, 2, 3, 2, 4, 5]&emsp; leaves at 2, returns to 2</p><p>p tours q <b>with detours</b> if every node of q is in p, in the same order: p may come back at a later node and skip an edge of q.</p><p class="rev-eq">[0, 1, 2, 3, 4, 5]&emsp; never takes (2, 4)</p>',
 b:'<div id="rev-gtour"></div>',after:'rev_gtour',
 key:'Sidetrip: every edge of q, in order (return to the same node). Detour: every node of q, in order (an edge is skipped).'},

{id:'ppc-epc',s:9,t:'Prime paths and touring',h:'Why PPC does not subsume EPC, and infeasible prime paths',
 idea:'<p>PPC tours every path of length 0 and 1, so it subsumes NC and EC. It does not always subsume EPC.</p><p>Node 1 on the right has a self-loop, which creates three edge pairs:</p><p class="rev-eq">[0, 1, 1]&emsp; [1, 1, 1]&emsp; [1, 1, 2]</p><p>Node 1 repeats in each, so none is simple, none sits inside a prime path, and PPC can be met without touring them. <b>Without self-loops, PPC subsumes EPC.</b></p><p>An infeasible prime path can also hide feasible simple paths inside it. The fix is to replace it with the feasible simple subpaths that matter.</p>',
 b:'<div id="rev-gself"></div>',after:'rev_gself',
 key:'PPC subsumes NC and EC; it subsumes EPC only when there are no self-loops.'},

{id:'infeasible-touring',s:9,t:'Prime paths and touring',h:'Infeasible requirements, best effort touring, subsumption',
 idea:'<p>An <b>infeasible</b> test requirement cannot be satisfied: dead code, or a subpath that runs only if X &gt; 0 and X &lt; 0 both hold. Most criteria have some, and it is usually undecidable whether all TRs are feasible.</p><p>Forbidding sidetrips leaves many more TRs infeasible; always allowing them weakens the criterion. The practical answer is <b>best effort touring</b>: satisfy as many TRs as possible directly, then allow sidetrips for the rest.</p><p>The chart on the right collects the structural subsumptions. <b>CPC subsumes PPC and EPC; both subsume EC; EC subsumes NC.</b></p>',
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
{id:'defs-uses',s:10,t:'Data flow',h:'Definitions and uses: where a value is stored and read',
 idea:'<p><b>Data flow</b> criteria follow values: each value should be stored and then read correctly.</p>'+
  '<p>The graph on the right carries three statements, X = 42, Z = X*2 and Z = X-8.</p>'+
  '<p>A <b>definition</b> (def) is a location where a value for a variable is stored into memory, like X = 42 at node 1. A <b>use</b> is a location where a variable\'s value is accessed, like the X read by Z = X*2 at node 5.</p>'+
  '<p>def(n) and use(n) are the sets of variables defined and used at node n (def(e) and use(e) for an edge e). On this graph:</p>'+
  rev_eq('def(1) = {X}&emsp; def(5) = def(6) = {Z}')+rev_eq('use(5) = use(6) = {X}'),
 b:'<div id="rev-gx"></div>',after:'rev_gx',
 key:'Def: where a value is stored. Use: where it is read. def(n), use(n): the variables defined and used at n.'},

{id:'du-pairs-x',s:10,t:'Data flow',h:'du-pairs, def-clear paths and du-paths',
 idea:'<p>A def matters only if some use reads it. A <b>du-pair</b> is a pair of locations: a def of a variable v and a use of v. X has two:</p>'+
  rev_eq('(1, 5)&emsp; (1, 6)')+
  '<p>A path from the def to the use is <b>def-clear</b> for v if no node or edge on it gives v another value. Then the def <b>reaches</b> the use. On the right, [1, 2, 4, 5] is def-clear for X: nodes 2 and 4 never set X.</p>'+
  '<p>A <b>du-path</b> is a simple path, def-clear for v, from a def of v to a use of v. They are grouped two ways:</p>'+
  rev_eq('du(1, 5, X) = {[1, 2, 4, 5], [1, 3, 4, 5]}')+rev_ex('a def-pair set: from node 1 to node 5')+
  rev_eq('du(1, X) = all four du-paths from node 1')+rev_ex('a def-path set: every du-path that starts at 1'),
 b:'<div id="rev-gxdu"></div>',after:'rev_gxdu',
 key:'du-path: simple, def-clear, from a def of v to a use of v. du(ni, nj, v): those from ni to nj. du(ni, v): all from ni.'},

{id:'pi-defs',s:10,t:'Data flow',h:'A real method: defs and uses in patternIndex',
 idea:'<p>Real code brings cases the small graph hides. <b>patternIndex</b>, listed on the right node by node, looks for a pattern inside a subject string and returns where it starts, or NOTFOUND (-1).</p>'+
  '<p>Click a node to see its def and use sets. Two nodes need care.</p>'+
  '<p><b>Node 10</b> runs iSub++. It reads iSub before writing it, so iSub sits in both sets:</p>'+
  rev_eq('def(10) = use(10) = {iSub}')+
  '<p><b>Node 2</b> sets NOTFOUND = -1 and then rtnIndex = NOTFOUND. That read is a <b>local use</b>: the def just before it in the same node always reaches it, so there is nothing to test, and NOTFOUND is left out of use(2).</p>'+
  '<p>A decision\'s uses sit on the edges leaving it, as in use(3, 4).</p>',
 b:'<div id="rev-gpid"></div>',after:'rev_gpid',
 key:'x++ is both a use and a def. A use after a def in the same node is local and not counted.'},

{id:'def-clear',s:10,t:'Data flow',h:'Def-clear or not: following isPat through patternIndex',
 idea:'<p>Now follow one value. Node 5 sets <b>isPat</b> = true when the first character matches, and the loop test at node 3 reads isPat on its way out.</p>'+
  '<p>Along this path nothing sets isPat again, so it is def-clear: the def at 5 reaches the use at 3.</p>'+
  rev_eq('[5, 6, 10, 3]&emsp; def-clear')+
  '<p>Along this one, node 8 runs isPat = false first. The value from node 5 is overwritten, so the path is not def-clear and is no du-path for the def at 5.</p>'+
  rev_eq('[5, 6, 7, 8, 10, 3]&emsp; not def-clear')+
  '<p><b>A def reaches a use only along a path where nothing redefines the variable.</b> The walker on the right steps through a test path that takes node 8; under each node it shows which def of isPat is live.</p>',
 b:'<div id="rev-gpi"></div>',after:'rev_gpi',
 key:'A path is def-clear for v when no node or edge between the def and the use gives v another value.'},

{id:'du-sets',s:10,t:'Data flow',h:'du(10, iSub): one def, eight du-paths',
 idea:'<p>Now gather every du-path that starts at one def: the <b>def-path set</b> du(10, iSub). Start at node 10 and walk forward along simple paths, stopping wherever iSub is read.</p>'+
  '<p>That gives eight paths, shown as buttons on the right; click one to light it on the graph. A du-path may end where it began, like [10, 3, 4, 10], and still be simple.</p>'+
  '<p>Most reads of iSub are in decisions, so, as on the last screens, those uses sit on the edges leaving the decision. A path reaches an edge use by taking that edge: [10, 3, 4] reaches the use on edge (3, 4) and stops at node 4.</p>'+
  '<p>Grouped by the node where they end, they form <b>def-pair sets</b>, named as the professor and the book name them:</p>'+
  rev_eq('du(10, 4, iSub) = {[10, 3, 4]}')+
  rev_eq('du(10, 10, iSub) = {[10, 3, 4, 10],<br>&emsp;[10, 3, 4, 5, 6, 10], [10, 3, 4, 5, 6, 7, 8, 10]}')+
  '<p>Three ways back round the loop reach the same use, so all three sit in one set.</p>',
 b:'<div id="rev-gpi2"></div>',after:'rev_gpi2',
 key:'du(ni, v) collects the du-paths from one def; du(ni, nj, v) splits them by the use they reach.'},

{id:'df-criteria',s:10,t:'Data flow',h:'All-defs and all-uses, worked on X',
 idea:'<p>A test path <b>du-tours</b> a subpath d for v if it tours d and the part taken is def-clear for v. Sidetrips are allowed, as before.</p><p><b>All-defs coverage (ADC)</b>: for each set of du-paths S = du(n, v), TR contains <b>at least one</b> path d in S. Every def reaches some use.</p><p class="rev-ex">On X: one def, at node 1, so TR holds one du-path, such as [1, 2, 4, 5].</p><p><b>All-uses coverage (AUC)</b>: for each set of du-paths to uses S = du(n<sub>i</sub>, n<sub>j</sub>, v), TR contains <b>at least one</b> path d in S. Every def reaches every use.</p><p class="rev-ex">On X: two du-pairs, (1, 5) and (1, 6), so two du-paths, such as [1, 2, 4, 5] and [1, 2, 4, 6].</p>',
 b:'<div id="rev-gxc"></div>',after:'rev_gxc',
 key:'ADC: at least one du-path per def. AUC: at least one du-path per def-use pair.'},

{id:'df-adupc',s:10,t:'Data flow',h:'All-du-paths, and counting all three on one variable',
 idea:'<p><b>All-du-paths coverage (ADUPC)</b>: for each set S = du(n<sub>i</sub>, n<sub>j</sub>, v), TR contains <b>every</b> path d in S.</p>'+
  rev_ex('On X: two du-paths reach each use, so TR holds all four: [1, 2, 4, 5], [1, 3, 4, 5], [1, 2, 4, 6] and [1, 3, 4, 6].')+
  '<p><b>The three criteria differ only in what they count.</b> Read the counts off X:</p>'+
  rev_eq('ADC&emsp; one path per def&emsp; 1')+rev_eq('AUC&emsp; one path per def-use pair&emsp; 2')+rev_eq('ADUPC&emsp; every du-path&emsp; 4')+
  '<p>Switch the criterion on the right to see the test paths each one needs.</p>',
 b:'<div id="rev-gxc2"></div>',after:'rev_gxc2',
 key:'ADUPC: every du-path of every def-use pair. On X: ADC 1, AUC 2, ADUPC 4.'},

{id:'df-subsumption',s:10,t:'Data flow',h:'Where data flow fits in subsumption',
 idea:'<p>The data flow criteria join the chart on the right. Two arrows come straight from the words "every" and "at least one" in the definitions: <b>ADUPC subsumes AUC</b> and <b>AUC subsumes ADC</b>. Taking every du-path takes at least one, and reaching every use reaches some use.</p>'+
  '<p><b>AUC subsumes EC</b>: the edges leaving a decision use the decision\'s variables, so reaching every use takes every edge.</p>'+
  '<p><b>PPC subsumes ADUPC</b>: every du-path is simple, so it lies inside some prime path. Prime paths are also far easier to compute than data flow relations, so PPC is usually preferred.</p>'+
  '<p class="muted">These hold when every use has a def before it, every def reaches a use, and a decision uses the same variables on every out-edge.</p>',
 b:'<div id="rev-gsub2"></div>',after:'rev_gsub2',
 key:'ADUPC subsumes AUC; AUC subsumes ADC and EC; PPC subsumes ADUPC.'},

{id:'check-df',s:10,t:'Check · Data flow',h:'How many paths does each criterion need?',
 q:'<p>Variable y is defined only at node 1 and used at nodes 4 and 7. There are two du-paths from 1 to 4 and three from 1 to 7. How many du-paths must the TR of each criterion name?</p>',
 o:['ADC 2, AUC 2, ADUPC 5','ADC 1, AUC 2, ADUPC 2','ADC 1, AUC 5, ADUPC 5','ADC 1, AUC 2, ADUPC 5'],a:3,
 why:'One def: ADC needs one du-path from it. Two def-use pairs, (1, 4) and (1, 7): AUC needs one path for each. ADUPC needs all 2 + 3 = 5.',
 miss:{0:{why:'That gives all-defs one path per use. ADC asks for one path per def, whichever use it reaches.',tag:'adc-vs-auc'},2:{why:'That gives all-uses every path. AUC needs at least one path per def-use pair, not all of them.',tag:'auc-vs-adupc'},1:{why:'That gives all-du-paths one path per pair. ADUPC needs every du-path of every pair.',tag:'auc-vs-adupc'}},
 whyNot:{0:'ADC counts defs, and there is one def.',1:'ADUPC counts every du-path: five.',2:'AUC counts pairs: two.'},
 hint:'ADC counts defs, AUC counts def-use pairs, ADUPC counts du-paths.'},

/* ===================== 11 Graphs for source code ===================== */
{id:'cfg-basics',s:11,t:'Graphs for source code',h:'Control flow graphs: basic blocks and the if statement',
 idea:'<p>Graph criteria need a graph, and for code that graph is the <b>control flow graph</b> (CFG). It models every execution of a method: nodes are statements, edges are transfers of control.</p>'+
  '<p>Statements that always run together share one node, a <b>basic block</b>: if its first statement runs, all of them run, with no branch into or out of the middle.</p>'+
  '<p>The if statement on the right has no else. It becomes three nodes: the decision 1, the then block 2 (y = 0 and x = x + 1, one basic block), and node 3 after the if.</p>'+
  '<p>One test with x &lt; y visits all three nodes yet never takes the edge (1, 3): <b>node coverage without edge coverage</b>.</p>',
 b:'<div id="rev-gcfg"></div>',after:'rev_gcfg',
 key:'CFG: nodes are basic blocks, edges are transfers of control. A basic block runs all or nothing.'},

{id:'cfg-loops',s:11,t:'Graphs for source code',h:'Loops and switches in a CFG',
 idea:'<p>A loop adds an edge that goes back. In the while loop on the right, x = 0 runs once, as node 1. The test x &lt; y gets its own <b>decision node</b>, 2, and the body, node 3, returns to it.</p>'+
  '<p><b>The loop edge goes back to the test, never to the initialization.</b> Going back to node 1 would rerun x = 0 on every pass.</p>'+
  '<p>A switch is one decision node with an edge per case. Each break jumps to the node after the switch; a missing break adds an edge into the next case instead.</p>'+
  '<p>Switch the structure on the right to compare the two graphs.</p>',
 b:'<div id="rev-gcfg2"></div>',after:'rev_gcfg2',
 key:'A loop test is its own node; the body returns to it. Each case of a switch is an edge from one node.'},

{id:'stats-cfg',s:11,t:'Graphs for source code',h:'Building the CFG for computeStats',
 idea:'<p>Now a whole method. <b>computeStats</b>, listed on the right, takes an array of numbers and prints its length, mean, median, variance and standard deviation, using two for loops.</p>'+
  '<p>A for loop splits into <b>three nodes</b>: the initialization i = 0, the test i &lt; length, and the body together with i++.</p>'+
  '<p>Group the statements that always run together and the eight nodes follow:</p>'+
  '<ul class="rev-nodes"><li><b>1</b> length = numbers.length; sum = 0</li><li><b>2, 3, 4</b> first loop: i = 0, the test, sum += numbers[i] with i++</li>'+
  '<li><b>5</b> med, mean, varsum = 0 and the second i = 0</li><li><b>6, 7</b> second loop: the test, varsum = ... with i++</li><li><b>8</b> var, sd and the prints</li></ul>'+
  '<p>Pick a node on the right to light its lines in the code.</p>',
 b:'<div id="rev-gstats"></div>',after:'rev_gstats',
 key:'computeStats: 8 nodes, 9 edges, loops [3, 4, 3] and [6, 7, 6]. A for loop becomes init, test, and body with the increment.'},

{id:'stats-structural',s:11,t:'Graphs for source code',h:'Edge, edge-pair and prime path TRs for computeStats',
 idea:'<p>With the CFG drawn, the structural TRs come mechanically. Pick a criterion on the right to see its TRs against the test paths:</p>'+
  rev_eq('EC&emsp; 9 edges&emsp; 1 test path')+rev_eq('EPC&emsp; 12 edge pairs&emsp; 3 test paths')+rev_eq('PPC&emsp; 10 prime paths&emsp; 5 test paths')+
  '<p>The single EC path takes each loop once: [1, 2, 3, 4, 3, 5, 6, 7, 6, 8]. EPC adds a path that skips both loops and one that takes each loop twice, for the pairs [4, 3, 4] and [7, 6, 7].</p>'+
  '<p><b>The TRs are mechanical; feasibility is not.</b> Both loops run length times, so a path that enters one loop and skips the other, like [1, 2, 3, 4, 3, 5, 6, 8], cannot happen. Skipping both needs an empty array, where numbers[length / 2] fails.</p>',
 b:'<div id="rev-gstats2"></div>',after:'rev_gstats2',
 key:'computeStats: EC 9 TRs (1 test path), EPC 12 (3), PPC 10 (5). Both loops run the same number of times.'},

{id:'stats-defs-uses',s:11,t:'Graphs for source code',h:'Defs and uses in computeStats',
 idea:'<p>For data flow, label each node with what it defines and uses, and each decision edge with what its test reads. Pick a variable on the right to light its defs (blue) and uses (amber) and list its du-pairs.</p>'+
  '<p><b>Node 4</b>, sum += numbers[i] with i++, reads and writes both sum and i:</p>'+
  rev_eq('def(4) = {sum, i}&emsp; use(4) = {sum, numbers, i}')+
  '<p><b>The loop tests</b> i &lt; length put their uses on the edges leaving nodes 3 and 6:</p>'+
  rev_eq('use(3, 4) = use(3, 5) = use(6, 7) = use(6, 8) = {i, length}')+
  '<p><b>Node 8</b> defines var and sd and reads them in the same node, in the prints. Those uses are local, so var and sd have no du-pair. (Some tables list (8, 8) for them; it is not a du-pair.)</p>',
 b:'<div id="rev-gstats3"></div>',after:'rev_gstats3',
 key:'Uses in a decision sit on its out-edges: (3, 4), (3, 5), (6, 7), (6, 8) use i and length.'},

{id:'stats-du',s:11,t:'Graphs for source code',h:'Twelve distinct du-paths, sorted by what the loops must do',
 idea:'<p>Each du-pair brings its du-paths. One needs a second look: sum is defined in the loop body at node 4 and read there again on the next pass, so (4, 4) has the du-path [4, 3, 4].</p>'+
  '<p>Many variables share a path: [1, 2, 3, 4] serves numbers, sum and length alike. So the book\'s table, which lists 32 du-paths variable by variable, shrinks to <b>12 distinct du-paths</b>. Sorted by what the loops must do:</p>'+
  rev_eq('skip a loop&emsp; 4 paths, like [2, 3, 5]')+rev_eq('one iteration&emsp; 6 paths, like [2, 3, 4]')+rev_eq('two iterations&emsp; 2 paths, [4, 3, 4] and [7, 6, 7]')+
  '<p class="muted">A count of 38 sometimes given includes six pairs for i, such as (2, 7), that have no def-clear path: node 5 sets i again.</p>',
 b:'<div id="rev-gstats4"></div>',after:'rev_gstats4',
 key:'12 distinct du-paths: 4 skip a loop, 6 need one iteration, 2 need two.'},

{id:'worked-wx',s:11,t:'Graphs for source code',h:'Worked example, part 1: the CFG and where w is written and read',
 idea:'<p>Here is the whole procedure on one short fragment, listed on the right. Its comments number the nodes, so the CFG follows the comments.</p>'+
  '<p><b>Step 1, the CFG.</b> Node 1 branches on m &gt; 0 to node 2 or node 3. Both reach node 4, which holds no statement. Node 4 branches on y &lt;= 10 to node 5 or node 6, and both reach node 7.</p>'+
  '<p><b>Step 2, defs and uses.</b> w is written at 1 (w = x), at 2 (w++) and at 3 (w = 2*w). It is read at 2, at 3 and at 7 (z = w + x). x is written at 5 and 6 and read at 1 and 7.</p>'+
  rev_eq('w&emsp; defs 1, 2, 3&emsp; uses 2, 3, 7')+rev_eq('x&emsp; defs 5, 6&emsp; uses 1, 7'),
 b:'<div id="rev-gwx1"></div>',after:'rev_gwx1',
 key:'Draw the CFG, then list the defs and uses of each variable node by node.'},

{id:'worked-wx2',s:11,t:'Graphs for source code',h:'Worked example, part 2: every du-path for w and x',
 idea:'<p><b>Step 3, follow each def forward</b> until the variable is read, or written again.</p>'+
  '<p>Is there a du-path for w from node 1 to node 7? <b>No.</b> Every path from 1 to 7 goes through node 2 or node 3, and both write w, so none is def-clear. The walker on the right shows it on [1, 2, 4, 5, 7].</p>'+
  '<p>Following each def of w gives six du-paths:</p>'+
  rev_eq('from 1&emsp; [1, 2], [1, 3]')+rev_eq('from 2&emsp; [2, 4, 5, 7], [2, 4, 6, 7]')+rev_eq('from 3&emsp; [3, 4, 5, 7], [3, 4, 6, 7]')+
  '<p>x is written at 5 and 6 and read at 7, giving [5, 7] and [6, 7]. Its use at node 1 has no def inside the fragment, so it pairs with nothing.</p>',
 b:'<div id="rev-gwx"></div>',after:'rev_gwx',
 key:'Follow each def forward until the variable is read or redefined; a redefinition ends every du-path through it.'},

{id:'check-cfg',s:11,t:'Check · CFG',h:'Where does the loop edge go?',
 q:'<p>A student draws the CFG for <code>x = 0; while (x &lt; y) { y = f(x, y); x = x + 1; }</code> with node 1 for x = 0, node 2 for the test, node 3 for the body and node 4 after the loop. Which edge leaves node 3?</p>',
 o:['(3, 1), so that x = 0 runs again before each test','(3, 2), back to the test of the loop','(3, 4), straight out of the loop after one pass','(3, 3), a self-loop for each extra iteration'],a:1,
 why:'After the body, control goes back to the loop test at node 2. Going back to 1 would rerun x = 0 on every iteration.',
 miss:{0:{why:'That is the common beginner mistake: the initialization runs once, before the loop, so the loop edge must skip it.',tag:'loop-to-init'},2:{why:'That makes the loop run at most once. The body always returns to the test, which decides whether to leave.',tag:'loop-exit-from-body'},3:{why:'That repeats the body without testing x &lt; y. Every iteration passes through the decision node.',tag:'loop-self-edge'}},
 whyNot:{0:'x = 0 runs only once.',2:'The exit edge leaves from the test node 2, not from the body.',3:'The body never repeats without the test.'},
 hint:'Which node decides whether the loop runs again?'},

{id:'finish',s:11,t:'Finish',finish:true}
);
