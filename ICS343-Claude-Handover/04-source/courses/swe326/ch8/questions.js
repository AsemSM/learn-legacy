/* SWE 326 Chapter 8: concept items (multiple choice) with a miss reason and tag per wrong option. The book's exercises
   7.5 Q1 and Q2 are problem sets in courses/swe326/booklets/ex-7-5-1 and ex-7-5-2; extra sets: ex-7-5-client (a FileADT
   client, static and dynamic checking) and ex-7-5-watch (the Watch FSM). Every count and path below is checked in
   ch8/_verify/keys.js. Standalone: every item that names a graph, rule list or table shows it. */
var QB_INFO={title:'Practice questions',chapter:'Chapter 8',skipped:''};

var ch8q_RULES='<ol><li>An open(f) must be executed before every write(t)</li><li>An open(f) must be executed before every close()</li><li>A write(t) must not be executed after a close() unless an open(f) appears in between</li><li>A write(t) should be executed before every close()</li><li>A close() must not be executed after a close() unless an open(f) appears in between</li><li>An open(f) must not be executed after an open(f) unless a close() appears in between</li></ol>';
var ch8q_A={sys:'test-graph',G:{nodes:[1,2,3,4,5,6],edges:[[1,2],[1,3],[2,4],[3,4],[3,5],[5,3],[4,6]],init:[1],final:[6]},
  layout:{1:[241,345],2:[188,433],3:[299,425],4:[241,503],5:[299,503],6:[241,592]},notes:{1:'open(f)',2:'write(t)',5:'write(t)',6:'close()'},noteSide:{2:'left'},max:300,maxH:260};
var ch8q_B={sys:'test-graph',G:{nodes:[1,2,3,4,5,6,7,8],edges:[[1,2],[1,3],[2,4],[3,4],[3,5],[4,8],[5,6],[5,7],[6,3],[7,3]],init:[1],final:[8]},
  layout:{1:[573,316],2:[522,400],3:[628,400],4:[572,476],5:[684,465],6:[638,530],7:[719,530],8:[572,563]},notes:{1:'open(f)',4:'write(t)',5:'write(t)',7:'close()',8:'close()'},noteSide:{4:'left',8:'left'},max:340,maxH:260};
var ch8q_STORM={sys:'test-graph',G:{nodes:['TD','TS','SE','MH','H'],edges:[['TD','TS'],['TS','TD'],['TD','SE'],['TS','SE'],['TS','H'],['H','TS'],['H','SE'],['MH','SE'],['MH','H'],['H','MH']],init:['TD'],final:['SE']},
  layout:{TD:[410,268],TS:[836,268],SE:[628,413],MH:[411,565],H:[838,565]},max:320,maxH:220};
var ch8q_STORMTAB='<table class="plain"><tr><th>State</th><th>circulation</th><th>windspeed</th></tr><tr><td>Tropical Depression (TD)</td><td>yes</td><td>&lt; 39 mph</td></tr><tr><td>Tropical Storm (TS)</td><td>yes</td><td>39..73 mph</td></tr><tr><td>Hurricane (H)</td><td>yes</td><td>74..109 mph</td></tr><tr><td>Major Hurricane (MH)</td><td>yes</td><td>&gt;= 110 mph</td></tr><tr><td>Something Else (SE)</td><td>no</td><td>0..38 mph</td></tr></table>';

QB.push(
/* ---------- 1 Sequencing constraints ---------- */
{id:'D8-N1',from:'new',sec:1,kind:'mcq',form:'Generated: definitions',src:'deck 8 s03; book 7.5.1',ansFrom:'ours',
 prompt:'<p>Class Stack has <code>push(Object o)</code>, <code>pop()</code> and <code>isEmpty()</code>. Which of these statements about Stack is a sequencing constraint?</p>',
 o:['A push(o) must be called at least once before each pop()','pop() always returns the object that was pushed most recently','isEmpty() must not change the contents of the stack','push(o) must throw an exception when o is null'],a:0,
 miss:{1:{why:'That describes what one method does, its postcondition. A sequencing constraint is a rule on the order of calls.',tag:'seq-what-is'},2:{why:'That restricts the effect of one method. It says nothing about which call may come before which.',tag:'seq-what-is'},3:{why:'That is a rule on one call\'s input. A sequencing constraint relates two or more calls in order.',tag:'seq-what-is'}},
 why:'A sequencing constraint is a rule on the order in which methods may be called; only "push before each pop" orders calls.'},

{id:'D8-N2',from:'new',sec:1,kind:'mcq',form:'Generated: apply',src:'deck 8 s05; book 7.5.1',ansFrom:'ours',
 prompt:'<p>A queue\'s <code>deQueue()</code> has the precondition "at least one element must be on the queue", which implies the constraint "enQueue() before deQueue()". Which call sequence obeys that constraint and still breaks the precondition?</p>',
 o:['deQueue, enQueue','enQueue, enQueue, deQueue','enQueue, deQueue, deQueue','enQueue, deQueue, enQueue'],a:2,
 miss:{0:{why:'That breaks the constraint itself: the first call is a deQueue with no enQueue before it.',tag:'seq-counts'},1:{why:'Two elements go in and one comes out, so the precondition holds at the deQueue.',tag:'seq-counts'},3:{why:'The only deQueue follows an enQueue, so the queue holds one element when it runs.',tag:'seq-counts'}},
 why:'Both deQueues come after an enQueue, so the order rule holds, but the second finds the queue empty. A sequencing constraint cannot count calls; that needs state behaviour.'},

{id:'D8-N3',imp:1,keyWhy:'Must versus should sequencing rules are asked on every FSM and sequencing exam.',from:'new',sec:1,kind:'mcq',form:'Generated: apply',src:'deck 8 s06; book 7.5.1',ansFrom:'ours',
 prompt:'<p>FileADT has these six sequencing constraints:</p>'+ch8q_RULES+'<p>Which call sequence shows only a potential fault, not a fault?</p>',
 o:['open(f), write(t), close(), write(t), close()','write(t), open(f), write(t), write(t), close()','open(f), open(f), write(t), close()','open(f), write(t), close(), open(f), close()'],a:3,
 miss:{0:{why:'The second write(t) follows a close() with no open() between: rule 3, a must rule, so a fault.',tag:'seq-must-should'},1:{why:'The first write(t) runs before any open(f): rule 1, a must rule, so a fault.',tag:'seq-must-should'},2:{why:'The second open(f) follows an open(f) with no close() between: rule 6, a must rule, so a fault.',tag:'seq-must-should'}},
 why:'The last close() has no write(t) since the second open(f). Only rule 4 breaks, and rule 4 says should: a potential fault.'},

{id:'D8-N4',from:'new',sec:1,kind:'mcq',form:'Generated: apply',src:'deck 8 s06',ansFrom:'ours',
 prompt:'<p>FileADT has these six sequencing constraints:</p>'+ch8q_RULES+'<p>A client runs <code>open(f)</code>, <code>close()</code>, <code>open(f)</code>, <code>write(t)</code>, <code>close()</code>. Which rule does it break?</p>',
 o:['Rule 6, because a second open(f) is executed','Rule 4: the first close() has no write(t) before it','Rule 5, because close() is executed twice','No rule, because every write(t) comes after an open(f)'],a:1,
 miss:{0:{why:'That ignores "unless ... in between". A close() lies between the two opens, so rule 6 holds.',tag:'seq-between-ignored'},2:{why:'That ignores the open(f) at call 3, which lies between the two closes, so rule 5 holds.',tag:'seq-between-ignored'},3:{why:'That checks rule 1 only. Each close() needs a write(t) since its open, and the first close() has none.',tag:'seq-rule-mixup'}},
 why:'Calls 1 and 2 open and close the file with nothing written: rule 4, a should rule. Every other rule holds.'},

/* ---------- 2 Static and dynamic checking ---------- */
{id:'D8-N5',from:'new',sec:2,kind:'mcq',form:'Generated: apply',src:'deck 8 s10',ansFrom:'ours',
 prompt:'<p>Below is the control flow graph of a FileADT client, each node labelled with the call it makes. Which path answers rule 3\'s static question, a path from a close() to a write() with no open() between?</p>',fig:ch8q_B,
 o:['[1, 3, 5]','[7, 3, 4, 8]','[7, 3, 5]','[5, 7, 3]'],a:2,
 miss:{0:{why:'That path starts at the open(f) at node 1. Rule 3\'s question starts at a close().',tag:'seq-path-start'},1:{why:'That runs from the close at 7 to the close at 8: rule 5\'s question. It does pass the write at 4, but a path for rule 3 ends at the write.',tag:'seq-rule-mixup'},3:{why:'That reads the path backwards: it goes from a write at 5 to a close at 7, not from a close to a write.',tag:'seq-path-start'}},
 why:'From the close() at 7, the edge (7, 3) and then (3, 5) reach the write() at 5 with no open() between. [7, 3, 4] is the other answer.'},

{id:'D8-N6',from:'new',sec:2,kind:'mcq',form:'Generated: apply',src:'deck 8 s08',ansFrom:'ours',
 prompt:'<p>Below is a FileADT client\'s graph. Rule 1\'s static question asks for a path from the start node to a write() that goes through no open(). The answer is no. Why?</p>',fig:ch8q_A,
 o:['Every path starts at node 1, and node 1 is the open(f)','Nodes 2 and 5 are not final, so no test path ends at a write','The loop at nodes 3 and 5 always writes before the close','Rule 1 is a should rule, so static checking leaves it out'],a:0,
 miss:{1:{why:'That treats the question as a test path question. Static checking asks for any path to a write, not a path that ends at a final node.',tag:'seq-static-is-run'},2:{why:'That answers rule 4\'s question, about writes before the close, and guesses at what the program does. Rule 1 is about reaching a write without an open.',tag:'seq-rule-mixup'},3:{why:'Rule 1 says must. And static checking turns every rule into a path question, should rules included.',tag:'seq-must-should'}},
 why:'The only initial node is node 1, which opens the file, so every path has an open() before any write().'},

{id:'D8-N7',from:'new',sec:2,kind:'mcq',form:'Generated: apply',src:'deck 8 s11, s12',ansFrom:'ours',
 prompt:'<p>Dynamic checking test requirement TR 4, aimed at rule 4, says: cover every path from each open() to each close() that goes through no write(). On the client graph, what does it ask a test to run?</p>',fig:ch8q_A,
 o:['[1, 2, 4, 6]','[1, 3, 5, 3, 4, 6]','Nothing: the client is correct','[1, 3, 4, 6]'],a:3,
 miss:{0:{why:'That path goes through node 2, which writes. TR 4 asks for paths with no write().',tag:'seq-path-start'},1:{why:'That path runs the loop body at node 5, which writes. It is the run that avoids the violation, not the requirement.',tag:'seq-path-start'},2:{why:'That mixes up "empty" and "infeasible". The requirement has a path; if the program is correct, no test can run it.',tag:'seq-infeasible-good'}},
 why:'[1, 3, 4, 6] goes from the open at 1 to the close at 6 avoiding both writes. If the loop at 3 must run once, it is infeasible, which is what a correct client gives.'},

{id:'D8-N8',from:'new',sec:2,kind:'mcq',form:'Generated: definitions',src:'deck 8 s11; book 7.5.1',ansFrom:'ours',
 prompt:'<p>Why are static methods not enough to check a client against sequencing constraints?</p>',
 o:['They cannot follow the loops in a control flow graph','Whether a path can really execute is undecidable in general','They only find violations of should rules, not of must rules','The graph shows which calls are made but not in what order'],a:1,
 miss:{0:{why:'Static checking follows loops fine: [7, 3, 4] runs round one. The trouble is knowing whether a path can run.',tag:'seq-static-is-run'},2:{why:'Static checking asks a path question for every rule, must and should alike.',tag:'seq-must-should'},3:{why:'The edges of a control flow graph are the order: a path is a sequence of calls.',tag:'seq-static-is-run'}},
 why:'A violating path may be infeasible, and no method decides feasibility for every program. So the program must also be run, with tests that try to violate each rule.'},

/* ---------- 3 Finite state machines ---------- */
{id:'D8-N9',from:'new',sec:3,kind:'mcq',form:'Generated: apply',src:'deck 8 s14; book 7.5.2',ansFrom:'ours',
 prompt:'<p>A storm FSM has two state variables, circulation and windspeed, and the five states below.</p>'+ch8q_STORMTAB+'<p>A reading is circulation = yes, windspeed = 74 mph, pressure = 980 hPa. Which state is the storm in?</p>',
 o:['Tropical Storm (39..73 mph)','Major Hurricane (110 mph or more)','Hurricane (74..109 mph)','None: pressure is not in any state'],a:2,
 miss:{0:{why:'Tropical Storm stops at 73 mph; 74 is the first value of the Hurricane range.',tag:'fsm-state-values'},1:{why:'That lets the low pressure push the storm up a state. Pressure is not one of the variables that define a state here.',tag:'fsm-state-values'},3:{why:'Other variables may exist without being part of the state. The state is fixed by circulation and windspeed alone.',tag:'fsm-state-values'}},
 why:'Circulation yes and 74 mph lie in Hurricane\'s set of values (74..109 mph). Pressure is not a state variable.'},

{id:'D8-N10',from:'new',sec:3,kind:'mcq',form:'Generated: definitions',src:'deck 8 s16, s17',ansFrom:'ours',
 prompt:'<p>In an elevator\'s state machine, one transition carries two annotations:</p><table class="plain"><tr><th>Transition</th><th>Annotations</th></tr><tr><td>Closed → Open (open elevator door)</td><td>elevSpeed = 0<br>openButton = pressed</td></tr></table><p>Which is the guard and which the triggering event?</p>',
 o:['Both are guards, and the transition needs no trigger','Guard: elevSpeed = 0; trigger: openButton = pressed','Guard: openButton = pressed; trigger: elevSpeed = 0','Both are triggers; either one alone opens the door'],a:1,
 miss:{0:{why:'A guard only allows a transition; something must cause it. Pressing the button is the change that causes it.',tag:'fsm-guard-trigger'},2:{why:'That swaps the roles. The guard is the condition that must hold (the elevator is still); the trigger is the change that causes the move (the press).',tag:'fsm-guard-trigger'},3:{why:'The elevator stopping does not open the door by itself, and a press while moving does nothing: the two play different roles.',tag:'fsm-guard-trigger'}},
 why:'A guard (precondition) must be true for the transition; the triggering event is the change to a variable that causes it.'},

{id:'D8-N11',imp:1,keyWhy:'Edge-pair coverage names for FSMs are easy to swap.',from:'new',sec:3,kind:'mcq',form:'Generated: definitions',src:'deck 8 s18',ansFrom:'ours',
 prompt:'<p>A test set for a finite state machine takes every pair of consecutive transitions at least once. Which criterion does it satisfy, under its state machine name?</p>',
 o:['Transition-pair coverage','Transition coverage only','State coverage only','Complete path coverage'],a:0,
 miss:{1:{why:'Transition coverage (edge coverage) is met too, but the set does more: pairs of transitions are edge-pair coverage, transition-pair coverage.',tag:'fsm-cover-names'},2:{why:'State coverage is node coverage. Covering every pair of transitions covers every transition and every state as well.',tag:'fsm-cover-names'},3:{why:'Complete path coverage needs every path, which a graph with loops cannot meet. Pairs of transitions are edge-pair coverage.',tag:'fsm-cover-names'}},
 why:'Edge-pair coverage on an FSM is called transition-pair coverage; it also gives transition and state coverage.'},

{id:'D8-N12',from:'new',sec:3,kind:'mcq',form:'Generated: apply',src:'deck 8 s18; book 7.5.2',ansFrom:'ours',
 prompt:'<p>A thermostat\'s finite state machine has four states and no final state, since the device runs for ever. What must the tester do before writing test paths for transition coverage?</p>',
 o:['Add a new final state with an edge from every state','Choose initial and final states for the test paths','Use simple paths only, which need no final node','Switch to data flow criteria on the states instead'],a:1,
 miss:{0:{why:'That changes the model and adds transitions the thermostat does not have. The tester only chooses where test paths start and stop.',tag:'test-path-ends'},2:{why:'Coverage is met by test paths, which run from an initial to a final node; simple paths are requirements, not tests.',tag:'test-path-ends'},3:{why:'Data flow rarely fits an FSM: states seldom hold defs or uses. And it does not remove the need for final nodes.',tag:'fsm-cover-names'}},
 why:'An FSM often has no final node, so the tester picks the initial and final states, sometimes arbitrarily, before forming test paths.'},

{id:'D8-N13',imp:1,keyWhy:'Counting FSM test requirements from the graph is quick and common.',from:'new',sec:3,kind:'mcq',form:'Generated: apply',src:'deck 8 s14, s18',ansFrom:'ours',
 prompt:'<p>The storm FSM below is tested from TD (initial) to SE (final), the tester\'s choice. SE has no outgoing transitions. What is the smallest number of tests for transition-pair coverage?</p>',fig:ch8q_STORM,
 o:['4','16','6','10'],a:2,
 miss:{0:{why:'That is the bound for transition coverage: four transitions enter SE. For pairs, count the pairs that end in SE.',tag:'fsm-cover-count'},1:{why:'That gives each of the 16 pairs its own test. One test covers every pair along it; only pairs ending in SE force separate tests.',tag:'fsm-cover-count'},3:{why:'That counts one test per transition. Neither the transitions nor the pairs need a test each.',tag:'fsm-cover-count'}},
 why:'A test stops at SE, so it takes exactly one pair that ends in SE. Six pairs end there ([TD, TS, SE], [TS, TD, SE], [TS, H, SE], [H, TS, SE], [MH, H, SE], [H, MH, SE]), and six tests can cover all 16 pairs.'},

{id:'D8-N14',from:'new',sec:3,kind:'mcq',form:'Generated: definitions',src:'deck 8 s18',ansFrom:'ours',
 prompt:'<p>Why do data flow criteria rarely apply to finite state machines?</p>',
 o:['A finite state machine has states but no edges joining them','Data flow needs a final node, and state machines never have one','Transitions take no time, so no variable can change along one','States seldom hold defs or uses; few variables are modelled'],a:3,
 miss:{0:{why:'Transitions are the edges of an FSM. The problem is what sits on the nodes.',tag:'fsm-cover-names'},1:{why:'A tester can choose final states for any criterion. Data flow fails because there are few defs and uses to pair.',tag:'test-path-ends'},2:{why:'Variables do change across a transition: that is what a transition is. They are just not recorded as defs and uses on the states.',tag:'fsm-cover-names'}},
 why:'FSM nodes often include no defs or uses of variables, and an FSM typically models only a subset of the variables.'},

/* ---------- 4 Deriving an FSM: Watch ---------- */
{id:'D8-N15',from:'new',sec:4,kind:'mcq',form:'Generated: apply',src:'deck 8 s28; book 7.5.2',ansFrom:'ours',
 prompt:'<p>Watch has the state variable mode (TIME, STOPWATCH or ALARM) and three times, watch, stopwatch and alarm, each grouped into 12:00, 12:01..12:59 and 01:00..11:59. If only the current mode\'s time matters, how many states are there?</p>',
 o:['81','12','27','9'],a:3,
 miss:{0:{why:'That is 3 × 3 × 3 × 3, every combination of all four variables. When only the current mode\'s time matters, the modes add instead.',tag:'fsm-state-count'},1:{why:'That adds mode\'s three values on top of the 3 + 3 + 3 time states. The mode is already part of each of the nine.',tag:'fsm-state-count'},2:{why:'That multiplies the three times and drops the mode. Each mode keeps only its own time, so the counts add.',tag:'fsm-state-count'}},
 why:'Each mode pairs with three groups of its own time: 3 + 3 + 3 = 9.'},

{id:'D8-N16',from:'new',sec:4,kind:'mcq',form:'Generated: definitions',src:'deck 8 s24, s25',ansFrom:'ours',
 prompt:'<p>A tester draws Watch\'s finite state machine with one state per method: inMain, inDoTransition and inChangeTime. What is the main weakness of this strategy?</p>',
 o:['Its return edges are nondeterministic, one per call','It is subjective: different testers get different graphs','Every state has three outgoing transitions on next','Some implementation decisions are left out of the model'],a:1,
 miss:{0:{why:'That is the weakness of linking control flow graphs, strategy 1. A method-per-state graph has no call-site edges.',tag:'fsm-strategy-mixup'},2:{why:'That is the nondeterminism of the 9-state model built from state variables, strategy 3.',tag:'fsm-strategy-mixup'},3:{why:'That is named as the weakness of specification-based FSMs and of FSM testing in general, not of this strategy in particular.',tag:'fsm-strategy-mixup'}},
 why:'Methods are actions, not states, and what triggers each transition is a matter of opinion, so different testers draw different graphs. It also needs deep knowledge of the implementation.'},

{id:'D8-N17',from:'new',sec:4,kind:'mcq',form:'Generated: definitions',src:'deck 8 s32',ansFrom:'ours',
 prompt:'<p>Which of these is an advantage of applying coverage criteria to finite state machines?</p>',
 o:['Test paths use the program\'s own names for every input','Every implementation decision shows up in the FSM','Tests can be designed before the implementation exists','Every tester derives the same FSM from the same code'],a:2,
 miss:{0:{why:'The opposite: FSM names may differ from the program\'s, so tests must be mapped to actual inputs. That is a disadvantage.',tag:'fsm-tradeoff'},1:{why:'The opposite: some implementation decisions are not modelled in the FSM. That is a disadvantage.',tag:'fsm-tradeoff'},3:{why:'The opposite: deriving an FSM is partly subjective, so results vary. That is a disadvantage.',tag:'fsm-tradeoff'}},
 why:'The two advantages: tests can be designed before implementation, and analysing an FSM is much easier than analysing source code.'}
);
