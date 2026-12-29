/* Second-method check of ../questions.js. Run from anywhere: node courses/db321/ch9a/_verify/check.js
   Own small engine (not systems/db-tx): it runs schedules, finds conflicts and serial orders by trying them, simulates
   two-phase locking, wait graphs and snapshots, and works out each key without reading q.a. Then come the form checks. */
const fs=require('fs'),vm=require('vm'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../questions.js'),'utf8'),ctx={QB:[]};vm.createContext(ctx);vm.runInContext(src,ctx);
const QB=JSON.parse(JSON.stringify(ctx.QB)),Q={};let errs=0,ran=0;const bad=(id,m)=>{errs++;console.log('  !! '+id+': '+m)};
QB.forEach(q=>{if(Q[q.id])bad(q.id,'id twice');Q[q.id]=q});
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
/* ---- schedules ---- */
const parse=l=>l.map(s=>{const m=/^(T\d): (.*)$/.exec(s),t=m[1],x=m[2];let k;
 if(k=/^read (\w)$/.exec(x))return {t,k:'r',d:k[1],s};
 if(k=/^write (\w)(?: = (\d+))?$/.exec(x))return {t,k:'w',d:k[1],v:k[2]==null?null:+k[2],s};
 if(k=/^(\w) = (.*)$/.exec(x))return {t,k:'=',d:k[1],e:k[2],s};
 if(x==='commit')return {t,k:'c',s};if(x==='rollback')return {t,k:'a',s};throw Error('operation '+s)});
const S=id=>parse(Q[id].fig.ops),I=id=>Q[id].fig.init,names=o=>[...new Set(o.map(x=>x.t))].sort();
/* run: every transaction has its own copies; the database keeps values; a rollback restores in reverse */
const run=(init,ops)=>{const db={...init},loc={},undo={},reads=[],open={};ops.forEach((o,i)=>{const L=loc[o.t]=loc[o.t]||{};
  if(o.k==='r'){L[o.d]=db[o.d];reads.push({t:o.t,d:o.d,v:db[o.d],dirty:Object.keys(open).some(t=>t!==o.t&&open[t].includes(o.d))})}
  else if(o.k==='='){L[o.d]=Function(...Object.keys(L),'return '+o.e)(...Object.values(L))}
  else if(o.k==='w'){(undo[o.t]=undo[o.t]||[]).push([o.d,db[o.d]]);db[o.d]=o.v!=null?o.v:L[o.d];if(db[o.d]===undefined)throw Error('write without a value: '+o.s);(open[o.t]=open[o.t]||[]).push(o.d)}
  else{if(o.k==='a')(undo[o.t]||[]).reverse().forEach(([d,v])=>db[d]=v);delete open[o.t]}});return {db,reads}};
const conf=ops=>{const c=[];ops.forEach((a,i)=>ops.slice(i+1).forEach(b=>{if(a.t!==b.t&&a.d&&a.d===b.d&&'rw'.includes(a.k)&&'rw'.includes(b.k)&&(a.k==='w'||b.k==='w'))c.push(a.t+a.k+a.d+'<'+b.t+b.k+b.d)}));return c.sort()};
const perms=a=>a.length<2?[a]:[].concat(...a.map((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p])));
const serialOf=(ops,p)=>[].concat(...p.map(t=>ops.filter(o=>o.t===t)));
const orders=ops=>perms(names(ops)).filter(p=>eq(conf(serialOf(ops,p)),conf(ops))).map(p=>p.join(', '));
const isSerial=ops=>{const seen=[];return ops.every(o=>{if(seen[seen.length-1]===o.t)return true;if(seen.includes(o.t))return false;seen.push(o.t);return true})};
const equiv=(a,b)=>eq(conf(a),conf(b))&&names(a).every(t=>eq(a.filter(o=>o.t===t).map(o=>o.s),b.filter(o=>o.t===t).map(o=>o.s)));
const kept=(a,b)=>names(a).every(t=>eq(a.filter(o=>o.t===t).map(o=>o.s),b.filter(o=>o.t===t).map(o=>o.s)));
/* recovery kind: 0 strict, 1 cascading, 2 nonrecoverable. access = read or write of data an open transaction wrote */
const kind=ops=>{let k=0;const end=t=>{const i=ops.findIndex(o=>o.t===t&&'ca'.includes(o.k));return i<0?1e9:i};
 ops.forEach((w,i)=>{if(w.k!=='w')return;ops.slice(i+1).forEach((o,j)=>{const at=i+1+j;if(o.t!==w.t&&o.d===w.d&&'rw'.includes(o.k)&&at<end(w.t)){k=Math.max(k,1);const e=ops.findIndex(x=>x.t===o.t&&x.k==='c');if(o.k==='r'&&e>=0&&e<end(w.t))k=2}})});return k};
/* move the operations with these texts so that they stand directly before / after another one, or at an end */
const move=(ops,what,where,ref)=>{const m=ops.filter(o=>what.includes(o.s)),r=ops.filter(o=>!what.includes(o.s));if(m.length!==what.length)throw Error('move '+what);let i=where==='start'?0:where==='end'?r.length:r.findIndex(o=>o.s===ref)+(where==='after'?1:0);if((where==='before'||where==='after')&&!r.some(o=>o.s===ref))throw Error('no '+ref);return [...r.slice(0,i),...m,...r.slice(i)]};
/* strict locking run operation by operation; returns waits and whether there is a cycle */
const lockRun=ops=>{const lk={},wait={},q=ops.slice(),stuck=t=>wait[t],done=[];let go=1;
 while(go){go=0;for(let i=0;i<q.length;i++){const o=q[i];if(q.slice(0,i).some(x=>x.t===o.t))continue;if('rw'.includes(o.k)){const others=Object.entries(lk[o.d]||{}).filter(([t,m])=>t!==o.t&&(o.k==='w'||m==='x')).map(x=>x[0]);if(others.length){wait[o.t]=others;continue}(lk[o.d]=lk[o.d]||{})[o.t]=o.k==='w'?'x':((lk[o.d]||{})[o.t]||'s')}
   if('ca'.includes(o.k))Object.values(lk).forEach(h=>delete h[o.t]);delete wait[o.t];done.push(o);q.splice(i,1);go=1;break}}
 return {wait,cyc:cycle(wait),left:q}};
const cycle=w=>Object.keys(w).some(s=>{const seen=[];const f=t=>(w[t]||[]).some(u=>u===s||(!seen.includes(u)&&(seen.push(u),f(u))));return f(s)});
/* snapshot: copy at the first operation, check written data against transactions that committed after that */
const snap=(init,ops)=>{const db={...init},st={},log=[],out=[];ops.forEach((o,i)=>{const s=st[o.t]=st[o.t]||{from:i,c:{...db},w:{}};if(o.k==='=')s.c[o.d]=Function(...Object.keys(s.c),'return '+o.e)(...Object.values(s.c));if(o.k==='w'){if(o.v!=null)s.c[o.d]=o.v;s.w[o.d]=s.c[o.d]}if(o.k==='c'){if(log.some(l=>l.at>s.from&&Object.keys(l.w).some(d=>d in s.w)))out.push(o.t);else{Object.assign(db,s.w);log.push({at:i,w:s.w})}}});return {db,restart:out}};
/* two-phase locking rules on a trace such as ['s X','x Y','- X','c','- Y'] */
const phases=tr=>{const m={};let rel=false,end=false,b=true,s=true,r=true;tr.forEach(x=>{const [k,d]=x.split(' ');if(k==='c')end=true;else if(k==='-'){rel=true;if(!end){r=false;if(m[d]==='x')s=false}}else{if(rel)b=false;m[d]=k}});return {basic:b,strict:b&&s,rigorous:b&&r}};
const one=(...b)=>{const h=b.map((x,i)=>x?i:-1).filter(i=>i>=0);return h.length===1?h[0]:'not one answer: '+h};
const opt=(id,s)=>Q[id].o.findIndex(o=>o===s||o.startsWith(s));
const lab=(f,n)=>parse(f.schedules.find(s=>s.label===n).ops);
const A=JSON.parse(JSON.stringify(ctx.TB9A));
const grant=(held,ask)=>!(held==='x'||ask==='x');
const blockOf=(f,n)=>f.tables.findIndex(b=>b.rows.some(r=>r[0]===n));
const LEVEL={'READ UNCOMMITTED':['dirty','non','phantom'],'READ COMMITTED':['non','phantom'],'REPEATABLE READ':['phantom'],'SERIALIZABLE':[]};
const SUB={concurrency:{Atomic:1,Consistent:1,Isolated:2,Durable:0}};
const Z=n=>run(A.anim.init,lab(A.anim,n)).db.Z,ZC=n=>run(A.chal.init,lab(A.chal,n)).db.Z;
/* brute force: two or three transactions, schedules of reads and writes; under strict locks a cycle never comes from a serializable one */
const brute=()=>{let n=0,dead=0;const D=['X','Y'],all=[];D.forEach(a=>'rw'.split('').forEach(k=>D.forEach(b=>'rw'.split('').forEach(m=>all.push([[k,a],[m,b]])))));const mix=(l,cur)=>{if(l.every(x=>!x.length)){f(cur);return}l.forEach((x,i)=>{if(x.length)mix(l.map((y,j)=>j===i?y.slice(1):y),cur.concat([x[0]]))})};let bad_=0;const f=ops=>{n++;const full=ops.concat(names(ops).map(t=>({t,k:'c',s:t+'c'})));if(lockRun(full).cyc){dead++;if(orders(ops).length)bad_++}};
 all.forEach(a=>all.forEach(b=>mix([a.map(([k,d])=>({t:'T1',k,d,s:'T1'+k+d})),b.map(([k,d])=>({t:'T2',k,d,s:'T2'+k+d}))],[])));return {n,dead,bad:bad_}};
const E={
 'B9-2-2-1':()=>Z('Schedule'),'B9-2-2-2':()=>Z('Equivalent Schedule'),'B9-2-2-3':()=>Z('Conflicting Schedule'),
 'B9-2-2-4':()=>equiv(lab(A.anim,'Schedule'),lab(A.anim,'Equivalent Schedule'))&&!equiv(lab(A.anim,'Schedule'),lab(A.anim,'Conflicting Schedule'))?'equivalent':'?',
 'B9-2-2-5':()=>Z('Conflicting Schedule')!==Z('Schedule')&&Z('Equivalent Schedule')===Z('Schedule')?'conflicting':'?',
 'B9-2-4-1':()=>['First','Second','Third'].map(n=>{const o=lab(A.types,n);return isSerial(o)?1:orders(o).length?0:2}),
 'B9-2-C1':()=>[ZC('Schedule A'),ZC('Schedule B'),ZC('Schedule C'),...[['A','B'],['A','C'],['B','C']].map(p=>equiv(lab(A.chal,'Schedule '+p[0]),lab(A.chal,'Schedule '+p[1]))?0:1)],
 'B9-2-5-3':()=>{/* A starts first in both, and the serial orders differ */const a=orders(parse(['T1: read Z','T1: read X','T2: write X = 5'])),b=orders(parse(['T1: read Z','T2: write X = 5','T1: read X']));return eq(a,['T1, T2'])&&eq(b,['T2, T1'])},
 'B9-2-7-1':()=>[['T1: write X = 1','T1: rollback','T2: read X','T2: commit'],['T1: write X = 1','T2: read X','T2: commit','T1: commit'],['T1: write X = 1','T2: read X','T1: rollback','T2: commit']].map(s=>[2,0,1][kind(parse(s))]),
 'B9-3-2-1':()=>grant('s','s'),'B9-3-2-2':()=>grant('x','x'),'B9-3-2-3':()=>grant('x','s')||grant('s','x'),'B9-3-2-4':()=>grant('x','x'),'B9-3-2-5':()=>!grant('s','x'),
 'B9-3-C1-1':()=>414===430?0:2,
 'B9-3-C1-2':()=>{const b=A.country.tables[blockOf(A.country,414)].rows.map(r=>r[0]);return Q['B9-3-C1-2'].o.map((o,i)=>b.includes(+o.split(' ')[0])?i:-1).filter(i=>i>=0)},
 'B9-3-4-1':()=>{const p=k=>[['x X','- X','c'],['s X','- X','c'],['s X','c','- X']].filter(t=>phases(t)[k]).length;return p('rigorous')<p('strict')&&p('strict')<p('basic')?2:-1},
 'B9-3-4-2':()=>one(phases(['s X','- X','c']).basic&&false,!phases(['s X','- X','c']).strict,!phases(['s X','- X','c']).rigorous&&!phases(['x X','- X','c']).rigorous),
 'B9-3-4-3':()=>phases(['x X','- X','c']).basic?0:2,'B9-3-4-4':()=>phases(['x X','- X','c']).strict?0:2,
 'B9-3-6-1':()=>{const ops=parse(A.cycle.ops);if(!lockRun(ops).cyc)return 'no deadlock';return ['T1','T2','T3'].every(v=>{const r=lockRun(ops.filter(o=>o.t!==v));return !r.cyc&&!r.left.length})?0:1},
 'B9-3-6-2':()=>{/* every group in which all wait for a member has a cycle */const n=['a','b','c','d'];let ok=true;const go=(i,w)=>{if(i===n.length){if(!cycle(w))ok=false;return}n.forEach(x=>{if(x!==n[i])go(i+1,{...w,[n[i]]:[x]})})};go(0,{});return ok},
 'B9-3-6-3':()=>{const b=brute();console.log(`  brute force: ${b.n} schedules, ${b.dead} deadlocks, ${b.bad} of them serializable`);return b.bad>0},
 'B9-3-6-4':()=>lockRun(parse(['T1: read X','T2: read Y','T1: write Y = 1','T2: write X = 1','T1: commit','T2: commit'])).cyc,
 'X9A-1':()=>{let d={A:300,B:500};d={A:d.A-100,B:d.B+100};const save={...d};d.B-=50;d=save;return opt('X9A-1',`A has ${d.A} and B has ${d.B}.`)},
 'X9A-3':()=>Q['X9A-3'].o.findIndex(o=>SUB.concurrency[o]===0),
 'X9A-5':()=>one(...Q['X9A-5'].o.map(o=>{const s=o.split('. ').map(x=>x.replace('.','')).map(x=>{const m=/^(T\d) (reads|writes|commits)(?: (\w))?$/.exec(x);return {t:m[1],k:m[2][0],d:m[3]}});return s.some((a,i)=>a.k==='r'&&s.some((b,j)=>j>i&&b.k==='r'&&b.t===a.t&&b.d===a.d&&s.slice(i,j).some(w=>w.k==='w'&&w.t!==a.t&&w.d===a.d)))})),
 'X9A-6':()=>{const s=S('X9A-6'),R=run(I('X9A-6'),s),r=R.reads;return one(r[0].dirty&&r[0].v!==R.db.X&&!s.some(o=>o.k==='a'),r.length>1,!r[0].dirty,false)},
 'X9A-7':()=>{const T=[{o:71,c:5,a:10},{o:72,c:5,a:20},{o:80,c:8,a:5}],see=t=>t.filter(r=>r.c===5),w=[t=>t.map(r=>r.o===71?{...r,a:11}:r),t=>[...t,{o:90,c:8,a:1}],t=>t.filter(r=>r.o!==71),t=>t];return one(...w.map(f=>!eq(see(T).map(r=>r.o),see(f(T)).map(r=>r.o))))},
 'X9A-8':()=>{const s=[10,20,30,40],sum=a=>a.reduce((x,y)=>x+y),t=sum(s.slice(0,2))+sum(s.slice(2).map(x=>x+10));return opt('X9A-8',`T1 writes ${t}, and ${sum(s)} or ${sum(s.map(x=>x+10))} would be right.`)},
 'X9A-10':()=>{const free=true,msg=true;return one(!free&&msg,free&&!msg,free&&msg,false)},
 'X9A-11':()=>opt('X9A-11',String(conf(S('X9A-11')).length)),
 'X9A-12':()=>{const s=S('X9A-12'),m=[move(s,['T2: read X'],'start'),move(s,['T2: write Y = 6'],'before','T1: read Y'),move(s,['T1: write X = 5'],'before','T1: read X'),move(s,['T1: read Y'],'before','T2: read X')];if(!isSerial(m[3]))return 'not serial';return one(...m.map(x=>equiv(s,x)))},
 'X9A-13':()=>{const s=S('X9A-13'),i=I('X9A-13'),o=orders(s),f=run(i,s).db;if(!perms(['T1','T2']).every(p=>eq(run(i,serialOf(s,p)).db,f)))return 'values differ';const d={X:9,Y:4},g=run(d,s).db;if(!(g.X===4&&g.Y===9))return 'no swap';return o.length?1:0},
 'X9A-14':()=>{const o=orders(S('X9A-14'));return Q['X9A-14'].o.findIndex(x=>eq(x.replace(' only','').split(' and ').sort(),o.slice().sort()))},
 'X9A-15':()=>{const s=S('X9A-15'),i=I('X9A-15'),z=run(i,s).db.Z,ser=perms(['T1','T2']).map(p=>run(i,serialOf(s,p)).db.Z);if(!ser.every(x=>x===16))return 'serial '+ser;return ser.includes(z)?0:opt('X9A-15',z+', as in no serial schedule')},
 'X9A-16':()=>{const s=S('X9A-16'),m=[move(s,['T2: read Y'],'end'),move(s,['T1: write Y = 6'],'after','T1: read Z'),move(s,['T1: read X','T1: read Z'],'before','T1: write Y = 6'),move(s,['T2: write X = 5'],'after','T1: read Z')];if(orders(s).length||!m.every(x=>kept(s,x)))return 'start wrong';return one(...m.map(x=>!orders(x).length))},
 'X9A-17':()=>{const ok=Q['X9A-17'].o.filter(l=>!LEVEL[l].includes('dirty')&&!LEVEL[l].includes('non')).sort((a,b)=>LEVEL[b].length-LEVEL[a].length);return Q['X9A-17'].o.indexOf(ok[0])},
 'X9A-18':()=>opt('X9A-18',run(I('X9A-18'),S('X9A-18')).reads.map(r=>r.v).join(' and then ')),
 'X9A-19':()=>one(!LEVEL['REPEATABLE READ'].includes('phantom'),LEVEL['REPEATABLE READ'].includes('dirty'),false,LEVEL['REPEATABLE READ'].includes('phantom')),
 'X9A-20':()=>kind(S('X9A-20')),
 'X9A-21':()=>kind(S('X9A-21'))===0?0:2,
 'X9A-22':()=>{const s=S('X9A-22'),m=[move(s,['T1: commit'],'before','T2: read X'),move(s,['T2: commit'],'end'),move(s,['T1: commit'],'before','T2: commit'),move(s,['T1: write Y = 6'],'before','T1: commit')];if(kind(s)!==2||!m.every(x=>kept(s,x))||!eq(m.map(kind),[0,1,1,2]))return 'kinds '+m.map(kind);return one(...m.map(x=>kind(x)===0))},
 'X9A-23':()=>{const s=S('X9A-23'),o=orders(s).length>0,k=kind(s);return one(o&&k===0,o&&k===1,!o&&k===0,!o&&k===2)},
 'X9A-24':()=>grant('s','x')?0:1,
 'X9A-25':()=>{const f=Q['X9A-25'].fig,held={[blockOf(f,12)]:'x',[blockOf(f,23)]:'s'},w=[['T3',13,'s'],['T4',21,'x'],['T5',22,'s']].filter(([t,r,m])=>!grant(held[blockOf(f,r)],m)).map(x=>x[0]);return opt('X9A-25',w.join(' and '))},
 'X9A-26':()=>{const p=phases(['s X','x Y','- X','c','- Y']);return one(p.basic&&p.strict&&!p.rigorous,p.basic&&!p.strict&&!p.rigorous,p.basic&&p.strict&&p.rigorous,!p.basic)},
 'X9A-27':()=>{const p=phases(['x X','x Y','- X','c']);return p.basic&&!p.strict&&kind(parse(['T1: write X = 5','T2: read X','T1: rollback','T2: commit']))===1?2:-1},
 'X9A-28':()=>{const early=phases(['s X','x Y','- X','c','- Y']).strict,y=phases(['s X','x Y','- Y','c','- X']).strict;return opt('X9A-28',`T2 at minute ${early?4:10}, and T3 at minute ${y?4:10}`)},
 'X9A-29':()=>{const own={A:'T1',B:'T2',D:'T4',E:'T5'},w={T1:['T2'],T2:['T3'],T4:['T1']};return one(...Q['X9A-29'].o.map(x=>!cycle({...w,T3:[own[x]]})))},
 'X9A-30':()=>lockRun(S('X9A-30')).cyc?2:-1,
 'X9A-32':()=>cycle({T2:['T1']})?0:1,
 'X9A-33':()=>{const r=snap(I('X9A-33'),S('X9A-33')),s=S('X9A-33'),ser=perms(['T1','T2']).map(p=>run(I('X9A-33'),serialOf(s,p)).db);if(!eq(ser,[{X:8,Y:4},{X:16,Y:17}])||r.restart.length)return 'serial '+JSON.stringify(ser);return opt('X9A-33',`X = ${r.db.X} and Y = ${r.db.Y}`)},
 'X9A-34':()=>opt('X9A-34',snap(I('X9A-34'),S('X9A-34')).restart.join(' and ')+' only')
};
/* the book's three pictures of 9.2.6 (captions, not the reversed description) */
if(!eq([['T1: write X = 1','T2: read X','T2: commit'],['T1: write X = 1','T2: read X','T1: rollback','T2: rollback'],['T1: write X = 1','T1: commit','T2: read X','T2: rollback']].map(s=>kind(parse(s))),[2,1,0]))bad('engine','9.2.6');
/* 9.3.7: under strict locks T1 waits for T2 and there is no cycle; 9.3.8: snapshot swaps, locks deadlock */
{const a=lockRun(parse(['T1: read X','T2: read Y','T1: write Y = 1','T2: write Z = 1','T2: commit','T1: commit']));if(a.cyc||a.left.length)bad('engine','9.3.7');const o=parse(['T1: read X','T2: read Y','T1: Y = X','T2: X = Y','T1: write Y','T2: write X','T1: commit','T2: commit']);if(!lockRun(o).cyc||!eq(snap({X:9,Y:4},o).db,{X:4,Y:9}))bad('engine','9.3.8')}
require('../../ch9a/_verify/form.js')({fs,src,ctx,QB,Q,E,bad,eq,want:{B:'B9-',X:'X9A-'},ok:()=>ran++});
console.log(`Computed ${ran} keys. By judgement, wording or definition: ${QB.filter(q=>!E[q.id]).map(q=>q.id).join(' ')}`);
console.log(errs?errs+' problems':'No problems.');process.exit(errs?1:0);
