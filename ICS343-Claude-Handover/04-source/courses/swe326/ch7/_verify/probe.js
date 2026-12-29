const path=require("path");const {chromium}=require(path.join(__dirname,"../../../swe363/ch6/_verify/pw/node_modules/playwright-core"));
const deck="file:///"+path.resolve(__dirname,"../../../../_build/swe326/only-ch7.html").replace(/\\/g,"/");
(async()=>{const b=await chromium.launch({channel:"chromium"}).catch(()=>chromium.launch());const p=await b.newPage({viewport:{width:390,height:844}});
for(const id of ["trash-trace","trash-cfgs"]){await p.goto(deck+"#ch7-"+id);await p.waitForTimeout(800);
const r=await p.evaluate(()=>{let o=[];let e0=document.querySelector(".ch7-run2");while(e0&&o.length<9){const b=e0.getBoundingClientRect();o.push(e0.tagName+"."+e0.className+":"+Math.round(b.left)+"-"+Math.round(b.right)+" "+getComputedStyle(e0).gridTemplateColumns);e0=e0.parentElement}return o;document.querySelectorAll(".slide *").forEach(e=>{const b=e.getBoundingClientRect();if(b.right>391&&b.width>0)o.push(e.className+':'+Math.round(b.right)+':'+Math.round(b.width))});return o.slice(0,8)});console.log(id,r)}
await b.close()})();
