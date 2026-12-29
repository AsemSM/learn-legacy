const path=require('path');const {chromium}=require(path.join(__dirname,'../../../swe363/ch6/_verify/pw/node_modules/playwright-core'));
(async()=>{const b=await chromium.launch({channel:'chromium'}).catch(()=>chromium.launch());const p=await b.newPage({viewport:{width:1500,height:900}});
await p.goto('file:///'+path.join(__dirname,'shots','graphs.html').replace(/\\/g,'/'));await p.screenshot({path:path.join(__dirname,'shots','graphs.png'),fullPage:true});await b.close()})();
