/* SWE 326 Chapter 8: Graphs from specifications, sequencing constraints and finite state machines (deck 8 of the course).
   Story: STORY.md. Two kinds of specification become graphs: call-order rules (FileADT, checked statically on a client's
   CFG and dynamically by tests that try to break each rule) and state behaviour (FSMs, covered with NC/EC/EPC, derived for
   Watch in four ways). Figures are redrawn at the slides' layout. Slide ids are stable; never rename them.
   Writing rules (2026-12-19 pass): short paragraphs, notation on display lines (ch8_eq) or in the figure, one <b> per
   slide, each definition (ch8_def) followed at once by the same definition worked on the example in the figure. */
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
   'Watch: combining CFGs (not states, return nondeterminism), software structure (subjective), state variables (81 states, 9 when only the current mode\'s time counts, next is nondeterministic), specifications (cleanest).'],
  reading:'Introduction to Software Testing, 2nd edition: section 7.5'};

function ch8_tab(head,rows,cls){return '<table class="plain ch8-tab'+(cls?' '+cls:'')+'">'+(head?'<tr>'+head.map(function(h){return '<th>'+h+'</th>'}).join('')+'</tr>':'')+
  rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</table>'}
function ch8_code(lines){return '<pre class="code ch8-pre">'+lines.map(function(l){return l.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}).join('\n')+'</pre>'}
function ch8_eq(s){return '<p class="ch8-eq">'+s+'</p>'}
function ch8_def(term,text){return '<p class="ch8-def"><span class="ch8-dt">'+term+':</span> '+text+'</p>'}
function ch8_sym(items){return '<ul class="ch8-sym">'+items.map(function(x){return '<li><span class="ch8-dt">'+x[0]+'</span> '+x[1]+'</li>'}).join('')+'</ul>'}

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 326 · Chapter 8',h:'Graphs from specifications: testing the rules before the code',hero:true,
 idea:'<p>Every graph so far came from code. But tests can be designed before the code exists, and some rules never show in the code at all.</p>'+
  '<p>This chapter takes its graphs from the <b>specification</b>, the description of what the software should do. It does so in two ways.</p>'+
  '<p>First, rules about the order in which a class\'s methods may be called. A program that uses the class is checked against them on its own graph.</p>'+
  '<p>Second, finite state machines: graphs of how key variables change. Covering them uses criteria you already know. Drawing them is the hard part.</p>',
 b:ch8_tab(['Section','What you will be able to do'],[
   ['Sequencing constraints','Find the rules on call order, implicit ones included, and tell must rules from should rules'],
   ['Static and dynamic checking','List the paths in a client\'s graph that break each rule, and write the dynamic test requirements'],
   ['Finite state machines','Read states, transitions, guards and triggers; cover an FSM by state, transition and transition pair'],
   ['Deriving an FSM: Watch','Derive an FSM from code four ways, count its states, and draw its transitions']]),
 key:'Two graphs from a specification: call-order rules checked on a client\'s graph, and finite state machines.'},

/* ===================== 1 Sequencing constraints ===================== */
{id:'design-specs',s:1,t:'Sequencing constraints',h:'A specification is a model of what the software should do',
 idea:'<p>A <b>design specification</b> describes aspects of the behaviour the software should show.</p>'+
  '<p>It is written for the design, not read off the code. So it may or may not reflect the implementation; more exactly, the implementation may not match it. That gap is what tests built from a specification can find.</p>'+
  '<p>Because it describes behaviour above the level of code, a design specification is often called a model of the software.</p>'+
  '<p>This chapter uses two kinds of description. Each becomes a graph, as the table on the right shows, and graphs are what our coverage criteria work on.</p>',
 b:ch8_tab(['Description','What it says','The graph it gives'],[
   ['Sequencing constraints on methods','In which order a class\'s methods may be called','The control flow graph of a client, a class that calls those methods, each node labelled with its calls'],
   ['State behaviour','Which states the software can be in, and how it moves between them','A finite state machine: states as nodes, transitions as edges']]),
 key:'Design specification = a model of intended behaviour; here, sequencing constraints and state behaviour.'},

{id:'constraints',s:1,t:'Sequencing constraints',h:'Methods that never call each other still have an order',
 idea:'<p>On the right is class <code>Stack</code>, with its three method headers. push adds an object on top, pop removes the top one, and isEmpty asks whether anything is left.</p>'+
  '<p>None of the three calls another, so the call graph of Stack is three nodes and no edges: nothing to cover. Yet a test of a stack is a sequence of calls, and not every sequence makes sense.</p>'+
  ch8_def('Sequencing constraint','a rule on the order in which methods may be called.')+
  '<p>For Stack, one such rule reads:</p>'+
  ch8_eq('a push(o) must come before each pop()')+
  '<p>A test that pops an empty stack breaks it. <b>Such rules give an easy and effective way to choose which call sequences to test.</b> The table on the right says where a tester finds them.</p>',
 b:ch8_code(['class Stack','   public void push (Object o)','   public Object pop ( )','   public boolean isEmpty ( )'])+
  ch8_tab(['If the constraint is','The tester finds it'],[['written explicitly','in the documentation'],['implied','in a precondition, such as "the stack is not empty" on pop'],['not written at all','derived by the tester: design documents, then requirements, then the developers, and as the last choice the code']]),
 key:'Sequencing constraint: a rule on the order in which methods may be called.'},

{id:'queue',s:1,t:'Sequencing constraints',h:'An implicit constraint hides in a precondition',
 idea:'<p>On the right are two methods of a queue, each with one comment. deQueue removes the front element. Its comment is a <i>precondition</i>: a condition that must hold when the method is called.</p>'+
  '<p>enQueue(e) adds e at the end. Its comment is a <i>postcondition</i>: what the method guarantees when it returns.</p>'+
  '<p>Neither comment names the other method. But an element can only be on the queue if enQueue put it there, so the precondition implies a sequencing constraint:</p>'+
  ch8_eq('enQueue() must be called before deQueue()')+
  '<p>The table shows what such a rule cannot say. enQueue, deQueue, deQueue obeys it, yet the second deQueue finds the queue empty. <b>A sequencing constraint says nothing about how many calls</b>; counting needs state behaviour, later in this chapter.</p>',
 b:ch8_code(['public int deQueue ()','{','   // Pre: At least one element must be on the queue.','   ...','public enQueue (int e)','{','   // Post: e is on the end of the queue.','   ...'])+
  ch8_tab(['Call sequence','enQueue before deQueue','The precondition'],[
   ['deQueue','broken','broken'],['enQueue, deQueue','holds','holds'],['enQueue, deQueue, deQueue','holds','broken by the second deQueue']]),
 key:'A precondition can imply a call order; counting calls needs state, not a sequencing constraint.'},

{id:'fileadt',s:1,t:'Sequencing constraints',h:'Six rules for a file, and the words must and should',
 idea:'<p>Class FileADT has the three methods listed at the top right: open(f) opens the file named f, write(t) writes a line of text t, and close() closes the file and makes it unavailable. Six sequencing constraints apply, numbered 1 to 6 in the table on the right. In short:</p>'+
  '<ol><li>open before every write</li><li>open before every close</li><li>no write after a close, unless an open is between</li><li>a write should come before every close</li><li>no close after a close, unless an open is between</li><li>no open after an open, unless a close is between</li></ol>'+
  ch8_def('Must and should','when a rule says must, breaking it is a fault. When it says should, breaking it is a potential fault: the software will not necessarily fail.')+
  '<p>The figure on the right keeps the list of calls a client has made so far and checks every rule against that list. It starts with two calls, open(f) then close(). Rule 4 reports it broken at call 2, a close with no write before it. <b>Rule 4 is the only should rule</b>, so this is a potential fault: perhaps a forgotten write, perhaps harmless.</p>'+
  '<p>Rules 3, 5 and 6 say "unless ... in between", so each looks back only to one earlier call: rules 3 and 5 to the last close(), asking whether an open(f) came after it; rule 6 to the last open(f), asking whether a close() came after it. Add calls and watch which rule each one breaks.</p>',
 b:ch8_code(['open (String fName)      // open file fName','close ()                 // close it','write (String textLine)  // write one line'])+'<div id="ch8-seq"></div>',after:'ch8_seqModel',
 key:'FileADT: rules 1, 2, 3, 5, 6 are must (a fault); rule 4, write before close, is should (a potential fault).'},

{id:'check-rule',s:1,t:'Check · Sequencing constraints',h:'Which rule does the last call break?',
 q:'<p>A client of FileADT runs <code>open(f)</code>, <code>write(t)</code>, <code>close()</code>, <code>write(t)</code>. Which rule does the last call break?</p>',
 o:['Rule 1: an open(f) must be executed before every write(t)','Rule 3: no write(t) after close() unless open(f) is between','Rule 4: a write(t) should be executed before every close()','No rule: the file was opened at the start, so writing is allowed'],a:1,
 why:'The last write comes after a close, and no open lies between them. That is exactly rule 3, a must rule, so it is a fault.',
 whyNot:{0:'An open does come before that write, at call 1; rule 1 holds.',2:'The close at call 3 had a write before it.',3:'The open at call 1 was cancelled by the close at call 3.'},
 miss:{0:{why:'That reads rule 1 as "an open just before each write". Rule 1 only needs some open earlier, and call 1 is one; the close-then-write case is what rule 3 is for.',tag:'seq-rule-mixup'},2:{why:'That looks at the wrong call. Rule 4 is about each close: the close at call 3 has the write at call 2 before it.',tag:'seq-rule-mixup'},3:{why:'That treats an open as lasting forever. The close at call 3 ended it, and rule 3 asks for a new open before the next write.',tag:'seq-between-ignored'}},
 hint:'Look at what happened between the last close() and the last write(t).',src:'FileADT sequencing constraints'},

/* ===================== 2 Static and dynamic checking ===================== */
{id:'static-a',s:2,t:'Static and dynamic checking',h:'Static checking: is there a path that breaks a rule?',
 idea:'<p>A class that uses FileADT is a <i>client</i>. On the right is graph (a), the control flow graph of one client. Beside each node is the call it makes: open at 1, write at 2 and 5, close at 6.</p>'+
  '<p><b>Static checking</b> looks in this graph for a path that breaks a rule, without running the program. Each rule becomes a path question. Rule 4\'s question is:</p>'+
  ch8_eq('a path from an open() to a close() with no write()?')+
  '<p>Such a path is called write-clear: no node on it, between the open and the close, makes a write. The write nodes are 2 and 5. Start at the open, node 1, and walk to the close at 6 while avoiding them:</p>'+
  ch8_eq('[1, 3, 4, 6]')+
  '<p>It breaks rule 4, a should rule: a violation, but not a failure. Choose the other questions: on graph (a) none of them has a path.</p>',
 b:'<div id="ch8-sa"></div>',after:'ch8_staticA',
 key:'Static check: turn each rule into a path question on the client\'s graph. Graph (a): [1, 3, 4, 6] breaks rule 4.'},

{id:'static-b',s:2,t:'Static and dynamic checking',h:'Graph (b): a close() that leads back to a write()',
 idea:'<p>Graph (b), on the right, is a second client. It opens at 1, writes at 4 and 5, and closes at 7 and 8. Node 7 sits in a loop: the edge (7, 3) goes back up.</p>'+
  '<p>Ask rule 3\'s question, a path from a close() to a write() with no open() between. Start from each close. Nothing leaves 8. From 7, take (7, 3), then (3, 4) or (3, 5):</p>'+
  ch8_eq('[7, 3, 4] &nbsp; [7, 3, 5]')+
  '<p>Both write after a close. <b>Rule 3 is a must rule, so if the program can run either path, it has a fault.</b></p>'+
  '<p>The loop breaks rule 5 too, a second close with no open between: [7, 3, 4, 8] and [7, 3, 5, 7]. Choose rule 5\'s question to light them.</p>'+
  '<p>On a large graph no one finds these by eye; the path questions make the search mechanical.</p>',
 b:'<div id="ch8-sb"></div>',after:'ch8_staticB',
 key:'Graph (b): [7, 3, 4] and [7, 3, 5] write after a close, breaking must rule 3.'},

{id:'why-dynamic',s:2,t:'Static and dynamic checking',h:'A path in the graph may never run',
 idea:'<p>Back to graph (a) and its violation [1, 3, 4, 6]. Node 3 is a loop test. The edge (3, 5) enters the loop body, which writes and comes back to 3; the edge (3, 4) leaves the loop.</p>'+
  '<p>The graph allows leaving at once. The program may not. If its logic makes the body run at least once, the edges [1, 3, 4] are never taken in a row, and the violation never happens.</p>'+
  '<p>Can a static check tell which case holds? Not in general: whether a path can execute is undecidable, which means no algorithm can answer that question correctly for every program.</p>'+
  '<p><b>So static checking is not enough</b>: the program has to run. That is <i>dynamic checking</i>. On the right, switch what the program allows at node 3.</p>',
 b:'<div id="ch8-feas"></div>',after:'ch8_feas',
 key:'A static violation can be infeasible, and deciding it is undecidable, so we also check dynamically.'},

{id:'dynamic-trs',s:2,t:'Static and dynamic checking',h:'Dynamic checking: tests that try to break every rule',
 idea:'<p>Dynamic checking turns the sequencing constraints into test requirements, and the goal of each one is to violate a constraint.</p>'+
  ch8_def('Test requirement here','every path of a given kind in the client\'s graph, which a test must actually run.')+
  '<p>FileADT gives the five test requirements (TRs) in the table on the right. The book numbers them TR 1 to TR 5, and the first column names the rule each one tries to break: TR 1 to TR 4 go with rules 1 to 4, and TR 5 goes with rule 6, no open after an open. Each is found like a static question. Worked on our graphs: on (a), TR 4 asks for [1, 3, 4, 6] and the rest are empty, since every path starts with the open at 1. On (b), TR 3 asks for [7, 3, 4] and [7, 3, 5].</p>'+
  '<p><b>If the program is correct, all of these requirements are infeasible.</b> This is not a contradiction: each TR asks for a run the rules forbid, so for these TRs infeasible means the rule always holds. A test that does meet one has run a forbidden sequence, and so reveals the fault.</p>',
 b:ch8_tab(['TR','Cover every path ...','(a)','(b)'],[
   ['TR 1<br>rule 1','from the start node to each <code>write()</code>, through no <code>open()</code>','none','none'],
   ['TR 2<br>rule 2','from the start node to each <code>close()</code>, through no <code>open()</code>','none','none'],
   ['TR 3<br>rule 3','from each <code>close()</code> to each <code>write()</code>','none','[7, 3, 4]<br>[7, 3, 5]'],
   ['TR 4<br>rule 4','from each <code>open()</code> to each <code>close()</code>, through no <code>write()</code>','[1, 3, 4, 6]','none'],
   ['TR 5<br>rule 6','from each <code>open()</code> to each <code>open()</code>','none','none']])+
  '<p class="muted ch8-tab">Rule 5, no close() after a close() unless an open() is between, has no TR in the list. One written the same way, from each close() to each close() through no open(), would add [7, 3, 4, 8] and [7, 3, 5, 7] on (b).</p>',
 key:'Five dynamic TRs, each trying to violate a rule (TR 5 targets rule 6; rule 5 has none). In a correct program every one is infeasible.'},

{id:'check-static',s:2,t:'Check · Static and dynamic checking',h:'What does a static violation prove?',
 q:'<p>Static checking of client graph (a) finds the path [1, 3, 4, 6], from the <code>open()</code> at node 1 to the <code>close()</code> at node 6 with no <code>write()</code>. What does this finding show?</p>',
 o:['A failure: the program closes the file without writing to it','A fault, because writing before closing is a must rule','A possible rule 4 violation that may never actually run','Nothing, because static checking only reports must rules'],a:2,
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
 idea:'<p>Now the second kind of specification, state behaviour. A <b>finite state machine</b> (FSM) is a graph that describes how software variables change during execution.</p>'+
  ch8_sym([['Nodes = states','each a set of values for key variables'],['Edges = transitions','the possible changes from one state to another']])+
  '<p>On the right, a storm is described by two variables, circulation and windspeed. Each oval is a state; Tropical Depression is every moment with</p>'+
  ch8_eq('circulation = yes, windspeed &lt; 39 mph')+
  '<p>A storm also has a pressure, but no state mentions it: other variables may exist without being part of the state. Pick a reading to find its state.</p>',
 b:'<div id="ch8-trop" class="ch8-wide" style="--ch8-minw:520px"></div>',after:'ch8_trop',
 key:'FSM: nodes are states (sets of values for key variables), edges are transitions (possible changes in the state).'},

{id:'fsm-uses',s:3,t:'Finite state machines',h:'Where FSMs fit, and where they stop',
 idea:'<p>FSMs can accurately model many kinds of software, listed on the right. Embedded and control software is the classic case: remote controls, appliances, watches, traffic signals.</p>'+
  '<p>Drawing one pays off by itself. A tester who draws the FSM of existing software often finds design problems on the way.</p>'+
  '<p>Many notations express FSMs. This chapter uses a plain one, close to UML statecharts but not exactly the same.</p>'+
  '<p>The limit is size. <b>A program with very many states, such as a graphical user interface, is not practical to model as an FSM.</b></p>',
 b:ch8_tab(['',''],[
   ['Fits well','Embedded and control software, abstract data types, compilers and operating systems, web applications'],
   ['Notations','UML statecharts, automata, state tables (SCR), Petri nets'],
   ['Not practical','Programs with lots of states, such as GUIs']]),
 key:'FSMs fit embedded software, ADTs, compilers, OSs and web apps; they stop being practical with very many states.'},

{id:'annotations',s:3,t:'Finite state machines',h:'Guards and triggers on transitions',
 idea:'<p>FSMs can carry actions: on transitions, on entry to a state and on exit from it. An action may change variables or state a condition on them. This chapter uses two kinds.</p>'+
  ch8_sym([['Precondition (guard)','a condition that must be true for a transition to be taken'],['Triggering event','a change to a variable that causes a transition to be taken']])+
  '<p>On the right, the transition from Closed to Open opens an elevator door. Its guard, in blue, is elevSpeed = 0. Its trigger, in amber, is openButton = pressed.</p>'+
  '<p><b>A transition is taken only when its trigger happens while its guard is true.</b> Pressing the button while the elevator moves does nothing.</p>'+
  '<p>Closed is the transition\'s pre-state and Open its post-state; the variables\' values before and after it are its before-values and after-values.</p>',
 b:'<div id="ch8-elev"></div>',after:'ch8_elev',
 key:'Guard (precondition): must be true for the transition. Trigger: the variable change that causes it.'},

{id:'cover-fsm',s:3,t:'Finite state machines',h:'Covering an FSM with the criteria you know',
 idea:'<p>An FSM is a graph, so the graph criteria apply, under new names:</p>'+
  ch8_sym([['State coverage','node coverage: execute every state'],['Transition coverage','edge coverage: every transition'],['Transition-pair','edge-pair coverage: every pair of consecutive transitions']])+
  '<p>One step comes first. A test path runs from an initial to a final node, but an FSM often has no final node. <b>The tester chooses the initial and final states</b>, sometimes arbitrarily. The figure on the right shortens the storm\'s five states to TD (Tropical Depression), TS (Tropical Storm), H (Hurricane), MH (Major Hurricane) and SE (Something Else, no circulation). Here the storm starts in TD and ends in SE.</p>'+
  '<p>Worked on the right: transition coverage lists the 10 arrows. Four enter SE, and a test stops there, so at least four tests.</p>'+
  '<p>Data flow rarely fits: states seldom hold defs or uses, and an FSM models only some variables.</p>',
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
 o:['A test path may not visit a state twice, so the loops need extra tests','Transition coverage needs a separate test for each transition','SE has no way out, so each test takes just one of the four transitions into SE','Hurricane has three outgoing transitions, and a test can take only one of them'],a:2,
 why:'Four transitions enter SE, and a test path ends when it reaches SE, so each test covers exactly one of them: at least four tests.',
 whyNot:{0:'Test paths may repeat states; only simple and prime paths may not.',1:'One test can cover many transitions; only the four into SE need different tests.',3:'A test can leave Hurricane several times, as long as it comes back to it.'},
 miss:{0:{why:'That confuses test paths with simple paths. A test path may loop, as [TD, TS, TD, SE] does.',tag:'test-path-ends'},1:{why:'That sets one test per requirement. A test path covers every transition along it; the bound comes from the final state.',tag:'fsm-cover-count'},3:{why:'That forgets loops. A test can go H, MH, H, TS and so leave H twice; only SE, with no way out, limits a test to one entry.',tag:'fsm-cover-count'}},
 hint:'What can a test path do after it arrives at a final node with no outgoing edges?',src:'Covering FSMs: the storm model'},

/* ===================== 4 Deriving an FSM: Watch ===================== */
{id:'watch',s:4,t:'Deriving an FSM: Watch',h:'A digital watch, and four ways to draw its FSM',
 idea:'<p>Where does an FSM come from? Sometimes one was drawn during design, and the tester checks that it still matches the code. Often there is none, and the tester derives one.</p>'+
  '<p>The example is class Watch, a digital watch, with its code on the right. Its fields hold three buttons (NEXT, UP, DOWN), three modes (TIME, STOPWATCH, ALARM), the current mode, and three Time objects, each with an hour and a minute.</p>'+
  '<p>doTransition(button) handles a press. On NEXT it moves to the next mode; otherwise it calls changeTime(button) on the current mode\'s time, which adds or takes away one minute.</p>'+
  '<p><b>Four strategies derive an FSM</b>: combining control flow graphs, using the software structure, modelling state variables, and using specifications.</p>',
 b:'<div id="ch8-wcode"></div>',after:'ch8_watchCode',
 key:'Four strategies: combine CFGs, software structure, state variables, specifications.'},

{id:'combine-cfgs',s:4,t:'Deriving an FSM: Watch',h:'Strategy 1: link the control flow graphs',
 idea:'<p>The first instinct of an inexperienced developer is to draw each method\'s control flow graph and link them. On the right, doTransition is the left box (nodes 1 to 14) and changeTime the right box (nodes 1 to 12).</p>'+
  '<p>doTransition calls changeTime at nodes 6, 8 and 10, so a dashed call edge runs from each into changeTime\'s entry.</p>'+
  '<p>Now the way back. A method must return to the call site it came from, so node 12 gets three return edges, to 6, 8 and 10, and the graph cannot say which is taken. That is <b>built-in nondeterminism</b>: several possible next steps and nothing to choose between them. Pick a call site to see it.</p>'+
  '<p>Worse, the nodes are statements, not states, so this is not really an FSM. The code must exist first, and the graph does not scale.</p>',
 b:'<div id="ch8-cfgs" class="ch8-wide" style="--ch8-minw:640px"></div>',after:'ch8_cfgs',
 key:'Linked CFGs: nodes are not states, returns are nondeterministic, the code must exist, no scaling.'},

{id:'structure',s:4,t:'Deriving an FSM: Watch',h:'Strategy 2: one state per method',
 idea:'<p>A more experienced programmer may map each method to a state: inMain, inDoTransition and inChangeTime on the right, with transitions labelled by the button and what it changes.</p>'+
  '<p>These are not really states. A method is usually an action, something the software does; a state is a situation that lasts.</p>'+
  '<p>The drawing shows the trouble through its own question marks. Should inChangeTime go back to inMain? What triggers the return to inDoTransition? <b>The answers depend on who draws it: the strategy is subjective</b>, and different testers get different graphs.</p>'+
  '<p>It also needs in-depth knowledge of the implementation, and the detailed design must exist before it can start.</p>',
 b:'<div id="ch8-struct" class="ch8-wide" style="--ch8-minw:520px"></div>',after:'ch8_struct',
 key:'Software structure: methods as states; subjective, needs deep implementation knowledge and the detailed design.'},

{id:'state-vars',s:4,t:'Deriving an FSM: Watch',h:'Strategy 3: model the state variables',
 idea:'<p>Strategy 3 is more mechanical. It starts from the <b>state variables</b>, the variables whose values define the state; they are usually fixed early in design.</p>'+
  '<p>First identify all of them, then keep the relevant ones. In Watch, the constants NEXT, UP, DOWN, TIME, STOPWATCH and ALARM are really just values, so they go. mode stays, with three values. Each of the three Time objects, watch, stopwatch and alarm, is replaced by its hour and minute.</p>'+
  '<p>In theory every combination of values is a different state, and ints have endless values. So count them as units of time, as the book does: an hour takes one of 24 values and a minute one of 60, so one time has 24 × 60 = 1440 values. Three times and the mode give</p>'+
  ch8_eq('1440 × 1440 × 1440 × 3 = 8,957,952,000 states')+
  '<p>Far too many; counting only the 12 hours the watch shows, 12 × 60 = 720 per time, is still far too many. So group values that act alike, which takes real knowledge of the program: 12:00, the rest of the 12 o\'clock hour, and 01:00 to 11:59. Three groups per time give 3 × 3 × 3 × 3 = 81.</p>'+
  '<p>Last, in each mode only that mode\'s time is shown and changed: in TIME mode the stopwatch and alarm do not matter. So a state is a mode plus a group of its own time, such as mode = TIME, watch = 12:00. Each mode gives 3 states and no state lies in two modes, so the counts add:</p>'+
  ch8_eq('3 (TIME) + 3 (STOPWATCH) + 3 (ALARM) = 9 states')+
  '<p>Step through the count on the right.</p>',
 b:'<div id="ch8-count"></div>',after:'ch8_count',
 key:'Identify state variables, drop constants, group values: 24 × 60 = 1440 values per time, grouped into 3: 3 × 3 × 3 × 3 = 81; only the current mode\'s time matters, so 3 + 3 + 3 = 9.'},

{id:'watch-row',s:4,t:'Deriving an FSM: Watch',h:'Drawing the transitions: every state meets every button',
 idea:'<p>With the states fixed, the transitions come from one procedure:</p>'+
  '<ol><li>Take a state and one button.</li><li>Run the code on a value in the state, at the edge of its range.</li><li>See which state the new value falls in, and draw an edge labelled with the button.</li></ol>'+
  '<p>On the right this is done in full for the TIME row: three states, two buttons, six steps. In a range state, try the end value, 12:59 for up, because inside the range the time stays put.</p>'+
  '<p><b>Each step reads changeTime</b>: one minute more or less, and the hour rolls over at the edges. The same six edges appear in the STOPWATCH and ALARM rows.</p>',
 b:'<div id="ch8-row" class="ch8-wide" style="--ch8-minw:560px"></div>',after:'ch8_row',
 key:'Transitions: for each state and each button, run the code on the state\'s edge value and draw an edge to the state it lands in.'},

{id:'nine-states',s:4,t:'Deriving an FSM: Watch',h:'Nine states, and a next button with three answers',
 idea:'<p>The full model, on the right, is three such rows, one per mode, with up and down inside each row. To fit, the figure shortens mode STOPWATCH to STOP and the stopwatch variable to stopw.</p>'+
  '<p>Now press next in the state mode = TIME, watch = 12:00. The watch moves to mode = STOP. But which of the three stopwatch states? That depends on the stopwatch\'s value, which this state does not record. So <b>every state has three transitions on next</b>. Click a state to draw them.</p>'+
  '<p>This nondeterminism is in the model, not in the code, where the stopwatch\'s value decides. The 81-state model would not have it.</p>'+
  '<p>A smaller nondeterministic model or a larger deterministic one: choosing is a test design decision.</p>',
 b:'<div id="ch8-nine" class="ch8-wide" style="--ch8-minw:640px"></div>',after:'ch8_nine',
 key:'Each of the 9 states has three next transitions: nondeterminism in the model, not in the code. The 81-state model avoids it.'},

{id:'spec-fsm',s:4,t:'Deriving an FSM: Watch',h:'Strategy 4: start from the specification',
 idea:'<p>Strategy 4 starts from explicit requirements or a formal specification of the behaviour; the tester may write one if none exists.</p>'+
  '<p>Watch\'s specification, in short: it keeps three times, the current time, the stopwatch and the alarm. Next moves from one to the following and back round. Up adds a minute to the time shown and down takes one away. Hours run from 1 to 12.</p>'+
  '<p>Each sentence becomes a piece of the FSM, as the table on the right shows, and for Watch the result is the same nine-state model.</p>'+
  '<p><b>FSMs from specifications are usually the cleanest and easiest to understand.</b> Their weakness is shared by all FSM testing: some implementation decisions are not modelled.</p>',
 b:ch8_tab(['The specification says','The FSM gets'],[
   ['three times: current, stopwatch, alarm','three modes, one time each'],
   ['next: current time, stopwatch, alarm, back','next transitions from each mode to the following one'],
   ['up and down change the time shown by one minute','up and down transitions inside each mode'],
   ['12-hour format, hours 1 to 12','the groups 12:00, 12:01..12:59, 01:00..11:59']]),
 key:'From the specification: the same nine states for Watch, usually the cleanest FSM.'},

{id:'tradeoffs',s:4,t:'Deriving an FSM: Watch',h:'What FSM testing gains and what it costs',
 idea:'<p>Graph coverage on FSMs has two advantages. Tests can be designed before the implementation exists, and analysing an FSM is much easier than analysing source code.</p>'+
  '<p>It has three disadvantages. Some implementation decisions are not modelled, so tests can miss them. Deriving an FSM is partly subjective, so results vary from tester to tester.</p>'+
  '<p>And <b>tests must be mapped to actual inputs</b>. The names in the FSM, such as next or mode = STOP, may not be the program\'s names, so each test path is turned into real calls:</p>'+
  ch8_eq('next  →  doTransition(NEXT)')+
  '<p>The table on the right compares the four strategies.</p>',
 b:ch8_tab(['Strategy','Nodes are','Needs','Main problem'],[
   ['1. Combine CFGs','statements','the code','not states; return edges nondeterministic; does not scale'],
   ['2. Software structure','methods','detailed design, deep knowledge','subjective; methods are actions'],
   ['3. State variables','sets of variable values','the design','judgement in grouping values; next is nondeterministic in the 9-state model'],
   ['4. Specifications','states named by the spec','requirements','some implementation decisions not modelled']]),
 key:'Two advantages (early tests, easier analysis); three disadvantages (unmodelled decisions, subjectivity, mapping tests to inputs).'},

{id:'check-derive',s:4,t:'Check · Deriving an FSM',h:'Which strategy gave that graph?',
 q:'<p>A tester\'s graph for Watch has a node with three outgoing edges, one back to each place a method is called from, and nothing in the graph says which edge is taken. Which derivation strategy produced it?</p>',
 o:['Using the software\'s structure','Modelling state variables','Using the specification','Combining control flow graphs'],a:3,
 why:'Linking CFGs adds a return edge from the callee\'s exit to every call site, so the exit node has one edge per call site and the graph cannot choose: built-in nondeterminism.',
 whyNot:{0:'Its states are methods; it has no per-call-site return edges.',1:'Its nondeterminism is on next, between states of the next mode, not on returns.',2:'A specification has no call sites.'},
 miss:{0:{why:'That mixes the two code-based strategies. Software structure draws one node per method; the per-call-site return edges come from linking CFGs.',tag:'fsm-strategy-mixup'},1:{why:'That recalls the wrong nondeterminism. The 9-state model has three next transitions to the next mode\'s states, not edges back to call sites.',tag:'fsm-strategy-mixup'},2:{why:'That ignores where the edges come from. Call sites exist only in code; a specification-based FSM has no return edges.',tag:'fsm-strategy-mixup'}},
 hint:'Which strategy has call sites in its graph at all?',src:'Deriving FSMs for Watch'},

{id:'check-nondet',s:4,t:'Check · Deriving an FSM',h:'Why three transitions on next?',
 q:'<p>In the 9-state model of Watch, why does the state mode = TIME, watch = 12:00 have three outgoing transitions on next?</p>',
 o:['doTransition chooses the next mode at random, so the model shows every choice','The stopwatch value is not in this state, so any stopwatch state can follow','Pressing next also changes the watch time, which has three groups','Watch has three buttons, so every state has one transition per button'],a:1,
 why:'Next leads to mode = STOP, and which stopwatch state follows depends on the stopwatch\'s value, which the 9-state model does not keep in a TIME state. The code is deterministic; the 81-state model would be too.',
 whyNot:{0:'doTransition always sets mode = STOPWATCH after TIME.',2:'Next changes only mode; changeTime is not called.',3:'All three transitions are on next.'},
 miss:{0:{why:'That puts the nondeterminism in the code. The code is deterministic; the model is not, because it leaves out the stopwatch value.',tag:'fsm-nondet-source'},2:{why:'That misreads doTransition. On NEXT it only changes mode; the time changes on UP and DOWN.',tag:'fsm-nondet-source'},3:{why:'That counts buttons instead of targets. The three transitions are all labelled next, one to each stopwatch group.',tag:'fsm-nondet-source'}},
 hint:'What does the next state need to know that the current state does not record?',src:'The state variable model of Watch'},

{id:'finish',s:4,t:'Finish',finish:true}
);
