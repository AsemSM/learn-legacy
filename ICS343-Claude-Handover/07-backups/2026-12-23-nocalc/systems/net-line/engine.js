/* net-line engine: line codes both ways, 4B/5B, signal rate, TDM, FDM, Nyquist, Shannon, decibels, wavelength, bit length.
   Pure functions, no DOM (runs in node). Levels are 1 (positive), 0 (zero volts), -1 (negative); a waveform is a list of
   HALF-bit levels, two per bit. Conventions: ICS343-CONVENTIONS.md "Line codes" (the slides win over the book). */
var NLE=(function(){
function fail(m){throw new Error('net-line: '+m)}
var CODES={
 unipolar:{name:'Unipolar NRZ',fam:'unipolar',levels:[1,0],half:false,rate:.5,rule:'1 is a positive level, 0 is zero volts'},
 nrzl:{name:'NRZ-L',fam:'polar',levels:[1,-1],half:false,rate:.5,rule:'0 is the positive level, 1 is the negative level'},
 nrzi:{name:'NRZ-I',fam:'polar',levels:[1,-1],half:false,rate:.5,rule:'1 inverts the level at the start of the bit, 0 keeps it',mem:'start'},
 rz:{name:'RZ',fam:'polar',levels:[1,0,-1],half:true,rate:1,rule:'1 is positive then zero, 0 is negative then zero'},
 manchester:{name:'Manchester',fam:'biphase',levels:[1,-1],half:true,rate:1,rule:'0 goes high to low in the middle of the bit, 1 goes low to high'},
 dmanchester:{name:'Differential Manchester',fam:'biphase',levels:[1,-1],half:true,rate:1,rule:'always a change in the middle; a change at the start means 0, no change at the start means 1',mem:'start'},
 ami:{name:'AMI',fam:'bipolar',levels:[1,0,-1],half:false,rate:.5,rule:'0 is zero volts, the 1s alternate between positive and negative',mem:'last'},
 pseudo:{name:'Pseudoternary',fam:'bipolar',levels:[1,0,-1],half:false,rate:.5,rule:'1 is zero volts, the 0s alternate between positive and negative',mem:'last'}};
function code(c){return CODES[c]||fail('unknown code '+c+'; use '+Object.keys(CODES).join(', '))}
function bitsOf(b){b=String(Array.isArray(b)?b.join(''):b).replace(/[\s,]/g,'');if(!/^[01]+$/.test(b))fail('need bits such as 010011, got "'+b+'"');return b}
function sgn(x,d){if(x==null)return d;if(x==='high'||x==='+')return 1;if(x==='low'||x==='-')return -1;x=+x;if(x!==1&&x!==-1)fail('a starting level is 1 (high) or -1 (low)');return x}
function word(v){return v>0?'high':v<0?'low':'zero'}
/* start: level of the line just before the first bit (NRZ-I, Differential Manchester), default high.
   last: the last nonzero level before the first bit (AMI, pseudoternary), default low, so the first pulse is positive. */
function raw(c,bits,start,last,v){v=v||{};var L=[],cur=start,k=last;
 for(var i=0;i<bits.length;i++){var b=bits[i]==='1';
  if(c==='unipolar')L.push(b!==!!v.swap?1:0,b!==!!v.swap?1:0);
  else if(c==='nrzl'){var a=b!==!!v.swap?-1:1;L.push(a,a)}
  else if(c==='nrzi'){if(b!==!!v.swap)cur=-cur;L.push(cur,cur)}
  else if(c==='rz')L.push(b!==!!v.swap?1:-1,0);
  else if(c==='manchester'){var m=b!==!!v.swap?-1:1;L.push(m,-m)}
  else if(c==='dmanchester'){if(b===!!v.swap)cur=-cur;L.push(cur,-cur);cur=-cur}
  else if(c==='ami'||c==='pseudo'){var on=(c==='ami')===b;if(on){if(!v.same)k=-k;L.push(k,k)}else L.push(0,0)}}
 return L}
function encode(a){var c=a.code,C=code(c),bits=bitsOf(a.bits),start=sgn(a.start,1),last=sgn(a.last,-1),L=raw(c,bits,start,last),steps=[],prev=C.mem==='start'?start:null,k=last,ch=0;
 for(var i=0;i<bits.length;i++){var b=bits[i],x=L[2*i],y=L[2*i+1],p=i?L[2*i-1]:prev,why;
  if(c==='unipolar')why=b==='1'?'A 1 is the positive level.':'A 0 is zero volts.';
  else if(c==='nrzl')why=b==='0'?'A 0 is the positive level.':'A 1 is the negative level.';
  else if(c==='nrzi')why=b==='1'?'A 1 inverts the line: '+word(p)+' becomes '+word(x)+'.':'A 0 changes nothing: the line stays '+word(x)+'.';
  else if(c==='rz')why=b==='1'?'A 1 is positive, then back to zero.':'A 0 is negative, then back to zero.';
  else if(c==='manchester')why=b==='0'?'A 0 falls in the middle: high, then low.':'A 1 rises in the middle: low, then high.';
  else if(c==='dmanchester')why=(b==='0'?'A 0 changes at the start: '+word(p)+' to '+word(x)+'.':'A 1 does not change at the start: the line stays '+word(x)+'.')+' Then the change in the middle: '+word(x)+' to '+word(y)+'.';
  else {var on=(c==='ami')===(b==='1');why=on?'A '+b+' is a pulse, opposite to the last one ('+word(k)+'): '+word(x)+'.':'A '+b+' is zero volts.';if(on)k=x}
  if(i&&L[2*i-1]!==x)ch++;if(x!==y)ch++;
  steps.push({i:i+1,bit:b,h:[x,y],why:why})}
 return {code:c,name:C.name,bits:bits,start:start,last:last,levels:L,steps:steps,changes:ch,end:L[L.length-1],lastPulse:k}}
function whole(L){var o=[];for(var i=0;i<L.length;i+=2)o.push(L[i]===L[i+1]?L[i]:null);return o}
/* levels -> bits. levels may be half-bit levels, or one level per bit with perBit:true. start/last as in encode
   (start:null for an unknown level before the first bit: that bit is returned as '?' when the code needs it). */
function decode(a){var c=a.code,C=code(c),L=(a.levels||[]).map(Number),steps=[],out='',err=[];if(a.perBit)L=[].concat.apply([],L.map(function(x){return [x,x]}));
 if(!L.length||L.length%2)fail('need two half-bit levels per bit');
 var prev=C.mem==='start'?(a.start===null?null:sgn(a.start,1)):null,k=a.last===null?null:sgn(a.last,-1);
 for(var i=0;i<L.length;i+=2){var x=L[i],y=L[i+1],n=i/2+1,b='?',why='';
  function bad(m){err.push({i:n,why:m});why=m}
  if(!C.half&&x!==y)bad('In '+C.name+' the level does not change inside bit '+n+'.');
  else if(c==='unipolar'){if(x<0)bad('Unipolar has no negative level.');else{b=x?'1':'0';why=x?'Positive level: 1.':'Zero volts: 0.'}}
  else if(c==='nrzl'){if(!x)bad('NRZ-L has no zero level.');else{b=x>0?'0':'1';why=x>0?'Positive level: 0.':'Negative level: 1.'}}
  else if(c==='nrzi'){if(!x)bad('NRZ-I has no zero level.');else{if(prev===null)why='The level before this bit is not shown, so this bit cannot be read.';else{b=x===prev?'0':'1';why=x===prev?'No change at the start: 0.':'The line inverts at the start: 1.'}prev=x}}
  else if(c==='rz'){if(y!==0||!x)bad('An RZ bit is positive or negative, then zero.');else{b=x>0?'1':'0';why=x>0?'Positive, then zero: 1.':'Negative, then zero: 0.'}}
  else if(c==='manchester'){if(!x||x!==-y)bad('A Manchester bit always changes in the middle.');else{b=x>0?'0':'1';why=x>0?'High to low in the middle: 0.':'Low to high in the middle: 1.'}}
  else if(c==='dmanchester'){if(!x||x!==-y)bad('A Differential Manchester bit always changes in the middle.');else{if(prev===null)why='The level before this bit is not shown, so this bit cannot be read.';else{b=x===prev?'1':'0';why=x===prev?'No change at the start: 1.':'A change at the start: 0.'}prev=y}}
  else{var on=c==='ami'?'1':'0',off=on==='1'?'0':'1';if(!x){b=off;why='Zero volts: '+off+'.'}else{if(k!==null&&x===k)err.push({i:n,why:'Two pulses in a row have the same polarity: a violation, so an error happened.'});b=on;why='A pulse: '+on+'.';k=x}}
  out+=b;steps.push({i:n,h:[x,y],bit:b,why:why})}
 return {code:c,bits:out,steps:steps,errors:err,ok:!err.length}}
/* which codes could have produced this waveform for these bits (any starting level) */
function identify(a){var bits=bitsOf(a.bits),L=a.perBit?[].concat.apply([],a.levels.map(function(x){return [x,x]})):a.levels.slice(),r=[];
 Object.keys(CODES).forEach(function(c){[1,-1].forEach(function(s){if(raw(c,bits,s,s).join()===L.join()&&r.indexOf(c)<0)r.push(c)})});return r}
/* the student's waveform against the right one: the first wrong bit and, when the whole answer fits a known slip, its name.
   answer: half-bit levels (null = not drawn). */
var SLIPS={'nl-swapped':'That swaps the two bit values: every 1 is drawn as a 0 and every 0 as a 1.',
 'nl-man-swap':'That is Manchester with the two directions swapped: 0 goes high to low, 1 goes low to high.',
 'nl-dm-swap':'That changes at the start of a 1. In Differential Manchester the change at the start means 0.',
 'nl-start':'That uses the right rule from the wrong starting level.',
 'nl-invert':'That inverts on 0. In NRZ-I the 1 inverts and the 0 changes nothing.',
 'nl-same-pulse':'That draws every pulse with the same polarity. The pulses must alternate.',
 'nl-other':'That is a different line code.',
 'nl-no-mid':'That keeps one level for the whole bit, but this code changes in the middle of every bit.',
 'nl-extra-mid':'That changes inside a bit, but this code holds one level for the whole bit.',
 'nl-level':'That gives one bit the wrong level.',
 'nl-blank':'That leaves part of the waveform undrawn.'};
function check(a){var c=a.code,C=code(c),e=encode(a),K=e.levels,A=(a.answer||[]).slice(),n=K.length,i,f=-1;
 for(i=0;i<n;i++)if(A[i]==null)return {ok:false,blank:true,first:Math.floor(i/2)+1,tag:'nl-blank',why:'Bit '+(Math.floor(i/2)+1)+' is not drawn yet.',key:K};
 for(i=0;i<n;i++)if(A[i]!==K[i]){f=i;break}
 if(f<0)return {ok:true,first:0,key:K};
 var bit=Math.floor(f/2),b=e.bits[bit],s=A.join(),tag='',why='';
 function is(v,cc,st,la){return raw(cc||c,e.bits,st||e.start,la||e.last,v).join()===s}
 if(is({swap:1})){if(c==='manchester'){tag='nl-man-swap';why='That is Manchester with the two directions swapped. Here a 0 goes high to low and a 1 goes low to high.'}
  else if(c==='dmanchester'){tag='nl-dm-swap';why='That changes at the start of every 1. In Differential Manchester the change at the start means 0.'}
  else if(c==='nrzi'){tag='nl-invert';why='That inverts on every 0. In NRZ-I a 1 inverts and a 0 changes nothing.'}
  else{tag='nl-swapped';why='That has the two bit values swapped. The rule: '+C.rule+'.'}}
 else if(C.mem==='start'&&is(0,c,-e.start)){tag='nl-start';why='The rule is right, but the line was '+word(e.start)+' just before the first bit, not '+word(-e.start)+'.'}
 else if(C.mem==='last'&&is(0,c,0,-e.last)){tag='nl-start';why='The pulses alternate, but the last pulse before these bits was '+word(e.last)+', so the first one here must be '+word(-e.last)+'.'}
 else if(C.mem==='last'&&(is({same:1},c,0,-e.last)||is({same:1},c,0,e.last))){tag='nl-same-pulse';why='Every pulse has the same polarity. Each one must be opposite to the pulse before it.'}
 else{var O=Object.keys(CODES).filter(function(o){return o!==c&&[1,-1].some(function(x){return raw(o,e.bits,x,x).join()===s})})[0];
  if(O){tag='nl-other';why='That is '+CODES[O].name+', where '+CODES[O].rule+'. In '+C.name+', '+C.rule+'.'}}
 if(!tag){var p=bit?K[2*bit-1]:e.start,x=A[2*bit],y=A[2*bit+1];
  if(!C.half&&x!==y){tag='nl-extra-mid';why='In '+C.name+' the level holds for the whole bit. Nothing changes in the middle.'}
  else if(C.half&&x===y&&c!=='rz'){tag='nl-no-mid';why='Every '+C.name+' bit changes in the middle. Which way does bit '+(bit+1)+' go?'}
  else if(c==='dmanchester'){tag='nl-level';why='The change in the middle is there. Check the start of the bit: it is a '+b+', and the line was '+word(p)+' just before it.'}
  else if(c==='nrzi'){tag='nl-level';why='It is a '+b+', and the line was '+word(p)+' just before it. Does a '+b+' change the level?'}
  else if(C.mem==='last'){tag='nl-level';why=e.steps[bit].h[0]===0?'It is a '+b+'. Which level stands for a '+b+' here?':'It is a '+b+', so it is a pulse. Which polarity did the last pulse have?'}
  else{tag='nl-level';why='It is a '+b+'. What does '+C.name+' draw for a '+b+'?'}}
 return {ok:false,first:bit+1,tag:tag,why:why,key:K}}
/* ---------- rates ---------- */
/* S = c x N / r. Average for the slides' codes: N/2 for NRZ and AMI, N for RZ and biphase */
function signalRate(a){var N=+a.N;if(!(N>0))fail('need a data rate N');if(a.code)return {S:CODES[a.code].rate*N,N:N,factor:CODES[a.code].rate};
 var r=+a.r||fail('need r, the bits per signal element'),c=a.c==null?1:+a.c;return {S:c*N/r,N:N,r:r}}
/* ---------- 4B/5B ---------- */
var B45={'0000':'11110','0001':'01001','0010':'10100','0011':'10101','0100':'01010','0101':'01011','0110':'01110','0111':'01111','1000':'10010','1001':'10011','1010':'10110','1011':'10111','1100':'11010','1101':'11011','1110':'11100','1111':'11101'},
 CTRL={Q:'00000',I:'11111',H:'00100',J:'11000',K:'10001',T:'01101',S:'11001',R:'00111'},B54={};Object.keys(B45).forEach(function(k){B54[B45[k]]=k});
function runZero(b){return Math.max.apply(0,(bitsOf(b).match(/0+/g)||['']).map(function(x){return x.length}))}
function enc4b5b(a){var b=bitsOf(a.bits);if(b.length%4)fail('4B/5B takes groups of 4 bits');var g=b.match(/.{4}/g),o=g.map(function(x){return B45[x]});return {groups:g,out:o,bits:o.join(''),zerosIn:runZero(b),zerosOut:runZero(o.join(''))}}
function dec4b5b(a){var b=bitsOf(a.bits);if(b.length%5)fail('5B groups have 5 bits');var g=b.match(/.{5}/g),bad=0,o=g.map(function(x,i){if(!B54[x]&&!bad)bad=i+1;return B54[x]||null});return {groups:g,out:o,ok:!bad,bad:bad,ctrl:g.map(function(x){return Object.keys(CTRL).filter(function(k){return CTRL[k]===x})[0]||null})}}
/* ---------- multiplexing ---------- */
/* synchronous TDM: n inputs of rate bits/s, `unit` bits per slot, `framing` bits per frame; slots: slots per input (multi-slot) */
function tdm(a){var rates=a.rates?a.rates.map(Number):null,n=rates?rates.length:+a.n,unit=+a.unit||1,fb=+a.framing||0,rate=rates?Math.min.apply(0,rates):+a.rate;if(!(n>0&&rate>0))fail('need n inputs and their rate');
 var sl=rates?rates.map(function(r){if(r%rate)fail('rates must be multiples of the smallest one; stuff pulses first');return r/rate}):[],slots=rates?sl.reduce(function(x,y){return x+y},0):n,
  fr=rate/unit,bits=slots*unit+fb,link=fr*bits;
 return {n:n,slots:slots,slotsPer:sl,frameRate:fr,frameTime:1/fr,frameBits:bits,linkRate:link,inputUnit:unit/rate,inputBit:1/rate,outputSlot:unit/link,outputBit:1/link,overhead:fr*fb}}
/* which unit goes in which slot: inputs = [['A1','A2',null,...], ...] unit per time slot (null = nothing to send) */
function slotFrames(a){var I=a.inputs,T=Math.max.apply(0,I.map(function(x){return x.length})),F=[];for(var t=0;t<T;t++)F.push(I.map(function(x){return x[t]||null}));
 var q=[];F.forEach(function(f){f.forEach(function(u){if(u)q.push(u)})});var k=+a.slots||Math.max(1,I.length-1),s=[];for(var i=0;i<q.length;i+=k)s.push(q.slice(i,i+k));
 var empty=F.reduce(function(x,f){return x+f.filter(function(u){return !u}).length},0);return {sync:F,stat:s,empty:empty,slots:T*I.length,used:q.length}}
function fdm(a){var n=+a.n,b=+a.b,g=+a.guard||0,f0=+a.from||0;if(!(n>0&&b>0))fail('need n channels and their bandwidth b');var ch=[];for(var i=0;i<n;i++)ch.push([f0+i*(b+g),f0+i*(b+g)+b]);return {total:n*b+(n-1)*g,guards:n-1,channels:ch,wrong:n*b+n*g}}
/* ---------- capacity and signals ---------- */
function lg2(x){return Math.log(x)/Math.LN2}
function nyquist(a){var B=+a.B;if(a.L!=null)return {rate:2*B*lg2(+a.L),B:B,L:+a.L,bits:lg2(+a.L)};var b=+a.rate/(2*B);return {B:B,rate:+a.rate,bits:b,L:Math.pow(2,b)}}
function ratio(db){return Math.pow(10,db/10)}
function dB(r){return 10*Math.log(r)/Math.LN10}
function shannon(a){var s=a.snr!=null?+a.snr:ratio(+a.snrdb);return {C:+a.B*lg2(1+s),B:+a.B,snr:s,snrdb:dB(s)}}
function wavelength(a){var v=+a.v,f=a.f!=null?+a.f:1/+a.T;return {lambda:v/f,T:1/f,f:f}}
function bitLength(a){return {length:+a.v/+a.N,bitTime:1/+a.N}}
function period(a){return a.f!=null?{T:1/+a.f,f:+a.f}:{T:+a.T,f:1/+a.T}}
function bandwidth(a){var f=a.f?a.f.map(Number):null,lo=f?Math.min.apply(0,f):+a.lo,hi=f?Math.max.apply(0,f):+a.hi;return {B:hi-lo,lo:lo,hi:hi}}
function phase(a){var d=a.cycle!=null?+a.cycle*360:+a.deg;return {deg:d,rad:d*Math.PI/180,cycle:d/360}}
return {CODES:CODES,SLIPS:SLIPS,encode:encode,decode:decode,identify:identify,check:check,signalRate:signalRate,B45:B45,CTRL:CTRL,enc4b5b:enc4b5b,dec4b5b:dec4b5b,runZero:runZero,
 tdm:tdm,slotFrames:slotFrames,fdm:fdm,nyquist:nyquist,shannon:shannon,dB:dB,ratio:ratio,wavelength:wavelength,bitLength:bitLength,period:period,bandwidth:bandwidth,phase:phase,_:{raw:raw,word:word,whole:whole}}
})();
if(typeof module!=='undefined')module.exports=NLE;
