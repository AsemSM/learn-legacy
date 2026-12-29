const M=require('./load.js').load();const DA=M.m4_DA,DC=M.m4_DC;
const txt=h=>String(h).replace(/<[^>]*>/g,' ').replace(/&lt;/g,'<').replace(/\s+/g,' ').trim();
const RATE={'100 kbps':1e5,'200 kbps':2e5,'250 kbps':2.5e5,'500 kbps':5e5,'1 Mbps':1e6,'2 Mbps':2e6,'10 Mbps':1e7,'100 Mbps':1e8,'1 Gbps':1e9,'10 Gbps':1e10};
const num=s=>parseFloat(s.replace(/,/g,''));
const issues={};const note=(k,m)=>{issues[k]=issues[k]||new Set();if(issues[k].size<12)issues[k].add(m)};
const seen={};
// ---------- ALOHA drill: parse the TEXT only (independent of p's stored fields)
for(let i=0;i<60000;i++){const p=DA.gen(),t=txt(p.text);seen['A'+p.t]=(seen['A'+p.t]||0)+1;let m;
  const pure=/pure ALOHA/.test(t),slot=/slotted ALOHA/.test(t);
  if(p.t==='vuln'){m=t.match(/sends ([\d,]+)-bit frames at ([\d.]+ [kMG]bps)/);const Tfr=num(m[1])/RATE[m[2]];const v=(pure?2:1)*Tfr;const lab=txt(p.fields[0].label);const u=/\(ms\)/.test(lab)?1e3:/µs/.test(lab)?1e6:NaN;
    const ans=v*u;const r=DA.check(p,{v:String(+ans.toPrecision(6))});if(!r.ok)note('vuln-reject',t+' ans '+ans);
    for(const w of [ans*2,ans/2,ans*1000,ans/1000,ans*1.02])if(DA.check(p,{v:String(w)}).ok)note('vuln-accept-wrong',t+' '+w);
    if(!(ans>=0.001&&ans<1e5))note('vuln-ugly',t+' -> '+ans+' '+lab);
    const w=txt(DA.working(p));if(!w.includes(M.m4_c(M.m4_fmt(ans,3))))note('vuln-working',w+' vs '+ans)}
  else if(p.t==='thru'){m=t.match(/runs at ([\d.]+ [kMG]bps) with ([\d,]+)-bit frames. The stations offer ([\d,.]+) frames per second/);const Tfr=num(m[2])/RATE[m[1]],fps=num(m[3]);const G=fps*Tfr,S=G*Math.exp(-(pure?2:1)*G),n=S/Tfr;
    let r=DA.check(p,{g:String(G),s:S.toFixed(3),n:String(Math.round(n))});if(!r.ok)note('thru-reject-exact',t+' G '+G+' S '+S+' n '+n+' :: '+txt(r.html).slice(0,80));
    // student rounds S to 3 decimals then multiplies
    const n2=parseFloat(S.toFixed(3))/Tfr;r=DA.check(p,{g:String(G),s:S.toFixed(3),n:String(Math.round(n2))});if(!r.ok)note('thru-reject-roundedS',`${m[1]} ${m[2]}b fps=${fps} ${pure?'pure':'slotted'}: G=${G} S=${S.toFixed(5)} true n=${n.toFixed(2)}, student (S to 3 dp × cap)=${n2.toFixed(1)}`);
    // truncation like slide (151 for 151.6)
    r=DA.check(p,{g:String(G),s:S.toFixed(3),n:String(Math.floor(n))});if(!r.ok)note('thru-reject-floor',`${t.slice(0,60)} n=${n}`);
    // wrong formula must be rejected
    const So=G*Math.exp(-(pure?1:2)*G);r=DA.check(p,{g:String(G),s:So.toFixed(3),n:String(Math.round(So/Tfr))});if(r.ok)note('thru-accept-wrong',t);
    r=DA.check(p,{g:String(G),s:S.toFixed(2),n:String(Math.round(n))});if(!r.ok)note('thru-reject-2dp',`S=${S.toFixed(5)} typed ${S.toFixed(2)}`);
    const w=txt(DA.working(p));if(!w.includes(S.toFixed(3)))note('thru-working',w)}
  else if(p.t==='max'){m=t.match(/data rate of ([\d.]+ [kMG]bps) *\. What is the maximum number of ([\d,]+)-bit/);const cap=RATE[m[1]]/num(m[2]);const k=pure?0.184:0.368,ke=pure?1/(2*Math.E):1/Math.E;
    for(const a of [k*cap,ke*cap,Math.round(ke*cap),Math.floor(ke*cap),Math.round(k*cap)]){if(!DA.check(p,{n:String(a)}).ok)note('max-reject',`${m[1]} ${m[2]}b ${pure?'pure':'slot'} typed ${a} exact ${ke*cap}`)}
    for(const a of [cap,(pure?0.368:0.184)*cap,k*cap*1.02,(pure?0.18:0.37)*cap])if(DA.check(p,{n:String(a)}).ok)note('max-accept-wrong',`${m[1]} ${m[2]}b ${pure?'pure':'slot'} typed ${a} exact ${ke*cap}`)}
  else if(p.t==='boff'){m=t.match(/at most ([\d,]+) km apart.*After K = (\d+) failed/);const Tp=num(m[1])*1e3/3e8*1e3,K=+m[2],N=2**K,ans=(N-1)*Tp;
    if(!DA.check(p,{c:String(N),m:String(ans)}).ok)note('boff-reject',t+' '+N+' '+ans);
    if(DA.check(p,{c:String(N-1),m:String(ans)}).ok||DA.check(p,{c:String(N),m:String(N*Tp)}).ok)note('boff-accept-wrong',t)}
}
// ---------- CSMA/CD drill
for(let i=0;i<80000;i++){const p=DC.gen(),t=txt(p.text);seen['C'+p.t]=(seen['C'+p.t]||0)+1;let m;
  if(p.t==='fmin'){const R=RATE[t.match(/runs at ([\d.]+ [kMG]bps)/)[1]];let Tp;if(m=t.match(/propagation time of ([\d.]+) µs/))Tp=+m[1];else{m=t.match(/distance of ([\d,]+) m/);Tp=num(m[1])/2e8*1e6}
    const bits=Math.round(2*Tp*R/1e6*1e6)/1e6,bytes=bits/8;
    if(!DC.check(p,{b:String(bits),y:String(bytes)}).ok)note('fmin-reject',t+' '+bits+' '+bytes);
    if(DC.check(p,{b:String(bits/2),y:String(bytes/2)}).ok||DC.check(p,{b:String(bits),y:String(bits)}).ok)note('fmin-accept-wrong',t);
    // spurious ceil acceptance
    for(const y of [Math.floor(bytes)+1])if(Number.isInteger(bytes)&&DC.check(p,{b:String(bits),y:String(y)}).ok)note('fmin-accept-bytes+1',t+' bytes '+bytes+' accepted '+y+' (p.bits='+p.bits+')');
    if(!Number.isInteger(bytes))note('fmin-fractional-bytes',`Tp=${Tp} R=${R} bits=${bits} bytes=${bytes}`);
    if(!Number.isInteger(bits))note('fmin-fractional-bits',`Tp=${Tp} R=${R} bits=${bits}`);
    const w=txt(DC.working(p));if(!w.includes(M.m4_c(M.m4_fmt(bits,3))+' bits'))note('fmin-working',w+' vs '+bits)}
  else if(p.t==='detect'){m=t.match(/T p = ([\d.]+) µs and T fr = ([\d.]+) µs/);const Tp=+m[1],Tfr=+m[2],yes=Tfr>=2*Tp;
    if(!DC.check(p,{y:yes?'Yes':'No',m:String(2*Tp)}).ok)note('detect-reject',t);if(DC.check(p,{y:yes?'No':'Yes',m:String(2*Tp)}).ok)note('detect-accept-wrong',t);
    if(Math.abs(Tfr-2*Tp)<0.11)note('detect-near-boundary',t);
    const w=txt(DC.working(p));if(!w.includes(yes?'so yes':'so no'))note('detect-working',w)}
  else if(p.t==='who'){m=t.match(/T fr = ([\d.]+) µs and T p = ([\d.]+) µs.*senses the channel at ([\d.]+) µs/);const Tfr=+m[1],Tp=+m[2],tB=+m[3];
    const col=tB<Tp,a=col&&tB+Tp<=Tfr,b=col&&Tp<=tB+Tfr;const yn=x=>x?'Yes':'No';
    if(!DC.check(p,{c:yn(col),a:yn(a),b:yn(b)}).ok)note('who-reject',t+' '+[col,a,b]);
    for(const alt of [[!col,a,b],[col,!a,b],[col,a,!b]])if(DC.check(p,{c:yn(alt[0]),a:yn(alt[1]),b:yn(alt[2])}).ok)note('who-accept-wrong',t);
    if(col&&tB+Tp===Tfr)note('who-boundary A hears exactly at Tfr (keyed as detect)',t);
    if(!col&&tB===Tp)note('who-boundary tB==Tp (keyed busy)',t);
    if(Tfr<Tp)note('who Tfr<Tp',t);
    const w=txt(DC.working(p));if(col){if(!w.includes('A '+(a?'detects':'misses it'))||!w.includes('B '+(b?'detects':'misses it'))||!w.includes('= '+(tB+Tp)+' µs'))note('who-working',w)}else if(!w.includes('no collision'))note('who-working2',w)}
  else if(p.t==='scale'){const R=RATE[t.match(/minimum frame at ([\d.]+ [kMG]bps)/)[1]];const ans=512*R/1e7;if(!DC.check(p,{b:String(ans)}).ok)note('scale-reject',t);if(DC.check(p,{b:String(ans/10)}).ok)note('scale-accept-wrong',t);
    if(!txt(DC.working(p)).includes(M.m4_c(ans)+' bits'))note('scale-working',txt(DC.working(p)))}
  else if(p.t==='may'){m=t.match(/bus ([\d,]+) m apart.*t 1 \+ (\d+) µs/);const Tp=num(m[1])/2e8*1e6,x=+m[2];const may=x<Tp;const yn=x=>x?'Yes':'No';
    if(x===Tp)note('may-boundary',t);
    if(!DC.check(p,{m:yn(may),c:yn(may)}).ok)note('may-reject',t);if(DC.check(p,{m:yn(!may),c:yn(may)}).ok||DC.check(p,{m:yn(may),c:yn(!may)}).ok)note('may-accept-wrong',t);
    const w=txt(DC.working(p));if(may!==/may send/.test(w)||!w.includes('= '+Tp+' µs'))note('may-working',w)}
  else if(p.t==='follow'){m=t.match(/T p = ([\d.]+) µs , frame transmission time T fr = ([\d.]+) µs/);const Tp=+m[1],Tfr=+m[2];
    if(!DC.check(p,{a:String(Tp),b:String(Tfr),c:String(Tp+Tfr)}).ok)note('follow-reject',t);if(DC.check(p,{a:String(Tp),b:String(Tp+Tfr),c:String(Tp+Tfr)}).ok||DC.check(p,{a:String(Tp),b:String(Tfr),c:String(Tfr+2*Tp)}).ok)note('follow-accept-wrong',t)}
}
console.log(seen);
for(const k of Object.keys(issues)){console.log('\n== '+k+' ('+issues[k].size+(issues[k].size>=12?'+':'')+')');[...issues[k]].slice(0,12).forEach(x=>console.log('   ',x))}
