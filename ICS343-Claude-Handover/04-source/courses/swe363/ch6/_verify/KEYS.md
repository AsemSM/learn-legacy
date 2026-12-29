# ch6 Practice keys, verified by running (2026-12-16, Node 24.13.0)

Express keys: `node practice-keys.js e5` (Express 5.3.0) and `e4` (4.22.3): identical results (keys-e5.txt, keys-e4.txt).
Module keys: `node pw/modules.js` in Chromium 1259, page served by real Express static (pw/modules.out.txt).
Form keys: `node pw/form.js`, Chromium submits the real form to Express (pw/form.out.txt).

| id | what ran | output (key) |
|---|---|---|
| W6-N23 | definitions (book 6.1 tables), no code | front end goes through back end; React library; Express for Node.js; Angular TypeScript; Vue.js is a framework (false option) |
| W6-N1 | http server, GET /about | 200 text/html `<h1>Hello, Node.js!</h1>` |
| W6-N2 | http server (same runs) | listen starts; writeHead sets status 200; end finishes the response (see N3) |
| W6-N3 | http server without end(): practice-keys.js (body never finishes, callback ran, no error) and pw/noend.js (fetch gets 200 text/html headers, body never finishes; Chromium shows "Hello, Node.js!" with readyState loading) | status 200 T; Node ends it F; never finishes T; callback runs T; error F |
| W6-N4 | npmstart/: package.json scripts.start = node server.js; `npm start` | "server.js ran" (npx start / npm exec start not run: they would fetch a registry package named start) |
| W6-N5 | npm's own semver.satisfies(v, "^1.9.1") | 1.9.1 true, 1.9.2 true, 1.10.0 true, 2.0.0 false, 1.8.9 false |
| W6-N6 | `npm list` in e5 (local only: express, morgan); `npm install express` adds "^5.3.0" to dependencies; npm start (N4); -g goes to {prefix}/node_modules (npm docs, book figure) | T, F, F, T, F |
| W6-N25 | each line as its own ESM file in Node | export const ok; const export SyntaxError; export sayHi; SyntaxError; export function ok; export { } ok |
| W6-N8 | Chromium: `import bye from "./goodbye.js"` ok (Hello!, Hi!, Goodbye!); braces: SyntaxError no export named sayGoodbye; "goodbye.js" bare: Failed to resolve (same rule as "hello.js" run) | import bye |
| W6-N9 | Chromium: hello.js `export { sayHello };` | no alert; SyntaxError ... does not provide an export named 'sayHi' |
| W6-N10 | Chromium: page imports `{ sayHello }` only | alert Hello!; ReferenceError sayHi is not defined |
| W6-N11 | Chromium: no type=module, bare "hello.js", file://, sayHi() call removed, default as bye | first three: no alert; last two: alerts run |
| W6-N7 | static on public/: /hello.html 200, /bye.html 404; express() alone does not listen (app.listen needed) | F, T, T, T |
| W6-N12 | routes GET /hello + POST /goodbye | POST /hello 404; /Hello 200; /hello/ 200; /hellooo 404; /hello?x=1 200 |
| W6-N13 | app.get('/hello') then app.use(logRequest); GET /hello, GET /other | terminal: only "Request: GET for /other" |
| W6-N14 | logRequest without next(), GET /hello | NO RESPONSE; terminal "Request: GET for /hello" |
| W6-N24 | fixed logRequest with next() | 200 Hello, Express!; terminal "Request: GET for /hello" |
| W6-N22 | book table 6.4.1 (definition) | express-session |
| W6-N19 | GET /hello?name=Doctor+Who&age=21; GET /hello | "Hello, Doctor Who!"; "Hello, undefined!" |
| W6-N15 | pw/form.js request log | GET /hello.html (static), then POST /hello [application/x-www-form-urlencoded], req.body {"name":"Tamika","age":"24"}, page Hello, Tamika! |
| W6-N16 | urlencoded + POST /hello | req.body.age "24", typeof string |
| W6-N17 | POST /hello without urlencoded | 500 text/html; TypeError reading 'name' of undefined (4 and 5) |
| W6-N18 | pw/form.js | Content-Type application/x-www-form-urlencoded |
| W6-N20 | /users/:username | /users/abc 200; /users/jblack?x=1 200; /users/ 404; /user/jblack 404; /users/a/b 404 |
| W6-N21 | weather app.param | /weather/12345 404 application/json {"error":"Unknown ZIP code"}; without next() /weather/80015 NO RESPONSE |

Wrong options argued once each: none defensible on Express 4 or 5 (all results identical). N6 "npm install grunt -g ... project node_modules" false by npm docs, not run (no global install on this machine).
