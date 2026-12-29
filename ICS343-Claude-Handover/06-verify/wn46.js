const fs=require('fs'),path=require('path');const root=path.join(__dirname,'..','04-source');const d=process.argv[2];
let src='';for(const f of ['content.js','widgets.js','widgets2.js','widgets3.js'])if(fs.existsSync(root+'/'+d+'/'+f))src+=fs.readFileSync(root+'/'+d+'/'+f,'utf8')+'\n';
const tpl=fs.readFileSync(root+'/courses/ics343/'+d+'/tutor.js','utf8');/* WIDGET_NOTE moved here from <d>.tpl.html (retired 2026-12-13) */const m=tpl.match(/WIDGET_NOTE\s*=\s*\{[\s\S]*?\n\};?/);
const w={matchMedia:()=>({matches:false})};
const r=new Function('window','document','matchMedia','esc','plain','store','title',src+';return {S,AFTER:typeof AFTER!=="undefined"?AFTER:{}};')(w,{},w.matchMedia,String,String,{get:(k,d)=>d,set(){}},x=>x);
let WN={};try{if(m)WN=new Function('return '+m[0].replace(/^WIDGET_NOTE\s*=\s*/,'').replace(/;$/,''))()}catch(e){console.log('WN parse fail',e.message)}
console.log('slides',r.S.length,'checks',r.S.filter(s=>s.q).length);
r.S.forEach((s,i)=>{if(s.after){const f=String(r.AFTER[s.after]||'');const kinds=['predict(','typeCheck(','stepPlayer('].filter(k=>f.includes(k)).join(' ');console.log((i+1)+' ['+s.after+'] '+(s.h||s.t)+' {'+kinds+'} :: '+(WN[s.after]||'').slice(0,220))}});
