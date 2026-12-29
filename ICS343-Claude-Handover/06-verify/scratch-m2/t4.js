const M=require('./load.js')();const {DL,S,QB}=M;const strip=h=>String(h).replace(/<[^>]*>/g,' ');
function crcRem(bits,g){let v=BigInt('0b'+bits),G=BigInt('0b'+g);const gl=g.length;for(let i=bits.length-1;i>=gl-1;i--){if((v>>BigInt(i))&1n)v^=G<<BigInt(i-gl+1)}return v.toString(2).padStart(gl-1,'0')}
const ones=s=>[...s].filter(c=>c==='1').length;
// Table 3.3
const t33=[];for(let d=0;d<16;d++){const s=d.toString(2).padStart(4,'0');t33.push(s+crcRem(s+'000','1011'))}
console.log('T33 match',JSON.stringify(t33)===JSON.stringify(M.m2_T33));
const src=require('fs').readFileSync(require('path').join(__dirname,'..','..','04-source/ch3/parts/m2.js'),'utf8');
console.log('T33 preset in inspector',src.includes("'"+t33.join(' ')+"'"));
// C(5,4) table in slide & inspector preset
const c54=[];for(let d=0;d<16;d++){const s=d.toString(2).padStart(4,'0');c54.push(s+(ones(s)%2))}
console.log('C54 preset',src.includes("'"+c54.join(' ')+"'"));
const tbl=S.find(s=>s.h&&s.h.startsWith('One extra bit')).b;const cells=[...tbl.matchAll(/<td>([01]{4})<\/td><td>([01]{4})<b>([01])<\/b><\/td>/g)].map(m=>[m[1],m[2]+m[3]]);
console.log('C54 slide cells',cells.length,cells.every(([d,c])=>c===d+(ones(d)%2)));
// Hamming r table
const ht=S.find(s=>s.h==='How many parity bits?').b;const rows=[...ht.matchAll(/<tr><td>(\d+)<\/td><td>(\d+)<\/td><td>(\d+)<\/td><\/tr>/g)].map(m=>m.slice(1).map(Number));
console.log('ham table',rows.length,rows.every(([m,r,t])=>{let x=1;while(2**x<m+x+1)x++;return x===r&&t===m+r}));
console.log('crc32',BigInt('0b100000100110000010001110110110111').toString(16),'len',('100000100110000010001110110110111').length, 'count in src',src.split('100000100110000010001110110110111').length-1);
// checks: whyNot coverage
S.filter(s=>s.q).forEach(s=>{const miss=s.o.map((_,i)=>i).filter(i=>i!==s.a&&!(s.whyNot&&s.whyNot[i]));if(miss.length)console.log('whyNot missing',s.t,miss)});
QB.filter(q=>q.kind==='mcq').forEach(q=>{const miss=q.o.map((_,i)=>i).filter(i=>i!==q.a&&!(q.whyNot&&q.whyNot[i]));if(miss.length)console.log('QB whyNot missing',q.id,miss)});
console.log('S count',S.length,'checks',S.filter(s=>s.q).length,'QB',QB.length,'AFTER',Object.keys(M.AFTER).length,'WN3',Object.keys(M.WN3).length,'DL',Object.keys(DL).join(','));
// AFTER hooks referenced by slides exist & WN3 has same keys
S.forEach(s=>{if(s.after&&!M.AFTER[s.after])console.log('missing AFTER',s.after);if(s.after&&!M.WN3[s.after])console.log('missing WN3',s.after)});
Object.keys(M.WN3).forEach(k=>{if(!S.some(s=>s.after===k))console.log('WN3 unused',k)});
// bad-input behaviour
const bad=[['xor',{a:'101',b:'10'}],['xor',{a:'12',b:'10'}],['xor',null],['xor',{a:'101'}],['parity',{data:''}],['parity',{data:'1021'}],['parity',{data:'101',mode:'Even'}],['parity_check',{codeword:'1'}],['parity2d',{rows:'1100111'}],['parity2d',{rows:[]}],['parity2d',{rows:['101','10']}],['hamming_distance',{code:['101']}],['hamming_distance',{code:'101'}],['hamming_distance',null],['dmin_capability',{dmin:0}],['dmin_capability',{dmin:2.5}],['dmin_capability',{}],['dmin_capability',{dmin:'abc'}],['blockcode',{k:8}],['blockcode',{k:8,n:8}],['blockcode',{code:['00','11','00']}],['crc',{dataword:'1001',divisor:'0011'}],['crc',{dataword:'1001',divisor:'1'}],['crc',{dataword:'',divisor:'1011'}],['crc',{dataword:'10a1',divisor:'1011'}],['crc',{dataword:1001,divisor:1011}],['crc_check',{codeword:'101',divisor:'1011'}],['crc_check',{codeword:'1001110',divisor:'0'}],['crc_poly',{poly:'x^6-x+1'}],['crc_poly',{poly:''}],['crc_poly',{}],['crc_poly',{bits:'000'}],['crc_perf',{generator:'0101'}],['crc_perf',{generator:'1',burst:1}],['crc_perf',{generator:'100000111',burst:0}],['crc_perf',{generator:'100000111',burst:2.5}],['crc_perf',{generator:'100',burst:2}],['checksum',{words:[]}],['checksum',{words:'3456'}],['checksum',{words:[1.5,2],bits:4}],['checksum',{words:[16],bits:4}],['checksum',{words:['zz']}],['checksum',{words:['12zz']}],['checksum',{words:[-1]}],['checksum',{words:[1,2],bits:32}],['checksum',{words:['7','11','12','0','6'],bits:4,checksum:'9'}],['checksum',{words:['10'],bits:4}],['burst',{rate_bps:'12 kbps',seconds:.002}],['burst',{rate_bps:0,seconds:1}],['burst',{rate_bps:1500}],['hamming_r',{m:0}],['hamming_r',{m:2.5}],['hamming_r',{m:'ten'}],['hamming_encode',{data:''}],['hamming_encode',{data:'12'}],['hamming_encode',{data:'1'.repeat(27)}],['hamming_check',{received:''}],['hamming_check',{received:'1'}],['hamming_check',{received:'111'}],['hamming_check',{received:'1001110010'}],['blockcode',{code:['000','011','101','110','000']}]];
for(const [op,arg] of bad){try{const r=DL[op](arg);console.log('NOTHROW',op,JSON.stringify(arg),'->',JSON.stringify(r).slice(0,230))}catch(e){console.log('throw  ',op,JSON.stringify(arg),'->',e.constructor.name+':',e.message)}}
