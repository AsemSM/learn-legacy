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

/* a small truth table for three clauses, for checks that name rows (standalone: the rows are shown) */
function ch11_tt(names,f,pn){var h='<table class="plain ch11-tab ch11-qtt"><tr><th>Row</th>'+names.map(function(x){return '<th>'+x+'</th>'}).join('')+'<th>'+(pn||'p')+'</th></tr>';
  for(var i=0;i<8;i++){var v=[!(i&4),!(i&2),!(i&1)];h+='<tr><td>'+(i+1)+'</td>'+v.map(function(x){return '<td>'+(x?'T':'F')+'</td>'}).join('')+'<td><b>'+(f(v[0],v[1],v[2])?'T':'F')+'</b></td></tr>'}
  return h+'</table>'}
function ch11_sym(items){return '<ul class="ch11-sym">'+items.map(function(x){return '<li><b>'+x[0]+'</b>'+x[1]+'</li>'}).join('')+'</ul>'}

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 326 · Chapter 11',h:'Logic coverage: testing each clause where it decides the outcome',hero:true,
 idea:'<p>Every <code>if</code> in a program, every guard on a state machine transition and many requirements hold a logical expression. Each part of it can be wrong: a &lt; where &lt;= was meant, a missing negation, an and that should be an or.</p>'+
  '<p>An expression with N parts can set them true or false in 2<sup>N</sup> ways, far too many to test once N grows. So the chapter asks one question: <b>which few tests show that every part really does its job?</b></p>'+
  '<p>It moves from the simplest criteria to three that test each part where it alone decides the result, then gives two hand methods for finding those places. The written exam asks for these methods, so each is done in full.</p>',
 b:ch11_tab(['Section','What you will be able to do'],[
   ['Predicates and clauses','Find the clauses of any predicate'],
   ['Predicate and clause coverage','Give tests for PC, CC and CoC; show neither PC nor CC subsumes the other'],
   ['Active clauses','Say when a clause determines a predicate'],
   ['GACC, CACC and RACC','Decide which criteria a pair of rows meets; count the pairs'],
   ['Infeasibility and subsumption','Spot impossible rows; read the subsumption graph'],
   ['Determination by XOR','Derive and simplify p<sub>c</sub> line by line'],
   ['Row pairs','Write the truth table with p<sub>c</sub> columns and list every pair']]),
 key:'Test each clause where it alone decides the predicate; find those places by XOR or by truth table.'},

/* ===================== 1 Predicates and clauses ===================== */
{id:'where-logic',s:1,t:'Predicates and clauses',h:'Logical expressions come from code, state machines and requirements',
 /* reading system: four beats; each draws one card of the figure and lights the expression it holds */
 idea:'<ol class="beats">'+
  '<li class="beat" data-build="card:code" data-show="code:cond pred:code"><p class="bt">In code</p><div class="bb"><p>Wherever software makes a decision, a logical expression decides it. In code, the <span class="lk" data-ln="code:cond">condition of an if statement</span> decides whether <span class="lk" data-ln="code:then">o.m()</span> or <span class="lk" data-ln="code:else">o.n()</span> runs. Written with logic symbols (<span class="lk" data-ln="op:or">|| as ∨</span>, <span class="lk" data-ln="op:and">&amp;&amp; as ∧</span>) it is the <span class="tm" data-t="predicate">predicate</span> under the code.</p></div></li>'+
  '<li class="beat" data-build="card:fsm" data-show="fsm:guard pred:fsm"><p class="bt">In a state machine</p><div class="bb"><p>The <span class="tm" data-t="guard">guard</span> on a transition: pressing <span class="lk" data-ln="cl:button2">button2</span> moves to the next state, but only <span class="lk" data-ln="cl:gear">when the gear is in park</span>.</p></div></li>'+
  '<li class="beat" data-build="card:req" data-show="cl:full cl:null"><p class="bt">In a requirement</p><div class="bb"><p>A <span class="tm" data-t="precondition">precondition</span> written in words: the stack is <span class="lk" data-ln="cl:full">not full</span> and the reference is <span class="lk" data-ln="cl:null">not null</span>. UML activity graphs and SQL queries are further sources. Remember the kinds of source, not these examples.</p></div></li>'+
  '<li class="beat" data-show="pred:code pred:fsm pred:req"><p class="bt">Why test them</p><div class="bb"><p>In safety-critical software the US FAA requires these expressions to be covered by tests. Testing one means choosing <b>some subset</b> of its <span class="tm" data-t="truth assignment">truth assignments</span>; this chapter is about choosing it well.</p></div></li>'+
  '</ol>',
 b:'<div id="ch11-src"></div>',after:'ch11_src',
 key:'Sources: program decisions, state machine guards, requirements, activity graph decisions, SQL queries.'},

{id:'predicate-clause',s:1,t:'Predicates and clauses',h:'A predicate is built from clauses joined by logical operators',
 idea:'<p>Two words carry the chapter. A <b>predicate</b> is an expression that evaluates to a boolean value, true or false. Its parts are joined by the six logical operators in the first table on the right; ¬ binds tightest, then ∧, then ∨.</p>'+
  '<p>A <b>clause</b> is a predicate with no logical operators: the smallest piece that is true or false on its own. It can be a boolean variable, a comparison or a boolean function call. This predicate has the four clauses listed in the second table:</p>'+
  '<p class="ch11-eq">(a &lt; b) ∨ f (z) ∧ D ∧ (m &gt;= n*o)</p>'+
  '<p>Two traps. The * in n*o is arithmetic, so m &gt;= n*o stays one clause. And != is one comparison, not a negation.</p>'+
  ch11_sym([['p','a predicate, such as the one above'],['c','one of its clauses, such as D']]),
 b:ch11_tab(['Operator','Name'],[['¬','negation'],['∧','and'],['∨','or'],['→','implication'],['⊕','exclusive or'],['↔','equivalence']],'ch11-ops')+
  ch11_tab(['Clause','Kind'],[['a &lt; b','relational expression'],['f (z)','boolean-valued function'],['D','boolean variable'],['m &gt;= n*o','relational expression']])+
  ch11_cap('The four clauses of (a &lt; b) ∨ f (z) ∧ D ∧ (m &gt;= n*o).'),
 key:'A clause is a predicate with no logical operators. Relational expressions and function calls are one clause each.'},

{id:'check-clauses',s:1,t:'Check · Clauses',h:'Count the clauses',
 q:'<p>How many clauses does this predicate have?</p><p class="ch11-eq">(isOpen ∨ (count &gt;= limit * 2)) ∧ ¬valid (id) ∧ (s != t)</p>',
 o:['3','4','5','7'],a:1,
 why:'The clauses are isOpen, count &gt;= limit * 2, valid (id) and s != t. The ¬ is an operator applied to the clause valid (id); * is arithmetic inside one relational clause; != is one comparison.',
 miss:{0:{why:'That drops valid (id) because it is negated. ¬ is an operator; the clause under it is still a clause.',tag:'negated-not-clause'},2:{why:'That splits s != t, reading the ! as a negation. != is a single comparison, so s != t is one relational clause.',tag:'neq-as-negation'},3:{why:'That counts every name. A relational expression such as count &gt;= limit * 2 is one clause however many variables it holds.',tag:'clause-per-variable'}},
 whyNot:{0:'valid (id) is still a clause; ¬ is applied to it.',2:'s != t is one comparison, not a negation.',3:'Variables are not clauses; each relational expression is one clause.'},
 hint:'A clause is a piece with no ¬, ∧, ∨, →, ⊕ or ↔ inside it.'},

/* ===================== 2 Predicate and clause coverage ===================== */
{id:'pc',s:2,t:'Predicate and clause coverage',h:'Predicate coverage: make each predicate true and false',
 /* reading system: the symbols P and TR are term peeks (course glossary) instead of a symbol list; four beats walk the table */
 idea:'<ol class="beats">'+
  '<li class="beat" data-show="col:a col:b col:m col:n col:o"><p class="bt">The running example</p><div class="bb"><p>This section tests one predicate, <span class="lk tm" data-t="p" data-ln="col:p">p</span>, written above the table. Each row on the right is a test: <span class="lk" data-ln="col:a col:b col:m col:n col:o">its input values</span>, then <span class="lk" data-ln="col:a<b col:D col:m>=n*o">the clauses</span> and <span class="lk" data-ln="col:p">p</span> they produce.</p></div></li>'+
  '<li class="beat" data-show="col:p"><p class="bt">The criterion</p><div class="bb">'+
   ch11_def('Predicate Coverage (PC)','For each p in <span class="tm" data-t="P" data-v="{p}, just this one predicate">P</span>, <span class="tm" data-t="TR" data-v="{p is true, p is false}">TR</span> contains two requirements: p evaluates to true, and p evaluates to false.')+'</div></li>'+
  '<li class="beat" data-press="p is true" data-show="cell:1,p cell:2,p"><p class="bt">Two tests meet it</p><div class="bb"><p><span class="lk" data-ln="row:1">Test 1</span> makes p true and <span class="lk" data-ln="row:2">test 2</span> makes it false, so {1, 2} meets PC. Press a requirement on the right to see which tests meet it.</p></div></li>'+
  '<li class="beat" data-press="p is false" data-show="cell:1,a<b cell:3,a<b cell:1,D cell:3,D"><p class="bt">What PC never sees</p><div class="bb"><p>But <span class="lk" data-ln="rows:1,3">tests 1 and 3</span> meet PC too, and <span class="lk" data-ln="cell:1,a<b cell:3,a<b">a &lt; b</span> and <span class="lk" data-ln="cell:1,D cell:3,D">D</span> are true in both. <b>PC never looks at the clauses.</b></p></div></li>'+
  '</ol>',
 b:'<div id="ch11-wpc"></div>',after:'ch11_wpc',
 key:'PC: p true once and false once, two tests. On a program\'s branch predicates, PC is edge coverage.'},

{id:'cc',s:2,t:'Predicate and clause coverage',h:'Clause coverage: make each clause true and false',
 idea:'<p>To reach the clauses, move the requirements down one level. C is the set of all clauses of the predicates in P; for our p it holds three:</p>'+
  '<p class="ch11-eq">C = {a &lt; b, D, m &gt;= n*o}</p>'+
  ch11_def('Clause Coverage (CC)','For each c in C, TR contains two requirements: c evaluates to true, and c evaluates to false.')+
  '<p>On the example, TR has six requirements: each clause true, and each false. Nothing ties the clauses together, so two tests meet all six: test 1 makes every clause true and test 2 makes every clause false. Press a requirement on the right to light the cell that meets it.</p>'+
  '<p>Notice what CC ignores: <b>the value of p</b>. Here p happens to differ between the tests, but CC never asks for that.</p>',
 b:'<div id="ch11-wcc"></div>',after:'ch11_wcc',
 key:'CC: each clause true once and false once. Gather the true values into one test and the false values into another.'},

{id:'pc-vs-cc',s:2,t:'Predicate and clause coverage',h:'Neither predicate nor clause coverage subsumes the other',
 idea:'<p>It is tempting to think CC is stronger than PC, since it looks inside the predicate. To compare criteria we use subsumption: one criterion <b>subsumes</b> another when every test set that satisfies the first also satisfies the second.</p>'+
  '<p class="ch11-eq">p = a ∨ b</p>'+
  '<p>Its four possible tests are the rows on the right. Rows 2 and 3 make each clause true once and false once, so they satisfy CC, yet p is true in both: PC fails. Rows 2 and 4 make p true then false, so they satisfy PC, but b is never true: CC fails.</p>'+
  '<p>One counterexample each way: <b>neither criterion subsumes the other</b>. Press rows to check both sets. Rows 1 and 4 satisfy both, which looks like a cure; the next section shows why it is not.</p>',
 b:'<div id="ch11-pick"></div>',after:'ch11_pick',
 key:'p = a ∨ b: rows {2, 3} satisfy CC but not PC; rows {2, 4} satisfy PC but not CC.'},

{id:'coc',s:2,t:'Predicate and clause coverage',h:'Combinatorial coverage: every combination, at a price',
 idea:'<p>The direct cure for the gaps in PC and CC is to try everything. C<sub>p</sub> below means the clauses of one predicate p.</p>'+
  ch11_def('Combinatorial Coverage (CoC)','For each p in P, TR has test requirements for the clauses in C<sub>p</sub> to evaluate to each possible combination of truth values.')+
  '<p>That is every row of the <b>truth table</b>: row 1 has every clause true, and the rows count down as in binary. On our p, TR has 8 requirements, one per row. Press "The two CC tests" on the right: they reach only rows 1 and 8.</p>'+
  '<p>The price: N clauses give 2<sup>N</sup> rows, 1024 for ten. CoC is impractical beyond 3 or 4 clauses. What we want is to test each clause <b>independently</b>, in about N tests.</p>',
 b:'<div id="ch11-coc"></div>',after:'ch11_coc',
 key:'CoC: all 2<sup>N</sup> rows of the truth table; impractical past 3 or 4 clauses.'},

{id:'check-pc-cc',s:2,t:'Check · PC and CC',h:'Clause coverage without predicate coverage',
 q:'<p>p = a ∧ b, with rows 1 (TT), 2 (TF), 3 (FT) and 4 (FF). Which test set satisfies clause coverage but not predicate coverage?</p>',
 o:['Rows 1 and 4','Rows 1 and 2','Rows 2 and 3','Rows 2 and 4'],a:2,
 why:'Rows 2 and 3 make a true then false and b false then true, so CC holds. p = a ∧ b is false in both, so p is never true: PC fails.',
 miss:{0:{why:'That set meets both: a and b are each true and false, and p is true in row 1 and false in row 4.',tag:'cc-pc-both-met'},1:{why:'That set meets PC (p is T then F) but not CC: a is true in both rows.',tag:'pc-implies-cc'},3:{why:'That set meets neither: b is never true and p is false in both rows.',tag:'cc-pc-both-met'}},
 whyNot:{0:'Rows 1 and 4 satisfy both criteria.',1:'a is true in both rows, so CC fails, while PC holds.',3:'b is never true, and p is never true.'},
 hint:'For CC each clause needs a T and an F; then check whether p ever becomes true.'},

/* ===================== 3 Active clauses ===================== */
{id:'values-matter',s:3,t:'Active clauses',h:'Clause values do not always make a difference',
 idea:'<p>CC has a weakness: the values it asks for do not always matter. Take CC test 1 again, where every clause is true:</p>'+
  '<p class="ch11-eq">((5 &lt; 10) ∨ true) ∧ (1 &gt;= 1*1)</p>'+
  '<p>The figure on the right holds D and m &gt;= n*o at these values and shows p for a &lt; b true and for a &lt; b false. <b>p stays true either way</b>, because D still holds up the or.</p>'+
  '<p>So test 1 exercises a &lt; b without testing it. If a &lt; b were coded as a &gt; b, p would not change and the fault would go unseen. Set D to false and a &lt; b takes charge: flipping it now flips p.</p>'+
  '<p>To really test a clause, set the others so that it decides p. Such a clause is called <b>active</b>.</p>',
 b:'<div id="ch11-flip8"></div>',after:'ch11_flip8',
 key:'A clause is really tested only when it is active: the other clauses are set so that it decides p.'},

{id:'determination',s:3,t:'Active clauses',h:'A clause determines p when flipping it flips p',
 idea:'<p>To make "decides" precise, look at one clause at a time. The clause in focus is the <b>major clause</b>, c<sub>i</sub>; every other clause is a <b>minor clause</b>, c<sub>j</sub>. Each clause takes its turn as major.</p>'+
  ch11_def('Determination','Given a major clause c<sub>i</sub> in predicate p, c<sub>i</sub> determines p if the minor clauses c<sub>j</sub> have values so that changing the truth value of c<sub>i</sub> changes the truth value of p.')+
  '<p>On the right, p = a ∨ (b ∧ c) with major clause a. With b false and c true, flipping a flips p: <b>a determines p</b>. Set b and c both true and a stops mattering.</p>'+
  '<p>Two rules follow. In A ∨ B, A determines p only when B is false. In A ∧ B, only when B is true.</p>'+
  '<p>Determining is not equalling: in p = ¬a, a always determines p, yet the two always differ.</p>',
 b:'<div id="ch11-flip"></div>',after:'ch11_flip',
 key:'c<sub>i</sub> determines p when the minor clauses are set so that flipping c<sub>i</sub> flips p. A ∨ B: B false. A ∧ B: B true.'},

{id:'acc',s:3,t:'Active clauses',h:'Active clause coverage: each clause true and false while it determines p',
 idea:ch11_def('Active Clause Coverage (ACC)','For each p in P and each major clause c<sub>i</sub> in C<sub>p</sub>, choose minor clauses c<sub>j</sub>, j ≠ i, so that c<sub>i</sub> determines p. TR has two requirements for each c<sub>i</sub>: c<sub>i</sub> evaluates to true and c<sub>i</sub> evaluates to false.')+
  '<p>Read the quantifiers: <b>each</b> clause takes a turn as major, and each gets two requirements, both with it active.</p>'+
  '<p>On p = a ∨ b (right), a is active only when b is false, so clause a needs rows 2 and 4. Clause b needs rows 3 and 4. Four requirements, but row 4 serves two, so <b>three tests</b> satisfy ACC. In general n clauses need between n and 2n tests.</p>'+
  '<p>ACC is close to MCDC, long used in aviation. It hides one ambiguity, next.</p>',
 b:'<div id="ch11-wacc"></div>',after:'ch11_wacc',
 key:'ACC: for each clause, one test with it true and one with it false, both with it determining p. n to 2n tests.'},

{id:'ambiguity',s:3,t:'Active clauses',h:'Must the minor clauses keep their values?',
 idea:'<p>ACC says: choose minor values so that the major clause determines p, once with it true and once with it false. It does not say whether the minor clauses must keep the <b>same</b> values in those two tests.</p>'+
  '<p class="ch11-eq">p = a ∨ (b ∧ c), major clause a</p>'+
  '<p>Row 3 (a = T, b = F, c = T) and row 8 (all false) both have a active, and p differs: true, then false. But c changed between them. Is the pair allowed?</p>'+
  '<p>The comparator on the right runs four checks on any pair. This one passes three and fails "minor clauses equal". Three answers to the question give the three criteria that follow.</p>',
 b:'<div id="ch11-amb"></div>',after:'ch11_amb',
 key:'The ambiguity: may the minor clauses change between the two tests of a clause?'},

{id:'check-determines',s:3,t:'Check · Determination',h:'When does b decide?',
 q:'<p>p = a ∧ (b ∨ c). In which test does clause b determine p?</p>',
 o:['a = T, b = T, c = T','a = F, b = T, c = F','a = T, b = F, c = T','a = T, b = T, c = F'],a:3,
 why:'With a = T and c = F, p has the value of b: b = T gives p = T, b = F gives p = F. Flipping b flips p.',
 miss:{0:{why:'That reads "b and p are both true" as determination. Flip b to false and c still makes b ∨ c true, so p stays true.',tag:'det-means-equal'},1:{why:'That overlooks a = F, which makes p false whatever b is. Under ∧, a false minor clause blocks the major clause.',tag:'and-false-blocks'},2:{why:'That is the same trap from the other side: c = T keeps b ∨ c true, so flipping b changes nothing.',tag:'other-clause-backs-up'}},
 whyNot:{0:'c = T holds b ∨ c up, so b does not matter.',1:'a = F forces p = F.',2:'c = T holds b ∨ c up, so b does not matter.'},
 hint:'Flip b in each option and see whether p changes.'},

/* ===================== 4 GACC, CACC and RACC ===================== */
{id:'gacc',s:4,t:'GACC, CACC and RACC',h:'GACC: the minor clauses may change',
 idea:'<p>The first answer: the minor clauses may change.</p>'+
  ch11_def('General Active Clause Coverage (GACC)','For each p in P and each major clause c<sub>i</sub> in C<sub>p</sub>, choose minor clauses c<sub>j</sub>, j ≠ i, so that c<sub>i</sub> determines p. TR has two requirements for each c<sub>i</sub>: c<sub>i</sub> evaluates to true and c<sub>i</sub> evaluates to false. The values chosen for the minor clauses c<sub>j</sub> do not need to be the same when c<sub>i</sub> is true as when c<sub>i</sub> is false.')+
  '<p>From here on the running example is the predicate on the right:</p>'+
  '<p class="ch11-eq">p = a ∧ (b ∨ c)</p>'+
  '<p>On the right, press a = T: the rows where a is true and determines p light up, rows 1, 2, 3. Press a = F: rows 5, 6, 7. GACC for a takes <b>any one of each</b>, for example rows 1 and 7, even though b changes between them.</p>',
 b:'<div id="ch11-wgacc"></div>',after:'ch11_wgacc',
 key:'GACC: each clause active once true and once false; the minor clauses may differ between the two tests.'},

{id:'gacc-no-pc',s:4,t:'GACC, CACC and RACC',h:'GACC does not subsume predicate coverage',
 idea:'<p>GACC\'s freedom has a cost. Take the equivalence, true when its two sides are equal:</p>'+
  '<p class="ch11-eq">p = a ↔ b</p>'+
  '<p>Flip either clause and p flips, whatever the other one is: each clause determines p in every row.</p>'+
  '<p>So the two tests TT (both true) and FF (both false) serve clause a, and they serve clause b as well. Together they meet every GACC requirement.</p>'+
  '<p>Yet p is true in both tests, as the comparator on the right shows. <b>GACC does not subsume predicate coverage.</b></p>',
 b:'<div id="ch11-gacc"></div>',after:'ch11_gacc',
 key:'On a ↔ b, {TT, FF} meets GACC but p is never false: GACC does not subsume PC.'},

{id:'cacc',s:4,t:'GACC, CACC and RACC',h:'CACC: the predicate must come out true once and false once',
 idea:'<p>The second answer: the minor clauses may change, but p must change too. CACC is GACC with its last sentence replaced by this one:</p>'+
  ch11_def('Correlated Active Clause Coverage (CACC)','The values chosen for the minor clauses c<sub>j</sub> must cause p to be true for one value of the major clause c<sub>i</sub> and false for the other, that is, p(c<sub>i</sub> = true) ≠ p(c<sub>i</sub> = false).')+
  '<p>Since p must differ, <b>CACC subsumes PC</b>. On a ↔ b it needs a third test: TT, TF and FT.</p>'+
  '<p>On a ∧ (b ∨ c), the figure lights the rows where a determines p. Rows 1, 2, 3 have p = T and rows 5, 6, 7 have p = F, so every one of the <b>nine</b> pairs across meets CACC for a.</p>',
 b:'<div id="ch11-cacc"></div>',after:'ch11_cacc',
 key:'CACC: p must differ between the two tests. a ∧ (b ∨ c), clause a: rows 1, 2, 3 against 5, 6, 7, nine pairs.'},

{id:'racc',s:4,t:'GACC, CACC and RACC',h:'RACC: only the major clause may change',
 idea:'<p>The third answer: the minor clauses must stay the same. RACC is GACC with its last sentence replaced by this one:</p>'+
  ch11_def('Restricted Active Clause Coverage (RACC)','The values chosen for the minor clauses c<sub>j</sub> must be the same when c<sub>i</sub> is true as when c<sub>i</sub> is false, that is, c<sub>j</sub>(c<sub>i</sub> = true) = c<sub>j</sub>(c<sub>i</sub> = false) for all c<sub>j</sub>.')+
  '<p>On a ∧ (b ∨ c), clause a, only three of the nine CACC pairs keep b and c fixed:</p>'+
  '<p class="ch11-eq">(1, 5) &nbsp; (2, 6) &nbsp; (3, 7)</p>'+
  '<p>The comparator on the right checks (2, 6). With the minors fixed, flipping an active a flips p anyway, so <b>RACC subsumes CACC</b>. Yet nothing logical forces the restriction, and it often makes requirements infeasible.</p>',
 b:'<div id="ch11-racc"></div>',after:'ch11_racc',
 key:'RACC: minor clauses identical. a ∧ (b ∨ c), clause a: (1, 5), (2, 6), (3, 7).'},

{id:'pair-matrix',s:4,t:'GACC, CACC and RACC',h:'Every pair at once: what each criterion keeps',
 idea:'<p>The matrix on the right lists every candidate pair for clause a: rows with a true down the side, rows with a false across the top. Hatched lines are rows where a does not determine p. Switch between GACC, CACC and RACC and watch which cells stay.</p>'+
  '<p>On a ∧ (b ∨ c), GACC and CACC keep the same <b>nine</b> cells, since p already differs in every active pair. RACC keeps three.</p>'+
  '<p>The second predicate, a ↔ (b ∧ c), is our own, chosen to pull the three apart: <b>16, 10 and 4</b> pairs. Clause a determines p in every row, so GACC keeps all 4 × 4 cells. CACC drops the six where p is the same in both rows. RACC keeps the four matching pairs.</p>',
 b:'<div id="ch11-pm"></div>',after:'ch11_pm',
 key:'Clause a: a ∧ (b ∨ c) has 9, 9, 3 pairs (GACC, CACC, RACC); a ↔ (b ∧ c) has 16, 10, 4.'},

{id:'valve',s:4,t:'GACC, CACC and RACC',h:'When RACC is infeasible but CACC is not',
 idea:'<p>CACC and RACC part ways when clauses depend on each other, as program variables often do. Picture a valve system with two rules: the valve is open in Operational mode and closed in every other mode, and the system is never in Operational and Standby at once. Name three clauses:</p>'+
  ch11_sym([['a','the valve is closed'],['b','the mode is Operational'],['c','the mode is Standby']])+
  '<p>An action is allowed when p = a ∧ (b ∨ c), the running example. The rules strike every row where a equals b, and every row with b and c both true. Only rows 3, 4 and 6 survive (right).</p>'+
  '<p>CACC for a still has (3, 6). Each RACC pair, (1, 5), (2, 6) or (3, 7), holds a struck row: <b>RACC is infeasible for a; CACC is not.</b></p>',
 b:'<div id="ch11-valve"></div>',after:'ch11_valve',
 key:'Valve: only rows 3, 4, 6 are possible; CACC for a uses (3, 6), RACC for a is infeasible.'},

{id:'check-flavors',s:4,t:'Check · GACC, CACC, RACC',h:'Which criteria does this pair meet?',
 q:'<p>p = a ∧ (b ∨ c), major clause a. Rows 1 (a = T, b = T, c = T) and 7 (a = F, b = F, c = T). Which criteria does the pair (1, 7) satisfy for a?</p>',
 o:['GACC, CACC and RACC','GACC and CACC, but not RACC','GACC only','None: a is not active in row 7'],a:1,
 why:'a differs, and a determines p in both rows (b ∨ c is true in each), so GACC holds. p is T in row 1 and F in row 7, so CACC holds. b changes from T to F, so the minor clauses differ: not RACC.',
 miss:{0:{why:'That misses the change in b: T in row 1, F in row 7. RACC needs every minor clause equal.',tag:'racc-minors-same'},2:{why:'That misses that p changes: T in row 1, F in row 7, which is all CACC adds to GACC.',tag:'cacc-p-differs'},3:{why:'That forgets c. In row 7 c is true, so b ∨ c is true and a still decides p.',tag:'det-row-misread'}},
 whyNot:{0:'b differs between the rows, so not RACC.',2:'p does differ (T, then F), so CACC holds too.',3:'c = T keeps b ∨ c true, so a determines p in row 7.'},
 hint:'Run the comparator\'s four checks: major differs, determines in both, p differs, minors equal.'},

/* ===================== 5 Infeasibility and subsumption ===================== */
{id:'infeasible',s:5,t:'Infeasibility and subsumption',h:'Some requirements cannot be met at all',
 idea:'<p>A test requirement is <b>infeasible</b> when no input can satisfy it. In logic this is common, because one clause can force another, as in the predicate on the right:</p>'+
  '<p class="ch11-eq">(a &gt; b ∧ b &gt; c) ∨ c &gt; a</p>'+
  '<p>Row 1, all clauses true, would need a &gt; b &gt; c &gt; a: impossible, so it is struck.</p>'+
  '<p>In the Java loop condition below, once i &lt; n is false the &amp;&amp; is settled, so a[i] != 0 cannot decide:</p>'+
  '<p class="ch11-eq"><code>while (i &lt; n &amp;&amp; a[i] != 0)</code></p>'+
  '<p>Recognise such requirements and set them aside (no method finds them all). Better, <b>fall back</b>: if RACC is infeasible for a clause but CACC is not, use the CACC pair.</p>',
 b:'<div id="ch11-inf"></div>',after:'ch11_inf',
 key:'Infeasible: no input meets the requirement. Recognise it and set it aside, or fall back to the subsumed criterion.'},

{id:'subsumption',s:5,t:'Infeasibility and subsumption',h:'How the logic criteria subsume one another',
 idea:'<p>The graph on the right shows how the criteria relate. An arrow from one criterion to another means the first subsumes the second. CACC opens lit with everything it subsumes; click any box to light its own.</p>'+
  '<p>Read it from the top. CoC runs every row, so it subsumes all the others. Down the chain RACC, CACC, GACC, CC, each criterion is the next one plus a condition.</p>'+
  '<p>Only CACC and the criteria above it reach PC: GACC does not (a ↔ b with TT and FF). CC and PC have no arrow between them (a ∨ b).</p>'+
  '<p>The graph assumes infeasible requirements are handled <b>best effort</b>.</p>',
 b:'<div id="ch11-subs"></div>',after:'ch11_subs',
 key:'CoC → RACC → CACC → GACC → CC, and CACC → PC. GACC does not subsume PC; CC and PC are unrelated.'},

{id:'check-subsume',s:5,t:'Check · Subsumption',h:'Read the graph',
 q:'<p>Which statement is true?</p>',
 o:['Every test set that satisfies GACC also satisfies PC','Every test set that satisfies CACC also satisfies CC','Every test set that satisfies CC also satisfies PC','Every test set that satisfies RACC also satisfies CoC'],a:1,
 why:'CACC subsumes GACC, and GACC subsumes CC: each clause is made true and false in its pair. So a CACC test set always satisfies CC.',
 miss:{0:{why:'That assumes active clauses force p both ways. a ↔ b with {TT, FF} meets GACC while p is always true.',tag:'gacc-implies-pc'},2:{why:'That assumes covering the clauses covers the predicate. a ∨ b with rows 2 and 3 meets CC, and p is never false.',tag:'cc-implies-pc'},3:{why:'That reads an arrow backwards. CoC subsumes RACC; RACC needs only a pair per clause, not every row.',tag:'subsumption-reversed'}},
 whyNot:{0:'GACC does not subsume PC (a ↔ b).',2:'CC does not subsume PC (a ∨ b, rows 2 and 3).',3:'The arrow runs from CoC to RACC, not the other way.'},
 hint:'Follow the arrows down from the criterion named first.'},

/* ===================== 6 Finding p_c by XOR ===================== */
{id:'pc-formula',s:6,t:'Determination by XOR',h:'Turning determination into a formula',
 idea:'<p>Bigger predicates need a method. Determination says: c = true and c = false must give different values of p. So build two copies of p (c must appear once in p):</p>'+
  ch11_sym([['p<sub>c=true</sub>','p with every c replaced by true'],['p<sub>c=false</sub>','p with every c replaced by false']])+
  '<p>Both hold only the minor clauses. They differ exactly when their <b>exclusive or</b> (⊕: one side true, not both) is true:</p>'+
  '<p class="ch11-eq">p<sub>c</sub> = p<sub>c=true</sub> ⊕ p<sub>c=false</sub></p>'+
  '<p><b>p<sub>c</sub> is true exactly where c determines p.</b> On p = a ∨ b, a determines p when b is false:</p>'+
  '<p class="ch11-eq">p<sub>a</sub> = (true ∨ b) ⊕ (false ∨ b) = true ⊕ b = ¬b</p>',
 b:'<div id="ch11-xref"></div>',after:'ch11_xref',
 key:'p<sub>c</sub> = p<sub>c=true</sub> ⊕ p<sub>c=false</sub>: true exactly where c determines p. Learn the ⊕ identities on the right.'},

{id:'xor-examples',s:6,t:'Determination by XOR',h:'First derivations: or, and, and an equivalence',
 idea:'<p>Every derivation makes three moves. Write the two copies of p, with c replaced by true and by false. Simplify each copy with the identities for true and false. Then simplify the exclusive or. Choose an example on the right and step through it.</p>'+
  '<p class="ch11-eq">a ∨ b: &nbsp;p<sub>a</sub> = ¬b<br>a ∧ b: &nbsp;p<sub>a</sub> = b<br>a ∨ (b ∧ c): &nbsp;p<sub>a</sub> = ¬b ∨ ¬c<br>a ↔ b: &nbsp;p<sub>a</sub> = true</p>'+
  '<p>Each result reads as a rule. In a ∧ b, a decides p <b>when b is true</b>. The last result, true, means a decides p for every value of b, which is why GACC could serve clause a with TT and FF.</p>',
 b:'<div id="ch11-xpick"></div>',after:'ch11_xpick',
 key:'a ∨ b: p<sub>a</sub> = ¬b. a ∧ b: p<sub>a</sub> = b. a ∨ (b ∧ c): p<sub>a</sub> = ¬b ∨ ¬c. a ↔ b: p<sub>a</sub> = true.'},

{id:'xor-subtle',s:6,t:'Determination by XOR',h:'A more subtle example: a clause that never matters',
 idea:'<p class="ch11-eq">p = (a ∧ b) ∨ (a ∧ ¬b)</p>'+
  '<p>This predicate seems to use two clauses. For a: replacing a by true leaves b ∨ ¬b, which is true; replacing it by false leaves false. So p<sub>a</sub> = true ⊕ false = true. a determines p in every test.</p>'+
  '<p>For b (on the right): both copies simplify to a, and a ⊕ a = false. <b>b never determines p.</b> Flipping it never changes p; the predicate is really just p = a.</p>'+
  '<p>When p<sub>c</sub> = false, every active clause requirement for c is infeasible. A clause that cannot affect its predicate is redundant, a strong sign of a fault: perhaps a different clause was meant.</p>',
 b:'<div id="ch11-xsub"></div>',after:'ch11_xsub',
 key:'p<sub>c</sub> = false: c never determines p. It is redundant, ACC for it is infeasible, and the predicate is likely wrong.'},

{id:'xor-extra',s:6,t:'Determination by XOR',h:'An extra subtle example: a ∧ (b ∨ c)',
 idea:'<p class="ch11-eq">p = a ∧ (b ∨ c)</p>'+
  '<p>For a, the copies are b ∨ c and false, so p<sub>a</sub> = b ∨ c. That allows three settings of b and c, not one, and this freedom is exactly where CACC and RACC part ways.</p>'+
  '<p>For b (right), the copies simplify to a and a ∧ c. That leaves a ⊕ (a ∧ c), where no identity for true or false applies. Expand the exclusive or:</p>'+
  '<p class="ch11-eq">x ⊕ y = (x ∧ ¬y) ∨ (¬x ∧ y)</p>'+
  '<p>De Morgan and x ∧ ¬x = false then reduce it to <b>p<sub>b</sub> = a ∧ ¬c</b>. The same steps for c give p<sub>c</sub> = a ∧ ¬b.</p>',
 b:'<div id="ch11-xext"></div>',after:'ch11_xext',
 key:'a ∧ (b ∨ c): p<sub>a</sub> = b ∨ c, p<sub>b</sub> = a ∧ ¬c, p<sub>c</sub> = a ∧ ¬b. Stuck on x ⊕ y? Expand it.'},

{id:'check-pc',s:6,t:'Check · Determination by XOR',h:'Derive p<sub>b</sub>',
 q:'<p>p = a ∨ (b ∧ c). Which expression is p<sub>b</sub>?</p>',
 o:['c','¬a ∨ c','a ∧ c','¬a ∧ c'],a:3,
 why:'p<sub>b=true</sub> = a ∨ c and p<sub>b=false</sub> = a. (a ∨ c) ⊕ a expands to ((a ∨ c) ∧ ¬a) ∨ (¬(a ∨ c) ∧ a); the right half is false and the left reduces to ¬a ∧ c. So b decides p when a is false and c is true.',
 miss:{0:{why:'That keeps only b ∧ c and forgets the or. If a is true, p is true whatever b is, so a must be false.',tag:'pc-drop-or-term'},1:{why:'That joins the two conditions with or. b needs both: a false and c true; a ∨ would allow a = T, which blocks b.',tag:'pc-and-or-swap'},2:{why:'That flips the sign of a. With a true, the or is already true, so b cannot decide p.',tag:'pc-sign-error'}},
 whyNot:{0:'a true settles the or, so a must be false too.',1:'Both conditions are needed at once: ∧, not ∨.',2:'a must be false, not true.'},
 hint:'Replace b by true and by false, simplify each copy, then simplify their ⊕.'},

/* ===================== 7 From p_c to row pairs ===================== */
{id:'tabular',s:7,t:'Row pairs',h:'The tabular shortcut: read determination off the truth table',
 idea:'<p>The truth table offers a shortcut to p<sub>c</sub>. For a major clause, pair each row with the row that has the <b>same minor values</b> and the opposite major value. If p differs between the two, the major clause determines p in both rows.</p>'+
  '<p>On a ∧ (b ∨ c), clause a, the pairs are:</p>'+
  '<p class="ch11-eq">(1, 5) &nbsp; (2, 6) &nbsp; (3, 7) &nbsp; (4, 8)</p>'+
  '<p>p differs in the first three, not in (4, 8). So a determines p in rows 1, 2, 3, 5, 6, 7, which matches p<sub>a</sub> = b ∨ c. For b only (2, 4) changes p; for c only (3, 4). Choose a clause on the right to see its p<sub>c</sub> column.</p>'+
  '<p class="muted">Some printings name rows 2 and 6 twice here; the pair with b false and c true is rows 3 and 7.</p>',
 b:'<div id="ch11-tab"></div>',after:'ch11_tab',
 key:'Pair rows with equal minor clauses and a different major clause; where p differs, the major clause determines p.'},

{id:'whole-procedure',s:7,t:'Row pairs',h:'The whole written procedure, done once',
 idea:'<p>A typical written question gives a predicate and asks for its clauses, p<sub>c</sub> for each clause, the truth table and the pairs. The right side answers it in full for p = a ∧ (b ∨ c), one step at a time. The method:</p>'+
  '<ol class="ch11-ol"><li>List the clauses.</li>'+
  '<li>For each clause c, simplify p<sub>c=true</sub> ⊕ p<sub>c=false</sub>.</li>'+
  '<li>Write the truth table, row 1 all true, with a p<sub>c</sub> column per clause: T where p<sub>c</sub> is true.</li>'+
  '<li><b>GACC</b> for c: pair every row with c true and p<sub>c</sub> T with every row with c false and p<sub>c</sub> T.</li>'+
  '<li><b>CACC</b>: keep the pairs where p differs. <b>RACC</b>: keep the pairs whose minor clauses match.</li></ol>'+
  '<p>Write a pair as row numbers, the row with c true first. An empty list means the requirement is infeasible.</p>',
 b:'<div id="ch11-steps"></div>',after:'ch11_steps',
 key:'Clauses, p<sub>c</sub>, truth table with p<sub>c</sub> columns, GACC (cross product), CACC (p differs), RACC (minors equal).'},

{id:'check-pairs',s:7,t:'Check · Row pairs',h:'The CACC pairs for b',
 q:'<p>p = a ∧ (b ∨ c), major clause b. Which pairs of rows satisfy CACC?</p>'+ch11_tt(['a','b','c'],function(a,b,c){return a&&(b||c)}),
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
