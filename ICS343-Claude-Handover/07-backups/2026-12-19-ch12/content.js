/* SWE 326 Chapter 12: Logic coverage for source code (deck 12, a placeholder whose s02 gives the procedure; book 8.1.6
   and all of 8.3). Plan: STORY.md. Figures: the Thermostat trace panel (test-logic twin), step players that work a row
   backward to inputs, a small twin for 8.1.6, truth tables, and one-offs in widgets.js (reachability toggles, Table 8.4
   duplicates, the transformation figure). Every value is checked in _verify/keys.js. Slide ids are stable. */
var LESSON={name:'Logic coverage for source code: from the truth values you need to the inputs you type',
  sections:['Start','Satisfying values','Predicates from code','Reachability and dTemp','PC and CC on Thermostat',
    'CACC on Thermostat','Transformation and side effects'],
  keyPoints:[
   'The procedure: extract the predicates, abbreviate the clauses, apply the criterion to get the truth values you need, then find inputs for each row and drop rows that contradict reachability.',
   'The criteria are the easy part. The hard part is reaching the decision (reachability, the prefix values) and controlling internal variables, which must be expressed through inputs.',
   'Thermostat, lines 28 to 30: (a || (b &amp;&amp; c)) &amp;&amp; d. Reachability: 28 to 30 always; 34 needs the predicate true; the else needs it false, ¬d ∨ (¬a ∧ (¬b ∨ ¬c)).',
   'dTemp is an internal variable: set it through the program state (setSetting, setPeriod, setDay), never by editing the method.',
   'Work backward: row, then one inequality per clause with the fixed values substituted, then values. Clauses a and c share curTemp and thresholdDiff, so changing one can break the other.',
   'Thermostat CACC: p<sub>a</sub> = (¬b ∨ ¬c) ∧ d, p<sub>b</sub> = ¬a ∧ c ∧ d, p<sub>c</sub> = ¬a ∧ b ∧ d, p<sub>d</sub> = a ∨ (b ∧ c); eight rows, two duplicates, six tests.',
   'Rewriting multi-clause predicates into nested ifs does not give ACC: PC on the nested code and CACC on the original pick different rows, and neither subsumes the other.',
   'A clause with a side effect on another clause (A &amp;&amp; (B || A), B changes A) cannot be controlled: ask the programmer; here A alone is equivalent.'],
  reading:'Introduction to Software Testing, 2nd edition: sections 8.1.6 and 8.3'};

function ch12_esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function ch12_tab(head,rows,cls){return '<table class="plain ch12-tab'+(cls?' '+cls:'')+'">'+(head?'<tr>'+head.map(function(h){return '<th>'+h+'</th>'}).join('')+'</tr>':'')+
  rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</table>'}
function ch12_cap(t){return '<p class="muted ch12-cap">'+t+'</p>'}
/* a code listing with the book's line numbers in a gutter; hl lists the lines to mark */
function ch12_code(lines,first,hl){hl=hl||[];return '<pre class="code ch12-pre">'+lines.map(function(l,k){var n=first==null?null:first+k;
  return '<span class="ch12-l'+(n!=null&&hl.indexOf(n)>=0?' on':'')+'">'+(n!=null?'<span class="ch12-n">'+n+'</span>':'')+ch12_esc(l)+'</span>'}).join('\n')+'</pre>'}
var ch12_TH=['   // Decide whether to turn the heater on, and for how long.','   public boolean turnHeaterOn (ProgrammedSettings pSet)','   {',
'      int dTemp = pSet.getSetting (period, day);','',
'      if (((curTemp < dTemp - thresholdDiff) ||','           (override && curTemp < overTemp - thresholdDiff)) &&','           (timeSinceLastRun > minLag))',
'      { // Turn on the heater','         // How long? Assume 1 minute per degree (Fahrenheit)','         int timeNeeded = curTemp - dTemp;','         if (override)',
'            timeNeeded = curTemp - overTemp;','         setRunTime (timeNeeded);','         setHeaterOn (true);','         return (true);','      }','      else','      {',
'         setHeaterOn (false);','         return (false);','      }','   } // End turnHeaterOn'];

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 326 · Chapter 12',h:'Logic coverage for source code: from the truth values you need to the inputs you type',hero:true,
 idea:'<p>The last chapter ended with truth values: "clause a true, b false, and p must flip". A test cannot be handed a truth value. It is handed inputs, a temperature, a time, a list of strings, and the program decides for itself which clauses come out true.</p>'+
  '<p>This chapter closes that gap. It turns the rows a criterion asks for into concrete inputs, first on a small predicate and then on a real method, a household thermostat, worked <b>backward</b> from the row you need to the values you type. Along the way it meets the two obstacles that make program logic hard to test: getting execution to the decision at all, and controlling variables the test cannot set directly.</p>'+
  '<p>The written exam asks for exactly this, so every step is done in full.</p>',
 b:ch12_tab(['Section','What you will be able to do'],[
   ['Satisfying values','Refine truth assignments into values for program variables'],
   ['Predicates from code','Extract the predicates of a method and abbreviate their clauses'],
   ['Reachability and dTemp','Write each predicate\'s reachability condition; set an internal variable through the program state'],
   ['PC and CC on Thermostat','Work a row backward into inputs and an expected result'],
   ['CACC on Thermostat','Derive the CACC rows, remove duplicates and give six concrete tests'],
   ['Transformation and side effects','Explain why nesting ifs does not give ACC, and why side effects in predicates defeat control']]),
 key:'A criterion gives rows; a test needs inputs. Work backward from the row, and mind reachability and internal variables.'},

{id:'four-steps',s:0,t:'The procedure',h:'Four steps from a program to its logic tests',
 idea:'<p>Applying logic coverage to code is one procedure, done in the same order every time. First <b>extract the predicates</b>: every decision in the code holds one, in an if, a switch, a loop condition, or a boolean expression. Second <b>abbreviate the clauses</b>: a long clause such as curTemp &lt; dTemp − thresholdDiff becomes a single letter, a, so the predicate reads like the ones in the last chapter.</p>'+
  '<p>Third <b>apply the criterion</b> (PC, CC, GACC, CACC or RACC) to the abbreviated predicate and list the combinations of clause values it needs, rows such as TTF. Fourth <b>find inputs</b> that make the program produce each row. Some rows cannot happen once the program\'s structure is taken into account, for example a row that contradicts the condition for reaching the decision; those are removed.</p>'+
  '<p>Steps 1 to 3 repeat the last chapter. Step 4 is new, and it is where the work is.</p>',
 b:ch12_tab(['Step','What you write down','Example'],[
   ['1. Extract predicates','Each decision\'s predicate, by line number','lines 28 to 30, line 34'],
   ['2. Abbreviate clauses','A letter for each clause','a: curTemp &lt; dTemp − thresholdDiff'],
   ['3. Apply the criterion','The rows it needs','T t f t for clause a'],
   ['4. Find inputs','Values for each row and the expected result; rows that contradict reachability removed','curTemp = 63, overTemp = 65, ...']],'ch12-steps'),
 key:'Extract predicates, abbreviate clauses, get the rows the criterion needs, then find inputs for each row.'},

/* ===================== 1 Satisfying values (8.1.6) ===================== */
{id:'pc-values',s:1,t:'Satisfying values',h:'A truth value becomes values for program variables',
 idea:'<p>Take p = (a ∨ b) ∧ c, and suppose its clauses stand for Java code: a is x &lt; y, b is a boolean variable done, and c is list.contains(str). The predicate the program really evaluates is (x &lt; y ∨ done) ∧ list.contains(str).</p>'+
  '<p>Predicate coverage needs p true and p false. The rows t t t (p true) and t t f (p false) do it. Now each row is <b>refined</b> into values. For the first, x = 3, y = 5 makes a true, done = true, and list = [Rat, Cat, Dog] with str = Cat makes c true. For the second, x = 0, y = 7 keeps a true, and list = [Red, White] with str = Blue makes c false.</p>'+
  '<p>Notice that a is true in both tests with different x and y. A clause value fixes a <b>condition</b> on the variables, not the values themselves, so any values that meet it will do. Change a value on the right and watch which clause moves.</p>',
 b:'<div id="ch12-p816"></div>',after:'ch12_p816',
 key:'Refine each row into variable values; the same clause value can come from many values.'},

{id:'acc-values',s:1,t:'Satisfying values',h:'Active clause rows come from the determination conditions',
 idea:'<p>For the active clause criteria the minor clauses must be chosen so that the major clause determines p. For p = (a ∨ b) ∧ c the conditions are p<sub>a</sub> = ¬b ∧ c, p<sub>b</sub> = ¬a ∧ c and p<sub>c</sub> = a ∨ b.</p>'+
  '<p>GACC asks for each clause true and false while it determines p: six requirements. Fill the minor clauses from the conditions and you get the table on the right. Two rows repeat (the first and fifth, the second and fourth), so <b>four tests</b> satisfy GACC: rows 3, 7, 5 and 6 of the truth table.</p>'+
  '<p>Counted as pairs, a has one pair, (3, 7), and b one, (5, 7). Clause c has nine, every row of {1, 3, 5} with every row of {2, 4, 6}. In each pair p changes value, so CACC gives the same pairs here. RACC keeps only the pairs whose minor clauses match: (1, 2), (3, 4) and (5, 6) for c.</p>',
 b:ch12_tab(['Requirement','a','b','c','p','Row'],[
   ['a = true ∧ p<sub>a</sub>','<b>T</b>','f','t','t','3'],['a = false ∧ p<sub>a</sub>','<b>F</b>','f','t','f','7'],
   ['b = true ∧ p<sub>b</sub>','f','<b>T</b>','t','t','5'],['b = false ∧ p<sub>b</sub>','f','<b>F</b>','t','f','7 (again)'],
   ['c = true ∧ p<sub>c</sub>','t','f','<b>T</b>','t','3 (again)'],['c = false ∧ p<sub>c</sub>','f','t','<b>F</b>','f','6']],'ch12-req')+
  ch12_cap('Major clause values in bold capitals. Each row is then refined into x, y, done, list and str exactly as on the previous slide.'),
 key:'(a ∨ b) ∧ c: GACC needs four tests; c has 9 GACC and CACC pairs, 3 RACC pairs.'},

{id:'infeasible-racc',s:1,t:'Satisfying values',h:'When the program rules out rows, RACC can fail where CACC succeeds',
 idea:'<p>Do the different flavours matter in practice? Rarely, but then sharply. GACC need not give predicate coverage on each pair, so it may test less than you would like; with three or more clauses that seldom happens. RACC is the opposite problem: its rule that the minor clauses stay identical can make it impossible to satisfy.</p>'+
  '<p>Suppose the program\'s meaning rules out rows 2, 3 and 6 of the table on the right; no inputs can produce them. For clause c, RACC needed (1, 2), (3, 4) or (5, 6), and each of these uses a struck row. RACC with respect to c is now <b>infeasible</b>. CACC is not: (1, 4) and (5, 4) still make c decide p with p changing.</p>'+
  '<p>There is also no evidence that RACC finds more faults than CACC. That is why <b>CACC</b> is usually the most practical flavour, and the one the rest of this chapter uses.</p>',
 b:'<div id="ch12-inf"></div>',after:'ch12_inf',
 key:'Infeasible rows can make RACC impossible while CACC still works; CACC is usually the practical choice.'},

/* ===================== 2 Predicates from code (8.3 intro) ===================== */
{id:'getting-there',s:2,t:'Predicates from code',h:'In programs, the hard part is getting there',
 idea:'<p>In a program, predicates come from decisions: if and switch statements and the conditions of for, while and do-until loops. Most have one clause, and with one clause every logic criterion collapses into predicate coverage. Choosing truth values is rarely the problem. <b>Getting there</b> is.</p>'+
  '<p>First, the test must <b>reach</b> the decision. The condition that execution must meet to arrive at a statement is its <b>reachability</b> condition, and the inputs that satisfy it are the test\'s <b>prefix values</b>. In one method this is usually easy; across a large program it can be very hard.</p>'+
  '<p>Second, clauses are written in terms of <b>internal variables</b>, variables local to the method or block, while a test can only supply inputs. Each internal variable must be traced back to the inputs, as in the chain on the right. In general this is undecidable, which is why logic coverage of code is mostly used in unit and module testing.</p>',
 b:'<div id="ch12-chain"></div>',after:'ch12_chain',
 key:'Two obstacles: reachability (values that reach the decision) and internal variables (values the test cannot set directly).'},

{id:'thermostat-code',s:2,t:'Predicates from code',h:'Thermostat: extract the predicates',
 idea:'<p>The running example is class Thermostat, part of a household programmable thermostat. Its one main method, turnHeaterOn(), decides whether to switch the heater on and for how long. It reads several instance variables (curTemp, thresholdDiff, override, overTemp, timeSinceLastRun, minLag), each set by a short setter method, and takes one parameter, pSet, the temperatures the user has programmed.</p>'+
  '<p>Step 1 of the procedure is to list the predicates, by line number. There are two. Lines 28 to 30 hold the decision whether to heat. Line 34, inside that if block, asks whether the user has overridden the program. The else on line 40 has no predicate of its own: it runs when the one on lines 28 to 30 is false.</p>'+
  '<p>Line 26 matters too, though it decides nothing: it sets dTemp, the desired temperature, which the first clause uses.</p>',
 b:ch12_code(ch12_TH,23,[28,29,30,34])+ch12_cap('Thermostat.turnHeaterOn(), lines 23 to 45 of the class. The predicate lines are marked.'),
 key:'Thermostat has two predicates: lines 28 to 30 and line 34. The else (line 40) has none.'},

{id:'abbreviate',s:2,t:'Predicates from code',h:'Thermostat: abbreviate the clauses',
 idea:'<p>The predicate on lines 28 to 30 has four clauses and uses seven variables. Two of them, curTemp and thresholdDiff, appear in two clauses each, a fact that will matter when we choose values. Step 2 gives each clause a letter.</p>'+
  '<p>With the letters, lines 28 to 30 read (a || (b &amp;&amp; c)) &amp;&amp; d and line 34 reads b. In the last chapter\'s notation that is p = (a ∨ (b ∧ c)) ∧ d.</p>'+
  '<p>Read the clauses for meaning. Clause a says the room is colder than the programmed temperature by more than the allowed threshold. Clause c says the same against the temperature a person typed in as an override. Clause d says the heater has been off long enough to restart. The heater goes on when it is cold by the program or by an active override, and it has rested.</p>'+
  '<p class="muted">Some printings list clause d as timeSinceLastRun.greaterThan(minLag); the code uses &gt;.</p>',
 b:ch12_tab(['Label','Clause'],[['a','curTemp &lt; dTemp − thresholdDiff'],['b','override'],['c','curTemp &lt; overTemp − thresholdDiff'],['d','timeSinceLastRun &gt; minLag']],'ch12-ab')+
  ch12_tab(['Line','Predicate'],[['28 to 30','(a || (b &amp;&amp; c)) &amp;&amp; d'],['34','b']],'ch12-ab'),
 key:'a: curTemp < dTemp − thresholdDiff, b: override, c: curTemp < overTemp − thresholdDiff, d: timeSinceLastRun > minLag.'},

/* ===================== 3 Reachability and dTemp ===================== */
{id:'reachability',s:3,t:'Reachability and dTemp',h:'Where each decision can be reached',
 idea:'<p>Before choosing any values, write the reachability condition of each predicate in terms of the clauses. The predicate on lines 28 to 30 is always reached: its condition is True. Line 34 sits inside the if block, so it is reached only when the first predicate is true: (a || (b &amp;&amp; c)) &amp;&amp; d. The else block, whose first statement is line 42, runs only when that predicate is false, ¬((a ∨ (b ∧ c)) ∧ d), which simplifies by De Morgan to ¬d ∨ (¬a ∧ (¬b ∨ ¬c)).</p>'+
  '<p>This has a direct consequence. Predicate coverage of line 34 needs b true and b false, and <b>both</b> tests must also make the first predicate true. With b false, that forces a and d true. Set the clauses on the right and watch which lines become reachable.</p>'+
  '<p class="muted">Some printings simplify the else condition to ¬c ∨ (¬a ∧ (¬b ∨ ¬d)), which swaps c and d; a = T, b = T, c = F, d = T tells the two apart.</p>',
 b:'<div id="ch12-reach"></div>',after:'ch12_reach',
 key:'Reachability: 28 to 30 True; 34 (a || (b && c)) && d; else ¬d ∨ (¬a ∧ (¬b ∨ ¬c)).'},

{id:'dtemp',s:3,t:'Reachability and dTemp',h:'dTemp is set through the program, not by the test',
 idea:'<p>Clause a compares curTemp with dTemp − thresholdDiff, and dTemp is an internal variable: line 26 computes it by calling pSet.getSetting(period, day). The test cannot pass dTemp in, so it must <b>control</b> it indirectly. Say we want a comfortable 69 degrees.</p>'+
  '<p>A naive fix replaces the call with dTemp = 69. That has two faults: the class must be recompiled before each test, and the method tested is no longer the one that will be deployed. The sound fix sets the program\'s <b>state</b> so that the call itself returns 69. Here, the ProgrammedSettings object stores 69 for weekday mornings, and the thermostat is told it is a weekday morning.</p>'+
  '<p>These three calls must run before turnHeaterOn(). Writing them needs someone who understands the software well, so a test team needs programmers.</p>',
 b:'<div id="ch12-dt"></div>',after:'ch12_dt',
 key:'Control dTemp by setting state: setSetting(MORNING, WEEKDAY, 69), setPeriod(MORNING), setDay(WEEKDAY).'},

{id:'check-reach',s:3,t:'Check · Reachability',h:'Reaching line 35',src:'book 8.3, Table 8.2',
 q:'<p>In turnHeaterOn(), which condition on the clauses must a test satisfy for line 35, timeNeeded = curTemp − overTemp, to run?</p>',
 o:['b','(a || (b &amp;&amp; c)) &amp;&amp; d','((a || (b &amp;&amp; c)) &amp;&amp; d) &amp;&amp; b','True'],a:2,
 why:'Line 35 is inside the if on line 34, which is inside the block entered when lines 28 to 30 are true. Both must hold: the outer predicate, then b.',
 miss:{0:{why:'That is only the condition of line 34. To get there at all, the predicate on lines 28 to 30 must be true first.',tag:'reach-inner-only'},1:{why:'That is the condition for reaching line 34. Line 35 also needs line 34\'s own predicate, b, to be true.',tag:'reach-stop-outer'},3:{why:'True is the condition of lines 28 to 30, which every run reaches. Line 35 is nested two decisions deep.',tag:'reach-always'}},
 whyNot:{0:'b alone ignores the enclosing if.',1:'That reaches line 34, not line 35.',3:'Only lines 28 to 30 are always reached.'},
 hint:'Line 35 is nested inside two decisions; both must go the right way.'},

/* ===================== 4 PC and CC ===================== */
{id:'pc-backward',s:4,t:'PC and CC on Thermostat',h:'Predicate coverage, worked backward from the row',
 idea:'<p>For p true, the simplest row makes all four clauses true. Now work <b>backward</b>: each clause becomes an inequality on the variables, the values already fixed are substituted, and a value that satisfies it is picked. Step through on the right.</p>'+
  '<p>Order matters because clauses share variables. Clause a fixes curTemp and thresholdDiff, so clause c, which uses both again, is left with one free variable, overTemp. Each choice narrows the next.</p>'+
  '<p>The values carry meaning. thresholdDiff is how far the room may drift from the target before the heater cycles; minLag is how long the heater must stay off, a safety limit from its maker, taken as 10 minutes. The result is a complete test: setup calls, setter calls, the call itself, and the <b>expected result</b>, true.</p>',
 b:'<div id="ch12-pcb"></div>',after:'ch12_pcb',
 key:'Row, then inequality per clause with fixed values substituted, then a value: 63, 5, true, 70, 10, 12 gives p true.'},

{id:'pc-trace',s:4,t:'PC and CC on Thermostat',h:'Run the test and see the row',
 idea:'<p>The panel runs turnHeaterOn() on the inputs as chips. Its code shows the lines that ran; beside it are the four clause values, the predicates, dTemp and the result. It opens on the test just built: every clause true, the heater on.</p>'+
  '<p>Predicate coverage also needs p false. Try it here: change one value so that the heater stays off, and see which clause you changed and which lines run instead. Applied to the branches of a program, predicate coverage is just another name for <b>edge coverage</b>, though no graph needs to be drawn.</p>'+
  '<p>One rule from earlier pays off here. Values for clauses a criterion does not care about should be chosen <b>after</b> reachability is known: an input that is "don\'t care" for the clause may be exactly what the test needs to reach the decision.</p>',
 b:'<div id="ch12-pct"></div>',after:'ch12_pct',
 key:'PC on program branches is edge coverage. Choose don\'t-care values only after reachability is settled.'},

{id:'cc-values',s:4,t:'PC and CC on Thermostat',h:'Clause coverage: the false values',
 idea:'<p>Clause coverage needs each clause true and each clause false. The true values come from the PC test, so half the work is done; the false values are worked backward in the same way, keeping dTemp at 69 and thresholdDiff at 5.</p>'+
  '<p>Clause a is false when curTemp is at least 69 − 5 = 64: take 66. Clause b is false with override = false. Clause c now uses curTemp = 66, so c is false when overTemp − 5 is at most 66, for instance overTemp = 67. And because curTemp moved, c <b>true</b> needs a new value too: overTemp − 5 must exceed 66, so overTemp = 72. Clause d is false when timeSinceLastRun is at most minLag: 8.</p>'+
  '<p>The table lists each clause separately, as the definition of CC leaves open how they are combined into tests.</p>',
 b:ch12_tab(['Clause','true','false'],[
   ['a: curTemp &lt; 69 − thresholdDiff','curTemp = 63, thresholdDiff = 5','curTemp = 66, thresholdDiff = 5'],
   ['b: override','override = true','override = false'],
   ['c: curTemp &lt; overTemp − thresholdDiff','overTemp = 72 (with curTemp 66)','overTemp = 67 (with curTemp 66)'],
   ['d: timeSinceLastRun &gt; minLag','minLag = 10, timeSinceLastRun = 12','minLag = 10, timeSinceLastRun = 8']],'ch12-cc')+
  ch12_cap('Each clause listed separately; the tester combines them into tests.'),
 key:'False values: curTemp 66 (a), override false (b), overTemp 67 with curTemp 66 (c), timeSinceLastRun 8 (d).'},

{id:'cc-short',s:4,t:'PC and CC on Thermostat',h:'Two tests satisfy CC, and short circuit hides clauses',
 idea:'<p>CC does not say whether each clause value gets its own test. Two tests are enough: one with every clause true, one with every clause false. That choice has two drawbacks.</p>'+
  '<p>First, PC and CC become the same: one test makes p true, the other false. Second, Java evaluates &amp;&amp; and || with <b>short circuit</b>: it stops as soon as the result is known. In the all-true test a is true, so (b &amp;&amp; c) is never evaluated. In the all-false test b is false, so c is skipped, and the left side is false, so d is skipped. Choose each input set on the right and read the clause column: the skipped clauses are marked not evaluated.</p>'+
  '<p>A clause the program never evaluates has not really been tested, whatever its value would have been. The next criterion fixes this by making each clause decide the outcome.</p>',
 b:'<div id="ch12-ccs"></div>',after:'ch12_ccs',
 key:'All-true plus all-false satisfies CC, but makes PC = CC and, by short circuit, leaves b, c, d unevaluated in one test or the other.'},

/* ===================== 5 CACC ===================== */
{id:'cacc-det',s:5,t:'CACC on Thermostat',h:'When each Thermostat clause determines the predicate',
 idea:'<p>For CACC, first find where each clause determines p = (a ∨ (b ∧ c)) ∧ d, by the XOR method of the last chapter:</p>'+
  '<p class="ch12-eq">p<sub>a</sub> = ((true ∨ (b ∧ c)) ∧ d) ⊕ ((false ∨ (b ∧ c)) ∧ d)<br>= d ⊕ ((b ∧ c) ∧ d) = ¬(b ∧ c) ∧ d = (¬b ∨ ¬c) ∧ d</p>'+
  '<p>So a decides p exactly when d is true and b or c is false. Likewise p<sub>b</sub> = ¬a ∧ c ∧ d, p<sub>c</sub> = ¬a ∧ b ∧ d and p<sub>d</sub> = a ∨ (b ∧ c).</p>'+
  '<p>Read them as instructions for the minor clauses. For b or c to matter, a must be false (otherwise a alone settles the or), the other of b and c must be true, and d must be true. For d to matter the left side must be true. Check each formula with the tabular method: choose a clause on the right and its p<sub>c</sub> column marks the rows where it decides p.</p>',
 b:'<div id="ch12-det"></div>',after:'ch12_det',
 key:'p_a = (¬b ∨ ¬c) ∧ d, p_b = ¬a ∧ c ∧ d, p_c = ¬a ∧ b ∧ d, p_d = a ∨ (b ∧ c).'},

{id:'cacc-table',s:5,t:'CACC on Thermostat',h:'Eight rows, two duplicates, six tests',
 idea:'<p>Each clause takes its turn as the major clause and gets two rows, one with it true and one with it false. The minor clauses come straight from the determination formulas, and p must differ between the two rows. That gives the eight rows on the right, major values in capitals.</p>'+
  '<p>Look for repeats. The second row for a (F t f t) is the same truth assignment as the second row for c. The first row for b (f T t t) is the same as the first row for c. A repeated assignment is one test, so <b>six tests</b> satisfy CACC. Choose a row to see its twin and the test number it becomes.</p>'+
  '<p>On paper, write the table with the major clause marked, then circle the duplicates and number the distinct rows. An examiner can then follow each test back to the requirement it serves.</p>',
 b:'<div id="ch12-t84"></div>',after:'ch12_t84',
 key:'Thermostat CACC: 8 rows, 2 duplicates, so 6 tests: T t f t, F t f t, f T t t, f F t t, t t t T, t t t F.'},

{id:'cacc-backward',s:5,t:'CACC on Thermostat',h:'Working a CACC row backward: when one clause breaks another',
 idea:'<p>Each of the six rows is turned into inputs the same way as before, reusing the values already worked out. Test 3, f T t t, shows the trap. Clause a must be false, so curTemp goes up to 66. But the overTemp of 70 used so far now makes c false: 66 &lt; 70 − 5 fails. Since a and c share curTemp and thresholdDiff, fixing one clause can <b>break</b> the other, and the work must be checked clause by clause. Raising overTemp to 72 makes c true again.</p>'+
  '<p>Test 4, f F t t, is the same row with override false, and the expected result flips from true to false: b decides p. Step through both on the right.</p>'+
  '<p class="muted">Some printings give test 4 overTemp = 70, which makes c false; b then no longer decides p. overTemp = 72, as in test 3, is needed.</p>',
 b:'<div id="ch12-cb"></div>',after:'ch12_cb',
 key:'Changing a shared variable for one clause can flip another; recheck every clause. Test 3 and test 4 need overTemp 72.'},

{id:'cacc-trace',s:5,t:'CACC on Thermostat',h:'The six CACC tests, run',
 idea:'<p>Here are all six tests in the panel, with the book\'s values for tests 1, 2, 3, 5 and 6 and the corrected value for test 4. Every test first sets dTemp the same way, through setSetting, setPeriod and setDay. Because every test shares that setup, it belongs in a common setup method, with care in case one test needs a different dTemp.</p>'+
  '<p>Choose each test and check two things: the clause values match the row, and the major clause\'s two tests give different results. Tests 1 and 2 (a), 3 and 4 (b), 3 and 2 (c), 5 and 6 (d) each flip the heater.</p>'+
  '<p>On a written exam, each test is written as its row, the values that differ from the shared ones, and the expected result: test 1, T t f t, curTemp 63, override true, overTemp 65, timeSinceLastRun 12, expected true.</p>',
 b:'<div id="ch12-ct"></div>',after:'ch12_ct',
 key:'For each test write: the row, the input values, the expected result. Each major clause\'s pair flips the result.'},

{id:'check-cacc',s:5,t:'Check · CACC values',h:'Making c false in test 1',src:'book 8.3.3, CACC test 1',
 q:'<p>CACC test 1 is T t f t with dTemp = 69, curTemp = 63 and thresholdDiff = 5. Which overTemp makes clause c, curTemp &lt; overTemp − thresholdDiff, false?</p>',
 o:['70','69','65','72'],a:2,
 why:'c is false when 63 &lt; overTemp − 5 fails, that is overTemp ≤ 68. Of these, only 65 works: 63 &lt; 60 is false.',
 miss:{0:{why:'With 70, 63 &lt; 65 is true, so c stays true. That is the PC-true value, where c was meant to be true.',tag:'backward-reuse-old'},1:{why:'With 69, 63 &lt; 64 is true. 69 is dTemp\'s value, but clause c compares against overTemp.',tag:'backward-wrong-variable'},3:{why:'With 72, 63 &lt; 67 is true. 72 is the value that makes c true once curTemp is 66.',tag:'backward-reuse-old'}},
 whyNot:{0:'63 &lt; 65 is true.',1:'63 &lt; 64 is true.',3:'63 &lt; 67 is true.'},
 hint:'Substitute curTemp = 63 and thresholdDiff = 5 into the clause and solve for overTemp.'},

/* ===================== 6 Transformation and side effects ===================== */
{id:'transform-and',s:6,t:'Transformation and side effects',h:'Rewriting a predicate into nested ifs does not give ACC',
 idea:'<p>Active clause coverage is seen as expensive, so one tempting shortcut is to <b>transform</b> the program: rewrite every multi-clause predicate as nested ifs with one clause each, then just test the branches. The hope is that branch tests on the rewrite equal ACC on the original. We advise against it for two reasons: the rewrite has a more complicated structure, often with repeated statements, which hurts reliability and maintenance; and its tests are not equivalent.</p>'+
  '<p>Take if (a &amp;&amp; b) S1; else S2;. CACC needs (t, t), (t, f) and (f, t). The nested version on the right needs, for predicate coverage, (t, t) to reach S1, (t, f) for the first S2, and (f, f) or (f, t) for the second S2. Choosing (f, f) is allowed, and then a never decides p: CACC is missed. The copied S2 is the classic bad practice the rewrite introduces.</p>',
 b:ch12_code(['if (a && b)','   S1;','else','   S2;'])+ch12_code(['if (a)','{','   if (b)','      S1;','   else','      S2;','}','else','   S2;'])+
  ch12_cap('The original and a functionally equivalent nested version. S1 and S2 may be statements, blocks or calls.'),
 key:'Nested if (a) { if (b) S1; else S2; } else S2; lets PC pick (f, f), which misses CACC for a.'},

{id:'transform-abc',s:6,t:'Transformation and side effects',h:'A bigger rewrite: neither criterion subsumes the other',
 idea:'<p>For if ((a &amp;&amp; b) || c) S1; else S2; the mechanical rewrite tests a, then b, then c on every path: eight leaves holding five copies of S1 and two of S2, cumbersome and error-prone. Predicate coverage on it equals combinatorial coverage of the original. A clever programmer, or an optimising compiler, simplifies it to the nested code on the right, still far harder to read and maintain than one line.</p>'+
  '<p>Now compare. CACC on the original uses rows 2, 3, 4 and 6. Predicate coverage on the simplified rewrite can be met by rows 1, 3, 4, 5 and 8. Choose rows and follow the branches each one takes. Rows 1, 5 and 8 are not in the CACC set, and rows 2 and 6 are not in the PC set. Predicate coverage of the rewrite <b>does not subsume</b> CACC of the original, and CACC does not subsume it.</p>',
 b:'<div id="ch12-tx"></div>',after:'ch12_tx',
 key:'((a && b) || c): CACC rows 2, 3, 4, 6; PC on the nested rewrite rows 1, 3, 4, 5, 8. Neither subsumes the other.'},

{id:'side-effects',s:6,t:'Transformation and side effects',h:'Side effects in predicates',
 idea:'<p>One more difficulty arises when a predicate holds the same clause twice and a clause between them has a <b>side effect</b>: it changes a variable that the repeated clause reads. Take A &amp;&amp; (B || A). We expect the program to check A, then B, and, if B is false, A again. Now suppose B is a method call, changeVar(A), that changes the value of A while it runs.</p>'+
  '<p>The two occurrences of A can then have different values in one evaluation. How can a test control both? Neither the logic testing research nor test automation gives a clear answer, so the tester must treat it as a special case.</p>'+
  '<p>The best advice is social rather than technical: ask the programmer whether she really meant it. Here the rewrite is easy, because A &amp;&amp; (B || A) is logically equivalent to A, as the table on the right shows.</p>',
 b:'<div id="ch12-se"></div>',after:'ch12_se',
 key:'A repeated clause with a side effect between its uses cannot be controlled: ask the programmer. A && (B || A) is equivalent to A.'},

{id:'check-transform',s:6,t:'Check · Transformation',h:'What the nested version misses',src:'book 8.3.4',
 q:'<p>if (a &amp;&amp; b) S1; else S2; is rewritten as if (a) { if (b) S1; else S2; } else S2;. A tester covers every branch of the rewrite with (t, t), (t, f) and (f, f). Which CACC requirement of the original is not met?</p>',
 o:['b true and b false while b determines p','a false while a determines p','p true and p false','a true while a determines p'],a:1,
 why:'a determines a ∧ b only when b is true, so a false needs (f, t). The tester used (f, f), where b is false and a does not decide p.',
 miss:{0:{why:'(t, t) and (t, f) flip b with a true, so b determines p in both: that requirement is met.',tag:'transform-wrong-clause'},2:{why:'(t, t) gives p true and (t, f) gives p false, so predicate coverage holds; the gap is in clause a.',tag:'transform-pc-confused'},3:{why:'(t, t) has a true with b true, so a determines p there: that requirement is met.',tag:'transform-wrong-clause'}},
 whyNot:{0:'b is covered by (t, t) and (t, f).',2:'p is true once and false twice.',3:'(t, t) meets it.'},
 hint:'Where does a determine a ∧ b? Is that row in the test set with a false?'},

{id:'finish',s:6,t:'Finish',finish:true}
);

/* step players (values checked in _verify/keys.js) */
var ch12_PCB=[
 {show:'<p class="ch12-st"><b>1. The row.</b> p true; the simplest row is a = b = c = d = true. dTemp is already 69 (setup).</p>',why:'Start from the truth values the criterion needs, not from the inputs.'},
 {show:'<p class="ch12-st"><b>2. Clause a.</b> curTemp &lt; dTemp − thresholdDiff becomes curTemp &lt; 69 − thresholdDiff. Take thresholdDiff = 5, so curTemp &lt; 64: curTemp = 63.</p>',why:'Substitute the fixed value (dTemp = 69), then choose the free ones.'},
 {show:'<p class="ch12-st"><b>3. Clause b.</b> override = true: a person has typed in a temperature.</p>',why:'A boolean variable is set directly.'},
 {show:'<p class="ch12-st"><b>4. Clause c.</b> curTemp &lt; overTemp − thresholdDiff with curTemp = 63 and thresholdDiff = 5 already fixed: 63 &lt; overTemp − 5, so overTemp &gt; 68: overTemp = 70.</p>',why:'Clause c shares curTemp and thresholdDiff with a, so only overTemp is free.'},
 {show:'<p class="ch12-st"><b>5. Clause d.</b> timeSinceLastRun &gt; minLag. minLag = 10, so timeSinceLastRun = 12.</p>',why:'minLag is the heater maker\'s rest time, taken as 10 minutes.'},
 {show:'<p class="ch12-st"><b>6. The test.</b> setSetting(MORNING, WEEKDAY, 69); setPeriod(MORNING); setDay(WEEKDAY); curTemp 63, thresholdDiff 5, override true, overTemp 70, minLag 10, timeSinceLastRun 12. <b>Expected: turnHeaterOn returns true.</b></p>',why:'Criterion PC, value true, predicate lines 28 to 30, expected output true.'}];
var ch12_CB=[
 {show:'<p class="ch12-st"><b>Test 3, row f T t t.</b> Shared: dTemp 69, thresholdDiff 5, minLag 10.</p>',why:'b is the major clause and must be true; a false, c true, d true make b decide p.'},
 {show:'<p class="ch12-st"><b>a false.</b> curTemp &lt; 69 − 5 must fail: curTemp ≥ 64. Take curTemp = 66.</p>',why:'The value from the CC false test.'},
 {show:'<p class="ch12-st"><b>c true, recheck.</b> With overTemp 70: 66 &lt; 70 − 5 = 65 is false. c broke. Need 66 &lt; overTemp − 5, so overTemp &gt; 71: overTemp = 72.</p>',why:'a and c share curTemp, so raising curTemp for a broke c.'},
 {show:'<p class="ch12-st"><b>b true, d true.</b> override = true; timeSinceLastRun = 12. <b>Expected: true.</b></p>',why:'Test 3: curTemp 66, override true, overTemp 72, timeSinceLastRun 12.'},
 {show:'<p class="ch12-st"><b>Test 4, row f F t t.</b> The same values with override = false. a false and b false make the left side false. <b>Expected: false.</b></p>',why:'Only b changed and the result flipped: b determines p.'}];
