const http=require('http');
const s=http.createServer((q,r)=>{if(q.url.startsWith('/weather?zip=90210')){r.setHeader('Content-Type','application/json');r.end(JSON.stringify({success:true,forecast:[{high:82,low:72,desc:"mostly sunny"},{high:84,low:72,desc:"cloudy"}]}))}else if(q.url.startsWith('/weather')){r.setHeader('Content-Type','application/json');r.end(JSON.stringify({success:false,error:"Invalid ZIP"}))}else{r.statusCode=404;r.end('Not found')}}).listen(0,async()=>{
 const base='http://localhost:'+s.address().port;
 const p=fetch(base+'/weather?zip=90210');console.log('fetch returns', p.constructor.name);
 const r=await p;console.log('ok',r.ok,'status',r.status);const jp=r.json();console.log('json() returns',jp.constructor.name);const j=await jp;console.log('Day 1 high is '+j.forecast[0].high, typeof j);
 const r404=await fetch(base+'/nope');console.log('404 ok',r404.ok,'status',r404.status,'(no throw)');
 const rbad=await fetch(base+'/weather?zip=');console.log('bad zip ok',rbad.ok,await rbad.json());
 try{await fetch('http://localhost:1/x')}catch(e){console.log('network error rejects:',e.name,e.message)}
 try{const t=await fetch(base+'/nope');await t.json()}catch(e){console.log('json on non-JSON:',e.name)}
 async function f(){return 5};console.log('async fn returns',f().constructor.name);
 console.log('order:');console.log('A');fetch(base+'/weather?zip=90210').then(r=>r.json()).then(d=>{console.log('C',d.forecast[0].high);s.close()});console.log('B');
});
