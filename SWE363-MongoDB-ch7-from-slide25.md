# SWE 363 Web Engineering and Development: Chapter 7, MongoDB and REST APIs

*Part of the full export (swe363-course.md). Exported from the course app; read from the source (04-source, loaded the way tools/build.py loads it).*

How to use this file: it is the full text of an interactive course app, flattened so it can be read without running it. Headings: `##` chapter, `###` section, `####` slide (in deck order). Under each slide, a small italic line gives its position (Chapter N, slide k of n, counted the way the app counts, including the Practice launcher slides) and its stable id (`chapter:slide-id`), so you can point the student back to it; in the app, adding `#ch3-why-frames` (chapter, hyphen, slide id) to the course link opens that slide. Teaching slides give the explanation, then the worked example, what is on the board (tables as Markdown tables, drawn figures as their labels), the steps of step-through slides, a description of the interactive model (the app's own tutor notes: what it shows, its controls and key values), any hint, and the Remember line. Quick checks give the question, lettered options with the correct one marked, the answer, why, why not the others, the hint and the source. The Practice part at the end lists the textbook questions with answers and explanations. Subscripts are written as x_k and powers as x^k. Answers are included: when helping a student, guide before revealing.


*Slides 25 to the end (7.2 practice launcher, then 7.3 REST APIs, 7.4 fetch, 7.5 Mixed review), plus the 7.3 and 7.4 book questions.*

#### Practice from the book

*Label: Practice · Mongoose · Chapter 7, slide 25 of 49 · practice launcher · id `ch7:practice-s2`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W7-N9, W7-N13.

### 7.3 REST APIs

#### Pages or data? RESTful web APIs

*Label: REST APIs · Chapter 7, slide 26 of 49 · teaching slide · id `ch7:web-api`*

The students server still builds HTML pages. The design promised in chapter 6 is a **web API**: the server only hands out data, and any **client** (a page's JavaScript, a phone app) decides how to show it.

**REST** is an architectural style for such APIs. A RESTful API treats each kind of data as a **resource** reachable at a URL, such as songs at `/api/songs` and one song at `/api/songs/56f0...`. Each URL of the API is an **endpoint**. The data itself lives in the database, not in the server or the browser.

Send both requests and follow them in the diagram: one song, then all songs, each crossing the API to MongoDB and back.

**Interactive model (described, since it runs only in the app):** Sequence form of the Music API: GET /api/songs/<Uptown Funk id> and GET /api/songs cross browser, Music API and MongoDB.

**Remember:** A web API sends data, not pages; REST treats data as resources at URLs (endpoints) and works on them with HTTP verbs.

#### Verbs, CRUD and status codes

*Label: REST APIs · Chapter 7, slide 27 of 49 · teaching slide · id `ch7:verbs`*

A RESTful API maps the four **CRUD** operations onto HTTP verbs, and answers each with a status code. This is the Music API's table; keep it in mind for every slide that follows.

Only POST answers **201 Created**. PUT and DELETE answer **204 No Content**: success, with nothing in the body. GET sends no JSON body. REST says a GET for a song that is not there should get 404, and errors get 400 Bad Request; the note under the table shows where this API's code differs. `/api/songs?genre=pop` filters the list.

Beyond the textbook: GET, PUT and DELETE are **idempotent**, so repeating them leaves the data the same; POST is not, since posting the same song twice makes two songs. Strictly, PUT replaces a whole resource and PATCH changes part of it; this API uses PUT for partial updates and has no PATCH.

**On the board:**

| Resource | Verb | CRUD | Success |
|---|---|---|---|
| `/api/songs` | GET | read all | 200 OK |
| `/api/songs/:id` | GET | read one | 200 OK |
| A song that is not stored. What REST says: 404. What this course's route actually sends is a surprise: you will test it on the GET by id slide, a few slides on. |   |   |   |
| `/api/songs` | POST | create | 201 Created |
| `/api/songs/:id` | PUT | update | 204 No Content |
| `/api/songs/:id` | DELETE | delete | 204 No Content |

The song data travels in a JSON request body (POST, PUT); the id travels in the URL path.

**Remember:** POST create 201, GET read 200, PUT update 204, DELETE delete 204; REST says 404 when the resource is missing (the routes here send it only where they check), 400 on errors.

#### Quick check: Verbs

*Label: Check · Verbs · Chapter 7, slide 28 of 49 · quick check · id `ch7:check-verbs`*

**Question:** In the Music API, which request gets **201 Created** when it succeeds?

- **A.** POST `/api/songs`  (correct)
- **B.** DELETE `/api/songs/:id`
- **C.** PUT `/api/songs/:id`
- **D.** GET `/api/songs`

**Answer:** A. POST `/api/songs`

**Why:** 201 means a new resource was created, which is POST's job.

**Why not the others:**
- B: A successful delete answers 204 No Content.
- C: A successful update answers 204 No Content.
- D: Reading answers 200 OK with the data.

**Hint:** Which verb creates?

*Source: book activity 7.3.3*

#### A router for the API

*Label: REST APIs · Chapter 7, slide 29 of 49 · teaching slide · id `ch7:router`*

An API usually lives under one prefix. `express.Router()` makes a mini app with its own routes, and `app.use("/api", router)` mounts it: every router path now starts with /api. So `router.get("/songs")` answers `GET /api/songs`, and `GET /songs` is a 404.

`res.json(song)` sends the object as JSON. Switch to the second version: `app.get("/api/songs", ...)` works exactly the same, the prefix now written in the path itself.

Look at the releaseDate: `new Date(2014, 10, 10)` is 10 November (months count from 0) at local midnight, and JSON writes it in UTC. In Saudi Arabia that prints the 9th at 21:00.

**Interactive model (described, since it runs only in the app):** Router stage: router.get("/songs") under app.use("/api"): GET /api/songs -> 200 JSON Uptown Funk; GET /songs -> 404 Cannot GET /songs; app.get("/api/songs") version behaves the same.

**Remember:** express.Router() holds routes; app.use("/api", router) prefixes them; res.json sends JSON.

#### Receiving JSON

*Label: REST APIs · Chapter 7, slide 30 of 49 · teaching slide · id `ch7:receiving-json`*

A POST brings the new song as JSON in the request body. `app.use(express.json())` is the middleware that parses it into `req.body`, but only when the request says `Content-Type: application/json`.

Send the first POST: the terminal logs the song object, and `res.sendStatus(201)` answers 201 with the text "Created". Now send the same body labelled text/plain: express.json skips it and `req.body` is undefined, yet the route still says 201. Then pick the version without `express.json()`: no request is parsed.

Express 5 leaves req.body undefined there; Express 4 gave {}.

**Interactive model (described, since it runs only in the app):** express.json stage: POST JSON -> terminal logs the song, 201 "Created"; same body as text/plain -> req.body undefined, still 201; without express.json req.body undefined.

**Remember:** express.json() fills req.body only for Content-Type: application/json; res.sendStatus(201) sends 201 "Created".

#### Testing an API with REST Client

*Label: REST APIs · Chapter 7, slide 31 of 49 · teaching slide · id `ch7:rest-client`*

A browser's address bar can only send GET requests, so POST, PUT and DELETE need a tool. The VS Code extension **REST Client** reads a text file ending in `.http` (or `.rest`) and puts a "Send Request" link above each request.

Each request is a request line (verb and URL), optional header lines, a blank line, then the body. A line starting with `###` separates requests. The POST needs `Content-Type: application/json`, or the server will not read the JSON body, exactly as on the previous slide.

**On the board:**

requests.http

```
GET http://localhost:8080/api/songs

###

POST http://localhost:8080/api/songs
Content-Type: application/json
{
  "title": "Hello",
  "artist": "Adele",
  "popularity": 9,
  "releaseDate": "2015-10-23",
  "genre": ["soul", "pop"]
}
```

REST Client shows "Send Request" above each request; ### separates them.

**Remember:** A .http file lists requests (request line, headers, blank line, body) separated by ###; the POST needs the JSON Content-Type header.

#### The Music API meets MongoDB

*Label: REST APIs · Chapter 7, slide 32 of 49 · teaching slide · id `ch7:music-files`*

Now the Music API keeps its songs in MongoDB, split into four files. `db.js` connects to the musicdb database. `models/song.js` holds the schema: title required, popularity 1 to 10. `routes/songs.js` holds every route. `server.js` creates the app, adds `express.json()` and mounts the router with `app.use("/api/songs", router)`, so the router's own paths are just `/` and `/:id`.

The database starts empty. Send GET (an empty array), POST the Hello song (201 with the stored song, now with `_id` and `__v`), then GET again, and watch the songs collection.

**Interactive model (described, since it runs only in the app):** Music API with four files and a database view, empty database: GET -> 200 []; POST Hello -> 201 with _id and __v; GET -> [Hello].

**Remember:** db.js connects, models/song.js holds the rules, routes/songs.js the routes, server.js mounts them at /api/songs.

#### Searching: all songs or one genre

*Label: REST APIs · Chapter 7, slide 33 of 49 · teaching slide · id `ch7:searching`*

The GET route starts with an empty query and fills it only when the query string has a genre: `{ genre: "funk" }` then matches every song whose genre array contains funk.

Send the requests. `?genre=funk` gives three songs. `?genre=rap` gives `[]` with status 200: an empty list is a perfectly good answer. `?Genre=funk` gives **all** songs, because query keys are case-sensitive, `req.query.genre` is undefined, and the filter is skipped.

**Interactive model (described, since it runs only in the app):** Seeded songs: ?genre=funk -> Uptown Funk, Brick House, Super Freak; ?genre=rap -> 200 []; ?Genre=funk -> all five; GET by Uptown Funk id -> the song.

**Remember:** ?genre=funk filters by array element; no match gives 200 []; a misspelt key skips the filter and returns everything.

#### GET by id: what comes back for a missing song?

*Label: REST APIs · Chapter 7, slide 34 of 49 · teaching slide · id `ch7:three-answers`*

The GET `/:id` route does two things: it awaits `findById` and sends whatever comes back. Guess first: a valid ObjectId that no song has.

Read the two lines and predict before you run.

One rule decides it: the status code is whatever the route's code sends, not what REST says it should be. findById gives `null` for a valid id that is not stored, and nothing here turns that into a 404, so the answer is **200 with the body null**. What REST says: 404. What this code does: 200 with null, because the route never checks. A real id gives 200 with the song. `someid` is not an ObjectId at all, so findById throws and the catch sends 400 with the cast error.

**Interactive model (described, since it runs only in the app):** GET /:id, guess first: valid id not stored -> 200 body null; real id -> 200 song; someid -> 400 Cast to ObjectId failed.

**Remember:** GET /:id answers 200 + the song, 200 + null for a valid id that is not stored, and 400 for an invalid id: the route decides the code.

#### Quick check: GET by id

*Label: Check · GET by id · Chapter 7, slide 35 of 49 · quick check · id `ch7:check-three`*

**Question:** Using the GET `/:id` route on this slide, what does `GET /api/songs/someid` get?

- **A.** 200 with the body `null`
- **B.** 404 Not Found
- **C.** 400 with the cast error message  (correct)
- **D.** 500 Internal Server Error from Express

**Answer:** C. 400 with the cast error message

**Why:** "someid" cannot be cast to an ObjectId, so findById throws; the catch block sends 400 and the message.

**Why not the others:**
- A: null comes back only for a valid id that is not stored.
- B: The route never sends 404.
- D: The error is caught by the route's try/catch, so Express never sends its 500 page.

**Hint:** Does findById return or throw here?

*Source: book activity 7.4.2*

#### Updating a song with PUT

*Label: REST APIs · Chapter 7, slide 36 of 49 · teaching slide · id `ch7:put`*

The PUT route takes the id from the URL and the changes from the JSON body, then `updateOne({ _id: ... }, song)`. It sends 404 when `matchedCount` is 0, 204 otherwise, and 400 from the catch.

Send the first PUT, then GET: Hello is now "Hello There!" with popularity 8. Send the same PUT again: still 204, because the song is matched even though nothing changes. An id that is not stored gets 404; `someid` gets 400. And popularity 50? **204, and it is stored**: validators do not run on updateOne. "abc" still fails to cast, 400. A PATCH finds no route: 404.

**Interactive model (described, since it runs only in the app):** PUT /:id with database view: title Hello There!, popularity 8 -> 204, GET shows it; same body again -> 204; id not stored -> 404 Not Found; someid -> 400; popularity 50 -> 204 and stored; popularity "abc" -> 400 Cast to Number; PATCH -> 404 Cannot PATCH.

**Remember:** PUT /:id: 204 when matched (even with no change), 404 when matchedCount is 0, 400 on a cast error; validators do not run on updateOne.

#### Deleting a song

*Label: REST APIs · Chapter 7, slide 37 of 49 · teaching slide · id `ch7:delete-song`*

DELETE works the same way with `deleteOne` and `deletedCount`. The request has no body, and the 204 response has none either.

Delete Hello: 204. Send the same request again: **404**, since there is nothing left to delete, although the data ends up the same after both. `someid` gives 400, and `DELETE /api/songs` without an id matches no route at all: Express answers 404 "Cannot DELETE /api/songs".

One more line for APIs called from other sites: the browser blocks those unless the server allows it with CORS, `npm install cors` and `app.use(cors())`. Our pages come from the same server, so they need none.

**Interactive model (described, since it runs only in the app):** DELETE /:id with database view: Hello -> 204 no body; again -> 404 Not Found; someid -> 400; DELETE /api/songs -> 404 Cannot DELETE /api/songs; GET shows four songs.

**Remember:** DELETE /:id: 204 with no body when deleted, 404 when deletedCount is 0 (so a second DELETE gets 404), 400 for an invalid id.

#### Quick check: PUT

*Label: Check · PUT · Chapter 7, slide 38 of 49 · quick check · id `ch7:check-put`*

**Question:** Using the PUT route on the slide above, which request gets **204**?

- **A.** A PUT that sends the song's current title again  (correct)
- **B.** A PUT with an id that is valid but not in the database
- **C.** A PUT to `/api/songs/someid`
- **D.** A PATCH with a new popularity

**Answer:** A. A PUT that sends the song's current title again

**Why:** The song is matched (matchedCount 1), so the route sends 204, even though modifiedCount is 0.

**Why not the others:**
- B: matchedCount is 0, so the route sends 404.
- C: someid cannot be cast to an ObjectId: 400.
- D: No route handles PATCH: Express answers 404.

**Hint:** The route looks at matchedCount, not modifiedCount.

*Source: book activity 7.4.3*

#### Practice from the book

*Label: Practice · REST APIs · Chapter 7, slide 39 of 49 · practice launcher · id `ch7:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W7-N22, W7-N16, W7-N19.

### 7.4 fetch

#### The page asks: fetch GET

*Label: fetch · Chapter 7, slide 40 of 49 · teaching slide · id `ch7:fetch-get`*

Now the browser side. `songs.html` loads with an empty list. When the page has loaded, `await fetch("/api/songs")` sends a GET and resolves to a response; `await response.json()` parses its body into an array; the loop turns each song into an `<li>`.

Step through it. Because `songs` is an array, the first artist is `songs[0].artist`; `songs.artist` is undefined. For `/api/songs/123` the result is one object, so it is `song.popularity`. Forget the second `await` and `songs` is a Promise.

**Interactive model (described, since it runs only in the app):** songs.html page served by the Music API: fetch GET /api/songs, response.json, list of five "title - artist" items; 5 steps.

**Remember:** await fetch(url) resolves to a response; await response.json() parses the body: an array for /api/songs, one object for /api/songs/:id.

#### Sending a song: fetch POST

*Label: fetch · Chapter 7, slide 41 of 49 · teaching slide · id `ch7:fetch-post`*

A POST needs a second argument: `method: "POST"`, the header `"Content-Type": "application/json"`, and `body: JSON.stringify(song)`, which turns the object into a JSON string. A PUT differs only in the method (and the URL with the id).

Type a title, an artist, and click Add: 201 and an alert with the new `_id`. Then try each broken version and click Add again. The form's button is `type="button"`, so nothing reloads, and the inputs have ids because JavaScript reads them.

**Interactive model (described, since it runs only in the app):** add_song.html: typing and Add -> POST 201, alert "Added song with ID ..."; without the Content-Type header or with body: song -> 400 and "Cannot add song.".

**Remember:** fetch POST: method "POST", headers { "Content-Type": "application/json" }, body JSON.stringify(obj); without the header or stringify the API never sees the song.

#### Quick check: fetch POST

*Label: Check · fetch POST · Chapter 7, slide 42 of 49 · quick check · id `ch7:check-fetch-post`*

**Question:** The Music API uses `express.json()`. Which call makes it create the song?

- **A.** `fetch("/api/songs", { method: "POST", headers: { "Content-Type": "text/javascript" }, body: JSON.stringify(song) })`
- **B.** `fetch("/api/songs", { method: "POST", headers: { "Content-Type": "application/json" }, body: song.toString() })`
- **C.** `fetch("/api/songs", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(song) })`  (correct)
- **D.** `fetch("/api/songs", { headers: { "Content-Type": "application/json" }, body: JSON.stringify(song) })`

**Answer:** C. `fetch("/api/songs", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(song) })`

**Why:** The API needs a POST, the JSON content type, and a JSON string as the body.

**Why not the others:**
- A: express.json parses only application/json; with text/javascript req.body stays undefined and the title is missing: 400.
- B: toString() gives "[object Object]" (the same text an object body becomes), which is not JSON: 400.
- D: With no method, fetch uses GET, and a GET may not carry a body.

**Hint:** Three things: method, header, string.

*Source: book activity 7.5.4*

#### fetch and a 404: what does try/catch catch?

*Label: fetch · Chapter 7, slide 43 of 49 · teaching slide · id `ch7:fetch-ok`*

Guess first: this page deletes a song that is not there, inside try/catch.

The question is what counts as failure for fetch: an error status, or no answer at all?

Nothing is caught. **fetch resolves for every HTTP answer**, 404 and 400 included; it rejects only when no answer arrives at all, such as a server that is down ("Failed to fetch"). So a try/catch alone misses a 404. The check is `response.ok`, true only for status 200 to 299 (201 and 204 too; 304, 404 and 500 are false).

The GET route behaves differently: a missing song is 200 with `null` (ok is true, and `song.title` would then throw), while `someid` is 400. One more trap: `response.json()` on a 204 throws, because there is no body to parse.

**Interactive model (described, since it runs only in the app):** Page with try/catch around fetch DELETE of a missing song, guess first: console "ok: false status: 404", nothing caught; GET missing -> ok true status 200; GET someid -> ok false status 400.

**Remember:** fetch rejects only when no answer comes; a 404 or 400 resolves with response.ok false, so check response.ok (200 to 299) before response.json().

#### PUT and DELETE from the page

*Label: fetch · Chapter 7, slide 44 of 49 · teaching slide · id `ch7:pages`*

The delete page fills a `<select>` with one `<option value="${song._id}">` per song. Click Delete: it reads `#songDropDown option:checked`, sends `fetch("/api/songs/" + songId, { method: "DELETE" })` with no body, and when `response.ok` calls `getAllSongs()` again, so the list matches the database.

The update page works the same way: on load it GETs one song into the form (`releaseDate.substring(0, 10)` fits the date input), and Update sends the edited object with `method: "PUT"` to `"/api/songs/" + song._id`; on failure it shows "Cannot update song.".

Many references, including the course textbook, send the PUT to /api/songs with the id only in the body; against this router that gets 404. On an exam, answer from the question's own code.

**Interactive model (described, since it runs only in the app):** delete_song.html: select filled with the songs; Delete sends DELETE /api/songs/<id> (no body), 204, list reloads without the song.

**Remember:** DELETE from the page: id in the URL, no body, refresh the list on response.ok; PUT sends the JSON song to /api/songs/ plus the id.

#### Practice from the book

*Label: Practice · fetch · Chapter 7, slide 45 of 49 · practice launcher · id `ch7:practice-s4`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W7-N21.

### 7.5 Mixed review

#### The whole loop, and every status code

*Label: Mixed review · Chapter 7, slide 46 of 49 · teaching slide · id `ch7:whole-loop`*

The two blank arrows are filled. songs.html calls `fetch`, the router picks a route, Mongoose asks MongoDB, and the answer comes back as JSON with a status code.

That status code is the most-tested detail of the chapter, and it is never magic: it is whatever the route sends after looking at what Mongoose returned. Cover the right column and say each code.

**On the board:**

**Browser**songs.htmlfetch("/api/songs")

GET /api/songs*→**←*200, JSON array

**Web server**Node.js + Expressrouter, Mongoose

Song.find(query)*→**←*documents

**Database**MongoDBmusicdb: songs

| Request | Mongoose gives | Route sends |
|---|---|---|
| GET /api/songs | array (maybe `[]`) | 200 + JSON array |
| GET /api/songs/*real id* | the document | 200 + the song |
| GET /api/songs/*valid id, not stored* | `null` | 200 + `null` (what REST says: 404; this route sends 200 with null, because it never checks) |
| GET /api/songs/someid | throws CastError | 400 + message |
| POST /api/songs | new document | 201 + the song |
| POST without a title | throws ValidationError | 400 + message |
| PUT /api/songs/*id* | matchedCount 1 | 204, no body |
| PUT, id not stored | matchedCount 0 | 404 Not Found |
| DELETE /api/songs/*id* | deletedCount 1 | 204, no body |
| DELETE, id not stored | deletedCount 0 | 404 Not Found |

**Remember:** Read the route: what Mongoose returns (array, document, null, a count, or a throw) decides the status code the route sends.

#### Who returns null, who returns [], who throws

*Label: Mixed review · Chapter 7, slide 47 of 49 · teaching slide · id `ch7:who-returns`*

The chapter's near-miss outcomes side by side. Most exam traps are one row confused with its neighbour.

**On the board:**

| Call | Nothing matches | Bad input |
|---|---|---|
| `db.c.find(q)` (shell) | empty result |   |
| `db.c.findOne(q)` (shell) | `null` |   |
| `Model.find(q)` | `[]` |   |
| `Model.findOne(q)` | `null` |   |
| `Model.findById(id)` | `null` | throws CastError |
| `updateOne` / `deleteOne` | matchedCount / deletedCount 0 | throws CastError |
| `doc.save()` |   | throws ValidationError |
| `fetch(url)` | resolves, `ok` false on 404 | rejects only with no answer |
| `response.json()` |   | throws on an empty (204) or non-JSON body |

**Remember:** find gives [] (shell: empty), findOne/findById give null, findById with a bad id throws, save throws ValidationError, fetch resolves even on 404.

#### Jump to the slide that explains each idea

*Label: Concept index · Chapter 7, slide 48 of 49 · teaching slide · id `ch7:concept-index`*

Each idea has one home slide. Use this list to jump back when you revise.

**On the board:**

| Idea | Home slide |
|---|---|
| Document, collection, nested document, BSON, 16 MB | Documents and collections |
| mongosh, use, show dbs, show collections | Talking to MongoDB: mongosh |
| _id, ObjectId, insertOne, insertMany, duplicate key | Every document has an _id |
| find vs findOne, empty result vs null | find or findOne |
| $gt, $gte, $in, $nin, $and, $or, array fields | Asking precise questions: query operators |
| updateOne vs updateMany, matchedCount, modifiedCount | Changing documents: which autos does updateOne change? |
| $set, $inc, $unset, $rename, $currentDate | Update operators |
| deleteOne, deleteMany, deletedCount | Deleting documents |
| Mongoose, ODM, why schemas | The shell accepts anything |
| Schema types and options, model, collection name, connect | Schema and model |
| new Model, save, async/await, __v, create | Saving Sue Black |
| required, min/max, default, ValidationError | When the schema says no |
| find, findOne, findById, CastError, === null | Finding with Mongoose |
| where, in, sort, limit, exec | Chaining a query: which two students are kept? |
| save after change, updateOne, deleteOne | Updating and deleting with Mongoose |
| db.js, models, server.js | Splitting the project |
| Web API, client, REST, resource, endpoint | Pages or data? RESTful web APIs |
| Verbs, CRUD, 200, 201, 204, 404, 400, idempotent | Verbs, CRUD and status codes |
| express.Router, app.use("/api", router), res.json | A router for the API |
| express.json, req.body, res.sendStatus | Receiving JSON |
| REST Client, .http file, ### | Testing an API with REST Client |
| Music API files, mount path /api/songs | The Music API meets MongoDB |
| ?genre= filter, empty list | Searching: all songs or one genre |
| GET /:id: 200, 200 null, 400 | GET by id: what comes back for a missing song? |
| PUT, matchedCount, 204, 404, PATCH | Updating a song with PUT |
| DELETE, deletedCount, CORS | Deleting a song |
| fetch GET, response.json, songs[0] | The page asks: fetch GET |
| fetch POST, headers, JSON.stringify | Sending a song: fetch POST |
| response.ok, what makes fetch reject | fetch and a 404: what does try/catch catch? |
| Update and delete pages, option:checked | PUT and DELETE from the page |

#### Finish

*Chapter 7, slide 49 of 49 · finish slide · id `ch7:finish`*

## Practice: book questions

### Chapter 7: MongoDB and REST APIs, book questions

#### 7.3 REST APIs (book questions)

##### W7-N14

*fill · Generated: which file*

**Question:** The Music API has `db.js`, `server.js`, `models/song.js` and `routes/songs.js`. Which file do you change for each task?

**Parts and answers:**
- Make artist required as well as title: **models/song.js  (choices: routes/songs.js, models/song.js, server.js, db.js)**
- Change the path /api/songs to /api/music: **server.js  (choices: server.js, routes/songs.js, models/song.js, db.js)**
- Add a handler for PATCH: **routes/songs.js  (choices: server.js, models/song.js, db.js, routes/songs.js)**

**Explanation:** The schema with its rules lives in models/song.js. server.js mounts the router with `app.use("/api/songs", router)`, so the prefix changes there. Every route handler lives in routes/songs.js.

*Source: book activity 7.4.1*

##### W7-N22

*multi · key question (The router mount path prefixes every route; express.json needs the JSON header.) · Generated: select all (zero, one or more)*

**Question:** The server runs `app.use(express.json())`, defines `router.get("/songs", ...)` sending an array of two songs and `router.post("/songs", ...)` that logs `req.body` and calls `res.sendStatus(201)`, then `app.use("/api", router)`. Which statements are true? Select all that apply.

- **A.** `GET /songs` gets 404.  (correct)
- **B.** `GET /api/songs` gets an array of two songs.  (correct)
- **C.** `router.get("/songs", ...)` could be replaced by `app.get("/api/songs", ...)` with the same results.  (correct)
- **D.** A POST with `Content-Type: text/plain` logs the song object.
- **E.** `res.sendStatus(201)` sends the new song as JSON.

**Answer:** A. `GET /songs` gets 404., B. `GET /api/songs` gets an array of two songs., C. `router.get("/songs", ...)` could be replaced by `app.get("/api/songs", ...)` with the same results.

**Explanation:** The mount adds /api to every router path, so /songs alone matches nothing, and writing the full path on app gives the same route. express.json ignores a text/plain body (req.body stays undefined), and sendStatus(201) sends only the text "Created".

*Source: book activity 7.3.5*

##### W7-N16

*mcq · key question (The status code is whatever the route sends; null is not a 404.) · Generated: output prediction*

**Question:** `66901e8c09a55e28d1acc296` is a valid ObjectId, but no song has it. What does `GET /api/songs/66901e8c09a55e28d1acc296` get from this route?

```
router.get("/:id", async function(req, res) {
   try {
      const song = await Song.findById(req.params.id);
      res.json(song);
   }
   catch (ex) {
      res.status(400).send(ex.message);
   }
});
```

- **A.** 404 Not Found
- **B.** 400 with a cast error
- **C.** 200 with the body `null`  (correct)
- **D.** 200 with the body `[]`

**Answer:** C. 200 with the body `null`

**Explanation:** findById resolves to null, and the route sends whatever it got with the default status 200. Nothing in this code ever sends 404.

**Why not the others:**
- A: Only code that checks for null and calls res.sendStatus(404) would do that.
- B: The id is a valid ObjectId, so nothing throws.
- D: findById returns one document or null, never an array.

*Source: book activity 7.4.2*

##### W7-N17

*fill · Generated: output prediction*

**Question:** The GET route builds `{ genre: req.query.genre }` only `if (req.query.genre)`, then sends `await Song.find(query)`; the GET `/:id` route is the one above. The database holds five songs, three of them funk, none rap. What does each request get?

**Parts and answers:**
- `GET /api/songs?genre=rap`: **200 with `[]`  (choices: 404 Not Found, 200 with `[]`, 200 with `null`, 200 with all five songs)**
- `GET /api/songs?Genre=funk`: **200 with all five songs  (choices: 200 with the three funk songs, 200 with `[]`, 200 with all five songs, 400 Bad Request)**
- `GET /api/songs/someid`: **400 with a cast error  (choices: 400 with a cast error, 200 with `null`, 404 Not Found, 500 Internal Server Error)**

**Explanation:** No rap song: find gives an empty array, still 200. Query keys are case-sensitive, so `req.query.genre` is undefined, the filter is skipped and every song comes back. "someid" cannot be cast to an ObjectId, findById throws, and the catch sends 400.

*Source: book activity 7.4.2*

##### W7-N18

*multi · Generated: select all (zero, one or more)*

**Question:** Using this PUT route and the Song schema (popularity: min 1, max 10), which requests get 204? The song Hello exists. Select all that apply.

```
router.put("/:id", async function(req, res) {
   const song = req.body;
   try {
      const result = await Song.updateOne({ _id: req.params.id }, song);
      if (result.matchedCount === 0) {
         res.sendStatus(404);
      }
      else {
         res.sendStatus(204);
      }
   }
   catch (ex) {
      res.status(400).send(ex.message);
   }
});
```

- **A.** PUT to Hello's id with `{ "title": "Hello" }`, its current title  (correct)
- **B.** PUT to a valid id that no song has
- **C.** PUT to `/api/songs/someid`
- **D.** PUT to Hello's id with `{ "title": "Hello There!" }`  (correct)
- **E.** PUT to Hello's id with `{ "popularity": 50 }`  (correct)

**Answer:** A. PUT to Hello's id with `{ "title": "Hello" }`, its current title, D. PUT to Hello's id with `{ "title": "Hello There!" }`, E. PUT to Hello's id with `{ "popularity": 50 }`

**Explanation:** The route only checks matchedCount. Hello is matched whether or not anything changes, so the same title still gets 204. updateOne does not run schema validators by default, so popularity 50 is stored and answered with 204. A missing id gives matchedCount 0 (404); "someid" throws a CastError (400).

*Source: book activity 7.4.3*

##### W7-N19

*mcq · key question (204 for success, 404 when deletedCount is 0.) · Generated: output prediction*

**Question:** The DELETE route sends 404 when `deletedCount === 0`, 204 otherwise, and 400 from its catch. The same request for an existing song is sent twice. What are the two status codes?

- **A.** 204, then 204
- **B.** 204, then 404  (correct)
- **C.** 200, then 404
- **D.** 204, then 400

**Answer:** B. 204, then 404

**Explanation:** The first DELETE removes the song: deletedCount 1, so 204 with no body. The second finds nothing to delete: deletedCount 0, so 404.

**Why not the others:**
- A: The data ends the same after both, but the route looks at deletedCount, which is 0 the second time.
- C: The route sends 204 No Content, not 200.
- D: The id is still a valid ObjectId; nothing throws.

*Source: book activity 7.4.4*

#### 7.4 fetch (book questions)

##### W7-N15

*order · Generated: ordering*

**Question:** Put the steps of loading songs.html in the order they happen.

**Correct order:**
1. The browser renders songs.html with an empty list
2. fetch() sends GET /api/songs
3. The router's GET route calls Song.find(query)
4. res.json() sends the songs as a JSON array
5. response.json() parses the body into an array
6. The for-of loop fills the list with <li> items

**Explanation:** The page comes first, then its script fetches the data; the server reads MongoDB and answers with JSON, which the page parses and turns into list items.

*Source: book activity 7.5.3 (animation steps)*

##### W7-N23

*fill · Generated: near-miss access*

**Question:** Fill in each blank.

```
const r1 = await fetch("/api/songs");
const songs = await r1.json();
console.log(____);   // the first song's artist

const r2 = await fetch("/api/songs/" + id);
const song = await r2.json();
console.log(____);   // this song's popularity
```

**Parts and answers:**
- First blank: **songs[0].artist  (choices: songs.artist, songs[0].artist, songs.artist[0], songs[0]["Artist"])**
- Second blank: **song.popularity  (choices: song[0].popularity, popularity.song, song.popularity, songs.popularity)**

**Explanation:** /api/songs sends an array, so the first song is `songs[0]`. /api/songs/:id sends one object, so its field is read directly.

*Source: book activity 7.5.3*

##### W7-N20

*mcq · Generated: near-miss syntax*

**Question:** The page sends a song to the Music API (which uses `express.json()`) without a Content-Type header. What does the API answer?

```
const response = await fetch("/api/songs", {
   method: "POST",
   body: JSON.stringify({ title: "Hello", artist: "Adele" })
});
```

- **A.** 400 with a validation error: title is required  (correct)
- **B.** 201 with the new song
- **C.** 404 Not Found
- **D.** 201, but the song is stored with no fields

**Answer:** A. 400 with a validation error: title is required

**Explanation:** Without the header the string is sent as text/plain. express.json skips it, so req.body is undefined, Song.create gets no title, and the route's catch sends 400.

**Why not the others:**
- B: The JSON text never reaches req.body.
- C: POST /api/songs has a route; only the body is wrong.
- D: title is required, so nothing is stored at all.

*Source: book activity 7.5.4*

##### W7-N21

*mcq · key question (fetch resolves on 404; response.ok is the check.) · Generated: output prediction*

**Question:** No song has this id, so the Music API answers 404. What is true right after the `await`?

```
const response = await fetch("/api/songs/66901e8c09a55e28d1acc296", {
   method: "DELETE"
});
```

- **A.** fetch has thrown, so the next line never runs
- **B.** `response` is `null`
- **C.** `response.ok` is `false`  (correct)
- **D.** `response.ok` is `true`, since an answer arrived

**Answer:** C. `response.ok` is `false`

**Explanation:** fetch resolves for every HTTP answer. `response.ok` is true only for status 200 to 299, so a 404 gives false.

**Why not the others:**
- A: fetch rejects only when no answer arrives at all, such as a server that is down.
- B: fetch always resolves to a Response object.
- D: ok tells whether the status is in 200 to 299, not whether an answer came.

*Source: book activity 7.5.3*

##### W7-N24

*written · Generated: fix the code*

**Question:** This function should add the song through the Music API, but the API answers 400 every time. Rewrite the fetch call so the song is created.

```
async function addSong(song) {
   const response = await fetch("/api/songs", {
      method: "POST",
      body: song
   });
}
```

**Model answer points:**
- Add the header "Content-Type": "application/json" so express.json parses the body
- Send JSON.stringify(song), not the object itself (an object is sent as the text [object Object])

**Model answer:** ```
const response = await fetch("/api/songs", {
   method: "POST",
   headers: { "Content-Type": "application/json" },
   body: JSON.stringify(song)
});
```

**Explanation:** Running the fixed call against the Music API answers 201 with the new song and its _id.

*Source: book activity 7.5.4*
