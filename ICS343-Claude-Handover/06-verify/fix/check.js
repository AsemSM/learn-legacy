// Node checks for the m2/m4 fixes. usage: node check.js
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..','..','04-source','ch3');
function load(n,extra){
  const src=fs.readFileSync(root+'/head.js','utf8')+'\n'+fs.readFileSync(root+'/parts/m'+n+'.js','utf8')+'\n;return {S,AFTER,WN3,DL,QB,'+extra+'};';
  const window={matchMedia:()=>({matches:false})};
  const esc=x=>String(x),plain=h=>String(h||'').replace(/<[^>]*>/g,' ');
  return new Function('window','document','matchMedia','esc','plain',src)(window,{},window.matchMedia,esc,plain);
}
let fails=0,passes=0;
function ok(c,msg){if(c){passes++;console.log('PASS',msg)}else{fails++;console.log('FAIL',msg)}}
function throws(fn,re,msg){try{fn();ok(false,msg+' (no throw)')}catch(e){ok(re.test(e.message),msg+' -> '+e.message)}}

const m2=load(2,'m2_wrapLines,m2_prob,m2_num,m2_codeInfo');
const D=m2.DL;
// 3 crc_perf
let A=D.crc_perf({generator:'100',burst:2});ok(A.burst.probability===null&&/no burst guarantee/.test(A.burst.text),'3: 100 burst 2 -> no guarantee');
A=D.crc_perf({generator:'1',burst:1});ok(A.burst.probability===null,'3: generator 1 L=1 -> probability null (was -1)');
A=D.crc_perf({generator:'100000111',burst:9});ok(Math.abs(A.burst.probability-0.9921875)<1e-12,'3: CRC-8 L=9 still 0.9921875');
A=D.crc_perf({generator:'100000111',burst:8});ok(A.burst.probability===1,'3: CRC-8 L=8 still 1');
A=D.crc_perf({generator:'100000111',burst:15});ok(Math.abs(A.burst.probability-0.99609375)<1e-12,'3: CRC-8 L=15 still 0.99609375');
// 4 duplicates
throws(()=>D.hamming_distance({code:['000','011','011']}),/distinct/,'4: hamming_distance duplicates');
throws(()=>D.blockcode({code:['000','000']}),/distinct/,'4: blockcode duplicates');
ok(D.blockcode({code:['000','011','101','110']}).dmin===2,'4: blockcode C(3,2) dmin 2');
ok(D.hamming_distance({code:['00000','01011','10111','11111']}).dmin===1,'4: hamming_distance P3-5 dmin 1 (10111 vs 11111)');
// 5 wrap lines
let W=m2.m2_wrapLines([15,15,15,15,15,15,15,15],4); // sum 120 = 111 1000 -> 7 + 8 = 15
console.log('   ',W.lines.join(' | '));
W=m2.m2_wrapLines([15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,14,15],4);
// find a sum with left=2, right=14: s=2*16+14=46
W=m2.m2_wrapLines([15,15,15,1],4);console.log('    s=46:',W.lines.join(' | '));
ok(W.lines[1]==='Wrap: 10 + 1110 = 10000'&&W.lines[2]==='Wrap: 1 + 0000 = 0001 (1)','5: 4-bit double wrap lines');
ok(W.sum===1&&W.comp===14,'5: 4-bit double wrap result sum 1 comp 14');
W=m2.m2_wrapLines([0xFFFF,0xFFFF,0xFFFF,0xFFFF,0xFFFF,0xFFFF,0xFFFF,0xFFFF,0xFFFF,0xFFFF,0xFFFF,0xFFFF,0xFFFF,0xFFFF,0xFFFF,0xFFFF,0xFFFF],16);
console.log('    16-bit:',W.lines.join(' | '));
W=m2.m2_wrapLines([0x3456,0xABCC,0x02BC,0xEEEE],16);ok(W.lines.join('|')==='Sum = 0x1D1CC|Wrap: 0x1 + 0xD1CC = 0xD1CD'&&W.comp===0x2E32,'5: slide 38 unchanged');
W=m2.m2_wrapLines([7,11,12,0,6],4);console.log('    slide 36:',W.lines.join(' | '));ok(W.comp===9,'5: slide 36 checksum 9 unchanged');
// 11 probability parsing
const P=m2.m2_prob,t=(v,a)=>Math.abs(P(v)-a)<0.0006;
ok(t('99.2%',0.9921875),'11: 99.2% accepted');ok(t('127/128',0.9921875),'11: 127/128 accepted');ok(t('255/256',0.99609375),'11: 255/256 accepted');
ok(t('0.992',0.9921875)&&t('.992',0.9921875)&&t('0.9922',0.9921875),'11: 0.992 .992 0.9922 accepted');ok(!t('0.99',0.9921875),'11: 0.99 rejected');
ok(t('99.6 %',0.99609375),'11: 99.6 % accepted');ok(isNaN(P('abc'))&&isNaN(P('1/0')),'11: garbage NaN');
// b5 field norm via AFTER hook is DOM-bound; emulate norm
// 12 validation
throws(()=>D.parity2d({rows:'1010'}),/rows must be a non-empty array/,'12: parity2d string rows');
throws(()=>D.parity2d({rows:[]}),/rows must be a non-empty array/,'12: parity2d empty rows');
ok(D.parity2d({rows:['1100111','1011101','0111001','0101001']}).columnParityRow.length===8,'12: parity2d normal');
throws(()=>D.hamming_distance({code:'0101'}),/code must be a non-empty array/,'12: hamming_distance code string');
throws(()=>D.blockcode({code:{}}),/code must be a non-empty array/,'12: blockcode code object');
throws(()=>D.checksum({words:'12'}),/words must be a non-empty array/,'12: checksum words string');
throws(()=>D.checksum({words:[1.5,2],bits:4}),/whole number/,'12: checksum 1.5');
throws(()=>D.checksum({words:['12zz']}),/not a valid hex/,'12: checksum 12zz');
throws(()=>D.checksum({words:[-1],bits:4}),/whole number/,'12: checksum negative');
throws(()=>D.checksum({words:[16],bits:4}),/whole number from 0 to 15/,'12: checksum out of range');
throws(()=>D.checksum({words:['0x10000']}),/whole number/,'12: checksum hex out of range');
ok(D.checksum({words:['0x3456','ABCC',0x02BC,'eeee']}).hex.complement==='0x2E32','12: checksum 16-bit slide 38 still 0x2E32');
ok(D.checksum({words:[7,11,12,0,6],bits:4}).checksum===9,'12: checksum 4-bit slide 36 still 9');
ok(D.checksum({words:['7','11','12','0','6'],bits:4,checksum:'9'}).accept===true,'12: checksum receiver strings accept');
// 7 par5 mapping (static check)
const src2=fs.readFileSync(root+'/parts/m2.js','utf8');
{const sent='10111'.split('');[2].forEach(j=>sent[j]=sent[j]==='1'?'0':'1');ok(sent.join('')==='10011','7: index 2 flip gives 10011 (a1)');}
ok(/\['One data bit',\[2\]\]/.test(src2)&&!/q<sub>0<\/sub>'\]/.test(src2),'7: scenario uses [2] and label is r0');
// 6 burst
{const s='0100010001000011',r=s.split('');[3,4,7].forEach(j=>r[j]=r[j]==='1'?'0':'1');ok(r.join('')==='0101110101000011','6: slide example gives 0101110101000011 (burst 5)');ok(src2.includes("var sent='0100010001000011'"),'6: sent pattern in source');}
// 8, 9
const q9=m2.QB.find(q=>q.id==='Q3-9');ok(/⌊\(d<sub>min<\/sub> − 1\)\/2⌋/.test(q9.why),'8: Q3-9 floor');ok(/both have r = 1 but d<sub>min<\/sub> = 2\./.test(q9.whyNot[1]),'8: Q3-9 whyNot[1]');
ok(m2.S.some(s=>s.key&&s.key.includes('the syndrome is wrong, so Hamming flips the wrong bit (or points at a position that does not exist)')),'9: key text');
ok(m2.S.some(s=>s.b&&s.b.includes('2 errors: wrong "fix" (or a position that does not exist)')),'9: table text');

const m4=load(4,'m4_DA,m4_DC,m4_cdCalc');
const E=m4.DL;
// 21
throws(()=>E.backoff({K:3,distance_m:600000}),/distance_m needs speed_mps/,'21: backoff distance without speed');
throws(()=>E.backoff({K:3,distance_m:600000,speed_mps:0}),/speed_mps must be positive/,'21: backoff speed 0');
throws(()=>E.backoff({K:3,unit_s:Infinity}),/number|finite/,'21: backoff infinite unit');
ok(Math.abs(E.backoff({K:3,distance_m:600000,speed_mps:3e8}).TB_max_s-0.014)<1e-12,'21: backoff 600 km 3e8 K=3 -> 14 ms');
ok(E.backoff({K:2,unit_s:0.002}).R_count===4,'21: backoff unit_s normal');
throws(()=>E.csma({rate_bps:1e7,distance_m:2500,speed_mps:0}),/speed_mps must be positive/,'21: csma speed 0');
throws(()=>E.csma({rate_bps:1e7,distance_m:2500,speed_mps:-2e8}),/speed_mps must be positive/,'21: csma speed negative');
throws(()=>E.csma({rate_bps:1e7,Tp_s:25.6e-6,frame_bits:0}),/frame_bits must be positive/,'21: csma frame 0');
ok(Math.abs(E.csma({rate_bps:1e7,Tp_s:25.6e-6}).min_frame_bits-512)<1e-9,'21: csma 512 bits unchanged');
throws(()=>E.bits_in_medium({rate_bps:1e7,length_m:-1}),/length_m must be/,'21: bits_in_medium negative length');
throws(()=>E.bits_in_medium({rate_bps:1e7,length_m:2500,frame_bits:0}),/frame_bits must be positive/,'21: bits_in_medium frame 0');
ok(Math.abs(E.bits_in_medium({rate_bps:1e7,length_m:2500,frame_bits:512}).bit_length_of_medium-125)<1e-9,'21: bits_in_medium normal');
ok(/speed_mps/.test(E.backoff.doc)&&/> 0/.test(E.csma.doc)&&/≥ 0/.test(E.bits_in_medium.doc),'21: docs updated');
// 20
let r=m4.m4_cdCalc(0.1+0.2,5,0.3);ok(r.collide===false,'20: float boundary tB = Tp(+eps) -> no collision');
r=m4.m4_cdCalc(25,40,23);ok(r.collide===true,'20: D7 preset still collides');
// 14, 15 drills
function drill(mod,n){let empties=0,leaks=0,rightWork=0,wrongNoWork=0;
  for(let i=0;i<n;i++){const p=mod.gen(),w=mod.working(p);
    const blank={};p.fields.forEach(f=>blank[f.k]='');
    const bad={};p.fields.forEach(f=>bad[f.k]=f.opts?'Yes':'99999');
    const rb=mod.check(p,bad);if(!rb.ok&&rb.html.includes(w))leaks++;if(!rb.ok&&!rb.html.includes('Working'))wrongNoWork++;}
  return {leaks,wrongNoWork}}
let dA=drill(m4.m4_DA,400),dC=drill(m4.m4_DC,400);ok(dA.leaks===0&&dC.leaks===0,'14: wrong answers do not include the working (DA '+dA.leaks+', DC '+dC.leaks+')');
const src4=fs.readFileSync(root+'/parts/m4.js','utf8');
ok(src4.includes("Type an answer first.")&&src4.includes("fb.innerHTML=r.ok?r.html+'<br>'+mod.working(p):r.html"),'14: m4_fields empty -> prompt, right -> working');
// right answers: build correct inputs for DA vuln/max/boff
let rightOk=0,tot=0;for(let i=0;i<300;i++){const p=m4.m4_DA.gen();let inp=null;
  if(p.t==='vuln')inp={v:String(p.ans)};if(p.t==='max')inp={n:String(p.ans)};if(p.t==='boff')inp={c:String(p.N),m:String(p.ans)};if(p.t==='thru')inp={g:String(p.G),s:String(p.S),n:String(p.surv)};
  tot++;if(m4.m4_DA.check(p,inp).ok)rightOk++}
ok(rightOk===tot,'14: correct DA answers still marked right ('+rightOk+'/'+tot+')');
// 15: small max numbers: find a max problem with pure mode and small ans
{let hit=0,n=0;for(let i=0;i<2000;i++){const p=m4.m4_DA.gen();if(p.t!=='max')continue;n++;const other=p.mode==='pure'?p.ans*2:p.ans/2;
  const h=m4.m4_DA.check(p,{n:String(Math.round(other))}).html;if(/That's the (slotted|pure) figure/.test(h))hit++}
 ok(hit===n,'15: rounded other-mode figure gets the hint in '+hit+'/'+n+' max problems');}
console.log('\n'+passes+' passed, '+fails+' failed');process.exit(fails?1:0);
