// ch7 keys checked by the engines. Run: node keys.js  (prints PASS/FAIL, exits 1 on a failure)
const fs=require('fs'),path=require('path');
const SYS=path.join(__dirname,'../../../../systems');
const TG=new Function(fs.readFileSync(path.join(SYS,'test-graph/engine.js'),'utf8')+'\nreturn TGE;')();
const TL=require(path.join(SYS,'test-logic/_verify/load.js'));
let bad=0;const S=JSON.stringify;
function eq(n,g,w){const ok=S(g)===S(w);if(!ok)bad++;console.log((ok?'PASS ':'FAIL ')+n+(ok?'':'\n  got  '+S(g)+'\n  want '+S(w)))}
const srt=a=>a.map(x=>S(x)).sort();

/* 7.4 Q3: f1..f6 */
const CG={nodes:['f1','f2','f3','f4','f5','f6'],edges:[['f1','f2'],['f1','f3'],['f2','f3'],['f3','f4'],['f3','f5'],['f4','f6'],['f5','f6']],init:['f1'],final:['f2','f6']};
const T={t1:['f1','f3','f5','f6'],t2:['f1','f3','f4','f6'],t3:['f1','f2'],t4:['f1','f3','f4','f6'],t5:['f1','f2','f3','f4','f6']};
eq('Q3e prime paths (authors: 4)',srt(TG.primePaths(CG)),srt([['f1','f2','f3','f4','f6'],['f1','f2','f3','f5','f6'],['f1','f3','f4','f6'],['f1','f3','f5','f6']]));
const sets=s=>s.map(n=>T[n]);
['t1 t5','t1 t2 t3','t1 t3 t4'].forEach(k=>{const p=sets(k.split(' '));eq('Q3c NC '+k+' satisfies and minimal',[TG.satisfies(CG,p,'NC').ok,TG.minimal(CG,p,'NC').minimal],[true,true])});
eq('Q3d EC {t1,t5}',TG.satisfies(CG,sets(['t1','t5']),'EC').ok,true);
eq('Q3d EC {t1,t2,t3} fails',TG.satisfies(CG,sets(['t1','t2','t3']),'EC').ok,false);
eq('Q3e no test tours [f1,f2,f3,f5,f6]',Object.values(T).some(p=>TG.tours(p,['f1','f2','f3','f5','f6'])),false);
/* the fragment's twin: f1(-1,0) takes the missing path */
function f1(x,y){const p=['f1'];let b;if(x<y){p.push('f2');if(y%2!==0)return p;p.push('f3');b=2*y}else{p.push('f3');b=y}return p.concat(b>0?['f4','f6']:['f5','f6'])}
eq('Q3 twin reproduces t1..t5',Object.keys(T).map(k=>S(f1(...{t1:[0,0],t2:[1,1],t3:[0,1],t4:[3,2],t5:[3,4]}[k]))===S(T[k])),[true,true,true,true,true]);
eq('Q3-more f1(-1,0)',f1(-1,0),['f1','f2','f3','f5','f6']);

/* deck 7 s08 Example 2 */
const c2=TG.coupling({units:{A:{nodes:[1,2,3,4],edges:[[1,2],[2,3],[2,4],[3,4]],init:[1],final:[4],defs:{1:['x'],2:['x'],3:['x']}},
  B:{nodes:[10,11,12,13],edges:[[10,11],[10,12],[11,13],[12,13]],init:[10],final:[13],defs:{10:['y']},uses:{11:['y'],12:['y'],13:['y']}}},calls:[{caller:'A',node:4,callee:'B',actuals:['x'],formals:['y']}]});
eq('Example 2 last-defs {2,3}, first-uses {11,12}, 4 pairs',[c2.lastDefs.map(d=>d.node),c2.firstUses.map(d=>d.node),c2.pairs.length],[[2,3],[11,12],4]);

/* 7.4 Q4: trash and takeOut, run by the test-logic twin */
function run(x){const r=TL.trace.run(TL.twins.trash,{x:x}),L=r.lines;const m=L.includes(7)?7:5,n=L.includes(9)?9:11,b=L.includes(21)?21:23;return {ids:['m'+m,'n'+n+'-'+b,'e'+b],vars:[r.vars.m.value,r.vars.n.value],out:r.out[0]}}
const all=new Set();for(let x=-20;x<=20;x++)run(x).ids.forEach(i=>all.add(i));
eq('Q4 every x in -20..20: pair n9-23 never toured',all.has('n9-23'),false);
eq('Q4 every x in -20..20: the 7 other pairs are toured',[...all].sort(),['e21','e23','m5','m7','n11-21','n11-23','n9-21']);
const three=new Set();[0,4,6].forEach(x=>run(x).ids.forEach(i=>three.add(i)));
eq('Q4c x = 0, 4, 6 tour all 7 feasible pairs',three.size,7);
eq('Q4 (m, n) and output for 0, 4, 6',[0,4,6].map(x=>[run(x).vars,run(x).out]),[[[0,0],'o is: 0'],[[4,16],'o is: 200'],[[4,12],'o is: 192']]);

/* 7.4 Q1: Watch. changeTime as printed in the book (Figure 7.38: if (hour > 12) hour = 1), line numbers of the authors'
   numbered listing. The Time object is one variable ("instance"), as the authors treat it. */
const CT={nodes:[27,29,31,32,34,35,36,37,40,42,43,45,46,47,48,51],edges:[[27,29],[29,31],[29,40],[31,32],[32,34],[32,51],[34,35],[35,36],[36,37],[36,51],[37,51],[40,42],[40,51],[42,43],[43,45],[43,51],[45,46],[46,47],[47,48],[47,51],[48,51]],
  init:[27],final:[51],defs:{27:['button'],31:['inst'],34:['inst'],35:['inst'],37:['inst'],42:['inst'],45:['inst'],46:['inst'],48:['inst']},uses:{29:['button'],40:['button'],51:['inst']}};
const ldExit=TG.coupling({units:{D:{nodes:[82,83],edges:[[82,83]],init:[82],final:[83],defs:{},uses:{83:['w']}},C:CT},calls:[{caller:'D',node:82,callee:'C',actuals:[],formals:[],returns:{from:'inst',to:'w'}}]});
eq('Q1c changeTime last-defs of the instance (authors: 31, 35, 37, 42, 46, 48)',ldExit.lastDefs.map(d=>d.node),[31,35,37,42,46,48]);
const fuBtn=TG.coupling({units:{D:{nodes:[74,76,82],edges:[[74,76],[76,82]],init:[74],final:[82],defs:{74:['button']},uses:{}},C:CT},calls:[{caller:'D',node:82,callee:'C',actuals:['button'],formals:['button']}]});
eq('Q1c button: last-def 74, first-use 29',[fuBtn.lastDefs.map(d=>d.node),fuBtn.firstUses.map(d=>d.node)],[[74],[29]]);
/* a twin of changeTime: which line is the last def of the object on each press */
function press(t,btn){let last=null;if(btn==='UP'){t.m+=1;last=31;if(t.m>=60){t.m=0;t.h+=1;last=35;if(t.h>12){t.h=1;last=37}}}
  else if(btn==='DOWN'){t.m-=1;last=42;if(t.m<0){t.m=59;t.h-=1;last=46;if(t.h<=0){t.h=12;last=48}}}return last}
function lastDefs(btn,k){const t={h:0,m:0},seen=new Set();for(let i=0;i<k;i++)seen.add(press(t,btn));return [...seen].sort((a,b)=>a-b)}
eq('Q1d one UP from 0:00 tours 31',lastDefs('UP',1),[31]);
eq('Q1d one DOWN from 0:00 tours 48, not 42',lastDefs('DOWN',1),[48]);
eq('Q1d UP 780 times tours 31, 35, 37 (book code; 37 first at press 780)',[lastDefs('UP',780),lastDefs('UP',779)],[[31,35,37],[31,35]]);
eq('Q1d DOWN 61 times tours 42, 46, 48 (46 first at press 61)',[lastDefs('DOWN',61),lastDefs('DOWN',60)],[[42,46,48],[42,48]]);
eq('Q1d the authors\' UP/DOWN 1, 60, 1440 per mode tour all six last-defs',[...new Set([1,60,1440].flatMap(k=>lastDefs('UP',k).concat(lastDefs('DOWN',k))))].sort((a,b)=>a-b),[31,35,37,42,46,48]);
/* with the authors' numbered listing (if (hour >= 12) hour = 0), 37 needs 720 presses */
function press2(t){t.m+=1;let l=31;if(t.m>=60){t.m=0;t.h+=1;l=35;if(t.h>=12){t.h=0;l=37}}return l}
{const t={h:0,m:0};let first=0;for(let i=1;i<=1440&&!first;i++)if(press2(t)===37)first=i;eq('Q1d authors\' listing: line 37 first at press 720',first,720)}
console.log(bad?bad+' FAILED':'all passed');process.exit(bad?1:0);
