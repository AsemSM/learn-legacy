# SWE 363 Web Engineering and Development: Chapter 9, Exam-eve review

*Part of the full export (swe363-course.md). Exported from the course app; read from the source (04-source, loaded the way tools/build.py loads it).*

How to use this file: it is the full text of an interactive course app, flattened so it can be read without running it. Headings: `##` chapter, `###` section, `####` slide (in deck order). Under each slide, a small italic line gives its position (Chapter N, slide k of n, counted the way the app counts, including the Practice launcher slides) and its stable id (`chapter:slide-id`), so you can point the student back to it; in the app, adding `#ch3-why-frames` (chapter, hyphen, slide id) to the course link opens that slide. Teaching slides give the explanation, then the worked example, what is on the board (tables as Markdown tables, drawn figures as their labels), the steps of step-through slides, a description of the interactive model (the app's own tutor notes: what it shows, its controls and key values), any hint, and the Remember line. Quick checks give the question, lettered options with the correct one marked, the answer, why, why not the others, the hint and the source. The Practice part at the end lists the textbook questions with answers and explanations. Subscripts are written as x_k and powers as x^k. Answers are included: when helping a student, guide before revealing.

## Chapter 9: Exam-eve review

**Scope:** Exam-eve review of the SWE 363 final (chapters 4 to 8): how to read the exam booklet (screen, file structure, sequence diagram, code); JavaScript conversions, equality, truthy values, array and object methods, functions, strings, dates and exceptions; JSON and fetch (response.ok, what resolves and what rejects); React JSX, props, events, state, effects and forms; Node http, npm, semantic versioning and ES modules; Express routes, request data (query, body, params) and middleware order; MongoDB shell queries and updates; Mongoose return values, validation and updates; REST verbs and status codes; JWT tokens, headers and localStorage; password hashing with bcrypt; the MERN Message Board failure paths; and where the course textbook and running code disagree.

*Reading: Chapters 4 to 8 of this deck · 28 slides in the deck (3 quick checks), 13 book questions, sections: 0. Overview, 1. The booklet, 2. JavaScript, 3. React, 4. Node and Express, 5. MongoDB and REST, 6. Auth and MERN, 7. Textbook and code, 8. Mixed review*

**Key points of the chapter:**
- Read the booklet in the order the questions use it: screen, files, sequence diagram, then the code route by route, writing the status code next to every arrow.
- Everything from the URL or a form arrives as a string: `req.params.id === 7` is false for `/items/7`.
- fetch rejects only when no answer comes; a 404 or 400 resolves with `ok` false, and a 200 with `null` resolves too.
- `find()` gives an array (`[]` when nothing matches); `findOne()` and `findById()` give `null`; a malformed id throws a CastError.
- Express runs middleware and routes in the order they were added and stops at the first one that sends; without `next()` and without a reply the request hangs.
- A state setter asks for a new render; the variable keeps its old value until then. `[]` runs an effect once, `[x]` again when x changes.
- jwt-simple `decode` verifies and throws on a bad token; the payload is readable by anyone; bcrypt hashes differ every time and only `compareSync` checks them.

### 9.0 Overview

#### Chapters 4 to 8 on one screen per topic

*Label: SWE 363 · Exam-eve review · Chapter 9, slide 1 of 28 · title slide · id `review:start`*

This is the page for the last hour. Nothing here is new. Each screen squeezes one exam topic down to the rules that decide answers, the exact values worth memorising, and the places where careful students still lose the mark.

The final gives you one app you have never seen and asks 50 questions about it, so the first screen is about reading that booklet. Then come JavaScript, React, Node and Express, MongoDB and REST, and authentication with the full MERN app. A short screen lists where the course textbook and running code disagree, and three mixed questions close the review.

Read a screen, cover it, and say its rules out loud. If one will not come back, follow its "Go back to" links to the slide that teaches it in full. Three screens have a live panel: run it once, it takes seconds.

### 9.1 The booklet

#### Fifteen minutes with an app you have never seen

*Label: The booklet · Chapter 9, slide 2 of 28 · teaching slide · id `review:booklet`*

Every question points back to the booklet, and you keep it for the whole exam. So the 15 minutes are not for memorising: they are for building a map you can look things up in fast.

Read in the order the questions travel. The **screen** tells you what a user can do. The **file structure** tells you where each job lives. The **sequence diagram** tells you which request each action sends. Only then read the **code**, one route and one component at a time, and write in the margin what each one sends back when things go right and when they do not.

Most wrong answers on this exam come from the failure paths: the id that is not stored, the missing header, the empty form. Those are what the margin notes are for.

Go back to the whole Message Board, one click, every layer, the Music API loop

**On the board:**

| Read | Mark in the margin |
|---|---|
| **1 Screen** | Each button and form: which request it will send. What shows while loading, when the list is empty, after an error. |
| **2 Files** | Client or server. In `server.js`: the parsers (`express.json`, `urlencoded`), `cors()`, each mount path. The model: required fields, defaults. |
| **3 Sequence** | Next to every arrow: method, full path, the route line it hits, the status it returns. An arrow no route can match is a question. |
| **4 Code** | Per route: what is awaited, what is sent for `null` or an empty array, which branch sends which status. Per component: initial state, effect dependencies, what renders for `null`. |
| **Always** | Strings from `req.params`, `req.query` and forms; a missing `await`; header names (`X-Auth` or `Authorization: Bearer`); which routes sit behind the auth check. |

**Remember:** Screen, files, sequence, code. Write the status code beside every arrow and the null case beside every route.

### 9.2 JavaScript

#### Conversions, equality and truthy values

*Label: JavaScript · Chapter 9, slide 3 of 28 · teaching slide · id `review:js-convert`*

**`+`** joins as text the moment either side is a string, left to right; `-`, `*`, `/` and `%` turn strings into numbers. **`==`** converts before comparing, `===` never does, and `switch` uses `===`. Two strings compare letter by letter. **Falsy**: `0`, `""`, `NaN`, `undefined`, `null`, `false`; everything else is truthy, including `"0"`, `"false"` and `[]`. `&&` and `||` return one of their operands.

**Where marks go.** form values summed with `+=` (`["90","85"]` gives 4542.5 after `/ 2`); `if (x = "50")` assigns and is always true; the first true `else if` wins, so order decides; a `case` without `break` runs into the next one; `NaN === NaN` is false.

Go back to when + joins, == and ===, truthy and falsy, switch

**Interactive model (described, since it runs only in the app):** Rows panel: ten one-line JavaScript expressions on conversions, equality and truthy values, each with its result ("3" + 5 * 2 is "310", 1 + 2 + "3" is "33", "5" - 2 is 3, 3 == "3" true, 3 === "3" false, "2" < "12" false, null == 0 false, 0 || "none" is "none", 0 && "none" is 0, "false" is truthy). No controls besides Run.

**Remember:** One string turns + into joining; == converts, === does not; only six values are falsy.

#### Arrays and objects: changed in place, or new

*Label: JavaScript · Chapter 9, slide 4 of 28 · teaching slide · id `review:js-arrays`*

`push`, `pop`, `shift`, `unshift`, `splice` and `sort` **change the array**; `map`, `filter`, `slice` and `concat` **return a new one**. `push` returns the new length, `pop` the removed item, `splice` an array of removed items. `find` gives the first match or `undefined`. Arrays and objects are **shared**: a function that changes a property changes the caller's object; pointing the parameter at a new object does not. A `Map` uses `get`, `set`, `has` and `size` (no parentheses).

**Where marks go.** `sort()` with no function sorts as text; `map(x => { x * 2 })` has braces and no `return`, so every item is `undefined`; reading past the end gives `undefined`, not an error; `map["TX"] = ...` on a Map adds no entry.

Go back to add and remove, sorting, in place or new, copy or share, the Map object

**Interactive model (described, since it runs only in the app):** Rows panel: array methods and what they return (sort as text gives [21, 34, 4, 90]; with (a, b) => a - b numeric; push returns the new length 4; pop returns 6; splice(0, 2) returns [2, 4]; map with braces and no return gives [undefined, undefined]; find with no match is undefined; filter returns a new array [12, 8]).

**Remember:** Mutators change the array and return a length or the removed items; map and filter return a new array.

#### Functions, strings, dates and errors

*Label: JavaScript · Chapter 9, slide 5 of 28 · teaching slide · id `review:js-functions`*

Arguments go in by position: a missing one is `undefined`, an extra one is ignored, and a function without `return` returns `undefined`. A declaration can be called above its line; a function stored in a `let` cannot. An arrow with braces needs `return`. Strings never change in place: `replace` returns a new string and changes only the first match. In `try`, the lines after a throw are skipped, `catch` runs, then `finally` runs whatever happened.

**Where marks go.** months count from 0 (`new Date(2017, 12, 25)` is January 25, 2018); `getDay` is the weekday, `getDate` the day of the month; `substring(3, 6)` stops before index 6 while `substr(3, 6)` takes six letters; with no `catch`, `finally` runs and then the program stops.

Go back to calling a function, three function forms, strings, dates, finally and order

**On the board:**

| Code | Result |
|---|---|
| `function f(a, b) { return a + b; } f(2)` | `NaN` (2 + undefined) |
| `const sq = (x) => { x * x }; sq(3)` | `undefined` |
| `"I am Spartacus!".replace("spart", "mart")` | unchanged: case differs |
| `"As you wish.".substring(3, 6)` | `"you"` |
| `new Date(2016, 0, 30).getDay()` | `6` (Saturday) |
| `Math.floor(Math.random() * 10)` | 0 to 9, never 10 |
| `try { throw x } catch { A } finally { B } C` | A, B, C |
| `try { throw x } finally { B } C` | B, then the program stops |

**Remember:** Missing argument or missing return gives undefined; strings return new values; finally always runs.

#### Practice from the book

*Label: Practice · JavaScript · Chapter 9, slide 6 of 28 · practice launcher · id `review:practice-s2`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): R-N1, R-N2.

### 9.3 React

#### JSON and fetch: what counts as failure

*Label: React · Chapter 9, slide 7 of 28 · teaching slide · id `review:json-fetch`*

JSON names are double-quoted; no trailing commas, no single quotes. `fetch` returns a promise of a Response and **rejects only when no answer comes** (server down). `response.ok` is true for 200 to 299. `response.json()` is a promise too, so it needs `await`. A POST or PUT needs `method`, the header `Content-Type: application/json` and `body: JSON.stringify(obj)`.

**Where marks go.** a try/catch alone misses a 404; 200 with `null` resolves, and `song.title` then throws in the client; `response.json()` on a 204 throws; without the header `req.body` is `undefined`; `JSON.stringify` drops `undefined` and functions.

Go back to strict JSON, what stringify drops, fetch POST, response.ok

**On the board:**

| Server answers | fetch | `ok` | `await response.json()` |
|---|---|---|---|
| 200 + JSON array | resolves | true | the array |
| 200 + `null` | resolves | true | `null` |
| 201 + the new item | resolves | true | the item, with `_id` |
| 204, no body | resolves | true | throws |
| 404 `Not Found` (text) | resolves | false | throws (not JSON) |
| 400 + JSON error | resolves | false | the error object |
| 401 + JSON error | resolves | false | the error object |
| no answer at all | **rejects** | none | never reached |

**Remember:** fetch resolves for every HTTP status; check response.ok, then parse only a body that exists.

#### JSX, props and events

*Label: React · Chapter 9, slide 8 of 28 · teaching slide · id `review:react-jsx`*

Values go in `{ }`; use `className` and `htmlFor`; every tag closes (`<br />`); one parent element or a fragment. Component names start with a capital. Attributes become one **props** object: `rating="3"` is a string, `rating={3}` a number, and a missing prop is `undefined`. An event prop takes a **function**: `onClick={add}`, or `onClick={() => add(5)}` to pass an argument. `cond && <p>` renders the paragraph or nothing.

**Where marks go.** `onClick={add()}` calls `add` during render (with a setter inside, "Too many re-renders"); `{count && ...}` with count 0 prints `0`; `href="{url}"` is the literal text; `on="false"` is a truthy string; `true`, `false`, `null` and `undefined` render nothing.

Go back to the rules of JSX, props, events, the && that prints 0, conditional rendering

**On the board:**

| JSX | On the screen |
|---|---|
| `<Greeting /> with {props.name}` | nothing for the name: `undefined` |
| `{props.days} days remain.` without `days` | `" days remain."` |
| `{0 && <p>Late</p>}` | `0` |
| `{"" && <p>Late</p>}` | nothing |
| `<a href="{url}">` | the link goes to `{url}` |
| `<button onClick={hello}>` | runs hello on each click |
| `<button onClick={hello()}>` | runs hello once, while rendering |
| `<greeting />` | an unknown HTML tag, not your component |

**Remember:** Props are one read-only object; strings in quotes, everything else in braces; pass the handler, do not call it.

#### State and effects

*Label: React · Chapter 9, slide 9 of 28 · teaching slide · id `review:react-state`*

`const [count, setCount] = useState(0)`: value first, setter second. Calling the setter **asks for a new render**; the variable keeps its old value until that render. Changing a plain variable redraws nothing. An object setter **replaces** the whole object, so spread the old one: `setMovie(m => ({...m, title}))`. An effect runs **after** the render. The effect function itself is not `async`: define an async function inside it and call it.

**Where marks go.** two `setCount(count + 1)` in one click add 1, not 2 (`c => c + 1` twice adds 2); `console.log(count)` after the setter prints the old value; setting the same value again does not render; in development `StrictMode` runs a `[]` effect twice, so the server log shows two GETs.

Go back to a setter asks, objects in state, useEffect, the dependency array, MessageList

**On the board:**

| Dependency array | The effect runs |
|---|---|
| none | after **every** render; with a fetch and a setter inside, forever |
| `[]` | once, after the first render |
| `[zip]` | after the first render and whenever `zip` changes |
| `[messageId]` | when the route's id changes (the edit form) |

| After | Screen and console |
|---|---|
| first render, `isLoading` true | the spinner, before any data |
| typing in an input that only sets `input` | no new fetch: `zip` is unchanged |
| `setMessages(null)` then `messages.map` | TypeError in render: blank page |

**Remember:** The setter re-renders later; the variable is old until then. No array: every render; []: once; [x]: when x changes.

#### Forms and controlled inputs

*Label: React · Chapter 9, slide 10 of 28 · teaching slide · id `review:react-forms`*

The form gets `onSubmit`, and the handler starts with `event.preventDefault()`, or the browser reloads the page. A **controlled** input has `value={state}` and an `onChange` that sets that state from `e.target.value`. Many inputs can share one state object: each input has a `name`, and one handler writes `[name]: value` into a copy. A checkbox uses `checked` and `e.target.checked`.

**Where marks go.** `value` without `onChange` makes a field you cannot type in; before an input is touched its key is missing, so it reads `undefined`; a submit with empty fields still sends the request unless the handler checks first; the state key (`messageText`) and the API key (`text`) may differ, and the submit handler maps one to the other.

Go back to form submission, controlled inputs, many inputs, one object, AddMessage, adding an empty message

**On the board:**

```
const [inputs, setInputs] = useState({});

function handleChange(event) {
   const name = event.target.name;
   const value = event.target.value;
   setInputs(values => ({...values, [name]: value}));
}

function handleSubmit(event) {
   event.preventDefault();
   alert("Email: " + inputs.email);
}

<input name="email" value={inputs.email || ""}
       onChange={handleChange} />
```

Type only a username and submit: `inputs` is `{ username: "snoopy" }` and the alert says `Email: undefined`.

**Remember:** preventDefault, then value plus onChange; one state object needs name on every input and a spread copy.

#### Practice from the book

*Label: Practice · React · Chapter 9, slide 11 of 28 · practice launcher · id `review:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): R-N3.

### 9.4 Node and Express

#### Node, npm and modules

*Label: Node and Express · Chapter 9, slide 12 of 28 · teaching slide · id `review:modules-npm`*

`createServer(cb)` makes the server, `listen(3000)` starts it, `end()` sends the reply. `npm install x` puts x in `node_modules` and adds `"x": "^1.9.1"` to `dependencies`; `-g` is for command-line tools. The caret allows anything below the next major. Named exports need braces on both sides; one default export per file, imported without braces under any name.

**Where marks go.** a browser module needs `type="module"`, a `./` path and a web server; importing a name the file does not export fails before any line runs; a server without `end()` never answers.

Go back to the http server, npm commands, package.json, exporting, importing, when modules break

**On the board:**

| hello.js exports | main.js imports | Result |
|---|---|---|
| `export default greet` | `import greet from "./hello.js"` | works |
| `export default greet` | `import hi from "./hello.js"` | works: any name |
| `export default greet` | `import { greet } from "./hello.js"` | error: no export named greet |
| `export { sayHi }` | `import sayHi from "./hello.js"` | error: no default export |
| `export { sayHi }` | `import { sayHi } from "hello.js"` | error: no `./` |
| `export sayHi;` | any | SyntaxError in hello.js |
| two `export default` | any | SyntaxError: duplicate |

| `^1.9.1` accepts | rejects |
|---|---|
| 1.9.2, 1.10.0 | 2.0.0, 1.9.0 |

**Remember:** Braces for named, none for default; type="module" and ./ in the browser; the caret stays below the next major.

#### Routes and where request data lives

*Label: Node and Express · Chapter 9, slide 13 of 28 · teaching slide · id `review:express-routes`*

A route matches a **method and a path**: `app.get("/hello", ...)`. No match gives 404 `Cannot GET /x`. Matching ignores letter case, one trailing slash and the query string, but not extra letters. `app.use("/api/songs", router)` puts its prefix in front of every router path. Data arrives in three places, **always as strings** unless it came as JSON: after `?` in `req.query` (no setup), a form body in `req.body` (needs `express.urlencoded`; JSON needs `express.json`), a `:name` segment in `req.params`.

**Where marks go.** `/user/jblack` does not match `/users/:username`; a parameter is one segment, so `/users/a/b` is 404; `req.query` keys are case-sensitive; `res.send("hi")` is HTML, an object becomes JSON; `sendStatus(404)` sends the text `Not Found`; sending twice throws "Cannot set headers after they are sent".

Go back to routes, sending, req.query, req.body, req.params, express.Router

**Interactive model (described, since it runs only in the app):** Server panel: an Express app with GET /hello (reads req.query.name) and GET /items/:id (compares the number 7 with the string req.params.id using ===, so it sends 404). Request picker: GET /hello?name=Bob, GET /Hello?Name=Bob (path matches, query key does not: Hello, undefined!), POST /hello (404 Cannot POST), GET /hello/?name=Li (trailing slash matches), GET /items/7 (404 Not Found), GET /item/7 (404 Cannot GET).

**Remember:** Method and path, case-insensitive; query, body and params are strings; the mount path is part of the URL.

#### Middleware order and next()

*Label: Node and Express · Chapter 9, slide 14 of 28 · teaching slide · id `review:express-middleware`*

Middleware is `function (req, res, next)`. Express runs every `app.use` and every route **in the order they were added** and stops at the first one that sends a response; `next()` passes the request on. A middleware placed before the routes runs for every request, even ones that end in 404. Placed between two routes, it runs only for requests the first route did not answer. Route-level middleware, `router.post("/", checkToken, handler)`, guards that one route.

**Where marks go.** no `next()` and no reply means no response at all, not a 404 and not a 500; a middleware that sends 401 without `next()` stops the route from running; in Express 5, the version this course runs, a route with no body parser sees `req.body` as `undefined`, `req.body.name` throws, and the client gets 500, in an async route too. Express 4 answers an error thrown in an async route with nothing at all.

Go back to middleware, the order rule, forgetting next(), no parser, checkToken on writes

**On the board:**

```
app.use(express.json());
app.get("/api/notes", (req, res) => res.json(notes));
app.use(function (req, res, next) {
   if (!req.headers["x-auth"])
      return res.status(401).json({ error: "Missing token" });
   next();
});
app.post("/api/notes", (req, res) => {
   notes.push(req.body);
   res.sendStatus(201);
});
```

| Request | Answer |
|---|---|
| GET /api/notes, no header | 200: the route is above the check |
| POST /api/notes, no header | 401 `Missing token` |
| GET /api/other, no header | 401, not 404: the check runs first |
| POST with `X-Auth: abc` | 201: this check only tests presence |

**Remember:** Top to bottom, first reply wins; next() passes on; no next and no reply hangs.

#### Practice from the book

*Label: Practice · Node and Express · Chapter 9, slide 15 of 28 · practice launcher · id `review:practice-s4`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): R-N6.

### 9.5 MongoDB and REST

#### MongoDB: queries, updates and what they report

*Label: MongoDB and REST · Chapter 9, slide 16 of 28 · teaching slide · id `review:mongo-shell`*

`find(q)` returns every match, `findOne(q)` only the first. Two conditions in one object are an AND. An array field matches when **any** element matches. A range on one field goes in one object: `{ price: { $gte: 13000, $lte: 14000 } }`. `updateOne` and `deleteOne` touch the first match only; the `Many` forms touch all. `$set` sets (and adds a missing field), `$inc` adds, `$unset` removes.

**Where marks go.** `{ year: "2013" }` and `{ make: "ford" }` match nothing (type and case count); setting a field to the value it already has reports matched 1, modified 0; `$inc: { stamina: 1 }` adds 1, it does not set 1; an ObjectId is 12 bytes, written as 24 hex characters.

Go back to find and findOne, query operators, updating, update operators, deleting, _id

**On the board:**

| Command | Reports |
|---|---|
| `find(q)`, no match | an empty result, not `null` |
| `findOne(q)`, no match | `null` |
| `insertOne(doc)` | `{ acknowledged, insertedId }` |
| `updateOne(q, u)` | `{ matchedCount, modifiedCount, ... }` |
| `updateOne`, 3 matches | changes 1 |
| `deleteOne(q)` | `{ acknowledged, deletedCount }` |
| `deleteOne({})` | removes the first document |
| `deleteMany({})` | empties the collection |

**Remember:** find: all or empty; findOne: first or null; the One forms touch only the first match.

#### Mongoose: what each call gives back

*Label: MongoDB and REST · Chapter 9, slide 17 of 28 · teaching slide · id `review:mongoose`*

A schema gives types and rules (`required`, `min`, `max`, `default`); `mongoose.model("Song", schema)` works on the collection `songs` (Person on `people`). `save()` or `create()` with a broken rule throws a ValidationError and stores nothing. Every call takes time, so the route is `async` and each call is **awaited** inside try/catch. Chains read left to right: `.where().in().sort({ birthDate: "desc" }).limit(2).exec()`.

**Where marks go.** a field not in the schema is dropped silently; `name: ""` fails `required`; validators do **not** run on `updateOne` unless `runValidators` is set, so popularity 50 is stored; a plain object in `updateOne` is treated as `$set`; forgetting `await` gives a Query object, not documents.

Go back to schema and model, validation, finding, chaining, updating with Mongoose

**On the board:**

| Call | Match | No match | Id like `"abc"` |
|---|---|---|---|
| `find(q)` | array | `[]` | throws CastError |
| `findOne(q)` | document | `null` | throws CastError |
| `findById(id)` | document | `null` | throws CastError |
| `updateOne(q, u)` | `matchedCount` 1 | `matchedCount` 0 | throws CastError |
| `deleteOne(q)` | `deletedCount` 1 | `deletedCount` 0 | throws CastError |
| `new Song({})` then `save()` | saved, with `_id` and `__v: 0` |   | ValidationError if a rule breaks |

**Remember:** find gives an array, findOne and findById give null, a malformed id throws; deleteOne reports deletedCount, never matchedCount.

#### REST verbs and the status codes this course uses

*Label: MongoDB and REST · Chapter 9, slide 18 of 28 · teaching slide · id `review:rest-status`*

A RESTful API does CRUD on resources over HTTP. The id travels in the URL path, the data in a JSON body. REST says what a reply **should** be; the code decides what it **is**. A route that sends whatever `findById` returned answers **200 with `null`** for an id that is not stored; only a route that checks (`if (!song)`, `matchedCount === 0`, `deletedCount === 0`) sends 404. GET, PUT and DELETE are idempotent; POST is not: posting twice makes two items.

**Where marks go.** 204 means success with no body; DELETE twice gives 204, then 404; PUT with an unchanged body still gives 204; a PATCH with no PATCH route is 404 `Cannot PATCH`; a bad login and a bad token are 401, not 404; a malformed id lands in `catch`, usually 400.

Go back to verbs and codes, three answers from one route, PUT, DELETE, the five routes

**On the board:**

| Request | Success | Failure in the book's code |
|---|---|---|
| POST /api/songs | **201** + the new item | 400 ValidationError |
| GET /api/songs | **200** + array (maybe `[]`) | 400 |
| GET /api/songs/:id | **200** + the item | 200 `null` (unchecked) or 404; 400 bad id |
| PUT /api/songs/:id | **204**, no body | 404 if `matchedCount` 0; 400 |
| DELETE /api/songs/:id | **204**, no body | 404 if `deletedCount` 0; 400 |
| POST /api/auth | **200** + `{ token }` | 401 bad username or password |
| protected route | **200** | 401 missing or invalid token |
| POST /api/user | **201** | 418 if username or password is missing |

**Remember:** 201 create, 200 read, 204 update and delete, 400 bad input, 401 auth, 404 only where the code checks.

#### Practice from the book

*Label: Practice · MongoDB and REST · Chapter 9, slide 19 of 28 · practice launcher · id `review:practice-s5`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): R-N5, R-N4.

### 9.6 Auth and MERN

#### Tokens: JWT, headers and localStorage

*Label: Auth and MERN · Chapter 9, slide 20 of 28 · teaching slide · id `review:auth-jwt`*

The client POSTs username and password, gets a signed token, stores it, and sends it with every later request; the server **checks the signature**. A JWT is `header.payload.signature` in base64url: anyone can read the payload, only the secret can sign it. jwt-simple `decode(token, secret)` returns the payload **or throws**; jsonwebtoken's `verify` throws, while its `decode` checks nothing.

**Where marks go.** Node lowercases header names, so `req.headers["X-Auth"]` is `undefined`; with nothing stored, `getItem("token")` is `null` and the header carries the text `"null"`: "Invalid JWT", not "Missing"; a Bearer header is read with `split(" ")[1]`.

Go back to the token flow, inside a JWT, jwt-simple, the auth server, storing the token, the token line

**On the board:**

| Client sends | Server answers |
|---|---|
| no `X-Auth` header | 401 `{"error":"Missing X-Auth header"}` |
| `X-Auth: null` (nothing stored) | 401 `{"error":"Invalid JWT"}` |
| token with one character changed | 401 Invalid JWT (decode throws) |
| a good token in `Authorization` | 401 Missing X-Auth header |
| a good token in `X-Auth` | passes; the route runs |
| form-encoded login to a JSON-only server | 500: `req.body` is undefined |

| localStorage | Behaviour |
|---|---|
| `setItem("token", t)`, reload | still there (same origin) |
| `getItem("missing")` | `null` |
| `removeItem("token")` | the next write gets 401 |

**Remember:** Signed, not encrypted; decode throws on any change; a missing token is sent as the string "null".

#### Passwords: hashes, salt and bcrypt

*Label: Auth and MERN · Chapter 9, slide 21 of 28 · teaching slide · id `review:auth-hash`*

A hash turns any input into a fixed-length digest and cannot be run backwards; one changed letter changes the whole digest. The server stores only the hash and, at login, hashes what was typed and compares. A random **salt** per password, stored with the hash, defeats precomputed tables. bcrypt is slow on purpose. `bcrypt.hashSync(password, 10)` returns 60 characters (`$2a$` or `$2b$`, cost, salt, digest) and is **different every time**; `bcrypt.compareSync(password, hash)` returns true or false.

**Where marks go.** two `hashSync` results are never `===`; arguments swapped quietly return false; case matters (`OpenSesame` fails); encrypting passwords is the wrong answer, because encryption is reversible; a site that stores hashes cannot email you your password; each step up in the cost factor (the 10) doubles the time.

Go back to login by hash, salt, strong passwords, bcrypt, hashing in the API

**On the board:**

| Code | Result |
|---|---|
| `h1 = bcrypt.hashSync("opensesame", 10)` | 60 characters |
| `h1 === bcrypt.hashSync("opensesame", 10)` | `false` |
| `bcrypt.compareSync("opensesame", h1)` | `true` |
| `bcrypt.compareSync("OpenSesame", h1)` | `false` |
| `bcrypt.compareSync(h1, "opensesame")` | `false`, no error |
| add a user | calls `hashSync` |
| log in | finds the user, calls `compareSync` |

**Remember:** Hash, never encrypt; a new salt every time; compareSync(typed, stored) is the only check.

#### The MERN app when something fails

*Label: Auth and MERN · Chapter 9, slide 22 of 28 · teaching slide · id `review:mern-fails`*

**M**ongoDB stores, **E**xpress answers API requests, **R**eact draws the screen and calls the API, **N**ode hosts the server. The React page comes from another port, so the server needs `cors()`. The client's API module returns parsed data when `response.ok` and `null` otherwise; a non-2xx never throws, a stopped server does. So trace every failure one layer further: what the function returned, and what the component does with it.

**Where marks go.** the X on a card removes it from state at once, even if the DELETE fails, and it comes back on the next load; Add with empty fields still sends the POST, gets 400, and still navigates home; the client body format must match a parser the server installed.

Go back to one app, four layers, why cors(), MessageApi, MessageList, when the app breaks, body format

**On the board:**

| What happens | What the screen shows |
|---|---|
| GET list answers 500 | `setMessages(null)`, `null.map`: blank page, header too |
| server is down | fetch rejects before `setIsLoading(false)`: spinner forever |
| no `cors()` | the GET runs on the server, but the page gets "Failed to fetch" |
| edit page for an absent id | GET 404, `null.username` in the effect: form stays empty, no crash |
| X while logged out | card disappears, DELETE gets 401, card returns on reload |
| Save with empty text | PUT 400, back on the list, old text kept |
| first visit in development | two GETs in the server log (StrictMode) |

**Remember:** Non-2xx returns null, it does not throw; null in render blanks the page, null in an async effect does not.

#### Practice from the book

*Label: Practice · Auth and MERN · Chapter 9, slide 23 of 28 · practice launcher · id `review:practice-s6`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): R-N8, R-N9.

### 9.7 Textbook and code

#### Where the textbook and running code disagree

*Label: Textbook and code · Chapter 9, slide 24 of 28 · teaching slide · id `review:book-vs-code`*

Each line in the table was run with today's versions of the libraries. The chapters teach what really happens and flag the textbook's claim once; here are all of them in one place, so neither version surprises you.

Many references, including the course textbook, say what the middle column says; running the code shows the right column. On an exam, answer from the question's own code: if the code checks `result.matchedCount` after a `deleteOne`, trace that line exactly as written, even though it never sends 404.

The practice keys and mock finals assume Express 5, the version this course runs, and the mock booklets say so. The last two rows show where Express 4, which older references use, answers differently.

Go back to find and findOne, the DELETE route, callbacks and await, the dependency array

**On the board:**

| Topic | The textbook says | Running it shows |
|---|---|---|
| `find` with no match | returns `null`, like `findOne` | an empty result (`[]`); only `findOne` gives `null` |
| DELETE route | `matchedCount === 0` sends 404 | `deleteOne` reports `deletedCount`, so an absent id gets 204 |
| Mongoose callbacks | `exec(function (err, docs) ...)` | removed in Mongoose 7; today the first GET crashes. `await` works |
| first weather effect | `useEffect` with no array works | it fetches without end; it needs `[]` |
| route parameters | `/user/jblack` matches `/users/:username` | 404 `Cannot GET /user/jblack` |
| update page | PUT to `/api/songs`, id in the body | 404 against `router.put("/:id")` |
| semantic versioning | minor = bug fixes | minor adds features; patch fixes bugs |
| bcryptjs hashes | start with `$2a$` | `$2b$` today; both verify |
| `req.body` when the parser skips the request | Express 4: `{}`, so `req.body.name` is `undefined` | Express 5: `undefined`, so `req.body.name` throws |
| an error thrown in an async route | Express 4: never answered; the request hangs and Node reports an unhandled rejection | Express 5: caught, and the client gets 500 |

**Remember:** Trace the code that is printed; know the textbook's version so it does not throw you.

### 9.8 Mixed review

#### Quick check: Mixed review

*Label: Check · Mixed review · Chapter 9, slide 25 of 28 · quick check · id `review:check-fetch`*

**Question:** ```
try {
   const response = await fetch("/api/songs/" + id);
   console.log("ok:", response.ok);
} catch (err) {
   console.log("caught");
}
``` The server answers 404. What is printed?

- **A.** `caught`
- **B.** `ok: false`  (correct)
- **C.** `ok: true`
- **D.** Nothing: fetch waits for a 2xx

**Answer:** B. `ok: false`

**Why:** fetch resolves for every HTTP answer. A 404 is an answer, so the line after `await` runs and `response.ok` is false (it is true only for 200 to 299). fetch rejects only when no answer comes at all.

**Why not the others:**
- A: catch runs only when fetch rejects, which needs a network failure such as a stopped server, not an error status.
- C: ok is true only for 200 to 299; 404 is outside that range.
- D: fetch does not retry or wait for success; the 404 settles the promise.

**Hint:** Does a 404 mean no answer arrived?

*Source: Generated, key checked by running the code*

#### Quick check: Mixed review

*Label: Check · Mixed review · Chapter 9, slide 26 of 28 · quick check · id `review:check-find`*

**Question:** ```
const list = await Student.find({ name: "Zoe" });
``` No student is named Zoe. What is `list`?

- **A.** `null`
- **B.** `undefined`
- **C.** `[]`  (correct)
- **D.** A thrown error

**Answer:** C. `[]`

**Why:** `find` always resolves to an array, and with no match it is empty. Only `findOne` and `findById` resolve to `null`; an error comes only from a bad id or a broken query.

**Why not the others:**
- A: null is what findOne and findById give for no match; it is also what the textbook claims for find, but running it gives an empty array.
- B: undefined is what a forgotten return or a missing property gives; Mongoose always resolves find with a value.
- D: Matching nothing is a normal result, not an error.

**Hint:** Which method answers with a list?

*Source: Generated, key checked by running the code*

#### Quick check: Mixed review

*Label: Check · Mixed review · Chapter 9, slide 27 of 28 · quick check · id `review:check-header`*

**Question:** The client sends the header `X-Auth: eyJ0eXAi...` with a good token. On the server, what is `req.headers["X-Auth"]`?

- **A.** `undefined`  (correct)
- **B.** the token string
- **C.** `"X-Auth"`
- **D.** the decoded payload

**Answer:** A. `undefined`

**Why:** Node stores every incoming header name in lowercase. `req.headers["x-auth"]` holds the token; the capitalised key is never set, so it reads `undefined`.

**Why not the others:**
- B: That is what req.headers["x-auth"] gives; the key with capitals does not exist.
- C: req.headers maps names to values; it never returns the name itself.
- D: Nothing decodes a header automatically; the route calls jwt.decode itself.

**Hint:** How does Node store header names?

*Source: Generated, key checked by running the code*

#### Finish

*Chapter 9, slide 28 of 28 · finish slide · id `review:finish`*

## Practice: book questions

### Chapter 9: Exam-eve review, book questions

#### 9.2 JavaScript (book questions)

##### R-N1

*mcq · Generated: output prediction*

**Question:** The scores come from a form. What is printed?

```
const scores = ["90", "85"];
let total = 0;
scores.forEach(s => total += s);
console.log(total / 2);
```

- **A.** `87.5`
- **B.** `"09085"`
- **C.** `4542.5`  (correct)
- **D.** `NaN`

**Answer:** C. `4542.5`

**Explanation:** `0 + "90"` joins to `"090"`, then `"09085"`. Division turns that numeric text back into the number 9085, and half of it is 4542.5.

**Why not the others:**
- A: That would need the strings converted first, with parseInt or Number; += joins them as text.
- B: That is total itself; dividing by 2 converts it back to a number.
- D: NaN needs text that is not a number; "09085" is numeric text, so / converts it cleanly.

*Source: ch4 plus-joins; book 4.2 activities*

##### R-N2

*multi · Generated: select all (zero, one or more)*

**Question:** Which statements are true after this code runs? Select all that apply.

```
const a = [3, 20, 100];
const b = a.sort();
const n = b.push(7);
```

- **A.** `a.length` is 4  (correct)
- **B.** `a[0]` is 100  (correct)
- **C.** `a[0]` is 3
- **D.** `b` is a sorted copy and `a` is unchanged
- **E.** `n` is `[100, 20, 3, 7]`

**Answer:** A. `a.length` is 4, B. `a[0]` is 100

**Explanation:** `sort()` with no function compares as text, so "100" < "20" < "3", and it sorts `a` itself and returns that same array. `b.push(7)` therefore adds to `a` too, and returns the new length, 4.

**Why not the others:**
- C: 3 comes first only in a numeric sort, which needs (a, b) => a - b.
- D: sort changes the array in place and returns the same array, not a copy.
- E: push returns the new length (4), not the array.

*Source: ch4 sorting, add-remove*

#### 9.3 React (book questions)

##### R-N3

*fill · key question (Setter timing and the && that prints 0, together in one component.) · Generated: state and rendering*

**Question:** Pick what happens.

```
function Cart() {
   const [count, setCount] = useState(0);
   function add() {
      setCount(count + 1);
      setCount(count + 1);
      console.log(count);
   }
   return (
      <div>
         {count && <p>Items: {count}</p>}
         <button onClick={add}>Add</button>
      </div>
   );
}
```

**Parts and answers:**
- Before any click, the page shows: **`0` and the button  (choices: only the button, `0` and the button, `Items: 0` and the button, `false` and the button)**
- After one click, the console shows: **`0`  (choices: `1`, `2`, `0`, `undefined`)**
- After that click, the page shows: **`Items: 1`  (choices: `Items: 2`, `Items: 1`, `0`, `Items: 0`)**

**Explanation:** `0 && ...` gives 0, and React prints the number 0. Both setter calls ask for `0 + 1`, because `count` keeps the value of this render, so the next render shows Items: 1, and the log right after the setters still prints 0.

*Source: ch5 setters, and-zero*

##### R-N11

*mcq · Generated: effect dependencies*

**Question:** The page loads. The user types `72201` (five keystrokes), clicks Submit, then clicks Submit again. How many times does `fetchForecast` run in total?

```
const [zip, setZip] = useState("90210");
const [input, setInput] = useState("");

useEffect(() => {
   fetchForecast(zip);
}, [zip]);

<input value={input} onChange={e => setInput(e.target.value)} />
<button onClick={() => setZip(input)}>Submit</button>
```

- **A.** 1
- **B.** 2  (correct)
- **C.** 3
- **D.** 8

**Answer:** B. 2

**Explanation:** The effect runs after the first render (90210), then only when `zip` changes. Typing changes `input`, not `zip`. The first Submit changes zip to 72201: a second run. The second Submit sets the same value, so React skips the render and the effect.

**Why not the others:**
- A: That is what an empty array [] would do; [zip] also runs whenever zip changes.
- C: Setting zip to the value it already has does not render again, so the effect does not run.
- D: That counts every render; the dependency array skips the renders where zip is unchanged.

*Source: ch5 deps, zip-form*

#### 9.4 Node and Express (book questions)

##### R-N7

*mcq · Generated: data type*

**Question:** What does the browser show for `GET /hello?age=21`?

```
app.get("/hello", function(req, res) {
   res.send("Next year you will be " + (req.query.age + 1));
});
```

- **A.** `Next year you will be 22`
- **B.** `Next year you will be NaN`
- **C.** `Next year you will be undefined1`
- **D.** `Next year you will be 211`  (correct)

**Answer:** D. `Next year you will be 211`

**Explanation:** Values in `req.query` are strings. `"21" + 1` joins to `"211"`, and then that joins onto the sentence.

**Why not the others:**
- A: 22 needs a number; the query string gives "21", so + joins.
- B: Nothing here turns text into a number that fails; + simply joins.
- C: Express fills req.query by itself, with no middleware, so age is defined.

*Source: ch6 query*

##### R-N6

*multi · key question (Middleware order decides which requests the auth check sees.) · Generated: select all (zero, one or more)*

**Question:** Which requests get 401? Select all that apply.

```
function checkToken(req, res, next) {
   if (!req.headers["x-auth"])
      return res.status(401).json({ error: "Missing token" });
   next();
}

app.use(express.json());
app.post("/api/notes", checkToken, function(req, res) {
   notes.push(req.body);
   res.sendStatus(201);
});
app.use(checkToken);
app.delete("/api/notes/:id", function(req, res) {
   res.sendStatus(204);
});
app.use(function(req, res) {
   res.status(404).json({ error: "No such route" });
});
```

- **A.** `POST /api/notes` with no header  (correct)
- **B.** `DELETE /api/notes/5` with no header  (correct)
- **C.** `GET /api/notes` with no header  (correct)
- **D.** `POST /api/notes` with `X-Auth: abc`

**Answer:** A. `POST /api/notes` with no header, B. `DELETE /api/notes/5` with no header, C. `GET /api/notes` with no header

**Explanation:** The POST route has checkToken in front of it. `app.use(checkToken)` then runs for every request that reaches it, so the DELETE and even the GET (which has no route) are stopped with 401 before the 404 handler. With any X-Auth value present, this check passes and the POST answers 201.

**Why not the others:**
- D: This check only tests that the header exists; "abc" is present, so next() runs and the route sends 201.

*Source: ch6 order-rule; ch8 lock-writes*

##### R-N13

*mcq · Generated: which request matches*

**Question:** Which request runs the route's callback?

```
const router = express.Router();
router.get("/:id", (req, res) => res.send("Song " + req.params.id));
app.use("/api/songs", router);
```

- **A.** `GET /api/songs/`
- **B.** `GET /api/song/5`
- **C.** `GET /api/songs/5/x`
- **D.** `GET /api/Songs/5`  (correct)

**Answer:** D. `GET /api/Songs/5`

**Explanation:** The mount path is put in front of `/:id`, giving `/api/songs/:id`, and matching ignores letter case. `/api/Songs/5` answers `Song 5`; the other three get 404.

**Why not the others:**
- A: A parameter cannot be empty, and the router has no "/" route.
- B: song is not songs; one missing letter is a different path.
- C: A parameter is one path segment; 5/x is two.

*Source: ch7 router; ch6 routes*

##### R-N10

*mcq · Generated: near-miss syntax*

**Question:** hello.js is below. Which line in main.js (loaded with `type="module"`) imports both values without an error?

```
export default function greet() { return "Hi"; }
export const name = "Alex";
```

- **A.** `import { greet, name } from "./hello.js";`
- **B.** `import greet, name from "./hello.js";`
- **C.** `import greet, { name } from "./hello.js";`  (correct)
- **D.** `import greet, { name } from "hello.js";`

**Answer:** C. `import greet, { name } from "./hello.js";`

**Explanation:** The default export is imported without braces and the named export with braces, in one line: default first, then the braces.

**Why not the others:**
- A: greet is the default export; inside braces it is looked up as a named export, and hello.js has none called greet.
- B: A named export needs braces; without them this is a SyntaxError.
- D: A browser module path must start with ./ (or / or a full URL); "hello.js" alone cannot be resolved.

*Source: ch6 importing, module-breaks*

#### 9.5 MongoDB and REST (book questions)

##### R-N5

*multi · key question (What each Mongoose call gives back when nothing matches.) · Generated: select all (zero, one or more)*

**Question:** No song has the genre `"jazz"`. Which expressions are `true`? Select all that apply.

- **A.** `(await Song.find({ genre: "jazz" })).length === 0`  (correct)
- **B.** `(await Song.find({ genre: "jazz" })) === null`
- **C.** `(await Song.findOne({ genre: "jazz" })) === null`  (correct)
- **D.** `(await Song.deleteOne({ genre: "jazz" })).matchedCount === 0`
- **E.** `(await Song.updateOne({ genre: "jazz" }, { title: "x" })).matchedCount === 0`  (correct)

**Answer:** A. `(await Song.find({ genre: "jazz" })).length === 0`, C. `(await Song.findOne({ genre: "jazz" })) === null`, E. `(await Song.updateOne({ genre: "jazz" }, { title: "x" })).matchedCount === 0`

**Explanation:** `find` gives an empty array, `findOne` gives `null`, and `updateOne` reports `matchedCount: 0`. `deleteOne` reports only `deletedCount`, so its `matchedCount` is `undefined`, and `undefined === 0` is false.

**Why not the others:**
- B: find resolves to an array, never null; an empty array is not null.
- D: deleteOne gives { acknowledged, deletedCount }; there is no matchedCount, so the comparison is false.

*Source: ch7 finding; ch8 delete-bug*

##### R-N4

*mcq · key question (200 with null is not an error until the client reads a property of it.) · Generated: failure traced through the layers*

**Question:** `id` is a valid ObjectId that is not in the database. What does `loadSong(id)` return?

```
// server: routes/songs.js
router.get("/:id", async function(req, res) {
   try {
      const song = await Song.findById(req.params.id);
      res.json(song);
   } catch (ex) {
      res.status(400).send(ex.message);
   }
});

// client
async function loadSong(id) {
   try {
      const response = await fetch("/api/songs/" + id);
      const song = await response.json();
      return song.title;
   } catch (err) {
      return "Error";
   }
}
```

- **A.** `"Error"`  (correct)
- **B.** `null`
- **C.** `undefined`
- **D.** `"Not Found"`

**Answer:** A. `"Error"`

**Explanation:** findById gives `null`, the route sends it with status 200, fetch resolves and `response.json()` gives `null`. Then `null.title` throws a TypeError inside the try, and catch returns "Error".

**Why not the others:**
- B: null is what response.json() gives; the next line reads .title of it, which throws.
- C: undefined would come from a missing property of an object; null has no properties at all.
- D: The route never checks for null, so it never sends 404 or the text Not Found.

*Source: ch7 three-answers, fetch-ok*

##### R-N12

*fill · Generated: request and response*

**Question:** The Song schema has `popularity: { type: Number, min: 1, max: 10 }`. Pick the status of each reply.

```
router.get("/:id", async function(req, res) {
   try { res.json(await Song.findById(req.params.id)); }
   catch (ex) { res.status(400).send(ex.message); }
});
router.put("/:id", async function(req, res) {
   try {
      const result = await Song.updateOne({ _id: req.params.id }, req.body);
      if (result.matchedCount === 0) res.sendStatus(404);
      else res.sendStatus(204);
   } catch (ex) { res.status(400).send(ex.message); }
});
router.delete("/:id", async function(req, res) {
   try {
      const result = await Song.deleteOne({ _id: req.params.id });
      if (result.deletedCount === 0) res.sendStatus(404);
      else res.sendStatus(204);
   } catch (ex) { res.status(400).send(ex.message); }
});
```

**Parts and answers:**
- PUT a stored song with `{"popularity": 9}`, the second time in a row: **204  (choices: 204, 200, 404, 201)**
- PUT a stored song with `{"popularity": 50}`: **204  (choices: 400, 204, 500, 404)**
- DELETE a stored song, the second time in a row: **404  (choices: 204, 404, 400, 200)**
- GET a valid id that is not stored: **200  (choices: 404, 400, 200, 204)**

**Explanation:** An unchanged PUT still matches one document, so 204. Validators do not run on updateOne, so 50 is stored with 204. The second DELETE finds nothing: deletedCount 0, so 404. The GET never checks for null, so it sends 200 with null.

*Source: ch7 put, delete-song, three-answers*

#### 9.6 Auth and MERN (book questions)

##### R-N8

*mcq · Generated: cross-file reasoning*

**Question:** Nobody has logged in on this browser, so nothing is stored. What does the server answer?

```
// client
const response = await fetch("/api/status", {
   headers: { "X-Auth": localStorage.getItem("token") }
});

// server
router.get("/status", function(req, res) {
   if (!req.headers["x-auth"]) {
      return res.status(401).json({ error: "Missing X-Auth header" });
   }
   try {
      const decoded = jwt.decode(req.headers["x-auth"], secret);
      res.json({ status: "Enjoying a beautiful day!" });
   } catch (ex) {
      res.status(401).json({ error: "Invalid JWT" });
   }
});
```

- **A.** 401 `{"error":"Missing X-Auth header"}`
- **B.** 401 `{"error":"Invalid JWT"}`  (correct)
- **C.** 200 `{"status":"Enjoying a beautiful day!"}`
- **D.** No request: fetch throws first

**Answer:** B. 401 `{"error":"Invalid JWT"}`

**Explanation:** `getItem` returns `null`, and a header value is text, so the header arrives as the four letters `null`. That string is truthy, so the first check passes; `jwt.decode` throws on it, and catch sends Invalid JWT.

**Why not the others:**
- A: The header is present: it holds the text "null", which is truthy.
- C: decode cannot verify "null" as a token; it throws instead of returning.
- D: fetch accepts null as a header value and sends it as text.

*Source: ch8 token-storage, jwt-server*

##### R-N9

*multi · Generated: select all (zero, one or more)*

**Question:** Which expressions are `true`? Select all that apply.

```
const h1 = bcrypt.hashSync("opensesame", 10);
const h2 = bcrypt.hashSync("opensesame", 10);
```

- **A.** `h1 === h2`
- **B.** `bcrypt.compareSync("opensesame", h2)`  (correct)
- **C.** `h1.length === 60`  (correct)
- **D.** `bcrypt.compareSync(h1, "opensesame")`
- **E.** `bcrypt.compareSync("OpenSesame", h1)`

**Answer:** B. `bcrypt.compareSync("opensesame", h2)`, C. `h1.length === 60`

**Explanation:** Each hashSync picks a new random salt, so the two hashes differ, yet each verifies the password. A bcrypt hash is always 60 characters. compareSync takes the typed password first and the stored hash second.

**Why not the others:**
- A: A new salt each time gives a different hash for the same password.
- D: With the arguments swapped, compareSync quietly returns false.
- E: Case matters: OpenSesame is a different password.

*Source: ch8 bcrypt; book activity 8.3*
