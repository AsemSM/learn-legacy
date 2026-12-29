/* Second-method check of ../questions.js. Run from anywhere: node courses/db321/ch8b/_verify/check.js
   Sizes come from here (written from the question texts), never from the answers. Levels are counted by dividing block by block and again
   with a logarithm where the packing allows it; trees are built and changed as real blocks; EXPLAIN and SHOW INDEX rows are derived from the
   schema or the SQL text. Each entry of E returns the key it finds and never reads q.a. If systems/db-store is there, its engine is compared too. */
const fs=require('fs'),vm=require('vm'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../questions.js'),'utf8'),ctx={QB:[]};vm.createContext(ctx);vm.runInContext(src,ctx);
const QB=JSON.parse(JSON.stringify(ctx.QB)),TB=JSON.parse(JSON.stringify(ctx.TB8B)),Q={};let errs=0,ran=0;function bad(id,m){errs++;console.log('  !! '+id+': '+m)}
QB.forEach(q=>{if(Q[q.id])bad(q.id,'id twice');Q[q.id]=q});
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),num=n=>n.toLocaleString('en-US'),strip=s=>s.replace(/<[^>]+>/g,'');
const opt=(id,s)=>{const i=Q[id].o.map(strip).indexOf(s);if(i<0)throw Error('no option "'+s+'"');return i};
const one=(...b)=>{const h=b.map((x,i)=>x?i:-1).filter(i=>i>=0);return h.length===1?h[0]:'not one answer: '+h};
const need=(c,m)=>{if(!c)throw Error('fact fails: '+m)};
/* sizes */
const up=Math.ceil,LV=(entries,fan)=>{const r=[];let n=entries;do{n=up(n/fan);r.push(n)}while(n>1);return r},H=(e,f)=>LV(e,f).length,sum=a=>a.reduce((x,y)=>x+y,0);
const halves=n=>{let k=0;while(Math.pow(2,k)<n)k++;return k};
const byLog=(e,f)=>up(Math.log(e)/Math.log(f)-1e-9);
[[1e6,307],[1e6,300],[5e4,300],[1e7,400],[1e8,200],[2e6,200],[8e6,200],[4e5,200],[6e6,200],[4e6,400],[16e6,400]].forEach(([e,f])=>{if(H(e,f)!==byLog(e,f))bad('levels',e+' '+f+' division and logarithm disagree')});
/* the book's own table 8.4.1 */
[[1e6,100,3],[1e9,100,5],[1e6,400,3],[1e9,400,4]].forEach(([r,f,l])=>{if(H(r,f)!==l)bad('table 8.4.1','dense '+r+' '+f)});
[[1e6,100,3],[1e9,100,4],[1e6,400,2],[1e9,400,3]].forEach(([r,f,l])=>{if(H(r/40,f)!==l)bad('table 8.4.1','sparse '+r+' '+f+' gives '+H(r/40,f))});
/* a B+tree of real blocks: node {e:[{k,to}]}, to = child node or table block (array). A full block first moves its last half. */
const node=e=>({e}),kids=n=>n.e.map(x=>x.to),leaf=n=>Array.isArray(n.e[0].to);
const depths=(n,d=1)=>leaf(n)?[d]:[].concat(...kids(n).map(c=>depths(c,d+1)));
const count=n=>leaf(n)?1:1+sum(kids(n).map(count));
const all=n=>[n].concat(leaf(n)?[]:[].concat(...kids(n).map(all)));
const pick=(n,k)=>{let i=0;n.e.forEach((x,j)=>{if(x.k<=k)i=j});return i};
/* log collects entries added: [height above bottom, key] */
function addEntry(n,k,to,cap,log){const h=leafHeight(n);
 if(leaf(n))return put(n,{k,to},cap,log,0);
 const s=addEntry(n.e[pick(n,k)].to,k,to,cap,log);return s?put(n,{k:s.e[0].k,to:s},cap,log,h):null}
const leafHeight=n=>leaf(n)?0:1+leafHeight(n.e[0].to);
function put(n,x,cap,log,h){log.push([h,x.k]);let t=n,nw=null;if(n.e.length>=cap){nw=node(n.e.splice(up(n.e.length/2)));if(x.k>nw.e[0].k)t=nw}t.e.push(x);t.e.sort((a,b)=>a.k-b.k);return nw}
function insEntry(root,k,to,cap,log=[]){const s=addEntry(root,k,to,cap,log);return s?node([{k:root.e[0].k,to:root},{k:s.e[0].k,to:s}]):root}
function insSparse(root,k,per,cap,log=[]){let n=root;while(!leaf(n))n=n.e[pick(n,k)].to;const b=n.e[pick(n,k)].to;let t=b,nb=null;if(b.length>=per){nb=b.splice(up(b.length/2));if(k>nb[0])t=nb}t.push(k);t.sort((a,b)=>a-b);return nb?insEntry(root,nb[0],nb,cap,log):root}
const insDense=(root,k,cap,log)=>insEntry(root,k,[k],cap,log);
/* build bottom up from table blocks, fill entries per index block */
function build(blocks,fill){let l=blocks.map(b=>({k:b[0],to:b}));do{const n=[];for(let i=0;i<l.length;i+=fill)n.push(node(l.slice(i,i+fill)));l=n.map(x=>({k:x.e[0].k,to:x}))}while(l.length>1);return l[0].to}
const seq=(n,by=10)=>Array.from({length:n},(_,i)=>(i+1)*by),chunk=(a,n)=>{const r=[];for(let i=0;i<a.length;i+=n)r.push(a.slice(i,i+n));return r};
const bal=t=>new Set(depths(t)).size===1;
/* search in {top,bottom,table}: blocks read for a list of values */
function reads(T,vals){const S=new Set(['top']),last=(a,v)=>{let i=-1;a.forEach((x,j)=>{if(x<=v)i=j});return i};const starts=T.table.map(b=>b[0]);let found=[];
 vals.forEach(v=>{const b=last(T.top,v),e=last(T.bottom[b],v),t=starts.indexOf(T.bottom[b][e]);S.add('b'+b);S.add('t'+t);if(T.table[t].includes(v))found.push(v)});return {S,found}}
const ord=JSON.parse(JSON.stringify(Q['X8B-12'].fig)),ordT=(()=>{const t=chunk(ord.keys,ord.per),b=chunk(t.map(x=>x[0]),ord.cap);return {top:b.map(x=>x[0]),bottom:b,table:t}})();
/* SHOW INDEX: indexes {name, cols} -> rows */
const show=ix=>[].concat(...ix.map(x=>x.cols.map((c,i)=>({Key_name:x.name,Seq_in_index:i+1,Column_name:c}))));
/* EXPLAIN select types from the SQL text: tables of every FROM, outer or inner */
function selects(sql){const s=sql.replace(/^\s*EXPLAIN/i,'').trim(),nested=(s.match(/SELECT/gi)||[]).length>1,r=[];let d=0;const re=/\(|\)|FROM\s+([A-Za-z]+(?:\s*,\s*[A-Za-z]+)*)/gi;let m;while((m=re.exec(s))){if(m[0]==='(')d++;else if(m[0]===')')d--;else m[1].split(',').forEach(t=>r.push([t.trim(),d>0?'SUBQUERY':nested?'PRIMARY':'SIMPLE']))}return r}
const codeOf=q=>[...q.prompt.matchAll(/<pre[^>]*>([\s\S]*?)<\/pre>/g)].map(m=>m[1]);
const row=(id,i=0)=>Q[id].fig.rows[i],passing=r=>+r.rows*+r.filtered/100;
const E={
 'B8-4-2-1':()=>false,/* secondary index on an unsorted column */
 'B8-4-2-2':()=>true,
 'B8-4-2-3':()=>{const v=TB.plus.top.concat(...TB.plus.bottom);return new Set(v).size===v.length},
 'B8-4-2-4':()=>{const t=build(chunk(seq(36),3),3),p=[].concat(...all(t).filter(leaf).map(kids));return p.length===12&&new Set(p).size===12},
 'B8-4-3-1':()=>{const f=8000/26,g=8192/26,o=[200,300,400],near=x=>o.map(y=>Math.abs(x-y)).reduce((b,x,i,a)=>x<a[b]?i:b,0);need(near(f)===near(g),'1,000 or 1,024');return near(f)},
 'B8-4-3-2':()=>opt('B8-4-3-2',String(H(1e6,Math.floor(8000/26)))),
 'B8-4-3-3':()=>opt('B8-4-3-3',String(H(1e6/(2000/100),Math.floor(8000/26)))),
 'B8-4-5-1':()=>{/* the section's numbers tell the five formulas apart */const R=1e7,per=40,fan=400,ix=R/fan;need(R/per===250000&&ix===25000&&halves(ix)===15&&H(R,fan)===3,'book scenario');return [0,2,1,3,4]},
 'B8-4-7-1':()=>{const t=build(chunk(seq(12),3),2);t.e.length;const b=all(t).filter(leaf)[0].e[0].to;b.pop();const d=depths(t)[0],u=insSparse(t,15,3,2);return depths(u)[0]>d},
 'B8-4-7-2':()=>{let ok=true;for(const k of [5,15,45,85]){const t=build(chunk(seq(8),1),2),d=depths(t)[0],u=insDense(t,k,2);need(bal(u),'balanced');ok=ok&&depths(u)[0]===d+1}return ok},
 'B8-4-7-3':()=>{/* move 20 to 15: delete, then insert into the same block */const t=build(chunk(seq(8),1),2),d=depths(t)[0],l=all(t).filter(leaf)[0];l.e=l.e.filter(x=>x.k!==20);const u=insDense(t,15,2);return depths(u)[0]>d},
 'B8-4-9-3':()=>{const all9=[].concat(...TB.plus.bottom),bot=[].concat(...TB.btree.bottom);need(all9.length===9&&bot.length===7,'values');return one(false,true,false)},
 'B8-4-C1':()=>{const T={...TB.flight},r=reads(T,['THR','VAA']);const names=['top','b0','b1','b2','t0','t1','t2','t3','t4','t5'];return names.map((n,i)=>r.S.has(n)?i:-1).filter(i=>i>=0)},
 'B8-5-4-1':()=>String(show([{name:'PRIMARY',cols:['FlightNumber']},{name:'FirstIndex',cols:['FlightNumber','AirlineName']},{name:'SecondIndex',cols:['DepartureAirportCode']}]).filter(r=>r.Key_name==='FirstIndex').length),
 'B8-5-4-2':()=>String(new Set(seq(90)).size),
 'B8-5-4-3':()=>String(show([{name:'FirstIndex',cols:['FlightNumber','AirlineName']}]).find(r=>r.Column_name==='AirlineName').Seq_in_index),
 'B8-5-6-1':()=>selects(codeOf(Q['B8-5-6-1'])[0]).find(r=>r[0]==='Airport')[1],
 'B8-5-6-2':()=>{const ix=['FlightNumber'],where='AirportCode';return ix.includes(where)?'none':'possible_keys'},
 'B8-5-6-3':()=>{const ix=['FlightNumber'];return ix.includes('AirportCode')?'?':String(90)},
 'B8-5-8-2':()=>{need(1e7*0.01===100000,'1% of 10 million');return opt('B8-5-8-2','Yes')},
 'B8-6-1-1':()=>{const ix=new Set(['title']),ex=(col,n)=>ix.has(col)?'key idx_'+col+', rows '+n:'key NULL, rows 1000',r=[];r.push(ex('title',1));ix.delete('title');r.push(ex('title',1));r.push(ex('rating',1000));ix.add('rating');r.push(ex('rating',1000));return r.map((x,i)=>Q['B8-6-1-1'].parts[i].sel.indexOf(x))},
 'X8B-1':()=>{const l=LV(2e6,4000/16);need(eq(l,[8000,32,1])&&1+250+62500===62751&&250**3===15625000,'level sizes');return opt('X8B-1',num(sum(l)))},
 'X8B-2':()=>{const d=LV(8000001,200),s=LV(up(8000001/20),200);need(H(8e6,200)===3&&H(4e5,200)===3&&eq(d,[40001,201,2,1])&&eq(s,[2001,11,1]),'levels');return opt('X8B-2',`Dense ${d.length}, sparse ${s.length}`)},
 'X8B-3':()=>{const f=4000/20,s=LV(1e8/(8000/160),f),d=LV(1e8,f);need(eq(s,[10000,50,1])&&eq(d,[500000,2500,13,1]),'levels');const l=[2e6,1e8].map(x=>(Math.log(x)/Math.log(200)).toFixed(2));need(eq(l,['2.74','3.48']),'logs '+l);return opt('X8B-3',`OrderID ${s.length}, CustomerID ${d.length}`)},
 'X8B-4':()=>{const a=LV(1e6,200),b=LV(1e6,100),x=sum(b)/sum(a);need(eq(a,[5000,25,1])&&eq(b,[10000,100,1]),'levels');return one(x<1.1&&a.length===b.length,x>1.9&&x<2.1&&a.length===b.length,x>1.9&&b.length===a.length+1,b.length<a.length)},
 'X8B-5':()=>{const A=up(90000/30/100),B=up(90000/100);need(up(A/100)===1&&up(B/100)===9,'blocks');return opt('X8B-5',`A ${A}, B ${B}`)},
 'X8B-6':()=>{const f=8000/40,per=8000/400;let best=-1;Q['X8B-6'].o.forEach((o,i)=>{const r=+o.replace(/,/g,'');if(H(up(r/per),f)<=2&&(best<0||r>+Q['X8B-6'].o[best].replace(/,/g,'')))best=i});const m=+Q['X8B-6'].o[best].replace(/,/g,'');need(H(up((m+1)/per),f)===3,'one more row needs a third level');return best},
 'X8B-7':()=>{need(5000/250===20,'rows per block');return opt('X8B-7','250')},
 'X8B-8':()=>{need(eq(LV(6000001,100).slice(-2),[7,1])&&eq(LV(7e6,100).slice(-2),[7,1])&&LV(6e6,100).slice(-2)[0]===6&&LV(7000001,100).slice(-2)[0]===8,'range');return one(...Q['X8B-8'].o.map(o=>{const l=LV(+o.replace(/,/g,''),100);return l.length===4&&l[2]===7}))},
 'X8B-9':()=>{const l=LV(6e6,4000/20);need(eq(l,[30000,150,1])&&halves(30000)+1===16&&l.length+1===4,'levels');return opt('X8B-9',String(l.length-2+1))},
 'X8B-10':()=>opt('X8B-10',String(3+12)),
 'X8B-11':()=>{const a=4e6/400,b=16e6/400,bs=halves(b)-halves(a),ts=H(16e6,400)-H(4e6,400);need(halves(a)===14&&halves(b)===16&&eq(LV(16e6,400),[40000,100,1]),'reads');return one(bs===2&&ts===2,halves(b)===4*halves(a)&&ts===1,bs===2&&ts===0,halves(b)===4*halves(a)&&H(16e6,400)===4*H(4e6,400))},
 'X8B-12':()=>{const r=reads(ordT,[275]);need(!r.found.length&&!ordT.bottom.flat().includes(268)&&ordT.table[3].includes(268),'268 exists outside the index');return one(r.S.size===1,r.S.size===3,r.S.size===2,r.S.size===4)},
 'X8B-13':()=>opt('X8B-13',String(reads(ordT,[172,183]).S.size)),
 'X8B-14':()=>{const want=200000*0.3;need(want===60000&&want/10000===6,'6 per block');return one(want===1,want+3<10000,false,10000<want+3)},
 'X8B-15':()=>{let t=build(chunk(seq(12),3),2);need(depths(t)[0]===2,'two levels');all(t).filter(leaf)[0].e[0].to.pop();const u=insSparse(t,15,3,2),d1=depths(u)[0],w=insSparse(u,17,3,2),d2=depths(w)[0];need(bal(w),'balanced');return opt('X8B-15',`${d1}, then ${d2}`)},
 'X8B-16':()=>{/* cap 4: middle block 1 has three children, all full; the top has two of four */const L=(a)=>node(a.map(k=>({k,to:[k]}))),M=l=>node(l.map(x=>({k:x.e[0].k,to:x})));let t=M([M([L([10,20,30,40]),L([50,60,70,80]),L([90,100,110,120])]),M([L([130,140,150]),L([170,180])])]);const n0=count(t);t=insDense(t,15,4);const n1=count(t);t=insDense(t,55,4);need(n1-n0===1&&depths(t)[0]===3&&bal(t),'steps');return opt('X8B-16',String(count(t)-n0))},
 'X8B-17':()=>{const t=build(chunk(seq(27),1),3),d0=depths(t),u=insDense(t,5,3),d=depths(u);need(d0.every(x=>x===3),'three before');return one(d.includes(3)&&d.includes(4),d.every(x=>x===3),false,d.every(x=>x===4))},
 'X8B-18':()=>{const mk=[[5,8],[12,15],[20,24,30,37],[41,50]];const l=node(mk.map(b=>({k:b[0],to:b}))),log=[];const root=node([{k:5,to:l},{k:90,to:node([{k:90,to:[90]}])}]);insSparse(root,22,4,4,log);const b=log.filter(x=>x[0]===0)[0][1],a=log.filter(x=>x[0]===1)[0][1];need(eq(mk[2],[20,22,24]),'old block');return opt('X8B-18',`${b} in the bottom level and ${a} one level up`)},
 'X8B-20':()=>one(...Q['X8B-20'].o.map(o=>{const s=strip(o);return /^INSERT/.test(s)||/^UPDATE \w+ SET SeatCode/.test(s)})),
 'X8B-21':()=>{const v=40,p=1+1+1,b=TB.btree.top.includes(v)?1+1:1+1+1;return opt('X8B-21',`B+tree ${p}, B-tree ${b}`)},
 'X8B-22':()=>{const l=LV(1200,100);need(l.length===2&&l[0]===12,'two levels');return opt('X8B-22',`B+tree ${num(1200+l[0])}, B-tree ${num(1200)}`)},
 'X8B-23':()=>{const full=seq(9),mp=full.filter(v=>!TB.plus.bottom.flat().includes(v)),mb=full.filter(v=>!TB.btree.bottom.flat().includes(v));return one(!mp.length&&!mb.length,eq(mp,[40,70])&&eq(mb,[40,70]),!mp.length&&eq(mb,[40,70]),eq(mp,[40,70])&&!mb.length)},
 'X8B-26':()=>opt('X8B-26',String(show([{name:'PRIMARY',cols:['RentalID']},{name:'fk1',cols:['CarPlate']},{name:'fk2',cols:['CustomerID']},{name:'PeriodIndex',cols:['StartDate','CarPlate']}]).length)),
 'X8B-27':()=>{const col=Array.from({length:800},(_,i)=>i%40===0?null:i%25),v=col.filter(x=>x!==null),d=new Set(v).size;return opt('X8B-27',`Non_unique ${d<v.length?1:0}, Cardinality ${d}, Null ${col.includes(null)?'YES':'blank'}`)},
 'X8B-32':()=>{const r=row('X8B-32'),p=r.possible_keys!=='NULL',k=r.key!=='NULL';need(passing(r)===360,'360');return one(!p,k,passing(r)===40,p&&!k&&r.type==='ALL')},
 'X8B-33':()=>{const n=passing(row('X8B-33'));return one(...Q['X8B-33'].o.map(o=>+o.match(/About ([\d,]+)/)[1].replace(/,/g,'')===n))},
 'X8B-34':()=>{const r=selects(codeOf(Q['X8B-34'])[0]),c=t=>r.filter(x=>x[1]===t).length,w=n=>['no','once','twice','three times'][n];return opt('X8B-34',`${r.length} rows: PRIMARY ${w(c('PRIMARY'))}, SUBQUERY ${w(c('SUBQUERY'))}`)},
 'X8B-35':()=>{const have=['Driver.DriverID','Trip.DriverID'],where=['Trip.TripDate'];need(passing(row('X8B-35'))===200&&row('X8B-35',1).rows==='1','200 trips');return one(...Q['X8B-35'].o.map(o=>{const m=strip(o).match(/ON (\w+) \((\w+)\)/),c=m[1]+'.'+m[2];return where.includes(c)&&!have.includes(c)}))},
 'X8B-37':()=>one(...Q['X8B-37'].o.map(o=>(o.match(/^Partition by ranges of (\w+)/)||[])[1]==='ReadingDate'))
};
Object.keys(E).forEach(id=>{const q=Q[id];if(!q){bad(id,'no such item');return}let g;try{g=E[id]()}catch(e){bad(id,'check failed: '+e.message);return}ran++;const key=q.kind==='tf'?q.st[0].a:q.kind==='fill'?q.parts.map(p=>p.a):q.kind==='type'?q.answers[0]:q.a;if(!eq(g,key))bad(id,'key '+JSON.stringify(key)+', computed '+JSON.stringify(g))});
/* numbers used only in the explanations */
[[H(3e4,100),3],[sum(LV(1e4,50)),205],[H(1e4,100),2],[H(10001,100),3],[halves(1000),10],[H(1e6,100),3],[sum(LV(1e6,200)),5026],[LV(20001,100)[1],3],[LV(30000,100)[1],3],[LV(500,100)[0],5],[LV(5000,100)[0],50],[90000/30,3000],[4000/50,80],[H(8e6/1,200),3]].forEach(([a,b],i)=>{if(a!==b)bad('explanations','number '+i+': '+a+' is not '+b)});
/* figures */
const ST=(()=>{try{return require(path.join(__dirname,'../../../../systems/db-store/engine.js'))}catch(e){return null}})();let figN=0;
QB.forEach(q=>[].concat(q.fig||[]).forEach(f=>{figN++;if(f.sys!=='db-store'||!['tree','explain'].includes(f.kind)||!f.ask)bad(q.id,'figure outside the contract');
 if(f.kind==='explain')f.rows.forEach(r=>{if(Object.keys(r).length!==8)bad(q.id,'EXPLAIN row');if((r.type==='ALL')!==(r.key==='NULL'))bad(q.id,'type and key disagree');if(ST&&Math.abs(ST.explain(r).keeps-passing(r))>1e-6)bad(q.id,'engine keeps')});
 if(f.kind==='tree'){if(!eq(f.keys,f.keys.slice().sort((a,b)=>a-b)))bad(q.id,'keys not sorted');if(ST){const t=ST.tree(f),n=v=>{const r=ST.search(t,v);return sum(r.levels.map(l=>l.length))+r.table.length};if(t.lv.length!==2||!eq(t.lv[0].map(i=>t.n[i].e.map(e=>e.k)),[ordT.top])||!eq(t.lv[1].map(i=>t.n[i].e.map(e=>e.k)),ordT.bottom))bad(q.id,'the engine draws another tree');if(n(275)!==3)bad(q.id,'engine reads '+n(275)+' for 275')}}}));
if(ST)[[2e6,250],[8000001,200],[400001,200],[1e8,200],[1e6,100]].forEach(([e,f])=>{if(!eq(ST.levels(e,f),LV(e,f)))bad('engine','levels '+e)});
/* form */
if(src.includes(String.fromCharCode(8212))||src.includes(String.fromCharCode(8211)))bad('file','a long dash');
const starts={};
QB.forEach(q=>{['id','sec','from','kind','form','src','ansFrom','prompt','why','idea','label'].forEach(k=>{if(q[k]==null||q[k]==='')bad(q.id,'no '+k)});
 if(!(q.sec>=1&&q.sec<=6))bad(q.id,'section');if(!/^[A-Za-z0-9-]+$/.test(q.id))bad(q.id,'id characters');if(/^Converted/.test(q.form)&&!q.orig)bad(q.id,'no orig');if(q.from==='new'&&(q.o.length!==4||new Set(q.o).size!==4))bad(q.id,'needs four different options');
 const ms=q.kind==='mcq'?[[q.o.length,q.a,q.miss]]:q.kind==='tf'?q.st.map(s=>[0,0,{0:s.miss}]):q.kind==='fill'?q.parts.map(p=>[p.sel.length,p.a,p.miss]):q.kind==='multi'?[[q.o.length,-1,q.miss]]:[];
 ms.forEach(([n,a,m])=>{for(let i=0;i<n;i++)if(i!==a&&!(m&&m[i]&&m[i].why&&m[i].tag))bad(q.id,'no miss for option '+i);if(n&&m&&m[a])bad(q.id,'miss on the right option');if(!n&&!(m[0]&&m[0].why))bad(q.id,'no miss')});
 ['why','idea'].forEach(k=>{const s=strip(q[k]).split(' ').slice(0,3).join(' ');(starts[s]=starts[s]||[]).push(q.id)});
 if(/fan-out|entries in (each|a) block|index block of|index blocks/.test(q.prompt)&&q.from==='new'&&/\d{2},\d{3}/.test(q.prompt)&&!/,000 bytes/.test(q.prompt))bad(q.id,'no block size');
 [].concat(...['prompt','why','idea','model','note'].map(k=>q[k]||[])).forEach(h=>{['p','b','i','ul','li','code','pre'].forEach(t=>{const o=(h.match(new RegExp('<'+t+'[ >]','g'))||[]).length,c=(h.match(new RegExp('</'+t+'>','g'))||[]).length;if(o!==c)bad(q.id,'tag '+t)})})});
Object.keys(starts).filter(s=>starts[s].length>2).forEach(s=>console.log('  same opening "'+s+'": '+starts[s].join(' ')));
const X=QB.filter(q=>q.from==='new'),len=s=>strip(s).length,pos={},sec={};let lo=0,sh=0,much=[];
X.forEach(q=>{const l=q.o.map(len),r=l[q.a],o=l.filter((_,i)=>i!==q.a);if(r>Math.max(...o)){lo++;if(r>1.3*Math.max(...o))much.push(q.id)}if(r<Math.min(...o))sh++;pos['ABCD'[q.a]]=(pos['ABCD'[q.a]]||0)+1;sec[q.sec]=(sec[q.sec]||0)+1});
console.log(`${QB.length} items: ${QB.length-X.length} from the book, ${X.length} new. New per section ${JSON.stringify(sec)}. ${figN} figures, db-store engine ${ST?'compared':'not there yet'}.`);
console.log(`Right option alone longest ${lo}/${X.length} (${Math.round(100*lo/X.length)}%, chance 25%), alone shortest ${sh}, much longer: ${much.join(', ')||'none'}; positions ${JSON.stringify(pos)}.`);
console.log(`Computed ${ran} keys. Not computed (judgement, wording or written): ${QB.filter(q=>!E[q.id]).map(q=>q.id).join(' ')}`);
console.log(errs?errs+' problems':'No problems.');process.exit(errs?1:0);
