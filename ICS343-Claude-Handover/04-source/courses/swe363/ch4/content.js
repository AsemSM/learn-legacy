/* SWE 363 Chapter 4: JavaScript. Slides and LESSON. Spine: ch4/STORY.md (Professor X's grade helper).
   Slide ids are stable; never rename them. Panels and models live in widgets.js. */
var LESSON={name:"JavaScript",
  sections:['Start','Values and conversions','Decisions and functions','Shared data','Built-ins and errors','Mixed review'],
  keyPoints:[
   '<code>+</code> joins as soon as either side is a string; <code>- * / %</code> turn strings into numbers; evaluation runs left to right.',
   '<code>==</code> converts before comparing, <code>===</code> needs the same type and value; <code>switch</code> uses <code>===</code>; two strings compare character by character.',
   'Falsy: <code>0</code>, <code>""</code>, <code>NaN</code>, <code>undefined</code>, <code>null</code>, <code>false</code>. Everything else, including <code>"false"</code>, <code>"0"</code> and <code>[]</code>, is truthy.',
   'A missing argument, property, array element or <code>return</code> gives <code>undefined</code>; reading a property of <code>undefined</code> throws a TypeError.',
   'Arrays and objects are shared by reference: changing a parameter\'s contents changes the caller\'s; pointing the parameter at a new object does not.',
   '<code>sort()</code> without a comparator sorts as text; <code>push pop shift unshift splice sort</code> change the array, <code>map filter slice</code> and string methods return new values.',
   'Object maps use <code>obj[key]</code>, <code>for...in</code>, <code>in</code>, <code>delete</code> and string keys; a <code>Map</code> uses <code>set get has delete</code>, <code>size</code> and <code>for...of</code>.',
   '<code>throw</code> jumps to the nearest <code>catch</code>; <code>finally</code> always runs; Date months run from 0 to 11.'],
  reading:'Web Engineering and Development textbook, Chapter 4 (JavaScript)'};

/* ---------- part map (journey and recaps): four parts, one rule each, and what went wrong in the helper ---------- */
var ch4_PARTS=[
 {n:'Values',r:'+ joins when either side is text; == converts, === does not; six values count as false.',sym:'22714298.25 and NaN'},
 {n:'Decisions and functions',r:'The first true branch wins; switch is strict; a missing argument or return is undefined.',sym:'A 95 graded D'},
 {n:'Shared data',r:'Arrays and objects are shared, not copied; some methods change the array itself.',sym:'The class average moved by itself'},
 {n:'Built-ins and errors',r:'Strings never change; months start at 0; throw jumps to catch, finally always runs.',sym:'A crash with no message'}];
function ch4_parts(lit){return '<div class="ch4-parts" role="list">'+ch4_PARTS.map(function(p,k){
  var c=lit==null?'':k===lit?' lit':k>lit?' dim':'';
  return '<div class="ch4-part'+c+'" role="listitem"><b>Part '+'ABCD'[k]+'</b><span class="ch4-pn">'+p.n+'</span>'+p.r+'<span class="ch4-sym">In the helper: '+p.sym+'</span></div>'}).join('')+'</div>'}

function ch4_esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function ch4_pre(lines){return '<pre class="code">'+ch4_esc(lines.join('\n'))+'</pre>'}
function ch4_out(lines){return '<p class="muted" style="margin:10px 0 2px">Console</p><pre class="code ch4-out" data-lang="plain">'+ch4_esc(lines.join('\n'))+'</pre>'}
function ch4_recap(k){var p=ch4_PARTS[k];return '<div class="ch4-parts ch4-one"><div class="ch4-part lit"><b>Part '+'ABCD'[k]+' rule</b><span class="ch4-pn">'+p.n+'</span>'+p.r+'<span class="ch4-sym">In the helper: '+p.sym+'</span></div></div>'}

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 363 · Chapter 4',h:'JavaScript: predict exactly what it prints',hero:true,
 idea:'<p><b>The question this chapter answers:</b> when JavaScript quietly converts types, shares objects instead of copying them, and fills gaps with <code>undefined</code> instead of stopping, how do you predict exactly what a program prints?</p>'+
  '<p><b>The problem.</b> Professor X\'s grade helper averages homework scores. For some students it prints 22714298.25, for others NaN. Nothing crashes and the code looks right.</p>'+
  '<p><b>After this chapter you can</b> read a short program and say what every line prints: conversions, equality, branches, functions, arrays, objects, maps, strings, dates, Math and exceptions. Every rule is shown running in the page, and every edge case is one the exam can use.</p>'},

{id:'opener',s:0,t:'The problem',h:'What does the grade helper print for text?',
 idea:'<p>Here is the helper. <code>findAverage</code> adds the scores with <code>forEach</code> and divides by how many there are. With the numbers 90, 85, 71 and 93 it prints 84.75, as it should.</p>'+
  '<p>But the scores now come from a web form, and a form hands over <b>text</b>: <code>"90"</code>, not 90. Guess what the first line prints, then watch it run.</p>'+
  '<div class="after-guess"><p>No error appears. JavaScript converted, joined and divided without a word. By the end of Part A you will be able to explain every digit of that number, and the two NaN lines below it.</p></div>',
 b:'<div id="ch4-opener"></div>',after:'ch4_opener',
 key:'JavaScript rarely stops on a type mistake: it converts and carries on, so wrong input gives a wrong number, not an error.'},

{id:'journey',s:0,t:'The plan',h:'Four parts, four kinds of surprise',
 idea:'<p>The chapter follows the grade helper as it grows, and every section explains one more way it went wrong.</p>'+
  '<p><b>Part A</b> explains the numbers: how <code>+</code>, <code>==</code> and <code>if</code> convert values. <b>Part B</b> adds decisions and functions, where a missing value quietly becomes <code>undefined</code>. <b>Part C</b> stores the scores in arrays, objects and maps, which are shared, not copied. <b>Part D</b> uses strings, dates and Math, and finally makes the helper throw clear errors instead of printing nonsense.</p>'+
  '<p>Each part ends with a short recap. Before reading it, say the part\'s rule in your own words.</p>',
 b:ch4_parts(null),
 key:'Values convert, decisions pick the first true branch, data is shared, built-ins have their own rules, and exceptions stop the nonsense.'},

/* ===================== 1 Values and conversions ===================== */
{id:'declaring',s:1,t:'Values and conversions',h:'Declaring values',
 idea:'<p><code>let</code> declares a variable; <code>const</code> declares one that can never be reassigned, so it needs a value at once. A variable holds any type and can switch: JavaScript is <b>dynamically typed</b>. There is no <code>int</code>: 650000 and 2.5 are both <b>number</b>. The other types are string, boolean, array, object, <code>undefined</code> (declared, never given a value) and <code>null</code> (deliberately empty).</p>'+
  '<p>Names use letters, digits, <code>_</code> and <code>$</code>, never start with a digit, and are camelCase by convention. Comments are <code>//</code> and <code>/* */</code>. A semicolon is required only between two statements on one line.</p>'+
  '<p>Two traps: <code>const</code> stops reassignment, not change, and a <code>let</code> variable cannot be used above its line. Older code uses <code>var</code>, which has looser rules.</p>',
 b:ch4_pre(['const n = 9;','n = 10;               // TypeError: Assignment to constant variable.','','const a = [1];','a.push(2);            // allowed: a is now [1, 2]','','console.log(x);       // ReferenceError: Cannot access \'x\'','let x = 1;            //   before initialization','','let 9to5;             // SyntaxError: starts with a digit','let s = \'Danny O\'Sullivan\';   // SyntaxError','let t = 1 let u = 2   // SyntaxError: needs a ; between them','','console.log(typeof NaN, typeof null, typeof []);'])+ch4_out(['number object object']),
 key:'let can be reassigned, const cannot (but its array or object can still change); every number is one type, number.'},

{id:'arithmetic',s:1,t:'Values and conversions',h:'Arithmetic in one look',
 idea:'<p>The operators are <code>+ - * / % **</code> plus <code>++</code> and <code>--</code>. Parentheses come first, then <code>**</code>, then <code>* / %</code>, then <code>+ -</code>. There is no integer division: <code>5 / 2</code> is 2.5.</p>'+
  '<p>A compound assignment evaluates its whole right side first, so <code>points *= 3 + 1</code> multiplies by 4. <code>x++</code> gives the old value and then adds one; <code>++x</code> adds first.</p>'+
  '<p>Numbers are binary fractions, so <code>0.1 + 0.2</code> is not exactly 0.3, and dividing by zero gives <code>Infinity</code>, not an error.</p>',
 b:ch4_pre(['console.log(3 + 5 * 2, (3 + 4) % 5, 3 ** 2 * 5);','','let points = 2;','points *= 3 + 1;','console.log(points);','','let x = 5;','let y = x++;','console.log(x, y);','','console.log(0.1 + 0.2, 0.1 + 0.2 === 0.3, 1 / 0);'])+ch4_out(['13 2 45','8','6 5','0.30000000000000004 false Infinity']),
 key:'Precedence: parentheses, **, then * / %, then + -; compound assignment uses the whole right side; x++ returns the old value.'},

{id:'plus-joins',s:1,t:'Values and conversions',h:'When does + add, and when does it join?',
 idea:'<p>The first rule of the chapter. <b>If either side of <code>+</code> is a string, the other side becomes a string and the two are joined.</b> Only when both sides are numbers does <code>+</code> add. Every other arithmetic operator, <code>- * / %</code>, turns strings into numbers.</p>'+
  '<p>Evaluation still runs left to right after precedence, so the moment a string appears, everything after it is joining: <code>4 + 4 + "px"</code> adds first, while <code>"px" + 4 + 4</code> joins from the start.</p>'+
  '<p>Now the helper: <code>0 + "90"</code> is <code>"090"</code>, the sum grows into <code>"090857193"</code>, and dividing that text by 4 turns it back into a number: 22714298.25.</p>',
 b:'<div id="ch4-plus"></div>',after:'ch4_plus',
 key:'+ with any string joins as text; - * / % convert strings to numbers; read left to right after precedence.'},

{id:'parse',s:1,t:'Values and conversions',h:'Turning text into numbers',
 idea:'<p>The fix for the helper is to convert on purpose. <code>parseInt</code> and <code>parseFloat</code> read the <b>leading</b> digits of a string and stop at the first character that does not fit: <code>parseInt("5.123")</code> is 5. Leading spaces are skipped. If the text does not start with a number, the result is <code>NaN</code>, "not a number", and any arithmetic with <code>NaN</code> gives <code>NaN</code>.</p>'+
  '<p><code>isNaN(x)</code> converts <code>x</code> first, then asks. You need it because <code>NaN</code> is not equal to anything, not even itself.</p>'+
  '<p><code>prompt()</code> also returns text, so <code>age + 1</code> with "21" gives "211" while <code>age - 1</code> gives 20.</p>',
 b:'<div id="ch4-parse"></div>',after:'ch4_parse',
 ex:'<p>Beyond the textbook: <code>isNaN("")</code> and <code>isNaN(" ")</code> are false, because empty text converts to 0.</p>',
 key:'parseInt/parseFloat read leading digits and give NaN when there are none; NaN === NaN is false, so test with isNaN.'},

{id:'check-parse',s:1,t:'Check · Text to numbers',h:'Adding up two tests',
 q:'What does this print?<pre class="code">console.log(2 + isNaN("oink") + isNaN("5"));</pre>',
 o:['NaN','2','3','2truefalse'],a:2,
 why:'<code>isNaN("oink")</code> is true and <code>isNaN("5")</code> is false. No string is involved, so <code>+</code> adds and turns the booleans into numbers: 2 + 1 + 0 = 3.',
 miss:{0:{why:'That mixes up isNaN with NaN itself: isNaN answers a yes or no question and never returns NaN.',tag:'isnan-returns-nan'},1:{why:'That reads isNaN("oink") as false, as if any text could be turned into a number.',tag:'text-always-numeric'},3:{why:'That makes + join whenever a side is not a number. Joining needs a string on one side, and booleans are not strings.',tag:'plus-joins-non-numbers'}},
 whyNot:{0:'Neither operand is NaN: isNaN returns booleans, and true and false become 1 and 0.',1:'That would be right only if both tests were false. "oink" cannot become a number, so the first test is true.',3:'Joining happens only when a side is a string. Booleans are not strings.'},
 hint:'What type does isNaN return, and what does + do with that type?',src:'book activity 4.2.4'},

{id:'equality',s:1,t:'Values and conversions',h:'== converts, === does not',
 idea:'<p>The second rule. <code>==</code> and <code>!=</code> convert first: comparing a number with a string turns the string into a number, so <code>3 == "3"</code> is true. <code>===</code> and <code>!==</code> never convert: different types are simply not equal, so <code>3 === "3"</code> is false.</p>'+
  '<p>Two special cases: <code>null</code> and <code>undefined</code> are <code>==</code> to each other and to nothing else, and two arrays or objects are equal only if they are the very same object (<code>[] == []</code> is false).</p>'+
  '<p>One more classic: <code>if (score = "50")</code> <b>assigns</b>, and the string "50" counts as true, so the block always runs. Prefer <code>===</code>.</p>',
 b:'<div id="ch4-lab"></div>',after:'ch4_lab',
 key:'== converts (number vs string: the string becomes a number); === needs same type and value; null == undefined only with each other.'},

{id:'string-compare',s:1,t:'Values and conversions',h:'Comparing strings',
 idea:'<p><code>&lt; &gt; &lt;= &gt;=</code> follow the same idea. A number against a string turns the string into a number: <code>2 &lt; "12"</code> is true.</p>'+
  '<p>But <b>two strings</b> are compared character by character, by Unicode value, like a dictionary that puts digits before uppercase and uppercase before lowercase (A to Z are 65 to 90, a to z are 97 to 122). The first different character decides. So <code>"2" &lt; "12"</code> is false: "2" is compared with "1".</p>'+
  '<p>This is why scores kept as text sort and compare wrongly.</p>',
 b:'<div id="ch4-strcmp"></div>',after:'ch4_strcmp',
 ex:'<p>Beyond the textbook: <code>"dog" &lt; 5</code> and <code>"dog" &gt; 5</code> are both false ("dog" becomes NaN), and <code>3 &gt; 2 &gt; 1</code> is false (true &gt; 1 becomes 1 &gt; 1).</p>',
 key:'Number vs string: compare as numbers. String vs string: character by character by Unicode, so "2" > "12" and "Zebra" < "apple".'},

{id:'check-compare',s:1,t:'Check · Comparisons',h:'Which comparison is true?',
 q:'Exactly one of these is true. Which?',
 o:['<code>"2" &lt; "12"</code>','<code>3 === "3"</code>','<code>"charge" &lt;= "chance"</code>','<code>"10" &lt; "9"</code>'],a:3,
 why:'Two strings: the first characters are "1" and "9", and "1" comes first, so "10" is less than "9".',
 miss:{0:{why:'That compares the two strings as numbers. Two strings compare character by character, like words in a dictionary.',tag:'strings-compare-as-numbers'},1:{why:'That expects === to convert the string first, the way == does.',tag:'strict-eq-converts'},2:{why:'That compares lengths or only the first letters. Strings are compared at the first position where they differ.',tag:'string-compare-length'}},
 whyNot:{0:'Two strings compare "2" with "1" first; "2" is greater, so the result is false. Only a number on one side would make it numeric.',1:'=== does not convert, and a number is not a string.',2:'The first difference is at the fourth letter: "r" against "n". "r" comes later, so "charge" is greater.'},
 hint:'Are both sides strings? Then find the first character that differs.',src:'book activity 4.3.5'},

{id:'truthy',s:1,t:'Values and conversions',h:'True enough: truthy and falsy',
 idea:'<p>An <code>if</code> does not need a boolean. JavaScript turns the condition into true or false, and the third rule says how: <b>exactly six values are falsy</b> (the left bin). Every other value is truthy, including the look-alikes in the right bin. Pick a value to see why it lands where it does.</p>'+
  '<p><code>&amp;&amp;</code> binds tighter than <code>||</code>, so parenthesize mixed conditions. Beyond the textbook, and needed later for React: <code>&amp;&amp;</code> and <code>||</code> return one of their operands, not true or false. <code>0 || "b"</code> is "b" and <code>0 &amp;&amp; "b"</code> is 0.</p>',
 b:'<div id="ch4-truthy"></div>',after:'ch4_truthy',
 key:'Falsy: 0, "", NaN, undefined, null, false. Everything else is truthy, even "false", "0" and [].'},

{id:'recap-a',s:1,t:'Values and conversions',h:'Recap A: the rules that convert',
 idea:'<p><b>Say Part A\'s rule in your own words first</b>, then explain 22714298.25 to yourself before reading on.</p>'+
  '<p>The chain: form scores arrive as text, so <code>+=</code> joins them into "090857193", and <code>/</code> turns that text back into a number. An empty array is 0 / 0, and "60cat70" / 3 is not a number: both NaN. The fix is to convert first: <code>parseInt</code> each score.</p>',
 b:ch4_recap(0),
 key:'+ joins with any string; == converts, === does not; six falsy values.'},

/* ===================== 2 Decisions and functions ===================== */
{id:'first-branch',s:2,t:'Decisions and functions',h:'The first true branch wins',
 idea:'<p>The helper also prints a letter grade. In an <code>if ... else if ... else</code> chain, the conditions are tested from the top, <b>the first true one runs, and the rest are skipped</b>. Nested <code>if-else</code> blocks give the same logic with more indenting.</p>'+
  '<p>So order matters: test <code>score &gt;= 60</code> first and a 95 stops right there with a D. Switch the version on the right to see it.</p>'+
  '<p>Without braces, only the next single statement belongs to the <code>if</code>: in <code>if (fee &gt; 100) console.log("a"); console.log("b");</code> the second log always runs.</p>',
 b:'<div id="ch4-branch"></div>',after:'ch4_branch',
 key:'An else-if chain runs only the first true branch, so put the narrowest test first.'},

{id:'switch',s:2,t:'Decisions and functions',h:'Ternary and switch: which case runs?',
 idea:'<p>The <b>ternary</b> <code>cond ? a : b</code> picks one of two values. It binds loosely: <code>fee = registeredEarly || age &lt;= 18 ? 10 : 15</code> tests the whole <code>||</code> first, so with false and 20 the fee is 15.</p>'+
  '<p>A <b>switch</b> compares its value with each <code>case</code> using <code>===</code>, no conversion. It runs from the first match until a <code>break</code>, falling through into later cases even if they do not match. <code>default</code> runs when nothing matches.</p>'+
  '<p>Below, <code>size</code> is <code>"5"</code> with quotes on purpose: every value read from a form is a string. Guess the price.</p>',
 b:'<div id="ch4-switch"></div>',after:'ch4_switch',
 ex:'<p>Fall-through on purpose: in a grocery switch with <code>case "milk": drinks++;</code> and no <code>break</code> before <code>case "cheese": dairy++; break;</code>, milk counts as a drink and as dairy.</p>',
 key:'switch uses ===, so "5" never matches case 5; without break, execution falls into the next case.'},

{id:'loops',s:2,t:'Decisions and functions',h:'Loops in one slide',
 idea:'<p>A <code>while</code> loop tests first, so its body may never run. A <code>do-while</code> runs the body once before testing. A <code>for (init; condition; update)</code> runs <code>init</code> once, then repeats condition, body, update.</p>'+
  '<p><code>break</code> leaves the loop; <code>continue</code> skips to the next pass.</p>'+
  '<p>Two traps never end: a semicolon right after <code>while (c &lt;= 20);</code> makes an empty loop body, and a <code>while</code> without braces repeats only its first statement, so a <code>c += 5</code> on the next line never runs.</p>',
 b:ch4_pre(['for (let c = 5; c < 10; c += 2) {','   console.log(c);','}','','let n = 0;','do {','   n++;','} while (false);','console.log("do-while ran " + n + " time");','','for (let c = 1; c <= 5; c++) {','   if (c == 4) continue;    // skip 4','   console.log(c);','}'])+ch4_out(['5','7','9','do-while ran 1 time','1','2','3','5']),
 key:'while may run zero times, do-while at least once; for runs init once, then condition, body, update.'},

{id:'calling',s:2,t:'Decisions and functions',h:'Calling a function',
 idea:'<p>Arguments are matched to parameters <b>by position</b>. A missing argument does not cause an error: its parameter is simply <code>undefined</code>. Extra arguments are ignored. A default value (<code>greeting = "Hello"</code>) fills in only when the argument is missing or <code>undefined</code>.</p>'+
  '<p>A function without <code>return</code> returns <code>undefined</code>. So logging the <em>result</em> of a function that only logs prints its line and then <code>undefined</code>.</p>'+
  '<p>Parameters and variables declared inside a function exist only inside it.</p>',
 b:'<div id="ch4-call"></div>',after:'ch4_call',
 ex:'<p>Beyond the textbook: a default is used for <code>undefined</code> but not for <code>null</code>, and <code>return</code> alone on its line returns <code>undefined</code> even if a value follows on the next line.</p>',
 key:'Missing argument: undefined. Extra argument: ignored. No return: undefined.'},

{id:'check-calling',s:2,t:'Check · Functions',h:'One argument short',
 q:'What is printed?<pre class="code">function sayHello(name, greeting) {\n   console.log(greeting + ", " + name + "!");\n}\nsayHello("Maria");</pre>',
 o:['<code>Hello, Maria!</code>','<code>undefined, Maria!</code>','<code>Maria, undefined!</code>','<code>, Maria!</code>'],a:1,
 why:'"Maria" goes to the first parameter, <code>name</code>. <code>greeting</code> gets nothing, so it is <code>undefined</code>, and joining it with a string writes the word undefined.',
 miss:{0:{why:'That gives a missing argument a sensible default. With no = "Hello" in the parameter list, it gets nothing.',tag:'missing-arg-default'},2:{why:'That puts "Maria" into greeting. Arguments fill parameters left to right, starting with name.',tag:'args-fill-order'},3:{why:'That treats undefined as an empty string when it is joined with text.',tag:'undefined-joins-empty'}},
 whyNot:{0:'There is no default value here; "Hello" would need <code>greeting = "Hello"</code>.',2:'Arguments fill parameters left to right, so "Maria" goes to name, the first parameter, and the template prints greeting first.',3:'undefined joined with a string is the text "undefined", not an empty string.'},
 hint:'Match the arguments to the parameters by position.',src:'book activity 4.6.3'},

{id:'function-forms',s:2,t:'Decisions and functions',h:'Three ways to write a function',
 idea:'<p>A <b>function declaration</b> (<code>function findLargest(x, y) {...}</code>) can be called even above the line that declares it. A <b>function expression</b> stored in a variable (<code>let findLargest = function(x, y) {...};</code>) exists only from its line on. An <b>arrow function</b> is a short expression: <code>(a, b) =&gt; a + b</code> returns <code>a + b</code>, and one parameter needs no parentheses.</p>'+
  '<p>Two near-misses: an arrow with braces is a normal body and needs its own <code>return</code>, and a function name without <code>()</code> is the function itself, not its result. Switch the version and watch each line run: start with the expression called above it, then the arrow with braces.</p>',
 b:'<div id="ch4-forms"></div>',after:'ch4_forms',
 key:'Only declarations work above their line; an arrow with braces needs return; square is the function, square(3) is its result.'},

{id:'recap-b',s:2,t:'Decisions and functions',h:'Recap B: decisions and functions',
 idea:'<p><b>Say Part B\'s rule in your own words first.</b></p><p>The chain: a 95 was graded D because the first test, <code>score &gt;= 60</code>, was too wide and the first true branch wins; testing the narrowest range first fixes it. Every gap in this part, a missing argument, a forgotten <code>return</code>, a form value that never matches a <code>case</code>, shows up as <code>undefined</code> or a default, never as an error.</p>',
 b:ch4_recap(1),
 key:'First true branch wins; switch is strict; missing means undefined; only declarations hoist.'},

/* ===================== 3 Shared data ===================== */
{id:'array-index',s:3,t:'Shared data',h:'Arrays: index and length',
 idea:'<p>An array is an ordered list in square brackets: <code>let examScores = [79, 85, 60, 93];</code>. Elements are numbered from 0, so the last one is at <code>length - 1</code>. An array may mix types.</p>'+
  '<p>Reading past the end is not an error: <code>examScores[4]</code> is <code>undefined</code>, and so is <code>examScores[-1]</code>. Writing past the end grows the array, leaving empty slots, and <code>length</code> jumps.</p>'+
  '<p>Joining an array with a string lists its elements with commas, the form printed outputs in this course use.</p>',
 b:'<div id="ch4-arrays"></div>',after:'ch4_arrays',
 key:'Indexes run from 0 to length - 1; reading outside them gives undefined, never an error.'},

{id:'add-remove',s:3,t:'Shared data',h:'Adding and removing',
 idea:'<p>Four methods change the ends of an array, and what they <b>return</b> is part of the trap: <code>push(v)</code> adds at the end and returns the new length; <code>pop()</code> removes the last element and returns it; <code>unshift(v)</code> adds at the front and returns the new length; <code>shift()</code> removes the first element and returns it.</p>'+
  '<p><code>splice(start, deleteCount, items...)</code> edits the middle: it removes <code>deleteCount</code> elements from <code>start</code>, inserts the items there, and returns the removed elements. Without a count it removes everything from <code>start</code>. Step through the four splices.</p>',
 b:'<div id="ch4-splice"></div>',after:'ch4_splice',
 key:'push/unshift return the new length; pop/shift return the removed element; splice(start, count, items) edits in place.'},

{id:'check-splice',s:3,t:'Check · Arrays',h:'Two splices in a row',
 q:'What does this print?<pre class="code">let nums = [2, 4, 6, 8, 10];\nnums.splice(0, 2);\nnums.splice(1, 0, 7);\nconsole.log("" + nums);</pre>',
 o:['<code>8,7,10</code>','<code>7,6,8,10</code>','<code>6,7,10</code>','<code>6,7,8,10</code>'],a:3,
 why:'<code>splice(0, 2)</code> removes 2 and 4, leaving [6, 8, 10]. <code>splice(1, 0, 7)</code> removes nothing and inserts 7 at index 1: [6, 7, 8, 10].',
 miss:{0:{why:'That reads the second argument of splice as an end index. It is a count of items to remove.',tag:'splice-count-vs-end'},1:{why:'That counts positions from 1. Index 1 is the second slot of the array.',tag:'index-from-one'},2:{why:'That makes the second splice replace an item. A count of 0 removes nothing.',tag:'splice-zero-removes'}},
 whyNot:{0:'That reads splice(0, 2) as "up to index 2, inclusive". The second argument is a count: only 2 and 4 are removed.',1:'Index 1 is the second position, after the 6.',2:'A count of 0 removes nothing: 7 is inserted and the 8 stays.'},
 hint:'Write the array down after each line.',src:'book activity 4.8.3'},

{id:'looping-arrays',s:3,t:'Shared data',h:'Looping an array',
 idea:'<p>Three loops cover arrays. A counting <code>for</code> gives you the index, so it can go backwards or skip. <code>for (let auto of autos)</code> gives each element. <code>autos.forEach(function(item, index) {...})</code> calls the function once per element, passing the element first and its index second.</p>'+
  '<p>Do not use <code>for...in</code> on an array: it gives the indexes, and as strings ("0", "1"), not numbers.</p>'+
  '<p>Some published examples write loops as <code>for (i = 0; ...)</code> without <code>let</code>; running that creates a global variable <code>i</code> by accident. Always write <code>let i</code>.</p>',
 b:'<div id="ch4-loop"></div>',after:'ch4_loop',
 key:'for gives the index, for...of the element, forEach(item, index) both; for...in gives string indexes.'},

{id:'shared-array',s:3,t:'Shared data',h:'One array, two names',
 idea:'<p>The fourth rule, and the one behind "the average moved by itself". An array variable holds a <b>reference</b>, an arrow to the array, not the elements. <span data-wl="step:2">Passing it to a function copies the arrow</span>, so the parameter and the caller\'s variable point at <b>the same array</b>.</p>'+
  '<p><code>giveBonus(examScores, 5)</code> <span data-wl="step:3">adds 5 through <code>scores</code></span>, and the caller\'s <code>examScores</code> changes too: the average goes from 79.25 to 84.25, as the console shows. That result is the what; the walk-through is the why. Step through it and watch where each arrow points.</p>',
 b:'<div id="ch4-bonus"></div>',after:'ch4_bonus',
 key:'A function that changes an array parameter changes the caller\'s array: there is only one array.'},

{id:'sorting',s:3,t:'Shared data',h:'Finding and sorting: what does sort() do to numbers?',
 idea:'<p><code>indexOf(v)</code> and <code>lastIndexOf(v)</code> return the position of a value, or -1 when it is absent. A second argument says where to start looking. They compare with <code>===</code>, so <code>"21"</code> is not found among numbers.</p>'+
  '<p><code>sort()</code> sorts <b>in place</b>. Called with no argument, how does it compare four scores? Guess what they turn into, then run.</p>'+
  '<div class="after-guess"><p>With no argument, <code>sort()</code> compares the elements <b>as strings</b>, so 4 lands after 34. That is the trap.</p></div>'+
  '<p>To sort numbers, pass a comparison function. A negative result puts <code>a</code> first, a positive one puts <code>b</code> first: <code>(a, b) =&gt; a - b</code> is ascending, <code>(a, b) =&gt; b - a</code> descending.</p>',
 b:'<div id="ch4-sort"></div>',after:'ch4_sort',
 ex:'<p>Beyond the textbook: uppercase sorts before lowercase ("Apple" before "banana"), and a comparator that returns true or false, such as <code>a &gt; b</code>, does not sort reliably.</p>',
 key:'sort() with no comparator compares as text: [90, 4, 21, 34] becomes [21, 34, 4, 90]; use (a, b) => a - b for numbers.'},

{id:'in-place-or-new',s:3,t:'Shared data',h:'Changes it or returns new',
 idea:'<p>Every array method falls on one side of one line, and examiners love the line. Pick a call on the right and see what it returns and what <code>a</code> looks like afterwards. Try <code>map(x =&gt; { x * 2 })</code> first, then <code>sort()</code>.</p>'+
  '<table class="plain ch4-grid"><tr><th>Changes the array</th><th>Leaves it, returns a new value</th></tr>'+
  '<tr><td><code>push pop shift unshift splice sort reverse</code></td><td><code>map filter slice concat find some</code>, and every string method</td></tr></table>'+
  '<p>Beyond the textbook: <code>map</code>, <code>filter</code> and <code>find</code> run through every later chapter\'s React and Express code. <code>find</code> returns the first match or <code>undefined</code>; <code>forEach</code> always returns <code>undefined</code>.</p>',
 b:'<div id="ch4-new"></div>',after:'ch4_new',
 key:'push, pop, shift, unshift, splice, sort and reverse change the array; map, filter, slice and concat return a new one.'},

{id:'objects',s:3,t:'Shared data',h:'Objects: a typo adds, undefined crashes',
 idea:'<p>An object holds <b>properties</b>, name-value pairs in braces. A dot reads a property, changes it, or quietly <b>adds</b> it if the name is new, and that is the first trap.</p>'+
  '<p>Names are case-sensitive: <code>book.Published = 2014</code> does not change <code>published</code>, it adds a second property. Brackets take an expression, so <code>book[key]</code> uses the <em>value</em> of <code>key</code>, while <code>book.key</code> looks for a property literally named "key".</p>'+
  '<p>The second trap: a missing property is just <code>undefined</code>, but reading a property <em>of</em> that undefined throws, and the program stops. Run it and watch the last line.</p>',
 b:'<div id="ch4-objects"></div>',after:'ch4_objects',
 key:'Dot or brackets read, change or add; names are case-sensitive; a missing property is undefined, and a property of undefined throws.'},

{id:'methods-getters',s:3,t:'Shared data',h:'Methods, this, getters and setters',
 idea:'<p>A property that holds a function is a <b>method</b>, and inside it <code>this</code> is the object: <code>getAuthorName()</code> can return <code>this.author.firstName + " " + this.author.lastName</code>. A method written as an arrow function does not get the object as <code>this</code>, so <code>this.title</code> is undefined.</p>'+
  '<p>A <b>getter</b> (<code>get winner() {...}</code>) runs when the property is <em>read</em>; a <b>setter</b> (<code>set matchDate(value) {...}</code>) runs when it is <em>assigned</em>. Neither is called with parentheses. Try <code>game.winner()</code> first, then the setter without <code>this.</code></p>',
 b:'<div id="ch4-getter"></div>',after:'ch4_getter',
 ex:'<p>A rectangle object can have <code>get area()</code> returning width times height (5 x 8 = 40) and <code>set area(value)</code> setting both sides to the square root: after <code>rectangle.area = 100</code> each side is 10.</p>',
 key:'this is the object in a normal method; read a getter as game.winner, assign a setter as game.matchDate = d.'},

{id:'copy-or-share',s:3,t:'Shared data',h:'Copy or share: which title does the caller keep?',
 idea:'<p>The sharing rule covers all objects. <b>Primitives</b> (numbers, strings, booleans, <code>null</code>, <code>undefined</code>) are copied into a parameter; <b>objects</b> are shared through a reference.</p>'+
  '<p>That gives two different moves inside a function: <span data-wl="lines:2-3">changing a property through the parameter</span>, and <span data-wl="lines:4-7">assigning the parameter a new object</span>. <code>changeMovie</code> does both, in that order. Which move reaches the caller? Guess the title, then step through.</p>'+
  '<div class="after-guess"><p><span data-wl="step:2">Changing a property through the parameter</span> changes the caller\'s object. <span data-wl="step:3">Assigning the parameter a new object</span> only repoints the parameter; the caller keeps the old one.</p></div>',
 b:'<div id="ch4-movie"></div>',after:'ch4_movie',
 ex:'<p>The same rule with three arguments: <code>changeThings(level, rectangle, book)</code> sets <code>x = 33</code>, <code>y.width = 20</code> and <code>z = {...}</code>: afterwards level is still 5, the rectangle\'s width is 20, and the book is still Twilight.</p>',
 key:'Changing a parameter\'s property changes the caller\'s object; assigning the parameter a new object does not.'},

{id:'object-maps',s:3,t:'Shared data',h:'Objects as maps',
 idea:'<p>To look students up by ID, use an object as a <b>map</b>: keys in brackets, <code>students[123]</code>. Add with <code>stateCapitals["TX"] = "Austin"</code>, test with <code>"TX" in stateCapitals</code>, remove with <code>delete</code>, count with <code>Object.keys(obj).length</code>.</p>'+
  '<p><code>for (let id in students)</code> gives each <b>key</b>; the value is <code>students[id]</code>, never <code>id.name</code>.</p>'+
  '<p>Keys are always strings: <code>students[987]</code> and <code>students["987"]</code> are the same entry, and <code>delete students["Braden"]</code> deletes nothing because the keys are IDs, not names.</p>',
 b:'<div id="ch4-omap"></div>',after:'ch4_omap',
 ex:'<p>Many references, including the course textbook, say for-in visits keys in an arbitrary order; running it shows integer-like keys in ascending order first, then the other keys in the order they were added. On an exam, answer from the question\'s own code.</p>',
 key:'Object map: obj[key], for...in gives string keys, in checks, delete removes, Object.keys(obj).length counts.'},

{id:'check-maps',s:3,t:'Check · Object maps',h:'Every email in the contacts',
 q:'<code>contacts</code> maps names to objects such as <code>{ phone: "303-555-4321", email: "rosa@gmail.com" }</code>. Which line goes inside the loop to print every email?<pre class="code">for (let name in contacts) {\n   ______\n}</pre>',
 o:['<code>console.log(contacts.name.email);</code>','<code>console.log(contacts[name].email);</code>','<code>console.log(name.email);</code>','<code>console.log(contacts.get(name).email);</code>'],a:1,
 why:'<code>name</code> is a key, a string such as "Rosa". <code>contacts[name]</code> is that person\'s object, and <code>.email</code> reads its email.',
 miss:{0:{why:'That expects the dot to use the variable name. A dot always means a key spelled exactly "name".',tag:'dot-vs-bracket'},2:{why:'That treats the loop variable as the object. for...in gives each key, a string, not its value.',tag:'forin-gives-values'},3:{why:'That treats a plain object as a Map. Plain objects have no get method.',tag:'object-vs-map'}},
 whyNot:{0:'The dot looks for a key literally called "name", which does not exist, so contacts.name is undefined and .email throws.',2:'name is a string; "Rosa".email is undefined.',3:'get belongs to Map objects. contacts is a plain object, so contacts.get is undefined and calling it throws a TypeError.'},
 hint:'What does for...in put into name: the key or the value?',src:'book activity 4.10.4'},

{id:'map-object',s:3,t:'Shared data',h:'The Map object: what do brackets do to it?',
 idea:'<p>A <code>Map</code> is the newer, purpose-built map. <code>set(k, v)</code> adds or replaces, <code>get(k)</code> reads (undefined if absent), <code>has(k)</code> tests, <code>delete(k)</code> removes, and <code>size</code> counts. <code>size</code> is a property: no parentheses, and there is no <code>length</code>.</p>'+
  '<p><code>for (let [key, value] of map)</code> loops the pairs in the order they were added. Unlike an object, a Map keeps key types: 1 and "1" are two different keys.</p>'+
  '<p>The trap is mixing the two styles. Guess what bracket assignment does to a Map.</p>',
 b:'<div id="ch4-map"></div>',after:'ch4_map',
 ex:'<p>Reading a value from a Map: <code>contacts.get("Dave").email</code> works, while <code>contacts["Dave"].email</code> throws a TypeError, because brackets never reach the Map\'s entries.</p>',
 key:'Map: set, get, has, delete, size (no parentheses) and for (let [k, v] of map); brackets do not touch its entries.'},

{id:'recap-c',s:3,t:'Shared data',h:'Recap C: data that is shared',
 idea:'<p><b>Say Part C\'s rule in your own words first.</b> The chain: the class average moved because <code>giveBonus</code> received the caller\'s array, not a copy, and changed it in place. Knowing which calls change the array and which return a new one tells you which names see a change. For lookups, the two kinds of map differ like this:</p>'+
  '<table class="plain ch4-grid"><tr><th>Job</th><th>Object map / Map</th></tr>'+
  '<tr><td>Add</td><td><code>obj[k] = v</code> / <code>m.set(k, v)</code></td></tr>'+
  '<tr><td>Read</td><td><code>obj[k]</code> / <code>m.get(k)</code></td></tr>'+
  '<tr><td>Check</td><td><code>k in obj</code> / <code>m.has(k)</code></td></tr>'+
  '<tr><td>Count</td><td><code>Object.keys(obj).length</code> / <code>m.size</code></td></tr>'+
  '<tr><td>Loop</td><td><code>for (let k in obj)</code> / <code>for (let [k, v] of m)</code></td></tr>'+
  '<tr><td>Keys</td><td>always strings / any type</td></tr></table>',
 b:ch4_recap(2),
 key:'Shared, not copied; in place vs new; object maps vs Map.'},

/* ===================== 4 Built-ins and errors ===================== */
{id:'strings',s:4,t:'Built-ins and errors',h:'Strings never change',
 idea:'<p>One rule covers every string method: <b>a string never changes</b>. <code>replace</code>, <code>toUpperCase</code> and the rest return a new string, so <code>s.replace(...)</code> on its own line changes nothing; you must write <code>s = s.replace(...)</code>.</p>'+
  '<p><code>replace</code> with a string replaces only the <b>first</b> match, and only an exact-case match (<code>replaceAll</code> replaces all). The readers work as you expect: <code>length</code>, <code>charAt(i)</code> or <code>s[i]</code>, and <code>indexOf</code>/<code>lastIndexOf</code>, which return -1 when absent.</p>',
 b:'<div id="ch4-strings"></div>',after:'ch4_strings',
 ex:'<p>Out of range, <code>charAt</code> gives an empty string but brackets give <code>undefined</code>.</p>',
 key:'String methods return new strings and never change the original; replace swaps only the first, exact-case match.'},

{id:'check-strings',s:4,t:'Check · Strings',h:'Did the name change?',
 q:'What does this print?<pre class="code">let s = "I am Spartacus!";\ns.replace("am", "was");\nconsole.log(s.replace("a", "@"));</pre>',
 o:['<code>I w@s Spartacus!</code>','<code>I @m Sp@rt@cus!</code>','<code>I @m Spartacus!</code>','<code>I w@s Sp@rt@cus!</code>'],a:2,
 why:'The first <code>replace</code> returns a new string that nothing stores, so <code>s</code> is still "I am Spartacus!". The second replaces only the first "a".',
 miss:{0:{why:'That assumes replace changes s in place. Strings never change; replace returns a new one.',tag:'strings-mutable'},1:{why:'That expects replace with a string pattern to change every match, the way replaceAll does.',tag:'replace-all-matches'},3:{why:'That combines two beliefs: that replace changes s in place, and that it changes every match.',tag:'strings-mutable'}},
 whyNot:{0:'That assumes the first replace changed s; its result was thrown away.',1:'A string pattern replaces only the first match; replaceAll would change every "a".',3:'Two mistakes at once: s never changed, and only the first "a" is replaced.'},
 hint:'Where does the result of replace go?',src:'book activity 4.11.4'},

{id:'string-pieces',s:4,t:'Built-ins and errors',h:'Cutting strings and templates',
 idea:'<p>Two near-identical names: <code>substr(start, length)</code> counts characters, <code>substring(start, end)</code> stops <b>before</b> <code>end</code>. On "As you wish.", <code>substr(3, 3)</code> and <code>substring(3, 6)</code> both give "you". With one argument both run to the end. (<code>substr</code> is an older method, still supported everywhere.)</p>'+
  '<p><code>split(" ")</code> cuts into an array, <code>trim()</code> drops spaces at both ends, <code>toLowerCase</code>/<code>toUpperCase</code> change case.</p>'+
  '<p>A <b>template literal</b> uses backticks: <code>`${x} * ${y} = ${x * y}`</code> fills in each expression and may span lines. In ordinary quotes, <code>${x}</code> is just text.</p>',
 b:'<div id="ch4-pieces"></div>',after:'ch4_pieces',
 key:'substr(start, length) vs substring(start, end excluded); templates need backticks.'},

{id:'dates',s:4,t:'Built-ins and errors',h:'Dates: when is the homework due?',
 idea:'<p><code>new Date()</code> is now; <code>new Date(ms)</code> counts milliseconds from January 1, 1970 (UTC); <code>new Date(year, month, day, hours, minutes, seconds, ms)</code> builds a date with <b>months from 0 to 11</b>. So <code>new Date(1732, 1, 22)</code> is February 22.</p>'+
  '<p>So what happens to a month past 11? Guess the due date.</p>'+
  '<div class="after-guess"><p>Out-of-range values roll over instead of failing: month 12 is January of the next year.</p></div>'+
  '<p>The getters are a second trap: <code>getDate()</code> is the day of the month, <code>getDay()</code> the weekday from 0 (Sunday) to 6. The others: <code>getFullYear</code>, <code>getMonth</code>, <code>getHours</code> (0 to 23), <code>getMinutes</code>, <code>getSeconds</code>, <code>getTime</code>, and a <code>set...</code> for each.</p>',
 b:'<div id="ch4-dates"></div>',after:'ch4_dates',
 ex:'<p>The panel prints <code>toDateString()</code> because printing a whole Date depends on the time zone and the console.</p>',
 key:'Months run 0 to 11 and overflow rolls into the next year; getDate is the day of the month, getDay the weekday (Sunday is 0).'},

{id:'check-dates',s:4,t:'Check · Dates',h:'Day or date?',
 q:'January 30, 2016 was a Saturday. What does this print?<pre class="code">let d = new Date(2016, 0, 30);\nconsole.log(d.getDay() + " " + d.getDate());</pre>',
 o:['<code>6 30</code>','<code>30 6</code>','<code>7 30</code>','<code>30 30</code>'],a:0,
 why:'<code>getDay()</code> is the weekday, Sunday 0 to Saturday 6, so 6. <code>getDate()</code> is the day of the month, 30.',
 miss:{1:{why:'That swaps the getters: getDay read as the day of the month, getDate as the weekday.',tag:'getday-vs-getdate'},2:{why:'That numbers weekdays from 1. getDay counts from Sunday as 0.',tag:'weekday-from-one'},3:{why:'That reads getDay as another name for the day of the month.',tag:'getday-vs-getdate'}},
 whyNot:{1:'The two getters are swapped: getDay is the weekday.',2:'Weekdays start at 0 for Sunday, so Saturday is 6.',3:'getDay does not give the day of the month.'},
 hint:'Which getter gives the weekday, and where does its count start?',src:'book activity 4.12.3'},

{id:'math',s:4,t:'Built-ins and errors',h:'Rounding and random: where the edges go',
 idea:'<p>Every Math trap is about an edge. <code>round</code> goes to the nearest whole number, with halves going <b>up</b> (so -2.5 becomes -2); <code>floor</code> always goes down and <code>ceil</code> always up, also for negatives. (<code>max</code>, <code>min</code>, <code>pow</code>, <code>sqrt</code> and <code>abs</code> hold no surprises.)</p>'+
  '<p><code>Math.random()</code> is at least 0 and below 1. For a whole number from <code>min</code> to <code>max</code>: <code>Math.floor(Math.random() * (max - min + 1)) + min</code>. So <code>Math.floor(Math.random() * 10)</code> gives 0 to 9, never 10.</p>'+
  '<p><code>toFixed(n)</code> rounds to <code>n</code> decimals and returns a <b>string</b>.</p>',
 b:'<div id="ch4-math"></div>',after:'ch4_math',
 ex:'<p>Many references, including the course textbook, list <code>Math.sin(Math.PI)</code> as 0; running it shows 1.2246467991473532e-16, a floating-point leftover. On an exam, answer from the question\'s own code.</p>',
 key:'round: halves up; floor down; ceil up; floor(random() * (max - min + 1)) + min; toFixed returns a string.'},

{id:'throwing',s:4,t:'Built-ins and errors',h:'Throwing and catching',
 idea:'<p>The real fix for the helper is to <b>stop</b> on bad input. <code>throw</code> raises an exception; if nothing catches it, the program halts with an "Uncaught" message. <code>try { ... } catch (ex) { ... }</code> catches it: the rest of <code>try</code> is skipped, <code>catch</code> runs, and the program continues after the statement.</p>'+
  '<p>You can throw anything, but an <b>Error object</b> carries a <code>name</code> and a <code>message</code>: <code>new Error(msg)</code>, <code>new TypeError(msg)</code> for a wrong type, <code>new RangeError(msg)</code> for a value out of range. The finished <code>findAverage</code> throws all three. Try <code>findAverage()</code> first and name the error before it prints, then <code>[5, "2", -4]</code>.</p>',
 b:'<div id="ch4-throw"></div>',after:'ch4_throw',
 ex:'<p>A thrown string has no <code>.message</code>. Many references, including the course textbook, also list <code>InternalError</code>; running it in Chrome or Node shows it does not exist (it is Firefox-only). On an exam, answer from the question\'s own code.</p>',
 key:'throw jumps to the nearest catch and skips the rest of try; Error objects carry name and message.'},

{id:'check-errors',s:4,t:'Check · Exceptions',h:'Which error is it?',
 q:'Using the finished <code>findAverage</code>, what does this print?<pre class="code">try {\n   findAverage();\n}\ncatch (ex) {\n   console.log(ex.name);\n}</pre>',
 o:['<code>RangeError</code>','<code>ReferenceError</code>','<code>Error</code>','<code>TypeError</code>'],a:3,
 why:'With no argument, <code>scores</code> is undefined. The first check, <code>!Array.isArray(scores)</code>, is true, so it throws <code>new TypeError("Must supply an array.")</code>.',
 miss:{0:{why:'That picks the error by what sounds right instead of running the checks in order with scores set to undefined.',tag:'error-order-of-checks'},1:{why:'That treats a missing argument as an unknown name. The parameter exists; it just holds undefined.',tag:'missing-arg-reference'},2:{why:'That treats "no scores" and "an empty list" as the same case. The helper asks whether it has an array before it looks at the length.',tag:'error-order-of-checks'}},
 whyNot:{0:'RangeError is thrown only for a negative score.',1:'A missing argument is never a ReferenceError: scores is simply undefined.',2:'Plain Error is thrown for an empty array, which comes after the array check.'},
 hint:'Run the checks in order with scores set to undefined.',src:'book activity 4.14.6'},

{id:'finally',s:4,t:'Built-ins and errors',h:'finally always runs',
 idea:'<p>A <code>finally</code> block runs at the end of the try statement <b>whatever happened</b>: nothing thrown, an exception caught, no catch at all, or a catch that throws again. That makes it the place for clean-up.</p>'+
  '<p>The order is the content here. Step through the first version, then switch versions and predict each console before it appears. When nothing catches the exception, <code>finally</code> still prints, but the exception then leaves <code>test()</code> and the program stops.</p>',
 b:'<div id="ch4-finally"></div>',after:'ch4_finally',
 ex:'<p>Beyond the textbook: a <code>return</code> inside <code>try</code> still runs <code>finally</code> before the function returns.</p>',
 key:'Thrown and caught: try, catch, finally, after. No catch: try, finally, then the program stops. Catch throws: try, catch, finally, stop.'},

{id:'display-values',s:4,t:'Built-ins and errors',h:'What prints when try meets an error?',
 idea:'<p><code>displayValues</code> prints a tax and a total with <code>toFixed</code>, inside a try with a catch and a finally. <code>toFixed</code> belongs to numbers, so calling it on a string throws a TypeError at that exact line.</p>'+
  '<p>Put the try, catch and finally rules together: which lines still print? Guess first, then switch the call.</p>'+
  '<div class="after-guess"><p>The line that throws prints nothing, every later line in <code>try</code> is skipped, <code>catch</code> prints once, and <code>finally</code> prints its stars.</p></div>',
 b:'<div id="ch4-display"></div>',after:'ch4_display',
 key:'Lines in try before the throw run; the rest of try is skipped; catch then finally run once each.'},

{id:'recap-d',s:4,t:'Built-ins and errors',h:'Recap D: built-ins and errors',
 idea:'<p><b>Say Part D\'s rule in your own words first.</b></p><p>The chain: instead of printing nonsense, the helper now throws a named error for each bad input (no array, an empty list, a text score, a negative score); the caller catches it and prints the name and message, and <code>finally</code> confirms every student was checked. The built-ins on the way each had one trap: strings never change, months start at 0, <code>toFixed</code> returns text.</p>',
 b:ch4_recap(3),
 key:'Strings never change; months from 0; finally always runs.'},

/* ===================== 5 Mixed review ===================== */
{id:'gradebook',s:5,t:'Mixed review',h:'The whole grade helper',
 idea:'<p>Here is the finished helper on one page, read the way the exam\'s booklet asks you to read an app. Before running it, predict all six lines: which students get an average, which get an error, and when the "checked" lines appear.</p>'+
  '<p>Every part shows up: <code>parseInt</code> through <code>map</code>, an else-if grade chain, a Map looped with <code>for...of</code>, template literals and <code>toFixed</code>, thrown Error objects, and <code>finally</code>. Then change a score and run it again.</p>',
 b:'<div id="ch4-gradebook"></div>',after:'ch4_gradebook',
 key:'Read code line by line and say what each prints; every rule of the chapter is in one small program.'},

{id:'check-gradebook',s:5,t:'Check · Mixed review',h:'Braden\'s two lines',
 q:'In the finished helper, Braden\'s scores are <code>[60, "cat", 70]</code>. Which two lines does the loop print for him?',
 o:['<code>987 Braden: NaN F</code> then <code>checked BRADEN</code>','<code>987 Braden: TypeError: Score \'cat\' is not an integer.</code> then <code>checked BRADEN</code>','<code>987 Braden: TypeError: Score \'cat\' is not an integer.</code> only','<code>checked BRADEN</code> then <code>987 Braden: TypeError: Score \'cat\' is not an integer.</code>'],a:1,
 why:'At "cat", <code>Number.isInteger</code> fails and a TypeError is thrown. The catch prints its name and message, then <code>finally</code> prints the checked line.',
 miss:{0:{why:'That is the old helper, which did arithmetic on "cat". The finished one checks each score before adding it.',tag:'old-vs-new-helper'},2:{why:'That assumes finally is skipped once catch has handled the error.',tag:'finally-skipped-after-catch'},3:{why:'That runs finally as soon as the error is thrown, before catch.',tag:'finally-before-catch'}},
 whyNot:{0:'That is the old helper\'s behaviour. The finished one throws before any arithmetic, so it never computes NaN.',2:'finally runs even when catch has run.',3:'finally runs after catch, not before.'},
 hint:'Follow the throw: which blocks run, in which order?',src:'book activity 4.14.7 (helper assembled from the chapter)'},

{id:'summary',s:5,t:'Mixed review',h:'Summary on one screen',
 idea:'<p>The chapter in one table. Each line is a rule that produces a family of exam traps.</p>',
 b:'<table class="plain ch4-grid"><tr><td>+</td><td>joins if either side is a string; <code>- * / %</code> convert to numbers</td></tr>'+
  '<tr><td>parse</td><td><code>parseInt("12px")</code> 12; non-numeric start gives NaN; <code>NaN !== NaN</code></td></tr>'+
  '<tr><td>== / ===</td><td>== converts, === does not; switch uses ===</td></tr>'+
  '<tr><td>strings compared</td><td>character by character: <code>"2" &gt; "12"</code></td></tr>'+
  '<tr><td>falsy</td><td><code>0 "" NaN undefined null false</code></td></tr>'+
  '<tr><td>branches</td><td>first true wins; no break falls through</td></tr>'+
  '<tr><td>functions</td><td>missing argument or return: undefined; only declarations hoist</td></tr>'+
  '<tr><td>sharing</td><td>arrays and objects by reference; reassigning a parameter does not reach the caller</td></tr>'+
  '<tr><td>arrays</td><td><code>push/unshift</code> return length; <code>sort()</code> compares text</td></tr>'+
  '<tr><td>maps</td><td>object: string keys, <code>in</code>, <code>delete</code>; Map: <code>set get has delete size</code></td></tr>'+
  '<tr><td>strings</td><td>never change; <code>replace</code> first match only</td></tr>'+
  '<tr><td>Date, Math</td><td>months 0 to 11; <code>getDay</code> weekday; <code>round</code> halves up</td></tr>'+
  '<tr><td>exceptions</td><td>throw skips the rest of try; finally always runs</td></tr></table>',
 key:'Thirteen rules; each one explains a family of traps.'},

{id:'concept-index',s:5,t:'Concept index',h:'Jump to the slide that explains each idea',
 idea:'<p>Each idea has one home slide. Use this list to jump back when you revise.</p>',
 b:'<table class="plain"><tr><th>Idea</th><th>Home slide</th></tr>'+
  '<tr><td>let, const, types, typeof</td><td>Declaring values</td></tr>'+
  '<tr><td>Precedence, ++, %, 0.1 + 0.2</td><td>Arithmetic in one look</td></tr>'+
  '<tr><td>String + number</td><td>When does + add, and when does it join?</td></tr>'+
  '<tr><td>parseInt, parseFloat, NaN, isNaN, prompt</td><td>Turning text into numbers</td></tr>'+
  '<tr><td>==, ===, null and undefined</td><td>== converts, === does not</td></tr>'+
  '<tr><td>&lt; and &gt; on strings</td><td>Comparing strings</td></tr>'+
  '<tr><td>Truthy, falsy, &amp;&amp;, ||</td><td>True enough</td></tr>'+
  '<tr><td>if, else if, nested if</td><td>The first true branch wins</td></tr>'+
  '<tr><td>Ternary, switch, break, default</td><td>Ternary and switch: which case runs?</td></tr>'+
  '<tr><td>while, do-while, for, break, continue</td><td>Loops in one slide</td></tr>'+
  '<tr><td>Arguments, defaults, return</td><td>Calling a function</td></tr>'+
  '<tr><td>Declaration, expression, arrow</td><td>Three ways to write a function</td></tr>'+
  '<tr><td>Index, length, undefined past the end</td><td>Arrays: index and length</td></tr>'+
  '<tr><td>push, pop, shift, unshift, splice</td><td>Adding and removing</td></tr>'+
  '<tr><td>for, for...of, forEach</td><td>Looping an array</td></tr>'+
  '<tr><td>Arrays passed to functions</td><td>One array, two names</td></tr>'+
  '<tr><td>indexOf, lastIndexOf, sort</td><td>Finding and sorting: what does sort() do to numbers?</td></tr>'+
  '<tr><td>map, filter, find, some, slice</td><td>Changes it or returns new</td></tr>'+
  '<tr><td>Object literal, dot, brackets</td><td>Objects: a typo adds, undefined crashes</td></tr>'+
  '<tr><td>Methods, this, get, set</td><td>Methods, this, getters and setters</td></tr>'+
  '<tr><td>Primitives vs references</td><td>Copy or share: which title does the caller keep?</td></tr>'+
  '<tr><td>for...in, in, delete, Object.keys</td><td>Objects as maps</td></tr>'+
  '<tr><td>Map: set, get, has, delete, size</td><td>The Map object: what do brackets do to it?</td></tr>'+
  '<tr><td>charAt, indexOf, replace</td><td>Strings never change</td></tr>'+
  '<tr><td>substr, substring, split, trim, templates</td><td>Cutting strings and templates</td></tr>'+
  '<tr><td>Date constructor, getDay, getDate</td><td>Dates: when is the homework due?</td></tr>'+
  '<tr><td>round, floor, ceil, random, toFixed</td><td>Rounding and random: where the edges go</td></tr>'+
  '<tr><td>throw, try, catch, Error types</td><td>Throwing and catching</td></tr>'+
  '<tr><td>finally and output order</td><td>finally always runs</td></tr></table>'},

{id:'finish',s:5,t:'Finish',finish:true}
);
