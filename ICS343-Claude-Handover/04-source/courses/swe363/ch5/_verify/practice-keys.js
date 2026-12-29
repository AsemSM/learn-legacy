// Practice keys for ch5 (non-React items), Node 24: node practice-keys.js
const esbuild=require('esbuild'),http=require('http');
const out=(id,...a)=>console.log(id,'|',...a);
const tryParse=s=>{try{return JSON.stringify(JSON.parse(s))}catch(e){return e.name}};
(async()=>{
// N1: which variable holds units
{const zip=90210,apiKey="APIKEY";let queryString="zip="+zip+"&units=imperial&appid="+apiKey;out('W5-N1 queryString',queryString,'| metric version:',queryString.replace('imperial','metric'))}
// N2: the key is in the URL the browser sends (visible)
out('W5-N2 url the browser requests','https://api.openweathermap.org/data/2.5/weather?zip=90210&units=imperial&appid=APIKEY');
// N3: CORS header with and without cors middleware (express 5 + cors not installed here: plain http)
await new Promise(ok=>{const s1=http.createServer((q,r)=>{if(q.url==='/cors')r.setHeader('Access-Control-Allow-Origin','*');r.end('{}')}).listen(0,async()=>{const port=s1.address().port;
  for(const u of ['/cors','/nocors']){const r=await fetch(`http://localhost:${port}${u}`,{headers:{Origin:'http://mywebsite.com'}});out('W5-N3',u,'ACAO =',r.headers.get('access-control-allow-origin'))}s1.close();ok()})});
// N4: XHR handler with a fake request that answers 404
{const page={innerHTML:''};global.document={getElementById:()=>page};
 function responseReceivedHandler(){let weatherInfo=document.getElementById("weather");if(this.status===200){weatherInfo.innerHTML="<p>Current temp: "+this.response.main.temp+"</p>"}else{weatherInfo.innerHTML="Weather data unavailable."}}
 let threw=false;try{responseReceivedHandler.call({status:404,response:{cod:"404",message:"city not found"}})}catch(e){threw=true}out('W5-N4',JSON.stringify(page.innerHTML),'threw:',threw)}
// N5, strict slide
for(const s of ['[0, 1, 2,]','{"name": "Joe"}',"{'name': 'Joe'}",'5','{name: "Joe"}','"hi"','null','','[0, 1, 2]'])out('W5-N5/json-strict',JSON.stringify(s),'->',tryParse(s));
// N6
{const data=JSON.parse(`[{ "name": "oreo", "type": "cookie", "flavors": ["chocolate", "vanilla"], "favorite": false, "created": 1912 },
 { "name": "snickers", "type": "candy bar", "flavors": ["chocolate", "peanuts", "caramel", "nougat"], "favorite": true, "created": 1930 },
 { "name": "malt", "type": "frozen dairy", "flavors": ["vanilla", "chocolate", "strawberry"], "favorite": false, "created": 1922 }]`);
 out('W5-N6',typeof data[0].created,JSON.stringify(data[1].flavors[2]),data.length,data[2].favorite,typeof data[2].favorite)}
// N7, check-json
out('W5-N7',JSON.stringify({id:7,note:undefined,save:function(){},on:new Date("2001-01-01")}));
out('check-json',JSON.stringify({a:1,b:undefined,c:[undefined]}));
// N8
out('W5-N8',JSON.stringify(JSON.stringify({a:{b:1,c:3}},null,"  ")));
// N10, check-jsx compile, N11 compile
for(const [k,src] of [['A two siblings','const names = <p>Marcus</p><p>Lee</p>;'],['B parens siblings','const names = (<p>Marcus</p> <p>Lee</p>);'],['C unclosed fragment','const names = <><p>Marcus</p><p>Lee</p>;'],['D div','const names = (<div><p>Marcus</p><p>Lee</p></div>);'],['fragment var','const g = (<><li>Bananas</li><li>Corn</li></>);'],['href quoted braces','const a = <a href="{url}">Videos</a>;']]){
 try{await esbuild.transform(src,{loader:'jsx'});out('W5-N10',k,'compiles')}catch(e){out('W5-N10',k,'ERROR',e.errors[0].text.slice(0,70))}}
// N23: fetch on a 404
await new Promise(ok=>{const s=http.createServer((q,r)=>{if(q.url.startsWith('/weather.php')){r.setHeader('content-type','application/json');r.end('{"success":true,"forecast":[{"high":82}]}')}else{r.statusCode=404;r.end('Not Found')}}).listen(0,async()=>{
 const port=s.address().port;let logged=[],err=null;
 async function fetchForecast(url){const response=await fetch(url);if(response.ok){const result=await response.json();logged.push("Day 1 high is "+result.forecast[0].high)}return response}
 try{const r=await fetchForecast(`http://localhost:${port}/weather.ph?zip=90210`);out('W5-N23 status',r.status,'ok',r.ok,'logged',JSON.stringify(logged))}catch(e){err=e}out('W5-N23 threw',!!err);
 const r2=await fetchForecast(`http://localhost:${port}/weather.php?zip=90210`);out('W5-N23 control',r2.status,JSON.stringify(logged));
 try{await fetch(`http://localhost:1/x`)}catch(e){out('W5-N23 network failure rejects',e.name+': '+e.message)}
 s.close();ok()})});
})();
