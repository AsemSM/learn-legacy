/* SWE 363 Chapter 6: Node.js and Express. Slides and LESSON. Spine: ch6/STORY.md (the myproject "Hello Express"
   server that grows through the chapter). Slide ids are stable; never rename them. Panels and models live in widgets.js. */
var LESSON={name:"Node.js and Express",
  sections:['Start','Full stack and Node.js','npm and packages','Modules','Express','Request data','Mixed review'],
  keyPoints:[
   'Express runs the <code>use</code> and route functions in the order they were added and stops at the first one that sends; <code>next()</code> passes the request on, and without it no response ever comes.',
   'A route matches on method and path; with no match Express answers 404 <code>Cannot GET /path</code> (or <code>Cannot POST</code>).',
   'Query string data is in <code>req.query</code> (automatic), posted form data in <code>req.body</code> (needs <code>express.urlencoded</code>), path data in <code>req.params</code> (needs <code>:name</code> in the route). All values are strings.',
   '<code>res.send("text")</code> sends text/html, <code>res.json(obj)</code> sends application/json, <code>res.status(code)</code> sets the status before sending.',
   '<code>app.param("name", function(req, res, next, value))</code> runs before routes with <code>:name</code> and must call <code>next()</code>.',
   'ES modules: braces for named exports and imports, none for the one default; the page needs <code>type="module"</code>, <code>./</code> paths and a web server; a missing export fails before any line runs.',
   'npm installs locally into the project\'s node_modules (dependencies) or with <code>-g</code> into {prefix}/node_modules (tools); <code>^1.9.1</code> allows any 1.x.x at or above it; package-lock.json pins exact versions.',
   'The bare http server: <code>createServer</code>\'s callback runs once per request, <code>listen</code> starts it, <code>writeHead</code> sets status and type, <code>end</code> finishes the response; nothing looks at the URL.'],
  reading:'Web Engineering and Development textbook, Chapter 6 (Node.js and Express)'};

function ch6_esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function ch6_pre(lines,hl){return '<pre class="code">'+lines.map(function(l,k){l=ch6_esc(l);return hl&&hl.indexOf(k+1)>=0?'<span class="hl">'+l+'</span>':l+'\n'}).join('').replace(/\n$/,'')+'</pre>'}
function ch6_term(lines){return '<pre class="code ch6-term" data-lang="plain">'+ch6_esc(lines.join('\n'))+'</pre>'}
function ch6_cap(t){return '<p class="muted ch6-cap">'+t+'</p>'}
/* the three-box map: browser, server, database; k = 'api' adds the web API call of the last section */
function ch6_journey(api){
  return '<div class="ch6-jm" role="img" aria-label="Front end in the browser, back end on the web server, and the database, connected by requests and responses">'+
   '<div class="ch6-jb"><b>Front end</b><span>Web browser</span><small>HTML, CSS, JavaScript</small></div>'+
   '<div class="ch6-ja"><span>'+(api?'GET /weather/80015':'HTTP request')+'</span><i aria-hidden="true">&#8594;</i><i aria-hidden="true">&#8592;</i><span>'+(api?'{"high":95,"low":72}':'HTTP response')+'</span></div>'+
   '<div class="ch6-jb lit"><b>Back end</b><span>Web server</span><small>Node.js + Express: this chapter</small></div>'+
   '<div class="ch6-ja"><span>query</span><i aria-hidden="true">&#8594;</i><i aria-hidden="true">&#8592;</i><span>data</span></div>'+
   '<div class="ch6-jb db"><b>Database</b><span>MySQL, MongoDB</span><small>stores the products</small></div></div>'}

var ch6_TREE=['myproject','├── node_modules/        express, morgan, ...','├── public/','│   ├── hello.html       the name and age form','│   ├── index.html       the module demo page','│   ├── hello.js','│   └── goodbye.js','├── package.json','├── package-lock.json','└── server.js'];

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 363 · Chapter 6',h:'Node.js and Express: JavaScript that answers requests',hero:true,
 idea:'<p><b>The question this chapter answers:</b> how does JavaScript running on a server receive a browser\'s request, decide what to do with it, read the data the browser sent, and send back an answer?</p>'+
  '<p><b>The plan.</b> One small project, <code>myproject</code>, grows from a six-line Node.js server into an Express app with routes, middleware, a form, a profile page and a weather API. Every server on these slides runs in the page: pick a request and watch the response, the status code and the terminal.</p>'+
  '<p><b>After this chapter you can</b> read an Express server and say exactly what each request gets back, what the terminal prints, and where each piece of the user\'s data ends up.</p>'},

{id:'journey',s:0,t:'The map',h:'Front end, back end, database',
 idea:'<p>Think of an online shop. The products sit in a <b>database</b>. The pages the customer sees are HTML, CSS and JavaScript running in the browser: the <b>front end</b>. Between them, code on a web server fetches and changes the data: the <b>back end</b>, written in PHP, Python, ASP.NET or Node.js.</p>'+
  '<p>The front end never reads the database itself; it asks the back end. Building both ends is <b>full-stack development</b>, which means working on both layers, not knowing every technology there is.</p>'+
  '<p>This chapter lives in the middle box: the server that receives a request and sends the answer.</p>',
 b:ch6_journey(false),
 key:'Browser (front end) talks to the web server (back end), and only the back end talks to the database.'},

/* ===================== 1 Full stack and Node.js ===================== */
{id:'libraries-frameworks',s:1,t:'Full stack and Node.js',h:'Libraries and frameworks',
 idea:'<p>Front-end developers rarely start from nothing. A <b>library</b> is a collection of functions for one related set of tasks. A <b>framework</b> is a suite of libraries that gives a fuller platform to build in.</p>'+
  '<p>Two names to get right: React is a <b>library</b>, not a framework, and Angular is the one that uses TypeScript. Accessibility matters too: a page a blind user cannot navigate with a screen reader is not <b>accessible</b>, and proper HTML structure is what helps.</p>'+
  '<p>The back end has frameworks as well. The one in this chapter, Express, is a framework for Node.js.</p>',
 b:'<table class="plain ch6-tab"><tr><th>Name</th><th>Type</th><th>Good for</th></tr>'+
  '<tr><td>Bootstrap</td><td>CSS framework</td><td>mobile-first pages, styled forms</td></tr>'+
  '<tr><td>Tailwind CSS</td><td>CSS framework</td><td>consistent designs at any screen size</td></tr>'+
  '<tr><td>React</td><td>JavaScript library</td><td>components for complex UIs</td></tr>'+
  '<tr><td>Vue.js</td><td>JavaScript framework</td><td>UIs and single-page apps</td></tr>'+
  '<tr><td>Angular</td><td>JavaScript framework</td><td>web apps written in TypeScript</td></tr></table>'+
  ch6_cap('A good-looking registration form calls for a CSS framework; React builds the UI from components.'),
 key:'Library: functions for one set of tasks. Framework: a suite of libraries. React is a library; Angular uses TypeScript.'},

{id:'pages-and-apis',s:1,t:'Full stack and Node.js',h:'Dynamic pages and web APIs',
 idea:'<p>A back end can answer in two ways. The older way builds a <b>dynamic webpage</b> on the server for each request, usually personal: when Becky opens her cart, the server builds a page listing her items.</p>'+
  '<p>The modern way is a <b>web API</b>: a set of functions the front end calls over HTTP with JavaScript. A shop\'s API might return the sale items as data, and the front end draws them.</p>'+
  '<p>Many platforms fill the middle box. A C# programmer would start with ASP.NET; Express goes with Node.js, which is event-driven, uses non-blocking I/O, and has the largest package repository.</p>',
 b:'<table class="plain ch6-tab"><tr><th>Platform</th><th>Frameworks</th><th>Language</th></tr>'+
  '<tr><td>ASP.NET</td><td>Blazor, MVC, Razor Pages</td><td>C#</td></tr>'+
  '<tr><td>Java</td><td>Spring Boot, Jakarta EE</td><td>Java</td></tr>'+
  '<tr class="ch6-on"><td>Node.js</td><td>Express, NestJS</td><td>JavaScript</td></tr>'+
  '<tr><td>PHP</td><td>Laravel, Symfony, CodeIgniter</td><td>PHP</td></tr>'+
  '<tr><td>Python</td><td>Django, Flask, FastAPI</td><td>Python</td></tr></table>',
 key:'Dynamic page: built on the server per request. Web API: functions the front end calls over HTTP with JavaScript.'},

{id:'databases',s:1,t:'Full stack and Node.js',h:'Where the data sits',
 idea:'<p>Behind the back end sits the database. A <b>relational</b> database (MySQL, PostgreSQL, Oracle, SQL Server) keeps rows in tables and is queried with SQL; a fourth product is a new <b>row</b>. A <b>document</b> database such as MongoDB, a kind of NoSQL database, keeps JSON documents in a collection.</p>'+
  '<p>Both queries below ask for products under 900 and both find the Laptop and the Tablet. The difference shows when a product brings a field nobody planned, like <code>color</code>: the document database stores it, while an SQL <code>INSERT</code> fails because the table has no color column.</p>'+
  '<p>Databases get their own chapter; here they only complete the map.</p>',
 b:'<div class="ch6-db"><div><p class="ch6-lbl">Relational: product table</p><table class="plain ch6-tab"><tr><th>id</th><th>title</th><th>price</th></tr><tr class="hit"><td>123</td><td>Laptop</td><td>350.99</td></tr><tr><td>445</td><td>Smart TV</td><td>1199.99</td></tr><tr class="hit"><td>876</td><td>Tablet</td><td>499.99</td></tr></table><p class="hit-key">Marked: the rows the query returns</p>'+
  ch6_pre(['SELECT * FROM product WHERE price < 900;'])+'</div>'+
  '<div><p class="ch6-lbl">Document: products collection</p>'+ch6_pre(['[','  { _id: 123, title: "Laptop", price: 350.99 },','  { _id: 445, title: "Smart TV", price: 1199.99 },','  { _id: 876, title: "Tablet", price: 499.99 }',']','','db.products.find({ price: { $lt: 900 } })'],[2,4])+'</div></div>',
 key:'Relational: tables, rows, SQL. Document (NoSQL): JSON documents, MongoDB.'},

{id:'node-runtime',s:1,t:'Full stack and Node.js',h:'Node.js: JavaScript outside the browser',
 idea:'<p><b>Node.js</b> is a JavaScript runtime used mostly for server-side apps. Node programs are written in JavaScript but do not run in the browser, and Node runs on Windows, macOS and Linux. Its strengths: non-blocking I/O for heavy loads, one language on client and server, easy modules (npm has over a million), and a natural fit with JSON and MongoDB.</p>'+
  '<p>Typed alone, <code>node</code> opens an interactive shell that prints the value of everything you enter, so a <code>console.log</code> shows its text and then <code>undefined</code>, the value of the call itself. <code>.exit</code> leaves. <code>node hello.js</code> does not open the shell: it runs the file.</p>',
 b:ch6_term(['$ node','> console.log("Hello, Node.js!")','Hello, Node.js!','undefined','> x = 2','2','> .exit','','$ node hello.js','Hello, Node.js!','Hello, Node.js!','Hello, Node.js!','Hello, Node.js!','Hello, Node.js!'])+
  '<p class="ch6-lbl">hello.js</p>'+ch6_pre(['for (let i = 0; i < 5; i++) {','   console.log("Hello, Node.js!");','}']),
 key:'node alone opens the shell (it echoes every value, even undefined); node file.js runs the file.'},

{id:'http-server',s:1,t:'Full stack and Node.js',h:'A web server in six lines',
 idea:'<p>To become a server, a program imports the built-in http module with <span data-wl="line:2"><code>require("http")</code></span>. <span data-wl="step:3"><code>createServer()</code></span> makes a server object and stores the callback; nothing listens yet. <span data-wl="step:4"><code>listen(3000)</code></span> starts it, so <code>http://localhost:3000/</code> reaches it (port 8080 would be <code>http://localhost:8080/</code>).</p>'+
  '<p>Each request runs the callback once. <span data-wl="step:7"><code>writeHead</code></span> sets the status code and Content-Type, <span data-wl="step:8"><code>write</code></span> adds HTML, and <span data-wl="step:9"><code>end</code></span> finishes the response. The server keeps running until Ctrl+C. Step through it, then send the request.</p>',
 b:'<div id="ch6-http"></div>',after:'ch6_http',
 key:'createServer(callback) builds the server, listen(port) starts it, and per request writeHead sets the status, write adds the body, end sends.'},

{id:'bare-server',s:1,t:'Full stack and Node.js',h:'What the bare server cannot do',
 idea:'<p>Send <code>/anything?x=1</code> or <code>/favicon.ico</code>: every path gets the same 200 page, because nothing in the callback looks at <code>request.url</code>. A real browser also asks for <code>/favicon.ico</code> on its own, so one visit can run the callback twice.</p>'+
  '<p>Now pick the version <span data-wl="line:7">without <code>response.end()</code></span>. No error, no 404: status 200 and the heading do reach the browser, but the response is never finished, so the page keeps loading forever. And without <code>writeHead</code> the status is still 200, only no Content-Type is sent.</p>'+
  '<p>Routing every path by hand would be slow. That is the job Express will take over.</p>',
 b:'<div id="ch6-bare"></div>',after:'ch6_bare',
 key:'The http callback answers every path the same way; forgetting end() leaves the response unfinished, so the page never stops loading.'},

{id:'check-http',s:1,t:'Check · The http server',h:'Starting to listen',
 q:'In the http server, which call makes the server start accepting requests on port 3000?',
 o:['None: running <code>node server.js</code> starts it','<code>createServer(callback)</code>','<code>listen(3000)</code>','<code>response.writeHead(200, ...)</code>'],a:2,
 why:'<code>listen(3000)</code> starts listening. Until then the server object exists but no request can reach it.',
 miss:{0:{why:'That expects running the file to start the server by itself. The file only builds it until a line tells it to listen.',tag:'server-runs-itself'},1:{why:'That expects building the server to open the port. createServer only stores the callback.',tag:'createserver-listens'},3:{why:'That mixes setup with handling. writeHead runs for a request that has already arrived.',tag:'writehead-starts-server'}},
 whyNot:{0:'Running the file only runs its lines; without a listen call the server object never opens a port and Node exits.',1:'createServer builds the server object and stores the callback; it does not listen.',3:'writeHead runs inside the callback, for a request that has already arrived, and sets the status code.'},
 hint:'Which line has the port number in it?',src:'book activity 6.2.4'},

/* ===================== 2 npm and packages ===================== */
{id:'npm-local-global',s:2,t:'npm and packages',h:'Projects, packages and npm',
 idea:'<p>A <b>project</b> is a folder of JavaScript files, packages and configuration. A <b>package</b> is a folder with one or more modules and a package.json file; every npm package has one.</p>'+
  '<p><b>npm</b>, installed with Node, fetches packages in two modes. <b>Local</b> (<code>npm install underscore</code>) puts the package in the project\'s <code>node_modules</code>: right for a dependency the project needs to run. <b>Global</b> (<code>-g</code> or <code>--global</code>) puts it in <code>{prefix}/node_modules</code>, not in <code>{prefix}</code> itself: right for command-line tools. <code>npm config get prefix</code> shows the prefix.</p>'+
  '<p>One such tool is <b>nodemon</b>, which restarts your server whenever a project file changes.</p>',
 b:ch6_term(['$ npm install nodemon -g          global: {prefix}/node_modules','$ nodemon myproject/server.js','[nodemon] starting `node myproject/server.js`','','$ cd myproject','$ npm install underscore          local: myproject/node_modules','$ npm list','myproject@ some/path/myproject','└── underscore@1.13.6'])+
  ch6_pre(['myproject','├── node_modules','│   └── underscore','├── package.json','├── package-lock.json','└── server.js']),
 key:'Local install: the project\'s node_modules, for dependencies. Global (-g): {prefix}/node_modules, for tools like nodemon.'},

{id:'npm-commands',s:2,t:'npm and packages',h:'npm commands and require',
 idea:'<p>Each npm command works locally, or globally with <code>-g</code>: <code>npm list</code> shows local packages only, <code>npm list -g</code> the global ones; to change an installed package use <code>update</code>, not <code>install</code>; and a local package is removed without <code>-g</code>.</p>'+
  '<p>In code, <code>require()</code> imports a module. Name the variable after the module (<code>http</code> for "http"), except underscore, which is by habit <code>_</code>. In the Dice Roll server, <code>_.random(1, 6)</code> sits inside the loop, so each of the five paragraphs gets its own roll.</p>',
 b:'<table class="plain ch6-tab"><tr><th>Command</th><th>Example</th></tr>'+
  '<tr><td>install</td><td><code>npm install nodemon -g</code></td></tr><tr><td>list</td><td><code>npm list</code> / <code>npm list -g</code></td></tr>'+
  '<tr><td>update</td><td><code>npm update lodash</code></td></tr><tr><td>uninstall</td><td><code>npm uninstall lodash</code></td></tr><tr><td>config</td><td><code>npm config get prefix</code></td></tr></table>'+
  ch6_pre(['const http = require("http");','const _ = require("underscore");','','http.createServer(function(request, response) {','   response.writeHead(200, {"Content-Type": "text/html"});','   response.write("<title>Dice Roll</title>\\n");','   for (let i = 0; i < 5; i++) {','      let randNum = _.random(1, 6);','      response.write("<p>" + randNum + "</p>\\n");','   }','   response.end();','}).listen(3000);'],[8]),
 key:'install, list, update, uninstall: local by default, global with -g. require("underscore") is stored in _.'},

{id:'package-json',s:2,t:'npm and packages',h:'package.json and the caret',
 idea:'<p><b>package.json</b> describes the project: name, version, description, main, scripts, dependencies, author, license (and may list contributors, homepage and bugs). <code>npm init</code> writes one by asking questions. <code>npm install express</code> adds express to <code>"dependencies"</code>, and on a fresh copy plain <code>npm install</code> installs everything listed. The <code>"start"</code> script lets <code>npm start</code> run <code>node server.js</code>.</p>'+
  '<p>Versions are <b>major.minor.patch</b>. <code>^1.9.1</code> means the highest version with the same major number, at or above 1.9.1. <b>package-lock.json</b> pins the exact version installed, so if it says 1.9.1, every machine gets 1.9.1. The two files may show different versions. Type a version to test the caret.</p>',
 b:'<div id="ch6-caret"></div>',after:'ch6_caret',
 key:'^1.9.1 accepts any 1.x.x at or above 1.9.1, never 2.0.0; package-lock.json pins the exact version.'},

{id:'check-npm',s:2,t:'Check · npm',h:'Where a global install goes',
 q:'Where does <code>npm install grunt -g</code> put the grunt package?',
 o:['The project\'s <code>node_modules</code> folder','<code>{prefix}/node_modules</code>','<code>{prefix}</code>','<code>node_modules</code> in your home folder'],a:1,
 why:'<code>-g</code> is global mode: packages go to <code>{prefix}/node_modules</code>, where <code>{prefix}</code> comes from npm\'s configuration.',
 miss:{0:{why:'That treats -g like a normal install. Without -g npm installs into the project; -g means global.',tag:'global-install-local'},2:{why:'That expects packages to sit loose in the prefix folder, with no package folder around them.',tag:'global-prefix-path'},3:{why:'That reads global as "my home folder". npm uses its configured prefix.',tag:'global-home-folder'}},
 whyNot:{0:'That is local mode, used without -g.',2:'Close, but npm adds a node_modules folder under the prefix.',3:'Global does not mean your home folder: npm uses its configured prefix, and installs under {prefix}/node_modules.'},
 hint:'Global mode has its own node_modules folder.',src:'book activity 6.2.5'},

/* ===================== 3 Modules ===================== */
{id:'why-modules',s:3,t:'Modules',h:'Two files, one name',
 idea:'<p>A travel site splits its code into <code>flights.js</code> and <code>hotels.js</code>, and both declare <code>const max = 10</code>. Loaded with two plain script tags, both files share one global scope, so the browser reports that <code>max</code> has already been declared, and <code>hotels.js</code> does not run at all. Watch the console.</p>'+
  '<p>A <b>module</b> fixes this. Each module file keeps its own names and <b>exports</b> only what others need (<code>export { purchaseTicket };</code>). The two <code>max</code> constants no longer collide, not because one was deleted, but because neither is exported.</p>'+
  '<p>Browsers use <b>ES modules</b>; Node\'s <code>require</code> uses the <b>CommonJS</b> format.</p>',
 b:'<div id="ch6-clash"></div>',after:'ch6_clash',
 key:'Plain scripts share one global scope; modules keep their own names and share only what they export.'},

{id:'exporting',s:3,t:'Modules',h:'Exporting: named and default',
 idea:'<p><code>hello.js</code> exports two <b>named</b> items. List them in braces, <code>export { sayHello, sayHi };</code>, or put <code>export</code> in front of a declaration: <code>export const name = "Alex";</code>.</p>'+
  '<p><code>goodbye.js</code> has one <b>default</b> export, written without braces. A file may have only one default: a second <code>export default</code> is a syntax error. A plain function added to the file is fine, it is simply not exported.</p>'+
  '<p>The table shows what each line does when the file is loaded.</p>',
 b:'<div class="ch6-two"><div><p class="ch6-lbl">hello.js</p>'+ch6_pre(['function sayHello() {','   alert("Hello!");','}','function sayHi() {','   alert("Hi!");','}','export { sayHello, sayHi };'],[7])+'</div>'+
  '<div><p class="ch6-lbl">goodbye.js</p>'+ch6_pre(['function sayGoodbye() {','   alert("Goodbye!");','}','export default sayGoodbye;'],[4])+'</div></div>'+
  '<table class="plain ch6-tab ch6-nm"><tr><th>Line</th><th>Result</th></tr>'+
  '<tr><td><code>export const name = "Alex";</code></td><td class="ok">exports name</td></tr>'+
  '<tr><td><code>const export name = "Alex";</code></td><td class="bad">SyntaxError</td></tr>'+
  '<tr><td><code>export sayHi;</code></td><td class="bad">SyntaxError (a name needs braces)</td></tr>'+
  '<tr><td><code>function sayAdios() {...}</code> in goodbye.js</td><td class="ok">fine, not exported</td></tr>'+
  '<tr><td><code>export default function sayAdios() {...}</code> in goodbye.js</td><td class="bad">SyntaxError: Duplicate export of \'default\'</td></tr></table>',
 key:'Named exports go in braces (or export before a declaration); one default per file, without braces.'},

{id:'importing',s:3,t:'Modules',h:'Importing in the page',
 idea:'<p>The page imports what the modules export. Named items need the same braces: <code>import { sayHello, sayHi } from "./hello.js";</code>. The default needs none, and the local name is your choice: <code>import sayGoodbye from "./goodbye.js";</code> (<code>import bye from ...</code> works too).</p>'+
  '<p>Three conditions make it run. The script tag needs <code>type="module"</code>. Each path starts with <code>./</code>, meaning "the same folder as this page". And the files must come from a web server: the browser downloads each module when it reaches the import, and it refuses to do that for a page opened as <code>file://</code>. Our Express server will serve them from <code>public</code>.</p>',
 b:'<p class="ch6-lbl">public/index.html</p>'+ch6_pre(['<!DOCTYPE html>','<html lang="en">','<head><title>Module Demo</title></head>','<body>','   <h1>Module Demo</h1>','   <script type="module">','      import { sayHello, sayHi } from "./hello.js";','      import sayGoodbye from "./goodbye.js";','      sayHello();','      sayHi();','      sayGoodbye();','   <\/script>','</body>','</html>'],[6,7,8])+
  ch6_cap('Served at http://localhost:3000/index.html, the page shows three alerts in order: Hello!, Hi!, Goodbye!'),
 key:'import { a, b } for named items, import x for the default; type="module", ./ paths, and a web server.'},

{id:'module-breaks',s:3,t:'Modules',h:'Which alerts survive a broken module?',
 idea:'<p>Small edits break the demo in two different ways, and the difference is the exam\'s favourite question.</p>'+
  '<div class="after-guess"><p>Some errors happen <b>before any line runs</b>. The browser first loads every module and checks every import, so a missing export, a missing <code>type="module"</code> or a path without <code>./</code> stops the page with no alert at all.</p>'+
  '<p>Others happen <b>at the call</b>. If the page simply forgets to import <code>sayHi</code>, everything loads, <code>sayHello()</code> runs, and only the call <code>sayHi()</code> fails. An unused import is no error at all.</p></div>'+
  '<p>Guess, then try each change.</p>',
 b:'<div id="ch6-mods"></div>',after:'ch6_mods',
 key:'A missing export, missing type="module" or missing ./ fails before any line runs; a missing import fails only at the call.'},

{id:'check-modules',s:3,t:'Check · Modules',h:'Importing the default',
 q:'Which line imports the default export of <code>goodbye.js</code> in the module demo page?',
 o:['<code>import { sayGoodbye } from "./goodbye.js";</code>','<code>import sayGoodbye from "./goodbye.js";</code>','<code>import default sayGoodbye from "./goodbye.js";</code>','<code>import sayGoodbye from "goodbye.js";</code>'],a:1,
 why:'A default import has no braces, and the path starts with <code>./</code>.',
 miss:{0:{why:'That asks for a named export. Braces import names, not the default.',tag:'default-vs-named-import'},2:{why:'That copies default from the export line. The word default belongs only in the export.',tag:'import-default-keyword'},3:{why:'That drops ./ from the path. Without it, the browser cannot resolve the file.',tag:'import-relative-dot'}},
 whyNot:{0:'Braces ask for a named export called sayGoodbye, which goodbye.js does not have: SyntaxError before anything runs.',2:'default belongs in the export line, not the import.',3:'Without ./ the browser cannot resolve the path: "Failed to resolve module specifier".'},
 hint:'Default: no braces. Paths: same folder.',src:'book activity 6.3.4'},

/* ===================== 4 Express ===================== */
{id:'express-static',s:4,t:'Express',h:'Express: a server from a folder',
 idea:'<p>Express is a Node.js framework for web apps and web APIs, installed with <code>npm install express</code>. <code>express()</code> creates the app object; it does not start anything.</p>'+
  '<p><span data-wl="line:server.js:5"><code>app.use(express.static("public"))</code></span> serves files from the <code>public</code> folder: <code>/hello.html</code> returns <code>public/hello.html</code>, with no "public" in the URL. An image <code>images/dog.jpg</code> must sit inside <code>public</code> too. <span data-wl="line:server.js:8"><code>app.listen(3000, ...)</code></span> starts the server and then logs.</p>'+
  '<p>Ask for <code>/bye.html</code>, which does not exist: Express answers 404 by itself.</p>',
 b:'<div id="ch6-static"></div>',after:'ch6_static',
 key:'express() makes the app; express.static("public") serves that folder\'s files; listen starts the server; a missing file gets 404.'},

{id:'routes',s:4,t:'Express',h:'Routes: a method and a path',
 idea:'<p>A folder of files cannot say hello by name. A <b>route</b> pairs an HTTP method and a path with a callback: <code>app.method(path, callback)</code>, where the callback gets <code>req</code> and <code>res</code>. <span data-wl="line:4"><code>app.get("/hello", ...)</code></span> answers only GET requests for /hello, <span data-wl="line:8"><code>app.post("/goodbye", ...)</code></span> only POSTs to /goodbye.</p>'+
  '<p>Send <code>POST /hello</code>: it matches neither, so Express sends 404 <code>Cannot POST /hello</code>. The path is only the path, never <code>"http://localhost:3000/hello"</code>. By default Express matching ignores <span data-wl="line:4">letter case and one trailing slash</span>, but not extra letters: try <code>/Hello</code>, <code>/hello/</code> and <code>/hellooo</code>.</p>',
 b:'<div id="ch6-routes"></div>',after:'ch6_routes',
 key:'A route matches on method AND path; no match gives 404 "Cannot METHOD /path". /Hello and /hello/ match /hello; /hellooo does not.'},

{id:'check-routes',s:4,t:'Check · Routes',h:'Which URL reaches the droids?',
 q:'The app runs on port 3000. Which URL gets the droids message?<pre class="code">app.get("/droids", function(req, res) {\n   res.send("These aren\'t the droids you\'re looking for.");\n});</pre>',
 o:['<code>http://localhost/droids</code>','<code>http://localhost:3000/droidssss</code>','<code>http://localhost:3000/Droids</code>'],a:2,
 why:'Express matches paths without regard to letter case by default, so <code>/Droids</code> reaches <code>/droids</code>.',
 miss:{0:{why:'That leaves out the port. With no port the browser uses 80, where this server is not listening.',tag:'url-default-port'},1:{why:'That expects a path to match by prefix. Extra letters make a different path.',tag:'route-prefix-match'}},
 whyNot:{0:'No port means port 80, where this server is not listening.',1:'Extra letters make a different path: 404 Cannot GET /droidssss.'},
 hint:'Check the port first, then the path.',src:'book activity 6.4.4'},

{id:'sending',s:4,t:'Express',h:'What a route sends back',
 idea:'<p>The <code>res</code> methods decide the status and the Content-Type. <code>res.send("&lt;h1&gt;...")</code> sends a string as <b>text/html</b>. <code>res.json(object)</code> encodes the object as JSON and sends <b>application/json</b>. <code>res.status(404)</code> sets the status before the send, and can be chained: <code>res.status(404).json({...})</code>. Without it the status is 200.</p>'+
  '<p>Pick each request and read the status line and the Content-Type in the network list. Beyond the textbook: <code>res.send</code> with an object also sends JSON, and calling send twice throws "Cannot set headers after they are sent", while the browser keeps the first answer.</p>',
 b:'<div id="ch6-send"></div>',after:'ch6_send',
 key:'res.send(string) gives text/html, res.json(obj) gives application/json, res.status(code) sets the status; the default is 200.'},

{id:'middleware',s:4,t:'Express',h:'Middleware: a stop on the way in',
 idea:'<p>Between the request arriving and a route answering, <b>middleware</b> can examine or change <code>req</code> and <code>res</code>. It is a function with three parameters, <code>(req, res, next)</code>, enabled for every request by <span data-wl="line:7"><code>app.use()</code></span>.</p>'+
  '<p>logRequest <span data-wl="line:4">prints the method and path</span>, then <span data-wl="line:5">calls <code>next()</code></span> so the request moves on to the /hello route. Send <code>GET /</code>: the logger still prints "Request: GET for /" even though no route matches and the browser gets a 404. <code>req.path</code> leaves out the query string, so <code>/hello?name=Bob</code> logs "for /hello".</p>'+
  '<p><code>express.static</code> is middleware too.</p>',
 b:'<div id="ch6-mw"></div>',after:'ch6_mw',
 key:'Middleware is (req, res, next); app.use enables it for every request; next() passes the request on.'},

{id:'order-rule',s:4,t:'Express',h:'What if the logger moves below the route?',
 idea:'<p>One rule explains every middleware puzzle. Express keeps the <code>use</code> and route functions in a list, <b>in the order the code added them</b>. Each request walks down the list. A middleware that calls <code>next()</code> passes it on; a route whose method and path match sends the response.</p>'+
  '<p>Each column of the model is one request walking down the list. Guess first: what does the terminal show when the logger moves below the route? Then try the other orders.</p>'+
  '<div class="after-guess"><p>The walk <b>stops</b> at the first function that sends, so anything below it never runs for that request. If nothing sends, Express sends its own 404.</p></div>',
 b:'<div id="ch6-pipe"></div>',after:'ch6_pipe',
 key:'Express walks use and route functions top to bottom and stops at the first one that sends; code placed after it never runs for that request.'},

{id:'check-middleware',s:4,t:'Check · Middleware',h:'Logging a request nobody handles',
 q:'logRequest is enabled with <code>app.use</code> above <code>app.get("/hello", ...)</code>. What does a GET request for <code>/</code> print in the terminal?',
 o:['<code>Request: GET for /</code>','<code>Request: GET for /hello</code>','Nothing: no route matches /'],a:0,
 why:'Middleware added with <code>app.use</code> runs for every request, before any route is checked. It prints the request\'s own path, then the request finds no route and gets 404.',
 miss:{1:{why:'That expects req.path to be the path of the route below. It is the path of this request.',tag:'req-path-route'},2:{why:'That expects middleware to run only when a route matches.',tag:'middleware-needs-route'}},
 whyNot:{1:'req.path is the path of this request, which is /.',2:'The logger runs before Express knows whether a route matches.'},
 hint:'Does app.use care about the path?',src:'book activity 6.4.5'},

{id:'forgetting-next',s:4,t:'Express',h:'Forgetting next(): what does the browser get?',
 idea:'<p>Here <code>logRequest</code> prints its line and then simply returns: there is <span data-wl="line:5">no <code>next()</code></span>.</p>'+
  '<p>Guess what the browser gets, then send <code>GET /hello</code> and look at the status.</p>'+
  '<div class="after-guess"><p>Express never moves on, the route never runs, and no one sends anything, so the browser keeps waiting.</p>'+
  '<p>Not calling <code>next()</code> is fine when the middleware sends the answer itself. A guard that ends with <code>res.status(403).send("Forbidden")</code> stops the request on purpose, and the route never runs. A middleware must do one of the two: call <code>next()</code> or send.</p></div>',
 b:'<div id="ch6-nonext"></div>',after:'ch6_nonext',
 key:'Middleware must call next() or send a response; doing neither leaves the request hanging with no error and no 404.'},

{id:'morgan',s:4,t:'Express',h:'Ready-made middleware',
 idea:'<p>Writing your own logger is rarely needed. Third parties publish middleware on npm: <code>npm install morgan</code>, then <code>app.use(morgan("dev"))</code>. Each line shows method, path, status, time and body length, so a 404 is easy to spot.</p>'+
  '<table class="plain ch6-tab ch6-sm"><tr><td>morgan</td><td>logs HTTP requests</td></tr><tr><td>cookie-parser</td><td>parses the Cookie header</td></tr><tr><td>errorhandler</td><td>aids debugging in development</td></tr>'+
  '<tr><td>csurf</td><td>protects against CSRF attacks</td></tr><tr><td>compression</td><td>compresses response bodies</td></tr><tr><td>express-session</td><td>keeps session data on the server</td></tr></table>',
 b:'<div id="ch6-morgan"></div>',after:'ch6_morgan',
 key:'Third-party middleware is installed with npm and enabled with app.use: morgan logs, csurf guards against CSRF, express-session keeps sessions.'},

/* ===================== 5 Request data ===================== */
{id:'query',s:5,t:'Request data',h:'Data in the URL: what reaches req.query?',
 idea:'<p>Now the server needs the user\'s data, and it arrives in three places. The first is the <b>query string</b>, everything after <code>?</code>. Express parses it for free into <code>req.query</code>: <code>/hello?name=Bob&amp;age=21</code> gives <code>req.query.name</code> "Bob" and <code>req.query.age</code> "21". It is <code>req</code>, never <code>res.query</code>, and the query string does not change which route matches.</p>'+
  '<p>Guess the page for <code>name=Doctor+Who</code>, then try a request with no name at all. Beyond the textbook: keys are case-sensitive (<code>Name=Bob</code> leaves <code>name</code> undefined) and every value is a string, so <code>req.query.age + 1</code> gives "211".</p>',
 b:'<div id="ch6-query"></div>',after:'ch6_query',
 key:'Query string values are in req.query without any setup; a missing one is undefined, + in the URL becomes a space, values are strings.'},

{id:'check-query',s:5,t:'Check · Query strings',h:'Reading the city',
 q:'The URL is <code>/weather?city=Dallas</code>. How does the route callback read the city?',
 o:['<code>req.query.city</code>','<code>res.query.city</code>','<code>req.params.city</code>','<code>req.body.city</code>'],a:0,
 why:'Query string values belong to the request, in <code>req.query</code>.',
 miss:{1:{why:'That looks on the response. Everything the browser sent belongs to req.',tag:'req-vs-res'},2:{why:'That mixes query strings with route parameters. params come from :name parts of the path.',tag:'query-vs-params'},3:{why:'That looks in the request body. A query string is part of the URL.',tag:'query-vs-body'}},
 whyNot:{1:'res is the response being built; it has no query.',2:'req.params holds values from :name parts of the route path, and this route has none.',3:'req.body holds data sent in the request body, such as a posted form, not the URL.'},
 hint:'Which object is the incoming request?',src:'book activity 6.5.3'},

{id:'form-post',s:5,t:'Request data',h:'Data in a form: req.body',
 idea:'<p>The second place is the request <b>body</b>. The form in <code>hello.html</code> has <span data-wl="line:public/hello.html:5"><code>method="post" action="/hello"</code></span>, so Submit sends <code>POST /hello</code> with Content-Type <code>application/x-www-form-urlencoded</code> and the body <code>name=Tamika&amp;age=24</code>; the names come from the inputs\' <code>name</code> attributes.</p>'+
  '<p><span data-wl="line:server.js:5"><code>express.urlencoded()</code></span> is middleware that parses exactly that kind of body into <code>req.body</code>. Type <span data-wl="act:type input[name=name] Tamika">Tamika</span> and <span data-wl="act:type input[name=age] 24">24</span>, then <span data-wl="act:click input[type=submit]">submit</span>; an empty name gives "Hello, !". The values are strings: <code>req.body.age</code> is "24".</p>',
 b:'<div id="ch6-form"></div>',after:'ch6_form',
 key:'A posted form arrives URL-encoded in the body; express.urlencoded() parses it into req.body.'},

{id:'no-parser',s:5,t:'Request data',h:'Two requests, and one missing line',
 idea:'<p>The form takes two requests: <span data-wl="msg:1">GET /hello.html</span>, answered by <code>express.static</code>, and then <span data-wl="msg:2">POST /hello</span>, which passes the parser and reaches the route. The sequence diagram shows both.</p>'+
  '<p>Now pick the version without <code>express.urlencoded</code>. Nothing parses the body, <code>req.body</code> stays <code>undefined</code>, and reading <code>req.body.name</code> throws a TypeError, so the browser gets a 500 error page.</p>'+
  '<p>Beyond the textbook: a JavaScript <code>fetch</code> that sends JSON needs <code>app.use(express.json())</code> instead, which fills <code>req.body</code> with real numbers and booleans. The next chapter uses it.</p>',
 b:'<div id="ch6-noparse"></div>',after:'ch6_noparse',
 key:'Without express.urlencoded, req.body is undefined and req.body.name throws: 500. JSON bodies need express.json().'},

{id:'params',s:5,t:'Request data',h:'Data in the path: req.params',
 idea:'<p>The third place is the path itself. A colon in the route names a <b>route parameter</b>: <span data-wl="line:3"><code>/users/:username</code></span> matches <code>/users/jblack</code> and puts "jblack" in <code>req.params.username</code>.</p>'+
  '<p>One parameter is exactly one non-empty path segment. So <code>/users/</code> is a 404 (not "Profile for "), and so are <code>/users/a/b</code> and <code>/user/jblack</code>. The name after the colon is the key: <code>/city/:cityName</code> fills <code>req.params.cityName</code>, while <code>req.params.city</code> is <code>undefined</code>. Values arrive decoded, so <code>%20</code> becomes a space.</p>'+
  '<p class="muted">Many references, including the course textbook, show <code>/user/jblack</code> reaching this route; running it shows 404. On an exam, answer from the question\'s own code.</p>',
 b:'<div id="ch6-params"></div>',after:'ch6_params',
 key:'/users/:username puts one non-empty path segment into req.params.username; the key is the name after the colon.'},

{id:'check-params',s:5,t:'Check · Route parameters',h:'An empty username',
 q:'With <code>app.get("/users/:username", ...)</code> sending <code>"&lt;h1&gt;Profile for " + username + "&lt;/h1&gt;"</code>, what does a request for <code>/users/</code> get?',
 o:['A page saying "Profile for "','A page saying "Profile for undefined"','404 <code>Cannot GET /users/</code>'],a:2,
 why:'A route parameter must match a non-empty segment. <code>/users/</code> has none, so the route does not match and Express sends its 404.',
 miss:{0:{why:'That expects a parameter to match an empty segment and hold "".',tag:'param-matches-empty'},1:{why:'That expects the route to run with the parameter missing, so it reads undefined.',tag:'param-matches-empty'}},
 whyNot:{0:'That would need the parameter to match an empty string; it cannot.',1:'The callback never runs, so nothing is printed from it.'},
 hint:'Does /users/ match /users/:username at all?',src:'book activity 6.5.6'},

{id:'app-param',s:5,t:'Request data',h:'app.param and a JSON answer',
 idea:'<p><span data-wl="line:3"><code>app.param("zip", ...)</code></span> is middleware for one parameter: it runs before any route whose path has <code>:zip</code>, once per request, and its fourth argument is the value. It can look the value up and attach the result to <code>req</code>, then it must call <span data-wl="line:7"><code>next()</code></span>.</p>'+
  '<p>For ZIP 80015 the route sends <code>res.json(req.forecast)</code>: the JSON text <code>{"high":95,"low":72}</code>, not a styled page. Any other ZIP gets <code>res.status(404).json(...)</code>. Remove <code>next()</code> and the request hangs. This is the web API from the first slide: a front end can now ask for the forecast.</p>',
 b:'<div id="ch6-param"></div>',after:'ch6_param',
 key:'app.param(name, function(req, res, next, value)) runs before routes with :name and must call next(); res.json sends JSON.'},

/* ===================== 6 Mixed review ===================== */
{id:'myproject',s:6,t:'Mixed review',h:'The whole myproject server',
 idea:'<p>Here is the finished server, the way an exam booklet shows an app: <code>server.js</code>, <code>package.json</code> and the form page in <code>public</code>. Read it top to bottom as Express does: morgan, static files, the form parser, logRequest, then the routes.</p>'+
  '<p>Before you send each request, say three things: which function sends the answer, what the terminal prints, and where the user\'s data is read from. Notice that <code>GET /hello.html</code> is answered by <code>express.static</code> and never reaches logRequest, while every request that passes static is logged twice, once by morgan and once by logRequest.</p>',
 b:'<div id="ch6-app"></div>',after:'ch6_app',
 key:'Read a server top to bottom: the first function that sends decides the answer; everything below it never runs for that request.'},

{id:'summary',s:6,t:'Mixed review',h:'Where does the data live?',
 idea:'<p>The chapter\'s three data places side by side, and the setup each one needs. Swapping these, or writing <code>res.</code> for <code>req.</code>, is the most common slip.</p>'+
  '<p>Around them stand the rules from the whole chapter: the order rule and <code>next()</code>, method plus path for routes, <code>send</code> versus <code>json</code>, and the browser\'s module rules.</p>',
 b:'<table class="plain ch6-tab ch6-nm"><tr><th>Data</th><th>Example</th><th>Read with</th><th>Setup</th></tr>'+
  '<tr><td>after <code>?</code> in the URL</td><td><code>/hello?name=Bob</code></td><td><code>req.query.name</code></td><td>none</td></tr>'+
  '<tr><td>posted form body</td><td><code>name=Tamika&amp;age=24</code></td><td><code>req.body.name</code></td><td><code>express.urlencoded()</code></td></tr>'+
  '<tr><td>path segment</td><td><code>/users/jblack</code></td><td><code>req.params.username</code></td><td><code>/users/:username</code></td></tr></table>'+
  ch6_journey(true)+ch6_cap('All three are strings. JSON bodies use express.json() instead of express.urlencoded().'),
 key:'URL after ? is req.query; a posted form is req.body (needs express.urlencoded); a :name path segment is req.params.'},

{id:'concept-index',s:6,t:'Concept index',h:'Jump to the slide that explains each idea',
 idea:'<p>Each idea has one home slide. Use this list to jump back when you revise.</p>',
 b:'<table class="plain"><tr><th>Idea</th><th>Home slide</th></tr>'+
  '<tr><td>Front end, back end, full stack</td><td>Front end, back end, database</td></tr>'+
  '<tr><td>Library, framework, accessible UI</td><td>Libraries and frameworks</td></tr>'+
  '<tr><td>Dynamic webpage, web API, platforms</td><td>Dynamic pages and web APIs</td></tr>'+
  '<tr><td>Relational vs document database</td><td>Where the data sits</td></tr>'+
  '<tr><td>node shell, node file.js</td><td>Node.js: JavaScript outside the browser</td></tr>'+
  '<tr><td>require("http"), createServer, listen, writeHead, write, end</td><td>A web server in six lines</td></tr>'+
  '<tr><td>No routing, missing end()</td><td>What the bare server cannot do</td></tr>'+
  '<tr><td>Project, package, local and global npm, nodemon</td><td>Projects, packages and npm</td></tr>'+
  '<tr><td>npm list, update, uninstall, require naming</td><td>npm commands and require</td></tr>'+
  '<tr><td>package.json, scripts, ^ caret, package-lock.json</td><td>package.json and the caret</td></tr>'+
  '<tr><td>Why modules, ES modules vs CommonJS</td><td>Two files, one name</td></tr>'+
  '<tr><td>export { }, export default</td><td>Exporting: named and default</td></tr>'+
  '<tr><td>import, type="module", ./, web server</td><td>Importing in the page</td></tr>'+
  '<tr><td>Missing export, import, type or ./</td><td>Which alerts survive a broken module?</td></tr>'+
  '<tr><td>express(), express.static, listen, 404</td><td>Express: a server from a folder</td></tr>'+
  '<tr><td>app.get, app.post, Cannot POST</td><td>Routes: a method and a path</td></tr>'+
  '<tr><td>res.send, res.json, res.status</td><td>What a route sends back</td></tr>'+
  '<tr><td>Middleware, app.use, next</td><td>Middleware: a stop on the way in</td></tr>'+
  '<tr><td>Order of use and routes</td><td>What if the logger moves below the route?</td></tr>'+
  '<tr><td>Missing next(), early response</td><td>Forgetting next(): what does the browser get?</td></tr>'+
  '<tr><td>morgan and other middleware</td><td>Ready-made middleware</td></tr>'+
  '<tr><td>req.query</td><td>Data in the URL: what reaches req.query?</td></tr>'+
  '<tr><td>Form POST, express.urlencoded, req.body</td><td>Data in a form: req.body</td></tr>'+
  '<tr><td>Missing parser, express.json</td><td>Two requests, and one missing line</td></tr>'+
  '<tr><td>:username, req.params</td><td>Data in the path: req.params</td></tr>'+
  '<tr><td>app.param, res.json, status 404</td><td>app.param and a JSON answer</td></tr></table>'},

{id:'finish',s:6,t:'Finish',finish:true}
);
