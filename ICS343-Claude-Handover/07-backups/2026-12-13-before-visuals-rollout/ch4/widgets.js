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
  var by=[0x47,0x20,0x1B,0x2E,0x08,0xEE],sel=0;
  host.innerHTML='<p class="wl">Tap a bit in the <b>Binary</b> row to flip it, then follow its line down. The bit written on the right always leaves first. Tap another byte in the table to open it.</p>'+
   '<div class="ctl" style="margin-top:0"><input class="in" value="47:20:1B:2E:08:EE" aria-label="Ethernet address" spellcheck="false" autocomplete="off" style="flex:1 1 210px;max-width:260px"><button data-pa="47:20:1B:2E:08:EE">47:20:…</button><button data-pa="4A:30:10:21:10:1A">4A:30:…</button></div>'+
   '<div data-t class="mw-t" style="margin-top:12px"></div><div data-z style="margin-top:16px"></div><p class="note" data-n></p>';
  var inp=host.querySelector('input'),T=host.querySelector('[data-t]'),Z=host.querySelector('[data-z]'),note=host.querySelector('[data-n]');
  function hx(v){return ('0'+v.toString(16).toUpperCase()).slice(-2)}function bn(v){return ('0000000'+v.toString(2)).slice(-8)}function rv(s){return s.split('').reverse().join('')}
  function draw(){var h='';
    [0,3].forEach(function(st){h+='<div class="mw-g"><span class="mw-l">Hexadecimal</span>';var j;
      for(j=st;j<st+3;j++)h+='<button class="mw-h'+(j===sel?' on':'')+'" data-b="'+j+'" aria-pressed="'+(j===sel)+'" aria-label="Open byte '+(j+1)+'">'+hx(by[j])+'</button>';
      h+='<span class="mw-l">Binary</span>';for(j=st;j<st+3;j++)h+='<span class="mw-c'+(j===sel?' on':'')+'">'+bn(by[j])+'</span>';
      h+='<span class="mw-l">Transmitted</span>';for(j=st;j<st+3;j++)h+='<span class="mw-c tx'+(j===sel?' on':'')+'">'+rv(bn(by[j]))+'</span>';h+='</div>'});
    T.innerHTML=h;
    var b=bn(by[sel]),t=rv(b),z='<span class="lbl">Byte '+(sel+1)+' = '+hx(by[sel])+'. Binary, as written</span><div class="mw-z" style="margin-top:6px"><div class="mw-bits">';
    b.split('').forEach(function(c,k){z+='<button data-k="'+k+'" class="'+(k===7?'lsb':'')+'" aria-label="Bit '+(k+1)+' is '+c+', tap to flip">'+c+'</button>'});
    z+='</div><svg class="mw-x" viewBox="0 0 80 40" preserveAspectRatio="none" aria-hidden="true">';
    for(var k=0;k<8;k++)z+='<line x1="'+(k*10+5)+'" y1="0" x2="'+((7-k)*10+5)+'" y2="40" vector-effect="non-scaling-stroke" style="stroke:'+(k===7?'var(--accent)':'var(--muted)')+';stroke-width:'+(k===7?2.6:1.2)+';opacity:'+(k===7?1:.7)+'"/>';
    z+='</svg><div class="mw-bits">';t.split('').forEach(function(c,k){z+='<span class="'+(k===0?'lsb':'')+'">'+c+'</span>'});
    z+='</div></div><span class="lbl" style="display:block;margin-top:6px">Transmitted. The bit on the left is sent first →</span>';Z.innerHTML=z;
    var m=LAN.mac(by.map(hx).join(':'));
    note.innerHTML='Byte '+(sel+1)+' is written <b class="mono">'+b.slice(0,4)+' '+b.slice(4)+'</b> and transmitted <b class="mono">'+t.slice(0,4)+' '+t.slice(4)+'</b>. Only the bits inside the byte turn around. The bytes still go out in order, byte 1 first.'+
      (sel===0?'<br>The first bit on the wire is the last bit of byte 1: <b>'+t[0]+'</b>. As a destination this address is <b>'+m.type+'</b> ('+m.reason+').':'');
    T.querySelectorAll('[data-b]').forEach(function(x){x.onclick=function(){sel=+x.dataset.b;draw()}});
    Z.querySelectorAll('[data-k]').forEach(function(x){x.onclick=function(){by[sel]^=(1<<(7-(+x.dataset.k)));inp.value=by.map(hx).join(':');draw()}})}
  function load(v){try{var m=LAN.mac(v);by=m.address.split(':').map(function(x){return parseInt(x,16)});inp.style.borderColor='';draw()}catch(e){inp.style.borderColor='var(--bad)'}}
  inp.oninput=function(){load(inp.value)};
  host.querySelectorAll('[data-pa]').forEach(function(b){b.onclick=function(){inp.value=b.dataset.pa;sel=0;load(inp.value)}});
  draw();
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
  var cid='cs'+(++WM_ID),now=1,raf=0,Sp=2e8;
  host.innerHTML='<p class="wl">Watch the <b>dot on A\'s line</b>: that is the moment B\'s frame gets back to A, 2d/S after A started. If the thick bar (A still sending) ends above the dot, A has stopped too early. Press Play to see it happen on the wire.</p>'+
  '<div class="ctl" style="margin-top:0"><label class="lbl" style="min-width:158px">Distance d: <b data-v="d"></b> m</label><input type="range" min="100" max="6000" step="100" value="2000" data-i="d" aria-label="Distance d in metres" style="flex:1;min-width:150px"></div>'+
  '<div class="ctl" style="margin-top:4px"><label class="lbl" style="min-width:158px">A\'s frame: <b data-v="f"></b> bytes</label><input type="range" min="16" max="128" step="4" value="64" data-i="f" aria-label="Frame size in bytes" style="flex:1;min-width:150px"></div>'+
  '<div class="ctl" style="margin-top:4px"><label class="lbl" style="min-width:158px">Rate R</label><select data-i="R" class="in" style="flex:none;max-width:150px" aria-label="Rate"><option value="1e7">10 Mbps</option><option value="1e8">100 Mbps</option><option value="1e9">1 Gbps</option></select></div>'+
  '<div class="ctl" style="margin-top:10px"><span class="lbl">Try</span><button data-p="2000,64,1e7">2 km, 64 B, 10 Mbps</button><button data-p="5600,64,1e7">5.6 km, too long</button><button data-p="2000,16,1e7">16 B, too short</button><button data-p="2000,64,1e8">2 km at 100 Mbps</button><button data-p="400,64,1e8">400 m at 100 Mbps</button></div>'+
  '<div class="dg" data-o style="margin-top:12px"></div><div class="ctl" style="margin-top:6px"><button data-play>▶ Play</button><input type="range" min="0" max="1000" value="1000" data-i="t" aria-label="Time" style="flex:1;min-width:160px"></div><p class="note" data-n></p>';
  var g=function(k){return host.querySelector('[data-i='+k+']')},pb=host.querySelector('[data-play]');
  if(!MOTION)pb.hidden=true;
  function draw(){var d=+g('d').value,f=+g('f').value,R=+g('R').value;host.querySelector('[data-v=d]').textContent=d;host.querySelector('[data-v=f]').textContent=f;
    var tx=f*8/R,pr=d/Sp,rt=2*pr,ok=tx>=rt,T=Math.max(tx,rt)*1.2,t=now*T,Y0=62,HH=206,yy=function(q){return Y0+q/T*HH},XA=100,XB=456,xm=function(m){return XA+(XB-XA)*Math.max(0,Math.min(d,m))/d},us=function(q){return wmNum(q*1e6,2)};
    var s='<svg data-mw="1" viewBox="0 0 480 296" role="img" aria-label="Space-time diagram of a collision between A and B"><g style="font-size:15px"><defs><clipPath id="'+cid+'"><rect x="'+XA+'" y="'+Y0+'" width="'+(XB-XA)+'" height="'+HH+'"/></clipPath></defs>';
    s+='<text x="'+XA+'" y="16" text-anchor="middle" style="font-weight:800">A</text><text x="'+XB+'" y="16" text-anchor="middle" style="font-weight:800">B</text><text x="'+((XA+XB)/2)+'" y="16" text-anchor="middle" class="lb" style="font-size:15px">d = '+d+' m</text>';
    s+='<path d="M'+(XA+12)+' 11 H'+((XA+XB)/2-52)+' M'+((XA+XB)/2+52)+' 11 H'+(XB-12)+'" class="ln"/>';
    s+='<line x1="'+XA+'" y1="40" x2="'+XB+'" y2="40" style="stroke:var(--muted);stroke-width:2"/><rect class="bx" x="'+(XA-7)+'" y="30" width="14" height="20" rx="2"/><rect class="bx" x="'+(XB-7)+'" y="30" width="14" height="20" rx="2"/>';
    var a0=(t-tx)*Sp,a1=t*Sp;if(t>0&&a0<d)s+='<rect x="'+xm(a0)+'" y="32" width="'+Math.max(0,xm(a1)-xm(a0))+'" height="7" style="fill:var(--amber)"/>';
    if(t>pr){var b1=d-(t-pr)*Sp,b0=d-Math.max(0,t-pr-tx)*Sp;if(b0>0)s+='<rect x="'+xm(b1)+'" y="41" width="'+Math.max(0,xm(b0)-xm(b1))+'" height="7" style="fill:var(--accent)"/>'}
    s+='<line class="ln" x1="'+XA+'" y1="'+Y0+'" x2="'+XA+'" y2="'+(Y0+HH)+'"/><line class="ln" x1="'+XB+'" y1="'+Y0+'" x2="'+XB+'" y2="'+(Y0+HH)+'"/><g clip-path="url(#'+cid+')">';
    s+='<polygon points="'+XA+','+yy(0)+' '+XB+','+yy(pr)+' '+XB+','+yy(pr+tx)+' '+XA+','+yy(tx)+'" style="fill:var(--amber-soft);stroke:var(--amber)"/>';
    s+='<polygon points="'+XB+','+yy(pr)+' '+XA+','+yy(rt)+' '+XA+','+yy(rt+tx)+' '+XB+','+yy(pr+tx)+'" style="fill:var(--accent-soft);stroke:var(--accent);opacity:.8"/></g>';
    var la=Math.min(Y0+HH-8,Math.max(Y0+16,yy(0.18*pr+tx/2)+5)),lb=Math.min(Y0+HH-30,Math.max(Y0+16,yy(pr+0.18*pr+tx/2)+5));if(Math.abs(la-lb)<18)la=lb-20;
    s+='<text x="'+(XA+64)+'" y="'+la+'" text-anchor="middle" style="font-size:14px;font-weight:700;paint-order:stroke;stroke:var(--card);stroke-width:3">A\'s frame</text><text x="'+(XB-64)+'" y="'+lb+'" text-anchor="middle" style="font-size:14px;font-weight:700;paint-order:stroke;stroke:var(--card);stroke-width:3">B\'s frame</text>';
    s+='<text x="4" y="'+(Y0+HH+4)+'" style="font-size:14px;fill:var(--muted)">time ↓</text>';
    s+='<path d="M84 '+yy(0)+' V'+yy(rt)+' M79 '+yy(0)+' H89 M79 '+yy(rt)+' H89" class="ln"/>';
    var y2=yy(rt/2)+5,y3=yy(tx)+5;if(Math.abs(y3-y2)<17)y3=y2+(y3>=y2?17:-17);
    s+='<text x="76" y="'+y2+'" text-anchor="end" class="lb" style="font-size:15px">2d/S</text><text x="76" y="'+y3+'" text-anchor="end" style="font-size:14px">A stops</text>';
    s+='<line x1="'+(XA-7)+'" y1="'+yy(0)+'" x2="'+(XA-7)+'" y2="'+yy(tx)+'" style="stroke:var(--amber);stroke-width:6;stroke-linecap:round"/>';
    s+='<circle cx="'+XA+'" cy="'+yy(rt)+'" r="7" style="fill:'+(ok?'var(--good)':'var(--bad)')+';stroke:var(--card);stroke-width:2"/>';
    var yn=yy(t);s+='<line x1="'+(XA-14)+'" y1="'+yn+'" x2="'+(XB+10)+'" y2="'+yn+'" style="stroke:var(--ink);stroke-width:1.5;stroke-dasharray:6 4"/><text x="'+(XB-6)+'" y="'+(yn<Y0+18?yn+16:yn-6)+'" text-anchor="end" style="font-size:14px;font-weight:700;paint-order:stroke;stroke:var(--card);stroke-width:3">now: '+us(t)+' µs</text>';
    s+='<text x="'+((XA+XB)/2)+'" y="290" text-anchor="middle" style="font-size:14px;fill:var(--muted)">A\'s frame in yellow · B\'s frame in steel</text>';
    host.querySelector('[data-o]').innerHTML=s+'</g></svg>';
    host.querySelector('[data-n]').innerHTML='A sends for F/R = <b>'+us(tx)+' µs</b>. B\'s frame is back at A after 2d/S = <b>'+us(rt)+' µs</b>. '+(ok?'A is still sending then, so it <b>hears the collision</b> and knows it must resend.':'A stopped '+us(rt-tx)+' µs earlier, so it <b>never hears the collision</b> and believes the frame arrived.')+
      ' With a '+f+'-byte frame at this rate, the cable can be at most d<sub>max</sub> = <b>'+wmNum(f*8*Sp/(2*R),1)+' m</b>.'+(f<64?' <span class="muted">Ethernet never allows a frame under 64 bytes, for exactly this reason.</span>':'')}
  function stop(){if(raf){cancelAnimationFrame(raf);raf=0}pb.textContent='▶ Play'}
  function play(){stop();now=0;var t0=null;pb.textContent='■ Stop';g('t').value=0;draw();raf=requestAnimationFrame(function step(ts){if(!host.isConnected){raf=0;return}if(t0===null)t0=ts;now=Math.min(1,(ts-t0)/5000);g('t').value=Math.round(now*1000);draw();if(now<1)raf=requestAnimationFrame(step);else stop()})}
  pb.onclick=function(){if(raf)stop();else play()};
  g('t').oninput=function(){stop();now=+g('t').value/1000;draw()};
  ['d','f','R'].forEach(function(k){g(k).oninput=function(){stop();now=1;g('t').value=1000;draw()};g(k).onchange=g(k).oninput});
  host.querySelectorAll('[data-p]').forEach(function(b){b.onclick=function(){var p=b.dataset.p.split(',');g('d').value=p[0];g('f').value=p[1];g('R').value=p[2];stop();now=1;g('t').value=1000;draw()}});draw();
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

/* collision domains, drawn like the slide: a. without bridging, b. with bridging, the 4-port bridge, and the switch */
function domainModel(host){
  function rng(a,b){var o=[];for(var k=a;k<b;k++)o.push(k);return o}
  var M={a:{n:'a. Without bridging',N:12,g:[rng(0,12)]},b:{n:'b. With bridging',N:12,g:[rng(0,6),rng(6,12)]},c:{n:'Bridge, 4 ports',N:12,g:[rng(0,3),rng(3,6),rng(6,9),rng(9,12)]},d:{n:'Switch',N:7,g:rng(0,7).map(function(k){return [k]})}},mode='a',send={1:1,8:1};
  host.innerHTML='<p class="wl">Stations 2 and 9 both start sending at the same moment. Switch between the layouts and watch the dashed <b>Domain</b> boxes: two senders inside one box collide. Tap station numbers to change who sends.</p>'+
   '<div class="ctl" style="margin-top:0">'+Object.keys(M).map(function(k){return '<button data-l="'+k+'">'+M[k].n+'</button>'}).join('')+'</div><div class="dg" data-o style="margin-top:12px"></div><span class="lbl" style="display:block;margin-top:10px">Sending right now</span><div class="dm-ch" data-c></div><p class="note" data-n></p>';
  function draw(){var c=M[mode],hit={},cnt=c.g.map(function(grp){var q=grp.filter(function(k){return send[k]});if(q.length>1)q.forEach(function(k){hit[k]=1});return q}),s='',H=110;
    function st(k,x,y,w,h){return '<g data-s="'+k+'" style="cursor:pointer"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" style="fill:'+(hit[k]?'var(--bad-soft)':send[k]?'var(--accent-soft)':'var(--card)')+';stroke:'+(hit[k]?'var(--bad)':send[k]?'var(--accent)':'var(--muted)')+';stroke-width:'+(send[k]?2.4:1.2)+'"/><text x="'+(x+w/2)+'" y="'+(y+h/2+5)+'" text-anchor="middle" style="font-weight:'+(send[k]?800:500)+'">'+(k+1)+'</text></g>'}
    function dom(gi,x,y,w,h,lx,ly){var bad=cnt[gi].length>1;return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" style="fill:'+(bad?'var(--bad-soft)':'var(--amber-soft)')+';stroke:'+(bad?'var(--bad)':'var(--amber)')+';stroke-dasharray:5 3"/><text x="'+(lx==null?x+2:lx)+'" y="'+(ly==null?y-6:ly)+'" style="font-size:14px;'+(bad?'fill:var(--bad);font-weight:800':'')+'">'+(bad?'Domain: collision':'Domain')+'</text>'}
    var bus='stroke:var(--ink);stroke-width:3;fill:none';
    if(mode==='a'||mode==='b'){var sx=function(j){return j<6?6+34*j:276+34*(j-6)};
      if(mode==='a')s+=dom(0,2,36,476,44)+'<path d="M14 96 H466" style="'+bus+'"/>';
      else s+=dom(0,2,36,208,44)+dom(1,270,36,208,44)+'<path d="M14 96 H212 V60 H218 M466 96 H268 V60 H262" style="'+bus+'"/><rect class="hl" x="218" y="46" width="44" height="28" rx="3"/><text x="240" y="65" text-anchor="middle" style="font-size:14px">Bridge</text>';
      for(var j=0;j<12;j++)s+='<line x1="'+(sx(j)+14)+'" y1="72" x2="'+(sx(j)+14)+'" y2="96" class="ln"/>'+st(j,sx(j),44,28,28)}
    if(mode==='c'){H=236;var P=[[14,44],[14,160],[326,44],[326,160]];
      s+='<path d="M20 92 H190 V116 H204 M20 208 H190 V134 H204 M460 92 H290 V116 H276 M460 208 H290 V134 H276" style="'+bus+'"/><rect class="hl" x="204" y="104" width="72" height="42" rx="3"/><text x="240" y="130" text-anchor="middle">Bridge</text>';
      P.forEach(function(p,gi){s+=dom(gi,p[0]-8,p[1]-8,156,46);for(var q=0;q<3;q++){var k=gi*3+q,x=p[0]+q*50;s+='<line x1="'+(x+20)+'" y1="'+(p[1]+30)+'" x2="'+(x+20)+'" y2="'+(p[1]+48)+'" class="ln"/>'+st(k,x,p[1],40,30)}})}
    if(mode==='d'){H=290;var Q=[[46,54],[434,54],[84,150],[396,150],[160,222],[320,222],[240,250]];
      Q.forEach(function(p){var mx=240+(p[0]-240)*0.3,my=58+(p[1]-58)*0.3;s+='<line x1="'+mx+'" y1="'+my+'" x2="'+p[0]+'" y2="'+p[1]+'" style="stroke:var(--amber-soft);stroke-width:46;stroke-linecap:round"/>'});
      Q.forEach(function(p,k){s+='<line x1="240" y1="58" x2="'+p[0]+'" y2="'+p[1]+'" style="'+bus+'"/>'+st(k,p[0]-18,p[1]-14,36,28)+'<text x="'+p[0]+'" y="'+(p[1]+32)+'" text-anchor="middle" style="font-size:14px">Domain</text>'});
      s+='<rect class="hl" x="196" y="36" width="88" height="44" rx="3"/><text x="240" y="64" text-anchor="middle">Switch</text>'}
    host.querySelector('[data-o]').innerHTML='<svg data-mw="1" viewBox="0 0 480 '+H+'" role="img" aria-label="'+c.n+', '+c.g.length+' collision domains"><g style="font-size:15px">'+s+'</g></svg>';
    host.querySelector('[data-c]').innerHTML=rng(0,c.N).map(function(k){return '<button data-s="'+k+'" aria-pressed="'+!!send[k]+'" aria-label="Station '+(k+1)+(send[k]?' is sending':' is quiet')+'">'+(k+1)+'</button>'}).join('');
    host.querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){var k=+b.dataset.s;if(send[k])delete send[k];else send[k]=1;draw()}});
    wmPress(host.querySelectorAll('[data-l]'),function(b){return b.dataset.l===mode});
    var nd=c.g.length,per=c.N/nd,lst=function(q){return q.map(function(k){return k+1}).join(q.length===2?' and ':', ')},out=[];
    cnt.forEach(function(q){if(q.length>1)out.push('Stations '+lst(q)+' share a domain and send together: <b>collision</b>. Both must back off and send again.');else if(q.length===1)out.push('Station '+(q[0]+1)+' is the only sender in its domain, so its frame gets through.')});
    host.querySelector('[data-n]').innerHTML='<b>'+nd+' collision domain'+(nd>1?'s':'')+'</b>. '+(per>1?per+' stations share each 10 Mbps segment.':'Every station has its own port, so it shares its segment with no other station.')+' '+(out.length?out.join(' '):'Nobody is sending. Tap two station numbers.')+
      (mode==='b'||mode==='c'?' <span class="muted">A frame meant for the other side waits inside the bridge for its turn there, so a collision never crosses the bridge.</span>':'')}
  host.querySelectorAll('[data-l]').forEach(function(b){b.onclick=function(){mode=b.dataset.l;Object.keys(send).forEach(function(k){if(+k>=M[mode].N)delete send[k]});draw()}});draw();
}
