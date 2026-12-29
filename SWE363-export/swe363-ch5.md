# SWE 363 Web Engineering and Development: Chapter 5, React

*Part of the full export (swe363-course.md). Exported from the course app; read from the source (04-source, loaded the way tools/build.py loads it).*

How to use this file: it is the full text of an interactive course app, flattened so it can be read without running it. Headings: `##` chapter, `###` section, `####` slide (in deck order). Under each slide, a small italic line gives its position (Chapter N, slide k of n, counted the way the app counts, including the Practice launcher slides) and its stable id (`chapter:slide-id`), so you can point the student back to it; in the app, adding `#ch3-why-frames` (chapter, hyphen, slide id) to the course link opens that slide. Teaching slides give the explanation, then the worked example, what is on the board (tables as Markdown tables, drawn figures as their labels), the steps of step-through slides, a description of the interactive model (the app's own tutor notes: what it shows, its controls and key values), any hint, and the Remember line. Quick checks give the question, lettered options with the correct one marked, the answer, why, why not the others, the hint and the source. The Practice part at the end lists the textbook questions with answers and explanations. Subscripts are written as x_k and powers as x^k. Answers are included: when helping a student, guide before revealing.

## Chapter 5: React

**Scope:** The slides cover third-party web APIs and API keys, the OpenWeatherMap URL and JSON reply, JSON values, JSON.parse and JSON.stringify (reviver, replacer, spacer), CORS and JSONP, XMLHttpRequest, React setup (createRoot, render, virtual DOM, Parcel project files), JSX and Babel, function and class components, props, composition and modules, event handlers and the event parameter, useState, updater functions and objects in state, conditional rendering (if/else, ternary, &&), forms (onSubmit, preventDefault, controlled inputs, many inputs), fetch with async/await, useEffect and the dependency array, and the finished Five Day Weather Forecast app with loading and error state.

*Reading: Web Engineering and Development textbook, Chapter 5 (web APIs, JSON and React) · 54 slides in the deck (9 quick checks), 27 book questions, sections: 0. Start, 1. Data from another server, 2. React building blocks, 3. Events and state, 4. Forms, 5. Fetching data, 6. Mixed review*

**Key points of the chapter:**
- A third-party web API is a URL with parameters in the query string; the API key goes in every request, and from the browser anyone can see it.
- JSON is strict text: names in double quotes, no trailing comma. `JSON.parse` turns text into a value, `JSON.stringify` turns a value into text and drops `undefined` and functions.
- JSX is JavaScript: `{expression}`, `className`, every tag closed, one parent element (or a fragment).
- Props flow down from parent to child and are read-only; `"3"` in quotes is a string, `{3}` is a number.
- Pass a handler, do not call it: `onClick={f}` or `onClick={() => f(x)}`.
- Only a state setter re-renders. The variable keeps its old value until the next render, and an object setter replaces the whole object, so spread the old one in.
- `cond && <p>` renders nothing for `false` but prints `0` for 0. A controlled input takes `value` from state and an `onChange` that sets it.
- An effect runs after the render. No array: after every render; `[]`: once; `[zip]`: again only when zip changes.

### 5.0 Start

#### React: live data on a screen that keeps up

*Label: SWE 363 · Chapter 5 · Chapter 5, slide 1 of 54 · title slide · id `ch5:start`*

**The question this chapter answers:** how does a web page get live data from someone else's server, and keep the screen in step with that data as the user clicks and types?

**The example.** A Five Day Weather Forecast page. You do not own any weather data; a weather API does. You will call it, read its JSON reply, and build the page in React so that a new ZIP code, a slow network or a bad reply all show up correctly.

**After this chapter you can** read a small React app and predict exactly what it shows: after the first render, after a click, after typing, and after the data arrives.

#### Where did 82 come from?

*Label: The problem · Chapter 5, slide 2 of 54 · teaching slide · id `ch5:opener`*

Here is the finished app. It shows a five day forecast for ZIP 90210, and the first day's high is 82.

Two questions hide in that number. First, the page did not contain 82: it asked another server, which answered with text. How did the page ask, and how did it read the answer? Second, the screen first said "Loading..." and changed by itself once the data arrived. Who changed it?

Type another ZIP and press Submit, or submit it empty, and watch the screen change again. By the end of the chapter you will be able to read every line of this app.

**Interactive model (described, since it runs only in the app):** Live React panel (code folded): the finished Five Day Weather Forecast app with a slow stand-in API at weather.example.com. Shows "Loading..." then five days for 90210 (82/72 mostly sunny, 84/72 cloudy, 80/73 rain, 79/72 rain, 88/74 sunny); a blank ZIP shows "Invalid ZIP code." and no list; 00000 gives a 500 and "Error in the response.".

**Remember:** The page asks another server for data, gets text back, and React redraws the screen when that data lands in state.

#### The route of a number

*Label: The plan · Chapter 5, slide 3 of 54 · teaching slide · id `ch5:journey`*

The number 82 makes three stops. It starts in a weather API on someone else's server, travels to the browser as JSON text, and ends up on a React screen.

**Part A** covers the first two stops: calling a third-party API and reading JSON. **Part B** builds screens in React: JSX, components, props, events, state and forms. **Part C** joins them: fetching inside a component so the screen updates when the data arrives.

Each part ends with a short recap. Before reading it, say the part's rule in your own words.

**On the board:**

**Part A**The dataA URL with a key goes out; JSON text comes back and is parsed into an object.The trap: 82 arrives as text

**Part B**The screenComponents describe the screen from props and state; a setter re-renders.The trap: "Hi!" that never changed

**Part C**TogetherAn effect fetches after the render; the setter puts the data on screen.The trap: a page that fetched forever

**Interactive model (described, since it runs only in the app):** Static figure: Weather API (another server) to JSON text {"high":82,...} to React screen "Day 1 high is 82."; Part A covers the first two, Parts B and C the screen.

**Remember:** API to JSON to React screen: Part A is the data, Part B the screen, Part C the two together.

### 5.1 Data from another server

#### Someone else's data

*Label: Data from another server · Chapter 5, slide 4 of 54 · teaching slide · id `ch5:third-party`*

Many organizations publish their data through a **web API**: maps, photos, weather. To your app, such an API is a **third party**. Your web application is the first party, the user is the second, and the weather company is neither.

Most third-party APIs are **RESTful**: you call a URL whose parameters say what you want, and the reply is data in JSON or XML.

Either your web server or the user's browser can make that call. This chapter calls from the browser, with JavaScript. Neither path is simply "faster": it depends on where the data is needed.

**Interactive model (described, since it runs only in the app):** Static figure: the browser (second party) or the web server (first party) may call the third-party weather API; this chapter calls from the browser.

**Remember:** Third party = neither your app (first) nor the user (second). RESTful APIs: URL in, JSON or XML out.

#### The API key

*Label: Data from another server · Chapter 5, slide 5 of 54 · teaching slide · id `ch5:api-key`*

Before OpenWeatherMap answers, it wants to know who is asking. A developer registers and gets an **API key**, and the key travels in **every** request as `appid`.

The key does three jobs: it identifies the application, it lets the provider limit requests per time period or charge for extra ones, and it comes with rules the developer accepted about using the data.

One catch: when the browser sends the request, the key is right there in the URL. Anyone who opens the browser's network tools can read it, so a browser key cannot be kept secret.

**Interactive model (described, since it runs only in the app):** Static annotated URL http://api.openweathermap.org/data/2.5/weather?zip=90210&units=imperial&appid=APIKEY: endpoint, zip, units (standard, metric = Celsius, imperial = Fahrenheit), appid = API key sent with every request.

**Remember:** The key identifies the caller, enables rate limits and fees, comes with data rules, and goes in every request; from the browser it is visible.

#### One request, one JSON reply

*Label: Data from another server · Chapter 5, slide 6 of 54 · teaching slide · id `ch5:rest-call`*

Pick a request and look at the reply. With a real key, the API answers with one JSON object: the city's location, a `weather` array with the description, a `main` object with `temp` and `humidity`, a `wind` object with `speed`, and the city `name`.

With the placeholder key `APIKEY`, the reply is not a blank page: it is a JSON error message with status 401. Switching `units` to `metric` changes the numbers to Celsius; the endpoint stays the same.

Find the humidity and the wind speed in the first reply. You will read these paths from code in a moment.

**Interactive model (described, since it runs only in the app):** Server panel (code hidden) with a stand-in OpenWeatherMap: real key gives the JSON (temp 75.61, humidity 14, wind.speed 3.36, clear sky, Beverly Hills); appid=APIKEY gives 401 {"cod":401,"message":"Invalid API key..."}; units=metric gives temp 24.23; zip=test gives 404 city not found.

**Remember:** Same endpoint, different query string. A bad key gives a JSON error, not an empty page; units=metric gives Celsius.

#### Quick check: Web APIs

*Label: Check · Web APIs · Chapter 5, slide 7 of 54 · quick check · id `ch5:check-api`*

**Question:** A page calls a weather API from the browser with its key in the query string. Which statement is true?

- **A.** The key is hidden from users because it travels in an HTTP request
- **B.** The key must be sent again in every request  (correct)
- **C.** The key is needed only for the first request of a session
- **D.** Sending the request with POST instead of GET would hide the key from users

**Answer:** B. The key must be sent again in every request

**Why:** The API checks the key on every request, so every URL carries `appid`.

**Why not the others:**
- A: The URL, key included, is visible in the browser's network tools.
- C: The API does not remember callers between requests: each one carries the key.
- D: A POST body is just as visible in the network tools as a URL; the method does not hide anything.

**Hint:** Does the API remember you between two requests?

*Source: book activity 5.3.1*

#### JSON's six kinds of value

*Label: Data from another server · Chapter 5, slide 8 of 54 · teaching slide · id `ch5:json-values`*

The reply arrives as **text**. JSON (JavaScript Object Notation) is the format of that text: plain enough for a person to debug, strict enough for a computer to parse fast.

It has six value types: a **string** in double quotes, a **number**, an **object** (unordered name/value pairs in braces, every name a double-quoted string), an **array** (an ordered list in brackets), **true**/**false**, and **null**. Objects and arrays nest to any depth.

Read the paths in the model. Note the difference between `known_associates` (an empty array), `notes` (null, but present) and `age` (not there at all).

**Interactive model (described, since it runs only in the app):** JSON explorer: one select of paths over the John Doe object. data.vehicles[0].make "Ford" (opens here), data.vehicles[1].color "red", data.vehicles.length 2, data.married false, data.known_associates [] (empty array), data.notes null, data.age undefined (not in the JSON).

**Remember:** string, number, object, array, true/false, null. Object names are double-quoted; arrays keep order; an empty array and null are real values.

#### Strict on purpose

*Label: Data from another server · Chapter 5, slide 9 of 54 · teaching slide · id `ch5:json-strict`*

JSON looks like a JavaScript object literal, but it is stricter, and the parser refuses anything outside the rules.

The most common mistake when building JSON by hand is a **trailing comma**: `[0, 1, 2,]` fails. Single quotes fail. A name without quotes fails, even though JavaScript code allows it.

A JSON text does not have to be an object: `'5'` parses to the number 5 and `'null'` to null. An empty string is not JSON at all.

A good habit: in JavaScript source, wrap JSON in single quotes, `'{"name":"Bob"}'`, so the double quotes inside need no backslashes.

**Interactive model (described, since it runs only in the app):** Rows panel: JSON.parse('[0, 1, 2]') gives the array; '[0, 1, 2,]', single quotes, an unquoted name and '' throw SyntaxError; '5' gives 5; 'null' gives null.

**Remember:** Double-quoted names and strings, no trailing comma; anything else throws a SyntaxError.

#### parse in, stringify out

*Label: Data from another server · Chapter 5, slide 10 of 54 · teaching slide · id `ch5:json-parse`*

JavaScript's built-in `JSON` object has two methods, one for each direction.

`JSON.parse(text)` turns JSON text into a JavaScript value. You use it on data you **receive**. `JSON.stringify(value)` turns a value into JSON text. You use it on data you **send**.

Follow James through his birthday: the string is parsed into an object, the object's `age` goes from 35 to 36, and the object is turned back into a string. Edit the code: what does `JSON.parse('[1,7,19]')` give you?

**Interactive model (described, since it runs only in the app):** Editable js panel: prints {"name":"James","age":35}, Happy birthday, James, {"name":"James","age":36}.

**Remember:** parse: text to value (received data). stringify: value to text (data to send).

#### What stringify leaves out

*Label: Data from another server · Chapter 5, slide 11 of 54 · teaching slide · id `ch5:json-drops`*

`stringify` first looks for a `toJSON()` method; a Date has one, so a Date becomes an ISO string like `"2001-01-01T00:00:00.000Z"`. Otherwise it writes every enumerable property that is not a function.

So some values cannot make the trip. A property holding `undefined` or a function simply disappears from an object; in an array, the same values become `null` so the positions stay. `NaN` becomes `null`.

And the trip is one way for dates: parsed back, `placed` is a string, not a Date.

**Interactive model (described, since it runs only in the app):** Editable js panel: JSON.stringify(order) prints {"item":"pizza","price":null,"placed":"2001-01-01T00:00:00.000Z"}; [undefined, function, 7] prints [null,null,7]; typeof back.placed is string.

**Worked example.**

Beyond the textbook: the dropped properties and the `null` in arrays are standard JavaScript behaviour, checked by running.

**Remember:** Dates go out as ISO strings and come back as strings; undefined and functions vanish from objects and become null in arrays.

#### Reviver, replacer, spacer

*Label: Data from another server · Chapter 5, slide 12 of 54 · teaching slide · id `ch5:json-options`*

Both methods take optional extra arguments.

`JSON.parse(text, reviver)`: the **reviver** function sees every name and value and may return a different value. That is how a date string becomes a Date again.

`JSON.stringify(value, replacer, spacer)`: a **replacer** function changes values on the way out; a replacer **array** keeps only the listed names, so `["a", "c"]` gives `{"a":"one","c":"three"}`. A **spacer** such as `" "` adds newlines and indentation, with a space after each colon and no trailing comma.

**Interactive model (described, since it runs only in the app):** Editable js panel: {"date":"2010-10-10T00:00:00.000Z"}; typeof plain.date string, revived.date instanceof Date true; replacer ["a","c"] gives {"a":"one","c":"three"}; spacer " " prints the object over 6 lines with "a": { "b": 1, "c": 3 }.

**Remember:** Reviver belongs to parse; replacer and spacer belong to stringify.

#### Quick check: JSON

*Label: Check · JSON · Chapter 5, slide 13 of 54 · quick check · id `ch5:check-json`*

**Question:** What does this print? ```
console.log(JSON.stringify({a: 1, b: undefined, c: [undefined]}));
```

- **A.** `{"a":1,"b":null,"c":[null]}`
- **B.** `{"a":1,"b":undefined,"c":[undefined]}`
- **C.** `{"a":1,"c":[]}`
- **D.** `{"a":1,"c":[null]}`  (correct)

**Answer:** D. `{"a":1,"c":[null]}`

**Why:** In an object, a property holding `undefined` is skipped. In an array, `undefined` becomes `null` so the array keeps its length.

**Why not the others:**
- A: Only array slots become null; an object property with undefined is dropped.
- B: undefined is not a JSON value, so it is never written.
- C: The array keeps its slot: it becomes null, not empty.

**Hint:** Treat the object and the array separately.

*Source: book activity 5.4.4 (stringify rules, beyond book)*

#### Asking across origins

*Label: Data from another server · Chapter 5, slide 14 of 54 · teaching slide · id `ch5:cors`*

A script from `mywebsite.com` asking `api.openweathermap.org` for data makes a **cross-origin** request: the script's domain and the URL's domain differ. Browsers guard such replies.

**CORS** (Cross-Origin Resource Sharing) is the standard fix. The browser adds an `Origin` header to the request. If the API agrees, its reply carries `Access-Control-Allow-Origin` with that same origin or `*` (any origin). Without a matching header, the browser keeps the reply from the script.

CORS allows GET, POST, PUT and DELETE. The older trick, **JSONP**, injects a `<script>` element (scripts have no cross-origin limit) and can only GET.

**Interactive model (described, since it runs only in the app):** CORS model: one select of the API reply header. ACAO * or ACAO http://mywebsite.com: the script gets the JSON. ACAO http://other.com or no header: the browser blocks the reply. The request always carries Origin: http://mywebsite.com.

**Remember:** Browser sends Origin; the API answers Access-Control-Allow-Origin (the origin or *). No header: blocked. JSONP: GET only.

#### The first weather page

*Label: Data from another server · Chapter 5, slide 15 of 54 · teaching slide · id `ch5:xhr`*

OpenWeatherMap allows every origin, so a page can call it with the browser's `XMLHttpRequest` object. `getWeather` builds the URL, registers a handler for the `load` event, asks for a JSON response and sends the request.

The handler runs later, when the reply arrives. Inside it, `this` is the request: `this.status` is the HTTP status and `this.response` the parsed object.

Step through it and predict each line first. Then answer: which variable would you edit to get Celsius, and what does `getWeather("test")` show?

**Interactive model (described, since it runs only in the app):** Walk-through of getWeather/responseReceivedHandler (XMLHttpRequest). Opens complete; 8 steps: call, build URL (edit queryString for Celsius, apiKey for the key), create xhr and register load handler, responseType json (else response is a string), open/send (async), load fires with status 200, page shows temp 75.61 F, clear sky, humidity 14%; getWeather("test") gives 404 and "Weather data unavailable.".

**Remember:** Build the URL, register the load handler, send; the handler checks this.status === 200 and reads this.response.

#### Recap A: the data

*Label: Data from another server · Chapter 5, slide 16 of 54 · teaching slide · id `ch5:recap-a`*

**Before reading the list, say Part A in your own words:** how does 82 leave the weather server, and what turns it into something JavaScript can read?

**On the board:**

**Part A**The dataA URL with a key goes out; JSON text comes back and is parsed into an object.The trap: 82 arrives as text

**Part B**The screenComponents describe the screen from props and state; a setter re-renders.The trap: "Hi!" that never changed

**Part C**TogetherAn effect fetches after the render; the setter puts the data on screen.The trap: a page that fetched forever

1. A third-party API is a URL: endpoint plus query string (`zip`, `units`, `appid`). The key goes in every request.
2. The reply is JSON text: six value types, double-quoted names, no trailing comma.
3. `JSON.parse` on what you receive, `JSON.stringify` on what you send; reviver for parse, replacer and spacer for stringify.
4. Cross-origin: the browser sends `Origin`, the API must answer `Access-Control-Allow-Origin`.
5. XMLHttpRequest: send now, handle the reply in the `load` handler.

**Remember:** URL in, JSON text out, parse it, and the API must allow your origin.

#### Practice from the book

*Label: Practice · Data from another server · Chapter 5, slide 17 of 54 · practice launcher · id `ch5:practice-s1`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W5-N5.

### 5.2 React building blocks

#### Describe the screen, do not edit it

*Label: React building blocks · Chapter 5, slide 18 of 54 · teaching slide · id `ch5:react-root`*

The XMLHttpRequest page found an element and rewrote its `innerHTML`. With one number that works; with a page full of changing parts, every change means finding nodes by hand.

**React** turns this around: you describe what the screen should look like for the current data, and React works out the DOM changes. `ReactDOM.createRoot(element)` takes a DOM element, usually `<div id="root">`, and `root.render(...)` takes a React element and fills the root. React first changes its **virtual DOM**, an in-memory copy, then updates the browser's DOM to match.

In a plain HTML page, the script needs `type="text/babel"` so Babel can convert it first.

**On the board:**

```
<div id="root"></div>
<script type="text/babel">
   const root = ReactDOM.createRoot(document.getElementById("root"));
   root.render(<h1>Hello React!</h1>);
</script>
```

**Interactive model (described, since it runs only in the app):** Static figure: root.render changes the virtual DOM first, then React updates the browser DOM; the user sees Hello React!.

**Remember:** createRoot takes a DOM element (not a string), render takes a React element (not a string); the virtual DOM changes first.

#### A real project

*Label: React building blocks · Chapter 5, slide 19 of 54 · teaching slide · id `ch5:react-project`*

A real React app is a project built by a tool such as Parcel: `npm start` runs `parcel src/index.html`, which bundles the files and serves the page.

Each file has one job. `src/index.html` holds the empty `<div id="root">`. `src/index.js` is the entry point: it imports React and App, creates the root and renders `<App />` inside `React.StrictMode`, which adds extra checks and warnings during development. `src/App.js` is the component. `src/App.css` holds the styles, such as the body's font.

Open each file. Change `<App />` to `<App>` and the page shows an error, not a blank page.

**Interactive model (described, since it runs only in the app):** React panel with a file tree: src/index.html (root div), src/index.js (createRoot, StrictMode, <App />), src/App.js (returns Hello React! ), src/App.css (body font). Screen shows Hello React! in Georgia.

**Remember:** index.html: the root div; index.js: createRoot and render; App.js: the component; App.css: the styles.

#### JSX is JavaScript

*Label: React building blocks · Chapter 5, slide 20 of 54 · teaching slide · id `ch5:jsx-js`*

The HTML-looking lines in React code are **JSX**, an XML-like extension of JavaScript. Browsers cannot run JSX, so a tool called **Babel** **transpiles** it into plain JavaScript first.

A transpiler turns code into another high-level language; a compiler usually produces machine code. Each tag becomes a call to `React.createElement` with the tag name, an object of attributes, and the children.

This is why JSX follows JavaScript's rules, and the next slide is full of them.

**Interactive model (described, since it runs only in the app):** Static figure: Hello JSX! becomes React.createElement('h1', null, 'Hello JSX!'); className and {name} become an attribute object and an argument.

**Remember:** Babel transpiles JSX into React.createElement calls; a transpiler targets a high-level language.

#### The rules of JSX

*Label: React building blocks · Chapter 5, slide 21 of 54 · teaching slide · id `ch5:jsx-rules`*

Every rule follows from "JSX is JavaScript". Braces hold any JavaScript expression: `<p>Hello {name}</p>`. An attribute value is in quotes or in braces: `href="http://youtube.com/"` or `href={url}`; `href="{url}"` is just the text {url}.

`class` is a JavaScript keyword, so JSX uses `className` (and `htmlFor` for `for`). Every tag closes: `<img src={srcUrl} alt={altText} />` and `<br />`.

An expression returns one element, so several elements need one parent, or a **fragment** `<>...</>`, which leaves no node in the DOM. Multi-line JSX goes in parentheses. Try the versions.

**Interactive model (described, since it runs only in the app):** React panel, 4 versions of the Maria App: fragment (two paragraphs), div (same screen, extra div), no parent (compile error: adjacent JSX elements), class instead of className (renders, console warning).

**Remember:** {expr} for values, quotes or braces for attributes, className, every tag closed, one parent or a fragment.

#### Quick check: JSX

*Label: Check · JSX · Chapter 5, slide 22 of 54 · quick check · id `ch5:check-jsx`*

**Question:** What DOM does `App` render? ```
function App() {
   const groceryList = (
      <>
         <li>Bananas</li>
         <li>Corn</li>
      </>
   );
   return <ol>{groceryList}</ol>;
}
```

- **A.** `<ol>` holding a `<div>` that holds the two `<li>`
- **B.** `<ol>` holding the two `<li>` directly  (correct)
- **C.** An error: a fragment cannot be stored in a variable
- **D.** `<ol>` holding `<>` tags around the two `<li>`

**Answer:** B. `<ol>` holding the two `<li>` directly

**Why:** A fragment groups elements for JSX but leaves nothing behind in the DOM, so the list items land straight inside the `<ol>`.

**Why not the others:**
- A: A fragment is not a div; it creates no element.
- C: A JSX expression, fragment included, is a value like any other and can be stored.
- D: Fragments are ignored when React builds DOM nodes.

**Hint:** What does a fragment turn into in the DOM?

*Source: book activity 5.6.6*

#### Components

*Label: React building blocks · Chapter 5, slide 23 of 54 · teaching slide · id `ch5:components`*

A whole page in one JSX expression would be as messy as the DOM code it replaced. So React apps are built from **components**, each responsible for one part of the screen.

A **function component** is a function that returns a React element. A **class component** extends `React.Component` and returns the element from its `render()` method. Both give the same result; the function is shorter, and this course uses functions. A file that holds only `function App()` has no class component.

Component names start with a capital letter. That is not just style: switch to the lowercase version and see what React does with `<greeting />`.

**Interactive model (described, since it runs only in the app):** React panel: Greeting as a function or a class both show Hello!; lowercase greeting/<greeting /> renders an unknown HTML tag (nothing visible) with a console warning.

**Remember:** Function component: returns an element. Class component: extends React.Component, render(). Names are capitalised.

#### Props flow down

*Label: React building blocks · Chapter 5, slide 24 of 54 · teaching slide · id `ch5:props`*

A component gets its data from its parent through **props**. The attributes on the tag become one object: `<Greeting name="Li" />` gives `props = { name: "Li" }`, and the function receives it as its parameter. A class reads `this.props`.

Quotes give a string and braces give any other value: `rating="3"` is the string "3", `rating={3}` the number 3. That difference matters the moment you compare with `===`.

A missing attribute is simply `undefined`. And props belong to the parent: a component reads them and never changes them. Try all three versions.

**Interactive model (described, since it runs only in the app):** React panel: <Greeting name="Li" /> shows Hello, Li!; <Greeting /> shows Hello, !; assigning props.name throws TypeError (props are frozen in development).

**Remember:** Attributes become one props object; "3" is a string, {3} a number; a missing prop is undefined; props are read-only.

#### Building from parts

*Label: React building blocks · Chapter 5, slide 25 of 54 · teaching slide · id `ch5:composition`*

Components nest. `App` renders a `Review`, and `Review` renders a `Rating`, passing part of its own props down: `stars={props.rating}`.

Each component lives in its own **module**, a file named after it. The file ends with `export default Rating;`, and a file that needs it writes `import Rating from "./Rating.js";` with the `./` and the quotes. Here all three files export, and only Review and App import.

To show star pictures instead of "3/4 stars", you would change only Rating; Review and App are untouched.

**Interactive model (described, since it runs only in the app):** React panel with Rating.js, Review.js, App.js: shows Review by mrodriguez, 3/4 stars, Amazing burgers!. All three export default; Review and App import.

**Worked example.**

App └ Review (username, rating, text) └ Rating (stars)

**Remember:** Parents pass props to children; one component per file, export default, import X from "./X.js".

#### Quick check: Components

*Label: Check · Components · Chapter 5, slide 26 of 54 · quick check · id `ch5:check-modules`*

**Question:** A new component `Comment` is saved as `Comment.js` in the same folder as `App.js`. Which line imports it into `App.js`?

- **A.** `import Comment from Comment.js;`
- **B.** `import "./Comment.js";`
- **C.** `import Comment from "./Comment.js";`  (correct)
- **D.** `import Comment from "Comment";`

**Answer:** C. `import Comment from "./Comment.js";`

**Why:** A default import names the value and gives the relative path, with `./`, as a quoted string.

**Why not the others:**
- A: The path must be a quoted string.
- B: This runs the file but gives App no name to use.
- D: Without `./` the bundler looks for an installed package named Comment.

**Hint:** Three parts: a name, from, and a quoted relative path.

*Source: book activity 5.7.7*

#### Practice from the book

*Label: Practice · React building blocks · Chapter 5, slide 27 of 54 · practice launcher · id `ch5:practice-s2`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W5-N10, W5-N13.

### 5.3 Events and state

#### Click

*Label: Events and state · Chapter 5, slide 28 of 54 · teaching slide · id `ch5:events`*

Users click, so elements get **event handlers**. React names them in camelCase with an `on` prefix: `onClick`, `onKeyDown`, `onSubmit`.

The value in braces is the function itself: `onClick={helloClick}`. React calls it later, when the click happens. Writing `onClick={helloClick()}` calls it right now, during the render, and hands React its return value instead.

Click **Say Hello**, then switch to the other two versions and click again. One fires too early, one never fires.

**Interactive model (described, since it runs only in the app):** React panel: onClick={helloClick} alerts Hello, Jose! on click; onClick={helloClick()} alerts during render and clicking does nothing; onclick lowercase warns and does nothing.

**Worked example.**

Beyond the textbook: if the called function sets state, the early call re-renders, which calls it again; React stops with "Too many re-renders".

**Remember:** onClick={f} passes the function; onClick={f()} calls it during the render.

#### Which button?

*Label: Events and state · Chapter 5, slide 29 of 54 · teaching slide · id `ch5:event-target`*

A handler may take one parameter, the **event**. `event.target` is the element that caused it. Here both buttons share `greetClick`, and `event.target.id` decides the word: click Say Hey and the id is "heyBtn", so the ternary picks "Hey". A third button with any other id would also get "Hey", the ternary's other branch. `event.target.innerText` would be the button's label.

To pass your own argument instead, wrap the call in an arrow function: `onClick={() => greetClick("Hello")}`. If you pass both, the order must match: `(event) => greetClick(event, "Hello")` needs `function greetClick(event, greeting)`.

**Interactive model (described, since it runs only in the app):** React panel: greetClick(event) with event.target.id: Say Hello gives Hello, Jose!, Say Hey gives Hey, Jose!. Second version passes arguments with arrow functions.

**Remember:** event.target is the element that fired; an arrow wrapper passes your own arguments.

#### Quick check: Events

*Label: Check · Events · Chapter 5, slide 30 of 54 · quick check · id `ch5:check-events`*

**Question:** `greetClick(greeting)` shows an alert with its argument. Which button shows "Hola, Jose!" when it is clicked, and not before?

- **A.** `<button onClick={greetClick("Hola")}>`
- **B.** `<button onClick={() => greetClick()}>`
- **C.** `<button onclick={() => greetClick("Hola")}>`
- **D.** `<button onClick={() => greetClick("Hola")}>`  (correct)

**Answer:** D. `<button onClick={() => greetClick("Hola")}>`

**Why:** The arrow function is the handler; it calls `greetClick("Hola")` only when the button is clicked. It is also the only arrow option spelled `onClick` with a capital C and passing "Hola".

**Why not the others:**
- A: This calls greetClick during the render, so the alert appears at once and the click does nothing.
- B: The click works but passes no argument: the alert says "undefined, Jose!".
- C: Look at the C: this option writes `onclick` with a lowercase c. React wires up only camelCase `onClick`, with a capital C, so this handler is ignored (React warns in the console) and the click does nothing.

**Hint:** Which one passes a function, with the right argument and the right name, capital letters included?

*Source: book activity 5.8.5*

#### Why "Hi!" never changes

*Label: Events and state · Chapter 5, slide 31 of 54 · teaching slide · id `ch5:state`*

Here is the central problem of the chapter. Greeting keeps its text in an ordinary variable, and the buttons assign a new string. Click Say Hello: the variable changes, but the screen still says "Hi!". Nothing told React to render again, and the next render would start from "Hi!" anyway.

The fix is **state**. `const [greeting, setGreeting] = useState("Hi!");` gives a value React remembers between renders and a setter. The line uses **array destructuring**: value first, setter second. Calling the setter stores the new value and makes React render the component again.

Switch to the state version and click again. `useState` takes any type: a string, a number, an array, an object.

**Interactive model (described, since it runs only in the app):** React panel: plain variable greeting stays Hi! after clicks; the useState version shows Hello, Maria! or Hey, Maria!.

**Remember:** Only a setter re-renders; assigning a plain variable changes nothing on screen.

#### One click on Add 3: what changes?

*Label: Events and state · Chapter 5, slide 32 of 54 · teaching slide · id `ch5:setters`*

The Add 3 handler calls `setCount(count + 1)` three times and then logs `count`. Guess first. Then click Add 3 and compare the screen with the console.

A setter does not change the variable on the spot. It asks React for a new render, and in that render `useState` returns the new value. Until then, `count` in this function keeps the value it had when the render happened.

To build on the latest value, pass an **updater**: `setCount(prev => prev + 1)`. React runs the updaters in order, each with the result of the one before. Switch versions to see it.

**Interactive model (described, since it runs only in the app):** React panel (guess first): three setCount(count + 1) in one click show Count: 1 and log count is 0; the updater version shows Count: 3 (log still count is 0).

**Worked example.**

Beyond the textbook: the old value inside the handler and the updater form are standard React behaviour, checked by running.

**Remember:** The variable keeps its old value until the next render; three setCount(count + 1) add 1, three updaters add 3.

#### State as an object

*Label: Events and state · Chapter 5, slide 33 of 54 · teaching slide · id `ch5:object-state`*

Related values can share one state object: `movie` holds the title, rating and release year. Separate state variables also work, and each setter then changes only its own variable.

An object setter **replaces** the whole object. So `changeTitle` passes an updater that copies the previous object with the spread operator and then overrides one property: `{ ...prevState, title: "Titanic" }`. Click Change Title: "Titanic, PG-13, 2010".

Switch to the version that passes only a title. A new property added to the initial object is shown as `{movie.runningTime}`, not `{runningTime}`.

**Interactive model (described, since it runs only in the app):** React panel: Change Title with the spread updater shows Titanic, PG-13, 2010; setMovie({ title: "Captain Marvel" }) shows Captain Marvel, , .

**Remember:** An object setter replaces the object: spread the previous state in, then override.

#### Quick check: State

*Label: Check · State · Chapter 5, slide 34 of 54 · quick check · id `ch5:check-state`*

**Question:** `movie` starts as `{ title: "Inception", rating: "PG-13", releaseYear: 2010 }` and the screen shows `{movie.title}, {movie.rating}, {movie.releaseYear}`. A button calls `setMovie({ title: "Captain Marvel" });` What does the line show after the click?

- **A.** `Captain Marvel, ,`  (correct)
- **B.** `Captain Marvel, PG-13, 2010`
- **C.** `Inception, PG-13, 2010`
- **D.** `Captain Marvel, undefined, undefined`

**Answer:** A. `Captain Marvel, ,`

**Why:** The setter replaces the object with one that has only a title. The missing properties are undefined, and React renders undefined as nothing.

**Why not the others:**
- B: That needs the spread, `...prevState`; without it the old properties are gone.
- C: A setter call does re-render with the new object.
- D: React renders undefined as nothing, not as the word.

**Hint:** Does a state setter merge or replace?

*Source: book activity 5.9.5*

#### Show this or that

*Label: Events and state · Chapter 5, slide 35 of 54 · teaching slide · id `ch5:conditional`*

With props and state, one component must show different things at different times. Conditional rendering is ordinary JavaScript inside the component.

`Light` uses `if`/`else` to return one of two paragraphs. The same choice fits inside JSX as a **ternary**, `{ props.on ? <p>Light is on!</p> : <p>Light is off.</p> }`, because a ternary is an expression and an `if` is not.

Watch the prop's type: `on={false}` is the boolean, but `on="false"` is a non-empty string, and every non-empty string is truthy.

**Interactive model (described, since it runs only in the app):** React panel: on={true} Light is on!; on={false} Light is off.; on="false" Light is on! (non-empty string); ternary version with on={false} Light is off..

**Remember:** if/else returns different JSX; the ternary works inside braces; on="false" is truthy.

#### What shows when the balance is zero?

*Label: Events and state · Chapter 5, slide 36 of 54 · teaching slide · id `ch5:and-zero`*

To show something or nothing, put a condition left of `&&` and JSX on the right. When the left side is true, `&&` gives the JSX; when it is false, it **short-circuits** and gives the left side itself.

React renders `false`, `null` and `undefined` as nothing. Guess what this Account shows for a balance of 0.

A number is something: `0 && <p>` gives 0, and React prints it. That is why the Account component writes `{ props.balance > 0 && <p>You owe ${props.balance}.</p> }`: the left side is always a boolean. With `balance={0}`, and also with no balance at all, only the heading shows.

**Interactive model (described, since it runs only in the app):** React panel (guess first): props.balance && with balance 0 shows the heading and the digit 0; props.balance > 0 && with 0 shows only the heading; with 10.55 shows You owe $10.55.

**Worked example.**

Beyond the textbook: the printed 0 is standard React behaviour, checked by running.

**Remember:** cond && jsx renders nothing for false, but 0 && jsx renders 0: make the left side a boolean.

#### Quick check: Conditional rendering

*Label: Check · Conditional rendering · Chapter 5, slide 37 of 54 · quick check · id `ch5:check-conditional`*

**Question:** ```
function DaysRemaining(props) {
   if (props.days === 0) {
      return <p>No days remaining!</p>;
   }
   else if (props.days === 1) {
      return <p>One day remains.</p>;
   }
   else {
      return <p>{props.days} days remain.</p>;
   }
}
``` Which element renders "No days remaining!"?

- **A.** `<DaysRemaining days="0" />`
- **B.** `<DaysRemaining days={false} />`
- **C.** `<DaysRemaining days={0} />`  (correct)
- **D.** `<DaysRemaining />`

**Answer:** C. `<DaysRemaining days={0} />`

**Why:** `===` needs the number 0, and only braces pass a number.

**Why not the others:**
- A: In quotes, "0" is a string, and "0" === 0 is false. It renders "0 days remain."
- B: false === 0 is false; === never converts. It renders " days remain."
- D: A missing prop is undefined, so it renders " days remain."

**Hint:** === compares type and value. What type does each attribute give?

*Source: book activity 5.10.2*

#### Recap B: the screen

*Label: Events and state · Chapter 5, slide 38 of 54 · teaching slide · id `ch5:recap-b1`*

**Before reading the list, say it in your own words:** where does a component get its data, and what makes it render again?

**On the board:**

**Part A**The dataA URL with a key goes out; JSON text comes back and is parsed into an object.The trap: 82 arrives as text

**Part B**The screenComponents describe the screen from props and state; a setter re-renders.The trap: "Hi!" that never changed

**Part C**TogetherAn effect fetches after the render; the setter puts the data on screen.The trap: a page that fetched forever

1. JSX is JavaScript: braces, `className`, closed tags, one parent or a fragment.
2. Props come in from the parent, read-only; quotes give strings, braces give other types.
3. Handlers are passed, not called; the event's `target` is the element that fired.
4. State survives renders; only its setter re-renders, and the new value appears in the next render.
5. Conditional rendering is plain JavaScript; watch `0 &&`.

**Remember:** Props in, state inside, a setter re-renders.

#### Practice from the book

*Label: Practice · Events and state · Chapter 5, slide 39 of 54 · practice launcher · id `ch5:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W5-N12, W5-N16, W5-N19.

### 5.4 Forms

#### Forms

*Chapter 5, slide 40 of 54 · teaching slide · id `ch5:forms`*

Users also type. A form gets `onSubmit`, and the handler runs when the user submits, here by clicking Register; typing alone does not call it.

The handler's first line, `event.preventDefault()`, stops the browser from sending the form in an HTTP request and reloading the page. Then `event.target` is the form, and `form.username` is its input, found by id.

Type fangirl202 and click Register. Then clear the box and click again: the alert says "Username: " with nothing after it, not an error. `htmlFor` ties the label to the input. This input keeps its own text, apart from React: it is **uncontrolled**.

**Interactive model (described, since it runs only in the app):** React panel: uncontrolled RegistrationForm; Register alerts Username: fangirl202 (or Username: with an empty box); preventDefault stops the HTTP submit.

**Remember:** onSubmit on the form; preventDefault stops the HTTP submit; event.target is the form.

#### Controlled inputs

*Label: Forms · Chapter 5, slide 41 of 54 · teaching slide · id `ch5:controlled`*

A **controlled input** keeps its text in React state instead. Two attributes do it: `value={username}` shows the state, and `onChange` copies every change into the state with `setUsername(e.target.value)`. The submit handler then simply reads `username`.

Since every keystroke passes through your handler, you can shape the input: the third version removes spaces as you type.

Remove `value` and the input is uncontrolled again. Keep `value` but remove `onChange`, and nothing can change the state: the box ignores typing.

**Interactive model (described, since it runs only in the app):** React panel: controlled input (value + onChange) alerts the typed name; value without onChange is read-only with a console warning; the replace(/\s/g, "") version blocks spaces ("fan girl" becomes fangirl).

**Worked example.**

Beyond the textbook: the read-only box and its console warning are standard React behaviour, checked by running.

**Remember:** Controlled = value from state + onChange that sets it. Without value: uncontrolled. Without onChange: read-only.

#### Many inputs, one state object

*Label: Forms · Chapter 5, slide 42 of 54 · teaching slide · id `ch5:many-inputs`*

A form with several inputs can keep them all in one object. Each input gets a `name`, and one `handleChange` stores `[name]: value` into a copy of the object: `setInputs(values => ({...values, [name]: value}))`.

Watch `inputs` as you type. It starts as `{}`; after typing snoopy it is `{"username":"snoopy"}`, with no email key yet, so the alert would say `Email: undefined`. `value={inputs.username || ""}` keeps the box controlled while the key is missing.

Other widgets: a select and a textarea use `value`; a checkbox uses `checked` and reports `event.target.checked`.

**Interactive model (described, since it runs only in the app):** React panel: one inputs object; starts {}; after typing snoopy {"username":"snoopy"}; alert Username: snoopy / Email: undefined. Second version: shirtSize Medium and notifications true by default, checkbox uses checked.

**Remember:** One state object, a name per input, {...values, [name]: value}; checkboxes use checked.

#### Quick check: Forms

*Label: Check · Forms · Chapter 5, slide 43 of 54 · quick check · id `ch5:check-forms`*

**Question:** In the two-input form, `inputs` starts as `{}`. The user types `snoopy` in the username box and nothing in the email box. What is `inputs`?

- **A.** `{ username: "snoopy", email: "" }`
- **B.** `{ username: "snoopy" }`  (correct)
- **C.** `{}`
- **D.** `{ username: "snoopy", email: undefined }`

**Answer:** B. `{ username: "snoopy" }`

**Why:** Each change copies the object and sets one key. Only the username input changed, so only that key exists.

**Why not the others:**
- A: The email key is added only when the email input fires onChange.
- C: Each keystroke calls setInputs, so the object does change.
- D: No email key is created at all. Reading inputs.email gives undefined, but the object has only one key.

**Hint:** Which input fired onChange?

*Source: book activity 5.12.5*

#### Practice from the book

*Label: Practice · Forms · Chapter 5, slide 44 of 54 · practice launcher · id `ch5:practice-s4`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W5-N21.

### 5.5 Fetching data

#### fetch and await

*Label: Fetching data · Chapter 5, slide 45 of 54 · teaching slide · id `ch5:fetch`*

Now the two halves meet. The modern way to call an API is `fetch(url)`. It returns a **promise** of a response, so inside an `async` function you `await` it.

`response.ok` is true for a 2xx status. `response.json()` reads the body and also returns a promise, so it needs its own `await`; it gives an object, here `{ success: true, forecast: [...] }`. Then `result.forecast[0].high` is 82 and `result.forecast[4].desc` is "sunny".

Switch to the URL with a typo. The server answers 404, but `fetch` does not throw: `ok` is just false.

**Interactive model (described, since it runs only in the app):** DOM panel with a stand-in API: fetchForecast logs Day 1 high is 82; the /weather.ph typo gets 404, response.ok false, nothing logged, no error.

**Worked example.**

Beyond the textbook: only a network failure makes `fetch` reject. In these panels, a stand-in server answers for weather.example.com.

**Remember:** await fetch(url), check response.ok (2xx), then await response.json(). A 404 does not throw.

#### After the render

*Label: Fetching data · Chapter 5, slide 46 of 54 · teaching slide · id `ch5:effect`*

Where does the fetch go in a component? Not in the function body: rendering must only describe the screen. A fetch is a **side effect**, a change outside the component, like a network call or a manual DOM edit.

Side effects go in the **Effect hook**. `useEffect(fn)` runs `fn` **after** the component renders. The effect function itself is not `async`, so it defines an async function inside and calls it; `await` in a non-async function is a syntax error.

Step through it. The first render shows Day 1 high is 0.; the effect fetches; `setForecast` causes the second render. The `, []` at the end is the next slide's subject.

**Interactive model (described, since it runs only in the app):** React panel with 7 steps: first render Day 1 high is 0., effect runs after render, fetch, ok and json, setForecast, second render Day 1 high is 82.; with [] the effect runs once.

**Remember:** useEffect runs after the render; the effect's setter causes the next render.

#### How many requests does this effect send?

*Label: Fetching data · Chapter 5, slide 47 of 54 · teaching slide · id `ch5:deps`*

This version of the effect has no second argument, and the effect sets new state. Guess how many requests the page sends, then open Network and watch the count.

Left alone, an effect runs after **every** render. The new state renders, which runs the effect again.

The stand-in API allows a key 100 requests; only then does it answer with an error, `setForecast` is not called, and the cycle stops. A real page would also burn its quota.

The fix is the **dependency array**, the second argument listing the values the effect uses that may change. `[]`: run once, after the first render. `[zip]`: after the first render and again whenever `zip` changes.

**Interactive model (described, since it runs only in the app):** React panel (guess first): the effect with no dependency array fetches after every render; the stand-in API stops it after 100 requests (101 in Network). With [] there is one request.

**Worked example.**

Many references, including the course textbook, show this effect without a dependency array as finished code; running it shows the requests above. On an exam, answer from the question's own code.

**Remember:** No array: after every render. []: once. [zip]: when zip changes.

#### A new ZIP, a new fetch

*Label: Fetching data · Chapter 5, slide 48 of 54 · teaching slide · id `ch5:zip-form`*

Now the user picks the ZIP. `zip` becomes state, the form's submit handler calls `setZip(event.target.zip.value)`, the URL uses `${zip}`, and the effect lists `[zip]`.

Before the effect first runs, the screen shows the heading with 90210 and an empty list. Type 10001: no request, because typing does not change `zip`. Click Submit: `zip` changes, the page renders, and the effect fetches again. Submit 10001 a second time: same value, no render, no fetch.

The forecast list is built with `map`; each `<li>` needs a `key` unique among its siblings.

**Interactive model (described, since it runs only in the app):** React panel: [zip] effect; heading Five Day Weather Forecast For 90210 and five list items; typing alone does not fetch; Submit with a new ZIP fetches again; the same ZIP again does not.

**Remember:** With [zip], only a new zip value (set on submit) triggers another fetch.

#### Quick check: Effects

*Label: Check · Effects · Chapter 5, slide 49 of 54 · quick check · id `ch5:check-effect`*

**Question:** In the App with `useEffect(() => { ... fetchForecast(); }, [])`, the screen first shows "Day 1 high is 0." and then "Day 1 high is 82.". Which call caused the second render?

- **A.** `fetch(url)`
- **B.** `response.json()`
- **C.** `useEffect(...)`
- **D.** `setForecast(...)`  (correct)

**Answer:** D. `setForecast(...)`

**Why:** Only a state change makes React render a component again, and `setForecast` is the state change.

**Why not the others:**
- A: fetch sends a request; it does not touch state.
- B: json() reads the body into an object; nothing on screen depends on it until it is stored in state.
- C: useEffect schedules the effect after a render; it does not cause one.

**Hint:** What makes React render again?

*Source: book activity 5.17.4*

#### The finished forecast

*Label: Fetching data · Chapter 5, slide 50 of 54 · teaching slide · id `ch5:finished`*

The full app adds two pieces of state. `isLoading` is set true before the fetch and false after; the screen shows "Loading..." while it is true. `errorMessage` is cleared at the start and set from `result.error`, or to "Error in the response." when `response.ok` is false. `setForecast([])` at the start clears the old list.

Read it as the exam's booklet asks: Screen, Sequence, Files, Code. Submit an empty ZIP: the heading shows no ZIP, an error appears and the old forecast is gone. Submit 00000 to see the stand-in API fail with a 500.

**Interactive model (described, since it runs only in the app):** Booklet (Screen, Sequence, Files, Code) of the finished app with a slow stand-in API: Loading... then the five days; blank ZIP: heading without ZIP, Invalid ZIP code., no list; 00000: Error in the response..

**Remember:** isLoading true before, false after; errorMessage from result.error or a non-ok response; render with && and ?:.

#### Practice from the book

*Label: Practice · Fetching data · Chapter 5, slide 51 of 54 · practice launcher · id `ch5:practice-s5`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): W5-N24.

### 5.6 Mixed review

#### The chapter in twelve rules

*Label: Summary · Chapter 5, slide 52 of 54 · teaching slide · id `ch5:summary`*

One line per rule. If a line is not obvious, open its home slide from the concept index.

**On the board:**

| Topic | Rule |
|---|---|
| Web API | Endpoint plus query string; the key in every request, visible from the browser |
| JSON | Six types; double-quoted names; no trailing comma |
| parse, stringify | parse text to value, stringify value to text; undefined and functions dropped |
| CORS | Origin out, Access-Control-Allow-Origin back (the origin or *) |
| JSX | {expr}, className, closed tags, one parent or a fragment |
| Props | Parent to child, read-only; "3" string, {3} number |
| Events | onClick={f} passes, onClick={f()} calls during the render |
| State | Setter re-renders; old value until the next render; spread objects |
| Conditions | if/else, ?:, &&; 0 && x prints 0 |
| Forms | preventDefault; controlled = value + onChange; [name]: value |
| fetch | await fetch, check ok, await json(); 404 does not throw |
| useEffect | After the render; none: every render, []: once, [zip]: on change |

**Remember:** Twelve rules; each explains a family of traps.

#### Jump to the slide that explains each idea

*Label: Concept index · Chapter 5, slide 53 of 54 · teaching slide · id `ch5:concept-index`*

Each idea has one home slide. Use this list to jump back when you revise.

**On the board:**

| Idea | Home slide |
|---|---|
| Third party, RESTful, browser or server | Someone else's data |
| API key, endpoint, query string | The API key |
| JSON reply, error JSON, units | One request, one JSON reply |
| JSON types and paths | JSON's six kinds of value |
| Trailing comma, quotes | Strict on purpose |
| JSON.parse, JSON.stringify | parse in, stringify out |
| Dates, undefined, functions | What stringify leaves out |
| Reviver, replacer, spacer | Reviver, replacer, spacer |
| CORS, Origin, JSONP | Asking across origins |
| XMLHttpRequest, this.status | The first weather page |
| createRoot, render, virtual DOM | Describe the screen, do not edit it |
| Project files, Parcel, StrictMode | A real project |
| Babel, transpiling | JSX is JavaScript |
| Braces, className, fragments | The rules of JSX |
| Function and class components | Components |
| Props | Props flow down |
| Composition, modules, import | Building from parts |
| onClick, passing a handler | Click |
| event.target, arrow arguments | Which button? |
| useState, destructuring | Why "Hi!" never changes |
| Old value, updater functions | One click on Add 3: what changes? |
| Objects in state, spread | State as an object |
| if/else, ternary | Show this or that |
| &&, short-circuit, 0 | What shows when the balance is zero? |
| onSubmit, preventDefault | Forms |
| value and onChange | Controlled inputs |
| name, [name]: value, checkbox | Many inputs, one state object |
| fetch, response.ok, json() | fetch and await |
| useEffect, side effects | After the render |
| Dependency array | How many requests does this effect send? |
| [zip], map and key | A new ZIP, a new fetch |
| isLoading, errorMessage | The finished forecast |

#### Finish

*Chapter 5, slide 54 of 54 · finish slide · id `ch5:finish`*

## Practice: book questions

### Chapter 5: React, book questions

#### 5.1 Data from another server (book questions)

##### W5-N1

*mcq · Generated: which line*

**Question:** The page below shows the temperature in Fahrenheit. Which variable must change so the API returns Celsius?

```
function getWeather(zip) {
   let endpoint = "https://api.openweathermap.org/data/2.5/weather";
   let apiKey = "APIKEY";
   let queryString = "zip=" + zip + "&units=imperial&appid=" + apiKey;
   let url = endpoint + "?" + queryString;
```

- **A.** `endpoint`
- **B.** `apiKey`
- **C.** `queryString`  (correct)
- **D.** `url` only, after it is built

**Answer:** C. `queryString`

**Explanation:** The unit is the query string parameter `units`: `units=imperial` becomes `units=metric`.

**Why not the others:**
- A: The endpoint names the data (current weather); it stays the same for every unit.
- B: The key identifies the caller; it has nothing to do with units.
- D: `url` is built from `queryString`; the parameter lives in queryString, so that is the line to change.

*Source: book activity 5.3.5*

##### W5-N2

*multi · Generated: select all (zero, one or more)*

**Question:** Which statements about third-party web API keys are true? Select all that apply.

- **A.** The key identifies which application is calling the API.  (correct)
- **B.** The key lets the provider limit requests or charge for extra ones.  (correct)
- **C.** The key must be sent with every request.  (correct)
- **D.** When the browser calls the API, the key is hidden from the user.
- **E.** The key can be left out once the API has seen it from this browser.

**Answer:** A. The key identifies which application is calling the API., B. The key lets the provider limit requests or charge for extra ones., C. The key must be sent with every request.

**Explanation:** A key identifies the caller, enables rate limits and fees, and travels in every request. From the browser it is visible in the URL, and the API remembers no caller between requests, so the key is never optional.

*Source: book activity 5.3.1*

##### W5-N3

*mcq · Generated: which message*

**Question:** A script on `http://mywebsite.com` requests data from an API on another domain. The API does **not** support CORS. What does the API's response contain?

- **A.** `Access-Control-Allow-Origin: *`
- **B.** No `Access-Control-Allow-Origin` header  (correct)
- **C.** `Access-Control-Allow-Origin: http://mywebsite.com`
- **D.** `Origin: http://mywebsite.com`

**Answer:** B. No `Access-Control-Allow-Origin` header

**Explanation:** An API that supports CORS answers with Access-Control-Allow-Origin. One that does not sends no such header, and the browser then keeps the reply from the script.

**Why not the others:**
- A: * means the API allows every origin: that is CORS support.
- C: Repeating the origin also means the API allows it.
- D: Origin is the header the browser sends in the request, not one the API answers with.

*Source: book activity 5.3.3*

##### W5-N4

*mcq · Generated: output prediction*

**Question:** The weather API answers 404 for an unknown ZIP. What does the `weather` element show after `getWeather("test");`?

```
function responseReceivedHandler() {
   let weatherInfo = document.getElementById("weather");
   if (this.status === 200) {
      weatherInfo.innerHTML = "<p>Current temp: " + this.response.main.temp + "</p>";
   } else {
      weatherInfo.innerHTML = "Weather data unavailable.";
   }
}
```

- **A.** Weather data unavailable.  (correct)
- **B.** Current temp: undefined
- **C.** Nothing: an exception is thrown
- **D.** Current temp: test

**Answer:** A. Weather data unavailable.

**Explanation:** The handler runs when the reply arrives with status 404. `404 === 200` is false, so the `else` branch writes the message.

**Why not the others:**
- B: The first branch never runs, so this.response.main is never read.
- C: A 404 is a normal reply for XMLHttpRequest: the load event fires and no exception is thrown.
- D: The ZIP is never written into the page; only the reply's data would be.

*Source: book activity 5.3.5*

##### W5-N5

*multi · key question (JSON is strict text: double-quoted names and strings, no trailing comma.) · Generated: select all (zero, one or more)*

**Question:** For which of these calls does `JSON.parse` succeed? Select all that apply.

- **A.** `JSON.parse('[0, 1, 2,]')`
- **B.** `JSON.parse('{"name": "Joe"}')`  (correct)
- **C.** `JSON.parse("{'name': 'Joe'}")`
- **D.** `JSON.parse('5')`  (correct)
- **E.** `JSON.parse('{name: "Joe"}')`
- **F.** `JSON.parse('"hi"')`  (correct)

**Answer:** B. `JSON.parse('{"name": "Joe"}')`, D. `JSON.parse('5')`, F. `JSON.parse('"hi"')`

**Explanation:** A JSON text can be any JSON value: an object with double-quoted names, the number 5, or a string in double quotes. A trailing comma, single quotes and unquoted names all throw SyntaxError.

*Source: book activity 5.4.1*

##### W5-N6

*fill · Generated: JSON paths*

**Question:** `data = JSON.parse(text)`, where `text` is:

```
[
  { "name": "oreo", "type": "cookie", "flavors": ["chocolate", "vanilla"],
    "favorite": false, "created": 1912 },
  { "name": "snickers", "type": "candy bar",
    "flavors": ["chocolate", "peanuts", "caramel", "nougat"],
    "favorite": true, "created": 1930 },
  { "name": "malt", "type": "frozen dairy",
    "flavors": ["vanilla", "chocolate", "strawberry"],
    "favorite": false, "created": 1922 }
]
```

**Parts and answers:**
- `typeof data[0].created`: **"number"  (choices: "string", "number", "object", "undefined")**
- `data[1].flavors[2]`: **"caramel"  (choices: "peanuts", "caramel", "nougat", undefined)**
- `data.length`: **3  (choices: 1, 3, 4, undefined)**
- `data[2].favorite`: **false  (choices: false, "false", undefined, null)**

**Explanation:** The text is one array of three objects. `created` is a number, arrays count from 0 so `flavors[2]` is the third flavor, and `favorite` is the boolean false.

*Source: book activity 5.4.2*

##### W5-N7

*mcq · Generated: output prediction*

**Question:** What does this print?

```
const order = { id: 7, note: undefined, save: function() {}, on: new Date("2001-01-01") };
console.log(JSON.stringify(order));
```

- **A.** `{"id":7,"note":null,"on":"2001-01-01T00:00:00.000Z"}`
- **B.** `{"id":7,"on":{}}`
- **C.** `{"id":7,"note":undefined,"on":"2001-01-01"}`
- **D.** `{"id":7,"on":"2001-01-01T00:00:00.000Z"}`  (correct)

**Answer:** D. `{"id":7,"on":"2001-01-01T00:00:00.000Z"}`

**Explanation:** In an object, properties holding undefined or a function are left out. A Date has `toJSON()`, which gives its ISO string.

**Why not the others:**
- A: undefined becomes null only inside an array; an object property is dropped.
- B: stringify calls the Date's toJSON method, so it is not an empty object.
- C: undefined is never written, and a Date's string is the full ISO form.

*Source: book activity 5.4.4*

##### W5-N8

*mcq · Generated: near-miss output*

**Question:** Which string does `JSON.stringify({a:{b:1,c:3}}, null, " ")` return?

- **A.** {"a":{"b":1,"c":3}}
- **B.** { "a": { "b": 1, "c": 3, } }
- **C.** { "a": { "b": 1, "c": 3 } }  (correct)
- **D.** { "a":{ "b":1, "c":3 } }

**Answer:** C. { "a": { "b": 1, "c": 3 } }

**Explanation:** A spacer adds newlines and two spaces per level, puts a space after each colon, and never adds a trailing comma.

**Why not the others:**
- A: That is the output without a spacer.
- B: stringify never writes a trailing comma.
- D: With a spacer, each colon is followed by one space.

*Source: book activity 5.4.6*

#### 5.2 React building blocks (book questions)

##### W5-N9

*mcq · Generated: which file*

**Question:** A Parcel React project has `src/index.html`, `src/index.js`, `src/App.js` and `src/App.css`. `index.js` calls `document.getElementById('root')`. Which file defines the element with `id="root"`?

- **A.** `src/index.js`
- **B.** `src/index.html`  (correct)
- **C.** `src/App.js`
- **D.** `src/App.css`

**Answer:** B. `src/index.html`

**Explanation:** index.html is the page; it holds the empty root div that React fills.

**Why not the others:**
- A: index.js looks the element up; it does not create it.
- C: App.js returns the component's JSX, which goes inside the root.
- D: App.css holds styles, not elements.

*Source: book activity 5.5.4*

##### W5-N10

*mcq · key question (JSX is JavaScript: one parent element (or a fragment) per expression.) · Generated: near-miss syntax*

**Question:** Which statement assigns `names` a valid JSX expression?

- **A.** `const names = <p>Marcus</p><p>Lee</p>;`
- **B.** `const names = (<p>Marcus</p> <p>Lee</p>);`
- **C.** `const names = <><p>Marcus</p><p>Lee</p>;`
- **D.** `const names = (<div><p>Marcus</p><p>Lee</p></div>);`  (correct)

**Answer:** D. `const names = (<div><p>Marcus</p><p>Lee</p></div>);`

**Explanation:** Two elements need one parent: here a div. Parentheses are allowed but do not create a parent.

**Why not the others:**
- A: Two sibling elements are not one expression.
- B: Parentheses only group; the two paragraphs are still siblings.
- C: The fragment is opened but never closed with </>.

*Source: book activity 5.6.6*

##### W5-N11

*mcq · Generated: output prediction*

**Question:** What is the `href` of the rendered link?

```
function App() {
   const url = "http://youtube.com/";
   return <a href="{url}">Videos</a>;
}
```

- **A.** `{url}`  (correct)
- **B.** `http://youtube.com/`
- **C.** `url`
- **D.** The file does not compile

**Answer:** A. `{url}`

**Explanation:** In quotes, an attribute value is a plain string, braces included. Only `href={url}` inserts the variable.

**Why not the others:**
- B: That needs braces without quotes: href={url}.
- C: The braces are part of the string too: the text is {url}.
- D: A quoted string with braces inside is valid JSX.

*Source: book activity 5.6.4*

##### W5-N13

*mcq · key question (Props: "1" in quotes is a string, {1} is a number; === does not convert.) · Generated: edge case*

**Question:** What does `<DaysRemaining days="1" />` render?

```
function DaysRemaining(props) {
   if (props.days === 0) {
      return <p>No days remaining!</p>;
   }
   else if (props.days === 1) {
      return <p>One day remains.</p>;
   }
   else {
      return <p>{props.days} days remain.</p>;
   }
}
```

- **A.** One day remains.
- **B.** 1 days remain.  (correct)
- **C.** No days remaining!
- **D.** days remain.

**Answer:** B. 1 days remain.

**Explanation:** In quotes, `days` is the string "1", and `"1" === 1` is false. The else branch prints the string: "1 days remain."

**Why not the others:**
- A: That needs the number: days={1}.
- C: "1" is neither 0 nor equal to 0.
- D: The prop is not missing: it holds "1", which renders.

*Source: book activity 5.10.2*

##### W5-N14

*fill · Generated: which file*

**Question:** App renders a Review, and Review renders a Rating with `stars={props.rating}`. Each component is in its own module: `Rating.js`, `Review.js`, `App.js`.

**Parts and answers:**
- Show star images instead of "3/4 stars": edit: **Rating  (choices: Rating, Review, App)**
- Modules with an export statement: **All three  (choices: Rating.js only, Rating.js and Review.js only, All three)**
- Modules with an import statement: **App.js and Review.js only  (choices: Rating.js only, App.js and Review.js only, All three)**

**Explanation:** Rating draws the stars. Every module exports its component; Rating uses no other component, so only Review (imports Rating) and App (imports Review) import.

*Source: book activities 5.7.6 and 5.7.7*

#### 5.3 Events and state (book questions)

##### W5-N12

*multi · key question (Pass the handler, do not call it: onClick={f} or onClick={() => f(x)}.) · Generated: select all (zero, one or more)*

**Question:** `helloClick()` takes no parameters and shows an alert. Which buttons show the alert **only when clicked**? Select all that apply.

- **A.** `<button onClick={helloClick}>`  (correct)
- **B.** `<button onClick={helloClick()}>`
- **C.** `<button onClick={() => helloClick()}>`  (correct)
- **D.** `<button onclick={helloClick}>`
- **E.** `<button onClick="helloClick()">`

**Answer:** A. `<button onClick={helloClick}>`, C. `<button onClick={() => helloClick()}>`

**Explanation:** React needs a function in camelCase `onClick`: the function itself, or an arrow that calls it. `helloClick()` runs during the render; lowercase `onclick` is ignored with a warning; a string is not a function, and React reports an error.

*Source: book activity 5.8.5*

##### W5-N15

*mcq · Generated: output prediction*

**Question:** Greeting is rendered as `<Greeting name="Maria" />`. The user clicks Say Hey twice. What does the paragraph show?

```
function Greeting(props) {
   let greeting = "Hi!";
   return (
      <div>
         <p>{greeting}</p>
         <button onClick={() => greeting = `Hey, ${props.name}!`}>
            Say Hey
         </button>
      </div>
   );
}
```

- **A.** Hey, Maria!
- **B.** Hey, Maria! after the second click only
- **C.** Hi!  (correct)
- **D.** Nothing: the paragraph empties

**Answer:** C. Hi!

**Explanation:** The click assigns a plain variable. Nothing asks React to render again, so the paragraph keeps showing "Hi!".

**Why not the others:**
- A: That needs a state setter: setGreeting(...).
- B: Clicking again only reassigns the same variable; still no render.
- D: The DOM is not touched at all.

*Source: book activity 5.9.2*

##### W5-N16

*fill · key question (A setter schedules a render; the variable keeps its old value until then, and updaters chain.) · Generated: state trace*

**Question:** `count` starts at 0. The user clicks the button once.

```
const [count, setCount] = useState(0);
function addThree() {
   setCount(count + 1);
   setCount(count + 1);
   setCount(count + 1);
   console.log(count);
}
// <p>{count}</p>  <button onClick={addThree}>
```

**Parts and answers:**
- Logged value: **0  (choices: 0, 1, 3, undefined)**
- Screen after the click: **1  (choices: 0, 1, 3, 2)**
- Screen if each call were `setCount(prev => prev + 1)`: **3  (choices: 1, 3, 0, 2)**

**Explanation:** All three calls use the same `count`, 0, so each asks for 1: the screen shows 1. The log runs before the re-render and prints 0. Updaters receive the latest value: 0 to 1 to 2 to 3.

*Source: book activity 5.9.3 (beyond book: stale value)*

##### W5-N17

*mcq · Generated: near-miss syntax*

**Question:** `movie` is `{ title: "Inception", rating: "PG-13", releaseYear: 2010 }`. Which call changes the rating to "PG" and the year to 1982 but keeps the title?

- **A.** `setMovie({ rating: "PG", releaseYear: 1982 })`
- **B.** `setMovie(prev => ({ rating: "PG", releaseYear: 1982, ...prev }))`
- **C.** `setMovie(prev => ({ ...prev, title: "Tron" }))`
- **D.** `setMovie(prev => ({ ...prev, rating: "PG", releaseYear: 1982 }))`  (correct)

**Answer:** D. `setMovie(prev => ({ ...prev, rating: "PG", releaseYear: 1982 }))`

**Explanation:** Spread the old object first, then override: later properties win.

**Why not the others:**
- A: The setter replaces the object, so the title is lost.
- B: The spread comes last, so the old rating and year overwrite the new ones: nothing changes.
- C: This changes the title and keeps the rest, the opposite of what is asked.

*Source: book activity 5.9.5*

##### W5-N18

*multi · Generated: select all (zero, one or more)*

**Question:** Which elements render **only** the "Account Information" heading? Select all that apply.

```
function Account(props) {
   return (
      <>
         <h1>Account Information</h1>
         { props.balance > 0 &&
            <p>You owe ${props.balance}.</p>
         }
      </>
   );
}
```

- **A.** `<Account balance={0} />`  (correct)
- **B.** `<Account />`  (correct)
- **C.** `<Account balance={10.55} />`
- **D.** `<Account balance="0" />`  (correct)
- **E.** `<Account balance={-5} />`  (correct)

**Answer:** A. `<Account balance={0} />`, B. `<Account />`, D. `<Account balance="0" />`, E. `<Account balance={-5} />`

**Explanation:** The paragraph renders only when `balance > 0` is true. 0, undefined (missing), "0" (converted to 0) and -5 all give false, and false renders nothing. Only 10.55 shows "You owe $10.55."

*Source: book activity 5.10.5*

##### W5-N19

*mcq · key question (cond && jsx renders nothing for false but renders 0 for 0.) · Generated: output prediction*

**Question:** What does `<Cart count={0} />` render inside the div?

```
function Cart(props) {
   return <div>{props.count && <p>You have items.</p>}</div>;
}
```

- **A.** The digit 0  (correct)
- **B.** Nothing
- **C.** You have items.
- **D.** false

**Answer:** A. The digit 0

**Explanation:** `0 && x` evaluates to 0. React renders false, null and undefined as nothing, but a number is shown.

**Why not the others:**
- B: That is what happens for false; 0 is a number, and numbers render.
- C: 0 is falsy, so the paragraph is skipped.
- D: The expression is 0, not false, and React never prints the word false.

*Source: book activity 5.10.5 (beyond book: 0 && renders 0)*

##### W5-W1

*written · Generated: code repair*

**Question:** Clicking Change Title shows "Titanic, , " instead of "Titanic, PG-13, 2010". Fix `changeTitle`.

```
const [movie, setMovie] = useState({
   title: "Inception", rating: "PG-13", releaseYear: 2010
});
function changeTitle() {
   setMovie({ title: "Titanic" });
}
```

**Model answer points:**
- The new object copies the old properties with the spread operator (...prevState or ...movie)
- title: "Titanic" comes after the spread, so it overrides the old title
- The object is passed to setMovie (directly or returned from an updater, with parentheses around the object literal)

**Model answer:** ```
function changeTitle() {
   setMovie(prevState => ({
      ...prevState, title: "Titanic"
   }));
}
```

**Explanation:** A state setter replaces the whole object, so the old rating and year must be copied into the new one.

*Source: book activity 5.9.5*

#### 5.4 Forms (book questions)

##### W5-N20

*fill · Generated: state trace*

**Question:** The form keeps all inputs in one object with `setInputs(values => ({...values, [name]: value}))` and `useState({})`. Its alert is ``Username: ${inputs.username}\nEmail: ${inputs.email}``.

**Parts and answers:**
- `inputs` when the form first loads: **{}  (choices: null, {}, { username: "", email: "" })**
- After typing `snoopy` as the username only: **{ username: "snoopy" }  (choices: { username: "snoopy" }, { username: "snoopy", email: "" }, {})**
- The alert's second line then: **Email: undefined  (choices: Email:, Email: undefined, Email: null)**

**Explanation:** Each change adds or replaces one key, so only username exists. A missing key reads as undefined, and a template literal writes it as the word undefined.

*Source: book activity 5.12.5 and figure 5.12.2*

##### W5-N21

*mcq · key question (Controlled input = value from state + onChange that sets it.) · Generated: near-miss*

**Question:** A controlled input has `value={username}` and `onChange={(e) => setUsername(e.target.value)}`. A developer deletes the `onChange` attribute and keeps `value`. What happens when the user types?

- **A.** The text appears, but the state stays ""
- **B.** The input becomes uncontrolled and works as before
- **C.** Nothing appears: the box ignores typing  (correct)
- **D.** React throws an error and the form stops rendering

**Answer:** C. Nothing appears: the box ignores typing

**Explanation:** The box always shows `username`, and nothing changes `username` any more: the field is read-only. React warns about a value without onChange.

**Why not the others:**
- A: A controlled input shows only the state, so the typed text cannot appear.
- B: Removing value, not onChange, makes it uncontrolled.
- D: React only logs a warning in the console; the form keeps rendering and the box is read-only.

*Source: book activity 5.12.4*

#### 5.5 Fetching data (book questions)

##### W5-N22

*order · Generated: ordering*

**Question:** App calls `useState([{ high: 0 }])` and has `useEffect(() => { ... fetchForecast(); }, [])`. Put what happens in order.

**Correct order:**
1. App renders "Day 1 high is 0."
2. The effect function runs and calls fetchForecast()
3. fetch sends the request and fetchForecast waits
4. response.json() turns the body into an object
5. setForecast(result.forecast) stores the five days
6. App renders "Day 1 high is 82."

**Explanation:** An effect runs after the render. The fetch and json() are awaited in order, and only the setter causes the second render.

*Source: book activity 5.17.4*

##### W5-N23

*mcq · Generated: edge case*

**Question:** The URL has a typo and the server answers 404. What happens?

```
async function fetchForecast() {
   const response = await fetch(url);
   if (response.ok) {
      const result = await response.json();
      console.log("Day 1 high is " + result.forecast[0].high);
   }
}
fetchForecast();
```

- **A.** fetch throws, and an uncaught error appears
- **B.** Nothing is logged and no error appears  (correct)
- **C.** "Day 1 high is undefined" is logged
- **D.** response.json() throws a SyntaxError

**Answer:** B. Nothing is logged and no error appears

**Explanation:** fetch resolves for any HTTP reply, 404 included; only a network failure rejects. `response.ok` is false, so the if block is skipped.

**Why not the others:**
- A: A 404 is a reply, so the promise resolves.
- C: The if block never runs, so nothing is logged.
- D: json() is inside the skipped if block, so it is never called.

*Source: book activity 5.17.2 (beyond book: 404 does not throw)*

##### W5-N24

*multi · key question (Effects run after the render; the dependency array decides when they run again.) · Generated: select all (zero, one or more)*

**Question:** App has `const [zip, setZip] = useState("90210")`, a form whose submit handler calls `setZip(event.target.zip.value)`, and `useEffect(() => { ... }, [zip])`. The forecast for 90210 is showing. Which actions make the effect run again? Select all that apply.

- **A.** Typing 10001 without clicking Submit
- **B.** Typing 10001 and clicking Submit  (correct)
- **C.** Clicking Submit with 90210 typed in the box
- **D.** Clicking Submit with the box empty  (correct)
- **E.** Clicking a forecast list item

**Answer:** B. Typing 10001 and clicking Submit, D. Clicking Submit with the box empty

**Explanation:** The effect runs again only when `zip` gets a different value. Typing changes no state; submitting 90210 sets the same value (no render); submitting an empty box sets zip to "", a change.

*Source: book activity 5.17.5*

##### W5-N25

*mcq · Generated: booklet screen*

**Question:** In the finished forecast app, the forecast for 90210 is showing. The user clears the ZIP box and clicks Submit. The API answers `{ "success": false, "error": "Invalid ZIP code." }`. What does the app show when it is done?

- **A.** The heading for 90210, the error, and the old forecast
- **B.** The heading for 90210 and the old forecast only
- **C.** The heading with no ZIP, "Loading..." and no forecast
- **D.** The heading with no ZIP, the error, and no forecast  (correct)

**Answer:** D. The heading with no ZIP, the error, and no forecast

**Explanation:** `zip` becomes "", so the heading shows no ZIP. The effect clears the list with `setForecast([])`, sets the error from `result.error`, and sets isLoading back to false.

**Why not the others:**
- A: The heading shows the zip state, which is now empty, and the old list was cleared.
- B: The submit did change zip, so the effect ran and cleared the list.
- C: "Loading..." shows only while isLoading is true; the effect sets it false at the end.

*Source: book activity 5.17.6*

##### W5-W2

*written · Generated: code repair*

**Question:** This App keeps sending requests to the weather API. Change it so it fetches only once, after the first render.

```
useEffect(() => {
   async function fetchForecast() {
      const response = await fetch(url);
      if (response.ok) {
         const result = await response.json();
         setForecast(result.forecast);
      }
   }
   fetchForecast();
});
```

**Model answer points:**
- Add an empty dependency array [] as useEffect's second argument
- Explain: without it the effect runs after every render, and setForecast causes a new render each time

**Model answer:** ```
useEffect(() => {
   async function fetchForecast() { ... }
   fetchForecast();
}, []);
```

**Explanation:** With no dependency array, every render runs the effect, whose setter renders again. `[]` means: run once, after the first render.

*Source: book activity 5.17.4*
