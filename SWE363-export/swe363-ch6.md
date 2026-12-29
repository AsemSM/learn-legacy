# SWE 363 Web Engineering and Development: Chapter 6, Node.js and Express

*Part of the full export (swe363-course.md). Exported from the course app; read from the source (04-source, loaded the way tools/build.py loads it).*

How to use this file: it is the full text of an interactive course app, flattened so it can be read without running it. Headings: `##` chapter, `###` section, `####` slide (in deck order). Under each slide, a small italic line gives its position (Chapter N, slide k of n, counted the way the app counts, including the Practice launcher slides) and its stable id (`chapter:slide-id`), so you can point the student back to it; in the app, adding `#ch3-why-frames` (chapter, hyphen, slide id) to the course link opens that slide. Teaching slides give the explanation, then the worked example, what is on the board (tables as Markdown tables, drawn figures as their labels), the steps of step-through slides, a description of the interactive model (the app's own tutor notes: what it shows, its controls and key values), any hint, and the Remember line. Quick checks give the question, lettered options with the correct one marked, the answer, why, why not the others, the hint and the source. The Practice part at the end lists the textbook questions with answers and explanations. Subscripts are written as x_k and powers as x^k. Answers are included: when helping a student, guide before revealing.

## Chapter 6: Node.js and Express

**Scope:** Full-stack overview (front end, back end, databases, libraries vs frameworks, dynamic pages vs web APIs), Node.js shell and the http server, npm (local and global installs, commands, package.json, semantic versioning and the caret, package-lock.json), ES modules (export, import, type=module, errors), Express (static files, routes, res.send/json/status, middleware and next, order of middleware, morgan), and request data (req.query, form POST with express.urlencoded and req.body, route parameters with req.params, app.param, JSON responses).

*Reading: Web Engineering and Development textbook, Chapter 6 (Node.js and Express) · 43 slides in the deck (7 quick checks), 25 book questions, sections: 0. Start, 1. Full stack and Node.js, 2. npm and packages, 3. Modules, 4. Express, 5. Request data, 6. Mixed review*

**Key points of the chapter:**
- Express runs the `use` and route functions in the order they were added and stops at the first one that sends; `next()` passes the request on, and without it no response ever comes.
- A route matches on method and path; with no match Express answers 404 `Cannot GET /path` (or `Cannot POST`).
- Query string data is in `req.query` (automatic), posted form data in `req.body` (needs `express.urlencoded`), path data in `req.params` (needs `:name` in the route). All values are strings.
- `res.send("text")` sends text/html, `res.json(obj)` sends application/json, `res.status(code)` sets the status before sending.
- `app.param("name", function(req, res, next, value))` runs before routes with `:name` and must call `next()`.
- ES modules: braces for named exports and imports, none for the one default; the page needs `type="module"`, `./` paths and a web server; a missing export fails before any line runs.
- npm installs locally into the project's node_modules (dependencies) or with `-g` into {prefix}/node_modules (tools); `^1.9.1` allows any 1.x.x at or above it; package-lock.json pins exact versions.
- The bare http server: `createServer`'s callback runs once per request, `listen` starts it, `writeHead` sets status and type, `end` finishes the response; nothing looks at the URL.

### 6.0 Start

#### Node.js and Express: JavaScript that answers requests

*Label: SWE 363 · Chapter 6 · Chapter 6, slide 1 of 43 · title slide · id `ch6:start`*

**The question this chapter answers:** how does JavaScript running on a server receive a browser's request, decide what to do with it, read the data the browser sent, and send back an answer?

**The plan.** One small project, `myproject`, grows from a six-line Node.js server into an Express app with routes, middleware, a form, a profile page and a weather API. Every server on these slides runs in the page: pick a request and watch the response, the status code and the terminal.

**After this chapter you can** read an Express server and say exactly what each request gets back, what the terminal prints, and where each piece of the user's data ends up.

#### Front end, back end, database

*Label: The map · Chapter 6, slide 2 of 43 · teaching slide · id `ch6:journey`*

Think of an online shop. The products sit in a **database**. The pages the customer sees are HTML, CSS and JavaScript running in the browser: the **front end**. Between them, code on a web server fetches and changes the data: the **back end**, written in PHP, Python, ASP.NET or Node.js.

The front end never reads the database itself; it asks the back end. Building both ends is **full-stack development**, which means working on both layers, not knowing every technology there is.

This chapter lives in the middle box: the server that receives a request and sends the answer.

**On the board:**

**Front end**Web browserHTML, CSS, JavaScript

HTTP request*→**←*HTTP response

**Back end**Web serverNode.js + Express: this chapter

query*→**←*data

**Database**MySQL, MongoDBstores the products

**Remember:** Browser (front end) talks to the web server (back end), and only the back end talks to the database.

### 6.1 Full stack and Node.js

#### Libraries and frameworks

*Label: Full stack and Node.js · Chapter 6, slide 3 of 43 · teaching slide · id `ch6:libraries-frameworks`*

Front-end developers rarely start from nothing. A **library** is a collection of functions for one related set of tasks. A **framework** is a suite of libraries that gives a fuller platform to build in.

Two names to get right: React is a **library**, not a framework, and Angular is the one that uses TypeScript. Accessibility matters too: a page a blind user cannot navigate with a screen reader is not **accessible**, and proper HTML structure is what helps.

The back end has frameworks as well. The one in this chapter, Express, is a framework for Node.js.

**On the board:**

| Name | Type | Good for |
|---|---|---|
| Bootstrap | CSS framework | mobile-first pages, styled forms |
| Tailwind CSS | CSS framework | consistent designs at any screen size |
| React | JavaScript library | components for complex UIs |
| Vue.js | JavaScript framework | UIs and single-page apps |
| Angular | JavaScript framework | web apps written in TypeScript |

A good-looking registration form calls for a CSS framework; React builds the UI from components.

**Remember:** Library: functions for one set of tasks. Framework: a suite of libraries. React is a library; Angular uses TypeScript.

#### Dynamic pages and web APIs

*Label: Full stack and Node.js · Chapter 6, slide 4 of 43 · teaching slide · id `ch6:pages-and-apis`*

A back end can answer in two ways. The older way builds a **dynamic webpage** on the server for each request, usually personal: when Becky opens her cart, the server builds a page listing her items.

The modern way is a **web API**: a set of functions the front end calls over HTTP with JavaScript. A shop's API might return the sale items as data, and the front end draws them.

Many platforms fill the middle box. A C# programmer would start with ASP.NET; Express goes with Node.js, which is event-driven, uses non-blocking I/O, and has the largest package repository.

**On the board:**

| Platform | Frameworks | Language |
|---|---|---|
| ASP.NET | Blazor, MVC, Razor Pages | C# |
| Java | Spring Boot, Jakarta EE | Java |
| Node.js | Express, NestJS | JavaScript |
| PHP | Laravel, Symfony, CodeIgniter | PHP |
| Python | Django, Flask, FastAPI | Python |

**Remember:** Dynamic page: built on the server per request. Web API: functions the front end calls over HTTP with JavaScript.

#### Where the data sits

*Label: Full stack and Node.js · Chapter 6, slide 5 of 43 · teaching slide · id `ch6:databases`*

Behind the back end sits the database. A **relational** database (MySQL, PostgreSQL, Oracle, SQL Server) keeps rows in tables and is queried with SQL; a fourth product is a new **row**. A **document** database such as MongoDB, a kind of NoSQL database, keeps JSON documents in a collection.

Both queries below ask for products under 900 and both find the Laptop and the Tablet. The difference shows when a product brings a field nobody planned, like `color`: the document database stores it, while an SQL `INSERT` fails because the table has no color column.

Databases get their own chapter; here they only complete the map.

**On the board:**

Relational: product table

| id | title | price |
|---|---|---|
| 123 | Laptop | 350.99 |
| 445 | Smart TV | 1199.99 |
| 876 | Tablet | 499.99 |

Marked: the rows the query returns

```
SELECT * FROM product WHERE price < 900;
```

Document: products collection

```
[
  { _id: 123, title: "Laptop", price: 350.99 },  { _id: 445, title: "Smart TV", price: 1199.99 },
  { _id: 876, title: "Tablet", price: 499.99 }]

db.products.find({ price: { $lt: 900 } })
```

**Remember:** Relational: tables, rows, SQL. Document (NoSQL): JSON documents, MongoDB.

#### Node.js: JavaScript outside the browser

*Label: Full stack and Node.js · Chapter 6, slide 6 of 43 · teaching slide · id `ch6:node-runtime`*

**Node.js** is a JavaScript runtime used mostly for server-side apps. Node programs are written in JavaScript but do not run in the browser, and Node runs on Windows, macOS and Linux. Its strengths: non-blocking I/O for heavy loads, one language on client and server, easy modules (npm has over a million), and a natural fit with JSON and MongoDB.

Typed alone, `node` opens an interactive shell that prints the value of everything you enter, so a `console.log` shows its text and then `undefined`, the value of the call itself. `.exit` leaves. `node hello.js` does not open the shell: it runs the file.

**On the board:**

```
$ node
> console.log("Hello, Node.js!")
Hello, Node.js!
undefined
> x = 2
2
> .exit

$ node hello.js
Hello, Node.js!
Hello, Node.js!
Hello, Node.js!
Hello, Node.js!
Hello, Node.js!
```

hello.js

```
for (let i = 0; i < 5; i++) {
   console.log("Hello, Node.js!");
}
```

**Remember:** node alone opens the shell (it echoes every value, even undefined); node file.js runs the file.

#### A web server in six lines

*Label: Full stack and Node.js · Chapter 6, slide 7 of 43 · teaching slide · id `ch6:http-server`*

To become a server, a program imports the built-in http module with `require("http")`. `createServer()` makes a server object and stores the callback; nothing listens yet. `listen(3000)` starts it, so `http://localhost:3000/` reaches it (port 8080 would be `http://localhost:8080/`).

Each request runs the callback once. `writeHead` sets the status code and Content-Type, `write` adds HTML, and `end` finishes the response. The server keeps running until Ctrl+C. Step through it, then send the request.

**Interactive model (described, since it runs only in the app):** Live server panel with a 9-step walk-through: the http server (require("http"), createServer, writeHead(200, text/html), write(" Hello, Node.js! "), end, listen(3000)); GET / returns 200 Hello, Node.js!

**Remember:** createServer(callback) builds the server, listen(port) starts it, and per request writeHead sets the status, write adds the body, end sends.

#### What the bare server cannot do

*Label: Full stack and Node.js · Chapter 6, slide 8 of 43 · teaching slide · id `ch6:bare-server`*

Send `/anything?x=1` or `/favicon.ico`: every path gets the same 200 page, because nothing in the callback looks at `request.url`. A real browser also asks for `/favicon.ico` on its own, so one visit can run the callback twice.

Now pick the version without `response.end()`. No error, no 404: status 200 and the heading do reach the browser, but the response is never finished, so the page keeps loading forever. And without `writeHead` the status is still 200, only no Content-Type is sent.

Routing every path by hand would be slow. That is the job Express will take over.

**Interactive model (described, since it runs only in the app):** Live http server with requests GET /, /anything?x=1, /favicon.ico (all 200, the same Hello, Node.js! page, because the callback ignores the URL) and versions: without response.end() the response never finishes (a real browser gets 200 and may show the heading, but keeps loading; the panel shows it as waiting); without writeHead the status is still 200 with no Content-Type.

**Remember:** The http callback answers every path the same way; forgetting end() leaves the response unfinished, so the page never stops loading.

#### Quick check: The http server

*Label: Check · The http server · Chapter 6, slide 9 of 43 · quick check · id `ch6:check-http`*

**Question:** In the http server, which call makes the server start accepting requests on port 3000?

- **A.** None: running `node server.js` starts it
- **B.** `createServer(callback)`
- **C.** `listen(3000)`  (correct)
- **D.** `response.writeHead(200, ...)`

**Answer:** C. `listen(3000)`

**Why:** `listen(3000)` starts listening. Until then the server object exists but no request can reach it.

**Why not the others:**
- A: Running the file only runs its lines; without a listen call the server object never opens a port and Node exits.
- B: createServer builds the server object and stores the callback; it does not listen.
- D: writeHead runs inside the callback, for a request that has already arrived, and sets the status code.

**Hint:** Which line has the port number in it?

*Source: book activity 6.2.4*

#### Practice from the book

*Label: Practice · Full stack and Node.js · Chapter 6, slide 10 of 43 · practice launcher · id `ch6:practice-s1`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W6-N1.

### 6.2 npm and packages

#### Projects, packages and npm

*Label: npm and packages · Chapter 6, slide 11 of 43 · teaching slide · id `ch6:npm-local-global`*

A **project** is a folder of JavaScript files, packages and configuration. A **package** is a folder with one or more modules and a package.json file; every npm package has one.

**npm**, installed with Node, fetches packages in two modes. **Local** (`npm install underscore`) puts the package in the project's `node_modules`: right for a dependency the project needs to run. **Global** (`-g` or `--global`) puts it in `{prefix}/node_modules`, not in `{prefix}` itself: right for command-line tools. `npm config get prefix` shows the prefix.

One such tool is **nodemon**, which restarts your server whenever a project file changes.

**On the board:**

```
$ npm install nodemon -g          global: {prefix}/node_modules
$ nodemon myproject/server.js
[nodemon] starting `node myproject/server.js`

$ cd myproject
$ npm install underscore          local: myproject/node_modules
$ npm list
myproject@ some/path/myproject
└── underscore@1.13.6
```

```
myproject
├── node_modules
│   └── underscore
├── package.json
├── package-lock.json
└── server.js
```

**Remember:** Local install: the project's node_modules, for dependencies. Global (-g): {prefix}/node_modules, for tools like nodemon.

#### npm commands and require

*Label: npm and packages · Chapter 6, slide 12 of 43 · teaching slide · id `ch6:npm-commands`*

Each npm command works locally, or globally with `-g`: `npm list` shows local packages only, `npm list -g` the global ones; to change an installed package use `update`, not `install`; and a local package is removed without `-g`.

In code, `require()` imports a module. Name the variable after the module (`http` for "http"), except underscore, which is by habit `_`. In the Dice Roll server, `_.random(1, 6)` sits inside the loop, so each of the five paragraphs gets its own roll.

**On the board:**

| Command | Example |
|---|---|
| install | `npm install nodemon -g` |
| list | `npm list` / `npm list -g` |
| update | `npm update lodash` |
| uninstall | `npm uninstall lodash` |
| config | `npm config get prefix` |

```
const http = require("http");
const _ = require("underscore");

http.createServer(function(request, response) {
   response.writeHead(200, {"Content-Type": "text/html"});
   response.write("<title>Dice Roll</title>\n");
   for (let i = 0; i < 5; i++) {
      let randNum = _.random(1, 6);      response.write("<p>" + randNum + "</p>\n");
   }
   response.end();
}).listen(3000);
```

**Remember:** install, list, update, uninstall: local by default, global with -g. require("underscore") is stored in _.

#### package.json and the caret

*Label: npm and packages · Chapter 6, slide 13 of 43 · teaching slide · id `ch6:package-json`*

**package.json** describes the project: name, version, description, main, scripts, dependencies, author, license (and may list contributors, homepage and bugs). `npm init` writes one by asking questions. `npm install express` adds express to `"dependencies"`, and on a fresh copy plain `npm install` installs everything listed. The `"start"` script lets `npm start` run `node server.js`.

Versions are **major.minor.patch**. `^1.9.1` means the highest version with the same major number, at or above 1.9.1. **package-lock.json** pins the exact version installed, so if it says 1.9.1, every machine gets 1.9.1. The two files may show different versions. Type a version to test the caret.

**Interactive model (described, since it runs only in the app):** Caret tester for ^1.9.1: a typed version plus fixed rows; 1.9.1, 1.9.2 and 1.10.0 accepted, 2.0.0 and 1.8.9 not accepted (same as npm semver).

**Remember:** ^1.9.1 accepts any 1.x.x at or above 1.9.1, never 2.0.0; package-lock.json pins the exact version.

#### Quick check: npm

*Label: Check · npm · Chapter 6, slide 14 of 43 · quick check · id `ch6:check-npm`*

**Question:** Where does `npm install grunt -g` put the grunt package?

- **A.** The project's `node_modules` folder
- **B.** `{prefix}/node_modules`  (correct)
- **C.** `{prefix}`
- **D.** `node_modules` in your home folder

**Answer:** B. `{prefix}/node_modules`

**Why:** `-g` is global mode: packages go to `{prefix}/node_modules`, where `{prefix}` comes from npm's configuration.

**Why not the others:**
- A: That is local mode, used without -g.
- C: Close, but npm adds a node_modules folder under the prefix.
- D: Global does not mean your home folder: npm uses its configured prefix, and installs under {prefix}/node_modules.

**Hint:** Global mode has its own node_modules folder.

*Source: book activity 6.2.5*

#### Practice from the book

*Label: Practice · npm and packages · Chapter 6, slide 15 of 43 · practice launcher · id `ch6:practice-s2`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W6-N5.

### 6.3 Modules

#### Two files, one name

*Label: Modules · Chapter 6, slide 16 of 43 · teaching slide · id `ch6:why-modules`*

A travel site splits its code into `flights.js` and `hotels.js`, and both declare `const max = 10`. Loaded with two plain script tags, both files share one global scope, so the browser reports that `max` has already been declared, and `hotels.js` does not run at all. Watch the console.

A **module** fixes this. Each module file keeps its own names and **exports** only what others need (`export { purchaseTicket };`). The two `max` constants no longer collide, not because one was deleted, but because neither is exported.

Browsers use **ES modules**; Node's `require` uses the **CommonJS** format.

**Interactive model (described, since it runs only in the app):** Live dom panel: index.html loads flights.js and hotels.js as plain scripts, both with const max = 10; hotels.js fails with SyntaxError Identifier max has already been declared, so bookRoom is not defined; purchaseTicket still works.

**Remember:** Plain scripts share one global scope; modules keep their own names and share only what they export.

#### Exporting: named and default

*Label: Modules · Chapter 6, slide 17 of 43 · teaching slide · id `ch6:exporting`*

`hello.js` exports two **named** items. List them in braces, `export { sayHello, sayHi };`, or put `export` in front of a declaration: `export const name = "Alex";`.

`goodbye.js` has one **default** export, written without braces. A file may have only one default: a second `export default` is a syntax error. A plain function added to the file is fine, it is simply not exported.

The table shows what each line does when the file is loaded.

**On the board:**

hello.js

```
function sayHello() {
   alert("Hello!");
}
function sayHi() {
   alert("Hi!");
}
export { sayHello, sayHi };
```

goodbye.js

```
function sayGoodbye() {
   alert("Goodbye!");
}
export default sayGoodbye;
```

| Line | Result |
|---|---|
| `export const name = "Alex";` | exports name |
| `const export name = "Alex";` | SyntaxError |
| `export sayHi;` | SyntaxError (a name needs braces) |
| `function sayAdios() {...}` in goodbye.js | fine, not exported |
| `export default function sayAdios() {...}` in goodbye.js | SyntaxError: Duplicate export of 'default' |

**Remember:** Named exports go in braces (or export before a declaration); one default per file, without braces.

#### Importing in the page

*Label: Modules · Chapter 6, slide 18 of 43 · teaching slide · id `ch6:importing`*

The page imports what the modules export. Named items need the same braces: `import { sayHello, sayHi } from "./hello.js";`. The default needs none, and the local name is your choice: `import sayGoodbye from "./goodbye.js";` (`import bye from ...` works too).

Three conditions make it run. The script tag needs `type="module"`. Each path starts with `./`, meaning "the same folder as this page". And the files must come from a web server: the browser downloads each module when it reaches the import, and it refuses to do that for a page opened as `file://`. Our Express server will serve them from `public`.

**On the board:**

public/index.html

```
<!DOCTYPE html>
<html lang="en">
<head><title>Module Demo</title></head>
<body>
   <h1>Module Demo</h1>
   <script type="module">      import { sayHello, sayHi } from "./hello.js";      import sayGoodbye from "./goodbye.js";      sayHello();
      sayHi();
      sayGoodbye();
   </script>
</body>
</html>
```

Served at http://localhost:3000/index.html, the page shows three alerts in order: Hello!, Hi!, Goodbye!

**Remember:** import { a, b } for named items, import x for the default; type="module", ./ paths, and a web server.

#### Which alerts survive a broken module?

*Label: Modules · Chapter 6, slide 19 of 43 · teaching slide · id `ch6:module-breaks`*

Small edits break the demo in two different ways, and the difference is the exam's favourite question.

Some errors happen **before any line runs**. The browser first loads every module and checks every import, so a missing export, a missing `type="module"` or a path without `./` stops the page with no alert at all.

Others happen **at the call**. If the page simply forgets to import `sayHi`, everything loads, `sayHello()` runs, and only the call `sayHi()` fails. An unused import is no error at all.

Guess, then try each change.

**Interactive model (described, since it runs only in the app):** Module demo model (results recorded in Chromium): as written alerts Hello!, Hi!, Goodbye!; sayHi() call removed: Hello!, Goodbye!; sayHi removed from import: Hello! then ReferenceError sayHi is not defined; sayHi removed from export, type="module" removed, "hello.js" without ./, braces on the default import, or file://: no alert at all; default imported as bye works. Guess first on the missing export.

**Remember:** A missing export, missing type="module" or missing ./ fails before any line runs; a missing import fails only at the call.

#### Quick check: Modules

*Label: Check · Modules · Chapter 6, slide 20 of 43 · quick check · id `ch6:check-modules`*

**Question:** Which line imports the default export of `goodbye.js` in the module demo page?

- **A.** `import { sayGoodbye } from "./goodbye.js";`
- **B.** `import sayGoodbye from "./goodbye.js";`  (correct)
- **C.** `import default sayGoodbye from "./goodbye.js";`
- **D.** `import sayGoodbye from "goodbye.js";`

**Answer:** B. `import sayGoodbye from "./goodbye.js";`

**Why:** A default import has no braces, and the path starts with `./`.

**Why not the others:**
- A: Braces ask for a named export called sayGoodbye, which goodbye.js does not have: SyntaxError before anything runs.
- C: default belongs in the export line, not the import.
- D: Without ./ the browser cannot resolve the path: "Failed to resolve module specifier".

**Hint:** Default: no braces. Paths: same folder.

*Source: book activity 6.3.4*

#### Practice from the book

*Label: Practice · Modules · Chapter 6, slide 21 of 43 · practice launcher · id `ch6:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W6-N9.

### 6.4 Express

#### Express: a server from a folder

*Label: Express · Chapter 6, slide 22 of 43 · teaching slide · id `ch6:express-static`*

Express is a Node.js framework for web apps and web APIs, installed with `npm install express`. `express()` creates the app object; it does not start anything.

`app.use(express.static("public"))` serves files from the `public` folder: `/hello.html` returns `public/hello.html`, with no "public" in the URL. An image `images/dog.jpg` must sit inside `public` too. `app.listen(3000, ...)` starts the server and then logs.

Ask for `/bye.html`, which does not exist: Express answers 404 by itself.

**Interactive model (described, since it runs only in the app):** Live Express panel: express.static("public") serves public/hello.html for GET /hello.html (200 Hello, Express!); GET /bye.html and GET / give 404 Cannot GET; terminal shows Listening on port 3000...

**Remember:** express() makes the app; express.static("public") serves that folder's files; listen starts the server; a missing file gets 404.

#### Routes: a method and a path

*Label: Express · Chapter 6, slide 23 of 43 · teaching slide · id `ch6:routes`*

A folder of files cannot say hello by name. A **route** pairs an HTTP method and a path with a callback: `app.method(path, callback)`, where the callback gets `req` and `res`. `app.get("/hello", ...)` answers only GET requests for /hello, `app.post("/goodbye", ...)` only POSTs to /goodbye.

Send `POST /hello`: it matches neither, so Express sends 404 `Cannot POST /hello`. The path is only the path, never `"http://localhost:3000/hello"`. By default Express matching ignores letter case and one trailing slash, but not extra letters: try `/Hello`, `/hello/` and `/hellooo`.

**Interactive model (described, since it runs only in the app):** Live Express panel: GET /hello 200 Hello, Express!; POST /hello 404 Cannot POST /hello; POST /goodbye 200 Goodbye, Express!; GET /goodbye 404; GET /Hello and GET /hello/ match /hello; GET /hellooo 404.

**Remember:** A route matches on method AND path; no match gives 404 "Cannot METHOD /path". /Hello and /hello/ match /hello; /hellooo does not.

#### Quick check: Routes

*Label: Check · Routes · Chapter 6, slide 24 of 43 · quick check · id `ch6:check-routes`*

**Question:** The app runs on port 3000. Which URL gets the droids message? ```
app.get("/droids", function(req, res) {
   res.send("These aren't the droids you're looking for.");
});
```

- **A.** `http://localhost/droids`
- **B.** `http://localhost:3000/droidssss`
- **C.** `http://localhost:3000/Droids`  (correct)

**Answer:** C. `http://localhost:3000/Droids`

**Why:** Express matches paths without regard to letter case by default, so `/Droids` reaches `/droids`.

**Why not the others:**
- A: No port means port 80, where this server is not listening.
- B: Extra letters make a different path: 404 Cannot GET /droidssss.

**Hint:** Check the port first, then the path.

*Source: book activity 6.4.4*

#### What a route sends back

*Label: Express · Chapter 6, slide 25 of 43 · teaching slide · id `ch6:sending`*

The `res` methods decide the status and the Content-Type. `res.send("<h1>...")` sends a string as **text/html**. `res.json(object)` encodes the object as JSON and sends **application/json**. `res.status(404)` sets the status before the send, and can be chained: `res.status(404).json({...})`. Without it the status is 200.

Pick each request and read the status line and the Content-Type in the network list. Beyond the textbook: `res.send` with an object also sends JSON, and calling send twice throws "Cannot set headers after they are sent", while the browser keeps the first answer.

**Interactive model (described, since it runs only in the app):** Live Express panel: /page res.send(html) 200 text/html; /weather res.json 200 application/json {"high":95,"low":72}; /missing 404 JSON {"error":"Unknown ZIP code"}; /object res.send(object) application/json; /twice sends "first" and the terminal shows Cannot set headers after they are sent to the client.

**Remember:** res.send(string) gives text/html, res.json(obj) gives application/json, res.status(code) sets the status; the default is 200.

#### Middleware: a stop on the way in

*Label: Express · Chapter 6, slide 26 of 43 · teaching slide · id `ch6:middleware`*

Between the request arriving and a route answering, **middleware** can examine or change `req` and `res`. It is a function with three parameters, `(req, res, next)`, enabled for every request by `app.use()`.

logRequest prints the method and path, then calls `next()` so the request moves on to the /hello route. Send `GET /`: the logger still prints "Request: GET for /" even though no route matches and the browser gets a 404. `req.path` leaves out the query string, so `/hello?name=Bob` logs "for /hello".

`express.static` is middleware too.

**Interactive model (described, since it runs only in the app):** Live Express panel with logRequest via app.use before app.get("/hello"): GET /hello logs Request: GET for /hello and shows the page; GET / logs Request: GET for / then 404; GET /hello?name=Bob logs for /hello (req.path has no query).

**Remember:** Middleware is (req, res, next); app.use enables it for every request; next() passes the request on.

#### What if the logger moves below the route?

*Label: Express · Chapter 6, slide 27 of 43 · teaching slide · id `ch6:order-rule`*

One rule explains every middleware puzzle. Express keeps the `use` and route functions in a list, **in the order the code added them**. Each request walks down the list. A middleware that calls `next()` passes it on; a route whose method and path match sends the response.

Each column of the model is one request walking down the list. Guess first: what does the terminal show when the logger moves below the route? Then try the other orders.

The walk **stops** at the first function that sends, so anything below it never runs for that request. If nothing sends, Express sends its own 404.

**Interactive model (described, since it runs only in the app):** Pipeline model of the order rule with GET /hello and GET /other side by side: logger above the route logs both, /hello 200, /other 404; app.use removed logs nothing; logger below the route logs only Request: GET for /other (/hello answered first); without next() logs both and neither gets a response. Guess first on the below-the-route order (answer: only for /other).

**Remember:** Express walks use and route functions top to bottom and stops at the first one that sends; code placed after it never runs for that request.

#### Quick check: Middleware

*Label: Check · Middleware · Chapter 6, slide 28 of 43 · quick check · id `ch6:check-middleware`*

**Question:** logRequest is enabled with `app.use` above `app.get("/hello", ...)`. What does a GET request for `/` print in the terminal?

- **A.** `Request: GET for /`  (correct)
- **B.** `Request: GET for /hello`
- **C.** Nothing: no route matches /

**Answer:** A. `Request: GET for /`

**Why:** Middleware added with `app.use` runs for every request, before any route is checked. It prints the request's own path, then the request finds no route and gets 404.

**Why not the others:**
- B: req.path is the path of this request, which is /.
- C: The logger runs before Express knows whether a route matches.

**Hint:** Does app.use care about the path?

*Source: book activity 6.4.5*

#### Forgetting next(): what does the browser get?

*Label: Express · Chapter 6, slide 29 of 43 · teaching slide · id `ch6:forgetting-next`*

Here `logRequest` prints its line and then simply returns: there is no `next()`.

Guess what the browser gets, then send `GET /hello` and look at the status.

Express never moves on, the route never runs, and no one sends anything, so the browser keeps waiting.

Not calling `next()` is fine when the middleware sends the answer itself. A guard that ends with `res.status(403).send("Forbidden")` stops the request on purpose, and the route never runs. A middleware must do one of the two: call `next()` or send.

**Interactive model (described, since it runs only in the app):** Live Express panel, logRequest without next() (guess first): GET /hello and GET /other each log one line and get no response at all (pending, no 404, no error).

**Remember:** Middleware must call next() or send a response; doing neither leaves the request hanging with no error and no 404.

#### Ready-made middleware

*Label: Express · Chapter 6, slide 30 of 43 · teaching slide · id `ch6:morgan`*

Writing your own logger is rarely needed. Third parties publish middleware on npm: `npm install morgan`, then `app.use(morgan("dev"))`. Each line shows method, path, status, time and body length, so a 404 is easy to spot.

| morgan | logs HTTP requests |
|---|---|
| cookie-parser | parses the Cookie header |
| errorhandler | aids debugging in development |
| csurf | protects against CSRF attacks |
| compression | compresses response bodies |
| express-session | keeps session data on the server |

**Interactive model (described, since it runs only in the app):** Live Express panel with morgan("dev") and static: GET /hello.html 200, GET /blah 404, POST /hello 404; each morgan line shows method, path, status, time in ms and body length.

**Remember:** Third-party middleware is installed with npm and enabled with app.use: morgan logs, csurf guards against CSRF, express-session keeps sessions.

#### Practice from the book

*Label: Practice · Express · Chapter 6, slide 31 of 43 · practice launcher · id `ch6:practice-s4`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W6-N12, W6-N13, W6-N14.

### 6.5 Request data

#### Data in the URL: what reaches req.query?

*Label: Request data · Chapter 6, slide 32 of 43 · teaching slide · id `ch6:query`*

Now the server needs the user's data, and it arrives in three places. The first is the **query string**, everything after `?`. Express parses it for free into `req.query`: `/hello?name=Bob&age=21` gives `req.query.name` "Bob" and `req.query.age` "21". It is `req`, never `res.query`, and the query string does not change which route matches.

Guess the page for `name=Doctor+Who`, then try a request with no name at all. Beyond the textbook: keys are case-sensitive (`Name=Bob` leaves `name` undefined) and every value is a string, so `req.query.age + 1` gives "211".

**Interactive model (described, since it runs only in the app):** Live Express panel on req.query (guess first): name=Doctor+Who gives Hello, Doctor Who!; name=Bob&age=21 gives Hello, Bob! You are 21 years old.; no name gives Hello, undefined!; name= gives Hello, !; Name=Bob gives Hello, undefined!

**Remember:** Query string values are in req.query without any setup; a missing one is undefined, + in the URL becomes a space, values are strings.

#### Quick check: Query strings

*Label: Check · Query strings · Chapter 6, slide 33 of 43 · quick check · id `ch6:check-query`*

**Question:** The URL is `/weather?city=Dallas`. How does the route callback read the city?

- **A.** `req.query.city`  (correct)
- **B.** `res.query.city`
- **C.** `req.params.city`
- **D.** `req.body.city`

**Answer:** A. `req.query.city`

**Why:** Query string values belong to the request, in `req.query`.

**Why not the others:**
- B: res is the response being built; it has no query.
- C: req.params holds values from :name parts of the route path, and this route has none.
- D: req.body holds data sent in the request body, such as a posted form, not the URL.

**Hint:** Which object is the incoming request?

*Source: book activity 6.5.3*

#### Data in a form: req.body

*Label: Request data · Chapter 6, slide 34 of 43 · teaching slide · id `ch6:form-post`*

The second place is the request **body**. The form in `hello.html` has `method="post" action="/hello"`, so Submit sends `POST /hello` with Content-Type `application/x-www-form-urlencoded` and the body `name=Tamika&age=24`; the names come from the inputs' `name` attributes.

`express.urlencoded()` is middleware that parses exactly that kind of body into `req.body`. Type Tamika and 24, then submit; an empty name gives "Hello, !". The values are strings: `req.body.age` is "24".

**Interactive model (described, since it runs only in the app):** Live Express panel with a 6-step walk-through: GET /hello.html shows the form (static); submitting sends POST /hello, Content-Type application/x-www-form-urlencoded, body name=Tamika&age=24; express.urlencoded fills req.body; the page says Hello, Tamika! You are 24 years old.

**Remember:** A posted form arrives URL-encoded in the body; express.urlencoded() parses it into req.body.

#### Two requests, and one missing line

*Label: Request data · Chapter 6, slide 35 of 43 · teaching slide · id `ch6:no-parser`*

The form takes two requests: GET /hello.html, answered by `express.static`, and then POST /hello, which passes the parser and reaches the route. The sequence diagram shows both.

Now pick the version without `express.urlencoded`. Nothing parses the body, `req.body` stays `undefined`, and reading `req.body.name` throws a TypeError, so the browser gets a 500 error page.

Beyond the textbook: a JavaScript `fetch` that sends JSON needs `app.use(express.json())` instead, which fills `req.body` with real numbers and booleans. The next chapter uses it.

**Interactive model (described, since it runs only in the app):** Sequence diagram panel: GET /hello.html then POST /hello (name=Tamika&age=24) gives Hello, Tamika!; without express.urlencoded the POST gets a 500 error page (TypeError reading name of undefined).

**Remember:** Without express.urlencoded, req.body is undefined and req.body.name throws: 500. JSON bodies need express.json().

#### Data in the path: req.params

*Label: Request data · Chapter 6, slide 36 of 43 · teaching slide · id `ch6:params`*

The third place is the path itself. A colon in the route names a **route parameter**: `/users/:username` matches `/users/jblack` and puts "jblack" in `req.params.username`.

One parameter is exactly one non-empty path segment. So `/users/` is a 404 (not "Profile for "), and so are `/users/a/b` and `/user/jblack`. The name after the colon is the key: `/city/:cityName` fills `req.params.cityName`, while `req.params.city` is `undefined`. Values arrive decoded, so `%20` becomes a space.

Many references, including the course textbook, show `/user/jblack` reaching this route; running it shows 404. On an exam, answer from the question's own code.

**Interactive model (described, since it runs only in the app):** Live Express panel on route parameters: /users/jblack Profile for jblack; /users/abc Profile for abc; /users/, /users/a/b and /user/jblack 404; /users/Doctor%20Who Profile for Doctor Who; /city/Denver shows City: undefined because the key is cityName.

**Remember:** /users/:username puts one non-empty path segment into req.params.username; the key is the name after the colon.

#### Quick check: Route parameters

*Label: Check · Route parameters · Chapter 6, slide 37 of 43 · quick check · id `ch6:check-params`*

**Question:** With `app.get("/users/:username", ...)` sending `"<h1>Profile for " + username + "</h1>"`, what does a request for `/users/` get?

- **A.** A page saying "Profile for "
- **B.** A page saying "Profile for undefined"
- **C.** 404 `Cannot GET /users/`  (correct)

**Answer:** C. 404 `Cannot GET /users/`

**Why:** A route parameter must match a non-empty segment. `/users/` has none, so the route does not match and Express sends its 404.

**Why not the others:**
- A: That would need the parameter to match an empty string; it cannot.
- B: The callback never runs, so nothing is printed from it.

**Hint:** Does /users/ match /users/:username at all?

*Source: book activity 6.5.6*

#### app.param and a JSON answer

*Label: Request data · Chapter 6, slide 38 of 43 · teaching slide · id `ch6:app-param`*

`app.param("zip", ...)` is middleware for one parameter: it runs before any route whose path has `:zip`, once per request, and its fourth argument is the value. It can look the value up and attach the result to `req`, then it must call `next()`.

For ZIP 80015 the route sends `res.json(req.forecast)`: the JSON text `{"high":95,"low":72}`, not a styled page. Any other ZIP gets `res.status(404).json(...)`. Remove `next()` and the request hangs. This is the web API from the first slide: a front end can now ask for the forecast.

**Interactive model (described, since it runs only in the app):** Live Express panel on app.param("zip"): /weather/80015 200 application/json {"high":95,"low":72}; /weather/12345 404 {"error":"Unknown ZIP code"}; without next() no response at all.

**Remember:** app.param(name, function(req, res, next, value)) runs before routes with :name and must call next(); res.json sends JSON.

#### Practice from the book

*Label: Practice · Request data · Chapter 6, slide 39 of 43 · practice launcher · id `ch6:practice-s5`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W6-N16, W6-N21.

### 6.6 Mixed review

#### The whole myproject server

*Label: Mixed review · Chapter 6, slide 40 of 43 · teaching slide · id `ch6:myproject`*

Here is the finished server, the way an exam booklet shows an app: `server.js`, `package.json` and the form page in `public`. Read it top to bottom as Express does: morgan, static files, the form parser, logRequest, then the routes.

Before you send each request, say three things: which function sends the answer, what the terminal prints, and where the user's data is read from. Notice that `GET /hello.html` is answered by `express.static` and never reaches logRequest, while every request that passes static is logged twice, once by morgan and once by logRequest.

**Interactive model (described, since it runs only in the app):** Live Express panel of the whole myproject server (morgan, static, urlencoded, logRequest, GET and POST /hello, app.param username, /users/:username): GET /hello.html is served by static (morgan line only); POST /hello Tamika shows Hello, Tamika!; GET /hello?name=Bob Hello, Bob!; /users/jblack Profile for Jack Black; /users/abc Profile for Unknown; /bye.html 404.

**Remember:** Read a server top to bottom: the first function that sends decides the answer; everything below it never runs for that request.

#### Where does the data live?

*Label: Mixed review · Chapter 6, slide 41 of 43 · teaching slide · id `ch6:summary`*

The chapter's three data places side by side, and the setup each one needs. Swapping these, or writing `res.` for `req.`, is the most common slip.

Around them stand the rules from the whole chapter: the order rule and `next()`, method plus path for routes, `send` versus `json`, and the browser's module rules.

**On the board:**

| Data | Example | Read with | Setup |
|---|---|---|---|
| after `?` in the URL | `/hello?name=Bob` | `req.query.name` | none |
| posted form body | `name=Tamika&age=24` | `req.body.name` | `express.urlencoded()` |
| path segment | `/users/jblack` | `req.params.username` | `/users/:username` |

**Front end**Web browserHTML, CSS, JavaScript

GET /weather/80015*→**←*{"high":95,"low":72}

**Back end**Web serverNode.js + Express: this chapter

query*→**←*data

**Database**MySQL, MongoDBstores the products

All three are strings. JSON bodies use express.json() instead of express.urlencoded().

**Remember:** URL after ? is req.query; a posted form is req.body (needs express.urlencoded); a :name path segment is req.params.

#### Jump to the slide that explains each idea

*Label: Concept index · Chapter 6, slide 42 of 43 · teaching slide · id `ch6:concept-index`*

Each idea has one home slide. Use this list to jump back when you revise.

**On the board:**

| Idea | Home slide |
|---|---|
| Front end, back end, full stack | Front end, back end, database |
| Library, framework, accessible UI | Libraries and frameworks |
| Dynamic webpage, web API, platforms | Dynamic pages and web APIs |
| Relational vs document database | Where the data sits |
| node shell, node file.js | Node.js: JavaScript outside the browser |
| require("http"), createServer, listen, writeHead, write, end | A web server in six lines |
| No routing, missing end() | What the bare server cannot do |
| Project, package, local and global npm, nodemon | Projects, packages and npm |
| npm list, update, uninstall, require naming | npm commands and require |
| package.json, scripts, ^ caret, package-lock.json | package.json and the caret |
| Why modules, ES modules vs CommonJS | Two files, one name |
| export { }, export default | Exporting: named and default |
| import, type="module", ./, web server | Importing in the page |
| Missing export, import, type or ./ | Which alerts survive a broken module? |
| express(), express.static, listen, 404 | Express: a server from a folder |
| app.get, app.post, Cannot POST | Routes: a method and a path |
| res.send, res.json, res.status | What a route sends back |
| Middleware, app.use, next | Middleware: a stop on the way in |
| Order of use and routes | What if the logger moves below the route? |
| Missing next(), early response | Forgetting next(): what does the browser get? |
| morgan and other middleware | Ready-made middleware |
| req.query | Data in the URL: what reaches req.query? |
| Form POST, express.urlencoded, req.body | Data in a form: req.body |
| Missing parser, express.json | Two requests, and one missing line |
| :username, req.params | Data in the path: req.params |
| app.param, res.json, status 404 | app.param and a JSON answer |

#### Finish

*Chapter 6, slide 43 of 43 · finish slide · id `ch6:finish`*

## Practice: book questions

### Chapter 6: Node.js and Express, book questions

#### 6.1 Full stack and Node.js (book questions)

##### W6-N23

*multi · Generated: select all (zero, one or more)*

**Question:** Which statements are true? Select all that apply.

- **A.** A web app's front end reads data directly from the database.
- **B.** React is a JavaScript library.  (correct)
- **C.** Express is a framework used with Node.js.  (correct)
- **D.** Angular uses TypeScript.  (correct)
- **E.** Vue.js is a JavaScript library, like React.

**Answer:** B. React is a JavaScript library., C. Express is a framework used with Node.js., D. Angular uses TypeScript.

**Explanation:** The front end asks the back end, which talks to the database. React is a library (not a framework), Express is the Node.js framework, and Angular is built with TypeScript. Vue.js, unlike React, is a framework.

*Source: book activities 6.1.2, 6.1.3, 6.1.4*

##### W6-N1

*mcq · key question (The bare http server has no routing: one callback answers every request the same way.) · Generated: output prediction*

**Question:** This server is running. The browser requests `http://localhost:3000/about`. What does it get?

```
const http = require("http");

http.createServer(function(request, response) {
   response.writeHead(200, {"Content-Type": "text/html"});
   response.write("<h1>Hello, Node.js!</h1>");
   response.end();
}).listen(3000);
```

- **A.** 404, because no code handles /about
- **B.** The Hello, Node.js! page, status 200  (correct)
- **C.** An empty page, status 200
- **D.** No response: the browser keeps waiting

**Answer:** B. The Hello, Node.js! page, status 200

**Explanation:** The callback runs for every request and never looks at `request.url`, so /about gets the same 200 page as /.

**Why not the others:**
- A: Only a framework like Express sends 404 for unknown paths. Here the callback answers everything.
- C: write() added the heading and end() sent it, so the body is not empty.
- D: end() is called, so the response is finished and sent.

*Source: book activity 6.2.4*

##### W6-N2

*fill · Generated: near-miss method names*

**Question:** Name the call that does each job in the http server above.

**Parts and answers:**
- Starts listening for requests: **listen()  (choices: require(), createServer(), listen(), end())**
- Sets the status code: **writeHead()  (choices: write(), writeHead(), end(), listen())**
- Finishes the response: **end()  (choices: write(), writeHead(), listen(), end())**

**Explanation:** `createServer` only builds the server; `listen` starts it. Inside the callback, `writeHead` sets status and type, `write` adds body text, and `end` finishes the response.

*Source: book activity 6.2.4*

##### W6-N3

*multi · Generated: select all (zero, one or more)*

**Question:** The line `response.end();` is deleted from the http server. A browser requests `/`. Which statements are true? Select all that apply.

- **A.** The browser receives status 200.  (correct)
- **B.** Node ends the response itself when the callback returns.
- **C.** The page never finishes loading.  (correct)
- **D.** The callback still runs for the request.  (correct)
- **E.** Node prints an error saying end() was never called.

**Answer:** A. The browser receives status 200., C. The page never finishes loading., D. The callback still runs for the request.

**Explanation:** The callback runs; `writeHead` and `write` send the status line and the heading, but without `end()` the response is never finished, so the page keeps loading. Node never closes it for you and prints no error.

*Source: book activity 6.2.4 (end step)*

#### 6.2 npm and packages (book questions)

##### W6-N4

*fill · Generated: which block, which command*

**Question:** A project should start its server with a short npm command.

```
{
  "name": "my-web-server",
  "main": "server.js",
  "____": {
    "start": "node server.js"
  }
}
```

**Parts and answers:**
- Block that holds "start": **scripts  (choices: main, bin, scripts, config)**
- Command that runs it: **npm start  (choices: node start, npx start, npm start, npm exec start)**

**Explanation:** Commands live in `"scripts"`; `npm start` runs the `"start"` script, here `node server.js`.

*Source: book activity 6.2.6*

##### W6-N5

*multi · key question (The caret rule decides which versions npm may install.) · Generated: select all (zero, one or more)*

**Question:** package.json lists `"underscore": "^1.9.1"` and there is no package-lock.json. Which versions may npm install? Select all that apply.

- **A.** 1.9.2  (correct)
- **B.** 1.10.0  (correct)
- **C.** 2.0.0
- **D.** 1.8.9
- **E.** 1.9.1  (correct)

**Answer:** A. 1.9.2, B. 1.10.0, E. 1.9.1

**Explanation:** The caret keeps the major number (1) and allows anything at or above 1.9.1. 2.0.0 changes the major number; 1.8.9 is older than 1.9.1.

*Source: book section on package-lock.json (caret example)*

##### W6-N6

*tf · Generated: true or false*

**Question:** True or false?

**True or false:**
1. A project's package.json and package-lock.json may list different versions of the same dependency. **True.** package.json holds a range such as ^1.9.1; the lock file holds the exact version installed, such as 1.10.0.
2. `npm list` shows the global packages as well as the local ones. **False.** It shows local packages only; `npm list -g` shows the global ones.
3. `npm install grunt -g` installs grunt into the project's node_modules folder. **False.** -g installs into {prefix}/node_modules.
4. `npm install mkdirp` adds mkdirp to the "dependencies" block of package.json. **True.** npm records every local install in dependencies (with a caret range).
5. `node test.js` opens the interactive Node.js shell. **False.** It runs test.js; plain `node` opens the shell.

*Source: book activities 6.2.2, 6.2.5, 6.2.6*

#### 6.3 Modules (book questions)

##### W6-N25

*multi · Generated: near-miss syntax, select all*

**Question:** Each line is added to a module file on its own. Which ones load without a SyntaxError? Select all that apply.

- **A.** `export const name = "Alex";`  (correct)
- **B.** `const export name = "Alex";`
- **C.** `export sayHi;`
- **D.** `export function item1() {}`  (correct)
- **E.** `export { sayHello, sayHi };`  (correct)

**Answer:** A. `export const name = "Alex";`, D. `export function item1() {}`, E. `export { sayHello, sayHi };`

**Explanation:** `export` goes in front of a declaration, or before a braced list of names. A bare name after export needs braces, and export cannot sit after const.

*Source: book activity 6.3.3*

##### W6-N8

*mcq · Generated: near-miss syntax*

**Question:** goodbye.js ends with `export default sayGoodbye;`. Which import line in the module demo page works?

- **A.** `import { sayGoodbye } from "./goodbye.js";`
- **B.** `import sayGoodbye from "goodbye.js";`
- **C.** `import default from "./goodbye.js";`
- **D.** `import bye from "./goodbye.js";`  (correct)

**Answer:** D. `import bye from "./goodbye.js";`

**Explanation:** A default import has no braces, and its local name is your choice: `bye` works, called as `bye()`.

**Why not the others:**
- A: Braces ask for a named export called sayGoodbye, which goodbye.js does not have: SyntaxError before anything runs.
- B: Without ./ the browser cannot resolve the module: "Failed to resolve module specifier".
- C: default is a keyword, not a name you can import into.

*Source: book activity 6.3.4*

##### W6-N9

*mcq · key question (Missing export fails at import time, before any line runs; missing import fails at the call.) · Generated: output prediction*

**Question:** In the module demo, hello.js changes its last line to `export { sayHello };`. The page is unchanged:

```
import { sayHello, sayHi } from "./hello.js";
import sayGoodbye from "./goodbye.js";
sayHello();
sayHi();
sayGoodbye();
```

Which alerts appear?

- **A.** Hello!, then an error at `sayHi()`
- **B.** Hello! and Goodbye!
- **C.** None: the page stops first  (correct)
- **D.** Hello!, Hi! and Goodbye!

**Answer:** C. None: the page stops first

**Explanation:** The browser links every import before running any line. hello.js does not provide sayHi, so a SyntaxError stops the page before `sayHello()`.

**Why not the others:**
- A: That happens when the page forgets to import sayHi. A missing export fails earlier, at the import.
- B: Nothing runs after a failed import, not even the later calls.
- D: sayHi is no longer exported, so the import cannot succeed.

*Source: book activity 6.3.5 question 3*

##### W6-N10

*mcq · Generated: output prediction*

**Question:** The module demo page drops sayHi from its import. hello.js still exports both functions.

```
import { sayHello } from "./hello.js";
import sayGoodbye from "./goodbye.js";
sayHello();
sayHi();
sayGoodbye();
```

Which alerts appear?

- **A.** Hello!, then a ReferenceError at `sayHi()`  (correct)
- **B.** No alert: a SyntaxError at the import line
- **C.** Hello! and Goodbye!: `sayHi()` is skipped
- **D.** Hello!, Hi! and Goodbye!: hello.js exports sayHi

**Answer:** A. Hello!, then a ReferenceError at `sayHi()`

**Explanation:** Every import succeeds, so `sayHello()` runs. The page never imported sayHi, so the call throws a ReferenceError and Goodbye! never appears.

**Why not the others:**
- B: Both imports name things the modules really export, so linking succeeds.
- C: A call to an undefined name is not skipped: it throws and stops the script before sayGoodbye().
- D: Exporting is not enough: this page did not import sayHi.

*Source: book activity 6.3.5 question 2*

##### W6-N11

*multi · Generated: select all (zero, one or more)*

**Question:** Starting from the working module demo, which single changes stop the page **before any alert**? Select all that apply.

- **A.** Removing `type="module"` from the script tag  (correct)
- **B.** Writing `"hello.js"` instead of `"./hello.js"`  (correct)
- **C.** Opening index.html from disk as `file://`  (correct)
- **D.** Removing the `sayHi()` call
- **E.** Importing the default as `import bye`

**Answer:** A. Removing `type="module"` from the script tag, B. Writing `"hello.js"` instead of `"./hello.js"`, C. Opening index.html from disk as `file://`

**Explanation:** Without type="module" the import line is a SyntaxError; a path without ./ cannot be resolved; a file:// page may not download modules. Removing a call or renaming the default import still runs fine.

*Source: book activity 6.3.5 questions 1, 4, 5*

#### 6.4 Express (book questions)

##### W6-N7

*tf · Generated: true or false*

**Question:** The server is `const app = express(); app.use(express.static("public")); app.listen(3000);`. True or false?

**True or false:**
1. `express()` starts the server. **False.** It only creates the app; listen() starts it.
2. To be served, `images/dog.jpg` must sit inside the public folder. **True.** express.static serves only files under the folder it was given.
3. A request for `/bye.html`, with no such file, gets 404. **True.** Static finds nothing, no route answers, and Express sends 404 Cannot GET /bye.html.
4. `express.static` is middleware. **True.** It is enabled with app.use and runs for each request like any middleware.

*Source: book activities 6.4.2, 6.5.4*

##### W6-N12

*multi · key question (A route matches on method and path; Express matching ignores case and a trailing slash.) · Generated: which request matches, select all*

**Question:** The server has only these two routes.

```
app.get("/hello", function(req, res) {
   res.send("<h1>Hello, Express!</h1>");
});
app.post("/goodbye", function(req, res) {
   res.send("<h1>Goodbye, Express!</h1>");
});
```

Which requests get the Hello, Express! page? Select all that apply.

- **A.** `POST /hello`
- **B.** `GET /Hello`  (correct)
- **C.** `GET /hello/`  (correct)
- **D.** `GET /hellooo`
- **E.** `GET /hello?x=1`  (correct)

**Answer:** B. `GET /Hello`, C. `GET /hello/`, E. `GET /hello?x=1`

**Explanation:** Matching ignores letter case and one trailing slash, and the query string is not part of the path. POST /hello has the wrong method (404 Cannot POST /hello); /hellooo is a different path.

*Source: book activities 6.4.3, 6.4.4*

##### W6-N13

*mcq · key question (The order rule: Express stops at the first function that sends.) · Generated: output prediction (terminal)*

**Question:** logRequest is now enabled **after** the route:

```
const logRequest = function(req, res, next) {
   console.log(`Request: ${req.method} for ${req.path}`);
   next();
};
app.get("/hello", function(req, res) {
   res.send("<h1>Hello, Express!</h1>");
});
app.use(logRequest);
```

The browser requests GET /hello, then GET /other. What does the terminal show?

- **A.** `Request: GET for /hello` only
- **B.** `Request: GET for /hello`, then `Request: GET for /other`
- **C.** Nothing at all
- **D.** `Request: GET for /other` only  (correct)

**Answer:** D. `Request: GET for /other` only

**Explanation:** For /hello the route sends first, so the walk stops before the logger. /other passes the route (no match), reaches logRequest, and is logged before the 404.

**Why not the others:**
- A: The /hello route answers before logRequest is reached.
- B: That is the order with app.use above the route.
- C: /other does reach the logger, because no earlier function sent anything.

*Source: book activity 6.4.5 question 4*

##### W6-N14

*mcq · key question (Middleware must call next() or send; otherwise the request hangs.) · Generated: output prediction (browser)*

**Question:** logRequest has lost its `next()` call and is enabled above the /hello route:

```
const logRequest = function(req, res, next) {
   console.log(`Request: ${req.method} for ${req.path}`);
};
app.use(logRequest);
app.get("/hello", function(req, res) {
   res.send("<h1>Hello, Express!</h1>");
});
```

What does the browser get for GET /hello?

- **A.** The Hello, Express! page, after the log line
- **B.** No response: it keeps waiting  (correct)
- **C.** 404 `Cannot GET /hello`
- **D.** A 500 error page

**Answer:** B. No response: it keeps waiting

**Explanation:** The logger prints its line and returns. Nobody calls next() and nobody sends, so the request just hangs.

**Why not the others:**
- A: The route never runs, because only next() would pass the request on.
- C: Express sends its 404 only when the list runs out; here the walk is stuck in the logger.
- D: Nothing throws, so there is no error to report.

*Source: book activity 6.4.5 question 3*

##### W6-N24

*written · Generated: fix the code*

**Question:** This server should log every request and answer GET /hello with Hello, Express!, but the browser never gets an answer. Rewrite `logRequest` so it works.

```
const logRequest = function(req, res) {
   console.log(`Request: ${req.method} for ${req.path}`);
};
app.use(logRequest);
app.get("/hello", function(req, res) {
   res.send("<h1>Hello, Express!</h1>");
});
```

**Model answer points:**
- Add next as the third parameter
- Call next() after logging, so the request moves on to the /hello route

**Model answer:** ```
const logRequest = function(req, res, next) {
   console.log(`Request: ${req.method} for ${req.path}`);
   next();
};
```

**Explanation:** Middleware must either send a response or call `next()`. Running the fixed version logs `Request: GET for /hello` and the page shows.

*Source: book activity 6.4.5*

##### W6-N22

*mcq · Generated: which middleware*

**Question:** Which third-party middleware keeps a user's temporary session data on the server?

- **A.** express-session  (correct)
- **B.** cookie-parser
- **C.** compression
- **D.** csurf

**Answer:** A. express-session

**Explanation:** express-session manages session data on the server.

**Why not the others:**
- B: cookie-parser only parses the Cookie header of a request.
- C: compression compresses response bodies.
- D: csurf protects against cross-site request forgery.

*Source: book activity 6.4.6*

#### 6.5 Request data (book questions)

##### W6-N19

*fill · Generated: output prediction*

**Question:** What heading does each request show?

```
app.get("/hello", function(req, res) {
   res.send(`<h1>Hello, ${req.query.name}!</h1>`);
});
```

**Parts and answers:**
- /hello?name=Doctor+Who: **Hello, Doctor Who!  (choices: Hello, Doctor+Who!, Hello, Doctor Who!, Hello, Doctor!, Hello, undefined!)**
- /hello: **Hello, undefined!  (choices: Hello, !, 404 Cannot GET /hello, Hello, undefined!, Hello, null!)**

**Explanation:** In a query string `+` stands for a space. With no query at all, `req.query.name` is undefined, and the template prints the word undefined.

*Source: book activity 6.5.3*

##### W6-N15

*order · Generated: ordering*

**Question:** Put the steps of the form example in the order they happen. The server uses `express.static`, `express.urlencoded` and `app.post("/hello", ...)`.

**Correct order:**
1. The browser requests /hello.html and express.static sends it
2. The user types a name and age and presses Submit
3. The browser sends POST /hello with a URL-encoded body
4. express.urlencoded() parses the body into req.body
5. The POST /hello route sends the greeting

**Explanation:** Two requests: a GET for the form page, answered by static, then the POST, which passes the parser before it reaches the route.

*Source: book activity 6.5.4 (animation steps)*

##### W6-N16

*mcq · key question (Query, body and params: three places, three objects.) · Generated: near-miss syntax*

**Question:** A form posts `name=Tamika&age=24` to `app.post("/hello", ...)`, and `express.urlencoded` is enabled. Which expression is the age inside the route?

- **A.** `req.query.age`
- **B.** `res.body.age`
- **C.** `req.params.age`
- **D.** `req.body.age`  (correct)

**Answer:** D. `req.body.age`

**Explanation:** Posted form data travels in the request body, and the parser puts it in `req.body`. Its value is the string "24".

**Why not the others:**
- A: req.query holds data after ? in the URL; the form put nothing there.
- B: res is the response being built; the data came with the request.
- C: req.params holds :name parts of the route path, and /hello has none.

*Source: book activity 6.5.4*

##### W6-N17

*mcq · Generated: output prediction*

**Question:** The line `app.use(express.urlencoded({extended: false}));` is deleted. The user submits Tamika and 24 to this route:

```
app.post("/hello", function(req, res) {
   const html = `<h1>Hello, ${req.body.name}!</h1>
      <p>You are ${req.body.age} years old.</p>`;
   res.send(html);
});
```

What does the browser get?

- **A.** Hello, undefined! You are undefined years old.
- **B.** 404 `Cannot POST /hello`
- **C.** A 500 error page  (correct)
- **D.** Hello, Tamika! You are 24 years old.

**Answer:** C. A 500 error page

**Explanation:** Nothing parses the body, so `req.body` is undefined. Reading `.name` of undefined throws a TypeError, and Express answers 500.

**Why not the others:**
- A: That would need req.body to be an empty object. Without any parser it is undefined itself.
- B: The POST /hello route exists and matches; it fails while running.
- D: Express does not parse request bodies by itself.

*Source: book section on express.urlencoded*

##### W6-N18

*mcq · Generated: which header*

**Question:** The hello.html form (`method="post" action="/hello"`) is submitted. What Content-Type does the request carry?

- **A.** text/html; charset=utf-8
- **B.** application/json; charset=utf-8
- **C.** multipart/form-data
- **D.** application/x-www-form-urlencoded  (correct)

**Answer:** D. application/x-www-form-urlencoded

**Explanation:** A plain HTML form sends its fields URL-encoded, `name=Tamika&age=24`, with that Content-Type. It is exactly what express.urlencoded parses.

**Why not the others:**
- A: text/html is what the server sends back, not what the form sends.
- B: JSON bodies come from JavaScript fetch calls, not from a plain form.
- C: multipart/form-data is used only when the form sets enctype for file uploads.

*Source: book activity 6.5.4 question 1*

##### W6-N20

*multi · Generated: which request matches, select all*

**Question:** Which requests show a profile page from this route? Select all that apply.

```
app.get("/users/:username", function(req, res) {
   res.send("<h1>Profile for " + req.params.username + "</h1>");
});
```

- **A.** `/users/abc`  (correct)
- **B.** `/users/jblack?x=1`  (correct)
- **C.** `/users/`
- **D.** `/user/jblack`
- **E.** `/users/a/b`

**Answer:** A. `/users/abc`, B. `/users/jblack?x=1`

**Explanation:** A parameter matches exactly one non-empty path segment, and the query string is ignored. /users/ has an empty segment, /user/ is a different path, and a/b is two segments: all 404.

*Source: book activity 6.5.6*

##### W6-N21

*fill · key question (app.param must call next(); res.json and res.status decide what the client receives.) · Generated: output prediction (network)*

**Question:** What does each request get?

```
app.param("zip", function(req, res, next, zip) {
   if (zip === "80015") {
      req.forecast = { high: 95, low: 72 };
   }
   next();
});
app.get("/weather/:zip", function(req, res) {
   if (req.forecast) {
      res.json(req.forecast);
   }
   else {
      res.status(404).json({ error: "Unknown ZIP code" });
   }
});
```

**Parts and answers:**
- /weather/12345: **404 with {"error":"Unknown ZIP code"}  (choices: 200 with {"error":"Unknown ZIP code"}, 404 with {"error":"Unknown ZIP code"}, 404 Cannot GET /weather/12345, 200 with {})**
- /weather/80015, with next() removed: **No response at all  (choices: 200 with {"high":95,"low":72}, 404 with the error JSON, No response at all, 500 error page)**

**Explanation:** 12345 sets no forecast, so the route sends status 404 with the JSON error body. Without next() the parameter middleware never hands the request to the route, so nothing is sent.

*Source: book activity 6.5.7*
