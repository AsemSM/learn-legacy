// For each slide at 1600x900: is the Remember (key) box fully above the footer? and any element overflowing at 390.
const path=require("path"),fs=require("fs");
const { chromium } = require(path.join(__dirname, "../../../swe363/ch6/_verify/pw/node_modules/playwright-core"));
const deck="file:///"+path.resolve(__dirname,"../../../../_build/swe326/only-rev.html").replace(/\\/g,"/");
const ids=[...fs.readFileSync(path.join(__dirname,"../content.js"),"utf8").matchAll(/\{id:'([a-z0-9-]+)',s:/g)].map(m=>m[1]);
(async()=>{const b=await chromium.launch({channel:"chromium"}).catch(()=>chromium.launch());
 for(const [w,h] of [[1600,900],[390,844]]){const p=await b.newPage({viewport:{width:w,height:h}});
  for(const id of ids){await p.goto(deck+"#rev-"+id);await p.waitForTimeout(400);
   const r=await p.evaluate((W)=>{const out=[];const s=document.querySelector('#slide')||document.body;
     if(W>1000){const k=[...document.querySelectorAll('.key,.remember,[class*=key]')].filter(e=>e.offsetParent&&e.textContent.trim().length>5).pop();
       const ft=document.querySelector('.foot,footer,.nav-foot,[class*=foot]');if(k){const kb=k.getBoundingClientRect();if(kb.bottom>window.innerHeight-70)out.push('key low '+Math.round(kb.bottom))}}
     else{[...s.querySelectorAll('*')].forEach(e=>{const b=e.getBoundingClientRect();if(b.width&&b.right>392&&!e.closest('pre,.fkt-wrap,.test-graph-tw,.test-graph-cols'))out.push(e.tagName+'.'+(e.className&&e.className.baseVal===undefined?e.className:'')+' '+Math.round(b.right))})}
     return out.slice(0,3)},w);
   if(r.length)console.log(w,id,r.join(' | '))}await p.close()}
 await b.close()})();
