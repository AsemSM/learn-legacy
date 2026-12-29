/* The two timed mock finals of net343. Run from 04-source: node courses/net343/_tools/mocks.js
   Writes courses/net343/booklets/mock-final-1 and mock-final-2 (booklet.js, questions.js). Edit mock1.js and mock2.js, never the output.
   Paper: 52 one-answer questions (1.25 marks each, 65 marks) and written tables with 35 blanks (35 marks), the midterm's format.
   Every number comes from a course engine and is checked here by a second method: same(engine, other way) stops the run on a difference.
   Wrong options are named slips: each carries the reason shown in the review. */
'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert');
const ROOT=path.join(__dirname,'..','..','..'),SYS=f=>path.join(ROOT,'systems',f);
const load=(f,name)=>new Function(fs.readFileSync(SYS(f),'utf8')+'\nreturn '+name)();
const NAE=load('net-addr/engine.js','NAE'),NRE=load('net-route/engine.js','NRE'),NCE=load('net-code/engine.js','NCE'),NLE=load('net-line/engine.js','NLE'),
 NSE=load('net-switch/engine.js','NSE'),NTE=load('net-time/engine.js','NTE'),NSC=load('net-small/cipher.js','NSC'),NSS=load('net-small/stuff.js','NSS'),NPE=load('net-practice/engine.js','NPE');
let checks=0;
function same(a,b,note){checks++;assert.deepStrictEqual(a,b,note);return a}
function near(a,b){checks++;assert.ok(Math.abs(a-b)<1e-9*Math.max(1,Math.abs(a)),a+' is not '+b);return a}
const TOP={ch7:'Chapter 7',ch8:'Chapter 8',ch3a:'Chapter 3',ch3b:'Chapter 3',ch3c:'Chapter 3',ch4:'Chapter 4',ch6:'Chapter 6',ch2:'Chapter 2',ch13:'Chapter 13'};
const comma=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',');
/* second methods, written without the engines */
const ipn=s=>s.split('.').reduce((t,b)=>t*256+ +b,0),ips=n=>[24,16,8,0].map(k=>Math.floor(n/2**k)%256).join('.');
const first=(ip,n)=>ips(Math.floor(ipn(ip)/2**(32-n))*2**(32-n)),last=(ip,n)=>ips(Math.floor(ipn(ip)/2**(32-n))*2**(32-n)+2**(32-n)-1);
const bmod=(bits,div)=>{const D=parseInt(div,2),n=div.length;let r=0;for(const b of bits){r=r*2+ +b;if(r>=2**(n-1))r^=D}return r.toString(2).padStart(n-1,'0')};
const hexsum=ws=>{const raw=ws.reduce((t,w)=>t+parseInt(w,16),0);let s=raw;while(s>65535)s=(s&65535)+Math.floor(s/65536);return {raw,s}};
const H4=n=>n.toString(16).toUpperCase().padStart(4,'0');
const floyd=edges=>{const D={},N=new Set();edges.split(',').forEach(e=>{const m=/(\w+)-(\w+)\s+(\d+)/.exec(e);N.add(m[1]);N.add(m[2]);D[m[1]+m[2]]=D[m[2]+m[1]]=+m[3]});const L=[...N],g=(a,b)=>a===b?0:D[a+b]===undefined?Infinity:D[a+b];
 for(const k of L)for(const i of L)for(const j of L)D[i+j]=Math.min(g(i,j),g(i,k)+g(k,j));return g};

/* ---------- the paper ---------- */
let P=null;
function q(ch,slide,prompt,right,wrong,why,x){assert.strictEqual(wrong.length,3,prompt);P.mcq.push(Object.assign({ch,slide,prompt,right:String(right),wrong:wrong.map(w=>[String(w[0]),w[1]]),why},x||{}))}
function w(ch,slide,prompt,a,steps,x){P.wr.push(Object.assign({ch,slide,prompt,a,steps},x||{}))}
const tbl=(head,rows)=>'<table class="tbl"><thead><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
const S=(why,tag)=>({why,tag});
function start(id,title,seed){P={id,title,seed,mcq:[],wr:[]}}
function end(){const marks=1.25;assert.strictEqual(P.mcq.length,52,'mcq '+P.mcq.length);
 /* the key's place: 13 on each letter, never three in a row, from a fixed seed */
 let s=P.seed;const rnd=()=>(s=(s*1103515245+12345)%2147483648)/2147483648,sh=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 /* chapters are mixed, as choosing the method is part of the question: never three in a row from one chapter */
 let ord;do ord=sh(P.mcq.map((_,i)=>i));while(ord.some((x,i)=>i>1&&TOP[P.mcq[x].ch]===TOP[P.mcq[ord[i-1]].ch]&&TOP[P.mcq[x].ch]===TOP[P.mcq[ord[i-2]].ch]));P.mcq=ord.map(i=>P.mcq[i]);
 let pos;do pos=sh([...Array(52)].map((_,i)=>i%4));while(pos.some((x,i)=>i>1&&x===pos[i-1]&&x===pos[i-2]));
 const plain=t=>t.replace(/<[^>]+>/g,'').trim().toLowerCase(),slides={},miss=[];
 /* the public build cuts plain text from "midterm" to the next full stop, so the note puts the word in a tag */
 /* slide: an id, or 're:...' = the first slide id of the chapter that matches */
 const sid=x=>{const f=slides[x.ch]=slides[x.ch]||fs.readFileSync(path.join(ROOT,'courses/net343',x.ch,'content.js'),'utf8');if(/^re:/.test(x.slide)){const id=[...f.matchAll(/\bid:\s*'([a-z0-9-]+)'/g)].map(m=>m[1]).find(i=>!/^check/.test(i)&&new RegExp(x.slide.slice(3)).test(i));if(id)return x.ch+':'+id;miss.push(x.ch+':'+x.slide);return}
  if(new RegExp("\\bid:\\s*'"+x.slide+"'").test(f))return x.ch+':'+x.slide;miss.push(x.ch+':'+x.slide)};
 const items=P.mcq.map((x,i)=>{const W=sh(x.wrong.slice()),o=W.map(y=>y[0]),no={};o.splice(pos[i],0,x.right);assert.strictEqual(new Set(o.map(plain)).size,4,'equal options: '+x.prompt+' '+o);
   W.forEach((y,k)=>{assert.ok(y[1],'no reason: '+x.prompt);no[k<pos[i]?k:k+1]=y[1]});
   return {id:'B-'+P.id+'-'+(i+101),kind:'mcq',topic:TOP[x.ch],mk:marks,slideId:sid(x),prompt:/^\s*</.test(x.prompt)?x.prompt:'<p>'+x.prompt+'</p>',fig:x.fig,o,a:pos[i],whyNot:no,why:x.why}});
 let blanks=0;P.wr.forEach((x,i)=>{const L=NPE.blanks(x.a);blanks+=L.length;
   L.forEach(({b})=>{NPE.keys(b).forEach(k=>assert.ok(NPE.right(b,k)));Object.keys(b.slips||{}).forEach(k=>assert.ok(!NPE.right(b,k),x.prompt+': a slip equals the key '+k));if(b.sel)assert.ok(b.sel.includes(NPE.keys(b)[0]))});
   items.push({id:'B-'+P.id+'-'+(53+i),kind:'np-grid',topic:TOP[x.ch],slideId:sid(x),prompt:x.prompt,fig:x.fig,a:x.a,steps:x.steps,why:'One mark for each blank.'})});
 assert.strictEqual(blanks,35,'blanks '+blanks);
 const txt=JSON.stringify(items);assert.ok(!/\u2014/.test(txt),'em dash');assert.ok(!/undefined|NaN/.test(txt),'undefined in '+(txt.match(/.{60}(undefined|NaN)/)||[])[0]);
 const dir=path.join(ROOT,'courses/net343/booklets',P.id);fs.mkdirSync(dir,{recursive:true});
 const put=(f,t)=>{const p=path.join(dir,f);fs.writeFileSync(p+'.tmp',t);fs.renameSync(p+'.tmp',p)},top='/* generated by courses/net343/_tools/mocks.js; edit mock1.js or mock2.js there, not this file */\n';
 put('questions.js',top+'QB.push(\n'+items.map(x=>JSON.stringify(x)).join(',\n')+'\n);\n');
 put('booklet.js',top+'BOOKLET='+JSON.stringify({mock:true,title:P.title,intro:'Chapters 7, 8, 3, 2, 4, 6 and 13 in one sitting.',booklet:{system:'net-practice',exam:{minutes:120,note:'Modelled on the format of the <b>midterm</b>. The real format of the final is not known, and 120 minutes is our estimate.'}}},null,1)+';\n');
 console.log(P.id+': 52 questions, '+blanks+' blanks, '+checks+' checks so far'+(miss.length?'; slides not there yet: '+miss.join(' '):''))}
module.exports={NAE,NRE,NCE,NLE,NSE,NTE,NSC,NSS,NPE,same,near,q,w,tbl,S,comma,ipn,ips,first,last,bmod,hexsum,H4,floyd,start,end};
if(require.main===module){require.cache[__filename]=module;require('./mock1.js');require('./mock2.js')}
