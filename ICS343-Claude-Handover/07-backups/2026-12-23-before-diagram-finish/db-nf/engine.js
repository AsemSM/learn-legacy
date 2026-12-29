/* db-nf engine: everything is computed from the columns, the arrows and the primary key. Pure, runs in node.
   An arrow is {l:[cols],r:[cols]} or the string 'A,B -> C'. "Unique" below means: the arrows lead from it to every column. */
var NFE=(function(){
function fail(m){throw new Error('db-nf: '+m)}
function arr(d){if(typeof d!=='string')return {l:d.l.slice(),r:d.r.slice()};var p=d.split('->');if(p.length!==2)fail('arrow "'+d+'" needs one ->');
  function s(x){return x.split(',').map(function(y){return y.trim()}).filter(Boolean)}return {l:s(p[0]),r:s(p[1])}}
function has(a,x){return a.indexOf(x)>=0}
function sub(a,b){return a.every(function(x){return has(b,x)})}
function same(a,b){return a.length===b.length&&sub(a,b)}
function minus(a,b){return a.filter(function(x){return !has(b,x)})}
function deps(t){return (t.deps||[]).map(arr).map(function(d){d.l.concat(d.r).forEach(function(c){if(!has(t.cols,c))fail('no column "'+c+'" in '+(t.name||'the table'))});return {l:d.l,r:minus(d.r,d.l)}}).filter(function(d){return d.r.length})}
/* words */
function tup(c){return c.length===1?c[0]:'('+c.join(', ')+')'}
function list(a,w){a=a.slice();if(a.length<2)return a.join('');var z=a.pop();return a.join(', ')+' '+(w||'and')+' '+z}
function show(d){d=arr(d);return tup(d.l)+' → '+d.r.join(', ')}
/* closure, with the arrows in the order they were used */
function follow(set,D){D=D.map(arr);var got=set.slice(),steps=[],go=true;while(go){go=false;for(var i=0;i<D.length;i++){var add=minus(D[i].r,got);if(add.length&&sub(D[i].l,got)){got=got.concat(add);steps.push({l:D[i].l,r:D[i].r,add:add});go=true;break}}}return {all:got,steps:steps}}
function closure(set,D){return follow(set,D).all}
function subsets(c){var out=[];for(var m=1;m<1<<c.length;m++)out.push(c.filter(function(_,i){return m>>i&1}));return out.sort(function(a,b){return a.length-b.length||c.indexOf(a[0])-c.indexOf(b[0])})}
function unique(t,set){return sub(t.cols,closure(set,deps(t)))}
function keys(t){var D=deps(t),K=[];subsets(t.cols).forEach(function(s){if(!K.some(function(k){return sub(k,s)})&&sub(t.cols,closure(s,D)))K.push(s)});return K}
function nonkey(t,K){K=K||keys(t);return t.cols.filter(function(c){return !K.some(function(k){return has(k,c)})})}
function removable(t,set){return set.filter(function(c){return set.length>1&&unique(t,minus(set,[c]))})}
/* the rows */
function same2(a,b){return a.length===b.length&&a.every(function(x,i){return x===b[i]})}
function val(t,r,set){return set.map(function(c){return String(r[t.cols.indexOf(c)])})}
function groups(t,d){d=arr(d);var G=[],at={};t.rows.forEach(function(r,i){var l=val(t,r,d.l),k=JSON.stringify(l),v=val(t,r,d.r),g=at[k];if(!g){g=at[k]={left:l,rows:[],right:[]};G.push(g)}g.rows.push(i);if(!g.right.some(function(x){return same2(x,v)}))g.right.push(v)});G.forEach(function(g){g.ok=g.right.length===1});return G}
function holds(t,d){return groups(t,d).every(function(g){return g.ok})}
function twins(t,set){return groups(t,{l:set,r:[]}).filter(function(g){return g.rows.length>1})}
function promised(t,d){d=arr(d);return sub(d.r,closure(d.l,deps(t)))}
/* the arrows that still hold among some of the columns, smallest left sides, one arrow for each left side */
function project(t,cols){var D=deps(t),out=[];if(!D.length)return out;subsets(cols).forEach(function(s){var r=minus(closure(s,D).filter(function(c){return has(cols,c)}),s);r=r.filter(function(c){return !out.some(function(o){return sub(o.l,s)&&has(o.r,c)})});if(r.length)out.push({l:s,r:cols.filter(function(c){return has(r,c)})})});
  /* drop what the other arrows already give */
  for(var i=out.length-1;i>=0;i--){var o=out[i];o.r.slice().forEach(function(c){var less=out.map(function(q){return q===o?{l:o.l,r:minus(o.r,[c])}:q});if(has(closure(o.l,less),c))o.r=minus(o.r,[c])});if(!o.r.length)out.splice(i,1)}
  return out}
function take(t,cols,name,pk){var seen={},rows=[];t.rows.forEach(function(r){var v=val(t,r,cols),k=JSON.stringify(v);if(!seen[k]){seen[k]=1;rows.push(v)}});var f={};Object.keys(t.facts||{}).forEach(function(k){if(sub(t.facts[k],cols))f[k]=t.facts[k]});
  return {name:name||t.name,cols:cols.slice(),pk:pk||[],rows:rows,deps:project(t,cols),facts:f}}
/* ---------- normal forms ---------- */
var NAME={1:'First normal form',2:'Second normal form',3:'Third normal form',bc:'Boyce-Codd normal form'},ORDER=['1','2','3','bc'];
function low(f){return f==='bc'?NAME.bc:NAME[f].charAt(0).toLowerCase()+NAME[f].slice(1)}
function be(a,one,many){return list(a)+' '+(a.length>1?many:one)}
/* one form, judged arrow by arrow in the order of the definition. Second uses the primary key, third and Boyce-Codd every key. */
function judge(t,form,pk){form=String(form);if(!NAME[form])fail('no form "'+form+'"');pk=pk||t.pk||[];var K=keys(t),N=nonkey(t,K),D=deps(t),items=[],note='';
  if(form==='1')return {form:form,ok:pk.length>0,items:[],note:pk.length?'It has a primary key, '+tup(pk)+'.':'It has no primary key.',breaks:[],keys:K,nonkey:N};
  if(!pk.length)fail((t.name||'the table')+' has no primary key');
  if(form==='2'&&pk.length===1)note='The primary key is one column, so nothing can depend on only a part of it.';
  else{
    if(form==='2')subsets(pk).forEach(function(p){/* a column can also need only a part through another arrow, so look at every part */
      if(p.length===pk.length)return;var r=minus(closure(p,D),p).filter(function(c){return has(N,c)&&!D.some(function(d){return sub(d.l,p)&&has(d.r,c)})});if(r.length)D=D.concat([{l:p,r:r,derived:true}])});
    D.forEach(function(d){var n=d.r.filter(function(c){return has(N,c)}),L=tup(d.l),st,why,head=be(n,'is a non-key column','are non-key columns');
      if(form!=='bc'&&!n.length){st='skip';why=be(d.r,'is in a candidate key','are in candidate keys')+', so '+low(form)+' does not ask about this arrow.'}
      else if(form==='2'){var part=sub(d.l,pk)&&d.l.length<pk.length;st=part?'break':same(d.l,pk)?'ok':'skip';why=part?head+', and '+be(d.l,'is','are')+' only a part of the primary key.':st==='ok'?head+', and the left side is the whole primary key.':L+' is not a part of the primary key, so '+low(form)+' does not ask about this arrow.'}
      else{var u=unique(t,d.l);st=u?'ok':'break';why=(form==='3'?head+', and ':'')+L+(u?' is unique.':' is not unique.')}
      items.push({l:d.l,r:d.r,col:n.length&&form!=='bc'?n:d.r,state:st,why:why,derived:!!d.derived})})}
  var B=items.filter(function(i){return i.state==='break'});return {form:form,ok:!B.length,items:items,note:note,breaks:B,keys:K,nonkey:N}}
/* where the table stops: {form, next, by} */
function highest(t,pk){var last=null;for(var i=0;i<ORDER.length;i++){var v=judge(t,ORDER[i],pk);if(!v.ok)return {form:last,next:ORDER[i],by:v};last=ORDER[i]}return {form:last,next:null,by:null}}
function lowest(ts){return ts.map(function(t){return highest(t).form}).sort(function(a,b){return ORDER.indexOf(a)-ORDER.indexOf(b)})[0]}
/* ---------- splitting ---------- */
/* move: {dep,to}; the right side leaves with a copy of the left side. o: {pk, name} for what stays */
function split(t,move,o){o=o||{};var d=arr(move.dep),cols=minus(t.cols,d.r);if(!promised(t,d))fail('"'+move.dep+'" is not a rule of '+t.name);var a=take(t,t.cols.filter(function(c){return has(d.l,c)||has(d.r,c)}),move.to,d.l),b=take(t,cols,o.name),K=keys(b);
  b.pk=o.pk||(sub(t.pk,cols)?t.pk:K.filter(function(k){return sub(minus(t.pk,d.r),k)})[0]||K[0]);if(!K.some(function(k){return same(k,b.pk)}))fail(tup(b.pk)+' is not a candidate key of '+b.name);return {rest:b,part:a,dep:d}}
/* every stage of a split figure: [{tables:[rest, part, ...], move}] */
function stages(o){var out=[{tables:[o.table],move:null}],n=o.moves.length;o.moves.forEach(function(m,i){var last=i===n-1,s=split(out[i].tables[0],m,{name:last?o.rename:null,pk:last?o.newPk:null});out.push({tables:[s.rest].concat(out[i].tables.slice(1),[s.part]),move:s.dep,to:m.to})});return out}
/* foreign keys among the tables, without the ones that another foreign key already carries */
function links(ts){var L=[];ts.forEach(function(a,i){ts.forEach(function(b,j){if(i!==j&&b.pk.length&&sub(b.pk,a.cols)&&!same(a.pk,b.pk))L.push({from:i,to:j,cols:b.pk})})});
  return L.filter(function(x){return !L.some(function(y){return y!==x&&y.from===x.from&&y.to!==x.to&&x.cols.length<y.cols.length&&sub(x.cols,y.cols)&&L.some(function(z){return z.from===y.to&&z.to===x.to})})})}
function join(a,b){var c=a.cols.filter(function(x){return has(b.cols,x)}),more=minus(b.cols,a.cols),rows=[];a.rows.forEach(function(r){b.rows.forEach(function(q){if(same2(val(a,r,c),val(b,q,c)))rows.push(r.map(String).concat(val(b,q,more)))})});return {cols:a.cols.concat(more),rows:rows,on:c}}
function joinAll(ts){var rest=ts.slice(1),t=ts[0];while(rest.length){var i=0;while(i<rest.length&&!rest[i].cols.some(function(c){return has(t.cols,c)}))i++;if(i===rest.length)i=0;t=join(t,rest.splice(i,1)[0])}return t}
function reorder(t,cols){return t.rows.map(function(r){return val(t,r,cols)})}
/* cut a table into two sets of columns and join them again: which rows were never there */
function lossy(t,left,right){t.cols.forEach(function(c){if(!has(left,c)&&!has(right,c))fail('column '+c+' is in neither part')});var a=take(t,left),b=take(t,right),j=join(a,b),rows=reorder(j,t.cols),was=t.rows.map(function(r){return JSON.stringify(r.map(String))}),no=[];
  /* the true rows first, in their old order */
  rows.sort(function(x,y){function p(r){var i=was.indexOf(JSON.stringify(r));return i<0?1e6:i}return p(x)-p(y)});rows.forEach(function(r,i){if(was.indexOf(JSON.stringify(r))<0)no.push(i)});return {left:a,right:b,rows:rows,wrong:no,on:j.on}}
return {arr:arr,deps:deps,show:show,tup:tup,list:list,low:low,closure:closure,follow:follow,unique:unique,keys:keys,nonkey:nonkey,removable:removable,groups:groups,holds:holds,twins:twins,promised:promised,project:project,judge:judge,highest:highest,lowest:lowest,split:split,stages:stages,links:links,join:join,joinAll:joinAll,reorder:reorder,lossy:lossy,take:take,NAME:NAME,ORDER:ORDER}
})();
if(typeof module!=='undefined')module.exports=NFE;
