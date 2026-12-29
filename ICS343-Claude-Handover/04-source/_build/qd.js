const fs=require('fs');const D='courses/db321/';const p=x=>String(x==null?'':x).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const ch=process.argv[2],re=process.argv[3]&&new RegExp(process.argv[3],'i');
const QB=new Function('S','AFTER',(ch==='mock'?'var QB=[];':'var QB=[];')+fs.readFileSync(D+(ch==='mock'?'booklets/mock-1':ch)+'/questions.js','utf8')+';return QB')([],{});
QB.forEach(q=>{const s=p(q.prompt)+' | '+(q.o||[]).map((o,i)=>(i===q.a?'*':'')+p(o)).join(' / ')+(q.st||[]).map(s=>' ['+p(s.t)+']').join('')+(q.parts||[]).map(s=>' {'+p(s.label)+': '+(s.sel?s.sel[s.a]:s.ans||'')+'}').join('')+' || '+p(q.why).slice(0,170);
if(!re||re.test(s))console.log(q.id+' '+q.kind+' '+s)});
