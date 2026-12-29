/* web-live: wlTrace(el, o), the booklet's "Trace the data" view (booklet option trace:true; the frame side is
   shims/trace.js). It follows the value in the newest request through the stack, one row per layer:
   React props or state, the request URL, req.params / query / body (with the TYPE), a conversion such as Number(),
   the middleware that ran, the database query and its result, the response, and the state the page set afterwards.
   Each row's file:line opens that line in the booklet's code. o = {files(): current files, open(file, line)} */
function wlTrace(el,o){
  if(!document.getElementById('wl-trace-css')){var st=document.createElement('style');st.id='wl-trace-css';st.textContent=
    '.wl-tr{padding:4px 12px 10px;font:13px/1.4 var(--f-ui,system-ui,sans-serif)}'+
    '.wl-tr-h{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px;margin:0 0 6px}'+
    '.wl-tr-h b{font-weight:600;color:var(--ink)}.wl-tr-h code{font:500 12.5px var(--f-mono,monospace);color:var(--muted)}'+
    '.wl-tr-e{margin:2px 0 4px;color:var(--muted)}'+
    '.wl-tr ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:minmax(0,auto) minmax(0,1fr) auto auto;column-gap:12px}'+
    '.wl-tr li{display:contents}'+
    '.wl-tr li>*{padding:5px 0;border-top:1px solid var(--line);min-width:0}'+
    '.wl-tr li:first-child>*{border-top:0}'+
    '.wl-tr-l{color:var(--muted);white-space:nowrap}'+
    '.wl-tr-l b{color:var(--ink);font-weight:500}'+
    '.wl-tr-v{font:12.5px/1.4 var(--f-mono,monospace);color:var(--ink);overflow-wrap:anywhere}'+
    '.wl-tr-t{font:12px/1.4 var(--f-mono,monospace);color:var(--muted);white-space:nowrap;text-align:right}'+
    '.wl-tr-t.chg{color:var(--accent);font-weight:600}'+
    '.wl-tr-a{white-space:nowrap;text-align:right}'+
    '.wl-tr-a button{font:500 12px var(--f-mono,monospace);color:var(--accent);background:none;border:0;padding:2px 0;cursor:pointer;text-decoration:underline;text-decoration-color:color-mix(in srgb,var(--accent) 40%,transparent);text-underline-offset:3px}'+
    '.wl-tr-a button:hover{text-decoration-color:var(--accent)}'+
    '.wl-tr li.off>*{color:var(--muted)}'+
    '@container (max-width:520px){.wl-tr ol{grid-template-columns:minmax(0,1fr) auto}.wl-tr-l{grid-column:1/-1;padding-bottom:0!important}.wl-tr li>.wl-tr-v,.wl-tr li>.wl-tr-t,.wl-tr li>.wl-tr-a{border-top:0;padding-top:0}.wl-tr-a{grid-column:1/-1;text-align:left}}';
    document.head.appendChild(st)}
  var R={},ids=[],answered=null;
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function base(f){return String(f).split('/').pop()}
  function lines(f){var s=(o.files()||{})[f];return s==null?[]:String(s).replace(/^\n/,'').split('\n')}
  /* where a middleware is defined: function name( first, then const name = (not const name = require(...)) */
  function defOf(name){if(!name)return null;var fs=o.files()||{},res=[new RegExp('function\\s+'+name+'\\s*\\('),new RegExp('(const|let|var)\\s+'+name+'\\s*=\\s*(?!require\\()')];
    for(var k=0;k<res.length;k++)for(var f in fs){var L=lines(f);for(var i=0;i<L.length;i++)if(res[k].test(L[i]))return {file:f,line:i+1}}return null}
  /* a conversion in the route handler: Number(req.params.id), parseInt(req.query.n), ... from the route line on */
  function convOf(at,want){if(!at)return null;var L=lines(at.file),re=/\b(Number|parseInt|parseFloat|String|Boolean)\(\s*req\.(params|query|body)\.([A-Za-z_$][\w$]*)\s*(?:,\s*\d+\s*)?\)/;
    for(var i=at.line-1;i<L.length&&i<at.line+30;i++){if(i>at.line-1&&/^\s*(router|app)\.\w+\(/.test(L[i]))break;var m=re.exec(L[i]);if(m)return {fn:m[1],src:m[2],key:m[3],line:i+1,file:at.file,text:m[0]}}return null}
  function conv(fn,v){if(fn==='Number')return Number(v);if(fn==='parseInt')return parseInt(v,10);if(fn==='parseFloat')return parseFloat(v);if(fn==='Boolean')return Boolean(v);return String(v)}
  function show(v){if(typeof v==='number'&&isNaN(v))return 'NaN';var s=JSON.stringify(v);return s===undefined?String(v):s}
  function typeIn(text,want){if(want==null)return '';if(text.indexOf('"'+want+'"')>=0||text.indexOf("'"+want+"'")>=0)return 'string';
    if(/^-?\d+(\.\d+)?$/.test(want)&&new RegExp('(^|[^\\w."\'])'+want.replace('.','\\.')+'($|[^\\w."\'])').test(text))return 'number';return ''}
  function req(id){return R[id]||(R[id]={fns:[],db:[],sets:[]})}
  function ev(e){if(e.t==='req'&&e.kind!=='asset'){req(e.id).req=e;ids.push(e.id)}
    else if(e.t==='res'&&R[e.id]){R[e.id].res=e;if(!e.partial)answered=e.id}
    else if(e.t==='fail'&&R[e.id]){R[e.id].fail=e.why;answered=e.id}
    else if(e.t==='db'&&e.rid!=null&&R[e.rid])R[e.rid].db.push({text:e.text,at:e.at,err:e.err?e.ret+': '+e.err:null});
    else if(e.t==='trace'){
      if(e.k==='client'&&R[e.id])R[e.id].client=e.hits;
      else if(e.k==='params'&&R[e.rid])R[e.rid].params=e;
      else if(e.k==='fn'&&R[e.rid])R[e.rid].fns.push(e);
      else if(e.k==='dbval'&&R[e.rid]){var d=R[e.rid].db,last=d[d.length-1];if(last&&!last.val){last.val=e.v;last.type=e.type}}
      else if(e.k==='set'&&answered!=null&&R[answered])R[answered].sets.push(e);
      else return}
    else return;
    draw()}
  function row(label,v,type,at,o2){o2=o2||{};return '<li'+(o2.off?' class="off"':'')+'><span class="wl-tr-l">'+label+'</span><span class="wl-tr-v">'+esc(v)+'</span><span class="wl-tr-t'+(o2.chg?' chg':'')+'"'+(o2.chg?' title="The type changed here"':'')+'>'+esc(type||'')+'</span><span class="wl-tr-a">'+
    (at&&at.file?'<button type="button" data-f="'+esc(at.file)+'" data-l="'+at.line+'" title="Open '+esc(at.file)+' at line '+at.line+'">'+esc(base(at.file)+':'+at.line)+'</button>':'')+'</span></li>'}
  function draw(){var id=null;for(var i=ids.length-1;i>=0;i--){var x=R[ids[i]];if(x.params||x.client||i===0){id=ids[i];break}}
    /* the newest request the user's action made: one the server routed, else the newest */
    if(id==null){el.innerHTML='<div class="wl-tr"><p class="wl-tr-e">Use the app in the screen. The value in the request it sends is followed here, layer by layer, with its type.</p></div>';return}
    var X=R[id],q=X.req,rows=[],prev='',P=X.params||{},want=null;
    function add(label,v,type,at,o2){var chg=!!type&&!!prev&&type!==prev&&/^(string|number|boolean)$/.test(type)&&/^(string|number|boolean)$/.test(prev);rows.push(row(label,v,type,at,Object.assign({chg:chg},o2||{})));if(/^(string|number|boolean)$/.test(type||''))prev=type}
    /* the value to follow: the route parameter whose text the page also holds, else the first parameter */
    var pk=Object.keys(P.params||{}),hit=null;
    (X.client||[]).forEach(function(h){if(hit)return;pk.forEach(function(k){if(!hit&&P.params[k].v===JSON.stringify(h.want))hit={h:h,k:k}})});
    if(!hit&&X.client&&X.client.length&&!pk.length)hit={h:X.client[0],k:null};
    var key=hit?hit.k:pk[0]||null;want=hit?hit.h.want:key?JSON.parse(P.params[key].v):null;
    if(hit)add('<b>'+esc(hit.h.comp)+'</b> '+esc(hit.h.path),hit.h.v,hit.h.type,q.at);
    add('<b>Request</b> URL',q.method+' '+q.url,'string',q.at);
    if(key)add('<b>req.params.'+esc(key)+'</b>',P.params[key].v,P.params[key].type,P.at);
    [['query',P.query],['body',P.body]].forEach(function(b){var f=b[1]||{};Object.keys(f).forEach(function(k){if(want==null||f[k].v===JSON.stringify(want)||f[k].v===String(want))add('<b>req.'+b[0]+'.'+esc(k)+'</b>',f[k].v,f[k].type,P.at)})});
    /* the route's handlers: each one before the last is middleware; did it pass the request on? */
    var n=X.fns.length?X.fns[0].n:0,ranLast=X.fns.some(function(f){return f.i===f.n-1});
    X.fns.forEach(function(f){if(f.i>=f.n-1)return;var next=X.fns.some(function(g){return g.i>f.i});
      add('<b>'+esc(f.name||'middleware')+'</b>() ran',next?'called next()':X.res?'sent the response':'did not call next()','',defOf(f.name),{off:!next})});
    if(P.at&&(ranLast||!n)){var c=convOf(P.at,want);if(c&&(c.key===key||!key)){var raw=c.src==='params'&&P.params&&P.params[c.key]?JSON.parse(P.params[c.key].v):null;
      if(raw!=null){var cv=conv(c.fn,raw);add('<b>'+esc(c.text)+'</b>',show(cv),typeof cv,{file:c.file,line:c.line})}}}
    if(P.at&&n&&!ranLast)add('<b>Route handler</b>','did not run','',P.at,{off:true});
    X.db.forEach(function(d){add('<b>Database</b> query',d.text,typeIn(d.text,want==null?null:String(want)),d.at);
      if(d.err)add('<b>Database</b> error',d.err,'',d.at,{off:true});else if(d.val!=null)add('<b>Database</b> result',d.val,d.type,d.at)});
    if(X.res){var ct=String(X.res.ctype||'').split(';')[0];add('<b>Response</b> '+X.res.status,X.res.partial?'(still sending)':String(X.res.body==null?'':X.res.body).slice(0,160)||'(empty body)',/json/.test(ct)?'JSON text':ct||'',null)}
    else if(X.fail)add('<b>Response</b>','none: '+X.fail,'',null,{off:true});
    else add('<b>Response</b>','none yet: fetch is still waiting','',null,{off:true});
    X.sets.forEach(function(s){add('<b>'+esc(s.setter)+'</b>()',s.fn?'(an updater function)':s.v,s.type,s.at)});
    el.innerHTML='<div class="wl-tr"><p class="wl-tr-h"><b>Trace the data</b><code>'+esc(q.method+' '+q.url)+'</code></p><ol>'+rows.join('')+'</ol></div>'}
  el.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button[data-f]');if(b)o.open(b.getAttribute('data-f'),+b.getAttribute('data-l'))});
  draw();
  return {ev:ev,reset:function(){R={};ids=[];answered=null;draw()}}}
