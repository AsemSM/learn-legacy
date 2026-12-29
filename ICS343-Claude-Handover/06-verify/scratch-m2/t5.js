const fs=require('fs');const M=require('./load.js')();
const q=fs.readFileSync(__dirname+'/../../04-source/design/qbank.js','utf8').split('\n');
const code=q.filter(l=>/^ function (normv|numOf|partOk)\(/.test(l)||/^  if\(mode===|^  return v\.toLowerCase|^  if\(p\.sel\)return \+v|^  if\('num' in p\)\{var x=numOf|^  var n=normv\(v,p\.norm\);return/.test(l)).join('\n');
const partOk=new Function(code+';return partOk')();
for(const it of M.QB){if(!it.parts)continue;it.parts.forEach((p,i)=>{const key=p.sel?String(p.a):('num' in p?String(p.num):p.ans[0]);if(!partOk(p,key))console.log('KEY NOT SELF-ACCEPTED',it.id,i)})}
const P=id=>M.QB.find(x=>x.id===id).parts;
const tries=[['Q3-15',1,'0.969'],['Q3-15',1,'0.97'],['Q3-15',1,'31/32'],['Q3-15',1,'96.875%'],['Q3-15',1,'1-(1/2)^5'],['Q3-15',0,'1-(1/2)^6'],['Q3-15',0,'100%'],['Q3-15',2,'0.984'],['Q3-15',2,'0.98'],['Q3-15',2,'63/64'],['P3-8',2,'0.992'],['P3-8',2,'0.99'],['P3-8',2,'0.996'],['P3-8',3,'0.996'],['P3-8',3,'0.992'],['P3-8',3,'255/256'],['P3-3',3,'200 000'],['P3-3',3,'200,000'],['P3-3',3,'200000 bits'],['P3-3',3,'2e5'],['P3-3',3,'200 kbits'],['P3-3',2,'200 000'],['P3-10',1,'101'],['P3-10',1,'0101'],['P3-4',2,'1100'],['P3-9',0,'0'],['P3-9',0,'1'],['Q3-12',2,'4 bits']];
for(const [id,i,v] of tries)console.log(id,'part',i,JSON.stringify(v),'->',partOk(P(id)[i],v));
