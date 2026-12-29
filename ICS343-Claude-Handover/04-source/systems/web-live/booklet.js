/* web-live: booklet(host, o), the exam booklet model: Screen, Sequence, Files and Code views of ONE app, on one
   surface. o.views picks a subset (default all four), e.g. ['screen','code'] or ['screen','seq'].
   Figure area 640 px or wider: screen beside code, files and sequence in a strip below; narrower: one view at a time. */
function wlBooklet(host,o){wlCss();o=Object.assign({mode:'react'},o||{});o.booklet=true;wlBare(host);
  var names=Object.keys(o.files||{}),files={};names.forEach(function(n){files[n]=String(o.files[n]).replace(/^\n/,'').replace(/\s+$/,'')});
  var hid=o.hidden||[],shownNames=names.filter(function(n){return hid.indexOf(n)<0});
  var cur=o.open&&files[o.open]!=null?o.open:(shownNames.filter(function(n){return /App\.jsx$/.test(n)})[0]||shownNames[0]);
  var usesDb=names.some(function(n){return /require\(\s*['"]mongoose['"]\)|from\s+['"]mongoose['"]/.test(files[n])});
  /* views: Screen, then Code (with the file tree beside it), Sequence, Database, Trace the data. Trace is always offered
     when the trace module is present (its empty state says what to do), unless o.views leaves it out. */
  var ALL=[['screen','Screen'],['code','Code'],['seq','Sequence'],['files','Files'],['db','Database'],['trace','Trace the data']],
    want=(o.views||['screen','seq','files','code'].concat(o.db?['db']:[]).concat(typeof wlTrace==='function'&&o.trace!==false?['trace']:[])).concat(o.trace&&!(o.views&&o.views.indexOf('trace')>=0)?['trace']:[]);
  var V=ALL.filter(function(v){return want.indexOf(v[0])>=0&&!(v[0]==='files'&&want.indexOf('code')>=0)}),view=V[0][0],pane=(V.filter(function(v){return v[0]!=='screen'})[0]||V[0])[0];
  var sec={
    screen:'<section class="wlb-v" data-v="screen" aria-label="Screen"><div class="wl-addr wl-ro"><span class="wl-host">localhost:'+(o.pagePort||5173)+'</span><span class="wl-path">'+esc(o.path||'/')+'</span>'+(o.title?'<span class="wlb-apptitle">'+esc(o.title)+'</span>':'')+'<span class="wl-sp"></span>'+(o.variants?'<label class="wl-vl"><span>'+esc(o.variantLabel||'Version')+'</span><select class="in wlb-var">'+o.variants.map(function(v,k){return '<option value="'+k+'">'+esc(v.label)+'</option>'}).join('')+'</select></label>':'')+'</div><p class="wl-status" hidden></p><div class="wl-scr"></div>'+(o.storage?'<div class="wl-vst"></div>':'')+'</section>',
    code:'<section class="wlb-v" data-v="code" aria-label="Code"><div class="wlb-cw">'+(want.indexOf('files')>=0?'<div class="wlb-files wlb-side"></div>':'')+'<div class="wlb-cm"><p class="wl-lbl wlb-file"></p><div class="wl-code"></div></div></div></section>',
    files:want.indexOf('code')>=0?'':'<section class="wlb-v" data-v="files" aria-label="Files"><p class="wl-lbl">Files</p><div class="wlb-files"></div></section>',
    seq:'<section class="wlb-v" data-v="seq" aria-label="Sequence diagram"><p class="wl-lbl">Sequence</p><div class="wlb-seq"></div></section>',
    trace:'<section class="wlb-v wlb-dbv wlb-trv" data-v="trace" aria-label="Trace the data"><div class="wlb-tr"></div></section>',
    db:'<section class="wlb-v wlb-dbv" data-v="db" aria-label="Database"><p class="wl-lbl">Database</p><div class="wl-db"></div></section>'};
  var hasScreen=want.indexOf('screen')>=0;
  host.innerHTML='<figure class="wlb wlb-tabbed'+(hasScreen?' wlb-hs':'')+(o.full?' wl-full':'')+'" data-views="'+V.map(function(v){return v[0]}).join(' ')+'">'+
    /* one tab list (one control kind). Wide: the screen stays on the left, the tabs switch the right pane; narrow: one view at a time */
    '<div class="wlb-grid">'+(hasScreen?sec.screen:'')+'<div class="wlb-pane">'+(V.length>1?'<div class="wlb-tabs" role="tablist" aria-label="Booklet views">'+V.map(function(v){return '<button type="button" role="tab" class="wlb-tab'+(v[0]==='screen'?' wlb-tab-screen':'')+'" data-v="'+v[0]+'">'+v[1]+'</button>'}).join('')+'</div>':'')+
      V.filter(function(v){return v[0]!=='screen'}).map(function(v){return sec[v[0]]}).join('')+'</div></div>'+
    '<p class="wl-vnote wlb-note" hidden></p><details class="wlb-more"><summary>Console and network <span class="wl-n"></span></summary>'+(o.variants?'':'<p class="wlb-rs"><button type="button" class="wlb-restart">Restart the app</button> <span class="wl-mut">fresh database, first screen</span></p>')+'<div class="wlb-cols"><div><p class="wl-lbl">Console and terminal</p><div class="wl-con" role="log"></div></div><div><p class="wl-lbl">Network</p><div class="wl-net"></div></div></div></details>'+
    (o.caption?'<figcaption class="wl-cap">'+o.caption+'</figcaption>':'')+'</figure>';
  var Q=function(s){return host.querySelector(s)},root=Q('.wlb');
  /* the app must run even when the screen is not one of the views: keep a hidden screen */
  var scr=Q('.wl-scr');if(!scr){scr=document.createElement('div');scr.className='wl-scr';scr.hidden=true;root.appendChild(scr)}
  var cv=Q('.wl-code')?wlCodeView(Q('.wl-code'),{name:cur,code:files[cur]}):{set:function(){},mark:function(){}};
  var tabs=[].slice.call(host.querySelectorAll('.wlb-tab'));
  function setView(v){view=v;if(v!=='screen')pane=v;root.setAttribute('data-view',v);root.setAttribute('data-pane',pane);
    tabs.forEach(function(t){var dv=t.getAttribute('data-v'),on=narrow()?dv===view:dv===pane;t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1})}
  tabs.forEach(function(t,k){t.onclick=function(){setView(t.getAttribute('data-v'))};
    t.onkeydown=function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;e.preventDefault();var vis=tabs.filter(function(x){return x.offsetParent!==null}),i=vis.indexOf(t),n=vis[(i+d+vis.length)%vis.length];n.focus();n.click()}});
  setView(view);if(typeof ResizeObserver!=='undefined')new ResizeObserver(function(){setView(view)}).observe(root);
  var trv=Q('.wlb-tr')?wlTrace(Q('.wlb-tr'),{files:function(){return files},open:function(f,l){openFile(f,l)}}):null;
  var dbv=Q('.wl-db')?wlDbView(Q('.wl-db')):null,stv=Q('.wl-vst')?wlStorageView(Q('.wl-vst')):null;
  var marks={};
  function openFile(n,line){if(files[n]==null)return;cur=n;cv.set(files[n],wlLang(n));var lf=Q('.wlb-file');if(lf)lf.textContent=n;cv.mark(line?[line]:marks[n]||null,!!line);drawTree();
    if(Q('.wlb-v[data-v=code]'))setView('code')}
  function drawTree(){var f=Q('.wlb-files');if(f)wlTreeInto(f,shownNames,cur,function(n){openFile(n)})}
  var lf=Q('.wlb-file');if(lf)lf.textContent=cur;drawTree();
  var seq=Q('.wlb-seq')?wlSeq(Q('.wlb-seq'),{db:usesDb,lanes:o.lanes,open:function(f,l){openFile(f,l)}}):{add:function(){},reset:function(){}};
  /* the newest request marks its lines: the fetch call in the page code, the route and the database call in the server code */
  function markReq(e){if(e.t==='req'&&e.kind!=='asset'){marks={};if(e.at)marks[e.at.file]=[e.at.line]}
    if((e.t==='route'||e.t==='db')&&e.at)(marks[e.at.file]=marks[e.at.file]||[]).push(e.at.line);
    cv.mark(marks[cur]||null,false)}
  var S=wlSession({screen:scr,console:Q('.wl-con'),network:Q('.wl-net'),status:Q('.wl-status')},Object.assign({},o,{maxScreen:o.maxScreen||520,minScreen:160}),{
    db:function(c){if(dbv)dbv.render(c)},storage:function(d){if(stv)stv.update(d)},
    ev:function(e){if(trv)trv.ev(e);if(e.t==='trace')return;seq.add(e);markReq(e);if(link&&(e.t==='req'||e.t==='route'||e.t==='db'))link.light({msg:seq.newest&&seq.newest(),lines:wlLineSet(marks[cur]||[]),file:cur})},reset:function(){if(trv)trv.reset();seq.reset();if(stv)stv.reset();marks={};cv.mark(null,false)},
    page:function(d){var p=Q('.wl-path');if(p&&d.url)p.textContent=d.url},
    drawn:function(){if(hv)hv.refresh()},
    counts:function(){var n=Q('.wlb-more .wl-n'),c=S.logs(),e=c.some(function(l){return l.level==='error'});n.textContent=c.length?'('+c.length+(e?', with errors':'')+')':''}});
  /* hover linking (hover.js): console lines and code lines light together; a file opens in the Code view only while
     that view is showing (hovering never switches views) */
  var hvPrev=null,hv=wlHover({root:root,cv:cv,con:Q('.wl-con'),S:S,screen:null,cur:function(){return cur},
    codeOk:function(){var cs=Q('.wlb-v[data-v=code]');return !!(cs&&cs.offsetParent)},
    open:function(f){if(files[f]==null||hid.indexOf(f)>=0)return false;hvPrev=cur;cur=f;cv.set(files[f],wlLang(f));var l3=Q('.wlb-file');if(l3)l3.textContent=f;return true},
    restore:function(){if(hvPrev&&files[hvPrev]!=null){cur=hvPrev;cv.set(files[cur],wlLang(cur));var l4=Q('.wlb-file');if(l4)l4.textContent=cur}hvPrev=null;cv.mark(marks[cur]||null,false)}});
  /* linked prose (link.js) */
  var prevFile=null,link=wlLink(host,{mark:function(f,spec){prevFile=cur;if(f&&f!==cur&&files[f]!=null){cur=f;cv.set(files[f],wlLang(f));var lf2=Q('.wlb-file');if(lf2)lf2.textContent=f}cv.mark(spec,true)},
    unmark:function(){if(prevFile&&prevFile!==cur)openFile(prevFile);else cv.mark(marks[cur]||null,false)},
    step:function(){},run:function(){S.run(files)},act:function(a){S.act(a)},msg:function(n,on){seq.hl(on?n:0)},file:function(f){openFile(f)}},o);
  /* variants (one select, like panels): other files, another start path, or server:false (nothing listens: fetch fails) */
  var vi=0,base=files;
  function cur0(){var v=o.variants&&o.variants[vi],f={};for(var k in base)f[k]=base[k];if(v&&v.files)for(var k2 in v.files)f[k2]=String(v.files[k2]).replace(/^\n/,'');
    return {files:f,extra:v?{server:v.server===false?false:o.server,path:v.path||o.path}:null,note:v&&v.note}}
  function runCur(){var c=cur0();files=c.files;if(Q('.wl-code')){cv.set(files[cur],wlLang(cur))}var p=Q('.wl-path');if(p)p.textContent=(c.extra&&c.extra.path)||o.path||'/';
    var nt=Q('.wlb-note');if(nt){nt.hidden=!c.note;nt.innerHTML=c.note||''}S.run(files,c.extra)}
  var vs=Q('.wlb-var');if(vs)vs.onchange=function(){vi=+vs.value;runCur()};
  /* Restart sits in the folded row and exists only while it is open (a closed <details> still lays out its content in new Chromium) */
  var more=Q('.wlb-more'),rsp=Q('.wlb-rs'),rsHTML=rsp?rsp.innerHTML:'';if(rsp)rsp.innerHTML='';
  if(more&&rsp)more.addEventListener('toggle',function(){rsp.innerHTML=more.open?rsHTML:'';var b=rsp.querySelector('.wlb-restart');if(b)b.onclick=runCur});
  runCur();
  wlLockable(root);if(wlPendingGuess(host))root._wlLock(true);
  /* for a page outside a slide (Practice booklet sets): mark(file, '9-12') shows those lines, msg(n) lights request n;
     a file may be given by its tail ('routes/jobs.js'). On a narrow booklet the right view is brought up. */
  function full(f){if(!f||files[f]!=null)return f;return Object.keys(files).filter(function(n){return n.slice(-f.length-1)==='/'+f})[0]||null}
  function narrow(){return root.clientWidth<760}
  return {session:S,open:openFile,view:setView,seq:seq,el:root,
    mark:function(f,spec){f=full(f);if(f&&f!==cur&&files[f]!=null){cur=f;cv.set(files[f],wlLang(f));var l2=Q('.wlb-file');if(l2)l2.textContent=f;drawTree()}cv.mark(spec,true);if(Q('.wlb-v[data-v=code]'))setView('code')},
    unmark:function(){cv.mark(marks[cur]||null,false)},
    msg:function(n,on){seq.hl(on?n:0);if(on&&Q('.wlb-v[data-v=seq]'))setView('seq')}}}
