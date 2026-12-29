/* ui-palette / theme picker (course.json home.looks, 2026-12-23). A course that lists its themes gets this picker in place of the
   plain select and the sun and moon button: one button that opens a panel with a small picture of each theme. A course without
   home.looks keeps the select and its list exactly as they were (palette.js).
   home.looks: any of "glass-dark", "glass-light", "grey-light", "grey-dark", "work", in the order to show. The first is the start.
   A theme here is a look and a light or dark side together, so data-theme is always set and never left to the device. That also
   avoids the old fault where Classic grey mixed light surfaces with dark theme text when no side had been chosen. */
(function(){
var L=typeof COURSE!=='undefined'&&COURSE&&COURSE.home&&COURSE.home.looks;if(!L||!L.length)return;
var root=document.documentElement;if(!root.classList||!root.classList.contains('look-desk'))return;
/* pal, side, name, and the colours of the small picture: page, light 1, light 2, panel, edge, text, figure, action, browser bar */
var ALL={
 'glass-dark':{n:'Dark glass',pal:'aglass',t:'dark',c:['#07080C','#2F4272','#12494C','rgba(255,255,255,.09)','rgba(255,255,255,.34)','#E8EAF0','#9CC8F4','#ECECF0','#020203']},
 'glass-light':{n:'Light glass',pal:'aglass',t:'light',c:['#E9EEF6','#AFCBF7','#BFE3E6','rgba(255,255,255,.78)','#FFFFFF','#23262D','#2A6DB4','#0A66DD','#EDF0F5']},
 'grey-light':{n:'Classic light',pal:'classic',t:'light',c:['#FFFFFF','#FFFFFF','#FFFFFF','#F2F4F6','#CDD3DA','#15181C','#2D6593','#2E4A66','#FFFFFF']},
 'grey-dark':{n:'Classic dark',pal:'classic',t:'dark',c:['#121316','#121316','#121316','#1E2025','#3A3E46','#ECEDEE','#8FBBE3','#2F6AD0','#121316']},
 'work':{n:'Workbench',pal:'work',t:'dark',c:['#1B3630','#1B3630','#1B3630','#264740','#54766A','#F1F5EC','#9DCBF6','#F2935A','#11211D']}};
var ids=L.filter(function(k){return ALL[k]});if(!ids.length)return;
var K='u1:'+COURSE.id+':look',cur=null,pop=null,from=null;
function saved(){try{var v=localStorage.getItem(K);return ids.indexOf(v)>=0?v:null}catch(e){return null}}
function art(k){var c=ALL[k].c,g='tp-'+k;
 return '<svg viewBox="0 0 148 92" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="'+g+'a" cx=".1" cy=".1" r=".85"><stop offset="0" stop-color="'+c[1]+'"/><stop offset="1" stop-color="'+c[1]+'" stop-opacity="0"/></radialGradient>'+
  '<radialGradient id="'+g+'b" cx="1" cy=".6" r=".7"><stop offset="0" stop-color="'+c[2]+'"/><stop offset="1" stop-color="'+c[2]+'" stop-opacity="0"/></radialGradient></defs>'+
  '<rect width="148" height="92" fill="'+c[0]+'"/><rect width="148" height="92" fill="url(#'+g+'a)"/><rect width="148" height="92" fill="url(#'+g+'b)"/>'+
  (k==='work'?'<path d="M0 18.5h148M0 37.5h148M0 56.5h148M0 75.5h148M37.5 0v92M74.5 0v92M111.5 0v92" stroke="#CFE8D8" stroke-opacity=".12"/>':'')+
  '<g fill="'+c[5]+'"><rect x="12" y="13" width="46" height="6" rx="1.5"/><rect x="12" y="28" width="50" height="3" rx="1" opacity=".55"/><rect x="12" y="35" width="44" height="3" rx="1" opacity=".55"/><rect x="12" y="42" width="48" height="3" rx="1" opacity=".55"/></g>'+
  '<rect x="11" y="53" width="44" height="7" fill="#F2CF4A"/>'+
  '<g fill="'+c[3]+'" stroke="'+c[4]+'"><rect x="80.5" y="12.5" width="56" height="50" rx="'+(k==='work'?1:/glass/.test(k)?8:3)+'"/></g>'+
  '<g fill="none" stroke="'+c[6]+'" stroke-width="1.6"><rect x="87" y="22" width="15" height="18" rx="1.5"/><rect x="115" y="34" width="15" height="18" rx="1.5"/><path d="M87 27.5h15M115 39.5h15M102 32h6v12h7"/></g>'+
  '<rect x="104" y="72" width="32" height="11" rx="'+(k==='work'?1:/glass/.test(k)?5.5:3)+'" fill="'+c[7]+'"/></svg>'}
function meta(){var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=ALL[cur].c[8]}
function show(k){var a=ALL[k];cur=k;root.setAttribute('data-pal',a.pal);root.setAttribute('data-theme',a.t);
 if(typeof themeUI==='function')try{themeUI()}catch(e){}meta();
 [].forEach.call(document.querySelectorAll('.tp-btn'),function(b){b.setAttribute('aria-label','Theme: '+a.n+'. Change it');b.title='Theme: '+a.n;b.firstChild.innerHTML=dot(k);b.children[1].innerHTML='<small>Theme</small> '+a.n;0});
 if(pop)[].forEach.call(pop.querySelectorAll('[role=radio]'),function(b){var on=b.dataset.k===k;b.setAttribute('aria-checked',String(on));b.tabIndex=on?0:-1})}
/* the button carries the theme's own colours: page, figure and action */
function dot(k){var c=ALL[k].c;return '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.4" fill="'+c[0]+'"/><path d="M10 1.6a8.4 8.4 0 0 1 0 16.8z" fill="'+c[6]+'"/><circle cx="10" cy="10" r="3.1" fill="#F2CF4A"/><circle cx="10" cy="10" r="8.4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>'}
function keep(k){try{localStorage.setItem(K,k);var p=JSON.parse(localStorage.getItem('u1:prefs')||'{}')||{};p.theme=ALL[k].t;localStorage.setItem('u1:prefs',JSON.stringify(p))}catch(e){}
 if(typeof store!=='undefined'&&store&&store.set)try{store.set('theme',ALL[k].t)}catch(e){}}
function pick(k,el){if(k===cur)return;keep(k);
 if(!el||!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches){show(k);return}
 /* the new theme opens as a circle from the picture that was pressed (the switch of engine.js setTheme) */
 var r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,s=root.style;
 s.setProperty('--vt-x',x+'px');s.setProperty('--vt-y',y+'px');s.setProperty('--vt-r',Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))+'px');root.classList.add('u1-vt');
 function end(){root.classList.remove('u1-vt')}
 try{document.startViewTransition(function(){show(k)}).finished.then(end,end)}catch(e){end();show(k)}}
function place(){if(!pop||!from)return;var r=from.getBoundingClientRect(),sm=innerWidth<=600;pop.classList.toggle('tp-sm',sm);
 if(sm){pop.style.top='';pop.style.right='';return}pop.style.top=Math.round(r.bottom+10)+'px';pop.style.right=Math.max(12,Math.round(innerWidth-r.right-8))+'px'}
function close(back){if(!pop)return;var p=pop,f=from;pop=null;from=null;p.remove();var v=document.querySelector('.tp-veil');if(v)v.remove();
 [].forEach.call(document.querySelectorAll('.tp-btn'),function(b){b.setAttribute('aria-expanded','false')});document.removeEventListener('pointerdown',out,true);if(back&&f&&f.isConnected)f.focus()}
/* Esc belongs to the panel while it is open: heard before the page behind it (home, sheet, Practice) can act on it */
function esc(e){if(pop&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close(true)}}
window.addEventListener('keydown',esc,true);
function out(e){if(pop&&!pop.contains(e.target)&&!(e.target.closest&&e.target.closest('.tp-btn')))close(false)}
function open(b){if(pop){close(true);return}from=b;b.setAttribute('aria-expanded','true');
 var v=document.createElement('div');v.className='tp-veil';document.body.appendChild(v);
 pop=document.createElement('div');pop.className='tp-pop';pop.setAttribute('role','dialog');pop.setAttribute('aria-label','Theme');
 pop.innerHTML='<div class="tp-h"><b id="tpT">Theme</b><button type="button" class="tp-x">Done</button></div><div class="tp-g" role="radiogroup" aria-labelledby="tpT">'+ids.map(function(k){return '<button type="button" role="radio" class="tp-c" data-k="'+k+'" aria-checked="false">'+art(k)+'<span>'+ALL[k].n+'</span></button>'}).join('')+'</div>';
 document.body.appendChild(pop);place();show(cur);
 pop.onclick=function(e){var c=e.target.closest('.tp-c');if(c){pick(c.dataset.k,c);return}if(e.target.closest('.tp-x'))close(true)};
 pop.onkeydown=function(e){var t=e.target.closest('.tp-c'),i,cols=pop.classList.contains('tp-sm')?2:3,d={ArrowRight:1,ArrowLeft:-1,ArrowDown:cols,ArrowUp:-cols}[e.key];
  if(e.key==='Tab'){var f=[pop.querySelector('.tp-x'),pop.querySelector('.tp-c[tabindex="0"]')];e.preventDefault();f[(f.indexOf(document.activeElement)+1)%2].focus();return}
  e.stopPropagation();
  if(!t||!d&&e.key!=='Home'&&e.key!=='End')return;e.preventDefault();i=ids.indexOf(t.dataset.k);
  i=e.key==='Home'?0:e.key==='End'?ids.length-1:Math.abs(d)>1?(ids[i+d]?i+d:i):(i+d+ids.length)%ids.length;
  pick(ids[i]);pop.querySelector('[data-k="'+ids[i]+'"]').focus()};
 document.addEventListener('pointerdown',out,true);pop.querySelector('[aria-checked="true"]').focus({preventScroll:true})}
function mk(id){var b=document.createElement('button');b.type='button';b.id=id;b.className='pill tp-btn';b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-expanded','false');b.innerHTML='<span class="tp-d"></span><span class="tp-n"></span><svg class="tp-v" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5L6 8l3.5-3.5"/></svg>';b.onclick=function(){open(b)};return b}
function mount(){[['themeBtn','lookBtn'],['themeBtn2','lookBtn2']].forEach(function(x){var t=document.getElementById(x[0]);if(t&&!document.getElementById(x[1]))t.parentNode.insertBefore(mk(x[1]),t)});if(cur)show(cur)}
var CSS=`
html.has-looks :is(#themeBtn,#themeBtn2){display:none!important}
.tp-btn{display:inline-flex!important;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:0 11px!important}
.tp-d{display:block;width:20px;height:20px}.tp-d svg{display:block}
.tp-n,.tp-v{display:none}.sheet-h .tp-btn{margin-left:auto}
/* the home page has room for the name, and it is where a student looks for the choice */
body.u1-cp-open #lookBtn{width:auto!important;gap:9px;padding:0 14px 0 12px!important;margin-right:10px!important;border-radius:999px!important;font:600 15px var(--f-ui)!important}
html[data-pal="work"] body.u1-cp-open #lookBtn{border-radius:3px!important}html[data-pal="classic"] body.u1-cp-open #lookBtn{border-radius:9px!important}
body.u1-cp-open #lookBtn .tp-n{display:block;white-space:nowrap}body.u1-cp-open #lookBtn .tp-v{display:block;opacity:.7}.tp-n small{margin-right:5px;font:inherit;font-weight:480;color:var(--muted)}
@media (max-width:420px){.tp-n small{display:none}}
.tp-veil{position:fixed;inset:0;z-index:118;pointer-events:none}
.tp-pop{position:fixed;z-index:120;width:min(480px,calc(100vw - 24px));box-sizing:border-box;padding:12px 16px 16px;border-radius:18px;background:var(--elev-2,var(--card));color:var(--ink);border:1px solid var(--line);
 box-shadow:0 2px 6px rgba(0,0,0,.16),0 28px 70px -20px rgba(0,0,0,.5);font-family:var(--f-ui);transform-origin:calc(100% - 28px) 0;animation:tp-in .19s cubic-bezier(.23,1,.32,1)}
@keyframes tp-in{from{opacity:0;transform:scale(.96) translateY(-4px)}}
.tp-h{display:flex;align-items:center;justify-content:space-between;margin:0 0 6px}.tp-h b{font:650 17px/1.2 var(--f-ui)}
.tp-x{min-height:44px;padding:0 6px;margin:0 -6px 0 0;border:0;background:none;color:var(--muted);font:560 15px var(--f-ui);cursor:pointer}.tp-x:hover{color:var(--ink)}
.tp-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px 12px}
.tp-c{display:flex;flex-direction:column;gap:7px;padding:0;border:0;background:none;color:var(--text);font:520 14.5px/1.2 var(--f-ui);text-align:left;cursor:pointer;border-radius:12px;outline-offset:4px}
.tp-c svg{display:block;width:100%;height:auto;border-radius:11px;box-shadow:0 0 0 1px color-mix(in srgb,var(--ink) 20%,transparent),0 8px 18px -12px rgba(0,0,0,.6);transition:transform .18s cubic-bezier(.23,1,.32,1),box-shadow .18s}
.tp-c span{padding:0 2px}
@media (hover:hover){.tp-c:hover svg{transform:translateY(-2px)}}.tp-c:active svg{transform:scale(.98)}
.tp-c[aria-checked="true"]{color:var(--ink);font-weight:680}
.tp-c[aria-checked="true"] svg{box-shadow:0 0 0 2px var(--elev-2,var(--bg)),0 0 0 4.5px var(--ink)}
html.has-looks.has-looks.look-desk .tp-pop .tp-c:focus-visible{outline:none!important}.tp-c:focus-visible svg{outline:2.5px solid var(--focus,var(--accent));outline-offset:6px}
@media (max-width:600px){html.has-looks body:not(.u1-cp-open,.practice) .top #lookBtn{display:none!important}}
.tp-pop.tp-sm{left:0;right:0;bottom:0;width:auto;border-radius:22px 22px 0 0;padding:10px 18px calc(20px + env(safe-area-inset-bottom,0px));transform-origin:50% 100%;animation-name:tp-up}
@keyframes tp-up{from{transform:translateY(40px);opacity:0}}
.tp-pop.tp-sm .tp-g{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 14px}
@media (max-width:600px){.tp-veil:has(+.tp-pop){background:rgba(0,0,0,.42);pointer-events:auto}}
@media (prefers-reduced-motion:reduce){.tp-pop{animation:none}.tp-c svg{transition:none}}
html.look-desk[data-pal="aglass"][data-theme="light"] .tp-pop{background:linear-gradient(180deg,rgba(255,255,255,.95),rgba(248,250,253,.86))!important;-webkit-backdrop-filter:blur(30px) saturate(180%);backdrop-filter:blur(30px) saturate(180%);border-color:rgba(255,255,255,.9)}
html.look-desk[data-pal="aglass"][data-theme="dark"] .tp-pop{background:linear-gradient(180deg,rgba(255,255,255,.10),rgba(255,255,255,.02) 50%),rgba(20,21,26,.80)!important;border-color:transparent;box-shadow:inset 0 1px 0 rgba(255,255,255,.26),inset 0 0 0 1px rgba(255,255,255,.09),0 28px 70px -20px #000}
@media (min-width:421px){html.look-desk[data-pal="aglass"] body:not(.u1-cp-open) #lookBtn{border-top-right-radius:0!important;border-bottom-right-radius:0!important}}
html.look-desk[data-pal="work"] .tp-pop,html.look-desk[data-pal="work"] .tp-c svg{border-radius:4px}`;
var st=document.createElement('style');st.id='tp-css';st.textContent=CSS;(document.head||root).appendChild(st);root.classList.add('has-looks');
/* a device with no saved theme starts with the first one of the list */
show(saved()||ids[0]);if(!saved())keep(cur);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
if(typeof setTimeout==='function')setTimeout(mount,300);
})();
