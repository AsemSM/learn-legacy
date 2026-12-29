require('./setup.js');
import React,{useState,useEffect,act} from 'react';import {createRoot} from 'react-dom/client';
const root_el=document.getElementById('root');
async function show(label,el,after){const c=document.createElement('div');document.body.appendChild(c);const r=createRoot(c);await act(async()=>r.render(el));if(after)await after(c);console.log(label,'=>',JSON.stringify(c.innerHTML));}
const click=async(c,i=0)=>act(async()=>c.querySelectorAll('button')[i].dispatchEvent(new window.MouseEvent('click',{bubbles:true})));
function Account(props){return <><h1>A</h1>{props.balance>0&&<p>You owe ${props.balance}.</p>}</>}
function Zero(props){return <div>{props.n && <p>items</p>}</div>}
function Counter(){const[c,setC]=useState(0);function f(){setC(c+1);setC(c+1);setC(c+1);console.log('log after set:',c)}return <><p>{c}</p><button onClick={f}>+</button></>}
function Counter2(){const[c,setC]=useState(0);function f(){setC(p=>p+1);setC(p=>p+1);setC(p=>p+1)}return <><p>{c}</p><button onClick={f}>+</button></>}
function Greeting(props){let greeting="Hi!";return <><p>{greeting}</p><button onClick={()=>greeting="Hello"}>x</button></>}
function Movie(){const[m,setM]=useState({title:"Inception",rating:"PG-13",releaseYear:2010});return <><p>{m.title}, {m.rating}, {m.releaseYear}</p><button onClick={()=>setM({title:"Captain Marvel"})}>x</button></>}
function Props(props){try{props.name="X";}catch(e){console.log('props assign throws:',e.constructor.name)}return <p>{props.name}</p>}
function Calls(){const [n,setN]=useState(0);return <button onClick={setN(n+1)}>x</button>}
function Calls2(){function hi(){console.log('hi called during render')}return <button onClick={hi()}>x</button>}
function Bools(){return <p>{true}{false}{null}{undefined}|{0}|{NaN}|{""}</p>}
function greeting(){return <p>lower</p>}
function Light(props){if(props.on)return <p>on</p>;else return <p>off</p>}
function Days(props){return <p>{props.days} days remain.</p>}
(async()=>{
await show('Account 10.55',<Account balance={10.55}/>);
await show('Account 0',<Account balance={0}/>);
await show('Account missing',<Account/>);
await show('n=0 &&',<Zero n={0}/>);
await show('n=3 &&',<Zero n={3}/>);
await show('counter x3 plain',<Counter/>,c=>click(c));
await show('counter x3 updater',<Counter2/>,c=>click(c));
await show('plain var greeting',<Greeting/>,c=>click(c));
await show('setMovie no spread',<Movie/>,c=>click(c));
await show('props assign',<Props name="Li"/>);
await show('onClick={hi()}',<Calls2/>);
try{await show('onClick={setN(n+1)}',<Calls/>)}catch(e){console.log('onClick setN() =>',e.message.slice(0,90))}
await show('bools',<Bools/>);
await show('lowercase comp',React.createElement('greeting'));
await show('Light on="false" string',<Light on="false"/>);
await show('Days missing',<Days/>);
await show('class attr',<h1 class="x">c</h1>);
try{await show('object child',<p>{{a:1}}</p>)}catch(e){console.log('object child =>',e.message.slice(0,70))}
})();
