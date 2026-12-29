/* ===== storage adapter =====
   The only door the engine uses to saved data. get/set/keys on strings, getJ/setJ on JSON. A later phase can add
   server-side sync (the artifact `db` capability) by wrapping set (DB.onset) and replaying remote values, without
   touching the engine. qbank.js and tutor2.js still read and write their own u1:<course>:qb / :qbnav / :tutor2 keys
   straight to localStorage (Phase 1 leaves them unedited); keys('u1:') lists those too, so a sync layer sees them. */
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
   NOTES (widget notes for the tutor), OPS (calculator ops), OPDOC and SCOPE. The kit is all a chapter may use from the engine. */
var U1=(function(){
  var chapters={},systems={},calls=[];
  function rec(name,fn){return function(){try{calls.push([name,typeof i==='number'?i:-1])}catch(e){}return fn.apply(this,arguments)}}
  var K={esc:function(x){return esc(x)},plain:function(h){return plain(h)},lead:function(a,b,c){return lead(a,b,c)},capFirst:function(h){return capFirst(h)},
    typeset:function(el){return typeset(el)},stepPlayer:function(h,st){return stepPlayer(h,st)},
    predict:rec('predict',function(h,o){return predict(h,o)}),typeCheck:rec('typeCheck',function(h,o){return typeCheck(h,o)}),
    use:function(name){if(!systems[name])throw new Error('unknown system '+name);return systems[name]}};
  return {K:K,chapters:chapters,kitCalls:calls,
    chapter:function(id,meta,fn){var pkg=null,err='';try{pkg=fn(K)}catch(e){err=String(e&&e.message||e);try{console.error('U1: chapter '+id+' failed to load',e)}catch(x){}}
      chapters[id]={id:id,meta:meta||{},pkg:pkg,error:err}},
    system:function(name,api){systems[name]=api}};
})();
window.U1=U1;
