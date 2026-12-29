/* ICS 343 Chapter 7: models and hooks. Blocks, masks and plans come from systems/net-addr, delays from systems/net-time;
   what is drawn once lives here. Every figure opens complete on the professors' example. */
var ch7_NA=K.use('net-addr'),ch7_NT=K.use('net-time');
if(!document.getElementById('ch7-css')){var ch7_st=document.createElement('style');ch7_st.id='ch7-css';ch7_st.textContent=[
'.ch7-fk.ch7-fk svg text{font-size:15px}.ch7-fk.ch7-fk svg text.ch7-s{font-size:14px;fill:var(--fk-ink2)}.ch7-fk.ch7-fk svg text.ch7-b{font-weight:700}.ch7-fk.ch7-fk svg text.ch7-m{font-family:var(--fk-f-mono);font-size:14px}',
'@media (max-width:520px){.ch7-fk.ch7-fk svg text,.ch7-fk.ch7-fk svg text.ch7-s,.ch7-fk.ch7-fk svg text.ch7-m{font-size:17.6px}.ch7-fk.ch7-fk.ch7-fk svg .ch7-pk text{font-size:17.6px}.ch7-two .ch7-fk.ch7-fk svg text{font-size:18.2px}#ch7-delay1 svg text{font-size:17.6px!important}}',
'.ch7-tab th:first-child,.ch7-tab td:first-child,.ch7-paper td:first-child,#ch7-knob .net-time-tab td:first-child,#ch7-total .net-time-tab td:first-child,#ch7-total .net-time-tab th:first-child{padding-left:8px}',
'.ch7-fk.ch7-fk svg{max-width:var(--ch7-max,600px)}',
'.ch7-ln{stroke:var(--fk-ink2);stroke-width:1.6;fill:none}.ch7-ln.off{stroke-dasharray:4 4;opacity:.6}.ch7-ln.on{stroke:var(--fk-a);stroke-width:4}.ch7-ln.bad{stroke:var(--fk-hit);stroke-width:4;stroke-dasharray:7 5}',
'.ch7-bx{fill:var(--fk-paper);stroke:var(--fk-ink);stroke-width:1.5}.ch7-bx.a{fill:var(--fk-a-fill);stroke:var(--fk-a)}.ch7-bx.b{fill:var(--fk-b-fill);stroke:var(--fk-b)}.ch7-bx.c{fill:var(--fk-ok-fill);stroke:var(--fk-ok)}.ch7-bx.hit{fill:var(--fk-hit-fill);stroke:var(--fk-hit)}.ch7-bx.dim{stroke:var(--fk-hair)}.ch7-bx.none{fill:none;stroke:var(--fk-ink2);stroke-dasharray:4 3}',
'.ch7-pk rect{fill:var(--fk-paper);stroke:var(--fk-ink);stroke-width:1.5}.ch7-pk.a rect{fill:var(--fk-ink)}.ch7-fk.ch7-fk svg .ch7-pk text{font:700 14px var(--fk-f-mono)}.ch7-fk.ch7-fk svg .ch7-pk.a text{fill:var(--fk-paper)}.ch7-pk.dim{opacity:.22}',
'.ch7-say{font:400 15.5px/1.5 var(--fk-f-label);color:var(--fk-ink);margin:12px auto 0;max-width:520px}.ch7-say b{font-weight:700}',
'.ch7-tab{border-collapse:collapse;width:100%;margin:14px 0 0;font:400 15px/1.4 var(--fk-f-label);color:var(--fk-ink)}.ch7-tab th{font-weight:600;font-size:14px;color:var(--fk-ink2);text-align:left;padding:4px 10px 5px 0;border-bottom:1.5px solid var(--fk-ink2)}.ch7-tab td{padding:6px 10px 6px 0;border-bottom:1px solid var(--fk-hair);vertical-align:top}.ch7-tab td:first-child{font-weight:600}.ch7-tab td.m{font:500 14.5px/1.45 var(--fk-f-mono)}.ch7-tab tr.on td{background:var(--fk-a-fill)}',
'.ch7-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.ch7-two h5{font:700 15px/1.3 var(--fk-f-label);margin:0 0 2px;text-align:center;color:var(--fk-ink)}.ch7-two p{font:400 14.5px/1.4 var(--fk-f-label);margin:4px 0 0;text-align:center;color:var(--fk-ink)}',
'.ch7-pipes{display:flex;align-items:center;margin:18px 0 8px}.ch7-pipe{flex:1 1 0;border:1.5px solid var(--fk-ink2);background:linear-gradient(color-mix(in srgb,var(--fk-ink2) 22%,transparent),var(--fk-paper) 40%,color-mix(in srgb,var(--fk-ink2) 30%,transparent));display:flex;align-items:center;justify-content:center;transition:height .25s;font:600 15px var(--fk-f-label);color:var(--fk-ink)}.ch7-pipe.low{border-color:var(--fk-hit);border-width:2.5px}.ch7-jt{flex:none;width:34px;text-align:center;font:700 14px var(--fk-f-label);color:var(--fk-ink)}.ch7-cap3{display:flex}.ch7-cap3 span{flex:1 1 0;text-align:center;font:400 14px/1.35 var(--fk-f-label);color:var(--fk-ink2)}.ch7-cap3 i{flex:none;width:34px}.ch7-cap3 b{color:var(--fk-hit)}',
'.ch7-use{margin:0 0 12px}.ch7-use .h{display:flex;justify-content:space-between;gap:10px;font:600 15px/1.4 var(--fk-f-label);color:var(--fk-ink)}.ch7-use .h span:last-child{font-weight:500;color:var(--fk-ink2);text-align:right}.ch7-use .t{height:26px;border:1.5px solid var(--fk-ink2);border-radius:3px;background:repeating-linear-gradient(135deg,transparent 0 6px,color-mix(in srgb,var(--fk-ink2) 22%,transparent) 6px 7px)}.ch7-use .t i{display:block;box-sizing:border-box;height:100%;min-width:4px;background:linear-gradient(var(--fk-a-fill),var(--fk-a-fill)),var(--fk-paper);border-right:3px solid var(--fk-a)}.ch7-use.no .t i{background:linear-gradient(var(--fk-hit-fill),var(--fk-hit-fill)),var(--fk-paper);border-color:var(--fk-hit)}.ch7-use.no .t{border-color:var(--fk-hit)}.ch7-use.ok .t i{background:linear-gradient(var(--fk-ok-fill),var(--fk-ok-fill)),var(--fk-paper);border-color:var(--fk-ok)}',
'.ch7-paper{border-collapse:collapse;margin:0 auto 14px;font:400 15.5px/1.5 var(--fk-f-label);color:var(--fk-ink)}.ch7-paper td{padding:6px 12px 6px 0;border-bottom:1px solid var(--fk-hair)}.ch7-paper td:first-child{color:var(--fk-ink2)}.ch7-paper td:last-child{font:600 15.5px/1.5 var(--fk-f-mono)}',
'.ch7-ub{display:flex;margin:6px 0 4px}.ch7-ub div{border:1.5px solid var(--fk-ink2);padding:10px 4px;text-align:center;font:600 14.5px/1.35 var(--fk-f-label);color:var(--fk-ink);min-width:0}.ch7-ub div+div{border-left:0}.ch7-ub small{display:block;font:500 13.5px/1.4 var(--fk-f-mono)}.ch7-ub .e{flex:0 0 27%;background:var(--fk-b-fill)}.ch7-ub .i{flex:1 1 auto;background:var(--fk-a-fill)}',
'@media (prefers-reduced-motion:reduce){.ch7-pipe{transition:none}}'
].join('\n');document.head.appendChild(ch7_st)}

function ch7_h(id){return document.getElementById(id)}
function ch7_F(id,title,max){var h=ch7_h(id);if(!h)return null;return ch7_NT.frame(h,{title:title,max:max||600})}
function ch7_t(x,y,s,c,a){return '<text x="'+x+'" y="'+y+'" class="'+(c||'')+'" text-anchor="'+(a||'middle')+'">'+s+'</text>'}
function ch7_svg(w,h,desc,body,max){return '<div class="ch7-fk"'+(max?' style="--ch7-max:'+max+'px"':'')+'><svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+desc+'">'+body+'</svg></div>'}
function ch7_g(k,s,c){return '<g'+(k?' data-ln="'+k+'"':'')+(c?' class="'+c+'"':'')+'>'+s+'</g>'}
function ch7_rt(x,y,n,c,k){return ch7_g(k||('node:'+n),'<rect x="'+(x-20)+'" y="'+(y-15)+'" width="40" height="30" rx="15" class="ch7-bx '+(c||'')+'"/>'+ch7_t(x,y+5,n,'ch7-b'))}
function ch7_pc(x,y,n,k){return ch7_g(k,'<rect x="'+(x-19)+'" y="'+(y-14)+'" width="38" height="25" rx="2" class="ch7-bx"/><path d="M'+(x-25)+' '+(y+16)+'h50" class="ch7-ln" style="stroke:var(--fk-ink)"/>'+(n?ch7_t(x,y+34,n,'ch7-b'):''))}
function ch7_pkt(x,y,n,c){return ch7_g('pk:'+n,'<rect x="'+(x-10)+'" y="'+(y-10)+'" width="20" height="20" rx="2"/>'+ch7_t(x,y+5,n),'ch7-pk '+(n%2?'':'a ')+(c||''))}

/* ---------- 1 Moving a packet ---------- */
var ch7_ROLE={Alice:['puts Alice\'s data in a packet, with her address and Bob\'s in the header.','adds the header'],R2:0,R4:0,R5:0,R7:0,Bob:['removes the header and hands Alice\'s data, unchanged, to the transport layer.','removes the header']};
function ch7_path(){var F=ch7_F('ch7-path','A packet from Alice to Bob through four routers',620);if(!F)return;var N=['Alice','R2','R4','R5','R7','Bob'],L=['Application','Transport','Network','Data link','Physical'];
  ch7_NT.choose(F,'',N,2,function(c){var s='',x=function(i){return 112+i*64};
    L.forEach(function(l,r){s+=ch7_t(84,66+r*36,l,r===2?'ch7-b':'ch7-s','end')});
    s+=ch7_g('net','<path class="ch7-ln on" d="M'+x(0)+' 24V133M'+x(0)+' 133H'+x(5)+'M'+x(5)+' 133V24"/>');
    N.forEach(function(n,i){var host=i===0||i===5,b='';L.forEach(function(l,r){if(!host&&r<2)return;b+='<rect x="'+(x(i)-24)+'" y="'+(46+r*36)+'" width="48" height="28" rx="3" class="ch7-bx '+(r===2?'a':'dim')+'"'+(r===2&&i===c?' style="stroke-width:3.5"':'')+'/>'});
      if(i===c)b+='<rect x="'+(x(i)-30)+'" y="'+(host?38:110)+'" width="60" height="'+(host?188:116)+'" rx="6" class="ch7-bx none"/>';
      s+=ch7_g('m:'+n,b+ch7_t(x(i),248,n,i===c?'ch7-b':''))});
    s+=ch7_t(x(0),18,'data','ch7-s')+ch7_t(x(5),18,'data','ch7-s');
    var role=ch7_ROLE[N[c]]?'<b>'+N[c]+'\'s network layer</b> '+ch7_ROLE[N[c]][0]:'<b>'+N[c]+'</b> receives the packet, reads Bob\'s address, chooses '+(c===4?'Bob\'s network':N[c+1])+' as the next stop, and sends the packet on. It needs no transport or application layer for that.';
    return ch7_svg(460,258,'Six machines in a row. Alice and Bob have five layers, the routers three. The packet passes through the network layer of every machine.',s,620)+'<p class="ch7-say">'+role+'</p>'})}

function ch7_wrong(){var F=ch7_F('ch7-wrong','Where three problems happen on the way',600);if(!F)return;var s='<path class="ch7-ln" d="M40 70H420"/>';
  s+=ch7_pc(40,66,'Alice')+[[130,'R2'],[205,'R4'],[280,'R5'],[350,'R7']].map(function(r){return ch7_rt(r[0],70,r[1])}).join('')+ch7_pc(425,66,'Bob');
  s+=ch7_g('w:err','<circle cx="85" cy="70" r="11" class="ch7-bx hit"/>'+ch7_t(85,75,'1','ch7-b')+ch7_t(85,38,'a bit changes','ch7-s'));
  s+=ch7_g('w:cong','<rect x="178" y="44" width="130" height="52" rx="8" class="ch7-bx hit" style="fill-opacity:.35;stroke-dasharray:5 4"/>'+ch7_t(243,30,'3 &ensp;too many packets','ch7-s'));
  s+=ch7_g('w:flow','<circle cx="425" cy="36" r="11" class="ch7-bx hit"/>'+ch7_t(425,41,'2','ch7-b')+ch7_t(425,18,'too slow','ch7-s'));
  F.w.innerHTML=ch7_svg(470,120,'Alice and Bob joined by four routers. A bit changes on a link, Bob is too slow, and an area of routers is crowded.',s,620)+
   '<table class="ch7-tab"><thead><tr><th>Goes wrong</th><th>Name of the cure</th><th>On the Internet</th></tr></thead><tbody><tr data-ln="w:err"><td>1 &ensp;A bit of the data changes</td><td>Error control</td><td>The layers above check the data</td></tr><tr data-ln="w:flow"><td>2 &ensp;The receiver is too slow</td><td>Flow control</td><td>The layers above; the receiver tells the sender</td></tr><tr data-ln="w:cong"><td>3 &ensp;An area is too crowded</td><td>Congestion control</td><td>Mostly the layers above: senders send less</td></tr></tbody></table>'}

var ch7_P={S:[34,90],R1:[112,50],R2:[300,50],R4:[206,110],R3:[112,170],R5:[300,170],D:[386,130]};
function ch7_seg(a,b,c,P){P=P||ch7_P;return '<path class="ch7-ln '+(c||'')+'" d="M'+P[a][0]+' '+P[a][1]+'L'+P[b][0]+' '+P[b][1]+'"/>'}
function ch7_on(a,b,f,n,c,P){P=P||ch7_P;return ch7_pkt(P[a][0]+(P[b][0]-P[a][0])*f,P[a][1]+(P[b][1]-P[a][1])*f,n,c)}
function ch7_dg(){var F=ch7_F('ch7-dg','Four datagrams taking different routes',600);if(!F)return;
  var R={1:['S','R1','R4','R5'],2:['S','R1','R2','R5'],3:['S','R1','R3','R4','R5'],4:['S','R1','R3','R5']},E=['R1-R2','R1-R3','R1-R4','R2-R4','R2-R5','R3-R4','R3-R5','R4-R5'];
  ch7_NT.choose(F,'Packet',['All','1','2','3','4'],0,function(c){var s=ch7_seg('S','R1')+'<path class="ch7-ln" d="M300 170H430"/>',on={};
    if(c){var r=R[c];for(var i=1;i<r.length-1;i++)on[r[i]+'-'+r[i+1]]=1}
    s+=E.map(function(e){var p=e.split('-');return ch7_seg(p[0],p[1],on[e]?'on':'')}).join('');
    s+=ch7_pc(34,86,'')+ch7_t(34,128,'Sender','ch7-b')+ch7_pc(440,166,'')+ch7_t(436,208,'Receiver','ch7-b');
    ['R1','R2','R3','R4','R5'].forEach(function(n){s+=ch7_rt(ch7_P[n][0],ch7_P[n][1],n)});
    function d(n){return c&&c!==n?'dim':''}
    s+=ch7_on('R1','R4',.5,1,d(1))+ch7_on('R1','R2',.5,2,d(2))+ch7_on('R2','R5',.5,2,d(2))+ch7_on('R1','R3',.36,3,d(3))+ch7_on('R1','R3',.62,4,d(4))+ch7_on('R3','R4',.5,3,d(3))+ch7_on('R3','R5',.5,4,d(4))+ch7_on('R4','R5',.36,1,d(1))+ch7_on('R4','R5',.66,3,d(3));
    s+=ch7_g('arr',[1,3,4,2].map(function(n,i){return ch7_pkt(334+i*23,170,n,d(n))}).join('')+ch7_t(368,148,'out of order','ch7-s'));
    return ch7_svg(470,216,'Packet 1 goes R1, R4, R5. Packet 2 goes R1, R2, R5. Packet 3 goes R1, R3, R4, R5. Packet 4 goes R1, R3, R5. They arrive in the order 2, 4, 3, 1.',s,620)+
      '<p class="ch7-say" style="text-align:center">'+(c?'Packet '+c+': '+R[c].slice(1).join(' → '):'Sent 1, 2, 3, 4. Received 2, 4, 3, 1.')+'</p>'})}

var ch7_Q={S:[34,50],R1:[120,50],R2:[300,50],R5:[210,110],R3:[120,170],R4:[300,170],D:[440,170]};
function ch7_vcNet(o){var s='';['R1-R2','R2-R4','R1-R5','R2-R5','R3-R5','R4-R5'].forEach(function(e){var p=e.split('-');s+=ch7_seg(p[0],p[1],'off',ch7_Q)});
  s+=ch7_g('vc',['S-R1','R1-R3','R3-R4','R4-D'].map(function(e){var p=e.split('-');return ch7_seg(p[0],p[1],o.path,ch7_Q)}).join(''));
  s+=ch7_pc(34,46,'')+ch7_t(34,88,'Sender','ch7-b')+ch7_pc(440,166,'')+ch7_t(436,208,'Receiver','ch7-b');['R1','R2','R3','R4','R5'].forEach(function(n){s+=ch7_rt(ch7_Q[n][0],ch7_Q[n][1],n,n==='R2'||n==='R5'?'dim':'')});return s}
function ch7_vc(){var F=ch7_F('ch7-vc','Four packets on one virtual circuit',600);if(!F)return;
  ch7_NT.choose(F,'Phase',['1 Setup','2 Data transfer','3 Teardown'],1,function(c){var s=ch7_vcNet({path:c===1?'on':c===0?'on':'off'});
    if(c<2)s+=ch7_g('lab','<rect x="4" y="150" width="84" height="40" rx="4" class="ch7-bx b"/>'+ch7_t(46,167,'label 7','ch7-s')+ch7_t(46,184,'to R4','ch7-s')+'<path class="ch7-ln" d="M88 170H100"/>');
    if(c===1)s+=[4,3,2,1].map(function(n,i){return ch7_pkt(120,78+i*21,n)}).join('')+[4,3,2,1].map(function(n,i){return ch7_pkt(168+i*24,170,n)}).join('')+[4,3,2,1].map(function(n,i){return ch7_pkt(340+i*22,170,n)}).join('');
    return ch7_svg(470,216,'The circuit runs from R1 to R3 to R4. Routers R2 and R5 are not used.',s,620)+'<p class="ch7-say" style="text-align:center">'+['A request travels to the receiver and an answer comes back. Each router on the path writes one line: what to do with label 7.','Every packet carries label 7. All four take the same path and arrive as 1, 2, 3, 4.','A last message tells the routers to erase their line for label 7.'][c]+'</p>'})}

function ch7_two(){var F=ch7_F('ch7-two','Router R3 fails in both networks',640);if(!F)return;var Q={S:[16,36],R1:[60,36],R2:[170,36],R5:[115,88],R3:[60,140],R4:[170,140],D:[214,140]};
  function net(kind,bad){var s='';[['R1','R2'],['R2','R4'],['R1','R5'],['R5','R4'],['R2','R5'],['R3','R5'],['R1','R3'],['R3','R4']].forEach(function(e){var c='',old=(e[0]==='R1'&&e[1]==='R3')||(e[0]==='R3'&&e[1]==='R4'),nw=(e[0]==='R1'&&e[1]==='R5')||(e[0]==='R5'&&e[1]==='R4');
      if(old)c=bad?(kind==='vc'?'bad':'off'):'on';if(nw&&bad&&kind==='dg')c='on';s+=ch7_seg(e[0],e[1],c,Q)});
    s+=ch7_seg('S','R1','on',Q)+ch7_seg('R4','D',bad&&kind==='vc'?'':'on',Q);['R1','R2','R4','R5'].forEach(function(n){s+=ch7_rt(Q[n][0],Q[n][1],n,'','')});
    s+=ch7_g('failed',ch7_rt(60,140,bad?'':'R3',bad?'hit':'','failed')+(bad?'<path d="M42 122L78 158M78 122L42 158" stroke="var(--fk-hit)" stroke-width="2.5" opacity=".55"/>'+ch7_t(60,145,'R3','ch7-b ko'):''));return ch7_svg(230,166,kind==='vc'?'Virtual circuit through R3':'Datagrams from R1 to R4',s,260)}
  ch7_NT.choose(F,'Router R3',['works','has failed'],1,function(c){return '<div class="ch7-two"><div data-ln="side:dg"><h5>Datagram</h5>'+net('dg',c)+'<p>'+(c?'The next packet goes through R5.':'This packet goes through R3.')+'</p></div><div data-ln="side:vc"><h5>Virtual circuit</h5>'+net('vc',c)+'<p>'+(c?'The path is broken. Set up again.':'Every packet goes through R3.')+'</p></div></div>'+
    '<table class="ch7-tab"><thead><tr><th></th><th>Datagram</th><th>Virtual circuit</th></tr></thead><tbody>'+[['Service','Connectionless','Connection-oriented'],['Setup first','Not required','Required'],['Route','May differ for each packet','Same for all packets'],['Order','May change','Usually kept'],['A failure','Packets use another route','Circuit may be set up again'],['Suits','Separate web packets','A live video call']].map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>'}).join('')+'</tbody></table>'})}

/* ---------- 2 Delay, rate and loss ---------- */
function ch7_delay1(){var h=ch7_h('ch7-delay1');if(!h)return;ch7_NT.delayFig(h,{base:{L:10000,R:1e8,d:40000},control:'Cable',states:[{label:'40 km'},{label:'20 km',d:20000},{label:'2 km',d:2000}],names:['Sender','Receiver'],moments:true,tmax:315,height:380,w:470,padL:112,padR:112})}
function ch7_knob(){var h=ch7_h('ch7-knob');if(!h)return;ch7_NT.delayFig(h,{base:{L:10000,R:1e8,d:2000},states:[{label:'As given'},{label:'10 × the rate',R:1e9},{label:'5,000 m cable',d:5000},{label:'Double the packet',L:20000}],names:['Sender','Receiver'],table:'work',tmax:216,height:310,w:470,padL:112,padR:112})}
function ch7_total(){var h=ch7_h('ch7-total');if(!h)return;ch7_NT.delayFig(h,{base:{L:10000,R:1e8,d:40000,proc:20,queue:50,n:2},control:'Routers',states:[{label:'1',n:1},{label:'2'},{label:'3',n:3}],at:1,table:'sum',height:330,w:470,padL:46,padR:46})}
function ch7_router(){var F=ch7_F('ch7-router','Queues and the processor inside a router',600);if(!F)return;
  ch7_NT.choose(F,'Traffic',['Light','Busy'],1,function(c){var s='',q=function(x,n,k,own){var r='';for(var i=0;i<4;i++)r+='<rect x="'+(x+i*22)+'" y="78" width="20" height="34" class="ch7-bx '+(i>=4-n?(i===own?'a':'b'):'dim')+'"/>';return ch7_g(k,r)};
    s+='<rect x="66" y="22" width="338" height="130" rx="12" class="ch7-bx none"/>'+ch7_t(235,42,'Router','ch7-b')+'<path class="ch7-ln" d="M4 95H78M166 95H196M276 95H300M388 95H466"/>';
    s+=q(78,c?3:1,'inq',c?1:3)+q(300,c?2:0,'outq',-1);s+=ch7_g('cpu','<rect x="196" y="72" width="80" height="46" rx="5" class="ch7-bx c"/>'+ch7_t(236,100,'processor','ch7-s'));
    s+=ch7_t(122,134,'input queue','ch7-s')+ch7_t(344,134,'output queue','ch7-s')+ch7_t(30,84,'in','ch7-s')+ch7_t(440,84,'out','ch7-s');
    return ch7_svg(470,160,'A router with an input queue, a processor and an output queue',s,620)+'<p class="ch7-say" style="text-align:center">'+(c?'<b>Our packet</b> (blue) waits for two others before it is processed. Two more are waiting for the way out.':'<b>Our packet</b> (blue) is alone. It is processed and leaves: almost no queuing delay.')+'</p>'})}
function ch7_pipes(){var F=ch7_F('ch7-pipes','Three links drawn as pipes',620);if(!F)return;var mid=[100,120,170];
  ch7_NT.choose(F,'Link 2',mid.map(function(m){return m+' kbps'}),0,function(i){var r=[200,mid[i],150],T=ch7_NT.throughput(r);
    return '<div class="ch7-pipes"><span class="ch7-jt" aria-hidden="true">→</span>'+r.map(function(v,k){return '<div class="ch7-pipe '+(k===T.at?'low':'')+'" data-ln="l:'+(k+1)+'" style="height:'+Math.round(v*.48)+'px">'+v+' kbps</div>'+(k<2?'<span class="ch7-jt" data-ln="node:R'+(k+1)+'">R'+(k+1)+'</span>':'')}).join('')+'<span class="ch7-jt" aria-hidden="true">→</span></div>'+
     '<div class="ch7-cap3"><i></i>'+r.map(function(v,k){return '<span>link '+(k+1)+(k===T.at?'<br><b>bottleneck</b>':'')+'</span>'}).join('<i></i>')+'<i></i></div><p class="ch7-say" data-ln="thr" style="text-align:center">Throughput = minimum of '+r.join(', ')+' = <b>'+T.rate+' kbps</b></p>'})}
function ch7_buffer(){var F=ch7_F('ch7-buffer','A router buffer with room for five packets',600);if(!F)return;var A=[50,95,120],fill=[0,3,5];
  ch7_NT.choose(F,'Packets arriving each second',A.map(String),2,function(c){var s='',over=c===2,i;for(i=0;i<5;i++)s+='<rect x="'+(150+i*30)+'" y="60" width="27" height="40" class="ch7-bx '+(i>=5-fill[c]?(over?'hit':'b'):'dim')+'"/>';
    s=ch7_g('buf',s+ch7_t(224,48,'buffer','ch7-b'));s+='<path class="ch7-ln" d="M30 80H144M300 80H326M400 80H456"/><path class="ch7-ln" d="M136 74L145 80L136 86M448 74L457 80L448 86"/>'+ch7_g('','<rect x="326" y="62" width="74" height="36" rx="5" class="ch7-bx c"/>'+ch7_t(363,85,'sending'))+ch7_t(78,68,A[c]+' in','ch7-b')+ch7_t(432,62,Math.min(A[c],100)+' out','ch7-b');
    if(over)s+=ch7_g('drop','<path class="ch7-ln bad" style="stroke-width:2.5" d="M128 84V142"/><path d="M122 134L128 144L134 134" class="ch7-ln bad" style="stroke-width:2.5;stroke-dasharray:none"/>'+ch7_t(142,146,'20 dropped','ch7-b','start')+'<path class="ch7-ln" d="M120 160H18V88M12 97L18 87L24 97"/>'+ch7_t(70,178,'copies come back','ch7-s'));
    return ch7_svg(470,188,'Packets arrive at a buffer with five places. The router sends at most 100 packets each second.',s,620)+'<p class="ch7-say" style="text-align:center">This router can send 100 packets each second. '+['Most packets find the buffer empty and leave at once.','It can just keep up, but packets come in bunches, so a queue builds and each packet waits.','<b>20 of every 120 are lost.</b> When the senders repeat them, even more arrive in the next second.'][c]+'</p>'})}

/* ---------- 3 Addresses and blocks ---------- */
function ch7_conn(){var F=ch7_F('ch7-conn','A router joined to three networks',600);if(!F)return;
  ch7_NT.choose(F,'The laptop is in',['Network 1','Network 3'],0,function(c){var s='',net=function(x,y,n,a){return '<rect x="'+(x-72)+'" y="'+(y-24)+'" width="144" height="48" rx="24" style="fill:var(--fk-paper)"/><rect x="'+(x-72)+'" y="'+(y-24)+'" width="144" height="48" rx="24" class="ch7-bx a" style="stroke-dasharray:5 4"/>'+ch7_t(x,y-3,'Network '+n,'ch7-b')+ch7_t(x,y+15,a,'ch7-m')};
    s+='<path class="ch7-ln" d="M235 110L90 110M235 110V196M235 110L385 110"/>'+net(82,110,1,'128.11.x.x')+net(235,214,2,'14.24.74.x')+net(388,110,3,'53.x.x.x');
    s+=ch7_rt(235,110,'R','c','rt')+ch7_g('if',ch7_t(196,82,'128.11.0.1','ch7-m')+ch7_t(292,158,'14.24.74.1','ch7-m')+ch7_t(290,82,'53.2.0.1','ch7-m'));
    var x=c?388:82;s+=ch7_g('lap','<path class="ch7-ln" d="M'+x+' 86V52"/>'+ch7_pc(x,38,'')+ch7_t(x,18,c?'53.2.7.4':'128.11.3.31','ch7-m ch7-b'));
    return ch7_svg(470,244,'Router R has one address in each of three networks. The laptop has an address from the network it is in.',s,620)+'<p class="ch7-say" style="text-align:center">'+(c?'Same laptop, new network, new address.':'Every connection has its own address, and it starts like its network\'s other addresses.')+'</p>'})}
function ch7_notation(){var h=ch7_h('ch7-notation');if(h)ch7_NA.notation(h,{ip:'128.11.3.31',max:680})}
function ch7_presuf(){var h=ch7_h('ch7-presuf');if(h)ch7_NA.bitsFig(h,{ip:'128.11.3.31',n:16,control:false,show:false,max:680})}
function ch7_classes(){var F=ch7_F('ch7-classes','The address space divided into five classes',640);if(!F)return;var X=['14.9.8.7','130.34.54.12','200.34.2.1','230.1.1.1','245.34.2.8'];
  F.w.className+=' net-addr-w';
  ch7_NT.choose(F,'',X,1,function(i){var c=ch7_NA.cls(X[i]),P=[['A','0.0.0.0/1','50%'],['B','128.0.0.0/2','25%'],['C','192.0.0.0/3',''],['D','224.0.0.0/4',''],['E','240.0.0.0/4','']];
    return ch7_NA.barsHtml({cidr:'0.0.0.0/0',rows:[{cap:'All 4,294,967,296 addresses',parts:P.map(function(p){return {cidr:p[1],name:p[0],sub:p[2],ln:p[0],tone:p[0]===c.cls?'a':'',min:4}})}]})+
     '<table class="ch7-tab"><thead><tr><th>Class</th><th>Starts with</th><th>First byte</th><th>Prefix</th><th>Share</th></tr></thead><tbody>'+[['A','0','0 to 127','8 bits','50%'],['B','10','128 to 191','16 bits','25%'],['C','110','192 to 223','24 bits','12.5%'],['D','1110','224 to 239','none','6.25%'],['E','1111','240 to 255','none','6.25%']].map(function(r){return '<tr data-ln="'+r[0]+'"'+(r[0]===c.cls?' class="on"':'')+'><td>'+r[0]+'</td><td class="m">'+r[1]+'</td><td>'+r[2]+'</td><td>'+r[3]+'</td><td>'+r[4]+'</td></tr>'}).join('')+'</tbody></table>'+
     '<p class="ch7-say" style="text-align:center">'+X[i]+': first byte '+c.firstByte+' = '+c.bits+', so class '+c.cls+'.</p>'})}
function ch7_waste(){var F=ch7_F('ch7-waste','How much of each block a company would use',600);if(!F)return;var W=[100,300,5000];
  ch7_NT.choose(F,'Computers',['100','300','5,000'],1,function(i){var w=W[i],f=ch7_NA.fit(w,false);function bar(k,n,N,own){var no=w>N,p=no?100:w/N*100;return '<div class="ch7-use '+(no?'no':own?'ok':'')+'" data-ln="'+k+'"><div class="h"><span>'+n+': '+ch7_NA.comma(N)+'</span><span>'+(no?'too few':'uses '+(p<1?p.toFixed(1):Math.round(p))+'%')+'</span></div><div class="t"><i style="width:'+p+'%"></i></div></div>'}
    return bar('w:C','Class C network',256)+bar('w:B','Class B network',65536)+bar('w:X','A block that fits',f.N,true)+'<p class="ch7-say">The filled part is what '+ch7_NA.comma(w)+' computers use. Each bar is drawn to its own scale.</p>'})}
function ch7_slash(){var h=ch7_h('ch7-slash');if(h)ch7_NA.bitsFig(h,{ip:'230.8.24.56',n:26,min:16,max32:30,max:680})}
function ch7_firstlast(){var h=ch7_h('ch7-firstlast');if(h)ch7_NA.work(h,{n:27,max:640,rows:[{label:'Address',ip:'167.199.170.82',ln:'w:addr'},{label:'First: suffix all 0',ip:'167.199.170.64',ln:'w:first',rule:true},{label:'Last: suffix all 1',ip:'167.199.170.95',ln:'w:last'}]})}
function ch7_mask(){var h=ch7_h('ch7-mask');if(h)ch7_NA.work(h,{n:27,max:640,title:'The mask applied to an address',rows:[{label:'Address',ip:'167.199.170.82',ln:'w:addr'},{label:'Mask',ip:'255.255.255.224',ln:'w:mask'},{label:'AND: first',ip:'167.199.170.64',ln:'w:and',rule:true},{label:'NOT mask',ip:'0.0.0.31',ln:'w:not',rule:true},{label:'Address OR NOT mask: last',ip:'167.199.170.95',ln:'w:or'}]})}
function ch7_fast(){var F=ch7_F('ch7-fast','The fast method worked on 200.107.16.17/18',640);if(!F)return;F.w.className+=' net-addr-w';var parts=[0,64,128,192].map(function(x){return {cidr:'200.107.'+x+'.0/18',name:x+' to '+(x+63),tone:x?'':'a',ln:x?'':'line'}});
  F.w.innerHTML='<table class="ch7-paper"><tbody><tr data-ln="k:0"><td>Given</td><td>200.107.<u>16</u>.17/18</td></tr><tr data-ln="k:1"><td>Byte</td><td>18 = 8 + 8 + 2: the third</td></tr><tr data-ln="k:2"><td>Mask there</td><td>11000000 = 192</td></tr><tr data-ln="k:3"><td>Step</td><td>256 − 192 = 64</td></tr><tr data-ln="k:4"><td>First</td><td>200.107.0.0</td></tr><tr data-ln="k:4"><td>Last</td><td>200.107.63.255</td></tr></tbody></table>'+
   '<div data-ln="line">'+ch7_NA.barsHtml({cidr:'200.107.0.0/16',rows:[{cap:'The third byte, 0 to 255, in steps of 64',parts:parts}]})+'<div style="position:relative;height:30px"><span style="position:absolute;left:6.4%;top:0;border-left:2px solid var(--fk-ink);padding:6px 0 0 6px;font:600 14.5px var(--fk-f-label)">16 is here</span></div></div>'}
function ch7_fwd(){var F=ch7_F('ch7-fwd','A router finds the network address and looks it up',620);if(!F)return;
  var T=[['128.11.0.0/16',1],['167.199.170.64/27',2],['14.24.74.0/24',3]],D=['128.11.3.31','167.199.170.82','14.24.74.200'];
  ch7_NT.choose(F,'Packet for',D,1,function(c){var b=ch7_NA.block(D[c]+'/'+T[c][0].split('/')[1]),s='',y=[26,80,134];
    s+='<path class="ch7-ln" d="M16 80H120"/><path class="ch7-ln" d="M104 73L116 80L104 87"/>'+ch7_t(64,66,'packet','ch7-s')+y.map(function(v,i){return '<path class="ch7-ln '+(i===c?'on':'')+'" d="M150 80L250 '+v+'H270"/>'+ch7_t(212,v+(i===1?-8:i?14:4),String(i+1),'ch7-b')+'<rect x="270" y="'+(v-19)+'" width="192" height="38" rx="19" class="ch7-bx '+(i===c?'a':'')+'"/>'+ch7_t(366,v+5,T[i][0],'ch7-m')}).join('')+ch7_rt(140,80,'R','c','rt');
    return ch7_svg(470,160,'Router R has three interfaces, 1 to 3, each leading to one network',s,620)+
     '<table class="ch7-paper" style="margin-top:12px"><tbody><tr data-ln="pkt"><td>Destination</td><td>'+D[c]+'</td></tr><tr data-ln="na"><td>Suffix cleared</td><td>'+b.first+'</td></tr></tbody></table><table class="ch7-tab" data-ln="tab"><thead><tr><th>Network address</th><th>Interface</th></tr></thead><tbody>'+T.map(function(t,i){return '<tr'+(i===c?' class="on" data-ln="hit"':'')+'><td class="m">'+t[0]+'</td><td>'+t[1]+'</td></tr>'}).join('')+'</tbody></table>'})}
function ch7_usable(){var F=ch7_F('ch7-usable','The first and last address of a block are not for computers',600);if(!F)return;var H=[30,62,63];
  ch7_NT.choose(F,'Hosts needed',H.map(String),1,function(i){var f=ch7_NA.fit(H[i],true),b=ch7_NA.block('14.24.74.0/'+f.n);
    return '<div class="ch7-ub"><div class="e" data-ln="u:first">network<small>.0</small></div><div class="i" data-ln="u:mid">'+b.usable+' usable hosts<small>.1 to .'+(f.N-2)+'</small></div><div class="e" data-ln="u:last">broadcast<small>.'+(f.N-1)+'</small></div></div>'+
     '<p class="ch7-say" style="text-align:center">'+H[i]+' + 2 = '+f.want+(f.want===f.N?', already a power of 2':', rounded up to '+f.N)+'. The block is 14.24.74.0<b>/'+f.n+'</b>.</p>'})}

/* ---------- 4 Subnetting ---------- */
function ch7_align(){var h=ch7_h('ch7-align');if(h)ch7_NA.align(h,{span:'18.14.0.0/19',n:22,starts:['18.14.12.0','18.14.13.0','18.14.16.0'],max:640})}
function ch7_equal(){var h=ch7_h('ch7-equal');if(h)ch7_NA.splitFig(h,{cidr:'14.24.74.0/24',counts:[2,4,8,16],at:1,max:640})}
var ch7_V3={cidr:'14.24.74.0/24',needs:[{name:'A',need:120},{name:'B',need:60},{name:'C',need:10}]};
function ch7_vlsm(){var h=ch7_h('ch7-vlsm');if(h)ch7_NA.vlsmFig(h,{cidr:ch7_V3.cidr,needs:ch7_V3.needs,max:660})}
function ch7_left(){var h=ch7_h('ch7-left');if(!h)return;var V=ch7_NA.vlsm(ch7_V3.cidr,ch7_V3.needs);
  ch7_NA.bars(h,{cidr:'14.24.74.0/24',max:640,rows:[{cap:'The whole /24',parts:[{cidr:V.rows[0].cidr,name:'A',sub:'128'},{cidr:V.rows[1].cidr,name:'B',sub:'64'},{cidr:V.rows[2].cidr,name:'C',sub:''}].concat(V.free.map(function(f,i){return {cidr:f.cidr,name:String(f.N),tone:i?'b':'c',ln:'f:'+(i+1)}})),ticks:'all'}]});
  var w=h.querySelector('.bd');w.insertAdjacentHTML('beforeend','<div style="margin-top:18px">'+ch7_NA.barsHtml({cidr:'14.24.74.192/26',rows:[{cap:'The last 64 addresses, enlarged',parts:[{cidr:V.rows[2].cidr,name:'C',sub:'16'}].concat(V.free.map(function(f,i){return {cidr:f.cidr,name:'/'+f.n,sub:f.N+' free',tone:i?'b':'c',ln:'f:'+(i+1)}})),ticks:'all'}]})+'</div>')}
function ch7_nofit(){var h=ch7_h('ch7-nofit');if(h)ch7_NA.vlsmFig(h,{cidr:'14.24.75.0/24',needs:[{name:'A',need:100},{name:'B',need:70},{name:'C',need:20}],vary:{i:1,label:'B needs',values:[64,70]},max:660})}
var ch7_C4=['160.70.14.0/26','160.70.14.64/26','160.70.14.128/26','160.70.14.192/26'];
function ch7_agg(){var h=ch7_h('ch7-agg');if(h)ch7_NA.merge(h,{span:'160.70.14.0/24',control:'Customers',states:[{label:'All four',cidrs:ch7_C4},{label:'Without the third',cidrs:[ch7_C4[0],ch7_C4[1],ch7_C4[3]]}],max:640})}
function ch7_merge(){var h=ch7_h('ch7-merge');if(h)ch7_NA.merge(h,{states:[{label:'10.1.1.0 + 10.1.2.0',span:'10.1.0.0/22',cidrs:['10.1.1.0/24','10.1.2.0/24']},{label:'10.1.0.0 + 10.1.1.0',span:'10.1.0.0/22',cidrs:['10.1.0.0/24','10.1.1.0/24']},{label:'Two /26 and a /25',span:'16.27.24.0/24',cidrs:['16.27.24.0/26','16.27.24.64/26','16.27.24.128/25']}],max:640})}

Object.assign(AFTER,{ch7_path:function(){ch7_path()},ch7_wrong:function(){ch7_wrong()},ch7_dg:function(){ch7_dg()},ch7_vc:function(){ch7_vc()},ch7_two:function(){ch7_two()},
 ch7_delay1:function(){ch7_delay1()},ch7_knob:function(){ch7_knob()},ch7_router:function(){ch7_router()},ch7_total:function(){ch7_total()},ch7_pipes:function(){ch7_pipes()},ch7_buffer:function(){ch7_buffer()},
 ch7_conn:function(){ch7_conn()},ch7_notation:function(){ch7_notation()},ch7_presuf:function(){ch7_presuf()},ch7_classes:function(){ch7_classes()},ch7_waste:function(){ch7_waste()},ch7_slash:function(){ch7_slash()},
 ch7_firstlast:function(){ch7_firstlast()},ch7_mask:function(){ch7_mask()},ch7_fast:function(){ch7_fast()},ch7_fwd:function(){ch7_fwd()},ch7_usable:function(){ch7_usable()},
 ch7_align:function(){ch7_align()},ch7_equal:function(){ch7_equal()},ch7_vlsm:function(){ch7_vlsm()},ch7_left:function(){ch7_left()},ch7_nofit:function(){ch7_nofit()},ch7_agg:function(){ch7_agg()},ch7_merge:function(){ch7_merge()}});

/* calculator for the tutor */
var OPS={};
function ch7_pick(b){return {first:b.first,last:b.last,count:b.N,usable:b.usable,mask:b.mask,prefix:b.n,steps:b.steps.map(function(s){return s.replace(/<[^>]+>/g,'')})}}
OPS.block=function(a){return ch7_pick(ch7_NA.block(a.cidr))};
OPS.block.doc='{cidr} -> first, last, count, usable hosts, mask, steps. e.g. {cidr:"167.199.170.82/27"} -> first 167.199.170.64, last 167.199.170.95, count 32';
OPS.block.examples=[{args:{cidr:'167.199.170.82/27'},out:{first:'167.199.170.64',last:'167.199.170.95',count:32}}];
OPS.vlsm=function(a){var v=ch7_NA.vlsm(a.cidr,a.needs,{hosts:!!a.hosts});return {fits:v.ok,subnets:v.rows.map(function(r){return {need:r.need,size:r.N,prefix:r.n,first:r.first||null,last:r.last||null}}),used:v.used,left:v.left,free:v.free.map(function(f){return f.cidr})}};
OPS.vlsm.doc='{cidr, needs:[numbers], hosts?:true when the needs are usable hosts} -> subnets largest first, the free range and its blocks. e.g. {cidr:"14.24.74.0/24",needs:[10,60,120]} -> .0/25, .128/26, .192/28, 48 left';
OPS.split=function(a){var s=ch7_NA.split(a.cidr,a.count);return {prefix:s.n,size:s.N,mask:s.mask,first:[s.first.first,s.first.last],last:[s.last.first,s.last.last],count:s.count}};
OPS.split.doc='{cidr, count} -> equal subnets: prefix, size, first and last subnet. e.g. {cidr:"130.56.0.0/16",count:1024} -> /26, 64 addresses, last 130.56.255.192 to 130.56.255.255';
OPS.aggregate=function(a){var r=ch7_NA.aggregate(a.blocks);return {result:r.out,steps:r.steps}};
OPS.aggregate.doc='{blocks:["a.b.c.d/n",...]} -> the fewest blocks that cover exactly the same addresses, with the merges in order';
OPS.mask=function(a){return a.mask?{prefix:ch7_NA.maskToPrefix(a.mask),valid:ch7_NA.maskToPrefix(a.mask)!==null}:{mask:ch7_NA.mask(a.prefix)}};
OPS.mask.doc='{prefix} -> mask, or {mask} -> prefix (valid:false when the ones are not together)';
OPS.delay=function(a){var d=ch7_NT.delay({L:a.bits,R:a.rate,d:a.metres,v:a.speed,proc:a.processing_us,queue:a.queuing_us,n:a.routers});return {transmission_us:d.tr,propagation_us:d.pg,total_us:d.total,steps:d.steps}};
OPS.delay.doc='{bits, rate (bit/s), metres, speed? (2e8), processing_us?, queuing_us?, routers?} -> transmission, propagation and total in microseconds. e.g. {bits:10000,rate:1e8,metres:40000,processing_us:20,queuing_us:50,routers:2} -> 100, 200, 1060';
