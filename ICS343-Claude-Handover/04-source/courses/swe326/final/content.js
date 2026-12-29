/* SWE 326 Chapter 13: Before the final, the written problems drilled. Not a teaching chapter: one slide per kind of written
   problem on the paper final (chapters 7, 8, 9, 11, 12), each with the recipe as numbered moves, the traps (named after the
   chapters' miss tags) and a link to the slide that teaches it. Practice holds one timed problem set per kind (booklets
   fin-*, chapter 'final') and a mixed multiple-choice set on the whole course. Every key: final/_verify/keys.js.
   Slide ids are stable; never rename them. No beats: each recipe is a short numbered list, not a board to build. */
var LESSON={name:'Before the final: the written problems, drilled',
  sections:['Start','Graphs from design','Specifications and use cases','Logic coverage','Mixed review'],
  keyPoints:[
   'Call graph: a node per method, an edge per call in a body; final nodes wherever a call chain can stop, not only at the bottom.',
   'Coupling: last-defs reach the call site def-clear; first-uses are reached def-clear and use-clear; the assignment at the call site is the transfer, not a use.',
   'Sequencing constraints: each rule becomes a path question on the client graph; a static violation is a potential fault, and dynamic checking turns it into a test.',
   'FSM from state variables: states are the product of each variable\'s values; for each state and each method, run the code and draw the edge.',
   'Use case: steps become action states, alternatives become branches with guards; one edge into a final node per test.',
   'PC, CC, CoC: two rows, two rows that flip every clause, all rows; neither PC nor CC subsumes the other.',
   'Determination: substitute true and false for the major clause, simplify both sides, then XOR; the major clause never stays in the answer.',
   'Pairs: GACC from the determination rows, CACC also needs p to change, RACC also keeps every minor clause fixed.',
   'Source code: predicates, clauses, reachability, then solve each row for inputs, checking that one clause\'s value does not break another.'],
  reading:'Introduction to Software Testing, 2nd edition: sections 7.4 to 7.6, 8.1 and 8.3'};

/* notation tokens (systems/reading; the kinds are the course glossary's) */
function final_n(k,h,ln,t){return '<span class="nt" data-k="'+k+'"'+(t?' data-t="'+t+'"':'')+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function final_s(h,t){return final_n('sym',h,'',t)}
function final_pr(h){return final_n('pred',h)}
function final_cl(h){return final_n('cl',h)}
function final_v(h){return final_n('val',h)}
function final_pa(a){return final_n('path','['+a.join(', ')+']')}
function final_set(h){return final_n('set',h)}
function final_tm(h,t){return '<span class="tm" data-t="'+(t||h)+'">'+h+'</span>'}
function final_steps(list){return '<ol class="final-steps">'+list.map(function(s){return '<li>'+s+'</li>'}).join('')+'</ol>'}
/* a link to the slide that teaches a step: gid 'ch7:draw-call-graph' opens #ch7-draw-call-graph */
function final_go(gid,text){return '<a class="final-go" href="#'+gid.replace(':','-')+'">'+text+'</a>'}
function final_taught(ch,links){return '<p class="final-src">Taught in '+ch+': '+links.map(function(l){return final_go(l[0],l[1])}).join(', ')+'.</p>'}
/* the right side: the traps, each a named slip and one line on how it costs marks */
function final_traps(list,foot){return '<div class="final-traps"><p class="final-th">Traps</p><ul>'+list.map(function(t){return '<li><b>'+t[0]+'.</b> '+t[1]+'</li>'}).join('')+'</ul>'+(foot?'<p class="final-foot">'+foot+'</p>':'')+'</div>'}
var final_p=final_s('p'),final_pc=final_s('p<sub>c</sub>');

S.push(
{id:'start',s:0,t:'SWE 326 · Chapter 13',h:'Before the final: the written problems, drilled',hero:true,
 idea:'<p>The final is on paper. Its written problems come from chapters 7, 8, 9, 11 and 12: you draw graphs, list paths and pairs, build truth tables and give inputs. The revision chapter (decks 1 to 6) and fuzz testing (chapter 10) come only as multiple choice.</p>'+
  '<p>This chapter teaches nothing new. Each slide is one kind of written problem: the <b>recipe</b> as numbered moves, the traps that cost marks, and links back to the pages of the chapter that teaches it.</p>'+
  '<p>Then Practice holds one timed problem per kind, worked one step at a time, and a mixed multiple-choice set on the whole course.</p>'},

/* ---------- 1 Graphs from design (chapter 7) ---------- */
{id:'call-graph',s:1,t:'Graphs from design',h:'Recipe: a call graph from code, then tests on it',
 idea:'<p>You are given a few methods and some test calls. You are asked to draw the '+final_tm('call graph')+', trace each test, pick minimal test sets and list the prime paths.</p>'+
  final_steps([
   'One node per method. One edge from a caller to each method its body calls, once, however many times the call is written.',
   'The initial node is the method the tests call. A node is <b>final wherever a call chain can stop</b>: a method that calls nothing, or calls nothing on one branch.',
   'Trace each test: evaluate each if with the test\'s values and write the call path, such as '+final_pa(['f1','f3','f5','f6'])+'.',
   'Node Coverage needs every node on some test path, Edge Coverage every edge. Minimal: drop each test in turn and check that something is lost.',
   'With no cycles, every prime path runs from a node with no edge in to a node with no edge out. Compare them with the test paths.'])+
  final_taught('chapter 7',[['ch7:draw-call-graph','drawing a call graph'],['ch7:cg-minimal','minimal sets'],['ch7:cg-prime','prime paths of a call graph']]),
 b:final_traps([
   ['Finals only at the bottom','A method that calls nothing on one branch is final too: in the f1 to f6 call graph of chapter 7 ('+final_go('ch7:draw-call-graph','drawing a call graph')+'), f2 calls f3 only when a is even, so f2 is final.'],
   ['Node sets as edge sets','A set that visits every node can still skip an edge: in that f1 to f6 graph, tests can reach f3 straight from f1 and never take f2 → f3 ('+final_go('ch7:cg-minimal','minimal sets')+').'],
   ['Minimal read as minimum','Minimal: no test can be dropped. Minimum: the smallest such set. There can be several minimal sets.'],
   ['A short test path called prime','The path of a test that stops early sits inside a longer simple path, so it is not prime.'],
   ['Trusting the graph with values','The graph never sees arguments: a prime path no test tours may need values no input gives.']]),
 key:'Final nodes are wherever a call chain can stop; minimal means no test can be dropped.'},

{id:'coupling',s:1,t:'Graphs from design',h:'Recipe: last-defs, first-uses and coupling du-pairs',
 idea:'<p>You are given a caller and a callee with line numbers. You are asked for the '+final_tm('last-def')+'s, the '+final_tm('first-use')+'s, the '+final_tm('coupling du-pair')+'s and inputs that tour them.</p>'+
  final_steps([
   'Find the '+final_tm('call site')+' and write the interface: each actual parameter to its formal parameter, and the returned variable to the one that receives it.',
   'Last-defs: each definition of an actual that reaches the call site by a def-clear path. For the return value: each definition that reaches a return.',
   'First-uses: each use the value reaches by a path that is def-clear and use-clear. After the call, the assignment at the call site is the <b>transfer</b>, not a use.',
   'Pair every last-def with every first-use of the same value, as triples such as '+final_v('(trash(), m, 5) → (takeOut(), a, 19)')+'.',
   'All-Coupling-Use needs every pair toured: choose inputs that send each last-def down its branch, and say which pair no input reaches.'])+
  final_taught('chapter 7',[['ch7:last-def-first-use','last-defs'],['ch7:first-use','first-uses'],['ch7:coupling-criteria','the three criteria'],['ch7:trash-pairs','trash and takeOut']]),
 b:final_traps([
   ['The transfer counted as a use','In chapter 7\'s trash and takeOut ('+final_go('ch7:trash-pairs','the pairs')+'), line 12, int o = takeOut (m, n), only stores the returned value in o. Its first use is line 13, the next line that reads o.'],
   ['A branch definition dropped','A definition inside an if still reaches the call when the if is taken: in trash, m = 0 at line 5 and m = 4 at line 7 (inside if (x &gt; 0)) are both last-defs.'],
   ['An overwritten definition kept','A definition that is always redefined before the call is not a last-def. In chapter 7\'s Example 2 ('+final_go('ch7:example-2','two partial CFGs')+'), the caller sets x at node 1, but every path then passes node 2, which sets x again, so only nodes 2 and 3 are last-defs.'],
   ['Later uses kept','A use that always comes after another use is not a first-use. In Example 2, the callee\'s formal parameter y is used at 11, 12 and 13, but 13 always follows 11 or 12, so the first-uses are 11 and 12.'],
   ['Pairs across two calls','A value passed on to a third method makes no transitive pair.']]),
 key:'Last-def: def-clear to the call site. First-use: def-clear and use-clear. The call site assignment is the transfer.'},

/* ---------- 2 Specifications and use cases (chapters 8, 9) ---------- */
{id:'sequencing',s:2,t:'Specifications and use cases',h:'Recipe: checking a client against sequencing constraints',
 idea:'<p>You are given the rules on the order of calls, such as the six for a file\'s open, write and close, and a client method. You are asked which paths break a rule and which test would run one.</p>'+
  final_steps([
   'Draw the client\'s graph, one node per line, and write beside each node the call it makes.',
   'Turn each rule into a path question. "An open must come before every write": is there a path from the initial node to a write with no open on it? "No write after a close unless an open is between": a path from a close to a write with no open on it.',
   'List the simple paths that answer yes, starting at the call where the violation begins. Mark each one as breaking a <b>must</b> rule (a fault) or a should rule (a potential fault).',
   'A path in the graph may never run. For dynamic checking, make each violating path a test requirement and give inputs that take it.'])+
  final_taught('chapter 8',[['ch8:fileadt','the six rules'],['ch8:static-a','static checking'],['ch8:dynamic-trs','dynamic checking']]),
 b:final_traps([
   ['Must and should swapped','Breaking a must rule is a fault. Breaking a should rule, like a close with no write before it, is only a potential fault.'],
   ['Every path from the start','The rule "no write after a close" is about paths from the close. Start the path where the violation begins.'],
   ['"Unless in between" ignored','A close, then an open, then a write is legal.'],
   ['A static path read as a run','Finding the path shows a possible violation. It is a failure only if some input takes it.']]),
 key:'Each rule is a path question; list the paths, say must or should, then give a test that takes one.'},

{id:'fsm',s:2,t:'Specifications and use cases',h:'Recipe: an FSM from state variables, then covering it',
 idea:'<p>You are given a class with fields and methods. You are asked for its states, its '+final_tm('finite state machine')+' and tests that cover it.</p>'+
  final_steps([
   'List the '+final_tm('state variable')+'s: the fields that keep a value between calls. Drop constants.',
   'Give each variable its values, grouping a large range into parts that behave alike. The number of states is the <b>product</b> of the counts.',
   'Draw a node per state and mark the initial state, the values a new object has.',
   'For each state and each method, run the code on a value from the state (at the edge of a range), see which state the result falls in, and draw an edge labelled with the method. Leave out self-loops when asked.',
   'State, transition and transition-pair coverage are node, edge and edge-pair coverage. A test is a sequence of calls from the initial state.'])+
  final_taught('chapter 8',[['ch8:state-vars','modelling state variables'],['ch8:watch-row','drawing the transitions'],['ch8:cover-fsm','covering an FSM']]),
 b:final_traps([
   ['Counts added, not multiplied','Two variables with 2 and 3 values give 2 × 3 = 6 states, not 5.'],
   ['A method drawn as a state','A state is one set of values of the variables. Methods label the edges.'],
   ['A transition skipped','Every state meets every method. The table of state against method is how nothing is missed.'],
   ['Coverage names mixed','Transition coverage is edge coverage; transition-pair coverage is edge-pair coverage.'],
   ['A final state assumed','An FSM has no final node. You choose where each test stops.']]),
 key:'States: the product of each variable\'s value groups. Transitions: every state meets every method.'},

{id:'use-case',s:2,t:'Specifications and use cases',h:'Recipe: a use case to an activity graph, tests and scenarios',
 idea:'<p>You are given an elaborated '+final_tm('use case')+'. You are asked to draw its activity graph, give tests for node and edge coverage, count the scenarios and write a test case.</p>'+
  final_steps([
   'Each numbered step becomes an '+final_tm('action state')+'. Steps that are one action can share a node.',
   'Each alternative becomes a '+final_tm('sequential branch')+' at the step where it is decided, with a guard in brackets on each way out.',
   'Edges follow the flow. The first step is initial; every way the run can end is final.',
   'Edge Coverage: <b>each edge into a final node needs its own test</b>, and a loop needs a test that goes round. Node Coverage often needs fewer.',
   'A '+final_tm('scenario')+' is a complete path that makes sense to users; a loop must be bounded before scenarios can be counted. A test case: inputs from the guards on the path, the expected result from the use case text.'])+
  final_taught('chapter 9',[['ch9:build-graph','building the graph'],['ch9:edge-cov','edge coverage'],['ch9:test-values','test cases'],['ch9:scenarios','scenarios']]),
 b:final_traps([
   ['An alternative drawn as a step','"If the card is not valid" is a branch with two guarded edges, not a box.'],
   ['One test per final node for EC','Three edges into one final node need three tests.'],
   ['Counting scenarios round a free loop','A loop with no limit gives infinitely many complete paths. Say so, or bound it.'],
   ['A graph path taken as runnable','A path can break a rule the software keeps. In chapter 9\'s ATM Withdraw Funds graph ('+final_go('ch9:pin-limit','the 3-PIN limit')+'), [1, 2, 4, 5, 6, 7, 9, 10, 11, 8] confiscates the card after one wrong PIN, but the ATM allows three tries.'],
   ['The expected result from the graph','The graph gives the path. The expected result comes from the use case text.']]),
 key:'Steps are boxes, alternatives are diamonds with guards; each edge into a final node is a test.'},

/* ---------- 3 Logic coverage (chapters 11, 12) ---------- */
{id:'pc-cc-coc',s:3,t:'Logic coverage',h:'Recipe: clauses, the truth table, PC, CC and CoC',
 idea:'<p>You are given a predicate, '+final_p+', such as '+final_pr('a ∧ (¬b ∨ c)')+'. You are asked for its clauses, its truth table and tests for '+final_tm('PC')+', '+final_tm('CC')+' and '+final_tm('CoC')+'.</p>'+
  final_steps([
   'List the clauses: the pieces with no logical operator. A comparison such as '+final_cl('x &gt; 3')+' is one clause; '+final_pr('¬b')+' uses the clause '+final_cl('b')+'.',
   'Build the table: 2 to the power n rows for n clauses, row 1 all true, counting down in binary. Fill in '+final_p+' row by row.',
   'PC: one row where '+final_p+' is true and one where it is false. CC: each clause true in some row and false in some row; two rows that flip every clause do it.',
   'CoC: every row, so 8 tests for 3 clauses.',
   'To show that neither subsumes the other, find two CC rows with the same '+final_p+', and two PC rows that keep some clause fixed.'])+
  final_taught('chapter 11',[['ch11:predicate-clause','clauses'],['ch11:pc','PC'],['ch11:cc','CC'],['ch11:pc-vs-cc','neither subsumes'],['ch11:coc','CoC']]),
 b:final_traps([
   ['A clause per variable or per operator','x &gt; 3 is one clause; ¬b is not a new clause.'],
   ['CC taken to give PC','Two rows can flip every clause and give p the same value both times.'],
   ['PC taken to give CC','p true then false can leave a clause true in both rows.'],
   ['CoC counted as 2n','Combinatorial coverage is every row: 2 to the power n, not twice n.']]),
 key:'PC: '+final_p+' true and false. CC: each clause true and false. CoC: every row. CC and PC do not imply each other.'},

{id:'determination',s:3,t:'Logic coverage',h:'Recipe: where a clause determines p, by XOR',
 idea:'<p>You are asked for '+final_pc+', the condition on the other clauses under which a major clause '+final_cl('c')+' decides '+final_p+'.</p>'+
  final_steps([
   'Write the definition: '+final_pr('p<sub>c</sub> = p<sub>c=true</sub> ⊕ p<sub>c=false</sub>')+'.',
   'Copy '+final_p+' twice: replace every '+final_cl('c')+' by true in the first copy and by false in the second.',
   'Simplify each copy with the identities: '+final_pr('true ∧ x = x')+', '+final_pr('false ∨ x = x')+', '+final_pr('true ∨ x = true')+', '+final_pr('false ∧ x = false')+'.',
   'Remove the XOR: '+final_pr('true ⊕ x = ¬x')+', '+final_pr('false ⊕ x = x')+', otherwise '+final_pr('x ⊕ y = (x ∧ ¬y) ∨ (¬x ∧ y)')+'. Simplify with De Morgan.',
   'Read the result: the rows where '+final_pc+' is true are where '+final_cl('c')+' determines '+final_p+'. If '+final_pc+' is simply true, the clause always decides; if false, never, a sign of a fault.'])+
  final_taught('chapter 11',[['ch11:determination','determination'],['ch11:pc-formula','the XOR formula'],['ch11:xor-extra','the extra subtle example']]),
 b:final_traps([
   ['p written for p<sub>c</sub>','The answer is a condition on the minor clauses, not the predicate itself.'],
   ['The major clause left in','After the substitution the major clause is gone. If it is still in the answer, a copy was not substituted.'],
   ['Determination read as c = p','For p = ¬a, a determines p in every row, yet a and p always differ.'],
   ['De Morgan half done','¬(x ∧ y) is ¬x ∨ ¬y: the operator flips as the negation moves in.']]),
 key:'Substitute true and false, simplify each copy, then XOR. The major clause never appears in the answer.'},

{id:'acc-pairs',s:3,t:'Logic coverage',h:'Recipe: GACC, CACC and RACC pairs from the table',
 idea:'<p>You are asked for the row pairs that meet each active clause criterion for a major clause '+final_cl('c')+'.</p>'+
  final_steps([
   'Add a column for '+final_pc+' to the truth table and mark the rows where it is true: there '+final_cl('c')+' determines '+final_p+'.',
   'Split the marked rows into those with '+final_cl('c')+' true and those with '+final_cl('c')+' false.',
   'GACC: any marked row with '+final_cl('c')+' true against any marked row with '+final_cl('c')+' false.',
   'CACC: keep the GACC pairs where '+final_p+' also differs. RACC: keep the CACC pairs whose minor clauses are all the same.',
   'Write each pair as (row with '+final_cl('c')+' true, row with it false). For a smallest test set, pick pairs for the clauses that share rows.'])+
  '<p>On '+final_pr('a ∧ (b ∨ c)')+' for clause '+final_cl('a')+': '+final_pr('p<sub>a</sub> = b ∨ c')+' marks rows 1, 2, 3 against 5, 6, 7. That gives 9 GACC pairs, the same 9 for CACC, and 3 for RACC: '+final_n('rows','(1, 5)')+', '+final_n('rows','(2, 6)')+', '+final_n('rows','(3, 7)')+'.</p>'+
  final_taught('chapter 11',[['ch11:tabular','the tabular shortcut'],['ch11:cacc','CACC'],['ch11:racc','RACC'],['ch11:whole-procedure','the whole procedure']]),
 b:final_traps([
   ['A GACC pair passed as CACC','If the predicate has the same value in both rows, the pair meets GACC only.'],
   ['A CACC pair passed as RACC','RACC needs every minor clause equal; one changed minor makes it CACC only.'],
   ['A row where c does not decide','Both rows of a pair must be rows where c determines the predicate.'],
   ['Rows given, not pairs','The criterion asks for pairs: each row with c true must be matched to one with c false.'],
   ['Infeasible rows kept','If the program rules a row out, a RACC pair may vanish while a CACC pair remains.']]),
 key:'GACC: '+final_cl('c')+' decides in both rows. CACC: and '+final_p+' differs. RACC: and every minor clause is the same.'},

{id:'source-code',s:3,t:'Logic coverage',h:'Recipe: logic coverage on source code, back to inputs',
 idea:'<p>You are given a method with line numbers. You are asked for its predicates, their '+final_tm('reachability condition')+'s and inputs for a criterion.</p>'+
  final_steps([
   'Extract the predicates: each if, while and for. An else has no predicate of its own.',
   'Abbreviate the clauses as a, b, c. Mark each variable as an input or an '+final_tm('internal variable')+', and write each internal one in terms of the inputs.',
   'Reachability: for each predicate, the condition to arrive there. That condition joins the decisions taken before the predicate.',
   'Apply the criterion to get the rows. For each row, write every clause as a condition on the inputs, add the reachability condition, and <b>solve backward</b> for values.',
   'Check the clauses that share a variable: a value chosen for one may change another. Drop rows no input can give, and write the expected result.'])+
  final_taught('chapter 12',[['ch12:four-steps','the four steps'],['ch12:reachability','reachability'],['ch12:dtemp','internal variables'],['ch12:cacc-backward','solving a row']]),
 b:final_traps([
   ['Reachability ignored','Values that make the clauses right are useless if an earlier return stops the run.'],
   ['An internal variable set by hand','In chapter 12\'s Thermostat ('+final_go('ch12:dtemp','dTemp')+'), dTemp comes from getSetting (period, day), not from an input. Set it through the object\'s own methods: setSetting (MORNING, WEEKDAY, 69), setPeriod, setDay.'],
   ['One clause breaks another','Changing one input to flip clause a can flip clause c when the two clauses share that input. Recheck every clause.'],
   ['Short circuit forgotten','In Java, a && b skips b when a is false. A clause value the run never computes tests nothing.'],
   ['Don\'t-care values fixed too early','Pick them after reachability is known.']]),
 key:'Predicates, clauses, reachability, rows; solve each row backward and recheck every clause that shares a variable.'},

/* ---------- 4 Mixed review ---------- */
{id:'timed-run',s:4,t:'Mixed review',h:'The timed run: one problem per kind, then the whole course',
 idea:'<p>Practice for this chapter holds eight timed problem sets, one per recipe, each with new code, a new graph or a new predicate. Paper mode is on: write each part on paper first, then check it or open the worked solution one step at a time.</p>'+
  '<p>Keep to the time beside each set; it is about what a written question of that size gets on the exam. Where a part asks you to draw, the sketch pad takes your graph and marks what is missing.</p>'+
  '<p>Then the mixed set: multiple-choice questions on the whole course, the revision chapter and fuzz testing included. Every wrong option is a named slip, so a miss tells you which recipe to reread.</p>',
 b:'<table class="plain final-tab"><tr><th>Problem set</th><th>Recipe</th><th>Time</th></tr>'+
  [['A call graph','Call graph',15],['Coupling pairs','Coupling',20],['A file client','Sequencing',15],['A lamp FSM','FSM',15],['Recharging a card','Use case',20],
   ['PC, CC and CoC','Clauses and table',10],['Determination and pairs','XOR and pairs',20],['A grading method','Source code',20]].map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+' min</td></tr>'}).join('')+'</table>'+
  '<p class="final-foot"><a class="final-go" href="#practice-final">Open Practice for this chapter</a></p>',
 key:'Paper first, then the steps. A miss names its slip: reread that recipe.'},

{id:'finish',s:4,t:'Finish',finish:true}
);
