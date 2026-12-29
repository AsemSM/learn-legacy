/* SWE 363 Chapter 6: Node.js and Express. Live server panels (web-live, server and dom modes), the caret tester,
   the middleware pipeline model and the module demo model. Every panel opens on the textbook's own example. */
var ch6_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
var ch6_WL=K.use('web-live');
function ch6_L(){return [].slice.call(arguments).join('\n')}

if(!document.getElementById('ch6-css')){var ch6_st=document.createElement('style');ch6_st.id='ch6-css';ch6_st.textContent=[
'.ch6-cap{margin:8px 0 0;font-size:14px}',
'.ch6-lbl{margin:10px 0 4px;font:600 13px var(--f-ui);color:var(--muted)}',
'.ch6-lbl:first-child{margin-top:0}',
'.ch6-term{margin:0 0 10px}',
'.ch6-tab{font-size:14px;margin:0}',
'.ch6-tab td,.ch6-tab th{padding:4px 8px}',
'.ch6-tab tr.ch6-on td{background:var(--accent-soft);font-weight:600}',
'.ch6-tab td.ok{color:var(--good)}.ch6-tab td.bad{color:var(--bad,#b3261e)}',
'.ch6-sm{margin:10px 0 0}',
'.ch6-nm{margin-top:12px}.ch6-nm code{white-space:normal;overflow-wrap:anywhere}',
'.ch6-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}.ch6-db{display:grid;gap:4px}',
'@media (max-width:640px){.ch6-two{grid-template-columns:minmax(0,1fr)}}',
'.ch6-db pre{margin-top:8px}',
/* the three-box map */
'.ch6-jm{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr);gap:6px;align-items:center;margin:4px 0 12px}',
'.ch6-jb{border:1px solid var(--line);border-radius:10px;padding:10px;background:var(--card);font:14px/1.35 var(--f-ui);text-align:center;min-width:0}',
'.ch6-jb b{display:block;font-size:15px}.ch6-jb span{display:block;color:var(--muted);font-size:13px}.ch6-jb small{display:block;margin-top:6px;font-size:13px}',
'.ch6-jb.lit{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent);background:var(--accent-soft)}',
'.ch6-jb.db{border-radius:10px 10px 18px 18px}',
'.ch6-ja{display:flex;flex-direction:column;align-items:center;font:12px/1.2 var(--f-ui);color:var(--muted);max-width:9em;text-align:center;overflow-wrap:anywhere}',
'.ch6-ja i{font-style:normal;font-size:18px;line-height:1;color:var(--ink)}',
'@media (max-width:640px){.ch6-jm{grid-template-columns:minmax(0,1fr)}.ch6-ja{flex-direction:row;gap:6px;max-width:none;justify-content:center}.ch6-ja i{transform:rotate(90deg)}}',
/* caret tester */
'.ch6-ct label{display:flex;gap:8px;align-items:center;font:14px var(--f-ui);margin:10px 0}',
'.ch6-ct input{width:8em;font:15px var(--f-mono,monospace)}',
'.ch6-rows{display:grid;font:14px/1.4 var(--f-ui)}',
'.ch6-row{display:grid;grid-template-columns:6.5em 5.5em minmax(0,1fr);gap:4px 10px;padding:4px 2px;border-bottom:1px solid var(--line2,var(--line));align-items:baseline}',
'.ch6-row code{font-size:14px}.ch6-row .y{color:var(--good);font-weight:650}.ch6-row .n{color:var(--bad,#b3261e);font-weight:650}.ch6-row .w{color:var(--muted);font-size:13px}',
'.ch6-row.me{background:var(--accent-soft)}',
'@media (max-width:520px){.ch6-row{grid-template-columns:6em 5em}.ch6-row .w{grid-column:1/-1}}',
/* pipeline and module models */
'.ch6-bar{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin:10px 0;font:14px var(--f-ui)}',
'.ch6-bar label{display:flex;gap:8px;align-items:center;flex-wrap:wrap}',
'.ch6-pipe table{width:100%;border-collapse:collapse;font:13.5px/1.35 var(--f-ui);table-layout:fixed}',
'.ch6-pipe th,.ch6-pipe td{border:1px solid var(--line);padding:6px 8px;vertical-align:top;text-align:left}',
'.ch6-pipe th{font-weight:600;color:var(--muted);background:var(--card)}',
'.ch6-pipe td.st{font:13px/1.35 var(--f-mono,monospace);overflow-wrap:anywhere;width:42%}',
'.ch6-pipe td.ch6-def{font-family:var(--f-ui);color:var(--muted)}',
'.ch6-c{display:block}.ch6-c.pass{color:var(--ink)}.ch6-c.skip{color:var(--muted)}.ch6-c.none{color:var(--muted);opacity:.55}',
'.ch6-c.send{color:var(--accent);font-weight:650}.ch6-c.hang{color:var(--bad,#b3261e);font-weight:650}',
'.ch6-pipe td.hit{background:var(--accent-soft)}',
'.ch6-pipe td.stop{background:color-mix(in srgb,var(--bad,#b3261e) 10%,transparent)}',
'.ch6-out{margin-top:10px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}',
'@media (max-width:560px){.ch6-out{grid-template-columns:minmax(0,1fr)}.ch6-pipe td.st{width:38%}}',
'.ch6-out pre{margin:0;min-height:2.6em;padding:8px 12px}',
'.ch6-out ul{margin:0;padding:0;list-style:none;font:13.5px/1.45 var(--f-ui)}',
'.ch6-out li{padding:3px 0;border-bottom:1px solid var(--line2,var(--line))}',
'.ch6-mg{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:12px}',
'@media (max-width:640px){.ch6-mg{grid-template-columns:minmax(0,1fr)}}',
'.ch6-mg pre{margin:0;font-size:13px}',
'.ch6-alerts{display:flex;flex-direction:column;gap:6px;margin:0 0 8px}',
'.ch6-alert{border:1px solid var(--line);border-radius:8px;padding:6px 10px;background:var(--card);font:14px var(--f-ui);box-shadow:0 1px 3px rgba(0,0,0,.08)}',
'.ch6-alert span{color:var(--muted);font-size:12.5px;margin-right:6px}',
'.ch6-err{font:13px/1.4 var(--f-mono,monospace);color:var(--bad,#b3261e);overflow-wrap:anywhere;margin:0}',
'.ch6-none{color:var(--muted);font:14px var(--f-ui);margin:0 0 8px}',
'.ch6-pipe .ch6-fresh,.ch6-mods .ch6-fresh{animation:ch6in .35s ease-out}',
'@keyframes ch6in{from{opacity:.25}to{opacity:1}}',
'@media (prefers-reduced-motion: reduce){.ch6-pipe .ch6-fresh,.ch6-mods .ch6-fresh{animation:none}}'
].join('\n');document.head.appendChild(ch6_st)}

/* ---------- server code: the textbook's myproject, stage by stage ---------- */
var ch6_HTTP=ch6_L('// server.js','const http = require("http");','','http.createServer(function(request, response) {','   response.writeHead(200, {"Content-Type": "text/html"});','   response.write("<h1>Hello, Node.js!</h1>");','   response.end();','}).listen(3000);');
var ch6_HELLO_HTML=ch6_L('<!DOCTYPE html>','<html>','  <title>Hello Express</title>','  <body>','     <h1>Hello, Express!</h1>','  </body>','</html>');
var ch6_STATIC=ch6_L('const express = require("express");','const app = express();','','// Serve static files from the public dir','app.use(express.static("public"));','','// Start the web server','app.listen(3000, function() {','   console.log("Listening on port 3000...");','});');
var ch6_ROUTES=ch6_L('const express = require("express");','const app = express();','','app.get("/hello", function(req, res) {','   res.send("<h1>Hello, Express!</h1>");','});','','app.post("/goodbye", function(req, res) {','   res.send("<h1>Goodbye, Express!</h1>");','});','','app.listen(3000);');
var ch6_SEND=ch6_L('const express = require("express");','const app = express();','','app.get("/page", function(req, res) {','   res.send("<h1>Hello, Express!</h1>");','});','app.get("/weather", function(req, res) {','   res.json({ high: 95, low: 72 });','});','app.get("/missing", function(req, res) {','   res.status(404).json({ error: "Unknown ZIP code" });','});','app.get("/object", function(req, res) {','   res.send({ high: 95, low: 72 });','});','app.get("/twice", function(req, res) {','   res.send("first");','   res.send("second");','});','','app.listen(3000);');
var ch6_MW=ch6_L('const express = require("express");','const app = express();','const logRequest = function(req, res, next) {','   console.log(`Request: ${req.method} for ${req.path}`);','   next();','};','app.use(logRequest);','','app.get("/hello", function(req, res) {','   res.send("<h1>Hello, Express!</h1>");','});','','app.listen(3000, function() {','   console.log("Listening on port 3000...");','});');
var ch6_NONEXT=ch6_MW.replace('   next();\n','   // no next() here\n');
var ch6_MORGAN=ch6_L('const express = require("express");','const morgan = require("morgan");','const app = express();','','// Show HTTP requests in the console','app.use(morgan("dev"));','app.use(express.static("public"));','','app.listen(3000);');
var ch6_QUERY=ch6_L('const express = require("express");','const app = express();','','app.get("/hello", function(req, res) {','   const html =','      `<h1>Hello, ${req.query.name}!</h1>','       <p>You are ${req.query.age} years old.</p>`;','   res.send(html);','});','','app.listen(3000);');
var ch6_FORM=ch6_L('const express = require("express");','const app = express();','','app.use(express.static("public"));','app.use(express.urlencoded({extended: false}));','','app.post("/hello", function(req, res) {','   const html = `<h1>Hello, ${req.body.name}!</h1>','      <p>You are ${req.body.age} years old.</p>`;','   res.send(html);','});','','app.listen(3000);');
var ch6_FORM_HTML=ch6_L('<!DOCTYPE html>','<html>','<title>Hello Form</title>','<body>','<form method="post" action="/hello">','  <p>','     <label>Name? <input type="text" name="name"></label>','  </p>','  <p>','     <label>Age? <input type="number" name="age"></label>','  </p>','  <input type="submit" value="Submit">','</form>','</body>','</html>');
var ch6_PARAMS=ch6_L('const express = require("express");','const app = express();','app.get("/users/:username", function(req, res) {','   const username = req.params.username;','   res.send("<h1>Profile for " + username + "</h1>");','});','app.get("/city/:cityName", function(req, res) {','   res.send("<h1>City: " + req.params.city + "</h1>");','});','','app.listen(3000);');
var ch6_WEATHER=ch6_L('const express = require("express");','const app = express();','app.param("zip", function(req, res, next, zip) {','   if (zip === "80015") {','      req.forecast = { high: 95, low: 72 };','   }','   next();','});','app.get("/weather/:zip", function(req, res) {','   if (req.forecast) {','      res.json(req.forecast);','   }','   else {','      res.status(404).json({ error: "Unknown ZIP code" });','   }','});','','app.listen(3000);');
var ch6_CLASH_HTML=ch6_L('<!DOCTYPE html>','<html>','<head><title>Travel deals</title></head>','<body>','   <h1>Travel deals</h1>','   <script src="flights.js"><\/script>','   <script src="hotels.js"><\/script>','   <script>','      purchaseTicket();','      bookRoom();','   <\/script>','</body>','</html>');
var ch6_FLIGHTS=ch6_L('const max = 10;','function purchaseTicket() {','   console.log("Ticket bought (at most " + max + " per order)");','}');
var ch6_HOTELS=ch6_L('const max = 10;','function bookRoom() {','   console.log("Room booked (at most " + max + " nights)");','}');
var ch6_APP=ch6_L('const express = require("express");','const morgan = require("morgan");','const app = express();','','app.use(morgan("dev"));','app.use(express.static("public"));','app.use(express.urlencoded({extended: false}));','',
 'const logRequest = function(req, res, next) {','   console.log(`Request: ${req.method} for ${req.path}`);','   next();','};','app.use(logRequest);','',
 'app.get("/hello", function(req, res) {','   res.send(`<h1>Hello, ${req.query.name}!</h1>`);','});','app.post("/hello", function(req, res) {','   res.send(`<h1>Hello, ${req.body.name}!</h1>','      <p>You are ${req.body.age} years old.</p>`);','});','',
 'app.param("username", function(req, res, next, username) {','   if (username === "jblack") {','      req.user = { name: "Jack Black", username: username };','   }','   else {','      req.user = { name: "Unknown", username: username };','   }','   next();','});','app.get("/users/:username", function(req, res) {','   res.send("<h1>Profile for " + req.user.name + "</h1>");','});','',
 'app.listen(3000, function() {','   console.log("Listening on port 3000...");','});');
var ch6_PKG=ch6_L('{','  "name": "myproject",','  "version": "1.0.0",','  "main": "server.js",','  "scripts": {','    "start": "node server.js"','  },','  "dependencies": {','    "express": "^5.3.0",','    "morgan": "^1.10.0"','  }','}');
var ch6_IDX=ch6_L('<!DOCTYPE html>','<html lang="en">','<head><title>Module Demo</title></head>','<body>','   <h1>Module Demo</h1>','   <script type="module">','      import { sayHello, sayHi } from "./hello.js";','      import sayGoodbye from "./goodbye.js";','      sayHello();','      sayHi();','      sayGoodbye();','   <\/script>','</body>','</html>');
var ch6_HELLOJS=ch6_L('function sayHello() {','   alert("Hello!");','}','function sayHi() {','   alert("Hi!");','}','export { sayHello, sayHi };');
var ch6_BYEJS=ch6_L('function sayGoodbye() {','   alert("Goodbye!");','}','export default sayGoodbye;');

/* ---------- the caret tester: does ^1.9.1 accept a version? (npm's semver gives the same answers, see _verify) ---------- */
function ch6_caretOk(v){var m=/^\s*(\d+)\.(\d+)\.(\d+)\s*$/.exec(v);if(!m)return null;var a=[+m[1],+m[2],+m[3]],b=[1,9,1];
  if(a[0]!==1)return false;for(var i=1;i<3;i++){if(a[i]>b[i])return true;if(a[i]<b[i])return false}return true}
function ch6_caretWhy(v){var m=/^\s*(\d+)\.(\d+)\.(\d+)\s*$/.exec(v);if(!m)return 'write it as major.minor.patch, like 1.9.2';
  if(+m[1]!==1)return 'major '+m[1]+' is not 1: a new major version may break old code';
  return ch6_caretOk(v)?'major is 1 and it is not older than 1.9.1':'major is 1, but it is older than 1.9.1'}
function ch6_caret(){var host=document.getElementById('ch6-caret');if(!host)return;
  var fixed=['1.9.1','1.9.2','1.10.0','2.0.0','1.8.9'];
  function row(v,me){var ok=ch6_caretOk(v);return '<div class="ch6-row'+(me?' me':'')+'"><code>'+ch6_esc(v||' ')+'</code><span class="'+(ok?'y':'n')+'">'+(ok==null?'?':ok?'accepted':'not accepted')+'</span><span class="w">'+ch6_esc(ch6_caretWhy(v))+'</span></div>'}
  FIGK.figure(host,{html:'<div class="ch6-ct"><p class="ch6-lbl">package.json (part)</p>'+ch6_pre(['"scripts": {','  "start": "node server.js"','},','"dependencies": {','  "underscore": "^1.9.1"','}'],[5])+
    '<label>Version on npm <input class="in" value="1.9.2" spellcheck="false" aria-label="A version to test against ^1.9.1"></label><div class="ch6-rows" aria-live="polite"></div></div>',
    caption:'May npm install this version for <code>^1.9.1</code>? Unless package-lock.json pins one, npm takes the highest accepted. Major: new features that may change old behaviour; patch: a bug fix. The textbook calls minor "bug fixes and minor changes"; the semver standard says new features that keep old code working.'});
  var inp=host.querySelector('input'),rows=host.querySelector('.ch6-rows');
  function draw(){var v=inp.value.trim();rows.innerHTML=row(v,true)+fixed.filter(function(x){return x!==v}).map(function(x){return row(x)}).join('')}
  inp.oninput=draw;draw()}

/* ---------- the pipeline model: the order rule, two requests walking the same list ---------- */
var ch6_ORDERS=[
 {label:'logRequest above the route',list:['mw','route']},
 {label:'app.use(logRequest) removed',list:['route']},
 {label:'logRequest below the route',list:['route','mw']},
 {label:'logRequest without next()',list:['mwx','route']}];
var ch6_PREQ=['/hello','/other'];
function ch6_walk(list,path){var cells={},log=[],res=null,done=false;
  list.forEach(function(e){if(done){cells[e]={c:'none',t:'not reached'};return}
    if(e==='route'){if(path==='/hello'){cells[e]={c:'send',t:'method and path match: sends 200, stop'};res='200 Hello, Express!';done=true}else cells[e]={c:'skip',t:'path does not match: skipped'}}
    else{log.push('Request: GET for '+path);if(e==='mw')cells[e]={c:'pass',t:'logs, then next()'};else{cells[e]={c:'hang',t:'logs, never calls next(): stuck here'};res='no response: still waiting';done=true}}});
  cells.def=done?{c:'none',t:'not reached'}:{c:'send',t:'nothing sent: 404 Cannot GET '+path};if(!done)res='404 Cannot GET '+path;
  return {cells:cells,log:log,res:res}}
function ch6_pipe(){var host=document.getElementById('ch6-pipe');if(!host)return;
  FIGK.figure(host,{html:'<div class="ch6-pipe"><div class="ch6-g"></div><div class="ch6-bar"><label>Server code <select class="in">'+ch6_ORDERS.map(function(o,k){return '<option value="'+k+'">'+o.label+'</option>'}).join('')+'</select></label></div>'+
    '<div class="ch6-tw"></div><div class="ch6-out"><div><p class="ch6-lbl">Terminal</p><pre class="code ch6-tl" data-lang="plain"></pre></div><div><p class="ch6-lbl">What the browser gets</p><ul class="ch6-rl"></ul></div></div></div>',
    caption:'Rows: the server\'s functions in code order. Columns: one request each. Results match real Express 4 and 5.'});
  var sel=host.querySelector('select'),tw=host.querySelector('.ch6-tw'),tl=host.querySelector('.ch6-tl'),rl=host.querySelector('.ch6-rl');
  var NAME={mw:'app.use(logRequest)',mwx:'app.use(logRequest)  // no next()',route:'app.get("/hello", ...)'};
  function draw(fresh){var o=ch6_ORDERS[+sel.value],w=ch6_PREQ.map(function(p){return ch6_walk(o.list,p)});
    function cell(c){return '<td class="'+(c.c==='send'?'hit':c.c==='hang'?'stop':'')+'"><span class="ch6-c '+c.c+(fresh?' ch6-fresh':'')+'">'+c.t+'</span></td>'}
    tw.innerHTML='<table><tr><th>Function, top to bottom</th><th>GET /hello</th><th>GET /other</th></tr>'+o.list.map(function(e){return '<tr><td class="st">'+ch6_esc(NAME[e])+'</td>'+w.map(function(x){return cell(x.cells[e])}).join('')+'</tr>'}).join('')+
      '<tr><td class="st ch6-def">Express, when nothing sent</td>'+w.map(function(x){return cell(x.cells.def)}).join('')+'</tr></table>';
    var lines=[];w.forEach(function(x){lines=lines.concat(x.log)});tl.textContent=lines.length?lines.join('\n'):'(nothing printed)';
    rl.innerHTML=w.map(function(x,k){return '<li><b>GET '+ch6_PREQ[k]+'</b>: '+ch6_esc(x.res)+'</li>'}).join('')}
  sel.onchange=function(){draw(true)};draw(false);
  /* wrong choices: both lines = thinks app.use runs for every request wherever it sits; only /hello = reverses which request skips it;
     nothing = thinks middleware placed after a route never runs. */
  ch6_WL.guess(host.querySelector('.ch6-g'),{prompt:'Move <code>app.use(logRequest)</code> below the route. What does the terminal show after GET /hello, then GET /other?',
    choices:['Both lines: <code>for /hello</code>, then <code>for /other</code>','Only <code>Request: GET for /other</code>','Only <code>Request: GET for /hello</code>','Nothing at all'],answer:1,
    onPick:function(){sel.value='2';draw(true)}})}

/* ---------- the module demo model: results recorded in Chromium (see _verify/pw/modules.out.txt) ---------- */
var ch6_MODS=[
 {label:'as written',idx:ch6_IDX,hl:[7,8],alerts:['Hello!','Hi!','Goodbye!']},
 {label:'sayHi() call removed',idx:ch6_IDX.replace('      sayHi();\n',''),hl:[9,10],alerts:['Hello!','Goodbye!'],note:'An unused import is not an error.'},
 {label:'sayHi removed from the import',idx:ch6_IDX.replace('{ sayHello, sayHi }','{ sayHello }'),hl:[7,10],alerts:['Hello!'],err:'Uncaught ReferenceError: sayHi is not defined',note:'Everything loads; the error comes at the call, so Hello! already appeared and Goodbye! never does.'},
 {label:'sayHi removed from hello.js\'s export',file:'hello.js',code:ch6_HELLOJS.replace('export { sayHello, sayHi };','export { sayHello };'),hl:[7],alerts:[],err:'Uncaught SyntaxError: The requested module \'./hello.js\' does not provide an export named \'sayHi\'',note:'The browser checks every import before running any line, so not even Hello! appears.'},
 {label:'type="module" removed',idx:ch6_IDX.replace('<script type="module">','<script>'),hl:[6],alerts:[],err:'Uncaught SyntaxError: Cannot use import statement outside a module'},
 {label:'"hello.js" without ./',idx:ch6_IDX.replace('"./hello.js"','"hello.js"'),hl:[7],alerts:[],err:'Uncaught TypeError: Failed to resolve module specifier "hello.js". Relative references must start with either "/", "./", or "../".'},
 {label:'braces around the default import',idx:ch6_IDX.replace('import sayGoodbye','import { sayGoodbye }'),hl:[8],alerts:[],err:'Uncaught SyntaxError: The requested module \'./goodbye.js\' does not provide an export named \'sayGoodbye\''},
 {label:'default imported as bye',idx:ch6_IDX.replace('import sayGoodbye','import bye').replace('      sayGoodbye();','      bye();'),hl:[8,11],alerts:['Hello!','Hi!','Goodbye!'],note:'The default import may take any local name.'},
 {label:'page opened as a file (file://)',idx:ch6_IDX,hl:[7,8],alerts:[],err:'Access to script at \'file:///.../hello.js\' from origin \'null\' has been blocked by CORS policy',note:'Same code, but the browser will not download modules for a page opened from disk. It must come from a web server.'}];
function ch6_mods(){var host=document.getElementById('ch6-mods');if(!host)return;
  FIGK.figure(host,{html:'<div class="ch6-mods"><div class="ch6-g"></div><div class="ch6-bar"><label>Change <select class="in">'+ch6_MODS.map(function(m,k){return '<option value="'+k+'">'+ch6_esc(m.label)+'</option>'}).join('')+'</select></label></div>'+
    '<div class="ch6-mg"><div><p class="ch6-lbl ch6-mf"></p><div class="ch6-mc"></div></div><div><p class="ch6-lbl">Screen</p><div class="ch6-mr" aria-live="polite"></div></div></div></div>',
    caption:'Results recorded in Chromium with the page served by Express (alerts in the order they appear).'});
  var sel=host.querySelector('select'),mf=host.querySelector('.ch6-mf'),mc=host.querySelector('.ch6-mc'),mr=host.querySelector('.ch6-mr');
  function draw(fresh){var m=ch6_MODS[+sel.value],code=m.code||m.idx,f=m.file||'index.html';
    mf.textContent=f;mc.innerHTML=ch6_pre(code.split('\n'),m.hl);
    mr.innerHTML=(m.alerts.length?'<div class="ch6-alerts">'+m.alerts.map(function(a,k){return '<div class="ch6-alert'+(fresh?' ch6-fresh':'')+'"><span>alert '+(k+1)+'</span>'+a+'</div>'}).join('')+'</div>':'<p class="ch6-none">No alert appears.</p>')+
      (m.err?'<p class="ch6-lbl">Console</p><p class="ch6-err">'+ch6_esc(m.err)+'</p>':'')+(m.note?'<p class="ch6-cap">'+m.note+'</p>':'')}
  sel.onchange=function(){draw(true)};draw(false);
  /* wrong choices: Hello! then an error = thinks imports are checked when the line runs, not when the module links;
     Hello! and Goodbye! = thinks only the missing call is skipped; all three = thinks the export list does not matter inside one page. */
  ch6_WL.guess(host.querySelector('.ch6-g'),{prompt:'Remove <code>sayHi</code> from the export line in hello.js. Which alerts appear?',
    choices:['Hello!, then an error at <code>sayHi()</code>','Hello! and Goodbye!','None: the page stops first','All three, as before'],answer:2,
    onPick:function(){sel.value='3';draw(true)}})}

/* ---------- hooks ---------- */
function ch6_s(id,o){return ch6_WL.panel(id,Object.assign({mode:'server'},o))}
Object.assign(AFTER,{
 ch6_http:function(){ch6_s('ch6-http',{files:{'server.js':ch6_HTTP},requests:['GET /'],
   steps:[{lines:[1],note:'<code>node server.js</code> runs the file from the top.'},
    {lines:[2],note:'<code>require("http")</code> imports Node\'s built-in http module.'},
    {lines:[4],note:'<code>createServer()</code> makes a server object and keeps the callback for later. Nothing is listening yet.'},
    {lines:[8],note:'<code>listen(3000)</code> starts listening on port 3000. The program now waits.'},
    {lines:[],note:'The user enters <code>http://localhost:3000/</code>: a server on this same machine, port 3000.',state:{request:'GET /'}},
    {lines:[4],note:'The request arrives and the callback runs, with <code>request</code> and <code>response</code>.'},
    {lines:[5],note:'<code>writeHead</code> sets the status code and the Content-Type.',state:{status:200,'Content-Type':'text/html'}},
    {lines:[6],note:'<code>write</code> adds HTML to the response body. Nothing is sent yet.',state:{status:200,body:'<h1>Hello, Node.js!</h1>'}},
    {lines:[7],note:'<code>end</code> finishes the response, and the browser\'s page is complete: Hello, Node.js!',state:{finished:'yes'}}]})},
 ch6_bare:function(){ch6_s('ch6-bare',{files:{'server.js':ch6_HTTP},requests:['GET /','GET /anything?x=1','GET /favicon.ico'],variantLabel:'Server code',
   variants:[{label:'as written'},
    {label:'without response.end()',files:{'server.js':ch6_HTTP.replace('   response.end();\n','')},lines:[6],note:'The response is never finished: no error, no 404. A real browser already gets status 200 and may show the heading, but keeps loading; this simulation shows it as waiting.'},
    {label:'without writeHead',files:{'server.js':ch6_HTTP.replace('   response.writeHead(200, {"Content-Type": "text/html"});\n','')},lines:[4],note:'The status is still 200, but no Content-Type header is sent.'}]})},
 ch6_caret:ch6_caret,
 ch6_clash:function(){ch6_WL.panel('ch6-clash',{mode:'dom',files:{'index.html':ch6_CLASH_HTML,'flights.js':ch6_FLIGHTS,'hotels.js':ch6_HOTELS},lines:[6,7]})},
 ch6_mods:ch6_mods,
 ch6_static:function(){ch6_s('ch6-static',{files:{'server.js':ch6_STATIC,'public/hello.html':ch6_HELLO_HTML},requests:['GET /hello.html','GET /bye.html','GET /']})},
 ch6_routes:function(){ch6_s('ch6-routes',{files:{'server.js':ch6_ROUTES},requests:['GET /hello','POST /hello','POST /goodbye','GET /goodbye','GET /Hello','GET /hello/','GET /hellooo']})},
 ch6_send:function(){ch6_s('ch6-send',{files:{'server.js':ch6_SEND},requests:['GET /page','GET /weather','GET /missing','GET /object','GET /twice']})},
 ch6_mw:function(){ch6_s('ch6-mw',{files:{'server.js':ch6_MW},requests:['GET /hello','GET /','GET /hello?name=Bob']})},
 ch6_pipe:ch6_pipe,
 ch6_nonext:function(){ch6_s('ch6-nonext',{files:{'server.js':ch6_NONEXT},lines:[5],requests:['GET /hello','GET /other'],
   /* wrong choices: the page = thinks Express moves on by itself; 404 = thinks a stalled chain falls through to the not-found reply;
      500 = thinks a missing next() counts as an error. */
   guess:{prompt:'logRequest never calls <code>next()</code>. What does the browser get for <code>GET /hello</code>?',
    choices:['The Hello, Express! page','404 <code>Cannot GET /hello</code>','A 500 error page','Nothing: it keeps waiting'],answer:3}})},
 ch6_morgan:function(){ch6_s('ch6-morgan',{files:{'server.js':ch6_MORGAN,'public/hello.html':ch6_HELLO_HTML},requests:['GET /hello.html','GET /blah','POST /hello']})},
 ch6_query:function(){ch6_s('ch6-query',{files:{'server.js':ch6_QUERY},requests:['GET /hello?name=Doctor+Who&age=21','GET /hello?name=Bob&age=21','GET /hello?age=21','GET /hello?name=&age=21','GET /hello?Name=Bob&age=21'],
   /* wrong choices: Doctor+Who = forgets that + decodes to a space in a query string; Doctor = thinks the + ends the value;
      undefined = thinks a value with a + in it is not read. */
   guess:{prompt:'The request is <code>/hello?name=Doctor+Who&amp;age=21</code>. What does the heading say?',
    choices:['Hello, Doctor+Who!','Hello, Doctor Who!','Hello, Doctor!','Hello, undefined!'],answer:1}})},
 ch6_form:function(){ch6_s('ch6-form',{files:{'server.js':ch6_FORM,'public/hello.html':ch6_FORM_HTML},requests:['GET /hello.html']})},
 ch6_noparse:function(){var post={method:'POST',url:'/hello',body:'name=Tamika&age=24',ctype:'application/x-www-form-urlencoded',label:'POST /hello  name=Tamika&age=24'};
   ch6_s('ch6-noparse',{form:'sequence',files:{'server.js':ch6_FORM,'public/hello.html':ch6_FORM_HTML},requests:['GET /hello.html',post],lanes:{browser:'Browser',server:'Express server'},variantLabel:'Server code',
   variants:[{label:'with express.urlencoded'},{label:'without express.urlencoded',files:{'server.js':ch6_FORM.replace('app.use(express.urlencoded({extended: false}));\n','')},
     note:'Nothing parses the body: <code>req.body</code> is undefined, <code>req.body.name</code> throws a TypeError, and Express sends a 500 error page.'}]})},
 ch6_params:function(){ch6_s('ch6-params',{files:{'server.js':ch6_PARAMS},requests:['GET /users/jblack','GET /users/abc','GET /users/','GET /users/a/b','GET /user/jblack','GET /users/Doctor%20Who','GET /city/Denver']})},
 ch6_param:function(){ch6_s('ch6-param',{files:{'server.js':ch6_WEATHER},requests:['GET /weather/80015','GET /weather/12345'],variantLabel:'Server code',
   variants:[{label:'as written'},{label:'without next()',files:{'server.js':ch6_WEATHER.replace('   next();\n','')},lines:[6],note:'The parameter middleware never passes the request on: no JSON, no 404, just no response.'}]})},
 ch6_app:function(){ch6_s('ch6-app',{maxScreen:220,files:{'server.js':ch6_APP,'package.json':ch6_PKG,'public/hello.html':ch6_FORM_HTML},
   requests:['GET /hello.html',{method:'POST',url:'/hello',body:'name=Tamika&age=24',ctype:'application/x-www-form-urlencoded',label:'POST /hello  name=Tamika&age=24'},'GET /hello?name=Bob','GET /users/jblack','GET /users/abc','GET /bye.html']})}
});
