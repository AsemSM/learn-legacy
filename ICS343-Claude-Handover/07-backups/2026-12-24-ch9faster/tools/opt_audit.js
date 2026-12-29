// Option audit: is the right answer a length tell? where does it sit? Usage: node tools/opt_audit.js courses/swe363/ch4
const fs=require('fs'),vm=require('vm'),path=require('path');
const dir=process.argv[2];const strip=s=>String(s).replace(/<[^>]+>/g,'').replace(/&[a-z]+;/g,'x').trim().length;
const ctx={console};vm.createContext(ctx);
vm.runInContext('var S=[],QB=[],QB_INFO={},LESSON={};var esc=x=>x,plain=x=>x;function stepPlayer(){};var K=new Proxy({},{get:()=>()=>({})});var FIGK=K,U1=K;',ctx);
for(const f of ['content.js','questions.js']){const p=path.join(dir,f);if(!fs.existsSync(p))continue;try{vm.runInContext(fs.readFileSync(p,'utf8'),ctx,{filename:f})}catch(e){console.log(f,'eval error:',e.message)}}
function audit(items,label){let n=0,longest=0,shortest=0,pos={},flag=[];for(const q of items||[]){const o=q&&(q.o||q.opts||q.options);if(!Array.isArray(o)||typeof q.a!=='number'||o.length<3)continue;n++;const L=o.map(strip),mx=Math.max(...L),mn=Math.min(...L);
 if(L[q.a]===mx&&L.filter(x=>x===mx).length===1){longest++;if(mx>1.4*[...L].sort((a,b)=>b-a)[1])flag.push(q.id)}
 if(L[q.a]===mn)shortest++;pos[q.a]=(pos[q.a]||0)+1}
 console.log(`${label}: ${n} single-answer items; right is longest ${longest} (${n?Math.round(100*longest/n):0}%, chance ~${n?Math.round(100/4):0}%), shortest ${shortest}; positions ${JSON.stringify(pos)}${flag.length?'; much longer than the rest: '+flag.join(', '):''}`)}
audit(ctx.S,'checks');audit(ctx.QB,'practice');
