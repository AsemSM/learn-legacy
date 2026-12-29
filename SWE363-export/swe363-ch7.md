# SWE 363 Web Engineering and Development: Chapter 7, MongoDB and REST APIs

*Part of the full export (swe363-course.md). Exported from the course app; read from the source (04-source, loaded the way tools/build.py loads it).*

How to use this file: it is the full text of an interactive course app, flattened so it can be read without running it. Headings: `##` chapter, `###` section, `####` slide (in deck order). Under each slide, a small italic line gives its position (Chapter N, slide k of n, counted the way the app counts, including the Practice launcher slides) and its stable id (`chapter:slide-id`), so you can point the student back to it; in the app, adding `#ch3-why-frames` (chapter, hyphen, slide id) to the course link opens that slide. Teaching slides give the explanation, then the worked example, what is on the board (tables as Markdown tables, drawn figures as their labels), the steps of step-through slides, a description of the interactive model (the app's own tutor notes: what it shows, its controls and key values), any hint, and the Remember line. Quick checks give the question, lettered options with the correct one marked, the answer, why, why not the others, the hint and the source. The Practice part at the end lists the textbook questions with answers and explanations. Subscripts are written as x_k and powers as x^k. Answers are included: when helping a student, guide before revealing.

## Chapter 7: MongoDB and REST APIs

**Scope:** The slides cover MongoDB documents, collections, BSON, mongosh, _id and ObjectId, find/findOne, query operators, updateOne/updateMany and update operators, deleteOne/deleteMany; Mongoose schemas, models, connect, save/create, validation, find/findOne/findById, query chaining, updating and deleting, project files; RESTful web APIs, verbs and status codes, express.Router, express.json, REST Client, the Music API routes (GET, GET by id, POST, PUT, DELETE) and their status codes, CORS; and fetch GET, POST, response.ok and the update and delete pages.

*Reading: Web Engineering and Development textbook, Chapter 7 (MongoDB and REST APIs) · 49 slides in the deck (9 quick checks), 25 book questions, sections: 0. Start, 1. MongoDB, 2. Mongoose, 3. REST APIs, 4. fetch, 5. Mixed review*

**Key points of the chapter:**
- `find()` returns every match (an empty result when none match); `findOne()` and `findById()` return the first match or `null`; `findById` with a string that is not a valid ObjectId throws a CastError.
- `updateOne` and `deleteOne` touch only the first match, `updateMany` and `deleteMany` all matches; the reply reports `matchedCount` and `modifiedCount`, or `deletedCount`. `$set` sets, `$inc` adds, `$unset` removes, `$rename` renames, `$currentDate` stamps the time.
- A Mongoose schema gives types and rules (required, min/max, default); `mongoose.model("Student", schema)` works on the collection `students`; `save()` with a broken rule throws a ValidationError and stores nothing.
- Database calls take time: the route callback is `async` and each Mongoose call is awaited, inside try/catch in the API.
- REST maps CRUD to verbs: POST creates (201), GET reads (200), PUT updates (204), DELETE deletes (204); REST says a missing song is 404 and an error 400. The id travels in the URL path, the data in a JSON body.
- The status code is whatever the route sends: GET `/:id` answers 200 with `null` for a valid id that is not stored, while PUT and DELETE check `matchedCount` or `deletedCount` to send 404.
- `express.Router()` mounted with `app.use("/api/songs", router)` prefixes its paths; `express.json()` fills `req.body` only for `Content-Type: application/json`.
- fetch: a GET needs only the URL; POST and PUT need `method`, the JSON Content-Type header and `body: JSON.stringify(obj)`. fetch does not throw on 404 or 400, so check `response.ok` (200 to 299).

### 7.0 Start

#### MongoDB and REST APIs: data that stays

*Label: SWE 363 · Chapter 7 · Chapter 7, slide 1 of 49 · title slide · id `ch7:start`*

**The question this chapter answers:** where does a web app keep its data so it survives a restart, how does the Node server read and change that data safely, and how does the page in the browser ask the server for it?

**The plan.** First MongoDB by hand: documents, collections and the shell commands that find, change and delete them. Then Mongoose, which gives the data rules. Then the Music API, a server that only hands out data, and finally the page that calls it with `fetch`.

**After this chapter you can** look at a query, a route or a fetch call and say exactly which documents it touches, which status code comes back, and what the page shows.

#### The data that forgets

*Label: The map · Chapter 7, slide 2 of 49 · teaching slide · id `ch7:forgets`*

Chapter 6 ended with a weather route that sent JSON, but its data was an object literal inside `server.js`. Anything a user adds to such a server lives in memory, and a restart wipes it.

Real apps keep their data in a **database**, the third box of the picture. This chapter fills in the two arrows that were left blank: the server asking the database, and the page asking the server.

Node.js apps can use relational databases too; MongoDB is simply the most popular NoSQL choice with Node, and the one this chapter uses.

**On the board:**

**Browser**the pageHTML, CSS, JavaScript

HTTP request*→**←*HTTP response

**Web server**Node.js + Expresschapter 6

query*→**←*documents

**Database**MongoDBthis chapter

**Remember:** The browser asks the web server; only the web server talks to the database, which keeps the data across restarts.

### 7.1 MongoDB

#### Documents and collections

*Label: MongoDB · Chapter 7, slide 3 of 49 · teaching slide · id `ch7:documents`*

MongoDB stores each data object as a **document**: field/value pairs, written much like JSON. Sue is one document with the fields `name`, `gpa` and `interests`. A value can be a string, a number, an array, or a whole **nested document**, like Sue's `address` with city Dallas and state TX.

Related documents sit together in a **collection**: the students collection holds Sue, Larry and Anne. In the shell, field names need no quotes; string values do, numbers do not.

Inside, MongoDB stores documents as **BSON**, binary JSON with extra types (integer, double, date, boolean, null...). One document may not exceed 16 MB.

**Interactive model (described, since it runs only in the app):** Still picture of the students collection: Sue {name, gpa 3.1, interests [biking, reading], nested address {city Dallas, state TX}} lit as one document, plus Larry and Anne.

**Remember:** A document is field/value pairs (values may be arrays or nested documents); a collection groups related documents; BSON is binary JSON with more types, 16 MB per document.

#### Talking to MongoDB: mongosh

*Label: MongoDB · Chapter 7, slide 4 of 49 · teaching slide · id `ch7:mongosh`*

The `mongosh` command starts the MongoDB Shell and connects to the server on this machine, `mongodb://127.0.0.1:27017`. The prompt shows the current database.

`use mydb` switches to the mydb database, and MongoDB creates it as soon as something is stored there. It selects a *database*, never a collection. Collections appear by themselves: `db.students.insertOne(stu)` stores a document in students, and `db.students.find()` lists them.

A few helpers: `help`, `show dbs` (all databases), `show collections` (only the current database's), `db.autos.help()` for one collection's methods, and `exit`.

**On the board:**

```
$ mongosh
Connecting to: mongodb://127.0.0.1:27017/...
test> use mydb
switched to db mydb
mydb> stu = { _id: 123, name: "Sue", gpa: 3.1 }
{ _id: 123, name: 'Sue', gpa: 3.1 }
mydb> db.students.insertOne(stu)
{ acknowledged: true, insertedId: 123 }
mydb> db.students.find()
[ { _id: 123, name: 'Sue', gpa: 3.1 } ]
mydb> show collections
students
mydb> exit
```

A mongosh session: one database, one collection, one document.

**Remember:** mongosh connects to the local server; use selects (and on first write creates) a database; db.students.insertOne and db.students.find work on one collection.

#### Every document has an _id

*Label: MongoDB · Chapter 7, slide 5 of 49 · teaching slide · id `ch7:ids`*

Every document has an `_id` field, its **primary key**. Give one yourself (`_id: 123`) and MongoDB keeps it. Leave it out and MongoDB assigns an **ObjectId**: 12 bytes, printed as 24 hexadecimal digits.

Pick `insertMany`: Maria, Xiu and Braden get ObjectIds that differ only at the end, because the first 8 digits are a time stamp and they were made in the same second. The reply lists them under the keys '0', '1', '2'.

Then run the `_id: 123` insert a second time. Primary keys cannot repeat, so MongoDB refuses it with an E11000 duplicate key error and stores nothing.

**Interactive model (described, since it runs only in the app):** Database view on students (Sue only): find(); insertMany Maria, Xiu, Braden returns insertedIds 0,1,2 with ObjectIds sharing the first 8 hex digits; insertOne({_id:123, name:"Ebony", gpa:3.2}) keeps 123; the same insert again gives E11000 duplicate key error, nothing stored.

**Remember:** _id is the primary key: your own value is kept, otherwise an ObjectId (12 bytes, 24 hex digits) is assigned; a duplicate _id is refused.

#### Quick check: _id

*Label: Check · _id · Chapter 7, slide 6 of 49 · quick check · id `ch7:check-ids`*

**Question:** Which statement about `_id` is true?

- **A.** An ObjectId is 24 hexadecimal digits long.  (correct)
- **B.** `insertOne({ _id: 123, name: "Ebony" })` stores an ObjectId in `_id`.
- **C.** Two documents in one collection may share an `_id`.
- **D.** An ObjectId is 12 characters long.

**Answer:** A. An ObjectId is 24 hexadecimal digits long.

**Why:** An ObjectId is 12 bytes, which mongosh prints as 24 hexadecimal digits (two digits per byte).

**Why not the others:**
- B: A given _id is kept: this document's _id is 123.
- C: _id is the primary key; a second 123 gets an E11000 duplicate key error.
- D: 12 is the number of bytes, not characters; written out it has 24 hex digits.

**Hint:** Bytes or characters?

*Source: book activity 7.2.5*

#### find or findOne

*Label: MongoDB · Chapter 7, slide 7 of 49 · teaching slide · id `ch7:find-findone`*

Reading comes in a pair, and the difference is the first trap of the chapter. `find(query)` returns **every** document that matches; `find({})` or `find()` returns them all. `findOne(query)` returns only the **first** match.

The query `{ year: { $gte: 2013 } }` matches autos 100, 200 and 400. Switch to `findOne` with the same query: only 100 lights up. Now ask for `$gte: 2016`, which nothing matches. `findOne` answers `null`; `find` gives an **empty result**, not `null` and not an error.

Many references, including the course textbook, say both methods return null when nothing matches; running it shows only findOne does. On an exam, answer from the question's own code.

**Interactive model (described, since it runs only in the app):** Database view on the four autos (100 Ford 2014 13500, 200 Honda 2013 16900, 300 Dodge 2012 10800, 400 Toyota 2013 13400): find year>=2013 gives 100, 200, 400; findOne same gives 100; findOne year>=2016 gives null; find year>=2016 gives an empty result.

**Remember:** find returns all matches (an empty result when none); findOne returns the first match or null.

#### Asking precise questions: query operators

*Label: MongoDB · Chapter 7, slide 8 of 49 · teaching slide · id `ch7:operators`*

A query is an object. `{ make: "Honda" }` means equality; operators say more: `$eq $ne $gt $gte $lt $lte $in $nin` on one field, `$and` and `$or` over whole conditions.

Step through the list and predict each lit set. An array field matches when **any** element matches, so `options: "sunroof"` finds 200. Two fields in one object are an implicit AND. A range on one field belongs in one object, `{ $gte: 13000, $lte: 14000 }`; writing `price` twice keeps only the last key (a JavaScript rule), so 300 sneaks in. Types and case count: `"2013"` and `"ford"` match nothing.

**Interactive model (described, since it runs only in the app):** Database view, autos: options "sunroof" -> 200; year 2013 and price<15000 -> 400; price {$gte 13000, $lte 14000} -> 100, 400; price written twice -> 100, 300, 400 (last key wins); year "2013" and make "ford" -> nothing; $and price<=15000 and options in sunroof/antitheft/moon roof -> 100, 400; $or Honda or year != 2013 -> 100, 200, 300; make $nin Ford, Honda -> 300, 400.

**Remember:** Equality on an array field matches any element; fields in one object are ANDed; one field's range goes in one object; "2013" is not 2013.

#### Quick check: Queries

*Label: Check · Queries · Chapter 7, slide 9 of 49 · quick check · id `ch7:check-operators`*

**Question:** On the four autos, which query finds exactly autos 100 and 400?

- **A.** `find({ price: { $gte: 13000 }, price: { $lte: 14000 } })`
- **B.** `find({ $or: [ { make: "Honda" }, { year: { $ne: 2013 } } ] })`
- **C.** `find({ year: 2013, price: { $lt: 15000 } })`
- **D.** `find({ price: { $gte: 13000, $lte: 14000 } })`  (correct)

**Answer:** D. `find({ price: { $gte: 13000, $lte: 14000 } })`

**Why:** Both conditions sit in one object for the one field: 13500 (100) and 13400 (400) are in the range; 16900 and 10800 are not.

**Why not the others:**
- A: The second price key replaces the first, leaving price <= 14000: 100, 300 and 400.
- B: Honda is 200; year not 2013 adds 100 and 300.
- C: Year 2013 and price under 15000 is only 400.

**Hint:** What happens to a key written twice in one object literal?

*Source: book activity 7.2.6*

#### Changing documents: which autos does updateOne change?

*Label: MongoDB · Chapter 7, slide 10 of 49 · teaching slide · id `ch7:updating`*

Updates come in a pair too. Both take two arguments: a **query** that picks documents (`{}` picks all) and an **update** that says what to change, written with an operator such as `$set`.

The model opens on `find({ price: { $gt: 10000 } })`: all four autos match. The names are the clue, one or many. Guess what `updateOne` does with these four, then run it.

`updateOne` changes only the **first** match, however many match; `updateMany` changes them all. `$set` creates a field that is missing, like `sold`. The reply counts `matchedCount` and `modifiedCount`: setting Dodge to "Dodge" matches 1 and modifies 0. An update with no operator is refused in the shell.

**Interactive model (described, since it runs only in the app):** Database view, autos, guess first: updateOne price>10000 $set sold:true changes only 100 (matched 1, modified 1); updateMany changes all four; $set year 2000, options [] on 100 only; updateOne _id 300 $set make "Dodge" matched 1 modified 0; updateOne without an operator: MongoInvalidArgumentError Update document requires atomic operators.

**Remember:** updateOne changes the first match only, updateMany every match; the reply reports matchedCount and modifiedCount; $set adds a missing field.

#### Update operators

*Label: MongoDB · Chapter 7, slide 11 of 49 · teaching slide · id `ch7:update-operators`*

The update object names an operator, then the fields:

| `$set` | sets a value (adds the field if missing) |
|---|---|
| `$inc` | adds an amount; a negative amount subtracts |
| `$unset` | removes fields (the value "" is ignored) |
| `$rename` | renames a field |
| `$currentDate` | sets a field to the current date and time |

Run each on Sue. `$inc: { gpa: 0.1 }` turns 3.1 into 3.2: it adds, it never sets the field to 0.1. `$currentDate: { birthDate: true }` stores a date, not the word true. The last line shows `updateMany({}, ...)` reaching every document.

**Interactive model (described, since it runs only in the app):** Database view, students with Sue (gpa 3.1, birthDate 2006-11-02): $set gpa 4; $inc gpa 0.1 -> 3.2; $unset gpa and birthDate removes both; $rename name -> firstName; $currentDate birthDate -> current date; $set sold true adds the field; updateMany({}, $inc gpa -0.5) changes all four.

**Remember:** $set sets, $inc adds (negative subtracts), $unset removes, $rename renames, $currentDate stores the current date.

#### Quick check: Updates

*Label: Check · Updates · Chapter 7, slide 12 of 49 · quick check · id `ch7:check-update`*

**Question:** Auto 100 has `price: 13500` and `year: 2014`. What does it hold after this command? ```
db.autos.updateOne({ _id: 100 },
   { $inc: { price: -500, year: 2 } })
```

- **A.** price -500, year 2
- **B.** price 13000, year 2016  (correct)
- **C.** price 14000, year 2012
- **D.** price 13500, year 2014: $inc needs updateMany

**Answer:** B. price 13000, year 2016

**Why:** $inc adds each amount to the current value: 13500 + (-500) = 13000 and 2014 + 2 = 2016.

**Why not the others:**
- A: That would be $set. $inc adds to the stored value.
- C: The signs are swapped: -500 lowers the price, 2 raises the year.
- D: updateOne changes the first match, and only auto 100 matches _id 100.

**Hint:** Add, do not replace.

*Source: book activity 7.2.7*

#### Deleting documents

*Label: MongoDB · Chapter 7, slide 13 of 49 · teaching slide · id `ch7:deleting`*

The last pair: `deleteOne(query)` removes the first match, `deleteMany(query)` removes every match. Both need the query argument, and `{}` matches every document, so `deleteMany({})` empties the collection while `deleteOne({})` removes just one.

The reply is `{ acknowledged: true, deletedCount: n }`. Two students have a gpa under 3.5, Sue and Braden, yet `deleteOne` removes Sue alone and reports `deletedCount: 1`: it stops at the first match. A query that matches nothing is not an error, just `deletedCount: 0`.

**Interactive model (described, since it runs only in the app):** Database view, students Sue 3.1, Maria 4, Xiu 3.8, Braden 2.5: deleteOne gpa<3.5 removes Sue only (deletedCount 1); deleteMany gpa>3.5 removes Maria and Xiu (2); deleteOne({}) removes Sue; deleteMany({}) removes all 4; deleteOne name Nobody gives deletedCount 0.

**Remember:** deleteOne removes the first match, deleteMany all matches; {} matches everything; the reply reports deletedCount.

#### Practice from the book

*Label: Practice · MongoDB · Chapter 7, slide 14 of 49 · practice launcher · id `ch7:practice-s1`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W7-N2, W7-N4.

### 7.2 Mongoose

#### The shell accepts anything

*Label: Mongoose · Chapter 7, slide 15 of 49 · teaching slide · id `ch7:anything-goes`*

The shell stores whatever it is given. A GPA of 7, a student with no name, a misspelt field `nmae` and a GPA of "high": try each, and every one goes in without a word. MongoDB itself does not force a shape on a collection.

From Node, the `mongodb` package works just like the shell. **Mongoose** (`npm install mongoose`) adds two things on top. **Object data mapping**: documents become JavaScript objects with methods. And **schemas**: the shape and rules each document must follow before Mongoose saves it.

Mongoose is optional, and its rules guard only what is saved through Mongoose.

**Interactive model (described, since it runs only in the app):** Database view: the shell inserts gpa 7, a document with no name, and a misspelt field nmae with gpa "high" without any error.

**Remember:** MongoDB stores any document; Mongoose (an optional ODM) adds schemas that check documents saved through it.

#### Schema and model

*Label: Mongoose · Chapter 7, slide 16 of 49 · teaching slide · id `ch7:schema-model`*

`new mongoose.Schema({...})` lists the fields and their types: String, Number, Date, Buffer, Boolean, Mixed, ObjectId and Array (`[ String ]`). Options add rules: `required: true`, `min` and `max`, `default: Date.now`, `enum` for a fixed list of values.

`mongoose.model("Student", studentSchema)` compiles the schema into a **model**, a constructor, so its name is capitalised. The model works on a collection named by the lower-case plural: Student uses **students**, Dog uses dogs, Person uses people. The second argument may also be a plain object of fields, which Mongoose turns into a schema.

`mongoose.connect("mongodb://localhost/mydb")` opens the connection: `mongodb://`, never `http://`.

**On the board:**

```
const mongoose = require("mongoose");
mongoose.connect("mongodb://localhost/mydb");

const studentSchema = new mongoose.Schema({
   name:      { type: String, required: true },
   gpa:       { type: Number, min: 0, max: 4 },
   birthDate: { type: Date, default: Date.now },
   interests: [ String ]
});

const Student = mongoose.model("Student", studentSchema);
```

| Model name | Collection |
|---|---|
| Student | students |
| Dog | dogs |
| Song | songs |
| Person | people |
| SuperHero | superheros |

**Remember:** A schema lists fields, types and rules; mongoose.model("Student", schema) makes the Student constructor for the students collection.

#### Saving Sue Black

*Label: Mongoose · Chapter 7, slide 17 of 49 · teaching slide · id `ch7:saving`*

Here is a whole server that stores one student. Visiting `/create` builds `new Student({...})`, an object in memory, then `await stu.save()` stores it and waits for MongoDB, and only then sends "Saved Sue Black.".

Because of `await`, the callback must be `async`; without it the file does not even start. The logged document shows what Mongoose did: the birth date string became a Date, and the stored copy carries `__v: 0`, the version key. Mongoose gives the object its `_id` when it is made; `save()` stores it.

`Student.create(obj)` does both steps at once, for one document or an array.

**Interactive model (described, since it runs only in the app):** Live server (Mongoose shim) with a 7-step walk-through of the /create route: connect, schema, model, async route, new Student, await save (stored with __v 0), res.send "Saved Sue Black."

**Remember:** new Model({...}) builds a document in memory; await doc.save() stores it (inside an async function); Model.create() does both.

#### When the schema says no

*Label: Mongoose · Chapter 7, slide 18 of 49 · teaching slide · id `ch7:validation`*

Now the rules earn their keep. This copy of the route wraps `save()` in try/catch and sends the error message, and `GET /students` shows what is stored.

Pick each version of the new Student, send `/create`, then `/students`. Without a name, or with `name: ""`, `save()` throws a ValidationError and nothing is stored. A gpa of 5 breaks `max: 4`; "abc" cannot become a Number. Jack White without a birth date is saved with the current date, thanks to the default. A field the schema does not know, `color`, is quietly dropped.

**Interactive model (described, since it runs only in the app):** Live server with GET /create (save in try/catch, 400 + message) and GET /students, a database view, and versions: as written saved; no name or name "" -> Student validation failed: name: Path `name` is required.; gpa 5 -> more than maximum allowed value (4); gpa "abc" -> Cast to Number failed; Jack White without birthDate -> saved with the current date; extra field color -> saved without color.

**Remember:** save() checks the schema first: a missing required field, a value out of range or an uncastable value throws a ValidationError and nothing is stored; a missing field with a default gets the default.

#### Quick check: Validation

*Label: Check · Validation · Chapter 7, slide 19 of 49 · quick check · id `ch7:check-validation`*

**Question:** With the student schema (name required), the route runs `await new Student({ gpa: 2.5, interests: ["chess"] }).save()` inside try/catch. What happens?

- **A.** The student is stored with the name `undefined`.
- **B.** The student is stored without a name field, as in the shell.
- **C.** save() throws a ValidationError and nothing is stored.  (correct)
- **D.** The student is stored and gets an empty name.

**Answer:** C. save() throws a ValidationError and nothing is stored.

**Why:** name is required, so validation fails before anything reaches MongoDB: "Path `name` is required."

**Why not the others:**
- A: Mongoose never invents a value for a required field.
- B: That is what the shell would do; Mongoose checks the schema first.
- D: An empty string would not satisfy required either, and none is invented.

**Hint:** Validation runs before the document is stored.

*Source: book activity 7.1.3*

#### Finding with Mongoose

*Label: Mongoose · Chapter 7, slide 20 of 49 · teaching slide · id `ch7:finding`*

Mongoose has the same pair plus one: `Student.find(cond)` resolves to an **array**, `[]` when nothing matches; `findOne(cond)` to one document or `null`; `findById(id)` to the document with that `_id`, or `null`. So the null check `if (stu === null)` belongs to findOne and findById, never to find.

Send the requests in order. The last one passes `abc`, which is not a valid ObjectId at all: `findById` does not return null but **throws** a CastError, so the catch block answers 400.

Every call is awaited. Forget `await` and you hold a Query object, not documents: its `.length` is undefined.

**Interactive model (described, since it runs only in the app):** Live server, seeded Dana, Sue, Greg, Li, Mara: /find?name=Sue -> array with Sue; /find?name=Nobody -> []; /findOne?name=Nobody -> "No student named Nobody"; /students/<Sue id> -> Sue; /students/66901e8c09a55e28d1acc296 -> null (200); /students/abc -> 400 Cast to ObjectId failed.

**Remember:** find resolves to an array ([] if none); findOne and findById to a document or null; findById with an invalid id throws a CastError.

#### Chaining a query: which two students are kept?

*Label: Mongoose · Chapter 7, slide 21 of 49 · teaching slide · id `ch7:chaining`*

The find methods return a **Query**, and Query methods return the Query again, so they chain into one readable sentence: `where("interests").in([...])` filters, `sort({ birthDate: "desc" })` orders, `limit(2)` keeps the first two, and `exec()` runs it all and resolves to the documents.

Five students: Dana, Sue, Greg, Li and Mara. Guess what the loop prints, then step through. Watch the order of the work: which list does the limit take its two from?

The limit is taken from the **sorted** list, which is why the oldest match, Greg, is the one cut. With `"asc"` the same chain would print Greg, then Sue.

**Interactive model (described, since it runs only in the app):** Step player of find({gpa >= 3}).where("interests").in(["fishing","biking"]).sort({birthDate:"desc"}).limit(2).exec() on Dana 2008, Sue 2006, Greg 1998, Li 2001, Mara 2002: Mara out (gpa), Li out (interests), sorted Dana, Sue, Greg, limit drops Greg; prints Dana, Sue. Guess first. With "asc" it would print Greg, Sue.

**Remember:** Query methods chain: filter (where/in), then sort, then limit, then exec() runs it; limit keeps the first n of the sorted result.

#### Updating and deleting with Mongoose

*Label: Mongoose · Chapter 7, slide 22 of 49 · teaching slide · id `ch7:mongoose-update`*

Two ways to update. Load, change, save: findOne, `stu.gpa += 0.1`, `await stu.save()`. Or one call, `Student.updateOne(cond, update)` (and updateMany), resolving to `matchedCount` and `modifiedCount`. A plain object such as `{ gpa: 9 }` is wrapped in `$set`, so the other fields stay.

Send the requests. Dana now has a gpa of 9, above `max: 4`: schema validators run on `save()`, not on `updateOne` by default. `deleteOne` removes only the first student with a gpa of 3 or more and reports `deletedCount: 1`. Its argument must be an object: `deleteOne({ _id: 111 })`, never `deleteOne(111)`.

**Interactive model (described, since it runs only in the app):** Live server with database view: /raise (Mara 2.6 -> 2.7 via load, change, save), /update (updateOne Dana {gpa: 9} -> matchedCount 1, stored 9 because validators do not run on updates), /delete (deleteOne gpa>=3 -> deletedCount 1, the first match), /students lists names and gpas.

**Remember:** Update by load, change, save, or with updateOne/updateMany (plain objects become $set; validators skipped by default); deleteOne/deleteMany take a filter object.

#### Splitting the project

*Label: Mongoose · Chapter 7, slide 23 of 49 · teaching slide · id `ch7:project`*

Real projects split this code into modules. `db.js` exports a function that connects (not shown in the panel: it only calls `mongoose.connect`). `models/student.js` defines the schema and exports the model; it does not import `db.js`. `server.js` requires both, calls `connectDb()`, adds the middleware and the routes. A new model, say Faculty, gets its own file in `models`.

Try the app: type a name, a gpa, submit, then follow the link. The form sends `POST /create`, the route saves, and `GET /students` builds the list from the collection.

**Interactive model (described, since it runs only in the app):** Live split project (db.js, models/student.js, server.js, public/index.html form POST /create, GET /students list) in the screen.

**Remember:** db.js connects, models/student.js defines and exports one model, server.js requires both and holds the middleware and routes.

#### Quick check: Mongoose

*Label: Check · Mongoose · Chapter 7, slide 24 of 49 · quick check · id `ch7:check-mongoose`*

**Question:** No student is named Nobody. What does `await Student.find({ name: "Nobody" })` resolve to?

- **A.** `null`
- **B.** `[]`  (correct)
- **C.** `undefined`
- **D.** It throws an error.

**Answer:** B. `[]`

**Why:** find always resolves to an array; with no match the array is empty.

**Why not the others:**
- A: null is what findOne and findById give when nothing matches.
- C: The promise resolves to a value; it is never undefined.
- D: A query that matches nothing is not an error.

**Hint:** Which method returns many?

*Source: book activity 7.1.5*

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

#### 7.1 MongoDB (book questions)

##### W7-N1

*fill · Generated: output prediction*

**Question:** The autos collection: 100 Ford Fusion, year 2014, price 13500, options engine start and moon roof; 200 Honda Accord, 2013, 16900, spoiler, alloy wheels, sunroof; 300 Dodge Avenger, 2012, 10800, leather seats; 400 Toyota Corolla, 2013, 13400, antitheft.

Which autos does each command return?

**Parts and answers:**
- `db.autos.find({ year: { $gte: 2013 } })`: **100, 200 and 400  (choices: 100 only, 100, 200 and 400, 200 and 400, 100, 200, 300 and 400)**
- `db.autos.findOne({ year: { $gte: 2013 } })`: **100 only  (choices: 100, 200 and 400, 400 only, 100 only, null)**

**Explanation:** Three autos have a year of 2013 or later. `find` returns all of them; `findOne` returns only the first match in the collection, auto 100.

*Source: book activity 7.2.6*

##### W7-N2

*multi · key question (Which calls give null, which give an empty result: the chapter's most reused trap.) · Generated: select all (zero, one or more)*

**Question:** No document matches the query. Which calls give `null`? Select all that apply.

- **A.** `db.autos.find({ year: { $gte: 2016 } })` in mongosh
- **B.** `db.autos.findOne({ year: { $gte: 2016 } })` in mongosh  (correct)
- **C.** `await Student.find({ name: "Nobody" })`
- **D.** `await Student.findOne({ name: "Nobody" })`  (correct)
- **E.** `await Student.findById("66901e8c09a55e28d1acc296")`, an id no student has  (correct)

**Answer:** B. `db.autos.findOne({ year: { $gte: 2016 } })` in mongosh, D. `await Student.findOne({ name: "Nobody" })`, E. `await Student.findById("66901e8c09a55e28d1acc296")`, an id no student has

**Explanation:** findOne and findById give `null` when nothing matches. find gives an empty result: in mongosh nothing is printed, and in Mongoose it resolves to `[]`.

*Source: book activities 7.2.6 and 7.1.5*

##### W7-N3

*multi · Generated: select all (zero, one or more)*

**Question:** The autos collection: 100 Ford Fusion, year 2014, price 13500, options engine start and moon roof; 200 Honda Accord, 2013, 16900, spoiler, alloy wheels, sunroof; 300 Dodge Avenger, 2012, 10800, leather seats; 400 Toyota Corolla, 2013, 13400, antitheft.

Which queries return exactly autos 100 and 400? Select all that apply.

- **A.** `find({ $and: [ { price: { $lte: 15000 } }, { options: { $in: ["sunroof", "antitheft", "moon roof"] } } ] })`  (correct)
- **B.** `find({ price: { $gte: 13000, $lte: 14000 } })`  (correct)
- **C.** `find({ price: { $gte: 13000 }, price: { $lte: 14000 } })`
- **D.** `find({ $or: [ { make: "Honda" }, { year: { $ne: 2013 } } ] })`
- **E.** `find({ year: 2013, price: { $lt: 15000 } })`

**Answer:** A. `find({ $and: [ { price: { $lte: 15000 } }, { options: { $in: ["sunroof", "antitheft", "moon roof"] } } ] })`, B. `find({ price: { $gte: 13000, $lte: 14000 } })`

**Explanation:** The $and query keeps the autos under 15000 that have one of the options (100 has moon roof, 400 antitheft). The one-object range keeps 13500 and 13400. Writing price twice keeps only the last key, so 300 (10800) also matches. The $or query gives 100, 200, 300; year 2013 under 15000 gives only 400.

*Source: book activity 7.2.6*

##### W7-N4

*mcq · key question (updateOne stops at the first match however many match.) · Generated: output prediction*

**Question:** The autos collection: 100 Ford Fusion, year 2014, price 13500, options engine start and moon roof; 200 Honda Accord, 2013, 16900, spoiler, alloy wheels, sunroof; 300 Dodge Avenger, 2012, 10800, leather seats; 400 Toyota Corolla, 2013, 13400, antitheft.

After this command, which autos have a `sold` field?

```
db.autos.updateOne({ price: { $gt: 10000 } },
   { $set: { sold: true } })
```

- **A.** None: the autos have no `sold` field to set
- **B.** Only auto 100  (correct)
- **C.** All four autos
- **D.** Only auto 200, the most expensive

**Answer:** B. Only auto 100

**Explanation:** All four prices are above 10000, but `updateOne` changes only the first match, auto 100. `$set` creates the missing field. The reply is matchedCount 1, modifiedCount 1.

**Why not the others:**
- A: $set adds a field that does not exist yet.
- C: That is updateMany.
- D: The first match is the first in the collection, not the largest value.

*Source: book activity 7.2.7*

##### W7-N5

*mcq · Generated: output prediction*

**Question:** The superheroes collection: `{ _id: 111, name: "Wonder Woman", stamina: 9, origin: { year: 1941 } }` and `{ _id: 222, name: "Green Lantern", stamina: 5, origin: { year: 1940 } }`.

What does this command change?

```
await SuperHero.updateOne({ "origin.year": { $gt: 1900 } },
   { $set: { "origin.year": 1900 } });
```

- **A.** Wonder Woman's origin year becomes 1900  (correct)
- **B.** Both heroes' origin year becomes 1900
- **C.** No hero changes: origin.year is not a top-level field
- **D.** Green Lantern's origin year becomes 1900

**Answer:** A. Wonder Woman's origin year becomes 1900

**Explanation:** Both origin years are after 1900, and updateOne changes only the first match, Wonder Woman. A dotted path reaches into the nested document.

**Why not the others:**
- B: Only updateMany would change both.
- C: "origin.year" is a valid path into the nested origin document.
- D: Green Lantern matches too, but comes second.

*Source: book activity 7.1.6*

##### W7-N6

*mcq · Generated: near-miss syntax*

**Question:** The superheroes collection: `{ _id: 111, name: "Wonder Woman", stamina: 9, origin: { year: 1941 } }` and `{ _id: 222, name: "Green Lantern", stamina: 5, origin: { year: 1940 } }`.

Which line deletes Wonder Woman?

- **A.** `await SuperHero.deleteOne(111);`
- **B.** `await SuperHero.deleteOne({ id: 111 });`
- **C.** `SuperHero.deleteOne({ _id: 111 });` (no await)
- **D.** `await SuperHero.deleteOne({ _id: 111 });`  (correct)

**Answer:** D. `await SuperHero.deleteOne({ _id: 111 });`

**Explanation:** deleteOne takes a filter object, and the key is `_id`.

**Why not the others:**
- A: A bare number is refused: "Parameter filter to deleteOne() must be an object".
- B: There is no id field in the documents, so nothing is deleted (deletedCount 0).
- C: Without await (or exec) a Mongoose Query is never sent, so nothing is deleted.

*Source: book activity 7.1.6*

##### W7-N26

*mcq · Generated: output prediction*

**Question:** Three students have the birth date 2000-10-05. What does this print?

```
const result = await Student.deleteOne({ birthDate: "2000-10-05" });
console.log(result.deletedCount);
```

- **A.** 3
- **B.** 0
- **C.** 1  (correct)
- **D.** undefined

**Answer:** C. 1

**Explanation:** deleteOne removes only the first match, so one student is gone and deletedCount is 1.

**Why not the others:**
- A: That is deleteMany.
- B: The string is cast to a Date and does match the three students.
- D: The result object always has deletedCount.

*Source: book activity 7.1 (deleteOne, three equal birth dates)*

#### 7.2 Mongoose (book questions)

##### W7-N8

*mcq · Generated: near-miss names*

**Question:** Which collection does this model store its documents in?

```
const Dog = mongoose.model("Dog", dogSchema);
```

- **A.** Dog
- **B.** dogSchema
- **C.** dog
- **D.** dogs  (correct)

**Answer:** D. dogs

**Explanation:** Mongoose uses the lower-case plural of the model name: Dog becomes dogs (Student becomes students, Person becomes people).

**Why not the others:**
- A: The model name is singular and capitalised; the collection is not.
- B: The schema variable name plays no part.
- C: The name is lower-cased and also made plural.

*Source: book activity 7.1.2*

##### W7-N9

*multi · key question (save() checks the schema: which values break it and which pass.) · Generated: select all (zero, one or more)*

**Question:** The schema is `name: { type: String, required: true }`, `gpa: { type: Number, min: 0, max: 4 }`, `birthDate: { type: Date, default: Date.now }`. Which of these `await new Student({...}).save()` calls throw a ValidationError? Select all that apply.

- **A.** `{ name: "Ali", gpa: 5 }`  (correct)
- **B.** `{ name: "", gpa: 3 }`  (correct)
- **C.** `{ name: "Ali", gpa: "3.5" }`
- **D.** `{ name: "Ali", gpa: 3, color: "red" }`
- **E.** `{ name: "Ali", gpa: 3 }` with no birthDate

**Answer:** A. `{ name: "Ali", gpa: 5 }`, B. `{ name: "", gpa: 3 }`

**Explanation:** 5 is above max 4, and an empty string does not satisfy required. "3.5" is cast to the number 3.5 and saved; an unknown field like color is silently dropped; a missing birthDate gets the default.

*Source: book activities 7.1.2 and 7.1.3*

##### W7-N10

*mcq · Generated: output prediction*

**Question:** With the same schema, Jack White is saved with no birth date. What is stored in `birthDate`?

```
const jack = new Student({ name: "Jack White", gpa: 2.5 });
await jack.save();
```

- **A.** Nothing: the field is left out
- **B.** `null`
- **C.** The date and time of the save  (correct)
- **D.** The text "Date.now"

**Answer:** C. The date and time of the save

**Explanation:** `default: Date.now` passes the function, so Mongoose calls it and stores the current date and time.

**Why not the others:**
- A: A default fills a missing field.
- B: null is stored only when null is given explicitly.
- D: Date.now is a function reference, not a string.

*Source: book activity 7.1.2*

##### W7-N11

*mcq · Generated: output prediction*

**Question:** Students: Dana (gpa 3.3, born 2008, gardening and biking), Sue (3.1, 2006, biking and reading), Greg (3.2, 1998, fishing and tennis), Li (4.0, 2001, rock climbing), Mara (2.6, 2002, dancing and coding). What does the loop print?

```
const students = await Student.find({ gpa: { $gte: 3 } })
   .where("interests").in(["fishing", "biking"])
   .sort({ "birthDate": "asc" })
   .limit(2)
   .exec();
students.forEach(stu => console.log(stu.name));
```

- **A.** Dana, Sue
- **B.** Greg, Sue  (correct)
- **C.** Greg, Li
- **D.** Greg, Sue, Dana

**Answer:** B. Greg, Sue

**Explanation:** The filters keep Dana, Sue and Greg. Ascending birth date puts the oldest first: Greg (1998), Sue (2006), Dana (2008). The limit keeps the first two.

**Why not the others:**
- A: That is the order for "desc".
- C: Li has neither fishing nor biking, so where().in() drops Li.
- D: That forgets limit(2): only the first two of the sorted list are kept.

*Source: book activity 7.1.4*

##### W7-N12

*mcq · Generated: output prediction*

**Question:** What happens here?

```
try {
   const stu = await Student.findById("abc");
   console.log(stu);
}
catch (err) {
   console.log(err.name);
}
```

- **A.** It prints `CastError`  (correct)
- **B.** It prints `null`
- **C.** It prints `[]`
- **D.** It prints `ValidationError`

**Answer:** A. It prints `CastError`

**Explanation:** "abc" is not a valid ObjectId, so findById cannot even build the query: it throws a CastError, which the catch prints.

**Why not the others:**
- B: null comes back for a VALID id that no student has.
- C: findById never returns an array.
- D: ValidationError comes from save() checking a schema rule.

*Source: book section on finding (findById)*

##### W7-N13

*fill · key question (A database call is awaited inside an async callback.) · Generated: near-miss syntax*

**Question:** Complete the route so it stores the student before answering.

```
app.get("/create", ____ function(req, res) {
   const stu = new Student({ name: "Sue Black", gpa: 3.1 });
   ____ stu.save();
   res.send(`Saved ${stu.name}.`);
});
```

**Parts and answers:**
- Before function: **async  (choices: await, async, return, new)**
- Before stu.save(): **await  (choices: async, return, await, new)**

**Explanation:** `await` waits for MongoDB to store the document, and it is only allowed inside an `async` function. Without async the file does not even load: "await is only valid in async functions".

*Source: book activity 7.1.3*

##### W7-N25

*written · Generated: write the code*

**Question:** The superheroes collection: `{ _id: 111, name: "Wonder Woman", stamina: 9, origin: { year: 1941 } }` and `{ _id: 222, name: "Green Lantern", stamina: 5, origin: { year: 1940 } }`.

Write one awaited Mongoose call that adds 1 to the stamina of every hero.

**Model answer points:**
- updateMany with the empty filter {} reaches every hero (updateOne would change only Wonder Woman)
- $inc adds 1; $set: { stamina: 1 } would set both to 1

**Model answer:** ```
await SuperHero.updateMany({}, { $inc: { stamina: 1 } });
```

**Explanation:** Running it gives matchedCount 2 and modifiedCount 2: Wonder Woman 10, Green Lantern 6.

*Source: book activity 7.1.6*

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
