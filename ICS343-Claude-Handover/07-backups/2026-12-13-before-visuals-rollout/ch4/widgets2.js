/* ===================== LESSON WIDGETS 2 (diagrams + animation) ===================== */
var MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function mover(path,dur,r){if(!MOTION)return '';return '<circle r="'+(r||7)+'" style="fill:var(--accent)"><animateMotion dur="'+(dur||1.6)+'s" repeatCount="indefinite" path="'+path+'"/></circle>'}

/* hop story on the slide's own layout: Alice and Link 1 on top, Link 2 down the right side, Link 3 and Bob at the bottom */
function hopSvg(k){
  function frame(x,y,ls,on,rot,below){var c=[[ls[0],30,1],[ls[1],30,1],['N1',30,0],['N8',30,0],['Data',50,0]],h='<g transform="translate('+x+','+y+')'+(rot?' rotate(-90)':'')+'"'+(on?'':' style="opacity:.4"')+'>',q=0;
    c.forEach(function(e){h+='<rect class="'+(e[2]&&on?'hl':'bx')+'" x="'+q+'" y="0" width="'+e[1]+'" height="26"/><text x="'+(q+e[1]/2)+'" y="18" text-anchor="middle" class="mono" style="font-size:14px;'+(e[2]&&on?'font-weight:800':'')+'">'+e[0]+'</text>';q+=e[1]});
    return h+'<text x="85" y="'+(rot||below?42:-8)+'" text-anchor="middle" style="font-size:13px;fill:var(--muted)">Frame</text></g>'}
  function reg(x,y,w,h,on){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" style="fill:'+(on?'var(--accent-soft)':'var(--soft)')+';stroke:'+(on?'var(--accent)':'none')+'"/>'}
  function pc(x,y,n,a,on){return '<rect class="'+(on?'hl':'bx')+'" x="'+(x-22)+'" y="'+(y-14)+'" width="44" height="28" rx="5"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" style="font-size:14px">'+n+'</text><text x="'+x+'" y="'+(y+32)+'" text-anchor="middle" style="font-size:14px;font-weight:700;fill:var(--accent)">'+a+'</text>'}
  function rt(x,y,n,on){return '<circle class="'+(on?'hl':'bx')+'" cx="'+x+'" cy="'+y+'" r="17"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" style="font-size:14px">'+n+'</text>'}
  var paths=['M62 92 H355','M389 92 H420 V292 H389','M355 292 H62'],A='font-size:14px;font-weight:700;fill:var(--accent)',h='<div class="dg" style="border:0;padding:0"><svg data-mw="1" viewBox="0 0 480 366"><g style="font-size:15px">';
  h+=reg(4,34,296,96,k===0)+reg(404,104,72,178,k===1)+reg(4,254,296,100,k===2);
  h+='<text x="294" y="124" text-anchor="end" style="font-size:14px;fill:var(--muted)">Link 1</text><text x="476" y="98" text-anchor="end" style="font-size:14px;fill:var(--muted)">Link 2</text><text x="294" y="272" text-anchor="end" style="font-size:14px;fill:var(--muted)">Link 3</text>';
  paths.forEach(function(p,j){h+='<path d="'+p+'" style="fill:none;stroke:'+(j===k?'var(--accent)':'var(--muted)')+';stroke-width:'+(j===k?3.5:1.3)+'"/>'});
  h+='<line class="ln" x1="372" y1="75" x2="372" y2="58"/><text x="372" y="14" text-anchor="middle" style="font-size:14px;fill:var(--muted)">To another link</text><text x="372" y="52" text-anchor="middle" style="'+A+'">N3 L3</text>';
  h+='<line class="ln" x1="372" y1="309" x2="372" y2="326"/><text x="372" y="342" text-anchor="middle" style="'+A+'">N6 L6</text><text x="372" y="360" text-anchor="middle" style="font-size:14px;fill:var(--muted)">To another network</text>';
  h+=pc(40,92,'Alice','N1 L1',k===0)+rt(372,92,'R1',k<=1)+rt(372,292,'R2',k>=1)+pc(40,292,'Bob','N8 L8',k===2);
  h+='<text x="350" y="118" text-anchor="end" style="'+A+'">N2 L2</text><text x="394" y="84" style="'+A+'">N4 L4</text><text x="394" y="316" style="'+A+'">N5 L5</text><text x="350" y="276" text-anchor="end" style="'+A+'">N7 L7</text>';
  h+=frame(110,48,['L2','L1'],k===0);if(k>=1)h+=frame(430,278,['L5','L4'],k===1,true);if(k>=2)h+=frame(110,306,['L8','L7'],true,false,true);
  h+=mover(paths[k],1.8);
  h+='<rect class="bx" x="6" y="164" width="158" height="52" rx="10"/><text x="16" y="186" style="font-size:14px">N: IP address</text><text x="16" y="205" style="font-size:14px">L: Link-layer address</text>';
  h+='<text x="174" y="166" style="'+A+'">Order of addresses</text><text x="174" y="188" style="font-size:14px">IP: source-destination</text><text x="174" y="207" style="font-size:14px">Link-layer: destination-source</text>';
  return h+'</g></svg></div>';
}

/* topology switcher with "cut a cable" */
function topoWidget(host){
  var T={bus:{n:'Bus',say:'Cut the shared cable and the bus splits in two. Stations on one side can no longer reach the other, and a coax bus also loses its proper termination, so the whole segment can fail.'},
         ring:{n:'Ring',say:'A simple ring has one path around the loop. Cut one link and the circle is broken, so traffic that had to pass that point stops.'},
         star:{n:'Star',say:'Only the station on the cut cable drops off. Everyone else still reaches the hub or switch. That fault isolation is a big reason star won.'},
         hybrid:{n:'Hybrid',say:'It depends on which part you cut. Here a star hangs off a bus: cut a star cable and one station drops, cut the bus and the two sides split.'}};
  var cur='bus',cut=false;
  host.innerHTML='<div class="ctl">'+Object.keys(T).map(function(k){return '<button data-t="'+k+'">'+T[k].n+'</button>'}).join('')+'<button data-cut>Cut a cable</button></div><div class="dg" data-o style="margin-top:10px"></div><p class="note" data-n></p>';
  function st(x,y,lab){return '<rect class="bx" x="'+(x-20)+'" y="'+(y-14)+'" width="40" height="28" rx="5"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" style="font-size:16px">'+lab+'</text>'}
  function cutMark(x,y){return '<text x="'+x+'" y="'+(y+6)+'" text-anchor="middle" style="font-size:20px;fill:var(--bad);font-weight:700">✕</text>'}
  function draw(){var s='<svg data-mw="1" viewBox="0 0 560 220">',dead=function(on){return on?'style="opacity:.3"':''};
    host.querySelectorAll('[data-t]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.t===cur)});host.querySelector('[data-cut]').textContent=cut?'Repair the cable':'Cut a cable';
    if(cur==='bus'){s+='<line class="ln" x1="40" y1="110" x2="520" y2="110" style="stroke-width:4"/>';[100,200,300,400,480].forEach(function(x,j){var off=cut&&x>300;s+='<g '+dead(off)+'><line class="ln" x1="'+x+'" y1="110" x2="'+x+'" y2="'+(j%2?150:70)+'"/>'+st(x,j%2?164:56,'S'+(j+1))+'</g>'});if(cut)s+=cutMark(350,110)}
    if(cur==='ring'){var P=[[280,30],[440,90],[400,190],[160,190],[120,90]];P.forEach(function(p,j){var q=P[(j+1)%5];s+='<line class="ln" x1="'+p[0]+'" y1="'+p[1]+'" x2="'+q[0]+'" y2="'+q[1]+'" '+(cut&&j===1?'style="opacity:.25;stroke-dasharray:5 5"':'')+'/>'});P.forEach(function(p,j){s+=st(p[0],p[1],'S'+(j+1))});if(cut)s+=cutMark(420,140)}
    if(cur==='star'){var C=[280,110],Q=[[140,40],[420,40],[110,170],[450,170],[280,200]];Q.forEach(function(p,j){var off=cut&&j===1;s+='<g '+dead(off)+'><line class="ln" x1="'+C[0]+'" y1="'+C[1]+'" x2="'+p[0]+'" y2="'+p[1]+'"/>'+st(p[0],p[1],'S'+(j+1))+'</g>'});s+='<rect class="hl" x="245" y="94" width="70" height="32" rx="6"/><text x="280" y="115" text-anchor="middle" style="font-size:16px">Hub</text>';if(cut)s+=cutMark(350,75)}
    if(cur==='hybrid'){s+='<line class="ln" x1="40" y1="60" x2="520" y2="60" style="stroke-width:4"/>';[90,180].forEach(function(x,j){s+='<line class="ln" x1="'+x+'" y1="60" x2="'+x+'" y2="24"/>'+st(x,24,'S'+(j+1))});s+='<line class="ln" x1="380" y1="60" x2="380" y2="110"/><rect class="hl" x="345" y="110" width="70" height="30" rx="6"/><text x="380" y="130" text-anchor="middle" style="font-size:16px">Hub</text>';
      [[290,195],[380,195],[470,195]].forEach(function(p,j){var off=cut&&j===2;s+='<g '+dead(off)+'><line class="ln" x1="380" y1="140" x2="'+p[0]+'" y2="'+(p[1]-14)+'"/>'+st(p[0],p[1],'S'+(j+3))+'</g>'});if(cut)s+=cutMark(430,168)}
    host.querySelector('[data-o]').innerHTML=s+'</svg>';
    host.querySelector('[data-n]').innerHTML={bus:'<b>Bus.</b> One shared cable, every station taps into it.',ring:'<b>Ring.</b> Stations connected in a closed loop.',star:'<b>Star.</b> Every station has its own cable to a hub or switch in the middle. What LANs use today.',hybrid:'<b>Hybrid.</b> A mix, here a star hanging off a bus.'}[cur]+(cut?' <b>Cable cut.</b> '+T[cur].say:'')}
  host.querySelector('[data-cut]').onclick=function(){cut=!cut;draw()};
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
  s+='<text x="'+(k<3?fx:300)+'" y="122" text-anchor="middle" style="font-size:13px;fill:var(--muted)">'+['CRC-32 attached: 7A3F…','bits flipped on the cable','recomputed CRC does not match','frame discarded, no ACK, no resend'][k]+'</text>';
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
function implMatch(x,f){return (!f.r||x.r===f.r)&&(!f.m||x.b.indexOf(f.m)>=0)&&x.d>=f.d}
function implFinder(host){
  var f={r:0,m:'',d:0};
  host.innerHTML='<p class="wl">Set a rate, a medium or a distance. Rows that cannot do the job fade out, so what is left is the answer.</p><div class="ctl" style="margin-top:0"><span class="lbl">Rate</span>'+[0,10,100,1000].map(function(v){return '<button data-r="'+v+'">'+(v?v+' Mbps':'Any')+'</button>'}).join('')+'</div>'+
   '<div class="ctl" style="margin-top:6px"><span class="lbl">Medium</span>'+['','coax','UTP','STP','Fiber'].map(function(v){return '<button data-m="'+v+'">'+(v||'Any')+'</button>'}).join('')+'</div>'+
   '<div class="ctl" style="margin-top:6px"><label class="lbl" for="impd">Must reach at least <b data-dv>0</b> m</label><input id="impd" type="range" min="0" max="5000" step="25" value="0" style="flex:1;min-width:140px"></div>'+
   '<div data-o style="margin-top:12px"></div>';
  function draw(){wmPress(host.querySelectorAll('[data-r]'),function(b){return +b.dataset.r===f.r});wmPress(host.querySelectorAll('[data-m]'),function(b){return b.dataset.m===f.m});
    host.querySelector('[data-dv]').textContent=f.d;
    var rows=IMPL.map(function(x){return '<tr style="'+(implMatch(x,f)?'':'opacity:.28')+'"><td><b>'+x.n+'</b></td><td>'+x.m+'</td><td>'+x.d+' m</td><td>'+x.w+'</td><td>'+x.e+'</td></tr>'}).join('');
    var n=IMPL.filter(function(x){return implMatch(x,f)}).length;
    host.querySelector('[data-o]').innerHTML='<p class="note">'+(n?'<b>'+n+'</b> of '+IMPL.length+' match'+(n>1?'':'es'):'Nothing matches. Loosen a filter.')+'</p><div class="tbl" style="margin-top:8px"><table class="plain"><tr><th>Implementation</th><th>Medium</th><th>Medium Length</th><th>Wires</th><th>Encoding</th></tr>'+rows+'</table></div>'}
  host.querySelectorAll('[data-r]').forEach(function(b){b.onclick=function(){f.r=+b.dataset.r;draw()}});
  host.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){f.m=b.dataset.m;draw()}});
  host.querySelector('#impd').oninput=function(e){f.d=+e.target.value;draw()};
  draw();
}
/* table lookup drill, lives on a practice slide */
function implDrill(host){
  host.innerHTML='<div data-q></div>';
  function ask(){var kinds=['e','d','b'],k=kinds[Math.floor(Math.random()*kinds.length)],ans,val,same;
    if(k==='b'){var media=['coax','UTP','STP','Fiber'];val=media[Math.floor(Math.random()*media.length)];same=IMPL.filter(function(x){return x.b.indexOf(val)>=0});}
    else{var pool=IMPL;ans=pool[Math.floor(Math.random()*pool.length)];val=k==='d'?ans.d+' m':ans.e;same=pool.filter(function(x){return (k==='d'?x.d+' m':x.e)===val});}
    ans=same[Math.floor(Math.random()*same.length)];
    var wrong=IMPL.filter(function(x){return same.indexOf(x)<0}).sort(function(){return Math.random()-.5}).slice(0,3);var opts=wrong.concat([ans]).sort(function(){return Math.random()-.5});
    k=[k,k==='e'?'uses':k==='d'?'reaches up to':'runs on'];
    var q=host.querySelector('[data-q]');q.innerHTML='<p class="body" style="font-size:17px">Which implementation '+k[1]+' <b>'+val+'</b>?</p><div class="choice">'+opts.map(function(o){return '<button data-a="'+o.n+'">'+o.n+'</button>'}).join('')+'</div><p class="note" data-f></p><div class="ctl"><button data-next>Another one</button></div>';
    q.querySelectorAll('[data-a]').forEach(function(b){b.onclick=function(){var ok=same.some(function(x){return x.n===b.dataset.a});q.querySelectorAll('[data-a]').forEach(function(c){c.disabled=true;if(same.some(function(x){return x.n===c.dataset.a}))c.classList.add('right');else if(c===b)c.classList.add('wrong')});q.querySelector('[data-f]').innerHTML=(ok?'<span class="ok-t">Right.</span> ':'<span class="no-t">It\'s '+same.map(function(x){return x.n}).join(' or ')+'.</span> ')+same.map(function(x){return x.n+': '+x.m+', '+x.d+' m, '+x.e}).join('. ')}});
    q.querySelector('[data-next]').onclick=ask}
  ask();
}

/* full-duplex switched Ethernet on the slide's figure: Switch in the middle, a Transmit and a Receive link to every station */
function duplexModel(host){
  var mode='full',sS=true,sW=true,mid='dx'+(++WM_ID);
  host.innerHTML='<p class="wl">Both ends want to talk at the same moment. Switch between one shared link and the slide\'s two links, <b>Transmit</b> and <b>Receive</b>, and watch what happens in the middle of each cable.</p>'+
   '<div class="ctl" style="margin-top:0"><button data-m="half">One shared link (half duplex)</button><button data-m="full">Two links (full duplex)</button></div><div class="ctl" style="margin-top:8px"><span class="lbl">Sending now</span><button data-w="s">Stations</button><button data-w="w">Switch</button></div><div class="dg" data-o style="margin-top:10px"></div><p class="note" data-n></p>';
  var P=[[52,70],[428,70],[96,226],[240,268],[384,226]],Q=[[196,70],[284,70],[206,104],[240,106],[274,104]];
  function dot(a,b,col,half){if(!MOTION)return '';var x2=half?(a[0]+b[0])/2:b[0],y2=half?(a[1]+b[1])/2:b[1];return '<circle r="6" style="fill:'+col+'"><animateMotion dur="'+(half?1.1:1.6)+'s" repeatCount="indefinite" path="M'+a[0]+' '+a[1]+' L'+x2+' '+y2+'"/></circle>'}
  function draw(){wmPress(host.querySelectorAll('[data-m]'),function(b){return b.dataset.m===mode});wmPress(host.querySelectorAll('[data-w]'),function(b){return b.dataset.w==='s'?sS:sW});
    var full=mode==='full',clash=!full&&sS&&sW,s='<svg data-mw="1" viewBox="0 0 480 300" role="img" aria-label="Switch with five stations, '+(full?'two links each':'one shared link each')+'"><g style="font-size:15px"><defs><marker id="'+mid+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" style="fill:var(--ink)"/></marker></defs>';
    P.forEach(function(p,j){var q=Q[j],dx=q[0]-p[0],dy=q[1]-p[1],L=Math.sqrt(dx*dx+dy*dy),ux=dx/L,uy=dy/L,nx=-uy,ny=ux,a0=[p[0]+ux*26,p[1]+uy*26],a1=[q[0]-ux*4,q[1]-uy*4],ang=Math.atan2(dy,dx)*180/Math.PI,mx=(a0[0]+a1[0])/2,my=(a0[1]+a1[1])/2;
      if(ang>90||ang<-90)ang+=180;if(ny>0.01||(Math.abs(ny)<=0.01&&nx>0)){nx=-nx;ny=-ny}
      function off(pt,k){return [pt[0]+nx*k,pt[1]+ny*k]}
      function lab(t,k,on){var c=off([mx,my],k);return '<text x="'+c[0]+'" y="'+c[1]+'" text-anchor="middle" dominant-baseline="middle" transform="rotate('+ang+' '+c[0]+' '+c[1]+')" style="font-size:14px;'+(on?'font-weight:800;fill:var(--accent)':'fill:var(--muted)')+'">'+t+'</text>'}
      if(full){var t0=off(a0,7),t1=off(a1,7),r0=off(a0,-7),r1=off(a1,-7);
        s+='<line x1="'+t0[0]+'" y1="'+t0[1]+'" x2="'+t1[0]+'" y2="'+t1[1]+'" marker-end="url(#'+mid+')" style="stroke:var(--ink);stroke-width:2"/><line x1="'+r1[0]+'" y1="'+r1[1]+'" x2="'+r0[0]+'" y2="'+r0[1]+'" marker-end="url(#'+mid+')" style="stroke:var(--ink);stroke-width:2"/>';
        s+=lab('Transmit',20,sS)+lab('Receive',-20,sW)+(sS?dot(t0,t1,'var(--accent)'):'')+(sW?dot(r1,r0,'var(--amber-dot)'):'')}
      else{s+='<line x1="'+a0[0]+'" y1="'+a0[1]+'" x2="'+a1[0]+'" y2="'+a1[1]+'" style="stroke:'+(clash?'var(--bad)':'var(--ink)')+';stroke-width:2.5"/>'+(sS?dot(a0,a1,'var(--accent)',clash):'')+(sW?dot(a1,a0,'var(--amber-dot)',clash):'');
        if(clash)s+='<text x="'+mx+'" y="'+(my+7)+'" text-anchor="middle" style="font-size:20px;font-weight:800;fill:var(--bad);paint-order:stroke;stroke:var(--card);stroke-width:4">✕</text>';else if(j<2)s+=lab('one link',14,false)}
      s+='<rect class="bx" x="'+(p[0]-22)+'" y="'+(p[1]-15)+'" width="44" height="30" rx="5"/><text x="'+p[0]+'" y="'+(p[1]+5)+'" text-anchor="middle" style="font-size:14px">'+'ABCDE'[j]+'</text>'});
    s+='<text x="240" y="24" text-anchor="middle">Switch</text><rect class="hl" x="196" y="34" width="88" height="72" rx="4"/>';
    host.querySelector('[data-o]').innerHTML=s+'</g></svg>';
    host.querySelector('[data-n]').innerHTML=full?'Each direction has <b>its own link</b>, so a frame going out can never meet a frame coming in. Nothing to collide with means <b>no need for CSMA/CD</b>, and each station gets 10 Mbps out + 10 Mbps in = <b>20 Mbps</b>.':
      (clash?'<span class="no-t">Collision on every cable.</span> ':'Only one side is sending, so nothing collides this time. ')+'With one shared link, a station and the switch port must take turns on the same wire. That is CSMA/CD, and the two directions share one <b>10 Mbps</b>.'}
  host.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){mode=b.dataset.m;draw()}});
  host.querySelectorAll('[data-w]').forEach(function(b){b.onclick=function(){if(b.dataset.w==='s')sS=!sS;else sW=!sW;draw()}});draw();
}

/* today's topologies, laid out and lettered like the slide */
function topoToday(){
  function sw(x,y){return '<rect class="hl" x="'+(x-30)+'" y="'+(y-13)+'" width="60" height="26" rx="3"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" style="font-size:14px">Switch</text>'}
  function pc(x,y){return '<rect class="bx" x="'+(x-13)+'" y="'+(y-10)+'" width="26" height="20" rx="3"/>'}
  function l(a,b,c,d){return '<line class="ln" x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+d+'"/>'}
  function star(x,y){return [-56,0,56].map(function(d){return l(x,y,x+d,y+62)+pc(x+d,y+62)}).join('')+sw(x,y)}
  var s='<div class="dg"><svg data-mw="1" viewBox="0 0 480 440" role="img" aria-label="Common LAN topologies"><g style="font-size:15px">';
  s+=l(50,84,170,84)+pc(50,84)+pc(170,84)+'<text x="20" y="124">a. Point-to-point</text>';
  s+=star(360,22)+'<text x="280" y="124">b. Star</text>';
  s+=l(120,162,360,162)+star(120,162)+star(360,162)+'<text x="20" y="262">c. Two stars</text>';
  s+=l(240,296,120,340)+l(240,296,360,340)+l(120,340,360,340)+sw(240,296)+star(120,340)+star(360,340)+'<text x="20" y="434">d. Hierarchy of stars</text>';
  return s+'</g></svg></div>';
}
(function(){try{var st=document.createElement('style');st.textContent=/* the show-only-the-newest-step rule lives in design/lesson.css */
 '.panel .ctl button{min-height:44px}.wl{font:500 15.5px/1.5 var(--f-ui);color:var(--text);margin:0 0 12px}.wl b{font-weight:780;color:var(--bold)}'+
 '.mw-t{display:flex;flex-wrap:wrap;gap:12px 6px}.mw-g{flex:1 1 100%;display:grid;grid-template-columns:auto repeat(3,minmax(0,1fr));gap:3px 4px;align-items:stretch}'+
 '.mw-l{font:600 12.5px/1.2 var(--f-ui);color:var(--muted);display:flex;align-items:center;padding-right:4px}'+
 '.mw-h,.mw-c{display:flex;align-items:center;justify-content:center;border-radius:8px;font-family:var(--f-mono);color:var(--ink);min-width:0}'+
 '.mw-h{min-height:44px;border:1px solid var(--line);background:var(--card);font-size:17px;font-weight:700;cursor:pointer}.mw-c{min-height:32px;font-size:13.5px;background:var(--soft)}.mw-c.tx{color:var(--accent);font-weight:700}'+
 '.mw-h.on{border-color:var(--accent);background:var(--accent-soft)}.mw-c.on{background:var(--accent-soft)}'+
 '@media (min-width:641px){.mw-g{flex:1 1 0}.mw-g+.mw-g{grid-template-columns:repeat(3,minmax(0,1fr))}.mw-g+.mw-g .mw-l{display:none}}'+
 '.mw-z{max-width:440px;margin-inline:-11px}@media (min-width:641px){.mw-z{margin-inline:0}}.mw-bits{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));padding-left:1px}'+
 '.mw-bits button,.mw-bits span{min-height:48px;display:flex;align-items:center;justify-content:center;font:700 19px var(--f-mono);border:1px solid var(--line);background:var(--card);color:var(--ink);margin-left:-1px;padding:0;border-radius:0}'+
 '.mw-bits button{cursor:pointer}.mw-bits .lsb{background:var(--accent-soft);border-color:var(--accent);position:relative;z-index:1}'+
 '.mw-x{display:block;width:100%;height:60px}'+
 '.cm-a{font-size:21px;font-weight:700;letter-spacing:.02em;margin:14px 0 6px;color:var(--ink);overflow-wrap:anywhere}.cm-d{color:var(--accent);border-bottom:3px solid var(--accent)}'+
 '.cm-s{display:flex;flex-direction:column;gap:6px;margin-top:12px}.cm-r{display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-areas:"n v" "a a";gap:2px 10px;align-items:baseline;padding:9px 12px;border-radius:10px;background:var(--soft);border:1px solid transparent;font:500 14px/1.35 var(--f-ui);opacity:.62}'+
 '.cm-r>b{grid-area:n}.cm-r .mono{grid-area:a;font-size:13px;color:var(--muted)}.cm-v{grid-area:v}.cm-r.k{opacity:1;border-color:var(--good);background:var(--good-soft)}.cm-v{text-align:right;font-weight:700}.cm-v small{font-weight:500;font-size:13px;color:var(--muted);margin-left:8px}'+
 '.ef-w{display:flex;flex-direction:column;gap:6px;margin-top:10px;font:500 15px/1.4 var(--f-ui)}.ef-w div{display:flex;flex-wrap:wrap;justify-content:space-between;gap:2px 14px;padding:8px 12px;border-radius:10px;background:var(--soft)}.ef-w b{font-family:var(--f-mono);font-weight:700;color:var(--bold)}.ef-w div:last-child b{color:var(--accent)}'+
 '.ef-bar{height:14px;border-radius:7px;background:var(--track);overflow:hidden;margin-top:10px}.ef-bar i{display:block;height:100%;background:var(--accent);transition:width .2s}'+
 '.dm-ch{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.dm-ch button{width:46px;height:44px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:700 15px var(--f-ui);cursor:pointer;padding:0}.dm-ch button[aria-pressed="true"]{border-color:var(--accent);background:var(--accent-soft)}'+
 '@media (prefers-reduced-motion:reduce){.ef-bar i{transition:none}}';document.head.appendChild(st)}catch(e){}})();

/* slide 19: the maximum frame length is there for fairness. A has 12,000 bytes to send, B has one short frame; the
   cap on A's frame size decides how long B waits for the cable */
function fairModel(host){
  var cap=1500,TOT=12000,BB=64,R=1e7;
  host.innerHTML='<p class="wl">A has <b>12,000 bytes</b> to send. Just after A starts, B wants to send one short <b>64-byte</b> frame. B can only start when the cable goes quiet, after one of A\'s frames ends. Change how big A\'s frames may be and watch how long B waits.</p>'+
   '<div class="ctl" style="margin-top:0"><span class="lbl">Most data per frame</span><button data-c="1500">1500 bytes (Ethernet)</button><button data-c="4000">4000 bytes</button><button data-c="0">No maximum</button></div><div class="dg" data-o style="margin-top:12px"></div><p class="note" data-n></p>';
  function ms(bytes){return bytes*8/R*1000}
  function draw(){wmPress(host.querySelectorAll('[data-c]'),function(b){return +b.dataset.c===cap});
    var per=cap||TOT,fr=[],left=TOT;while(left>0){var d=Math.min(per,left);fr.push(Math.max(46,d)+18);left-=d}
    var seq=[['A',fr[0]],['B',BB]].concat(fr.slice(1).map(function(f){return ['A',f]})),gap=0.12,T=0;seq.forEach(function(q){T+=ms(q[1])+gap});
    var x=function(t){return 20+440*t/T},t=0,s='<svg data-mw="1" viewBox="0 0 480 170" role="img" aria-label="Timeline of the shared cable: A sends in '+fr.length+' frame'+(fr.length>1?'s':'')+', B waits '+wmNum(ms(fr[0]),2)+' ms"><g style="font-size:15px">';
    s+='<text x="20" y="18">The shared cable over time</text><line x1="20" y1="90" x2="460" y2="90" style="stroke:var(--ink);stroke-width:1.5"/>';
    seq.forEach(function(q){var w=ms(q[1]),isB=q[0]==='B';s+='<rect x="'+x(t)+'" y="'+(isB?58:62)+'" width="'+Math.max(2,x(t+w)-x(t)-1)+'" height="'+(isB?32:28)+'" rx="2" style="fill:'+(isB?'var(--amber-dot)':'var(--accent)')+';opacity:'+(isB?1:.75)+'"/>';
      if(!isB&&x(t+w)-x(t)>26)s+='<text x="'+(x(t)+x(t+w))/2+'" y="81" text-anchor="middle" style="font-size:14px;fill:var(--card);font-weight:700">A</text>';t+=w+gap});
    var bs=x(ms(fr[0])+gap);
    s+='<path d="M20 108 V118 M'+bs+' 108 V118 M20 113 H'+bs+'" class="ln" style="stroke:var(--amber)"/><text x="'+Math.min(Math.max((20+bs)/2,90),400)+'" y="136" text-anchor="middle" style="font-size:15px;font-weight:800;fill:var(--amber)">B waits '+wmNum(ms(fr[0]),2)+' ms</text>';
    s+='<text x="'+bs+'" y="50" text-anchor="middle" style="font-size:14px;font-weight:700">B</text><text x="20" y="160" style="font-size:14px;fill:var(--muted)">0 ms</text><text x="460" y="160" text-anchor="end" style="font-size:14px;fill:var(--muted)">'+wmNum(T,1)+' ms at 10 Mbps</text>';
    host.querySelector('[data-o]').innerHTML=s+'</g></svg>';
    host.querySelector('[data-n]').innerHTML=(cap?'A has to cut its data into <b>'+fr.length+' frames</b> of at most '+cap+' bytes. The first one is '+fr[0]+' bytes, so B gets the cable after <b>'+wmNum(ms(fr[0]),2)+' ms</b>.':'With no maximum, A sends everything as <b>one '+fr[0]+'-byte frame</b> and holds the cable the whole time. B waits <b>'+wmNum(ms(fr[0]),2)+' ms</b>, and any other station waits with it.')+
      ' The 1500-byte cap (1518-byte frame) keeps one station from holding the shared cable too long. That is the <mark>fairness</mark> job of the maximum; the minimum is for collision detection.'}
  host.querySelectorAll('[data-c]').forEach(function(b){b.onclick=function(){cap=+b.dataset.c;draw()}});draw();
}

/* slides 20 to 23: bridging and switching raise the bandwidth each station gets. 12 stations, 10 Mbps */
function bwModel(host){
  var M={hub:{n:'No bridge',g:1,fd:0},br2:{n:'Bridge, 2 ports',g:2,fd:0},br4:{n:'Bridge, 4 ports',g:4,fd:0},sw:{n:'Switch',g:12,fd:0},fd:{n:'Full-duplex switch',g:12,fd:1}},mode='hub';
  host.innerHTML='<p class="wl">Twelve stations on 10 Mbps Ethernet, all busy. Stations in the same dashed <b>collision domain</b> share its 10 Mbps. Split the network and read what each station gets.</p>'+
   '<div class="ctl" style="margin-top:0">'+Object.keys(M).map(function(k){return '<button data-b="'+k+'">'+M[k].n+'</button>'}).join('')+'</div><div class="dg" data-o style="margin-top:12px"></div><p class="note" data-n></p>';
  function draw(){var c=M[mode],per=c.g===12?1:12/c.g,share=c.fd?20:10/per,shs=wmNum(share,2);
    wmPress(host.querySelectorAll('[data-b]'),function(b){return b.dataset.b===mode});
    var s='<svg data-mw="1" viewBox="0 0 480 200" role="img" aria-label="'+c.g+' collision domain'+(c.g>1?'s':'')+', each station gets '+shs+' Mbps"><g style="font-size:15px">';
    var W=440/c.g;
    for(var gi=0;gi<c.g;gi++){var x0=20+gi*W;s+='<rect x="'+(x0+3)+'" y="30" width="'+(W-6)+'" height="104" rx="6" style="fill:var(--amber-soft);stroke:var(--amber);stroke-dasharray:5 4"/>';
      if(c.g<12)s+='<text x="'+(x0+W/2)+'" y="24" text-anchor="middle" style="font-size:14px;fill:var(--amber)">Domain '+(gi+1)+': 10 Mbps</text>'}
    if(c.g===12)s+='<text x="240" y="22" text-anchor="middle" style="font-size:14px;fill:var(--amber)">12 domains, one station each</text>';
    for(var k=0;k<12;k++){var sw=440/12,cx=20+sw*k+sw/2;s+='<rect class="bx" x="'+(cx-14)+'" y="50" width="28" height="24" rx="4"/><text x="'+cx+'" y="67" text-anchor="middle" style="font-size:13px">'+(k+1)+'</text>';
      if(c.g<12)s+='<line x1="'+cx+'" y1="74" x2="'+cx+'" y2="100" class="ln"/>';else s+=c.fd?'<path d="M'+(cx-4)+' 74 V112 M'+(cx+4)+' 74 V112" class="ln"/>':'<line x1="'+cx+'" y1="74" x2="'+cx+'" y2="112" class="ln"/>'}
    if(c.g<12)for(gi=0;gi<c.g;gi++){var a=20+gi*W+10,b=20+(gi+1)*W-10;s+='<line x1="'+a+'" y1="100" x2="'+b+'" y2="100" style="stroke:var(--ink);stroke-width:3"/>'}
    if(c.g>1){var lbl=c.g===12?'Switch':'Bridge';s+='<rect class="hl" x="180" y="'+(c.g===12?112:112)+'" width="120" height="30" rx="4"/><text x="240" y="132" text-anchor="middle">'+lbl+'</text>';
      if(c.g<12)for(gi=0;gi<c.g;gi++){var mx=20+gi*W+W/2;s+='<path d="M'+mx+' 100 L'+(200+80*gi/(c.g-1))+' 112" class="ln"/>'}}
    s+='<text x="240" y="176" text-anchor="middle" class="lb" style="font-size:16px">Each station gets '+(c.fd?'10 out + 10 in = ':per>1?'10 / '+per+' = ':'')+shs+' Mbps</text><text x="240" y="194" text-anchor="middle" style="font-size:14px;fill:var(--muted)">'+(c.fd?'no CSMA/CD needed':'CSMA/CD still used inside each domain')+'</text>';
    host.querySelector('[data-o]').innerHTML=s+'</g></svg>';
    host.querySelector('[data-n]').innerHTML={hub:'One collision domain. Twelve busy stations share one 10 Mbps, so each gets about <b>0.83 Mbps</b>, and any two that send together collide.',
      br2:'The bridge cuts the network in <b>two collision domains</b>. Each 10 Mbps is now shared by 6 stations, so each gets <b>1.67 Mbps</b>. That is the slide\'s two benefits of bridging: <mark>separating collision domains and raising the bandwidth</mark>.',
      br4:'A bridge with more ports makes smaller domains. Now 3 stations share each domain, so each gets <b>3.33 Mbps</b>, and fewer stations can collide with each other.',
      sw:'A switch is an <b>N-port bridge</b>: one station per port, so every station is its own collision domain and has the whole <b>10 Mbps</b>.',
      fd:'Each station has two links, one to transmit and one to receive. Nothing can collide, so <b>no CSMA/CD</b>, and the bandwidth doubles from 10 to <b>20 Mbps</b>.'}[mode]}
  host.querySelectorAll('[data-b]').forEach(function(b){b.onclick=function(){mode=b.dataset.b;draw()}});draw();
}
