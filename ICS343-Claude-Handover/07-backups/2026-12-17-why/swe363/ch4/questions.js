/* SWE 363 Chapter 4: JavaScript. Practice items, all generated (from:'new') in the exam's trap families and seeded
   from the textbook's activities (src, private). Every key was run in Node 24: see _verify/practice-keys.js and
   _verify/KEYS.md. */
var QB_INFO={title:'Practice questions',chapter:'Chapter 4',skipped:''};
function ch4_q(lines){return '<pre class="code">'+ch4_esc(lines.join('\n'))+'</pre>'}

QB.push(
/* ---------- Values and conversions ---------- */
{id:'W4-N1',from:'new',sec:1,kind:'fill',form:'Generated: output prediction',src:'book activity 4.2.4',ansFrom:'ours',
 prompt:'<p>What does each line print?</p>'+ch4_q(['console.log("3" + 5 * 2);','console.log(1 + 2 + "3");']),
 parts:[{label:'Line 1',sel:['13','310','70','"310"'],a:1},{label:'Line 2',sel:['6','123','33','NaN'],a:2}],
 why:'Line 1: <code>*</code> goes first, 5 * 2 is 10, then "3" + 10 joins to "310". Line 2: left to right, 1 + 2 adds to 3 (both numbers), then 3 + "3" joins to "33". Wrong picks: 13 and 6 add every +; 70 runs line 1 left to right ("35" * 2); 123 joins every + once a string appears; quotes are never printed by console.log; NaN would need a failed number conversion, and + never converts a string to a number.'},

{id:'W4-N2',from:'new',sec:1,kind:'mcq',form:'Generated: output prediction',src:'book challenge activity 4.14.1 (findAverage)',ansFrom:'ours',imp:1,keyWhy:'The chapter\'s first rule: + joins as soon as a string appears.',
 prompt:'<p>The scores arrive from a form as strings. What is printed?</p>'+ch4_q(['function findAverage(scores) {','   let sum = 0;','   scores.forEach(function(score) {','      sum += score;','   });','   return sum / scores.length;','}','console.log("Average = " + findAverage(["90", "85", "71", "93"]));']),
 o:['<code>Average = 84.75</code>','<code>Average = 090857193</code>','<code>Average = 22714298.25</code>','<code>Average = NaN</code>'],a:2,
 why:'0 + "90" joins to "090", and every later score is joined on: "090857193". Dividing that string by 4 converts it to a number: 22714298.25.',
 whyNot:{0:'That needs numbers; with strings, += joins instead of adding.',1:'That is the sum, but the function then divides it by 4, and / turns it back into a number.',3:'"090857193" is all digits, so / converts it to a real number, not NaN.'}},

{id:'W4-N3',from:'new',sec:1,kind:'multi',form:'Generated: select all (zero, one or more)',src:'book activity 4.3.5',ansFrom:'ours',imp:1,keyWhy:'== converts, === does not; two strings compare character by character.',
 prompt:'<p>Which of these expressions are <b>true</b>? Select all that apply.</p>',
 o:['<code>3 === "3"</code>','<code>3 == "3"</code>','<code>"2" &lt; "12"</code>','<code>NaN === NaN</code>','<code>null == undefined</code>'],a:[1,4],
 why:'<code>==</code> turns "3" into 3, so the first is true. <code>===</code> never converts, so a number is not a string. <code>null</code> and <code>undefined</code> are <code>==</code> to each other. Two strings compare "2" with "1" first, so "2" is greater. NaN is equal to nothing, not even itself.'},

{id:'W4-N4',from:'new',sec:1,kind:'mcq',form:'Generated: output prediction',src:'book activity 4.2.4',ansFrom:'ours',
 prompt:'<p>What is printed?</p>'+ch4_q(['console.log(parseFloat("3.2 C") + parseInt("   1.7"));']),
 o:['<code>4.9</code>','<code>4.2</code>','<code>NaN</code>','<code>3.21</code>'],a:1,
 why:'<code>parseFloat("3.2 C")</code> reads 3.2 and stops at the space. <code>parseInt("   1.7")</code> skips the leading spaces and reads the whole number 1, stopping at the dot. Both are numbers, so 3.2 + 1 = 4.2.',
 whyNot:{0:'parseInt reads only whole numbers: it stops at the decimal point, so it gives 1, not 1.7.',2:'Both strings start with digits (after spaces), so neither gives NaN.',3:'Both results are numbers, so + adds.'}},

{id:'W4-N5',from:'new',sec:1,kind:'multi',form:'Generated: select all (zero, one or more)',src:'book activity 4.4.1',ansFrom:'ours',imp:1,keyWhy:'The six falsy values; every look-alike is truthy.',
 prompt:'<p>For which values of <code>v</code> does <code>if (v) { ... }</code> run its block? Select all that apply.</p>',
 o:['<code>"false"</code>','<code>0</code>','<code>" "</code>','<code>[]</code>','<code>NaN</code>','<code>null</code>','<code>"0"</code>'],a:[0,2,3,6],
 why:'Only six values are falsy: 0, "", NaN, undefined, null and false. "false", " " and "0" are non-empty strings, and an empty array is an object, so all four are truthy.'},

{id:'W4-N6',from:'new',sec:1,kind:'mcq',form:'Generated: near-miss syntax',src:'book section on comparison operators (4.3), the = vs == mistake',ansFrom:'ours',
 prompt:'<p>What is printed?</p>'+ch4_q(['let score = 2;','if (score = "50") {','   score = 100;','}','console.log(score);']),
 o:['<code>50</code>','<code>2</code>','A SyntaxError','<code>100</code>'],a:3,
 why:'<code>score = "50"</code> is an assignment, not a comparison. Its value is "50", a non-empty string, so the condition is truthy and the block sets score to 100.',
 whyNot:{0:'The block runs after the assignment and overwrites "50" with 100.',1:'The assignment in the condition already changed score.',2:'Unlike Java, JavaScript allows an assignment inside a condition; it is legal, just almost always a bug.'}},

/* ---------- Decisions and functions ---------- */
{id:'W4-N7',from:'new',sec:2,kind:'mcq',form:'Generated: output prediction',src:'book figure 4.3.1 (else-if grades), reordered',ansFrom:'ours',
 prompt:'<p>What is printed?</p>'+ch4_q(['let score = 95;','let grade;','if (score >= 60) {','   grade = "D";','}','else if (score >= 70) {','   grade = "C";','}','else if (score >= 90) {','   grade = "A";','}','else {','   grade = "F";','}','console.log(grade);']),
 o:['<code>D</code>','<code>A</code>','<code>C</code>','<code>undefined</code>'],a:0,
 why:'95 &gt;= 60 is true, so the first branch runs and every later branch is skipped.',
 whyNot:{1:'A is the best match, but the chain does not look for the best match: it stops at the first true condition.',2:'Same reason: the chain has already stopped.',3:'The first branch runs, so grade is assigned.'}},

{id:'W4-N8',from:'new',sec:2,kind:'mcq',form:'Generated: output prediction',src:'book activity 4.4.4',ansFrom:'ours',
 prompt:'<p>What is printed?</p>'+ch4_q(['let code = "5";','switch (code) {','   case 5:','      console.log("five");','      break;','   default:','      console.log("other");','}']),
 o:['<code>five</code>','<code>five</code> then <code>other</code>','<code>other</code>','Nothing'],a:2,
 why:'switch compares with <code>===</code>. The string "5" is not the number 5, so no case matches and default runs.',
 whyNot:{0:'That would need ==, which converts. switch never converts.',1:'Fall-through starts only from a matching case, and none matches.',3:'default runs whenever no case matches; it needs no break.'}},

{id:'W4-N9',from:'new',sec:2,kind:'multi',form:'Generated: select all (zero, one or more)',src:'book activity 4.4.5',ansFrom:'ours',
 prompt:'<p><code>item</code> is <code>"milk"</code>. Which counters go up by one? Select all that apply.</p>'+ch4_q(['switch (item) {','   case "apple":','   case "orange":','      fruits++;','      break;','   case "milk":','      drinks++;','   case "cheese":','      dairy++;','      break;','   case "beef":','      meat++;','      break;','   default:','      other++;','}']),
 o:['<code>fruits</code>','<code>drinks</code>','<code>dairy</code>','<code>meat</code>','<code>other</code>'],a:[1,2],
 why:'"milk" matches and drinks goes up. There is no break, so execution falls into the cheese case\'s statements and dairy goes up too; the break there stops it.'},

{id:'W4-N10',from:'new',sec:2,kind:'mcq',form:'Generated: output prediction',src:'book activity 4.4.2 (the fee ternary, new values)',ansFrom:'ours',
 prompt:'<p>What is printed?</p>'+ch4_q(['let registeredEarly = true;','let age = 20;','let fee = registeredEarly || age <= 18 ? 10 : 15;','console.log(fee);']),
 o:['<code>15</code>','<code>10</code>','<code>true</code>'],a:1,
 why:'The ternary binds more loosely than <code>||</code>, so the whole <code>registeredEarly || age &lt;= 18</code> is the condition. It is true, so fee is 10.',
 whyNot:{0:'15 is chosen only when the whole condition is false; true || anything is true.',2:'That reading treats it as registeredEarly || (age &lt;= 18 ? 10 : 15); the ternary is lower than ||, so the parentheses go the other way.'}},

{id:'W4-N11',from:'new',sec:2,kind:'mcq',form:'Generated: output prediction',src:'book activity 4.6.4',ansFrom:'ours',imp:1,keyWhy:'A missing argument, property, element or return value is undefined, not an error.',
 prompt:'<p>What is printed?</p>'+ch4_q(['console.log(sayHello("Sam"));','function sayHello(name) {','   console.log("Hello, " + name + "!");','}']),
 o:['<code>Hello, Sam!</code> only','<code>undefined</code> then <code>Hello, Sam!</code>','ReferenceError: sayHello is not defined','<code>Hello, Sam!</code> then <code>undefined</code>'],a:3,
 why:'The declaration can be called above its line. The call logs "Hello, Sam!", then returns nothing, so the outer console.log prints undefined.',
 whyNot:{0:'The outer console.log still prints the return value, which is undefined.',1:'The inner log runs during the call, before the outer log gets its value.',2:'Function declarations can be called before their line.'}},

{id:'W4-N12',from:'new',sec:2,kind:'mcq',form:'Generated: near-miss syntax',src:'book activity 4.6.6',ansFrom:'ours',
 prompt:'<p>Which of these programs print 5?</p>'+
  '<p>A</p>'+ch4_q(['console.log(big(5, 3));','function big(x, y) { return x > y ? x : y; }'])+
  '<p>B</p>'+ch4_q(['console.log(big(5, 3));','let big = function(x, y) { return x > y ? x : y; };'])+
  '<p>C</p>'+ch4_q(['console.log(big(5, 3));','const big = (x, y) => x > y ? x : y;'])+
  '<p>D</p>'+ch4_q(['let big = function(x, y) { return x > y ? x : y; };','console.log(big(5, 3));']),
 o:['A only','A, C and D','A and D','A, B, C and D'],a:2,
 why:'A is a declaration, usable above its line. B and C store a function in a <code>let</code>/<code>const</code> variable, which cannot be used before its line: ReferenceError "Cannot access \'big\' before initialization". D calls the expression after it is assigned.',
 whyNot:{0:'D works too: the expression is assigned before the call.',1:'An arrow in const is still a variable: C throws the same ReferenceError as B.',3:'B and C throw a ReferenceError.'}},

/* ---------- Shared data ---------- */
{id:'W4-N13',from:'new',sec:3,kind:'mcq',form:'Generated: output prediction',src:'book activity 4.8.3',ansFrom:'ours',
 prompt:'<p>What is printed?</p>'+ch4_q(['let n = [2, 4, 6];','let a = n.push(8);','let b = n.pop();','console.log(a + " " + b + " " + n);']),
 o:['<code>4 8 2,4,6</code>','<code>4 8 2,4,6,8</code>','<code>4 6 2,4</code>','<code>8 8 2,4,6</code>'],a:0,
 why:'push returns the new length (4); pop removes and returns the last element (8), leaving [2, 4, 6], which joins as "2,4,6".',
 whyNot:{1:'pop really removes the element it returns, so n is back to three elements.',2:'pop removes the 8 just pushed, not the 6.',3:'push returns the new length, not the element.'}},

{id:'W4-N14',from:'new',sec:3,kind:'fill',form:'Generated: output prediction',src:'book activity 4.8.10',ansFrom:'ours',imp:1,keyWhy:'sort() with no comparator compares text; in place vs new array.',
 prompt:'<p>What does each line print?</p>'+ch4_q(['let scores = [90, 4, 21, 34];','scores.sort();','console.log("" + scores);        // line 3','scores.sort((a, b) => b - a);','console.log("" + scores);        // line 5']),
 parts:[{label:'Line 3',sel:['4,21,34,90','21,34,4,90','90,34,21,4','90,4,21,34'],a:1},{label:'Line 5',sel:['4,21,34,90','21,34,4,90','90,34,21,4','34,21,4,90'],a:2}],
 why:'Without a comparator, sort compares the elements as strings: "21" &lt; "34" &lt; "4" &lt; "90". With <code>b - a</code>, a positive result puts b first, which sorts numbers in descending order.'},

{id:'W4-N15',from:'new',sec:3,kind:'multi',form:'Generated: select all (zero, one or more)',src:'beyond the book: array methods used in later chapters',ansFrom:'ours',
 prompt:'<p><code>let a = [3, 1, 2];</code> Which calls leave <code>a</code> exactly as it was? Select all that apply.</p>',
 o:['<code>a.sort()</code>','<code>a.map(x => x * 2)</code>','<code>a.splice(0, 1)</code>','<code>a.filter(x => x > 1)</code>','<code>a.forEach(x => x * 2)</code>','<code>a.slice(1)</code>'],a:[1,3,4,5],
 why:'map, filter and slice build and return a new array; forEach only calls the function and returns undefined. sort reorders a in place, and splice removes from a in place.'},

{id:'W4-N16',from:'new',sec:3,kind:'mcq',form:'Generated: output prediction',src:'book activity 4.8.6',ansFrom:'ours',
 prompt:'<p>What is the last line printed?</p>'+ch4_q(['function findAverage(numbers) {','   let sum = 0;','   for (let i = 0; i < numbers.length; i++) {','      sum += numbers[i];','   }','   return sum / numbers.length;','}','function giveBonus(scores, bonus) {','   for (let i = 0; i < scores.length; i++) {','      scores[i] += bonus;','   }','}','let examScores = [79, 85, 60, 93];','console.log("Average is " + findAverage(examScores));','giveBonus(examScores, 5);','console.log("New average is " + findAverage(examScores));']),
 o:['<code>New average is 79.25</code>','<code>New average is 84.25</code>','<code>New average is 89.25</code>'],a:1,
 why:'scores and examScores refer to the same array, so the bonus changes the caller\'s scores: (84 + 90 + 65 + 98) / 4 = 84.25.',
 whyNot:{0:'That would be right only if the function had a copy; an array parameter shares the caller\'s array.',2:'Each score gets 5 once, so the average rises by 5, not 10.'}},

{id:'W4-N17',from:'new',sec:3,kind:'mcq',form:'Generated: output prediction',src:'book activity 4.9.8',ansFrom:'ours',imp:1,keyWhy:'Objects are shared; reassigning a parameter does not reach the caller.',
 prompt:'<p>What is printed?</p>'+ch4_q(['function changeMovie(movie) {','   movie.title = "The Avengers";','   movie.released = 2012;','   movie = {','      title: "Avengers: Endgame",','      released: 2019','   };','}','let avengersMovie = {','   title: "Avengers: Infinity War",','   released: 2018','};','changeMovie(avengersMovie);','console.log(avengersMovie.title);']),
 o:['<code>Avengers: Infinity War</code>','<code>Avengers: Endgame</code>','<code>The Avengers</code>'],a:2,
 why:'The first two lines change the shared object through movie. Then movie is pointed at a new object, which the caller never sees.',
 whyNot:{0:'The property change went through a reference to the same object, so the caller sees it.',1:'Assigning movie a new object repoints only the parameter.'}},

{id:'W4-N18',from:'new',sec:3,kind:'tf',form:'Generated: true or false',src:'book activity 4.9.5',ansFrom:'ours',
 prompt:'<p><code>game</code> has a getter <code>get winner() {...}</code> that returns "Serena Williams", and a setter <code>set matchDate(value) { this.date = value; }</code>. True or false?</p>',
 st:[{t:'<code>console.log(game.winner());</code> prints Serena Williams.',a:false,why:'A getter is read like a property; game.winner is already the string, and calling a string is a TypeError: game.winner is not a function.'},
     {t:'<code>console.log(game.winner);</code> prints Serena Williams.',a:true,why:'Reading the property runs the getter.'},
     {t:'<code>game.matchDate(champDate);</code> sets the match date.',a:false,why:'A setter runs on assignment. Reading game.matchDate gives undefined, which cannot be called: TypeError.'},
     {t:'<code>game.matchDate = champDate;</code> sets the match date.',a:true,why:'Assignment runs the setter, which stores the value in this.date.'}]},

{id:'W4-N19',from:'new',sec:3,kind:'multi',form:'Generated: select all (zero, one or more)',src:'book activity 4.10.8',ansFrom:'ours',imp:1,keyWhy:'A Map is read with get; bracket access never reaches its entries.',
 prompt:'<p>Which expressions give Dave\'s email? Select all that apply.</p>'+ch4_q(['let contacts = new Map([','   ["Rosa", { phone: "303-555-4321", email: "rosa@gmail.com" }],','   ["Dave", { phone: "501-533-9988", email: "dave@yahoo.com" }]','])']),
 o:['<code>contacts.get("Dave").email</code>','<code>contacts["Dave"].email</code>','<code>contacts.Dave.email</code>','<code>contacts.get("Dave")["email"]</code>'],a:[0,3],
 why:'Only get reaches a Map\'s entries; after that, .email and ["email"] read the same property of the stored object. contacts["Dave"] and contacts.Dave look for a property on the Map object itself, find undefined, and reading .email of undefined throws a TypeError.'},

{id:'W4-N20',from:'new',sec:3,kind:'mcq',form:'Generated: output prediction',src:'book activity 4.10.6',ansFrom:'ours',
 prompt:'<p>What is printed?</p>'+ch4_q(['let students = {','   123: { name: "Tiara",  gpa: 3.3 },','   444: { name: "Lee",    gpa: 2.0 },','   987: { name: "Braden", gpa: 3.1 }','};','delete students["Braden"];','console.log(Object.keys(students).length);']),
 o:['<code>2</code>','A TypeError','<code>3</code>'],a:2,
 why:'The keys are "123", "444" and "987". There is no key "Braden", so delete removes nothing (and does not complain): three keys remain.',
 whyNot:{0:'Braden is a value inside an entry, not a key, so nothing is deleted.',1:'Deleting a missing key is allowed; it just returns true and changes nothing.'}},

/* ---------- Built-ins and errors ---------- */
{id:'W4-N21',from:'new',sec:4,kind:'fill',form:'Generated: near-miss methods',src:'book activity 4.11.4',ansFrom:'ours',
 prompt:'<p><code>let s = "As you wish.";</code> What does each call return?</p>',
 parts:[{label:'s.substr(3, 3)',sel:['yo','you wish.','you','s y'],a:2},{label:'s.substring(3, 6)',sel:['you wi','you','yo','you w'],a:1},{label:'s.substring(3)',sel:['you','s you wish.','you wish.',' you wish.'],a:2}],
 why:'substr takes a start and a length: 3 characters from index 3 is "you". substring takes a start and an end that is not included: indexes 3, 4, 5 are "you". With one argument it runs to the end: "you wish.".'},

{id:'W4-N22',from:'new',sec:4,kind:'fill',form:'Generated: output prediction',src:'book activities 4.12.2 and 4.12.3',ansFrom:'ours',imp:1,keyWhy:'Date months start at 0 and overflow rolls over; getDay is the weekday.',
 prompt:'<p>What does each line print? (January 30, 2016 was a Saturday.)</p>'+ch4_q(['console.log(new Date(2017, 12, 25).toDateString());','let d = new Date(2016, 0, 30);','console.log(d.getDay());','console.log(d.getDate());']),
 parts:[{label:'Line 1',sel:['Mon Dec 25 2017','Wed Jan 25 2017','Invalid Date','Thu Jan 25 2018'],a:3},{label:'Line 3',sel:['0','5','6','30'],a:2},{label:'Line 4',sel:['6','29','30','31'],a:2}],
 why:'Months run 0 to 11, so month 12 rolls over into January of the next year: Thu Jan 25 2018. getDay is the weekday (Saturday is 6); getDate is the day of the month (30).'},

{id:'W4-N23',from:'new',sec:4,kind:'mcq',form:'Generated: output prediction',src:'book activity 4.13.4',ansFrom:'ours',
 prompt:'<p>Which values can <code>n</code> take?</p>'+ch4_q(['let n = Math.floor(Math.random() * 10) + 2;']),
 o:['Every whole number from 2 to 11','Every whole number from 2 to 12','Every whole number from 0 to 9','Every whole number from 3 to 12'],a:0,
 why:'Math.random() is at least 0 and below 1, so times 10 is below 10, and floor gives 0 to 9. Adding 2 gives 2 to 11.',
 whyNot:{1:'random() never reaches 1, so floor never gives 10.',2:'That is before the + 2.',3:'floor can give 0, so the smallest value is 2.'}},

{id:'W4-N24',from:'new',sec:4,kind:'order',form:'Generated: ordering',src:'book figure 4.14.3',ansFrom:'ours',imp:1,keyWhy:'throw skips the rest of try; finally always runs, even when catch throws.',
 prompt:'<p>Put the console output in order. The last item is how the program ends.</p>'+ch4_q(['function test() {','   try {','      console.log("try");','      throw "crash!!!";','   }','   catch (exception) {','      console.log("catch");','      throw "oops!!!";','   }','   finally {','      console.log("finally");','   }','   console.log("after");','}','test();','console.log("done");']),
 items:['try','catch','finally','Uncaught oops!!! (the program stops: after and done never print)'],
 why:'try prints, then throws; catch prints and throws again; finally runs anyway; the new exception is not caught, so the program stops before "after" and "done".'},

{id:'W4-N25',from:'new',sec:4,kind:'mcq',form:'Generated: output prediction',src:'book activity 4.14.5',ansFrom:'ours',
 prompt:'<p>What is printed?</p>'+ch4_q(['function displayValues(tax, total) {','   try {','      console.log(tax.toFixed(1) + "%");','      console.log("$" + total.toFixed(2));','   }','   catch (ex) {','      console.log("error");','   }','   finally {','      console.log("********");','   }','}','displayValues(2.89, "hot dog");']),
 o:['<code>2.9%</code>, <code>error</code>, <code>********</code>','<code>error</code>, <code>********</code>','<code>2.9%</code>, <code>$hot dog</code>, <code>********</code>','<code>2.89%</code>, <code>error</code>, <code>********</code>'],a:0,
 why:'2.89 is a number, so the first line prints 2.9%. "hot dog" is a string with no toFixed, so the second line throws; catch prints error and finally prints the stars.',
 whyNot:{1:'The first line runs before anything is thrown.',2:'Strings have no toFixed method; the call throws a TypeError.',3:'toFixed(1) rounds to one decimal: 2.9.'}},

/* ---------- written items ---------- */
{id:'W4-W1',from:'new',sec:3,kind:'fixit',form:'Generated: find and fix',src:'book figure 4.8 looping (no let) and challenge activity 4.14.1 (string scores)',ansFrom:'ours',
 prompt:'<p>This loop should print <code>Average = 84.75</code>, but it prints a huge number, and it also creates a global variable by accident. Find the two lines and fix them.</p>'+ch4_q(['1  let scores = ["90", "85", "71", "93"];','2  let sum = 0;','3  for (i = 0; i < scores.length; i++) {','4     sum += scores[i];','5  }','6  console.log("Average = " + sum / scores.length);']),
 fx:[{label:'The wrong number',lines:[4],issue:'scores[i] is a string, so += joins text instead of adding',fix:'sum += parseInt(scores[i]);',points:['The scores are strings, so + joins them into "090857193"','Convert each score with parseInt (or parseFloat / Number) before adding']},
     {label:'The global variable',lines:[3],issue:'i is never declared, so assigning it creates a global',fix:'for (let i = 0; i < scores.length; i++) {',points:['i is used without let, which silently creates a global variable','Declare the counter: for (let i = 0; ...)']}],
 why:'Line 4: 0 + "90" joins to "090", and the text "090857193" / 4 is 22714298.25; parseInt makes each score a number, giving 84.75. Line 3: without let, i becomes a global variable that outlives the loop.'},

{id:'W4-W2',from:'new',sec:4,kind:'written',form:'Generated: code writing',src:'book challenge activity 4.14.1 (wrap findAverage in try-catch)',ansFrom:'ours',code:true,
 prompt:'<p><code>findAverage(scores)</code> is the finished helper: it throws a TypeError, RangeError or Error for bad input. Write the code that calls it on <code>scores</code> so that</p><ul><li><code>[90, 85, 71, 93]</code> prints <code>Average = 84.75</code> then <code>done</code>;</li><li><code>[60, "cat", 70]</code> prints <code>TypeError: Score \'cat\' is not an integer.</code> then <code>done</code>.</li></ul>',
 model:'<pre class="code">try {\n   console.log("Average = " + findAverage(scores));\n}\ncatch (ex) {\n   console.log(ex.name + ": " + ex.message);\n}\nfinally {\n   console.log("done");\n}</pre>',
 points:['The findAverage call and the "Average = " line are both inside try, so the average line is skipped when it throws','catch (ex) prints ex.name + ": " + ex.message','"done" is printed in finally (or after the whole try statement), so it appears in both cases, after the other line'],
 why:'A throw skips the rest of try and runs catch; finally runs in both cases, after try or catch. Printing done in finally keeps it last whatever happens.'}
);
