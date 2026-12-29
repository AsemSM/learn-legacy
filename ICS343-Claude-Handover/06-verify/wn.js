const fs=require('fs'),path=require('path');const root=path.join(__dirname,'..','04-source');const n=process.argv[2];
const src=fs.readFileSync(root+'/ch3/head.js','utf8')+'\n'+fs.readFileSync(root+'/ch3/parts/m'+n+'.js','utf8')+'\n;return {S,AFTER,WN3};';
const w={matchMedia:()=>({matches:false})};const r=new Function('window','document','matchMedia','esc','plain',src)(w,{},w.matchMedia,String,String);
r.S.forEach((s,i)=>{if(s.after)console.log((i+1)+' ['+s.after+'] '+(s.h||s.t)+' :: '+(r.WN3[s.after]||'NO NOTE'))});
