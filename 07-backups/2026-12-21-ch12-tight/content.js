/* SWE 326 Chapter 12: Logic coverage for source code (deck 12, a placeholder whose s02 gives the procedure; book 8.1.6
   and all of 8.3). Plan: STORY.md. Figures: the Thermostat trace panel (test-logic twin), step players that solve a row
   for inputs, and one-offs in widgets.js (refining rows into values, the duplicate-row table, the code pointer, the
   clause-labelled predicate, reachability toggles, the transformation figure). Values: _verify/keys.js. Ids are stable.
   Reading system (systems/reading/README.md): every piece of notation is a token, words that name a figure part link
   to it, and beats are used only on the four procedure slides (four-steps, reachability, pc-backward, cacc-det). */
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
function ch12_ol(items){return '<ol class="ch12-ol">'+items.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ol>'}
/* a code listing in the shared code panel (systems/code-panel) with the book's line numbers in its gutter; hl lists the
   lines to mark. Each numbered line carries the figure key line:N, so a line-number token in the prose lights it.
   No first: no numbers and no keys. o = more code-panel options. */
function ch12_code(lines,first,hl,o){var x=first==null?{nums:false,key:false}:{start:first,key:'line:',on:hl||[]};x.cls='ch12-pre';
  if(o)for(var k in o)x[k]=o[k];var cp=K.use('code-panel');
  /* the build's text extractor gives K.use an empty stub, so it gets the plain listing */
  return cp.list?cp.list(lines,x):'<pre class="code">'+lines.map(x.html?String:ch12_esc).join('\n')+'</pre>'}
var ch12_TH=['   // Decide whether to turn the heater on, and for how long.','   public boolean turnHeaterOn (ProgrammedSettings pSet)','   {',
'      int dTemp = pSet.getSetting (period, day);','',
'      if (((curTemp < dTemp - thresholdDiff) ||','           (override && curTemp < overTemp - thresholdDiff)) &&','           (timeSinceLastRun > minLag))',
'      { // Turn on the heater','         // How long? Assume 1 minute per degree (Fahrenheit)','         int timeNeeded = curTemp - dTemp;','         if (override)',
'            timeNeeded = curTemp - overTemp;','         setRunTime (timeNeeded);','         setHeaterOn (true);','         return (true);','      }','      else','      {',
'         setHeaterOn (false);','         return (false);','      }','   } // End turnHeaterOn'];

/* notation tokens and linked words (systems/reading; ch11 is the worked example). Kinds: pred (a predicate or formula,
   also a clause with values put in), cl (a clause: a, b, x &lt; y), sym (p, p_a, operators; program variables and
   method names carry data-t "program variable" / "unit name"), rows (a row pair), val (a value, a row such as T t f t
   with data-t "row", a line number with data-t "line number"). Glossary: courses/swe326/glossary.json. */
function ch12_n(k,h,v,ln,t){return '<span class="nt" data-k="'+k+'"'+(t?' data-t="'+t+'"':'')+(v?' data-v="'+v+'"':'')+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function ch12_pr(h,v,ln){return ch12_n('pred',h,v,ln)}
function ch12_c(h,v,ln){return ch12_n('cl',h,v,ln)}
function ch12_s(h,v,ln){return ch12_n('sym',h,v,ln)}
function ch12_x(h,v,ln){return ch12_n('sym',h,v,ln,'program variable')}
function ch12_u(h,ln){return ch12_n('sym',h,'',ln,'unit name')}
function ch12_v(h,ln){return ch12_n('val',h,'',ln)}
function ch12_R(h,ln){return ch12_n('val',h,'',ln,'row')}
/* a line number (or range) of the listing: lights line:a to line:b, plus any extra keys (a row of the reachability table) */
function ch12_L(h,a,b,x){var k=[];for(var i=a;i<=(b||a);i++)k.push('line:'+i);return ch12_n('val',h,'',k.join(' ')+(x?' '+x:''),'line number')}
function ch12_rw(a,b,ln){return ch12_n('rows','('+a+', '+b+')','',ln||'rows:'+a+','+b)}
function ch12_lk(h,ln){return '<span class="lk" data-ln="'+ln+'">'+h+'</span>'}
function ch12_tm(h,t,v,ln){return '<span class="'+(ln?'lk ':'')+'tm" data-t="'+(t||h)+'"'+(v?' data-v="'+v+'"':'')+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function ch12_disp(h){return '<p class="nt-disp">'+h+'</p>'}
/* beats: only for procedures. [{t, p, show, build, press}] */
function ch12_beats(list){return '<ol class="beats">'+list.map(function(b){return '<li class="beat"'+(b.show?' data-show="'+b.show+'"':'')+(b.build?' data-build="'+b.build+'"':'')+(b.press?' data-press="'+b.press+'"':'')+'><p class="bt">'+b.t+'</p><div class="bb">'+ch12_para(b.p)+'</div></li>'}).join('')+'</ol>'}
function ch12_para(h){var m=h.search(/<(p|div|ol|ul)\b/);return m<0?'<p>'+h+'</p>':m===0?h:'<p>'+h.slice(0,m)+'</p>'+h.slice(m)}
var ch12_p=ch12_s('p');
function ch12_pc(c){return ch12_s('p<sub>'+(c||'c')+'</sub>')}
var ch12_a=ch12_c('a'),ch12_b=ch12_c('b'),ch12_cc=ch12_c('c'),ch12_d=ch12_c('d');
var ch12_PT='(a ∨ (b ∧ c)) ∧ d';
/* rows of the clause coverage table (first cell text, for row and cell keys) */
var ch12_CCR={a:'a:curTemp&lt;dTemp−thresholdDiff',b:'b:override',c:'c:curTemp&lt;overTemp−thresholdDiff',d:'d:timeSinceLastRun&gt;minLag'};

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 326 · Chapter 12',h:'Logic coverage for source code: from the truth values you need to the inputs you type',hero:true,
 idea:'<p>The last chapter ended with truth values: "clause '+ch12_a+' true, '+ch12_b+' false, and '+ch12_p+' must flip". A program cannot be handed a truth value. It is handed inputs, a temperature or a list of words, and it works out the clause values for itself.</p>'+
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
 idea:ch12_beats([
  {t:'One procedure',show:'step:1 step:2 step:3 step:4',p:'Logic coverage of code follows one procedure, done in the same order every time. '+ch12_lk('The figure lists its four steps','step:1 step:2 step:3 step:4')+', with what you write down at each.'},
  {t:'Steps 1 to 3 repeat',show:'step:1 step:2 step:3',p:'Steps 1 to 3 repeat the last chapter: '+ch12_lk('find each decision\'s predicate','step:1')+', '+ch12_lk('give each clause a letter','step:2')+', and '+ch12_lk('list the rows the criterion needs','step:3')+'.'},
  {t:'Step 4 is new',show:'step:4',p:'<b>Step 4 is new: '+ch12_lk('find program inputs that produce each row','step:4')+'.</b> Some rows can never happen, because they contradict the condition for reaching the decision. Those rows are dropped. The rest of the chapter does each step on real code.'}]),
 b:'<ol class="ch12-flow">'+
   '<li data-ln="step:1"><b>Extract the predicates</b><span>from every if, switch and loop condition, by line number</span><code>lines 28 to 30, line 34</code></li>'+
   '<li data-ln="step:2"><b>Abbreviate the clauses</b><span>one letter per clause</span><code>a: curTemp &lt; dTemp − thresholdDiff</code></li>'+
   '<li data-ln="step:3"><b>Apply the criterion</b><span>PC, CC, GACC, CACC or RACC: the rows it needs</span><code>T t f t</code></li>'+
   '<li data-ln="step:4"><b>Find inputs for each row</b><span>and the expected result; drop rows no input can produce</span><code>curTemp = 63, overTemp = 65, ...</code></li></ol>'+
  ch12_cap('The examples come from the thermostat method worked later; they are illustrations, not to memorise.'),
 key:'Extract predicates, abbreviate clauses, get the rows the criterion needs, then find inputs for each row.'},

/* ===================== 1 Satisfying values (8.1.6) ===================== */
{id:'pc-values',s:1,t:'Satisfying values',h:'A row of truth values becomes values for program variables',
 idea:'<p>Start small, to see how a row of truth values becomes inputs. This predicate has three clauses, and each clause stands for a piece of Java:</p>'+
  ch12_disp(ch12_pr('p = (a ∨ b) ∧ c'))+
  '<p>Clause '+ch12_a+' is '+ch12_c('x &lt; y','','col:x col:y col:a')+', two int variables compared; '+ch12_b+' is '+ch12_x('done')+', a boolean variable; and '+ch12_cc+' is '+ch12_c('list.contains(str)','','col:list col:str col:c')+', a list and a string.</p>'+
  '<p>Predicate coverage needs '+ch12_p+' true once and false once, say the rows (capitals mark the major clause, lowercase the minor ones; here no clause is major yet, so all are lowercase) '+ch12_R('t t t','row:Test1')+' and '+ch12_R('t t f','row:Test2')+'. Each row is then '+ch12_tm('<i>refined</i>','refine')+': <b>you choose values for '+ch12_x('x')+', '+ch12_x('y')+', '+ch12_x('done')+', '+ch12_x('list')+' and '+ch12_x('str')+' that give every clause the row\'s value</b>. '+ch12_lk('The table','col:x col:y col:done col:list col:str')+' does it; choose a test to see each clause worked out.</p>'+
  '<p>Clause '+ch12_a+' is true in both tests, from '+ch12_pr('3 &lt; 5','','cell:Test1,a')+' and from '+ch12_pr('0 &lt; 7','','cell:Test2,a')+'. A clause value is a condition, and any values that meet it will do.</p>',
 b:'<div id="ch12-p816"></div>',after:'ch12_p816',
 key:'Refine each row into variable values; the same clause value can come from many values.'},

{id:'acc-values',s:1,t:'Satisfying values',h:'Active clause rows come from the determination conditions',
 idea:'<p>Predicate coverage left the minor clauses free; the active clause criteria fix them as well. For each major clause, the last chapter\'s XOR method gives the condition under which that clause determines '+ch12_p+', written '+ch12_pc()+':</p>'+
  ch12_disp(ch12_pc('a')+' = '+ch12_pr('¬b ∧ c')+' &nbsp;&nbsp;&nbsp; '+ch12_pc('b')+' = '+ch12_pr('¬a ∧ c')+' &nbsp;&nbsp;&nbsp; '+ch12_pc('c')+' = '+ch12_pr('a ∨ b'))+
  '<p>'+ch12_tm('GACC')+' asks for each clause true and false while its condition holds: six requirements, '+ch12_lk('listed','col:Major')+'. The major clause\'s value is in capitals; the minor clauses come from the formulas. For '+ch12_v('a = T','row:a=T')+', '+ch12_pc('a')+' needs '+ch12_b+' false and '+ch12_cc+' true: '+ch12_R('T f t','row:a=T')+'.</p>'+
  '<p>'+ch12_lk('Row','col:Row')+' is that assignment\'s line in the truth table, counted from '+ch12_v('row 1 = TTT')+' down to '+ch12_v('row 8 = FFF')+', so '+ch12_R('T F T')+' is row 3. <b>Six requirements land on only four rows, so four tests do</b>: '+ch12_lk('rows 3, 5, 6, 7','col:Row col:Test')+'.</p>',
 b:'<div id="ch12-req"></div>',after:'ch12_req',
 key:ch12_pr('(a ∨ b) ∧ c')+': six GACC requirements, two duplicates, four tests (rows 3, 5, 6, 7).'},

{id:'infeasible-racc',s:1,t:'Satisfying values',h:'When the program rules out rows, RACC can fail where CACC still works',
 idea:'<p>For clause '+ch12_cc+' the three flavours differ. The rows where '+ch12_cc+' determines '+ch12_p+' are '+ch12_lk('1, 3, 5','rows:1,3,5')+' ('+ch12_cc+' true) and '+ch12_lk('2, 4, 6','rows:2,4,6')+' ('+ch12_cc+' false). GACC and CACC accept any pair of a true row with a false row: '+ch12_v('3 × 3 = 9')+' pairs. RACC keeps only the pairs whose minor clauses match:</p>'+
  ch12_disp('RACC for '+ch12_cc+': &nbsp; '+ch12_rw(1,2)+' &nbsp; '+ch12_rw(3,4)+' &nbsp; '+ch12_rw(5,6))+
  '<p>Now suppose the program\'s meaning rules out '+ch12_lk('rows 2, 3 and 6','rows:2,3,6')+': no inputs can produce them. They are struck. Every RACC pair uses a struck row, so <b>RACC for '+ch12_cc+' is '+ch12_tm('infeasible')+', while the CACC pairs '+ch12_rw(1,4)+' and '+ch12_rw(5,4)+' remain</b>.</p>'+
  '<p>RACC is also not known to find more faults than CACC. CACC is usually the practical choice, and the one used from here on.</p>',
 b:'<div id="ch12-inf"></div>',after:'ch12_inf',
 key:'Infeasible rows can make RACC impossible while CACC still works; CACC is usually the practical choice.'},

/* ===================== 2 Predicates from code (8.3 intro) ===================== */
{id:'getting-there',s:2,t:'Predicates from code',h:'In programs, the hard part is getting there',
 idea:'<p>In a program, predicates come from decisions: if and switch statements and the conditions of for, while and do-until loops. Most have a single clause, and with one clause every criterion collapses to predicate coverage.</p>'+
  '<p>So choosing truth values is rarely the problem. <b>Getting the test to the decision, with the right values there, is.</b> Two obstacles stand in the way:</p>'+
  ch12_ol(['<i>Reachability</i>: the run must first arrive at the decision.','<i>'+ch12_tm('Internal variables','internal variable')+'</i>: a clause may read a variable local to the method, which no test can set. It must be traced back to the inputs, right to left along '+ch12_lk('the chain','chain')+'.'])+
  '<p>Controlling internal variables is '+ch12_tm('undecidable')+' in general, so logic coverage of code is mostly a unit-testing tool.</p>',
 b:'<div id="ch12-chain"></div>',after:'ch12_chain',
 key:'Two obstacles: reachability (values that reach the decision) and internal variables (values the test cannot set directly).'},

{id:'thermostat-code',s:2,t:'Predicates from code',h:'Thermostat: find the predicates',
 idea:'<p>The running example is '+ch12_u('turnHeaterOn()')+', listed. It belongs to class Thermostat, part of a household programmable thermostat, and decides whether to switch the heater on and for how long.</p>'+
  '<p>It reads the class\'s fields ('+['curTemp','thresholdDiff','override','overTemp','timeSinceLastRun','minLag','period','day'].map(function(x){return ch12_x(x)}).join(', ')+'), each set before the call by a setter method. Its one parameter, '+ch12_x('pSet')+', holds the temperatures the user has programmed.</p>'+
  '<p>Step 1, extracting the predicates, lists each decision\'s predicate by line number. <b>There are two: '+ch12_L('lines 28 to 30',28,30)+', and '+ch12_L('line 34',34)+'.</b> The else on '+ch12_L('line 40',40,44)+' has none of its own; it runs when '+ch12_L('lines 28 to 30',28,30)+' are false.</p>'+
  '<p>Press each label to light its lines.</p>',
 b:'<div id="ch12-lines"></div>',after:'ch12_lines',
 key:'Thermostat has two predicates: '+ch12_L('lines 28 to 30',28,30)+' and '+ch12_L('line 34',34)+'. The else ('+ch12_L('line 40',40,44)+') has none.'},

{id:'abbreviate',s:2,t:'Predicates from code',h:'Thermostat: abbreviate the clauses',
 idea:'<p>The predicate on '+ch12_L('lines 28 to 30',28,30)+' has four clauses and seven variables: '+['curTemp','dTemp','thresholdDiff','override','overTemp','timeSinceLastRun'].map(function(x){return ch12_x(x)}).join(', ')+' and '+ch12_x('minLag')+'. Step 2, abbreviating the clauses, gives each clause a letter, '+ch12_lk('marked on the code','cl:a cl:b cl:c cl:d')+'.</p>'+
  '<p>Clause '+ch12_a+' says the room is colder than the programmed temperature, by more than the threshold; '+ch12_b+' that a person has typed in an override temperature; '+ch12_cc+' that the room is colder than that override temperature, by more than the threshold; and '+ch12_d+' that the heater has rested longer than the minimum lag.</p>'+
  '<p>With the letters, the two predicates read:</p>'+
  ch12_disp(ch12_L('lines 28 to 30',28,30)+': &nbsp; '+ch12_pr('p = '+ch12_PT,'','pred:28to30')+'<br>'+ch12_L('line 34',34)+': &nbsp; '+ch12_b)+
  '<p><b>'+ch12_x('curTemp')+' and '+ch12_x('thresholdDiff')+' appear in both '+ch12_a+' and '+ch12_cc+'</b>, which will matter when values are chosen.</p>',
 b:'<div id="ch12-abc"></div>',after:'ch12_abc',
 key:ch12_a+': '+ch12_c('curTemp &lt; dTemp − thresholdDiff','','cl:a')+', '+ch12_b+': '+ch12_c('override','','cl:b')+', '+ch12_cc+': '+ch12_c('curTemp &lt; overTemp − thresholdDiff','','cl:c')+', '+ch12_d+': '+ch12_c('timeSinceLastRun &gt; minLag','','cl:d')+'.'},

/* ===================== 3 Reachability and dTemp ===================== */
{id:'reachability',s:3,t:'Reachability and dTemp',h:'Reachability: the condition for arriving at each decision',
 idea:ch12_beats([
  {t:'Reachability condition',show:'col:Reachabilitycondition',p:'Before choosing values, write each predicate\'s '+ch12_tm('<i>reachability condition</i>','reachability condition')+': the condition, over the clauses, that a run must meet to arrive at that line. Inputs that meet it are the test\'s '+ch12_tm('<i>prefix values</i>','prefix values')+': the part of a test that gets the run there.'},
  {t:'Lines 28 to 30',show:'row:28to30',p:'For '+ch12_u('turnHeaterOn()')+', with '+ch12_p+' the predicate on '+ch12_L('lines 28 to 30',28,30,'row:28to30')+', every run arrives at the first decision:'+ch12_disp(ch12_L('28 to 30',28,30,'row:28to30')+': &nbsp; '+ch12_v('True'))},
  {t:'Line 34',show:'row:34',p:ch12_disp(ch12_L('34',34,null,'row:34')+': &nbsp; '+ch12_pr('p = '+ch12_PT))+'<p>'+ch12_L('Line 34',34,null,'row:34')+' sits inside the if block, so <b>both predicate coverage tests for '+ch12_L('line 34',34,null,'row:34')+' must also make '+ch12_p+' true</b>; with '+ch12_b+' false, that forces '+ch12_a+' and '+ch12_d+' true.</p>'},
  {t:'The else',show:'row:40(else)',p:ch12_disp(ch12_L('40 (else)',40,null,'row:40(else)')+': &nbsp; '+ch12_pr('¬p = ¬d ∨ (¬a ∧ (¬b ∨ ¬c))'))+'<p>Flip the clauses and watch which lines are reached.</p>'+
   '<p class="muted">Some printings simplify '+ch12_pr('¬p')+' to '+ch12_pr('¬c ∨ (¬a ∧ (¬b ∨ ¬d))')+', which swaps '+ch12_cc+' and '+ch12_d+'; '+ch12_a+', '+ch12_b+', '+ch12_d+' true with '+ch12_cc+' false tells them apart.</p>'}]),
 b:'<div id="ch12-reach"></div>',after:'ch12_reach',
 key:'Reachability: '+ch12_L('28 to 30',28,30)+' '+ch12_v('True')+'; '+ch12_L('34',34)+' '+ch12_pr(ch12_PT)+'; else '+ch12_pr('¬d ∨ (¬a ∧ (¬b ∨ ¬c))')+'.'},

{id:'dtemp',s:3,t:'Reachability and dTemp',h:'dTemp: an internal variable, controlled through the program state',
 idea:'<p>Clause '+ch12_a+' reads '+ch12_x('dTemp')+'. It is an '+ch12_tm('<i>internal variable</i>','internal variable')+': local to the method, set on '+ch12_L('line 26',26)+' by the call '+ch12_u('pSet.getSetting(period, day)','line:26')+'. A test cannot pass '+ch12_x('dTemp')+' in.</p>'+
  '<p>So the test must '+ch12_tm('<i>control</i>','control')+' it: set other things so that '+ch12_L('line 26',26)+' produces the wanted value, say a comfortable '+ch12_v('69')+' degrees.</p>'+
  '<p>Replacing '+ch12_L('line 26',26)+' with '+ch12_v('dTemp = 69')+' is the wrong fix. The class must be recompiled for every test, and the method tested is no longer the one deployed.</p>'+
  '<p><b>Instead, set the program\'s state so the call itself returns '+ch12_v('69')+'.</b> '+ch12_lk('The three calls','calls')+' store 69 for weekday mornings and tell the thermostat it is a weekday morning. They run before '+ch12_u('turnHeaterOn()')+', and writing them takes a tester who can program.</p>',
 b:'<div id="ch12-dt"></div>',after:'ch12_dt',
 key:'Control '+ch12_x('dTemp')+' by setting state: '+ch12_u('setSetting(MORNING, WEEKDAY, 69)')+', '+ch12_u('setPeriod(MORNING)')+', '+ch12_u('setDay(WEEKDAY)')+'.'},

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
 idea:ch12_beats([
  {t:'Solving for inputs',p:'Now step 4, '+ch12_tm('<i>solving for inputs</i>','solving for inputs')+': start from the row the criterion needs and work back to values, one clause at a time.'+
   ch12_ol(['Write the row.','Write each clause as an inequality, with the values already fixed put in.','Pick a value that satisfies it.','Write the test: setup calls, values, expected result.'])},
  {t:'The simplest row',p:'For '+ch12_p+' true, the simplest row makes all four clauses true:'+ch12_disp(ch12_R('a = T, b = T, c = T, d = T'))+'<p>Step through it; '+ch12_x('dTemp')+' is already '+ch12_v('69')+' from the setup calls.</p>'},
  {t:'Shared variables',p:'<b>Clauses that share variables narrow each other</b>: once '+ch12_a+' fixes '+ch12_x('curTemp')+' and '+ch12_x('thresholdDiff')+', clause '+ch12_cc+' has only '+ch12_x('overTemp')+' left to choose:'+ch12_disp(ch12_pr('63 &lt; overTemp − 5 → overTemp &gt; 68 → 70'))}]),
 b:'<div id="ch12-pcb"></div>',after:'ch12_pcb',
 key:'Row, then each clause as an inequality with fixed values put in, then a value: '+ch12_v('63, 5, true, 70, 10, 12')+' gives '+ch12_p+' true.'},

{id:'pc-trace',s:4,t:'PC and CC on Thermostat',h:'Run the test, then make p false',
 idea:'<p>To check the predicate coverage test just built, the panel runs '+ch12_u('turnHeaterOn()')+' on it. Its inputs are the chips along the top; the listing lights the lines that ran, and beside it are the four clause values and the result.</p>'+
  '<p>Predicate coverage also needs '+ch12_p+' false. The second input set changes one value, '+ch12_v('timeSinceLastRun = 8')+', so '+ch12_d+' is false and the heater stays off.</p>'+
  '<p><b>On a program\'s branches, predicate coverage is edge coverage</b>, though no graph needs to be drawn.</p>'+
  '<p>Values for clauses the criterion does not care about are chosen only after reachability is settled: such an input may be exactly what the run needs to reach the decision.</p>',
 b:'<div id="ch12-pct"></div>',after:'ch12_pct',
 key:'PC on program branches is edge coverage. Choose don\'t-care values only after reachability is settled.'},

{id:'cc-values',s:4,t:'PC and CC on Thermostat',h:'Clause coverage: the false values',
 idea:'<p>Clause coverage needs each clause true and each clause false. The true values come from the PC test. The false values are solved the same way, keeping '+ch12_v('dTemp = 69')+' and '+ch12_v('thresholdDiff = 5')+':</p>'+
  ch12_disp(ch12_c('a','','row:'+ch12_CCR.a)+' false: &nbsp; '+ch12_pr('curTemp ≥ 69 − 5 = 64 &nbsp;→&nbsp; curTemp = 66','','cell:'+ch12_CCR.a+',false')+'<br>'+
   ch12_c('b','','row:'+ch12_CCR.b)+' false: &nbsp; '+ch12_v('override = false','cell:'+ch12_CCR.b+',false')+'<br>'+
   ch12_c('d','','row:'+ch12_CCR.d)+' false: &nbsp; '+ch12_pr('timeSinceLastRun ≤ 10 &nbsp;→&nbsp; 8','','cell:'+ch12_CCR.d+',false'))+
  '<p>Clause '+ch12_c('c','','row:'+ch12_CCR.c)+' shows the catch. <b>With '+ch12_x('curTemp')+' now '+ch12_v('66')+', the old '+ch12_x('overTemp')+' no longer works</b>: '+ch12_cc+' false needs '+ch12_pr('overTemp − 5 ≤ 66','','cell:'+ch12_CCR.c+',false')+', so '+ch12_v('67')+', and '+ch12_cc+' true needs '+ch12_pr('overTemp − 5 &gt; 66','','cell:'+ch12_CCR.c+',true')+', so '+ch12_v('72')+'.</p>'+
  '<p>'+ch12_lk('The table','col:Clause')+' lists each clause on its own; how the values are grouped into tests is the tester\'s choice.</p>',
 b:ch12_tab(['Clause','true','false'],[
   ['a: curTemp &lt; dTemp − thresholdDiff','curTemp 63, thresholdDiff 5','curTemp 66, thresholdDiff 5'],
   ['b: override','true','false'],
   ['c: curTemp &lt; overTemp − thresholdDiff','overTemp 72 (with curTemp 66)','overTemp 67 (with curTemp 66)'],
   ['d: timeSinceLastRun &gt; minLag','minLag 10, timeSinceLastRun 12','minLag 10, timeSinceLastRun 8']],'ch12-cc nt-tab')+
  ch12_cap('dTemp = 69 throughout, set by the three setup calls.'),
 key:'False values: '+ch12_v('curTemp 66')+' ('+ch12_a+'), '+ch12_v('override false')+' ('+ch12_b+'), '+ch12_v('overTemp 67')+' with '+ch12_v('curTemp 66')+' ('+ch12_cc+'), '+ch12_v('timeSinceLastRun 8')+' ('+ch12_d+').'},

{id:'cc-short',s:4,t:'PC and CC on Thermostat',h:'Two tests satisfy CC, but short circuit hides clauses',
 idea:'<p>Clause coverage does not say how clause values are grouped into tests. Two tests are enough: every clause true, and every clause false. Choose each in the panel.</p>'+
  '<p>Grouping the values this way has two drawbacks. First, PC and CC become the same two tests. Second, Java evaluates <code>&amp;&amp;</code> and <code>||</code> by '+ch12_tm('<i>short circuit</i>','short circuit')+': it stops reading a predicate as soon as the result is known.</p>'+
  ch12_ol(['All true: '+ch12_a+' is true, so '+ch12_pr('(b &amp;&amp; c)')+' is never read.','All false: '+ch12_a+' is read first and is false; then '+ch12_b+' is false, so '+ch12_cc+' is skipped; the left side is now false, so '+ch12_d+' is skipped.'])+
  '<p><b>A clause the program never evaluates has not really been tested.</b> The panel marks those clauses not evaluated.</p>',
 b:'<div id="ch12-ccs"></div>',after:'ch12_ccs',
 key:'All-true plus all-false satisfies CC, but makes PC = CC and, by short circuit, leaves '+ch12_b+', '+ch12_cc+', '+ch12_d+' unevaluated in one test or the other.'},

/* ===================== 5 CACC ===================== */
{id:'cacc-det',s:5,t:'CACC on Thermostat',h:'Where each Thermostat clause determines p',
 idea:ch12_beats([
  {t:'Clause a by XOR',press:'a',p:'For CACC, first find where each clause determines '+ch12_pr('p = '+ch12_PT)+'. The stepper derives '+ch12_pc('a')+', the condition under which clause '+ch12_a+' determines '+ch12_p+', by XOR, one law at a time:'+ch12_disp(ch12_pc('a')+' = '+ch12_pr('(¬b ∨ ¬c) ∧ d'))+
   '<p>Rows are numbered as in the truth table, '+ch12_R('TTTT')+' = row 1 down to '+ch12_R('FFFF')+' = row 16. Read it as an instruction for the minor clauses: <b>'+ch12_a+' decides '+ch12_p+' exactly when '+ch12_d+' is true and '+ch12_b+' or '+ch12_cc+' is false</b>.</p>'},
  {t:'Clauses b, c and d',press:'b',p:'Choose '+ch12_b+', '+ch12_cc+' and '+ch12_d+' for theirs:'+ch12_disp(ch12_pc('b')+' = '+ch12_pr('¬a ∧ c ∧ d')+'<br>'+ch12_pc('c')+' = '+ch12_pr('¬a ∧ b ∧ d')+'<br>'+ch12_pc('d')+' = '+ch12_pr('a ∨ (b ∧ c)'))},
  {t:'Simplifying the last line',press:'d',p:'The last line uses '+ch12_pr('x ∧ (¬x ∨ y) = x ∧ y')+' (as '+ch12_pr('x ∧ ¬x')+' is false), with '+ch12_v('x = d')+':'+ch12_disp(ch12_pr('d ∧ (¬b ∨ ¬c ∨ ¬d) = d ∧ (¬b ∨ ¬c)'))}]),
 b:'<div id="ch12-det"></div>',after:'ch12_det',
 key:ch12_pc('a')+' = '+ch12_pr('(¬b ∨ ¬c) ∧ d')+', '+ch12_pc('b')+' = '+ch12_pr('¬a ∧ c ∧ d')+', '+ch12_pc('c')+' = '+ch12_pr('¬a ∧ b ∧ d')+', '+ch12_pc('d')+' = '+ch12_pr('a ∨ (b ∧ c)')+'.'},

{id:'cacc-table',s:5,t:'CACC on Thermostat',h:'Eight rows, two duplicates, six tests',
 idea:'<p>Each clause takes a turn as the major clause and gets two rows, itself true and then false, with the minor clauses filled in from the major clause\'s '+ch12_pc()+'. That gives '+ch12_lk('the eight rows','col:Major')+'; as before, the major clause\'s value is in capitals and '+ch12_lk('Row','col:Row')+' counts truth-table lines from '+ch12_R('TTTT')+' = 1.</p>'+
  '<p>Two of them repeat: '+ch12_lk('a\'s false row','row:a=F')+' is '+ch12_lk('c\'s false row','row:c=F')+', and '+ch12_lk('b\'s true row','row:b=T')+' is '+ch12_lk('c\'s true row','row:c=T')+'. <b>A repeated assignment is one test, so six tests satisfy CACC.</b> Choose a row to see its twin and its inputs.</p>'+
  '<p>No pair changes a minor clause, so the same six tests also meet RACC. As truth-table row pairs:</p>'+
  ch12_disp(ch12_a+' '+ch12_rw(3,11,'row:a=T row:a=F')+' &nbsp; '+ch12_b+' '+ch12_rw(9,13,'row:b=T row:b=F')+' &nbsp; '+ch12_cc+' '+ch12_rw(9,11,'row:c=T row:c=F')+' &nbsp; '+ch12_d+' '+ch12_rw(1,2,'row:d=T row:d=F')),
 b:'<div id="ch12-t84"></div>',after:'ch12_t84',
 key:'Thermostat CACC: 8 rows, 2 duplicates, so 6 tests: '+['T t f t','F t f t','f T t t','f F t t','t t t T','t t t F'].map(function(x){return ch12_R(x)}).join(', ')+'.'},

{id:'cacc-backward',s:5,t:'CACC on Thermostat',h:'Solving a CACC row: when one clause breaks another',
 idea:'<p>The six rows are solved for inputs with the same steps, reusing the values found so far. Test 3, row '+ch12_R('f T t t')+', shows the trap; step through it.</p>'+
  '<p>Clause '+ch12_a+' must be false, so '+ch12_x('curTemp')+' rises to '+ch12_v('66')+'. But the '+ch12_x('overTemp')+' of '+ch12_v('70')+' used so far now makes '+ch12_cc+' false, since '+ch12_pr('66 &lt; 70 − 5')+' fails. <b>Because '+ch12_a+' and '+ch12_cc+' share '+ch12_x('curTemp')+', fixing one clause can break the other</b>, so every clause is rechecked after each change. '+ch12_v('overTemp = 72')+' makes '+ch12_cc+' true again.</p>'+
  '<p>Test 4, row '+ch12_R('f F t t')+', keeps those values with '+ch12_x('override')+' false. The result flips from true to false, so '+ch12_b+' decides '+ch12_p+'.</p>'+
  '<p class="muted">Some printings give test 4 '+ch12_v('overTemp = 70')+', which makes '+ch12_cc+' false; '+ch12_v('72')+' is needed.</p>',
 b:'<div id="ch12-cb"></div>',after:'ch12_cb',
 key:'Changing a shared variable for one clause can flip another; recheck every clause. Tests 3 and 4 need '+ch12_v('overTemp 72')+'.'},

{id:'cacc-trace',s:5,t:'CACC on Thermostat',h:'The six CACC tests, run',
 idea:'<p>All six CACC tests are in the panel. Each starts with the same setup: '+ch12_v('dTemp = 69')+' through the three calls, '+ch12_v('thresholdDiff = 5')+', '+ch12_v('minLag = 10')+'. Shared setup like this belongs in one setup method.</p>'+
  '<p>Choose each test and check two things: its clause values match its row, and the two tests of each major clause give different results.</p>'+
  ch12_disp(ch12_a+': tests 1, 2 &nbsp;&nbsp;&nbsp; '+ch12_b+': tests 3, 4<br>'+ch12_cc+': tests 3, 2 &nbsp;&nbsp;&nbsp; '+ch12_d+': tests 5, 6')+
  '<p><b>On paper, write each test as its row, its input values and its expected result</b>, for instance:</p>'+
  ch12_disp('Test 1, '+ch12_R('T t f t')+': '+ch12_v('curTemp 63')+', '+ch12_v('override true')+',<br>'+ch12_v('overTemp 65')+', '+ch12_v('timeSinceLastRun 12')+'; expected '+ch12_v('true')),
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
 idea:'<p>Active clause coverage looks expensive, so a tempting shortcut is to '+ch12_tm('<i>transform</i>','transform')+' the code: rewrite each multi-clause predicate as nested ifs with one clause each, then just cover the branches. Both listings do the same thing.</p>'+
  '<p>In the table, CACC on the original needs '+ch12_lk('rows 1, 2 and 3','rows:1,2,3')+'. Covering the branches of the nested version needs '+ch12_lk('row 1','row:1')+' for S1, '+ch12_lk('row 2','row:2')+' for the inner S2, and either '+ch12_lk('row 3','row:3')+' or '+ch12_lk('row 4','row:4')+' for the outer S2.</p>'+
  '<p><b>Pick '+ch12_lk('row 4','row:4')+' and '+ch12_a+' never decides '+ch12_p+', so CACC is missed.</b> The rewrite also copies S2, which makes the code harder to maintain. Choose a row to follow its branch.</p>',
 b:'<div id="ch12-tand"></div>',after:'ch12_tand',
 key:'Nested <code>if (a) { if (b) S1; else S2; } else S2;</code> lets branch coverage pick '+ch12_R('(f, f)')+', which misses CACC for '+ch12_a+'.'},

{id:'transform-abc',s:6,t:'Transformation and side effects',h:'A bigger rewrite: neither criterion subsumes the other',
 idea:'<p>For <code>if ((a &amp;&amp; b) || c) S1; else S2;</code> the mechanical rewrite tests '+ch12_a+', then '+ch12_b+', then '+ch12_cc+' on every path: eight leaves, one per truth-table row, with S1 in the five rows where '+ch12_p+' is true and S2 in the other three. Predicate coverage on it equals combinatorial coverage of the original, because each of the eight leaves is one assignment of '+ch12_a+', '+ch12_b+' and '+ch12_cc+'.</p>'+
  '<p>A clever programmer, or an optimising compiler, simplifies it to the nested code, still far harder to read than one line. Compare the rows each criterion picks:</p>'+
  ch12_disp('CACC on the original: &nbsp; '+ch12_lk('rows 2, 3, 4, 6','rows:2,3,4,6 col:CACC')+'<br>PC on the nested rewrite: &nbsp; '+ch12_lk('rows 1, 3, 4, 5, 8','rows:1,3,4,5,8 col:Predicate'))+
  '<p><b>Neither set contains the other, so neither criterion '+ch12_tm('subsumes')+' the other.</b> Choose a row to follow its branch.</p>',
 b:'<div id="ch12-tx"></div>',after:'ch12_tx',
 key:ch12_pr('(a &amp;&amp; b) || c')+': CACC rows 2, 3, 4, 6; PC on the nested rewrite rows 1, 3, 4, 5, 8. Neither subsumes the other.'},

{id:'side-effects',s:6,t:'Transformation and side effects',h:'Side effects in predicates',
 idea:'<p>One more difficulty: a predicate that reads the same clause twice, with a '+ch12_tm('<i>side effect</i>','side effect')+' between the reads. Take</p>'+
  ch12_disp(ch12_pr('A &amp;&amp; (B || A)'))+
  '<p>where '+ch12_c('B')+' is a method call, '+ch12_u('changeVar(A)')+', that changes '+ch12_c('A')+' while it runs. The program reads '+ch12_c('A')+', then '+ch12_c('B')+', then, if '+ch12_c('B')+' is false, '+ch12_c('A')+' again. The two reads of '+ch12_c('A')+' can disagree, as '+ch12_lk('traced','trace')+'.</p>'+
  '<p>No testing technique says how to control both reads. <b>The practical answer is to ask the programmer whether this was meant.</b> Here the fix is easy: '+ch12_pr('A &amp;&amp; (B || A)')+' is equivalent to '+ch12_c('A')+', as '+ch12_lk('the table','col:A&amp;&amp;(B||A) col:A')+' shows.</p>',
 b:'<div id="ch12-se"></div>',after:'ch12_se',
 key:'A repeated clause with a side effect between its reads cannot be controlled: ask the programmer. '+ch12_pr('A &amp;&amp; (B || A)')+' is equivalent to '+ch12_c('A')+'.'},

{id:'check-transform',s:6,t:'Check · Transformation',h:'What the nested version misses',src:'book 8.3.4',
 q:'<p>The original code is rewritten as the nested code. A tester covers every branch of the rewrite with (a, b) = (t, t), (t, f) and (f, f). Which CACC requirement of the original is not met?</p>'+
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
