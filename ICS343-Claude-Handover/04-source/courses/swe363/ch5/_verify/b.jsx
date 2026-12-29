import React,{useState} from 'react';import {createRoot} from 'react-dom/client';
window.alert=m=>console.log('ALERT:'+JSON.stringify(m));
let snap;
function Reg1(){function h(e){e.preventDefault();const form=e.target;alert(`Username: ${form.username.value}`)}return <form id="f1" onSubmit={h}><input type="text" id="username"/><input type="submit" value="Register"/></form>}
function Ctl(){const[u,setU]=useState("");return <form id="f2" onSubmit={e=>{e.preventDefault();alert(`Username: ${u}`)}}><input id="u2" value={u} onChange={e=>setU(e.target.value.replace(/\s/g,""))}/><input type="submit" id="s2"/></form>}
function Fixed(){return <input id="fixed" type="text" value="fixed"/>}
function Multi(){const[inputs,setInputs]=useState({});snap=inputs;window.snap=()=>JSON.stringify(inputs);function hc(e){const name=e.target.name,value=e.target.value;setInputs(v=>({...v,[name]:value}))}return <form id="f3" onSubmit={e=>{e.preventDefault();alert(`Username: ${inputs.username}\nEmail: ${inputs.email}`)}}><input id="mu" name="username" value={inputs.username||""} onChange={hc}/><input id="me" name="email" value={inputs.email||""} onChange={hc}/><input type="submit" id="s3"/></form>}
function Bio(){const[inputs,setInputs]=useState({});return <textarea id="bio" name="bio" value={inputs.bio} onChange={e=>setInputs(v=>({...v,bio:e.target.value}))}/>}
function NoPrevent(){return <form id="f4" action="#sent" onSubmit={()=>console.log('submitted no preventDefault')}><button id="s4">go</button></form>}
function StaleLog(){const[c,setC]=useState(0);return <button id="stale" onClick={()=>{setC(c+1);console.log('after setC, c is '+c)}}>{c}</button>}
function App(){return <><Reg1/><Ctl/><Fixed/><Multi/><Bio/><StaleLog/></>}
createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
