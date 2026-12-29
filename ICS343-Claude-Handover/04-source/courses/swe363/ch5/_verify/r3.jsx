require('./setup.js');
import React,{useState,act} from 'react';import {createRoot} from 'react-dom/client';
async function mount(el){const c=document.createElement('div');document.body.appendChild(c);const r=createRoot(c);await act(async()=>r.render(el));return c;}
global.alert=m=>console.log('ALERT:',JSON.stringify(m));
const setVal=(inp,v)=>{const proto=Object.getPrototypeOf(inp);Object.getOwnPropertyDescriptor(proto,'value').set.call(inp,v);inp.dispatchEvent(new window.Event('input',{bubbles:true}))};
function Reg1(){function h(e){e.preventDefault();alert(`Username: ${e.target.username.value}`)}return <form onSubmit={h}><input type="text" id="username"/><input type="submit" value="Register"/></form>}
function Fixed(){return <input type="text" value="fixed"/>}
function Ctl(){const[u,setU]=useState("");return <form onSubmit={e=>{e.preventDefault();alert(`Username: ${u}`)}}><input id="username" value={u} onChange={e=>setU(e.target.value.replace(/\s/g,""))}/></form>}
let snap;
function Multi(){const[inputs,setInputs]=useState({});snap=inputs;function hc(e){const name=e.target.name,value=e.target.value;setInputs(v=>({...v,[name]:value}))}return <form onSubmit={e=>{e.preventDefault();alert(`Username: ${inputs.username}\nEmail: ${inputs.email}`)}}><input name="username" value={inputs.username||""} onChange={hc}/><input name="email" value={inputs.email||""} onChange={hc}/></form>}
function Bio(){const[inputs,setInputs]=useState({});return <textarea name="bio" value={inputs.bio} onChange={e=>setInputs(v=>({...v,bio:e.target.value}))}/>}
const submit=async f=>act(async()=>f.dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true})));
(async()=>{
 let c=await mount(<Reg1/>);c.querySelector('#username').value='fangirl202';await submit(c.querySelector('form'));
 c=await mount(<Reg1/>);await submit(c.querySelector('form'));
 console.log('--- fixed value no onChange');c=await mount(<Fixed/>);
 c=await mount(<Ctl/>);await act(async()=>setVal(c.querySelector('input'),'fan girl'));console.log('ctl value:',c.querySelector('input').value);await submit(c.querySelector('form'));
 c=await mount(<Multi/>);console.log('initial inputs',JSON.stringify(snap));await act(async()=>setVal(c.querySelectorAll('input')[0],'snoopy'));console.log('after username',JSON.stringify(snap));await submit(c.querySelector('form'));
 console.log('--- textarea value undefined');c=await mount(<Bio/>);await act(async()=>setVal(c.querySelector('textarea'),'hi'));
 process.exit(0);
})();
