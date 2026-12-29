/* Second-method check of ../questions.js. Run from anywhere: node courses/db321/ch8a/_verify/check.js
   Everything is worked out here from the numbers in the question text: block and row arithmetic, and small working models of a heap with its
   free space list, a sorted block that splits, linked rows, hash buckets with chains, a table cluster, dense and sparse indexes and binary search.
   It does not use systems/db-store/engine.js, so the two can be compared. Each entry of E returns the index of the right option (or true/false, or a list)
   and never reads q.a. W does the same for the numbers inside wrong options and explanations. Then come the form counts. */
const fs=require('fs'),vm=require('vm'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../questions.js'),'utf8'),ctx={QB:[]};vm.createContext(ctx);vm.runInContext(src,ctx);
const QB=JSON.parse(JSON.stringify(ctx.QB)),TB=JSON.parse(JSON.stringify(ctx.TB8A)),Q={};let errs=0,ran=0,nums=0;function bad(id,m){errs++;console.log('  !! '+id+': '+m)}
QB.forEach(q=>{if(Q[q.id])bad(q.id,'id twice');Q[q.id]=q});
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),f=n=>n.toLocaleString('en-US'),strip=s=>s.replace(/<[^>]+>/g,'');
const one=(...b)=>{const h=b.map((x,i)=>x?i:-1).filter(i=>i>=0);return h.length===1?h[0]:'not one answer: '+h};
const opt=(id,s)=>{const o=Q[id].o||[];const h=o.map((x,i)=>x===s?i:-1).filter(i=>i>=0);return h.length===1?h[0]:'option not found: '+s};
const KB=1024,GB=1e9,up=Math.ceil,dn=Math.floor;
/* ---- models ---- */
const per=(block,row)=>dn(block/row),need=(n,row,block)=>up(n/per(block,row)),flat=(n,b,block)=>up(n*b/block);
const micro=(m,bytes)=>m.access+bytes/(m.rate*GB)*1e6;
/* reads of a binary search by halving, worst case, counted by trying every block; the lower middle is taken */
const trace=(n,cmp)=>{let a=0,b=n-1,r=[];while(a<=b){const m=dn((a+b)/2);r.push(m);const c=cmp(m);if(!c)return r;if(c<0)b=m-1;else a=m+1}return r};
const lg=n=>{let k=0;while(2**k<n)k++;return k};
/* heap: slots with a free list whose head is used first; the end of the table is the last item */
function heap(rows,order){const s=rows.slice(),list=[];let how=order||'new first';const h={s,list,del(v){const i=s.indexOf(v);if(i<0)throw Error('no row '+v);s[i]=null;list.unshift(i)},add(v){let i;if(!list.length)i=s.length;else if(how==='old first')i=list.pop();else if(how==='by position'){i=Math.min(...list);list.splice(list.indexOf(i),1)}else i=list.shift();s[i]=v;return i},show(){return s.filter(x=>x!=null)}};return h}
/* sorted blocks that split in halves when full */
function sortedInsert(blocks,v,cap){let i=blocks.findIndex((b,k)=>k===blocks.length-1||v<blocks[k+1][0]);if(blocks[i].length>=cap){const h=blocks[i].length/2;blocks.splice(i,1,blocks[i].slice(0,h),blocks[i].slice(h));if(v>=blocks[i+1][0])i++}blocks[i].push(v);blocks[i].sort((a,b)=>a<b?-1:a>b?1:0);return blocks}
/* hash: chains of blocks */
function hash(keys,n,cap){const B=Array.from({length:n},()=>[[]]);keys.forEach(k=>{const c=B[k%n];if(c[c.length-1].length>=cap)c.push([]);c[c.length-1].push(k)});return B}
const deepest=B=>Math.max(...B.map(c=>c.length));
/* cluster: rows in order, never across blocks; gives for each block the kinds of rows in it */
function pack(rows,block){const b=[[]];let u=0;rows.forEach(([k,n])=>{if(u+n>block){b.push([]);u=0}b[b.length-1].push(k);u+=n});return b}
/* index on a table: dense, sorted by value then by row */
const ci=(t,c)=>{const i=t.cols.indexOf(c);if(i<0)throw Error('no column '+c);return i};
const dense=(t,c)=>t.rows.map((r,i)=>({v:r[ci(t,c)],r:i})).sort((a,b)=>a.v<b.v?-1:a.v>b.v?1:a.r-b.r);
const FL=TB.flight,IX=dense(FL,'Airport'),flightAt=e=>FL.rows[e.r][0];
/* table scan: stops at a match only when the column is unique */
const scan=(n,hit,unique,indexed)=>{if(indexed)throw Error('has an index');let r=0;for(let b=0;b<n;b++){r++;if(hit(b)&&unique)break}return r};
/* 8.1.8 */
const P={Name:20,PostalCode:5,Income:8},pop=1e6,col=(o,cs,n,b)=>cs.reduce((s,c)=>s+need(n,o[c],b),0),rowb=(o,n,b)=>need(n,Object.values(o).reduce((a,x)=>a+x,0),b);
const S9={SaleID:8,ShopCode:4,Amount:8,SaleNote:60};
const list12=()=>{const h=heap(['1','2','3','4','5','6']);['3','6','2'].forEach(h.del);h.add('x');h.add('y');return h.list.map(i=>i+1)};
const story13=how=>{const h=heap(['Ali','Bana','Cem','Dana','Esra'],how);h.del('Dana');h.add('Pia');h.del('Ali');h.del('Esra');h.add('Qays');h.add('Rana');return h.show().join(', ')};
const cl23=()=>{const r=[];for(let d=0;d<100;d++){r.push(['D',100]);for(let e=0;e<50;e++)r.push(['E',200])}return pack(r,4000)};
const E={
 'B8-1-1-1':()=>{const M=[{n:'Main memory',t:[0,.1],c:[1,99]},{n:'Magnetic disk',t:[5,20],c:[.02,.02]},{n:'Flash memory',t:[1/3,2],c:[.25,.25]}];const near=M.findIndex(m=>m.t[0]<=1&&1<=m.t[1]),cheap=M.reduce((a,m,i)=>m.c[0]<M[a].c[0]?i:a,0),lap=M.findIndex(m=>400/16>=m.c[0]&&400/16<=m.c[1]);const s=Q['B8-1-1-1'].parts.map(p=>p.sel);return [near,cheap,lap].map((k,i)=>s[i].indexOf(M[k].n))},
 'B8-1-3-1':()=>{const a=1e6/512,b=1e6/4000,c=KB*KB/512,d=KB*KB/(4*KB);return Math.abs(a-2000)<60&&b===250&&Math.abs(c-2000)<60&&Math.abs(d-250)<10?opt('B8-1-3-1','Either 250 or 2,000'):-1},
 'B8-1-3-2':()=>{const k=up(2/(8/2));return ['x','One'].indexOf('One')===k?1:-1},
 'B8-1-6-1':()=>opt('B8-1-6-1',String(16*KB-per(16*KB,100)*100)),
 'B8-1-8-1':()=>opt('B8-1-8-1',col(P,['PostalCode','Income'],pop,4*KB)+' blocks'),
 'B8-1-8-2':()=>opt('B8-1-8-2',rowb(P,pop,4*KB)+' blocks'),
 'B8-2-2-1':()=>{/* A in space 1, B in space 3, C in space 8 */const h=heap(['a','r','b','r1','r2','r3','r4','c']);['c','b','a'].forEach(h.del);const N={0:'Free space A',2:'Free space B',7:'Free space C'};return Q['B8-2-2-1'].parts.map((p,k)=>p.sel.indexOf(N[h.add('n'+k)]||'New block'))},
 'B8-2-4-1':()=>opt('B8-2-4-1',Math.round(100*(1-101/200)/10)*10+'%'),
 'B8-2-6-1':()=>per(8*KB,200)===per(8000,200)?opt('B8-2-6-1',f(per(8000,200))):-1,
 'B8-2-6-2':()=>{/* insert evenly until a second block appears */let n=0;const c=Array(13).fill(0);for(;;){const k=n%13;if(c[k]===40)break;c[k]++;n++}return opt('B8-2-6-2',f(n))},
 'B8-2-6-3':()=>opt('B8-2-6-3',f(up(1e6/40))),
 'B8-2-6-4':()=>{const B=hash([1,14,27],13,2);return eq(B[1],[[1,14],[27]])&&B.length===13?2:-1},
 'B8-2-C1':()=>{const h=heap(TB.person.rows.map(r=>r[0]).concat(['end']));h.del('end');const before=h.list.slice();h.del('472');const nm=i=>i===6?'A':i===1?'B':'?';return [before.length===1&&before[0]===6?Q['B8-2-C1'].parts[0].sel.indexOf('Free space A'):-1,Q['B8-2-C1'].parts[1].sel.indexOf('pointer → '+h.list.map(nm).join(' → '))]},
 'B8-3-2-1':()=>['first','','','','','sixth','','','','','eleventh'].indexOf('sixth')===IX.findIndex(e=>flightAt(e)==='1107')?opt('B8-3-2-1','The sixth entry'):-1,
 'B8-3-2-2':()=>{const v=IX.map(e=>e.v).concat(['MUC']).sort(),i=v.indexOf('MUC');return opt('B8-3-2-2',`Between the ${v[i-1]} and ${v[i+1]} index entries.`)},
 'B8-3-2-3':()=>opt('B8-3-2-3',String(per(4000,12+8))),
 'B8-3-2-4':()=>{const a=5*12+100*8,b=100*(12+8);return a<b?0:1},
 'B8-3-4-1':()=>opt('B8-3-4-1',f(200+1)),'B8-3-4-2':()=>opt('B8-3-4-2',f(1+1)),'B8-3-4-3':()=>opt('B8-3-4-3',f(2000)),
 'B8-3-6-1':()=>opt('B8-3-6-1',f(Math.round(1e8*400/GB/0.1))),
 'B8-3-6-2':()=>one(...Q['B8-3-6-2'].o.map(o=>strip(o)==='log2 '+f(1e8*20/8000))),
 'B8-3-8-1':()=>['Dense index','Sparse index','Primary index','Secondary index'].map((n,i)=>Q['B8-3-8-1'].parts[i].sel.indexOf(n)),
 'B8-3-10-4':()=>{/* price changed: delete and insert into a full block */const b=sortedInsert([['A','B','C','D'],['E','F','G','H']],'CC',4);return b.length===3},
 'B8-3-C1':()=>IX.findIndex(e=>flightAt(e)==='1154'),
 'X8A-1':()=>{const t=[micro({access:1e4,rate:.2},4000),micro({access:1e4,rate:.1},2000),micro({access:9900,rate:.1},4000),micro({access:1e4,rate:.2},2000)],m=Math.min(...t);return one(...t.map(x=>x===m))},
 'X8A-2':()=>{const d={access:1e4,rate:.1},l={access:100,rate:1},r=b=>Math.round(micro(d,b)/micro(l,b));return opt('X8A-2',`${r(8000)} times for the block and ${r(2*GB)} times for the file`)},
 'X8A-3':()=>one(...Q['X8A-3'].o.map(o=>/sends the same blocks/.test(o)&&o.includes(16/2+' pages'))),
 'X8A-4':()=>opt('X8A-4',f(new Set([5,5,9]).size*8*KB)),
 'X8A-6':()=>opt('X8A-6',f(need(1e4,150,8*KB))),
 'X8A-7':()=>need(6000,1365,4*KB)===2000?opt('X8A-7',f(need(6000,1366,4*KB))):-1,
 'X8A-8':()=>{/* [reads the description, all rows] */const q=[[0,1],[0,1],[1,0],[0,0]],before=q.map(([d,a])=>a?need(8000,2500,4096):1),after=q.map(([d,a])=>(a?need(8000,100,4096):1)+(d?1:0));return one(...q.map((_,i)=>after[i]>before[i]))},
 'X8A-9':()=>opt('X8A-9',f(col(S9,['ShopCode','Amount'],1e6,4096))+' by column and '+f(rowb(S9,1e6,4096))+' by row'),
 'X8A-10':()=>{let n=0;while(10000+n!==2000+5*n)n++;return opt('X8A-10',f(n))},
 'X8A-11':()=>opt('X8A-11',f(col(P,Object.keys(P),pop,4096))+' by column and '+f(rowb(P,pop,4096))+' by row'),
 'X8A-12':()=>eq(list12(),[3])?opt('X8A-12','Space 3, then the end of the table'):-1,
 'X8A-13':()=>opt('X8A-13',story13()),
 'X8A-14':()=>{const r=Q['X8A-14'].fig.tables[0].rows,N={};r.forEach(x=>N[x[0]]={v:+x[1],n:x[2]});let p='1',a=null;while(p!=='none'&&N[p].v<27){a=p;p=N[p].n}return opt('X8A-14',`Position ${a} gets 6, and position 6 gets ${p}`)},
 'X8A-15':()=>{let b=[[12,15,21,30,34,40]];[33,31,32,35].forEach(v=>b=sortedInsert(b,v,6));const n=b.map(x=>x.length);return opt('X8A-15',n.slice(0,-1).join(', ')+' and '+n[n.length-1]+' rows')},
 'X8A-16':()=>{const s=new Set();for(let t=4951;t<=5150;t++)s.add(dn((t-1)/100));return opt('X8A-16',String(s.size))},
 'X8A-17':()=>{const R=Q['X8A-17'].fig.tables[0].rows,run=g=>{const h=R.map((r,i)=>g(r)?i:-1).filter(i=>i>=0);return h.length>1&&h[h.length-1]-h[0]===h.length-1},asc=k=>R.every((r,i)=>!i||R[i-1][k]<=r[k]);if(!R.every((r,i)=>!i||R[i-1][1]+R[i-1][2]<=r[1]+r[2]))return 'rows are not sorted';return one(run(r=>r[1]==='Taif'),run(r=>r[2]==='Zaki'),asc(2),R.every((r,i)=>!i||+R[i-1][0]<=+r[0]))},
 'X8A-18':()=>{const B=hash(TB.seats.rows.map(r=>+r[0]),7,2);return opt('X8A-18',String(1+B[16%7].findIndex(b=>b.includes(16))))},
 'X8A-19':()=>opt('X8A-19',String(hash(TB.seats.rows.map(r=>+r[0]),7,2).reduce((s,c)=>s+c.length,0))),
 'X8A-20':()=>opt('X8A-20',up(12e5/1e3/40)+' and '+up(12e5/1e4/40)),
 'X8A-21':()=>{const k=Array.from({length:2000},(_,i)=>5*(i+1)),d=Q['X8A-21'].o.map(o=>deepest(hash(k,+o.split(' ')[1],50))),m=Math.min(...d);return one(...d.map(x=>x===m))},
 'X8A-22':()=>{/* worst case over all rows: by hash key the chain of one bucket, by another column every block in order */const B=hash(Array.from({length:9000},(_,i)=>i),900,10),all=[].concat(...B);let a=0;for(let k=0;k<9000;k++)a=Math.max(a,1+B[k%900].findIndex(b=>b.includes(k)));return opt('X8A-22',a+' and '+all.length)},
 'X8A-23':()=>opt('X8A-23',need(100,100,4000)+' and '+cl23().filter(b=>b.includes('D')).length),
 'X8A-25':()=>{const v=Q['X8A-25'].fig.table.rows.map(r=>+r[0]),b=[v.slice(0,3),v.slice(3,6),v.slice(6)];let k=0;b.forEach((x,i)=>{if(x[0]<=28)k=i});return v.includes(28)?-1:one(...Q['X8A-25'].o.map(o=>o.startsWith('Only the block that starts with '+b[k][0])))},
 'X8A-26':()=>opt('X8A-26',f(up(6400001/400))+' and '+f(up(up(6400001/40)/400))),
 'X8A-28':()=>flat(1e6,20,4000)===5000?opt('X8A-28',f(up((500*12+1e6*8)/4000))):-1,
 'X8A-29':()=>opt('X8A-29',sortedInsert([['ATL','DUB','FRA','HKG'],['LAX','ORD','PHL','SEA']],'GVA',4).map(b=>'('+b.join(', ')+')').join(' ')),
 'X8A-30':()=>{/* rows (OrderID, CustomerID), 3 in a block; delete a row in the middle */const T=[[1,7],[2,5],[3,7],[4,2],[5,9],[6,5]],bl=[T.slice(0,3),T.slice(3)],sp=b=>b.map(x=>x[0][0]).join(),de=b=>[].concat(...b).map(r=>r[1]+'@'+r[0]).sort().join(),b2=bl.map(b=>b.filter(r=>r[0]!==5));const s=sp(bl)!==sp(b2),d=de(bl)!==de(b2);return one(s&&d,d&&!s,s&&!d,!s&&!d)},
 'X8A-31':()=>{const ix=['ProductCode','Price','CityName'],up1=c=>ix.includes(c)?2:0;return opt('X8A-31',String(ix.length+up1('Price')+ix.length+up1('Color')))},
 'X8A-32':()=>{const s=new Set();for(let r=0;r<200000;r+=10)s.add(dn(r/20));return opt('X8A-32',f(100+s.size)+' and '+f(10000))},
 'X8A-33':()=>opt('X8A-33',Math.round(4e7*250/GB/.2)+' and '+Math.round(4e7*10/GB/.2)),
 'X8A-34':()=>lg(3000)===12?opt('X8A-34',String(lg(24000))):-1,
 'X8A-35':()=>{const b=Q['X8A-35'].fig.blocks;return opt('X8A-35',trace(b.length,m=>99<b[m][0]?-1:99>b[m][b[m].length-1]?1:0).join(', then '))},
 'X8A-36':()=>{const tb=2e6/per(4000,200),ib=flat(tb,10,4000);return opt('X8A-36',String(lg(ib)+1))},
 'X8A-37':()=>{/* no index on the column in WHERE and not unique: no early stop */const indexed=['LastName'],w='FirstName';return opt('X8A-37',f(scan(4000,b=>b===17,false,indexed.includes(w))))},
 'X8A-38':()=>opt('X8A-38',scan(500,b=>b===119,true)+' and '+scan(500,b=>b===119,false))
};
Object.keys(E).forEach(id=>{const q=Q[id];if(!q){bad(id,'no such item');return}let g;try{g=E[id]()}catch(e){bad(id,'check failed: '+e.message);return}ran++;const key=q.kind==='tf'?q.st[0].a:q.kind==='fill'?q.parts.map(p=>p.a):q.a;if(!eq(g,key))bad(id,'key '+JSON.stringify(key)+', computed '+JSON.stringify(g))});
/* ---- numbers in wrong options and in the explanations: [id, text that must be there, computed value(s)] ---- */
const has=(id,...v)=>{const q=Q[id],t=strip(JSON.stringify([q.why,q.idea,q.miss||q.parts,q.prompt,q.note,q.o]));v.forEach(x=>{nums++;const s=typeof x==='number'?f(x):x;if(!new RegExp('(^|[^0-9.,])'+s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![0-9]|[.,][0-9])').test(t))bad(id,'does not show '+s)})};
const wrong=(id,...v)=>v.forEach(x=>{nums++;const k=Q[id].o.indexOf(typeof x==='number'?f(x):x);if(k<0||k===Q[id].a)bad(id,'wrong option not reproduced: '+x)});
has('B8-1-1-1',400/16,up(1/.2),400/.02,.25*16);has('B8-1-3-1',1e6/8000+' bytes',1e6/2000);
has('B8-1-6-1',16*KB,per(16*KB,100),163*100);if(384-300!==84)bad('B8-1-6-1','three rows');
has('B8-1-8-1',per(4096,8),per(4096,5),need(pop,5,4096),need(pop,8,4096));wrong('B8-1-8-1','1954 blocks');
has('B8-1-8-2',33,per(4096,33),need(pop,100,4096));wrong('B8-1-8-2',need(pop,33,8*KB)+' blocks','3176 blocks');nums++;if(dn(pop/124)!==8064)bad('B8-1-8-2','8,064');
has('B8-2-6-3',100*40);has('B8-2-6-2',13*40+1,5*10+1);has('B8-3-6-2',1e8*400/8000);nums++;if(up(Math.log2(250000))!==18)bad('B8-3-6-2','18');
has('B8-3-2-3','204',dn(4000/12));has('B8-3-4-1',203);has('B8-3-10-3',up(250000*10/4000));
['666','799','140','698','552','1107','971','702','1154','803','1222','1001'].forEach((n,i)=>{nums++;if(flightAt(IX[i])!==n)bad('B8-3-C1','entry '+i);const m=Q['B8-3-C1'].miss[i];if(m&&(!m.why.includes('('+'abcdefghijkl'[i]+') is '+IX[i].v)||!m.why.includes('flight '+n)))bad('B8-3-C1','miss text '+i)});
has('X8A-1',Math.round(1e4+4000/1e8*1e6),Math.round(1e4+40000/1e8*1e6));has('X8A-2','10,000 + 80','100 + 8');wrong('X8A-2','10 times for the block and 93 times for the file');
wrong('X8A-4',300,2*4096,3*8192);wrong('X8A-6',flat(1e4,150,8192),dn(1e4/54),need(1e4,150,8000));has('X8A-6',185*54,54*150,8192-8100);
wrong('X8A-7',2000,2000+up(6000/4096),6000);has('X8A-7',3*1365,3*1366,4096-2*1366);nums++;if(per(4096,1366)!==2)bad('X8A-7','two rows');
has('X8A-8',per(4096,100));nums++;if(2500-2420+20!==100||per(4096,2500)!==1)bad('X8A-8','row sizes');
wrong('X8A-9',f(need(1e6,8,4096))+' by column and 19,608 by row','2,931 by column and '+f(need(1e6,12,4096))+' by row',f(col(S9,Object.keys(S9),1e6,4096))+' by column and 19,608 by row');has('X8A-9',per(4096,80),need(1e6,4,4096),need(1e6,620,4096));
wrong('X8A-10',8000,8000/5,10000/4);wrong('X8A-11','8,078 by column and '+f(3*8065)+' by row');has('X8A-11',need(1e6,20,4096));
wrong('X8A-12','Space 6, then the end of the table','Space 2, then the end of the table');nums+=2;{const a=heap(['1','2','3','4','5','6'],'by position'),b=heap(['1','2','3','4','5','6'],'old first');[a,b].forEach(h=>{['3','6','2'].forEach(h.del);h.add('x');h.add('y')});if(!eq(a.list,[5])||!eq(b.list,[1]))bad('X8A-12','wrong readings')}
wrong('X8A-13',story13('old first'));wrong('X8A-16',200,200/100,50000/100);has('X8A-16',4901,5000,5200);
wrong('X8A-18','5','4');{const B=hash(TB.seats.rows.map(r=>+r[0]),7,2);nums+=3;if([].concat(...B[2]).length!==5||up((1+TB.seats.rows.findIndex(r=>r[0]==='16'))/2)!==4||37%7!==2)bad('X8A-18','wrong readings');wrong('X8A-19','7',String(B.filter(c=>c[0].length).reduce((s,c)=>s+c.length,0)),String(8/2))}
wrong('X8A-20','1,200 and 120');nums++;if(up(12e6/1e4/40)!==30)bad('X8A-20','idea');
{const k=Array.from({length:2000},(_,i)=>5*(i+1));[[20,500,10,4],[25,400,8,5],[15,667,14,3],[11,182,4,11]].forEach(([m,r,b,u])=>{nums+=3;const B=hash(k,m,50),n=B.map(c=>c.reduce((s,x)=>s+x.length,0));if(Math.max(...n)!==r||deepest(B)!==b||n.filter(Boolean).length!==u)bad('X8A-21','modulo '+m+': '+[Math.max(...n),deepest(B),n.filter(Boolean).length])})}
wrong('X8A-23','3 and '+cl23().length);has('X8A-23',100+50*200,per(4000,100));
wrong('X8A-26','16,000 and 400',f(up(6400001/40))+' and '+f(up(up(6400001/40)/40)));has('X8A-26',160001);nums++;if(up(6400040/40)!==160001)bad('X8A-26','39 more rows');
wrong('X8A-28',1e6*12/4000,up(500*20/4000));has('X8A-28',8006000);wrong('X8A-32','20,100 and 10,000','1,100 and 10,000');has('X8A-32',20000,200000);
wrong('X8A-33','25 and 1','50 and '+(4e7/per(4000,250)*10/GB/.2),'50 and '+50/10);wrong('X8A-34',12*8,12+1,12+8);has('X8A-34',24000,'16,384','32,768');nums+=2;if(2**14!==16384||2**15!==32768)bad('X8A-34','powers');
wrong('X8A-36',8,250+1,lg(flat(2e6,10,4000))+1);has('X8A-36',1e5,250,5000);wrong('X8A-37',lg(60)+1,60+1,4000+60);
/* ---- the figures ---- */
const KIND={'db-store':['layout','heap','split','hash','index','binary'],'db-kit':['rows']};let figN=0;
QB.forEach(q=>[].concat(q.fig||[]).forEach(g=>{figN++;if(!(KIND[g.sys]||[]).includes(g.kind))bad(q.id,'figure kind '+g.sys+' '+g.kind);if(g.sys==='db-store'&&!g.ask)bad(q.id,'the figure would show the answer');[].concat(g.table||[],g.tables||[]).forEach(t=>{if(t.rows.some(r=>r.length!==t.cols.length))bad(q.id,'row length');if(t.pk&&t.pk.some(k=>!t.cols.includes(k)))bad(q.id,'key column')});if(g.kind==='binary'){const v=[].concat(...g.blocks);if(v.some((x,i)=>i&&v[i-1]>=x))bad(q.id,'entries not sorted')}}));
/* ---- form ---- */
if(/[\u2013\u2014]/.test(src))bad('file','a long dash');
const starts={};
QB.forEach(q=>{['id','sec','from','kind','form','src','ansFrom','prompt','why','idea','label'].forEach(k=>{if(q[k]==null||q[k]==='')bad(q.id,'no '+k)});
 if(!(q.sec>=1&&q.sec<=6))bad(q.id,'section');if(!/^[A-Za-z0-9-]+$/.test(q.id))bad(q.id,'id characters');if(/^Converted/.test(q.form)&&!q.orig)bad(q.id,'no orig');if(q.from==='new'&&(q.o.length!==4||new Set(q.o).size!==4))bad(q.id,'needs four different options');
 const ms=q.kind==='mcq'?[[q.o.length,q.a,q.miss]]:q.kind==='tf'?q.st.map(s=>[0,0,{0:s.miss}]):q.kind==='fill'?q.parts.map(p=>[p.sel.length,p.a,p.miss]):[];
 ms.forEach(([n,a,m])=>{for(let i=0;i<n;i++)if(i!==a&&!(m&&m[i]&&m[i].why&&m[i].tag))bad(q.id,'no miss for option '+i);if(n&&m&&m[a])bad(q.id,'miss on the right option');if(!n&&!(m[0]&&m[0].why))bad(q.id,'no miss')});
 ['why','idea'].forEach(k=>{const s=strip(q[k]).split(' ').slice(0,3).join(' ');(starts[s]=starts[s]||[]).push(q.id)});
 [].concat(...['prompt','why','idea','note'].map(k=>q[k]||[])).forEach(h=>{const o=(h.match(/<(p|b|i|ul|li|code|pre|sub|sup)\b/g)||[]).length,c=(h.match(/<\/(p|b|i|ul|li|code|pre|sub|sup)>/g)||[]).length;if(o!==c)bad(q.id,'tags do not match')})});
Object.keys(starts).filter(s=>starts[s].length>2).forEach(s=>console.log('  same opening "'+s+'": '+starts[s].join(' ')));
const X=QB.filter(q=>q.from==='new'),len=s=>strip(s).length,pos={},sec={};let lo=0,sh=0,much=[];
X.forEach(q=>{const l=q.o.map(len),r=l[q.a],o=l.filter((_,i)=>i!==q.a);if(r>Math.max(...o)){lo++;if(r>1.3*Math.max(...o))much.push(q.id)}if(r<Math.min(...o))sh++;pos['ABCD'[q.a]]=(pos['ABCD'[q.a]]||0)+1;sec[q.sec]=(sec[q.sec]||0)+1});
console.log(`${QB.length} items: ${QB.length-X.length} from the book, ${X.length} new. New per section ${JSON.stringify(sec)}. ${figN} figures.`);
console.log(`Right option alone longest ${lo}/${X.length} (${Math.round(100*lo/X.length)}%, chance 25%), alone shortest ${sh}, much longer: ${much.join(', ')||'none'}; positions ${JSON.stringify(pos)}.`);
console.log(`Computed ${ran} keys and ${nums} numbers in wrong options and explanations. Not computed (judgement or wording): ${QB.filter(q=>!E[q.id]).map(q=>q.id).join(' ')}`);
console.log(errs?errs+' problems':'No problems.');process.exit(errs?1:0);
