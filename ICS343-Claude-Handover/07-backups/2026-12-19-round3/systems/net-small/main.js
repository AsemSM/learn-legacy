/* net-small: small paper worksheets, one file pair per topic (cipher.js + cipher-fig.js; add yours next to them in system.json
   and extend NS_TOPICS below). README.md has the API and one example per figure. No question kinds: the blanks are np-grid items. */
API={};
var NS_TOPICS=[{engine:NSC,figs:NSF,css:NSF_CSS},{engine:NSS,figs:NSSF,css:NSSF_CSS},{engine:NSW,figs:NSWF,css:NSWF_CSS}];
var NS_FIGS={};
NS_TOPICS.forEach(function(t){Object.keys(t.engine).forEach(function(k){API[k]=t.engine[k]});Object.keys(t.figs).forEach(function(k){NS_FIGS[k]=t.figs[k]})});
function nsCss(){if(document.getElementById('net-small-css'))return;var s=document.createElement('style');s.id='net-small-css';s.textContent=NS_TOPICS.map(function(t){return t.css||''}).join('\n');document.head.appendChild(s)}
function nsGet(n){if(!NS_FIGS[n])throw new Error('net-small has no figure "'+n+'". It has: '+Object.keys(NS_FIGS).join(', '));return NS_FIGS[n]}
/* a worksheet as plain HTML, for a worked step or a table in a prompt */
API.html=function(name,o){nsCss();o=Object.assign({},o,{control:false});return '<div class="fk net-small-in">'+nsGet(name)(o).html+'</div>'};
/* figure(host, {show:'additive', ...opts, caption, max}): opens complete, at most one control */
API.figure=function(host,o){host=typeof host==='string'?document.getElementById(host):host;if(!host)return null;nsCss();var F=nsGet(o.show),st=Object.assign({},o),fig;
 function draw(first){var r=F(st);if(first){fig=window.FIGK.figure(host,{html:'<div class="net-small-w">'+r.html+'</div>',caption:o.caption||'',max:o.max||560}).fig}
  else{var w=fig.querySelector('.net-small-w'),a=document.activeElement,isR=a&&a.type==='range'&&w.contains(a);if(isR){var n=document.createElement('div');n.innerHTML=r.html;[].slice.call(w.children).forEach(function(c){if(!c.contains(a))c.remove()});a.closest('label').querySelector('b').textContent=a.value;[].slice.call(n.children).slice(1).forEach(function(c){w.appendChild(c)});return}w.innerHTML=r.html}
  if(r.wire&&o.control!==false)r.wire(fig,function(ch){Object.assign(st,ch);draw(false);var p=fig.querySelector('[aria-pressed=true]');if(p&&ch.mode)p.focus({preventScroll:true})});if(o.after)o.after(fig,st)}
 draw(true);return fig};
