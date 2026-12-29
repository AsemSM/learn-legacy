/* SWE 326 Chapter 11: Logic coverage (deck 11; book 8.1 without 8.1.3 inactive clauses and 8.1.6, which is ch12).
   Plan: STORY.md. Figures come from the test-logic system (flip, truthTable, comparator, pairMatrix, xorStepper), plus
   one-offs in widgets.js (a ∨ b row picker, XOR reference, subsumption graph, predicate select for the stepper, the
   whole-procedure step player). Slide ids are stable; never rename them. */
var LESSON={name:'Logic coverage: when does each clause decide the predicate',
  sections:['Start','Predicates and clauses','Predicate and clause coverage','Active clauses','GACC, CACC and RACC',
    'Infeasibility and subsumption','Determination by XOR','Row pairs'],
  keyPoints:[
   'A predicate is an expression that evaluates to a boolean value; a clause is a predicate with no logical operators.',
   'PC: each predicate true and false. CC: each clause true and false. Neither subsumes the other (p = a ∨ b: {2, 3} meets CC only, {2, 4} meets PC only). CoC: every row, 2<sup>N</sup> tests.',
   'The major clause c<sub>i</sub> determines p when the minor clauses are set so that flipping c<sub>i</sub> flips p. ACC: for each clause, two tests with it active, one true and one false.',
   'GACC: minor clauses may differ (does not subsume PC: a ↔ b with {TT, FF}). CACC: p must differ between the two tests. RACC: minor clauses identical.',
   'a ∧ (b ∨ c), clause a: GACC 9 pairs, CACC 9, RACC 3 ((1, 5), (2, 6), (3, 7)).',
   'Subsumption: CoC, then RACC, CACC, GACC, CC in a chain; CACC also subsumes PC. Infeasible requirements are recognised and set aside (best effort).',
   'p<sub>c</sub> = p<sub>c=true</sub> ⊕ p<sub>c=false</sub>; c determines p exactly where p<sub>c</sub> is true. p<sub>c</sub> = false means c is redundant.',
   'Procedure: clauses, p<sub>c</sub> per clause, truth table with p<sub>c</sub> columns, then GACC pairs (c true and false, p<sub>c</sub> true in both), CACC (p differs), RACC (minors equal).'],
  reading:'Introduction to Software Testing, 2nd edition: section 8.1 (without 8.1.3)'};

function ch11_esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function ch11_tab(head,rows,cls){return '<table class="plain ch11-tab'+(cls?' '+cls:'')+'">'+(head?'<tr>'+head.map(function(h){return '<th>'+h+'</th>'}).join('')+'</tr>':'')+
  rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</table>'}
function ch11_def(name,text){return '<p class="ch11-def"><b>'+name+':</b> '+text+'</p>'}
function ch11_cap(t){return '<p class="muted ch11-cap">'+t+'</p>'}
var ch11_P8='((a &lt; b) ∨ D) ∧ (m &gt;= n*o)';

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 326 · Chapter 11',h:'Logic coverage: testing each clause where it decides the outcome',hero:true,
 idea:'<p>Every <code>if</code> in a program, every guard on a state machine transition and many requirements hold a logical expression such as '+ch11_P8+'. Each part of it can be wrong: a &lt; where &lt;= was meant, a missing negation, an and that should be an or. With N parts there are 2<sup>N</sup> ways to set them true or false, far too many once N grows.</p>'+
  '<p>This chapter answers one question: <b>which few tests show that every part really does its job?</b> It moves from the simplest criteria (make the whole expression true and false) to three that test each part exactly where it alone decides the result, and then to two hand methods for finding those places: a formula built with exclusive or, and the truth table.</p>'+
  '<p>The written exam asks for these procedures by hand, so each one is done in full on the course\'s own predicates.</p>',
 b:ch11_tab(['Section','What you will be able to do'],[
   ['Predicates and clauses','Find the clauses of any predicate'],
   ['Predicate and clause coverage','Give tests for PC, CC and CoC; show neither PC nor CC subsumes the other'],
   ['Active clauses','Say when a clause determines a predicate'],
   ['GACC, CACC and RACC','Decide which criteria a pair of rows meets; count the pairs'],
   ['Infeasibility and subsumption','Spot impossible rows; read the subsumption graph'],
   ['Determination by XOR','Derive and simplify p<sub>c</sub> line by line'],
   ['Row pairs','Write the truth table with p<sub>c</sub> columns and list every pair']]),
 key:'Test each clause where it alone decides the predicate, and find those places by XOR or by truth table.'},

/* ===================== 1 Predicates and clauses ===================== */
{id:'where-logic',s:1,t:'Predicates and clauses',h:'Logical expressions come from code, state machines and requirements',
 idea:'<p>Logical expressions appear wherever software makes a decision. The most familiar source is a program: the statement on the right, which calls <code>o.m()</code> or <code>o.n()</code>, decides with the expression ((a &gt; b) ∨ C) ∧ (x &lt; y). A guard on a finite state machine transition is another source: the transition "button2 = true (when gear = park)" fires on gear = park ∧ button2 = true. A precondition in a specification is a third, and so are decisions in UML activity graphs, informal requirements and SQL queries.</p>'+
  '<p>Because these expressions steer what the software does, the US Federal Aviation Administration requires them to be covered by tests in safety-critical software. A test gives each part of the expression a truth value, so testing an expression means choosing <b>some subset</b> of all its possible truth assignments. The whole chapter is about choosing that subset well.</p>',
 b:ch11_tab(['Where it comes from','The logical expression'],[
   ['Program decision<br><code>if (((a &gt; b) || C) &amp;&amp; (x &lt; y))</code><br><code>&nbsp;&nbsp;o.m(); else o.n();</code>','((a &gt; b) ∨ C) ∧ (x &lt; y)'],
   ['State machine transition<br>button2 = true (when gear = park)','gear = park ∧ button2 = true'],
   ['Precondition<br>"stack not full AND object reference parameter not null"','¬stackFull() ∧ newObj ≠ null'],
   ['Also','decisions in UML activity graphs, requirements, SQL queries']]),
 key:'Logic expressions come from program decisions, FSM guards, activity graph decisions, requirements and SQL queries.'},

{id:'predicate-clause',s:1,t:'Predicates and clauses',h:'A predicate is built from clauses joined by logical operators',
 idea:'<p>Two words carry the whole chapter. A <b>predicate</b> is an expression that evaluates to a boolean value. It may contain boolean variables, non-boolean variables compared with &gt;, &lt;, ==, &gt;=, &lt;= or !=, and boolean function calls. Its internal structure comes from the six logical operators on the right. ¬ binds tightest, then ∧, then ∨; parentheses settle anything less obvious.</p>'+
  '<p>A <b>clause</b> is a predicate with no logical operators: the smallest piece that is true or false on its own. So (a &lt; b) ∨ f (z) ∧ D ∧ (m &gt;= n*o) has four clauses. The * inside n*o is arithmetic, not logic, so m &gt;= n*o stays one clause, and != is a comparison, not a negation.</p>'+
  '<p>We write <b>P</b> for the set of predicates under test, p for one of them, <b>C</b> for the set of all their clauses, C<sub>p</sub> for the clauses of p, and c for a single clause. Coverage follows meaning, not spelling: logically equivalent ways of writing p give the same test requirements.</p>',
 b:ch11_tab(['Operator','Name'],[['¬','negation'],['∧','and'],['∨','or'],['→','implication'],['⊕','exclusive or'],['↔','equivalence']],'ch11-ops')+
  ch11_tab(['Clause of (a &lt; b) ∨ f (z) ∧ D ∧ (m &gt;= n*o)','Kind'],[['a &lt; b','relational expression'],['f (z)','boolean-valued function'],['D','boolean variable'],['m &gt;= n*o','relational expression']]),
 key:'A clause is a predicate with no logical operators; (a < b) ∨ f (z) ∧ D ∧ (m >= n*o) has four.'},

{id:'check-clauses',s:1,t:'Check · Clauses',h:'Count the clauses',
 q:'<p>How many clauses does this predicate have?</p><p class="ch11-eq">(isOpen ∨ (count &gt;= limit * 2)) ∧ ¬valid (id) ∧ (s != t)</p>',
 o:['3','4','5','7'],a:1,
 why:'The clauses are isOpen, count &gt;= limit * 2, valid (id) and s != t. The ¬ is an operator applied to the clause valid (id); * is arithmetic inside one relational clause; != is one comparison.',
 miss:{0:{why:'That drops valid (id) because it is negated. ¬ is an operator; the clause under it is still a clause.',tag:'negated-not-clause'},2:{why:'That splits s != t, reading the ! as a negation. != is a single comparison, so s != t is one relational clause.',tag:'neq-as-negation'},3:{why:'That counts every name. A relational expression such as count &gt;= limit * 2 is one clause however many variables it holds.',tag:'clause-per-variable'}},
 whyNot:{0:'valid (id) is still a clause; ¬ is applied to it.',2:'s != t is one comparison, not a negation.',3:'Variables are not clauses; each relational expression is one clause.'},
 hint:'A clause is a piece with no ¬, ∧, ∨, →, ⊕ or ↔ inside it.'},

/* ===================== 2 Predicate and clause coverage ===================== */
{id:'pc',s:2,t:'Predicate and clause coverage',h:'Predicate coverage: make each predicate true and false',
 idea:'<p>The simplest criterion looks only at the whole predicate. As in graph coverage, TR is the set of test requirements a criterion produces.</p>'+
  ch11_def('Predicate Coverage (PC)','For each p in P, TR contains two requirements: p evaluates to true, and p evaluates to false.')+
  '<p>Two tests always suffice: for '+ch11_P8+', rows 1 and 2 on the right make p true and then false. When the predicates are a program\'s decisions, PC is exactly edge coverage of its control flow graph.</p>'+
  '<p>PC has an obvious failing: it never looks at the clauses. Rows 1 and 3 also satisfy PC, yet a &lt; b and D are true in both. If a &lt; b were coded wrongly, these tests could not tell.</p>',
 b:ch11_tab(['Test','a &lt; b','D','m &gt;= n*o','p'],[
   ['a = 5, b = 10, D = true, m = 1, n = 1, o = 1','5 &lt; 10: T','T','1 &gt;= 1: T','<b>T</b>'],
   ['a = 10, b = 5, D = false, m = 1, n = 1, o = 1','10 &lt; 5: F','F','1 &gt;= 1: T','<b>F</b>'],
   ['a = 5, b = 10, D = true, m = 1, n = 2, o = 2','5 &lt; 10: T','T','1 &gt;= 4: F','<b>F</b>']])+
  ch11_cap('p = '+ch11_P8+'. Rows 1 and 2 satisfy PC; so do rows 1 and 3, without ever making a &lt; b or D false.'),
 key:'PC: each predicate true once and false once; two tests, but the clauses may never vary.'},

{id:'cc',s:2,t:'Predicate and clause coverage',h:'Clause coverage: make each clause true and false',
 idea:'<p>To reach the clauses, move the requirements down one level.</p>'+
  ch11_def('Clause Coverage (CC)','For each c in C, TR contains two requirements: c evaluates to true, and c evaluates to false.')+
  '<p>For '+ch11_P8+' that is six requirements, two per clause. Work clause by clause, as the table on the right does. a = 5, b = 10 make a &lt; b true and a = 10, b = 5 make it false. D is simply set. m = 1, n = 1, o = 1 make m &gt;= n*o true, and m = 1, n = 2, o = 2 make it false.</p>'+
  '<p>Then gather the true cases into one test and the false cases into another. Two tests cover all six requirements here, because nothing ties the three clauses to each other. CC therefore needs at least two tests. Notice what the gathering ignored: the value of p. Both tests happen to give different values of p here, but nothing in CC asks for that.</p>',
 b:ch11_tab(['Requirement','Values that meet it'],[
   ['a &lt; b = true','a = 5, b = 10'],['a &lt; b = false','a = 10, b = 5'],['D = true','D = true'],['D = false','D = false'],
   ['m &gt;= n*o = true','m = 1, n = 1, o = 1'],['m &gt;= n*o = false','m = 1, n = 2, o = 2']])+
  ch11_tab(['Two tests','p'],[['1) a = 5, b = 10, D = true, m = 1, n = 1, o = 1','T'],['2) a = 10, b = 5, D = false, m = 1, n = 2, o = 2','F']]),
 key:'CC: each clause true once and false once; gather the true cases and the false cases into two tests.'},

{id:'pc-vs-cc',s:2,t:'Predicate and clause coverage',h:'Neither predicate nor clause coverage subsumes the other',
 idea:'<p>It is tempting to think CC is the stronger criterion, since it looks inside the predicate. It is not. Recall that criterion C1 <b>subsumes</b> C2 when every test set that satisfies C1 also satisfies C2. Take p = a ∨ b, whose four possible tests are the rows of the table on the right.</p>'+
  '<p>The test set {2, 3} makes a true then false and b false then true, so it satisfies CC. Yet p is true in both rows: PC fails. The set {2, 4} makes p true and then false, so it satisfies PC, but b is never true: CC fails. One counterexample in each direction proves that <b>neither criterion subsumes the other</b>.</p>'+
  '<p>Pick rows on the right to check both sets. Rows 1 and 4 satisfy both criteria at once, which looks like a cure but is not, as the next section shows.</p>',
 b:'<div id="ch11-pick"></div>',after:'ch11_pick',
 key:'p = a ∨ b: {2, 3} satisfies CC but not PC; {2, 4} satisfies PC but not CC.'},

{id:'coc',s:2,t:'Predicate and clause coverage',h:'Combinatorial coverage: every combination, at a price',
 idea:'<p>The direct cure for the gaps in PC and CC is to try everything.</p>'+
  ch11_def('Combinatorial Coverage (CoC)','For each p in P, TR has test requirements for the clauses in C<sub>p</sub> to evaluate to each possible combination of truth values.')+
  '<p>CoC, also called multiple condition coverage, asks for every row of the <b>truth table</b>, the list of all combinations in a fixed order: row 1 has every clause true, and the rows count down as in binary, the last clause changing fastest.</p>'+
  '<p>CoC is thorough but expensive: N independent clauses give 2<sup>N</sup> rows, 8 for three clauses and 1024 for ten, so it is impractical beyond 3 or 4 clauses. We want to test each clause <b>independently</b> of the others, in about N tests. Saying exactly what "independently" means is the hard part; the next section does it by making clauses active.</p>',
 b:'<div id="ch11-coc"></div>',after:'ch11_coc',
 key:'CoC: all 2<sup>N</sup> rows of the truth table; thorough but impractical past 3 or 4 clauses.'},

{id:'check-pc-cc',s:2,t:'Check · PC and CC',h:'Clause coverage without predicate coverage',
 q:'<p>p = a ∧ b, with rows 1 (TT), 2 (TF), 3 (FT) and 4 (FF). Which test set satisfies clause coverage but not predicate coverage?</p>',
 o:['Rows 1 and 4','Rows 1 and 2','Rows 2 and 3','Rows 2 and 4'],a:2,
 why:'Rows 2 and 3 make a true then false and b false then true, so CC holds. p = a ∧ b is false in both, so p is never true: PC fails.',
 miss:{0:{why:'That set meets both: a and b are each true and false, and p is true in row 1 and false in row 4.',tag:'cc-pc-both-met'},1:{why:'That set meets PC (p is T then F) but not CC: a is true in both rows.',tag:'pc-implies-cc'},3:{why:'That set meets neither: b is never true and p is false in both rows.',tag:'cc-pc-both-met'}},
 whyNot:{0:'Rows 1 and 4 satisfy both criteria.',1:'a is true in both rows, so CC fails, while PC holds.',3:'b is never true, and p is never true.'},
 hint:'For CC each clause needs a T and an F; then check whether p ever becomes true.'},

/* ===================== 3 Active clauses ===================== */
{id:'values-matter',s:3,t:'Active clauses',h:'Clause values do not always make a difference',
 idea:'<p>Clause coverage has a weakness: the values it asks for do not always matter. Look again at the first CC test, where every clause is true: ((5 &lt; 10) ∨ true) ∧ (1 &gt;= 1*1). A Java program would not even evaluate D here, because once a &lt; b is true the || is settled. Yet a &lt; b does not decide p either. Flip it to false on the right and p stays true, since D still holds up the or. In this test only m &gt;= n*o decides p.</p>'+
  '<p>So the test exercises a &lt; b without testing it: if a &lt; b were wrongly coded as a &gt; b, p would come out the same and the fault would go unseen. Set D to false and a &lt; b takes charge: flipping it now flips p. Likewise the set {1, 4} for a ∨ b met both PC and CC, but in row 1 neither clause decides p alone.</p>'+
  '<p>To really test a clause, choose the other values so that the clause is the deciding factor of the predicate. Such a clause is called <b>active</b>.</p>',
 b:'<div id="ch11-flip8"></div>',after:'ch11_flip8',
 key:'In the all-true CC test only m >= n*o decides p. A clause is tested only when it is active.'},

{id:'determination',s:3,t:'Active clauses',h:'A clause determines p when flipping it flips p',
 idea:'<p>To make "deciding factor" precise, focus on one clause at a time. The clause in focus is the <b>major clause</b>, c<sub>i</sub>; every other clause of the predicate is a <b>minor clause</b>, c<sub>j</sub> with j ≠ i. Each clause takes its turn as the major clause.</p>'+
  ch11_def('Determination','Given a major clause c<sub>i</sub> in predicate p, c<sub>i</sub> determines p if the minor clauses c<sub>j</sub> have values so that changing the truth value of c<sub>i</sub> changes the truth value of p.')+
  '<p>For p = A ∨ B: if B is true, p is always true, so A determines p only when B is false (and B only when A is false). For p = A ∧ B: if B is false, p is always false, so A determines p only when B is true. On the right, p = a ∨ (b ∧ c) with major clause a: with b false and c true, flipping a flips p. Make b and c both true and a stops mattering.</p>'+
  '<p>Determination does not ask the major clause to equal p. In p = ¬a, clause a determines p in every test, yet the two always differ.</p>',
 b:'<div id="ch11-flip"></div>',after:'ch11_flip',
 key:'c<sub>i</sub> determines p when the minor clauses are set so that flipping c<sub>i</sub> flips p.'},

{id:'acc',s:3,t:'Active clauses',h:'Active clause coverage: each clause true and false while it determines p',
 idea:ch11_def('Active Clause Coverage (ACC)','For each p in P and each major clause c<sub>i</sub> in C<sub>p</sub>, choose minor clauses c<sub>j</sub>, j ≠ i, so that c<sub>i</sub> determines p. TR has two requirements for each c<sub>i</sub>: c<sub>i</sub> evaluates to true and c<sub>i</sub> evaluates to false.')+
  '<p>Read the quantifiers. <b>Each</b> clause takes a turn as the major clause, and <b>each</b> gets two requirements, both with the clause active. For p = a ∨ b, a determines p exactly when b is false, so clause a needs (a = true, b = false) and (a = false, b = false). Clause b needs (a = false, b = true) and (a = false, b = false). That is four requirements, but two are the same test, so three distinct tests satisfy ACC (right).</p>'+
  '<p>Such overlap is common: a predicate with n clauses needs at least n tests and at most 2n. ACC is close to how early papers described MCDC (modified condition decision coverage), a technique long used in aviation. It also hides an ambiguity that confused testers for years.</p>',
 b:ch11_tab(['Major clause','a','b'],[['c<sub>i</sub> = a','<b>T</b>','f'],['','<b>F</b>','f'],['c<sub>i</sub> = b','f','<b>T</b>'],['','f','<b>F</b>']],'ch11-acc')+
  ch11_cap('Major clause values in bold capitals, minor clause values in lower case. The rows (F, f) and (f, F) are the same test, a = false, b = false, so three tests satisfy ACC: TF, FT and FF.'),
 key:'ACC: for each clause, one test with it true and one with it false, both with it determining p.'},

{id:'ambiguity',s:3,t:'Active clauses',h:'Must the minor clauses keep their values?',
 idea:'<p>ACC says to choose minor values so that the major clause determines p, once with it true and once with it false. It does not say whether the minor clauses must be the <b>same</b> in those two tests.</p>'+
  '<p>Take p = a ∨ (b ∧ c) with major clause a. The test a = true, b = false, c = true is row 3 of the truth table, and a determines p there because b ∧ c is false. The test a = false, b = false, c = false is row 8, and a determines p there too. p is true in the first and false in the second. But c changed between them. Is this pair allowed?</p>'+
  '<p>The comparator on the right runs the four checks that matter for any pair: does the major clause differ, does it determine p in both rows, does p differ, are the minor clauses equal. This pair passes the first three and fails the last. Thinking the question through gives three separate answers, and each becomes a criterion: the minor clauses do not need to be the same; they must force the predicate to be both true and false; they must be the same.</p>',
 b:'<div id="ch11-amb"></div>',after:'ch11_amb',
 key:'The ambiguity: may the minor clauses change between the two tests of a clause? Three answers, three criteria.'},

{id:'check-determines',s:3,t:'Check · Determination',h:'When does b decide?',
 q:'<p>p = a ∧ (b ∨ c). In which test does clause b determine p?</p>',
 o:['a = T, b = T, c = T','a = F, b = T, c = F','a = T, b = F, c = T','a = T, b = T, c = F'],a:3,
 why:'With a = T and c = F, p has the value of b: b = T gives p = T, b = F gives p = F. Flipping b flips p.',
 miss:{0:{why:'That reads "b and p are both true" as determination. Flip b to false and c still makes b ∨ c true, so p stays true.',tag:'det-means-equal'},1:{why:'That overlooks a = F, which makes p false whatever b is. Under ∧, a false minor clause blocks the major clause.',tag:'and-false-blocks'},2:{why:'That is the same trap from the other side: c = T keeps b ∨ c true, so flipping b changes nothing.',tag:'other-clause-backs-up'}},
 whyNot:{0:'c = T holds b ∨ c up, so b does not matter.',1:'a = F forces p = F.',2:'c = T holds b ∨ c up, so b does not matter.'},
 hint:'Flip b in each option and see whether p changes.'},

/* ===================== 4 GACC, CACC and RACC ===================== */
{id:'gacc',s:4,t:'GACC, CACC and RACC',h:'GACC: the minor clauses may change',
 idea:ch11_def('General Active Clause Coverage (GACC)','For each p in P and each major clause c<sub>i</sub> in C<sub>p</sub>, choose minor clauses c<sub>j</sub>, j ≠ i, so that c<sub>i</sub> determines p. TR has two requirements for each c<sub>i</sub>: c<sub>i</sub> evaluates to true and c<sub>i</sub> evaluates to false. The values chosen for the minor clauses c<sub>j</sub> do not need to be the same when c<sub>i</sub> is true as when c<sub>i</sub> is false.')+
  '<p>The pair of rows 3 and 8 for a ∨ (b ∧ c) is fine under GACC. But the freedom has a cost: <b>GACC does not subsume predicate coverage</b>. In p = a ↔ b, clause a determines p whatever b is, so a may be served by TT and FF. So may b. Those two tests meet every GACC requirement, yet p is true in both (right).</p>',
 b:'<div id="ch11-gacc"></div>',after:'ch11_gacc',
 key:'GACC: minor clauses may differ. On a ↔ b, {TT, FF} meets GACC but p is never false.'},

{id:'cacc',s:4,t:'GACC, CACC and RACC',h:'CACC: the predicate must come out true once and false once',
 idea:ch11_def('Correlated Active Clause Coverage (CACC)','For each p in P and each major clause c<sub>i</sub> in C<sub>p</sub>, choose minor clauses c<sub>j</sub>, j ≠ i, so that c<sub>i</sub> determines p. TR has two requirements for each c<sub>i</sub>: c<sub>i</sub> evaluates to true and c<sub>i</sub> evaluates to false. The values chosen for the minor clauses c<sub>j</sub> must cause p to be true for one value of the major clause c<sub>i</sub> and false for the other, that is, p(c<sub>i</sub> = true) ≠ p(c<sub>i</sub> = false).')+
  '<p>The minor clauses may still change, but p must differ, so <b>CACC subsumes PC</b>. For a ↔ b: TT and FT for a, TT and TF for b, giving {TT, TF, FT}.</p>'+
  '<p>For the running example a ∧ (b ∨ c) (right), a determines p when b ∨ c is true: rows 1, 2, 3 (p = T) and 5, 6, 7 (p = F). All <b>nine</b> cross pairs satisfy CACC for a.</p>',
 b:'<div id="ch11-cacc"></div>',after:'ch11_cacc',
 key:'CACC: p must differ between the two tests. a ∧ (b ∨ c), clause a: rows 1, 2, 3 against 5, 6, 7, nine pairs.'},

{id:'racc',s:4,t:'GACC, CACC and RACC',h:'RACC: only the major clause may change',
 idea:ch11_def('Restricted Active Clause Coverage (RACC)','For each p in P and each major clause c<sub>i</sub> in C<sub>p</sub>, choose minor clauses c<sub>j</sub>, j ≠ i, so that c<sub>i</sub> determines p. TR has two requirements for each c<sub>i</sub>: c<sub>i</sub> evaluates to true and c<sub>i</sub> evaluates to false. The values chosen for the minor clauses c<sub>j</sub> must be the same when c<sub>i</sub> is true as when c<sub>i</sub> is false, that is, c<sub>j</sub>(c<sub>i</sub> = true) = c<sub>j</sub>(c<sub>i</sub> = false) for all c<sub>j</sub>.')+
  '<p>A common reading among aviation developers: the two tests differ in the major clause only. For a ∧ (b ∨ c), clause a, just (1, 5), (2, 6) and (3, 7) qualify: <b>three</b> of the nine CACC pairs. The definition does not demand that p change, and need not: with the minors fixed, flipping an active a flips p anyway, so RACC subsumes PC too. Yet there is no logical reason for the restriction, and it often makes requirements infeasible.</p>',
 b:'<div id="ch11-racc"></div>',after:'ch11_racc',
 key:'RACC: minor clauses identical. a ∧ (b ∨ c), clause a: (1, 5), (2, 6), (3, 7).'},

{id:'pair-matrix',s:4,t:'GACC, CACC and RACC',h:'Every pair at once: what each criterion keeps',
 idea:'<p>The matrix on the right lists every candidate pair for one major clause: rows where a is true down the side, rows where a is false across the top. Hatched rows and columns are where a does not determine p, so no active clause criterion can use them. Switch between GACC, CACC and RACC and watch which cells stay.</p>'+
  '<p>For the running example a ∧ (b ∨ c), GACC and CACC keep the same nine cells, because whenever a determines p in both rows here, p already differs. RACC keeps three, the matching rows.</p>'+
  '<p>The second predicate, a ↔ (b ∧ c), is our own example, chosen because it pulls the three apart. Clause a determines p in every row, so GACC keeps all 4 × 4 = 16 cells. CACC drops the six cells where p is the same in both rows, such as rows 1 and 6 (p is true in both), leaving 10. RACC keeps the four matching pairs. Each criterion keeps a subset of the cells of the one before it.</p>',
 b:'<div id="ch11-pm"></div>',after:'ch11_pm',
 key:'Clause a: a ∧ (b ∨ c) has 9, 9, 3 pairs; a ↔ (b ∧ c) has 16, 10, 4.'},

{id:'valve',s:4,t:'GACC, CACC and RACC',h:'When RACC is infeasible but CACC is not',
 idea:'<p>CACC and RACC part ways in practice when clauses depend on each other, as program variables often do. Picture a system with a valve and several modes, two of them Operational and Standby, under two constraints: the valve must be open in Operational and closed in every other mode, and the system cannot be in Operational and Standby at once.</p>'+
  '<p>Let a = "the valve is closed", b = "the status is Operational" and c = "the status is Standby". An action is allowed when p = a ∧ (b ∨ c), the running example again. The constraints become ¬a ↔ b and ¬(b ∧ c). The first strikes the rows where a and b are equal (1, 2, 7, 8), the second the rows where b and c are both true (1, 5). Only rows 3, 4 and 6 can happen.</p>'+
  '<p>CACC for a needs one row from 1, 2, 3 and one from 5, 6, 7: the pair (3, 6) survives. RACC needs (1, 5), (2, 6) or (3, 7), and each contains a struck row. <b>RACC is infeasible for a; CACC is not.</b></p>',
 b:'<div id="ch11-valve"></div>',after:'ch11_valve',
 key:'Valve: only rows 3, 4, 6 are possible; CACC for a uses (3, 6), RACC for a is infeasible.'},

{id:'check-flavors',s:4,t:'Check · GACC, CACC, RACC',h:'Which criteria does this pair meet?',
 q:'<p>p = a ∧ (b ∨ c), major clause a. Rows 1 (a = T, b = T, c = T) and 7 (a = F, b = F, c = T). Which criteria does the pair (1, 7) satisfy for a?</p>',
 o:['GACC, CACC and RACC','GACC and CACC, but not RACC','GACC only','None: a does not determine p in row 7'],a:1,
 why:'a differs, and a determines p in both rows (b ∨ c is true in each), so GACC holds. p is T in row 1 and F in row 7, so CACC holds. b changes from T to F, so the minor clauses differ: not RACC.',
 miss:{0:{why:'That misses the change in b: T in row 1, F in row 7. RACC needs every minor clause equal.',tag:'racc-minors-same'},2:{why:'That misses that p changes: T in row 1, F in row 7, which is all CACC adds to GACC.',tag:'cacc-p-differs'},3:{why:'That forgets c. In row 7 c is true, so b ∨ c is true and a still decides p.',tag:'det-row-misread'}},
 whyNot:{0:'b differs between the rows, so not RACC.',2:'p does differ (T, then F), so CACC holds too.',3:'c = T keeps b ∨ c true, so a determines p in row 7.'},
 hint:'Run the comparator\'s four checks: major differs, determines in both, p differs, minors equal.'},

/* ===================== 5 Infeasibility and subsumption ===================== */
{id:'infeasible',s:5,t:'Infeasibility and subsumption',h:'Some requirements cannot be met at all',
 idea:'<p>A test requirement is <b>infeasible</b> when no input can satisfy it. Logic makes this common, because clauses are related: the value of one can force another. In (a &gt; b ∧ b &gt; c) ∨ c &gt; a, all three clauses true would need a &gt; b &gt; c &gt; a, so row 1 is impossible. In <code>while (i &lt; n &amp;&amp; a[i] != 0)</code>, short-circuit evaluation never reaches a[i] != 0 once i &lt; n is false.</p>'+
  '<p>As with graph criteria, recognise infeasible requirements and set them aside, though recognising them is hard and in general undecidable: testing is engineering, not exact science. Better still, fall back to the subsumed criterion: if RACC is infeasible for a clause but CACC is not, use the CACC pair, as best-effort touring does for graphs.</p>',
 b:'<div id="ch11-inf"></div>',after:'ch11_inf',
 key:'Infeasible: no input meets it (a > b > c > a). Recognise and set aside, or fall back to the subsumed criterion.'},

{id:'subsumption',s:5,t:'Infeasibility and subsumption',h:'How the logic criteria subsume one another',
 idea:'<p>The graph on the right shows how the criteria relate. An arrow from one criterion to another means the first subsumes the second: every test set that satisfies the first also satisfies the second. CACC is lit at first, with everything it subsumes; click any other criterion to light its own.</p>'+
  '<p>Read it from the top. CoC subsumes everything, since it runs every row. RACC subsumes CACC, because a pair of matching rows is a CACC pair, and CACC subsumes GACC, because a CACC pair is a GACC pair with one condition more. GACC subsumes clause coverage, since each clause is made true and false. Only CACC, and so everything above it, reaches predicate coverage: a ↔ b showed GACC without PC. There is no arrow between CC and PC, because a ∨ b showed each without the other.</p>'+
  '<p>The graph assumes infeasible requirements are handled best effort, and ignored where nothing feasible is left.</p>',
 b:'<div id="ch11-subs"></div>',after:'ch11_subs',
 key:'CoC → RACC → CACC → GACC → CC, and CACC → PC. GACC does not subsume PC; CC and PC are unrelated.'},

{id:'check-subsume',s:5,t:'Check · Subsumption',h:'Read the graph',
 q:'<p>Which statement is true?</p>',
 o:['Every test set that satisfies GACC also satisfies PC','Every test set that satisfies CACC also satisfies CC','Every test set that satisfies CC also satisfies PC','Every test set that satisfies RACC also satisfies CoC'],a:1,
 why:'CACC subsumes GACC, and GACC subsumes CC: each clause is made true and false in its pair. So a CACC test set always satisfies CC.',
 miss:{0:{why:'That assumes active clauses force p both ways. a ↔ b with {TT, FF} meets GACC while p is always true.',tag:'gacc-implies-pc'},2:{why:'That assumes covering the clauses covers the predicate. a ∨ b with rows 2 and 3 meets CC, and p is never false.',tag:'cc-implies-pc'},3:{why:'That reads an arrow backwards. CoC subsumes RACC; RACC needs only a pair per clause, not every row.',tag:'subsumption-reversed'}},
 whyNot:{0:'GACC does not subsume PC (a ↔ b).',2:'CC does not subsume PC (a ∨ b, rows 2 and 3).',3:'The arrow runs from CoC to RACC, not the other way.'},
 hint:'Follow the arrows down from the criterion named first.'},

/* ===================== 6 Finding p<sub>c</sub> by XOR ===================== */
{id:'pc-formula',s:6,t:'Determination by XOR',h:'Turning determination into a formula',
 idea:'<p>Larger predicates need a method. Determination demands that c = true and c = false give two different values of p.</p>'+
  '<p>Write p<sub>c=true</sub> for the predicate p with every occurrence of c replaced by true, and p<sub>c=false</sub> for p with every occurrence replaced by false. Both depend on the minor clauses only. Connect them with <b>exclusive or</b> (xor, ⊕), true when one side is true but not both, that is, exactly when the sides differ:</p>'+
  '<p class="ch11-eq">p<sub>c</sub> = p<sub>c=true</sub> ⊕ p<sub>c=false</sub></p>'+
  '<p>Simplified, p<sub>c</sub> describes exactly the minor values for which c determines p: where it is true, flipping c flips p. The method assumes c appears only once in p.</p>',
 b:'<div id="ch11-xref"></div>',after:'ch11_xref',
 key:'p<sub>c</sub> = p<sub>c=true</sub> ⊕ p<sub>c=false</sub>: true exactly for the minor values where c determines p.'},

{id:'xor-examples',s:6,t:'Determination by XOR',h:'First derivations: or, and, and an equivalence',
 idea:'<p>Every derivation makes the same three moves. Write the two copies of p, with the clause replaced by true and by false. Simplify each copy with the identities for true and false. Then simplify the exclusive or. Choose an example on the right and step through it.</p>'+
  '<p>For p = a ∨ b the result is p<sub>a</sub> = ¬b: a determines p exactly when b is false, the rule for A ∨ B in words. By symmetry p<sub>b</sub> = ¬a. For p = a ∧ b, p<sub>a</sub> = b and p<sub>b</sub> = a. For p = a ∨ (b ∧ c), p<sub>a</sub> = ¬b ∨ ¬c after De Morgan: a determines p when b or c (or both) is false.</p>'+
  '<p>The last example, p = a ↔ b, ends in the constant true: a determines p for every value of b. That is why GACC could serve clause a with TT and FF, both of which make p true.</p>',
 b:'<div id="ch11-xpick"></div>',after:'ch11_xpick',
 key:'a ∨ b: p<sub>a</sub> = ¬b. a ∧ b: p<sub>a</sub> = b. a ∨ (b ∧ c): p<sub>a</sub> = ¬b ∨ ¬c. a ↔ b: p<sub>a</sub> = true.'},

{id:'xor-subtle',s:6,t:'Determination by XOR',h:'A more subtle example: a clause that never matters',
 idea:'<p>The predicate p = (a ∧ b) ∨ (a ∧ ¬b) seems to use two clauses. Compute p<sub>a</sub>: replacing a by true leaves b ∨ ¬b, which is true, and replacing a by false leaves false. So p<sub>a</sub> = true ⊕ false = true: a determines p in every test.</p>'+
  '<p>Now p<sub>b</sub> (shown on the right): both copies simplify to a, and a ⊕ a = false. Clause b <b>never</b> determines p. Whatever the other values, flipping b leaves p alone: b is irrelevant, and the predicate is really just p = a.</p>'+
  '<p>When p<sub>c</sub> is the constant false, every active clause requirement for c is infeasible. That is more than a curiosity. A clause that cannot affect its predicate is redundant, and a redundant clause is a strong signal that something is wrong with the predicate; perhaps a different clause was meant. The XOR method exposes it in four lines.</p>',
 b:'<div id="ch11-xsub"></div>',after:'ch11_xsub',
 key:'(a ∧ b) ∨ (a ∧ ¬b): p<sub>a</sub> = true, p<sub>b</sub> = false. p<sub>c</sub> = false means c is redundant and ACC is infeasible for it.'},

{id:'xor-extra',s:6,t:'Determination by XOR',h:'An extra subtle example: a ∧ (b ∨ c)',
 idea:'<p>For p = a ∧ (b ∨ c), p<sub>a</sub> comes quickly: the copies are b ∨ c and false, so p<sub>a</sub> = b ∨ c. The answer is not one assignment but three (both true, only b, only c), and that freedom is exactly where CACC and RACC part ways: CACC may pick one for a = true and another for a = false, RACC must pick the same.</p>'+
  '<p>p<sub>b</sub> needs one more tool. The copies simplify to a and a ∧ c, leaving a ⊕ (a ∧ c), where no identity for true or false applies. Expand the exclusive or with x ⊕ y = (x ∧ ¬y) ∨ (¬x ∧ y). De Morgan turns ¬(a ∧ c) into ¬a ∨ ¬c, and the right half, ¬a ∧ a ∧ c, is false. What is left, a ∧ (¬a ∨ ¬c), reduces to a ∧ ¬c. If that last move is not obvious, check it with the four-row truth table of a ⊕ (a ∧ c).</p>'+
  '<p>Try the same steps for c: they give p<sub>c</sub> = a ∧ ¬b.</p>',
 b:'<div id="ch11-xext"></div>',after:'ch11_xext',
 key:'a ∧ (b ∨ c): p<sub>a</sub> = b ∨ c, p<sub>b</sub> = a ∧ ¬c, p<sub>c</sub> = a ∧ ¬b.'},

{id:'check-pc',s:6,t:'Check · Determination by XOR',h:'Derive p<sub>b</sub>',
 q:'<p>p = a ∨ (b ∧ c). Which expression is p<sub>b</sub>?</p>',
 o:['c','¬a ∨ c','a ∧ c','¬a ∧ c'],a:3,
 why:'p<sub>b=true</sub> = a ∨ c and p<sub>b=false</sub> = a. (a ∨ c) ⊕ a expands to ((a ∨ c) ∧ ¬a) ∨ (¬(a ∨ c) ∧ a); the right half is false and the left reduces to ¬a ∧ c. So b decides p when a is false and c is true.',
 miss:{0:{why:'That keeps only b ∧ c and forgets the or. If a is true, p is true whatever b is, so a must be false.',tag:'pc-drop-or-term'},1:{why:'That joins the two conditions with or. b needs both: a false and c true; a ∨ would allow a = T, which blocks b.',tag:'pc-and-or-swap'},2:{why:'That flips the sign of a. With a true, the or is already true, so b cannot decide p.',tag:'pc-sign-error'}},
 whyNot:{0:'a true settles the or, so a must be false too.',1:'Both conditions are needed at once: ∧, not ∨.',2:'a must be false, not true.'},
 hint:'Replace b by true and by false, simplify each copy, then simplify their ⊕.'},

/* ===================== 7 From p<sub>c</sub> to row pairs ===================== */
{id:'tabular',s:7,t:'Row pairs',h:'The tabular shortcut: read determination off the truth table',
 idea:'<p>The XOR method works for every predicate, but the truth table offers a shortcut. Write the complete table with a column for p. For a major clause, pair the rows whose minor clauses are identical and whose major clause differs. If p differs between the two rows, the major clause determines p in both.</p>'+
  '<p>For a ∧ (b ∨ c) and clause a, the pairs are (1, 5), (2, 6), (3, 7) and (4, 8). p differs in the first three and not in the last, where b and c are both false. So a determines p in rows 1, 2, 3, 5, 6 and 7, matching p<sub>a</sub> = b ∨ c. For b, of (1, 3), (2, 4), (5, 7) and (6, 8) only (2, 4) changes p; for c only (3, 4). Choose each clause on the right to see its p<sub>c</sub> column, marked T where the clause determines p.</p>'+
  '<p class="muted">Some printings name rows 2 and 6 twice in this walk-through; the pair with b false and c true is rows 3 and 7.</p>',
 b:'<div id="ch11-tab"></div>',after:'ch11_tab',
 key:'Pair rows with equal minor clauses and a different major clause; where p differs, the major clause determines p.'},

{id:'whole-procedure',s:7,t:'Row pairs',h:'The whole written procedure, done once',
 idea:'<p>A typical written question gives a predicate and asks, in order, for the clauses, p<sub>c</sub> for each clause, the truth table with p<sub>c</sub> columns, and the GACC, CACC and RACC pairs for each clause. Here is the full answer for p = a ∧ (b ∨ c), step by step on the right. The method:</p>'+
  '<ol class="ch11-ol"><li>List the clauses: the pieces with no logical operator inside.</li>'+
  '<li>For each clause c, write p<sub>c=true</sub> ⊕ p<sub>c=false</sub> and simplify.</li>'+
  '<li>Write the truth table, row 1 all true, with a p<sub>c</sub> column per clause, T where p<sub>c</sub> is true.</li>'+
  '<li>GACC for c: pair every row with c true and p<sub>c</sub> T with every row with c false and p<sub>c</sub> T.</li>'+
  '<li>CACC: keep the GACC pairs where p differs. RACC: keep the pairs whose minor clauses are identical.</li></ol>'+
  '<p>Pairs are written as row numbers, the row with the major clause true first. An empty list means the requirement is infeasible.</p>',
 b:'<div id="ch11-steps"></div>',after:'ch11_steps',
 key:'Clauses, p<sub>c</sub>, truth table with p<sub>c</sub> columns, GACC (cross product), CACC (p differs), RACC (minors equal).'},

{id:'check-pairs',s:7,t:'Check · Row pairs',h:'The CACC pairs for b',
 q:'<p>p = a ∧ (b ∨ c), major clause b. Which pairs of rows satisfy CACC?</p>',
 o:['(2, 4) only','(1, 3), (2, 4), (5, 7) and (6, 8)','(2, 4) and (6, 8)','(1, 3) and (2, 4)'],a:0,
 why:'p<sub>b</sub> = a ∧ ¬c, true only in rows 2 (TTF) and 4 (TFF). Row 2 has b true, row 4 has b false, and p goes from T to F: one pair, (2, 4).',
 miss:{1:{why:'That lists every pair with matching minor clauses without checking p. In (1, 3), (5, 7) and (6, 8) p does not change.',tag:'pairs-skip-p-check'},2:{why:'That keeps (6, 8), but a is false there, so p is F in both rows and b does not decide.',tag:'and-false-blocks'},3:{why:'That keeps (1, 3), but c is true there, so b ∨ c stays true and p is T in both.',tag:'other-clause-backs-up'}},
 whyNot:{1:'Only (2, 4) changes p.',2:'a = F in rows 6 and 8, so p is F in both.',3:'c = T in rows 1 and 3, so p is T in both.'},
 hint:'Find the rows where p<sub>b</sub> = a ∧ ¬c is true.'},

{id:'finish',s:7,t:'Finish',finish:true}
);

/* the whole-procedure steps for a ∧ (b ∨ c); every value matches TL.det / TL.pairs (see _verify/keys.js) */
var ch11_STEPS=[
 {show:'<p class="ch11-st"><b>1. Clauses:</b> a, b, c.</p><p class="ch11-st"><b>2. p<sub>c</sub>:</b> p<sub>a</sub> = (true ∧ (b ∨ c)) ⊕ (false ∧ (b ∨ c)) = b ∨ c. p<sub>b</sub> = a ⊕ (a ∧ c) = a ∧ ¬c. p<sub>c</sub> = a ⊕ (a ∧ b) = a ∧ ¬b.</p>',
  why:'Each p<sub>c</sub> comes from the XOR of the two copies, simplified as on the extra subtle example.'},
 {show:function(){return ch11_procTable()},
  why:'Row 1 all true, counting down. The p<sub>c</sub> columns mark T where each formula is true: p<sub>a</sub> in rows 1, 2, 3, 5, 6, 7; p<sub>b</sub> in 2, 4; p<sub>c</sub> in 3, 4.'},
 {show:'<p class="ch11-st"><b>GACC.</b> a: {1, 2, 3} × {5, 6, 7}, nine pairs. b: (2, 4). c: (3, 4).</p>',
  why:'For a, every row with a = T and p<sub>a</sub> = T meets every row with a = F and p<sub>a</sub> = T.'},
 {show:'<p class="ch11-st"><b>CACC.</b> Same as GACC for every clause: in each pair p goes from T to F.</p>',
  why:'Rows 1, 2, 3 all have p = T and rows 5, 6, 7 all have p = F, so no GACC pair is dropped.'},
 {show:'<p class="ch11-st"><b>RACC.</b> a: (1, 5), (2, 6), (3, 7). b: (2, 4). c: (3, 4).</p>',
  why:'Only the pairs whose minor clauses match survive; b and c have one pair each, which already matches.'}];
