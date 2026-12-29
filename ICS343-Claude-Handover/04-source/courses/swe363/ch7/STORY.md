# Chapter 7 story: MongoDB and REST APIs

Guiding question: where does a web app keep its data so it survives a restart, how does the Node server read and change that data safely, and how does the page in the browser ask the server for it over HTTP?

## 1. The story in plain words

Chapter 6 ended with a server that answers with JSON (the weather route) and a promise that the front end would call it. But that server's data lived in the code: an object literal for ZIP 80015. Restart the server and anything a user added is gone. Real apps keep data in a database, the third box of the browser, server, database picture.

MongoDB is a document database. A document is one data object made of field/value pairs, written like JSON (Sue, gpa 3.1, interests biking and reading); a document may hold a nested document (Sue's address in Dallas, TX); related documents sit together in a collection (students); and MongoDB stores each one as BSON, binary JSON with extra types, at most 16 MB per document. We talk to it first by hand in mongosh: `use mydb` switches to a database (creating it when something is first stored), `db.students.insertOne(stu)` adds a document, `db.students.find()` lists them. Every document gets an `_id`, the primary key: give one (123) or MongoDB makes a 12-byte ObjectId, shown as 24 hex digits. Reading has two tools, and the difference is the first trap of the chapter: `find()` returns every match (an empty result when nothing matches), `findOne()` returns only the first match, or `null`. Queries use operators (`$gte`, `$in`, `$or`, ...). Changing data also comes in pairs: `updateOne` changes only the first match even when several match, `updateMany` changes all, and the change itself is an update operator (`$set`, `$inc`, `$unset`, `$rename`, `$currentDate`); the reply reports `matchedCount` and `modifiedCount`. `deleteOne` and `deleteMany` report `deletedCount`.

The shell will store anything, which is the next problem: a typo'd field, a GPA of 7, a student with no name all go in silently. From Node we use Mongoose, which adds a schema (the shape and rules: `name` required, `gpa` between 0 and 4, `birthDate` defaulting to now) and a model compiled from it (`mongoose.model("Student", studentSchema)`, which works on the plural collection `students`). Now the book's `/create` route builds `new Student({...})`, awaits `stu.save()`, and answers "Saved Sue Black."; a student without a name is refused with a ValidationError. The same CRUD pairs return in Mongoose form (`Model.find`, `findOne`, `findById`, `updateOne`, `updateMany`, `deleteOne`, `deleteMany`), each awaited, and the find methods return a Query that can be chained (`where().in()`, `sort()`, `limit()`, `exec()`), which is how the chain over five students prints exactly Dana and Sue. The code is split into files: `db.js` connects, `models/student.js` holds the model, `server.js` holds the routes.

That students server still builds HTML pages. The modern design, already promised in chapter 6, is a web API: the server only hands out data and any client (a page, a phone app) decides how to show it. A RESTful API treats each kind of data as a resource at a URL (`/api/songs`, `/api/songs/234`) and maps the four CRUD operations onto HTTP verbs: POST creates (201 Created), GET reads (200 OK, or 404 for a missing song), PUT updates (204 No Content), DELETE deletes (204). Express builds it with a Router mounted under a prefix (`app.use("/api", router)`), `express.json()` parses JSON request bodies, and a tool like REST Client sends the POST, PUT and DELETE requests a browser address bar cannot.

The Music API then gets a database: `models/song.js` (title required, popularity 1 to 10), `routes/songs.js` with one route per verb, each translating a Mongoose result into a status code: `matchedCount === 0` means 404, `deletedCount === 0` means 404, a thrown error (a bad ObjectId, a failed validation) means 400. Here the real edge cases live, and they come from one rule: the status code is whatever the route's code sends, not what REST says it should be. So `GET /api/songs/<valid id that is not there>` answers 200 with the body `null`, because `findById` gives `null` and the route sends it.

Finally the page in the browser calls the API with `fetch()`. A GET is just `await fetch("/api/songs")` then `await response.json()`, and a loop turns the songs into `<li>` items. A POST or PUT needs a second argument: `method`, a `Content-Type: application/json` header, and `body: JSON.stringify(song)`. Then `response.ok` decides between success and an error message, because fetch does not throw on a 404 or 400; it only rejects when no answer arrives at all. The chapter closes on the whole loop: songs.html, fetch, router, Mongoose, MongoDB, and back.

### Teaching order: MongoDB before Mongoose (the book does the reverse)

The book opens with Mongoose and only then explains documents, collections and the shell. We teach MongoDB first, for three reasons. Mongoose is a layer over MongoDB: its finds "work like MongoDB's find() and findOne()" and reuse the same operators (`$gte`, `$in`, `$inc`, `$set`), so teaching the layer first means using operators and documents before they are defined. The problem chain needs the order: the shell's "anything goes" is the problem that schemas fix. And chapter 6 just ended on "relational vs document database", so documents are the natural next step. Content and examples stay the book's; only the order changes.

## 2. Concept list (what slides and questions are checked against)

Format: **concept** (home-slide idea) / rule / traps. Everything marked "verified" was run in `ch7/_verify/` (scripts kept: `m.js` Mongoose, `shell.js` MongoDB operators via the Node driver, `api.js` the Music API plus fetch, `f.js` fetch details) with Node 24.13.0, **Mongoose 9.13.6** (what `npm install mongoose` gives today), MongoDB driver 7.10.1, MongoDB server 8.3.16 (mongodb-memory-server 12.0.0), Express 5.3.0 and Express 4.22.3, cors 2.8.6. mongosh itself is not installed; shell commands were run as the same calls through the Node driver, which mongosh is built on. "Beyond the book" marks facts the textbook does not state.

### MongoDB (book section 7.2, taught first)
1. **Document, collection, BSON** (database view: Sue's document, then nested address, then the students collection). Document = field/value pairs like JSON; values can be strings, numbers, arrays, nested documents; collection = group of related documents; BSON = binary JSON with extra types (string, integer, double, date, boolean, null...); 16 MB per document limit. Traps: field names need no quotes, string values do (numbers do not), so "all values need quotes" is false; there IS a size limit; Node can use relational databases too (MongoDB is just the most popular NoSQL choice with Node).
2. **mongosh basics** (terminal transcript). `mongosh` starts the shell and connects to the local server (`mongodb://127.0.0.1:27017`); `use mydb` switches to (and, when data is stored, creates) mydb; `help`, `show dbs`, `show collections`, `db.autos.help()`, `exit`. Trap: `use` selects or creates a database, not a collection; `show collections` lists the current database's collections only.
3. **insertOne / insertMany and _id** (transcript + database view). `insertOne` returns `{ acknowledged: true, insertedId: ... }`; `insertMany` returns `insertedIds` keyed '0','1','2'. `_id` is the primary key, always present; if not given, an ObjectId is assigned. Verified: an ObjectId is 12 bytes, written as 24 hex characters (so "12 characters long" is false); ObjectIds made at the same moment share their first 8 hex digits (a timestamp), which is why the book's three bulk-inserted ids look alike; inserting a second document with `_id: 100` fails with E11000 duplicate key (so `_id` values cannot repeat); `insertOne({ _id: 123, ... })` keeps 123, no ObjectId.
4. **find vs findOne** (database view with matched docs highlighted). `find(query)` returns all matches, all documents for `{}` or no argument. `findOne(query)` returns the first match only. Verified on the autos collection: `find({ year: { $gte: 2013 } })` gives 100, 200, 400; `findOne` with the same query gives only 100; `findOne({ year: { $gte: 2016 } })` gives `null`; `find` with the same query gives an EMPTY result (an empty cursor, `[]` as an array), not null and not an error. **Book error**: the text says both methods return null when nothing matches; only findOne does (the book's own quiz answer for findOne is null, which is right).
5. **Query operators** (near-miss model on autos; see Tools). `field: value` (equality), `$eq $ne $gt $gte $lt $lte $in $nin $and $or`. Verified edge cases:
   - an array field matches if ANY element matches: `{ options: "sunroof" }` finds 200; `{ interests: { $in: ["fishing","biking"] } }` finds every student with either;
   - two conditions in one object are an implicit AND (`{ year: 2013, price: { $lt: 15000 } }` gives 400);
   - a range on one field goes in ONE object: `{ price: { $gte: 13000, $lte: 14000 } }` gives 100, 400; writing `price` twice as separate keys keeps only the last (JavaScript object rule), giving 100, 300, 400 (beyond the book);
   - types and case matter: `{ year: "2013" }` and `{ make: "ford" }` match nothing (beyond the book);
   - `$and` (price <= 15000 and options in sunroof/antitheft/moon roof) gives 100, 400; `$or` (Honda or year != 2013) gives 100, 200, 300.
6. **updateOne vs updateMany and the result** (database view animating the changed field). Two required arguments: query (`{}` matches all) and update (an operator). Result: `matchedCount`, `modifiedCount` (plus acknowledged, upsertedCount). Verified: `updateOne({ price: { $gt: 10000 } }, ...)` changes ONLY the first match (100) although several match; `updateMany` with the same query changes all; setting a field to the value it already has gives matchedCount 1, modifiedCount 0 (beyond the book: matched is not modified). Beyond the book: in the shell/driver an update without an operator (`updateOne({ _id: 100 }, { year: 2000 })`) is refused with "Update document requires atomic operators"; Mongoose accepts the same plain object (see 15).
7. **Update operators** (table + database view). `$set` sets (and creates a missing field: `$set: { sold: true }` adds `sold`); `$inc` adds the amount (negative subtracts; `$inc: { price: -500, year: 2 }`; on a missing field it creates it with the amount, verified); `$unset` removes fields (value "" is ignored); `$rename` renames a field; `$currentDate` sets a field to the current date/time (`soldDate: true` gives a Date, not `true`, not the epoch, verified). Trap: `$inc: { stamina: 1 }` adds 1, it does not set 1.
8. **deleteOne vs deleteMany** (database view). Required query argument; result `{ acknowledged: true, deletedCount: n }`. Verified: `deleteOne({})` removes one document (the first); `deleteMany({})` empties the collection; `deleteOne` with three matches still reports `deletedCount: 1`.

### Mongoose (book section 7.1)
9. **Why Mongoose; ODM** (one line). The `mongodb` module works like the shell; Mongoose adds object data mapping (database data becomes JavaScript objects) and schemas. `npm install mongoose`. Traps: Mongoose is optional, not essential; it checks documents saved THROUGH Mongoose against the schema, MongoDB itself does not force a schema on the collection.
10. **Schema** (code + field-type table). `new mongoose.Schema({...})`; types String, Number, Date, Buffer, Boolean, Mixed, ObjectId, Array (`[String]`). Options: `{ type: Number, min: 0, max: 4 }`, `{ type: Date, default: Date.now }`, `{ type: String, required: true }`, `enum` (SuperHero universe). Verified: a field not in the schema (`color: "red"`) is silently dropped, not saved and not an error (beyond the book; strict mode is the default).
11. **Model and collection name** (code + database view). `mongoose.model(modelName, schema)`; the model is a constructor; capitalise it. Collection = lower-case plural of the name. Verified: Student → students, Card → cards, Song → songs, Dog → dogs, Person → people, Mouse → mice, SuperHero → superheros. Trap: `mongoose.model("Dog", dogSchema)` works on "dogs", not "Dog". The second argument may also be a plain object of fields (the SuperHero example), which Mongoose turns into a schema.
12. **Connect** (one line in the step player). `mongoose.connect("mongodb://localhost/mydb")`: scheme `mongodb://`, host, database name; a missing database is created on first write. Trap: `http://` is wrong. Verified: Node 24 reaches a server bound to 127.0.0.1 through `localhost` (older Node versions had trouble there; no need to teach). Beyond the book: queries issued before the connection is ready wait; if no server is running, a `save()` fails after 10 s with "buffering timed out after 10000ms" (verified).
13. **Creating: save() and create()** (step player of the book's 7-step /create animation + database view). `new Student({...})` makes a document object in memory; `await stu.save()` stores it and resolves to the saved document; `Model.create(obj)` or `create([a, b])` creates and saves in one step (one document or an array). The route callback must be `async` to use `await`. Verified:
    - `__v: 0` appears after save (the version key);
    - **`_id` exists right after `new Student(...)`, before save** (same value before and after). **Book conflict**: the book's animation says save assigns the new ObjectId. Avoid any Practice item on "when is _id created"; slides say: Mongoose gives it an id when the object is made, and save stores it;
    - `birthDate: "2006-11-02"` (a string) is cast to a Date; `gpa: "3.5"` becomes the number 3.5;
    - `create([valid, invalid])` throws a ValidationError (in Mongoose 9 the valid one is not reported back as created; avoid Practice on partial array creates);
    - **book error**: the animation's text version of the route has `function(req, res)` (no `async`) with `await` inside, a SyntaxError "await is only valid in async functions" (the drawn figure has `async`, use that); it also calls `mongoose.set("useUnifiedTopology", true)`, which throws "not a valid option" in Mongoose 6 and later (verified on 9.13.6). Slides omit that line.
14. **Validation** (near-miss model: change one field of the new Student and see saved / ValidationError). Verified with the book's schema:
    - no `birthDate` (Jack White): saved with the current date and time (default);
    - no `name`: ValidationError "Path `name` is required.", nothing saved;
    - `name: ""`: also "required" error (an empty string does not count, beyond the book);
    - `gpa: 5`: "is more than maximum allowed value (4)";
    - `gpa: "abc"`: "Cast to Number failed";
    - without `await` or try/catch the error is not caught (see 24 for what Express then does).
15. **Finding** (code + console). `Model.find(cond)` resolves to an ARRAY (`[]` when none match); `findOne(cond)` to one document or `null`; `findById(id)` to one or `null`. The book checks `if (stu === null)`. Verified edge cases:
    - `findById("66901e8c09a55e28d1acc296")` (valid format, not there): `null`;
    - `findById("someid")` or `"abc"` (not a valid ObjectId): throws CastError "Cast to ObjectId failed", so it lands in `catch`;
    - forgetting `await`: you get a Query object, `.length` is undefined (beyond the book);
    - `new RegExp("black", "i")` finds "Sue Black" (case-insensitive part match).
16. **Query chaining** (step player of the 5 captions + guess-then-run 2). find methods return a Query; `.where("interests").in([...])`, `.sort({ birthDate: "desc" })`, `.limit(2)`, `.exec()` (resolves to the documents). Verified on the five students (Dana 2008, Sue 2006, Greg 1998, Li 2001, Mara 2002): gpa >= 3 and fishing/biking gives Dana, Sue, Greg; desc by birthDate and limit 2 gives **Dana, Sue**; with `"asc"` it gives Greg, Sue. Awaiting the chain without `.exec()` gives the same result (beyond the book; slides keep `exec()` as written).
17. **Updating with Mongoose** (code + database view). Load, change, save (`stu.gpa += 0.1; await stu.save()`); `Model.updateOne(cond, update)` / `updateMany`; Query forms `Student.where({...}).updateOne({ $set: ... }).exec()`. Result has `matchedCount`, `modifiedCount`. Verified:
    - a plain object update (`{ birthDate: ... }`) changes only that field; Mongoose wraps it in `$set`, so the rest of the document stays (contrast with item 6, where the shell refuses it);
    - **schema validators do NOT run on updateOne/updateMany by default**: `updateOne({ name: "Dana" }, { gpa: 9 })` succeeds and stores 9; with `{ runValidators: true }` it throws (beyond the book; this is exactly what lets the Music API's PUT store popularity 50, see 27). Type casting still runs: `gpa: "abc"` throws CastError;
    - `updateOne({ _id: "abc" }, ...)` throws CastError.
    - Beyond the book, only if a slide needs it: `findByIdAndUpdate(id, update)` resolves to the OLD document unless `{ new: true }` (verified: old gpa 4, with `new: true` the new 3.5); Mongoose 9 prints a deprecation warning for `new` and prefers `{ returnDocument: "after" }` (same result). Not a Practice topic.
18. **Deleting with Mongoose** (code). `Model.deleteOne({ _id: ... })`, `deleteMany(cond)`, Query forms `Student.find(cond).deleteOne().exec()`. Result `deletedCount`. Verified: `SuperHero.deleteOne(111)` (a bare number) throws "Parameter filter to deleteOne() must be an object"; `deleteOne({ _id: 111 })` is the correct form; `deleteOne` on three matching students reports 1; a valid but absent id gives `deletedCount: 0` (no error); the book's Query.deleteMany example repeats the filter in both calls (harmless, works).
19. **Project organisation** (file tree). `db.js` exports a connect function; `models/student.js` defines and exports the model and does not import db.js; `server.js` requires both, calls `connectDb()`, adds middleware (urlencoded, morgan, static) and routes. A new model (Faculty) goes in its own file in `models/`, not in student.js.

### REST APIs in Node (book sections 7.3 and 7.4)
20. **Web API, client, REST, resource, endpoint** (sequence diagram: browser JS, web API, database; GET /songs/123). A client is any program that sends API requests (the browser here, also phone apps). REST = an architectural style; a RESTful API does CRUD on resources using HTTP; a resource is data reachable at a URL; an endpoint is a URL of the API. Data lives in the database, not the server or browser.
21. **Verb to CRUD and status codes** (the book's Music API table as the home figure). POST create 201 Created; GET read 200 OK; GET missing 404 Not Found; PUT update 204 No Content; DELETE 204 No Content; plus 400 Bad Request for errors in 7.4. `GET /songs` = all, `/songs?genre=pop` = filtered, `/songs/234` = one. Traps: 204 means success with no body; 404 means the resource is not there; POST is the one that returns 201; GET sends no JSON body. Beyond the book (one line, verified with the API): GET, PUT and DELETE are idempotent (repeat them and the stored data ends the same: PUT twice gives 204 twice with the same song), POST is not (posting the same song twice makes two songs with different ids, which the book also shows); DELETE twice gives 204 then 404, yet the data is the same after both. PUT = full update, PATCH = partial; the book uses PUT for partial updates and has no PATCH route, so a PATCH request gets 404 "Cannot PATCH ..." (verified).
22. **express.Router and the mount path** (code + network panel). `const router = express.Router(); router.get("/songs", ...); app.use("/api", router);` Verified: GET /api/songs answers; GET /songs is 404 "Cannot GET /songs"; replacing `router.get("/songs")` with `app.get("/api/songs")` behaves the same. In 7.4 the router is mounted at `/api/songs` and its paths are `/` and `/:id`; GET `/api/songs/` (trailing slash) also hits `/`. Book error: the 7.4 sample requests use `/api/song/<id>` (singular), which gets 404 "Cannot PUT/DELETE /api/song/..." against that router (verified).
23. **express.json, res.json, res.sendStatus** (network panel). `app.use(express.json())` parses `Content-Type: application/json` bodies into `req.body`. `res.json(songs)` sends an array as JSON. `res.sendStatus(201)` sends status 201 with body "Created" (text/plain); `res.sendStatus(204)` sends no body; `res.sendStatus(404)` body "Not Found". Verified: `res.status(204).json({...})` still sends no body. Without the Content-Type header, `req.body` is `undefined` in Express 5 and `{}` in Express 4 (the book's REST Client question assumes `{}`; version difference, so Practice avoids it). Malformed JSON with the header gives 400 from express.json itself.
24. **Testing with REST Client** (the book's requests.http as a plain figure). A `.http` file; each request is a request line (`GET http://localhost:8080/api/songs`), optional headers, a blank line, then the body; requests are separated by a line starting with `###`; "Send Request" links appear above each. The POST needs `Content-Type: application/json`. Not verified (VS Code extension), state only what the book shows. Also: Express 5 catches an error thrown in an async route and sends 500; Express 4 does not, and the whole Node process crashes with the unhandled rejection (verified). That is why every Music API route has try/catch (beyond the book).
25. **Music API files** (file tree; which-file questions). `db.js` connects (database name, e.g. the book's course database); `server.js` creates the app, `express.json()`, mounts `app.use("/api/songs", router)` (so renaming the path to /api/music is a server.js change); `models/song.js` holds the schema (title required, so "which file says a song needs a title" is models/song.js); `routes/songs.js` holds every route (a new DELETE handler goes here).
26. **GET all, genre filter, GET by id** (network panel; guess-then-run 3). Verified with the book's routes:
    - GET /api/songs on an empty database: 200, `[]`;
    - `?genre=funk`: only songs whose genre array contains "funk"; `?genre=rap` with none: 200 `[]`; `?Genre=funk`: ALL songs (query keys are case-sensitive, so the filter is skipped; beyond the book); `?genre=` (empty) also returns all (the `if` sees "");
    - GET /api/songs/<real id>: 200 with the song;
    - GET /api/songs/<valid ObjectId not in the database>: **200 with body `null`**, not 404, because the route sends whatever findById returns (Express 4 and 5);
    - GET /api/songs/someid: 400 with the CastError message as text.
27. **PUT** (network + database view). Verified with the book's route (`updateOne({ _id: req.params.id }, req.body)`, `matchedCount === 0` → 404, else 204, catch → 400):
    - title + popularity: 204, then GET shows the new values;
    - same body again: 204 again (matched, though modifiedCount is 0), so "same title as before" still gives 204;
    - valid id not present: 404 "Not Found"; `someid`: 400 CastError;
    - `popularity: 50` or `title: ""`: **204 and stored** (no validators on updates, item 17); `popularity: "abc"`: 400 Cast to Number;
    - a body with the same `_id` is accepted (204); a different `_id`: 400 "would modify the immutable field '_id'";
    - no Content-Type header: `req.body` undefined, nothing changes, yet 204 (beyond the book).
    The song data travels in the request body; the id travels in the URL path.
28. **DELETE** (network + database view). Verified: 204 empty body; the same DELETE again: 404 "Not Found"; `someid`: 400; DELETE /api/songs (no id): 404 "Cannot DELETE /api/songs". The request has no body; the 204 response has no body.
29. **CORS** (one line). An API used from other origins needs CORS; `npm install cors`, `app.use(cors())`. Verified: every response then carries `Access-Control-Allow-Origin: *`. Same-origin pages (songs.html served by the same Express app) do not need it.

### fetch in the browser (book section 7.5)
30. **fetch GET and response.json()** (step player of the 5 captions + live screen + sequence diagram). `const response = await fetch("/api/songs"); const songs = await response.json();` then build `<li>${song.title} - ${song.artist}</li>` and set the `<ul>`'s innerHTML; runs on DOMContentLoaded. Verified edge cases:
    - `songs` is an array: `songs[0].artist` works, `songs.artist` is undefined;
    - for `/api/songs/123` the result is one object: `song.popularity`, not `song[0]`;
    - forgetting `await` on `response.json()` gives a Promise, so `songs[0]` is undefined;
    - calling `response.json()` twice: TypeError "Body has already been read";
    - a missing song: `await response.json()` gives `null` with `response.ok` true, then `song.title` throws "Cannot read properties of null".
31. **fetch POST: method, headers, body** (near-miss model, network panel showing what was really sent). `fetch("/api/songs", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(song) })`; `JSON.stringify` turns the object into a JSON string. Verified near misses against the Music API:
    - correct call: 201 Created, JSON song with a new `_id` (`results._id` for the alert);
    - header missing: the body is sent as `text/plain;charset=UTF-8`, express.json skips it, `req.body` undefined, the song has no title: 400 "title is required";
    - `body: song` without stringify: the body is the text "[object Object]"; with the JSON header express.json rejects it, 400; without the header 400 as above;
    - `method` missing: fetch defaults to GET (a GET with a body is refused by fetch itself, beyond the book);
    - POST and PUT calls differ only in `method` (and the URL in the book's PUT example).
    The form uses `type="button"`, not submit, so there is no page reload; the inputs have ids, not names, because JavaScript reads them.
32. **response.ok and what counts as failure** (network panel; guess-then-run 4). `response.ok` is true for status 200 to 299 (verified: 200, 201, 204, 299 true; 300, 304, 400, 404, 500 false). fetch resolves for every HTTP answer, including 404 and 400; it rejects only when no answer comes (server down: TypeError "fetch failed" in Node, "Failed to fetch" in browsers). So the book's `if (response.ok) {...} else { show error }` is the check; a try/catch alone would miss a 404. Also verified: `response.json()` on a 204 throws "Unexpected end of JSON input" (so PUT/DELETE code must not parse the body), and on a 400 text body throws "is not valid JSON". The book's add page shows an alert only on success; on 400 it writes "Cannot add song." into `#error`, no dialog.
33. **PUT and DELETE from the page** (live screen + database view). update_song.html loads one song on DOMContentLoaded into the form (`releaseDate.substring(0, 10)` for the date input), then PUTs the edited object. delete_song.html fills a `<select>` with `<option value="${song._id}">`, reads `#songDropDown option:checked`, sends `fetch("/api/songs/" + songId, { method: "DELETE" })` with no body, and on success calls `getAllSongs()` again so the list matches the database. **Book inconsistency**: section 7.5's table and update page use `PUT /api/songs` with the id inside the body, but 7.4's router only has `router.put("/:id")`; against the 7.4 server that request gets 404 "Cannot PUT /api/songs" and the page shows "Cannot update song." (verified). Our app uses one server: PUT `/api/songs/:id`, and the update page sends to `"/api/songs/" + song._id`. One slide line may note that the alternative design (id in the body, `router.put("/")`) also works if the server matches it; Practice never mixes the two.
34. **Dates in JSON** (one line, beyond the book). `res.json` turns a Date into an ISO string in UTC. `new Date(2014, 10, 10)` is 10 November 2014 local midnight (month 10 = November); the book's "2014-11-10T06:00:00.000Z" assumes US Central time; in Saudi Arabia (UTC+3) the same code prints "2014-11-09T21:00:00.000Z" (verified). Slides use ISO strings like `"2014-11-10"` in request bodies to avoid this.

## 3. The example apps

Two of the book's apps, joined on purpose: chapter 6's dynamic page versus web API slide, made real.

**A. myproject grows a database (students).** Continues chapter 6's myproject (same morgan, `express.urlencoded`, `express.static`, form POST). Data: Sue Black (3.1, 2006-11-02, biking, reading); the shell set Sue, Maria 4.0, Xiu 3.8, Braden 2.5; the chain set Dana, Sue, Greg, Li, Mara; the autos collection (100 Ford Fusion to 400 Toyota Corolla) for operator slides. Files:

```
myproject
├── models/
│   └── student.js       (studentSchema, Student model)
├── public/
│   └── index.html       (form: name, gpa, birth date, POST /create; link to /students)
├── db.js                (exports connectDb)
├── package.json         (express, mongoose, morgan)
└── server.js            (GET /students -> HTML list, POST /create -> save)
```

**B. The Music API (songs)**, the book's own app across 7.3 to 7.5, grown in stages: (a) one hard-coded song through a Router at /api; (b) two songs + POST with express.json + REST Client; (c) the database version with files below and GET/POST; (d) genre filter and GET /:id; (e) PUT and DELETE; (f) the pages that call it with fetch. Songs: Uptown Funk (Bruno Mars, 10, funk/boogie), Hello (Adele), Royals (Lorde), We Found Love, Happy, Brick House, Super Freak.

```
music-api
├── models/
│   └── song.js          (title required, artist, popularity 1-10, releaseDate, genre [String])
├── routes/
│   └── songs.js         (GET /, GET /:id, POST /, PUT /:id, DELETE /:id)
├── public/
│   ├── songs.html       (fetch GET, list)
│   ├── add_song.html    (fetch POST)
│   ├── update_song.html (fetch GET one, then PUT)
│   └── delete_song.html (fetch GET all into a select, then DELETE)
├── db.js
├── requests.http        (REST Client tests)
├── package.json
└── server.js            (express.json, static, app.use("/api/songs", router))
```

The POST route the book runs but never prints is written as `Song.create(req.body)` then `res.status(201).json(song)`, catch `res.status(400).send(ex.message)` (verified, matches the book's table and "response contains the JSON-encoded Hello song").

Shown live (watching beats reading):
- **Database view** (documents as cards in a collection, changed fields flash): insert, find highlight, updateOne vs updateMany, $inc/$unset/$rename, delete; Mongoose save and validation refusals. The data is invisible otherwise, and the exam asks what the collection holds afterwards.
- **Network panel** (method, URL, request headers/body, status, response body): every Music API call; the 200-null, 204-twice, 404-on-second-DELETE cases; fetch near misses showing the real Content-Type sent.
- **Screen + network + database together**: songs.html list, add/update/delete pages; the whole loop in one view.
- **Console**: the /create route log and the chain's "Dana, Sue".

Plain code + output (syntax, not behaviour): schema types, model naming, update operator table, mongosh transcripts, verb/status table, REST Client file, file trees.

## 4. Tools (toolbox, each with its reason)

- **Journey map** (the three-box browser, server, database figure from chapter 6, now with the database box and, at the end, the fetch arrow): the chapter fills in exactly the two arrows chapter 6 left blank; used at the start and once at the end with the full loop.
- **Database view** (manipulable, not a question): the collection as cards. MongoDB's behaviour (first match vs all, which field changed, empty result vs null) is a state change you cannot see in the code; seeing which cards light up is faster than reading counts.
- **Near-miss model, two topics that truly have one**: (1) query objects on the autos collection (`$gte` vs `$gt`, `find` vs `findOne`, a range in one object vs two keys, `"2013"` vs 2013), result shown as highlighted cards; (2) the fetch call (with and without the header, `JSON.stringify`, `method`), result shown in the network panel. Both are one-token traps the exam style favours.
- **Step player** (three fixed sequences the book animates, where order is the content): the /create save (7 steps), the query chain (5 steps), fetch GET songs (5 steps).
- **Sequence diagram**: the API request crosses browser, router, Mongoose and MongoDB and back; the exam booklet uses sequence diagrams, so the fetch GET and the PUT get one each, built from the same parts.
- **File tree**: both apps are split into db.js, models, routes, server.js, and the booklet asks which file does what; the tree is the figure for the "which file" questions.
- **Status table** (verb, path, Mongoose call, outcome, status): the chapter's main confusion is which code each case returns; one table of all eight outcomes (200 list, 200 one, 200 null, 400 bad id, 201, 204, 404, 400 validation) is faster than eight slides. Built up across slides 24 to 28 and shown whole at the end.
- **Guess-then-run** (quiet, four, never adjacent, only where the result surprises):
  1. `updateOne({ price: { $gt: 10000 } }, { $set: { sold: true } })` on four matching autos (surprise: only 100 changes).
  2. The query chain with sort desc and limit 2 (prediction is the skill: Dana, Sue).
  3. GET /api/songs/<valid id not in the database> (surprise: 200 and `null`, not 404).
  4. fetch to a missing song with DELETE, inside try/catch (surprise: no exception; `response.ok` is false).
- **Summary table "who throws, who returns null, who returns []"** (find [] / findOne null / findById null or CastError / fetch resolves with ok false / response.json throws on empty): these are the chapter's near-miss outcomes and they read best side by side.
- **Concept index**: many method names (insertOne, updateMany, findById, Router, sendStatus, response.ok...); a jump list suits exam-window revision.
- Not used: a separate opener scene (the "data forgets on restart" moment inside the journey map is enough); guess-then-run on schema syntax or operator tables (no surprise there); a Traps card (traps stay on their home slides and go to the exam-eve review); PATCH, findByIdAndUpdate, runValidators as home slides (one line each at most).

## 5. Slide outline (29 slides)

1. **The data that forgets**: journey map; chapter 6's server loses added data on restart; the database box lights up.
2. **Documents and collections**: Sue's document, nested address, the students collection; BSON and 16 MB (database view).
3. **Talking to MongoDB: mongosh**: transcript `use mydb`, insertOne, find; help, show dbs, show collections, exit.
4. **Every document has an _id**: insertMany Maria, Xiu, Braden; ObjectId 12 bytes / 24 hex; own `_id: 123`; duplicate refused.
5. **find or findOne**: autos in the database view; all matches vs first; empty result vs null (book's claim corrected without naming it).
6. **Asking precise questions: query operators**: operator table + near-miss model on autos (implicit AND, $in on arrays, one object per range, types and case).
7. **Changing documents**: updateOne vs updateMany, matchedCount/modifiedCount; guess-then-run 1 (only the first auto).
8. **Update operators**: $set, $inc, $unset, $rename, $currentDate in the database view; operator required in the shell.
9. **Deleting**: deleteOne/deleteMany and deletedCount; `{}` matches all.
10. **The shell accepts anything**: a GPA of 7 and a nameless student go in; enter Mongoose, schema with the type list.
11. **From schema to model**: `mongoose.model("Student", ...)` → students; Card, Person, SuperHero names; `new Student({...})`.
12. **Saving Sue Black**: step player of the /create route (connect, schema, model, async route, save, `__v`, response); `create()` as the one-step alternative.
13. **When the schema says no**: validation near-miss model (no name, empty name, gpa 5, gpa "abc", no birthDate → default); unknown field dropped.
14. **Finding with Mongoose**: find [] / findOne null / findById null vs CastError; the `=== null` check.
15. **Chaining a query**: step player over where/in, sort, limit, exec; guess-then-run 2 (Dana, Sue).
16. **Updating and deleting with Mongoose**: save-after-change, updateOne/updateMany (plain object = $set), deleteOne({ _id }) vs deleteOne(111); one line: updates skip validators.
17. **Splitting the project**: myproject file tree (db.js, models/student.js, server.js), GET /students page and POST /create form.
18. **Pages or data? RESTful web APIs**: sequence diagram GET /songs/123; client, resource, endpoint.
19. **Verbs, CRUD and status codes**: Music API table; 200, 201, 204, 404; idempotence one line.
20. **A router for the API**: `express.Router`, `app.use("/api", router)`, /api/songs vs /songs (network panel).
21. **Receiving JSON**: express.json, POST that logs `req.body`, `res.sendStatus(201)` "Created"; REST Client requests.http figure.
22. **The Music API meets MongoDB**: file tree; which file holds what; POST/GET round trip in the database view.
23. **Searching: genre and id**: `?genre=funk`, `?genre=rap` `[]`, `/:id` real id.
24. **Three answers from one route**: real id 200, valid-but-absent 200 null (guess-then-run 3), `someid` 400; the status table starts.
25. **Updating a song with PUT**: matchedCount → 404 or 204, catch → 400; same body twice still 204; popularity 50 slips through; PUT vs PATCH.
26. **Deleting a song**: deletedCount → 404 or 204; DELETE twice; no body either way; CORS one line.
27. **The page asks: fetch GET**: step player songs.html, response.json, list; songs[0].artist vs songs.artist.
28. **Sending a song: fetch POST**: method, headers, JSON.stringify; near-miss model with the network panel; response.ok and `results._id`.
29. **When fetch does not fail**: response.ok range, 404 resolves, only no-answer rejects, json() on 204 throws; guess-then-run 4; then update and delete pages; closing journey map with the full loop, the full status table and the booklet-style page (screen, files, sequence, code), concept index link.

## 6. Question plan (22 Practice items, MCQ kinds)

1. (output prediction, database) autos: result of `find({ year: { $gte: 2013 } })` vs `findOne(...)` (100,200,400 / 100). Trap: first vs all.
2. (mcq) `findOne({ year: { $gte: 2016 } })` returns: null / [] / error / first auto. Trap family: null vs empty.
3. (multi, zero one or more) Which queries return autos 100 and 400 only: `$and` price/options, `{ price: { $gte: 13000, $lte: 14000 } }`, two separate `price` keys (no, gives 300 too), `$or` Honda/year (no).
4. (output prediction) `updateOne({ price: { $gt: 10000 } }, { $set: { sold: true } })` on four autos: which get `sold` (only 100). Trap: updateOne vs updateMany.
5. (output prediction) `updateOne({ _id: 100 }, { $inc: { price: -500, year: 2 } })` new values (13000, 2016). Trap: $inc vs set.
6. (near-miss) Which line deletes the hero with `_id` 111: `deleteOne({ _id: 111 })` / `deleteOne(111)` / `find({ _id: 111 }).deleteOne` without exec... (key: the object form; argue the find form: it also works when awaited, so phrase options so only one is valid or make it multi).
7. (tf) An ObjectId is 12 characters long (false: 12 bytes, 24 hex characters).
8. (mcq) `mongoose.model("Dog", dogSchema)` stores documents in: Dog / dogs / dog / dogSchema.
9. (output prediction, validation) Save `new Student({ gpa: 2.5, interests: [...] })` with name required: error, nothing saved.
10. (mcq) Jack White saved without birthDate: current date and time (default Date.now).
11. (multi) Which saves fail with the book schema: gpa 5, name "", gpa "3.5" (no), extra field color (no).
12. (output prediction) The query chain on five students with `"asc"` instead of `"desc"` (Greg, Sue). Trap: sort direction plus limit.
13. (mcq) `Student.find({ name: "Nobody" })` resolves to: [] / null / undefined / throws.
14. (fill with selects) /create route: `app.get("/create", ___ function(req, res) { ... ___ stu.save(); ... })` (async / await).
15. (which-file) Music API: where does "title is required" live; where does the `/api/songs` prefix change; where does a DELETE handler go (models/song.js, server.js, routes/songs.js).
16. (order) Put in order the GET songs.html loop: page loads with empty list, fetch sends GET /api/songs, router calls Song.find, MongoDB returns documents, res.json sends array, response.json parses, loop fills the list.
17. (output prediction, network) Book GET /:id route: status and body for a valid ObjectId that is not stored (200, null). Trap: assuming 404.
18. (output prediction, network) Same route with `/api/songs/someid` (400, cast error text).
19. (multi) Book PUT route: which requests get 204: same title as before (yes), valid absent id (no, 404), `someid` (no, 400), new title for an existing song (yes).
20. (output prediction) DELETE the same existing song twice: statuses (204, then 404).
21. (near-miss) fetch POST: which call makes the API create the song (the one with method, JSON header and JSON.stringify; distractors: no header, `body: song`, `method: "GET"`).
22. (mcq) After `const response = await fetch("/api/songs/888")` gets a 404: fetch throws / response.ok is false / response is null / response.json() gives []. Key: response.ok is false.

Keys come from the verified runs above; each item is re-run and logged in `_verify/KEYS.md` when questions.js is written. Avoid: Express 4 vs 5 `req.body` differences, the "when is _id created" item, PUT /api/songs without id, REST Client details not shown in the figure, Dates printed in a timezone.

### KEY core points (imp:1)
1. `find()` returns every match (an empty array when none); `findOne()` and `findById()` return the first match or `null`; `findById` with an id that is not a valid ObjectId throws a CastError.
2. `updateOne`/`deleteOne` affect only the first match, `updateMany`/`deleteMany` all matches; results report `matchedCount`/`modifiedCount` or `deletedCount`; update operators `$set`, `$inc` (adds), `$unset`, `$rename`, `$currentDate`.
3. A Mongoose schema defines types and rules (required, min/max, default); a model `mongoose.model("Student", schema)` uses the plural collection `students`; `save()` with a broken rule throws a ValidationError and stores nothing.
4. Database calls are asynchronous: the route callback is `async` and each Mongoose call is awaited (inside try/catch in the API).
5. REST maps CRUD to verbs: POST create (201), GET read (200, 404 if missing), PUT update (204), DELETE delete (204); errors 400; the id travels in the URL path, the data in a JSON body.
6. The status code is whatever the route sends: the book's GET /:id returns 200 `null` for an absent valid id, while PUT and DELETE check `matchedCount`/`deletedCount` to send 404.
7. `express.Router()` mounted with `app.use("/api", router)` prefixes every route; `express.json()` fills `req.body` only for `Content-Type: application/json`.
8. fetch: GET needs only the URL; POST/PUT need `method`, `headers: { "Content-Type": "application/json" }` and `body: JSON.stringify(obj)`; fetch does not throw on 404 or 400, so check `response.ok` (true only for 200 to 299) before `await response.json()`.
