const M=require('./load.js').load();const txt=h=>String(h).replace(/<br>/g,' | ').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim();
const seen={};for(let i=0;i<4000;i++){for(const [n,D] of [['A',M.m4_DA],['C',M.m4_DC]]){const p=D.gen(),k=n+p.t+(p.mode||'')+(p.d?'d':'')+(p.r?(p.r.collide?'c':'n'):'');seen[k]=seen[k]||0;if(seen[k]++<2)console.log('['+k+']',txt(p.text),'\n    =>',txt(D.working(p)))}}
// specific: max, pure, 10 Mbps, 1000 bits
let n=0;while(n<1){const p=M.m4_DA.gen();if(p.t==='max'&&p.bits===1000&&p.R[0]===1e7){console.log('SLIDE-D3 CASE',p.mode,txt(M.m4_DA.working(p)));n++}}
// thru for the slide case 200 bits 200 kbps G=.5 pure
n=0;while(n<1){const p=M.m4_DA.gen();if(p.t==='thru'&&p.bits===200&&p.G===0.5&&p.mode==='pure'){console.log('SLIDE-18 CASE',txt(p.text),'=>',txt(M.m4_DA.working(p)),'| accepts 92?',M.m4_DA.check(p,{g:'0.5',s:'0.184',n:'92'}).ok,'accepts 184?',M.m4_DA.check(p,{g:'0.5',s:'0.184',n:'184'}).ok);n++}}
console.log(JSON.stringify(M.DL.aloha({mode:'pure',frame_bits:200,rate_bps:2e5,frames_per_s:500})));
