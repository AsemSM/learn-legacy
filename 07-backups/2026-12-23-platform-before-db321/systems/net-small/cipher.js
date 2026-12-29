/* net-small, cipher topic: pure engine (no DOM, runs in node). Every op takes one object, validates it and returns the steps
   a student writes on paper. Letters: a = 0 to z = 25; plaintext lowercase, ciphertext uppercase. Tested by _verify/cipher.test.js. */
var NSC=(function(){
 function fail(m){throw new Error(m)}
 function mod(a,n){return ((a%n)+n)%n}
 function letters(t){var s=String(t==null?'':t).toLowerCase().replace(/[^a-z]/g,'');if(!s)fail('Need at least one letter a to z.');return s.split('').map(function(c){return c.charCodeAt(0)-97})}
 function low(v){return String.fromCharCode(97+v)}
 function up(v){return String.fromCharCode(65+v)}
 function int(x,n,lo,hi){x=+x;if(x!==Math.floor(x)||!isFinite(x)||(lo!=null&&x<lo)||(hi!=null&&x>hi))fail('Need a whole number for '+n+(lo!=null?', '+lo+(hi!=null?' to '+hi:' or more'):'')+'.');return x}
 /* additive: rows {p, pv, k, sum, cv, c}; dec:true turns ciphertext back */
 function additive(o){var k=int(o.k,'the key',0,25),d=!!o.dec,rows=letters(o.text).map(function(v){var s=d?v-k:v+k,r=mod(s,26);return {from:d?up(v):low(v),v:v,k:k,sum:s,r:r,to:d?low(r):up(r)}});
  return {rows:rows,out:rows.map(function(r){return r.to}).join('')}}
 /* every key from 1 to 25 tried on a ciphertext */
 function brute(o){var L=[];for(var k=1;k<26;k++)L.push({k:k,text:additive({text:o.cipher,k:k,dec:true}).out});return {tries:L}}
 /* the additive key a ciphertext shows if its most frequent letter stands for `like` (default e) */
 function frequent(o){var n=[],i;for(i=0;i<26;i++)n.push(0);letters(o.cipher).forEach(function(v){n[v]++});var m=n.indexOf(Math.max.apply(0,n)),e=letters(o.like||'e')[0],k=mod(m-e,26);return {letter:up(m),count:n[m],k:k,text:additive({text:o.cipher,k:k,dec:true}).out}}
 /* autokey: the key stream is k1, then the plaintext's own values */
 function autokey(o){var k=int(o.k,'the first subkey',0,25),d=!!o.dec,rows=letters(o.text).map(function(v){var s=d?v-k:v+k,r=mod(s,26),row={from:d?up(v):low(v),v:v,k:k,sum:s,r:r,to:d?low(r):up(r)};k=d?r:v;return row});
  return {rows:rows,out:rows.map(function(r){return r.to}).join(''),stream:rows.map(function(r){return r.k})}}
 /* a monoalphabetic table: map = 26 letters, the substitute of a, b, c ... */
 function mono(o){var m=letters(o.map);if(m.length!==26||m.slice().sort(function(a,b){return a-b}).some(function(v,i){return v!==i}))fail('Need 26 different letters.');return {out:letters(o.text).map(function(v){return up(m[v])}).join('')}}
 /* transposition: write row by row, output column j takes input column key[j], read column by column */
 function keyOf(key){var k=(Array.isArray(key)?key:String(key).split(/[\s,]+/)).map(Number),n=k.length;if(n<2||k.slice().sort(function(a,b){return a-b}).some(function(v,i){return v!==i+1}))fail('The key must hold 1 to '+n+', each once.');return k}
 function inverseKey(o){var k=keyOf(o.key),r=[];k.forEach(function(v,i){r[v-1]=i+1});return {key:k,inverse:r}}
 function transpose(o){var k=keyOf(o.key),n=k.length,s=letters(o.text).map(low),rows=[],perm=[],i,j;
  if(o.dec){if(s.length%n)fail('The ciphertext must fill whole rows.');var R=s.length/n;for(i=0;i<R;i++){perm.push([]);for(j=0;j<n;j++)perm[i].push(s[j*R+i])}
   var inv=inverseKey({key:k}).inverse;rows=perm.map(function(r){return inv.map(function(c){return r[c-1]})});return {key:k,rows:rows,perm:perm.map(function(r){return r.map(function(c){return c.toUpperCase()})}),out:rows.map(function(r){return r.join('')}).join('')}}
  var pad=0;while(s.length%n){s.push(o.pad||'z');pad++}
  for(i=0;i<s.length;i+=n)rows.push(s.slice(i,i+n));
  perm=rows.map(function(r){return k.map(function(c){return r[c-1].toUpperCase()})});var out='';for(j=0;j<n;j++)perm.forEach(function(r){out+=r[j]});return {key:k,rows:rows,perm:perm,pad:pad,out:out}}
 /* bits */
 function bits(w){w=String(w).replace(/\s/g,'');if(!/^[01]+$/.test(w))fail('Need bits, 0 and 1 only.');return w}
 function xor(o){var a=bits(o.a),b=bits(o.b);if(a.length!==b.length)fail('XOR needs two words of the same length.');return {out:a.split('').map(function(c,i){return c===b[i]?'0':'1'}).join('')}}
 function shift(o){var w=bits(o.w),k=mod(int(o.k,'the shift'),w.length);if(o.dir==='right')k=mod(-k,w.length);return {out:w.slice(k)+w.slice(0,k)}}
 function swap(o){var w=bits(o.w);if(w.length%2)fail('Swap needs an even number of bits.');return shift({w:w,k:w.length/2})}
 function pbox(o){var w=bits(o.w);return {out:o.table.map(function(i){return w[int(i,'a table entry',1,w.length)-1]}).join('')}}
 /* ECB and CBC with a toy 4-bit block cipher: swap the two halves, then XOR the key (teaching only) */
 function toyE(b,key){return xor({a:swap({w:b}).out,b:key}).out}
 function modes(o){var prev=o.iv||'0000',cbc=o.mode==='cbc',rows=o.blocks.map(function(p,i){var x=cbc?xor({a:p,b:prev}).out:p,c=toyE(x,o.key),r={n:i+1,p:p,prev:cbc?prev:null,x:x,c:c};prev=c;return r});return {rows:rows,out:rows.map(function(r){return r.c})}}
 /* numbers */
 function gcd(a,b){while(b){var t=mod(a,b);a=b;b=t}return a}
 function isPrime(n){if(n<2||n%1)return false;for(var i=2;i*i<=n;i++)if(n%i===0)return false;return true}
 /* extended Euclid on (a, b), a > b: rows q, r1, r2, r, t1, t2, t with t = t1 - q*t2; the inverse of b mod a */
 function euclid(o){var a=int(o.a,'a',2),b=int(o.b,'b',1,o.a-1),r1=a,r2=b,t1=0,t2=1,rows=[];while(r2>0){var q=Math.floor(r1/r2),r=r1-q*r2,t=t1-q*t2;rows.push({q:q,r1:r1,r2:r2,r:r,t1:t1,t2:t2,t:t});r1=r2;r2=r;t1=t2;t2=t}
  return {gcd:r1,rows:rows,t:t1,inverse:r1===1?mod(t1,a):null}}
 /* the quick search: the smallest k with (phi*k + 1) divisible by e */
 function dByTrial(o){var phi=int(o.phi,'phi',2),e=int(o.e,'e',1);if(gcd(phi,e)!==1)fail('e shares a factor with phi, so it has no d.');var L=[];for(var k=0;k<e;k++){var n=phi*k+1;L.push({k:k,n:n,ok:n%e===0});if(n%e===0)return {tries:L,k:k,d:n/e}}}
 /* a^b mod m by repeated squaring: squares {pow, prev, raw, r, used}, products {by, pow, raw, r} */
 function power(o){var a=int(o.a,'a',0),b=int(o.b,'b',1),m=int(o.m,'the modulus',2,60000000),bin=b.toString(2),S=[],P=[],i,r=mod(a,m),acc=null;
  for(i=0;i<bin.length;i++){var raw=i?r*r:a;if(raw>9e15)fail('Numbers too large.');var prev=r;r=mod(raw,m);S.push({pow:Math.pow(2,i),prev:i?prev:null,raw:raw,r:r,q:(raw-r)/m,used:bin[bin.length-1-i]==='1'})}
  S.slice().reverse().forEach(function(s){if(!s.used)return;if(acc===null){acc=s.r;P.push({pow:s.pow,raw:null,r:acc})}else{var w=acc*s.r;P.push({pow:s.pow,left:acc,by:s.r,raw:w,r:mod(w,m)});acc=mod(w,m)}});
  return {bin:bin,parts:S.filter(function(s){return s.used}).map(function(s){return s.pow}).reverse(),squares:S,products:P,out:acc}}
 function rsaKeys(o){var p=int(o.p,'p',2),q=int(o.q,'q',2);if(!isPrime(p)||!isPrime(q)||p===q)fail('p and q must be two different primes.');var n=p*q,phi=(p-1)*(q-1),e=int(o.e,'e',2,phi-1),g=gcd(phi,e);if(g!==1)fail('e = '+e+' shares the factor '+g+' with '+phi+'.');
  var x=euclid({a:phi,b:e});return {p:p,q:q,n:n,phi:phi,e:e,d:x.inverse,check:e*x.inverse,euclid:x}}
 function rsa(o){var K=rsaKeys(o),m=int(o.m,'the message',0,K.n-1),c=power({a:m,b:K.e,m:K.n}),b=power({a:c.out,b:K.d,m:K.n}),s=power({a:m,b:K.d,m:K.n});return {keys:K,c:c.out,enc:c,back:b.out,dec:b,sig:s.out,sign:s,verified:power({a:s.out,b:K.e,m:K.n}).out}}
 function dh(o){var p=int(o.p,'p',3),g=int(o.g,'g',2,p-1);if(!isPrime(p))fail('p must be a prime.');var x=int(o.x,'x',1,p-1),y=int(o.y,'y',1,p-1),A=power({a:g,b:x,m:p}),B=power({a:g,b:y,m:p}),k1=power({a:B.out,b:x,m:p}),k2=power({a:A.out,b:y,m:p});
  return {R1:A.out,R2:B.out,K:k1.out,K2:k2.out,steps:{R1:A,R2:B,KA:k1,KB:k2}}}
 function keysNeeded(o){var n=int(o.n,'n',1);return {symmetric:n*(n-1)/2,pairs:n,total:2*n}}
 /* SHA-256 of an ASCII or UTF-8 text, as 64 hex digits */
 function sha256(o){var t=unescape(encodeURIComponent(String(o.text))),i,j,w=[],H=[],K=[],n=2,c=0;
  function rr(v,k){return (v>>>k)|(v<<(32-k))}
  while(c<64){if(isPrime(n)){if(c<8)H[c]=(Math.sqrt(n)%1*4294967296)|0;K[c++]=(Math.cbrt(n)%1*4294967296)|0}n++}
  var len=t.length*8;t+='\x80';while(t.length%64!==56)t+='\x00';for(i=0;i<t.length;i++)w[i>>2]=(w[i>>2]||0)|t.charCodeAt(i)<<(24-i%4*8);w.push(Math.floor(len/4294967296),len|0);
  for(j=0;j<w.length;j+=16){var W=w.slice(j,j+16),h=H.slice();for(i=0;i<64;i++){if(i>15){var a=W[i-15],b=W[i-2];W[i]=(W[i-16]+(rr(a,7)^rr(a,18)^(a>>>3))+W[i-7]+(rr(b,17)^rr(b,19)^(b>>>10)))|0}
    var t1=(h[7]+(rr(h[4],6)^rr(h[4],11)^rr(h[4],25))+((h[4]&h[5])^(~h[4]&h[6]))+K[i]+W[i])|0,t2=((rr(h[0],2)^rr(h[0],13)^rr(h[0],22))+((h[0]&h[1])^(h[0]&h[2])^(h[1]&h[2])))|0;h=[(t1+t2)|0,h[0],h[1],h[2],(h[3]+t1)|0,h[4],h[5],h[6]]}
   for(i=0;i<8;i++)H[i]=(H[i]+h[i])|0}
  return {hex:H.map(function(v){return ('0000000'+(v>>>0).toString(16)).slice(-8)}).join('')}}
 /* Base64: 3 bytes to four 6-bit groups; text or bytes (array, or hex string) */
 var B64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
 function bytesOf(o){if(o.bytes){var b=Array.isArray(o.bytes)?o.bytes:(String(o.bytes).replace(/0x|[\s:]/gi,'').match(/../g)||[]).map(function(h){return parseInt(h,16)});if(!b.length||b.some(function(v){return !(v>=0&&v<256)}))fail('Need bytes, each 0 to 255.');return b}
  var t=String(o.text||'');if(!t)fail('Need a text or bytes.');return t.split('').map(function(c){var v=c.charCodeAt(0);if(v>255)fail('One byte per character only.');return v})}
 function b8(v,n){return ('0000000000000000'+v.toString(2)).slice(-(n||8))}
 function base64(o){var b=bytesOf(o),bs=b.map(function(v){return b8(v)}).join(''),pad=0,g=[];while(bs.length%6)bs+='00';for(var i=0;i<bs.length;i+=6){var s=bs.slice(i,i+6),v=parseInt(s,2);g.push({bits:s,v:v,c:B64[v]})}while((g.length+pad)%4)pad++;
  return {bytes:b,byteBits:b.map(function(v){return b8(v)}),groups:g,pad:pad,out:g.map(function(x){return x.c}).join('')+'=='.slice(0,pad)}}
 function unbase64(o){var t=String(o.text).replace(/\s/g,'');if(!/^[A-Za-z0-9+\/]+={0,2}$/.test(t)||t.length%4)fail('Base64 comes in groups of four characters.');var bs=t.replace(/=/g,'').split('').map(function(c){return b8(B64.indexOf(c),6)}).join(''),b=[];for(var i=0;i+8<=bs.length;i+=8)b.push(parseInt(bs.slice(i,i+8),2));return {bytes:b,text:String.fromCharCode.apply(null,b)}}
 /* a UDP header, 8 bytes in hex: ports, total length, data length, checksum, and which side is the well-known port */
 function udp(o){var b=bytesOf({bytes:o.hex});if(b.length<8)fail('A UDP header is 8 bytes.');function w(i){return b[i]*256+b[i+1]}function h(i){return ('000'+w(i).toString(16)).slice(-4).toUpperCase()}
  var s=w(0),d=w(2),L=w(4),c=w(6);if(L<8)fail('The length field counts the 8-byte header, so it is at least 8.');
  return {hex:b.slice(0,8),src:s,dst:d,total:L,data:L-8,checksum:h(6),checksumUsed:c!==0,words:[h(0),h(2),h(4),h(6)],direction:d<1024&&s>=1024?'client to server':s<1024&&d>=1024?'server to client':'unclear from the ports'}}
 /* a packet-filter table: rules {iface, sip, sport, dip, dport}, '*' matches all; sip and dip may be a block '131.34.0.0/16'; first match blocks */
 function ipn(a){var p=String(a).split('.').map(Number);if(p.length!==4||p.some(function(v){return !(v>=0&&v<256)}))fail('Not an IPv4 address: '+a);return ((p[0]<<24)|(p[1]<<16)|(p[2]<<8)|p[3])>>>0}
 function ipIn(a,r){if(r==='*')return true;var x=String(r).split('/'),n=x[1]==null?32:+x[1];return n===0||(ipn(a)>>>(32-n))===(ipn(x[0])>>>(32-n))}
 function filter(o){var hit=-1;o.rules.some(function(r,i){var ok=(r.iface==='*'||+r.iface===+o.packet.iface)&&ipIn(o.packet.sip,r.sip)&&(r.sport==='*'||+r.sport===+o.packet.sport)&&ipIn(o.packet.dip,r.dip)&&(r.dport==='*'||+r.dport===+o.packet.dport);if(ok)hit=i;return ok});return {blocked:hit>=0,rule:hit<0?null:hit+1}}
 return {letters:letters,low:low,up:up,additive:additive,brute:brute,frequent:frequent,autokey:autokey,mono:mono,inverseKey:inverseKey,transpose:transpose,xor:xor,shift:shift,swap:swap,pbox:pbox,modes:modes,toyE:toyE,
  gcd:gcd,isPrime:isPrime,euclid:euclid,dByTrial:dByTrial,power:power,rsaKeys:rsaKeys,rsa:rsa,dh:dh,keysNeeded:keysNeeded,sha256:sha256,base64:base64,unbase64:unbase64,udp:udp,filter:filter}})();
if(typeof module!=='undefined'&&module.exports)module.exports=NSC;
