const M=require('./load.js').load();
console.log('slides',M.S.length,'checks',M.S.filter(s=>s.q).length,'QB',M.QB.length,'DL',Object.keys(M.DL));
M.runHooks();
console.log('typeChecks',M.cap.type.length,'predicts',M.cap.pred.length,'steppers',M.cap.steps.length);
// hooks referenced by slides exist & WN3 exists
for(const s of M.S){if(s.after&&!M.AFTER[s.after])console.log('MISSING hook',s.after);if(s.after&&!M.WN3[s.after])console.log('MISSING WN3',s.after)}
for(const k of Object.keys(M.AFTER))if(!M.S.some(s=>s.after===k))console.log('unused hook',k);
// typeCheck acceptance
const tests={m4_backoff:{ok:['14','14 ms','14.0','14ms'],bad:['16','7','6','8','12']},
 m4_cfq:{ok:['8','8 ms','8.0'],bad:['4','0.25','16','0.008']},
 m4_d1:{ok:['2, 1','2,1','2 ms, 1 ms','2 1','pure 2, slotted 1','2.0, 1.0','2 and 1'],bad:['1, 2','2, 2','2000, 1000','1, 0.5','2']},
 m4_thq:{ok:['37','36.6','36.63','37 frames/s','36','36.631'],bad:['271','2000','0.037','38','35','135']},
 m4_slq:{ok:['271','270.7','270.67','270','271 frames/s'],bad:['37','368','272','269','0.271']},
 m4_d3:{ok:['1840, 3680','1839, 3679','1839.4, 3678.8','1,840, 3,680','1840 and 3680','1840,3680','1840 3680'],bad:['3680, 1840','1840','10000, 10000','1800, 3700','0.184, 0.368']},
 m4_d4:{ok:['5, 10, 15','5,10,15','5 10 15','a 5, b 10, c 15','5µs, 10µs, 15µs'],bad:['5, 15, 15','5, 10, 20','10, 5, 15','5,10']},
 m4_snake:{ok:['250','250 bits','250.0'],bad:['5','10','0.2','2500']},
 m4_mfq:{ok:['200','200 bits'],bad:['100','25','400']},
 m4_d5:{ok:['5120, 51200, 512000','5,120, 51,200, 512,000','5120 51200 512000','5120,51200,512000'],bad:['51.2, 5.12, 0.512','640, 6400, 64000','5120, 51200','5 120, 51 200, 512 000']}};
const defNorm=x=>String(x).toLowerCase().replace(/\s+/g,'');
for(const t of M.cap.type){const T=tests[t.hook];const norm=t.norm||defNorm;
  const acc=v=>t.answers.some(a=>norm(a)===norm(v));
  const hint=v=>{for(const h of t.hints||[]){if(new RegExp(h.match,'i').test(v))return h.msg}return null};
  console.log('\n',t.hook,JSON.stringify(t.answers),'| prompt:',plainT(t.prompt).slice(0,90));
  if(!T){console.log('  NO TESTS');continue}
  for(const v of T.ok){if(!acc(v))console.log('  REJECTS good:',JSON.stringify(v),'norm=',norm(v));if(hint(v)&&!acc(v))console.log('   hint',hint(v))}
  for(const v of T.bad){if(acc(v))console.log('  ACCEPTS bad:',JSON.stringify(v),'norm=',norm(v));else console.log('   bad',JSON.stringify(v),'-> hint:',hint(v))}
  // hints firing on a correct answer?
  for(const a of t.answers)if(hint(a))console.log('  HINT fires on correct answer',a,hint(a));
}
function plainT(h){return String(h).replace(/<[^>]*>/g,' ').replace(/\s+/g,' ')}
console.log('\nPREDICTS');for(const p of M.cap.pred)console.log(p.hook,'| a=',p.a,'|',plainT(p.q).slice(0,80),'=>',plainT(p.options[p.a]));
