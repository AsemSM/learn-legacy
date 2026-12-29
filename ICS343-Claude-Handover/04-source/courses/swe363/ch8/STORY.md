# Chapter 8 story: authentication and a full MERN app

Guiding question: when a React page, an Express server and a MongoDB database work together as one app, what exactly happens, file by file and request by request, when a user loads the page, posts, edits, deletes, logs in, or shows up with a bad token?

Why this chapter carries the most weight: the final's booklet gives ONE app (screen, sequence diagram, file structure, code) and asks 50 questions about it. The Message Board is that shape exactly. By the end of this chapter its files, its requests and its failure cases should feel like a place the student has lived in.

## 1. The story in plain words

The last chapters built the pieces separately: React components that fetch (ch5), an Express server with routes and middleware (ch6), Mongoose models in MongoDB (ch7). This chapter asks two questions the pieces cannot answer alone. First: how does a server know WHO is asking? Second: what does a complete app look like when all the pieces run at once?

It starts with a small step outward. A server is not only something a browser calls; it can itself call someone else's server. The weather route in Express builds a query string with `URLSearchParams` (`zip=90210&units=imperial&appid=APIKEY`), calls OpenWeatherMap with `fetch`, turns the JSON into an object with `response.json()`, and renders a page. Doing this on the server rather than in the browser keeps the API key out of the code every visitor downloads. It also shows how a promise chain behaves when things go wrong: a wrong key still produces JSON (with no `main` in it), so the page template crashes and the browser gets a 500; a network failure lands in `.catch`, which only logs, so the browser waits forever.

Now the identity problem. A web API that lets anyone add or delete data is a toy. The usual fix is token-based authentication: the user sends a username and password once, the server checks them and hands back a signed token, the browser stores it, and every later request carries it. The server never has to remember who logged in; it only checks the signature. A JSON Web Token is three base64 pieces joined by dots, header.payload.signature. The header and payload are only encoded, not hidden: anyone can read `{"username":"bsmith"}` out of the middle. What makes the token trustworthy is the signature, computed from the first two parts plus a secret only the server knows. Change one character anywhere and the server's recomputed signature no longer matches, so `jwt.decode` throws. In the book's server the token travels in an `X-Auth` header, the route answers 401 when it is missing or invalid, and the browser keeps the token in `localStorage` between requests.

Then the storage problem. If the server keeps passwords as written and the database leaks, every account is gone, and since people reuse passwords, accounts on other sites too. Encrypting them does not help, because whatever can decrypt them (the key on the same server) leaks with them. The fix is a one-way cryptographic hash: store the hash, and at login hash the attempt and compare. Plain fast hashes like MD5 and unsalted SHA-1 fall to dictionary attacks with precomputed tables (LinkedIn, 2012). A random salt makes equal passwords hash differently, so precomputed tables stop working, and a deliberately slow function (bcrypt, with a cost factor) makes every guess expensive. With bcryptjs, `hashSync(password, 10)` gives a 60-character string that already contains the algorithm, the cost and the salt, which is why `compareSync(attempt, hash)` needs nothing else to check a login. The cost of all this: nobody, not even the site, can tell you your old password; it can only reset it.

Finally everything meets in one app, the Message Board, built on the MERN stack. Its back end (`mern-server`) is Express with three middleware lines (`express.json`, `morgan`, `cors`) and one router mounted at `/api/messages` that offers five routes over a Mongoose `Message` model: list, get one, add, update, delete. Its front end (`mern-client`) is React: `App` maps three URL paths to `MessageList`, `AddMessage` and `EditMessage`; a `MessageApi` module wraps every `fetch` call; components keep the data in state and load it in effects. Each user action is one short chain: a click, a function in a component, a function in MessageApi, one HTTP request, one route, one Mongoose call, a status code back, a state change or a navigation, a new screen. Reading that chain in both directions (from screen to code, from code to screen) is the exam skill.

The app also shows what the code does NOT handle, and those gaps are where the questions live: the list removes a card before the server agrees, Add and Save navigate home even when the server refused, an unknown message id leaves the edit form empty, and a list request that fails turns the whole screen blank. The last step joins the two halves of the chapter: put the book's login (bcrypt plus a JWT in `X-Auth`) in front of the Message Board's write routes, and watch what a missing, stale or forged token does to each screen.

## 2. Concept list (what slides and questions are checked against)

Format: **concept** (home-slide idea) / rule / traps. "Beyond the book" marks facts not in the textbook. Every exact output below was produced by running real code in Node 24.13 (scripts in `_verify/`): Express 5.3.0, Mongoose 6.13.15 for the book's callback code and 9.13.6 for everything else, MongoDB 8 via mongodb-memory-server, jwt-simple 0.6.1, jsonwebtoken 9.0.3, bcryptjs 3.0.3, React 19.3 with react-router-dom 6.30 rendered in jsdom, and Chromium (playwright-core) for CORS and localStorage.

### 8.1 Third-party web APIs from Node (light)
1. **Third-party web API and API key** (table of eight APIs as one figure). An API anyone may call, hosted by someone else; free or by subscription. An API key is a string identifying the caller; it lets the provider track usage and limit requests per time period. Table facts: Pokémon and Trivia need no key, the other six do; NASA's is the tax-funded one; Last.fm is the music one. Trap: a key identifies the developer/app, it does not log in the end user.
2. **The Weather API request** (URL anatomy figure). Endpoint `http://api.openweathermap.org/data/2.5/weather`, GET, query parameters `zip`, `units` (standard, metric, imperial; metric gives Celsius), `appid` (the key). JSON by default. Verified: `String(new URLSearchParams({zip: 90210, units: "imperial", appid: "APIKEY"}))` is `zip=90210&units=imperial&appid=APIKEY` (numbers become strings, order kept), and `"...weather?" + params` produces the full URL.
3. **Calling it from an Express route** (step player, the book's 6 steps; sequence browser → Express → OpenWeatherMap → Express → browser). `fetch` is built into Node 18+ (older code used node-fetch). The first `.then` runs after the response arrives and returns `response.json()`; the second runs after that promise resolves, with the object; `res.render("weather", {data, zip})` fills weather.pug (`data.main.temp`, `data.weather[0].description`, `data.main.humidity`; wind speed would be `data.wind.speed`). Screen: "Weather for 90210 / Current temp: 53.2 °F / Description: clear sky / Humidity: 71%". Why on the server: the key stays in server code, never sent to visitors' browsers (one line; the full key-in-the-browser point was made in ch5). Beyond the book, verified with a stubbed API:
   - bad key: the API answers 401 with JSON; `fetch` does NOT reject on 401, `response.json()` parses it, then Pug throws "Cannot read properties of undefined (reading 'temp')" and the browser gets a 500 error page;
   - network failure: `fetch` rejects ("fetch failed"), `.catch` logs it, and since it never calls `res`, the browser gets no response at all.
   Trap: `.catch` here does not answer the browser.
4. **Cat API try-it** (one line at most): a no-key API (`?limit=10`) whose JSON array is rendered with a Pug `each`. Background only.

### 8.2 Token-based authentication
5. **Authentication and the token flow** (step player of the book's 5 steps with bsmith and `api/calendar`; sequence diagram). Authentication = verifying a user is who they claim. Steps: POST username/password → server verifies, creates token → token returned and stored by the browser → later API request carries the token → server validates it and answers. The server checks a signature, it does not look up a session. OpenID (log in with Google/Facebook, no new password) and OAuth (an app acts on the user's behalf at a provider, Words with Friends using Facebook friends) as one line each: OpenID = authentication, OAuth = authorization.
6. **JWT structure** (JWT model, manipulable: edit payload or secret, watch the parts and the signature check). Three parts `Header.Payload.Signature`, base64url-encoded, separated by periods. Book example: header `{"typ":"JWT","alg":"HS256"}`, payload `{"username":"bob"}`, secret `supersecret` give `eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VybmFtZSI6ImJvYiJ9.Mm0fNOZMBFOrFu99NlnHdz3jkp5IE_BQCNOz4sh1epQ` (verified, identical). Signature = HMAC SHA256 over encoded header + "." + encoded payload with the secret. Verified facts:
   - the payload is readable by anyone: base64-decoding the middle part gives `{"username":"bsmith"}` without the secret (so never put a password in it);
   - headers are almost always the same, payloads differ; a payload may hold more than a username;
   - any change (payload swapped to jwhite, one signature character changed, wrong secret) makes `jwt.decode` throw "Signature verification failed";
   - whoever knows the secret can mint any token the server will accept;
   - same payload + same secret gives the same token every time with jwt-simple.
   Trap: "signed" is not "encrypted".
7. **jwt-simple API** (plain code + output). `npm install jwt-simple`; `jwt.encode(payload, secret)` returns the token string; `jwt.decode(token, secret)` returns the payload object or THROWS. Verified throws: wrong signature "Signature verification failed"; a non-token string such as `"jwhite"` or `"null"` "Not enough or too many segments"; `undefined` "No token supplied"; payload with past `exp` "Token expired" (beyond the book); `encode` without a secret "Require key". `jwt.decode(token, secret, true)` skips verification (beyond the book; never on a server). Trap: decode does not return null or false on a bad token; it throws, which is why the route wraps it in try/catch.
8. **The /api/auth and /api/status server** (code + network panel; booklet-style). Router mounted with `app.use("/api", router)`; `router.use(express.urlencoded(...))`. POST /api/auth with bsmith/pass → 200 `{"token":"eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VybmFtZSI6ImJzbWl0aCJ9.yuHqmPCsMMWPZvVflRwxkJV3o1Gk0xsUfaCI7wmleC0"}` (verified, same as the book's HTTP figure); anything else → 401 `{"error":"Bad username/password"}`. GET /api/status: no X-Auth → 401 `{"error":"Missing X-Auth header"}`; bad token → 401 `{"error":"Invalid JWT"}`; good bsmith token → 200 `{"status":"Enjoying a beautiful day!"}`; the "Working hard!" branch can never run because /auth only ever signs bsmith. Header names are case-insensitive on the wire and Node lowercases them: `req.headers["x-auth"]` works for a sent `X-Auth`, `req.headers["X-Auth"]` is always undefined (verified; beyond the book). Traps: 401 not 404 for a bad login; a username in X-Auth ("X-Auth: jwhite") is not a token → 401.
9. **Secret key storage** (one line): good practice is a long random secret in a config file, not in source code.
10. **Auth with a database** (file tree + route table). User model (username, password, status), routes POST /api/user (add; 418 `{"error":"Missing username and/or password"}` if either is missing), POST /api/auth (check against the DB, return JWT), GET /api/status (valid X-Auth → usernames and statuses of all users). The 8.2 version stores plain passwords, which 8.3 fixes.
11. **Token in localStorage** (step player of the book's 7 steps; live screen + storage panel). `login()` POSTs `new URLSearchParams({username, password})` to /api/auth; if `response.ok`, `localStorage.setItem("token", tokenResponse.token)`. `displayStatus()` reads `localStorage.getItem("token")` and sends it as `headers: { "X-Auth": token }`; on ok it builds `<li>` items into the `ul`. Verified in Chromium (beyond the book): the token survives a reload and a new tab of the same origin; another origin (127.0.0.1 vs localhost) sees null; `getItem` of a missing key returns null; values are always strings; `removeItem("token")` logs the user out as far as the API is concerned. Trap (verified): with no token stored, `{ "X-Auth": localStorage.getItem("token") }` sends the four-letter string `null`, so the server answers 401 "Invalid JWT", NOT "Missing X-Auth header". Book truths: nothing is stored until a successful login; a failed login stores nothing; after `removeItem` the status request fails.
12. **jsonwebtoken and the Bearer header** (beyond the book; one mapping slide, because booklet apps often use this spelling). Verified:
   - `jwt.sign(payload, secret, { expiresIn: "1h" })` returns a string; it adds `iat` (and `exp`) to the payload, so tokens made in different seconds differ;
   - `jwt.verify(token, secret)` returns the payload or THROWS: wrong secret `JsonWebTokenError: invalid signature`; garbage `jwt malformed`; undefined `jwt must be provided`; past exp `TokenExpiredError: jwt expired`; the whole string "Bearer xyz" `invalid token`;
   - `jwt.decode(token)` in jsonwebtoken does NOT check anything (returns a tampered payload happily); only `verify` checks. Opposite naming from jwt-simple, where `decode` verifies;
   - header format `Authorization: Bearer <token>`; server reads `req.headers.authorization.split(" ")[1]`; sending the token without "Bearer " makes `split(" ")[1]` undefined → "jwt must be provided"; "Bearer null" → "jwt malformed".
   - Status codes: the usual answer for missing, invalid or expired tokens is 401 (the book uses 401 for all of them). Some apps use 403 for "valid token, not allowed"; only claim a code the booklet's code shows.

### 8.3 Password hashing
13. **Cryptographic hash** (hash model: type a password, see the digest). Any length in, fixed length out (MD5 32 hex chars, SHA-1 40, verified); one character changes the whole digest (`password` 5f4dcc3b5aa765d61d8327deb882cf99 vs `Password` dc647eb65e6711e155375218212b3964). One-way: you cannot run it backwards, but a different input with the same digest can exist (collision), and attackers can still guess. Different functions give different lengths.
14. **Login by comparing hashes** (step player of the book's 3 steps: pgreen/opensesame stored as BC029G8A38; OpenSesame → 75EE39FA90 ≠ → denied; opensesame → match → allowed). Equal hashes mean the correct password. Case matters.
15. **Cracking, dictionary attacks, salt** (figure: same password, two salts, two hashes). Dictionary attack = hash many likely passwords and look for matches; precomputed tables speed it up; a random salt per password defeats precomputed tables because each salt needs its own table. The salt is stored with the hash (yes, in the database). A site storing hashes cannot recover a lost password (it resets it). LinkedIn 2012: 6.5 million unsalted SHA-1 hashes, more than 60% of unique passwords cracked.
16. **Strong passwords** (one slide, checklist). Not a dictionary/web word, mixed case + digits (+ punctuation), at least 10 characters, never reused, no common pattern (capital first, digits at the end, "!" at the end). `fiBPs03!5a` strong; `PurpleRain`, `qwertyuiop` not; among weak ones `abc%@#` is stronger than `abcdef` and `abc123`. A strong password is less likely to be in the attacker's dictionary.
17. **Why hash, not encrypt** (one paragraph on the hashing home slide; own words, the book implies it). Encryption is reversible by design; the key must live where the app runs, so a breach that gets the database usually gets the key. A hash has no key to steal. Trap: "encrypt passwords with AES before storing" is the wrong answer.
18. **bcrypt and bcryptjs** (live console + hash anatomy). bcrypt, scrypt, PBKDF2 are deliberately slow; MD5/SHA-1 have known weaknesses. `npm install bcryptjs`. `bcrypt.hashSync(password, costFactor)` returns 60 characters: `$2a$10$` + 22-char salt + 31-char digest (book's example `$2a$10$33M.4Zn7R7k3jHOISHxCe.yUqI4vl9mv4/oeiLuhHDQZcfySVg6wC` still verifies "opensesame" today). `bcrypt.compareSync(password, hash)` returns true/false. Verified:
   - three hashes of "opensesame" with cost 10 are all different (new random salt each time), yet compareSync accepts each;
   - `compareSync("Qwerty", hashSync("qwerty", 10))` is false → "Not the same";
   - the hash is 60 characters for a 1-character and a 100-character password;
   - cost is exponential: about 3 ms at 4, 35 ms at 8, 142 ms at 10, 557 ms at 12 on this laptop (each +1 doubles); higher cost = more time;
   - arguments swapped (`compareSync(hash, password)`) quietly returns false, no error (beyond the book);
   - bcryptjs 3 writes `$2b$` today, not `$2a$`; both verify (beyond the book; a booklet may show either);
   - only the first 72 bytes count (beyond the book; never a Practice item).
   Traps: you never "decrypt" or "unhash" to check a login; you never compare two hashSync results with `===` (always false, verified); salt rounds = cost factor = the `10`.
19. **Hashing in the users API** (code + route table). `/api/user` stores `hashSync(req.body.password, 10)`; `/api/auth` finds the user by username: not found → 401 `{"error":"Bad username"}`; `compareSync` false → 401 `{"error":"Bad password"}`; else 200 `{"token": ...}`. Adding a user calls hashSync; logging in calls compareSync. Verified in the extended app below.

### 8.4 Message Board back end
20. **MERN** (journey figure: React client, Node + Express server, MongoDB). React = UI that calls the web API; Express = handles API requests; Node = hosts the server and API; MongoDB = stores data as documents. Matching trap: "runs the web server" is Node, "receives a new message from the browser" is Express, "displays a form" is React, "adds the message to the database" is MongoDB.
21. **Project setup and server.js** (file tree + code). `npm init -y`, `npm install express morgan cors mongoose`. Middleware order: `express.json()`, `morgan("dev")`, `cors()`, then `app.use("/api/messages", require("./api/messages"))`; port 8000; `module.exports = app`. `npm start` works without a start script because npm's default start is `node server.js` (verified; beyond the book). Why `cors()`: the React dev page lives on another origin (Parcel's port 1234 vs 8000). Verified in Chromium: without `cors()` a GET still reaches the server and runs, but the browser hides the answer ("Failed to fetch"); a JSON POST or a DELETE first sends an OPTIONS preflight, it fails, and the real request is never sent. With `cors()` every reply has `Access-Control-Allow-Origin: *` and the preflight succeeds (beyond the book).
22. **db.js and the model** (code). `mongoose.connect("mongodb://localhost/message_db")` (database message_db); `db.model("Message", {username: {type: String, required: true}, text: {type: String, required: true}, posted: {type: Date, default: Date.now}})`. Valid document: username + text (posted defaults). Verified: a field not in the schema (`likes`) is silently dropped; missing text → 400 ValidationError "Path `text` is required."
23. **The five routes** (route table = the app's API contract; network panel). Mounting rule: the router's `/` is `/api/messages`, its `/:id` is `/api/messages/:id`. Verified with the book's exact code on Mongoose 6:
   | Request | Success | Failure |
   |---|---|---|
   | GET /api/messages | 200, JSON array newest first (`sort("-posted")`); `[]` on a fresh DB | 400 on DB error |
   | GET /api/messages/:id | 200, one message object | 404 "Not Found" (text/plain, via `sendStatus`) for a well-formed absent id; 400 CastError JSON for a malformed id like `abc` |
   | POST /api/messages (JSON body) | 201 + the saved message incl. `_id`, `posted`, `__v` | 400 ValidationError JSON (missing/empty username or text) |
   | PUT /api/messages/:id (partial JSON body) | 204, empty body | 404 absent id; 400 if `runValidators` rejects, e.g. `{text: ""}` |
   | DELETE /api/messages/:id | 204, empty body | 400 malformed id; but an absent id ALSO gives 204 (book bug, see section 7) |
   Other verified behaviours: DELETE /api/messages (no id) or with `?id=` → 404 "Cannot DELETE /api/messages" (the route needs the id in the path: `/api/messages/627d2e50fc4ebd4933877aae`, not `?id=` or `:id/...`); a form-urlencoded POST gets 400 with both fields "required", because only `express.json` is installed and `req.body` stays undefined (Express 5); morgan prints lines like `POST /api/messages 201 30.267 ms - 129` and `PUT ... 204 13.493 ms - -`. `sendStatus(404)` sends the text "Not Found", `sendStatus(204)` sends nothing.
24. **Mongoose callbacks vs await** (beyond the book; one slide, needed because `npm install mongoose` today gives 9.x). The book's routes pass callbacks (`exec(function(err, messages) ...)`, `findById(id, cb)`, `save(cb)`, `updateOne(..., cb)`), which Mongoose 7+ removed: on 9.13.6 the first GET crashes the server process with "MongooseError: Query.prototype.exec() no longer accepts a callback". Same routes written with `async`/`await` and try/catch give identical responses on 9.13.6 (verified). Show the pair side by side; the booklet may use either style.

### 8.5 and 8.6 Message Board front end
25. **Client setup and entry files** (file tree). Separate project mern-client (front end and back end are two projects). `npm install --save-dev parcel`; `react-bootstrap react-time-ago javascript-time-ago react-router-dom@6 react-router-bootstrap`. index.html: Bootstrap CSS link, `<div id="root">`. index.js: `TimeAgo.addDefaultLocale(en)`, `createRoot(...)`, `<React.StrictMode><BrowserRouter><App/></BrowserRouter></React.StrictMode>`. App.js: `Container`, `Header` on every screen, three `Route`s: `/` → MessageList, `/add` → AddMessage, `/edit/:messageId` → EditMessage. Which file does what: Bootstrap CSS in index.html; BrowserRouter and TimeAgo in index.js; the routes in App.js. Router and Bootstrap are red topics: read them, do not drill them. Verified: an unknown path like `/foo` shows only the Header (React Router warns "No routes matched location").
26. **Header** (screen). Row with two Cols: h1 "Message Board" and an "Add Message" Button (`float-end`, right side) wrapped in `LinkContainer to="/add"`; clicking changes the path to /add. Verified: the Button renders as a link (`<a class="btn">`) because LinkContainer gives it an href.
27. **MessageApi.js** (code + network panel; the app's only door to the server). `apiEndpoint = "http://localhost:8000/api/messages"`. Five async functions:
   | Function | Request | Returns when ok | Otherwise |
   |---|---|---|---|
   | getMessages() | GET apiEndpoint | parsed array | `console.log(response)`, null |
   | getMessage(messageId) | GET apiEndpoint/messageId | parsed object | log, null |
   | addMessage(message) | POST, `Content-Type: application/json`, `JSON.stringify(message)` | `response.body` | log, null |
   | editMessage(messageId, messagePart) | PUT apiEndpoint/messageId, JSON | `response.body` | log, null |
   | deleteMessage(messageId) | DELETE apiEndpoint/messageId | `response.body` | log, null |
   Three functions take an id (getMessage, editMessage, deleteMessage). `response.body` is a ReadableStream, not the saved message (beyond the book; harmless because no caller uses it). A non-2xx status never throws: it takes the else branch and returns null. A network failure DOES throw ("Failed to fetch" in Chromium), and nothing catches it.
28. **Message** (live screen). Props `value` (the message object) and `delete` (the function). Card with CloseButton (X, top right, `onClick={() => deleteMessage(message._id)}`), a Link "✎" to `/edit/${message._id}`, the text, and a footer with username and `ReactTimeAgo` (`date={new Date(message.posted)}`) showing relative time: verified "just now", "5 minutes ago", "6 hours ago". The X calls the parent's function; it does not hide the card itself.
29. **MessageList** (live booklet panel + state box; the heart of the front end). State `messages` (starts `[]`) and `isLoading` (starts `true`). Effect with `[]`: `getAllMessages()` awaits `getMessages()`, then `setMessages(messages)`, `setIsLoading(false)`. Render: `isLoading ? <Spinner>Loading...</Spinner> : messages.map(m => <Message key={m._id} value={m} delete={deleteFromList}/>)`. `deleteFromList(id)` calls `deleteMessage(id)` WITHOUT await and immediately filters the card out of state. Verified:
   - the very first render shows the spinner; the cards replace it once the GET returns; order is the server's (newest first);
   - in development (StrictMode) the effect runs twice, so the server log shows two GETs per visit; a production build sends one (beyond the book; explains a doubled morgan line);
   - X removes the card in the next render even if the DELETE then fails (mocked 500): the card is gone on screen and comes back the next time the list loads;
   - GET returning non-ok (mocked 500): `setMessages(null)`, `isLoading` false, then `null.map` throws "Cannot read properties of null (reading 'map')", React unmounts the whole app: blank page, Header included;
   - server unreachable: `fetch` rejects, the async function stops before `setIsLoading(false)`, so the spinner stays forever (two unhandled "Failed to fetch" errors in dev).
30. **AddMessage** (live booklet panel). `useNavigate()`; state `inputs = {username: "", messageText: ""}`; one `handleChange(name, value)` with the spread updater; controlled `Form.Control`s (`controlId` "username" and "messageText", textarea rows 3). Submit: `preventDefault`, build `{username: inputs.username, text: inputs.messageText}` (state key messageText, API key text), `await addMessage(message)`, `goBack()` = `navigate("/")`. Cancel is `type="button"` and only navigates. Verified:
   - Add with both fields filled: POST 201, list shows the new card first;
   - Add with empty fields: the request IS sent (`{"username":"","text":""}`), server 400, MessageApi logs the response, and the app still navigates to "/" with no new card and no error on screen. Guarding it needs `if (inputs.username && inputs.messageText)`.
31. **EditMessage** (live booklet panel). `const { messageId } = useParams()`; same `inputs` state and form; button "Save" instead of "Add". Effect with `[messageId]`: `getMessage(messageId)`, then `setInputs({username: message.username, messageText: message.text})`, so the form is empty for a moment and then fills. Submit: `await editMessage(messageId, {username, text})`, then home. Verified:
   - Save with no changes still sends the PUT (204);
   - Save with empty text: PUT 400, still navigates home, old text unchanged;
   - Cancel: no PUT; the only requests were the GET for the form and the list reload;
   - `/edit/627d2e50fc4ebd4933877aae` (absent) → GET 404, `getMessage` returns null, `message.username` throws "Cannot read properties of null (reading 'username')" inside the async effect; the screen does NOT crash, the form just stays empty. `/edit/abc` → GET 400, same result.
   Contrast with MessageList: an error inside an async effect callback is an unhandled rejection (screen survives); an error during render (`null.map`) takes the screen down.
32. **The app after starting** (one line): `/` renders MessageList first; client `npm start` starts Parcel.

### Extension: the Message Board with login (beyond the book, built only from book parts)
33. **What changes** (diff view: only these lines). Back end: a User model (`username`, `password` holding the bcrypt hash), api/users.js with POST /api/user (418 / 201) and POST /api/auth (401 "Bad username" / 401 "Bad password" / 200 `{token}`, jwt-simple, secret "supersecret"), server.js gains `app.use("/api", require("./api/users"))`, and api/messages.js gains a `checkToken(req, res, next)` middleware put in front of POST, PUT and DELETE only (`router.post("/", checkToken, ...)`; route-level middleware is beyond the book). GET routes stay public. Front end: MessageApi gains `login(username, password)` (POST JSON to /api/auth, `localStorage.setItem("token", ...)`, returns true/false) and `logout()` (`removeItem`), and the three write functions add `"X-Auth": localStorage.getItem("token")`; App gains `/login` → Login; Header gains a Login button; Login.js is a two-field form with an `error` state shown in an Alert.
34. **checkToken rule** (code + network panel). No `x-auth` header → 401 `{"error":"Missing X-Auth header"}`; `jwt.decode` throws → 401 `{"error":"Invalid JWT"}`; else `next()`. Verified answers to POST /api/messages: no header → Missing; "abc", "null", tampered, other secret, expired `exp`, "Bearer <good token>" in X-Auth → all "Invalid JWT"; good token in `Authorization` instead of `X-Auth` → "Missing X-Auth header"; good token + body without text → passes the check, then 400 ValidationError. DELETE of an absent id without a token → 401 (the check runs before the route).
35. **What each screen shows with a bad token** (live booklet panel; verified in jsdom):
   - not logged in, Add: POST sends `X-Auth: null` → 401 "Invalid JWT" → back on the list, no new card, no message on screen;
   - not logged in, X: card disappears at once, DELETE 401, card is back on the next list load;
   - wrong password: POST /api/auth 401 "Bad password" → stays on /login with the Alert "Bad username or password", nothing stored;
   - right password: token stored, navigate "/";
   - stored token altered, Save: PUT 401, back on the list with the old text;
   - after logout (`removeItem`), X: DELETE sent with `null`, 401, card hidden until reload.
36. **The book's own login() against this server** (trap, verified): the 8.2 `login()` sends `new URLSearchParams(...)` (form-encoded). The Message Board server only has `express.json()`, so `req.body` is undefined and `req.body.username` throws: 500 HTML error page. The extension's login sends JSON for that reason. Rule: the body format the client sends must match a parser the server installed (ch6 rule, now with consequences).

## 3. The app

### 3a. Screen (what the user sees)
- `/`: h1 "Message Board" left, blue "Add Message" button right (extension: "Login" beside it). While loading: a spinner ("Loading..." for screen readers). Then one card per message, newest first: text, ✎ link and X button at the top right, footer "username" left and relative time right ("5 minutes ago").
- `/add`: Header, then Username text box, Message textarea (3 rows), blue "Add", grey "Cancel".
- `/edit/:messageId`: same form with the message filled in, "Save" and "Cancel".
- `/login` (extension): Username, Password (type password), "Login"; red Alert "Bad username or password" after a failed attempt.

### 3b. Files (every file and its one job)
```
mern-server/                         (port 8000, npm start = node server.js)
├── package.json         express, morgan, cors, mongoose (+ jwt-simple, bcryptjs in the extension)
├── server.js            express.json → morgan("dev") → cors() → /api/messages router; listen 8000
├── db.js                mongoose.connect("mongodb://localhost/message_db"); exports mongoose
├── models/
│   ├── message.js       Message: username (String, required), text (String, required), posted (Date, default Date.now)
│   └── user.js          [extension] User: username, password (bcrypt hash)
└── api/
    ├── messages.js      router: GET /, GET /:id, POST /, PUT /:id, DELETE /:id  [+ checkToken on POST/PUT/DELETE]
    └── users.js         [extension] POST /user (register, hashSync), POST /auth (compareSync, jwt.encode)

mern-client/                         (Parcel dev server, port 1234 by default)
├── package.json         parcel (dev), react-bootstrap, react-time-ago, javascript-time-ago, react-router-dom@6, react-router-bootstrap
├── public/index.html    Bootstrap CSS link, <div id="root">
└── src/
    ├── index.js         TimeAgo English locale; createRoot; StrictMode > BrowserRouter > App
    ├── App.js           Container; Header; Routes: / MessageList, /add AddMessage, /edit/:messageId EditMessage [+ /login Login]
    ├── MessageApi.js    apiEndpoint; getMessages, getMessage, addMessage, editMessage, deleteMessage [+ login, logout, X-Auth header]
    └── components/
        ├── Header.js        title + Add Message button (LinkContainer to /add)
        ├── MessageList.js   state messages [], isLoading true; effect [] loads; deleteFromList
        ├── Message.js       one Card; props value, delete; X, ✎ link, ReactTimeAgo
        ├── AddMessage.js    state inputs {username, messageText}; submit → addMessage → navigate("/")
        ├── EditMessage.js   useParams messageId; effect [messageId] loads; submit → editMessage → navigate("/")
        └── Login.js         [extension] state inputs {username, password}, error; submit → login → navigate or show error
```
Every piece of state in the app: MessageList `messages`, `isLoading`; AddMessage `inputs`; EditMessage `inputs`; Login `inputs`, `error`. Everything else is props, URL params or localStorage.

### 3c. Sequence diagram per user action (each a list of arrows the slides draw)
Participants: User, Component, MessageApi, Express (json, morgan, cors), messages router, Message model, MongoDB. Dev mode doubles each effect's GET (StrictMode); the slides draw one and note it once. In a browser, POST/PUT/DELETE (and any request with X-Auth) are preceded by an OPTIONS preflight answered by `cors()`; drawn once on the setup slide, omitted elsewhere.

S1 Load the list (open `/`)
1. Browser loads index.html, index.js; App renders Header + MessageList; MessageList renders the Spinner (isLoading true).
2. Effect runs after render → getAllMessages() → getMessages() → GET /api/messages.
3. express.json (no body) → morgan → cors → router GET "/" → `Message.find().sort("-posted")` → MongoDB.
4. Documents back → `res.json(messages)` → 200 JSON array.
5. response.ok → `response.json()` → setMessages(array), setIsLoading(false) → re-render: Message cards replace the spinner.

S2 Post a message
1. User clicks Add Message → URL /add → AddMessage renders an empty form (no request).
2. User types; each keystroke → handleChange → setInputs → re-render (no request).
3. User clicks Add → form submit → handleSubmit → preventDefault → addMessage({username, text}).
4. POST /api/messages, Content-Type application/json, body `{"username":"sam","text":"Free couch!"}` → express.json fills req.body → router POST "/" → `new Message(req.body).save()`.
5. 201 + saved document → addMessage returns `response.body` → goBack() → navigate("/").
6. MessageList mounts again → S1 again (fresh GET) → new card on top.
   Variant S2b empty fields: step 4 gets 400 ValidationError → addMessage logs, returns null → still navigate("/") → list unchanged, no error shown.

S3 Edit a message
1. User clicks ✎ → Link → URL /edit/<id> → EditMessage renders the empty form.
2. Effect [messageId] → getMessage(id) → GET /api/messages/<id> → `Message.findById` → 200 object.
3. setInputs({username, messageText: text}) → form fills.
4. User edits, clicks Save → handleSubmit → editMessage(id, {username, text}) → PUT /api/messages/<id> JSON → `updateOne({_id}, body, {runValidators: true})` → matchedCount 1 → 204.
5. navigate("/") → S1 → card shows new text.
   Variants: Save unchanged → PUT still sent, 204. Empty text → 400, navigate anyway, old text. Cancel → navigate only. Absent id → GET 404, null, TypeError in the effect, empty form stays.

S4 Delete a message
1. User clicks X → Message's onClick → props.delete(id) = deleteFromList(id).
2. deleteFromList → deleteMessage(id) (not awaited) → DELETE /api/messages/<id> → `deleteOne` → 204.
3. In parallel: setMessages(filter) → re-render without the card (does not wait for step 2).
   Variants: server refuses (401/500) → card already gone; back on the next load. Absent id → still 204 (book bug).

S5 Log in (extension)
1. User clicks Login → /login → Login form.
2. Submit → login(u, p) → POST /api/auth JSON → `User.findOne({username})` → `bcrypt.compareSync(p, user.password)` → `jwt.encode({username}, secret)` → 200 `{token}`.
3. `localStorage.setItem("token", token)` → return true → navigate("/") → S1.
   Variants: unknown user → 401 "Bad username"; wrong password → 401 "Bad password"; both → login returns false → setError → Alert, stays on /login.

S6 Write with a missing or bad token (extension)
1. Any of S2/S3/S4 → MessageApi adds `X-Auth: localStorage.getItem("token")`.
2. checkToken: header absent → 401 "Missing X-Auth header"; header "null"/tampered/expired → `jwt.decode` throws → 401 "Invalid JWT". The route and MongoDB are never reached.
3. Client: !ok → log, return null → the component carries on as if it had worked (navigate home, or the card already removed) → the next load shows the truth.

S7 Failures with no server help
- Server down at load: fetch rejects → spinner forever.
- List request non-ok: setMessages(null) → render throws → blank page.
- No `cors()` on the server: browser blocks the answer ("Failed to fetch"); POST/PUT/DELETE never even leave after the failed preflight.

### 3d. Which slides are live booklet panels and which are plain code
Live booklet panels (screen + files + code + sequence, linked; watching the chain is the point): S1 load (MessageList), S2 post incl. empty variant (AddMessage), S3 edit incl. absent id (EditMessage), S4 delete incl. failed DELETE (MessageList + Message), S5/S6 login and bad token (extension), the token-in-localStorage page (8.2 status app), and the "what breaks" slide (S7).
Live non-booklet panels: JWT model (8.2), hash/bcrypt console (8.3), network panel for the five routes and their status codes, weather route network panel (8.1).
Plain code + output: setup commands, package lists, db.js, the model, jwt-simple and jsonwebtoken API calls, bcrypt anatomy, the API table, password-strength checklist, Mongoose callback-vs-await pair, the extension diff.

## 4. Tools (toolbox, each with its reason)

- **App booklet model (screen, files, code, sequence, linked)**: this chapter IS the booklet's shape; clicking X or Add and watching the file, the line, the request and the screen light up in order is exactly the reading skill the final tests. Used for the Message Board slides only, not for the auth theory.
- **Sequence diagram that lights up per action**: the booklet always includes one; each user action is a fixed chain, and the per-action lists in 3c are the content. Variants (empty fields, bad token) drawn as a branch at the step where they diverge.
- **File tree with one-line jobs**: "which file" is the commonest booklet question; two projects with similar names (messages.js in api vs models/message.js) need a map.
- **Step player** (three places only, each a fixed sequence the book animates): token flow (5 steps), JWT construction (4 steps), weather route (6 steps). The hash-compare story (3 steps) lives in the hash model instead.
- **JWT model (manipulable, not a question)**: edit the payload or secret and see which part changes and that verification fails; the "readable but not forgeable" idea is faster to see than to read.
- **Hash model**: type a password, see the MD5 digest change completely and the bcrypt hash change on every run while compareSync still says true; this is the one counter-intuitive fact of 8.3.
- **Network panel with status codes and bodies**: the API contract (201, 204, 400, 401, 404, "Not Found", "Invalid JWT") is invisible in the code; questions ask for exact codes and messages.
- **State box** on MessageList/AddMessage/EditMessage panels: `messages`, `isLoading`, `inputs` visibly changing explains the spinner, the empty edit form and the optimistic delete.
- **Near-miss model** (one topic that truly has one): the token line. `{ "X-Auth": token }` vs `{ "x-auth": token }` (both fine) vs `{ "Authorization": token }` (Missing) vs `"X-Auth": "Bearer " + token` (Invalid) vs `req.headers["X-Auth"]` on the server (always Missing); the live network panel shows which ones pass.
- **Guess-then-run** (four, never adjacent, only where the result surprises):
  1. Weather route with a bad API key and with no network (500 page vs no response at all).
  2. AddMessage: click Add with both fields empty (a request IS sent, then you land on the list as if nothing happened).
  3. MessageList: delete the same message twice / delete an absent id (204 both times, the book's bug).
  4. Extension: not logged in, click Add (401 "Invalid JWT", not "Missing X-Auth header", because `null` is sent as text).
- **Route table and MessageApi table** (summary figures): five routes × request × success × failure is the app's API on one screen; booklet questions are answered from it.
- **Concept index**: many API names (encode, decode, sign, verify, hashSync, compareSync, setItem, useParams, useNavigate...); a jump list for exam-window revision.
- **Recap slide "one click, eight hops"**: the S2 chain as one sentence per hop, because the final wants it in both directions.
- Not used: a separate opener scene (the MERN figure is the opener), version slider, pipeline model (ch6 has it; checkToken is shown in the network panel), a Traps card (traps sit on their home slides and go to the exam-eve review), guess-then-run on any syntax slide.

## 5. Slide outline (33 slides)

1. **One app, four layers**: MERN journey figure (React client, Node + Express, MongoDB) with the Message Board screen; the guiding question.
2. **A server can be a client too**: Weather API URL anatomy (zip, units, appid); key table of eight APIs as a small figure.
3. **The weather route**: step player of the 6 steps; code + Pug + rendered page; key stays on the server.
4. **When the weather API misbehaves**: guess-then-run 1 (bad key → 500; no network → no response).
5. **Who is asking?**: token flow step player (bsmith, calendar); OpenID vs OAuth as a two-line footnote.
6. **Inside a JWT**: JWT model with the book's bob token; header, payload, signature; payload is readable.
7. **Signed, not secret**: same model, tamper the payload or secret; decode throws; whoever holds the secret mints tokens.
8. **jwt-simple in a server**: /api/auth and /api/status code; network panel for good login, bad login, no X-Auth, junk X-Auth.
9. **Keeping the token**: login()/displayStatus() with localStorage; step player of the 7 steps; reload keeps it, removeItem drops it.
10. **The same idea, other spelling**: jsonwebtoken sign/verify and `Authorization: Bearer`, table of what each call returns or throws; near-miss model for the header line.
11. **Never store the password**: breach story; why hashing beats encrypting; hash model (MD5, one-letter change).
12. **Checking a login without the password**: pgreen step player (hash compare, OpenSesame vs opensesame).
13. **Dictionary attacks and salt**: precomputed tables vs per-password salt; LinkedIn 2012; salt stored with the hash; no password recovery.
14. **Strong passwords**: the five-point checklist with the book's examples.
15. **bcrypt**: hash anatomy `$2a$10$salt digest`; three different hashes of opensesame, compareSync true; cost timing 4/8/10/12.
16. **Hashing in the users API**: /api/user (hashSync) and /api/auth (compareSync; Bad username / Bad password / token); route table.
17. **The Message Board back end**: file tree of mern-server with one-line jobs; setup commands.
18. **server.js, db.js, the model**: code; middleware order; why cors (preflight figure); message_db; schema; valid vs invalid documents.
19. **The five routes**: route table + network panel trying each, including malformed vs absent id.
20. **Callbacks then, await now**: the book's callback route vs the async version; Mongoose 9 crash line.
21. **The Message Board front end**: file tree of mern-client; index.html, index.js, App.js and what each does; three routes to three components.
22. **MessageApi: the only door**: MessageApi table; what each returns on ok and on failure; `response.body` is a stream.
23. **Loading the list**: booklet panel S1 with state box (spinner → cards; effect `[]`; StrictMode double GET note).
24. **One card**: Message component; props value and delete; X, ✎, ReactTimeAgo.
25. **Deleting**: booklet panel S4; deleteFromList without await; failed DELETE leaves the card hidden until reload; guess-then-run 3 (delete twice → 204).
26. **Adding**: booklet panel S2; controlled form, messageText → text; navigate("/") then reload.
27. **When Add is empty**: AddMessage with empty fields; guess-then-run 2; the `&&` guard as the fix.
28. **Editing**: booklet panel S3; useParams, effect `[messageId]`, form fills after the GET; Save unchanged still PUTs; Cancel.
29. **When the app breaks**: absent edit id (empty form, screen survives) vs list 500 (blank page) vs server down (spinner forever); render error vs effect error.
30. **Locking the writes**: extension diff; checkToken on POST/PUT/DELETE; login() and the X-Auth header in MessageApi; Login component.
31. **Logging in, and a bad token**: booklet panel S5 + S6; wrong password Alert; guess-then-run 4 (not logged in → "Invalid JWT"); stale token on Save; book's form-encoded login() → 500.
32. **One click, eight hops**: recap of S2 as a chain, in both directions (screen → code, code → screen).
33. **The whole app on one page**: booklet-style summary (screen, file tree, route table, MessageApi table, sequence S1) + concept index link.

## 6. Question plan (23 Practice items, MCQ kinds; many in booklet form on the Message Board)

1. (mcq) Why the weather route calls OpenWeatherMap from Express rather than from the browser: the API key stays in server code.
2. (output prediction) Weather route with an invalid key: what the browser gets (500 error page, since fetch does not reject on 401).
3. (multi, zero one or more) About the bsmith JWT: payload readable without the secret (yes); changing one character makes `jwt.decode` throw (yes); the header is encrypted (no); anyone with the secret can create valid tokens (yes).
4. (mcq) `jwt.decode(token, secret)` with a tampered token: returns null / returns false / throws an error / returns the original payload (throws).
5. (output prediction, network) /api/status requests: no X-Auth; `X-Auth: jwhite`; good token → status codes and bodies (401 Missing, 401 Invalid JWT, 200 status).
6. (near-miss) Line that sends the stored token the way the book's server expects: `headers: { "X-Auth": localStorage.getItem("token") }` vs `body: {...}` vs `getItem(token)` (no quotes) vs `localStorage.token = ...`.
7. (tf) A failed login (wrong password) leaves no token in localStorage (true).
8. (mcq, beyond-the-book spelling) `jwt.verify` with an expired token: returns null / throws TokenExpiredError / returns the payload with expired:true (throws).
9. (multi) Which are true of `bcrypt.hashSync("opensesame", 10)`: same input gives a different string each call (yes); result is 60 characters (yes); `10` is the cost factor (yes); the hash can be decrypted with the salt (no).
10. (output prediction) `compareSync("Qwerty", hashSync("qwerty", 10))` prints: Not the same.
11. (mcq) Why store a bcrypt hash instead of an encrypted password: the key to decrypt would sit on the same server; a hash cannot be reversed.
12. (which-file, booklet) Which file decides that the server listens on port 8000 / connects to message_db / says `text` is required / defines the PUT route (server.js / db.js / models/message.js / api/messages.js).
13. (fill with selects, booklet) Route table: status code for POST success (201), PUT success (204), GET of a well-formed absent id (404), GET of id `abc` (400).
14. (output prediction, booklet) DELETE the same message twice: second response (204, because `deleteOne` gives deletedCount, not matchedCount).
15. (which-line, booklet) In MessageList, which line makes the spinner disappear (`setIsLoading(false)`), and which value does `messages` hold on the first render (`[]`).
16. (order, booklet) Put the hops of "user clicks Add" in order: handleSubmit → addMessage → POST /api/messages → express.json fills req.body → `new Message(req.body).save()` → 201 → navigate("/") → GET /api/messages → new card.
17. (output prediction, booklet) Add clicked with both fields empty: what the user sees (the list, no new card, no error) and whether a request was sent (yes, POST, 400).
18. (multi, booklet) User clicks X while the server is down for writes (DELETE fails): card disappears now (yes); error shown (no); card reappears after navigating back to the list (yes); MessageList state still contains it (no).
19. (output prediction, booklet) Visit `/edit/627d2e50fc4ebd4933877aae` (absent): the form shows empty boxes, the page does not crash; the console shows the 404 response and a TypeError.
20. (output prediction, booklet) getMessages returns null because the GET failed with 500: the whole page goes blank (render error on `null.map`), Header included.
21. (mcq, booklet) Which component and which hook supply `messageId` in EditMessage (`useParams` from the `/edit/:messageId` route in App.js).
22. (output prediction, extension booklet) Not logged in, user clicks Add with valid fields: server answer (401 `{"error":"Invalid JWT"}`, since X-Auth carries the text `null`) and screen (back on the list, no new card).
23. (multi, extension booklet) Which requests reach MongoDB when the stored token is tampered: GET list (yes), GET one for the edit form (yes), PUT on Save (no, 401 from checkToken), DELETE (no).

Every key gets run again in `_verify/` and logged in `_verify/KEYS.md` when the questions are written; the scripts that produced the facts above are `run-book.js`, `run-client.js`, `run-client2.js`, `run-auth.js`, `run-client-auth.js`, `tok.js`, `bc.js`, `bearer.js`, `weather.js`, `cors.js`, `ls.js`. Items 14, 18, 19, 20 depend on the book code exactly as printed (including its bugs); keep the booklet code identical to the book's.

### KEY core points (imp:1)
1. Token flow: login once with username/password → server verifies and returns a signed token → browser stores it (localStorage) → every protected request carries it (X-Auth in the book, `Authorization: Bearer` elsewhere) → server verifies the signature; missing or invalid → 401.
2. A JWT is header.payload.signature in base64: the payload is readable by anyone, but any change breaks the signature, and only the secret's holder can make valid tokens. jwt-simple `encode`/`decode` (decode throws on a bad token); jsonwebtoken `sign`/`verify` (verify throws; its `decode` checks nothing).
3. Store a slow, salted hash, never the password and never an encryption of it: `hashSync(pw, 10)` gives a different 60-char string each time; `compareSync(attempt, hash)` returns true/false; the 10 is the cost factor; lost passwords can only be reset.
4. Message Board API: GET /api/messages → 200 array newest first; GET /:id → 200 / 404 absent / 400 malformed; POST → 201 + document / 400 invalid; PUT /:id → 204 / 404 / 400; DELETE /:id → 204 (even when absent, book bug) / 400.
5. MessageApi never throws on an error status: it logs and returns null; components do not check the result, so Add and Save navigate home and Delete removes the card whatever the server said.
6. MessageList: `messages` starts `[]`, `isLoading` starts true (spinner); the `[]` effect fetches once (twice in dev StrictMode) and sets both; `deleteFromList` updates state without waiting for the server.
7. EditMessage gets `messageId` from `useParams`, loads the message in an effect on `[messageId]`, and the form fills only after the GET answers; Save always sends a PUT.
8. Where things live: port and middleware in server.js, DB name in db.js, schema in models/message.js, routes in api/messages.js, all fetch calls in MessageApi.js, URL→component map in App.js, state in the components.

## 7. Book errors and gaps found (all verified by running)

1. Figure 8.2.1: the printed token is the one for `{"username":"bob"}` (from the JWT activity), but the code encodes `{"username":"bsmith"}` and the next line says "Decoded payload: bsmith". The real bsmith token is the one in the HTTP figure that follows (`...eyJ1c2VybmFtZSI6ImJzbWl0aCJ9.yuHqmPCs...`). Slides use the correct pair.
2. api/messages.js DELETE checks `result.matchedCount === 0`, but `deleteOne` returns `{acknowledged, deletedCount}`; `undefined === 0` is false, so deleting an absent id answers 204, never 404 (Mongoose 6 and 9). Keep the book's code in the booklet panels (exam fidelity) and show the bug as a guess-then-run; the fix is `result.deletedCount === 0`.
3. The back end uses Mongoose callbacks, removed in Mongoose 7. With today's `npm install mongoose` (9.x) the server crashes on the first GET: "Query.prototype.exec() no longer accepts a callback". The code works unchanged with mongoose@6. (Same issue may surface in ch7; coordinate wording.)
4. Figure 8.5.7 is captioned `react-client/src/MessageApi.js`; the project is `mern-client`.
5. public/index.html has no `<script>` tag for src/index.js (it looks like a create-react-app file, where the tag is injected). With Parcel the entry page needs `<script type="module" src="../src/index.js"></script>` or similar, and the client's `npm start` script is never shown. Slides show the file as printed and mention the script tag in one line.
6. addMessage/editMessage/deleteMessage return `response.body`, a ReadableStream, not the saved message. Harmless (unused) but misleading in a "what does addMessage return" question; avoid that item or key it as "a stream".
7. Not errors, but traps when combining sections: the 8.2 `login()` sends a form-encoded body, which the Message Board server (express.json only) cannot read (500); bcryptjs now prints `$2b$` where the book shows `$2a$`; the book's screenshot shows "5 min ago" style while react-time-ago with the en-US locale prints "5 minutes ago".

## 8. Verification housekeeping

`_verify/` keeps the scripts and the source copies (`book/`, `auth/`, `client/src/`, `client-auth/src/`, `views/weather.pug`); node_modules, bundles and lock files are deleted after the run. To rerun: `npm install express morgan cors mongoose mongoose6@npm:mongoose@6 mongodb-memory-server jwt-simple bcryptjs jsonwebtoken react react-dom react-router-dom@6 react-router-bootstrap react-bootstrap react-time-ago javascript-time-ago jsdom esbuild pug playwright-core`, bundle the client with esbuild (`--jsx=automatic --loader:.js=jsx`), then `node run-book.js 6`, `node run-client.js`, `node run-auth.js`, `node run-client-auth.js`.
