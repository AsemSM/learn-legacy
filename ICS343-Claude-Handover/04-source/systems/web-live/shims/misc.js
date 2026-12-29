/* web-live shims: require('cors'), require('morgan'), require('path'), require('body-parser'), require('dotenv').
   Small on purpose. The server's folder is the virtual path /app (so __dirname is '/app'). */
function WL_SHIM_misc(W){
  'use strict';
  /* cors(): adds the CORS headers. The simulated browser never blocks a request (page and server share one origin
     here), so these headers are shown in the Network list but change nothing. */
  function cors(o){o=o||{};var origin=o.origin==null||o.origin===true||o.origin==='*'?'*':o.origin;
    var mw=function(req,res,next){
      var org=origin==='*'?'*':(typeof origin==='string'?origin:(req.headers.origin||'*'));
      res.setHeader('Access-Control-Allow-Origin',org);if(org!=='*')res.setHeader('Vary','Origin');
      if(o.credentials)res.setHeader('Access-Control-Allow-Credentials','true');
      if(req.method==='OPTIONS'&&!o.preflightContinue){
        res.setHeader('Access-Control-Allow-Methods',[].concat(o.methods||'GET,HEAD,PUT,PATCH,POST,DELETE').join(','));
        var ah=o.allowedHeaders||req.headers['access-control-request-headers'];if(ah){res.setHeader('Access-Control-Allow-Headers',[].concat(ah).join(','));if(!o.allowedHeaders)res.setHeader('Vary','Access-Control-Request-Headers')}
        res.statusCode=o.optionsSuccessStatus||204;res.setHeader('Content-Length','0');res.end();return}
      next()};
    mw._wlMw='corsMiddleware';return mw}
  /* morgan(format): logs one line per request when the response finishes, like the real one (no colours) */
  var FMT={dev:':method :url :status :response-time ms - :res[content-length]',
    tiny:':method :url :status :res[content-length] - :response-time ms',
    short:':remote-addr :remote-user :method :url HTTP/:http-version :status :res[content-length] - :response-time ms',
    common:':remote-addr - :remote-user [:date[clf]] ":method :url HTTP/:http-version" :status :res[content-length]',
    combined:':remote-addr - :remote-user [:date[clf]] ":method :url HTTP/:http-version" :status :res[content-length] ":referrer" ":user-agent"'};
  function clf(d){var M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],p=function(n){return (n<10?'0':'')+n};
    return p(d.getUTCDate())+'/'+M[d.getUTCMonth()]+'/'+d.getUTCFullYear()+':'+p(d.getUTCHours())+':'+p(d.getUTCMinutes())+':'+p(d.getUTCSeconds())+' +0000'}
  function morgan(format,o){o=o||{};var at=W.where?W.where():null;/* its lines link to the app.use(morgan(...)) line */
    function log(l){if(W.console._logAt)W.console._logAt(at,[l]);else W.console.log(l)}
    var f=typeof format==='function'?null:(FMT[format]||format||FMT['default']||FMT.combined);
    var mw=function(req,res,next){var t0=(typeof performance!=='undefined'?performance.now():Date.now()),url=req.originalUrl||req.url;
      function line(){var ms=((typeof performance!=='undefined'?performance.now():Date.now())-t0).toFixed(3);
        if(typeof format==='function')return format({},req,res);
        return f.replace(/:([a-z-]+)(?:\[([^\]]+)\])?/g,function(_,t,a){switch(t){
          case 'method':return req.method;case 'url':return url;case 'status':return res.headersSent?String(res.statusCode):'-';
          case 'response-time':return res.headersSent?ms:'-';case 'res':var v=res.getHeader(a);return v==null?'-':String(v);
          case 'req':var r=req.headers[String(a).toLowerCase()];return r==null?'-':r;
          case 'remote-addr':return '::1';case 'remote-user':return '-';case 'http-version':return '1.1';case 'date':return clf(new Date());
          case 'referrer':return req.headers.referer||'-';case 'user-agent':return req.headers['user-agent']||'-';default:return '-'}})}
      if(o.immediate){var l0=line();if(l0!=null)(o.stream?o.stream.write(l0+'\n'):log(l0))}
      else res.on('finish',function(){if(o.skip&&o.skip(req,res))return;var l=line();if(l==null)return;if(o.stream)o.stream.write(l+'\n');else log(l)});
      next()};
    mw._wlMw='logger';return mw}
  /* path (posix) */
  function norm(p){var abs=p[0]==='/',out=[];p.split('/').forEach(function(s){if(!s||s==='.')return;if(s==='..')out.pop();else out.push(s)});return (abs?'/':'')+out.join('/')||(abs?'/':'.')}
  var path={sep:'/',delimiter:':',
    join:function(){return norm([].slice.call(arguments).filter(function(x){return x!==''}).join('/'))},
    resolve:function(){var p='/app';[].slice.call(arguments).forEach(function(a){a=String(a);p=a[0]==='/'?a:p+'/'+a});return norm(p)},
    dirname:function(p){p=String(p);var i=p.replace(/\/+$/,'').lastIndexOf('/');return i<=0?(i===0?'/':'.'):p.slice(0,i)},
    basename:function(p,ext){var b=String(p).replace(/\/+$/,'').split('/').pop();return ext&&b.slice(-ext.length)===ext?b.slice(0,-ext.length):b},
    extname:function(p){var b=String(p).split('/').pop(),i=b.lastIndexOf('.');return i>0?b.slice(i):''},
    normalize:function(p){return norm(String(p))},isAbsolute:function(p){return String(p)[0]==='/'}};
  path.posix=path;
  function ex(){return W.express||W.getExpress()}
  return {cors:cors,morgan:morgan,path:path,
    'body-parser':{json:function(o){return ex().json(o)},urlencoded:function(o){return ex().urlencoded(o)},text:function(o){return ex().text(o)}},
    dotenv:{config:function(){return {parsed:{}}}}};
}
