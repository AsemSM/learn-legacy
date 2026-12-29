/* web-live shim: "Trace the data" (booklet option trace:true). Runs INSIDE the frame and records values as a request
   passes through the other shims; it only reads, nothing behaves differently. Events, all {t:'trace', k, ...}:
     k:'client'  at fetch time: where each URL value sits in the page's React state or props (deep search)
     k:'params'  when a route matches: req.params, req.query and req.body, each value with its JavaScript type
     k:'fn'      each handler of the matched route as Express calls it (name, position), so the view knows what ran
     k:'dbval'   the value a database operation resolved to (the {t:'db'} event already carries the query text)
     k:'set'     a React state setter called (name, new value, type, line); the view gives it to the newest answered request
   Hooks used: W.onReq (frame.js send), W.onRoute and W.onHandler (shims/express.js), W.onDb (shims/mongoose.js),
   W.traceReact (frame.js, once React is loaded). */
function WL_SHIM_trace(W){
  'use strict';
  function typeOf(v){if(v===null)return 'null';if(Array.isArray(v))return 'array';if(v instanceof Date)return 'Date';return typeof v}
  function show(v){if(v===undefined)return 'undefined';if(typeof v==='function')return '(function)';var s;
    try{s=JSON.stringify(v)}catch(e){s=String(v)}if(s===undefined)s=String(v);return s.length>140?s.slice(0,139)+'…':s}
  function rec(v){return {v:show(v),type:typeOf(v)}}
  function fields(o){var r={};if(o&&typeof o==='object')Object.keys(o).slice(0,8).forEach(function(k){r[k]=rec(o[k])});return r}
  /* ---- the page: React components with their props and useState values ---- */
  var inst=[],byFiber=typeof WeakMap!=='undefined'?new WeakMap():null,wraps=typeof WeakMap!=='undefined'?new WeakMap():null,names={};
  function stateName(at){if(!at)return '';var k=at.file+':'+at.line;if(k in names)return names[k];
    var src=W.files&&W.files[at.file],line=src?String(src).split('\n')[at.line-1]||'':'',m=/\[\s*([A-Za-z_$][\w$]*)\s*,\s*([A-Za-z_$][\w$]*)\s*\]\s*=\s*(?:React\.)?useState\b/.exec(line);
    return names[k]=m?m[1]+'|'+m[2]:''}
  W.traceReact=function(React){if(!React||React.__wlTrace)return;React.__wlTrace=1;
    var orig=React.useState,I=React.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,owner=I&&I.ReactCurrentOwner;
    React.useState=function(){var r=orig.apply(this,arguments),at=W.where(),f=owner&&owner.current;
      try{var me=null;if(f&&byFiber){me=byFiber.get(f)||(f.alternate&&byFiber.get(f.alternate));if(!me){me={states:{}};inst.push(me);if(inst.length>200)inst.shift()}byFiber.set(f,me);
          me.comp=(f.type&&(f.type.displayName||f.type.name))||'Component';me.props=f.pendingProps||f.memoizedProps||{}}
        var nm=stateName(at).split('|');
        if(me&&at)me.states[at.line]={name:nm[0]||'state',value:r[0],file:at.file,line:at.line};
        if(me&&at)me.file=at.file;
        var set=r[1],w=wraps&&wraps.get(set);
        if(!w&&wraps){var setter=nm[1]||'setState',sname=nm[0]||'state';
          w=function(v){var a=W.where(),fn=typeof v==='function';W.emit({t:'trace',k:'set',name:sname,setter:setter,fn:fn,v:fn?'':show(v),type:fn?'':typeOf(v),at:a});return set(v)};
          wraps.set(set,w)}
        if(w)return [r[0],w]}catch(e){}
      return r}};
  /* deep search: the first place in props or state whose value, as text, equals the wanted text */
  function find(root,want,path,depth,out){if(out.length>2||depth>4)return;
    if(root===null||root===undefined)return;var t=typeof root;
    if(t==='string'||t==='number'||t==='boolean'){if(String(root)===want)out.push({path:path,v:show(root),type:t});return}
    if(t!=='object'||root.$$typeof)return;
    if(Array.isArray(root)){for(var i=0;i<root.length&&i<60;i++)find(root[i],want,path+'['+i+']',depth+1,out);return}
    for(var k in root){if(k==='children'||k==='key'||k==='ref'||typeof root[k]==='function')continue;find(root[k],want,path+(path?'.':'')+k,depth+1,out)}}
  W.onReq=function(ev){if(ev.kind==='asset'||!inst.length)return;
    var u=String(ev.url||''),q=u.indexOf('?'),segs=(q<0?u:u.slice(0,q)).replace(/^https?:\/\/[^\/]+/,'').split('/').filter(Boolean),wants=[];
    segs.forEach(function(s){try{s=decodeURIComponent(s)}catch(e){}if(/^\d+$|^[0-9a-f]{24}$|^[\w-]*\d[\w-]*$/i.test(s))wants.push(s)});
    if(q>=0)u.slice(q+1).split('&').forEach(function(p){var kv=p.split('=');if(kv[1])try{wants.push(decodeURIComponent(kv[1].replace(/\+/g,' ')))}catch(e){}});
    var hits=[];wants.slice(0,4).forEach(function(w){
      /* the component that made the request first (its file holds the fetch), then the others */
      var order=inst.slice().reverse().sort(function(a,b){return (b.file===(ev.at&&ev.at.file))-(a.file===(ev.at&&ev.at.file))});
      for(var i=0;i<order.length;i++){var c=order[i],out=[];find(c.props,w,'props',0,out);
        if(!out.length)for(var ln in c.states){var s=c.states[ln],o2=[];find(s.value,w,s.name,0,o2);if(o2.length){out=o2;break}}
        if(out.length){hits.push({want:w,comp:c.comp,path:out[0].path,v:out[0].v,type:out[0].type});break}}});
    if(hits.length)W.emit({t:'trace',k:'client',id:ev.id,hits:hits})};
  /* ---- the server ---- */
  W.onRoute=function(req,at){W.emit({t:'trace',k:'params',rid:req._wlId,params:fields(req.params),query:fields(req.query),body:req.body&&typeof req.body==='object'?fields(req.body):null,at:at})};
  W.onHandler=function(req,fn,i,n){W.emit({t:'trace',k:'fn',rid:req._wlId,name:fn.name||'',i:i,n:n})};
  W.onDb=function(rid,r,at){var v=r;try{if(r&&typeof r.toJSON==='function')v=r.toJSON();else if(Array.isArray(r))v=r.map(function(d){return d&&typeof d.toJSON==='function'?d.toJSON():d})}catch(e){}
    W.emit({t:'trace',k:'dbval',rid:rid,v:show(v),type:typeOf(v),at:at})};
}
