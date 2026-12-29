/* web-live shim: require('express'). A small Express that runs on the simulated network (shims/http.js).
   Express 5 by default (what `npm install express` gives since 2025); W.expressVersion = 4 switches the few places
   where 4 and 5 differ (async errors, res.send(number), req.body after express.json() on a body-less request,
   query parsing, path syntax). Checked against the real packages: see README "Verified against real Node".
   W: runtime (emit, where, console, crash, files, listen). H: the http shim (WL_SHIM_http(W)). */
function WL_SHIM_express(W,H){
  'use strict';
  var V=W.expressVersion===4?4:5;
  var MIME={html:'text/html',htm:'text/html',css:'text/css',js:'text/javascript',mjs:'text/javascript',jsx:'text/javascript',json:'application/json',
    txt:'text/plain',text:'text/plain',svg:'image/svg+xml',png:'image/png',jpg:'image/jpeg',ico:'image/x-icon',xml:'application/xml',form:'application/x-www-form-urlencoded'};
  function escHtml(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')}
  /* the error page finalhandler sends; the head tag is split so the built page holds no literal head tag */
  function errPage(msg){return '<!DOCTYPE html>\n<html lang="en">\n<'+'head>\n<meta charset="utf-8">\n<title>Error</title>\n</'+'head>\n<body>\n<pre>'+msg+'</pre>\n</body>\n</html>\n'}
  function ctype(t){if(t.indexOf('/')>=0)return t;var m=MIME[t.replace(/^\./,'')]||'application/octet-stream';return m}
  function withCharset(t){return /^(text\/|application\/(json|javascript))/.test(t)&&!/charset/.test(t)?t+'; charset=utf-8':t}
  function decode(s){try{return decodeURIComponent(s.replace(/\+/g,' '))}catch(e){return s}}
  /* query strings: Express 5 uses node's querystring ("simple"), Express 4 uses qs ("extended": a[b]=1 nests) */
  function parseQS(q,extended){var o={};if(!q)return o;
    q.split('&').forEach(function(p){if(!p)return;var i=p.indexOf('='),k=decode(i<0?p:p.slice(0,i)),v=i<0?'':decode(p.slice(i+1));
      var m=extended&&/^([^\[\]]+)((?:\[[^\[\]]*\])+)$/.exec(k);
      if(m){var keys=[m[1]].concat(m[2].slice(1,-1).split('][')),cur=o;
        for(var j=0;j<keys.length;j++){var kk=keys[j],last=j===keys.length-1;
          if(kk===''){if(!Array.isArray(cur))break;if(last)cur.push(v);continue}
          if(last){cur[kk]=kk in cur?[].concat(cur[kk],v):v}else{if(typeof cur[kk]!=='object'||cur[kk]===null)cur[kk]=keys[j+1]===''?[]:{};cur=cur[kk]}}
        return}
      if(Object.prototype.hasOwnProperty.call(o,k))o[k]=[].concat(o[k],v);else o[k]=v});
    return o}
  /* path patterns: ':name' everywhere; Express 4 also ':name?' and '*'; Express 5 '*name' and '{...}' optional parts */
  function compile(path,end){
    if(path instanceof RegExp)return {re:path,keys:[]};
    if(Array.isArray(path)){var parts=path.map(function(p){return compile(p,end)});
      return {re:{exec:function(s){for(var i=0;i<parts.length;i++){var m=parts[i].re.exec(s);if(m){m.keys=parts[i].keys;return m}}return null}},keys:null}}
    var keys=[],src='',i=0,p=String(path);
    if(V===5&&/(^|[^\\])\*(?![A-Za-z_$])/.test(p)){var e=new TypeError('Missing parameter name at index '+p.indexOf('*')+': '+p+'; visit https://git.new/pathToRegexpError for info');throw e}
    while(i<p.length){var c=p[i];
      if(c===':'||(V===5&&c==='*')){var m2=/^[:*]([A-Za-z_$][\w$]*)(\?)?/.exec(p.slice(i));
        if(!m2){src+='\\'+c;i++;continue}
        keys.push(m2[1]);var opt=V===4&&m2[2],wild=c==='*';
        if(opt&&src.slice(-1)==='/'){src=src.slice(0,-1);src+='(?:/([^/]+?))?'}else src+=wild?'(.+)':(opt?'([^/]+?)?':'([^/]+?)');
        i+=m2[0].length;continue}
      if(V===5&&c==='{'){src+='(?:';i++;continue}
      if(V===5&&c==='}'){src+=')?';i++;continue}
      if(V===4&&c==='*'){keys.push(keys.length);src+='(.*)';i++;continue}
      src+=/[.+?^$()[\]|\\]/.test(c)?'\\'+c:c;i++}
    if(src.length>1&&src.slice(-1)==='/')src=src.slice(0,-1);
    var re=new RegExp('^'+(src==='/'&&!end?'':src)+(end?'/?$':'(?=/|$)'),'i');
    return {re:re,keys:keys}}
  function Layer(path,opts,fn,at){var c=compile(path,opts.end);this.path=path;this.re=c.re;this.keys=c.keys;this.fn=fn;this.end=opts.end;this.at=at;this.name=fn&&fn.name||'<anonymous>'}
  Layer.prototype.match=function(p){var m=this.re.exec(p);if(!m)return false;this.params={};var keys=this.keys||m.keys||[];
    for(var i=1;i<m.length;i++){var k=keys[i-1]==null?i-1:keys[i-1];if(m[i]!==undefined)this.params[k]=decode(m[i]);else if(V===4&&typeof k==='string')this.params[k]=undefined}
    this.matched=m[0];return true};
  function flat(a){var out=[];(function f(x){x.forEach(function(y){Array.isArray(y)?f(y):out.push(y)})})(a);return out}
  /* call one handler: errors thrown or (Express 5) promises rejected go to next(err); Express 4 leaves a rejected
     promise unhandled, which stops a Node 15+ process (W.crash) */
  function call(fn,args,next){var r;
    try{r=fn.apply(null,args)}catch(e){return next(e)}
    if(r&&typeof r.then==='function'){
      if(V===5)r.then(null,function(e){next(e||new Error('Rejected promise'))});
      else r.then(null,function(e){W.crash(e,'unhandledRejection')})}}
  function Route(path){this.path=path;this.stack=[];this.methods={}}
  Route.prototype.dispatch=function(req,res,done){var idx=0,st=this.stack,m=req.method==='HEAD'&&!this.methods.head?'get':req.method.toLowerCase();
    var self=this;
    (function next(err){if(err&&err==='route')return done();if(err&&err==='router')return done(err);
      var l=st[idx++];if(!l)return done(err);
      if(l.method&&l.method!==m&&l.method!=='_all')return next(err);
      if(err){if(l.fn.length===4)call(l.fn,[err,req,res,next],next);else next(err)}
      else{if(l.fn.length<4){if(W.onHandler)W.onHandler(req,l.fn,idx-1,st.length);call(l.fn,[req,res,next],next)}else next()}})()};
  ['get','post','put','patch','delete','options','head','all'].forEach(function(mt){
    Route.prototype[mt]=function(){var fns=flat([].slice.call(arguments)),self=this,at=W.where();
      fns.forEach(function(fn){if(typeof fn!=='function')throw new TypeError('Route.'+mt+'() requires a callback function but got a '+Object.prototype.toString.call(fn));
        var l=new Layer('/',{end:true},fn,at);l.method=mt==='all'?'_all':mt;self.stack.push(l)});
      this.methods[mt==='all'?'_all':mt]=true;return this}});
  Route.prototype.handles=function(m){m=m.toLowerCase();return this.methods._all||this.methods[m]||(m==='head'&&this.methods.get)};
  function makeRouter(opts){opts=opts||{};
    function router(req,res,next){router.handle(req,res,next)}
    router.stack=[];router.params={};router._merge=!!opts.mergeParams;
    router.use=function(){var a=flat([].slice.call(arguments)),path='/';if(typeof a[0]!=='function'){path=a.shift()}
      var at=W.where();
      if(!a.length)throw new TypeError(V===5?'argument handler is required':'Router.use() requires a middleware function');
      a.forEach(function(fn){if(typeof fn!=='function')throw new TypeError('Router.use() requires a middleware function but got a '+Object.prototype.toString.call(fn));
        router.stack.push(new Layer(path,{end:false},fn,at))});return router};
    router.route=function(path){var r=new Route(path),l=new Layer(path,{end:true},function(req,res,next){r.dispatch(req,res,next)},W.where());l.route=r;router.stack.push(l);return r};
    ['get','post','put','patch','delete','options','head','all'].forEach(function(mt){
      router[mt]=function(path){if(mt==='get'&&arguments.length===1&&router.set)return router.set(path);
        var r=router.route(path);r[mt].apply(r,[].slice.call(arguments,1));router.stack[router.stack.length-1].at=r.stack[0]&&r.stack[0].at;return router}});
    router.param=function(name,fn){(router.params[name]=router.params[name]||[]).push(fn);return router};
    router.handle=function(req,res,out){var idx=0,stack=router.stack,removed='',parentParams=req.params,parentBase=req.baseUrl||'',parentUrl=req.url;
      function restore(){req.baseUrl=parentBase;req.url=parentUrl;req.params=parentParams}
      function next(err){if(err==='route')err=null;if(err==='router'){restore();return out()}
        req.baseUrl=parentBase;req.url=parentUrl;req.params=parentParams;
        var path=(req.url.split('?')[0])||'/',layer,match=false;
        while(idx<stack.length){layer=stack[idx++];
          try{match=layer.match(path)}catch(e){err=err||e;match=false}
          if(!match)continue;
          if(layer.route){if(err){match=false;continue}if(!layer.route.handles(req.method)){match=false;continue}}
          break}
        if(!match){restore();return out(err)}
        var params={};if(router._merge&&parentParams)for(var k in parentParams)params[k]=parentParams[k];for(var k2 in layer.params)params[k2]=layer.params[k2];
        req.params=params;
        if(layer.route){
          W.emit({t:'route',rid:req._wlId,method:req.method,path:(req.baseUrl&&layer.route.path==='/'?req.baseUrl:(req.baseUrl||'')+(typeof layer.route.path==='string'?layer.route.path:String(layer.route.path))),at:layer.at});if(W.onRoute)W.onRoute(req,layer.at);
          var names=Object.keys(layer.params).filter(function(n){return router.params[n]}),pi=0;
          (function pnext(e){if(e)return next(e);var n=names[pi++];if(n==null)return layer.fn(req,res,next);
            var fns=router.params[n].slice(),fi=0;(function fnext(e2){if(e2)return next(e2);var f=fns[fi++];if(!f)return pnext();call(f,[req,res,fnext,req.params[n],n],fnext)})()})();
          return}
        /* a use() layer: strip the matched prefix */
        var m=layer.matched;if(m&&m!=='/'&&layer.path!=='/'){req.baseUrl=parentBase+m;req.url=parentUrl.slice(m.length)||'/';if(req.url[0]!=='/')req.url='/'+req.url}
        if(layer.fn._wlMw)W.emit({t:'mw',rid:req._wlId,name:layer.fn._wlMw,at:layer.at});
        else if(!layer.fn.handle)W.emit({t:'mw',rid:req._wlId,name:layer.name,at:layer.at});
        if(err){if(layer.fn.length===4)call(layer.fn,[err,req,res,next],next);else next(err)}
        else if(layer.fn.length<4)call(layer.fn,[req,res,next],next);else next()}
      next()};
    return router}
  /* the request and response helpers Express adds */
  function enhance(app,req,res){
    var q=req.url.indexOf('?');req.originalUrl=req.originalUrl||req.url;req.app=app;res.app=app;req.res=res;res.req=req;
    Object.defineProperty(req,'path',{configurable:true,get:function(){return (req.url.split('?')[0])||'/'}});
    req.query=parseQS(q<0?'':req.url.slice(q+1),V===4);
    req.hostname='localhost';req.ip='::1';req.protocol='http';req.secure=false;req.xhr=false;
    req.get=req.header=function(n){n=String(n).toLowerCase();if(n==='referer'||n==='referrer')return req.headers.referer||req.headers.referrer;return req.headers[n]};
    req.is=function(t){var c=(req.headers['content-type']||'').split(';')[0].trim();if(!c||req._raw==null||req._raw==='')return null;t=ctype(t);
      if(t==='application/x-www-form-urlencoded'||t===c)return t.split('/')[1]==='x-www-form-urlencoded'?'urlencoded':t.split('/')[1];
      if(/\*/.test(t)&&c.indexOf(t.split('/')[0])===0)return c;return false};
    if(V===4)req.params=req.params||{};
    res.status=function(c){if(V===5&&(!Number.isInteger(c)||c<100||c>999))throw new RangeError('Invalid status code: '+JSON.stringify(c)+'. Status code must be an integer.');res.statusCode=c;return res};
    res.set=res.header=function(f,v){if(typeof f==='object'){for(var k in f)res.set(k,f[k]);return res}
      v=Array.isArray(v)?v.map(String):String(v);
      if(String(f).toLowerCase()==='content-type'){if(Array.isArray(v))throw new TypeError('Content-Type cannot be set to an Array');v=withCharset(ctype(v))}
      res.setHeader(f,v);return res};
    res.get=function(f){return res.getHeader(f)};
    res.append=function(f,v){var p=res.getHeader(f);res.setHeader(f,p?[].concat(p,v):v);return res};
    res.type=res.contentType=function(t){return res.set('Content-Type',t)};
    res.location=function(u){return res.set('Location',u)};
    res.send=function(body){var a=arguments;
      if(V===4&&a.length===2){if(typeof a[0]!=='number'&&typeof a[1]==='number'){res.statusCode=a[1]}else{res.statusCode=a[0];body=a[1]}}
      if(V===4&&typeof body==='number'&&a.length===1){if(!res.get('Content-Type'))res.type('txt');W.console.error('express deprecated res.send(status): Use res.sendStatus(status) instead');res.statusCode=body;body=H.CODES[body]||String(body)}
      var t=typeof body;
      if(t==='string'){if(!res.get('Content-Type'))res.type('html')}
      else if(t==='boolean'||t==='number'||t==='object'){if(body===null)body='';else if(body&&body._isBuffer){if(!res.get('Content-Type'))res.type('bin');body=body.s}else return res.json(body)}
      if(body!==undefined)res.set('Content-Length',String(H.byteLen(String(body))));
      if(res.statusCode===204||res.statusCode===304){res.removeHeader('Content-Type');res.removeHeader('Content-Length');body=''}
      if(res.statusCode===205){res.setHeader('Content-Length','0');body=''}
      if(req.method==='HEAD'){res.end();return res}
      res.end(body===undefined?undefined:String(body));return res};
    res.json=function(obj){var a=arguments;if(V===4&&a.length===2){if(typeof a[1]==='number'){res.statusCode=a[1]}else{res.statusCode=a[0];obj=a[1]}}
      var sp=app.get('json spaces'),body=JSON.stringify(obj,app.get('json replacer'),sp);
      if(!res.get('Content-Type'))res.set('Content-Type','application/json');return res.send(body===undefined?'':body)};
    res.sendStatus=function(c){var b=H.CODES[c]||String(c);res.statusCode=c;res.type('txt');return res.send(b)};
    res.redirect=function(a,b){var st=302,url=a;if(b!==undefined){if(typeof a==='number'){st=a;url=b}else{url=a;st=b}}
      res.location(url);res.statusCode=st;var acc=String(req.headers.accept||'*/*');
      if(/html/.test(acc)&&!/^\*\/\*/.test(acc)){res.set('Content-Type','text/html');res.end('<p>'+H.CODES[st]+'. Redirecting to '+escHtml(url)+'</p>')}
      else{res.set('Content-Type','text/plain');res.end(H.CODES[st]+'. Redirecting to '+url)}return res};
    res.cookie=function(n,v,o){o=o||{};var s=n+'='+encodeURIComponent(typeof v==='object'?'j:'+JSON.stringify(v):String(v))+'; Path='+(o.path||'/');
      if(o.maxAge!=null)s+='; Max-Age='+Math.floor(o.maxAge/1000);if(o.httpOnly)s+='; HttpOnly';if(o.secure)s+='; Secure';if(o.sameSite)s+='; SameSite='+o.sameSite;res.append('Set-Cookie',s);return res};
    res.clearCookie=function(n,o){return res.cookie(n,'',Object.assign({},o||{},{maxAge:0}))};
    res.sendFile=function(p,o,cb){if(typeof o==='function'){cb=o}var f=W.readFile(p);
      if(f==null){var e=new Error("ENOENT: no such file or directory, stat '"+p+"'");e.code='ENOENT';e.status=e.statusCode=404;if(cb)return cb(e);return req.next(e)}
      if(!res.get('Content-Type'))res.type(String(p).split('.').pop());res.send(f);if(cb)cb()};
    res.render=function(v){var e=new Error('No default engine was specified and no extension was provided.');throw e};
    res.format=function(o){var k=Object.keys(o).filter(function(x){return x!=='default'})[0];if(k){res.type(k);o[k](req,res,req.next)}else if(o.default)o.default(req,res,req.next)};
  }
  /* finalhandler: what Express does when nothing answered (404) or an error was never handled */
  function finalhandler(req,res,err){
    if(err){var st=err.status||err.statusCode;if(!(st>=400&&st<600))st=500;
      W.console.error(W.stack?W.stack(err):(err&&err.stack?err.stack:String(err)));
      if(res.headersSent){W.emit({t:'note',rid:req._wlId,text:'error after the response was sent'});return}
      var msg=escHtml(W.stack?W.stack(err):(err&&err.stack?String(err.stack):String(err))).replace(/\n/g,'<br>').replace(/  /g,' &nbsp;');
      res.statusCode=st;res.statusMessage='';
      for(var k in res.getHeaders())res.removeHeader(k);
      res.setHeader('Content-Security-Policy',"default-src 'none'");res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Content-Type','text/html; charset=utf-8');
      res.end(errPage(msg));return}
    if(res.headersSent)return;
    res.statusCode=404;res.setHeader('Content-Security-Policy',"default-src 'none'");res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Content-Type','text/html; charset=utf-8');
    res.end(errPage('Cannot '+escHtml(req.method)+' '+escHtml(encodeURI(req.originalUrl.split('?')[0]))))}
  function express(){
    var router=makeRouter(),settings={'x-powered-by':true,'json spaces':undefined,env:'development'};
    var app=function(req,res,next){app.handle(req,res,next)};
    app.locals={settings:settings};app.mountpath='/';app.settings=settings;app._router=router;app.router=router;
    app.handle=function(req,res,out){var fin=out||function(err){finalhandler(req,res,err)};
      if(!req.app){enhance(app,req,res);if(settings['x-powered-by'])res.setHeader('X-Powered-By','Express')}
      req.next=fin;router.handle(req,res,fin)};
    app.set=function(k,v){if(arguments.length===1)return settings[k];settings[k]=v;return app};
    app.get=function(p){if(arguments.length===1&&typeof p==='string')return settings[p];router.get.apply(null,arguments);return app};
    app.enable=function(k){settings[k]=true;return app};app.disable=function(k){settings[k]=false;return app};
    app.enabled=function(k){return !!settings[k]};app.disabled=function(k){return !settings[k]};
    ['post','put','patch','delete','options','head','all','param'].forEach(function(m){app[m]=function(){router[m].apply(null,arguments);return app}});
    app.route=function(p){return router.route(p)};
    app.use=function(){var a=[].slice.call(arguments);
      /* an app mounted inside an app: let it run its own stack */
      router.use.apply(null,a);return app};
    app.listen=function(){var s=H.module.createServer(app);return s.listen.apply(s,arguments)};
    app.engine=function(){return app};
    return app}
  /* body parsers */
  function typeOf(req){return (req.headers['content-type']||'').split(';')[0].trim().toLowerCase()}
  function hasBody(req){return req._raw!=null&&(req.headers['transfer-encoding']!==undefined||(req.headers['content-length']!==undefined&&req.headers['content-length']!=='0'))}
  function parser(name,want,parse){return function(opts){opts=opts||{};var wanted=opts.type||want;
    var mw=function(req,res,next){
      if(req._body){return next()}
      if(V===4)req.body=req.body||{};
      if(!hasBody(req))return next();
      var t=typeOf(req);if(typeof wanted==='function'?!wanted(req):(t!==wanted&&!(wanted.slice(-2)==='/*'&&t.indexOf(wanted.slice(0,-1))===0)&&wanted!=='*/*'))return next();
      req._body=true;
      setTimeout(function(){var raw=req._raw||'';
        try{req.body=parse(raw,opts)}catch(e){var err=e;err.status=err.statusCode=400;err.expose=true;err.type='entity.parse.failed';err.body=raw;return next(err)}
        next()},0)};
    mw._wlMw=name;return mw}}
  express.json=parser('jsonParser','application/json',function(raw,o){
    if(raw==='')return {};
    if(o.strict!==false){var f=raw.replace(/^[\s﻿]+/,'')[0];if(f!=='{'&&f!=='['){var tok=f||'';
      /* body-parser's strict mode reports the first character as an unexpected token */
      throw new SyntaxError('Unexpected token \''+tok+'\', "'+raw.slice(0,8)+(raw.length>8?'"... is not valid JSON':'" is not valid JSON'))}}
    return JSON.parse(raw,o.reviver)});
  express.urlencoded=parser('urlencodedParser','application/x-www-form-urlencoded',function(raw,o){var ext=o.extended!=null?o.extended:V===4;
    if(V===4&&o.extended==null)W.console.error('body-parser deprecated undefined extended: provide extended option');
    var r=parseQS(raw,ext);return V===5?r:Object.assign(Object.create(V===4&&!ext?null:Object.prototype),r)});
  express.text=parser('textParser','text/plain',function(raw){return raw});
  express.raw=parser('rawParser','application/octet-stream',function(raw){return {_isBuffer:true,s:raw,toString:function(){return raw}}});
  /* root: 'public' (relative to the server's folder) or an absolute path such as path.join(__dirname, 'public'); every file type is served */
  express.static=function(root,opts){root=String(root||'').replace(/^\.\//,'').replace(/\/+$/,'');
    var mw=function(req,res,next){if(req.method!=='GET'&&req.method!=='HEAD')return next();
      var p=decode(req.path);if(p.slice(-1)==='/')p+='index.html';
      var f=W.readFile((root?root+'/':'')+p.replace(/^\/+/,''));if(f==null)return next();
      res.statusCode=200;res.set('Content-Type',p.split('.').pop());if(req.method==='HEAD')return res.end();res.end(f)};
    mw._wlMw='serveStatic';return mw};
  express.Router=function(o){return makeRouter(o)};
  express.request={};express.response={};
  return express;
}
