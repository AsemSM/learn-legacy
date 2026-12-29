/* SWE 363 Chapter 6: Node.js and Express. Practice items, all generated (from:'new') in the exam's trap families and
   seeded from the textbook's activities (src, private). Every key was run: _verify/practice-keys.js on Express 5.3.0
   and 4.22.3 (same results), module and form keys in Chromium (_verify/pw). See _verify/KEYS.md. */
var QB_INFO={title:'Practice questions',chapter:'Chapter 6',skipped:''};
function ch6_q(lines){return '<pre class="code">'+ch6_esc(lines.join('\n'))+'</pre>'}
var ch6_QHTTP=['const http = require("http");','','http.createServer(function(request, response) {','   response.writeHead(200, {"Content-Type": "text/html"});','   response.write("<h1>Hello, Node.js!</h1>");','   response.end();','}).listen(3000);'];
var ch6_QMW=['const logRequest = function(req, res, next) {','   console.log(`Request: ${req.method} for ${req.path}`);','   next();','};'];
var ch6_QHELLO=['app.get("/hello", function(req, res) {','   res.send("<h1>Hello, Express!</h1>");','});'];
var ch6_QFORM=['app.post("/hello", function(req, res) {','   const html = `<h1>Hello, ${req.body.name}!</h1>','      <p>You are ${req.body.age} years old.</p>`;','   res.send(html);','});'];

QB.push(
/* ---------- Full stack and Node.js ---------- */
{id:'W6-N23',from:'new',sec:1,kind:'multi',form:'Generated: select all (zero, one or more)',src:'book activities 6.1.2, 6.1.3, 6.1.4',ansFrom:'ours',
 prompt:'<p>Which statements are true? Select all that apply.</p>',
 o:['A web app\'s front end reads data directly from the database.','React is a JavaScript library.','Express is a framework used with Node.js.','Angular uses TypeScript.','Vue.js is a JavaScript library, like React.'],a:[1,2,3],
 miss:{0:{why:'That lets the browser talk to the database. The front end asks the back end, which reads the data.',tag:'frontend-reads-db'},1:{why:'Leaving this out calls React a framework. It is a library.',tag:'react-framework'},2:{why:'Leaving this out treats Express as a library or a separate server. It is the framework built on Node.js.',tag:'express-not-framework'},3:{why:'Leaving this out assumes Angular is plain JavaScript. It is written in TypeScript.',tag:'angular-typescript'},4:{why:'That files Vue.js with React. Vue.js is a framework.',tag:'vue-library'}},
 why:'The front end asks the back end, which talks to the database. React is a library (not a framework), Express is the Node.js framework, and Angular is built with TypeScript. Vue.js, unlike React, is a framework.'},

{id:'W6-N1',from:'new',sec:1,kind:'mcq',form:'Generated: output prediction',src:'book activity 6.2.4',ansFrom:'ours',imp:1,keyWhy:'The bare http server has no routing: one callback answers every request the same way.',
 prompt:'<p>This server is running. The browser requests <code>http://localhost:3000/about</code>. What does it get?</p>'+ch6_q(ch6_QHTTP),
 o:['404, because no code handles /about','The Hello, Node.js! page, status 200','An empty page, status 200','No response: the browser keeps waiting'],a:1,
 miss:{0:{why:'That expects Node to route by path. This callback never reads request.url, so every path gets the same answer.',tag:'http-routes-by-path'},2:{why:'That expects the write to be lost. write adds the heading before end() finishes.',tag:'write-lost'},3:{why:'That expects the response to stay open. end() finishes it.',tag:'end-missing'}},
 why:'The callback runs for every request and never looks at <code>request.url</code>, so /about gets the same 200 page as /.',
 whyNot:{0:'Only a framework like Express sends 404 for unknown paths. Here the callback answers everything.',2:'write() added the heading and end() sent it, so the body is not empty.',3:'end() is called, so the response is finished and sent.'}},

{id:'W6-N2',from:'new',sec:1,kind:'fill',form:'Generated: near-miss method names',src:'book activity 6.2.4',ansFrom:'ours',
 prompt:'<p>Name the call that does each job in the http server above.</p>',
 parts:[{miss:{0:{why:'That expects loading the module to start a server. require only loads http.',tag:'require-starts-server'},1:{why:'That expects building the server to open the port. createServer only stores the callback.',tag:'createserver-listens'},3:{why:'That mixes up a response call with the server. end() finishes one response.',tag:'end-vs-listen'}},label:'Starts listening for requests',sel:['require()','createServer()','listen()','end()'],a:2},
  {miss:{0:{why:'That expects write to set the status. write adds body text only.',tag:'write-sets-status'},2:{why:'That expects end to set the status. end finishes the response.',tag:'end-sets-status'},3:{why:'That mixes server setup with a response. listen picks the port, not a status.',tag:'end-vs-listen'}},label:'Sets the status code',sel:['write()','writeHead()','end()','listen()'],a:1},
  {miss:{0:{why:'That expects write to finish the response. It only adds text; the response stays open.',tag:'write-finishes'},1:{why:'That expects the head to close the response. It only sets status and headers.',tag:'writehead-finishes'},2:{why:'That mixes server setup with a response. listen starts the server, once.',tag:'end-vs-listen'}},label:'Finishes the response',sel:['write()','writeHead()','listen()','end()'],a:3}],
 why:'<code>createServer</code> only builds the server; <code>listen</code> starts it. Inside the callback, <code>writeHead</code> sets status and type, <code>write</code> adds body text, and <code>end</code> finishes the response.'},

{id:'W6-N3',from:'new',sec:1,kind:'multi',form:'Generated: select all (zero, one or more)',src:'book activity 6.2.4 (end step)',ansFrom:'ours',
 prompt:'<p>The line <code>response.end();</code> is deleted from the http server. A browser requests <code>/</code>. Which statements are true? Select all that apply.</p>',
 o:['The browser receives status 200.','Node ends the response itself when the callback returns.','The page never finishes loading.','The callback still runs for the request.','Node prints an error saying end() was never called.'],a:[0,2,3],
 miss:{0:{why:'Leaving this out assumes nothing reaches the browser. writeHead already sent the status line.',tag:'end-missing-nothing-sent'},1:{why:'That expects Node to close the response when the callback returns. It stays open until end() is called.',tag:'end-automatic'},2:{why:'Leaving this out expects the page to finish anyway. Without end() the response never completes.',tag:'end-automatic'},3:{why:'Leaving this out expects the callback to be skipped. It runs for every request.',tag:'callback-skipped'},4:{why:'That expects Node to warn about a missing end(). It prints nothing.',tag:'end-missing-error'}},
 why:'The callback runs; <code>writeHead</code> and <code>write</code> send the status line and the heading, but without <code>end()</code> the response is never finished, so the page keeps loading. Node never closes it for you and prints no error.'},

/* ---------- npm and packages ---------- */
{id:'W6-N4',from:'new',sec:2,kind:'fill',form:'Generated: which block, which command',src:'book activity 6.2.6',ansFrom:'ours',
 prompt:'<p>A project should start its server with a short npm command.</p>'+ch6_q(['{','  "name": "my-web-server",','  "main": "server.js",','  "____": {','    "start": "node server.js"','  }','}']),
 parts:[{miss:{0:{why:'That uses main, which names the entry file, not commands.',tag:'main-vs-scripts'},1:{why:'That uses bin, which installs command-line tools. npm start reads scripts.',tag:'bin-vs-scripts'},3:{why:'That uses config, which holds setting values, not commands.',tag:'config-vs-scripts'}},label:'Block that holds "start"',sel:['main','bin','scripts','config'],a:2},
  {miss:{0:{why:'That runs a file named start with Node. Scripts are run through npm.',tag:'node-vs-npm-script'},1:{why:'That uses npx, which runs package binaries. A script runs through npm.',tag:'npx-vs-npm'},3:{why:'That uses npm exec, which runs package commands. start is a script, run with npm start.',tag:'npx-vs-npm'}},label:'Command that runs it',sel:['node start','npx start','npm start','npm exec start'],a:2}],
 why:'Commands live in <code>"scripts"</code>; <code>npm start</code> runs the <code>"start"</code> script, here <code>node server.js</code>.'},

{id:'W6-N5',from:'new',sec:2,kind:'multi',form:'Generated: select all (zero, one or more)',src:'book section on package-lock.json (caret example)',ansFrom:'ours',imp:1,keyWhy:'The caret rule decides which versions npm may install.',
 prompt:'<p>package.json lists <code>"underscore": "^1.9.1"</code> and there is no package-lock.json. Which versions may npm install? Select all that apply.</p>',
 o:['1.9.2','1.10.0','2.0.0','1.8.9','1.9.1'],a:[0,1,4],
 miss:{0:{why:'Leaving this out reads the caret as an exact version. It allows newer minor and patch versions.',tag:'caret-exact'},1:{why:'Leaving this out reads the caret as the tilde. The caret also allows a new minor version.',tag:'caret-vs-tilde'},2:{why:'That expects the caret to allow any newer version. It keeps the major number.',tag:'caret-allows-major'},3:{why:'That expects the caret to allow older versions. It starts at the listed version.',tag:'caret-allows-older'},4:{why:'Leaving this out expects the caret to need something newer. The listed version itself is allowed.',tag:'caret-excludes-base'}},
 why:'The caret keeps the major number (1) and allows anything at or above 1.9.1. 2.0.0 changes the major number; 1.8.9 is older than 1.9.1.'},

{id:'W6-N6',from:'new',sec:2,kind:'tf',form:'Generated: true or false',src:'book activities 6.2.2, 6.2.5, 6.2.6',ansFrom:'ours',
 prompt:'<p>True or false?</p>',
 st:[{miss:{why:'That expects the two files to always agree. package.json gives a range; the lock file records the exact version installed.',tag:'lock-vs-range'},t:'A project\'s package.json and package-lock.json may list different versions of the same dependency.',a:true,why:'package.json holds a range such as ^1.9.1; the lock file holds the exact version installed, such as 1.10.0.'},
  {miss:{why:'That expects npm list to include global packages. Without -g it shows the local ones only.',tag:'npm-list-global'},t:'<code>npm list</code> shows the global packages as well as the local ones.',a:false,why:'It shows local packages only; <code>npm list -g</code> shows the global ones.'},
  {miss:{why:'That treats -g like a normal install. -g installs globally, outside the project.',tag:'global-install-local'},t:'<code>npm install grunt -g</code> installs grunt into the project\'s node_modules folder.',a:false,why:'-g installs into {prefix}/node_modules.'},
  {miss:{why:'That expects install to leave package.json alone. Current npm saves the dependency by default.',tag:'install-no-save'},t:'<code>npm install mkdirp</code> adds mkdirp to the "dependencies" block of package.json.',a:true,why:'npm records every local install in dependencies (with a caret range).'},
  {miss:{why:'That mixes running a file with the shell. node with a file name runs that file; node alone opens the shell.',tag:'node-file-repl'},t:'<code>node test.js</code> opens the interactive Node.js shell.',a:false,why:'It runs test.js; plain <code>node</code> opens the shell.'}]},

/* ---------- Modules ---------- */
{id:'W6-N25',from:'new',sec:3,kind:'multi',form:'Generated: near-miss syntax, select all',src:'book activity 6.3.3',ansFrom:'ours',
 prompt:'<p>Each line is added to a module file on its own. Which ones load without a SyntaxError? Select all that apply.</p>',
 o:['<code>export const name = "Alex";</code>','<code>const export name = "Alex";</code>','<code>export sayHi;</code>','<code>export function item1() {}</code>','<code>export { sayHello, sayHi };</code>'],a:[0,3,4],
 miss:{0:{why:'Leaving this out expects export to need braces. It can sit in front of a declaration.',tag:'export-needs-braces'},1:{why:'That puts export after const. export must come first.',tag:'export-after-const'},2:{why:'That exports a bare name. A name on its own needs braces.',tag:'export-bare-name'},3:{why:'Leaving this out expects functions to be exported separately. export works in front of a function declaration.',tag:'export-needs-braces'},4:{why:'Leaving this out expects one name per export. A braced list can export several.',tag:'export-list'}},
 why:'<code>export</code> goes in front of a declaration, or before a braced list of names. A bare name after export needs braces, and export cannot sit after const.'},

{id:'W6-N8',from:'new',sec:3,kind:'mcq',form:'Generated: near-miss syntax',src:'book activity 6.3.4',ansFrom:'ours',
 prompt:'<p>goodbye.js ends with <code>export default sayGoodbye;</code>. Which import line in the module demo page works?</p>',
 o:['<code>import { sayGoodbye } from "./goodbye.js";</code>','<code>import sayGoodbye from "goodbye.js";</code>','<code>import default from "./goodbye.js";</code>','<code>import bye from "./goodbye.js";</code>'],a:3,
 miss:{0:{why:'That asks for a named export. Braces import names, not the default.',tag:'default-vs-named-import'},1:{why:'That drops ./ from the path. Without it, the browser cannot resolve the file.',tag:'import-relative-dot'},2:{why:'That copies default from the export line. An import needs a local name instead.',tag:'import-default-keyword'}},
 why:'A default import has no braces, and its local name is your choice: <code>bye</code> works, called as <code>bye()</code>.',
 whyNot:{0:'Braces ask for a named export called sayGoodbye, which goodbye.js does not have: SyntaxError before anything runs.',1:'Without ./ the browser cannot resolve the module: "Failed to resolve module specifier".',2:'default is a keyword, not a name you can import into.'}},

{id:'W6-N9',from:'new',sec:3,kind:'mcq',form:'Generated: output prediction',src:'book activity 6.3.5 question 3',ansFrom:'ours',imp:1,keyWhy:'Missing export fails at import time, before any line runs; missing import fails at the call.',
 prompt:'<p>In the module demo, hello.js changes its last line to <code>export { sayHello };</code>. The page is unchanged:</p>'+ch6_q(['import { sayHello, sayHi } from "./hello.js";','import sayGoodbye from "./goodbye.js";','sayHello();','sayHi();','sayGoodbye();'])+'<p>Which alerts appear?</p>',
 o:['Hello!, then an error at <code>sayHi()</code>','Hello! and Goodbye!','None: the page stops first','Hello!, Hi! and Goodbye!'],a:2,
 miss:{0:{why:'That expects a missing export to fail only when it is called. Imports are linked before any line runs.',tag:'import-checked-late'},1:{why:'That expects a missing import to be skipped. A missing export stops the whole module.',tag:'import-missing-skipped'},3:{why:'That expects the old export list to stay. hello.js now provides only sayHello.',tag:'misread-change'}},
 why:'The browser links every import before running any line. hello.js does not provide sayHi, so a SyntaxError stops the page before <code>sayHello()</code>.',
 whyNot:{0:'That happens when the page forgets to import sayHi. A missing export fails earlier, at the import.',1:'Nothing runs after a failed import, not even the later calls.',3:'sayHi is no longer exported, so the import cannot succeed.'}},

{id:'W6-N10',from:'new',sec:3,kind:'mcq',form:'Generated: output prediction',src:'book activity 6.3.5 question 2',ansFrom:'ours',
 prompt:'<p>The module demo page drops sayHi from its import. hello.js still exports both functions.</p>'+ch6_q(['import { sayHello } from "./hello.js";','import sayGoodbye from "./goodbye.js";','sayHello();','sayHi();','sayGoodbye();'])+'<p>Which alerts appear?</p>',
 o:['Hello!, then a ReferenceError at <code>sayHi()</code>','No alert: a SyntaxError at the import line','Hello! and Goodbye!: <code>sayHi()</code> is skipped','Hello!, Hi! and Goodbye!: hello.js exports sayHi'],a:0,
 miss:{1:{why:'That expects the browser to complain about an export nobody imports. Exporting more than is imported is fine.',tag:'unused-export-error'},2:{why:'That expects a call to a missing name to be skipped. It throws and stops the script.',tag:'missing-call-skipped'},3:{why:'That expects an export to make a name available without importing it. Each module sees only what it imports.',tag:'export-is-global'}},
 why:'Every import succeeds, so <code>sayHello()</code> runs. The page never imported sayHi, so the call throws a ReferenceError and Goodbye! never appears.',
 whyNot:{1:'Both imports name things the modules really export, so linking succeeds.',2:'A call to an undefined name is not skipped: it throws and stops the script before sayGoodbye().',3:'Exporting is not enough: this page did not import sayHi.'}},

{id:'W6-N11',from:'new',sec:3,kind:'multi',form:'Generated: select all (zero, one or more)',src:'book activity 6.3.5 questions 1, 4, 5',ansFrom:'ours',
 prompt:'<p>Starting from the working module demo, which single changes stop the page <b>before any alert</b>? Select all that apply.</p>',
 o:['Removing <code>type="module"</code> from the script tag','Writing <code>"hello.js"</code> instead of <code>"./hello.js"</code>','Opening index.html from disk as <code>file://</code>','Removing the <code>sayHi()</code> call','Importing the default as <code>import bye</code>'],a:[0,1,2],
 miss:{0:{why:'Leaving this out expects import to work in a classic script. Without type="module" it is a SyntaxError.',tag:'module-type-needed'},1:{why:'Leaving this out expects a bare file name to work. A browser module path needs ./.',tag:'import-relative-dot'},2:{why:'Leaving this out expects modules to load from file://. Browsers block module downloads from disk.',tag:'modules-from-file'},3:{why:'That expects removing a call to break the page. The other calls still run.',tag:'remove-call-breaks'},4:{why:'That expects the default import to need its original name. The local name is your choice.',tag:'default-name-fixed'}},
 why:'Without type="module" the import line is a SyntaxError; a path without ./ cannot be resolved; a file:// page may not download modules. Removing a call or renaming the default import still runs fine.'},

/* ---------- Express ---------- */
{id:'W6-N7',from:'new',sec:4,kind:'tf',form:'Generated: true or false',src:'book activities 6.4.2, 6.5.4',ansFrom:'ours',
 prompt:'<p>The server is <code>const app = express(); app.use(express.static("public")); app.listen(3000);</code>. True or false?</p>',
 st:[{miss:{why:'That expects express() to start the server. It builds the app; listen starts it.',tag:'createserver-listens'},t:'<code>express()</code> starts the server.',a:false,why:'It only creates the app; listen() starts it.'},
  {miss:{why:'That expects static files to be found anywhere in the project. Only the named folder is served.',tag:'static-whole-project'},t:'To be served, <code>images/dog.jpg</code> must sit inside the public folder.',a:true,why:'express.static serves only files under the folder it was given.'},
  {miss:{why:'That expects a missing file to give an empty page or an error. Express answers 404.',tag:'static-missing-file'},t:'A request for <code>/bye.html</code>, with no such file, gets 404.',a:true,why:'Static finds nothing, no route answers, and Express sends 404 Cannot GET /bye.html.'},
  {miss:{why:'That treats express.static as a route. It is middleware, used with app.use.',tag:'static-not-middleware'},t:'<code>express.static</code> is middleware.',a:true,why:'It is enabled with app.use and runs for each request like any middleware.'}]},

{id:'W6-N12',from:'new',sec:4,kind:'multi',form:'Generated: which request matches, select all',src:'book activities 6.4.3, 6.4.4',ansFrom:'ours',imp:1,keyWhy:'A route matches on method and path; Express matching ignores case and a trailing slash.',
 prompt:'<p>The server has only these two routes.</p>'+ch6_q(ch6_QHELLO.concat(['app.post("/goodbye", function(req, res) {','   res.send("<h1>Goodbye, Express!</h1>");','});']))+'<p>Which requests get the Hello, Express! page? Select all that apply.</p>',
 o:['<code>POST /hello</code>','<code>GET /Hello</code>','<code>GET /hello/</code>','<code>GET /hellooo</code>','<code>GET /hello?x=1</code>'],a:[1,2,4],
 miss:{0:{why:'That expects a route to match any method. app.get answers GET only.',tag:'route-any-method'},1:{why:'Leaving this out expects paths to be case-sensitive. Express ignores letter case by default.',tag:'route-case-sensitive'},2:{why:'Leaving this out expects a trailing slash to change the path. Express ignores one by default.',tag:'route-trailing-slash'},3:{why:'That expects a path to match by prefix. Extra letters make a different path.',tag:'route-prefix-match'},4:{why:'Leaving this out treats the query string as part of the path. It is not.',tag:'query-in-path'}},
 why:'Matching ignores letter case and one trailing slash, and the query string is not part of the path. POST /hello has the wrong method (404 Cannot POST /hello); /hellooo is a different path.'},

{id:'W6-N13',from:'new',sec:4,kind:'mcq',form:'Generated: output prediction (terminal)',src:'book activity 6.4.5 question 4',ansFrom:'ours',imp:1,keyWhy:'The order rule: Express stops at the first function that sends.',
 prompt:'<p>logRequest is now enabled <b>after</b> the route:</p>'+ch6_q(ch6_QMW.concat(ch6_QHELLO).concat(['app.use(logRequest);']))+'<p>The browser requests GET /hello, then GET /other. What does the terminal show?</p>',
 o:['<code>Request: GET for /hello</code> only','<code>Request: GET for /hello</code>, then <code>Request: GET for /other</code>','Nothing at all','<code>Request: GET for /other</code> only'],a:3,
 miss:{0:{why:'That expects app.use middleware to run before every route wherever it is written. Order in the file decides.',tag:'middleware-order'},1:{why:'That expects the logger to run after a route has sent. The walk stops at the route that sends.',tag:'middleware-after-send'},2:{why:'That expects middleware after the routes to be dead code. Unmatched requests still reach it.',tag:'middleware-after-routes-dead'}},
 why:'For /hello the route sends first, so the walk stops before the logger. /other passes the route (no match), reaches logRequest, and is logged before the 404.',
 whyNot:{0:'The /hello route answers before logRequest is reached.',1:'That is the order with app.use above the route.',2:'/other does reach the logger, because no earlier function sent anything.'}},

{id:'W6-N14',from:'new',sec:4,kind:'mcq',form:'Generated: output prediction (browser)',src:'book activity 6.4.5 question 3',ansFrom:'ours',imp:1,keyWhy:'Middleware must call next() or send; otherwise the request hangs.',
 prompt:'<p>logRequest has lost its <code>next()</code> call and is enabled above the /hello route:</p>'+ch6_q(['const logRequest = function(req, res, next) {','   console.log(`Request: ${req.method} for ${req.path}`);','};','app.use(logRequest);'].concat(ch6_QHELLO))+'<p>What does the browser get for GET /hello?</p>',
 o:['The Hello, Express! page, after the log line','No response: it keeps waiting','404 <code>Cannot GET /hello</code>','A 500 error page'],a:1,
 miss:{0:{why:'That expects Express to move on by itself. Without next(), the request stops at the logger.',tag:'next-automatic'},2:{why:'That expects a stalled request to fall through to 404. Nothing moves it on, so nothing is sent.',tag:'next-missing-404'},3:{why:'That expects a missing next() to be an error. Express sees no error, only silence.',tag:'next-missing-500'}},
 why:'The logger prints its line and returns. Nobody calls next() and nobody sends, so the request just hangs.',
 whyNot:{0:'The route never runs, because only next() would pass the request on.',2:'Express sends its 404 only when the list runs out; here the walk is stuck in the logger.',3:'Nothing throws, so there is no error to report.'}},

{id:'W6-N24',from:'new',sec:4,kind:'written',form:'Generated: fix the code',src:'book activity 6.4.5',ansFrom:'ours',
 prompt:'<p>This server should log every request and answer GET /hello with Hello, Express!, but the browser never gets an answer. Rewrite <code>logRequest</code> so it works.</p>'+ch6_q(['const logRequest = function(req, res) {','   console.log(`Request: ${req.method} for ${req.path}`);','};','app.use(logRequest);'].concat(ch6_QHELLO)),
 model:'<pre class="code">const logRequest = function(req, res, next) {\n   console.log(`Request: ${req.method} for ${req.path}`);\n   next();\n};</pre>',
 points:['Add next as the third parameter','Call next() after logging, so the request moves on to the /hello route'],
 why:'Middleware must either send a response or call <code>next()</code>. Running the fixed version logs <code>Request: GET for /hello</code> and the page shows.'},

{id:'W6-N22',from:'new',sec:4,kind:'mcq',form:'Generated: which middleware',src:'book activity 6.4.6',ansFrom:'ours',
 prompt:'<p>Which third-party middleware keeps a user\'s temporary session data on the server?</p>',
 o:['express-session','cookie-parser','compression','csurf'],a:0,
 miss:{1:{why:'That mixes up cookies with sessions. cookie-parser only reads cookies the browser sent.',tag:'cookie-vs-session'},2:{why:'That picks compression, which shrinks responses and stores nothing.',tag:'middleware-roles'},3:{why:'That picks csurf, which guards forms against forged requests and stores no user data.',tag:'middleware-roles'}},
 why:'express-session manages session data on the server.',
 whyNot:{1:'cookie-parser only parses the Cookie header of a request.',2:'compression compresses response bodies.',3:'csurf protects against cross-site request forgery.'}},

/* ---------- Request data ---------- */
{id:'W6-N19',from:'new',sec:5,kind:'fill',form:'Generated: output prediction',src:'book activity 6.5.3',ansFrom:'ours',
 prompt:'<p>What heading does each request show?</p>'+ch6_q(['app.get("/hello", function(req, res) {','   res.send(`<h1>Hello, ${req.query.name}!</h1>`);','});']),
 parts:[{miss:{0:{why:'That keeps + as a literal character. In a query string + stands for a space.',tag:'query-plus-literal'},2:{why:'That expects the value to stop at +. It runs to the next &amp;.',tag:'query-plus-ends'},3:{why:'That expects name to be missing. It is in the query string.',tag:'query-vs-params'}},label:'/hello?name=Doctor+Who',sel:['Hello, Doctor+Who!','Hello, Doctor Who!','Hello, Doctor!','Hello, undefined!'],a:1},
  {miss:{0:{why:'That treats a missing value as an empty string. A template literal writes undefined as a word.',tag:'undefined-joins-empty'},1:{why:'That expects the query string to be part of the route. /hello still matches without it.',tag:'query-in-path'},3:{why:'That expects a missing query value to be null. It is undefined.',tag:'null-vs-undefined'}},label:'/hello',sel:['Hello, !','404 Cannot GET /hello','Hello, undefined!','Hello, null!'],a:2}],
 why:'In a query string <code>+</code> stands for a space. With no query at all, <code>req.query.name</code> is undefined, and the template prints the word undefined.'},

{id:'W6-N15',from:'new',sec:5,kind:'order',form:'Generated: ordering',src:'book activity 6.5.4 (animation steps)',ansFrom:'ours',
 prompt:'<p>Put the steps of the form example in the order they happen. The server uses <code>express.static</code>, <code>express.urlencoded</code> and <code>app.post("/hello", ...)</code>.</p>',
 items:['The browser requests /hello.html and express.static sends it','The user types a name and age and presses Submit','The browser sends POST /hello with a URL-encoded body','express.urlencoded() parses the body into req.body','The POST /hello route sends the greeting'],
 miss:{0:{why:'Moving the page request later forgets that the form must load before anyone can type in it.',tag:'form-two-requests'},1:{why:'Moving the typing assumes the form sends before the user fills it.',tag:'form-two-requests'},2:{why:'Moving the POST assumes it is the same request as the page load. They are two requests.',tag:'form-two-requests'},3:{why:'Moving the parser assumes the route runs before the body is parsed. Middleware added first runs first.',tag:'middleware-order'},4:{why:'Moving the route earlier assumes it runs before the parser. It sees req.body only after parsing.',tag:'middleware-order'}},
 why:'Two requests: a GET for the form page, answered by static, then the POST, which passes the parser before it reaches the route.'},

{id:'W6-N16',from:'new',sec:5,kind:'mcq',form:'Generated: near-miss syntax',src:'book activity 6.5.4',ansFrom:'ours',imp:1,keyWhy:'Query, body and params: three places, three objects.',
 prompt:'<p>A form posts <code>name=Tamika&amp;age=24</code> to <code>app.post("/hello", ...)</code>, and <code>express.urlencoded</code> is enabled. Which expression is the age inside the route?</p>',
 o:['<code>req.query.age</code>','<code>res.body.age</code>','<code>req.params.age</code>','<code>req.body.age</code>'],a:3,
 miss:{0:{why:'That looks in the query string. A POST form sends its fields in the body.',tag:'query-vs-body'},1:{why:'That looks on the response. Everything the browser sent belongs to req.',tag:'req-vs-res'},2:{why:'That mixes form fields with route parameters. params come from :name parts of the path.',tag:'query-vs-params'}},
 why:'Posted form data travels in the request body, and the parser puts it in <code>req.body</code>. Its value is the string "24".',
 whyNot:{0:'req.query holds data after ? in the URL; the form put nothing there.',1:'res is the response being built; the data came with the request.',2:'req.params holds :name parts of the route path, and /hello has none.'}},

{id:'W6-N17',from:'new',sec:5,kind:'mcq',form:'Generated: output prediction',src:'book section on express.urlencoded',ansFrom:'ours',
 prompt:'<p>The line <code>app.use(express.urlencoded({extended: false}));</code> is deleted. The user submits Tamika and 24 to this route:</p>'+ch6_q(ch6_QFORM)+'<p>What does the browser get?</p>',
 o:['Hello, undefined! You are undefined years old.','404 <code>Cannot POST /hello</code>','A 500 error page','Hello, Tamika! You are 24 years old.'],a:2,
 miss:{0:{why:'That expects req.body to be an empty object. With no parser it is undefined, and reading .name throws.',tag:'body-without-parser'},1:{why:'That expects the route to disappear. The route still matches; only the parser is gone.',tag:'parser-defines-route'},3:{why:'That expects Express to parse forms on its own. It needs express.urlencoded.',tag:'body-without-parser'}},
 why:'Nothing parses the body, so <code>req.body</code> is undefined. Reading <code>.name</code> of undefined throws a TypeError, and Express answers 500.',
 whyNot:{0:'That would need req.body to be an empty object. Without any parser it is undefined itself.',1:'The POST /hello route exists and matches; it fails while running.',3:'Express does not parse request bodies by itself.'}},

{id:'W6-N18',from:'new',sec:5,kind:'mcq',form:'Generated: which header',src:'book activity 6.5.4 question 1',ansFrom:'ours',
 prompt:'<p>The hello.html form (<code>method="post" action="/hello"</code>) is submitted. What Content-Type does the request carry?</p>',
 o:['text/html; charset=utf-8','application/json; charset=utf-8','multipart/form-data','application/x-www-form-urlencoded'],a:3,
 miss:{0:{why:'That gives the type of the page the server sends back, not of the form data sent.',tag:'request-vs-response'},1:{why:'That expects a form to send JSON. Plain HTML forms send URL-encoded fields.',tag:'form-sends-json'},2:{why:'That picks the encoding for file uploads, which needs enctype on the form.',tag:'form-multipart'}},
 why:'A plain HTML form sends its fields URL-encoded, <code>name=Tamika&amp;age=24</code>, with that Content-Type. It is exactly what express.urlencoded parses.',
 whyNot:{0:'text/html is what the server sends back, not what the form sends.',1:'JSON bodies come from JavaScript fetch calls, not from a plain form.',2:'multipart/form-data is used only when the form sets enctype for file uploads.'}},

{id:'W6-N20',from:'new',sec:5,kind:'multi',form:'Generated: which request matches, select all',src:'book activity 6.5.6',ansFrom:'ours',
 prompt:'<p>Which requests show a profile page from this route? Select all that apply.</p>'+ch6_q(['app.get("/users/:username", function(req, res) {','   res.send("<h1>Profile for " + req.params.username + "</h1>");','});']),
 o:['<code>/users/abc</code>','<code>/users/jblack?x=1</code>','<code>/users/</code>','<code>/user/jblack</code>','<code>/users/a/b</code>'],a:[0,1],
 miss:{0:{why:'Leaving this out expects a parameter to need a real name. Any non-empty segment matches.',tag:'param-value-check'},1:{why:'Leaving this out treats the query string as part of the path. It is not.',tag:'query-in-path'},2:{why:'That expects a parameter to match an empty segment.',tag:'param-matches-empty'},3:{why:'That expects a path to match a near spelling. /user is a different path.',tag:'route-prefix-match'},4:{why:'That expects a parameter to swallow a slash. It matches one segment.',tag:'param-multi-segment'}},
 why:'A parameter matches exactly one non-empty path segment, and the query string is ignored. /users/ has an empty segment, /user/ is a different path, and a/b is two segments: all 404.'},

{id:'W6-N21',from:'new',sec:5,kind:'fill',form:'Generated: output prediction (network)',src:'book activity 6.5.7',ansFrom:'ours',imp:1,keyWhy:'app.param must call next(); res.json and res.status decide what the client receives.',
 prompt:'<p>What does each request get?</p>'+ch6_q(['app.param("zip", function(req, res, next, zip) {','   if (zip === "80015") {','      req.forecast = { high: 95, low: 72 };','   }','   next();','});','app.get("/weather/:zip", function(req, res) {','   if (req.forecast) {','      res.json(req.forecast);','   }','   else {','      res.status(404).json({ error: "Unknown ZIP code" });','   }','});']),
 parts:[{miss:{0:{why:'That expects res.json to keep status 200. status(404) is set first.',tag:'status-before-json'},2:{why:'That expects the route not to match. Any ZIP matches :zip; the route sends its own 404.',tag:'custom-vs-default-404'},3:{why:'That expects an empty forecast object. The else branch sends the error JSON.',tag:'misread-branch'}},label:'/weather/12345',sel:['200 with {"error":"Unknown ZIP code"}','404 with {"error":"Unknown ZIP code"}','404 Cannot GET /weather/12345','200 with {}'],a:1},
  {miss:{0:{why:'That expects the route to run without next(). The request stops in the param handler.',tag:'next-automatic'},1:{why:'That expects a stalled request to fall through to the error branch. Nothing moves it on.',tag:'next-missing-404'},3:{why:'That expects a missing next() to be an error. Express sees no error, only silence.',tag:'next-missing-500'}},label:'/weather/80015, with next() removed',sel:['200 with {"high":95,"low":72}','404 with the error JSON','No response at all','500 error page'],a:2}],
 why:'12345 sets no forecast, so the route sends status 404 with the JSON error body. Without next() the parameter middleware never hands the request to the route, so nothing is sent.'}
);
