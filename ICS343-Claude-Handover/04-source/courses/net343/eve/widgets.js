/* Exam eve: one interactive figure, every line code on the same bits. The levels and the reasons come from systems/net-line. */
if(!document.getElementById('eve-css')){var eve_st=document.createElement('style');eve_st.id='eve-css';eve_st.textContent=[
'.eve-lc{color:var(--ink)}',
'.eve-lc-top{border-bottom:1px solid var(--line);padding:0 0 10px;margin:0 0 6px}.eve-lc-n{display:grid;grid-template-columns:repeat(8,1fr);text-align:center;font:600 15px/22px var(--f-mono);color:var(--muted)}.eve-lc-n .on{color:var(--accent);font-weight:700}.eve-lc-v{cursor:pointer}',
'.eve-lc-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:0 0 6px}',
'.eve-lc .eve-lc-top button{all:unset;box-sizing:border-box;min-height:44px;padding:6px 12px;border:1px solid var(--line);border-radius:8px;font:600 14.5px var(--f-ui);color:var(--ink);cursor:pointer;text-align:center}',
'.eve-lc .eve-lc-bits{display:grid;grid-template-columns:repeat(8,1fr);gap:0;margin:0}.eve-lc .eve-lc-bits button{padding:4px 0;border-radius:0;border-left-width:0;font:700 20px var(--f-mono)}.eve-lc .eve-lc-bits button:first-child{border-left-width:1px;border-radius:8px 0 0 8px}.eve-lc .eve-lc-bits button:last-child{border-radius:0 8px 8px 0}',
'.eve-lc .eve-lc-top button[aria-pressed=true],.eve-lc .eve-lc-bits button.on{background:var(--accent-soft);border-color:var(--accent-line);color:var(--accent)}',
'.eve-lc .eve-lc-top button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}',
'.eve-lc-c{border-bottom:1px solid var(--line);padding:8px 0 10px}.eve-lc-c h3{margin:0 0 2px;font:700 16px var(--f-ui)}',
'.eve-lc-c svg{display:block;width:100%;height:68px;overflow:visible}.eve-lc-c p{margin:4px 0 0;font-size:15px;line-height:1.45}.eve-lc-c .eve-lc-w{color:var(--accent)}',
'.eve-lc-g{stroke:var(--line);stroke-width:1;vector-effect:non-scaling-stroke}.eve-lc-z{stroke:var(--muted);stroke-width:1;stroke-dasharray:4 4;vector-effect:non-scaling-stroke}.eve-lc-s{fill:none;stroke:var(--accent);stroke-width:3;vector-effect:non-scaling-stroke;stroke-linejoin:round}.eve-lc-h{fill:var(--accent-soft)}'
].join('\n');document.head.appendChild(eve_st)}
var eve_CODES=[
 ['unipolar','Unipolar NRZ','A 1 is up and a 0 is at zero volts. The wave never goes below zero, so its average is not zero.'],
 ['nrzl','NRZ-L','L is for level: 0 is up, 1 is down. The same bit always has the same level, so a long run of either bit is flat.'],
 ['nrzi','NRZ-I','I is for invert: a 1 flips the line at the start, a 0 leaves it as it was. Only long 0s are flat.'],
 ['rz','RZ','A 1 is up and a 0 is down, but only for half of the bit. Then it returns to zero, so every bit has a change.'],
 ['manchester','Manchester','Look at the middle: 0 goes down, 1 goes up. Every bit has this change, so the clock is never lost.'],
 ['dmanchester','Differential Manchester','The middle always changes and tells you nothing. Look at the start: a change is 0, no change is 1.'],
 ['ami','AMI','A 0 is zero volts. The 1s take turns: up, down, up. Long 0s are flat.'],
 ['pseudo','Pseudoternary','AMI turned around: a 1 is zero volts, and the 0s take turns. Long 1s are flat.']];
function eve_path(L,from){var y=function(v){return 34-v*26},p=from,d=from==null?'':'M-14 '+y(from)+'H0';L.forEach(function(v,i){d+=(p==null?'M0 '+y(v):p!==v?'V'+y(v):'')+'H'+(i+1)*50;p=v});return d}
Object.assign(AFTER,{eve_lc:function(){
 var NL=use('net-line'),host=document.getElementById('eve-lc'),B='01001110',st=1,cur=1;if(!host)return;
 host.className='eve-lc';
 host.innerHTML='<div class="eve-lc-top"><div class="eve-lc-row" role="group" aria-label="Bits and starting level"><button type="button" data-b="01001110">Mixed</button><button type="button" data-b="00000000">All 0s</button><button type="button" data-b="11111111">All 1s</button><button type="button" data-st></button></div><div class="eve-lc-bits" role="group" aria-label="Tap a bit to change it">'+
  B.split('').map(function(b,i){return '<button type="button" data-i="'+i+'"></button>'}).join('')+'</div></div>'+
  eve_CODES.map(function(c){return '<div class="eve-lc-c" data-c="'+c[0]+'"><h3>'+c[1]+'</h3><div class="eve-lc-v"><div class="eve-lc-n" aria-hidden="true"></div><svg viewBox="0 0 800 68" preserveAspectRatio="none" role="img"></svg></div><p>'+c[2]+'</p><p class="eve-lc-w"></p></div>'}).join('');
 function draw(){
  [].forEach.call(host.querySelectorAll('[data-i]'),function(x,i){x.textContent=B[i];x.className=i===cur?'on':'';x.setAttribute('aria-label','Bit '+(i+1)+' is '+B[i]+', tap to change it')});
  [].forEach.call(host.querySelectorAll('[data-b]'),function(x){x.setAttribute('aria-pressed',x.dataset.b===B)});
  host.querySelector('[data-st]').textContent='Line before bit 1: '+(st>0?'high':'low');
  eve_CODES.forEach(function(c){var E=NL.encode({code:c[0],bits:B,start:st,last:-st}),x=host.querySelector('[data-c="'+c[0]+'"]'),s='<rect class="eve-lc-h" x="'+cur*100+'" y="0" width="100" height="68"/>',i;
   for(i=0;i<=8;i++)s+='<path class="eve-lc-g" d="M'+i*100+' 0V68"/>';
   s+='<path class="eve-lc-z" d="M0 34H800"/><path class="eve-lc-s" d="'+eve_path(E.levels,/^(nrzi|dmanchester)$/.test(c[0])?st:null)+'"/>';
   x.querySelector('.eve-lc-n').innerHTML=B.split('').map(function(b,k){return '<span'+(k===cur?' class="on"':'')+'>'+b+'</span>'}).join('');var g=x.querySelector('svg');g.innerHTML=s;g.setAttribute('aria-label',c[1]+' wave for '+B);
   var w=E.steps[cur].why;if(/^(ami|pseudo)$/.test(c[0]))w=w.replace(/low/g,'negative').replace(/high/g,'positive');x.querySelector('.eve-lc-w').textContent='Bit '+(cur+1)+': '+w})}
 function flip(k){cur=k;B=B.slice(0,k)+(B[k]==='1'?'0':'1')+B.slice(k+1)}
 [].forEach.call(host.querySelectorAll('.eve-lc-v'),function(v){v.onclick=function(e){var q=v.getBoundingClientRect();flip(Math.max(0,Math.min(7,Math.floor((e.clientX-q.left)/q.width*8))));draw()}});
 host.querySelector('.eve-lc-top').onclick=function(e){var t=e.target.closest('button');if(!t)return;
  if(t.dataset.i!=null)flip(+t.dataset.i)
  else if(t.dataset.b)B=t.dataset.b;else st=-st;draw()};
 draw()}});
