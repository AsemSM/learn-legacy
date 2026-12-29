/* SWE 326 Chapter 8: Graphs from specifications, sequencing constraints and finite state machines (deck 8 of the course).
   Story: STORY.md. Two kinds of specification become graphs: call-order rules (FileADT, checked statically on a client's
   CFG and dynamically by tests that try to break each rule) and state behaviour (FSMs, covered with NC/EC/EPC, derived for
   Watch in four ways). Figures are redrawn at the slides' layout. Slide ids are stable; never rename them. */
var LESSON={name:'Graphs from specifications: sequencing constraints and state machines',
  sections:['Start','Sequencing constraints','Static and dynamic checking','Finite state machines','Deriving an FSM: Watch'],
  keyPoints:[
   'A design specification describes what behaviour the software should show; it is a model, and the implementation may not exactly reflect it.',
   'A sequencing constraint is a rule on the order in which methods may be called: explicit, implicit (a precondition) or not written, in which case the tester derives it.',
   'Must: breaking the rule is a fault. Should: a potential fault, the software will not necessarily fail.',
   'Static checking asks whether the client\'s graph has a path that breaks a rule, such as [1, 3, 4, 6] (open to close with no write) or [7, 3, 4] (write after close).',
   'A static violation may be infeasible, and deciding that is undecidable. Dynamic checking writes test requirements that try to violate every rule; if the program is correct, all are infeasible.',
   'An FSM: nodes are states (sets of values of key variables), edges are transitions. Guards must be true for a transition; triggering events cause it.',
   'State, transition and transition-pair coverage are node, edge and edge-pair coverage. The tester chooses initial and final states.',
   'Watch: combining CFGs (not states, return nondeterminism), software structure (subjective), state variables (81 states, 9 when modes are independent, next is nondeterministic), specifications (cleanest).'],
  reading:'Introduction to Software Testing, 2nd edition: section 7.5'};

function ch8_tab(head,rows,cls){return '<table class="plain ch8-tab'+(cls?' '+cls:'')+'">'+(head?'<tr>'+head.map(function(h){return '<th>'+h+'</th>'}).join('')+'</tr>':'')+
  rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</table>'}
function ch8_code(lines){return '<pre class="code ch8-pre">'+lines.map(function(l){return l.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}).join('\n')+'</pre>'}

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 326 · Chapter 8',h:'Graphs from specifications: testing the rules before the code',hero:true,
 idea:'<p>Every graph so far came from code: control flow graphs, call graphs. But tests can be designed before the code exists, and some rules never show in the code at all. This chapter takes its graphs from the <b>specification</b> instead, in two ways.</p>'+
  '<p>First, rules about the order in which a class\'s methods may be called. A program that uses the class is checked against those rules, statically by looking for a path in its graph that breaks one, and dynamically by tests that try to break each one.</p>'+
  '<p>Second, <b>finite state machines</b>: graphs of how a program\'s key variables change. Covering them uses criteria you already know. Drawing them is the hard part, and a digital watch shows four ways to try.</p>',
 b:ch8_tab(['Section','What you will be able to do'],[
   ['Sequencing constraints','Find the rules on call order, implicit ones included, and tell must rules from should rules'],
   ['Static and dynamic checking','List the paths in a client\'s graph that break each rule, and write the dynamic test requirements'],
   ['Finite state machines','Read states, transitions, guards and triggers; cover an FSM by state, transition and transition pair'],
   ['Deriving an FSM: Watch','Derive an FSM from code four ways, count its states, and weigh the trade-offs']]),
 key:'Two graphs from a specification: call-order rules checked on a client\'s graph, and finite state machines.'},

/* ===================== 1 Sequencing constraints ===================== */
{id:'design-specs',s:1,t:'Sequencing constraints',h:'A specification is a model of what the software should do',
 idea:'<p>A <b>design specification</b> describes aspects of the behaviour the software should show. It is written for the design, not read off the code, so it may or may not reflect the implementation; more accurately, the implementation may not exactly reflect the specification. That gap is what tests built from a specification can find. Because a specification describes behaviour above the level of code, design specifications are often called <b>models</b> of the software.</p>'+
  '<p>This chapter uses two kinds of description. <b>Sequencing constraints</b> on class methods say in which order calls are allowed. <b>State behaviour</b> descriptions say which states the software can be in and how it moves between them. Each one becomes a graph, and graphs are what our coverage criteria work on.</p>',
 b:ch8_tab(['Description','The graph it gives','What we look for'],[
   ['Sequencing constraints on methods','The control flow graph of a client, each node labelled with the calls it makes','Paths that break a rule'],
   ['State behaviour','A finite state machine: states as nodes, transitions as edges','Tests that cover states, transitions and pairs of transitions']]),
 key:'Design specification = a model of intended behaviour; here, sequencing constraints and state behaviour.'},

{id:'constraints',s:1,t:'Sequencing constraints',h:'Methods that never call each other still have an order',
 idea:'<p>A class <code>Stack</code> has <code>push</code>, <code>pop</code> and <code>isEmpty</code>. None of them calls another, so the call graph of the class has three nodes and no edges: nothing to cover. Yet a test of a stack is a sequence of method calls, and not every sequence makes sense. Popping before anything was pushed is the obvious case.</p>'+
  '<p>A <b>sequencing constraint</b> is a rule that imposes constraints on the order in which methods may be called. Such rules give an easy and effective way to choose which call sequences to test.</p>'+
  '<p>A constraint may be expressed explicitly, in documentation; implicitly, as a precondition; or not at all. When it is missing, testers derive it themselves: from the design documents, from the requirements documents, by asking the developers, and only as the last choice by reading the implementation.</p>',
 b:ch8_code(['class Stack','   public void push (Object o)','   public Object pop ( )','   public boolean isEmpty ( )'])+
  ch8_tab(['Where a constraint is found','Example'],[['Written explicitly','Documentation: "push before pop"'],['Implied','A precondition on <code>pop</code>: the stack is not empty'],['Not written','The tester asks, or reads the design, the requirements and last of all the code']]),
 key:'Sequencing constraint: a rule on the order in which methods may be called.'},

{id:'queue',s:1,t:'Sequencing constraints',h:'An implicit constraint hides in a precondition',
 idea:'<p>A <b>precondition</b> is a condition that must hold when a method is called; a <b>postcondition</b> is what the method guarantees when it returns. A queue\'s <code>deQueue()</code> has the precondition "at least one element must be on the queue", and <code>enQueue(e)</code> the postcondition "e is on the end of the queue".</p>'+
  '<p>Neither line names the other method. But the only way an element can be on the queue is that <code>enQueue()</code> ran earlier, so the precondition implies a sequencing constraint: <code>enQueue()</code> must be called before <code>deQueue()</code>.</p>'+
  '<p>The example also shows what such a rule cannot say. One <code>enQueue()</code> followed by two <code>deQueue()</code> calls obeys "enQueue before deQueue", yet the second call finds the queue empty. Having at least as many enQueue calls as deQueue calls is a matter of the queue\'s state, handled by the state behaviour techniques later in this chapter.</p>',
 b:ch8_code(['public int deQueue ()','{','   // Pre: At least one element must be on the queue.','   ...','public enQueue (int e)','{','   // Post: e is on the end of the queue.','   ...'])+
  ch8_tab(['Call sequence','Rule "enQueue before deQueue"','Precondition'],[
   ['<code>deQueue()</code>','broken','broken'],['<code>enQueue(), deQueue()</code>','holds','holds'],['<code>enQueue(), deQueue(), deQueue()</code>','holds','broken by the second deQueue']]),
 key:'A precondition can imply a call order; counting calls needs state, not a sequencing constraint.'},

{id:'fileadt',s:1,t:'Sequencing constraints',h:'Six rules for a file, and the words must and should',
 idea:'<p>Class <code>FileADT</code> has three methods: <code>open(String fName)</code> opens the file named fName, <code>close()</code> closes it and makes it unavailable, and <code>write(String textLine)</code> writes a line of text to it. Six sequencing constraints apply; they are listed on the right.</p>'+
  '<p>Read the verbs closely. When a rule says <b>must</b>, a violation is a fault. When it says <b>should</b>, a violation is a potential fault: the software will not necessarily fail. Rule 4 is the only should rule. Closing a file that was never written may mean a forgotten write, or may be harmless.</p>'+
  '<p>Rules 3, 5 and 6 say "unless ... in between", so they judge each call against the calls since the last open or close. The model opens on <code>open(f), close()</code>, which breaks rule 4. Add calls and watch which rule each one breaks.</p>',
 b:'<div id="ch8-seq"></div>',after:'ch8_seqModel',
 key:'FileADT: rules 1, 2, 3, 5, 6 are must (a fault); rule 4, write before close, is should (a potential fault).'},

{id:'check-rule',s:1,t:'Check · Sequencing constraints',h:'Which rule does the last call break?',
 q:'<p>A client of FileADT runs <code>open(f)</code>, <code>write(t)</code>, <code>close()</code>, <code>write(t)</code>. Which rule does the last call break?</p>',
 o:['Rule 1: an open(f) must be executed before every write(t)','Rule 3: no write(t) after a close() unless an open(f) is in between','Rule 4: a write(t) should be executed before every close()','No rule: the file was opened at the start, so writing is allowed'],a:1,
 why:'The last write comes after a close, and no open lies between them. That is exactly rule 3, a must rule, so it is a fault.',
 whyNot:{0:'An open does come before that write, at call 1; rule 1 holds.',2:'The close at call 3 had a write before it.',3:'The open at call 1 was cancelled by the close at call 3.'},
 miss:{0:{why:'That reads rule 1 as "an open just before each write". Rule 1 only needs some open earlier, and call 1 is one; the close-then-write case is what rule 3 is for.',tag:'seq-rule-mixup'},2:{why:'That looks at the wrong call. Rule 4 is about each close: the close at call 3 has the write at call 2 before it.',tag:'seq-rule-mixup'},3:{why:'That treats an open as lasting forever. The close at call 3 ended it, and rule 3 asks for a new open before the next write.',tag:'seq-between-ignored'}},
 hint:'Look at what happened between the last close() and the last write(t).',src:'FileADT sequencing constraints'},

/* ===================== 2 Static and dynamic checking ===================== */
{id:'static-a',s:2,t:'Static and dynamic checking',h:'Static checking: is there a path that breaks a rule?',
 idea:'<p>A class that uses FileADT is a <b>client</b>. Draw the client\'s control flow graph and label each node with the FileADT call it makes. In graph (a) the file is opened at node 1, written at nodes 2 and 5, and closed at node 6.</p>'+
  '<p><b>Static checking</b> examines this graph without running the program, so it is not testing in the usual sense. Each rule becomes a question about paths. Rule 1: is there a path to a <code>write()</code> that does not go through an <code>open()</code>? Rule 3: is there a path from a <code>close()</code> to a <code>write()</code>? Rule 4: is there a path from an <code>open()</code> to a <code>close()</code> that does not go through a <code>write()</code>, a write-clear path?</p>'+
  '<p>Graph (a) answers no to every question but one. [1, 3, 4, 6] opens and closes the file with no write: a violation of rule 4, a should rule. It is a violation, but not a failure.</p>',
 b:'<div id="ch8-sa"></div>',after:'ch8_staticA',
 key:'Static check: turn each rule into a path question on the client\'s graph. Graph (a): [1, 3, 4, 6] breaks rule 4.'},

{id:'static-b',s:2,t:'Static and dynamic checking',h:'Graph (b): a close() that leads back to a write()',
 idea:'<p>The same questions find a more serious problem in graph (b). Node 7 closes the file inside a loop, and the edge (7, 3) leads back to both writes. The path [7, 3, 4] reaches the <code>write()</code> at node 4 after a <code>close()</code> with no <code>open()</code> in between, and [7, 3, 5] reaches the one at node 5 the same way. Both break rule 3, a must rule: if the program can run them, it has a fault.</p>'+
  '<p>The loop breaks rule 5 as well: [7, 3, 4, 8] and [7, 3, 5, 7] close a file that is already closed.</p>'+
  '<p>On a graph this small the answers are visible at a glance. With dozens or hundreds of nodes they are not, which is why each rule is turned into a precise path question instead of being checked by eye.</p>',
 b:'<div id="ch8-sb"></div>',after:'ch8_staticB',
 key:'Graph (b): [7, 3, 4] and [7, 3, 5] write after a close, breaking must rule 3.'},

{id:'why-dynamic',s:2,t:'Static and dynamic checking',h:'A path in the graph may never run',
 idea:'<p>Go back to graph (a) and its violation [1, 3, 4, 6]. Node 3 is a loop test: the edge (3, 5) enters the loop body, which writes and returns to 3, and the edge (3, 4) leaves the loop. The graph allows leaving at once. The program may not. If its logic makes the loop body run at least once, for instance because it writes the lines of a list that is never empty, then the edges [1, 3, 4] are never taken in a row and the violation never happens.</p>'+
  '<p>Whether a path can be taken is, in general, <b>undecidable</b>: no method can settle it for every program. So static checking is not enough. It reports violations that may be infeasible, and only running the program can tell. That is <b>dynamic checking</b>. Switch what the program allows at node 3.</p>',
 b:'<div id="ch8-feas"></div>',after:'ch8_feas',
 key:'A static violation can be infeasible, and deciding it is undecidable, so we also check dynamically.'},

{id:'dynamic-trs',s:2,t:'Static and dynamic checking',h:'Dynamic checking: tests that try to break every rule',
 idea:'<p>Dynamic checking uses the sequencing constraints to generate <b>test requirements</b>, and the goal of each requirement is to violate a constraint. For FileADT there are five sets, on the right. Each is a set of paths in the client\'s graph, found like the static questions, except that now a test must actually run the path.</p>'+
  '<p>On graph (a), requirement 4 asks for [1, 3, 4, 6]; the others ask for nothing, since every path starts with the open at node 1 and no path leaves the close. On graph (b), requirement 3 asks for [7, 3, 4] and [7, 3, 5].</p>'+
  '<p>If the program is correct, <b>all of these requirements are infeasible</b>. That is the point. A test that does meet one has run a forbidden sequence, so it will almost certainly reveal a fault if one exists.</p>',
 b:ch8_tab(['Cover every path ...','(a)','(b)'],[
   ['1. from the start node to each <code>write()</code>, through no <code>open()</code>','none','none'],
   ['2. from the start node to each <code>close()</code>, through no <code>open()</code>','none','none'],
   ['3. from each <code>close()</code> to each <code>write()</code>, with no <code>open()</code>','none','[7, 3, 4]<br>[7, 3, 5]'],
   ['4. from each <code>open()</code> to each <code>close()</code>, through no <code>write()</code>','[1, 3, 4, 6]','none'],
   ['5. from each <code>open()</code> to each <code>open()</code>','none','none']])+
  '<p class="muted ch8-tab">Rule 5 has no requirement in this list. One written the same way, every path from a <code>close()</code> to a <code>close()</code> through no <code>open()</code>, would add [7, 3, 4, 8] and [7, 3, 5, 7] for graph (b).</p>',
 key:'Five dynamic TRs, each trying to violate a rule. In a correct program every one is infeasible.'},

{id:'check-static',s:2,t:'Check · Static and dynamic checking',h:'What does a static violation prove?',
 q:'<p>Static checking of graph (a) finds the path [1, 3, 4, 6], from the <code>open()</code> to the <code>close()</code> with no <code>write()</code>. What does this finding show?</p>',
 o:['A failure: the program closes the file without writing to it','A fault, because writing before closing is a must rule','A possible violation of rule 4 that a test may never be able to run','Nothing, because static checking only reports must rules'],a:2,
 why:'The path exists in the graph, so rule 4 may be broken. If the loop at node 3 must run at least once, the path is infeasible and the violation never happens. And rule 4 is a should rule, so even a real violation is only a potential fault.',
 whyNot:{0:'Nothing ran: a failure is observed behaviour.',1:'Rule 4 says should, not must.',3:'Static checking asks a path question for every rule, should rules included.'},
 miss:{0:{why:'That treats a path in the graph as a run of the program. Static checking runs nothing, and the path may even be infeasible.',tag:'seq-static-is-run'},1:{why:'That misreads the verb. Rule 4 says a write should be executed before every close: a violation is a potential fault only.',tag:'seq-must-should'},3:{why:'That limits static checking to must rules. Every rule becomes a path question; [1, 3, 4, 6] is the answer to rule 4\'s.',tag:'seq-must-should'}},
 hint:'Two questions: can the path really run, and is rule 4 a must or a should?',src:'Static checking of client graph (a)'},

{id:'check-dynamic',s:2,t:'Check · Static and dynamic checking',h:'Every requirement is infeasible',
 q:'<p>A tester writes the five dynamic test requirements for a client of FileADT and finds that no test can meet any of them. What does that suggest?</p>',
 o:['The client never runs a forbidden call sequence','The requirements were written wrongly, since a test requirement must be feasible','More tests are needed until coverage is reached','The client has a fault that static checking missed'],a:0,
 why:'Each requirement asks a test to violate a constraint. If none can be met, the program never violates them: for a correct program, all of them are infeasible.',
 whyNot:{1:'These requirements are meant to be infeasible in a correct program.',2:'No test can meet an infeasible requirement, however many are added.',3:'An infeasible requirement means the violation cannot happen.'},
 miss:{1:{why:'That carries over the habit of aiming for feasible TRs. These requirements are built to violate rules, so infeasible is the hoped-for result.',tag:'seq-infeasible-good'},2:{why:'That treats infeasible as uncovered. An infeasible requirement cannot be met by any test, so adding tests changes nothing.',tag:'seq-infeasible-good'},3:{why:'That reads infeasible as bad news. A violation that no execution can reach is exactly what a correct client looks like.',tag:'seq-infeasible-good'}},
 hint:'What is each of the five requirements trying to make happen?',src:'Dynamic checking test requirements'},

/* ===================== 3 Finite state machines ===================== */
{id:'fsm',s:3,t:'Finite state machines',h:'A finite state machine: a state is a set of values',
 idea:'<p>A <b>finite state machine</b> (FSM) is a graph that describes how software variables are modified during execution. Its nodes are <b>states</b>, and a state represents a set of values for key variables: as long as those variables keep those values, the software is in that state. Its edges are <b>transitions</b>, the possible changes from one state to another. A transition is thought of as taking no time.</p>'+
  '<p>The storm model on the right uses two variables, circulation and windspeed. Tropical Depression is every situation with circulation = yes and windspeed below 39 mph; Tropical Storm is circulation = yes and 39 to 73 mph. A strengthening storm takes the transition from the first to the second.</p>'+
  '<p>Other variables may exist without being part of the state. A storm also has a pressure, yet no state mentions it. Pick a reading to find its state.</p>',
 b:'<div id="ch8-trop" class="ch8-wide" style="--ch8-minw:520px"></div>',after:'ch8_trop',
 key:'FSM: nodes are states (sets of values for key variables), edges are transitions (possible changes in the state).'},

{id:'fsm-uses',s:3,t:'Finite state machines',h:'Where FSMs fit, and where they stop',
 idea:'<p>FSMs can accurately model many kinds of software: embedded and control software (think of remote controls, appliances, watches, cars and traffic signals), abstract data types, compilers and operating systems, and web applications. Building one pays off by itself, too: a tester who draws the FSM of existing software will almost certainly find design flaws in it.</p>'+
  '<p>Many languages express FSMs: UML statecharts, automata, state tables (SCR) and Petri nets. This chapter uses a plain notation that is close to UML statecharts, but not exactly the same.</p>'+
  '<p>The limit is the number of states. A program with very many commands and states, such as a graphical user interface or a word processor, would need so many that an FSM is not practical.</p>',
 b:ch8_tab(['',''],[
   ['<b>Fits well</b>','Embedded and control software, abstract data types, compilers and operating systems, web applications'],
   ['<b>Languages</b>','UML statecharts, automata, state tables (SCR), Petri nets'],
   ['<b>Bonus</b>','Drawing the FSM of existing software exposes design flaws'],
   ['<b>Not practical</b>','Programs with lots of states, such as GUIs']]),
 key:'FSMs fit embedded software, ADTs, compilers, OSs and web apps; they stop being practical with very many states.'},

{id:'annotations',s:3,t:'Finite state machines',h:'Guards and triggers on transitions',
 idea:'<p>FSMs can be annotated with actions: actions on transitions, entry actions on nodes and exit actions on nodes. An action can express a change to variables or a condition on variables. This chapter uses two.</p>'+
  '<p>A <b>precondition</b>, or <b>guard</b>, is a condition that must be true for a transition to be taken. A <b>triggering event</b> is a change to a variable that causes the transition to be taken. The variables\' values before the transition are its before-values and those after are its after-values; the state it leaves is its pre-state, the state it enters its post-state.</p>'+
  '<p>On the right, the transition from Closed to Open opens an elevator door. Its trigger is openButton becoming pressed. Its guard is elevSpeed = 0. Pressing the button while the elevator moves causes nothing, because the guard is false when the trigger happens.</p>',
 b:'<div id="ch8-elev"></div>',after:'ch8_elev',
 key:'Guard (precondition): must be true for the transition. Trigger: the variable change that causes it.'},

{id:'cover-fsm',s:3,t:'Finite state machines',h:'Covering an FSM with the criteria you know',
 idea:'<p>An FSM is a graph, so the graph criteria apply directly. Node coverage executes every state and is called <b>state coverage</b>. Edge coverage executes every transition: <b>transition coverage</b>. Edge-pair coverage executes every pair of consecutive transitions: <b>transition-pair coverage</b>, first defined for FSMs.</p>'+
  '<p>One step comes first. A test path runs from an initial node to a final node, but an FSM often has no final node, since a device may run for ever. So the tester picks the initial and final nodes, sometimes quite arbitrarily. Here the storm starts as a Tropical Depression and ends as Something Else.</p>'+
  '<p>Data flow criteria rarely fit: FSM nodes usually have no defs or uses, and an FSM models only some of the variables. Generating the FSM is often harder than covering it.</p>',
 b:'<div id="ch8-cov"></div>',after:'ch8_cover',
 key:'State, transition, transition-pair coverage = NC, EC, EPC. Choose initial and final states first.'},

{id:'check-guard',s:3,t:'Check · Finite state machines',h:'The button is pressed while the elevator moves',
 q:'<p>In the elevator FSM, the transition from Closed to Open has <code>pre: elevSpeed = 0</code> and <code>trigger: openButton = pressed</code>. The elevator is moving when someone presses the open button. What happens?</p>',
 o:['The door opens, because the triggering event occurred','Nothing: the trigger occurs while the guard is false','The door opens once the elevator stops','The FSM moves to Open and then back to Closed'],a:1,
 why:'A transition is taken when its trigger happens while its guard is true. The press happens while elevSpeed is not 0, so the transition is not taken.',
 whyNot:{0:'The guard must also be true.',2:'A trigger is a change at one moment; nothing stores it until the elevator stops.',3:'The transition is never taken, so the FSM stays in Closed.'},
 miss:{0:{why:'That ignores the guard. A trigger causes a transition only when the guard is true at that moment.',tag:'fsm-guard-trigger'},2:{why:'That treats the trigger as a request kept until the guard holds. The trigger is the change of openButton, and it has passed when the elevator stops.',tag:'fsm-guard-trigger'},3:{why:'That takes a blocked transition for a taken and undone one. With the guard false, the FSM never leaves Closed.',tag:'fsm-guard-trigger'}},
 hint:'Which two things must be true at the same moment for a transition to be taken?',src:'FSM annotations: the elevator door'},

{id:'check-cover',s:3,t:'Check · Finite state machines',h:'How many tests for transition coverage?',
 q:'<p>The storm FSM is tested with Tropical Depression as the initial state and Something Else (SE) as the final state. Why can no single test path achieve transition coverage?</p>',
 o:['A test path may not visit a state twice, so the loops need extra tests','Transition coverage needs a separate test for each transition','SE has no outgoing transitions, so each test path takes only one of the four transitions into SE','Hurricane has three outgoing transitions, and a test can take only one of them'],a:2,
 why:'Four transitions enter SE, and a test path ends when it reaches SE, so each test covers exactly one of them: at least four tests.',
 whyNot:{0:'Test paths may repeat states; only simple and prime paths may not.',1:'One test can cover many transitions; only the four into SE need different tests.',3:'A test can leave Hurricane several times, as long as it comes back to it.'},
 miss:{0:{why:'That confuses test paths with simple paths. A test path may loop, as [TD, TS, TD, SE] does.',tag:'test-path-ends'},1:{why:'That sets one test per requirement. A test path covers every transition along it; the bound comes from the final state.',tag:'fsm-cover-count'},3:{why:'That forgets loops. A test can go H, MH, H, TS and so leave H twice; only SE, with no way out, limits a test to one entry.',tag:'fsm-cover-count'}},
 hint:'What can a test path do after it arrives at a final node with no outgoing edges?',src:'Covering FSMs: the storm model'},

/* ===================== 4 Deriving an FSM: Watch ===================== */
{id:'watch',s:4,t:'Deriving an FSM: Watch',h:'A digital watch, and four ways to draw its FSM',
 idea:'<p>When a project drew an FSM during design, the tester checks that it is still current. Often there is none, and the tester derives one. The example is class <code>Watch</code>, part of a digital watch.</p>'+
  '<p>Watch has three buttons, NEXT, UP and DOWN, and three modes, TIME, STOPWATCH and ALARM, all int constants. The field <code>mode</code> holds the current mode, and three objects of the inner class <code>Time</code> (watch, stopwatch, alarm) hold one time each. <code>doTransition(button)</code> moves to the next mode on NEXT and otherwise calls <code>changeTime(button)</code> on the current mode\'s time, which adds or takes away a minute and rolls the hour over.</p>'+
  '<p>Four strategies derive an FSM from it: combining control flow graphs, using the software structure, modelling state variables, and using implicit or explicit specifications.</p>',
 b:'<div id="ch8-wcode"></div>',after:'ch8_watchCode',
 key:'Four strategies: combine CFGs, software structure, state variables, specifications.'},

{id:'combine-cfgs',s:4,t:'Deriving an FSM: Watch',h:'Strategy 1: link the control flow graphs',
 idea:'<p>The first instinct of an inexperienced developer is to draw the CFG of each method and link them: an edge from each call site into the entry of <code>changeTime</code>, and an edge from its exit back. <code>doTransition</code> calls <code>changeTime</code> at nodes 6, 8 and 10.</p>'+
  '<p>This is really not an FSM, because its nodes are statements, not states. Worse, a method must return to the call site it came from, so node 12 has three return edges, to 6, 8 and 10, and the right one depends on where <code>changeTime</code> was entered. The graph has built-in <b>nondeterminism</b>: from one node it offers several next steps and cannot say which one happens. There is one such edge per call site.</p>'+
  '<p>The implementation must also exist before the graph can be built, so tests cannot be designed early. And the graph does not scale: it is tangled for little Watch and far worse for a large program.</p>',
 b:'<div id="ch8-cfgs" class="ch8-wide" style="--ch8-minw:640px"></div>',after:'ch8_cfgs',
 key:'Linked CFGs: nodes are not states, returns are nondeterministic, the code must exist, no scaling.'},

{id:'structure',s:4,t:'Deriving an FSM: Watch',h:'Strategy 2: one state per method',
 idea:'<p>A more experienced programmer may map methods to states: inMain, inDoTransition and inChangeTime, with transitions labelled by the button that moves control and what it changes. It is an improvement on linked CFGs, but these are really not states. A method is usually an action, something the software does, while a state is a situation that lasts.</p>'+
  '<p>The drawing shows the trouble through its own question marks. Should inChangeTime go back to inMain? What triggers the return to inDoTransition? The answers depend on who draws it. The strategy is subjective, so different testers get different graphs. It also requires in-depth knowledge of the implementation, and the detailed design must be present before it can start.</p>',
 b:'<div id="ch8-struct" class="ch8-wide" style="--ch8-minw:520px"></div>',after:'ch8_struct',
 key:'Software structure: methods as states; subjective, needs deep implementation knowledge and the detailed design.'},

{id:'state-vars',s:4,t:'Deriving an FSM: Watch',h:'Strategy 3: model the state variables',
 idea:'<p>A more mechanical way starts from the <b>state variables</b>, the variables whose values define the state, which are usually defined early in design. First identify all of them, then choose which are relevant.</p>'+
  '<p>Watch\'s class variables split into constants, NEXT, UP, DOWN, TIME, STOPWATCH and ALARM, which are really just values and are left out, and non-constants: <code>mode</code> and the three Time objects. Each Time object is replaced by the variables inside it, <code>hour</code> and <code>minute</code>, merging two variables into one time.</p>'+
  '<p>In theory every combination of values defines a different state. In practice we identify ranges, or sets of values, that all count as one state, and some states may not be feasible. Step through the count on the right. The three groups of times are the step that takes thought: they come from knowing which values the program treats alike.</p>',
 b:'<div id="ch8-count"></div>',after:'ch8_count',
 key:'Identify state variables, drop constants, group values: 3 × 3 × 3 × 3 = 81, and 3 + 3 + 3 = 9 when the modes are independent.'},

{id:'nine-states',s:4,t:'Deriving an FSM: Watch',h:'Nine states, and a next button with three answers',
 idea:'<p>Draw the nine states as three rows, one per mode. Within a row, up and down move between the time groups: up from 12:00 reaches 12:01..12:59, up from 12:59 reaches 01:00, and up from 11:59 wraps to 12:00. A state holding a range also has up and down transitions back to itself, which many drawings leave out.</p>'+
  '<p>Now press next in mode = TIME, watch = 12:00. The watch moves to mode = STOP, but which of the three stopwatch states? That depends on the stopwatch\'s value, which this state does not record. So every state has three transitions on next. This nondeterminism is not in the implementation, where the stopwatch\'s value decides. The 81-state model would not have it; choosing a smaller nondeterministic model or a larger deterministic one is a test design decision.</p>',
 b:'<div id="ch8-nine" class="ch8-wide" style="--ch8-minw:640px"></div>',after:'ch8_nine',
 key:'Each of the 9 states has three next transitions: nondeterminism in the model, not in the code. The 81-state model avoids it.'},

{id:'spec-fsm',s:4,t:'Deriving an FSM: Watch',h:'Strategy 4: start from the specification',
 idea:'<p>The last strategy relies on explicit requirements or formal specifications that describe the software\'s behaviour; the tester can also write them. Watch\'s specification, in short: it stores and updates three times, the current time, the stopwatch and the alarm. A next button moves from the current time to the stopwatch, to the alarm, and back. An up button adds one minute to the current watch and a down button takes one away. Hours run from 1 to 12.</p>'+
  '<p>Each sentence becomes part of an FSM, as the table shows. For Watch the result looks just like the state-variable FSM, so it is not drawn again; for other programs such an FSM may look more like one built from the implementation. FSMs from specifications are usually cleaner and easier to understand. Their weakness is shared by all FSM testing: some implementation decisions are not modelled.</p>',
 b:ch8_tab(['The specification says','The FSM gets'],[
   ['three times: current, stopwatch, alarm','three modes, one time each'],
   ['next: current time, stopwatch, alarm, back','next transitions from each mode to the following one'],
   ['up and down change the current watch by one minute','up and down transitions inside each mode'],
   ['12-hour format, hours 1 to 12','the groups 12:00, 12:01..12:59, 01:00..11:59']]),
 key:'From the specification: the same nine states for Watch, usually the cleanest FSM.'},

{id:'tradeoffs',s:4,t:'Deriving an FSM: Watch',h:'What FSM testing gains and what it costs',
 idea:'<p>Applying graph coverage to FSMs has two advantages. Tests can be designed before the implementation exists, and analysing an FSM is much easier than analysing source code.</p>'+
  '<p>It has three disadvantages. Some implementation decisions are not modelled in the FSM, so its tests can miss them. Deriving an FSM is partly subjective, so results vary from tester to tester. And tests have to be mapped to actual inputs: the names in the FSM, such as next or mode = STOP, may not be the names in the program, so each test path must be turned into real calls such as <code>doTransition(NEXT)</code>.</p>'+
  '<p>The table on the right compares the four strategies by what their nodes are and what they need.</p>',
 b:ch8_tab(['Strategy','Nodes are','Needs','Main problem'],[
   ['1. Combine CFGs','statements','the code','not states; return edges nondeterministic; does not scale'],
   ['2. Software structure','methods','detailed design, deep knowledge','subjective; methods are actions'],
   ['3. State variables','sets of variable values','the design','judgement in grouping values; next is nondeterministic in the 9-state model'],
   ['4. Specifications','states named by the spec','requirements','some implementation decisions not modelled']]),
 key:'Two advantages (early tests, easier analysis); three disadvantages (unmodelled decisions, subjectivity, mapping tests to inputs).'},

{id:'check-derive',s:4,t:'Check · Deriving an FSM',h:'Which strategy gave that graph?',
 q:'<p>A tester\'s graph for Watch has a node with three outgoing edges, one back to each place a method is called from, and nothing in the graph says which edge is taken. Which derivation strategy produced it?</p>',
 o:['Using the software structure','Modelling state variables','Combining control flow graphs','Using the specification'],a:2,
 why:'Linking CFGs adds a return edge from the callee\'s exit to every call site, so the exit node has one edge per call site and the graph cannot choose: built-in nondeterminism.',
 whyNot:{0:'Its states are methods; it has no per-call-site return edges.',1:'Its nondeterminism is on next, between states of the next mode, not on returns.',3:'A specification has no call sites.'},
 miss:{0:{why:'That mixes the two code-based strategies. Software structure draws one node per method; the per-call-site return edges come from linking CFGs.',tag:'fsm-strategy-mixup'},1:{why:'That recalls the wrong nondeterminism. The 9-state model has three next transitions to the next mode\'s states, not edges back to call sites.',tag:'fsm-strategy-mixup'},3:{why:'That ignores where the edges come from. Call sites exist only in code; a specification-based FSM has no return edges.',tag:'fsm-strategy-mixup'}},
 hint:'Which strategy has call sites in its graph at all?',src:'Deriving FSMs for Watch'},

{id:'check-nondet',s:4,t:'Check · Deriving an FSM',h:'Why three transitions on next?',
 q:'<p>In the 9-state model of Watch, why does the state mode = TIME, watch = 12:00 have three outgoing transitions on next?</p>',
 o:['doTransition chooses the next mode at random, so the model shows every choice','The stopwatch value is not part of this state, so any of the three stopwatch states can follow','Pressing next also changes the watch time, which has three groups','Watch has three buttons, so every state has one transition per button'],a:1,
 why:'Next leads to mode = STOP, and which stopwatch state follows depends on the stopwatch\'s value, which the 9-state model does not keep in a TIME state. The code is deterministic; the 81-state model would be too.',
 whyNot:{0:'doTransition always sets mode = STOPWATCH after TIME.',2:'Next changes only mode; changeTime is not called.',3:'All three transitions are on next.'},
 miss:{0:{why:'That puts the nondeterminism in the code. The code is deterministic; the model is not, because it leaves out the stopwatch value.',tag:'fsm-nondet-source'},2:{why:'That misreads doTransition. On NEXT it only changes mode; the time changes on UP and DOWN.',tag:'fsm-nondet-source'},3:{why:'That counts buttons instead of targets. The three transitions are all labelled next, one to each stopwatch group.',tag:'fsm-nondet-source'}},
 hint:'What does the next state need to know that the current state does not record?',src:'The state variable model of Watch'},

{id:'finish',s:4,t:'Finish',finish:true}
);
