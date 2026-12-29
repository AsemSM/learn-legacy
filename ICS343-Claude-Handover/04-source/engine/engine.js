/* ===================== ENGINE (engine/engine.js): the course page script shared by every course =====================
   Step player (complete first), quick checks with source lines, the outline and search, the collapsed rail, the phone sheet,
   the Finish slide, the course page (chapters, Practice, move progress, Markdown export), the #hash router and the theme switch.
   Storage goes through DB with slide-id translation (store); progress and checks are scoped to the current chapter. The slide
   arrays it works on are the flattened ones (engine/flatten.js). Originally cut from the old .tpl.html templates (retired
   2026-12-13, now in 07-backups/2026-12-13-legacy-build/). Engine-only CSS lives in engine/shell.html (#u1-engine-css). */
/* Step player, complete first (design/visuals/VISUAL-LANGUAGE.md section 1; Asim's Stop-and-Wait rule). It opens on the finished
   figure: every step drawn (or, in an .only-last host, the last step's drawing) with the last step's note. Stepping is optional:
   "Step through it" rebuilds the figure from step 1 with Step back / Step; "Play it" runs the steps by itself, only when pressed
   (never on load or scroll), and ends back on the whole figure; "Show the whole figure" or Escape leaves stepping. With reduced
   motion there is no Play (nothing moves) and no entrance animation. host.dataset.spMode is 'whole' | 'step' | 'play' (tests read it).
   o (optional) = {whole: HTML or function, wholeWhy: HTML}: the complete figure when the last step alone is not it (an .only-last
   host whose steps are separate panels, such as an ARP request and then its reply); whole:'all' stacks every step's drawing.
   K.stepPlayer(host, steps, o) passes it on. Without o, a slide's own fields are used when its steps are the ones played:
   {steps:[...], whole:'all' | HTML, wholeWhy:HTML}, so content can fix its complete view without touching widget code. */
var SP_IC={step:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4h4M2.5 8h7M2.5 12h11"/></svg>',
  play:'<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.2 8a4.8 4.8 0 1 0 1.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M4.4 1.8v3.1H1.3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  whole:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2.5" width="11" height="11" rx="2"/><path d="M5 6h6M5 8.5h6M5 11h4" stroke-linecap="round"/></svg>'};
function spReduce(){return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)}
function stepPlayer(host,steps,o){
  if(!o){var cs=typeof S!=='undefined'&&typeof i==='number'?S[i]:null;o=cs&&cs.steps===steps&&cs.whole!=null?{whole:cs.whole,wholeWhy:cs.wholeWhy}:{}}
  var last=steps.length-1,k=last,mode='whole',timer=0;
  host.innerHTML='<div data-bar></div><div class="box" data-body></div><p class="note" data-why></p>';
  var bar=host.querySelector('[data-bar]'),body=host.querySelector('[data-body]'),why=host.querySelector('[data-why]');
  function fit(){if(!why.isConnected||!host.offsetWidth)return;var cur=why.innerHTML,mh=0;why.style.minHeight='';steps.forEach(function(st){why.innerHTML=st.why||'';mh=Math.max(mh,why.offsetHeight)});why.innerHTML=cur;why.style.minHeight=mh?mh+'px':''}
  host._fit=fit;host._sp=function(){return {n:steps.length,k:k,mode:mode,whole:!!o.whole}};
  function stop(){if(timer){clearTimeout(timer);timer=0}}
  function hold(){return 1000*Math.max(1.6,Math.min(2.6,11/steps.length))}
  function pips(){return '<span class="pips">'+steps.map(function(_,j){return '<i class="'+(j<k?'d':j===k?'c':'')+'"></i>'}).join('')+'</span> Step '+(k+1)+' of '+steps.length}
  function draw(){var h='',sx=Math.max.apply(null,[0].concat([].map.call(body.querySelectorAll('.dg,.tbl,table.plain,table.mono-t'),function(e){return e.scrollLeft}))),grew=mode!=='whole'&&body.children.length===k;
    if(mode==='whole'&&o.whole==='all')h='<div class="sp-all">'+steps.map(function(st,j){return '<div>'+(typeof st.show==='function'?st.show(j):st.show)+'</div>'}).join('')+'</div>';
    else if(mode==='whole'&&o.whole!=null)h='<div>'+(typeof o.whole==='function'?o.whole():o.whole)+'</div>';
    else for(var j=0;j<=k;j++){var st=steps[j];h+='<div>'+(typeof st.show==='function'?st.show(j):st.show)+'</div>'}
    body.innerHTML=h;if(sx){var keep=function(){[].forEach.call(body.querySelectorAll('.dg,.tbl,table.plain,table.mono-t'),function(e){e.scrollLeft=sx})};keep();requestAnimationFrame(keep);setTimeout(keep,60);setTimeout(keep,200)}
    if(grew&&body.lastElementChild&&!spReduce())body.lastElementChild.classList.add('sp-new');why.innerHTML=(mode==='whole'&&o.wholeWhy!=null?o.wholeWhy:steps[k].why)||'';
    var n=bar.querySelector('[data-n]');if(n)n.innerHTML=pips();
    var b=bar.querySelector('[data-a=back]'),s=bar.querySelector('[data-a=step]');
    if(mode==='step'){b.disabled=k===0;s.disabled=k===last;s.classList.toggle('done',k===last);s.textContent=k===last?'Done ✓':'Step →'}
    typeset(host)}
  /* the bar changes with the mode; focus follows the control that replaces the one pressed */
  function setMode(m,focus){stop();mode=m;host.dataset.spMode=m;var had=host.contains(document.activeElement);
    if(last<1){bar.className='sp-bar';bar.innerHTML='';draw();return}
    if(m==='whole'){bar.className='sp-bar sp-links';bar.innerHTML='<button type="button" class="sp-link" data-a="step">'+SP_IC.step+'<span>Step through it</span></button>'+(spReduce()?'':'<button type="button" class="sp-link" data-a="play">'+SP_IC.play+'<span>Play it</span></button>')}
    else if(m==='play'){bar.className='ctl sp-ctl sp-bar';bar.innerHTML='<button type="button" data-a="pause">Pause</button><span class="muted" data-n aria-live="polite"></span><button type="button" class="sp-link" data-a="whole">'+SP_IC.whole+'<span>Show the whole figure</span></button>'}
    else{bar.className='ctl sp-ctl sp-bar';bar.innerHTML='<button type="button" data-a="back">← Step back</button><button type="button" data-a="step">Step →</button><span class="muted" data-n aria-live="polite"></span><button type="button" class="sp-link" data-a="whole">'+SP_IC.whole+'<span>Show the whole figure</span></button>'}
    draw();
    if(had&&focus){var f=bar.querySelector('[data-a='+focus+']:not(:disabled)')||bar.querySelector('button:not(:disabled)');if(f)try{f.focus({preventScroll:true})}catch(e){}}}
  function tick(){timer=0;if(!host.isConnected||mode!=='play')return;
    if(k<last){k++;draw();timer=setTimeout(tick,hold())}else{k=last;setMode('whole','play')}}
  bar.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button[data-a]');if(!b||b.disabled)return;var a=b.dataset.a;
    if(mode==='whole'){if(a==='step'){k=0;setMode('step','step')}else if(a==='play'){if(spReduce())return;k=0;setMode('play','pause');timer=setTimeout(tick,hold())}return}
    if(a==='whole'){k=last;setMode('whole','step');return}
    if(a==='pause'){setMode('step','step');return}
    if(a==='back'&&k>0){k--;draw()}
    if(a==='step'&&k<last){k++;draw();if(k===last){var bb=bar.querySelector('[data-a=whole]');if(bb&&document.activeElement===b)try{bb.focus({preventScroll:true})}catch(x){}}}});
  host.addEventListener('keydown',function(e){if(e.key==='Escape'&&mode!=='whole'){e.stopPropagation();k=last;setMode('whole','step')}});
  setMode('whole');
  requestAnimationFrame(fit);
}
/* feedback lead: "Right." + text, with the text's first letter capitalised */
function capFirst(h){return String(h||'').replace(/^(\s*(?:<(?!code)[^>]+>\s*)*)([a-z])/,function(m,a,b){return a+b.toUpperCase()})}
function lead(ok,label,text){return '<span class="'+(ok?'ok-t':'no-t')+'">'+label+'</span>'+(text?' '+capFirst(text):'')}
/* Type-and-check: o={prompt, answers:['x',...], norm:fn(optional), why:'shown after', placeholder, hints:[{match:regex string|RegExp|fn(raw,normalised), msg}]} */
function typeCheck(host,o){
  var norm=o.norm||function(x){return String(x).toLowerCase().replace(/\s+/g,'')};
  host.innerHTML='<div class="body">'+o.prompt+'</div><div class="ctl tc"><input class="in" enterkeyhint="done" placeholder="'+esc(o.placeholder||'Your answer')+'"><button data-a="chk">Check</button><button data-a="show" class="ghost">Show answer</button></div><p class="note" data-fb></p>';
  var inp=host.querySelector('input'),fb=host.querySelector('[data-fb]');
  function hintFor(raw,nv){var hs=o.hints||[];for(var j=0;j<hs.length;j++){var x=hs[j],m=false;try{m=typeof x.match==='function'?!!x.match(raw,nv):(x.match instanceof RegExp?x.match:new RegExp(x.match,'i')).test(raw)}catch(e){}if(m)return x.msg}return null}
  function check(){var raw=inp.value.trim();
    if(!raw){fb.innerHTML='<span class="muted">Type an answer first.</span>';inp.focus();return}
    var nv=norm(raw),ok=o.answers.some(function(a){return norm(a)===nv});
    if(ok)fb.innerHTML=lead(true,'Correct.',o.why||'');
    else{var hm=hintFor(raw,nv);fb.innerHTML=hm?lead(false,'Not yet.',hm):lead(false,'Not yet.','try again or show the answer.')}
    typeset(fb)}
  host.querySelector('[data-a=chk]').onclick=check;inp.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();check()}};
  host.querySelector('[data-a=show]').onclick=function(){fb.innerHTML='Answer: <b>'+o.answers[0]+'</b>'+(o.why?' '+o.why:'');typeset(fb)};
}
/* Predict, then reveal: o={q, options:[...], a:index, reveal:'html or fn()', why}. One retry before the reveal (unless there are only two options). */
function predict(host,o){
  var tried=-1;
  host.innerHTML='<div class="body">'+o.q+'</div><div class="choice">'+o.options.map(function(x,j){return '<button data-j="'+j+'">'+x+'</button>'}).join('')+'</div><div data-r></div>';
  var r=host.querySelector('[data-r]');
  host.querySelectorAll('[data-j]').forEach(function(b){b.onclick=function(){var j=+b.dataset.j;
    if(j!==o.a&&tried<0&&o.options.length>2){tried=j;b.disabled=true;b.classList.add('wrong');r.innerHTML='<p class="note">'+lead(false,'Not quite, one more try.','')+'</p>';return}
    host.querySelectorAll('[data-j]').forEach(function(c){var cj=+c.dataset.j;c.disabled=true;if(cj===o.a)c.classList.add('right');else if(c===b||cj===tried)c.classList.add('wrong')});
    r.innerHTML='<p class="note">'+(j===o.a?lead(true,tried<0?'You called it.':'Right on the second try.',o.why||''):lead(false,'Not what happens.',o.why||''))+'</p>'+(typeof o.reveal==='function'?o.reveal():(o.reveal||''));typeset(r)}});
}
function typeset(el){try{if(window.MathJax&&MathJax.typesetPromise)MathJax.typesetPromise([el]).catch(function(){})}catch(e){}}
function esc(x){return String(x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function plain(h){return (function(h){return h.replace(/<sup[^>]*>([0-9+\-\u2212\u2013n]+)<\/sup>/g,function(_,x){return x.replace(/./g,function(c){return {'0':'\u2070','1':'\u00b9','2':'\u00b2','3':'\u00b3','4':'\u2074','5':'\u2075','6':'\u2076','7':'\u2077','8':'\u2078','9':'\u2079','+':'\u207a','-':'\u207b','\u2212':'\u207b','\u2013':'\u207b','n':'\u207f'}[c]})})})(String(h||'')).replace(/<[^>]*>/g,' ')}
/* ---- slides qbank.js spliced in ("Practice from the book") get their chapter and id; chapter ranges are final from here on ---- */
var IDX={};
S.forEach(function(s,k){if(!s.ch){var c=chOfSec(s.s);s.ch=c.id;s.ls=SECLOC[s.s];s.id='practice-s'+s.ls;s.gid=c.id+':'+s.id;s.t='Practice · '+c.secNames[s.ls]}IDX[s.gid]=k});
CH.forEach(function(c){c.first=-1;c.last=-1;S.forEach(function(s,k){if(s.ch===c.id){if(c.first<0)c.first=k;c.last=k}});c.secs=c.secNames.map(function(_,ls){return c.sec0+ls})});
function chOf(k){return CHI[S[k].ch]}
function chIdx(c){var o=[];for(var k=c.first;k<=c.last;k++)o.push(k);return o}

/* ---- store: the engine still works with slide indexes (seen[i], answers[i] ...); on disk everything is keyed by slide id.
   u1:prefs {rail,kbd,ar,theme} · u1:<course>:pos {ch,id,mode} · u1:<course>:<ch>:pos|seen|ans|first|late|marked (keys = slide ids).
   Ids that are not in this build (a slide removed for now) are kept as they are when the chapter is written back. ---- */
var PER={seen:1,ans:1,first:1,late:1,marked:1,fx:1},PREF={rail:1,kbd:1,ar:1,theme:1},EXTRA={},WROTE={};
function ckey(c,k){return COURSE.key+':'+c.id+':'+k}
var store={get:function(k,d){
    if(PER[k]){var o={};CH.forEach(function(c){var m=DB.getJ(ckey(c,k),{})||{},ex={};Object.keys(m).forEach(function(id){var x=IDX[c.id+':'+id];if(x!=null)o[x]=m[id];else ex[id]=m[id]});(EXTRA[c.id]=EXTRA[c.id]||{})[k]=ex});return o}
    if(k==='pos'){var p=DB.getJ(COURSE.key+':pos',null);if(p&&IDX[p.ch+':'+p.id]!=null)return IDX[p.ch+':'+p.id];if(p&&CHI[p.ch])return chResume(CHI[p.ch]);return d}
    if(PREF[k]){var P=DB.getJ('u1:prefs',{})||{};return k in P?P[k]:d}
    return DB.getJ(COURSE.key+':'+k,d)},
  set:function(k,v){
    if(PER[k]){var by={};CH.forEach(function(c){var ex=(EXTRA[c.id]||{})[k]||{},o={};Object.keys(ex).forEach(function(id){o[id]=ex[id]});by[c.id]=o});
      Object.keys(v||{}).forEach(function(x){var s=S[x];if(s)by[s.ch][s.id]=v[x]});
      CH.forEach(function(c){var t=JSON.stringify(by[c.id]),kk=ckey(c,k);if(WROTE[kk]!==t){WROTE[kk]=t;DB.set(kk,t)}});return}
    if(k==='pos'){var s=S[v];if(!s)return;var t=JSON.stringify({ch:s.ch,id:s.id,mode:document.body.classList.contains('practice')?'practice':'learn'});
      if(WROTE.pos!==t){WROTE.pos=t;DB.set(COURSE.key+':pos',t);DB.setJ(COURSE.key+':'+s.ch+':pos',s.id)}return}
    if(PREF[k]){var P=DB.getJ('u1:prefs',{})||{};P[k]=v;DB.setJ('u1:prefs',P);return}
    DB.setJ(COURSE.key+':'+k,v)}};
/* where a chapter picks up: its saved position, else its first slide */
function chResume(c){var id=DB.getJ(COURSE.key+':'+c.id+':pos',null),k=id!=null?IDX[c.id+':'+id]:null;return k!=null?k:c.first}

var $=function(id){return document.getElementById(id)};
var slideEl=$('slide'),side=$('side'),sheet=$('sheet'),sheetBody=$('sheetBody'),arBtn=$('arToggle');
var answers=store.get('ans',{}),seen=store.get('seen',{}),marked=store.get('marked',{}),arOn=store.get('ar',true);
/* first[k] = the first option ever picked (the honest score); late[k] = got it right after a wrong first pick; pend[k] = wrong pick waiting for the one retry (this visit only) */
var first=store.get('first',{}),late=store.get('late',{}),pend={},hintOpen={};
/* miss reasons (2026-12-17): s.miss={optionIndex:{why:'one line naming the misconception',tag:'short-id'}} on wrong options.
   The first miss shows that option's why under the choices (the answer stays hidden); every wrong pick's tag is kept in
   mtag[gid] (a list, oldest first) so a later feature can show repeated mistakes. No s.miss: the old one-line retry. */
var mtag=store.get('mtag',{});
function missOf(s,j){var m=s&&s.miss&&s.miss[j];return typeof m==='string'?{why:m}:m&&typeof m==='object'?m:null}
window.__missTags=function(){var ck={};S.forEach(function(s){if(!s.miss||!s.gid)return;Object.keys(s.miss).forEach(function(j){var m=missOf(s,j);if(m&&m.tag)(ck[m.tag]=ck[m.tag]||[]).push({gid:s.gid,why:m.why||''})})});return {hits:mtag,checks:ck}};
function noteTag(s,j){var m=missOf(s,j);if(!m||!m.tag)return;var k=s.gid||s.id||String(i);(mtag[k]=mtag[k]||[]).push(m.tag);if(mtag[k].length>20)mtag[k]=mtag[k].slice(-20)}
/* write-in quick checks (s.kind: fixit, written, fill, type; SWE 316): fxr[k] = the Practice-style record {v, r, x, g}; the check is scored
   like an option check with a = 0: right first time stores 0, anything else 1 (late = right only after a retry or partly right) */
var fxr=store.get('fx',{});S.forEach(function(s){if(s.q&&s.kind&&s.kind!=='mcq'){if(s.a!=null&&typeof s.a!=='number'){s.ka=s.a;s.a=0}else if(s.a==null)s.a=0}});/* a table or text key moves to ka: scores are saved as numbers */
Object.keys(answers).forEach(function(k){if(!(k in first))first[k]=answers[k]});
var i=store.get('pos',0);if(!(i>=0&&i<S.length))i=0;
var query='',filter='all',searchAll={};
var checks=S.map(function(s,k){return s.q?k:-1}).filter(function(k){return k>=0});
var hasAr=S.some(function(s){return s.ar})||!!LESSON.arSummary;
arBtn.hidden=!hasAr;
function chChecks(c){return checks.filter(function(k){return S[k].ch===c.id})}
function secName(si){var c=chOfSec(si);return c?c.secNames[SECLOC[si]]:LESSON.sections[si]}
/* display titles carry no middle dots: content keeps "Check · frame length" and "Practice · Framing" in s.t (tests and exports
   read them), the page shows "Check, frame length"; in the outline a check row shows only "Frame length" beside its Check tag */
function undot(t){return String(t==null?'':t).replace(/\s*\u00b7\s*/g,', ')}
function title(s){return undot(s.q?(s.t||'Quick check'):s.finish?'Finish':(s.h||s.t))}
function rowTitle(s){var t=plain(title(s));if(s.q){var m=/^(?:quick )?check,\s*(.+)$/i.exec(t);if(m)t=m[1].charAt(0).toUpperCase()+m[1].slice(1)}return t}
function cst(k){if(!(k in first))return '';if(first[k]===S[k].a)return 'ok';return late[k]?'half':'no'}
function cdots(idx){var c=idx.filter(function(k){return S[k].q});if(!c.length)return '';return '<span class="cdots" aria-hidden="true">'+c.map(function(k){return '<i class="'+cst(k)+'"></i>'}).join('')+'</span>'}


var SYN=COURSE.synonyms||{};   /* courses/<course>/synonyms.json */
var STOP=' the a an is are how why what does do of to in on and can it i my me when which be for with from that this does there their they its at by as or so if not no get gets doesnt dont ';
function hay(s){return (title(s)+' '+(s.t||'')+' '+(s.h||'')+' '+plain(s.idea)+' '+plain(s.b)+' '+plain(s.ex)+' '+plain(s.key)+' '+(s.steps||[]).map(function(x){return plain(x.why)}).join(' ')+' '+(s.q||'')+' '+(s.o||[]).join(' ')+' '+(s.why||'')).toLowerCase()}
function qTokens(q){return q.toLowerCase().replace(/[^a-z0-9.\- ]/g,' ').split(/\s+/).filter(function(t){return t&&STOP.indexOf(' '+t+' ')<0})}
function tokHit(t,h){if(h.indexOf(t)>=0)return true;if(t.length>5&&h.indexOf(t.slice(0,t.length-2))>=0)return true;if(t.length>3&&/s$/.test(t)&&h.indexOf(t.slice(0,-1))>=0)return true;var syn=SYN[t]||SYN[t.replace(/s$/,'')];if(syn)return syn.split(' ').some(function(w){return h.indexOf(w)>=0});return false}
function direct(t,h){return h.indexOf(t)>=0||(t.length>5&&h.indexOf(t.slice(0,t.length-2))>=0)||(t.length>3&&/s$/.test(t)&&h.indexOf(t.slice(0,-1))>=0)}
function fuzzyMatch(s,q){if(!q)return true;var h=hay(s);if(h.indexOf(q)>=0)return true;var tk=qTokens(q);if(!tk.length)return false;var n=tk.filter(function(t){return direct(t,h)}).length;return n>=Math.max(1,Math.ceil(tk.length*0.75))}
function score(k,q){var s=S[k],h=hay(s),ti=(plain(title(s))+' '+(s.h||'')).toLowerCase(),tk=qTokens(q),sc=0;if(h.indexOf(q)>=0)sc+=6;
  tk.forEach(function(t){if(direct(t,ti))sc+=3;else if(direct(t,h))sc+=1.5;else if(tokHit(t,h))sc+=.5});
  var cov=tk.filter(function(t){return tokHit(t,h)}).length/Math.max(1,tk.length);sc*=cov;if(s.q)sc*=.8;return sc}
function ranked(q){var tk=qTokens(q);if(!tk.length)return [];var r=S.map(function(_,k){return [k,score(k,q)]}).filter(function(x){return x[1]>=Math.max(2,tk.length*1.2)}).sort(function(a,b){return b[1]-a[1]});return r.slice(0,5).map(function(x){return x[0]})}
var aiFind={q:'',busy:false,res:null,err:''};
function aiFindRun(host,isSheet){var q=query.trim();if(!q||aiFind.busy)return;aiFind={q:q,busy:true,res:null,err:''};isSheet?drawSheet():drawSide();
  var sp=typeof getSample==='function'?getSample():Promise.resolve(null);
  sp.then(function(sample){if(!sample){aiFind.busy=false;aiFind.err='Search by meaning works when this page is open inside the Claude app.';isSheet?drawSheet():drawSide();return}
    /* one chapter at a time keeps the prompt small; slide numbers are local to the list and mapped back */
    var cc=curCh(),ks0=chIdx(cc);
    var idx=ks0.map(function(k,n){var s=S[k];return (n+1)+'. ['+secName(s.s)+'] '+plain(title(s))+(s.q?' (quick check)':'')+': '+hay(s).replace(/\s+/g,' ').slice(0,170)}).join('\n');
    return sample.json('You help a student find slides in a lesson ("'+cc.name+'", Chapter '+cc.num+' of '+COURSE.code+'). They describe a concept in their own words, possibly vaguely or with wrong terms. Pick the slides that best teach what they mean, most relevant first, at most 4. Reply with ONLY JSON: {"slides":[slide numbers],"note":"one short sentence naming the concept they mean, in plain English"}. If nothing fits, return {"slides":[],"note":"..."}.\n\nSTUDENT: '+q+'\n\nSLIDES:\n'+idx,{cache:true,modelTier:'quick'}).then(function(d){
      var ks=(d&&Array.isArray(d.slides)?d.slides:[]).map(function(n){return ks0[Math.round(+n)-1]}).filter(function(k){return k!=null&&k>=0&&k<S.length});
      aiFind={q:q,busy:false,res:ks,note:d&&typeof d.note==='string'?d.note:''};isSheet?drawSheet():drawSide()});
  }).catch(function(e){aiFind.busy=false;aiFind.err=e&&e.code==='not_granted'?'Allow Claude when asked, then try again.':'The search didn\'t work this time. Try again.';isSheet?drawSheet():drawSide()});
}
function aiFindHTML(q){if(!q)return '';var words=q.trim().split(/\s+/).length,h='';
  if(aiFind.q===q.trim()&&(aiFind.res||aiFind.busy||aiFind.err)){
    if(aiFind.busy)h='<p class="empty">Looking for slides that match what you described…</p>';
    else if(aiFind.err)h='<p class="empty">'+esc(aiFind.err)+'</p>';
    else h='<div class="marked ai-res"><span class="lbl">Best matches'+(aiFind.note?': '+esc(aiFind.note):'')+'</span>'+(aiFind.res.length?aiFind.res.map(function(k){return '<button data-go="'+k+'">'+sno(k)+'. '+esc(plain(title(S[k])))+'</button>'}).join(''):'<span class="muted" style="font-size:13px">No slide covers that. Try other words.</span>')+'</div>';
    return h}
  if(words>=2)h='<button class="chip ai-btn" data-aifind style="align-self:flex-start">Find by meaning</button>';
  return h}
/* slide number as the student sees it: within its chapter, with the chapter named when it is not the current one */
function sno(k){var c=chOf(k);return (c===curCh()?'':'Ch '+c.num+', ')+(k-c.first+1)}
function chStat(c){var idx=chIdx(c),cs=chChecks(c).map(cst);
  return {n:idx.length,done:idx.filter(function(k){return seen[k]}).length,nc:cs.length,ok:cs.filter(function(x){return x==='ok'}).length,
    bad:cs.indexOf('no')>=0,half:cs.indexOf('half')>=0,good:cs.length>0&&cs.every(function(x){return x==='ok'})}}
/* progress ring for a section (circle) and for a chapter (rounded square, so the two levels read apart) */
function secIcon(done,n){return done===n?'<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="8" fill="var(--accent-soft)"/><path d="M5.5 9.2l2.3 2.3 4.7-4.8" fill="none" stroke="var(--accent)" stroke-width="1.8"/></svg>':
  '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="7.5" fill="none" stroke="var(--line)" stroke-width="2"/>'+(done?'<circle cx="9" cy="9" r="7.5" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="'+(47.1*done/n).toFixed(1)+' 47.1" transform="rotate(-90 9 9)"/>':'')+'</svg>'}
function chIcon(done,n,sz,label,on){var z=sz||18,p=z/18,w=z-3*p,r=4*p,pct=n?Math.round(100*done/n):0;
  return '<svg width="'+z+'" height="'+z+'" viewBox="0 0 '+z+' '+z+'" aria-hidden="true"><rect x="'+(1.5*p)+'" y="'+(1.5*p)+'" width="'+w+'" height="'+w+'" rx="'+r+'" fill="'+(done===n&&n?'var(--accent-soft)':'none')+'" stroke="var(--track)" stroke-width="'+(2*p)+'"/>'+
    (done?'<rect x="'+(1.5*p)+'" y="'+(1.5*p)+'" width="'+w+'" height="'+w+'" rx="'+r+'" fill="none" pathLength="100" stroke="'+(on===false?'var(--muted)':'var(--accent)')+'" stroke-width="'+(2*p)+'" stroke-linecap="round" stroke-dasharray="'+pct+' 100"/>':'')+
    (label!=null?'<text x="'+(z/2)+'" y="'+(z/2+4.2*p)+'" text-anchor="middle">'+label+'</text>':'')+'</svg>'}
var GRID='<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2.5" width="5.4" height="5.4" rx="1.4"/><rect x="10.1" y="2.5" width="5.4" height="5.4" rx="1.4"/><rect x="2.5" y="10.1" width="5.4" height="5.4" rx="1.4"/><rect x="10.1" y="10.1" width="5.4" height="5.4" rx="1.4"/></svg>';
function upHTML(lab){return '<button type="button" class="u1-back" data-home>'+CHL+'<span>'+esc(lab||'All chapters')+'</span></button>'}
function outline(withChips){
  var q=query.toLowerCase(),cur=S[i].s,cc=curCh(),h='',narrow=!!q||filter!=='all',st0=chStat(cc);
  h+=upHTML()+'<div class="u1-chhead"><b>'+esc(cc.title)+'</b><span>Chapter '+cc.num+', '+st0.done+' of '+st0.n+' slides seen</span></div>'+(q?'':shortHTML(cc));
  h+='<label class="lbl sr" for="find'+(withChips?'2':'')+'">Find in the course</label><div class="search"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/></svg><input id="find'+(withChips?'2':'')+'" placeholder="Search the course" enterkeyhint="go" value="'+esc(query)+'"></div>';
  if(withChips){var ci=chIdx(cc),nUnseen=ci.filter(function(k){return !seen[k]}).length,nM=ci.filter(function(k){return marked[k]}).length;
    h+='<div class="chips">'+[['all','All'],['unseen','Not seen '+nUnseen],['checks','Checks '+chChecks(cc).length],['marked','Marked '+nM]].map(function(c){return '<button class="chip" data-f="'+c[0]+'" aria-pressed="'+(filter===c[0])+'">'+c[1]+'</button>'}).join('')+'</div>'}
  h+=aiFindHTML(query);
  if(q&&qTokens(q).length>=2&&!(aiFind.q===query.trim()&&aiFind.res)){var rk=ranked(q);if(rk.length)h+='<div class="marked ai-res"><span class="lbl">Top matches</span>'+rk.map(function(k){return '<button data-go="'+k+'">'+sno(k)+'. '+esc(plain(title(S[k])))+'</button>'}).join('')+'</div>'}
  var any=false;
  /* no search and no filter: only this chapter. A search runs over every chapter and names the chapter above its hits */
  /* a search lists the matching slides only, best first, each with its section as a small label (no section rows, which
     read as "every slide of the section"); 12 per chapter, then a "Show all" button */
  if(q)CH.forEach(function(c){
    var hits=chIdx(c).filter(function(k){var s=S[k];if(filter!=='all'&&c!==cc)return false;
      if(filter==='unseen'&&seen[k])return false;if(filter==='checks'&&!s.q)return false;if(filter==='marked'&&!marked[k])return false;return fuzzyMatch(s,q)});
    if(!hits.length)return;any=true;
    var sc={};hits.forEach(function(k){sc[k]=score(k,q)});hits.sort(function(a,b){return sc[b]-sc[a]||a-b});
    var lim=searchAll[c.id]?hits.length:12;
    h+='<div class="u1-secs u1-hits" data-ch="'+c.id+'"><span class="u1-hitch">Chapter '+c.num+', '+esc(c.short)+'</span>'+hits.slice(0,lim).map(function(k){var s=S[k],cs=s.q?cst(k):'';
      return '<button class="item'+(s.qset?' prac':'')+'" data-go="'+k+'" aria-current="'+(k===i)+'"><span><span class="u1-hit-t">'+esc(rowTitle(s))+'</span><small class="u1-hsec">'+esc(secName(s.s))+'</small></span>'+(s.q?(cs==='ok'?'<span class="t ok">Right</span>':cs==='half'?'<span class="t half">2nd try</span>':cs==='no'?'<span class="t no">Review</span>':'<span class="t">Check</span>'):marked[k]?'<span class="t">Marked</span>':'')+'</button>'}).join('')+
      (hits.length>lim?'<button type="button" class="u1-link u1-more" data-more="'+c.id+'">Show all '+hits.length+' in Chapter '+c.num+'</button>':'')+'</div>'});
  else CH.forEach(function(c){if(c!==cc)return;var inner='';
    c.secs.forEach(function(si){var name=c.secNames[SECLOC[si]];
      var idx=chIdx(c).filter(function(k){return S[k].s===si});if(!idx.length)return;
      var vis=idx.filter(function(k){var s=S[k];
        if(filter!=='all'&&c!==cc)return false;
        if(filter==='unseen'&&seen[k])return false;if(filter==='checks'&&!s.q)return false;if(filter==='marked'&&!marked[k])return false;
        return fuzzyMatch(s,q)});
      if(!vis.length)return;any=true;
      var done=idx.filter(function(k){return seen[k]}).length,sopen=si===cur||narrow;
      inner+='<div class="sec'+(si===cur?' cur':'')+'"><button class="sec-h" data-sec="'+si+'" data-go="'+idx[0]+'" title="'+done+' of '+idx.length+' slides seen">'+secIcon(done,idx.length)+'<span>'+esc(name)+'</span>'+cdots(idx)+'<span class="c">'+done+'/'+idx.length+'</span></button>';
      if(sopen)vis.forEach(function(k){var s=S[k],cs=s.q?cst(k):'';var qp=s.qset&&typeof QBK!=='undefined'&&QBK&&QBK.frac?QBK.frac(s.qset):'';inner+='<button class="item'+(s.qset?' prac':'')+(inShort(k)?'':' off')+'" data-go="'+k+'" aria-current="'+(k===i)+'">'+(seen[k]&&k!==i?'<span class="seen" aria-hidden="true"></span>':'')+'<span>'+esc(rowTitle(s))+'</span>'+(qp?qp:s.q?(cs==='ok'?'<span class="t ok">Right</span>':cs==='half'?'<span class="t half">2nd try</span>':cs==='no'?'<span class="t no">Review</span>':'<span class="t">Check</span>'):marked[k]?'<span class="t">Marked</span>':'')+'</button>'});
      inner+='</div>'});
    if(!inner)return;
    h+='<div class="u1-secs" data-ch="'+c.id+'">'+(q?'<span class="u1-hitch">Chapter '+c.num+', '+esc(c.short)+'</span>':'')+inner+'</div>'});
  if(!any)h+='<p class="empty">No word match.'+(query.trim().split(/\s+/).length>=2?' Try <b>Find by meaning</b> above.':' Try describing the idea in a few words.')+'</p>';
  var mk=Object.keys(marked).map(Number).sort(function(a,b){return a-b});
  if(mk.length&&!withChips)h+='<div class="marked"><span class="lbl">Marked for review</span>'+mk.map(function(k){var c=chOf(k);return '<button data-go="'+k+'">'+(c===cc?'':'<span class="u1-mch">Ch '+c.num+'</span> ')+esc(plain(title(S[k])))+'</button>'}).join('')+'</div>';
  return h;
}
function bindOutline(host,isSheet){
  host.querySelectorAll('[data-go]').forEach(function(b){b.addEventListener('click',function(){if(isSheet)closeSheet();go(+b.dataset.go)})});
  host.querySelectorAll('[data-short]').forEach(function(b){b.addEventListener('click',function(){store.set('short',store.get('short',0)?0:1);render();var n=document.querySelector((isSheet?'#'+sheet.id+' ':'')+'[data-short]');if(n)try{n.focus({preventScroll:true})}catch(e){}})});
  host.querySelectorAll('[data-home]').forEach(function(b){b.addEventListener('click',function(){if(isSheet)closeSheet();openCourse()})});
  host.querySelectorAll('[data-more]').forEach(function(b){b.addEventListener('click',function(){searchAll[b.dataset.more]=1;isSheet?drawSheet():drawSide()})});
  host.querySelectorAll('[data-f]').forEach(function(b){b.addEventListener('click',function(){filter=b.dataset.f;drawSheet()})});
  var inp=host.querySelector('input');if(inp){inp.addEventListener('input',function(){query=inp.value;searchAll={};var pos=inp.selectionStart;isSheet?drawSheet():drawSide();var n=host.querySelector('input');n.focus();try{n.setSelectionRange(pos,pos)}catch(e){}});
    var ab=host.querySelector('[data-aifind]');if(ab)ab.onclick=function(){aiFindRun(host,isSheet)};
    inp.addEventListener('keydown',function(e){if(e.key!=='Enter')return;e.preventDefault();var hit=query?(host.querySelector('.ai-res [data-go]')||host.querySelector('.item[data-go]')):null;if(!hit){if(query.trim().split(/\s+/).length>=2)aiFindRun(host,isSheet);return}if(isSheet)closeSheet();go(+hit.dataset.go)})}
  host.querySelectorAll('.r-sec').forEach(function(b){function show(){var t=$('railTip'),r=b.getBoundingClientRect();t.textContent=b.dataset.name;t.hidden=false;t.style.top=(r.top+r.height/2)+'px';t.style.left=(r.right+8)+'px'}function hide(){$('railTip').hidden=true}
    b.addEventListener('pointerenter',show);b.addEventListener('focus',show);b.addEventListener('pointerleave',hide);b.addEventListener('blur',hide);b.addEventListener('click',hide)});
}
function drawSide(){var t=$('railTip');if(t)t.hidden=true;setHash();if(typeof QBK!=='undefined'&&QBK&&QBK.side&&QBK.side(side,railOn))return;side.innerHTML=railOn?railHTML():outline(false);bindOutline(side,false)}
var railOn=store.get('rail',null);if(railOn===null)railOn=window.innerWidth<(document.documentElement.classList.contains('look-petrol')||COURSE.ui===2?1480:1180)&&window.innerWidth>=900?1:0;
/* collapsed rail: the course page button, then the current chapter's section rings */
function railHTML(){var cur=S[i].s,cc=curCh(),h='',C=2*Math.PI*12;
  h+='<button class="r-sec u1-r-home" data-home data-name="All chapters" aria-label="All chapters">'+GRID+'</button>';
  h+='<i class="u1-r-sep" aria-hidden="true"></i>';
  cc.secs.forEach(function(si){var name=cc.secNames[SECLOC[si]],idx=chIdx(cc).filter(function(k){return S[k].s===si});if(!idx.length)return;
    var done=idx.filter(function(k){return seen[k]}).length,cs=idx.filter(function(k){return S[k].q}).map(cst),bad=cs.indexOf('no')>=0,half=cs.indexOf('half')>=0;
    var st=bad?' bad':half?' half':(cs.length&&cs.every(function(x){return x==='ok'})?' good':'');
    var sum=cs.length?', checks: '+cs.filter(function(x){return x==='ok'}).length+' of '+cs.length+' right first try':'';
    h+='<button class="r-sec'+(si===cur?' cur':'')+st+'" data-sec="'+si+'" data-go="'+(si===cur?i:idx[0])+'" data-name="'+esc(name)+'" aria-label="'+esc(name)+', '+done+' of '+idx.length+' seen'+sum+'"><svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="12" fill="none" stroke="var(--track)" stroke-width="2.5"/>'+(done?'<circle cx="15" cy="15" r="12" fill="none" stroke="'+(si===cur?'var(--accent)':'var(--muted)')+'" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="'+(C*done/idx.length).toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-90 15 15)"/>':'')+'<text x="15" y="19.5" text-anchor="middle">'+(SECLOC[si]+1)+'</text></svg>'+(st?'<i class="r-dot" aria-hidden="true"></i>':'')+'</button>';
    if(si===cur)h+='<div class="r-pos" aria-hidden="true">'+idx.map(function(k){return '<i class="'+(k===i?'c':seen[k]?'d':'')+(S[k].q?' q '+cst(k):'')+'"></i>'}).join('')+'</div>'});
  var mk=chIdx(cc).filter(function(k){return marked[k]}),n=cc.last-cc.first+1,at=i-cc.first+1;
  h+='<div class="r-foot"><span class="r-n" title="Slide '+at+' of '+n+' in Chapter '+cc.num+'">'+at+'<small>/'+n+'</small></span>'+(mk.length?'<button class="r-mk" data-go="'+mk[0]+'" title="'+mk.length+' marked for review in this chapter" aria-label="'+mk.length+' marked for review"><svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d="M3 1.5h8v11l-4-3-4 3z"/></svg>'+mk.length+'</button>':'')+'</div>';
  return h}
function applyRail(){document.body.classList.toggle('rail-on',!!railOn);var b=$('sideToggle');if(b){b.setAttribute('aria-expanded',String(!railOn));b.setAttribute('aria-label',railOn?'Show outline':'Hide outline')}}
function toggleRail(){railOn=railOn?0:1;store.set('rail',railOn);applyRail();drawSide();var cur=side.querySelector('[aria-current="true"]');if(cur&&cur.scrollIntoView)cur.scrollIntoView({block:'nearest'})}
$('sideToggle').onclick=toggleRail;applyRail();
function drawSheet(){if(typeof QBK!=='undefined'&&QBK&&QBK.sheet&&QBK.sheet(sheetBody))return;sheetBody.innerHTML=outline(true);bindOutline(sheetBody,true)}
function openSheet(){filter='all';drawSheet();sheet.hidden=false;document.body.style.overflow='hidden'}
function closeSheet(){sheet.hidden=true;document.body.style.overflow=''}
$('openContents').onclick=openSheet;$('closeContents').onclick=closeSheet;
arBtn.onclick=function(){arOn=!arOn;store.set('ar',arOn);render()};

function arHTML(ar){if(!ar||!arOn)return '';var h=typeof ar==='string'?'':'<span class="h">'+ar.h+'</span>';return '<div class="ar-note" lang="ar" dir="rtl">'+h+(typeof ar==='string'?ar:ar.t)+'</div>'}
function markBtn(){return '<button class="pill mark-ic" id="markBtn" aria-pressed="'+!!marked[i]+'" title="'+(marked[i]?'Marked for review':'Mark for review')+'"><svg width="14" height="14" viewBox="0 0 14 14" fill="'+(marked[i]?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 1.5h8v11l-4-3-4 3z"/></svg>'+'<span class="sr">'+(marked[i]?'Marked':'Mark for review')+'</span></button>'}
function bindMark(){var m=$('markBtn');if(m)m.onclick=function(){if(marked[i])delete marked[i];else marked[i]=1;store.set('marked',marked);render()}}

function dotsHTML(){return '<div class="dots" aria-label="Quick checks so far in this chapter">'+chChecks(curCh()).map(function(k){return '<span class="'+cst(k)+(k===i?' cur':'')+'"></span>'}).join('')+'</div>'}
function saveQ(){store.set('ans',answers);if(Object.keys(mtag).length)store.set('mtag',mtag);store.set('first',first);store.set('late',late);if(Object.keys(fxr).length||WROTE.fxAny){WROTE.fxAny=1;store.set('fx',fxr)}}

/* where a question comes from (s.src: the professor's slide file and slide number, the book, or written for this deck) */
/* short form, the same as Practice: no slide file names "(...pdf)", no edition "(Forouzan ...)"; the full text is the tooltip.
   One shared function: design/qbank.js can call srcShort too (function declarations are hoisted across the page script). */
function srcShort(t){return String(t||'').replace(/\s*\([^()]*\.pdf\)/gi,'').replace(/\s*\(Forouzan[^)]*\)/g,'').replace(/\s{2,}/g,' ').trim()}
function srcLine(s){if(!s.src)return '';var sh=srcShort(s.src);return '<p class="q-src"'+(sh!==s.src?' title="'+esc(s.src)+'"':'')+'><span class="q-src-l">Source</span> '+esc(sh)+'</p>'}
/* a write-in quick check: the item is drawn by the Practice kind (design/qbank.js QBK.renderKind) in the question column */
function renderKindCheck(s){
  var cks=chChecks(curCh()),n=cks.indexOf(i)+1,ans=i in answers?answers[i]:null,r=fxr[i];
  if(!r||(ans===null&&r.r))r=fxr[i]={};
  if(ans!==null&&!r.r)r.r=ans===s.a?'ok':'no';
  var h='<div class="slide-top"><span class="eyebrow amber">Quick check '+n+' of '+cks.length+', '+esc(secName(s.s))+'</span>'+dotsHTML()+'</div><div class="qwrap qwrap-k"><div class="qk-main" style="display:flex;flex-direction:column;gap:16px;min-width:0"><h1>'+s.q+'</h1>'+srcLine(s)+'<div class="qb-work"></div></div><aside aria-live="polite" style="display:flex;flex-direction:column;gap:12px;min-width:0">';
  if(ans===null){if(s.hint)h+=hintOpen[i]?'<div class="hint"><span class="lbl">Hint</span><p>'+s.hint+'</p></div>':'<button class="hint-btn" id="hintBtn" type="button">Show hint</button>'}
  else{var st=r.r,ok=st==='ok';
    h+='<div class="fb '+(ok?'ok':st==='half'?'mid':'no')+'"><span class="h"><i class="fi" aria-hidden="true">'+(ok?'✓':st==='half'?'~':'✗')+'</i>'+(ok?'Correct.':st==='half'?'Partly there.':'Not quite.')+'</span>'+(r.x?'<div class="qb-fx">'+r.x+'</div>':'')+'<p>'+capFirst(s.why)+'</p>'+arHTML(s.ar)+'</div><div class="ctl"><button id="cont" class="go">Continue</button>'+($('tutorBtn')?'<button id="askWhy" class="ghost" type="button">Ask the tutor why</button>':'')+markBtn()+'</div>'}
  h+='</aside></div>';
  slideEl.innerHTML=h;
  var w=slideEl.querySelector('.qb-work'),q={},at=i;for(var f in s)q[f]=s[f];if(s.ka!=null)q.a=s.ka;q.prompt=s.q;q.id=s.id||('s'+i);
  QBK.renderKind(w,q,r,function(status,extra){if(at!==i)return;r.r=status;r.x=extra||'';r.t=Date.now();fxr[i]=r;
    if(!(i in first))first[i]=status==='ok'?s.a:s.a+1;answers[i]=status==='no'?s.a+1:s.a;if(status!=='no'&&first[i]!==s.a)late[i]=1;saveQ();render()});
  if($('hintBtn'))$('hintBtn').onclick=function(){hintOpen[i]=1;render()};
  if($('cont'))$('cont').onclick=function(){go(stepTo(i,1))};
  if($('askWhy'))$('askWhy').onclick=function(){$('tutorBtn').click();var t=$('tAsk');if(t){t.value=r.r==='ok'?'Why is this the right answer, and what mistakes do students usually make here?':'What did I get wrong in this check, and what is the right answer?';t.focus()}};
  bindMark();
}
function renderCheck(s){
  if(s.kind&&s.kind!=='mcq'&&typeof QBK!=='undefined'&&QBK&&QBK.renderKind)return renderKindCheck(s);
  var L='ABCDEFGH',cks=chChecks(curCh()),n=cks.indexOf(i)+1,ans=i in answers?answers[i]:null,miss=i in pend?pend[i]:null;
  var h='<div class="slide-top"><span class="eyebrow amber">Quick check '+n+' of '+cks.length+', '+esc(secName(s.s))+'</span>'+dotsHTML()+'</div><div class="qwrap"><div style="display:flex;flex-direction:column;gap:16px;min-width:0"><h1>'+s.q+'</h1>'+(s.qfig&&!PETROL2?'<div class="qc-fig">'+s.qfig+'</div>':'')+srcLine(s)+'<div class="opts" role="group" aria-label="Answer options">';
  s.o.forEach(function(o,j){var cls,tg='',dis=ans!==null;
    if(ans===null){cls=j===miss?' wrong':'';if(j===miss){tg='Not this one';dis=true}}
    else{cls=j===s.a?' right':(j===ans||j===miss)?' wrong':'';tg=j===s.a?'Correct answer':j===ans?'Your answer':j===miss?'First try':''}
    h+='<button class="opt'+cls+'" data-j="'+j+'"'+(dis?' disabled':'')+'><span class="let">'+L[j]+'</span><span>'+o+'</span><span class="tg">'+tg+'</span></button>'});
  h+='</div>'+(ans===null?(miss!==null?(missOf(s,miss)&&missOf(s,miss).why?'<div class="retry-msg" role="status"><p>'+lead(false,'Not quite, one more try.','')+'</p><p class="miss-why">'+capFirst(missOf(s,miss).why)+'</p></div>':'<p class="retry-msg" role="status">'+lead(false,'Not quite, one more try.','')+'</p>'):'<p class="muted" style="font-size:14px">Pick an answer to see the explanation.</p>'):'')+'</div>'+(s.qfig&&PETROL2?'<div class="qc-r"><div class="qc-fig">'+s.qfig+'</div>':'')+'<aside aria-live="polite" style="display:flex;flex-direction:column;gap:12px;min-width:0">';
  if(ans===null){if(s.hint)h+=hintOpen[i]?'<div class="hint"><span class="lbl">Hint</span><p>'+s.hint+'</p></div>':'<button class="hint-btn" id="hintBtn" type="button">Show hint</button>'}
  else{var ok=ans===s.a,wn=s.whyNot||{};
    h+='<div class="fb '+(ok?'ok':'no')+'"><span class="h"><i class="fi" aria-hidden="true">'+(ok?'✓':'✗')+'</i>'+(ok?(miss!==null?'Correct on the second try.':'Correct.'):'Not quite. The answer is '+L[s.a]+'.')+'</span><p>'+capFirst(s.why)+'</p>'+(PETROL&&s.idea?'<div class="fb-idea">'+s.idea+'</div>':'');
    var others=Object.keys(wn).filter(function(k){return +k!==s.a});
    if(others.length)h+='<div class="others"><span class="lbl">Why not the others</span>'+others.map(function(k){return '<span style="font-size:14px"><b>'+L[+k]+'</b> '+wn[k]+'</span>'}).join('')+'</div>';
    h+=arHTML(s.ar)+'</div><div class="ctl"><button id="cont" class="go">Continue</button>'+($('tutorBtn')?'<button id="askWhy" class="ghost" type="button">Ask the tutor why</button>':'')+markBtn()+'</div>'}
  h+='</aside></div>'+(s.qfig&&PETROL2?'</div>':'');
  slideEl.innerHTML=h;if(s.qfig&&AFTER[s.qafter])AFTER[s.qafter](s);/* qfig + qafter: a figure above the options of a quick check (db321) */
  slideEl.querySelectorAll('.opt').forEach(function(b){b.onclick=function(){var j=+b.dataset.j;
    if(!(i in first))first[i]=j;
    if(j!==s.a)noteTag(s,j);
    if(j!==s.a&&!(i in pend)&&s.o.length>2){pend[i]=j;saveQ();render();var nx=slideEl.querySelector('.opt:not(:disabled)');if(nx&&document.activeElement===document.body)nx.focus();return}
    answers[i]=j;if(j===s.a&&first[i]!==s.a)late[i]=1;saveQ();render()}});
  if($('hintBtn'))$('hintBtn').onclick=function(){hintOpen[i]=1;render()};
  if($('cont'))$('cont').onclick=function(){go(stepTo(i,1))};
  if($('askWhy'))$('askWhy').onclick=function(){$('tutorBtn').click();var t=$('tAsk');if(t){t.value=ans===s.a?'Why is '+L[s.a]+' right, and what would make the others right?':'Why is it '+L[s.a]+' and not '+L[ans]+'?';t.focus()}};
  bindMark();
}
/* the Finish slide of one chapter: its checks, its sections, its key points; then the next chapter and its Practice */
function practiceSec(c){var m=null;QB.forEach(function(q){if(q.ch===c.id&&(m===null||q.sec<m))m=q.sec});return m}
function renderFinish(s){
  var c=curCh(),cks=chChecks(c),tot=cks.length,got=cks.filter(function(k){return cst(k)==='ok'}).length,tried=cks.filter(function(k){return k in first}).length,C=2*Math.PI*56;
  var missed=cks.filter(function(k){return cst(k)==='no'}),mk=chIdx(c).filter(function(k){return marked[k]&&missed.indexOf(k)<0}),items=missed.concat(mk).sort(function(a,b){return a-b});
  var head=!tot?'Chapter complete.':!tried?'You haven\'t tried the checks yet.':got===tot?'Every check right first time. Well done.':tried<tot?'Here\'s where you stand.':'Here\'s what to review.';
  var sub=!tot?'':!tried?'Answer the quick checks to see what to review.':(tried<tot?tried+' of '+tot+' checks answered. ':'')+(items.length?items.length+' item'+(items.length>1?'s':'')+' to review.':'Nothing left to review.');
  var h='<div style="display:flex;flex-direction:column;gap:6px"><span class="eyebrow">'+(tried||!tot?'Chapter '+c.num+' complete':'End of Chapter '+c.num)+'</span><h1 class="hero">'+head+'</h1></div><div class="fin"><div style="display:flex;flex-direction:column;gap:18px;min-width:0">';
  var unt=cks.filter(function(k){return !(k in first)});
  h+='<div class="card score">'+(tot?'<svg width="132" height="132" viewBox="0 0 132 132" role="img" aria-label="'+got+' of '+tot+' quick checks right first try"><circle cx="66" cy="66" r="56" fill="none" stroke="var(--track)" stroke-width="12"/><circle cx="66" cy="66" r="56" fill="none" stroke="var(--accent)" stroke-width="12" stroke-linecap="'+(got?'round':'butt')+'" stroke-dasharray="'+(tot?C*got/tot:0).toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-90 66 66)"/><text x="66" y="76" text-anchor="middle">'+got+'/'+tot+'</text></svg>':'')+'<div style="display:flex;flex-direction:column;gap:8px;flex:1;min-width:200px"><span style="font-size:19px;font-weight:700">'+(tot?got+' of '+tot+' right first try':'You have read every page')+'</span><span class="muted">'+sub+'</span><div class="ctl">'+(items.length?'<button id="revAll" class="go">Review '+items.length+'</button>':(!tried&&unt.length?'<button id="tryAll" class="go">Start the checks</button>':''))+(practiceSec(c)!=null?'<button id="thisPr" type="button">Practice Chapter '+c.num+'</button>':'')+'<button id="restart">Start this chapter again</button></div></div></div>';
  var rows='';c.secs.forEach(function(si){var cs=cks.filter(function(k){return S[k].s===si});if(!cs.length)return;var g=cs.filter(function(k){return cst(k)==='ok'}).length;
    rows+='<span>'+esc(secName(si))+'</span><div class="b"><i class="'+(g<cs.length?'mid':'')+'" style="width:'+(100*g/cs.length)+'%"></i></div><span class="mono muted" style="font-size:13px">'+g+'/'+cs.length+'</span>'});
  if(rows&&tried)h+='<div class="card"><span class="lbl">By section, right first try</span><div class="mast">'+rows+'</div></div>';
  h+='</div><div style="display:flex;flex-direction:column;gap:18px;min-width:0">';
  var nc=CH[c.idx+1],ps=practiceSec(c);
  if(nc){var st=chStat(nc),nps=practiceSec(nc);
    h+='<div class="card u1-next"><span class="lbl">Up next</span><span class="u1-next-t"><span class="u1-num" aria-hidden="true">'+nc.num+'</span><span>Chapter '+nc.num+', '+esc(nc.title)+'</span></span><span class="muted">'+(st.done?st.done+' of '+st.n+' slides seen so far.':st.n+' slides'+(chChecks(nc).length?', '+chChecks(nc).length+' quick checks':'')+'.')+'</span>'+
      '<div class="ctl"><button id="nextCh" class="go" type="button">'+(st.done?'Continue':'Start')+' Chapter '+nc.num+'</button>'+(nps!=null?'<button id="nextPr" type="button">Practice Chapter '+nc.num+'</button>':'')+'</div></div>'}
  else h+='<div class="card u1-next"><span class="lbl">'+(PETROL2?'The end of the course so far':'That was the last chapter')+'</span><span class="muted">Mix the questions from every chapter, or pick a chapter to go back to.</span><div class="ctl">'+(QB.length?'<button id="allPr" class="go" type="button">Practice every chapter</button>':'')+'<button id="allCh" type="button">All chapters</button></div></div>';
  if(items.length)h+='<div class="card rev"><span class="lbl">Review before the quiz</span>'+items.map(function(k){var s=S[k];return '<button data-rev="'+k+'"><span style="font-weight:600">'+(s.q||plain(title(s)))+'</span>'+(s.q&&cst(k)==='no'?'<span class="muted" style="font-size:14px">'+(s.o&&s.o[first[k]]!=null?'You chose '+s.o[first[k]]+'. ':'Not right the first time. ')+'Try it again.</span>':'<span style="font-size:13px;color:var(--amber-ink)">Marked</span>')+'</button>'}).join('')+'</div>';
  h+='<div class="card"><span class="lbl">Key points</span><ul>'+c.keyPoints.map(function(p){return '<li>'+p+'</li>'}).join('')+'</ul>'+(c.arSummary&&arOn?'<div class="ar-note" lang="ar" dir="rtl">'+c.arSummary+'</div>':'')+(c.reading?'<span class="muted" style="font-size:14px">Read: '+c.reading+'</span>':'')+(mdOK()?'<div class="u1-md"><button type="button" class="u1-link" data-md="down" data-mdch="'+c.id+'">Download Chapter '+c.num+' as Markdown</button><button type="button" class="u1-link" data-md="copy" data-mdch="'+c.id+'">Copy it</button><div class="u1-md-out" aria-live="polite"></div></div>':'')+'</div></div></div>';
  slideEl.innerHTML=h;
  mdBind(slideEl);
  function reopen(k){if(S[k].q){delete answers[k];delete fxr[k];delete pend[k];delete hintOpen[k];saveQ()}go(k)}
  slideEl.querySelectorAll('[data-rev]').forEach(function(b){b.onclick=function(){reopen(+b.dataset.rev)}});
  if($('revAll'))$('revAll').onclick=function(){reopen(items[0])};
  if($('tryAll'))$('tryAll').onclick=function(){go(unt[0])};
  if($('nextCh'))$('nextCh').onclick=function(){go(chResume(nc))};
  if($('nextPr'))$('nextPr').onclick=function(){openPractice(nc)};
  if($('thisPr'))$('thisPr').onclick=function(){openPractice(c)};
  if($('allPr'))$('allPr').onclick=function(){openPractice(null)};
  if($('allCh'))$('allCh').onclick=function(){openCourse()};
  $('restart').onclick=function(){chIdx(c).forEach(function(k){delete answers[k];delete fxr[k];delete seen[k];delete first[k];delete late[k];delete pend[k];delete hintOpen[k]});saveQ();store.set('seen',seen);go(c.first)};
}
/* Practice home on one chapter, a list of chapters, or (null) every chapter: qbank's chapter chips follow */
function openPractice(c){if(typeof QBK==='undefined'||!QBK||!QBK.home)return;closeCourse(true);var ids=c==null?[]:[].concat(c).map(function(x){return typeof x==='string'?x:x.id}).filter(function(x){return CHI[x]});QBK.home(ids)}
/* teaching system: optional "Builds on" / "Used later in" links from a chapter's lesson plan (tools/teaching.py, plan "links": true).
   Chapters without such a plan have no CHI[ch].teach, so their slides render exactly as before. */
function teachLinks(s){var c=CHI[s.ch],L=c&&c.teach&&c.teach.links&&c.teach.links[s.id];if(!L)return '';
  function one(g){var k=-1;for(var j=0;j<S.length;j++)if(S[j].gid===g){k=j;break}if(k<0)return '';var t=S[k].h||S[k].t||'';
    return '<a class="tk-link" href="#'+g.replace(':','-')+'">'+esc(String(t).replace(/<[^>]*>/g,''))+'</a>'}
  function row(lbl,arr){var a=(arr||[]).map(one).filter(Boolean);return a.length?'<p class="tk-links"><span class="tk-links-l">'+lbl+'</span> '+a.join('<span class="tk-sep">, </span>')+'</p>':''}
  return row('Builds on',L.on)+row('Used later in',L.later)}
function journeyHTML(s,pills){
  if(!WIDE()||s.q||s.qset||s.hero||SECLOC[s.s]<1)return '';
  var cc=curCh(),all=chIdx(cc),first=-1;for(var j=0;j<all.length;j++)if(S[all[j]].s===s.s){first=all[j];break}
  if(first!==i)return '';
  var segs=[],names=[];cc.secs.forEach(function(si){var idx=all.filter(function(k){return S[k].s===si});if(!idx.length)return;
    segs.push({go:idx[0],cur:si===s.s,done:idx.every(function(k){return seen[k]}),name:cc.secNames[SECLOC[si]]})});
  var n=segs.length,ci=-1;segs.forEach(function(g,k){if(g.cur)ci=k});if(ci<0)return '';
  if(pills)return '<nav class="journey jr-route" aria-label="Section route"><ol class="jr-list">'+segs.map(function(g,k){return '<li><button type="button" class="jr-pill'+(g.cur?' cur':'')+'" data-go="'+g.go+'" aria-label="'+(k+1)+' of '+n+': '+esc(g.name)+(g.cur?' (current)':'')+'"'+(g.cur?' aria-current="step"':'')+'>'+(false?'<span class="jr-tick" aria-hidden="true">\u2713</span>':'')+esc(g.name)+'</button></li>'}).join('')+'</ol></nav>';
  var out=segs.map(function(g,k){return '<button type="button" class="jr-seg'+(g.cur?' cur':g.done?' done':'')+'" data-go="'+g.go+'" title="'+esc(g.name)+'" aria-label="'+(k+1)+' of '+n+': '+esc(g.name)+(g.cur?' (current)':'')+'"'+(g.cur?' aria-current="step"':'')+'></button>'}).join('');
  return '<nav class="journey" aria-label="Chapter route"><div class="jr-bar">'+out+'</div><p class="jr-cap"><span class="jr-now">'+(ci+1)+' of '+n+' \u00b7 '+esc(segs[ci].name)+'</span></p></nav>'}
function renderSlide(s){
  var dg='';if(s.dg){var t=document.getElementById('dg-'+s.dg);if(t)dg=t.innerHTML}
  var h='<div class="slide-top"><span class="eyebrow">'+undot(s.t||'')+'</span>'+(s.hero?'':markBtn())+'</div><h1'+(s.hero?' class="hero"':'')+'>'+(s.h||'')+'</h1>'+journeyHTML(s,1)+srcLine(s);
  if(s.idea||s.ar)h+='<section class="card" aria-label="Concept">'+(s.hero?'':'<span class="lbl">The idea</span>')+'<div class="body">'+(s.idea||'')+'</div>'+arHTML(s.ar)+'</section>';
  /* 2026-12-16: a body with several top-level elements (a table plus a caption) is wrapped in one box, so the wide layout's right column holds it as one item instead of stacking each element on the same grid cell */
  var bb=s.after?'<div class="panel">'+(s.b||'')+'</div>'+dg:(s.b||'')+dg;if(bb){var bt=document.createElement('template');bt.innerHTML=bb;if(bt.content.children.length>1)bb='<div class="b-multi">'+bb+'</div>'}
  if(s.b||dg)h+=bb;
  if(s.ex)h+='<section class="card ex-card" aria-label="Example"><span class="lbl">Example</span><div class="body">'+s.ex+'</div></section>';
  if(s.key)h+='<p class="remember"><span class="rl">Remember</span><span class="rt">'+s.key+'</span></p>';
  h+=teachLinks(s);
  slideEl.innerHTML=h;bindMark();slideEl.querySelectorAll('.jr-pill').forEach(function(b){b.addEventListener('click',function(){go(+b.dataset.go)})});
  if(s.after&&AFTER[s.after])AFTER[s.after](s);
  holdGuess(s);
  requestAnimationFrame(ytop);setTimeout(ytop,400);
}
/* guess slides (2026-12-17): when a slide's figure holds a quiet guess row (web-live .wl-guess, panel or WL.guess), the
   Remember line, the Example card and any .after-guess block wait until the reader picks a guess or "Just run it", so
   nothing on the slide states the answer first. A slide answered once in this visit shows them at once on return.
   Slides without a guess row are untouched. The row may be drawn late (lazy panels), so a short-lived observer arms it. */
var GUESSED={},guessObs=null,guessT=0;
function guessReveal(){slideEl.querySelectorAll('.guess-held').forEach(function(e){e.classList.remove('guess-held')});
  slideEl.querySelectorAll('.guess-wait').forEach(function(e){e.remove()})}
function holdGuess(s){if(guessObs){guessObs.disconnect();guessObs=null}clearTimeout(guessT);delete slideEl.dataset.guessId;
  var id=s.gid||('s'+i);if(GUESSED[id]||s.q||s.qset)return;
  function arm(){if(!slideEl.querySelector('.wl-guess'))return false;
    var hid=slideEl.querySelectorAll('.remember,.ex-card,.after-guess');hid.forEach(function(e){e.classList.add('guess-held')});
    var r=slideEl.querySelector('.remember');
    if(r)r.insertAdjacentHTML('beforebegin','<p class="remember guess-wait"><span class="rl">Remember</span><span class="rt">Make your guess, or choose Just run it, to see the rule.</span></p>');
    slideEl.dataset.guessId=id;return true}
  if(arm())return;
  guessObs=new MutationObserver(function(){if(arm()){guessObs.disconnect();guessObs=null}});
  guessObs.observe(slideEl,{childList:true,subtree:true});guessT=setTimeout(function(){if(guessObs){guessObs.disconnect();guessObs=null}},6000)}
slideEl.addEventListener('click',function(ev){var t=ev.target;if(!t||!t.closest||!t.closest('.wl-gc button,.wl-justrun'))return;
  if(slideEl.dataset.guessId)GUESSED[slideEl.dataset.guessId]=1;guessReveal()});
/* phone polish: diagrams keep >= ~11px labels (scroll sideways instead of shrinking), scroll cue on anything wider than its box, capitalised feedback */
var MIN_LABEL=11;
function fitDiagrams(){slideEl.querySelectorAll('.dg svg').forEach(function(sv){if(sv.dataset.mw)return;var vb=sv.viewBox&&sv.viewBox.baseVal;if(!vb||!vb.width)return;
  var fs=[].map.call(sv.querySelectorAll('text'),function(t){return t.textContent.trim()?parseFloat(getComputedStyle(t).fontSize):0}).filter(function(x){return x>0}).sort(function(a,b){return a-b});
  var w=fs.length?Math.round(vb.width*Math.min(1,MIN_LABEL/fs[Math.floor(fs.length/2)])):0;sv.dataset.mw=w||'0';if(w)sv.style.minWidth=w+'px'})}
function xcue(el){var over=el.scrollWidth>el.clientWidth+4;el.classList.toggle('xs',over);if(!over){el.classList.remove('xl','xr');return}
  el.style.setProperty('--cw',el.clientWidth+'px');
  el.classList.toggle('xl',el.scrollLeft>4);el.classList.toggle('xr',el.scrollLeft+el.clientWidth<el.scrollWidth-4);
  if(!el._xb){el._xb=1;el.addEventListener('scroll',function(){xcue(el)},{passive:true})}}
function capFb(){slideEl.querySelectorAll('.ok-t,.no-t').forEach(function(sp){if(!/[.!?]$/.test(sp.textContent.trim()))return;var nx=sp.nextSibling;
  while(nx&&nx.nodeType===3&&!nx.data.trim())nx=nx.nextSibling;
  if(nx&&nx.nodeType===1&&!/^(CODE|PRE|BR)$/.test(nx.tagName)){var t=nx.firstChild;while(t&&t.nodeType===3&&!t.data.trim())t=t.nextSibling;nx=t&&t.nodeType===3?t:null}
  if(nx&&nx.nodeType===3){var m=nx.data.match(/^(\s*)([a-z])/);if(m)nx.data=m[1]+m[2].toUpperCase()+nx.data.slice(m[0].length)}})}
/* vertical cue for a column that scrolls inside itself (the wide layout's sticky right column): classes ys (it scrolls), yt (more above),
   yb (more below); the course CSS draws a soft fade at the cut edge only while there is more to see */
function ycue(el){var over=el.scrollHeight>el.clientHeight+4;el.classList.toggle('ys',over);el.classList.toggle('yt',over&&el.scrollTop>4);el.classList.toggle('yb',over&&el.scrollTop+el.clientHeight<el.scrollHeight-4);
  if(!el._yb){el._yb=1;el.addEventListener('scroll',function(){ycue(el)},{passive:true});['wheel','touchstart','pointerdown','keydown'].forEach(function(t){el.addEventListener(t,function(){el._yu=1},{passive:true})})}}
function ycols(){[].forEach.call(slideEl.children,function(e){var o=getComputedStyle(e).overflowY;if(o==='auto'||o==='scroll')ycue(e);else if(e.classList.contains('ys'))e.classList.remove('ys','yt','yb')})}
/* a new slide's right column starts at its top, even if a panel scrolled it while building (until the student scrolls it) */
function ytop(){[].forEach.call(slideEl.children,function(e){if(!e._yu&&e.scrollTop)e.scrollTop=0})}
function polish(){fitDiagrams();slideEl.querySelectorAll('.dg,.tbl,table,pre.code').forEach(xcue);ycols();capFb()}
var _pq=0;function polishSoon(){if(_pq)return;_pq=requestAnimationFrame(function(){_pq=0;polish();updCue()})}
new MutationObserver(polishSoon).observe(slideEl,{childList:true,subtree:true});
window.addEventListener('resize',function(){polishSoon();slideEl.querySelectorAll('.box[data-body]').forEach(function(b){var p=b.parentNode;if(p&&p._fit)p._fit()})});
/* "Try it" cue when the interactive panel starts below the fold */
var cueDone={};
function updCue(){var c=$('tryCue');if(!c)return;var s=S[i],p=slideEl.querySelector('.panel');
  if(!p||s.q||s.finish||cueDone[i]){c.hidden=true;return}
  var r=p.getBoundingClientRect(),nb=document.querySelector('.nav').getBoundingClientRect().top;
  /* the cue floats above the nav, so it shows only while the panel is still wholly below the fold: it never covers the panel */
  if(r.top<nb){cueDone[i]=1;c.hidden=true}else c.hidden=false}
$('tryCue').onclick=function(){var p=slideEl.querySelector('.panel');if(!p)return;var hh=document.querySelector('.top').offsetHeight;cueDone[i]=1;$('tryCue').hidden=true;
  window.scrollTo({top:window.scrollY+p.getBoundingClientRect().top-hh-14,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
window.addEventListener('scroll',function(){if(!$('tryCue').hidden||!cueDone[i])updCue()},{passive:true});
function render(){
  var s=S[i];seen[i]=1;store.set('seen',seen);store.set('pos',i);
  slideEl.className='slide anim';
  if(s.q)renderCheck(s);else if(s.finish)renderFinish(s);else renderSlide(s);
  typeset(slideEl);
  arBtn.setAttribute('aria-pressed',arOn);
  /* progress, crumb and Next are scoped to the current chapter; Next at a chapter's end leads into the next chapter */
  var c=chOf(i),segs='';c.secs.forEach(function(si){var idx=chIdx(c).filter(function(k){return S[k].s===si});if(!idx.length)return;var done=idx.filter(function(k){return k<=i}).length;segs+='<span class="seg'+(si===s.s?' cur':'')+'" style="flex:'+idx.length+'" title="'+esc(secName(si))+'"><i style="width:'+(100*done/idx.length)+'%"></i></span>'});
  document.querySelector('.prog .bar').innerHTML=segs;
  setCrumb(c.name);$('pnum').textContent=(i-c.first+1)+' / '+(c.last-c.first+1);
  var nk1=stepTo(i,1),nx=nk1===i?null:S[nk1],nxc=nx&&nx.ch!==s.ch?CHI[nx.ch]:null;
  $('prev').disabled=i===0;$('next').disabled=i===S.length-1;$('next').textContent=nxc?'Next chapter':nx&&nx.finish?'Finish':'Next';
  $('nextName').textContent=!nx?'':nxc?'Next: Chapter '+nxc.num+', '+nxc.name:'Next: '+hTitle(nx);
  if(typeof tutorSysFor==='function')TUTOR_SYS=tutorSysFor(c);
  $('kbdHint').hidden=!!store.get('kbd',0);
  var mid=document.querySelector('.nav .mid'),jm=$('jrMid');if(!jm){jm=document.createElement('span');jm.id='jrMid';jm.className='jr-mid';jm.hidden=true;mid.appendChild(jm)}
  var jh='';jm.innerHTML=jh;jm.hidden=!jh;mid.classList.toggle('has-jr',!!jh);
  jm.querySelectorAll('.jr-seg').forEach(function(b){b.addEventListener('click',function(){go(+b.dataset.go)})});
  if(PETROL)petrolBar(c);
  drawSide();if(!sheet.hidden)drawSheet();
  var cur=side.querySelector('[aria-current="true"]');if(cur&&cur.scrollIntoView)cur.scrollIntoView({block:'nearest'});
  slideHooks();
  polishSoon();
}
/* systems/reading and other plug-ins: after-render hooks and a say on Back/Next (registry.js onSlide, onNav) */
var navDir=1;
/* look-petrol only (design/looks/petrol.css): the slide count sits in the bottom bar, the progress line under the top bar jumps to a
   section, and a slide pressed with the pointer moves in from the side it comes from. A slide reached with a key appears at once. */
var PETROL=document.documentElement.classList.contains('look-petrol')||COURSE.ui===2;/* course.json "ui": 2 = the same behaviour on any look (db321 on desk) */
/* petrol: a figure that fits the window stays beside its text while the text scrolls (.fig-stick); a taller one scrolls with the slide */
var figRO=null;
function petrolFig(){if(!window.ResizeObserver)return;if(figRO)figRO.disconnect();
  figRO=new ResizeObserver(function(es){es.forEach(function(e){var t=e.target;t.classList.toggle('fig-stick',t.offsetHeight>0&&t.offsetHeight<innerHeight-160)})});
  [].forEach.call(slideEl.children,function(e){if(!e.matches('.slide-top,h1,.q-src,.card,.remember,.tk-links,.journey'))figRO.observe(e)})}
/* petrol: an address like #ch6-create is also the id of that slide's figure, so the browser scrolls to the figure on load. Start at the title. */
if(PETROL)window.addEventListener('load',function(){if(history.scrollRestoration)history.scrollRestoration='manual';[0,60,250].forEach(function(ms){setTimeout(function(){if(!petrolUsed)window.scrollTo(0,0)},ms)})});
/* the load event waits for the web fonts, the jump to the figure does not: undo that jump as it happens */
if(PETROL)window.addEventListener('scroll',function(){if(!petrolUsed&&performance.now()<2500&&window.scrollY>0&&/^#ch/.test(location.hash))window.scrollTo(0,0)},{passive:true});
var petrolUsed=false;['wheel','touchstart','keydown','pointerdown'].forEach(function(k){window.addEventListener(k,function(){petrolUsed=true},{passive:true,once:true})});
function petrolBar(c){petrolFig();var b=document.querySelector('.nav:not(.qp-nav) .in');if(b)b.setAttribute('data-n',(i-c.first+1)+' of '+(c.last-c.first+1));
  var segs=document.querySelectorAll('.prog .bar .seg'),n=0;c.secs.forEach(function(si){var idx=chIdx(c).filter(function(k){return S[k].s===si});if(!idx.length)return;var e=segs[n++];if(e)e.onclick=function(){go(idx[0])}})}
function petrolMove(){var ev=window.event;if(!slideEl.animate||spReduce()||(ev&&ev.type==='keydown'))return;
  slideEl.animate([{opacity:0,transform:'translateX('+(navDir*18)+'px)'},{opacity:1,transform:'none'}],{duration:200,easing:'cubic-bezier(.23,1,.32,1)'})}
function slideHooks(){var H=U1.hooks;if(!H)return;H.slide.forEach(function(fn){try{fn({el:slideEl,s:S[i],dir:navDir,next:$('next'),nextName:$('nextName')})}catch(e){try{console.error('slide hook',e)}catch(_){}}})}
/* short path (course.json home.short = {chapter:[slide ids]}): the same slides, but Next and Back pass over the ones not listed.
   Quick checks, the first and the last slide always stay. Off by default; a course without the list has no switch. */
var SHORTS=COURSE.home&&COURSE.home.short||null;
function shortOn(c){return !!(SHORTS&&SHORTS[c.id]&&store.get('short',0))}
function listed(k){var s=S[k],c=chOf(k);return !!s.q||!!s.finish||k===c.first||SHORTS[c.id].indexOf(s.id)>=0}
function inShort(k){return !shortOn(chOf(k))||listed(k)}
function stepTo(k,d){var j=k+d;while(S[j]&&!inShort(j))j+=d;return S[j]?j:k}
function shortHTML(c){if(!SHORTS||!SHORTS[c.id])return '';var on=shortOn(c),all=chIdx(c).length,n=chIdx(c).filter(listed).length;
  return '<button type="button" class="u1-short" data-short aria-pressed="'+on+'"><i aria-hidden="true"></i><span><b>Short path</b><small>'+(on?n+' of '+all+' slides. The grey ones are skipped.':'The methods, the comparisons and every check: '+n+' of '+all+' slides')+'</small></span></button>'}
function stepNav(d){var H=U1.hooks;if(H&&!S[i].q)for(var k=0;k<H.nav.length;k++){try{if(H.nav[k](d))return}catch(e){}}go(stepTo(i,d))}
function go(k){if(k<0||k>=S.length)return;closeCourse(true);if(typeof QBK!=='undefined'&&QBK&&QBK.isOpen&&QBK.isOpen())QBK.close(true);if(k!==i&&!store.get('kbd',0))store.set('kbd',1);var mv=k!==i;navDir=k<i?-1:1;i=k;render();window.scrollTo({top:0});if(PETROL&&mv)petrolMove()}
$('prev').onclick=function(){stepNav(-1)};$('next').onclick=function(){stepNav(1)};
document.addEventListener('keydown',function(e){var t=e.target.tagName;if(t==='INPUT'||t==='TEXTAREA'||t==='SELECT')return;if(document.documentElement.classList.contains('lay-wide')&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!(e.target.isContentEditable)){var kk=(e.key||'').toLowerCase(),ix=-1;if(/^[a-h]$/.test(kk))ix=kk.charCodeAt(0)-97;else if(/^[1-8]$/.test(kk))ix=+kk-1;
  if(ix>=0){var qs=document.querySelector('.slide .qwrap');var os=qs?qs.querySelectorAll('.opts .opt'):[];if(os.length&&ix<os.length&&!os[ix].disabled){e.preventDefault();os[ix].click();try{os[ix].focus({preventScroll:true})}catch(_){}return}}}
  if(e.key==='Escape'&&!sheet.hidden)closeSheet();if(e.key==='Escape'&&!document.getElementById('tutor').hidden)document.getElementById('tClose').click();if(S[i].q&&!(i in answers)&&/^[1-8]$/.test(e.key)){var ob=slideEl.querySelectorAll('.opt')[+e.key-1];if(ob&&!ob.disabled)ob.click();return}if(e.key==='\\'&&window.innerWidth>=900){toggleRail();return}if(e.key==='ArrowRight')stepNav(1);if(e.key==='ArrowLeft')stepNav(-1)});

/* ===================== the course as Markdown (task 21) =====================
   tools/build.py embeds tools/export_md.py's pieces as MDX (gzip + base64, ~200 KB in the page instead of ~500 KB of text);
   they are unpacked only when a link is pressed. mdAssemble and mdFix are the page twins of export_md.assemble and fix, so the
   copy or download is byte for byte the exporter's file (tests/test_export_action.py). Course page footer: Copy course as
   Markdown, Download, and the current chapter only; the Finish slide: this chapter only. */
var _mdP=null;
function mdOK(){return typeof MDX!=='undefined'&&!!MDX&&!!MDX.gz&&typeof DecompressionStream==='function'}
function mdGet(){if(_mdP)return _mdP;var bin=atob(MDX.gz),u=new Uint8Array(bin.length);for(var j=0;j<bin.length;j++)u[j]=bin.charCodeAt(j);
  _mdP=new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text().then(JSON.parse);_mdP.catch(function(){_mdP=null});return _mdP}
function mdFix(s){return s.replace(/\u00a0/g,' ').replace(/\s*\u2014\s*/g,', ').replace(/(\d)\u2013(?=\d)/g,'$1-').replace(/\s+\u2013\s+/g,', ').replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim()}
function mdAssemble(P,chid){var full;
  if(!chid)full=P.courseHead+'\n\n'+P.order.map(function(c){return P.ch[c].body}).join('\n\n')+P.practiceIntro+P.order.map(function(c){return P.ch[c].practice}).join('\n\n');
  else{var x=P.ch[chid];full=x.head+'\n\n'+x.body+'\n\n## Practice: book questions\n\n'+x.practice}
  return mdFix(full)+'\n'}
function mdName(chid){return (MDX&&MDX.name||COURSE.id)+'-'+(chid||'course')+'.md'}
function mdKB(chid){var b=MDX&&MDX.bytes&&MDX.bytes[chid||'course'];return b?Math.round(b/1024)+' KB':''}
function mdText(chid){return mdGet().then(function(P){return mdAssemble(P,chid)})}
/* out: an element for the result line (and the select-and-copy fallback when the clipboard is refused) */
function mdCopy(chid,out){out.innerHTML='<p class="muted">Preparing the Markdown…</p>';
  mdText(chid).then(function(t){function show(){out.innerHTML='<p class="muted">Select all of this and copy it ('+mdKB(chid)+'):</p><textarea class="in u1-cp-ta" readonly rows="4"></textarea>';var ta=out.querySelector('textarea');ta.value=t;ta.focus();ta.select()}
    try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){out.innerHTML='<p>Copied '+mdKB(chid)+' of Markdown. Paste it into another AI chat or your notes.</p>'},show);else show()}catch(e){show()}},
  function(){out.innerHTML='<p class="no-t">The Markdown could not be unpacked in this browser.</p>'})}
function mdDownload(chid,out){out.innerHTML='<p class="muted">Preparing the file…</p>';
  mdText(chid).then(function(t){var url=URL.createObjectURL(new Blob([t],{type:'text/markdown;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download=mdName(chid);document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url)},4000);
    out.innerHTML='<p>Downloading <b>'+esc(mdName(chid))+'</b> ('+mdKB(chid)+'). If nothing arrives, use Copy instead.</p>'},
  function(){out.innerHTML='<p class="no-t">The Markdown could not be unpacked in this browser.</p>'})}
function mdLinksHTML(cc){if(!mdOK())return '';return '<div class="u1-md" aria-label="Export"><button type="button" class="u1-link" data-md="copy">Copy course as Markdown</button><button type="button" class="u1-link" data-md="down">Download as Markdown</button>'+
  (CH.length>1?'<button type="button" class="u1-link" data-md="down" data-mdch="'+cc.id+'">Chapter '+cc.num+' only</button>':'')+'<span class="u1-s">The whole course as text, '+mdKB()+', for another AI or your notes</span><div class="u1-md-out" aria-live="polite"></div></div>'}
function mdBind(host){var out=host.querySelector('.u1-md-out');if(!out)return;host.querySelectorAll('[data-md]').forEach(function(b){b.onclick=function(){var ch=b.dataset.mdch||null;if(b.dataset.md==='copy')mdCopy(ch,out);else mdDownload(ch,out)}})}

/* ===================== course page: Continue and Practice on top, a card per chapter, moving progress at the foot =====================
   A real page (#home) with its own history entry, so the browser Back button leaves it. Tapping a chapter resumes it where it was
   left; when that changes chapter, a toast offers the way back to the slide you came from. */
var CHEV='<svg class="u1-chev" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg>';
var CHL='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3.5 5.5 8l4.5 4.5"/></svg>';
var cpBack=null;
function setCrumb(here){var b=$('crumbBtn'),l=$('lname'),open=$('course')&&!$('course').hidden;
  if(b){b.textContent=COURSE.code;b.hidden=open}var sl=document.querySelector('.u1-sl');if(sl)sl.hidden=open;
  if(l)l.textContent=open?COURSE.code:here}
function qbDone(c){var R=DB.getJ(COURSE.key+':qb',{})||{},n=0,d=0,bad=0;QB.forEach(function(q){if(c&&q.ch!==c.id)return;n++;var r=R[q.id]&&R[q.id].r;if(r)d++;if(r==='no'||r==='half'||(r==='ok'&&R[q.id].gs&&COURSE.qb&&COURSE.qb.guessMark))bad++});return {n:n,d:d,bad:bad}}
/* SWE 316 (wide layout) chapter cards: what the chapter answers, how much reading is left, what Practice holds, two actions.
   Every number shown is one a student acts on: minutes left (plan the session), next slide (what Continue opens), to review (what to fix). */
function WIDE(){return document.documentElement.classList.contains('lay-wide')}
function ccSub(c){var s=S[c.first];if(!s||!s.hero||!s.h)return '';var h=plain(s.h).trim(),m=h.match(/^([^:]{2,40}):\s+(.+)$/);
  if(m&&c.title.toLowerCase().indexOf(m[1].toLowerCase())===0)h=m[2].charAt(0).toUpperCase()+m[2].slice(1);return h}
function ccMin(n){var m=Math.max(5,Math.round(n*0.9/5)*5);return m<60?m+' min':(Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':''))}
/* a tiny structure glyph per chapter, drawn like the deck's class diagrams (boxes with a name bar, hollow triangles, diamonds).
   Picked by a word in the chapter title, so a chapter without a match simply shows none. */
var CCG=(function(){
  function bx(x,y,w,h,f){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="1.5"'+(f?' class="f"':'')+'/>'+(h>9?'<path d="M'+x+' '+(y+5)+'h'+w+'"/>':'')}
  function ln(d,c){return '<path d="'+d+'"'+(c?' class="'+c+'"':'')+'/>'}
  function tri(x,y){return '<path d="M'+(x-3)+' '+(y+4.5)+'L'+x+' '+y+'L'+(x+3)+' '+(y+4.5)+'Z" class="h"/>'}
  function dia(x,y){return '<path d="M'+x+' '+y+'l2.6 3.2L'+x+' '+(y+6.4)+'l-2.6-3.2Z" class="h"/>'}
  return {
   open:bx(22,2,20,14)+tri(32,16)+ln('M32 20.5V25M14 25H50M14 25v4M50 25v4')+bx(6,29,16,12)+bx(42,29,16,12)+'<rect x="24" y="29" width="16" height="12" rx="1.5" class="d"/>'+ln('M32 25v4','d'),
   singleton:bx(20,10,22,22)+ln('M42 16c12 0 12 16 0 16','a')+'<path d="M45 29.5l-3 2.5 3.4 2" class="a"/>'+'<circle cx="31" cy="24" r="2.2" class="dot"/>',
   composite:bx(24,2,16,12)+dia(32,14)+ln('M32 20.4V24M12 24H52M12 24v4M32 24v4M52 24v4')+bx(5,28,14,11)+bx(25,28,14,11,1)+bx(45,28,14,11),
   state:'<circle cx="14" cy="14" r="7"/><circle cx="50" cy="14" r="7" class="f"/><circle cx="32" cy="36" r="7"/>'+ln('M21.5 12h21','a')+ln('M47 20.5 37 31','a')+ln('M27 31 17 20.5','a')+'<path d="M40 9.8l2.6 2.2-2.6 2.2M38.4 28.8l-1.6 2.6-2.4-1.6M16.8 23.6l.4-3.1 2.9.6" class="a"/>',
   strategy:bx(2,14,16,14)+dia(18,21)+ln('M23.2 21H32')+bx(32,2,22,12)+tri(43,14)+ln('M43 18.5V24M34 24H52M34 24v4M52 24v4')+bx(27,28,14,12,1)+bx(45,28,14,12),
   observer:bx(4,14,18,16,1)+ln('M22 22 40 8M22 22H40M22 22l18 14','a')+bx(40,2,18,11)+bx(40,16.5,18,11)+bx(40,31,18,11),
   facade:'<rect x="30" y="4" width="30" height="36" rx="3" class="d"/>'+bx(34,8,10,8)+bx(47,10,10,8)+bx(36,20,10,8)+bx(48,23,9,8)+bx(37,31,10,6)+bx(14,14,14,16,1)+ln('M2 22h10','a')+'<path d="M9.5 19.5 12 22l-2.5 2.5" class="a"/>',
   command:bx(2,14,14,14)+ln('M16 21h6','a')+bx(22,15,18,12,1)+ln('M40 21h6','a')+bx(46,14,16,14)+'<path d="M19.6 18.6 22 21l-2.4 2.4M43.6 18.6 46 21l-2.4 2.4" class="a"/>',
   graph:'<circle cx="6" cy="22" r="4"/><circle cx="24" cy="8" r="4"/><circle cx="24" cy="36" r="4" class="f"/><circle cx="42" cy="22" r="4"/><circle cx="57" cy="22" r="3"/>'+ln('M9.4 19.7 20.6 10.3M9.4 24.3 20.6 33.7M27.4 10.3 38.6 19.7M27.4 33.7 38.6 24.3M46 22h8','a'),
   logic:bx(6,2,52,40)+ln('M6 13h52M19 2v40M32 2v40M45 2v40','s')+'<rect x="45.6" y="13.6" width="11.8" height="8.6" class="d"/>',
   template:bx(18,1,28,22)+ln('M22 11h18M22 15h12','s')+ln('M22 19h16','d')+tri(32,23)+ln('M32 27.5V31')+bx(22,31,20,11,1),
   review:'<rect x="14" y="10" width="36" height="28" rx="2.5" class="b"/><rect x="10" y="6" width="36" height="28" rx="2.5" class="b"/><rect x="6" y="2" width="36" height="28" rx="2.5"/>'+ln('M12 10h18M12 15h24M12 20h14','s')+'<path d="M28 19l3 3 6-7" class="ok"/>',
   /* web course (SWE 363): each a picture of the chapter's core model. Chosen by course.json "glyphs" ({"ch4":"convert",...}), not by title */
   convert:'<rect x="1" y="13" width="32" height="16" rx="2"/><text x="17" y="24" class="t">"5"+1</text>'+ln('M35 21h6','a')+'<path d="M38.6 18.6 41 21l-2.4 2.4" class="a"/><rect x="43" y="13" width="20" height="16" rx="2" class="f"/><text x="53" y="24" class="t">"51"</text>',
   tree:bx(23,2,18,13,1)+'<circle cx="36.5" cy="11" r="1.8" class="dot"/>'+ln('M32 15v6M11 21h42M11 21v6M32 21v6M53 21v6')+bx(3,27,16,12)+bx(24,27,16,12)+bx(45,27,16,12),
   pipe:ln('M1 18h7','a')+'<path d="M5.6 15.6 8 18l-2.4 2.4" class="a"/><rect x="10" y="9" width="5" height="18" rx="1.5"/><rect x="20" y="9" width="5" height="18" rx="1.5"/><rect x="30" y="9" width="5" height="18" rx="1.5"/>'+ln('M15 18h5M25 18h5M35 18h7')+'<path d="M39.6 15.6 42 18l-2.4 2.4" class="a"/>'+bx(43,10,19,16,1)+ln('M52.5 26v12H4','d')+'<path d="M6.4 35.6 4 38l2.4 2.4" class="a"/>',
   docs:bx(2,15,14,13)+'<rect x="44" y="10" width="17" height="21" rx="2" class="b"/><rect x="40" y="6" width="17" height="21" rx="2" class="b"/><rect x="36" y="2" width="17" height="21" rx="2"/>'+ln('M40 8h6M42 12h7M42 16h5','s')+ln('M18 18h16','a')+'<path d="M31.6 15.6 34 18l-2.4 2.4" class="a"/>'+ln('M34 27H18','d')+'<path d="M20.4 24.6 18 27l2.4 2.4" class="a"/>',
   stack:bx(1,12,14,18)+bx(26,12,14,18)+'<path d="M48 14c0-3 14-3 14 0v14c0 3-14 3-14 0z"/><path d="M48 14c0 3 14 3 14 0"/>'+ln('M15 21h11M40 21h8')+'<rect x="16.5" y="18" width="8" height="6" rx="3" class="f"/>'}})();
var PETROL2=COURSE.ui===2;/* ui 2: a check's figure and its feedback share the right column */
var ARTS=COURSE.ui===2&&U1.homeArt||null;/* ui 2: the course brings its own drawings for the home */
function ccGlyph(c){if(ARTS)return ARTS.small(c.id);var t=(c.title+' '+(c.short||'')).toLowerCase(),g=typeof COURSE!=='undefined'&&COURSE&&COURSE.glyphs,k=g&&Object.prototype.hasOwnProperty.call(g,c.id)?(CCG[g[c.id]]?g[c.id]:''):/open-closed|coupling/.test(t)?'open':/singleton/.test(t)?'singleton':/composite/.test(t)?'composite':/\bstate\b/.test(t)?'state':/strategy/.test(t)?'strategy':/observer/.test(t)?'observer':/facade/.test(t)?'facade':/command/.test(t)?'command':/template/.test(t)?'template':/review/.test(t)?'review':'';
  return k?'<svg class="u1-cc-g" viewBox="0 0 64 44" width="64" height="44" aria-hidden="true">'+CCG[k]+'</svg>':''}
function ccHTML(c,cur){var st=chStat(c),qb=qbDone(c),k=cur?i:chResume(c),left=st.n-st.done,rev=/review/i.test(c.id+' '+(c.short||'')),sub=ccSub(c),
    nbad=chChecks(c).filter(function(x){return cst(x)==='no'}).length,nx=-1,j,ok=qb.d-qb.bad;
  for(j=k;j<=c.last;j++)if(!seen[j]){nx=j;break}if(nx<0)for(j=c.first;j<k;j++)if(!seen[j]){nx=j;break}
  var go=st.done===0?'Start':left===0?'Read again':'Continue',gk=st.done===0?c.first:nx>=0?nx:k;
  function stat(lbl,big,of,bar,foot,al){return '<div class="u1-cc-s"><span class="u1-cc-l">'+lbl+'</span><span class="u1-cc-v">'+big+'<span class="u1-cc-of">'+of+'</span></span>'+
    '<span class="u1-cc-bar" role="img" aria-label="'+esc(al)+'">'+bar+'</span><span class="u1-cc-f">'+(foot||'&nbsp;')+'</span></div>'}
  function seg(p,cl){return p>0?'<i class="'+cl+'" style="width:'+p.toFixed(1)+'%"></i>':''}
  var L=st.done===0?stat('Learn',st.n,' slides',seg(0,'d'),'about '+ccMin(st.n),st.n+' slides, none read yet'):
        stat('Learn',st.done,' of '+st.n,seg(100*st.done/st.n,'d'),left?'about '+ccMin(left)+' left':'All read',st.done+' of '+st.n+' slides read')+'';
  if(nbad)L=L.replace('<span class="u1-cc-f">','<span class="u1-cc-f"><span class="rv">'+nbad+' check'+(nbad>1?'s':'')+' to redo</span> ');
  var P=qb.n?(qb.d===0?stat('Practice',qb.n,' questions',seg(0,'ok'),'',qb.n+' questions, none tried'):
        stat('Practice',qb.d,' of '+qb.n,seg(100*ok/qb.n,'ok')+seg(100*qb.bad/qb.n,'no'),qb.bad?'<span class="rv">'+qb.bad+' to review</span>':qb.d===qb.n?'All right':'',qb.d+' of '+qb.n+' questions answered, '+qb.bad+' to review')):'';
  if(rev)return examCC(c,st,left,go,gk,nx,sub,cur);
  return '<section class="u1-cc'+(cur?' cur':'')+(rev?' u1-cc-exam':'')+(left===0&&st.n?' u1-cc-fin':'')+'" aria-labelledby="ccT'+c.id+'">'+
    '<div class="u1-cc-hd"><div class="u1-cc-tx"><span class="u1-cc-n">'+(rev?(c.exam==='Not on the final'?'Midterm chapters':'Before the exam'):'Chapter '+c.num)+(c.exam?'<span class="u1-cc-exm">'+esc(c.exam)+'</span>':'')+(cur?'<span class="u1-cc-here">Reading now</span>':'')+'</span>'+
    '<h3 class="u1-cc-t" id="ccT'+c.id+'">'+esc(c.title)+'</h3></div>'+ccGlyph(c)+'</div>'+(sub?'<p class="u1-cc-q">'+esc(sub)+'</p>':'')+
    '<div class="u1-cc-m">'+L+P+'</div>'+
    (st.done&&left&&nx>=0?'<p class="u1-cc-nx"><span>Next</span>'+esc(hTitle(S[nx]))+'</p>':'')+
    '<div class="u1-cc-a"><button type="button" class="u1-cc-go" data-cgo="'+gk+'" aria-label="'+go+' Chapter '+c.num+', '+esc(c.title)+'">'+go+CHEV+'</button>'+
    (qb.n?'<button type="button" class="u1-cc-pr" data-cpr="'+c.id+'" aria-label="Practice Chapter '+c.num+(qb.bad?', '+qb.bad+' to review':'')+'">Practice'+CHEV+'</button>':'')+'</div></section>'}
/* SWE 316 exam-eve review card (design/ux/CARDS-AUDIT.md, "Exam-eve review card"): the review is a route through the whole course
   in one sitting, so the card shows that route. Left: what it is, time, one Start/Continue. Right: its stops (the chapter's sections),
   each a link to its first slide, ticked when read, the next stop marked, so "what comes next" sits in place instead of a squeezed line. */
function examCC(c,st,left,go,gk,nx,sub,cur){
  var stops=c.secs.map(function(si){var idx=chIdx(c).filter(function(k){return S[k].s===si});return {si:si,idx:idx}}).filter(function(x){return x.idx.length&&!x.idx.every(function(k){return S[k].hero})});
  var nxs=st.done&&left&&nx>=0?S[nx].s:-1;
  var r=stops.map(function(x,j){var d=x.idx.filter(function(k){return seen[k]}).length,done=d===x.idx.length,isN=x.si===nxs,nm=esc(secName(x.si));
    return '<li class="u1-ex-i'+(done?' done':'')+(isN?' next':'')+'"><button type="button" data-cgo="'+(isN?nx:x.idx[0])+'" aria-label="'+nm+', '+(done?'read':isN?'next':x.idx.length+' slide'+(x.idx.length>1?'s':''))+'">'+
      '<i class="u1-ex-d" aria-hidden="true">'+(done?'<svg viewBox="0 0 12 12" width="12" height="12"><path d="M3 6.2 5.1 8.3 9 4"/></svg>':'')+'</i><span class="u1-ex-t">'+nm+'</span>'+
      (isN?'<span class="u1-ex-nx">Next</span>':'<span class="u1-ex-n">'+x.idx.length+' slide'+(x.idx.length>1?'s':'')+'</span>')+'</button></li>'}).join('');
  var meta=st.done===0?'<b>'+st.n+'</b> slides, about '+ccMin(st.n):left?'<b>'+st.done+'</b> of '+st.n+' read, about '+ccMin(left)+' left':'<b>All '+st.n+'</b> read';
  return '<section class="u1-cc u1-cc-exam'+(cur?' cur':'')+(left===0&&st.n?' u1-cc-fin':'')+'" aria-labelledby="ccT'+c.id+'">'+
    '<div class="u1-ex-l"><div class="u1-cc-hd">'+ccGlyph(c)+'<div class="u1-cc-tx"><span class="u1-cc-n">Before the exam'+(cur?'<span class="u1-cc-here">Reading now</span>':'')+'</span>'+
    '<h3 class="u1-cc-t" id="ccT'+c.id+'">'+esc(c.title)+'</h3></div></div>'+(sub?'<p class="u1-cc-q">'+esc(sub)+'</p>':'')+
    '<div class="u1-ex-m"><span class="u1-ex-v">'+meta+'</span><span class="u1-cc-bar" role="img" aria-label="'+st.done+' of '+st.n+' slides read">'+(st.done?'<i class="d" style="width:'+(100*st.done/st.n).toFixed(1)+'%"></i>':'')+'</span></div>'+
    '<button type="button" class="u1-ex-go" data-cgo="'+gk+'" aria-label="'+go+' the '+esc(c.title)+'">'+(go==='Start'?'Start the review':go==='Continue'?'Continue the review':'Read it again')+CHEV+'</button></div>'+
    '<div class="u1-ex-r"><span class="u1-cc-l" id="exR'+c.id+'">The route, '+stops.length+' stops</span><ol aria-labelledby="exR'+c.id+'">'+r+'</ol></div></section>'}
/* a slide's name on Home and in "Next": a quick check is called that, its authoring title ("Check, Parameters") is not a heading */
function hTitle(s){var t=plain(title(s));if(!s.q)return t;t=t.replace(/^(quick\s+)?check\b\s*[,:]?\s*/i,'').trim()||plain(secName(s.s));return 'Quick check: '+t.charAt(0).toUpperCase()+t.slice(1)}
/* right, to review, rest: the same bar as the chapter cards */
function hBar(d,bad,n){function p(x,c){return x>0?'<i class="'+c+'" style="width:'+(100*x/n).toFixed(1)+'%"></i>':''}return '<span class="u1-prbar" aria-hidden="true">'+(n?p(d-bad,'ok')+p(bad,'no'):'')+'</span>'}
/* round 4: name and count on one line, what it is and what waits for review under them, the bar last; the row says it opens */
function hRow(attr,name,sub,d,bad,n,unit){return '<button type="button" class="u1-prow" '+attr+'><b>'+esc(name)+'</b><em><b>'+d+'</b> of '+n+(d?'':(unit?' '+unit:''))+'</em><span class="u1-s">'+esc(sub)+'</span>'+(bad?'<span class="u1-prv">'+bad+' to review</span>':'')+hBar(d,bad,n)+'</button>'}
/* course.json home.layout "split" (2026-12-23, design/looks/petrol.css): one panel that says where to go on, beside the chapters as
   plain rows. Same data-cgo / data-cpr buttons and ids as courseHTML, so openCourse binds both pages the same way. */
function splitHTML(){var HM=COURSE.home,cc=curCh(),s=S[i],st0=chStat(cc),qa=qbDone(null),fresh=i===cc.first&&st0.done<2;
  function bar(c,cur){return '<span class="hs-bar" aria-hidden="true">'+c.secs.map(function(si){var idx=chIdx(c).filter(function(k){return S[k].s===si});if(!idx.length)return '';
    var d=idx.filter(function(k){return seen[k]}).length;return '<i style="flex:'+idx.length+'"><b style="width:'+(100*d/idx.length).toFixed(1)+'%"></b></i>'}).join('')+'</span>'}
  var rows=CH.map(function(c){var st=chStat(c),qb=qbDone(c),cur=c===cc,k=cur?i:chResume(c),left=st.n-st.done,sub=ccSub(c),nbad=chChecks(c).filter(function(x){return cst(x)==='no'}).length,
      len=st.done===0?st.n+' slides, about '+ccMin(st.n):left?st.done+' of '+st.n+' slides read':'All '+st.n+' slides read';
    return '<li class="hs-c'+(cur&&!fresh?' cur':'')+'"><button type="button" class="hs-cm" data-cgo="'+(st.done?k:c.first)+'"><span class="hs-n">'+esc(String(c.num))+'</span><span class="hs-x"><b class="hs-t">'+esc(c.title)+'</b>'+(sub&&sub!==c.title?'<span class="hs-q">'+esc(sub)+'</span>':'')+
      '<span class="hs-m">'+len+(nbad?', <span class="rv">'+nbad+' check'+(nbad>1?'s':'')+' to redo</span>':'')+'</span>'+(st.done?bar(c,cur):'')+'</span></button>'+
      (qb.n?'<button type="button" class="hs-p" data-cpr="'+c.id+'" aria-label="Practice Chapter '+esc(String(c.num))+', '+qb.d+' of '+qb.n+' answered'+(qb.bad?', '+qb.bad+' to review':'')+'"><b>Practice</b><span>'+(qb.d?qb.d+' of '+qb.n:qb.n+' question'+(qb.n>1?'s':''))+'</span>'+(qb.bad?'<span class="rv">'+qb.bad+' to review</span>':'')+'</button>':'')+'</li>'}).join('');
  return '<div class="hs"><section class="hs-a"><div class="hs-hd"><h1 id="cpTitle" tabindex="-1">'+esc(COURSE.title)+'</h1>'+(HM.lead?'<p class="hs-lead">'+esc(HM.lead)+'</p>':'')+'</div><div class="hs-art" aria-hidden="true"></div>'+
    '<button type="button" class="hs-go" data-cgo="'+i+'"><span class="hs-go-x"><span class="hs-go-k">'+(fresh?'Start with Chapter ':'Continue Chapter ')+esc(String(cc.num))+(fresh?'':', slide '+(i-cc.first+1)+' of '+st0.n)+'</span><b>'+esc(hTitle(s))+'</b></span>'+CHEV+'</button></section>'+
    '<section class="hs-b" aria-labelledby="hsCh"><h2 id="hsCh">Chapters</h2><ol class="hs-l">'+rows+'</ol>'+
    (qa.n?'<button type="button" class="hs-all" data-cpr="all"><b>Practice every chapter</b><span>'+(qa.d?qa.d+' of '+qa.n+' answered':qa.n+' questions')+(qa.bad?', <span class="rv">'+qa.bad+' to review</span>':'')+'</span>'+CHEV+'</button>':'')+
    '<div class="u1-cp-sync"><button type="button" class="u1-link" id="cpMove" aria-expanded="false" aria-controls="cpSync">Move your progress to another device</button>'+
    '<div id="cpSync" hidden><p class="muted">Your progress is saved in this browser. Copy it here and paste it into the other browser or device.</p><div class="ctl"><button type="button" id="cpCopy">Copy my progress</button><button type="button" id="cpReset">Reset my progress</button><button type="button" id="cpPaste">Paste progress</button></div><div id="cpOut" aria-live="polite"></div></div></div>'+mdLinksHTML(cc)+'</section></div>'}
function courseHTML(){if(COURSE.home&&COURSE.home.layout==='split')return splitHTML();var cc=curCh(),s=S[i],qa=qbDone(null),st0=chStat(cc);
  var segs='';cc.secs.forEach(function(si){var idx=chIdx(cc).filter(function(k){return S[k].s===si});if(!idx.length)return;var done=idx.filter(function(k){return k<=i}).length;segs+='<span class="seg'+(si===s.s?' cur':'')+'" style="flex:'+idx.length+'"><i style="width:'+(100*done/idx.length)+'%"></i></span>'});
  /* optional course.json "home" (SWE 363): {lead, next, practice:{title,row,sub}}; a course without it renders exactly as before */
  var HM=COURSE.home||null,hsi=cc.secs.indexOf(s.s),nk=i+1<=cc.last?i+1:-1;
  var h='<h1 id="cpTitle" tabindex="-1">'+esc(COURSE.title)+'</h1>'+(HM&&HM.lead?'<p class="u1-lead">'+esc(HM.lead)+'</p>':'')+'<div class="u1-cp-top">'+
   /* Continue: which chapter, the slide's name, how far, one action; the chapter's glyph is the picture */
   '<button type="button" class="u1-card u1-hero" data-cgo="'+i+'"><span class="u1-hx"><span class="u1-w">Chapter '+cc.num+', '+esc(String(cc.short||cc.title))+'</span><span class="u1-t">'+esc(hTitle(s))+'</span></span>'+(ARTS?'<span class="u1-art">'+ARTS.big(cc.id)+'</span>':ccGlyph(cc))+
   '<span class="u1-hp"><span class="bar u1-bar" aria-hidden="true">'+segs+'</span><span class="u1-s">Slide '+(i-cc.first+1)+' of '+st0.n+'</span></span>'+
   '<span class="u1-hf"><span class="btn primary">'+(i===cc.first&&st0.done<2?'Start':'Continue')+'</span>'+(HM&&HM.next&&nk>=0?'<span class="u1-hnx">Next: <b>'+esc(hTitle(S[nk]))+'</b></span>':'<span class="u1-hnx">'+esc(secName(s.s))+'</span>')+'</span></button>';
  /* booklet sets (course.json qb.booklets): the card becomes a group of rows, one button per row; without a set it is unchanged */
  var bks=qa.n&&HM&&HM.practice&&typeof QBK!=='undefined'&&QBK&&QBK.booklets?QBK.booklets():[];
  /* mock finals (course.json qb.mocks): one more row, only when a mock exists */
  var mks=qa.n&&HM&&HM.practice&&typeof QBK!=='undefined'&&QBK&&QBK.mocks?QBK.mocks():[];
  if(qa.n&&HM&&HM.practice&&(bks.length||mks.length)){var hp2=HM.practice,hb=hp2.booklets||{},bt={n:0,d:0,bad:0};bks.forEach(function(b){bt.n+=b.n;bt.d+=b.d;bt.bad+=b.bad});
   h+='<div class="u1-card u1-prac u1-prx u1-prxg" role="group" aria-labelledby="cpPrT"><span class="u1-pt" id="cpPrT">'+esc(hp2.title||'Practice')+'</span>'+
    hRow('data-cpr="all"',hp2.row||'All questions',hp2.sub||'',qa.d,qa.bad,qa.n,'questions')+
    (bks.length?hRow('data-cbk="'+(bks.length===1?esc(bks[0].id):'')+'"',hb.row||'Booklet sets',hb.sub||(bks.length===1?'One app, then questions on it':bks.length+' apps, each with its questions'),bt.d,bt.bad,bt.n,bks[0].unit?bks[0].unit+'s':'questions'):'')+
    (mks.length?(function(){var hm=hp2.mocks||{},m0=mks[0],run=mks.filter(function(m){return m.ph==='read'||m.ph==='q'})[0],lt=mks.filter(function(m){return m.last}).sort(function(a,b){return b.last.at-a.last.at})[0];
     return '<button type="button" class="u1-prow" data-cmk="'+(mks.length===1?esc(m0.id):'')+'"><b>'+esc(hm.row||(mks.length===1?'Mock final':'Mock finals'))+'</b><span class="u1-s">'+esc(hm.sub||(mks.length===1?m0.n+' questions on one app, timed like the final':mks.length+' timed mocks of the final'))+'</span><em>'+(run?'In progress':lt?'Last '+lt.last.sc+' of '+lt.last.n:'Not taken')+'</em></button>'})():'')+'</div>'}
  else if(qa.n&&HM&&HM.practice){var hp=HM.practice;h+='<button type="button" class="u1-card u1-prac u1-prx" data-cpr="all"><span class="u1-pt">'+esc(hp.title||'Practice')+'</span><span class="u1-prow"><b>'+esc(hp.row||'All questions')+'</b><span class="u1-s">'+esc(hp.sub||'')+'</span><em'+(qa.bad?' class="rv"':'')+'>'+(qa.bad?qa.bad+' to review':qa.d+' of '+qa.n)+'</em></span></button>'}
  else if(qa.n)h+='<button type="button" class="u1-card u1-prac" data-cpr="all"><span class="u1-pt">Practice</span><span class="u1-s">'+(document.documentElement.classList.contains('lay-wide')?'Questions from every chapter':'Book questions from every chapter')+'</span><span class="u1-big'+(qa.bad?' rv':'')+'">'+(qa.bad?qa.bad+' to review':qa.d+' of '+qa.n+' done')+'</span><span class="u1-s">'+(qa.bad?qa.d+' of '+qa.n+' done':qa.d<qa.n?(qa.n-qa.d)+' not tried yet':'All answered')+'</span></button>';
  h+='</div><h2 class="u1-h2">Chapters</h2><div class="u1-chs'+(WIDE()?' u1-ccg':'')+'">';
  if(WIDE())CH.forEach(function(c){h+=ccHTML(c,c===cc)});else
  CH.forEach(function(c){var st=chStat(c),qb=qbDone(c),cur=c===cc,k=cur?i:chResume(c),nbad=chChecks(c).filter(function(x){return cst(x)==='no'}).length;
    h+='<section class="u1-card u1-chc'+(cur?' cur':'')+'" aria-label="Chapter '+c.num+'"><button type="button" class="u1-chm" data-cgo="'+k+'"><span class="u1-num">'+c.num+'</span><span class="u1-cx"><b>'+esc(c.title)+'</b><span class="u1-s">'+(st.done?st.done+' of '+st.n+' slides seen':'Not started, '+st.n+' slides')+(nbad?'<span class="rv">'+nbad+' check'+(nbad>1?'s':'')+' to review</span>':'')+'</span></span>'+CHEV+'<span class="u1-pbar" aria-hidden="true"><i style="width:'+(st.n?100*st.done/st.n:0).toFixed(1)+'%"></i></span></button>'+
      (qb.n?'<button type="button" class="u1-chp" data-cpr="'+c.id+'"><span>Practice</span><span class="u1-s">'+qb.d+' of '+qb.n+' questions'+(qb.bad?'<span class="rv">'+qb.bad+' to review</span>':'')+'</span></button>':'')+'</section>'});
  h+='</div><div class="u1-cp-sync"><button type="button" class="u1-link" id="cpMove" aria-expanded="false" aria-controls="cpSync">Move your progress to another device</button>'+
    '<div id="cpSync" hidden><p class="muted">Your progress is saved in this browser. Copy it here and paste it into the other browser or device.</p><div class="ctl"><button type="button" id="cpCopy">Copy my progress</button><button type="button" id="cpReset">Reset my progress</button><button type="button" id="cpPaste">Paste progress</button></div><div id="cpOut" aria-live="polite"></div></div></div>'+mdLinksHTML(cc);
  return h}
function backToast(from){[].forEach.call(document.querySelectorAll('.toast'),function(t){t.remove()});var fc=chOf(from),tc=chOf(i);if(fc===tc)return;
  var ts=document.createElement('div');ts.className='toast u1-toast';ts.setAttribute('role','status');ts.innerHTML='<span>Chapter '+tc.num+', where you left off</span><button type="button">Back to Chapter '+fc.num+'</button>';document.body.appendChild(ts);
  ts.querySelector('button').onclick=function(){ts.remove();go(from)};setTimeout(function(){if(!ts.isConnected)return;ts.classList.add('out');setTimeout(function(){ts.remove()},400)},9000)}
function openCourse(o){o=o||{};var d=$('course');if(!d)return;[].forEach.call(document.querySelectorAll('.toast'),function(t){t.remove()});
  var was=!d.hidden;if(!was)cpBack=document.activeElement;
  $('courseBody').innerHTML=courseHTML();d.hidden=false;document.body.classList.add('u1-cp-open');try{closeSheet()}catch(e){}setCrumb('');
  if(!was&&o.hist!=='none'){try{if(location.hash!=='#home')history.pushState({u1c:1},'','#home');else history.replaceState({u1c:1},'','#home')}catch(e){}}
  var b=$('courseBody');
  b.querySelectorAll('[data-cgo]').forEach(function(x){x.onclick=function(){var k=+x.dataset.cgo,from=i,qo=typeof QBK!=='undefined'&&QBK&&QBK.isOpen&&QBK.isOpen();closeCourse(true);if(k===i&&!qo){setHash();window.scrollTo({top:0});return}go(k);backToast(from)}});
  b.querySelectorAll('[data-cpr]').forEach(function(x){x.onclick=function(){openPractice(x.dataset.cpr==='all'?null:CHI[x.dataset.cpr])}});
  b.querySelectorAll('[data-cmk]').forEach(function(x){x.onclick=function(){openPractice(null);if(x.dataset.cmk)QBK.mock(x.dataset.cmk);else{var sc=document.querySelector('.qp-mks');if(sc)sc.scrollIntoView({block:'start'})}}});
  b.querySelectorAll('[data-cbk]').forEach(function(x){x.onclick=function(){openPractice(null);if(x.dataset.cbk)QBK.booklet(x.dataset.cbk);else{var sc=document.querySelector('.qp-bks');if(sc)sc.scrollIntoView({block:'start'})}}});
  mdBind(b);
  $('cpMove').onclick=function(){var sy=$('cpSync'),on=sy.hidden;sy.hidden=!on;this.setAttribute('aria-expanded',String(on))};
  $('cpCopy').onclick=function(){var t=u1Export(),out=$('cpOut');
    function show(){out.innerHTML='<p class="muted">Select all of this and copy it:</p><textarea class="in u1-cp-ta" readonly rows="4"></textarea>';var ta=out.querySelector('textarea');ta.value=t;ta.focus();ta.select()}
    try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){out.innerHTML='<p>Copied. Paste it into <b>Paste progress</b> on the other copy.</p>'},show);else show()}catch(e){show()}};
  $('cpReset').onclick=function(){var me=this;if(!me.dataset.arm){me.dataset.arm=1;me.textContent='Click again to erase all progress';setTimeout(function(){if(me.isConnected){delete me.dataset.arm;me.textContent='Reset my progress'}},5000);return}
    DB.set=function(){};var pre='u1:'+COURSE.id+':',ks=[];try{for(var j=0;j<localStorage.length;j++){var k=localStorage.key(j);if(k&&k.indexOf(pre)===0)ks.push(k)}ks.forEach(function(k){localStorage.removeItem(k)})}catch(e){}
    $('cpOut').innerHTML='<p>Progress erased ('+ks.length+' items). Reloading…</p>';setTimeout(function(){location.replace(location.href.split('#')[0])},700)};
  $('cpPaste').onclick=function(){var out=$('cpOut');out.innerHTML='<label class="lbl" for="cpIn">Paste the copied progress here</label><textarea class="in u1-cp-ta" id="cpIn" rows="4"></textarea><div class="ctl"><button type="button" class="go" id="cpApply">Add it to this copy</button></div>';
    $('cpIn').focus();$('cpApply').onclick=function(){try{var n=u1Import($('cpIn').value.trim());out.innerHTML='<p>Added '+n+' saved item'+(n===1?'':'s')+'. Reloading…</p>';setTimeout(function(){location.reload()},700)}catch(e){out.insertAdjacentHTML('beforeend','<p class="no-t">'+esc(e.message||'That did not work.')+'</p>')}}};
  if(!was)window.scrollTo({top:0});var t=$('cpTitle');if(t&&!was)try{t.focus({preventScroll:true})}catch(e){}}
/* silent: leaving for another page (a slide, Practice); otherwise Esc, which steps back like the browser */
function closeCourse(silent){var d=$('course');if(!d||d.hidden)return;d.hidden=true;document.body.classList.remove('u1-cp-open');
  var qo=typeof QBK!=='undefined'&&QBK&&QBK.isOpen&&QBK.isOpen();setCrumb(qo?'Practice':curCh().name);setHash();
  if(silent!==true&&cpBack&&cpBack.focus&&document.contains(cpBack))try{cpBack.focus({preventScroll:true})}catch(e){}cpBack=null}
$('crumbBtn').onclick=function(e){e.preventDefault();openCourse()};
document.addEventListener('keydown',function(e){if($('course').hidden||e.key!=='Escape')return;var tu=$('tutor');if(tu&&!tu.hidden)return;e.preventDefault();e.stopPropagation();closeCourse()},true);
window.addEventListener('popstate',function(e){var st=e.state;if(st&&st.u1c)openCourse({hist:'none'});else closeCourse(true)});

/* ===================== router: one place for #hash links =====================
   #home  #ch4  #ch4-<slide id>  #practice (every chapter)  #practice-ch4  #practice-ch4-ch6  #mixed (the mixed queue)  #q-P4-5
   Only [A-Za-z0-9-] after the #. A slide change replaces the hash (replaceState), so the back button keeps qbank's history. */
function hashFor(){if($('course')&&!$('course').hidden)return 'home';
  if(typeof QBK!=='undefined'&&QBK&&QBK.isOpen&&QBK.isOpen()){var r=QBK.route();if(r.p==='q')return r.sc&&r.sc.t==='mix'?'mixed':'q-'+r.id;if(r.p==='sec'){var c=chOfSec(r.s);return 'practice'+(c?'-'+c.id:'')}
    var cs=QBK.chapters?QBK.chapters():{all:true};return 'practice'+(cs.all?'':'-'+cs.ids.join('-'))}
  var s=S[i];return s.ch+'-'+s.id}
function setHash(){var h='#'+hashFor();if(location.hash===h)return;try{var st=history.state;/* a slide must not keep the course page's mark, or Back would open Home instead of it */if(st&&st.u1c&&h!=='#home')st=null;history.replaceState(st,'',h)}catch(e){}}
function slideFromHash(h){h=String(h||'').replace(/^#/,'');var m=/^([a-z][a-z0-9]*)(?:-([a-z0-9-]+))?$/.exec(h);if(!m||!CHI[m[1]])return null;var c=CHI[m[1]];
  if(m[2]==null)return chResume(c);var k=IDX[c.id+':'+m[2]];return k==null?chResume(c):k}
function routeTo(h){h=String(h||'').replace(/^#/,'');if(!h||!/^[A-Za-z0-9-]+$/.test(h))return false;
  if(h==='home'||h==='course'){openCourse();return true}
  var pr=/^practice((?:-[a-z][a-z0-9]*)*)$/.exec(h);if(pr){var ids=pr[1].split('-').filter(function(x){return CHI[x]});openPractice(ids.length?ids:null);return true}
  if(h==='mixed'){if(typeof QBK!=='undefined'&&QBK&&QBK.mixed){closeCourse();QBK.mixed()}return true}
  var q=/^q-([A-Za-z0-9-]+)$/.exec(h);if(q){if(typeof QBK!=='undefined'&&QBK&&QBK.items&&QBK.items.some(function(x){return x.id===q[1]})){closeCourse();QBK.openItem(q[1]);return true}return false}
  var k=slideFromHash(h);if(k==null)return false;
  if(k!==i||document.body.classList.contains('practice')||!$('course').hidden)go(k);else setHash();return true}
/* the Practice side calls this when it opens a page, so the course page never sits on top of it */
function u1Leave(){closeCourse(true);[].forEach.call(document.querySelectorAll('.u1-toast'),function(t){t.remove()})}
/* the hash comes from the event: qbank's popstate handler may already have closed Practice and replaced the URL */
window.addEventListener('hashchange',function(e){var h='#'+String(e.newURL||location.href).split('#').slice(1).join('#');if(h==='#'+hashFor())return;routeTo(h)});

/* ===================== theme: one button flips light and dark =====================
   Starts from the system theme (no saved choice = follow prefers-color-scheme). A tap saves "light" or "dark" in u1:prefs.theme;
   the head script applies it before first paint. The switch is a circular reveal from the button (View Transitions API), a short
   colour cross-fade where that API is missing, and instant with prefers-reduced-motion. */
var DARKQ=window.matchMedia?matchMedia('(prefers-color-scheme: dark)'):null;
function isDark(){var t=document.documentElement.getAttribute('data-theme');return t?t==='dark':!!(DARKQ&&DARKQ.matches)}
function themeUI(){var d=isDark();
  [$('themeBtn'),$('themeBtn2')].forEach(function(b){if(!b)return;b.setAttribute('aria-pressed',String(d));b.title=d?'Switch to the light theme':'Switch to the dark theme';var sp=b.querySelector('span');if(sp)sp.textContent=d?'Light theme':'Dark theme'});
  var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=d?'#141518':'#FFFFFF'}
function setTheme(t,from){var root=document.documentElement;if(t===(isDark()?'dark':'light'))return;
  function apply(){root.setAttribute('data-theme',t);themeUI()}
  store.set('theme',t);
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce){apply();return}
  if(document.startViewTransition&&from&&from.getBoundingClientRect){var r=from.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
    root.style.setProperty('--vt-x',x+'px');root.style.setProperty('--vt-y',y+'px');root.style.setProperty('--vt-r',Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))+'px');
    root.classList.add('u1-vt');
    try{var tr=document.startViewTransition(apply);tr.finished.then(function(){root.classList.remove('u1-vt')},function(){root.classList.remove('u1-vt')});return}catch(e){root.classList.remove('u1-vt')}}
  root.classList.add('u1-fade');apply();setTimeout(function(){root.classList.remove('u1-fade')},420)}
function flipTheme(e){setTheme(isDark()?'light':'dark',e&&e.currentTarget)}
if($('themeBtn'))$('themeBtn').onclick=flipTheme;
if($('themeBtn2'))$('themeBtn2').onclick=flipTheme;
if(DARKQ){var _tq=function(){if(!document.documentElement.getAttribute('data-theme'))themeUI()};if(DARKQ.addEventListener)DARKQ.addEventListener('change',_tq);else if(DARKQ.addListener)DARKQ.addListener(_tq)}
themeUI();
