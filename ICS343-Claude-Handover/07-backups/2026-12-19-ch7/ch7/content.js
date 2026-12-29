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

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 326 · Chapter 7',h:'Graph coverage for design elements: testing the connections between units',hero:true,
 idea:'<p>Imagine every method of a program tested on its own until each control flow graph is fully covered. The program can still fail, because some faults live in the connections: which method calls which, and what values travel along each call.</p>'+
  '<p>This chapter builds graphs for those connections. First the <b>call graph</b>, which records who calls whom. Then the data that crosses between units, followed from the <b>last definition</b> before a call to the <b>first use</b> after it.</p>'+
  '<p>Everything ends in full worked examples, drawn and traced the way a written exam asks for them.</p>',
 b:ch7_tab(['Section','What you will be able to do'],[
   ['Call graphs','Draw a call graph from code, trace tests, find minimal NC and EC sets and prime paths'],
   ['Data between units','Name the three couplings and the parts of a call'],
   ['Last-defs and first-uses','Find them on two graphs and pair them up'],
   ['Quadratic','List every coupling du-pair of a whole program'],
   ['trash and takeOut','Give call sites, pairs and test inputs, and spot the infeasible pair'],
   ['Objects','Say why inheritance and dynamic binding complicate the picture']]),
 key:'Two graphs for the connections: who calls whom, and which values cross.'},

/* ===================== 1 Call graphs ===================== */
{id:'cfg-not-enough',s:1,t:'Call graphs',h:'Why one control flow graph per unit is not enough',
 idea:'<p>A <b>unit</b> is a named piece of code that can be called: a method in Java, a function in C. A control flow graph (CFG) describes one unit. A CFG for a whole program, with every called unit pasted in at its call, would be infeasible to draw.</p>'+
  '<p>Suppose each function reaches 100% coverage on its own CFG. Is the program fully tested? No. Each CFG stops at its unit\'s border, so it misses the calls between units and the data they share through global variables, object state and external files. Another unit can change the state a function relies on, and no single CFG shows it.</p>'+
  '<p>Testing these connections belongs to integration testing. The dependency between two units is their <b>coupling</b>: a fault in one unit can affect the units coupled to it.</p>',
 b:'<div id="ch7-gap"></div>',after:'ch7_gap',
 key:'A CFG covers one unit; the calls and shared data between units fall outside it.'},

{id:'call-graph',s:1,t:'Call graphs',h:'The call graph: units as nodes, calls as edges',
 idea:'<p>The most common graph for testing the structure of a design is the <b>call graph</b>. Its nodes are units, and its edges are calls: an edge from A to B means that A contains a call to B.</p>'+
  '<p>The graph coverage criteria apply unchanged. <b>Node Coverage</b> asks that <b>every</b> unit be called <b>at least once</b>; on a call graph it is also called method coverage, or function coverage. <b>Edge Coverage</b> asks that <b>every</b> call be executed <b>at least once</b>; here it is called call coverage.</p>'+
  '<p>In the example, A calls B, C and D, C calls E and F, and D also calls F. Node Coverage is met once F runs a single time. Edge Coverage needs F called at least twice, once from C and once from D, because those are two different edges.</p>',
 b:'<div id="ch7-cg"></div>',after:'ch7_cg',
 key:'Node Coverage: call every unit once. Edge Coverage: execute every call once, so F runs from C and from D.'},

{id:'draw-call-graph',s:1,t:'Call graphs',h:'Drawing a call graph from code',
 idea:'<p>Here are six methods, f1 to f6. Their call graph takes four moves.</p>'+
  '<p>First, one node per method. Second, read each body and draw an edge for every call written there, whichever branch it sits on. f1 calls f2 or f3, depending on x &lt; y. f2 calls f3, but only when a is even. f3 calls f4 or f5. f4 and f5 each call f6, and f6 calls nothing: seven edges.</p>'+
  '<p>Third, mark the <b>initial node</b>, where tests enter: every test here calls f1. Fourth, mark the <b>final nodes</b>, where a chain of calls can stop. f2 can stop, when a is odd, and f6 always does. f1, f3, f4 and f5 always make another call, so they are not final.</p>'+
  '<p>Step back through the figure to replay the moves.</p>',
 b:'<div id="ch7-draw"></div>',after:'ch7_draw',
 key:'One node per method, one edge per call in a body, the initial node where tests enter, final nodes where a chain can stop.'},

{id:'trace-tests',s:1,t:'Call graphs',h:'Following a test through the call graph',
 idea:'<p>A test here is one call of f1 with two values. Its path in the call graph is the list of methods it calls, and the values passed down decide every branch.</p>'+
  '<p>Take t5 = f1 (3, 4). 3 &lt; 4, so f1 calls f2 (4): y is passed and becomes a. 4 is even, so f2 calls f3 (8), since b gets 2*a. 8 &gt; 0, so f3 calls f4, which calls f6. The path is [f1, f2, f3, f4, f6].</p>'+
  '<p>Pick the other tests on the right. t3 = f1 (0, 1) stops at f2, because a = 1 is odd. t2 = f1 (1, 1) and t4 = f1 (3, 2) follow the same path, [f1, f3, f4, f6], although they hand f3 different values, 1 and 2. Keep that in mind; it comes back.</p>',
 b:'<div id="ch7-trace"></div>',after:'ch7_trace',
 key:'Evaluate each decision with the values passed down; the test path is the list of methods called.'},

{id:'cg-minimal',s:1,t:'Call graphs',h:'Minimal test sets for Node and Edge Coverage',
 idea:'<p>With every path known, coverage becomes a table: requirements down the side, tests across, a mark where a test tours a requirement.</p>'+
  '<p>For Node Coverage, only t1 reaches f5, so t1 is in every answer. It leaves f2 and f4. t5 covers both, giving {t1, t5}; t3 with t2 or t4 works too, giving {t1, t2, t3} and {t1, t3, t4}. All three are <b>minimal</b>: drop any test and a node is lost. Only {t1, t5} is also <b>minimum</b>, the smallest possible.</p>'+
  '<p>For Edge Coverage, only t5 makes the call f2 → f3, and only t1 calls f5. Together they tour all seven calls, so {t1, t5} is the only minimal set. Switch the criterion, and click a test\'s name to leave it out.</p>',
 b:'<div id="ch7-mx"></div>',after:'ch7_mx',
 key:'Minimal: no test can be removed. Minimum: no smaller set exists. Edge Coverage here needs {t1, t5}.'},

{id:'cg-prime',s:1,t:'Call graphs',h:'Prime paths of a call graph, and the one no test takes',
 idea:'<p>Prime paths are found as on any graph: list the simple paths by length, mark those that cannot be extended (!) or are cycles (*), and keep the ones that do not sit inside a longer simple path.</p>'+
  '<p>This call graph has no cycle, which makes the result easy to predict. A path can grow at its start while its first node has an edge coming in, and at its end while its last node has an edge going out. Only f1 has no edge in, and only f6 has no edge out, so every prime path runs from f1 to f6: through f2 or not, then through f4 or f5. That gives four. [f1, f2], the path of t3, is not prime: it sits inside [f1, f2, f3, f4, f6].</p>'+
  '<p>Compare with the tests: none of them takes [f1, f2, f3, f5, f6].</p>',
 b:'<div id="ch7-prime"></div>',after:'ch7_prime',
 key:'On an acyclic call graph, every prime path runs from a node with no edge in to a node with no edge out.'},

{id:'cg-loses',s:1,t:'Call graphs',h:'What the call graph cannot see',
 idea:'<p>Is [f1, f2, f3, f5, f6] possible at all? To reach f2, x &lt; y. f2 passes a = y on only when y is even, as b = 2*y. f3 calls f5 only when 2*y &le; 0. So y must be even and at most 0, with x below it: f1 (-1, 0) takes the path. It is feasible; the five tests never chose such values.</p>'+
  '<p>That answer came from the values handed from unit to unit, not from the graph. A call graph records <b>which</b> unit calls which, never <b>what</b> was passed. So t2 and t4 look identical on it, and {t1, t5} executes every call while the combination "f2 passes a value on, and f3 sends it to f5" never runs.</p>'+
  '<p>The values that cross between units are the subject of the rest of the chapter.</p>',
 b:'<div id="ch7-lost"></div>',after:'ch7_lost',
 key:'A call graph shows who calls whom, not what is passed; covering every call does not cover every combination.'},

{id:'check-call-coverage',s:1,t:'Check · Call coverage',h:'Is Edge Coverage met?',
 q:'<p>In the call graph where A calls B, C and D, C calls E and F, and D also calls F, a test set runs every unit, but F is only ever called from C. Which statement is right?</p>',
 o:['Edge Coverage is met as well, since F was called at least once in the tests','Node Coverage holds; Edge Coverage fails, as the call D → F never runs','Neither is met, since every caller of F must run before F counts as covered','Edge Coverage is met, since D ran during the tests and D is a caller of F'],a:1,
 why:'Node Coverage asks for every unit, and every unit ran. Edge Coverage asks for every call; the edge (D, F) is a separate requirement that no test executed.',
 miss:{0:{why:'That counts a node for an edge. F running once covers the node F; the two calls into it are two edges.',tag:'nc-vs-ec'},2:{why:'That adds a condition Node Coverage never states. F is covered as a node the moment it runs, from any caller.',tag:'nc-vs-ec'},3:{why:'That treats running the caller as making the call. D ran, but on these tests it never called F, so (D, F) is not toured.',tag:'call-edge-not-run'}},
 whyNot:{0:'F once covers the node, not both edges.',2:'Node Coverage is met: every unit ran.',3:'D ran without calling F.'},
 hint:'Count the edges into F.'},

{id:'stack',s:1,t:'Call graphs',h:'Where call graphs fall short: a Stack',
 idea:'<p>Call graphs suit whole programs, whose units call each other. A <b>module</b> is a collection of related units, and a class is Java\'s version of one. The units of a class need not call each other at all, so its call graph may fall apart into separate pieces.</p>'+
  '<p>Take a Stack class with push, pop and isEmpty. None calls another, so the call graph is three nodes and no edges: Edge Coverage has nothing to ask for. Yet the faults live between the calls. A sequence such as push, push, pop, pop depends on the state the calls leave behind, the top index and the contents. Underflow (pop on an empty stack), overflow (push on a full one) and a destroyed stack are conditions no single call shows.</p>'+
  '<p>Testing a module like this needs techniques based on sequences of calls.</p>',
 b:'<div id="ch7-stack"></div>',after:'ch7_stack',
 key:'A class may have no calls between its units: no edges to cover, while the faults sit in call sequences and state.'},

{id:'cg-hard',s:1,t:'Call graphs',h:'Calls whose target is chosen at run time',
 idea:'<p>Call graphs are also hard to draw from real code. An edge needs a known target, and two common kinds of call have none until the program runs.</p>'+
  '<p>An <b>indirect call</b>, such as a call through a function pointer in C, has several possible targets, and which one runs is decided during execution. A call on an object, such as <code>shape.draw()</code>, runs the version that belongs to the object\'s actual type, so the target depends on which object arrives at the call.</p>'+
  '<p>The figure draws such calls with one dashed edge per possible target. A test can execute the call and still take only one of them, and the code alone cannot say which.</p>',
 b:'<div id="ch7-hard"></div>',after:'ch7_hard',
 key:'Indirect calls and calls on objects choose their target at run time, so each call has several possible edges.'},

/* ===================== 2 Data between units ===================== */
{id:'design-data-flow',s:2,t:'Data between units',h:'Data flow at the design level: three kinds of coupling',
 idea:'<p>Calls between units are simple, and tests built on them alone are probably not very effective at finding faults. The data flowing between units is far more complex, which makes it a rich source of faults.</p>'+
  '<p>It is hard to follow for three reasons: a value changes its name when it is passed (x in one unit arrives as a in the other), data may be shared by reference or by value, and finding which uses a definition can reach across units is very difficult.</p>'+
  '<p>Data travels between units in three ways, the three kinds of data flow coupling. <b>Parameter coupling</b>: values passed in calls. <b>Shared data coupling</b>: two units access the same object or global variable. <b>External device coupling</b>: two units access the same external medium, such as a file. A variable defined in one unit and used in another is a <b>coupling variable</b>.</p>',
 b:'<div id="ch7-three"></div>',after:'ch7_three',
 key:'Parameter, shared data, external device. A coupling variable is defined in one unit, used in another.'},

{id:'call-words',s:2,t:'Data between units',h:'Caller, callee, call site, and two kinds of parameter',
 idea:'<p>Data flow across a call needs five words, each labelled in the figure, where unit A calls unit B.</p>'+
  '<p>The <b>caller</b> is a unit that invokes another unit, and the <b>callee</b> is the unit that is called: A is the caller, B the callee. The <b>call site</b> is the statement, or the node, where the call appears: the line B (x) inside A. The <b>actual parameter</b> is the variable in the caller, x. The <b>formal parameter</b> is the variable in the callee that receives its value, Y. The mapping of actual to formal parameters is the <b>interface</b> between the two units.</p>'+
  '<p>Why look only at the interface? Applying data flow criteria to every def-use pair between two units is too expensive: there are too many possibilities. In integration testing, the interface is what we really care about.</p>',
 b:'<div id="ch7-site"></div>',after:'ch7_site',
 key:'Caller invokes, callee is invoked, the call site is where. Actual parameter: in the caller. Formal parameter: in the callee.'},

{id:'check-actual-formal',s:2,t:'Check · Parameters',h:'Which word fits?',
 q:'<p>Inside <code>main</code>, the statement <code>ok = Root (X, Y, Z);</code> calls the method <code>boolean Root (int A, int B, int C)</code>. Which statement is right?</p>',
 o:['Root is the caller, since it is the method that receives the three values','A is an actual parameter, since Root does the actual work with it','main is the caller, X an actual parameter, A a formal parameter','The call site is the line that declares Root, where A, B and C appear'],a:2,
 why:'main makes the call, so it is the caller; X is the variable in the caller and A the variable in the callee that receives its value. The call site is the line in main where the call appears.',
 miss:{0:{why:'That swaps the roles. The caller is the unit that invokes; Root is invoked, so it is the callee.',tag:'caller-callee-swap'},1:{why:'That reads "actual" as "does the work". The actual parameter is the variable in the caller; A, in the callee, is formal.',tag:'actual-formal-swap'},3:{why:'That puts the call site in the callee. The call site is the statement where the call appears, in main.',tag:'call-site-place'}},
 whyNot:{0:'Root is the callee.',1:'A is formal: it lives in the callee.',3:'The call site is in the caller.'},
 hint:'Which unit contains the call?'},

/* ===================== 3 Last-defs and first-uses ===================== */
{id:'last-def-first-use',s:3,t:'Last-defs and first-uses',h:'Last-defs and first-uses: the defs and uses next to a call',
 idea:'<p>Since only the interface matters, two kinds of node are enough: the last definitions of a variable before a call or a return, and the first uses after it.</p>'+
  '<p>A <b>last-def</b> is a node that defines a variable x and has a def-clear path from that node, through the call site, to a use in the other unit. The value may go in, as a parameter or shared variable, or come back as a return value.</p>'+
  '<p>A <b>first-use</b> is a node that uses a variable y and is reached by a path that is def-clear and <b>use-clear</b> (no node in between uses y) from the callee\'s entry, or from the call site in the caller.</p>'+
  '<p>In Example 1, X = 14 is a last-def and print (a) the first-use in G. Coming back, b = 42 is the last-def and print (y) the first-use: the assignment to y is part of the transfer, not a use.</p>',
 b:'<div id="ch7-ex1"></div>',after:'ch7_ex1',
 key:'Last-def: reaches the other unit def-clear. First-use: reached def-clear and use-clear from the entry or the call site.'},

{id:'example-2',s:3,t:'Last-defs and first-uses',h:'Finding last-defs and first-uses on two graphs',
 idea:'<p>Example 2 applies the definitions to two partial CFGs. The caller passes one actual parameter, x, at the call site, node 4; the callee B receives it as the formal parameter y.</p>'+
  '<p><b>Last-defs.</b> x is defined at nodes 1, 2 and 3. Every path from node 1 goes through node 2, which defines x again, so the value from node 1 never reaches the call. Nodes 2 and 3 each have a def-clear path to node 4. Last-defs = {2, 3}.</p>'+
  '<p><b>First-uses.</b> y is used at nodes 11, 12 and 13. From the entry, node 10, nothing stands between 10 and 11, or 10 and 12, so both paths are use-clear. Every path to 13 passes through 11 or 12, which use y first. First-uses = {11, 12}.</p>'+
  '<p>Click any node to see its check.</p>',
 b:'<div id="ch7-ex2"></div>',after:'ch7_ex2',
 key:'Follow each def forward to the call site; follow each path from the entry to the first node that uses the formal.'},

{id:'coupling-criteria',s:3,t:'Last-defs and first-uses',h:'Coupling du-pairs and the three coupling criteria',
 idea:'<p>A <b>coupling du-pair</b> joins a last-def to a first-use of the same value, one on each side of the interface. A path from the last-def to the first-use is a <b>coupling du-path</b>. Example 1 has two pairs at one call site: x into a, and b back into y. Example 2 has four: last-defs 2 and 3, each with first-uses 11 and 12.</p>'+
  '<p>The data flow criteria now apply to coupling du-paths, with the same quantifiers. <b>All-Coupling-Def</b>: a path is executed from <b>every</b> last-def to <b>at least one</b> first-use. <b>All-Coupling-Use</b>: from <b>every</b> last-def to <b>every</b> first-use. <b>All-Coupling-du-Paths</b>: <b>every</b> simple path from every last-def to every first-use is toured; sidetrips are allowed.</p>'+
  '<p>When a returned value is not assigned, as in print (G (x)), an implicit assignment is assumed, and the print is the first-use.</p>',
 b:ch7_tab(['Criterion','Requirements in Example 2','Runs needed'],[
   ['All-Coupling-Def','2 → 11 or 12; 3 → 11 or 12','2'],
   ['All-Coupling-Use','2 → 11, 2 → 12, 3 → 11, 3 → 12','4'],
   ['All-Coupling-du-Paths','[2, 4, 10, 11], [2, 4, 10, 12], [3, 4, 10, 11], [3, 4, 10, 12]','4']])+
  '<p class="muted ch7-cap">One run takes one last-def into the call and one branch of B, so it tours one pair. Each pair here has a single simple path, so the last two rows coincide.</p>',
 key:'All-Coupling-Def: every last-def to some first-use. All-Coupling-Use: every last-def to every first-use. All-Coupling-du-Paths: every simple path between them.'},

{id:'check-transfer',s:3,t:'Check · First-use',h:'Where is the returned value first used?',
 q:'<p>In F, the lines run <code>X = 14;</code> ... <code>y = G (x);</code> ... <code>print (y);</code>, and G ends with <code>return (b);</code>. Where is the first-use of the value G returns?</p>',
 o:['At y = G (x), since that statement reads the returned value into y','At print (y), the first statement after the call that reads y','At X = 14, the last statement that runs before the call to G','At return (b) in G, where the value is read to be sent back'],a:1,
 why:'The assignment of the returned value to y is part of the transfer, not a use. The first use of y after the call is print (y).',
 miss:{0:{why:'That counts the transfer as a use. The assignment that receives the return value is explicitly not the use.',tag:'transfer-as-use'},2:{why:'That swaps the two ends. X = 14 is the last-def of the value going in, not a use of the value coming back.',tag:'lastdef-firstuse-swap'},3:{why:'That stays in the callee. return (b) sends the value; its first-use sits in the caller, after the call.',tag:'return-as-first-use'}},
 whyNot:{0:'The assignment is part of the transfer.',2:'That is a last-def, going in.',3:'The first-use of a returned value is in the caller.'},
 hint:'The assignment to y is not counted as a use.'},

/* ===================== 4 Quadratic ===================== */
{id:'quadratic-params',s:4,t:'Quadratic',h:'A whole program: Quadratic and its parameters',
 idea:'<p>Quadratic computes the roots of a quadratic equation from three integer coefficients. main calls Root at line 34, passing X, Y and Z, which arrive as the formal parameters A, B and C.</p>'+
  '<p>Each actual parameter is set on three different branches before the call: from the command line at lines 16, 17 and 18; by the fallback values in the catch block at 23, 24 and 25; or by the defaults at 30, 31 and 32 when there are not three arguments. Each of these defs has a def-clear path to line 34, so X, Y and Z have three last-defs each.</p>'+
  '<p>In Root, line 47 uses A, B and C together to compute D. It is the first-use of all three. Three variables with three last-defs each give nine coupling du-pairs, such as (main(), X, 16) → (Root(), A, 47).</p>',
 b:'<div id="ch7-quad"></div>',after:'ch7_quad',
 key:'X, Y, Z: last-defs 16 to 18, 23 to 25, 30 to 32; first-use line 47. Nine pairs.'},

{id:'quadratic-shared-return',s:4,t:'Quadratic',h:'Quadratic: shared variables and the return value',
 idea:'<p>Two more kinds of coupling appear in the same program. Root1 and Root2 are class variables that both methods can see: shared data coupling. Root defines them at lines 53 and 54, and main first uses them at line 37, when it prints the roots.</p>'+
  '<p>The return value is the last kind. Root\'s local variable Result is set to false at line 50 or to true at line 55, and then returned: two last-defs. Back in main, line 34 assigns the returned value to ok, but that assignment is the transfer, so the first-use is the test at line 35.</p>'+
  '<p>Altogether Quadratic has 13 coupling du-pairs, each written as two triples of unit, variable and line: the last-def first, then the first-use, as in (Root(), Result, 50) → (main(), ok, 35).</p>',
 b:'<div id="ch7-quad2"></div>',after:'ch7_quad2',
 key:'Root1, Root2: 53, 54 → 37. Result: 50, 55 → ok at 35. 13 pairs in all.'},

{id:'coupling-cautions',s:4,t:'Quadratic',h:'Four things to remember about coupling data flow',
 idea:'<p>First, only variables that the callee defines or uses count. A last-def with no matching first-use is of no use for testing.</p>'+
  '<p>Second, remember implicit initialization. In Java and C, class and instance variables get default values. Model those definitions as happening at the start of a suitable unit, such as main or a constructor. Later calls may use the defaults, or values written by other methods, so the usual analysis still applies.</p>'+
  '<p>Third, there are no transitive pairs. If A calls B and B calls C, last-defs in A are not paired with first-uses in C; that analysis is prohibitively expensive and of questionable value.</p>'+
  '<p>Fourth, an array is one variable. Tracking single elements is undecidable in general, so a reference to one element counts as a reference to the whole array.</p>',
 b:ch7_tab(['Rule','In practice'],[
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
 hint:'Pairs are formed at one call site at a time.'},

/* ===================== 5 trash and takeOut ===================== */
{id:'trash-cfgs',s:5,t:'trash and takeOut',h:'trash and takeOut: two units and one call site',
 idea:'<p>Now the whole procedure on one pair of methods. trash (int x) calls takeOut (m, n) at line 12, and takeOut returns e, which trash stores in o. So there is <b>one call site</b>, line 12. Its actual parameters m and n map to the formal parameters a and b, and the return value e comes back as o.</p>'+
  '<p>Next, draw each unit\'s CFG, with the line numbers as node ids. In trash, node 1 is the entry, where x gets its value. 5 sets m = 0, 6 tests x &gt; 0 and 7 sets m = 4. 8 tests x &gt; 5, with 9 and 11 as its branches. 12 is the call site and 13 prints o. In takeOut, 15 is the entry, where a and b receive their values; 19 sets d, 20 tests a &gt; 0, 21 and 23 compute e, and 24 returns it.</p>',
 b:'<div id="ch7-tcfg0"></div>',after:'ch7_tcfg0',
 key:'One call site, line 12: m → a and n → b go in; e comes back as o.'},

{id:'trash-pairs',s:5,t:'trash and takeOut',h:'Last-defs and first-uses in trash and takeOut',
 idea:'<p>Follow each coupling variable across the interface.</p>'+
  '<p>m is defined at 5 and 7. When x &gt; 0, line 7 overwrites the 0, but when x &le; 0 the path [5, 6, 8, 11, 12] carries it to the call untouched, so both are last-defs. In takeOut, a is first used at 19, d = 42*a; the use at 20 comes after it, so it is not reached use-clear. n is set at 9 or 11, both last-defs. b is not used at 19 or 20, so its first-uses are 21 and 23, one on each branch.</p>'+
  '<p>Coming back, e is set at 21 or 23, the last-defs before return (e). In trash, the value lands in o at line 12, which is the transfer, and is first used at 13.</p>'+
  '<p>That makes 2 + 4 + 2 = 8 coupling du-pairs. Pick a variable on the right.</p>',
 b:'<div id="ch7-tcfg"></div>',after:'ch7_tcfg',
 key:'m: 5, 7 → a at 19. n: 9, 11 → b at 21, 23. e: 21, 23 → o at 13. Eight pairs.'},

{id:'trash-trace',s:5,t:'trash and takeOut',h:'Running the pairs: which input tours which pair',
 idea:'<p>A coupling du-pair is toured when one run executes its last-def, passes the call, and reaches its first-use. trash has one input, x, so each test is one value of x. Run the three tests on the right: x = 0, 4 and 6 give (m, n) = (0, 0), (4, 16) and (4, 12).</p>'+
  '<p>For x = 0, x &gt; 0 is false, so m keeps the 0 from line 5 and n = 4*0 at line 11; in takeOut a = 0, so line 23 uses b. For x = 6, m = 4 from line 7 and n = 3*4 from line 9; a = 4, so line 21 runs. Each run tours three pairs, one each for m, n and the returned e. Together the three runs tour seven of the eight pairs; one row stays empty in every column.</p>',
 b:'<div id="ch7-run"></div>',after:'ch7_run',
 key:'x = 0, 4, 6 give (m, n) = (0, 0), (4, 16), (4, 12) and tour 7 of the 8 pairs.'},

{id:'trash-infeasible',s:5,t:'trash and takeOut',h:'The pair no input can reach',
 idea:'<p>The empty row is (trash(), n, 9) → (takeOut(), b, 23). To tour it, one run must set n at line 9 and then use b at line 23. Line 9 runs only when x &gt; 5. But x &gt; 5 also means x &gt; 0, so line 7 has already set m = 4. takeOut then receives a = 4, a &gt; 0 is true, and line 21 runs, never 23. The table runs the real code for x from -1 to 8: whenever n comes from line 9, b is used at line 21.</p>'+
  '<p>So the pair is <b>infeasible</b>: it exists in the graphs, but no input executes it. All-Coupling-Use is met by x = 0, 4 and 6, one value from each range (x &le; 0, 1 to 5, above 5), with the infeasible pair named and its reason given. No fourth test can add it.</p>',
 b:'<div id="ch7-strip"></div>',after:'ch7_strip',
 key:'(trash(), n, 9) → (takeOut(), b, 23) is infeasible: x > 5 forces m = 4, so a > 0. x = 0, 4, 6 meet All-Coupling-Use.'},

{id:'check-infeasible',s:5,t:'Check · Infeasible pair',h:'Can a different x reach the last pair?',
 q:'<p>A classmate wants to tour (trash(), n, 9) → (takeOut(), b, 23) and tries one more value of x. What happens?</p>',
 o:['x = 5 reaches it, because 5 sits on the boundary of both tests','A large x such as 100 reaches it, since n = 300 then pushes takeOut to line 23','A negative x reaches it, since x &le; 0 keeps m at 0 and sends takeOut to line 23','None: x &gt; 5 sets n at 9 but also m = 4, so a &gt; 0 and line 21 runs'],a:3,
 why:'Line 9 runs only for x > 5, and every such x also passes x > 0, so m = 4 and a = 4 > 0: takeOut always takes line 21.',
 miss:{0:{why:'That tests the boundary from the wrong side. x = 5 fails x > 5, so n is set at line 11, not 9.',tag:'boundary-side'},1:{why:'That looks at n instead of a. The branch in takeOut tests a, and a is 4 for every x above 5.',tag:'wrong-variable-branch'},2:{why:'That reaches line 23, but with n set at line 11. A negative x never runs line 9.',tag:'infeasible-pair'}},
 whyNot:{0:'x = 5 sets n at line 11.',1:'takeOut branches on a, not b.',2:'Negative x sets n at line 11.'},
 hint:'Which variable does takeOut branch on, and what is it when x > 5?'},

/* ===================== 6 Objects ===================== */
{id:'inheritance',s:6,t:'Objects',h:'Inheritance and polymorphism hide more connections',
 idea:'<p>Object-oriented features add control and data connections that make data flow analysis harder.</p>'+
  '<p>The obvious graph is the <b>inheritance hierarchy</b>: here C and D inherit from B, and B from A. Its edges are inheritance dependencies, not execution, and a class cannot run on its own, so coverage first needs objects, at least one per class.</p>'+
  '<p>For data flow, the defining and using units may sit in different call hierarchies. With inheritance, a def in one unit can reach uses in any class of the hierarchy. With dynamic binding, the same location can reach different uses depending on the current type of the object. The same location can have different definitions or uses at different points in the execution.</p>',
 b:'<div id="ch7-inh"></div>',after:'ch7_inh',
 key:'Hierarchy edges are not execution. A def can reach uses in any class of the hierarchy; dynamic binding changes which use runs.'},

{id:'finish',s:6,t:'Finish',finish:true}
);
