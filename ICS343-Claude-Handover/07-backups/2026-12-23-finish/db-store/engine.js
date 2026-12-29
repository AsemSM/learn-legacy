/* db-store engine: every number and every path in the chapter 8 figures. Pure, runs in node. */
var STE=(function(){
var X={};
function fail(m){throw new Error('db-store: '+m)}
function num(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,',')}X.num=num;
function pl(n,w){return num(n)+' '+w+(n===1?'':'s')}X.pl=pl;
X.list=function(a,w){a=a.map(String);return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' '+(w||'and')+' '+a[a.length-1]};
/* values are compared as numbers when both are numbers, else as words */
function cmp(a,b){var x=+a,y=+b;if(String(a).trim()!==''&&String(b).trim()!==''&&!isNaN(x)&&!isNaN(y))return x-y;a=String(a);b=String(b);return a<b?-1:a>b?1:0}X.cmp=cmp;
function chunk(a,n){var o=[];for(var i=0;i<a.length;i+=n)o.push(a.slice(i,i+n));return o}X.chunk=chunk;
function sorted(a,f){return a.map(function(v,i){return [v,i]}).sort(function(p,q){return cmp(f?f(p[0]):p[0],f?f(q[0]):q[0])||p[1]-q[1]}).map(function(p){return p[0]})}X.sorted=sorted;
function at(t,c){var i=t.cols.indexOf(c);if(i<0)fail('no column '+c+' in '+(t.name||'the table'));return i}X.at=at;
function up(x){return Math.ceil(x-1e-9)}

/* ---------- blocks ---------- */
X.fit=function(block,row){if(!(row>0&&block>=row))fail('a row of '+row+' bytes does not fit in a block of '+block);var n=Math.floor(block/row);return {rows:n,unused:block-n*row,used:n*row}};
X.blocks=function(count,row,block){return Math.ceil(count/X.fit(block,row).rows)};
X.flat=function(count,row,block){return up(count*row/block)};
X.units=function(o){if(o.block%o.page||o.block%o.sector)fail('pages and sectors must fill the block');return {pages:o.block/o.page,sectors:o.block/o.sector,read:Math.ceil((o.need||1)*o.page/o.block)}};
X.layout=function(o){var B=o.blockBytes,w=o.cols.reduce(function(s,c){return s+c.bytes},0),row=X.blocks(o.count,w,B),cs=o.cols.map(function(c){return {name:c.name,bytes:c.bytes,per:X.fit(B,c.bytes).rows,blocks:X.blocks(o.count,c.bytes,B)}});
  return {width:w,per:X.fit(B,w).rows,row:row,cols:cs,queries:(o.queries||[]).map(function(q){var u=cs.filter(function(c){return q.cols.indexOf(c.name)>=0});if(u.length!==q.cols.length)fail('unknown column in query '+q.label);return {label:q.label,cols:q.cols,one:!!q.one,byRow:q.one?1:row,byCol:q.one?u.length:u.reduce(function(s,c){return s+c.blocks},0)}})}};

/* ---------- table structures ---------- */
/* slots hold a row or null; list = free slots, first one is filled next, the end of the table is always last */
X.heap=function(t,ops){var S=t.rows.slice(),L=[],log=[];(ops||[]).forEach(function(op){
    if(op.del!=null){var i=-1;S.forEach(function(r,k){if(r&&String(r[0])===String(op.del))i=k});if(i<0)fail('no row '+op.del);S[i]=null;L.unshift(i);log.push({op:'del',slot:i,key:String(op.del)})}
    else{var reused=L.length>0,j=reused?L.shift():S.length;S[j]=op.add;log.push({op:'add',slot:j,key:String(op.add[0]),reused:reused})}});
  return {slots:S,list:L.concat([S.length]),log:log}};
X.linkInsert=function(t,by,row){var c=at(t,by),R=sorted(t.rows,function(r){return r[c]}),k=0;while(k<R.length&&cmp(R[k][c],row[c])<=0)k++;
  return {rows:R,pos:k,moved:R.length-k,links:k?2:1,order:R.slice(0,k).map(function(_,i){return i}).concat([R.length]).concat(R.slice(k).map(function(_,i){return i+k})),after:R.slice(0,k).concat([row]).concat(R.slice(k))}};
X.splitBlock=function(vals,v,cap){var a=sorted(vals);if(a.length>cap)fail('more values than the block holds');if(a.length<cap)return {split:false,left:sorted(a.concat([v])),right:[]};
  var h=Math.ceil(a.length/2),l=a.slice(0,h),r=a.slice(h),toR=cmp(v,r[0])>=0;return {split:true,mid:[l,r],into:toR?1:0,left:toR?l:sorted(l.concat([v])),right:toR?sorted(r.concat([v])):r}};
X.mod=function(k,n){k=+k;if(isNaN(k))fail('the hash key must be a number');return {q:Math.floor(k/n),r:k%n}};
X.hash=function(rows,n,cap,c){var b=[];for(var i=0;i<n;i++)b.push([]);rows.forEach(function(r){b[X.mod(r[c||0],n).r].push(r)});return {chains:b.map(function(x){var y=chunk(x,cap);return y.length?y:[[]]}),longest:Math.max.apply(null,b.map(function(x){return Math.max(1,Math.ceil(x.length/cap))}))}};
X.hashRead=function(h,k,n,c){var r=X.mod(k,n).r,ch=h.chains[r];for(var i=0;i<ch.length;i++)if(ch[i].some(function(x){return String(x[c||0])===String(k)}))return {bucket:r,blocks:i+1,found:true};return {bucket:r,blocks:ch.length,found:false}};
X.cluster=function(o){var a=at(o.left,o.key),b=at(o.right,o.key),out=[];sorted(o.left.rows,function(r){return r[a]}).forEach(function(l){out.push({t:0,row:l,k:l[a]});o.right.rows.forEach(function(r){if(r[b]===l[a])out.push({t:1,row:r,k:l[a]})})});
  if(out.length!==o.left.rows.length+o.right.rows.length)fail('a row of '+o.right.name+' matches no row of '+o.left.name);
  var B=chunk(out,o.cap);function has(f){return B.map(function(x,i){return x.some(f)?i:-1}).filter(function(i){return i>=0})}
  return {blocks:B,has:has,alone:[Math.ceil(o.left.rows.length/o.cap),Math.ceil(o.right.rows.length/o.cap)]}};

/* ---------- a single-level index ---------- */
/* blocks that can hold v when only the first value of each block is known */
function cand(F,v,uniq){var o=[];F.forEach(function(f,i){var n=F[i+1];if(cmp(f,v)<=0&&(n===undefined||(uniq?cmp(n,v)>0:cmp(n,v)>=0)))o.push(i)});return o}X.cand=cand;
X.index=function(o){var t=o.table,c=at(t,o.on),sp=o.kind==='sparse',R=sp?sorted(t.rows,function(r){return r[c]}):t.rows,B=chunk(R,t.cap),E;
  if(sp)E=B.map(function(b,i){return {k:b[0][c],to:[{b:i,r:0}]}});
  else{E=[];B.forEach(function(b,i){b.forEach(function(r,j){E.push({k:r[c],to:[{b:i,r:j}]})})});E=sorted(E,function(e){return e.k});
    if(o.group){var G=[];E.forEach(function(e){var l=G[G.length-1];if(l&&l.k===e.k)l.to=l.to.concat(e.to);else G.push({k:e.k,to:e.to})});E=G}}
  return {kind:sp?'sparse':'dense',c:c,rows:R,blocks:B,entries:E,per:o.per||E.length,ib:chunk(E,o.per||E.length)}};
/* an index scan reads index blocks in order until the values pass v */
X.lookup=function(I,v,uniq){var K=I.entries.map(function(e){return e.k}),hit=[],tb,last,rows=[],i;
  if(I.kind==='sparse'){hit=cand(K,v,uniq);tb=hit.slice()}else{K.forEach(function(k,j){if(cmp(k,v)===0)hit.push(j)});tb=[];hit.forEach(function(j){I.entries[j].to.forEach(function(p){if(tb.indexOf(p.b)<0)tb.push(p.b)})});tb.sort(function(a,b){return a-b})}
  var stop=K.length-1;for(i=0;i<K.length;i++)if(cmp(K[i],v)>0){stop=i;break}if(uniq&&hit.length&&I.kind==='dense')stop=hit[hit.length-1];last=Math.floor(stop/I.per);
  tb.forEach(function(b){I.blocks[b].forEach(function(r,j){if(cmp(r[I.c],v)===0)rows.push({b:b,r:j})})});
  var ib=[];for(i=0;i<=last;i++)ib.push(i);return {entries:hit,index:ib,table:tb,rows:rows,count:ib.length+tb.length,extra:hit.length>0&&last>Math.floor(hit[hit.length-1]/I.per)}};
X.halves=function(n){var o=[n];while(n>1){n=Math.ceil(n/2);o.push(n)}return o};
X.log2=function(n){return up(Math.log(n)/Math.LN2)};
X.binary=function(B,v){var f=0,l=B.length-1,S=[];while(f<=l){var m=Math.floor((f+l)/2),b=B[m],s={first:f,mid:m,last:l};S.push(s);if(cmp(v,b[0])<0){s.move='left';l=m-1}else if(cmp(v,b[b.length-1])>0){s.move='right';f=m+1}else{s.move=b.some(function(x){return cmp(x,v)===0})?'found':'absent';return S}}return S};

/* ---------- multi-level index and B+ tree ---------- */
/* nodes live in T.n by id; T.lv = levels of ids, top first; T.tb = table block ids in order. An entry is {k,to}. */
function clone(T){return JSON.parse(JSON.stringify(T))}
X.tree=function(o){if(!o.keys||!(o.per>0)||!(o.cap>1))fail('a tree needs keys, per and a cap of at least 2');var T={n:{},lv:[],tb:[],per:o.per,cap:o.cap,dense:!!o.dense,id:0};function node(x){var i='n'+(T.id++);T.n[i]=x;return i}
  chunk(o.dense?o.keys.slice():sorted(o.keys),o.per).forEach(function(r){T.tb.push(node({r:r}))});
  var E=[];T.tb.forEach(function(b){if(o.dense)T.n[b].r.forEach(function(k){E.push({k:k,to:b})});else E.push({k:T.n[b].r[0],to:b})});if(o.dense)E=sorted(E,function(e){return e.k});
  for(;;){var L=chunk(E,o.cap).map(function(e){return node({e:e})});T.lv.unshift(L);if(L.length===1)break;E=L.map(function(i){return {k:T.n[i].e[0].k,to:i}})}return T};
X.search=function(T,v,uniq){var D=T.lv.length,cur=[T.lv[0][0]],L=[],P=[],tb=[];
  for(var d=0;d<D;d++){L.push(cur);var nx=[],bottom=d===D-1,F=[],own=[];
    T.lv[d].forEach(function(id){T.n[id].e.forEach(function(e,i){F.push(e.k);own.push([id,i,e.to])})});
    var W=bottom&&T.dense?F.map(function(k,i){return cmp(k,v)===0?i:-1}).filter(function(i){return i>=0}):cand(F,v,uniq);
    W.forEach(function(i){if(cur.indexOf(own[i][0])<0)return;P.push(own[i][0]+'.'+own[i][1]);if(nx.indexOf(own[i][2])<0)nx.push(own[i][2])});if(bottom)tb=nx;else cur=nx;if(!nx.length)break}
  return result(T,v,L,P,tb)};
function result(T,v,L,P,tb){tb=T.tb.filter(function(b){return tb.indexOf(b)>=0});var rows=0,ir=L.reduce(function(s,a){return s+a.length},0);tb.forEach(function(b){T.n[b].r.forEach(function(k){if(cmp(k,v)===0)rows++})});
  return {ids:L,tids:tb,path:P,levels:L.map(function(a,d){return a.map(function(i){return T.lv[d].indexOf(i)})}),table:tb.map(function(b){return T.tb.indexOf(b)}),found:rows>0,rows:rows,indexReads:ir,count:ir+tb.length}}
X.insert=function(T0,v){var T=clone(T0),S=[],D;function node(x){var i='n'+(T.id++);T.n[i]=x;return i}
  function snap(step,say,lit){S.push({tree:clone(T),step:step,say:say,lit:lit||[]})}
  function lvName(d){return T.lv.length===1?'the index block':d===0?'the top block':d===T.lv.length-1?'the bottom-level block':'the block at level '+(d+1)}
  function lower(k,to){T.lv.slice(0,to).forEach(function(l){var e=T.n[l[0]].e[0];if(cmp(k,e.k)<0)e.k=k})}
  function put(a,e){var k=0;while(k<a.length&&cmp(a[k].k,e.k)<=0)k++;a.splice(k,0,e)}
  var tb,E,i=0;
  if(T.dense){tb=T.tb[T.tb.length-1];if(T.n[tb].r.length>=T.per){tb=node({r:[]});T.tb.push(tb)}T.n[tb].r.push(v);E={k:v,to:tb};snap('row',v+' goes into the first free space of the table. A dense index has an entry for every row, so an entry for '+v+' must go into the bottom level.',[tb])}
  else{T.tb.forEach(function(b,j){if(cmp(T.n[b].r[0],v)<=0)i=j});tb=T.tb[i];var r=T.n[tb].r,low=cmp(v,r[0])<0;
    if(r.length<T.per){T.n[tb].r=sorted(r.concat([v]));if(low)lower(v);snap('row',v+' goes into table block '+i+', which has a free space, so no block splits and the index needs no new entry.'+(low?' '+v+' is now the first value in the table, so the first entry on every level becomes '+v+'.':''),[tb]);return S}
    var h=Math.ceil(r.length/2),b2=node({r:r.slice(h)});T.n[tb].r=r.slice(0,h);T.tb.splice(i+1,0,b2);var toNew=cmp(v,T.n[b2].r[0])>=0,to=toNew?b2:tb;T.n[to].r=sorted(T.n[to].r.concat([v]));if(low)lower(v);
    E={k:T.n[b2].r[0],to:b2};snap('table','Table block '+i+' is full, so its last '+(r.length-h===1?'row moves':num(r.length-h)+' rows move')+' to a new block, and '+v+' goes into '+(toNew?'the new block':'the space left behind')+'. The new block starts with '+E.k+', so the index needs an entry for '+E.k+'.',[tb,b2])}
  /* carry the entry up until a block has room */
  for(D=T.lv.length-1;D>=0;D--){var L=T.lv[D],p=0;L.forEach(function(id,j){if(cmp(T.n[id].e[0].k,E.k)<=0)p=j});
    /* equal values can fill several blocks: the entry belongs right after its left neighbour */
    if(!T.dense||D<T.lv.length-1){var prev=D===T.lv.length-1?T.tb[T.tb.indexOf(E.to)-1]:T.lv[D+1][T.lv[D+1].indexOf(E.to)-1];L.forEach(function(id,j){T.n[id].e.forEach(function(x){if(x.to===prev)p=j})})}
    var id=L[p],e=T.n[id].e,name=lvName(D),was=E,ks=e.slice(),pos;if(cmp(E.k,e[0].k)<0)lower(E.k,D);
    if(prev!==undefined&&(!T.dense||D<T.lv.length-1)){pos=ks.map(function(x){return x.to}).indexOf(prev)+1}else{pos=0;while(pos<ks.length&&cmp(ks[pos].k,E.k)<=0)pos++}
    if(e.length<T.cap){e.splice(pos,0,E);snap('entry','The entry '+E.k+' goes into '+name+', which has a free space, so nothing above it changes.',[id]);return S}
    var hh=Math.ceil(e.length/2),mv=e.length-hh,second=pos>hh,n2=node({e:e.slice(hh)});T.n[id].e=e.slice(0,hh);if(second)T.n[n2].e.splice(pos-hh,0,E);else T.n[id].e.splice(pos,0,E);L.splice(p+1,0,n2);E={k:T.n[n2].e[0].k,to:n2};
    var Name=name.charAt(0).toUpperCase()+name.slice(1);
    if(D===0){var top=node({e:[{k:T.n[id].e[0].k,to:id},E]});T.lv.unshift([top]);snap('top',Name+' is full, so its last '+(mv===1?'entry moves':num(mv)+' entries move')+' to a new block and '+was.k+' goes into '+(second?'the new block':'the first one')+'. The top level must be one block, so a new top block is added above these two, with the entries '+T.n[top].e[0].k+' and '+E.k+'. Every path is now one block longer, and all paths still have the same length.',[top]);return S}
    snap('split',Name+' is full, so its last '+(mv===1?'entry moves':num(mv)+' entries move')+' to a new block, and '+was.k+' goes into '+(second?'the new block':'the first one')+'. The new block starts with '+E.k+', so the level above needs an entry for '+E.k+'.',[id,n2])}
  return S};
/* the same rows in a B-tree of two levels: a value kept in the top block points to its table block and is not repeated below */
X.btree=function(o){var P=X.tree(o),B=[];P.lv[P.lv.length-1].forEach(function(i){B=B.concat(P.n[i].e)});var T={n:{},lv:[[],[]],tb:P.tb,per:o.per,cap:o.cap,dense:P.dense,b:true},top=[],i=0,q=0;P.tb.forEach(function(b){T.n[b]=P.n[b]});
  while(i<B.length){var left=B.length-i,take=Math.min(o.cap,left);if(left===o.cap+1)take=o.cap-1;var id='b'+(q++);T.n[id]={e:B.slice(i,i+take)};T.lv[1].push(id);top.push({to:id});i+=take;if(i<B.length){top.push(B[i]);i++}}
  if(top.length<3)fail('too few values for a B-tree of two levels');if((top.length-1)/2>o.cap)fail('a B-tree of two levels cannot hold this many values with '+o.cap+' in a block');T.n.top={e:top};T.lv[0]=['top'];return T};
X.bsearch=function(T,v){var e=T.n.top.e,L=[['top']],P=[],tb=[],i=0,eq=-1;e.forEach(function(x,j){if(x.k===undefined)return;if(cmp(x.k,v)===0&&eq<0)eq=j;if(cmp(x.k,v)<0)i=j+1});
  if(eq>=0){P.push('top.'+eq);tb=[e[eq].to]}
  else{var sub=e[i].to,se=T.n[sub].e,c=cand(se.map(function(x){return x.k}),v,true);P.push('top.'+i);L.push([sub]);if(c.length){P.push(sub+'.'+c[0]);tb=[se[c[0]].to]}else if(i>0){P.push('top.'+(i-1));tb=[e[i-1].to]}}
  return result(T,v,L,P,tb)};

/* ---------- sizes and cost ---------- */
X.levels=function(entries,fan){if(!(fan>1))fail('fan-out must be above 1');var o=[],n=entries;do{n=up(n/fan);o.push(n)}while(n>1);return o};
X.logLevels=function(entries,fan){return Math.max(1,up(Math.log(entries)/Math.log(fan)))};
X.sizes=function(o){var fan=o.fanout||Math.floor(o.blockBytes/o.entry),per=o.perTable||Math.floor(o.blockBytes/o.rowBytes),tb=up(o.rows/per);return {fan:fan,per:per,table:tb,dense:X.levels(o.rows,fan),sparse:X.levels(tb,fan)}};
X.cost=function(o){var s=X.sizes(o),ix=s.dense[0];return {fan:s.fan,per:s.per,table:s.table,index:ix,binary:X.log2(ix),multi:s.dense.length,multiSparse:s.sparse.length,reads:{table:s.table,index:ix+1,binary:X.log2(ix)+1,multi:s.dense.length+1}}};
/* at worst every matching row sits in a different table block */
X.scan=function(o,hits){var c=X.cost(o),ix=o.index==='single'?c.index:c.multi,t=Math.min(hits,c.table);return {table:c.table,index:ix+t,ix:ix,tb:t,ratio:hits/o.rows,better:ix+t<c.table?'index':'table',cross:c.table-ix,crossRatio:(c.table-ix)/o.rows}};
X.bits=function(t,col,v){var c=at(t,col);return t.rows.map(function(r){return String(r[c])===String(v)?1:0})};
X.values=function(t,col){var c=at(t,col),o=[];t.rows.forEach(function(r){if(o.indexOf(r[c])<0)o.push(r[c])});return sorted(o)};
X.combine=function(a,b,op){return a.map(function(x,i){return op==='OR'?x|b[i]:x&b[i]})};

/* ---------- EXPLAIN and SHOW INDEX in words ---------- */
function none(v){return v==null||v===''||v==='NULL'}X.none=none;
/* true when the index is searched again for every row of another table */
X.each=function(r){return /^(eq_)?ref$/.test(r.type)&&r.ref!=='const'};
X.explain=function(r){var full=r.type==='ALL';if(full!==none(r.key))fail('row '+r.table+': type '+r.type+' does not go with key '+(none(r.key)?'NULL':r.key));return {how:full?'table scan':'index',reads:+r.rows,keeps:+r.rows*+r.filtered/100}};
var TY={ALL:'the whole table is read, which is a table scan',range:'only a range of the index is read, for a condition such as BETWEEN, LIKE or IN',eq_ref:'one row is read for each combination of rows from the other tables',ref:'the index is used to read every row with one matching value',const:'at most one row can match',index:'the whole index is read'};
var SE={SIMPLE:'the query has no subquery and no union',PRIMARY:'this table is read by the outer query',SUBQUERY:'this table is read by the inner query'};
X.readCell=function(r,c){var v=r[c],T=r.table||r.Table;switch(c){
  case 'select_type':return SE[v]||'the kind of query';case 'table':return 'this row describes how '+v+' is read';case 'type':return TY[v]||'how the rows of '+T+' are found';
  case 'possible_keys':return none(v)?'no index could help find these rows':'the indexes that could be used are '+X.list(String(v).split(/[\s,]+/));
  case 'key':return none(v)?'no index was chosen, so the table is scanned':'the index the database chose is '+v;
  case 'ref':return none(v)?'no value is looked up in an index':v==='const'?'the index is searched for a constant written in the query':'the index is searched for the value of '+v;
  case 'rows':return 'about '+pl(+v,'row')+' of '+T+' will be read'+(X.each(r)?' each time the index is searched':'');
  case 'filtered':return 'about '+(+v)+'% of the rows read pass the WHERE clause'+(+r.rows>1?', which is about '+num(+r.rows*+v/100)+' of '+num(+r.rows):'');
  case 'Table':return 'the index belongs to '+v;case 'Non_unique':return +v?'the same value may appear in several rows':'no value can appear twice';
  case 'Key_name':return v==='PRIMARY'?'this is the index made for the primary key':'this is the name of the index';case 'Seq_in_index':return 'this is column number '+v+' of the index';
  case 'Column_name':return 'the indexed column is '+v;case 'Cardinality':return 'the column has '+pl(+v,'different value');case 'Null':return none(v)?'NULL is not allowed in this column':'NULL is allowed in this column';
  case 'Index_type':return 'the index is a B+ tree, which MySQL calls BTREE'}return ''};

/* ---------- the same rows in four structures ---------- */
/* a block is {a:true} for a block of the second table alone, and holds rows {k:number, g:airline} or {al:airline} */
X.STRUCT=['heap','sorted','hash','cluster'];
X.structures=function(o){var cap=o.cap,fl=o.rows.map(function(r){return {k:r[0],g:r[1]}}),al=X.values({cols:['a'],rows:fl.map(function(r){return [r.g]})},'a'),A={a:true,rows:al.map(function(g){return {al:g}})},mix=[];
  al.forEach(function(g){mix.push({al:g});sorted(fl.filter(function(r){return r.g===g}),function(r){return r.k}).forEach(function(r){mix.push(r)})});
  function B(a){return chunk(a,cap).map(function(r){return {rows:r}})}
  var H=[];for(var i=0;i<o.buckets;i++)H.push({rows:[],n:i});fl.forEach(function(r){H[X.mod(r.k,o.buckets).r].rows.push(r)});H.forEach(function(b){if(b.rows.length>cap)fail('bucket '+b.n+' needs a second block, choose other rows')});
  return {heap:B(fl).concat([A]),sorted:B(sorted(fl,function(r){return r.k})).concat([A]),hash:H.concat([A]),cluster:B(mix)}};
/* q: {key} one flight, {from,to} a range, {load:[rows]} new rows, {join:airline} one airline with its flights, {all:true} all rows of the second table */
X.touch=function(o,q){var S=X.structures(o),out={};X.STRUCT.forEach(function(s){var B=S[s],F=[],T=[],w=0,why;B.forEach(function(b,i){if(!b.a)F.push(i)});function keys(b){return b.rows.filter(function(r){return r.k!=null}).map(function(r){return +r.k})}
    function good(r){return q.key!=null?+r.k===+q.key:q.from!=null?r.k!=null&&+r.k>=q.from&&+r.k<=q.to:q.join!=null?r.g===q.join||r.al===q.join:q.all?r.al!=null:false}
    if(q.key!=null){if(s==='sorted'){X.binary(F.map(function(i){return keys(B[i])}),q.key).forEach(function(z){T.push(F[z.mid])})}else if(s==='hash')T=[X.mod(q.key,o.buckets).r];else for(var i=0;i<F.length;i++){T.push(F[i]);if(B[F[i]].rows.some(good))break}}
    else if(q.from!=null){if(s==='sorted'){X.binary(F.map(function(i){return keys(B[i])}),q.from).forEach(function(z){T.push(F[z.mid])});F.forEach(function(i){var k=keys(B[i]);if((k[k.length-1]>=q.from&&k[0]<=q.to)&&T.indexOf(i)<0)T.push(i)})}else T=F.slice()}
    else if(q.load){if(s==='heap'){w=Math.ceil(q.load.length/o.cap);T=[]}else{q.load.forEach(function(r){var i;if(s==='hash')i=X.mod(r[0],o.buckets).r;else if(s==='sorted'){i=0;F.forEach(function(j){if(keys(B[j])[0]<=+r[0])i=j})}else{F.forEach(function(j){if(B[j].rows.some(function(x){return (x.g===r[1]&&+x.k<=+r[0])||x.al===r[1]}))i=j})}if(T.indexOf(i)<0)T.push(i)});
        T.forEach(function(i){var add=q.load.filter(function(r){if(s==='hash')return X.mod(r[0],o.buckets).r===i;return true}).length;if(s==='hash'?B[i].rows.length+add>o.cap:B[i].rows.length>=o.cap)w++})}}
    else if(q.join!=null){if(s==='cluster')B.forEach(function(b,i){if(b.rows.some(good))T.push(i)});else T=B.map(function(_,i){return i})}
    else if(q.all){if(s==='cluster')T=F.slice();else T=[B.length-1]}
    out[s]={blocks:T,extra:w,count:T.length+w,hit:function(r){return good(r)}}});
  var m=Math.min.apply(null,X.STRUCT.map(function(s){return out[s].count}));X.STRUCT.forEach(function(s){out[s].best=out[s].count===m});return out};
/* access times stretched so that one unit becomes one second */
X.human=function(us,unit){var s=Math.round(us/unit),h=Math.floor(s/3600),m=Math.floor(s%3600/60);return {s:s,text:s<60?pl(s,'second'):h?h+' hours '+(m?pl(m,'minute'):''):pl(m,'minute')+(s%60?' '+pl(s%60,'second'):'')}};

/* ---------- the book's data ---------- */
function T(name,cols,cap,rows){return {name:name,cols:cols,cap:cap,rows:rows.map(function(r){return r.split('|')})}}
var FL=['FlightNumber','AirlineName','DepartTime','DepartAirport','ArriveAirport'];
X.DATA={
 compare:function(){return {cap:4,buckets:5,rows:[['698','Air India'],['1154','American'],['140','British'],['971','Air India'],['1001','American'],['552','Lufthansa'],['1222','Lufthansa'],['666','American'],['1107','Lufthansa'],['803','British'],['702','American'],['799','British']]}},
 flights:function(){return T('Flight',['FlightNumber','AirlineName','Airport'],4,['140|Aer Lingus|DUB','552|Lufthansa|FRA','666|United Airlines|ATL','698|Air India|DXB','702|American Airlines|ORD','799|Air China|DME','803|British Airways|PHL','971|Air India|LAX','1001|Southwest Airlines|SJC','1107|Air China|HKG','1154|American Airlines|ORD','1222|Delta Airlines|SEA'])},
 heap:function(){return T('Flight',FL,8,['14|Lufthansa|10:30|FRA|LHR','1107|Air China|3:20|HKG|PEK','894|American Airlines|13:50|LAX|DXB','552|Aer Lingus|18:00|DUB|LHR','4991|Air India|22:00|BOM|LHR'])},
 sorted:function(){return T('Flight',FL,8,['14|Lufthansa|10:30|FRA|LHR','552|Aer Lingus|18:00|DUB|LHR','906|Air India|3:15|DXB|BOM','941|American Airlines|5:05|ORD|SFO','1107|Air China|3:20|HKG|PEK','8033|American Airlines|13:50|LAX|DXB'])},
 airline:function(){return T('Airline',['AirlineName','Code','Country'],4,['Aer Lingus|EI|Ireland','Air China|CA|China','Air India|AI|India','American Airlines|AA|United States','Lufthansa|LH|Germany'])},
 trips:function(){return T('Flight',['FlightNumber','AirlineName','DepartAirport'],4,['14|Lufthansa|FRA','552|Aer Lingus|DUB','906|Air India|DXB','941|American Airlines|ORD','1107|Air China|HKG','8033|American Airlines|LAX'])},
 airports:'ATL ATL DFW DME DUB DXB DXB EUG FLL FRA FSM FSM GRB HKG IAH LAX MIN MUC NRT ORD PDX PEK PHL PHX PIT RUH SAN SAT SAV SAW SCL SDF SEA SFO SIN SJC STL SYD THR TLV TPA TUS VAA VIE'.split(' '),
 grow:'ATL ATL DFW DME DUB DXB DXB EUG FLL FRA FSM FSM GRB HKG SEA SFO'.split(' '),
 search:[['ATL','AUS','BOS'],['BWI','CLT','DEN'],['DFW','DME','DUB'],['FLL','FWA','LAX'],['ORD','PDX','PHL'],['PHX','PIT','SAN'],['SEA','SFO','SLC'],['TOL','TPA','TUS'],['YKM','YUM','YYZ']],
 bitmap:function(){return T('Flight',['FlightNumber','Airline','Airport'],10,['140|Lufthansa|DXB','552|Lufthansa|FRA','666|United|ORD','698|Air India|DXB','702|United|FRA','799|Air India|ORD','803|Lufthansa|DXB','971|Air India|DXB','1001|United|ORD','1107|Lufthansa|ORD'])}
};
return X})();
if(typeof module!=='undefined'&&module.exports)module.exports=STE;
