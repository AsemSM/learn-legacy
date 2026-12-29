const path=require("path");const { chromium } = require(path.join(__dirname, "../../../swe363/ch6/_verify/pw/node_modules/playwright-core"));
const deck = "file:///" + path.resolve(__dirname, "../../../../_build/swe326/only-ch8.html").replace(/\\/g, "/");
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});
for(const id of process.argv.slice(2)){await p.goto(deck+"#ch8-"+id);await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const pn=document.querySelector('#slide .panel');return [...pn.querySelectorAll(':scope > *, :scope figure, :scope pre, :scope svg, :scope table')].map(e=>e.tagName+'.'+e.className+':'+Math.round(e.getBoundingClientRect().height)).join(' | ')+' TOTAL '+Math.round(pn.getBoundingClientRect().height)});console.log(id,r);
await p.screenshot({path:path.join(__dirname,'shots','w1180-'+id+'.png')});}
await b.close()})();
