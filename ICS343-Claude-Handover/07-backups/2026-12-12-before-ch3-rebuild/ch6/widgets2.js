/* ===================== LESSON WIDGETS 2 (diagrams + models) ===================== */
var MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function mover(path,dur,r,fill){if(!MOTION)return '';return '<circle r="'+(r||7)+'" style="fill:'+(fill||'var(--accent)')+'"><animateMotion dur="'+(dur||1.6)+'s" repeatCount="indefinite" path="'+path+'"/></circle>'}

/* spanning tree, step by step, on the slide-22 network */
function stpSteps(k){
  var P={S1:[200,50],S2:[90,160],S3:[310,160],S4:[310,250]},ID={S1:1,S2:12,S3:20,S4:31},E=[['S1','S2'],['S1','S3'],['S2','S3'],['S3','S4']],tree={'S1-S2':1,'S1-S3':1,'S3-S4':1},hop={S1:0,S2:1,S3:1,S4:2};
  var s='<div class="dg" style="border:0;padding:0"><svg viewBox="0 0 520 290">';
  E.forEach(function(e){var a=P[e[0]],b=P[e[1]],key=e.join('-'),onT=tree[key];var st=k>=2&&onT?'stroke:var(--ink);stroke-width:4':k>=3&&!onT?'stroke:var(--bad);stroke-width:2.5;stroke-dasharray:8 6':k===2&&!onT?'stroke:var(--line);stroke-width:2':'stroke:var(--ink);stroke-width:2';
    s+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" style="'+st+'"/>';
    if(k>=3&&!onT)s+='<text x="'+((a[0]+b[0])/2)+'" y="'+((a[1]+b[1])/2-10)+'" text-anchor="middle" style="fill:var(--bad);font-size:13px;font-weight:700">BLOCKED</text>'});
  Object.keys(P).forEach(function(n){var p=P[n],root=k>=0&&n==='S1';s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="27" style="fill:'+(root?'var(--mark)':'var(--card)')+';stroke:var(--ink);stroke-width:1.6"/><text x="'+p[0]+'" y="'+(p[1]-2)+'" text-anchor="middle" style="font-weight:700;'+(root?'fill:var(--mark-ink)':'')+'">'+n+'</text><text x="'+p[0]+'" y="'+(p[1]+14)+'" text-anchor="middle" style="font-size:12px;'+(root?'fill:var(--mark-ink)':'')+'">ID '+ID[n]+'</text>';
    if(k>=1)s+='<text x="'+(n==='S2'?p[0]-34:p[0]+34)+'" y="'+(p[1]+4)+'" text-anchor="'+(n==='S2'?'end':'start')+'" style="font-size:13px;fill:var(--accent);font-weight:700">'+hop[n]+' hop'+(hop[n]===1?'':'s')+'</text>'});
  if(k===0&&MOTION)s+='<circle cx="200" cy="50" r="27" style="fill:none;stroke:var(--accent);stroke-width:2"><animate attributeName="r" values="27;40;27" dur="1.6s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0;1" dur="1.6s" repeatCount="indefinite"/></circle>';
  return s+'</svg></div>';
}

/* router rewrites MACs, keeps IPs */
function routerSvg(k){
  var s='<div class="dg" style="border:0;padding:0"><svg viewBox="0 0 620 230"><g font-size="13">';
  s+='<rect class="bx" x="10" y="40" width="80" height="40" rx="6"/><text x="50" y="65" text-anchor="middle">Alice</text><text x="50" y="98" text-anchor="middle" style="fill:var(--muted)">N1 · L1</text>';
  s+='<circle class="'+(k>=1&&k<=2?'hl':'bx')+'" cx="310" cy="60" r="34"/><text x="310" y="65" text-anchor="middle" style="font-weight:700">R1</text><text x="272" y="22" text-anchor="end" style="fill:var(--muted)">N2 · L2</text><text x="348" y="22" style="fill:var(--muted)">N4 · L4</text>';
  s+='<rect class="bx" x="530" y="40" width="80" height="40" rx="6"/><text x="570" y="65" text-anchor="middle">next hop</text><text x="570" y="98" text-anchor="middle" style="fill:var(--muted)">L5</text>';
  s+='<line class="ln" x1="90" y1="60" x2="276" y2="60"/><line class="ln" x1="344" y1="60" x2="530" y2="60"/>';
  if(k===0)s+=mover('M90 60 L276 60',1.4);if(k===3)s+=mover('M344 60 L530 60',1.4);
  function frame(x,mac,hl){return '<rect x="'+x+'" y="140" width="96" height="34" rx="4" style="fill:'+(hl?'var(--mark)':'var(--accent-soft)')+';stroke:var(--ink)"/><text x="'+(x+48)+'" y="162" text-anchor="middle" class="mono" style="'+(hl?'fill:var(--mark-ink)':'')+'">'+mac+'</text>'}
  function ip(x){return '<rect x="'+x+'" y="140" width="96" height="34" rx="4" class="bx"/><text x="'+(x+48)+'" y="162" text-anchor="middle" class="mono">N1 | N8</text>'}
  if(k<=1){s+=frame(110,'L2 | L1',k===1)+ip(206);s+='<text x="206" y="200" text-anchor="middle" style="fill:var(--muted)">'+(k===1?'destination L2 = my interface? yes, accept':'frame on the first link')+'</text>'}
  if(k===2){s+=ip(262)+'<text x="310" y="200" text-anchor="middle" style="fill:var(--muted)">old frame removed, IP N8 decides the next hop</text>'}
  if(k===3){s+=frame(330,'L5 | L4',true)+ip(426)+'<text x="426" y="200" text-anchor="middle" style="fill:var(--muted)">new frame, new MACs, same IPs</text>'}
  return s+'</g></svg></div>';
}

/* 802.1Q frame tagging across two switches */
function tagSvg(k){
  var s='<div class="dg" style="border:0;padding:0"><svg viewBox="0 0 620 250"><g font-size="13">';
  s+='<rect class="hl" x="40" y="90" width="130" height="40" rx="7"/><text x="105" y="115" text-anchor="middle" style="font-weight:700">Switch A</text><text x="105" y="80" text-anchor="middle" style="fill:var(--muted)">Building 1</text>';
  s+='<rect class="hl" x="450" y="90" width="130" height="40" rx="7"/><text x="515" y="115" text-anchor="middle" style="font-weight:700">Switch B</text><text x="515" y="80" text-anchor="middle" style="fill:var(--muted)">Building 2</text>';
  s+='<line class="ln" x1="170" y1="110" x2="450" y2="110" style="stroke-width:4"/><rect class="bx" x="270" y="30" width="80" height="30" rx="6"/><text x="310" y="50" text-anchor="middle">Backbone</text><line class="ln" x1="310" y1="60" x2="310" y2="110"/><text x="310" y="100" text-anchor="start" dx="8" style="fill:var(--muted);font-size:12px">trunk</text>';
  var A=[[60,'V1'],[105,'V2'],[150,'V2']],B=[[470,'V2'],[515,'V1'],[560,'V2']];
  function pcs(list,on){list.forEach(function(p,j){var hit=on&&p[1]==='V2';s+='<line class="ln" x1="'+p[0]+'" y1="130" x2="'+p[0]+'" y2="180"/><rect x="'+(p[0]-20)+'" y="180" width="40" height="34" rx="5" style="fill:'+(hit?'var(--mark)':'var(--card)')+';stroke:var(--ink)"/><text x="'+p[0]+'" y="202" text-anchor="middle" style="font-weight:700;'+(hit?'fill:var(--mark-ink)':'')+'">'+p[1]+'</text>'})}
  pcs(A,k>=1);pcs(B,k>=3);
  if(k===0)s+='<text x="105" y="236" text-anchor="middle" style="fill:var(--muted)">a VLAN 2 station broadcasts</text>';
  if(k>=1&&k<3)s+='<text x="105" y="236" text-anchor="middle" style="fill:var(--muted)">local VLAN 2 member gets it</text>';
  if(k===2){s+='<g><rect x="250" y="130" width="120" height="30" rx="4" style="fill:var(--accent-soft);stroke:var(--ink)"/><rect x="250" y="130" width="38" height="30" rx="4" style="fill:var(--mark);stroke:var(--ink)"/><text x="269" y="150" text-anchor="middle" style="font-size:11px;font-weight:700;fill:var(--mark-ink)">TAG</text><text x="330" y="150" text-anchor="middle">MAC frame</text></g>'+mover('M170 110 L450 110',1.6,8);
    s+='<text x="310" y="180" text-anchor="middle" style="fill:var(--muted)">extra header added: the tag names VLAN 2</text>'}
  if(k===3)s+='<text x="515" y="236" text-anchor="middle" style="fill:var(--muted)">B reads the tag: only its VLAN 2 ports</text>';
  return s+'</g></svg></div>';
}
(function(){try{var st=document.createElement('style');st.textContent='.only-last [data-body]>div:not(:last-child),.only-last .box>div:not(:last-child){display:none}';document.head.appendChild(st)}catch(e){}})();

/* ===================== MODELS: things you change and watch (built on the professor's figures) ===================== */
function mxInit(host){
  if(!document.getElementById('mx-css')){var st=document.createElement('style');st.id='mx-css';st.textContent=
    '.mx .ctl button[aria-pressed="true"]{border-color:var(--accent);background:var(--accent-soft);font-weight:700}'+
    '@media (max-width:640px){.mx .ctl .lbl{flex-basis:100%}}.mx .ctl+.ctl{margin-top:8px}.mx .dg{margin-top:10px}.mx .ctl button{padding:6px 14px}'+
    '.mx .look{font:600 15px/1.45 var(--f-ui);color:var(--muted);margin:10px 0 0}.mx .note{margin-top:10px}'+
    '.mx svg [data-tap],.mx svg [data-p],.mx svg [data-n],.mx svg [data-l]{cursor:pointer}'+
    '.mx-meters{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px}.mx-meter{background:var(--soft);border-radius:12px;padding:10px 12px;min-width:0;font-family:var(--f-ui)}.mx-meter b{display:block;font:700 26px/1.1 var(--f-ui);color:var(--ink);font-variant-numeric:tabular-nums}.mx-meter b.bad{color:var(--bad)}.mx-meter span{display:block;font:500 13px/1.3 var(--f-ui);color:var(--muted);margin-top:2px}'+
    '.mx-grid{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:16px;align-items:start}@media (max-width:760px){.mx-grid{grid-template-columns:1fr;gap:4px}}'+
    '.dm-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}@media (max-width:640px){.dm-cards{grid-template-columns:1fr}}'+
    '.dm-cards button{min-height:48px;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:600 15px/1.35 var(--f-ui);text-align:left;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:10px}'+
    '.dm-cards button[aria-pressed="true"]{border-color:var(--accent);background:var(--accent-soft)}'+
    '.dm-cards i{font-style:normal;flex:none;border:1.5px dashed var(--muted);border-radius:8px;padding:3px 8px;color:var(--muted);min-width:66px;text-align:center}.dm-cards i.on{border-style:solid;border-color:var(--ink);color:var(--ink)}'+
    '.al-arrow{display:flex;align-items:center;gap:8px;font:600 13px/1.2 var(--f-ui);color:var(--muted)}.al-arrow i{flex:1;height:2px;background:var(--muted);position:relative}.al-arrow i::after{content:"";position:absolute;right:-1px;top:-4px;border-left:8px solid var(--muted);border-top:5px solid transparent;border-bottom:5px solid transparent}'+
    '.al-cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:8px}.al-col{background:var(--soft);border-radius:12px;padding:10px 6px 10px 8px;display:flex;flex-direction:column;gap:4px;min-width:0;font-family:var(--f-ui)}'+
    '.al-h{font-size:11.5px;font-weight:700;color:var(--ink);white-space:nowrap}.al-n{font:700 30px/1 var(--f-ui);color:var(--ink);font-variant-numeric:tabular-nums}.al-s{font-size:12.5px;color:var(--muted);line-height:1.3}'+
    '.al-dots{display:flex;flex-wrap:wrap;gap:4px;min-height:14px;margin:2px 0}.al-dots i{width:12px;height:12px;border-radius:3px;border:1.5px solid var(--muted);box-sizing:border-box}.al-dots i.h{background:var(--ink);border-color:var(--ink)}'+
    '.al-last{font-size:13px;line-height:1.35;color:var(--ink);min-height:54px}@media (min-width:700px){.al-h{font-size:16px}.al-s,.al-last{font-size:14.5px}.al-last{min-height:40px}.al-col{padding:12px 14px}}';
    document.head.appendChild(st)}
  host.classList.add('mx');
}
function mxSeg(attr,items,cur){return items.map(function(it){return '<button data-'+attr+'="'+it[0]+'" aria-pressed="'+(String(it[0])===String(cur))+'">'+it[1]+'</button>'}).join('')}
function mxPress(host,attr,cur){host.querySelectorAll('[data-'+attr+']').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-'+attr)===String(cur)))})}
/* one dot that travels a path once, then fades */
function mxFly(path,begin,dur,r){if(!MOTION)return '';var e=begin+dur+0.3;return '<circle r="'+(r||8)+'" opacity="0" style="fill:var(--accent);stroke:var(--card);stroke-width:2;pointer-events:none"><set attributeName="opacity" to="1" begin="'+begin+'s" fill="freeze"/><animateMotion begin="'+begin+'s" dur="'+dur+'s" fill="freeze" path="'+path+'"/><set attributeName="opacity" to="0" begin="'+e+'s" fill="freeze"/></circle>'}
function mxMeters(list){return list.map(function(m){return '<div class="mx-meter"><b'+(m[2]?' class="bad"':'')+'>'+m[0]+'</b><span>'+m[1]+'</span></div>'}).join('')}

/* ---------- warm-up (slide 3): one message, three ways to deliver it ---------- */
function deliverModel(host){
  mxInit(host);
  var W=[['shout','Shout across the open office','Hub'],['ask','Ask a receptionist who knows every desk','Switch'],['post','Post office to another building','Router']],cur='shout',seen={shout:1};
  var NOTE={shout:'<b>Shout = hub.</b> Everyone in the office hears it. Only the target keeps it, and the other three ignore it.',
    ask:'<b>Receptionist = switch.</b> She knows which desk, so the message goes to that one desk. Nobody else hears a thing.',
    post:'<b>Post office = router.</b> The person is in another building. Shouting cannot reach there and the receptionist only knows her own desks. The post office connects separate buildings, the way a router connects separate networks.'};
  host.innerHTML='<div class="dm-cards" data-c></div><div class="dg" data-o></div><p class="note" data-n></p>';
  function person(x,y,fill,dash){return '<circle cx="'+x+'" cy="'+y+'" r="22" style="fill:'+fill+';stroke:var(--ink);stroke-width:1.6'+(dash?';stroke-dasharray:5 4':'')+'"/>'}
  function lab(x,t,c){return '<text x="'+x+'" y="188" text-anchor="middle" style="font-size:18px;fill:'+(c||'var(--ink)')+'">'+t+'</text>'}
  function draw(){
    host.querySelector('[data-c]').innerHTML=W.map(function(w){return '<button data-w="'+w[0]+'" aria-pressed="'+(w[0]===cur)+'"><span>'+w[1]+'</span><i class="'+(seen[w[0]]?'on':'')+'">'+(seen[w[0]]?w[2]:'?')+'</i></button>'}).join('');
    var PX=[118,192,266,336],s='<svg viewBox="0 0 560 236"><rect x="8" y="8" width="356" height="194" rx="12" style="fill:none;stroke:var(--muted);stroke-width:1.4"/><rect x="452" y="8" width="100" height="194" rx="12" style="fill:none;stroke:var(--muted);stroke-width:1.4"/>';
    s+='<text x="186" y="226" text-anchor="middle" style="font-size:18px;fill:var(--muted)">Open office</text><text x="490" y="226" text-anchor="middle" style="font-size:18px;fill:var(--muted)">Other building</text>';
    s+='<rect x="130" y="22" width="130" height="36" rx="7" class="'+(cur==='ask'?'hl':'bx')+'"/><text x="195" y="46" text-anchor="middle" style="font-size:18px">Reception</text>';
    s+='<rect x="366" y="78" width="84" height="54" rx="7" class="'+(cur==='post'?'hl':'bx')+'"/><text x="408" y="101" text-anchor="middle" style="font-size:18px">Post</text><text x="408" y="121" text-anchor="middle" style="font-size:18px">office</text>';
    if(cur==='ask')s+='<path d="M46 118 L150 58 M240 58 L266 118" style="stroke:var(--ink);stroke-width:3;fill:none"/>'+mxFly('M46 118 L150 58 L240 58 L266 118',0,1.1);
    if(cur==='post')s+='<path d="M46 118 L46 98 L366 98 M450 106 L502 106 L502 118" style="stroke:var(--ink);stroke-width:3;fill:none"/>'+mxFly('M46 118 L46 98 L366 98 L450 106 L502 106 L502 118',0,1.4);
    if(cur==='shout')s+='<path d="M74 124 Q86 140 74 156 M82 114 Q100 140 82 166" style="stroke:var(--ink);stroke-width:2.4;fill:none"/>';
    s+=person(46,140,'var(--ink)')+lab(46,'You');
    PX.forEach(function(x,k){var tg=k===2,hear=cur==='shout'||(cur==='ask'&&tg);
      s+=person(x,140,hear?(tg?'var(--mark)':'var(--accent-soft)'):'var(--card)');
      if(cur==='shout')s+=lab(x,tg?'keeps it':'hears',tg?'':'var(--muted)');else if(cur==='ask'&&tg)s+=lab(x,'gets it')});
    s+=person(502,140,cur==='post'?'var(--mark)':'var(--card)',cur!=='post')+(cur==='post'?lab(502,'gets it'):'');
    host.querySelector('[data-o]').innerHTML=s+'</svg>';host.querySelector('[data-n]').innerHTML=NOTE[cur];
    host.querySelectorAll('[data-w]').forEach(function(b){b.onclick=function(){cur=b.dataset.w;seen[cur]=1;draw()}})}
  draw();
}

/* ---------- hub vs switch (slides 9 and 11): A sends, who gets a copy ---------- */
function hubVsSwitch(host){
  mxInit(host);var m='hub',to=1,L=['A','B','C','D'],MAC=['71:2B:13:45:61:41','71:2B:13:45:61:42','64:2B:13:45:61:12','64:2B:13:45:61:13'];
  host.innerHTML='<div class="ctl"><span class="lbl">Device in the middle</span>'+mxSeg('m',[['hub','Hub'],['sw','Switch']],m)+'</div><div class="dg" data-o></div><p class="look">Tap B, C or D to choose who the frame is for. Then swap the device.</p><p class="note" data-n></p>';
  function draw(){mxPress(host,'m',m);
    var X=[70,210,350,490],PXs=[202,254,306,358],sw=m==='sw',s='<svg viewBox="0 0 560 226"><text x="14" y="34" style="font-size:19px;font-weight:700">A → '+L[to]+'</text>';
    s+=sw?'<rect class="hl" x="160" y="18" width="240" height="40" rx="7"/><text x="280" y="44" text-anchor="middle" style="font-size:19px;font-weight:700">Switch</text>':'<rect class="hl" x="225" y="18" width="110" height="40" rx="7"/><text x="280" y="44" text-anchor="middle" style="font-size:19px;font-weight:700">Hub</text>';
    var fly='';
    X.forEach(function(x,k){var sx=sw?PXs[k]:280,sy=sw?82:58,got=k===to||(!sw&&k>0),waste=!sw&&k>0&&k!==to;
      s+='<line x1="'+sx+'" y1="'+sy+'" x2="'+x+'" y2="148" style="stroke:'+(k===0?'var(--ink)':waste?'var(--bad)':got?'var(--ink)':'var(--line)')+';stroke-width:'+(k===0||got?3:1.5)+';'+(waste?'stroke-dasharray:7 6':'')+'"/>';
      if(sw)s+='<circle cx="'+sx+'" cy="68" r="14" style="fill:'+(k===to?'var(--ink)':'var(--card)')+';stroke:var(--ink)"/><text x="'+sx+'" y="74" text-anchor="middle" style="font-size:18px;font-weight:700;fill:'+(k===to?'var(--card)':'var(--ink)')+'">'+(k+1)+'</text>';
      s+='<rect x="'+(x-32)+'" y="148" width="64" height="42" rx="8" style="fill:'+(k===0?'var(--ink)':k===to?'var(--mark)':'var(--card)')+';stroke:var(--ink);stroke-width:1.5"/><text x="'+x+'" y="176" text-anchor="middle" style="font-size:20px;font-weight:700;fill:'+(k===0?'var(--card)':k===to?'var(--mark-ink)':'var(--ink)')+'">'+L[k]+'</text>';
      var lab=k===0?'Sent':k===to?'Maintained':waste?'Discarded':'no copy';
      s+='<text x="'+x+'" y="214" text-anchor="middle" style="font-size:18px;fill:'+(waste?'var(--bad)':lab==='no copy'?'var(--muted)':'var(--ink)')+'">'+lab+'</text>';
      if(k>0)s+='<rect data-tap="'+k+'" x="'+(x-56)+'" y="136" width="112" height="88" style="fill:transparent"/>';
      if(k===0)fly+=mxFly('M'+x+' 148 L'+sx+' '+sy,0,0.5);else if(got)fly+=mxFly('M'+sx+' '+sy+' L'+x+' 148',0.5,0.6)});
    host.querySelector('[data-o]').innerHTML=s+fly+'</svg>';
    host.querySelector('[data-n]').innerHTML=sw?'A sends a frame to <b>'+L[to]+'</b>. The switch looks up <span class="mono">'+MAC[to]+'</span> in its table, finds <b>port '+(to+1)+'</b> and sends the frame out of that port only. The other two stations never see it. <b>Copies wasted: 0.</b>':
      'A sends a frame to <b>'+L[to]+'</b>. The hub has <b>no filtering</b>, so it repeats the frame out of every other port. '+L[to]+' sees its own address and keeps it (Maintained). The other two read the address and discard it. <b>Copies wasted: 2.</b>';
    host.querySelectorAll('[data-tap]').forEach(function(e){e.onclick=function(){to=+e.getAttribute('data-tap');draw()}})}
  host.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){m=b.dataset.m;draw()}});draw();
}

/* ---------- hierarchy of hubs (slide 10): tap a station, watch how far the signal goes ---------- */
function hubTreeModel(host){
  mxInit(host);var from=null,PX=[60,140,220,340,420,500];
  host.innerHTML='<div class="dg" data-o style="margin-top:0"></div><p class="look">Tap any station to make it send.</p><p class="note" data-n></p>';
  function hub(x,y){return '<rect class="hl" x="'+(x-42)+'" y="'+(y-19)+'" width="84" height="38" rx="7"/><text x="'+x+'" y="'+(y+6)+'" text-anchor="middle" style="font-size:18px;font-weight:700">Hub</text>'}
  function draw(){var on=from!==null,st='stroke:'+(on?'var(--ink)':'var(--muted)')+';stroke-width:'+(on?2.8:1.5),s='<svg viewBox="0 0 560 262"><rect x="6" y="6" width="548" height="222" rx="14" style="fill:none;stroke:var(--amber-dot);stroke-width:2;stroke-dasharray:8 6"/><text x="280" y="252" text-anchor="middle" style="font-size:18px;font-weight:700">one collision domain, however many hubs</text>';
    s+='<line x1="280" y1="44" x2="140" y2="118" style="'+st+'"/><line x1="280" y1="44" x2="420" y2="118" style="'+st+'"/><text x="280" y="110" text-anchor="middle" style="font-size:15px;fill:var(--muted)">each cable ≤ 100 m</text>';
    PX.forEach(function(x,k){var hx=k<3?140:420,me=k===from;s+='<line x1="'+hx+'" y1="118" x2="'+x+'" y2="176" style="'+st+'"/><rect x="'+(x-28)+'" y="176" width="56" height="38" rx="6" style="fill:'+(me?'var(--ink)':on?'var(--mark)':'var(--card)')+';stroke:var(--ink);stroke-width:1.4"/><text x="'+x+'" y="201" text-anchor="middle" style="font-size:18px;font-weight:700;fill:'+(me?'var(--card)':on?'var(--mark-ink)':'var(--ink)')+'">'+(k+1)+'</text><rect data-tap="'+k+'" x="'+(x-40)+'" y="150" width="80" height="76" style="fill:transparent"/>'});
    s+=hub(280,44)+hub(140,118)+hub(420,118);
    if(on){var mine=from<3?140:420,other=from<3?420:140;s+=mxFly('M'+PX[from]+' 176 L'+mine+' 118',0,0.4)+mxFly('M'+mine+' 118 L280 44',0.4,0.4)+mxFly('M280 44 L'+other+' 118',0.8,0.4);
      PX.forEach(function(x,k){if(k===from)return;var sib=(k<3)===(from<3);s+=mxFly('M'+(sib?mine:other)+' 118 L'+x+' 176',sib?0.4:1.2,0.4,6)})}
    host.querySelector('[data-o]').innerHTML=s+'</svg>';
    host.querySelector('[data-n]').innerHTML=on?'Station '+(from+1)+' sends. Its hub repeats the signal, the top hub repeats it again, and the other hub repeats it once more. <b>All 5 other stations receive it.</b> If any of them sends at the same moment, the two signals collide. Stacking hubs adds reach, not separate collision domains.':'Three hubs, six stations, as on the slide. Each cable can be up to 100 m, so two levels of hubs reach further than one hub could.';
    host.querySelectorAll('[data-tap]').forEach(function(e){e.onclick=function(){from=+e.getAttribute('data-tap');draw()}})}
  draw();
}

/* ---------- learning switch (slides 11, 16, 17): send frames, watch the table fill ---------- */
function swLab(host){
  mxInit(host);var H=['A','B','C','D'],P={A:1,B:2,C:3,D:4},X=[100,220,340,460],table={},order=[],log=[],last=null,src=null;
  host.innerHTML='<div class="ctl"><span class="lbl">The slide\'s frames</span>'+['A>B','B>A','C>A','D>C'].map(function(q){return '<button data-q="'+q+'">'+q.replace('>',' → ')+'</button>'}).join('')+'</div>'+
    '<div class="ctl"><span class="lbl">Or your own, from</span>'+H.map(function(h){return '<button data-s="'+h+'">'+h+'</button>'}).join('')+'</div>'+
    '<div class="ctl"><span class="lbl">to</span>'+H.map(function(h){return '<button data-d="'+h+'">'+h+'</button>'}).join('')+'<button data-d="ALL">Everyone</button></div>'+
    '<div class="mx-grid" style="margin-top:6px"><div class="dg" data-o></div><div data-t></div></div><p class="look" data-lk></p><p class="note" data-n></p><div data-log style="margin-top:10px"></div><div class="ctl" style="margin-top:10px"><button data-r>Empty the table</button></div>';
  function send(s,d){if(s===d)return;var inP=P[s],known=d!=='ALL'&&!!table[d],out=known?[table[d]]:[1,2,3,4].filter(function(p){return p!==inP}),learned=!table[s];
    if(learned){table[s]=inP;order.push(s)}
    last={s:s,d:d,inP:inP,out:out,known:known,learned:learned};
    log.push([s+' → '+(d==='ALL'?'everyone':d),known?'Forward (port '+out[0]+')':'Flood (ports '+out.join(', ')+')',learned?s+' → port '+inP:'nothing new']);src=null;draw()}
  function draw(){
    var s='<svg viewBox="0 0 560 226"><rect class="hl" x="40" y="12" width="480" height="40" rx="8"/><text x="280" y="39" text-anchor="middle" style="font-size:19px;font-weight:700">Switch</text>',fly='';
    H.forEach(function(h,k){var x=X[k],p=k+1,isIn=last&&last.inP===p,isOut=last&&last.out.indexOf(p)>=0,keeps=isOut&&(last.d==='ALL'||last.d===h),waste=isOut&&!keeps,sel=src===h;
      s+='<line x1="'+x+'" y1="80" x2="'+x+'" y2="146" style="stroke:'+(isIn?'var(--accent)':waste?'var(--bad)':isOut?'var(--ink)':'var(--line)')+';stroke-width:'+(isIn||isOut?3.2:1.5)+';'+(waste?'stroke-dasharray:7 6':'')+'"/>';
      s+='<circle cx="'+x+'" cy="65" r="15" style="fill:'+(isOut?'var(--ink)':'var(--card)')+';stroke:var(--ink)"/><text x="'+x+'" y="71" text-anchor="middle" style="font-size:18px;font-weight:700;fill:'+(isOut?'var(--card)':'var(--ink)')+'">'+p+'</text>';
      s+='<rect x="'+(x-34)+'" y="146" width="68" height="42" rx="8" style="fill:'+(isIn||sel?'var(--ink)':keeps?'var(--mark)':'var(--card)')+';stroke:var(--ink);stroke-width:1.5"/><text x="'+x+'" y="174" text-anchor="middle" style="font-size:20px;font-weight:700;fill:'+(isIn||sel?'var(--card)':keeps?'var(--mark-ink)':'var(--ink)')+'">'+h+'</text>';
      var lab=sel?'sender':isIn?'sends':keeps?'keeps it':waste?'discards':'';
      s+='<text x="'+x+'" y="212" text-anchor="middle" style="font-size:18px;fill:'+(waste?'var(--bad)':'var(--ink)')+'">'+lab+'</text><rect data-tap="'+h+'" x="'+(x-58)+'" y="132" width="116" height="92" style="fill:transparent"/>';
      if(isIn)fly+=mxFly('M'+x+' 146 L'+x+' 80',0,0.45);if(isOut)fly+=mxFly('M'+x+' 80 L'+x+' 146',0.45,0.5)});
    host.querySelector('[data-o]').innerHTML=s+fly+'</svg>';
    mxPress(host,'s',src);host.querySelectorAll('[data-d]').forEach(function(b){b.disabled=b.dataset.d===src});
    host.querySelector('[data-t]').innerHTML='<span class="lbl">Switching table</span><table class="plain"><tr><th>Station</th><th>Port</th></tr>'+(order.length?order.map(function(h){return '<tr><td><b>'+h+'</b></td><td>'+table[h]+(last&&last.learned&&last.s===h?' <span class="muted">just learned</span>':'')+'</td></tr>'}).join(''):'<tr><td colspan="2" class="muted">empty</td></tr>')+'</table>';
    host.querySelector('[data-lk]').innerHTML=src?'From '+src+'. Now pick who the frame is for.':'Watch the table. A station only appears in it after it has sent something.';
    var n='The table starts empty. Send the slide\'s four frames in order, or make up your own.';
    if(last){var d=last.d,o=last.out.join(', ');
      n=(d==='ALL'?'A broadcast is for everyone, so the switch always floods it: ports '+o+'.':last.known?d+' is in the table, so the frame leaves on <b>port '+o+' only</b>.':d+' is not in the table yet, so the switch <b>floods</b> ports '+o+'. Only '+d+' keeps the frame.')+
        (last.learned?' From the source address it learns <b>'+last.s+' → port '+last.inP+'</b>.':' '+last.s+' was already in the table, so nothing new is learned.')+(order.length===4?' The table is full: a frame for any one station now leaves on one port.':'')}
    host.querySelector('[data-n]').innerHTML=n;
    host.querySelector('[data-log]').innerHTML=log.length?'<table class="plain"><tr><th>Frame</th><th>Flood or forward?</th><th>Learns</th></tr>'+log.map(function(r){return '<tr><td><b>'+r[0]+'</b></td><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>'}).join('')+'</table>':'';
    host.querySelectorAll('[data-tap]').forEach(function(e){e.onclick=function(){var h=e.getAttribute('data-tap');if(!src){src=h;last=null;draw()}else if(src===h){src=null;draw()}else send(src,h)}})}
  host.querySelectorAll('[data-q]').forEach(function(b){b.onclick=function(){var q=b.dataset.q.split('>');send(q[0],q[1])}});
  host.querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){src=src===b.dataset.s?null:b.dataset.s;last=null;draw()}});
  host.querySelectorAll('[data-d]').forEach(function(b){b.onclick=function(){if(!src){host.querySelector('[data-lk]').innerHTML='Pick the sender first.';return}send(src,b.dataset.d)}});
  host.querySelector('[data-r]').onclick=function(){table={};order=[];log=[];last=null;src=null;draw()};draw();
}

/* ---------- the loop problem (slides 19 and 20): one frame, endless copies ---------- */
function loopStorm(host){
  mxInit(host);var setup='two',t=0,timer=null,CAP=40;
  host.innerHTML='<div class="ctl"><span class="lbl">Wiring</span>'+mxSeg('set',[['two','Two switches'],['one','One switch'],['blk','Two, one port blocking']],setup)+'</div><div class="dg" data-o></div><div class="mx-meters" data-mt></div><div class="ctl" style="margin-top:10px"><button data-go></button><button data-rs>Reset</button></div><p class="note" data-n></p>';
  function state(){var two=setup==='two',r={dir:null,act:[],tab:[null,null],l1:0,l2:0,dGot:0,carried:0,done:false};
    if(t===0)return r;
    if(t===1){r.l1=1;r.carried=1;return r}
    if(two){var down=t%2===0;r.dir=down?'down':'up';r.act=[0,1];r.tab=down?[1,1]:[2,2];r.l1=down?0:2;r.l2=down?2:0;r.carried=1+2*(t-1);r.dGot=2*Math.floor(t/2);return r}
    r.tab=setup==='one'?[1,null]:[1,1];r.dGot=1;r.carried=2;if(t===2){r.dir='down';r.act=[0];r.l2=1}else r.done=true;return r}
  function stop(){if(timer){clearInterval(timer);timer=null}}
  function step(){var r=state();if(r.done||t>=CAP){stop();draw();return}t++;if(state().done||t>=CAP)stop();draw()}
  function draw(){mxPress(host,'set',setup);var r=state(),two=setup==='two',hot=two&&t>=3;
    var s='<svg viewBox="0 0 560 300">';
    [['LAN 1',26,'A',r.l1],['LAN 2',234,'D',r.l2]].forEach(function(b){s+='<rect x="20" y="'+b[1]+'" width="520" height="40" rx="6" style="fill:var(--card);stroke:'+(hot?'var(--bad)':'var(--muted)')+';stroke-width:'+(hot?2.4:1.3)+'"/><text x="34" y="'+(b[1]+26)+'" style="font-size:18px;font-weight:700">'+b[0]+'</text><rect x="476" y="'+(b[1]+5)+'" width="52" height="30" rx="6" style="fill:var(--ink)"/><text x="502" y="'+(b[1]+27)+'" text-anchor="middle" style="font-size:18px;font-weight:700;fill:var(--card)">'+b[2]+'</text>';
      if(b[3])s+='<text x="280" y="'+(b[1]+26)+'" text-anchor="middle" style="font-size:18px;font-weight:700;fill:'+(hot?'var(--bad)':'var(--ink)')+'">'+(t===1?'1 frame, A → D':b[3]+(b[3]>1?' copies':' copy')+' here')+'</text>'});
    [180,380].forEach(function(x,j){var gone=setup==='one'&&j===1,blk=setup==='blk'&&j===1;
      if(gone){s+='<rect x="'+(x-55)+'" y="130" width="110" height="40" rx="8" style="fill:none;stroke:var(--muted);stroke-dasharray:6 5"/><text x="'+x+'" y="147" text-anchor="middle" style="font-size:15px;fill:var(--muted)">Switch 2</text><text x="'+x+'" y="164" text-anchor="middle" style="font-size:15px;fill:var(--muted)">unplugged</text>';return}
      s+='<line class="ln" x1="'+x+'" y1="66" x2="'+x+'" y2="130" style="stroke-width:2"/><line x1="'+x+'" y1="170" x2="'+x+'" y2="234" style="stroke:'+(blk?'var(--bad)':'var(--muted)')+';stroke-width:2;fill:none;'+(blk?'stroke-dasharray:7 6':'')+'"/>';
      s+='<rect class="hl" x="'+(x-55)+'" y="130" width="110" height="40" rx="8"/><text x="'+x+'" y="156" text-anchor="middle" style="font-size:18px;font-weight:700">Switch '+(j+1)+'</text><text x="'+(x+6)+'" y="124" style="font-size:15px;fill:var(--muted)">1</text><text x="'+(x+6)+'" y="188" style="font-size:15px;fill:var(--muted)">2</text>';
      if(blk)s+='<text x="'+(x-8)+'" y="210" text-anchor="end" style="font-size:16px;font-weight:700;fill:var(--bad)">blocking</text>';
      var tx=j===0?116:444,an=j===0?'end':'start',tb=r.tab[j];
      s+='<text x="'+tx+'" y="145" text-anchor="'+an+'" style="font-size:15px;fill:var(--muted)">table</text><text x="'+tx+'" y="165" text-anchor="'+an+'" style="font-size:18px;font-weight:700;fill:'+(tb===2?'var(--bad)':'var(--ink)')+'">'+(tb?'A | '+tb:'empty')+'</text>';
      if(r.act.indexOf(j)>=0){var dn=r.dir==='down',ax=dn?x-22:x+24,y1=dn?74:226,y2=dn?226:74,cx=dn?x-58:x+60,cy=dn?202:98;
        [[y1,dn?128:172],[dn?172:128,y2]].forEach(function(g){var e=g[1];s+='<line x1="'+ax+'" y1="'+g[0]+'" x2="'+ax+'" y2="'+(dn?e-8:e+8)+'" style="stroke:var(--ink);stroke-width:3"/><polygon points="'+(ax-7)+','+(dn?e-10:e+10)+' '+(ax+7)+','+(dn?e-10:e+10)+' '+ax+','+e+'" style="fill:var(--ink)"/>'});
        s+='<rect x="'+(cx-25)+'" y="'+(cy-13)+'" width="50" height="26" rx="5" style="fill:var(--mark);stroke:var(--ink)"/><text x="'+cx+'" y="'+(cy+6)+'" text-anchor="middle" style="font-size:16px;font-weight:700;fill:var(--mark-ink)">A→D</text>'+mxFly('M'+ax+' '+y1+' L'+ax+' '+y2,0,0.8)}});
    host.querySelector('[data-o]').innerHTML=s+'</svg>';
    host.querySelector('[data-mt]').innerHTML=mxMeters([[t?1:0,'frame sent by A'],[r.carried,'copies the LANs have carried',hot],[r.dGot,'copies D has received',two&&r.dGot>1]]);
    var go=host.querySelector('[data-go]');go.disabled=r.done||t>=CAP;go.textContent=t===0?'Send A → D':timer?'Pause':r.done?'Done':'Next round →';
    var n;
    if(t===0)n=two?'A is on LAN 1 and D is on LAN 2. Two switches join the LANs, so there are two ways across. Press <b>Send A → D</b> and watch the counters.':setup==='one'?'One switch, one way across. Press <b>Send A → D</b>. Then ask yourself what happens to LAN 2 if this switch dies.':'Both switches are still cabled in, but port 2 of Switch 2 is set to blocking. Press <b>Send A → D</b>.';
    else if(t===1)n='<b>1.</b> A sends one frame for D onto LAN 1. '+(setup==='one'?'The switch hears it on port 1.':'Both switches hear it on port 1.');
    else if(!two)n=t===2?(setup==='one'?'The switch does not know D, so it floods the frame out of port 2 and notes that A is on port 1. D gets <b>one copy</b>.':'Switch 1 floods the frame onto LAN 2. Switch 2 also learns A | 1, but its port 2 is blocking, so it sends nothing. D gets <b>one copy</b>.'):(setup==='one'?'Quiet. One frame in, one copy out. But this switch is a single point of failure.':'Quiet. The blocking port does not send the copy back up either, so nothing circles. The cable is still plugged in, ready if Switch 1 fails. This is what the spanning tree does, on the next slide.');
    else if(t===2)n='<b>2.</b> Neither switch knows D, so both flood. <b>Two copies now sit on LAN 2</b>, and each table says A | 1.';
    else if(t===3)n='<b>3.</b> Each switch hears the other\'s copy arrive on port 2, still for an unknown D, and floods it back onto LAN 1. Both tables now wrongly say A is on port 2.';
    else if(t===4)n='<b>4.</b> The same again, downwards. It repeats forever with fresh copies. D has '+r.dGot+' copies of a frame A sent once.';
    else n='Round '+(t-1)+'. Nothing in a frame says stop, so the copies keep circling and the tables keep flipping between port 1 and port 2. A sent <b>1</b> frame. The LANs have carried <b>'+r.carried+'</b>.'+(t>=CAP?' Stopped here. A real network would not stop.':'');
    host.querySelector('[data-n]').innerHTML=n}
  host.querySelector('[data-go]').onclick=function(){if(timer){stop();draw();return}
    if(t===0){t=1;if(MOTION)timer=setInterval(function(){if(!host.isConnected){stop();return}step()},1700);draw();return}step()};
  host.querySelector('[data-rs]').onclick=function(){stop();t=0;draw()};
  host.querySelectorAll('[data-set]').forEach(function(b){b.onclick=function(){stop();setup=b.getAttribute('data-set');t=0;draw()}});draw();
}

/* ---------- spanning tree lab (slides 23 and 24): move the root, unplug a cable ---------- */
function stpLab(host){
  mxInit(host);var POS={S1:[260,72],S2:[100,182],S3:[420,182],S4:[420,296]},N=['S1','S2','S3','S4'],E=[['S1','S2'],['S1','S3'],['S2','S3'],['S3','S4']],ID0={S1:42,S2:17,S3:8,S4:25},ids,cut,was=[],act='';
  function reset(){ids={};N.forEach(function(n){ids[n]=ID0[n]});cut={};was=[];act=''}
  function calc(){var root=N.reduce(function(a,b){return ids[b]<ids[a]?b:a}),adj={};N.forEach(function(n){adj[n]=[]});
    E.forEach(function(l){var k=l.join('-');if(cut[k])return;adj[l[0]].push(l[1]);adj[l[1]].push(l[0])});
    var dist={},par={},q=[root];dist[root]=0;while(q.length){var u=q.shift();adj[u].forEach(function(v){if(!(v in dist)){dist[v]=dist[u]+1;par[v]=u;q.push(v)}})}
    var tree={};Object.keys(par).forEach(function(v){tree[[par[v],v].sort().join('-')]=1});
    return {root:root,dist:dist,tree:tree,blocked:E.map(function(l){return l.join('-')}).filter(function(k){return !cut[k]&&!tree[k]}),off:N.filter(function(n){return !(n in dist)})}}
  function hops(r,n){return n===r.root?'is the root':'reaches the root in '+r.dist[n]+' hop'+(r.dist[n]===1?'':'s')}
  function chip(x,y,w,t,bad){return '<rect x="'+(x-w/2)+'" y="'+(y-13)+'" width="'+w+'" height="26" rx="6" style="fill:'+(bad?'var(--bad-soft)':'var(--card)')+';stroke:'+(bad?'var(--bad)':'var(--muted)')+'"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" style="font-size:15px;font-weight:700;fill:'+(bad?'var(--bad)':'var(--muted)')+'">'+t+'</text>'}
  function draw(){var r=calc(),s='<svg viewBox="0 0 520 340">';
    E.forEach(function(l){var a=POS[l[0]],b=POS[l[1]],k=l.join('-'),isC=cut[k],isB=r.blocked.indexOf(k)>=0,mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;
      s+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" style="stroke:'+(isC?'var(--line)':isB?'var(--bad)':'var(--ink)')+';stroke-width:'+(isC?2:isB?3:4)+';'+(isC?'stroke-dasharray:2 7':isB?'stroke-dasharray:9 7':'')+'"/>';
      if(isB)s+=chip(mx,my,92,'BLOCKED',1);if(isC)s+=chip(mx,my,98,'unplugged');
      s+='<line data-l="'+k+'" x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" style="stroke:transparent;stroke-width:46"/>'});
    N.forEach(function(n){var p=POS[n],root=n===r.root,off=r.off.indexOf(n)>=0;
      s+='<g data-n="'+n+'"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="34" style="fill:'+(root?'var(--mark)':'var(--card)')+';stroke:'+(off?'var(--bad)':'var(--ink)')+';stroke-width:'+(off?2.6:1.8)+';'+(off?'stroke-dasharray:5 4':'')+'"/><text x="'+p[0]+'" y="'+(p[1]-2)+'" text-anchor="middle" style="font-size:19px;font-weight:700;'+(root?'fill:var(--mark-ink)':'')+'">'+n+'</text><text x="'+p[0]+'" y="'+(p[1]+17)+'" text-anchor="middle" style="font-size:18px;'+(root?'fill:var(--mark-ink)':'')+'">ID '+ids[n]+'</text></g>';
      if(root){var cx=n==='S4'?p[0]-74:n==='S3'?p[0]+38:p[0],cy=n==='S4'?p[1]:p[1]-50;s+='<rect x="'+(cx-32)+'" y="'+(cy-13)+'" width="64" height="26" rx="13" style="fill:var(--ink)"/><text x="'+cx+'" y="'+(cy+6)+'" text-anchor="middle" style="font-size:16px;font-weight:700;fill:var(--card)">ROOT</text>'}
      else{var left=n==='S2',t=off?'cut off':r.dist[n]+(r.dist[n]===1?' hop':' hops');s+='<text x="'+(left?p[0]-42:p[0]+42)+'" y="'+(n==='S1'?p[1]-8:p[1]+6)+'" text-anchor="'+(left?'end':'start')+'" style="font-size:18px;font-weight:700;fill:'+(off?'var(--bad)':'var(--accent)')+'">'+t+'</text>'}});
    host.querySelector('[data-o]').innerHTML=s+'</svg>';
    var p=['<b>'+r.root+'</b> has the smallest ID ('+ids[r.root]+'), so it is the root.'];
    if(r.off.length)p.push('<b>'+r.off.join(' and ')+'</b> '+(r.off.length>1?'are':'is')+' cut off. No cable path to the root is left, and no spare link can take over.');
    r.blocked.forEach(function(k){var ab=k.split('-');p.push('<b>'+ab[0]+'–'+ab[1]+' is blocked.</b> '+ab[0]+' '+hops(r,ab[0])+' and '+ab[1]+' '+hops(r,ab[1])+' without it, so this link would only close a loop.')});
    if(!r.blocked.length&&!r.off.length)p.push('No loop is left, so no port blocks.');
    if(act==='cut')was.forEach(function(k){if(r.tree[k])p.push('The spare link '+k.replace('-','–')+' was blocking. Now it forwards: the tree rebuilt itself around the break.')});
    host.querySelector('[data-m]').innerHTML=p.join(' ');was=r.blocked;
    host.querySelectorAll('[data-n]').forEach(function(e){e.onclick=function(){var n=e.getAttribute('data-n'),rt=calc().root;if(n===rt)return;var x=ids[n];ids[n]=ids[rt];ids[rt]=x;act='id';draw()}});
    host.querySelectorAll('[data-l]').forEach(function(e){e.onclick=function(){var k=e.getAttribute('data-l');if(cut[k]){delete cut[k];act='plug'}else{cut[k]=1;act='cut'}draw()}})}
  host.innerHTML='<div class="dg" data-o style="margin-top:0"></div><p class="look">Tap a switch to hand it the smallest ID. Tap a cable to unplug it or plug it back.</p><p class="note" data-m></p><div class="ctl" style="margin-top:10px"><button data-rs>Back to the slide\'s network</button></div>';
  host.querySelector('[data-rs]').onclick=function(){reset();draw()};reset();draw();
}

/* ---------- the textbook system (slides 25 and 26): same layout, port numbers and costs as the figure ---------- */
var FIVE={SW:{S1:[66,54],S2:[474,54],S3:[270,172],S4:[66,290],S5:[474,290]},LAN:{LAN1:[270,54],LAN2:[66,172],LAN3:[474,172],LAN4:[270,290]},
  MAP:{'S1-1':'LAN1','S1-2':'LAN2','S2-1':'LAN1','S2-2':'LAN3','S3-1':'LAN2','S3-2':'LAN3','S3-3':'LAN4','S4-1':'LAN2','S4-2':'LAN4','S5-1':'LAN3','S5-2':'LAN4'},
  SLIDE:['S3-2','S3-3','S5-1'],COST:{S1:0,LAN1:1,LAN2:1,S2:1,S3:1,S4:1,LAN3:2,LAN4:2,S5:2},
  CPOS:{S1:[24,60,'end'],LAN1:[270,28,'middle'],S2:[474,26,'middle'],LAN2:[10,178,'middle'],S3:[270,144,'middle'],LAN3:[530,178,'middle'],S4:[24,296,'end'],LAN4:[270,326,'middle'],S5:[474,328,'middle']}};
function fiveName(n){return n.replace('LAN','LAN ')}
function fiveGeom(k){var sw=FIVE.SW[k.split('-')[0]],ln=FIVE.LAN[FIVE.MAP[k]],hz=sw[1]===ln[1],dir=hz?(ln[0]>sw[0]?1:-1):(ln[1]>sw[1]?1:-1);
  return {hz:hz,dir:dir,x1:hz?sw[0]+dir*32:sw[0],y1:hz?sw[1]:sw[1]+dir*20,x2:hz?ln[0]-dir*48:ln[0],y2:hz?ln[1]:ln[1]-dir*18}}
/* o: blocked[], bad{portKey}, off{node}, cost{node:n}|null, root, thin{portKey}, tap */
function fiveFig(o){
  o=o||{};var blocked=o.blocked||[],s='<svg viewBox="0 0 540 340" role="img" aria-label="Five switches and four LANs, laid out as in the slide figure">';
  Object.keys(FIVE.MAP).forEach(function(k){var g=fiveGeom(k),isB=blocked.indexOf(k)>=0,bad=o.bad&&o.bad[k],thin=o.thin&&o.thin[k];
    s+='<line x1="'+g.x1+'" y1="'+g.y1+'" x2="'+g.x2+'" y2="'+g.y2+'" style="stroke:'+(isB||bad?'var(--bad)':thin?'var(--muted)':'var(--ink)')+';stroke-width:'+(bad?4.5:isB?2.6:thin?1.2:o.root?3.6:2.4)+';'+(isB?'stroke-dasharray:7 6':'')+'"/>';
    var cx=g.hz?g.x1+g.dir*18:g.x1,cy=g.hz?g.y1:g.y1+g.dir*18;
    s+='<circle cx="'+cx+'" cy="'+cy+'" r="14" style="fill:'+(isB?'var(--bad-soft)':'var(--card)')+';stroke:'+(isB?'var(--bad)':'var(--ink)')+';stroke-width:'+(isB?2.2:1.2)+'"/><text x="'+cx+'" y="'+(cy+6)+'" text-anchor="middle" style="font-size:18px;font-weight:700">'+k.split('-')[1]+'</text>';
    if(isB){var lft=g.x1>400;s+=g.hz?'<text x="'+((g.x1+g.x2)/2+14)+'" y="'+(g.y1-10)+'" text-anchor="middle" style="font-size:16px;font-weight:700;fill:var(--bad)">Blocking</text>':'<text x="'+(lft?g.x1-10:g.x1+10)+'" y="'+((g.y1+g.y2)/2+14*g.dir+5)+'" text-anchor="'+(lft?'end':'start')+'" style="font-size:16px;font-weight:700;fill:var(--bad)">Blocking</text>'}
    if(o.tap)s+='<line data-p="'+k+'" x1="'+g.x1+'" y1="'+g.y1+'" x2="'+g.x2+'" y2="'+g.y2+'" style="stroke:transparent;stroke-width:60"><title>'+k.replace('-',' port ')+'</title></line>'});
  Object.keys(FIVE.LAN).forEach(function(n){var p=FIVE.LAN[n],off=o.off&&o.off[n];s+='<rect x="'+(p[0]-46)+'" y="'+(p[1]-17)+'" width="92" height="34" rx="17" style="fill:var(--card);stroke:'+(off?'var(--bad)':'var(--muted)')+';stroke-width:'+(off?2.4:1.5)+';pointer-events:none;'+(off?'stroke-dasharray:5 4':'')+'"/><text x="'+p[0]+'" y="'+(p[1]+6)+'" text-anchor="middle" style="font-size:18px;font-weight:700;pointer-events:none">'+fiveName(n)+'</text>'});
  Object.keys(FIVE.SW).forEach(function(n){var p=FIVE.SW[n],root=o.root&&n==='S1',off=o.off&&o.off[n];s+='<rect x="'+(p[0]-32)+'" y="'+(p[1]-20)+'" width="64" height="40" rx="7" style="fill:'+(root?'var(--mark)':'var(--accent-soft)')+';stroke:'+(off?'var(--bad)':'var(--ink)')+';stroke-width:'+(off?2.4:1.6)+';pointer-events:none;'+(off?'stroke-dasharray:5 4':'')+'"/><text x="'+p[0]+'" y="'+(p[1]+7)+'" text-anchor="middle" style="font-size:19px;font-weight:700;pointer-events:none'+(root?';fill:var(--mark-ink)':'')+'">'+n+'</text>'});
  if(o.root)s+='<text x="66" y="26" text-anchor="middle" style="font-size:15px;font-weight:700">Root</text>';
  if(o.cost)Object.keys(FIVE.CPOS).forEach(function(n){var c=FIVE.CPOS[n],v=o.cost[n],worse=v===undefined||v>FIVE.COST[n];s+='<text x="'+c[0]+'" y="'+c[1]+'" text-anchor="'+c[2]+'" style="font-size:18px;font-weight:700;pointer-events:none;fill:'+(worse?'var(--bad)':'var(--accent)')+'">'+(v===undefined?'×':v)+'</text>'});
  return s+'</svg>';
}
function bigStp(k){var th={};FIVE.SLIDE.forEach(function(p){th[p]=1});
  return '<div class="dg" style="border:0;padding:0">'+fiveFig(k===0?{}:k===1?{root:1,cost:FIVE.COST,thin:th}:{root:1,cost:FIVE.COST,blocked:FIVE.SLIDE})+'</div>'}
function breakTree(host){
  mxInit(host);var blocked=FIVE.SLIDE.slice(),NODES=Object.keys(FIVE.SW).concat(Object.keys(FIVE.LAN));
  host.innerHTML='<div class="ctl"><button data-set="slide">The slide\'s answer</button><button data-set="none">Unblock every port</button></div><div class="dg" data-o></div><p class="look">Tap a port\'s cable to block it or open it again. The small numbers are each node\'s cost to S1.</p><div class="mx-meters" data-mt></div><p class="note" data-n></p>';
  function calc(){var act=Object.keys(FIVE.MAP).filter(function(k){return blocked.indexOf(k)<0}),adj={};NODES.forEach(function(n){adj[n]=[]});
    act.forEach(function(k){var sw=k.split('-')[0],l=FIVE.MAP[k];adj[sw].push([l,k]);adj[l].push([sw,k])});
    var cost={S1:0},ch=true;while(ch){ch=false;Object.keys(cost).forEach(function(u){adj[u].forEach(function(e){var v=e[0],c=cost[u]+(v.charAt(0)==='L'?1:0);if(!(v in cost)||c<cost[v]){cost[v]=c;ch=true}})})}
    var seen={},C=0;NODES.forEach(function(n){if(seen[n])return;C++;var st=[n];seen[n]=1;while(st.length){var u=st.pop();adj[u].forEach(function(e){if(!seen[e[0]]){seen[e[0]]=1;st.push(e[0])}})}});
    var loops=act.length-NODES.length+C,cyc=null;
    function path(a,b,skip){var prev={},q=[a];prev[a]=null;while(q.length){var u=q.shift();if(u===b)break;adj[u].forEach(function(e){if(e[1]!==skip&&!(e[0] in prev)){prev[e[0]]=[u,e[1]];q.push(e[0])}})}
      if(!(b in prev))return null;var nodes=[b],edges=[],x=b;while(prev[x]){edges.push(prev[x][1]);x=prev[x][0];nodes.push(x)}return {nodes:nodes.reverse(),edges:edges}}
    if(loops>0)for(var i=0;i<act.length&&!cyc;i++){var k=act[i],pp=path(k.split('-')[0],FIVE.MAP[k],k);if(pp){cyc={nodes:pp.nodes,bad:{}};pp.edges.concat([k]).forEach(function(e){cyc.bad[e]=1})}}
    return {cost:cost,off:NODES.filter(function(n){return !(n in cost)}),loops:loops,cyc:cyc}}
  function draw(){var r=calc(),off={};r.off.forEach(function(n){off[n]=1});
    host.querySelector('[data-o]').innerHTML=fiveFig({root:1,cost:r.cost,blocked:blocked,bad:r.cyc?r.cyc.bad:null,off:off,tap:1});
    host.querySelector('[data-mt]').innerHTML=mxMeters([[r.loops,r.loops===1?'loop':'loops',r.loops>0],[r.off.length,'switches or LANs cut off',r.off.length>0],[blocked.length,'ports blocking']]);
    var p=[],same=blocked.length===3&&FIVE.SLIDE.every(function(k){return blocked.indexOf(k)>=0});
    if(r.loops>0)p.push('<b>Loop.</b> '+r.cyc.nodes.map(fiveName).join(' → ')+' → '+fiveName(r.cyc.nodes[0])+' (the thick lines). A frame with an unknown destination would circle there forever.'+(r.loops>1?' There are '+r.loops+' independent loops in total.':''));
    if(r.off.length)p.push('<b>Cut off:</b> '+r.off.map(fiveName).join(', ')+'. No frame from the root side can reach '+(r.off.length>1?'them':'it')+'. Too many ports are blocking.');
    if(!r.loops&&!r.off.length){var worse=NODES.filter(function(n){return r.cost[n]>FIVE.COST[n]});
      if(same)p.push('This is the slide\'s result: <b>ports 2 and 3 of S3 and port 1 of S5 are blocking</b>. No loops, nothing cut off, and there is exactly one path between any two LANs.');
      else if(worse.length)p.push('No loops and nothing cut off, but '+worse.map(function(n){return fiveName(n)+' now costs '+r.cost[n]+' instead of '+FIVE.COST[n]}).join(', ')+'. The spanning tree keeps the shortest paths to the root, so it would not choose this.');
      else p.push('No loops, nothing cut off, and every cost is still the smallest possible. This tree is as good as the slide\'s. It differs only where two paths tie: LAN 3, LAN 4 and S5 each have two equal-cost ways to S1. For the exam, learn the slide\'s result.')}
    host.querySelector('[data-n]').innerHTML=p.join(' ');
    host.querySelectorAll('[data-p]').forEach(function(e){e.onclick=function(){var k=e.getAttribute('data-p'),i=blocked.indexOf(k);if(i>=0)blocked.splice(i,1);else blocked.push(k);draw()}})}
  host.querySelectorAll('[data-set]').forEach(function(b){b.onclick=function(){blocked=b.getAttribute('data-set')==='slide'?FIVE.SLIDE.slice():[];draw()}});draw();
}

/* ---------- routers (slide 27): follow one frame across the slide's network ---------- */
function frameTrip(host){
  mxInit(host);var dst='pc2',LX=[56,110,164],RX=[396,450,504];
  host.innerHTML='<div class="ctl"><span class="lbl">PC1 sends a frame to</span>'+mxSeg('dst',[['pc2','PC2, same switch'],['pc5','PC5, other switch'],['net','A server on the Internet'],['all','Everyone (broadcast)']],dst)+'</div><div class="dg" data-o></div><p class="look">Compare the address rows below as you change the destination.</p><div data-t></div><p class="note" data-n></p>';
  var ROWS={pc2:[['Every link','PC2','PC1','PC2']],pc5:[['Every link, through both switches','PC5','PC1','PC5']],
    net:[['PC1 to the router','<b>Router</b>, LAN interface','PC1','Server'],['After the router','<b>Next router</b>','<b>Router</b>, Internet interface','Server']],
    all:[['Inside the LAN only','Everyone (broadcast address)','PC1','none needed']]};
  var NOTE={pc2:'The switch reads the destination MAC, finds PC2\'s port and passes the frame on unchanged. <b>A switch never changes MAC addresses.</b> The other switch and the router never see this frame.',
    pc5:'Two switches and the 10-Gigabit LAN carry the frame. Each switch only chooses a port, so the addresses are the same on every link. The router is not involved. Even if a copy reached it, it would ignore it, because the destination MAC is not its own.',
    net:'The server is on another network, so PC1 addresses the frame to the <b>router\'s MAC</b>. The router accepts it because that MAC matches the interface it arrived on. It reads the IP address to choose the next hop, then builds a new frame with a <b>new source MAC and a new destination MAC</b>. The IP addresses did not change. Each router interface has both kinds of address.',
    all:'Both switches flood a broadcast, so all five other PCs and the router\'s LAN interface receive it. The router does not pass it on to the Internet. <span class="muted">The slides say a router connects independent networks. A broadcast belongs to one network, so it ends here.</span>'};
  function draw(){mxPress(host,'dst',dst);var on=function(c){return c?'stroke:var(--ink);stroke-width:3.4;fill:none':'stroke:var(--muted);stroke-width:1.4;fill:none'},net=dst==='net',all=dst==='all',p5=dst==='pc5';
    var s='<svg viewBox="0 0 560 338"><circle cx="280" cy="30" r="22" class="'+(net?'hl':'bx')+'"/><path d="M258 30 H302 M280 8 V52 M266 14 Q280 30 266 46 M294 14 Q280 30 294 46" style="stroke:var(--muted);stroke-width:1.2;fill:none"/><text x="312" y="36" style="font-size:18px">Rest of the Internet</text>';
    s+='<line x1="280" y1="52" x2="280" y2="86" style="'+on(net)+'"/><line x1="280" y1="124" x2="280" y2="160" style="'+on(net||all)+'"/>';
    s+='<line x1="110" y1="160" x2="450" y2="160" style="stroke:var(--muted);stroke-width:5;stroke-linecap:round"/>';
    if(p5||all)s+='<line x1="110" y1="160" x2="450" y2="160" style="stroke:var(--ink);stroke-width:6;stroke-linecap:round"/>';if(net)s+='<line x1="110" y1="160" x2="280" y2="160" style="stroke:var(--ink);stroke-width:6;stroke-linecap:round"/>';
    s+='<text x="280" y="183" text-anchor="middle" style="font-size:16px;fill:var(--muted)">10-Gigabit LAN</text>';
    s+='<line x1="110" y1="160" x2="110" y2="198" style="'+on(dst!=='pc2')+'"/><line x1="450" y1="160" x2="450" y2="198" style="'+on(p5||all)+'"/>';
    s+='<rect x="215" y="86" width="130" height="38" rx="7" class="'+(net||all?'hl':'bx')+'"/><text x="280" y="112" text-anchor="middle" style="font-size:19px;font-weight:700">Router</text><text x="356" y="111" style="font-size:16px;fill:var(--muted)">Layers 1 + 2 + 3</text>';
    if(net)s+='<text x="292" y="75" style="font-size:18px;font-weight:700">new MACs</text>';
    if(all)s+='<line x1="264" y1="70" x2="296" y2="70" style="stroke:var(--bad);stroke-width:5;stroke-linecap:round"/><text x="304" y="76" style="font-size:18px;font-weight:700;fill:var(--bad)">stops here</text>';
    [[110,LX,true],[450,RX,p5||all]].forEach(function(g,j){s+='<rect x="'+(g[0]-55)+'" y="198" width="110" height="36" rx="7" class="'+(g[2]?'hl':'bx')+'"/><text x="'+g[0]+'" y="223" text-anchor="middle" style="font-size:19px;font-weight:700">Switch</text><text x="'+g[0]+'" y="332" text-anchor="middle" style="font-size:16px;fill:var(--muted)">Gigabit LAN</text>';
      g[1].forEach(function(x,k){var n=j*3+k+1,me=n===1,rx=all?!me:(dst==='pc2'&&n===2)||(p5&&n===5);
        s+='<line x1="'+g[0]+'" y1="234" x2="'+x+'" y2="266" style="'+on(me||rx)+'"/><circle cx="'+x+'" cy="288" r="22" style="fill:'+(me?'var(--ink)':rx?'var(--mark)':'var(--card)')+';stroke:var(--ink);stroke-width:1.5"/><text x="'+x+'" y="294" text-anchor="middle" style="font-size:18px;font-weight:700;fill:'+(me?'var(--card)':rx?'var(--mark-ink)':'var(--ink)')+'">'+n+'</text>'})});
    if(dst==='pc2')s+=mxFly('M56 266 L110 216 L110 266',0,1);
    if(p5)s+=mxFly('M56 266 L110 216 L110 160 L450 160 L450 216 L450 266',0,1.8);
    if(net)s+=mxFly('M56 266 L110 216 L110 160 L280 160 L280 105',0,1.4)+mxFly('M280 105 L280 30',1.6,0.7,10);
    host.querySelector('[data-o]').innerHTML=s+'</svg>';
    host.querySelector('[data-t]').innerHTML='<table class="plain"><tr><th>Where</th><th>Destination MAC</th><th>Source MAC</th><th>Destination IP</th></tr>'+ROWS[dst].map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td><td>'+r[3]+'</td></tr>'}).join('')+'</table>';
    host.querySelector('[data-n]').innerHTML=NOTE[dst]}
  host.querySelectorAll('[data-dst]').forEach(function(b){b.onclick=function(){dst=b.getAttribute('data-dst');draw()}});draw();
}

/* ---------- VLAN membership (slide 37): plug the laptop into another port ---------- */
function memberModel(host){
  mxInit(host);var rule='port',port=1,PV={1:1,2:1,3:1,7:1,4:2,10:2,12:2};
  host.innerHTML='<div class="ctl"><span class="lbl">Group stations by</span>'+mxSeg('rule',[['port','Interface numbers'],['mac','MAC addresses']],rule)+'</div><div class="dg" data-o></div><p class="look">Tap a port to plug the laptop in there.</p><div data-t></div><p class="note" data-n></p>';
  function draw(){mxPress(host,'rule',rule);var byP=rule==='port',v=byP?PV[port]:1,s='<svg viewBox="0 0 560 290"><rect x="10" y="8" width="540" height="172" rx="10" style="fill:var(--soft);stroke:var(--muted)"/><text x="280" y="32" text-anchor="middle" style="font-size:18px;font-weight:700">Switch + VLAN software</text>',px=0,py=0;
    for(var n=1;n<=12;n++){var c=(n-1)%6,r=n>6?1:0,x=22+c*87,y=42+r*66,me=n===port,pv=PV[n];if(me){px=x+40;py=y+58}
      s+='<rect x="'+x+'" y="'+y+'" width="80" height="58" rx="8" style="fill:'+(me?'var(--mark)':'var(--card)')+';stroke:'+(me?'var(--ink)':'var(--muted)')+';stroke-width:'+(me?2.6:1.2)+'"/><text x="'+(x+40)+'" y="'+(y+24)+'" text-anchor="middle" style="font-size:18px;font-weight:700;'+(me?'fill:var(--mark-ink)':'')+'">'+n+'</text>';
      s+='<text x="'+(x+40)+'" y="'+(y+46)+'" text-anchor="middle" style="font-size:16px;fill:'+(me?'var(--mark-ink)':byP&&pv?'var(--ink)':'var(--muted)')+'">'+(byP?(pv?'VLAN '+pv:'not set'):'any')+'</text><rect data-tap="'+n+'" x="'+(x-3)+'" y="'+(y-4)+'" width="86" height="66" style="fill:transparent"/>'}
    s+='<path d="M'+px+' '+py+' L'+px+' 196 L150 196 L150 214" style="stroke:var(--ink);stroke-width:2.6;fill:none;pointer-events:none"/><rect x="30" y="214" width="240" height="62" rx="9" style="fill:var(--card);stroke:var(--ink);stroke-width:1.5"/><text x="150" y="240" text-anchor="middle" style="font-size:18px;font-weight:700">Laptop</text><text x="150" y="263" text-anchor="middle" class="mono" style="font-size:16px">E2:13:42:A1:23:34</text>';
    s+='<text x="296" y="240" style="font-size:18px;fill:var(--muted)">on port '+port+', it is in</text><text x="296" y="268" style="font-size:24px;font-weight:700;fill:'+(v?'var(--ink)':'var(--bad)')+'">'+(v?'VLAN '+v:'no VLAN yet')+'</text>';
    host.querySelector('[data-o]').innerHTML=s+'</svg>';
    host.querySelector('[data-t]').innerHTML=byP?'<table class="plain"><tr><th>Interface numbers</th><th>VLAN</th></tr><tr><td>Ports 1, 2, 3, 7</td><td>VLAN 1</td></tr><tr><td>Ports 4, 10, 12</td><td>VLAN 2</td></tr></table>':'<table class="plain mono-t"><tr><th>MAC address</th><th>VLAN</th></tr><tr><td>E2:13:42:A1:23:34</td><td>VLAN 1</td></tr><tr><td>F2:A1:23:BC:D3:41</td><td>VLAN 1</td></tr></table>';
    host.querySelector('[data-n]').innerHTML=byP?(v?'The switch only looks at the port. Port '+port+' is in the VLAN '+v+' list, so <b>anything plugged into it is in VLAN '+v+'</b>. Move the cable to a port in the other list and the same laptop changes VLAN.':'Port '+port+' is in neither list on the slide, so the laptop is in no VLAN until the admin assigns that port. With interface numbers, the port decides everything.'):
      'The switch looks at the laptop\'s MAC address, and <span class="mono">E2:13:42:A1:23:34</span> is in the VLAN 1 list. <b>The address travels with the laptop</b>, so it stays in VLAN 1 on port '+port+' or on any other port.';
    host.querySelectorAll('[data-tap]').forEach(function(e){e.onclick=function(){port=+e.getAttribute('data-tap');draw()}})}
  host.querySelectorAll('[data-rule]').forEach(function(b){b.onclick=function(){rule=b.getAttribute('data-rule');draw()}});draw();
}

/* ---------- VLAN configuration (slide 38): who does the work, counted side by side ---------- */
function adminLoad(host){
  mxInit(host);var ev=[],COL=[['Manual',['Admin assigns it by hand','Admin moves it by hand'],[1,1]],['Semiautomatic',['Admin sets it up by hand','It migrates automatically'],[1,0]],['Automatic',['It joins by the admin\'s criteria','New project, new VLAN, automatically'],[0,0]]];
  host.innerHTML='<div class="al-arrow"><span>More admin work</span><i></i><span>Less admin work</span></div><div class="al-cols" data-c></div><div class="ctl" style="margin-top:12px"><button data-ev="join">A new station joins</button><button data-ev="move">A user changes project</button><button data-ev="reset">Reset</button></div><p class="note" data-n></p>';
  function draw(){var tot=[],j=ev.filter(function(e){return e===0}).length,m=ev.length-j;
    host.querySelector('[data-c]').innerHTML=COL.map(function(c,k){var hand=k===2?1:0,soft=0,dots=k===2?'<i class="h"></i>':'';ev.forEach(function(e){if(c[2][e]){hand++;dots+='<i class="h"></i>'}else{soft++;dots+='<i></i>'}});tot.push(hand);
      return '<div class="al-col"><span class="al-h">'+c[0]+'</span><span class="al-n">'+hand+'</span><span class="al-s">job'+(hand===1?'':'s')+' done by hand</span><div class="al-dots">'+dots+'</div><span class="al-s">'+soft+' done by software</span><span class="al-last">'+(ev.length?c[1][ev[ev.length-1]]:k===2?'Admin wrote the criteria once':'Nothing yet')+'</span></div>'}).join('');
    host.querySelector('[data-n]').innerHTML=ev.length?'After '+j+' new station'+(j===1?'':'s')+' and '+m+' move'+(m===1?'':'s')+': Manual <b>'+tot[0]+'</b> jobs by hand, Semiautomatic <b>'+tot[1]+'</b>, Automatic <b>'+tot[2]+'</b>. '+(ev[ev.length-1]===1?'A move costs the admin work only in Manual.':'A new station costs the admin work in Manual and in Semiautomatic, where the initial setup is manual. In Automatic it joins by the criteria.'):
      'Filled squares are jobs the admin does by hand. Empty squares are done by the software. Automatic starts at 1 because the admin writes the criteria once, for example project number → VLAN. Press the buttons a few times and compare the columns.'}
  host.querySelectorAll('[data-ev]').forEach(function(b){b.onclick=function(){var e=b.getAttribute('data-ev');if(e==='reset')ev=[];else if(ev.length<24)ev.push(e==='join'?0:1);draw()}});draw();
}

/* ---------- advantages (slides 35, 42, 43): one work group across two buildings ---------- */
function workGroup(host){
  mxInit(host);var yv=2,share=1,AX=[40,108,176,244],BX=[316,384,452,520];
  host.innerHTML='<div class="ctl"><span class="lbl">Prof. Y\'s VLAN, set in software</span>'+mxSeg('yv',[[1,'VLAN 1'],[2,'VLAN 2'],[3,'VLAN 3']],yv)+'</div><div class="ctl"><span class="lbl">Switches share VLAN membership</span>'+mxSeg('sh',[[1,'Yes'],[0,'No']],share)+'</div><div class="dg" data-o></div><p class="look">Prof. X sends a broadcast. Watch who hears it.</p><div class="mx-meters" data-mt></div><p class="note" data-n></p>';
  function draw(){mxPress(host,'yv',yv);mxPress(host,'sh',share);var va=[1,2,3,1],vb=[yv,3,1,2],rxB=vb.map(function(v){return v===1&&!!share}),anyB=rxB.some(Boolean);
    var hi='stroke:var(--ink);stroke-width:3.2',lo='stroke:var(--muted);stroke-width:1.4',up=anyB?hi:share?lo:lo+';stroke-dasharray:5 5',s='<svg viewBox="0 0 560 300">';
    s+='<line x1="280" y1="46" x2="142" y2="112" style="'+up+'"/><line x1="280" y1="46" x2="418" y2="112" style="'+up+'"/>';
    s+='<rect class="hl" x="190" y="10" width="180" height="36" rx="7"/><text x="280" y="34" text-anchor="middle" style="font-size:18px;font-weight:700">Backbone switch</text>';
    s+='<text x="26" y="102" style="font-size:16px;fill:var(--muted)">CS building</text><text x="534" y="102" text-anchor="end" style="font-size:16px;fill:var(--muted)">Physics building</text>';
    function grp(X,V,cx,isA,name){var o='';X.forEach(function(x,k){var v=V[k],me=isA&&k===0,rx=!me&&v===1&&(isA||!!share),who=isA&&k===0?'Prof. X':!isA&&k===0?'Prof. Y':'';
        o+='<line x1="'+cx+'" y1="148" x2="'+x+'" y2="190" style="'+(me||rx?hi:lo)+'"/><circle cx="'+x+'" cy="214" r="24" style="fill:'+(me?'var(--ink)':rx?'var(--mark)':v===2?'var(--accent-soft)':v===3?'var(--soft)':'var(--card)')+';stroke:var(--ink);stroke-width:'+(v===2?2.6:1.4)+';'+(v===3?'stroke-dasharray:5 3':'')+'"/><text x="'+x+'" y="220" text-anchor="middle" style="font-size:18px;font-weight:700;fill:'+(me?'var(--card)':rx?'var(--mark-ink)':'var(--ink)')+'">V'+v+'</text>';
        o+='<text x="'+x+'" y="262" text-anchor="middle" style="font-size:16px;fill:'+(me||rx?'var(--ink)':'var(--muted)')+'">'+(me?'sends':rx?'hears':'no copy')+'</text>'+(who?'<text x="'+x+'" y="286" text-anchor="middle" style="font-size:18px;font-weight:700">'+who+'</text>':'')});
      return o+'<rect class="hl" x="'+(cx-112)+'" y="112" width="224" height="36" rx="7"/><text x="'+cx+'" y="136" text-anchor="middle" style="font-size:18px;font-weight:700">'+name+'</text>'}
    s+=grp(AX,va,142,true,'Switch A · Building 1')+grp(BX,vb,418,false,'Switch B · Building 2');
    if(anyB)s+=mxFly('M40 190 L142 130 L280 28 L418 130',0,1.4);
    host.querySelector('[data-o]').innerHTML=s+'</svg>';
    var got=1+rxB.filter(Boolean).length,yGets=rxB[0];
    host.querySelector('[data-mt]').innerHTML=mxMeters([[0,'cables moved'],[anyB?2:1,'building'+(anyB?'s':'')+' X\'s broadcast reaches'],[7-got,'stations that get no copy']]);
    host.querySelector('[data-n]').innerHTML=!share?'Switch A still delivers the broadcast to its own VLAN 1 station. But Switch B is never told who belongs to VLAN 1, so <b>the broadcast stops at Building 1</b>'+(yv===1?' and Prof. Y hears nothing, even though Y is in VLAN 1':'')+'. A VLAN can only span switches if the switches share membership: table maintenance, frame tagging (IEEE 802.1Q) or TDM.':
      yGets?'Prof. Y is now in VLAN 1 with Prof. X. That was a software change, so <b>no cable moved</b> (cost and time). The two share one work group across two buildings (virtual work groups). The '+(7-got)+' stations outside VLAN 1 get no copy of the broadcast (security).':
      'X and Y are in different VLANs. X\'s broadcast reaches the VLAN 1 stations in both buildings, but <b>not Prof. Y</b>, who is in VLAN '+yv+'. Put Y in VLAN 1 to make them one work group.'}
  host.querySelectorAll('[data-yv]').forEach(function(b){b.onclick=function(){yv=+b.getAttribute('data-yv');draw()}});
  host.querySelectorAll('[data-sh]').forEach(function(b){b.onclick=function(){share=+b.getAttribute('data-sh');draw()}});draw();
}
