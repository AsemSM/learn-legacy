# Chapter 6 story: Node.js and Express

Guiding question: how does JavaScript running on a server receive a browser's request, decide what to do with it, read the data the browser sent, and send back an answer?

## 1. The story in plain words

Think of an online shop. The product list lives in a database, the pages the customer sees are built from HTML, CSS and JavaScript in the browser (the front end), and between the two sits code on a web server (the back end) that fetches and changes the data. Doing both ends is full-stack development. The back end used to build whole pages on request (a dynamic webpage, like Becky's shopping cart page); the modern way is a web API, a set of functions the front end calls over HTTP with JavaScript. Many languages can fill the middle box (ASP.NET, Java, PHP, Python), and this chapter picks Node.js, because it lets us write the server in the same JavaScript we already know.

Node.js runs JavaScript outside the browser. Type `node` and you get a shell that echoes every value (even `undefined` after a `console.log`); type `node hello.js` and a file runs, printing "Hello, Node.js!" five times. To become a server, a program imports the built-in http module with `require("http")`, hands `createServer()` a callback with `request` and `response`, and calls `listen(3000)`. Now `http://localhost:3000/` reaches it: the callback runs, `writeHead(200, {"Content-Type": "text/html"})` sets the status and type, `write()` adds the HTML, and `end()` sends it. Forget `end()` and the browser waits forever. And this server answers every path the same way, because nothing in it looks at the URL.

Real projects need other people's code. A project is a folder; a package is a folder of modules with a package.json. npm installs packages locally into the project's node_modules (dependencies, like underscore for the Dice Roll page) or globally with `-g` into `{prefix}/node_modules` (command-line tools, like nodemon, which restarts the server whenever a file changes). package.json records the name, version, scripts (`npm start` runs `node server.js`) and dependencies such as `"underscore": "^1.13.6"`. The caret lets npm pick any newer version with the same major number; package-lock.json pins the exact versions, so every machine installs the same ones. A fresh clone needs only `npm install`.

As code grows, files start to collide. The travel site loads flights.js and hotels.js with two plain script tags, and both declare `const max = 10`: the browser reports a clash. Modules fix this: each file keeps its own names and exports only what others need (`export { purchaseTicket }`), and the page imports them inside `<script type="module">`. Named items go in braces; one default item per file goes without braces. The module demo (index.html importing sayHello and sayHi from hello.js and the default sayGoodbye from goodbye.js) works only when served from a web server, with `type="module"` on the script and `./` in front of each file name.

Writing every server with the bare http module would be slow, so we move to Express. `express()` creates the app object (it does not start anything), `app.use(express.static("public"))` serves files such as hello.html straight from the public folder, and `app.listen(3000, callback)` starts the server and prints "Listening on port 3000...". Ask for a file that is not there, like bye.html, and Express answers 404 by itself.

Pages from a folder are not enough; we want code to answer. A route pairs a method and a path with a callback: `app.get("/hello", ...)` answers only GET requests for /hello, and `app.post("/goodbye", ...)` only POSTs to /goodbye. A POST to /hello matches neither and gets "Cannot POST /hello". Between the request arriving and a route answering, middleware can look at or change the request: logRequest prints "Request: GET for /hello" and then calls `next()` so the request moves on. The rule that explains every middleware puzzle is that Express walks its list of `use` and route functions top to bottom and stops at the first one that sends a response. Put logRequest after the /hello route and a request for /hello is answered before it ever reaches the logger; drop `next()` and the request sticks in the logger with no answer at all. Ready-made middleware like morgan does the logging for us, with status codes and timings.

Finally the server needs the user's data, and it arrives in three different places. Data typed into the URL after `?` (`/hello?name=Bob&age=21`) is parsed for free into `req.query`. Data a form posts (Tamika, 24) travels URL-encoded in the request body, and `req.body` stays empty until `express.urlencoded()` middleware parses it. Data that is part of the path itself (`/users/jblack`) is captured by a route parameter `/users/:username` into `req.params`. `app.param("username", ...)` runs before such routes to look the value up once, for example attaching `req.user = { name: "Jack Black", ... }`, and like all middleware it must call `next()`. Routes can also answer with data instead of HTML: the weather route sends `res.json({ high: 95, low: 72 })` for ZIP 80015 and `res.status(404).json({ error: "Unknown ZIP code" })` for anything else. That is the web API the opening promised, and the next chapter's front end will call it.

## 2. Concept list (what slides and questions are checked against)

Format: **concept** (home-slide idea) / rule / traps. "Beyond the book" marks facts not in the textbook; every such fact and every exact output below was run in Node 24.13 with Express 5.3.0 (what `npm install express` gives today) and Express 4.22.3, unless noted. Where 4 and 5 differ it says so.

### 6.1 Full-stack (light: definitions only)
1. **Front end vs back end** (the three-box figure: browser, server, database). Front end runs in the browser (HTML, CSS, JS); back end runs on the web server (PHP, Python, ASP.NET, Node.js) and usually talks to the database. Trap: the front end never pulls data directly from the database; it goes through the back end. A full-stack developer works on both ends, not "knows every technology".
2. **Library vs framework** (same slide). Library: functions for a related set of tasks. Framework: a suite of libraries giving a fuller platform. Table: Bootstrap, Tailwind = CSS frameworks; React = JS library; Vue.js, Angular = JS frameworks; Angular uses TypeScript. Express = framework for Node.js. Trap: React is a library, not a framework.
3. **Accessibility** (one line): a UI that blind users cannot navigate is not accessible; proper HTML structure helps screen readers.
4. **Dynamic webpage vs web API** (Becky's cart vs sale-items API). Dynamic page: generated on the server per request, often personalised. Web API: functions called over HTTP; the front end calls them with JavaScript. Server platforms table: ASP.NET (C#), Java (Spring Boot), Node.js (Express, NestJS; event-driven, non-blocking I/O, largest package repository), PHP (Laravel), Python (Django, Flask). Traps: a C# programmer starts with ASP.NET; Express goes with Node.js.
5. **Relational vs document database** (product table vs products collection, prices below 900 give Laptop and Tablet). Relational: tables, SQL, a new item is a new row; MySQL, PostgreSQL, Oracle, SQL Server. NoSQL document DB stores JSON documents; MongoDB. Trap: an INSERT fails if the table has no column for a field (color) that a document DB would accept. Background only; databases get their own chapter.

### 6.2 Node.js
6. **What Node.js is** (Node beside the browser). A JavaScript runtime used mainly for server-side apps. Benefits: event-driven non-blocking I/O handles high loads; one language on client and server; easy modules; works well with MongoDB and JSON. Traps: Node programs are JavaScript but do NOT run in the browser; Node is not only for Windows; npm has more modules than any other language (over a million is true).
7. **Shell vs program** (terminal panel). `node` alone opens the interactive shell; it prints each expression's value, so `console.log("Hello, Node.js!")` shows the text and then `undefined`, and `x = 2` shows `2`; `.exit` leaves. `node hello.js` runs a file. Trap: `node test.js` runs a file, it does not open the shell.
8. **http server** (step player of the book's 9 steps + live network). `require("http")` imports the built-in module; `createServer(callback)` makes a server object whose callback runs once per request; `listen(3000)` starts listening; `http://localhost:3000/` reaches it; `writeHead(200, {"Content-Type": "text/html"})` sets status and type; `write()` adds body text; `end()` sends the response. Ctrl+C stops the server. Exact behaviours (verified): without `end()` no response ever arrives; `/`, `/anything?x=1` and `/favicon.ico` all get the same 200 page because the callback ignores the URL; with `write` and `end` but no `writeHead`, the status is still 200 and no Content-Type is sent (beyond the book). A real browser also requests /favicon.ico, so the callback runs twice for one page visit (beyond the book; seen in Chromium). Traps: `createServer()` does not start listening, `listen()` does; the URL for port 8080 is `http://localhost:8080/`; `writeHead` sets the status, not `write` or `end`.
9. **Project, package, package.json** (file tree). Project = folder of JS files, packages, config. Package = directory with one or more modules and a package.json. package.json holds name, version, description, main, dependencies, devDependencies, scripts, author, license (and may list homepage, bugs, contributors). `npm init` creates it by prompting. Trap: every npm package has a package.json (not "occasionally").
10. **npm local vs global** (terminal panel + file tree). npm comes with Node. Local (`npm install underscore`) puts the package in the project's `node_modules`, for dependencies. Global (`-g` / `--global`) puts it in `{prefix}/node_modules`, for command-line tools; `npm config get prefix` shows the prefix. Commands: `install`, `list` (local) / `list -g` (global), `update x`, `uninstall x`, each with `-g` for global. Verified: `npm install express` adds `"express": "^5.3.0"` to dependencies (caret by default). Traps: global goes to `{prefix}/node_modules`, not `{prefix}`; `npm list` alone shows local only; update vs install; uninstall without `-g` for a local package.
11. **nodemon** (one line on the npm slide). Restarts the Node app whenever project files change; installed globally; run as `nodemon myproject/server.js`.
12. **require and naming** (dice example). `require("underscore")` returns the module; name the variable after the module (`http`), except underscore, which is conventionally `_`. `_.random(1, 6)` gives a whole number 1 to 6. Note: in the Dice Roll server the random call sits inside the loop, so each of the five paragraphs gets its own roll.
13. **Semantic versioning and the caret** (version slider model). major.minor.patch. Book's meanings: major adds features and may change how old functions work; minor is bug fixes and minor changes; patch is a bug fix to a minor version. Caret `^1.9.1`: highest version with the same major number. Verified with npm's own semver: 1.9.2 yes, 1.10.0 yes, 2.0.0 no, 1.8.9 no. If package-lock.json says 1.9.1, npm installs exactly 1.9.1. Traps: package.json and package-lock.json can show different versions (a range vs the pinned one): true. Beyond the book (mention only if a slide needs it): tilde `~1.9.1` allows 1.9.5 but not 1.10.0; `^0.2.3` allows 0.2.5 but not 0.3.0.
14. **scripts and npm start** (package.json panel). `"start": "node server.js"` lets `npm start` start the server. `npm install` with no name installs everything listed in package.json.

### 6.3 Modules (ES modules, in the browser)
15. **Why modules** (travel site: flights.js and hotels.js). Two classic script files share one global scope, so two top-level `const max` clash: Chromium reports "Identifier 'max' has already been declared" and the second script does not run at all (verified). As modules, each file has its own scope and exports only chosen items, so the same-named `max` causes no error. Two formats: ES modules (all major browsers) and CommonJS (Node's `require`). Trap: the fix works because `max` is not exported/imported, not because it was deleted.
16. **Export forms** (near-miss model). Several named: `export { sayHello, sayHi };` (braces required) or `export` before each declaration (`export const name = "Alex";`, `export function item1() {}`). One default: `export default sayGoodbye;` or `export default function sayGoodbye() {}`. Verified: two default exports in one file is a SyntaxError ("Duplicate export of 'default'"); `export sayHi;` without braces is a SyntaxError; `const export name` is invalid. Adding a plain `function sayAdios() {}` to goodbye.js is fine but it is not exported; adding a second `export default function sayAdios()` causes an error.
17. **Import forms and the page** (module demo, live screen + console). Named: `import { sayHello, sayHi } from "./hello.js";`. Default: `import sayGoodbye from "./goodbye.js";` (no braces; the local name may be anything, verified). The script must be `<script type="module">`; the browser downloads each module when it runs the import; all files must be served by a web server. Verified exact failures (Chromium):
    - no `type="module"`: "Cannot use import statement outside a module", nothing runs;
    - `"hello.js"` without `./`: "Failed to resolve module specifier", nothing runs;
    - opened as file://: blocked by CORS, nothing runs;
    - importing a name the module does not export (sayHi removed from hello.js's export): SyntaxError "does not provide an export named 'sayHi'" before any line runs, so not even sayHello's alert appears;
    - braces around a default import (`import { sayGoodbye }`): same "does not provide an export named" error;
    - sayHi removed from the import but still called: sayHello runs, then "sayHi is not defined" when sayHi() is called;
    - the sayHi() call removed: runs fine (an unused import is not an error).
   Traps: the error in the missing-export case comes at the import, not at the call; the missing-import case errors at the call.
18. **.mjs** (one line). Some name module files .mjs; a server may need configuring to serve that extension.
19. **CommonJS details** (beyond the book; one background panel only if the slides use `module.exports` in the app). Verified: `exports.increment = ...` works; `exports = {...}` exports nothing (`{}`); `module.exports = fn` replaces the export, and a later `exports.extra = 1` is lost; requiring the same file twice runs it once and returns the same object (`a === b` true, shared counter 1 then 2); `require("counter")` without `./` looks in node_modules and fails with MODULE_NOT_FOUND. Not a Practice topic unless the course adds it.

### 6.4 Express
20. **Express app and static files** (file tree + live screen). `npm install express`; `const express = require("express"); const app = express();` creates the app object only. `app.use(express.static("public"))` serves files from public (HTML, images): `/hello.html` returns public/hello.html, and `/` returns public/index.html if it exists (verified). `app.listen(3000, cb)` starts the server and the callback logs after it starts. Verified: `/bye.html` with no such file gives 404 "Cannot GET /bye.html"; to serve images/dog.jpg the images folder must be inside public. Traps: `express()` does not start the server; the URL has no "public" in it; express.static IS middleware.
21. **Routes** (code + network panel). `app.method(path, callback)`; method is the HTTP method (get, post, ...), callback gets `(req, res)`. `res.send("<h1>...")` sends HTML. Verified exact behaviours:
    - no route matches: 404, HTML page with "Cannot GET /path" (or "Cannot POST /path");
    - method matters: POST /hello against `app.get("/hello")` is 404 "Cannot POST /hello";
    - matching is case-insensitive by default: `/Hello` and `/Droids` match `/hello` and `/droids` (beyond the book's words, but it decides the book's droids question);
    - a trailing slash matches (`/hello/`), extra letters do not (`/hellooo`, `/droidssss` are 404);
    - the query string is ignored for matching (`/hello?x=1` hits `/hello`);
    - the path is only the path: `app.post("http://localhost:3000/student")` is wrong;
    - two routes with the same method and path: the first one that sends wins, the second never runs (beyond the book).
22. **res.send vs res.json vs res.status** (network panel showing Content-Type). Verified: `res.send("hi")` gives `text/html; charset=utf-8`; `res.send({a:1})` and `res.send([1,2])` give `application/json`; `res.json(...)` always `application/json` (even `res.json("hi")` sends `"hi"` with quotes); default status 200; `res.status(404).json({...})` sends 404 with JSON; `res.status(201).send("made")` sends 201. Sending twice throws ERR_HTTP_HEADERS_SENT "Cannot set headers after they are sent to the client" and the client keeps the first response (beyond the book). The book states only that `res.json()` encodes an object as JSON with Content-Type application/json.
23. **Middleware and next** (pipeline model + console panel; the chapter's core rule). Middleware is a function `(req, res, next)` that examines or changes req/res; `app.use(fn)` enables it for every request. Rule: Express runs the `use` and route functions in the order they were added and stops when one sends a response; `next()` passes the request on. Verified with logRequest:
    - before the route: GET /hello logs "Request: GET for /hello" and the page shows;
    - GET / logs "Request: GET for /" and then 404 (the logger runs even when no route matches);
    - `app.use` removed: nothing logged, page still shows;
    - `next()` removed: logs once, then no response ever (browser keeps loading);
    - `app.use(logRequest)` moved after `app.get("/hello")`: GET /hello logs nothing (the route answered first), but GET /other still logs then gets 404;
    - `req.path` excludes the query string: `/hello?name=Bob` logs "for /hello" (beyond the book);
    - a middleware can answer early (e.g. `res.status(403).send("Forbidden")` without `next()`) and the route never runs (beyond the book);
    - `app.use(express.static(...))` placed before a route with the same path serves the file; placed after, the route wins (beyond the book).
24. **Third-party middleware** (morgan console panel; table as one figure). Installed with npm, enabled with `app.use(morgan("dev"))`. Lines look like `GET /hello.html 200 1.585 ms - 95` (method, path, status, time, body length); a 404 shows status 404 (verified; real output shows the 404 page's length, 143, where the book's sample shows `-`). Table: morgan logs requests (and so shows 404s), cookie-parser parses cookies, errorhandler aids debugging, csurf protects against CSRF, compression compresses bodies, express-session keeps session data on the server. express-generator creates an app skeleton (one line, background).

### 6.5 Request data
25. **Query string → req.query** (live screen with editable URL). Express parses everything after `?` into `req.query` without any middleware. `/hello?name=Bob&age=21` shows "Hello, Bob!" and "You are 21 years old." Verified edge cases:
    - missing name: "Hello, undefined!";
    - `name=Doctor+Who` and `name=Doctor%20Who`: both "Hello, Doctor Who!" (the plus becomes a space);
    - `name=` : "Hello, !";
    - `Name=Bob`: `req.query.name` is undefined (keys are case-sensitive, unlike paths) (beyond the book);
    - values are strings: `req.query.age + 1` with age=21 gives "211" (beyond the book);
    - repeated key `name=a&name=b` gives an array, printed "a,b" (beyond the book; Practice should avoid it).
   Traps: `res.query` does not exist (it is `req`); a query string does not change which route matches.
26. **Form POST → req.body with express.urlencoded** (sequence diagram + network panel showing the raw request). A `<form method="post" action="/hello">` sends `POST /hello`, `Content-Type: application/x-www-form-urlencoded`, body `name=Tamika&age=24`; field names come from the inputs' `name` attributes. `app.use(express.urlencoded({extended: false}))` parses that body into `req.body.name` = "Tamika", `req.body.age` = "24" (a string, verified). It parses only bodies whose Content-Type is application/x-www-form-urlencoded. Verified edge cases:
    - empty name: "Hello, !";
    - no urlencoded middleware: `req.body` is undefined, so `req.body.name` throws TypeError and the browser gets a 500 error page (Express 4 and 5);
    - GET /hello?name=Bob against `app.post("/hello")`: 404, the POST route does not answer GETs;
    - the hello.html form page itself comes from express.static, a separate GET request before the POST.
   Traps: Content-Type is application/x-www-form-urlencoded, not text/html or application/json; express.urlencoded and express.static are both middleware.
27. **express.json** (beyond the book; one line on the req.body slide, needed for the next chapter's fetch calls). `app.use(express.json())` parses bodies with Content-Type application/json into `req.body` (numbers stay numbers: `{"age":24}` gives 24). Malformed JSON gives 400. Version difference: when the parser is present but the Content-Type does not match, Express 5 leaves `req.body` undefined while Express 4 sets it to `{}`. Avoid Practice items that depend on that difference.
28. **Route parameters → req.params** (live screen with editable path). A colon names a parameter: `/users/:username`; `/users/jblack` gives `req.params.username` = "jblack" and "Profile for jblack". Verified edge cases:
    - `/users/abc`: "Profile for abc";
    - `/users/` and `/users`: 404 (the parameter cannot be empty), so not "Profile for ";
    - `/users/a/b`: 404 (one parameter is one path segment);
    - `/user/jblack` (singular): 404;
    - `/city/:cityName` with /city/Denver: `req.params.cityName` is "Denver", `req.params.city` is undefined;
    - `/users/Doctor%20Who`: "Profile for Doctor Who" (decoded);
    - query string ignored: `/users/jblack?x=1` still "Profile for jblack".
29. **app.param** (step player + console). `app.param("username", function(req, res, next, username) {...})` runs before any route whose path contains `:username`; the fourth argument is the value (a string). It may add data to req (`req.user = {...}`) and must call `next()`. Verified with the weather example: `/weather/80015` gives 200 `{"high":95,"low":72}`; `/weather/12345` gives 404 `{"error":"Unknown ZIP code"}`; with `next()` removed, `/weather/80015` gets no response at all; a route without `:zip` (`/other/5`) does not trigger it; it runs once per request even if two handlers share the parameter (beyond the book). Traps: the response is JSON text, not "a webpage that displays the values"; removing next() means no response, not 404.
30. **Where data lives: query vs body vs params** (summary table slide). URL after `?` → `req.query` (no setup); form POST body → `req.body` (needs express.urlencoded; JSON needs express.json); path segment named with `:` → `req.params` (needs the route pattern). Trap family: swapping these three, and `res.` for `req.`.

## 3. The example app

One app grows through the whole chapter: the book's **myproject** "Hello Express" server. It keeps the book's names and values (Hello, Node.js!; hello.html; /hello and /goodbye; logRequest; Bob 21; Tamika 24; jblack and Jack Black; weather 80015). Its final file tree:

```
myproject
├── node_modules/        (express, morgan, ...)
├── public/
│   ├── hello.html       (the name/age form, POST /hello)
│   ├── index.html       (the module demo page)
│   ├── hello.js         (export { sayHello, sayHi })
│   └── goodbye.js       (export default sayGoodbye)
├── package.json         ("start": "node server.js", dependencies)
├── package-lock.json
└── server.js
```

Putting the module demo in public is deliberate: it shows why ES modules need a web server (express.static serves them) and ties 6.3 to the Express server. server.js grows in stages: (a) bare http server; (b) Express + static; (c) + /hello and /goodbye routes; (d) + logRequest (then morgan); (e) + query on /hello; (f) + urlencoded + POST /hello; (g) + /users/:username with app.param; (h) + /weather/:zip JSON.

Shown live in a panel (watching beats reading):
- http server request (screen + console + network): every path gets the same page; no end() hangs.
- static + 404 (screen + network): hello.html vs bye.html.
- routes (network): GET vs POST /hello, /Hello, /hellooo.
- middleware order (console + network + pipeline model): the heart of the chapter.
- morgan (console).
- query string (screen + editable URL).
- form POST (screen + network showing method, Content-Type and body; sequence diagram).
- route params and app.param (screen + console), weather JSON (network: status + Content-Type).
- module demo (screen + console with alerts shown as lines) with the near-miss lines.

Plain code + output (syntax, not behaviour): node shell, npm commands, package.json, semver, export/import syntax forms, the middleware table, 6.1 tables.

## 4. Tools (toolbox, each with its reason)

- **Journey map (the book's three-box figure)**: the chapter lives in the middle box; one look at browser, server, database places every later slide. Used once at the start and again at the end with the web API arrow.
- **File tree**: npm, node_modules, public and package-lock are about where things live; the exam booklet shows a file structure, so students must read one.
- **Step player** (two places only: the 9-step http request, and the 6-step form POST): both are fixed sequences the book animates, and the order is the content.
- **Live panel, screen + console + network**: Express behaviour is invisible in the code; seeing status codes, Content-Type and console logs is the only way to learn what `send`, `json`, `next` and 404 really do.
- **Pipeline model** (manipulable, not a question): a vertical list of `app.use`/`app.get` boxes the student reorders and toggles `next()` on, then sends GET /hello or GET /other and watches the request stop at the first box that sends. This is the one rule that generates most middleware traps.
- **Sequence diagram**: the form POST crosses browser, server, middleware and route in two requests (GET hello.html, then POST /hello); the booklet uses sequence diagrams, so the students practise reading one.
- **Near-miss model** (two topics that truly have one): import/export lines (braces vs default, `./`, `type="module"`) where the live screen shows which ones run; and the data-location line (`req.query.name` / `req.body.name` / `req.params.name` / `res.query.name`) against a fixed request.
- **Version slider** (small model): type a version and see whether `^1.9.1` accepts it; the caret rule is a computation, faster to see than to read.
- **Guess-then-run** (four, never adjacent, only where the result surprises):
  1. GET /hello and GET /other with `app.use(logRequest)` moved after the route (surprise: /hello logs nothing, /other logs).
  2. Remove `next()` from logRequest (surprise: no error, no 404, just no response).
  3. `/hello?name=Doctor+Who` and no name at all (surprise: the plus turns into a space; "undefined" is printed).
  4. Module demo with sayHi removed from hello.js's export (surprise: not even the first alert appears).
- **Summary table** "where does the data live" (query / body / params, what fills it, what setup it needs): the three are the chapter's main confusion, and a side-by-side table is faster than three slides.
- **Concept index**: many API names (writeHead, use, static, param, urlencoded...); a jump list helps revision in exam windows.
- Not used: a separate opener scene (the shop example inside the journey map is enough), a Traps card (traps live on their home slides and go to the exam-eve review), guess-then-run on syntax slides.

## 5. Slide outline (27 slides)

1. **Front end, back end, database**: the three-box journey map with the online shop; the middle box highlighted as this chapter.
2. **Libraries, frameworks, and who does what**: the front-end table (Bootstrap, Tailwind, React, Vue.js, Angular) with library vs framework marked.
3. **Dynamic pages and web APIs**: two small sequence strips, Becky's cart page built on the server vs a sale-items API called by front-end JavaScript; server platforms table below.
4. **Where the data sits**: product table vs products collection, the price-under-900 query highlighting Laptop and Tablet (background only).
5. **Node.js: JavaScript off the browser**: node shell transcript (echoed values, `undefined`, `.exit`) beside `node hello.js` output.
6. **A server in six lines**: step player over the http server code, browser and server boxes, 9 steps.
7. **What the bare server cannot do**: live panel; try `/`, `/anything`, then the no-`end()` version (spinner, no response).
8. **Projects, packages and npm**: file tree growing as `npm install underscore` runs; terminal panel for local vs `-g` (nodemon) and `npm config get prefix`.
9. **npm commands**: terminal panel with install / list / list -g / update / uninstall, each with its effect on node_modules.
10. **package.json and the caret**: package.json panel (scripts, dependencies) with the version slider for `^1.9.1`; package-lock pins 1.9.1.
11. **Two files, one name**: travel site; plain scripts clash on `max` (console error), modules do not.
12. **Exporting**: hello.js (named, braces) and goodbye.js (default) side by side; near-miss export lines marked valid/invalid by running.
13. **Importing in the page**: module demo live (index.html served by Express), alerts as console lines.
14. **When the module demo breaks**: near-miss model, guess-then-run 4 (missing export), plus no type, no `./`, file://, braces on default.
15. **Express: a server from a folder**: file tree + server.js stage (b); live screen for hello.html and bye.html (404).
16. **Routes**: code for /hello (GET) and /goodbye (POST); network panel sending GET/POST to each, plus /Hello and /hellooo.
17. **What a route sends back**: network panel comparing `res.send(html)`, `res.send(object)`, `res.json`, `res.status(404).json` (status + Content-Type).
18. **Middleware: a stop on the way in**: logRequest code + console panel, GET /hello and GET /.
19. **The order rule**: pipeline model; guess-then-run 1 (use after get).
20. **Forgetting next()**: console + network, guess-then-run 2 (no response); early-response middleware as the contrast.
21. **Ready-made middleware**: morgan console lines (200, 404) and the six-middleware table.
22. **Data in the URL: req.query**: editable URL live screen, Bob 21; guess-then-run 3 (Doctor+Who, missing name).
23. **Data in a form: req.body**: sequence diagram GET hello.html then POST /hello; network panel showing Content-Type and body; step player of the 6 steps.
24. **Without the parser**: same app with `express.urlencoded` removed, 500 TypeError; one line on `express.json()` for JSON bodies.
25. **Data in the path: req.params**: editable path, jblack, /users/, /user/jblack, /city/Denver with `req.params.city`.
26. **app.param and a JSON answer**: weather example, 80015 vs 12345 in the network panel; next() removed.
27. **Where does the data live?**: summary table query / body / params, plus the full myproject server.js and file tree as a booklet-style page; concept index link.

## 6. Question plan (22 Practice items, MCQ kinds)

1. (output prediction) http server: what does `http://localhost:3000/about` show? Same "Hello, Node.js!" page. Trap: assuming routing exists.
2. (near-miss) Which call makes the http server start accepting requests: createServer / listen / writeHead / require. 
3. (multi, zero one or more) http server with `end()` missing: which happen? (no response arrives; status not 404; no error printed).
4. (fill with selects) package.json: where `"start": "node server.js"` goes and what command uses it (scripts / npm start).
5. (mcq) `npm install nodemon -g` installs into: project node_modules / {prefix}/node_modules / {prefix}.
6. (multi) Versions that `^1.9.1` accepts: 1.9.2, 1.10.0, 2.0.0, 1.8.9 (keys 1.9.2 and 1.10.0).
7. (tf) package.json and package-lock.json may list different versions for the same dependency (true).
8. (near-miss) module demo: which import line imports goodbye.js's default export (braces vs no braces vs `default` keyword vs missing `./`).
9. (output prediction) sayHi removed from hello.js's export statement: which alerts appear? None (error at import).
10. (output prediction) sayHi removed from the import line only: which alerts appear? Hello! then error at sayHi().
11. (multi) Which changes stop the module demo before any alert: no type="module", "hello.js" without ./, opening via file://, removing the sayHi() call (first three).
12. (mcq) express static: GET /bye.html with no such file in public returns: 404 / empty 200 / hello.html / server crash.
13. (which-route) Given /hello GET and /goodbye POST routes: POST /hello, GET /Hello, GET /hello/, GET /hellooo: which get the Hello page? (multi; /Hello and /hello/).
14. (output prediction, console) logRequest with `app.use` after `app.get("/hello")`: console after GET /hello then GET /other.
15. (output prediction) logRequest without `next()`: what the browser gets for /hello (nothing, keeps waiting).
16. (order) Put in order what happens for a form submit: browser GETs hello.html via static; user submits; POST with urlencoded body; urlencoded fills req.body; route sends HTML.
17. (near-miss) Line to read the posted age: req.body.age / req.query.age / req.params.age / res.body.age.
18. (output prediction) Form POST server with `express.urlencoded` line deleted: result of submitting Tamika (500 TypeError page).
19. (mcq) Content-Type of the form POST request (application/x-www-form-urlencoded).
20. (output prediction) `/hello?name=Doctor+Who` page text; and with no query at all (two-part fill with selects).
21. (multi) Route `/users/:username`: which URLs show a profile page? /users/abc, /users/jblack?x=1 (yes); /users/, /user/jblack, /users/a/b (no).
22. (output prediction, network) weather app: status and body for /weather/12345, and for /weather/80015 with next() removed (404 JSON; no response).

Every key gets run in `_verify/` and logged in `_verify/KEYS.md` when the questions are written; items 13 and 21 rely on Express's default case-insensitive, non-strict routing, same in 4 and 5.

### KEY core points (imp:1)
1. Express runs `use` and route functions in the order they were added and stops at the first one that sends; `next()` passes the request on, and without it there is no response.
2. A route matches on method AND path; no match gives 404 "Cannot METHOD /path".
3. Query string data is in `req.query` (automatic), posted form data in `req.body` (needs `express.urlencoded`), path data in `req.params` (needs `:name` in the route); all values are strings.
4. `res.send(string)` sends text/html; `res.json(obj)` sends application/json; `res.status(code)` sets the status before sending.
5. `app.param("name", fn(req, res, next, value))` runs before routes with `:name` and must call `next()`.
6. ES module syntax: braces for named exports/imports, no braces for the one default; page needs `type="module"`, `./` paths and a web server; a missing export fails at import time, before any line runs.
7. npm: local install into project node_modules for dependencies, `-g` into {prefix}/node_modules for tools; `^1.x.y` allows any 1.*.* at or above it; package-lock.json pins exact versions.
8. The bare http server: createServer's callback runs per request, listen starts it, writeHead sets status/type, end sends; no URL routing.
