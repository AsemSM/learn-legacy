/* web-live shim: require('http') and the simulated network core.
   Runs INSIDE the sandboxed frame (serialised with Function.prototype.toString by host.js), and in Node for
   _verify/compare.js. W is the runtime: W.listen(port, handler), W.emit(event), W.console (the terminal console).
   A request is {method, url, headers, body:string|null}; dispatch() calls the listening handler with Node-like
   req/res objects and resolves with {status, statusText, headers, body} when res.end() runs. */
function WL_SHIM_http(W){
  'use strict';
  var CODES={100:'Continue',200:'OK',201:'Created',202:'Accepted',204:'No Content',301:'Moved Permanently',302:'Found',
    303:'See Other',304:'Not Modified',307:'Temporary Redirect',308:'Permanent Redirect',400:'Bad Request',401:'Unauthorized',
    403:'Forbidden',404:'Not Found',405:'Method Not Allowed',409:'Conflict',413:'Payload Too Large',415:'Unsupported Media Type',
    418:"I'm a Teapot",422:'Unprocessable Entity',429:'Too Many Requests',500:'Internal Server Error',501:'Not Implemented',
    502:'Bad Gateway',503:'Service Unavailable'};
  function lower(h){var o={};for(var k in h||{})o[String(k).toLowerCase()]=String(h[k]);return o}
  function byteLen(s){var n=0;for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);n+=c<128?1:c<2048?2:(c>=0xD800&&c<0xDC00)?(i++,4):3}return n}
  /* one request through one handler; done(result) once */
  /* partial(result) runs when body chunks were written but end() has not come yet: like Node, the status, headers and
     those chunks already reach the browser, which shows them and keeps loading */
  function dispatch(handler,r,done,partial){
    var listeners={};
    var req={method:String(r.method||'GET').toUpperCase(),url:r.url||'/',headers:lower(r.headers),httpVersion:'1.1',
      socket:{remoteAddress:'::1'},connection:{remoteAddress:'::1'},_raw:r.body==null?null:String(r.body),_wlId:r.id,
      on:function(ev,fn){(listeners[ev]=listeners[ev]||[]).push(fn);
        /* body events fire on the next tick, like a stream */
        if(ev==='end'||ev==='data')setTimeout(function(){fire()},0);return req},
      once:function(ev,fn){return req.on(ev,fn)},resume:function(){},pipe:function(){}};
    var fired=false;
    function fire(){if(fired)return;fired=true;
      if(req._raw!=null&&req._raw!=='')(listeners.data||[]).forEach(function(f){f(req._raw)});
      (listeners.end||[]).forEach(function(f){f()})}
    if(req._raw!=null&&req.headers['content-length']==null)req.headers['content-length']=String(byteLen(req._raw));
    var hd={},names={},chunks=[],fin=[],t0=Date.now(),pt=0;
    var res={statusCode:200,statusMessage:'',headersSent:false,finished:false,writableEnded:false,req:req,locals:{},
      setHeader:function(k,v){if(res.headersSent){var m='Cannot set headers after they are sent to the client',e=new Error(m);e.code='ERR_HTTP_HEADERS_SENT';
          e.stack='Error [ERR_HTTP_HEADERS_SENT]: '+m+String(e.stack||'').replace(/^[^\n]*/,'');throw e}
        hd[String(k).toLowerCase()]=v;names[String(k).toLowerCase()]=k;return res},
      getHeader:function(k){return hd[String(k).toLowerCase()]},
      getHeaders:function(){var o={};for(var k in hd)o[k]=hd[k];return o},
      getHeaderNames:function(){return Object.keys(hd)},
      hasHeader:function(k){return String(k).toLowerCase() in hd},
      removeHeader:function(k){delete hd[String(k).toLowerCase()]},
      writeHead:function(code,msg,h){if(typeof msg==='object'){h=msg;msg=''}res.statusCode=code;if(msg)res.statusMessage=msg;
        for(var k in h||{})res.setHeader(k,h[k]);res.headersSent=true;return res},
      write:function(c){if(res.writableEnded)throw new Error('write after end');res.headersSent=true;if(c!=null)chunks.push(String(c));
        if(partial&&!pt)pt=setTimeout(function(){pt=0;if(res.writableEnded)return;var out={};for(var k in hd)out[k]=Array.isArray(hd[k])?hd[k].join(', '):String(hd[k]);
          partial({status:res.statusCode,statusText:res.statusMessage||CODES[res.statusCode]||'',headers:out,body:chunks.join(''),partial:true})},0);return true},
      end:function(c){if(res.writableEnded)return res;if(typeof c==='function')c=null;if(c!=null)chunks.push(String(c));
        if(!('content-length' in hd)&&!res.headersSent&&chunks.length)hd['content-length']=String(byteLen(chunks.join('')));
        res.headersSent=true;res.finished=res.writableEnded=true;
        var body=chunks.join(''),out={};for(var k in hd)out[k]=Array.isArray(hd[k])?hd[k].join(', '):String(hd[k]);
        if(!('content-length' in out)&&body)out['content-length']=String(byteLen(body));
        var result={status:res.statusCode,statusText:res.statusMessage||CODES[res.statusCode]||'',headers:out,body:body,ms:Date.now()-t0};
        /* the user line that sent the response (res.send / res.json / res.end), for hover linking */
        try{result.src=W.where?W.where():null}catch(e){}
        fin.forEach(function(f){try{f()}catch(e){W.console.error(e)}});
        done(result);return res},
      on:function(ev,fn){if(ev==='finish'||ev==='close')fin.push(fn);return res},
      once:function(ev,fn){return res.on(ev,fn)}};
    handler(req,res);
    return {req:req,res:res};
  }
  function createServer(opts,handler){if(typeof opts==='function'){handler=opts}
    var srv={listening:false,_h:handler,
      on:function(ev,fn){if(ev==='request')srv._h=fn;return srv},
      listen:function(port){var a=[].slice.call(arguments),cb=a.filter(function(x){return typeof x==='function'})[0];
        var p=typeof port==='number'||/^\d+$/.test(String(port))?+port:3000;
        W.listen(p,function(req,res){srv._h(req,res)});srv.listening=true;srv.port=p;
        if(cb)setTimeout(cb,0);return srv},
      close:function(cb){W.unlisten(srv.port);srv.listening=false;if(cb)setTimeout(cb,0);return srv},
      address:function(){return {port:srv.port,address:'::',family:'IPv6'}}};
    return srv}
  return {CODES:CODES,dispatch:dispatch,byteLen:byteLen,
    module:{createServer:createServer,STATUS_CODES:CODES,METHODS:['DELETE','GET','HEAD','OPTIONS','PATCH','POST','PUT']}};
}
