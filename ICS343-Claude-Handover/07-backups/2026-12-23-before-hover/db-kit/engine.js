/* db-kit engine: from an entity-relationship diagram to tables and SQL by the rules of book chapter 6. Pure, runs in node.
   Rule numbers in comments are the book's steps (5A to 7D). */
var DBE=(function(){
function fail(m){throw new Error('db-kit: '+m)}
function same(a,b){return a.length===b.length&&a.every(function(x){return b.indexOf(x)>=0})}
function clone(x){return JSON.parse(JSON.stringify(x))}

/* ---------- reading the data ---------- */
/* 'FlightNumber R U P' or {name,r,u,p} */
function attr(s){if(s&&typeof s==='object')return {name:s.name,r:!!s.r,u:!!s.u,p:!!s.p,type:s.type};
  var w=String(s).trim().split(/\s+/),o={name:w[0],r:false,u:false,p:false};
  w.slice(1).forEach(function(f){f=f.toLowerCase();if(!/^[rup]+$/.test(f))fail('attribute "'+s+'": after the name only R, U and P are allowed');f.split('').forEach(function(c){o[c]=true})});return o}
/* a column for the tables figure: an object, or '*FlightNumber', 'FullName R U', 'ArrivalAirportCode R >Airport.AirportCode' */
function col(c){if(typeof c==='object')return Object.assign({},c);var s=c.trim(),o={name:'',pk:false,r:false,u:false};
  if(/^[*\u25cf\u2022]/.test(s)){o.pk=true;s=s.slice(1).trim()}
  s=s.replace(/>\s*(\w+)(?:\.(\w+))?/,function(_,t,k){o.fk={table:t,col:k||''};return ''});
  var a=attr(s);o.name=a.name;o.r=a.r;o.u=a.u;if(o.fk&&!o.fk.col)o.fk.col=o.name;return o}
function norm(tables){return (tables||[]).map(function(t){return Object.assign({},t,{cols:(t.cols||[]).map(col),uniq:t.uniq||[]})})}
function relKey(r){return r.key||r.name||r.a+'-'+r.b}
function relKeys(r){var k=relKey(r),p=r.a+'-'+r.b;return k===p?[k]:[k,p]}
/* 'ArrivesAt.am' -> {rel, field} */
function findRel(er,key){var i=key.lastIndexOf('.'),n=key.slice(0,i),f=key.slice(i+1),r=(er.rels||[]).filter(function(r){return relKeys(r).indexOf(n)>=0})[0];
  if(!r||!/^[ab][mr]$/.test(f))fail('no mark "'+key+'"');return {rel:r,field:f,side:f[0],kind:f[1]}}

/* ---------- 7C: the attribute type at the end of a name gives the data type (glossary) ---------- */
var TYPES=[['code','CHAR(3)'],['name','VARCHAR(30)'],['key|id|number|barcode','INT'],['date','DATE'],['time','TIME'],['type','CHAR(1)'],
  ['quantity|count|duration|year|size|meters|minutes|age|rank','INT'],['amount|price|cost|salary|balance|rate','DECIMAL(8,2)'],['description|address|text|title|email','VARCHAR(100)']];
function typeOf(name){for(var i=0;i<TYPES.length;i++){var m=new RegExp('('+TYPES[i][0]+')$','i').exec(name);if(m){var c=name.charAt(m.index),before=name.charAt(m.index-1);
    if(!before||before==='_'||c!==c.toLowerCase())return TYPES[i][1]}}return 'VARCHAR(30)'}

/* ---------- 5A, 5B: the primary key of a strong entity ---------- */
function pickKey(e,A){var one=A.filter(function(x){return x.r&&x.u&&!x.p}),rank=[/Key$|_key$/,/ID$|_id$/,/Number$|_number$/,/Code$|_code$/];
  for(var i=0;i<rank.length;i++){var h=one.filter(function(x){return rank[i].test(x.name)})[0];if(h)return [h.name]}
  if(one.length)return [one[0].name];
  var c=(e.uniq||[]).filter(function(u){return u.every(function(n){return A.some(function(x){return x.name===n&&x.r&&!x.p})})})[0];
  return c?c.slice():[e.name+'Key']}

/* implement(er) -> {tables, notes}. fk carries rel (the relationship it came from) and g (its columns belong together). */
function implement(er){
  var E={},order=(er.entities||[]).map(function(e){if(E[e.name])fail('entity '+e.name+' appears twice');E[e.name]={e:e,ids:[]};return e.name}),notes=[],extra=[];
  function need(n,w){if(!E[n])fail(w+' names "'+n+'", which is not an entity');return E[n]}
  function note(at,why){notes.push({at:at,why:why})}
  (er.subs||[]).forEach(function(s){need(s.sup,'a subtype');need(s.sub,'a subtype').sup=s.sup});
  (er.rels||[]).forEach(function(r){need(r.a,'a relationship');need(r.b,'a relationship');
    if(r.id==='a')E[r.b].ids.push({r:r,p:r.a,many:r.bm!=='one'});else if(r.id==='b')E[r.a].ids.push({r:r,p:r.b,many:r.am!=='one'})});
  function pks(t){return t.cols.filter(function(c){return c.pk})}
  function has(t,n){return t.cols.some(function(c){return c.name===n})}
  /* foreign key columns that copy the primary key of table p */
  function fkCols(p,t,prefix,rel,act,fallback){var K=pks(p),taken=K.some(function(c){return has(t,(prefix||'')+c.name)}),pre=prefix||'';if(taken)pre=fallback&&fallback!==pre?fallback:pre+'Other';
    return K.map(function(c){return {name:pre+c.name,pk:false,r:false,u:false,type:c.type,fk:{table:p.name,col:c.name,onDelete:act?act[0]:null,onUpdate:act?act[1]:null,rel:rel}}})}
  function acts(r){return r.onDelete||r.onUpdate?[r.onDelete||null,r.onUpdate||null]:null}
  var CC=['CASCADE','CASCADE'];

  function build(n){var X=E[n],e=X.e;if(X.t)return X.t;if(X.busy)fail(n+' identifies itself through a circle of weak entities or subtypes');X.busy=true;
    var A=(e.attrs||[]).map(attr),t={name:n,cols:[],uniq:[]},pk,front=[],T=e.types||{};
    A.forEach(function(a){if(!a.p)return;var mx=e.fixed&&e.fixed[a.name];if(!mx)extra.push({e:e,a:a})});
    var own=[];A.forEach(function(a){if(!a.p){own.push({name:a.name,pk:false,r:a.r,u:a.u,type:T[a.name]||a.type||typeOf(a.name)});return}
      var mx=e.fixed&&e.fixed[a.name];if(!mx)return;var m=/^(.*?)([A-Z][a-z]+|ID)$/.exec(a.name)||[0,a.name,''];
      for(var i=1;i<=mx;i++)own.push({name:m[1]+i+m[2],pk:false,r:false,u:false,type:T[a.name]||typeOf(a.name)});
      note('t:'+n,a.name+' has a small fixed maximum, so it may also become '+mx+' columns of '+n+'.')});
    function drop(cols){own=own.filter(function(c){return !cols.some(function(f){return f.name===c.name})})}
    if(X.sup){front=fkCols(build(X.sup),t,'','isa:'+n,CC);drop(front);pk=front.map(function(c){return c.name});
      pk.forEach(function(c){note('c:'+n+'.'+c,n+' is a subtype of '+X.sup+', so it has the same primary key, and that key is also a foreign key to '+X.sup+'.')})}
    else if(X.ids.length){var ex=null;X.ids.forEach(function(q){var f=fkCols(build(q.p),{cols:front},q.r.prefix||'',relKey(q.r),CC,q.r.name);front=front.concat(f);if(q.r.extraKey)ex=q.r.extraKey;
        f.forEach(function(c){note('c:'+n+'.'+c.name,n+' is weak and identified by '+q.p+', so it takes the primary key of '+q.p+' as a foreign key.')})});
      drop(front);pk=front.map(function(c){return c.name});var fks=pk.slice(),lone=X.ids.length===1;
      if(lone&&!X.ids[0].many){note('t:'+n,'Each '+human(X.ids[0].p)+' has at most one '+human(n)+', so the foreign key alone is the primary key of '+n+'.')}
      else{var more=(e.pk||[]).filter(function(c){return pk.indexOf(c)<0});if(ex&&more.indexOf(ex)<0)more.push(ex);
        if(lone&&!more.length){var d=own.filter(function(c){return c.r&&/(Number|Key|ID|Code|_number|_key|_id|_code)$/.test(c.name)})[0]||null;more=[d?d.name:n+'Number']}
        more.forEach(function(c){if(!own.some(function(o){return o.name===c}))own.unshift({name:c,pk:false,r:false,u:false,type:T[c]||typeOf(c)})});pk=pk.concat(more);
        if(more.length)note('c:'+n+'.'+more[0],'The foreign key can repeat in '+n+', so '+more.join(' and ')+' joins the primary key.');
        else note('t:'+n,'The primary key of '+n+' has one foreign key for each identifying entity: ('+fks.join(', ')+').')}}
    else{pk=e.pk?e.pk.slice():pickKey(e,A);
      pk.forEach(function(k){var c=own.filter(function(o){return o.name===k})[0];if(!c){own.unshift({name:k,pk:false,r:false,u:false,type:T[k]||'INT'});note('c:'+n+'.'+k,'No attribute of '+n+' makes a suitable primary key, so the designer adds the artificial key '+k+'.')}
        else note('c:'+n+'.'+k,(pk.length>1?'('+pk.join(', ')+')':k)+' is the primary key of '+n+', so R and U are not written after it.')})}
    var all=front.concat(own);
    /* the primary key stands first, with a bullet and without R or U */
    t.cols=pk.map(function(k){var c=all.filter(function(o){return o.name===k})[0];c.pk=true;c.r=false;if(pk.length===1)c.u=false;return c}).concat(all.filter(function(c){return pk.indexOf(c.name)<0}));
    (e.uniq||[]).forEach(function(u){u.forEach(function(k){if(!t.cols.some(function(c){return c.name===k}))fail(n+': the bracket names '+k+', which is not a column')});if(!same(u,pk))t.uniq.push(u.slice())});
    X.t=t;return t}

  var tables=order.map(build),later=[];
  /* 6A, 6B: many-one and one-one become a foreign key */
  (er.rels||[]).forEach(function(r){if(r.id)return;if(r.am==='many'&&r.bm==='many'){later.push(r);return}
    var h=holderSide(r),z=h==='a'?'b':'a',H=E[r[h]].t,Z=E[r[z]].t,one=r.am!=='many'&&r.bm!=='many',req=!!r[z+'r'],f=fkCols(Z,H,r.prefix||'',relKey(r),acts(r),r.name);
    f.forEach(function(c){c.r=req;c.u=one&&f.length===1;H.cols.push(c)});if(one&&f.length>1)H.uniq.push(f.map(function(c){return c.name}));
    var nm=f.map(function(c){return c.name}).join(' and '),at='c:'+H.name+'.'+f[0].name;
    note(at,one?'Both sides are singular, so '+nm+' is a unique foreign key, placed in '+H.name+', the table with fewer rows.':H.name+' is the many side, so it holds the foreign key '+nm+' to '+Z.name+'.');
    note(at,req?Z.name+' is required, so '+nm+' is required.':Z.name+' is optional, so '+nm+' may be NULL.')});
  /* 6C: many-many becomes a new weak table */
  later.forEach(function(r){var A=E[r.a].t,B=E[r.b].t,t={name:r.table||r.a+(r.qualifier||'')+r.b,cols:[],uniq:[]},k=relKey(r);
    if(E[t.name]||tables.some(function(x){return x.name===t.name}))fail('the table '+t.name+' already exists; give the relationship a qualifier');
    [A,B].forEach(function(p){fkCols(p,t,'',k,CC,r.prefix||r.name).forEach(function(c){c.pk=true;t.cols.push(c)})});
    (r.attrs||[]).map(attr).forEach(function(a){t.cols.push({name:a.name,pk:false,r:a.r,u:a.u,type:(r.types||{})[a.name]||a.type||typeOf(a.name)})});
    tables.push(t);note('t:'+t.name,'Both sides of '+(r.name||'the relationship')+' are plural, so it becomes the new weak table '+t.name+' with one row for each pair, and the two foreign keys together are its primary key.')});
  /* 7A, 7B: a plural attribute becomes a new weak table */
  extra.forEach(function(q){var p=E[q.e.name].t,t={name:(q.e.names||{})[q.a.name]||q.e.name+q.a.name,cols:[],uniq:[]};
    fkCols(p,t,'','at:'+q.e.name+'.'+q.a.name,CC).forEach(function(c){c.pk=true;t.cols.push(c)});
    t.cols.push({name:q.a.name,pk:true,r:false,u:false,type:(q.e.types||{})[q.a.name]||q.a.type||typeOf(q.a.name)});tables.push(t);
    note('t:'+t.name,q.a.name+' is plural, so it moves to the new weak table '+t.name+', whose primary key is the foreign key and '+q.a.name+' together.')});
  return {tables:tables,notes:notes}}

/* which side holds the key: the many side, or the table with fewer rows (fkIn). Without fkIn, a required opposite side means every
   row here has a partner while some rows there may not, so this table has fewer rows. */
function holderSide(r){if(r.am==='many'&&r.bm!=='many')return 'a';if(r.bm==='many'&&r.am!=='many')return 'b';if(r.fkIn)return r.fkIn;return r.ar&&!r.br?'b':'a'}

/* ---------- 7D: CREATE TABLE ---------- */
/* a table that is pointed to is created before the table that points to it */
function sorted(ts){var out=[],left=ts.slice(),n;do{n=left.length;left=left.filter(function(t){var wait=t.cols.some(function(c){return c.fk&&c.fk.table!==t.name&&left.some(function(x){return x.name===c.fk.table&&x!==t})});if(!wait)out.push(t);return wait})}while(left.length&&left.length<n);return out.concat(left)}
function fkGroups(t){var G=[];t.cols.forEach(function(c){if(!c.fk)return;var g=c.fk.rel!=null&&G.filter(function(x){return x.rel===c.fk.rel&&x.table===c.fk.table&&x.refs.indexOf(c.fk.col)<0})[0];
  if(g){g.cols.push(c.name);g.refs.push(c.fk.col)}else G.push({rel:c.fk.rel==null?null:c.fk.rel,table:c.fk.table,cols:[c.name],refs:[c.fk.col],onDelete:c.fk.onDelete,onUpdate:c.fk.onUpdate})});return G}
function sql(tables,o){o=o||{};if(tables&&tables.entities)tables=implement(tables).tables;var T=norm(tables);if(o.order!=='given')T=sorted(T);
  return T.map(function(t){var pk=t.cols.filter(function(c){return c.pk}),L=[];
    t.cols.forEach(function(c){var s=c.name+' '+(c.type||typeOf(c.name));if(o.only!=='types'){if(c.pk&&pk.length===1)s+=' PRIMARY KEY';else{if(c.r)s+=' NOT NULL';if(c.u)s+=' UNIQUE'}}L.push(s)});
    if(o.only!=='types'){if(pk.length>1)L.push('PRIMARY KEY ('+pk.map(function(c){return c.name}).join(', ')+')');
      t.uniq.forEach(function(u){L.push('UNIQUE ('+u.join(', ')+')')});
      if(o.fks!==false)fkGroups(t).forEach(function(g){L.push('FOREIGN KEY ('+g.cols.join(', ')+')\n    REFERENCES '+g.table+'('+g.refs.join(', ')+')'+(o.actions&&g.onDelete?'\n    ON DELETE '+g.onDelete:'')+(o.actions&&g.onUpdate?'\n    ON UPDATE '+g.onUpdate:''))})}
    return 'CREATE TABLE '+t.name+' (\n'+L.map(function(x){return '  '+x}).join(',\n')+'\n);'}).join('\n\n')}

/* ---------- plain words ---------- */
function human(n){return String(n).replace(/_/g,' ').replace(/([a-z0-9])([A-Z])/g,'$1 $2').toLowerCase()}
var IRR={aircraft:'aircraft',staff:'staff',person:'people',child:'children',series:'series'};
function plural(n){var w=human(n).split(' '),l=w.pop();l=IRR[l]||(/[^aeiou]y$/.test(l)?l.slice(0,-1)+'ies':/(s|x|ch|sh)$/.test(l)?l+'es':l+'s');return w.concat(l).join(' ')}
function an(n){var h=human(n);return (/^[aeiou]/.test(h)&&!/^(uni|use|eu)/.test(h)?'an ':'a ')+h}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}
/* what the far marks say to somebody who stands at entity `from` */
function reads(er,from,i){var R=(er.rels||[]).filter(function(r){return r.a===from||r.b===from}),r=R[i||0];if(!r)return '';var s=r.a===from?'b':'a',y=r[s],h=human(y),p=plural(y),many=r[s+'m']==='many',req=!!r[s+'r']||r.id===s;
  return 'Each '+human(from)+' has '+(many?(req?'one '+h+' or many':'no '+p+' or many'):(req?'exactly one '+h:'no '+h+' or one'))+'.'}

/* ---------- a mark was pressed: what changed and why ---------- */
function toggle(er,key){var n=clone(er),q=findRel(n,key),r=q.rel;if(q.kind==='m')r[q.field]=r[q.field]==='many'?'one':'many';else r[q.field]=!r[q.field];return n}
function where(im,r){var k=relKey(r),H=null;im.tables.forEach(function(t){var g=fkGroups(t).filter(function(g){return g.rel===k});if(g.length)H={t:t.name,g:g,cols:[].concat.apply([],g.map(function(x){return x.cols}))}});return H}
function explain(before,after,key){var q=findRel(after,key),r=q.rel,s=q.side,o=s==='a'?'b':'a',X=r[s],Y=r[o],x=human(X),y=human(Y),on=q.kind==='m'?r[q.field]==='many':!!r[q.field],
   W0=where(implement(before),findRel(before,key).rel),W=where(implement(after),r),b0=findRel(before,key).rel,mm0=!b0.id&&b0.am==='many'&&b0.bm==='many',mm=!r.id&&r.am==='many'&&r.bm==='many',
   c=W.cols.join(' and '),pl=W.cols.length>1;function v(a,b){return pl?b:a}
  if(r.id){var weak=r.id==='a'?r.b:r.a,own=r[r.id],T=implement(after).tables.filter(function(t){return t.name===weak})[0],pk=T.cols.filter(function(k){return k.pk}).map(function(k){return k.name}),rest=pk.filter(function(k){return W.cols.indexOf(k)<0}).join(' and ');
    if(q.kind==='m'&&X===weak)return on?'One '+human(own)+' can now have many '+plural(weak)+', so '+c+' repeats in '+weak+(rest?' and '+rest+' joins it in the primary key.':' and the key needs every foreign key.'):
      'One '+human(own)+' now has at most one '+human(weak)+', so '+c+' never repeats in '+weak+' and is the whole primary key by itself.';
    return 'Nothing changes in the tables, because '+an(weak)+' already needs its '+human(own)+' to be identified.'}
  if(q.kind==='m'){
    if(mm)return 'Both sides are now many, so one cell could not hold all the partners in either table, and the new table '+W.t+' opens with one row for each pair.';
    if(mm0){var m=r.am==='many'?r.a:r.b,z=m===r.a?r.b:r.a;return 'Each '+human(m)+' now has at most one '+human(z)+', so one cell is enough: the table '+W0.t+' closes and '+c+v(' becomes a foreign key',' become the foreign key')+' in '+m+'.'}
    if(W0.t!==W.t)return on?'One '+y+' can now have many '+plural(X)+', which do not fit in one cell of '+Y+', so the foreign key moves to '+X+', where each row has only one '+y+' to remember.':
      'Both sides are now one, so either table could hold the foreign key, and it goes in '+W.t+', the table with fewer rows, as a unique column.';
    return on?'Many '+plural(X)+' can now share one '+y+', so the same value may repeat in '+c+' and the U is gone.':
      cap(an(Y))+' now has at most one '+x+', so no value may repeat in '+c+', which is what U says.'}
  if(mm)return 'Nothing changes in the tables, because '+W.t+' only stores pairs that exist, and its foreign keys are part of the primary key and so are never NULL anyway.';
  if(W0.t!==W.t)return 'Every '+human(W.t)+' now has a partner while '+an(W0.t)+' may have none, so '+W.t+' is the table with fewer rows and takes the foreign key, which leaves fewer NULLs.';
  if(W.t===Y)return on?'Every '+y+' must now have '+an(X)+', so '+c+' may never be NULL and '+v('gets','get')+' an R.':cap(an(Y))+' may now have no '+x+', so '+c+' may be NULL and '+v('loses its','lose their')+' R.';
  return on?'Nothing changes in the tables. '+cap(an(Y))+' must now have at least one '+x+', but the foreign key sits in '+X+', and it cannot insist that every '+y+' appears there.':
    'Nothing changes in the tables. '+cap(an(Y))+' may now have no '+x+', which only means that no row of '+X+' points to it.'}

/* keys of everything that differs between two sets of tables: 't:T' for a new table, 'c:T.C' for a new or changed column */
function diff(A,B){var out=[];B.forEach(function(t){var o=A.filter(function(x){return x.name===t.name})[0];if(!o){out.push('t:'+t.name);return}
  t.cols.forEach(function(c){var p=o.cols.filter(function(x){return x.name===c.name})[0];if(!p||!!p.pk!==!!c.pk||!!p.r!==!!c.r||!!p.u!==!!c.u)out.push('c:'+t.name+'.'+c.name)});
  t.uniq.forEach(function(u){if(!o.uniq.some(function(w){return same(u,w)}))u.forEach(function(n){out.push('c:'+t.name+'.'+n)})})});
  return out.filter(function(k,i){return out.indexOf(k)===i})}

/* ---------- data rows ---------- */
function isNull(v){return v==null||String(v).toUpperCase()==='NULL'}
/* rows that look the same in the visible columns: [[0,1],[4,5]] */
function twins(cols,rows,vis){var I=vis.map(function(c){var i=cols.indexOf(c);if(i<0)fail('no column '+c);return i}),M={};
  rows.forEach(function(r,k){var s=JSON.stringify(I.map(function(i){return isNull(r[i])?null:String(r[i])}));(M[s]=M[s]||[]).push(k)});
  return Object.keys(M).map(function(k){return M[k]}).filter(function(g){return g.length>1}).sort(function(a,b){return a[0]-b[0]})}
function list(a){a=a.map(String);return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1]}

/* referential actions on data: act({parent,child,try,rules}) -> {ok, parent:{rows,hit,off,bad}, child:{...}, say} */
function act(o){var P=o.parent,C=o.child,t=o['try'],R=o.rules||{},rule=String(R[t.op]||'restrict').toLowerCase(),pi=P.cols.indexOf((P.pk||[P.cols[0]])[0]),fc=C.fk||P.cols[pi],fi=C.cols.indexOf(fc);
  if(fi<0)fail('actions: '+C.name+' has no column '+fc);
  var p={rows:clone(P.rows),hit:[],off:[],bad:[]},c={rows:clone(C.rows),hit:[],off:[],bad:[]},ok=true,say='',pn=human(P.name);
  var kids=[];C.rows.forEach(function(r,i){if(String(r[fi])===String(t.from))kids.push(i)});
  var inPk=(C.pk||[]).indexOf(fc)>=0,req=inPk||(C.required||[]).indexOf(fc)>=0,n=kids.length,rowsN=n===1?'1 row':n+' rows';
  function exists(v){return P.rows.some(function(r){return String(r[pi])===String(v)})}
  if(t.op==='pkUpdate'||t.op==='pkDelete'){var del=t.op==='pkDelete',at=-1;P.rows.forEach(function(r,i){if(String(r[pi])===String(t.from))at=i});if(at<0)fail('actions: '+P.name+' has no row '+t.from);
    var dflt=C['default'];
    if(!del&&exists(t.to)){ok=false;say='Refused: '+t.to+' is already the key of another '+pn+', and a primary key never repeats.'}
    else if(n&&rule==='restrict'){ok=false;say='Refused: '+rowsN+' of '+C.name+' still '+(n===1?'stores ':'store ')+t.from+' and would point at nothing.'}
    else if(n&&rule==='set null'&&req){ok=false;say='Refused: SET NULL would empty '+fc+', but that column '+(inPk?'is part of the primary key':'is NOT NULL')+' and may never be NULL.'}
    else if(n&&rule==='set default'&&(dflt==null||!exists(dflt)||del&&String(dflt)===String(t.from))){ok=false;say='Refused: the default value of '+fc+' does not point at a row of '+P.name+'.'}
    if(!ok){p.bad.push([at,pi]);kids.forEach(function(i){c.bad.push([i,fi])})}
    else{if(del)p.off.push(at);else{p.rows[at][pi]=t.to;p.hit.push([at,pi])}
      kids.forEach(function(i){if(rule==='cascade'){if(del)c.off.push(i);else{c.rows[i][fi]=t.to;c.hit.push([i,fi])}}else{c.rows[i][fi]=rule==='set null'?'NULL':dflt;c.hit.push([i,fi])}});
      var head=del?t.from+' is deleted from '+P.name:t.from+' becomes '+t.to+' in '+P.name;
      say=!n?head+', and no row of '+C.name+' stored it, so nothing else happens.':
        rule==='cascade'?head+', and the change is carried to '+C.name+': '+rowsN+(del?(n===1?' is':' are')+' deleted with it.':(n===1?' follows.':' follow.')):
        rule==='set null'?head+', and '+rowsN+' of '+C.name+(n===1?' stays':' stay')+' with an empty '+fc+'.':head+', and '+rowsN+' of '+C.name+' now '+(n===1?'points':'point')+' at the default, '+dflt+'.'}}
  else if(t.op==='fkInsert'||t.op==='fkUpdate'){var v,k;if(t.op==='fkInsert'){k=c.rows.length;c.rows.push(t.row.slice());v=t.row[fi]}else{k=t.at;v=t.to;c.rows[k][fi]=v}
    if(isNull(v)?req:!exists(v)){ok=false;c.bad.push([k,fi]);c.refused=k;say=isNull(v)?'Refused: '+fc+' may never be NULL.':'Refused: there is no '+pn+' '+v+', so this row of '+C.name+' would point at nothing.'}
    else{c.hit.push([k,fi]);if(!isNull(v))P.rows.forEach(function(r,i){if(String(r[pi])===String(v))p.hit.push([i,pi])});say=isNull(v)?'Accepted: a foreign key without a value points at nothing, which is allowed here.':'Accepted: '+pn+' '+v+' exists, so the row has something to point at.'}}
  else fail('actions: unknown op '+t.op);
  return {ok:ok,parent:p,child:c,say:say,rule:rule}}

return {implement:implement,ddl:sql,sql:sql,typeOf:typeOf,attr:attr,norm:norm,relKey:relKey,relKeys:relKeys,findRel:findRel,holderSide:holderSide,fkGroups:fkGroups,toggle:toggle,explain:explain,diff:diff,
  human:human,plural:plural,reads:reads,twins:twins,act:act,isNull:isNull,list:list,clone:clone,same:same}
})();
if(typeof module!=='undefined'&&module.exports)module.exports=DBE;
