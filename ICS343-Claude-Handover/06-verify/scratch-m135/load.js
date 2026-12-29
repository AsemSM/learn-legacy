const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..','..','04-source');
module.exports=function load(n){
  const src=fs.readFileSync(root+'/ch3/head.js','utf8')+'\n'+fs.readFileSync(root+'/ch3/'+(n==='tail'?'tail.js':'parts/m'+n+'.js'),'utf8')+'\n;return {S,AFTER,WN3,DL,QB,LESSON};';
  const window={matchMedia:()=>({matches:false})};
  const esc=x=>String(x),plain=h=>String(h||'').replace(/<[^>]*>/g,' ');
  return new Function('window','document','matchMedia','esc','plain',src)(window,{},window.matchMedia,esc,plain);
};
