/* SWE 326 Chapter 9: Graphs from use cases, activity graphs and scenarios (deck 9 of the course).
   Story: STORY.md. A use case's text hides a graph: steps become action states, alternatives become branches. The ATM
   Withdraw Funds graph is built sentence by sentence, covered by nodes and edges, and its 3-PIN loop shows a test path
   that cannot run. Scenarios are complete paths; specified path coverage uses them. Slide ids are stable; never rename.
   Writing rules: short paragraphs, notation on display lines (ch9_eq), one <b> per slide, each definition followed by
   the same definition worked on the ATM graph. */
var LESSON={name:'Graphs from use cases: activity graphs and scenarios',
  sections:['Start','Use cases','From text to graph','Covering the graph','Scenarios'],
  keyPoints:[
   'A use case diagram (actors and ovals) is a graph, but node coverage on it only means "try each use case once".',
   'A use case is elaborated in text: numbered steps (the description) and alternatives (choices and conditions during execution).',
   'Find a graph, then cover it: description steps become action states, alternatives become sequential branches, the flow between steps becomes edges.',
   'Activity graphs from use cases have few loops (tightly bounded), simple predicates and no du-pairs, so node and edge coverage are the criteria that apply.',
   'Test values come from the node labels and the branch predicates read as inputs.',
   'A test path in the graph may be infeasible: [1, 2, 4, 5, 6, 7, 9, 10, 11, 8] confiscates the card after one wrong PIN, which the 3-try rule forbids.',
   'A scenario is a complete path through the use case graph that makes sense to users. Specified path coverage with S = the scenarios; all paths as scenarios is complete path coverage.',
   'Specified path coverage does not necessarily subsume edge coverage, but scenarios should be chosen so that it does.'],
  reading:'Introduction to Software Testing, 2nd edition: section 7.6'};

function ch9_tab(head,rows,cls){return '<table class="plain ch9-tab'+(cls?' '+cls:'')+'">'+(head?'<tr>'+head.map(function(h){return '<th>'+h+'</th>'}).join('')+'</tr>':'')+
  rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</table>'}
function ch9_eq(s){return '<p class="ch9-eq">'+s+'</p>'}
function ch9_def(term,text){return '<p class="ch9-def"><span class="ch9-dt">'+term+':</span> '+text+'</p>'}
function ch9_sym(items){return '<ul class="ch9-sym">'+items.map(function(x){return '<li><span class="ch9-dt">'+x[0]+'</span> '+x[1]+'</li>'}).join('')+'</ul>'}

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 326 · Chapter 9',h:'Graphs from use cases: testing from the requirements',hero:true,
 idea:'<p>The last chapter took graphs from design specifications. This one goes earlier still, to the requirements, written before any design or code.</p>'+
  '<p>Requirements are often written as <b>use cases</b>: what a user does with the software, step by step, and what can go differently. Their text hides a graph.</p>'+
  '<p>You will turn the text of one use case, withdrawing cash from an ATM, into that graph, sentence by sentence. Then you will cover it with the criteria you know, and see why one path in it can never run.</p>',
 b:ch9_tab(['Section','What you will be able to do'],[
   ['Use cases','Read a use case diagram and its elaborated text: steps, alternatives, pre- and postconditions'],
   ['From text to graph','Draw the activity graph of a use case: action states, branches, guards'],
   ['Covering the graph','Give test paths for node and edge coverage, turn them into test values, spot infeasible paths'],
   ['Scenarios','List scenarios and use them for specified path coverage']]),
 key:'A use case\'s text becomes an activity graph; node coverage, edge coverage and scenarios cover it.'},

/* ===================== 1 Use cases ===================== */
{id:'use-cases',s:1,t:'Use cases',h:'A use case diagram is a graph, but a thin one',
 idea:'<p>UML use cases are often used to express software requirements. They describe the workflow of an application: what happens, in which order, as a user works with it.</p>'+
  ch9_sym([['Actor','a human or a software component that uses the software being modelled; drawn as a stick figure'],['Use case','one thing the actor does with the software; drawn as an oval']])+
  '<p>On the right, the actor is an ATM user with three use cases: Withdraw Funds, Get Balance and Transfer Funds.</p>'+
  '<p>The diagram is a graph, so a tester could ask for node coverage. Here that means "try each use case once": three tests, and nothing about what can go wrong inside one. <b>Use case diagrams by themselves are not useful for testing.</b></p>',
 b:'<div id="ch9-ucd"></div>',after:'ch9_ucd',
 key:'Actors (stick figures) and use cases (ovals). Node coverage on the diagram is only "try each use case once".'},

{id:'elaboration',s:1,t:'Use cases',h:'The text behind a use case',
 idea:'<p>Use cases are usually <i>elaborated</i>: documented in text with the details of operation. On the right is the elaboration of Withdraw Funds.</p>'+
  '<p>A name, a one-line summary, the actor, and a <i>precondition</i>, what must hold before it starts: the ATM shows its welcome message. A <i>postcondition</i> closes it: funds have been withdrawn.</p>'+
  '<p>The <i>description</i> is the main run, 14 numbered steps. The first eight, in grey, are shared by all three ATM use cases.</p>'+
  '<p>The <i>alternatives</i>, under the select on the right, model the choices and conditions during execution: a card the ATM cannot read, a wrong PIN, an empty ATM. <b>The steps and the alternatives together are what we will turn into a graph.</b></p>',
 b:'<div id="ch9-uc"></div>',after:'ch9_uc',
 key:'Elaboration: numbered steps (description) plus alternatives (choices and conditions), with pre- and postconditions.'},

/* ===================== 2 From text to graph ===================== */
{id:'find-graph',s:2,t:'From text to graph',h:'Find a graph, then cover it',
 idea:'<p>What does a page of text have to do with graphs? Testers follow a rule of thumb: <i>find a graph, then cover it</i>. Here the graph is an <b>activity diagram</b>, a UML diagram of the flow among activities; for a use case, each activity is a step the user sees.</p>'+
  '<p>It has two kinds of nodes, and the text says which is which:</p>'+
  ch9_sym([['Action state','a rounded box; one per description step'],['Sequential branch','a diamond; one per decision, from an alternative'],['Edge','the flow from one step to the next']])+
  '<p>Each edge out of a branch carries a <i>guard</i>, the condition for taking it, in brackets:</p>'+
  ch9_eq('[card recognized]   [card not recognized]')+
  '<p>On the right, the first two sentences of Withdraw Funds.</p>',
 after:'ch9_mini',
 b:'<div id="ch9-mini"></div>'+ch9_tab(['In the use case text','In the activity graph'],[
   ['1. Customer inserts an ATM Card into the ATM Card Reader.','action state <code>Insert ATM Card</code>'],
   ['2. If the system can recognize the card, it reads the card number.<br><i>Alternative:</i> if it cannot, the card is ejected.','a branch with two guards: <code>[card recognized]</code> goes on, <code>[card not recognized]</code> goes to <code>Eject Card</code>'],
   ['The order of the steps','an edge from each node to the next']]),
 key:'Description steps become action states (boxes); alternatives become sequential branches (diamonds) with guards; the flow becomes edges.'},

{id:'build-graph',s:2,t:'From text to graph',h:'The ATM text becomes a graph, sentence by sentence',
 idea:'<p>On the right is the whole use case drawn as an activity graph. The buttons above it go back through the text; each one shows a sentence and, in blue, what it adds.</p>'+
  '<p>The method is the same at every sentence:</p>'+
  '<ol class="ch9-ol"><li>A step the actor or system performs: add an action box.</li><li>An "if" with alternatives: add a diamond, one guarded edge per outcome.</li><li>Connect it to the step before.</li></ol>'+
  '<p>The text and the graph do not match one to one. Steps 7 and 8 merge into one box; step 5 checks two things, so it gives two diamonds; step 10 gives four.</p>'+
  '<p>The small numbers in the nodes are not part of UML. <b>We number the nodes so that paths can be written</b>, as in [1, 2, 3].</p>',
 b:'<div id="ch9-build"></div>',after:'ch9_build',
 key:'Read the text in order: a step adds a box, an alternative adds a diamond with guards; number the nodes to write paths.'},

{id:'graph-traits',s:2,t:'From text to graph',h:'What a use case graph looks like, and what that rules out',
 idea:'<p>Activity graphs built from use cases usually share three traits, and each one decides which criteria are worth using.</p>'+
  '<p><i>Few loops</i>, and those tightly bounded. The ATM graph has one, a wrong PIN going back to Prompt for PIN, and it runs at most three times. So the number of complete paths is often finite, and complete path coverage is often feasible.</p>'+
  '<p><i>Simple predicates</i>. Each guard is one condition in the users\' words, such as [card expired], so the logic criteria of later chapters add little.</p>'+
  '<p><i>No du-pairs</i>. The nodes are user steps; no variable is defined in one and used in another. Data flow criteria do not apply.</p>'+
  '<p><b>What is left are node coverage and edge coverage, plus scenarios.</b> Switch between the loop and the predicates on the right.</p>',
 b:'<div id="ch9-full"></div>',after:'ch9_full',
 key:'Few, bounded loops; one-condition guards; no du-pairs. So node and edge coverage (and scenarios) apply; logic and data flow do not.'},

{id:'check-build',s:2,t:'Check · From text to graph',h:'Box or diamond?',
 q:'<p>A use case for a ticket machine has the step "5. System checks that the ticket is valid." and the alternative "If the ticket has expired, the system displays an error and returns the ticket." How does this go into the activity graph?</p>',
 o:['An action box for the check, then a diamond with [ticket valid] and [ticket expired] edges','One action box for step 5 and one for the alternative, joined by an edge','A diamond only, since an alternative is the same thing as a step','Nothing new: alternatives stay in the text and only the steps are drawn'],a:0,
 why:'The check itself is something the system does, so it is an action state, like Check PIN in the ATM graph. The alternative is a decision with two outcomes, so it becomes a sequential branch with one guarded edge each.',
 whyNot:{1:'An alternative is a decision, not a step; it needs a diamond with two ways out.',2:'The check is an action the system performs; the branch only decides where to go after it.',3:'Alternatives are what give the graph its branches; without them there would be one path.'},
 miss:{1:{why:'That draws the alternative as a step. An alternative is a choice between outcomes, so it becomes a diamond with one guarded edge per outcome.',tag:'uc-alt-as-step'},2:{why:'That merges the action into the decision. Checking is a step the system performs (a box, like Check PIN); the diamond only splits on its result.',tag:'uc-alt-as-step'},3:{why:'That leaves out the alternatives. They are exactly what make the graph branch; a graph of the steps alone has a single path to test.',tag:'uc-alt-dropped'}},
 hint:'In the ATM graph, what is Check PIN, and what comes right after it?',src:'Use case text to activity graph'},

/* ===================== 3 Covering the graph ===================== */
{id:'node-cov',s:3,t:'Covering the graph',h:'Node coverage: tests come from the labels',
 idea:'<p>Node coverage asks for test paths that visit every node. A test path starts at the initial node, Insert ATM Card, and ends at a final node. This graph has four: 3, 8, 19 and 23. A test stops at the first one it reaches, so at least four tests.</p>'+
  '<p>On the right, four tests visit all 23 nodes. t4 has to pass node 11, so it enters one wrong PIN before the right one:</p>'+
  ch9_eq('t4 = [1, 2, 4, 5, 6, 7, 9, 10, 11, 4, ..., 23]')+
  '<p><b>Test case values come from reading the labels and guards as inputs.</b> t4 becomes: insert a valid card, enter a wrong PIN, enter the right PIN, choose withdraw, pick a valid account, ask for an amount within every limit.</p>'+
  '<p>Leave a test out on the right: the nodes only it reaches turn red.</p>',
 b:'<div id="ch9-nc"></div>',after:'ch9_nc',
 key:'NC on the ATM graph: four final nodes, four tests. Test values: read each node label and guard on the path as an input.'},

{id:'edge-cov',s:3,t:'Covering the graph',h:'Edge coverage: the main path plus one test per alternative',
 idea:'<p>Edge coverage asks for every one of the 28 edges. Count the edges that end at a final node: one into 3, three into 8, four into 19, one into 23. A test ends with exactly one of them, so</p>'+
  ch9_eq('1 + 3 + 4 + 1 = 9 tests at least')+
  '<p>Nine tests do it, listed on the right. Read their names: one is the main success path, and every other one is an alternative from the use case text. The wrong-PIN loop edge (11, 4) rides along in t4.</p>'+
  '<p><b>On a use case graph, edge coverage means testing every alternative at least once.</b> Node coverage did not: its four tests never tried a lost card or an empty ATM.</p>'+
  '<p>Leave out t6 on the right and see which edge only it covers.</p>',
 b:'<div id="ch9-ec"></div>',after:'ch9_ec',
 key:'EC on the ATM graph: 9 edges end at final nodes, so 9 tests: the main path plus one per alternative.'},

{id:'pin-limit',s:3,t:'Covering the graph',h:'The 3-PIN limit: a path the ATM never runs',
 idea:'<p>For the three-wrong-PINs alternative, the shortest test path in the graph seems to be</p>'+
  ch9_eq('[1, 2, 4, 5, 6, 7, 9, 10, 11, 8]')+
  '<p>Every edge exists, so it is a test path. But node 11 decides with [&lt; 3 tries] and [&gt;= 3 tries], and the try count is a variable inside the ATM, not something the graph records. On the first visit it is 1, so the edge (11, 8) cannot be taken.</p>'+
  '<p><b>The path is infeasible</b>: no input makes the software follow it. The feasible test goes round the loop three times, which is why the three-wrong-PINs test for edge coverage is so long.</p>'+
  '<p>Domain knowledge rules out more. Taking the loop and then [card expired] would mean the card expired between two PIN tries.</p>',
 b:'<div id="ch9-pin"></div>',after:'ch9_pin',
 key:'A test path in the graph can be infeasible: the try count is not in the graph, so [..., 11, 8] needs three visits to 11.'},

{id:'check-ec',s:3,t:'Check · Covering the graph',h:'How many tests for edge coverage?',
 q:'<p>A use case graph has one initial node and three final nodes. Two edges end at the first final node, three at the second and one at the third. What is the fewest test paths that can meet edge coverage?</p>',
 o:['3','6','4','5'],a:1,
 why:'A test path ends at a final node, so it takes exactly one edge into a final node. Six such edges, so at least six tests; edge coverage on a use case graph is one test per edge into the end.',
 whyNot:{0:'Three tests reach every final node, which is node coverage of the ends, not every edge into them.',2:'One test cannot take two different edges into the same final node.',3:'Every edge into a final node needs its own test, including the one into the third node.'},
 miss:{0:{why:'That counts final nodes, the bound for node coverage. Edge coverage needs every edge into them, and each test takes only one.',tag:'uc-ec-final-count'},2:{why:'That lets one test reuse a final node it already ended at. A test path ends at its final node, so it takes one edge into one final node.',tag:'uc-ec-final-count'},3:{why:'That forgets one group. Two plus three plus one is six edges into the ends, and each needs its own test.',tag:'uc-ec-final-count'}},
 hint:'How many edges into a final node can one test path take?',src:'Edge coverage on use case graphs'},

{id:'check-feas',s:3,t:'Check · Covering the graph',h:'Why can that path not run?',
 q:'<p>In the ATM graph, branch 11 has the guards <code>[&lt; 3 tries]</code> back to Prompt for PIN and <code>[&gt;= 3 tries]</code> to Confiscate Card (node 8). Why is the test path [1, 2, 4, 5, 6, 7, 9, 10, 11, 8] infeasible?</p>',
 o:['There is no edge from 11 to 8 in the graph','It visits node 11 once, when the try count is 1, so [>= 3 tries] is false','A test path may not end at Confiscate Card, which is not a final node','It skips Check PIN, so the PIN is never checked'],a:1,
 why:'The graph has every edge on the path, so it is a test path. But the guard on (11, 8) needs three tries, and on the first visit to 11 the count is 1. The count lives in the software, not in the graph.',
 whyNot:{0:'The edge (11, 8) is in the graph; that is what [>= 3 tries] labels.',2:'Confiscate Card has no edge out, so it is a final node.',3:'Node 9, Check PIN, is on the path.'},
 miss:{0:{why:'That confuses infeasible with not a path. The edge exists; the run cannot take it because the guard is false at that moment.',tag:'uc-infeasible-vs-nopath'},2:{why:'That misreads the drawing. Nothing leaves Confiscate Card, so a test path may end there.',tag:'uc-infeasible-vs-nopath'},3:{why:'That misreads the path. 9 is Check PIN and it is on the path; the problem is the try count at 11.',tag:'uc-infeasible-vs-nopath'}},
 hint:'What is the try count the first time a run reaches node 11?',src:'The 3-PIN limit'},

/* ===================== 4 Scenarios ===================== */
{id:'scenarios',s:4,t:'Scenarios',h:'Scenarios: complete paths that make sense to users',
 idea:'<p>One more criterion is built from scenarios.</p>'+
  ch9_def('Use case scenario','an instance of a use case: a complete path through the use case graph. It should make sense to the users, and it is often written down when the use case is.')+
  '<p>Worked on the ATM: how many complete paths are there? Without the 3-try rule, none could be counted, since the loop could run for ever. With it, they can be listed, grouped on the right by how the run ends:</p>'+
  ch9_eq('23 complete paths')+
  '<p>Four of them have the card turn expired or lost between two PIN tries. <b>Domain knowledge drops them: 19 scenarios.</b> The bounded loop is what made a finite list possible.</p>',
 b:ch9_tab(['How the run ends','Wrong PINs first','Paths'],[
   ['Card not recognized','none','1'],
   ['Card expired, or card lost','none','2'],
   ['<s>Card expired, or lost, on try 2 or 3</s>','1 or 2','<s>4</s> dropped'],
   ['Three wrong PINs, card confiscated','3','1'],
   ['Invalid account, daily limit, account funds, ATM funds, or cash dispensed','0, 1 or 2','5 × 3 = 15'],
   ['<b>Scenarios</b>','','<b>19</b>']]),
 key:'Scenario: a complete path through the use case graph that makes sense to users. ATM: 23 complete paths, 19 scenarios.'},

{id:'spc',s:4,t:'Scenarios',h:'Specified path coverage, with S = the scenarios',
 idea:'<p>Recall specified path coverage (SPC): the test requirements are a given set S of paths. For a use case, S is simply the set of scenarios.</p>'+
  ch9_eq('SPC:  TR = S = the scenarios')+
  '<p>If the tester takes every complete path as a scenario, SPC is the same as complete path coverage.</p>'+
  '<p>But people choose scenarios. On the right are the three scenarios people name first: cash with the right PIN, cash after one wrong PIN, and a card the ATM cannot read. They miss seven edges, every failed check. So <b>SPC does not necessarily subsume edge coverage</b>, nor node coverage.</p>'+
  '<p>Choosing scenarios that skip edges would probably be a mistake. In practice, scenarios are chosen so that they cover every edge. Put the others back on the right.</p>',
 b:'<div id="ch9-spc"></div>',after:'ch9_spc',
 key:'SPC with S = the scenarios; all complete paths gives CPC. SPC need not subsume EC, but scenarios should be chosen so that it does.'},

{id:'levels',s:4,t:'Scenarios',h:'Where each graph of the course sits',
 idea:'<p>Use case graphs close a series. Every graph so far comes from one level of software design, and each level\'s graph feeds the test level that checks it.</p>'+
  '<p>On the right, read each row from the left. Requirements analysis writes the use cases, and their activity graphs drive acceptance tests: does the software do what its users asked?</p>'+
  '<p>At the other end, implementation writes the code, and its control flow graphs drive unit tests.</p>'+
  '<p><b>The criteria never changed: nodes, edges, paths. Only the source of the graph did.</b></p>',
 b:ch9_tab(['Design level','Test level','Graph coverage on'],[
   ['Requirements analysis','Acceptance test','activity diagrams (this chapter)'],
   ['Architectural design','System test','finite state machines'],
   ['Subsystem design','Integration test','specifications'],
   ['Detailed design','Module test','call graphs'],
   ['Implementation','Unit test','control flow graphs']]),
 key:'Activity diagrams for acceptance tests, FSMs for system tests, specifications for integration, call graphs for modules, CFGs for units.'},

{id:'check-spc',s:4,t:'Check · Scenarios',h:'Scenarios and edge coverage',
 q:'<p>A tester meets specified path coverage on a use case graph, with S = the scenarios the users wrote. Does the test set also meet edge coverage?</p>',
 o:['Yes, because SPC subsumes edge coverage, as complete path coverage does','Yes, because every scenario is a complete path through the graph','Only if the chosen scenarios together take every edge','No, because scenarios never include the alternatives'],a:2,
 why:'People choose the scenarios, so a set may skip edges, as the three favourite ATM scenarios skip every failed check. SPC subsumes edge coverage only when the scenarios cover every edge, which is how they should be chosen.',
 whyNot:{0:'Only SPC with every complete path in S is CPC; a chosen S may skip edges.',1:'Each scenario is complete, but the set may still leave edges out.',3:'Scenarios can include alternatives; a card not recognized is one.'},
 miss:{0:{why:'That treats any SPC like CPC. Only when S holds every complete path is it CPC; people pick S, and it can miss edges.',tag:'uc-spc-subsumes'},1:{why:'That reads complete as covering. A complete path runs from start to end, but a few of them can still miss many edges.',tag:'uc-spc-subsumes'},3:{why:'That is too strong. Scenarios may follow alternatives, as the card-not-recognized one does; the risk is only that some are left out.',tag:'uc-spc-subsumes'}},
 hint:'Who chooses the set S, and what could they leave out?',src:'Specified path coverage with scenarios'},

{id:'finish',s:4,t:'Finish',finish:true}
);
