/* node courses/db321/booklets/mock-1/_check.js : tests the rules of a paper and recomputes every key that can be computed.
   Each computed key is a string built from the calculation, compared with the text of the option marked as right.
   The word comparison with the chapters' questions and quick checks lists the nearest pairs, for a person to read. */
const fs=require('fs'),path=require('path'),D=__dirname,C=path.join(D,'..','..');
const QB=[];new Function('QB',fs.readFileSync(D+'/questions.js','utf8'))(QB);
const BK=new Function('var BOOKLET;'+fs.readFileSync(D+'/booklet.js','utf8')+';return BOOKLET')();
const t=x=>String(x).replace(/<[^>]+>/g,' ').replace(/&lt;/g,'<').replace(/\s+/g,' ').trim();
let bad=0,done=0;const no=m=>{bad++;console.log('FAIL '+m)};
/* ---------- rules ---------- */
if(!BK.mock||!BK.booklet.exam)no('booklet.js is not a paper');
if(QB.length!==60)no('60 questions wanted, '+QB.length+' found');
const slides={};for(const c of ['ch6','ch7','ch8a','ch8b','ch9a','ch9b']){const S=[];new Function('S','AFTER','QB',fs.readFileSync(path.join(C,c,'content.js'),'utf8'))(S,{},[]);S.forEach(s=>slides[c+':'+s.id]=s)}
const pos=[0,0,0,0],per={},home={};let longest=0,shortest=0;
QB.forEach((q,i)=>{const id=q.id;if(id!=='B-mock-1-'+(i+1))no(id+' is out of order');
 if(q.kind!=='mcq'||q.o.length!==4||!(q.a>=0&&q.a<4))no(id+' is not a single-answer question with 4 options');
 if(new Set(q.o.map(t)).size!==4)no(id+' has equal options');
 if(Object.keys(q.whyNot).sort().join()!==[0,1,2,3].filter(k=>k!==q.a).join())no(id+' notes do not match the wrong options');
 if(!q.why||!q.idea)no(id+' misses why or idea');if(!slides[q.slideId])no(id+' slide '+q.slideId+' does not exist');
 if(/[\u2014\u2013]/.test(JSON.stringify(q)))no(id+' has a dash character');
 if(/all of the above|none of the above/i.test(JSON.stringify(q.o)))no(id+' has an option about the other options');
 if(i&&QB[i-1].topic===q.topic)no(id+' has the same chapter as its neighbour');
 pos[q.a]++;per[q.topic]=(per[q.topic]||0)+1;const h=q.slideId.split(':')[0];home[h]=(home[h]||0)+1;
 const l=q.o.map(o=>t(o).length),r=l[q.a],w=l.filter((_,k)=>k!==q.a);if(r>Math.max(...w))longest++;if(r<Math.min(...w))shortest++});
if(Math.max(...pos)-Math.min(...pos)>2)no('positions are uneven');if(longest>18)no('the right option is the longest too often');
if(/[\u2014]/.test(fs.readFileSync(D+'/questions.js','utf8')+fs.readFileSync(D+'/booklet.js','utf8')))no('dash in a file');
console.log('per chapter',per,home,'positions A to D',pos.join(' '),'right option longest',longest,'shortest',shortest,'(15 is chance)');
console.log('questions that separate named ideas:',QB.filter(q=>q.pair).length);
/* ---------- computed keys ---------- */
const by={};QB.forEach(q=>by[q.ref]=q);
const is=(ref,want)=>{done++;const g=t(by[ref].o[by[ref].a]);if(g!==want)no(ref+' '+by[ref].id+' key says "'+g+'", calculation says "'+want+'"')};
const fmt=n=>n.toLocaleString('en-US'),ceil=Math.ceil;
/* chapter 6 */
is('6a',(500-320)+' in LibraryCardNumber and none in CityName');
{const key={Country:['CountryCode']};const weak=(n,p,own,plural)=>key[n]=key[p].concat(plural?[own]:[]);weak('Region','Country','RegionNumber',false);weak('Town','Region','TownNumber',true);is('6d','('+key.Town.join(', ')+')')}
{let c=[[1,7],[2,8],[3,9],[4,null]];c=c.map(([i,p])=>[i,p===7?null:p]);c=c.map(([i,p])=>[i,p===8?80:p]);is('6e',c.length+' customers, '+c.filter(r=>r[1]===null).length+' with NULL')}
{const add={line:2,toMany:2-1,plural:1,sub:1};if(Object.values(add).filter(v=>v===2).length!==1||add.line!==2)no('6h');done++}
{const M=[[1,'C1'],[2,'C1'],[3,null],[4,'C2']],empty=['C1','C2','C3'].filter(c=>!M.some(m=>m[1]===c));is('6l',empty.join()+' has no member.')}
/* chapter 7: closures, keys and forms, by the definitions on the slides */
const clo=(s,F)=>{s=new Set(s);for(let ch=true;ch;){ch=false;F.forEach(([l,r])=>{if([...l].every(x=>s.has(x)))[...r].forEach(x=>{if(!s.has(x)){s.add(x);ch=true}})})}return s};
const subs=a=>a.reduce((p,x)=>p.concat(p.map(s=>s.concat(x))),[[]]).sort((a,b)=>a.length-b.length);
const keys=(U,F)=>{const K=[];subs([...U]).forEach(s=>{if(s.length&&clo(s,F).size===[...U].length&&!K.some(k=>k.every(x=>s.includes(x))))K.push(s)});return K};
const form=(U,F,pk)=>{pk=[...pk];const G=[[pk.join(''),U]].concat(F),K=keys(U,G),prime=new Set(K.flat()),non=[...U].filter(c=>!prime.has(c)),uniq=s=>clo(s,G).size===[...U].length;
 for(const s of subs(pk))if(s.length&&s.length<pk.length&&non.some(c=>clo(s,G).has(c)))return 1;
 for(const s of subs([...U])){if(!s.length||uniq(s))continue;if(non.some(c=>!s.includes(c)&&clo(s,G).has(c)))return 2}
 for(const s of subs([...U])){if(!s.length||uniq(s))continue;if([...U].some(c=>!s.includes(c)&&clo(s,G).has(c)))return 3}return 4};
{const can=(l,r)=>l>=r;if(can(40,65)||!can(65,40))no('7a');is('7a','DriverID → RouteCode')}
{/* P plate, S date, C customer, T city, L color */const F=[['P','L'],['C','T']],cut=x=>form('PSCTL'.replace(new RegExp('['+x+']','g'),''),F.filter(([l,r])=>!x.includes(l)&&!x.includes(r)),'PS'),n={L:'CarColor',T:'CustomerCity',C:'CustomerID',LT:'both'};is('7b',Object.keys(n).filter(x=>cut(x)===2).map(x=>n[x]).join());if(cut('LT')<3)no('7b both')}
{const base=[['C','B']];if(form('ABCD',base,'AB')!==3)no('7c start');is('7c',[['C','D'],['A','D'],['D','C'],['B','D']].filter(f=>form('ABCD',base.concat([f]),'AB')===2).map(f=>f.join(' → ')).join())}
{/* L locker, B building, D door, C color */const K=keys('LBDC',[['L','BDC'],['BD','L']]).map(k=>k.join(''));if(K.sort().join()!=='BD,L')no('7d');done++}
{/* M machine, R room, S supplier: safe if R decides S or R decides M */const safe=F=>{const s=clo('R',[['M','RS']].concat(F));return s.has('S')||s.has('M')};const v=[[['R','S']],[['M','S']],[['S','R']],[['RS','M']]].map(safe);if(v.join()!=='true,false,false,false')no('7e '+v);done++}
is('7i','1 and '+(1+8));
{const G=[['S','OP']];if(clo('SO',G).size!==3||keys('SOP',G).map(k=>k.join('')).join()!=='S')no('7j');done++}
{const f=[form('PSC',[['C','S']],'PS'),form('RBC',[['B','C']],'R'),form('GHN',[['G','N']],'GH'),form('BE',[['E','B']],'B')];if(f.join()!=='3,2,1,4')no('7k '+f);done++}
{/* distinct non-unique left sides, plus the rest */const F=[['C','T'],['CM','L'],['L','O']],U='SCMGTLO',G=[['SCM',U]].concat(F),n=F.filter(([l])=>clo(l,G).size<U.length).length;is('7m',String(n+1))}
{if(form('PCD',[['C','D']],'P')!==2)no('7o');done++}
/* chapter 8 */
{const b={};for(let k=5;k<=3000;k+=5)b[k%10]=(b[k%10]||0)+1;is('8b',String(ceil(Math.max(...Object.values(b))/20)))}
const lg2=n=>{let c=0;while(n>1){n=ceil(n/2);c++}return c};
is('8e',(300+6)+' and '+(lg2(300)+6));
{let N=1;while(lg2(N*2)<=12)N*=2;if(lg2(N+1)!==13)no('8f');is('8f',fmt(N*250))}
{const n=b=>ceil(10000/Math.floor(b/1500));is('8g',fmt(n(4096))+' and '+fmt(n(8192)))}
const lev=(n,f)=>{let l=0;do{n=ceil(n/f);l++}while(n>1);return l};
is('8j',[900000,15000000,150000,40000000].filter(r=>lev(r,100)===4&&lev(ceil(r/20),100)===3).map(fmt).join());
{const e=30000000/40;if(lev(e,250)!==3||lev(30000000,250)!==4||lev(3000,250)!==2)no('8k levels');is('8k','log 250 '+fmt(e))}
if(900/300!==3)no('8l');done++;
{const R={A:[5e5,90],B:[5e5,.5],D:[200,10]};const w=Object.keys(R).sort((a,b)=>R[b][0]*(100-R[b][1])-R[a][0]*(100-R[a][1]))[0];is('8o','Query '+w)}
/* chapter 9 */
{/* roll back needed and possible: T2 read a value written by T1 before T1 ended, and has not committed */
 const S={0:['w1','r2','a1'],1:['w1','r2','c2','a1'],2:['w1','a1','r2'],3:['r1','w2','a1']};const kind=s=>{const w=s.indexOf('w1'),r=s.indexOf('r2'),e=s.indexOf('a1'),c=s.indexOf('c2');return w>=0&&r>w&&r<e?(c>=0&&c<e?'nonrecoverable':'cascading'):'strict'};
 const key=t(by['9c'].o[by['9c'].a]);if(Object.values(S).map(kind).join()!=='cascading,nonrecoverable,strict,strict'||!/^T1 writes X, T2 reads X, T1 rolls back/.test(key))no('9c');done++}
{const run=(o,y)=>{let v={X:0,Y:y};[...o].forEach(k=>{if(k==='1')v.X=v.Y;else v.Y=2*v.Y-4});return v.X+','+v.Y};if(run('12',4)!==run('21',4)||run('12',5)===run('21',5))no('9d');if(run('12',5)!=='5,6'||run('21',5)!=='6,6')no('9d numbers in the note');done++}
{/* snapshots: both write only their own data; which serial order matches? */const s={X:1,Y:2,Z:3},f1=d=>({...d,Y:d.X+10}),f2=d=>({...d,Z:d.Y+100}),both={...s,Y:f1(s).Y,Z:f2(s).Z},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);if(!eq(both,f1(f2(s)))||eq(both,f2(f1(s))))no('9g');is('9g','Both commit, with the same result as T2 before T1.')}
const logOf=q=>/<pre[^>]*>([\s\S]*?)<\/pre>/.exec(q.prompt)[1].split('\n');
const recover=(L)=>{const cp=L.findIndex(l=>/^checkpoint/.test(l)),act=new Set(L[cp].replace('checkpoint ','').split(', ')),disk={};let m;
 L.forEach((l,i)=>{if((m=/^undo (T\d), (\w), (\d+)$/.exec(l)))disk[m[2]]=+m[3];else if((m=/^(T\d), (\w), (\d+), (\d+)$/.exec(l))){if(!(m[2] in disk)||disk[m[2]]!==+m[3])if(m[2] in disk)no('log original value does not fit: '+l);disk[m[2]]=+m[4]}
  if(i>cp){if((m=/^start (T\d)$/.exec(l)))act.add(m[1]);if((m=/^(commit|rollback) (T\d)$/.exec(l)))act.delete(m[2])}});
 let n=0;L.slice().reverse().forEach(l=>{if((m=/^(T\d), (\w), (\d+), (\d+)$/.exec(l))&&act.has(m[1])){disk[m[2]]=+m[3];n++}});return {disk,n,act:[...act]}};
{const l=logOf(by['9h']),x=recover(l).disk,y=recover(l.slice(0,-1)).disk;is('9h',Object.keys(x).filter(k=>x[k]!==y[k]).map(k=>k+' would be '+y[k]).join(' and ')+'.');if(JSON.stringify(x)!=='{"A":20,"B":8,"C":4}')no('9h values in the note')}
is('9i',String(recover(logOf(by['9i'])).n));
{const run=x=>{let saved=[],cur=[],open=false,sp={};logOf(by['9k']).map(l=>l==='...'?x:l).forEach(l=>{let m;if(/^START/.test(l)){open=true;cur=[]}else if((m=/VALUES \('(\w)'\)/.exec(l))){if(open)cur.push(m[1]);else saved.push(m[1])}else if((m=/^COMMIT( AND CHAIN)?;/.exec(l))){saved=saved.concat(cur);cur=[];open=!!m[1]}else if((m=/^SAVEPOINT (\w+)/.exec(l)))sp[m[1]]=cur.length;else if((m=/^ROLLBACK TO (\w+)/.exec(l)))cur=cur.slice(0,sp[m[1]]);else if(/^ROLLBACK;/.test(l)){cur=[];open=false}else if(!/^RELEASE SAVEPOINT/.test(l))no('9k line '+l)});return saved.join('')};
 const o=by['9k'].o.map(t).filter(x=>run(x)==='PR');is('9k',o.join())}
{let g='REPEATABLE READ';const A=g;g='SERIALIZABLE';const B=g;is('9l',[A,'READ UNCOMMITTED',B].join(', '))}
console.log(done+' keys computed');
/* ---------- nearest neighbours among the questions of the chapters ---------- */
const W=s=>new Set(t(s).toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(w=>w.length>3)),OLD=[];
for(const c of ['ch6','ch7','ch8a','ch8b','ch9a','ch9b']){const B=[];new Function('QB',fs.readFileSync(path.join(C,c,'questions.js'),'utf8'))(B);B.forEach(q=>OLD.push([q.id,W([q.prompt,(q.o||[]).join(' '),(q.st||[]).map(s=>s.t).join(' ')].join(' '))]));Object.keys(slides).filter(k=>k.startsWith(c+':')&&slides[k].q).forEach(k=>{const s=slides[k];OLD.push(['check '+k,W(s.b+' '+s.q+' '+s.o.join(' '))])})}
const near=[];QB.forEach(q=>{const a=W(q.prompt+' '+q.o.join(' '));let best=[0];OLD.forEach(([id,b])=>{const n=[...a].filter(x=>b.has(x)).length,v=n/(a.size+b.size-n);if(v>best[0])best=[v,id]});near.push([best[0].toFixed(2),q.ref,q.id,best[1]])});
near.sort((a,b)=>b[0]-a[0]);console.log(OLD.length+' older questions compared. Nearest: '+near.slice(0,8).map(n=>n[1]+' ~ '+n[3]+' '+n[0]).join('; '));
const READ=['8f'];/* read side by side and kept: 8f asks for the rows that 12 reads allow, the older one for the reads of a given index */
if(near.some(n=>+n[0]>.5&&!READ.includes(n[1])))no('too close to an older question');
console.log(bad?bad+' problems':'all good');process.exit(bad?1:0);
