# web-live: live code panels and the app booklet

A system (plug-in) for web courses (SWE 363). Code on a slide runs for real inside the page: plain JavaScript, an
HTML page with its DOM, React 18 components, and a simulated Node/Express/Mongoose server. A course lists it in
`course.json` `"systems": ["web-live"]`; a chapter gets it with `var WL = K.use('web-live')`.

## Pick the smallest form that teaches it
A figure takes the shape the concept needs at that spot. Small things must look small: one compact block for a
three-line surprise, the full booklet only where the whole app is the point. All forms share one look (one surface,
hairlines between parts, quiet labels) and are backward compatible: `form` is chosen from `mode` when not given.

| form | what it shows | use it for | how |
|---|---|---|---|
| `inline` | code, the console right under it, one block | a few lines whose printed result is the lesson (`map(parseInt)`, `0.1 + 0.2`, try/finally order) | `mode:'js'` (default form) |
| `rows` | one-line expressions, each with its result or error beside it | near-miss rows: `3 == "3"` / `3 === "3"`, `size` vs `size()`, access forms | `mode:'js', rows:['3 == "3"', ...]`; the file (may be empty) runs first as setup; a `let`/`const` row defines a name for later rows |
| `split` | code and the running screen side by side (stacked when narrow) | DOM and React behaviour you watch or click | `mode:'dom'` or `'react'` (default form) |
| `exchange` | server code, the request picker, the response as a browser shows it, the terminal | one route, middleware order, status codes, `req.query` | `mode:'server'` (default form) |
| `sequence` | the request picker and the sequence diagram the requests draw (code folded) | the path of one request through route and database | `mode:'server', form:'sequence'` |
| booklet | Screen, Sequence, Files, Code of one app (`views` picks a subset) | the whole app is the point: the exam booklet, ch8 Message Board, booklet practice | `WL.booklet(...)`; `views:['screen','code']` for a smaller app view |

Code without a live result (syntax, nothing to watch) stays a plain `<pre class="code">` in the slide, not a panel.
`o.code:'fold'` folds the code of any form into one line; `o.code:false` hides it (rows with no setup hide it by themselves).

## API

### `WL.panel(host, o)`: a live code panel
`host` is an element or its id. Returns `{run(), files(), open(name), mark(lines), session, el}`.

| option | meaning |
|---|---|
| `form` | `'inline'`, `'rows'`, `'split'`, `'exchange'`, `'sequence'` (see the table above); default from `mode`. |
| `rows` | rows form: `['expr', ...]` (or `{code}`); each is evaluated after the file and shown with its result or error. |
| `code` | `'fold'` or `false` (see above). |
| `hosts` | `{'api.example.com': 'weather-api.js'}`: `fetch('https://api.example.com/...')` goes to that file, run as its own simulated server (its `app.listen(...)` or `module.exports = app` answers the host). The Network list and the sequence diagram show the real host name (its own lifeline). CORS is shown, not enforced. |
| `db` | server forms and booklets: a Database view, the collections as small document cards, updated after every operation, new documents and changed fields briefly highlighted, deleted ones struck through until the next change. In a booklet, also `views:[...,'db']`. No controls. |
| `storage` | show a small Storage line (localStorage and sessionStorage of the frame, one row per key). The frame always has working in-memory `localStorage`/`sessionStorage` with the real rules (a sandboxed frame would otherwise throw SecurityError); they start empty on every run. |
| `hidden` | files that run but are not shown in tabs or the tree, e.g. `['weather-api.js']`. |
| `id` | name for linked prose (`data-wl="myid:line:3"`); default `p1`, `p2`... in slide order. |
| `files` | ordered `{name: code}`. 1 file: its name; 2-3 files: tabs; 4 or more: a file tree. Paths may have folders (`server/routes/messages.js`). |
| `mode` | `'js'` (console only), `'dom'` (HTML/CSS/JS page), `'react'` (React 18 + hooks, JSX), `'server'` (simulated Node/Express, a request picker and the response as a browser shows it). |
| `editable` | the code can be edited (coloured editor, Tab indents, Ctrl+Enter runs); shows Run, and Reset after a change. |
| `run` | show a Run button even when not editable. |
| `variants` | `[{label, files?:{name: code}, note?, lines?}]`: one select swaps to near-miss versions and reruns. `variants[0]` is normally the code as written (no `files`). `note` (HTML) shows under the result. |
| `variantLabel` | the select's label (default "Version"). |
| `guess` | `{prompt, choices:[html,...], line?, row?, answer?}`: before the first run, a quiet "guess, then run". Picking a choice (or "Just run it") runs the code. Then the outcome is plain, with no score and nothing saved: the target console line is highlighted (the others dimmed) and one sentence under the guess says "✓ Right: line 10 printed 84.75." or "✕ Not quite: line 10 printed 22714298.25, you guessed 84.75." (aria-live). Target: `line` (n-th console line, default the first; a guess with commas like `310, 33, 123` is compared with that many lines), `row` (rows form), or `answer` (index of the right choice; needed in split, exchange and sequence forms, where the result is on the screen, not in the console). |
| `steps` | `[{lines, file?, note?, state?, variant?}]`: a step-through under the panel. Opens on the whole code (complete first); each step marks lines, shows `note` (HTML) and `state` (an object shown as a name/value table, or HTML). Steps describe `variants[0]` unless a step names `variant`. |
| `lines` | lines marked from the start, e.g. `[11,12]` or `'3-5'`. |
| `requests` | server mode: `['GET /hello', 'POST /api/m {"text":"hi"}', {method, url, body, ctype, headers, label}]`; `headers` (e.g. `{'X-Auth': token}`) is sent on any method, GET too, and shown in the select label, under the address bar, in the Network row and on the sequence message (long values shortened); the first is sent on run, the select sends the others. Without it: an address box (`url`, default `/`). |
| `server` | the server entry file when it is not found by itself (a file that requires express and calls `.listen(`). |
| `express` | `4` for Express 4 behaviour (default 5, see Shims). |
| `seed` | starting database documents: `{Message: [{text: 'Hi'}]}` (model name or collection name). |
| `node` | js mode: run as Node (Node's console format, `require` works). |
| `full` | on the wide course layout, place the figure under the text at full width instead of in the right column (rarely needed; the right column fits every form). |
| `libs` | extra browser libraries: `[{name:'react-router-dom', global:'ReactRouterDOM', urls:[...cdn urls]}]`; `require(name)` returns `window[global]`. |
| `caption`, `title`, `open` (first file shown), `port` (default 3000), `latency` (ms per network leg, default 25), `guardMs` (loop guard, default 1500), `maxScreen` (px, default 360) | |

```js
WL.panel('ch4-map', {mode: 'js', files: {'script.js': 'console.log(["1","2","3"].map(parseInt));'},
  guess: {prompt: 'What does it print?', choices: ['<code>[1, 2, 3]</code>', '<code>[1, NaN, NaN]</code>']}});
```

### `WL.booklet(host, o)`: the exam booklet model
Views of ONE app: Screen (the running app), Code (with the file tree beside it), Sequence (UML sequence diagram that
grows as the user acts), Database (`db`) and Trace the data (always offered when the trace module is present). One tab list:
figure area 760 px or wider: the screen on the left, the tabs switch the right pane (code shows about 25 lines);
narrower: one view at a time. While the app loads, the screen shows a spinner line and a page skeleton. Each new request marks its lines in the code (the `fetch` call, the
route, the database call); clicking a message in the diagram opens its file at that line. Console and network sit in
a folded "Console and network" row. Options: `files`, `mode` (default `'react'`; `'dom'` is supported by the runtime but not yet tried in a booklet), `server`, `seed`,
`title`, `views`, `path` (start route, shown in the address bar), `variants: [{label, files?, path?, note?, server?: false}]` (one select: other files, another start path, or `server:false`: nothing listens, so `fetch` rejects with `TypeError: Failed to fetch` like a stopped server; with variants the select replaces Restart), `storage`, `db`, `lanes: {browser, server, db}` (lifeline names), `open`, `full` (default false: it sits in the figure column), `express`, `pagePort` (shown
in the address bar, default 5173).

```js
WL.booklet('ch8-board', {title: 'Message Board', server: 'server/server.js', seed: {Message: [{text: 'Welcome'}]},
  files: {'client/src/App.jsx': APP, 'client/src/main.jsx': MAIN, 'server/server.js': SRV,
          'server/routes/messages.js': ROUTES, 'server/models/Message.js': MODEL}});
```

`trace: true` adds a "Trace the data" view (trace.js, frame side shims/trace.js): the newest request's value through each layer (React props or state, URL, `req.params`/`query`/`body` with types, a `Number()`-style conversion in the handler, the middleware that ran, the query, its result, the response, the state set afterwards), each row linked to its line. Wide: a full-width row under the grid; narrow: one more option in the View select. The booklet also returns `mark(file, spec)`, `unmark()` and `msg(n, on)` for pages outside a slide (Practice booklet sets).

### `WL.guess(host, {prompt, choices, onPick, keep?, justRun?, answer?, reveal?})`
The quiet guess row on its own, for one-off models. Same markup and classes as a panel's guess (`.wl-guess`,
`.wl-gc > button`, `.wl-justrun`), so test_figures counts it as one control kind. `onPick(k)` gets the choice index
(`-1` for "Just run it"); the row then becomes "You guessed X" (or disappears with `keep:false`). With `answer` (and optional `reveal` HTML) it shows the same Right / Not quite sentence as panels; a model that learns the result later calls `verdict(right, html)`. Returns `{el, reset(), verdict(right, html)}`.

Guess slides hide their answer (engine `holdGuess`, 2026-12-17): on any slide whose figure holds a `.wl-guess` row (panel or `WL.guess`), the slide's Remember line, Example card and any element with class `after-guess` stay hidden, with a calm "Make your guess" line, until the reader picks a choice or "Just run it". A slide answered once in the visit shows them at once. Put explanation prose that states the result inside `<div class="after-guess">` in the slide's `idea`.

```js
WL.guess('ch6-pipe-guess', {prompt: 'What does the terminal show?', choices: ['<code>A B</code>', '<code>B A</code>'], onPick: function (k) { ch6_runPipeline() }});
```

### The guess gate
While a slide has an unanswered guess row (a panel's own `guess`, or a `WL.guess` row), every web-live figure on that
slide cannot produce the result: Run, the request and version selects, Restart, the address box, clicks inside the screen
and linked-prose `run`/`act` spans are inert, with the hint "Guess first, or Just run it". File tabs and reading the code
stay free. A guess or "Just run it" unlocks the slide; coming back to it in the same visit it stays unlocked (and a
`WL.guess` row shows its answer and calls `onPick` again). `WL.guess(..., {gate:false})` turns the gate off for a row.

### `WL.code(host, {name, code, editable?, lines?})` and `WL.sequence(host, {db, lanes, open})`
The coloured code view alone (`{get(), set(code), mark(lines)}`), and the sequence diagram alone (`{add(event), reset()}`;
events as the runtime sends them: `{t:'req', id, method, url}`, `{t:'route', rid, method, path}`, `{t:'db', rid, text, ret}`,
`{t:'res', id, status, statusText, ctype, body}`, `{t:'act', text}`).

```js
WL.code('ch5-snip', {name: 'App.jsx', code: SNIPPET, lines: '4-6'});
```

## Linked prose: the text drives the figure, the figure lights the text
Slide text (`idea`, `ex`, plain HTML) may hold spans with `data-wl`. They show as a quiet dotted underline and are
keyboard reachable (Tab, then Enter or Space).

| `data-wl` | the reader hovers or focuses (a tap on a phone) | the reader clicks / presses Enter |
|---|---|---|
| `line:3`, `lines:3-5`, `line:server.js:12` | those lines are marked in the code (the file opens) | |
| `msg:2` | request 2 is drawn in the accent colour in the sequence diagram | |
| `step:2` | | the step-through jumps to step 2 |
| `run` | | the example runs again |
| `act:click #add`, `act:type #name Sara` | | the action happens in the screen, as if the user did it |
| `file:server.js` | | that file opens |

Back the other way: while a step is shown, the spans for that step and for its lines are highlighted; in a booklet or
sequence figure, the span for the newest request (`msg:n`) and its lines are. Several figures on one slide: prefix
`p2:` (slide order) or the figure's `o.id`; no prefix means the first figure. Spans with no figure, or a slide with no
spans, cost nothing.

```js
idea:'<p>The first render calls <span data-wl="line:4">useState(0)</span>; a click runs '+
     '<span data-wl="step:2">setCount(count + 1)</span>, and React <span data-wl="step:3">renders App again</span>.</p>'
```

## How it runs (and why this way)
- **One sandboxed iframe per panel or booklet**: `sandbox="allow-scripts allow-forms"`, no `allow-same-origin`, so user
  code cannot reach the deck, its storage or its styles; its errors stay in its own console.
- **The frame document is built at run time** and set with the `srcdoc` *property*. The built HTML holds no HTML document
  in an attribute, and the frame string has no head tag (the parser implies it). A srcdoc frame inherits the page's CSP,
  which allows inline scripts and cdnjs: exactly what the frame needs. (A blob: URL was not chosen: the artifact CSP may
  not list `blob:` for frames, and srcdoc needs nothing extra.) The lead should still confirm on the live artifact.
- **React** 18.3.1 development UMD (`react`, `react-dom`) loads inside each react frame from cdnjs (the browser caches it).
  The development build is used on purpose: its warnings (missing `key`, etc.) appear in the Console like in Vite dev.
- **JSX and import/export** are compiled in the deck by @babel/standalone 7.26.4 from cdnjs, loaded once and only when a
  file needs it (`.jsx`, or `import`/`export`); every frame reuses it. `retainLines` keeps error line numbers right.
- A calm loading line shows while loading; if cdnjs is unreachable the panel says so plainly ("Could not load ... from
  cdnjs.cloudflare.com ... press Run again"), with no deck errors.
- **Runaway code**: every `while (...)` and `for (;;)` condition gets a guard; a loop that keeps the frame busy for 1.5 s
  throws "Stopped: a loop ran for more than 1.5 s ...". A watchdog also replaces a frame that never reports back (6 s, React 25 s).
- **Files and errors**: each file runs as its own script named `wl:///<file>`, so errors read `App.jsx:7`; inline page
  scripts are padded so their line numbers match the HTML file.
- **Console**: one row per entry with a quiet marker, values coloured by type like devtools; browser code prints like Chrome (`(3) [1, NaN, NaN]`, `{a: 1}`, `Promise {<fulfilled>: 1}`,
  `HTMLCollection(2) [li, li]`, `Uncaught TypeError: ...`); server code prints like Node's `util.inspect`
  (`[ 1, 2 ]`, `{ a: 1 }`, `Promise { 1 }`, `[Object: null prototype] {...}`, `new ObjectId('...')`). Promise state is read
  exactly at log time. Server lines carry a "terminal" tag when a page and a server share one console.
- **ES modules in dom mode** follow Chromium exactly: `<script type="module">` (inline or `src`) is linked before
  anything runs. A bare specifier (`"hello.js"`) gives `TypeError: Failed to resolve module specifier ...`, a missing
  file a 404 line, a missing export `SyntaxError: The requested module './hello.js' does not provide an export named
  'x'`, and in each case nothing in that graph runs; a syntax error is reported by the browser itself (its exact
  message). Modules are deferred, strict, run once, `this` is undefined. `import` in a classic `<script>` gives the
  browser's own "Cannot use import statement outside a module". (`_verify/test_esm.py`: 9/9 cases match real Chromium.)
- **Pages**: an HTML file is loaded in parse order: head scripts run before the body exists (so the classic
  "script in head" null error happens), body scripts run where they stand, then `DOMContentLoaded` and `load` fire.
  Links and forms in a page served by the simulated server navigate inside the frame (GET query or urlencoded POST).

- **Nested projects** (`mern-client/src/index.js`, `mern-server/server.js`): the react entry is found under any `src/`;
  server paths like `express.static('public')` and `fs` reads are relative to the server's folder, `path.join(__dirname, ...)` works,
  and static serving covers every file type. CDN scripts load with `crossorigin`, so library errors show their real text.
- Booklet: Restart sits in the folded "Console and network" row (it is not a third control kind beside the view select).

- **Look and motion**: one surface per figure read from the deck's tokens (`--card --bg --line --ink --accent`), so every
  Look (Classic grey, Glass, Workbench, Sepia, Dark glass) flows in; code keeps the IDE colours; the running page sits as a
  small window. Motion is short (150-300 ms, ease-out, transform and opacity only) and never repeats: the figure rises in,
  Run shows a spinner while it runs, the new screen fades in over the old one, console and network rows come in one after
  another, the guess verdict fades in, new sequence messages slide in along the arrow, changed database fields flash once.
  All of it is off under prefers-reduced-motion. A scrolling code box fades at its bottom edge.

## Shims (simulated server): what they do and do not do
`require` inside server files resolves `./relative` files of the panel and these modules. Each shim is its own file in
`shims/` and runs inside the frame (serialised with `toString`), so it can be extended and tested in Node.
- `express` (shims/express.js): `express()`, `app.get/post/put/patch/delete/all/use/route/param/listen/set`, `express.Router()`
  with mount paths (`req.baseUrl`, `req.originalUrl`), `:params`, middleware order and `next()`, `next('route')`, `next(err)`,
  4-argument error handlers, thrown errors, `express.json/urlencoded/text/static`, `req.query/params/body/get/is`,
  `res.status/send/json/sendStatus/set/type/redirect/cookie/sendFile/end`, the default 404 page (`Cannot GET /x`) and
  500 page, "Cannot set headers after they are sent". **Express 5 by default** (what `npm install express` gives now);
  `express: 4` switches: async handler errors (5: 500 via the error handler; 4: the promise rejection is unhandled and
  the Node process stops), `res.send(200)` (4: status + "OK", deprecated), `req.body` after `express.json()` on a request
  without a body (4: `{}`, 5: `undefined`), query parsing (4: `qs`, nested `a[b]`; 5: simple), path syntax (`*`, `:x?`).
- `http`: `createServer(handler).listen(port, cb)`, Node-like `req`/`res` (`statusCode`, `setHeader`, `writeHead`, `write`, `end`).
- `cors`: sets the CORS headers. `morgan`: `dev`, `tiny`, `short`, `common`, `combined`, custom tokens, `stream`. `path`,
  `body-parser`, `dotenv` (no-op), `fs.readFileSync/existsSync` on the panel's files. `__dirname` is `/app`.
- `mongoose` (shims/mongoose.js): in-memory MongoDB. `connect` (operations wait for it, and fail after 10 s like
  Mongoose's buffering), `Schema` (String, Number, Boolean, Date, ObjectId, arrays, `required`, `default`, `min/max`,
  `minLength/maxLength`, `enum`, `match`, `validate`, `trim/lowercase/uppercase`, `timestamps`, methods, statics, virtuals,
  pre/post `save`), `model`, `find/findOne/findById/countDocuments/exists` with `sort/limit/skip/select/lean/populate` and the query builder
  (`where(path)` / `where({...})` / `where(path, value)`, `equals`, `in`, `nin`, `gt`, `gte`, `lt`, `lte`, `ne`, `regex`, `exists`, `or`, `exec`; also `Model.where(...)`),
  `create/insertMany/new Model().save()`, `findByIdAndUpdate/findOneAndUpdate` (old document unless `{new: true}` or
  `returnDocument: 'after'`; validators only with `runValidators`), `updateOne/updateMany`, `deleteOne/deleteMany`,
  `findByIdAndDelete/findOneAndDelete`; casting and `CastError`, `ValidationError` messages; filters `$eq $ne $gt $gte $lt
  $lte $in $nin $exists $regex $or $and $nor`; updates `$set $unset $inc $push $addToSet $pull $rename $currentDate`; `updateOne/updateMany` report `matchedCount` and
  `modifiedCount` like MongoDB (a same-value update matches but modifies 0; with `timestamps` it modifies 1, as in real); callbacks throw
  ("no longer accepts a callback"); a Query is thenable, not an array.
- `jwt-simple` (0.6): `encode(payload, key[, 'HS256'])` and `decode(token, key[, noVerify])` with real HMAC-SHA256 and the
  library's exact errors: "No token supplied", "Not enough or too many segments", "Require key", "Signature verification
  failed", "Token expired", "Token not yet active". Only HS256 (the others say so). `_verify/jwt_compare.js`: 114/114 identical to the npm package.
- `bcryptjs` / `bcrypt`: the real bcryptjs 3.0.3 (its cdnjs build, jsdelivr as fallback) loaded into the frame before the server
  starts: `hashSync/compareSync/genSaltSync/getRounds` and the async `hash/compare/genSalt`; 60-character `$2b$10$...` hashes.
  Hashes made here verify with the npm package and the other way round (8/8 checks). Cost 10 takes about 0.1 s per hash.
- `axios` (browser): `get/post/put/patch/delete`, `create({baseURL})`, `response.data`, non-2xx rejects with `error.response`.
- Book libraries in react frames, loaded only when the code imports them (after React):
  - `react-router-dom` 6.30 / `react-router`: the real builds; `BrowserRouter`/`createBrowserRouter` run as their memory versions
    (a sandboxed srcdoc frame refuses pushState), start at `o.path`, and the current path shows in the address bar.
    Its development warnings ("React Router Future Flag Warning") appear in the console, as in a real dev build.
  - `react-bootstrap` 2.10 (real build), also `react-bootstrap/Button`-style imports. Bootstrap CSS only when the book
    asks for it: a `<link ... bootstrap...css>` in index.html (any URL) or `import 'bootstrap/dist/css/bootstrap.min.css'`
    loads Bootstrap 5.3.3 from cdnjs.
  - `react-router-bootstrap`: `LinkContainer` (to, replace, end, activeClassName), written here.
  - `javascript-time-ago` + `react-time-ago`: the default 'round' style in English (`new TimeAgo('en-US').format(d)`,
    `<ReactTimeAgo date locale/>` renders a `<time>`); `_verify/timeago_compare.mjs`: 6654/6654 identical to the npm package.
    Other styles ('twitter', 'mini') and locales are not simulated (English round text is used).
  - React 18 development: `<React.StrictMode>` runs effects as effect, cleanup, effect on mount (checked: `_verify/test_libs.py`).
- The page's `fetch` goes to the simulated server; every request and response is logged (Network list, sequence diagram).
  A body object passed without `JSON.stringify` is sent as `[object Object]` with `text/plain`, like a real browser.

**Differences from the real thing** (say these where a slide depends on them):
- Relative URLs (`/api/...`) reach the listening server even when the page shows another port (as if the dev server
  proxies). CORS is never enforced (headers are shown only). No internet; `XMLHttpRequest` is not simulated.
- No ETag/Date/Connection headers; morgan has no colours; Express deprecation notices go to the terminal console
  (real: stderr with a time stamp); the 500 page shows only the user-file lines of the stack.
- Mongoose: ids come from a fixed time stamp plus a counter (same screens every run); `__v` stays 0 on updates; no
  unique indexes, transactions or aggregation; `populate` follows a simple `ref` only; Mongoose 9 prints a deprecation
  warning for `{new: true}`, the shim does not.
- Pages: in-frame navigation keeps earlier globals (a real navigation resets them); `location.href = ...` does not
  navigate; `type="module"` scripts in dom mode run as classic scripts; `alert/confirm/prompt` show a small box in the
  screen (confirm answers OK, prompt answers its default) because a sandboxed frame may not open dialogs.
- Console previews show objects expanded to depth 3 (Chrome folds them to `{…}` until clicked); nested arrays have no
  `(n)` prefix. Node formatting breaks long objects over lines but does not group numbers into columns.

### Verified against real Node (2026-12-16, `_verify/`)
- `node _verify/compare.js`: the same Express code on real Express 4.22.3 and 5.3.0 (real `http`, real `fetch`) and on
  the shims, 9 scenarios x 2 versions: **74/74 responses identical** (status, content type, Location, body), incl. 404
  and 500 pages, JSON parse errors, `res.send(200)`, `req.body` with and without parsers, router mounts, `next('route')`,
  double send, async errors, urlencoded forms, morgan `dev`/`tiny` lines (equal apart from colours), `cors`.
- `python -P _verify/test_esm.py`: dom-mode ES modules, 9 pages run in real Chromium over http and in a panel: **9/9 identical console output**.
- `node _verify/mongo_compare.js`: the same Mongoose script on real Mongoose 9.13.6 + MongoDB 8 (mongodb-memory-server)
  and on the shim: **identical results** (now 50/50) (key order of new and found documents, `_id` vs `id`, validation and cast
  messages, `findByIdAndUpdate` old/new, `runValidators`, `deleteOne` result, `select/lean/sort/limit`, timestamps,
  callback error, OverwriteModelError, Query is thenable, JSON of a Query throws; since 2026-12-16 also the query
  builder chains, update result fields for same-value / new-value / partial / no-match / upsert updates, `$rename`, `$inc 0`,
  `deleteMany`, timestamps): **50/50**. Note: real `Model.create([...])` saves in parallel, so the stored order of the
  documents can differ from the array; the shim keeps the array order (the check sorts where order is not defined).
- To rerun: `npm i express@4 morgan cors` in `_verify/e4`, `npm i express@5 morgan cors mongoose mongodb-memory-server`
  in `_verify/e5` (node_modules were deleted after the check; mongodb-memory-server downloads about 880 MB).

## Tests
- `python -P systems/web-live/_verify/test_browser.py [webdemo1.html] [--shots DIR]`: every demo panel runs, React renders
  after the CDN loads, edit and Run, variants, steps, server requests and 404, booklet POST and 400, sequence click opens
  code, no deck console errors, 390 px without horizontal overflow, light and dark themes.
- `python -P systems/web-live/_verify/test_edge.py`: loop guard (`while(true){}`, `for(;;);`), event-loop order, console
  formats (browser and Node), error lines, head-script null error, Express 4 vs 5 async errors, missing module.
- `tests/test_figures.py`: every demo figure passes (2 control kinds or fewer, 700 px or less). See "Figure rules" below.

## Figure rules (test_figures) for panels
Output is stacked (screen, then the console when something is logged, then a folded network list); a narrow booklet
picks its view with one select. So a figure has
few controls: a plain panel has none, `editable` adds Run (Reset appears only after an edit), `variants` adds one
select, `requests` one select, `steps` one "Step through it" link. Keep to two of these per panel. A `guess` row
counts as one kind (the test treats `.wl-gc > button` plus `.wl-justrun` as one). Linked-prose spans sit in the slide
text, not in the figure, so they add no control kinds.

## How a chapter agent uses this
1. `course.json`: `"systems": ["web-live"]`, `"layout": "wide"`.
2. In `widgets.js`: `var ch5_WL = K.use('web-live');`
3. Slide in `content.js`: `{id:'state', s:2, t:'React state', h:'...', idea:'<p>...</p>', b:'<div id="ch5-count"></div>', after:'ch5_count', key:'...'}`
4. Hook: `Object.assign(AFTER, {ch5_count: function(){ ch5_WL.panel('ch5-count', {mode:'react', files:{'App.jsx': ch5_APP}}) }});`
   Keep code in a top-level string (or `[...].join('\n')`) in widgets.js; write `<\/script>` inside JS strings
   (the build refuses a literal closing script tag). Don't name an option `src` (the public build blanks `src` strings).
5. Pick the tool the topic earns (WEB-COURSE-PLAN.md 0a): plain panel for behaviour; `variants` for a near-miss
   ("with `[0]` / without"); `guess` only where the result surprises (a few per chapter, never two in a row);
   `steps` when the order of lines matters; `editable` with a suggested change in the slide text; a booklet for a
   whole app (one per app, usually full width).
6. Use the professor's code and values exactly (exam questions come from them); open on that example, no preset buttons.
7. Server examples: write normal Node code (`require('express')`, `app.listen(3000)`); add `requests` for the URLs the
   slide talks about; `seed` for database rows. If the slide's point depends on a listed difference above, say so on the slide.
8. Tutor note per hook in `tutor.js` WIDGET_NOTE: what runs and its real output.
9. Build, then run `tests/test_figures.py` and `systems/web-live/_verify/test_browser.py`-style checks on your slides
   (the 390 px overflow check in tests/test_course.py covers panels too).
