const M=require('./load.js')();const {DL,m2_GEN}=M;
let fails=0,n=0;function eq(a,b,msg){n++;if(JSON.stringify(a)!==JSON.stringify(b)){fails++;if(fails<40)console.log('FAIL',msg,JSON.stringify(a),JSON.stringify(b))}}
const strip=h=>String(h).replace(/<[^>]*>/g,'');
function crcRem(bits,g){let v=BigInt('0b'+bits),G=BigInt('0b'+g);const gl=g.length;for(let i=bits.length-1;i>=gl-1;i--){if((v>>BigInt(i))&1n)v^=G<<BigInt(i-gl+1)}return v.toString(2).padStart(gl-1,'0')}
const ones=s=>[...s].filter(c=>c==='1').length;
function cksum(vals,w){let m=(1<<w)-1;let s=vals.reduce((a,b)=>a+b,0);if(s===0)return {sum:0,comp:m};let x=s%m;if(x===0)x=m;return {sum:x,comp:m-x}}
function hamR(m){for(let r=1;;r++)if(2**r>=m+r+1)return r}
const RATE={'bps':1,'kbps':1e3,'Mbps':1e6,'Gbps':1e9},TIME={'ms':1e-3,'µs':1e-6,'s':1};
const seen={};
function sample(k,p){if(!seen[k])seen[k]=0;if(seen[k]++<2)console.log('--',k,'\n',strip(p.text),'\n ANS',JSON.stringify(p.ans),'\n WORK',strip(p.working).slice(0,700))}
for(let t=0;t<4000;t++){
 let p=m2_GEN.burst(),x=strip(p.text),m=x.match(/lasts ([\d.]+) (ms|µs|s) on a link running at ([\d.]+) (bps|kbps|Mbps|Gbps)/);sample('burst',p);
 let exp=Math.round(+m[1]*TIME[m[2]]*+m[3]*RATE[m[4]]*1e6)/1e6;eq(p.ans,exp,'burst '+x);eq(p.fields[0].ok(String(exp)),true,'burst ok');eq(p.fields[0].ok(String(exp+1)),false,'burst notok');eq(p.fields[0].ok(exp.toLocaleString('en-US')),true,'burst commas');
 // working numbers
 let wm=strip(p.working).match(/= ([\d,]+) bits\/s × ([\d.e-]+) s = ([\d,]+) bits/);eq(Math.round(+wm[1].replace(/,/g,'')*+wm[2]*1e6)/1e6,exp,'burst working '+p.working);eq(+wm[3].replace(/,/g,''),exp,'bw');
 p=m2_GEN.parBit();x=strip(p.text);m=x.match(/Using (even|odd) parity, find the parity bit for the data ([01]+)/);sample('parBit',p);
 exp=(ones(m[2])+(m[1]==='odd'?1:0))%2;eq(p.ans,exp,'parBit');eq(p.fields[0].ok(String(exp)),true,'pb ok');eq(p.fields[0].ok(String(1-exp)),false,'pb no');
 p=m2_GEN.parRx();x=strip(p.text);m=x.match(/uses (even|odd) parity.*receives ([01]+)\./);sample('parRx',p);
 let acc=(ones(m[2])%2===0)===(m[1]==='even');eq(p.fields[0].a,acc?0:1,'parRx');eq(p.ans,acc?'accept':'discard','parRx ans');eq(m[2].length,8,'len');
 p=m2_GEN.hdPair();x=strip(p.text);m=x.match(/d\(([01]+), ([01]+)\)/);sample('hdPair',p);exp=ones((BigInt('0b'+m[1])^BigInt('0b'+m[2])).toString(2));eq(p.ans,exp,'hdPair');eq(p.fields[0].ok(String(exp)),true,'hp ok');
 p=m2_GEN.hdCode();x=strip(p.text);m=x.match(/codewords: ([01, ]+)\./);sample('hdCode',p);let w=m[1].split(', ');let dm=99;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)dm=Math.min(dm,ones((BigInt('0b'+w[i])^BigInt('0b'+w[j])).toString(2)));
 eq(p.ans,[dm,dm-1,Math.floor((dm-1)/2)],'hdCode');p.fields.forEach((f,i)=>eq(f.ok(String(p.ans[i])),true,'hc ok'));
 p=m2_GEN.crcTx();x=strip(p.text);m=x.match(/Dataword ([01]+), divisor ([01]+)\./);sample('crcTx',p);let rem=crcRem(m[1]+'0'.repeat(m[2].length-1),m[2]);eq(p.ans,[rem,m[1]+rem],'crcTx');eq(p.fields[0].ok(rem),true,'ok');eq(p.fields[1].ok(m[1]+rem),true,'ok');eq(crcRem(m[1]+rem,m[2]).includes('1'),false,'cw divisible');
 // working: parse last remainder
 eq(strip(p.working).includes('Remainder '+rem+', codeword '+m[1]+' | '+rem+' = '+m[1]+rem),true,'crcTx working');
 p=m2_GEN.crcRx();x=strip(p.text);m=x.match(/divisor ([01]+) and receives ([01]+)\./);sample('crcRx',p);rem=crcRem(m[2],m[1]);eq(p.ans,[rem,rem.includes('1')?'discard':'accept'],'crcRx');eq(p.fields[1].a,rem.includes('1')?1:0,'crcRx sel');eq(p.fields[0].ok(rem),true,'ok');
 p=m2_GEN.ck4();x=strip(p.text);m=x.match(/The data is ([\d, ]+)\./);sample('ck4',p);let v=m[1].split(', ').map(Number);exp=cksum(v,4).comp;eq(p.ans,exp,'ck4 '+v);eq(p.fields[0].ok(String(exp)),true,'ok');eq(p.fields[0].ok(exp.toString(2).padStart(4,'0')),true,'ok bin '+exp);
 eq(strip(p.working).includes('('+exp+')'),true,'ck4 working');
 p=m2_GEN.ck16();x=strip(p.text);m=x.match(/0x[0-9A-F]{4}/g);sample('ck16',p);v=m.map(h=>parseInt(h,16));exp=cksum(v,16).comp;eq(p.ans,'0x'+exp.toString(16).toUpperCase().padStart(4,'0'),'ck16');eq(p.fields[0].ok(p.ans),true,'ok');eq(p.fields[0].ok(p.ans.slice(2).toLowerCase()),true,'ok2');
 p=m2_GEN.ckRx();x=strip(p.text);m=x.match(/data ([\d, ]+) and the checksum (\d+)\./);sample('ckRx',p);v=m[1].split(', ').map(Number).concat([+m[2]]);let e=cksum(v,4);eq(p.ans,[e.comp,e.comp===0?'accept':'reject'],'ckRx '+v);eq(p.fields[1].a,e.comp===0?0:1,'sel');eq(p.fields[0].ok(String(e.comp)),true,'ok');
 p=m2_GEN.hamSize();x=strip(p.text);m=x.match(/protect (\d+) data bits/);sample('hamSize',p);let r=hamR(+m[1]);eq(p.ans,[r,+m[1]+r],'hamSize');
 p=m2_GEN.hamFix();x=strip(p.text);m=x.match(/Received ([01]+)\./);sample('hamFix',p);let s=0;for(let j=0;j<7;j++)if(m[1][j]==='1')s^=(7-j);eq(p.ans,s,'hamFix');eq(p.fields[0].ok(String(s)),true,'ok');eq(m[1].length,7,'len7');
 // hints never throw
 for(const g of Object.keys(m2_GEN)){const q=m2_GEN[g]();q.fields.forEach(f=>{if(f.hint)['0','1','101','abc','7','0x12','9999'].forEach(vv=>{try{f.hint(vv)}catch(err){fails++;console.log('hint throw',g,vv,err.message)}});if(f.ok)['','abc','1e3'].forEach(vv=>{try{f.ok(vv)}catch(err){fails++;console.log('ok throw',g,vv,err.message)}})})}
}
console.log('tests',n,'fails',fails);
