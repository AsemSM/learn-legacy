/* db-store shared parts: opening a figure, motion, pointers, table rows. A press redraws from data; mover() then carries
   every part that existed before from its old place to its new one, so the motion always shows what caused the change. */
var STF={},STH=(function(){
var X=STE,H={},Q=null;
function kit(){if(!Q)Q=K.use('db-kit').kit;return Q}H.kit=kit;
function esc(s){return kit().esc(String(s))}H.esc=esc;function mk(a,b,c,d){return kit().mk(a,b,c,d)}H.mk=mk;
H.fail=function(m){throw new Error('db-store: '+m)};
function css(){if(document.getElementById('st-css'))return;var s=document.createElement('style');s.id='st-css';s.textContent=ST_CSS;document.head.appendChild(s)}
H.open=function(host,o){css();var R=kit().figure0(host,o);R.body.classList.add('st');return R};
H.key=function(s){return String(s).replace(/\s/g,'')};
H.sayBox=function(b,o){var s=mk('div','st-say',b);s.setAttribute('aria-live','polite');if(o.ask)s.style.display='none';return s};
H.P=function(){return [].slice.call(arguments).filter(Boolean).map(function(t){return '<p>'+t+'</p>'}).join('')};
H.goBtn=function(host,label,fn){var b=mk('button','db-kit-btn',host,esc(label));b.type='button';b.onclick=fn;return b};
/* the sentence keeps the height of its longest version on wide screens, so a press moves nothing below it */
H.holdSay=function(s,all){s.style.minHeight='';if(s.clientWidth<480)return;var m=0,was=s.innerHTML;all.forEach(function(h){s.innerHTML=h;m=Math.max(m,s.offsetHeight)});s.innerHTML=was;s.style.minHeight=m+'px'};
H.each=function(root,sel,fn){[].forEach.call(root.querySelectorAll(sel),fn)};

/* parts carry data-m, a name that stays the same in the old and the new picture */
H.mover=function(root){var run=[];
  function stop(){run.forEach(function(a){try{a.cancel()}catch(e){}});run=[]}
  function names(){var o={},q=root.getBoundingClientRect();H.each(root,'[data-m]',function(e){var r=e.getBoundingClientRect();if(r.width)o[e.getAttribute('data-m')]={e:e,x:r.left-q.left,y:r.top-q.top}});return o}
  function go(draw){var a=names();stop();var F=document.activeElement,focus=F&&root.contains(F)?F.getAttribute('data-f'):null;draw();
    if(focus)H.each(root,'[data-f]',function(e){if(e.getAttribute('data-f')===focus&&e!==document.activeElement)e.focus({preventScroll:true})});
    if(kit().calm()||!root.animate)return;var b=names();Object.keys(b).forEach(function(k){var n=b[k],w=a[k],e=n.e;
      if(!w){run.push(e.animate([{opacity:0},{opacity:1}],{duration:200,delay:140,fill:'backwards',easing:'ease-out'}));return}
      /* a part inside a moving part travels with it; only the difference is its own */
      var pm=e.parentElement&&e.parentElement.closest('[data-m]'),pk=pm&&root.contains(pm)?pm.getAttribute('data-m'):null,dx=w.x-n.x,dy=w.y-n.y;if(pk&&a[pk]&&b[pk]){dx-=a[pk].x-b[pk].x;dy-=a[pk].y-b[pk].y}
      if(Math.abs(dx)+Math.abs(dy)<2)return;e.style.zIndex=2;var an=e.animate([{transform:'translate('+dx+'px,'+dy+'px)'},{transform:'none'}],{duration:330,easing:'cubic-bezier(.3,.7,.2,1)'});an.onfinish=an.oncancel=function(){e.style.zIndex=''};run.push(an)});
    H.each(root,'svg.st-wr',function(s){run.push(s.animate([{opacity:0},{opacity:1}],{duration:180,delay:220,fill:'backwards'}))})}
  /* parts of a path appear one after the other, in the order they are read */
  function read(steps){if(kit().calm()||!root.animate)return;steps.forEach(function(es,i){if(i)es.forEach(function(e){if(e)run.push(e.animate([{opacity:.25},{opacity:1}],{duration:200,delay:i*130,fill:'backwards',easing:'ease-out'}))})})}
  return {go:go,stop:stop,read:read}};
/* one tab stop for a set of buttons, arrow keys move inside it */
H.rove=function(root,sel){var B=[].slice.call(root.querySelectorAll(sel));if(!B.length)return;var on=B.filter(function(b){return b===document.activeElement})[0]||B.filter(function(b){return b.classList.contains('st-hit')||b.getAttribute('data-on')==='1'})[0]||B[0];B.forEach(function(b){b.tabIndex=b===on?0:-1});
  root.onkeydown=function(e){var i=B.indexOf(document.activeElement),s={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(i<0||!s)return;e.preventDefault();e.stopPropagation();var n=B[(i+s+B.length)%B.length];B[i].tabIndex=-1;n.tabIndex=0;n.focus()}};

/* ---------- pointers ---------- */
function rel(e,b){var r=e.getBoundingClientRect(),q=b.getBoundingClientRect();return {l:r.left-q.left,r:r.right-q.left,t:r.top-q.top,b:r.bottom-q.top,m:(r.top+r.bottom)/2-q.top}}H.rel=rel;
function layer(b){var s=b.querySelector(':scope>svg.st-wr');if(s)s.remove();return kit().sv('svg',{'aria-hidden':'true','class':'st-wr'},b)}
function line(svg,d,x,y,ang,on,ln){var g=kit().sv('g',{},svg);if(on)g.setAttribute('class','st-on');if(ln)g.setAttribute('data-ln',ln);kit().sv('path',{d:d,'class':'st-w'},g);kit().sv('path',{d:'M0 0L-8 -4.5V4.5Z','class':'st-h',transform:'translate('+x+' '+y+') rotate('+ang+')'},g);return g}
function first(p,q){return (p.on?1:0)-(q.on?1:0)}
/* links: [{a:element, b:element, on, back}]; back runs from the left side of a to the right side of b */
H.wires=function(bd,L){var s=layer(bd);return L.slice().sort(first).map(function(l){var a=rel(l.a,bd),b=rel(l.b,bd),B=l.b.closest('.st-b'),k=l.back?-1:1,x=l.back?a.l-2:a.r+2,Z=rel(B,bd),z=l.back?Z.r+3:Z.l-3,h=k*Math.max(8,Math.abs(z-x)*.5);l.g=line(s,'M'+x+' '+a.m+'C'+(x+h)+' '+a.m+' '+(z-h)+' '+b.m+' '+(z-k*5)+' '+b.m,z,b.m,l.back?180:0,l.on);return l})};
/* links that leave and come back on the right side of one table: [{start|from:element, to:element, on, ln}] */
H.arcs=function(lane,L,w){var s=layer(lane);L.slice().sort(first).forEach(function(l){var b=rel(l.to,lane),x=b.r+4;
  if(l.start){var p=rel(l.start,lane),cx=(p.l+p.r)/2+8;line(s,'M'+cx+' '+(p.b+2)+'V'+(b.m-14)+'Q'+cx+' '+b.m+' '+(cx-14)+' '+b.m+'H'+(x+5),x,b.m,180,l.on,l.ln);return}
  var a=rel(l.from,lane),dn=b.m>a.m?1:-1,y0=a.m+dn*7,y1=b.m-dn*7,out=Math.min(w-10,14+Math.abs(y1-y0)*.26)*1.3;line(s,'M'+x+' '+y0+'C'+(x+out)+' '+y0+' '+(x+out)+' '+y1+' '+(x+5)+' '+y1,x,y1,180,l.on,l.ln)})};

/* ---------- table rows ---------- */
H.rowHTML=function(t,r,x){x=x||{};return '<'+(x.press?'button type="button"':'div')+' class="st-r'+(x.cls?' '+x.cls:'')+'" data-m="'+esc('r:'+H.key(t.name)+r[0])+'"'+(x.press?' data-f="'+esc('r:'+H.key(t.name)+r[0])+'" data-v="'+esc(x.v!=null?x.v:r[0])+'"':'')+(x.label?' aria-label="'+esc(x.label)+'"':'')+' data-ln="'+esc('r:'+H.key(r[0]))+'">'+r.map(function(c,j){return '<span data-c="'+j+'"'+(j===(x.k||0)?' class="st-k"':'')+'>'+esc(c)+'</span>'}).join('')+'</'+(x.press?'button':'div')+'>'};
H.headHTML=function(t){return '<div class="st-r st-hd">'+t.cols.map(function(c,j){return '<span data-c="'+j+'">'+kit().hump(c)+'</span>'}).join('')+'</div>'};
/* a narrow place: columns that matter least go first, never the first column or the ones in keep */
H.dropCols=function(box,tb,n,keep){H.each(tb,'.st-off',function(e){e.classList.remove('st-off')});var L=[],gone=0;for(var j=n-1;j>1;j--)if(keep.indexOf(j)<0)L.push(j);if(n>1&&keep.indexOf(1)<0)L.push(1);function set(){tb.style.gridTemplateColumns='repeat('+(n-gone)+',auto)'}set();
  function wide(){return box.scrollWidth>box.clientWidth+1||tb.scrollWidth>tb.clientWidth+1||tb.getBoundingClientRect().right+(parseFloat(getComputedStyle(box).paddingRight)||0)>box.parentElement.getBoundingClientRect().right+1}
  while(L.length&&wide()){var c=L.shift();H.each(tb,'[data-c="'+c+'"]',function(e){e.classList.add('st-off')});gone++;set()}};
H.picks=function(host,labels,cb){var b=mk('div','st-pick',host),B=labels.map(function(l,i){var x=mk('button','',b,esc(l));x.type='button';x.setAttribute('data-f','q'+i);x.onclick=function(){cb(i)};return x});return function(i){B.forEach(function(x,j){x.setAttribute('data-on',i===j?1:0);x.setAttribute('aria-current',i===j?'true':'false')})}};
return H})();
