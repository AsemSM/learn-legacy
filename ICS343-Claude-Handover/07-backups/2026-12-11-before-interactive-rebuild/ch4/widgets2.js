/* ===================== LESSON WIDGETS 2 (diagrams + animation) ===================== */
var MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function mover(path,dur,r){if(!MOTION)return '';return '<circle r="'+(r||7)+'" style="fill:var(--accent)"><animateMotion dur="'+(dur||1.6)+'s" repeatCount="indefinite" path="'+path+'"/></circle>'}

/* hop story, now with the frame travelling along the active link */
function hopSvg(k){
  var links=[{x1:70,x2:210,fr:'L2 | L1'},{x1:250,x2:410,fr:'L5 | L4'},{x1:450,x2:590,fr:'L8 | L7'}];
  var h='<div class="dg" style="border:0;padding:0"><svg viewBox="0 0 660 170">';
  h+='<rect class="'+(k===0?'hl':'bx')+'" x="10" y="20" width="60" height="34" rx="6"/><text x="40" y="42" text-anchor="middle">Alice</text><text x="40" y="72" text-anchor="middle" style="font-size:13px">N1 L1</text>';
  h+='<circle class="'+(k<=1?'hl':'bx')+'" cx="230" cy="37" r="20"/><text x="230" y="42" text-anchor="middle">R1</text><text x="230" y="72" text-anchor="middle" style="font-size:13px">L2 · L4</text>';
  h+='<circle class="'+(k>=1?'hl':'bx')+'" cx="430" cy="37" r="20"/><text x="430" y="42" text-anchor="middle">R2</text><text x="430" y="72" text-anchor="middle" style="font-size:13px">L5 · L7</text>';
  h+='<rect class="'+(k===2?'hl':'bx')+'" x="590" y="20" width="60" height="34" rx="6"/><text x="620" y="42" text-anchor="middle">Bob</text><text x="620" y="72" text-anchor="middle" style="font-size:13px">N8 L8</text>';
  h+='<line class="ln" x1="70" y1="37" x2="210" y2="37"/><line class="ln" x1="250" y1="37" x2="410" y2="37"/><line class="ln" x1="450" y1="37" x2="590" y2="37"/>';
  var L=links[k],cx=(L.x1+L.x2)/2;
  h+='<line x1="'+L.x1+'" y1="37" x2="'+L.x2+'" y2="37" style="stroke:var(--accent);stroke-width:4"/>'+mover('M'+L.x1+' 37 L'+L.x2+' 37',1.4);
  h+='<rect class="hl" x="'+(cx-95)+'" y="100" width="76" height="34"/><text x="'+(cx-57)+'" y="122" text-anchor="middle" class="mono" style="font-size:13px">'+L.fr+'</text>';
  h+='<rect class="bx" x="'+(cx-19)+'" y="100" width="76" height="34"/><text x="'+(cx+19)+'" y="122" text-anchor="middle" class="mono" style="font-size:13px">N1 | N8</text>';
  h+='<rect class="bx" x="'+(cx+57)+'" y="100" width="44" height="34"/><text x="'+(cx+79)+'" y="122" text-anchor="middle" style="font-size:13px">Data</text>';
  h+='<text x="'+(cx-57)+'" y="154" text-anchor="middle" class="lb" style="font-size:13px">changes</text><text x="'+(cx+19)+'" y="154" text-anchor="middle" style="font-size:13px;fill:var(--muted)">never changes</text>';
  h+='<text x="'+cx+'" y="92" text-anchor="middle" style="font-size:13px;fill:var(--muted)">Link '+(k+1)+'</text></svg></div>';
  return h;
}

/* topology switcher with "cut a cable" */
function topoWidget(host){
  var T={bus:{n:'Bus',say:'Cut the shared cable and the bus splits in two. Stations on one side can no longer reach the other, and a coax bus also loses its proper termination, so the whole segment can fail.'},
         ring:{n:'Ring',say:'A simple ring has one path around the loop. Cut one link and the circle is broken, so traffic that had to pass that point stops.'},
         star:{n:'Star',say:'Only the station on the cut cable drops off. Everyone else still reaches the hub or switch. That fault isolation is a big reason star won.'},
         hybrid:{n:'Hybrid',say:'It depends on which part you cut. Here a star hangs off a bus: cut a star cable and one station drops, cut the bus and the two sides split.'}};
  var cur='bus',cut=false;
  host.innerHTML='<div class="ctl">'+Object.keys(T).map(function(k){return '<button data-t="'+k+'">'+T[k].n+'</button>'}).join('')+'</div><div class="dg" data-o style="margin-top:10px"></div><p class="note" data-n></p>';
  function st(x,y,lab){return '<rect class="bx" x="'+(x-20)+'" y="'+(y-14)+'" width="40" height="28" rx="5"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" style="font-size:13px">'+lab+'</text>'}
  function cutMark(x,y){return '<text x="'+x+'" y="'+(y+6)+'" text-anchor="middle" style="font-size:20px;fill:var(--bad);font-weight:700">✕</text>'}
  function draw(){var s='<svg viewBox="0 0 560 220">',dead=function(on){return on?'style="opacity:.3"':''};
    host.querySelectorAll('[data-t]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.t===cur);b.style.fontWeight=b.dataset.t===cur?'700':''});
    if(cur==='bus'){s+='<line class="ln" x1="40" y1="110" x2="520" y2="110" style="stroke-width:4"/>';[100,200,300,400,480].forEach(function(x,j){var off=cut&&x>300;s+='<g '+dead(off)+'><line class="ln" x1="'+x+'" y1="110" x2="'+x+'" y2="'+(j%2?150:70)+'"/>'+st(x,j%2?164:56,'S'+(j+1))+'</g>'});if(cut)s+=cutMark(350,110)}
    if(cur==='ring'){var P=[[280,30],[440,90],[400,190],[160,190],[120,90]];P.forEach(function(p,j){var q=P[(j+1)%5];s+='<line class="ln" x1="'+p[0]+'" y1="'+p[1]+'" x2="'+q[0]+'" y2="'+q[1]+'" '+(cut&&j===1?'style="opacity:.25;stroke-dasharray:5 5"':'')+'/>'});P.forEach(function(p,j){s+=st(p[0],p[1],'S'+(j+1))});if(cut)s+=cutMark(420,140)}
    if(cur==='star'){var C=[280,110],Q=[[140,40],[420,40],[110,170],[450,170],[280,200]];Q.forEach(function(p,j){var off=cut&&j===1;s+='<g '+dead(off)+'><line class="ln" x1="'+C[0]+'" y1="'+C[1]+'" x2="'+p[0]+'" y2="'+p[1]+'"/>'+st(p[0],p[1],'S'+(j+1))+'</g>'});s+='<rect class="hl" x="245" y="94" width="70" height="32" rx="6"/><text x="280" y="115" text-anchor="middle" style="font-size:13px">Hub</text>';if(cut)s+=cutMark(350,75)}
    if(cur==='hybrid'){s+='<line class="ln" x1="40" y1="60" x2="520" y2="60" style="stroke-width:4"/>';[90,180].forEach(function(x,j){s+='<line class="ln" x1="'+x+'" y1="60" x2="'+x+'" y2="24"/>'+st(x,24,'S'+(j+1))});s+='<line class="ln" x1="380" y1="60" x2="380" y2="110"/><rect class="hl" x="345" y="110" width="70" height="30" rx="6"/><text x="380" y="130" text-anchor="middle" style="font-size:13px">Hub</text>';
      [[290,195],[380,195],[470,195]].forEach(function(p,j){var off=cut&&j===2;s+='<g '+dead(off)+'><line class="ln" x1="380" y1="140" x2="'+p[0]+'" y2="'+(p[1]-14)+'"/>'+st(p[0],p[1],'S'+(j+3))+'</g>'});if(cut)s+=cutMark(430,168)}
    host.querySelector('[data-o]').innerHTML=s+'</svg>';
    host.querySelector('[data-n]').innerHTML={bus:'<b>Bus.</b> One shared cable, every station taps into it.',ring:'<b>Ring.</b> Stations connected in a closed loop.',star:'<b>Star.</b> Every station has its own cable to a hub or switch in the middle. What LANs use today.',hybrid:'<b>Hybrid.</b> A mix, here a star hanging off a bus.'}[cur]}
  host.querySelectorAll('[data-t]').forEach(function(b){b.onclick=function(){cur=b.dataset.t;cut=false;draw()}});
  draw();
}

/* CRC drop story */
function crcSvg(k){
  var fx=[150,280,410,410][k],bad=k>=1,s='<div class="dg" style="border:0;padding:0"><svg viewBox="0 0 560 170">';
  s+='<rect class="bx" x="10" y="60" width="70" height="40" rx="6"/><text x="45" y="85" text-anchor="middle">Sender</text><rect class="bx" x="480" y="60" width="70" height="40" rx="6"/><text x="515" y="85" text-anchor="middle">Receiver</text>';
  s+='<line class="ln" x1="80" y1="80" x2="480" y2="80"/>';
  if(k===1)s+='<path d="M230 40 l12 18 l-8 0 l12 18" style="fill:none;stroke:var(--bad);stroke-width:2.5"/><text x="250" y="34" style="font-size:13px;fill:var(--bad);font-weight:700">noise</text>';
  if(k<3)s+='<g><rect x="'+(fx-46)+'" y="64" width="92" height="32" rx="5" style="fill:'+(bad?'var(--bad-soft)':'var(--accent-soft)')+';stroke:'+(bad?'var(--bad)':'var(--accent)')+'"/><text x="'+fx+'" y="85" text-anchor="middle" class="mono" style="font-size:13px">'+(bad?'1011?101':'10110101')+'</text></g>';
  s+='<text x="'+(k<3?fx:300)+'" y="122" text-anchor="middle" style="font-size:13px;fill:var(--muted)">'+['CRC-32 attached: 7A3F…','bits flipped on the cable','CRC recomputed: mismatch','frame discarded, no ACK, no resend'][k]+'</text>';
  if(k===3)s+='<text x="515" y="50" text-anchor="middle" style="font-size:22px;fill:var(--bad);font-weight:700">✕</text><text x="12" y="140" style="font-size:13px;fill:var(--muted)">sender never told</text>';
  return s+'</svg></div>';
}

/* implementation finder over the 10, 100 and 1000 Mbps tables */
var IMPL=[
 {n:'10Base5',r:10,m:'Thick coax',b:['coax'],w:'-',d:500,e:'Manchester',t:'Bus'},{n:'10Base2',r:10,m:'Thin coax',b:['coax'],w:'-',d:185,e:'Manchester',t:'Bus'},
 {n:'10Base-T',r:10,m:'UTP',b:['UTP'],w:'2 pairs',d:100,e:'Manchester',t:'Star'},{n:'10Base-F',r:10,m:'Fiber',b:['Fiber'],w:'2 cables',d:2000,e:'Manchester',t:'Star'},
 {n:'100Base-TX',r:100,m:'STP (table) / Cat 5 UTP (figure)',b:['STP','UTP'],w:'2',d:100,e:'4B5B + MLT-3'},{n:'100Base-FX',r:100,m:'Fiber',b:['Fiber'],w:'2',d:185,e:'4B5B + NRZ-I'},
 {n:'100Base-T4',r:100,m:'UTP Cat 3',b:['UTP'],w:'4',d:100,e:'8B/6T (slide: Two 8B/6T)'},
 {n:'1000Base-SX',r:1000,m:'Fiber short wave',b:['Fiber'],w:'2',d:550,e:'8B/10B + NRZ'},{n:'1000Base-LX',r:1000,m:'Fiber long wave',b:['Fiber'],w:'2',d:5000,e:'8B/10B + NRZ'},
 {n:'1000Base-CX',r:1000,m:'STP',b:['STP'],w:'2',d:25,e:'8B/10B + NRZ'},{n:'1000Base-T (table: T4)',r:1000,m:'UTP',b:['UTP'],w:'4',d:100,e:'4D-PAM5'}];
function implFinder(host){
  var f={r:0,m:'',d:0};
  host.innerHTML='<div class="ctl"><span class="lbl">Rate</span>'+[0,10,100,1000].map(function(v){return '<button data-r="'+v+'">'+(v?v+' Mbps':'Any')+'</button>'}).join('')+'</div>'+
   '<div class="ctl" style="margin-top:6px"><span class="lbl">Medium</span>'+['','coax','UTP','STP','Fiber'].map(function(v){return '<button data-m="'+v+'">'+(v||'Any')+'</button>'}).join('')+'</div>'+
   '<div class="ctl" style="margin-top:6px"><label class="lbl" for="impd">Must reach at least <b data-dv>0</b> m</label><input id="impd" type="range" min="0" max="5000" step="25" value="0" style="flex:1;min-width:140px"></div>'+
   '<div data-o style="margin-top:12px"></div><div data-q style="margin-top:16px"></div>';
  function draw(){host.querySelectorAll('[data-r]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.r===f.r);b.style.fontWeight=+b.dataset.r===f.r?'700':''});
    host.querySelectorAll('[data-m]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.m===f.m);b.style.fontWeight=b.dataset.m===f.m?'700':''});
    host.querySelector('[data-dv]').textContent=f.d;
    var rows=IMPL.map(function(x){var ok=(!f.r||x.r===f.r)&&(!f.m||x.m.toLowerCase().indexOf(f.m.toLowerCase())>=0)&&x.d>=f.d;
      return '<tr style="'+(ok?'':'opacity:.28')+'"><td><b>'+x.n+'</b></td><td>'+x.m+'</td><td>'+x.d+' m</td><td>'+x.w+'</td><td>'+x.e+'</td></tr>'}).join('');
    var n=IMPL.filter(function(x){return (!f.r||x.r===f.r)&&(!f.m||x.m.toLowerCase().indexOf(f.m.toLowerCase())>=0)&&x.d>=f.d}).length;
    host.querySelector('[data-o]').innerHTML='<p class="note">'+(n?'<b>'+n+'</b> match'+(n>1?'es':''):'Nothing matches. Loosen a filter.')+'</p><div class="tbl" style="margin-top:8px"><table class="plain"><tr><th>Name</th><th>Medium</th><th>Max length</th><th>Wires</th><th>Encoding</th></tr>'+rows+'</table></div>'}
  host.querySelectorAll('[data-r]').forEach(function(b){b.onclick=function(){f.r=+b.dataset.r;draw()}});
  host.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){f.m=b.dataset.m;draw()}});
  host.querySelector('#impd').oninput=function(e){f.d=+e.target.value;draw()};
  function ask(){var kinds=['e','d','b'],k=kinds[Math.floor(Math.random()*kinds.length)],ans,val,same;
    if(k==='b'){var media=['coax','UTP','STP','Fiber'];val=media[Math.floor(Math.random()*media.length)];same=IMPL.filter(function(x){return x.b.indexOf(val)>=0});}
    else{var pool=IMPL;ans=pool[Math.floor(Math.random()*pool.length)];val=k==='d'?ans.d+' m':ans.e;same=pool.filter(function(x){return (k==='d'?x.d+' m':x.e)===val});}
    ans=same[Math.floor(Math.random()*same.length)];
    var wrong=IMPL.filter(function(x){return same.indexOf(x)<0}).sort(function(){return Math.random()-.5}).slice(0,3);var opts=wrong.concat([ans]).sort(function(){return Math.random()-.5});
    k=[k,k==='e'?'uses':k==='d'?'reaches up to':'runs on'];
    var q=host.querySelector('[data-q]');q.innerHTML='<p class="body" style="font-size:17px"><b>Drill:</b> which implementation '+k[1]+' <b>'+val+'</b>?</p><div class="choice">'+opts.map(function(o){return '<button data-a="'+o.n+'">'+o.n+'</button>'}).join('')+'</div><p class="note" data-f></p><div class="ctl"><button data-next>Another one</button></div>';
    q.querySelectorAll('[data-a]').forEach(function(b){b.onclick=function(){var ok=same.some(function(x){return x.n===b.dataset.a});q.querySelectorAll('[data-a]').forEach(function(c){c.disabled=true;if(same.some(function(x){return x.n===c.dataset.a}))c.classList.add('right');else if(c===b)c.classList.add('wrong')});q.querySelector('[data-f]').innerHTML=(ok?'<span class="ok-t">Right.</span> ':'<span class="no-t">It\'s '+same.map(function(x){return x.n}).join(' or ')+'.</span> ')+same.map(function(x){return x.n+': '+x.m+', '+x.d+' m, '+x.e}).join('. ')}});
    q.querySelector('[data-next]').onclick=ask}
  draw();ask();
}

/* half vs full duplex */
function duplexWidget(host){
  var mode='half';
  host.innerHTML='<div class="ctl"><button data-m="half">Shared, half duplex</button><button data-m="full">Switched, full duplex</button></div><div class="dg" data-o style="margin-top:10px"></div><p class="note" data-n></p>';
  function draw(){host.querySelectorAll('[data-m]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.m===mode);b.style.fontWeight=b.dataset.m===mode?'700':''});
    var s='<svg viewBox="0 0 560 170"><rect class="bx" x="20" y="60" width="80" height="44" rx="6"/><text x="60" y="87" text-anchor="middle">Station</text><rect class="hl" x="460" y="60" width="80" height="44" rx="6"/><text x="500" y="87" text-anchor="middle">Switch</text>';
    if(mode==='half'){s=s.replace('>Switch</text>','>Hub</text>');s+='<line class="ln" x1="100" y1="82" x2="460" y2="82" style="stroke-width:3"/>';
      if(MOTION){s+='<circle r="8" style="fill:var(--accent)"><animate attributeName="cx" values="100;280" dur="1.4s" repeatCount="indefinite"/><animate attributeName="cy" values="82;82" dur="1.4s" repeatCount="indefinite"/></circle><circle r="8" style="fill:var(--amber-dot)"><animate attributeName="cx" values="460;280" dur="1.4s" repeatCount="indefinite"/><animate attributeName="cy" values="82;82" dur="1.4s" repeatCount="indefinite"/></circle>'}
      s+='<text x="280" y="60" text-anchor="middle" style="font-size:14px;fill:var(--bad);font-weight:700">collision in the middle</text><text x="280" y="130" text-anchor="middle" style="font-size:13px;fill:var(--muted)">one wire, both directions take turns: CSMA/CD needed</text>'}
    else{s+='<line class="ln" x1="100" y1="70" x2="460" y2="70" style="stroke-width:3"/><line class="ln" x1="100" y1="96" x2="460" y2="96" style="stroke-width:3"/><text x="280" y="60" text-anchor="middle" style="font-size:13px">send link →</text><text x="280" y="118" text-anchor="middle" style="font-size:13px">← receive link</text>';
      s+=mover('M100 70 L460 70',1.4,7)+(MOTION?'<circle r="7" style="fill:var(--amber-dot)"><animateMotion dur="1.4s" repeatCount="indefinite" path="M460 96 L100 96"/></circle>':'');
      s+='<text x="280" y="150" text-anchor="middle" style="font-size:13px;fill:var(--muted)">two links, both directions at once: no CSMA/CD, 10 + 10 = 20 Mbps</text>'}
    host.querySelector('[data-o]').innerHTML=s+'</svg>';
    host.querySelector('[data-n]').innerHTML=mode==='half'?'On a shared link, sending and receiving use the <b>same wire</b>, so two frames can meet and collide.':'With full duplex, each direction has <b>its own link</b>. The frames never share a wire, so there is <mark>nothing to collide</mark> and each station gets 10 out + 10 in.'}
  host.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){mode=b.dataset.m;draw()}});draw();
}

/* today's topologies */
function topoToday(){
  function sw(x,y){return '<rect class="hl" x="'+(x-22)+'" y="'+(y-13)+'" width="44" height="26" rx="5"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" style="font-size:12px">SW</text>'}
  function pc(x,y){return '<rect class="bx" x="'+(x-12)+'" y="'+(y-9)+'" width="24" height="18" rx="3"/>'}
  function l(a,b,c,d){return '<line class="ln" x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+d+'"/>'}
  var s='<div class="dg"><svg viewBox="0 0 660 200"><g font-size="13">';
  s+=l(40,90,110,90)+pc(40,90)+pc(110,90)+'<text x="75" y="185" text-anchor="middle">Point-to-point</text>';
  s+=[[200,40],[260,40],[200,140],[260,140]].map(function(p){return l(230,90,p[0],p[1])+pc(p[0],p[1])}).join('')+sw(230,90)+'<text x="230" y="185" text-anchor="middle">Star</text>';
  s+=[[330,40],[330,140]].map(function(p){return l(360,90,p[0],p[1])+pc(p[0],p[1])}).join('')+[[430,40],[430,140]].map(function(p){return l(400,90,p[0],p[1])+pc(p[0],p[1])}).join('')+l(360,90,400,90)+sw(350,90)+sw(410,90)+'<text x="380" y="185" text-anchor="middle">Two stars</text>';
  s+=l(560,30,510,90)+l(560,30,610,90)+l(510,90,610,90)+sw(560,30)+sw(510,90)+sw(610,90)+[[490,145],[530,145]].map(function(p){return l(510,90,p[0],p[1])+pc(p[0],p[1])}).join('')+[[590,145],[630,145]].map(function(p){return l(610,90,p[0],p[1])+pc(p[0],p[1])}).join('')+'<text x="560" y="185" text-anchor="middle">Hierarchy of stars</text>';
  return s+'</g></svg></div>';
}
(function(){try{var st=document.createElement('style');st.textContent='.only-last [data-body]>div:not(:last-child),.only-last .box>div:not(:last-child){display:none}';document.head.appendChild(st)}catch(e){}})();
