/* SWE 326 Chapter 12: concept items (multiple choice), one miss reason and tag per wrong option. The book's exercises
   8.3 are problem sets in courses/swe326/booklets/ex-8-3-* (ch12/_verify/gen_sets.js, keys_q8_q9.js, keys_q10_q11.js).
   Values checked in ch12/_verify/keys.js. Every item shows the code or table it names. */
var QB_INFO={title:'Practice questions',chapter:'Chapter 12',skipped:'Inactive clause coverage (RICC) and MUMCUT are not part of this course.'};

function ch12q_esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
/* the book's line numbers in a gutter; a null line prints a vertical ellipsis for skipped lines */
function ch12q_pre(lines,start){var n=start;return '<pre class="code">'+lines.map(function(l){if(l===null)return '   ⋮';var s=(n<10?' ':'')+n+'  '+ch12q_esc(l);n++;return s}).join('\n')+'</pre>'}
var ch12q_TH=['   int dTemp = pSet.getSetting (period, day);','',
 '   if (((curTemp < dTemp - thresholdDiff) ||','        (override && curTemp < overTemp - thresholdDiff)) &&','        (timeSinceLastRun > minLag))',
 '   { // Turn on the heater','      // How long? Assume 1 minute per degree (Fahrenheit)','      int timeNeeded = curTemp - dTemp;','      if (override)','         timeNeeded = curTemp - overTemp;',
 '      setRunTime (timeNeeded);','      setHeaterOn (true);','      return (true);','   }','   else','   {','      setHeaterOn (false);','      return (false);','   }'];
var ch12q_ABCD='<p>Clauses: a = curTemp &lt; dTemp − thresholdDiff, b = override, c = curTemp &lt; overTemp − thresholdDiff, d = timeSinceLastRun &gt; minLag; p = (a ∨ (b ∧ c)) ∧ d.</p>';
function ch12q_tt(strike){var h='<table class="plain"><tr><th>Row</th><th>a</th><th>b</th><th>c</th><th>p = (a ∨ b) ∧ c</th></tr>';
  for(var i=0;i<8;i++){var a=!(i&4),b=!(i&2),c=!(i&1),x=(strike||[]).indexOf(i+1)>=0;h+='<tr'+(x?' style="text-decoration:line-through;opacity:.55"':'')+'><td>'+(i+1)+'</td><td>'+(a?'T':'F')+'</td><td>'+(b?'T':'F')+'</td><td>'+(c?'T':'F')+'</td><td><b>'+((a||b)&&c?'T':'F')+'</b></td></tr>'}
  return h+'</table>'}

QB.push(
/* ---------- Satisfying values ---------- */
{id:'W12-N1',from:'new',sec:1,kind:'mcq',form:'Generated: satisfying values',src:'book 8.1.6',ansFrom:'ours',
 prompt:'<p>In the predicate below, a is x &lt; y, b is the boolean done, and c is list.contains(str).</p><pre class="code">if ((x &lt; y || done) &amp;&amp; list.contains (str))</pre><p>Which values give the row a = F, b = T, c = T?</p>',
 o:['x = 3, y = 5, done = true, list = [Rat, Cat], str = Cat','x = 5, y = 3, done = true, list = [Rat, Cat], str = Cat','x = 5, y = 3, done = false, list = [Rat, Cat], str = Cat','x = 5, y = 3, done = true, list = [Rat, Cat], str = Dog'],a:1,
 miss:{0:{why:'3 &lt; 5 is true, so a is true here. a false needs x ≥ y.',tag:'refine-comparison-reversed'},2:{why:'done = false makes b false; the row asks for b true.',tag:'refine-wrong-clause'},3:{why:'Dog is not in the list, so c is false; the row asks for c true.',tag:'refine-wrong-clause'}},
 why:'5 &lt; 3 is false (a = F), done is true (b = T), and the list holds Cat (c = T).',
 whyNot:{0:'a is true.',2:'b is false.',3:'c is false.'}},

{id:'W12-N2',from:'new',sec:1,kind:'mcq',form:'Generated: infeasible rows',src:'book 8.1.6',ansFrom:'ours',
 prompt:'<p>For p = (a ∨ b) ∧ c, clause c determines p in rows 1 to 6. Suppose the program can never produce rows 2, 3 and 6 (struck below). What happens to the active clause criteria for clause c?</p>'+ch12q_tt([2,3,6]),
 o:['Both CACC and RACC can still be met','CACC becomes infeasible, but RACC can still be met','Both CACC and RACC become infeasible','RACC becomes infeasible, but CACC can still be met'],a:3,
 miss:{0:{why:'RACC for c needs a pair with a and b fixed: (1, 2), (3, 4) or (5, 6). Each uses a struck row, so none is left.',tag:'racc-infeasible-missed'},1:{why:'That is the wrong way round. CACC lets the minor clauses change, so (1, 4) and (5, 4) remain; RACC is the stricter one.',tag:'subsume-direction'},2:{why:'CACC does not need the minor clauses fixed: (1, 4) and (5, 4) still flip p with c deciding it.',tag:'racc-minors-same'}},
 why:'RACC pairs for c are (1, 2), (3, 4), (5, 6), all using a struck row. CACC pairs (1, 4) and (5, 4) remain.',
 whyNot:{0:'Every RACC pair is gone.',1:'Reversed: CACC is the looser criterion.',2:'CACC still has (1, 4) and (5, 4).'}},

/* ---------- Predicates from code ---------- */
{id:'W12-N3',from:'new',sec:2,kind:'mcq',form:'Generated: getting there',src:'book 8.3 intro',ansFrom:'ours',
 prompt:'<p>Logic coverage of program code is mostly used in unit and module testing, not on whole programs. Which reason explains this?</p>',
 o:['Most predicates in real programs have only one clause','Short-circuit evaluation hides clauses from the tests','Active clause coverage needs too many tests on large predicates','Internal variables must be traced back to inputs, often undecidable'],a:3,
 miss:{0:{why:'True, but that only makes every criterion collapse to predicate coverage; it says nothing about program size.',tag:'one-clause-reason'},1:{why:'Short circuit affects which clauses are evaluated in one test, at any level; it is not why the criteria stay at unit level.',tag:'short-circuit-is-cause'},2:{why:'ACC needs about two tests per clause, which grows slowly. The cost of reaching and controlling the decision is what grows with program size.',tag:'acc-cost-reason'}},
 why:'Reaching a decision and controlling the internal variables its clauses read gets harder as the program grows; controlling them is undecidable in general.',
 whyNot:{0:'That explains the collapse to PC, not the unit-level use.',1:'Short circuit is a per-test effect.',2:'ACC grows only linearly with the clauses.'}},

/* ---------- Reachability and dTemp ---------- */
{id:'W12-N4',imp:1,keyWhy:'Reachability conditions with negation are the first step of a ch12 problem.',from:'new',sec:3,kind:'mcq',form:'Generated: reachability',src:'book 8.3, Table 8.2',ansFrom:'ours',
 prompt:'<p>In turnHeaterOn() below, what is the reachability condition of the else block (lines 40 to 44)?</p>'+ch12q_pre(ch12q_TH,26)+ch12q_ABCD,
 o:['¬d ∨ (¬a ∧ (¬b ∨ ¬c))','¬c ∨ (¬a ∧ (¬b ∨ ¬d))','¬a ∧ (¬b ∨ ¬c) ∧ ¬d','¬d ∧ (¬a ∨ (¬b ∧ ¬c))'],a:0,
 miss:{1:{why:'This swaps c and d. With a, b, d true and c false, p is true and the if runs, yet this form is true through ¬c.',tag:'reach-negation-swap'},2:{why:'De Morgan turns the outer ∧ into ∨: ¬(X ∧ d) = ¬X ∨ ¬d, not ¬X ∧ ¬d.',tag:'demorgan-kept-op'},3:{why:'Each literal is negated but the operators were not flipped; De Morgan flips every ∧ and ∨.',tag:'demorgan-kept-op'}},
 why:'The else runs when p is false: ¬((a ∨ (b ∧ c)) ∧ d) = ¬d ∨ ¬(a ∨ (b ∧ c)) = ¬d ∨ (¬a ∧ (¬b ∨ ¬c)).',
 whyNot:{1:'c and d are swapped.',2:'The outer operator must become ∨.',3:'The operators were not flipped.'}},

{id:'W12-N5',from:'new',sec:3,kind:'mcq',form:'Generated: reachability',src:'book 8.3, Table 8.2',ansFrom:'ours',
 prompt:'<p>Predicate coverage of line 34 needs b true in one test and b false in another. Which pair of rows (a, b, c, d) does it? The code is below.</p>'+ch12q_pre(ch12q_TH,26)+ch12q_ABCD,
 o:['(T, T, T, T) and (F, F, T, T)','(T, T, T, T) and (T, T, F, T)','(T, T, T, T) and (T, F, T, T)','(T, T, T, T) and (T, F, T, F)'],a:2,
 miss:{0:{why:'With a and b false, p is false, so line 34 is never reached: b is not tested there.',tag:'reach-ignored'},1:{why:'This changes c, not b. b is true in both rows, so line 34 is never false.',tag:'refine-wrong-clause'},3:{why:'d false makes p false, so the run takes the else and never reaches line 34.',tag:'reach-ignored'}},
 why:'Line 34 is reached only when p is true. With b false, p true needs a and d true: (T, F, T, T).',
 whyNot:{0:'Line 34 is not reached in the second row.',1:'b never changes.',3:'d false skips the if block.'}},

{id:'W12-N6',imp:1,keyWhy:'Internal variables cannot be set directly.',from:'new',sec:3,kind:'mcq',form:'Generated: internal variables',src:'book 8.3 (dTemp)',ansFrom:'ours',
 prompt:'<p>Clause a reads dTemp, which line 26 sets by calling pSet.getSetting(period, day):</p>'+ch12q_pre(ch12q_TH.slice(0,3),26)+'<p>A test needs dTemp = 69. What should it do?</p>',
 o:['Replace line 26 with int dTemp = 69; and recompile','Store 69 with setSetting, then select that period and day','Leave it: a local variable like dTemp cannot be controlled','Set curTemp to 69, so that clause a compares against 69'],a:1,
 miss:{0:{why:'Then each test needs a recompile, and the method under test is no longer the one that is deployed.',tag:'control-edit-code'},2:{why:'A local variable can still be controlled through the program state that computes it; that is the point of the setup calls.',tag:'internal-uncontrollable'},3:{why:'curTemp is a different variable. dTemp still comes from getSetting, whatever curTemp is.',tag:'backward-wrong-variable'}},
 why:'Setting the state (setSetting, setPeriod, setDay) makes the real call on line 26 return 69, so the deployed method is tested.',
 whyNot:{0:'It tests a changed method.',2:'It can be controlled through state.',3:'Wrong variable.'}},

/* ---------- PC and CC ---------- */
{id:'W12-N7',from:'new',sec:4,kind:'mcq',form:'Generated: solving for inputs',src:'book 8.3.1',ansFrom:'ours',
 prompt:'<p>When should the values of "don\'t care" inputs be chosen, those a criterion leaves free for a test?</p>',
 o:['First, so the clause values are fixed early','Never: any value will do, since the criterion ignores them','After reachability has been determined','Only for clauses that short circuit skips'],a:2,
 miss:{0:{why:'Choosing early can fix a value that the test later needs to reach the decision, and reachability may then fail.',tag:'dontcare-too-early'},1:{why:'An input the clause ignores may still decide whether the run reaches the decision at all.',tag:'dontcare-any'},3:{why:'Don\'t-care values come from the criterion, not from short circuit; any free input may matter for reachability.',tag:'short-circuit-is-cause'}},
 why:'Some inputs are free for the test requirement yet needed to reach the decision, so they are chosen once reachability is known.',
 whyNot:{0:'Too early.',1:'They may decide reachability.',3:'Not tied to short circuit.'}},

{id:'W12-N8',imp:1,keyWhy:'Java short-circuit evaluation changes which clauses run.',from:'new',sec:4,kind:'mcq',form:'Generated: short circuit',src:'book 8.3.2',ansFrom:'ours',
 prompt:'<p>Java evaluates the predicate below with every clause true. Which clauses does it actually evaluate?</p><pre class="code">if ((a || (b &amp;&amp; c)) &amp;&amp; d)</pre>',
 o:['a, b, c and d','a and d','a only','b, c and d'],a:1,
 miss:{0:{why:'With a true, the || is already true, so (b &amp;&amp; c) is skipped.',tag:'short-circuit-ignored'},2:{why:'The left side being true does not settle the &amp;&amp;: d must still be read.',tag:'short-circuit-overreach'},3:{why:'Java reads left to right: a is evaluated first, and once it is true, b and c are skipped.',tag:'java-eval-order'}},
 why:'a is true, so b &amp;&amp; c is skipped; the left side is true, so d is evaluated. Only a and d.',
 whyNot:{0:'b and c are skipped.',2:'d is still needed.',3:'a comes first.'}},

{id:'W12-N9',from:'new',sec:4,kind:'mcq',form:'Generated: solving for inputs',src:'book 8.3.2',ansFrom:'ours',
 prompt:'<p>Clause c is curTemp &lt; overTemp − thresholdDiff. A test already has curTemp = 66 and thresholdDiff = 5. Which overTemp makes c true?</p>',
 o:['70','71','72','67'],a:2,
 miss:{0:{why:'66 &lt; 65 is false. 70 worked when curTemp was 63; the shared variable has since moved.',tag:'backward-reuse-old'},1:{why:'66 &lt; 66 is false: the inequality is strict, so overTemp must exceed 71.',tag:'boundary-strict'},3:{why:'66 &lt; 62 is false. 67 is the value that makes c false.',tag:'pc-true-false-swap'}},
 why:'66 &lt; overTemp − 5 needs overTemp &gt; 71, so 72.',
 whyNot:{0:'66 &lt; 65 is false.',1:'66 &lt; 66 is false.',3:'66 &lt; 62 is false.'}},

/* ---------- CACC ---------- */
{id:'W12-N10',from:'new',sec:5,kind:'mcq',form:'Generated: CACC rows',src:'book 8.3.3, Table 8.4',ansFrom:'ours',
 prompt:'<p>The CACC rows for p = (a ∨ (b ∧ c)) ∧ d are below, major clause in capitals. How many tests does this need?</p><table class="plain"><tr><th>Major</th><th>a</th><th>b</th><th>c</th><th>d</th></tr><tr><td>a</td><td><b>T</b></td><td>t</td><td>f</td><td>t</td></tr><tr><td>a</td><td><b>F</b></td><td>t</td><td>f</td><td>t</td></tr><tr><td>b</td><td>f</td><td><b>T</b></td><td>t</td><td>t</td></tr><tr><td>b</td><td>f</td><td><b>F</b></td><td>t</td><td>t</td></tr><tr><td>c</td><td>f</td><td>t</td><td><b>T</b></td><td>t</td></tr><tr><td>c</td><td>f</td><td>t</td><td><b>F</b></td><td>t</td></tr><tr><td>d</td><td>t</td><td>t</td><td>t</td><td><b>T</b></td></tr><tr><td>d</td><td>t</td><td>t</td><td>t</td><td><b>F</b></td></tr></table>',
 o:['6','8','7','4'],a:0,
 miss:{1:{why:'Two rows repeat a truth assignment: a false equals c false (F t f t), and b true equals c true (f T t t). A repeat is one test.',tag:'duplicates-kept'},2:{why:'There are two duplicates, not one: F t f t appears twice and f t t t appears twice.',tag:'duplicates-half'},3:{why:'Each clause needs its own true row and false row with p differing; one row per clause cannot show any clause deciding p both ways.',tag:'one-test-per-clause'}},
 why:'Eight rows with two repeated assignments: six distinct tests.',
 whyNot:{1:'Duplicates are counted twice.',2:'Only one duplicate removed.',3:'Too few to pair every clause.'}},

{id:'W12-N11',from:'new',sec:5,kind:'mcq',form:'Generated: determination',src:'book 8.3.3',ansFrom:'ours',
 prompt:'<p>For p = (a ∨ (b ∧ c)) ∧ d, under which condition does clause b determine p?</p>',
 o:['c ∧ d','¬a ∧ c ∧ d','¬a ∧ b ∧ d','a ∨ (b ∧ c)'],a:1,
 miss:{0:{why:'If a is true, the left side is true whatever b is, so b does not decide p. a must be false.',tag:'det-minors-false'},2:{why:'That is p<sub>c</sub>: it names b, the major clause, as a condition. For b, c must be true.',tag:'pc-has-major'},3:{why:'That is p<sub>d</sub>, the condition for d to decide p.',tag:'det-wrong-clause'}},
 why:'p<sub>b</sub> = p<sub>b=true</sub> ⊕ p<sub>b=false</sub> = ((a ∨ c) ∧ d) ⊕ (a ∧ d) = ¬a ∧ c ∧ d.',
 whyNot:{0:'a must be false.',2:'That is p<sub>c</sub>.',3:'That is p<sub>d</sub>.'}},

/* ---------- Transformation and side effects ---------- */
{id:'W12-N12',from:'new',sec:6,kind:'mcq',form:'Generated: transformation',src:'book 8.3.4',ansFrom:'ours',
 prompt:'<p>The predicate in if ((a &amp;&amp; b) || c) S1; else S2; is rewritten as the nested code below. CACC on the original uses rows 2, 3, 4, 6; predicate coverage of every if in the rewrite can be met by rows 1, 3, 4, 5, 8 (rows numbered from TTT = 1). What follows?</p><pre class="code">if (a)\n   if (b)\n      S1;\n   else\n      if (c)\n         S1;\n      else\n         S2;\nelse\n   if (c)\n      S1;\n   else\n      S2;</pre>',
 o:['PC of the rewrite subsumes CACC of the original','CACC of the original subsumes PC of the rewrite','They are equivalent: both programs behave the same','Neither subsumes the other; each misses rows'],a:3,
 miss:{0:{why:'More tests is not more coverage: rows 2 and 6 are missing from the rewrite\'s set, so CACC is not met.',tag:'subsume-more-tests'},1:{why:'Rows 1, 5 and 8 are not in the CACC set, so meeting CACC does not guarantee covering the rewrite\'s branches.',tag:'subsume-direction'},2:{why:'Same behaviour does not mean the same test requirements: the two criteria pick different rows.',tag:'transform-equivalent'}},
 why:'Each set misses rows the other uses (2, 6 against 1, 5, 8), so neither criterion subsumes the other.',
 whyNot:{0:'Rows 2 and 6 are missing.',1:'Rows 1, 5, 8 are missing.',2:'Different rows.'}},

{id:'W12-N13',from:'new',sec:6,kind:'mcq',form:'Generated: side effects',src:'book 8.3.5',ansFrom:'ours',
 prompt:'<p>In the predicate below, B is a call, changeVar(A), that changes A while it runs.</p><pre class="code">if (A &amp;&amp; (B || A))</pre><p>What is the best way to handle it when testing?</p>',
 o:['Ask the programmer; A &amp;&amp; (B || A) equals A anyway','Test A true and false as usual; the side effect is harmless','Use RACC, which keeps the other clauses fixed','Replace changeVar with a stub that leaves A alone'],a:0,
 miss:{1:{why:'The two reads of A can differ in one run, so "A true" is not one value the test can set.',tag:'side-effect-ignored'},2:{why:'RACC fixes clause values between tests; it cannot stop B from changing A inside one evaluation.',tag:'criterion-fixes-control'},3:{why:'A stub changes the code under test, so the deployed behaviour is no longer tested.',tag:'control-edit-code'}},
 why:'No technique controls both reads. Ask the programmer; here the predicate simplifies to A.',
 whyNot:{1:'The side effect matters.',2:'Criteria cannot control it.',3:'Changes the code under test.'}}
);
