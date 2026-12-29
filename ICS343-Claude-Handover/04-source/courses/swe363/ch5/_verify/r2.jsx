require('./setup.js');
import React,{useState,useEffect,act,StrictMode} from 'react';import {createRoot} from 'react-dom/client';
async function mount(el){const c=document.createElement('div');document.body.appendChild(c);const r=createRoot(c);await act(async()=>r.render(el));return c;}
let fetches=0;
global.fetch=async(url)=>{fetches++;return {ok:true,json:async()=>({success:true,forecast:[{high:82,low:72,desc:"mostly sunny"}]})}};
const tick=()=>new Promise(r=>setTimeout(r,5));
function NoDeps(){const[f,setF]=useState([{high:0}]);useEffect(()=>{async function ff(){const r=await fetch('u');if(r.ok){const j=await r.json();if(j.success)setF(j.forecast)}}ff();});return <p>Day 1 high is {f[0].high}.</p>}
function Empty(){const[f,setF]=useState([{high:0}]);useEffect(()=>{async function ff(){const r=await fetch('u');const j=await r.json();setF(j.forecast)}ff();},[]);return <p>Day 1 high is {f[0].high}.</p>}
const log=[];
function Order(){const[n,setN]=useState(0);log.push('render '+n);useEffect(()=>{log.push('effect '+n);if(n<1)setN(1)});return <p>{n}</p>}
(async()=>{
 const c=document.createElement('div');document.body.appendChild(c);const r=createRoot(c);
 global.IS_REACT_ACT_ENVIRONMENT=false; r.render(<NoDeps/>); await tick(); console.log('first paint:',c.innerHTML);
 await new Promise(r=>setTimeout(r,300)); global.IS_REACT_ACT_ENVIRONMENT=true;
 console.log('no deps after 20 ticks: fetches=',fetches,c.innerHTML);
 r.unmount(); fetches=0;
 const c2=await mount(<Empty/>);for(let i=0;i<5;i++)await act(async()=>{await tick()});console.log('[] fetches=',fetches,c2.innerHTML);
 fetches=0;const c3=await mount(<StrictMode><Empty/></StrictMode>);for(let i=0;i<5;i++)await act(async()=>{await tick()});console.log('StrictMode [] fetches=',fetches);
 await mount(<Order/>);console.log(log.join(' | '));
 process.exit(0);
})();
