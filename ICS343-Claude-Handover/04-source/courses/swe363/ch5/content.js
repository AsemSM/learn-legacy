/* SWE 363 Chapter 5: React. Slides and LESSON. Spine: ch5/STORY.md (the Five Day Weather Forecast app).
   Slide ids are stable; never rename them. Panels and models live in widgets.js. */
var LESSON={name:"React",
  sections:['Start','Data from another server','React building blocks','Events and state','Forms','Fetching data','Mixed review'],
  keyPoints:[
   'A third-party web API is a URL with parameters in the query string; the API key goes in every request, and from the browser anyone can see it.',
   'JSON is strict text: names in double quotes, no trailing comma. <code>JSON.parse</code> turns text into a value, <code>JSON.stringify</code> turns a value into text and drops <code>undefined</code> and functions.',
   'JSX is JavaScript: <code>{expression}</code>, <code>className</code>, every tag closed, one parent element (or a fragment).',
   'Props flow down from parent to child and are read-only; <code>"3"</code> in quotes is a string, <code>{3}</code> is a number.',
   'Pass a handler, do not call it: <code>onClick={f}</code> or <code>onClick={() => f(x)}</code>.',
   'Only a state setter re-renders. The variable keeps its old value until the next render, and an object setter replaces the whole object, so spread the old one in.',
   '<code>cond &amp;&amp; &lt;p&gt;</code> renders nothing for <code>false</code> but prints <code>0</code> for 0. A controlled input takes <code>value</code> from state and an <code>onChange</code> that sets it.',
   'An effect runs after the render. No array: after every render; <code>[]</code>: once; <code>[zip]</code>: again only when zip changes.'],
  reading:'Web Engineering and Development textbook, Chapter 5 (web APIs, JSON and React)'};

/* ---------- three parts (journey and recaps) ---------- */
var ch5_PARTS=[
 {n:'The data',r:'A URL with a key goes out; JSON text comes back and is parsed into an object.',ex:'82 arrives as text'},
 {n:'The screen',r:'Components describe the screen from props and state; a setter re-renders.',ex:'"Hi!" that never changed'},
 {n:'Together',r:'An effect fetches after the render; the setter puts the data on screen.',ex:'a page that fetched forever'}];
function ch5_parts(lit){return '<div class="ch5-acts" role="list">'+ch5_PARTS.map(function(p,k){
  var c=lit==null?'':k===lit?' lit':k>lit?' dim':'';
  return '<div class="ch5-act'+c+'" role="listitem"><b>Part '+'ABC'[k]+'</b><span class="ch5-an">'+p.n+'</span>'+p.r+'<span class="ch5-ex">The trap: '+p.ex+'</span></div>'}).join('')+'</div>'}
function ch5_pesc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function ch5_pre(lines){return '<pre class="code">'+ch5_pesc(lines.join('\n'))+'</pre>'}
function ch5_recap(k,items){return ch5_parts(k)+'<div class="ch5-recap"><ol>'+items.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ol></div>'}

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 363 · Chapter 5',h:'React: live data on a screen that keeps up',hero:true,
 idea:'<p><b>The question this chapter answers:</b> how does a web page get live data from someone else\'s server, and keep the screen in step with that data as the user clicks and types?</p>'+
  '<p><b>The example.</b> A Five Day Weather Forecast page. You do not own any weather data; a weather API does. You will call it, read its JSON reply, and build the page in React so that a new ZIP code, a slow network or a bad reply all show up correctly.</p>'+
  '<p><b>After this chapter you can</b> read a small React app and predict exactly what it shows: after the first render, after a click, after typing, and after the data arrives.</p>'},

{id:'opener',s:0,t:'The problem',h:'Where did 82 come from?',
 idea:'<p>Here is the finished app. It shows a five day forecast for ZIP 90210, and the first day\'s high is 82.</p>'+
  '<p>Two questions hide in that number. First, the page did not contain 82: it asked another server, which answered with text. How did the page ask, and how did it read the answer? Second, the screen first said "Loading..." and changed by itself once the data arrived. Who changed it?</p>'+
  '<p>Type another ZIP and press Submit, or submit it empty, and watch the screen change again. By the end of the chapter you will be able to read every line of this app.</p>',
 b:'<div id="ch5-opener"></div>',after:'ch5_opener',
 key:'The page asks another server for data, gets text back, and React redraws the screen when that data lands in state.'},

{id:'journey',s:0,t:'The plan',h:'The route of a number',
 idea:'<p>The number 82 makes three stops. It starts in a weather API on someone else\'s server, travels to the browser as JSON text, and ends up on a React screen.</p>'+
  '<p><b>Part A</b> covers the first two stops: calling a third-party API and reading JSON. <b>Part B</b> builds screens in React: JSX, components, props, events, state and forms. <b>Part C</b> joins them: fetching inside a component so the screen updates when the data arrives.</p>'+
  '<p>Each part ends with a short recap. Before reading it, say the part\'s rule in your own words.</p>',
 b:'<div id="ch5-route"></div>'+ch5_parts(null),after:'ch5_route',
 key:'API to JSON to React screen: Part A is the data, Part B the screen, Part C the two together.'},

/* ===================== 1 Data from another server ===================== */
{id:'third-party',s:1,t:'Data from another server',h:'Someone else\'s data',
 idea:'<p>Many organizations publish their data through a <b>web API</b>: maps, photos, weather. To your app, such an API is a <b>third party</b>. Your web application is the first party, the user is the second, and the weather company is neither.</p>'+
  '<p>Most third-party APIs are <b>RESTful</b>: you call a URL whose parameters say what you want, and the reply is data in JSON or XML.</p>'+
  '<p>Either your web server or the user\'s browser can make that call. This chapter calls from the browser, with JavaScript. Neither path is simply "faster": it depends on where the data is needed.</p>',
 b:'<div id="ch5-paths"></div>',after:'ch5_paths',
 key:'Third party = neither your app (first) nor the user (second). RESTful APIs: URL in, JSON or XML out.'},

{id:'api-key',s:1,t:'Data from another server',h:'The API key',
 idea:'<p>Before OpenWeatherMap answers, it wants to know who is asking. A developer registers and gets an <b>API key</b>, and the key travels in <b>every</b> request as <code>appid</code>.</p>'+
  '<p>The key does three jobs: it identifies the application, it lets the provider limit requests per time period or charge for extra ones, and it comes with rules the developer accepted about using the data.</p>'+
  '<p>One catch: when the browser sends the request, the key is right there in the URL. Anyone who opens the browser\'s network tools can read it, so a browser key cannot be kept secret.</p>',
 b:'<div id="ch5-url"></div>',after:'ch5_urlfig',
 key:'The key identifies the caller, enables rate limits and fees, comes with data rules, and goes in every request; from the browser it is visible.'},

{id:'rest-call',s:1,t:'Data from another server',h:'One request, one JSON reply',
 idea:'<p>Pick a request and look at the reply. With a real key, the API answers with one JSON object: the city\'s location, a <code>weather</code> array with the description, a <code>main</code> object with <code>temp</code> and <code>humidity</code>, a <code>wind</code> object with <code>speed</code>, and the city <code>name</code>.</p>'+
  '<p>With the placeholder key <code>APIKEY</code>, the reply is not a blank page: it is a JSON error message with status 401. Switching <code>units</code> to <code>metric</code> changes the numbers to Celsius; the endpoint stays the same.</p>'+
  '<p>Find the humidity and the wind speed in the first reply. You will read these paths from code in a moment.</p>',
 b:'<div id="ch5-owm"></div>',after:'ch5_owm',
 key:'Same endpoint, different query string. A bad key gives a JSON error, not an empty page; units=metric gives Celsius.'},

{id:'check-api',s:1,t:'Check · Web APIs',h:'True about API keys',
 q:'A page calls a weather API from the browser with its key in the query string. Which statement is true?',
 o:['The key is hidden from users because it travels in an HTTP request','The key must be sent again in every request','The key is needed only for the first request of a session','Sending the request with POST instead of GET would hide the key from users'],a:1,
 why:'The API checks the key on every request, so every URL carries <code>appid</code>.',
 miss:{0:{why:'That assumes an HTTP request is hidden from the user. Every URL the page requests shows in the browser\'s network tools.',tag:'request-hidden'},2:{why:'That treats the API like a login that remembers you. A web API keeps no memory of earlier requests.',tag:'api-remembers-caller'},3:{why:'That believes POST hides data. A request body is as visible in the network tools as a URL.',tag:'post-hides-data'}},
 whyNot:{0:'The URL, key included, is visible in the browser\'s network tools.',2:'The API does not remember callers between requests: each one carries the key.',3:'A POST body is just as visible in the network tools as a URL; the method does not hide anything.'},
 hint:'Does the API remember you between two requests?',src:'book activity 5.3.1'},

{id:'json-values',s:1,t:'Data from another server',h:'JSON\'s six kinds of value',
 idea:'<p>The reply arrives as <b>text</b>. JSON (JavaScript Object Notation) is the format of that text: plain enough for a person to debug, strict enough for a computer to parse fast.</p>'+
  '<p>It has six value types: a <b>string</b> in double quotes, a <b>number</b>, an <b>object</b> (unordered name/value pairs in braces, every name a double-quoted string), an <b>array</b> (an ordered list in brackets), <b>true</b>/<b>false</b>, and <b>null</b>. Objects and arrays nest to any depth.</p>'+
  '<p>Read the paths in the model. Note the difference between <code>known_associates</code> (an empty array), <code>notes</code> (null, but present) and <code>age</code> (not there at all).</p>',
 b:'<div id="ch5-jx"></div>',after:'ch5_jx',
 key:'string, number, object, array, true/false, null. Object names are double-quoted; arrays keep order; an empty array and null are real values.'},

{id:'json-strict',s:1,t:'Data from another server',h:'Strict on purpose',
 idea:'<p>JSON looks like a JavaScript object literal, but it is stricter, and the parser refuses anything outside the rules.</p>'+
  '<p>The most common mistake when building JSON by hand is a <b>trailing comma</b>: <code>[0, 1, 2,]</code> fails. Single quotes fail. A name without quotes fails, even though JavaScript code allows it.</p>'+
  '<p>A JSON text does not have to be an object: <code>\'5\'</code> parses to the number 5 and <code>\'null\'</code> to null. An empty string is not JSON at all.</p>'+
  '<p>A good habit: in JavaScript source, wrap JSON in single quotes, <code>\'{"name":"Bob"}\'</code>, so the double quotes inside need no backslashes.</p>',
 b:'<div id="ch5-strict"></div>',after:'ch5_strict',
 key:'Double-quoted names and strings, no trailing comma; anything else throws a SyntaxError.'},

{id:'json-parse',s:1,t:'Data from another server',h:'parse in, stringify out',
 idea:'<p>JavaScript\'s built-in <code>JSON</code> object has two methods, one for each direction.</p>'+
  '<p><code>JSON.parse(text)</code> turns JSON text into a JavaScript value. You use it on data you <b>receive</b>. <code>JSON.stringify(value)</code> turns a value into JSON text. You use it on data you <b>send</b>.</p>'+
  '<p>Follow James through his birthday: the string is parsed into an object, the object\'s <code>age</code> goes from 35 to 36, and the object is turned back into a string. Edit the code: what does <code>JSON.parse(\'[1,7,19]\')</code> give you?</p>',
 b:'<div id="ch5-bond"></div>',after:'ch5_bond',
 key:'parse: text to value (received data). stringify: value to text (data to send).'},

{id:'json-drops',s:1,t:'Data from another server',h:'What stringify leaves out',
 idea:'<p><code>stringify</code> first looks for a <code>toJSON()</code> method; a Date has one, so a Date becomes an ISO string like <code>"2001-01-01T00:00:00.000Z"</code>. Otherwise it writes every enumerable property that is not a function.</p>'+
  '<p>So some values cannot make the trip. A property holding <code>undefined</code> or a function simply disappears from an object; in an array, the same values become <code>null</code> so the positions stay. <code>NaN</code> becomes <code>null</code>.</p>'+
  '<p>And the trip is one way for dates: parsed back, <code>placed</code> is a string, not a Date.</p>',
 b:'<div id="ch5-drops"></div>',after:'ch5_drops',
 ex:'<p>Beyond the textbook: the dropped properties and the <code>null</code> in arrays are standard JavaScript behaviour, checked by running.</p>',
 key:'Dates go out as ISO strings and come back as strings; undefined and functions vanish from objects and become null in arrays.'},

{id:'json-options',s:1,t:'Data from another server',h:'Reviver, replacer, spacer',
 idea:'<p>Both methods take optional extra arguments.</p>'+
  '<p><code>JSON.parse(text, reviver)</code>: the <b>reviver</b> function sees every name and value and may return a different value. That is how a date string becomes a Date again.</p>'+
  '<p><code>JSON.stringify(value, replacer, spacer)</code>: a <b>replacer</b> function changes values on the way out; a replacer <b>array</b> keeps only the listed names, so <code>["a", "c"]</code> gives <code>{"a":"one","c":"three"}</code>. A <b>spacer</b> such as <code>"  "</code> adds newlines and indentation, with a space after each colon and no trailing comma.</p>',
 b:'<div id="ch5-opts"></div>',after:'ch5_opts',
 key:'Reviver belongs to parse; replacer and spacer belong to stringify.'},

{id:'check-json',s:1,t:'Check · JSON',h:'One stringify call',
 q:'What does this print?<pre class="code">console.log(JSON.stringify({a: 1, b: undefined, c: [undefined]}));</pre>',
 o:['<code>{"a":1,"b":null,"c":[null]}</code>','<code>{"a":1,"b":undefined,"c":[undefined]}</code>','<code>{"a":1,"c":[]}</code>','<code>{"a":1,"c":[null]}</code>'],a:3,
 why:'In an object, a property holding <code>undefined</code> is skipped. In an array, <code>undefined</code> becomes <code>null</code> so the array keeps its length.',
 miss:{0:{why:'That turns every undefined into null, in objects and arrays alike.',tag:'json-undefined-null'},1:{why:'That treats undefined as a JSON value. JSON has no undefined.',tag:'json-has-undefined'},2:{why:'That drops undefined everywhere, from arrays as well as objects.',tag:'json-drops-array-slots'}},
 whyNot:{0:'Only array slots become null; an object property with undefined is dropped.',1:'undefined is not a JSON value, so it is never written.',2:'The array keeps its slot: it becomes null, not empty.'},
 hint:'Treat the object and the array separately.',src:'book activity 5.4.4 (stringify rules, beyond book)'},

{id:'cors',s:1,t:'Data from another server',h:'Asking across origins',
 idea:'<p>A script from <code>mywebsite.com</code> asking <code>api.openweathermap.org</code> for data makes a <b>cross-origin</b> request: the script\'s domain and the URL\'s domain differ. Browsers guard such replies.</p>'+
  '<p><b>CORS</b> (Cross-Origin Resource Sharing) is the standard fix. The browser adds an <code>Origin</code> header to the request. If the API agrees, its reply carries <code>Access-Control-Allow-Origin</code> with that same origin or <code>*</code> (any origin). Without a matching header, the browser keeps the reply from the script.</p>'+
  '<p>CORS allows GET, POST, PUT and DELETE. The older trick, <b>JSONP</b>, injects a <code>&lt;script&gt;</code> element (scripts have no cross-origin limit) and can only GET.</p>',
 b:'<div id="ch5-cors"></div>',after:'ch5_cors',
 key:'Browser sends Origin; the API answers Access-Control-Allow-Origin (the origin or *). No header: blocked. JSONP: GET only.'},

{id:'xhr',s:1,t:'Data from another server',h:'The first weather page',
 idea:'<p>OpenWeatherMap allows every origin, so a page can call it with the browser\'s <code>XMLHttpRequest</code> object. <code>getWeather</code> builds the URL, registers a handler for the <code>load</code> event, asks for a JSON response and sends the request.</p>'+
  '<p>The handler runs later, when the reply arrives. Inside it, <code>this</code> is the request: <code>this.status</code> is the HTTP status and <code>this.response</code> the parsed object.</p>'+
  '<p>Step through it and predict each line first. Then answer: which variable would you edit to get Celsius, and what does <code>getWeather("test")</code> show?</p>',
 b:'<div id="ch5-xhr"></div>',after:'ch5_xhr',
 key:'Build the URL, register the load handler, send; the handler checks this.status === 200 and reads this.response.'},

{id:'recap-a',s:1,t:'Data from another server',h:'Recap A: the data',
 idea:'<p><b>Before reading the list, say Part A in your own words:</b> how does 82 leave the weather server, and what turns it into something JavaScript can read?</p>',
 b:ch5_recap(0,['A third-party API is a URL: endpoint plus query string (<code>zip</code>, <code>units</code>, <code>appid</code>). The key goes in every request.','The reply is JSON text: six value types, double-quoted names, no trailing comma.','<code>JSON.parse</code> on what you receive, <code>JSON.stringify</code> on what you send; reviver for parse, replacer and spacer for stringify.','Cross-origin: the browser sends <code>Origin</code>, the API must answer <code>Access-Control-Allow-Origin</code>.','XMLHttpRequest: send now, handle the reply in the <code>load</code> handler.']),
 key:'URL in, JSON text out, parse it, and the API must allow your origin.'},

/* ===================== 2 React building blocks ===================== */
{id:'react-root',s:2,t:'React building blocks',h:'Describe the screen, do not edit it',
 idea:'<p>The XMLHttpRequest page found an element and rewrote its <code>innerHTML</code>. With one number that works; with a page full of changing parts, every change means finding nodes by hand.</p>'+
  '<p><b>React</b> turns this around: you describe what the screen should look like for the current data, and React works out the DOM changes. <code>ReactDOM.createRoot(element)</code> takes a DOM element, usually <code>&lt;div id="root"&gt;</code>, and <code>root.render(...)</code> takes a React element and fills the root. React first changes its <b>virtual DOM</b>, an in-memory copy, then updates the browser\'s DOM to match.</p>'+
  '<p>In a plain HTML page, the script needs <code>type="text/babel"</code> so Babel can convert it first.</p>',
 b:ch5_pre(['<div id="root"></div>','<script type="text/babel">','   const root = ReactDOM.createRoot(document.getElementById("root"));','   root.render(<h1>Hello React!</h1>);','<\/script>'])+'<div id="ch5-vdom"></div>',after:'ch5_vdom',
 key:'createRoot takes a DOM element (not a string), render takes a React element (not a string); the virtual DOM changes first.'},

{id:'react-project',s:2,t:'React building blocks',h:'A real project',
 idea:'<p>A real React app is a project built by a tool such as Parcel: <code>npm start</code> runs <code>parcel src/index.html</code>, which bundles the files and serves the page.</p>'+
  '<p>Each file has one job. <code>src/index.html</code> holds the empty <code>&lt;div id="root"&gt;</code>. <code>src/index.js</code> is the entry point: it imports React and App, creates the root and renders <code>&lt;App /&gt;</code> inside <code>React.StrictMode</code>, which adds extra checks and warnings during development. <code>src/App.js</code> is the component. <code>src/App.css</code> holds the styles, such as the body\'s font.</p>'+
  '<p>Open each file. Change <code>&lt;App /&gt;</code> to <code>&lt;App&gt;</code> and the page shows an error, not a blank page.</p>',
 b:'<div id="ch5-project"></div>',after:'ch5_project',
 key:'index.html: the root div; index.js: createRoot and render; App.js: the component; App.css: the styles.'},

{id:'jsx-js',s:2,t:'React building blocks',h:'JSX is JavaScript',
 idea:'<p>The HTML-looking lines in React code are <b>JSX</b>, an XML-like extension of JavaScript. Browsers cannot run JSX, so a tool called <b>Babel</b> <b>transpiles</b> it into plain JavaScript first.</p>'+
  '<p>A transpiler turns code into another high-level language; a compiler usually produces machine code. Each tag becomes a call to <code>React.createElement</code> with the tag name, an object of attributes, and the children.</p>'+
  '<p>This is why JSX follows JavaScript\'s rules, and the next slide is full of them.</p>',
 b:'<div id="ch5-jsx"></div>',after:'ch5_jsxfig',
 key:'Babel transpiles JSX into React.createElement calls; a transpiler targets a high-level language.'},

{id:'jsx-rules',s:2,t:'React building blocks',h:'The rules of JSX',
 idea:'<p>Every rule follows from "JSX is JavaScript". Braces hold any JavaScript expression: <code>&lt;p&gt;Hello {name}&lt;/p&gt;</code>. An attribute value is in quotes or in braces: <code>href="http://youtube.com/"</code> or <code>href={url}</code>; <code>href="{url}"</code> is just the text {url}.</p>'+
  '<p><code>class</code> is a JavaScript keyword, so JSX uses <code>className</code> (and <code>htmlFor</code> for <code>for</code>). Every tag closes: <code>&lt;img src={srcUrl} alt={altText} /&gt;</code> and <code>&lt;br /&gt;</code>.</p>'+
  '<p>An expression returns one element, so several elements need one parent, or a <b>fragment</b> <code>&lt;&gt;...&lt;/&gt;</code>, which leaves no node in the DOM. Multi-line JSX goes in parentheses. Try the versions.</p>',
 b:'<div id="ch5-rules"></div>',after:'ch5_rules',
 key:'{expr} for values, quotes or braces for attributes, className, every tag closed, one parent or a fragment.'},

{id:'check-jsx',s:2,t:'Check · JSX',h:'A fragment inside a list',
 q:'What DOM does <code>App</code> render?<pre class="code">function App() {\n   const groceryList = (\n      &lt;&gt;\n         &lt;li&gt;Bananas&lt;/li&gt;\n         &lt;li&gt;Corn&lt;/li&gt;\n      &lt;/&gt;\n   );\n   return &lt;ol&gt;{groceryList}&lt;/ol&gt;;\n}</pre>',
 o:['<code>&lt;ol&gt;</code> holding a <code>&lt;div&gt;</code> that holds the two <code>&lt;li&gt;</code>','<code>&lt;ol&gt;</code> holding the two <code>&lt;li&gt;</code> directly','An error: a fragment cannot be stored in a variable','<code>&lt;ol&gt;</code> holding <code>&lt;&gt;</code> tags around the two <code>&lt;li&gt;</code>'],a:1,
 why:'A fragment groups elements for JSX but leaves nothing behind in the DOM, so the list items land straight inside the <code>&lt;ol&gt;</code>.',
 miss:{0:{why:'That treats a fragment as shorthand for a div wrapper.',tag:'fragment-is-div'},2:{why:'That treats a fragment as special syntax that must sit straight in a return. JSX, fragments included, is a value you can store.',tag:'jsx-not-a-value'},3:{why:'That expects the &lt;&gt; tags to appear in the page. They exist only in the JSX source.',tag:'fragment-in-dom'}},
 whyNot:{0:'A fragment is not a div; it creates no element.',2:'A JSX expression, fragment included, is a value like any other and can be stored.',3:'Fragments are ignored when React builds DOM nodes.'},
 hint:'What does a fragment turn into in the DOM?',src:'book activity 5.6.6'},

{id:'components',s:2,t:'React building blocks',h:'Components',
 idea:'<p>A whole page in one JSX expression would be as messy as the DOM code it replaced. So React apps are built from <b>components</b>, each responsible for one part of the screen.</p>'+
  '<p>A <b>function component</b> is a function that returns a React element. A <b>class component</b> extends <code>React.Component</code> and returns the element from its <code>render()</code> method. Both give the same result; the function is shorter, and this course uses functions. A file that holds only <code>function App()</code> has no class component.</p>'+
  '<p>Component names start with a capital letter. That is not just style: switch to the lowercase version and see what React does with <code>&lt;greeting /&gt;</code>.</p>',
 b:'<div id="ch5-comp"></div>',after:'ch5_comp',
 key:'Function component: returns an element. Class component: extends React.Component, render(). Names are capitalised.'},

{id:'props',s:2,t:'React building blocks',h:'Props flow down',
 idea:'<p>A component gets its data from its parent through <b>props</b>. The attributes on the tag become one object: <code>&lt;Greeting name="Li" /&gt;</code> gives <code>props = { name: "Li" }</code>, and the function receives it as its parameter. A class reads <code>this.props</code>.</p>'+
  '<p>Quotes give a string and braces give any other value: <code>rating="3"</code> is the string "3", <code>rating={3}</code> the number 3. That difference matters the moment you compare with <code>===</code>.</p>'+
  '<p>A missing attribute is simply <code>undefined</code>. And props belong to the parent: a component reads them and never changes them. Try all three versions.</p>',
 b:'<div id="ch5-props"></div>',after:'ch5_props',
 key:'Attributes become one props object; "3" is a string, {3} a number; a missing prop is undefined; props are read-only.'},

{id:'composition',s:2,t:'React building blocks',h:'Building from parts',
 idea:'<p>Components nest. <code>App</code> renders a <code>Review</code>, and <code>Review</code> renders a <code>Rating</code>, passing part of its own props down: <span data-wl="line:Review.js:9"><code>stars={props.rating}</code></span>.</p>'+
  '<p>Each component lives in its own <b>module</b>, a file named after it. The file ends with <code>export default Rating;</code>, and a file that needs it writes <span data-wl="line:Review.js:1"><code>import Rating from "./Rating.js";</code></span> with the <code>./</code> and the quotes. Here all three files export, and only Review and App import.</p>'+
  '<p>To show star pictures instead of "3/4 stars", you would change only Rating; Review and App are untouched.</p>',
 b:'<div id="ch5-review"></div>',after:'ch5_review',
 ex:'<div class="ch5-tree">App\n└ Review  (username, rating, text)\n   └ Rating  (stars)</div>',
 key:'Parents pass props to children; one component per file, export default, import X from "./X.js".'},

{id:'check-modules',s:2,t:'Check · Components',h:'Importing a component',
 q:'A new component <code>Comment</code> is saved as <code>Comment.js</code> in the same folder as <code>App.js</code>. Which line imports it into <code>App.js</code>?',
 o:['<code>import Comment from Comment.js;</code>','<code>import "./Comment.js";</code>','<code>import Comment from "./Comment.js";</code>','<code>import Comment from "Comment";</code>'],a:2,
 why:'A default import names the value and gives the relative path, with <code>./</code>, as a quoted string.',
 miss:{0:{why:'That writes the path as a bare word. A module path is always a quoted string.',tag:'import-path-unquoted'},1:{why:'That imports the file only for its side effects, which gives App no name to use.',tag:'import-no-binding'},3:{why:'That drops ./ from the path. Without it, the name is looked up as an installed package.',tag:'import-relative-dot'}},
 whyNot:{0:'The path must be a quoted string.',1:'This runs the file but gives App no name to use.',3:'Without <code>./</code> the bundler looks for an installed package named Comment.'},
 hint:'Three parts: a name, from, and a quoted relative path.',src:'book activity 5.7.7'},

/* ===================== 3 Events and state ===================== */
{id:'events',s:3,t:'Events and state',h:'Click',
 idea:'<p>Users click, so elements get <b>event handlers</b>. React names them in camelCase with an <code>on</code> prefix: <code>onClick</code>, <code>onKeyDown</code>, <code>onSubmit</code>.</p>'+
  '<p>The value in braces is the function itself: <code>onClick={helloClick}</code>. React calls it later, when the click happens. Writing <code>onClick={helloClick()}</code> calls it right now, during the render, and hands React its return value instead.</p>'+
  '<p>Click <b>Say Hello</b>, then switch to the other two versions and click again. One fires too early, one never fires.</p>',
 b:'<div id="ch5-click"></div>',after:'ch5_click',
 ex:'<p>Beyond the textbook: if the called function sets state, the early call re-renders, which calls it again; React stops with "Too many re-renders".</p>',
 key:'onClick={f} passes the function; onClick={f()} calls it during the render.'},

{id:'event-target',s:3,t:'Events and state',h:'Which button?',
 idea:'<p>A handler may take one parameter, the <b>event</b>. <code>event.target</code> is the element that caused it. Here both buttons share <code>greetClick</code>, and <span data-wl="line:3"><code>event.target.id</code></span> decides the word: click <span data-wl="act:click #heyBtn">Say Hey</span> and the id is "heyBtn", so the ternary picks "Hey". A third button with any other id would also get "Hey", the ternary\'s other branch. <code>event.target.innerText</code> would be the button\'s label.</p>'+
  '<p>To pass your own argument instead, wrap the call in an arrow function: <code>onClick={() => greetClick("Hello")}</code>. If you pass both, the order must match: <code>(event) => greetClick(event, "Hello")</code> needs <code>function greetClick(event, greeting)</code>.</p>',
 b:'<div id="ch5-target"></div>',after:'ch5_target',
 key:'event.target is the element that fired; an arrow wrapper passes your own arguments.'},

{id:'check-events',s:3,t:'Check · Events',h:'A button that says Hola',
 q:'<code>greetClick(greeting)</code> shows an alert with its argument. Which button shows "Hola, Jose!" when it is clicked, and not before?',
 o:['<code>&lt;button onClick={greetClick("Hola")}&gt;</code>','<code>&lt;button onClick={() => greetClick()}&gt;</code>','<code>&lt;button onclick={() => greetClick("Hola")}&gt;</code>','<code>&lt;button onClick={() => greetClick("Hola")}&gt;</code>'],a:3,
 why:'The arrow function is the handler; it calls <code>greetClick("Hola")</code> only when the button is clicked. It is also the only arrow option spelled <code>onClick</code> with a capital C and passing "Hola".',
 miss:{0:{why:'That passes greetClick("Hola") as the handler. With parentheses, the call runs during the render.',tag:'handler-called-on-render'},1:{why:'That forgets the argument: an arrow that calls greetClick() passes nothing for greeting.',tag:'handler-missing-arg'},2:{why:'That uses the HTML spelling of the event. JSX event props are camelCase.',tag:'onclick-lowercase'}},
 whyNot:{0:'This calls greetClick during the render, so the alert appears at once and the click does nothing.',1:'The click works but passes no argument: the alert says "undefined, Jose!".',2:'Look at the C: this option writes <code>onclick</code> with a lowercase c. React wires up only camelCase <code>onClick</code>, with a capital C, so this handler is ignored (React warns in the console) and the click does nothing.'},
 hint:'Which one passes a function, with the right argument and the right name, capital letters included?',src:'book activity 5.8.5'},

{id:'state',s:3,t:'Events and state',h:'Why "Hi!" never changes',
 idea:'<p>Here is the central problem of the chapter. Greeting keeps its text in an ordinary variable, and the buttons assign a new string. Click <span data-wl="act:click #hello">Say Hello</span>: the variable changes, but the screen still says "Hi!". Nothing told React to render again, and the next render would start from "Hi!" anyway.</p>'+
  '<p>The fix is <b>state</b>. <code>const [greeting, setGreeting] = useState("Hi!");</code> gives a value React remembers between renders and a setter. The line uses <b>array destructuring</b>: value first, setter second. Calling the setter stores the new value and makes React render the component again.</p>'+
  '<p>Switch to the state version and click again. <code>useState</code> takes any type: a string, a number, an array, an object.</p>',
 b:'<div id="ch5-state"></div>',after:'ch5_state',
 key:'Only a setter re-renders; assigning a plain variable changes nothing on screen.'},

{id:'setters',s:3,t:'Events and state',h:'One click on Add 3: what changes?',
 idea:'<p>The Add 3 handler calls <code>setCount(count + 1)</code> three times and then logs <code>count</code>. Guess first. Then click <span data-wl="act:click #add">Add 3</span> and compare the screen with the console.</p>'+
  '<div class="after-guess"><p>A setter does not change the variable on the spot. It asks React for a new render, and in that render <code>useState</code> returns the new value. Until then, <code>count</code> in this function keeps the value it had when the render happened.</p>'+
  '<p>To build on the latest value, pass an <b>updater</b>: <code>setCount(prev => prev + 1)</code>. React runs the updaters in order, each with the result of the one before. Switch versions to see it.</p></div>',
 b:'<div id="ch5-count"></div>',after:'ch5_count',
 ex:'<p>Beyond the textbook: the old value inside the handler and the updater form are standard React behaviour, checked by running.</p>',
 key:'The variable keeps its old value until the next render; three setCount(count + 1) add 1, three updaters add 3.'},

{id:'object-state',s:3,t:'Events and state',h:'State as an object',
 idea:'<p>Related values can share one state object: <code>movie</code> holds the title, rating and release year. Separate state variables also work, and each setter then changes only its own variable.</p>'+
  '<p>An object setter <b>replaces</b> the whole object. So <code>changeTitle</code> passes an updater that copies the previous object with the spread operator and then overrides one property: <code>{ ...prevState, title: "Titanic" }</code>. Click <span data-wl="act:click #change">Change Title</span>: "Titanic, PG-13, 2010".</p>'+
  '<p>Switch to the version that passes only a title. A new property added to the initial object is shown as <code>{movie.runningTime}</code>, not <code>{runningTime}</code>.</p>',
 b:'<div id="ch5-movie"></div>',after:'ch5_movie',
 key:'An object setter replaces the object: spread the previous state in, then override.'},

{id:'check-state',s:3,t:'Check · State',h:'Captain Marvel',
 q:'<code>movie</code> starts as <code>{ title: "Inception", rating: "PG-13", releaseYear: 2010 }</code> and the screen shows <code>{movie.title}, {movie.rating}, {movie.releaseYear}</code>. A button calls <code>setMovie({ title: "Captain Marvel" });</code> What does the line show after the click?',
 o:['<code>Captain Marvel, , </code>','<code>Captain Marvel, PG-13, 2010</code>','<code>Inception, PG-13, 2010</code>','<code>Captain Marvel, undefined, undefined</code>'],a:0,
 why:'The setter replaces the object with one that has only a title. The missing properties are undefined, and React renders undefined as nothing.',
 miss:{1:{why:'That expects the setter to merge the new title into the old object. A useState setter replaces the whole value.',tag:'setter-merges'},2:{why:'That assumes the screen does not update after a setter call.',tag:'setter-no-rerender'},3:{why:'That expects React to print undefined as text, the way string joining does.',tag:'jsx-renders-undefined'}},
 whyNot:{1:'That needs the spread, <code>...prevState</code>; without it the old properties are gone.',2:'A setter call does re-render with the new object.',3:'React renders undefined as nothing, not as the word.'},
 hint:'Does a state setter merge or replace?',src:'book activity 5.9.5'},

{id:'conditional',s:3,t:'Events and state',h:'Show this or that',
 idea:'<p>With props and state, one component must show different things at different times. Conditional rendering is ordinary JavaScript inside the component.</p>'+
  '<p><code>Light</code> uses <code>if</code>/<code>else</code> to return one of two paragraphs. The same choice fits inside JSX as a <b>ternary</b>, <code>{ props.on ? &lt;p&gt;Light is on!&lt;/p&gt; : &lt;p&gt;Light is off.&lt;/p&gt; }</code>, because a ternary is an expression and an <code>if</code> is not.</p>'+
  '<p>Watch the prop\'s type: <code>on={false}</code> is the boolean, but <code>on="false"</code> is a non-empty string, and every non-empty string is truthy.</p>',
 b:'<div id="ch5-light"></div>',after:'ch5_light',
 key:'if/else returns different JSX; the ternary works inside braces; on="false" is truthy.'},

{id:'and-zero',s:3,t:'Events and state',h:'What shows when the balance is zero?',
 idea:'<p>To show something or nothing, put a condition left of <code>&amp;&amp;</code> and JSX on the right. When the left side is true, <code>&amp;&amp;</code> gives the JSX; when it is false, it <b>short-circuits</b> and gives the left side itself.</p>'+
  '<p>React renders <code>false</code>, <code>null</code> and <code>undefined</code> as nothing. Guess what this Account shows for a balance of 0.</p>'+
  '<div class="after-guess"><p>A number is something: <code>0 &amp;&amp; &lt;p&gt;</code> gives 0, and React prints it. That is why the Account component writes <code>{ props.balance &gt; 0 &amp;&amp; &lt;p&gt;You owe ${props.balance}.&lt;/p&gt; }</code>: the left side is always a boolean. With <code>balance={0}</code>, and also with no balance at all, only the heading shows.</p></div>',
 b:'<div id="ch5-acct"></div>',after:'ch5_acct',
 ex:'<p>Beyond the textbook: the printed 0 is standard React behaviour, checked by running.</p>',
 key:'cond && jsx renders nothing for false, but 0 && jsx renders 0: make the left side a boolean.'},

{id:'check-conditional',s:3,t:'Check · Conditional rendering',h:'No days remaining',
 q:'<pre class="code">function DaysRemaining(props) {\n   if (props.days === 0) {\n      return &lt;p&gt;No days remaining!&lt;/p&gt;;\n   }\n   else if (props.days === 1) {\n      return &lt;p&gt;One day remains.&lt;/p&gt;;\n   }\n   else {\n      return &lt;p&gt;{props.days} days remain.&lt;/p&gt;;\n   }\n}</pre>Which element renders "No days remaining!"?',
 o:['<code>&lt;DaysRemaining days="0" /&gt;</code>','<code>&lt;DaysRemaining days={false} /&gt;</code>','<code>&lt;DaysRemaining days={0} /&gt;</code>','<code>&lt;DaysRemaining /&gt;</code>'],a:2,
 why:'<code>===</code> needs the number 0, and only braces pass a number.',
 miss:{0:{why:'That treats a quoted prop as a number. In quotes the prop is a string, and === does not convert.',tag:'prop-quotes-string'},1:{why:'That expects === to treat false like 0. It compares type and value with no conversion.',tag:'strict-eq-converts'},3:{why:'That expects a missing prop to default to 0. A prop that is not passed is undefined.',tag:'missing-prop-default'}},
 whyNot:{0:'In quotes, "0" is a string, and "0" === 0 is false. It renders "0 days remain."',1:'false === 0 is false; === never converts. It renders " days remain."',3:'A missing prop is undefined, so it renders " days remain."'},
 hint:'=== compares type and value. What type does each attribute give?',src:'book activity 5.10.2'},

{id:'recap-b1',s:3,t:'Events and state',h:'Recap B: the screen',
 idea:'<p><b>Before reading the list, say it in your own words:</b> where does a component get its data, and what makes it render again?</p>',
 b:ch5_recap(1,['JSX is JavaScript: braces, <code>className</code>, closed tags, one parent or a fragment.','Props come in from the parent, read-only; quotes give strings, braces give other types.','Handlers are passed, not called; the event\'s <code>target</code> is the element that fired.','State survives renders; only its setter re-renders, and the new value appears in the next render.','Conditional rendering is plain JavaScript; watch <code>0 &amp;&amp;</code>.']),
 key:'Props in, state inside, a setter re-renders.'},

/* ===================== 4 Forms ===================== */
{id:'forms',s:4,t:'Forms',h:'Forms',
 idea:'<p>Users also type. A form gets <code>onSubmit</code>, and the handler runs when the user submits, here by clicking Register; typing alone does not call it.</p>'+
  '<p>The handler\'s first line, <span data-wl="line:3"><code>event.preventDefault()</code></span>, stops the browser from sending the form in an HTTP request and reloading the page. Then <code>event.target</code> is the form, and <code>form.username</code> is its input, found by id.</p>'+
  '<p>Type <span data-wl="act:type #username fangirl202">fangirl202</span> and click Register. Then clear the box and click again: the alert says "Username: " with nothing after it, not an error. <code>htmlFor</code> ties the label to the input. This input keeps its own text, apart from React: it is <b>uncontrolled</b>.</p>',
 b:'<div id="ch5-reg"></div>',after:'ch5_reg',
 key:'onSubmit on the form; preventDefault stops the HTTP submit; event.target is the form.'},

{id:'controlled',s:4,t:'Forms',h:'Controlled inputs',
 idea:'<p>A <b>controlled input</b> keeps its text in React state instead. Two attributes do it: <span data-wl="line:19"><code>value={username}</code></span> shows the state, and <span data-wl="line:20"><code>onChange</code></span> copies every change into the state with <code>setUsername(e.target.value)</code>. The submit handler then simply reads <code>username</code>.</p>'+
  '<p>Since every keystroke passes through your handler, you can shape the input: the third version removes spaces as you type.</p>'+
  '<p>Remove <code>value</code> and the input is uncontrolled again. Keep <code>value</code> but remove <code>onChange</code>, and nothing can change the state: the box ignores typing.</p>',
 b:'<div id="ch5-ctl"></div>',after:'ch5_ctl',
 ex:'<p>Beyond the textbook: the read-only box and its console warning are standard React behaviour, checked by running.</p>',
 key:'Controlled = value from state + onChange that sets it. Without value: uncontrolled. Without onChange: read-only.'},

{id:'many-inputs',s:4,t:'Forms',h:'Many inputs, one state object',
 idea:'<p>A form with several inputs can keep them all in one object. Each input gets a <code>name</code>, and one <code>handleChange</code> stores <code>[name]: value</code> into a copy of the object: <span data-wl="line:14"><code>setInputs(values => ({...values, [name]: value}))</code></span>.</p>'+
  '<p>Watch <code>inputs</code> as you type. It starts as <code>{}</code>; after typing <span data-wl="act:type #username snoopy">snoopy</span> it is <code>{"username":"snoopy"}</code>, with no email key yet, so the alert would say <code>Email: undefined</code>. <code>value={inputs.username || ""}</code> keeps the box controlled while the key is missing.</p>'+
  '<p>Other widgets: a select and a textarea use <code>value</code>; a checkbox uses <code>checked</code> and reports <code>event.target.checked</code>.</p>',
 b:'<div id="ch5-multi"></div>',after:'ch5_multi',
 key:'One state object, a name per input, {...values, [name]: value}; checkboxes use checked.'},

{id:'check-forms',s:4,t:'Check · Forms',h:'The state after typing',
 q:'In the two-input form, <code>inputs</code> starts as <code>{}</code>. The user types <code>snoopy</code> in the username box and nothing in the email box. What is <code>inputs</code>?',
 o:['<code>{ username: "snoopy", email: "" }</code>','<code>{ username: "snoopy" }</code>','<code>{}</code>','<code>{ username: "snoopy", email: undefined }</code>'],a:1,
 why:'Each change copies the object and sets one key. Only the username input changed, so only that key exists.',
 miss:{0:{why:'That assumes every input writes its key when the form loads. A key is added only when that input fires onChange.',tag:'form-keys-preset'},2:{why:'That assumes state changes only on submit. Each keystroke calls setInputs.',tag:'state-on-submit'},3:{why:'That assumes the untouched input still creates its key, holding undefined.',tag:'form-keys-preset'}},
 whyNot:{0:'The email key is added only when the email input fires onChange.',2:'Each keystroke calls setInputs, so the object does change.',3:'No email key is created at all. Reading inputs.email gives undefined, but the object has only one key.'},
 hint:'Which input fired onChange?',src:'book activity 5.12.5'},

/* ===================== 5 Fetching data ===================== */
{id:'fetch',s:5,t:'Fetching data',h:'fetch and await',
 idea:'<p>Now the two halves meet. The modern way to call an API is <code>fetch(url)</code>. It returns a <b>promise</b> of a response, so inside an <code>async</code> function you <code>await</code> it.</p>'+
  '<p><code>response.ok</code> is true for a 2xx status. <code>response.json()</code> reads the body and also returns a promise, so it needs its own <code>await</code>; it gives an object, here <code>{ success: true, forecast: [...] }</code>. Then <code>result.forecast[0].high</code> is 82 and <code>result.forecast[4].desc</code> is "sunny".</p>'+
  '<p>Switch to the URL with a typo. The server answers 404, but <code>fetch</code> does not throw: <code>ok</code> is just false.</p>',
 b:'<div id="ch5-fetch"></div>',after:'ch5_fetch',
 ex:'<p>Beyond the textbook: only a network failure makes <code>fetch</code> reject. In these panels, a stand-in server answers for weather.example.com.</p>',
 key:'await fetch(url), check response.ok (2xx), then await response.json(). A 404 does not throw.'},

{id:'effect',s:5,t:'Fetching data',h:'After the render',
 idea:'<p>Where does the fetch go in a component? Not in the function body: rendering must only describe the screen. A fetch is a <b>side effect</b>, a change outside the component, like a network call or a manual DOM edit.</p>'+
  '<p>Side effects go in the <b>Effect hook</b>. <code>useEffect(fn)</code> runs <code>fn</code> <b>after</b> the component renders. The effect function itself is not <code>async</code>, so it defines an async function inside and calls it; <code>await</code> in a non-async function is a syntax error.</p>'+
  '<p>Step through it. The first render shows <span data-wl="step:2">Day 1 high is 0.</span>; the effect fetches; <span data-wl="step:6"><code>setForecast</code></span> causes the second render. The <code>, []</code> at the end is the next slide\'s subject.</p>',
 b:'<div id="ch5-effect"></div>',after:'ch5_effect',
 key:'useEffect runs after the render; the effect\'s setter causes the next render.'},

{id:'deps',s:5,t:'Fetching data',h:'How many requests does this effect send?',
 idea:'<p>This version of the effect has no second argument, and the effect sets new state. Guess how many requests the page sends, then open Network and watch the count.</p>'+
  '<div class="after-guess"><p>Left alone, an effect runs after <b>every</b> render. The new state renders, which runs the effect again.</p>'+
  '<p>The stand-in API allows a key 100 requests; only then does it answer with an error, <code>setForecast</code> is not called, and the cycle stops. A real page would also burn its quota.</p>'+
  '<p>The fix is the <b>dependency array</b>, the second argument listing the values the effect uses that may change. <code>[]</code>: run once, after the first render. <code>[zip]</code>: after the first render and again whenever <code>zip</code> changes.</p></div>',
 b:'<div id="ch5-deps"></div>',after:'ch5_deps',
 ex:'<p>Many references, including the course textbook, show this effect without a dependency array as finished code; running it shows the requests above. On an exam, answer from the question\'s own code.</p>',
 key:'No array: after every render. []: once. [zip]: when zip changes.'},

{id:'zip-form',s:5,t:'Fetching data',h:'A new ZIP, a new fetch',
 idea:'<p>Now the user picks the ZIP. <code>zip</code> becomes state, the form\'s submit handler calls <code>setZip(event.target.zip.value)</code>, the URL uses <code>${zip}</code>, and the effect lists <span data-wl="line:24"><code>[zip]</code></span>.</p>'+
  '<p>Before the effect first runs, the screen shows the heading with 90210 and an empty list. Type <span data-wl="act:type #zip 10001">10001</span>: no request, because typing does not change <code>zip</code>. Click <span data-wl="act:click button">Submit</span>: <code>zip</code> changes, the page renders, and the effect fetches again. Submit 10001 a second time: same value, no render, no fetch.</p>'+
  '<p>The forecast list is built with <code>map</code>; each <code>&lt;li&gt;</code> needs a <code>key</code> unique among its siblings.</p>',
 b:'<div id="ch5-zip"></div>',after:'ch5_zip',
 key:'With [zip], only a new zip value (set on submit) triggers another fetch.'},

{id:'check-effect',s:5,t:'Check · Effects',h:'What caused the second render?',
 q:'In the App with <code>useEffect(() => { ... fetchForecast(); }, [])</code>, the screen first shows "Day 1 high is 0." and then "Day 1 high is 82.". Which call caused the second render?',
 o:['<code>fetch(url)</code>','<code>response.json()</code>','<code>useEffect(...)</code>','<code>setForecast(...)</code>'],a:3,
 why:'Only a state change makes React render a component again, and <code>setForecast</code> is the state change.',
 miss:{0:{why:'That credits the request for the update. A network call does not touch what React draws.',tag:'fetch-rerenders'},1:{why:'That credits reading the body. The parsed object changes nothing on screen until it is stored.',tag:'fetch-rerenders'},2:{why:'That treats useEffect as a render trigger. It runs after a render; it does not cause one.',tag:'effect-causes-render'}},
 whyNot:{0:'fetch sends a request; it does not touch state.',1:'json() reads the body into an object; nothing on screen depends on it until it is stored in state.',2:'useEffect schedules the effect after a render; it does not cause one.'},
 hint:'What makes React render again?',src:'book activity 5.17.4'},

{id:'finished',s:5,t:'Fetching data',h:'The finished forecast',
 idea:'<p>The full app adds two pieces of state. <code>isLoading</code> is set true before the fetch and false after; the screen shows "Loading..." while it is true. <code>errorMessage</code> is cleared at the start and set from <code>result.error</code>, or to "Error in the response." when <code>response.ok</code> is false. <code>setForecast([])</code> at the start clears the old list.</p>'+
  '<p>Read it as the exam\'s booklet asks: Screen, Sequence, Files, Code. Submit an empty ZIP: the heading shows no ZIP, an error appears and the old forecast is gone. Submit 00000 to see the stand-in API fail with a 500.</p>',
 b:'<div id="ch5-full"></div>',after:'ch5_full',
 key:'isLoading true before, false after; errorMessage from result.error or a non-ok response; render with && and ?:.'},

/* ===================== 6 Mixed review ===================== */
{id:'summary',s:6,t:'Summary',h:'The chapter in twelve rules',
 idea:'<p>One line per rule. If a line is not obvious, open its home slide from the concept index.</p>',
 b:'<table class="plain"><tr><th>Topic</th><th>Rule</th></tr>'+
  '<tr><td>Web API</td><td>Endpoint plus query string; the key in every request, visible from the browser</td></tr>'+
  '<tr><td>JSON</td><td>Six types; double-quoted names; no trailing comma</td></tr>'+
  '<tr><td>parse, stringify</td><td>parse text to value, stringify value to text; undefined and functions dropped</td></tr>'+
  '<tr><td>CORS</td><td>Origin out, Access-Control-Allow-Origin back (the origin or *)</td></tr>'+
  '<tr><td>JSX</td><td>{expr}, className, closed tags, one parent or a fragment</td></tr>'+
  '<tr><td>Props</td><td>Parent to child, read-only; "3" string, {3} number</td></tr>'+
  '<tr><td>Events</td><td>onClick={f} passes, onClick={f()} calls during the render</td></tr>'+
  '<tr><td>State</td><td>Setter re-renders; old value until the next render; spread objects</td></tr>'+
  '<tr><td>Conditions</td><td>if/else, ?:, &amp;&amp;; 0 &amp;&amp; x prints 0</td></tr>'+
  '<tr><td>Forms</td><td>preventDefault; controlled = value + onChange; [name]: value</td></tr>'+
  '<tr><td>fetch</td><td>await fetch, check ok, await json(); 404 does not throw</td></tr>'+
  '<tr><td>useEffect</td><td>After the render; none: every render, []: once, [zip]: on change</td></tr></table>',
 key:'Twelve rules; each explains a family of traps.'},

{id:'concept-index',s:6,t:'Concept index',h:'Jump to the slide that explains each idea',
 idea:'<p>Each idea has one home slide. Use this list to jump back when you revise.</p>',
 b:'<table class="plain"><tr><th>Idea</th><th>Home slide</th></tr>'+
  '<tr><td>Third party, RESTful, browser or server</td><td>Someone else\'s data</td></tr>'+
  '<tr><td>API key, endpoint, query string</td><td>The API key</td></tr>'+
  '<tr><td>JSON reply, error JSON, units</td><td>One request, one JSON reply</td></tr>'+
  '<tr><td>JSON types and paths</td><td>JSON\'s six kinds of value</td></tr>'+
  '<tr><td>Trailing comma, quotes</td><td>Strict on purpose</td></tr>'+
  '<tr><td>JSON.parse, JSON.stringify</td><td>parse in, stringify out</td></tr>'+
  '<tr><td>Dates, undefined, functions</td><td>What stringify leaves out</td></tr>'+
  '<tr><td>Reviver, replacer, spacer</td><td>Reviver, replacer, spacer</td></tr>'+
  '<tr><td>CORS, Origin, JSONP</td><td>Asking across origins</td></tr>'+
  '<tr><td>XMLHttpRequest, this.status</td><td>The first weather page</td></tr>'+
  '<tr><td>createRoot, render, virtual DOM</td><td>Describe the screen, do not edit it</td></tr>'+
  '<tr><td>Project files, Parcel, StrictMode</td><td>A real project</td></tr>'+
  '<tr><td>Babel, transpiling</td><td>JSX is JavaScript</td></tr>'+
  '<tr><td>Braces, className, fragments</td><td>The rules of JSX</td></tr>'+
  '<tr><td>Function and class components</td><td>Components</td></tr>'+
  '<tr><td>Props</td><td>Props flow down</td></tr>'+
  '<tr><td>Composition, modules, import</td><td>Building from parts</td></tr>'+
  '<tr><td>onClick, passing a handler</td><td>Click</td></tr>'+
  '<tr><td>event.target, arrow arguments</td><td>Which button?</td></tr>'+
  '<tr><td>useState, destructuring</td><td>Why "Hi!" never changes</td></tr>'+
  '<tr><td>Old value, updater functions</td><td>One click on Add 3: what changes?</td></tr>'+
  '<tr><td>Objects in state, spread</td><td>State as an object</td></tr>'+
  '<tr><td>if/else, ternary</td><td>Show this or that</td></tr>'+
  '<tr><td>&amp;&amp;, short-circuit, 0</td><td>What shows when the balance is zero?</td></tr>'+
  '<tr><td>onSubmit, preventDefault</td><td>Forms</td></tr>'+
  '<tr><td>value and onChange</td><td>Controlled inputs</td></tr>'+
  '<tr><td>name, [name]: value, checkbox</td><td>Many inputs, one state object</td></tr>'+
  '<tr><td>fetch, response.ok, json()</td><td>fetch and await</td></tr>'+
  '<tr><td>useEffect, side effects</td><td>After the render</td></tr>'+
  '<tr><td>Dependency array</td><td>How many requests does this effect send?</td></tr>'+
  '<tr><td>[zip], map and key</td><td>A new ZIP, a new fetch</td></tr>'+
  '<tr><td>isLoading, errorMessage</td><td>The finished forecast</td></tr></table>'},

{id:'finish',s:6,t:'Finish',finish:true}
);
