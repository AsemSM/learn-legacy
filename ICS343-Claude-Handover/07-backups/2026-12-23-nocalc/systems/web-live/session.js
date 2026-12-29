/* web-live: one run of an example (shared by panel and booklet): the frame, the console list, the network list
   and the event stream. els = {screen, console, network, status, addr}; o = panel/booklet options. */
/* a value as devtools colours it: numbers and NaN blue, strings in the string colour, null/undefined/true/false muted */
function wlConsoleTokens(t){return wlTokJS(t,false).map(function(k){var c=k[0],x=k[1];if(/^(NaN|Infinity|-?Infinity)$/.test(x))c='tk-n';else if(c==='tk-k'&&/^(null|undefined|true|false)$/.test(x))c='wl-ck';else if(c==='tk-k'||c==='tk-m'||c==='tk-t')c='';
  return c?'<span class="'+c+'">'+esc(x)+'</span>':esc(x)}).join('')}
/* hover linking: a log's source as one key "file:line" (null when unknown, e.g. a library's own warning) */
function wlSrcKey(at){return at&&at.file&&/^\d+$/.test(String(at.line))?at.file+':'+at.line:null}
function wlSession(els,o,cb){
  var shown=0,netShown=0,old=null,target=-1,fr=null,logs=[],net={},netOrder=[],evs=[],ran=false,runId=0,cbs=cb||{};
  function fmtBytes(s){var n=s==null?0:unescape(encodeURIComponent(String(s))).length;return n<1024?n+' B':(n/1024).toFixed(1)+' kB'}
  function clip(s,n){s=String(s==null?'':s);return s.length>n?s.slice(0,n-1)+'…':s}
  function realmTag(r){return (o.mode==='react'||o.mode==='dom'||o.booklet)&&(o._hasServer)?'<span class="wl-rl wl-rl-'+r+'">'+(r==='server'?'terminal':'browser')+'</span>':''}
  function drawConsole(){if(!els.console)return;
    var vi=-1;var h=logs.length?logs.map(function(l,ix){var cls=l.level==='error'?' wl-err':l.level==='warn'?' wl-warn':l.level==='info'?' wl-info':'';
      if(l.level!=='info'){vi++;if(target>=0)cls+=vi===target?' wl-target':' wl-dim'}
      var mk=l.level==='error'?'✕':l.level==='warn'?'!':'›';
      /* new rows come in one after another (35 ms apart), old rows stay still */
      var anim=ix>=shown?' wl-in" style="animation-delay:'+Math.min(ix-shown,8)*35+'ms':'';
      var k=wlSrcKey(l.src||l.at);
      return '<div class="wl-cl'+cls+anim+'"'+(k?' data-wls="'+esc(k)+'" tabindex="0"':'')+'><span class="wl-mk" aria-hidden="true">'+mk+'</span>'+realmTag(l.realm)+'<pre data-lang="plain">'+(l.parts?l.parts.map(function(t,i){return l.segs[i]==='v'?wlConsoleTokens(t):esc(t)}).join(' '):esc(l.text))+'</pre>'+(l.at?'<span class="wl-at">'+esc(l.at.file+':'+l.at.line)+'</span>':'')+'</div>'}).join('')
      :(o.form==='inline'&&!ran?'':'<p class="wl-empty">'+(ran?'Nothing was logged.':'The console shows what the code logs.')+'</p>');
    els.console.innerHTML=h;if(cbs.drawn)cbs.drawn();shown=logs.length;els.console.scrollTop=els.console.scrollHeight;if(cbs.counts)cbs.counts()}
  function drawNet(){if(!els.network)return;
    els.network.innerHTML=netOrder.length?netOrder.map(function(id,ix){var r=net[id],st=r.res?'<b class="wl-st wl-st'+String(r.res.status)[0]+'">'+r.res.status+'</b> '+esc(r.res.statusText||'')+(r.res.partial?' <span class="wl-mut">still loading (the response never ended)</span>':''):r.fail?'<b class="wl-st wl-st5">(failed)</b> '+esc(r.fail):'<span class="wl-st">pending</span>';
      return '<details class="wl-nr'+(ix>=netShown?' wl-in':'')+'"'+(r.res&&wlSrcKey(r.res.src)?' data-wls="'+esc(wlSrcKey(r.res.src))+'"':'')+(r._open?' open':'')+'><summary><span class="wl-m">'+esc(r.req.method)+'</span> <span class="wl-u">'+esc(r.req.url)+'</span> '+st+
        (r.res?' <span class="wl-mut">'+esc(String(r.res.ctype||'').split(';')[0])+(r.res.body!=null?', '+fmtBytes(r.res.body):'')+'</span>':'')+'</summary>'+
        (r.req.sent?'<p class="wl-mut">Request headers</p><pre data-lang="plain">'+esc(r.req.sent.map(function(h){return h[0]+': '+h[1]}).join('\n'))+'</pre>':'')+
        (r.req.body!=null?'<p class="wl-mut">Request body'+(r.req.ctype?' ('+esc(r.req.ctype.split(';')[0])+')':'')+'</p><pre data-lang="plain">'+esc(clip(r.req.body,1200))+'</pre>':'')+
        (r.route?'<p class="wl-mut">Handled by '+esc(r.route)+'</p>':'')+
        (r.res?'<p class="wl-mut">Response body</p><pre data-lang="plain">'+esc(clip(r.res.body,2400))+'</pre>':'')+'</details>'}).join('')
      :'<p class="wl-empty">No requests yet.</p>';netShown=netOrder.length;if(cbs.counts)cbs.counts()}
  function on(d){
    if(d.wl==='log'){if(d.level==='clear'){logs=[];drawConsole();return}logs.push(d);logs.sort(function(a,b){return (a.n||0)-(b.n||0)});drawConsole();return}
    if(d.wl==='storage'){if(cbs.storage)cbs.storage(d);return}
    if(d.wl==='db'){if(cbs.db)cbs.db(d.colls);return}
    if(d.wl==='row'){if(cbs.row)cbs.row(d);return}
    if(d.wl==='ev'){var e=d.ev;evs.push(e);
      if(e.t==='req'&&e.kind!=='asset'||e.t==='req'&&o.showAssets){net[e.id]={req:e};netOrder.push(e.id)}
      else if(e.t==='res'&&net[e.id]){net[e.id].res=e}
      else if(e.t==='fail'&&net[e.id]){net[e.id].fail=e.why}
      else if(e.t==='route'&&net[e.rid]){net[e.rid].route=e.method+' '+e.path+(e.at?' ('+e.at.file+':'+e.at.line+')':'')}
      drawNet();if(cbs.ev)cbs.ev(e,evs);return}
    if(d.wl==='h'){if(fr){var mx=o.maxScreen||360;fr.ifr.style.height=Math.max(o.minScreen||60,Math.min(mx,d.h))+'px'}return}
    if(d.wl==='status'){setLoading(d.text);return}
    if(d.wl==='cdn'){setLoading('');if(els.status){els.status.hidden=false;els.status.innerHTML='Could not load '+esc(d.url.split('/').slice(-1)[0])+' from cdnjs.cloudflare.com, so this example cannot start. Check the connection and press Run again.'}return}
    if(d.wl==='page'){if(cbs.page)cbs.page(d);return}
    if(d.wl==='ran'){ran=true;drawConsole();if(cbs.ran)cbs.ran();return}
    if(d.wl==='timeout'){if(fr){fr.kill();fr=null}logs.push({level:'error',realm:'browser',text:'The example stopped answering (an endless loop?), so it was stopped. Press Run to start it again.',n:1e9});drawConsole();if(cbs.ran)cbs.ran();return}}
  /* a loading state that reads as one: spinner + line, and a page skeleton in the screen until the new frame draws */
  function setLoading(t){if(els.status){els.status.textContent=t||'';els.status.hidden=!t;els.status.classList.toggle('wl-loadline',!!t)}
    if(!els.screen)return;var sk=els.screen.querySelector('.wl-skel');
    if(t&&!sk&&!els.screen.querySelector('iframe:not(.wl-fresh)')){els.screen.insertAdjacentHTML('afterbegin','<div class="wl-skel" aria-hidden="true"><i></i><i></i><i></i><i></i></div>')}
    if(!t&&sk)sk.remove()}
  function run(files,extra){var my=++runId;target=-1;shown=0;netShown=0;logs=[];net={};netOrder=[];evs=[];ran=false;drawConsole();drawNet();if(cbs.reset)cbs.reset();
    /* the old screen stays until the new one has drawn, then fades out (no blank flash) */
    if(old){old.kill();old=null}if(fr){old=fr;old.ifr.classList.add('wl-old');fr=null}
    if(els.status){els.status.hidden=true;els.status.textContent=''}
    o._hasServer=Object.keys(files).some(function(n){return /require\(\s*['"](express|http)['"]\)|from\s+['"]express['"]/.test(files[n])});
    var needsCompile=Object.keys(files).some(function(n){return /\.(js|jsx)$/.test(n)&&wlNeedsBabel(n,files[n])});
    if(needsCompile&&!window.Babel)setLoading('Loading the JSX compiler…');
    return wlPrepare(extra?Object.assign({},o,extra):o,files).then(function(job){if(my!==runId)return;
      if(job.browser!=='react')setLoading('');else setLoading('Starting the app…');
      if(job.compileErrors){job.compileErrors.forEach(function(e){logs.push({level:'error',realm:'browser',text:e.msg.replace(/^\/?[^:]*: /,'SyntaxError: '),at:{file:e.file,line:(/\((\d+):\d+\)/.exec(e.msg)||[])[1]||'?'},n:0})});drawConsole()}
      var me=wlFrame(els.screen,{title:o.title||'Running example',on:function(d){if(fr!==me)return;
        if((d.wl==='ran'||d.wl==='h')&&me.ifr.classList.contains('wl-fresh')){if(d.wl==='ran'||!/Loading/.test((els.status&&els.status.textContent)||''))setLoading('');me.ifr.classList.remove('wl-fresh');var gone=old;old=null;if(gone)setTimeout(function(){gone.kill()},220)}on(d)}});
      fr=me;me.ifr.classList.add('wl-fresh');if(old&&old.ifr.offsetHeight)me.ifr.style.height=old.ifr.offsetHeight+'px';
      if(!old)fr.ifr.style.height=(o.minScreen||60)+'px';fr.run(job)},
      function(e){if(my!==runId)return;setLoading('');if(els.status){els.status.hidden=false;els.status.innerHTML='Could not load the JSX compiler from cdnjs.cloudflare.com, so this example cannot start. Check the connection and press Run again.'}
        logs.push({level:'error',realm:'browser',text:'Could not load @babel/standalone (needed for JSX).',n:0});drawConsole();if(cbs.ran)cbs.ran()})}
  return {target:function(i){target=i;drawConsole()},navSrc:function(){for(var i=netOrder.length-1;i>=0;i--){var r=net[netOrder[i]];if(r.req.kind==='nav')return r.res?wlSrcKey(r.res.src):null}return null},run:run,go:function(r){if(fr)fr.go(r)},logs:function(){return logs},net:function(){return netOrder.map(function(id){return net[id]})},events:function(){return evs},
    act:function(a){if(fr)fr.act(a)},
    kill:function(){if(fr){fr.kill();fr=null}},frame:function(){return fr}}}
