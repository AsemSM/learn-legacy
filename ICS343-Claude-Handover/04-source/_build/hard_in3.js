const fs=require('fs'),L=require('./hard3.js');
const W={ch6:null,ch7:'ch7q_x',ch8a:'ch8q_x',ch8b:'ch8bq_x',ch9a:'ch9a_x',ch9b:'ch9b_x'},P={ch6:'X6-',ch7:'X7-',ch8a:'X8A-',ch8b:'X8B-',ch9a:'X9A-',ch9b:'X9B-'};
const load=t=>{const QB=[];new Function('QB',t)(QB);return QB},bt=s=>'`'+s.replace(/\\/g,'\\\\').replace(/`/g,'\\`').replace(/\$\{/g,'\\${')+'`';
const log=[];
for(const c in W){const f=`courses/db321/${c}/questions.js`,src=fs.readFileSync(f,'utf8'),before=load(src);let ls=src.split('\n');
 let n=Math.max(...before.filter(q=>q.id.startsWith(P[c])).map(q=>+q.id.slice(P[c].length)));const olds=[],news=[];
 for(const x of L.filter(x=>x.c===c)){const id=P[c]+x.old,old=before.find(q=>q.id===id);n++;
  const isS=l=>W[c]?l.startsWith(W[c]+'('):/^\{id:'/.test(l),mine=l=>W[c]?l.startsWith(`${W[c]}(${x.old},`):l.startsWith(`{id:'${id}'`);
  const s=ls.findIndex(mine);if(s<0)throw id;let e=s+1;while(e<ls.length&&!isS(ls[e])&&!/^\s*(\)|\/\*|QB\.|$)/.test(ls[e]))e++;
  const last=ls[e-1].trimEnd().endsWith(',')?',':'';
  const o=x.o.slice(1),m=x.m.slice();o.splice(old.a,0,x.o[0]);m.splice(old.a,0,null);
  const miss='{'+m.map((v,i)=>v?`${i}:{why:${bt(v[0])},tag:'${v[1]}'}`:'').filter(Boolean).join(',')+'}';
  const body=`\n prompt:${bt(x.p)},\n o:[${o.map(bt).join(',')}],a:${old.a},\n miss:${miss},\n why:${bt(x.w)},\n idea:${bt(x.i)}}`;
  const head=W[c]?`${W[c]}(${n},${old.sec},{`:`{id:'${P[c]}${n}',sec:${old.sec},from:'new',label:'X${n}',kind:'mcq',form:'Extra: multiple choice',src:'Written for this deck',ansFrom:'ours',`;
  ls.splice(s,e-s,...(head+body+(W[c]?')':'')+last).split('\n'));olds.push(id);news.push(P[c]+n);log.push(id+'>'+P[c]+n)}
 const out=ls.join('\n'),after=load(out),J=a=>JSON.stringify(a);
 const keep=before.filter(q=>!olds.includes(q.id)),k2=after.filter(q=>!news.includes(q.id));
 if(after.length!==before.length||J(keep)!==J(k2))throw c+' something else changed';
 fs.writeFileSync(f,out);
 const cf=`courses/db321/${c}/_verify/check.js`,cl=fs.readFileSync(cf,'utf8').split('\n');fs.writeFileSync(cf,cl.filter(l=>!olds.some(i=>l.trimStart().startsWith(`'${i}':`))).join('\n'));
 console.log(c,before.length,after.length,news.join(' '))}
fs.writeFileSync('_build/hard_map3.txt',log.join('\n'));
