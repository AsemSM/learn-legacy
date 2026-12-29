// Practice keys for ch5 (React items), run in Chromium: node run-keys.js (bundles this file with esbuild, React 19)
import React,{useState,useEffect} from 'react';import {createRoot} from 'react-dom/client';
window.alert=(m)=>console.log('  [alert]',JSON.stringify(m));const global=window;const process={exit(){console.log('DONE')}};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));const act=async f=>{await f();await sleep(60)};
async function mount(el){const c=document.createElement('div');document.body.appendChild(c);const r=createRoot(c);await act(async()=>r.render(el));return c}
const H=c=>JSON.stringify(c.innerHTML);
const click=async(el)=>act(async()=>el.click());
function setVal(el,v){const d=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value');d.set.call(el,v);el.dispatchEvent(new window.Event('input',{bubbles:true}))}
const type=async(el,v)=>act(async()=>setVal(el,v));
const submit=async(f)=>act(async()=>f.requestSubmit());
const log=(id,...a)=>console.log(id,'|',...a);

// N10: fragment/div near-misses are compile checks: see keys-compile.js. N11 href="{url}"
function A11(){const url="http://youtube.com/";return <a href="{url}">Videos</a>}
// N12 handlers
function hello(){console.log('  helloClick ran')}
function B(p){return <button onClick={p.h}>x</button>}
// N13
function DaysRemaining(props){if(props.days===0){return <p>No days remaining!</p>}else if(props.days===1){return <p>One day remains.</p>}else{return <p>{props.days} days remain.</p>}}
// N15
function Greeting15(props){let greeting="Hi!";return (<div><p>{greeting}</p><button onClick={()=>greeting=`Hey, ${props.name}!`}>Say Hey</button></div>)}
// N16
function C16({upd}){const [count,setCount]=useState(0);function addThree(){if(upd){setCount(p=>p+1);setCount(p=>p+1);setCount(p=>p+1)}else{setCount(count+1);setCount(count+1);setCount(count+1)}console.log('  logged',count)}return <><p>{count}</p><button onClick={addThree}>+</button></>}
// N17 / W1
function M({f}){const [movie,setMovie]=useState({title:"Inception",rating:"PG-13",releaseYear:2010});return <><p>{movie.title}, {movie.rating}, {movie.releaseYear}</p><button onClick={()=>f(setMovie)}>x</button></>}
// N18
function Account(props){return (<><h1>Account Information</h1>{props.balance>0&&<p>You owe ${props.balance}.</p>}</>)}
// N19
function Cart(props){return <div>{props.count&&<p>You have items.</p>}</div>}
// N20 multi-input
function Reg(){const [inputs,setInputs]=useState({});function handleSubmit(e){e.preventDefault();alert(`Username: ${inputs.username}\nEmail: ${inputs.email}`)}
 function handleChange(e){const name=e.target.name,value=e.target.value;setInputs(v=>({...v,[name]:value}))}
 window.__inputs=inputs;
 return <form onSubmit={handleSubmit}><input name="username" id="username" value={inputs.username||""} onChange={handleChange}/><input name="email" id="email" value={inputs.email||""} onChange={handleChange}/><input type="submit" value="Register"/></form>}
// N21 value without onChange
function RO(){const [username]=useState("");return <input id="u" value={username}/>}
// N22 / check-effect: render order with a fake fetch
// N24 / N25 forecast app with a fake fetch
const FC=[{high:82,low:72,desc:"mostly sunny"},{high:84,low:72,desc:"cloudy"},{high:80,low:73,desc:"rain"},{high:79,low:72,desc:"rain"},{high:88,low:74,desc:"sunny"}];
let fetches=0;global.fetch=async(url)=>{fetches++;const zip=new URL(url).searchParams.get('zip')||'';const ok=/^\d{5}$/.test(zip);
  return {ok:true,status:200,json:async()=>ok?{success:true,forecast:JSON.parse(JSON.stringify(FC))}:{success:false,error:"Invalid ZIP code."}}};
function Effect(){const [forecast,setForecast]=useState([{high:0}]);console.log('  render',forecast[0].high);
 useEffect(()=>{console.log('  effect runs');async function fetchForecast(){const r=await fetch("https://weather.example.com/weather.php?zip=90210");console.log('  fetch resolved');if(r.ok){const result=await r.json();console.log('  json done');if(result.success){console.log('  setForecast');setForecast(result.forecast)}}}fetchForecast()},[]);
 return <p>Day 1 high is {forecast[0].high}.</p>}
function Full(){const [forecast,setForecast]=useState([]);const [zip,setZip]=useState("90210");const [isLoading,setIsLoading]=useState(false);const [errorMessage,setErrorMessage]=useState("");
 function handleSubmit(e){e.preventDefault();setZip(e.target.zip.value)}
 useEffect(()=>{async function f(){setIsLoading(true);setErrorMessage("");setForecast([]);const response=await fetch(`https://weather.example.com/weather.php?zip=${zip}`);
   if(response.ok){const result=await response.json();if(result.success){setForecast(result.forecast)}else{setErrorMessage(result.error)}}else{setErrorMessage("Error in the response.")}setIsLoading(false)}f()},[zip]);
 return <><h1>Five Day Weather Forecast For {zip}</h1><form onSubmit={handleSubmit}><input type="number" id="zip"/><button type="submit">Submit</button></form>
  {errorMessage.length>0&&<p>{errorMessage}</p>}{isLoading?(<p>Loading...</p>):(<ol>{forecast.map((d,i)=>(<li key={i}>High: {d.high}, Low: {d.low}, Desc: {d.desc}</li>))}</ol>)}</>}
function NoDeps(){const [forecast,setForecast]=useState([{high:0}]);useEffect(()=>{async function f(){if(fetches>50)return;const r=await fetch("https://weather.example.com/weather.php?zip=90210");const res=await r.json();setForecast(res.forecast)}f()});return <p>{forecast[0].high}</p>}
const wait=ms=>new Promise(r=>setTimeout(r,ms));

function Groc(){const groceryList=(<><li>Bananas</li><li>Corn</li></>);return <ol>{groceryList}</ol>}
function Hola(){function greetClick(greeting){alert(`${greeting}, Jose!`)}return <button onClick={()=>greetClick()}>x</button>}
(async()=>{
log('check-jsx',H(await mount(<Groc/>)));
{const c=await mount(<Hola/>);console.log('check-events () => greetClick()');await click(c.querySelector('button'))}
log('W5-N11',H(await mount(<A11/>)));
for(const [k,h] of [['onClick={helloClick}',hello],['onClick={() => helloClick()}',()=>hello()]]){console.log('W5-N12',k);const c=await mount(<B h={h}/>);console.log('  (no click yet)');await click(c.querySelector('button'))}
console.log('W5-N12 onClick={helloClick()}');{const c=await mount(<button onClick={hello()}>x</button>);console.log('  clicking');await click(c.querySelector('button'))}
console.log('W5-N12 onclick={helloClick}');{const c=await mount(<button onclick={hello}>x</button>);await click(c.querySelector('button'))}
console.log('W5-N12 onClick="helloClick()"');try{const c=await mount(<button onClick="helloClick()">x</button>);await click(c.querySelector('button'))}catch(e){console.log('  throws:',e.message.slice(0,100))}
for(const el of [<DaysRemaining days="1"/>,<DaysRemaining days={1}/>,<DaysRemaining days="0"/>,<DaysRemaining days={0}/>,<DaysRemaining days={false}/>,<DaysRemaining/>])log('W5-N13/check-conditional',JSON.stringify(el.props),H(await mount(el)));
{const c=await mount(<Greeting15 name="Maria"/>);await click(c.querySelector('button'));await click(c.querySelector('button'));log('W5-N15',H(c))}
{const c=await mount(<C16/>);await click(c.querySelector('button'));log('W5-N16 plain',H(c))}
{const c=await mount(<C16 upd/>);await click(c.querySelector('button'));log('W5-N16 updater',H(c))}
for(const [k,f] of [['no spread',s=>s({rating:"PG",releaseYear:1982})],['spread last',s=>s(p=>({rating:"PG",releaseYear:1982,...p}))],['title Tron',s=>s(p=>({...p,title:"Tron"}))],['spread first',s=>s(p=>({...p,rating:"PG",releaseYear:1982}))],['check-state Captain Marvel',s=>s({title:"Captain Marvel"})],['W1 model',s=>s(prevState=>({...prevState,title:"Titanic"}))]]){const c=await mount(<M f={f}/>);await click(c.querySelector('button'));log('W5-N17/W1',k,H(c))}
for(const el of [<Account balance={0}/>,<Account/>,<Account balance={10.55}/>,<Account balance="0"/>,<Account balance={-5}/>])log('W5-N18',JSON.stringify(el.props),H(await mount(el)));
log('W5-N19',H(await mount(<Cart count={0}/>)));
{const c=await mount(<Reg/>);log('W5-N20 first',JSON.stringify(window.__inputs));await type(c.querySelector('#username'),'snoopy');log('W5-N20 typed',JSON.stringify(window.__inputs));await submit(c.querySelector('form'))}
{const c=await mount(<RO/>);await type(c.querySelector('#u'),'abc');log('W5-N21 value after typing',JSON.stringify(c.querySelector('#u').value))}
console.log('W5-N22 / check-effect order');{const c=await mount(<Effect/>);await act(async()=>{await wait(20)});log('  screen',H(c))}
fetches=0;{const c=await mount(<Full/>);await act(async()=>{await wait(20)});const f0=fetches;const inp=c.querySelector('#zip'),form=c.querySelector('form');
 await type(inp,'10001');await act(async()=>{await wait(20)});const f1=fetches;
 await submit(form);await act(async()=>{await wait(20)});const f2=fetches;
 await submit(form);await act(async()=>{await wait(20)});const f3=fetches;
 log('W5-N24 fetches: start',f0,'after typing',f1,'after submit 10001',f2,'after same zip again',f3);
 await type(inp,'90210');await submit(form);await act(async()=>{await wait(20)});const f4=fetches;log('W5-N24 submit 90210 after 10001 (a change)',f4);
 await type(inp,'90210');await submit(form);await act(async()=>{await wait(20)});log('W5-N24 submit 90210 again',fetches);
 await type(inp,'');await submit(form);await act(async()=>{await wait(20)});log('W5-N24 submit empty',fetches);log('W5-N25 screen',H(c))}
fetches=0;{const c=await mount(<NoDeps/>);await act(async()=>{await wait(300)});log('W5-W2 no array: fetches in 300 ms (capped at 51)',fetches)}
process.exit(0)})();
