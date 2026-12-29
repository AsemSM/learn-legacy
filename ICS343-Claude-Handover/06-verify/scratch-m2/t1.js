const M=require('./load.js')();const {DL,m2_GEN}=M;
let fails=0,n=0;function eq(a,b,msg){n++;if(JSON.stringify(a)!==JSON.stringify(b)){fails++;if(fails<60)console.log('FAIL',msg,JSON.stringify(a),JSON.stringify(b))}}
const strip=h=>String(h).replace(/<[^>]*>/g,'');
// independent impls (BigInt)
function crcRem(bits,g){let v=BigInt('0b'+bits),G=BigInt('0b'+g);const gl=g.length;let len=bits.length;for(let i=len-1;i>=gl-1;i--){if((v>>BigInt(i))&1n)v^=G<<BigInt(i-gl+1)}return v.toString(2).padStart(gl-1,'0')}
function ones(s){return [...s].filter(c=>c==='1').length}
function cksum(vals,w){let m=(1<<w)-1;let s=vals.reduce((a,b)=>a+b,0);if(s===0)return {sum:0,comp:m};let x=s%m;if(x===0)x=m;return {sum:x,comp:m-x}}
function hamR(m){for(let r=1;;r++)if(2**r>=m+r+1)return r}
function hamEnc(d){const m=d.length,r=hamR(m),n=m+r;const a=new Array(n+1).fill(0);let it=0;for(let p=n;p>=1;p--){if((p&(p-1))!==0)a[p]=+d[it++]}for(let i=0;i<r;i++){const q=1<<i;let x=0;for(let p=1;p<=n;p++)if(p&q&&p!==q)x^=a[p];a[q]=x}let s='';for(let p=n;p>=1;p--)s+=a[p];return s}
function hamSyn(c){const n=c.length;let s=0;for(let j=0;j<n;j++)if(c[j]==='1')s^=(n-j);return s}
const rb=(k,l)=>{let s='';for(let i=0;i<k;i++)s+=(i===0&&l)?'1':(Math.random()<.5?'1':'0');return s};
const ri=k=>Math.floor(Math.random()*k);
// DL.crc / crc_check
for(let t=0;t<5000;t++){const g='1'+rb(1+ri(8),false),d=rb(1+ri(20),false);const R=DL.crc({dataword:d,divisor:g});const rem=crcRem(d+'0'.repeat(g.length-1),g);eq(R.remainder,rem,'crc '+d+' '+g);eq(R.codeword,d+rem,'cw');eq(R.zeros,g.length-1,'z');
  // quotient check: quotient*g xor rem == dividend
  let q=BigInt('0b'+R.quotient),G=BigInt('0b'+g),prod=0n;for(let i=0;i<g.length;i++)if(g[g.length-1-i]==='1')prod^=q<<BigInt(i);eq((prod^BigInt('0b'+rem)).toString(2).padStart(R.dividend.length,'0'),R.dividend,'quot');
  const K=DL.crc_check({codeword:R.codeword,divisor:g});eq(K.accept,true,'chk ok');eq(K.dataword,d,'chk dw');
  let c=[...R.codeword];const j=ri(c.length);c[j]=c[j]==='1'?'0':'1';c=c.join('');const K2=DL.crc_check({codeword:c,divisor:g});eq(K2.syndrome,crcRem(c,g),'synd');eq(K2.accept,!/1/.test(crcRem(c,g)),'acc')}
// xor / parity / hd
for(let t=0;t<2000;t++){const L=1+ri(12),a=rb(L),b=rb(L);const x=DL.xor({a,b});const exp=(BigInt('0b'+a)^BigInt('0b'+b)).toString(2).padStart(L,'0');eq(x.result,exp,'xor');eq(DL.hamming_distance({a,b}).d,ones(exp),'hd');
  for(const mode of ['even','odd']){const p=DL.parity({data:a,mode});eq((ones(a)+p.parity)%2,mode==='even'?0:1,'par');const pc=DL.parity_check({codeword:p.codeword,mode});eq(pc.accept,true,'pc');eq(pc.syndrome,0,'pcs');let c=[...p.codeword];c[ri(c.length)]^=1;c=c.join('');const pc2=DL.parity_check({codeword:c,mode});eq(pc2.accept,false,'pc2');eq(pc2.syndrome,1,'pc2s')}}
// blockcode / dmin
for(let t=0;t<1500;t++){const L=3+ri(5),set=new Set();const N=2+ri(6);while(set.size<N)set.add(rb(L));const w=[...set];let dm=99;for(let i=0;i<w.length;i++)for(let j=i+1;j<w.length;j++)dm=Math.min(dm,ones((BigInt('0b'+w[i])^BigInt('0b'+w[j])).toString(2)));
  let lin=true;for(const a of w)for(const b of w){if(!set.has((BigInt('0b'+a)^BigInt('0b'+b)).toString(2).padStart(L,'0')))lin=false}
  let cyc=lin;for(const a of w)if(!set.has(a.slice(1)+a[0]))cyc=false;
  const B=DL.blockcode({code:w});eq(B.dmin,dm,'dmin');eq(B.linear,lin,'lin '+w);eq(B.cyclic,cyc,'cyc');eq(B.detect,dm-1,'det');eq(B.correct,Math.floor((dm-1)/2),'cor');eq(DL.hamming_distance({code:w}).dmin,dm,'hd dmin');
  if(lin){let mw=99;for(const a of w){const o=ones(a);if(o>0)mw=Math.min(mw,o)}if(w.length>1)eq(B.minNonzeroWeight,dm,'minw=dmin')}}
// linear code tests using real linear codes
for(const [name,code,dm,lin,cyc] of [['c32',['000','011','101','110'],2,true,true],['p35',['00000','01011','10111','11111'],1,false,false],['t33',M.m2_T33,3,true,true]]){const B=DL.blockcode({code});eq([B.dmin,B.linear,B.cyclic],[dm,lin,cyc],name);console.log(name,JSON.stringify(B))}
// parity C(5,4)
{const code=[];for(let d=0;d<16;d++){const s=d.toString(2).padStart(4,'0');code.push(s+(ones(s)%2))}const B=DL.blockcode({code});console.log('c54',JSON.stringify(B))}
for(let k=1;k<20;k++)for(let r=1;r<10;r++){const B=DL.blockcode({k,r});eq([B.n,B.valid,B.invalid],[k+r,2**k,2**(k+r)-2**k],'bc')}
// checksum
for(let t=0;t<5000;t++){for(const w of [4,8,16]){const N=1+ri(8),v=[];for(let i=0;i<N;i++)v.push(ri(1<<w));const e=cksum(v,w);const C=DL.checksum({words:v,bits:w});eq([C.wrappedSum,C.checksum],[e.sum,e.comp],'cks'+w+' '+v);const R=DL.checksum({words:v,bits:w,checksum:C.checksum});eq(R.accept,true,'cks rx');
  const W=M.m2_wrapLines(v,w);eq([W.sum,W.comp],[e.sum,e.comp],'wrapLines')}}
console.log(JSON.stringify(DL.checksum({words:['3456','ABCC','02BC','EEEE']})));
console.log(JSON.stringify(DL.checksum({words:['0x3456','0xABCE','0x02BC','0xEEEE'],checksum:'2E32'}).hex),JSON.stringify(DL.checksum({words:[7,11,12,0,6],bits:4})));
// hamming
for(let t=0;t<4000;t++){const m=1+ri(26),d=rb(m);const E=DL.hamming_encode({data:d});eq(E.codeword,hamEnc(d),'hamenc '+d);eq(E.r,hamR(m),'hamr');eq(hamSyn(E.codeword),0,'syn0');
  const C0=DL.hamming_check({received:E.codeword});eq([C0.syndrome,C0.data,C0.corrected],[0,d,null],'hc0');
  const n=E.codeword.length,pos=1+ri(n);let c=[...E.codeword];c[n-pos]=c[n-pos]==='1'?'0':'1';c=c.join('');const C=DL.hamming_check({received:c});eq([C.syndrome,C.corrected,C.data],[pos,E.codeword,d],'hc1')}
for(let m=1;m<=2000;m++)eq(DL.hamming_r({m}).r,hamR(m),'hr');
console.log(JSON.stringify(DL.hamming_encode({data:'1001101'})),JSON.stringify(DL.hamming_check({received:'10010100101'})));
// crc_perf
for(const [g,L] of [['100000111',6],['100000111',9],['100000111',15],['1100101',5],['1100101',7],['1100101',10],['100000100110000010001110110110111',33],['100000100110000010001110110110111',55],['1',1],['1',5],['11',2],['100',2],['100',9]]){const A=DL.crc_perf({generator:g,burst:L});console.log(g,L,A.r,A.single,A.odd,A.burst.probability,A.burst.missProbability)}
// parity2d
console.log(JSON.stringify(DL.parity2d({rows:M.m2_P2D})));
// burst
console.log(DL.burst({rate_bps:1500,seconds:.002}),DL.burst({rate_bps:12000,seconds:.002}),DL.burst({rate_bps:1e8,seconds:.002}),DL.burst({rate_bps:1e6,seconds:.01}));
console.log(DL.crc_poly({bits:'1000011'}),DL.crc_poly({poly:'x^6+x+1'}),DL.crc_poly({poly:'x^4 + x^2 + x + 1'}),DL.crc_poly({bits:'10111'}));
console.log('dmin',JSON.stringify([DL.dmin_capability({dmin:5}),DL.dmin_capability({detect:2}),DL.dmin_capability({correct:10}),DL.dmin_capability({dmin:4})]));
console.log('tests',n,'fails',fails);
