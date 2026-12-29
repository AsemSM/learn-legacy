/* node courses/db321/_tools/blind.js ch6 : writes _build/cold/<ch>-q.txt (questions without keys, figures as data) and <ch>-key.json. Then: node ... ch6 grade answers.json */
const fs=require('fs'),ch=process.argv[2],QB=[];
new Function('QB',fs.readFileSync('courses/db321/'+ch+'/questions.js','utf8')+';return 0')(QB);
const t=x=>String(x==null?'':x).replace(/<\/(p|tr|li|div)>|<br>/g,'\n').replace(/<\/t[dh]>/g,' | ').replace(/<[^>]+>/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/\n\s*\n/g,'\n').trim();
const key={};
QB.forEach(q=>{const k=q.kind||'mcq';key[q.id]=k==='mcq'?q.a:k==='multi'?q.a:k==='tf'?q.st.map(s=>s.a):k==='type'?(q.answers||[q.num]):k==='fill'?q.parts.map(p=>p.sel?p.a:('num'in p?p.num:p.ans)):k==='order'?q.items.map(t):null});
if(process.argv[3]==='grade'){const A=JSON.parse(fs.readFileSync(process.argv[4],'utf8'));let ok=0,n=0;const N=x=>String(x).toLowerCase().replace(/[\s'"`;().,]+/g,'');
 Object.keys(key).forEach(id=>{if(key[id]==null)return;n++;const a=A[id],k=key[id],q=QB.find(q=>q.id===id);let r;
  if(q.kind==='type')r=k.some(x=>N(x)===N(a));else if(q.kind==='fill')r=Array.isArray(a)&&k.every((x,i)=>Array.isArray(x)?x.some(y=>N(y)===N(a[i])):N(x)===N(a[i]));else r=JSON.stringify(k)===JSON.stringify(a);
  if(r)ok++;else console.log(id,q.kind||'mcq','key',JSON.stringify(k).slice(0,140),'got',JSON.stringify(a))});console.log(ok+'/'+n)}
else{fs.writeFileSync('_build/cold/'+ch+'-key.json',JSON.stringify(key));
 fs.writeFileSync('_build/cold/'+ch+'-q.txt',QB.map(q=>'### '+q.id+' ['+(q.kind||'mcq')+']\n'+(q.fig?'FIGURE '+JSON.stringify(q.fig)+'\n':'')+t(q.prompt)+'\n'+(q.o?q.o.map((o,i)=>i+') '+t(o)).join('\n'):'')+(q.st?q.st.map((s,i)=>'statement '+i+': '+t(s.t)).join('\n'):'')+(q.parts?q.parts.map((p,i)=>'part '+i+': '+t(p.label)+(p.sel?' options '+p.sel.map((s,j)=>j+'='+t(s)).join('; '):'')).join('\n'):'')+(q.items?'put in order: '+q.items.map(t).sort().join(' / '):'')).join('\n\n'));console.log(QB.length,'questions')}
