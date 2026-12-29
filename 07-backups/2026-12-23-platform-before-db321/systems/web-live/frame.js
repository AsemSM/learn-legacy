/* web-live: the runtime INSIDE the sandboxed frame. host.js serialises WL_BOOT and the shims with toString() into
   the frame's document, so nothing here may use names from the deck. It talks to the deck only by postMessage:
   in  {wl:'run', job}  {wl:'go', req}
   out {wl:'boot'} {wl:'log', realm, level, text, src} {wl:'ev', ev} {wl:'h', h} {wl:'ran'} {wl:'status', text}
       {wl:'cdn', url} {wl:'page', url, status, ctype}
   realm: 'browser' (the page) or 'server' (code that runs in simulated Node). */
function WL_BOOT(SH){
  'use strict';
  var hostH={},P=window.parent,seq=0,GUARD=1500,stamp=Date.now(),job=null,serverDown=false,servers={},openReq=[],curRid=null,rid=0,pageUrl='/',pageOrigin='http://localhost:3000';
  function post(m){m.wl=m.wl||'x';try{P.postMessage(m,'*')}catch(e){}}
  /* ---- loop guard: user loops call __wlg(); a loop that keeps the page busy for GUARD ms throws ---- */
  setInterval(function(){stamp=Date.now()},50);
  var gc=0;window.__wlg=function(){if((++gc&1023)===0&&Date.now()-stamp>GUARD){stamp=Date.now();var e=new Error('Stopped: a loop ran for more than '+(GUARD/1000)+' s without stopping (an endless loop?)');e.wlLoop=true;throw e}};
  /* localStorage / sessionStorage: a sandboxed frame without allow-same-origin throws SecurityError on them, so each
     frame gets an in-memory Storage with the real rules (strings only, getItem null for a missing key, key(i), length,
     named properties); every change is sent to the deck for the optional Storage line */
  function mkStorage(kind){var data=Object.create(null),order=[];
    function note(){post({wl:'storage',kind:kind,items:order.map(function(k){return [k,data[k]]})})}
    var api={getItem:function(k){k=String(k);return k in data?data[k]:null},
      setItem:function(k,v){if(arguments.length<2)throw new TypeError("Failed to execute 'setItem' on 'Storage': 2 arguments required, but only "+arguments.length+" present.");k=String(k);if(!(k in data))order.push(k);data[k]=String(v);note()},
      removeItem:function(k){k=String(k);if(k in data){delete data[k];order.splice(order.indexOf(k),1);note()}},
      clear:function(){data=Object.create(null);order=[];note()},
      key:function(i){i=Math.floor(Number(i))||0;return i>=0&&i<order.length?order[i]:null}};
    var target=Object.create(typeof Storage!=='undefined'?Storage.prototype:Object.prototype);
    return new Proxy(target,{get:function(t,p){if(p==='length')return order.length;if(typeof p==='symbol')return t[p];if(p in api)return api[p];return p in data?data[p]:undefined},
      set:function(t,p,v){if(typeof p==='symbol'||p in api)return true;api.setItem(p,v);return true},
      deleteProperty:function(t,p){api.removeItem(p);return true},has:function(t,p){return p in data||p in api},
      ownKeys:function(){return order.slice()},getOwnPropertyDescriptor:function(t,p){return p in data?{value:data[p],enumerable:true,configurable:true,writable:true}:undefined}})}
  ['localStorage','sessionStorage'].forEach(function(n){try{Object.defineProperty(window,n,{value:mkStorage(n),configurable:true})}catch(e){}});
  /* rows form: each row's value (formatted like the console's echo, strings quoted) or its error */
  window.__wlRow=function(i,v){var n=++seq;watchPromises([v],function(){post({wl:'row',i:i,text:fmt(v,false,0,false),n:n})})};
  window.__wlRowErr=function(i,e){post({wl:'row',i:i,err:1,text:(e&&e.name&&e.message!=null?e.name+': '+e.message:'Uncaught '+fmt(e,false,1)),n:++seq})};
  /* ---- value formatting: browser console (Chrome) or Node's util.inspect ---- */
  var PROM=typeof WeakMap!=='undefined'?new WeakMap():null;
  function q1(s){return s.indexOf("'")<0?"'"+s+"'":(s.indexOf('"')<0?'"'+s+'"':'`'+s+'`')}
  function ctorName(v){try{var p=Object.getPrototypeOf(v);if(p===null)return null;return p&&p.constructor&&p.constructor.name||''}catch(e){return ''}}
  function elName(e){var s=e.tagName.toLowerCase();if(e.id)s+='#'+e.id;if(e.className&&typeof e.className==='string')s+='.'+e.className.trim().split(/\s+/).join('.');return s}
  function fmt(v,node,d,top){
    var t=typeof v;d=d||0;
    if(v===null)return 'null';if(t==='undefined')return 'undefined';
    if(t==='string')return top?v:q1(v);
    if(t==='number')return Object.is(v,-0)?'-0':String(v);
    if(t==='boolean')return String(v);if(t==='bigint')return v+'n';if(t==='symbol')return String(v);
    if(t==='function'){var src=Function.prototype.toString.call(v);
      if(/^class\b/.test(src))return node?'[class '+(v.name||'(anonymous)')+']':'class '+(v.name||'');
      return node?'[Function: '+(v.name||'(anonymous)')+']':'ƒ '+(v.name||'')+'('+((/\(([^)]*)\)/.exec(src)||[])[1]||'')+')'}
    if(v&&typeof v._wlInspect==='function')return v._wlInspect();
    if(v&&v._wlInspect===true&&typeof v.toObject==='function')return fmt(v.toObject(),node,d,false);
    if(v instanceof Error){var st=String(v.stack||v);if(st.indexOf(v.message)<0)st=v.name+': '+v.message;
      st=cleanStack(st);return d>0&&!node?st.split('\n')[0]:st}
    if(v instanceof Date)return isNaN(v)?'Invalid Date':(node?v.toISOString():v.toString());
    if(v instanceof RegExp)return String(v);
    if(typeof Promise!=='undefined'&&v instanceof Promise){var s=PROM&&PROM.get(v);
      if(!s||s.st==='pending')return node?'Promise { <pending> }':'Promise {<pending>}';
      if(s.st==='fulfilled')return node?'Promise { '+fmt(s.v,true,d+1)+' }':'Promise {<fulfilled>: '+fmt(s.v,false,d+1)+'}';
      return node?'Promise { <rejected> '+fmt(s.v,true,d+1)+' }':'Promise {<rejected>: '+fmt(s.v,false,d+1)+'}'}
    if(typeof Element!=='undefined'&&v instanceof Element){if(d>0)return elName(v);var h=v.outerHTML;return h.length>160?h.slice(0,157)+'...':h}
    if(typeof Node!=='undefined'&&v instanceof Node)return v.nodeName==='#text'?'"'+v.nodeValue+'"':v.nodeName.toLowerCase();
    if(typeof HTMLCollection!=='undefined'&&(v instanceof HTMLCollection||v instanceof NodeList)){var nm=v instanceof HTMLCollection?'HTMLCollection':'NodeList';
      return nm+'('+v.length+') ['+[].map.call(v,function(e){return e.tagName?elName(e):e.nodeName}).join(', ')+']'}
    if(v instanceof Map){var me=[];v.forEach(function(val,k){me.push(fmt(k,node,d+1)+' => '+fmt(val,node,d+1))});return node?'Map('+v.size+') '+(me.length?'{ '+me.join(', ')+' }':'{}'):'Map('+v.size+') {'+me.join(', ')+'}'}
    if(v instanceof Set){var se=[];v.forEach(function(val){se.push(fmt(val,node,d+1))});return node?'Set('+v.size+') '+(se.length?'{ '+se.join(', ')+' }':'{}'):'Set('+v.size+') {'+se.join(', ')+'}'}
    if(Array.isArray(v)){
      if(node&&d>2)return '[Array]';if(!node&&d>2)return 'Array('+v.length+')';
      var it=[],holes=0;for(var i=0;i<v.length;i++){if(!(i in v)){holes++;continue}if(holes){it.push(node?'<'+holes+' empty item'+(holes>1?'s':'')+'>':'empty × '+holes);holes=0}it.push(fmt(v[i],node,d+1))}
      if(holes)it.push(node?'<'+holes+' empty item'+(holes>1?'s':'')+'>':'empty × '+holes);
      if(node){var one='[ '+it.join(', ')+' ]';if(!it.length)return '[]';return one.length>72&&d===0?'[\n  '+it.join(',\n  ')+'\n]':one}
      return (v.length>1&&d===0?'('+v.length+') ':'')+'['+it.join(', ')+']'}
    var cn=ctorName(v),keys=Object.keys(v);
    if(node&&d>2)return cn&&cn!=='Object'?'['+cn+']':'[Object]';if(!node&&d>2)return '{…}';
    var parts=keys.map(function(k){var kk=/^[A-Za-z_$][\w$]*$/.test(k)?k:q1(k);var val;try{val=v[k]}catch(e){val='(error)'}return kk+': '+fmt(val,node,d+1)});
    var pre=cn===null?(node?'[Object: null prototype] ':''):(cn&&cn!=='Object'?cn+' ':'');
    if(node){if(!parts.length)return pre+'{}';var o1=pre+'{ '+parts.join(', ')+' }';return o1.length>72&&d===0?pre+'{\n  '+parts.join(',\n  ')+'\n}':o1}
    return pre+'{'+parts.join(', ')+'}'}
  function cleanStack(st){return String(st).split('\n').filter(function(l,i){return i===0||/wl:\/\/\//.test(l)}).map(function(l){return l.replace(/wl:\/\/\//g,'').replace(/(\.\w+:\d+):\d+/g,'$1')}).join('\n')}
  function format(args,node){args=[].slice.call(args);var out=[];SEGS=[];
    if(typeof args[0]==='string'&&/%[sdifoOjc%]/.test(args[0])){var f=args.shift();
      f=f.replace(/%([sdifoOjc%])/g,function(m,c){if(c==='%')return '%';if(!args.length)return m;var a=args.shift();
        switch(c){case 's':return typeof a==='string'?a:fmt(a,node,1);case 'd':case 'i':return String(c==='i'||typeof a!=='number'?parseInt(a,10):a);case 'f':return String(parseFloat(a));
          case 'j':try{return JSON.stringify(a)}catch(e){return '[Circular]'}case 'c':return '';default:return fmt(a,node,0)}});out.push(f);SEGS.push('s')}
    args.forEach(function(a){out.push(fmt(a,node,0,true));SEGS.push(typeof a==='string'?'s':a instanceof Error?'e':'v')});return out.join(' ')}
  /* the kind of each printed piece of the last format(): s text, v a value (coloured by type in the deck), e an error */
  var SEGS=[];
  /* promise state for console output: see whether .then fires before a marker queued right after it */
  function watchPromises(args,go){var ps=[].filter.call(args,function(a){return a instanceof Promise&&PROM&&!PROM.get(a)});if(!ps.length)return go();
    var cnt=ps.length;ps.forEach(function(p){var s={st:'pending'};PROM.set(p,s);var hit=false;
      p.then(function(v){hit=true;s.v=v;s.early=true},function(e){hit=true;s.v=e;s.rej=true});
      Promise.resolve().then(function(){if(hit)s.st=s.rej?'rejected':'fulfilled';if(--cnt===0)go()})})}
  function mkConsole(realm){var node=realm==='server',counts={},timers={},indent='';
    function emit(level,args,pre,at){var n=++seq,src=at!==undefined?at:whereLog();watchPromises(args,function(){var t=format(args,node),pieces=(!pre&&!indent&&SEGS.length===args.length)?SEGS.slice():null;post({wl:'log',realm:realm,level:level,text:(pre||'')+indent+t.split('\n').join('\n'+indent),n:n,segs:pieces,parts:pieces?[].map.call(args,function(a,i){return fmt(a,node,0,true)}):null,src:src})})}
    var c={log:function(){emit('log',arguments)},info:function(){emit('info',arguments)},debug:function(){emit('log',arguments)},
      warn:function(){emit('warn',arguments)},error:function(){emit('error',arguments)},trace:function(){emit('log',arguments,'Trace: ')},
      dir:function(o){emit('log',[o])},
      _logAt:function(at,args){emit('log',args,null,at||null)},
      table:function(d){if(!d||typeof d!=='object')return emit('log',[d]);var rows=Object.keys(d),cols=[];rows.forEach(function(r){var x=d[r];if(x&&typeof x==='object')Object.keys(x).forEach(function(k){if(cols.indexOf(k)<0)cols.push(k)});else if(cols.indexOf('Values')<0)cols.push('Values')});
        var head=['(index)'].concat(cols),body=rows.map(function(r){var x=d[r];return [r].concat(cols.map(function(k){return k==='Values'&&(x===null||typeof x!=='object')?fmt(x,node,1):(x&&typeof x==='object'&&k in x?fmt(x[k],node,1):'')}))});
        var w=head.map(function(h,i){return Math.max(String(h).length,Math.max.apply(0,body.map(function(b){return String(b[i]).length}).concat([0])))});
        var line=function(a){return '│ '+a.map(function(x,i){x=String(x);return x+new Array(w[i]-x.length+1).join(' ')}).join(' │ ')+' │'};
        post({wl:'log',realm:realm,level:'log',text:[line(head)].concat(body.map(line)).join('\n'),n:++seq,table:1,src:whereLog()})},
      group:function(){if(arguments.length)emit('log',arguments);indent+='  '},groupCollapsed:function(){c.group.apply(null,arguments)},groupEnd:function(){indent=indent.slice(2)},
      count:function(l){l=l===undefined?'default':l;counts[l]=(counts[l]||0)+1;emit('log',[l+': '+counts[l]])},countReset:function(l){counts[l===undefined?'default':l]=0},
      time:function(l){timers[l===undefined?'default':l]=performance.now()},
      timeEnd:function(l){l=l===undefined?'default':l;var t=performance.now()-(timers[l]||performance.now());delete timers[l];emit('log',[l+': '+(node?t.toFixed(3)+'ms':t+' ms')])},
      timeLog:function(l){l=l===undefined?'default':l;var t=performance.now()-(timers[l]||performance.now());emit('log',[l+': '+(node?t.toFixed(3)+'ms':t+' ms')])},
      assert:function(ok){if(!ok){var a=[].slice.call(arguments,1);emit('error',a.length?a:['console.assert'],'Assertion failed: ')}},
      clear:function(){post({wl:'log',realm:realm,level:'clear',text:'',n:++seq})}};
    return c}
  var bcon=mkConsole('browser'),scon=mkConsole('server');
  ['log','info','warn','error','debug','table','dir','group','groupCollapsed','groupEnd','count','countReset','time','timeEnd','timeLog','assert','clear','trace'].forEach(function(k){try{console[k]=bcon[k]}catch(e){}});
  /* where: the first user-file frame in a stack (files carry //# sourceURL=wl:///<name>) */
  /* whereLog: the user line that called console.X (hover linking). A library frame (a cdn script, e.g. React's own
     warnings) above the first user frame means the user did not write that call: no source. */
  function whereLog(){var st=String(new Error().stack||'').split('\n');for(var i=1;i<st.length;i++){var m=/wl:\/\/\/([^:)\s]+):(\d+)(?::(\d+))?/.exec(st[i]);if(m)return {file:m[1],line:+m[2]};if(/https?:\/\//.test(st[i]))return null}return null}
  function where(e){var st=String((e||new Error()).stack||'').split('\n');for(var i=0;i<st.length;i++){var m=/wl:\/\/\/([^:)\s]+):(\d+)(?::(\d+))?/.exec(st[i]);if(m)return {file:m[1],line:+m[2]}}return null}
  function isServerErr(e){var w=where(e);return !!(w&&SERVERFILES[w.file])}
  /* ---- errors ---- */
  function report(realm,e,prefix){var msg=e&&e.stack?cleanStack(e.stack):String(e&&e.message||e);if(e&&!e.stack&&e.name)msg=e.name+': '+e.message;
    if(e&&e.message&&msg.indexOf(e.message)<0)msg=(e.name||'Error')+': '+e.message;
    var w=where(e);post({wl:'log',realm:realm,level:'error',text:(prefix||'')+msg,n:++seq,at:w})}
  var CHECK=null;
  /* a script inserted by the runtime reports its syntax error with Chrome's "Failed to execute 'appendChild'" prefix; a page never shows that */
  function unwrapMsg(m){return String(m||'').replace(/Failed to execute '(appendChild|insertBefore)' on 'Node': /,'')}
  window.addEventListener('error',function(ev){if(ev.error&&ev.error.message)try{ev.error.message=unwrapMsg(ev.error.message)}catch(x){}
    if(CHECK){var cm=unwrapMsg(ev.message);ev.preventDefault();CHECK(/wl-never-resolves/.test(cm)?null:cm.replace(/^Uncaught /,''));return}
    var e=ev.error||{message:ev.message};
    if(e&&e.wlLoop){report('browser',e);return}
    if(isServerErr(e)){crash(e,'uncaughtException');ev.preventDefault();return}
    var w=where(e)||(ev.filename&&/wl:\/\/\//.test(ev.filename)?{file:ev.filename.replace('wl:///',''),line:ev.lineno}:null);
    var m=(e&&e.name&&e.message!=null?e.name+': '+unwrapMsg(e.message):unwrapMsg(ev.message||'Error').replace(/^Uncaught /,''));
    post({wl:'log',realm:'browser',level:'error',text:'Uncaught '+m,n:++seq,at:w});ev.preventDefault()});
  window.addEventListener('unhandledrejection',function(ev){var e=ev.reason;if(e&&e._wlSeen)return;
    if(e instanceof Error&&isServerErr(e)){crash(e,'unhandledRejection');ev.preventDefault();return}
    var m=e instanceof Error?e.name+': '+e.message:fmt(e,false,1);post({wl:'log',realm:'browser',level:'error',text:'Uncaught (in promise) '+m,n:++seq,at:where(e)});ev.preventDefault()});
  /* the simulated Node process stops on an uncaught error: say so and refuse further requests */
  function crash(e,kind){if(serverDown)return;serverDown=true;
    var st=e&&e.stack?cleanStack(e.stack):String(e);
    post({wl:'log',realm:'server',level:'error',text:(kind==='unhandledRejection'&&!(e instanceof Error)?'[UnhandledPromiseRejection: '+String(e)+']':st)+'\n\nNode.js '+(kind==='exit'?'process exited':'stopped: the server process crashed ('+kind+')'),n:++seq,at:where(e)});
    post({wl:'ev',ev:{t:'crash',text:e&&e.message||String(e)}});
    openReq.slice().forEach(function(o){o.fail('crash')})}
  /* ---- modules ---- */
  var DEFS={},CACHE={},SERVERFILES={},FILES={},CSSDONE={};
  window.__wl={def:function(name,fn){DEFS[name]=fn},files:FILES};
  function norm(p){var out=[];p.split('/').forEach(function(s){if(!s||s==='.')return;if(s==='..')out.pop();else out.push(s)});return out.join('/')}
  function dirOf(f){var i=f.lastIndexOf('/');return i<0?'':f.slice(0,i)}
  function resolveFile(spec,from){var base=norm((spec[0]==='/'?'':dirOf(from)+'/')+spec.replace(/^\/app\//,'/'));
    var tries=[base,base+'.js',base+'.jsx',base+'.json',base+'.css',base+'/index.js',base+'/index.jsx'];
    for(var i=0;i<tries.length;i++)if(DEFS[tries[i]]||FILES[tries[i]]!=null)return tries[i];return null}
  var W={db:{},expressVersion:5,files:FILES,console:scon,stack:function(e){return e&&e.stack?cleanStack(e.stack):String(e)},
    emit:function(ev){post({wl:'ev',ev:ev})},where:function(){return where()},
    rid:function(){return curRid!=null?curRid:(openReq.length?openReq[openReq.length-1].id:null)},
    listen:function(port,h){if(W.curHost){hostH[W.curHost]=h;return}servers[port]=h;post({wl:'ev',ev:{t:'listen',port:port}})},unlisten:function(port){delete servers[port]},
    crash:crash,readFile:function(p){var raw=String(p),a=norm(raw.replace(/^\/app\//,'/'));if(FILES[a]!=null)return FILES[a];
      /* a relative path is relative to the server's folder (where `node server.js` runs), like express.static('public') */
      if(raw[0]!=='/'&&W.cwd){var b=norm(W.cwd+'/'+raw);if(FILES[b]!=null)return FILES[b]}return null}};
  /* Database view: a snapshot of every collection after each operation (ObjectId and Date as their JSON) */
  var dbT=0;W.dbChanged=function(){if(dbT)return;dbT=setTimeout(function(){dbT=0;var c={};for(var k in W.db)c[k]=JSON.parse(JSON.stringify(W.db[k]));post({wl:'db',colls:c})},0)};
  W.getExpress=function(){return builtin('express','server')};
  /* express is made on first require, after start() has set the version (4 or 5) */
  var HTTP=SH.http(W),EXPRESS=null;
  var MISC=SH.misc(W),MONGO=null,AXIOS=null,JWT=null,WEB=null;
  function cssLink(href){if(document.querySelector('link[data-wl-css="'+href+'"]'))return;var l=document.createElement('link');l.rel='stylesheet';l.href=href;l.setAttribute('data-wl-css',href);document.head.appendChild(l)}
  function builtin(name,realm){
    if(realm==='server'){
      if(name==='express')return EXPRESS||(EXPRESS=W.express=SH.express(W,HTTP));
      if(name==='jwt-simple')return JWT||(JWT=SH.jwt(W));
      if(name==='bcryptjs'||name==='bcrypt'){if(window.bcrypt)return window.bcrypt;var be=new Error('web-live could not load bcryptjs from the CDN, so '+name+' is not available here');be.code='MODULE_NOT_FOUND';throw be}if(name==='http')return HTTP.module;if(name==='mongoose')return MONGO||(MONGO=SH.mongoose(W));
      if(MISC[name])return MISC[name];if(name==='node:path')return MISC.path;
      if(name==='fs'||name==='node:fs')return {readFileSync:function(p){var f=W.readFile(p);if(f==null){var e=new Error("ENOENT: no such file or directory, open '"+p+"'");e.code='ENOENT';throw e}return f},existsSync:function(p){return W.readFile(p)!=null}}}
    if(name==='react')return window.React;
    if(name==='react-dom')return window.ReactDOM;
    if(name==='react-dom/client'){var RD=window.ReactDOM,I=RD&&RD.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
      return RD&&{createRoot:function(c,o){if(I)I.usingClientEntryPoint=true;try{return RD.createRoot(c,o)}finally{if(I)I.usingClientEntryPoint=false}},
        hydrateRoot:function(c,el,o){if(I)I.usingClientEntryPoint=true;try{return RD.hydrateRoot(c,el,o)}finally{if(I)I.usingClientEntryPoint=false}}}}
    if(name==='axios')return AXIOS||(AXIOS=SH.axios({fetch:wfetch}));
    if(/(^|\/)bootstrap(\.min)?\.css$/.test(name)){cssLink(job.bootstrapCss);return {}}
    if(WEB){var wv=WEB.get(name);if(wv)return wv}
    var lib=(job.libs||[]).filter(function(l){return l.name===name})[0];if(lib)return window[lib.global];
    return undefined}
  function makeRequire(from,realm){
    function require(spec){spec=String(spec);
      if(spec[0]!=='.'&&spec[0]!=='/'){var b=builtin(spec,realm);if(b!==undefined)return b;
        var e=new Error(realm==='server'?"Cannot find module '"+spec+"'\nRequire stack:\n- /app/"+from:"Module not found: Error: Can't resolve '"+spec+"' in '/app/"+dirOf(from)+"'");e.code='MODULE_NOT_FOUND';throw e}
      var f=resolveFile(spec,from);
      if(!f){var e2=new Error(realm==='server'?"Cannot find module '"+spec+"'\nRequire stack:\n- /app/"+from:"Module not found: Error: Can't resolve '"+spec+"' in '/app/"+dirOf(from)+"'");e2.code='MODULE_NOT_FOUND';throw e2}
      return load(f,realm)}
    require.resolve=function(s){return '/app/'+resolveFile(s,from)};return require}
  function load(f,realm){if(CACHE[f])return CACHE[f].exports;
    if(/\.css$/.test(f)){if(!CSSDONE[f]){CSSDONE[f]=1;var st=document.createElement('style');st.setAttribute('data-wl','');st.textContent=FILES[f];document.head.appendChild(st)}return {}}
    if(/\.json$/.test(f)&&!DEFS[f]){var mj={exports:JSON.parse(FILES[f])};CACHE[f]=mj;return mj.exports}
    var fn=DEFS[f];if(!fn)throw new Error("Cannot find module './"+f+"'");
    if(realm==='server')SERVERFILES[f]=1;
    var m={exports:{},id:f,filename:'/app/'+f,loaded:false,children:[]};CACHE[f]=m;
    var proc=realm==='server'?(PROCESS.cwd=function(){return '/app'+(W.cwd?'/'+W.cwd:'')},PROCESS):{env:{NODE_ENV:'development'}};
    fn.call(m.exports,makeRequire(f,realm),m,m.exports,'/app/'+f,'/app'+(dirOf(f)?'/'+dirOf(f):''),realm==='server'?scon:bcon,proc);
    m.loaded=true;return m.exports}
  var PROCESS={env:{},argv:['node','/app/server.js'],platform:'linux',version:'v24.0.0',versions:{node:'24.0.0'},pid:4242,cwd:function(){return '/app'},
    exit:function(c){crash({message:'process.exit('+(c||0)+')',stack:''},'exit');throw {_wlExit:true}},
    on:function(){return PROCESS},once:function(){return PROCESS},nextTick:function(f){var a=[].slice.call(arguments,1);queueMicrotask(function(){f.apply(null,a)})},
    hrtime:{bigint:function(){return BigInt(Math.round(performance.now()*1e6))}},memoryUsage:function(){return {rss:0,heapUsed:0}},uptime:function(){return performance.now()/1000}};
  /* ---- the network: fetch() from the page goes to the simulated servers ---- */
  function hdrs(o){var m={};if(!o)return m;if(typeof o.forEach==='function'&&!(o instanceof Array))o.forEach(function(v,k){m[String(k).toLowerCase()]=String(v)});else for(var k in o)m[k.toLowerCase()]=String(o[k]);return m}
  function Headers0(h){var m=h||{};return {get:function(k){var v=m[String(k).toLowerCase()];return v==null?null:v},has:function(k){return String(k).toLowerCase() in m},
    forEach:function(f){Object.keys(m).forEach(function(k){f(m[k],k)})},entries:function(){return Object.keys(m).map(function(k){return [k,m[k]]})[Symbol.iterator]()},
    keys:function(){return Object.keys(m)[Symbol.iterator]()},_m:m}}
  function Response0(r,url,redirected){var used=false;
    /* the body is read only when the server ended the response; a response that never ends keeps text() and json() waiting, as in a browser */
    function take(n){if(used)return Promise.reject(new TypeError("Failed to execute '"+n+"' on 'Response': body stream already read"));used=true;return r.done||Promise.resolve(r.body||'')}
    var res={ok:r.status>=200&&r.status<300,status:r.status,statusText:r.statusText,url:r.host?url:pageOrigin.replace(/:\d+$/,'')+':'+(r.port||3000)+url,redirected:!!redirected,type:'basic',headers:Headers0(r.headers),
      get bodyUsed(){return used},
      text:function(){return take('text')},json:function(){return take('json').then(function(t){return JSON.parse(t)})},
      blob:function(){return take('blob')},clone:function(){return Response0(r,url,redirected)}};
    return res}
  function target(url){var m=/^https?:\/\/([^\/:]+)(?::(\d+))?(\/[^#]*)?/i.exec(url);
    if(m){if(job.hosts&&job.hosts[m[1].toLowerCase()])return {host:m[1].toLowerCase(),path:m[3]||'/',scheme:/^https/i.test(url)?'https':'http'};
      if(!/^(localhost|127\.0\.0\.1)$/i.test(m[1]))return {external:m[1]};return {port:m[2]?+m[2]:80,path:m[3]||'/'}}
    if(url[0]!=='/'){var base=pageUrl.split('?')[0];url=base.slice(0,base.lastIndexOf('/')+1)+url}
    var ports=Object.keys(servers);return {port:ports.length?+(job.port&&servers[job.port]?job.port:ports[0]):3000,path:url,rel:true}}
  /* send one request to a simulated server; resolves {status,statusText,headers,body,port} or rejects TypeError('Failed to fetch') */
  function send(method,url,headers,body,kind,at){var id=++rid,tg=target(url);
    /* headers the code or the request list chose (not the browser's own), for the Network list and the sequence label */
    var sent=Object.keys(headers).filter(function(k){return !/^(host|accept|content-length|content-type)$/.test(k)}).map(function(k){return [k,headers[k]]});
    var ev={t:'req',sent:sent.length?sent:null,headers:headers,id:id,method:method,url:tg.host?tg.scheme+'://'+tg.host+tg.path:(tg.path||url),host:tg.host||null,kind:kind,body:body==null?null:String(body),ctype:headers['content-type']||null,at:at};
    post({wl:'ev',ev:ev});if(W.onReq)W.onReq(ev);
    return new Promise(function(ok,no){
      var o={id:id,fail:function(why){var i=openReq.indexOf(o);if(i>=0)openReq.splice(i,1);post({wl:'ev',ev:{t:'fail',id:id,why:why}});var e=new TypeError('Failed to fetch');no(e)}};
      if(tg.external){setTimeout(function(){post({wl:'log',realm:'browser',level:'error',text:method+' '+url+' net::ERR_INTERNET_DISCONNECTED (this page has no internet; only the simulated server answers)',n:++seq});o.fail('offline')},20);return}
      var h=tg.host?hostH[tg.host]:servers[tg.port];
      if(tg.host&&!h){setTimeout(function(){post({wl:'log',realm:'browser',level:'error',text:method+' '+ev.url+' net::ERR_CONNECTION_REFUSED (the file for '+tg.host+' did not start a server)',n:++seq});o.fail('no server for '+tg.host)},20);return}
      if(!h||serverDown){setTimeout(function(){post({wl:'log',realm:'browser',level:'error',text:method+' http://localhost:'+tg.port+tg.path+' net::ERR_CONNECTION_REFUSED',n:++seq});o.fail(serverDown?'server stopped':'no server listening on port '+tg.port)},20);return}
      openReq.push(o);
      setTimeout(function(){if(serverDown)return o.fail('server stopped');
        curRid=id;
        /* the reply object resolves as soon as headers and a first chunk arrive (like fetch); r.done resolves with the whole body at end() */
        var first=null,endBody;
        try{HTTP.dispatch(h,{id:id,method:method,url:tg.path,headers:Object.assign({host:tg.host||'localhost:'+tg.port,accept:'*/*'},headers),body:body},function(r){
          var i=openReq.indexOf(o);if(i<0)return;openReq.splice(i,1);r.port=tg.port;if(tg.host){r.host=tg.host}
          setTimeout(function(){post({wl:'ev',ev:{t:'res',id:id,status:r.status,statusText:r.statusText,ctype:r.headers['content-type']||null,body:r.body,headers:r.headers,src:r.src||null}});
            if(first){first.body=r.body;first.partial=false;endBody(r.body);if(first.onMore)first.onMore(first)}else{r.done=Promise.resolve(r.body);ok(r)}},job.latency==null?25:job.latency)},
          function(p){p.port=tg.port;if(tg.host)p.host=tg.host;
            setTimeout(function(){post({wl:'ev',ev:{t:'res',id:id,status:p.status,statusText:p.statusText,ctype:p.headers['content-type']||null,body:p.body,headers:p.headers,partial:true}});
              if(first){first.body=p.body;if(first.onMore)first.onMore(first);return}
              first=p;p.done=new Promise(function(r2){endBody=r2});ok(p)},job.latency==null?25:job.latency)})}
        catch(e){if(e&&e._wlExit)return;crash(e,'uncaughtException')}
        finally{curRid=null}},job.latency==null?25:job.latency)})}
  function wfetch(input,init){init=init||{};var url=typeof input==='string'?input:(input&&input.url)||String(input),method=String(init.method||(input&&input.method)||'GET').toUpperCase();
    var h=hdrs(init.headers),body=init.body,at=where();
    if(body!=null&&typeof body!=='string'){
      if(typeof URLSearchParams!=='undefined'&&body instanceof URLSearchParams){body=body.toString();if(!h['content-type'])h['content-type']='application/x-www-form-urlencoded;charset=UTF-8'}
      else if(typeof FormData!=='undefined'&&body instanceof FormData){var bd='----WebKitFormBoundaryWL',parts=[];body.forEach(function(v,k){parts.push('--'+bd+'\r\nContent-Disposition: form-data; name="'+k+'"\r\n\r\n'+v)});body=parts.join('\r\n')+'\r\n--'+bd+'--\r\n';h['content-type']='multipart/form-data; boundary='+bd}
      else body=String(body)}
    if(body!=null&&!h['content-type'])h['content-type']='text/plain;charset=UTF-8';
    if((method==='GET'||method==='HEAD')&&body!=null)return Promise.reject(new TypeError("Failed to execute 'fetch' on 'Window': Request with GET/HEAD method cannot have body."));
    var hops=0;
    function go(m,u,b){return send(m,u,h,b,init._via||'fetch',at).then(function(r){
      if([301,302,303,307,308].indexOf(r.status)>=0&&r.headers.location&&hops++<10){var nm=r.status===303||((r.status===301||r.status===302)&&m==='POST')?'GET':m;return go(nm,r.headers.location,nm==='GET'?null:b).then(function(x){x._redir=true;return x})}
      r._url=u;return r})}
    return go(method,url,body).then(function(r){return Response0(r,r._url,r._redir)})}
  window.fetch=wfetch;
  try{window.XMLHttpRequest=function(){throw new Error('XMLHttpRequest is not simulated here; use fetch() or axios')}}catch(e){}
  /* ---- pages: load an HTML document into this frame, running its scripts in parse order ---- */
  function runScript(code,name,classic){var s=document.createElement('script');s.textContent=code+'\n//# sourceURL=wl:///'+name;document.head.appendChild(s);s.remove()}
  /* crossorigin: the CDNs send CORS headers, so an error inside a library shows its real message, not "Script error." */
  function loadExternal(url){return new Promise(function(ok){var s=document.createElement('script');s.crossOrigin='anonymous';s.src=url;var t=setTimeout(function(){post({wl:'cdn',url:url});ok(false)},20000);
    s.onload=function(){clearTimeout(t);ok(true)};s.onerror=function(){clearTimeout(t);post({wl:'cdn',url:url});ok(false)};document.head.appendChild(s)})}
  function getAsset(src,base){/* a file the page links to: from the simulated server when one serves the page, else from the panel's files */
    var path=src[0]==='/'?src:(dirOf(base.replace(/^\//,''))?'/'+dirOf(base.replace(/^\//,''))+'/':'/')+src;
    if(job.served&&!serverDown&&Object.keys(servers).length)return send('GET',path,{},null,'asset',null).then(function(r){return r.status===200?(r.done||Promise.resolve(r.body)):null},function(){return null});
    var f=FILES[norm(path)];return Promise.resolve(f==null?null:f)}
  /* ---- ES modules (dom mode): link the graph like Chromium, then run it (see wlEsm in host.js) ---- */
  var ESM={},DEFM={};window.__wl.defm=function(k,fn){DEFM[k]=fn};
  function resolveUrl(spec,from){var base=spec[0]==='/'?'':from.slice(0,from.lastIndexOf('/')+1);return '/'+norm(base+spec)}
  function esmFile(abs){var p=abs.replace(/^\//,''),pd=dirOf(job.pageName||''),c=[p,pd?pd+'/'+p:null,'public/'+p];
    for(var i=0;i<c.length;i++)if(c[i]&&job.esm.files[c[i]])return {file:c[i],info:job.esm.files[c[i]]};return null}
  function checkSyntax(code,name){return new Promise(function(ok){var done=false;CHECK=function(m){if(done)return;done=true;CHECK=null;ok(m)};
    var s=document.createElement('script');s.type='module';s.textContent='import "wl-never-resolves";'+code+'\n//# sourceURL=wl:///'+name;document.head.appendChild(s);setTimeout(function(){if(CHECK)CHECK(null)},1500)})}
  function esmEntry(s,url,html){var pageName=job.pageName&&url==='/'?job.pageName:(url==='/'?'index.html':url.replace(/^\/+/,'').split('?')[0]);
    var path=url.split('?')[0],nodes={},err=null,entry;
    if(s.getAttribute('src')){var abs=resolveUrl(s.getAttribute('src'),path),fm=esmFile(abs);
      if(!fm){post({wl:'log',realm:'browser',level:'error',text:'GET http://localhost:'+(job.port||3000)+abs+' net::ERR_ABORTED 404 (Not Found)',n:++seq});return Promise.resolve()}
      entry={key:abs,info:fm.info,path:abs,label:fm.file,pad:0,code:FILES[fm.file]}}
    else{var info=job.esm.inline[s.textContent];if(!info){runScript(s.textContent,pageName);return Promise.resolve()}
      var at=html.indexOf(s.textContent),pad=at>0?html.slice(0,at).split('\n').length-1:0;
      entry={key:'inline:'+pageName+':'+at,info:info,path:path,label:pageName,pad:pad,code:s.textContent}}
    function visit(n){if(nodes[n.key]||err)return;nodes[n.key]=n;n.deps={};
      if(n.info.parseError){err={parse:n};return}
      n.info.imports.forEach(function(im){if(err)return;
        if(!/^(\/|\.\/|\.\.\/)/.test(im.spec)){err={text:/^https?:/.test(im.spec)?'GET '+im.spec+' net::ERR_INTERNET_DISCONNECTED (this page has no internet)':'Uncaught TypeError: Failed to resolve module specifier "'+im.spec+'". Relative references must start with either "/", "./", or "../".',at:{file:n.label,line:im.line+n.pad}};return}
        var abs=resolveUrl(im.spec,n.path),fm=esmFile(abs);
        if(!fm){err={text:'GET http://localhost:'+(job.port||3000)+abs+' net::ERR_ABORTED 404 (Not Found)'};return}
        n.deps[im.spec]=abs;visit({key:abs,info:fm.info,path:abs,label:fm.file,pad:0,code:FILES[fm.file]})})}
    visit(entry);
    function exportsOf(k,seen){seen=seen||{};if(seen[k])return [];seen[k]=1;var n=nodes[k],out=n.info.exports.slice();
      n.info.stars.forEach(function(sp){var t=n.deps[sp];if(t&&nodes[t])exportsOf(t,seen).forEach(function(x){if(x!=='default')out.push(x)})});return out}
    if(!err)Object.keys(nodes).some(function(k){var n=nodes[k];return n.info.imports.some(function(im){var t=nodes[n.deps[im.spec]];if(!t)return false;var ex=exportsOf(t.key);
      return im.names.some(function(nm){if(nm==='*'||ex.indexOf(nm)>=0)return false;
        err={text:"Uncaught SyntaxError: The requested module '"+im.spec+"' does not provide an export named '"+nm+"'",at:{file:n.label,line:im.line+n.pad}};return true})})});
    if(err&&err.parse){var pn=err.parse;return checkSyntax(new Array(pn.pad+1).join('\n')+pn.code,pn.label).then(function(m){post({wl:'log',realm:'browser',level:'error',text:'Uncaught '+(m||'SyntaxError'),n:++seq,at:{file:pn.label,line:'?'}})})}
    if(err){post({wl:'log',realm:'browser',level:'error',text:err.text,n:++seq,at:err.at||null});return Promise.resolve()}
    /* run: dependencies first, each module once per page */
    try{(function ev(k){if(ESM[k])return ESM[k].exports;var n=nodes[k],m={exports:{}};ESM[k]=m;
      Object.keys(n.deps).forEach(function(sp){ev(n.deps[sp])});
      runScript(new Array(n.pad+1).join('\n')+guard('__wl.defm('+JSON.stringify(k)+',function(require,module,exports){'+n.info.code+'\n});'),n.label);
      DEFM[k](function(sp){var t=n.deps[sp];return t&&ESM[t]?ESM[t].exports:{}},m,m.exports);return m.exports})(entry.key)}
    catch(e){report('browser',e,'Uncaught ')}
    return Promise.resolve()}
  function loadPage(html,url){pageUrl=url||'/';ESM={};
    [].slice.call(document.querySelectorAll('[data-wl]')).forEach(function(e){e.remove()});
    var doc=new DOMParser().parseFromString(html,'text/html');
    document.title=doc.title||'';
    var body=document.body;while(body.firstChild)body.removeChild(body.firstChild);
    [].slice.call(body.attributes).forEach(function(a){body.removeAttribute(a.name)});[].slice.call(doc.body.attributes).forEach(function(a){body.setAttribute(a.name,a.value)});
    var deferred=[],chain=Promise.resolve();
    function exec(s){var src=s.getAttribute('src');
      if(/^module$/i.test(s.type||'')&&job.esm)return esmEntry(s,url,html);
      if(s.type&&!/javascript|module|^text\/jsx?$/i.test(s.type))return Promise.resolve();
      if(src&&/^https?:/.test(src))return loadExternal(src);
      if(src)return getAsset(src,url).then(function(code){if(code==null){post({wl:'log',realm:'browser',level:'error',text:'GET '+src+' 404 (Not Found)',n:++seq});return}runScript(guard(code),src.replace(/^\/+/,''))});
      /* pad with blank lines so error line numbers match the HTML file */
      var at=html.indexOf(s.textContent),pad=at>0&&s.textContent.length>0?html.slice(0,at).split('\n').length-1:0;
      runScript(new Array(pad+1).join('\n')+guard(s.textContent),(job.pageName&&url==='/'?job.pageName:(url==='/'?'index.html':url.replace(/^\/+/,'').split('?')[0])));return Promise.resolve()}
    [].slice.call(doc.head.children).forEach(function(n){
      if(n.tagName==='SCRIPT'){if(n.hasAttribute('defer')||n.type==='module')deferred.push(n);else chain=chain.then(function(){return exec(n)});return}
      if(n.tagName==='LINK'&&/stylesheet/i.test(n.rel)){var href=n.getAttribute('href');
        /* the book's Bootstrap link (a CDN the page may not reach, or a node_modules path): the same CSS from cdnjs */
        if(/bootstrap(\.min)?\.css(\?|$)/i.test(href||'')&&!FILES[norm(href.replace(/^\//,''))]){var bl=document.createElement('link');bl.rel='stylesheet';bl.href=job.bootstrapCss;bl.setAttribute('data-wl','');document.head.appendChild(bl);return}
        if(/^https?:/.test(href)){var l=document.createElement('link');l.rel='stylesheet';l.href=href;l.setAttribute('data-wl','');document.head.appendChild(l);return}
        chain=chain.then(function(){return getAsset(href,url).then(function(css){if(css==null)return;var st=document.createElement('style');st.setAttribute('data-wl','');st.textContent=css;document.head.appendChild(st)})});return}
      if(n.tagName==='STYLE'){var st2=document.createElement('style');st2.setAttribute('data-wl','');st2.textContent=n.textContent;chain=chain.then(function(){document.head.appendChild(st2)})}});
    [].slice.call(doc.body.childNodes).forEach(function(n){
      chain=chain.then(function(){var node=document.importNode(n,true);
        if(n.nodeType===1&&n.tagName==='SCRIPT'){if(n.hasAttribute('defer')||n.type==='module'){deferred.push(n);return}return exec(n)}
        body.appendChild(node);
        var inner=node.querySelectorAll?[].slice.call(node.querySelectorAll('script')):[];
        return inner.reduce(function(c,s){return c.then(function(){s.remove();return exec(s)})},Promise.resolve())})});
    return chain.then(function(){return deferred.reduce(function(c,s){return c.then(function(){return exec(s)})},Promise.resolve())})
      .then(function(){document.dispatchEvent(new Event('DOMContentLoaded',{bubbles:true}));window.dispatchEvent(new Event('load'))})}
  /* links and forms in a page served by the simulated server navigate inside the frame */
  function nav(method,url,body,ctype,extra){var at=null;var hd=ctype?{'content-type':ctype}:{};hd.accept='text/html,application/xhtml+xml,*/*';if(extra)for(var xk in extra)hd[xk.toLowerCase()]=String(extra[xk]);
    return send(method,url,hd,body,'nav',at).then(function(r){
      if([301,302,303,307,308].indexOf(r.status)>=0&&r.headers.location)return nav('GET',r.headers.location,null,null);
      post({wl:'page',url:url,status:r.status,statusText:r.statusText,ctype:r.headers['content-type']||'',partial:!!r.partial});
      if(r.partial)r.onMore=function(x){show(x,url);post({wl:'page',url:url,status:x.status,statusText:x.statusText,ctype:x.headers['content-type']||'',partial:!!x.partial})};return show(r,url)},
      function(e){post({wl:'page',url:url,status:0});return showText('This site can’t be reached\n\nlocalhost refused to connect.\nERR_CONNECTION_REFUSED')})}
  function showText(t){return loadPage('<pre style="white-space:pre-wrap;word-wrap:break-word;margin:8px;font:13px monospace"></pre>','/').then(function(){var p=document.querySelector('pre');if(p)p.textContent=t})}
  function show(r,url){var ct=String(r.headers['content-type']||'');
    if(/text\/html/.test(ct))return loadPage(r.body,url);
    return showText(r.body)}
  document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a||e.defaultPrevented)return;var href=a.getAttribute('href');
    if(!href||href[0]==='#'||/^(mailto|javascript):/i.test(href))return;
    e.preventDefault();if(/^https?:/.test(href)&&!/^https?:\/\/(localhost|127\.0\.0\.1)/.test(href)){post({wl:'log',realm:'browser',level:'warn',text:'Link to '+href+' not opened: this page has no internet.',n:++seq});return}
    if(job.served)nav('GET',href.replace(/^https?:\/\/[^\/]+/,''),null,null)},false);
  document.addEventListener('submit',function(e){var f=e.target;if(e.defaultPrevented)return;e.preventDefault();
    var m=String(f.getAttribute('method')||'GET').toUpperCase(),act=f.getAttribute('action')||pageUrl.split('?')[0];
    var fd=new FormData(f);if(e.submitter&&e.submitter.name)fd.append(e.submitter.name,e.submitter.value);var qs=new URLSearchParams(fd).toString();
    if(!job.served&&!Object.keys(servers).length){post({wl:'log',realm:'browser',level:'warn',text:'The form would send '+m+' '+act+(qs?' ('+qs+')':'')+', but no server is running in this example.',n:++seq});return}
    if(m==='GET')nav('GET',act.split('?')[0]+(qs?'?'+qs:''),null,null);else nav('POST',act,qs,'application/x-www-form-urlencoded')},false);
  /* ---- loop guard insertion: every while(...) and for(;;) condition starts with __wlg(), (a comma expression) ---- */
  function guard(src){if(job&&job.noGuard)return src;var out='',i=0,n=src.length,last='';
    function skipStr(q){var j=i+1;while(j<n){var c=src[j];if(c==='\\'){j+=2;continue}if(c===q)return j+1;if(q==='`'&&c==='$'&&src[j+1]==='{'){var dep=1;j+=2;while(j<n&&dep){if(src[j]==='{')dep++;else if(src[j]==='}')dep--;else if(src[j]==='"'||src[j]==="'"||src[j]==='`'){var k=i;i=j;j=skipStr(src[j]);i=k;continue}j++}continue}if(c==='\n'&&q!=='`')return j;j++}return j}
    function regexOk(){return /^$|[(,=:\[!&|?{};+\-*%<>~^]$/.test(last)||/\b(return|typeof|case|do|else|in|of|new|delete|void|throw)$/.test(last)}
    while(i<n){var c=src[i];
      if(c==='/'&&src[i+1]==='/'){var e=src.indexOf('\n',i);e=e<0?n:e;out+=src.slice(i,e);i=e;continue}
      if(c==='/'&&src[i+1]==='*'){var e2=src.indexOf('*/',i+2);e2=e2<0?n:e2+2;out+=src.slice(i,e2);i=e2;continue}
      if(c==='"'||c==="'"||c==='`'){var e3=skipStr(c);out+=src.slice(i,e3);i=e3;last='a';continue}
      if(c==='/'&&regexOk()){var j=i+1,cls=false;while(j<n&&src[j]!=='\n'){if(src[j]==='\\'){j+=2;continue}if(src[j]==='[')cls=true;else if(src[j]===']')cls=false;else if(src[j]==='/'&&!cls)break;j++}
        if(src[j]==='/'){j++;while(/[a-z]/i.test(src[j]||''))j++;out+=src.slice(i,j);i=j;last='a';continue}}
      if(/[A-Za-z_$]/.test(c)){var m=/^[A-Za-z_$][\w$]*/.exec(src.slice(i,i+40))[0],prev=src[i-1]||'';
        if((m==='for'||m==='while')&&prev!=='.'&&!/[\w$]/.test(prev)){var k=i+m.length;while(/\s/.test(src[k]||''))k++;
          if(src[k]==='('){
            if(m==='while'){out+=src.slice(i,k+1)+'__wlg(),';i=k+1;last='(';continue}
            /* for(init; cond; step): guard the condition; for-in / for-of loops end by themselves */
            var dep=0,q=k,semi=[];for(;q<n;q++){var ch=src[q];if(ch==='"'||ch==="'"||ch==='`'){var sv=i;i=q;q=skipStr(ch)-1;i=sv;continue}
              if(ch==='('||ch==='['||ch==='{')dep++;else if(ch===')'||ch===']'||ch==='}'){dep--;if(!dep)break}else if(ch===';'&&dep===1)semi.push(q)}
            if(semi.length===2){var cond=src.slice(semi[0]+1,semi[1]);out+=src.slice(i,semi[0]+1)+(cond.trim()?'__wlg(),':'__wlg(),true');i=semi[0]+1;last=';';continue}}}
        out+=m;i+=m.length;last=m;continue}
      if(!/\s/.test(c))last=c;out+=c;i++}
    return out}
  /* ---- one run ---- */
  function wrapMod(name,code){return '__wl.def('+JSON.stringify(name)+',function(require,module,exports,__filename,__dirname,console,process){'+code+'\n});'}
  function start(j){job=j;W.cwd=j.server&&j.server.indexOf('/')>=0?j.server.slice(0,j.server.lastIndexOf('/')):'';GUARD=j.guardMs||1500;W.expressVersion=j.express===4?4:5;pageOrigin='http://localhost:'+(j.port||3000);
    for(var k in j.files)FILES[k]=j.files[k];
    W.seed=j.seed||{};
    if(j.trace&&SH.trace)SH.trace(W);
    var mods=j.modules||{};Object.keys(mods).forEach(function(name){runScript(guard(wrapMod(name,mods[name])),name)});
    var chain=Promise.resolve();
    /* the server first, like starting `node server.js` before opening the page */
    /* bcryptjs: the real library (its cdnjs build), loaded before the server starts because require() is synchronous */
    if(Object.keys(FILES).some(function(f){return /\.(js|jsx|mjs)$/.test(f)&&/require\(\s*['"]bcrypt(js)?['"]\s*\)|from\s+['"]bcrypt(js)?['"]/.test(FILES[f])}))
      chain=chain.then(function(){return loadExternal(j.bcryptUrls[0]).then(function(ok){return ok||loadExternal(j.bcryptUrls[1])})});
    if(j.server){chain=chain.then(function(){try{load(j.server,'server')}catch(e){if(e&&e._wlExit)return;crash(e,'uncaughtException')}
      return new Promise(function(ok){setTimeout(ok,30)})})}
    /* other hosts: each file runs as its own server; its listen() (or module.exports = app) answers that host name */
    if(j.hosts)chain=chain.then(function(){Object.keys(j.hosts).forEach(function(hn){var f=j.hosts[hn];W.curHost=hn.toLowerCase();
      try{var ex=load(f,'server');if(!hostH[W.curHost]&&typeof ex==='function')hostH[W.curHost]=ex}catch(e){if(!(e&&e._wlExit))crash(e,'uncaughtException')}W.curHost=null});
      var hk={};for(var k in j.hosts)hk[k.toLowerCase()]=j.hosts[k];j.hosts=hk});
    if(j.libs&&j.libs.length)chain=chain.then(function(){return j.libs.reduce(function(c,l){return c.then(function(){return l.urls.reduce(function(c2,u){return c2.then(function(){return loadExternal(u)})},Promise.resolve())})},Promise.resolve())});
    if(j.browser==='react'){chain=chain.then(function(){post({wl:'status',text:'Loading React…'});
      return loadExternal(j.react[0]).then(function(a){return a&&loadExternal(j.react[1])}).then(function(ok){if(!ok)return false;if(W.traceReact)W.traceReact(window.React);
        WEB=SH.weblibs({post:post,start:j.startPath||'/'});return (j.autoLibs||[]).reduce(function(c,u){return c.then(function(x){return x===false?false:loadExternal(u)})},Promise.resolve(true))})}).then(function(ok){if(ok===false)return;post({wl:'status',text:''});
        var page=j.html!=null?j.html:'<div id="root"></div>';
        return loadPage(page,'/').then(function(){try{
          if(j.entry)load(j.entry,'browser');
          else{var M=load(j.app,'browser'),C=M&&(M.default||M[j.mount||'App'])||window[j.mount||'App'];
            if(!C)throw new Error('No component to show: export default '+(j.mount||'App')+' from '+j.app);
            var root=document.getElementById('root')||document.body.appendChild(document.createElement('div'));
            builtin('react-dom/client','browser').createRoot(root).render(window.React.createElement(C))}}
          catch(e){report('browser',e,'Uncaught ')}})})}
    else if(j.browser==='dom'){chain=chain.then(function(){
      if(j.served)return nav('GET',j.startUrl||'/',null,null);return loadPage(j.html||'','/')})}
    else if(j.browser==='js'){chain=chain.then(function(){(j.scripts||[]).forEach(function(s){
      if(j.node){try{runScript(guard(wrapMod(s.name,s.code)),s.name);load(s.name,'server')}catch(e){report('server',e)}}
      else runScript(guard(s.code),s.name)})})}
    else if(j.server&&j.startUrl!==null){chain=chain.then(function(){return go(j.request||{method:'GET',url:j.startUrl||'/'})})}
    chain.then(function(){post({wl:'ran'})},function(e){report('browser',e);post({wl:'ran'})})}
  function go(r){var m=String(r.method||'GET').toUpperCase();
    if(m==='GET'&&!r.body)return nav('GET',r.url,null,null,r.headers);
    var ct=r.ctype||(r.body&&/^[\[{]/.test(String(r.body).trim())?'application/json':'application/x-www-form-urlencoded');
    var hd={'content-type':ct};if(r.headers)for(var k in r.headers)hd[k.toLowerCase()]=r.headers[k];
    return send(m,r.url,hd,r.body==null?null:(typeof r.body==='string'?r.body:JSON.stringify(r.body)),'nav',null).then(function(res){
      post({wl:'page',url:r.url,status:res.status,statusText:res.statusText,ctype:res.headers['content-type']||'',method:m,partial:!!res.partial});
      if(res.partial)res.onMore=function(x){show(x,r.url);post({wl:'page',url:r.url,status:x.status,statusText:x.statusText,ctype:x.headers['content-type']||'',method:m,partial:!!x.partial})};return show(res,r.url)},
      function(){post({wl:'page',url:r.url,status:0,method:m});return showText('This site can’t be reached\n\nlocalhost refused to connect.\nERR_CONNECTION_REFUSED')})}
  window.addEventListener('message',function(e){if(e.source!==P)return;var d=e.data||{};
    if(d.wl==='run')start(d.job);else if(d.wl==='go')go(d.req);else if(d.wl==='act')act(d.act);else if(d.wl==='hist'&&WEB){d.dir<0?WEB.back():WEB.forward()}});
  /* linked prose: "click #add" or "type #name some text", done as if the user did it */
  function act(a){var m=/^(click|type)\s+(\S+)(?:\s+([\s\S]*))?$/.exec(String(a||'').trim());if(!m)return;var el=document.querySelector(m[2]);if(!el)return;
    if(m[1]==='click'){el.click();return}
    var proto=el.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype,set=Object.getOwnPropertyDescriptor(proto,'value').set;
    el.focus();set.call(el,m[3]||'');el.dispatchEvent(new Event('input',{bubbles:true}))}
  /* height for the deck */
  var lastH=0;function hpost(){var h=Math.ceil(Math.max(document.documentElement.scrollHeight,document.body?document.body.scrollHeight:0));if(h!==lastH){lastH=h;post({wl:'h',h:h})}}
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(hpost).observe(document.documentElement);setInterval(hpost,400);
  post({wl:'boot'});
}
