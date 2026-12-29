const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..','..','04-source');
module.exports=function(){
  const src=fs.readFileSync(root+'/ch3/head.js','utf8')+'\n'+fs.readFileSync(root+'/ch3/parts/m2.js','utf8')+'\n;return {S,AFTER,WN3,DL,QB,LESSON,m2_GEN,m2_div,m2_hamEnc,m2_hamChk,m2_codeInfo,m2_wrapLines,m2_p2dBuild,m2_parsePoly,m2_polyStr,m2_norm,m2_num,m2_T33,m2_divPre,m2_stepWhy,m2_hamR,m2_C32,m2_P2D,m2_hamSend,m2_hamRecv,m2_p2dSteps};';
  const window={matchMedia:()=>({matches:false})};
  const esc=x=>String(x),plain=h=>String(h||'').replace(/<[^>]*>/g,' ');
  const document={getElementById:()=>({}),createElement:()=>({}),head:{appendChild(){}}};
  return new Function('window','document','matchMedia','esc','plain',src)(window,document,window.matchMedia,esc,plain);
};
