/* shell.js: the problem-set shell. design/qbank.js draws a booklet set's left side with use(booklet.system).booklet(fig, opts),
   so a set whose BOOKLET.booklet has system:'test-practice' gets the exercise drawn here (code with the book's line
   numbers, a printed page crop, text, a graph) and its parts on the right as cards of the kinds in kinds.js.
   State lives in this closure only (no globals, no localStorage): the set on screen, its paper mode, the open sketch pad. */
var TP={sets:{},cur:null,paper:{},pad:null,frames:[]};
function tpSetOf(q){var id=q&&q.bk;if(!id)return {};if(TP.sets[id])return TP.sets[id];
 if(typeof QBOOK!=='undefined'&&QBOOK){var b=QBOOK.filter(function(x){return x.id===id})[0];if(b&&b.booklet)return b.booklet}return {}}
function tpPaperOn(q){var id=q&&q.bk;return !(id&&TP.paper[id]===false)}
/* the set's key graph and tests: an item may give its own (q.a.graph), else the set's (booklet.graph, booklet.tests) */
function tpGraphOf(q){var a=q.a||{},s=tpSetOf(q),g=a.graph&&a.graph!=='set'?a.graph:s.graph;return g?tpGraph(g):null}
function tpTestsOf(q){var a=q.a||{},s=tpSetOf(q),T=(a.tests&&typeof a.tests==='object'?a.tests:s.tests)||{},o={};Object.keys(T).forEach(function(n){var t=T[n];o[n]=(Array.isArray(t)?t:t.path).map(String)});return o}
function tpTestCall(q,n){var s=tpSetOf(q),T=(q.a&&typeof q.a.tests==='object'?q.a.tests:s.tests)||{},t=T[n];return t&&!Array.isArray(t)&&t.call?t.call:''}

/* ---------- the exercise (left side) ---------- */
function tpCodeHTML(v){var lines=String(v.code||'').replace(/^\n/,'').replace(/\s+$/,'').split('\n'),st=v.start==null?1:v.start,nums=v.nums!==false,nm=v.nodes||null;
 return '<pre class="code tp-code'+(nums?'':' tp-nonum')+'" data-lang="'+esc(v.lang||'java')+'">'+lines.map(function(l,k){var no=st+k,node=nm==='line'?(l.trim()?String(no):''):nm&&nm[k+1]!=null?String(nm[k+1]):'';
   return '<span class="tp-ln" data-i="'+(k+1)+'" data-no="'+(nums?no:'')+'"'+(node?' data-node="'+esc(node)+'"':'')+'>'+esc(l)+'</span>'}).join('')+'</pre>'}
function tpViewHTML(v,k){var b='';
 if(v.kind==='code')b=tpCodeHTML(v)+(v.nodes?'<p class="tp-pick-note" hidden>Click a line to add its node to your sketch.</p>':'');
 else if(v.kind==='image')b='<img class="tp-img" src="'+esc(v.src)+'" alt="'+esc(v.alt||'The exercise as printed in the book')+'"'+(v.w?' width="'+v.w+'"':'')+(v.h?' height="'+v.h+'"':'')+' loading="lazy" decoding="async">';
 else if(v.kind==='text')b='<div class="tp-text">'+(v.html||'')+'</div>';
 else if(v.kind==='graph')b='<div class="tp-fig" data-g="'+k+'"></div>';
 return '<div class="tp-view" role="tabpanel" data-v="'+k+'" id="tpv-'+k+'"'+(k?' hidden':'')+'>'+b+'</div>'}
function tpTestsHTML(s){var T=s.tests;if(!T)return '';var names=Object.keys(T);if(!names.some(function(n){return T[n]&&T[n].call}))return '';
 return '<div class="tp-after"><h4>'+esc(s.testsTitle||'Test inputs')+'</h4><dl class="tp-tests">'+names.map(function(n){return '<dt>'+esc(n)+'</dt><dd>'+esc(T[n].call||'')+'</dd>'}).join('')+'</dl></div>'}
var TP_KEYSRC={sol:'Key: authors\' published solution',here:'Key: worked out here',mixed:'Key: partly the authors\' solution, partly worked out here'};
function tpBooklet(fig,o){tpCss();o=o||{};var id=o.set||o.id||'set';TP.sets[id]=o;TP.cur=id;if(TP.paper[id]==null)TP.paper[id]=true;
 var V=o.views||[];
 fig.innerHTML='<div class="tp-bk" data-set="'+esc(id)+'"><div class="tp-bk-top"><span class="tp-bk-ex">'+esc(o.ex||'')+'</span>'+(TP_KEYSRC[o.key]||o.keyNote?'<span class="tp-tag-k">'+esc(o.keyNote||TP_KEYSRC[o.key])+'</span>':'')+'</div>'+
  (V.length>1?'<div class="tp-tabs" role="tablist" aria-label="Views of the exercise">'+V.map(function(v,k){return '<button type="button" class="tp-tab" role="tab" aria-controls="tpv-'+k+'" aria-selected="'+(k===0)+'" data-t="'+k+'"'+(k?' tabindex="-1"':'')+'>'+esc(v.title||v.kind)+'</button>'}).join('')+'</div>':'')+
  V.map(tpViewHTML).join('')+(o.after?'<div class="tp-after">'+o.after+'</div>':'')+tpTestsHTML(o)+
  '<label class="tp-paper"><input type="checkbox" role="switch"'+(TP.paper[id]?' checked':'')+'><span><b>Paper mode</b><small>No hints, highlights or live checking until you ask for them.</small></span></label></div>';
 var root=fig.querySelector('.tp-bk');
 V.forEach(function(v,k){if(v.kind==='graph'){var h=root.querySelector('[data-g="'+k+'"]');tpFigure(h,v.graph||o.graph,{w:Math.min(560,fig.clientWidth||460)})}});
 root.querySelectorAll('.tp-tab').forEach(function(t){t.onclick=function(){var k=+t.dataset.t;root.querySelectorAll('.tp-tab').forEach(function(x){var on=+x.dataset.t===k;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1});
  root.querySelectorAll('.tp-view').forEach(function(x){x.hidden=+x.dataset.v!==k})};
  t.onkeydown=function(e){if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;var L=[].slice.call(root.querySelectorAll('.tp-tab')),i=L.indexOf(t),n=L[(i+(e.key==='ArrowRight'?1:L.length-1))%L.length];n.click();n.focus();e.preventDefault()}});
 var sw=root.querySelector('.tp-paper input');sw.onchange=function(){TP.paper[id]=sw.checked;TP.frames=TP.frames.filter(function(f){return f.el.isConnected});TP.frames.forEach(function(f){if(f.set===id)f.paper(sw.checked)})};
 /* code lines become node buttons while a sketch pad is open beside them */
 root.addEventListener('click',function(e){var ln=e.target.closest&&e.target.closest('.tp-ln[data-node]');if(!ln||!TP.pad||!TP.pad.live())return;TP.pad.addNamed(ln.dataset.node)});
 function lines(spec){var out=[];String(spec||'').split(',').forEach(function(r){var m=/^\s*(\d+)\s*(?:-\s*(\d+))?\s*$/.exec(r);if(!m)return;for(var n=+m[1];n<=+(m[2]||m[1]);n++)out.push(n)});return out}
 function codeView(file){var k=-1;V.forEach(function(v,j){if(v.kind==='code'&&k<0&&(!file||v.name===file||(v.title||'')===file||String(v.name||'').split('/').pop()===file))k=j});return k}
 var api={el:root,set:id,layout:'sheet',/* qbank puts every part on one ruled page (booklet.layout overrides) */
  mark:function(file,spec){var k=codeView(file);if(k<0)return;var tb=root.querySelector('.tp-tab[data-t="'+k+'"]');if(tb&&tb.getAttribute('aria-selected')!=='true')tb.click();
   var view=root.querySelector('.tp-view[data-v="'+k+'"]'),ns=lines(spec);view.querySelectorAll('.tp-ln').forEach(function(l){l.classList.toggle('tp-lit',ns.indexOf(+(l.dataset.no||l.dataset.i))>=0)})},
  unmark:function(){root.querySelectorAll('.tp-lit').forEach(function(l){l.classList.remove('tp-lit')})},
  msg:function(){},
  litNodes:function(ids){root.querySelectorAll('.tp-ln[data-node]').forEach(function(l){l.classList.toggle('tp-lit',ids.indexOf(l.dataset.node)>=0)})},
  pick:function(on){root.classList.toggle('tp-pick',!!on);root.querySelectorAll('.tp-pick-note').forEach(function(p){p.hidden=!on})}};
 TP.bk=api;return api}

/* ---------- a part: answer box, Check, the worked steps one at a time ----------
   spec = {input(host, v, locked) builds the answer box, value() reads it, check(value) -> {ok, other, lines:[{why,tag}], score, note},
           live: true to check while typing when paper mode is off, empty(value) -> true when nothing is entered}
   v (saved as r.v) = {a: the answer, s: steps shown, n: wrong tries}. Status: right at the first check with no step shown is
   'ok'; right later is 'half'; "Mine had a mistake" after the last step is 'no'. Wrong checks add their tags to r.mh
   (the counts "Mistakes you repeat" reads) and r.mt; they never lock the part. */
function tpStepHTML(st,k,n,shown){var s=typeof st==='string'?{html:st}:st||{},last=k===n-1;
 if(!shown)return '<li class="tp-hid"><span class="tp-sn">'+(k+1)+'</span><div class="tp-sb"><i>Hidden until you ask</i></div></li>';
 return '<li class="'+(last?'tp-last':'')+'"><span class="tp-sn">'+(last?'Answer':k+1)+'</span><div class="tp-sb">'+(/^\s*</.test(s.html||'')?s.html:'<p>'+(s.html||'')+'</p>')+(s.fig?'<div class="tp-fig" data-sf="'+k+'"></div>':'')+'</div></li>'}
function tpFrame(w,q,r,done,H,spec){tpCss();var v=r.v&&typeof r.v==='object'&&!Array.isArray(r.v)?r.v:{};r.v=v;v.s=v.s||0;v.n=v.n||0;
 var steps=q.steps||[],locked=!!r.r,set=q.bk||'',N=steps.length;
 w.innerHTML='<div class="tp-part"><p class="tp-status" aria-live="polite"></p>'+(q.tip?'<p class="tp-tip" hidden>'+q.tip+'</p>':'')+'<div class="tp-ans"></div>'+
  (spec.check||spec.extra?'<div class="ctl tp-ctl">'+(spec.check?'<button type="button" class="go tp-check">'+esc(spec.checkLabel||'Check')+'</button>':'')+(spec.extra||'')+'</div>':'')+
  '<div class="tp-fb" aria-live="polite"></div>'+
  (N?'<div class="tp-steps"><p class="tp-steps-h">Worked solution, one step at a time</p><ol></ol>'+
   '<div class="ctl tp-sctl"><button type="button" class="tp-next"></button><button type="button" class="ghost tp-all">Show all</button><span class="tp-stop">Stop when your own working matches.</span></div>'+
   '<div class="ctl tp-self" hidden></div></div>':'')+'</div>';
 var ans=w.querySelector('.tp-ans'),fb=w.querySelector('.tp-fb'),ol=w.querySelector('.tp-steps ol'),sb=w.querySelector('.tp-steps'),self=w.querySelector('.tp-self'),
  ck=w.querySelector('.tp-check'),nx=w.querySelector('.tp-next'),all=w.querySelector('.tp-all'),sctl=w.querySelector('.tp-sctl'),tip=w.querySelector('.tp-tip'),stw=w.querySelector('.tp-status');
 function status(){stw.textContent=r.r?(F.selfMarked?'Compared with the key':'Checked'):v.s>=N&&N?'Comparing, all '+N+' steps shown':v.s?'Comparing, step '+v.s+' of '+N:v.n?'Not right yet, '+v.n+(v.n>1?' tries':' try'):'On paper';stw.classList.toggle('tp-ok',!!r.r)}
 var F={el:w,set:set,q:q,r:r,v:v,locked:locked,ans:ans,fb:fb,
  save:function(){H.save()},
  paper:function(on){if(tip)tip.hidden=on;if(spec.paper)spec.paper(on);if(on&&fb.querySelector('.tp-live'))fb.innerHTML=''},
  live:function(){if(locked||tpPaperOn(q)||!spec.live||!spec.check)return;var val=spec.value();if(spec.empty&&spec.empty(val)){fb.innerHTML='';return}var res=spec.check(val);
   fb.innerHTML=res.ok?'<p class="tp-fh tp-live">Live check: this passes. Press Check to record it.</p>':'<p class="tp-fh tp-live">Live check</p>'+tpLines(res.lines.slice(0,1))},
  lock:function(){locked=F.locked=true;if(ck)ck.hidden=true;if(spec.lock)spec.lock()},
  showSteps:function(n){v.s=Math.max(v.s,Math.min(n,N));drawSteps();status();H.save()}};
 function drawSteps(){if(!N)return;
  if(ol.children.length!==N)ol.innerHTML=steps.map(function(s,k){return tpStepHTML(s,k,N,k<v.s)}).join('');
  [].forEach.call(ol.children,function(li,k){if(k<v.s&&li.classList.contains('tp-hid')){li.outerHTML=tpStepHTML(steps[k],k,N,true);li=ol.children[k];var st=steps[k],fh=st&&st.fig?li.querySelector('[data-sf]'):null;
    if(fh){var g=st.fig.graph&&st.fig.graph!=='set'?st.fig.graph:tpGraphOf(q);tpFigure(fh,g,{hl:st.fig.hl,w:Math.min(460,w.clientWidth||420)})}}});
  [].forEach.call(ol.querySelectorAll('[data-sf]'),function(fh){if(!fh.firstChild){var st=steps[+fh.dataset.sf],g=st.fig.graph&&st.fig.graph!=='set'?st.fig.graph:tpGraphOf(q);tpFigure(fh,g,{hl:st.fig.hl,w:Math.min(460,w.clientWidth||420)})}});
  sctl.hidden=v.s>=N;nx.textContent=v.s+1>=N?'Show the answer':'Show step '+(v.s+1);all.hidden=v.s+1>=N;
  self.hidden=!(v.s>=N&&!r.r);
  if(!self.hidden&&!self.firstChild){self.innerHTML='<span>How did your paper answer compare?</span><button type="button" class="tp-mine-ok">Mine matches</button><button type="button" class="tp-mine-no">Mine had a mistake</button>';
   self.querySelector('.tp-mine-ok').onclick=function(){F.selfMarked=true;F.finish(spec.check&&v.n?'half':'ok','<p>Compared with the worked solution</p>')};
   self.querySelector('.tp-mine-no').onclick=function(){F.selfMarked=true;F.finish('no','<p>Compared with the worked solution</p>')}}
  try{K.typeset(sb)}catch(e){}}
 F.finish=function(st,extra){F.lock();if(self)self.hidden=true;H.save();done(st,extra||'');status()};
 if(nx)nx.onclick=function(){F.showSteps(v.s+1);var li=ol.children[v.s-1];if(li&&li.scrollIntoView){var rc=li.getBoundingClientRect();if(rc.bottom>window.innerHeight)li.scrollIntoView({block:'nearest',behavior:'smooth'})}};
 if(all)all.onclick=function(){F.showSteps(N)};
 if(ck)ck.onclick=function(){var val=spec.value();if(spec.empty&&spec.empty(val)){fb.innerHTML='<p class="tp-fh">'+(spec.emptyMsg||'Write your answer first.')+'</p>';return}
  var res=spec.check(val);v.a=val;
  if(res.ok){F.lock();H.save();fb.innerHTML='';done(!v.n&&!v.s?'ok':'half',(res.score?'<p>'+res.score+'</p>':'')+(res.note||''));status();return}
  v.n++;var tags=tpUniq(res.lines.map(function(l){return l.tag}).filter(Boolean));
  if(tags.length){r.mt=tags;r.mh=r.mh||{};tags.forEach(function(t){r.mh[t]=(r.mh[t]||0)+1})}H.save();
  fb.innerHTML='<p class="tp-fh">'+(res.head||'Not yet.')+'</p>'+tpLines(res.lines)+(res.foot?'<p class="tp-foot">'+res.foot+'</p>':'');if(spec.marked)spec.marked(res);status()};
 spec.input(ans,v.a,locked,F);drawSteps();status();F.paper(tpPaperOn(q));
 if(locked){if(ck)ck.hidden=true}
 TP.frames=TP.frames.filter(function(f){return f.el.isConnected&&f.el!==w});TP.frames.push(F);
 return F}
function tpLines(L){L=L||[];if(!L.length)return '';
 if(L.some(function(l){return 'good' in l}))return '<ul class="tp-dots">'+L.map(function(l){return '<li class="'+(l.good?'tp-g':'tp-b')+'">'+l.why+'</li>'}).join('')+'</ul>';
 if(L.length===1)return '<p>'+L[0].why+'</p>';
 var more=L.length>6?L.length-5:0;return '<ul>'+L.slice(0,more?5:L.length).map(function(l){return '<li>'+l.why+'</li>'}).join('')+(more?'<li>and '+more+' more</li>':'')+'</ul>'}
