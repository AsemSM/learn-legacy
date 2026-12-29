const fs=require('fs'),vm=require('vm'),path=require('path');
const base=path.resolve(__dirname,'..');
const chs=['ch4','ch8','ch9','ch11','ch12','ch13','ch14','ch15','ch16'];
const strip=h=>String(h||'').replace(/<pre[^>]*>/g,'\n```\n').replace(/<\/pre>/g,'\n```\n').replace(/<br\s*\/?>/g,'\n').replace(/<\/(p|li|tr|div|h\d)>/g,'\n').replace(/<td[^>]*>/g,' | ').replace(/<[^>]+>/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ').replace(/\n{3,}/g,'\n\n').trim();
let out='';
for(const c of chs){
  const ctx={S:[],console,AFTER:{},document:{getElementById:()=>null,querySelector:()=>null,querySelectorAll:()=>[],createElement:()=>({style:{},appendChild(){},setAttribute(){},classList:{add(){}}}),addEventListener(){},head:{appendChild(){}},body:{appendChild(){}}},window:{}};
  ctx.window=ctx;
  vm.createContext(ctx);
  for(const f of ['widgets.js','content.js','tutor.js']){
    try{vm.runInContext(fs.readFileSync(path.join(base,c,f),'utf8'),ctx,{filename:c+'/'+f});}catch(e){out+=`\n[load error ${c}/${f}: ${e.message}]\n`;}
  }
  out+=`\n\n######## ${c}: ${ctx.LESSON&&ctx.LESSON.name}\n`;
  if(ctx.LESSON&&ctx.LESSON.keyPoints) out+='KEYPOINTS:\n'+ctx.LESSON.keyPoints.map(k=>'- '+strip(k)).join('\n')+'\n';
  const WN=ctx.WIDGET_NOTE||{};
  for(const s of ctx.S){
    if(s.q||String(s.id).startsWith('check')) continue;
    out+=`\n=== [${c}/${s.id}] ${strip(s.t)} :: ${strip(s.h)}\n`;
    for(const k of ['idea','b','ex','key','remember','rem','note','cap','caption']) if(s[k]) out+=`${k.toUpperCase()}: ${strip(s[k])}\n`;
    if(s.steps) s.steps.forEach((st,i)=>out+=`STEP${i+1}: ${strip(st.show)} -- ${strip(st.why)}\n`);
    const hooks=[].concat(s.after||[]);
    hooks.forEach(h=>{if(WN[h]) out+=`FIG(${h}): ${WN[h]}\n`;});
    const extra=Object.keys(s).filter(k=>!['id','s','t','h','idea','b','ex','key','steps','after','hero','finish'].includes(k));
    if(extra.length) out+=`(other keys: ${extra.join(',')})\n`;
  }
}
fs.writeFileSync(path.join(__dirname,'teaching-dump.txt'),out);
console.log(out.length);
