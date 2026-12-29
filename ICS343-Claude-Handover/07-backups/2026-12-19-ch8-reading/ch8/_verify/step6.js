const path=require("path");const {chromium}=require(path.join(__dirname,"../../../swe363/ch6/_verify/pw/node_modules/playwright-core"));
const deck="file:///"+path.resolve(__dirname,"../../../../_build/swe326/only-ch8.html").replace(/\\/g,"/");
(async()=>{const b=await chromium.launch({channel:"chromium"}).catch(()=>chromium.launch());const p=await b.newPage({viewport:{width:1600,height:900}});
await p.goto(deck+"#ch8-watch-row");await p.waitForTimeout(500);for(let i=0;i<5;i++)await p.click("#ch8-row-x");
const f=await p.$("#ch8-row");await f.screenshot({path:path.join(__dirname,"step6.png")});await b.close()})();
