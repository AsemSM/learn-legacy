/* ===================== LESSON WIDGETS ===================== */
var LAN={
  mac:function(a){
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

/* hop story */
function hopSvg(k){
  var links=[{x1:30,x2:230,fr:'L2 | L1'},{x1:230,x2:430,fr:'L5 | L4'},{x1:430,x2:630,fr:'L8 | L7'}];
  var h='<div class="dg" style="border:0;padding:0"><svg viewBox="0 0 660 170">';
  h+='<rect class="'+(k===0?'hl':'bx')+'" x="10" y="20" width="60" height="34" rx="6"/><text x="40" y="42" text-anchor="middle">Alice</text><text x="40" y="72" text-anchor="middle" style="font-size:14px">N1 L1</text>';
  h+='<circle class="'+(k<=1?'hl':'bx')+'" cx="230" cy="37" r="20"/><text x="230" y="42" text-anchor="middle">R1</text><text x="230" y="72" text-anchor="middle" style="font-size:14px">L2 · L4</text>';
  h+='<circle class="'+(k>=1?'hl':'bx')+'" cx="430" cy="37" r="20"/><text x="430" y="42" text-anchor="middle">R2</text><text x="430" y="72" text-anchor="middle" style="font-size:14px">L5 · L7</text>';
  h+='<rect class="'+(k===2?'hl':'bx')+'" x="590" y="20" width="60" height="34" rx="6"/><text x="620" y="42" text-anchor="middle">Bob</text><text x="620" y="72" text-anchor="middle" style="font-size:14px">N8 L8</text>';
  h+='<line class="ln" x1="70" y1="37" x2="210" y2="37"/><line class="ln" x1="250" y1="37" x2="410" y2="37"/><line class="ln" x1="450" y1="37" x2="590" y2="37"/>';
  var L=links[k],cx=(L.x1+L.x2)/2;
  h+='<line x1="'+(L.x1+40)+'" y1="37" x2="'+(L.x2-25)+'" y2="37" style="stroke:var(--accent);stroke-width:4"/>';
  h+='<rect class="hl" x="'+(cx-95)+'" y="100" width="76" height="34"/><text x="'+(cx-57)+'" y="122" text-anchor="middle" class="mono" style="font-size:13px">'+L.fr+'</text>';
  h+='<rect class="bx" x="'+(cx-19)+'" y="100" width="76" height="34"/><text x="'+(cx+19)+'" y="122" text-anchor="middle" class="mono" style="font-size:13px">N1 | N8</text>';
  h+='<rect class="bx" x="'+(cx+57)+'" y="100" width="44" height="34"/><text x="'+(cx+79)+'" y="122" text-anchor="middle" style="font-size:14px">Data</text>';
  h+='<text x="'+(cx-57)+'" y="152" text-anchor="middle" class="lb" style="font-size:13px">changes</text><text x="'+(cx+19)+'" y="152" text-anchor="middle" style="font-size:13px;fill:var(--muted)">never changes</text>';
  h+='<text x="'+cx+'" y="92" text-anchor="middle" style="font-size:14px;fill:var(--muted)">Link '+(k+1)+'</text></svg></div>';
  return h;
}
/* ARP */
function arpSvg(k){
  var st=[{n:'A',x:70,y:40,a:'N1 L1'},{n:'B',x:590,y:40,a:'N2 L2'},{n:'C',x:220,y:150,a:'N4 L4'},{n:'D',x:440,y:150,a:'N3 L3'}];
  var h='<div class="dg" style="border:0;padding:0"><svg viewBox="0 0 660 200"><rect class="bx" x="300" y="20" width="60" height="26"/><text x="330" y="38" text-anchor="middle" style="font-size:14px">switch</text>';
  st.forEach(function(s){h+='<line class="ln" x1="330" y1="46" x2="'+s.x+'" y2="'+s.y+'"/>'});
  st.forEach(function(s,j){var lit=(k===1)||(k===2&&j<2)||(k===0&&j===0);h+='<rect class="'+(lit?'hl':'bx')+'" x="'+(s.x-38)+'" y="'+(s.y-16)+'" width="76" height="32" rx="6"/><text x="'+s.x+'" y="'+(s.y-1)+'" text-anchor="middle">'+s.n+'</text><text x="'+s.x+'" y="'+(s.y+12)+'" text-anchor="middle" style="font-size:13px">'+s.a+'</text>'});
  if(k===0)h+='<text x="330" y="100" text-anchor="middle" style="font-size:13px;fill:var(--muted)">A knows IP N2, needs its link-layer address</text>';
  if(k===1)h+='<text x="330" y="100" text-anchor="middle" class="lb">Request (broadcast FF:FF:FF:FF:FF:FF): who has N2?</text>';
  if(k===2)h+='<text x="330" y="100" text-anchor="middle" class="lb">Reply (unicast to L1): N2 is at L2</text><text x="330" y="190" text-anchor="middle" style="font-size:14px;fill:var(--muted)">C and D drop the request</text>';
  return h+'</svg></div>';
}
/* frame builder */
function frameBuilder(host){
  host.innerHTML='<div class="ctl"><label class="lbl" for="fbd">Data from upper layer (bytes)</label><input id="fbd" class="in" type="number" min="0" max="2000" value="1000" style="max-width:120px"><input id="fbr" type="range" min="0" max="1600" value="1000" style="flex:1;min-width:140px" aria-label="Data bytes slider"></div><div data-o style="margin-top:12px"></div>';
  var n=host.querySelector('#fbd'),r=host.querySelector('#fbr'),o=host.querySelector('[data-o]');
  function draw(v){var f=LAN.frame({data_bytes:v});var dw=Math.min(300,40+Math.min(f.data_bytes,1500)/1500*260),pw=f.padding_bytes?Math.max(64,f.padding_bytes/46*80):0;
    var x=0,svg='<svg viewBox="0 0 640 70" style="min-width:300px">';
    function box(w,lbl,cls){svg+='<rect class="'+cls+'" x="'+x+'" y="8" width="'+w+'" height="40"/><text x="'+(x+w/2)+'" y="33" text-anchor="middle" style="font-size:14px">'+lbl+'</text>';x+=w}
    box(70,'Dest 6','bx');box(70,'Src 6','bx');box(50,'Type 2','bx');box(Math.max(dw-pw,84),'Data '+f.data_bytes,'hl');if(pw)box(pw,'Pad '+f.padding_bytes,'bx" style="fill:var(--amber-soft);stroke:var(--amber)');box(50,'CRC 4','bx');
    svg+='</svg>';
    o.innerHTML='<div class="dg">'+svg+'</div><p class="note" style="margin-top:10px">'+(f.valid?'Padding <b>'+f.padding_bytes+'</b> byte'+(f.padding_bytes===1?'':'s')+' · frame <b>'+f.frame_bytes+'</b> bytes = '+(f.frame_bytes*8)+' bits · on the wire with preamble and SFD: '+f.with_preamble_sfd+' bytes'+(f.padding_bytes?'<br><span class="muted">Data under 46, so it gets padded to the 64-byte minimum.</span>':f.frame_bytes===1518?'<br><span class="muted">Exactly the 1518-byte maximum.</span>':''):'<span class="no-t">Too big.</span> Ethernet carries at most 1500 bytes of data. The network layer has to send this in smaller pieces.')+'</p>'}
  function cl(v){v=Math.round(+v);return isNaN(v)||v<0?0:v>2000?2000:v}n.oninput=function(){var v=cl(n.value);r.value=v;draw(v)};n.onchange=function(){n.value=cl(n.value)};r.oninput=function(){n.value=r.value;draw(r.value)};draw(1000);
}
/* MAC converter */
function macConverter(host){
  host.innerHTML='<span class="lbl">Converter</span><div class="ctl" style="margin-top:6px"><input class="in" value="47:20:1B:2E:08:EE" aria-label="MAC address" spellcheck="false"></div><div data-o style="margin-top:10px"></div>';
  var i=host.querySelector('input'),o=host.querySelector('[data-o]');
  function draw(){try{var m=LAN.mac(i.value);o.innerHTML='<div class="tbl"><table><tr><th>Hex</th>'+m.address.split(':').map(function(x){return '<th>'+x+'</th>'}).join('')+'</tr><tr><td>Binary</td>'+m.binary.map(function(b){return '<td class="mono">'+b+'</td>'}).join('')+'</tr><tr><td>Sent →</td>'+m.transmitted.map(function(b){return '<td class="mono" style="color:var(--accent)">'+b+'</td>'}).join('')+'</tr></table></div><p class="note" style="margin-top:8px">As a destination this is <b>'+m.type+'</b>: '+m.reason+'.</p>'}catch(e){o.innerHTML='<p class="note muted">'+esc(e.message)+'</p>'}}
  i.oninput=draw;draw();
}
/* classify */
function castGame(host){
  var L=['4A:30:10:21:10:1A','47:20:1B:2E:08:EE','FF:FF:FF:FF:FF:FF','01:00:5E:00:00:01','8E:12:44:90:AB:01','3F:00:11:22:33:44'];
  host.innerHTML='<p class="body" style="margin-bottom:10px">Tag each destination address. Check yourself one row at a time.</p>'+L.map(function(a,k){return '<div class="box" style="margin-bottom:8px" data-k="'+k+'"><span class="mono" style="font-size:16px">'+a+'</span><div class="choice" style="margin:6px 0 0">'+['unicast','multicast','broadcast'].map(function(t){return '<button data-t="'+t+'">'+t+'</button>'}).join('')+'</div><span data-f style="font-size:14px"></span></div>'}).join('')+'<p class="note" data-sc>0 of '+L.length+' tagged</p>';
  var got=0,done=0;
  host.querySelectorAll('[data-k]').forEach(function(row){var m=LAN.mac(L[+row.dataset.k]);row.querySelectorAll('[data-t]').forEach(function(b){b.onclick=function(){
    row.querySelectorAll('[data-t]').forEach(function(c){c.disabled=true;if(c.dataset.t===m.type)c.classList.add('right');else if(c===b)c.classList.add('wrong')});
    var ok=b.dataset.t===m.type;done++;if(ok)got++;row.querySelector('[data-f]').innerHTML=(ok?'<span class="ok-t">Right.</span> ':'<span class="no-t">It\'s '+m.type+'.</span> ')+esc(m.reason.charAt(0).toUpperCase()+m.reason.slice(1))+'.';
    host.querySelector('[data-sc]').textContent=got+' of '+done+' right'+(done===L.length?(got===L.length?'. Clean sweep.':'. Rule: only the second hex digit matters, unless it\'s all F.'):'')}})});
}
/* Manchester */
function manchester(host){
  host.innerHTML='<div class="ctl"><label class="lbl" for="mb">Bits</label><input id="mb" class="in" value="10100111001" maxlength="16" spellcheck="false" inputmode="numeric"></div><p class="muted" style="font-size:13px;margin-top:6px">Up to 16 bits. Anything that isn\'t 0 or 1 is ignored.</p><div class="dg" data-o style="margin-top:12px"></div><p class="note" style="margin-top:10px">Dashed lines mark the middle of each bit. Plain Manchester flips on every dashed line. In differential, look at the start of each bit instead: a flip there means 0.</p>';
  var inp=host.querySelector('input'),o=host.querySelector('[data-o]');
  function draw(){var bits=inp.value.replace(/[^01]/g,'').slice(0,16);if(!bits){o.innerHTML='<p class="muted">Type some 0s and 1s.</p>';return}
    var n=bits.length,W=Math.max(30,Math.min(46,520/n)),X0=172,H=26,rows=[['Data (NRZ)'],['Manchester IEEE 802.3'],['Manchester G.E. Thomas'],['Differential Manchester']],gap=58;
    var svg='<svg viewBox="0 0 '+(X0+n*W+10)+' '+(rows.length*gap+30)+'">';
    for(var k=0;k<=n;k++){svg+='<line x1="'+(X0+k*W)+'" y1="10" x2="'+(X0+k*W)+'" y2="'+(rows.length*gap+6)+'" style="stroke:var(--line);stroke-width:1"/>';if(k<n){svg+='<line x1="'+(X0+k*W+W/2)+'" y1="10" x2="'+(X0+k*W+W/2)+'" y2="'+(rows.length*gap+6)+'" style="stroke:var(--line);stroke-dasharray:3 3"/><text x="'+(X0+k*W+W/2)+'" y="'+(rows.length*gap+24)+'" text-anchor="middle" class="mono" style="font-size:13px">'+bits[k]+'</text>'}}
    var lv=0;var seqs=[[],[],[],[]];
    bits.split('').forEach(function(b){var v=+b;seqs[0].push(v,v);seqs[1].push(v?0:1,v?1:0);seqs[2].push(v?1:0,v?0:1);if(!v)lv=1-lv;seqs[3].push(lv,1-lv);lv=1-lv});
    rows.forEach(function(r,ri){var top=14+ri*gap,y=function(l){return top+(l?0:H)};svg+='<text x="4" y="'+(top+H/2+5)+'" style="font-size:14px">'+r[0]+'</text>';
      var s=seqs[ri],d='M'+X0+' '+y(ri===3?0:s[0]);if(ri===3)d+=' L'+X0+' '+y(s[0]);
      for(var j=0;j<s.length;j++){var x=X0+j*W/2;if(j>0&&s[j]!==s[j-1])d+=' L'+x+' '+y(s[j]);d+=' L'+(x+W/2)+' '+y(s[j])}
      svg+='<path d="'+d+'" style="fill:none;stroke:'+(ri===0?'var(--muted)':'var(--accent)')+';stroke-width:2.2"/>'});
    o.innerHTML=svg+'</svg>'}
  inp.oninput=draw;draw();
}
/* efficiency */
function effCalc(host){
  host.innerHTML='<div class="grid2"><label class="box"><span class="k">Cable length: <span data-v="L"></span> m</span><input type="range" min="100" max="5000" step="100" value="2500" data-i="L"></label><label class="box"><span class="k">Frame size</span><select data-i="b" class="in" style="flex:none"><option value="512">512 bits (64 B, min)</option><option value="4096">4096 bits (512 B)</option><option value="12144">12144 bits (1518 B, max)</option></select></label></div><div class="ctl" style="margin-top:10px"><span class="lbl">Rate</span><select data-i="R" class="in" style="flex:none;max-width:160px"><option value="10000000">10 Mbps</option><option value="100000000">100 Mbps</option></select></div><pre class="code" data-o style="margin-top:12px"></pre><div data-bar style="height:14px;border-radius:7px;background:var(--track);overflow:hidden;margin-top:8px"><i style="display:block;height:100%;background:var(--accent);transition:width .2s"></i></div>';
  var g=function(k){return host.querySelector('[data-i='+k+']')};
  function draw(){var r=LAN.efficiency({length_m:g('L').value,frame_bits:g('b').value,rate_bps:g('R').value});host.querySelector('[data-v=L]').textContent=g('L').value;
    host.querySelector('[data-o]').textContent='propagation  = '+g('L').value+' / 2×10⁸  = '+r.propagation_us+' µs\ntransmission = '+g('b').value+' / '+(g('R').value/1e6)+'×10⁶ = '+r.transmission_us+' µs\na            = '+r.a.toFixed(4)+'\nefficiency   = 1 / (1 + 6.4a) = '+r.efficiency_percent.toFixed(1)+' %';
    host.querySelector('[data-bar] i').style.width=r.efficiency_percent+'%'}
  ['L','b','R'].forEach(function(k){g(k).oninput=draw});draw();
}
/* centerpiece: collision timing */
function collisionSim(host){
  host.innerHTML='<div class="grid3"><label class="box"><span class="k">Distance d: <span data-v="d"></span> m</span><input type="range" min="100" max="6000" step="100" value="2000" data-i="d"></label><label class="box"><span class="k">Frame: <span data-v="f"></span> bytes</span><input type="range" min="16" max="128" step="4" value="64" data-i="f"></label><label class="box"><span class="k">Rate</span><select data-i="R" class="in" style="flex:none"><option value="1e7">10 Mbps</option><option value="1e8">100 Mbps</option><option value="1e9">1 Gbps</option></select></label></div>'+
  '<div class="ctl" style="margin-top:10px"><span class="lbl">Presets</span><button data-p="2000,64,1e7">2 km, 64 B, 10M</button><button data-p="2000,64,1e8">2 km, 64 B, 100M</button><button data-p="5600,64,1e7">5.6 km, 64 B, 10M</button><button data-p="400,64,1e8">400 m, 64 B, 100M</button></div>'+
  '<div class="dg" data-o style="margin-top:12px"></div><div data-g style="margin-top:10px"></div>';
  var g=function(k){return host.querySelector('[data-i='+k+']')},guessed=false;
  function draw(){var d=+g('d').value,f=+g('f').value,R=+g('R').value,Sp=2e8;host.querySelector('[data-v=d]').textContent=d;host.querySelector('[data-v=f]').textContent=f;
    var tx=f*8/R,pr=d/Sp,rt=2*pr,ok=tx>=rt,T=Math.max(tx,rt)*1.15,Y0=30,HH=240,yy=function(t){return Y0+t/T*HH},XA=120,XB=540;
    var s='<svg viewBox="0 0 600 300"><text x="'+XA+'" y="18" text-anchor="middle">A</text><text x="'+XB+'" y="18" text-anchor="middle">B</text><line class="ln" x1="'+XA+'" y1="'+Y0+'" x2="'+XA+'" y2="'+(Y0+HH)+'"/><line class="ln" x1="'+XB+'" y1="'+Y0+'" x2="'+XB+'" y2="'+(Y0+HH)+'"/>';
    s+='<polygon points="'+XA+','+yy(0)+' '+XB+','+yy(pr)+' '+XB+','+yy(pr+tx)+' '+XA+','+yy(tx)+'" style="fill:var(--accent-soft);stroke:var(--accent);opacity:.85"/>';
    var bs=pr*0.999;s+='<polygon points="'+XB+','+yy(bs)+' '+XA+','+yy(bs+pr)+' '+XA+','+yy(Math.min(T,bs+pr+tx*0.25))+' '+XB+','+yy(Math.min(T,bs+tx*0.25))+'" style="fill:var(--amber-soft);stroke:var(--amber);opacity:.85"/>';
    s+='<line x1="'+(XA-14)+'" y1="'+yy(0)+'" x2="'+(XA-14)+'" y2="'+yy(tx)+'" style="stroke:var(--accent);stroke-width:7;stroke-linecap:round"/><text x="'+(XA-22)+'" y="'+yy(tx/2)+'" text-anchor="end" style="font-size:13px" class="lb">A sending</text>';
    if(guessed){var ydot=yy(rt)+4,ydone=yy(tx)+16;if(Math.abs(ydone-ydot)<20)ydone=ydot+(ydone>=ydot?20:-20);
    s+='<circle cx="'+XA+'" cy="'+yy(rt)+'" r="6" style="fill:'+(ok?'var(--good)':'var(--bad)')+'"/><text x="'+(XA+12)+'" y="'+ydot+'" style="font-size:14px">collision reaches A at 2d/S = '+(rt*1e6).toFixed(2)+' µs</text>';
    s+='<text x="'+(XA+12)+'" y="'+ydone+'" style="font-size:14px;fill:var(--muted)">A done at '+(tx*1e6).toFixed(2)+' µs</text>';}
    else s+='<text x="'+(XA+12)+'" y="'+(yy(tx/2))+'" style="font-size:14px;fill:var(--muted)">Make your call first. The timing appears after you guess.</text>';
    s+='<text x="300" y="292" text-anchor="middle" style="font-size:13px;fill:var(--muted)">time runs down · blue = A\'s frame, yellow = B\'s frame</text></svg>';
    host.querySelector('[data-o]').innerHTML=s;
    var gH=host.querySelector('[data-g]');
    if(!guessed){gH.innerHTML='<p class="body" style="font-size:16px">Does A detect this collision? Compare how long A sends with how long the collision takes to come back.</p><div class="choice"><button data-a="1">A detects it</button><button data-a="0">A misses it</button></div>';gH.querySelectorAll('[data-a]').forEach(function(b){b.onclick=function(){guessed=true;var right=(b.dataset.a==='1')===ok;draw();gH.insertAdjacentHTML('afterbegin','<p class="note">'+(right?'<span class="ok-t">You called it.</span> ':'<span class="no-t">Not this time.</span> ')+'</p>')}})}
    else gH.innerHTML='<p class="note">'+(ok?'<b>Detected.</b> A transmits for '+(tx*1e6).toFixed(2)+' µs, longer than the '+(rt*1e6).toFixed(2)+' µs round trip, so it is still on the wire when the collision arrives.':'<b>Missed.</b> A finished at '+(tx*1e6).toFixed(2)+' µs, before the collision got back at '+(rt*1e6).toFixed(2)+' µs. A thinks the frame made it.')+' At this rate a '+f+'-byte frame covers at most <b>d<sub>max</sub> = '+Math.round(f*8*Sp/(2*R))+' m</b>.</p><div class="ctl"><button data-n>New guess</button></div>';
    var nb=gH.querySelector('[data-n]');if(nb)nb.onclick=function(){guessed=false;draw()}}
  ['d','f','R'].forEach(function(k){g(k).oninput=function(){guessed=false;draw()}});
  host.querySelectorAll('[data-p]').forEach(function(b){b.onclick=function(){var p=b.dataset.p.split(',');g('d').value=p[0];g('f').value=p[1];g('R').value=p[2];guessed=false;draw()}});draw();
}
/* collision domains */
function domainCounter(host){
  var L={bus:{n:'No bridge',g:[12],ans:1},b2:{n:'One bridge',g:[6,6],ans:2},b4:{n:'Bigger bridge',g:[3,3,3,3],ans:4},sw:{n:'Switch',g:[1,1,1,1,1,1,1,1,1,1,1,1],ans:12}};
  host.innerHTML='<div class="ctl">'+Object.keys(L).map(function(k){return '<button data-l="'+k+'">'+L[k].n+'</button>'}).join('')+'</div><div class="dg" data-o style="margin-top:12px"></div><div data-q style="margin-top:10px"></div>';
  function draw(k){var c=L[k],x=10,s='';
    host.querySelectorAll('[data-l]').forEach(function(b){b.style.background=b.dataset.l===k?'var(--accent-soft)':''});
    c.g.forEach(function(m){var w=m*46+10;s+='<rect x="'+x+'" y="20" width="'+w+'" height="60" rx="8" style="fill:var(--amber-soft);stroke:var(--amber);stroke-dasharray:5 3"/>';for(var j=0;j<m;j++)s+='<rect class="bx" x="'+(x+8+j*46)+'" y="36" width="34" height="26" rx="4"/>';x+=w+(c.g.length>1?(k==='sw'?3:30):0)});
    var VW=Math.max(640,x);if(k!=='bus')s+='<text x="'+(VW/2)+'" y="102" text-anchor="middle" class="lb">'+(k==='sw'?'every station on its own switch port':'bridge between the segments')+'</text>';
    host.querySelector('[data-o]').innerHTML='<svg viewBox="0 0 '+VW+' 110">'+s+'</svg>';
    var q=host.querySelector('[data-q]');q.innerHTML='<p class="body" style="font-size:16px">How many collision domains?</p><div class="choice">'+[1,2,4,12].map(function(v){return '<button data-v="'+v+'">'+v+'</button>'}).join('')+'</div><p class="note" data-f></p>';
    q.querySelectorAll('[data-v]').forEach(function(b){b.onclick=function(){q.querySelectorAll('[data-v]').forEach(function(z){z.disabled=true;if(+z.dataset.v===c.ans)z.classList.add('right');else if(z===b)z.classList.add('wrong')});
      var per=12/c.ans;q.querySelector('[data-f]').innerHTML=(+b.dataset.v===c.ans?'<span class="ok-t">Right.</span> ':'<span class="no-t">It\'s '+c.ans+'.</span> ')+c.ans+' domain'+(c.ans>1?'s':'')+', '+per+(per>1?' stations sharing':' station on')+' each 10 Mbps segment'+(per===1?', so no one to collide with on the shared side.':'. Fewer stations per domain = fewer collisions and more bandwidth each.')}})}
  host.querySelectorAll('[data-l]').forEach(function(b){b.onclick=function(){draw(b.dataset.l)}});draw('bus');
}

