const load=require('./load.js');
for(const n of ['1','3','5','tail']){const r=load(n);
 console.log('=====',n,'S',r.S.length,'DL',Object.keys(r.DL).join(','),'AFTER',Object.keys(r.AFTER).join(','));
 const kinds={};
 r.S.forEach((s,i)=>{const ks=Object.keys(s).join(',');console.log(i,ks, '|', s.t||'');});
}
