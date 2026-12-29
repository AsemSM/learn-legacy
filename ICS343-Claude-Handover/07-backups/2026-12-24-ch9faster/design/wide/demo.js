/* ===== Wide teaching-slide layout: DEMO ONLY (design/wide) =====
   Watches #slide. After the engine renders a teaching slide, and when the content area is wide enough,
   it moves the slide's blocks into two columns (.wd-a read and keep, .wd-b look and work) and tags the
   slide with its type. Below the threshold, or with the switch off, the slide is put back in its original order. */
(function(){
var slideEl=document.getElementById('slide'),main=document.querySelector('.main'),top=document.querySelector('.top');
if(!slideEl||!main)return;
var DEMO=[
  {h:'ch4-change-the-data-size-watch-the-padding',c:'Ch 4',t:'Change the data size, watch the padding',k:'Model',d:'Idea on the left, the frame-size model on the right.'},
  {h:'ch4-who-gets-how-much-bandwidth',c:'Ch 4',t:'Who gets how much bandwidth',k:'Model',d:'Idea and Remember on the left, the bridge and switch model on the right.'},
  {h:'ch4-the-seven-fields',c:'Ch 4',t:'The seven fields',k:'Figure',d:'The frame strip runs as a band under the title, then the idea sits beside the example and Remember.'},
  {h:'ch4-how-much-of-the-time-is-useful',c:'Ch 4',t:'How much of the time is useful',k:'Worked example',d:'The idea beside the worked calculation, with Remember under the calculation.'},
  {h:'ch4-finding-a-mac-address-from-an-ip',c:'Ch 4',t:'Finding a MAC address from an IP',k:'Step-through',d:'At 1920 px the steps sit on the right. At 1440 px the diagram needs more room, so Remember moves beside the idea and the steps run full width below.'},
  {h:'ch4-why-a-frame-cant-be-too-short',c:'Ch 4',t:'Why a frame can\'t be too short',k:'Long text',d:'One reading column at full measure, Remember in a rail beside it.'},
  {h:'ch6-the-receptionist-who-knows-every-desk',c:'Ch 6',t:'The receptionist who knows every desk',k:'Table',d:'Idea and Remember on the left, the switch table and its example on the right.'},
  {h:'ch3-from-alice-to-bob-link-by-link',c:'Ch 3',t:'From Alice to Bob, link by link',k:'Model + example',d:'Idea and Remember on the left, the path model and its example on the right.'}
];
var on=true;try{on=localStorage.getItem('wd-demo')!=='off'}catch(e){}
var applied=false,orig=null,mq=matchMedia('(min-width:1100px)');

function avail(){var w=main.clientWidth;if(document.body.classList.contains('t-open')&&innerWidth>=1300)w-=460;return w}
function wideOK(){return on&&mq.matches&&avail()>=1040&&!document.body.classList.contains('practice')}
function kind(){
  if(slideEl.querySelector('.qwrap,.fin'))return null;
  var idea=slideEl.querySelector(':scope>section.card:not(.ex-card)');if(!idea||slideEl.querySelector(':scope>h1.hero'))return null;
  var p=slideEl.querySelector(':scope>.panel');
  if(p)return p.querySelector('.sp-ctl')?'steps':'model';
  if(slideEl.querySelector(':scope>.dg'))return 'figure';
  if(slideEl.querySelector(':scope>table,:scope>.tbl'))return 'table';
  if(slideEl.querySelector(':scope>.ex-card'))return 'example';
  if(slideEl.querySelector(':scope>.remember'))return 'text';
  return null}
function refit(){slideEl.querySelectorAll('.box[data-body]').forEach(function(b){var p=b.parentNode;if(p&&p._fit)p._fit()});window.dispatchEvent(new Event('resize'))}
function aspect(el){var sv=el&&el.querySelector('svg'),vb=sv&&sv.viewBox&&sv.viewBox.baseVal;return vb&&vb.height?vb.width/vb.height:0}
function overflows(box){return [].some.call(box.querySelectorAll('.dg,.tbl,table'),function(e){return e.scrollWidth>e.clientWidth+4})}
function wrap(k){
  orig=[].slice.call(slideEl.children);
  var a=document.createElement('div'),b=document.createElement('div'),c=document.createElement('div');a.className='wd-a';b.className='wd-b';c.className='wd-c';
  /* a static figure much wider than tall (a frame strip) reads best as a band across the top */
  var band=k==='figure'&&aspect(slideEl.querySelector(':scope>.dg'))>=3;
  orig.forEach(function(el){
    if(el.classList.contains('slide-top')||el.tagName==='H1')return;
    if(el.matches('section.card:not(.ex-card)'))a.appendChild(el);
    else if(el.classList.contains('remember'))(k==='text'?b:a).appendChild(el);
    else if(band&&el.classList.contains('dg'))c.appendChild(el);
    else b.appendChild(el)});
  if(band){slideEl.appendChild(c);slideEl.classList.add('wd-band')}
  slideEl.appendChild(a);slideEl.appendChild(b);
  slideEl.classList.add('wd');slideEl.dataset.wd=k;main.classList.add('wd-main');applied=true;
  /* second pass once the engine has sized its diagrams (fitDiagrams keeps labels >= 11px with a min-width) */
  setTimeout(function(){if(!a.isConnected)return;settle(k,a,b,c);mo.takeRecords()},80)}
function settle(k,a,b,c){
  var rem=slideEl.querySelector('.remember');
  /* a model that would need a sideways scroll in the right column goes full width under the text instead */
  if(k!=='text'&&k!=='figure'&&overflows(b)){
    [].slice.call(b.children).forEach(function(el){if(k==='example'||!el.classList.contains('ex-card'))c.appendChild(el)});
    if(rem)b.insertBefore(rem,b.firstChild);
    slideEl.appendChild(c);slideEl.classList.add('wd-stack');
    if(!b.querySelector('.ex-card'))slideEl.classList.add('wd-rail')}
  /* Remember goes under whichever column leaves it higher on the screen */
  else if(rem&&k!=='text'&&rem.parentNode===a&&a.offsetHeight-rem.offsetHeight>b.offsetHeight+40)b.appendChild(rem);
  a.classList.toggle('wd-stick',!slideEl.classList.contains('wd-stack')&&b.offsetHeight>a.offsetHeight+40&&a.offsetHeight<innerHeight-200);
  refit()}
function unwrap(){
  if(orig&&slideEl.querySelector(':scope>.wd-a')){orig.forEach(function(el){slideEl.appendChild(el)});
    [].forEach.call(slideEl.querySelectorAll(':scope>.wd-a,:scope>.wd-b,:scope>.wd-c'),function(w){w.remove()});
    requestAnimationFrame(refit)}
  slideEl.classList.remove('wd','wd-band','wd-stack','wd-rail');delete slideEl.dataset.wd;main.classList.remove('wd-main');applied=false;orig=null}
function apply(fresh){
  if(fresh){orig=null;applied=false;main.classList.remove('wd-main');slideEl.classList.remove('wd','wd-band','wd-stack','wd-rail');delete slideEl.dataset.wd}
  if(applied){if(!wideOK())unwrap()}
  else{var k=wideOK()?kind():null;if(k)wrap(k)}
  mo.takeRecords()}
var mo=new MutationObserver(function(recs){
  /* our own moves are taken out with takeRecords, so any change left is the engine rendering a slide */
  if(!slideEl.querySelector(':scope>.wd-a'))apply(true)});
mo.observe(slideEl,{childList:true});
new ResizeObserver(function(){apply(false)}).observe(main);
new MutationObserver(function(){apply(false)}).observe(document.body,{attributes:true,attributeFilter:['class']});
mq.addEventListener('change',function(){apply(false)});

/* ---- controls ---- */
function setOn(v){on=v;try{localStorage.setItem('wd-demo',v?'on':'off')}catch(e){}
  [].forEach.call(document.querySelectorAll('[data-wd-tog]'),function(b){b.setAttribute('aria-pressed',String(v));var s=b.querySelector('.wd-st');if(s)s.textContent=v?'on':'off'});
  if(!v&&applied)unwrap();else apply(false)}
var bar=document.createElement('div');bar.className='wd-ctl';bar.id='wdBar';bar.setAttribute('role','group');bar.setAttribute('aria-label','Layout demo');
bar.innerHTML='<button type="button" id="wdIdx">Demo slides</button><button type="button" id="wdTog" data-wd-tog aria-pressed="'+on+'"><span class="wd-sw" aria-hidden="true"></span>Wide layout <span class="wd-st">'+(on?'on':'off')+'</span></button>';
var prog=top&&top.querySelector('.prog');if(prog)top.insertBefore(bar,prog);else if(top)top.appendChild(bar);

var ix=document.createElement('div');ix.className='wd-ix';ix.id='wdIndex';ix.setAttribute('role','dialog');ix.setAttribute('aria-modal','true');ix.setAttribute('aria-labelledby','wdIxH');ix.hidden=true;
ix.innerHTML='<div class="wd-ix-in"><h1 id="wdIxH">Teaching slides across the full screen</h1>'+
  '<p>On a wide screen the idea and the Remember line sit on the left, and the model, figure, table or worked example sits on the right, the way the quick checks already split question and hint. A model that would need sideways scrolling in half the width goes full width under the text instead. Paragraphs keep a comfortable reading width. Phones and narrow windows are unchanged.</p>'+
  '<div class="wd-ix-row"><button type="button" class="wd-sw-btn" data-wd-tog aria-pressed="'+on+'"><span class="wd-sw" aria-hidden="true"></span>Wide layout <span class="wd-st">'+(on?'on':'off')+'</span></button><button type="button" class="wd-close" id="wdClose">Back to the course</button></div>'+
  '<p class="wd-ix-note">It starts when the slide area is at least 1040 px wide: a 1440 px screen with the outline open, or 1100 px with it hidden. The same switch sits in the top bar on every slide, next to "Demo slides", so you can flip one slide back and forth. Every other teaching slide in the course uses the wide layout too.</p>'+
  '<ol class="wd-list">'+DEMO.map(function(x){return '<li><a href="#'+x.h+'"><span class="c">'+x.c+'</span><span class="t">'+x.t+'</span><span class="k">'+x.k+'</span><span class="d">'+x.d+'</span></a></li>'}).join('')+'</ol></div>';
document.body.appendChild(ix);
var back=null;
function openIx(){back=document.activeElement;ix.hidden=false;document.documentElement.style.overflow='hidden';var f=ix.querySelector('[data-wd-tog]');if(f)f.focus()}
function closeIx(){ix.hidden=true;document.documentElement.style.overflow='';if(back&&back.focus)try{back.focus()}catch(e){}}
[].forEach.call(document.querySelectorAll('[data-wd-tog]'),function(b){b.onclick=function(){setOn(b.getAttribute('aria-pressed')!=='true')}});
document.getElementById('wdIdx').onclick=openIx;
document.getElementById('wdClose').onclick=closeIx;
ix.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a)return;
  /* same hash as now: the engine sees no hashchange, so route directly */
  if(location.hash===a.getAttribute('href')&&window.__u1)window.__u1.route(a.getAttribute('href'));
  ix.hidden=true;document.documentElement.style.overflow='';back=null});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!ix.hidden){e.stopPropagation();closeIx()}},true);
/* open on the index unless the address already names a demo slide or #nodemo */
var h0='';try{var nav=performance.getEntriesByType('navigation')[0];h0=nav&&nav.name.indexOf('#')>=0?nav.name.slice(nav.name.indexOf('#')):''}catch(e){}
if(!/^#(ch\d|nodemo)/.test(h0))openIx();
window.__wd={apply:apply,kind:kind,wideOK:wideOK,avail:avail,st:function(){return {applied:applied,orig:!!orig,on:on}}};
apply(true);
})();
