/* web-live: linked prose. Slide text can drive the figure on the same slide, and the figure lights the text.
   In the text: <span data-wl="line:3">...</span>, "lines:3-5", "line:server.js:12", "step:2", "run",
   "act:click #add", "act:type #name Sara", "msg:2", "file:server.js". With several figures on one slide, prefix the
   figure's id: "p2:line:3" (figures are p1, p2... in slide order, or the id given as o.id). No prefix = the first figure.
   Hover or keyboard focus previews line, lines and msg (a tap toggles them on a phone); click, Enter or Space does
   step, run, act and file. The figure lights every span whose target is active (the current step, its lines, the
   newest request), so the reader sees which sentence explains what is happening.
   Nothing runs unless the slide has [data-wl] spans. ctl = {mark(file, spec) / unmark(), step(n), run(), act(s), msg(n, on), file(name)} */
function wlParseLink(v){var m=/^(?:(p\d+|[a-z][\w-]*):)?(line|lines|step|run|act|msg|file)(?::([\s\S]*))?$/.exec(String(v||'').trim());
  if(!m)return null;var r={pid:m[1]||null,kind:m[2],arg:m[3]==null?'':m[3]};
  if(r.kind==='line'||r.kind==='lines'){var mm=/^(?:(.+):)?(\d+(?:\s*-\s*\d+)?(?:\s*,\s*\d+(?:\s*-\s*\d+)?)*)$/.exec(r.arg);if(!mm)return null;r.file=mm[1]||null;r.spec=mm[2];r.set=wlLineSet(mm[2])}
  if(r.kind==='step'||r.kind==='msg')r.n=+r.arg;
  return r}
function wlLink(host,ctl,o){var scope=host.closest&&(host.closest('.slide')||host.closest('#slide'));if(!scope)return {light:function(){}};
  var spans=[].slice.call(scope.querySelectorAll('[data-wl]'));if(!spans.length)return {light:function(){}};
  var roots=[].slice.call(scope.querySelectorAll('.wl,.wlb')),me=host.querySelector('.wl,.wlb'),idx=roots.indexOf(me)+1,pid='p'+idx;
  var mine=[];
  spans.forEach(function(sp){var L=wlParseLink(sp.getAttribute('data-wl'));if(!L)return;
    if(L.pid?(L.pid!==pid&&L.pid!==o.id):idx!==1)return;
    sp._wlL=L;mine.push(sp);sp.classList.add('wl-link');if(!sp.hasAttribute('tabindex'))sp.tabIndex=0;
    var preview=L.kind==='line'||L.kind==='lines'||L.kind==='msg',on=false;
    if(!preview)sp.setAttribute('role','button');
    function show(){if(L.kind==='msg')ctl.msg(L.n,true);else ctl.mark(L.file,L.spec);sp.classList.add('wl-lit');on=true}
    function hide(){if(!on)return;on=false;if(L.kind==='msg')ctl.msg(L.n,false);else ctl.unmark();sp.classList.remove('wl-lit');light(last)}
    function act(){if((L.kind==='run'||L.kind==='act')&&host.querySelector('.wl-locked')){var lh=host.querySelector('.wl-lockhint');if(lh){lh.classList.remove('wl-nudge');void lh.offsetWidth;lh.classList.add('wl-nudge')}return}
      if(L.kind==='step')ctl.step(L.n);else if(L.kind==='run')ctl.run();else if(L.kind==='act')ctl.act(L.arg);else if(L.kind==='file')ctl.file(L.arg)}
    if(preview){sp.addEventListener('mouseenter',show);sp.addEventListener('mouseleave',hide);sp.addEventListener('focus',show);sp.addEventListener('blur',hide);
      sp.addEventListener('click',function(e){if(e.pointerType==='mouse')return;on?hide():show()})}
    else{sp.addEventListener('click',act);sp.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();act()}})}});
  /* figure -> text: st = {step (1-based), lines (set), file, msg} */
  var last={};
  function light(st){last=st||{};mine.forEach(function(sp){var L=sp._wlL,hit=false;
      if(L.kind==='step')hit=L.n===last.step;
      else if(L.kind==='msg')hit=L.n===last.msg;
      else if((L.kind==='line'||L.kind==='lines')&&last.lines&&(!L.file||L.file===last.file))hit=Object.keys(L.set).some(function(k){return last.lines[k]});
      else if(L.kind==='file')hit=last.file===L.arg&&last.fileLit;
      sp.classList.toggle('wl-lit',hit)})}
  return {light:light,count:mine.length}}
