const fs=require('fs');const p=process.argv[2],r=process.argv[3].trim().split(/\s+/),K=JSON.parse(fs.readFileSync('_build/hard_key_old.json'));
let bad=[];r.forEach((x,i)=>{const k=K[p+(i+1)];if(k[1]!==x[0])bad.push(k.join(' ')+' got '+x)});console.log(r.length,'answers, differs:',bad.join('; ')||'none');
const E=(process.argv[4]||'').split(',');const all={};['ch6','ch7','ch8a','ch8b','ch9a','ch9b'].forEach(c=>{const QB=[];new Function('QB',fs.readFileSync(`courses/db321/${c}/questions.js`,'utf8'))(QB);QB.forEach(q=>all[q.id]=q)});
const t=s=>s.replace(/<[^>]+>/g,' ');E.filter(Boolean).forEach(n=>{const q=all[K[p+n][0]];console.log('\n'+q.id,'sec',q.sec,t(q.prompt),q.fig?JSON.stringify(q.fig).slice(0,420):'','\n ',q.o.map((o,i)=>(i===q.a?'*':'')+t(o)).join(' / '))});
