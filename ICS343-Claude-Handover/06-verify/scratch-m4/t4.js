const M=require('./load.js').load();
for(const mode of ['pure','slot'])for(const G of [0.25,0.5,1,2,3]){let ok=0,T=400000;const fr=M.m4_alohaSim(mode,G,T);ok=fr.filter(f=>f.ok).length;const k=mode==='pure'?2:1;console.log(mode,G,'sim',(ok/T).toFixed(4),'formula',(G*Math.exp(-k*G)).toFixed(4),'offered/T',(fr.length/T).toFixed(3))}
// figures
for(const kind of ['pure','slot']){const svg=M.m4_alohaFig(kind,true);console.log(kind,'OK labels',(svg.match(/>OK</g)||[]).length,'bad rects',(svg.match(/bad-soft/g)||[]).length)}
// tables
const f=(G,k)=>G*Math.exp(-k*G);
for(const [fps,G] of [[1000,1],[500,.5],[250,.25]])console.log(fps,G,'pure',f(G,2).toFixed(4),(f(G,2)*1000).toFixed(1),'slotted',f(G,1).toFixed(4),(f(G,1)*1000).toFixed(1));
console.log('G=2 pure',f(2,2),'slot',f(2,1));
// m4_num
for(const s of ['1,840','1840','1.84e3','1.84 x 10^3','½','1/2','0.5 ms','.5','2 ms','−3','51 200','5,12','12.5 bytes','abc','', '1 840'])console.log(JSON.stringify(s),M.m4_num(s));
// stSvg abort demo numbers
const c=M.m4_cdCalc(15,60,10);console.log(c,'with CD clears at',Math.max(c.aHear+15,c.bHear+15),'without',Math.max(60+15,10+60+15));
console.log(M.m4_cdCalc(25.6,51.2,25.5),M.m4_cdCalc(3,5,2.5),M.m4_cdCalc(50,120,0),M.m4_cdCalc(25,40,30));
// S slides list
M.S.forEach((s,i)=>console.log(i,s.t,'|',s.h||s.q.slice(0,50),s.after?'['+s.after+']':''));
console.log(M.QB.map(q=>q.id+':'+q.kind).join(' '));
