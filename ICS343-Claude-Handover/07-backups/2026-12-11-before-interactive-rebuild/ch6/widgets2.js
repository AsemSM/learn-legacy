/* ===================== LESSON WIDGETS 2 (diagrams + animation) ===================== */
var MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function mover(path,dur,r,fill){if(!MOTION)return '';return '<circle r="'+(r||7)+'" style="fill:'+(fill||'var(--accent)')+'"><animateMotion dur="'+(dur||1.6)+'s" repeatCount="indefinite" path="'+path+'"/></circle>'}

/* hierarchy of hubs: still one collision domain */
function hubTree(){
  function hub(x,y,t){return '<rect class="hl" x="'+(x-34)+'" y="'+(y-15)+'" width="68" height="30" rx="6"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" style="font-size:13px">'+t+'</text>'}
  function pc(x,y){return '<rect class="bx" x="'+(x-13)+'" y="'+(y-10)+'" width="26" height="20" rx="3"/>'}
  var s='<div class="dg"><svg viewBox="0 0 600 260"><rect x="10" y="8" width="580" height="226" rx="14" style="fill:none;stroke:var(--amber-dot);stroke-width:2;stroke-dasharray:8 6"/><text x="300" y="252" text-anchor="middle" style="font-size:14px;font-weight:700">one collision domain, however many hubs you stack</text>';
  s+='<line class="ln" x1="300" y1="52" x2="140" y2="120"/><line class="ln" x1="300" y1="52" x2="460" y2="120"/>'+hub(300,52,'Top hub');
  [[80,200],[140,200],[200,200]].forEach(function(p){s+='<line class="ln" x1="140" y1="120" x2="'+p[0]+'" y2="'+p[1]+'"/>'+pc(p[0],p[1])});
  [[400,200],[460,200],[520,200]].forEach(function(p){s+='<line class="ln" x1="460" y1="120" x2="'+p[0]+'" y2="'+p[1]+'"/>'+pc(p[0],p[1])});
  s+=hub(140,120,'Hub')+hub(460,120,'Hub')+'<text x="60" y="170" style="font-size:12px;fill:var(--muted)">each cable ≤ 100 m</text>';
  return s+'</svg></div>';
}

/* spanning tree, step by step, on the slide-22 network */
function stpSteps(k){
  var P={S1:[200,50],S2:[90,160],S3:[310,160],S4:[310,250]},ID={S1:1,S2:12,S3:20,S4:31},E=[['S1','S2'],['S1','S3'],['S2','S3'],['S3','S4']],tree={'S1-S2':1,'S1-S3':1,'S3-S4':1},hop={S1:0,S2:1,S3:1,S4:2};
  var s='<div class="dg" style="border:0;padding:0"><svg viewBox="0 0 520 290">';
  E.forEach(function(e){var a=P[e[0]],b=P[e[1]],key=e.join('-'),onT=tree[key];var st=k>=2&&onT?'stroke:var(--ink);stroke-width:4':k>=3&&!onT?'stroke:var(--bad);stroke-width:2.5;stroke-dasharray:8 6':k===2&&!onT?'stroke:var(--line);stroke-width:2':'stroke:var(--ink);stroke-width:2';
    s+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" style="'+st+'"/>';
    if(k>=3&&!onT)s+='<text x="'+((a[0]+b[0])/2)+'" y="'+((a[1]+b[1])/2-10)+'" text-anchor="middle" style="fill:var(--bad);font-size:13px;font-weight:700">blocking</text>'});
  Object.keys(P).forEach(function(n){var p=P[n],root=k>=0&&n==='S1';s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="27" style="fill:'+(root?'var(--mark)':'var(--card)')+';stroke:var(--ink);stroke-width:1.6"/><text x="'+p[0]+'" y="'+(p[1]-2)+'" text-anchor="middle" style="font-weight:700;'+(root?'fill:var(--mark-ink)':'')+'">'+n+'</text><text x="'+p[0]+'" y="'+(p[1]+14)+'" text-anchor="middle" style="font-size:12px;'+(root?'fill:var(--mark-ink)':'')+'">ID '+ID[n]+'</text>';
    if(k>=1)s+='<text x="'+(n==='S2'?p[0]-34:p[0]+34)+'" y="'+(p[1]+4)+'" text-anchor="'+(n==='S2'?'end':'start')+'" style="font-size:13px;fill:var(--accent);font-weight:700">'+hop[n]+' hop'+(hop[n]===1?'':'s')+'</text>'});
  if(k===0&&MOTION)s+='<circle cx="200" cy="50" r="27" style="fill:none;stroke:var(--accent);stroke-width:2"><animate attributeName="r" values="27;40;27" dur="1.6s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0;1" dur="1.6s" repeatCount="indefinite"/></circle>';
  return s+'</svg></div>';
}

/* textbook 5-switch example */
function bigStp(k){
  var s='<div class="dg" style="border:0;padding:0"><svg viewBox="0 0 600 370"><g font-size="13">';
  var LAN={LAN1:[40,110,250],LAN2:[330,110,560],LAN3:[40,250,290],LAN4:[330,250,560]};
  Object.keys(LAN).forEach(function(n){var l=LAN[n];var right=l[0]>300;s+='<line x1="'+l[0]+'" y1="'+l[1]+'" x2="'+l[2]+'" y2="'+l[1]+'" style="stroke:var(--ink);stroke-width:6;stroke-linecap:round"/><text x="'+(right?l[2]:l[0])+'" y="'+(l[1]-10)+'" text-anchor="'+(right?'end':'start')+'" style="font-weight:700">'+n+'</text>'});
  /* links: switch, port, to x,y on a LAN, on-tree? */
  var L=[['S1',1,[200,110],1],['S1',2,[380,110],1],['S2',1,[140,110],1],['S2',2,[140,250],1],['S3',1,[400,110],1],['S3',2,[270,250],0],['S3',3,[360,250],0],['S4',1,[500,110],1],['S4',2,[500,250],1],['S5',1,[230,250],0],['S5',2,[420,250],1]];
  var SW={S1:[290,45],S2:[140,180],S3:[320,180],S4:[500,180],S5:[320,320]};
  L.forEach(function(x){var a=SW[x[0]],b=x[2],off=!x[3];var st=k===0?'stroke:var(--ink);stroke-width:2':off&&k>=2?'stroke:var(--bad);stroke-width:2.5;stroke-dasharray:7 5':off?'stroke:var(--line);stroke-width:2':'stroke:var(--ink);stroke-width:3.5';
    s+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" style="'+st+'"/>';
    if(k>=2&&off){var mx=a[0]+(b[0]-a[0])*.72,my=a[1]+(b[1]-a[1])*.72;s+='<rect x="'+(mx-24)+'" y="'+(my-11)+'" width="48" height="20" rx="4" style="fill:var(--bad-soft);stroke:var(--bad)"/><text x="'+mx+'" y="'+(my+4)+'" text-anchor="middle" style="font-size:12px;font-weight:700;fill:var(--bad)">port '+x[1]+'</text>'}});
  Object.keys(SW).forEach(function(n){var p=SW[n],root=n==='S1'&&k>=1;s+='<rect x="'+(p[0]-26)+'" y="'+(p[1]-16)+'" width="52" height="32" rx="7" style="fill:'+(root?'var(--mark)':'var(--card)')+';stroke:var(--ink);stroke-width:1.5"/><text x="'+p[0]+'" y="'+(p[1]+5)+'" text-anchor="middle" style="font-weight:700;'+(root?'fill:var(--mark-ink)':'')+'">'+n+'</text>'});
  if(k>=1)s+='<text x="'+(SW.S1[0]+34)+'" y="'+(SW.S1[1]+5)+'" style="font-size:13px;font-weight:700">root</text>';
  return s+'</g></svg></div>';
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
  if(k===2){s+='<g><rect x="250" y="130" width="120" height="30" rx="4" style="fill:var(--accent-soft);stroke:var(--ink)"/><rect x="250" y="130" width="38" height="30" rx="4" style="fill:var(--mark);stroke:var(--ink)"/><text x="269" y="150" text-anchor="middle" style="font-size:11px;font-weight:700;fill:var(--mark-ink)">VLAN 2</text><text x="330" y="150" text-anchor="middle">frame</text></g>'+mover('M170 110 L450 110',1.6,8);
    s+='<text x="310" y="180" text-anchor="middle" style="fill:var(--muted)">extra header added: the tag names the VLAN</text>'}
  if(k===3)s+='<text x="515" y="236" text-anchor="middle" style="fill:var(--muted)">B reads the tag: only its VLAN 2 ports</text>';
  return s+'</g></svg></div>';
}
(function(){try{var st=document.createElement('style');st.textContent='.only-last [data-body]>div:not(:last-child),.only-last .box>div:not(:last-child){display:none}';document.head.appendChild(st)}catch(e){}})();
