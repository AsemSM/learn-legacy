/* SWE 363 Chapter 5: React. Practice items, all generated (from:'new') in the exam's trap families and seeded from the
   textbook's activities (src, private). Every key was run: see _verify/practice-keys.js, _verify/keys.jsx and
   _verify/KEYS.md. The right answer's position is set by hand (the platform does not shuffle). */
var QB_INFO={title:'Practice questions',chapter:'Chapter 5',skipped:''};
function ch5_q(lines){return '<pre class="code">'+ch5_pesc(lines.join('\n'))+'</pre>'}
var ch5_QXHR=['function getWeather(zip) {','   let endpoint = "https://api.openweathermap.org/data/2.5/weather";','   let apiKey = "APIKEY";','   let queryString = "zip=" + zip + "&units=imperial&appid=" + apiKey;','   let url = endpoint + "?" + queryString;','   let xhr = new XMLHttpRequest();','   xhr.addEventListener("load", responseReceivedHandler);','   xhr.responseType = "json";','   xhr.open("GET", url);','   xhr.send();','}','function responseReceivedHandler() {','   let weatherInfo = document.getElementById("weather");','   if (this.status === 200) {','      weatherInfo.innerHTML = "<p>Current temp: " + this.response.main.temp + "</p>";','   } else {','      weatherInfo.innerHTML = "Weather data unavailable.";','   }','}'];

QB.push(
/* ---------- 1 Data from another server ---------- */
{id:'W5-N1',from:'new',sec:1,kind:'mcq',form:'Generated: which line',src:'book activity 5.3.5',ansFrom:'ours',
 prompt:'<p>The page below shows the temperature in Fahrenheit. Which variable must change so the API returns Celsius?</p>'+ch5_q(ch5_QXHR.slice(0,5)),
 o:['<code>endpoint</code>','<code>apiKey</code>','<code>queryString</code>','<code>url</code> only, after it is built'],a:2,
 why:'The unit is the query string parameter <code>units</code>: <code>units=imperial</code> becomes <code>units=metric</code>.',
 whyNot:{0:'The endpoint names the data (current weather); it stays the same for every unit.',1:'The key identifies the caller; it has nothing to do with units.',3:'<code>url</code> is built from <code>queryString</code>; the parameter lives in queryString, so that is the line to change.'}},

{id:'W5-N2',from:'new',sec:1,kind:'multi',form:'Generated: select all (zero, one or more)',src:'book activity 5.3.1',ansFrom:'ours',
 prompt:'<p>Which statements about third-party web API keys are true? Select all that apply.</p>',
 o:['The key identifies which application is calling the API.','The key lets the provider limit requests or charge for extra ones.','The key must be sent with every request.','When the browser calls the API, the key is hidden from the user.','The key can be left out once the API has seen it from this browser.'],a:[0,1,2],
 why:'A key identifies the caller, enables rate limits and fees, and travels in every request. From the browser it is visible in the URL, and the API remembers no caller between requests, so the key is never optional.'},

{id:'W5-N3',from:'new',sec:1,kind:'mcq',form:'Generated: which message',src:'book activity 5.3.3',ansFrom:'ours',
 prompt:'<p>A script on <code>http://mywebsite.com</code> requests data from an API on another domain. The API does <b>not</b> support CORS. What does the API\'s response contain?</p>',
 o:['<code>Access-Control-Allow-Origin: *</code>','No <code>Access-Control-Allow-Origin</code> header','<code>Access-Control-Allow-Origin: http://mywebsite.com</code>','<code>Origin: http://mywebsite.com</code>'],a:1,
 why:'An API that supports CORS answers with Access-Control-Allow-Origin. One that does not sends no such header, and the browser then keeps the reply from the script.',
 whyNot:{0:'* means the API allows every origin: that is CORS support.',2:'Repeating the origin also means the API allows it.',3:'Origin is the header the browser sends in the request, not one the API answers with.'}},

{id:'W5-N4',from:'new',sec:1,kind:'mcq',form:'Generated: output prediction',src:'book activity 5.3.5',ansFrom:'ours',
 prompt:'<p>The weather API answers 404 for an unknown ZIP. What does the <code>weather</code> element show after <code>getWeather("test");</code>?</p>'+ch5_q(ch5_QXHR.slice(11)),
 o:['Weather data unavailable.','Current temp: undefined','Nothing: an exception is thrown','Current temp: test'],a:0,
 why:'The handler runs when the reply arrives with status 404. <code>404 === 200</code> is false, so the <code>else</code> branch writes the message.',
 whyNot:{1:'The first branch never runs, so this.response.main is never read.',2:'A 404 is a normal reply for XMLHttpRequest: the load event fires and no exception is thrown.',3:'The ZIP is never written into the page; only the reply\'s data would be.'}},

{id:'W5-N5',from:'new',sec:1,kind:'multi',form:'Generated: select all (zero, one or more)',src:'book activity 5.4.1',ansFrom:'ours',imp:1,keyWhy:'JSON is strict text: double-quoted names and strings, no trailing comma.',
 prompt:'<p>For which of these calls does <code>JSON.parse</code> succeed? Select all that apply.</p>',
 o:['<code>JSON.parse(\'[0, 1, 2,]\')</code>','<code>JSON.parse(\'{"name": "Joe"}\')</code>','<code>JSON.parse("{\'name\': \'Joe\'}")</code>','<code>JSON.parse(\'5\')</code>','<code>JSON.parse(\'{name: "Joe"}\')</code>','<code>JSON.parse(\'"hi"\')</code>'],a:[1,3,5],
 why:'A JSON text can be any JSON value: an object with double-quoted names, the number 5, or a string in double quotes. A trailing comma, single quotes and unquoted names all throw SyntaxError.'},

{id:'W5-N6',from:'new',sec:1,kind:'fill',form:'Generated: JSON paths',src:'book activity 5.4.2',ansFrom:'ours',
 prompt:'<p><code>data = JSON.parse(text)</code>, where <code>text</code> is:</p>'+ch5_q(['[','  { "name": "oreo", "type": "cookie", "flavors": ["chocolate", "vanilla"],','    "favorite": false, "created": 1912 },','  { "name": "snickers", "type": "candy bar",','    "flavors": ["chocolate", "peanuts", "caramel", "nougat"],','    "favorite": true, "created": 1930 },','  { "name": "malt", "type": "frozen dairy",','    "flavors": ["vanilla", "chocolate", "strawberry"],','    "favorite": false, "created": 1922 }',']']),
 parts:[{label:'<code>typeof data[0].created</code>',sel:['"string"','"number"','"object"','"undefined"'],a:1},
   {label:'<code>data[1].flavors[2]</code>',sel:['"peanuts"','"caramel"','"nougat"','undefined'],a:1},
   {label:'<code>data.length</code>',sel:['1','3','4','undefined'],a:1},
   {label:'<code>data[2].favorite</code>',sel:['false','"false"','undefined','null'],a:0}],
 why:'The text is one array of three objects. <code>created</code> is a number, arrays count from 0 so <code>flavors[2]</code> is the third flavor, and <code>favorite</code> is the boolean false.'},

{id:'W5-N7',from:'new',sec:1,kind:'mcq',form:'Generated: output prediction',src:'book activity 5.4.4',ansFrom:'ours',
 prompt:'<p>What does this print?</p>'+ch5_q(['const order = { id: 7, note: undefined, save: function() {}, on: new Date("2001-01-01") };','console.log(JSON.stringify(order));']),
 o:['<code>{"id":7,"note":null,"on":"2001-01-01T00:00:00.000Z"}</code>','<code>{"id":7,"on":{}}</code>','<code>{"id":7,"note":undefined,"on":"2001-01-01"}</code>','<code>{"id":7,"on":"2001-01-01T00:00:00.000Z"}</code>'],a:3,
 why:'In an object, properties holding undefined or a function are left out. A Date has <code>toJSON()</code>, which gives its ISO string.',
 whyNot:{0:'undefined becomes null only inside an array; an object property is dropped.',1:'stringify calls the Date\'s toJSON method, so it is not an empty object.',2:'undefined is never written, and a Date\'s string is the full ISO form.'}},

{id:'W5-N8',from:'new',sec:1,kind:'mcq',form:'Generated: near-miss output',src:'book activity 5.4.6',ansFrom:'ours',
 prompt:'<p>Which string does <code>JSON.stringify({a:{b:1,c:3}}, null, "  ")</code> return?</p>',
 o:['<pre class="code">{"a":{"b":1,"c":3}}</pre>','<pre class="code">{\n  "a": {\n    "b": 1,\n    "c": 3,\n  }\n}</pre>','<pre class="code">{\n  "a": {\n    "b": 1,\n    "c": 3\n  }\n}</pre>','<pre class="code">{\n  "a":{\n    "b":1,\n    "c":3\n  }\n}</pre>'],a:2,
 why:'A spacer adds newlines and two spaces per level, puts a space after each colon, and never adds a trailing comma.',
 whyNot:{0:'That is the output without a spacer.',1:'stringify never writes a trailing comma.',3:'With a spacer, each colon is followed by one space.'}},

/* ---------- 2 React building blocks ---------- */
{id:'W5-N9',from:'new',sec:2,kind:'mcq',form:'Generated: which file',src:'book activity 5.5.4',ansFrom:'ours',
 prompt:'<p>A Parcel React project has <code>src/index.html</code>, <code>src/index.js</code>, <code>src/App.js</code> and <code>src/App.css</code>. <code>index.js</code> calls <code>document.getElementById(\'root\')</code>. Which file defines the element with <code>id="root"</code>?</p>',
 o:['<code>src/index.js</code>','<code>src/index.html</code>','<code>src/App.js</code>','<code>src/App.css</code>'],a:1,
 why:'index.html is the page; it holds the empty root div that React fills.',
 whyNot:{0:'index.js looks the element up; it does not create it.',2:'App.js returns the component\'s JSX, which goes inside the root.',3:'App.css holds styles, not elements.'}},

{id:'W5-N10',from:'new',sec:2,kind:'mcq',form:'Generated: near-miss syntax',src:'book activity 5.6.6',ansFrom:'ours',imp:1,keyWhy:'JSX is JavaScript: one parent element (or a fragment) per expression.',
 prompt:'<p>Which statement assigns <code>names</code> a valid JSX expression?</p>',
 o:['<code>const names = &lt;p&gt;Marcus&lt;/p&gt;&lt;p&gt;Lee&lt;/p&gt;;</code>','<code>const names = (&lt;p&gt;Marcus&lt;/p&gt; &lt;p&gt;Lee&lt;/p&gt;);</code>','<code>const names = &lt;&gt;&lt;p&gt;Marcus&lt;/p&gt;&lt;p&gt;Lee&lt;/p&gt;;</code>','<code>const names = (&lt;div&gt;&lt;p&gt;Marcus&lt;/p&gt;&lt;p&gt;Lee&lt;/p&gt;&lt;/div&gt;);</code>'],a:3,
 why:'Two elements need one parent: here a div. Parentheses are allowed but do not create a parent.',
 whyNot:{0:'Two sibling elements are not one expression.',1:'Parentheses only group; the two paragraphs are still siblings.',2:'The fragment is opened but never closed with &lt;/&gt;.'}},

{id:'W5-N11',from:'new',sec:2,kind:'mcq',form:'Generated: output prediction',src:'book activity 5.6.4',ansFrom:'ours',
 prompt:'<p>What is the <code>href</code> of the rendered link?</p>'+ch5_q(['function App() {','   const url = "http://youtube.com/";','   return <a href="{url}">Videos</a>;','}']),
 o:['<code>{url}</code>','<code>http://youtube.com/</code>','<code>url</code>','The file does not compile'],a:0,
 why:'In quotes, an attribute value is a plain string, braces included. Only <code>href={url}</code> inserts the variable.',
 whyNot:{1:'That needs braces without quotes: href={url}.',2:'The braces are part of the string too: the text is {url}.',3:'A quoted string with braces inside is valid JSX.'}},

{id:'W5-N12',from:'new',sec:3,kind:'multi',form:'Generated: select all (zero, one or more)',src:'book activity 5.8.5',ansFrom:'ours',imp:1,keyWhy:'Pass the handler, do not call it: onClick={f} or onClick={() => f(x)}.',
 prompt:'<p><code>helloClick()</code> takes no parameters and shows an alert. Which buttons show the alert <b>only when clicked</b>? Select all that apply.</p>',
 o:['<code>&lt;button onClick={helloClick}&gt;</code>','<code>&lt;button onClick={helloClick()}&gt;</code>','<code>&lt;button onClick={() => helloClick()}&gt;</code>','<code>&lt;button onclick={helloClick}&gt;</code>','<code>&lt;button onClick="helloClick()"&gt;</code>'],a:[0,2],
 why:'React needs a function in camelCase <code>onClick</code>: the function itself, or an arrow that calls it. <code>helloClick()</code> runs during the render; lowercase <code>onclick</code> is ignored with a warning; a string is not a function, and React reports an error.'},

{id:'W5-N13',from:'new',sec:2,kind:'mcq',form:'Generated: edge case',src:'book activity 5.10.2',ansFrom:'ours',imp:1,keyWhy:'Props: "1" in quotes is a string, {1} is a number; === does not convert.',
 prompt:'<p>What does <code>&lt;DaysRemaining days="1" /&gt;</code> render?</p>'+ch5_q(['function DaysRemaining(props) {','   if (props.days === 0) {','      return <p>No days remaining!</p>;','   }','   else if (props.days === 1) {','      return <p>One day remains.</p>;','   }','   else {','      return <p>{props.days} days remain.</p>;','   }','}']),
 o:['One day remains.','1 days remain.','No days remaining!','&nbsp;days remain.'],a:1,
 why:'In quotes, <code>days</code> is the string "1", and <code>"1" === 1</code> is false. The else branch prints the string: "1 days remain."',
 whyNot:{0:'That needs the number: days={1}.',2:'"1" is neither 0 nor equal to 0.',3:'The prop is not missing: it holds "1", which renders.'}},

{id:'W5-N14',from:'new',sec:2,kind:'fill',form:'Generated: which file',src:'book activities 5.7.6 and 5.7.7',ansFrom:'ours',
 prompt:'<p>App renders a Review, and Review renders a Rating with <code>stars={props.rating}</code>. Each component is in its own module: <code>Rating.js</code>, <code>Review.js</code>, <code>App.js</code>.</p>',
 parts:[{label:'Show star images instead of "3/4 stars": edit',sel:['Rating','Review','App'],a:0},
   {label:'Modules with an export statement',sel:['Rating.js only','Rating.js and Review.js only','All three'],a:2},
   {label:'Modules with an import statement',sel:['Rating.js only','App.js and Review.js only','All three'],a:1}],
 why:'Rating draws the stars. Every module exports its component; Rating uses no other component, so only Review (imports Rating) and App (imports Review) import.'},

/* ---------- 3 Events and state ---------- */
{id:'W5-N15',from:'new',sec:3,kind:'mcq',form:'Generated: output prediction',src:'book activity 5.9.2',ansFrom:'ours',
 prompt:'<p>Greeting is rendered as <code>&lt;Greeting name="Maria" /&gt;</code>. The user clicks Say Hey twice. What does the paragraph show?</p>'+ch5_q(['function Greeting(props) {','   let greeting = "Hi!";','   return (','      <div>','         <p>{greeting}</p>','         <button onClick={() => greeting = `Hey, ${props.name}!`}>','            Say Hey','         </button>','      </div>','   );','}']),
 o:['Hey, Maria!','Hey, Maria! after the second click only','Hi!','Nothing: the paragraph empties'],a:2,
 why:'The click assigns a plain variable. Nothing asks React to render again, so the paragraph keeps showing "Hi!".',
 whyNot:{0:'That needs a state setter: setGreeting(...).',1:'Clicking again only reassigns the same variable; still no render.',3:'The DOM is not touched at all.'}},

{id:'W5-N16',from:'new',sec:3,kind:'fill',form:'Generated: state trace',src:'book activity 5.9.3 (beyond book: stale value)',ansFrom:'ours',imp:1,keyWhy:'A setter schedules a render; the variable keeps its old value until then, and updaters chain.',
 prompt:'<p><code>count</code> starts at 0. The user clicks the button once.</p>'+ch5_q(['const [count, setCount] = useState(0);','function addThree() {','   setCount(count + 1);','   setCount(count + 1);','   setCount(count + 1);','   console.log(count);','}','// <p>{count}</p>  <button onClick={addThree}>']),
 parts:[{label:'Logged value',sel:['0','1','3','undefined'],a:0},{label:'Screen after the click',sel:['0','1','3','2'],a:1},{label:'Screen if each call were <code>setCount(prev => prev + 1)</code>',sel:['1','3','0','2'],a:1}],
 why:'All three calls use the same <code>count</code>, 0, so each asks for 1: the screen shows 1. The log runs before the re-render and prints 0. Updaters receive the latest value: 0 to 1 to 2 to 3.'},

{id:'W5-N17',from:'new',sec:3,kind:'mcq',form:'Generated: near-miss syntax',src:'book activity 5.9.5',ansFrom:'ours',
 prompt:'<p><code>movie</code> is <code>{ title: "Inception", rating: "PG-13", releaseYear: 2010 }</code>. Which call changes the rating to "PG" and the year to 1982 but keeps the title?</p>',
 o:['<code>setMovie({ rating: "PG", releaseYear: 1982 })</code>','<code>setMovie(prev => ({ rating: "PG", releaseYear: 1982, ...prev }))</code>','<code>setMovie(prev => ({ ...prev, title: "Tron" }))</code>','<code>setMovie(prev => ({ ...prev, rating: "PG", releaseYear: 1982 }))</code>'],a:3,
 why:'Spread the old object first, then override: later properties win.',
 whyNot:{0:'The setter replaces the object, so the title is lost.',1:'The spread comes last, so the old rating and year overwrite the new ones: nothing changes.',2:'This changes the title and keeps the rest, the opposite of what is asked.'}},

{id:'W5-N18',from:'new',sec:3,kind:'multi',form:'Generated: select all (zero, one or more)',src:'book activity 5.10.5',ansFrom:'ours',
 prompt:'<p>Which elements render <b>only</b> the "Account Information" heading? Select all that apply.</p>'+ch5_q(['function Account(props) {','   return (','      <>','         <h1>Account Information</h1>','         { props.balance > 0 &&','            <p>You owe ${props.balance}.</p>','         }','      </>','   );','}']),
 o:['<code>&lt;Account balance={0} /&gt;</code>','<code>&lt;Account /&gt;</code>','<code>&lt;Account balance={10.55} /&gt;</code>','<code>&lt;Account balance="0" /&gt;</code>','<code>&lt;Account balance={-5} /&gt;</code>'],a:[0,1,3,4],
 why:'The paragraph renders only when <code>balance &gt; 0</code> is true. 0, undefined (missing), "0" (converted to 0) and -5 all give false, and false renders nothing. Only 10.55 shows "You owe $10.55."'},

{id:'W5-N19',from:'new',sec:3,kind:'mcq',form:'Generated: output prediction',src:'book activity 5.10.5 (beyond book: 0 && renders 0)',ansFrom:'ours',imp:1,keyWhy:'cond && jsx renders nothing for false but renders 0 for 0.',
 prompt:'<p>What does <code>&lt;Cart count={0} /&gt;</code> render inside the div?</p>'+ch5_q(['function Cart(props) {','   return <div>{props.count && <p>You have items.</p>}</div>;','}']),
 o:['The digit 0','Nothing','You have items.','false'],a:0,
 why:'<code>0 &amp;&amp; x</code> evaluates to 0. React renders false, null and undefined as nothing, but a number is shown.',
 whyNot:{1:'That is what happens for false; 0 is a number, and numbers render.',2:'0 is falsy, so the paragraph is skipped.',3:'The expression is 0, not false, and React never prints the word false.'}},

/* ---------- 4 Forms ---------- */
{id:'W5-N20',from:'new',sec:4,kind:'fill',form:'Generated: state trace',src:'book activity 5.12.5 and figure 5.12.2',ansFrom:'ours',
 prompt:'<p>The form keeps all inputs in one object with <code>setInputs(values => ({...values, [name]: value}))</code> and <code>useState({})</code>. Its alert is <code>`Username: ${inputs.username}\\nEmail: ${inputs.email}`</code>.</p>',
 parts:[{label:'<code>inputs</code> when the form first loads',sel:['null','{}','{ username: "", email: "" }'],a:1},
   {label:'After typing <code>snoopy</code> as the username only',sel:['{ username: "snoopy" }','{ username: "snoopy", email: "" }','{}'],a:0},
   {label:'The alert\'s second line then',sel:['Email: ','Email: undefined','Email: null'],a:1}],
 why:'Each change adds or replaces one key, so only username exists. A missing key reads as undefined, and a template literal writes it as the word undefined.'},

{id:'W5-N21',from:'new',sec:4,kind:'mcq',form:'Generated: near-miss',src:'book activity 5.12.4',ansFrom:'ours',imp:1,keyWhy:'Controlled input = value from state + onChange that sets it.',
 prompt:'<p>A controlled input has <code>value={username}</code> and <code>onChange={(e) => setUsername(e.target.value)}</code>. A developer deletes the <code>onChange</code> attribute and keeps <code>value</code>. What happens when the user types?</p>',
 o:['The text appears, but the state stays ""','The input becomes uncontrolled and works as before','Nothing appears: the box ignores typing','React throws an error and the form stops rendering'],a:2,
 why:'The box always shows <code>username</code>, and nothing changes <code>username</code> any more: the field is read-only. React warns about a value without onChange.',
 whyNot:{0:'A controlled input shows only the state, so the typed text cannot appear.',1:'Removing value, not onChange, makes it uncontrolled.',3:'React only logs a warning in the console; the form keeps rendering and the box is read-only.'}},

/* ---------- 5 Fetching data ---------- */
{id:'W5-N22',from:'new',sec:5,kind:'order',form:'Generated: ordering',src:'book activity 5.17.4',ansFrom:'ours',
 prompt:'<p>App calls <code>useState([{ high: 0 }])</code> and has <code>useEffect(() => { ... fetchForecast(); }, [])</code>. Put what happens in order.</p>',
 items:['App renders "Day 1 high is 0."','The effect function runs and calls fetchForecast()','fetch sends the request and fetchForecast waits','response.json() turns the body into an object','setForecast(result.forecast) stores the five days','App renders "Day 1 high is 82."'],
 why:'An effect runs after the render. The fetch and json() are awaited in order, and only the setter causes the second render.'},

{id:'W5-N23',from:'new',sec:5,kind:'mcq',form:'Generated: edge case',src:'book activity 5.17.2 (beyond book: 404 does not throw)',ansFrom:'ours',
 prompt:'<p>The URL has a typo and the server answers 404. What happens?</p>'+ch5_q(['async function fetchForecast() {','   const response = await fetch(url);','   if (response.ok) {','      const result = await response.json();','      console.log("Day 1 high is " + result.forecast[0].high);','   }','}','fetchForecast();']),
 o:['fetch throws, and an uncaught error appears','Nothing is logged and no error appears','"Day 1 high is undefined" is logged','response.json() throws a SyntaxError'],a:1,
 why:'fetch resolves for any HTTP reply, 404 included; only a network failure rejects. <code>response.ok</code> is false, so the if block is skipped.',
 whyNot:{0:'A 404 is a reply, so the promise resolves.',2:'The if block never runs, so nothing is logged.',3:'json() is inside the skipped if block, so it is never called.'}},

{id:'W5-N24',from:'new',sec:5,kind:'multi',form:'Generated: select all (zero, one or more)',src:'book activity 5.17.5',ansFrom:'ours',imp:1,keyWhy:'Effects run after the render; the dependency array decides when they run again.',
 prompt:'<p>App has <code>const [zip, setZip] = useState("90210")</code>, a form whose submit handler calls <code>setZip(event.target.zip.value)</code>, and <code>useEffect(() => { ... }, [zip])</code>. The forecast for 90210 is showing. Which actions make the effect run again? Select all that apply.</p>',
 o:['Typing 10001 without clicking Submit','Typing 10001 and clicking Submit','Clicking Submit with 90210 typed in the box','Clicking Submit with the box empty','Clicking a forecast list item'],a:[1,3],
 why:'The effect runs again only when <code>zip</code> gets a different value. Typing changes no state; submitting 90210 sets the same value (no render); submitting an empty box sets zip to "", a change.'},

{id:'W5-N25',from:'new',sec:5,kind:'mcq',form:'Generated: booklet screen',src:'book activity 5.17.6',ansFrom:'ours',
 prompt:'<p>In the finished forecast app, the forecast for 90210 is showing. The user clears the ZIP box and clicks Submit. The API answers <code>{ "success": false, "error": "Invalid ZIP code." }</code>. What does the app show when it is done?</p>',
 o:['The heading for 90210, the error, and the old forecast','The heading for 90210 and the old forecast only','The heading with no ZIP, "Loading..." and no forecast','The heading with no ZIP, the error, and no forecast'],a:3,
 why:'<code>zip</code> becomes "", so the heading shows no ZIP. The effect clears the list with <code>setForecast([])</code>, sets the error from <code>result.error</code>, and sets isLoading back to false.',
 whyNot:{0:'The heading shows the zip state, which is now empty, and the old list was cleared.',1:'The submit did change zip, so the effect ran and cleared the list.',2:'"Loading..." shows only while isLoading is true; the effect sets it false at the end.'}},

/* ---------- written ---------- */
{id:'W5-W1',from:'new',sec:3,kind:'written',form:'Generated: code repair',src:'book activity 5.9.5',ansFrom:'ours',code:true,
 prompt:'<p>Clicking Change Title shows "Titanic, , " instead of "Titanic, PG-13, 2010". Fix <code>changeTitle</code>.</p>'+ch5_q(['const [movie, setMovie] = useState({','   title: "Inception", rating: "PG-13", releaseYear: 2010','});','function changeTitle() {','   setMovie({ title: "Titanic" });','}']),
 model:'<pre class="code">function changeTitle() {\n   setMovie(prevState => ({\n      ...prevState, title: "Titanic"\n   }));\n}</pre>',
 points:['The new object copies the old properties with the spread operator (...prevState or ...movie)','title: "Titanic" comes after the spread, so it overrides the old title','The object is passed to setMovie (directly or returned from an updater, with parentheses around the object literal)'],
 why:'A state setter replaces the whole object, so the old rating and year must be copied into the new one.'},

{id:'W5-W2',from:'new',sec:5,kind:'written',form:'Generated: code repair',src:'book activity 5.17.4',ansFrom:'ours',code:true,
 prompt:'<p>This App keeps sending requests to the weather API. Change it so it fetches only once, after the first render.</p>'+ch5_q(['useEffect(() => {','   async function fetchForecast() {','      const response = await fetch(url);','      if (response.ok) {','         const result = await response.json();','         setForecast(result.forecast);','      }','   }','   fetchForecast();','});']),
 model:'<pre class="code">useEffect(() => {\n   async function fetchForecast() { ... }\n   fetchForecast();\n}, []);</pre>',
 points:['Add an empty dependency array [] as useEffect\'s second argument','Explain: without it the effect runs after every render, and setForecast causes a new render each time'],
 why:'With no dependency array, every render runs the effect, whose setter renders again. <code>[]</code> means: run once, after the first render.'}
);
