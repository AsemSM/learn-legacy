/* SWE 363 Chapter 7: MongoDB and REST APIs. The database view (a one-off model: a collection as cards, a shell
   command picked from a list, matched cards lit, changed fields marked), the query-chain step player, and live
   web-live panels for the Mongoose server, the Music API and the pages that call it with fetch.
   The engine between the CH7-DB markers is plain JavaScript: _verify/dbcheck.js runs every command of every
   database view on it AND on real MongoDB 8 and compares the results. */
var ch7_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
var ch7_WL=K.use('web-live');
function ch7_L(){return [].slice.call(arguments).join('\n')}

/*CH7-DB-START*/
function ch7_oid(h){return {$oid:h}}
function ch7_isOid(v){return !!v&&typeof v==='object'&&typeof v.$oid==='string'}
function ch7_kind(v){if(v===null||v===undefined)return 'null';if(v instanceof Date)return 'date';if(ch7_isOid(v))return 'oid';if(Array.isArray(v))return 'array';return typeof v}
function ch7_same(a,b){var ka=ch7_kind(a),kb=ch7_kind(b);if(ka!==kb)return false;
  if(ka==='date')return +a===+b;if(ka==='oid')return a.$oid===b.$oid;
  if(ka==='array')return a.length===b.length&&a.every(function(x,i){return ch7_same(x,b[i])});
  if(ka==='object'){var k1=Object.keys(a),k2=Object.keys(b);return k1.length===k2.length&&k1.every(function(k,i){return k===k2[i]&&ch7_same(a[k],b[k])})}
  return a===b}
function ch7_eq(v,c){return ch7_same(v,c)||(Array.isArray(v)&&v.some(function(x){return ch7_same(x,c)}))}
function ch7_cmp(v,c,op){var vals=Array.isArray(v)?v:[v];return vals.some(function(x){var k=ch7_kind(x);
  if(k!==ch7_kind(c)||!(k==='number'||k==='string'||k==='date'))return false;var a=k==='string'?x:+x,b=k==='string'?c:+c;
  return op==='$gt'?a>b:op==='$gte'?a>=b:op==='$lt'?a<b:a<=b})}
function ch7_isOps(c){return !!c&&typeof c==='object'&&!Array.isArray(c)&&!(c instanceof Date)&&!ch7_isOid(c)&&Object.keys(c).length>0&&Object.keys(c).every(function(k){return k[0]==='$'})}
function ch7_cond(v,c){if(ch7_isOps(c))return Object.keys(c).every(function(op){var a=c[op];
    if(op==='$eq')return ch7_eq(v,a);if(op==='$ne')return !ch7_eq(v,a);
    if(op==='$in')return a.some(function(x){return ch7_eq(v,x)});if(op==='$nin')return !a.some(function(x){return ch7_eq(v,x)});
    return ch7_cmp(v,a,op)});
  return ch7_eq(v,c)}
function ch7_get(d,p){return p.split('.').reduce(function(o,k){return o==null?undefined:o[k]},d)}
function ch7_match(d,q){return Object.keys(q||{}).every(function(k){
  if(k==='$and')return q[k].every(function(s){return ch7_match(d,s)});
  if(k==='$or')return q[k].some(function(s){return ch7_match(d,s)});
  return ch7_cond(ch7_get(d,k),q[k])})}
function ch7_clone(v){var k=ch7_kind(v);if(k==='date')return new Date(+v);if(k==='oid')return ch7_oid(v.$oid);
  if(k==='array')return v.map(ch7_clone);if(k==='object'){var o={};for(var p in v)o[p]=ch7_clone(v[p]);return o}return v}
function ch7_err(name,msg){return {name:name,message:msg}}
function ch7_apply(d,u,now){var ks=Object.keys(u||{});
  if(!ks.length||ks.some(function(k){return k[0]!=='$'}))throw ch7_err('MongoInvalidArgumentError','Update document requires atomic operators');
  ks.forEach(function(op){var f=u[op];Object.keys(f).forEach(function(k){
    if(op==='$set')d[k]=ch7_clone(f[k]);
    else if(op==='$inc')d[k]=(d[k]===undefined?0:d[k])+f[k];
    else if(op==='$unset')delete d[k];
    else if(op==='$rename'){if(k in d){var v=d[k];delete d[k];d[f[k]]=v}}
    else if(op==='$currentDate')d[k]=new Date(now)})})}
function ch7_key(id){return ch7_isOid(id)?id.$oid:String(id)}
/* parse a shell command: db.<coll>.<fn>(args) where args are object literals as typed in mongosh */
function ch7_parse(s){var i=0;function ws(){while(i<s.length&&/\s/.test(s[i]))i++}
  function str(){var q=s[i++],j=s.indexOf(q,i),r=s.slice(i,j);i=j+1;return r}
  function val(){ws();var c=s[i],m;
    if(c==='{'){i++;var o={};ws();if(s[i]==='}'){i++;return o}
      for(;;){ws();var k;if(s[i]==='"'||s[i]==="'")k=str();else{m=/^[$\w.]+/.exec(s.slice(i));k=m[0];i+=k.length}
        ws();i++;o[k]=val();ws();if(s[i]===','){i++;ws();if(s[i]==='}'){i++;return o}continue}i++;return o}}
    if(c==='['){i++;var a=[];ws();if(s[i]===']'){i++;return a}for(;;){a.push(val());ws();if(s[i]===','){i++;continue}i++;return a}}
    if(c==='"'||c==="'")return str();
    m=/^(ObjectId|ISODate)\(\s*(["'])(.*?)\2\s*\)/.exec(s.slice(i));if(m){i+=m[0].length;return m[1]==='ObjectId'?ch7_oid(m[3]):new Date(m[3])}
    m=/^(-?\d+(\.\d+)?|true|false|null)/.exec(s.slice(i));i+=m[0].length;return JSON.parse(m[0])}
  var h=/^db\.(\w+)\.(\w+)\(/.exec(s);i=h[0].length;var args=[];ws();
  if(s[i]!==')')for(;;){args.push(val());ws();if(s[i]===','){i++;continue}break}
  return {coll:h[1],fn:h[2],args:args}}
/* run one command on a copy of the documents; returns hits (ids), the new documents, counts and any error */
function ch7_run(docs,cmd,ids,now){var p=ch7_parse(cmd),fn=p.fn,a=p.args,out=docs.map(ch7_clone),r={fn:fn,hits:[],docs:out,err:null,count:null};
  now=now||Date.now();
  try{
    if(fn==='find'||fn==='findOne'){var m=out.filter(function(d){return ch7_match(d,a[0]||{})});if(fn==='findOne')m=m.slice(0,1);
      r.hits=m.map(function(d){return ch7_key(d._id)});r.found=fn==='findOne'?(m[0]||null):m}
    else if(fn==='insertOne'||fn==='insertMany'){var list=fn==='insertOne'?[a[0]]:a[0];r.inserted=[];
      list.forEach(function(d,k){d=ch7_clone(d);if(d._id===undefined){var nd={_id:ch7_oid((ids||[])[k])};for(var f in d)nd[f]=d[f];d=nd}
        if(out.some(function(x){return ch7_same(x._id,d._id)}))throw ch7_err('MongoServerError','E11000 duplicate key error collection: '+p.coll+' index: _id_ dup key: { _id: '+(ch7_isOid(d._id)?'ObjectId(\''+d._id.$oid+'\')':JSON.stringify(d._id))+' }');
        out.push(d);r.inserted.push(d._id);r.hits.push(ch7_key(d._id))})}
    else if(fn==='updateOne'||fn==='updateMany'){var u=a[1],chk={};ch7_apply(chk,u,now);var mt=0,md=0;
      for(var x=0;x<out.length;x++){if(!ch7_match(out[x],a[0]||{}))continue;mt++;r.hits.push(ch7_key(out[x]._id));
        var c=ch7_clone(out[x]);ch7_apply(c,u,now);if(!ch7_same(c,out[x]))md++;out[x]=c;if(fn==='updateOne')break}
      r.count={matchedCount:mt,modifiedCount:md}}
    else if(fn==='deleteOne'||fn==='deleteMany'){var gone=0;
      for(var y=0;y<out.length;y++){if(!ch7_match(out[y],a[0]||{}))continue;r.hits.push(ch7_key(out[y]._id));out.splice(y,1);y--;gone++;if(fn==='deleteOne')break}
      r.count={deletedCount:gone}}
  }catch(e){r.err=e}
  return r}
/* the data on the slides (the book's autos and students) */
var ch7_AUTOS=[
 {_id:100,make:'Ford',model:'Fusion',year:2014,options:['engine start','moon roof'],price:13500},
 {_id:200,make:'Honda',model:'Accord',year:2013,options:['spoiler','alloy wheels','sunroof'],price:16900},
 {_id:300,make:'Dodge',model:'Avenger',year:2012,options:['leather seats'],price:10800},
 {_id:400,make:'Toyota',model:'Corolla',year:2013,options:['antitheft'],price:13400}];
var ch7_STU=[
 {_id:ch7_oid('62794229fc4ebd4933877a9d'),name:'Sue',gpa:3.1},
 {_id:ch7_oid('627942f6fc4ebd4933877a9e'),name:'Maria',gpa:4},
 {_id:ch7_oid('627942f6fc4ebd4933877a9f'),name:'Xiu',gpa:3.8},
 {_id:ch7_oid('627942f6fc4ebd4933877aa0'),name:'Braden',gpa:2.5}];
var ch7_STU_B=ch7_STU.map(function(d,k){var c=ch7_clone(d);if(k===0)c.birthDate=new Date('2006-11-02T00:00:00.000Z');return c});
var ch7_DBV={
 ids:{coll:'students',docs:ch7_STU.slice(0,1),ops:[
   {cmd:'db.students.find()'},
   {cmd:'db.students.insertMany([{ name: "Maria", gpa: 4.0 }, { name: "Xiu", gpa: 3.8 }, { name: "Braden", gpa: 2.5 }])',ids:['627942f6fc4ebd4933877a9e','627942f6fc4ebd4933877a9f','627942f6fc4ebd4933877aa0']},
   {cmd:'db.students.insertOne({ _id: 123, name: "Ebony", gpa: 3.2 })'},
   {cmd:'db.students.insertOne({ _id: 123, name: "Ebony", gpa: 3.2 })',pre:2,label:'the same insertOne a second time'}]},
 find:{coll:'autos',docs:ch7_AUTOS,ops:[
   {cmd:'db.autos.find({})'},
   {cmd:'db.autos.find({ year: { $gte: 2013 } })'},
   {cmd:'db.autos.findOne({ year: { $gte: 2013 } })'},
   {cmd:'db.autos.findOne({ year: { $gte: 2016 } })'},
   {cmd:'db.autos.find({ year: { $gte: 2016 } })'}]},
 query:{coll:'autos',docs:ch7_AUTOS,ops:[
   {cmd:'db.autos.find({ options: "sunroof" })'},
   {cmd:'db.autos.find({ year: 2013, price: { $lt: 15000 } })'},
   {cmd:'db.autos.find({ price: { $gte: 13000, $lte: 14000 } })'},
   {cmd:'db.autos.find({ price: { $gte: 13000 }, price: { $lte: 14000 } })'},
   {cmd:'db.autos.find({ year: "2013" })'},
   {cmd:'db.autos.find({ make: "ford" })'},
   {cmd:'db.autos.find({ $and: [ { price: { $lte: 15000 } }, { options: { $in: ["sunroof", "antitheft", "moon roof"] } } ] })'},
   {cmd:'db.autos.find({ $or: [ { make: "Honda" }, { year: { $ne: 2013 } } ] })'},
   {cmd:'db.autos.find({ make: { $nin: ["Ford", "Honda"] } })'}]},
 update:{coll:'autos',docs:ch7_AUTOS,ops:[
   {cmd:'db.autos.find({ price: { $gt: 10000 } })'},
   {cmd:'db.autos.updateOne({ price: { $gt: 10000 } }, { $set: { sold: true } })'},
   {cmd:'db.autos.updateMany({ price: { $gt: 10000 } }, { $set: { sold: true } })'},
   {cmd:'db.autos.updateOne({ price: { $gt: 10000 } }, { $set: { year: 2000, options: [] } })'},
   {cmd:'db.autos.updateOne({ _id: 300 }, { $set: { make: "Dodge" } })'},
   {cmd:'db.autos.updateOne({ _id: 100 }, { year: 2000 })'}]},
 ops:{coll:'students',docs:ch7_STU_B,ops:[
   {cmd:'db.students.updateOne({ name: "Sue" }, { $set: { gpa: 4.0 } })'},
   {cmd:'db.students.updateOne({ name: "Sue" }, { $inc: { gpa: 0.1 } })'},
   {cmd:'db.students.updateOne({ name: "Sue" }, { $unset: { gpa: "", birthDate: "" } })'},
   {cmd:'db.students.updateOne({ name: "Sue" }, { $rename: { name: "firstName" } })'},
   {cmd:'db.students.updateOne({ name: "Sue" }, { $currentDate: { birthDate: true } })'},
   {cmd:'db.students.updateOne({ name: "Sue" }, { $set: { sold: true } })'},
   {cmd:'db.students.updateMany({}, { $inc: { gpa: -0.5 } })'}]},
 incs:{coll:'autos',docs:ch7_AUTOS,ops:[
   {cmd:'db.autos.updateOne({ _id: 100 }, { $inc: { price: -500, year: 2 } })'},
   {cmd:'db.autos.updateOne({ _id: 100 }, { $currentDate: { soldDate: true } })'},
   {cmd:'db.autos.updateOne({ _id: 300 }, { $inc: { likes: 1 } })'}]},
 del:{coll:'students',docs:ch7_STU,ops:[
   {cmd:'db.students.deleteOne({ gpa: { $lt: 3.5 } })'},
   {cmd:'db.students.deleteMany({ gpa: { $gt: 3.5 } })'},
   {cmd:'db.students.deleteOne({})'},
   {cmd:'db.students.deleteMany({})'},
   {cmd:'db.students.deleteOne({ name: "Nobody" })'}]},
 any:{coll:'students',docs:ch7_STU,ops:[
   {cmd:'db.students.insertOne({ name: "Bob", gpa: 7 })',ids:['6279431afc4ebd4933877aa1']},
   {cmd:'db.students.insertOne({ gpa: 3.2 })',ids:['6279431afc4ebd4933877aa1']},
   {cmd:'db.students.insertOne({ nmae: "Al", gpa: "high" })',ids:['6279431afc4ebd4933877aa1']}]}};
/*CH7-DB-END*/

function ch7_esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
if(!document.getElementById('ch7-css')){var ch7_st=document.createElement('style');ch7_st.id='ch7-css';ch7_st.textContent=[
'.ch7-cap{margin:8px 0 0;font-size:14px}',
'.ch7-lbl{margin:10px 0 4px;font:600 13px var(--f-ui);color:var(--muted)}',
'.ch7-lbl:first-child{margin-top:0}',
'.ch7-tab{font-size:14px;margin:0}.ch7-tab td,.ch7-tab th{padding:4px 8px;vertical-align:top}',
'.ch7-tab code{white-space:normal;overflow-wrap:anywhere}',
'.ch7-tab td:first-child{min-width:8.5em}.ch7-tab td:first-child code{overflow-wrap:normal;word-break:normal}',
'.ch7-tab .ch7-tnote td{font-size:13px;color:var(--muted)}',
'.ch7-term{margin:0}',
/* the database view */
'.ch7-dbv .ch7-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 8px;font:14px var(--f-ui)}',
'.ch7-dbv .ch7-bar label{display:flex;gap:8px;align-items:center;min-width:0;flex:1 1 auto}',
'.ch7-dbv select{min-width:0;max-width:100%;flex:1 1 auto;font:13px var(--f-mono,monospace)}',
'.ch7-cmd{margin:0 0 6px;font:13px/1.45 var(--f-mono,monospace);white-space:pre-wrap;overflow-wrap:anywhere;padding:6px 8px;border:1px solid var(--line);border-radius:8px;background:var(--card)}',
'.ch7-cmd b{color:var(--muted);font-weight:500}',
'.ch7-reply{margin:0 0 10px;font:13px/1.45 var(--f-mono,monospace);white-space:pre-wrap;overflow-wrap:anywhere;color:var(--ink)}',
'.ch7-reply.err{color:var(--bad,#b3261e)}',
'.ch7-coll{border:1px dashed var(--line);border-radius:10px;padding:8px}',
'.ch7-coll>p{margin:0 0 6px;font:600 12.5px var(--f-ui);color:var(--muted)}',
'.ch7-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 6px;padding-top:4px}',
'@media (max-width:560px){.ch7-cards{grid-template-columns:minmax(0,1fr)}}',
'.ch7-doc{position:relative;border:1px solid var(--line);border-radius:8px;background:var(--card);padding:5px 8px;font:12.5px/1.4 var(--f-mono,monospace);min-width:0}',
'.ch7-doc div{white-space:pre-wrap;overflow-wrap:anywhere}',
'.ch7-doc .k{color:var(--muted)}',
'.ch7-doc.hit{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent);background:var(--accent-soft)}',
'.ch7-doc.dim{opacity:.45}',
'.ch7-doc.gone{opacity:.5;border-style:dashed}.ch7-doc.gone div{text-decoration:line-through}',
'.ch7-doc mark{background:var(--accent-soft);color:inherit;outline:1px solid var(--accent);border-radius:3px;padding:0 2px}',
'.ch7-doc del{color:var(--bad,#b3261e)}',
'.ch7-tag{position:absolute;top:-8px;right:8px;padding:0 4px;background:var(--card);border-radius:4px;font:600 11px/14px var(--f-ui);color:var(--ink)}',
'.ch7-doc.gone .ch7-tag{color:var(--bad,#b3261e)}',
'.ch7-fresh{animation:ch7in .4s ease-out}@keyframes ch7in{from{opacity:.2}to{opacity:1}}',
'@media (prefers-reduced-motion: reduce){.ch7-fresh{animation:none}}',
/* step player of the chain */
'.ch7-chain pre.code{margin:0 0 8px}',
'.ch7-nav{display:flex;gap:8px;align-items:center;margin:8px 0;font:14px var(--f-ui)}',
'.ch7-nav .note{flex:1 1 auto;min-width:0}',
'.ch7-ct{font:13px/1.35 var(--f-ui)}.ch7-ct>div{display:grid;grid-template-columns:4em 2.6em 6.6em minmax(0,1fr) minmax(0,1.1fr);gap:6px;padding:3px 6px;border-bottom:1px solid var(--line)}.ch7-ct>div.h{font-weight:600;color:var(--muted)}.ch7-ct>div.on{background:var(--accent-soft)}.ch7-ct>div.dim{opacity:.45}.ch7-ct span:last-child{color:var(--muted);font-size:12.5px}@media (max-width:520px){.ch7-ct>div{grid-template-columns:4em 2.6em 6.6em minmax(0,1fr)}.ch7-ct span:last-child{grid-column:1/-1}}.ch7-chain pre.code{font-size:13px;line-height:1.4}',
'.ch7-what{margin:0 0 6px;font:14px/1.45 var(--f-ui)}',
'.ch7-out{margin:8px 0 0;font:13px/1.45 var(--f-mono,monospace);white-space:pre;min-height:1.4em}',
/* the three-box map */
'.ch7-jm{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr);gap:6px;align-items:center;margin:4px 0 12px}',
'.ch7-jb{border:1px solid var(--line);border-radius:10px;padding:10px;background:var(--card);font:14px/1.35 var(--f-ui);text-align:center;min-width:0}',
'.ch7-jb b{display:block;font-size:15px}.ch7-jb span{display:block;color:var(--muted);font-size:13px}.ch7-jb small{display:block;margin-top:6px;font-size:13px}',
'.ch7-jb.lit{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent);background:var(--accent-soft)}',
'.ch7-jb.db{border-radius:10px 10px 18px 18px}',
'.ch7-ja{display:flex;flex-direction:column;align-items:center;font:12px/1.2 var(--f-ui);color:var(--muted);max-width:9.5em;text-align:center;overflow-wrap:anywhere}',
'.ch7-ja i{font-style:normal;font-size:18px;line-height:1;color:var(--ink)}',
'.ch7-ja.lit span{color:var(--ink);font-weight:600}',
'@media (max-width:640px){.ch7-jm{grid-template-columns:minmax(0,1fr)}.ch7-ja{flex-direction:row;gap:6px;max-width:none;justify-content:center}.ch7-ja i{transform:rotate(90deg)}}'
].join('\n');document.head.appendChild(ch7_st)}

/* ---------- the database view ---------- */
function ch7_fmt(v){var k=ch7_kind(v);
  if(k==='oid')return 'ObjectId(\''+v.$oid+'\')';if(k==='date')return 'ISODate(\''+v.toISOString()+'\')';
  if(k==='string')return '\''+v+'\'';if(k==='null')return 'null';
  if(k==='array')return v.length?'[ '+v.map(ch7_fmt).join(', ')+' ]':'[]';
  if(k==='object')return '{ '+Object.keys(v).map(function(f){return f+': '+ch7_fmt(v[f])}).join(', ')+' }';
  return String(v)}
function ch7_card(d,cls,tag,before){var lines=[],seen={};
  Object.keys(d).forEach(function(f){seen[f]=1;var ch=before&&(!(f in before)||!ch7_same(before[f],d[f]));
    var t='<span class="k">'+ch7_esc(f)+':</span> '+ch7_esc(ch7_fmt(d[f]));lines.push('<div>'+(ch?'<mark>'+t+'</mark>':t)+'</div>')});
  if(before)Object.keys(before).forEach(function(f){if(!seen[f])lines.push('<div><del><span class="k">'+ch7_esc(f)+':</span> '+ch7_esc(ch7_fmt(before[f]))+'</del></div>')});
  return '<div class="ch7-doc'+(cls?' '+cls:'')+'">'+(tag?'<span class="ch7-tag">'+tag+'</span>':'')+lines.join('')+'</div>'}
function ch7_reply(r){
  if(r.err)return r.err.name+': '+r.err.message;
  if(r.fn==='find')return r.found.length?r.found.length+' document'+(r.found.length===1?'':'s')+' (lit): _id '+r.found.map(function(d){return ch7_fmt(d._id)}).join(', '):'(nothing printed: an empty result, not null and not an error)';
  if(r.fn==='findOne')return r.found?'one document (lit): _id '+ch7_fmt(r.found._id):'null';
  if(r.fn==='insertOne')return '{ acknowledged: true, insertedId: '+ch7_fmt(r.inserted[0])+' }';
  if(r.fn==='insertMany')return '{\n  acknowledged: true,\n  insertedIds: {\n'+r.inserted.map(function(id,k){return '    \''+k+'\': '+ch7_fmt(id)}).join(',\n')+'\n  }\n}';
  if(r.count&&'deletedCount' in r.count)return '{ acknowledged: true, deletedCount: '+r.count.deletedCount+' }';
  if(r.count)return '{ acknowledged: true, insertedId: null, matchedCount: '+r.count.matchedCount+', modifiedCount: '+r.count.modifiedCount+', upsertedCount: 0 }';
  return ''}
function ch7_dbView(host,set,o){host=typeof host==='string'?document.getElementById(host):host;if(!host)return;o=o||{};
  FIGK.figure(host,{html:'<div class="ch7-dbv">'+(o.guess?'<div class="ch7-g"></div>':'')+
    '<div class="ch7-bar"><label>'+(o.label||'Command')+' <select class="in">'+set.ops.map(function(op,k){return '<option value="'+k+'">'+ch7_esc(op.label||op.cmd.replace(/^db\.\w+\./,''))+'</option>'}).join('')+'</select></label></div>'+
    '<pre class="ch7-cmd"></pre><pre class="ch7-reply" aria-live="polite"></pre><div class="ch7-coll"><p></p><div class="ch7-cards"></div></div></div>',
    caption:o.caption||'Each command runs on the starting collection. Results match MongoDB 8.'});
  var sel=host.querySelector('select'),cmd=host.querySelector('.ch7-cmd'),rep=host.querySelector('.ch7-reply'),cards=host.querySelector('.ch7-cards'),head=host.querySelector('.ch7-coll>p');
  if(o.open!=null)sel.value=String(o.open);
  function draw(fresh){var op=set.ops[+sel.value],base=set.docs,pre=null;
    if(op.pre!=null){pre=set.ops[op.pre];base=ch7_run(base,pre.cmd,pre.ids).docs}
    var r=ch7_run(base,op.cmd,op.ids),hit={};r.hits.forEach(function(h){hit[h]=1});
    cmd.innerHTML=pre?'<b>first: '+ch7_esc(pre.cmd)+'</b>\nthen:  '+ch7_esc(op.cmd):'';cmd.hidden=!pre;
    rep.textContent=ch7_reply(r);rep.className='ch7-reply'+(r.err?' err':'');
    var reading=r.fn==='find'||r.fn==='findOne',html=[],f=fresh?' ch7-fresh':'';
    if(r.fn==='deleteOne'||r.fn==='deleteMany'){base.forEach(function(d){var g=hit[ch7_key(d._id)];html.push(ch7_card(d,(g?'gone':'')+f,g?'deleted':''))})}
    else{var byKey={};base.forEach(function(d){byKey[ch7_key(d._id)]=d});
      r.docs.forEach(function(d){var k=ch7_key(d._id),old=byKey[k];
        if(!old)html.push(ch7_card(d,'hit'+f,'new'));
        else if(reading)html.push(ch7_card(d,hit[k]?'hit'+f:(r.hits.length?'dim':''),hit[k]?(r.fn==='findOne'?'first match':'match'):''));
        else if(hit[k]){var ch=!ch7_same(old,d);html.push(ch7_card(d,'hit'+f,ch?'changed':'matched, unchanged',ch?old:null))}
        else html.push(ch7_card(d,r.hits.length?'dim':''))})}
    head.textContent=set.coll+' collection: '+(r.err&&!r.inserted?'unchanged':r.docs.length+' document'+(r.docs.length===1?'':'s')+(reading||r.err?'':' after the command'));
    cards.innerHTML=html.join('')}
  sel.onchange=function(){draw(true)};draw(false);
  if(o.guess)ch7_WL.guess(host.querySelector('.ch7-g'),{prompt:o.guess.prompt,choices:o.guess.choices,answer:o.guess.answer,onPick:function(){sel.value=String(o.guess.op);draw(true)}});
  return {pick:function(k){sel.value=String(k);draw(true)}}}
/* a still picture of documents (no command), for the documents slide */
function ch7_docs(title,docs,hitFirst){return '<div class="ch7-dbv"><div class="ch7-coll"><p>'+title+'</p><div class="ch7-cards">'+docs.map(function(d,k){return ch7_card(d,hitFirst&&k===0?'hit':'',hitFirst&&k===0?'one document':'')}).join('')+'</div></div></div>'}

/* ---------- the query chain, step by step (Mongoose results, see _verify/practice-keys.js) ---------- */
var ch7_FIVE=[
 {name:'Dana',gpa:3.3,birthDate:'2008-01-15',interests:['gardening','biking']},
 {name:'Sue',gpa:3.1,birthDate:'2006-11-02',interests:['biking','reading']},
 {name:'Greg',gpa:3.2,birthDate:'1998-06-30',interests:['fishing','tennis']},
 {name:'Li',gpa:4.0,birthDate:'2001-02-06',interests:['rock climbing']},
 {name:'Mara',gpa:2.6,birthDate:'2002-05-06',interests:['dancing','coding']}];
var ch7_CHAIN=['async function findStudents() {','   const students = await Student.find({ gpa: { $gte: 3 } })','      .where("interests").in(["fishing", "biking"])','      .sort({ "birthDate": "desc" })','      .limit(2)','      .exec();','   students.forEach(function(stu) {','      console.log(stu.name);','   });','}'];
var ch7_CSTEPS=[
 {hl:[],note:'The students collection: five documents. Nothing has run yet.',out:[],order:[0,1,2,3,4],drop:{}},
 {hl:[2],note:'<code>find({ gpa: { $gte: 3 } })</code> keeps students with a gpa of 3 or more. Mara (2.6) drops out.',out:[],order:[0,1,2,3,4],drop:{4:'gpa 2.6'}},
 {hl:[3],note:'<code>.where("interests").in([...])</code> keeps those whose interests array holds fishing or biking. Li drops out.',out:[],order:[0,1,2,3,4],drop:{4:'gpa 2.6',3:'no fishing or biking'}},
 {hl:[4],note:'<code>.sort({ "birthDate": "desc" })</code>: newest birth date first. Dana (2008), Sue (2006), Greg (1998).',out:[],order:[0,1,2,3,4],drop:{4:'gpa 2.6',3:'no fishing or biking'}},
 {hl:[5],note:'<code>.limit(2)</code> keeps only the first two of that sorted list. Greg drops out.',out:[],order:[0,1,2,3,4],drop:{4:'gpa 2.6',3:'no fishing or biking',2:'third after sorting'}},
 {hl:[6,7,8,9],note:'<code>.exec()</code> runs the query and resolves to the two documents; the loop prints their names.',out:['Dana','Sue'],order:[0,1,2,3,4],drop:{4:'gpa 2.6',3:'no fishing or biking',2:'third after sorting'}}];
function ch7_chain(){var host=document.getElementById('ch7-chain');if(!host)return;
  FIGK.figure(host,{html:'<div class="ch7-chain"><div class="ch7-g"></div><div class="ch7-cc"></div>'+
    '<div class="ch7-nav"><span class="sm"><button type="button" class="btn ch7-prev">Back</button> <button type="button" class="btn ch7-next">Next step</button></span><span class="note muted" aria-live="polite"></span></div>'+
    '<p class="ch7-what"></p><div class="ch7-ct" role="table" aria-label="students collection"></div>'+'</div>',
    caption:'Same result on real Mongoose 9 and MongoDB 8.'});
  var k=0,cc=host.querySelector('.ch7-cc'),cards=host.querySelector('.ch7-ct'),what=host.querySelector('.ch7-what'),cnt=host.querySelector('.ch7-nav .note'),prev=host.querySelector('.ch7-prev'),next=host.querySelector('.ch7-next');
  function draw(fresh){var s=ch7_CSTEPS[k];
    cc.innerHTML='<pre class="code">'+ch7_CHAIN.map(function(l,i){l=ch7_esc(l);return s.hl.indexOf(i+1)>=0?'<span class="hl">'+l+'</span>':l+'\n'}).join('').replace(/\n$/,'')+'</pre>';
    var order=k>=3?[0,1,2,3,4]:[0,1,2,3,4];if(k>=3)order=[0,1,2,4,3];
    cards.innerHTML='<div class="h" role="row"><span>name</span><span>gpa</span><span>birthDate</span><span>interests</span><span></span></div>'+order.map(function(i){var d=ch7_FIVE[i],gone=s.drop[i];
      return '<div role="row" class="'+(gone?'dim':(k>0?'on':''))+(fresh?' ch7-fresh':'')+'"><span>'+d.name+'</span><span>'+d.gpa.toFixed(1)+'</span><span>'+d.birthDate+'</span><span>'+d.interests.join(', ')+'</span><span>'+(gone?'out: '+gone:(k>0?'kept':''))+'</span></div>'}).join('');
    what.innerHTML=s.note;cnt.textContent='Step '+k+' of 5';if(s.out.length)what.innerHTML=s.note+' Console: <code>'+s.out.join('</code>, then <code>')+'</code>.';
    prev.disabled=k===0;next.disabled=k===5}
  prev.onclick=function(){if(k>0){k--;draw(true)}};next.onclick=function(){if(k<5){k++;draw(true)}};draw(false);
  /* wrong choices: Greg, Sue = reads "desc" as oldest first; Dana, Sue, Greg = forgets limit(2);
     nothing = reads .in([...]) as needing every listed value. */
  ch7_WL.guess(host.querySelector('.ch7-g'),{prompt:'Before stepping: what does the console print?',
    choices:['Dana, Sue','Greg, Sue','Dana, Sue, Greg','Nothing: no student has both'],answer:0,onPick:function(){k=5;draw(true)}})}

/* ---------- Mongoose server code ---------- */
var ch7_SCHEMA_LINES=['const studentSchema = new mongoose.Schema({','   name:      { type: String, required: true },','   gpa:       { type: Number, min: 0, max: 4 },','   birthDate: { type: Date, default: Date.now },','   interests: [ String ]','});'];
var ch7_CREATE=ch7_L('const express = require("express");','const mongoose = require("mongoose");','mongoose.connect("mongodb://localhost/mydb");','').concat('\n',ch7_L.apply(null,ch7_SCHEMA_LINES),'\n',ch7_L(
 'const Student = mongoose.model("Student", studentSchema);','const app = express();','',
 'app.get("/create", async function(req, res) {','   const stu = new Student({','      name: "Sue Black",','      gpa: 3.1,','      birthDate: "2006-11-02",','      interests: ["biking", "reading"]','   });',
 '   await stu.save();','   console.log(stu);','   res.send(`Saved ${stu.name}.`);','});','','app.listen(8080);'));
var ch7_VALID=ch7_L('const express = require("express");','const mongoose = require("mongoose");','mongoose.connect("mongodb://localhost/mydb");','').concat('\n',ch7_L.apply(null,ch7_SCHEMA_LINES),'\n',ch7_L(
 'const Student = mongoose.model("Student", studentSchema);','const app = express();','',
 'app.get("/create", async function(req, res) {','   const stu = new Student({','      name: "Sue Black",','      gpa: 3.1,','      birthDate: "2006-11-02",','      interests: ["biking", "reading"]','   });',
 '   try {','      await stu.save();','      res.send(`Saved ${stu.name}.`);','   }','   catch (err) {','      res.status(400).send(err.message);','   }','});',
 'app.get("/students", async function(req, res) {','   const students = await Student.find({});','   res.json(students);','});','','app.listen(8080);'));
var ch7_STUMODEL=ch7_L('const mongoose = require("mongoose");','').concat('\n',ch7_L.apply(null,ch7_SCHEMA_LINES),'\n',ch7_L('','module.exports = mongoose.model("Student", studentSchema);'));
var ch7_FIND=ch7_L('const express = require("express");','const mongoose = require("mongoose");','const Student = require("./models/student");','mongoose.connect("mongodb://localhost/mydb");','const app = express();','',
 'app.get("/find", async function(req, res) {','   const students = await Student.find({ name: req.query.name });','   res.json(students);','});','',
 'app.get("/findOne", async function(req, res) {','   const stu = await Student.findOne({ name: req.query.name });','   if (stu === null) {','      res.send("No student named " + req.query.name);','   }','   else {','      res.json(stu);','   }','});','',
 'app.get("/students/:id", async function(req, res) {','   try {','      const stu = await Student.findById(req.params.id);','      res.json(stu);','   }','   catch (err) {','      res.status(400).send(err.message);','   }','});','','app.listen(8080);');
var ch7_UPD=ch7_L('const express = require("express");','const mongoose = require("mongoose");','const Student = require("./models/student");','mongoose.connect("mongodb://localhost/mydb");','const app = express();','',
 'app.get("/raise", async function(req, res) {','   const stu = await Student.findOne({ name: "Mara" });','   stu.gpa += 0.1;','   await stu.save();','   res.send(`${stu.name} now has gpa ${stu.gpa}`);','});','',
 'app.get("/update", async function(req, res) {','   const result = await Student.updateOne({ name: "Dana" }, { gpa: 9 });','   res.json(result);','});','',
 'app.get("/delete", async function(req, res) {','   const result = await Student.deleteOne({ gpa: { $gte: 3 } });','   res.json(result);','});','',
 'app.get("/students", async function(req, res) {','   const students = await Student.find({});','   res.send(students.map(s => s.name + " " + s.gpa).join(", "));','});','','app.listen(8080);');
var ch7_SEED_STU={Student:[
 {_id:'66901e8c09a55e28d1acc290',name:'Dana',gpa:3.3,birthDate:'2008-01-15',interests:['gardening','biking']},
 {_id:'66901e8c09a55e28d1acc291',name:'Sue',gpa:3.1,birthDate:'2006-11-02',interests:['biking','reading']},
 {_id:'66901e8c09a55e28d1acc292',name:'Greg',gpa:3.2,birthDate:'1998-06-30',interests:['fishing','tennis']},
 {_id:'66901e8c09a55e28d1acc293',name:'Li',gpa:4,birthDate:'2001-02-06',interests:['rock climbing']},
 {_id:'66901e8c09a55e28d1acc294',name:'Mara',gpa:2.6,birthDate:'2002-05-06',interests:['dancing','coding']}]};
/* myproject split into files */
var ch7_DBJS=ch7_L('const mongoose = require("mongoose");','','module.exports = function connectDb() {','   mongoose.connect("mongodb://localhost/mydb");','};');
var ch7_PROJ=ch7_L('const morgan = require("morgan");','const express = require("express");','const connectDb = require("./db");','const Student = require("./models/student");','','// Connect to MongoDB','connectDb();','const app = express();','',
 '// Middleware that parses URL-encoded form data','app.use(express.urlencoded({ extended: false }));','// Shows HTTP requests in the console','app.use(morgan("dev"));','// Serve static files from the public directory','app.use(express.static("public"));','',
 '// Return list of all students in the database','app.get("/students", async function(req, res) {','   const students = await Student.find({});','   let html = "<h1>Students</h1><ul>";','   for (let stu of students) {','      html += `<li>${stu.name}, gpa ${stu.gpa}</li>`;','   }','   res.send(html + "</ul>");','});','',
 '// Add a new student from the form','app.post("/create", async function(req, res) {','   const stu = new Student({','      name: req.body.name,','      gpa: req.body.gpa,','      birthDate: req.body.birthDate','   });','   try {','      await stu.save();','      res.send(`<p>Saved ${stu.name}.</p><a href="/students">See all students</a>`);','   }','   catch (err) {','      res.status(400).send(err.message);','   }','});','','app.listen(8080);');
var ch7_PROJ_HTML=ch7_L('<!DOCTYPE html>','<html>','<title>Students</title>','<body>','<form method="post" action="/create">','   <p><label>Name <input type="text" name="name"></label></p>','   <p><label>GPA <input type="number" name="gpa" step="0.1"></label></p>','   <p><label>Birth date <input type="date" name="birthDate"></label></p>','   <input type="submit" value="Save">','</form>','<p><a href="/students">See all students</a></p>','</body>','</html>');

/* ---------- Music API ---------- */
var ch7_STAGE_A=ch7_L('const express = require("express");','const app = express();','const router = express.Router();','','// GET request returns JSON-encoded song','router.get("/songs", function(req, res) {','   const song = {','      title: "Uptown Funk",','      artist: "Bruno Mars",','      popularity: 10,','      releaseDate: new Date(2014, 10, 10),','      genre: ["funk", "boogie"]','   };','   res.json(song);','});','','// All requests to API begin with /api','app.use("/api", router);','','app.listen(8080);');
var ch7_STAGE_B=ch7_L('const express = require("express");','const app = express();','const router = express.Router();','','// Middleware that parses HTTP requests with JSON body','app.use(express.json());','',
 '// GET request returns JSON-encoded songs','router.get("/songs", function(req, res) {','   const songs = [','      { title: "We Found Love", artist: "Rihanna", popularity: 10,','        releaseDate: "2011-10-22", genre: ["electro house"] },','      { title: "Happy", artist: "Pharrell Williams", popularity: 10,','        releaseDate: "2013-12-21", genre: ["soul", "new soul"] }','   ];','   res.json(songs);','});','',
 '// POST request of JSON-encoded song displays song in the console','router.post("/songs", function(req, res) {','   console.log(req.body);','   res.sendStatus(201);','});','','// All requests to API begin with /api','app.use("/api", router);','app.listen(8080);');
var ch7_MSERVER=ch7_L('const express = require("express");','const connectDb = require("./db");','const router = require("./routes/songs");','','connectDb();','const app = express();','','// Parse JSON request bodies, serve the pages in public','app.use(express.json());','app.use(express.static("public"));','','// All song routes begin with /api/songs','app.use("/api/songs", router);','','app.listen(8080);');
var ch7_MDB=ch7_L('const mongoose = require("mongoose");','','module.exports = function connectDb() {','   mongoose.connect("mongodb://localhost/musicdb");','};');
var ch7_MSONG=ch7_L('const mongoose = require("mongoose");','','const songSchema = new mongoose.Schema({','   title:       { type: String, required: true },','   artist:      String,','   popularity:  { type: Number, min: 1, max: 10 },','   releaseDate: { type: Date, default: Date.now },','   genre:       [ String ]','});','','module.exports = mongoose.model("Song", songSchema);');
var ch7_MROUTES=ch7_L('const express = require("express");','const Song = require("../models/song");','const router = express.Router();','',
 '// Get all songs, or the songs of one genre','router.get("/", async function(req, res) {','   let query = {};','   // Check if genre was supplied in query string','   if (req.query.genre) {','      query = { genre: req.query.genre };','   }','   try {','      const songs = await Song.find(query);','      res.json(songs);','   }','   catch (ex) {','      res.status(400).send(ex.message);','   }','});','',
 '// Get one song by its id','router.get("/:id", async function(req, res) {','   try {','      // Use the ID in the URL path to find the song','      const song = await Song.findById(req.params.id);','      res.json(song);','   }','   catch (ex) {','      res.status(400).send(ex.message);','   }','});','',
 '// Add a new song','router.post("/", async function(req, res) {','   try {','      const song = await Song.create(req.body);','      res.status(201).json(song);','   }','   catch (ex) {','      res.status(400).send(ex.message);','   }','});','',
 '// Update a song','router.put("/:id", async function(req, res) {','   // Song to update sent in body of request','   const song = req.body;','   try {','      // Replace existing song fields with updated song','      const result = await Song.updateOne({ _id: req.params.id }, song);','      if (result.matchedCount === 0) {','         res.sendStatus(404);','      }','      else {','         res.sendStatus(204);','      }','   }','   catch (ex) {','      res.status(400).send(ex.message);','   }','});','',
 '// Delete a song','router.delete("/:id", async function(req, res) {','   try {','      const result = await Song.deleteOne({ _id: req.params.id });','      if (result.deletedCount === 0) {','         res.sendStatus(404);','      }','      else {','         res.sendStatus(204);','      }','   }','   catch (ex) {','      res.status(400).send(ex.message);','   }','});','','module.exports = router;');
var ch7_HELLO_ID='56ec1e48960dd58447478cdf',ch7_FUNK_ID='56f00ce0853096ac12c88ba5',ch7_GONE_ID='66901e8c09a55e28d1acc296';
var ch7_SEED_SONGS={Song:[
 {_id:ch7_FUNK_ID,title:'Uptown Funk',artist:'Bruno Mars',popularity:10,releaseDate:'2014-11-10',genre:['funk','boogie']},
 {_id:ch7_HELLO_ID,title:'Hello',artist:'Adele',popularity:9,releaseDate:'2015-10-23',genre:['soul','pop']},
 {_id:'56f00ce0853096ac12c88ba6',title:'Royals',artist:'Lorde',popularity:8,releaseDate:'2013-06-03',genre:['pop']},
 {_id:'56f00ce0853096ac12c88ba8',title:'Brick House',artist:'Commodores',popularity:8,releaseDate:'1977-08-26',genre:['disco','funk']},
 {_id:'56f00ce0853096ac12c88ba9',title:'Super Freak',artist:'Rick James',popularity:8,releaseDate:'1981-07-10',genre:['funk']}]};
var ch7_HELLO_JSON='{"title":"Hello","artist":"Adele","popularity":9,"releaseDate":"2015-10-23","genre":["soul","pop"]}';
function ch7_jreq(method,url,body,label){return {method:method,url:url,body:body,ctype:'application/json',label:label||(method+' '+url+'  '+body)}}
function ch7_mfiles(extra){var f={'server.js':ch7_MSERVER,'routes/songs.js':ch7_MROUTES,'models/song.js':ch7_MSONG,'db.js':ch7_MDB};for(var k in extra||{})f[k]=extra[k];return f}
/* pages that call the API */
var ch7_SONGS_HTML=ch7_L('<!DOCTYPE html>','<html>','<head>','<title>Songs</title>','<script>','addEventListener("DOMContentLoaded", async function() {','   const response = await fetch("/api/songs");','   const songs = await response.json();','   let html = "";','   for (let song of songs) {','      html += `<li>${song.title} - ${song.artist}</li>`;','   }','   document.querySelector("ul").innerHTML = html;','});','<\/script>','</head>','<body>','<h1>Songs</h1>','<ul></ul>','</body>','</html>');
var ch7_ADD_HTML=ch7_L('<!DOCTYPE html>','<html>','<head>','<title>Add song</title>','<script>','addEventListener("DOMContentLoaded", function() {','   document.querySelector("#addBtn").addEventListener("click", addSong);','});','',
 'async function addSong() {','   // Create a song object from the form fields','   const song = {','      title: document.querySelector("#title").value,','      artist: document.querySelector("#artist").value,','      releaseDate: document.querySelector("#released").value,','      popularity: document.querySelector("#popular").value,','      genre: document.querySelector("#genre").value ?','         document.querySelector("#genre").value.split(",") : []','   };',
 '   // POST a JSON-encoded song to Music API','   const response = await fetch("/api/songs", {','      method: "POST",','      headers: { "Content-Type": "application/json" },','      body: JSON.stringify(song)','   });',
 '   if (response.ok) {','      const results = await response.json();','      alert("Added song with ID " + results._id);','      // Reset the form after adding the song','      document.querySelector("form").reset();','   }','   else {','      document.querySelector("#error").textContent = "Cannot add song.";','   }','}','<\/script>','</head>','<body>','<form>',
 '   <p><label for="title">Title:</label> <input type="text" id="title"></p>','   <p><label for="artist">Artist:</label> <input type="text" id="artist"></p>','   <p><label for="released">Released:</label> <input type="date" id="released"></p>','   <p><label for="popular">Popularity:</label> <input type="number" min="1" max="10" id="popular"></p>','   <p><label for="genre">Genre:</label> <input type="text" id="genre"></p>','   <p><input type="button" id="addBtn" value="Add"></p>','   <p id="error"></p>','</form>','</body>','</html>');
var ch7_OK_HTML=ch7_L('<!DOCTYPE html>','<html>','<head>','<title>Delete test</title>','<script>','addEventListener("DOMContentLoaded", async function() {','   try {','      const response = await fetch("/api/songs/'+ch7_GONE_ID+'", {','         method: "DELETE"','      });','      console.log("ok:", response.ok, "status:", response.status);','   }','   catch (err) {','      console.log("caught:", err.message);','   }','});','<\/script>','</head>','<body>','<h1>Delete test</h1>','</body>','</html>');
var ch7_DEL_HTML=ch7_L('<!DOCTYPE html>','<html>','<head>','<title>Delete song</title>','<script>','addEventListener("DOMContentLoaded", async function() {','   document.querySelector("#deleteBtn").addEventListener("click", deleteSong);','   getAllSongs();','});','',
 '// Load all songs into the drop-down list','async function getAllSongs() {','   const response = await fetch("/api/songs");','   if (response.ok) {','      const songs = await response.json();','      let html = "";','      for (let song of songs) {','         html += `<option value="${song._id}">${song.title}</option>`;','      }','      document.querySelector("#songDropDown").innerHTML = html;','   }','}','',
 'async function deleteSong() {','   // Get the song ID of the selected song','   const songId = document.querySelector("#songDropDown option:checked").value;','   const response = await fetch("/api/songs/" + songId, {','      method: "DELETE"','   });','   if (response.ok) {','      // Successfully deleted song','      getAllSongs();','   }','   else {','      document.querySelector("#error").textContent = "Cannot delete song.";','   }','}','<\/script>','</head>','<body>','<form>','   <select id="songDropDown"></select>','   <input type="button" value="Delete" id="deleteBtn">','   <div id="error"></div>','</form>','</body>','</html>');

/* the chain slide only: its explanation waits until the last step (other guess slides use the engine's holdGuess and .after-guess) */
function ch7_hold(host){host=typeof host==='string'?document.getElementById(host):host;var root=document.getElementById('slide')||document;
  var hid=[].slice.call(root.querySelectorAll('.ch7-after,.remember'));hid.forEach(function(e){e.style.display='none'});
  function show(){hid.forEach(function(e){e.style.display=''})}
  if(host)host.addEventListener('click',function(ev){if(ev.target.closest&&ev.target.closest('.wl-gc button,.wl-justrun'))show()});return show}
/* ---------- hooks ---------- */
function ch7_s(id,o){var p=ch7_WL.panel(id,Object.assign({mode:'server',port:8080},o));
  /* open the code on the marked route (a route far down routes/songs.js would otherwise sit below the fold) */
  if(p&&o.lines&&p.mark)[60,400].forEach(function(t){setTimeout(function(){try{p.mark(o.lines)}catch(e){}},t)});return p}
function ch7_page(id,page,o){var f={};f['public/'+page]=o.html;var q=o.panel||{},p=ch7_WL.panel(id,Object.assign({mode:'dom',port:8080,files:ch7_mfiles(f),hidden:['db.js','models/song.js'],seed:ch7_SEED_SONGS,startUrl:'/'+page,open:'public/'+page},q));
  if(p&&q.lines&&p.mark)[60,400].forEach(function(t){setTimeout(function(){try{p.mark(q.lines)}catch(e){}},t)});return p}
var ch7_SUE_DOC={name:'Sue',gpa:3.1,interests:['biking','reading'],address:{city:'Dallas',state:'TX'}};
Object.assign(AFTER,{
 ch7_docs:function(){var h=document.getElementById('ch7-docs');if(!h)return;
   FIGK.figure(h,{html:ch7_docs('students collection',[ch7_SUE_DOC,{name:'Larry',gpa:2.5,interests:['RPGs','chess']},{name:'Anne',gpa:4.0,interests:['coding','Pilates']}],true),
     caption:'One document is lit: field/value pairs, an array value (interests) and a nested document (address). Together the documents form the students collection.'})},
 ch7_ids:function(){ch7_dbView('ch7-ids',ch7_DBV.ids,{caption:'The ObjectIds are the ones mongosh printed in the original example; yours would differ. Results match MongoDB 8.'})},
 ch7_find:function(){ch7_dbView('ch7-find',ch7_DBV.find,{open:1})},
 ch7_query:function(){ch7_dbView('ch7-query',ch7_DBV.query,{label:'Query'})},
 ch7_update:function(){ch7_dbView('ch7-update',ch7_DBV.update,{
   /* wrong choices: all four = forgets updateOne stops at the first match; only 400 = thinks it takes the last match;
      none = thinks $set cannot add a field that is not there yet. */
   guess:{prompt:'All four match. After <code>updateOne(</code>that query<code>, { $set: { sold: true } })</code>, which autos have <code>sold</code>?',
   choices:['Only 100','100, 200, 300 and 400','Only 400','None: the autos have no sold field'],op:1,answer:0}})},
 ch7_ops:function(){ch7_dbView('ch7-ops',ch7_DBV.ops,{caption:'Sue\'s document before each command: gpa 3.1 and a birthDate. Marked lines changed; struck lines were removed. Results match MongoDB 8.'})},
 ch7_del:function(){ch7_dbView('ch7-del',ch7_DBV.del)},
 ch7_any:function(){ch7_dbView('ch7-any',ch7_DBV.any,{caption:'The shell stores each of these without a word. Results match MongoDB 8.'})},
 ch7_create:function(){ch7_s('ch7-create',{files:{'server.js':ch7_CREATE},requests:['GET /create'],
   steps:[{lines:[3],note:'<code>mongoose.connect()</code> opens a connection to the mydb database on this machine. MongoDB creates mydb the first time something is stored.'},
    {lines:'5-10',note:'The schema describes a student: name is a required String, gpa a Number from 0 to 4, birthDate a Date that defaults to now, interests an array of Strings.'},
    {lines:[11],note:'<code>mongoose.model()</code> compiles the schema into the model <code>Student</code>, which works on the collection <b>students</b>.'},
    {lines:[14,26],note:'The route callback is marked <code>async</code>, so it may use <code>await</code>. Then the server starts listening on port 8080.'},
    {lines:'15-20',note:'The browser requests /create. <code>new Student({...})</code> builds a document in memory. Mongoose has already given it an <code>_id</code>; nothing is stored yet.',state:{stored:'nothing yet'}},
    {lines:[21],note:'<code>await stu.save()</code> stores the document in the students collection and waits until MongoDB confirms. The stored document gains the version key <code>__v: 0</code>.',state:{stored:'Sue Black, gpa 3.1, birthDate 2006-11-02, interests biking and reading, __v 0'}},
    {lines:[23],note:'Only after the save finishes does the route send "Saved Sue Black." to the browser.'}]})},
 ch7_valid:function(){var V=ch7_VALID,rep=function(a,b){return {'server.js':V.replace(a,b)}};
   ch7_s('ch7-valid',{db:true,files:{'server.js':V},requests:['GET /create','GET /students'],variantLabel:'The new Student',
   variants:[{label:'as written (Sue Black)'},
    {label:'no name',files:rep('      name: "Sue Black",\n',''),lines:[16],note:'<code>name</code> is required: save() throws a ValidationError and nothing is stored.'},
    {label:'name: ""',files:rep('name: "Sue Black"','name: ""'),lines:[16],note:'An empty string does not count as a value for a required String.'},
    {label:'gpa: 5',files:rep('gpa: 3.1','gpa: 5'),lines:[17],note:'5 is above <code>max: 4</code>.'},
    {label:'gpa: "abc"',files:rep('gpa: 3.1','gpa: "abc"'),lines:[17],note:'"abc" cannot be cast to a Number. (A string like "3.5" would be cast and saved as 3.5.)'},
    {label:'no birthDate (Jack White)',files:rep('      name: "Sue Black",\n      gpa: 3.1,\n      birthDate: "2006-11-02",\n      interests: ["biking", "reading"]','      name: "Jack White",\n      gpa: 2.5,\n      interests: ["football"]'),lines:'16-18',note:'No birthDate given: the default <code>Date.now</code> fills in the current date and time.'},
    {label:'an extra field color',files:rep('      interests: ["biking", "reading"]','      interests: ["biking", "reading"],\n      color: "red"'),lines:[20],note:'A field that is not in the schema is dropped silently: no error, and the stored document has no color.'}]})},
 ch7_findp:function(){ch7_s('ch7-findp',{files:{'server.js':ch7_FIND,'models/student.js':ch7_STUMODEL},seed:ch7_SEED_STU,
   requests:['GET /find?name=Sue','GET /find?name=Nobody','GET /findOne?name=Sue','GET /findOne?name=Nobody','GET /students/66901e8c09a55e28d1acc291','GET /students/'+ch7_GONE_ID,'GET /students/abc']})},
 ch7_chain:function(){var show=ch7_hold('ch7-chain');ch7_chain();var n=document.querySelector('#ch7-chain .ch7-next');if(n)n.addEventListener('click',function(){if(n.disabled)show()})},
 ch7_updp:function(){ch7_s('ch7-updp',{files:{'server.js':ch7_UPD,'models/student.js':ch7_STUMODEL},seed:ch7_SEED_STU,
   requests:['GET /students','GET /raise','GET /update','GET /delete','GET /students']})},
 ch7_proj:function(){ch7_WL.panel('ch7-proj',{mode:'dom',port:8080,files:{'server.js':ch7_PROJ,'models/student.js':ch7_STUMODEL,'public/index.html':ch7_PROJ_HTML,'db.js':ch7_DBJS},hidden:['db.js'],seed:ch7_SEED_STU,startUrl:'/',open:'server.js',maxScreen:200})},
 ch7_rest:function(){ch7_s('ch7-rest',{form:'sequence',files:ch7_mfiles(),seed:ch7_SEED_SONGS,lanes:{browser:'Browser (client)',server:'Music API',db:'MongoDB'},
   requests:['GET /api/songs/'+ch7_FUNK_ID,'GET /api/songs']})},
 ch7_router:function(){ch7_s('ch7-router',{files:{'server.js':ch7_STAGE_A},requests:['GET /api/songs','GET /songs'],variantLabel:'Server code',
   variants:[{label:'router.get("/songs") under app.use("/api")'},{label:'app.get("/api/songs") instead',files:{'server.js':ch7_STAGE_A.replace('router.get("/songs"','app.get("/api/songs"')},lines:[6],note:'The same URLs give the same answers: the prefix now sits in the route path itself.'}]})},
 ch7_json:function(){var post=ch7_jreq('POST','/api/songs','{"title":"Stayin\' Alive","artist":"Bee Gees","popularity":9,"releaseDate":"1977-02-01","genre":["disco"]}','POST /api/songs  (JSON, Content-Type: application/json)');
   var plain={method:'POST',url:'/api/songs',body:post.body,ctype:'text/plain',label:'POST /api/songs  (same body, Content-Type: text/plain)'};
   ch7_s('ch7-json',{files:{'server.js':ch7_STAGE_B},requests:[post,plain,'GET /api/songs'],variantLabel:'Server code',
   variants:[{label:'with express.json()'},{label:'without express.json()',files:{'server.js':ch7_STAGE_B.replace('app.use(express.json());\n','')},lines:[6],note:'Nothing parses the body, so <code>req.body</code> is undefined, yet the route still answers 201.'}]})},
 ch7_mfiles:function(){ch7_s('ch7-mfiles',{db:true,files:ch7_mfiles(),open:'server.js',
   requests:['GET /api/songs',ch7_jreq('POST','/api/songs',ch7_HELLO_JSON,'POST /api/songs  (the Hello song)'),'GET /api/songs']})},
 ch7_search:function(){ch7_s('ch7-search',{files:ch7_mfiles(),open:'routes/songs.js',seed:ch7_SEED_SONGS,lines:'6-19',
   requests:['GET /api/songs?genre=funk','GET /api/songs?genre=rap','GET /api/songs?Genre=funk','GET /api/songs','GET /api/songs/'+ch7_FUNK_ID]})},
 ch7_three:function(){ch7_s('ch7-three',{files:ch7_mfiles(),open:'routes/songs.js',seed:ch7_SEED_SONGS,lines:'22-31',
   requests:['GET /api/songs/'+ch7_GONE_ID,'GET /api/songs/'+ch7_FUNK_ID,'GET /api/songs/someid'],
   /* wrong choices: 404 = expects findById to signal "not found" by itself; 400 = mixes this up with an id that cannot be cast;
      [] = confuses findById with find, which gives an array. */
   guess:{prompt:'<code>'+ch7_GONE_ID+'</code> is a valid ObjectId, but no song has it. What does <code>GET /api/songs/'+ch7_GONE_ID.slice(0,6)+'...</code> get?',
    choices:['404 Not Found','200 with the body <code>null</code>','400 with a cast error','200 with an empty array <code>[]</code>'],answer:1}})},
 ch7_put:function(){var u='/api/songs/'+ch7_HELLO_ID;ch7_s('ch7-put',{files:ch7_mfiles(),open:'routes/songs.js',seed:ch7_SEED_SONGS,lines:'45-61',
   requests:[ch7_jreq('PUT',u,'{"title":"Hello There!","popularity":8}','PUT .../'+ch7_HELLO_ID.slice(-4)+'  title and popularity'),'GET '+u,
    ch7_jreq('PUT',u,'{"title":"Hello There!","popularity":8}','PUT .../'+ch7_HELLO_ID.slice(-4)+'  the same body again'),
    ch7_jreq('PUT','/api/songs/'+ch7_GONE_ID,'{"title":"Hello"}','PUT .../'+ch7_GONE_ID.slice(-4)+'  id not in the database'),
    ch7_jreq('PUT','/api/songs/someid','{"title":"Hello"}','PUT /api/songs/someid'),
    ch7_jreq('PUT',u,'{"popularity":50}','PUT .../'+ch7_HELLO_ID.slice(-4)+'  popularity 50'),
    ch7_jreq('PUT',u,'{"popularity":"abc"}','PUT .../'+ch7_HELLO_ID.slice(-4)+'  popularity "abc"'),
    ch7_jreq('PATCH',u,'{"popularity":7}','PATCH .../'+ch7_HELLO_ID.slice(-4))]})},
 ch7_delete:function(){var u='/api/songs/'+ch7_HELLO_ID;ch7_s('ch7-delete',{files:ch7_mfiles(),open:'routes/songs.js',seed:ch7_SEED_SONGS,lines:'64-77',
   requests:['DELETE '+u,{method:'DELETE',url:u,label:'DELETE '+u+'  (again)'},'DELETE /api/songs/someid','DELETE /api/songs','GET /api/songs']})},
 ch7_fget:function(){ch7_page('ch7-fget','songs.html',{html:ch7_SONGS_HTML,panel:{
   steps:[{file:'public/songs.html',lines:[18,19],note:'The browser requests songs.html and renders it: a heading and an empty list.'},
    {file:'public/songs.html',lines:[7],note:'When the page has loaded, <code>fetch()</code> sends <code>GET /api/songs</code> to the same server.'},
    {file:'routes/songs.js',lines:[13,14],note:'The Music API gets every song from MongoDB with <code>Song.find(query)</code> and sends them as a JSON array.'},
    {file:'public/songs.html',lines:[8],note:'<code>response.json()</code> parses the JSON text into an array of song objects.'},
    {file:'public/songs.html',lines:'10-13',note:'The for-of loop builds one <code>&lt;li&gt;</code> per song, and the list gets them all at once.'}]}})},
 ch7_fpost:function(){var A=ch7_ADD_HTML;ch7_page('ch7-fpost','add_song.html',{html:A,panel:{maxScreen:250,lines:'21-25',variantLabel:'The fetch call',
   variants:[{label:'as written'},
    {label:'without the Content-Type header',files:{'public/add_song.html':A.replace('      headers: { "Content-Type": "application/json" },\n','')},lines:[21],note:'The string is sent as text/plain. express.json() skips it, <code>req.body</code> is undefined, and the song has no title: 400.'},
    {label:'body: song (no JSON.stringify)',files:{'public/add_song.html':A.replace('body: JSON.stringify(song)','body: song')},lines:[24],note:'An object body becomes the text "[object Object]", sent as text/plain: 400 again.'}]}})},
 ch7_fok:function(){ch7_page('ch7-fok','test.html',{html:ch7_OK_HTML,panel:{maxScreen:120,
   /* wrong choices: caught = thinks fetch rejects on a 404; ok: true 204 = mixes this up with a successful delete;
      waits forever = thinks no body means no response. */
   guess:{prompt:'No song has this id. Inside the try block, what does the console show?',
    choices:['<code>caught: ...</code> from the catch block','<code>ok: false status: 404</code>','<code>ok: true status: 204</code>','Nothing: the page waits forever'],answer:1}}})},
 ch7_fdel:function(){ch7_page('ch7-fdel','delete_song.html',{html:ch7_DEL_HTML,panel:{maxScreen:160}})}
});
