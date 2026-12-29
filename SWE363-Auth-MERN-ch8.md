# SWE 363 Web Engineering and Development: Chapter 8, Authentication and a full MERN app

*Part of the full export (swe363-course.md). Exported from the course app; read from the source (04-source, loaded the way tools/build.py loads it).*

How to use this file: it is the full text of an interactive course app, flattened so it can be read without running it. Headings: `##` chapter, `###` section, `####` slide (in deck order). Under each slide, a small italic line gives its position (Chapter N, slide k of n, counted the way the app counts, including the Practice launcher slides) and its stable id (`chapter:slide-id`), so you can point the student back to it; in the app, adding `#ch3-why-frames` (chapter, hyphen, slide id) to the course link opens that slide. Teaching slides give the explanation, then the worked example, what is on the board (tables as Markdown tables, drawn figures as their labels), the steps of step-through slides, a description of the interactive model (the app's own tutor notes: what it shows, its controls and key values), any hint, and the Remember line. Quick checks give the question, lettered options with the correct one marked, the answer, why, why not the others, the hint and the source. The Practice part at the end lists the textbook questions with answers and explanations. Subscripts are written as x_k and powers as x^k. Answers are included: when helping a student, guide before revealing.

## Chapter 8: Authentication and a full MERN app

**Scope:** Third-party web APIs and API keys, the OpenWeatherMap request from an Express route (URLSearchParams, fetch, then, response.json, res.render with Pug, failure cases); token-based authentication, JWT structure and signing, jwt-simple encode/decode, /api/auth and /api/status with X-Auth, localStorage, jsonwebtoken and Bearer as a mapping; password hashing (MD5, SHA-1, hash vs encrypt, dictionary attacks, salt, LinkedIn 2012, strong passwords, bcryptjs hashSync/compareSync and cost); the MERN Message Board back end (server.js, db.js, Message model, five routes, status codes, the deleteOne 204 bug, cors and preflight, callbacks vs await) and front end (index.html, index.js, App.js routes, MessageApi, MessageList, Message, AddMessage, EditMessage, failure cases); and the board with login (checkToken, header near misses, Login component, body format).

*Reading: Web Engineering and Development textbook, Chapter 8 (third-party web APIs, authentication, password hashing, the MERN Message Board) · 53 slides in the deck (8 quick checks), 25 book questions, sections: 0. Start, 1. A server calls an API, 2. Tokens, 3. Password hashing, 4. Message Board: back end, 5. Message Board: front end, 6. Login for the board, 7. Mixed review*

**Key points of the chapter:**
- Token flow: log in once with username and password, the server checks them and returns a signed token, the browser stores it (localStorage), every protected request carries it (X-Auth here, often `Authorization: Bearer`), and the server checks the signature; missing or invalid means 401.
- A JWT is header.payload.signature in base64url: anyone can read the payload, but any change breaks the signature, and only the holder of the secret can make valid tokens. jwt-simple `decode` throws on a bad token.
- Store a slow, salted hash, never the password and never an encryption of it: `hashSync(pw, 10)` gives a different 60-character string each call, `compareSync(attempt, hash)` gives true or false, and a lost password can only be reset.
- The Message Board API: GET /api/messages 200 newest first; GET /:id 200, 404 absent, 400 malformed; POST 201 with the document or 400; PUT /:id 204, 404 or 400; DELETE /:id 204 (even for an absent id, a bug in the printed code) or 400.
- MessageApi never throws on an error status: it logs the response and returns null. The components do not check, so Add and Save go home and the X removes the card whatever the server answered.
- MessageList starts with `messages = []` and `isLoading = true` (spinner); the `[]` effect loads once and sets both; deleteFromList removes the card without waiting for the server.
- EditMessage gets `messageId` from `useParams`, loads the message in an effect on `[messageId]`, and fills the form only when the GET answers; Save always sends a PUT.
- Where things live: port and middleware in server.js, the database name in db.js, the schema in models/message.js, the routes in api/messages.js, every fetch in MessageApi.js, paths to components in App.js, state in the components.

### 8.0 Start

#### Authentication and a full MERN app

*Label: SWE 363 · Chapter 8 · Chapter 8, slide 1 of 53 · title slide · id `ch8:start`*

**The question this chapter answers:** when a React page, an Express server and a MongoDB database run as one app, what exactly happens, file by file and request by request, when a user loads the page, posts, edits, deletes, logs in, or shows up with a bad token?

**The plan.** First the server learns to call someone else's API. Then two security ideas: how a server knows who is asking (signed tokens), and how it stores passwords so a stolen database does not give them away (salted hashes). Then one complete app, the **Message Board**, runs on these slides: its screen, its files, its code, its requests and its database, all live.

**After this chapter you can** read an app the way an exam booklet prints it and say what each click sends, which line answers, and what the screen shows next, including when something fails.

#### One app, four layers

*Label: The map · Chapter 8, slide 2 of 53 · teaching slide · id `ch8:mern`*

The Message Board lets anyone read, post, edit and delete short messages. It is built on the **MERN** stack, one layer per letter. **MongoDB** stores the messages as documents. **Express** receives the web API requests and answers them. **React** runs in the browser, draws the screen and calls the web API. **Node** hosts the web server that runs Express.

The roles are easy to swap under pressure. Showing a form for a new message is React; receiving the new message from the browser is Express; running the web server is Node; adding the message to the database is MongoDB.

Front end and back end are two separate projects: `mern-client` and `mern-server`. The rest of the chapter fills in each arrow.

**On the board:**

**React**in the browsershows the UI, calls the web API

Message Board *Add Message*

Anyone need a ride?*bookkid223 · 5 minutes ago*

Looking for a roommate.*jojo · 6 hours ago*

GET /api/messages*→**←*JSON array

**Express**on **Node**Express answers the API requests; Node hosts the server

find()*→**←*documents

**MongoDB**message_dbstores the messages as documents

To show the list, React asks the server for the messages, the server asks MongoDB, and the documents travel back the same way.

**Remember:** MERN: MongoDB stores, Express answers API requests, React draws the UI in the browser and calls the API, Node hosts the server.

### 8.1 A server calls an API

#### A server can be a client too

*Label: A server calls an API · Chapter 8, slide 3 of 53 · teaching slide · id `ch8:third-party-api`*

A **third-party web API** is hosted by someone else and open to any web client: weather, maps, images, trivia. Many are free; others sell a subscription. Most ask for an **API key**, a string that identifies the developer or app making the call, so the provider can track usage and cap the number of requests per time period. The key identifies the app, not the person using it.

The OpenWeatherMap Weather API answers a GET to `/data/2.5/weather` with JSON. Three query parameters do the work: `zip`, `units` (standard, metric for Celsius, or imperial for Fahrenheit) and `appid`, the key. Other parameters, such as a city name, are in its documentation.

**On the board:**

http://api.openweathermap.org/data/2.5/weather?zip=90210&units=imperial&appid=APIKEY

endpointZIP codeunitsAPI key

| Key? | Example APIs |
|---|---|
| Yes (6) | Bing Web Search, Facebook Graph, Google Maps Platform, Last.fm Music Discovery (albums, songs, artists), NASA Image and Video Library (tax funded), OpenWeatherMap |
| No (2) | Pokémon, Trivia |

**Remember:** A third-party web API is someone else's API open to any client; an API key identifies the calling app and lets the provider track and limit its requests.

#### The weather route, step by step

*Label: A server calls an API · Chapter 8, slide 4 of 53 · teaching slide · id `ch8:weather-route`*

An Express route can call the Weather API itself, with `fetch` (built into Node 18 and later; older code used the node-fetch module). `URLSearchParams` turns an object into `zip=90210&units=imperial&appid=APIKEY`; numbers become strings and the order is kept.

`fetch` returns a promise. The first `then` runs once the API's response has arrived and returns `response.json()`, another promise. The second `then` runs when that one resolves, with the weather object, and `res.render` fills weather.pug. Wind speed would be `data.wind.speed`.

Why ask from the server? The key stays in server code and is never sent to visitors' browsers.

**Step through** (6 steps):
1. Shows: **BrowserExpress serverOpenWeatherMap** GET /weather ```
app.get("/weather", function(req, res) {   const zip = 90210;
   const params = new URLSearchParams({
      zip: zip,
      units: "imperial",
      appid: "APIKEY"});    fetch("http://api.openweathermap.org/data/2.5/weather?" + params)
      .then(response => response.json())
      .then(data => {
         const locals = {
            data: data,
            zip: zip
         };
         res.render("weather", locals);
      })
      .catch(error => console.log(error))
});
``` The browser requests `/weather` from the Express server, and the GET route runs.
2. Shows: **BrowserExpress serverOpenWeatherMap** GET /weather URLSearchParams ```
app.get("/weather", function(req, res) {
   const zip = 90210;
   const params = new URLSearchParams({      zip: zip,      units: "imperial",      appid: "APIKEY"});
   fetch("http://api.openweathermap.org/data/2.5/weather?" + params)
      .then(response => response.json())
      .then(data => {
         const locals = {
            data: data,
            zip: zip
         };
         res.render("weather", locals);
      })
      .catch(error => console.log(error))
});
``` `URLSearchParams` builds the query string `zip=90210&units=imperial&appid=APIKEY`.
3. Shows: **BrowserExpress serverOpenWeatherMap** GET /weather URLSearchParams GET ...weather?zip=90210&units=imperial&appid=APIKEY ```
app.get("/weather", function(req, res) {
   const zip = 90210;
   const params = new URLSearchParams({
      zip: zip,
      units: "imperial",
      appid: "APIKEY"});    fetch("http://api.openweathermap.org/data/2.5/weather?" + params)      .then(response => response.json())
      .then(data => {
         const locals = {
            data: data,
            zip: zip
         };
         res.render("weather", locals);
      })
      .catch(error => console.log(error))
});
``` `fetch` sends a GET to the Weather API with that query string. The route function returns; the promise waits.
4. Shows: **BrowserExpress serverOpenWeatherMap** GET /weather URLSearchParams GET ...weather?zip=90210&units=imperial&appid=APIKEY 200 { json } ```
app.get("/weather", function(req, res) {
   const zip = 90210;
   const params = new URLSearchParams({
      zip: zip,
      units: "imperial",
      appid: "APIKEY"});    fetch("http://api.openweathermap.org/data/2.5/weather?" + params)
      .then(response => response.json())      .then(data => {
         const locals = {
            data: data,
            zip: zip
         };
         res.render("weather", locals);
      })
      .catch(error => console.log(error))
});
``` OpenWeatherMap answers with JSON. Now the first `then` runs.
5. Shows: **BrowserExpress serverOpenWeatherMap** GET /weather URLSearchParams GET ...weather?zip=90210&units=imperial&appid=APIKEY 200 { json } response.json() ```
app.get("/weather", function(req, res) {
   const zip = 90210;
   const params = new URLSearchParams({
      zip: zip,
      units: "imperial",
      appid: "APIKEY"});    fetch("http://api.openweathermap.org/data/2.5/weather?" + params)
      .then(response => response.json())      .then(data => {         const locals = {
            data: data,
            zip: zip
         };
         res.render("weather", locals);
      })
      .catch(error => console.log(error))
});
``` `response.json()` turns the JSON into an object; when it resolves, the second `then` receives it as `data`.
6. Shows: **BrowserExpress serverOpenWeatherMap** GET /weather URLSearchParams GET ...weather?zip=90210&units=imperial&appid=APIKEY 200 { json } response.json() 200 HTML from weather.pug views/weather.pug ```
title Weather
body
   h2 Weather for #{zip}
   p Current temp:
      | #{data.main.temp} °F
   p Description:
      | #{data.weather[0].description}
   p Humidity:
      | #{data.main.humidity}%
``` The browser localhost:8080/weather **Weather for 90210** Current temp: 53.2 °F Description: clear sky Humidity: 71% `res.render("weather", locals)` fills weather.pug with `data` and `zip`, and the page goes to the browser.

**Interactive model (described, since it runs only in the app):** Six-step player of the weather route: GET /weather, URLSearchParams builds zip=90210&units=imperial&appid=APIKEY, fetch calls api.openweathermap.org/data/2.5/weather, the first then returns response.json(), the second renders weather.pug: Weather for 90210, Current temp: 53.2 °F, clear sky, Humidity 71%.

**Remember:** fetch returns a promise; the first then runs when the response arrives and returns response.json(); the second gets the parsed object; res.render sends the page.

#### When the weather API misbehaves

*Label: A server calls an API · Chapter 8, slide 5 of 53 · teaching slide · id `ch8:weather-fails`*

The route has one `.catch`. Does it protect the browser? A call to someone else's API can fail in two ways: the provider rejects the key, or the network is down. Guess first, then switch between the cases.

For each case, follow the chain: does `fetch` get a response? Which `then` runs, or does `.catch` run? And which line, if any, ever calls `res`? The note under each case gives the rule.

**Interactive model (described, since it runs only in the app):** Weather failure model (guess first, one select): normal gives the weather page; a wrong API key gives a 401 JSON that fetch does not reject, Pug throws reading temp of undefined, the browser gets a 500 page; no network makes fetch reject, .catch only logs TypeError: fetch failed, and the browser never gets a response.

**Remember:** fetch does not reject on 401: the bad key reaches Pug, which throws (500 page). A network failure lands in .catch, which only logs, so the browser gets no response.

#### Quick check: The weather route

*Label: Check · The weather route · Chapter 8, slide 6 of 53 · quick check · id `ch8:check-weather`*

**Question:** The weather page should show Celsius instead of Fahrenheit. Which change to the route does that?

- **A.** `units: "standard"`
- **B.** `units: "celsius"`
- **C.** `units: "metric"`  (correct)
- **D.** `temp: "C"`

**Answer:** C. `units: "metric"`

**Why:** The Weather API's `units` parameter takes standard, metric or imperial; metric gives Celsius.

**Why not the others:**
- A: standard is the API's default unit set (temperatures in kelvin), not Celsius.
- B: "celsius" is not one of the three values the API accepts.
- D: The query uses `units`; there is no `temp` parameter in the request.

**Hint:** The parameter takes one of three unit systems.

*Source: book activity 8.1.3*

#### Practice from the book

*Label: Practice · A server calls an API · Chapter 8, slide 7 of 53 · practice launcher · id `ch8:practice-s1`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W8-N1, W8-N2.

### 8.2 Tokens

#### Who is asking?

*Label: Tokens · Chapter 8, slide 8 of 53 · teaching slide · id `ch8:token-flow`*

A web API that lets anyone add or delete data is a toy. **Authentication** means checking that a user is who they claim to be, and most sites do it with a username and password plus a **token**.

In **token-based authentication** the password travels once. The server checks it and hands back a **signed token**: a string made with a secret key only the server knows. The browser stores it and sends it with every later request. The server never remembers who logged in; it only checks the signature.

Two related protocols: **OpenID** lets you log in with an account you already have at Google or Facebook (authentication); **OAuth** lets an app use a provider's services for you, as a game reads your Facebook friends (authorization).

**Step through** (5 steps):
1. Shows: **BrowserWeb server** POST bsmith / password **Browser storage:** empty User bsmith types a username and password; the browser POSTs them to the server.
2. Shows: **BrowserWeb server** POST bsmith / password user is valid: make token **Browser storage:** empty The server checks that the username and password are valid and creates a token.
3. Shows: **BrowserWeb server** POST bsmith / password user is valid: make token token (browser stores it) **Browser storage:** `token` = `eyJ0eXAi...` The token comes back, and the browser stores it for later requests.
4. Shows: **BrowserWeb server** POST bsmith / password user is valid: make token token (browser stores it) GET api/calendar + token **Browser storage:** `token` = `eyJ0eXAi...` The app wants bsmith's calendar, so the request `GET api/calendar` carries the token.
5. Shows: **BrowserWeb server** POST bsmith / password user is valid: make token token (browser stores it) GET api/calendar + token token is valid: calendar data **Browser storage:** `token` = `eyJ0eXAi...` The server validates the token and sends back bsmith's calendar data.

**Interactive model (described, since it runs only in the app):** Five-step token flow: bsmith POSTs username/password, the server validates and makes a token, the browser stores it, GET api/calendar carries the token, the server validates it and returns the calendar.

**Remember:** Log in once, get a signed token, store it, send it with every request; the server checks the signature instead of remembering sessions.

#### Inside a JSON Web Token

*Label: Tokens · Chapter 8, slide 9 of 53 · teaching slide · id `ch8:jwt-inside`*

A **JSON Web Token** (JWT, said "jot") is three parts joined by periods: `Header.Payload.Signature`. The header is JSON naming the token type and the signing algorithm, `{"typ":"JWT","alg":"HS256"}`; it is almost always the same. The payload is JSON with whatever the server wants to remember, here `{"username":"bob"}`, and differs per user.

Both are **base64 encoded**: rewritten in 64 printable characters, not hidden. The signature is HMAC SHA256 over the encoded header, a period and the encoded payload, using the server's secret.

Change the payload or the secret and watch which parts change. The last row decodes the middle part without the secret.

**Interactive model (described, since it runs only in the app):** JWT model: payload {"username":"bob"} and secret supersecret give eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VybmFtZSI6ImJvYiJ9.Mm0fNOZMBFOrFu99NlnHdz3jkp5IE_BQCNOz4sh1epQ; editing payload or secret recomputes the parts; the payload row is decoded without the secret.

**Remember:** A JWT is three base64url parts, header.payload.signature; the signature is HMAC SHA256 of the first two parts with the secret.

#### Signed, not secret

*Label: Tokens · Chapter 8, slide 10 of 53 · teaching slide · id `ch8:jwt-signed`*

When a token comes back, the server recomputes the signature from the header and payload it received and its own secret. Equal signatures: nothing was changed. Pick what the client sends back.

Swap the payload for jwhite and the old signature no longer fits; change one character of the signature and it no longer fits either. Only someone who knows the secret can make a matching signature, and that is the danger: whoever learns the secret can mint tokens for any user. Keep it long, random and in a configuration file, not in the source code.

Signed is not encrypted. The payload is readable by anyone, so it never holds a password.

**Interactive model (described, since it runs only in the app):** JWT verify model on bsmith's token (secret supersecret): unchanged matches; payload swapped to jwhite, one signature character changed, or signed with another secret fail (jwt.decode throws Signature verification failed); a jwhite token signed with supersecret by someone who learned it passes.

**Remember:** Any change to a JWT breaks its signature; only the holder of the secret can make valid tokens; the payload is readable, never secret.

#### Quick check: JWT

*Label: Check · JWT · Chapter 8, slide 11 of 53 · quick check · id `ch8:check-jwt`*

**Question:** An attacker copies bsmith's JWT from a request but does not know the server's secret. What can the attacker do with the token alone?

- **A.** Recover the secret from the signature
- **B.** Nothing: the payload is encrypted
- **C.** Change the username to jwhite and use it
- **D.** Read the payload, `{"username":"bsmith"}`  (correct)

**Answer:** D. Read the payload, `{"username":"bsmith"}`

**Why:** The payload is only base64 encoded, so anyone can decode it. Changing it breaks the signature, and the secret cannot be worked back out of an HMAC.

**Why not the others:**
- A: HMAC SHA256 is one-way; the signature does not give the secret away.
- B: Base64 is an encoding, not encryption; no key is needed to read it.
- C: A changed payload no longer matches the signature, so the server rejects it.

**Hint:** Base64 is an encoding.

*Source: book activity 8.2.4*

#### jwt-simple: encode, and a decode that throws

*Label: Tokens · Chapter 8, slide 12 of 53 · teaching slide · id `ch8:jwt-simple`*

In Node, the `jwt-simple` module (`npm install jwt-simple`) does the work. `jwt.encode(payload, secret)` returns the token string. `jwt.decode(token, secret)` checks the signature and returns the payload object.

The part to remember is what decode does with a bad token: it does not return `null` or `false`, it **throws**. A changed token gives "Signature verification failed"; a string that is not three parts, such as `"jwhite"`, gives "Not enough or too many segments"; `undefined` gives "No token supplied". That is why every server below wraps `decode` in try and catch.

The same payload and secret give the same token every time.

**Interactive model (described, since it runs only in the app):** Live Node rows with jwt-simple: token for bsmith; decode returns { username: "bsmith" }; same payload and secret give the same token (true); changed last character throws Signature verification failed; "jwhite" throws Not enough or too many segments; undefined throws No token supplied; wrong secret throws Signature verification failed.

**Remember:** jwt.encode(payload, secret) returns the token; jwt.decode(token, secret) returns the payload or throws, never returns null.

#### A server that hands out tokens

*Label: Tokens · Chapter 8, slide 13 of 53 · teaching slide · id `ch8:jwt-server`*

Two routes under `/api`. `POST /api/auth` reads a form-encoded username and password; for bsmith and pass it answers 200 with `{"token": ...}`, for anything else 401 `{"error":"Bad username/password"}`.

`GET /api/status` expects the token in an **X-Auth** header. No header: 401 "Missing X-Auth header". A header that fails decode: 401 "Invalid JWT", even a plain username like `X-Auth: jwhite`. A good token: 200 and bsmith's status.

Can "Working hard!" ever be sent? Only for a valid token with another username, and `/auth` only ever signs bsmith.

**Interactive model (described, since it runs only in the app):** Live Express panel (book Figure 8.2.2): POST /api/auth bsmith/pass 200 {"token":"eyJ...yuHqmPCs..."}; bmsith/opensesame 401 {"error":"Bad username/password"}; GET /api/status without X-Auth 401 Missing X-Auth header; X-Auth: jwhite 401 Invalid JWT; bsmith token 200 {"status":"Enjoying a beautiful day!"}.

**Remember:** Bad login: 401, not 404. Missing X-Auth: 401 Missing X-Auth header. Anything decode rejects: 401 Invalid JWT. Good token: 200.

#### Quick check: Tokens in a server

*Label: Check · Tokens in a server · Chapter 8, slide 14 of 53 · quick check · id `ch8:check-jwt-server`*

**Question:** The server above receives `POST /api/auth` with `username=bmsith&password=opensesame`. What status code comes back?

- **A.** 401  (correct)
- **B.** 200
- **C.** 404
- **D.** 400

**Answer:** A. 401

**Why:** Anything other than bsmith with pass takes the else branch: 401 with "Bad username/password".

**Why not the others:**
- B: 200 needs exactly bsmith and pass; here both are wrong.
- C: The route exists and runs; a failed login is unauthorized, not "not found".
- D: The body is well formed; the route itself chooses 401.

**Hint:** Which branch does the if take?

*Source: book activity 8.2.5*

#### Keeping the token in localStorage

*Label: Tokens · Chapter 8, slide 15 of 53 · teaching slide · id `ch8:token-storage`*

The browser needs somewhere to keep the token between requests. `window.localStorage` stores strings per site and keeps them across reloads and tabs.

This page talks to a different server from the one above: the **users API**, whose api/users.js keeps users in MongoDB. Its `GET /api/status` sends an **array** with every user's username and status, which is why the page loops over `users`, one `<li>` each. The token server above sends one object, `{status: ...}`, for the caller alone.

`login()` POSTs the username and password to `/api/auth`; only if the response is ok does `setItem("token", ...)` store the token. A failed login stores nothing. `displayStatus()` reads it back with `getItem("token")` and sends it in the X-Auth header.

Log in, get the status, then log out (`removeItem`) and ask again. One surprise: with no token stored, `getItem` returns `null`, and the header carries the four letters `null`, so the answer is "Invalid JWT", not "Missing X-Auth header".

**Interactive model (described, since it runs only in the app):** Live page + users API server (its /api/status sends an array of every user) with a Storage line: login() POSTs bsmith/pass form-encoded to /api/auth and setItem stores the token; displayStatus() getItem, GET /api/status with X-Auth, lists bsmith, jwhite, ablack with statuses; after Logout (removeItem) the header sends the text null and the server answers 401 Invalid JWT, so the list does not change.

**Remember:** setItem stores the token only after an ok login; getItem returns it (or null); removeItem logs the user out as far as the API is concerned.

#### Practice from the book

*Label: Practice · Tokens · Chapter 8, slide 16 of 53 · practice launcher · id `ch8:practice-s2`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W8-N3, W8-N5.

### 8.3 Password hashing

#### Never store the password

*Label: Password hashing · Chapter 8, slide 17 of 53 · teaching slide · id `ch8:never-store`*

Now the server checks passwords against a database. If it stores them as typed and the database leaks, every account is gone, and since people reuse passwords, their accounts elsewhere too. Encrypting them does not help: encryption is reversible by design, and the key has to sit on the same server, so a breach that gets the data usually gets the key.

Store a **cryptographic hash** instead: a function that turns text of any length into a fixed-length **digest**, and cannot be run backwards. Type below. The MD5 digest is always 32 hex characters, SHA-1 always 40, and changing one letter changes everything. Different inputs with the same digest can exist (a collision), and attackers can still guess.

**Interactive model (described, since it runs only in the app):** Hash model: typed password gives its MD5 (32 hex) and SHA-1 (40 hex); password MD5 5f4dcc3b5aa765d61d8327deb882cf99, Password MD5 dc647eb65e6711e155375218212b3964.

**Remember:** Store a hash, never the password or an encryption of it: any length in, fixed length out, one-way, and one changed character changes the whole digest.

#### Checking a login without the password

*Label: Password hashing · Chapter 8, slide 18 of 53 · teaching slide · id `ch8:hash-login`*

If the database holds only hashes, how does login work? The server hashes the password the user just typed and compares that hash with the stored one. Equal hashes mean the right password; the real password is never stored and never needed.

Step through pgreen's account. The hashes here are short made-up stand-ins, so the idea stays visible. Note the second attempt: `OpenSesame` differs from `opensesame` only in case, and its hash is completely different.

**Step through** (3 steps):
1. Shows: Database | username | passhash |
|---|---|
| bsmith | `F993GH93F1` |
| jwhite | `83B8F2EE48` |
| ablack | `49A8EF48D3` |
| pgreen | `BC029G8A38` | New user pgreen: `opensesame` → hash → `BC029G8A38` → stored A new user pgreen signs up with `opensesame`. Only its hash goes into the database.
2. Shows: Database | username | passhash |
|---|---|
| bsmith | `F993GH93F1` |
| jwhite | `83B8F2EE48` |
| ablack | `49A8EF48D3` |
| pgreen | `BC029G8A38` | Login pgreen: `OpenSesame` → hash → `75EE39FA90` ≠ `BC029G8A38` **denied** pgreen logs in with `OpenSesame`. Its hash does not match the stored one, so the login is denied.
3. Shows: Database | username | passhash |
|---|---|
| bsmith | `F993GH93F1` |
| jwhite | `83B8F2EE48` |
| ablack | `49A8EF48D3` |
| pgreen | `BC029G8A38` | Login pgreen: `opensesame` → hash → `BC029G8A38` = `BC029G8A38` **allowed** pgreen logs in with `opensesame`. The hashes match, so the user typed the correct password.

**Interactive model (described, since it runs only in the app):** Three-step player of login by hash compare (illustrative hashes): pgreen stored as BC029G8A38; OpenSesame hashes to 75EE39FA90, not equal, denied; opensesame hashes to BC029G8A38, equal, allowed.

**Remember:** At login the server hashes the attempt and compares hashes; equal hashes mean the correct password.

#### Dictionary attacks and salt

*Label: Password hashing · Chapter 8, slide 19 of 53 · teaching slide · id `ch8:salt`*

A stolen table of hashes cannot be reversed, but it can be guessed. A **dictionary attack** hashes likely passwords (words, names, leaked lists) and looks for matching hashes. Attackers **precompute** those tables once and reuse them on every leak.

A **salt** is a random string added to each password before hashing, so two users with the same password get different hashes. A precomputed table is useless; the attacker needs a new table per salt. The salt is not a secret: it is stored with the hash in the database.

LinkedIn, 2012: 6.5 million unsalted SHA-1 hashes leaked and over 60% of the unique passwords were cracked. Because only hashes are stored, a site cannot tell you a lost password; it can only reset it.

**Interactive model (described, since it runs only in the app):** Salt figure: jwhite and pgreen both use opensesame; unsalted SHA-1 hashes are identical and a precomputed table cracks both; with salts Xp7q2W and mR4tLc the SHA-1 of salt + password differ.

**Remember:** A dictionary attack hashes likely passwords and matches them; a random salt per password, stored with the hash, defeats precomputed tables.

#### Strong passwords

*Label: Password hashing · Chapter 8, slide 20 of 53 · teaching slide · id `ch8:strong-passwords`*

Salt slows an attacker down; it does not stop a dictionary from containing your password. A **strong password** is one that is unlikely to be in the attacker's dictionary at all.

It has no dictionary or web words, mixes upper and lower case letters and digits (punctuation helps), is at least 10 characters long, has never been used before on any site, and avoids the popular patterns: a capital first letter, 2 to 4 digits at the end, or a `!` at the end.

**On the board:**

| Password | Verdict | Why |
|---|---|---|
| `fiBPs03!5a` | strong | 10 characters, mixed case, digits, punctuation, no words |
| `PurpleRain` | weak | two dictionary words, capital first letters |
| `qwertyuiop` | weak | a keyboard row: in every dictionary |
| `qwerty123!` | weak | common word, digits and ! at the end |

Among weak passwords, some are less weak

| `abcdef` | letters only |
|---|---|
| `abc123` | a very common pattern |
| `abc%@#` | the strongest of the three: punctuation is rarely guessed |

**Remember:** Strong: no dictionary words, mixed case and digits (plus punctuation), at least 10 characters, never reused, no common pattern.

#### Quick check: Salt

*Label: Check · Salt · Chapter 8, slide 21 of 53 · quick check · id `ch8:check-salt`*

**Question:** A site stores a salted hash for every password. Where is each user's salt kept?

- **A.** Only in the user's browser
- **B.** In the database, next to the hash  (correct)
- **C.** Nowhere: it is thrown away after hashing
- **D.** In a secret file the database cannot see

**Answer:** B. In the database, next to the hash

**Why:** The server needs the same salt again at every login to hash the attempt, so it is stored with the hash. Its job is to make equal passwords hash differently, not to be secret.

**Why not the others:**
- A: The salt is created and used on the server; the browser never sees it.
- C: Without the salt the server could not reproduce the hash at login.
- D: Hiding it is not needed; a salt defeats precomputed tables even when it is known.

**Hint:** What does the server need at the next login?

*Source: book activity 8.3.3*

#### bcrypt: slow on purpose

*Label: Password hashing · Chapter 8, slide 22 of 53 · teaching slide · id `ch8:bcrypt`*

MD5 and SHA-1 are fast and have known weaknesses. Password storage wants functions that are **slow on purpose**, such as bcrypt, scrypt or PBKDF2, so every guess costs the attacker time. In Node: `npm install bcryptjs`.

`bcrypt.hashSync(password, 10)` returns 60 characters that already hold everything: the algorithm, the **cost factor** 10, a 22-character salt and a 31-character digest. A new random salt each call means the same password hashes differently every time, which is why `bcrypt.compareSync(password, hash)`, which returns true or false, needs nothing else. Never compare two hashSync results with `===`.

Each +1 in cost doubles the time. bcryptjs now writes `$2b$`; older hashes show `$2a$`; both verify.

**On the board:**

$2a$10$33M.4Zn7R7k3jHOISHxCe.yUqI4vl9mv4/oeiLuhHDQZcfySVg6wC

algorithmcostsalt (22)digest (31)

Time per hash with bcryptjs 3.0.3 on one laptop: cost 4, 3 ms; 8, 35 ms; 10, 142 ms; 12, 557 ms.

**Interactive model (described, since it runs only in the app):** Live Node rows with bcryptjs 3: hashSync("opensesame", 10) is a 60-character $2b$10$ string, different on every call; compareSync("opensesame", hash) true; compareSync("OpenSesame", hash) false; the book's $2a$10$33M... hash still verifies opensesame (true); hash === a second hashSync result is false.

**Remember:** hashSync(pw, cost) gives a different 60-character $2a$/$2b$ string each call; compareSync(pw, hash) gives true or false; a higher cost takes more time.

#### Hashing inside the users API

*Label: Password hashing · Chapter 8, slide 23 of 53 · teaching slide · id `ch8:hash-api`*

The users API puts it together, with users in MongoDB. `POST /api/user` adds a user and stores `bcrypt.hashSync(req.body.password, 10)`, never the password. Missing username or password: 418.

`POST /api/auth` finds the user by name. Not found: 401 "Bad username". Found, and `compareSync` true: a JWT. Found but false: 401 "Bad password". So adding a user calls hashSync and logging in calls compareSync.

Send the requests in order. Watch the password field in the database: pgreen's holds a `$2b$10$` hash.

**Interactive model (described, since it runs only in the app):** Live users API with bcrypt (urlencoded): POST /api/user pgreen/opensesame/Hiking 201 and the database stores a $2b$10$ hash; username only 418 Missing username and/or password; /api/auth pgreen/OpenSesame 401 Bad password; pgreen/opensesame 200 token; pgren 401 Bad username; GET /api/status with pgreen's token 200 list of usernames and statuses.

**Remember:** POST /api/user stores hashSync(password, 10); POST /api/auth answers 401 Bad username, 401 Bad password, or 200 with a token after compareSync.

#### Practice from the book

*Label: Practice · Password hashing · Chapter 8, slide 24 of 53 · practice launcher · id `ch8:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W8-N9.

### 8.4 Message Board: back end

#### The back end: server.js, db.js, the model

*Label: Message Board: back end · Chapter 8, slide 25 of 53 · teaching slide · id `ch8:server-project`*

The back end is a Node project made with `npm init -y` and `npm install express morgan cors mongoose`. Three middleware lines run in order: `express.json()` fills `req.body` from JSON, `morgan("dev")` logs each request, `cors()` lets a page from another origin read the answers. Then one router takes everything under `/api/messages`, on port 8000.

db.js connects to the database `message_db`; models/message.js says a message needs `username` and `text`, and `posted` defaults to now.

Send the requests: a field not in the schema is dropped silently; a missing text is a 400; and a form-encoded body is never parsed, because only `express.json` is installed.

**Interactive model (described, since it runs only in the app):** Live Message Board server (express.json, morgan dev, cors, router at /api/messages, Database view): POST JSON sam/Free couch! 201 with _id, posted, __v; extra likes field dropped; missing text 400 ValidationError Path `text` is required; form-encoded POST 400 both fields required (req.body undefined); GET /api/messages 200 newest first.

**Remember:** server.js: express.json, morgan, cors, then the router at /api/messages on port 8000; db.js connects to message_db; the schema requires username and text.

#### Why the server needs cors()

*Label: Message Board: back end · Chapter 8, slide 26 of 53 · teaching slide · id `ch8:why-cors`*

The React page and the API live on different **origins**: the page on the client's dev server (Parcel uses port 1234), the API on port 8000. A browser lets a page read an answer from another origin only if the answer says so, with an `Access-Control-Allow-Origin` header. `cors()` adds `Access-Control-Allow-Origin: *` to every reply.

Beyond the textbook, checked in Chromium without `cors()`: a GET still reaches the server and runs, but the browser hides the answer and `fetch` fails with "Failed to fetch". A JSON POST, a PUT or a DELETE is worse: the browser first sends an `OPTIONS` request (a **preflight**) to ask permission, it fails, and the real request is never sent.

**On the board:**

| From the page at :1234 | with cors() | without cors() |
|---|---|---|
| `GET /api/messages` | 200, page reads the array | server runs it; browser blocks the answer |
| `POST` with JSON | OPTIONS 204, then POST 201 | OPTIONS fails; POST never sent |
| `DELETE /api/messages/:id` | OPTIONS 204, then DELETE 204 | OPTIONS fails; DELETE never sent |

The panels on these slides do not enforce CORS; this table is what a real browser does.

**Remember:** cors() lets the React page on another origin read the API; without it the browser hides GET answers and blocks JSON POST, PUT and DELETE at the preflight.

#### The five routes

*Label: Message Board: back end · Chapter 8, slide 27 of 53 · teaching slide · id `ch8:five-routes`*

api/messages.js holds the whole API. The router is mounted at `/api/messages`, so its `"/"` is `/api/messages` and its `"/:id"` is `/api/messages/:id`. The id goes in the path: `/api/messages/627d...`, not `?id=`.

Send each request and read the status. An **absent** id that is well formed (24 hex characters) gets 404 "Not Found"; a **malformed** id like `abc` cannot even be cast to an ObjectId, so the catch sends 400. A good POST answers 201 with the saved document, a good PUT or DELETE 204 with an empty body.

Read the last request too: with `?id=` no route matches, and Express answers 404 "Cannot DELETE /api/messages".

**Interactive model (described, since it runs only in the app):** Sequence panel of the five routes: GET list 200; GET existing id 200; GET absent well-formed id 404 Not Found; GET /abc 400 CastError; POST 201; PUT existing 204; PUT absent 404; PUT text "" 400; DELETE existing 204; DELETE ?id= 404 Cannot DELETE /api/messages.

**Remember:** GET list 200; GET one 200, 404 absent, 400 malformed; POST 201 or 400; PUT 204, 404 or 400; DELETE 204 or 400. The id is part of the path.

#### Deleting what is not there

*Label: Message Board: back end · Chapter 8, slide 28 of 53 · teaching slide · id `ch8:delete-bug`*

The GET route answers 404 for an id no message has. Does the DELETE route? Guess, then send the other requests too, including deleting the same message twice.

**Interactive model (described, since it runs only in the app):** Express panel (guess first) on the printed DELETE route: DELETE of absent id 627d2e50fc4ebd4933877aae answers 204 because deleteOne returns deletedCount, not matchedCount; GET of that id answers 404; deleting an existing message twice gives 204 both times.

**Remember:** deleteOne reports deletedCount, not matchedCount, so the printed DELETE route answers 204 even for a missing id.

#### Callbacks then, await now

*Label: Message Board: back end · Chapter 8, slide 29 of 53 · teaching slide · id `ch8:callbacks-await`*

The routes as printed pass **callbacks** to Mongoose; the panels run the same routes with `async` and `await`. An exam booklet may print either, so read both fluently. Hover each piece to see its twin.

The query is the same: `Message.find().sort("-posted")`. The callback's first argument, `err`, and its `if (err)` branch become the `catch` block. Its second argument, `messages`, is the value `await` returns. The else branch is simply the next line after the await. And the callback's plain function becomes an `async` one.

The printed callbacks run on Mongoose 6; Mongoose 7 and later reject them, which is why the panels use await. The answers are identical.

**On the board:**

As printed (callback)

As run here (await)

**Interactive model (described, since it runs only in the app):** Two code views: the printed callback GET route and its async/await twin; hovering linked phrases lights err/if(err) with catch, messages with the awaited value, function with async function.

**Remember:** Callback (err, result) maps to try/await/catch: err is the catch, result is what await returns; Mongoose 7 and later reject callbacks.

#### Quick check: The web API

*Label: Check · The web API · Chapter 8, slide 30 of 53 · quick check · id `ch8:check-routes`*

**Question:** Which request deletes the message with id `627d2e50fc4ebd4933877aae`?

- **A.** `POST /api/messages/627d2e50fc4ebd4933877aae`
- **B.** `DELETE /api/messages?id=627d2e50fc4ebd4933877aae`
- **C.** `DELETE /api/messages/:id/627d2e50fc4ebd4933877aae`
- **D.** `DELETE /api/messages/627d2e50fc4ebd4933877aae`  (correct)

**Answer:** D. `DELETE /api/messages/627d2e50fc4ebd4933877aae`

**Why:** The route is `router.delete("/:id")` under `/api/messages`, so the id replaces `:id` in the path.

**Why not the others:**
- A: POST to an id matches no route; deleting needs the DELETE method.
- B: A query string is not part of the path; no DELETE route matches `/api/messages`, so Express answers 404.
- C: `:id` is a placeholder in the route, never typed in the URL; this path has one segment too many.

**Hint:** Where does :id sit in the route?

*Source: book activity 8.4.4*

#### Practice from the book

*Label: Practice · Message Board: back end · Chapter 8, slide 31 of 53 · practice launcher · id `ch8:practice-s4`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W8-N13, W8-N14.

### 8.5 Message Board: front end

#### The front end: three entry files

*Label: Message Board: front end · Chapter 8, slide 32 of 53 · teaching slide · id `ch8:client-project`*

The client is its own project, `mern-client`, bundled by Parcel. Three files start it. `public/index.html` links the Bootstrap CSS and has the empty `<div id="root">`. `src/index.js` sets TimeAgo's English locale and renders `<App/>` inside `StrictMode` and `BrowserRouter`. `src/App.js` draws the Header on every screen and maps three paths to three components.

So which file does what is a fair question: the CSS link is in index.html, BrowserRouter and TimeAgo in index.js, the Routes in App.js. Router and Bootstrap are tools here: read them, no need to memorise their options. An unknown path such as `/foo` shows the Header and nothing below it.

**On the board:**

```
mern-client/
├── package.json        parcel, react-bootstrap, react-router-dom@6, ...
├── public/
│   └── index.html      Bootstrap CSS link, <div id="root">
└── src/
    ├── index.js        TimeAgo locale, StrictMode, BrowserRouter
    ├── App.js          Header + three Routes    ├── MessageApi.js   every fetch to the server
    └── components/
        ├── Header.js       title, Add Message button
        ├── MessageList.js  messages, isLoading; loads; deletes
        ├── Message.js      one card: X, ✎, text, user, time
        ├── AddMessage.js   empty form; Add posts
        └── EditMessage.js  filled form; Save puts
```

src/App.js (the component)

```
function App() {
   return (
      <Container className="mt-3">
         <Header />
         <Routes>
            <Route path="/" element={<MessageList />} />            <Route path="/add" element={<AddMessage />} />            <Route path="/edit/:messageId" element={<EditMessage />} />         </Routes>
      </Container>
   );
}
```

**Remember:** index.html: Bootstrap CSS and #root; index.js: TimeAgo, StrictMode, BrowserRouter; App.js: Header and Routes / MessageList, /add AddMessage, /edit/:messageId EditMessage.

#### MessageApi: the only door to the server

*Label: Message Board: front end · Chapter 8, slide 33 of 53 · teaching slide · id `ch8:message-api`*

No component calls `fetch` itself. Every request goes through `MessageApi.js`, five async functions around one `apiEndpoint`. Three of them take an id: `getMessage`, `editMessage`, `deleteMessage`. `getMessage("abc")` fetches `http://localhost:8000/api/messages/abc`.

Read the pattern once and you know all five: if `response.ok`, return the data; else `console.log(response)` and return `null`. A 400 or 404 never throws, so the caller cannot tell unless it checks for null, and no caller does. Only a request that gets no answer at all throws ("Failed to fetch").

One oddity: the write functions return `response.body`, a stream, not the saved message. Nothing uses it.

**On the board:**

| Function | Request | Returns when ok |
|---|---|---|
| `getMessages()` | GET apiEndpoint | the array |
| `getMessage(messageId)` | GET apiEndpoint/id | the message object |
| `addMessage(message)` | POST, JSON body | `response.body` |
| `editMessage(messageId, messagePart)` | PUT apiEndpoint/id, JSON | `response.body` |
| `deleteMessage(messageId)` | DELETE apiEndpoint/id | `response.body` |
| Any non-2xx status: `console.log(response)`, return `null`. No throw. |   |   |

```
async function getMessage(messageId) {
   const response = await fetch(`${apiEndpoint}/${messageId}`);
   if (response.ok) {
      return response.json();   }
   else {
      console.log(response);
      return null;   }}
```

**Remember:** MessageApi wraps every fetch; ok returns the data, anything else logs and returns null without throwing; getMessage, editMessage and deleteMessage take the id.

#### Quick check: MessageApi

*Label: Check · MessageApi · Chapter 8, slide 34 of 53 · quick check · id `ch8:check-message-api`*

**Question:** Which MessageApi function is called without a message id?

- **A.** `getMessage`
- **B.** `deleteMessage`
- **C.** `addMessage`  (correct)
- **D.** `editMessage`

**Answer:** C. `addMessage`

**Why:** A new message has no id yet: MongoDB creates `_id` when it is saved. addMessage POSTs to the bare endpoint.

**Why not the others:**
- A: getMessage(messageId) loads one message for the edit form.
- B: deleteMessage(messageId) puts the id in the DELETE path.
- D: editMessage(messageId, messagePart) puts the id in the PUT path.

**Hint:** Which message has no _id yet?

*Source: book activity 8.5.4*

#### Loading the list

*Label: Message Board: front end · Chapter 8, slide 35 of 53 · teaching slide · id `ch8:load-list`*

Open `/`. MessageList starts with `messages = []` and `isLoading = true`, so the first render shows only the spinner. After that render the effect with `[]` calls `getMessages()`, which sends `GET /api/messages`.

When the array arrives, `setMessages` and `setIsLoading(false)` cause a new render, and one Message card per document replaces the spinner, newest first.

Look at the log: in development, StrictMode runs every effect twice, so each visit sends two GETs. A production build sends one.

**Interactive model (described, since it runs only in the app):** Message Board booklet on MessageList: first render shows the spinner (messages [], isLoading true), the [] effect sends GET /api/messages (twice in development StrictMode), then cards appear newest first: Anyone need a ride? (bookkid223, 5 minutes ago), Looking for a roommate. (jojo, 6 hours ago).

**Remember:** MessageList renders the spinner first (isLoading true), the [] effect loads the array, and setIsLoading(false) swaps in the cards, newest first.

#### One card

*Label: Message Board: front end · Chapter 8, slide 36 of 53 · teaching slide · id `ch8:one-card`*

Each card is a **Message** component with two props: `value`, the message object, and `delete`, a function from MessageList. It shows the text, a ✎ link to `/edit/` plus the id, an X button, and a footer with the username and the time, which `ReactTimeAgo` turns into "5 minutes ago".

The X does not hide anything itself. Its `onClick` calls `deleteMessage(message._id)`, and `deleteMessage` here is only the local name for `props.delete`, which is MessageList's `deleteFromList`. Two different functions share the name: this one, and MessageApi's. Clicking ✎ changes the path to `/edit/627d...`.

**On the board:**

```
function Message(props) {
   const message = props.value;
   const deleteMessage = props.delete;   const editRoute = `/edit/${message._id}`;   return (
      <Card className="mb-3">
         <Card.Body>
            <CloseButton className="float-end"
               onClick={() => deleteMessage(message._id)} />            <Link to={editRoute} className="float-end">&#x270E;</Link>            {message.text}
         </Card.Body>
         <Card.Footer className="text-muted">
            {message.username}
            <ReactTimeAgo className="float-end"
               date={new Date(message.posted)} locale="en-US" />
         </Card.Footer>
      </Card>
   );
}
```

**Remember:** Message gets value (the message) and delete (MessageList's deleteFromList); X calls it with message._id; ✎ links to /edit/.

#### Deleting a message

*Label: Message Board: front end · Chapter 8, slide 37 of 53 · teaching slide · id `ch8:deleting`*

Click the X on the first card. Message calls `props.delete`, which is `deleteFromList`. It calls `deleteMessage(messageId)` without `await`, and in the same moment filters the card out of state.

So the screen does not wait for the server. The card is gone in the next render, while the DELETE is still on its way. If the server refuses, nothing tells the user; the card simply comes back the next time the list loads.

**Interactive model (described, since it runs only in the app):** Booklet: clicking X on a card calls deleteFromList, which sends DELETE /api/messages/<id> without await and removes the card from state at once; the server answers 204.

**Remember:** deleteFromList sends the DELETE without await and removes the card from state at once; a failed DELETE shows nothing until the list reloads.

#### Adding a message

*Label: Message Board: front end · Chapter 8, slide 38 of 53 · teaching slide · id `ch8:adding`*

Click Add Message: the path becomes `/add` and AddMessage shows an empty form; no request yet. Each keystroke runs `handleChange`, which copies `inputs` with the spread and sets one field: a **controlled** form.

Type a username and a message, then click Add. `handleSubmit` stops the browser's own submit, renames `messageText` to `text` for the API, awaits `addMessage` (POST, 201) and then navigates to `/`. MessageList mounts again, loads again, and the new card is first.

**Interactive model (described, since it runs only in the app):** Booklet: Add Message goes to /add (no request); typing updates inputs; Add sends POST /api/messages with {"username","text"} (201), then navigate("/") reloads the list with the new card first.

**Remember:** AddMessage keeps inputs {username, messageText}; submit builds {username, text}, awaits addMessage (POST 201), then navigate("/") reloads the list.

#### Clicking Add with nothing typed

*Label: Message Board: front end · Chapter 8, slide 39 of 53 · teaching slide · id `ch8:add-empty`*

The form has no checks of its own. What happens when both boxes are empty and the user clicks Add? Guess, then click it and watch the Network row and the sequence.

Follow the chain the same way as before: what `handleSubmit` builds, what the server says to it, what `addMessage` returns, and what runs after the `await`.

**Interactive model (described, since it runs only in the app):** Booklet on /add (guess first): Add with both boxes empty sends POST {"username":"","text":""}, the server answers 400 ValidationError, addMessage logs and returns null, and the app still navigates to / with no new card and no error shown.

**Remember:** Add with empty fields still POSTs, gets 400, and navigates home with no message shown; guarding needs if (inputs.username && inputs.messageText).

#### Editing a message

*Label: Message Board: front end · Chapter 8, slide 40 of 53 · teaching slide · id `ch8:editing`*

Click ✎ on a card. The path becomes `/edit/` plus its id, and `useParams()` reads `messageId` from the `/edit/:messageId` route in App.js.

The form first renders empty. Then the effect on `[messageId]` sends `GET /api/messages/` plus the id, and only when the message arrives does `setInputs` fill the boxes. That is the moment EditMessage calls setInputs.

The buttons differ from AddMessage only in the label: **Save**. Save sends a PUT even when nothing changed (204), then goes home. Cancel sends nothing.

**Interactive model (described, since it runs only in the app):** Booklet: clicking the pencil opens /edit/<id>; the form renders empty, the [messageId] effect sends GET /api/messages/<id> and setInputs fills it; Save sends PUT (204) even with no changes, then navigates home; Cancel sends nothing.

**Remember:** EditMessage reads messageId with useParams, its [messageId] effect GETs the message and fills the form; Save always PUTs (204), then navigates home.

#### Quick check: Editing

*Label: Check · Editing · Chapter 8, slide 41 of 53 · quick check · id `ch8:check-edit`*

**Question:** When does EditMessage call `setInputs({ username: ..., messageText: ... })` with the message's values?

- **A.** Before the first render runs
- **B.** After the user clicks Save
- **C.** After the GET for the message returns  (correct)
- **D.** After the PUT returns 204

**Answer:** C. After the GET for the message returns

**Why:** The effect runs after the first render, awaits getMessage(messageId), and then calls setInputs with the loaded values.

**Why not the others:**
- A: The first render shows the empty initial state; effects run after rendering.
- B: Save calls editMessage and then goBack; it does not refill the form.
- D: After the PUT the component navigates home; it never sets inputs again.

**Hint:** What does the effect await?

*Source: book activity 8.6.3*

#### When the app breaks

*Label: Message Board: front end · Chapter 8, slide 42 of 53 · teaching slide · id `ch8:app-breaks`*

Three failures, three different screens. Pick each and watch.

**An absent id in the edit path.** The GET gets 404, `getMessage` returns `null`, and `message.username` throws a TypeError *inside the effect's async function*. That error does not reach React: the form just stays empty.

**The list request fails** (here the server answers 500). `setMessages(null)`, then the render calls `null.map`. An error *during rendering* unmounts the whole app: a blank page, Header included.

**The server is down.** `fetch` throws "Failed to fetch", `getAllMessages` stops before `setIsLoading(false)`, and the spinner turns forever.

**Interactive model (described, since it runs only in the app):** Booklet with three variants: /edit/<absent id> gets 404, getMessage returns null, message.username throws inside the async effect, form stays empty, page survives; list GET answering 500 makes setMessages(null) and null.map throws during render, blank page; server down makes fetch throw and the spinner stays forever.

**Remember:** Absent edit id: empty form, page survives (error in an async effect). Failed list GET: null.map during render blanks the page. Server down: spinner forever.

#### Practice from the book

*Label: Practice · Message Board: front end · Chapter 8, slide 43 of 53 · practice launcher · id `ch8:practice-s5`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W8-N17, W8-N19, W8-N21.

### 8.6 Login for the board

#### Locking the writes

*Label: Login for the board · Chapter 8, slide 44 of 53 · teaching slide · id `ch8:lock-writes`*

Beyond the textbook, built only from its parts: put the chapter's login in front of the Message Board. Reading stays public; posting, editing and deleting need a token.

On the server, a User model and `api/users.js` (hashSync to register, compareSync and `jwt.encode` to log in) are mounted at `/api`, and a `checkToken` function runs **before** the POST, PUT and DELETE handlers: `router.post("/", checkToken, ...)`. It is middleware for one route: no header, 401 "Missing X-Auth header"; decode throws, 401 "Invalid JWT"; otherwise `next()`.

On the client, MessageApi gains `login()`, `logout()` and an X-Auth header on the three write calls; App gains `/login`.

**On the board:**

```
// Lets the request through only with a valid JWT in X-Auth
function checkToken(req, res, next) {
   const token = req.headers["x-auth"];
   if (!token) {      return res.status(401).json({ error: "Missing X-Auth header" });   }
   try {
      req.username = jwt.decode(token, secret).username;      next();   }
   catch (ex) {
      res.status(401).json({ error: "Invalid JWT" });   }
}
```

```
router.get("/", async function(req, res) { ...             // public
router.post("/", checkToken, async function(req, res) { ...router.put("/:id", checkToken, async function(req, res) { ...router.delete("/:id", checkToken, async function(req, res) { ...
```

**Remember:** checkToken runs before POST, PUT and DELETE only: no X-Auth gives 401 Missing X-Auth header, a token decode rejects gives 401 Invalid JWT, else next().

#### One header, five spellings

*Label: Login for the board · Chapter 8, slide 45 of 53 · teaching slide · id `ch8:token-line`*

Every write request now depends on one header line, and near misses are easy. Pick each request the client might send and read checkToken's answer.

Header names are case-insensitive, and Node lowercases them, so `X-Auth` and `x-auth` both arrive as `req.headers["x-auth"]`. A token in `Authorization` instead is simply missing. `Bearer` in front of it, or the text `null`, fails decode. A good token with an empty text passes the check and then fails the schema: 400, not 401.

Beyond the textbook, many apps spell the same idea with the jsonwebtoken module (`jwt.sign` makes, `jwt.verify` checks or throws) and the header `Authorization: Bearer <token>`. Read whichever spelling the booklet's own code uses.

On the server side the near miss is `req.headers["X-Auth"]` with capitals: always `undefined`, so every request would be "Missing".

**Interactive model (described, since it runs only in the app):** Express panel with checkToken on POST: X-Auth or x-auth with the good token 201; Authorization header 401 Missing X-Auth header; X-Auth: Bearer <token> 401 Invalid JWT; X-Auth: null 401 Invalid JWT; no header 401 Missing X-Auth header; good token with empty text passes checkToken then 400 ValidationError.

**Remember:** X-Auth and x-auth both work; Authorization is missing; "Bearer " or "null" is Invalid JWT; req.headers["X-Auth"] is always undefined.

#### Logging in, and a bad token

*Label: Login for the board · Chapter 8, slide 46 of 53 · teaching slide · id `ch8:login-board`*

Beyond the textbook: the board with login. Not logged in, click Add Message, fill both boxes and click Add. What does the server answer? Guess first, then open the Network row.

Then click Login and try sam with a wrong password, then with `opensesame`, and add again. Watch the Storage line and the `X-Auth` header on each write request; the database view shows sam's password as a bcrypt hash.

**Interactive model (described, since it runs only in the app):** Booklet of the board with login (guess first): not logged in, Add sends X-Auth: null and gets 401 Invalid JWT, back on the list with no new card; Login sam with a wrong password 401 Bad password and the Alert Bad username or password; sam/opensesame stores the token and Add then gets 201.

**Remember:** Not logged in, X-Auth carries the text null: 401 Invalid JWT and the client goes home quietly. A wrong password shows the Alert and stores nothing.

#### The login that sends the wrong body

*Label: Login for the board · Chapter 8, slide 47 of 53 · teaching slide · id `ch8:body-format`*

Why does the board's `login()` send JSON, when the earlier status page sent `new URLSearchParams(...)`? Because the Message Board server installs only `express.json()`.

Send the earlier, form-encoded login to this server. Nothing parses the body, so in Express 5 `req.body` stays `undefined`, `req.body.username` throws a TypeError, and the answer is a 500 error page, not a 401. The rule from Express still holds, now with consequences: the body format the client sends must match a parser the server installed.

In Express 4, `express.json()` leaves `req.body` as `{}` instead, so the same request finds no user and the route answers 401 "Bad username" (run with Express 4.22). On an exam, check which Express version the booklet's package.json lists, if it shows one.

**Interactive model (described, since it runs only in the app):** Express panel on the board server with only express.json: a form-encoded POST /api/auth leaves req.body undefined, req.body.username throws, 500 error page (in Express 4 req.body is {} and it answers 401 Bad username); the JSON login for sam/opensesame answers 200 with a token.

**Remember:** A form-encoded login sent to a server with only express.json(): in Express 5 req.body is undefined, req.body.username throws, 500; in Express 4 req.body is {} and the answer is 401 Bad username.

#### Quick check: The locked board

*Label: Check · The locked board · Chapter 8, slide 48 of 53 · quick check · id `ch8:check-login`*

**Question:** The token stored in the browser has one character changed. The user opens a message, edits it and clicks Save. Which requests reach MongoDB?

- **A.** The GET and the PUT
- **B.** Only the GET that fills the form  (correct)
- **C.** Only the PUT
- **D.** Neither: checkToken blocks both

**Answer:** B. Only the GET that fills the form

**Why:** GET routes have no checkToken, so the form loads. The PUT carries the changed token, decode throws, and checkToken answers 401 before the route runs.

**Why not the others:**
- A: The PUT stops at checkToken with 401 "Invalid JWT"; its handler never calls updateOne.
- C: The PUT is exactly the request that is blocked; the GET is public.
- D: checkToken sits only on POST, PUT and DELETE; reading stays public.

**Hint:** Which routes have checkToken in front of them?

*Source: login extension built from book parts (8.2 checkToken, 8.4 routes)*

#### Practice from the book

*Label: Practice · Login for the board · Chapter 8, slide 49 of 53 · practice launcher · id `ch8:practice-s6`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W8-N23.

### 8.7 Mixed review

#### One click, nine hops

*Label: Mixed review · Chapter 8, slide 50 of 53 · teaching slide · id `ch8:one-click`*

A booklet question can start anywhere in this chain and ask for the next hop, or the one before. Read it top to bottom (screen to database) and bottom to top (which click made this request?).

Then change one fact and follow it through. Empty boxes: the chain stops at the schema with 400, and the last two hops still happen. Not logged in, on the locked board: it stops at checkToken with 401, and again the user lands on the list.

**On the board:**

1. **Screen**The user clicks **Add** on the /add form.
2. **AddMessage.js**The form's `onSubmit` runs `handleSubmit`: `preventDefault()`, then it builds `{username, text}` from `inputs`.
3. **MessageApi.js**`addMessage(message)` calls `fetch` with POST and a JSON body.
4. **Network**`POST /api/messages`, Content-Type application/json.
5. **server.js**`express.json()` fills `req.body`; morgan logs; cors adds its header; the router at `/api/messages` takes it.
6. **api/messages.js**`router.post("/")` runs `new Message(req.body)` and saves it.
7. **models/message.js + MongoDB**The schema checks username and text, adds `posted`; MongoDB stores the document; the route answers 201.
8. **AddMessage.js**`await addMessage` returns; `goBack()` calls `navigate("/")`.
9. **MessageList.js**The list mounts again, its effect sends `GET /api/messages`, and the new card appears first.

**Remember:** Click, handleSubmit, addMessage, POST, express.json, router.post, save, 201, navigate("/"), GET, new card: and the failures branch off without the client noticing.

#### The whole app on one page

*Label: Mixed review · Chapter 8, slide 51 of 53 · teaching slide · id `ch8:whole-app`*

Everything an exam booklet would print about this app, in one place. Before an exam, cover the right column and answer: which file holds the port? The database name? The required fields? The PUT route? Every fetch? The `/edit/:messageId` path? The `messages` state?

Answers: server.js, db.js, models/message.js, api/messages.js, MessageApi.js, App.js, MessageList.js.

**On the board:**

```
mern-server/
├── package.json
├── server.js
├── db.js
├── models/
│
└── api/
```

```
mern-client/
├── package.json
├── public/
│
└── src/
```

| Request | Success | Failure |
|---|---|---|
| `GET /api/messages` | 200, array, newest first | 400 database error |
| `GET /api/messages/:id` | 200, one message | 404 `Not Found` absent id; 400 malformed id |
| `POST /api/messages` | 201, the saved message | 400 ValidationError |
| `PUT /api/messages/:id` | 204, empty body | 404 absent id; 400 invalid |
| `DELETE /api/messages/:id` | 204, empty body | 400 malformed id; an absent id also gets 204 |

State: MessageList `messages`, `isLoading`; AddMessage and EditMessage `inputs`; Login `inputs`, `error`. Everything else is props, the URL or localStorage.

**Remember:** Port and middleware: server.js; database: db.js; schema: models/message.js; routes: api/messages.js; fetches: MessageApi.js; paths: App.js; state: the components.

#### Jump to the slide that explains each idea

*Label: Concept index · Chapter 8, slide 52 of 53 · teaching slide · id `ch8:concept-index`*

Each idea has one home slide. Use this list to jump back when you revise.

**On the board:**

| Idea | Home slide |
|---|---|
| MERN layers and their jobs | One app, four layers |
| Third-party web API, API key, Weather API parameters | A server can be a client too |
| URLSearchParams, fetch, then, response.json, res.render | The weather route, step by step |
| fetch on 401, .catch that never answers | When the weather API misbehaves |
| Authentication, token flow, OpenID, OAuth | Who is asking? |
| JWT header, payload, signature, base64 | Inside a JSON Web Token |
| Tampering, secret key storage | Signed, not secret |
| jwt.encode, jwt.decode and its errors | jwt-simple: encode, and a decode that throws |
| /api/auth, /api/status, X-Auth, 401 | A server that hands out tokens |
| localStorage setItem, getItem, removeItem | Keeping the token in localStorage |
| Cryptographic hash, MD5, SHA-1, hash vs encrypt | Never store the password |
| Login by comparing hashes | Checking a login without the password |
| Dictionary attack, salt, LinkedIn 2012 | Dictionary attacks and salt |
| Strong passwords | Strong passwords |
| bcryptjs hashSync, compareSync, cost factor | bcrypt: slow on purpose |
| /api/user, /api/auth with hashes | Hashing inside the users API |
| server.js, db.js, Message model, express.json | The back end: server.js, db.js, the model |
| cors(), origins, preflight | Why the server needs cors() |
| The five routes and status codes | The five routes |
| deleteOne and the 204 bug | Deleting what is not there |
| Mongoose callbacks vs await | Callbacks then, await now |
| index.html, index.js, App.js, Routes | The front end: three entry files |
| MessageApi functions, null on error | MessageApi: the only door to the server |
| MessageList state, effect, spinner, StrictMode | Loading the list |
| Message props, ReactTimeAgo, edit link | One card |
| deleteFromList without await | Deleting a message |
| AddMessage, controlled form, navigate | Adding a message |
| Empty Add, the && guard | Clicking Add with nothing typed |
| EditMessage, useParams, [messageId] effect | Editing a message |
| Render error vs effect error, spinner forever | When the app breaks |
| checkToken on write routes | Locking the writes |
| Header name near misses, jsonwebtoken, Authorization: Bearer | One header, five spellings |
| Login component, bad token on the board | Logging in, and a bad token |
| Body format vs parser | The login that sends the wrong body |
| One action as a chain | One click, nine hops |

#### Finish

*Chapter 8, slide 53 of 53 · finish slide · id `ch8:finish`*

## Practice: book questions

### Chapter 8: Authentication and a full MERN app, book questions

#### 8.1 A server calls an API (book questions)

##### W8-N1

*mcq · Generated: concept*

**Question:** The weather page could call OpenWeatherMap straight from the browser. Why does the example call it from the Express route instead?

- **A.** Browsers cannot send a GET request to another domain
- **B.** `fetch` is only available in Node 18 and later
- **C.** The API key stays in server code, never sent to visitors  (correct)
- **D.** OpenWeatherMap answers only requests from port 8080

**Answer:** C. The API key stays in server code, never sent to visitors

**Explanation:** Code that runs in the browser is downloaded by every visitor, so a key in it is public. In the route, the key never leaves the server.

**Why not the others:**
- A: Browsers can send cross-origin GET requests; whether the page may read the answer depends on CORS headers, not on the domain alone.
- B: Browsers have had fetch for years; Node 18 is when Node got it.
- D: The API does not care which port the caller uses; it checks the appid key.

*Source: book section text 8.1 (calling the API from the web server)*

##### W8-N2

*mcq · Generated: output prediction*

**Question:** The key is wrong, so OpenWeatherMap answers `401` with `{"cod":401,"message":"Invalid API key..."}`. weather.pug reads `data.main.temp`. What does the browser get for `GET /weather`?

```
app.get("/weather", function(req, res) {
   const params = new URLSearchParams({
      zip: 90210, units: "imperial", appid: "WRONGKEY"});
   fetch("http://api.openweathermap.org/data/2.5/weather?" + params)
      .then(response => response.json())
      .then(data => {
         res.render("weather", { data: data, zip: 90210 });
      })
      .catch(error => console.log(error))
});
```

- **A.** The API's 401 JSON, passed through
- **B.** A 500 error page from Express  (correct)
- **C.** The weather page with blank values
- **D.** No response: .catch logs, nothing is sent

**Answer:** B. A 500 error page from Express

**Explanation:** fetch rejects only when no response arrives; a 401 is a response, so both then callbacks run. `data.main` is undefined, Pug throws while rendering, and Express sends its 500 page.

**Why not the others:**
- A: The route never forwards the API's answer; it only calls res.render.
- C: Pug does not print blanks for a missing object: reading `temp` of undefined throws.
- D: .catch would run only if fetch or a then callback rejected; the render error is caught by Express and becomes a 500 page.

*Source: book activity 8.1.4*

#### 8.2 Tokens (book questions)

##### W8-N3

*multi · key question (The JWT idea in one item: readable payload, signature check, secret.) · Generated: select all (zero, one or more)*

**Question:** The server signs `{"username":"bsmith"}` with jwt-simple and the secret `supersecret`. Which statements are true? Select all that apply.

- **A.** Anyone holding the token can read `bsmith` from its middle part.  (correct)
- **B.** Changing one character of the token makes `jwt.decode` throw.  (correct)
- **C.** The header part is encrypted with the secret.
- **D.** Whoever knows the secret can make tokens the server accepts.  (correct)
- **E.** For a changed token, `jwt.decode` returns `null`.

**Answer:** A. Anyone holding the token can read `bsmith` from its middle part., B. Changing one character of the token makes `jwt.decode` throw., D. Whoever knows the secret can make tokens the server accepts.

**Explanation:** Header and payload are only base64url encoded. The signature covers both, so any change fails the check, and decode throws rather than returning null. The secret is the only thing that makes a signature valid.

*Source: book activities 8.2.3, 8.2.4*

##### W8-N4

*mcq · Generated: near-miss behaviour*

**Question:** A client changes the payload of its token from bsmith to jwhite and sends it back. What does `jwt.decode(token, secret)` do on the server?

- **A.** Throws an error  (correct)
- **B.** Returns `null`
- **C.** Returns `{ username: "jwhite" }`
- **D.** Returns `false`

**Answer:** A. Throws an error

**Explanation:** The recomputed signature no longer matches, and jwt-simple throws `Error: Signature verification failed`. That is why the route wraps decode in try and catch.

**Why not the others:**
- B: jwt-simple never returns null for a bad token; it throws.
- C: That would mean the change went unnoticed; the signature check prevents exactly this.
- D: decode returns the payload object or throws; it has no false result.

*Source: book Figure 8.2.1 (jwt-simple)*

##### W8-N5

*fill · key question (Status codes and messages of a token-protected route, read from code.) · Generated: request and response*

**Question:** The route below is mounted at `/api`. Pick the response to each `GET /api/status`.

```
router.get("/status", function(req, res) {
   if (!req.headers["x-auth"]) {
      return res.status(401).json({error: "Missing X-Auth header"});
   }
   const token = req.headers["x-auth"];
   try {
      const decoded = jwt.decode(token, secret);
      res.json({status: "Enjoying a beautiful day!"});
   }
   catch (ex) {
      res.status(401).json({ error: "Invalid JWT" });
   }
});
```

**Parts and answers:**
- No X-Auth header: **401 Missing X-Auth header  (choices: 401 Missing X-Auth header, 401 Invalid JWT, 404 Not Found, 200 with the status)**
- `X-Auth: jwhite`: **401 Invalid JWT  (choices: 200 with the status, 401 Missing X-Auth header, 401 Invalid JWT, 404 Not Found)**
- `X-Auth:` bsmith's token from /api/auth: **200 with the status  (choices: 401 Invalid JWT, 200 with the status, 401 Missing X-Auth header, 201 Created)**

**Explanation:** An absent header fails the first check. A username is not a token: decode throws "Not enough or too many segments", and the catch sends 401 Invalid JWT. A real token decodes, and the route answers 200.

*Source: book activity 8.2.5*

##### W8-N6

*mcq · Generated: output prediction*

**Question:** Nobody has logged in, so localStorage has no `token` key. `displayStatus()` runs and sends `headers: { "X-Auth": localStorage.getItem("token") }` to the route above. What does the server answer?

- **A.** 401 Missing X-Auth header
- **B.** 401 Invalid JWT  (correct)
- **C.** 200 with the status
- **D.** The request is not sent

**Answer:** B. 401 Invalid JWT

**Explanation:** getItem returns null, and a header value is always text, so the request carries `X-Auth: null`. The header exists, decode throws on "null", and the catch answers 401 Invalid JWT.

**Why not the others:**
- A: The header is present: fetch turns null into the four letters "null".
- C: "null" is not a valid token.
- D: fetch sends the request; nothing checks the value first.

*Source: book activity 8.2.8*

##### W8-N7

*mcq · Generated: near-miss syntax*

**Question:** Which line sends the stored token the way the `/api/status` route expects?

- **A.** `fetch("/api/status", { body: { "X-Auth": localStorage.getItem("token") } })`
- **B.** `fetch("/api/status", { headers: { "X-Auth": localStorage.token() } })`
- **C.** `fetch("/api/status", { headers: { "X-Auth": localStorage.getItem("token") } })`  (correct)
- **D.** `fetch("/api/status", { headers: { "Authorization": localStorage.getItem("token") } })`

**Answer:** C. `fetch("/api/status", { headers: { "X-Auth": localStorage.getItem("token") } })`

**Explanation:** The route reads the header `x-auth` (names are case-insensitive), and the token is stored under the key "token".

**Why not the others:**
- A: A GET request cannot have a body: fetch throws a TypeError before sending.
- B: `localStorage.token` is a string, not a function; calling it throws "is not a function".
- D: The route never reads Authorization, so it answers 401 Missing X-Auth header.

*Source: book activity 8.2.8*

##### W8-N8

*tf · Generated: true or false*

**Question:** About `login()` and `displayStatus()`, starting with empty localStorage. True or false?

**True or false:**
1. Nothing is stored in localStorage until a login succeeds. **True.** setItem runs only inside `if (response.ok)`.
2. A login with the wrong password stores the server's error message as the token. **False.** A 401 makes response.ok false, so setItem never runs.
3. After `localStorage.removeItem("token")`, displayStatus can no longer get the statuses. **True.** getItem now returns null, the header carries "null", and the server answers 401.
4. The token survives a page reload. **True.** localStorage keeps its values per site until they are removed.

**Explanation:** localStorage holds the token only after an ok login, keeps it across reloads, and removeItem is a logout as far as the API is concerned.

*Source: book activity 8.2.8*

#### 8.3 Password hashing (book questions)

##### W8-N9

*multi · key question (What bcrypt hashSync returns and why compareSync is needed.) · Generated: select all (zero, one or more)*

**Question:** About `const hash = bcrypt.hashSync("opensesame", 10);` with bcryptjs. Select all that apply.

- **A.** Running the line twice gives two different strings.  (correct)
- **B.** `hash` is 60 characters long.  (correct)
- **C.** The `10` is the cost factor.  (correct)
- **D.** With the salt, the hash can be decrypted back to the password.
- **E.** `compareSync` needs the salt passed in separately.

**Answer:** A. Running the line twice gives two different strings., B. `hash` is 60 characters long., C. The `10` is the cost factor.

**Explanation:** Each call makes a new random salt, which is stored inside the 60-character string together with the cost. That is why compareSync needs only the password and the hash. A hash is one-way: nothing decrypts it.

*Source: book activity 8.3.5*

##### W8-N10

*mcq · Generated: output prediction*

**Question:** What does this print?

```
const hash = bcrypt.hashSync("qwerty", 10);
if (bcrypt.compareSync("Qwerty", hash)) {
   console.log("Same!");
}
else {
   console.log("Not the same");
}
```

- **A.** Same!
- **B.** Not the same  (correct)
- **C.** It throws: the salts differ
- **D.** It prints the hash

**Answer:** B. Not the same

**Explanation:** Q and q are different characters, so the hashes differ and compareSync returns false.

**Why not the others:**
- A: Hashing is case-sensitive; "Qwerty" is a different password.
- C: compareSync reads the salt from the stored hash; there is no second salt to clash.
- D: Only one of the two console.log calls runs, and neither prints the hash.

*Source: book activity 8.3.5*

##### W8-N11

*mcq · Generated: concept*

**Question:** A team suggests encrypting passwords with AES before saving them, instead of hashing. What is the main problem?

- **A.** AES output is too long for a MongoDB string field
- **B.** The key must sit on the same server, so a breach can decrypt them  (correct)
- **C.** Encrypted passwords cannot be compared at login
- **D.** AES cannot encrypt passwords shorter than 16 characters

**Answer:** B. The key must sit on the same server, so a breach can decrypt them

**Explanation:** Encryption is built to be reversed. The app needs the key to check logins, so it lives where the data lives, and one breach gives both. A hash has no key to steal.

**Why not the others:**
- A: MongoDB strings hold far more than any ciphertext of a password.
- C: They can: decrypt and compare, or encrypt the attempt. Comparing is not the problem; reversibility is.
- D: AES pads short input; length is not a limit.

*Source: book section text 8.3 (password hashing)*

##### W8-N12

*fill · Generated: code reading*

**Question:** The users API stores `bcrypt.hashSync(req.body.password, 10)` in `POST /api/user`, and `POST /api/auth` answers 401 `{"error":"Bad username"}` when no user is found, 401 `{"error":"Bad password"}` when `compareSync` is false, else a JWT.

**Parts and answers:**
- Logging in with the right password calls: **bcrypt.compareSync()  (choices: bcrypt.hashSync(), bcrypt.compareSync(), jwt.decode(), bcrypt.decrypt())**
- Status when the password is wrong: **401  (choices: 200, 404, 401, 403)**
- Body when the username is not in the database: **{"error":"Bad username"}  (choices: {"error":"Bad password"}, {"error":"Missing username and/or password"}, {"error":"Bad username"}, {"error":"Invalid JWT"})**

**Explanation:** Login compares, registration hashes. Both failures answer 401; only the message tells "no such user" from "wrong password".

*Source: book activity 8.3.6*

#### 8.4 Message Board: back end (book questions)

##### W8-N13

*fill · key question (Which file holds what: the commonest booklet question.) · Generated: which file (booklet)*

**Question:** In `mern-server`, which file holds each line?

**Parts and answers:**
- `const port = 8000;`: **server.js  (choices: server.js, db.js, models/message.js, api/messages.js)**
- `mongoose.connect("mongodb://localhost/message_db")`: **db.js  (choices: server.js, models/message.js, db.js, api/messages.js)**
- `text: { type: String, required: true }`: **models/message.js  (choices: api/messages.js, models/message.js, db.js, server.js)**
- `router.put("/:id", ...)`: **api/messages.js  (choices: models/message.js, server.js, db.js, api/messages.js)**

**Explanation:** server.js sets up Express and the port, db.js connects, the model file holds the schema, and api/messages.js holds the routes.

*Source: book activity 8.4.3*

##### W8-N14

*fill · key question (The Message Board API contract.) · Generated: status codes (booklet)*

**Question:** Pick the status code the Message Board server answers.

**Parts and answers:**
- `POST /api/messages` with a valid username and text: **201  (choices: 200, 201, 204, 400)**
- `PUT /api/messages/:id` that updates an existing message: **204  (choices: 200, 201, 204, 404)**
- `GET /api/messages/627d2e50fc4ebd4933877aae`, no such message: **404  (choices: 400, 404, 204, 500)**
- `GET /api/messages/abc`: **400  (choices: 404, 500, 400, 200)**

**Explanation:** POST answers 201 with the saved document; PUT and DELETE answer 204 with no body; a well-formed absent id is 404; "abc" is not an ObjectId, so findById fails with a CastError and the route sends 400.

*Source: book activity 8.4.4*

##### W8-N15

*mcq · Generated: output prediction (callback code)*

**Question:** The route as printed, on Mongoose 6. A client sends `DELETE /api/messages/:id` for the same existing message twice. What does the **second** request get?

```
router.delete("/:id", function(req, res) {
   Message.deleteOne({ _id: req.params.id }, function(err, result) {
      if (err) {
         res.status(400).send(err);
      }
      else if (result.matchedCount === 0) {
         res.sendStatus(404);
      }
      else {
         res.sendStatus(204);
      }
   });
});
```

- **A.** 404 Not Found
- **B.** 400 with a CastError
- **C.** 204 No Content  (correct)
- **D.** 500 Internal Server Error

**Answer:** C. 204 No Content

**Explanation:** deleteOne reports `{ acknowledged: true, deletedCount: 0 }`. It has no matchedCount, so `undefined === 0` is false and the else branch sends 204 again.

**Why not the others:**
- A: 404 would need matchedCount to be 0; that field does not exist on a delete result.
- B: The id is well formed; only a malformed id gives err.
- D: Nothing throws; the route answers normally.

*Source: book Figure 8.4.3 (api/messages.js), run on Mongoose 6*

##### W8-N16

*mcq · Generated: output prediction (callback code)*

**Question:** The route as printed, on Mongoose 6. What does `GET /api/messages/abc` answer?

```
router.get("/:id", function(req, res) {
   Message.findById(req.params.id, function(err, message) {
      if (err) {
         res.status(400).send(err);
      }
      else if (message === null) {
         res.sendStatus(404);
      }
      else {
         res.json(message);
      }
   });
});
```

- **A.** 400 with the CastError as JSON  (correct)
- **B.** 404 Not Found
- **C.** 200 with `null`
- **D.** 500 Internal Server Error

**Answer:** A. 400 with the CastError as JSON

**Explanation:** "abc" cannot be cast to an ObjectId, so Mongoose calls the callback with `err` set; the first branch sends 400 and the error object.

**Why not the others:**
- B: 404 is for a well-formed id with no document; here the query fails before searching.
- C: The callback gets an error, not a null message, and nothing sends 200 with null.
- D: The error reaches the callback and is answered there.

*Source: book Figure 8.4.3 (api/messages.js), run on Mongoose 6*

##### W8-W2

*written · Generated: code repair*

**Question:** This route answers 204 even for an id that no message has. Fix it so a missing message gets 404, and say why the original never does.

```
router.delete("/:id", function(req, res) {
   Message.deleteOne({ _id: req.params.id }, function(err, result) {
      if (err) {
         res.status(400).send(err);
      }
      else if (result.matchedCount === 0) {
         res.sendStatus(404);
      }
      else {
         res.sendStatus(204);
      }
   });
});
```

**Model answer points:**
- Use result.deletedCount === 0 (deletedCount is the field a delete result has)
- Explain that matchedCount is undefined on a delete result, so the old test is never true

**Model answer:** ```
else if (result.deletedCount === 0) {
   res.sendStatus(404);
}
``` deleteOne reports `deletedCount`, not `matchedCount`, so `result.matchedCount` is undefined and `undefined === 0` is always false.

**Explanation:** matchedCount belongs to update results; a delete result has acknowledged and deletedCount only.

*Source: book Figure 8.4.3 (api/messages.js)*

#### 8.5 Message Board: front end (book questions)

##### W8-N17

*fill · key question (MessageList state and effect: spinner first, then cards.) · Generated: which line (booklet)*

**Question:** In MessageList (below), answer for the visit to `/`.

```
function MessageList() {
   const [messages, setMessages] = useState([]);
   const [isLoading, setIsLoading] = useState(true);
   function deleteFromList(messageId) {
      // Delete message from database
      deleteMessage(messageId);
      // Delete message from message list
      setMessages(prevMessages => prevMessages.filter(
         message => message._id !== messageId));
   }
   useEffect(() => {
      async function getAllMessages() {
         const messages = await getMessages();
         setMessages(messages);
         setIsLoading(false);
      }
      getAllMessages();
   }, []);
```

**Parts and answers:**
- `messages` on the first render: **[]  (choices: null, [], undefined, the server's array)**
- The line that makes the spinner disappear: **setIsLoading(false);  (choices: setMessages(messages);, getAllMessages();, setIsLoading(false);, const messages = await getMessages();)**
- When the effect function runs: **after the first render  (choices: before the first render, after the first render, on every render, only when messages changes)**

**Explanation:** useState([]) and useState(true) give the first render a spinner. The effect with `[]` runs after that render, loads the array, and setIsLoading(false) swaps the spinner for the cards.

*Source: book activity 8.6.1*

##### W8-N18

*order · Generated: ordering (booklet)*

**Question:** The user fills in the AddMessage form and clicks Add. Put the hops in order.

**Correct order:**
1. handleSubmit calls event.preventDefault()
2. addMessage(message) calls fetch
3. POST /api/messages reaches the server
4. express.json() fills req.body
5. router.post("/") saves new Message(req.body)
6. The server answers 201
7. navigate("/") shows MessageList
8. GET /api/messages loads the list with the new card

**Explanation:** The click submits the form, the component calls MessageApi, the request passes the parser to the route, the model saves it, and only after the awaited 201 does the app go home and reload the list.

*Source: book activities 8.4.1, 8.6.2*

##### W8-N19

*mcq · key question (MessageApi returns null on errors and nobody checks: the screen does not report failures.) · Generated: what the screen shows (booklet)*

**Question:** On `/add`, both boxes are empty and the user clicks Add. What happens?

- **A.** No request is sent; the button does nothing
- **B.** A POST is sent; the form shows an error message
- **C.** No request is sent; the app goes back to the list
- **D.** A POST is sent; the list shows with no new card  (correct)

**Answer:** D. A POST is sent; the list shows with no new card

**Explanation:** handleSubmit has no check, so `{"username":"","text":""}` is POSTed and the server answers 400. addMessage logs it and returns null, nobody checks, and goBack() runs.

**Why not the others:**
- A: The submit button always runs handleSubmit; nothing disables it.
- B: Nothing in AddMessage shows errors; the 400 only reaches the console.
- C: The request is sent first; only then does the app navigate.

*Source: book activity 8.6.2*

##### W8-N20

*multi · Generated: select all (booklet)*

**Question:** The user clicks X on a card, and the server answers the DELETE with 500. Select all that apply.

- **A.** The card disappears right away.  (correct)
- **B.** An error message appears on the screen.
- **C.** A DELETE request was sent.  (correct)
- **D.** After navigating back to the list, the card is shown again.  (correct)
- **E.** The card is still in MessageList's `messages` state.

**Answer:** A. The card disappears right away., C. A DELETE request was sent., D. After navigating back to the list, the card is shown again.

**Explanation:** deleteFromList calls deleteMessage without await and filters the card out of state at once. The 500 is only logged. The document was never deleted, so the next GET brings it back.

*Source: book activity 8.6.1*

##### W8-N21

*mcq · key question (EditMessage loads in an effect; an error there leaves the form empty.) · Generated: what the screen shows (booklet)*

**Question:** The user opens `/edit/627d2e50fc4ebd4933877aae`, and no message has that id. What does the screen show?

- **A.** The form with empty boxes; the page still works  (correct)
- **B.** A blank page: the whole app unmounts
- **C.** The form with the text "Not Found"
- **D.** The list: the app goes back to `/`

**Answer:** A. The form with empty boxes; the page still works

**Explanation:** The GET gets 404, getMessage returns null, and `message.username` throws inside the async effect. That error is not part of rendering, so React keeps the page and the boxes stay empty.

**Why not the others:**
- B: Only an error during rendering unmounts the app; this one happens in an async function.
- C: Nothing copies the response text into the form.
- D: No code navigates when loading fails.

*Source: book activity 8.6.3*

##### W8-N22

*mcq · Generated: what the screen shows (booklet)*

**Question:** The list request gets 500, so `getMessages()` returns `null`. What does the user see?

- **A.** The spinner, turning forever
- **B.** The Header and an empty list
- **C.** A blank page, Header included  (correct)
- **D.** The Header and an error message

**Answer:** C. A blank page, Header included

**Explanation:** setMessages(null) and setIsLoading(false) render again, and `messages.map` throws on null during rendering. React unmounts the whole tree.

**Why not the others:**
- A: setIsLoading(false) does run; the spinner would stay only if fetch itself threw.
- B: map on null throws; it does not give an empty list.
- D: No component shows errors; the render error removes everything.

*Source: book Figure 8.6.2 (MessageList.js)*

##### W8-W1

*written · Generated: code repair*

**Question:** Clicking Add with empty boxes still sends a POST. Change `handleSubmit` so `addMessage` is called only when both a username and a message text were entered.

```
   async function handleSubmit(event) {
      event.preventDefault();
      const message = {
         username: inputs.username,
         text: inputs.messageText
      };
      await addMessage(message);
      goBack();
   }
```

**Model answer points:**
- An if around the request checks both inputs.username and inputs.messageText (empty strings are falsy)
- addMessage (and goBack) run only inside the if
- preventDefault still runs first, outside the if

**Model answer:** ```
async function handleSubmit(event) {
   event.preventDefault();
   if (inputs.username && inputs.messageText) {
      const message = {
         username: inputs.username,
         text: inputs.messageText
      };
      await addMessage(message);
      goBack();
   }
}
```

**Explanation:** Empty strings are falsy, so `inputs.username && inputs.messageText` is true only when both boxes have text.

*Source: book activity 8.6.2*

#### 8.6 Login for the board (book questions)

##### W8-N23

*multi · Generated: select all (booklet)*

**Question:** The server puts this check in front of POST, PUT and DELETE only; GET routes are public. The browser's stored token has one character changed. The user opens a message with ✎, edits it and clicks Save. Which requests reach MongoDB? Select all that apply.

```
function checkToken(req, res, next) {
   const token = req.headers["x-auth"];
   if (!token) {
      return res.status(401).json({ error: "Missing X-Auth header" });
   }
   try {
      req.username = jwt.decode(token, secret).username;
      next();
   }
   catch (ex) {
      res.status(401).json({ error: "Invalid JWT" });
   }
}
```

- **A.** GET /api/messages/:id that fills the form  (correct)
- **B.** PUT /api/messages/:id sent by Save
- **C.** GET /api/messages that reloads the list afterwards  (correct)
- **D.** None of them: the bad token blocks every request

**Answer:** A. GET /api/messages/:id that fills the form, C. GET /api/messages that reloads the list afterwards

**Explanation:** GET routes have no checkToken, so both GETs reach the database. The PUT carries the changed token, decode throws, and checkToken answers 401 before the handler runs.

*Source: login extension built from book parts (checkToken shown in the question)*
