const r=require('./cap.js')('1');const DL=r.DL;let bad=0;const A=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
// independent impls (regex-based, different approach)
const st=s=>s.replace(/11111/g,'111110');
const un=s=>{ if(/111111/.test(s)||/11111$/.test(s)) return null; return s.replace(/111110/g,'11111')};
const rb=n=>{let s='';for(let i=0;i<n;i++)s+=Math.random()<0.75?'1':'0';return s};
for(let t=0;t<20000;t++){const d=rb(1+Math.floor(Math.random()*40));const o=DL.bitstuff({bits:d});
 A(o.stuffed===st(d),'bitstuff '+d);A(o.added===o.stuffed.length-d.length&&o.stuffed_length===o.stuffed.length&&o.original_length===d.length,'bitstuff counts '+d);
 A(o.stuffed_positions.every(p=>o.stuffed[p-1]==='0'&&o.stuffed.slice(p-6,p-1)==='11111'),'positions '+d);
 const u=DL.bitunstuff({bits:o.stuffed});A(u.data===d&&u.removed===o.added&&JSON.stringify(u.removed_positions)===JSON.stringify(o.stuffed_positions),'unstuff roundtrip '+d);
 // unstuff on random
 let x;try{x=DL.bitunstuff({bits:d}).data}catch(e){x=null}
 A(x===un(d),'unstuff random '+d+' got '+x+' want '+un(d));
 const f=DL.bitframe({bits:d});A(f.frame==='01111110'+st(d)+'01111110'&&f.frame_length===f.frame.length&&f.added===o.added,'bitframe '+d);
 const g=DL.bitdeframe({wire:f.frame});A(g.data===d&&g.status==='frame ends at a flag'&&g.closing_flag_ends_at_bit===f.frame.length&&g.leftover==='','deframe '+d+JSON.stringify(g));
 // unstuffed wire: independent receiver
 const w='01111110'+d+'01111110'; const g2=DL.bitdeframe({wire:w});
 // independent: scan after first flag
 const dropped=new Set();let i=8,out='',ones=0,status='noend',end=null,keptSince0=0;
 while(i<w.length){const b=w[i];
   if(ones===5){ if(b==='0'){ones=0;dropped.add(i);i++;continue}
      if(w[i+1]==='0'){status='ok';/* remove five 1s, plus the 0 before them if that 0 was kept as data */ out=out.slice(0,out.length-5);if(w[i-6]==='0'&&!dropped.has(i-6)&&i-6>=8)out=out.slice(0,-1);end=i+2;break}
      status='abort';break}
   out+=b;ones=b==='1'?ones+1:0;i++}
 const want=status==='ok'?'frame ends at a flag':status==='abort'?'aborted: six 1s not followed by 0':'no closing flag';
 A(g2.status===want&&g2.data===out&&(status!=='ok'||(g2.closing_flag_ends_at_bit===end&&g2.leftover===w.slice(end))),'deframe raw '+d+' '+JSON.stringify(g2)+' want '+want+' '+out);
}
// bytes
const T=['D','E','F'];
for(let t=0;t<20000;t++){const n=1+Math.floor(Math.random()*14);const a=[];for(let i=0;i<n;i++)a.push(T[Math.floor(Math.random()*3)]);
 const want=a.map(c=>c==='D'?c:'E'+c).join('');const o=DL.bytestuff({data:a.join(' ')});
 A(o.stuffed.replace(/ /g,'')===want&&o.added===want.length-n&&o.stuffed_bytes===want.length&&o.original_bytes===n,'bytestuff '+a.join(''));
 const u=DL.byteunstuff({data:o.stuffed});A(u.data.replace(/ /g,'')===a.join('')&&u.removed===o.added&&u.data_bytes===n,'byteunstuff rt');
 // random unstuff
 let wantU='',ok=true;for(let i=0;i<n;i++){if(a[i]==='E'){if(i===n-1){ok=false;break}wantU+=a[++i]}else if(a[i]==='F'){ok=false;break}else wantU+=a[i]}
 let got;try{got=DL.byteunstuff({data:a.join('')}).data.replace(/ /g,'')}catch(e){got=null}
 A(got===(ok?wantU:null),'byteunstuff random '+a.join('')+' '+got);
}
console.log(JSON.stringify(DL.bytestuff({data:'A FLAG B ESC C'})),JSON.stringify(DL.bytestuff({data:'A ESC FLAG B'})),JSON.stringify(DL.byteunstuff({data:'A ESC ESC ESC FLAG B'})));
try{console.log(JSON.stringify(DL.bytestuff({data:'D E A D'})))}catch(e){console.log('err',e.message)}
try{console.log(JSON.stringify(DL.bytestuff({data:'DEAD BEEF'})))}catch(e){console.log('err',e.message)}
for(const b of [0,52,53,1060,1061,106]){const o=DL.atmcells({bytes:b});A(o.cells===Math.floor(b/53)&&o.leftover_bytes===b%53&&o.total_data_bytes===48*Math.floor(b/53),'atm '+b)}
for(let k=0;k<6;k++){const o=DL.hopframes({routers:k});A(o.links===k+1&&o.frames===k+1,'hop')}
console.log(JSON.stringify(DL.hopframes({routers:3})),JSON.stringify(DL.frameresend({message_bytes:8000,frame_bytes:1000})),JSON.stringify(DL.frameresend({message_bytes:8000,frame_bytes:3000})),JSON.stringify(DL.frameresend({message_bytes:100,frame_bytes:3000})));
// typeCheck values
console.log('unstuff A:',un('01111101111101001111100'), un('01111101111101001111100')==='01111111111100111110');
const A3='0001111111001111101000111111111110000111';
for(const k of ['once','skip0','six'])console.log(k,r.ev('m1_variant')(A3,k),r.ev('m1_variant')(A3,k).length);
// QB P3-2 hints vs variants
const hs=r.QB.find(q=>q.id==='P3-2').hints;const cands={orig:A3,once:r.ev('m1_variant')(A3,'once'),skip0:r.ev('m1_variant')(A3,'skip0'),six:r.ev('m1_variant')(A3,'six'),correct:st(A3)};
for(const k in cands){console.log(k,'->',hs.filter(h=>new RegExp(h.match,'i').test(cands[k])).map(h=>h.msg.slice(0,40)))}
// genBits sanity
const gb=r.ev('m1_genBits'),gy=r.ev('m1_genBytes');let mn=99,mx=0;for(let t=0;t<20000;t++){const d=gb();mn=Math.min(mn,d.length);mx=Math.max(mx,d.length);A(/^[01]+$/.test(d)&&/11111/.test(d),'genBits '+d);const y=gy();A(y.filter(c=>c!=='D').length>=1,'genBytes '+y.join(''))}
console.log('genBits len',mn,mx,'fails',bad);
// steps
r.cap.filter(c=>c.kind==='steps').forEach(c=>{console.log('--',c.hook);c.o.forEach((s,i)=>{let sh='';try{sh=typeof s.show==='function'?s.show():s.show||s.h||''}catch(e){sh='ERR '+e.message}console.log(i,JSON.stringify(Object.keys(s)),String(s.why||s.t||'').replace(/<[^>]*>/g,''),'| SHOW:',String(sh).replace(/<svg[\s\S]*?<\/svg>/g,'[svg]').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').slice(0,300))})});
