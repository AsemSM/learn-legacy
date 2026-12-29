/* SWE 326 Chapter 7: Graph coverage for design elements (deck 7, book 7.4). Plan: STORY.md.
   The story: per-unit CFGs miss the connections; the call graph shows calls (NC, EC, prime paths on f1 to f6); it cannot
   see values, so data flow between units follows last-defs and first-uses (deck 7 s08 examples, Quadratic), worked in
   full on trash and takeOut with the trace kit. Slide ids are stable; never rename them. Code arrays live here because
   content.js runs before widgets.js. */
var LESSON={name:'Graph coverage for design elements: call graphs and the data that crosses between units',
  sections:['Start','Call graphs','Data between units','Last-defs and first-uses','Quadratic','trash and takeOut','Objects'],
  keyPoints:[
   'A CFG covers one unit. Calls between units and data shared through globals, object state and files sit outside every CFG, so they need graphs of their own.',
   'Call graph: nodes are units, edges are calls. Node Coverage calls every unit once (method coverage); Edge Coverage executes every call once (call coverage).',
   'Draw a call graph with one node per method, one edge per call written in a body, the initial node where tests enter and final nodes where a chain of calls can stop.',
   'A call graph shows who calls whom, never what was passed. A class whose methods never call each other has no edges at all: its faults sit in call sequences and state.',
   'Three couplings: parameter, shared data, external device. Caller, callee, call site; the actual parameter is in the caller, the formal parameter in the callee.',
   'Last-def: a def with a def-clear path through the call site to a use in the other unit. First-use: a use reached def-clear and use-clear from the entry (callee) or the call site (caller).',
   'The variable that receives a return value is part of the transfer, not a use. A coupling du-pair is written (unit, variable, line) → (unit, variable, line).',
   'All-Coupling-Def: every last-def to at least one first-use. All-Coupling-Use: every last-def to every first-use. All-Coupling-du-Paths: every simple path between them.',
   'trash and takeOut: 8 coupling du-pairs; x = 0, 4, 6 tour 7; (trash(), n, 9) → (takeOut(), b, 23) is infeasible because x > 5 forces a > 0.'],
  reading:'Introduction to Software Testing, 2nd edition: section 7.4'};

function ch7_esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function ch7_tab(head,rows,cls){return '<table class="plain ch7-tab'+(cls?' '+cls:'')+'">'+(head?'<tr>'+head.map(function(h){return '<th>'+h+'</th>'}).join('')+'</tr>':'')+
  rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</table>'}

/* the f1 to f6 fragment, as printed (no line numbers) */
var ch7_FRAG=['public static void f1 (int x, int y)','{','  if (x < y) { f2 (y); } else { f3 (y); };','}','public static void f2 (int a)','{',
  '  if (a % 2 == 0) { f3 (2*a); };','}','public static void f3 (int b)','{','  if (b > 0) { f4(); } else { f5(); };','}',
  'public static void f4() {... f6()....}','public static void f5() {... f6()....}','public static void f6() {...}'];
/* Quadratic, lines 1 to 59 as printed */
var ch7_QUAD=['// Program to compute the quadratic root for two numbers','import java.lang.Math;','','class Quadratic','{','private static double Root1, Root2;','',
  'public static void main (String[] argv)','{','   int X, Y, Z;','   boolean ok;','   if (argv.length == 3)','   {','      try','      {',
  '         X = Integer.parseInt (argv[0]);','         Y = Integer.parseInt (argv[1]);','         Z = Integer.parseInt (argv[2]);','      }',
  '      catch (NumberFormatException e)','      {','         System.out.println ("Inputs not integers, using 8, 10, -33.");','         X = 8;','         Y = 10;','         Z = -33;','      }',
  '   }','   else','   {','      X = 8;','      Y = 10;','      Z = -33;','   }','   ok = Root (X, Y, Z);','   if (ok)','      System.out.println',
  '         ("Quadratic: Root 1 = " + Root1 + ", Root 2 = " + Root2);','   else','      System.out.println ("No solution.");','}','',
  '// Finds the quadratic root, A must be non-zero','private static boolean Root (int A, int B, int C)','{','   double D;','   boolean Result;',
  '   D = (double)(B*B) - (double)(4.0*A*C);','   if (D < 0.0)','   {','      Result = false;','      return (Result);','   }',
  '   Root1 = (double) ((-B + Math.sqrt(D)) / (2.0*A));','   Root2 = (double) ((-B - Math.sqrt(D)) / (2.0*A));','   Result = true;','   return (Result);',
  '} // End method Root','','} // End class Quadratic'];

/* a small listing for a quick check (content.js runs before widgets.js, so it cannot use ch7_list) */
function ch7_pre(rows){return '<pre class="code ch7-qpre">'+rows.map(function(r){return (r[0]===''?'   ':(r[0]<10?' ':'')+r[0]+' ')+' '+ch7_esc(r[1])}).join('\n')+'</pre>'}
/* the deck 7 s03 call graph A to F as a static picture for the quick check (standalone: the check shows the graph) */
function ch7_afSvg(){var P={A:[110,26],B:[40,100],C:[110,100],D:[180,100],E:[72,176],F:[150,176]},E=[['A','B'],['A','C'],['A','D'],['C','E'],['C','F'],['D','F']],fin={B:1,E:1,F:1},s='';
  E.forEach(function(e){var a=P[e[0]],b=P[e[1]],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy),x1=a[0]+dx/d*16,y1=a[1]+dy/d*16,x2=b[0]-dx/d*18,y2=b[1]-dy/d*18,an=Math.atan2(dy,dx);
    s+='<path d="M'+x1.toFixed(1)+' '+y1.toFixed(1)+'L'+x2.toFixed(1)+' '+y2.toFixed(1)+'" stroke="currentColor" stroke-width="1.4" fill="none"/>'+
     '<path d="M'+(x2-8*Math.cos(an-.42)).toFixed(1)+' '+(y2-8*Math.sin(an-.42)).toFixed(1)+'L'+x2.toFixed(1)+' '+y2.toFixed(1)+'L'+(x2-8*Math.cos(an+.42)).toFixed(1)+' '+(y2-8*Math.sin(an+.42)).toFixed(1)+'" stroke="currentColor" stroke-width="1.4" fill="none"/>'});
  s+='<path d="M110 0L110 8" stroke="currentColor" stroke-width="1.4"/><path d="M106 4L110 9L114 4" stroke="currentColor" stroke-width="1.4" fill="none"/>';
  Object.keys(P).forEach(function(n){var p=P[n];s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="15" fill="none" stroke="currentColor" stroke-width="'+(fin[n]?3.2:1.4)+'"/><text x="'+p[0]+'" y="'+(p[1]+5)+'" text-anchor="middle" font-size="14" fill="currentColor" font-family="system-ui,sans-serif">'+n+'</text>'});
  return '<span class="ch7-qfig"><svg viewBox="0 0 220 200" width="200" height="182" role="img" aria-label="Call graph: A calls B, C and D; C calls E and F; D calls F.">'+s+'</svg></span>'}

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 326 · Chapter 7',h:'Graph coverage for design elements: testing the connections between units',hero:true,
 idea:'<p>Picture every method of a program tested on its own, until each control flow graph is fully covered. The program can still fail.</p>'+
  '<p><b>Some faults live in the connections between units: which unit calls which, and what values travel along each call.</b></p>'+
  '<p>This chapter draws graphs for those connections. First the call graph, which records who calls whom. Then the data that crosses a call, followed from the last definition before it to the first use after it.</p>'+
  '<p>Every idea ends in a worked example, done the way a written exam asks for it.</p>',
 b:ch7_tab(['Section','What you will be able to do'],[
   ['Call graphs','Draw a call graph from code, trace tests, find minimal NC and EC sets and prime paths'],
   ['Data between units','Name the three couplings and the parts of a call'],
   ['Last-defs and first-uses','Find them on two graphs and pair them up'],
   ['Quadratic','List every coupling du-pair of a whole program'],
   ['trash and takeOut','Draw the CFGs, give call sites, pairs and test inputs, and spot the infeasible pair'],
   ['Objects','Say why inheritance and dynamic binding complicate the picture']]),
 key:'Two graphs for the connections: who calls whom, and which values cross.'},

/* ===================== 1 Call graphs ===================== */
{id:'cfg-not-enough',s:1,t:'Call graphs',h:'Why one control flow graph per unit is not enough',
 idea:'<p>A <i>unit</i> is a piece of code that can be called by name: a method in Java, a function in C. Each unit has its own control flow graph (CFG). One CFG for a whole program, with every called unit pasted in, would be infeasible to draw.</p>'+
  '<p>The figure shows two units, A and B, with every edge of both CFGs covered. Is the program fully tested?</p>'+
  '<p><b>No. The call from A to B and the state they share belong to neither graph.</b> Another unit can change a global variable, an object\'s state or a file that a function relies on.</p>'+
  '<p>The dependency between two units is their <i>coupling</i>. Testing it is integration testing, and it needs graphs of its own.</p>',
 b:'<div id="ch7-gap"></div>',after:'ch7_gap',
 key:'A CFG covers one unit; the calls and shared data between units fall outside it.'},

{id:'call-graph',s:1,t:'Call graphs',h:'The call graph: units as nodes, calls as edges',
 idea:'<p>The most common graph for testing a design\'s structure is the <i>call graph</i>. Its nodes are units. An edge from A to B means that A contains a call to B.</p>'+
  '<p>The graph on the right is a small example: A calls B, C and D; C calls E and F; D also calls F.</p>'+
  '<p>Two familiar criteria carry over, with new names:</p>'+
  '<p class="ch7-eq">Node Coverage (method coverage): call every unit at least once.<br>Edge Coverage (call coverage): execute every call at least once.</p>'+
  '<p>Here TR, the list of things the tests must do, holds six units for Node Coverage and six calls for Edge Coverage. <b>F is one node but two edges, so Edge Coverage needs F called twice: once from C, once from D.</b></p>',
 b:'<div id="ch7-cg"></div>',after:'ch7_cg',
 key:'Node Coverage: call every unit once. Edge Coverage: execute every call once, so F runs from C and from D.'},

{id:'draw-call-graph',s:1,t:'Call graphs',h:'Drawing a call graph from code',
 idea:'<p>The code on the right is a program fragment of six methods, f1 to f6. Each tests a value it was given and calls the next method. Its call graph takes four moves:</p>'+
  '<ol class="ch7-ol"><li>One node per method: f1 to f6.</li><li>One edge for every call written in a body, on whichever branch it sits.</li><li>The <i>initial node</i>, where tests enter: f1.</li><li>The <i>final nodes</i>, where a chain of calls can stop.</li></ol>'+
  '<p>Step through the figure with Back and Next. f2 is final because it calls f3 only when a is even; for an odd a the chain stops there. f6 calls nothing.</p>'+
  '<p><b>Seven edges, initial node f1, final nodes f2 and f6.</b></p>',
 b:'<div id="ch7-draw"></div>',after:'ch7_draw',
 key:'One node per method, one edge per call in a body, the initial node where tests enter, final nodes where a chain can stop.'},

{id:'trace-tests',s:1,t:'Call graphs',h:'Following a test through the call graph',
 idea:'<p>A test of this fragment is one call of f1 with two numbers. Its <i>test path</i> is the list of methods it calls, in order, and the values passed down decide every branch. Take t5, drawn on the right:</p>'+
  '<p class="ch7-eq">t5 = f1 (3, 4)</p>'+
  '<ol class="ch7-ol"><li>3 &lt; 4, so f1 calls f2 (4): y arrives as a = 4.</li><li>4 is even, so f2 calls f3 (8): b = 2*a = 8.</li><li>8 &gt; 0, so f3 calls f4, and f4 calls f6.</li></ol>'+
  '<p class="ch7-eq">path [f1, f2, f3, f4, f6]</p>'+
  '<p>Pick the other tests in the select. <b>t2 = f1 (1, 1) and t4 = f1 (3, 2) take the same path, though f3 receives 1 from one and 2 from the other.</b></p>',
 b:'<div id="ch7-trace"></div>',after:'ch7_trace',
 key:'Evaluate each decision with the values passed down; the test path is the list of methods called.'},

{id:'cg-minimal',s:1,t:'Call graphs',h:'Minimal test sets for Node and Edge Coverage',
 idea:'<p>With every path known, coverage becomes the table on the right: requirements down the side, tests across, a dot where a test tours a requirement.</p>'+
  '<p>A test set is <i>minimal</i> if no test can be removed without losing coverage. It is <i>minimum</i> if no smaller set covers everything.</p>'+
  '<p>Node Coverage: only t1 reaches f5, so t1 is in every answer, and f2 and f4 remain. Three minimal sets follow:</p>'+
  '<p class="ch7-eq">{t1, t5}   {t1, t2, t3}   {t1, t3, t4}</p>'+
  '<p>Only {t1, t5} is also minimum. For Edge Coverage, only t5 calls f2 → f3 and only t1 calls f5, so <b>{t1, t5} is the only minimal Edge Coverage set.</b> Switch the criterion, or click a test to leave it out.</p>',
 b:'<div id="ch7-mx"></div>',after:'ch7_mx',
 key:'Minimal: no test can be removed. Minimum: no smaller set exists. Edge Coverage here needs {t1, t5}.'},

{id:'cg-prime',s:1,t:'Call graphs',h:'Prime paths of a call graph, and the one no test takes',
 idea:'<p>A <i>simple path</i> repeats no node, except that its first and last may be the same. A <i>prime path</i> is a simple path that is not part of any longer simple path. The stepper on the right lists them by length, as on any graph.</p>'+
  '<p>This graph has no cycle, which gives a shortcut. A path grows at its start while its first node has an edge in, and at its end while its last node has an edge out. Only f1 has no edge in, and only f6 has no edge out.</p>'+
  '<p><b>So every prime path runs from f1 to f6</b>: through f2 or not, then through f4 or f5.</p>'+
  '<p class="ch7-eq">[f1, f2, f3, f4, f6]   [f1, f2, f3, f5, f6]<br>[f1, f3, f4, f6]   [f1, f3, f5, f6]</p>'+
  '<p>No test takes [f1, f2, f3, f5, f6].</p>',
 b:'<div id="ch7-prime"></div>',after:'ch7_prime',
 key:'On an acyclic call graph, every prime path runs from a node with no edge in to a node with no edge out.'},

{id:'cg-loses',s:1,t:'Call graphs',h:'What the call graph cannot see',
 idea:'<p>Can any test take [f1, f2, f3, f5, f6]? Follow the values the path needs:</p>'+
  '<ol class="ch7-ol"><li>f1 calls f2: x &lt; y, and a = y.</li><li>f2 calls f3: y is even, and b = 2*y.</li><li>f3 calls f5: 2*y &le; 0, so y &le; 0.</li></ol>'+
  '<p class="ch7-eq">f1 (-1, 0) → [f1, f2, f3, f5, f6]</p>'+
  '<p>The path is feasible; the five tests simply never chose such values.</p>'+
  '<p>That answer came from the values passed between units, not from the graph. <b>A call graph records which unit calls which, never what was passed.</b> So t2 and t4 look the same on it, and {t1, t5} runs every call without ever running this path.</p>',
 b:'<div id="ch7-lost"></div>',after:'ch7_lost',
 key:'A call graph shows who calls whom, not what is passed; covering every call does not cover every combination.'},

{id:'check-call-coverage',s:1,t:'Check · Call coverage',h:'Is Edge Coverage met?',
 q:'<p>In the call graph below, a test set runs every unit, but F is only ever called from C. Which statement is right?</p>'+ch7_afSvg(),
 o:['Edge Coverage is met as well, since F was called at least once in the tests','Node Coverage holds; Edge Coverage fails, as the call D → F never runs','Neither is met, since every caller of F must run before F counts as covered','Edge Coverage is met, since D ran during the tests and D is a caller of F'],a:1,
 why:'Node Coverage asks for every unit, and every unit ran. Edge Coverage asks for every call; the edge (D, F) is a separate requirement that no test executed.',
 miss:{0:{why:'That counts a node for an edge. F running once covers the node F; the two calls into it are two edges.',tag:'nc-vs-ec'},2:{why:'That adds a condition Node Coverage never states. F is covered as a node the moment it runs, from any caller.',tag:'nc-vs-ec'},3:{why:'That treats running the caller as making the call. D ran, but on these tests it never called F, so (D, F) is not toured.',tag:'call-edge-not-run'}},
 whyNot:{0:'F once covers the node, not both edges.',2:'Node Coverage is met: every unit ran.',3:'D ran without calling F.'},
 hint:'Count the edges into F.',src:'deck 7 s03'},

{id:'stack',s:1,t:'Call graphs',h:'Where call graphs fall short: a Stack',
 idea:'<p>A <i>module</i> is a collection of related units; a Java class is one. The units of a module need not call each other at all.</p>'+
  '<p>The figure shows a Stack class with push, pop and isEmpty. None calls another, so the call graph has three nodes and no edges. <b>Edge Coverage has nothing to ask for, yet the faults sit between the calls.</b></p>'+
  '<p>Pick a call sequence. In push, push, pop, pop, each call works on the state the last one left: the top index and the contents. Underflow (pop on an empty stack) and overflow (push on a full one) appear only after earlier calls.</p>'+
  '<p>Testing a module like this needs sequences of calls.</p>',
 b:'<div id="ch7-stack"></div>',after:'ch7_stack',
 key:'A class may have no calls between its units: no edges to cover, while the faults sit in call sequences and state.'},

{id:'cg-hard',s:1,t:'Call graphs',h:'Calls whose target is chosen at run time',
 idea:'<p>Call graphs are also hard to draw from real code. An edge needs a known target, and two common kinds of call have none until the program runs.</p>'+
  '<p>An <i>indirect call</i>, such as a call through the function pointer fp in C, can reach several functions. Which one runs is decided during execution.</p>'+
  '<p>A call on an object, such as <code>s.draw ()</code>, runs the draw that belongs to the actual type of s: Circle\'s or Square\'s.</p>'+
  '<p>The figure draws each possible target as a dashed edge. <b>A test executes the call but takes only one of its edges, and the code alone cannot say which.</b></p>',
 b:'<div id="ch7-hard"></div>',after:'ch7_hard',
 key:'Indirect calls and calls on objects choose their target at run time, so each call has several possible edges.'},

/* ===================== 2 Data between units ===================== */
{id:'design-data-flow',s:2,t:'Data between units',h:'Data flow at the design level: three kinds of coupling',
 idea:'<p>Calls are simple connections, and tests built on them alone rarely find faults. The data flowing between units is more complex, so it is a richer source of faults. It is hard to follow for three reasons:</p>'+
  '<ul class="ch7-ol"><li>a value changes its name when it is passed: x in the caller arrives as a;</li><li>data may be shared by reference or by value;</li><li>finding which uses a definition can reach, across units, is very difficult.</li></ul>'+
  '<p>Data crosses between units in three ways, drawn on the right: <i>parameter coupling</i> (values passed in calls), <i>shared data coupling</i> (the same object or global variable) and <i>external device coupling</i> (the same file or other medium).</p>'+
  '<p><b>A variable defined in one unit and used in another is a coupling variable</b>, like x in the left panel.</p>',
 b:'<div id="ch7-three"></div>',after:'ch7_three',
 key:'Parameter, shared data, external device. A coupling variable is defined in one unit, used in another.'},

{id:'call-words',s:2,t:'Data between units',h:'Caller, callee, call site, and two kinds of parameter',
 idea:'<p>Data flow across one call needs five words. The figure is the standard picture: unit A contains the call B (x), and unit B begins with B (Y).</p>'+
  '<ul class="ch7-ol"><li><i>Caller</i>: the unit that invokes another. Here A.</li><li><i>Callee</i>: the unit that is called. Here B.</li><li><i>Call site</i>: the statement or node where the call appears. Here the line B (x) inside A.</li><li><i>Actual parameter</i>: the variable in the caller. Here x.</li><li><i>Formal parameter</i>: the variable in the callee that receives the value. Here Y.</li></ul>'+
  '<p>The mapping from actual to formal parameters is the <i>interface</i>. <b>Pairing every def with every use across two units would cost far too much, so integration testing looks only at the interface.</b></p>',
 b:'<div id="ch7-site"></div>',after:'ch7_site',
 key:'Caller invokes, callee is invoked, the call site is where. Actual parameter: in the caller. Formal parameter: in the callee.'},

{id:'check-actual-formal',s:2,t:'Check · Parameters',h:'Which word fits?',
 q:'<p>Inside <code>main</code>, the statement <code>ok = Root (X, Y, Z);</code> calls the method <code>boolean Root (int A, int B, int C)</code>. Which statement is right?</p>',
 o:['Root is the caller, since it is the method that receives the three values','A is an actual parameter, since Root does the actual work with it','main is the caller, X an actual parameter, A a formal parameter','The call site is the line that declares Root, where A, B and C appear'],a:2,
 why:'main makes the call, so it is the caller; X is the variable in the caller and A the variable in the callee that receives its value. The call site is the line in main where the call appears.',
 miss:{0:{why:'That swaps the roles. The caller is the unit that invokes; Root is invoked, so it is the callee.',tag:'caller-callee-swap'},1:{why:'That reads "actual" as "does the work". The actual parameter is the variable in the caller; A, in the callee, is formal.',tag:'actual-formal-swap'},3:{why:'That puts the call site in the callee. The call site is the statement where the call appears, in main.',tag:'call-site-place'}},
 whyNot:{0:'Root is the callee.',1:'A is formal: it lives in the callee.',3:'The call site is in the caller.'},
 hint:'Which unit contains the call?',src:'deck 7 s06; book 7.4.2'},

/* ===================== 3 Last-defs and first-uses ===================== */
{id:'last-def-first-use',s:3,t:'Last-defs and first-uses',h:'Last-defs: the definitions that reach the other unit',
 idea:'<p>At the interface, two kinds of node are enough: the last definitions before a call or a return, and the first uses after it.</p>'+
  '<p>A <i>last-def</i> is a node that defines a variable x and has a def-clear path (no other definition of x on the way) from that node, through a call site, to a use in the other unit.</p>'+
  '<p>Example 1 on the right has a caller F and a callee G. Going in, <b>x = 14 is a last-def</b>: its value reaches the call y = G (x) unchanged and enters G as a. Coming back, b = 42 is a last-def: it reaches return (b) and travels back to F.</p>'+
  '<p>So a value can cross either way: into the callee as a parameter or shared variable, or back to the caller as a return value.</p>',
 b:'<div id="ch7-ex1"></div>',after:'ch7_ex1',
 key:'Last-def: a def with a def-clear path through the call site to a use in the other unit, going in or coming back.'},

{id:'first-use',s:3,t:'Last-defs and first-uses',h:'First-uses: the uses a value reaches first',
 idea:'<p>A <i>first-use</i> is a node that uses a variable y and is reached by a path that is def-clear and <i>use-clear</i>: no node in between defines or uses y. The path starts at the call site in the caller, or at the callee\'s entry.</p>'+
  '<p>Example 1 has two first-uses, marked in the figure:</p>'+
  '<ul class="ch7-ol"><li>In G, print (a) is the first statement to read a after the entry.</li><li>In F, print (y) is the first statement to read the returned value.</li></ul>'+
  '<p><b>The assignment y = G (x) is part of the transfer, not a use.</b> If the result is not assigned, as in print (G (x)), an implicit assignment is assumed, and the print is the first-use.</p>',
 b:'<div id="ch7-ex1b"></div>',after:'ch7_ex1b',
 key:'First-use: reached def-clear and use-clear from the call site or the entry. The assignment of a returned value is the transfer, not a use.'},

{id:'example-2',s:3,t:'Last-defs and first-uses',h:'Finding last-defs and first-uses on two graphs',
 idea:'<p>Example 2 on the right applies both definitions to two partial CFGs. The caller sets x and calls B (x) at node 4. B receives the value as its formal parameter y at node 10.</p>'+
  '<p>Last-defs: follow each def of x forward to the call site.</p>'+
  '<ul class="ch7-ol"><li>Node 1: every path from it goes through node 2, which sets x again.</li><li>Nodes 2 and 3: each reaches node 4 def-clear.</li></ul>'+
  '<p>First-uses: follow each path from node 10 to the first node that uses y.</p>'+
  '<ul class="ch7-ol"><li>Nodes 11 and 12 are reached with nothing in between.</li><li>Node 13 always comes after 11 or 12, which use y first.</li></ul>'+
  '<p class="ch7-eq"><b>Last-defs = {2, 3}   First-uses = {11, 12}</b></p>'+
  '<p>Click a node to see its check.</p>',
 b:'<div id="ch7-ex2"></div>',after:'ch7_ex2',
 key:'Follow each def forward to the call site; follow each path from the entry to the first node that uses the formal.'},

{id:'coupling-pairs',s:3,t:'Last-defs and first-uses',h:'Coupling du-pairs: every last-def with every first-use',
 idea:'<p>A <i>coupling du-pair</i> joins a last-def to a first-use of the same value, one on each side of an interface. A path from the last-def to the first-use is a <i>coupling du-path</i>.</p>'+
  '<p>A pair is written as two triples of unit, variable and line, the last-def first:</p>'+
  '<p class="ch7-eq">(caller, x, line) → (callee, y, line)</p>'+
  '<p><b>Each last-def pairs with each first-use it reaches.</b> In Example 2 that is 2 × 2 = 4 pairs, listed on the right with their paths.</p>'+
  '<p>Example 1 gives two pairs at one call site: x = 14 into print (a), and b = 42 back into print (y).</p>',
 b:ch7_tab(['Coupling du-pair in Example 2','Coupling du-path'],[
   ['(caller, x, 2) → (B, y, 11)','[2, 4, 10, 11]'],['(caller, x, 2) → (B, y, 12)','[2, 4, 10, 12]'],
   ['(caller, x, 3) → (B, y, 11)','[3, 4, 10, 11]'],['(caller, x, 3) → (B, y, 12)','[3, 4, 10, 12]']])+
  '<p class="muted ch7-cap">Each path runs from a last-def, through the call site 4 and the entry 10, to a first-use.</p>',
 key:'A coupling du-pair is (unit, variable, line) → (unit, variable, line): each last-def with each first-use it reaches.'},

{id:'coupling-criteria',s:3,t:'Last-defs and first-uses',h:'The three coupling criteria',
 idea:'<p>The data flow criteria now apply to coupling du-paths. The quantifiers carry the meaning:</p>'+
  '<ul class="ch7-ol"><li><i>All-Coupling-Def</i>: a path from <em>every</em> last-def to <em>at least one</em> first-use.</li><li><i>All-Coupling-Use</i>: a path from <em>every</em> last-def to <em>every</em> first-use.</li><li><i>All-Coupling-du-Paths</i>: <em>every</em> simple path from every last-def to every first-use. Sidetrips, which leave the path and come back to the node they left, are allowed.</li></ul>'+
  '<p>The table works each one on Example 2. A run carries one last-def into the call and takes one branch of B, so <b>one run tours exactly one pair</b>: All-Coupling-Def needs two runs, All-Coupling-Use four.</p>',
 b:ch7_tab(['Criterion','TR in Example 2','Runs'],[
   ['All-Coupling-Def','2 → 11 or 12; 3 → 11 or 12','2'],
   ['All-Coupling-Use','2 → 11, 2 → 12, 3 → 11, 3 → 12','4'],
   ['All-Coupling-du-Paths','[2, 4, 10, 11], [2, 4, 10, 12], [3, 4, 10, 11], [3, 4, 10, 12]','4']])+
  '<p class="muted ch7-cap">Each pair here has one simple path, so the last two rows ask for the same runs.</p>',
 key:'All-Coupling-Def: every last-def to some first-use. All-Coupling-Use: every last-def to every first-use. All-Coupling-du-Paths: every simple path between them.'},

{id:'check-transfer',s:3,t:'Check · First-use',h:'Where is the returned value first used?',
 q:'<p>F and G run these lines (⋮ marks lines left out). Where is the first-use of the value G returns?</p>'+ch7_pre([['','F:  x = 14;'],['','    ⋮'],['','    y = G (x);'],['','    ⋮'],['','    print (y);'],['',''],['','G (a):  print (a);'],['','    ⋮'],['','    b = 42;'],['','    return (b);']]),
 o:['At y = G (x), since that statement reads the returned value into y','At print (y), the first statement after the call that reads y','At x = 14, the last statement that runs before the call to G','At return (b) in G, where the value is read to be sent back'],a:1,
 why:'The assignment of the returned value to y is part of the transfer, not a use. The first use of y after the call is print (y).',
 miss:{0:{why:'That counts the transfer as a use. The assignment that receives the return value is explicitly not the use.',tag:'transfer-as-use'},2:{why:'That swaps the two ends. x = 14 is the last-def of the value going in, not a use of the value coming back.',tag:'lastdef-firstuse-swap'},3:{why:'That stays in the callee. return (b) sends the value; its first-use sits in the caller, after the call.',tag:'return-as-first-use'}},
 whyNot:{0:'The assignment is part of the transfer.',2:'That is a last-def, going in.',3:'The first-use of a returned value is in the caller.'},
 hint:'The assignment to y is not counted as a use.',src:'deck 7 s08 Example 1'},

/* ===================== 4 Quadratic ===================== */
{id:'quadratic-params',s:4,t:'Quadratic',h:'A whole program: Quadratic and its parameters',
 idea:'<p>The listing on the right is Quadratic, a whole program. main reads three integer coefficients and calls Root, which computes the roots of the quadratic equation. The call is at line 34:</p>'+
  '<p class="ch7-eq">34  ok = Root (X, Y, Z);    X, Y, Z → A, B, C</p>'+
  '<p>Before it, each actual parameter is set on one of three branches: from the command line (lines 16 to 18), by the fallback values in the catch block (23 to 25), or by the defaults (30 to 32). Each reaches line 34 def-clear, so <b>X, Y and Z have three last-defs each.</b></p>'+
  '<p>In Root, line 47 computes D from A, B and C: the first-use of all three. Three variables with three last-defs give nine pairs, such as:</p>'+
  '<p class="ch7-eq">(main(), X, 16) → (Root(), A, 47)</p>',
 b:'<div id="ch7-quad"></div>',after:'ch7_quad',
 key:'X, Y, Z: last-defs 16 to 18, 23 to 25, 30 to 32; first-use line 47. Nine pairs.'},

{id:'quadratic-shared-return',s:4,t:'Quadratic',h:'Quadratic: shared variables and the return value',
 idea:'<p>The same program has the other two kinds of coupling.</p>'+
  '<p><i>Shared data.</i> Root1 and Root2 are class variables, visible to both methods. Root defines them at lines 53 and 54, and main first uses them at line 37, when it prints the roots.</p>'+
  '<p><i>The return value.</i> Root\'s local Result is set to false at line 50 or to true at line 55, then returned: two last-defs. Line 34 assigns the value to ok, which is the transfer, so the first-use is the test at line 35.</p>'+
  '<p class="ch7-eq">(Root(), Result, 50) → (main(), ok, 35)</p>'+
  '<p><b>Nine parameter pairs, two shared, two returned: 13 coupling du-pairs.</b> Pick each group in the select.</p>',
 b:'<div id="ch7-quad2"></div>',after:'ch7_quad2',
 key:'Root1, Root2: 53, 54 → 37. Result: 50, 55 → ok at 35. 13 pairs in all.'},

{id:'coupling-cautions',s:4,t:'Quadratic',h:'Four rules that keep the pairs useful',
 idea:'<p>Four rules keep the list of coupling du-pairs finite and worth testing.</p>'+
  '<ol class="ch7-ol"><li>Only variables the callee defines or uses count. A last-def with no first-use gives nothing to test.</li><li>Class and instance variables get default values in Java and C. Model those implicit definitions at the start of a unit such as main or a constructor.</li><li><b>No transitive pairs.</b> If A calls B and B calls C, A\'s last-defs are not paired with C\'s first-uses; that analysis costs too much for its value.</li><li>An array is one variable. Tracking single elements is undecidable in general, so a use of one element is a use of the array.</li></ol>'+
  '<p>The table shows each rule in Quadratic.</p>',
 b:ch7_tab(['Rule','In Quadratic'],[
   ['Only what the callee touches','D in Root is local: no pair'],
   ['Implicit initialization','Default values of Root1 and Root2: defs at the start of main'],
   ['No transitive pairs','If Root called another method, main\'s X would not be paired with its uses'],
   ['Arrays as a whole','argv[0], argv[1], argv[2] are all uses of argv']]),
 key:'Callee-touched variables only, implicit initial defs, no transitive pairs, arrays as a whole.'},

{id:'check-transitive',s:4,t:'Check · Coupling pairs',h:'Does the value travel two calls?',
 q:'<p>Unit A sets <code>k = 5</code> and calls <code>B (k)</code>; B passes its formal parameter on with <code>C (p)</code>, and C uses its own formal parameter <code>q</code> first at line 70. Which coupling du-pairs come from these calls?</p>',
 o:['One pair, (A(), k) → (C(), q, 70), since the value of k reaches line 70','No pairs at all, because k is never used inside A itself','Two separate pairs: k in A to p in B, then p in B to q at line 70','Three pairs, one for each unit that the value passes through'],a:2,
 why:'Coupling pairs are formed per call site: A to B, then B to C. A last-def in A is never paired with a first-use in C; transitive pairs are not considered.',
 miss:{0:{why:'That follows the value through two calls. Transitive du-pairs (A to C through B) are not part of coupling data flow.',tag:'transitive-pair'},1:{why:'That forgets the interface. A last-def must reach a use in the other unit, not in its own.',tag:'lastdef-own-unit'},3:{why:'That counts units, not call sites. Each call site gives its own pairs; nothing joins A to C.',tag:'transitive-pair'}},
 whyNot:{0:'No transitive pairs.',1:'k is used in B, the other unit.',3:'Pairs are per call site.'},
 hint:'Pairs are formed at one call site at a time.',src:'book 7.4.2 (no transitive pairs)'},

/* ===================== 5 trash and takeOut ===================== */
{id:'trash-cfgs',s:5,t:'trash and takeOut',h:'trash and takeOut: from code to two CFGs',
 idea:'<p>Now the whole procedure on one exercise. The code below holds two methods: trash (int x) on lines 1 to 14 and takeOut (int a, int b) on lines 15 to 25. trash computes m and n from x, passes them to takeOut, and prints the value it gets back.</p>'+
  '<p class="ch7-eq">12  int o = takeOut (m, n);</p>'+
  '<p><b>Line 12 is the only call site</b>: m goes in as a, n as b, and e comes back as o.</p>'+
  '<p>Last-defs and first-uses are found on each method\'s CFG, so draw those first, with the line numbers as node ids. Step through the figure: one node per statement or decision, then the edges of each if.</p>',
 b:'<div id="ch7-tcfg0"></div>',after:'ch7_tcfg0',
 key:'One call site, line 12: m → a and n → b go in; e comes back as o. Nodes are named by their line numbers.'},

{id:'trash-pairs',s:5,t:'trash and takeOut',h:'Last-defs and first-uses in trash and takeOut',
 idea:'<p>With both CFGs drawn, follow each coupling variable across the call. Pick it in the select on the right.</p>'+
  '<ul class="ch7-ol"><li><i>m → a.</i> m is set at 5 and at 7. When x &le; 0, line 7 is skipped and the 0 from line 5 reaches the call, so both are last-defs. a is first used at 19, d = 42*a.</li><li><i>n → b.</i> n is set at 9 or at 11: two last-defs. b is not read at 19 or 20, so its first-uses are 21 and 23.</li><li><i>e → o.</i> e is set at 21 or 23 before return (e). It lands in o at line 12, the transfer, and is first used at 13.</li></ul>'+
  '<p class="ch7-eq"><b>2 + 4 + 2 = 8 coupling du-pairs</b></p>',
 b:'<div id="ch7-tcfg"></div>',after:'ch7_tcfg',
 key:'m: 5, 7 → a at 19. n: 9, 11 → b at 21, 23. e: 21, 23 → o at 13. Eight pairs.'},

{id:'trash-trace',s:5,t:'trash and takeOut',h:'Running the pairs: which input tours which pair',
 idea:'<p>A coupling du-pair is toured when one run executes its last-def, passes the call and reaches its first-use. trash has one input, x, so a test is one value of x.</p>'+
  '<p>The panel runs the code for three values:</p>'+
  '<p class="ch7-eq">x = 0  →  (m, n) = (0, 0),  takeOut runs line 23<br>x = 4  →  (m, n) = (4, 16),  line 21<br>x = 6  →  (m, n) = (4, 12),  line 21</p>'+
  '<p>Each run tours three pairs, one each for m, n and e. <b>Together the three runs tour seven of the eight pairs</b>; one row of the table stays empty.</p>',
 b:'<div id="ch7-run"></div>',after:'ch7_run',
 key:'x = 0, 4, 6 give (m, n) = (0, 0), (4, 16), (4, 12) and tour 7 of the 8 pairs.'},

{id:'trash-infeasible',s:5,t:'trash and takeOut',h:'The pair no input can reach',
 idea:'<p>The empty row is (trash(), n, 9) → (takeOut(), b, 23). One run would have to set n at line 9 and then use b at line 23. Follow the values:</p>'+
  '<ol class="ch7-ol"><li>Line 9 runs only when x &gt; 5.</li><li>Then x &gt; 0 as well, so line 7 has set m = 4.</li><li>takeOut receives a = 4, so a &gt; 0 holds and line 21 runs, never 23.</li></ol>'+
  '<p>The table runs the code for x from -1 to 8 and agrees. <b>The pair is infeasible: it exists in the graphs, but no input executes it.</b></p>'+
  '<p>So x = 0, 4 and 6, one value from each range, satisfy All-Coupling-Use, with the infeasible pair named and its reason given.</p>',
 b:'<div id="ch7-strip"></div>',after:'ch7_strip',
 key:'(trash(), n, 9) → (takeOut(), b, 23) is infeasible: x > 5 forces m = 4, so a > 0. x = 0, 4, 6 meet All-Coupling-Use.'},

{id:'check-infeasible',s:5,t:'Check · Infeasible pair',h:'Can a different x reach the last pair?',
 q:'<p>Here are the lines of trash and takeOut that decide the pair (trash(), n, 9) → (takeOut(), b, 23). A classmate tries one more value of x to tour it. What happens?</p>'+
  ch7_pre([[5,'m = 0;'],[6,'if (x > 0)'],[7,'   m = 4;'],[8,'if (x > 5)'],[9,'   n = 3*m;'],[10,'else'],[11,'   n = 4*m;'],[12,'int o = takeOut (m, n);  // m → a, n → b'],['','  ⋮'],[20,'if (a > 0)'],[21,'   e = 2*b+d;'],[22,'else'],[23,'   e = b+d;']]),
 o:['x = 5 reaches it, because 5 sits on the boundary of both tests','A large x such as 100 reaches it, since n = 300 then pushes takeOut to line 23','A negative x reaches it, since x &le; 0 keeps m at 0 and sends takeOut to line 23','None: x &gt; 5 sets n at 9 but also m = 4, so a &gt; 0 and line 21 runs'],a:3,
 why:'Line 9 runs only for x > 5, and every such x also passes x > 0, so m = 4 and a = 4 > 0: takeOut always takes line 21.',
 miss:{0:{why:'That tests the boundary from the wrong side. x = 5 fails x > 5, so n is set at line 11, not 9.',tag:'boundary-side'},1:{why:'That looks at n instead of a. The branch in takeOut tests a, and a is 4 for every x above 5.',tag:'wrong-variable-branch'},2:{why:'That reaches line 23, but with n set at line 11. A negative x never runs line 9.',tag:'infeasible-pair'}},
 whyNot:{0:'x = 5 sets n at line 11.',1:'takeOut branches on a, not b.',2:'Negative x sets n at line 11.'},
 hint:'Which variable does takeOut branch on, and what is it when x > 5?',src:'7.4 Q4 (c)'},

/* ===================== 6 Objects ===================== */
{id:'inheritance',s:6,t:'Objects',h:'Inheritance and polymorphism hide more connections',
 idea:'<p>Object-oriented code adds connections that make data flow analysis harder.</p>'+
  '<p>The figure shows an <i>inheritance hierarchy</i>: C and D inherit from B, and B from A. Its edges say which class extends which; they are not execution. A class cannot run on its own, so coverage first needs objects, at least one per class.</p>'+
  '<p>For data flow, the defining and using units may sit in different call hierarchies. With inheritance, a def in one unit can reach uses in any class of the hierarchy. <b>With dynamic binding, the same location can reach different uses, depending on the type of the object at run time.</b> The same location can also have different defs and uses at different points in the run.</p>',
 b:'<div id="ch7-inh"></div>',after:'ch7_inh',
 key:'Hierarchy edges are not execution. A def can reach uses in any class of the hierarchy; dynamic binding changes which use runs.'},

{id:'finish',s:6,t:'Finish',finish:true}
);
