/* DEMO 1 Chapter 1: a throwaway chapter that shows every web-live tool once (systems/web-live/README.md). */
var LESSON={name:"Live code panels",
  sections:['Start','Panels','Booklet'],
  keyPoints:['A live panel runs the code inside the slide and shows what it really does.','The booklet shows one app as screen, sequence, files and code.'],
  reading:'Demo only'};

S.push(
{id:'start',s:0,t:"DEMO 1 · Chapter 1",h:"Live code panels",hero:true,
 idea:'<p>Every example on the next slides runs for real inside the page: plain JavaScript, a web page, a React component, an Express server and a small full app.</p>'},

{id:'js-guess',s:1,t:'Plain JavaScript',h:'map(parseInt) is not what it looks like',
 idea:'<p><code>map</code> calls its function with three arguments: the item, its index and the array. <code>parseInt</code> takes a second argument too: the radix. So each string is read in a different base.</p>',
 b:'<div id="ch1-js"></div>',after:'ch1_js',key:'map passes (item, index, array); parseInt reads the index as a radix.'},

{id:'rows-equality',s:1,t:'Equality',h:'== converts, === does not',
 idea:'<p><code>==</code> converts a string to a number before it compares; <code>===</code> needs the same type and the same value.</p>',
 b:'<div id="ch1-rows"></div>',after:'ch1_rows',key:'=== never converts.'},

{id:'dom-variants',s:1,t:'The DOM',h:'getElementsByTagName gives a collection',
 idea:'<p><code>getElementsByTagName</code> always returns an HTMLCollection, even when the page has one matching element. Index it with <code>[0]</code> to get the element itself.</p>',
 b:'<div id="ch1-dom"></div>',after:'ch1_dom',key:'A collection is not an element: take [0] first.'},

{id:'react-counter',s:1,t:'React state',h:'useState keeps a value between renders',
 idea:'<p>The first render calls <span data-wl="line:4"><code>useState(0)</code></span>, so <code>count</code> starts at 0. A click runs <span data-wl="step:2"><code>setCount(count + 1)</code></span>: React stores the new value and <span data-wl="step:3">renders <code>App</code> again</span>. Try it: <span data-wl="act:click button">click the button</span>, or change <code>count + 1</code> to <code>count + 5</code> and press Run.</p>',
 b:'<div id="ch1-react"></div>',after:'ch1_react',key:'setState stores the value and re-renders.'},

{id:'express-order',s:1,t:'Express middleware',h:'Middleware runs in the order it was added',
 idea:'<p>Express tries each <code>app.use</code> and route in the order of the code. A middleware passes the request on only when it calls <code>next()</code>.</p>',
 b:'<div id="ch1-server"></div>',after:'ch1_server',key:'Order of app.use and routes decides what runs; next() passes the request on.'},

{id:'sequence-only',s:2,t:'One request',h:'What happens on POST /api/messages',
 idea:'<p>A request goes from the browser to <span data-wl="line:server.js:12">the POST route</span>, the route asks the database with <span data-wl="line:server.js:14">Message.create</span>, and the reply comes back: <span data-wl="msg:1">201 with the saved message</span>. Pick another request to see its path.</p>',
 b:'<div id="ch1-seq"></div>',after:'ch1_seq',key:'Every request is browser, route, database, reply.'},

{id:'booklet',s:2,t:'The app booklet',h:'One app, four views',
 idea:'<p>Post a message and watch the sequence diagram grow: the browser sends a request, an Express route handles it, Mongoose talks to MongoDB, and the reply comes back. Click a message in the diagram to see its code.</p>',
 b:'<div id="ch1-booklet"></div>',after:'ch1_booklet',key:'Screen, sequence, files and code describe the same app.'},

{id:'finish',s:2,t:'Finish',finish:true}
);
