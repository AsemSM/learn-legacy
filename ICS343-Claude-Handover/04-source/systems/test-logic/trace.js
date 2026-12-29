/* test-logic trace kit core (no DOM). A Java example gets a small JS twin that reports, line by line in the book's
   numbering, what runs and what the variables hold. The panel (panel.js) draws it; trace.check grades typed inputs.
   Loaded by the system wrapper and by _verify/engine.test.js. */
var TL_TRACE=(function(){
'use strict';
var MAX_STEPS=5000;
function err(m){return new Error(m)}
/* inputs: ['x'] or [{name, type:'int'|'boolean'|'string', label?}]; types default from defaults, else int */
function define(d){
  if(!d||!d.name)throw err('trace.define needs a name.');
  if(!Array.isArray(d.src)||!d.src.length)throw err('trace.define('+d.name+') needs src: the Java lines as the book prints them.');
  if(typeof d.run!=='function')throw err('trace.define('+d.name+') needs run(inp, T).');
  var defs=d.defaults||{};
  var inputs=(d.inputs||[]).map(function(x){
    var o=typeof x==='string'?{name:x}:Object.assign({},x);
    if(!o.type)o.type=typeof defs[o.name]==='boolean'?'boolean':typeof defs[o.name]==='string'?'string':'int';
    return o;
  });
  return {name:d.name,title:d.title||d.name,src:d.src.slice(),first:d.first||1,numbered:d.numbered!==false,inputs:inputs,
    defaults:Object.assign({},defs),clauses:Object.assign({},d.clauses||{}),preds:Object.assign({},d.preds||{}),
    predOrder:Object.keys(d.preds||{}).sort(function(x,y){return parseInt(x,10)-parseInt(y,10)}),
    vars:d.vars||null,view:d.view||null,source:d.source||'',run:d.run,isRunner:true};
}
function val(type,s){
  if(typeof s!=='string')return s;
  var t=s.trim();
  if(type==='boolean'){if(/^(true|t|1)$/i.test(t))return true;if(/^(false|f|0)$/i.test(t))return false;throw err('"'+t+'" is not true or false.')}
  if(type==='string')return t.replace(/^["']|["']$/g,'');
  if(!/^[-+]?\d+$/.test(t))throw err('"'+t+'" is not a whole number.');
  return parseInt(t,10);
}
/* "x = 6", "6" (one input), "curTemp = 63, override = true" or {x: 6} */
function parseInputs(R,text){
  var out=Object.assign({},R.defaults),names=R.inputs.map(function(i){return i.name}),type={};
  R.inputs.forEach(function(i){type[i.name]=i.type});
  try{
    if(text&&typeof text==='object'){Object.keys(text).forEach(function(k){if(names.indexOf(k)<0)throw err(k+' is not an input of '+R.title+'.');out[k]=val(type[k],text[k])});return {values:out,error:null}}
    var s=String(text||'').trim();
    if(!s)return {values:out,error:null};
    var parts=s.split(/[,;\n]+/).map(function(x){return x.trim()}).filter(Boolean);
    parts.forEach(function(p,i){
      var m=/^([A-Za-z_$][\w$]*)\s*[=:]\s*(.+)$/.exec(p);
      if(m){if(names.indexOf(m[1])<0)throw err(m[1]+' is not an input of '+R.title+' (inputs: '+names.join(', ')+').');out[m[1]]=val(type[m[1]],m[2])}
      else if(names.length===parts.length||names.length===1){out[names[i]]=val(type[names[i]],p)}
      else throw err('Write each input as name = value, like '+names[0]+' = 5.');
    });
    var miss=names.filter(function(n){return out[n]===undefined});
    if(miss.length)throw err('No value for '+miss.join(', ')+'.');
    return {values:out,error:null};
  }catch(e){return {values:null,error:e.message}}
}
function run(R,inputs){
  if(!R||!R.isRunner)throw err('trace.run needs a runner from trace.define.');
  var pin=parseInputs(R,inputs);if(pin.error)throw err(pin.error);
  var inp=pin.values,res={name:R.name,inputs:inp,lines:[],steps:[],vars:{},clauses:{},clauseLog:[],preds:{},predLog:[],out:[],ret:undefined,returned:false,error:null};
  var cur=null;
  function snap(){var o={};for(var k in res.vars)o[k]=res.vars[k].value;return o}
  var T={
    at:function(line,vars){
      if(res.steps.length>=MAX_STEPS)throw {tlGuard:true};
      cur=line;res.lines.push(line);
      if(vars)for(var k in vars)res.vars[k]={value:vars[k],line:line};
      res.steps.push({line:line,vars:snap(),set:vars?Object.keys(vars):[]});
    },
    set:function(vars){if(cur==null)return;for(var k in vars)res.vars[k]={value:vars[k],line:cur};var s=res.steps[res.steps.length-1];s.vars=snap();s.set=s.set.concat(Object.keys(vars))},
    clause:function(id,value,evaluated){var e={id:id,value:!!value,evaluated:evaluated!==false,line:cur,text:R.clauses[id]||id};res.clauses[id]=e;res.clauseLog.push(e);return !!value},
    pred:function(id,value){var e={id:id,value:!!value,line:cur,text:R.preds[id]||id};res.preds[id]=e;res.predLog.push(e);return !!value},
    out:function(s){res.out.push(String(s))},
    ret:function(v){res.ret=v;res.returned=true;return v}
  };
  try{var r=R.run(inp,T);if(!res.returned&&r!==undefined){res.ret=r;res.returned=true}}
  catch(e){res.error=e&&e.tlGuard?'The run stopped after '+MAX_STEPS+' steps (an endless loop?).':String(e&&e.message||e)}
  return res;
}
/* goal: {clauses:{a:true}, preds:{'28-30':true}, lines:[9,23], notLines:[11], out:'o is: 192' | /re/, ret:v, vars:{m:4}} */
function check(R,inputs,goal){
  var r;try{r=run(R,inputs)}catch(e){return {ok:false,fails:[e.message],result:null}}
  var f=[];goal=goal||{};
  if(r.error)f.push(r.error);
  Object.keys(goal.clauses||{}).forEach(function(id){var want=!!goal.clauses[id],c=r.clauses[id];
    var name=(R.clauses[id]?id+' ('+R.clauses[id]+')':id);
    if(!c)f.push(name+' was never reached.');else if(c.value!==want)f.push(name+' is '+c.value+', not '+want+'.')});
  Object.keys(goal.preds||{}).forEach(function(id){var want=!!goal.preds[id],c=r.preds[id];
    if(!c)f.push('The predicate on line '+id+' was never reached.');else if(c.value!==want)f.push('The predicate on line '+id+' is '+c.value+', not '+want+'.')});
  (goal.lines||[]).forEach(function(n){if(r.lines.indexOf(n)<0)f.push('Line '+n+' does not run.')});
  (goal.notLines||[]).forEach(function(n){if(r.lines.indexOf(n)>=0)f.push('Line '+n+' runs, and it should not.')});
  if(goal.out!==undefined){var all=r.out.join('\n');if(goal.out instanceof RegExp?!goal.out.test(all):all!==String(goal.out))f.push('The output is "'+all+'", not "'+goal.out+'".')}
  if('ret' in goal&&r.ret!==goal.ret)f.push('It returns '+JSON.stringify(r.ret)+', not '+JSON.stringify(goal.ret)+'.');
  Object.keys(goal.vars||{}).forEach(function(k){var v=r.vars[k];if(!v)f.push(k+' never gets a value.');else if(v.value!==goal.vars[k])f.push(k+' ends as '+v.value+', not '+goal.vars[k]+'.')});
  return {ok:!f.length,fails:f,result:r};
}
function lineNo(R,i){return R.first+i}
return {define:define,run:run,check:check,parseInputs:parseInputs,lineNo:lineNo};
})();
