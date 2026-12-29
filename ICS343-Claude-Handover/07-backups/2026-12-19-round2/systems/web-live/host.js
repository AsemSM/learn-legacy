/* web-live: the deck side of a live frame. One sandboxed iframe per panel or booklet (sandbox="allow-scripts
   allow-forms", no allow-same-origin, so the user's code cannot touch the deck, its storage or its CSS).
   The frame document is built here at run time and set with the srcdoc PROPERTY: the built HTML never holds an
   HTML document in an attribute, and the string has no head tag (the parser adds one). A srcdoc frame inherits
   the page's CSP, so it may run inline scripts and load React from cdnjs, which is exactly what it needs.
   JSX and import/export are compiled here in the deck with @babel/standalone (loaded once, lazily, from cdnjs,
   only when a file needs it), so every frame reuses one compiler. */
var WL_CDN={babel:'https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.26.4/babel.min.js',
  react:['https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.development.js','https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.development.js']};
/* browser libraries loaded into a react frame when its code imports them (after React; see shims/weblibs.js) */
var WL_LIBS=[{test:/['"]react-router(-dom|-bootstrap)?['"]/,urls:['https://cdn.jsdelivr.net/npm/@remix-run/router@1.23.0/dist/router.umd.min.js','https://cdnjs.cloudflare.com/ajax/libs/react-router/6.30.1/react-router.development.js','https://cdnjs.cloudflare.com/ajax/libs/react-router-dom/6.30.1/react-router-dom.development.js']},
  {test:/['"]react-bootstrap(\/\w+)?['"]/,urls:['https://cdnjs.cloudflare.com/ajax/libs/react-bootstrap/2.10.9/react-bootstrap.min.js']}];
var WL_BOOTSTRAP_CSS='https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.3/css/bootstrap.min.css';
var WL_DOC=null,WL_FRAMES=[],WL_BABEL=null,WL_LISTEN=false;
function wlDoc(){if(WL_DOC)return WL_DOC;
  var shims='{http:'+WL_SHIM_http+',express:'+WL_SHIM_express+',misc:'+WL_SHIM_misc+',mongoose:'+WL_SHIM_mongoose+',axios:'+WL_SHIM_axios+',jwt:'+WL_SHIM_jwt+',weblibs:'+WL_SHIM_weblibs+',trace:'+WL_SHIM_trace+'}';
  var S='<'+'script>',E='<'+'/script>';
  WL_DOC='<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>html{color-scheme:light;background:#fff}'+
    /* a neutral default font instead of the browser's Times, so an unstyled example does not look broken; the example\'s own CSS comes later and wins */
    'body{font:15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#1d2127;margin:10px 12px}'+
    '.wl-alert{position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:2147483647;max-width:min(92vw,420px);background:#fff;color:#111;border:1px solid #bbb;border-radius:8px;box-shadow:0 6px 24px rgba(0,0,0,.2);padding:12px 14px;font:14px/1.45 system-ui,sans-serif}'+
    '.wl-alert b{display:block;font-size:12px;color:#555;margin-bottom:4px}.wl-alert button{margin-top:10px;font:inherit;padding:4px 14px}</style><body>'+
    S+'('+WL_BOOT+')('+shims+');('+wlFrameExtras+')()'+E;
  return WL_DOC}
/* alert/confirm/prompt inside the frame: shown as a small box in the screen (a sandboxed frame may not open real
   dialogs), logged to the console; confirm answers true, prompt answers its default */
function wlFrameExtras(){
  function box(kind,msg){var d=document.createElement('div');d.className='wl-alert';d.setAttribute('role','alertdialog');
    d.innerHTML='<b>localhost:3000 says</b><span></span><br><button type="button">OK</button>';d.querySelector('span').textContent=String(msg);
    d.querySelector('button').onclick=function(){d.remove()};document.documentElement.appendChild(d);
    window.parent.postMessage({wl:'log',realm:'browser',level:'info',text:'['+kind+'] '+String(msg),n:0},'*')}
  window.alert=function(m){box('alert',m===undefined?'':m)};
  window.confirm=function(m){box('confirm (answered OK)',m);return true};
  window.prompt=function(m,d){box('prompt (answered "'+(d==null?'':d)+'")',m);return d==null?'':String(d)};
  /* what the user did, for the sequence diagram */
  document.addEventListener('click',function(e){var b=e.target&&e.target.closest&&e.target.closest('button,a,input[type=submit],input[type=checkbox],[role=button]');
    if(!b)return;var t=(b.value&&b.tagName==='INPUT'?b.value:b.textContent||b.getAttribute('aria-label')||b.tagName).trim().replace(/\s+/g,' ').slice(0,30);
    window.parent.postMessage({wl:'ev',ev:{t:'act',text:'click “'+t+'”'}},'*')},true);
  var lastClick=0;document.addEventListener('click',function(){lastClick=Date.now()},true);
  document.addEventListener('submit',function(e){if(Date.now()-lastClick<300)return;window.parent.postMessage({wl:'ev',ev:{t:'act',text:'submit form'}},'*')},true)}
function wlListen(){if(WL_LISTEN)return;WL_LISTEN=true;
  window.addEventListener('message',function(e){
    for(var i=WL_FRAMES.length-1;i>=0;i--){var f=WL_FRAMES[i];
      if(!f.ifr.isConnected){WL_FRAMES.splice(i,1);continue}
      if(f.ifr.contentWindow===e.source){var d=e.data;if(d&&typeof d==='object'&&d.wl)f.on(d);return}}})}
function wlBabel(){if(WL_BABEL)return WL_BABEL;
  WL_BABEL=new Promise(function(ok,no){if(window.Babel)return ok(window.Babel);var s=document.createElement('script');s.src=WL_CDN.babel;s.async=true;
    var t=setTimeout(function(){no(new Error('timeout'))},30000);
    s.onload=function(){clearTimeout(t);window.Babel?ok(window.Babel):no(new Error('no Babel'))};s.onerror=function(){clearTimeout(t);no(new Error('blocked'))};document.head.appendChild(s)});
  WL_BABEL.catch(function(){WL_BABEL=null});return WL_BABEL}
function wlNeedsBabel(name,code){return /\.(jsx|tsx)$/.test(name)||/^\s*(import\s[^(]|import\s*\{|export\s)/m.test(code)||(/\.js$/.test(name)&&/<[A-Za-z>][^]*?>/.test(code)&&/return\s*\(?\s*</.test(code))}
function wlCompile(B,name,code){var esm=/^\s*(import\s|export\s)/m.test(code);
  return B.transform(code,{filename:name,sourceType:esm?'module':'script',retainLines:true,compact:false,comments:false,
    presets:[['react',{runtime:'classic'}]],plugins:esm?['transform-modules-commonjs']:[]}).code}
/* files reachable from an entry by require('./x') / import './x' */
function wlReach(files,entry){var seen={},names=Object.keys(files);
  (function walk(f){if(!f||seen[f])return;seen[f]=1;var code=files[f]||'',re=/(?:require\(\s*|from\s+|import\s+)['"](\.{1,2}\/[^'"]+)['"]/g,m;
    while((m=re.exec(code))){var base=f.indexOf('/')>=0?f.slice(0,f.lastIndexOf('/')+1):'',p=(base+m[1]).split('/'),out=[];
      p.forEach(function(s){if(s==='.'||!s)return;if(s==='..')out.pop();else out.push(s)});var t=out.join('/');
      var hit=[t,t+'.js',t+'.jsx',t+'/index.js',t+'/index.jsx'].filter(function(x){return names.indexOf(x)>=0})[0];walk(hit)}})(entry);
  return seen}
/* a frame inside host; o.on(msg) gets every message; returns {run(job), go(req), kill(), ifr} */
function wlFrame(host,o){wlListen();
  var ifr=document.createElement('iframe');ifr.className='wl-frame';ifr.setAttribute('sandbox','allow-scripts allow-forms');
  ifr.setAttribute('title',o.title||'Running example');ifr.setAttribute('loading','eager');ifr.setAttribute('referrerpolicy','no-referrer');
  var booted=false,pending=null,timer=0,F;
  F={ifr:ifr,on:function(d){
      if(d.wl==='boot'){booted=true;if(pending){var p=pending;pending=null;send(p)}return}
      if(d.wl==='ran'){clearTimeout(timer);timer=0}
      o.on(d)}};
  function send(m){try{ifr.contentWindow.postMessage(m,'*')}catch(e){}}
  ifr.srcdoc=wlDoc();host.appendChild(ifr);WL_FRAMES.push(F);
  return {ifr:ifr,
    run:function(job){var m={wl:'run',job:job};clearTimeout(timer);
      /* if the frame never reports back (its process was frozen by a loop the guard missed), say so */
      timer=setTimeout(function(){o.on({wl:'timeout'})},job.browser==='react'?25000:6000);
      if(booted)send(m);else pending=m},
    go:function(req){send({wl:'go',req:req})},
    act:function(a){send({wl:'act',act:a})},
    kill:function(){clearTimeout(timer);ifr.remove()}}}
/* turn panel/booklet options into a frame job; resolves {job} or rejects with a message for the screen */
function wlPrepare(o,files){
  var hostFiles={};for(var hk in o.hosts||{})hostFiles[o.hosts[hk]]=hk;
  var names=Object.keys(files).filter(function(n){return !hostFiles[n]}),allNames=Object.keys(files),mode=o.mode||'js';
  var server=o.server===false?null:o.server||(mode==='server'?names.filter(function(n){return /(^|\/)(server|app|index)\.js$/.test(n)&&/require\(\s*['"](express|http)['"]\)|from\s+['"]express['"]/.test(files[n])})[0]||names.filter(function(n){return /\.js$/.test(n)})[0]:null)||
    (mode!=='server'&&mode!=='js'?names.filter(function(n){return /require\(\s*['"]express['"]\)|from\s+['"]express['"]/.test(files[n])}).sort(function(a,b){return /\.listen\(/.test(files[b])-/\.listen\(/.test(files[a])})[0]:null)||null;
  var serverSet=server?wlReach(files,server):{};
  /* o.hosts: {'api.example.com': 'weather-api.js'}: each file is another simulated server, reached by that host name */
  Object.keys(hostFiles).forEach(function(f){var r=wlReach(files,f);for(var k in r)serverSet[k]=1});
  var job={files:{},modules:{},server:server,express:o.express===4?4:5,latency:o.latency,guardMs:o.guardMs,seed:o.seed||null,bootstrapCss:WL_BOOTSTRAP_CSS,startPath:o.path||'/',bcryptUrls:['https://cdnjs.cloudflare.com/ajax/libs/bcryptjs/3.0.3/index.min.js','https://cdn.jsdelivr.net/npm/bcryptjs@3.0.3/umd/index.js'],port:o.port||3000,libs:o.libs||[],hosts:o.hosts||null,trace:!!o.trace};
  allNames.forEach(function(n){job.files[n]=files[n]});
  names=allNames;
  var compileList=[],browserEntry=null,html=null;
  if(mode==='react'){var cands=['src/main.jsx','src/index.jsx','main.jsx','index.jsx','src/index.js','src/main.js','client/src/main.jsx','client/src/index.jsx'];
    /* the entry: a known name first, else any (main|index).js(x) under src/ in a nested project (mern-client/src/index.js) */
    var isEntry=function(c){return files[c]!=null&&!serverSet[c]&&/createRoot|render\(/.test(files[c])};
    browserEntry=o.entry||cands.filter(isEntry)[0]||names.filter(function(n){return /(^|\/)(main|index)\.(jsx?|tsx?)$/.test(n)&&isEntry(n)}).sort(function(a,b){return (/(^|\/)src\//.test(b)-/(^|\/)src\//.test(a))||a.length-b.length})[0]||null;
    var app=o.app||names.filter(function(n){return /(^|\/)App\.(jsx|js)$/.test(n)})[0]||names.filter(function(n){return /\.jsx$/.test(n)})[0];
    var src=names.filter(function(n){return /\.(jsx?|tsx?)$/.test(n)&&!serverSet[n]}).map(function(n){return files[n]}).join('\n');
    job.autoLibs=[];WL_LIBS.forEach(function(L){if(L.test.test(src))job.autoLibs=job.autoLibs.concat(L.urls)});
    job.browser='react';job.entry=browserEntry;job.app=app;job.mount=o.mount;job.react=WL_CDN.react;
    var hf=o.html||names.filter(function(n){return /(^|\/)index\.html$/.test(n)&&!serverSet[n]})[0];
    /* the bundler's entry tag (Vite/Parcel: <script type="module" src="index.js">) points at code the panel runs itself:
       drop it; a src that names no project file stays, so a real 404 still shows */
    var hdir=hf&&hf.indexOf('/')>=0?hf.slice(0,hf.lastIndexOf('/')+1):'';
    html=hf&&files[hf]!=null?files[hf].replace(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>\s*<\/script>/gi,function(tag,src){
      if(/^https?:/i.test(src))return tag;var p=src.replace(/^\.\//,''),c=src[0]==='/'?[p.slice(1),hdir+p.slice(1),'src'+p,'client'+p]:[hdir+p,p];
      c=c.map(function(x){var out=[];x.split('/').forEach(function(seg){if(!seg||seg==='.')return;if(seg==='..')out.pop();else out.push(seg)});return out.join('/')});
      return c.some(function(x){return files[x]!=null&&/\.(jsx?|tsx?|mjs)$/.test(x)})?'':tag}):null;job.html=html}
  else if(mode==='dom'){job.browser='dom';
    var page=o.page||names.filter(function(n){return /\.html?$/.test(n)})[0];
    var hasStatic=server&&/express\.static\(/.test(files[server]||'');
    job.served=!!(server&&(o.served!==false)&&(hasStatic||o.startUrl));job.startUrl=o.startUrl||o.path||'/';
    job.html=page?files[page]:'';job.pageName=page||null;
    /* a page served by express.static('public') is reached through the server; otherwise the file is opened directly */
    /* <script type="module">: real module rules (see wlEsm); needs the parser, so Babel loads */
    if(names.some(function(n){return /\.html?$/.test(n)&&/<script\b[^>]*type\s*=\s*["']?module/i.test(files[n])}))job.esmNeeded=true;
  }
  else if(mode==='js'){job.browser='js';job.node=!!o.node;job.scripts=names.filter(function(n){return /\.(js|mjs|cjs)$/.test(n)}).map(function(n){return {name:n,code:files[n]}});
    /* rows: each row runs after the file, in the same scope; a declaration row runs bare so later rows see it */
    if(o.rows&&o.rows.length){var nm='rows.js',setup=job.scripts.length?job.scripts.pop():{name:nm,code:''};
      var gen=o.rows.map(function(r,i){r=String(typeof r==='object'?r.code:r);
        if(/^\s*(let|const|var|function|class)\b/.test(r))return r+'\n;__wlRow('+i+',undefined);';
        if(/^\s*(if|for|while|do|switch|try)\b/.test(r)||/;\s*\S/.test(r.replace(/(["'`]).*?\1/g,'')))return 'try{'+r+'\n;__wlRow('+i+',undefined)}catch(e){__wlRowErr('+i+',e)}';
        return 'try{__wlRow('+i+',('+r+'\n))}catch(e){__wlRowErr('+i+',e)}'}).join('\n');
      job.scripts.push({name:setup.name,code:setup.code+'\n'+gen})}}
  else if(mode==='server'){job.browser=null;job.startUrl=o.requests&&o.requests.length?null:(o.url||'/');job.request=null}
  /* modules: every .js/.jsx/.json file that is not a plain page script */
  names.forEach(function(n){if(!/\.(js|jsx|mjs|cjs|tsx)$/.test(n))return;
    if(mode==='js')return;if(mode==='dom'&&!serverSet[n])return;
    if(mode==='server'&&!serverSet[n]&&server)return;
    if(wlNeedsBabel(n,files[n]))compileList.push(n);else job.modules[n]=files[n]});
  if(!compileList.length&&!job.esmNeeded)return Promise.resolve(job);
  return wlBabel().then(function(B){var errs=[];if(job.esmNeeded)job.esm=wlEsm(B,files,serverSet);compileList.forEach(function(n){try{job.modules[n]=wlCompile(B,n,files[n])}catch(e){errs.push({file:n,msg:String(e.message||e)})}});
    if(errs.length){job.compileErrors=errs}return job},function(){var e=new Error('cdn');e.wlCdn=WL_CDN.babel;throw e})}
/* ES modules for dom mode. For every browser .js file and every inline <script type="module"> (keyed by its text):
   what it imports (specifier, names, line), what it exports, its export-* sources, and its code compiled to the
   frame's module wrapper. The frame links them like Chromium: a bare specifier, a missing file or a missing export
   stops the whole graph before anything runs; a syntax error is left to the browser itself (exact message). */
function wlEsm(B,files,serverSet){var out={files:{},inline:{}};
  function info(code,name){var r={imports:[],exports:[],stars:[]},ast;
    try{ast=B.transform(code,{ast:true,code:false,sourceType:'module',filename:name}).ast}catch(e){return {parseError:true}}
    (ast.program||ast).body.forEach(function(n){var line=n.loc&&n.loc.start.line;
      if(n.type==='ImportDeclaration')r.imports.push({spec:n.source.value,line:line,names:n.specifiers.map(function(s){return s.type==='ImportDefaultSpecifier'?'default':s.type==='ImportNamespaceSpecifier'?'*':(s.imported.name||s.imported.value)})});
      else if(n.type==='ExportAllDeclaration'){r.imports.push({spec:n.source.value,line:line,names:[]});if(n.exported)r.exports.push(n.exported.name);else r.stars.push(n.source.value)}
      else if(n.type==='ExportDefaultDeclaration')r.exports.push('default');
      else if(n.type==='ExportNamedDeclaration'){
        if(n.source)r.imports.push({spec:n.source.value,line:line,names:n.specifiers.map(function(s){return s.local?(s.local.name||s.local.value):'*'})});
        if(n.declaration){var d=n.declaration;if(d.id)r.exports.push(d.id.name);
          (d.declarations||[]).forEach(function(v){(function ids(p){if(!p)return;if(p.type==='Identifier')r.exports.push(p.name);else if(p.type==='ObjectPattern')p.properties.forEach(function(q){ids(q.value||q.argument)});else if(p.type==='ArrayPattern')p.elements.forEach(ids);else if(p.type==='AssignmentPattern')ids(p.left);else if(p.type==='RestElement')ids(p.argument)})(v.id)})}
        n.specifiers.forEach(function(s){r.exports.push(s.exported.name||s.exported.value)})}});
    try{r.code=B.transform(code,{filename:name,sourceType:'module',retainLines:true,compact:false,comments:false,plugins:['transform-modules-commonjs']}).code}catch(e){r.parseError=true}
    return r}
  Object.keys(files).forEach(function(n){if(serverSet[n])return;
    if(/\.(js|mjs)$/.test(n))out.files[n]=info(files[n],n);
    else if(/\.html?$/.test(n)){var d=new DOMParser().parseFromString(files[n],'text/html');
      [].forEach.call(d.querySelectorAll('script[type=module]:not([src])'),function(s){if(!out.inline[s.textContent])out.inline[s.textContent]=info(s.textContent,n)})}});
  return out}
