/* SWE 326 Chapter 12: Logic coverage for source code (deck 12, a placeholder whose s02 gives the procedure; book 8.1.6
   and all of 8.3). Plan: STORY.md. Figures: the Thermostat trace panel (test-logic twin), step players that solve a row
   for inputs, and one-offs in widgets.js (refining rows into values, the duplicate-row table, the code pointer, the
   clause-labelled predicate, reachability toggles, the transformation figure). Values: _verify/keys.js. Ids are stable. */
var LESSON={name:'Logic coverage for source code: from the truth values you need to the inputs you type',
  sections:['Start','Satisfying values','Predicates from code','Reachability and dTemp','PC and CC on Thermostat',
    'CACC on Thermostat','Transformation and side effects'],
  keyPoints:[
   'The procedure: extract the predicates, abbreviate the clauses, apply the criterion to get the rows you need, then find inputs for each row and drop rows that contradict reachability.',
   'The criteria are the easy part. The hard part is reaching the decision (reachability, the prefix values) and controlling internal variables, which must be expressed through inputs.',
   'Thermostat, lines 28 to 30: p = (a ∨ (b ∧ c)) ∧ d. Reachability: 28 to 30 True; 34 needs p; the else needs ¬p = ¬d ∨ (¬a ∧ (¬b ∨ ¬c)).',
   'dTemp is an internal variable: control it through the program state (setSetting, setPeriod, setDay), never by editing the method.',
   'Solve for inputs: write the row, write each clause as an inequality with the fixed values substituted, pick a value, recheck every clause. Clauses a and c share curTemp and thresholdDiff.',
   'Thermostat CACC: p<sub>a</sub> = (¬b ∨ ¬c) ∧ d, p<sub>b</sub> = ¬a ∧ c ∧ d, p<sub>c</sub> = ¬a ∧ b ∧ d, p<sub>d</sub> = a ∨ (b ∧ c); eight rows, two duplicates, six tests.',
   'Rewriting multi-clause predicates into nested ifs does not give ACC: PC on the rewrite and CACC on the original pick different rows, and neither subsumes the other.',
   'A clause with a side effect on another clause (A &amp;&amp; (B || A), B changes A) cannot be controlled: ask the programmer; here A alone is equivalent.'],
  reading:'Introduction to Software Testing, 2nd edition: sections 8.1.6 and 8.3'};

function ch12_esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function ch12_tab(head,rows,cls){return '<table class="plain ch12-tab'+(cls?' '+cls:'')+'">'+(head?'<tr>'+head.map(function(h){return '<th>'+h+'</th>'}).join('')+'</tr>':'')+
  rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</table>'}
function ch12_cap(t){return '<p class="muted ch12-cap">'+t+'</p>'}
/* one short display line (or a few lines) of notation, set apart from the prose */
function ch12_eq(t){return '<p class="ch12-eq">'+t+'</p>'}
function ch12_ol(items){return '<ol class="ch12-ol">'+items.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ol>'}
/* a two-column list: symbol, then its plain words */
function ch12_sym(items){return '<ul class="ch12-sym">'+items.map(function(x){return '<li><b>'+x[0]+'</b><span>'+x[1]+'</span></li>'}).join('')+'</ul>'}
/* a code listing with the book's line numbers in a gutter; hl lists the lines to mark */
function ch12_code(lines,first,hl){hl=hl||[];return '<pre class="code ch12-pre">'+lines.map(function(l,k){var n=first==null?null:first+k;
  return '<span class="ch12-l'+(n!=null&&hl.indexOf(n)>=0?' on':'')+'">'+(n!=null?'<span class="ch12-n">'+n+'</span>':'')+ch12_esc(l)+'</span>'}).join('')+'</pre>'}
var ch12_TH=['   // Decide whether to turn the heater on, and for how long.','   public boolean turnHeaterOn (ProgrammedSettings pSet)','   {',
'      int dTemp = pSet.getSetting (period, day);','',
'      if (((curTemp < dTemp - thresholdDiff) ||','           (override && curTemp < overTemp - thresholdDiff)) &&','           (timeSinceLastRun > minLag))',
'      { // Turn on the heater','         // How long? Assume 1 minute per degree (Fahrenheit)','         int timeNeeded = curTemp - dTemp;','         if (override)',
'            timeNeeded = curTemp - overTemp;','         setRunTime (timeNeeded);','         setHeaterOn (true);','         return (true);','      }','      else','      {',
'         setHeaterOn (false);','         return (false);','      }','   } // End turnHeaterOn'];

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 326 · Chapter 12',h:'Logic coverage for source code: from the truth values you need to the inputs you type',hero:true,
 idea:'<p>The last chapter ended with truth values: "clause a true, b false, and p must flip". A program cannot be handed a truth value. It is handed inputs, a temperature or a list of words, and it works out the clause values for itself.</p>'+
  '<p>This chapter closes that gap. It turns the rows a criterion asks for into <b>inputs you can type</b>, first on a small predicate and then on a real method from a household thermostat.</p>'+
  '<p>Two obstacles appear on the way: getting execution to the decision at all, and controlling variables the test cannot set. Every step the written exam asks for is done here in full.</p>',
 b:ch12_tab(['Section','What you will be able to do'],[
   ['Satisfying values','Turn a row of truth values into values for program variables'],
   ['Predicates from code','Find the predicates of a method and give each clause a letter'],
   ['Reachability and dTemp','Write each predicate\'s reachability condition; control an internal variable'],
   ['PC and CC on Thermostat','Solve a row for inputs and state the expected result'],
   ['CACC on Thermostat','Derive the CACC rows, drop duplicates and give six concrete tests'],
   ['Transformation and side effects','Explain why nested ifs do not give ACC, and why side effects defeat control']]),
 key:'A criterion gives rows; a test needs inputs. Solve each row for inputs, and mind reachability and internal variables.'},

{id:'four-steps',s:0,t:'The procedure',h:'Four steps from a program to its logic tests',
 idea:'<p>Logic coverage of code follows one procedure, done in the same order every time. The figure on the right lists its four steps, with what you write down at each.</p>'+
  '<p>Steps 1 to 3 repeat the last chapter: find each decision\'s predicate, give each clause a letter, and list the rows the criterion needs.</p>'+
  '<p><b>Step 4 is new: find program inputs that produce each row.</b> Some rows can never happen, because they contradict the condition for reaching the decision. Those rows are dropped.</p>'+
  '<p>The rest of the chapter does each step on real code.</p>',
 b:'<ol class="ch12-flow">'+
   '<li><b>Extract the predicates</b><span>from every if, switch and loop condition, by line number</span><code>lines 28 to 30, line 34</code></li>'+
   '<li><b>Abbreviate the clauses</b><span>one letter per clause</span><code>a: curTemp &lt; dTemp − thresholdDiff</code></li>'+
   '<li><b>Apply the criterion</b><span>PC, CC, GACC, CACC or RACC: the rows it needs</span><code>T t f t</code></li>'+
   '<li><b>Find inputs for each row</b><span>and the expected result; drop rows no input can produce</span><code>curTemp = 63, overTemp = 65, ...</code></li></ol>'+
  ch12_cap('The examples on the right come from the thermostat method worked later; they are illustrations, not to memorise.'),
 key:'Extract predicates, abbreviate clauses, get the rows the criterion needs, then find inputs for each row.'},

/* ===================== 1 Satisfying values (8.1.6) ===================== */
{id:'pc-values',s:1,t:'Satisfying values',h:'A row of truth values becomes values for program variables',
 idea:'<p>Start small. The predicate below has three clauses, and each clause stands for a piece of Java:</p>'+
  ch12_eq('p = (a ∨ b) ∧ c')+
  ch12_sym([['a','x &lt; y, two int variables compared'],['b','done, a boolean variable'],['c','list.contains(str), a list and a string']])+
  '<p>Predicate coverage needs p true once and false once, say the rows t t t and t t f. Each row is then <i>refined</i>: <b>you choose values for x, y, done, list and str that give every clause the row\'s value</b>. The table on the right does it; choose a test to see each clause worked out.</p>'+
  '<p>Clause a is true in both tests, from 3 &lt; 5 and from 0 &lt; 7. A clause value is a condition, and any values that meet it will do.</p>',
 b:'<div id="ch12-p816"></div>',after:'ch12_p816',
 key:'Refine each row into variable values; the same clause value can come from many values.'},

{id:'acc-values',s:1,t:'Satisfying values',h:'Active clause rows come from the determination conditions',
 idea:'<p>The active clause criteria fix the minor clauses as well. For each major clause, the last chapter\'s XOR method gives the condition under which it determines p:</p>'+
  ch12_eq('p<sub>a</sub> = ¬b ∧ c    p<sub>b</sub> = ¬a ∧ c    p<sub>c</sub> = a ∨ b')+
  '<p>GACC asks for each clause true and false while its condition holds: six requirements, listed on the right. The major clause\'s value is in capitals; the minor clauses come from the formulas. For a = T, p<sub>a</sub> needs b false and c true: T f t.</p>'+
  '<p>Row is that assignment\'s line in the truth table, counted from row 1 = TTT down to row 8 = FFF, so T F T is row 3. <b>Six requirements land on only four rows, so four tests do</b>: rows 3, 5, 6, 7.</p>',
 b:'<div id="ch12-req"></div>',after:'ch12_req',
 key:'(a ∨ b) ∧ c: six GACC requirements, two duplicates, four tests (rows 3, 5, 6, 7).'},

{id:'infeasible-racc',s:1,t:'Satisfying values',h:'When the program rules out rows, RACC can fail where CACC still works',
 idea:'<p>For clause c the three flavours differ. The rows where c determines p are 1, 3, 5 (c true) and 2, 4, 6 (c false). GACC and CACC accept any pair of a true row with a false row: 3 × 3 = 9 pairs. RACC keeps only the pairs whose minor clauses match:</p>'+
  ch12_eq('RACC for c: (1, 2)  (3, 4)  (5, 6)')+
  '<p>Now suppose the program\'s meaning rules out rows 2, 3 and 6: no inputs can produce them. They are struck on the right. Every RACC pair uses a struck row, so <b>RACC for c is infeasible, while the CACC pairs (1, 4) and (5, 4) remain</b>.</p>'+
  '<p>RACC is also not known to find more faults than CACC. CACC is usually the practical choice, and the one used from here on.</p>',
 b:'<div id="ch12-inf"></div>',after:'ch12_inf',
 key:'Infeasible rows can make RACC impossible while CACC still works; CACC is usually the practical choice.'},

/* ===================== 2 Predicates from code (8.3 intro) ===================== */
{id:'getting-there',s:2,t:'Predicates from code',h:'In programs, the hard part is getting there',
 idea:'<p>In a program, predicates come from decisions: if and switch statements and the conditions of for, while and do-until loops. Most have a single clause, and with one clause every criterion collapses to predicate coverage.</p>'+
  '<p>So choosing truth values is rarely the problem. <b>Getting the test to the decision, with the right values there, is.</b> Two obstacles stand in the way:</p>'+
  ch12_ol(['<i>Reachability</i>: the run must first arrive at the decision.','<i>Internal variables</i>: a clause may read a variable local to the method, which no test can set. It must be traced back to the inputs, right to left along the chain on the right.'])+
  '<p>The second is undecidable in general, so logic coverage of code is mostly a unit-testing tool.</p>',
 b:'<div id="ch12-chain"></div>',after:'ch12_chain',
 key:'Two obstacles: reachability (values that reach the decision) and internal variables (values the test cannot set directly).'},

{id:'thermostat-code',s:2,t:'Predicates from code',h:'Thermostat: find the predicates',
 idea:'<p>The running example is turnHeaterOn(), listed on the right. It belongs to class Thermostat, part of a household programmable thermostat, and decides whether to switch the heater on and for how long.</p>'+
  '<p>It reads the class\'s fields (curTemp, thresholdDiff, override, overTemp, timeSinceLastRun, minLag, period, day), each set before the call by a setter method. Its one parameter, pSet, holds the temperatures the user has programmed.</p>'+
  '<p>Step 1 lists each decision\'s predicate by line number. <b>There are two: lines 28 to 30, and line 34.</b> The else on line 40 has none of its own; it runs when lines 28 to 30 are false.</p>'+
  '<p>Press each label to light its lines.</p>',
 b:'<div id="ch12-lines"></div>',after:'ch12_lines',
 key:'Thermostat has two predicates: lines 28 to 30 and line 34. The else (line 40) has none.'},

{id:'abbreviate',s:2,t:'Predicates from code',h:'Thermostat: abbreviate the clauses',
 idea:'<p>The predicate on lines 28 to 30 has four clauses and seven variables: curTemp, dTemp, thresholdDiff, override, overTemp, timeSinceLastRun and minLag. Step 2 gives each clause a letter, marked on the code at the right:</p>'+
  ch12_sym([['a','the room is colder than the programmed temperature, by more than the threshold'],['b','a person has typed in an override temperature'],['c','the room is colder than that override temperature, by more than the threshold'],['d','the heater has rested longer than the minimum lag']])+
  '<p>With the letters, the two predicates read:</p>'+
  ch12_eq('lines 28 to 30:  p = (a ∨ (b ∧ c)) ∧ d<br>line 34:        b')+
  '<p><b>curTemp and thresholdDiff appear in both a and c</b>, which will matter when values are chosen.</p>',
 b:'<div id="ch12-abc"></div>',after:'ch12_abc',
 key:'a: curTemp < dTemp − thresholdDiff, b: override, c: curTemp < overTemp − thresholdDiff, d: timeSinceLastRun > minLag.'},

/* ===================== 3 Reachability and dTemp ===================== */
{id:'reachability',s:3,t:'Reachability and dTemp',h:'Reachability: the condition for arriving at each decision',
 idea:'<p>Before choosing values, write each predicate\'s <i>reachability condition</i>: the condition, over the clauses, that a run must meet to arrive at that line. Inputs that meet it are the test\'s <i>prefix values</i>: the part of a test that gets the run there.</p>'+
  '<p>For turnHeaterOn(), with p the predicate on lines 28 to 30:</p>'+
  ch12_eq('28 to 30:   True<br>34:         p = (a ∨ (b ∧ c)) ∧ d<br>40 (else):  ¬p = ¬d ∨ (¬a ∧ (¬b ∨ ¬c))')+
  '<p>Line 34 sits inside the if block, so <b>both predicate coverage tests for line 34 must also make p true</b>; with b false, that forces a and d true. Flip the clauses on the right and watch which lines are reached.</p>'+
  '<p class="muted">Some printings simplify ¬p to ¬c ∨ (¬a ∧ (¬b ∨ ¬d)), which swaps c and d; a, b, d true with c false tells them apart.</p>',
 b:'<div id="ch12-reach"></div>',after:'ch12_reach',
 key:'Reachability: 28 to 30 True; 34 (a ∨ (b ∧ c)) ∧ d; else ¬d ∨ (¬a ∧ (¬b ∨ ¬c)).'},

{id:'dtemp',s:3,t:'Reachability and dTemp',h:'dTemp: an internal variable, controlled through the program state',
 idea:'<p>Clause a reads dTemp. It is an <i>internal variable</i>: local to the method, set on line 26 by the call pSet.getSetting(period, day). A test cannot pass dTemp in.</p>'+
  '<p>So the test must <i>control</i> it: set other things so that line 26 produces the wanted value, say a comfortable 69 degrees.</p>'+
  '<p>Replacing line 26 with dTemp = 69 is the wrong fix. The class must be recompiled for every test, and the method tested is no longer the one deployed.</p>'+
  '<p><b>Instead, set the program\'s state so the call itself returns 69.</b> The three calls on the right store 69 for weekday mornings and tell the thermostat it is a weekday morning. They run before turnHeaterOn(), and writing them takes a tester who can program.</p>',
 b:'<div id="ch12-dt"></div>',after:'ch12_dt',
 key:'Control dTemp by setting state: setSetting(MORNING, WEEKDAY, 69), setPeriod(MORNING), setDay(WEEKDAY).'},

{id:'check-reach',s:3,t:'Check · Reachability',h:'Reaching line 35',src:'book 8.3, Table 8.2',
 q:'<p>In the method below, with a, b, c, d the four clauses of lines 28 to 30, which condition must a test satisfy for line 35 to run?</p>'+
  ch12_code(['      if (((curTemp < dTemp - thresholdDiff) ||','           (override && curTemp < overTemp - thresholdDiff)) &&','           (timeSinceLastRun > minLag))','      { // Turn on the heater','         // How long? Assume 1 minute per degree (Fahrenheit)','         int timeNeeded = curTemp - dTemp;','         if (override)','            timeNeeded = curTemp - overTemp;'],28,[35]),
 o:['b','(a ∨ (b ∧ c)) ∧ d','((a ∨ (b ∧ c)) ∧ d) ∧ b','True'],a:2,
 why:'Line 35 is inside the if on line 34, which is inside the block entered when lines 28 to 30 are true. Both must hold: the outer predicate, then b.',
 miss:{0:{why:'That is only the condition of line 34. To get there at all, the predicate on lines 28 to 30 must be true first.',tag:'reach-inner-only'},1:{why:'That is the condition for reaching line 34. Line 35 also needs line 34\'s own predicate, b, to be true.',tag:'reach-stop-outer'},3:{why:'True is the condition of lines 28 to 30, which every run reaches. Line 35 is nested two decisions deep.',tag:'reach-always'}},
 whyNot:{0:'b alone ignores the enclosing if.',1:'That reaches line 34, not line 35.',3:'Only lines 28 to 30 are always reached.'},
 hint:'Line 35 is nested inside two decisions; both must go the right way.'},

/* ===================== 4 PC and CC ===================== */
{id:'pc-backward',s:4,t:'PC and CC on Thermostat',h:'Predicate coverage: solve the row for inputs',
 idea:'<p>Now step 4, <i>solving for inputs</i>: start from the row the criterion needs and work back to values, one clause at a time.</p>'+
  ch12_ol(['Write the row.','Write each clause as an inequality, with the values already fixed put in.','Pick a value that satisfies it.','Write the test: setup calls, values, expected result.'])+
  '<p>For p true, the simplest row makes all four clauses true. Step through it on the right; dTemp is already 69 from the setup calls.</p>'+
  '<p><b>Clauses that share variables narrow each other</b>: once a fixes curTemp and thresholdDiff, clause c has only overTemp left to choose.</p>',
 b:'<div id="ch12-pcb"></div>',after:'ch12_pcb',
 key:'Row, then each clause as an inequality with fixed values put in, then a value: 63, 5, true, 70, 10, 12 gives p true.'},

{id:'pc-trace',s:4,t:'PC and CC on Thermostat',h:'Run the test, then make p false',
 idea:'<p>The panel below runs turnHeaterOn() on the test just built. Its inputs are the chips along the top; the listing lights the lines that ran, and beside it are the four clause values and the result.</p>'+
  '<p>Predicate coverage also needs p false. The second input set changes one value, timeSinceLastRun = 8, so d is false and the heater stays off.</p>'+
  '<p><b>On a program\'s branches, predicate coverage is edge coverage</b>, though no graph needs to be drawn.</p>'+
  '<p>Values for clauses the criterion does not care about are chosen only after reachability is settled: such an input may be exactly what the run needs to reach the decision.</p>',
 b:'<div id="ch12-pct"></div>',after:'ch12_pct',
 key:'PC on program branches is edge coverage. Choose don\'t-care values only after reachability is settled.'},

{id:'cc-values',s:4,t:'PC and CC on Thermostat',h:'Clause coverage: the false values',
 idea:'<p>Clause coverage needs each clause true and each clause false. The true values come from the PC test. The false values are solved the same way, keeping dTemp = 69 and thresholdDiff = 5:</p>'+
  ch12_eq('a false:  curTemp ≥ 69 − 5 = 64  →  curTemp = 66<br>b false:  override = false<br>d false:  timeSinceLastRun ≤ 10  →  8')+
  '<p>Clause c shows the catch. <b>With curTemp now 66, the old overTemp no longer works</b>: c false needs overTemp − 5 ≤ 66, so 67, and c true needs overTemp − 5 &gt; 66, so 72.</p>'+
  '<p>The table on the right lists each clause on its own; how the values are grouped into tests is the tester\'s choice.</p>',
 b:ch12_tab(['Clause','true','false'],[
   ['a: curTemp &lt; dTemp − thresholdDiff','curTemp 63, thresholdDiff 5','curTemp 66, thresholdDiff 5'],
   ['b: override','true','false'],
   ['c: curTemp &lt; overTemp − thresholdDiff','overTemp 72 (with curTemp 66)','overTemp 67 (with curTemp 66)'],
   ['d: timeSinceLastRun &gt; minLag','minLag 10, timeSinceLastRun 12','minLag 10, timeSinceLastRun 8']],'ch12-cc')+
  ch12_cap('dTemp = 69 throughout, set by the three setup calls.'),
 key:'False values: curTemp 66 (a), override false (b), overTemp 67 with curTemp 66 (c), timeSinceLastRun 8 (d).'},

{id:'cc-short',s:4,t:'PC and CC on Thermostat',h:'Two tests satisfy CC, but short circuit hides clauses',
 idea:'<p>Clause coverage does not say how clause values are grouped into tests. Two tests are enough: every clause true, and every clause false. Choose each in the panel below.</p>'+
  '<p>This has two drawbacks. First, PC and CC become the same two tests. Second, Java evaluates &amp;&amp; and || by <i>short circuit</i>: it stops reading a predicate as soon as the result is known.</p>'+
  ch12_ol(['All true: a is true, so (b &amp;&amp; c) is never read.','All false: a is read first and is false; then b is false, so c is skipped; the left side is now false, so d is skipped.'])+
  '<p><b>A clause the program never evaluates has not really been tested.</b> The panel marks those clauses not evaluated.</p>',
 b:'<div id="ch12-ccs"></div>',after:'ch12_ccs',
 key:'All-true plus all-false satisfies CC, but makes PC = CC and, by short circuit, leaves b, c, d unevaluated in one test or the other.'},

/* ===================== 5 CACC ===================== */
{id:'cacc-det',s:5,t:'CACC on Thermostat',h:'Where each Thermostat clause determines p',
 idea:'<p>For CACC, first find where each clause determines p = (a ∨ (b ∧ c)) ∧ d. The stepper on the right derives p<sub>a</sub> by XOR, one law at a time:</p>'+
  ch12_eq('p<sub>a</sub> = (¬b ∨ ¬c) ∧ d')+
  '<p>Read it as an instruction for the minor clauses: <b>a decides p exactly when d is true and b or c is false</b>.</p>'+
  '<p>Choose b, c and d on the right for theirs:</p>'+
  ch12_eq('p<sub>b</sub> = ¬a ∧ c ∧ d<br>p<sub>c</sub> = ¬a ∧ b ∧ d<br>p<sub>d</sub> = a ∨ (b ∧ c)')+
  '<p>The last line uses x ∧ (¬x ∨ y) = x ∧ y (as x ∧ ¬x is false), with x = d:</p>'+
  ch12_eq('d ∧ (¬b ∨ ¬c ∨ ¬d) = d ∧ (¬b ∨ ¬c)')+'',
 b:'<div id="ch12-det"></div>',after:'ch12_det',
 key:'p<sub>a</sub> = (¬b ∨ ¬c) ∧ d, p<sub>b</sub> = ¬a ∧ c ∧ d, p<sub>c</sub> = ¬a ∧ b ∧ d, p<sub>d</sub> = a ∨ (b ∧ c).'},

{id:'cacc-table',s:5,t:'CACC on Thermostat',h:'Eight rows, two duplicates, six tests',
 idea:'<p>Each clause takes a turn as the major clause and gets two rows, itself true and then false, with the minor clauses filled in from its p<sub>c</sub>. That gives the eight rows on the right; as before, the major clause\'s value is in capitals and Row counts truth-table lines from TTTT = 1.</p>'+
  '<p>Two of them repeat: a\'s false row is c\'s false row, and b\'s true row is c\'s true row. <b>A repeated assignment is one test, so six tests satisfy CACC.</b> Choose a row to see its twin and its inputs.</p>'+
  '<p>No pair changes a minor clause, so the same six tests also meet RACC. As truth-table row pairs:</p>'+
  ch12_eq('a (3, 11)  b (9, 13)  c (9, 11)  d (1, 2)'),
 b:'<div id="ch12-t84"></div>',after:'ch12_t84',
 key:'Thermostat CACC: 8 rows, 2 duplicates, so 6 tests: T t f t, F t f t, f T t t, f F t t, t t t T, t t t F.'},

{id:'cacc-backward',s:5,t:'CACC on Thermostat',h:'Solving a CACC row: when one clause breaks another',
 idea:'<p>The six rows are solved for inputs with the same steps, reusing the values found so far. Test 3, row f T t t, shows the trap; step through it on the right.</p>'+
  '<p>Clause a must be false, so curTemp rises to 66. But the overTemp of 70 used so far now makes c false, since 66 &lt; 70 − 5 fails. <b>Because a and c share curTemp, fixing one clause can break the other</b>, so every clause is rechecked after each change. overTemp = 72 makes c true again.</p>'+
  '<p>Test 4, row f F t t, keeps those values with override false. The result flips from true to false, so b decides p.</p>'+
  '<p class="muted">Some printings give test 4 overTemp = 70, which makes c false; 72 is needed.</p>',
 b:'<div id="ch12-cb"></div>',after:'ch12_cb',
 key:'Changing a shared variable for one clause can flip another; recheck every clause. Tests 3 and 4 need overTemp 72.'},

{id:'cacc-trace',s:5,t:'CACC on Thermostat',h:'The six CACC tests, run',
 idea:'<p>All six tests are in the panel below. Each starts with the same setup: dTemp = 69 through the three calls, thresholdDiff = 5, minLag = 10. Shared setup like this belongs in one setup method.</p>'+
  '<p>Choose each test and check two things: its clause values match its row, and the two tests of each major clause give different results.</p>'+
  ch12_eq('a: tests 1, 2    b: tests 3, 4<br>c: tests 3, 2    d: tests 5, 6')+
  '<p><b>On paper, write each test as its row, its input values and its expected result</b>, for instance:</p>'+
  ch12_eq('Test 1, T t f t: curTemp 63, override true,<br>overTemp 65, timeSinceLastRun 12; expected true'),
 b:'<div id="ch12-ct"></div>',after:'ch12_ct',
 key:'For each test write: the row, the input values, the expected result. Each major clause\'s pair flips the result.'},

{id:'check-cacc',s:5,t:'Check · CACC values',h:'Making c false in test 1',src:'book 8.3.3, CACC test 1',
 q:'<p>CACC test 1 for p = (a ∨ (b ∧ c)) ∧ d is the row T t f t. It already has dTemp = 69, curTemp = 63 and thresholdDiff = 5. Which overTemp makes clause c, curTemp &lt; overTemp − thresholdDiff, false?</p>',
 o:['70','69','65','72'],a:2,
 why:'c is false when 63 &lt; overTemp − 5 fails, that is overTemp ≤ 68. Of these, only 65 works: 63 &lt; 60 is false.',
 miss:{0:{why:'With 70, 63 &lt; 65 is true, so c stays true. That is the PC-true value, where c was meant to be true.',tag:'backward-reuse-old'},1:{why:'With 69, 63 &lt; 64 is true. 69 is dTemp\'s value, but clause c compares against overTemp.',tag:'backward-wrong-variable'},3:{why:'With 72, 63 &lt; 67 is true. 72 is the value that makes c true once curTemp is 66.',tag:'backward-reuse-old'}},
 whyNot:{0:'63 &lt; 65 is true.',1:'63 &lt; 64 is true.',3:'63 &lt; 67 is true.'},
 hint:'Put curTemp = 63 and thresholdDiff = 5 into the clause and solve for overTemp.'},

/* ===================== 6 Transformation and side effects ===================== */
{id:'transform-and',s:6,t:'Transformation and side effects',h:'Nested ifs do not give active clause coverage',
 idea:'<p>Active clause coverage looks expensive, so a tempting shortcut is to <i>transform</i> the code: rewrite each multi-clause predicate as nested ifs with one clause each, then just cover the branches. Both listings on the right do the same thing.</p>'+
  '<p>In the table on the right, CACC on the original needs rows 1, 2 and 3. Covering the branches of the nested version needs row 1 for S1, row 2 for the inner S2, and either row 3 or row 4 for the outer S2.</p>'+
  '<p><b>Pick row 4 and a never decides p, so CACC is missed.</b> The rewrite also copies S2, which makes the code harder to maintain. Choose a row to follow its branch.</p>',
 b:'<div id="ch12-tand"></div>',after:'ch12_tand',
 key:'Nested if (a) { if (b) S1; else S2; } else S2; lets branch coverage pick (f, f), which misses CACC for a.'},

{id:'transform-abc',s:6,t:'Transformation and side effects',h:'A bigger rewrite: neither criterion subsumes the other',
 idea:'<p>For if ((a &amp;&amp; b) || c) S1; else S2; the mechanical rewrite tests a, then b, then c on every path: eight leaves, one per truth-table row, with S1 in the five rows where p is true and S2 in the other three. Predicate coverage on it equals combinatorial coverage of the original.</p>'+
  '<p>A clever programmer, or an optimising compiler, simplifies it to the nested code on the right, still far harder to read than one line. Compare the rows each criterion picks:</p>'+
  ch12_eq('CACC on the original:      rows 2, 3, 4, 6<br>PC on the nested rewrite:  rows 1, 3, 4, 5, 8')+
  '<p><b>Neither set contains the other, so neither criterion subsumes the other.</b> Choose a row to follow its branch.</p>',
 b:'<div id="ch12-tx"></div>',after:'ch12_tx',
 key:'((a && b) || c): CACC rows 2, 3, 4, 6; PC on the nested rewrite rows 1, 3, 4, 5, 8. Neither subsumes the other.'},

{id:'side-effects',s:6,t:'Transformation and side effects',h:'Side effects in predicates',
 idea:'<p>One more difficulty: a predicate that reads the same clause twice, with a <i>side effect</i> between the reads. Take</p>'+
  ch12_eq('A &amp;&amp; (B || A)')+
  '<p>where B is a method call, changeVar(A), that changes A while it runs. The program reads A, then B, then, if B is false, A again. The two reads of A can disagree, as traced on the right.</p>'+
  '<p>No testing technique says how to control both reads. <b>The practical answer is to ask the programmer whether this was meant.</b> Here the fix is easy: A &amp;&amp; (B || A) is equivalent to A, as the table shows.</p>',
 b:'<div id="ch12-se"></div>',after:'ch12_se',
 key:'A repeated clause with a side effect between its reads cannot be controlled: ask the programmer. A && (B || A) is equivalent to A.'},

{id:'check-transform',s:6,t:'Check · Transformation',h:'What the nested version misses',src:'book 8.3.4',
 q:'<p>The code on the left is rewritten as the nested code on the right. A tester covers every branch of the rewrite with (a, b) = (t, t), (t, f) and (f, f). Which CACC requirement of the original is not met?</p>'+
  '<div class="ch12-two">'+ch12_code(['if (a && b)','   S1;','else','   S2;'])+ch12_code(['if (a)','{','   if (b)','      S1;','   else','      S2;','}','else','   S2;'])+'</div>',
 o:['b true and b false while b determines p','a false while a determines p','p true and p false','a true while a determines p'],a:1,
 why:'a determines a ∧ b only when b is true, so a false needs (f, t). The tester used (f, f), where b is false and a does not decide p.',
 miss:{0:{why:'(t, t) and (t, f) flip b with a true, so b determines p in both: that requirement is met.',tag:'transform-wrong-clause'},2:{why:'(t, t) gives p true and (t, f) gives p false, so predicate coverage holds; the gap is in clause a.',tag:'transform-pc-confused'},3:{why:'(t, t) has a true with b true, so a determines p there: that requirement is met.',tag:'transform-wrong-clause'}},
 whyNot:{0:'b is covered by (t, t) and (t, f).',2:'p is true once and false twice.',3:'(t, t) meets it.'},
 hint:'Where does a determine a ∧ b? Is that row in the test set with a false?'},

{id:'finish',s:6,t:'Finish',finish:true}
);

/* step players (values checked in _verify/keys.js) */
var ch12_PCB=[
 {show:'<p class="ch12-st"><b>1. The row.</b> p true, simplest row: <span class="ch12-m">a = T, b = T, c = T, d = T</span></p>',why:'Start from the truth values the criterion needs, not from the inputs. dTemp is already 69 from the setup calls.'},
 {show:'<p class="ch12-st"><b>2. Clause a.</b> Put in dTemp = 69, choose thresholdDiff = 5: <span class="ch12-m">curTemp &lt; 69 − 5 = 64 → curTemp = 63</span></p>',why:'Put in the fixed value first, then choose the free ones.'},
 {show:'<p class="ch12-st"><b>3. Clause b.</b> A boolean is set directly: <span class="ch12-m">override = true</span></p>',why:'An override means a person has typed in a temperature.'},
 {show:'<p class="ch12-st"><b>4. Clause c.</b> curTemp = 63 and thresholdDiff = 5 are already fixed: <span class="ch12-m">63 &lt; overTemp − 5 → overTemp &gt; 68 → 70</span></p>',why:'c shares curTemp and thresholdDiff with a, so only overTemp is free.'},
 {show:'<p class="ch12-st"><b>5. Clause d.</b> Take minLag = 10, the heater maker\'s rest time: <span class="ch12-m">timeSinceLastRun &gt; 10 → 12</span></p>',why:'minLag is a safety limit, assumed to be 10 minutes.'},
 {show:'<p class="ch12-st"><b>6. The test.</b> <span class="ch12-m">setSetting (MORNING, WEEKDAY, 69); setPeriod (MORNING); setDay (WEEKDAY)<br>curTemp 63, thresholdDiff 5, override true,<br>overTemp 70, minLag 10, timeSinceLastRun 12<br>expected: turnHeaterOn returns true</span></p>',why:'Criterion PC, value true, predicate lines 28 to 30, expected output true.'}];
var ch12_CB=[
 {show:'<p class="ch12-st"><b>Test 3, row f T t t.</b> Shared values: <span class="ch12-m">dTemp 69, thresholdDiff 5, minLag 10</span></p>',why:'b is the major clause and must be true; a false, c true and d true make b decide p.'},
 {show:'<p class="ch12-st"><b>a false.</b> curTemp &lt; 69 − 5 must fail: <span class="ch12-m">curTemp ≥ 64 → curTemp = 66</span></p>',why:'The value from the clause coverage false test.'},
 {show:'<p class="ch12-st"><b>c true, recheck.</b> With the old overTemp 70: <span class="ch12-m">66 &lt; 70 − 5 = 65 false: c broke<br>66 &lt; overTemp − 5 → overTemp &gt; 71 → 72</span></p>',why:'a and c share curTemp, so raising curTemp for a broke c.'},
 {show:'<p class="ch12-st"><b>b true, d true.</b> <span class="ch12-m">override = true, timeSinceLastRun = 12<br>expected: true</span></p>',why:'Test 3: curTemp 66, override true, overTemp 72, timeSinceLastRun 12.'},
 {show:'<p class="ch12-st"><b>Test 4, row f F t t.</b> The same values with <span class="ch12-m">override = false → expected: false</span></p>',why:'Only b changed and the result flipped: b determines p.'}];
