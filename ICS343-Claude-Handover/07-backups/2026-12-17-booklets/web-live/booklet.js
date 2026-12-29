/* web-live: booklet(host, o), the exam booklet model: Screen, Sequence, Files and Code views of ONE app, on one
   surface. o.views picks a subset (default all four), e.g. ['screen','code'] or ['screen','seq'].
   Figure area 640 px or wider: screen beside code, files and sequence in a strip below; narrower: one view at a time. */
function wlBooklet(host,o){wlCss();o=Object.assign({mode:'react'},o||{});o.booklet=true;wlBare(host);
  var names=Object.keys(o.files||{}),files={};names.forEach(function(n){files[n]=String(o.files[n]).replace(/^\n/,'').replace(/\s+$/,'')});
  var hid=o.hidden||[],shownNames=names.filter(function(n){return hid.indexOf(n)<0});
  var cur=o.open&&files[o.open]!=null?o.open:(shownNames.filter(function(n){return /App\.jsx$/.test(n)})[0]||shownNames[0]);
  var usesDb=names.some(function(n){return /require\(\s*['"]mongoose['"]\)|from\s+['"]mongoose['"]/.test(files[n])});
  var ALL=[['screen','Screen'],['seq','Sequence'],['files','Files'],['code','Code'],['db','Database']],want=o.views||['screen','seq','files','code'].concat(o.db?['db']:[]);
  var V=ALL.filter(function(v){return want.indexOf(v[0])>=0}),view=V[0][0];
  var sec={
    screen:'<section class="wlb-v" data-v="screen" aria-label="Screen"><div class="wl-addr wl-ro"><span class="wl-host">localhost:'+(o.pagePort||5173)+'</span><span class="wl-path">'+esc(o.path||'/')+'</span>'+(o.title?'<span class="wlb-apptitle">'+esc(o.title)+'</span>':'')+'<span class="wl-sp"></span>'+(o.variants?'<label class="wl-vl"><span>'+esc(o.variantLabel||'Version')+'</span><select class="in wlb-var">'+o.variants.map(function(v,k){return '<option value="'+k+'">'+esc(v.label)+'</option>'}).join('')+'</select></label>':'<button type="button" class="wlb-restart">Restart</button>')+'</div><p class="wl-status" hidden></p><div class="wl-scr"></div>'+(o.storage?'<div class="wl-vst"></div>':'')+'</section>',
    code:'<section class="wlb-v" data-v="code" aria-label="Code"><p class="wl-lbl wlb-file"></p><div class="wl-code"></div></section>',
    files:'<section class="wlb-v" data-v="files" aria-label="Files"><p class="wl-lbl">Files</p><div class="wlb-files"></div></section>',
    seq:'<section class="wlb-v" data-v="seq" aria-label="Sequence diagram"><p class="wl-lbl">Sequence</p><div class="wlb-seq"></div></section>',
    db:'<section class="wlb-v wlb-dbv" data-v="db" aria-label="Database"><p class="wl-lbl">Database</p><div class="wl-db"></div></section>'};
  var nGrid=V.filter(function(v){return v[0]!=='db'}).length;
  host.innerHTML='<figure class="wlb wlb-n'+nGrid+(o.full?' wl-full':'')+'" data-views="'+V.map(function(v){return v[0]}).join(' ')+'">'+
    /* narrow: one view at a time, picked with one select (a figure keeps to two control kinds) */
    (V.length>1?'<div class="wlb-tabs"><label class="wl-vl"><span>View</span><select class="in wlb-pick">'+V.map(function(v){return '<option value="'+v[0]+'">'+v[1]+'</option>'}).join('')+'</select></label></div>':'')+
    '<div class="wlb-grid">'+V.map(function(v){return sec[v[0]]}).join('')+'</div>'+
    '<p class="wl-vnote wlb-note" hidden></p><details class="wlb-more"><summary>Console and network <span class="wl-n"></span></summary><div class="wlb-cols"><div><p class="wl-lbl">Console and terminal</p><div class="wl-con" role="log"></div></div><div><p class="wl-lbl">Network</p><div class="wl-net"></div></div></div></details>'+
    (o.caption?'<figcaption class="wl-cap">'+o.caption+'</figcaption>':'')+'</figure>';
  var Q=function(s){return host.querySelector(s)},root=Q('.wlb');
  /* the app must run even when the screen is not one of the views: keep a hidden screen */
  var scr=Q('.wl-scr');if(!scr){scr=document.createElement('div');scr.className='wl-scr';scr.hidden=true;root.appendChild(scr)}
  var cv=Q('.wl-code')?wlCodeView(Q('.wl-code'),{name:cur,code:files[cur]}):{set:function(){},mark:function(){}};
  var pick=Q('.wlb-pick');
  function setView(v){view=v;root.setAttribute('data-view',v);if(pick)pick.value=v}
  setView(view);
  if(pick)pick.onchange=function(){setView(pick.value)};
  var dbv=Q('.wl-db')?wlDbView(Q('.wl-db')):null,stv=Q('.wl-vst')?wlStorageView(Q('.wl-vst')):null;
  var marks={};
  function openFile(n,line){if(files[n]==null)return;cur=n;cv.set(files[n],wlLang(n));var lf=Q('.wlb-file');if(lf)lf.textContent=n;cv.mark(line?[line]:marks[n]||null,!!line);drawTree();
    var tabs=Q('.wlb-tabs');if(tabs&&getComputedStyle(tabs).display!=='none'&&Q('.wlb-v[data-v=code]'))setView('code')}
  function drawTree(){var f=Q('.wlb-files');if(f)wlTreeInto(f,shownNames,cur,function(n){openFile(n)})}
  var lf=Q('.wlb-file');if(lf)lf.textContent=cur;drawTree();
  var seq=Q('.wlb-seq')?wlSeq(Q('.wlb-seq'),{db:usesDb,lanes:o.lanes,open:function(f,l){openFile(f,l)}}):{add:function(){},reset:function(){}};
  /* the newest request marks its lines: the fetch call in the page code, the route and the database call in the server code */
  function markReq(e){if(e.t==='req'&&e.kind!=='asset'){marks={};if(e.at)marks[e.at.file]=[e.at.line]}
    if((e.t==='route'||e.t==='db')&&e.at)(marks[e.at.file]=marks[e.at.file]||[]).push(e.at.line);
    cv.mark(marks[cur]||null,false)}
  var S=wlSession({screen:scr,console:Q('.wl-con'),network:Q('.wl-net'),status:Q('.wl-status')},Object.assign({},o,{maxScreen:o.maxScreen||300,minScreen:120}),{
    db:function(c){if(dbv)dbv.render(c)},storage:function(d){if(stv)stv.update(d)},
    ev:function(e){seq.add(e);markReq(e);if(link&&(e.t==='req'||e.t==='route'||e.t==='db'))link.light({msg:seq.newest&&seq.newest(),lines:wlLineSet(marks[cur]||[]),file:cur})},reset:function(){seq.reset();if(stv)stv.reset();marks={};cv.mark(null,false)},
    page:function(d){var p=Q('.wl-path');if(p&&d.url)p.textContent=d.url},
    counts:function(){var n=Q('.wlb-more .wl-n'),c=S.logs(),e=c.some(function(l){return l.level==='error'});n.textContent=c.length?'('+c.length+(e?', with errors':'')+')':''}});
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
  var rs=Q('.wlb-restart');if(rs)rs.onclick=runCur;
  runCur();
  return {session:S,open:openFile,view:setView,seq:seq,el:root}}
