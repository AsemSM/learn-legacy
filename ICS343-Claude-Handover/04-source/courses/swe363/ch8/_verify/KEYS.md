# ch8 Practice keys, as run (2026-12-17)

Runs: `node practice-keys.js` (deck code from ch8/content.js written to ./deck and run: Node 24.13, Express 5.3.0, jwt-simple 0.6.1,
bcryptjs 3.0.3, Mongoose 9.13.6 and 6.13.15, MongoDB 8 via mongodb-memory-server), `node run-client.js` and `node run-client-auth.js`
(the book's React client, bundled with esbuild, rendered in jsdom against the real server), `node weather.js` (stand-in API).
Logs: log-keys.txt, log-client.txt, log-client-auth.txt (deleted with node_modules after the run; the lines below are copied from them).

| item | what ran | output | key |
|---|---|---|---|
| W8-N1 | concept (no code): the route's source is server-only; a browser fetch would carry `appid` in code every visitor downloads | n/a | C |
| W8-N2 | weather.js, mode badkey (API answers 401 JSON) | `badkey -> 500 ... Cannot read properties of undefined (reading 'temp')`; .catch not reached | B |
| W8-N3 | jwt-simple: decode parts without secret; swap payload; change one character; mint with the secret | middle part `{"username":"bsmith"}`; both changes THROW "Signature verification failed"; minted jwhite token decodes | A, B, D |
| W8-N4 | jwt.decode(swapped payload, "supersecret") | THROWS Signature verification failed | A |
| W8-N5 | book Figure 8.2.2 server, GET /api/status | no header 401 Missing X-Auth header; `X-Auth: jwhite` 401 Invalid JWT; bsmith token 200 Enjoying a beautiful day! | A, C, B |
| W8-N6 | same server, header value from `getItem` of a missing key | getItem -> null; header value "null"; 401 Invalid JWT | B |
| W8-N7 | Node fetch + jsdom localStorage | GET with body THROWS "Request with GET/HEAD method cannot have body"; `localStorage.token()` TypeError not a function; Authorization 401 Missing X-Auth header; X-Auth with getItem("token") 200 | C |
| W8-N8 | book login()/displayStatus() with jsdom localStorage against the users API | before login null; after wrong password null; after right password token stored; list filled; after removeItem list stays empty (401). Reload survival: STORY run in Chromium (ls.js) | T, F, T, T |
| W8-N9 | bcrypt.hashSync twice | differ true; length 60; prefix $2b$10$; compareSync(pw, hash) true with two arguments | A, B, C |
| W8-N10 | book Figure 8.3.4 variant | prints "Not the same" | B |
| W8-N11 | concept (no code) | n/a | B |
| W8-N12 | users API with bcrypt (deck code) | add 201, stored `$2b$10$...` length 60; OpenSesame 401 Bad password; pgren 401 Bad username; right password 200 token | compareSync, 401, Bad username |
| W8-N13 | regex over the deck's server files | port in server.js, message_db in db.js, required text in models/message.js, router.put in api/messages.js: all true | server.js, db.js, models/message.js, api/messages.js |
| W8-N14 | board server, await routes, Mongoose 9 | POST 201; PUT 204; GET absent 404 Not Found; GET abc 400 CastError (Mongoose 6 callback server: same 404) | 201, 204, 404, 400 |
| W8-N15 | book callback routes on Mongoose 6.13.15 | DELETE first 204; DELETE second 204 | C (204) |
| W8-N16 | book callback routes on Mongoose 6.13.15 | GET /abc 400 `{"name":"CastError",...}` | A |
| W8-N17 | run-client.js load / | immediately: spinner=true cards=[]; after fetch: spinner=false, two cards | [], setIsLoading(false), after the first render |
| W8-N18 | run-client.js C (Add) | POST body {"username":"sam","text":"Free couch!"} 201, then GET /api/messages, new card first | order as listed |
| W8-N19 | run-client.js D (empty Add) | POST {"username":"","text":""} 400; console.log Response; path / ; cards unchanged; no error text | D |
| W8-N20 | run-client.js J (DELETE mocked 500) | card gone at once; console.log Response 500; back to list: card shown again | A, C, D |
| W8-N21 | run-client.js H (edit absent id) | GET 404, unhandledRejection TypeError reading 'username'; path /edit/..., h1 present, inputs empty | A |
| W8-N22 | run-client.js K (list GET mocked 500) | window error null.map; h1=NO, no buttons: blank page | C |
| W8-N23 | run-client-auth.js (tampered token, edit, Save) | GET /:id 200 (from DB); PUT 401 Invalid JWT; GET list 200 | A, C |
| W8-W1 | guard truth table | only username="sam" text="hi" -> true | model answer |
| W8-W2 | board server Mongoose 9: printed vs `deletedCount` | before: DELETE absent 204, deleteOne result {"acknowledged":true,"deletedCount":0}; after fix: 404 Not Found | model answer |
| checks | check-jwt-server: bmsith/opensesame 401 Bad username/password; check-routes: `?id=` 404 Cannot DELETE /api/messages | as run above | |

Wrong options argued once each: none defensible after these runs (W8-N7 option B fails only because `token` is a string; W8-N22's spinner option would be right only if fetch threw, which is the "server down" case, not a 500).
