/* ===================== LESSON WIDGETS ===================== */
var LAN={
  mac:function(a){if(a&&typeof a==='object')a=a.address;   /* the tutor's calc op passes {address} */
    var p=String(a||'').trim().toUpperCase().replace(/-/g,':').split(':');
    if(p.length!==6||p.some(function(x){return !/^[0-9A-F]{1,2}$/.test(x)}))throw new Error('Need 6 hex bytes like 4A:30:10:21:10:1A');
    p=p.map(function(x){return x.length===1?'0'+x:x});
    var bin=p.map(function(x){return ('0000000'+parseInt(x,16).toString(2)).slice(-8)});
    var sent=bin.map(function(b){return b.split('').reverse().join('')});
    var type=p.every(function(x){return x==='FF'})?'broadcast':(parseInt(p[0],16)&1)?'multicast':'unicast';
    return {address:p.join(':'),binary:bin,transmitted:sent,type:type,reason:type==='broadcast'?'all 48 bits are 1':'second hex digit '+p[0][1]+' is '+((parseInt(p[0],16)&1)?'odd':'even')+', so byte 1 LSB = '+(parseInt(p[0],16)&1)};
  },
  efficiency:function(o){var L=+o.length_m,b=+o.frame_bits,R=+o.rate_bps,Sp=+(o.speed_mps||2e8);if(!(L>0&&b>0&&R>0&&Sp>0))throw new Error('Need positive length_m, frame_bits, rate_bps');
    var p=L/Sp,t=b/R,a=p/t;return {propagation_us:+(p*1e6).toFixed(4),transmission_us:+(t*1e6).toFixed(4),a:+a.toFixed(5),efficiency_percent:+(100/(1+6.4*a)).toFixed(2)}},
  csma:function(o){var R=+o.rate_bps,Sp=+(o.speed_mps||2e8);if(!(R>0))throw new Error('Need rate_bps');var r={};
    if(o.frame_bits){r.dmax_m=+(o.frame_bits*Sp/(2*R)).toFixed(3)}
    if(o.distance_m){r.fmin_bits=+(2*o.distance_m*R/Sp).toFixed(3);r.fmin_bytes=+(r.fmin_bits/8).toFixed(3)}
    if(o.frame_bits&&o.distance_m){var tx=o.frame_bits/R,rt=2*o.distance_m/Sp;r.transmission_us=+(tx*1e6).toFixed(4);r.round_trip_us=+(rt*1e6).toFixed(4);r.collision_detected=tx>=rt}
    return r},
  frame:function(o){var d=Math.max(0,Math.floor(+o.data_bytes));var pad=Math.max(0,46-d);return {data_bytes:d,padding_bytes:pad,frame_bytes:14+Math.max(46,d)+4,with_preamble_sfd:22+Math.max(46,d)+4,valid:d<=1500}},
  manchester:function(o){var bits=String(o.bits||'').replace(/[^01]/g,'');if(!bits)throw new Error('Need bits');var out={ieee:[],thomas:[],differential:[]},lvl=0;
    bits.split('').forEach(function(b){out.ieee.push(b==='1'?'low-high':'high-low');out.thomas.push(b==='1'?'high-low':'low-high');if(b==='0')lvl=1-lvl;var first=lvl;lvl=1-lvl;out.differential.push((first?'high':'low')+'-'+(lvl?'high':'low'))});
    out.note='differential assumes the line was low before the first bit';return out}
};

/* small shared helpers for the models */
function wmPress(list,fn){[].forEach.call(list,function(b){b.setAttribute('aria-pressed',fn(b)?'true':'false')})}
function wmNum(x,d){var s=(+x).toFixed(d==null?1:d);if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');return s}
var WM_ID=0;
/* teaching figures use the shared figure kit (design/figures.js, global FIGK) */
function fkOK(host){if(window.FIGK)return true;host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return false}

/* ARP, drawn like the slide figure: System A left, System B right, switch on top, two more systems below */
function arpSvg(k){
  var st=[{n:'System A',x:80,y:66,a:'N1 L1'},{n:'System B',x:580,y:66,a:'N2 L2'},{n:'',x:230,y:160,a:'N4 L4'},{n:'',x:430,y:160,a:'N3 L3'}];
  var h='<div class="dg" style="border:0;padding:0"><svg viewBox="0 0 660 232"><text x="8" y="16" style="font-size:13px;fill:var(--muted)">LAN</text><rect class="bx" x="300" y="14" width="60" height="26"/><text x="330" y="32" text-anchor="middle" style="font-size:13px">switch</text>';
  st.forEach(function(s,j){var on=(k===1&&j>0)||(k===2&&j<2);h+='<line class="ln" x1="330" y1="40" x2="'+s.x+'" y2="'+s.y+'"'+(on?' style="stroke:var(--accent);stroke-width:3"':'')+'/>'});
  if(k===1)h+='<line x1="330" y1="40" x2="80" y2="66" style="stroke:var(--accent);stroke-width:3"/>';
  st.forEach(function(s,j){var lit=(k===1)||(k===2&&j<2)||(k===0&&j===0);h+='<rect x="'+(s.x-46)+'" y="'+(s.y-18)+'" width="92" height="36" rx="6" style="fill:var(--card)"/><rect class="'+(lit?'hl':'bx')+'" x="'+(s.x-46)+'" y="'+(s.y-18)+'" width="92" height="36" rx="6"/>'+(s.n?'<text x="'+s.x+'" y="'+(s.y-3)+'" text-anchor="middle" style="font-size:13px">'+s.n+'</text><text x="'+s.x+'" y="'+(s.y+13)+'" text-anchor="middle" class="lb">'+s.a+'</text>':'<text x="'+s.x+'" y="'+(s.y+5)+'" text-anchor="middle" class="lb">'+s.a+'</text>')});
  if(k===0)h+='<text x="330" y="112" text-anchor="middle" style="font-size:13px;fill:var(--muted)">System A knows IP address N2, but not its link-layer address</text>';
  if(k===1)h+='<rect class="hl" x="180" y="80" width="76" height="24" rx="3"/><text x="218" y="97" text-anchor="middle" style="font-size:13px;font-weight:700">Request</text><text x="270" y="97" style="font-size:13px">Looking for link-layer address of a node with IP address N2</text><text x="330" y="222" text-anchor="middle" class="lb">a. ARP request is broadcast</text>';
  if(k===2)h+='<rect class="hl" x="404" y="80" width="64" height="24" rx="3"/><text x="436" y="97" text-anchor="middle" style="font-size:13px;font-weight:700">Reply</text><text x="396" y="97" text-anchor="end" style="font-size:13px">I am the node and my link-layer address is L2</text><text x="330" y="222" text-anchor="middle" class="lb">b. ARP reply is unicast</text>';
  return h+'</svg></div>';
}

/* frame builder, built on the slide's frame-format figure */
function frameBuilder(host){
  host.innerHTML='<p class="wl">Change the data size and watch the <b>Data and padding</b> field. Under 46 bytes, Ethernet fills the gap with padding. The frame length under the figure updates with it.</p>'+
   '<div class="ctl" style="margin-top:0"><label class="lbl" for="fbd">Data from upper layer (bytes)</label><input id="fbd" class="in" type="number" min="0" max="1600" value="20" inputmode="numeric" style="max-width:110px"><input id="fbr" type="range" min="0" max="1600" value="20" style="flex:1;min-width:160px" aria-label="Data bytes slider"></div>'+
   '<div class="ctl" style="margin-top:8px"><span class="lbl">Try</span>'+[20,46,1000,1500,1600].map(function(v){return '<button data-fv="'+v+'">'+v+'</button>'}).join('')+'</div><div class="dg" data-o style="margin-top:14px"></div><p class="note" data-n></p>';
  var n=host.querySelector('#fbd'),r=host.querySelector('#fbr'),o=host.querySelector('[data-o]'),note=host.querySelector('[data-n]');
  var F=[['Preamble',0,70],['SFD',70,26],['Destination|address',96,92],['Source|address',188,68],['Type',256,44],['Data and padding',300,136],['CRC',436,44]],SZ=['7 bytes','1','6 bytes','6 bytes','2','','4'];
  function draw(v){var f=LAN.frame({data_bytes:v}),d=f.data_bytes,pad=f.padding_bytes,big=!f.valid,pay=Math.max(46,d);
    var s='<svg data-mw="1" viewBox="0 0 480 196" role="img" aria-label="Ethernet frame with '+d+' data bytes"><g style="font-size:15px">';
    s+='<text x="478" y="13" text-anchor="end" style="font-size:14px">Minimum payload length: 46 bytes</text><text x="478" y="29" text-anchor="end" style="font-size:14px">Maximum payload length: 1500 bytes</text>';
    s+='<path d="M300 34 V46 M436 34 V46 M300 40 H436 M306 36 L300 40 L306 44 M430 36 L436 40 L430 44" class="ln"/>';
    F.forEach(function(b,j){var x=b[1],w=b[2],phy=j<2,cx=x+w/2;
      if(j===5){var sp=pad?x+w*d/46:x+w;
        s+='<rect x="'+x+'" y="46" width="'+(sp-x)+'" height="52" style="fill:var(--accent-soft)"/>';
        if(pad)s+='<rect x="'+sp+'" y="46" width="'+(x+w-sp)+'" height="52" style="fill:var(--amber-soft)"/><line x1="'+sp+'" y1="46" x2="'+sp+'" y2="98" style="stroke:var(--amber);stroke-width:1.5;stroke-dasharray:3 3"/>';
        s+='<rect x="'+x+'" y="46" width="'+w+'" height="52" style="fill:none;stroke:'+(big?'var(--bad)':'var(--accent)')+';stroke-width:2"/><text x="'+cx+'" y="77" text-anchor="middle">Data and padding</text>';
        s+='<text x="'+cx+'" y="116" text-anchor="middle" style="font-size:14px;font-weight:700">'+(big?'<tspan style="fill:var(--bad)">'+d+' is over 1500</tspan>':pad?'<tspan style="fill:var(--accent)">'+d+' data</tspan> + <tspan style="fill:var(--amber)">'+pad+' padding</tspan>':d+' bytes')+'</text>';return}
      s+='<rect class="'+(phy?'bx':'hl')+'" x="'+x+'" y="46" width="'+w+'" height="52"'+(phy?' style="stroke-dasharray:4 3"':'')+'/>';
      if(j===1)s+='<text x="'+cx+'" y="62" text-anchor="middle" style="font-size:14px">S</text><text x="'+cx+'" y="77" text-anchor="middle" style="font-size:14px">F</text><text x="'+cx+'" y="92" text-anchor="middle" style="font-size:14px">D</text>';
      else{var t=b[0].split('|');if(t.length>1)s+='<text x="'+cx+'" y="68" text-anchor="middle">'+t[0]+'</text><text x="'+cx+'" y="87" text-anchor="middle">'+t[1]+'</text>';else s+='<text x="'+cx+'" y="77" text-anchor="middle">'+t[0]+'</text>'}
      s+='<text x="'+cx+'" y="116" text-anchor="middle" style="font-size:14px">'+SZ[j]+'</text>'});
    s+='<path d="M2 124 H94" class="ln"/><text x="48" y="140" text-anchor="middle" style="font-size:14px;fill:var(--muted)">Physical-layer</text><text x="48" y="155" text-anchor="middle" style="font-size:14px;fill:var(--muted)">header</text>';
    s+='<path d="M98 118 V128 M478 118 V128 M98 124 H478" class="ln"/><text x="288" y="144" text-anchor="middle" class="lb" style="font-size:15px">'+(big?'No valid frame':'Frame length: '+f.frame_bytes*8+' bits or '+f.frame_bytes+' bytes')+'</text>';
    s+='<text x="288" y="164" text-anchor="middle" style="font-size:14px;fill:var(--muted)">Minimum frame length: 512 bits or 64 bytes</text><text x="288" y="181" text-anchor="middle" style="font-size:14px;fill:var(--muted)">Maximum frame length: 12,144 bits or 1518 bytes</text>';
    o.innerHTML=s+'</g></svg>';
    note.innerHTML=big?'<span class="no-t">Too big.</span> Ethernet carries at most 1500 bytes of data. The network layer has to send these '+d+' bytes in smaller pieces.':
      (pad?'46 − '+d+' = <b>'+pad+' byte'+(pad===1?'':'s')+' of padding</b>. ':'No padding needed, '+d+' is at least 46. ')+'Frame = 6 + 6 + 2 + '+pay+' + 4 = <b>'+f.frame_bytes+' bytes</b>'+(f.frame_bytes===64?', the minimum':f.frame_bytes===1518?', the maximum':'')+'.<br><span class="muted">Preamble and SFD add 8 more bytes on the wire ('+f.with_preamble_sfd+'), but they are never counted in the frame length.</span>';
    wmPress(host.querySelectorAll('[data-fv]'),function(b){return +b.dataset.fv===d})}
  function cl(v){v=Math.round(+v);return isNaN(v)||v<0?0:v>1600?1600:v}
  n.oninput=function(){var v=cl(n.value);r.value=v;draw(v)};n.onchange=function(){n.value=cl(n.value)};r.oninput=function(){n.value=r.value;draw(+r.value)};
  host.querySelectorAll('[data-fv]').forEach(function(b){b.onclick=function(){n.value=r.value=b.dataset.fv;draw(+b.dataset.fv)}});
  draw(20);
}

/* address on the wire: the slide's Hexadecimal / Binary / Transmitted table, with one byte opened up */
function macWire(host){
  /* Complete static figure (Ch4 slide 8, address 47:20:1B:2E:08:EE): byte order stays, bits inside byte 1 reverse,
     and the first bit on the wire is the multicast bit. No controls. */
  if(!fkOK(host))return;var K=FIGK,m=LAN.mac('47:20:1B:2E:08:EE'),bits=m.binary[0],X0=40,W=45;
  var F=K.figure(host,{viewBox:'0 0 440 372',max:520,title:'Address 47:20:1B:2E:08:EE on the wire',
    desc:'The six bytes leave in written order. Byte 47, written 01000111, goes on the wire as 11100010: the bits inside the byte are reversed. The first bit out is 1, which marks the address as multicast.',
    caption:'Byte order stays. Bit order inside every byte flips.',src:'Built on Ch4 slide 8, "Transmission of Address Bits", same address and values. The other five bytes flip the same way (table on the slide before).'});
  var g=F.svg,T=K.text,E=K.el;
  T(g,40,14,'bytes leave in the order written','s');E('path',{d:'M40 24H404','class':'lead'},g);E('path',{d:'M398 19.5l7 4.5-7 4.5',fill:'none',stroke:'var(--fk-ink2)','stroke-width':1},g);
  m.address.split(':').forEach(function(h,i){var t=T(g,71+62*i,56,h,'big mono','middle');if(i===0)t.style.fill='var(--fk-a)'});
  E('path',{d:'M55 64H87',stroke:'var(--fk-a)','stroke-width':2.5},g);
  E('path',{d:'M55 66L40 92M87 66L400 92','class':'hair','stroke-dasharray':'3 3'},g);
  T(g,40,104,'byte 1, 47, as you write it','s');
  var cross=E('g',{},g);
  K.bitRow(g,X0,110,bits,{w:W,h:36,fs:17,bold:{7:1}});
  for(var i=0;i<8;i++){var j=7-i,first=(i===7),xa=X0+W*i+W/2,xb=X0+W*j+W/2;
    E('path',{d:'M'+xa+' 150 C '+xa+' 190, '+xb+' 194, '+xb+' 232',fill:'none',stroke:first?'var(--fk-a)':'var(--fk-hair)','stroke-width':first?2.5:1.2},cross)}
  E('rect',{x:132,y:180,width:176,height:24,fill:'var(--fk-paper)'},g);T(g,220,197,'reversed inside the byte','n','middle');
  K.bitRow(g,X0,236,m.transmitted[0],{w:W,h:36,fs:17,roles:{0:'a'},bold:{0:1}});
  T(g,40,290,'first bit out','s b').style.fill='var(--fk-a)';T(g,400,290,'on the wire, in time order','s','end');
  E('path',{d:'M40 300H404','class':'lead'},g);E('path',{d:'M398 295.5l7 4.5-7 4.5',fill:'none',stroke:'var(--fk-ink2)','stroke-width':1},g);T(g,406,318,'time','s','end');
  E('path',{d:'M62 318V334H80','class':'lead'},g);E('circle',{cx:62,cy:318,r:2,fill:'var(--fk-ink2)'},g);
  T(g,86,338,'This first bit is the multicast bit.','n');T(g,86,358,'It is '+m.transmitted[0][0]+' here, so the address is '+m.type+'.','n');
}

/* unicast, multicast, broadcast: the slide's Byte 1 ... Byte 6 figure, plus who on the LAN keeps the frame */
function castModel(host){
  var by=[0x4A,0x30,0x10,0x21,0x10,0x1A],GROUP='47:20:1B:2E:08:EE';
  var ST=[{n:'B',own:'4A:30:10:21:10:1A',g:false},{n:'C',own:'00:1C:2B:3D:4E:5F',g:true},{n:'D',own:'8E:12:44:90:AB:02',g:true},{n:'E',own:'3C:00:11:22:33:44',g:false}];
  host.innerHTML='<p class="wl">Station A sends one frame. Change its destination address and watch two things: the <b>last bit of Byte 1</b>, and which stations keep the frame.</p>'+
   '<div class="ctl" style="margin-top:0"><span class="lbl">Destination</span><button data-pa="4A:30:10:21:10:1A">4A:30:10:21:10:1A</button><button data-pa="47:20:1B:2E:08:EE">47:20:1B:2E:08:EE</button><button data-pa="FF:FF:FF:FF:FF:FF">FF:FF:FF:FF:FF:FF</button></div>'+
   '<div class="ctl" style="margin-top:8px"><button data-flip>Flip the last bit of Byte 1</button><button data-step>Second hex digit + 1</button></div>'+
   '<p class="cm-a mono" data-a aria-live="polite"></p><div class="dg" data-o></div><p class="note" data-n></p><div data-s class="cm-s"></div>';
  function hx(v){return ('0'+v.toString(16).toUpperCase()).slice(-2)}
  function draw(){var addr=by.map(hx).join(':'),m=LAN.mac(addr),b1=('0000000'+by[0].toString(2)).slice(-8),bc=m.type==='broadcast',lsb=by[0]&1;
    host.querySelector('[data-a]').innerHTML=addr[0]+'<span class="cm-d">'+addr[1]+'</span>'+addr.slice(2);
    var s='<svg data-mw="1" viewBox="0 0 480 156" role="img" aria-label="Byte 1 to byte 6 of the destination address"><g style="font-size:15px">';
    s+='<rect class="bx" x="10" y="6" width="232" height="40" rx="10"/><text x="24" y="32" style="'+(!bc&&!lsb?'font-weight:800;fill:var(--accent)':'fill:var(--muted)')+'">unicast: 0</text><text x="128" y="32" style="'+(!bc&&lsb?'font-weight:800;fill:var(--accent)':'fill:var(--muted)')+'">multicast: 1</text>';
    s+='<text x="470" y="24" text-anchor="end" style="font-size:14px;'+(bc?'font-weight:800;fill:var(--accent)':'fill:var(--muted)')+'">broadcast:</text><text x="470" y="40" text-anchor="end" style="font-size:14px;'+(bc?'font-weight:800;fill:var(--accent)':'fill:var(--muted)')+'">forty-eight 1s</text>';
    s+='<line x1="205" y1="46" x2="205" y2="84" class="ln"/>';
    for(var k=0;k<8;k++)s+='<rect class="'+(k===7?'hl':'bx')+'" x="'+(10+k*26)+'" y="84" width="26" height="36"/><text x="'+(23+k*26)+'" y="108" text-anchor="middle" class="mono" style="'+(k===7?'font-weight:800':'')+'">'+b1[k]+'</text>';
    s+='<circle cx="205" cy="84" r="3.5" style="fill:var(--ink)"/>';
    s+='<rect class="bx" x="244" y="84" width="84" height="36"/><text x="286" y="108" text-anchor="middle" class="mono">'+hx(by[1])+'</text><text x="352" y="106" text-anchor="middle" style="font-weight:800">…</text><rect class="bx" x="376" y="84" width="84" height="36"/><text x="418" y="108" text-anchor="middle" class="mono">'+hx(by[5])+'</text>';
    s+='<text x="114" y="142" text-anchor="middle">Byte 1 = '+hx(by[0])+'</text><text x="286" y="142" text-anchor="middle">Byte 2</text><text x="418" y="142" text-anchor="middle">Byte 6</text>';
    host.querySelector('[data-o]').innerHTML=s+'</g></svg>';
    var d2=hx(by[0])[1];
    host.querySelector('[data-n]').innerHTML=bc?'All forty-eight bits are 1, so this is the <b>broadcast</b> address. Every station keeps the frame.':
      'Second hex digit <b>'+d2+'</b> = '+('000'+parseInt(d2,16).toString(2)).slice(-4)+' is <b>'+(lsb?'odd':'even')+'</b>, so the LSB of Byte 1 is '+lsb+': <b>'+m.type+'</b>.'+(lsb&&by.every(function(x,i){return i===0||x===255})&&by[0]!==255?' Not broadcast, because not every bit is 1.':'');
    var kept=0,rows=ST.map(function(x){var why='',keep=false;
      if(bc){keep=true;why='broadcast is for everyone'}else if(addr===x.own){keep=true;why='it is this station\'s own address'}else if(m.type==='multicast'&&x.g&&addr===GROUP){keep=true;why='it listens for this group address'}
      else why=m.type==='multicast'?(x.g?'it listens for a different group':'it is not in any group'):'it is not this station\'s address';
      if(keep)kept++;
      return '<div class="cm-r'+(keep?' k':'')+'"><b>Station '+x.n+'</b><span class="mono">'+x.own+(x.g?'<br>group '+GROUP:'')+'</span><span class="cm-v">'+(keep?'keeps it':'drops it')+'<small>'+why+'</small></span></div>'}).join('');
    host.querySelector('[data-s]').innerHTML='<span class="lbl">The frame reaches every NIC on the LAN. '+kept+' of 4 keep it.</span>'+rows;
    wmPress(host.querySelectorAll('[data-pa]'),function(b){return b.dataset.pa===addr})}
  host.querySelectorAll('[data-pa]').forEach(function(b){b.onclick=function(){by=b.dataset.pa.split(':').map(function(x){return parseInt(x,16)});draw()}});
  host.querySelector('[data-flip]').onclick=function(){by[0]^=1;draw()};
  host.querySelector('[data-step]').onclick=function(){by[0]=(by[0]&0xF0)|((by[0]+1)&0x0F);draw()};
  draw();
}

/* Manchester: rows in the slide's order (Clock, Data, G. E. Thomas, IEEE 802.3), plus differential */
function manchester(host){
  host.innerHTML='<p class="wl">Change the bits and compare the rows. The dashed lines mark the <b>middle of each bit</b>: both Manchester rows flip on every one of them.</p><div class="ctl" style="margin-top:0"><label class="lbl" for="mb">Bits</label><input id="mb" class="in" value="10100111001" maxlength="16" spellcheck="false" inputmode="numeric"><button data-mb="10100111001">Slide example</button></div><p class="muted" style="font-size:13px;margin-top:6px">Up to 16 bits. Anything that isn\'t 0 or 1 is ignored.</p><div class="dg" data-o style="margin-top:12px"></div><p class="note" style="margin-top:10px">IEEE 802.3: 1 is low then high, 0 is high then low. G. E. Thomas is the opposite. In differential Manchester, look at the <b>start</b> of each bit instead: a flip there means 0, no flip means 1 (drawn here with the line low before the first bit).</p>';
  var inp=host.querySelector('input'),o=host.querySelector('[data-o]');
  function draw(){var bits=inp.value.replace(/[^01]/g,'').slice(0,16);if(!bits){o.innerHTML='<p class="muted">Type some 0s and 1s.</p>';return}
    var n=bits.length,nar=(host.clientWidth||600)<520,W=nar?Math.max(21,Math.min(40,336/n)):Math.max(30,Math.min(46,520/n)),X0=nar?8:176,H=24,rows=['Clock','Data','Manchester (as per G. E. Thomas)','Manchester (as per IEEE 802.3)','Differential Manchester'],gap=nar?68:54;
    var tp=function(ri){return 14+ri*gap+(ri>1?12:0)+(nar?16:0)},BY=tp(1)+H+17,HT=tp(4)+H+14;
    var svg='<svg'+(nar?' data-mw="1"':'')+' viewBox="0 0 '+(X0+n*W+10)+' '+(HT+4)+'">';
    for(var k=0;k<=n;k++){svg+='<line x1="'+(X0+k*W)+'" y1="'+(tp(0)-4)+'" x2="'+(X0+k*W)+'" y2="'+HT+'" style="stroke:var(--line);stroke-width:1"/>';if(k<n){svg+='<line x1="'+(X0+k*W+W/2)+'" y1="'+(tp(0)-4)+'" x2="'+(X0+k*W+W/2)+'" y2="'+HT+'" style="stroke:var(--line);stroke-dasharray:3 3"/><text x="'+(X0+k*W+W/2)+'" y="'+BY+'" text-anchor="middle" class="mono" style="font-size:14px;font-weight:700">'+bits[k]+'</text>'}}
    var lv=0;var seqs=[[],[],[],[],[]];
    bits.split('').forEach(function(b){var v=+b;seqs[0].push(1,0);seqs[1].push(v,v);seqs[2].push(v?1:0,v?0:1);seqs[3].push(v?0:1,v?1:0);if(!v)lv=1-lv;seqs[4].push(lv,1-lv);lv=1-lv});
    rows.forEach(function(r,ri){var top=tp(ri),y=function(l){return top+(l?0:H)};svg+='<text x="4" y="'+(nar?top-8:top+H/2+5)+'" style="font-size:13px;paint-order:stroke;stroke:var(--card);stroke-width:3">'+(nar?r:r.replace('as per ',''))+'</text>';
      var s=seqs[ri],d='M'+X0+' '+y(ri===4?0:s[0]);if(ri===4)d+=' L'+X0+' '+y(s[0]);
      for(var j=0;j<s.length;j++){var x=X0+j*W/2;if(j>0&&s[j]!==s[j-1])d+=' L'+x+' '+y(s[j]);d+=' L'+(x+W/2)+' '+y(s[j])}
      svg+='<path d="'+d+'" style="fill:none;stroke:'+(ri<2?'var(--muted)':'var(--accent)')+';stroke-width:2.2"/>'});
    o.innerHTML=svg+'</svg>'}
  inp.oninput=draw;host.querySelector('[data-mb]').onclick=function(){inp.value=this.dataset.mb;draw()};draw();
}

/* how far each 10 Mbps cable reaches, built on the slide's implementations table */
function reachModel(host){
  var R=[['10Base5','Thick coax',500,100,'the original cable, now obsolete'],['10Base2','Thin coax',185,30,'no hub needed'],['10Base-T','Twisted pair',100,1024,'the cheapest system'],['10Base-F','Fiber optics',2000,1024,'best between buildings']],MAX=2500;
  host.innerHTML='<p class="wl">Drag the distance you need to cover. Each bar is one row of the table, drawn to scale up to its <b>Max. seg.</b> A cable works only if its bar passes the dashed line.</p>'+
   '<div class="ctl" style="margin-top:0"><label class="lbl" for="rcd">Distance to cover: <b data-v></b> m</label><input id="rcd" type="range" min="25" max="2500" step="25" value="1500" style="flex:1;min-width:180px"></div><div class="dg" data-o style="margin-top:12px"></div><p class="note" data-n></p>';
  var r=host.querySelector('input'),X0=10,W=460,x=function(m){return X0+W*m/MAX};
  function draw(){var d=+r.value,xd=x(d),H=30+R.length*58+24,s='<svg data-mw="1" viewBox="0 0 480 '+H+'" role="img" aria-label="Reach of each Standard Ethernet cable"><g style="font-size:15px">';
    host.querySelector('[data-v]').textContent=d;
    R.forEach(function(c,i){var y=30+i*58,ok=c[2]>=d;
      s+='<text x="'+X0+'" y="'+(y+16)+'"><tspan style="font-weight:800">'+c[0]+'</tspan> <tspan style="font-size:14px;fill:var(--muted)">'+c[1]+'</tspan></text>';
      s+='<text x="470" y="'+(y+16)+'" text-anchor="end" style="font-size:14px;font-weight:700;fill:'+(ok?'var(--good)':'var(--bad)')+'">'+(ok?'reaches':(d-c[2])+' m short')+'</text>';
      s+='<rect x="'+X0+'" y="'+(y+26)+'" width="'+W+'" height="12" rx="3" style="fill:var(--track)"/><rect x="'+X0+'" y="'+(y+26)+'" width="'+(x(c[2])-X0)+'" height="12" rx="3" style="fill:'+(ok?'var(--accent)':'var(--muted)')+'"/>';
      s+='<text x="'+(x(c[2])+6)+'" y="'+(y+37)+'" style="font-size:14px;paint-order:stroke;stroke:var(--card);stroke-width:3">'+c[2]+' m</text>'});
    s+='<line x1="'+xd+'" y1="20" x2="'+xd+'" y2="'+(H-22)+'" style="stroke:var(--ink);stroke-width:2;stroke-dasharray:5 4"/><text x="'+(xd<70?xd:xd>410?xd:xd)+'" y="14" text-anchor="'+(xd<70?'start':xd>410?'end':'middle')+'" class="lb">you need '+d+' m</text>';
    [0,500,1000,1500,2000,2500].forEach(function(m){s+='<text x="'+x(m)+'" y="'+(H-4)+'" text-anchor="'+(m===0?'start':m===MAX?'end':'middle')+'" style="font-size:14px;fill:var(--muted)">'+m+(m===MAX?' m':'')+'</text>'});
    host.querySelector('[data-o]').innerHTML=s+'</g></svg>';
    var ok=R.filter(function(c){return c[2]>=d});
    host.querySelector('[data-n]').innerHTML=ok.length?'At '+d+' m, '+ok.length+' of 4 reach'+(ok.length===1?'es':'')+': '+ok.map(function(c){return '<b>'+c[0]+'</b> ('+c[1].toLowerCase()+', up to '+c[2]+' m, '+c[3]+' nodes per segment, '+c[4]+')'}).join('; ')+'.':'<span class="no-t">Nothing reaches.</span> No Standard Ethernet segment is longer than 2000 m. Past that you need a repeater or a different technology.'}
  r.oninput=draw;draw();
}

/* efficiency: how much of one frame fits on the medium, then the slide's four lines of working */
function effModel(host){
  host.innerHTML='<p class="wl">Stretch the cable and compare the two bars. <b>a</b> is how many frames fit on the medium at once. The more of a frame the cable can hold, the lower the efficiency.</p>'+
   '<div class="grid2"><label class="box"><span class="k">Length of the medium: <span data-v="L"></span> m</span><input type="range" min="100" max="5000" step="100" value="2500" data-i="L"></label><label class="box"><span class="k">Frame size</span><select data-i="b" class="in" style="flex:none"><option value="512">512 bits (64 bytes, minimum)</option><option value="4096">4096 bits (512 bytes)</option><option value="12144">12,144 bits (1518 bytes, maximum)</option></select></label></div>'+
   '<div class="ctl" style="margin-top:10px"><span class="lbl">Rate</span><select data-i="R" class="in" style="flex:none;max-width:150px"><option value="10000000">10 Mbps</option><option value="100000000">100 Mbps</option></select><button data-pe="2500">Slide example</button><button data-pe="500">500 m</button><button data-pe="1000">1000 m</button></div>'+
   '<div class="dg" data-o style="margin-top:12px"></div><div class="ef-w" data-w></div><div class="ef-bar"><i></i></div>';
  var g=function(k){return host.querySelector('[data-i='+k+']')},cm=function(v){return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g,',')};
  function draw(){var L=+g('L').value,b=+g('b').value,R=+g('R').value,r=LAN.efficiency({length_m:L,frame_bits:b,rate_bps:R}),a=(L/2e8)/(b/R),fl=b/R*2e8,M=Math.max(L,fl),x=function(m){return 10+460*m/M};
    host.querySelector('[data-v=L]').textContent=L;
    var s='<svg data-mw="1" viewBox="0 0 480 150" role="img" aria-label="Cable length against the length of one frame on the wire"><g style="font-size:15px">';
    s+='<text x="10" y="16">Medium: <tspan style="font-weight:800">'+cm(L)+' m</tspan></text><line x1="10" y1="32" x2="'+x(L)+'" y2="32" style="stroke:var(--ink);stroke-width:4;stroke-linecap:round"/>';
    s+='<text x="10" y="66">One '+cm(b)+'-bit frame on the wire: <tspan style="font-weight:800">'+cm(fl)+' m</tspan></text>';
    if(fl>=L){s+='<rect x="10" y="78" width="'+(x(fl)-10)+'" height="26" rx="3" style="fill:var(--accent-soft);stroke:var(--accent);stroke-dasharray:4 3;opacity:.5"/><rect x="10" y="78" width="'+(x(L)-10)+'" height="26" rx="3" style="fill:var(--accent);opacity:.75"/>'}
    else{for(var k=0;k*fl<L;k++){var x0=x(k*fl),x1=x(Math.min(L,(k+1)*fl));s+='<rect x="'+x0+'" y="78" width="'+Math.max(1,x1-x0-2)+'" height="26" rx="3" style="fill:var(--accent);opacity:.75"/>'}}
    s+='<line x1="'+x(L)+'" y1="24" x2="'+x(L)+'" y2="112" style="stroke:var(--ink);stroke-width:1.5;stroke-dasharray:4 3"/>';
    s+='<text x="10" y="136" class="lb" style="font-size:15px">a = '+cm(L)+' / '+cm(fl)+' = '+wmNum(a,3)+(a<1?' of a frame fits':' frames fit')+' on the medium</text>';
    host.querySelector('[data-o]').innerHTML=s+'</g></svg>';
    var tp=wmNum(L/2e8*1e6,3),tt=wmNum(b/R*1e6,3),e=100/(1+6.4*a);
    host.querySelector('[data-w]').innerHTML='<div><span>Propagation delay</span><b>'+L+'/(2 × 10⁸) = '+tp+' µs</b></div><div><span>Transmission delay</span><b>'+b+'/(10'+(R===1e7?'⁷':'⁸')+') = '+tt+' µs</b></div><div><span>a</span><b>'+tp+'/'+tt+' = '+wmNum(a,3)+'</b></div><div><span>Efficiency = 1 / (1 + 6.4 × a)</span><b>1/(1 + 6.4 × '+wmNum(a,3)+') = '+e.toFixed(1)+'%</b></div>';
    host.querySelector('.ef-bar i').style.width=e+'%';host.querySelector('.ef-bar').setAttribute('aria-label','Efficiency '+r.efficiency_percent.toFixed(1)+' percent');
    wmPress(host.querySelectorAll('[data-pe]'),function(p){return +p.dataset.pe===L&&b===512&&R===1e7})}
  ['L','b','R'].forEach(function(k){g(k).oninput=draw;g(k).onchange=draw});
  host.querySelectorAll('[data-pe]').forEach(function(p){p.onclick=function(){g('L').value=p.dataset.pe;g('b').value='512';g('R').value='10000000';draw()}});draw();
}

/* centerpiece: the slide's space-time figure (A left, B at distance d, time down), live, with a time scrubber */
function collisionSim(host){
  /* The professor's figure (Ch4 slide 19): A left, B at distance d, A's frame and B's frame as bands, time down.
     Complete on load at d = dmax = 5120 m (64 bytes at 10 Mbps, S = 2x10^8 m/s), where A's last bit leaves just as B's frame
     reaches A. One handle: drag B along the cable. "Play it" runs the timeline once. */
  if(!fkOK(host))return;var K=FIGK,TX=51.2,XA=200,PXM=260/8000,DMIN=1000,DMAX=7000,d=5120;
  var F=K.figure(host,{viewBox:'0 0 520 470',max:520,focus:true,title:'Space-time diagram: can A hear the collision?',
    desc:'A sends a 64-byte frame at 10 Mbps, which lasts 51.2 microseconds. B, at distance d, starts just before A\'s first bit arrives. B\'s frame needs 2d/S to come back to A. A hears the collision only if it is still sending then.',
    caption:'For proper collision detection, A\'s frame must last at least until B\'s frame reaches A: F<sub>min</sub>/R ≥ 2d<sub>max</sub>/S.',
    src:'Built on Ch4 slide 19, "Bus Topology &amp; Ethernet Frame Length": A\'s frame and B\'s frame, 64 bytes at 10 Mbps, S = 2×10<sup>8</sup> m/s. Drag B along the cable; drag on the time axis to move through time.'});
  function n1(v){return wmNum(v,1)}
  function cfg(){var pr=d/200,rt=2*pr,XB=XA+d*PXM,ok=TX>rt+0.05,eq=Math.abs(TX-rt)<=0.05,close=Math.abs(TX-rt)<9;
    var mk=[{t:pr,x:XB,kind:'x',role:'hit',lines:['B detects','at '+n1(pr)],side:'l',dy:22,bold:true}];
    if(eq)mk.push({t:TX,x:XA,ty:TX,kind:'ring',role:'ok',lines:['A stops just as','B\'s frame arrives,','at 51.2'],side:'l',dy:-20});
    else{mk.push({t:TX,x:XA,ty:TX,kind:'dot',role:'b',lines:['A stops','at 51.2'],side:'l',dy:close&&TX<rt?-14:close?18:-3});
      mk.push({t:rt,x:XA,ty:rt,kind:'ring',role:ok?'ok':'hit',lines:['B\'s frame','arrives at '+n1(rt)],side:'l',dy:close&&rt<TX?-14:close?18:-3})}
    return {X0:XA,X1:XB,Y0:116,K:3,tmax:100,tick:10,tp:pr,cableY:64,
      stations:[{name:'A',x:XA},{name:'B',x:XB}],topLabel:'d = '+d+' m, so 2d/S = '+n1(rt)+' µs',
      frames:[{x:XA,t0:0,t1:TX,role:'b',label:"A's frame",lt:12},{x:XB,t0:pr,t1:pr+TX,role:'a',label:"B's frame",lx:XA+12,lt:Math.min(96,rt+TX/2)}],
      marks:mk,
      notes:[{t:Math.max(TX,rt),x:70,ty:108,anchor:'start',lines:eq?['At d = 5120 m the round trip equals the frame time:','this d is dmax. Any farther and A would never know.']:ok?['A is still sending when B\'s frame arrives at '+n1(rt)+' µs,','so A hears the collision and will resend.']:['A stopped at 51.2 µs, before B\'s frame came back at '+n1(rt)+' µs.','A never learns its frame was lost.'],bold:[]}],
      holds:[pr,TX,rt].filter(function(v,i,a){return a.indexOf(v)===i}).sort(function(x,y){return x-y}),speed:16,
      extra:function(g,y){K.el('path',{d:'M70 '+y(0)+'V'+y(rt)+'M65 '+y(0)+'h10M65 '+y(rt)+'h10','class':'lead'},g);
        K.text(g,78,y(rt/2)+5,'2d/S','s b ko','start');
        K.text(g,XB+22,52,'drag B','n','start');
        K.el('rect',{x:XB-32,y:0,width:64,height:76,fill:'transparent','class':'grab','data-grip':'1',tabindex:0,role:'slider','aria-label':'Distance from A to B',
          'aria-valuemin':DMIN,'aria-valuemax':DMAX,'aria-valuenow':d,'aria-valuetext':d+' metres: '+(eq?'A stops just as the collision arrives':ok?'A hears the collision':'A never hears the collision'),style:'touch-action:none'},g)}}}
  var st=K.spaceTime(F,cfg()),drag=false;
  function setD(v,keep){d=Math.max(DMIN,Math.min(DMAX,Math.round(v/40)*40));if(Math.abs(d-5120)<60)d=5120;st.redraw(cfg());if(keep){var gp=F.svg.querySelector('[data-grip]');if(gp)gp.focus()}}
  F.svg.addEventListener('pointerdown',function(ev){if(!ev.target.closest||!ev.target.closest('[data-grip]'))return;drag=true;st.state.busy=true;try{F.svg.setPointerCapture(ev.pointerId)}catch(e){}ev.preventDefault()});
  F.svg.addEventListener('pointermove',function(ev){if(!drag)return;var p=K.pt(F.svg,ev);setD((p.x-XA)/PXM)});
  function up(){if(drag){drag=false;st.state.busy=false}}
  F.svg.addEventListener('pointerup',up);F.svg.addEventListener('pointercancel',up);
  F.svg.addEventListener('keydown',function(ev){if(!ev.target.getAttribute||!ev.target.getAttribute('data-grip'))return;
    if(ev.key==='ArrowRight'||ev.key==='ArrowLeft'){ev.preventDefault();ev.stopPropagation();setD(d+(ev.key==='ArrowRight'?200:-200),true)}
    else if(ev.key==='Escape'||ev.key==='Home'){ev.preventDefault();ev.stopPropagation();setD(5120,true)}});
}

/* same Fmin at three rates: how long the bus may be, drawn to scale as A --- dmax --- B */
function speedModel(host){
  var RS=[[1e7,'10 Mb/s','10⁷'],[1e8,'100 Mb/s','10⁸'],[1e9,'1 Gb/s','10⁹']],Sp=2e8;
  host.innerHTML='<p class="wl">The three buses are drawn to the same scale. Each step down the list is ten times faster, with the <b>same minimum frame</b>. Watch how far apart A and B are allowed to be.</p>'+
   '<div class="ctl" style="margin-top:0"><label class="lbl" for="spf">Minimum frame F<sub>min</sub>: <b data-v></b></label><input id="spf" type="range" min="64" max="512" step="64" value="64" style="flex:1;min-width:180px"></div><div class="dg" data-o style="margin-top:12px"></div><p class="note" data-n></p>'+
   '<p class="muted" style="font-size:14px;margin-top:10px">Not from the slides: Forouzan notes the real 10 Mbps limit is 2500 m, not 5120 m, to leave room for repeater and NIC delays. In a calculation, use the formula. Quote 2500 m only if asked for the standard\'s maximum length.</p>';
  var r=host.querySelector('input');
  function draw(){var F=+r.value,bits=F*8,dm=RS.map(function(x){return bits*Sp/(2*x[0])}),s='<svg data-mw="1" viewBox="0 0 480 250" role="img" aria-label="Maximum bus length at 10, 100 and 1000 Mbps"><g style="font-size:15px">';
    host.querySelector('[data-v]').textContent=F+' bytes = '+bits+' bits';
    RS.forEach(function(x,i){var y=4+i*84,w=424*dm[i]/dm[0],xb=28+w;
      s+='<text x="10" y="'+(y+16)+'"><tspan style="font-weight:800">R = '+x[1]+'</tspan></text><text x="470" y="'+(y+16)+'" text-anchor="end" style="font-size:14px;fill:var(--muted)">frame lasts F/R = '+wmNum(bits/x[0]*1e6,3)+' µs</text>';
      s+='<line x1="28" y1="'+(y+38)+'" x2="'+xb+'" y2="'+(y+38)+'" style="stroke:var(--accent);stroke-width:4"/><rect class="hl" x="10" y="'+(y+27)+'" width="18" height="22" rx="3"/><text x="19" y="'+(y+43)+'" text-anchor="middle" style="font-size:14px;font-weight:700">A</text><rect class="hl" x="'+xb+'" y="'+(y+27)+'" width="18" height="22" rx="3"/><text x="'+(xb+9)+'" y="'+(y+43)+'" text-anchor="middle" style="font-size:14px;font-weight:700">B</text>';
      s+='<text x="10" y="'+(y+68)+'" class="lb" style="font-size:15px">d<tspan dy="4" style="font-size:11px">max</tspan><tspan dy="-4"> = </tspan>'+bits+' × 2×10⁸ / (2 × '+x[2]+') = '+wmNum(dm[i],1)+' m</text>'});
    host.querySelector('[data-o]').innerHTML=s+'</g></svg>';
    host.querySelector('[data-n]').innerHTML='F<sub>min</sub> / R ≥ 2·d<sub>max</sub> / S, so d<sub>max</sub> = F<sub>min</sub> × S / (2R). Ten times the rate means the same '+bits+' bits last a tenth as long, so the round trip, and the cable, must be a tenth as long: <b>'+dm.map(function(v){return wmNum(v,1)+' m'}).join(', then ')+'</b>. That is the "reduced network size" on the Fast Ethernet slide.'}
  r.oninput=draw;draw();
}

/* collision domains (Ch4 slides 20 and 21): the professor's 12 computers on one bus; the bridge is the only control.
   Complete first: the slide's bridged case (6 | 6). Drag the bridge along the cable, or off it. */
function domainModel(host){
  if(!fkOK(host))return;var K=FIGK,E=K.el,T=K.text,N=12,BUS=222,X=function(i){return 40+40*i},GX=function(g){return 60+40*g},PARK={x:452,y:58};
  var F=K.figure(host,{viewBox:'0 0 520 280',max:560,title:'Twelve stations on a bus, split by a bridge into collision domains',
    caption:'Each side of the bridge is its own collision domain with its own 10 Mbps.',
    src:'Built on Ch4 slides 20 and 21 (Bridged Ethernet, Collision Domains), 12 stations as drawn there, 10 Mbps Ethernet. Drag the bridge along the cable, or pull it off.'});
  var svg=F.svg,gDom=E('g',{},svg),gBus=E('g',{},svg),gSta=E('g',{},svg);
  for(var i=0;i<N;i++){var x=X(i);K.pc(gSta,x,164,0.8);E('path',{d:'M'+x+' 188.6V'+BUS,'class':'ink','stroke-width':1.3},gSta);T(gSta,x,BUS+26,String(i+1),'s','middle')}
  var hint=T(svg,PARK.x-30,PARK.y+6,'drag the bridge onto the cable','n','end');
  var br=E('g',{tabindex:0,role:'slider','aria-label':'Bridge position','aria-valuemin':0,'aria-valuemax':11,'class':'grab',style:'touch-action:none'},svg);
  E('rect',{x:-34,y:-34,width:68,height:68,fill:'transparent'},br);K.bridge(br,0,0);
  var gap=5;
  function place(x,y){br.setAttribute('transform','translate('+x+' '+y+')')}
  function rate(n){return wmNum(10/n,2)+' Mbps'}
  function draw(g){gBus.innerHTML='';gDom.innerHTML='';
    if(g===null)E('path',{d:'M20 '+BUS+'H500','class':'ink','stroke-width':3},gBus);
    else{E('path',{d:'M20 '+BUS+'H'+(GX(g)-17),'class':'ink','stroke-width':3},gBus);E('path',{d:'M'+(GX(g)+17)+' '+BUS+'H500','class':'ink','stroke-width':3},gBus)}
    var groups=g===null?[[0,N-1]]:[[0,g],[g+1,N-1]];
    groups.forEach(function(r){var n=r[1]-r[0]+1,x0=X(r[0])-18,x1=X(r[1])+18,cx=(x0+x1)/2,wide=(x1-x0)>=150;
      E('rect',{x:x0,y:150,width:x1-x0,height:104,fill:'var(--fk-domain-fill)',stroke:'var(--fk-domain)','stroke-width':1.2,'stroke-dasharray':'5 4'},gDom);
      T(gDom,cx,120,wide?'Domain: '+n+' station'+(n>1?'s':''):n+(n>1?' stations':' station'),'b','middle').style.fill='var(--fk-domain)';
      T(gDom,cx,140,wide?rate(n)+' each':rate(n),'s','middle')});
    br.setAttribute('aria-valuenow',g===null?0:g+1);
    br.setAttribute('aria-valuetext',g===null?'Off the cable: one collision domain, 12 stations share 10 Mbps':'Between stations '+(g+1)+' and '+(g+2)+': two collision domains of '+(g+1)+' and '+(N-g-1)+' stations');
    hint.style.opacity=g===null?1:0}
  function set(g){gap=g;draw(g);if(g===null)place(PARK.x,PARK.y);else place(GX(g),BUS-3)}
  set(5);
  var drag=false;function nearest(p){return Math.max(0,Math.min(10,Math.round((p.x-60)/40)))}
  br.addEventListener('pointerdown',function(ev){drag=true;try{br.setPointerCapture(ev.pointerId)}catch(e){}ev.preventDefault()});
  br.addEventListener('pointermove',function(ev){if(!drag)return;var p=K.pt(svg,ev);if(p.y>170){var g=nearest(p);draw(g);place(GX(g),BUS-3)}else{draw(null);place(Math.max(30,Math.min(490,p.x)),Math.max(30,p.y))}});
  br.addEventListener('pointerup',function(ev){if(!drag)return;drag=false;var p=K.pt(svg,ev);set(p.y>170?nearest(p):null)});
  br.addEventListener('keydown',function(ev){var k=ev.key;
    if(k==='ArrowLeft'||k==='ArrowRight'){ev.preventDefault();ev.stopPropagation();set(gap===null?5:Math.max(0,Math.min(10,gap+(k==='ArrowRight'?1:-1))))}
    else if(k==='Delete'||k==='Backspace'||k==='Escape'){ev.preventDefault();ev.stopPropagation();set(null)}
    else if(k==='Enter'||k===' '){ev.preventDefault();set(gap===null?5:null)}});
}
