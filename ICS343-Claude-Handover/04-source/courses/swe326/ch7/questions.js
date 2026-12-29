/* SWE 326 Chapter 7: concept items (multiple choice) with a miss reason and tag per wrong option. The book's exercises
   7.4 Q1, Q3 and Q4 are problem sets in courses/swe326/booklets/ex-7-4-* (Q2, Stutter, prints its code only on the
   book's website). Keys: the slides' examples, book 7.4, and the test-graph and test-logic engines (trash twin). */
var QB_INFO={title:'Practice questions',chapter:'Chapter 7',skipped:''};


/* standalone: every item that names a graph or code shows it (figures through q.fig, code inline) */
var ch7q_CG={sys:'test-graph',G:{nodes:['f1','f2','f3','f4','f5','f6'],edges:[['f1','f2'],['f1','f3'],['f2','f3'],['f3','f4'],['f3','f5'],['f4','f6'],['f5','f6']],init:['f1'],final:['f2','f6']},
  layout:{f1:[70,0],f2:[0,70],f3:[70,140],f4:[0,210],f5:[140,210],f6:[70,280]},max:240,maxH:260};
var ch7q_AF={sys:'test-graph',G:{nodes:['A','B','C','D','E','F'],edges:[['A','B'],['A','C'],['A','D'],['C','E'],['C','F'],['D','F']],init:['A'],final:['B','E','F']},
  layout:{A:[74,0],B:[0,76],C:[74,76],D:[148,76],E:[29,159],F:[118,159]},max:260,maxH:220};
function ch7q_pre(lines,start,show){var out=[],prev=null;lines.forEach(function(l,i){var n=start+i;if(show&&show.indexOf(n)<0)return;if(show&&prev!==null&&n!==prev+1)out.push('   ⋮');prev=n;out.push((n<10?' ':'')+n+'  '+ch7_esc(l))});
  return '<pre class="code">'+out.join('\n')+'</pre>'}
var ch7q_TRASH=ch7q_pre(['public void trash (int x)','{','  int m, n;','','  m = 0;','  if (x > 0)','     m = 4;','  if (x > 5)','     n = 3*m;','  else','     n = 4*m;','  int o = takeOut (m, n);','  System.out.println ("o is: " + o);','}',
  'public int takeOut (int a, int b)','{','  int d, e;','','  d = 42*a;','  if (a > 0)','     e = 2*b+d;','  else','     e = b+d;','  return (e);','}'],1);

QB.push(
/* ---------- 1 Call graphs ---------- */
{id:'D7-N1',from:'new',sec:1,kind:'mcq',form:'Generated: definitions',src:'deck 7 s03; book 7.4.1',ansFrom:'ours',
 prompt:'<p>In the call graph below, what does the edge from unit P to unit Q mean?</p>',fig:{sys:'test-graph',G:{nodes:['P','Q'],edges:[['P','Q']],init:['P'],final:['Q']},layout:{P:[0,0],Q:[120,0]},max:220,maxH:80},
 o:['Q always runs right after P has returned','P contains a call to Q somewhere in its body','P and Q read and write the same global variable','P defines a value that Q uses before redefining it'],a:1,
 miss:{0:{why:'That reads the edge as control flow inside a CFG. A call graph edge is a call: P invokes Q, and Q returns to P.',tag:'cfg-vs-callgraph'},2:{why:'That is shared data coupling, a data connection. A call graph only records calls.',tag:'call-vs-data-coupling'},3:{why:'That describes a coupling du-pair, which follows data. A call graph edge says nothing about values.',tag:'call-vs-data-coupling'}},
 why:'Nodes are units, edges are calls: an edge from P to Q means P calls Q.'},

{id:'D7-N2',from:'new',sec:1,kind:'mcq',form:'Generated: names of criteria',src:'deck 7 s03; book 7.4.1',ansFrom:'ours',
 prompt:'<p>On a call graph such as the one below, Edge Coverage has a second name. Which one, and why?</p>',fig:ch7q_AF,
 o:['Method coverage, because every method on an edge gets called','Statement coverage, because every call is a statement','Call coverage, since every call must run at least once','Path coverage, because every chain of calls must be run'],a:2,
 miss:{0:{why:'That is the other name of Node Coverage: each method called at least once.',tag:'nc-vs-ec'},1:{why:'That borrows a CFG term. On a call graph the edges are calls, and Edge Coverage is call coverage.',tag:'cfg-vs-callgraph'},3:{why:'That asks for every chain of calls, much more than every single call (edge).',tag:'ec-vs-paths'}},
 why:'Edge Coverage on a call graph requires each call to be executed at least once: call coverage. Node Coverage is method (function) coverage.'},

{id:'D7-N3',from:'new',sec:1,kind:'mcq',form:'Generated: reading a call graph',src:'7.4 Q3 (a); sol-7_4',ansFrom:'sol',
 prompt:'<p>Below are the code fragment f1 to f6 and its call graph. Why is f2 a final node?</p>'+'<pre class="code">'+ch7_esc(ch7_FRAG.join('\n'))+'</pre>',fig:ch7q_CG,
 o:['Because f2 is the first method that f1 is able to call','Because f2 calls f3, and f3 leads on through to f6','Because f2 has the fewest lines of code in the whole fragment','When a is odd, f2 calls nothing, so a chain can end there'],a:3,
 miss:{0:{why:'That confuses order with ending. Final nodes are where a chain of calls can stop.',tag:'final-node-meaning'},1:{why:'That is why f2 is not only final: a chain can also go on. Final means it can stop there.',tag:'final-node-meaning'},2:{why:'Size has nothing to do with it. A node is final when a call chain can end at it.',tag:'final-node-meaning'}},
 why:'A final node is where a call chain can stop. f2 calls f3 only when a is even, so for an odd a the chain ends at f2. f6 calls nothing, so it is final too.'},

{id:'D7-N4',from:'new',sec:1,kind:'mcq',form:'Generated: minimal and minimum',src:'7.4 Q3 (c); sol-7_4',ansFrom:'sol',
 prompt:'<p>Five tests take these paths through the call graph:</p><table class="plain"><tr><td>t1</td><td>[f1, f3, f5, f6]</td><td>t2, t4</td><td>[f1, f3, f4, f6]</td></tr><tr><td>t3</td><td>[f1, f2]</td><td>t5</td><td>[f1, f2, f3, f4, f6]</td></tr></table><p>For Node Coverage they give three minimal sets: {t1, t5}, {t1, t2, t3} and {t1, t3, t4}. What is {t1, t2, t3}?</p>',fig:ch7q_CG,
 o:['Minimal, not minimum: none can go, yet {t1, t5} is smaller','Minimum, because no single test can be removed from it','Neither, because t2 and t4 follow exactly the same path','Not a Node Coverage set, because it misses the call f2 → f3'],a:0,
 miss:{1:{why:'That is the definition of minimal. Minimum means no smaller set exists, and {t1, t5} has two tests.',tag:'minimal-vs-minimum'},2:{why:'t4 is not in this set, so the repeat does not matter. Dropping any of t1, t2, t3 loses a node.',tag:'minimal-vs-minimum'},3:{why:'That checks Edge Coverage. Node Coverage needs each method, and t1, t2, t3 reach all six.',tag:'nc-vs-ec'}},
 why:'Minimal: dropping any test loses a node (t1 has f5, t2 has f4, t3 has f2). Minimum: smallest possible size, which is 2 here.'},

{id:'D7-N5',from:'new',sec:1,kind:'mcq',form:'Generated: shortcomings',src:'deck 7 s04; book 7.4.1 (modules)',ansFrom:'ours',
 prompt:'<p>A Stack class has push, pop and isEmpty, and none of them calls another. Its call graph is drawn below. What does it offer for testing?</p>',fig:{sys:'test-graph',G:{nodes:['push','pop','isEmpty'],edges:[],init:[],final:[]},layout:{push:[0,0],pop:[110,0],isEmpty:[220,0]},max:320,maxH:90},
 o:['Edge Coverage needs one test per method, so three tests cover the class','Very little: there are no edges, and the faults live in call sequences and state','A cycle through all three methods, so Prime Path Coverage is the right criterion','A complete model, since a class this small has no interactions to test'],a:1,
 miss:{0:{why:'With no calls there are no edges, so Edge Coverage has no requirements at all.',tag:'no-edges-module'},2:{why:'Nothing calls anything, so there is no edge and no cycle.',tag:'no-edges-module'},3:{why:'The interactions are there, through the shared state: push, push, pop, pop, underflow and overflow.',tag:'state-between-calls'}},
 why:'A module\'s units may not call each other. The Stack\'s call graph has three nodes and no edges, so techniques based on sequences of calls are needed.'},

{id:'D7-N6',from:'new',sec:1,kind:'mcq',form:'Generated: shortcomings',src:'deck 7 s04',ansFrom:'ours',
 prompt:'<p>Why can a call such as <code>shape.draw()</code> not be given one fixed target when the calls of a program are mapped out from its code?</p>',
 o:['Calls on objects are not counted as calls in a call graph','draw has no body until some test actually calls it','The method run depends on the object\'s actual type','Every object method calls every other method of its class'],a:2,
 miss:{0:{why:'They are calls; the trouble is that the target is not fixed by the code.',tag:'dynamic-target'},1:{why:'Every version of draw has a body. Which one runs is decided by the object that arrives.',tag:'dynamic-target'},3:{why:'Nothing makes methods call each other. The issue is one call with several possible targets.',tag:'dynamic-target'}},
 why:'For object methods, the object type decides the target, so the call has several possible edges (indirect calls through pointers have the same problem).'},

/* ---------- 2 Data between units ---------- */
{id:'D7-N7',imp:1,keyWhy:'Shared data versus external (file) coupling is a classic mix-up.',from:'new',sec:2,kind:'mcq',form:'Generated: kinds of coupling',src:'deck 7 s05; book 7.4.2',ansFrom:'ours',
 prompt:'<p>One method appends lines to a log file and another method later reads that file. Which kind of coupling is this?</p>',
 o:['Shared data coupling, since both use the same data','Parameter coupling, since the lines are passed on','External device coupling, through the same file','Control coupling, since one runs before the other'],a:2,
 miss:{0:{why:'Shared data coupling is through the same object or global variable in the program. A file is an external medium.',tag:'shared-vs-external'},1:{why:'No call passes the lines; the methods meet in the file.',tag:'shared-vs-external'},3:{why:'Order of calls is not one of the three data flow couplings.',tag:'coupling-kinds'}},
 why:'External device coupling: two units access the same external medium, such as a file.'},

{id:'D7-N8',from:'new',sec:2,kind:'mcq',form:'Generated: kinds of coupling',src:'book 7.4.2, Quadratic',ansFrom:'ours',
 prompt:'<p>In Quadratic, Root sets the class variables Root1 and Root2, and main prints them. Which kind of coupling links the two methods through these variables?</p>',
 o:['Parameter coupling, as Root passes them out','Shared data coupling, through class variables','External device coupling, as they are printed','No coupling, as they are never returned'],a:1,
 miss:{0:{why:'Root1 and Root2 are not parameters; both methods reach them directly as class variables.',tag:'coupling-kinds'},2:{why:'Printing is a use in main. The connection between the methods is the shared variable.',tag:'shared-vs-external'},3:{why:'Values can cross without a return: a shared variable is one of the three ways.',tag:'coupling-kinds'}},
 why:'Two units accessing the same non-local variable is shared data coupling: (Root(), Root1, 53) → (main(), Root1, 37).'},

{id:'D7-N9',from:'new',sec:2,kind:'mcq',form:'Generated: why the interface',src:'deck 7 s06, s07; book 7.4.2',ansFrom:'ours',
 prompt:'<p>Why do the coupling criteria look only at last-defs before calls and returns and first-uses after them?</p>',
 o:['Defs further back can never reach the other unit at all','Pairs across units are too many; the interface is what matters','Only those pairs can be infeasible, so only they need tests','Uses after the first-use are always def-clear, so they add nothing'],a:1,
 miss:{0:{why:'They can reach it; the point is cost. Every pair across units would be too expensive to test.',tag:'interface-why'},2:{why:'Any pair can be infeasible. The restriction is about cost, not feasibility.',tag:'interface-why'},3:{why:'Later uses are left out to keep the analysis at the interface, not because they are always def-clear.',tag:'interface-why'}},
 why:'Applying data flow criteria to every def-use pair between units is too expensive. Integration testing cares about the interface, so only defs and uses next to calls and returns count.'},

/* ---------- 3 Last-defs and first-uses ---------- */
{id:'D7-N10',imp:1,keyWhy:'Last-defs before a call, including a skipped branch, are the heart of coupling du-pairs.',from:'new',sec:3,kind:'mcq',form:'Generated: finding last-defs',src:'deck 7 s07, s08 (Example 2 pattern)',ansFrom:'ours',
 prompt:'<p>The caller\'s CFG below sets x at node 1, tests c at node 2, may set x again at node 3, and calls <code>P (x)</code> at node 4. What are the last-defs of x for the call at node 4?</p>',fig:{sys:'test-graph',G:{nodes:[1,2,3,4],edges:[[1,2],[2,3],[2,4],[3,4]],init:[1],final:[4]},layout:{1:[60,0],2:[60,70],3:[130,140],4:[60,210]},notes:{1:'x = a',2:'if (c)',3:'x = b',4:'P (x)'},noteSide:{1:'left',2:'left',4:'left'},max:260,maxH:250},
 o:['{3} only, since 3 is the def closest to the call','{1} only, since 1 is the first def of x','{1, 3}: both have a def-clear path to node 4','{1, 3, 4}, since node 4 passes x on'],a:2,
 miss:{0:{why:'That forgets the branch. When c is false, [1, 2, 4] carries the value from node 1 to the call untouched.',tag:'lastdef-branch-skip'},1:{why:'When c is true, node 3 redefines x, and its value reaches the call too.',tag:'lastdef-branch-skip'},3:{why:'Node 4 uses x (it passes it); it does not define it.',tag:'call-site-as-def'}},
 why:'A last-def needs a def-clear path through the call site. [1, 2, 4] works for node 1 and [3, 4] for node 3.'},

{id:'D7-N11',from:'new',sec:3,kind:'mcq',form:'Generated: finding first-uses',src:'deck 7 s07; book Definition 7.40',ansFrom:'ours',
 prompt:'<p>The callee <code>Q (int y)</code> has the CFG below: entry node 10, then <code>z = y + 1;</code> at 11, <code>if (y &gt; 0)</code> at 12 and <code>w = y;</code> at 13. Which nodes are first-uses of y?</p>',fig:{sys:'test-graph',G:{nodes:[10,11,12,13,14],edges:[[10,11],[11,12],[12,13],[12,14],[13,14]],init:[10],final:[14]},layout:{10:[60,0],11:[60,60],12:[60,120],13:[130,180],14:[60,240]},notes:{10:'Q (int y)',11:'z = y + 1',12:'if (y > 0)',13:'w = y',14:'end'},noteSide:{10:'left',11:'left',12:'left',14:'left'},max:280,maxH:270},
 o:['{11}: only it has a use-clear path from 10','{11, 12}, since 12 is a decision and not a statement','{11, 12, 13}, which are every node that uses y','{12}, since it is the first decision on y'],a:0,
 miss:{1:{why:'A decision that reads y is a use. Every path to 12 passes 11, which uses y first.',tag:'use-clear-ignored'},2:{why:'That lists every use. A first-use needs a use-clear path from the entry, and 11 blocks the rest.',tag:'use-clear-ignored'},3:{why:'11 uses y before 12, so the path [10, 11, 12] is not use-clear.',tag:'use-clear-ignored'}},
 why:'From entry 10, [10, 11] is def-clear and use-clear. Every later use comes after 11, so only 11 is a first-use.'},

{id:'D7-N12',from:'new',sec:3,kind:'mcq',form:'Generated: definitions',src:'book 7.4.2',ansFrom:'ours',
 prompt:'<p>A path from n<sub>i</sub> to n<sub>j</sub> is <b>use-clear</b> with respect to v when ...</p>',
 o:['no node strictly between n<sub>i</sub> and n<sub>j</sub> uses v','no node strictly between n<sub>i</sub> and n<sub>j</sub> defines v','neither n<sub>i</sub> nor n<sub>j</sub> uses v','every node strictly between them uses v'],a:0,
 miss:{1:{why:'That is def-clear. First-uses need both: def-clear and use-clear.',tag:'def-clear-vs-use-clear'},2:{why:'The ends are excluded on purpose: n<sub>j</sub> is the use we are looking for.',tag:'def-clear-vs-use-clear'},3:{why:'That reverses the condition: use-clear means no use in between.',tag:'def-clear-vs-use-clear'}},
 why:'Use-clear: for every node n<sub>k</sub> on the path with k ≠ i and k ≠ j, v is not in use(n<sub>k</sub>).'},

{id:'D7-N13',imp:1,keyWhy:'All-coupling-defs versus all-coupling-uses decides how many pairs you need.',from:'new',sec:3,kind:'mcq',form:'Generated: coupling criteria',src:'book 7.4.2',ansFrom:'ours',
 prompt:'<p>A variable crosses one call with 2 last-defs in the caller and 3 first-uses in the callee, and every combination is reachable. How many coupling du-pairs does All-Coupling-Use require to be toured?</p>',
 o:['2, one pair from each of the last-defs','3, one pair into each of the first-uses','5, the last-defs and first-uses added','6, each last-def with each first-use'],a:3,
 miss:{0:{why:'That is All-Coupling-Def: every last-def to at least one first-use.',tag:'adc-vs-auc'},1:{why:'That counts the first-uses only. The criterion starts from every last-def.',tag:'adc-vs-auc'},2:{why:'Pairs multiply: each of the 2 last-defs pairs with each of the 3 first-uses.',tag:'pairs-added'}},
 why:'All-Coupling-Use: a path from every last-def to every first-use, 2 × 3 = 6 pairs.'},

/* ---------- 4 Quadratic ---------- */
{id:'D7-N14',from:'new',sec:4,kind:'mcq',form:'Generated: counting pairs',src:'book 7.4.2, Figure 7.32',ansFrom:'ours',
 prompt:'<p>Below are the lines of Quadratic that matter (⋮ marks lines left out). How many coupling du-pairs involve the variable X?</p>'+ch7q_pre(ch7_QUAD,1,[12,16,17,18,20,23,24,25,28,30,31,32,34,35,37,43,47,50,51,53,54,55,56]),
 o:['1: X is passed only once, at line 34','3: last-defs 16, 23 and 30, each to A at 47','9: X, Y and Z each have three last-defs','4: the three last-defs plus the call site'],a:1,
 miss:{0:{why:'That counts calls, not defs. Each def of X that reaches line 34 is its own last-def.',tag:'lastdef-one-per-var'},2:{why:'Nine is the total for all three parameters. X alone has three.',tag:'pairs-count-scope'},3:{why:'The call site is not a def; the pairs run from each last-def to the first-use at 47.',tag:'call-site-as-def'}},
 why:'(main(), X, 16), (main(), X, 23) and (main(), X, 30), each → (Root(), A, 47).'},

{id:'D7-N15',from:'new',sec:4,kind:'mcq',form:'Generated: the transfer',src:'book 7.4.2, Quadratic',ansFrom:'ours',
 prompt:'<p>Line 34 of Quadratic is <code>ok = Root (X, Y, Z);</code> and line 35 is <code>if (ok)</code>. Why is the first-use of Root\'s return value line 35 and not line 34?</p>',
 o:['Line 34 runs before Root does, so it cannot see the value','Line 35 is always the first-use, as the next line after a call','The assignment to ok at line 34 is the transfer, not a use','ok is a class variable, and class variables are used only in tests'],a:2,
 miss:{0:{why:'Line 34 does receive the value, after Root returns. It just does not count as a use.',tag:'transfer-as-use'},1:{why:'Position does not decide it. The first-use is the first node that reads the received value.',tag:'transfer-as-use'},3:{why:'ok is a local variable of main. The rule is that the receiving assignment is part of the transfer.',tag:'transfer-as-use'}},
 why:'The assignment of a returned value is part of the transfer; its first-use is where ok is read, the test at line 35.'},

{id:'D7-N16',from:'new',sec:4,kind:'mcq',form:'Generated: coupling variables',src:'book 7.4.2, Quadratic',ansFrom:'ours',
 prompt:'<p>Below are the lines of Quadratic that matter (⋮ marks lines left out); Root also declares a local <code>double D</code>. Which of these variables is <b>not</b> a coupling variable?</p>'+ch7q_pre(ch7_QUAD,1,[12,16,17,18,20,23,24,25,28,30,31,32,34,35,37,43,47,50,51,53,54,55,56]),
 o:['X, passed from main to Root','Result, returned by Root','Root1, set in Root and read in main','D, set and used only inside Root'],a:3,
 miss:{0:{why:'X is defined in main and used in Root as A: parameter coupling.',tag:'coupling-variable'},1:{why:'Result is defined in Root and used in main as ok: a return value.',tag:'coupling-variable'},2:{why:'Root1 is defined in one unit and used in the other: shared data coupling.',tag:'coupling-variable'}},
 why:'A coupling variable is defined in one unit and used in another. D never leaves Root.'},

/* ---------- 5 trash and takeOut ---------- */
{id:'D7-N17',from:'new',sec:5,kind:'mcq',form:'Generated: call sites',src:'7.4 Q4 (a)',ansFrom:'ours',
 prompt:'<p>In trash (lines 1 to 14) and takeOut (lines 15 to 25) below, which line numbers are call sites between the two units?</p>'+ch7q_TRASH,
 o:['Line 12 only, where trash calls takeOut','Lines 12 and 24, the call and the return','Lines 1 and 15, the two method headers','Lines 12 and 15, the call and the entry'],a:0,
 miss:{1:{why:'return (e) sends the value back, but it is not a call. The call site is the statement that makes the call.',tag:'return-as-call-site'},2:{why:'A header is the callee\'s entry, not a call site. Only a statement that makes a call is one.',tag:'call-site-place'},3:{why:'Line 15 is where takeOut is entered. The call site is in the caller only.',tag:'call-site-place'}},
 why:'One call site: line 12, int o = takeOut (m, n).'},

{id:'D7-N18',from:'new',sec:5,kind:'mcq',form:'Generated: first-uses',src:'7.4 Q4 (b)',ansFrom:'ours',
 prompt:'<p>In takeOut, line 19 is <code>d = 42*a;</code>, line 20 <code>if (a &gt; 0)</code>, line 21 <code>e = 2*b+d;</code> and line 23 <code>e = b+d;</code>. What are the first-uses of b?</p>',
 o:['{19}, the first line of the body','{20}, the first decision','{21}, the line the tests usually reach','{21, 23}, one on each branch'],a:3,
 miss:{0:{why:'Line 19 uses a, not b.',tag:'first-use-wrong-var'},1:{why:'Line 20 tests a. b is not read there.',tag:'first-use-wrong-var'},2:{why:'Both branches read b first, and each is reached use-clear from the entry.',tag:'branch-first-use-one'}},
 why:'b is first read at 21 on one branch and at 23 on the other; nothing before them uses b.'},

{id:'D7-N19',from:'new',sec:5,kind:'mcq',form:'Generated: test inputs',src:'7.4 Q4 (c); trash twin',ansFrom:'ours',
 prompt:'<p>For the methods below, which input x tours the pair (trash(), m, 5) → (takeOut(), a, 19)?</p>'+ch7q_TRASH,
 o:['x = 5, the largest value that skips line 9','x = -3, since x &le; 0 keeps the 0 from line 5','x = 6, since line 5 always runs first anyway','x = 1, the smallest positive input there is'],a:1,
 miss:{0:{why:'x = 5 is greater than 0, so line 7 redefines m = 4 before the call.',tag:'lastdef-branch-skip'},2:{why:'Line 5 runs, but line 7 overwrites m for any x > 0, so 5 is not the last-def.',tag:'lastdef-branch-skip'},3:{why:'1 > 0, so line 7 sets m = 4 and the def at 5 never reaches the call.',tag:'lastdef-branch-skip'}},
 why:'Only x ≤ 0 skips line 7, so m keeps the value from line 5 when takeOut is called.'},

/* ---------- 6 Objects ---------- */
{id:'D7-N20',from:'new',sec:6,kind:'mcq',form:'Generated: inheritance',src:'deck 7 s09; book 7.4.1',ansFrom:'ours',
 prompt:'<p>Why can coverage not be applied directly to the edges of an inheritance hierarchy?</p>',
 o:['Its edges are calls between classes, far too many to cover','Its edges are inheritance, not execution; classes do not run alone','It has no edges at all, since each class is separate','Each edge must be covered by every object of every class'],a:1,
 miss:{0:{why:'Inheritance edges are not calls at all. They say which class extends which.',tag:'hierarchy-edges-calls'},2:{why:'It does have edges, from each subclass to its parent; they just do not describe execution.',tag:'hierarchy-edges-calls'},3:{why:'That jumps to a strong requirement. The first problem is that the edges are not executed.',tag:'hierarchy-edges-calls'}},
 why:'Coverage needs execution, so objects must be created first; the hierarchy\'s edges show inheritance, not execution flow.'},

{id:'D7-N21',from:'new',sec:6,kind:'mcq',form:'Generated: polymorphism',src:'deck 7 s09',ansFrom:'ours',
 prompt:'<p>With dynamic binding, what can happen to a def-use pair across units?</p>',
 o:['One location can reach different uses, by the object\'s current type','Every def reaches every use in the whole hierarchy at once','Defs inside subclasses are ignored by data flow testing','Uses turn into defs once they are inherited by a subclass'],a:0,
 miss:{1:{why:'A def can reach uses in any class of the hierarchy, but which one depends on the run, not all at once.',tag:'dynamic-target'},2:{why:'Subclass defs count; they are part of why the analysis is harder.',tag:'dynamic-target'},3:{why:'Inheritance does not turn uses into defs.',tag:'dynamic-target'}},
 why:'With dynamic binding the same location can reach different uses depending on the current type of the using object.'}
);
