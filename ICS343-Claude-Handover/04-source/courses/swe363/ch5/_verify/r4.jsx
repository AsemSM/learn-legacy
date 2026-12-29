require('./setup.js');
import React,{useState,useEffect,act} from 'react';import {createRoot} from 'react-dom/client';
let runs=0,renders=0,set;
function App(){const[zip,setZip]=useState("90210");set=setZip;renders++;useEffect(()=>{runs++},[zip]);return <h1>{zip}</h1>}
let mset;function M(){const[m,setM]=useState({t:1});mset=setM;renders++;return <p>{m.t}</p>}
(async()=>{const c=document.createElement('div');const r=createRoot(c);await act(async()=>r.render(<App/>));console.log('mount runs',runs,'renders',renders);
await act(async()=>set("90210"));console.log('same zip: runs',runs,'renders',renders);
await act(async()=>set("10001"));console.log('new zip: runs',runs,'renders',renders);
renders=0;const r2=createRoot(document.createElement('div'));await act(async()=>r2.render(<M/>));
let obj;await act(async()=>mset(p=>{obj=p;p.t=2;return p}));console.log('mutate+same obj renders',renders);
await act(async()=>mset(p=>({...p,t:3})));console.log('new obj renders',renders);
process.exit(0)})();
