/* SWE 363 Chapter 5: React. Live panels (web-live: js, server, dom and react modes), the weather API stand-in,
   the JSON explorer, the CORS header model, the XMLHttpRequest walk-through and the small static figures.
   Every panel opens on the textbook's own example values. Spine: ch5/STORY.md. */
var ch5_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
var ch5_WL=K.use('web-live');
function ch5_L(){return [].slice.call(arguments).join('\n')}

if(!document.getElementById('ch5-css')){var ch5_st=document.createElement('style');ch5_st.id='ch5-css';ch5_st.textContent=[
'.ch5-out{margin-top:8px}',
'.ch5-recap ol{margin:6px 0 0 1.2em;padding:0}.ch5-recap li{margin:6px 0}',
/* JSON explorer */
'.ch5-jx .ch5-bar{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin-bottom:8px;font:14px var(--f-ui)}',
'.ch5-jx .ch5-bar label{display:flex;gap:6px;align-items:center}',
'.ch5-jx pre{margin:0;font-size:13.5px;line-height:1.45}',
'.ch5-jx .ch5-v{border-radius:4px;transition:background .15s}',
'.ch5-jx .ch5-v.on{background:var(--accent-soft);box-shadow:0 0 0 2px var(--accent-soft),inset 0 -2px 0 var(--accent)}',
'.ch5-jres{margin-top:8px;font:14px/1.45 var(--f-ui)}',
'.ch5-jres table{border-collapse:collapse}.ch5-jres th{text-align:left;color:var(--muted);font-weight:600;padding:2px 12px 2px 0;font-size:13px}',
/* step walk-through */
'.ch5-wk .ch5-code{margin:0;font-size:12.5px;line-height:1.3;padding-top:5px;padding-bottom:5px}',
'.ch5-wk .ch5-code .ln{display:block;padding-left:4px;margin-left:-4px;border-radius:3px}',
'.ch5-wk .ch5-code .ln.hl{background:var(--accent-soft);box-shadow:inset 3px 0 0 var(--accent)}',
'.ch5-wk .ch5-side{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;margin-top:6px}',
'@media (max-width:560px){.ch5-wk .ch5-side{grid-template-columns:1fr}}',
'.ch5-page{border:1px solid var(--line);border-radius:8px;padding:5px 10px;font:13.5px/1.3 var(--f-ui);background:var(--card);min-height:3.2em}',
'.ch5-page h4{margin:0 0 2px;font-size:14.5px}.ch5-page p{margin:1px 0}',
'.ch5-lbl{font:600 12.5px var(--f-ui);color:var(--muted);margin:0 0 3px}',
'.ch5-wk .ch5-note{margin:6px 0 0;font:14px/1.4 var(--f-ui);min-height:2.8em}',
'.ch5-wk .ch5-nav{display:flex;gap:8px;align-items:center;margin-top:4px;font:13px var(--f-ui);color:var(--muted)}',
'.ch5-wk .ch5-nav button{font:600 13.5px var(--f-ui)}',
'.ch5-kv{border-collapse:collapse;font-size:13px}.ch5-kv th{text-align:left;font:600 12.5px var(--f-mono,monospace);color:var(--muted);padding:1px 10px 1px 0;vertical-align:top}.ch5-kv td code{word-break:break-all}',
/* sequence and flow pictures */
'.ch5-svg{display:block;width:100%;height:auto;color:var(--ink)}',
'.ch5-svg text{font:13px var(--f-ui);fill:currentColor}',
'.ch5-svg .mono{font:12.5px var(--f-mono,monospace)}',
'.ch5-svg .mut{fill:var(--muted)}',
'.ch5-svg .acc{fill:var(--accent)}',
'.ch5-svg .bad{fill:var(--bad,#b3261e)}.ch5-svg .ok{fill:var(--good,#1e7a43)}',
'.ch5-svg rect,.ch5-svg .ln{fill:none;stroke:currentColor;stroke-width:1.2}',
'.ch5-svg .life{stroke:var(--muted);stroke-dasharray:4 4;stroke-width:1}',
'.ch5-svg .msg{stroke:currentColor;stroke-width:1.4;fill:none}',
'.ch5-svg .ret{stroke:currentColor;stroke-width:1.4;fill:none;stroke-dasharray:6 4}',
'.ch5-svg .hot{stroke:var(--accent);stroke-width:2}',
'.ch5-svg rect.fill{fill:var(--card)}',
'.ch5-svg rect.soft{fill:var(--accent-soft);stroke:var(--accent)}',
'.ch5-cors .ch5-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:8px;font:14px var(--f-ui)}',
'.ch5-cors .ch5-bar label{display:flex;flex-wrap:wrap;gap:6px;align-items:center;min-width:0;max-width:100%}',
'.ch5-cors .ch5-bar select{max-width:100%;min-width:0}',
'@media (max-width:560px){.ch5-cors .ch5-bar label{display:grid;width:100%}.ch5-cors .ch5-bar select{width:100%}}',
'.ch5-cres{margin:6px 0 0;font:14px/1.45 var(--f-ui)}',
/* annotated URL */
'.ch5-url{font:14px/1.5 var(--f-mono,monospace);word-break:break-all;border:1px solid var(--line);border-radius:8px;padding:10px 12px;background:var(--card)}',
'.ch5-url span{border-bottom:2px solid var(--line);padding-bottom:1px}',
'.ch5-url .u1{border-color:var(--muted)}.ch5-url .u2,.ch5-url .u3{border-color:var(--accent)}.ch5-url .u4{border-color:var(--bad,#b3261e)}',
'.ch5-legend{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 12px;margin-top:10px;font:14px/1.4 var(--f-ui)}',
'.ch5-legend code{white-space:nowrap}',
/* acts map */
'.ch5-acts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:4px 0 2px}',
'.ch5-act{border:1px solid var(--line);border-radius:10px;padding:10px 11px;font:14px/1.4 var(--f-ui);background:var(--card);position:relative}',
'.ch5-act b{display:block;font-size:13px;color:var(--muted);font-weight:600;margin-bottom:3px}',
'.ch5-act .ch5-an{display:block;font-weight:650;color:var(--ink);margin-bottom:6px}',
'.ch5-act .ch5-ex{display:block;margin-top:7px;padding-top:6px;border-top:1px dashed var(--line);color:var(--muted);font-size:13px}',
'.ch5-act.lit{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent);background:var(--accent-soft)}',
'.ch5-act.dim{opacity:.55}',
'@media (max-width:760px){.ch5-acts{grid-template-columns:1fr}}',
'.ch5-tree{font:14px/1.5 var(--f-mono,monospace);margin:6px 0 0;padding:8px 12px;border:1px solid var(--line);border-radius:8px;background:var(--card)}'
].join('');document.head.appendChild(ch5_st)}

/* ---------- the weather API stand-in: the book's sample forecast, a rate limit, 00000 = server failure ---------- */
var ch5_HOST='weather.example.com',ch5_URL='https://'+ch5_HOST+'/weather.php';
var ch5_HOSTS={};ch5_HOSTS[ch5_HOST]='weather-api.js';
function ch5_apiCode(delay){var w=delay?['   setTimeout(() => {','',''] : null;
  var body=ch5_L(
'   count++;',
'   if (count > 100) {',
'      return res.json({ success: false, error: "Too many requests for this API key." });',
'   }',
'   if (req.query.zip === "00000") {',
'      return res.status(500).send("Server error");',
'   }',
'   if (/^\\d{5}$/.test(req.query.zip || "")) {',
'      res.json({ success: true, forecast: forecast });',
'   }',
'   else {',
'      res.json({ success: false, error: "Invalid ZIP code." });',
'   }');
  if(delay)body='   setTimeout(() => {\n'+body.split('\n').map(function(l){return '   '+l}).join('\n')+'\n   }, '+delay+');   // a slow network';
  return ch5_L(
'// weather-api.js: a stand-in for the weather web API at '+ch5_HOST,
'const express = require("express");',
'const cors = require("cors");',
'const app = express();',
'app.use(cors());   // answers with Access-Control-Allow-Origin: *',
'',
'const forecast = [',
'   { high: 82, low: 72, desc: "mostly sunny" },',
'   { high: 84, low: 72, desc: "cloudy" },',
'   { high: 80, low: 73, desc: "rain" },',
'   { high: 79, low: 72, desc: "rain" },',
'   { high: 88, low: 74, desc: "sunny" }',
'];',
'let count = 0;   // requests so far: the key allows 100',
'',
'app.get("/weather.php", (req, res) => {',
body,
'});',
'',
'app.listen(4000);')}
var ch5_API=ch5_apiCode(0),ch5_API_SLOW=ch5_apiCode(700);

/* ---------- the OpenWeatherMap stand-in (server mode, code hidden) ---------- */
var ch5_OWM=ch5_L(
'const express = require("express");',
'const app = express();',
'const KEY = "b1e6d0f2a9c84e7d";',
'app.get("/data/2.5/weather", (req, res) => {',
'   if (req.query.appid !== KEY) {',
'      return res.status(401).json({ cod: 401, message: "Invalid API key. Please see https://openweathermap.org/faq#error401 for more info." });',
'   }',
'   if (req.query.zip !== "90210") {',
'      return res.status(404).json({ cod: "404", message: "city not found" });',
'   }',
'   const m = req.query.units === "metric";',
'   res.json({ coord: { lon: -118.4, lat: 34.07 },',
'      weather: [{ id: 800, main: "Clear", description: "clear sky", icon: "01d" }],',
'      base: "cmc stations",',
'      main: { temp: m ? 24.23 : 75.61, pressure: 1017, humidity: 14, temp_min: m ? 21 : 69.8, temp_max: m ? 28 : 82.4 },',
'      wind: { speed: m ? 1.5 : 3.36 }, clouds: { all: 1 }, id: 5328041, name: "Beverly Hills", cod: 200 });',
'});',
'app.listen(3000);');

/* ---------- JSON (js mode) ---------- */
var ch5_JSTRICT_ROWS=['JSON.parse(\'[0, 1, 2]\')','JSON.parse(\'[0, 1, 2,]\')','JSON.parse(\'{"name": "Joe"}\')','JSON.parse("{\'name\': \'Joe\'}")','JSON.parse(\'{name: "Joe"}\')','JSON.parse(\'5\')','JSON.parse(\'null\')','JSON.parse(\'\')'];
var ch5_BOND=ch5_L(
'let bondStr = \'{"name":"James","age":35}\';',
'console.log(bondStr);',
'',
'let bondObj = JSON.parse(bondStr);',
'console.log("Happy birthday, " + bondObj.name);',
'',
'bondObj.age += 1;',
'bondStr = JSON.stringify(bondObj);',
'console.log(bondStr);');
var ch5_DROPS=ch5_L(
'const order = {',
'   item: "pizza",',
'   size: undefined,',
'   price: NaN,',
'   total: function() { return 9; },',
'   placed: new Date("2001-01-01")',
'};',
'console.log(JSON.stringify(order));',
'console.log(JSON.stringify([undefined, function() {}, 7]));',
'',
'const back = JSON.parse(JSON.stringify(order));',
'console.log(typeof back.placed);');
var ch5_OPTS=ch5_L(
'let data = { date: new Date("2010-10-10") };',
'let json = JSON.stringify(data);',
'console.log(json);',
'',
'// reviver: JSON.parse\'s second argument',
'let plain = JSON.parse(json);',
'let revived = JSON.parse(json, function(k, v) {',
'   if (k == "date") return new Date(v);',
'   return v;',
'});',
'console.log(typeof plain.date, revived.date instanceof Date);',
'',
'// replacer array: keep only the listed names',
'console.log(JSON.stringify({a:"one", b:"two", c:"three"}, ["a", "c"]));',
'',
'// spacer: newlines and indentation',
'console.log(JSON.stringify({a:{b:1, c:3}}, null, "  "));');

/* ---------- the fetch page (dom mode) ---------- */
var ch5_FETCH=ch5_L(
'async function fetchForecast() {',
'   const url = "'+ch5_URL+'?zip=90210";',
'   const response = await fetch(url);',
'   if (response.ok) {',
'      const result = await response.json();',
'      console.log("Day 1 high is " + result.forecast[0].high);',
'   }',
'};',
'',
'fetchForecast();');
var ch5_FETCH_HTML=ch5_L('<!DOCTYPE html>','<html lang="en">','<body>','   <p>Five day forecast: see the console.</p>','   <script src="forecast.js"><\/script>','</body>','</html>');

/* ---------- React: setup and JSX ---------- */
var ch5_P_HTML=ch5_L('<!DOCTYPE html>','<html lang="en">','   <head>','      <meta charset="utf-8">','      <title>React App</title>','   </head>','   <body>','      <div id="root"></div>','      <script type="module"','         src="index.js"><\/script>','   </body>','</html>');
var ch5_P_INDEX=ch5_L(
'import React from \'react\';',
'import ReactDOM from \'react-dom/client\';',
'import App from \'./App\';',
'',
'const root = ReactDOM.createRoot(',
'   document.getElementById(\'root\'));',
'root.render(',
'   <React.StrictMode>',
'      <App />',
'   </React.StrictMode>',
');');
var ch5_P_APP=ch5_L('import "./App.css";','','function App() {','   return <h1>Hello React!</h1>;','}','','export default App;');
var ch5_P_CSS=ch5_L('body {','   font-family: Georgia, serif;','   color: #1d4e89;','}');

var ch5_MARIA=ch5_L(
'function App() {',
'   const name = "Maria";',
'   const favColor = "green";',
'   return (',
'      <>',
'         <p className="intro">Hello, my name is {name}!</p>',
'         <p>My favorite color is {favColor}.</p>',
'      </>',
'   );',
'}',
'',
'export default App;');

var ch5_GREET_F=ch5_L(
'function Greeting() {',
'   return <h1>Hello!</h1>;',
'}',
'',
'function App() {',
'   return <Greeting />;',
'}',
'',
'export default App;');
var ch5_GREET_C=ch5_L(
'import React from "react";',
'',
'class Greeting extends React.Component {',
'   render() {',
'      return <h1>Hello!</h1>;',
'   }',
'}',
'',
'function App() {',
'   return <Greeting />;',
'}',
'',
'export default App;');
var ch5_GREET_LOW=ch5_GREET_F.replace('function Greeting() {','function greeting() {').replace('   return <Greeting />;','   return <greeting />;');

var ch5_PROPS=ch5_L(
'function Greeting(props) {',
'   return <h1>Hello, {props.name}!</h1>;',
'}',
'',
'function App() {',
'   return <Greeting name="Li" />;',
'}',
'',
'export default App;');

var ch5_RATING=ch5_L('function Rating(props) {','   return (','      <div>','         {props.stars}/4 stars','      </div>','   );','}','','export default Rating;');
var ch5_REVIEW=ch5_L('import Rating from "./Rating.js";','','function Review(props) {','   return (','      <div className="Review">','         <div>','            Review by {props.username}','         </div>','         <Rating stars={props.rating} />','         <div>','            {props.text}','         </div>','      </div>','   );','}','','export default Review;');
var ch5_REVAPP=ch5_L('import Review from "./Review.js";','','function App() {','   return (','      <Review username="mrodriguez"','         rating={3}','         text="Amazing burgers!" />','   );','}','','export default App;');

/* ---------- events and state ---------- */
var ch5_HELLO=ch5_L(
'function Greeting(props) {',
'   function helloClick() {',
'      alert(`Hello, ${props.name}!`);',
'   }',
'',
'   return (',
'      <button onClick={helloClick}>',
'         Say Hello',
'      </button>',
'   );',
'}',
'',
'function App() {',
'   return <Greeting name="Jose" />;',
'}',
'',
'export default App;');
var ch5_TARGET=ch5_L(
'function Greeting(props) {',
'   function greetClick(event) {',
'      const greeting = event.target.id === "helloBtn"',
'         ? "Hello" : "Hey";',
'      alert(`${greeting}, ${props.name}!`);',
'   }',
'',
'   return (',
'      <div>',
'         <button id="helloBtn" onClick={greetClick}>',
'            Say Hello',
'         </button>',
'         <button id="heyBtn" onClick={greetClick}>',
'            Say Hey',
'         </button>',
'      </div>',
'   );',
'}',
'',
'function App() {',
'   return <Greeting name="Jose" />;',
'}',
'',
'export default App;');
var ch5_ARGS=ch5_L(
'function Greeting(props) {',
'   function greetClick(greeting) {',
'      alert(`${greeting}, ${props.name}!`);',
'   }',
'',
'   return (',
'      <div>',
'         <button id="helloBtn" onClick={() => greetClick("Hello")}>',
'            Say Hello',
'         </button>',
'         <button id="heyBtn" onClick={() => greetClick("Hey")}>',
'            Say Hey',
'         </button>',
'      </div>',
'   );',
'}',
'',
'function App() {',
'   return <Greeting name="Jose" />;',
'}',
'',
'export default App;');

var ch5_STATE_PLAIN=ch5_L(
'function Greeting(props) {',
'   let greeting = "Hi!";',
'',
'   return (',
'      <div>',
'         <p>',
'            {greeting}',
'         </p>',
'         <button id="hello" onClick={() => greeting = `Hello, ${props.name}!`}>',
'            Say Hello',
'         </button>',
'         <button id="hey" onClick={() => greeting = `Hey, ${props.name}!`}>',
'            Say Hey',
'         </button>',
'      </div>',
'   );',
'}',
'',
'function App() {',
'   return <Greeting name="Maria" />;',
'}',
'',
'export default App;');
var ch5_STATE_USE=ch5_STATE_PLAIN.replace('function Greeting(props) {','import { useState } from "react";\n\nfunction Greeting(props) {')
  .replace('   let greeting = "Hi!";','   const [greeting, setGreeting] = useState("Hi!");')
  .replace('onClick={() => greeting = `Hello, ${props.name}!`}','onClick={() => setGreeting(`Hello, ${props.name}!`)}')
  .replace('onClick={() => greeting = `Hey, ${props.name}!`}','onClick={() => setGreeting(`Hey, ${props.name}!`)}');

var ch5_COUNT=ch5_L(
'import { useState } from "react";',
'',
'function App() {',
'   const [count, setCount] = useState(0);',
'',
'   function addThree() {',
'      setCount(count + 1);',
'      setCount(count + 1);',
'      setCount(count + 1);',
'      console.log("count is " + count);',
'   }',
'',
'   return (',
'      <>',
'         <p>Count: {count}</p>',
'         <button id="add" onClick={addThree}>Add 3</button>',
'      </>',
'   );',
'}',
'',
'export default App;');
var ch5_COUNT_UPD=ch5_COUNT.split('      setCount(count + 1);').join('      setCount(prev => prev + 1);');

var ch5_MOVIE=ch5_L(
'import { useState } from "react";',
'',
'function Movie() {',
'   const [movie, setMovie] = useState({',
'      title: "Inception",',
'      rating: "PG-13",',
'      releaseYear: 2010',
'   });',
'',
'   function changeTitle() {',
'      setMovie(prevState => ({',
'         ...prevState, title: "Titanic"',
'      }));',
'   }',
'',
'   return (',
'      <>',
'         <h1>Favorite Movie</h1>',
'         <p>',
'            {movie.title}, {movie.rating}, {movie.releaseYear}',
'         </p>',
'         <button id="change" onClick={changeTitle}>',
'            Change Title',
'         </button>',
'      </>',
'   );',
'}',
'',
'export default Movie;');
var ch5_MOVIE_BAD=ch5_MOVIE.replace(ch5_L('      setMovie(prevState => ({','         ...prevState, title: "Titanic"','      }));'),ch5_L('      setMovie({ title: "Captain Marvel" });','',''));

/* ---------- conditional rendering ---------- */
var ch5_LIGHT=ch5_L(
'function Light(props) {',
'   if (props.on) {',
'      return <p>Light is on!</p>;',
'   }',
'   else {',
'      return <p>Light is off.</p>;',
'   }',
'}',
'',
'function App() {',
'   return (',
'      <Light on={true} />',
'   );',
'}',
'',
'export default App;');
var ch5_LIGHT_T=ch5_LIGHT.replace(ch5_L('   if (props.on) {','      return <p>Light is on!</p>;','   }','   else {','      return <p>Light is off.</p>;','   }'),
  ch5_L('   return (','      <>','         { props.on ?','            <p>Light is on!</p>','         :','            <p>Light is off.</p>','         }','      </>','   );'));
var ch5_ACCT=ch5_L(
'function Account(props) {',
'   return (',
'      <>',
'         <h1>Account Information</h1>',
'         { props.balance &&',
'            <p>You owe ${props.balance}.</p>',
'         }',
'      </>',
'   );',
'}',
'',
'function App() {',
'   return <Account balance={0} />;',
'}',
'',
'export default App;');
var ch5_ACCT_OK=ch5_ACCT.replace('         { props.balance &&','         { props.balance > 0 &&');

/* ---------- forms ---------- */
var ch5_REG=ch5_L(
'function RegistrationForm() {',
'   function handleSubmit(event) {',
'      event.preventDefault();',
'      const form = event.target;',
'      alert(`Username: ${form.username.value}`);',
'   }',
'',
'   return (',
'      <form onSubmit={handleSubmit}>',
'         <p>',
'            <label htmlFor="username">',
'               Username?',
'            </label>',
'            <input',
'               type="text"',
'               id="username" />',
'         </p>',
'         <input type="submit" value="Register" />',
'      </form>',
'   );',
'}',
'',
'export default RegistrationForm;');
var ch5_REG_C=ch5_L(
'import { useState } from "react";',
'',
'function RegistrationForm() {',
'   const [username, setUsername] = useState("");',
'',
'   function handleSubmit(event) {',
'      event.preventDefault();',
'      alert(`Username: ${username}`);',
'   }',
'',
'   return (',
'      <form onSubmit={handleSubmit}>',
'         <p>',
'            <label htmlFor="username">',
'               Username?',
'            </label>',
'            <input',
'               type="text"',
'               id="username"',
'               value={username}',
'               onChange={(e) => setUsername(e.target.value)} />',
'         </p>',
'         <input type="submit" value="Register" />',
'      </form>',
'   );',
'}',
'',
'export default RegistrationForm;');
var ch5_REG_RO=ch5_REG_C.replace(ch5_L('               value={username}','               onChange={(e) => setUsername(e.target.value)} />'),ch5_L('               value={username} />',''));
var ch5_REG_NS=ch5_REG_C.replace('onChange={(e) => setUsername(e.target.value)} />','onChange={(e) => setUsername(e.target.value.replace(/\\s/g, ""))} />');

var ch5_MULTI=ch5_L(
'import { useState } from "react";',
'',
'function RegistrationForm() {',
'   const [inputs, setInputs] = useState({});',
'',
'   function handleSubmit(event) {',
'      event.preventDefault();',
'      alert(`Username: ${inputs.username}\\nEmail: ${inputs.email}`);',
'   }',
'',
'   function handleChange(event) {',
'      const name = event.target.name;',
'      const value = event.target.value;',
'      setInputs(values => ({...values, [name]: value}));',
'   }',
'',
'   return (',
'      <form onSubmit={handleSubmit}>',
'         <p>',
'            <label htmlFor="username">Username?</label>',
'            <input type="text" id="username"',
'               name="username"',
'               value={inputs.username || ""}',
'               onChange={handleChange} />',
'         </p>',
'         <p>',
'            <label htmlFor="email">Email?</label>',
'            <input type="text" id="email"',
'               name="email"',
'               value={inputs.email || ""}',
'               onChange={handleChange} />',
'         </p>',
'         <input type="submit" value="Register" />',
'         {/* shown only so you can watch the state */}',
'         <pre>inputs = {JSON.stringify(inputs)}</pre>',
'      </form>',
'   );',
'}',
'',
'export default RegistrationForm;');
var ch5_MULTI_ALL=ch5_L(
'import { useState } from "react";',
'',
'function RegistrationForm() {',
'   const [inputs, setInputs] = useState({',
'      shirtSize: "Medium",',
'      notifications: true',
'   });',
'',
'   function handleSubmit(event) {',
'      event.preventDefault();',
'      alert(`Username: ${inputs.username}\\n` +',
'            `Email: ${inputs.email}\\n` +',
'            `Shirt size: ${inputs.shirtSize}\\n` +',
'            `Notifications: ${inputs.notifications}\\n` +',
'            `Bio: ${inputs.bio}`);',
'   }',
'',
'   function handleChange(event) {',
'      const name = event.target.name;',
'      const value = event.target.type === "checkbox" ?',
'         event.target.checked : event.target.value;',
'      setInputs(values => ({...values, [name]: value}));',
'   }',
'',
'   return (',
'      <form onSubmit={handleSubmit}>',
'         <p><label htmlFor="username">Username?</label>',
'            <input type="text" id="username" name="username"',
'               value={inputs.username || ""} onChange={handleChange} /></p>',
'         <p><label htmlFor="email">Email?</label>',
'            <input type="text" id="email" name="email"',
'               value={inputs.email || ""} onChange={handleChange} /></p>',
'         <p><label htmlFor="shirtSize">Shirt size?</label>',
'            <select id="shirtSize" name="shirtSize"',
'               value={inputs.shirtSize} onChange={handleChange}>',
'               <option value="Small">Small</option>',
'               <option value="Medium">Medium</option>',
'               <option value="Large">Large</option>',
'            </select></p>',
'         <p><label htmlFor="notifications">Receive notifications?</label>',
'            <input type="checkbox" id="notifications" name="notifications"',
'               checked={inputs.notifications} onChange={handleChange} /></p>',
'         <p><label htmlFor="bio">Short bio?</label>',
'            <textarea id="bio" name="bio"',
'               value={inputs.bio || ""} onChange={handleChange} /></p>',
'         <input type="submit" value="Register" />',
'         {/* shown only so you can watch the state */}',
'         <pre>inputs = {JSON.stringify(inputs)}</pre>',
'      </form>',
'   );',
'}',
'',
'export default RegistrationForm;');

/* ---------- fetching inside React ---------- */
var ch5_EFFECT=ch5_L(
'import { useEffect, useState } from "react";',
'',
'function App() {',
'   const [forecast, setForecast] = useState([{ high: 0 }]);',
'',
'   useEffect(() => {',
'      async function fetchForecast() {',
'         const url = "'+ch5_URL+'?zip=90210";',
'         const response = await fetch(url);',
'         if (response.ok) {',
'            const result = await response.json();',
'            if (result.success) {',
'               setForecast(result.forecast);',
'            }',
'         }',
'      }',
'      fetchForecast();',
'   }, []);',
'',
'   return (',
'      <p>Day 1 high is {forecast[0].high}.</p>',
'   );',
'}',
'',
'export default App;');
var ch5_EFFECT_NONE=ch5_EFFECT.replace('   }, []);','   });');

var ch5_ZIP=ch5_L(
'import { useEffect, useState } from "react";',
'',
'function App() {',
'   const [forecast, setForecast] = useState([]);',
'   const [zip, setZip] = useState("90210");',
'',
'   function handleSubmit(event) {',
'      event.preventDefault();',
'      setZip(event.target.zip.value);',
'   }',
'',
'   useEffect(() => {',
'      async function fetchForecast() {',
'         const url = `'+ch5_URL+'?zip=${zip}`;',
'         const response = await fetch(url);',
'         if (response.ok) {',
'            const result = await response.json();',
'            if (result.success) {',
'               setForecast(result.forecast);',
'            }',
'         }',
'      }',
'      fetchForecast();',
'   }, [zip]);',
'',
'   return (',
'      <>',
'         <h1>Five Day Weather Forecast For {zip}</h1>',
'         <form onSubmit={handleSubmit}>',
'            <input type="number" id="zip" />',
'            <button type="submit">Submit</button>',
'         </form>',
'         <ol>',
'            {forecast.map((day, index) => (',
'               <li key={index}>',
'                  High: {day.high}, Low: {day.low}, Desc: {day.desc}',
'               </li>',
'            ))}',
'         </ol>',
'      </>',
'   );',
'}',
'',
'export default App;');

var ch5_FULL=ch5_L(
'import { useEffect, useState } from "react";',
'import "./App.css";',
'',
'function App() {',
'   const [forecast, setForecast] = useState([]);',
'   const [zip, setZip] = useState("90210");',
'   const [isLoading, setIsLoading] = useState(false);',
'   const [errorMessage, setErrorMessage] = useState("");',
'',
'   function handleSubmit(event) {',
'      event.preventDefault();',
'      setZip(event.target.zip.value);',
'   }',
'',
'   useEffect(() => {',
'      async function fetchForecast() {',
'         setIsLoading(true);',
'         setErrorMessage("");',
'         setForecast([]);',
'         const url = `'+ch5_URL+'?zip=${zip}`;',
'         const response = await fetch(url);',
'         if (response.ok) {',
'            const result = await response.json();',
'            if (result.success) {',
'               setForecast(result.forecast);',
'            }',
'            else {',
'               setErrorMessage(result.error);',
'            }',
'         }',
'         else {',
'            setErrorMessage("Error in the response.");',
'         }',
'         setIsLoading(false);',
'      }',
'      fetchForecast();',
'   }, [zip]);',
'',
'   return (',
'      <>',
'         <h1>Five Day Weather Forecast For {zip}</h1>',
'         <form onSubmit={handleSubmit}>',
'            <input type="number" id="zip" />',
'            <button type="submit">Submit</button>',
'         </form>',
'         {errorMessage.length > 0 && <p>{errorMessage}</p>}',
'         {isLoading ? (',
'            <p>Loading...</p>',
'         ) : (',
'            <ol>',
'               {forecast.map((day, index) => (',
'                  <li key={index}>',
'                     High: {day.high}, Low: {day.low}, Desc: {day.desc}',
'                  </li>',
'               ))}',
'            </ol>',
'         )}',
'      </>',
'   );',
'}',
'',
'export default App;');
var ch5_FULL_CSS=ch5_L('body {','   font-family: system-ui, sans-serif;','}','h1 {','   font-size: 1.3em;','}');
var ch5_FULL_INDEX=ch5_L('import React from "react";','import ReactDOM from "react-dom/client";','import App from "./App";','','const root = ReactDOM.createRoot(document.getElementById("root"));','root.render(<App />);');

/* ---------- static figures ---------- */
function ch5_esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function ch5_fig(id,html,caption){var h=document.getElementById(id);if(!h)return null;FIGK.figure(h,{html:html,caption:caption||''});return h}
var ch5_ARROWDEF='<defs><marker id="ch5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker><marker id="ch5-ahA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--accent)"/></marker></defs>';

/* two paths to a third-party API */
function ch5_paths(){ch5_fig('ch5-paths',
 '<svg class="ch5-svg" viewBox="0 0 460 250" role="img" aria-label="The web server or the browser can call the third-party API">'+ch5_ARROWDEF+
 '<rect x="4" y="20" width="140" height="60" rx="8" class="fill"/><text x="74" y="45" text-anchor="middle">Browser</text><text x="74" y="64" text-anchor="middle" class="mut">the user (second)</text>'+
 '<rect x="4" y="170" width="140" height="60" rx="8" class="fill"/><text x="74" y="195" text-anchor="middle">Web server</text><text x="74" y="214" text-anchor="middle" class="mut">your app (first)</text>'+
 '<rect x="310" y="95" width="140" height="60" rx="8" class="soft"/><text x="380" y="120" text-anchor="middle">Weather API</text><text x="380" y="139" text-anchor="middle" class="mut">a third party</text>'+
 '<path class="msg hot" d="M144 45 C 220 45, 250 100, 306 112" marker-end="url(#ch5-ahA)"/><text x="196" y="40" class="acc">this chapter</text>'+
 '<path class="msg" d="M144 200 C 220 200, 250 150, 306 140" marker-end="url(#ch5-ah)"/>'+
 '<path class="msg" d="M74 168 L74 84" marker-end="url(#ch5-ah)"/><text x="82" y="130" class="mut">page</text></svg>',
 'Either side may call the API. From the browser, the request (key included) is visible to the user.')}

/* annotated URL */
function ch5_urlfig(){ch5_fig('ch5-url',
 '<div class="ch5-url"><span class="u1">http://api.openweathermap.org/data/2.5/weather</span>?<span class="u2">zip=90210</span>&amp;<span class="u3">units=imperial</span>&amp;<span class="u4">appid=APIKEY</span></div>'+
 '<div class="ch5-legend"><code>endpoint</code><span>the API\'s URL: which data (current weather)</span>'+
 '<code>zip</code><span>five digit US ZIP code</span>'+
 '<code>units</code><span><code>standard</code>, <code>metric</code> (Celsius) or <code>imperial</code> (Fahrenheit)</span>'+
 '<code>appid</code><span>the developer\'s API key, sent with every request</span></div>',
 'Parameters travel in the query string after the ?, joined with &amp;.')}

/* journey for the opener slide: where 82 comes from */
function ch5_route(){ch5_fig('ch5-route',
 '<svg class="ch5-svg" viewBox="0 0 460 150" role="img" aria-label="Weather API sends JSON text; React turns it into the screen">'+ch5_ARROWDEF+
 '<rect x="6" y="40" width="118" height="62" rx="8" class="fill"/><text x="65" y="66" text-anchor="middle">Weather API</text><text x="65" y="86" text-anchor="middle" class="mut">another server</text>'+
 '<rect x="171" y="40" width="118" height="62" rx="8" class="fill"/><text x="230" y="66" text-anchor="middle" class="mono">{"high":82,...}</text><text x="230" y="86" text-anchor="middle" class="mut">JSON text</text>'+
 '<rect x="336" y="40" width="118" height="62" rx="8" class="soft"/><text x="395" y="66" text-anchor="middle">React screen</text><text x="395" y="86" text-anchor="middle" class="mut">Day 1 high is 82.</text>'+
 '<path class="msg" d="M124 71 L167 71" marker-end="url(#ch5-ah)"/><path class="msg" d="M289 71 L332 71" marker-end="url(#ch5-ah)"/>'+
 '<text x="65" y="128" text-anchor="middle" class="mut">Part A</text><text x="230" y="128" text-anchor="middle" class="mut">Part A</text><text x="395" y="128" text-anchor="middle" class="mut">Parts B and C</text></svg>',
 'One number, three stops. Each part of the chapter explains one arrow.')}

/* the root and the virtual DOM */
function ch5_vdom(){ch5_fig('ch5-vdom',
 '<svg class="ch5-svg" viewBox="0 0 460 200" role="img" aria-label="render changes the virtual DOM, then React updates the browser DOM">'+ch5_ARROWDEF+
 '<rect x="6" y="20" width="200" height="44" rx="8" class="fill"/><text x="106" y="47" text-anchor="middle" class="mono">root.render(&lt;h1&gt;...)</text>'+
 '<rect x="254" y="20" width="200" height="66" rx="8" class="soft"/><text x="354" y="40" text-anchor="middle" class="mut">virtual DOM (in memory)</text><text x="354" y="60" text-anchor="middle" class="mono">div#root</text><text x="354" y="78" text-anchor="middle" class="mono">└ h1: Hello React!</text>'+
 '<rect x="254" y="120" width="200" height="66" rx="8" class="fill"/><text x="354" y="140" text-anchor="middle" class="mut">browser DOM</text><text x="354" y="160" text-anchor="middle" class="mono">div#root</text><text x="354" y="178" text-anchor="middle" class="mono">└ h1: Hello React!</text>'+
 '<rect x="6" y="120" width="200" height="66" rx="8" class="fill"/><text x="106" y="148" text-anchor="middle" style="font-size:20px;font-weight:700">Hello React!</text><text x="106" y="172" text-anchor="middle" class="mut">what the user sees</text>'+
 '<path class="msg" d="M206 42 L250 42" marker-end="url(#ch5-ah)"/><text x="228" y="34" text-anchor="middle" class="mut">1</text>'+
 '<path class="msg" d="M354 86 L354 116" marker-end="url(#ch5-ah)"/><text x="344" y="106" text-anchor="end" class="mut">2 only the changes</text>'+
 '<path class="msg" d="M254 153 L210 153" marker-end="url(#ch5-ah)"/></svg>',
 'Your code changes the virtual DOM; React then makes the browser DOM match it.')}

/* JSX to createElement */
function ch5_jsxfig(){ch5_fig('ch5-jsx',
 '<p class="ch5-lbl">You write (JSX)</p><pre class="code">'+ch5_esc('const h1 = <h1>Hello JSX!</h1>;\nconst p = <p className="note">Hi, {name}!</p>;')+'</pre>'+
 '<p class="ch5-lbl" style="margin-top:10px">Babel transpiles it to (JavaScript)</p><pre class="code">'+ch5_esc('const h1 = React.createElement(\'h1\', null, \'Hello JSX!\');\nconst p = React.createElement(\'p\', { className: "note" }, "Hi, ", name, "!");')+'</pre>',
 'Tags become function calls; attributes become an object; {name} becomes an ordinary argument.')}

/* ---------- JSON explorer: one select of paths over the John Doe object ---------- */
var ch5_JX=[
 {p:'data.name',k:'name',t:'string',v:'"John Doe"'},
 {p:'data.vehicles',k:'vehicles',t:'array (2 objects)',v:'[{...}, {...}]'},
 {p:'data.vehicles[0].make',k:'v0make',t:'string',v:'"Ford"'},
 {p:'data.vehicles[1].color',k:'v1color',t:'string',v:'"red"'},
 {p:'data.vehicles.length',k:'vehicles',t:'number',v:'2'},
 {p:'data.married',k:'married',t:'boolean',v:'false'},
 {p:'data.known_associates',k:'ka',t:'array (empty)',v:'[]'},
 {p:'data.notes',k:'notes',t:'null',v:'null'},
 {p:'data.age',k:'',t:'(not in the JSON)',v:'undefined'}];
function ch5_jxText(){function v(k,s){return '<span class="ch5-v" data-k="'+k+'">'+s+'</span>'}
  return ch5_esc('{\n   "name": ').replace(/$/,'')+v('name','"John Doe"')+',\n   "vehicles": '+v('vehicles','[\n      {\n         "make": '+v('v0make','"Ford"')+',\n         "model": "F-150",\n         "color": "white"\n      },\n      {\n         "make": "Toyota",\n         "model": "Camry",\n         "color": '+v('v1color','"red"')+'\n      }\n   ]')+
   ',\n   "married": '+v('married','false')+',\n   "previous_customer": true,\n   "known_associates": '+v('ka','[]')+',\n   "notes": '+v('notes','null')+'\n}'}
function ch5_jx(){var host=document.getElementById('ch5-jx');if(!host)return;
  FIGK.figure(host,{html:'<div class="ch5-jx"><div class="ch5-bar"><label>Read <select class="in">'+ch5_JX.map(function(x,i){return '<option value="'+i+'">'+x.p+'</option>'}).join('')+'</select></label></div>'+
    '<pre class="code" data-lang="plain">'+ch5_jxText()+'</pre><div class="ch5-jres" aria-live="polite"></div></div>',
    caption:'<code>let data = JSON.parse(text);</code> then read any path. Objects use names, arrays use indexes from 0.'});
  var sel=host.querySelector('select'),out=host.querySelector('.ch5-jres');sel.value='2';
  function draw(){var x=ch5_JX[+sel.value];[].forEach.call(host.querySelectorAll('.ch5-v'),function(e){e.classList.toggle('on',e.dataset.k===x.k)});
    out.innerHTML='<table><tr><th>Expression</th><td><code>'+x.p+'</code></td></tr><tr><th>Value</th><td><code>'+ch5_esc(x.v)+'</code></td></tr><tr><th>Type</th><td>'+x.t+'</td></tr></table>'+
      (x.k===''?'<p style="margin:6px 0 0">A name that is not in the JSON reads as <code>undefined</code>, while <code>notes</code> is really there and holds <code>null</code>.</p>':'')}
  sel.onchange=draw;draw()}

/* ---------- CORS: the API's reply header decides whether the script gets the data ---------- */
var ch5_CORS=[
 {h:'Access-Control-Allow-Origin: *',ok:true,why:'<code>*</code> means any origin may read the reply. The browser hands the JSON to the script.'},
 {h:'Access-Control-Allow-Origin: http://mywebsite.com',ok:true,why:'The value repeats the request\'s <code>Origin</code>, so this page may read the reply.'},
 {h:'Access-Control-Allow-Origin: http://other.com',ok:false,why:'The API allows a different origin. The browser blocks the reply, and the script sees a network error.'},
 {h:'(no Access-Control-Allow-Origin header)',ok:false,why:'An API that does not support CORS sends no such header. The browser blocks the reply even though the server sent 200.'}];
function ch5_cors(){var host=document.getElementById('ch5-cors');if(!host)return;
  FIGK.figure(host,{html:'<div class="ch5-cors"><div class="ch5-bar"><label>The API answers with <select class="in">'+ch5_CORS.map(function(x,i){return '<option value="'+i+'">'+ch5_esc(x.h)+'</option>'}).join('')+'</select></label></div><div class="ch5-cd"></div><p class="ch5-cres" aria-live="polite"></p></div>',
    caption:'The browser adds <code>Origin</code> by itself because the page and the API have different domains.'});
  var sel=host.querySelector('select'),d=host.querySelector('.ch5-cd'),out=host.querySelector('.ch5-cres');
  function draw(){var x=ch5_CORS[+sel.value];
    d.innerHTML='<svg class="ch5-svg" viewBox="0 0 460 236" role="img" aria-label="Sequence: request with Origin, response with or without Access-Control-Allow-Origin">'+ch5_ARROWDEF+
     '<rect x="2" y="4" width="196" height="44" rx="6" class="fill"/><text x="100" y="22" text-anchor="middle">Browser</text><text x="100" y="40" text-anchor="middle" class="mut">page from mywebsite.com</text>'+
     '<rect x="262" y="4" width="196" height="44" rx="6" class="fill"/><text x="360" y="22" text-anchor="middle">Weather API</text><text x="360" y="40" text-anchor="middle" class="mut">api.openweathermap.org</text>'+
     '<path class="life" d="M100 48 L100 232"/><path class="life" d="M360 48 L360 232"/>'+
     '<path class="msg" d="M100 92 L356 92" marker-end="url(#ch5-ah)"/><text x="108" y="66" class="mono">GET /data/2.5/weather?zip=...</text><text x="108" y="84" class="mono acc">Origin: http://mywebsite.com</text>'+
     '<path class="ret" d="M360 156 L104 156" marker-end="url(#ch5-ah)"/><text x="352" y="130" text-anchor="end" class="mono">200 OK  {"coord": ...}</text><text x="352" y="148" text-anchor="end" class="mono '+(x.ok?'ok':'bad')+'" style="font-size:'+(x.h.length>40?10.5:12.5)+'px">'+ch5_esc(x.h)+'</text>'+
     '<rect x="16" y="176" width="300" height="50" rx="8" class="'+(x.ok?'soft':'fill')+'"/><text x="28" y="197" class="'+(x.ok?'ok':'bad')+'">'+(x.ok?'Script receives the JSON':'Browser blocks the reply')+'</text><text x="28" y="216" class="mut">'+(x.ok?'the load event fires, status 200':'the script cannot read it')+'</text></svg>';
    out.innerHTML=x.why}
  sel.onchange=draw;draw()}

/* ---------- XMLHttpRequest walk-through: opens complete, then step by step ---------- */
var ch5_XHR=[
'getWeather(90210);',
'',
'function getWeather(zip) {',
'   let endpoint = "https://api.openweathermap.org/data/2.5/weather";',
'   let apiKey = "APIKEY";',
'   let queryString = "zip=" + zip + "&units=imperial&appid=" + apiKey;',
'   let url = endpoint + "?" + queryString;',
'',
'   let xhr = new XMLHttpRequest();',
'   xhr.addEventListener("load", responseReceivedHandler);',
'   xhr.responseType = "json";',
'   xhr.open("GET", url);',
'   xhr.send();',
'}',
'',
'function responseReceivedHandler() {',
'   let weatherInfo = document.getElementById("weather");',
'   if (this.status === 200) {',
'      weatherInfo.innerHTML =',
'       "<p>Current temp: " + this.response.main.temp + " &deg;F</p>" +',
'       "<p>Desc: " + this.response.weather[0].description + "</p>" +',
'       "<p>Humidity: " + this.response.main.humidity + "%</p>";',
'   } else {',
'      weatherInfo.innerHTML = "Weather data unavailable.";',
'   }',
'}'];
var ch5_PG0='<h4>Weather for 90210</h4>',ch5_PG1=ch5_PG0+'<p>Current temp: 75.61 °F</p><p>Desc: clear sky</p><p>Humidity: 14%</p>';
var ch5_XSTEPS=[
 {l:[1],pg:ch5_PG0,st:{zip:'90210'},n:'The page calls <code>getWeather(90210)</code>. The page shows only its heading so far.'},
 {l:[4,5,6,7],pg:ch5_PG0,st:{url:'https://api.openweathermap.org/data/2.5/weather?zip=90210&units=imperial&appid=APIKEY'},n:'Four lines build the URL: endpoint, then <code>?</code>, then the query string. To get Celsius you edit <code>queryString</code>; to use a real key you edit <code>apiKey</code>.'},
 {l:[9,10],pg:ch5_PG0,st:{'xhr.status':'0','handler':'registered, not run'},n:'The request object is created and the handler is <b>registered</b>, not called: it will run later, when the <code>load</code> event fires.'},
 {l:[11],pg:ch5_PG0,st:{'xhr.responseType':'"json"'},n:'<code>responseType = "json"</code> asks the browser to parse the reply, so <code>this.response</code> will be an object. Without this line it is the raw JSON text, a string you would pass to <code>JSON.parse</code> yourself.'},
 {l:[12,13],pg:ch5_PG0,st:{request:'GET sent',getWeather:'returned'},n:'<code>open</code> and <code>send</code> send the GET. The request is asynchronous: <code>getWeather</code> returns at once and the page keeps working while the reply travels.'},
 {l:[16,17,18],pg:ch5_PG0,st:{'this':'xhr','this.status':'200'},n:'The reply arrives, <code>load</code> fires, and the handler runs with <code>this</code> set to the request. The status is 200, so the first branch runs.'},
 {l:[19,20,21,22],pg:ch5_PG1,st:{'this.response.main.temp':'75.61','this.response.main.humidity':'14'},n:'Values are read from the parsed object: <code>this.response.main.temp</code>, <code>this.response.weather[0].description</code>. Wind speed would be <code>this.response.wind.speed</code>.'},
 {l:[23,24],pg:'<h4>Weather for 90210</h4><p>Weather data unavailable.</p>',st:{call:'getWeather("test")','this.status':'404'},n:'Now call <code>getWeather("test")</code>. The API answers 404 (no such ZIP), so the <code>else</code> branch writes "Weather data unavailable." No exception is thrown.'}];
function ch5_xhr(){var host=document.getElementById('ch5-xhr');if(!host)return;
  FIGK.figure(host,{html:'<div class="ch5-wk"><pre class="code ch5-code" data-lang="plain"></pre><div class="ch5-side"><div><p class="ch5-lbl">The page</p><div class="ch5-page" id="weather-pg"></div></div><div><p class="ch5-lbl">Values now</p><div class="ch5-vals"></div></div></div><p class="ch5-note" aria-live="polite"></p><div class="ch5-nav"></div></div>',
    caption:''});
  var code=host.querySelector('.ch5-code'),pg=host.querySelector('.ch5-page'),vals=host.querySelector('.ch5-vals'),note=host.querySelector('.ch5-note'),nav=host.querySelector('.ch5-nav'),k=-1;
  function kv(o){return '<table class="ch5-kv">'+Object.keys(o).map(function(n){return '<tr><th scope="row">'+ch5_esc(n)+'</th><td><code>'+ch5_esc(o[n])+'</code></td></tr>'}).join('')+'</table>'}
  function draw(){var st=k<0?null:ch5_XSTEPS[k],hl=st?st.l:[];
    code.innerHTML=ch5_XHR.map(function(l,i){return '<span class="ln'+(hl.indexOf(i+1)>=0?' hl':'')+'">'+(ch5_esc(l)||' ')+'</span>'}).join('');
    pg.innerHTML=st?st.pg:ch5_PG1;vals.innerHTML=st?kv(st.st):kv({'this.status':'200','this.response':'an object (parsed JSON)'});
    note.innerHTML=st?st.n:'The finished page. Step through it and say what each highlighted line does before you read the note.';
    nav.innerHTML=k<0?'<button type="button" class="btn" data-a="go">Step through it</button>':'<button type="button" class="btn" data-a="back"'+(k===0?' disabled':'')+'>Back</button><button type="button" class="btn" data-a="next">'+(k===ch5_XSTEPS.length-1?'Done':'Next')+'</button><span>Step '+(k+1)+' of '+ch5_XSTEPS.length+'</span>';
    var hlEl=code.querySelector('.hl');if(hlEl&&k>=0&&code.scrollHeight>code.clientHeight)hlEl.scrollIntoView({block:'nearest'})}
  nav.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var a=b.dataset.a;
    if(a==='go')k=0;else if(a==='back')k=Math.max(0,k-1);else if(a==='next'){k=k===ch5_XSTEPS.length-1?-1:k+1}draw();var f=nav.querySelector('button[data-a="'+(a==='go'?'next':a)+'"]')||nav.querySelector('button');if(f&&!f.disabled)f.focus()});
  draw()}

/* ---------- hooks ---------- */
function ch5_p(id,o){return ch5_WL.panel(id,o)}
function ch5_r(id,o){return ch5_WL.panel(id,Object.assign({mode:'react'},o))}
function ch5_withApi(files,slow){return {files:Object.assign({},files,{'weather-api.js':slow?ch5_API_SLOW:ch5_API}),hosts:ch5_HOSTS,hidden:['weather-api.js']}}
var ch5_EFFECT_STEPS=[
 {lines:[4],note:'The first render calls <code>useState([{ high: 0 }])</code>. <code>forecast</code> starts as an array with one object.',state:{forecast:'[{ high: 0 }]'}},
 {lines:'20-22',note:'App returns its JSX and React paints it: <b>Day 1 high is 0.</b> The effect has not run yet.',state:{screen:'Day 1 high is 0.'}},
 {lines:'6-7',note:'Right <b>after</b> that render, React runs the function passed to <code>useEffect</code>. It defines <code>fetchForecast</code> and calls it.',state:{effect:'running'}},
 {lines:'8-9',note:'<code>fetch</code> sends the request and <code>await</code> pauses <code>fetchForecast</code> (not the page) until the response arrives.',state:{request:'GET /weather.php?zip=90210'}},
 {lines:'10-12',note:'<code>response.ok</code> is true for a 2xx status. <code>response.json()</code> reads the body into an object; <code>result.success</code> is true.',state:{'response.ok':'true','result.success':'true'}},
 {lines:[13],note:'<code>setForecast(result.forecast)</code> stores the five days. A state change means React renders App again.',state:{forecast:'[{high: 82, ...}, ... 5 days]'}},
 {lines:'20-22',note:'The second render shows <b>Day 1 high is 82.</b> Because of <code>[]</code>, the effect does not run again.',state:{screen:'Day 1 high is 82.'}}];
Object.assign(AFTER,{
 ch5_opener:function(){ch5_r('ch5-opener',Object.assign(ch5_withApi({'App.js':ch5_FULL,'App.css':ch5_FULL_CSS},1),{code:'fold',caption:'The finished app, running. Try another five digit ZIP, or submit it blank.'}))},
 ch5_route:ch5_route,
 ch5_paths:ch5_paths,
 ch5_urlfig:ch5_urlfig,
 ch5_owm:function(){ch5_p('ch5-owm',{mode:'server',code:false,files:{'server.js':ch5_OWM},
   requests:[{method:'GET',url:'/data/2.5/weather?zip=90210&units=imperial&appid=b1e6d0f2a9c84e7d',label:'zip=90210 units=imperial, real key'},
     {method:'GET',url:'/data/2.5/weather?zip=90210&units=imperial&appid=APIKEY',label:'zip=90210 units=imperial, appid=APIKEY'},
     {method:'GET',url:'/data/2.5/weather?zip=90210&units=metric&appid=b1e6d0f2a9c84e7d',label:'zip=90210 units=metric, real key'},
     {method:'GET',url:'/data/2.5/weather?zip=test&units=imperial&appid=b1e6d0f2a9c84e7d',label:'zip=test units=imperial, real key'}],
   caption:'A stand-in for api.openweathermap.org answers these requests with the same JSON shapes.'})},
 ch5_jx:ch5_jx,
 ch5_strict:function(){ch5_p('ch5-strict',{mode:'js',files:{'json.js':''},rows:ch5_JSTRICT_ROWS})},
 ch5_bond:function(){ch5_p('ch5-bond',{mode:'js',files:{'script.js':ch5_BOND},editable:true})},
 ch5_drops:function(){ch5_p('ch5-drops',{mode:'js',files:{'script.js':ch5_DROPS},editable:true})},
 ch5_opts:function(){ch5_p('ch5-opts',{mode:'js',files:{'script.js':ch5_OPTS},editable:true})},
 ch5_cors:ch5_cors,
 ch5_xhr:ch5_xhr,
 ch5_vdom:ch5_vdom,
 ch5_project:function(){ch5_r('ch5-project',{files:{'src/index.html':ch5_P_HTML,'src/index.js':ch5_P_INDEX,'src/App.js':ch5_P_APP,'src/App.css':ch5_P_CSS},open:'src/index.js'})},
 ch5_jsxfig:ch5_jsxfig,
 ch5_rules:function(){ch5_r('ch5-rules',{files:{'App.js':ch5_MARIA},variantLabel:'Wrapped in',
   variants:[{label:'a fragment <> </>'},
     {label:'a div',files:{'App.js':ch5_MARIA.replace('      <>','      <div>').replace('      </>','      </div>')},lines:[5,8],note:'Same screen, but the DOM now has an extra <code>&lt;div&gt;</code>. A fragment leaves nothing behind.'},
     {label:'nothing (two siblings)',files:{'App.js':ch5_MARIA.replace('      <>\n','').replace('      </>\n','')},lines:[5,6],note:'Two elements side by side are not one expression, so the file does not compile.'},
     {label:'class instead of className',files:{'App.js':ch5_MARIA.replace('className="intro"','class="intro"')},lines:[6],note:'It still renders, but React warns in the console: <code>class</code> is a reserved word in JavaScript, and JSX expects <code>className</code>.'}]})},
 ch5_comp:function(){ch5_r('ch5-comp',{files:{'App.js':ch5_GREET_F},variantLabel:'Greeting as',
   variants:[{label:'a function'},{label:'a class',files:{'App.js':ch5_GREET_C},lines:'3-7',note:'Same element on screen: a class extends <code>React.Component</code> and returns its element from <code>render()</code>.'},
     {label:'a lowercase name',files:{'App.js':ch5_GREET_LOW},lines:[1,6],note:'<code>&lt;greeting /&gt;</code> starts with a lowercase letter, so React treats it as an unknown HTML tag, not your component. Nothing visible renders.'}]})},
 ch5_props:function(){ch5_r('ch5-props',{files:{'App.js':ch5_PROPS},variantLabel:'App renders',
   variants:[{label:'<Greeting name="Li" />'},{label:'<Greeting />',files:{'App.js':ch5_PROPS.replace(' name="Li" />',' />')},lines:[6],note:'No <code>name</code> attribute: <code>props.name</code> is <code>undefined</code>, which renders as nothing. The screen says "Hello, !" and nothing complains.'},
     {label:'Greeting changes props.name',files:{'App.js':ch5_PROPS.replace('function Greeting(props) {','function Greeting(props) {\n   props.name = "Bo";')},lines:[2],note:'Props belong to the parent. In development React freezes the props object, so the assignment throws a TypeError.'}]})},
 ch5_review:function(){ch5_r('ch5-review',{files:{'Rating.js':ch5_RATING,'Review.js':ch5_REVIEW,'App.js':ch5_REVAPP},open:'Review.js',lines:[1,9]})},
 ch5_click:function(){ch5_r('ch5-click',{files:{'App.js':ch5_HELLO},variantLabel:'The button has',
   variants:[{label:'onClick={helloClick}'},
     {label:'onClick={helloClick()}',files:{'App.js':ch5_HELLO.replace('onClick={helloClick}','onClick={helloClick()}')},lines:[7],note:'The parentheses <b>call</b> helloClick while React renders, so the alert appears at once. Its return value, <code>undefined</code>, becomes the handler: clicking does nothing.'},
     {label:'onclick={helloClick}',files:{'App.js':ch5_HELLO.replace('onClick={helloClick}','onclick={helloClick}')},lines:[7],note:'React event names are camelCase. With <code>onclick</code> React warns in the console and the click does nothing.'}]})},
 ch5_target:function(){ch5_r('ch5-target',{files:{'App.js':ch5_TARGET},variantLabel:'Handler gets',
   variants:[{label:'the event'},{label:'a greeting (arrow)',files:{'App.js':ch5_ARGS},lines:[8,11],note:'Each arrow function calls <code>greetClick</code> with its own argument. The arrow is the handler; <code>greetClick("Hello")</code> runs only on the click.'}]})},
 ch5_state:function(){ch5_r('ch5-state',{files:{'App.js':ch5_STATE_PLAIN},variantLabel:'greeting is',
   variants:[{label:'a plain variable'},{label:'state (useState)',files:{'App.js':ch5_STATE_USE},lines:[4,12],note:'Now the click calls <code>setGreeting</code>. React stores the new value and renders Greeting again, and the paragraph changes.'}]})},
 ch5_count:function(){ch5_r('ch5-count',{files:{'App.js':ch5_COUNT},lines:'7-10',
   /* wrong choices: 3 / 3 = thinks each setter call reads the newest count and the variable changes at once; 3 / 0 = knows the log is
      stale but thinks three setter calls add three; 1 / 1 = knows the calls collapse to 1 but thinks count changes before the log. */
   guess:{prompt:'Count starts at 0. You click <b>Add 3</b> once. What does the screen show, and what is logged?',choices:['Count: 3, logs <code>count is 3</code>','Count: 3, logs <code>count is 0</code>','Count: 1, logs <code>count is 0</code>','Count: 1, logs <code>count is 1</code>'],answer:2},
   variantLabel:'Each call is',variants:[{label:'setCount(count + 1)'},{label:'setCount(prev => prev + 1)',files:{'App.js':ch5_COUNT_UPD},lines:'7-9',note:'An updater function receives the latest pending value, so the three calls chain: 0 to 1 to 2 to 3. The log still prints the old <code>count</code>.'}]})},
 ch5_movie:function(){ch5_r('ch5-movie',{files:{'App.js':ch5_MOVIE},variantLabel:'changeTitle',
   variants:[{label:'spreads prevState'},{label:'passes only a title',files:{'App.js':ch5_MOVIE_BAD},lines:[11],note:'The setter <b>replaces</b> the whole object. The new object has no rating and no releaseYear, so both render as nothing: "Captain Marvel, , ".'}]})},
 ch5_light:function(){ch5_r('ch5-light',{files:{'App.js':ch5_LIGHT},variantLabel:'Version',
   variants:[{label:'on={true}'},{label:'on={false}',files:{'App.js':ch5_LIGHT.replace('on={true}','on={false}')},lines:[12]},
     {label:'on="false" (a string)',files:{'App.js':ch5_LIGHT.replace('on={true}','on="false"')},lines:[12],note:'In quotes, "false" is a non-empty string, and every non-empty string is truthy: the light is on.'},
     {label:'ternary, on={false}',files:{'App.js':ch5_LIGHT_T.replace('on={true}','on={false}')},lines:'2-10',note:'The same choice written as <code>cond ? a : b</code> inside braces.'}]})},
 ch5_acct:function(){ch5_r('ch5-acct',{files:{'App.js':ch5_ACCT},lines:[5,13],
   /* wrong choices: Nothing = thinks a falsy left side always renders nothing (true only for false, null, undefined);
      You owe $0. = reads && as "show if defined"; error = thinks a number cannot sit in JSX. */
   guess:{prompt:'<code>balance</code> is <code>0</code> and the test is <code>props.balance &amp;&amp;</code>. What appears under the heading?',choices:['Nothing','The digit 0','You owe $0.','An error message'],answer:1},
   variantLabel:'Test',variants:[{label:'props.balance && (balance 0)'},{label:'props.balance > 0 && (balance 0)',files:{'App.js':ch5_ACCT_OK},lines:[5],note:'<code>0 &gt; 0</code> is <code>false</code>, and React renders <code>false</code> as nothing: only the heading.'},
     {label:'props.balance > 0 && (balance 10.55)',files:{'App.js':ch5_ACCT_OK.replace('balance={0}','balance={10.55}')},lines:[5,13],note:'<code>10.55 &gt; 0</code> is true, so the paragraph renders: "You owe $10.55."'}]})},
 ch5_reg:function(){ch5_r('ch5-reg',{files:{'App.js':ch5_REG},lines:[3]})},
 ch5_ctl:function(){ch5_r('ch5-ctl',{files:{'App.js':ch5_REG_C},lines:'19-20',variantLabel:'The input has',
   variants:[{label:'value and onChange'},{label:'value only',files:{'App.js':ch5_REG_RO},lines:[19],note:'<code>value</code> comes from state and nothing ever changes the state, so typing does nothing. React warns about a <code>value</code> without <code>onChange</code>.'},
     {label:'onChange that removes spaces',files:{'App.js':ch5_REG_NS},lines:[20],note:'Every change goes through the handler first, so the state, and the box, never hold a space. Type "fan girl".'}]})},
 ch5_multi:function(){ch5_r('ch5-multi',{files:{'App.js':ch5_MULTI},lines:[14],variantLabel:'Form',
   variants:[{label:'two text inputs'},{label:'select, checkbox, textarea',files:{'App.js':ch5_MULTI_ALL},lines:'19-20',note:'The checkbox reports <code>event.target.checked</code> and is tied with <code>checked</code>, not <code>value</code>. The select and textarea use <code>value</code> like a text input.'}]})},
 ch5_fetch:function(){ch5_p('ch5-fetch',Object.assign(ch5_withApi({'forecast.js':ch5_FETCH,'index.html':ch5_FETCH_HTML}),{mode:'dom',open:'forecast.js',variantLabel:'URL path',
   variants:[{label:'/weather.php (exists)'},{label:'/weather.ph (a typo: 404)',files:{'forecast.js':ch5_FETCH.replace('/weather.php','/weather.ph')},lines:[2],note:'The server answers 404. <code>fetch</code> does not throw: <code>response.ok</code> is just false, so nothing is logged. Open Network to see the 404.'}]}))},
 ch5_effect:function(){ch5_r('ch5-effect',Object.assign(ch5_withApi({'App.js':ch5_EFFECT}),{steps:ch5_EFFECT_STEPS}))},
 ch5_deps:function(){ch5_r('ch5-deps',Object.assign(ch5_withApi({'App.js':ch5_EFFECT_NONE}),{lines:[18],
   /* wrong choices: One = confuses no array with []; Two = half-remembers the development double run as the whole story. */
   guess:{prompt:'This effect has <b>no</b> dependency array. How many requests does the page send?',choices:['One','Two','It keeps sending until something stops it'],answer:2},
   variantLabel:'useEffect(..., ?)',variants:[{label:'no array'},{label:'[]',files:{'App.js':ch5_EFFECT},lines:[18],note:'With <code>[]</code> the effect runs once, after the first render: one request, then "Day 1 high is 82." and quiet.'}]}))},
 ch5_zip:function(){ch5_r('ch5-zip',Object.assign(ch5_withApi({'App.js':ch5_ZIP}),{lines:[24]}))},
 ch5_full:function(){ch5_WL.booklet('ch5-full',Object.assign(ch5_withApi({'src/index.js':ch5_FULL_INDEX,'src/App.js':ch5_FULL,'src/App.css':ch5_FULL_CSS},1),{title:'Five Day Weather Forecast',open:'src/App.js'}))}
});
