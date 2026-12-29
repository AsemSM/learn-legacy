const M=require('./load.js')();const strip=h=>String(h).replace(/<[^>]*>/g,'');
let bad=0,N=20000,ex=null;for(let i=0;i<N;i++){const p=M.m2_GEN.ck4();if(/= 0000<br>Wrap|= 000\d<br>Wrap/.test(p.working)||/Wrap:.*Wrap:/.test(strip(p.working))){bad++;ex=ex||strip(p.text)+' || '+p.working}}
console.log('ck4 double-wrap freq',bad/N,ex);
bad=0;ex=null;for(let i=0;i<N;i++){const p=M.m2_GEN.ckRx();if(/Wrap:.*Wrap:/.test(strip(p.working))){bad++;ex=ex||strip(p.text)+' || '+p.working}}console.log('ckRx double-wrap freq',bad/N,ex);
console.log(M.m2_wrapLines([0xFFFF,0xFFFF,0x0001,0xFFFF],16).lines, M.m2_wrapLines([15,15,1],4).lines);
// proposed fix
function m2_hex4(x){return ('0000'+(x>>>0).toString(16).toUpperCase()).slice(-4)}function m2_b4(x){return ('0000'+x.toString(2)).slice(-4)}
function fixed(items,bits){var Mx=(1<<bits)-1,s=0,L=[];items.forEach(function(x){s+=x});var f=function(x){return bits===16?'0x'+x.toString(16).toUpperCase():x+' = '+x.toString(2)};
  L.push('Sum = '+f(s));while(s>Mx){var left=Math.floor(s/(Mx+1)),right=s&Mx,ns=left+right;L.push('Wrap: '+(bits===16?'0x'+left.toString(16).toUpperCase()+' + 0x'+m2_hex4(right):left.toString(2)+' + '+m2_b4(right))+' = '+(bits===16?'0x'+(ns>Mx?ns.toString(16).toUpperCase():m2_hex4(ns)):(ns>Mx?ns.toString(2):m2_b4(ns)+' ('+ns+')')));s=ns}
  return {lines:L,sum:s,comp:(~s)&Mx}}
console.log(fixed([15,15,1],4),fixed([0xFFFF,0xFFFF,0x0001,0xFFFF],16),fixed([7,11,12,0,6],4));
