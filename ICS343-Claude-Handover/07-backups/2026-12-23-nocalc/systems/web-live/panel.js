/* web-live: panel(host, o), a live code panel. It takes the FORM the concept needs (README "Pick the smallest form"):
     inline    code, result under it, one compact block (default for js)
     rows      a few one-line expressions, each with its result or error beside it (js; o.rows)
     split     code and the running screen (default for dom and react)
     exchange  server code and the request/response it gives (default for server)
     sequence  requests and the sequence diagram they draw (server; the code folds away)
   One surface, quiet labels, controls only when an option asks for them. */
function wlFileList(host,names,cur,pick){
  if(names.length<=1){host.innerHTML=names.length?'<span class="wl-fname">'+esc(names[0])+'</span>':'';return}
  if(names.length<=3){host.innerHTML='<div class="wl-ftabs" role="tablist" aria-label="Files">'+names.map(function(n){return '<button type="button" role="tab" class="wl-ftab" aria-selected="'+(n===cur)+'" data-f="'+esc(n)+'">'+esc(n.split('/').pop())+'</button>'}).join('')+'</div>';
    [].forEach.call(host.querySelectorAll('[data-f]'),function(b){b.onclick=function(){pick(b.getAttribute('data-f'))}});return}
  wlTreeInto(host,names,cur,pick)}
/* a file tree (ARIA tree): folders as plain rows, files as tree items; arrows move, Enter or Space opens */
function wlTreeInto(host,names,cur,pick){var root={d:{},f:[]};
  names.forEach(function(n){var parts=n.split('/'),node=root;parts.slice(0,-1).forEach(function(p){node=node.d[p]=node.d[p]||{d:{},f:[]}});node.f.push(n)});
  function draw(node,depth){var h='';Object.keys(node.d).sort().forEach(function(k){h+='<li class="wl-dir" role="none" style="--d:'+depth+'">'+esc(k)+'/</li>'+draw(node.d[k],depth+1)});
    node.f.forEach(function(n){h+='<li role="treeitem" class="wl-tf" tabindex="'+(n===cur?0:-1)+'" aria-selected="'+(n===cur)+'" data-f="'+esc(n)+'" style="--d:'+depth+'">'+esc(n.split('/').pop())+'</li>'});return h}
  host.innerHTML='<ul class="wl-tree" role="tree" aria-label="Files">'+draw(root,0)+'</ul>';
  var items=[].slice.call(host.querySelectorAll('[role=treeitem]'));
  items.forEach(function(it,k){it.onclick=function(){pick(it.getAttribute('data-f'))};
    it.onkeydown=function(e){var j=e.key==='ArrowDown'?k+1:e.key==='ArrowUp'?k-1:e.key==='Home'?0:e.key==='End'?items.length-1:null;
      if(j!=null){e.preventDefault();j=Math.max(0,Math.min(items.length-1,j));items.forEach(function(x){x.tabIndex=-1});items[j].tabIndex=0;items[j].focus();return}
      if(e.key==='Enter'||e.key===' '){e.preventDefault();var f=it.getAttribute('data-f');pick(f);var again=host.querySelector('[data-f="'+f+'"]');if(again)again.focus()}}})}
function wlState(st){if(st==null)return '';if(typeof st==='string')return '<div class="wl-state">'+st+'</div>';
  return '<table class="wl-state"><tbody>'+Object.keys(st).map(function(k){var v=st[k];var s=typeof v==='string'?v:JSON.stringify(v);
    return '<tr><th scope="row">'+esc(k)+'</th><td><code>'+esc(s)+'</code></td></tr>'}).join('')+'</tbody></table>'}
/* the deck wraps a figure in a .panel card; a web-live figure is its own surface, so the card goes bare (like FIGK) */
function wlBare(host){var p=host.closest&&host.closest('.panel');if(p)p.classList.add('wl-bare')}
/* ---- the guess gate: while a slide has an unanswered guess row, its figures cannot produce the result ----
   Run, request and version selects, Restart, the address box, clicks inside the screen and linked-prose run/act spans
   are inert, with the hint "Guess first, or Just run it". File tabs and reading the code stay free. A guess (or Just run
   it) unlocks every figure on the slide; a revisit in the same visit stays unlocked (WL_GUESSED). */
var WL_GUESSED={};
function wlScope(host){return (host.closest&&(host.closest('.slide')||host.closest('#slide')))||document.body}
function wlPendingGuess(host){return !!wlScope(host).querySelector('.wl-guess.wl-guess-solo')}
function wlLockScope(sc,on){[].forEach.call(sc.querySelectorAll('.wl,.wlb'),function(r){if(r._wlLock)r._wlLock(on)})}
function wlLockable(root){var hint=null;
  root._wlLock=function(on){root.classList.toggle('wl-locked',!!on);
    [].forEach.call(root.querySelectorAll('select.wl-req,select.wl-var,select.wlb-var,.wl-run,.wl-reset,.wlb-restart,input.wl-url'),function(c){c.disabled=!!on});
    if(on&&!hint){hint=document.createElement('p');hint.className='wl-lockhint';hint.setAttribute('role','note');hint.textContent='Guess first, or Just run it.';root.insertBefore(hint,root.firstChild)}
    if(!on&&hint){hint.remove();hint=null}}}
function wlPanel(host,o){wlCss();o=o||{};wlBare(host);
  var mode=o.mode||'js',names=Object.keys(o.files||{}),base={},files={},vi=0,guessed=null;
  names.forEach(function(n){base[n]=String(o.files[n]).replace(/^\n/,'').replace(/\s+$/,'')});
  function variantFiles(k){var f={};names.forEach(function(n){f[n]=base[n]});var v=o.variants&&o.variants[k];if(v&&v.files)for(var n in v.files){f[n]=String(v.files[n]).replace(/^\n/,'').replace(/\s+$/,'');if(names.indexOf(n)<0)names.push(n)}return f}
  files=variantFiles(0);
  /* o.hidden: files that run but are not shown (e.g. the simulated other host of o.hosts) */
  var hid=o.hidden||[];function shown(){return names.filter(function(n){return hid.indexOf(n)<0})}
  var cur=o.open&&files[o.open]!=null?o.open:shown()[0];
  var form=o.form||(mode==='js'?(o.rows?'rows':'inline'):mode==='server'?'exchange':'split');
  var hasScreen=mode==='dom'||mode==='react'||mode==='server'&&form!=='sequence',hasServer=mode==='server'||!!o.hosts||names.some(function(n){return /require\(\s*['"](express|http)['"]\)/.test(base[n])});
  var codeFold=o.code==='fold'||(form==='sequence'&&o.code!==true),noCode=o.code===false||(form==='rows'&&!String(files[cur]||'').trim());
  var reqs=(o.requests||[]).map(function(r){if(typeof r==='string'){var m=/^(GET|POST|PUT|PATCH|DELETE)\s+(\S+)(?:\s+([\s\S]+))?$/i.exec(r.trim());return m?{method:m[1].toUpperCase(),url:m[2],body:m[3]||null,label:r}:{method:'GET',url:r,label:r}}
    var hl=r.headers?Object.keys(r.headers).map(function(k){var v=String(r.headers[k]);return ', '+k+': '+(v.length>18?v.slice(0,12)+'…':v)}).join(''):'';
    return Object.assign({label:(r.method||'GET')+' '+r.url+(r.body&&typeof r.body!=='string'?' '+JSON.stringify(r.body):r.body?' '+r.body:'')+hl},r)});
  var addr='';
  if(mode==='server'){addr=reqs.length?'<label class="wl-al"><span class="wl-sr">Request to send</span><select class="in wl-req">'+reqs.map(function(r,k){return '<option value="'+k+'">'+esc(r.label)+'</option>'}).join('')+'</select></label>'
      :'<label class="wl-al"><span class="wl-host">localhost:'+(o.port||3000)+'</span><input class="in wl-url" value="'+esc(o.url||'/')+'" aria-label="Path to request, then press Enter" spellcheck="false" enterkeyhint="go"></label>';
    addr='<div class="wl-addr">'+addr+'<span class="wl-pst" aria-live="polite"></span></div><p class="wl-hdrs" hidden></p>'}
  else if(mode==='react'&&names.some(function(n){return /['"]react-router(-dom)?['"]/.test(base[n])}))addr='<div class="wl-addr wl-ro"><span class="wl-host">localhost:'+(o.pagePort||5173)+'</span><span class="wl-path">'+esc(o.path||'/')+'</span><span class="wl-pst"></span></div>';
  else if(hasServer&&mode==='dom')addr='<div class="wl-addr wl-ro"><span class="wl-host">localhost:'+(o.port||3000)+'</span><span class="wl-path">/</span><span class="wl-pst" aria-live="polite"></span></div>';
  var g=o.guess,showRun=!!(o.editable||o.run);
  var head='<div class="wl-head"><div class="wl-files"></div>'+
      (o.variants?'<label class="wl-vl"><span>'+esc(o.variantLabel||'Version')+'</span><select class="in wl-var">'+o.variants.map(function(v,k){return '<option value="'+k+'">'+esc(v.label)+'</option>'}).join('')+'</select></label>':'')+
      (o.steps&&o.steps.length?'<span class="wl-steplink"></span>':'')+(showRun?'<span class="wl-runbox"><button type="button" class="wl-reset" hidden>Reset</button><button type="button" class="wl-run">Run</button></span>':'')+'</div>';
  var codeBlock=noCode?'':codeFold?'<details class="wl-fold"><summary>'+esc(cur||'Code')+'</summary><div class="wl-code"></div></details>':'<div class="wl-code"></div>';
  var guessBlock=g?'<div class="wl-guess"><p class="wl-gp">'+(g.prompt||'What will happen when this runs?')+'</p><div class="wl-gc">'+(g.choices||[]).map(function(c,k){return '<button type="button" data-g="'+k+'">'+c+'</button>'}).join('')+
        '</div><button type="button" class="wl-justrun" data-g="-1">Just run it</button></div>':'';
  var conLabel=hasServer&&mode!=='server'?'Console and terminal':hasServer?'Terminal':'Console';
  var out=guessBlock+'<p class="wl-yg" hidden></p>'+
    (hasScreen?'<section class="wl-sec wl-vscr" aria-label="Screen">'+addr+'<p class="wl-status" hidden></p><div class="wl-scr"></div></section>':'<p class="wl-status wl-status0" hidden></p><div class="wl-scr" hidden></div>')+
    (form==='rows'?'<section class="wl-sec wl-vrows" aria-label="Results"><table class="wl-rows"><tbody>'+o.rows.map(function(r,i){var c=String(typeof r==='object'?r.code:r);
      return '<tr data-i="'+i+'"><td class="wl-rc"><code data-lang="plain">'+wlLinesHTML(c,'js').join('<br>')+'</code></td><td class="wl-rr" aria-live="polite"><span class="wl-mut">…</span></td></tr>'}).join('')+'</tbody></table></section>':'')+
    (form==='sequence'?'<section class="wl-sec wl-vseq" aria-label="Sequence diagram">'+addr+'<div class="wl-seq"></div></section>':'')+
    '<section class="wl-sec wl-vcon"'+(form==='inline'?'':' hidden')+' aria-label="'+conLabel+'"><p class="wl-lbl">'+conLabel+'</p><div class="wl-con" role="log"></div></section>'+
    (o.storage?'<section class="wl-sec wl-vst" aria-label="Storage"></section>':'')+
    (o.db?'<section class="wl-sec wl-vdb" aria-label="Database"><div class="wl-db"></div></section>':'')+
    (hasServer?'<details class="wl-sec wl-vnet"><summary class="wl-lbl">Network <span class="wl-n"></span></summary><div class="wl-net"></div></details>':'')+
    '<p class="wl-vnote" hidden></p>';
  var body=form==='split'||form==='exchange'?'<div class="wl-grid"><div class="wl-gl">'+codeBlock+'</div><div class="wl-gr">'+out+'</div></div>':codeBlock+out;
  host.innerHTML='<figure class="wl wl-f-'+form+' wl-m-'+mode+(o.full?' wl-full':'')+'">'+head+body+
    (o.steps&&o.steps.length?'<div class="wl-steps"></div>':'')+(o.caption?'<figcaption class="wl-cap">'+o.caption+'</figcaption>':'')+'</figure>';
  var Q=function(s){return host.querySelector(s)};
  var root=Q('.wl'),codeHost=Q('.wl-code'),filesHost=Q('.wl-files'),runB=Q('.wl-run'),resetB=Q('.wl-reset'),guessEl=Q('.wl-guess'),yg=Q('.wl-yg'),conV=Q('.wl-vcon');
  if(!(o.steps&&o.steps.length)&&(o.name===false||((noCode||codeFold)&&!o.variants&&!showRun)))Q('.wl-head').hidden=true;
  var corner=(form==='inline'||form==='rows')&&shown().length===1&&!o.variants&&!showRun&&!(o.steps&&o.steps.length)&&o.name!==false;
  if(corner)Q('.wl-head').hidden=true;
  var cv=codeHost?wlCodeView(codeHost,{corner:corner?cur:null,name:cur,code:files[cur],editable:!!o.editable,onEdit:function(c){files[cur]=c;if(resetB)resetB.hidden=false},onRun:function(){doRun()}}):{set:function(){},mark:function(){}};
  var marked=null;function mark(spec,scroll){marked=spec;cv.mark(spec,scroll)}
  function openFile(n){cur=n;cv.set(files[n],wlLang(n));if(!codeFold&&!noCode)wlFileList(filesHost,shown(),cur,openFile);else filesHost.innerHTML=''}
  openFile(cur);
  var dbv=o.db?wlDbView(Q('.wl-db')):null,stv=o.storage?wlStorageView(Q('.wl-vst')):null;
  var seq=form==='sequence'?wlSeq(Q('.wl-seq'),{db:names.some(function(n){return /mongoose/.test(base[n])}),lanes:o.lanes}):null;
  function counts(){var c=S.logs();if(form!=='inline')conV.hidden=!c.length;else conV.hidden=false;var nn=Q('.wl-vnet .wl-n');if(nn){var k=S.net().length;nn.textContent=k?'('+k+')':''}}
  var S=wlSession({screen:Q('.wl-scr'),console:Q('.wl-con'),network:Q('.wl-net'),status:Q('.wl-status')},Object.assign({},o,{form:form,minScreen:o.minScreen||(mode==='server'?40:48)}),{counts:counts,drawn:function(){if(hv)hv.refresh()},
    ev:function(e){if(seq){seq.add(e);if(e.t==='req')link.light({msg:seq.newest()})}if(e.t==='req'&&e.kind==='nav'){var hh=Q('.wl-hdrs');if(hh){hh.hidden=!e.sent;hh.innerHTML=e.sent?'Headers sent: '+e.sent.map(function(h){var v=String(h[1]);return '<code title="'+esc(v)+'">'+esc(h[0])+': '+esc(v.length>40?v.slice(0,36)+'…':v)+'</code>'}).join(' '):''}var st=Q('.wl-pst'),p=Q('.wl-path');if(p)p.textContent=e.url;if(st)st.innerHTML='<span class="wl-mut">waiting for a response</span>'}},
    db:function(c){if(dbv)dbv.render(c)},storage:function(d){if(stv)stv.update(d)},
    reset:function(){if(seq)seq.reset();if(stv)stv.reset();var hh=Q('.wl-hdrs');if(hh)hh.hidden=true;if(dbv)dbv.render(null);[].forEach.call(host.querySelectorAll('.wl-rr'),function(td){td.innerHTML='<span class="wl-mut">…</span>';td.parentNode.classList.remove('wl-rerr')})},
    row:function(d){var tr=host.querySelector('.wl-rows tr[data-i="'+d.i+'"]');if(!tr)return;tr.classList.toggle('wl-rerr',!!d.err);tr.querySelector('.wl-rr').innerHTML='<span class="wl-arrow" aria-hidden="true">→</span> <code data-lang="plain">'+esc(d.text)+'</code>'},
    page:function(d){var p=Q('.wl-path'),st=Q('.wl-pst'),u=Q('.wl-url');
      if(p)p.textContent=d.url;if(u&&document.activeElement!==u)u.value=d.url;if(d.router)return;
      if(st)st.innerHTML=d.status?'<b class="wl-st wl-st'+String(d.status)[0]+'">'+d.status+'</b> '+esc(d.statusText||'')+(d.ctype?' <span class="wl-mut">'+esc(d.ctype.split(';')[0])+'</span>':'')+(d.partial?' <span class="wl-mut">still loading (the response never ended)</span>':''):'<b class="wl-st wl-st5">refused</b>'},
    ran:function(){if(runB){runB.disabled=false;runB.classList.remove('wl-busy')}if(mode==='server'&&reqs.length&&!S._sent){S._sent=1;S.go(reqs[+(Q('.wl-req')||{value:0}).value||0])}
      if(guessed!=null&&guessed>=0){yg.hidden=false;setTimeout(verdict,300)}}});
  /* hover linking (hover.js): a code line and the console lines, Network row and response it produced light together */
  var hvPrev=null,hv=wlHover({root:root,cv:cv,con:Q('.wl-con'),S:S,screen:form==='exchange'?Q('.wl-vscr'):null,cur:function(){return cur},
    codeOk:function(){var fd=Q('.wl-fold');return !!codeHost&&!(fd&&!fd.open)},
    open:function(f){if(files[f]==null||hid.indexOf(f)>=0)return false;hvPrev=cur;openFile(f);return true},
    restore:function(){if(hvPrev&&files[hvPrev]!=null)openFile(hvPrev);hvPrev=null;cv.mark(marked,false)}});
  /* guess, then run: the outcome is plain. The guess names a target (g.line: the n-th console line, default the first;
     g.row: a row of the rows form; or g.answer: the index of the right choice when the result is not a console line).
     That line is highlighted, the others dimmed, and one sentence under the guess says right or not quite, and what it printed. */
  function wlPlain(h){var d=document.createElement('div');d.innerHTML=h;return d.textContent}
  function verdict(){var norm=function(x){return String(x).replace(/^\(\d+\) /gm,'').replace(/[\s"']+/g,'')};
    var said=wlPlain(g.choices[guessed]),right=null,truth=null,where='';
    if(form==='rows'){var ri=(g.row||1)-1,td=host.querySelectorAll('.wl-rows tr')[ri];if(td){truth=td.querySelector('.wl-rr').textContent.replace(/^\s*→\s*/,'');td.classList.add('wl-target');where='row '+(ri+1)+' gives '}}
    /* console forms compare with the console; screen forms (split, exchange, sequence) need g.answer, or g.line to point at a console line */
    else if(g.line||(g.answer==null&&(form==='inline'||form==='rows'))){var vis=S.logs().filter(function(l){return l.level!=='info'}),li=(g.line||1)-1,row=vis[li];
      var parts=said.split(/,\s*/).length;
      if(!g.line&&vis.length>1&&parts>1){truth=vis.slice(0,parts).map(function(l){return l.text.split('\n')[0]}).join(', ');where='the console printed '}
      else if(row){truth=row.text.split('\n')[0];S.target(li);where=row.src&&row.src.line?'line '+row.src.line+' printed ':'it printed '}}
    if(g.answer!=null)right=guessed===g.answer;else if(truth!=null)right=norm(said)===norm(truth);
    var shown=truth!=null?truth:(g.answer!=null?wlPlain(g.choices[g.answer]):'');
    var v=yg.querySelector('.wl-verdict');if(!v||right==null)return;
    v.className='wl-verdict '+(right?'wl-right':'wl-wrong');
    v.innerHTML='<span class="wl-vi" aria-hidden="true">'+(right?'✓':'✕')+'</span> '+(right?'Right: '+esc(where||'it is ')+'<code>'+esc(shown)+'</code>.':'Not quite: '+esc(where||'it is ')+'<code>'+esc(shown)+'</code>, you guessed <code>'+esc(said)+'</code>.')}
  function doRun(){if(runB){runB.disabled=true;runB.classList.add('wl-busy');setTimeout(function(){runB.disabled=false},800)}S._sent=0;S.run(files)}
  if(runB)runB.onclick=doRun;
  if(resetB)resetB.onclick=function(){vi=0;var sel=Q('.wl-var');if(sel)sel.value='0';files=variantFiles(0);resetB.hidden=true;openFile(cur);noteV();doRun()};
  function noteV(){var n=Q('.wl-vnote'),v=o.variants&&o.variants[vi];n.hidden=!(v&&v.note);n.innerHTML=v&&v.note||''}
  var sel=Q('.wl-var');if(sel)sel.onchange=function(){vi=+sel.value;files=variantFiles(vi);if(resetB)resetB.hidden=true;
    var v=o.variants[vi];if(v.files){var f=Object.keys(v.files)[0];if(f)cur=f}openFile(cur);mark(v.lines||o.lines||null,false);noteV();doRun()};
  var rq=Q('.wl-req');if(rq)rq.onchange=function(){S.go(reqs[+rq.value])};
  var url=Q('.wl-url');if(url)url.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();var u=url.value.trim()||'/';if(u[0]!=='/')u='/'+u;S.go({method:'GET',url:u})}};
  /* guess, then run: no score, no verdict; the guess just stays beside the result */
  wlLockable(root);var gkey=g?(host.id||'')+'|'+(g.prompt||''):null;
  if(guessEl&&WL_GUESSED[gkey]!=null){var k0=WL_GUESSED[gkey];guessEl.remove();guessEl=null;guessed=k0;
    yg.innerHTML=k0>=0?'You guessed <b class="wl-gv">'+g.choices[k0]+'</b><span class="wl-verdict" aria-live="polite"></span>':'';yg.hidden=true}
  if(guessEl){root.classList.add('wl-guessing');root._wlLock(true);[].forEach.call(guessEl.querySelectorAll('[data-g]'),function(b){b.onclick=function(){var k=+b.getAttribute('data-g');
      guessed=k;WL_GUESSED[gkey]=k;guessEl.remove();root.classList.remove('wl-guessing');root._wlLock(false);
      yg.innerHTML=k>=0?'You guessed <b class="wl-gv">'+g.choices[k]+'</b><span class="wl-verdict" aria-live="polite"></span>':'';yg.hidden=true;doRun()}})}
  else{doRun();if(wlPendingGuess(host))root._wlLock(true)}
  if(o.lines)mark(o.lines,false);
  /* linked prose (link.js): slide text drives this panel, and the panel lights the text */
  var stepTo=function(){},link={light:function(){}},prevFile=null;
  link=wlLink(host,{mark:function(f,spec){prevFile=cur;var fd=Q('.wl-fold');if(fd&&!fd.open){fd.open=true;fd._wlTemp=true}if(f&&f!==cur&&files[f]!=null)openFile(f);cv.mark(spec,true)},
    unmark:function(){if(prevFile&&prevFile!==cur)openFile(prevFile);cv.mark(marked,false);var fd=Q('.wl-fold');if(fd&&fd._wlTemp){fd.open=false;fd._wlTemp=false}},
    step:function(n){stepTo(n-1)},run:doRun,act:function(a){S.act(a)},msg:function(n,on){if(seq)seq.hl(on?n:0)},file:function(f){if(files[f]!=null)openFile(f)}},o);
  /* step-through: whole view first (no line marked); each step marks lines, shows a note and a state box */
  var stepsHost=Q('.wl-steps');
  if(stepsHost){var k=-1,N=o.steps.length;
    var drawSteps=function(){var st=k>=0?o.steps[k]:null;
      /* whole view: the "Step through it" link sits in the head row; the step strip appears only while stepping */
      var sl=Q('.wl-steplink');if(sl)sl.innerHTML=k<0?'<button type="button" class="sp-link" data-a="step"><span>Step through it</span></button>':'';
      stepsHost.hidden=k<0&&!o.stepsWhy;
      var bar=k<0?''
        :'<div class="ctl sp-ctl sp-bar"><button type="button" data-a="back"'+(k===0?' disabled':'')+'>← Step back</button><button type="button" data-a="step"'+(k===N-1?' disabled':'')+'>'+(k===N-1?'Done ✓':'Step →')+'</button><span class="muted" data-n aria-live="polite"><span class="pips">'+o.steps.map(function(_,j){return '<i class="'+(j<k?'d':j===k?'c':'')+'"></i>'}).join('')+'</span> Step '+(k+1)+' of '+N+'</span><button type="button" class="sp-link" data-a="whole"><span>Show the whole figure</span></button></div>';
      stepsHost.innerHTML=bar+'<div class="wl-sbody">'+(st?(st.note?'<p class="note">'+st.note+'</p>':'')+wlState(st.state):(o.stepsWhy?'<p class="note">'+o.stepsWhy+'</p>':''))+'</div>';
      if(st){if(st.file&&st.file!==cur)openFile(st.file);mark(st.lines)}else mark(o.lines||null,false);
      link.light(st?{step:k+1,lines:wlLineSet(st.lines),file:cur}:{});
      [].forEach.call(root.querySelectorAll('.wl-steps [data-a],.wl-steplink [data-a]'),function(b){b.onclick=function(){var a=b.getAttribute('data-a');
        /* steps describe version 0 (or the version a step names): switch to it before marking lines */
        if(a!=='whole'){var want=o.steps[a==='step'?Math.min(N-1,k+1):Math.max(0,k-1)].variant||0;if(o.variants&&want!==vi){var sl=Q('.wl-var');if(sl){sl.value=String(want);sl.onchange()}}}
        if(a==='step')k=Math.min(N-1,k+1);else if(a==='back')k=Math.max(0,k-1);else k=-1;drawSteps();var f=root.querySelector('.wl-steps [data-a='+(a==='whole'?'step':a)+'],.wl-steplink [data-a=step]');if(f&&!f.disabled)f.focus()}})};
    stepTo=function(n){n=Math.max(-1,Math.min(N-1,n));var want=n>=0?(o.steps[n].variant||0):vi;if(o.variants&&want!==vi){var sl=Q('.wl-var');if(sl){sl.value=String(want);sl.onchange()}}k=n;drawSteps()};
    drawSteps()}
  return {run:doRun,files:function(){return files},session:S,open:openFile,mark:function(l){mark(l)},el:root,form:form}}
/* guess(host, {prompt, choices, onPick, keep}): the quiet guess row on its own, for one-off models. Same markup as a
   panel's guess (.wl-guess, .wl-gc > button, .wl-justrun: one control kind for test_figures). Picking calls
   onPick(k) (k = -1 for "Just run it"); the row then becomes "You guessed X" unless keep is false (row removed).
   Returns {el, reset()}. No score, no verdict, nothing saved. */
function wlGuess(host,o){wlCss();o=o||{};var key=(host.id||'')+'|'+(o.prompt||''),sc=wlScope(host);
  function answered(k){if(o.keep===false||k<0)host.innerHTML='';else host.innerHTML='<p class="wl-yg wl-guess-solo">You guessed <b class="wl-gv">'+o.choices[k]+'</b><span class="wl-verdict" aria-live="polite"></span></p>';
    if(k>=0&&o.answer!=null)say(k===o.answer,o.reveal||o.choices[o.answer])}
  function draw(){if(WL_GUESSED[key]!=null){var k1=WL_GUESSED[key];answered(k1);if(o.onPick)setTimeout(function(){o.onPick(k1)},0);return}host.innerHTML='<div class="wl-guess wl-guess-solo"><p class="wl-gp">'+(o.prompt||'What will happen?')+'</p><div class="wl-gc">'+(o.choices||[]).map(function(c,k){return '<button type="button" data-g="'+k+'">'+c+'</button>'}).join('')+
      '</div><button type="button" class="wl-justrun" data-g="-1">'+esc(o.justRun||'Just run it')+'</button></div>';
    if(o.gate!==false){wlLockScope(sc,true);setTimeout(function(){if(host.querySelector('.wl-guess'))wlLockScope(sc,true)},0)}
    [].forEach.call(host.querySelectorAll('[data-g]'),function(b){b.onclick=function(){var k=+b.getAttribute('data-g');WL_GUESSED[key]=k;
      answered(k);if(o.gate!==false)wlLockScope(sc,false);
      if(o.onPick)o.onPick(k)}})}
  /* say(right, html): the verdict sentence under the guess (also callable by a model that knows the result later) */
  function say(right,html){var v=host.querySelector('.wl-verdict');if(!v)return;v.className='wl-verdict '+(right?'wl-right':'wl-wrong');
    v.innerHTML='<span class="wl-vi" aria-hidden="true">'+(right?'✓':'✕')+'</span> '+(right?'Right: ':'Not quite: ')+(html||'')+(right?'.':', you guessed '+host.querySelector('.wl-gv').innerHTML+'.')}
  draw();return {el:host,reset:draw,verdict:say}}
