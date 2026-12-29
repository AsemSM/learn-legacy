/* reading: the slide's words and its figure work as one instrument (README.md has the authoring format).
   Three pieces, all switched on by plain HTML in a slide's idea and figure, so search, notes, export and screen readers
   still get the full text:
   1. Linked words  <span class="lk" data-ln="node:4">node 4</span>: hover, focus or tap lights that part of the figure;
      pointing at a figure part lights the words that name it. Parts are found by key, through resolvers:
        any element with data-ln="key ..." (custom figures and cards), node:N / edge:a,b / path:a,b,c (SVG graphs that
        mark <g data-n> and <g data-e>, the test-graph kit), row:N / rows:1,3 / col:X / cell:N,X (any figure <table>:
        a row by its first cell, a column by its header text, spaces ignored). RD.resolver(kind, fn) adds a kind.
   2. Beats  <ol class="beats"><li class="beat" data-show="keys" data-build="keys" data-press="label">
               <p class="bt">Short name</p><div class="bb">one or two sentences</div></li>...</ol>
      One beat on screen at a time, earlier ones folded to their name. data-show lights parts, data-build draws parts
      (parts a later beat builds stay faint until then), data-press presses the figure's own button with that label.
      Next, Back and the arrow keys step the beats before they change slide (engine hook U1.onNav). "Read all" opens
      every beat; the choice is remembered.
   3. Term peeks  <span class="tm" data-t="TR" data-v="{p is true, p is false}">TR</span>: a small card with the course
      glossary's plain definition (courses/<id>/glossary.json, packed as COURSE.glossary), the value on this slide
      (data-v) and a link to the slide that defines it.
   Nothing runs on a slide without .lk, .tm or .beats. */
if(!document.getElementById('reading-css')){var rdSt=document.createElement('style');rdSt.id='reading-css';rdSt.textContent=RD_CSS;document.head.appendChild(rdSt)}

var RD_G0=(typeof COURSE!=='undefined'&&COURSE&&COURSE.glossary)||{};
/* glossary.json: {"kinds": {kind: {name, def}}, "terms": {key: {name, def, home?, match?}}} (a flat {key: entry} map is read as terms) */
var RD_GLOSS=RD_G0.terms||(RD_G0.kinds?{}:RD_G0),RD_KINDS=RD_G0.kinds||{};
function rdTermOf(key){if(!key)return null;if(RD_GLOSS[key])return RD_GLOSS[key];var n=rdNorm(key);if(RD_GLOSS[n])return RD_GLOSS[n];
  for(var k in RD_GLOSS){var m=RD_GLOSS[k].match;if(m)try{if(new RegExp(m).test(key))return RD_GLOSS[k]}catch(e){}}return null}
/* a notation token's glossary key: its text, with a subscript written _x (p<sub>c</sub> -> p_c) */
function rdSymKey(t){return t.getAttribute('data-t')||String(t.innerHTML).replace(/<sub>(.*?)<\/sub>/g,'_$1').replace(/<[^>]*>/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim()}
/* the figure keys a token stands for, by kind, unless the author gave data-ln */
function rdNtKeys(t){var k=t.getAttribute('data-k'),x=rdNorm(t.textContent);
  if(k==='cl')return ['cl:'+x,'col:'+x];if(k==='sym')return ['sym:'+x,'col:'+x];if(k==='pred')return ['pred:'+x];
  if(k==='path')return ['path:'+x.replace(/[\[\]]/g,'')];if(k==='node')return ['node:'+x.replace(/^node/i,'')];
  if(k==='rows')return ['rows:'+x.replace(/[()]/g,'')];if(k==='set')return ['set:'+x];return []}
/* quieter brackets and commas inside paths, sets, row pairs and predicates */
function rdPunct(t){var k=t.getAttribute('data-k');if(!/^(path|set|rows|pred)$/.test(k)||t.getAttribute('data-pu'))return;t.setAttribute('data-pu','1');
  var w=document.createTreeWalker(t,4,null),ns=[];while(w.nextNode())ns.push(w.currentNode);
  ns.forEach(function(n){if(!/[()\[\]{},]/.test(n.nodeValue))return;var f=document.createDocumentFragment();
    n.nodeValue.split(/([()\[\]{},])/).forEach(function(part){if(!part)return;if(/^[()\[\]{},]$/.test(part)){var sp=document.createElement('span');sp.className='nt-pu';sp.textContent=part;f.appendChild(sp)}else f.appendChild(document.createTextNode(part))});
    n.parentNode.replaceChild(f,n)})}
/* the notation face: loaded once, only by courses that use this system */
if(typeof document.createElement==='function'&&document.head&&typeof document.head.appendChild==='function'&&!document.getElementById('rd-font')){try{var rdF=document.createElement('link');rdF.id='rd-font';rdF.rel='stylesheet';
  rdF.href='https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400..700&family=Noto+Sans+Math&display=swap';document.head.appendChild(rdF)}catch(e){}}
var RD_PREF='u1:reading';
function rdPref(){try{return (window.U1DB&&U1DB.get(RD_PREF))||'steps'}catch(e){return 'steps'}}
function rdSetPref(v){try{if(window.U1DB)U1DB.set(RD_PREF,v)}catch(e){}}
function rdNorm(s){return String(s==null?'':s).replace(/\s+/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&')}
function rdKeys(v){return String(v||'').trim().split(/\s+/).filter(Boolean).map(rdNorm)}
function rdSplit(k){var i=k.indexOf(':');return i<0?{kind:k,arg:''}:{kind:k.slice(0,i),arg:k.slice(i+1)}}
var rdReduce=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
var rdFine=window.matchMedia?matchMedia('(hover: hover) and (pointer: fine)'):{matches:true};

/* course.json "ui": 2 = calm pointing: crossing a figure does nothing, resting on a phrase shows only what it names and lets the rest
   of the table step back, and only a click may open another tab of the figure. Older courses keep the first behaviour. */
var rdCalm=typeof COURSE!=='undefined'&&COURSE.ui===2;

/* ---------- resolvers: key -> figure elements ---------- */
var RD_RES={};
function rdCells(tb){return [].slice.call(tb.rows)}
function rdHeadIdx(tb,x){var hr=tb.tHead&&tb.tHead.rows[0]||tb.rows[0];if(!hr)return -1;var c=[].slice.call(hr.cells);for(var i=0;i<c.length;i++)if(rdNorm(c[i].textContent)===x)return i;return -1}
function rdRowOf(tb,n){return rdCells(tb).filter(function(r){return r.cells[0]&&r.cells[0].tagName==='TD'&&rdNorm(r.cells[0].textContent)===n})}
RD_RES.node=function(F,a){return F.q('svg g[data-n="'+a+'"]')};
RD_RES.edge=function(F,a){return F.q('svg g[data-e="'+a+'"]')};
RD_RES.path=function(F,a){var p=a.split(','),o=[];p.forEach(function(n,i){o=o.concat(RD_RES.node(F,n));if(i)o=o.concat(RD_RES.edge(F,p[i-1]+','+n))});return o};
RD_RES.row=function(F,a){var o=[];F.q('table').forEach(function(tb){o=o.concat(rdRowOf(tb,a))});return o};
RD_RES.rows=function(F,a){var o=[];a.split(',').forEach(function(n){o=o.concat(RD_RES.row(F,n))});return o};
RD_RES.col=function(F,a){var o=[];F.q('table').forEach(function(tb){var j=rdHeadIdx(tb,a);if(j<0)return;rdCells(tb).forEach(function(r){if(r.cells[j])o.push(r.cells[j])})});return o};
RD_RES.cell=function(F,a){var k=a.indexOf(','),n=a.slice(0,k),x=a.slice(k+1),o=[];
  F.q('table').forEach(function(tb){var j=rdHeadIdx(tb,x);if(j<0)return;rdRowOf(tb,n).forEach(function(r){if(r.cells[j])o.push(r.cells[j])})});return o};
function rdFind(F,key){var out=F.q('[data-ln]').filter(function(e){return rdKeys(e.getAttribute('data-ln')).indexOf(key)>=0});
  var s=rdSplit(key),fn=RD_RES[s.kind];if(fn)try{out=out.concat(fn(F,s.arg))}catch(e){}return out}
/* the keys a figure element stands for (for figure -> words) */
function rdPartKeys(e){var k=[];if(e.hasAttribute('data-ln'))k=k.concat(rdKeys(e.getAttribute('data-ln')));
  if(e.tagName==='g'&&e.hasAttribute('data-n'))k.push('node:'+rdNorm(e.getAttribute('data-n')));
  if(e.tagName==='g'&&e.hasAttribute('data-e'))k.push('edge:'+rdNorm(e.getAttribute('data-e')));
  if(e.tagName==='TD'||e.tagName==='TH'){var tr=e.parentNode,tb=e.closest('table'),j=[].indexOf.call(tr.cells,e),hr=tb&&(tb.tHead&&tb.tHead.rows[0]||tb.rows[0]);
    var h=hr&&hr.cells[j]?rdNorm(hr.cells[j].textContent):'',n=tr.cells[0]&&tr.cells[0].tagName==='TD'?rdNorm(tr.cells[0].textContent):'';
    if(tr===hr){if(h)k.push('col:'+h)}else if(n){k.push('row:'+n);if(h)k.push('cell:'+n+','+h)}}
  return k}
/* does a span key cover a part key? */
function rdCovers(sk,pk){if(sk===pk)return true;var a=rdSplit(sk),b=rdSplit(pk);
  if(a.kind==='path'){var p=a.arg.split(',');if(b.kind==='node')return p.indexOf(b.arg)>=0;if(b.kind==='edge'){for(var i=1;i<p.length;i++)if(p[i-1]+','+p[i]===b.arg)return true}return false}
  if(a.kind==='rows'&&(b.kind==='row'||b.kind==='cell'))return a.arg.split(',').indexOf(b.arg.split(',')[0])>=0;
  if(a.kind==='row'&&b.kind==='cell')return b.arg.split(',')[0]===a.arg;
  return false}

/* ---------- one slide ---------- */
var RD_CUR=null,RD_DONE={};
function rdMount(ctx){if(RD_CUR){RD_CUR.off();RD_CUR=null}
  var el=ctx.el,s=ctx.s||{};if(!el||!el.querySelector('.lk,.tm,.nt,.beats'))return;
  var prose=el.querySelector('section.card .body')||el,ol=prose.querySelector('ol.beats');
  var F={q:function(sel){return [].slice.call(el.querySelectorAll(sel)).filter(function(x){return !prose.contains(x)&&!x.closest('.peek,.remember,.slide-top')})}};
  el.classList.add('rd-on-slide');F.q('.panel,.b-multi,[id]').forEach(function(x){if(x.parentNode===el)x.classList.add('rd-fig')});
  [].forEach.call(el.children,function(c){if(c!==prose.closest('section.card')&&!c.classList.contains('remember')&&!c.classList.contains('slide-top')&&c.tagName!=='H1')c.classList.add('rd-fig')});
  var offs=[],lit={on:[],hov:[]},state={show:[],build:[],ghost:[],hov:[]};
  function on(t,ev,fn,o){t.addEventListener(ev,fn,o);offs.push(function(){t.removeEventListener(ev,fn,o)})}
  var spans=[].slice.call(prose.querySelectorAll('.lk[data-ln],.nt[data-ln]')).concat(F.q('.lk[data-ln]'));
  /* paint: classes on figure parts from the current state; called again whenever a figure redraws itself */
  var painting=false;
  function paint(){painting=true;
    F.q('.rd-on,.rd-hov,.rd-ghost').forEach(function(x){x.classList.remove('rd-on','rd-hov','rd-ghost')});
    state.ghost.forEach(function(k){rdFind(F,k).forEach(function(x){x.classList.add('rd-ghost');x.setAttribute('data-build-part','')})});
    state.show.forEach(function(k){rdFind(F,k).forEach(function(x){x.classList.add('rd-on')})});
    if(rdCalm)F.q('.rd-fig').forEach(function(x){x.classList.toggle('rd-calm',!!state.hov.length)});
    state.hov.forEach(function(k){rdFind(F,k).forEach(function(x){x.classList.add('rd-hov');x.classList.remove('rd-ghost')})});
    spans.forEach(function(sp){var ks=rdKeys(sp.getAttribute('data-ln'));sp.classList.toggle('on',state.hov.length?ks.some(function(k){return state.hov.some(function(h){return rdCovers(k,h)||rdCovers(h,k)})}):false)});
    painting=false}
  /* phone: the figure sits above the docked beat; when a beat or a tapped word lights a part that is out of view, the
     page moves so the part sits in the space between the top bar and the dock (the professor points, the eye follows) */
  function bring(cls){if(innerWidth>=900||mode==='all'&&cls==='rd-on')return;var x=F.q('.'+cls)[0];if(!x)return;
    var r=x.getBoundingClientRect(),top=(document.querySelector('.top')||{offsetHeight:56}).offsetHeight+8,card=prose.closest('section.card'),
      bot=card&&getComputedStyle(card).position==='sticky'?card.getBoundingClientRect().top-8:innerHeight-90;
    if(r.top>=top&&r.bottom<=bot)return;var y=scrollY+r.top-top-Math.max(0,(bot-top-r.height)/2);
    window.scrollTo({top:Math.max(0,y),behavior:rdReduce.matches?'auto':'smooth'})}
  var mo=new MutationObserver(function(){if(painting)return;clearTimeout(mo.t);mo.t=setTimeout(paint,0)});
  mo.observe(el,{childList:true,subtree:true});offs.push(function(){mo.disconnect()});

  /* words -> figure */
  var pinned=null;
  spans.forEach(function(sp){if(!sp.hasAttribute('tabindex'))sp.tabIndex=0;
    var ks=rdKeys(sp.getAttribute('data-ln'));
    /* a word shows its box only when a part of the figure answers. If the part is on another tab of the figure (a button with
       aria-pressed), resting on the word opens that tab; the figure then stays there */
    var tw=0;function has(){return ks.some(function(k){return rdFind(F,k).length})}
    function seek(){var B=F.q('.rd-fig button[aria-pressed]').filter(function(b){return !b.disabled}),was=B.map(function(b){return b.getAttribute('aria-pressed')==='true'?b:null}).filter(Boolean)[0];if(!was||B.length>9)return false;
     var T=B.map(function(b){return b.textContent}),w=was.textContent;function press(t){var b=F.q('.rd-fig button[aria-pressed]').filter(function(x){return x.textContent===t})[0];if(b)b.click()}
     for(var j=0;j<T.length;j++){if(T[j]===w)continue;press(T[j]);if(has())return true}press(w);return false}
    function show(){clearTimeout(tw);if(has()){state.hov=ks;paint();return}if(sp.classList.contains('nt')&&!sp.classList.contains('lk'))return;tw=setTimeout(function(){if(seek()){state.hov=ks;paint()}},160)}
    function hide(){clearTimeout(tw);if(pinned===sp)return;state.hov=[];paint()}
    on(sp,'pointerenter',function(e){if(e.pointerType!=='mouse')return;if(!rdCalm){show();return}clearTimeout(tw);tw=setTimeout(function(){if(!pinned&&has()){state.hov=ks;paint()}},110)});
    on(sp,'pointerleave',function(e){if(e.pointerType==='mouse')hide()});
    on(sp,'focus',function(){if(sp.matches(':focus-visible'))show()});on(sp,'blur',hide);
    on(sp,'click',function(e){if(!rdCalm&&e.pointerType==='mouse'&&rdFine.matches)return;pinned=pinned===sp?null:sp;if(pinned){show();bring('rd-hov')}else{state.hov=[];paint()}})});
  on(document,'pointerdown',function(e){if(pinned&&!pinned.contains(e.target)&&!(e.target.closest&&e.target.closest('.peek'))){pinned=null;state.hov=[];paint()}},true);
  /* figure -> words (and the figure's other parts with the same key: a clause in the code and in the predicate) */
  var hovPart=null;
  function partAt(t){if(!t||!t.closest)return null;var x=t.closest('[data-ln],g[data-n],g[data-e],td,th');if(!x||prose.contains(x)||!el.contains(x))return null;return rdPartKeys(x).length?x:null}
  on(el,'pointerover',function(e){if(rdCalm||e.pointerType!=='mouse'||pinned)return;var x=partAt(e.target);if(x===hovPart)return;hovPart=x;
    state.hov=x?rdPartKeys(x):[];paint()});
  on(el,'pointerleave',function(){if(rdCalm||pinned)return;hovPart=null;state.hov=[];paint()});

  /* beats */
  var beats=ol?[].slice.call(ol.children).filter(function(li){return li.classList.contains('beat')}):[],cur=0,mode=rdPref(),bar=null;
  var key=el.querySelector('.remember'),saved={next:ctx.next&&ctx.next.textContent,name:ctx.nextName&&ctx.nextName.textContent};
  function bkeys(li,a){return rdKeys(li.getAttribute(a))}
  function press(label){if(!label)return;var L=rdNorm(label),b=F.q('button').filter(function(b){return rdNorm(b.textContent)===L})[0];
    if(b&&b.getAttribute('aria-pressed')!=='true')b.click()}
  function setBeat(n,moved){cur=Math.max(0,Math.min(beats.length-1,n));var all=mode==='all';
    ol.classList.toggle('rd-all',all);el.classList.toggle('rd-allmode',all);bar.parentNode.classList.toggle('rd-all',all);
    beats.forEach(function(li,k){li.classList.toggle('done',!all&&k<cur);li.classList.toggle('now',!all&&k===cur);li.classList.toggle('later',!all&&k>cur);
      if(!all&&k===cur)li.setAttribute('aria-current','step');else li.removeAttribute('aria-current');
      var bb=li.querySelector('.bb');if(bb)bb.classList.toggle('rd-sr',!all&&k!==cur)});
    var later={};if(!all)beats.forEach(function(li,k){bkeys(li,'data-build').forEach(function(x){if(k>cur)later[x]=1;else delete later[x]})});
    if(!all)beats.slice(0,cur+1).forEach(function(li){bkeys(li,'data-build').forEach(function(x){delete later[x]})});
    state.ghost=Object.keys(later);state.show=all?[]:bkeys(beats[cur],'data-show');
    if(!all){for(var k=0;k<=cur;k++)press(beats[k].getAttribute('data-press'))}
    bar.querySelector('.dots').innerHTML=beats.map(function(_,k){return '<i'+(k<=cur?' class="on"':'')+'></i>'}).join('');
    bar.querySelector('.rd-of').textContent='Step '+(cur+1)+' of '+beats.length;
    var m=bar.querySelector('.rd-mode');m.textContent=all?'Step through':'Read all';m.setAttribute('aria-pressed',String(all));
    if(key)key.classList.toggle('rd-wait',!all&&cur<beats.length-1);
    if(cur===beats.length-1)RD_DONE[s.gid||s.id]=1;
    navLabel();paint();if(moved)bring('rd-on')}
  function navLabel(){if(!ctx.next)return;var more=mode!=='all'&&cur<beats.length-1;
    if(more){ctx.next.textContent='Next step';if(ctx.nextName)ctx.nextName.textContent='Then: '+beats[cur+1].querySelector('.bt').textContent.trim()}
    else{if(saved.next!=null)ctx.next.textContent=saved.next;if(ctx.nextName&&saved.name!=null)ctx.nextName.textContent=saved.name}}
  if(beats.length){
    beats.forEach(function(li,k){var bt=li.querySelector('.bt');if(bt&&!bt.querySelector('button')){var b=document.createElement('button');b.type='button';
      while(bt.firstChild)b.appendChild(bt.firstChild);bt.appendChild(b);on(b,'click',function(){if(mode==='all')return;setBeat(k,true)})}});
    bar=document.createElement('div');bar.className='stepper rd-stepper';
    bar.innerHTML='<span class="dots" aria-hidden="true"></span><span class="rd-of" aria-live="polite"></span><button type="button" class="rd-mode"></button>';
    ol.parentNode.insertBefore(bar,ol.nextSibling);el.classList.add('rd-board');
    var nav=document.querySelector('.nav');if(nav)el.style.setProperty('--rd-navh',nav.offsetHeight+'px');
    on(bar.querySelector('.rd-mode'),'click',function(){mode=mode==='all'?'steps':'all';rdSetPref(mode);setBeat(mode==='all'?beats.length-1:0)});
    setBeat(ctx.dir<0||RD_DONE[s.gid||s.id]?beats.length-1:0)}
  else paint();
  RD_CUR={off:function(){offs.forEach(function(f){f()});rdPeekHide(true)},
    nav:function(d){if(!beats.length||mode==='all')return false;var n=cur+d;if(n<0||n>=beats.length)return false;setBeat(n,true);return true}};
}

/* ---------- term peek ---------- */
var rdPk=null,rdPkFor=null,rdPkT=0,rdPkLast=0;
function rdPeekEl(){if(rdPk)return rdPk;rdPk=document.createElement('div');rdPk.className='peek rd-peek';rdPk.id='rd-peek';rdPk.setAttribute('role','tooltip');document.body.appendChild(rdPk);
  rdPk.addEventListener('pointerenter',function(){clearTimeout(rdPkT)});rdPk.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')rdPkT=setTimeout(function(){rdPeekHide()},160)});return rdPk}
function rdTitleOf(gid){try{for(var j=0;j<S.length;j++)if(S[j].gid===gid)return plain(S[j].h||S[j].t||'')}catch(e){}return ''}
function rdPeekShow(t,instant){var isNt=t.classList.contains('nt'),name=isNt?rdSymKey(t):t.getAttribute('data-t'),g=rdTermOf(name),K=isNt?RD_KINDS[t.getAttribute('data-k')]||null:null;
  if(!g&&!K)return;if(!g)g={def:K.def,home:K.home};
  var p=rdPeekEl(),v=t.getAttribute('data-v'),home=g.home,
    homeT=home?rdTitleOf(home):'',onHome=false;try{onHome=!!home&&S[i].gid===home}catch(e){}
  p.innerHTML=(isNt?'<b><span class="rd-tok">'+t.innerHTML.replace(/<span class="nt-pu">(.*?)<\/span>/g,'$1')+'</span><span class="rd-kind">'+esc(g.name&&K&&t.getAttribute('data-k')==='sym'?g.name:K?K.name:'')+'</span></b>'+(g.name&&!(K&&t.getAttribute('data-k')==='sym')?'<span class="rd-also">'+g.name+': </span>':''):'<b>'+(g.name||esc(name))+'</b>')+g.def+(v?'<span class="rd-here"><span>On this slide: </span>'+v+'</span>':'')+
    (homeT&&!onHome?'<span class="src">Defined in <a href="#'+home.replace(':','-')+'">'+esc(homeT)+'</a></span>':'');
  rdPkFor&&rdPkFor.classList.remove('rd-open');rdPkFor=t;t.classList.add('rd-open');t.setAttribute('aria-describedby','rd-peek');
  p.classList.toggle('instant',!!instant||rdReduce.matches||Date.now()-rdPkLast<400);
  var r=t.getBoundingClientRect(),W=Math.min(320,innerWidth-24);p.style.width=W+'px';p.style.left=Math.max(12,Math.min(innerWidth-W-12,r.left-12))+'px';
  p.style.top='0px';var h=p.offsetHeight,up=r.top-h-10>64;
  p.style.top=(up?r.top-h-10:r.bottom+10)+'px';p.style.transformOrigin=(r.left-parseFloat(p.style.left)+12)+'px '+(up?'100%':'0');
  requestAnimationFrame(function(){p.classList.add('show')})}
function rdPeekHide(now){clearTimeout(rdPkT);if(!rdPk||!rdPkFor)return;rdPk.classList.remove('show');rdPkFor.classList.remove('rd-open');rdPkFor.removeAttribute('aria-describedby');rdPkFor=null;rdPkLast=Date.now()}
function rdTerm(t){return t&&t.closest&&t.closest('.tm[data-t],.nt[data-k]')}
/* global listeners: only in a real page (the build runs systems under node with a stub DOM) */
var RD_LIVE=typeof window.addEventListener==='function'&&typeof document.addEventListener==='function';
if(RD_LIVE){
document.addEventListener('pointerover',function(e){if(e.pointerType!=='mouse')return;var t=rdTerm(e.target);if(!t||t===rdPkFor)return;clearTimeout(rdPkT);
  var warm=Date.now()-rdPkLast<400||rdPkFor;rdPkT=setTimeout(function(){rdPeekShow(t,warm)},warm?0:280)});
document.addEventListener('pointerout',function(e){if(e.pointerType!=='mouse')return;var t=rdTerm(e.target);if(!t||t.contains(e.relatedTarget))return;clearTimeout(rdPkT);
  if(rdPkFor===t)rdPkT=setTimeout(function(){rdPeekHide()},160)});
document.addEventListener('focusin',function(e){var t=rdTerm(e.target);if(t&&t.matches(':focus-visible'))rdPeekShow(t,true)});
document.addEventListener('focusout',function(e){var t=rdTerm(e.target);if(t&&rdPkFor===t)rdPkT=setTimeout(function(){rdPeekHide()},120)});
document.addEventListener('click',function(e){var t=rdTerm(e.target);if(t&&!(e.pointerType==='mouse'&&rdFine.matches)){if(rdPkFor===t)rdPeekHide();else rdPeekShow(t,true);return}
  if(rdPkFor&&!(e.target.closest&&e.target.closest('.rd-peek')))rdPeekHide()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&rdPkFor){rdPeekHide();e.stopPropagation()}},true);
window.addEventListener('scroll',function(){if(rdPkFor)rdPeekHide()},{passive:true});
}
/* terms are reachable by keyboard; the glossary is the single source, so a term with no entry is left as plain text */
function rdTerms(el){[].forEach.call(el.querySelectorAll('.tm[data-t]'),function(t){var g=rdTermOf(t.getAttribute('data-t'));if(!g){t.classList.remove('tm');return}if(!t.hasAttribute('tabindex'))t.tabIndex=0});
  var any=false;[].forEach.call(el.querySelectorAll('.nt[data-k]'),function(t){any=true;if(!t.hasAttribute('tabindex')&&!t.closest('.nt[tabindex]'))t.tabIndex=0;
    if(!t.hasAttribute('data-ln')){var ks=rdNtKeys(t);if(ks.length)t.setAttribute('data-ln',ks.join(' '))}rdPunct(t)});
  if(any||Object.keys(RD_KINDS).length)document.documentElement.classList.add('rd-nt-figs')}

if(RD_LIVE&&window.U1&&U1.onSlide){U1.onSlide(function(ctx){rdPeekHide(true);rdTerms(ctx.el);rdMount(ctx)});U1.onNav(function(d){return RD_CUR?RD_CUR.nav(d):false})}

API={resolver:function(kind,fn){RD_RES[kind]=fn},glossary:RD_GLOSS,
  /* helpers for authors who build slide HTML in JS: RD.lk('node 4','node:4'), RD.tm('TR', '{p is true, p is false}') */
  lk:function(html,keys,term){return '<span class="lk'+(term?' tm" data-t="'+esc(term):'')+'" data-ln="'+esc(keys)+'">'+html+'</span>'},
  tm:function(name,v,html){return '<span class="tm" data-t="'+esc(name)+'"'+(v?' data-v="'+esc(v)+'"':'')+'>'+(html||esc(name))+'</span>'}};
