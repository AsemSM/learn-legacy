/* SWE 363 Exam-eve review. One screen per exam topic of chapters 4 to 8, for the last hour before the final.
   Every value on these screens was run in that chapter's _verify folder (or in review/_verify). Live panels only on
   three screens, where one run settles the trap (widgets.js). Slide ids are stable; never rename them. */
var LESSON={name:'Exam-eve review',
  sections:['Overview','The booklet','JavaScript','React','Node and Express','MongoDB and REST','Auth and MERN','Textbook and code','Mixed review'],
  keyPoints:[
   'Read the booklet in the order the questions use it: screen, files, sequence diagram, then the code route by route, writing the status code next to every arrow.',
   'Everything from the URL or a form arrives as a string: <code>req.params.id === 7</code> is false for <code>/items/7</code>.',
   'fetch rejects only when no answer comes; a 404 or 400 resolves with <code>ok</code> false, and a 200 with <code>null</code> resolves too.',
   '<code>find()</code> gives an array (<code>[]</code> when nothing matches); <code>findOne()</code> and <code>findById()</code> give <code>null</code>; a malformed id throws a CastError.',
   'Express runs middleware and routes in the order they were added and stops at the first one that sends; without <code>next()</code> and without a reply the request hangs.',
   'A state setter asks for a new render; the variable keeps its old value until then. <code>[]</code> runs an effect once, <code>[x]</code> again when x changes.',
   'jwt-simple <code>decode</code> verifies and throws on a bad token; the payload is readable by anyone; bcrypt hashes differ every time and only <code>compareSync</code> checks them.'],
  reading:'Chapters 4 to 8 of this deck'};

function rv_esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function rv_c(s){return '<code>'+rv_esc(s)+'</code>'}
/* "Go back to" row: [[hash, text], ...]; hashes are this deck's own slide addresses (chapter-slideid) */
function rv_links(L){return '<p class="tk-links"><span class="tk-links-l">Go back to</span> '+L.map(function(x){return '<a class="tk-link" href="#'+x[0]+'">'+x[1]+'</a>'}).join('<span class="tk-sep">, </span>')+'</p>'}
function rv_topic(rules,traps,links){return '<div class="def">'+rules+'</div><p class="rv-traps"><b>Where marks go.</b> '+traps+'</p>'+rv_links(links)}
/* table: head = ['A','B'], rows = [[html, html], ...] */
function rv_tab(head,rows,cls){return '<table class="plain rv-tab'+(cls?' '+cls:'')+'"><tr>'+head.map(function(h){return '<th>'+h+'</th>'}).join('')+'</tr>'+
  rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</table>'}
function rv_pre(lines){return '<pre class="code rv-pre">'+rv_esc(lines.join('\n'))+'</pre>'}

S.push(
{id:'start',s:0,t:'SWE 363 · Exam-eve review',h:'Chapters 4 to 8 on one screen per topic',hero:true,
 idea:'<p>This is the page for the last hour. Nothing here is new. Each screen squeezes one exam topic down to the rules that decide answers, the exact values worth memorising, and the places where careful students still lose the mark.</p>'+
  '<p>The final gives you one app you have never seen and asks 50 questions about it, so the first screen is about reading that booklet. Then come JavaScript, React, Node and Express, MongoDB and REST, and authentication with the full MERN app. A short screen lists where the course textbook and running code disagree, and three mixed questions close the review.</p>'+
  '<p>Read a screen, cover it, and say its rules out loud. If one will not come back, follow its "Go back to" links to the slide that teaches it in full. Three screens have a live panel: run it once, it takes seconds.</p>'},

/* ===================== 1 The booklet ===================== */
{id:'booklet',s:1,t:'The booklet',h:'Fifteen minutes with an app you have never seen',
 idea:'<p>Every question points back to the booklet, and you keep it for the whole exam. So the 15 minutes are not for memorising: they are for building a map you can look things up in fast.</p>'+
  '<p>Read in the order the questions travel. The <b>screen</b> tells you what a user can do. The <b>file structure</b> tells you where each job lives. The <b>sequence diagram</b> tells you which request each action sends. Only then read the <b>code</b>, one route and one component at a time, and write in the margin what each one sends back when things go right and when they do not.</p>'+
  '<p>Most wrong answers on this exam come from the failure paths: the id that is not stored, the missing header, the empty form. Those are what the margin notes are for.</p>'+
  rv_links([['ch8-whole-app','the whole Message Board'],['ch8-one-click','one click, every layer'],['ch7-whole-loop','the Music API loop']]),
 b:rv_tab(['Read','Mark in the margin'],[
   ['<b>1 Screen</b>','Each button and form: which request it will send. What shows while loading, when the list is empty, after an error.'],
   ['<b>2 Files</b>','Client or server. In <code>server.js</code>: the parsers (<code>express.json</code>, <code>urlencoded</code>), <code>cors()</code>, each mount path. The model: required fields, defaults.'],
   ['<b>3 Sequence</b>','Next to every arrow: method, full path, the route line it hits, the status it returns. An arrow no route can match is a question.'],
   ['<b>4 Code</b>','Per route: what is awaited, what is sent for <code>null</code> or an empty array, which branch sends which status. Per component: initial state, effect dependencies, what renders for <code>null</code>.'],
   ['<b>Always</b>','Strings from <code>req.params</code>, <code>req.query</code> and forms; a missing <code>await</code>; header names (<code>X-Auth</code> or <code>Authorization: Bearer</code>); which routes sit behind the auth check.']],'rv-read'),
 key:'Screen, files, sequence, code. Write the status code beside every arrow and the null case beside every route.'},

/* ===================== 2 JavaScript ===================== */
{id:'js-convert',s:2,t:'JavaScript',h:'Conversions, equality and truthy values',
 idea:rv_topic('<b><code>+</code></b> joins as text the moment either side is a string, left to right; <code>-</code>, <code>*</code>, <code>/</code> and <code>%</code> turn strings into numbers. <b><code>==</code></b> converts before comparing, <code>===</code> never does, and <code>switch</code> uses <code>===</code>. Two strings compare letter by letter. <b>Falsy</b>: <code>0</code>, <code>""</code>, <code>NaN</code>, <code>undefined</code>, <code>null</code>, <code>false</code>; everything else is truthy, including <code>"0"</code>, <code>"false"</code> and <code>[]</code>. <code>&amp;&amp;</code> and <code>||</code> return one of their operands.',
  'form values summed with <code>+=</code> (<code>["90","85"]</code> gives 4542.5 after <code>/ 2</code>); <code>if (x = "50")</code> assigns and is always true; the first true <code>else if</code> wins, so order decides; a <code>case</code> without <code>break</code> runs into the next one; <code>NaN === NaN</code> is false.',
  [['ch4-plus-joins','when + joins'],['ch4-equality','== and ==='],['ch4-truthy','truthy and falsy'],['ch4-switch','switch']]),
 b:'<div id="rv-convert"></div>',after:'rv_convert',
 key:'One string turns + into joining; == converts, === does not; only six values are falsy.'},

{id:'js-arrays',s:2,t:'JavaScript',h:'Arrays and objects: changed in place, or new',
 idea:rv_topic('<code>push</code>, <code>pop</code>, <code>shift</code>, <code>unshift</code>, <code>splice</code> and <code>sort</code> <b>change the array</b>; <code>map</code>, <code>filter</code>, <code>slice</code> and <code>concat</code> <b>return a new one</b>. <code>push</code> returns the new length, <code>pop</code> the removed item, <code>splice</code> an array of removed items. <code>find</code> gives the first match or <code>undefined</code>. Arrays and objects are <b>shared</b>: a function that changes a property changes the caller\'s object; pointing the parameter at a new object does not. A <code>Map</code> uses <code>get</code>, <code>set</code>, <code>has</code> and <code>size</code> (no parentheses).',
  '<code>sort()</code> with no function sorts as text; <code>map(x =&gt; { x * 2 })</code> has braces and no <code>return</code>, so every item is <code>undefined</code>; reading past the end gives <code>undefined</code>, not an error; <code>map["TX"] = ...</code> on a Map adds no entry.',
  [['ch4-add-remove','add and remove'],['ch4-sorting','sorting'],['ch4-in-place-or-new','in place or new'],['ch4-copy-or-share','copy or share'],['ch4-map-object','the Map object']]),
 b:'<div id="rv-arrays"></div>',after:'rv_arrays',
 key:'Mutators change the array and return a length or the removed items; map and filter return a new array.'},

{id:'js-functions',s:2,t:'JavaScript',h:'Functions, strings, dates and errors',
 idea:rv_topic('Arguments go in by position: a missing one is <code>undefined</code>, an extra one is ignored, and a function without <code>return</code> returns <code>undefined</code>. A declaration can be called above its line; a function stored in a <code>let</code> cannot. An arrow with braces needs <code>return</code>. Strings never change in place: <code>replace</code> returns a new string and changes only the first match. In <code>try</code>, the lines after a throw are skipped, <code>catch</code> runs, then <code>finally</code> runs whatever happened.',
  'months count from 0 (<code>new Date(2017, 12, 25)</code> is January 25, 2018); <code>getDay</code> is the weekday, <code>getDate</code> the day of the month; <code>substring(3, 6)</code> stops before index 6 while <code>substr(3, 6)</code> takes six letters; with no <code>catch</code>, <code>finally</code> runs and then the program stops.',
  [['ch4-calling','calling a function'],['ch4-function-forms','three function forms'],['ch4-strings','strings'],['ch4-dates','dates'],['ch4-finally','finally and order']]),
 b:rv_tab(['Code','Result'],[
   [rv_c('function f(a, b) { return a + b; }  f(2)'),'<code>NaN</code> (2 + undefined)'],
   [rv_c('const sq = (x) => { x * x };  sq(3)'),rv_c('undefined')],
   [rv_c('"I am Spartacus!".replace("spart", "mart")'),'unchanged: case differs'],
   [rv_c('"As you wish.".substring(3, 6)'),rv_c('"you"')],
   [rv_c('new Date(2016, 0, 30).getDay()'),'<code>6</code> (Saturday)'],
   [rv_c('Math.floor(Math.random() * 10)'),'0 to 9, never 10'],
   [rv_c('try { throw x } catch { A } finally { B }  C'),'A, B, C'],
   [rv_c('try { throw x } finally { B }  C'),'B, then the program stops']]),
 key:'Missing argument or missing return gives undefined; strings return new values; finally always runs.'},

/* ===================== 3 React ===================== */
{id:'json-fetch',s:3,t:'React',h:'JSON and fetch: what counts as failure',
 idea:rv_topic('JSON names are double-quoted; no trailing commas, no single quotes. <code>fetch</code> returns a promise of a Response and <b>rejects only when no answer comes</b> (server down). <code>response.ok</code> is true for 200 to 299. <code>response.json()</code> is a promise too, so it needs <code>await</code>. A POST or PUT needs <code>method</code>, the header <code>Content-Type: application/json</code> and <code>body: JSON.stringify(obj)</code>.',
  'a try/catch alone misses a 404; 200 with <code>null</code> resolves, and <code>song.title</code> then throws in the client; <code>response.json()</code> on a 204 throws; without the header <code>req.body</code> is <code>undefined</code>; <code>JSON.stringify</code> drops <code>undefined</code> and functions.',
  [['ch5-json-strict','strict JSON'],['ch5-json-drops','what stringify drops'],['ch7-fetch-post','fetch POST'],['ch7-fetch-ok','response.ok']]),
 b:rv_tab(['Server answers','fetch','<code>ok</code>','<code>await response.json()</code>'],[
   ['200 + JSON array','resolves','true','the array'],
   ['200 + <code>null</code>','resolves','true','<code>null</code>'],
   ['201 + the new item','resolves','true','the item, with <code>_id</code>'],
   ['204, no body','resolves','true','throws'],
   ['404 <code>Not Found</code> (text)','resolves','false','throws (not JSON)'],
   ['400 + JSON error','resolves','false','the error object'],
   ['401 + JSON error','resolves','false','the error object'],
   ['no answer at all','<b>rejects</b>','none','never reached']]),
 key:'fetch resolves for every HTTP status; check response.ok, then parse only a body that exists.'},

{id:'react-jsx',s:3,t:'React',h:'JSX, props and events',
 idea:rv_topic('Values go in <code>{ }</code>; use <code>className</code> and <code>htmlFor</code>; every tag closes (<code>&lt;br /&gt;</code>); one parent element or a fragment. Component names start with a capital. Attributes become one <b>props</b> object: <code>rating="3"</code> is a string, <code>rating={3}</code> a number, and a missing prop is <code>undefined</code>. An event prop takes a <b>function</b>: <code>onClick={add}</code>, or <code>onClick={() =&gt; add(5)}</code> to pass an argument. <code>cond &amp;&amp; &lt;p&gt;</code> renders the paragraph or nothing.',
  '<code>onClick={add()}</code> calls <code>add</code> during render (with a setter inside, "Too many re-renders"); <code>{count &amp;&amp; ...}</code> with count 0 prints <code>0</code>; <code>href="{url}"</code> is the literal text; <code>on="false"</code> is a truthy string; <code>true</code>, <code>false</code>, <code>null</code> and <code>undefined</code> render nothing.',
  [['ch5-jsx-rules','the rules of JSX'],['ch5-props','props'],['ch5-events','events'],['ch5-and-zero','the && that prints 0'],['ch5-conditional','conditional rendering']]),
 b:rv_tab(['JSX','On the screen'],[
   [rv_c('<Greeting />  with  {props.name}'),'nothing for the name: <code>undefined</code>'],
   [rv_c('{props.days} days remain.')+' without <code>days</code>',rv_c('" days remain."')],
   [rv_c('{0 && <p>Late</p>}'),rv_c('0')],
   [rv_c('{"" && <p>Late</p>}'),'nothing'],
   [rv_c('<a href="{url}">'),'the link goes to <code>{url}</code>'],
   [rv_c('<button onClick={hello}>'),'runs hello on each click'],
   [rv_c('<button onClick={hello()}>'),'runs hello once, while rendering'],
   [rv_c('<greeting />'),'an unknown HTML tag, not your component']]),
 key:'Props are one read-only object; strings in quotes, everything else in braces; pass the handler, do not call it.'},

{id:'react-state',s:3,t:'React',h:'State and effects',
 idea:rv_topic(rv_c('const [count, setCount] = useState(0)')+': value first, setter second. Calling the setter <b>asks for a new render</b>; the variable keeps its old value until that render. Changing a plain variable redraws nothing. An object setter <b>replaces</b> the whole object, so spread the old one: <code>setMovie(m =&gt; ({...m, title}))</code>. An effect runs <b>after</b> the render. The effect function itself is not <code>async</code>: define an async function inside it and call it.',
  'two <code>setCount(count + 1)</code> in one click add 1, not 2 (<code>c =&gt; c + 1</code> twice adds 2); <code>console.log(count)</code> after the setter prints the old value; setting the same value again does not render; in development <code>StrictMode</code> runs a <code>[]</code> effect twice, so the server log shows two GETs.',
  [['ch5-setters','a setter asks'],['ch5-object-state','objects in state'],['ch5-effect','useEffect'],['ch5-deps','the dependency array'],['ch8-load-list','MessageList']]),
 b:rv_tab(['Dependency array','The effect runs'],[
   ['none','after <b>every</b> render; with a fetch and a setter inside, forever'],
   [rv_c('[]'),'once, after the first render'],
   [rv_c('[zip]'),'after the first render and whenever <code>zip</code> changes'],
   [rv_c('[messageId]'),'when the route\'s id changes (the edit form)']])+
  rv_tab(['After','Screen and console'],[
   ['first render, <code>isLoading</code> true','the spinner, before any data'],
   ['typing in an input that only sets <code>input</code>','no new fetch: <code>zip</code> is unchanged'],
   [rv_c('setMessages(null)')+' then '+rv_c('messages.map'),'TypeError in render: blank page']],'rv-tab2'),
 key:'The setter re-renders later; the variable is old until then. No array: every render; []: once; [x]: when x changes.'},

{id:'react-forms',s:3,t:'React',h:'Forms and controlled inputs',
 idea:rv_topic('The form gets <code>onSubmit</code>, and the handler starts with <code>event.preventDefault()</code>, or the browser reloads the page. A <b>controlled</b> input has <code>value={state}</code> and an <code>onChange</code> that sets that state from <code>e.target.value</code>. Many inputs can share one state object: each input has a <code>name</code>, and one handler writes <code>[name]: value</code> into a copy. A checkbox uses <code>checked</code> and <code>e.target.checked</code>.',
  '<code>value</code> without <code>onChange</code> makes a field you cannot type in; before an input is touched its key is missing, so it reads <code>undefined</code>; a submit with empty fields still sends the request unless the handler checks first; the state key (<code>messageText</code>) and the API key (<code>text</code>) may differ, and the submit handler maps one to the other.',
  [['ch5-forms','form submission'],['ch5-controlled','controlled inputs'],['ch5-many-inputs','many inputs, one object'],['ch8-adding','AddMessage'],['ch8-add-empty','adding an empty message']]),
 b:rv_pre(['const [inputs, setInputs] = useState({});','','function handleChange(event) {','   const name = event.target.name;','   const value = event.target.value;','   setInputs(values => ({...values, [name]: value}));','}','','function handleSubmit(event) {','   event.preventDefault();','   alert("Email: " + inputs.email);','}','','<input name="email" value={inputs.email || ""}','       onChange={handleChange} />'])+
  '<p class="muted rv-cap">Type only a username and submit: <code>inputs</code> is <code>{ username: "snoopy" }</code> and the alert says <code>Email: undefined</code>.</p>',
 key:'preventDefault, then value plus onChange; one state object needs name on every input and a spread copy.'},

/* ===================== 4 Node and Express ===================== */
{id:'modules-npm',s:4,t:'Node and Express',h:'Node, npm and modules',
 idea:rv_topic('<code>createServer(cb)</code> makes the server, <code>listen(3000)</code> starts it, <code>end()</code> sends the reply. <code>npm install x</code> puts x in <code>node_modules</code> and adds <code>"x": "^1.9.1"</code> to <code>dependencies</code>; <code>-g</code> is for command-line tools. The caret allows anything below the next major. Named exports need braces on both sides; one default export per file, imported without braces under any name.',
  'a browser module needs <code>type="module"</code>, a <code>./</code> path and a web server; importing a name the file does not export fails before any line runs; a server without <code>end()</code> never answers.',
  [['ch6-http-server','the http server'],['ch6-npm-commands','npm commands'],['ch6-package-json','package.json'],['ch6-exporting','exporting'],['ch6-importing','importing'],['ch6-module-breaks','when modules break']]),
 b:rv_tab(['hello.js exports','main.js imports','Result'],[
   [rv_c('export default greet'),rv_c('import greet from "./hello.js"'),'works'],
   [rv_c('export default greet'),rv_c('import hi from "./hello.js"'),'works: any name'],
   [rv_c('export default greet'),rv_c('import { greet } from "./hello.js"'),'error: no export named greet'],
   [rv_c('export { sayHi }'),rv_c('import sayHi from "./hello.js"'),'error: no default export'],
   [rv_c('export { sayHi }'),rv_c('import { sayHi } from "hello.js"'),'error: no <code>./</code>'],
   [rv_c('export sayHi;'),'any','SyntaxError in hello.js'],
   ['two <code>export default</code>','any','SyntaxError: duplicate']],'rv-mods')+
  rv_tab(['<code>^1.9.1</code> accepts','rejects'],[['1.9.2, 1.10.0','2.0.0, 1.9.0']],'rv-tab2'),
 key:'Braces for named, none for default; type="module" and ./ in the browser; the caret stays below the next major.'},

{id:'express-routes',s:4,t:'Node and Express',h:'Routes and where request data lives',
 idea:rv_topic('A route matches a <b>method and a path</b>: <code>app.get("/hello", ...)</code>. No match gives 404 <code>Cannot GET /x</code>. Matching ignores letter case, one trailing slash and the query string, but not extra letters. <code>app.use("/api/songs", router)</code> puts its prefix in front of every router path. Data arrives in three places, <b>always as strings</b> unless it came as JSON: after <code>?</code> in <code>req.query</code> (no setup), a form body in <code>req.body</code> (needs <code>express.urlencoded</code>; JSON needs <code>express.json</code>), a <code>:name</code> segment in <code>req.params</code>.',
  '<code>/user/jblack</code> does not match <code>/users/:username</code>; a parameter is one segment, so <code>/users/a/b</code> is 404; <code>req.query</code> keys are case-sensitive; <code>res.send("hi")</code> is HTML, an object becomes JSON; <code>sendStatus(404)</code> sends the text <code>Not Found</code>; sending twice throws "Cannot set headers after they are sent".',
  [['ch6-routes','routes'],['ch6-sending','sending'],['ch6-query','req.query'],['ch6-form-post','req.body'],['ch6-params','req.params'],['ch7-router','express.Router']]),
 b:'<div id="rv-routes"></div>',after:'rv_routes',
 key:'Method and path, case-insensitive; query, body and params are strings; the mount path is part of the URL.'},

{id:'express-middleware',s:4,t:'Node and Express',h:'Middleware order and next()',
 idea:rv_topic('Middleware is <code>function (req, res, next)</code>. Express runs every <code>app.use</code> and every route <b>in the order they were added</b> and stops at the first one that sends a response; <code>next()</code> passes the request on. A middleware placed before the routes runs for every request, even ones that end in 404. Placed between two routes, it runs only for requests the first route did not answer. Route-level middleware, <code>router.post("/", checkToken, handler)</code>, guards that one route.',
  'no <code>next()</code> and no reply means no response at all, not a 404 and not a 500; a middleware that sends 401 without <code>next()</code> stops the route from running; in Express 5, the version this course runs, a route with no body parser sees <code>req.body</code> as <code>undefined</code>, <code>req.body.name</code> throws, and the client gets 500, in an async route too. Express 4 answers an error thrown in an async route with nothing at all.',
  [['ch6-middleware','middleware'],['ch6-order-rule','the order rule'],['ch6-forgetting-next','forgetting next()'],['ch6-no-parser','no parser'],['ch8-lock-writes','checkToken on writes']]),
 b:rv_pre(['app.use(express.json());','app.get("/api/notes", (req, res) => res.json(notes));','app.use(function (req, res, next) {','   if (!req.headers["x-auth"])','      return res.status(401).json({ error: "Missing token" });','   next();','});','app.post("/api/notes", (req, res) => {','   notes.push(req.body);','   res.sendStatus(201);','});'])+
  rv_tab(['Request','Answer'],[
   ['GET /api/notes, no header','200: the route is above the check'],
   ['POST /api/notes, no header','401 <code>Missing token</code>'],
   ['GET /api/other, no header','401, not 404: the check runs first'],
   ['POST with <code>X-Auth: abc</code>','201: this check only tests presence']],'rv-tab2'),
 key:'Top to bottom, first reply wins; next() passes on; no next and no reply hangs.'},

/* ===================== 5 MongoDB and REST ===================== */
{id:'mongo-shell',s:5,t:'MongoDB and REST',h:'MongoDB: queries, updates and what they report',
 idea:rv_topic('<code>find(q)</code> returns every match, <code>findOne(q)</code> only the first. Two conditions in one object are an AND. An array field matches when <b>any</b> element matches. A range on one field goes in one object: <code>{ price: { $gte: 13000, $lte: 14000 } }</code>. <code>updateOne</code> and <code>deleteOne</code> touch the first match only; the <code>Many</code> forms touch all. <code>$set</code> sets (and adds a missing field), <code>$inc</code> adds, <code>$unset</code> removes.',
  '<code>{ year: "2013" }</code> and <code>{ make: "ford" }</code> match nothing (type and case count); setting a field to the value it already has reports matched 1, modified 0; <code>$inc: { stamina: 1 }</code> adds 1, it does not set 1; an ObjectId is 12 bytes, written as 24 hex characters.',
  [['ch7-find-findone','find and findOne'],['ch7-operators','query operators'],['ch7-updating','updating'],['ch7-update-operators','update operators'],['ch7-deleting','deleting'],['ch7-ids','_id']]),
 b:rv_tab(['Command','Reports'],[
   [rv_c('find(q)')+', no match','an empty result, not <code>null</code>'],
   [rv_c('findOne(q)')+', no match',rv_c('null')],
   [rv_c('insertOne(doc)'),rv_c('{ acknowledged, insertedId }')],
   [rv_c('updateOne(q, u)'),rv_c('{ matchedCount, modifiedCount, ... }')],
   [rv_c('updateOne')+', 3 matches','changes 1'],
   [rv_c('deleteOne(q)'),rv_c('{ acknowledged, deletedCount }')],
   [rv_c('deleteOne({})'),'removes the first document'],
   [rv_c('deleteMany({})'),'empties the collection']]),
 key:'find: all or empty; findOne: first or null; the One forms touch only the first match.'},

{id:'mongoose',s:5,t:'MongoDB and REST',h:'Mongoose: what each call gives back',
 idea:rv_topic('A schema gives types and rules (<code>required</code>, <code>min</code>, <code>max</code>, <code>default</code>); <code>mongoose.model("Song", schema)</code> works on the collection <code>songs</code> (Person on <code>people</code>). <code>save()</code> or <code>create()</code> with a broken rule throws a ValidationError and stores nothing. Every call takes time, so the route is <code>async</code> and each call is <b>awaited</b> inside try/catch. Chains read left to right: <code>.where().in().sort({ birthDate: "desc" }).limit(2).exec()</code>.',
  'a field not in the schema is dropped silently; <code>name: ""</code> fails <code>required</code>; validators do <b>not</b> run on <code>updateOne</code> unless <code>runValidators</code> is set, so popularity 50 is stored; a plain object in <code>updateOne</code> is treated as <code>$set</code>; forgetting <code>await</code> gives a Query object, not documents.',
  [['ch7-schema-model','schema and model'],['ch7-validation','validation'],['ch7-finding','finding'],['ch7-chaining','chaining'],['ch7-mongoose-update','updating with Mongoose']]),
 b:rv_tab(['Call','Match','No match','Id like <code>"abc"</code>'],[
   [rv_c('find(q)'),'array','<code>[]</code>','throws CastError'],
   [rv_c('findOne(q)'),'document',rv_c('null'),'throws CastError'],
   [rv_c('findById(id)'),'document',rv_c('null'),'throws CastError'],
   [rv_c('updateOne(q, u)'),'<code>matchedCount</code> 1','<code>matchedCount</code> 0','throws CastError'],
   [rv_c('deleteOne(q)'),'<code>deletedCount</code> 1','<code>deletedCount</code> 0','throws CastError'],
   [rv_c('new Song({})')+' then '+rv_c('save()'),'saved, with <code>_id</code> and <code>__v: 0</code>','','ValidationError if a rule breaks']]),
 key:'find gives an array, findOne and findById give null, a malformed id throws; deleteOne reports deletedCount, never matchedCount.'},

{id:'rest-status',s:5,t:'MongoDB and REST',h:'REST verbs and the status codes this course uses',
 idea:rv_topic('A RESTful API does CRUD on resources over HTTP. The id travels in the URL path, the data in a JSON body. REST says what a reply <b>should</b> be; the code decides what it <b>is</b>. A route that sends whatever <code>findById</code> returned answers <b>200 with <code>null</code></b> for an id that is not stored; only a route that checks (<code>if (!song)</code>, <code>matchedCount === 0</code>, <code>deletedCount === 0</code>) sends 404. GET, PUT and DELETE are idempotent; POST is not: posting twice makes two items.',
  '204 means success with no body; DELETE twice gives 204, then 404; PUT with an unchanged body still gives 204; a PATCH with no PATCH route is 404 <code>Cannot PATCH</code>; a bad login and a bad token are 401, not 404; a malformed id lands in <code>catch</code>, usually 400.',
  [['ch7-verbs','verbs and codes'],['ch7-three-answers','three answers from one route'],['ch7-put','PUT'],['ch7-delete-song','DELETE'],['ch8-five-routes','the five routes']]),
 b:rv_tab(['Request','Success','Failure in the book\'s code'],[
   ['POST /api/songs','<b>201</b> + the new item','400 ValidationError'],
   ['GET /api/songs','<b>200</b> + array (maybe <code>[]</code>)','400'],
   ['GET /api/songs/:id','<b>200</b> + the item','200 <code>null</code> (unchecked) or 404; 400 bad id'],
   ['PUT /api/songs/:id','<b>204</b>, no body','404 if <code>matchedCount</code> 0; 400'],
   ['DELETE /api/songs/:id','<b>204</b>, no body','404 if <code>deletedCount</code> 0; 400'],
   ['POST /api/auth','<b>200</b> + <code>{ token }</code>','401 bad username or password'],
   ['protected route','<b>200</b>','401 missing or invalid token'],
   ['POST /api/user','<b>201</b>','418 if username or password is missing']]),
 key:'201 create, 200 read, 204 update and delete, 400 bad input, 401 auth, 404 only where the code checks.'},

/* ===================== 6 Auth and MERN ===================== */
{id:'auth-jwt',s:6,t:'Auth and MERN',h:'Tokens: JWT, headers and localStorage',
 idea:rv_topic('The client POSTs username and password, gets a signed token, stores it, and sends it with every later request; the server <b>checks the signature</b>. A JWT is <code>header.payload.signature</code> in base64url: anyone can read the payload, only the secret can sign it. jwt-simple <code>decode(token, secret)</code> returns the payload <b>or throws</b>; jsonwebtoken\'s <code>verify</code> throws, while its <code>decode</code> checks nothing.',
  'Node lowercases header names, so <code>req.headers["X-Auth"]</code> is <code>undefined</code>; with nothing stored, <code>getItem("token")</code> is <code>null</code> and the header carries the text <code>"null"</code>: "Invalid JWT", not "Missing"; a Bearer header is read with <code>split(" ")[1]</code>.',
  [['ch8-token-flow','the token flow'],['ch8-jwt-inside','inside a JWT'],['ch8-jwt-simple','jwt-simple'],['ch8-jwt-server','the auth server'],['ch8-token-storage','storing the token'],['ch8-token-line','the token line']]),
 b:rv_tab(['Client sends','Server answers'],[
   ['no <code>X-Auth</code> header','401 <code>{"error":"Missing X-Auth header"}</code>'],
   [rv_c('X-Auth: null')+' (nothing stored)','401 <code>{"error":"Invalid JWT"}</code>'],
   ['token with one character changed','401 Invalid JWT (decode throws)'],
   ['a good token in <code>Authorization</code>','401 Missing X-Auth header'],
   ['a good token in <code>X-Auth</code>','passes; the route runs'],
   ['form-encoded login to a JSON-only server','500: <code>req.body</code> is undefined']])+
  rv_tab(['localStorage','Behaviour'],[
   [rv_c('setItem("token", t)')+', reload','still there (same origin)'],
   [rv_c('getItem("missing")'),rv_c('null')],
   [rv_c('removeItem("token")'),'the next write gets 401']],'rv-tab2'),
 key:'Signed, not encrypted; decode throws on any change; a missing token is sent as the string "null".'},

{id:'auth-hash',s:6,t:'Auth and MERN',h:'Passwords: hashes, salt and bcrypt',
 idea:rv_topic('A hash turns any input into a fixed-length digest and cannot be run backwards; one changed letter changes the whole digest. The server stores only the hash and, at login, hashes what was typed and compares. A random <b>salt</b> per password, stored with the hash, defeats precomputed tables. bcrypt is slow on purpose. <code>bcrypt.hashSync(password, 10)</code> returns 60 characters (<code>$2a$</code> or <code>$2b$</code>, cost, salt, digest) and is <b>different every time</b>; <code>bcrypt.compareSync(password, hash)</code> returns true or false.',
  'two <code>hashSync</code> results are never <code>===</code>; arguments swapped quietly return false; case matters (<code>OpenSesame</code> fails); encrypting passwords is the wrong answer, because encryption is reversible; a site that stores hashes cannot email you your password; each step up in the cost factor (the 10) doubles the time.',
  [['ch8-hash-login','login by hash'],['ch8-salt','salt'],['ch8-strong-passwords','strong passwords'],['ch8-bcrypt','bcrypt'],['ch8-hash-api','hashing in the API']]),
 b:rv_tab(['Code','Result'],[
   [rv_c('h1 = bcrypt.hashSync("opensesame", 10)'),'60 characters'],
   [rv_c('h1 === bcrypt.hashSync("opensesame", 10)'),rv_c('false')],
   [rv_c('bcrypt.compareSync("opensesame", h1)'),rv_c('true')],
   [rv_c('bcrypt.compareSync("OpenSesame", h1)'),rv_c('false')],
   [rv_c('bcrypt.compareSync(h1, "opensesame")'),'<code>false</code>, no error'],
   ['add a user','calls <code>hashSync</code>'],
   ['log in','finds the user, calls <code>compareSync</code>']]),
 key:'Hash, never encrypt; a new salt every time; compareSync(typed, stored) is the only check.'},

{id:'mern-fails',s:6,t:'Auth and MERN',h:'The MERN app when something fails',
 idea:rv_topic('<b>M</b>ongoDB stores, <b>E</b>xpress answers API requests, <b>R</b>eact draws the screen and calls the API, <b>N</b>ode hosts the server. The React page comes from another port, so the server needs <code>cors()</code>. The client\'s API module returns parsed data when <code>response.ok</code> and <code>null</code> otherwise; a non-2xx never throws, a stopped server does. So trace every failure one layer further: what the function returned, and what the component does with it.',
  'the X on a card removes it from state at once, even if the DELETE fails, and it comes back on the next load; Add with empty fields still sends the POST, gets 400, and still navigates home; the client body format must match a parser the server installed.',
  [['ch8-mern','one app, four layers'],['ch8-why-cors','why cors()'],['ch8-message-api','MessageApi'],['ch8-load-list','MessageList'],['ch8-app-breaks','when the app breaks'],['ch8-body-format','body format']]),
 b:rv_tab(['What happens','What the screen shows'],[
   ['GET list answers 500','<code>setMessages(null)</code>, <code>null.map</code>: blank page, header too'],
   ['server is down','fetch rejects before <code>setIsLoading(false)</code>: spinner forever'],
   ['no <code>cors()</code>','the GET runs on the server, but the page gets "Failed to fetch"'],
   ['edit page for an absent id','GET 404, <code>null.username</code> in the effect: form stays empty, no crash'],
   ['X while logged out','card disappears, DELETE gets 401, card returns on reload'],
   ['Save with empty text','PUT 400, back on the list, old text kept'],
   ['first visit in development','two GETs in the server log (StrictMode)']]),
 key:'Non-2xx returns null, it does not throw; null in render blanks the page, null in an async effect does not.'},

/* ===================== 7 Textbook and code ===================== */
{id:'book-vs-code',s:7,t:'Textbook and code',h:'Where the textbook and running code disagree',
 idea:'<p>Each line in the table was run with today\'s versions of the libraries. The chapters teach what really happens and flag the textbook\'s claim once; here are all of them in one place, so neither version surprises you.</p>'+
  '<p>Many references, including the course textbook, say what the middle column says; running the code shows the right column. On an exam, answer from the question\'s own code: if the code checks <code>result.matchedCount</code> after a <code>deleteOne</code>, trace that line exactly as written, even though it never sends 404.</p>'+
  '<p>The practice keys and mock finals assume Express 5, the version this course runs, and the mock booklets say so. The last two rows show where Express 4, which older references use, answers differently.</p>'+
  rv_links([['ch7-find-findone','find and findOne'],['ch8-delete-bug','the DELETE route'],['ch8-callbacks-await','callbacks and await'],['ch5-deps','the dependency array']]),
 b:rv_tab(['Topic','The textbook says','Running it shows'],[
   ['<code>find</code> with no match','returns <code>null</code>, like <code>findOne</code>','an empty result (<code>[]</code>); only <code>findOne</code> gives <code>null</code>'],
   ['DELETE route','<code>matchedCount === 0</code> sends 404','<code>deleteOne</code> reports <code>deletedCount</code>, so an absent id gets 204'],
   ['Mongoose callbacks','<code>exec(function (err, docs) ...)</code>','removed in Mongoose 7; today the first GET crashes. <code>await</code> works'],
   ['first weather effect','<code>useEffect</code> with no array works','it fetches without end; it needs <code>[]</code>'],
   ['route parameters','<code>/user/jblack</code> matches <code>/users/:username</code>','404 <code>Cannot GET /user/jblack</code>'],
   ['update page','PUT to <code>/api/songs</code>, id in the body','404 against <code>router.put("/:id")</code>'],
   ['semantic versioning','minor = bug fixes','minor adds features; patch fixes bugs'],
   ['bcryptjs hashes','start with <code>$2a$</code>','<code>$2b$</code> today; both verify'],
   ['<code>req.body</code> when the parser skips the request','Express 4: <code>{}</code>, so <code>req.body.name</code> is <code>undefined</code>','Express 5: <code>undefined</code>, so <code>req.body.name</code> throws'],
   ['an error thrown in an async route','Express 4: never answered; the request hangs and Node reports an unhandled rejection','Express 5: caught, and the client gets 500']],'rv-errata'),
 key:'Trace the code that is printed; know the textbook\'s version so it does not throw you.'},

/* ===================== 8 Mixed review ===================== */
{id:'check-fetch',s:8,t:'Check · Mixed review',h:'A 404 on the client',
 q:'<pre class="code">try {\n   const response = await fetch("/api/songs/" + id);\n   console.log("ok:", response.ok);\n} catch (err) {\n   console.log("caught");\n}</pre><p>The server answers 404. What is printed?</p>',
 o:['<code>caught</code>','<code>ok: false</code>','<code>ok: true</code>','Nothing: fetch waits for a 2xx'],a:1,
 miss:{0:{why:'That treats a 404 as an exception. fetch rejects only when no answer comes at all.',tag:'404-throws'},2:{why:'That reads any answer as success. ok is true only for statuses 200 to 299.',tag:'status-ignored'},3:{why:'That expects fetch to wait for a success. Any answer, error statuses included, settles the promise.',tag:'fetch-waits-success'}},
 why:'fetch resolves for every HTTP answer. A 404 is an answer, so the line after <code>await</code> runs and <code>response.ok</code> is false (it is true only for 200 to 299). fetch rejects only when no answer comes at all.',
 whyNot:{0:'catch runs only when fetch rejects, which needs a network failure such as a stopped server, not an error status.',2:'ok is true only for 200 to 299; 404 is outside that range.',3:'fetch does not retry or wait for success; the 404 settles the promise.'},
 hint:'Does a 404 mean no answer arrived?',src:'Generated, key checked by running the code'},

{id:'check-find',s:8,t:'Check · Mixed review',h:'No document matches',
 q:'<pre class="code">const list = await Student.find({ name: "Zoe" });</pre><p>No student is named Zoe. What is <code>list</code>?</p>',
 o:['<code>null</code>','<code>undefined</code>','<code>[]</code>','A thrown error'],a:2,
 miss:{0:{why:'That mixes up find with findOne. find always answers with a list, even when nothing matches.',tag:'find-vs-findone-null'},1:{why:'That expects a missing value. Mongoose always resolves find with a real value.',tag:'null-vs-undefined'},3:{why:'That treats no match as a failure. Matching nothing is a normal result.',tag:'no-match-throws'}},
 why:'<code>find</code> always resolves to an array, and with no match it is empty. Only <code>findOne</code> and <code>findById</code> resolve to <code>null</code>; an error comes only from a bad id or a broken query.',
 whyNot:{0:'null is what findOne and findById give for no match; it is also what the textbook claims for find, but running it gives an empty array.',1:'undefined is what a forgotten return or a missing property gives; Mongoose always resolves find with a value.',3:'Matching nothing is a normal result, not an error.'},
 hint:'Which method answers with a list?',src:'Generated, key checked by running the code'},

{id:'check-header',s:8,t:'Check · Mixed review',h:'Reading a header',
 q:'<p>The client sends the header <code>X-Auth: eyJ0eXAi...</code> with a good token. On the server, what is <code>req.headers["X-Auth"]</code>?</p>',
 o:['<code>undefined</code>','the token string','<code>"X-Auth"</code>','the decoded payload'],a:0,
 miss:{1:{why:'That expects header names to keep their capitals. Node stores incoming header names in lowercase.',tag:'header-name-case'},2:{why:'That expects the lookup to return its own key. req.headers maps names to values.',tag:'misread-target'},3:{why:'That expects Express to decode tokens by itself. Only the route\'s own jwt.decode call reads the payload.',tag:'token-auto-decoded'}},
 why:'Node stores every incoming header name in lowercase. <code>req.headers["x-auth"]</code> holds the token; the capitalised key is never set, so it reads <code>undefined</code>.',
 whyNot:{1:'That is what req.headers["x-auth"] gives; the key with capitals does not exist.',2:'req.headers maps names to values; it never returns the name itself.',3:'Nothing decodes a header automatically; the route calls jwt.decode itself.'},
 hint:'How does Node store header names?',src:'Generated, key checked by running the code'},

{id:'finish',s:8,t:'Finish',finish:true}
);
