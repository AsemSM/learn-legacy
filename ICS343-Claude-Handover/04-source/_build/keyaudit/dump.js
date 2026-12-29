const fs=require('fs'),vm=require('vm'),path=require('path');
const base=process.argv[2], out=process.argv[3];
const strip=s=>String(s==null?'':s).replace(/<br\s*\/?>/g,'\n').replace(/<\/?(p|li|pre|div)[^>]*>/g,'\n').replace(/<[^>]+>/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/\n\s*\n+/g,'\n').trim();
for(const ch of ['ch4','ch8','ch9','ch11','ch12','ch13','ch14','ch15','ch16']){
  const fn=()=>'';
  const handler={has:()=>true,get:(t,k)=>{if(k in t)return t[k];if(k===Symbol.unscopables)return undefined;return new Proxy(fn,{get:(a,b)=>b===Symbol.toPrimitive?()=>'':fn,apply:()=>''});}};
  const g={QB:[],S:[],console,Math,JSON,Object,Array,String,Number,RegExp,Date};
  const ctx=vm.createContext(g);
  let o='';
  for(const f of ['widgets.js','content.js','questions.js']){
    const p=path.join(base,ch,f); if(!fs.existsSync(p))continue;
    let src=fs.readFileSync(p,'utf8');
    try{vm.runInContext('with(__P){'+src+'\n;this.__L=typeof LESSON!=="undefined"?LESSON:this.__L;}',Object.assign(ctx,{__P:new Proxy(g,handler)}));}catch(e){o+='ERR '+f+' '+e.message+'\n';}
  }
  const L=ctx.S;
  const slides=L&&(L.slides||L.s||[]);
  // find checks: search recursively
  const checks=[];const seen=new Set();
  (function walk(x){if(!x||typeof x!=='object'||seen.has(x))return;seen.add(x);if(typeof x.id==='string'&&x.id.startsWith('check'))checks.push(x);for(const k in x)walk(x[k]);})(L);
  o+='##### '+ch+' CHECKS ('+checks.length+')\n';
  for(const c of checks){o+='\n['+c.id+'] '+strip(c.h)+'\nQ: '+strip(c.q)+'\n';(c.o||[]).forEach((x,i)=>o+='  '+i+') '+strip(x)+'\n');o+='ANS: '+JSON.stringify(c.a)+'\nWHY: '+strip(c.why)+'\n';if(c.whyNot)o+='WHYNOT: '+strip(JSON.stringify(c.whyNot))+'\n';
    for(const k of Object.keys(c))if(!['id','s','t','h','q','o','a','why','whyNot','hint','src'].includes(k))o+='  +'+k+': '+strip(typeof c[k]==='string'?c[k]:JSON.stringify(c[k])).slice(0,600)+'\n';}
  o+='\n##### '+ch+' QUESTIONS ('+ctx.QB.length+')\n';
  for(const q of ctx.QB){o+='\n['+q.id+'] '+q.kind+' src='+q.src+' ansFrom='+q.ansFrom+'\nQ: '+strip(q.prompt)+'\n';
    if(q.st)q.st.forEach((s,i)=>o+='  '+i+') '+strip(s.t)+' => '+s.a+' | '+strip(s.why)+'\n');
    if(q.o)q.o.forEach((x,i)=>o+='  '+i+') '+strip(x)+'\n');
    for(const k of Object.keys(q))if(!['id','from','sec','kind','form','src','ansFrom','prompt','st','o'].includes(k))o+='  +'+k+': '+strip(typeof q[k]==='string'?q[k]:JSON.stringify(q[k]))+'\n';}
  fs.writeFileSync(path.join(out,ch+'.txt'),o);
  console.log(ch,checks.length,ctx.QB.length,o.length);
}
