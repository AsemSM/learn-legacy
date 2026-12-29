/* ===== boot: swipe, first render, deep link or resume toast ===== */
(function(){var x0=null,y0=null,t0=0;var m=document.querySelector('.main');
m.addEventListener('touchstart',function(e){if(e.target.closest('input,textarea,select,svg,.choice,.ctl,.opts,pre,.tbl,table'))return x0=null;var t=e.touches[0];x0=t.clientX;y0=t.clientY;t0=Date.now()},{passive:true});
m.addEventListener('touchend',function(e){if(x0===null)return;var t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;x0=null;if(Date.now()-t0<600&&Math.abs(dx)>70&&Math.abs(dy)<45){go(dx<0?i+1:i-1)}},{passive:true});})();
/* a #ch4-<slide> link opens that slide straight away; #home, #practice... wait for qbank's practice view (it builds itself on the next tick) */
var _hash=location.hash&&/^#[A-Za-z0-9-]+$/.test(location.hash)?location.hash:'',_deep=_hash?slideFromHash(_hash):null;
/* the resume toast shows when the page opens where the student left off (a reload keeps the slide in the hash, which counts as resuming) */
var _resume=(_deep==null&&!_hash)||_deep===i?i:0;
if(_deep!=null)i=_deep;
render();
if(_hash&&_deep==null)setTimeout(function(){if(!routeTo(_hash))setHash()},0);
/* course.json home.open = 'home': a visit without a link to a place opens on the course page (its Continue card holds the last slide);
   a reload keeps its slide in the hash and stays there */
var _home=!_hash&&!!(COURSE.home&&COURSE.home.open==='home');
if(_home){try{history.replaceState({u1c:1},'','#home')}catch(e){}openCourse()}
if(_resume>0&&!_home){var rc=chOf(_resume),ts=document.createElement('div');ts.className='toast';ts.innerHTML='<span>Picked up where you left off</span><button>Start over</button>';document.body.appendChild(ts);
  ts.querySelector('button').onclick=function(){ts.remove();go(rc.first)};setTimeout(function(){ts.classList.add('out');setTimeout(function(){ts.remove()},400)},5000)}
if(window.MathJax&&MathJax.startup&&MathJax.startup.promise)MathJax.startup.promise.then(function(){typeset(slideEl)});
window.__u1={S:S,CH:CH,go:go,cur:function(){return i},route:routeTo,hashFor:hashFor,store:store,DB:DB,migrate:MIGRATE,calc:CALC,calcNS:CALC_NS,course:COURSE};
