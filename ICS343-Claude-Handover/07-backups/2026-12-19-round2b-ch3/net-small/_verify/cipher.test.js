/* node systems/net-small/_verify/cipher.test.js : the slides' examples, published odd answers, and random cases against a second method. */
const E=require('../cipher.js'),A=require('assert'),C=require('crypto');let n=0;const eq=(a,b,m)=>{A.deepStrictEqual(a,b,m);n++},R=k=>Math.floor(Math.random()*k),W=k=>Array.from({length:k},()=>String.fromCharCode(97+R(26))).join('');
/* slides */
eq(E.additive({text:'hello',k:15}).out,'WTAAD');eq(E.additive({text:'WTAAD',k:15,dec:true}).out,'hello');
eq(E.autokey({text:'Attack is today',k:12}).out,'MTMTCMSALHRDY');eq(E.autokey({text:'MTMTCMSALHRDY',k:12,dec:true}).out,'attackistoday');
eq(E.transpose({text:'enemyattackstonight',key:'3 1 4 5 2'}).out,'ETTHEAKIMAOTYCNZNTSG');eq(E.transpose({text:'ETTHEAKIMAOTYCNZNTSG',key:[3,1,4,5,2],dec:true}).out,'enemyattackstonightz');
eq(E.power({a:26,b:37,m:77}).out,5);eq(E.power({a:26,b:37,m:77}).squares.map(s=>s.r),[26,60,58,53,37,60]);eq(E.power({a:26,b:37,m:77}).parts,[32,4,1]);
let r=E.rsa({p:7,q:11,e:13,m:5});eq([r.keys.n,r.keys.phi,r.keys.d,r.c,r.back],[77,60,37,26,5]);
let d=E.dh({p:23,g:5,x:6,y:15});eq([d.R1,d.R2,d.K,d.K2],[8,19,2,2]);d=E.dh({p:23,g:7,x:3,y:6});eq([d.R1,d.R2,d.K],[21,4,18]);
eq(E.keysNeeded({n:100}).symmetric,4950);eq(E.keysNeeded({n:50}).symmetric,1225);
/* published answers */
eq(E.additive({text:'this is an exercise',k:20}).out,'NBCMCMUHYRYLWCMY');eq(E.brute({cipher:'UVACLYZLJBYL'}).tries[6].text,'notversecure');
eq(E.swap({w:'10011011'}).out,'10111001');eq(E.swap({w:'10111001'}).out,'10011011');eq(E.inverseKey({key:'3 1 4 5 2'}).inverse,[2,5,1,3,4]);
eq(E.frequent({cipher:'XLILSYWIMWRSAJSVWEPIJSVJSYVQMPPMSRHSPPEVWMXMWASVXLQSVILYVVCFIJSVIXLIWIPPIVVIGIMZIWQSVISJJIVW'}).k,4);
eq(E.shift({w:'10011011',k:3,dir:'left'}).out,'11011100');eq(E.shift({w:'11011100',k:3,dir:'right'}).out,'10011011');
eq(E.mono({text:'an exercise',map:'zyxwvutsrqponmlkjihgfedcba'}).out,'ZMVCVIXRHV');
for(let i=0;i<200;i++){const t=W(1+R(30)),k=R(26);let c=E.additive({text:t,k}).out;eq(c,[...t].map(x=>String.fromCharCode((x.charCodeAt(0)-97+k)%26+65)).join(''));eq(E.additive({text:c,k,dec:true}).out,t);
 c=E.autokey({text:t,k}).out;eq(c,[...t].map((x,j)=>String.fromCharCode((x.charCodeAt(0)-97+(j?t.charCodeAt(j-1)-97:k))%26+65)).join(''));eq(E.autokey({text:c,k,dec:true}).out,t);
 const m=2+R(5),key=Array.from({length:m},(_,j)=>j+1).sort(()=>Math.random()-.5);if(t.length>=1){const x=E.transpose({text:t,key}),pad=t+'z'.repeat((m-t.length%m)%m);let o='';for(const c0 of key)for(let j=c0-1;j<pad.length;j+=m)o+=pad[j];eq(x.out,o.toUpperCase());eq(E.transpose({text:x.out,key,dec:true}).out,pad)}
 const a=R(5000),b=1+R(900),M=2+R(5000);let z=1n;for(let j=0;j<b;j++)z=z*BigInt(a)%BigInt(M);eq(E.power({a,b,m:M}).out,Number(z));
 const P=[3,5,7,11,13,17,19,23,29,31,37,41].sort(()=>Math.random()-.5),phi=(P[0]-1)*(P[1]-1);let e=2;const es=[];for(;e<phi;e++)if(E.gcd(phi,e)===1)es.push(e);if(es.length){e=es[R(es.length)];const K=E.rsaKeys({p:P[0],q:P[1],e}),msg=R(K.n),q=E.rsa({p:P[0],q:P[1],e,m:msg});let dd=1;while(dd*e%phi!==1)dd++;eq(K.d,dd);eq(E.dByTrial({phi,e}).d,dd);eq(q.back,msg);eq(q.verified,msg)}
 const pr=[11,13,17,19,23,29,31,37][R(8)],g=2+R(pr-3),x=1+R(pr-2),y=1+R(pr-2),q=E.dh({p:pr,g,x,y});let kk=1;for(let j=0;j<x*y;j++)kk=kk*g%pr;eq(q.K,kk);eq(q.K2,kk);
 const s=W(R(140))+'!';eq(E.sha256({text:s}).hex,C.createHash('sha256').update(s).digest('hex'));const by=[...C.randomBytes(1+R(12))];eq(E.base64({bytes:by}).out,Buffer.from(by).toString('base64'));eq(E.unbase64({text:E.base64({bytes:by}).out}).bytes,by)}
let u=E.udp({hex:'CB84 000D 001C 001C'});eq([u.src,u.dst,u.total,u.data,u.direction,u.checksumUsed],[52100,13,28,20,'client to server',true]);
eq(E.base64({text:'Man'}).out,'TWFu');eq(E.modes({mode:'ecb',blocks:['1010','1010','0111'],key:'0110'}).out[0],E.modes({mode:'ecb',blocks:['1010','1010','0111'],key:'0110'}).out[1]);
const F=[{iface:1,sip:'131.34.0.0/16',sport:'*',dip:'*',dport:'*'},{iface:1,sip:'*',sport:'*',dip:'*',dport:23},{iface:1,sip:'*',sport:'*',dip:'194.78.20.8',dport:'*'},{iface:2,sip:'*',sport:'*',dip:'*',dport:80}];
eq(E.filter({rules:F,packet:{iface:1,sip:'131.34.7.9',sport:5000,dip:'194.78.20.3',dport:25}}).rule,1);eq(E.filter({rules:F,packet:{iface:1,sip:'8.8.8.8',sport:5000,dip:'194.78.20.3',dport:80}}).blocked,false);eq(E.filter({rules:F,packet:{iface:2,sip:'194.78.20.3',sport:5000,dip:'8.8.8.8',dport:80}}).rule,4);
for(const f of [()=>E.additive({text:'',k:3}),()=>E.rsaKeys({p:7,q:7,e:5}),()=>E.rsaKeys({p:7,q:11,e:15}),()=>E.transpose({text:'abc',key:'1 1 2'})]){A.throws(f);n++}
console.log('net-small cipher:',n,'checks ok');
