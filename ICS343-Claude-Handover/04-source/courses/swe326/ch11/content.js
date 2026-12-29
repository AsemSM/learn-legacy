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
/* notation tokens and linked words (systems/reading, README there). Every piece of notation in prose is a token of one
   kind: pred (a predicate), cl (a clause), sym (a named symbol: p, TR, p_c, an operator), rows (a row pair), set, val.
   The reading system gives each kind its face, a peek with its meaning (courses/swe326/glossary.json) and links it to
   the figure (a clause token lights its column, a row pair its rows). tools/notation_lint.py warns about unmarked notation. */
function ch11_n(k,h,v,ln){return '<span class="nt" data-k="'+k+'"'+(v?' data-v="'+v+'"':'')+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function ch11_pr(h,v,ln){return ch11_n('pred',h,v,ln)}
function ch11_c(h,v,ln){return ch11_n('cl',h,v,ln)}
function ch11_s(h,v,ln){return ch11_n('sym',h,v,ln)}
function ch11_rw(a,b){return ch11_n('rows','('+a+', '+b+')','','rows:'+a+','+b)}
function ch11_set(h,v,ln){return ch11_n('set',h,v,ln)}
function ch11_v(h){return ch11_n('val',h)}
function ch11_lk(h,ln){return '<span class="lk" data-ln="'+ln+'">'+h+'</span>'}
function ch11_tm(h,t,v,ln){return '<span class="'+(ln?'lk ':'')+'tm" data-t="'+(t||h)+'"'+(v?' data-v="'+v+'"':'')+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function ch11_disp(h){return '<p class="nt-disp">'+h+'</p>'}
/* beats: [{t:'short name', p:'one or two sentences (html)', show:'figure keys lit', build:'keys drawn', press:'figure button label'}] */
function ch11_beats(list){return '<ol class="beats">'+list.map(function(b){return '<li class="beat"'+(b.show?' data-show="'+b.show+'"':'')+(b.build?' data-build="'+b.build+'"':'')+(b.press?' data-press="'+b.press+'"':'')+'><p class="bt">'+b.t+'</p><div class="bb">'+ch11_para(b.p)+'</div></li>'}).join('')+'</ol>'}
/* plain prose from the same list: beats are a tool for procedures and multi-step worked examples, not a slide template */
function ch11_prose(list){return list.map(function(b){return ch11_para(b.p)}).join('')}
/* leading text before a block (a definition, a displayed line) gets its own paragraph, so no block sits inside a <p> */
function ch11_para(h){var m=h.search(/<(p|div|ol)\b/);return m<0?'<p>'+h+'</p>':m===0?h:'<p>'+h.slice(0,m)+'</p>'+h.slice(m)}
var ch11_p=ch11_s('p'),ch11_TR=ch11_tm('TR','TR'),ch11_P=ch11_s('P'),ch11_ci=ch11_s('c<sub>i</sub>'),ch11_cj=ch11_s('c<sub>j</sub>'),ch11_Cp=ch11_s('C<sub>p</sub>');
function ch11_pc(c){return ch11_s('p<sub>'+(c||'c')+'</sub>','','col:p'+(c||'c'))}
var ch11_AND=ch11_s('∧'),ch11_OR=ch11_s('∨'),ch11_NOT=ch11_s('¬'),ch11_XOR=ch11_s('⊕'),ch11_IFF=ch11_s('↔');

function ch11_sym(items){return '<ul class="ch11-sym">'+items.map(function(x){return '<li><b>'+x[0]+'</b>'+x[1]+'</li>'}).join('')+'</ul>'}

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 326 · Chapter 11',h:'Logic coverage: testing each clause where it decides the outcome',hero:true,
 idea:'<p>Every <code>if</code> in a program, every guard on a state machine transition and many requirements hold a logical expression. Each part of it can be wrong: a less-than where less-or-equal was meant, a missing negation, an and that should be an or.</p>'+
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
 idea:ch11_prose([
  {t:'In code',build:'card:code',show:'code:cond pred:code',p:'Wherever software makes a decision, a logical expression decides it. In code, the '+ch11_lk('condition of an if statement','code:cond')+' decides whether '+ch11_lk('<code>o.m()</code>','code:then')+' or '+ch11_lk('<code>o.n()</code>','code:else')+' runs. Written with logic symbols (<code>||</code> as '+ch11_s('∨','','op:or')+', <code>&amp;&amp;</code> as '+ch11_s('∧','','op:and')+') it is the '+ch11_tm('predicate','predicate')+' under the code: an expression that is either true or false.'},
  {t:'In a state machine',build:'card:fsm',show:'fsm:guard pred:fsm',p:'The '+ch11_tm('guard','guard')+' on a transition: pressing '+ch11_lk('button2','cl:button2')+' moves to the next state, but only '+ch11_lk('when the gear is in park','cl:gear')+'.'},
  {t:'In a requirement',build:'card:req',show:'cl:full cl:null',p:'A '+ch11_tm('precondition','precondition')+' written in words: the stack is '+ch11_lk('not full','cl:full')+' and the reference is '+ch11_lk('not null','cl:null')+'. UML activity graphs and SQL queries are further sources. Remember the kinds of source, not these examples.'},
  {t:'Why test them',show:'pred:code pred:fsm pred:req',p:'In safety-critical software the US FAA requires these expressions to be covered by tests. Testing one means choosing <b>some subset</b> of its '+ch11_tm('truth assignments','truth assignment')+' (one choice of true or false for each part of the expression); this chapter is about choosing it well.'}]),
 b:'<div id="ch11-src"></div>',after:'ch11_src',
 key:'Sources: program decisions, state machine guards, requirements, activity graph decisions, SQL queries.'},
{id:'predicate-clause',s:1,t:'Predicates and clauses',h:'A predicate is built from clauses joined by logical operators',
 idea:ch11_prose([
  {t:'Predicate',show:'row:¬ row:∧ row:∨ row:→ row:⊕ row:↔',p:'Two words carry the chapter. A <b>predicate</b> is an expression that evaluates to a boolean value, true or false. Its parts are joined by the six '+ch11_lk('logical operators','row:¬ row:∧ row:∨ row:→ row:⊕ row:↔')+' in the first table; '+ch11_NOT+' binds tightest, then '+ch11_AND+', then '+ch11_OR+'.'},
  {t:'Clause',p:'A <b>clause</b> is a predicate with no logical operators: the smallest piece that is true or false on its own. It can be a boolean variable, a comparison or a boolean function call.'},
  {t:'The four clauses of one predicate',show:'row:a<b row:f(z) row:D row:m>=n*o',p:ch11_disp(ch11_pr('(a &lt; b) ∨ f (z) ∧ D ∧ (m &gt;= n*o)'))+'<p>This predicate has four clauses, listed in the second table: '+ch11_c('a &lt; b','','row:a<b')+', '+ch11_c('f (z)','','row:f(z)')+', '+ch11_c('D','','row:D')+' and '+ch11_c('m &gt;= n*o','','row:m>=n*o')+'.</p>'},
  {t:'Two traps',show:'row:m>=n*o',p:'The * in n*o is arithmetic, so '+ch11_c('m &gt;= n*o','','row:m>=n*o')+' stays one clause. And '+ch11_s('!=','','')+' is one comparison, not a negation.'}]),
 b:ch11_tab(['Operator','Name'],[[ch11_s('¬'),'negation'],[ch11_s('∧'),'and'],[ch11_s('∨'),'or'],[ch11_s('→'),'implication: false only when the left side is true and the right side false'],[ch11_s('⊕'),'exclusive or: true when exactly one side is true'],[ch11_s('↔'),'equivalence']],'ch11-ops')+
  ch11_tab(['Clause','Kind'],[[ch11_c('a &lt; b','','row:a<b'),'relational expression'],[ch11_c('f (z)','','row:f(z)'),'boolean-valued function'],[ch11_c('D','','row:D'),'boolean variable'],[ch11_c('m &gt;= n*o','','row:m>=n*o'),'relational expression']]),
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
 idea:ch11_prose([
  {t:'The running example',show:'col:a col:b col:m col:n col:o',p:'This section tests one predicate, '+ch11_s('p','','col:p')+', written out here: '+ch11_pr('((a &lt; b) ∨ D) ∧ (m &gt;= n*o)')+'. Each row of the table is a test: '+ch11_lk('its input values','col:a col:b col:m col:n col:o')+', then '+ch11_lk('the clauses','col:a<b col:D col:m>=n*o')+' and '+ch11_s('p','','col:p')+' they produce.'},
  {t:'The criterion',show:'col:p',p:ch11_def('Predicate Coverage (PC)','For each '+ch11_p+' in '+ch11_s('P','{p}, just this one predicate')+' (P is the set of predicates under test; here it holds only '+ch11_p+'), '+ch11_tm('TR','TR','{p is true, p is false}')+' (the test requirements) contains two requirements: '+ch11_p+' evaluates to true, and '+ch11_p+' evaluates to false.')},
  {t:'Two tests meet it',press:'p is true',show:'cell:1,p cell:2,p',p:ch11_lk('Test 1','row:1')+' makes '+ch11_p+' true and '+ch11_lk('test 2','row:2')+' makes it false, so '+ch11_set('{1, 2}','','rows:1,2')+' meets PC. Press a requirement to see which tests meet it.'},
  {t:'What PC never sees',press:'p is false',show:'cell:1,a<b cell:3,a<b cell:1,D cell:3,D',p:'But '+ch11_lk('tests 1 and 3','rows:1,3')+' meet PC too, and '+ch11_c('a &lt; b','','cell:1,a<b cell:3,a<b')+' and '+ch11_c('D','','cell:1,D cell:3,D')+' are true in both. <b>PC never looks at the clauses.</b>'}]),
 b:'<div id="ch11-wpc"></div>',after:'ch11_wpc',
 key:'PC: '+ch11_p+' true once and false once, two tests. On a program\'s branch predicates, PC is edge coverage.'},
{id:'cc',s:2,t:'Predicate and clause coverage',h:'Clause coverage: make each clause true and false',
 idea:ch11_prose([
  {t:'One level down',show:'col:a<b col:D col:m>=n*o',p:'To reach the clauses, move the requirements down one level. '+ch11_s('C')+' is the set of all clauses of the predicates in '+ch11_P+'; for our '+ch11_p+' it holds three:'+ch11_disp(ch11_s('C')+' = '+ch11_set('{a &lt; b, D, m &gt;= n*o}','','col:a<b col:D col:m>=n*o'))},
  {t:'The criterion',p:ch11_def('Clause Coverage (CC)','For each '+ch11_s('c','a clause, such as D')+' in '+ch11_s('C')+', '+ch11_TR+' contains two requirements: '+ch11_s('c')+' evaluates to true, and '+ch11_s('c')+' evaluates to false.')},
  {t:'Six requirements, two tests',press:'a &lt; b true',show:'rows:1,2',p:'On the example '+ch11_TR+' has six requirements: each clause true, and each false. Nothing ties the clauses together, so '+ch11_lk('test 1','row:1')+' makes every clause true and '+ch11_lk('test 2','row:2')+' makes every clause false. Press a requirement to light the cell that meets it.'},
  {t:'What CC ignores',show:'col:p',p:'Notice what CC ignores: <b>the value of '+ch11_p+'</b>. Here '+ch11_s('p','','col:p')+' happens to differ between the tests, but CC never asks for that.'}]),
 b:'<div id="ch11-wcc"></div>',after:'ch11_wcc',
 key:'CC: each clause true once and false once. Gather the true values into one test and the false values into another.'},
{id:'pc-vs-cc',s:2,t:'Predicate and clause coverage',h:'Neither predicate nor clause coverage subsumes the other',
 idea:ch11_prose([
  {t:'Subsumption',p:'It is tempting to think CC (each clause true and false) is stronger than PC (the whole predicate true and false), since it looks inside the predicate. To compare criteria we use subsumption: one criterion '+ch11_tm('<b>subsumes</b>','subsumes')+' another when every test set that satisfies the first also satisfies the second.'},
  {t:'CC without PC',show:'rows:2,3 col:p',p:'Take '+ch11_pr('p = a ∨ b')+'; its four possible tests are the rows. '+ch11_lk('Rows 2 and 3','rows:2,3')+' make each clause true once and false once, so they satisfy CC, yet '+ch11_s('p','','col:p')+' is true in both: PC fails.'},
  {t:'PC without CC',show:'rows:2,4 col:b',p:ch11_lk('Rows 2 and 4','rows:2,4')+' make '+ch11_p+' true then false, so they satisfy PC, but '+ch11_c('b')+' is never true: CC fails.'},
  {t:'Neither subsumes the other',show:'rows:1,4',p:'One counterexample each way: <b>neither criterion subsumes the other</b>. Press rows to check both sets. '+ch11_lk('Rows 1 and 4','rows:1,4')+' satisfy both, which looks like a cure; the next section shows why it is not.'}]),
 b:'<div id="ch11-pick"></div>',after:'ch11_pick',
 key:ch11_pr('p = a ∨ b')+': rows '+ch11_set('{2, 3}')+' satisfy CC but not PC; rows '+ch11_set('{2, 4}')+' satisfy PC but not CC.'},
{id:'coc',s:2,t:'Predicate and clause coverage',h:'Combinatorial coverage: every combination, at a price',
 idea:ch11_prose([
  {t:'Try everything',p:'The direct cure for the gaps in PC and CC is to try everything. '+ch11_Cp+' means the clauses of one predicate '+ch11_p+'.'+ch11_def('Combinatorial Coverage (CoC)','For each '+ch11_p+' in '+ch11_P+', '+ch11_TR+' has test requirements for the clauses in '+ch11_Cp+' to evaluate to each possible combination of truth values.')},
  {t:'Every row',press:'CoC: every row',show:'rows:1,2,3,4,5,6,7,8',p:'That is every row of the '+ch11_tm('truth table','truth table')+': row 1 has every clause true, and the rows count down as in binary. On our '+ch11_p+', '+ch11_TR+' has 8 requirements, one per row.'},
  {t:'Where CC stops',press:'The two CC tests',show:'rows:1,8',p:'The two CC tests reach only '+ch11_lk('rows 1 and 8','rows:1,8')+'.'},
  {t:'The price',p:ch11_s('N','3 clauses here')+' clauses give 2<sup>N</sup> rows, 1024 for ten. CoC is impractical beyond 3 or 4 clauses. What we want is to test each clause <b>independently</b>, in about '+ch11_s('N')+' tests.'}]),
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
 idea:ch11_prose([
  {t:'Back to CC test 1',p:'CC has a weakness: the values it asks for do not always matter. Take CC test 1 again, where every clause is true:'+ch11_disp(ch11_pr('((5 &lt; 10) ∨ true) ∧ (1 &gt;= 1*1)'))},
  {t:'It stays true',p:'The figure holds '+ch11_c('D')+' and '+ch11_c('m &gt;= n*o')+' at these values and shows '+ch11_p+' for '+ch11_c('a &lt; b')+' true and for '+ch11_c('a &lt; b')+' false. <b>'+ch11_p+' stays true either way</b>, because '+ch11_c('D')+' still holds up the or.'},
  {t:'Exercised, not tested',p:'So test 1 exercises '+ch11_c('a &lt; b')+' without testing it: if it were coded as '+ch11_c('a &gt; b')+', '+ch11_p+' would not change and the fault would go unseen. Set '+ch11_c('D')+' to false and '+ch11_c('a &lt; b')+' takes charge: flipping it now flips '+ch11_p+'.'},
  {t:'Active',p:'To really test a clause, set the others so that it decides '+ch11_p+'. Such a clause is called '+ch11_tm('<b>active</b>','active')+'.'}]),
 b:'<div id="ch11-flip8"></div>',after:'ch11_flip8',
 key:'A clause is really tested only when it is active: the other clauses are set so that it decides '+ch11_p+'.'},
{id:'determination',s:3,t:'Active clauses',h:'A clause determines p when flipping it flips p',
 idea:ch11_prose([
  {t:'Major and minor',p:'To make "decides" precise, look at one clause at a time. The clause in focus is the <b>major clause</b>, '+ch11_ci+'; every other clause is a <b>minor clause</b>, '+ch11_cj+'. Each clause takes its turn as major.'},
  {t:'The definition',p:ch11_def('Determination','Given a major clause '+ch11_ci+' in predicate '+ch11_p+', '+ch11_ci+' determines '+ch11_p+' if the minor clauses '+ch11_cj+' have values so that changing the truth value of '+ch11_ci+' changes the truth value of '+ch11_p+'.')},
  {t:'On the example',p:'Here, '+ch11_pr('p = a ∨ (b ∧ c)')+' with major clause '+ch11_c('a')+'. With '+ch11_c('b')+' false and '+ch11_c('c')+' true, flipping '+ch11_c('a')+' flips '+ch11_p+': <b>'+ch11_c('a')+' determines '+ch11_p+'</b>. Set '+ch11_c('b')+' and '+ch11_c('c')+' both true and '+ch11_c('a')+' stops mattering.'},
  {t:'Two rules',p:'In '+ch11_pr('A ∨ B')+', A determines '+ch11_p+' only when B is false. In '+ch11_pr('A ∧ B')+', only when B is true. Determining is not equalling: in '+ch11_pr('p = ¬a')+', '+ch11_c('a')+' always determines '+ch11_p+', yet the two always differ.'}]),
 b:'<div id="ch11-flip"></div>',after:'ch11_flip',
 key:ch11_ci+' determines '+ch11_p+' when the minor clauses are set so that flipping '+ch11_ci+' flips '+ch11_p+'. '+ch11_pr('A ∨ B')+': B false. '+ch11_pr('A ∧ B')+': B true.'},
{id:'acc',s:3,t:'Active clauses',h:'Active clause coverage: each clause true and false while it determines p',
 idea:ch11_prose([
  {t:'The definition',p:ch11_def('Active Clause Coverage (ACC)','For each '+ch11_p+' in '+ch11_P+' and each major clause '+ch11_ci+' in '+ch11_Cp+', choose minor clauses '+ch11_cj+', '+ch11_pr('j ≠ i')+', so that '+ch11_ci+' determines '+ch11_p+'. '+ch11_TR+' has two requirements for each '+ch11_ci+': '+ch11_ci+' evaluates to true and '+ch11_ci+' evaluates to false.')},
  {t:'Read the quantifiers',p:'<b>Each</b> clause takes a turn as major, and each gets two requirements, both with it active.'},
  {t:'A two-clause or',press:'a = T',show:'rows:2,4 rows:3,4',p:'On '+ch11_pr('p = a ∨ b')+', '+ch11_c('a')+' is active only when '+ch11_c('b')+' is false, so clause a needs '+ch11_lk('rows 2 and 4','rows:2,4')+'. Clause b needs '+ch11_lk('rows 3 and 4','rows:3,4')+'.'},
  {t:'Three tests',show:'rows:2,3,4',p:'Four requirements, but row 4 serves two, so <b>three tests</b> satisfy ACC. In general n clauses need between n and 2n tests. ACC is close to '+ch11_tm('MCDC','MCDC')+' (Modified Condition/Decision Coverage: each condition must be shown to change the decision on its own), which the US FAA requires for flight software. ACC hides one ambiguity, taken up next.'}]),
 b:'<div id="ch11-wacc"></div>',after:'ch11_wacc',
 key:'ACC: for each clause, one test with it true and one with it false, both with it determining '+ch11_p+'. n to 2n tests.'},
{id:'ambiguity',s:3,t:'Active clauses',h:'Must the minor clauses keep their values?',
 idea:ch11_prose([
  {t:'What ACC leaves open',p:'ACC asks for minor values that let the major clause determine '+ch11_p+', once with it true and once with it false. It does not say whether the minor clauses must keep the <b>same</b> values in those two tests.'},
  {t:'A pair to try',show:'rows:3,8',p:'Take '+ch11_pr('p = a ∨ (b ∧ c)')+', major clause '+ch11_c('a')+'. '+ch11_lk('Row 3','row:3')+' ('+ch11_v('a = T, b = F, c = T')+') and '+ch11_lk('row 8','row:8')+' (all false) both have '+ch11_c('a')+' active, and '+ch11_p+' differs: true, then false. But '+ch11_c('c')+' changed between them.'},
  {t:'Three answers',p:'The comparator runs four checks on any pair. The pair '+ch11_rw(3,8)+' passes three and fails "minor clauses equal". Three answers to the question give three criteria, GACC, CACC and RACC, each defined on the next slides.'}]),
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
 idea:ch11_prose([
  {t:'The minors may change',p:'The first answer: the minor clauses may change.'+ch11_def('General Active Clause Coverage (GACC)','For each '+ch11_p+' in '+ch11_P+' and each major clause '+ch11_ci+' in '+ch11_Cp+', choose minor clauses '+ch11_cj+', '+ch11_pr('j ≠ i')+', so that '+ch11_ci+' determines '+ch11_p+'. '+ch11_TR+' has two requirements for each '+ch11_ci+': '+ch11_ci+' evaluates to true and '+ch11_ci+' evaluates to false. The values chosen for the minor clauses '+ch11_cj+' do not need to be the same when '+ch11_ci+' is true as when '+ch11_ci+' is false.')},
  {t:'a true',press:'a = T',show:'rows:1,2,3',p:'From here on the running example is '+ch11_pr('p = a ∧ (b ∨ c)')+'. Press a = T: the rows where '+ch11_c('a')+' is true and determines '+ch11_p+' light up, '+ch11_lk('rows 1, 2, 3','rows:1,2,3')+'.'},
  {t:'Any one of each',press:'a = F',show:'rows:1,7',p:'Press a = F: '+ch11_lk('rows 5, 6, 7','rows:5,6,7')+'. GACC for a takes <b>any one of each</b>, for example '+ch11_rw(1,7)+', even though '+ch11_c('b')+' changes between them.'}]),
 b:'<div id="ch11-wgacc"></div>',after:'ch11_wgacc',
 key:'GACC: each clause active once true and once false; the minor clauses may differ between the two tests.'},
{id:'gacc-no-pc',s:4,t:'GACC, CACC and RACC',h:'GACC does not subsume predicate coverage',
 idea:ch11_prose([
  {t:'An equivalence',p:'GACC\'s freedom to change the minor clauses has a cost. Take the equivalence '+ch11_pr('p = a ↔ b')+', true when its two sides are equal. Flip either clause and '+ch11_p+' flips, whatever the other one is: each clause determines '+ch11_p+' in every row.'},
  {t:'Two tests serve both',show:'rows:1,4',p:'So the two tests '+ch11_v('TT')+' (both true) and '+ch11_v('FF')+' (both false) serve clause a, and they serve clause b as well. Together they meet every GACC requirement.'},
  {t:'Never false',show:'col:p',p:'Yet '+ch11_s('p','','col:p')+' is true in both tests, as the comparator shows. <b>GACC does not subsume predicate coverage.</b>'}]),
 b:'<div id="ch11-gacc"></div>',after:'ch11_gacc',
 key:'On '+ch11_pr('a ↔ b')+', '+ch11_set('{TT, FF}')+' meets GACC but '+ch11_p+' is never false: GACC does not subsume PC.'},
{id:'cacc',s:4,t:'GACC, CACC and RACC',h:'CACC: the predicate must come out true once and false once',
 idea:ch11_prose([
  {t:'The predicate must change',p:'The second answer: the minor clauses may change, but '+ch11_p+' must change too. CACC is GACC with its last sentence replaced by this one:'+ch11_def('Correlated Active Clause Coverage (CACC)','The values chosen for the minor clauses '+ch11_cj+' must cause '+ch11_p+' to be true for one value of the major clause '+ch11_ci+' and false for the other, that is, '+ch11_pr('p(c<sub>i</sub> = true) ≠ p(c<sub>i</sub> = false)')+'.')},
  {t:'CACC subsumes PC',p:'Since '+ch11_p+' must differ, <b>CACC subsumes PC</b>. On '+ch11_pr('a ↔ b')+' it needs a third test: '+ch11_v('TT')+', '+ch11_v('TF')+' and '+ch11_v('FT')+'.'},
  {t:'Nine pairs',show:'rows:1,2,3,5,6,7',p:'On '+ch11_pr('a ∧ (b ∨ c)')+', the figure lights the rows where '+ch11_c('a')+' determines '+ch11_p+'. '+ch11_lk('Rows 1, 2, 3','rows:1,2,3')+' have '+ch11_v('p = T')+' and '+ch11_lk('rows 5, 6, 7','rows:5,6,7')+' have '+ch11_v('p = F')+', so every one of the <b>nine</b> pairs across meets CACC for a.'}]),
 b:'<div id="ch11-cacc"></div>',after:'ch11_cacc',
 key:'CACC: '+ch11_p+' must differ between the two tests. '+ch11_pr('a ∧ (b ∨ c)')+', clause a: rows 1, 2, 3 against 5, 6, 7, nine pairs.'},
{id:'racc',s:4,t:'GACC, CACC and RACC',h:'RACC: only the major clause may change',
 idea:ch11_prose([
  {t:'The minors stay put',p:'The third answer: the minor clauses must stay the same. RACC is GACC with its last sentence replaced by this one:'+ch11_def('Restricted Active Clause Coverage (RACC)','The values chosen for the minor clauses '+ch11_cj+' must be the same when '+ch11_ci+' is true as when '+ch11_ci+' is false, that is, '+ch11_pr('c<sub>j</sub>(c<sub>i</sub> = true) = c<sub>j</sub>(c<sub>i</sub> = false)')+' for all '+ch11_cj+'.')},
  {t:'Three of the nine',p:'On '+ch11_pr('a ∧ (b ∨ c)')+', clause a, only three of the nine CACC pairs keep '+ch11_c('b')+' and '+ch11_c('c')+' fixed:'+ch11_disp(ch11_rw(1,5)+' &nbsp; '+ch11_rw(2,6)+' &nbsp; '+ch11_rw(3,7))},
  {t:'Stronger, and stricter',show:'rows:2,6',p:'The comparator checks '+ch11_rw(2,6)+'. With the minors fixed, flipping an active '+ch11_c('a')+' flips '+ch11_p+' anyway, so <b>RACC subsumes CACC</b>. Yet nothing logical forces the restriction, and it often makes requirements infeasible.'}]),
 b:'<div id="ch11-racc"></div>',after:'ch11_racc',
 key:'RACC: minor clauses identical. '+ch11_pr('a ∧ (b ∨ c)')+', clause a: '+ch11_rw(1,5)+', '+ch11_rw(2,6)+', '+ch11_rw(3,7)+'.'},
{id:'pair-matrix',s:4,t:'GACC, CACC and RACC',h:'Every pair at once: what each criterion keeps',
 idea:ch11_prose([
  {t:'Every candidate pair',p:'The matrix lists every candidate pair for clause a: rows with '+ch11_c('a')+' true down the side, rows with '+ch11_c('a')+' false across the top. Hatched lines are rows where '+ch11_c('a')+' does not determine '+ch11_p+'.'},
  {t:'9, 9 and 3',p:'Switch between GACC, CACC and RACC and watch which cells stay. On '+ch11_pr('a ∧ (b ∨ c)')+', GACC and CACC keep the same <b>nine</b> cells, since '+ch11_p+' already differs in every active pair. RACC keeps three.'},
  {t:'16, 10 and 4',p:'The second predicate, '+ch11_pr('a ↔ (b ∧ c)')+', is our own, chosen to pull the three apart. Clause a determines '+ch11_p+' in every row, so GACC keeps all 4 × 4 cells; CACC drops the six where '+ch11_p+' is the same in both rows; RACC keeps the four matching pairs.'}]),
 b:'<div id="ch11-pm"></div>',after:'ch11_pm',
 key:'Clause a: '+ch11_pr('a ∧ (b ∨ c)')+' has 9, 9, 3 pairs (GACC, CACC, RACC); '+ch11_pr('a ↔ (b ∧ c)')+' has 16, 10, 4.'},
{id:'valve',s:4,t:'GACC, CACC and RACC',h:'When RACC is infeasible but CACC is not',
 idea:ch11_beats([
  {t:'Clauses that depend',p:'CACC and RACC part ways when clauses depend on each other, as program variables often do. Picture a valve: it is open in Operational mode and closed in every other mode, and the system is never in Operational and Standby at once.'},
  {t:'Three clauses',p:'Name three clauses: '+ch11_c('a','the valve is closed')+', the valve is closed; '+ch11_c('b','the mode is Operational')+', the mode is Operational; '+ch11_c('c','the mode is Standby')+', the mode is Standby. An action is allowed when '+ch11_pr('p = a ∧ (b ∨ c)')+', the running example.'},
  {t:'Rows the rules strike',show:'rows:3,4,6',p:'The rules strike every row where '+ch11_c('a')+' equals '+ch11_c('b')+', and every row with '+ch11_c('b')+' and '+ch11_c('c')+' both true. Only '+ch11_lk('rows 3, 4 and 6','rows:3,4,6')+' survive.'},
  {t:'RACC is infeasible',show:'rows:3,6',p:'CACC for a still has '+ch11_rw(3,6)+'. Each RACC pair, '+ch11_rw(1,5)+', '+ch11_rw(2,6)+' or '+ch11_rw(3,7)+', holds a struck row: <b>RACC is infeasible for a; CACC is not.</b>'}]),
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
 idea:ch11_prose([
  {t:'Infeasible',p:'A test requirement is '+ch11_tm('<b>infeasible</b>','infeasible')+' when no input can satisfy it. In logic this is common, because one clause can force another, as in the predicate:'+ch11_disp(ch11_pr('(a &gt; b ∧ b &gt; c) ∨ c &gt; a'))},
  {t:'Row 1 is struck',show:'row:1',p:ch11_lk('Row 1','row:1')+', all clauses true, would need '+ch11_pr('a &gt; b &gt; c &gt; a')+': impossible, so it is struck.'},
  {t:'Short-circuit',p:'In the Java loop condition below, once '+ch11_c('i &lt; n')+' is false the <code>&amp;&amp;</code> is settled, so '+ch11_c('a[i] != 0')+' cannot decide:<p class="ch11-eq"><code>while (i &lt; n &amp;&amp; a[i] != 0)</code></p>'},
  {t:'What to do',p:'Recognise such requirements and set them aside: no method finds them all. Better, <b>fall back</b>: if RACC is infeasible for a clause but CACC is not, use the CACC pair.'}]),
 b:'<div id="ch11-inf"></div>',after:'ch11_inf',
 key:'Infeasible: no input meets the requirement. Recognise it and set it aside, or fall back to the subsumed criterion.'},
{id:'subsumption',s:5,t:'Infeasibility and subsumption',h:'How the logic criteria subsume one another',
 idea:ch11_prose([
  {t:'Reading the graph',p:'An arrow from one criterion to another means the first '+ch11_tm('subsumes','subsumes')+' the second. '+ch11_tm('CACC','CACC','','crit:CACC')+' opens lit with everything it subsumes; click any box to light its own.'},
  {t:'The chain',show:'crit:CoC crit:RACC crit:CACC crit:GACC crit:CC',p:ch11_tm('CoC','CoC','','crit:CoC')+' runs every row, so it subsumes all the others. Down the chain '+ch11_tm('RACC','RACC','','crit:RACC')+', '+ch11_tm('CACC','CACC','','crit:CACC')+', '+ch11_tm('GACC','GACC','','crit:GACC')+', '+ch11_tm('CC','CC','','crit:CC')+', each criterion is the next one plus a condition.'},
  {t:'Where PC sits',show:'crit:PC crit:CACC',p:'Only CACC and the criteria above it reach '+ch11_tm('PC','PC','','crit:PC')+': GACC does not ('+ch11_pr('a ↔ b')+' with '+ch11_v('TT')+' and '+ch11_v('FF')+'). CC and PC have no arrow between them ('+ch11_pr('a ∨ b')+').'},
  {t:'Best effort',p:'The graph assumes infeasible requirements are handled '+ch11_tm('<b>best effort</b>','best effort')+': meet the ones that can be met and set the others aside.'}]),
 b:'<div id="ch11-subs"></div>',after:'ch11_subs',
 key:'CoC, then RACC, CACC, GACC, CC in a chain, and CACC also subsumes PC. GACC does not subsume PC; CC and PC are unrelated.'},
{id:'check-subsume',s:5,t:'Check · Subsumption',h:'Read the graph',
 q:'<p>Which statement is true?</p>',
 o:['Every test set that satisfies GACC also satisfies PC','Every test set that satisfies CACC also satisfies CC','Every test set that satisfies CC also satisfies PC','Every test set that satisfies RACC also satisfies CoC'],a:1,
 why:'CACC subsumes GACC, and GACC subsumes CC: each clause is made true and false in its pair. So a CACC test set always satisfies CC.',
 miss:{0:{why:'That assumes active clauses force p both ways. a ↔ b with {TT, FF} meets GACC while p is always true.',tag:'gacc-implies-pc'},2:{why:'That assumes covering the clauses covers the predicate. a ∨ b with rows 2 and 3 meets CC, and p is never false.',tag:'cc-implies-pc'},3:{why:'That reads an arrow backwards. CoC subsumes RACC; RACC needs only a pair per clause, not every row.',tag:'subsumption-reversed'}},
 whyNot:{0:'GACC does not subsume PC (a ↔ b).',2:'CC does not subsume PC (a ∨ b, rows 2 and 3).',3:'The arrow runs from CoC to RACC, not the other way.'},
 hint:'Follow the arrows down from the criterion named first.'},

/* ===================== 6 Finding p_c by XOR ===================== */
{id:'pc-formula',s:6,t:'Determination by XOR',h:'Turning determination into a formula',
 idea:ch11_beats([
  {t:'Two copies of the predicate',p:'Trying rows one by one to see where a clause determines '+ch11_p+' gets slow on bigger predicates, so they need a method. Determination says '+ch11_v('c = true')+' and '+ch11_v('c = false')+' must give different values of '+ch11_p+'. So build two copies of '+ch11_p+' (c must appear once in it): '+ch11_s('p<sub>c=true</sub>')+', which is '+ch11_p+' with every c replaced by true, and '+ch11_s('p<sub>c=false</sub>')+', with every c replaced by false.'},
  {t:'Their exclusive or',p:'Both copies hold only the minor clauses. They differ exactly when their <b>exclusive or</b> ('+ch11_XOR+': one side true, not both) is true. That exclusive or is named '+ch11_pc()+', the condition under which c determines '+ch11_p+':'+ch11_disp(ch11_pc()+' = '+ch11_s('p<sub>c=true</sub>')+' '+ch11_XOR+' '+ch11_s('p<sub>c=false</sub>'))+'<p><b>'+ch11_pc()+' is true exactly where c determines '+ch11_p+'.</b></p>'},
  {t:'A first example',p:'On '+ch11_pr('p = a ∨ b')+', '+ch11_c('a')+' determines '+ch11_p+' when '+ch11_c('b')+' is false:'+ch11_disp(ch11_pc('a')+' = '+ch11_pr('(true ∨ b) ⊕ (false ∨ b) = true ⊕ b = ¬b'))}]),
 b:'<div id="ch11-xref"></div>',after:'ch11_xref',
 key:ch11_pc()+' = '+ch11_s('p<sub>c=true</sub>')+' '+ch11_XOR+' '+ch11_s('p<sub>c=false</sub>')+': true exactly where c determines '+ch11_p+'. Learn the '+ch11_XOR+' identities.'},
{id:'xor-examples',s:6,t:'Determination by XOR',h:'First derivations: or, and, and an equivalence',
 idea:ch11_prose([
  {t:'Three moves',p:'Every derivation makes three moves. Write the two copies of '+ch11_p+', with c replaced by true and by false. Simplify each copy with the identities for true and false. Then simplify the exclusive or.'},
  {t:'Four results',p:ch11_disp(ch11_pr('a ∨ b')+': &nbsp;'+ch11_pc('a')+' = '+ch11_pr('¬b')+'<br>'+ch11_pr('a ∧ b')+': &nbsp;'+ch11_pc('a')+' = '+ch11_c('b')+'<br>'+ch11_pr('a ∨ (b ∧ c)')+': &nbsp;'+ch11_pc('a')+' = '+ch11_pr('¬b ∨ ¬c')+'<br>'+ch11_pr('a ↔ b')+': &nbsp;'+ch11_pc('a')+' = '+ch11_v('true'))+'<p>Choose an example and step through it.</p>'},
  {t:'Reading a result',p:'Each result reads as a rule. In '+ch11_pr('a ∧ b')+', '+ch11_c('a')+' decides '+ch11_p+' <b>when b is true</b>. The last result, true, means '+ch11_c('a')+' decides '+ch11_p+' for every value of '+ch11_c('b')+', which is why GACC could serve clause a with '+ch11_v('TT')+' and '+ch11_v('FF')+'.'}]),
 b:'<div id="ch11-xpick"></div>',after:'ch11_xpick',
 key:ch11_pr('a ∨ b')+': '+ch11_pc('a')+' = '+ch11_pr('¬b')+'. '+ch11_pr('a ∧ b')+': '+ch11_pc('a')+' = '+ch11_c('b')+'. '+ch11_pr('a ∨ (b ∧ c)')+': '+ch11_pc('a')+' = '+ch11_pr('¬b ∨ ¬c')+'. '+ch11_pr('a ↔ b')+': '+ch11_pc('a')+' = true.'},
{id:'xor-subtle',s:6,t:'Determination by XOR',h:'A more subtle example: a clause that never matters',
 idea:ch11_prose([
  {t:'Clause a',p:ch11_disp(ch11_pr('p = (a ∧ b) ∨ (a ∧ ¬b)'))+'<p>This predicate seems to use two clauses. For a: replacing a by true leaves '+ch11_pr('b ∨ ¬b')+', which is true; replacing it by false leaves false. So '+ch11_pc('a')+' = '+ch11_pr('true ⊕ false = true')+': '+ch11_c('a')+' determines '+ch11_p+' in every test.</p>'},
  {t:'Clause b',p:'For b, both copies simplify to '+ch11_c('a')+', and '+ch11_pr('a ⊕ a = false')+'. <b>'+ch11_c('b')+' never determines '+ch11_p+'.</b> Flipping it never changes '+ch11_p+'; the predicate is really just '+ch11_pr('p = a')+'.'},
  {t:'A redundant clause',p:'When '+ch11_pc()+' = false, every active clause requirement for c is infeasible. A clause that cannot affect its predicate is redundant, a strong sign of a fault: perhaps a different clause was meant.'}]),
 b:'<div id="ch11-xsub"></div>',after:'ch11_xsub',
 key:ch11_pc()+' = false: c never determines '+ch11_p+'. It is redundant, ACC for it is infeasible, and the predicate is likely wrong.'},
{id:'xor-extra',s:6,t:'Determination by XOR',h:'An extra subtle example: a ∧ (b ∨ c)',
 idea:ch11_beats([
  {t:'Clause a',p:ch11_disp(ch11_pr('p = a ∧ (b ∨ c)'))+'<p>For a, the copies are '+ch11_pr('b ∨ c')+' and false, so '+ch11_pc('a')+' = '+ch11_pr('b ∨ c')+'. That allows three settings of '+ch11_c('b')+' and '+ch11_c('c')+', not one, and this freedom is exactly where CACC and RACC part ways.</p>'},
  {t:'Clause b: the copies',p:'For b, '+ch11_v('b = true')+' makes '+ch11_pr('b ∨ c')+' true, so the first copy is '+ch11_c('a')+'; '+ch11_v('b = false')+' leaves '+ch11_c('c')+', so the second is '+ch11_pr('a ∧ c')+'. That leaves '+ch11_pr('a ⊕ (a ∧ c)')+', where no identity for true or false applies.'},
  {t:'Expand the exclusive or',p:'Write '+ch11_XOR+' with and, or and not, here with '+ch11_pr('x = a')+' and '+ch11_pr('y = a ∧ c')+':'+ch11_disp(ch11_pr('x ⊕ y = (x ∧ ¬y) ∨ (¬x ∧ y)')+'<br>'+ch11_pr('a ⊕ (a ∧ c) = (a ∧ ¬(a ∧ c)) ∨ (¬a ∧ a ∧ c)'))},
  {t:'Simplify, one law per line',p:'Two laws do the rest. A clause and its negation are never both true: '+ch11_pr('x ∧ ¬x = false')+'. '+ch11_tm('De Morgan','De Morgan')+'\'s law moves a not inside a bracket and swaps and with or: '+ch11_pr('¬(x ∧ y) = ¬x ∨ ¬y')+'.'+
   '<div class="nt-disp"><ol><li>'+ch11_pr('¬a ∧ a ∧ c = false')+', so drop it: '+ch11_pr('a ∧ ¬(a ∧ c)')+'</li><li>De Morgan: '+ch11_pr('a ∧ (¬a ∨ ¬c)')+'</li><li>Distribute the and: '+ch11_pr('(a ∧ ¬a) ∨ (a ∧ ¬c)')+'</li><li>'+ch11_pr('a ∧ ¬a = false')+', so drop it: '+ch11_pr('a ∧ ¬c')+'</li></ol></div>'},
  {t:'The result',p:'So <b>'+ch11_pc('b')+' = '+ch11_pr('a ∧ ¬c')+'</b>: '+ch11_c('b')+' decides '+ch11_p+' when '+ch11_c('a')+' is true and '+ch11_c('c')+' is false. The same steps for c give '+ch11_pc('c')+' = '+ch11_pr('a ∧ ¬b')+'. Step through the derivation to check each line.'}]),
 b:'<div id="ch11-xext"></div>',after:'ch11_xext',
 key:ch11_pr('a ∧ (b ∨ c)')+': '+ch11_pc('a')+' = '+ch11_pr('b ∨ c')+', '+ch11_pc('b')+' = '+ch11_pr('a ∧ ¬c')+', '+ch11_pc('c')+' = '+ch11_pr('a ∧ ¬b')+'. Stuck on '+ch11_pr('x ⊕ y')+'? Expand it, then De Morgan and '+ch11_pr('x ∧ ¬x = false')+'.'},
{id:'check-pc',s:6,t:'Check · Determination by XOR',h:'Derive p<sub>b</sub>',
 q:'<p>p = a ∨ (b ∧ c). Which expression is p<sub>b</sub>?</p>',
 o:['c','¬a ∨ c','a ∧ c','¬a ∧ c'],a:3,
 why:'p<sub>b=true</sub> = a ∨ c and p<sub>b=false</sub> = a. Expand: (a ∨ c) ⊕ a = ((a ∨ c) ∧ ¬a) ∨ (¬(a ∨ c) ∧ a). Right half: De Morgan gives ¬a ∧ ¬c ∧ a, which is false because ¬a ∧ a = false. Left half: distribute to (a ∧ ¬a) ∨ (c ∧ ¬a) and drop a ∧ ¬a, leaving ¬a ∧ c. So b decides p when a is false and c is true.',
 miss:{0:{why:'That keeps only b ∧ c and forgets the or. If a is true, p is true whatever b is, so a must be false.',tag:'pc-drop-or-term'},1:{why:'That joins the two conditions with or. b needs both: a false and c true; a ∨ would allow a = T, which blocks b.',tag:'pc-and-or-swap'},2:{why:'That flips the sign of a. With a true, the or is already true, so b cannot decide p.',tag:'pc-sign-error'}},
 whyNot:{0:'a true settles the or, so a must be false too.',1:'Both conditions are needed at once: ∧, not ∨.',2:'a must be false, not true.'},
 hint:'Replace b by true and by false, simplify each copy, then simplify their ⊕.'},

/* ===================== 7 From p_c to row pairs ===================== */
{id:'tabular',s:7,t:'Row pairs',h:'The tabular shortcut: read determination off the truth table',
 idea:ch11_beats([
  {t:'Pair the rows',p:'The truth table offers a shortcut to '+ch11_pc()+', the XOR condition for c to determine '+ch11_p+'. For a major clause, pair each row with the row that has the <b>same minor values</b> and the opposite major value. If '+ch11_p+' differs between the two, the major clause determines '+ch11_p+' in both rows.'},
  {t:'Clause a',show:'rows:1,5 rows:2,6 rows:3,7 rows:4,8',p:'On '+ch11_pr('a ∧ (b ∨ c)')+', clause a, the pairs are:'+ch11_disp(ch11_rw(1,5)+' &nbsp; '+ch11_rw(2,6)+' &nbsp; '+ch11_rw(3,7)+' &nbsp; '+ch11_rw(4,8))+'<p>'+ch11_p+' differs in the first three, not in '+ch11_rw(4,8)+'.</p>'},
  {t:'It matches the formula',show:'col:pa',p:'So '+ch11_c('a')+' determines '+ch11_p+' in rows 1, 2, 3, 5, 6, 7, which matches '+ch11_pc('a')+' = '+ch11_pr('b ∨ c')+'. For b only '+ch11_rw(2,4)+' changes '+ch11_p+'; for c only '+ch11_rw(3,4)+'. Choose a clause to see its '+ch11_pc()+' column.'}]),
 b:'<div id="ch11-tab"></div>',after:'ch11_tab',
 key:'Pair rows with equal minor clauses and a different major clause; where '+ch11_p+' differs, the major clause determines '+ch11_p+'.'},
{id:'whole-procedure',s:7,t:'Row pairs',h:'The whole written procedure, done once',
 idea:ch11_prose([
  {t:'The question',p:'A typical written question gives a predicate and asks for its clauses, '+ch11_pc()+' for each clause, the truth table and the pairs. The step-through answers such a question in full for '+ch11_pr('p = a ∧ (b ∨ c)')+', one step at a time.'},
  {t:'The method',p:'<ol class="ch11-ol"><li>List the clauses.</li>'+
  '<li>For each clause c, simplify '+ch11_s('p<sub>c=true</sub>')+' '+ch11_XOR+' '+ch11_s('p<sub>c=false</sub>')+' (expand '+ch11_XOR+', then De Morgan and '+ch11_pr('x ∧ ¬x = false')+', as on the extra subtle example).</li>'+
  '<li>Write the truth table, row 1 all true, with a '+ch11_pc()+' column per clause: T where '+ch11_pc()+' is true.</li>'+
  '<li><b>GACC</b> for c: pair every row with c true and '+ch11_pc()+' T with every row with c false and '+ch11_pc()+' T.</li>'+
  '<li><b>CACC</b>: keep the pairs where '+ch11_p+' differs. <b>RACC</b>: keep the pairs whose minor clauses match.</li></ol>'},
  {t:'Writing the answer',p:'Write a pair as row numbers, the row with c true first, like '+ch11_rw(2,4)+'. An empty list means the requirement is infeasible.'}]),
 b:'<div id="ch11-steps"></div>',after:'ch11_steps',
 key:'Clauses, '+ch11_pc()+', truth table with '+ch11_pc()+' columns, GACC (cross product), CACC ('+ch11_p+' differs), RACC (minors equal).'},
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
 {show:'<p class="ch11-st"><b>1. Clauses:</b> a, b, c.</p><p class="ch11-st"><b>2. p<sub>c</sub>:</b> p<sub>a</sub> = (true ∧ (b ∨ c)) ⊕ (false ∧ (b ∨ c)) = b ∨ c. p<sub>b</sub> = a ⊕ (a ∧ c) = (a ∧ ¬(a ∧ c)) ∨ (¬a ∧ a ∧ c) = a ∧ (¬a ∨ ¬c) = a ∧ ¬c. p<sub>c</sub> = a ⊕ (a ∧ b) = a ∧ ¬b by the same steps.</p>',
  why:'Each p<sub>c</sub> comes from the XOR of the two copies: expand x ⊕ y = (x ∧ ¬y) ∨ (¬x ∧ y), drop the half that holds ¬a ∧ a (false), apply De Morgan, distribute and drop a ∧ ¬a.'},
 {show:function(){return ch11_procTable()},
  why:'Row 1 all true, counting down. The p<sub>c</sub> columns mark T where each formula is true: p<sub>a</sub> in rows 1, 2, 3, 5, 6, 7; p<sub>b</sub> in 2, 4; p<sub>c</sub> in 3, 4.'},
 {show:'<p class="ch11-st"><b>GACC.</b> a: {1, 2, 3} × {5, 6, 7}, nine pairs. b: (2, 4). c: (3, 4).</p>',
  why:'For a, every row with a = T and p<sub>a</sub> = T meets every row with a = F and p<sub>a</sub> = T.'},
 {show:'<p class="ch11-st"><b>CACC.</b> Same as GACC for every clause: in each pair p goes from T to F.</p>',
  why:'Rows 1, 2, 3 all have p = T and rows 5, 6, 7 all have p = F, so no GACC pair is dropped.'},
 {show:'<p class="ch11-st"><b>RACC.</b> a: (1, 5), (2, 6), (3, 7). b: (2, 4). c: (3, 4).</p>',
  why:'Only the pairs whose minor clauses match survive; b and c have one pair each, which already matches.'}];
