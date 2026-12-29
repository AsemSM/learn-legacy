# Chapter 5 story: data from other servers, and React

Scope: third-party web APIs, JSON, getting started with React, JSX, components and props, event handling, state, conditional rendering, forms, fetching data with the Effect hook. Red (read only, never quizzed): the DOM, lists, the todo example, router, styling, React Bootstrap.

## Guiding question

How does a web page get live data from someone else's server, and keep the screen in step with that data as the user clicks and types?

## The story in plain words

You want a page that shows the weather for a ZIP code. You do not own any weather data. OpenWeatherMap does, and it offers a third-party web API: a public URL you call with parameters in the query string (`zip=90210`, `units=imperial`, `appid=APIKEY`) that answers with data. Before it answers you, it wants to know who you are, so you register and get an API key. The key identifies the caller, lets the provider limit or bill requests, and comes with rules about the data. It travels in every request, which also means a key sent from the browser is visible to anyone who opens the network tab. Most such APIs are RESTful: a URL in, JSON (or XML) out.

The answer comes back as text, so the next problem is reading it. JSON is the fix: a small text format built from six value types (string in double quotes, number, object, array, true/false, null), strict enough that a computer parses it fast and plain enough that a human can debug it. `JSON.parse` turns a JSON string into a JavaScript value; `JSON.stringify` turns a value back into a string to send. The rules are strict on purpose, and the strictness is where the surprises live: names need double quotes, a trailing comma breaks the parse, `undefined` and functions silently vanish on the way out, and a Date goes out as a string and comes back as a string unless a reviver turns it into a Date again.

One more obstacle sits between the page and the API: the browser. A script on `mywebsite.com` asking `api.openweathermap.org` for data is a cross-origin request. With CORS, the browser sends an `Origin` header and only hands the answer to your script if the API replies with `Access-Control-Allow-Origin` naming your origin or `*`. (JSONP is the old workaround and can only GET.) OpenWeatherMap allows any origin, so the first version of the page calls it with `XMLHttpRequest`, waits for the `load` event, checks `this.status === 200`, and writes `this.response.main.temp` into the page with `innerHTML`.

That works for one number on a page. It falls apart as soon as the page has many pieces that change: every change means finding DOM nodes by hand and rewriting them, and it is easy to forget one. React fixes this by turning the question around. You describe what the screen should look like for the current data, and React works out which DOM changes are needed, using an in-memory copy of the DOM (the virtual DOM). `ReactDOM.createRoot` claims one element (`<div id="root">`) and `root.render(...)` fills it. The description is written in JSX, which looks like HTML but is JavaScript: Babel transpiles `<h1>Hello JSX!</h1>` into `React.createElement('h1', null, 'Hello JSX!')`. Because it is JavaScript, it has JavaScript's rules: `{}` holds an expression, `className` replaces the reserved word `class`, every tag closes (`<img ... />`), and an expression has one parent (or a fragment `<>...</>`).

A whole page in one JSX expression would be as messy as the DOM code it replaced, so the page is split into components: functions with capital names that return JSX (`Greeting`, `Review`, `Rating`), each in its own module with `export default` and `import`. Data flows down through props, an object built from the tag's attributes (`<Greeting name="Li" />` gives `{ name: "Li" }`). Props are the parent's data, so the child reads them and never changes them.

A screen that never changes is not much of an app. Users click, so elements get handlers in camelCase (`onClick={helloClick}`); the handler receives an event whose `event.target` is the element that was clicked; to pass your own argument you wrap the call in an arrow function. But a click that only changes an ordinary variable changes nothing on screen: the Greeting still says "Hi!". That is the central problem of the chapter, and state is the fix. `useState` gives a value React remembers between renders plus a setter; calling the setter asks React to re-render the component with the new value. Several values can each get their own state, or travel together in one object, where the setter replaces the whole object, so you copy the old one in with the spread operator inside an updater function (`prevState => ({ ...prevState, title: "Titanic" })`).

With state, the same component must show different things at different times: on or off, a balance or nothing, loading or the forecast. Conditional rendering is ordinary JavaScript inside the component: `if`/`else` returning different JSX, the ternary `cond ? a : b`, and `cond && <p>...</p>`, which shows the right side only when the left side is truthy (and shows the left side itself when that is a number like 0).

Users also type. A form gets `onSubmit`, and the handler calls `event.preventDefault()` so the browser does not send the form away and reload. The input's text can live in the DOM (uncontrolled; read it from `event.target.username.value` at submit) or in React state (controlled: `value={username}` plus `onChange` that calls the setter). With many inputs, one state object and one `handleChange` keyed by each input's `name` (`[name]: value`) does the job; checkboxes use `checked` instead of `value`.

Now the two halves meet. The forecast app must fetch data, but rendering must stay a pure description, so the fetch cannot sit in the function body. `fetch(url)` returns a promise of a response; `await` it, check `response.ok` (true for 2xx), then `await response.json()`. The Effect hook is where side effects go: `useEffect` runs its function after the component renders, the effect calls `setForecast`, and the new state re-renders the screen from "Day 1 high is 0." to "Day 1 high is 82.". Left alone, an effect runs after every render, and an effect that sets state on every run keeps the cycle going; the dependency array fixes that: `[]` runs once after the first render, `[zip]` runs again only when `zip` changes. The finished app adds a ZIP form, `isLoading` and `errorMessage` state, and conditional rendering for "Loading..." and errors. Every idea in the chapter is visible in its 40 lines.

## Teaching order and why

Book order: APIs, JSON, React basics, forms, and fetching last. I keep that order, in three acts, with one change of framing: the chapter is told as building the weather app the book opens and closes with.

1. Act 1, the data (APIs, keys, REST URL, JSON, CORS, the XMLHttpRequest page). JSON goes inside the API story, right after the first response appears, because that is the moment a student needs it. Data first because it is plain JavaScript continuing from the previous chapter, and because `result.forecast[0].high` must be readable before React code that uses it arrives.
2. Act 2, React (setup, JSX, components, props, events, state, conditional rendering, forms). The book's small examples (Greeting, Review/Rating, Movie, Light, Account, RegistrationForm) stay exactly as the book has them, because exam questions come from them; each is introduced as solving a problem the weather app will also have.
3. Act 3, together (fetch with async/await, useEffect, dependency array, the full forecast app with loading and errors). Fetch is not moved to Act 1: in the book it only appears inside a component with state and an effect, and alone it would be taught twice. Act 1 already shows the request/response shape with XHR, so Act 3 only adds the promise and `response.ok`.

Why not React first: the payoff of state and effects is the moment real data arrives; a student who already owns the data side sees the final app as the two acts snapping together, which is also exactly how a booklet app reads (screen, files, request, code).

## Concept list (every testable point)

Each: home-slide idea; the rule; the traps (only where real). "Beyond book" items are marked and were run in Node 24 / Chromium (see Verified behaviours).

1. **Third-party web API and API key.** Home: the weather URL taken apart (endpoint, `zip`, `units`, `appid`). Rule: third party = neither the app (first) nor the user (second); key identifies caller, enables rate limits/fees, comes with data restrictions; sent in every request. Traps: a key sent from the browser cannot be kept secret; RESTful APIs return JSON or XML (not only XML); `units=metric` gives Celsius; changing units means editing the query string, not the endpoint; invalid key returns a JSON error message, not a blank page.
2. **Browser vs server calling the API.** Home: two paths figure. Rule: either can call; this chapter calls from the browser. Trap: "browser calling directly is always faster" type over-general statements.
3. **CORS and JSONP.** Home: request/response header pair in a sequence diagram. Rule: cross-origin when the script's domain and the URL's domain differ; browser sends `Origin`; API answers `Access-Control-Allow-Origin` with that origin or `*`; no header means not allowed; CORS allows GET/POST/PUT/DELETE, JSONP (injected `<script>`) only GET. Traps: which side sends which header; same-domain requests send no Origin header (book's claim).
4. **Calling an API with XMLHttpRequest (read-fluency).** Home: step player over getWeather. Rule: build URL, `addEventListener("load", ...)`, `responseType = "json"`, `open("GET", url)`, `send()`; in the handler `this.status === 200` and `this.response` is already an object. Traps: which variable to edit for key vs units; a bad ZIP gives the else branch ("Weather data unavailable."), not an exception; path to wind speed is `this.response.wind.speed`.
5. **JSON values and syntax.** Home: JSON explorer on the John Doe object (click a path, see type and value). Rule: six types; names are double-quoted strings; objects unordered, arrays ordered; nesting to any depth. Traps: trailing comma `[0,1,2,]` is invalid; single quotes or unquoted names are invalid; `known_associates: []` is an empty array, `notes: null` is null (not missing); top-level can be an array (cookie/candy list creates one array with 3 objects).
6. **JSON.parse / JSON.stringify.** Home: James birthday round trip (35 to 36). Rule: parse: string to value (data received); stringify: value to string (data sent), uses `toJSON` if defined, else enumerable non-function properties. Traps (beyond book, verified): `undefined` and function properties are dropped from objects, become `null` in arrays; `NaN`/`Infinity` become `null`; `JSON.parse('')` and `JSON.parse(undefined)` throw; `JSON.parse('5')` is the number 5. Book: Date stringifies to `"2001-01-01T00:00:00.000Z"` and parses back as a string. Good practice: single quotes around JSON in JS source.
7. **Reviver, replacer, spacer.** Home: one call each, output beside it. Rule: reviver (parse's 2nd arg) fixes parsed values (string to Date); replacer function changes values, replacer array keeps only listed names (`["a","c"]` gives `{"a":"one","c":"three"}`); spacer adds newlines and indentation. Traps: which parameter belongs to which method; spacer output includes `": "` with a space and no trailing comma.
8. **React setup and the root.** Home: file tree index.html / index.js / App.js with arrows. Rule: `createRoot(document.getElementById('root'))` takes a DOM element (not a string), `root.render(<App />)` takes a React element (not a string); virtual DOM changes first, then the browser DOM; `type="text/babel"` is needed in the script-tag version; Parcel `npm start` builds and serves; `React.StrictMode` adds dev checks. Traps: which file holds `id="root"` (index.html), which file holds CSS (App.css); `<App>` without `/` is a build error, the page shows an error, not blank.
9. **JSX is JavaScript.** Home: JSX on the left, `React.createElement` on the right (live transpile). Rule: Babel transpiles; transpiler outputs high-level code, compiler usually machine code.
10. **JSX rules.** Home: near-miss model (one line, several variants, which compile and what renders). Rule: `{expr}` for values; attribute values in quotes or braces; `className`; every tag closes, void elements may self-close; one parent or fragment; multi-line JSX in parentheses; fragments vanish in the DOM. Traps: `href="{url}"` renders the literal text `{url}`; two sibling roots do not compile; `class` still renders but React warns (beyond book); `<ol>{groceryList}</ol>` with a fragment renders plain `<li>` children; `<br>` must be `<br />`; `htmlFor` not `for`.
11. **Function and class components.** Home: Greeting both ways. Rule: function returns an element; class extends `React.Component` with `render()`; capitalised names; book uses function components. Traps: lowercase `<greeting />` is treated as an unknown HTML tag (beyond book, verified); a file with only `function App()` has no class component.
12. **Props.** Home: `<Greeting name="Li" />` to `props = { name: "Li" }` to `<h1>Hello, Li!</h1>`. Rule: attributes become one props object, the function's parameter (`this.props` in a class); strings in quotes, other values in braces. Traps: `rating={3}` is a number but `rating="3"` is a string (matters for `=== 0` style checks, as in DaysRemaining with `"0"` vs `{0}`); a missing prop is `undefined`, so `{props.days} days remain.` renders " days remain."; props are read-only (beyond book, verified: frozen in development, assignment throws in strict code).
13. **Composition and modules.** Home: App to Review to Rating tree beside the rendered review. Rule: parent passes props to children (`stars={props.rating}`); each component in its own file `Comment.js`, `export default`, `import Comment from "./Comment.js"`. Traps: which component to edit for star images (Rating); which files export (all three) and import (App, Review); import path needs `./` and quotes.
14. **Event handlers.** Home: near-miss model on one button: `onClick={helloClick}`, `onClick={helloClick()}`, `onClick={() => greetClick("Hello")}`, `onclick=...`. Rule: camelCase name; pass the function, do not call it; arrow wrapper to pass arguments; `onSubmit` on a form. Traps (beyond book, verified): `onClick={f()}` runs `f` during render, and if `f` sets state React stops with "Too many re-renders"; parameter order must match the arrow's call (`(event) => greetClick(event, "Hello")` needs `greetClick(event, greeting)`).
15. **The event parameter.** Home: two buttons sharing greetClick, `event.target.id` decides. Rule: optional parameter; `event.target` is the element that fired. Traps: a third button with an unmatched id falls to the ternary's else ("Hey"); `event.target.innerText` is the button label.
16. **State with useState.** Home: Greeting before and after (plain variable vs state), live state panel. Rule: `const [greeting, setGreeting] = useState("Hi!")` (array destructuring; value first, setter second); a setter call re-renders with the new value; a plain variable change does not. Traps: assigning `greeting = ...` changes nothing on screen; `useState(...)` inside a click handler is not how to update; `[setEmail, email]` order is wrong; useState takes any type (array, object, number). Beyond book, verified: the variable keeps its old value until the next render (`console.log(c)` right after `setC(c + 1)` prints the old value).
17. **Multiple state values and objects in state.** Home: Movie (three variables) then Movie (one object) with spread. Rule: each setter changes only its own variable; an object setter replaces the whole object, so spread the previous state in an updater. Traps: `setMovie({ title: "Captain Marvel" })` leaves rating and year empty on screen (verified: "Captain Marvel, , "); new property shows as `{movie.runningTime}`, not `{runningTime}`. Beyond book, verified: three `setC(c + 1)` in one click give +1, three `setC(p => p + 1)` give +3; mutating the old object and returning it does not re-render.
18. **Conditional rendering.** Home: Light (if/else), Light (ternary), Account (`&&`) side by side, prop switch live. Rule: if/else returns different JSX; ternary inside `{}`; `cond && jsx` renders jsx when cond is true, nothing when false. Traps: `balance={0}` and a missing balance both give heading only; `{props.late} && <p>` outside braces prints the text " && " literally (verified); `{n && <p>}` with `n = 0` prints "0" (beyond book, verified); `on="false"` is a truthy string; `true`, `false`, `null`, `undefined` render nothing.
19. **Form submission.** Home: RegistrationForm, typing and Register live. Rule: `onSubmit` on the form; `event.preventDefault()` stops the browser's HTTP submit; `event.target` is the form, inputs reachable by id/name. Traps: handler runs on Register, not on typing; empty input alerts "Username: " (empty, not an error); `htmlFor` connects label and input.
20. **Controlled inputs.** Home: state panel beside the input as you type. Rule: `value={state}` plus `onChange` that sets state from `e.target.value`; without `value` the input is uncontrolled. Traps: the `replace(/\s/g, "")` variant blocks spaces only; `value` without `onChange` makes a read-only field (beyond book, verified: React warns and typing does nothing).
21. **Many inputs, one state object.** Home: `inputs` object growing key by key. Rule: each input has `name`; `setInputs(values => ({...values, [name]: value}))`; `value={inputs.username || ""}`; select uses `value`, checkbox uses `checked` and `event.target.checked`; textarea uses `value`. Traps: initial `inputs` is `{}` (or the given defaults); after typing only a username it is `{ username: "snoopy" }`, no email key; alert then shows `Email: undefined` (verified); count of pairs after a full form (5); which widgets have `onChange` (all) and `value` (all but the checkbox).
22. **fetch with async/await.** Home: fetchForecast console version, network panel. Rule: `fetch` returns a promise of a Response; `await` needs an `async` function; `response.ok` is true for 2xx; `response.json()` also returns a promise and gives an object. Traps (beyond book, verified): a 404 does not throw, `ok` is just false; only network failure rejects; `json()` on a non-JSON body throws; path reading `result.forecast[4].desc`, `result.success`. Note `.then` chains are not in the book; at most a background line.
23. **useEffect.** Home: timeline step player: render ("Day 1 high is 0.") then effect then fetch then setForecast then re-render ("82"). Rule: the effect function runs after render, by default after every render; a side effect is anything outside the component (DOM, network); the effect function itself is not async, define an async function inside and call it. Traps: before or after the first render (after); what caused the second render (`setForecast`); `await` in a non-async arrow is a syntax error.
24. **The dependency array.** Home: guess-then-run with three versions (no array, `[]`, `[zip]`) and a fetch counter. Rule: no array: after every render; `[]`: once after the first; `[zip]`: after the first and whenever zip changes. Traps: typing a ZIP without Submit does not refetch (zip state unchanged); submitting the same ZIP again does not refetch (same value, no re-render, verified); book's first effect has no array and sets a new array every time, so it fetches forever (verified: about 1,200 fetches in 0.3 s).
25. **Loading and error state.** Home: the full app live with a slow and a failing API switch. Rule: `isLoading` true before the fetch, false after; `errorMessage` cleared at start, set from `result.error` or "Error in the response."; `setForecast([])` at start clears the old list; render with `errorMessage.length > 0 && ...` and `isLoading ? ... : ...`. Traps: blank ZIP gives an error message and no forecast (old list cleared); heading shows the new (empty) zip; the regex-checked handleSubmit stops fetching for invalid ZIPs.

Background lines only (red): `map` with `key` builds the forecast `<li>`s (one line: each item needs a unique key among siblings, index is acceptable when nothing better exists); `getElementById`/`innerHTML` in the XHR page (read, not taught).

## Verified behaviours (Node 24, React 19.3.1, jsdom and Chromium; scratch in `_verify/`)

JSON: trailing comma, single quotes, unquoted name, `''`, `undefined` all throw SyntaxError; `{a:undefined,b:1}` to `{"b":1}`; `[undefined, fn]` to `[null,null]`; NaN/Infinity to null; Date to ISO string and back as string; replacer array and two-space spacer outputs as in the book. React: `0 && <p>` renders "0"; `balance={0}` and missing balance render heading only; three `setC(c+1)` give 1, three updaters give 3; log after set shows old value; plain variable click leaves "Hi!"; `setMovie({title})` renders "Captain Marvel, , "; `onClick={setN(n+1)}` throws "Too many re-renders"; `onClick={hi()}` runs hi during render; `{true}{false}{null}{undefined}` render nothing, `{NaN}` renders "NaN"; object child throws; lowercase component becomes an unknown tag; `on="false"` renders "on"; `class` renders with a warning; props frozen in dev (TypeError in strict code), not in production. Forms (Chromium): uncontrolled `form.username.value` works by id; empty gives "Username: "; whitespace filter gives "fangirl"; `value` without `onChange` is read-only with a warning; `inputs` goes `{}` to `{"username":"snoopy"}`, alert "Email: undefined". Effects: first paint "Day 1 high is 0."; no-deps effect with setForecast loops (1,240 fetches in 300 ms); `[]` fetches once (twice under StrictMode in development); render/effect order "render 0 | effect 0 | render 1 | effect 1"; same zip set again: no render, no effect run. Fetch: returns Promise; 404 gives ok false, no throw; network failure rejects TypeError; `json()` returns Promise; non-JSON body throws SyntaxError. JSX (esbuild): sibling roots, unclosed `<img>`, `<App>` fail to compile; `href="{url}"` is a literal string; `{props.late} && <p>` outside braces renders " && " as text.

## The example app

One app that grows: the book's **Five Day Weather Forecast** (the weather API the chapter opens and closes with). Files, as in the book: `src/index.html` (the `root` div), `src/index.js` (createRoot, StrictMode, `<App />`), `src/App.js`, `src/App.css`; a mock `weather.php?zip=` API with the book's sample JSON (82/72 mostly sunny, 84/72 cloudy, 80/73 rain, 79/72 rain, 88/74 sunny; blank or bad ZIP returns `{ success: false, error: ... }`).

Growth: (1) the XHR page "Weather for 90210" (Act 1, plain page); (2) the console-only fetchForecast (Act 3 start); (3) App with useEffect showing "Day 1 high is 82."; (4) App with ZIP form and `[zip]`; (5) full App with loading and error. Act 2 uses the book's own small components as separate mini-apps (Greeting, Review/Rating, Movie, Light, Account, RegistrationForm), each framed by the weather app need it mirrors.

Live (screen + state + console + network): the Greeting state before/after, Movie object update, Account/Light prop switch, RegistrationForm typing (state panel), controlled vs uncontrolled input, the effect timeline, the dependency-array fetch counter, the full forecast app. Plain code + output: API URL anatomy, CORS headers, JSON values and parse/stringify calls, JSX to createElement, file tree, modules/import lines, class vs function component.

## Tools (toolbox, each with its reason)

- **Opener (concrete):** the finished forecast page for 90210 with the question "where did 82 come from, and how does the screen know?"; the whole chapter answers that, so it earns one slide.
- **Journey diagram:** three acts as one flow (API server, JSON text, React screen); students lose the thread between APIs and React without it.
- **Sequence diagram:** browser and API with the CORS headers, later the render/effect/fetch/re-render exchange; the booklet uses sequence diagrams, and order is the skill here.
- **File tree:** index.html / index.js / App.js / App.css; "which file holds X" is a booklet question form and the book asks it.
- **JSON explorer (manipulable model):** click a path in the John Doe or forecast JSON and see the type and value; reading paths like `forecast[4].desc` is a skill, not a fact.
- **Live panel (screen, state, console, network):** state, events, forms and effects are behaviour over time; watching the state box change while the screen re-renders beats any paragraph.
- **Step player:** for the XHR getWeather walk and the render/effect timeline; both are fixed sequences where pausing on each step matters.
- **Near-miss model:** JSX attribute/closing variants and the onClick variants; these are one-token differences an examiner uses, and seeing which compile or fire is the lesson.
- **Guess-then-run (quiet), only three, never adjacent:** three `setC(c + 1)` calls (+1, surprising); `{count && <p>}` with 0 (prints 0); effect without a dependency array (endless fetches). Each result surprises most students.
- **Component tree:** App, Review, Rating beside the rendered output; composition is a picture.
- **Recap (own words) and summary:** end of each act, because the chapter has three distinct halves that must connect; concept index at the end for revision.
- Not used: a Traps card (traps sit on their home slides and go to the exam-eve review); guess-then-run on syntax (plain near-miss models do it faster).

## Slide outline (32)

1. Weather for 90210 | opener: finished forecast app live, the guiding question.
2. The route of a number | journey diagram: API server, JSON, React screen, three acts.
3. Someone else's data | two-path figure: browser or server calling a third-party API; first/second/third party.
4. The API key | annotated URL: endpoint, zip, units, appid; key reasons and visibility.
5. A REST call in the address bar | the request URL and the JSON reply (error JSON for a bad key).
6. JSON's six values | JSON explorer on the John Doe object.
7. Strict on purpose | near-miss JSON lines (trailing comma, single quotes, unquoted name) with parse result.
8. parse and stringify | James birthday round trip, console output.
9. What stringify drops | code + output: Date, undefined, function, NaN.
10. Reviver, replacer, spacer | three calls with outputs side by side.
11. Asking across origins | sequence diagram with Origin and Access-Control-Allow-Origin; JSONP aside.
12. The first weather page | step player over getWeather with XMLHttpRequest.
13. Act 1 recap | own-words recap: URL in, JSON out, parse, CORS.
14. Describe, don't edit | Hello React page: createRoot, render, virtual DOM.
15. A real project | file tree index.html / index.js / App.js, Parcel and StrictMode.
16. JSX is JavaScript | live transpile: JSX left, createElement right.
17. JSX rules | near-miss model: braces, className, self-closing, one parent, fragment.
18. Components | Greeting as function and as class.
19. Props flow down | Greeting name="Li" to props object to h1; read-only.
20. Building from parts | component tree App, Review, Rating with modules and imports.
21. Click | live Greeting button with alert; near-miss onClick variants.
22. Which button? | event.target.id with two buttons; arrow wrapper to pass "Hello".
23. Why "Hi!" never changes | live: plain variable vs useState, state panel.
24. Setters schedule, not assign | guess-then-run: three setC(c+1) vs updaters.
25. State as an object | Movie with spread updater; missing spread drops fields.
26. Show this or that | Light if/else and ternary, Account &&; prop switch live.
27. Act 2 recap, first half | own words: props in, state inside, setter re-renders.
28. Forms | RegistrationForm live: onSubmit, preventDefault, uncontrolled read.
29. Controlled inputs | live state panel while typing; value + onChange; many inputs with [name].
30. fetch and await | fetchForecast console + network panel; response.ok, json().
31. After the render | step player: render 0, effect, fetch, setForecast, render 82; then guess-then-run on the no-array effect; `[]` and `[zip]`.
32. The finished forecast | full app live: ZIP form, loading, error, slow/failing switches; then summary and concept index.

(Act 2 recap at 27 sits before forms on purpose: forms reuse state and events, so the recap primes them. Summary and index ride on the platform's end pages.)

## Question plan (MCQ-style Practice, generated, every key to be run)

1. URL anatomy: which variable to edit for Celsius (queryString / units) | near-miss options.
2. Key facts multi-select: identifies caller, rate limit, sent every request, secret in browser (false) | zero, one or more.
3. CORS headers: which header the browser sends, what a non-CORS API returns | which-message.
4. XHR getWeather("test") output | output prediction (else branch).
5. JSON validity multi-select: four strings, which parse | zero, one or more.
6. JSON path: value of `result.forecast[4].desc` / type of `favorite` | reading.
7. stringify with undefined, function and Date properties | output prediction.
8. replacer array / spacer output | near-miss options (trailing comma, missing spaces).
9. Which file holds `id="root"` / CSS / createRoot | which-file.
10. JSX near-miss: which return compiles (siblings, parentheses, div, fragment) | near-miss syntax.
11. `href="{url}"` vs `href={url}` rendered DOM | output prediction.
12. Fragment inside `<ol>`: resulting DOM | output prediction.
13. Props: `<DaysRemaining days="0" />` vs `{0}` with `=== 0` | edge case.
14. Review/Rating: which component to edit, which modules import/export | which-file.
15. onClick variants: which button says "Hola" on click | near-miss syntax.
16. Greeting with plain variable: screen after click | output prediction.
17. Three `setC(c + 1)` then a console.log: logged value and screen value | output prediction (multi-step).
18. `setMovie({ title: "Captain Marvel" })`: screen | output prediction.
19. `{count && <p>}` with 0, Account with 0 and missing | output prediction, multi.
20. Order the steps: render, effect runs, fetch, json, setForecast, re-render | ordering.
21. Multi-input form: value of `inputs` after typing only username; alert text | state trace.
22. Controlled input: what removing `value` / removing `onChange` does | near-miss.
23. fetch with a 404: does it throw, what is `response.ok` | edge case (beyond book, flagged).
24. Dependency array: what triggers the second fetch (type only / type and submit / same ZIP again) | multi-select.
25. Full app, blank ZIP submitted: what renders | booklet-style screen prediction.

KEY core points (imp:1, with keyWhy):
1. JSON is strict text: parse in, stringify out; double-quoted names, no trailing comma.
2. JSX is JavaScript: `{}` expressions, `className`, closed tags, one parent.
3. Props flow down and are read-only; attribute strings vs `{}` values differ in type.
4. Pass the handler, do not call it: `onClick={f}` or `onClick={() => f(x)}`.
5. Only a state setter re-renders; the value changes on the next render, and object state needs the spread.
6. `cond && jsx` renders nothing for false but prints 0 for 0.
7. Controlled input = `value` from state + `onChange` that sets it; `preventDefault` on submit.
8. Effects run after render; the dependency array decides when they run again (none: every render, `[]`: once, `[zip]`: when zip changes).

## Book points that looked wrong or ambiguous

- The first useEffect example has no dependency array and sets a new array each time, so it fetches forever (verified). The deck uses it as the reason for the dependency array instead of showing it as finished code.
- Figure 5.8.1's second button is labelled "Say Welcome" but passes "Hey": a mismatch, likely a typo; the deck keeps the label consistent and does not quiz on it.
- The multi-widget form gives `textarea value={inputs.bio}` without the `|| ""` used for the text inputs, so it starts uncontrolled; React 19 showed no warning in Chromium, and the alert says "Bio: undefined" if left empty. The deck uses `|| ""` and does not quiz on the difference.
- Forecast sample JSON gives day 1 low 72 while the state figure shows 71; the deck uses one dataset (the JSON one).
- The book's index.js uses StrictMode, which runs effects twice in development (two fetches for `[]`); the live panel shows production behaviour, with one background line.
- The book teaches only async/await with fetch, not `.then` chains, and never states that a state variable keeps its old value until the next render or the +1 vs +3 updater case; these are marked beyond book and kept to one slide (24) plus Practice items flagged as such.
