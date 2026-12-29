/* web-live shim: require('mongoose'), an in-memory MongoDB + Mongoose (the parts the course uses).
   Promises only (Mongoose 7+ removed callbacks; passing one throws, like the real one). Operations wait for
   mongoose.connect() like the real buffering, and fail after 10 s if it never comes. Ids are ObjectId objects
   (24 hex digits; == a string compares equal, === does not), made from a fixed time stamp + a counter so screens
   are the same on every run. W.emit gets one {t:'db'} event per operation for the sequence diagram. */
function WL_SHIM_mongoose(W){
  'use strict';
  var counter=0,TS='6650a1f0',RND='5e1a2b3c4d';
  function hex(n,w){var s=n.toString(16);while(s.length<w)s='0'+s;return s}
  function ObjectId(v){if(!(this instanceof ObjectId))return new ObjectId(v);
    if(v==null)v=TS+RND+hex(++counter,6);else if(v instanceof ObjectId)v=v.hex;
    else if(typeof v==='string'&&/^[0-9a-fA-F]{24}$/.test(v))v=v.toLowerCase();
    else{var e=new Error('input must be a 24 character hex string, 12 byte Uint8Array, or an integer');e.name='BSONError';throw e}
    Object.defineProperty(this,'hex',{value:v,enumerable:false})}
  ObjectId.prototype.toString=ObjectId.prototype.toHexString=ObjectId.prototype.toJSON=function(){return this.hex};
  ObjectId.prototype.equals=function(o){try{return o!=null&&String(o instanceof ObjectId?o.hex:new ObjectId(o).hex)===this.hex}catch(e){return false}};
  ObjectId.prototype.getTimestamp=function(){return new Date(parseInt(this.hex.slice(0,8),16)*1000)};
  ObjectId.prototype._wlInspect=function(){return "new ObjectId('"+this.hex+"')"};
  ObjectId.isValid=function(v){if(v instanceof ObjectId)return true;if(typeof v==='number')return true;return typeof v==='string'&&(/^[0-9a-fA-F]{24}$/.test(v)||v.length===12)};
  function MongooseError(m){var e=new Error(m);e.name='MongooseError';return e}
  /* ---- schema ---- */
  var T={String:String,Number:Number,Boolean:Boolean,Date:Date,ObjectId:ObjectId,Mixed:Object,Array:Array,Decimal128:Number,Map:Object,Buffer:Object,UUID:String,BigInt:Number};
  function tname(t){if(t===String||t==='String'||t==='string')return 'String';if(t===Number||t==='Number'||t==='number')return 'Number';
    if(t===Boolean||t==='Boolean'||t==='boolean')return 'Boolean';if(t===Date||t==='Date'||t==='date')return 'Date';
    if(t===ObjectId||t==='ObjectId'||t===T.ObjectId)return 'ObjectId';return 'Mixed'}
  function Schema(def,opts){if(!(this instanceof Schema))return new Schema(def,opts);
    this.obj=def||{};this.options=Object.assign({versionKey:'__v',_id:true,strict:true},opts||{});this.paths={};this.order=[];
    this.methods={};this.statics={};this.virtuals={};this.hooks={pre:{},post:{}};
    if(this.options._id!==false)this.add1('_id',{type:ObjectId,auto:true});
    for(var k in this.obj)this.add1(k,this.obj[k])}
  Schema.prototype.add1=function(k,v){var p;
    if(Array.isArray(v))p={kind:'Array',of:this.norm(v[0]===undefined?{}:v[0])};
    else p=this.norm(v);
    if(k!=='_id'||!this.paths._id)this.order.push(k);this.paths[k]=p};
  Schema.prototype.norm=function(v){
    if(v instanceof Schema)return {kind:'Sub',schema:v};
    if(typeof v==='function'||typeof v==='string')return {kind:tname(v),opt:{}};
    if(v&&typeof v==='object'&&!Array.isArray(v)){
      if('type' in v&&(typeof v.type==='function'||typeof v.type==='string'||Array.isArray(v.type))){
        if(Array.isArray(v.type))return {kind:'Array',of:this.norm(v.type[0]||{}),opt:v};
        return {kind:tname(v.type),opt:v}}
      return {kind:'Mixed',opt:{}}}
    return {kind:'Mixed',opt:{}}};
  Schema.prototype.add=function(o){for(var k in o)this.add1(k,o[k]);return this};
  Schema.prototype.pre=function(ev,fn){(this.hooks.pre[ev]=this.hooks.pre[ev]||[]).push(fn);return this};
  Schema.prototype.post=function(ev,fn){(this.hooks.post[ev]=this.hooks.post[ev]||[]).push(fn);return this};
  Schema.prototype.virtual=function(n){var v=this.virtuals[n]={};return {get:function(f){v.get=f;return this},set:function(f){v.set=f;return this}}};
  Schema.prototype.index=function(){return this};Schema.prototype.set=function(k,v){this.options[k]=v;return this};
  Schema.prototype.path=function(p){return this.paths[p]};
  Schema.Types={String:String,Number:Number,Boolean:Boolean,Date:Date,ObjectId:ObjectId,Mixed:Object,Array:Array};
  /* ---- casting and validation ---- */
  function typeWord(v){if(v===null)return 'null';if(Array.isArray(v))return 'Array';if(v instanceof Date)return 'Date';if(v instanceof ObjectId)return 'ObjectId';var t=typeof v;return t==='object'?'Object':t}
  function show(v){if(typeof v==='string')return '"'+v+'"';if(Array.isArray(v))return '[ '+v.map(function(x){return typeof x==='string'?"'"+x+"'":String(x)}).join(', ')+' ]';
    if(v&&typeof v==='object'){try{return '{ '+Object.keys(v).map(function(k){var x=v[k];return k+': '+(typeof x==='string'?"'"+x+"'":String(x))}).join(', ')+' }'}catch(e){return String(v)}}return String(v)}
  function CastError(kind,value,path,model,reason){var low={String:'string',Number:'Number',Boolean:'Boolean',Date:'date',ObjectId:'ObjectId'}[kind]||kind;
    var e=new Error('Cast to '+low+' failed for value '+show(value)+' (type '+typeWord(value)+') at path "'+path+'"'+(model?' for model "'+model+'"':'')+(reason?' because of "'+reason+'"':''));
    e.name='CastError';e.kind=kind==='String'?'string':kind;e.value=value;e.path=path;e.valueType=typeWord(value);return e}
  function cast(p,v,path){if(v===undefined||v===null)return v;var o=p.opt||{};
    switch(p.kind){
      case 'String':if(typeof v==='string'){}else if(typeof v==='number'||typeof v==='boolean'||v instanceof ObjectId||v instanceof Date)v=String(v);
        else throw CastError('String',v,path);
        if(o.trim)v=v.trim();if(o.lowercase)v=v.toLowerCase();if(o.uppercase)v=v.toUpperCase();return v;
      case 'Number':if(typeof v==='number'&&!isNaN(v))return v;if(typeof v==='boolean')return v?1:0;
        if(typeof v==='string'&&v.trim()!==''&&isFinite(Number(v)))return Number(v);throw CastError('Number',v,path);
      case 'Boolean':if(v===true||v==='true'||v===1||v==='1'||v==='yes')return true;if(v===false||v==='false'||v===0||v==='0'||v==='no')return false;throw CastError('Boolean',v,path);
      case 'Date':var d=v instanceof Date?v:(typeof v==='number'?new Date(v):(typeof v==='string'&&!isNaN(Date.parse(v))?new Date(v):null));
        if(!d||isNaN(d))throw CastError('Date',v,path);return d;
      case 'ObjectId':if(v instanceof ObjectId)return v;if(v&&v._id instanceof ObjectId)return v._id;
        try{if(typeof v!=='string'||!/^[0-9a-fA-F]{24}$/.test(v))throw 0;return new ObjectId(v)}catch(e){throw CastError('ObjectId',v,path,null,'BSONError')}
      case 'Array':if(!Array.isArray(v))v=[v];return v.map(function(x,i){return cast(p.of,x,path+'.'+i)});
      default:return v}}
  function cut(v){return v.length>30?v.slice(0,30)+'...':v}
  function vErr(kind,path,value,msg){var e=new Error(msg);e.name='ValidatorError';e.kind=kind;e.path=path;e.value=value;e.properties={message:msg,type:kind,path:path,value:value};return e}
  function msgOf(spec,dflt,path,value){var m=Array.isArray(spec)?spec[1]:(spec&&typeof spec==='object'&&spec.message)||null;
    return m?String(m).replace(/\{PATH\}/g,path).replace(/\{VALUE\}/g,value):dflt}
  function on(spec){return Array.isArray(spec)?spec[0]:(spec&&typeof spec==='object'&&'value' in spec?spec.value:spec)}
  function validatePath(p,v,path,doc){var o=p.opt||{},req=on(o.required);if(typeof req==='function')req=req.call(doc);
    var empty=v===undefined||v===null||(p.kind==='String'&&v==='');
    if(req&&(empty||(p.kind==='Array'&&false)))return vErr('required',path,v,msgOf(o.required,'Path `'+path+'` is required.',path,v));
    if(empty)return null;
    if(p.kind==='Number'){var mn=on(o.min),mx=on(o.max);
      if(mn!=null&&v<mn)return vErr('min',path,v,msgOf(o.min,'Path `'+path+'` ('+v+') is less than minimum allowed value ('+mn+').',path,v));
      if(mx!=null&&v>mx)return vErr('max',path,v,msgOf(o.max,'Path `'+path+'` ('+v+') is more than maximum allowed value ('+mx+').',path,v))}
    if(p.kind==='String'){var mnl=on(o.minLength!=null?o.minLength:o.minlength),mxl=on(o.maxLength!=null?o.maxLength:o.maxlength),en=o.enum&&(Array.isArray(o.enum)?o.enum:o.enum.values);
      if(en&&en.indexOf(v)<0)return vErr('enum',path,v,msgOf(o.enum.message?[0,o.enum.message]:null,'`'+v+'` is not a valid enum value for path `'+path+'`.',path,v));
      if(mnl!=null&&v.length<mnl)return vErr('minlength',path,v,msgOf(o.minLength||o.minlength,'Path `'+path+'` (`'+cut(v)+'`, length '+v.length+') is shorter than the minimum allowed length ('+mnl+').',path,v));
      if(mxl!=null&&v.length>mxl)return vErr('maxlength',path,v,msgOf(o.maxLength||o.maxlength,'Path `'+path+'` (`'+cut(v)+'`, length '+v.length+') is longer than the maximum allowed length ('+mxl+').',path,v));
      var mt=on(o.match);if(mt&&!mt.test(v))return vErr('regexp',path,v,msgOf(o.match,'Path `'+path+'` is invalid ('+v+').',path,v))}
    if(o.validate){var vs=[].concat(o.validate);for(var i=0;i<vs.length;i++){var vv=vs[i],fn=typeof vv==='function'?vv:vv.validator;
      if(fn&&fn.call(doc,v)===false)return vErr('user defined',path,v,msgOf(vv.message?[0,vv.message]:null,'Validator failed for path `'+path+'` with value `'+v+'`',path,v))}}
    return null}
  function ValidationError(model,errs,order){var keys=order.filter(function(k){return errs[k]});
    var e=new Error((model?model+' validation failed: ':'Validation failed: ')+keys.map(function(k){return k+': '+errs[k].message}).join(', '));
    e.name='ValidationError';e.errors={};keys.forEach(function(k){e.errors[k]=errs[k]});e._message=(model||'')+' validation failed';return e}
  /* ---- documents ---- */
  function clone(v){if(v instanceof ObjectId||v instanceof Date)return v instanceof Date?new Date(v.getTime()):v;
    if(Array.isArray(v))return v.map(clone);if(v&&typeof v==='object'){var o={};for(var k in v)o[k]=clone(v[k]);return o}return v}
  function Model(){}
  function makeModel(name,schema,collection){
    var S=schema,coll=collection||plural(name);
    function M(obj,fields,isNewSkip){if(!(this instanceof M))return new M(obj);
      Object.defineProperty(this,'_doc',{value:{},writable:true});Object.defineProperty(this,'_cast',{value:{},writable:true});
      Object.defineProperty(this,'isNew',{value:true,writable:true});Object.defineProperty(this,'$locals',{value:{},writable:true});
      obj=obj||{};var self=this;
      S.order.forEach(function(k){var p=S.paths[k];
        if(k in obj&&obj[k]!==undefined){self.set(k,obj[k]);return}
        if(k==='_id')return;
        var dv=p.opt&&p.opt.default;if(dv!==undefined){self._doc[k]=typeof dv==='function'&&dv!==Date.now?dv.call(self):(dv===Date.now?new Date():clone(dv));return}
        if(p.kind==='Array')self._doc[k]=[]});
      if(!S.options.strict)for(var x in obj)if(!(x in S.paths))this._doc[x]=obj[x];
      /* a new document gets its _id after the given fields (what Mongoose shows); the database stores _id first */
      if(S.paths._id&&!('_id' in this._doc))this._doc._id=new ObjectId()}
    M.prototype=Object.create(Model.prototype);M.prototype.constructor=M;
    M.modelName=name;M.schema=S;M.collection={name:coll,collectionName:coll};M.db=conn;M.base=mongoose;
    S.order.forEach(function(k){Object.defineProperty(M.prototype,k,{configurable:true,enumerable:true,get:function(){return this._doc[k]},set:function(v){this.set(k,v)}})});
    if(S.options.versionKey)Object.defineProperty(M.prototype,S.options.versionKey,{configurable:true,get:function(){return this._doc[S.options.versionKey]}});
    if(S.options.timestamps)['createdAt','updatedAt'].forEach(function(k){Object.defineProperty(M.prototype,k,{configurable:true,get:function(){return this._doc[k]},set:function(v){this._doc[k]=v}})});
    for(var vn in S.virtuals)(function(vn,vv){Object.defineProperty(M.prototype,vn,{configurable:true,get:function(){return vv.get?vv.get.call(this):undefined},set:function(x){if(vv.set)vv.set.call(this,x)}})})(vn,S.virtuals[vn]);
    for(var mn in S.methods)M.prototype[mn]=S.methods[mn];
    for(var sn in S.statics)M[sn]=S.statics[sn];
    M.prototype.set=function(k,v){if(typeof k==='object'){for(var kk in k)this.set(kk,k[kk]);return this}
      var p=S.paths[k];if(!p){if(!S.options.strict)this._doc[k]=v;return this}
      try{this._doc[k]=cast(p,v,k);delete this._cast[k]}catch(e){this._cast[k]=CastError(e.kind==='string'?'String':e.kind,v,k,name,e.message.indexOf('BSONError')>0?'BSONError':null);this._doc[k]=v}return this};
    M.prototype.get=function(k){return this._doc[k]};
    Object.defineProperty(M.prototype,'id',{configurable:true,get:function(){return this._doc._id?String(this._doc._id):null}});
    M.prototype.validateSync=function(){var errs={},self=this,order=S.order.slice();
      S.order.forEach(function(k){if(self._cast[k]){errs[k]=self._cast[k];return}var er=validatePath(S.paths[k],self._doc[k],k,self);if(er)errs[k]=er});
      return Object.keys(errs).length?ValidationError(name,errs,order):undefined};
    M.prototype.validate=function(){var e=this.validateSync();return e?Promise.reject(e):Promise.resolve()};
    M.prototype.toObject=function(o){var out={},d=this._doc;for(var k in d)out[k]=clone(d[k]);
      if(o&&o.virtuals)for(var vn2 in S.virtuals)out[vn2]=this[vn2];if(o&&o.versionKey===false)delete out[S.options.versionKey];return out};
    M.prototype.toJSON=function(){return this.toObject()};
    M.prototype._wlInspect=true;
    M.prototype.save=function(){var self=this,at=W.where();return run(function(){
      return hooks('pre','save',self).then(function(){
        var e=self.validateSync();if(e)throw e;var now=new Date(),vk=S.options.versionKey;
        if(self.isNew){if(S.options.timestamps){self._doc.createdAt=self._doc.createdAt||now;self._doc.updatedAt=now}if(vk&&self._doc[vk]==null)self._doc[vk]=0;
          if(store().some(function(r){return r._id&&self._doc._id&&r._id.hex===self._doc._id.hex})){var de=new Error('E11000 duplicate key error collection: test.'+coll+' index: _id_ dup key: { _id: ObjectId(\''+self._doc._id.hex+'\') }');de.name='MongoServerError';de.code=11000;throw de}
          store().push(dbOrder(self._doc));self.isNew=false}
        else{if(S.options.timestamps)self._doc.updatedAt=now;var i=idx({_id:self._doc._id});if(i>=0)store()[i]=clone(self._doc);else store().push(clone(self._doc))}
        return hooks('post','save',self).then(function(){return self})})},'save',name+'.prototype.save()',at,function(d){return 'saved'})};
    M.prototype.deleteOne=function(){var self=this;return M.deleteOne({_id:self._doc._id}).then(function(){return self})};
    M.prototype.populate=function(){return Promise.resolve(this)};
    M.prototype.equals=function(o){return o&&o._doc&&String(o._doc._id)===String(this._doc._id)};
    /* the collection; on first use it takes seed documents (W.seed[collection] or W.seed[ModelName]) cast by the schema */
    function store(){if(W.db[coll])return W.db[coll];var s=W.db[coll]=[],src=(W.seed&&(W.seed[coll]||W.seed[name]))||[];
      src.forEach(function(d){var ip=S.paths._id,r={_id:d._id!=null?(ip&&ip.kind&&ip.kind!=='ObjectId'?cast(ip,d._id,'_id'):new ObjectId(String(d._id))):new ObjectId()};
        S.order.forEach(function(k){if(k==='_id')return;var p=S.paths[k];if(k in d){try{r[k]=cast(p,d[k],k)}catch(e){r[k]=d[k]}}
          else{var dv=p.opt&&p.opt.default;if(dv!==undefined)r[k]=dv===Date.now?new Date():(typeof dv==='function'?dv():clone(dv));else if(p.kind==='Array')r[k]=[]}});
        if(S.options.timestamps){r.createdAt=d.createdAt?new Date(d.createdAt):new Date();r.updatedAt=d.updatedAt?new Date(d.updatedAt):r.createdAt}
        if(S.options.versionKey)r[S.options.versionKey]=d[S.options.versionKey]||0;s.push(r)});
      return s}
    function idx(f){var s=store();for(var i=0;i<s.length;i++)if(match(s[i],castFilter(f)))return i;return -1}
    function dbOrder(d){var o={};if(d._id!==undefined)o._id=d._id;for(var k in d)if(k!=='_id')o[k]=clone(d[k]);return o}
    function hydrate(raw){var d=new M();d._doc=clone(raw);d.isNew=false;return d}
    function fq(f,q){var o={},k;for(k in f||{})o[k]=f[k];if(q&&q._cond)for(k in q._cond)o[k]=q._cond[k];return o}
    function castFilter(f){var out={};f=f||{};for(var k in f){var v=f[k];
      if(k==='$or'||k==='$and'||k==='$nor'){out[k]=v.map(castFilter);continue}
      var p=S.paths[k];if(!p){out[k]=v;continue}
      var c=function(x){if(x instanceof RegExp)return x;try{return cast(p.kind==='Array'?p.of:p,x,k)}catch(e){var ce=CastError(e.kind==='string'?'String':e.kind,x,k,name);throw ce}};
      if(v&&typeof v==='object'&&!(v instanceof ObjectId)&&!(v instanceof Date)&&!(v instanceof RegExp)&&!Array.isArray(v)&&Object.keys(v).some(function(x){return x[0]==='$'})){
        var o={};for(var op in v)o[op]=(op==='$in'||op==='$nin'||op==='$all')?[].concat(v[op]).map(c):(op==='$exists'||op==='$options'||op==='$size'||op==='$regex')?v[op]:c(v[op]);out[k]=o}
      else out[k]=c(v)}
      return out}
    function eq(a,b){if(a instanceof ObjectId||b instanceof ObjectId)return a!=null&&b!=null&&String(a)===String(b);
      if(a instanceof Date&&b instanceof Date)return a.getTime()===b.getTime();if(Array.isArray(a)&&!Array.isArray(b))return a.some(function(x){return eq(x,b)});
      if(b instanceof RegExp)return typeof a==='string'&&b.test(a);return a===b}
    function cmp(a,b){a=a instanceof Date?a.getTime():a;b=b instanceof Date?b.getTime():b;return a<b?-1:a>b?1:0}
    function get(o,path){return String(path).split('.').reduce(function(x,k){return x==null?undefined:x[k]},o)}
    function match(doc,f){for(var k in f){var v=f[k];
      if(k==='$or'){if(!v.some(function(s){return match(doc,s)}))return false;continue}
      if(k==='$and'){if(!v.every(function(s){return match(doc,s)}))return false;continue}
      if(k==='$nor'){if(v.some(function(s){return match(doc,s)}))return false;continue}
      var dv=get(doc,k);
      if(v&&typeof v==='object'&&!(v instanceof ObjectId)&&!(v instanceof Date)&&!(v instanceof RegExp)&&!Array.isArray(v)&&Object.keys(v).some(function(x){return x[0]==='$'})){
        for(var op in v){var x=v[op];
          if(op==='$eq'&&!eq(dv,x))return false;if(op==='$ne'&&eq(dv,x))return false;
          if(op==='$gt'&&!(dv!=null&&cmp(dv,x)>0))return false;if(op==='$gte'&&!(dv!=null&&cmp(dv,x)>=0))return false;
          if(op==='$lt'&&!(dv!=null&&cmp(dv,x)<0))return false;if(op==='$lte'&&!(dv!=null&&cmp(dv,x)<=0))return false;
          if(op==='$in'&&!x.some(function(y){return eq(dv,y)}))return false;if(op==='$nin'&&x.some(function(y){return eq(dv,y)}))return false;
          if(op==='$exists'&&((dv!==undefined)!==!!x))return false;
          if(op==='$regex'){var re=x instanceof RegExp?x:new RegExp(x,v.$options||'');if(!(typeof dv==='string'&&re.test(dv)))return false}
          if(op==='$size'&&!(Array.isArray(dv)&&dv.length===x))return false}
        continue}
      if(!eq(dv,v))return false}
      return true}
    function applyUpdate(raw,u,opts){var set={},other={};for(var k in u){if(k[0]==='$')other[k]=u[k];else set[k]=u[k]}
      if(Object.keys(set).length)other.$set=Object.assign({},other.$set||{},set);
      var tmp=new M();tmp._doc=raw;
      for(var op in other){var o=other[op];for(var f in o){var p=S.paths[f];
        if(op==='$set'){if(p){raw[f]=cast(p,o[f],f)}else if(!S.options.strict)raw[f]=o[f]}
        else if(op==='$unset')delete raw[f];
        else if(op==='$rename'){if(f in raw){raw[o[f]]=raw[f];delete raw[f]}}
        else if(op==='$currentDate'){raw[f]=new Date()}
        else if(op==='$inc'){raw[f]=(raw[f]||0)+cast({kind:'Number'},o[f],f)}
        else if(op==='$push'){raw[f]=(raw[f]||[]).concat(o[f]&&o[f].$each?o[f].$each:[o[f]])}
        else if(op==='$addToSet'){raw[f]=raw[f]||[];if(!raw[f].some(function(x){return eq(x,o[f])}))raw[f].push(o[f])}
        else if(op==='$pull'){raw[f]=(raw[f]||[]).filter(function(x){return !eq(x,o[f])})}}}
      if(opts&&opts.runValidators){var errs={};for(var op2 in other)for(var f2 in other[op2]){if(S.paths[f2]){var er=validatePath(S.paths[f2],raw[f2],f2,tmp);if(er)errs[f2]=er}}
        if(Object.keys(errs).length)throw ValidationError(null,errs,Object.keys(errs))}
      if(S.options.timestamps)raw.updatedAt=new Date();return raw}
    /* a Query: thenable, chainable, runs once */
    function Q(op,text,fn,at){this.op=op;this.text=text;this.fn=fn;this.at=at;this._sort=null;this._lim=null;this._skip=0;this._sel=null;this._lean=false;this._pop=[];this.model=M;this._done=false;this._cond={};this._path=null}
    Q.prototype.sort=function(s){this._sort=s;this.text+='.sort('+(typeof s==='string'?JSON.stringify(s):fstr(s))+')';return this};Q.prototype.limit=function(n){this._lim=n;this.text+='.limit('+n+')';return this};Q.prototype.skip=function(n){this._skip=n;return this};
    Q.prototype.select=function(s){this._sel=s;return this};Q.prototype.lean=function(v){this._lean=v!==false;return this};Q.prototype.populate=function(p){this._pop.push(p);return this};
    /* the query builder: where(path).equals/in/nin/gt/gte/lt/lte/ne/regex/exists(v), where({...}), or([...]) */
    Q.prototype.where=function(p,v){if(p&&typeof p==='object'){for(var k in p)this._cond[k]=p[k];this.text+='.where('+fstr(p)+')';return this}
      this._path=p;if(arguments.length>1){this._cond[p]=v;this.text+='.where('+JSON.stringify(p)+', '+JSON.stringify(v)+')'}else this.text+='.where('+JSON.stringify(p)+')';return this};
    Q.prototype.equals=function(v){this._cond[this._path]=v;this.text+='.equals('+JSON.stringify(v)+')';return this};
    ['in','nin','gt','gte','lt','lte','ne','regex','exists','size','all'].forEach(function(op){Q.prototype[op]=function(a,b){if(arguments.length>1){this._path=a;a=b}
      var c=this._cond[this._path];if(!c||typeof c!=='object'||Array.isArray(c)||c instanceof RegExp)c=this._cond[this._path]={};c['$'+op]=a;
      this.text+='.'+op+'('+(a instanceof RegExp?String(a):JSON.stringify(a))+')';return this}});
    Q.prototype.or=function(a){this._cond.$or=(this._cond.$or||[]).concat(a);this.text+='.or('+fstr(a)+')';return this};
    Q.prototype.and=function(a){this._cond.$and=(this._cond.$and||[]).concat(a);return this};Q.prototype.countDocuments=function(){return this};
    Q.prototype.exec=function(){var q=this;if(q._done)return Promise.reject(MongooseError('Query was already executed: '+q.text));q._done=true;
      return run(function(){return q.fn(q)},q.op,q.text,q.at,describe)};
    Q.prototype.then=function(a,b){return this.exec().then(a,b)};Q.prototype.catch=function(b){return this.exec().then(null,b)};Q.prototype.finally=function(f){return this.exec().finally(f)};
    Q.prototype.toJSON=function(){var e=new TypeError('Converting circular structure to JSON\n    --> starting at object with constructor \'NativeTopology\'');throw e};
    Q.prototype._wlInspect=function(){return 'Query { op: \''+this.op+'\' } (a Query, not the documents: it runs when awaited)'};
    if(typeof Symbol!=='undefined'&&Symbol.toStringTag)Q.prototype[Symbol.toStringTag]='Query';
    function shape(q,rows){rows=rows.slice();
      if(q._sort){var spec=q._sort;if(typeof spec==='string'){var o2={};spec.split(/\s+/).filter(Boolean).forEach(function(s){o2[s.replace(/^-/,'')]=s[0]==='-'?-1:1});spec=o2}
        var ks=Object.keys(spec);rows.sort(function(a,b){for(var i=0;i<ks.length;i++){var d=String(spec[ks[i]])==='-1'||spec[ks[i]]==='desc'||spec[ks[i]]==='descending'?-1:1,c=cmp(get(a,ks[i]),get(b,ks[i]));if(c)return c*d}return 0})}
      rows=rows.slice(q._skip||0);if(q._lim)rows=rows.slice(0,q._lim);
      var out=rows.map(function(r){var raw=clone(r);
        if(q._sel){var sel=q._sel,inc=[],exc=[];if(typeof sel==='string')sel.split(/\s+/).filter(Boolean).forEach(function(s){(s[0]==='-'?exc:inc).push(s.replace(/^[-+]/,''))});else for(var k in sel)(sel[k]?inc:exc).push(k);
          if(inc.length){var n={_id:raw._id};inc.forEach(function(k){if(k in raw)n[k]=raw[k]});if(exc.indexOf('_id')>=0)delete n._id;raw=n}else exc.forEach(function(k){delete raw[k]})}
        q._pop.forEach(function(pp){var path=typeof pp==='string'?pp:pp.path,p=S.paths[path],ref=p&&((p.opt&&p.opt.ref)||(p.of&&p.of.opt&&p.of.opt.ref)),RM=ref&&models[ref];
          if(!RM)return;var find1=function(id){var hit=(W.db[RM.collection.name]||[]).filter(function(x){return String(x._id)===String(id)})[0];return hit?(q._lean?clone(hit):RM.hydrate(hit)):null};
          raw[path]=Array.isArray(raw[path])?raw[path].map(find1).filter(Boolean):find1(raw[path])});
        return q._lean?raw:hydrate(raw)});
      return out}
    function noCb(args,fn){if([].slice.call(args).some(function(a){return typeof a==='function'}))throw MongooseError('Model.'+fn+'() no longer accepts a callback')}
    function fstr(f){try{return JSON.stringify(f||{},function(k,v){return v instanceof RegExp?String(v):v}).replace(/"([A-Za-z_$][\w$]*)":/g,'$1: ').replace(/,/g,', ').replace(/^\{(.+)\}$/,'{ $1 }')}catch(e){return '{...}'}}
    M.hydrate=hydrate;
    M.find=function(f){noCb(arguments,'find');var at=W.where();return new Q('find',name+'.find('+fstr(f)+')',function(q){var cf=castFilter(fq(f,q));return shape(q,store().filter(function(r){return match(r,cf)}))},at)};
    M.findOne=function(f){noCb(arguments,'findOne');var at=W.where();return new Q('findOne',name+'.findOne('+fstr(f)+')',function(q){var cf=castFilter(fq(f,q));return shape(q,store().filter(function(r){return match(r,cf)}))[0]||null},at)};
    M.findById=function(id){noCb(arguments,'findById');var at=W.where();return new Q('findById',name+'.findById('+(typeof id==='number'?String(id):JSON.stringify(id==null?null:String(id)))+')',function(q){if(id==null)return null;var cf=castFilter(fq({_id:id},q));return shape(q,store().filter(function(r){return match(r,cf)}))[0]||null},at)};
    M.countDocuments=function(f){var at=W.where();return new Q('countDocuments',name+'.countDocuments('+fstr(f)+')',function(q){var cf=castFilter(fq(f,q));return store().filter(function(r){return match(r,cf)}).length},at)};
    M.estimatedDocumentCount=function(){return new Q('estimatedDocumentCount',name+'.estimatedDocumentCount()',function(){return store().length},W.where())};
    M.exists=function(f){var at=W.where();return new Q('exists',name+'.exists('+fstr(f)+')',function(q){var cf=castFilter(fq(f,q)),r=store().filter(function(r){return match(r,cf)})[0];return r?{_id:r._id}:null},at)};
    function upd(one,f,u,opts,label,byId){opts=opts||{};var at=W.where();return new Q(label,name+'.'+label+'('+(byId!=null?(typeof byId==="number"?String(byId):JSON.stringify(String(byId))):fstr(f))+', '+fstr(u)+(Object.keys(opts).length?', '+fstr(opts):'')+')',function(q){
      var cf=castFilter(fq(f,q)),s=store(),hits=[];for(var i=0;i<s.length;i++)if(match(s[i],cf)){hits.push(i);if(one)break}
      if(!hits.length&&opts.upsert){var base={};for(var k in f)if(k[0]!=='$'&&typeof f[k]!=='object')base[k]=f[k];var d=new M(base);d._doc.__v=0;applyUpdate(d._doc,u,opts);if(S.options.timestamps)d._doc.createdAt=d._doc.createdAt||new Date();s.push(clone(d._doc));
        return {upserted:d._doc,before:null}}
      var before=hits.length?clone(s[hits[0]]):null;
      var changed=0;hits.forEach(function(i){var copy=clone(s[i]),was=JSON.stringify(s[i]);applyUpdate(copy,u,opts);if(JSON.stringify(copy)!==was){changed++;s[i]=copy}});
      return {before:before,after:hits.length?clone(s[hits[0]]):null,n:hits.length,mod:changed}},at)}
    function after(q,opts){var p=q.fn;q.fn=function(qq){var r=p(qq);var newer=opts&&(opts.new||opts.returnDocument==='after');
      var doc=r.upserted?(newer?r.upserted:null):(newer?r.after:r.before);return doc?(qq._lean?clone(doc):hydrate(doc)):null};return q}
    M.findByIdAndUpdate=function(id,u,opts){noCb(arguments,'findByIdAndUpdate');return after(upd(true,{_id:id},u,opts,'findByIdAndUpdate',id),opts)};
    M.findOneAndUpdate=function(f,u,opts){noCb(arguments,'findOneAndUpdate');return after(upd(true,f,u,opts,'findOneAndUpdate'),opts)};
    M.updateOne=function(f,u,opts){noCb(arguments,'updateOne');var q=upd(true,f,u,opts,'updateOne'),p=q.fn;q.fn=function(qq){var r=p(qq);return {acknowledged:true,modifiedCount:r.mod||0,upsertedId:r.upserted?r.upserted._id:null,upsertedCount:r.upserted?1:0,matchedCount:r.n||0}};return q};
    M.updateMany=function(f,u,opts){noCb(arguments,'updateMany');var q=upd(false,f,u,opts,'updateMany'),p=q.fn;q.fn=function(qq){var r=p(qq);return {acknowledged:true,modifiedCount:r.mod||0,upsertedId:r.upserted?r.upserted._id:null,upsertedCount:r.upserted?1:0,matchedCount:r.n||0}};return q};
    function del(one,f,label,ret,byId){var at=W.where();return new Q(label,name+'.'+label+'('+(byId!=null?(typeof byId==="number"?String(byId):JSON.stringify(String(byId))):fstr(f))+')',function(q){var cf=castFilter(fq(f,q)),s=store(),gone=[];
      for(var i=0;i<s.length;i++)if(match(s[i],cf)){gone.push(s.splice(i,1)[0]);i--;if(one)break}
      return ret?(gone[0]?(q._lean?clone(gone[0]):hydrate(gone[0])):null):{acknowledged:true,deletedCount:gone.length}},at)}
    M.deleteOne=function(f){noCb(arguments,'deleteOne');return del(true,f,'deleteOne',false)};
    M.deleteMany=function(f){noCb(arguments,'deleteMany');return del(false,f,'deleteMany',false)};
    M.findByIdAndDelete=function(id){noCb(arguments,'findByIdAndDelete');return del(true,{_id:id},'findByIdAndDelete',true,id)};
    M.findOneAndDelete=function(f){noCb(arguments,'findOneAndDelete');return del(true,f,'findOneAndDelete',true)};
    M.create=function(docs){noCb(arguments,'create');var arr=Array.isArray(docs),list=arr?docs:[].slice.call(arguments),at=W.where();
      if(!arr&&arguments.length===1)list=[docs];
      var p=list.map(function(o){return new M(o)});
      return run(function(){var chain=Promise.resolve(),out=[];p.forEach(function(d){chain=chain.then(function(){return hooks('pre','save',d).then(function(){var e=d.validateSync();if(e)throw e;
        var now=new Date(),vk=S.options.versionKey;if(S.options.timestamps){d._doc.createdAt=now;d._doc.updatedAt=now}if(vk)d._doc[vk]=0;store().push(dbOrder(d._doc));d.isNew=false;out.push(d)})})});
        return chain.then(function(){return arr||list.length>1?out:out[0]})},'create',name+'.create('+(list.length===1?fstr(list[0]):'[...]')+')',at,describe)};
    M.insertMany=function(docs){return M.create(Array.isArray(docs)?docs:[docs])};
    M.where=function(p,v){var q=M.find({});return arguments.length?q.where.apply(q,arguments):q};
    function describe(r){if(r==null)return 'null';if(Array.isArray(r))return r.length+' document'+(r.length===1?'':'s');
      if(r instanceof M||(r&&r._id))return '1 document';if(typeof r==='number')return String(r);
      if(r&&typeof r==='object'&&'deletedCount' in r)return '{ deletedCount: '+r.deletedCount+' }';if(r&&typeof r==='object'&&'modifiedCount' in r)return '{ modifiedCount: '+r.modifiedCount+' }';return 'done'}
    function hooks(when,ev,doc){var hs=(S.hooks[when][ev]||[]).slice(),ch=Promise.resolve();
      hs.forEach(function(h){ch=ch.then(function(){return new Promise(function(ok,no){var r;try{r=h.call(doc,function(e){e?no(e):ok()})}catch(e){return no(e)}
        if(r&&typeof r.then==='function')r.then(function(){ok()},no);else if(h.length===0)ok()})})});return ch}
    store();if(W.dbChanged)W.dbChanged();
    return M}
  function plural(n){var s=String(n).toLowerCase();if(/(s|x|z|ch|sh)$/.test(s))return s+'es';if(/[^aeiou]y$/.test(s))return s.slice(0,-1)+'ies';return s+'s'}
  var models={},connected=false,waiting=[],conn={readyState:0,models:models,on:function(ev,f){(listeners[ev]=listeners[ev]||[]).push(f);return conn},once:function(ev,f){return conn.on(ev,f)},
    close:function(){connected=false;conn.readyState=0;return Promise.resolve()},db:{databaseName:'test'}};
  var listeners={};
  /* every operation: wait for connect (10 s like Mongoose's buffering), take a few ms like a real database, log one event */
  function run(fn,op,text,at,desc){var rid=W.rid(),t0=Date.now();
    return new Promise(function(ok,no){
      function go(){setTimeout(function(){Promise.resolve().then(fn).then(function(r){W.emit({t:'db',rid:rid,text:text,ret:desc?desc(r):'done',at:at});if(W.onDb)W.onDb(rid,r,at);if(W.dbChanged)W.dbChanged();ok(r)},
        function(e){W.emit({t:'db',rid:rid,text:text,ret:e.name||'Error',err:String(e.message||e),at:at});no(e)})},8)}
      if(connected)go();
      else{var timer=setTimeout(function(){var i=waiting.indexOf(go);if(i>=0)waiting.splice(i,1);
        var e=MongooseError('Operation `'+text.split('(')[0].replace(/^[^.]+/,function(m){return models[m]?models[m].collection.name:m})+'()` buffering timed out after 10000ms');
        W.emit({t:'db',rid:rid,text:text,ret:'MongooseError',err:e.message,at:at});no(e)},10000);
        waiting.push(function(){clearTimeout(timer);go()})}})}
  var mongoose={Schema:Schema,Types:{ObjectId:ObjectId},ObjectId:ObjectId,models:models,connection:conn,Model:Model,
    isValidObjectId:function(v){return ObjectId.isValid(v)},
    model:function(name,schema,coll){
      if(schema==null){if(!models[name]){var e=MongooseError('Schema hasn\'t been registered for model "'+name+'".\nUse mongoose.model(name, schema)');e.name='MissingSchemaError';throw e}return models[name]}
      if(models[name]){var e2=MongooseError('Cannot overwrite `'+name+'` model once compiled.');e2.name='OverwriteModelError';throw e2}
      if(!(schema instanceof Schema))schema=new Schema(schema);
      return models[name]=makeModel(name,schema,coll)},
    connect:function(uri){if(typeof arguments[arguments.length-1]==='function')throw MongooseError('Mongoose.prototype.connect() no longer accepts a callback');
      if(!/^mongodb(\+srv)?:\/\//.test(String(uri||''))){var pe=new Error('Invalid scheme, expected connection string to start with "mongodb://" or "mongodb+srv://"');pe.name='MongoParseError';return Promise.reject(pe)}
      return new Promise(function(ok){setTimeout(function(){connected=true;conn.readyState=1;var w=waiting.splice(0);w.forEach(function(f){f()});
        (listeners.connected||[]).concat(listeners.open||[]).forEach(function(f){try{f()}catch(e){}});W.emit({t:'dbconnect',uri:String(uri)});ok(mongoose)},15)})},
    disconnect:function(){connected=false;conn.readyState=0;return Promise.resolve()},
    set:function(){return mongoose},get:function(){},
    deleteModel:function(n){delete models[n];return mongoose}};
  mongoose.default=mongoose;mongoose.mongoose=mongoose;
  mongoose.Schema.ObjectId=ObjectId;
  return mongoose;
}
