/* Mockup helpers: fills the top bar from data attributes; ?theme=dark opens dark; the sun button switches. */
(function(){
var r=document.documentElement,q=new URLSearchParams(location.search).get('theme');if(q)r.setAttribute('data-theme',q);var lk=new URLSearchParams(location.search).get('look');if(lk){r.setAttribute('data-look',lk);var l=document.createElement('link');l.rel='stylesheet';l.href='baseline.css';document.head.appendChild(l)}
var I={rail:'<rect x="3" y="4" width="14" height="12" rx="2"/><path d="M8 4v12"/>',sun:'<circle cx="10" cy="10" r="4"/><path d="M10 1.5v2M10 16.5v2M1.5 10h2M16.5 10h2M4 4l1.4 1.4M14.6 14.6L16 16M4 16l1.4-1.4M14.6 5.4L16 4"/>',chat:'<path d="M4 4h12v9H9l-4 3v-3H4z"/>'};
function ic(n,l,c){return '<button class="icon-btn'+(c?' '+c:'')+'" aria-label="'+l+'"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5">'+I[n]+'</svg></button>'}
var t=document.querySelector('header.top[data-view]');
if(t){var d=t.dataset,p=(d.prog||'').split('|'),v=d.view;
 t.innerHTML=(d.rail?ic('rail','Show the lesson contents'):'')+
 '<nav class="crumb" aria-label="Where you are"><a href="05-home.html">SWE 326</a>'+(d.crumb?'<span class="sep">/</span><b>'+d.crumb+'</b>':'')+'</nav><div class="grow"></div>'+
 (p[0]?'<div class="prog"><span class="bar"><i style="width:'+p[1]+'%"></i></span><span class="num">'+p[0]+'</span></div>':'')+
 '<div class="seg" role="group" aria-label="View">'+['Learn','Practice','Notebook'].map(function(x){return '<button aria-pressed="'+(x===v)+'">'+x+'</button>'}).join('')+'</div>'+
 ic('sun','Switch light or dark','theme')+ic('chat','Ask the tutor')}
document.querySelectorAll('.theme').forEach(function(b){b.addEventListener('click',function(){r.setAttribute('data-theme',r.getAttribute('data-theme')==='dark'?'light':'dark')})});
})();
