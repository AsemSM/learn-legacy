/* Second-method check of ../questions.js. Run from anywhere: node courses/db321/ch9b/_verify/check.js
   Own small engine (not systems/db-tx): it writes logs, crashes, redoes and undoes, and runs the SQL scripts that are printed
   in the prompts and figures (autocommit, chain, savepoints, isolation scope, flush). It never reads q.a. */
const fs=require('fs'),vm=require('vm'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../questions.js'),'utf8'),ctx={QB:[]};vm.createContext(ctx);vm.runInContext(src,ctx);
const QB=JSON.parse(JSON.stringify(ctx.QB)),Q={};let errs=0,ran=0;const bad=(id,m)=>{errs++;console.log('  !! '+id+': '+m)};
QB.forEach(q=>{if(Q[q.id])bad(q.id,'id twice');Q[q.id]=q});
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
/* ---- the log. mem = main memory, disk = storage media */
const play=(init,ops)=>{const mem={...init},log=[],loc={},act=[];let disk={...init};
 ops.forEach(s=>{if(s==='save'){disk={...mem};log.push({k:'checkpoint',l:act.slice().sort()});return}if(s==='crash')return;
  const m=/^(T\d): (.*)$/.exec(s),t=m[1],x=m[2];let k;if(!loc[t]){loc[t]={};act.push(t);log.push({k:'start',t})}
  if(k=/^read (\w)$/.exec(x))loc[t][k[1]]=mem[k[1]];
  else if(k=/^write (\w)(?: = (\d+))?$/.exec(x)){const v=k[2]!=null?+k[2]:loc[t][k[1]];log.push({k:'update',t,d:k[1],o:mem[k[1]],n:v});mem[k[1]]=v}
  else if(k=/^(\w) = (.*)$/.exec(x))loc[t][k[1]]=Function(...Object.keys(loc[t]),'return '+k[2])(...Object.values(loc[t]));
  else{if(x==='rollback')undo(log,[t],mem);else if(x==='commit')log.push({k:'commit',t});else throw Error(s);act.splice(act.indexOf(t),1)}});
 return {mem,disk,log,act}};
/* backwards from the end until every listed transaction has met its start; returns values written and the last record read */
const undo=(log,list,db)=>{const w=[];list=list.slice();let i=log.length-1,at=-1;const n=log.length;for(;i>=0&&list.length;i--){const r=log[i];if(!list.includes(r.t))continue;at=i;if(r.k==='update'){db[r.d]=r.o;w.push(r.o);log.push({k:'undo',t:r.t,d:r.d,v:r.o})}if(r.k==='start'){list.splice(list.indexOf(r.t),1);log.push({k:'rollback',t:r.t})}}return {w,at,added:log.slice(n)}};
const recover=p=>{const log=p.log.slice(),db={...p.disk},cp=log.map(r=>r.k).lastIndexOf('checkpoint');let act=cp<0?[]:log[cp].l.slice();const redo=[],sizes=[act.length];log.slice(cp+1).forEach(r=>{if(r.k==='start')act.push(r.t);if(r.k==='commit'||r.k==='rollback')act=act.filter(t=>t!==r.t);sizes.push(act.length);if(r.k==='update'){db[r.d]=r.n;redo.push(r.n)}if(r.k==='undo'){db[r.d]=r.v;redo.push(r.v)}});
 const left=act.slice().sort(),u=undo(log,act,db);return {redo,sizes,left,undo:u.w,stop:p.log[u.at],added:u.added,db}};
const P=id=>play(Q[id].fig.init,Q[id].fig.ops),R=id=>recover(P(id));
/* is a written log possible? values follow each other, and undo records pair with updates from the inside out */
const sound=(init,L)=>{const db={...init},st={};return L.every(r=>{if(r.k==='update'){const ok=db[r.d]===r.o;db[r.d]=r.n;(st[r.t]=st[r.t]||[]).push(r);return ok}if(r.k==='undo'){const u=(st[r.t]||[]).pop();if(!u||u.d!==r.d||u.o!==r.v)return false;db[r.d]=r.v;return true}if(r.k==='rollback')return !(st[r.t]||[]).length;return true})};
/* ---- SQL scripts */
const sql=(lines,auto,rows)=>{let perm=rows.slice(),cur=rows.slice(),open=auto==='OFF',sp=[];const commit=()=>{perm=cur.slice();sp=[]},back=()=>{cur=perm.slice();sp=[]};
 const tx=[];let my=[];const end=()=>{if(my.length)tx.push(my);my=[]};
 lines.forEach(l=>{l=l.replace(/;$/,'').trim();let m;
  if(l==='START TRANSACTION'){commit();end();open=true;return}
  if(m=/^(COMMIT|ROLLBACK)( AND CHAIN)?$/.exec(l)){m[1]==='COMMIT'?commit():back();end();open=!!m[2]||auto==='OFF';return}
  if(m=/^SAVEPOINT (\w+)$/.exec(l)){sp.push([m[1],cur.slice()]);return}
  if(m=/^ROLLBACK TO (\w+)$/.exec(l)){const i=sp.map(x=>x[0]).lastIndexOf(m[1]);if(i<0)throw Error('no savepoint '+m[1]);cur=sp[i][1].slice();sp=sp.slice(0,i+1);return}
  if(m=/^RELEASE SAVEPOINT (\w+)$/.exec(l)){sp=sp.filter(x=>x[0]!==m[1]);return}
  if(m=/^CREATE TABLE (\w+)/.exec(l)){commit();end();cur.push(m[1]);commit();open=auto==='OFF';return}
  my.push(l);
  if(m=/^INSERT (?:row |actor )?(\w+)/.exec(l))cur.push(m[1]);else if(m=/^DELETE (?:row |actor )?(\w+)/.exec(l))cur=cur.filter(x=>x!==m[1]);else if(m=/^UPDATE (\d)$/.exec(l))cur.push('U'+m[1]);else if(!/^(UPDATE|statement)/.test(l))throw Error('line '+l);
  if(!open){commit();end()}});end();
 return {perm:perm.slice().sort(),cur:cur.slice().sort(),tx}};
const code=id=>/<pre class="code"[^>]*>([\s\S]*?)<\/pre>/.exec(Q[id].prompt)[1].split('\n');
/* ---- isolation levels */
const levels=(lines,start)=>{let g=start,s=null,once=null,last=null;const out=[];lines.forEach(l=>{let m;if(l==='session begins'){s=g;once=null}else if(m=/^SET (GLOBAL |SESSION )?TRANSACTION ISOLATION LEVEL (.*);$/.exec(l)){if(m[1]==='GLOBAL ')g=m[2];else if(m[1])s=m[2];else once=m[2]}else if(/^transaction/.test(l)){last=once||s;out.push(last);once=null}else if(l==='chained')out.push(last)});return out};
const LV=['SERIALIZABLE','READ UNCOMMITTED','REPEATABLE READ','READ COMMITTED'];
const one=(...b)=>{const h=b.map((x,i)=>x?i:-1).filter(i=>i>=0);return h.length===1?h[0]:'not one answer: '+h};
const opt=(id,s)=>Q[id].o.indexOf(s);
const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const REC=r=>r.k==='undo'?`undo ${r.t}, ${r.d}`:`${r.k} ${r.t}`;
const text=r=>r.k==='update'?`update ${r.t}, ${r.d} ID, ${r.d} original, ${r.d} new`:r.k==='undo'?`undo ${r.t}, ${r.d} ID, ${r.d} original`:r.k==='checkpoint'?'checkpoint '+r.l.join(', '):r.k+' '+r.t;
const E={
 'B9-4-6-1':()=>{/* T1's write of Y waits, T2 is rolled back, then T1 goes on */const p=play({X:1,Y:1,Z:1},['T1: read X','T2: read Y','T2: write Z = 2','T2: rollback','T1: write Y = 2','T1: commit']);return p.log.map(r=>r.d?`${r.k} ${r.t}, ${r.d} . . .`:r.k+' '+r.t)},
 'B9-4-C1':()=>{const p=play(ctx.TB9B.chal.init,ctx.TB9B.chal.ops).log.map(text),q=Q['B9-4-C1'],given=code('B9-4-C1');if(given.length!==p.length)return 'length';let k=0;return given.map((g,i)=>/^\(/.test(g)?q.parts[k++].sel.indexOf(p[i]):g===p[i]?null:'line '+g).filter(x=>x!==null)},
 'B9-4-8-1':()=>{const f=e=>recover(play({X:1},['save','T1: write X = 2','T1: '+e,'crash'])).left.length===0;return one(f('commit')&&!f('rollback'),!f('commit')&&f('rollback'),f('commit')&&f('rollback'))},
 'B9-4-8-2':()=>{const r=recover(play({X:1},['save','T1: write X = 2','T1: rollback','crash'])).redo;return eq(r,[2,1])?2:0},
 'B9-4-8-3':()=>{const r=recover(play({X:1,Y:1},['T1: write X = 2','save','T2: write Y = 2','crash']));return one(r.stop.k==='checkpoint',r.stop.k==='start'&&r.stop.t==='T1',r.stop.t==='T2')},
 'B9-4-8-4':()=>{const r=recover(play({W:1,X:1,Y:1,Z:1},['T1: write X = 2','T2: write Y = 2','save','T1: commit','T3: write Z = 2','T3: rollback','T4: write W = 2','crash']));const u=[...new Set(r.added.filter(x=>x.k==='undo').map(x=>x.t))].sort();return one(eq(u,['T2','T4']),eq(u,['T1','T2']),eq(u,['T3']))},
 'B9-5-2-1':()=>{const l=levels(ctx.TB9B.set1.lines,'REPEATABLE READ');return [0,1,3,4].map(i=>LV.indexOf(l[i]))},
 'B9-5-C1':()=>levels(ctx.TB9B.set2.lines,'REPEATABLE READ').map(x=>LV.indexOf(x)),
 'B9-5-4-1':()=>{const lines=ctx.TB9B.bounds.lines,t=sql(lines,'OFF',[]).tx;/* a transaction opened by START TRANSACTION begins at that line, not at its first statement */
   const at=n=>lines.indexOf('statement '+n),opened=n=>/^START/.test(lines[at(n)-1]||''),closed=n=>/^(COMMIT|ROLLBACK)/.test(lines[at(n)+1]||'');
   return [1,3,6,8].map(n=>{const g=t.find(x=>x.includes('statement '+n)),a=g[0]==='statement '+n&&!opened(n),b=g[g.length-1]==='statement '+n&&!closed(n);return a&&b?0:!a&&!b?1:b?2:3})},
 'B9-6-1-2':()=>{const s=['START TRANSACTION','INSERT actor V','SAVEPOINT S','DELETE actor V','ROLLBACK TO S','COMMIT'];return [0,2,4,5,6].map((n,i)=>sql(s.slice(0,n),'ON',[]).cur.includes('V')?i:-1).filter(i=>i>=0)},
 'X9B-1':()=>{const p=play({X:5,Y:1},['T1: write X = 8','save','T2: write Y = 6','T2: commit','crash']),r=recover(p).db;if(!eq(p.disk,{X:8,Y:1}))return 'disk';return one(r.X===8&&r.Y===6,r.X===5&&r.Y===1,r.X===5&&r.Y===6,eq(r,p.disk))},
 'X9B-3':()=>{const p=play({W:1,X:1,Y:1,Z:1},['T2: write X = 2','T2: commit','T3: write Y = 2','T4: write Z = 2','save','T1: write W = 2','T1: commit','T4: rollback','crash']),r=recover(p).db;return one(...['W','X','Y','Z'].map(d=>r[d]===p.disk[d]))},
 'X9B-5':()=>{const L=code('X9B-5').map(l=>{const m=/^\d +(\w+) (T\d)(?:, (\w), (\d+)(?:, (\d+))?)?$/.exec(l);return m[1]==='update'?{k:m[1],t:m[2],d:m[3],o:+m[4],n:+m[5]}:m[1]==='undo'?{k:m[1],t:m[2],d:m[3],v:+m[4]}:{k:m[1],t:m[2]}}),I={X:9,Y:4};if(sound(I,L))return 'nothing wrong';
   /* change one number of one line, any value from 0 to 20: which lines can repair the log? */const fix=[];L.forEach((r,i)=>['o','n','v'].forEach(f=>{if(f in r)for(let v=0;v<21;v++)if(v!==r[f]&&sound(I,L.map((x,j)=>j===i?{...x,[f]:v}:x)))fix.push(i+1)}));return new Set(fix).size===1?opt('X9B-5','Line '+fix[0]):'lines '+fix},
 'X9B-6':()=>opt('X9B-6',String(play({A:1,B:0},['T1: read A','T1: write B = 1','T1: write B = 2','T1: rollback']).log.length)),
 'X9B-7':()=>opt('X9B-7',list(P('X9B-7').act.sort())),
 'X9B-8':()=>{const p=play({X:5},['T1: write X = 8','T1: write X = 3']);let x=p.mem.X;p.log.filter(r=>r.k==='update').forEach(r=>x=r.o);return opt('X9B-8',String(x))},
 'X9B-9':()=>{const r=R('X9B-9');return opt('X9B-9',`Redo ${r.redo.join(', ')}, then undo ${r.undo.join(', ')}`)},
 'X9B-10':()=>{const s=R('X9B-10').sizes;if(!eq([s[0],Math.min(...s),s[s.length-1]],[2,1,2]))return 'sizes '+s;return opt('X9B-10',String(Math.max(...s)))},
 'X9B-11':()=>{const d=R('X9B-11').db;return opt('X9B-11',`X = ${d.X}, Y = ${d.Y} and Z = ${d.Z}`)},
 'X9B-12':()=>{const s=R('X9B-12').stop;return opt('X9B-12','At '+s.k+' '+s.t)},
 'X9B-13':()=>opt('X9B-13',R('X9B-13').added.map(REC).join(' / ')),
 'X9B-14':()=>{if(P('X9B-14').log.length-1!==9)return 'records after the checkpoint';return opt('X9B-14',R('X9B-14').redo.length+' times')},
 'X9B-15':()=>opt('X9B-15',Math.round((720-3.6)/720*1e4)/100+'%'),
 'X9B-17':()=>{const b=Math.max(...[0,6,12,18].filter(h=>h<=17));return opt('X9B-17',20+5*(17-b)+' minutes')},
 'X9B-20':()=>{const G='SET GLOBAL TRANSACTION ISOLATION LEVEL SERIALIZABLE;',s='READ COMMITTED';const q=levels(['session begins',G,'transaction'],s),p=levels(['session begins','transaction'],s),n=levels(['session begins',G,'session ends','session begins','transaction'],s);return opt('X9B-20',[...q,...p,...n].join(', '))},
 'X9B-21':()=>{const c=code('X9B-21'),L=['session begins'];c.forEach(l=>{if(/^SET/.test(l))L.push(l);if(/^START/.test(l))L.push('transaction');if(/CHAIN/.test(l))L.push('chained')});const r=levels(L,'READ COMMITTED');return opt('X9B-21',['A','B','C'].map((x,i)=>x+': '+r[i]).join(', '))},
 'X9B-22':()=>opt('X9B-22',String(sql(Q['X9B-22'].fig.lines,'ON',[]).tx.length)),
 'X9B-23':()=>{const c=code('X9B-23'),f=a=>list(sql(c,a,[]).perm);return opt('X9B-23',`OFF: ${f('OFF')}. ON: ${f('ON')}.`)},
 'X9B-24':()=>{const p=sql(code('X9B-24'),'ON',[]).perm,h=x=>p.includes(x);return one(h('Room')&&!h('a')&&!h('b'),h('Room')&&h('a')&&!h('b'),h('Room')&&h('a')&&h('b'),!p.length)},
 'X9B-25':()=>{const p=sql(Q['X9B-25'].fig.lines,'ON',[]).perm.map(x=>'UPDATE '+x[1]);return opt('X9B-25',p.length>1?list(p):p+' only')},
 'X9B-26':()=>opt('X9B-26',list(sql(code('X9B-26'),'ON',['1','2']).perm)),
 'X9B-27':()=>opt('X9B-27',list(sql(code('X9B-27'),'ON',[]).perm)),
 'X9B-28':()=>opt('X9B-28',list(sql(code('X9B-28'),'ON',[]).perm)),
 'X9B-29':()=>{let mb=[],ml=[],sb=[],sl=[];code('X9B-29').forEach(l=>{const m=/^UPDATE (\w)/.exec(l);if(m){mb.push(m[1]);ml.push(m[1])}if(/^FLUSH TABLES/.test(l)){sb.push(...mb);mb=[]}if(/^FLUSH LOGS/.test(l)){sl.push(...ml);ml=[]}});return one(eq(sb,['A','B'])&&eq(sl,['A','B']),eq(sb,['A'])&&eq(sl,['A','B']),eq(sb,['A'])&&eq(sl,['B']),!sb.length)},
 'X9B-31':()=>{const r=recover(play({A:0,B:0,C:0},['T1: write A = 1','T1: write B = 1','save','T1: write C = 1','crash'])).db;return Object.values(r).filter(x=>x).length}
};
/* the book's own logs: 9.4.3 and 9.4.7 */
{const a=play({X:9,Y:4},['T2: read Y','T1: read X','T1: X = X / 3','T2: Y = Y + 2','T2: write Y','save','T2: rollback','T1: write X','T1: commit']).log.map(text);
 if(!eq(a,['start T2','start T1','update T2, Y ID, Y original, Y new','checkpoint T1, T2','undo T2, Y ID, Y original','rollback T2','update T1, X ID, X original, X new','commit T1']))bad('engine','9.4.3');
 const p=play({X:9,Y:4,Z:0},['T2: read Y','T1: read X','T1: X = X / 3','T2: Y = Y + 2','T2: write Y','save','T2: Z = Y','T2: write Z','T1: write X','T2: commit','crash']),r=recover(p);if(!eq(r.db,{X:9,Y:6,Z:6})||!eq(r.added.map(REC),['undo T1, X','rollback T1']))bad('engine','9.4.7')}
/* the note of 9.5.4: with autocommit ON, statements 1, 3 and 8 stand alone */
{const t=sql(ctx.TB9B.bounds.lines,'ON',[]).tx;if(![1,3,8].every(n=>t.some(x=>eq(x,['statement '+n]))))bad('B9-5-4-1','note')}
/* the variant named in the idea of X9B-28 */
if(!eq(sql(code('X9B-28').map(l=>l.replace(' AND CHAIN','')),'ON',[]).perm,['A']))bad('X9B-28','idea');
require('../../ch9a/_verify/form.js')({fs,src,ctx,QB,Q,E,bad,eq,want:{B:'B9-',X:'X9B-'},ok:()=>ran++});
console.log(`Computed ${ran} keys. By judgement, wording or definition: ${QB.filter(q=>!E[q.id]).map(q=>q.id).join(' ')}`);
console.log(errs?errs+' problems':'No problems.');process.exit(errs?1:0);
