/* SWE 326 Chapter 9: concept items (multiple choice) with a miss reason and tag per wrong option. The book's exercise
   7.6 Q1 is the problem set courses/swe326/booklets/ex-7-6-1; generated sets: ex-7-6-atm (the ATM Withdraw graph) and
   ex-7-6-draw (a new use case to draw). Every count and path below is checked in ch9/_verify/keys.js. Standalone: every
   item that names the ATM graph shows it (fig), with the node numbers used in the chapter. */
var QB_INFO={title:'Practice questions',chapter:'Chapter 9',skipped:''};

/* The ATM Withdraw Funds activity graph, drawn inline as in the chapter (ch9_svg in content.js): rounded boxes are
   steps, diamonds are branches, guards in brackets; node numbers are the chapter's. */
var ch9q_ATM=ch9_svg({max:620});
var ch9q_PIN=ch9_svg({nodes:[1,2,3,4,5,6,7,8,9,10,11,12],vb:'262 160 842 262',out:false,max:620,title:'The PIN part of the ATM activity graph, nodes 1 to 12'});
var ch9q_KEY='<p class="muted">Rounded boxes are steps, diamonds are branches, and each edge out of a branch has its guard in brackets. A node with no way out is a final node.</p>';

QB.push(
/* ---------- 1 Use cases ---------- */
{id:'D9-N1',from:'new',sec:1,kind:'mcq',form:'Generated: definitions',src:'deck 9 s03; book 7.6',ansFrom:'ours',
 prompt:'<p>An ATM\'s use case diagram shows one actor, the ATM user, linked to three use cases: Withdraw Funds, Get Balance and Transfer Funds. What does node coverage on this diagram ask the tester to do?</p>',
 o:['Try each use case once','Test every alternative of each use case','Follow every path through each use case\'s steps','Run one test per actor'],a:0,
 miss:{1:{why:'That is edge coverage of the activity graph inside a use case. The diagram itself has no alternatives, only actors and ovals.',tag:'uc-diagram-nc'},2:{why:'That needs the elaborated text and its graph. On the diagram a node is a whole use case, so covering nodes only touches each one.',tag:'uc-diagram-nc'},3:{why:'Actors are not what the tests cover here; the nodes to cover are the use cases, and there are three of them.',tag:'uc-diagram-nc'}},
 why:'On the diagram each node is a whole use case, so node coverage is "try each use case once": three tests that say nothing about what can go wrong inside one. That is why the diagram alone is not useful for testing.'},

{id:'D9-N2',from:'new',sec:1,kind:'mcq',form:'Generated: definitions',src:'deck 9 s04 to s07; book 7.6',ansFrom:'ours',
 prompt:'<p>In an elaborated use case, which part models the choices and conditions that take a run off its main steps, such as "the PIN entered does not match"?</p>',
 o:['The precondition','The postcondition','The alternatives','The summary'],a:2,
 miss:{0:{why:'The precondition says what holds before the use case starts (the ATM shows its welcome message); it has no choices in it.',tag:'uc-elab-parts'},1:{why:'The postcondition says what holds after a successful run (funds withdrawn), not what can go differently on the way.',tag:'uc-elab-parts'},3:{why:'The summary is one line on the goal of the use case. The choices are listed separately, after the numbered steps.',tag:'uc-elab-parts'}},
 why:'The alternatives list the choices and conditions during execution; each one becomes a branch in the activity graph.'},

/* ---------- 2 From text to graph ---------- */
{id:'D9-N3',from:'new',sec:2,kind:'mcq',form:'Generated: definitions',src:'deck 9 s09; book 7.6',ansFrom:'ours',
 prompt:'<p>A tester turns a use case\'s text into an activity diagram. What does each numbered step of the description become?</p>',
 o:['A sequential branch (a diamond)','An action state (a rounded box)','An edge between two nodes','A guard on an edge'],a:1,
 miss:{0:{why:'Branches come from the alternatives, the decisions. A step is something the actor or the system does, so it is an action state.',tag:'uc-alt-as-step'},2:{why:'Edges come from the flow between steps, the order in which they happen, not from the steps themselves.',tag:'uc-alt-as-step'},3:{why:'Guards are the conditions on the edges out of a branch, taken from the alternatives, such as [card expired].',tag:'uc-alt-as-step'}},
 why:'Description steps become action states, alternatives become sequential branches with guarded edges, and the flow between steps becomes the edges.'},

{id:'D9-N4',from:'new',sec:2,kind:'mcq',form:'Generated: reasoning',src:'deck 9 s09; book 7.6',ansFrom:'ours',
 prompt:'<p>Why are data flow criteria (all-defs, all-uses, all-du-paths) not used on activity graphs built from use cases?</p>',
 o:['The graphs have too many loops for du-paths to be listed','Their predicates have too many clauses','The graphs have no final nodes','No variable is defined at one node and used at another'],a:3,
 miss:{0:{why:'The opposite holds: use case graphs have few loops, and those are tightly bounded. Loops are not what rules data flow out.',tag:'uc-traits'},1:{why:'Their predicates are simple, one condition in the users\' words. That is why logic coverage adds little, a different point.',tag:'uc-traits'},2:{why:'They do have final nodes, such as Eject Card and Print Welcome Message; test paths end there.',tag:'uc-traits'}},
 why:'Data flow criteria cover du-pairs, and a use case graph has none: its nodes are user-level steps, not definitions and uses of variables.'},

{id:'D9-N5',from:'new',sec:2,kind:'mcq',form:'Generated: reasoning',src:'deck 9 s09; book 7.6',ansFrom:'ours',
 prompt:'<p>On most graphs with a loop, complete path coverage is impossible. On activity graphs built from use cases it is often feasible. Why?</p>',
 o:['Their few loops are tightly bounded, such as three PIN tries','Use case graphs never contain a loop','Their predicates are simple, so every path is feasible','The scenarios are chosen by people, so there are few of them'],a:0,
 miss:{1:{why:'They can: the ATM graph has the wrong-PIN loop. What matters is that the loop is bounded.',tag:'uc-traits'},2:{why:'Simple predicates make logic coverage less useful; they do not make the number of paths finite.',tag:'uc-traits'},3:{why:'That is about specified path coverage. Complete path coverage takes every complete path, chosen or not.',tag:'uc-traits'}},
 why:'A bounded loop runs a fixed number of times at most, so the complete paths are finite and can be listed: 23 on the ATM graph.'},

/* ---------- 3 Covering the graph ---------- */
{id:'D9-N6',imp:1,keyWhy:'Node versus edge coverage counts on an activity graph.',from:'new',sec:3,kind:'mcq',form:'Generated: apply',src:'deck 9 s10, s11; book Figure 7.44 (numbering ours)',ansFrom:'ours',
 prompt:'<p>Below is the activity graph of the ATM Withdraw Funds use case, with its nodes numbered. What is the fewest test paths that achieve node coverage?</p>'+ch9q_ATM+ch9q_KEY,
 o:['1','3','4','9'],a:2,
 miss:{0:{why:'One long path cannot do it: a test path ends at a final node, and four nodes (3, 8, 19, 23) have no way out.',tag:'test-path-ends'},1:{why:'That counts the two Eject Card ends as one. Nodes 3 and 19 carry the same label but are different nodes, and each needs a test that ends there.',tag:'uc-final-count'},3:{why:'Nine is the edge coverage bound, one per edge into a final node. Node coverage only needs every node, so one test per final node.',tag:'nc-vs-ec'}},
 why:'There are four final nodes (3, 8, 19, 23), and each test path ends at one, so at least four tests. Four suffice if one of them takes the wrong-PIN loop once to pass node 11.'},

{id:'D9-N7',from:'new',sec:3,kind:'mcq',form:'Generated: apply',src:'deck 9 s10, s11; book Figure 7.44 (numbering ours)',ansFrom:'ours',
 prompt:'<p>For the same ATM activity graph, shown below, what is the fewest test paths that achieve edge coverage?</p>'+ch9q_ATM+ch9q_KEY,
 o:['4','9','10','28'],a:1,
 miss:{0:{why:'Four is the node coverage bound. Edge coverage needs every edge into a final node, and four nodes receive nine such edges.',tag:'nc-vs-ec'},2:{why:'That counts the balance-or-transfer exit at node 13 as an edge. It leaves this use case, so it is not an edge of this graph.',tag:'uc-final-count'},3:{why:'That gives every edge its own test. One test path takes many edges; only the edges into final nodes force separate tests.',tag:'uc-ec-final-count'}},
 why:'Edges into final nodes: 1 into 3, 3 into 8, 4 into 19, 1 into 23, so 9. A test path takes exactly one of them, so at least 9 tests, and 9 suffice: the main path plus one per alternative.'},

{id:'D9-N8',imp:1,keyWhy:'Infeasible versus no-path test paths in use case graphs.',from:'new',sec:3,kind:'mcq',form:'Generated: apply',src:'deck 9 s10; book 7.6',ansFrom:'ours',
 prompt:'<p>Below is the PIN part of the ATM activity graph. Branch 11 sends a wrong PIN back to Prompt for PIN while there have been fewer than 3 tries, and to Confiscate Card on the third. The figure stops at Prompt for Transaction (node 12). Which of these test paths can the ATM never run?</p>'+ch9q_PIN+ch9q_KEY,
 o:['[1, 2, 4, 5, 6, 8]','[1, 2, 4, 5, 6, 7, 9, 10, 11, 4, 5, 6, 7, 9, 10, 12]','[1, 2, 3]','[1, 2, 4, 5, 6, 7, 9, 10, 11, 8]'],a:3,
 miss:{0:{why:'That is an expired card, confiscated before any PIN is checked. Nothing stops a run from taking it.',tag:'uc-infeasible-vs-nopath'},1:{why:'One wrong PIN, then the right one: the count is 1 at node 11, so [< 3 tries] holds and the run goes back. A real run.',tag:'uc-infeasible-vs-nopath'},2:{why:'A card the ATM cannot read is ejected at once. Any unreadable card runs this path.',tag:'uc-infeasible-vs-nopath'}},
 why:'It reaches node 11 once, with the try count at 1, so [>= 3 tries] is false and (11, 8) cannot be taken. The path is in the graph but is infeasible; the real run loops three times.'},

{id:'D9-N9',from:'new',sec:3,kind:'mcq',form:'Generated: apply',src:'deck 9 s11; book 7.6',ansFrom:'ours',
 prompt:'<p>A test path of the ATM activity graph below ends <code>[..., 14, 15, 16, 19]</code>: branch 15 checks the account, branch 16 the daily limit, and the edge (16, 19) has the guard <code>[daily amount exceeded]</code>. Which input does this test need at branch 16?</p>'+ch9q_ATM+ch9q_KEY,
 o:['An account number the card cannot access','An amount larger than the customer\'s balance','An amount larger than the cash in the ATM','An amount above the daily withdrawal limit'],a:3,
 miss:{0:{why:'That makes [invalid account] true at the branch before, and the run would never reach the daily limit check.',tag:'uc-guard-input'},1:{why:'That is the input for [insufficient funds], the branch after the daily limit; this path never gets there.',tag:'uc-guard-input'},2:{why:'That is the input for [ATM out of funds], the last of the four checks; this path ends earlier.',tag:'uc-guard-input'}},
 why:'Test values come from reading the guards on the path as inputs: [daily amount exceeded] is made true by asking for more than the daily limit, with a valid account so the run gets that far.'},

{id:'D9-N10',from:'new',sec:3,kind:'mcq',form:'Generated: reasoning',src:'deck 9 s11; book 7.6',ansFrom:'ours',
 prompt:'<p>A tester turns a test path through a use case\'s activity diagram into a test case. Where does the expected result come from?</p>',
 o:['From the use case text: the steps and the alternative the path follows','From the guards on the path','From the node numbers on the path','From running the software and recording what it does'],a:0,
 miss:{1:{why:'Guards give the inputs, the conditions the test must make true. What the software should do then is in the use case text.',tag:'uc-expected'},2:{why:'The numbers only let us write the path down; they are not part of the use case.',tag:'uc-expected'},3:{why:'That records what the software does, not what it should do. A test compares the run against the requirement.',tag:'uc-expected'}},
 why:'The use case says what should happen: the alternative for a daily limit says the ATM shows an apology, ejects the card and shows the welcome message. That is the expected result.'},

/* ---------- 4 Scenarios ---------- */
{id:'D9-N11',from:'new',sec:4,kind:'mcq',form:'Generated: definitions',src:'deck 9 s11; book 7.6.1',ansFrom:'ours',
 prompt:'<p>What is a use case scenario?</p>',
 o:['One alternative of the use case, such as "card lost"','A complete path through the use case graph that makes sense to the users','Any path between two branches of the graph','A test requirement of edge coverage'],a:1,
 miss:{0:{why:'An alternative is one choice inside the use case. A scenario is a whole run, from the start to an end, that may take an alternative.',tag:'uc-scenario-def'},2:{why:'A scenario is complete: it starts at the initial node and ends at a final node, like a test path.',tag:'uc-scenario-def'},3:{why:'Edge coverage requirements are single edges. Scenarios are whole paths, used as the set S of specified path coverage.',tag:'uc-scenario-def'}},
 why:'A scenario is an instance of a use case: a complete path through its graph that makes semantic sense to the users.'},

{id:'D9-N12',from:'new',sec:4,kind:'mcq',form:'Generated: apply',src:'deck 9 s10, s11; book 7.6.1',ansFrom:'ours',
 prompt:'<p>In the ATM activity graph below, a run may enter up to two wrong PINs and still continue with the right one; a third wrong PIN loses the card. How many complete paths end with Dispense Cash, Print Receipt, Eject Card and Print Welcome Message (nodes 20 to 23)?</p>'+ch9q_ATM+ch9q_KEY,
 o:['1','2','3','4'],a:2,
 miss:{0:{why:'That ignores the loop. The same withdrawal can come after 0, 1 or 2 wrong PINs, and each is a different path.',tag:'uc-loop-count'},1:{why:'That forgets the path with no wrong PIN, the main success path itself.',tag:'uc-loop-count'},3:{why:'That counts three wrong PINs too, but the third sends the run to Confiscate Card, not to the cash.',tag:'uc-loop-count'}},
 why:'The path to the cash is the same after the PIN, and before it the loop runs 0, 1 or 2 times: 3 complete paths.'},

{id:'D9-N13',from:'new',sec:4,kind:'mcq',form:'Generated: reasoning',src:'deck 9 s11; book 7.6.1',ansFrom:'ours',
 prompt:'<p>Specified path coverage on a use case\'s activity diagram takes the scenarios as its set of paths S. When is it the same as complete path coverage?</p>',
 o:['When the scenarios together cover every edge','When the graph has no loops','When the tester takes every complete path as a scenario','When every scenario is feasible'],a:2,
 miss:{0:{why:'Covering every edge makes SPC subsume edge coverage; complete path coverage asks for every path, far more than every edge.',tag:'uc-spc-subsumes'},1:{why:'With no loops the complete paths are finite, but SPC still takes only the paths people chose.',tag:'uc-spc-subsumes'},3:{why:'Feasibility decides whether a scenario can run, not how many paths S holds.',tag:'uc-spc-subsumes'}},
 why:'SPC requires the paths in S. If S is every complete path, its requirements are exactly those of complete path coverage.'},

{id:'D9-N14',from:'new',sec:4,kind:'mcq',form:'Generated: definitions',src:'deck 9 s12',ansFrom:'ours',
 prompt:'<p>Each level of software design gives a model that feeds one level of testing. Which test level does activity diagram coverage, built from use cases at requirements analysis, serve?</p>',
 o:['Unit test','Acceptance test','Integration test','System test'],a:1,
 miss:{0:{why:'Unit tests come from the code, through control flow graphs.',tag:'vmodel-pair'},2:{why:'Integration tests are fed by subsystem design and specification coverage.',tag:'vmodel-pair'},3:{why:'System tests are fed by architectural design and FSM coverage.',tag:'vmodel-pair'}},
 why:'Requirements analysis writes the use cases; their activity graphs drive acceptance tests: does the software do what its users asked?'}
);
