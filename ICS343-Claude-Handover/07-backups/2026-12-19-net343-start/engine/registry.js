/* ===== storage adapter =====
   The only door the engine uses to saved data. get/set/keys on strings, getJ/setJ on JSON. A later phase can add
   server-side sync (the artifact `db` capability) by wrapping set (DB.onset) and replaying remote values, without
   touching the engine. qbank.js (u1:<course>:qb, :qbnav) and tutor2.js (u1:<course>:tutor2) use it too, so DB.onset
   sees every write. */
var DB={
  get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},
  set:function(k,v){try{localStorage.setItem(k,String(v))}catch(e){}if(DB.onset)try{DB.onset(k,v)}catch(e){}},
  keys:function(prefix){var o=[];try{for(var j=0;j<localStorage.length;j++){var k=localStorage.key(j);if(k!=null&&(!prefix||k.indexOf(prefix)===0))o.push(k)}}catch(e){}return o.sort()},
  getJ:function(k,d){var v=DB.get(k);if(v===null)return d;try{return JSON.parse(v)}catch(e){return d}},
  setJ:function(k,v){DB.set(k,JSON.stringify(v))},
  onset:null
};
window.U1DB=DB;

/* ===== U1 registry =====
   Chapters register with U1.chapter(id, meta, fn). fn gets the kit K and returns its LESSON, S, AFTER, QB, QB_INFO,
   NOTES (widget notes for the tutor), OPS (calculator ops), OPDOC and SCOPE. The kit is all a chapter may use from the engine.
   Systems (subject plug-ins, systems/<id>/, packed before the chapters) register with U1.system(id, meta, fn). fn gets the
   system kit: K plus kind(name, spec), which adds a question kind to Practice (design/qbank.js looks kinds up in U1.kinds):
     spec = {label:'Shown in filters and cards', render:function(w,q,r,done,H){...},
             answerText:function(q,v,H) (optional, the student's answer for the tutor), keyText:function(q,H) (optional, the key for the tutor)}
     render is called like a built-in kind: w = the work box, q = the item, r = its saved record (r.v = answer, r.r = result),
     done(status,extraHTML) records 'ok' | 'half' | 'no'. H = {esc, plain, save} from qbank.
   fn may return an api object; chapters get it with K.use(id). */
var U1=(function(){
  var chapters={},systems={},kinds={},calls=[];
  function rec(name,fn){return function(){try{calls.push([name,typeof i==='number'?i:-1])}catch(e){}return fn.apply(this,arguments)}}
  var K={esc:function(x){return esc(x)},plain:function(h){return plain(h)},lead:function(a,b,c){return lead(a,b,c)},capFirst:function(h){return capFirst(h)},
    typeset:function(el){return typeset(el)},stepPlayer:function(h,st,o){return stepPlayer(h,st,o)},
    predict:rec('predict',function(h,o){return predict(h,o)}),typeCheck:rec('typeCheck',function(h,o){return typeCheck(h,o)}),
    use:function(name){if(!systems[name]||systems[name].error)throw new Error('unknown system '+name);return systems[name].api}};
  function kindHook(sid){return function(name,spec){
    if(!/^[a-z][a-z0-9-]*$/.test(String(name)))throw new Error('system '+sid+': kind name '+name+' must be lowercase letters, digits and hyphens');
    if(!spec||typeof spec.render!=='function')throw new Error('system '+sid+': kind '+name+' needs a render function');
    if(kinds[name])throw new Error('system '+sid+': kind '+name+' is already registered by system '+kinds[name].system);
    var k={};for(var f in spec)k[f]=spec[f];k.name=name;k.system=sid;k.label=k.label||name;kinds[name]=k}}
  /* slide hooks (2026-12-19, systems/reading): onSlide(fn) runs fn({el, s, dir}) after every slide renders (dir = +1 when
     the reader came forward, -1 when back); onNav(fn) asks fn(d) before Back/Next and the arrow keys move a slide: fn
     returns true when it used the press itself (a beat stepped inside the slide). A failing hook is logged, never fatal. */
  var hooks={slide:[],nav:[]};
  return {K:K,chapters:chapters,systems:systems,kinds:kinds,kitCalls:calls,hooks:hooks,
    onSlide:function(fn){if(typeof fn==='function')hooks.slide.push(fn)},onNav:function(fn){if(typeof fn==='function')hooks.nav.push(fn)},
    chapter:function(id,meta,fn){var pkg=null,err='';try{pkg=fn(K)}catch(e){err=String(e&&e.message||e);try{console.error('U1: chapter '+id+' failed to load',e)}catch(x){}}
      chapters[id]={id:id,meta:meta||{},pkg:pkg,error:err}},
    system:function(id,meta,fn){var SK={},api=null,err='';for(var f in K)SK[f]=K[f];SK.kind=kindHook(id);
      try{api=fn(SK)||{}}catch(e){err=String(e&&e.message||e);try{console.error('U1: system '+id+' failed to load',e)}catch(x){}}
      systems[id]={id:id,meta:meta||{},api:api,error:err}}};
})();
window.U1=U1;
