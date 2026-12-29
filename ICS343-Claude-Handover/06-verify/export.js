// Splits each Ch3 module into a blind packet (questions only) and a key file.
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..','04-source'),out=__dirname;
function load(n){
  const src=fs.readFileSync(root+'/ch3/head.js','utf8')+'\n'+fs.readFileSync(root+'/ch3/'+(n==='tail'?'tail.js':'parts/m'+n+'.js'),'utf8')+'\n;return {S,AFTER,WN3,DL,QB,LESSON};';
  const window={matchMedia:()=>({matches:false})};
  const esc=x=>String(x),plain=h=>String(h||'').replace(/<[^>]*>/g,' ');
  return new Function('window','document','matchMedia','esc','plain',src)(window,{},window.matchMedia,esc,plain);
}
const KEYF=['hints','a','why','whyNot','hint','model','points','answers','alt','note','flag','num','tol','st'];
const keysSeen={},partKeys={};
for(const n of ['1','2','3','4','5','tail']){
  const r=load(n),blind={module:n,checks:[],book:[]},key={module:n,checks:[],book:[]};
  r.S.forEach((s,i)=>{if(!s.q)return;
    blind.checks.push({id:'m'+n+'-c'+i,topic:s.t,q:s.q,options:s.o});
    key.checks.push({id:'m'+n+'-c'+i,a:s.a,why:s.why,whyNot:s.whyNot,hint:s.hint});});
  r.QB.forEach(q=>{Object.keys(q).forEach(k=>keysSeen[k]=1);
    const b={},k={id:q.id};
    for(const f in q){ if(KEYF.includes(f))k[f]=q[f]; else if(f==='parts'){
        b.parts=q.parts.map(p=>{Object.keys(p).forEach(x=>partKeys[x]=1);const c={};for(const x in p)if(!['a','ans','tol','why','hints'].includes(x))c[x]=p[x];return c});
        k.parts=q.parts;
      } else if(f==='items'){b.items_shuffled_alphabetically=[...q.items].map(x=>typeof x==='string'?x:JSON.stringify(x)).sort();k.items=q.items}
      else b[f]=q[f]; }
    blind.book.push(b);key.book.push(k);});
  fs.writeFileSync(out+'/blind-m'+n+'.json',JSON.stringify(blind,null,1));
  fs.writeFileSync(out+'/key-m'+n+'.json',JSON.stringify(key,null,1));
  console.log(n,'checks',blind.checks.length,'book',blind.book.length,'DL',Object.keys(r.DL).length,'hooks',Object.keys(r.AFTER).length);
}
console.log('QB fields',Object.keys(keysSeen).join(' '));console.log('part fields',Object.keys(partKeys).join(' '));
