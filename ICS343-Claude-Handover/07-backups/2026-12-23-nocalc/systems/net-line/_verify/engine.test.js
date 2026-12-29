/* node systems/net-line/_verify/engine.test.js : slide examples, published odd answers, 200 random cases against a second method */
var E=require('../engine.js'),n=0,bad=0;
function eq(a,b,m){n++;a=JSON.stringify(a);b=JSON.stringify(b);if(a!==b){bad++;console.log('FAIL',m,'\n  got ',a,'\n  want',b)}}
function near(a,b,m,t){n++;if(Math.abs(a-b)>(t||1e-9)*Math.max(1,Math.abs(b))){bad++;console.log('FAIL',m,a,b)}}
var H=function(c,b,s,l){return E.encode({code:c,bits:b,start:s,last:l}).levels},W=function(c,b,s,l){return E._.whole(H(c,b,s,l))};
/* slides p2 */
eq(W('unipolar','10110'),[1,0,1,1,0],'s07 unipolar');
eq(W('nrzl','01001110'),[1,-1,1,1,-1,-1,-1,1],'s09 NRZ-L');
eq(W('nrzi','01001110'),[1,-1,-1,-1,1,-1,1,1],'s09 NRZ-I');
eq(H('rz','01001'),[-1,0,1,0,-1,0,-1,0,1,0],'s10 RZ');
eq(H('manchester','010011'),[1,-1,-1,1,1,-1,1,-1,-1,1,-1,1],'s11 Manchester');
eq(H('dmanchester','010011'),[-1,1,1,-1,1,-1,1,-1,-1,1,1,-1],'s11 Differential Manchester');
eq(W('ami','010010'),[0,1,0,0,-1,0],'s12 AMI');
eq(W('pseudo','010010'),[1,0,-1,1,0,-1],'s12 pseudoternary');
eq(E.identify({bits:'0101011001',levels:[0,1,0,-1,0,1,-1,0,0,1],perBit:true}),['ami'],'s13 activity 1');
eq(E.decode({code:'nrzi',levels:[1,1,1,-1,1,1,1,-1],perBit:true,start:-1}).bits,'10011001','s14a');
eq(E.decode({code:'dmanchester',levels:[-1,1,1,-1,1,-1,1,-1,1,-1,-1,1,-1,1,-1,1],start:-1}).bits,'11000100','s14b');
eq(E.decode({code:'ami',levels:[0,1,-1,1,0,0,0,-1],perBit:true}).bits,'01110001','s14c');
eq(E.tdm({n:3,rate:1000,unit:1}).frameTime,.001,'s30 frame');near(E.tdm({n:3,rate:1000,unit:1}).outputSlot,1/3000,'s30 slot');
var t=E.tdm({n:4,rate:800,unit:8});eq([t.frameRate,t.frameBits,t.linkRate,t.frameTime],[100,32,3200,.01],'s31');
t=E.tdm({n:24,rate:64000,unit:8,framing:1});eq([t.frameRate,t.frameBits,t.linkRate,t.overhead],[8000,193,1544000,8000],'s33-34 T1');
eq(E.tdm({rates:[50,25,25,25],unit:1}).slots,5,'s35 multi-slot');eq(E.tdm({rates:[50,25,25,25],unit:1}).linkRate,125,'s35 125 kbps');
eq(E.fdm({n:3,b:4,from:20}).channels,[[20,24],[24,28],[28,32]],'s24');eq(E.fdm({n:5,b:100,guard:10}).total,540,'s25');
near(E.shannon({B:1e6,snr:63}).C,6e6,'s37 Shannon');near(E.nyquist({B:1e6,rate:4e6}).L,4,'s37 Nyquist');
near(E.phase({cycle:1/6}).deg,60,'p1 s13');eq(E.bandwidth({f:[100,300,500,700,900]}).B,800,'p1 s23');
var sf=E.slotFrames({inputs:[['A1','A2','A3','A4'],['','B1','B2','B3'],['C1','','C2','']]});eq([sf.empty,sf.used],[3,9],'s29 sync');
/* published odd answers */
near(E.period({f:24}).T,.0417,'P2-1a',2e-3);near(E.period({f:8e6}).T,1.25e-7,'P2-1b');near(E.period({f:140e3}).T,7.14e-6,'P2-1c',1e-3);
near(E.dB(200e-3/(10*2e-6)),40,'P2-21');near(E.shannon({B:20e3,snrdb:40}).C,267e3,'P2-23a',5e-3);near(E.shannon({B:1e6,snrdb:20}).C,6.67e6,'P2-23c',5e-3);
eq([E.bitLength({v:2e8,N:1e6}).length,E.bitLength({v:2e8,N:1e7}).length,E.bitLength({v:2e8,N:1e8}).length],[200,20,2],'P2-27');
var b=E.enc4b5b({bits:'0100 0000 0000 0000 0000 0001'});eq([b.out.join(' '),b.zerosIn,b.zerosOut],['01010 11110 11110 11110 11110 01001',21,2],'P2-29');
eq(E.fdm({n:10,b:4000,guard:500}).total,44500,'P2-41');near(5*E.ratio(-10),.5,'P2-13');near(1e-6*1000,1e-3,'P2-17');
/* 4B/5B table: 24 different codes, never more than three 0s across two data groups */
eq(Object.keys(E.B45).map(function(k){return E.B45[k]}).concat(Object.keys(E.CTRL).map(function(k){return E.CTRL[k]})).filter(function(x,i,a){return a.indexOf(x)===i}).length,24,'4B/5B distinct');
var mx=0;Object.keys(E.B45).forEach(function(x){Object.keys(E.B45).forEach(function(y){mx=Math.max(mx,E.runZero(E.B45[x]+E.B45[y]))})});eq(mx,3,'4B/5B longest run');
/* random: second encoder written from transitions, and the round trip; every slip is named */
function second(c,b,s,l){var o=[],ones=0,zeros=0;for(var i=0;i<b.length;i++){var one=b[i]==='1';
 if(c==='nrzi'){if(one)ones++;o.push.apply(o,[s*Math.pow(-1,ones),s*Math.pow(-1,ones)])}
 else if(c==='dmanchester'){if(!one)zeros++;var v=s*Math.pow(-1,zeros+i);o.push(v,-v)}
 else if(c==='ami'||c==='pseudo'){var p=c==='ami'?one:!one;if(p)ones++;var q=p?l*Math.pow(-1,ones):0;o.push(q,q)}
 else if(c==='nrzl')o.push(one?-1:1,one?-1:1);else if(c==='unipolar')o.push(+one,+one);else if(c==='rz')o.push(one?1:-1,0);else o.push(one?-1:1,one?1:-1)}return o}
var C=Object.keys(E.CODES);for(var k=0;k<200;k++){var c=C[k%C.length],bb='';for(var i=0;i<3+Math.floor(Math.random()*10);i++)bb+=Math.random()<.5?'0':'1';var s=Math.random()<.5?1:-1,l=Math.random()<.5?1:-1;
 var L=H(c,bb,s,l);eq(L,second(c,bb,s,l).map(function(x){return x+0}),c+' '+bb);var d=E.decode({code:c,levels:L,start:s,last:l});eq([d.bits,d.ok],[bb,true],'round '+c+' '+bb);
 eq(E.check({code:c,bits:bb,start:s,last:l,answer:L}).ok,true,'check ok');var A=L.slice(),j=Math.floor(Math.random()*A.length);A[j]=A[j]===1?-1:1;var r=E.check({code:c,bits:bb,start:s,last:l,answer:A});eq([r.ok,r.first],[false,Math.floor(j/2)+1],'check first '+c);if(!E.SLIPS[r.tag]){bad++;console.log('no tag',r)}
 if(s===1&&l===-1){var bad2=E.CODES[c];}}
eq(E.check({code:'manchester',bits:'010011',answer:H('manchester','101100')}).tag,'nl-man-swap','slip swap');
eq(E.check({code:'dmanchester',bits:'010011',answer:E._.raw('dmanchester','010011',1,-1,{swap:1})}).tag,'nl-dm-swap','slip dm');
eq(E.check({code:'dmanchester',bits:'010011',answer:H('manchester','010011')}).tag,'nl-other','slip other');
eq(E.check({code:'ami',bits:'0110',answer:[0,0,1,1,1,1,0,0]}).tag,'nl-same-pulse','slip same');
eq(E.check({code:'nrzi',bits:'0110',answer:H('nrzi','0110',-1)}).tag,'nl-start','slip start');
console.log((bad?'ERRORS ':'ok ')+n+' checks, '+bad+' failed');process.exit(bad?1:0);
