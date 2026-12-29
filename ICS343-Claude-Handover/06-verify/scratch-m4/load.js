const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..','..','04-source','ch3');
exports.load=function(){
  const src=fs.readFileSync(root+'/head.js','utf8')+'\n'+fs.readFileSync(root+'/parts/m4.js','utf8')+
   '\n;return {S,AFTER,WN3,DL,QB,LESSON,CH3_SCOPE,m4_DA,m4_DC,m4_cdCalc,m4_alohaSim,m4_raceOne,m4_num,m4_nn,m4_S,m4_fmt,m4_c,m4_PF,m4_SF,m4_alohaFig,m4_stSvg};';
  const window={matchMedia:()=>({matches:false})};
  const esc=x=>String(x),plain=h=>String(h||'').replace(/<[^>]*>/g,' ');
  const cap={type:[],pred:[],steps:[]};
  const mk=()=>{const f=function(){return p};const p=new Proxy(f,{get(t,k){if(k===Symbol.toPrimitive)return ()=>'0';if(k==='value')return '1';if(k==='length')return 0;if(k==='forEach')return ()=>{};if(k==='dataset')return {};return p},set(){return true}});return p};
  let cur='';
  const document={getElementById:(id)=>mk()};
  const typeCheck=(h,o)=>cap.type.push(Object.assign({hook:cur},o));
  const predict=(h,o)=>cap.pred.push(Object.assign({hook:cur},o));
  const stepPlayer=(h,s)=>cap.steps.push({hook:cur,steps:s});
  const r=new Function('window','document','matchMedia','esc','plain','typeCheck','predict','stepPlayer',src)(window,document,window.matchMedia,esc,plain,typeCheck,predict,stepPlayer);
  r.cap=cap;
  r.runHooks=function(){for(const k of Object.keys(r.AFTER)){if(!k.startsWith('m4_'))continue;cur=k;const s=r.S.find(x=>x.after===k);try{r.AFTER[k](s)}catch(e){console.log('hook err',k,e.message)}}};
  return r;
};
