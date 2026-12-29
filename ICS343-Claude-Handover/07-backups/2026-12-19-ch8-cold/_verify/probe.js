const fs=require('fs');const TG=new Function(fs.readFileSync(__dirname+'/../../../../systems/test-graph/engine.js','utf8')+'\nreturn TGE;')();
const T={nodes:['TD','TS','SE','MH','H'],edges:[['TD','TS'],['TS','TD'],['TD','SE'],['TS','SE'],['TS','H'],['H','TS'],['H','SE'],['MH','SE'],['MH','H'],['H','MH']],init:['TD'],final:['SE']};
for(const c of ['NC','EC','EPC']){const tr=TG.tr(T,c);console.log(c,tr.length,tr.map(t=>t.label).join(' '));console.log(JSON.stringify(TG.minimumSize(T,c,{maxLen:12})));}
