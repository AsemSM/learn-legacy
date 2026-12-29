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

/* notation tokens and linked words (systems/reading, README there; worked example ch11). Every piece of notation in prose
   is a token: node (a call graph or CFG node), path, set, cl (a condition such as x < y), val (a test or a value), pair
   (a coupling du-pair), sym (a unit name, a class name, a code variable, a call edge, a value passing across a call;
   data-t names its entry in courses/swe326/glossary.json). Linked words light figure parts: ln:N a code line (ch7_list),
   node:N, edge:a,b and path:... graph parts, and the data-ln keys each one-off figure sets in widgets.js. */
function ch7_n(k,h,v,ln,t){return '<span class="nt" data-k="'+k+'"'+(t?' data-t="'+t+'"':'')+(v?' data-v="'+v+'"':'')+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function ch7_N(n,ln){return ch7_n('node',n,'',ln||'node:'+n,'call-graph node')}
function ch7_nd(n,ln){return ch7_n('node',String(n),'',ln||'node:'+n)}
function ch7_U(h,v,ln){return ch7_n('sym',h,v,ln,'unit name')}
function ch7_K(h,ln){return ch7_n('sym',h,'',ln,'class name')}
function ch7_V(h,v,ln){return ch7_n('sym',h,v,ln,'code variable')}
function ch7_cl(h,ln){return ch7_n('cl',h,'',ln)}
function ch7_pa(l,ln){return ch7_n('path','['+l.join(', ')+']','',ln||'path:'+l.join(','))}
function ch7_set(h,ln){return ch7_n('set',h,'',ln)}
function ch7_v(h,ln){return ch7_n('val',h,'',ln)}
function ch7_e(a,b){return ch7_n('sym',a+' → '+b,'','edge:'+a+','+b,'call edge')}
function ch7_to(a,b,ln){return ch7_n('sym',a+' → '+b,'',ln,'passes to')}
function ch7_pr(h,ln){return ch7_n('pair',h,'',ln)}
function ch7_lk(h,ln){return '<span class="lk" data-ln="'+ln+'">'+h+'</span>'}
function ch7_tm(h,t,v,ln){return '<span class="'+(ln?'lk ':'')+'tm" data-t="'+(t||h)+'"'+(v?' data-v="'+v+'"':'')+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function ch7_disp(h){return '<p class="nt-disp">'+h+'</p>'}
/* beats, only where a slide walks a procedure in order: [{t:'short name', p:'one or two sentences', show, build, press}] */
function ch7_beats(list){return '<ol class="beats">'+list.map(function(b){return '<li class="beat"'+(b.show?' data-show="'+b.show+'"':'')+(b.build?' data-build="'+b.build+'"':'')+(b.press?' data-press="'+b.press+'"':'')+'><p class="bt">'+b.t+'</p><div class="bb">'+ch7_para(b.p)+'</div></li>'}).join('')+'</ol>'}
function ch7_para(h){var m=h.search(/<(p|div|ol|ul)\b/);return m<0?'<p>'+h+'</p>':m===0?h:'<p>'+h.slice(0,m)+'</p>'+h.slice(m)}
var ch7_C=ch7_tm('C','C language');
/* the call graph f1 to f6 and A to F: node tokens and their edges */
function ch7_f(i){return ch7_N('f'+i)}
var ch7_AF=['A','B','C','D','E','F'].reduce(function(o,x){o[x]=ch7_N(x);return o},{});
var ch7_CGE='edge:f1,f2 edge:f1,f3 edge:f2,f3 edge:f3,f4 edge:f3,f5 edge:f4,f6 edge:f5,f6';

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
 idea:'<p>A '+ch7_tm('unit')+' is a piece of code that can be called by name: a method in Java, a function in '+ch7_C+'. Each unit has its own '+ch7_tm('control flow graph (CFG)','CFG')+'. One CFG for a whole program, with every called unit pasted in, would be infeasible to draw.</p>'+
  '<p>The figure shows two units, '+ch7_U('A','','unit:A')+' and '+ch7_U('B','','unit:B')+', with every edge of both CFGs covered. Is the program fully tested?</p>'+
  '<p><b>No. '+ch7_lk('The call from '+ch7_U('A')+' to '+ch7_U('B'),'call')+' and '+ch7_lk('the state they share','shared')+' belong to neither graph.</b> Another unit can change a global variable, an object\'s state or a file that a function relies on.</p>'+
  '<p>The dependency between two units is their '+ch7_tm('coupling')+'. Testing it is '+ch7_tm('integration testing')+', and it needs graphs of its own.</p>',
 b:'<div id="ch7-gap"></div>',after:'ch7_gap',
 key:'A CFG covers one unit; the calls and shared data between units fall outside it.'},

{id:'call-graph',s:1,t:'Call graphs',h:'The call graph: units as nodes, calls as edges',
 idea:'<p>The first of those graphs, and the most common for testing a design\'s structure, is the '+ch7_tm('call graph')+'. Its nodes are units. An edge from '+ch7_AF.A+' to '+ch7_AF.B+' means that '+ch7_AF.A+' contains a call to '+ch7_AF.B+'.</p>'+
  '<p>The graph is a small example: '+ch7_lk(ch7_AF.A+' calls '+ch7_AF.B+', '+ch7_AF.C+' and '+ch7_AF.D,'edge:A,B edge:A,C edge:A,D')+'; '+ch7_lk(ch7_AF.C+' calls '+ch7_AF.E+' and '+ch7_AF.F,'edge:C,E edge:C,F')+'; '+ch7_lk(ch7_AF.D+' also calls '+ch7_AF.F,'edge:D,F')+'.</p>'+
  '<p>Two familiar criteria carry over, with new names:</p>'+
  '<p class="ch7-eq">'+ch7_tm('Node Coverage (method coverage)','Node Coverage')+': call every unit at least once.<br>'+ch7_tm('Edge Coverage (call coverage)','Edge Coverage')+': execute every call at least once.</p>'+
  '<p>Here '+ch7_tm('TR')+', the list of things the tests must do, holds '+ch7_lk('six units','node:A node:B node:C node:D node:E node:F')+' for Node Coverage and '+ch7_lk('six calls','edge:A,B edge:A,C edge:A,D edge:C,E edge:C,F edge:D,F')+' for Edge Coverage. <b>'+ch7_AF.F+' is one node but '+ch7_lk('two edges','edge:C,F edge:D,F')+', so Edge Coverage needs '+ch7_AF.F+' called twice: once from '+ch7_AF.C+', once from '+ch7_AF.D+'.</b></p>',
 b:'<div id="ch7-cg"></div>',after:'ch7_cg',
 key:'Node Coverage: call every unit once. Edge Coverage: execute every call once, so '+ch7_AF.F+' runs from '+ch7_AF.C+' and from '+ch7_AF.D+'.'},

{id:'draw-call-graph',s:1,t:'Call graphs',h:'Drawing a call graph from code',
 idea:ch7_beats([
  {t:'One node per method',show:'ln:1 ln:5 ln:9 ln:13 ln:14 ln:15',p:'The code is a program fragment of six methods, '+ch7_f(1)+' to '+ch7_f(6)+'. Each tests a value it was given and calls the next method. Its call graph takes four moves, and the first is '+ch7_lk('one node per method','node:f1 node:f2 node:f3 node:f4 node:f5 node:f6')+'.'},
  {t:'Edges of f1',build:'edge:f1,f2 edge:f1,f3',show:'ln:3 edge:f1,f2 edge:f1,f3',p:'The second move: one edge for every call written in a body, on whichever branch it sits. '+ch7_lk('In the body of '+ch7_f(1),'ln:3')+', it calls '+ch7_f(2)+' when '+ch7_cl('x &lt; y')+' and '+ch7_f(3)+' otherwise, so two edges: '+ch7_e('f1','f2')+' and '+ch7_e('f1','f3')+'.'},
  {t:'Edges of f2 and f3',build:'edge:f2,f3 edge:f3,f4 edge:f3,f5',show:'ln:7 ln:11 edge:f2,f3 edge:f3,f4 edge:f3,f5',p:ch7_lk(ch7_f(2),'ln:7')+' calls '+ch7_f(3)+' when '+ch7_V('a')+' is even: '+ch7_e('f2','f3')+'. '+ch7_lk(ch7_f(3),'ln:11')+' calls '+ch7_f(4)+' when '+ch7_cl('b &gt; 0')+' and '+ch7_f(5)+' otherwise: '+ch7_e('f3','f4')+' and '+ch7_e('f3','f5')+'.'},
  {t:'Edges of f4 and f5',build:'edge:f4,f6 edge:f5,f6',show:'ln:13 ln:14 ln:15 edge:f4,f6 edge:f5,f6',p:ch7_f(4)+' and '+ch7_f(5)+' each call '+ch7_f(6)+', and '+ch7_f(6)+' calls nothing: '+ch7_e('f4','f6')+' and '+ch7_e('f5','f6')+'. '+ch7_lk('Seven edges',ch7_CGE)+' in all.'},
  {t:'Initial and final nodes',show:'node:f1 node:f2 node:f6',p:'The last two moves mark where tests enter and where they can stop. The '+ch7_tm('initial node','initial node','f1')+' is '+ch7_f(1)+', drawn with an arrow in. The '+ch7_tm('final nodes','final node','f2 and f6')+', drawn with a heavy ring, are where a chain of calls can stop. '+ch7_f(2)+' is final because it calls '+ch7_f(3)+' only when '+ch7_V('a')+' is even; for an odd '+ch7_V('a')+' the chain stops there. '+ch7_f(6)+' calls nothing.<p><b>Seven edges, initial node '+ch7_f(1)+', final nodes '+ch7_f(2)+' and '+ch7_f(6)+'.</b></p>'}]),
 b:'<div id="ch7-draw"></div>',after:'ch7_draw',
 key:'One node per method, one edge per call in a body, the initial node where tests enter, final nodes where a chain can stop.'},

{id:'trace-tests',s:1,t:'Call graphs',h:'Following a test through the call graph',
 idea:ch7_beats([
  {t:'A test and its path',press:'t5',show:'node:f1',p:'To test this fragment we call '+ch7_f(1)+' with two numbers, one for '+ch7_V('x')+' and one for '+ch7_V('y')+'. The five buttons are five such tests, named '+ch7_v('t1')+' to '+ch7_v('t5')+' (t for test). We write a test as the call it makes: '+ch7_v('f1 (3, 4)')+' means call '+ch7_f(1)+' with '+ch7_v('x = 3')+' and '+ch7_v('y = 4')+'. Its '+ch7_tm('test path')+' is the list of methods the call reaches, in order; the values passed down decide every branch, and the code shows each decision. Take '+ch7_v('t5')+', drawn:'+ch7_disp(ch7_v('t5 = f1 (3, 4)'))},
  {t:'f1 calls f2',press:'t5',show:'ln:3 node:f1 edge:f1,f2 node:f2',p:ch7_cl('3 &lt; 4')+', so '+ch7_f(1)+' calls '+ch7_v('f2 (4)','node:f2')+': '+ch7_V('y')+' arrives as '+ch7_v('a = 4')+'.'},
  {t:'f2 calls f3',press:'t5',show:'ln:7 edge:f2,f3 node:f3',p:ch7_v('4')+' is even, so '+ch7_f(2)+' calls '+ch7_v('f3 (8)','node:f3')+': '+ch7_v('b = 2*a = 8')+'.'},
  {t:'f3 calls f4, then f6',press:'t5',show:'ln:11 edge:f3,f4 node:f4 edge:f4,f6 node:f6',p:ch7_cl('8 &gt; 0')+', so '+ch7_f(3)+' calls '+ch7_f(4)+', and '+ch7_f(4)+' calls '+ch7_f(6)+'. The test path is '+ch7_pa(['f1','f2','f3','f4','f6'])+'.'},
  {t:'Same path, other values',press:'t2',show:'path:f1,f3,f4,f6',p:'Press the other tests above the graph. <b>'+ch7_v('t2 = f1 (1, 1)')+' and '+ch7_v('t4 = f1 (3, 2)')+' take the same path, '+ch7_pa(['f1','f3','f4','f6'])+', though '+ch7_f(3)+' receives 1 from one and 2 from the other.</b>'}]),
 b:'<div id="ch7-trace"></div>',after:'ch7_trace',
 key:'Evaluate each decision with the values passed down; the test path is the list of methods called.'},

{id:'cg-minimal',s:1,t:'Call graphs',h:'Minimal test sets for Node and Edge Coverage',
 idea:'<p>With every test\'s path known (the list of methods it calls), coverage becomes the table: '+ch7_lk('requirements down the side','col:TR')+', '+ch7_lk('tests across','col:t1 col:t2 col:t3 col:t4 col:t5')+', a mark where a test tours a requirement.</p>'+
  '<p>A test set is '+ch7_tm('minimal')+' if no test can be removed without losing coverage. It is '+ch7_tm('minimum')+' if no smaller set covers everything.</p>'+
  '<p>Node Coverage: only '+ch7_v('t1','col:t1')+' reaches '+ch7_f(5)+', so '+ch7_v('t1','col:t1')+' is in every answer, and '+ch7_f(2)+' and '+ch7_f(4)+' remain. Three minimal sets follow:</p>'+
  ch7_disp(ch7_set('{t1, t5}','col:t1 col:t5')+'&emsp; '+ch7_set('{t1, t2, t3}','col:t1 col:t2 col:t3')+'&emsp; '+ch7_set('{t1, t3, t4}','col:t1 col:t3 col:t4'))+
  '<p>Only '+ch7_set('{t1, t5}','col:t1 col:t5')+' is also minimum. For Edge Coverage, only '+ch7_v('t5','col:t5')+' calls '+ch7_e('f2','f3')+' and only '+ch7_v('t1','col:t1')+' calls '+ch7_f(5)+', so <b>'+ch7_set('{t1, t5}','col:t1 col:t5')+' is the only minimal Edge Coverage set.</b> Switch the criterion, or click a test to leave it out.</p>',
 b:'<div id="ch7-mx"></div>',after:'ch7_mx',
 key:'Minimal: no test can be removed. Minimum: no smaller set exists. Edge Coverage here needs '+ch7_set('{t1, t5}')+'.'},

{id:'cg-prime',s:1,t:'Call graphs',h:'Prime paths of a call graph, and the one no test takes',
 idea:'<p>A '+ch7_tm('simple path')+' repeats no node, except that its first and last may be the same. A '+ch7_tm('prime path')+' is a simple path that is not part of any longer simple path. The stepper lists them by length, as on any graph.</p>'+
  '<p>This graph has no cycle, which gives a shortcut. A path grows at its start while its first node has an edge in, and at its end while its last node has an edge out. Only '+ch7_f(1)+' has no edge in, and only '+ch7_f(6)+' has no edge out.</p>'+
  '<p><b>So every prime path runs from '+ch7_f(1)+' to '+ch7_f(6)+'</b>: through '+ch7_f(2)+' or not, then through '+ch7_f(4)+' or '+ch7_f(5)+'.</p>'+
  ch7_disp(ch7_pa(['f1','f2','f3','f4','f6'])+'&emsp; '+ch7_pa(['f1','f2','f3','f5','f6'])+'<br>'+ch7_pa(['f1','f3','f4','f6'])+'&emsp; '+ch7_pa(['f1','f3','f5','f6']))+
  '<p>No test takes '+ch7_pa(['f1','f2','f3','f5','f6'])+', so the five tests leave one prime path untoured.</p>',
 b:'<div id="ch7-prime"></div>',after:'ch7_prime',
 key:'On an acyclic call graph, every prime path runs from a node with no edge in to a node with no edge out.'},

{id:'cg-loses',s:1,t:'Call graphs',h:'What the call graph cannot see',
 idea:'<p>Can any test take '+ch7_pa(['f1','f2','f3','f5','f6'])+'? Follow the values the path needs:</p>'+
  '<ol class="ch7-ol"><li>'+ch7_f(1)+' calls '+ch7_f(2)+': '+ch7_cl('x &lt; y')+', and '+ch7_v('a = y')+'.</li><li>'+ch7_f(2)+' calls '+ch7_f(3)+': '+ch7_V('y')+' is even, and '+ch7_v('b = 2*y')+'.</li><li>'+ch7_f(3)+' calls '+ch7_f(5)+': '+ch7_cl('2*y &le; 0')+', so '+ch7_cl('y &le; 0')+'.</li></ol>'+
  ch7_disp(ch7_v('f1 (-1, 0)','test:new')+'&ensp;takes&ensp;'+ch7_pa(['f1','f2','f3','f5','f6']))+
  '<p>The path is feasible; the five tests simply never chose such values.</p>'+
  '<p>That answer came from '+ch7_lk('the values passed between units','col:f3receives')+', not from the graph. <b>A call graph records which unit calls which, never what was passed.</b> So '+ch7_lk(ch7_v('t2')+' and '+ch7_v('t4'),'test:t2 test:t4')+' look the same on it, and '+ch7_set('{t1, t5}','test:t1 test:t5')+' runs every call without ever running this path.</p>',
 b:'<div id="ch7-lost"></div>',after:'ch7_lost',
 key:'A call graph shows who calls whom, not what is passed; covering every call does not cover every combination.'},

{id:'check-call-coverage',s:1,t:'Check · Call coverage',h:'Is Edge Coverage met?',
 q:'<p>In this call graph, a test set runs every unit, but F is only ever called from C. Which statement is right?</p>'+ch7_afSvg(),
 o:['Edge Coverage is met as well, since F was called at least once in the tests','Node Coverage holds; Edge Coverage fails, as the call D → F never runs','Neither is met, since every caller of F must run before F counts as covered','Edge Coverage is met, since D ran during the tests and D is a caller of F'],a:1,
 why:'Node Coverage asks for every unit, and every unit ran. Edge Coverage asks for every call; the edge (D, F) is a separate requirement that no test executed.',
 miss:{0:{why:'That counts a node for an edge. F running once covers the node F; the two calls into it are two edges.',tag:'nc-vs-ec'},2:{why:'That adds a condition Node Coverage never states. F is covered as a node the moment it runs, from any caller.',tag:'nc-vs-ec'},3:{why:'That treats running the caller as making the call. D ran, but on these tests it never called F, so (D, F) is not toured.',tag:'call-edge-not-run'}},
 whyNot:{0:'F once covers the node, not both edges.',2:'Node Coverage is met: every unit ran.',3:'D ran without calling F.'},
 hint:'Count the edges into F.',src:'deck 7 s03'},

{id:'stack',s:1,t:'Call graphs',h:'Where call graphs fall short: a Stack',
 idea:'<p>Call graphs miss more than values. A '+ch7_tm('module')+' is a collection of related units; a Java class is one. The units of a module need not call each other at all.</p>'+
  '<p>The figure shows a Stack class with '+ch7_U('push')+', '+ch7_U('pop')+' and '+ch7_U('isEmpty')+'. None calls another, so '+ch7_lk('the call graph has three nodes and no edges','cg')+'. <b>Edge Coverage has nothing to ask for, yet the faults sit between the calls.</b></p>'+
  '<p>Pick a call sequence. In '+ch7_v('push, push, pop, pop')+', each call works on the state the last one left: the top index and the contents. Underflow (pop on an empty stack) and overflow (push on a full one) appear only after earlier calls.</p>'+
  '<p>Testing a module like this needs sequences of calls.</p>',
 b:'<div id="ch7-stack"></div>',after:'ch7_stack',
 key:'A class may have no calls between its units: no edges to cover, while the faults sit in call sequences and state.'},

{id:'cg-hard',s:1,t:'Call graphs',h:'Calls whose target is chosen at run time',
 idea:'<p>Call graphs are also hard to draw from real code. An edge needs a known target, and two common kinds of call have none until the program runs.</p>'+
  '<p>An '+ch7_tm('indirect call')+', such as '+ch7_lk('a call through the function pointer '+ch7_V('fp'),'fp')+' in '+ch7_C+', can reach '+ch7_lk('several functions','fp-t')+'. Which one runs is decided during execution.</p>'+
  '<p>A call on an object, such as '+ch7_lk('<code>s.draw ()</code>','draw')+', runs the draw that belongs to the actual type of '+ch7_V('s')+': '+ch7_lk('Circle\'s or Square\'s','draw-t')+'.</p>'+
  '<p>The figure draws '+ch7_lk('each possible target as a dashed edge','fp-e draw-e')+'. <b>A test executes the call but takes only one of its edges, and the code alone cannot say which.</b></p>',
 b:'<div id="ch7-hard"></div>',after:'ch7_hard',
 key:'Indirect calls and calls on objects choose their target at run time, so each call has several possible edges.'},

/* ===================== 2 Data between units ===================== */
{id:'design-data-flow',s:2,t:'Data between units',h:'Data flow at the design level: three kinds of coupling',
 idea:'<p>Calls are simple connections, and tests built on them alone rarely find faults. The data flowing between units is more complex, so it is a richer source of faults. It is hard to follow for three reasons:</p>'+
  '<ul class="ch7-ol"><li>a value changes its name when it is passed: '+ch7_V('x')+' in the caller arrives as '+ch7_V('a')+';</li><li>data may be shared by reference or by value;</li><li>finding which uses a definition can reach, across units, is very difficult.</li></ul>'+
  '<p>Data crosses between units in three ways, drawn: '+ch7_tm('parameter coupling','','','cp:param')+' (values passed in calls), '+ch7_tm('shared data coupling','','','cp:shared')+' (the same object or global variable) and '+ch7_tm('external device coupling','','','cp:device')+' (the same file or other medium).</p>'+
  '<p><b>A variable defined in one unit and used in another is a '+ch7_tm('coupling variable')+'</b>, like '+ch7_V('x','','cv:x')+' in the figure.</p>',
 b:'<div id="ch7-three"></div>',after:'ch7_three',
 key:'Parameter, shared data, external device. A coupling variable is defined in one unit, used in another.'},

{id:'call-words',s:2,t:'Data between units',h:'Caller, callee, call site, and two kinds of parameter',
 idea:'<p>Data flow across one call needs five words. The figure is the standard picture: unit '+ch7_U('A','','w:caller')+' contains the call '+ch7_lk('<code>B (x)</code>','w:site')+', and unit '+ch7_U('B','','w:callee')+' begins with '+ch7_lk('<code>B (Y)</code>','w:callee')+'.</p>'+
  '<ul class="ch7-ol"><li>'+ch7_tm('Caller','caller','','w:caller')+': the unit that invokes another. Here '+ch7_U('A','','w:caller')+'.</li><li>'+ch7_tm('Callee','callee','','w:callee')+': the unit that is called. Here '+ch7_U('B','','w:callee')+'.</li><li>'+ch7_tm('Call site','call site','','w:site')+': the statement or node where the call appears. Here the line '+ch7_lk('<code>B (x)</code>','w:site')+' inside '+ch7_U('A')+'.</li><li>'+ch7_tm('Actual parameter','actual parameter','','w:actual')+': the variable in the caller. Here '+ch7_V('x','','w:actual')+'.</li><li>'+ch7_tm('Formal parameter','formal parameter','','w:formal')+': the variable in the callee that receives the value. Here '+ch7_V('Y','','w:formal')+'.</li></ul>'+
  '<p>The mapping from actual to formal parameters is the '+ch7_tm('interface')+': the value of '+ch7_V('x','','w:actual')+' is assigned to '+ch7_V('Y','','w:formal')+'. <b>Pairing every def with every use across two units would cost far too much, so integration testing looks only at the interface.</b></p>',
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
 idea:'<p>At the interface, where the actual parameter\'s value is handed to the formal parameter, two kinds of node are enough: the last definitions before a call or a return, and the first uses after it.</p>'+
  '<p>A '+ch7_tm('last-def')+' is a node that defines a variable '+ch7_V('x')+' and has a '+ch7_tm('def-clear')+' path (no other definition of '+ch7_V('x')+' on the way) from that node, through a call site, to a use in the other unit.</p>'+
  '<p>Example 1 has a caller '+ch7_U('F')+' and a callee '+ch7_U('G')+'. Going in, <b>'+ch7_lk('<code>x = 14</code>','ex1:x14')+' is a last-def</b>: its value reaches '+ch7_lk('the call <code>y = G (x)</code>','ex1:call')+' unchanged and '+ch7_lk('enters '+ch7_U('G')+' as '+ch7_V('a'),'ex1:in')+'. Coming back, '+ch7_lk('<code>b = 42</code>','ex1:b42')+' is a last-def: it reaches '+ch7_lk('<code>return (b)</code>','ex1:ret')+' and '+ch7_lk('travels back to '+ch7_U('F'),'ex1:back')+'.</p>'+
  '<p>So a value can cross either way: into the callee as a parameter or shared variable, or back to the caller as a return value.</p>',
 b:'<div id="ch7-ex1"></div>',after:'ch7_ex1',
 key:'Last-def: a def with a def-clear path through the call site to a use in the other unit, going in or coming back.'},

{id:'first-use',s:3,t:'Last-defs and first-uses',h:'First-uses: the uses a value reaches first',
 idea:'<p>A '+ch7_tm('first-use')+' is a node that uses a variable '+ch7_V('y')+' and is reached by a path that is def-clear and '+ch7_tm('use-clear')+': no node in between defines or uses '+ch7_V('y')+'. The path starts at the call site in the caller, or at the callee\'s entry.</p>'+
  '<p>Example 1 has two first-uses, marked in the figure:</p>'+
  '<ul class="ch7-ol"><li>In '+ch7_U('G')+', '+ch7_lk('<code>print (a)</code>','ex1:printa')+' is the first statement to read '+ch7_V('a')+' after the entry.</li><li>In '+ch7_U('F')+', '+ch7_lk('<code>print (y)</code>','ex1:printy')+' is the first statement to read the returned value.</li></ul>'+
  '<p><b>The assignment '+ch7_lk('<code>y = G (x)</code>','ex1:call')+' is part of the '+ch7_tm('transfer')+', not a use.</b> If the result is not assigned, as in <code>print (G (x))</code>, an implicit assignment is assumed, and the print is the first-use.</p>',
 b:'<div id="ch7-ex1b"></div>',after:'ch7_ex1b',
 key:'First-use: reached def-clear and use-clear from the call site or the entry. The assignment of a returned value is the transfer, not a use.'},

{id:'example-2',s:3,t:'Last-defs and first-uses',h:'Finding last-defs and first-uses on two graphs',
 idea:ch7_beats([
  {t:'Two partial CFGs',show:'node:4 node:10 call',p:'Example 2 applies both definitions to two partial CFGs. The caller sets '+ch7_V('x')+' and calls <code>B (x)</code> at node '+ch7_nd(4)+'. '+ch7_U('B')+' receives the value as its formal parameter '+ch7_V('y')+' at node '+ch7_nd(10)+'.'},
  {t:'Node 1 is not a last-def',show:'node:1 edge:1,2 node:2',p:'Last-defs: follow each def of '+ch7_V('x')+' forward to the call site. From node '+ch7_nd(1)+', every path goes through node '+ch7_nd(2)+', which sets '+ch7_V('x')+' again.'},
  {t:'Nodes 2 and 3 are last-defs',show:'node:2 node:3 edge:2,4 edge:3,4 node:4',p:'Nodes '+ch7_nd(2)+' and '+ch7_nd(3)+' each reach node '+ch7_nd(4)+' def-clear, so both are last-defs.'},
  {t:'First-uses: 11 and 12',show:'node:10 edge:10,11 edge:10,12 node:11 node:12',p:'First-uses: follow each path from node '+ch7_nd(10)+' to the first node that uses '+ch7_V('y')+'. Nodes '+ch7_nd(11)+' and '+ch7_nd(12)+' are reached with nothing in between.'},
  {t:'Node 13 is not a first-use',show:'node:13 edge:11,13 edge:12,13 sum',p:'Node '+ch7_nd(13)+' always comes after '+ch7_nd(11)+' or '+ch7_nd(12)+', which use '+ch7_V('y')+' first.'+
    ch7_disp('<b>Last-defs = '+ch7_set('{2, 3}','node:2 node:3')+'&emsp;First-uses = '+ch7_set('{11, 12}','node:11 node:12')+'</b>')+'<p>Click a node to see its check.</p>'}]),
 b:'<div id="ch7-ex2"></div>',after:'ch7_ex2',
 key:'Follow each def forward to the call site; follow each path from the entry to the first node that uses the formal.'},

{id:'coupling-pairs',s:3,t:'Last-defs and first-uses',h:'Coupling du-pairs: every last-def with every first-use',
 idea:'<p>A '+ch7_tm('coupling du-pair')+' joins a last-def to a first-use of the same value, one on each side of an interface. A path from the last-def to the first-use is a '+ch7_tm('coupling du-path')+'.</p>'+
  '<p>A pair is written as two triples of unit, variable and line, the last-def first:</p>'+
  ch7_disp(ch7_pr('(caller, x, line) → (callee, y, line)'))+
  '<p><b>Each last-def pairs with each first-use it reaches.</b> In Example 2, drawn again here (the caller sets '+ch7_V('x')+' and calls '+ch7_U('B')+' at node '+ch7_nd(4)+'; last-defs 2 and 3, first-uses 11 and 12), that is '+ch7_v('2 × 2 = 4')+' pairs, '+ch7_lk('listed with their paths','col:Couplingdu-pairinExample2 col:Couplingdu-path')+', from '+ch7_pr('(caller, x, 2) → (B, y, 11)','row:1')+' to '+ch7_pr('(caller, x, 3) → (B, y, 12)','row:4')+'.</p>'+
  '<p>Example 1, the '+ch7_U('F')+' and '+ch7_U('G')+' code from the first-use slide, gives two pairs at one call site: <code>x = 14</code> into <code>print (a)</code>, and <code>b = 42</code> back into <code>print (y)</code>.</p>',
 b:'<div id="ch7-ex2p"></div><table class="plain ch7-tab nt-tab"><tr><th>#</th><th>Coupling du-pair in Example 2</th><th>Coupling du-path</th></tr>'+
   [['1','(caller, x, 2) → (B, y, 11)',[2,4,10,11]],['2','(caller, x, 2) → (B, y, 12)',[2,4,10,12]],['3','(caller, x, 3) → (B, y, 11)',[3,4,10,11]],['4','(caller, x, 3) → (B, y, 12)',[3,4,10,12]]]
   .map(function(r){return '<tr><td>'+r[0]+'</td><td>'+ch7_pr(r[1])+'</td><td>'+ch7_pa(r[2])+'</td></tr>'}).join('')+'</table>'+
  '<p class="muted ch7-cap">Each path runs from a last-def, through the call site 4 and the entry 10, to a first-use.</p>',
 after:'ch7_ex2p',
 key:'A coupling du-pair is '+ch7_pr('(unit, variable, line) → (unit, variable, line)')+': each last-def with each first-use it reaches.'},

{id:'coupling-criteria',s:3,t:'Last-defs and first-uses',h:'The three coupling criteria',
 idea:'<p>The unit-level data flow criteria (All-Defs, All-Uses, All-du-Paths) now apply to coupling du-paths. The quantifiers carry the meaning:</p>'+
  '<ul class="ch7-ol"><li>'+ch7_tm('All-Coupling-Def','','','row:All-Coupling-Def')+': a path from <em>every</em> last-def to <em>at least one</em> first-use.</li><li>'+ch7_tm('All-Coupling-Use','','','row:All-Coupling-Use')+': a path from <em>every</em> last-def to <em>every</em> first-use.</li><li>'+ch7_tm('All-Coupling-du-Paths','','','row:All-Coupling-du-Paths')+': <em>every</em> simple path from every last-def to every first-use. '+ch7_tm('Sidetrips','sidetrip')+', which leave the path and come back to the node they left, are allowed.</li></ul>'+
  '<p>The table works each one on Example 2, the caller and callee '+ch7_U('B')+' drawn here. A run carries one last-def into the call and takes one branch of '+ch7_U('B')+', so <b>one run tours exactly one pair</b>: '+ch7_lk('All-Coupling-Def needs two runs','cell:All-Coupling-Def,Runs')+', '+ch7_lk('All-Coupling-Use four','cell:All-Coupling-Use,Runs')+'.</p>',
 b:'<div id="ch7-ex2c"></div><table class="plain ch7-tab nt-tab"><tr><th>Criterion</th><th>TR in Example 2</th><th>Runs</th></tr>'+
   '<tr><td>All-Coupling-Def</td><td>'+ch7_pr('2 → 11 or 12')+'; '+ch7_pr('3 → 11 or 12')+'</td><td>2</td></tr>'+
   '<tr><td>All-Coupling-Use</td><td>'+ch7_pr('2 → 11')+', '+ch7_pr('2 → 12')+', '+ch7_pr('3 → 11')+', '+ch7_pr('3 → 12')+'</td><td>4</td></tr>'+
   '<tr><td>All-Coupling-du-Paths</td><td>'+ch7_pa([2,4,10,11])+', '+ch7_pa([2,4,10,12])+', '+ch7_pa([3,4,10,11])+', '+ch7_pa([3,4,10,12])+'</td><td>4</td></tr></table>'+
  '<p class="muted ch7-cap">Each pair here has one simple path, so the last two rows ask for the same runs.</p>',
 after:'ch7_ex2c',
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
 idea:'<p>The listing is Quadratic, a whole program. '+ch7_U('main')+' reads three integer coefficients and calls '+ch7_U('Root')+', which computes the roots of the quadratic equation. The call is at '+ch7_lk('line 34','ln:34')+':</p>'+
  ch7_disp(ch7_lk('34&ensp;<code>ok = Root (X, Y, Z);</code>','ln:34')+'&emsp;'+ch7_to('X, Y, Z','A, B, C','ln:34'))+
  '<p>Before it, each actual parameter is set on one of three branches: '+ch7_lk('from the command line (lines 16 to 18)','ln:16 ln:17 ln:18')+', '+ch7_lk('by the fallback values in the catch block (23 to 25)','ln:23 ln:24 ln:25')+', or '+ch7_lk('by the defaults (30 to 32)','ln:30 ln:31 ln:32')+'. Each reaches '+ch7_lk('line 34','ln:34')+' def-clear, so <b>'+ch7_V('X')+', '+ch7_V('Y')+' and '+ch7_V('Z')+' have three last-defs each.</b></p>'+
  '<p>In '+ch7_U('Root')+', '+ch7_lk('line 47','ln:47')+' computes '+ch7_V('D')+' from '+ch7_V('A')+', '+ch7_V('B')+' and '+ch7_V('C')+': the first-use of all three. Three variables with three last-defs give nine pairs, such as:</p>'+
  ch7_disp(ch7_pr('(main(), X, 16) → (Root(), A, 47)','ln:16 ln:47')),
 b:'<div id="ch7-quad"></div>',after:'ch7_quad',
 key:ch7_V('X')+', '+ch7_V('Y')+', '+ch7_V('Z')+': last-defs 16 to 18, 23 to 25, 30 to 32; first-use line 47. Nine pairs.'},

{id:'quadratic-shared-return',s:4,t:'Quadratic',h:'Quadratic: shared variables and the return value',
 idea:'<p>The same program has the other two kinds of coupling.</p>'+
  '<p><i>Shared data.</i> '+ch7_V('Root1')+' and '+ch7_V('Root2')+' are '+ch7_lk('class variables','ln:6')+', visible to both methods. '+ch7_U('Root')+' defines them at '+ch7_lk('lines 53 and 54','ln:53 ln:54')+', and '+ch7_U('main')+' first uses them at '+ch7_lk('line 37','ln:37')+', when it prints the roots.</p>'+
  '<p><i>The return value.</i> '+ch7_U('Root')+'\'s local '+ch7_V('Result')+' is set to false at line 50 or to true at line 55, then returned: two last-defs. '+ch7_lk('Line 34','ln:34')+' assigns the value to '+ch7_V('ok')+', which is the transfer, so the first-use is the test at '+ch7_lk('line 35','ln:35')+'.</p>'+
  ch7_disp(ch7_pr('(Root(), Result, 50) → (main(), ok, 35)'))+
  '<p><b>Nine parameter pairs, two shared, two returned: 13 coupling du-pairs.</b> Pick each group in the select.</p>',
 b:'<div id="ch7-quad2"></div>',after:'ch7_quad2',
 key:ch7_V('Root1')+', '+ch7_V('Root2')+': '+ch7_pr('53, 54 → 37')+'. '+ch7_V('Result')+': '+ch7_pr('50, 55 → ok at 35')+'. 13 pairs in all.'},

{id:'coupling-cautions',s:4,t:'Quadratic',h:'Four rules that keep the pairs useful',
 idea:'<p>Four rules keep the list of coupling du-pairs finite and worth testing.</p>'+
  '<ol class="ch7-ol"><li>'+ch7_lk('Only variables the callee defines or uses count.','row:Onlywhatthecalleetouches')+' A last-def with no first-use gives nothing to test.</li><li>'+ch7_lk('Class and instance variables get default values','row:Implicitinitialization')+' in Java and '+ch7_C+'. Model those implicit definitions at the start of a unit such as '+ch7_U('main')+' or a constructor.</li><li><b>'+ch7_tm('No transitive pairs.','transitive pair','','row:Notransitivepairs')+'</b> If '+ch7_U('A')+' calls '+ch7_U('B')+' and '+ch7_U('B')+' calls '+ch7_U('C')+', '+ch7_U('A')+'\'s last-defs are not paired with '+ch7_U('C')+'\'s first-uses; that analysis costs too much for its value.</li><li>'+ch7_lk('An array is one variable.','row:Arraysasawhole')+' Tracking single elements is undecidable in general, so a use of one element is a use of the array.</li></ol>'+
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
 idea:ch7_beats([
  {t:'Two methods, one call site',show:'ln:12',p:'Now the whole procedure on one exercise. The code holds two methods: '+ch7_lk('<code>trash (int x)</code> on lines 1 to 14','ln:1')+' and '+ch7_lk('<code>takeOut (int a, int b)</code> on lines 15 to 25','ln:15')+'. '+ch7_U('trash')+' computes '+ch7_V('m')+' and '+ch7_V('n')+' from '+ch7_V('x')+', passes them to '+ch7_U('takeOut')+', and prints the value it gets back.'+
    ch7_disp(ch7_lk('12&ensp;<code>int o = takeOut (m, n);</code>','ln:12'))+'<p><b>'+ch7_lk('Line 12','ln:12')+' is the only call site</b>: '+ch7_V('m')+' goes in as '+ch7_V('a')+', '+ch7_V('n')+' as '+ch7_V('b')+', and '+ch7_V('e')+' comes back as '+ch7_V('o')+'.</p>'},
  {t:'Nodes of trash',build:'node:1 node:5 node:6 node:7 node:8 node:9 node:11 node:12 node:13',show:'ln:1 ln:5 ln:6 ln:7 ln:8 ln:9 ln:11 ln:12 ln:13',p:'Last-defs and first-uses are found on each method\'s CFG, so draw those first, with the line numbers as node ids. In '+ch7_U('trash')+', one node per line that does work: '+ch7_nd(1)+' is the entry, where '+ch7_V('x')+' gets its value; then '+ch7_nd(5)+', '+ch7_nd(6)+', '+ch7_nd(7)+', '+ch7_nd(8)+', '+ch7_nd(9)+', '+ch7_nd(11)+', '+ch7_nd(12)+' and '+ch7_nd(13)+'. Lines that only open or close a block, declare a variable or say else get no node.'},
  {t:'Edges of trash',build:'edge:1,5 edge:5,6 edge:6,7 edge:7,8 edge:6,8 edge:8,9 edge:8,11 edge:9,12 edge:11,12 edge:12,13',show:'ln:6 ln:8 edge:6,7 edge:7,8 edge:6,8 edge:8,9 edge:8,11',p:'Lines in a row join up: '+ch7_pa([1,5,6])+'. The if at '+ch7_nd(6)+' has no else: '+ch7_pa([6,7,8])+' when '+ch7_cl('x &gt; 0')+', and '+ch7_pa([6,8])+' straight when '+ch7_cl('x &le; 0')+'. The if-else at '+ch7_nd(8)+' splits into '+ch7_nd(9)+' and '+ch7_nd(11)+', and both join at the call site '+ch7_nd(12)+'; then '+ch7_pa([12,13])+'.'},
  {t:'The CFG of takeOut',build:'node:15 node:19 node:20 node:21 node:23 node:24 edge:15,19 edge:19,20 edge:20,21 edge:20,23 edge:21,24 edge:23,24',show:'ln:15 ln:19 ln:20 ln:21 ln:23 ln:24',p:'In '+ch7_U('takeOut')+', '+ch7_nd(15)+' is the entry, where '+ch7_V('a')+' and '+ch7_V('b')+' receive their values; then '+ch7_nd(19)+', '+ch7_nd(20)+', '+ch7_nd(21)+', '+ch7_nd(23)+' and '+ch7_nd(24)+'. The edges run '+ch7_pa([15,19,20])+'; the if-else at '+ch7_nd(20)+' splits into '+ch7_nd(21)+' and '+ch7_nd(23)+', and both reach the return at '+ch7_nd(24)+'. Both CFGs are done.'}]),
 b:'<div id="ch7-tcfg0"></div>',after:'ch7_tcfg0',
 key:'One call site, line 12: '+ch7_to('m','a')+' and '+ch7_to('n','b')+' go in; '+ch7_V('e')+' comes back as '+ch7_V('o')+'. Nodes are named by their line numbers.'},

{id:'trash-pairs',s:5,t:'trash and takeOut',h:'Last-defs and first-uses in trash and takeOut',
 idea:ch7_beats([
  {t:'m goes in as a',press:'m → a',show:'node:5 node:7 node:19',p:'With both CFGs drawn, follow each coupling variable across the call; the buttons above the graphs pick one. '+ch7_V('m')+' is set at '+ch7_nd(5)+' and at '+ch7_nd(7)+'. When '+ch7_cl('x &le; 0')+', line 7 is skipped and the 0 from line 5 reaches the call, so both are last-defs. '+ch7_V('a')+' is first used at '+ch7_nd(19)+', <code>d = 42*a</code>.'},
  {t:'n goes in as b',press:'n → b',show:'node:9 node:11 node:21 node:23',p:ch7_V('n')+' is set at '+ch7_nd(9)+' or at '+ch7_nd(11)+': two last-defs. '+ch7_V('b')+' is not read at '+ch7_nd(19)+' or '+ch7_nd(20)+', so its first-uses are '+ch7_nd(21)+' and '+ch7_nd(23)+'.'},
  {t:'e comes back as o',press:'e → o',show:'node:21 node:23 node:12 node:13',p:ch7_V('e')+' is set at '+ch7_nd(21)+' or at '+ch7_nd(23)+' before <code>return (e)</code>. It lands in '+ch7_V('o')+' at '+ch7_nd(12)+', the transfer, and is first used at '+ch7_nd(13)+'.'},
  {t:'Count the pairs',p:'Each last-def pairs with each first-use of the same value: 2 for '+ch7_V('m')+', 4 for '+ch7_V('n')+', 2 for '+ch7_V('e')+'.'+ch7_disp('<b>'+ch7_v('2 + 4 + 2 = 8')+' coupling du-pairs</b>')}]),
 b:'<div id="ch7-tcfg"></div>',after:'ch7_tcfg',
 key:ch7_V('m')+': '+ch7_pr('5, 7 → a at 19')+'. '+ch7_V('n')+': '+ch7_pr('9, 11 → b at 21, 23')+'. '+ch7_V('e')+': '+ch7_pr('21, 23 → o at 13')+'. Eight pairs.'},

{id:'trash-trace',s:5,t:'trash and takeOut',h:'Running the pairs: which input tours which pair',
 idea:'<p>A coupling du-pair is toured when one run executes its last-def, passes the call and reaches its first-use. '+ch7_U('trash')+' has one input, '+ch7_V('x')+', so a test is one value of '+ch7_V('x')+'.</p>'+
  '<p>The panel runs the code for three values:</p>'+
  ch7_disp(ch7_v('x = 0 → (m, n) = (0, 0)')+', '+ch7_U('takeOut')+' runs line 23<br>'+ch7_v('x = 4 → (m, n) = (4, 16)')+', line 21<br>'+ch7_v('x = 6 → (m, n) = (4, 12)')+', line 21')+
  '<p>Each run tours three pairs, one each for '+ch7_V('m')+', '+ch7_V('n')+' and '+ch7_V('e')+'. <b>Together the three runs tour seven of the eight pairs</b>; '+ch7_lk('one row of the table stays empty','pair:n9-23')+'.</p>',
 b:'<div id="ch7-run"></div>',after:'ch7_run',
 key:ch7_v('x = 0, 4, 6')+' give '+ch7_v('(m, n) = (0, 0), (4, 16), (4, 12)')+' and tour 7 of the 8 pairs.'},

{id:'trash-infeasible',s:5,t:'trash and takeOut',h:'The pair no input can reach',
 idea:'<p>The empty row is '+ch7_pr('(trash(), n, 9) → (takeOut(), b, 23)')+'. One run would have to set '+ch7_V('n')+' at line 9 and then use '+ch7_V('b')+' at line 23. Follow the values:</p>'+
  '<ol class="ch7-ol"><li>Line 9 runs only when '+ch7_cl('x &gt; 5')+'.</li><li>Then '+ch7_cl('x &gt; 0')+' as well, so line 7 has set '+ch7_v('m = 4')+'.</li><li>'+ch7_U('takeOut')+' receives '+ch7_v('a = 4')+', so '+ch7_cl('a &gt; 0')+' holds and line 21 runs, never 23.</li></ol>'+
  '<p>'+ch7_lk('The table','row:6 row:8')+' runs the code for '+ch7_V('x')+' from -1 to 8 and agrees. <b>The pair is '+ch7_tm('infeasible')+': it exists in the graphs, but no input executes it.</b></p>'+
  '<p>So '+ch7_v('x = 0, 4 and 6')+', one value from each range of '+ch7_V('x')+' (0 or less, 1 to 5, above 5), satisfy '+ch7_tm('All-Coupling-Use')+', with the infeasible pair named and its reason given.</p>',
 b:'<div id="ch7-strip"></div>',after:'ch7_strip',
 key:ch7_pr('(trash(), n, 9) → (takeOut(), b, 23)')+' is infeasible: '+ch7_cl('x &gt; 5')+' forces '+ch7_v('m = 4')+', so '+ch7_cl('a &gt; 0')+'. '+ch7_v('x = 0, 4, 6')+' meet All-Coupling-Use.'},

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
  '<p>The figure shows an '+ch7_tm('inheritance hierarchy')+': '+ch7_K('C','cls:C')+' and '+ch7_K('D','cls:D')+' inherit from '+ch7_K('B','cls:B')+', and '+ch7_K('B','cls:B')+' from '+ch7_K('A','cls:A')+'. '+ch7_lk('Its edges','ext')+' say which class extends which; they are not execution. A class cannot run on its own, so coverage first needs '+ch7_lk('objects, at least one per class','obj')+'.</p>'+
  '<p>For data flow, the defining and using units may sit in different call hierarchies. With inheritance, a def in one unit can reach uses in any class of the hierarchy. <b>With '+ch7_tm('dynamic binding')+', the same location can reach different uses, depending on the type of the object at run time.</b> The same location can also have different defs and uses at different points in the run.</p>',
 b:'<div id="ch7-inh"></div>',after:'ch7_inh',
 key:'Hierarchy edges are not execution. A def can reach uses in any class of the hierarchy; dynamic binding changes which use runs.'},

{id:'finish',s:6,t:'Finish',finish:true}
);
