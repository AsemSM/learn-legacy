/* SWE 363 Chapter 7: MongoDB and REST APIs. Slides and LESSON. Spine: ch7/STORY.md (MongoDB first, then Mongoose,
   then the Music API and the pages that call it). Slide ids are stable; never rename them. Models live in widgets.js. */
var LESSON={name:"MongoDB and REST APIs",
  sections:['Start','MongoDB','Mongoose','REST APIs','fetch','Mixed review'],
  keyPoints:[
   '<code>find()</code> returns every match (an empty result when none match); <code>findOne()</code> and <code>findById()</code> return the first match or <code>null</code>; <code>findById</code> with a string that is not a valid ObjectId throws a CastError.',
   '<code>updateOne</code> and <code>deleteOne</code> touch only the first match, <code>updateMany</code> and <code>deleteMany</code> all matches; the reply reports <code>matchedCount</code> and <code>modifiedCount</code>, or <code>deletedCount</code>. <code>$set</code> sets, <code>$inc</code> adds, <code>$unset</code> removes, <code>$rename</code> renames, <code>$currentDate</code> stamps the time.',
   'A Mongoose schema gives types and rules (required, min/max, default); <code>mongoose.model("Student", schema)</code> works on the collection <code>students</code>; <code>save()</code> with a broken rule throws a ValidationError and stores nothing.',
   'Database calls take time: the route callback is <code>async</code> and each Mongoose call is awaited, inside try/catch in the API.',
   'REST maps CRUD to verbs: POST creates (201), GET reads (200), PUT updates (204), DELETE deletes (204); REST says a missing song is 404 and an error 400. The id travels in the URL path, the data in a JSON body.',
   'The status code is whatever the route sends: GET <code>/:id</code> answers 200 with <code>null</code> for a valid id that is not stored, while PUT and DELETE check <code>matchedCount</code> or <code>deletedCount</code> to send 404.',
   '<code>express.Router()</code> mounted with <code>app.use("/api/songs", router)</code> prefixes its paths; <code>express.json()</code> fills <code>req.body</code> only for <code>Content-Type: application/json</code>.',
   'fetch: a GET needs only the URL; POST and PUT need <code>method</code>, the JSON Content-Type header and <code>body: JSON.stringify(obj)</code>. fetch does not throw on 404 or 400, so check <code>response.ok</code> (200 to 299).'],
  reading:'Web Engineering and Development textbook, Chapter 7 (MongoDB and REST APIs)'};

function ch7_cesc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function ch7_pre(lines,hl){return '<pre class="code">'+lines.map(function(l,k){l=ch7_cesc(l);return hl&&hl.indexOf(k+1)>=0?'<span class="hl">'+l+'</span>':l+'\n'}).join('').replace(/\n$/,'')+'</pre>'}
function ch7_term(lines){return '<pre class="code ch7-term" data-lang="plain">'+ch7_cesc(lines.join('\n'))+'</pre>'}
function ch7_ccap(t){return '<p class="muted ch7-cap">'+t+'</p>'}
/* the three-box map from chapter 6, now with the database (and, at the end, the fetch loop) */
function ch7_journey(full){
  return '<div class="ch7-jm" role="img" aria-label="Browser, web server and database, connected by HTTP requests and database queries">'+
   '<div class="ch7-jb'+(full?' lit':'')+'"><b>Browser</b><span>'+(full?'songs.html':'the page')+'</span><small>'+(full?'fetch("/api/songs")':'HTML, CSS, JavaScript')+'</small></div>'+
   '<div class="ch7-ja'+(full?' lit':'')+'"><span>'+(full?'GET /api/songs':'HTTP request')+'</span><i aria-hidden="true">&#8594;</i><i aria-hidden="true">&#8592;</i><span>'+(full?'200, JSON array':'HTTP response')+'</span></div>'+
   '<div class="ch7-jb'+(full?' lit':'')+'"><b>Web server</b><span>Node.js + Express</span><small>'+(full?'router, Mongoose':'chapter 6')+'</small></div>'+
   '<div class="ch7-ja lit"><span>'+(full?'Song.find(query)':'query')+'</span><i aria-hidden="true">&#8594;</i><i aria-hidden="true">&#8592;</i><span>documents</span></div>'+
   '<div class="ch7-jb db lit"><b>Database</b><span>MongoDB</span><small>'+(full?'musicdb: songs':'this chapter')+'</small></div></div>'}
var ch7_STATUS='<table class="plain ch7-tab"><tr><th>Request</th><th>Mongoose gives</th><th>Route sends</th></tr>'+
  '<tr><td>GET /api/songs</td><td>array (maybe <code>[]</code>)</td><td>200 + JSON array</td></tr>'+
  '<tr><td>GET /api/songs/<i>real id</i></td><td>the document</td><td>200 + the song</td></tr>'+
  '<tr><td>GET /api/songs/<i>valid id, not stored</i></td><td><code>null</code></td><td>200 + <code>null</code> (what REST says: 404; this route sends 200 with null, because it never checks)</td></tr>'+
  '<tr><td>GET /api/songs/someid</td><td>throws CastError</td><td>400 + message</td></tr>'+
  '<tr><td>POST /api/songs</td><td>new document</td><td>201 + the song</td></tr>'+
  '<tr><td>POST without a title</td><td>throws ValidationError</td><td>400 + message</td></tr>'+
  '<tr><td>PUT /api/songs/<i>id</i></td><td>matchedCount 1</td><td>204, no body</td></tr>'+
  '<tr><td>PUT, id not stored</td><td>matchedCount 0</td><td>404 Not Found</td></tr>'+
  '<tr><td>DELETE /api/songs/<i>id</i></td><td>deletedCount 1</td><td>204, no body</td></tr>'+
  '<tr><td>DELETE, id not stored</td><td>deletedCount 0</td><td>404 Not Found</td></tr></table>';

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 363 · Chapter 7',h:'MongoDB and REST APIs: data that stays',hero:true,
 idea:'<p><b>The question this chapter answers:</b> where does a web app keep its data so it survives a restart, how does the Node server read and change that data safely, and how does the page in the browser ask the server for it?</p>'+
  '<p><b>The plan.</b> First MongoDB by hand: documents, collections and the shell commands that find, change and delete them. Then Mongoose, which gives the data rules. Then the Music API, a server that only hands out data, and finally the page that calls it with <code>fetch</code>.</p>'+
  '<p><b>After this chapter you can</b> look at a query, a route or a fetch call and say exactly which documents it touches, which status code comes back, and what the page shows.</p>'},

{id:'forgets',s:0,t:'The map',h:'The data that forgets',
 idea:'<p>Chapter 6 ended with a weather route that sent JSON, but its data was an object literal inside <code>server.js</code>. Anything a user adds to such a server lives in memory, and a restart wipes it.</p>'+
  '<p>Real apps keep their data in a <b>database</b>, the third box of the picture. This chapter fills in the two arrows that were left blank: the server asking the database, and the page asking the server.</p>'+
  '<p>Node.js apps can use relational databases too; MongoDB is simply the most popular NoSQL choice with Node, and the one this chapter uses.</p>',
 b:ch7_journey(false),
 key:'The browser asks the web server; only the web server talks to the database, which keeps the data across restarts.'},

/* ===================== 1 MongoDB ===================== */
{id:'documents',s:1,t:'MongoDB',h:'Documents and collections',
 idea:'<p>MongoDB stores each data object as a <b>document</b>: field/value pairs, written much like JSON. Sue is one document with the fields <code>name</code>, <code>gpa</code> and <code>interests</code>. A value can be a string, a number, an array, or a whole <b>nested document</b>, like Sue\'s <code>address</code> with city Dallas and state TX.</p>'+
  '<p>Related documents sit together in a <b>collection</b>: the students collection holds Sue, Larry and Anne. In the shell, field names need no quotes; string values do, numbers do not.</p>'+
  '<p>Inside, MongoDB stores documents as <b>BSON</b>, binary JSON with extra types (integer, double, date, boolean, null...). One document may not exceed 16 MB.</p>',
 b:'<div id="ch7-docs"></div>',after:'ch7_docs',
 key:'A document is field/value pairs (values may be arrays or nested documents); a collection groups related documents; BSON is binary JSON with more types, 16 MB per document.'},

{id:'mongosh',s:1,t:'MongoDB',h:'Talking to MongoDB: mongosh',
 idea:'<p>The <code>mongosh</code> command starts the MongoDB Shell and connects to the server on this machine, <code>mongodb://127.0.0.1:27017</code>. The prompt shows the current database.</p>'+
  '<p><code>use mydb</code> switches to the mydb database, and MongoDB creates it as soon as something is stored there. It selects a <i>database</i>, never a collection. Collections appear by themselves: <code>db.students.insertOne(stu)</code> stores a document in students, and <code>db.students.find()</code> lists them.</p>'+
  '<p>A few helpers: <code>help</code>, <code>show dbs</code> (all databases), <code>show collections</code> (only the current database\'s), <code>db.autos.help()</code> for one collection\'s methods, and <code>exit</code>.</p>',
 b:ch7_term(['$ mongosh','Connecting to: mongodb://127.0.0.1:27017/...','test> use mydb','switched to db mydb','mydb> stu = { _id: 123, name: "Sue", gpa: 3.1 }','{ _id: 123, name: \'Sue\', gpa: 3.1 }','mydb> db.students.insertOne(stu)','{ acknowledged: true, insertedId: 123 }','mydb> db.students.find()','[ { _id: 123, name: \'Sue\', gpa: 3.1 } ]','mydb> show collections','students','mydb> exit'])+
  ch7_ccap('A mongosh session: one database, one collection, one document.'),
 key:'mongosh connects to the local server; use selects (and on first write creates) a database; db.students.insertOne and db.students.find work on one collection.'},

{id:'ids',s:1,t:'MongoDB',h:'Every document has an _id',
 idea:'<p>Every document has an <code>_id</code> field, its <b>primary key</b>. Give one yourself (<code>_id: 123</code>) and MongoDB keeps it. Leave it out and MongoDB assigns an <b>ObjectId</b>: 12 bytes, printed as 24 hexadecimal digits.</p>'+
  '<p>Pick <code>insertMany</code>: Maria, Xiu and Braden get ObjectIds that differ only at the end, because the first 8 digits are a time stamp and they were made in the same second. The reply lists them under the keys \'0\', \'1\', \'2\'.</p>'+
  '<p>Then run the <code>_id: 123</code> insert a second time. Primary keys cannot repeat, so MongoDB refuses it with an E11000 duplicate key error and stores nothing.</p>',
 b:'<div id="ch7-ids"></div>',after:'ch7_ids',
 key:'_id is the primary key: your own value is kept, otherwise an ObjectId (12 bytes, 24 hex digits) is assigned; a duplicate _id is refused.'},

{id:'check-ids',s:1,t:'Check · _id',h:'Which statement is true?',
 q:'Which statement about <code>_id</code> is true?',
 o:['An ObjectId is 24 hexadecimal digits long.','<code>insertOne({ _id: 123, name: "Ebony" })</code> stores an ObjectId in <code>_id</code>.','Two documents in one collection may share an <code>_id</code>.','An ObjectId is 12 characters long.'],a:0,
 why:'An ObjectId is 12 bytes, which mongosh prints as 24 hexadecimal digits (two digits per byte).',
 miss:{1:{why:'That expects MongoDB to replace a given _id with an ObjectId. A value you supply is kept.',tag:'id-replaced'},2:{why:'That treats _id like an ordinary field. It is the primary key, so it must be unique.',tag:'id-not-unique'},3:{why:'That counts bytes as characters. Written out, each byte takes two hex digits.',tag:'objectid-length'}},
 whyNot:{1:'A given _id is kept: this document\'s _id is 123.',2:'_id is the primary key; a second 123 gets an E11000 duplicate key error.',3:'12 is the number of bytes, not characters; written out it has 24 hex digits.'},
 hint:'Bytes or characters?',src:'book activity 7.2.5'},

{id:'find-findone',s:1,t:'MongoDB',h:'find or findOne',
 idea:'<p>Reading comes in a pair, and the difference is the first trap of the chapter. <code>find(query)</code> returns <b>every</b> document that matches; <code>find({})</code> or <code>find()</code> returns them all. <code>findOne(query)</code> returns only the <b>first</b> match.</p>'+
  '<p>The query <code>{ year: { $gte: 2013 } }</code> matches autos 100, 200 and 400. Switch to <code>findOne</code> with the same query: only 100 lights up. Now ask for <code>$gte: 2016</code>, which nothing matches. <code>findOne</code> answers <code>null</code>; <code>find</code> gives an <b>empty result</b>, not <code>null</code> and not an error.</p>'+
  '<p class="muted">Many references, including the course textbook, say both methods return null when nothing matches; running it shows only findOne does. On an exam, answer from the question\'s own code.</p>',
 b:'<div id="ch7-find"></div>',after:'ch7_find',
 key:'find returns all matches (an empty result when none); findOne returns the first match or null.'},

{id:'operators',s:1,t:'MongoDB',h:'Asking precise questions: query operators',
 idea:'<p>A query is an object. <code>{ make: "Honda" }</code> means equality; operators say more: <code>$eq $ne $gt $gte $lt $lte $in $nin</code> on one field, <code>$and</code> and <code>$or</code> over whole conditions.</p>'+
  '<p>Step through the list and predict each lit set. An array field matches when <b>any</b> element matches, so <code>options: "sunroof"</code> finds 200. Two fields in one object are an implicit AND. A range on one field belongs in one object, <code>{ $gte: 13000, $lte: 14000 }</code>; writing <code>price</code> twice keeps only the last key (a JavaScript rule), so 300 sneaks in. Types and case count: <code>"2013"</code> and <code>"ford"</code> match nothing.</p>',
 b:'<div id="ch7-query"></div>',after:'ch7_query',
 key:'Equality on an array field matches any element; fields in one object are ANDed; one field\'s range goes in one object; "2013" is not 2013.'},

{id:'check-operators',s:1,t:'Check · Queries',h:'Only 100 and 400',
 q:'On the four autos, which query finds exactly autos 100 and 400?',
 o:['<code>find({ price: { $gte: 13000 }, price: { $lte: 14000 } })</code>','<code>find({ $or: [ { make: "Honda" }, { year: { $ne: 2013 } } ] })</code>','<code>find({ year: 2013, price: { $lt: 15000 } })</code>','<code>find({ price: { $gte: 13000, $lte: 14000 } })</code>'],a:3,
 why:'Both conditions sit in one object for the one field: 13500 (100) and 13400 (400) are in the range; 16900 and 10800 are not.',
 miss:{0:{why:'That expects two price keys to combine. In one object the second key replaces the first.',tag:'duplicate-key-query'},1:{why:'That reads $or as narrowing the result. Each branch adds documents.',tag:'or-narrows'},2:{why:'That checks only one of the two autos. Year and price must both hold for each one.',tag:'and-per-document'}},
 whyNot:{0:'The second price key replaces the first, leaving price <= 14000: 100, 300 and 400.',1:'Honda is 200; year not 2013 adds 100 and 300.',2:'Year 2013 and price under 15000 is only 400.'},
 hint:'What happens to a key written twice in one object literal?',src:'book activity 7.2.6'},

{id:'updating',s:1,t:'MongoDB',h:'Changing documents: which autos does updateOne change?',
 idea:'<p>Updates come in a pair too. Both take two arguments: a <b>query</b> that picks documents (<code>{}</code> picks all) and an <b>update</b> that says what to change, written with an operator such as <code>$set</code>.</p>'+
  '<p>The model opens on <code>find({ price: { $gt: 10000 } })</code>: all four autos match. The names are the clue, one or many. Guess what <code>updateOne</code> does with these four, then run it.</p>'+
  '<div class="ch7-after after-guess"><p><code>updateOne</code> changes only the <b>first</b> match, however many match; <code>updateMany</code> changes them all. <code>$set</code> creates a field that is missing, like <code>sold</code>. The reply counts <code>matchedCount</code> and <code>modifiedCount</code>: setting Dodge to "Dodge" matches 1 and modifies 0. An update with no operator is refused in the shell.</p></div>',
 b:'<div id="ch7-update"></div>',after:'ch7_update',
 key:'updateOne changes the first match only, updateMany every match; the reply reports matchedCount and modifiedCount; $set adds a missing field.'},

{id:'update-operators',s:1,t:'MongoDB',h:'Update operators',
 idea:'<p>The update object names an operator, then the fields:</p>'+
  '<table class="plain ch7-tab"><tr><td><code>$set</code></td><td>sets a value (adds the field if missing)</td></tr><tr><td><code>$inc</code></td><td>adds an amount; a negative amount subtracts</td></tr><tr><td><code>$unset</code></td><td>removes fields (the value "" is ignored)</td></tr><tr><td><code>$rename</code></td><td>renames a field</td></tr><tr><td><code>$currentDate</code></td><td>sets a field to the current date and time</td></tr></table>'+
  '<p>Run each on Sue. <code>$inc: { gpa: 0.1 }</code> turns 3.1 into 3.2: it adds, it never sets the field to 0.1. <code>$currentDate: { birthDate: true }</code> stores a date, not the word true. The last line shows <code>updateMany({}, ...)</code> reaching every document.</p>',
 b:'<div id="ch7-ops"></div>',after:'ch7_ops',
 key:'$set sets, $inc adds (negative subtracts), $unset removes, $rename renames, $currentDate stores the current date.'},

{id:'check-update',s:1,t:'Check · Updates',h:'Auto 100 after $inc',
 q:'Auto 100 has <code>price: 13500</code> and <code>year: 2014</code>. What does it hold after this command?<pre class="code">db.autos.updateOne({ _id: 100 },\n   { $inc: { price: -500, year: 2 } })</pre>',
 o:['price -500, year 2','price 13000, year 2016','price 14000, year 2012','price 13500, year 2014: $inc needs updateMany'],a:1,
 why:'$inc adds each amount to the current value: 13500 + (-500) = 13000 and 2014 + 2 = 2016.',
 miss:{0:{why:'That reads $inc as $set. $inc adds to the stored value.',tag:'inc-as-set'},2:{why:'That swaps the signs. A negative amount lowers the value.',tag:'inc-sign'},3:{why:'That expects updateOne to refuse an operator. It changes the first match with any update operator.',tag:'inc-needs-many'}},
 whyNot:{0:'That would be $set. $inc adds to the stored value.',2:'The signs are swapped: -500 lowers the price, 2 raises the year.',3:'updateOne changes the first match, and only auto 100 matches _id 100.'},
 hint:'Add, do not replace.',src:'book activity 7.2.7'},

{id:'deleting',s:1,t:'MongoDB',h:'Deleting documents',
 idea:'<p>The last pair: <code>deleteOne(query)</code> removes the first match, <code>deleteMany(query)</code> removes every match. Both need the query argument, and <code>{}</code> matches every document, so <code>deleteMany({})</code> empties the collection while <code>deleteOne({})</code> removes just one.</p>'+
  '<p>The reply is <code>{ acknowledged: true, deletedCount: n }</code>. Two students have a gpa under 3.5, Sue and Braden, yet <code>deleteOne</code> removes Sue alone and reports <code>deletedCount: 1</code>: it stops at the first match. A query that matches nothing is not an error, just <code>deletedCount: 0</code>.</p>',
 b:'<div id="ch7-del"></div>',after:'ch7_del',
 key:'deleteOne removes the first match, deleteMany all matches; {} matches everything; the reply reports deletedCount.'},

/* ===================== 2 Mongoose ===================== */
{id:'anything-goes',s:2,t:'Mongoose',h:'The shell accepts anything',
 idea:'<p>The shell stores whatever it is given. A GPA of 7, a student with no name, a misspelt field <code>nmae</code> and a GPA of "high": try each, and every one goes in without a word. MongoDB itself does not force a shape on a collection.</p>'+
  '<p>From Node, the <code>mongodb</code> package works just like the shell. <b>Mongoose</b> (<code>npm install mongoose</code>) adds two things on top. <b>Object data mapping</b>: documents become JavaScript objects with methods. And <b>schemas</b>: the shape and rules each document must follow before Mongoose saves it.</p>'+
  '<p>Mongoose is optional, and its rules guard only what is saved through Mongoose.</p>',
 b:'<div id="ch7-any"></div>',after:'ch7_any',
 key:'MongoDB stores any document; Mongoose (an optional ODM) adds schemas that check documents saved through it.'},

{id:'schema-model',s:2,t:'Mongoose',h:'Schema and model',
 idea:'<p><code>new mongoose.Schema({...})</code> lists the fields and their types: String, Number, Date, Buffer, Boolean, Mixed, ObjectId and Array (<code>[ String ]</code>). Options add rules: <code>required: true</code>, <code>min</code> and <code>max</code>, <code>default: Date.now</code>, <code>enum</code> for a fixed list of values.</p>'+
  '<p><code>mongoose.model("Student", studentSchema)</code> compiles the schema into a <b>model</b>, a constructor, so its name is capitalised. The model works on a collection named by the lower-case plural: Student uses <b>students</b>, Dog uses dogs, Person uses people. The second argument may also be a plain object of fields, which Mongoose turns into a schema.</p>'+
  '<p><code>mongoose.connect("mongodb://localhost/mydb")</code> opens the connection: <code>mongodb://</code>, never <code>http://</code>.</p>',
 b:ch7_pre(['const mongoose = require("mongoose");','mongoose.connect("mongodb://localhost/mydb");','','const studentSchema = new mongoose.Schema({','   name:      { type: String, required: true },','   gpa:       { type: Number, min: 0, max: 4 },','   birthDate: { type: Date, default: Date.now },','   interests: [ String ]','});','','const Student = mongoose.model("Student", studentSchema);'],[11])+
  '<table class="plain ch7-tab"><tr><th>Model name</th><th>Collection</th></tr><tr><td>Student</td><td>students</td></tr><tr><td>Dog</td><td>dogs</td></tr><tr><td>Song</td><td>songs</td></tr><tr><td>Person</td><td>people</td></tr><tr><td>SuperHero</td><td>superheros</td></tr></table>',
 key:'A schema lists fields, types and rules; mongoose.model("Student", schema) makes the Student constructor for the students collection.'},

{id:'saving',s:2,t:'Mongoose',h:'Saving Sue Black',
 idea:'<p>Here is a whole server that stores one student. Visiting <code>/create</code> builds <span data-wl="lines:15-20"><code>new Student({...})</code></span>, an object in memory, then <span data-wl="line:21"><code>await stu.save()</code></span> stores it and waits for MongoDB, and only then <span data-wl="line:23">sends "Saved Sue Black."</span>.</p>'+
  '<p>Because of <code>await</code>, the callback must be <span data-wl="line:14"><code>async</code></span>; without it the file does not even start. The logged document shows what Mongoose did: the birth date string became a Date, and the stored copy carries <code>__v: 0</code>, the version key. Mongoose gives the object its <code>_id</code> when it is made; <code>save()</code> stores it.</p>'+
  '<p><code>Student.create(obj)</code> does both steps at once, for one document or an array.</p>',
 b:'<div id="ch7-create"></div>',after:'ch7_create',
 key:'new Model({...}) builds a document in memory; await doc.save() stores it (inside an async function); Model.create() does both.'},

{id:'validation',s:2,t:'Mongoose',h:'When the schema says no',
 idea:'<p>Now the rules earn their keep. This copy of the route wraps <span data-wl="line:22"><code>save()</code></span> in try/catch and sends the error message, and <code>GET /students</code> shows what is stored.</p>'+
  '<p>Pick each version of the new Student, send <code>/create</code>, then <code>/students</code>. Without a name, or with <code>name: ""</code>, <code>save()</code> throws a ValidationError and nothing is stored. A gpa of 5 breaks <code>max: 4</code>; "abc" cannot become a Number. Jack White without a birth date is saved with the current date, thanks to the default. A field the schema does not know, <code>color</code>, is quietly dropped.</p>',
 b:'<div id="ch7-valid"></div>',after:'ch7_valid',
 key:'save() checks the schema first: a missing required field, a value out of range or an uncastable value throws a ValidationError and nothing is stored; a missing field with a default gets the default.'},

{id:'check-validation',s:2,t:'Check · Validation',h:'A student without a name',
 q:'With the student schema (name required), the route runs <code>await new Student({ gpa: 2.5, interests: ["chess"] }).save()</code> inside try/catch. What happens?',
 o:['The student is stored with the name <code>undefined</code>.','The student is stored without a name field, as in the shell.','save() throws a ValidationError and nothing is stored.','The student is stored and gets an empty name.'],a:2,
 why:'name is required, so validation fails before anything reaches MongoDB: "Path `name` is required."',
 miss:{0:{why:'That expects Mongoose to fill in a required field. It never invents a value.',tag:'required-filled'},1:{why:'That expects Mongoose to store whatever it gets, like the shell. It checks the schema first.',tag:'mongoose-like-shell'},3:{why:'That expects a missing string to become "". Nothing is invented for a required field.',tag:'required-filled'}},
 whyNot:{0:'Mongoose never invents a value for a required field.',1:'That is what the shell would do; Mongoose checks the schema first.',3:'An empty string would not satisfy required either, and none is invented.'},
 hint:'Validation runs before the document is stored.',src:'book activity 7.1.3'},

{id:'finding',s:2,t:'Mongoose',h:'Finding with Mongoose',
 idea:'<p>Mongoose has the same pair plus one: <span data-wl="line:8"><code>Student.find(cond)</code></span> resolves to an <b>array</b>, <code>[]</code> when nothing matches; <span data-wl="line:13"><code>findOne(cond)</code></span> to one document or <code>null</code>; <span data-wl="line:24"><code>findById(id)</code></span> to the document with that <code>_id</code>, or <code>null</code>. So the null check <span data-wl="line:14"><code>if (stu === null)</code></span> belongs to findOne and findById, never to find.</p>'+
  '<p>Send the requests in order. The last one passes <code>abc</code>, which is not a valid ObjectId at all: <code>findById</code> does not return null but <b>throws</b> a CastError, so the catch block answers 400.</p>'+
  '<p>Every call is awaited. Forget <code>await</code> and you hold a Query object, not documents: its <code>.length</code> is undefined.</p>',
 b:'<div id="ch7-findp"></div>',after:'ch7_findp',
 key:'find resolves to an array ([] if none); findOne and findById to a document or null; findById with an invalid id throws a CastError.'},

{id:'chaining',s:2,t:'Mongoose',h:'Chaining a query: which two students are kept?',
 idea:'<p>The find methods return a <b>Query</b>, and Query methods return the Query again, so they chain into one readable sentence: <code>where("interests").in([...])</code> filters, <code>sort({ birthDate: "desc" })</code> orders, <code>limit(2)</code> keeps the first two, and <code>exec()</code> runs it all and resolves to the documents.</p>'+
  '<p>Five students: Dana, Sue, Greg, Li and Mara. Guess what the loop prints, then step through. Watch the order of the work: which list does the limit take its two from?</p>'+
  '<div class="ch7-after"><p>The limit is taken from the <b>sorted</b> list, which is why the oldest match, Greg, is the one cut. With <code>"asc"</code> the same chain would print Greg, then Sue.</p></div>',
 b:'<div id="ch7-chain"></div>',after:'ch7_chain',
 key:'Query methods chain: filter (where/in), then sort, then limit, then exec() runs it; limit keeps the first n of the sorted result.'},

{id:'mongoose-update',s:2,t:'Mongoose',h:'Updating and deleting with Mongoose',
 idea:'<p>Two ways to update. Load, change, save: <span data-wl="lines:8-10">findOne, <code>stu.gpa += 0.1</code>, <code>await stu.save()</code></span>. Or one call, <span data-wl="line:15"><code>Student.updateOne(cond, update)</code></span> (and updateMany), resolving to <code>matchedCount</code> and <code>modifiedCount</code>. A plain object such as <code>{ gpa: 9 }</code> is wrapped in <code>$set</code>, so the other fields stay.</p>'+
  '<p>Send the requests. Dana now has a gpa of 9, above <code>max: 4</code>: schema validators run on <code>save()</code>, not on <code>updateOne</code> by default. <span data-wl="line:20"><code>deleteOne</code></span> removes only the first student with a gpa of 3 or more and reports <code>deletedCount: 1</code>. Its argument must be an object: <code>deleteOne({ _id: 111 })</code>, never <code>deleteOne(111)</code>.</p>',
 b:'<div id="ch7-updp"></div>',after:'ch7_updp',
 key:'Update by load, change, save, or with updateOne/updateMany (plain objects become $set; validators skipped by default); deleteOne/deleteMany take a filter object.'},

{id:'project',s:2,t:'Mongoose',h:'Splitting the project',
 idea:'<p>Real projects split this code into modules. <code>db.js</code> exports a function that connects (not shown in the panel: it only calls <code>mongoose.connect</code>). <code>models/student.js</code> defines the schema and exports the model; it does not import <code>db.js</code>. <code>server.js</code> requires both, calls <code>connectDb()</code>, adds the middleware and the routes. A new model, say Faculty, gets its own file in <code>models</code>.</p>'+
  '<p>Try the app: <span data-wl="act:type input[name=name] Jack White">type a name</span>, <span data-wl="act:type input[name=gpa] 2.5">a gpa</span>, <span data-wl="act:click input[type=submit]">submit</span>, then follow the link. The form sends <code>POST /create</code>, the route saves, and <code>GET /students</code> builds the list from the collection.</p>',
 b:'<div id="ch7-proj"></div>',after:'ch7_proj',
 key:'db.js connects, models/student.js defines and exports one model, server.js requires both and holds the middleware and routes.'},

{id:'check-mongoose',s:2,t:'Check · Mongoose',h:'Nobody there',
 q:'No student is named Nobody. What does <code>await Student.find({ name: "Nobody" })</code> resolve to?',
 o:['<code>null</code>','<code>[]</code>','<code>undefined</code>','It throws an error.'],a:1,
 why:'find always resolves to an array; with no match the array is empty.',
 miss:{0:{why:'That mixes up find with findOne. findOne gives null; find always gives an array.',tag:'find-vs-findone-null'},2:{why:'That expects an awaited query to give nothing. It always resolves to a value.',tag:'query-undefined'},3:{why:'That treats "no match" as a failure. A query that finds nothing still succeeds.',tag:'no-match-throws'}},
 whyNot:{0:'null is what findOne and findById give when nothing matches.',2:'The promise resolves to a value; it is never undefined.',3:'A query that matches nothing is not an error.'},
 hint:'Which method returns many?',src:'book activity 7.1.5'},

/* ===================== 3 REST APIs ===================== */
{id:'web-api',s:3,t:'REST APIs',h:'Pages or data? RESTful web APIs',
 idea:'<p>The students server still builds HTML pages. The design promised in chapter 6 is a <b>web API</b>: the server only hands out data, and any <b>client</b> (a page\'s JavaScript, a phone app) decides how to show it.</p>'+
  '<p><b>REST</b> is an architectural style for such APIs. A RESTful API treats each kind of data as a <b>resource</b> reachable at a URL, such as songs at <code>/api/songs</code> and one song at <code>/api/songs/56f0...</code>. Each URL of the API is an <b>endpoint</b>. The data itself lives in the database, not in the server or the browser.</p>'+
  '<p>Send both requests and follow them in the diagram: <span data-wl="msg:1">one song</span>, then <span data-wl="msg:2">all songs</span>, each crossing the API to MongoDB and back.</p>',
 b:'<div id="ch7-rest"></div>',after:'ch7_rest',
 key:'A web API sends data, not pages; REST treats data as resources at URLs (endpoints) and works on them with HTTP verbs.'},

{id:'verbs',s:3,t:'REST APIs',h:'Verbs, CRUD and status codes',
 idea:'<p>A RESTful API maps the four <b>CRUD</b> operations onto HTTP verbs, and answers each with a status code. This is the Music API\'s table; keep it in mind for every slide that follows.</p>'+
  '<p>Only POST answers <b>201 Created</b>. PUT and DELETE answer <b>204 No Content</b>: success, with nothing in the body. GET sends no JSON body. REST says a GET for a song that is not there should get 404, and errors get 400 Bad Request; the note under the table shows where this API\'s code differs. <code>/api/songs?genre=pop</code> filters the list.</p>'+
  '<p>Beyond the textbook: GET, PUT and DELETE are <b>idempotent</b>, so repeating them leaves the data the same; POST is not, since posting the same song twice makes two songs. Strictly, PUT replaces a whole resource and PATCH changes part of it; this API uses PUT for partial updates and has no PATCH.</p>',
 b:'<table class="plain ch7-tab"><tr><th>Resource</th><th>Verb</th><th>CRUD</th><th>Success</th></tr>'+
  '<tr><td><code>/api/songs</code></td><td>GET</td><td>read all</td><td>200 OK</td></tr>'+
  '<tr><td><code>/api/songs/:id</code></td><td>GET</td><td>read one</td><td>200 OK</td></tr>'+
  '<tr class="ch7-tnote"><td colspan="4">A song that is not stored. What REST says: 404. What this course\'s route actually sends is a surprise: you will test it on the GET by id slide, a few slides on.</td></tr>'+
  '<tr><td><code>/api/songs</code></td><td>POST</td><td>create</td><td>201 Created</td></tr>'+
  '<tr><td><code>/api/songs/:id</code></td><td>PUT</td><td>update</td><td>204 No Content</td></tr>'+
  '<tr><td><code>/api/songs/:id</code></td><td>DELETE</td><td>delete</td><td>204 No Content</td></tr></table>'+
  ch7_ccap('The song data travels in a JSON request body (POST, PUT); the id travels in the URL path.'),
 key:'POST create 201, GET read 200, PUT update 204, DELETE delete 204; REST says 404 when the resource is missing (the routes here send it only where they check), 400 on errors.'},

{id:'check-verbs',s:3,t:'Check · Verbs',h:'Which verb answers 201?',
 q:'In the Music API, which request gets <b>201 Created</b> when it succeeds?',
 o:['POST <code>/api/songs</code>','DELETE <code>/api/songs/:id</code>','PUT <code>/api/songs/:id</code>','GET <code>/api/songs</code>'],a:0,
 why:'201 means a new resource was created, which is POST\'s job.',
 miss:{1:{why:'That expects a delete to report "created". A successful delete answers 204 No Content.',tag:'verb-status-map'},2:{why:'That treats replacing a song as creating it. This API answers an update with 204.',tag:'put-creates'},3:{why:'That expects reading to report "created". A read answers 200 OK.',tag:'verb-status-map'}},
 whyNot:{2:'A successful update answers 204 No Content.',1:'A successful delete answers 204 No Content.',3:'Reading answers 200 OK with the data.'},
 hint:'Which verb creates?',src:'book activity 7.3.3'},

{id:'router',s:3,t:'REST APIs',h:'A router for the API',
 idea:'<p>An API usually lives under one prefix. <span data-wl="line:3"><code>express.Router()</code></span> makes a mini app with its own routes, and <span data-wl="line:18"><code>app.use("/api", router)</code></span> mounts it: every router path now starts with /api. So <span data-wl="line:6"><code>router.get("/songs")</code></span> answers <code>GET /api/songs</code>, and <code>GET /songs</code> is a 404.</p>'+
  '<p><span data-wl="line:14"><code>res.json(song)</code></span> sends the object as JSON. Switch to the second version: <code>app.get("/api/songs", ...)</code> works exactly the same, the prefix now written in the path itself.</p>'+
  '<p>Look at the releaseDate: <code>new Date(2014, 10, 10)</code> is 10 November (months count from 0) at local midnight, and JSON writes it in UTC. In Saudi Arabia that prints the 9th at 21:00.</p>',
 b:'<div id="ch7-router"></div>',after:'ch7_router',
 key:'express.Router() holds routes; app.use("/api", router) prefixes them; res.json sends JSON.'},

{id:'receiving-json',s:3,t:'REST APIs',h:'Receiving JSON',
 idea:'<p>A POST brings the new song as JSON in the request body. <span data-wl="line:6"><code>app.use(express.json())</code></span> is the middleware that parses it into <code>req.body</code>, but only when the request says <code>Content-Type: application/json</code>.</p>'+
  '<p>Send the first POST: the terminal logs the song object, and <span data-wl="line:22"><code>res.sendStatus(201)</code></span> answers 201 with the text "Created". Now send the same body labelled text/plain: express.json skips it and <code>req.body</code> is undefined, yet the route still says 201. Then pick the version without <code>express.json()</code>: no request is parsed.</p>'+
  '<p class="muted">Express 5 leaves req.body undefined there; Express 4 gave {}.</p>',
 b:'<div id="ch7-json"></div>',after:'ch7_json',
 key:'express.json() fills req.body only for Content-Type: application/json; res.sendStatus(201) sends 201 "Created".'},

{id:'rest-client',s:3,t:'REST APIs',h:'Testing an API with REST Client',
 idea:'<p>A browser\'s address bar can only send GET requests, so POST, PUT and DELETE need a tool. The VS Code extension <b>REST Client</b> reads a text file ending in <code>.http</code> (or <code>.rest</code>) and puts a "Send Request" link above each request.</p>'+
  '<p>Each request is a request line (verb and URL), optional header lines, a blank line, then the body. A line starting with <code>###</code> separates requests. The POST needs <code>Content-Type: application/json</code>, or the server will not read the JSON body, exactly as on the previous slide.</p>',
 b:'<p class="ch7-lbl">requests.http</p>'+ch7_pre(['GET http://localhost:8080/api/songs','','###','','POST http://localhost:8080/api/songs','Content-Type: application/json','','{','  "title": "Hello",','  "artist": "Adele",','  "popularity": 9,','  "releaseDate": "2015-10-23",','  "genre": ["soul", "pop"]','}'],[6])+
  ch7_ccap('REST Client shows "Send Request" above each request; ### separates them.'),
 key:'A .http file lists requests (request line, headers, blank line, body) separated by ###; the POST needs the JSON Content-Type header.'},

{id:'music-files',s:3,t:'REST APIs',h:'The Music API meets MongoDB',
 idea:'<p>Now the Music API keeps its songs in MongoDB, split into four files. <code>db.js</code> connects to the musicdb database. <code>models/song.js</code> holds the schema: title required, popularity 1 to 10. <code>routes/songs.js</code> holds every route. <code>server.js</code> creates the app, adds <code>express.json()</code> and mounts the router with <span data-wl="line:server.js:13"><code>app.use("/api/songs", router)</code></span>, so the router\'s own paths are just <code>/</code> and <code>/:id</code>.</p>'+
  '<p>The database starts empty. Send GET (an empty array), POST the Hello song (201 with the stored song, now with <code>_id</code> and <code>__v</code>), then GET again, and watch the songs collection.</p>',
 b:'<div id="ch7-mfiles"></div>',after:'ch7_mfiles',
 key:'db.js connects, models/song.js holds the rules, routes/songs.js the routes, server.js mounts them at /api/songs.'},

{id:'searching',s:3,t:'REST APIs',h:'Searching: all songs or one genre',
 idea:'<p>The GET route starts with an empty query and fills it only <span data-wl="lines:9-11">when the query string has a genre</span>: <code>{ genre: "funk" }</code> then matches every song whose genre array contains funk.</p>'+
  '<p>Send the requests. <code>?genre=funk</code> gives three songs. <code>?genre=rap</code> gives <code>[]</code> with status 200: an empty list is a perfectly good answer. <code>?Genre=funk</code> gives <b>all</b> songs, because query keys are case-sensitive, <code>req.query.genre</code> is undefined, and the filter is skipped.</p>',
 b:'<div id="ch7-search"></div>',after:'ch7_search',
 key:'?genre=funk filters by array element; no match gives 200 []; a misspelt key skips the filter and returns everything.'},

{id:'three-answers',s:3,t:'REST APIs',h:'GET by id: what comes back for a missing song?',
 idea:'<p>The GET <code>/:id</code> route does two things: it <span data-wl="line:25">awaits <code>findById</code></span> and <span data-wl="line:26">sends whatever comes back</span>. Guess first: a valid ObjectId that no song has.</p>'+
  '<p>Read the two lines and predict before you run.</p>'+
  '<div class="ch7-after after-guess"><p>One rule decides it: the status code is whatever the route\'s code sends, not what REST says it should be. findById gives <code>null</code> for a valid id that is not stored, and nothing here turns that into a 404, so the answer is <b>200 with the body null</b>. What REST says: 404. What this code does: 200 with null, because the route never checks. A real id gives 200 with the song. <code>someid</code> is not an ObjectId at all, so findById throws and <span data-wl="line:29">the catch</span> sends 400 with the cast error.</p></div>',
 b:'<div id="ch7-three"></div>',after:'ch7_three',
 key:'GET /:id answers 200 + the song, 200 + null for a valid id that is not stored, and 400 for an invalid id: the route decides the code.'},

{id:'check-three',s:3,t:'Check · GET by id',h:'Not a valid ObjectId',
 q:'Using the GET <code>/:id</code> route on this slide, what does <code>GET /api/songs/someid</code> get?',
 o:['200 with the body <code>null</code>','404 Not Found','400 with the cast error message','500 Internal Server Error from Express'],a:2,
 why:'"someid" cannot be cast to an ObjectId, so findById throws; the catch block sends 400 and the message.',
 miss:{0:{why:'That treats any unknown id as "not stored". An id that is not a valid ObjectId fails before the search.',tag:'cast-vs-null'},1:{why:'That expects the route to send 404 for a missing song. Read the code: it has no 404 line.',tag:'assume-404'},3:{why:'That expects a thrown error to reach Express. The route catches it itself.',tag:'caught-reaches-express'}},
 whyNot:{0:'null comes back only for a valid id that is not stored.',1:'The route never sends 404.',3:'The error is caught by the route\'s try/catch, so Express never sends its 500 page.'},
 hint:'Does findById return or throw here?',src:'book activity 7.4.2'},

{id:'put',s:3,t:'REST APIs',h:'Updating a song with PUT',
 idea:'<p>The PUT route takes the id from the URL and the changes from the JSON body, then <span data-wl="line:50"><code>updateOne({ _id: ... }, song)</code></span>. It sends <span data-wl="line:52">404 when <code>matchedCount</code> is 0</span>, <span data-wl="line:55">204 otherwise</span>, and 400 from the catch.</p>'+
  '<p>Send the first PUT, then GET: Hello is now "Hello There!" with popularity 8. Send the same PUT again: still 204, because the song is matched even though nothing changes. An id that is not stored gets 404; <code>someid</code> gets 400. And popularity 50? <b>204, and it is stored</b>: validators do not run on updateOne. "abc" still fails to cast, 400. A PATCH finds no route: 404.</p>',
 b:'<div id="ch7-put"></div>',after:'ch7_put',
 key:'PUT /:id: 204 when matched (even with no change), 404 when matchedCount is 0, 400 on a cast error; validators do not run on updateOne.'},

{id:'delete-song',s:3,t:'REST APIs',h:'Deleting a song',
 idea:'<p>DELETE works the same way with <span data-wl="line:66"><code>deleteOne</code></span> and <span data-wl="line:67"><code>deletedCount</code></span>. The request has no body, and the 204 response has none either.</p>'+
  '<p>Delete Hello: 204. Send the same request again: <b>404</b>, since there is nothing left to delete, although the data ends up the same after both. <code>someid</code> gives 400, and <code>DELETE /api/songs</code> without an id matches no route at all: Express answers 404 "Cannot DELETE /api/songs".</p>'+
  '<p>One more line for APIs called from other sites: the browser blocks those unless the server allows it with CORS, <code>npm install cors</code> and <code>app.use(cors())</code>. Our pages come from the same server, so they need none.</p>',
 b:'<div id="ch7-delete"></div>',after:'ch7_delete',
 key:'DELETE /:id: 204 with no body when deleted, 404 when deletedCount is 0 (so a second DELETE gets 404), 400 for an invalid id.'},

{id:'check-put',s:3,t:'Check · PUT',h:'Which PUT requests get 204?',
 q:'Using the PUT route on the slide above, which request gets <b>204</b>?',
 o:['A PUT that sends the song\'s current title again','A PUT with an id that is valid but not in the database','A PUT to <code>/api/songs/someid</code>','A PATCH with a new popularity'],a:0,
 why:'The song is matched (matchedCount 1), so the route sends 204, even though modifiedCount is 0.',
 miss:{1:{why:'That ignores matchedCount. When no song has the id, the route takes its other branch.',tag:'matched-vs-modified'},2:{why:'That expects any id to be searched. An id that is not a valid ObjectId fails before the update.',tag:'cast-vs-null'},3:{why:'That treats PATCH as another name for PUT. Express matches the method exactly.',tag:'route-any-method'}},
 whyNot:{1:'matchedCount is 0, so the route sends 404.',2:'someid cannot be cast to an ObjectId: 400.',3:'No route handles PATCH: Express answers 404.'},
 hint:'The route looks at matchedCount, not modifiedCount.',src:'book activity 7.4.3'},

/* ===================== 4 fetch ===================== */
{id:'fetch-get',s:4,t:'fetch',h:'The page asks: fetch GET',
 idea:'<p>Now the browser side. <code>songs.html</code> loads with an empty list. When the page has loaded, <span data-wl="line:public/songs.html:7"><code>await fetch("/api/songs")</code></span> sends a GET and resolves to a response; <span data-wl="line:public/songs.html:8"><code>await response.json()</code></span> parses its body into an array; <span data-wl="lines:public/songs.html:10-12">the loop</span> turns each song into an <code>&lt;li&gt;</code>.</p>'+
  '<p>Step through it. Because <code>songs</code> is an array, the first artist is <code>songs[0].artist</code>; <code>songs.artist</code> is undefined. For <code>/api/songs/123</code> the result is one object, so it is <code>song.popularity</code>. Forget the second <code>await</code> and <code>songs</code> is a Promise.</p>',
 b:'<div id="ch7-fget"></div>',after:'ch7_fget',
 key:'await fetch(url) resolves to a response; await response.json() parses the body: an array for /api/songs, one object for /api/songs/:id.'},

{id:'fetch-post',s:4,t:'fetch',h:'Sending a song: fetch POST',
 idea:'<p>A POST needs a second argument: <span data-wl="line:public/add_song.html:22"><code>method: "POST"</code></span>, the header <span data-wl="line:public/add_song.html:23"><code>"Content-Type": "application/json"</code></span>, and <span data-wl="line:public/add_song.html:24"><code>body: JSON.stringify(song)</code></span>, which turns the object into a JSON string. A PUT differs only in the method (and the URL with the id).</p>'+
  '<p><span data-wl="act:type #title Hello">Type a title</span>, <span data-wl="act:type #artist Adele">an artist</span>, and <span data-wl="act:click #addBtn">click Add</span>: 201 and an alert with the new <code>_id</code>. Then try each broken version and click Add again. The form\'s button is <code>type="button"</code>, so nothing reloads, and the inputs have ids because JavaScript reads them.</p>',
 b:'<div id="ch7-fpost"></div>',after:'ch7_fpost',
 key:'fetch POST: method "POST", headers { "Content-Type": "application/json" }, body JSON.stringify(obj); without the header or stringify the API never sees the song.'},

{id:'check-fetch-post',s:4,t:'Check · fetch POST',h:'Which call creates the song?',
 q:'The Music API uses <code>express.json()</code>. Which call makes it create the song?',
 o:['<code>fetch("/api/songs", { method: "POST", headers: { "Content-Type": "text/javascript" }, body: JSON.stringify(song) })</code>','<code>fetch("/api/songs", { method: "POST", headers: { "Content-Type": "application/json" }, body: song.toString() })</code>','<code>fetch("/api/songs", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(song) })</code>','<code>fetch("/api/songs", { headers: { "Content-Type": "application/json" }, body: JSON.stringify(song) })</code>'],a:2,
 why:'The API needs a POST, the JSON content type, and a JSON string as the body.',
 miss:{0:{why:'That expects any content type to be parsed. express.json reads only application/json.',tag:'json-content-type'},1:{why:'That expects toString() to give JSON. On an object it gives "[object Object]".',tag:'tostring-json'},3:{why:'That expects a body to imply POST. With no method, fetch sends GET.',tag:'fetch-default-method'}},
 whyNot:{0:'express.json parses only application/json; with text/javascript req.body stays undefined and the title is missing: 400.',1:'toString() gives "[object Object]" (the same text an object body becomes), which is not JSON: 400.',3:'With no method, fetch uses GET, and a GET may not carry a body.'},
 hint:'Three things: method, header, string.',src:'book activity 7.5.4'},

{id:'fetch-ok',s:4,t:'fetch',h:'fetch and a 404: what does try/catch catch?',
 idea:'<p>Guess first: this page deletes a song that is not there, inside try/catch.</p>'+
  '<p>The question is what counts as failure for fetch: an error status, or no answer at all?</p>'+
  '<div class="ch7-after after-guess"><p>Nothing is caught. <b>fetch resolves for every HTTP answer</b>, 404 and 400 included; it rejects only when no answer arrives at all, such as a server that is down ("Failed to fetch"). So a try/catch alone misses a 404. The check is <code>response.ok</code>, true only for status 200 to 299 (201 and 204 too; 304, 404 and 500 are false).</p>'+
  '<p>The GET route behaves differently: a missing song is 200 with <code>null</code> (ok is true, and <code>song.title</code> would then throw), while <code>someid</code> is 400. One more trap: <code>response.json()</code> on a 204 throws, because there is no body to parse.</p></div>',
 b:'<div id="ch7-fok"></div>',after:'ch7_fok',
 key:'fetch rejects only when no answer comes; a 404 or 400 resolves with response.ok false, so check response.ok (200 to 299) before response.json().'},

{id:'pages',s:4,t:'fetch',h:'PUT and DELETE from the page',
 idea:'<p>The delete page fills a <code>&lt;select&gt;</code> with one <code>&lt;option value="${song._id}"&gt;</code> per song. <span data-wl="act:click #deleteBtn">Click Delete</span>: it reads <code>#songDropDown option:checked</code>, sends <span data-wl="lines:public/delete_song.html:27-29"><code>fetch("/api/songs/" + songId, { method: "DELETE" })</code></span> with no body, and when <code>response.ok</code> calls <span data-wl="line:public/delete_song.html:32"><code>getAllSongs()</code></span> again, so the list matches the database.</p>'+
  '<p>The update page works the same way: on load it GETs one song into the form (<code>releaseDate.substring(0, 10)</code> fits the date input), and Update sends the edited object with <code>method: "PUT"</code> to <code>"/api/songs/" + song._id</code>; on failure it shows "Cannot update song.".</p>'+
  '<p class="muted">Many references, including the course textbook, send the PUT to /api/songs with the id only in the body; against this router that gets 404. On an exam, answer from the question\'s own code.</p>',
 b:'<div id="ch7-fdel"></div>',after:'ch7_fdel',
 key:'DELETE from the page: id in the URL, no body, refresh the list on response.ok; PUT sends the JSON song to /api/songs/ plus the id.'},

/* ===================== 5 Mixed review ===================== */
{id:'whole-loop',s:5,t:'Mixed review',h:'The whole loop, and every status code',
 idea:'<p>The two blank arrows are filled. songs.html calls <code>fetch</code>, the router picks a route, Mongoose asks MongoDB, and the answer comes back as JSON with a status code.</p>'+
  '<p>That status code is the most-tested detail of the chapter, and it is never magic: it is whatever the route sends after looking at what Mongoose returned. Cover the right column and say each code.</p>',
 b:ch7_journey(true)+ch7_STATUS,
 key:'Read the route: what Mongoose returns (array, document, null, a count, or a throw) decides the status code the route sends.'},

{id:'who-returns',s:5,t:'Mixed review',h:'Who returns null, who returns [], who throws',
 idea:'<p>The chapter\'s near-miss outcomes side by side. Most exam traps are one row confused with its neighbour.</p>',
 b:'<table class="plain ch7-tab"><tr><th>Call</th><th>Nothing matches</th><th>Bad input</th></tr>'+
  '<tr><td><code>db.c.find(q)</code> (shell)</td><td>empty result</td><td></td></tr>'+
  '<tr><td><code>db.c.findOne(q)</code> (shell)</td><td><code>null</code></td><td></td></tr>'+
  '<tr><td><code>Model.find(q)</code></td><td><code>[]</code></td><td></td></tr>'+
  '<tr><td><code>Model.findOne(q)</code></td><td><code>null</code></td><td></td></tr>'+
  '<tr><td><code>Model.findById(id)</code></td><td><code>null</code></td><td>throws CastError</td></tr>'+
  '<tr><td><code>updateOne</code> / <code>deleteOne</code></td><td>matchedCount / deletedCount 0</td><td>throws CastError</td></tr>'+
  '<tr><td><code>doc.save()</code></td><td></td><td>throws ValidationError</td></tr>'+
  '<tr><td><code>fetch(url)</code></td><td>resolves, <code>ok</code> false on 404</td><td>rejects only with no answer</td></tr>'+
  '<tr><td><code>response.json()</code></td><td></td><td>throws on an empty (204) or non-JSON body</td></tr></table>',
 key:'find gives [] (shell: empty), findOne/findById give null, findById with a bad id throws, save throws ValidationError, fetch resolves even on 404.'},

{id:'concept-index',s:5,t:'Concept index',h:'Jump to the slide that explains each idea',
 idea:'<p>Each idea has one home slide. Use this list to jump back when you revise.</p>',
 b:'<table class="plain"><tr><th>Idea</th><th>Home slide</th></tr>'+
  '<tr><td>Document, collection, nested document, BSON, 16 MB</td><td>Documents and collections</td></tr>'+
  '<tr><td>mongosh, use, show dbs, show collections</td><td>Talking to MongoDB: mongosh</td></tr>'+
  '<tr><td>_id, ObjectId, insertOne, insertMany, duplicate key</td><td>Every document has an _id</td></tr>'+
  '<tr><td>find vs findOne, empty result vs null</td><td>find or findOne</td></tr>'+
  '<tr><td>$gt, $gte, $in, $nin, $and, $or, array fields</td><td>Asking precise questions: query operators</td></tr>'+
  '<tr><td>updateOne vs updateMany, matchedCount, modifiedCount</td><td>Changing documents: which autos does updateOne change?</td></tr>'+
  '<tr><td>$set, $inc, $unset, $rename, $currentDate</td><td>Update operators</td></tr>'+
  '<tr><td>deleteOne, deleteMany, deletedCount</td><td>Deleting documents</td></tr>'+
  '<tr><td>Mongoose, ODM, why schemas</td><td>The shell accepts anything</td></tr>'+
  '<tr><td>Schema types and options, model, collection name, connect</td><td>Schema and model</td></tr>'+
  '<tr><td>new Model, save, async/await, __v, create</td><td>Saving Sue Black</td></tr>'+
  '<tr><td>required, min/max, default, ValidationError</td><td>When the schema says no</td></tr>'+
  '<tr><td>find, findOne, findById, CastError, === null</td><td>Finding with Mongoose</td></tr>'+
  '<tr><td>where, in, sort, limit, exec</td><td>Chaining a query: which two students are kept?</td></tr>'+
  '<tr><td>save after change, updateOne, deleteOne</td><td>Updating and deleting with Mongoose</td></tr>'+
  '<tr><td>db.js, models, server.js</td><td>Splitting the project</td></tr>'+
  '<tr><td>Web API, client, REST, resource, endpoint</td><td>Pages or data? RESTful web APIs</td></tr>'+
  '<tr><td>Verbs, CRUD, 200, 201, 204, 404, 400, idempotent</td><td>Verbs, CRUD and status codes</td></tr>'+
  '<tr><td>express.Router, app.use("/api", router), res.json</td><td>A router for the API</td></tr>'+
  '<tr><td>express.json, req.body, res.sendStatus</td><td>Receiving JSON</td></tr>'+
  '<tr><td>REST Client, .http file, ###</td><td>Testing an API with REST Client</td></tr>'+
  '<tr><td>Music API files, mount path /api/songs</td><td>The Music API meets MongoDB</td></tr>'+
  '<tr><td>?genre= filter, empty list</td><td>Searching: all songs or one genre</td></tr>'+
  '<tr><td>GET /:id: 200, 200 null, 400</td><td>GET by id: what comes back for a missing song?</td></tr>'+
  '<tr><td>PUT, matchedCount, 204, 404, PATCH</td><td>Updating a song with PUT</td></tr>'+
  '<tr><td>DELETE, deletedCount, CORS</td><td>Deleting a song</td></tr>'+
  '<tr><td>fetch GET, response.json, songs[0]</td><td>The page asks: fetch GET</td></tr>'+
  '<tr><td>fetch POST, headers, JSON.stringify</td><td>Sending a song: fetch POST</td></tr>'+
  '<tr><td>response.ok, what makes fetch reject</td><td>fetch and a 404: what does try/catch catch?</td></tr>'+
  '<tr><td>Update and delete pages, option:checked</td><td>PUT and DELETE from the page</td></tr></table>'},

{id:'finish',s:5,t:'Finish',finish:true}
);
