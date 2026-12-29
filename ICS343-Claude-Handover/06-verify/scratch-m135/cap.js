const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..','..','04-source');
function fake(){const f=function(){return p};const p=new Proxy(f,{get(t,k){if(k===Symbol.toPrimitive)return ()=>'';if(k==='forEach')return ()=>{};if(k==='map')return ()=>[];if(k==='length')return 0;if(k==='value')return '';if(k==='dataset')return {};if(k==='classList')return {add(){},remove(){},toggle(){},contains(){return false}};if(k==='style')return {};if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getElementById'||k==='closest')return ()=>p;if(k==='innerHTML'||k==='textContent')return '';return p},set(){return true}});return p}
module.exports=function(n){
  const cap=[];
  const src=fs.readFileSync(root+'/ch3/head.js','utf8')+'\n'+fs.readFileSync(root+'/ch3/'+(n==='tail'?'tail.js':'parts/m'+n+'.js'),'utf8')+'\n;return {S,AFTER,WN3,DL,QB,LESSON,ev:function(c){return eval(c)}};';
  const window={matchMedia:()=>({matches:false})};
  const document={getElementById:()=>fake(),querySelector:()=>fake(),createElement:()=>fake()};
  const esc=x=>String(x),plain=h=>String(h||'').replace(/<[^>]*>/g,' ');
  const typeCheck=(h,o)=>cap.push({kind:'typeCheck',hook:cur,o});
  const predict=(h,o)=>cap.push({kind:'predict',hook:cur,o});
  const stepPlayer=(h,steps)=>cap.push({kind:'steps',hook:cur,o:steps});
  let cur='';
  const r=new Function('window','document','matchMedia','esc','plain','typeCheck','predict','stepPlayer','lead','typeset','store',src)(window,document,window.matchMedia,esc,plain,typeCheck,predict,stepPlayer,(a,b,c)=>b+' '+c,()=>{},{get:(k,d)=>d,set(){}});
  r.errs=[];
  r.S.forEach((s,i)=>{if(s.after){cur=s.after+'@S'+i;try{r.AFTER[s.after](s)}catch(e){r.errs.push(cur+': '+e.message)}}});
  r.cap=cap;return r;
};
if(require.main===module){for(const n of ['1','3','5']){const r=module.exports(n);console.log('=== m'+n,'errs',r.errs);
 r.cap.forEach(c=>{if(c.kind==='steps'){console.log('STEPS',c.hook,Array.isArray(c.o)?c.o.length:typeof c.o);return}
  const o=c.o;console.log('\n'+c.kind.toUpperCase(),c.hook);console.log(' Q:',plain(o.prompt||o.q));if(o.options)console.log(' OPT:',o.options.map(plain),'a=',o.a);if(o.answers)console.log(' ANS:',o.answers,'norm:',o.norm?String(o.norm).slice(0,200):'default');console.log(' WHY:',plain(o.why));
  if(o.hints)o.hints.forEach(h=>console.log('  HINT',String(h.match).slice(0,160),'=>',plain(h.msg)));
  if(o.reveal)try{console.log(' REVEAL:',plain(typeof o.reveal==='function'?o.reveal():o.reveal).replace(/\s+/g,' ').slice(0,400))}catch(e){console.log(' REVEAL err',e.message)}
 })}}
function plain(h){return String(h||'').replace(/<[^>]*>/g,'')}
