const r=require('./cap.js')('5');const DL=r.DL;let bad=0;const A=(c,m)=>{if(!c){bad++;if(bad<40)console.log('FAIL',m)}};
// independent Walsh via Hadamard bit-parity: H[i][j] = (-1)^{popcount(i&j)}
const pc=x=>{let c=0;while(x){c+=x&1;x>>=1}return c};
const H=n=>[...Array(n)].map((_,i)=>[...Array(n)].map((_,j)=>pc(i&j)%2?-1:1));
for(const n of [1,2,4,8,16,32,64]){A(JSON.stringify(DL.walsh({n}).rows)===JSON.stringify(H(n)),'walsh '+n)}
console.log(JSON.stringify(DL.walsh({n:4}).rows));
for(const n of [3,5,0,128]){try{DL.walsh({n});A(false,'walsh accepted '+n)}catch(e){}}
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
for(let t=0;t<5000;t++){const L=ri(1,8),a=[...Array(L)].map(()=>ri(-3,3)),b=[...Array(L)].map(()=>ri(-1,1));const o=DL.chipdot({a,b});let s=0;for(let i=0;i<L;i++)s+=a[i]*b[i];A(o.inner===s&&o.products.every((p,i)=>p===a[i]*b[i]),'chipdot');
 const k=ri(1,8);const bits=[...Array(k)].map(()=>['silent',0,1][ri(0,2)]);const o2=DL.cdma({bits});let N=1;while(N<k)N*=2;const W=H(N);const d=bits.map(x=>x===1?1:x===0?-1:0);const ch=[...Array(N)].map((_,j)=>d.reduce((s,di,i)=>s+di*W[i][j],0));
 A(o2.N===N&&JSON.stringify(o2.channel)===JSON.stringify(ch)&&JSON.stringify(o2.d)===JSON.stringify(d)&&o2.orthogonal===true,'cdma '+JSON.stringify(bits)+JSON.stringify(o2.channel));
 o2.decoded.forEach((x,i)=>{A(x.value===d[i]&&x.meaning===(d[i]===1?'bit 1':d[i]===-1?'bit 0':'silent'),'cdma decode');const dd=DL.cdmadecode({channel:ch,code:W[i]});A(dd.value===d[i]&&dd.inner===d[i]*N,'cdmadecode')});
 // reservation
 const n=ri(1,10);const f=[...Array(n)].map(()=>ri(0,1)).join('');const want=[];for(let i=0;i<n;i++)if(f[n-1-i]==='1')want.push(i+1);const o3=DL.reservation({frame:f});A(JSON.stringify(o3.stations)===JSON.stringify(want)&&o3.dataFrames===want.length,'res '+f);
 const o4=DL.reservation({n,stations:want});A(o4.frame===f,'res enc '+f+' '+o4.frame);
 // polling
 const pn=ri(1,8),hd=[...Array(pn)].map((_,i)=>i+1).filter(()=>Math.random()<.4),sel=[...Array(pn)].map((_,i)=>i+1).filter(()=>Math.random()<.3);const o5=DL.polling({n:pn,hasData:hd,select:sel});
 A(o5.total===2*(pn-hd.length)+3*hd.length+4*sel.length&&o5.data===hd.length+sel.length&&o5.control===o5.total-o5.data,'polling');
 const tn=ri(2,8),th=[...Array(tn)].map((_,i)=>i+1).filter(()=>Math.random()<.4),st=ri(1,tn);const o6=DL.tokenring({n:tn,hasData:th,start:st});A(o6.tokenPasses===tn&&o6.dataFrames===th.length&&o6.sequence.length===tn+th.length&&o6.sequence[o6.sequence.length-1]==='Token '+((st-2+tn)%tn+1)+'→'+st,'token '+JSON.stringify(o6));
}
console.log(JSON.stringify(DL.cdma({bits:[0,0,'silent',1]}).channel),JSON.stringify(DL.cdma({bits:[1,0,'silent',1]}).channel),JSON.stringify(DL.cdmadecode({channel:[1,1,-1,3],code:[1,-1,1,-1]})),JSON.stringify(DL.cdmadecode({channel:[1,1,-1,3],code:[1,1,-1,-1]})));
console.log(JSON.stringify(DL.cdma({bits:[1,0,'silent',1,1]}).channel), JSON.stringify(DL.polling({n:3,hasData:[2],select:[3]})),JSON.stringify(DL.tokenring({n:4,hasData:[2,4],start:3})));
console.log(JSON.stringify(DL.fdma({bandwidth:12,stations:4,guard:0.5})),JSON.stringify(DL.tdma({frame:20,stations:4,rate:8})),JSON.stringify(DL.cdmarate({chipRate:8,chips:8})),JSON.stringify(DL.reservation({frame:'01101'})),JSON.stringify(DL.reservation({frame:'00110'})));
// e2 hint candidates
const W=H(4);const comb=d=>[0,1,2,3].map(j=>d.reduce((s,di,i)=>s+di*W[i][j],0)).join(',');
console.log('correct',comb([1,-1,0,1]),'st2 as +1',comb([1,1,0,1]),'st3 as -1',comb([1,-1,-1,1]),'st3 as +1',comb([1,-1,1,1]));
// is 0,2,-2,2 reachable by any d in {-1,0,1}^4 ?
let reach=[];for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let c=-1;c<=1;c++)for(let d=-1;d<=1;d++)if(comb([a,b,c,d])==='0,2,-2,2')reach.push([a,b,c,d]);console.log('reach 0,2,-2,2:',JSON.stringify(reach));
// drills
const DR=r.ev('m5_DR');const strip=s=>String(s).replace(/<[^>]*>/g,'');let seen={};
for(let t=0;t<20000;t++){
 let p=DR.res.gen();{const m=strip(p.text);
  if(p.fields[0].k==='s'){const bits=m.match(/is ([01 ]+)\.\s*Which/)[1].replace(/ /g,'');const n=bits.length;const w=[];for(let i=0;i<n;i++)if(bits[n-1-i]==='1')w.push(i+1);A(/^Right/.test(strip(p.check({s:w.join(', ')}))),'res drill dec '+m);A(JSON.stringify(w)===JSON.stringify(p.st),'res st')}
  else{const st=m.match(/Stations ([\d, ]+) have/)[1].split(',').map(Number);const n=+m.match(/has (\d+) stations/)[1];let f='';for(let k=n;k>=1;k--)f+=st.includes(k)?'1':'0';A(/^Right/.test(strip(p.check({f}))),'res drill enc '+m+' '+f)}}
 p=DR.cdma.gen();{const m=p.text;const N=p.N,W=H(N);
  if(p.fields.length===1){const bs=[...m.matchAll(/S\d+ = <b>(\w+)<\/b>/g)].map(x=>x[1]==='silent'?0:x[1]==='1'?1:-1);A(bs.length===N,'cdma parse');const ch=[...Array(N)].map((_,j)=>bs.reduce((s,di,i)=>s+di*W[i][j],0));A(/^Right/.test(strip(p.check({c:ch.join(' ')}))),'cdma enc drill');A(strip(p.working()).includes('Column sums: ['+ch.map(x=>x>0?'+'+x:x<0?'−'+(-x):'0').join(' ')+']'),'cdma enc working')}
  else{const chs=strip(m).match(/carries \[([^\]]+)\]/)[1].replace(/−/g,'-').split(' ').map(Number);const k=+strip(m).match(/station (\d+) send/)[1]-1;let ip=0;for(let j=0;j<N;j++)ip+=chs[j]*W[k][j];const v=ip/N;A([1,-1,0].includes(v),'cdma dec value '+v);A(/^Right/.test(strip(p.check({ip:String(ip),b:v===1?'1':v===-1?'0':'silent'}))),'cdma dec drill '+strip(m)+ip);
   if(v===0)A(!/^Right/.test(strip(p.check({ip:'0',b:'0'}))),'cdma silent vs 0')}}
 p=DR.walsh.gen();{const m=strip(p.text);
  if(p.fields[0].k==='r'){const N=+m.match(/Build W(\d+)/)[1],row=+m.match(/row (\d+)/)[1];A(/^Right/.test(strip(p.check({r:H(N)[row-1].join(' ')}))),'walsh row');A(strip(p.working()).includes('['+H(N)[row-1].map(x=>x>0?'+1':'−1').join(' ')+']'),'walsh working '+strip(p.working()))}
  else if(p.fields[0].k==='x'){const [a,b]=[...m.matchAll(/row (\d+) =/g)].map(x=>+x[1]);A(/^Right/.test(strip(p.check({x:a===b?'8':'0'}))),'walsh dot')}
  else{const n=+m.match(/has (\d+) stations/)[1];let N=1;while(N<n)N*=2;A(/^Right/.test(strip(p.check({n:String(N),c:String(N)}))),'walsh size '+n)}}
 p=DR.chan.gen();{const m=strip(p.text);let ok;
  if(/^FDMA/.test(m)){const B=+m.match(/A ([\d.]+) MHz/)[1],k=+m.match(/into (\d+) equal/)[1],g=+m.match(/a ([\d.]+) MHz guard/)[1];const per=(B-(k-1)*g)/k;ok=/^Right/.test(strip(p.check({x:String(per)})));const w=strip(p.working());const fb=strip(p.check({x:String(per)}));if(/\d\.\d{7,}/.test(w+fb))seen['fdma-float: '+fb+' | '+w]=1;A(w.includes('= '+String(Math.round(per*1e6)/1e6)+' MHz'),'fdma working '+w+' want '+per)}
  else if(/^TDMA/.test(m)){const k=+m.match(/TDMA\. (\d+) stations/)[1],R=+m.match(/is ([\d.]+) Mbps/)[1],F=+m.match(/repeating (\d+) ms/)[1];const slot=F/k,bits=R*1000*slot;ok=/^Right/.test(strip(p.check({s:String(slot),b:String(bits)})));const w=strip(p.working())+strip(p.check({s:String(slot),b:String(bits)}));if(/\d\.\d{7,}/.test(w))seen['tdma-float: '+w]=1}
  else{const L=+m.match(/are (\d+) chips/)[1],Rc=+m.match(/is ([\d.]+) Mchips/)[1];ok=/^Right/.test(strip(p.check({x:String(Rc/L)})));const w=strip(p.working());if(/\d\.\d{7,}/.test(w))seen['cdma-float: '+w]=1}
  A(ok,'chan drill '+m)}
}
console.log('fails',bad);console.log(Object.keys(seen).slice(0,12).join('\n'));
r.cap.filter(c=>c.kind==='steps').forEach(c=>{console.log('--',c.hook);c.o.forEach((s,i)=>{let sh='';try{sh=typeof s.show==='function'?s.show():s.show||s.h||''}catch(e){sh='ERR '+e.message}console.log(i,String(s.why||s.t||'').replace(/<[^>]*>/g,''),'| SHOW:',String(sh).replace(/<svg[\s\S]*?<\/svg>/g,'[svg]').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').slice(0,700))})});
