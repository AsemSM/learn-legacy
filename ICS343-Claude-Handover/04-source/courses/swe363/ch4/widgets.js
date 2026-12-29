/* SWE 363 Chapter 4: JavaScript. Live panels (web-live, js mode), the operator lab, the truthy bins, memory
   pictures for the step-throughs, and the part map. Every panel opens on the textbook's own example values. */
var ch4_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
var ch4_WL=K.use('web-live');
function ch4_L(){return [].slice.call(arguments).join('\n')}

if(!document.getElementById('ch4-css')){var ch4_st=document.createElement('style');ch4_st.id='ch4-css';ch4_st.textContent=[
'.ch4-parts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:4px 0 2px}',
'.ch4-part{border:1px solid var(--line);border-radius:10px;padding:10px 11px;font:14px/1.4 var(--f-ui);background:var(--card)}',
'.ch4-part b{display:block;font-size:13px;color:var(--muted);font-weight:600;margin-bottom:3px}',
'.ch4-part .ch4-pn{display:block;font-weight:650;color:var(--ink);margin-bottom:6px}',
'.ch4-part .ch4-sym{display:block;margin-top:7px;padding-top:6px;border-top:1px dashed var(--line);color:var(--muted);font-size:13px}',
'.ch4-part.lit{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent);background:var(--accent-soft)}',
'.ch4-part.dim{opacity:.55}',
'@media (max-width:760px){.ch4-parts{grid-template-columns:repeat(2,minmax(0,1fr))}}',
'.ch4-out{margin-top:8px}',
'.ch4-lab .ch4-bar{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;margin-bottom:10px;font:14px var(--f-ui)}',
'.ch4-lab .ch4-bar label{display:flex;gap:6px;align-items:center}',
'.ch4-rows{display:grid;gap:0;font:14px/1.35 var(--f-ui)}',
'.ch4-row{display:grid;grid-template-columns:minmax(0,11.5em) minmax(0,6.5em) minmax(0,1fr);gap:4px 10px;align-items:baseline;padding:4px 2px;border-bottom:1px solid var(--line2)}',
'.ch4-row code{font-size:13.5px;white-space:nowrap}',
'.ch4-row .ch4-res{font:600 13.5px var(--f-mono,monospace)}',
'.ch4-row .ch4-res.t{color:var(--good)}.ch4-row .ch4-res.s{color:var(--accent)}',
'.ch4-row .ch4-why{color:var(--muted);font-size:13px}',
'@media (max-width:560px){.ch4-row{grid-template-columns:minmax(0,1fr) auto}.ch4-row .ch4-why{grid-column:1/-1}}',
'.ch4-bins{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
'.ch4-bin{border:1px solid var(--line);border-radius:10px;padding:8px 10px 10px}',
'.ch4-bin h4{margin:0 0 6px;font:600 13.5px var(--f-ui);color:var(--muted)}',
'.ch4-chips{display:flex;flex-wrap:wrap;gap:6px}',
'.ch4-chip{font:13.5px var(--f-mono,monospace);border:1px solid var(--line);border-radius:6px;padding:2px 7px;background:var(--card)}',
'.ch4-chip.on{border-color:var(--accent);box-shadow:0 0 0 2px var(--accent-soft),inset 0 0 0 1px var(--accent);font-weight:650}',
'.ch4-test{margin-top:10px;font:14px/1.45 var(--f-ui)}',
'.ch4-test label{display:flex;gap:8px;align-items:center;margin-bottom:8px}',
'.ch4-mem{display:block;width:100%;max-width:460px;height:auto;color:var(--ink)}',
'.ch4-mem text{font:13px var(--f-mono,monospace);fill:currentColor}',
'.ch4-mem .lbl{font:12px var(--f-ui);fill:var(--muted)}',
'.ch4-mem rect{fill:none;stroke:currentColor;stroke-width:1.2}',
'.ch4-mem .gone{opacity:.4}',
'.ch4-mem .new rect{stroke:var(--accent);stroke-width:2}',
'.ch4-mem path{fill:none;stroke:currentColor;stroke-width:1.3}',
'.ch4-one{grid-template-columns:minmax(0,22em)!important}.ch4-recap ol{margin:6px 0 0 1.2em;padding:0}.ch4-recap li{margin:6px 0}',
'.ch4-grid td,.ch4-grid th{font-size:14.5px}'
].join('');document.head.appendChild(ch4_st)}

/* ---------- memory picture: variables on the left, arrays/objects on the right, arrows for references ---------- */
function ch4_mem(o){var nl=Math.max.apply(null,o.objs.map(function(x){return [].concat(x.t).length})),bh=nl*18+10,rh=bh+10,top=22,W=460,ox=206,n=Math.max(o.vars.length,o.objs.length),H=top+n*rh+4;
  var s='<svg class="ch4-mem" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+(o.label||'Memory picture')+'"><defs><marker id="ch4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor" stroke="none"/></marker></defs>'+
   '<text x="4" y="13" class="lbl">'+(o.left||'Variables')+'</text><text x="'+ox+'" y="13" class="lbl">'+(o.right||'Objects in memory')+'</text>';
  o.objs.forEach(function(ob,j){var y=top+j*rh;s+='<g class="'+(ob.cls||'')+'"><rect x="'+ox+'" y="'+y+'" width="'+(W-ox-2)+'" height="'+bh+'" rx="5"/>'+[].concat(ob.t).map(function(t,q){return '<text x="'+(ox+9)+'" y="'+(y+19+q*18)+'">'+ch4_esc(t)+'</text>'}).join('')+'</g>'});
  o.vars.forEach(function(v,k){var y=top+k*rh,cy=y+bh/2;s+='<g class="'+(v.cls||'')+'"><text x="118" y="'+(cy+5)+'" text-anchor="end">'+v.n+'</text><rect x="124" y="'+(cy-12)+'" width="36" height="24" rx="4"/>';
    if(v.to!=null){var ty=top+v.to*rh+bh/2;s+='<circle cx="142" cy="'+cy+'" r="3" fill="currentColor"/><path d="M145 '+cy+'C176 '+cy+' 174 '+ty+' '+(ox-2)+' '+ty+'" marker-end="url(#ch4-ah)"/>'}
    else s+='<text x="142" y="'+(cy+5)+'" text-anchor="middle">'+v.v+'</text>';s+='</g>'});
  return s+'</svg>'}

/* ---------- code shown in the live panels (the textbook's examples) ---------- */
var ch4_OPENER=ch4_L(
'// Returns the average of the scores array.',
'function findAverage(scores) {',
'   let sum = 0;',
'   scores.forEach(function(score) {',
'      sum += score;',
'   });',
'   return sum / scores.length;',
'}',
'// The scores were typed into a form.',
'console.log("Average = " + findAverage(["90", "85", "71", "93"]));',
'console.log("Average = " + findAverage([60, "cat", 70]));',
'console.log("Average = " + findAverage([]));');
var ch4_PLUS=ch4_L(
'console.log("3" + 5 * 2);',
'console.log(1 + 2 + "3");',
'console.log("1" + 2 + 3);',
'console.log("5" - 2);',
'console.log("3" - "1" + "2");',
'console.log(10 + "ten");');
var ch4_PARSE=ch4_L(
'console.log(parseInt("5.123"));',
'console.log(parseFloat("3.2 C") + parseInt("   1.7"));',
'console.log(3 + parseInt("pig"));',
'console.log(isNaN("dog"), isNaN("123"));',
'console.log(NaN === NaN);',
'',
'let age = "21";   // prompt() returns text',
'console.log(age + 1);',
'console.log(age - 1);',
'console.log(parseInt(age) + 1);');
var ch4_STRCMP=ch4_L(
'console.log(2 < "12");          // number and string',
'console.log("2" < "12");        // two strings',
'console.log("10" < "9");',
'console.log("good" > "bad");',
'console.log("charge" <= "chance");',
'console.log("abc" > "ABC");',
'console.log("Zebra" < "apple");');
var ch4_BRANCH=ch4_L(
'let score = 95;',
'let grade;',
'if (score >= 90) {',
'   grade = "A";',
'}',
'else if (score >= 80) {',
'   grade = "B";',
'}',
'else if (score >= 70) {',
'   grade = "C";',
'}',
'else if (score >= 60) {',
'   grade = "D";',
'}',
'else {',
'   grade = "F";',
'}',
'console.log(grade);');
var ch4_BRANCH_BAD=ch4_BRANCH.replace('score >= 90','score >= 6X').replace('score >= 60','score >= 90').replace('score >= 6X','score >= 60').replace('grade = "A"','grade = "X"').replace('grade = "D"','grade = "A"').replace('grade = "X"','grade = "D"');
var ch4_SWITCH=ch4_L(
'let size = "5";   // text from a form field',
'let price;',
'switch (size) {',
'   case 5:',
'      price = 1.50;',
'      break;',
'   case 10:',
'      price = 2.50;',
'      break;',
'   default:',
'      price = 0;',
'}',
'console.log("Price: " + price);');
var ch4_CALL=ch4_L(
'function sayHello(name, greeting) {',
'   console.log(greeting + ", " + name + "!");',
'}',
'sayHello("Maria");',
'sayHello("Maria", "Hi", "extra");',
'',
'function greet(name, greeting = "Hello") {',
'   console.log(greeting + ", " + name);',
'}',
'greet("Sam");',
'greet("Juan", "Hola");',
'',
'console.log(sayHello("Sam", "Hello"));');
var ch4_FORMS=ch4_L(
'console.log(findLargest(5, 3));',
'',
'function findLargest(x, y) {',
'   if (x > y) {',
'      return x;',
'   }',
'   return y;',
'}');
var ch4_FORMS_EXPR=ch4_L(
'console.log(findLargest(5, 3));',
'',
'let findLargest = function(x, y) {',
'   if (x > y) {',
'      return x;',
'   }',
'   return y;',
'};');
var ch4_ARR=ch4_L(
'let examScores = [79, 85, 60, 93];',
'console.log(examScores.length);',
'console.log(examScores[0] + examScores[3]);',
'console.log(examScores[examScores.length - 1]);',
'console.log(examScores[4]);',
'console.log(examScores[-1]);',
'',
'let names = ["Sue", "Bob"];',
'names[5] = "Ali";',
'console.log(names.length);',
'console.log("names: " + names);');
var ch4_SPLICE=ch4_L(
'let nums = [2, 4, 6];',
'console.log(nums.push(8));      // adds at the end',
'console.log(nums.pop());        // removes the last',
'console.log(nums.unshift(0));   // adds at the front',
'console.log(nums.shift());      // removes the first',
'',
'nums = [2, 4, 6, 8, 10];',
'nums.splice(3);                 // remove from index 3 on',
'nums.splice(0, 2);              // remove 2 from index 0',
'nums.splice(0, 0, 3, 5);        // insert 3, 5 at index 0',
'nums.splice(2, 0, 7, 9, 11);    // insert at index 2',
'console.log("nums: " + nums);');
var ch4_LOOP=ch4_L(
'let autos = ["Chevrolet", "Dodge", "Ford", "Ram"];',
'',
'for (let i = autos.length - 1; i >= 0; i--) {',
'   console.log(i + " " + autos[i]);',
'}',
'for (let auto of autos) {',
'   console.log(auto);',
'}',
'autos.forEach(function(item, index) {',
'   if (index % 3 == 0) {',
'      console.log(item);',
'   }',
'});',
'for (let i in autos) {',
'   console.log(typeof i);',
'}');
var ch4_BONUS=ch4_L(
'function findAverage(numbers) {',
'   let sum = 0;',
'   for (let i = 0; i < numbers.length; i++) {',
'      sum += numbers[i];',
'   }',
'   return sum / numbers.length;',
'}',
'function giveBonus(scores, bonus) {',
'   for (let i = 0; i < scores.length; i++) {',
'      scores[i] += bonus;',
'   }',
'}',
'let examScores = [79, 85, 60, 93];',
'console.log("Average is " + findAverage(examScores));',
'giveBonus(examScores, 5);',
'console.log("New average is " + findAverage(examScores));');
var ch4_SORT=ch4_L(
'let scores = [90, 4, 21, 34];',
'scores.sort();',
'console.log("sort(): " + scores);',
'',
'scores.sort(function(a, b) { return a - b; });',
'console.log("a - b: " + scores);',
'',
'scores.sort((a, b) => b - a);',
'console.log("b - a: " + scores);',
'',
'console.log(scores.indexOf(21), scores.indexOf("21"));');
var ch4_NEW=ch4_L(
'let a = [3, 1, 2];',
'let r = a.push(4);',
'console.log("returns:", r);',
'console.log("a is now:", a);');
var ch4_NEWV=[['push(4)','a.push(4)'],['pop()','a.pop()'],['shift()','a.shift()'],['unshift(0)','a.unshift(0)'],['splice(0, 1)','a.splice(0, 1)'],['sort()','a.sort()'],['reverse()','a.reverse()'],
  ['map(x => x * 2)','a.map(x => x * 2)'],['map(x => { x * 2 })','a.map(x => { x * 2 })'],['filter(x => x > 1)','a.filter(x => x > 1)'],['find(x => x > 1)','a.find(x => x > 1)'],['some(x => x > 2)','a.some(x => x > 2)'],
  ['slice(1)','a.slice(1)'],['concat([4])','a.concat([4])'],['forEach(...)','a.forEach(x => x * 2)']];
var ch4_OBJ=ch4_L(
'let book = {',
'   title: "Outliers",',
'   published: 2011,',
'   author: { firstName: "Malcolm", lastName: "Gladwell" }',
'};',
'book.isbn = "1591846013";       // adds a property',
'book.Published = 2014;          // adds ANOTHER property',
'console.log(book.published, book.Published);',
'',
'let key = "title";',
'console.log(book[key], book.key);',
'console.log(book.subtitle);',
'console.log(book.editor.lastName);');
var ch4_GETTER=ch4_L(
'let game = {',
'   firstOpponent: "Serena Williams",',
'   firstOpponentScore: 2,',
'   secondOpponent: "Garbine Muguruza",',
'   secondOpponentScore: 0,',
'   date: "",',
'   get winner() {',
'      if (this.firstOpponentScore > this.secondOpponentScore) {',
'         return this.firstOpponent;',
'      }',
'      return this.secondOpponent;',
'   },',
'   set matchDate(value) {',
'      this.date = value;',
'   }',
'};',
'console.log(game.winner);');
var ch4_MOVIE=ch4_L(
'function changeMovie(movie) {',
'   movie.title = "The Avengers";',
'   movie.released = 2012;',
'   movie = {',
'      title: "Avengers: Endgame",',
'      released: 2019',
'   };',
'}',
'let avengersMovie = {',
'   title: "Avengers: Infinity War",',
'   released: 2018',
'};',
'changeMovie(avengersMovie);',
'console.log(avengersMovie.title);',
'console.log(avengersMovie.released);');
var ch4_OMAP=ch4_L(
'let students = {',
'   123: { name: "Tiara",  gpa: 3.3 },',
'   444: { name: "Lee",    gpa: 2.0 },',
'   987: { name: "Braden", gpa: 3.1 }',
'};',
'for (let id in students) {',
'   console.log(id + " " + students[id].name);',
'}',
'delete students["Braden"];         // no key "Braden"',
'console.log(Object.keys(students).length);',
'delete students[444];',
'console.log(444 in students, "123" in students);',
'console.log(students[987] === students["987"]);');
var ch4_MAP=ch4_L(
'let stateCapitals = new Map();',
'stateCapitals.set("AR", "Little Rock");',
'stateCapitals.set("CO", "Denver");',
'stateCapitals["TX"] = "Austin";',
'',
'console.log(stateCapitals.size);',
'console.log(stateCapitals.get("TX"));',
'console.log(stateCapitals.has("TX"));',
'for (let [state, capital] of stateCapitals) {',
'   console.log(state + " is " + capital);',
'}');
var ch4_STR=ch4_L(
'let s = "I am Spartacus!";',
'console.log(s.length, s.charAt(2), s[2]);',
'console.log(s.indexOf("part"), s.indexOf("I am!"));',
'console.log(s.lastIndexOf("a"));',
'console.log(s.charAt(40) === "", s[40]);',
'',
's.replace("am", "was");             // result thrown away',
's.toUpperCase();',
'console.log(s);',
'',
'let t = s.replace("spart", "mart"); // case-sensitive',
'console.log(t);',
'console.log("a-b-a".replace("a", "x"));');
var ch4_PIECES=ch4_L(
'let s = "As you wish.";',
'console.log(s.substr(3, 3));       // start, length',
'console.log(s.substring(3, 6));    // start, end (excluded)',
'console.log(s.substring(3));',
'console.log(s.split(" "));',
'',
'let greeting = " Welcome Home! ";',
'console.log("[" + greeting.trim() + "]");',
'console.log("[" + greeting.substr(9, 4) + "]");',
'',
'let x = 2, y = 3;',
'console.log(`${x} * ${y} = ${x * y}`);',
'console.log("${x} * ${y}");');
var ch4_DATE=ch4_L(
'let due = new Date(2017, 12, 25);',
'console.log(due.toDateString());',
'',
'let d = new Date(2016, 0, 30);',
'console.log(d.getDate(), d.getDay(), d.getMonth());',
'd.setMonth(3);',
'console.log(d.toDateString());');
var ch4_MATH=ch4_L(
'console.log(Math.round(12.6) + Math.floor(3.7));',
'console.log(Math.max(9, 14, -26), Math.min(9, 14, -26));',
'console.log(Math.round(2.5), Math.round(-2.5));',
'console.log(Math.floor(-2.1), Math.ceil(-2.9));',
'',
'// a whole number from 1 to 10',
'let roll = Math.floor(Math.random() * (10 - 1 + 1)) + 1;',
'console.log(roll);',
'',
'console.log((5.44).toFixed(1), (123).toFixed(2));',
'console.log(typeof (5.44).toFixed(1));');
var ch4_THROW=ch4_L(
'function findAverage(scores) {',
'   if (!Array.isArray(scores)) {',
'      throw new TypeError("Must supply an array.");',
'   }',
'   if (scores.length === 0) {',
'      throw new Error("Must supply at least one score.");',
'   }',
'   let sum = 0;',
'   scores.forEach(function(score) {',
'      if (!Number.isInteger(score)) {',
'         throw new TypeError("Score \'" + score + "\' is not an integer.");',
'      }',
'      if (score < 0) {',
'         throw new RangeError("Negative score encountered.");',
'      }',
'      sum += score;',
'   });',
'   return sum / scores.length;',
'}',
'try {',
'   let ave = findAverage([50, "cow"]);',
'   console.log("Average = " + ave);',
'}',
'catch (ex) {',
'   console.log(ex.name + ": " + ex.message);',
'}',
'console.log("Done");');
var ch4_TEST=ch4_L(
'function test() {',
'   try {',
'      console.log("try");',
'      throw "crash!!!";',
'      console.log("after throw");',
'   }',
'   catch (exception) {',
'      console.log("catch");',
'   }',
'   finally {',
'      console.log("finally");',
'   }',
'   console.log("after");',
'}',
'test();',
'console.log("done");');
var ch4_DISPLAY=ch4_L(
'function displayValues(tax, total) {',
'   try {',
'      console.log(tax.toFixed(1) + "%");',
'      console.log("$" + total.toFixed(2));',
'   }',
'   catch (ex) {',
'      console.log("error");',
'   }',
'   finally {',
'      console.log("********");',
'   }',
'}',
'displayValues("5.44", 123);');
var ch4_BOOK=ch4_L(
'// gradebook.js: Professor X\'s grade helper, finished',
'function findAverage(scores) {',
'   if (!Array.isArray(scores)) {',
'      throw new TypeError("Must supply an array.");',
'   }',
'   if (scores.length === 0) {',
'      throw new Error("Must supply at least one score.");',
'   }',
'   let sum = 0;',
'   scores.forEach(function(score) {',
'      if (!Number.isInteger(score)) {',
'         throw new TypeError("Score \'" + score + "\' is not an integer.");',
'      }',
'      if (score < 0) {',
'         throw new RangeError("Negative score encountered.");',
'      }',
'      sum += score;',
'   });',
'   return sum / scores.length;',
'}',
'',
'function letterGrade(score) {',
'   if (score >= 90) return "A";',
'   else if (score >= 80) return "B";',
'   else if (score >= 70) return "C";',
'   else if (score >= 60) return "D";',
'   return "F";',
'}',
'',
'let students = new Map([',
'   [123, { name: "Tiara",  scores: ["90", "85", "71", "93"].map(s => parseInt(s)) }],',
'   [444, { name: "Lee",    scores: [] }],',
'   [987, { name: "Braden", scores: [60, "cat", 70] }]',
']);',
'',
'for (let [id, student] of students) {',
'   try {',
'      let ave = findAverage(student.scores);',
'      console.log(`${id} ${student.name}: ${ave.toFixed(1)} ${letterGrade(ave)}`);',
'   }',
'   catch (ex) {',
'      console.log(`${id} ${student.name}: ${ex.name}: ${ex.message}`);',
'   }',
'   finally {',
'      console.log("checked " + student.name.toUpperCase());',
'   }',
'}');

/* memory pictures for the two step-throughs */
var ch4_ARR0='[79, 85, 60, 93]',ch4_ARR1='[84, 90, 65, 98]';
var ch4_BONUS_STEPS=[
 {lines:[13],note:'<code>examScores</code> does not hold the four numbers. It holds a reference: an arrow to one array in memory.',
  state:ch4_mem({label:'examScores points at the array',vars:[{n:'examScores',to:0}],objs:[{t:ch4_ARR0}]})},
 {lines:[8,15],note:'The call copies the arrow, not the array. Now <code>scores</code> and <code>examScores</code> point at the same array. <code>bonus</code> is a plain number, so it is simply copied.',
  state:ch4_mem({label:'scores and examScores point at one array',vars:[{n:'examScores',to:0},{n:'scores',to:0},{n:'bonus',v:'5'}],objs:[{t:ch4_ARR0}]})},
 {lines:[9,10,11],note:'<code>scores[i] += bonus</code> follows the arrow and changes the one array. There is no second copy that could stay the same.',
  state:ch4_mem({label:'the shared array is changed',vars:[{n:'examScores',to:0},{n:'scores',to:0},{n:'bonus',v:'5'}],objs:[{t:ch4_ARR1,cls:'new'}]})},
 {lines:[16],note:'<code>giveBonus</code> has ended and <code>scores</code> is gone, but the change stays: the caller\'s average is now 84.25.',
  state:ch4_mem({label:'examScores still points at the changed array',vars:[{n:'examScores',to:0}],objs:[{t:ch4_ARR1}]})}];
var ch4_M0=['title: "Avengers: Infinity War"','released: 2018'],ch4_M1=['title: "The Avengers"','released: 2012'],ch4_M2=['title: "Avengers: Endgame"','released: 2019'];
var ch4_MOVIE_STEPS=[
 {lines:[13,1],note:'The call copies the reference: <code>movie</code> and <code>avengersMovie</code> point at one object.',
  state:ch4_mem({label:'two names, one object',vars:[{n:'avengersMovie',to:0},{n:'movie',to:0}],objs:[{t:ch4_M0}]})},
 {lines:[2,3],note:'Changing a <b>property</b> through <code>movie</code> changes the shared object. The caller sees "The Avengers" and 2012.',
  state:ch4_mem({label:'the shared object is changed',vars:[{n:'avengersMovie',to:0},{n:'movie',to:0}],objs:[{t:ch4_M1,cls:'new'}]})},
 {lines:[4,5,6,7],note:'Assigning <code>movie</code> itself only moves <code>movie</code>\'s arrow to a brand-new object. <code>avengersMovie</code> keeps pointing at the old one.',
  state:ch4_mem({label:'movie now points at a new object',vars:[{n:'avengersMovie',to:0},{n:'movie',to:1}],objs:[{t:ch4_M1},{t:ch4_M2,cls:'new'}]})},
 {lines:[14,15],note:'The function ends; the new object is unreachable and is thrown away. The caller prints The Avengers and 2012.',
  state:ch4_mem({label:'only the changed object remains',vars:[{n:'avengersMovie',to:0}],objs:[{t:ch4_M1},{t:ch4_M2,cls:'gone'}]})}];

/* ---------- the operator lab: one operator, one right-hand value, every left-hand value ---------- */
var ch4_VALS=[['3',3],['"3"','3'],['"three"','three'],['0',0],['""',''],['null',null],['undefined',undefined],['true',true]];
var ch4_OPS={'==':function(a,b){return a==b},'===':function(a,b){return a===b},'+':function(a,b){return a+b},'-':function(a,b){return a-b},'<':function(a,b){return a<b}};
function ch4_fmt(v){return typeof v==='string'?JSON.stringify(v):String(v)}
function ch4_numLbl(v,lbl){var n=Number(v);return typeof v==='number'?'':lbl+' becomes '+String(n)}
function ch4_why(op,A,B){var a=A[1],b=B[1],ta=a===null?'null':typeof a,tb=b===null?'null':typeof b;
  function conv(){var p=[ch4_numLbl(a,A[0]),ch4_numLbl(b,B[0])].filter(Boolean);return p.length?p.join(', '):'both are numbers'}
  if(op==='+'){if(ta==='string'||tb==='string')return 'a string is involved, so both are joined as text';return 'no string, so numbers are added: '+conv()}
  if(op==='-')return 'minus always converts to numbers: '+conv();
  if(op==='===')return ta===tb?'same type, so the values are compared':'different types, so false without converting';
  if(op==='<'){if(ta==='string'&&tb==='string')return 'two strings: compared character by character';return 'converted to numbers: '+conv()}
  if(ta===tb)return 'same type, so compared like ===';
  if((a==null)&&(b==null))return 'null and undefined are equal to each other';
  if(a==null||b==null)return 'null and undefined equal only each other';
  return 'different types, so converted to numbers: '+conv()}
function ch4_lab(){var host=document.getElementById('ch4-lab');if(!host)return;
  var f=FIGK.figure(host,{html:'<div class="ch4-lab"><div class="ch4-bar"><label>Operator <select class="in" data-k="op">'+Object.keys(ch4_OPS).map(function(o){return '<option>'+o+'</option>'}).join('')+'</select></label>'+
    '<label>Right-hand value <select class="in" data-k="b">'+ch4_VALS.map(function(v,k){return '<option value="'+k+'">'+ch4_esc(v[0])+'</option>'}).join('')+'</select></label></div><div class="ch4-rows" aria-live="polite"></div></div>',
    caption:'Each row is real JavaScript, evaluated as you watch. Start on <code>==</code> with <code>"3"</code>, then try <code>===</code>, <code>+</code> and <code>-</code>.'});
  var op=host.querySelector('[data-k=op]'),bs=host.querySelector('[data-k=b]'),rows=host.querySelector('.ch4-rows');
  op.value='==';bs.value='1';
  function draw(){var o=op.value,B=ch4_VALS[+bs.value];
    rows.innerHTML=ch4_VALS.map(function(A){var r=ch4_OPS[o](A[1],B[1]),c=r===true?' t':typeof r==='string'?' s':'';
      return '<div class="ch4-row"><code>'+ch4_esc(A[0]+' '+o+' '+B[0])+'</code><span class="ch4-res'+c+'">'+ch4_esc(ch4_fmt(r))+'</span><span class="ch4-why">'+ch4_esc(ch4_why(o,A,B))+'</span></div>'}).join('')}
  op.onchange=draw;bs.onchange=draw;draw()}

/* ---------- truthy bins: every value already sorted; the select tests one value in an if ---------- */
var ch4_TV=[['0',0],['""',''],['NaN',NaN],['undefined',undefined],['null',null],['false',false],['"false"','false'],['" "',' '],['"0"','0'],['[]',[]],['{}',{}],['-1',-1]];
var ch4_TWHY={'0':'zero is one of the falsy values','""':'the empty string is falsy','NaN':'NaN is falsy','undefined':'undefined is falsy','null':'null is falsy','false':'false is false',
  '"false"':'a non-empty string is truthy, whatever its letters say','" "':'a space is a character, so the string is not empty','"0"':'a non-empty string, even if it looks like 0','[]':'every array is an object, and every object is truthy, even an empty one','{}':'every object is truthy, even an empty one','-1':'any number other than 0 and NaN is truthy'};
function ch4_truthy(){var host=document.getElementById('ch4-truthy');if(!host)return;
  function chips(t){return ch4_TV.map(function(v,k){return !!v[1]===t?'<code class="ch4-chip" data-k="'+k+'">'+ch4_esc(v[0])+'</code>':''}).join('')}
  FIGK.figure(host,{html:'<div class="ch4-bins"><div class="ch4-bin"><h4>if (value) skips the block</h4><div class="ch4-chips">'+chips(false)+'</div></div>'+
    '<div class="ch4-bin"><h4>if (value) runs the block</h4><div class="ch4-chips">'+chips(true)+'</div></div></div>'+
    '<div class="ch4-test"><label>Value in the if <select class="in">'+ch4_TV.map(function(v,k){return '<option value="'+k+'">'+ch4_esc(v[0])+'</option>'}).join('')+'</select></label><div class="ch4-res-t" aria-live="polite"></div></div>',
    caption:'Each value is sorted by what a real <code>if</code> does with it.'});
  var sel=host.querySelector('select'),out=host.querySelector('.ch4-res-t');sel.value='6';
  function draw(){var k=+sel.value,v=ch4_TV[k];[].forEach.call(host.querySelectorAll('.ch4-chip'),function(c){c.classList.toggle('on',+c.dataset.k===k)});
    out.innerHTML='<pre class="code">'+ch4_esc('if ('+v[0]+') {\n   console.log("runs");\n}')+'</pre><p>'+(v[1]?'Prints <b>runs</b>: ':'Prints nothing: ')+ch4_TWHY[v[0]]+'.</p>';if(typeof typeset==='function')typeset(out)}
  sel.onchange=draw;draw()}

/* ---------- hooks ---------- */
function ch4_p(id,o){return ch4_WL.panel(id,Object.assign({mode:'js'},o))}
Object.assign(AFTER,{
 ch4_opener:function(){ch4_p('ch4-opener',{files:{'gradebook.js':ch4_OPENER},lines:[10],
   /* wrong choices: 84.75 = treats the text as numbers; 090857193 = sees the joining but thinks / cannot touch text, so the sum stays joined;
      NaN = thinks dividing text always fails. Right: "090857193" / 4 converts back to a number. */
   guess:{prompt:'The first call gets the four scores as text. What does its line print?',choices:['<code>Average = 84.75</code>','<code>Average = 090857193</code>','<code>Average = 22714298.25</code>','<code>Average = NaN</code>']}})},
 ch4_plus:function(){ch4_p('ch4-plus',{files:{'script.js':ch4_PLUS},editable:true,
   /* wrong choices: 70, 33, 123 = runs line 1 left to right ("3" + 5 = "35", then * 2 = 70) instead of * first;
      310, 123, 123 = joins every + once a string is anywhere in the line; 310, 33, 15 = adds the numbers 2 + 3 first, then joins. */
   guess:{prompt:'What do the first three lines print?',choices:['<code>70</code>, <code>33</code>, <code>123</code>','<code>310</code>, <code>33</code>, <code>123</code>','<code>310</code>, <code>123</code>, <code>123</code>','<code>310</code>, <code>33</code>, <code>15</code>']}})},
 ch4_parse:function(){ch4_p('ch4-parse',{files:{'script.js':ch4_PARSE},editable:true})},
 ch4_lab:ch4_lab,
 ch4_strcmp:function(){ch4_p('ch4-strcmp',{files:{'script.js':ch4_STRCMP},editable:true})},
 ch4_truthy:ch4_truthy,
 ch4_branch:function(){ch4_p('ch4-branch',{files:{'grade.js':ch4_BRANCH},variantLabel:'Order of tests',
   variants:[{label:'>= 90 tested first'},{label:'>= 60 tested first',files:{'grade.js':ch4_BRANCH_BAD},lines:[3],note:'95 passes the very first test, <code>score &gt;= 60</code>, so the chain stops there and prints D. The later branches are never checked.'}]})},
 ch4_switch:function(){ch4_p('ch4-switch',{files:{'size.js':ch4_SWITCH},
   /* wrong choices: 1.5 = thinks switch compares loosely, like ==; undefined = thinks no matching case leaves price unset (misses default);
      1.50 = loose match plus thinks the literal 1.50 prints its trailing zero. */
   guess:{prompt:'<code>size</code> is the string <code>"5"</code>. What is printed?',choices:['<code>Price: 1.5</code>','<code>Price: undefined</code>','<code>Price: 0</code>','<code>Price: 1.50</code>']},
   variantLabel:'Value of size',variants:[{label:'"5" (text from a form)'},{label:'5 (a number)',files:{'size.js':ch4_SWITCH.replace('let size = "5";   // text from a form field','let size = 5;')}},
     {label:'5, without the first break',files:{'size.js':ch4_SWITCH.replace('let size = "5";   // text from a form field','let size = 5;').replace('      price = 1.50;\n      break;\n','      price = 1.50;\n')},note:'Without <code>break</code>, case 5 falls into case 10\'s statements even though 5 is not 10: price ends as 2.5.'}]})},
 ch4_call:function(){ch4_p('ch4-call',{files:{'script.js':ch4_CALL},editable:true})},
 ch4_forms:function(){ch4_p('ch4-forms',{files:{'script.js':ch4_FORMS},variantLabel:'Written as',lines:[1],
   variants:[{label:'declaration, called above it'},
    {label:'expression in let, called above it',files:{'script.js':ch4_FORMS_EXPR},lines:[1,3],note:'A function expression exists only from its line on. Calling it earlier is a ReferenceError, and the program stops.'},
    {label:'expression, called below it',files:{'script.js':ch4_FORMS_EXPR.replace('console.log(findLargest(5, 3));\n\n','')+'\nconsole.log(findLargest(5, 3));'},lines:[8]},
    {label:'arrow, one expression',files:{'script.js':'let findLargest = (x, y) => x > y ? x : y;\nconsole.log(findLargest(5, 3));\n\nlet square = x => x * x;\nconsole.log(square(3));'},lines:[1,4]},
    {label:'arrow with braces, no return',files:{'script.js':'let findLargest = (x, y) => { x > y ? x : y };\nconsole.log(findLargest(5, 3));\n\nlet square = x => { x * x };\nconsole.log(square(3));'},lines:[1,4],note:'With braces the arrow has a normal body, and a body without <code>return</code> returns <code>undefined</code>.'},
    {label:'function stored, not called',files:{'script.js':'function square(x) {\n   return x * x;\n}\nlet result = square;\nconsole.log(typeof result);\nconsole.log(result(3));'},lines:[4],note:'Without parentheses, <code>square</code> is the function itself; <code>result</code> becomes a second name for it.'}]})},
 ch4_arrays:function(){ch4_p('ch4-arrays',{files:{'script.js':ch4_ARR},editable:true})},
 ch4_splice:function(){ch4_p('ch4-splice',{files:{'script.js':ch4_SPLICE},
   steps:[{lines:[2,3],note:'<code>push</code> returns the new length (4); <code>pop</code> returns the element it removed (8).',state:{nums:'[2, 4, 6]'}},
     {lines:[4,5],note:'<code>unshift</code> returns the new length (4); <code>shift</code> returns the removed first element (0).',state:{nums:'[2, 4, 6]'}},
     {lines:[8],note:'<code>splice(3)</code>: no count, so everything from index 3 is removed.',state:{nums:'[2, 4, 6]',removed:'[8, 10]'}},
     {lines:[9],note:'<code>splice(0, 2)</code> removes two elements starting at index 0.',state:{nums:'[6]',removed:'[2, 4]'}},
     {lines:[10],note:'A count of 0 removes nothing; the items after it are inserted at index 0.',state:{nums:'[3, 5, 6]',removed:'[]'}},
     {lines:[11],note:'Insert 7, 9, 11 at index 2, before the 6.',state:{nums:'[3, 5, 7, 9, 11, 6]',removed:'[]'}}]})},
 ch4_loop:function(){ch4_p('ch4-loop',{files:{'script.js':ch4_LOOP},editable:true})},
 ch4_bonus:function(){ch4_p('ch4-bonus',{files:{'scores.js':ch4_BONUS},steps:ch4_BONUS_STEPS})},
 ch4_sort:function(){ch4_p('ch4-sort',{files:{'script.js':ch4_SORT},
   /* wrong choices: 4,21,34,90 = thinks sort() compares numbers as numbers; 90,4,21,34 = thinks sort() returns a sorted copy and leaves scores alone;
      TypeError = half-remembers "numbers need a compare function" as a requirement. Right: default sort compares the values as text. */
   guess:{prompt:'What does the first <code>console.log</code> print?',choices:['<code>sort(): 4,21,34,90</code>','<code>sort(): 90,4,21,34</code>','a <code>TypeError</code>: sort() needs a compare function','<code>sort(): 21,34,4,90</code>'],line:1}})},
 ch4_new:function(){ch4_p('ch4-new',{files:{'script.js':ch4_NEW},lines:[2],variantLabel:'Call',
   variants:ch4_NEWV.map(function(v,k){return k?{label:v[0],files:{'script.js':ch4_NEW.replace('a.push(4)',v[1])},lines:[2]}:{label:v[0]}})})},
 ch4_objects:function(){ch4_p('ch4-objects',{files:{'book.js':ch4_OBJ},editable:true})},
 ch4_getter:function(){var last='console.log(game.winner);';ch4_p('ch4-getter',{files:{'game.js':ch4_GETTER},lines:[17],variantLabel:'Last line',
   variants:[{label:'game.winner'},
    {label:'game.winner()',files:{'game.js':ch4_GETTER.replace(last,'console.log(game.winner());')},lines:[17],note:'A getter is read like a property. <code>game.winner</code> is already the string, and a string cannot be called.'},
    {label:'game.winner = "Maria Sharapova"',files:{'game.js':ch4_GETTER.replace(last,'game.winner = "Maria Sharapova";\nconsole.log(game.winner);')},lines:[17,18],note:'There is no setter for <code>winner</code>, so the assignment is silently ignored here. In strict mode (and in ES modules) it throws a TypeError instead.'},
    {label:'game.matchDate = "June 9, 2016"',files:{'game.js':ch4_GETTER.replace(last,'game.matchDate = "June 9, 2016";\nconsole.log("game.date is [" + game.date + "]");')},lines:[17,18]},
    {label:'game.matchDate("June 9, 2016")',files:{'game.js':ch4_GETTER.replace(last,'game.matchDate("June 9, 2016");\nconsole.log("game.date is [" + game.date + "]");')},lines:[17],note:'A setter runs on assignment. Reading <code>game.matchDate</code> gives <code>undefined</code> (there is no getter), and <code>undefined</code> cannot be called.'},
    {label:'setter without this.',files:{'game.js':ch4_GETTER.replace('      this.date = value;','      date = value;').replace(last,'game.matchDate = "June 9, 2016";\nconsole.log("game.date is [" + game.date + "]");')},lines:[14,17,18],note:'Without <code>this.</code>, <code>date</code> is not the property: the value goes to a stray global variable and <code>game.date</code> stays empty.'}]})},
 ch4_movie:function(){ch4_p('ch4-movie',{files:{'movie.js':ch4_MOVIE},steps:ch4_MOVIE_STEPS,
   /* wrong choices: Infinity War = thinks the object is copied into the function, so nothing leaks out;
      Endgame = thinks reassigning the parameter also rebinds the caller's variable. */
   guess:{prompt:'What does the first <code>console.log</code> print?',choices:['<code>Avengers: Infinity War</code>','<code>The Avengers</code>','<code>Avengers: Endgame</code>']}})},
 ch4_omap:function(){ch4_p('ch4-omap',{files:{'students.js':ch4_OMAP},editable:true})},
 ch4_map:function(){ch4_p('ch4-map',{files:{'capitals.js':ch4_MAP},lines:[4],
   /* wrong choices: 3, Austin, true = thinks brackets work like set() on a Map; 3, undefined, false = thinks the bracket key counts
      in size but get() misses it; error at line 4 = expects brackets on a Map to be rejected. */
   guess:{prompt:'Line 4 uses brackets on a Map. What do lines 6 to 8 print?',choices:['<code>3</code>, <code>Austin</code>, <code>true</code>','<code>2</code>, <code>undefined</code>, <code>false</code>','<code>3</code>, <code>undefined</code>, <code>false</code>','an error at line 4']},
   variantLabel:'Line 4',variants:[{label:'stateCapitals["TX"] = "Austin"'},{label:'stateCapitals.set("TX", "Austin")',files:{'capitals.js':ch4_MAP.replace('stateCapitals["TX"] = "Austin";','stateCapitals.set("TX", "Austin");')},lines:[4]}]})},
 ch4_strings:function(){ch4_p('ch4-strings',{files:{'script.js':ch4_STR},editable:true})},
 ch4_pieces:function(){ch4_p('ch4-pieces',{files:{'script.js':ch4_PIECES},editable:true})},
 ch4_dates:function(){ch4_p('ch4-dates',{files:{'due.js':ch4_DATE},editable:true,
   /* wrong choices: Dec 25 2017 = counts months from 1; Jan 25 2017 = knows month 12 wraps to January but forgets the year moves on;
      Invalid Date = thinks a month past 11 is rejected. */
   guess:{prompt:'The homework is due on <code>new Date(2017, 12, 25)</code>. What does line 2 print?',choices:['<code>Mon Dec 25 2017</code>','<code>Wed Jan 25 2017</code>','<code>Thu Jan 25 2018</code>','<code>Invalid Date</code>']}})},
 ch4_math:function(){ch4_p('ch4-math',{files:{'script.js':ch4_MATH},editable:true})},
 ch4_throw:function(){var call='   let ave = findAverage([50, "cow"]);';ch4_p('ch4-throw',{files:{'gradebook.js':ch4_THROW},lines:[21],variantLabel:'Call',
   variants:[{label:'findAverage([50, "cow"])'},
    {label:'findAverage()',files:{'gradebook.js':ch4_THROW.replace(call,'   let ave = findAverage();')},lines:[21]},
    {label:'findAverage([])',files:{'gradebook.js':ch4_THROW.replace(call,'   let ave = findAverage([]);')},lines:[21]},
    {label:'findAverage([5, 2, -4])',files:{'gradebook.js':ch4_THROW.replace(call,'   let ave = findAverage([5, 2, -4]);')},lines:[21]},
    {label:'findAverage([5, "2", -4])',files:{'gradebook.js':ch4_THROW.replace(call,'   let ave = findAverage([5, "2", -4]);')},lines:[21],note:'The checks run element by element, so the string "2" is caught before the -4 is ever reached.'},
    {label:'findAverage([90, 85, 71, 93])',files:{'gradebook.js':ch4_THROW.replace(call,'   let ave = findAverage([90, 85, 71, 93]);')},lines:[21,22],note:'Nothing is thrown, so the rest of <code>try</code> runs and <code>catch</code> is skipped.'}]})},
 ch4_finally:function(){var T=ch4_TEST;ch4_p('ch4-finally',{files:{'test.js':T},variantLabel:'Version',
   variants:[{label:'throw, then catch'},
    {label:'nothing thrown',files:{'test.js':T.replace('      throw "crash!!!";\n','')}},
    {label:'no catch block',files:{'test.js':T.replace('   catch (exception) {\n      console.log("catch");\n   }\n','')},note:'Nothing catches the throw. <code>finally</code> still runs, then the exception leaves <code>test()</code> and stops the program: after and done never print.'},
    {label:'catch throws again',files:{'test.js':T.replace('      console.log("catch");\n','      console.log("catch");\n      throw "oops!!!";\n')},note:'<code>finally</code> runs even when <code>catch</code> itself throws; then the new exception stops the program.'}],
   steps:[{lines:[15,3,4],note:'<code>test()</code> runs the <code>try</code> block: "try" is printed, then <code>throw</code> raises an exception.'},
     {lines:[5],note:'The rest of <code>try</code> is skipped: "after throw" never prints.'},
     {lines:[7,8],note:'The <code>catch</code> block receives the thrown value and prints "catch". The exception is now handled.'},
     {lines:[10,11],note:'<code>finally</code> runs at the end of every try statement, thrown or not: "finally".'},
     {lines:[13,16],note:'Because the exception was handled, the program carries on: "after", then "done".'}]})},
 ch4_display:function(){var c='displayValues("5.44", 123);';ch4_p('ch4-display',{files:{'display.js':ch4_DISPLAY},lines:[13],
   /* wrong choices: 5.4%, $123.00, stars = thinks "5.44" converts for toFixed the way it does for *; error, $123.00, stars = thinks
      try resumes after catch; 5.4%, $123.00 = same conversion belief plus thinks finally runs only when something failed. */
   guess:{prompt:'What does <code>displayValues("5.44", 123)</code> print?',choices:['<code>error</code>, <code>********</code>','<code>5.4%</code>, <code>$123.00</code>, <code>********</code>','<code>error</code>, <code>$123.00</code>, <code>********</code>','<code>5.4%</code>, <code>$123.00</code>']},
   variantLabel:'Call',variants:[{label:'displayValues("5.44", 123)'},{label:'displayValues(5.44, 123)',files:{'display.js':ch4_DISPLAY.replace(c,'displayValues(5.44, 123);')},lines:[13]},{label:'displayValues(2.89, "hot dog")',files:{'display.js':ch4_DISPLAY.replace(c,'displayValues(2.89, "hot dog");')},lines:[13]}]})},
 ch4_gradebook:function(){ch4_p('ch4-gradebook',{files:{'gradebook.js':ch4_BOOK},editable:true,full:true})}
});
