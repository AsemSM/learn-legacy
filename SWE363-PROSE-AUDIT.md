# Prose audit: swe363

Heuristic finder. Each hit is a place to look, worst first. It cannot judge quality; a person or agent must.

## ch1 (13 slides)

- used before introduced: 1  |  never introduced (used 2+ slides): 22  |  introduced without saying what kind of thing: 9  |  term dumps: 14  |  long slides with nothing concrete: 0  |  filler phrases: 0

**Used before it is introduced** (slides early, term, first use -> introduced on)
- 6 slides early: `https` on "Domain levels, and the five parts of a URL" -> introduced on "Caching with ETags, and HTTPS". First use: **On the board:** | TLD category | Examples | |---|---| | gTLD, generic | `.com` (most common), `.net`, `.org`, `.biz`, `.info`; over 1,200, new ones...

**Never introduced** (slides it appears on, term, first use)
- 4: `com` first on "Quick check: Domain levels": Which part is the second-level domain, the part that names the organization behind the site? - **A.** `bankofamerica` - **B.** `com` - **C.** `bankof...
- 4: `Modified` first on "Request methods and status codes": **On the board:** | Method | Meaning | |---|---| | GET | Get a representation of the resource | | HEAD | Same response as GET, without the body | | P...
- 3: `wikipedia` first on "Domain levels, and the five parts of a URL": Next comes the **second-level domain**, usually the owner: `wikipedia` in `wikipedia.org`.
- 3: `Server` first on "One page, several requests": **On the board:** ``` GET /wiki/World_Wide_Web HTTP/1.1 Host: en.wikipedia.org User-Agent: Mozilla/5.0 Chrome/48.0.2564 ``` ``` HTTP/1.1 200 OK Conte...
- 3: `Protocol` first on "The web in 10 minutes: internet, addresses and HTTP": Early on it carried email, discussion boards and file transfers; **FTP** (File Transfer Protocol) let a user log in to another computer, list its fil...
- 3: `Domain` first on "IP addresses and DNS": Before sending, the computer asks a **DNS** server (Domain Name System) to turn the name into an IP address.
- 3: `Chrome` first on "Pages, browsers, and who sets the HTML standard": **On the board:** | Language | Its job | On a coffee shop order page | |---|---|---| | HTML | Structure and content | The heading text, the menu, the...
- 2: `xxyz` first on "Quick check: Domain levels": Which part is the second-level domain, the part that names the organization behind the site? - **A.** `bankofamerica` - **B.** `com` - **C.** `bankof...
- 2: `bankofamerica.xxyz.com` first on "Domain levels, and the five parts of a URL": Scams abuse the order: `bankofamerica.xxyz.com` belongs to xxyz.com.
- 2: `bankofamerica.xxyz` first on "Quick check: Domain levels": Which part is the second-level domain, the part that names the organization behind the site? - **A.** `bankofamerica` - **B.** `com` - **C.** `bankof...
- 2: `bankofamerica` first on "Quick check: Domain levels": Which part is the second-level domain, the part that names the organization behind the site? - **A.** `bankofamerica` - **B.** `com` - **C.** `bankof...
- 2: `World` first on "Pages, browsers, and who sets the HTML standard": The **W3C** (World Wide Web Consortium) ran HTML up to **HTML5**, its last.
- 2: `Wide` first on "Pages, browsers, and who sets the HTML standard": The **W3C** (World Wide Web Consortium) ran HTML up to **HTML5**, its last.
- 2: `Web` first on "Pages, browsers, and who sets the HTML standard": The **W3C** (World Wide Web Consortium) ran HTML up to **HTML5**, its last.
- 2: `Transfer` first on "The web in 10 minutes: internet, addresses and HTTP": Early on it carried email, discussion boards and file transfers; **FTP** (File Transfer Protocol) let a user log in to another computer, list its fil...

**Term dumps** (4+ new terms in one sentence)
- "Pages, browsers, and who sets the HTML standard": Consortium, Web, Wide, World. The **W3C** (World Wide Web Consortium) ran HTML up to **HTML5**, its last.
- "Pages, browsers, and who sets the HTML standard": CSS, Chrome, Dynamic, Explorer, Growth, JavaScript, Layout, Living, Order, Standard, Structure, Tax. **On the board:** | Language | Its job | On a coffee shop order page | |---|---|---| | HTML | Structure and content | T...
- "IP addresses and DNS": Domain, IP, Name, System. Before sending, the computer asks a **DNS** server (Domain Name System) to turn the name into an IP address.
- "IP addresses and DNS": Address, Still, Today, Used. **On the board:** | | IPv4 | IPv6 | |---|---|---| | Address size | 32 bits | 128 bits | | How many | 2^32, about 4 bill...
- "Domain levels, and the five parts of a URL": Assigned, Authority, IANA, Numbers. The **top-level domain** (TLD) is the last part; IANA (Internet Assigned Numbers Authority) manages TLDs.
- "Domain levels, and the five parts of a URL": Examples, Fragment, Hostname, Path, Query, Scheme, https, www.cdc.gov. **On the board:** | TLD category | Examples | |---|---| | gTLD, generic | `.com` (most common), `.net`, `.org`, `.biz`,...
- "Quick check: Domain levels": bankofamerica, bankofamerica.xxyz, com, xxyz. Which part is the second-level domain, the part that names the organization behind the site? - **A.** `bankofamerica` -...
- "One page, several requests": Control, IP, Protocol, TCP, Transfer. **TCP/IP** (Transmission Control Protocol/Internet Protocol) moves packets; **HTTP** (HyperText Transfer Protocol) runs...

**Introduced without its kind** (the sentence never says what kind of thing it is)
- `computer network` on "The web in 10 minutes: internet, addresses and HTTP": A **computer network** lets computers communicate.
- `internet` on "The web in 10 minutes: internet, addresses and HTTP": The **internet** began in 1969 as four networked computers and is now the largest network on Earth.
- `w3c` on "Pages, browsers, and who sets the HTML standard": The **W3C** (World Wide Web Consortium) ran HTML up to **HTML5**, its last.
- `html5` on "Pages, browsers, and who sets the HTML standard": The **W3C** (World Wide Web Consortium) ran HTML up to **HTML5**, its last.
- `second-level domain` on "Domain levels, and the five parts of a URL": Next comes the **second-level domain**, usually the owner: `wikipedia` in `wikipedia.org`.
- `get` on "Request methods and status codes": The usual exchange is a **GET** answered with **200** and the resource.
- `200` on "Request methods and status codes": The usual exchange is a **GET** answered with **200** and the resource.
- `linkrot` on "Request methods and status codes": A once-valid link that now gives 404 is **linkrot**; the Wayback Machine keeps old copies.
- `network sniffer` on "Caching with ETags, and HTTPS": A **network sniffer** can read plain HTTP.

## ch4 (54 slides)

- used before introduced: 6  |  never introduced (used 2+ slides): 59  |  introduced without saying what kind of thing: 4  |  term dumps: 6  |  long slides with nothing concrete: 0  |  filler phrases: 0

**Used before it is introduced** (slides early, term, first use -> introduced on)
- 18 slides early: `scores` on "One array, two names" -> introduced on "Quick check: Exceptions". First use: `giveBonus(examScores, 5)` adds 5 through `scores`, and the caller's `examScores` changes too: the average goes from 79.25 to 84.25, as the console s...
- 17 slides early: `TypeError` on "Quick check: Object maps" -> introduced on "Quick check: Mixed review". First use: **Why not the others:** - A: The dot looks for a key literally called "name", which does not exist, so contacts.name is undefined and .email throws. ...
- 8 slides early: `undefined` on "JavaScript: predict exactly what it prints" -> introduced on "== converts, === does not". First use: **The question this chapter answers:** when JavaScript quietly converts types, shares objects instead of copying them, and fills gaps with `undefined...
- 4 slides early: `map` on "Changes it or returns new" -> introduced on "Objects as maps". First use: Try `map(x => { x * 2 })` first, then `sort()`. | Changes the array | Leaves it, returns a new value | |---|---| | `push pop shift unshift splice sor...
- 3 slides early: `return` on "Calling a function" -> introduced on "Recap B: decisions and functions". First use: A function without `return` returns `undefined`.
- 3 slides early: `key` on "Objects: a typo adds, undefined crashes" -> introduced on "Objects as maps". First use: Brackets take an expression, so `book[key]` uses the *value* of `key`, while `book.key` looks for a property literally named "key".

**Never introduced** (slides it appears on, term, first use)
- 26: `for` first on "Looping an array": A counting `for` gives you the index, so it can go backwards or skip.
- 14: `let` first on "Declaring values": `let` declares a variable; `const` declares one that can never be reassigned, so it needs a value at once.
- 11: `start` first on "Adding and removing": `splice(start, deleteCount, items...)` edits the middle: it removes `deleteCount` elements from `start`, inserts the items there, and returns the rem...
- 9: `length` first on "Arrays: index and length": Writing past the end grows the array, leaving empty slots, and `length` jumps.
- 8: `finally` first on "finally always runs": A `finally` block runs at the end of the try statement **whatever happened**: nothing thrown, an exception caught, no catch at all, or a catch that t...
- 8: `catch` first on "Throwing and catching": `try { ... } catch (ex) { ... }` catches it: the rest of `try` is skipped, `catch` runs, and the program continues after the statement.
- 7: `throw` first on "Throwing and catching": `throw` raises an exception; if nothing catches it, the program halts with an "Uncaught" message.
- 7: `null` first on "Declaring values": The other types are string, boolean, array, object, `undefined` (declared, never given a value) and `null` (deliberately empty).
- 7: `end` first on "Cutting strings and templates": Two near-identical names: `substr(start, length)` counts characters, `substring(start, end)` stops **before** `end`.
- 7: `case` first on "Ternary and switch: which case runs?": A **switch** compares its value with each `case` using `===`, no conversion.
- 7: `Beyond` first on "Changes it or returns new": Try `map(x => { x * 2 })` first, then `sort()`. | Changes the array | Leaves it, returns a new value | |---|---| | `push pop shift unshift splice sor...
- 6: `while` first on "Loops in one slide": A `while` loop tests first, so its body may never run.
- 6: `test` first on "finally always runs": When nothing catches the exception, `finally` still prints, but the exception then leaves `test()` and the program stops.
- 5: `toFixed` first on "What prints when try meets an error?": `displayValues` prints a tax and a total with `toFixed`, inside a try with a catch and a finally.
- 5: `sort` first on "Finding and sorting: what does sort() do to numbers?": `sort()` sorts **in place**.

**Term dumps** (4+ new terms in one sentence)
- "Changes it or returns new": Beyond, Changes, Express, Leaves, React, filter, find, map, sort. Try `map(x => { x * 2 })` first, then `sort()`. | Changes the array | Leaves it, returns a new value | |---|---| | `pus...
- "Recap C: data that is shared": Check, Count, Job, Keys, Loop, Object, Shared, m.size. For lookups, the two kinds of map differ like this: | Job | Object map / Map | |---|---| | Add | `obj[k] = v` / `m.set(...
- "Dates: when is the homework due?": getFullYear, getHours, getMinutes, getMonth, getSeconds, getTime. The others: `getFullYear`, `getMonth`, `getHours` (0 to 23), `getMinutes`, `getSeconds`, `getTime`, and a `set...` for ...
- "Rounding and random: where the edges go": Math.random, abs, max, min, pow, sqrt. (`max`, `min`, `pow`, `sqrt` and `abs` hold no surprises.) `Math.random()` is at least 0 and below 1.
- "The whole grade helper": finally, for...of, parseInt, toFixed. Every part shows up: `parseInt` through `map`, an else-if grade chain, a Map looped with `for...of`, template literals ...
- "Summary on one screen": Math, Thirteen, getDay, round, sort. **On the board:** | + | joins if either side is a string; `- * / %` convert to numbers | |---|---| | parse | `parseInt(...

**Introduced without its kind** (the sentence never says what kind of thing it is)
- `nan` on "Turning text into numbers": You need it because `NaN` is not equal to anything, not even itself.
- `in place` on "Finding and sorting: what does sort() do to numbers?": `sort()` sorts **in place**.
- `months from 0 to 11` on "Dates: when is the homework due?": `new Date()` is now; `new Date(ms)` counts milliseconds from January 1, 1970 (UTC); `new Date(year, month, day, hours, ...
- `stop` on "Throwing and catching": The real fix for the helper is to **stop** on bad input.

## ch5 (54 slides)

- used before introduced: 8  |  never introduced (used 2+ slides): 40  |  introduced without saying what kind of thing: 12  |  term dumps: 4  |  long slides with nothing concrete: 1  |  filler phrases: 0

**Used before it is introduced** (slides early, term, first use -> introduced on)
- 49 slides early: `ZIP` on "React: live data on a screen that keeps up" -> introduced on "The finished forecast". First use: You will call it, read its JSON reply, and build the page in React so that a new ZIP code, a slow network or a bad reply all show up correctly.
- 48 slides early: `Loading` on "Where did 82 come from?" -> introduced on "The finished forecast". First use: Second, the screen first said "Loading..." and changed by itself once the data arrived.
- 17 slides early: `JSX` on "The route of a number" -> introduced on "JSX is JavaScript". First use: **Part B** builds screens in React: JSX, components, props, events, state and forms.
- 7 slides early: `JSON` on "React: live data on a screen that keeps up" -> introduced on "JSON's six kinds of value". First use: You will call it, read its JSON reply, and build the page in React so that a new ZIP code, a slow network or a bad reply all show up correctly.
- 6 slides early: `App` on "A real project" -> introduced on "Building from parts". First use: `src/index.js` is the entry point: it imports React and App, creates the root and renders `<App />` inside `React.StrictMode`, which adds extra check...
- 3 slides early: `API` on "React: live data on a screen that keeps up" -> introduced on "Someone else's data". First use: You do not own any weather data; a weather API does.
- 2 slides early: `Babel` on "Describe the screen, do not edit it" -> introduced on "JSX is JavaScript". First use: In a plain HTML page, the script needs `type="text/babel"` so Babel can convert it first.
- 1 slides early: `setForecast` on "After the render" -> introduced on "How many requests does this effect send?". First use: The first render shows Day 1 high is 0.; the effect fetches; `setForecast` causes the second render.

**Never introduced** (slides it appears on, term, first use)
- 20: `render` first on "Components": A **class component** extends `React.Component` and returns the element from its `render()` method.
- 19: `value` first on "Controlled inputs": Remove `value` and the input is uncontrolled again.
- 7: `stringify` first on "What stringify leaves out": `stringify` first looks for a `toJSON()` method; a Date has one, so a Date becomes an ISO string like `"2001-01-01T00:00:00.000Z"`.
- 7: `fetch` first on "fetch and await": The server answers 404, but `fetch` does not throw: `ok` is just false.
- 7: `else` first on "Show this or that": `Light` uses `if`/`else` to return one of two paragraphs.
- 6: `DOM` first on "Describe the screen, do not edit it": **React** turns this around: you describe what the screen should look like for the current data, and React works out the DOM changes.
- 5: `onClick` first on "Click": React names them in camelCase with an `on` prefix: `onClick`, `onKeyDown`, `onSubmit`.
- 5: `checked` first on "Many inputs, one state object": Other widgets: a select and a textarea use `value`; a checkbox uses `checked` and reports `event.target.checked`.
- 5: `JSON.stringify` first on "Recap A: the data": `JSON.parse` on what you receive, `JSON.stringify` on what you send; reviver for parse, replacer and spacer for stringify. 4.
- 5: `Hi` first on "Why "Hi!" never changes": Click Say Hello: the variable changes, but the screen still says "Hi!".
- 4: `onChange` first on "Controlled inputs": Two attributes do it: `value={username}` shows the state, and `onChange` copies every change into the state with `setUsername(e.target.value)`.
- 4: `className` first on "The rules of JSX": `class` is a JavaScript keyword, so JSX uses `className` (and `htmlFor` for `for`).
- 4: `await` first on "fetch and await": It returns a **promise** of a response, so inside an `async` function you `await` it.
- 4: `XMLHttpRequest` first on "The first weather page": OpenWeatherMap allows every origin, so a page can call it with the browser's `XMLHttpRequest` object.
- 4: `JSON.parse` first on "Recap A: the data": `JSON.parse` on what you receive, `JSON.stringify` on what you send; reviver for parse, replacer and spacer for stringify. 4.

**Term dumps** (4+ new terms in one sentence)
- "The route of a number": API, Data, JSON, TogetherAn. **On the board:** **Part A**The dataA URL with a key goes out; JSON text comes back and is parsed into an object.The tr...
- "One request, one JSON reply": JSON, main, speed, temp, weather, wind. With a real key, the API answers with one JSON object: the city's location, a `weather` array with the description, a `...
- "Which button?": Hey, Say, event.target.id, greetClick. Here both buttons share `greetClick`, and `event.target.id` decides the word: click Say Hey and the id is "heyBtn", so ...
- "The chapter in twelve rules": Conditions, Endpoint, Events, Forms, Parent, Rule, Six, Topic, Twelve. **On the board:** | Topic | Rule | |---|---| | Web API | Endpoint plus query string; the key in every request, visible ...

**Introduced without its kind** (the sentence never says what kind of thing it is)
- `trailing comma` on "Strict on purpose": The most common mistake when building JSON by hand is a **trailing comma**: `[0, 1, 2,]` fails.
- `receive` on "parse in, stringify out": You use it on data you **receive**.
- `send` on "parse in, stringify out": You use it on data you **send**.
- `spacer` on "Reviver, replacer, spacer": A **spacer** such as `" "` adds newlines and indentation, with a space after each colon and no trailing comma.
- `cors` on "Asking across origins": **CORS** (Cross-Origin Resource Sharing) is the standard fix.
- `sharing` on "Asking across origins": **CORS** (Cross-Origin Resource Sharing) is the standard fix.
- `jsonp` on "Asking across origins": The older trick, **JSONP**, injects a `<script>` element (scripts have no cross-origin limit) and can only GET.
- `app` on "Building from parts": To show star pictures instead of "3/4 stars", you would change only Rating; Review and App are untouched.
- `say hello` on "Click": Click **Say Hello**, then switch to the other two versions and click again.
- `state` on "Why "Hi!" never changes": The fix is **state**.

**Long slides with no number, code, example or new term** (possible filler)
- "React: live data on a screen that keeps up" (113 words)

## ch6 (43 slides)

- used before introduced: 1  |  never introduced (used 2+ slides): 42  |  introduced without saying what kind of thing: 4  |  term dumps: 7  |  long slides with nothing concrete: 0  |  filler phrases: 0

**Used before it is introduced** (slides early, term, first use -> introduced on)
- 3 slides early: `req.params.city` on "Quick check: Query strings" -> introduced on "Data in the path: req.params". First use: How does the route callback read the city? - **A.** `req.query.city` (correct) - **B.** `res.query.city` - **C.** `req.params.city` - **D.** `req.bod...

**Never introduced** (slides it appears on, term, first use)
- 12: `req` first on "Routes: a method and a path": A **route** pairs an HTTP method and a path with a callback: `app.method(path, callback)`, where the callback gets `req` and `res`.
- 10: `use` first on "What if the logger moves below the route?": Express keeps the `use` and route functions in a list, **in the order the code added them**.
- 10: `res` first on "Routes: a method and a path": A **route** pairs an HTTP method and a path with a callback: `app.method(path, callback)`, where the callback gets `req` and `res`.
- 7: `next` first on "Middleware: a stop on the way in": It is a function with three parameters, `(req, res, next)`, enabled for every request by `app.use()`. logRequest prints the method and path, then cal...
- 6: `install` first on "npm commands and require": Each npm command works locally, or globally with `-g`: `npm list` shows local packages only, `npm list -g` the global ones; to change an installed pa...
- 6: `export` first on "Exporting: named and default": List them in braces, `export { sayHello, sayHi };`, or put `export` in front of a declaration: `export const name = "Alex";`.
- 6: `app.use` first on "Middleware: a stop on the way in": It is a function with three parameters, `(req, res, next)`, enabled for every request by `app.use()`. logRequest prints the method and path, then cal...
- 5: `writeHead` first on "A web server in six lines": `writeHead` sets the status code and Content-Type, `write` adds HTML, and `end` finishes the response.
- 5: `req.body` first on "Data in a form: req.body": `express.urlencoded()` is middleware that parses exactly that kind of body into `req.body`.
- 5: `Cannot` first on "Routes: a method and a path": **Remember:** A route matches on method AND path; no match gives 404 "Cannot METHOD /path". /Hello and /hello/ match /hello; /hellooo does not.
- 4: `server.js` first on "The whole myproject server": Here is the finished server, the way an exam booklet shows an app: `server.js`, `package.json` and the form page in `public`.
- 4: `require` first on "npm commands and require": In code, `require()` imports a module.
- 4: `req.query` first on "Data in the URL: what reaches req.query?": Express parses it for free into `req.query`: `/hello?name=Bob&age=21` gives `req.query.name` "Bob" and `req.query.age` "21".
- 4: `logRequest` first on "Forgetting next(): what does the browser get?": Here `logRequest` prints its line and then simply returns: there is no `next()`.
- 4: `hello.html` first on "Data in a form: req.body": The form in `hello.html` has `method="post" action="/hello"`, so Submit sends `POST /hello` with Content-Type `application/x-www-form-urlencoded` and...

**Term dumps** (4+ new terms in one sentence)
- "Front end, back end, database": ASP, NET, PHP, Python. Between them, code on a web server fetches and changes the data: the **back end**, written in PHP, Python, ASP.NET or N...
- "Libraries and frameworks": Bootstrap, Good, Tailwind, TypeScript. **On the board:** | Name | Type | Good for | |---|---|---| | Bootstrap | CSS framework | mobile-first pages, styled for...
- "Dynamic pages and web APIs": ASP, Blazor, Boot, CodeIgniter, Django, EE, Flask, Frameworks, Jakarta, Java, Laravel, MVC, NET, PHP, Pages, Platform, Python, Razor, Spring, Symfony. **On the board:** | Platform | Frameworks | Language | |---|---|---| | ASP.NET | Blazor, MVC, Razor Pages | C# | | Java...
- "Where the data sits": Laptop, Marked, SQL, Smart, Tablet. **On the board:** Relational: product table | id | title | price | |---|---|---| | 123 | Laptop | 350.99 | | 445 | Smar...
- "Data in the URL: what reaches req.query?": Bob, req.query, req.query.age, req.query.name. Express parses it for free into `req.query`: `/hello?name=Bob&age=21` gives `req.query.name` "Bob" and `req.query.age` ...
- "Quick check: Query strings": req.body.city, req.params.city, req.query.city, res.query.city. How does the route callback read the city? - **A.** `req.query.city` (correct) - **B.** `res.query.city` - **C.** `req....
- "Where does the data live?": Setup, express.urlencoded, req.body.name, req.params.username, req.query.name. **On the board:** | Data | Example | Read with | Setup | |---|---|---|---| | after `?` in the URL | `/hello?name=Bob` |...

**Introduced without its kind** (the sentence never says what kind of thing it is)
- `accessible` on "Libraries and frameworks": Accessibility matters too: a page a blind user cannot navigate with a screen reader is not **accessible**, and proper H...
- `major.minor.patch` on "package.json and the caret": Versions are **major.minor.patch**.
- `before any line runs` on "Which alerts survive a broken module?": Some errors happen **before any line runs**.
- `at the call` on "Which alerts survive a broken module?": Others happen **at the call**.

## ch7 (49 slides)

- used before introduced: 3  |  never introduced (used 2+ slides): 38  |  introduced without saying what kind of thing: 6  |  term dumps: 5  |  long slides with nothing concrete: 0  |  filler phrases: 0

**Used before it is introduced** (slides early, term, first use -> introduced on)
- 26 slides early: `matchedCount` on "Changing documents: which autos does updateOne change?" -> introduced on "Updating a song with PUT". First use: The reply counts `matchedCount` and `modifiedCount`: setting Dodge to "Dodge" matches 1 and modifies 0.
- 14 slides early: `Mongoose` on "MongoDB and REST APIs: data that stays" -> introduced on "The shell accepts anything". First use: Then Mongoose, which gives the data rules.
- 1 slides early: `_id` on "Every document has an _id" -> introduced on "Quick check: _id". First use: Every document has an `_id` field, its **primary key**.

**Never introduced** (slides it appears on, term, first use)
- 9: `gpa` first on "Documents and collections": Sue is one document with the fields `name`, `gpa` and `interests`.
- 7: `Sue` first on "Documents and collections": Related documents sit together in a **collection**: the students collection holds Sue, Larry and Anne.
- 7: `Student` first on "Schema and model": **On the board:** ``` const mongoose = require("mongoose"); mongoose.connect("mongodb://localhost/mydb"); const studentSchema = new mongoose.Schema({...
- 6: `updateOne` first on "Changing documents: which autos does updateOne change?": Guess what `updateOne` does with these four, then run it.
- 6: `save` first on "Saving Sue Black": Mongoose gives the object its `_id` when it is made; `save()` stores it.
- 6: `findOne` first on "find or findOne": Switch to `findOne` with the same query: only 100 lights up.
- 6: `findById` first on "Finding with Mongoose": The last one passes `abc`, which is not a valid ObjectId at all: `findById` does not return null but **throws** a CastError, so the catch block answe...
- 6: `deletedCount` first on "Deleting a song": DELETE works the same way with `deleteOne` and `deletedCount`.
- 6: `Music` first on "MongoDB and REST APIs: data that stays": Then the Music API, a server that only hands out data, and finally the page that calls it with `fetch`.
- 6: `Content` first on "Verbs, CRUD and status codes": What this course's route actually sends is a surprise: you will test it on the GET by id slide, a few slides on. | | | | | `/api/songs` | POST | crea...
- 5: `updateMany` first on "Changing documents: which autos does updateOne change?": `updateOne` changes only the **first** match, however many match; `updateMany` changes them all.
- 5: `deleteOne` first on "Deleting documents": Two students have a gpa under 3.5, Sue and Braden, yet `deleteOne` removes Sue alone and reports `deletedCount: 1`: it stops at the first match.
- 5: `ValidationError` first on "When the schema says no": Without a name, or with `name: ""`, `save()` throws a ValidationError and nothing is stored.
- 4: `price` first on "Asking precise questions: query operators": A range on one field belongs in one object, `{ $gte: 13000, $lte: 14000 }`; writing `price` twice keeps only the last key (a JavaScript rule), so 300...
- 4: `modifiedCount` first on "Changing documents: which autos does updateOne change?": The reply counts `matchedCount` and `modifiedCount`: setting Dodge to "Dodge" matches 1 and modifies 0.

**Term dumps** (4+ new terms in one sentence)
- "Every document has an _id": Braden, ObjectIds, Xiu, insertMany. Pick `insertMany`: Maria, Xiu and Braden get ObjectIds that differ only at the end, because the first 8 digits are a ti...
- "Update operators": $currentDate, $inc, $rename, $set, $unset, Sue. The update object names an operator, then the fields: | `$set` | sets a value (adds the field if missing) | |---|---| |...
- "Schema and model": Dog, Person, Song, Student, SuperHero. **On the board:** ``` const mongoose = require("mongoose"); mongoose.connect("mongodb://localhost/mydb"); const student...
- "Chaining a query: which two students are kept?": Greg, Li, Mara, Sue. Five students: Dana, Sue, Greg, Li and Mara.
- "Who returns null, who returns [], who throws": Bad, Call, CastError, ValidationError, deleteOne, doc.save, updateOne. **On the board:** | Call | Nothing matches | Bad input | |---|---|---| | `db.c.find(q)` (shell) | empty result | | | `d...

**Introduced without its kind** (the sentence never says what kind of thing it is)
- `empty result` on "find or findOne": `findOne` answers `null`; `find` gives an **empty result**, not `null` and not an error.
- `mongoose` on "The shell accepts anything": **Mongoose** (`npm install mongoose`) adds two things on top.
- `201 created` on "Verbs, CRUD and status codes": Only POST answers **201 Created**.
- `204 no content` on "Verbs, CRUD and status codes": PUT and DELETE answer **204 No Content**: success, with nothing in the body.
- `matchedcount` on "Updating a song with PUT": It sends 404 when `matchedCount` is 0, 204 otherwise, and 400 from the catch.
- `204, and it is stored` on "Updating a song with PUT": **204, and it is stored**: validators do not run on updateOne.

## ch8 (53 slides)

- used before introduced: 2  |  never introduced (used 2+ slides): 48  |  introduced without saying what kind of thing: 3  |  term dumps: 5  |  long slides with nothing concrete: 1  |  filler phrases: 2

**Used before it is introduced** (slides early, term, first use -> introduced on)
- 17 slides early: `MessageApi.js` on "MessageApi: the only door to the server" -> introduced on "One click, nine hops". First use: Every request goes through `MessageApi.js`, five async functions around one `apiEndpoint`.
- 2 slides early: `SHA256` on "Inside a JSON Web Token" -> introduced on "Quick check: JWT". First use: The signature is HMAC SHA256 over the encoded header, a period and the encoded payload, using the server's secret.

**Never introduced** (slides it appears on, term, first use)
- 15: `then` first on "The weather route, step by step": The first `then` runs once the API's response has arrived and returns `response.json()`, another promise.
- 12: `messages` first on "Callbacks then, await now": Its second argument, `messages`, is the value `await` returns.
- 10: `login` first on "Keeping the token in localStorage": `login()` POSTs the username and password to `/api/auth`; only if the response is ok does `setItem("token", ...)` store the token.
- 8: `messageId` first on "Editing a message": The path becomes `/edit/` plus its id, and `useParams()` reads `messageId` from the `/edit/:messageId` route in App.js.
- 8: `MessageApi` first on "MessageApi: the only door to the server": No throw. | | | ``` async function getMessage(messageId) { const response = await fetch(`${apiEndpoint}/${messageId}`); if (response.ok) { return res...
- 7: `decode` first on "jwt-simple: encode, and a decode that throws": That is why every server below wraps `decode` in try and catch.
- 7: `MessageList` first on "The front end: three entry files": **On the board:** ``` mern-client/ ├── package.json parcel, react-bootstrap, react-router-dom@6, ... ├── public/ │ └── index.html Bootstrap CSS link,...
- 6: `Invalid` first on "A server that hands out tokens": A header that fails decode: 401 "Invalid JWT", even a plain username like `X-Auth: jwhite`.
- 6: `Board` first on "One app, four layers": The Message Board lets anyone read, post, edit and delete short messages.
- 6: `AddMessage` first on "The front end: three entry files": **On the board:** ``` mern-client/ ├── package.json parcel, react-bootstrap, react-router-dom@6, ... ├── public/ │ └── index.html Bootstrap CSS link,...
- 5: `checkToken` first on "Locking the writes": On the server, a User model and `api/users.js` (hashSync to register, compareSync and `jwt.encode` to log in) are mounted at `/api`, and a `checkToke...
- 5: `Missing` first on "A server that hands out tokens": No header: 401 "Missing X-Auth header".
- 5: `EditMessage` first on "The front end: three entry files": **On the board:** ``` mern-client/ ├── package.json parcel, react-bootstrap, react-router-dom@6, ... ├── public/ │ └── index.html Bootstrap CSS link,...
- 4: `posted` first on "The back end: server.js, db.js, the model": Then one router takes everything under `/api/messages`, on port 8000. db.js connects to the database `message_db`; models/message.js says a message n...
- 4: `getMessage` first on "MessageApi: the only door to the server": Three of them take an id: `getMessage`, `editMessage`, `deleteMessage`.

**Term dumps** (4+ new terms in one sentence)
- "A server can be a client too": APIKEY, Bing, Discovery, Facebook, Google, Graph, Image, Maps, NASA, Search, Trivia, Video. **On the board:** http://api.openweathermap.org/data/2.5/weather?zip=90210&units=imperial&appid=APIKEY endpointZIP code...
- "Strong passwords": Among, Password, PurpleRain, Strong, Verdict, abc123, abcdef, qwertyuiop. **On the board:** | Password | Verdict | Why | |---|---|---| | `fiBPs03!5a` | strong | 10 characters, mixed case, digit...
- "The front end: three entry files": AddMessage, BrowserRouter, EditMessage, MessageList, Routes, StrictMode. **On the board:** ``` mern-client/ ├── package.json parcel, react-bootstrap, react-router-dom@6, ... ├── public/ │ └── ...
- "Quick check: MessageApi": MessageApi, addMessage, deleteMessage, editMessage, getMessage. **Question:** Which MessageApi function is called without a message id? - **A.** `getMessage` - **B.** `deleteMessage` ...
- "The whole app on one page": AddMessage, EditMessage, Failure, Login, messages. **On the board:** ``` mern-server/ ├── package.json ├── server.js ├── db.js ├── models/ │ └── api/ ``` ``` mern-client/...

**Introduced without its kind** (the sentence never says what kind of thing it is)
- `strong password` on "Strong passwords": A **strong password** is one that is unlikely to be in the attacker's dictionary at all.
- `screen` on "One click, nine hops": **Screen**The user clicks **Add** on the /add form. 2.
- `add` on "One click, nine hops": **Screen**The user clicks **Add** on the /add form. 2.

**Long slides with no number, code, example or new term** (possible filler)
- "Signed, not secret" (137 words)

**Filler phrases**
- "let's" on "One header, five spellings": Read whichever spelling the booklet's own code uses.
- "let's" on "The login that sends the wrong body": On an exam, check which Express version the booklet's package.json lists, if it shows one.

## review (28 slides)

- used before introduced: 0  |  never introduced (used 2+ slides): 15  |  introduced without saying what kind of thing: 2  |  term dumps: 1  |  long slides with nothing concrete: 0  |  filler phrases: 0

**Never introduced** (slides it appears on, term, first use)
- 19: `Go` first on "Chapters 4 to 8 on one screen per topic": If one will not come back, follow its "Go back to" links to the slide that teaches it in full.
- 5: `set` first on "Arrays and objects: changed in place, or new": A `Map` uses `get`, `set`, `has` and `size` (no parentheses).
- 4: `input` first on "State and effects": Go back to a setter asks, objects in state, useEffect, the dependency array, MessageList **On the board:** | Dependency array | The effect runs | |--...
- 4: `Answer` first on "Middleware order and next()": Go back to middleware, the order rule, forgetting next(), no parser, checkToken on writes **On the board:** ``` app.use(express.json()); app.get("/ap...
- 3: `list` first on "Quick check: Mixed review": What is `list`? - **A.** `null` - **B.** `undefined` - **C.** `[]` (correct) - **D.** A thrown error **Answer:** C.
- 3: `has` first on "Arrays and objects: changed in place, or new": A `Map` uses `get`, `set`, `has` and `size` (no parentheses).
- 3: `Many` first on "MongoDB: queries, updates and what they report": `updateOne` and `deleteOne` touch the first match only; the `Many` forms touch all.
- 2: `verify` first on "Tokens: JWT, headers and localStorage": A JWT is `header.payload.signature` in base64url: anyone can read the payload, only the secret can sign it. jwt-simple `decode(token, secret)` return...
- 2: `useEffect` first on "Where the textbook and running code disagree": `await` works | | first weather effect | `useEffect` with no array works | it fetches without end; it needs `[]` | | route parameters | `/user/jblack...
- 2: `urlencoded` first on "Fifteen minutes with an app you have never seen": In `server.js`: the parsers (`express.json`, `urlencoded`), `cors()`, each mount path.
- 2: `required` first on "Mongoose: what each call gives back": A schema gives types and rules (`required`, `min`, `max`, `default`); `mongoose.model("Song", schema)` works on the collection `songs` (Person on `pe...
- 2: `req.params` first on "Fifteen minutes with an app you have never seen": Per component: initial state, effect dependencies, what renders for `null`. | | **Always** | Strings from `req.params`, `req.query` and forms; a miss...
- 2: `push` first on "Arrays and objects: changed in place, or new": `push`, `pop`, `shift`, `unshift`, `splice` and `sort` **change the array**; `map`, `filter`, `slice` and `concat` **return a new one**.
- 2: `dependencies` first on "Node, npm and modules": `npm install x` puts x in `node_modules` and adds `"x": "^1.9.1"` to `dependencies`; `-g` is for command-line tools.
- 2: `caught` first on "Quick check: Mixed review": What is printed? - **A.** `caught` - **B.** `ok: false` (correct) - **C.** `ok: true` - **D.** Nothing: fetch waits for a 2xx **Answer:** B.

**Term dumps** (4+ new terms in one sentence)
- "Arrays and objects: changed in place, or new": concat, push, slice, splice, unshift. `push`, `pop`, `shift`, `unshift`, `splice` and `sort` **change the array**; `map`, `filter`, `slice` and `concat` **re...

**Introduced without its kind** (the sentence never says what kind of thing it is)
- ``==`` on "Conversions, equality and truthy values": **`==`** converts before comparing, `===` never does, and `switch` uses `===`.
- `falsy` on "Conversions, equality and truthy values": **Falsy**: `0`, `""`, `NaN`, `undefined`, `null`, `false`; everything else is truthy, including `"0"`, `"false"` and `[...
