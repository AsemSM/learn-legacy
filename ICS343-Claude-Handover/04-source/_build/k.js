const fs=require('fs');let out=new Set(JSON.parse(fs.readFileSync('courses/db321/course.json','utf8')).qb.out.ids);
const P=s=>String(s||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();let ex={};
for(const c of ['ch6','ch7','ch8a','ch8b','ch9a','ch9b']){const B=[];new Function('QB',fs.readFileSync('courses/db321/'+c+'/questions.js','utf8'))(B);B.filter(q=>!out.has(q.id)&&q.kind!=='mcq').forEach(q=>{if(!ex[q.kind+(q.fig?'f':'')]){ex[q.kind+(q.fig?'f':'')]=1;console.log('EX',JSON.stringify(q).slice(0,1100))}
if(q.kind==='type')console.log(q.id,P(q.prompt).slice(-60),JSON.stringify(q.answers));if(q.kind==='tf')console.log(q.id,q.st.length,q.st[0].a);if(q.kind==='fill')console.log(q.id,Object.keys(q)+'')});
const m=B.find(q=>q.kind==='mcq'&&q.id[0]==='B');if(c==='ch9b')console.log('MCQ',JSON.stringify(m))}
