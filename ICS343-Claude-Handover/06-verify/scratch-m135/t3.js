const r=require('./cap.js')('3');const DL=r.DL;let bad=0;const A=(c,m)=>{if(!c){bad++;if(bad<30)console.log('FAIL',m)}};
const SN={0:'RR',1:'REJ',2:'RNR',3:'SREJ'}; // code as integer of 2 bits b2b3: 00 RR, 01 REJ, 10 RNR, 11 SREJ
for(let v=0;v<256;v++){const b=v.toString(2).padStart(8,'0');const d=DL.hdlcctl({bits:b});
 const pf=(v>>3)&1,nr=v&7;
 if(v<128){A(d.type==='I'&&d.ns===((v>>4)&7)&&d.pf===pf&&d.nr===nr,'I '+b);const e=DL.hdlcenc({type:'I',ns:d.ns,pf:d.pf,nr:d.nr});A(e.bits===b,'encI '+b)}
 else if(v<192){A(d.type==='S'&&d.name===SN[(v>>4)&3]&&d.pf===pf&&d.nr===nr,'S '+b+JSON.stringify(d));const e=DL.hdlcenc({type:'S',name:d.name,pf:d.pf,nr:d.nr});A(e.bits===b,'encS '+b)}
 else {A(d.type==='U'&&d.pf===pf,'U '+b);const e=DL.hdlcenc({type:'U',code:b.slice(2,4)+b.slice(5),pf});A(e.bits===b,'encU '+b)}
}
for(const b of ['00101110','10000011','10010101','11110011'])console.log(b,JSON.stringify(DL.hdlcctl({bits:b})));
for(let f=0;f<8;f++)for(let c=1;c<=7;c++){const sent=[...Array(c)].map((_,j)=>(f+j)%8);
 for(const m of ['ok','busy']){const o=DL.hdlcreply({first:f,count:c,mode:m});A(o.nr===(f+c)%8&&o.reply===(m==='ok'?'RR':'RNR')&&o.resend.length===0&&o.control.replace(/ /g,'')==='10'+(m==='ok'?'00':'10')+'0'+o.nr.toString(2).padStart(3,'0'),'reply '+f+c+m)}
 for(const bd of sent){const o=DL.hdlcreply({first:f,count:c,mode:'rej',bad:bd});A(o.nr===bd&&o.reply==='REJ'&&JSON.stringify(o.resend)===JSON.stringify(sent.slice(sent.indexOf(bd)))&&o.control.replace(/ /g,'')==='10010'+bd.toString(2).padStart(3,'0'),'rej');
  const s=DL.hdlcreply({first:f,count:c,mode:'srej',bad:bd});A(s.nr===bd&&s.reply==='SREJ'&&JSON.stringify(s.resend)===JSON.stringify([bd])&&s.control.replace(/ /g,'')==='10110'+bd.toString(2).padStart(3,'0'),'srej')}}
for(const p of [0,1,300,1500])for(const k of [0,1,3])for(const pr of [1,2])for(const f of [2,4]){if(k>p)continue;const o=DL.pppsize({payload:p,special:k,protocol:pr,fcs:f});A(o.total_bytes===3+pr+p+k+f+1&&o.overhead_bytes===o.total_bytes-p&&o.escape_bytes_added===k,'ppp')}
console.log(JSON.stringify(DL.pppsize({payload:300,special:3})));
for(const v of ['0xC021','c023','0xC223','0x8021','0x0021','0x003D','LCP','PAP','CHAP','IPCP','IP','multilink'])console.log(v,JSON.stringify(DL.pppproto({value:v})));
for(const au of ['none','pap','chap'])for(const ok of [true,false])console.log(au,ok,JSON.stringify(DL.pppphases({auth:au,ok}).phases.map(x=>x.phase+':'+x.protocol)),DL.pppphases({auth:au,ok}).never_reached);
// drills
const DR=r.ev('m3_DR');
for(let t=0;t<20000;t++){const p=DR.nr.gen();const last=p.sent[p.sent.length-1];
 const wantN={ok:'RR',busy:'RNR',rej:'REJ',srej:'SREJ'}[p.mode];const wantR=(p.mode==='ok'||p.mode==='busy')?(last+1)%8:p.bad;
 A(DR.nr.check(p,wantN,String(wantR)).ok,'nr drill '+JSON.stringify(p));A(!DR.nr.check(p,wantN,String((wantR+1)%8)).ok,'nr drill neg');
 const w=DR.nr.working(p);if(t<4)console.log(p.text.replace(/<[^>]*>/g,''),'=>',w.replace(/<[^>]*>/g,' '));
 for(const mode of ['decode','build']){const q=DR.ctl.gen(mode);const b=q.bits;
  if(q.type==='I'){A(b==='0'+q.ns.toString(2).padStart(3,'0')+q.pf+q.nr.toString(2).padStart(3,'0'),'ctl I');A(DR.ctl.checkDecode(q,{ns:q.ns,pf:q.pf,nr:q.nr}).ok,'dec I')}
  else if(q.type==='S'){A(b==='10'+{RR:'00',REJ:'01',RNR:'10',SREJ:'11'}[q.name]+q.pf+q.nr.toString(2).padStart(3,'0'),'ctl S');A(DR.ctl.checkDecode(q,{name:q.name,pf:q.pf,nr:q.nr}).ok,'dec S')}
  else A(b.slice(0,2)==='11'&&+b[4]===q.pf&&mode==='decode','ctl U');
  A(DR.ctl.checkBuild(q,b).ok,'build')}
 const pp=DR.ppp.gen();A(pp.fl+pp.es===pp.special&&pp.r.total_bytes===1+1+1+pp.protocol+pp.payload+pp.special+pp.fcs+1&&DR.ppp.check(pp,pp.special,pp.r.total_bytes).ok,'ppp drill');
 const pr=DR.proto.gen(-1);const row=r.ev('m3_PROTO')[pr.k];A(pr.o[pr.a]===(pr.kind==='n2v'?row[0]:row[1])&&new Set(pr.o).size===4,'proto drill');
}
console.log('fails',bad);
// steps
r.cap.filter(c=>c.kind==='steps').forEach(c=>{console.log('--',c.hook);c.o.forEach((s,i)=>{console.log(i,String(s.why||s.t||'').replace(/<[^>]*>/g,''))})});
