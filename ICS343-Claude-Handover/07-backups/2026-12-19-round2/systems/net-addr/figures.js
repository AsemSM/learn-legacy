/* net-addr figures: the address as bits, the worked byte table, the block as a bar that splits and merges.
   Defines NAF. HTML in the figure kit's frame, so labels keep their size on a phone. Keys for linked words are in README.md. */
var NAF=(function(){
'use strict';
var D=typeof document==='undefined'?null:document,E=NAE;
var CSS=[
'.net-addr-w{container-type:inline-size;font-family:var(--fk-f-label);color:var(--fk-ink);font-size:15px;line-height:1.4}',
'.net-addr-w .m{font-family:var(--fk-f-mono);font-variant-numeric:tabular-nums}',
'.net-addr-ctl{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;justify-content:center;margin:0 0 14px}',
'.net-addr-ctl .q{font-weight:600}',
'.fk .sm.net-addr-seg{display:inline-flex;flex-wrap:wrap;max-width:none;margin:0;gap:6px}',
'.fk .net-addr-seg.net-addr-seg>button{all:unset;box-sizing:border-box;min-height:44px;min-width:48px;padding:6px 12px;border:1px solid var(--fk-hair);border-radius:8px;font:600 15px/1.3 var(--fk-f-label);color:var(--fk-ink);text-align:center;cursor:pointer}',
'.fk .net-addr-seg.net-addr-seg>button:hover{border-color:var(--fk-ink2)}.fk .net-addr-seg.net-addr-seg>button:focus-visible{outline:2px solid var(--fk-a);outline-offset:2px}',
'.fk .net-addr-seg.net-addr-seg>button[aria-pressed=true]{border-color:var(--fk-a);background:var(--fk-a-fill);box-shadow:inset 0 0 0 1px var(--fk-a)}',
'.net-addr-rng{display:flex;align-items:center;gap:12px;flex:1 1 260px;max-width:420px}.net-addr-rng input{flex:1;min-width:140px;min-height:44px;accent-color:var(--fk-a)}.net-addr-rng output{font:700 18px var(--fk-f-mono);min-width:2.6em}',
/* 32 bits */
'.net-addr-bits{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px 10px}',
'@container (max-width:500px){.net-addr-bits{grid-template-columns:repeat(2,minmax(0,1fr))}}',
'.net-addr-byte{min-width:0;text-align:center}',
'.net-addr-cells{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));border:1px solid var(--fk-ink2);border-radius:3px;overflow:hidden}',
'.net-addr-c{font:500 15px/30px var(--fk-f-mono);text-align:center;border-left:1px solid var(--fk-hair);padding:0}.net-addr-c:first-child{border-left:0}',
'.net-addr-c.p{background:var(--fk-a-fill);color:var(--fk-a);font-weight:700}.net-addr-c.s{background:var(--fk-b-fill);color:var(--fk-b)}.net-addr-c.edge{border-left:3px solid var(--fk-ink)}',
'.fk .sm.net-addr-cells{grid-template-columns:repeat(8,minmax(0,1fr));gap:0;margin:0;max-width:none}.fk .net-addr-cells>button.net-addr-c.net-addr-c{all:unset;box-sizing:border-box;font:500 15px/44px var(--fk-f-mono);text-align:center;border-left:1px solid var(--fk-hair);cursor:pointer}.fk .net-addr-cells>button.net-addr-c.net-addr-c:first-child{border-left:0}.fk .net-addr-cells>button.net-addr-c.net-addr-c:hover{background:var(--fk-a-fill)}.fk .net-addr-cells>button.net-addr-c.net-addr-c:focus-visible{outline:2px solid var(--fk-a);outline-offset:-2px}.fk .net-addr-cells>button.net-addr-c.net-addr-c.on{background:var(--fk-a-fill);color:var(--fk-a);font-weight:700}',
'.net-addr-wt{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));font:13px/1.5 var(--fk-f-label);color:var(--fk-ink2);letter-spacing:-.03em}',
'.net-addr-dec{font:700 19px/1.5 var(--fk-f-mono)}.net-addr-hex{font:500 16px/1.4 var(--fk-f-mono);color:var(--fk-ink2)}',
'.net-addr-key{display:flex;flex-wrap:wrap;gap:4px 18px;justify-content:center;margin:0 0 10px;font-size:15px}.net-addr-key i{display:inline-block;width:14px;height:14px;border-radius:3px;margin-right:6px;vertical-align:-2px;border:1px solid}.net-addr-key .p i{background:var(--fk-a-fill);border-color:var(--fk-a)}.net-addr-key .s i{background:var(--fk-b-fill);border-color:var(--fk-b)}',
'.net-addr-out{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 14px;margin:16px auto 0;width:max-content;max-width:100%}.net-addr-out dt{color:var(--fk-ink2)}.net-addr-out dd{margin:0;font:600 16px/1.5 var(--fk-f-mono);overflow-wrap:anywhere}',
/* worked bytes */
'.net-addr-w table.net-addr-work{border-collapse:separate;border-spacing:0 8px;margin:0 auto;width:auto;max-width:100%}.net-addr-w .net-addr-work th{border:0;vertical-align:middle;background:none}.net-addr-w .net-addr-work td{border-bottom:0;vertical-align:middle}',
'.net-addr-work td,.net-addr-work th{padding:0 3px;text-align:center;font-weight:500;white-space:nowrap}',
'.net-addr-work th{text-align:left;font:600 14.5px/1.25 var(--fk-f-label);padding-right:10px;white-space:normal;max-width:118px}',
'.net-addr-work .by{display:inline-block;min-width:34px;padding:5px 4px;border-radius:4px;background:color-mix(in srgb,var(--fk-ink) 7%,transparent);font:600 15.5px/1.3 var(--fk-f-mono)}',
'.net-addr-work .net-addr-cells{display:inline-grid;grid-template-columns:repeat(8,20px);vertical-align:middle}.net-addr-work .net-addr-c{line-height:28px}',
'.net-addr-work .r{font:700 17px/1.3 var(--fk-f-mono);padding-left:8px;text-align:left}',
'.net-addr-w .net-addr-work tr.rule>*{border-top:1.5px solid var(--fk-ink2);padding-top:8px}',
'.net-addr-work tr.say td{font:400 14.5px/1.4 var(--fk-f-label);color:var(--fk-ink2);text-align:left;white-space:normal;padding:0 3px 4px}',
'@container (max-width:470px){.net-addr-work .net-addr-cells{grid-template-columns:repeat(8,15px)}.net-addr-work .net-addr-c{font-size:13.5px}.net-addr-work th{max-width:64px;font-size:13.5px;padding-right:4px}.net-addr-work .by{min-width:28px;padding:5px 1px;font-size:14px}.net-addr-work td{padding:0 1px}.net-addr-work .r{padding-left:4px;font-size:15px}}',
/* bars */
'.net-addr-row{margin:0 0 6px}.net-addr-cap{font-weight:600;font-size:14.5px;margin:0 0 4px;color:var(--fk-ink)}',
'.net-addr-track{position:relative;height:46px;border-radius:4px;background:repeating-linear-gradient(135deg,transparent 0 6px,color-mix(in srgb,var(--fk-ink2) 22%,transparent) 6px 7px);box-shadow:inset 0 0 0 1px var(--fk-hair)}',
'.net-addr-seg1{position:absolute;top:0;bottom:0;box-sizing:border-box;border:1.5px solid var(--fk-ink2);border-radius:3px;background:var(--fk-paper);display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;font:600 14.5px/1.2 var(--fk-f-label);white-space:nowrap;text-align:center;transition:left .25s,width .25s}',
'.net-addr-seg1 small{font:500 13.5px/1.2 var(--fk-f-mono)}',
'.net-addr-seg1.a{border-color:var(--fk-a);background:linear-gradient(var(--fk-a-fill),var(--fk-a-fill)),var(--fk-paper)}.net-addr-seg1.b{border-color:var(--fk-b);background:linear-gradient(var(--fk-b-fill),var(--fk-b-fill)),var(--fk-paper)}.net-addr-seg1.c{border-color:var(--fk-ok);background:linear-gradient(var(--fk-ok-fill),var(--fk-ok-fill)),var(--fk-paper)}.net-addr-seg1.d{border-color:var(--fk-domain);background:linear-gradient(var(--fk-domain-fill),var(--fk-domain-fill)),var(--fk-paper)}.net-addr-seg1.hit{border-color:var(--fk-hit);background:linear-gradient(var(--fk-hit-fill),var(--fk-hit-fill)),var(--fk-paper);border-style:dashed}.net-addr-seg1.free{border:1.5px dashed var(--fk-ink2);background:none;font-weight:500}',
'.net-addr-ticks{position:relative;height:20px;margin-top:2px}.net-addr-ticks.two{height:38px}.net-addr-ticks span{position:absolute;font:500 13.5px/1.3 var(--fk-f-mono);white-space:nowrap;padding-left:4px;border-left:1.5px solid var(--fk-ink2)}.net-addr-ticks span.lo{padding-top:18px}.net-addr-ticks span.r{transform:translateX(-100%);border-left:0;border-right:1.5px solid var(--fk-ink2);padding:0 4px 0 0}',
'.net-addr-tab{border-collapse:collapse;width:100%;margin:12px 0 0;font-size:15px}.net-addr-tab th{font:600 13.5px/1.3 var(--fk-f-label);color:var(--fk-ink2);text-align:left;padding:4px 8px 5px 0;border-bottom:1.5px solid var(--fk-ink2)}.net-addr-tab td{padding:6px 8px 6px 0;border-bottom:1px solid var(--fk-hair);vertical-align:baseline}.net-addr-tab td.m{font:500 14.5px/1.4 var(--fk-f-mono)}.net-addr-tab th:first-child,.net-addr-tab td:first-child{padding-left:8px}.net-addr-tab tr.no td{color:var(--fk-hit)}',
'.net-addr-tab i.sw{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:7px;vertical-align:-1px;border:1.5px solid var(--fk-ink2)}.net-addr-tab i.a{border-color:var(--fk-a);background:var(--fk-a-fill)}.net-addr-tab i.b{border-color:var(--fk-b);background:var(--fk-b-fill)}.net-addr-tab i.c{border-color:var(--fk-ok);background:var(--fk-ok-fill)}.net-addr-tab i.d{border-color:var(--fk-domain);background:var(--fk-domain-fill)}.net-addr-tab i.free{border-style:dashed}.net-addr-tab i.hit{border-color:var(--fk-hit);background:var(--fk-hit-fill)}',
'@container (max-width:470px){.net-addr-tab td,.net-addr-tab td.m{font-size:13.5px;padding-right:5px}.net-addr-tab td.x,.net-addr-tab th.x{display:none}}',
'.net-addr-say{margin:12px 0 0;font-size:15.5px;line-height:1.45}.net-addr-say b.no{color:var(--fk-hit)}.net-addr-say b.ok{color:var(--fk-ok)}',
'@media (prefers-reduced-motion:reduce){.net-addr-seg1{transition:none}}'
].join('\n');
function css(){if(!D||D.getElementById('net-addr-css'))return;var s=D.createElement('style');s.id='net-addr-css';s.textContent=CSS;D.head.appendChild(s)}
function hostOf(h){return typeof h==='string'?D.getElementById(h):h}
function frame(host,o){css();var h=hostOf(host),F=FIGK.figure(h,{html:'<div class="net-addr-w" role="group" aria-label="'+String(o.title||'Address figure').replace(/"/g,'')+'"></div>',caption:o.caption||'',max:o.max||620});F.w=F.fig.querySelector('.net-addr-w');return F}
function seg(label,items,on){return '<div class="net-addr-ctl">'+(label?'<span class="q">'+label+'</span>':'')+'<span class="sm net-addr-seg" role="group">'+items.map(function(t,i){return '<button type="button" data-i="'+i+'" aria-pressed="'+(i===on)+'">'+t+'</button>'}).join('')+'</span></div>'}
/* one control: buttons that redraw the body below them */
function choose(F,label,items,on,draw){var cur=on||0;if(!items||items.length<2){F.w.innerHTML='<div class="bd"></div>';F.w.firstChild.innerHTML=draw(cur);return}
  F.w.innerHTML=seg(label,items,cur)+'<div class="bd"></div>';var bd=F.w.querySelector('.bd');
  function show(){bd.innerHTML=draw(cur);[].forEach.call(F.w.querySelectorAll('.fk .net-addr-seg.net-addr-seg>button'),function(b,i){b.setAttribute('aria-pressed',String(i===cur))})}
  F.w.querySelector('.net-addr-seg').addEventListener('click',function(ev){var b=ev.target.closest('button');if(!b)return;cur=+b.getAttribute('data-i');show()});show()}
function cells(bits,from,n){return '<div class="net-addr-cells">'+bits.split('').map(function(c,i){var k=from+i;return '<span class="net-addr-c '+(n==null?'':k<n?'p':'s')+(k===n&&i>0?' edge':'')+'">'+c+'</span>'}).join('')+'</div>'}

/* ---------- 32 bits with a movable prefix boundary ----------
   bits(host,{ip,n,min,max32,control:false to freeze,show:false to drop the readout}) */
function bitsFig(host,o){var F=frame(host,{title:'An IPv4 address as 32 bits, split into prefix and suffix',caption:o.caption,max:o.max||640}),n=o.n,B=E.bits(o.ip),dec=o.ip.split('.');
  function body(){var b=E.block(o.ip,n),h='<div class="net-addr-key"><span class="p" data-ln="prefix"><i></i>prefix, '+n+' bits</span><span class="s" data-ln="suffix"><i></i>suffix, '+(32-n)+' bits</span></div><div class="net-addr-bits">';
    for(var k=0;k<4;k++)h+='<div class="net-addr-byte" data-ln="byte:'+(k+1)+'">'+cells(B.slice(8*k,8*k+8),8*k,n)+'<div class="net-addr-dec">'+dec[k]+'</div></div>';
    h+='</div>';if(o.show!==false)h+='<dl class="net-addr-out">'+(o.slash===false?'':'<dt>Written</dt><dd data-ln="cidr">'+o.ip+'/'+n+'</dd>')+'<dt>Block</dt><dd data-ln="range">'+b.first+' to '+b.last+'</dd><dt>Size</dt><dd data-ln="size">2<sup>'+(32-n)+'</sup> = '+E.comma(b.N)+(b.N===1?' address':' addresses')+'</dd></dl>';return h}
  if(o.control===false){F.w.innerHTML=body();return F}
  F.w.innerHTML='<div class="net-addr-ctl"><label class="net-addr-rng"><span class="q">Prefix length</span><input type="range" min="'+(o.min||8)+'" max="'+(o.max32||30)+'" value="'+n+'" aria-label="Prefix length"><output>/'+n+'</output></label></div><div class="bd"></div>';
  var inp=F.w.querySelector('input'),out=F.w.querySelector('output'),bd=F.w.querySelector('.bd');function show(){n=+inp.value;out.textContent='/'+n;bd.innerHTML=body()}inp.addEventListener('input',show);show();return F}

/* ---------- three notations; every bit can be flipped ---------- */
function notation(host,o){var F=frame(host,{title:'One address in binary, dotted decimal and hexadecimal',caption:o.caption,max:o.max||640}),B=E.bits(o.ip).split('');
  function body(){var h='<div class="net-addr-bits">';for(var k=0;k<4;k++){var by=B.slice(8*k,8*k+8),v=parseInt(by.join(''),2);
    h+='<div class="net-addr-byte" data-ln="byte:'+(k+1)+'"><div class="net-addr-wt" aria-hidden="true" data-ln="weights">'+[128,64,32,16,8,4,2,1].map(function(x){return '<span>'+x+'</span>'}).join('')+'</div><div class="sm net-addr-cells" data-ln="binary">'+by.map(function(c,i){return '<button type="button" class="net-addr-c'+(c==='1'?' on':'')+'" data-b="'+(8*k+i)+'" aria-label="bit worth '+Math.pow(2,7-i)+' of byte '+(k+1)+': '+c+'">'+c+'</button>'}).join('')+'</div><div class="net-addr-dec" data-ln="decimal">'+v+'</div><div class="net-addr-hex" data-ln="hex">'+('0'+v.toString(16).toUpperCase()).slice(-2)+'</div></div>'}
    var a=E.str(parseInt(B.join(''),2));return h+'</div><dl class="net-addr-out"><dt>Dotted decimal</dt><dd data-ln="decimal">'+a+'</dd><dt>Hexadecimal</dt><dd data-ln="hex">'+E.hex(a)+'</dd></dl>'}
  F.w.innerHTML=body();F.w.addEventListener('click',function(ev){var b=ev.target.closest('button[data-b]');if(!b)return;var i=+b.getAttribute('data-b');B[i]=B[i]==='1'?'0':'1';F.w.innerHTML=body();F.w.querySelector('[data-b="'+i+'"]').focus()});return F}

/* ---------- the worked byte table ----------
   work(host,{n:27, rows:[{label, ip, ln, rule, say}]}): the byte the prefix ends in is opened into bits */
function workHtml(o){css();var k=E.keyByte(o.n).byte;return '<table class="net-addr-work"><tbody>'+o.rows.map(function(r){if(r.say&&!r.ip)return '<tr class="say"'+(r.ln?' data-ln="'+r.ln+'"':'')+'><td colspan="7">'+r.say+'</td></tr>';
    var b=r.ip.split('.'),t='<tr'+(r.rule?' class="rule"':'')+(r.ln?' data-ln="'+r.ln+'"':'')+'><th scope="row">'+r.label+'</th>';
    for(var i=1;i<5;i++)t+=i===k?'<td>'+cells(E.bin8(b[i-1]),8*(k-1),o.n)+'</td>':'<td><span class="by">'+b[i-1]+'</span></td>';
    return t+'<td class="r">'+(r.hide?'':'= '+b[k-1])+'</td></tr>'}).join('')+'</tbody></table>'}
function work(host,o){var F=frame(host,{title:o.title||'First and last address worked in binary',caption:o.caption,max:o.max||600});F.w.innerHTML=workHtml(o);return F}

/* ---------- bars ----------
   rows: [{cap, parts:[{cidr|first,last, name, sub, tone:'a|b|c|d|free|hit', ln}], ticks:true|'all'}] over the range of cidr */
var TONE=['a','b','c','d'];
function short(a,ref){var x=a.split('.'),y=ref.split('.'),k=0;while(k<3&&x[k]===y[k])k++;return (k?'.':'')+x.slice(k).join('.')}
function barsHtml(o){css();var W=E.block(o.cidr),lo=W.num,N=W.N,h='';
  o.rows.forEach(function(r){var ticks=[],endN;h+='<div class="net-addr-row"'+(r.ln?' data-ln="'+r.ln+'"':'')+'>'+(r.cap?'<div class="net-addr-cap">'+r.cap+'</div>':'')+'<div class="net-addr-track">';
    r.parts.forEach(function(p){var f=p.cidr?E.block(p.cidr).num:E.ip(p.first),l=p.cidr?E.block(p.cidr).end:E.ip(p.last),x=(f-lo)/N*100,w=(l-f+1)/N*100;
      h+='<div class="net-addr-seg1 '+(p.tone||'')+'" style="left:'+x+'%;width:'+w+'%"'+(p.ln?' data-ln="'+p.ln+'"':'')+' title="'+E.str(f)+' to '+E.str(l)+'">'+(w>=(p.min||5)?'<span>'+(p.name||'')+'</span>'+(p.sub&&w>=9?'<small>'+p.sub+'</small>':''):'')+'</div>';
      if(r.ticks)ticks.push([x,E.str(f)]);endN=[x+w,E.str(l)]});
    h+='</div>';if(r.ticks){var two=false,prev=-99,t='';ticks.forEach(function(q,i){var lbl=short(q[1],W.first),need=lbl.length*2.1+2.5,low=q[0]<prev;if(low){two=true;t+='<span class="lo" style="left:'+q[0]+'%">'+lbl+'</span>'}else{var nx=ticks[i+1],back=nx&&nx[0]<q[0]+need-1.5&&q[0]-need>=prev;t+='<span'+(back?' class="r"':'')+' style="left:'+q[0]+'%">'+lbl+'</span>';prev=q[0]+need}});
      if(r.ticks==='all'&&endN[0]-prev>short(endN[1],W.first).length*2.1+1)t+='<span class="r" style="left:'+endN[0]+'%">'+short(endN[1],W.first)+'</span>';h+='<div class="net-addr-ticks'+(two?' two':'')+'">'+t+'</div>'}
    h+='</div>'});return h}
function bars(host,o){var F=frame(host,{title:o.title||'An address block drawn as a bar',caption:o.caption,max:o.max});choose(F,o.control,o.states?o.states.map(function(s){return s.label}):null,o.at||0,function(i){var s=o.states?o.states[i]:o;return barsHtml({cidr:s.cidr||o.cidr,rows:s.rows})+(s.after||'')});return F}

/* unequal subnets: the parent, its subblocks and the paper table.
   vlsm(host,{cidr,needs:[{name,need}],hosts,vary:{i,values,label}}) ; keys: whole, sub:<name>, free, r:<name>, r:free */
function vlsmHtml(o,needs){var V=E.vlsm(o.cidr,needs,{hosts:o.hosts}),B=V.block;
  var parts=V.rows.filter(function(r){return r.fits}).map(function(r,i){r.tone=TONE[i%4];return {cidr:r.cidr,name:r.name,sub:'/'+r.n,tone:r.tone,ln:'sub:'+r.name.replace(/\s/g,'')}});
  if(V.left)parts.push({first:V.left.first,last:V.left.last,name:'unused',sub:String(V.left.N),tone:'free',ln:'free',min:12});
  var h=barsHtml({cidr:o.cidr,rows:[{cap:B.cidr+': '+E.comma(B.N)+' addresses',parts:[{cidr:B.cidr,name:'n = '+B.n,ln:'whole'}]},{cap:'',parts:parts,ticks:'all'}]});
  h+='<table class="net-addr-tab"><thead><tr><th>Subnet</th><th>Needs</th><th>Gets</th><th>Prefix</th><th>First</th><th class="x">Last</th></tr></thead><tbody>'+V.rows.map(function(r){var k=r.name.replace(/\s/g,'');
    return '<tr data-ln="r:'+k+'"'+(r.fits?'':' class="no"')+'><td><i class="sw '+(r.fits?r.tone:'hit')+'"></i>'+r.name+'</td><td class="m" data-ln="need:'+k+'">'+r.need+(o.hosts?' + 2':'')+'</td><td class="m" data-ln="gets:'+k+'">'+r.N+'</td><td class="m" data-ln="pre:'+k+'">/'+r.n+'</td>'+(r.fits?'<td class="m" data-ln="fst:'+k+'">'+r.first+'</td><td class="m x" data-ln="lst:'+k+'">'+r.last+'</td>':'<td colspan="2">does not fit</td>')+'</tr>'}).join('')+
    (V.left?'<tr data-ln="r:free"><td><i class="sw free"></i>unused</td><td></td><td class="m">'+V.left.N+'</td><td></td><td class="m">'+V.left.first+'</td><td class="m x">'+V.left.last+'</td></tr>':'')+'</tbody></table>';
  if(o.say!==false)h+='<p class="net-addr-say" data-ln="total">'+(V.ok?'<b class="ok">Fits.</b> '+V.rows.map(function(r){return r.N}).join(' + ')+' = '+V.used+' of '+B.N+' addresses.':'<b class="no">Does not fit.</b> '+V.rows.map(function(r){return r.N}).join(' + ')+' = '+V.rounded+', more than '+B.N+'.')+'</p>';return h}
function vlsm(host,o){var F=frame(host,{title:'A block divided into unequal subnets',caption:o.caption,max:o.max||640}),v=o.vary;
  choose(F,v&&v.label,v&&v.values.map(String),v?v.values.indexOf(o.needs[v.i].need):0,function(i){var n=o.needs.map(function(x,j){return {name:x.name,need:v&&j===v.i?v.values[i]:x.need}});return vlsmHtml(o,n)});return F}

/* equal subnets: split(host,{cidr,counts:[2,4,8],at}) */
function splitFig(host,o){var F=frame(host,{title:'A block divided into equal subnets',caption:o.caption,max:o.max||640});
  choose(F,o.control||'Number of subnets',o.counts.map(String),o.at||0,function(i){var k=o.counts[i],S=E.split(o.cidr,k),B=E.block(o.cidr),parts=[];for(var j=0;j<k;j++)parts.push({cidr:S.sub(j).cidr,name:k<=8?String(j+1):'',sub:k<=4?'/'+S.n:'',tone:TONE[j%2],ln:'sub:'+(j+1)});
    return barsHtml({cidr:o.cidr,rows:[{cap:B.cidr+': '+E.comma(B.N)+' addresses',parts:[{cidr:B.cidr,name:'n = '+B.n,ln:'whole'}]},{cap:k+' subnets, /'+S.n+': '+E.comma(S.N)+' addresses each',parts:parts,ticks:k<=8?true:false}]})+
     '<div style="margin-top:14px">'+threeHtml(B.n,S.add)+'</div>'});return F}
function threeHtml(n,add){var t=32-n-add;function p(w,c,h,ln){return '<div class="net-addr-seg1 '+c+'" data-ln="'+ln+'" style="position:relative;flex:'+w+' 1 0;min-width:74px;height:46px;border-radius:0"><span>'+h+'</span></div>'}
  return '<div class="net-addr-cap">The 32 bits of an address</div><div style="display:flex">'+p(n,'a','network<br><small>'+n+' bits</small>','netid')+p(Math.max(add,3),'c','subnet<br><small>'+add+(add===1?' bit':' bits')+'</small>','subid')+p(t,'b','host<br><small>'+t+' bits</small>','hostid')+'</div>'}

/* merging: merge(host,{states:[{label,cidrs,span?,say?}],span:'160.70.14.0/24'}) */
function mergeHtml(span,cidrs){var A=E.aggregate(cidrs),h=barsHtml({cidr:span,rows:A.levels.map(function(l,i){return {cap:i===0?'The blocks':i===A.levels.length-1?(A.single?'One block':'As far as it goes'):'Merge the halves',ln:'lev:'+i,parts:l.map(function(c,j){return {cidr:c,name:'/'+c.split('/')[1],tone:i===A.levels.length-1&&A.single?'c':TONE[j%2],ln:'b:'+c}}),ticks:true}})});
  return h+'<p class="net-addr-say" data-ln="result">'+(A.single?'<b class="ok">One advertisement:</b> <span class="m">'+A.single+'</span>':'<b class="no">'+A.out.length+' advertisements:</b> <span class="m">'+A.out.join(', ')+'</span>')+'</p>'}
function merge(host,o){var F=frame(host,{title:'Address blocks merged into larger blocks',caption:o.caption,max:o.max});choose(F,o.control,o.states.map(function(s){return s.label}),o.at||0,function(i){var s=o.states[i];return mergeHtml(s.span||o.span,s.cidrs)+(s.say?'<p class="net-addr-say">'+s.say+'</p>':'')});return F}

/* alignment: slots of one size in a range and one block laid on them. align(host,{span,n,starts:[...],at}) */
function align(host,o){var F=frame(host,{title:'Where a block may start',caption:o.caption,max:o.max});
  choose(F,o.control||'First address',o.starts,o.at||0,function(i){var st=E.ip(o.starts[i]),N=E.size(o.n),W=E.block(o.span),ok=st%N===0,slots=[];for(var a=W.num;a<=W.end;a+=N)slots.push({first:E.str(a),last:E.str(a+N-1),name:'/'+o.n,tone:'',ln:'slot'});
    var m=Math.floor(st/N);
    return barsHtml({cidr:o.span,rows:[{cap:'Runs of '+E.comma(N)+' addresses that share their first '+o.n+' bits',parts:slots,ticks:true},{cap:'A block of '+E.comma(N)+' placed at '+o.starts[i],parts:[{first:E.str(st),last:E.str(st+N-1),name:ok?'/'+o.n:'no',tone:ok?'c':'hit',ln:'placed'}],ticks:'all'}]})+
     '<p class="net-addr-say" data-ln="verdict">'+(ok?'<b class="ok">Allowed.</b> Every address from '+E.str(st)+' to '+E.str(st+N-1)+' has the same first '+o.n+' bits.':'<b class="no">Not a block.</b> The first addresses belong to '+E.str(m*N)+'/'+o.n+' and the rest to '+E.str((m+1)*N)+'/'+o.n+'.')+'</p>'});return F}

/* any figure on a question: figure(host,{type:'bits'|'work'|'bars'|'vlsm'|'split'|'merge'|'align', ...}) */
var KIND={bits:bitsFig,notation:notation,work:work,bars:bars,vlsm:vlsm,split:splitFig,merge:merge,align:align};
function figure(host,o){if(!KIND[o.type])throw new Error('net-addr figure: unknown type '+o.type);return KIND[o.type](host,o)}
return {figure:figure,bitsFig:bitsFig,notation:notation,work:work,workHtml:workHtml,bars:bars,barsHtml:barsHtml,vlsmFig:vlsm,splitFig:splitFig,merge:merge,align:align}})();
