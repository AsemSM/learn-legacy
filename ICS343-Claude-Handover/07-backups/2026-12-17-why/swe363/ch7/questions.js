/* SWE 363 Chapter 7: MongoDB and REST APIs. Practice items, all generated (from:'new') in the exam's trap families and
   seeded from the textbook's activities (src, private). Every key was run on real MongoDB 8.3 (mongodb-memory-server),
   Mongoose 9.13.6, Express 5.3.0 and Node 24 fetch: _verify/practice-keys.js, logged in _verify/KEYS.md. */
var QB_INFO={title:'Practice questions',chapter:'Chapter 7',skipped:''};
function ch7_q(lines){return '<pre class="code">'+ch7_cesc(lines.join('\n'))+'</pre>'}
var ch7_QAUTOS='<p class="muted">The autos collection: 100 Ford Fusion, year 2014, price 13500, options engine start and moon roof; 200 Honda Accord, 2013, 16900, spoiler, alloy wheels, sunroof; 300 Dodge Avenger, 2012, 10800, leather seats; 400 Toyota Corolla, 2013, 13400, antitheft.</p>';
var ch7_QHEROES='<p class="muted">The superheroes collection: <code>{ _id: 111, name: "Wonder Woman", stamina: 9, origin: { year: 1941 } }</code> and <code>{ _id: 222, name: "Green Lantern", stamina: 5, origin: { year: 1940 } }</code>.</p>';
var ch7_QGETID=['router.get("/:id", async function(req, res) {','   try {','      const song = await Song.findById(req.params.id);','      res.json(song);','   }','   catch (ex) {','      res.status(400).send(ex.message);','   }','});'];
var ch7_QPUT=['router.put("/:id", async function(req, res) {','   const song = req.body;','   try {','      const result = await Song.updateOne({ _id: req.params.id }, song);','      if (result.matchedCount === 0) {','         res.sendStatus(404);','      }','      else {','         res.sendStatus(204);','      }','   }','   catch (ex) {','      res.status(400).send(ex.message);','   }','});'];

QB.push(
/* ---------- MongoDB ---------- */
{id:'W7-N1',from:'new',sec:1,kind:'fill',form:'Generated: output prediction',src:'book activity 7.2.6',ansFrom:'ours',
 prompt:ch7_QAUTOS+'<p>Which autos does each command return?</p>',
 parts:[{label:'<code>db.autos.find({ year: { $gte: 2013 } })</code>',sel:['100 only','100, 200 and 400','200 and 400','100, 200, 300 and 400'],a:1},
  {label:'<code>db.autos.findOne({ year: { $gte: 2013 } })</code>',sel:['100, 200 and 400','400 only','100 only','null'],a:2}],
 why:'Three autos have a year of 2013 or later. <code>find</code> returns all of them; <code>findOne</code> returns only the first match in the collection, auto 100.'},

{id:'W7-N2',from:'new',sec:1,kind:'multi',form:'Generated: select all (zero, one or more)',src:'book activities 7.2.6 and 7.1.5',ansFrom:'ours',imp:1,keyWhy:'Which calls give null, which give an empty result: the chapter\'s most reused trap.',
 prompt:'<p>No document matches the query. Which calls give <code>null</code>? Select all that apply.</p>',
 o:['<code>db.autos.find({ year: { $gte: 2016 } })</code> in mongosh','<code>db.autos.findOne({ year: { $gte: 2016 } })</code> in mongosh','<code>await Student.find({ name: "Nobody" })</code>','<code>await Student.findOne({ name: "Nobody" })</code>','<code>await Student.findById("66901e8c09a55e28d1acc296")</code>, an id no student has'],a:[1,3,4],
 why:'findOne and findById give <code>null</code> when nothing matches. find gives an empty result: in mongosh nothing is printed, and in Mongoose it resolves to <code>[]</code>.'},

{id:'W7-N3',from:'new',sec:1,kind:'multi',form:'Generated: select all (zero, one or more)',src:'book activity 7.2.6',ansFrom:'ours',
 prompt:ch7_QAUTOS+'<p>Which queries return exactly autos 100 and 400? Select all that apply.</p>',
 o:['<code>find({ $and: [ { price: { $lte: 15000 } }, { options: { $in: ["sunroof", "antitheft", "moon roof"] } } ] })</code>','<code>find({ price: { $gte: 13000, $lte: 14000 } })</code>','<code>find({ price: { $gte: 13000 }, price: { $lte: 14000 } })</code>','<code>find({ $or: [ { make: "Honda" }, { year: { $ne: 2013 } } ] })</code>','<code>find({ year: 2013, price: { $lt: 15000 } })</code>'],a:[0,1],
 why:'The $and query keeps the autos under 15000 that have one of the options (100 has moon roof, 400 antitheft). The one-object range keeps 13500 and 13400. Writing price twice keeps only the last key, so 300 (10800) also matches. The $or query gives 100, 200, 300; year 2013 under 15000 gives only 400.'},

{id:'W7-N4',from:'new',sec:1,kind:'mcq',form:'Generated: output prediction',src:'book activity 7.2.7',ansFrom:'ours',imp:1,keyWhy:'updateOne stops at the first match however many match.',
 prompt:ch7_QAUTOS+'<p>After this command, which autos have a <code>sold</code> field?</p>'+ch7_q(['db.autos.updateOne({ price: { $gt: 10000 } },','   { $set: { sold: true } })']),
 o:['None: the autos have no <code>sold</code> field to set','Only auto 100','All four autos','Only auto 200, the most expensive'],a:1,
 why:'All four prices are above 10000, but <code>updateOne</code> changes only the first match, auto 100. <code>$set</code> creates the missing field. The reply is matchedCount 1, modifiedCount 1.',
 whyNot:{0:'$set adds a field that does not exist yet.',2:'That is updateMany.',3:'The first match is the first in the collection, not the largest value.'}},

{id:'W7-N5',from:'new',sec:1,kind:'mcq',form:'Generated: output prediction',src:'book activity 7.1.6',ansFrom:'ours',
 prompt:ch7_QHEROES+'<p>What does this command change?</p>'+ch7_q(['await SuperHero.updateOne({ "origin.year": { $gt: 1900 } },','   { $set: { "origin.year": 1900 } });']),
 o:['Wonder Woman\'s origin year becomes 1900','Both heroes\' origin year becomes 1900','No hero changes: origin.year is not a top-level field','Green Lantern\'s origin year becomes 1900'],a:0,
 why:'Both origin years are after 1900, and updateOne changes only the first match, Wonder Woman. A dotted path reaches into the nested document.',
 whyNot:{1:'Only updateMany would change both.',2:'"origin.year" is a valid path into the nested origin document.',3:'Green Lantern matches too, but comes second.'}},

{id:'W7-N6',from:'new',sec:1,kind:'mcq',form:'Generated: near-miss syntax',src:'book activity 7.1.6',ansFrom:'ours',
 prompt:ch7_QHEROES+'<p>Which line deletes Wonder Woman?</p>',
 o:['<code>await SuperHero.deleteOne(111);</code>','<code>await SuperHero.deleteOne({ id: 111 });</code>','<code>SuperHero.deleteOne({ _id: 111 });</code> (no await)','<code>await SuperHero.deleteOne({ _id: 111 });</code>'],a:3,
 why:'deleteOne takes a filter object, and the key is <code>_id</code>.',
 whyNot:{0:'A bare number is refused: "Parameter filter to deleteOne() must be an object".',1:'There is no id field in the documents, so nothing is deleted (deletedCount 0).',2:'Without await (or exec) a Mongoose Query is never sent, so nothing is deleted.'}},

{id:'W7-N26',from:'new',sec:1,kind:'mcq',form:'Generated: output prediction',src:'book activity 7.1 (deleteOne, three equal birth dates)',ansFrom:'ours',
 prompt:'<p>Three students have the birth date 2000-10-05. What does this print?</p>'+ch7_q(['const result = await Student.deleteOne({ birthDate: "2000-10-05" });','console.log(result.deletedCount);']),
 o:['3','0','1','undefined'],a:2,
 why:'deleteOne removes only the first match, so one student is gone and deletedCount is 1.',
 whyNot:{0:'That is deleteMany.',1:'The string is cast to a Date and does match the three students.',3:'The result object always has deletedCount.'}},

/* ---------- Mongoose ---------- */
{id:'W7-N8',from:'new',sec:2,kind:'mcq',form:'Generated: near-miss names',src:'book activity 7.1.2',ansFrom:'ours',
 prompt:'<p>Which collection does this model store its documents in?</p>'+ch7_q(['const Dog = mongoose.model("Dog", dogSchema);']),
 o:['Dog','dogSchema','dog','dogs'],a:3,
 why:'Mongoose uses the lower-case plural of the model name: Dog becomes dogs (Student becomes students, Person becomes people).',
 whyNot:{0:'The model name is singular and capitalised; the collection is not.',1:'The schema variable name plays no part.',2:'The name is lower-cased and also made plural.'}},

{id:'W7-N9',from:'new',sec:2,kind:'multi',form:'Generated: select all (zero, one or more)',src:'book activities 7.1.2 and 7.1.3',ansFrom:'ours',imp:1,keyWhy:'save() checks the schema: which values break it and which pass.',
 prompt:'<p>The schema is <code>name: { type: String, required: true }</code>, <code>gpa: { type: Number, min: 0, max: 4 }</code>, <code>birthDate: { type: Date, default: Date.now }</code>. Which of these <code>await new Student({...}).save()</code> calls throw a ValidationError? Select all that apply.</p>',
 o:['<code>{ name: "Ali", gpa: 5 }</code>','<code>{ name: "", gpa: 3 }</code>','<code>{ name: "Ali", gpa: "3.5" }</code>','<code>{ name: "Ali", gpa: 3, color: "red" }</code>','<code>{ name: "Ali", gpa: 3 }</code> with no birthDate'],a:[0,1],
 why:'5 is above max 4, and an empty string does not satisfy required. "3.5" is cast to the number 3.5 and saved; an unknown field like color is silently dropped; a missing birthDate gets the default.'},

{id:'W7-N10',from:'new',sec:2,kind:'mcq',form:'Generated: output prediction',src:'book activity 7.1.2',ansFrom:'ours',
 prompt:'<p>With the same schema, Jack White is saved with no birth date. What is stored in <code>birthDate</code>?</p>'+ch7_q(['const jack = new Student({ name: "Jack White", gpa: 2.5 });','await jack.save();']),
 o:['Nothing: the field is left out','<code>null</code>','The date and time of the save','The text "Date.now"'],a:2,
 why:'<code>default: Date.now</code> passes the function, so Mongoose calls it and stores the current date and time.',
 whyNot:{0:'A default fills a missing field.',1:'null is stored only when null is given explicitly.',3:'Date.now is a function reference, not a string.'}},

{id:'W7-N11',from:'new',sec:2,kind:'mcq',form:'Generated: output prediction',src:'book activity 7.1.4',ansFrom:'ours',
 prompt:'<p>Students: Dana (gpa 3.3, born 2008, gardening and biking), Sue (3.1, 2006, biking and reading), Greg (3.2, 1998, fishing and tennis), Li (4.0, 2001, rock climbing), Mara (2.6, 2002, dancing and coding). What does the loop print?</p>'+
  ch7_q(['const students = await Student.find({ gpa: { $gte: 3 } })','   .where("interests").in(["fishing", "biking"])','   .sort({ "birthDate": "asc" })','   .limit(2)','   .exec();','students.forEach(stu => console.log(stu.name));']),
 o:['Dana, Sue','Greg, Sue','Greg, Li','Greg, Sue, Dana'],a:1,
 why:'The filters keep Dana, Sue and Greg. Ascending birth date puts the oldest first: Greg (1998), Sue (2006), Dana (2008). The limit keeps the first two.',
 whyNot:{0:'That is the order for "desc".',2:'Li has neither fishing nor biking, so where().in() drops Li.',3:'That forgets limit(2): only the first two of the sorted list are kept.'}},

{id:'W7-N12',from:'new',sec:2,kind:'mcq',form:'Generated: output prediction',src:'book section on finding (findById)',ansFrom:'ours',
 prompt:'<p>What happens here?</p>'+ch7_q(['try {','   const stu = await Student.findById("abc");','   console.log(stu);','}','catch (err) {','   console.log(err.name);','}']),
 o:['It prints <code>CastError</code>','It prints <code>null</code>','It prints <code>[]</code>','It prints <code>ValidationError</code>'],a:0,
 why:'"abc" is not a valid ObjectId, so findById cannot even build the query: it throws a CastError, which the catch prints.',
 whyNot:{1:'null comes back for a VALID id that no student has.',2:'findById never returns an array.',3:'ValidationError comes from save() checking a schema rule.'}},

{id:'W7-N13',from:'new',sec:2,kind:'fill',form:'Generated: near-miss syntax',src:'book activity 7.1.3',ansFrom:'ours',imp:1,keyWhy:'A database call is awaited inside an async callback.',
 prompt:'<p>Complete the route so it stores the student before answering.</p>'+ch7_q(['app.get("/create", ____ function(req, res) {','   const stu = new Student({ name: "Sue Black", gpa: 3.1 });','   ____ stu.save();','   res.send(`Saved ${stu.name}.`);','});']),
 parts:[{label:'Before function',sel:['await','async','return','new'],a:1},{label:'Before stu.save()',sel:['async','return','await','new'],a:2}],
 why:'<code>await</code> waits for MongoDB to store the document, and it is only allowed inside an <code>async</code> function. Without async the file does not even load: "await is only valid in async functions".'},

{id:'W7-N14',from:'new',sec:3,kind:'fill',form:'Generated: which file',src:'book activity 7.4.1',ansFrom:'ours',
 prompt:'<p>The Music API has <code>db.js</code>, <code>server.js</code>, <code>models/song.js</code> and <code>routes/songs.js</code>. Which file do you change for each task?</p>',
 parts:[{label:'Make artist required as well as title',sel:['routes/songs.js','models/song.js','server.js','db.js'],a:1},
  {label:'Change the path /api/songs to /api/music',sel:['server.js','routes/songs.js','models/song.js','db.js'],a:0},
  {label:'Add a handler for PATCH',sel:['server.js','models/song.js','db.js','routes/songs.js'],a:3}],
 why:'The schema with its rules lives in models/song.js. server.js mounts the router with <code>app.use("/api/songs", router)</code>, so the prefix changes there. Every route handler lives in routes/songs.js.'},

/* ---------- REST APIs ---------- */
{id:'W7-N22',from:'new',sec:3,kind:'multi',form:'Generated: select all (zero, one or more)',src:'book activity 7.3.5',ansFrom:'ours',imp:1,keyWhy:'The router mount path prefixes every route; express.json needs the JSON header.',
 prompt:'<p>The server runs <code>app.use(express.json())</code>, defines <code>router.get("/songs", ...)</code> sending an array of two songs and <code>router.post("/songs", ...)</code> that logs <code>req.body</code> and calls <code>res.sendStatus(201)</code>, then <code>app.use("/api", router)</code>. Which statements are true? Select all that apply.</p>',
 o:['<code>GET /songs</code> gets 404.','<code>GET /api/songs</code> gets an array of two songs.','<code>router.get("/songs", ...)</code> could be replaced by <code>app.get("/api/songs", ...)</code> with the same results.','A POST with <code>Content-Type: text/plain</code> logs the song object.','<code>res.sendStatus(201)</code> sends the new song as JSON.'],a:[0,1,2],
 why:'The mount adds /api to every router path, so /songs alone matches nothing, and writing the full path on app gives the same route. express.json ignores a text/plain body (req.body stays undefined), and sendStatus(201) sends only the text "Created".'},

{id:'W7-N16',from:'new',sec:3,kind:'mcq',form:'Generated: output prediction',src:'book activity 7.4.2',ansFrom:'ours',imp:1,keyWhy:'The status code is whatever the route sends; null is not a 404.',
 prompt:'<p><code>66901e8c09a55e28d1acc296</code> is a valid ObjectId, but no song has it. What does <code>GET /api/songs/66901e8c09a55e28d1acc296</code> get from this route?</p>'+ch7_q(ch7_QGETID),
 o:['404 Not Found','400 with a cast error','200 with the body <code>null</code>','200 with the body <code>[]</code>'],a:2,
 why:'findById resolves to null, and the route sends whatever it got with the default status 200. Nothing in this code ever sends 404.',
 whyNot:{0:'Only code that checks for null and calls res.sendStatus(404) would do that.',1:'The id is a valid ObjectId, so nothing throws.',3:'findById returns one document or null, never an array.'}},

{id:'W7-N17',from:'new',sec:3,kind:'fill',form:'Generated: output prediction',src:'book activity 7.4.2',ansFrom:'ours',
 prompt:'<p>The GET route builds <code>{ genre: req.query.genre }</code> only <code>if (req.query.genre)</code>, then sends <code>await Song.find(query)</code>; the GET <code>/:id</code> route is the one above. The database holds five songs, three of them funk, none rap. What does each request get?</p>',
 parts:[{label:'<code>GET /api/songs?genre=rap</code>',sel:['404 Not Found','200 with <code>[]</code>','200 with <code>null</code>','200 with all five songs'],a:1},
  {label:'<code>GET /api/songs?Genre=funk</code>',sel:['200 with the three funk songs','200 with <code>[]</code>','200 with all five songs','400 Bad Request'],a:2},
  {label:'<code>GET /api/songs/someid</code>',sel:['400 with a cast error','200 with <code>null</code>','404 Not Found','500 Internal Server Error'],a:0}],
 why:'No rap song: find gives an empty array, still 200. Query keys are case-sensitive, so <code>req.query.genre</code> is undefined, the filter is skipped and every song comes back. "someid" cannot be cast to an ObjectId, findById throws, and the catch sends 400.'},

{id:'W7-N18',from:'new',sec:3,kind:'multi',form:'Generated: select all (zero, one or more)',src:'book activity 7.4.3',ansFrom:'ours',
 prompt:'<p>Using this PUT route and the Song schema (popularity: min 1, max 10), which requests get 204? The song Hello exists. Select all that apply.</p>'+ch7_q(ch7_QPUT),
 o:['PUT to Hello\'s id with <code>{ "title": "Hello" }</code>, its current title','PUT to a valid id that no song has','PUT to <code>/api/songs/someid</code>','PUT to Hello\'s id with <code>{ "title": "Hello There!" }</code>','PUT to Hello\'s id with <code>{ "popularity": 50 }</code>'],a:[0,3,4],
 why:'The route only checks matchedCount. Hello is matched whether or not anything changes, so the same title still gets 204. updateOne does not run schema validators by default, so popularity 50 is stored and answered with 204. A missing id gives matchedCount 0 (404); "someid" throws a CastError (400).'},

{id:'W7-N19',from:'new',sec:3,kind:'mcq',form:'Generated: output prediction',src:'book activity 7.4.4',ansFrom:'ours',imp:1,keyWhy:'204 for success, 404 when deletedCount is 0.',
 prompt:'<p>The DELETE route sends 404 when <code>deletedCount === 0</code>, 204 otherwise, and 400 from its catch. The same request for an existing song is sent twice. What are the two status codes?</p>',
 o:['204, then 204','204, then 404','200, then 404','204, then 400'],a:1,
 why:'The first DELETE removes the song: deletedCount 1, so 204 with no body. The second finds nothing to delete: deletedCount 0, so 404.',
 whyNot:{0:'The data ends the same after both, but the route looks at deletedCount, which is 0 the second time.',2:'The route sends 204 No Content, not 200.',3:'The id is still a valid ObjectId; nothing throws.'}},

/* ---------- fetch ---------- */
{id:'W7-N15',from:'new',sec:4,kind:'order',form:'Generated: ordering',src:'book activity 7.5.3 (animation steps)',ansFrom:'ours',
 prompt:'<p>Put the steps of loading songs.html in the order they happen.</p>',
 items:['The browser renders songs.html with an empty list','fetch() sends GET /api/songs','The router\'s GET route calls Song.find(query)','res.json() sends the songs as a JSON array','response.json() parses the body into an array','The for-of loop fills the list with &lt;li&gt; items'],
 why:'The page comes first, then its script fetches the data; the server reads MongoDB and answers with JSON, which the page parses and turns into list items.'},

{id:'W7-N23',from:'new',sec:4,kind:'fill',form:'Generated: near-miss access',src:'book activity 7.5.3',ansFrom:'ours',
 prompt:'<p>Fill in each blank.</p>'+ch7_q(['const r1 = await fetch("/api/songs");','const songs = await r1.json();','console.log(____);   // the first song\'s artist','','const r2 = await fetch("/api/songs/" + id);','const song = await r2.json();','console.log(____);   // this song\'s popularity']),
 parts:[{label:'First blank',sel:['songs.artist','songs[0].artist','songs.artist[0]','songs[0]["Artist"]'],a:1},{label:'Second blank',sel:['song[0].popularity','popularity.song','song.popularity','songs.popularity'],a:2}],
 why:'/api/songs sends an array, so the first song is <code>songs[0]</code>. /api/songs/:id sends one object, so its field is read directly.'},

{id:'W7-N20',from:'new',sec:4,kind:'mcq',form:'Generated: near-miss syntax',src:'book activity 7.5.4',ansFrom:'ours',
 prompt:'<p>The page sends a song to the Music API (which uses <code>express.json()</code>) without a Content-Type header. What does the API answer?</p>'+ch7_q(['const response = await fetch("/api/songs", {','   method: "POST",','   body: JSON.stringify({ title: "Hello", artist: "Adele" })','});']),
 o:['400 with a validation error: title is required','201 with the new song','404 Not Found','201, but the song is stored with no fields'],a:0,
 why:'Without the header the string is sent as text/plain. express.json skips it, so req.body is undefined, Song.create gets no title, and the route\'s catch sends 400.',
 whyNot:{1:'The JSON text never reaches req.body.',2:'POST /api/songs has a route; only the body is wrong.',3:'title is required, so nothing is stored at all.'}},

{id:'W7-N21',from:'new',sec:4,kind:'mcq',form:'Generated: output prediction',src:'book activity 7.5.3',ansFrom:'ours',imp:1,keyWhy:'fetch resolves on 404; response.ok is the check.',
 prompt:'<p>No song has this id, so the Music API answers 404. What is true right after the <code>await</code>?</p>'+ch7_q(['const response = await fetch("/api/songs/66901e8c09a55e28d1acc296", {','   method: "DELETE"','});']),
 o:['fetch has thrown, so the next line never runs','<code>response</code> is <code>null</code>','<code>response.ok</code> is <code>false</code>','<code>response.ok</code> is <code>true</code>, since an answer arrived'],a:2,
 why:'fetch resolves for every HTTP answer. <code>response.ok</code> is true only for status 200 to 299, so a 404 gives false.',
 whyNot:{0:'fetch rejects only when no answer arrives at all, such as a server that is down.',1:'fetch always resolves to a Response object.',3:'ok tells whether the status is in 200 to 299, not whether an answer came.'}},

{id:'W7-N24',from:'new',sec:4,kind:'written',form:'Generated: fix the code',src:'book activity 7.5.4',ansFrom:'ours',
 prompt:'<p>This function should add the song through the Music API, but the API answers 400 every time. Rewrite the fetch call so the song is created.</p>'+ch7_q(['async function addSong(song) {','   const response = await fetch("/api/songs", {','      method: "POST",','      body: song','   });','}']),
 model:'<pre class="code">const response = await fetch("/api/songs", {\n   method: "POST",\n   headers: { "Content-Type": "application/json" },\n   body: JSON.stringify(song)\n});</pre>',
 points:['Add the header "Content-Type": "application/json" so express.json parses the body','Send JSON.stringify(song), not the object itself (an object is sent as the text [object Object])'],
 why:'Running the fixed call against the Music API answers 201 with the new song and its _id.'},

{id:'W7-N25',from:'new',sec:2,kind:'written',form:'Generated: write the code',src:'book activity 7.1.6',ansFrom:'ours',
 prompt:ch7_QHEROES+'<p>Write one awaited Mongoose call that adds 1 to the stamina of every hero.</p>',
 model:'<pre class="code">await SuperHero.updateMany({}, { $inc: { stamina: 1 } });</pre>',
 points:['updateMany with the empty filter {} reaches every hero (updateOne would change only Wonder Woman)','$inc adds 1; $set: { stamina: 1 } would set both to 1'],
 why:'Running it gives matchedCount 2 and modifiedCount 2: Wonder Woman 10, Green Lantern 6.'}
);
