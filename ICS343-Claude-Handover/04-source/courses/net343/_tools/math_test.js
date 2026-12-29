/* Every formula of the course through systems/net-math/engine.js. node courses/net343/_tools/math_test.js [show]
   1. Nothing may be lost: the drawn formula, written back on one line, has the same characters as the source.
   2. Nothing may be wrong: every side that is only numbers is calculated, and where the source's two sides agree the drawn ones must agree too. */
'use strict';
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..','..','..'),MX=require(path.join(R,'systems/net-math/engine.js'));
const ent=t=>t.replace(/&nbsp;|&emsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
const mark=t=>ent(t.replace(/<sup>([^<]*)<\/sup>/g,'\u0001$1\u0002').replace(/<sub>([^<]*)<\/sub>/g,'\u0003$1\u0002').replace(/<br>/g,'\n'));
const key=t=>MX.norm(t).replace(/÷/g,'/').replace(/[\[\]()\s\u00a0^_\u0001-\u0003]/g,'').replace(/-/g,'−');
const val=t=>{let s=t.replace(/log_\[(\d+)\]\s*\(([^()]*)\)/g,(m,b,x)=>'(Math.log('+x+')/Math.log('+b+'))').replace(/√/g,'Math.sqrt').replace(/[\[]/g,'(').replace(/[\]]/g,')').replace(/\^/g,'**').replace(/(\d)[, \u00a0](?=\d{3})/g,'$1').replace(/×/g,'*').replace(/−/g,'-').replace(/½/g,'0.5').replace(/^ *[=≈] */,'').trim();
 if(!/^[-+*/(). \d]|Math/.test(s)||/[a-zA-Zλφ]/.test(s.replace(/Math\.(log|sqrt)/g,'')))return null;try{const v=Function('return '+s.replace(/(^|[(*\/+ ])-(\d+(?:\.\d+)?)\*\*/g,'$1-1*$2**'))();return Number.isFinite(v)?v:null}catch(e){return null}};
let n=0,bad=[],odd=[],out=[];
function take(parts,src,w){parts.forEach(x=>{if(typeof x==='string')return;n++;const l=x.m.map(g=>g.lin).join(' ');out.push(w+' | '+l);
 if(key(l)!==key(x.src))bad.push(w+' LOST '+x.src+' -> '+l);
 const v=x.m.map(g=>val(g.lin));for(let i=1;i<v.length;i++)if(v[i]!=null&&v[i-1]!=null&&!/^\s*[≥≤<>]/.test(x.m[i].lin)){const d=Math.abs(v[i]-v[i-1])/Math.max(1e-12,Math.abs(v[i]),Math.abs(v[i-1]));if(d>.06)odd.push(w+' '+x.m.map(g=>g.lin).join(' '))}})}
for(const c of ['ch7','ch8','ch3a','ch3b','ch3c','ch4','ch6','ch2','ch13','rev','eve'])for(const f of ['content','questions','bank']){
 const p=path.join(R,'courses/net343',c,f+'.js');if(!fs.existsSync(p))continue;const s=fs.readFileSync(p,'utf8'),w=c+'.'+f[0];
 for(const m of s.matchAll(/'((?:\\.|[^'\\\n])*)'|"((?:\\.|[^"\\\n])*)"|`([^`]*)`/g)){let t=(m[1]??m[2]??m[3]).replace(/\\n/g,'\n').replace(/\\(.)/g,'$1');if(!/[\/÷√=]|log/.test(t)||/^https?:|function|=>/.test(t))continue;
  const pre=s.slice(Math.max(0,m.index-16),m.index);
  if(/(?:_f|_fi|_pr|[^\w]f_|_disp|_v|[^\w]v_|'pred',)\($|'pred',\s*$/.test(pre)&&!/<(?!\/?(?:sub|sup|br))/.test(t)){const r=MX.whole(mark(t));if(r){take(r,t,w+'!');continue}}
  t.split(/<(?!\/?(?:sub|sup)>)[^>]*>|\|/).forEach(x=>{const r=MX.scan(mark(x).replace(/\n/g,' '));if(r)take(r,x,w)})}}
if(process.argv[2]==='show')console.log([...new Set(out)].join('\n'));
console.log(n,'formulas,',new Set(out).size,'different; lost',bad.length,'; sides that differ',odd.length);
bad.slice(0,15).forEach(x=>console.log(x));[...new Set(odd)].slice(0,40).forEach(x=>console.log('differ',x));
