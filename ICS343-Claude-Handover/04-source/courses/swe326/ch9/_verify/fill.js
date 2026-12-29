// Pre-render the problem sets' activity graphs with the chapter's SVG kit and write them into the booklet files,
// between markers /*svg:NAME*/"..."/*end*/ (NAME: A, B, C, ATM). Also writes _verify/shots/graphs.html to look at them.
// Run: node courses/swe326/ch9/_verify/fill.js
const fs=require('fs'),path=require('path'),vm=require('vm');
const ctx={S:[],console};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname,'../content.js'),'utf8'),ctx);
const {A,B,C}=require('./graphs.js');
const draw=(g,t)=>{ctx.__o={N:g.N,E:g.E,finals:g.final,ends:g.ends,vb:g.vb,max:g.max||460,title:t};return vm.runInContext('ch9_svg(__o)',ctx)};
const SVG={A:draw(A,'Activity graph for Get Balance, nodes numbered 1 to 15'),B:draw(B,'Activity graph for Transfer Funds, nodes numbered 1 to 17'),
  C:draw(C,'Activity graph for Borrow Book, nodes numbered 1 to 16'),ATM:vm.runInContext("ch9_svg({max:680})",ctx)};
const dir=path.join(__dirname,'../../booklets');let n=0;
for(const set of ['ex-7-6-1','ex-7-6-atm','ex-7-6-draw'])for(const f of ['booklet.js','questions.js']){const p=path.join(dir,set,f);if(!fs.existsSync(p))continue;
  let s=fs.readFileSync(p,'utf8');const s2=s.replace(/\/\*svg:(\w+)\*\/"(?:[^"\\]|\\.)*"\/\*end\*\//g,(m,k)=>{n++;return '/*svg:'+k+'*/'+JSON.stringify(SVG[k])+'/*end*/'});
  if(s2!==s)fs.writeFileSync(p,s2)}
fs.mkdirSync(path.join(__dirname,'shots'),{recursive:true});
const css=fs.readFileSync(path.join(__dirname,'../widgets.js'),'utf8').match(/'(svg\.ch9-ag\.ch9-ag text\.lb[^']*)'/)[1];
fs.writeFileSync(path.join(__dirname,'shots','graphs.html'),'<style>:root{--fk-ink:#1d2127;--fk-ink2:#5c6470;--fk-hair:#c7ccd4;--fk-paper:#fff;--fk-a:#2f6fb0;--fk-b:#9c6a06;--fk-hit:#c0391f;--fk-a-fill:#e8f0fa}body{font-family:sans-serif;display:flex;gap:20px;align-items:flex-start}'+css+'</style>'+['A','B','C'].map(k=>'<div style="width:460px">'+SVG[k]+'</div>').join(''));
console.log('filled',n,'markers; sizes',Object.keys(SVG).map(k=>k+' '+SVG[k].length).join(', '));
