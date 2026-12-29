# ch7 Practice keys, verified by running (2026-12-16)

Stack: Node 24.13.0, Mongoose 9.13.6, MongoDB 8 (mongodb-memory-server 12), Express 5.3.0, Node's built-in fetch
(sends a string body without a header as text/plain;charset=UTF-8, like a browser).
Run: `npm install` here, then `node practice-keys.js` (output: keys-out.txt) and `node dbcheck.js`
(every database-view command of widgets.js on the deck's engine and on real MongoDB: 42/42 identical).
node_modules and the MongoDB binary cache were deleted after the run.

| id | what ran | output (key) |
|---|---|---|
| W7-N1 | autos find / findOne `year >= 2013` | 100,200,400 / 100 |
| W7-N2 | shell find 2016; shell findOne 2016; Student.find Nobody; findOne Nobody; findById valid absent | empty cursor; null; []; null; null (keys 1, 3, 4) |
| W7-N3 | $and / one-object range / price twice / $or / year 2013 & price < 15000 | 100,400; 100,400; 100,300,400; 100,200,300; 400 (keys 0, 1) |
| W7-N4 | updateOne price > 10000 $set sold | matched 1 modified 1; sold only on 100 |
| W7-N5 | SuperHero.updateOne origin.year > 1900 $set 1900 | 111 -> 1900, 222 stays 1940 |
| W7-N6 | deleteOne(111); deleteOne({id:111}); deleteOne({_id:111}) not awaited; awaited | ObjectParameterError; deletedCount 0; nothing deleted; deletedCount 1 |
| W7-N26 | deleteOne on three equal birth dates, log deletedCount | 1 |
| W7-N8 | mongoose.model("Dog") collection | dogs |
| W7-N9 | save gpa 5 / name "" / gpa "3.5" / color / no birthDate | ValidationError max; ValidationError required; saved 3.5; saved without color; saved with birthDate (keys 0, 1) |
| W7-N10 | Jack White without birthDate | birthDate is a Date within 5 s of now |
| W7-N11 | chain desc / asc | Dana, Sue / Greg, Sue |
| W7-N12 | findById("abc") in try/catch | CastError: Cast to ObjectId failed |
| W7-N13 | `await` in a non-async callback (`node --check`) | SyntaxError: await is only valid in async functions; keys async, await |
| W7-N14 | which file (structure of the verified Music API: models/song.js schema, server.js app.use("/api/songs"), routes/songs.js handlers) | models/song.js; server.js; routes/songs.js |
| W7-N22 | stage B on Express 5: GET /songs; GET /api/songs; POST text/plain; POST JSON; app.get("/api/songs") version | 404; 200 two songs; req.body undefined, 201 "Created"; 201 body "Created"; same 200 and 404 (keys 0, 1, 2) |
| W7-N16 | GET /api/songs/<valid absent id> | 200 body null |
| W7-N17 | ?genre=rap; ?Genre=funk; GET someid | 200 []; 200 all 5 songs (genre=funk gives 3); 400 Cast to ObjectId failed |
| W7-N18 | PUT same title; valid absent; someid; new title; popularity 50 | 204; 404; 400; 204; 204 stored 50 (keys 0, 3, 4) |
| W7-N19 | DELETE same song twice | 204 empty; 404 Not Found |
| W7-N15 | order of the songs.html load (run in the deck's live panel and with real fetch: GET /api/songs -> Song.find -> res.json -> response.json) | as listed |
| W7-N23 | songs[0].artist / songs.artist / song.popularity | Bruno Mars / undefined / 10 |
| W7-N20 | POST without Content-Type | 400 Song validation failed: title: Path `title` is required. |
| W7-N21 | fetch DELETE valid absent id (and /888 for comparison) | resolves, status 404 ok false (888: 400 ok false; neither throws) |
| W7-N24 | fixed call (header + JSON.stringify) | 201 with _id |
| W7-N25 | SuperHero.updateMany({}, $inc stamina 1) | matched 2 modified 2; 10 and 6 |
| check-fetch-post | text/javascript header; body object (= song.toString(), "[object Object]"); correct; no method with body | 400 title required; 400 "[object Object]" is not valid JSON; 201; TypeError Request with GET/HEAD method cannot have body |
