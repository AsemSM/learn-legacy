/* SWE 363 Chapter 8: Authentication and a full MERN app. Practice items, all generated (from:'new') in the exam's trap
   families and seeded from the textbook's activities (src, private). Every key was run: _verify/practice-keys.js (Node 24,
   Express 5.3.0, jwt-simple 0.6.1, bcryptjs 3.0.3, Mongoose 9.13.6 and 6.13.15 on MongoDB 8) and _verify/run-client-keys.js
   (the book's React client in jsdom). See _verify/KEYS.md. */
var QB_INFO={title:'Practice questions',chapter:'Chapter 8',skipped:''};
function ch8_q(lines){return '<pre class="code">'+ch8_esc(lines.join('\n'))+'</pre>'}
var ch8_QWX=['app.get("/weather", function(req, res) {','   const params = new URLSearchParams({','      zip: 90210, units: "imperial", appid: "WRONGKEY"});','   fetch("http://api.openweathermap.org/data/2.5/weather?" + params)','      .then(response => response.json())','      .then(data => {','         res.render("weather", { data: data, zip: 90210 });','      })','      .catch(error => console.log(error))','});'];
var ch8_QSTATUS=['router.get("/status", function(req, res) {','   if (!req.headers["x-auth"]) {','      return res.status(401).json({error: "Missing X-Auth header"});','   }','   const token = req.headers["x-auth"];','   try {','      const decoded = jwt.decode(token, secret);','      res.json({status: "Enjoying a beautiful day!"});','   }','   catch (ex) {','      res.status(401).json({ error: "Invalid JWT" });','   }','});'];
var ch8_QDELCB=['router.delete("/:id", function(req, res) {','   Message.deleteOne({ _id: req.params.id }, function(err, result) {','      if (err) {','         res.status(400).send(err);','      }','      else if (result.matchedCount === 0) {','         res.sendStatus(404);','      }','      else {','         res.sendStatus(204);','      }','   });','});'];
var ch8_QGETCB=['router.get("/:id", function(req, res) {','   Message.findById(req.params.id, function(err, message) {','      if (err) {','         res.status(400).send(err);','      }','      else if (message === null) {','         res.sendStatus(404);','      }','      else {','         res.json(message);','      }','   });','});'];

QB.push(
/* ---------- A server calls an API ---------- */
{id:'W8-N1',from:'new',sec:1,kind:'mcq',form:'Generated: concept',src:'book section text 8.1 (calling the API from the web server)',ansFrom:'ours',
 prompt:'<p>The weather page could call OpenWeatherMap straight from the browser. Why does the example call it from the Express route instead?</p>',
 o:['Browsers cannot send a GET request to another domain','<code>fetch</code> is only available in Node 18 and later','The API key stays in server code, never sent to visitors','OpenWeatherMap answers only requests from port 8080'],a:2,
 miss:{0:{why:'That expects browsers to block any cross-domain GET. They can send it; the issue is what the code reveals.',tag:'cors-blocks-request'},1:{why:'That points at a version detail. The reason is where the key ends up.',tag:'apikey-in-browser'},3:{why:'That invents a port rule. The API answers any port.',tag:'apikey-in-browser'}},
 why:'Code that runs in the browser is downloaded by every visitor, so a key in it is public. In the route, the key never leaves the server.',
 whyNot:{0:'Browsers can send cross-origin GET requests; whether the page may read the answer depends on CORS headers, not on the domain alone.',1:'Browsers have had fetch for years; Node 18 is when Node got it.',3:'The API does not care which port the caller uses; it checks the appid key.'}},

{id:'W8-N2',from:'new',sec:1,kind:'mcq',form:'Generated: output prediction',src:'book activity 8.1.4',ansFrom:'ours',
 prompt:'<p>The key is wrong, so OpenWeatherMap answers <code>401</code> with <code>{"cod":401,"message":"Invalid API key..."}</code>. weather.pug reads <code>data.main.temp</code>. What does the browser get for <code>GET /weather</code>?</p>'+ch8_q(ch8_QWX),
 o:['The API\'s 401 JSON, passed through','A 500 error page from Express','The weather page with blank values','No response: .catch logs, nothing is sent'],a:1,
 miss:{0:{why:'That expects the route to pass the API\'s answer through. It renders a page with it.',tag:'passthrough-error'},2:{why:'That expects a template to print blanks for missing data. Reading a field of undefined throws.',tag:'template-blank-undefined'},3:{why:'That expects a 401 to reject fetch. fetch rejects only when no reply arrives at all.',tag:'404-throws'}},
 why:'fetch rejects only when no response arrives; a 401 is a response, so both then callbacks run. <code>data.main</code> is undefined, Pug throws while rendering, and Express sends its 500 page.',
 whyNot:{0:'The route never forwards the API\'s answer; it only calls res.render.',2:'Pug does not print blanks for a missing object: reading <code>temp</code> of undefined throws.',3:'.catch would run only if fetch or a then callback rejected; the render error is caught by Express and becomes a 500 page.'}},

/* ---------- Tokens ---------- */
{id:'W8-N3',from:'new',sec:2,kind:'multi',form:'Generated: select all (zero, one or more)',src:'book activities 8.2.3, 8.2.4',ansFrom:'ours',imp:1,keyWhy:'The JWT idea in one item: readable payload, signature check, secret.',
 prompt:'<p>The server signs <code>{"username":"bsmith"}</code> with jwt-simple and the secret <code>supersecret</code>. Which statements are true? Select all that apply.</p>',
 o:['Anyone holding the token can read <code>bsmith</code> from its middle part.','Changing one character of the token makes <code>jwt.decode</code> throw.','The header part is encrypted with the secret.','Whoever knows the secret can make tokens the server accepts.','For a changed token, <code>jwt.decode</code> returns <code>null</code>.'],a:[0,1,3],
 miss:{0:{why:'Leaving this out treats base64 as encryption. Anyone can decode the payload.',tag:'jwt-encrypted'},1:{why:'Leaving this out expects a small change to slip through. Any change breaks the signature.',tag:'jwt-editable'},2:{why:'That treats base64 as encryption. Header and payload are only encoded.',tag:'jwt-encrypted'},3:{why:'Leaving this out forgets what the secret is for: it is the only thing that makes a signature valid.',tag:'secret-role'},4:{why:'That expects decode to fail quietly. It throws.',tag:'decode-returns-null'}},
 why:'Header and payload are only base64url encoded. The signature covers both, so any change fails the check, and decode throws rather than returning null. The secret is the only thing that makes a signature valid.'},

{id:'W8-N4',from:'new',sec:2,kind:'mcq',form:'Generated: near-miss behaviour',src:'book Figure 8.2.1 (jwt-simple)',ansFrom:'ours',
 prompt:'<p>A client changes the payload of its token from bsmith to jwhite and sends it back. What does <code>jwt.decode(token, secret)</code> do on the server?</p>',
 o:['Throws an error','Returns <code>null</code>','Returns <code>{ username: "jwhite" }</code>','Returns <code>false</code>'],a:0,
 miss:{1:{why:'That expects decode to fail quietly. It throws.',tag:'decode-returns-null'},2:{why:'That expects the payload to be editable. Any change breaks the signature.',tag:'jwt-editable'},3:{why:'That expects decode to report a boolean. It returns the payload or throws.',tag:'decode-returns-null'}},
 why:'The recomputed signature no longer matches, and jwt-simple throws <code>Error: Signature verification failed</code>. That is why the route wraps decode in try and catch.',
 whyNot:{1:'jwt-simple never returns null for a bad token; it throws.',2:'That would mean the change went unnoticed; the signature check prevents exactly this.',3:'decode returns the payload object or throws; it has no false result.'}},

{id:'W8-N5',from:'new',sec:2,kind:'fill',form:'Generated: request and response',src:'book activity 8.2.5',ansFrom:'ours',imp:1,keyWhy:'Status codes and messages of a token-protected route, read from code.',
 prompt:'<p>The route below is mounted at <code>/api</code>. Pick the response to each <code>GET /api/status</code>.</p>'+ch8_q(ch8_QSTATUS),
 parts:[{miss:{1:{why:'That expects a missing header to reach decode. The first check catches it.',tag:'header-check-order'},2:{why:'That treats a failed check as a missing route. The route exists and answers 401.',tag:'auth-fail-404'},3:{why:'That expects the check to let an empty request through.',tag:'token-ignored'}},label:'No X-Auth header',sel:['401 Missing X-Auth header','401 Invalid JWT','404 Not Found','200 with the status'],a:0},
  {miss:{0:{why:'That treats a username as a token. A JWT has three dotted parts.',tag:'username-as-token'},1:{why:'That expects a header with any value to be missing. jwhite is there, just not a token.',tag:'header-check-order'},3:{why:'That treats a failed check as a missing route. The route exists and answers 401.',tag:'auth-fail-404'}},label:'<code>X-Auth: jwhite</code>',sel:['200 with the status','401 Missing X-Auth header','401 Invalid JWT','404 Not Found'],a:2},
  {miss:{0:{why:'That expects a real token to fail. It decodes, so the route answers.',tag:'token-ignored'},2:{why:'That expects the header to be missing. The token is sent in it.',tag:'header-check-order'},3:{why:'That expects a read to report "created". A GET answers 200.',tag:'verb-status-map'}},label:'<code>X-Auth:</code> bsmith\'s token from /api/auth',sel:['401 Invalid JWT','200 with the status','401 Missing X-Auth header','201 Created'],a:1}],
 why:'An absent header fails the first check. A username is not a token: decode throws "Not enough or too many segments", and the catch sends 401 Invalid JWT. A real token decodes, and the route answers 200.'},

{id:'W8-N6',from:'new',sec:2,kind:'mcq',form:'Generated: output prediction',src:'book activity 8.2.8',ansFrom:'ours',
 prompt:'<p>Nobody has logged in, so localStorage has no <code>token</code> key. <code>displayStatus()</code> runs and sends <code>headers: { "X-Auth": localStorage.getItem("token") }</code> to the route above. What does the server answer?</p>',
 o:['401 Missing X-Auth header','401 Invalid JWT','200 with the status','The request is not sent'],a:1,
 miss:{0:{why:'That expects a null value to drop the header. A header value is text, so it becomes "null".',tag:'null-header-dropped'},2:{why:'That expects a missing token to pass. "null" is not a valid token.',tag:'token-ignored'},3:{why:'That expects fetch to refuse a null header. It sends the text "null".',tag:'null-header-dropped'}},
 why:'getItem returns null, and a header value is always text, so the request carries <code>X-Auth: null</code>. The header exists, decode throws on "null", and the catch answers 401 Invalid JWT.',
 whyNot:{0:'The header is present: fetch turns null into the four letters "null".',2:'"null" is not a valid token.',3:'fetch sends the request; nothing checks the value first.'}},

{id:'W8-N7',from:'new',sec:2,kind:'mcq',form:'Generated: near-miss syntax',src:'book activity 8.2.8',ansFrom:'ours',
 prompt:'<p>Which line sends the stored token the way the <code>/api/status</code> route expects?</p>',
 o:['<code>fetch("/api/status", { body: { "X-Auth": localStorage.getItem("token") } })</code>','<code>fetch("/api/status", { headers: { "X-Auth": localStorage.token() } })</code>','<code>fetch("/api/status", { headers: { "X-Auth": localStorage.getItem("token") } })</code>','<code>fetch("/api/status", { headers: { "Authorization": localStorage.getItem("token") } })</code>'],a:2,
 miss:{0:{why:'That puts the token in the body. The route reads a header.',tag:'token-in-body'},1:{why:'That calls localStorage like a function. Stored values are read with getItem.',tag:'localstorage-api'},3:{why:'That uses a different header name. The route reads X-Auth.',tag:'auth-header-name'}},
 why:'The route reads the header <code>x-auth</code> (names are case-insensitive), and the token is stored under the key "token".',
 whyNot:{0:'A GET request cannot have a body: fetch throws a TypeError before sending.',1:'<code>localStorage.token</code> is a string, not a function; calling it throws "is not a function".',3:'The route never reads Authorization, so it answers 401 Missing X-Auth header.'}},

{id:'W8-N8',from:'new',sec:2,kind:'tf',form:'Generated: true or false',src:'book activity 8.2.8',ansFrom:'ours',
 prompt:'<p>About <code>login()</code> and <code>displayStatus()</code>, starting with empty localStorage. True or false?</p>',
 st:[{miss:{why:'That expects a failed login to store something. Only an ok login stores the token.',tag:'store-on-failure'},t:'Nothing is stored in localStorage until a login succeeds.',a:true,why:'setItem runs only inside <code>if (response.ok)</code>.'},
  {miss:{why:'That expects a failed login to store the error. Only an ok login stores the token.',tag:'store-on-failure'},t:'A login with the wrong password stores the server\'s error message as the token.',a:false,why:'A 401 makes response.ok false, so setItem never runs.'},
  {miss:{why:'That expects the server to remember a logged-in browser. Without the token, requests are refused.',tag:'server-remembers-login'},t:'After <code>localStorage.removeItem("token")</code>, displayStatus can no longer get the statuses.',a:true,why:'getItem now returns null, the header carries "null", and the server answers 401.'},
  {miss:{why:'That treats localStorage like page memory. It survives a reload.',tag:'localstorage-lost-on-reload'},t:'The token survives a page reload.',a:true,why:'localStorage keeps its values per site until they are removed.'}],
 why:'localStorage holds the token only after an ok login, keeps it across reloads, and removeItem is a logout as far as the API is concerned.'},

/* ---------- Password hashing ---------- */
{id:'W8-N9',from:'new',sec:3,kind:'multi',form:'Generated: select all (zero, one or more)',src:'book activity 8.3.5',ansFrom:'ours',imp:1,keyWhy:'What bcrypt hashSync returns and why compareSync is needed.',
 prompt:'<p>About <code>const hash = bcrypt.hashSync("opensesame", 10);</code> with bcryptjs. Select all that apply.</p>',
 o:['Running the line twice gives two different strings.','<code>hash</code> is 60 characters long.','The <code>10</code> is the cost factor.','With the salt, the hash can be decrypted back to the password.','<code>compareSync</code> needs the salt passed in separately.'],a:[0,1,2],
 miss:{0:{why:'Leaving this out expects the same input to give the same hash. Each call uses a new random salt.',tag:'hash-same-each-time'},1:{why:'Leaving this out doubts the fixed length. A bcrypt hash is always 60 characters.',tag:'bcrypt-length'},2:{why:'Leaving this out reads 10 as a salt length. It is the cost factor.',tag:'bcrypt-cost'},3:{why:'That treats a hash as reversible. Nothing decrypts it.',tag:'hash-reversible'},4:{why:'That expects the salt to be stored separately. It sits inside the hash string.',tag:'salt-separate'}},
 why:'Each call makes a new random salt, which is stored inside the 60-character string together with the cost. That is why compareSync needs only the password and the hash. A hash is one-way: nothing decrypts it.'},

{id:'W8-N10',from:'new',sec:3,kind:'mcq',form:'Generated: output prediction',src:'book activity 8.3.5',ansFrom:'ours',
 prompt:'<p>What does this print?</p>'+ch8_q(['const hash = bcrypt.hashSync("qwerty", 10);','if (bcrypt.compareSync("Qwerty", hash)) {','   console.log("Same!");','}','else {','   console.log("Not the same");','}']),
 o:['Same!','Not the same','It throws: the salts differ','It prints the hash'],a:1,
 miss:{0:{why:'That expects password checks to ignore letter case. Q and q differ.',tag:'password-case'},2:{why:'That expects compareSync to fail on a new salt. It reads the salt from the hash.',tag:'salt-separate'},3:{why:'That expects compareSync to print the hash. It returns true or false.',tag:'compare-returns-hash'}},
 why:'Q and q are different characters, so the hashes differ and compareSync returns false.',
 whyNot:{0:'Hashing is case-sensitive; "Qwerty" is a different password.',2:'compareSync reads the salt from the stored hash; there is no second salt to clash.',3:'Only one of the two console.log calls runs, and neither prints the hash.'}},

{id:'W8-N11',from:'new',sec:3,kind:'mcq',form:'Generated: concept',src:'book section text 8.3 (password hashing)',ansFrom:'ours',
 prompt:'<p>A team suggests encrypting passwords with AES before saving them, instead of hashing. What is the main problem?</p>',
 o:['AES output is too long for a MongoDB string field','The key must sit on the same server, so a breach can decrypt them','Encrypted passwords cannot be compared at login','AES cannot encrypt passwords shorter than 16 characters'],a:1,
 miss:{0:{why:'That points at storage size. The problem is the key.',tag:'encryption-size'},2:{why:'That expects encrypted passwords to be uncomparable. They can be decrypted, which is the problem.',tag:'encryption-uncomparable'},3:{why:'That invents a length limit. AES pads short input.',tag:'encryption-size'}},
 why:'Encryption is built to be reversed. The app needs the key to check logins, so it lives where the data lives, and one breach gives both. A hash has no key to steal.',
 whyNot:{0:'MongoDB strings hold far more than any ciphertext of a password.',2:'They can: decrypt and compare, or encrypt the attempt. Comparing is not the problem; reversibility is.',3:'AES pads short input; length is not a limit.'}},

{id:'W8-N12',from:'new',sec:3,kind:'fill',form:'Generated: code reading',src:'book activity 8.3.6',ansFrom:'ours',
 prompt:'<p>The users API stores <code>bcrypt.hashSync(req.body.password, 10)</code> in <code>POST /api/user</code>, and <code>POST /api/auth</code> answers 401 <code>{"error":"Bad username"}</code> when no user is found, 401 <code>{"error":"Bad password"}</code> when <code>compareSync</code> is false, else a JWT.</p>',
 parts:[{miss:{0:{why:'That hashes at login. Login compares; registration hashes.',tag:'hash-vs-compare'},2:{why:'That checks a token at login. Login checks the password and then issues a token.',tag:'decode-at-login'},3:{why:'That expects bcrypt to decrypt. A hash is one-way.',tag:'hash-reversible'}},label:'Logging in with the right password calls',sel:['bcrypt.hashSync()','bcrypt.compareSync()','jwt.decode()','bcrypt.decrypt()'],a:1},
  {miss:{0:{why:'That expects a failed login to succeed with a message. It is 401.',tag:'auth-fail-200'},1:{why:'That treats a failed login as a missing route. The route exists and answers 401.',tag:'auth-fail-404'},3:{why:'That mixes up 401 and 403. Failing to prove who you are is 401.',tag:'401-vs-403'}},label:'Status when the password is wrong',sel:['200','404','401','403'],a:2},
  {miss:{0:{why:'That expects a missing user to fail the password check. The username check comes first.',tag:'header-check-order'},1:{why:'That expects the fields to be missing. They are sent; the user is not found.',tag:'header-check-order'},3:{why:'That expects a token check at login. Login issues tokens.',tag:'decode-at-login'}},label:'Body when the username is not in the database',sel:['{"error":"Bad password"}','{"error":"Missing username and/or password"}','{"error":"Bad username"}','{"error":"Invalid JWT"}'],a:2}],
 why:'Login compares, registration hashes. Both failures answer 401; only the message tells "no such user" from "wrong password".'},

/* ---------- Message Board: back end ---------- */
{id:'W8-N13',from:'new',sec:4,kind:'fill',form:'Generated: which file (booklet)',src:'book activity 8.4.3',ansFrom:'ours',imp:1,keyWhy:'Which file holds what: the commonest booklet question.',
 prompt:'<p>In <code>mern-server</code>, which file holds each line?</p>',
 parts:[{miss:{1:{why:'That puts the port in the connection file. db.js only connects.',tag:'handler-place'},2:{why:'That puts the port in the model. The model defines data.',tag:'handler-place'},3:{why:'That puts the port in the routes file. server.js starts Express.',tag:'handler-place'}},label:'<code>const port = 8000;</code>',sel:['server.js','db.js','models/message.js','api/messages.js'],a:0},
  {miss:{0:{why:'That puts the connection in the server file. This app keeps it in db.js.',tag:'handler-place'},1:{why:'That puts the connection in the model. The model defines data.',tag:'handler-place'},3:{why:'That puts the connection in the routes file. Routes only handle requests.',tag:'handler-place'}},label:'<code>mongoose.connect("mongodb://localhost/message_db")</code>',sel:['server.js','models/message.js','db.js','api/messages.js'],a:2},
  {miss:{0:{why:'That puts field rules in the routes. They live in the schema.',tag:'rules-in-route'},2:{why:'That puts field rules in the connection file. db.js only connects.',tag:'rules-in-route'},3:{why:'That puts field rules in the server file. They live in the schema.',tag:'rules-in-route'}},label:'<code>text: { type: String, required: true }</code>',sel:['api/messages.js','models/message.js','db.js','server.js'],a:1},
  {miss:{0:{why:'That puts handlers in the model. The model defines data, not routes.',tag:'handler-place'},1:{why:'That puts handlers in server.js. It only mounts the router.',tag:'handler-place'},2:{why:'That puts handlers in the connection file. db.js only connects.',tag:'handler-place'}},label:'<code>router.put("/:id", ...)</code>',sel:['models/message.js','server.js','db.js','api/messages.js'],a:3}],
 why:'server.js sets up Express and the port, db.js connects, the model file holds the schema, and api/messages.js holds the routes.'},

{id:'W8-N14',from:'new',sec:4,kind:'fill',form:'Generated: status codes (booklet)',src:'book activity 8.4.4',ansFrom:'ours',imp:1,keyWhy:'The Message Board API contract.',
 prompt:'<p>Pick the status code the Message Board server answers.</p>',
 parts:[{miss:{0:{why:'That gives a create the plain OK. Creating answers 201.',tag:'verb-status-map'},2:{why:'That gives a create the empty reply of an update. Creating answers 201.',tag:'verb-status-map'},3:{why:'That expects a valid message to fail. Both fields are present.',tag:'required-filled'}},label:'<code>POST /api/messages</code> with a valid username and text',sel:['200','201','204','400'],a:1},
  {miss:{0:{why:'That gives an update the plain OK. This API answers 204.',tag:'verb-status-map'},1:{why:'That treats an update as a create.',tag:'put-creates'},3:{why:'That expects an existing message to be missing.',tag:'matched-vs-modified'}},label:'<code>PUT /api/messages/:id</code> that updates an existing message',sel:['200','201','204','404'],a:2},
  {miss:{0:{why:'That treats a valid but unused id as invalid. It passes the cast and finds nothing.',tag:'cast-vs-null'},2:{why:'That gives a failed read the empty reply of an update.',tag:'verb-status-map'},3:{why:'That expects a missing message to crash the server. The route handles null.',tag:'caught-reaches-express'}},label:'<code>GET /api/messages/627d2e50fc4ebd4933877aae</code>, no such message',sel:['400','404','204','500'],a:1},
  {miss:{0:{why:'That treats any unknown id as "not stored". An id that is not a valid ObjectId fails before the search.',tag:'cast-vs-null'},1:{why:'That expects a thrown error to reach Express. The route handles err itself.',tag:'caught-reaches-express'},3:{why:'That expects any id to be read. "abc" cannot be cast.',tag:'cast-vs-null'}},label:'<code>GET /api/messages/abc</code>',sel:['404','500','400','200'],a:2}],
 why:'POST answers 201 with the saved document; PUT and DELETE answer 204 with no body; a well-formed absent id is 404; "abc" is not an ObjectId, so findById fails with a CastError and the route sends 400.'},

{id:'W8-N15',from:'new',sec:4,kind:'mcq',form:'Generated: output prediction (callback code)',src:'book Figure 8.4.3 (api/messages.js), run on Mongoose 6',ansFrom:'ours',
 prompt:'<p>The route as printed, on Mongoose 6. A client sends <code>DELETE /api/messages/:id</code> for the same existing message twice. What does the <b>second</b> request get?</p>'+ch8_q(ch8_QDELCB),
 o:['404 Not Found','400 with a CastError','204 No Content','500 Internal Server Error'],a:2,
 miss:{0:{why:'That expects deleteOne to report matchedCount. Its result has deletedCount only.',tag:'result-fields'},1:{why:'That expects a valid id to fail the cast. The id is well formed.',tag:'cast-vs-null'},3:{why:'That expects a missing field to crash the route. undefined === 0 is simply false.',tag:'result-fields'}},
 why:'deleteOne reports <code>{ acknowledged: true, deletedCount: 0 }</code>. It has no matchedCount, so <code>undefined === 0</code> is false and the else branch sends 204 again.',
 whyNot:{0:'404 would need matchedCount to be 0; that field does not exist on a delete result.',1:'The id is well formed; only a malformed id gives err.',3:'Nothing throws; the route answers normally.'}},

{id:'W8-N16',from:'new',sec:4,kind:'mcq',form:'Generated: output prediction (callback code)',src:'book Figure 8.4.3 (api/messages.js), run on Mongoose 6',ansFrom:'ours',
 prompt:'<p>The route as printed, on Mongoose 6. What does <code>GET /api/messages/abc</code> answer?</p>'+ch8_q(ch8_QGETCB),
 o:['400 with the CastError as JSON','404 Not Found','200 with <code>null</code>','500 Internal Server Error'],a:0,
 miss:{1:{why:'That treats any unknown id as "not stored". An id that is not a valid ObjectId fails before the search.',tag:'cast-vs-null'},2:{why:'That expects the search to run. "abc" cannot be cast to an ObjectId.',tag:'cast-vs-null'},3:{why:'That expects a thrown error to reach Express. The callback gets err and handles it.',tag:'caught-reaches-express'}},
 why:'"abc" cannot be cast to an ObjectId, so Mongoose calls the callback with <code>err</code> set; the first branch sends 400 and the error object.',
 whyNot:{1:'404 is for a well-formed id with no document; here the query fails before searching.',2:'The callback gets an error, not a null message, and nothing sends 200 with null.',3:'The error reaches the callback and is answered there.'}},

/* ---------- Message Board: front end ---------- */
{id:'W8-N17',from:'new',sec:5,kind:'fill',form:'Generated: which line (booklet)',src:'book activity 8.6.1',ansFrom:'ours',imp:1,keyWhy:'MessageList state and effect: spinner first, then cards.',
 prompt:'<p>In MessageList (below), answer for the visit to <code>/</code>.</p>'+ch8_q(ch8_LIST.slice(4,22)),
 parts:[{miss:{0:{why:'That expects state to start empty as null. It starts as the [] passed to useState.',tag:'usestate-initial'},2:{why:'That expects state to start undefined. It starts as the [] passed to useState.',tag:'usestate-initial'},3:{why:'That expects the data before the first render. The effect loads it afterwards.',tag:'effect-before-render'}},label:'<code>messages</code> on the first render',sel:['null','[]','undefined','the server\'s array'],a:1},
  {miss:{0:{why:'That credits the data. The spinner is controlled by isLoading.',tag:'spinner-flag'},1:{why:'That credits starting the load. The spinner goes only when isLoading turns false.',tag:'spinner-flag'},3:{why:'That credits the request. The spinner is controlled by isLoading.',tag:'spinner-flag'}},label:'The line that makes the spinner disappear',sel:['setMessages(messages);','getAllMessages();','setIsLoading(false);','const messages = await getMessages();'],a:2},
  {miss:{0:{why:'That expects effects to run before rendering. They run after a render.',tag:'effect-before-render'},2:{why:'That ignores the empty dependency list. [] runs the effect once.',tag:'effect-runs-every-render'},3:{why:'That expects the effect to follow its own data. [] lists nothing to follow.',tag:'deps-change'}},label:'When the effect function runs',sel:['before the first render','after the first render','on every render','only when messages changes'],a:1}],
 why:'useState([]) and useState(true) give the first render a spinner. The effect with <code>[]</code> runs after that render, loads the array, and setIsLoading(false) swaps the spinner for the cards.'},

{id:'W8-N18',from:'new',sec:5,kind:'order',form:'Generated: ordering (booklet)',src:'book activities 8.4.1, 8.6.2',ansFrom:'ours',
 prompt:'<p>The user fills in the AddMessage form and clicks Add. Put the hops in order.</p>',
 items:['handleSubmit calls event.preventDefault()','addMessage(message) calls fetch','POST /api/messages reaches the server','express.json() fills req.body','router.post("/") saves new Message(req.body)','The server answers 201','navigate("/") shows MessageList','GET /api/messages loads the list with the new card'],
 miss:{0:{why:'Moving preventDefault later assumes the page may reload first. It is the first thing the handler does.',tag:'request-cycle-order'},1:{why:'Moving the fetch assumes it runs outside the submit handler.',tag:'request-cycle-order'},2:{why:'Moving the request assumes it arrives before it is sent.',tag:'request-cycle-order'},3:{why:'Moving the parser assumes the route runs before the body is parsed. Middleware added first runs first.',tag:'middleware-order'},4:{why:'Moving the save assumes it happens before the body is parsed or after the answer.',tag:'request-cycle-order'},5:{why:'Moving the 201 assumes the server answers before saving.',tag:'request-cycle-order'},6:{why:'Moving the navigation earlier assumes the app leaves before the awaited reply.',tag:'request-cycle-order'},7:{why:'Moving the reload earlier assumes the list loads before the app goes home.',tag:'request-cycle-order'}},
 why:'The click submits the form, the component calls MessageApi, the request passes the parser to the route, the model saves it, and only after the awaited 201 does the app go home and reload the list.'},

{id:'W8-N19',from:'new',sec:5,kind:'mcq',form:'Generated: what the screen shows (booklet)',src:'book activity 8.6.2',ansFrom:'ours',imp:1,keyWhy:'MessageApi returns null on errors and nobody checks: the screen does not report failures.',
 prompt:'<p>On <code>/add</code>, both boxes are empty and the user clicks Add. What happens?</p>',
 o:['No request is sent; the button does nothing','A POST is sent; the form shows an error message','No request is sent; the app goes back to the list','A POST is sent; the list shows with no new card'],a:3,
 miss:{0:{why:'That expects the form to block empty input. handleSubmit has no check.',tag:'form-validates'},1:{why:'That expects the failure to be shown. addMessage only logs it.',tag:'error-shown'},2:{why:'That expects the form to skip the request. Nothing stops it.',tag:'form-validates'}},
 why:'handleSubmit has no check, so <code>{"username":"","text":""}</code> is POSTed and the server answers 400. addMessage logs it and returns null, nobody checks, and goBack() runs.',
 whyNot:{0:'The submit button always runs handleSubmit; nothing disables it.',1:'Nothing in AddMessage shows errors; the 400 only reaches the console.',2:'The request is sent first; only then does the app navigate.'}},

{id:'W8-N20',from:'new',sec:5,kind:'multi',form:'Generated: select all (booklet)',src:'book activity 8.6.1',ansFrom:'ours',
 prompt:'<p>The user clicks X on a card, and the server answers the DELETE with 500. Select all that apply.</p>',
 o:['The card disappears right away.','An error message appears on the screen.','A DELETE request was sent.','After navigating back to the list, the card is shown again.','The card is still in MessageList\'s <code>messages</code> state.'],a:[0,2,3],
 miss:{0:{why:'Leaving this out expects the card to wait for the server. It is removed from state at once.',tag:'optimistic-update'},1:{why:'That expects the failure to be shown. The 500 is only logged.',tag:'error-shown'},2:{why:'Leaving this out expects the failure to stop the request. It was sent; the server failed.',tag:'request-not-sent'},3:{why:'Leaving this out expects the hidden card to be gone for good. The document was never deleted.',tag:'optimistic-update'},4:{why:'That expects state to wait for the server. The card is filtered out at once.',tag:'optimistic-update'}},
 why:'deleteFromList calls deleteMessage without await and filters the card out of state at once. The 500 is only logged. The document was never deleted, so the next GET brings it back.'},

{id:'W8-N21',from:'new',sec:5,kind:'mcq',form:'Generated: what the screen shows (booklet)',src:'book activity 8.6.3',ansFrom:'ours',imp:1,keyWhy:'EditMessage loads in an effect; an error there leaves the form empty.',
 prompt:'<p>The user opens <code>/edit/627d2e50fc4ebd4933877aae</code>, and no message has that id. What does the screen show?</p>',
 o:['The form with empty boxes; the page still works','A blank page: the whole app unmounts','The form with the text "Not Found"','The list: the app goes back to <code>/</code>'],a:0,
 miss:{1:{why:'That expects an error in an effect to unmount the app. Only errors during rendering do.',tag:'effect-error-unmounts'},2:{why:'That expects the 404 text to land in the form. getMessage returns null.',tag:'error-shown'},3:{why:'That expects a missing message to send the user home. Nothing navigates.',tag:'error-redirects'}},
 why:'The GET gets 404, getMessage returns null, and <code>message.username</code> throws inside the async effect. That error is not part of rendering, so React keeps the page and the boxes stay empty.',
 whyNot:{1:'Only an error during rendering unmounts the app; this one happens in an async function.',2:'Nothing copies the response text into the form.',3:'No code navigates when loading fails.'}},

{id:'W8-N22',from:'new',sec:5,kind:'mcq',form:'Generated: what the screen shows (booklet)',src:'book Figure 8.6.2 (MessageList.js)',ansFrom:'ours',
 prompt:'<p>The list request gets 500, so <code>getMessages()</code> returns <code>null</code>. What does the user see?</p>',
 o:['The spinner, turning forever','The Header and an empty list','A blank page, Header included','The Header and an error message'],a:2,
 miss:{0:{why:'That expects isLoading to stay true. It is set to false.',tag:'loading-not-reset'},1:{why:'That expects null to render as an empty list. messages.map throws on null.',tag:'map-on-null'},3:{why:'That expects the failure to be shown. Nothing renders an error.',tag:'error-shown'}},
 why:'setMessages(null) and setIsLoading(false) render again, and <code>messages.map</code> throws on null during rendering. React unmounts the whole tree.',
 whyNot:{0:'setIsLoading(false) does run; the spinner would stay only if fetch itself threw.',1:'map on null throws; it does not give an empty list.',3:'No component shows errors; the render error removes everything.'}},

/* ---------- Login for the board ---------- */
{id:'W8-N23',from:'new',sec:6,kind:'multi',form:'Generated: select all (booklet)',src:'login extension built from book parts (checkToken shown in the question)',ansFrom:'ours',
 prompt:'<p>The server puts this check in front of POST, PUT and DELETE only; GET routes are public. The browser\'s stored token has one character changed. The user opens a message with ✎, edits it and clicks Save. Which requests reach MongoDB? Select all that apply.</p>'+ch8_q(ch8_CHECK.slice(1)),
 o:['GET /api/messages/:id that fills the form','PUT /api/messages/:id sent by Save','GET /api/messages that reloads the list afterwards','None of them: the bad token blocks every request'],a:[0,2],
 miss:{0:{why:'Leaving this out expects reads to need a token. GET routes are public here.',tag:'token-guards-get'},1:{why:'That expects a bad token to be ignored. checkToken stops the PUT before its handler.',tag:'token-ignored'},2:{why:'Leaving this out expects the failed save to block the reload. The list GET is public.',tag:'token-guards-get'},3:{why:'That expects the token check on every route. Here it guards only POST, PUT and DELETE.',tag:'token-guards-get'}},
 why:'GET routes have no checkToken, so both GETs reach the database. The PUT carries the changed token, decode throws, and checkToken answers 401 before the handler runs.'},

/* ---------- written ---------- */
{id:'W8-W1',from:'new',sec:5,kind:'written',form:'Generated: code repair',src:'book activity 8.6.2',ansFrom:'ours',code:true,
 prompt:'<p>Clicking Add with empty boxes still sends a POST. Change <code>handleSubmit</code> so <code>addMessage</code> is called only when both a username and a message text were entered.</p>'+ch8_q(ch8_ADD.slice(10,19)),
 model:'<pre class="code">async function handleSubmit(event) {\n   event.preventDefault();\n   if (inputs.username &amp;&amp; inputs.messageText) {\n      const message = {\n         username: inputs.username,\n         text: inputs.messageText\n      };\n      await addMessage(message);\n      goBack();\n   }\n}</pre>',
 points:['An if around the request checks both inputs.username and inputs.messageText (empty strings are falsy)','addMessage (and goBack) run only inside the if','preventDefault still runs first, outside the if'],
 why:'Empty strings are falsy, so <code>inputs.username &amp;&amp; inputs.messageText</code> is true only when both boxes have text.'},

{id:'W8-W2',from:'new',sec:4,kind:'written',form:'Generated: code repair',src:'book Figure 8.4.3 (api/messages.js)',ansFrom:'ours',code:true,
 prompt:'<p>This route answers 204 even for an id that no message has. Fix it so a missing message gets 404, and say why the original never does.</p>'+ch8_q(ch8_QDELCB),
 model:'<pre class="code">else if (result.deletedCount === 0) {\n   res.sendStatus(404);\n}</pre><p>deleteOne reports <code>deletedCount</code>, not <code>matchedCount</code>, so <code>result.matchedCount</code> is undefined and <code>undefined === 0</code> is always false.</p>',
 points:['Use result.deletedCount === 0 (deletedCount is the field a delete result has)','Explain that matchedCount is undefined on a delete result, so the old test is never true'],
 why:'matchedCount belongs to update results; a delete result has acknowledged and deletedCount only.'}
);
