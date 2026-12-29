/* ICS 343 Chapter 4: figures. Networks, frame bars and bytes come from systems/net-switch, the Manchester trace from systems/net-line;
   the one-offs (layers, bit order, the length race, cable rulers) are here. Every figure opens complete; at most one control. */
var ch4_NS=K.use('net-switch'),ch4_E=ch4_NS.engine;
if(!document.getElementById('ch4-css')){var ch4_st=document.createElement('style');ch4_st.id='ch4-css';ch4_st.textContent=[
'.ch4-qf{display:block;margin:10px 0 2px;color:var(--ink,#222)}.ch4-qf svg{max-width:100%;height:auto}',
/* layers */
'.ch4-lay{display:grid;grid-template-columns:1fr 1.25fr;gap:0 26px;max-width:520px;margin:0 auto;font:600 15.5px/1.35 var(--fk-f-label);color:var(--fk-ink)}',
'.ch4-lay>div{border:1.5px solid var(--fk-ink);padding:13px 14px;display:flex;flex-direction:column;justify-content:center;margin-top:-1.5px;background:var(--fk-paper)}.ch4-lay .h{border:0;padding:0 0 10px;background:none;font-size:14.5px;color:var(--fk-ink2)}',
'.ch4-lay small{font:400 14px/1.4 var(--fk-f-label);color:var(--fk-ink2)}.ch4-lay .up{border-style:dashed;border-color:var(--fk-hair);color:var(--fk-ink2)}.ch4-lay .hot{background:var(--fk-a-fill);border-color:var(--fk-a)}.ch4-lay .two{grid-row:span 2}',
/* tables in figures */
'.ch4-t{border-collapse:collapse;margin:0 auto;font:400 15px/1.35 var(--fk-f-label);color:var(--fk-ink);background:none;width:auto;max-width:100%}',
'.ch4-t th,.ch4-t td{border:0;border-bottom:1px solid var(--fk-hair);padding:8px 11px;text-align:left;background:none;color:inherit;vertical-align:middle}.ch4-t thead th{font-weight:600;color:var(--fk-ink2);font-size:14px}.ch4-t tbody th,.ch4-t td:first-child{font-weight:600}',
'.ch4-t .m{font-family:var(--fk-f-mono);font-size:15px;font-weight:500;letter-spacing:.06em;white-space:nowrap}.ch4-t .kept td{background:var(--fk-ok-fill)}.ch4-t .gone{color:var(--fk-ink2)}',
'.ch4-wrap{overflow-x:auto}',
/* byte cells */
'.ch4-mac{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:0 0 18px}.ch4-mac span{border:1.5px solid var(--fk-hair);border-radius:7px;padding:7px 9px;font:600 19px/1.2 var(--fk-f-mono);color:var(--fk-ink);background:var(--fk-paper)}.ch4-mac span.on{border-color:var(--fk-a);background:var(--fk-a-fill)}',
'.ch4-nib{display:flex;gap:22px;justify-content:center;margin:0 0 16px}.ch4-nib>div{text-align:center;font:400 14.5px/1.4 var(--fk-f-label);color:var(--fk-ink2)}.ch4-nib b{display:block;font:600 24px/1.3 var(--fk-f-mono);color:var(--fk-ink)}.ch4-nib i{display:block;font:500 20px/1.4 var(--fk-f-mono);color:var(--fk-a)}',
'.ch4-note{font:400 15px/1.45 var(--fk-f-label);color:var(--fk-ink);text-align:center;max-width:52ch;margin:10px auto 0}.ch4-note b{font-weight:700}',
'.ch4-byte{display:flex;justify-content:center;gap:4px;margin:0 0 6px}.ch4-byte span{width:30px;height:36px;border:1.5px solid var(--fk-hair);border-radius:5px;font:600 18px/33px var(--fk-f-mono);text-align:center;color:var(--fk-ink);background:var(--fk-paper)}.ch4-byte span.on{border:2.5px solid var(--fk-a);background:var(--fk-a-fill);line-height:31px}',
'.ch4-lab{font:600 14.5px/1.4 var(--fk-f-label);color:var(--fk-ink2);text-align:center;margin:0 0 6px}',
/* race and rulers: labelled bars */
'.ch4-race{display:grid;gap:16px;max-width:560px;margin:0 auto;font:400 15px/1.35 var(--fk-f-label);color:var(--fk-ink)}.ch4-race .r>b{display:block;font-weight:700;margin:0 0 5px}',
'.ch4-bar{display:flex;align-items:center;gap:9px;margin:0 0 5px}.ch4-bar i{display:block;height:20px;border-radius:3px;background:var(--fk-a);min-width:3px;flex:none}.ch4-bar i.len{background:repeating-linear-gradient(135deg,var(--fk-b) 0 5px,transparent 5px 9px);border:1.5px solid var(--fk-b);box-sizing:border-box}.ch4-bar i.bad{background:var(--fk-hit)}.ch4-bar span{font-size:14.5px;white-space:nowrap}',
/* ARP: two small networks one above the other */
'.ch4-two{display:grid;gap:16px}.ch4-two .ch4-lab{text-align:left;margin:0}',
'.ch4-shapes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.ch4-shapes>div{min-width:0}.ch4-topos{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:20px 14px}',
'.ch4-ex{display:grid;grid-template-columns:auto 1fr;gap:8px 14px;align-items:center;font:600 14.5px/1.3 var(--fk-f-label);color:var(--fk-ink)}.ch4-ex>b{font-weight:600;color:var(--fk-ink2)}.ch4-ex>span{display:flex}.ch4-ex i{font-style:normal;border:1.5px solid var(--fk-ink);margin-left:-1.5px;padding:7px 11px;background:var(--fk-paper);white-space:nowrap}.ch4-ex i:nth-child(-n+2){background:var(--fk-b-fill)}.ch4-ex .now i{box-shadow:inset 0 -4px var(--fk-a)}.ch4-ex .later{opacity:.35}',
'.ch4-dump{gap:3px 16px!important}.ch4-dump span{gap:4px!important}.ch4-dump b{padding:0 6px;border-radius:5px;line-height:28px}.ch4-dump b.p1{background:var(--fk-a-fill);box-shadow:inset 0 -2px var(--fk-a)}.ch4-dump b.p2{background:var(--fk-b-fill);box-shadow:inset 0 -2px var(--fk-b)}.ch4-dump b.p3{background:var(--fk-mark)}.ch4-dump em{font:400 14px/28px var(--fk-f-label);color:var(--fk-ink2)}',
'@media (max-width:560px){.ch4-ex{grid-template-columns:1fr;gap:3px}.ch4-ex>span{margin:0 0 7px}.ch4-ex i{padding:6px 8px;font-size:14px}.ch4-dump{gap:3px 8px!important}.ch4-dump span{gap:1px!important}.ch4-dump b{padding:0 4px;font-size:15px}.ch4-shapes,.ch4-topos{grid-template-columns:1fr}.ch4-byte{gap:3px}.ch4-byte span{width:27px}.ch4-t th,.ch4-t td{padding:6px 6px;font-size:14px}.ch4-t .m{font-size:13.5px;letter-spacing:0}.ch4-lay{gap:0 12px}.ch4-lay>div{padding:11px 9px}}'
].join('\n');document.head.appendChild(ch4_st)}

/* a subscript in a drawing, never smaller than 13 px */
function ch4_sb(t,i){return t+'<tspan dy="4" font-size="13">'+i+'</tspan><tspan dy="-4">&#8203;</tspan>'}
function ch4_h(id){return document.getElementById('ch4-'+id)}
function ch4_hook(name,fn){AFTER['ch4_'+name]=function(){var h=ch4_h(name);if(h)fn(h)}}
function ch4_html(h,html,max){return ch4_NS.shell(h,{max:max||600},html)}
/* a figure with a row of states, each state plain HTML */
function ch4_states(h,S,open,name,max){var F=ch4_NS.shell(h,{max:max||600},''),d=document.createElement('div');F.root.appendChild(d);ch4_NS.bar(F.root,S.map(function(s){return s[0]}),open||0,function(i){d.innerHTML=S[i][1]},name);return F}
function ch4_sub(h,cls,n){h.innerHTML='<div class="'+cls+'">'+new Array(n+1).join('<div></div>')+'</div>';var p=h.closest('.panel');if(p)p.classList.add('fk-bare');return [].slice.call(h.firstChild.children)}

/* ---------- 1 one shared cable ---------- */
ch4_hook('cable',function(h){var ids=['A','B','C','D','E'],nodes=[{id:'bus',t:'bus',x:270,y:128,w:520,label:''}],links=[];
  ids.forEach(function(c,i){var X=50+i*110;nodes.push({id:c,t:'host',x:X,y:48,label:c,up:true,sub:c==='B'?'sends':c==='D'?'its frame':'hears it too',sdy:-38,subc:c==='B'?'t-in':c==='D'?'t-ok':'s'});links.push({a:c,b:'bus',cls:c==='B'?'in':c==='D'?'ok':'',arrow:c==='B'?'b':'a'})});
  ch4_NS.topo(h,{w:540,h:172,max:600,title:'Five stations tapped into one cable; B sends and everyone hears it',nodes:nodes,links:links,notes:[{x:270,y:160,t:'the signal from B runs both ways along one shared cable',c:'s'}]})});
ch4_hook('shapes',function(h){var c=ch4_sub(h,'ch4-shapes',3);
  ch4_NS.topo(c[0],{w:180,h:150,max:210,title:'Bus',nodes:[{id:'b',t:'bus',x:90,y:80,w:170,label:'',ln:'top:bus'},{id:'b1',x:35,y:35,label:''},{id:'b2',x:90,y:35,label:''},{id:'b3',x:145,y:35,label:''}],links:['b1','b2','b3'].map(function(i){return {a:i,b:'b',ln:'top:bus'}}),notes:[{x:90,y:132,t:'bus',c:'b'}]});
  ch4_NS.topo(c[1],{w:180,h:150,max:210,title:'Ring',nodes:[{id:'r1',x:90,y:22,label:''},{id:'r2',x:150,y:62,label:''},{id:'r3',x:90,y:100,label:''},{id:'r4',x:30,y:62,label:''}],links:[['r1','r2'],['r2','r3'],['r3','r4'],['r4','r1']].map(function(l){return {a:l[0],b:l[1],arrow:'b',ln:'top:ring'}}),notes:[{x:90,y:142,t:'ring',c:'b'}]});
  ch4_NS.topo(c[2],{w:180,h:150,max:210,title:'Star',nodes:[{id:'c',t:'switch',x:90,y:66,label:'center',ln:'top:star'},{id:'s1',x:32,y:20,label:''},{id:'s2',x:148,y:20,label:''},{id:'s3',x:32,y:108,label:''},{id:'s4',x:148,y:108,label:''}],links:['s1','s2','s3','s4'].map(function(i){return {a:'c',b:i,ln:'top:star'}}),notes:[{x:90,y:142,t:'star',c:'b'}]})});
ch4_hook('layers',function(h){ch4_html(h,'<div class="ch4-lay"><div class="h">The layers you know</div><div class="h">What IEEE 802 fills in</div>'+
  '<div class="up">Network and above</div><div class="up">not part of the standard</div>'+
  '<div class="two">Data link</div><div data-ln="l:llc">LLC<small>logical link control, the same for every LAN</small></div><div class="hot" data-ln="l:mac">MAC<small>media access control: whose turn, and the frame</small></div>'+
  '<div>Physical</div><div data-ln="l:phy">Physical<small>one version per kind of cable and rate</small></div></div>',540)});
ch4_hook('man',function(h){K.use('net-line').waves(h,{bits:'10100111',traces:[{code:'manchester',mid:true},{code:'dmanchester',start:1,mid:false}],flip:true,max:600,title:'The bits 10100111 in Manchester and in differential Manchester'})});

/* ---------- 2 the frame ---------- */
ch4_hook('strip',function(h){ch4_NS.strip(h,{max:700})});
ch4_hook('size',function(h){ch4_NS.strip(h,{max:700,payloads:[30,46,1500],open:0,say:function(z){return z.padding?'46 − '+z.payload+' = '+z.padding+' bytes of padding. Frame: 46 + 18 = '+z.frame+' bytes.':'No padding needed. Frame: '+z.payload+' + 18 = '+z.frame+' bytes'+(z.payload===1500?', the longest allowed.':', the shortest allowed.')}})});
/* one cable with A at the left and D at the right, the worst case of a collision. r = {T: one-way delay, D: time to send the frame, len: cable
   length as a share of the figure, name, ln}; t = the moment. D starts just before the signal of A arrives, at T; the garbled signal is back at 2T. */
function ch4_run(s,W,y,r,t){var Kt=window.FIGK,g=Kt.el('g',{'data-ln':r.ln},s),x0=52,full=W-104,L=full*(r.len||1),x1=x0+L,cy=y+52,X=function(p){return x0+L*p},head=Math.min(1,t/r.T),tail=Math.max(0,Math.min(1,(t-r.D)/r.T)),back=Math.max(0,Math.min(1,(t-r.T)/r.T)),hit=t>=r.T-1e-9,done=t>=r.D-1e-9,news=t>=2*r.T-1e-6,e=1e-6;
  Kt.text(g,4,y+14,r.name,'b');
  Kt.el('path',{d:'M'+x0+' '+(cy+8)+'H'+x1,'class':'ink',style:'stroke-width:3.5'},g);[0,.5,1].forEach(function(p){if(r.ticks)Kt.el('path',{d:'M'+X(p)+' '+(cy+8)+'v6','class':'lead'},g)});
  if(head-tail>e)Kt.el('rect',{x:X(tail),y:cy-12,width:L*(head-tail),height:16,style:'fill:var(--fk-a)'},g);
  if(!hit&&head>e&&L>60)ch4_NS.arrow(g,X(head)+9,cy-4,1,0,'in');
  if(back>e||hit){var bx=X(1-back);Kt.el('rect',{x:bx,y:cy-12,width:Math.max(0,x1-bx),height:16,style:'fill:var(--fk-paper)'},g);Kt.el('path',{d:(function(){var d='';for(var q=bx+4;q<x1;q+=8)d+='M'+q+' '+(cy+4)+'L'+Math.min(q+6,x1)+' '+(cy-12);return d})()||'M0 0',style:'stroke:var(--fk-hit);stroke-width:2.6;fill:none'},g);Kt.el('rect',{x:bx,y:cy-12,width:Math.max(0,x1-bx),height:16,style:'fill:none;stroke:var(--fk-hit);stroke-width:1.5'},g);if(L>60&&back>.05&&back<1)ch4_NS.arrow(g,bx-9,cy-4,-1,0,'hit')}
  [['A',26],['D',x1+26]].forEach(function(n){ch4_NS.node(g,{id:n[0],x:n[1],y:cy-4,label:'',ln:'n:'+n[0]});Kt.text(g,n[1],cy-1,n[0],'b','middle')});
  var bw=Math.min(190,full*.42),by=cy+24,f=Math.min(1,t/r.D),ph=W<420;Kt.el('rect',{x:x0,y:by,width:bw,height:12,rx:3,style:'fill:var(--fk-paper);stroke:var(--fk-ink);stroke-width:1.3'},g);Kt.el('rect',{x:x0,y:by,width:bw*f,height:12,rx:3,style:'fill:var(--fk-a)'},g);
  Kt.text(g,x0+bw+10,by+11,Math.round(r.bits*f)+' of '+r.bits+' bits sent','s ko');
  var v=news?(t<=r.D+1e-6?['A was sending until now, so it notices the collision.','t-ok']:['A finished long ago. It notices nothing.','t-hit']):done?(r.late||['A has finished, and no news has reached it.','t-hit']):hit?['The signals have collided. A does not know it yet.','']:['A is sending.',''];
  if(ph&&v[0].length*7>W-x0){var m=v[0].lastIndexOf(' ',Math.floor((W-x0)/7.4));Kt.text(g,x0,by+33,v[0].slice(0,m),v[1]+' ko');Kt.text(g,x0,by+50,v[0].slice(m+1),v[1]+' ko');return y+146}
  Kt.text(g,x0,by+33,v[0],v[1]+' ko');return y+(ph?146:128)}
/* the moment glides from one button to the next; with reduced motion it jumps */
function ch4_moments(h,title,M,open,name,paint,max){var F=ch4_NS.shell(h,{max:max||600},''),t=M[open][1],raf=0,first=true,G=ch4_NS.stage(F.root,{title:title,max:max||600},function(s,W){return paint(s,W,t)});
  ch4_NS.bar(F.root,M.map(function(m){return m[0]}),open,function(i){var a=t,b=M[i][1],t0=null;cancelAnimationFrame(raf);if(first||ch4_NS.still()){first=false;t=b;G.redraw();return}
    function step(n){if(!h.isConnected)return;if(t0===null)t0=n;var k=Math.min(1,(n-t0)/1100);t=a+(b-a)*k;G.redraw();if(k<1)raf=requestAnimationFrame(step)}raf=requestAnimationFrame(step)},name);return F}
ch4_hook('race0',function(h){var R=[{ln:'run:1',name:'A frame of 64 bytes',T:25.6,D:51.2,bits:512},{ln:'run:2',name:'A frame of 32 bytes',T:25.6,D:25.6,bits:256}];
  ch4_moments(h,'Two frames from A to D, with a collision at the far end',[['13 μs',12.8],['25.6 μs',25.6],['38 μs',38.4],['51.2 μs',51.2]],3,'Time since A started',function(s,W,t){var y=0;R.forEach(function(r){y=ch4_run(s,W,y,r,t)+8});return y})});
ch4_hook('crc',function(h){var good=ch4_E.build({dst:'4A:30:10:21:10:1A',from:'02:00:00:00:00:0A',type:'0800',data:'48 65 6C 6C 6F'}).bytes,bad=good.slice();bad[14]^=1;
  function row(b,ok){var R=ch4_E.frame(b,{fcs:true}),c=b.slice(0,-4);return ch4_NS.fieldsHtml(R.fields.map(function(f){return {k:f.k,name:f.name,hex:f.k==='data'?f.bytes.slice(0,5).map(ch4_E.h2).join(' ')+' ...':f.hex,c:f.k==='data'&&!ok?'b':f.k==='crc'?'hot':'',value:f.k==='data'?(ok?'as sent':'48 became 49: one bit'):f.k==='crc'?'computed by the sender':''}}))+
    '<p class="ch4-note">'+(ok?'The check comes out as <b>zero</b>: these four CRC bytes belong to these data. The receiver keeps the frame.':'The check is <b>not zero</b>: with 49 the CRC would have to be '+ch4_E.fcs(c).map(ch4_E.h2).join(' ')+'. The receiver drops the frame and tells nobody.')+'</p>'}
  ch4_states(h,[['Arrives as sent',row(good,true)],['One bit flipped',row(bad,false)]],1,'What arrives',640)});

/* ---------- 3 addresses ---------- */
ch4_hook('mac',function(h){ch4_html(h,'<div class="ch4-mac" data-ln="mac:all">'+'4A:30:10:21:10:1A'.split(':').map(function(b,i){return '<span'+(i?'':' class="on"')+'>'+b+'</span>'}).join('')+'</div><p class="ch4-lab">the first byte, opened up</p>'+
  '<div class="ch4-nib"><div data-ln="nib:1"><b>4</b><i>0100</i>half a byte</div><div data-ln="nib:2"><b>A</b><i>1010</i>half a byte</div></div><p class="ch4-note">6 bytes × 8 bits = 48 bits = 12 hex digits</p>',520)});
ch4_hook('order',function(h){var L=ch4_E.line('47:20:1B:2E:08:EE').rows;ch4_html(h,'<div class="ch4-wrap"><table class="ch4-t"><thead><tr><th>Written</th><th>In binary</th><th>On the cable, first bit left</th></tr></thead><tbody>'+
  L.map(function(r,i){var b=r.bin,s=r.sent;if(!i){b=b.slice(0,7)+'<b data-ln="first" style="background:var(--fk-mark)">'+b[7]+'</b>';s='<b data-ln="first" style="background:var(--fk-mark)">'+s[0]+'</b>'+s.slice(1)}return '<tr><td class="m" data-ln="r:'+(i+1)+'">'+r.hex+'</td><td class="m" data-ln="r:'+(i+1)+'">'+b+'</td><td class="m" data-ln="s:'+(i+1)+'">'+s+'</td></tr>'}).join('')+
  '</tbody></table></div><p class="ch4-note">The top line is sent first, then the next. The marked bit is the very first on the cable.</p>',560)});
ch4_hook('types',function(h){var A=['4A:30:10:21:10:1A','47:20:1B:2E:08:EE','FF:FF:FF:FF:FF:FF'],who=['Only the station whose card has this address.','Every station that joined this group.','Every station on the LAN.'];
  var F=ch4_NS.shell(h,{max:560},A.map(function(a,k){var t=ch4_E.type(a),b=t.firstBits;return '<div data-ln="ty:'+k+'" style="margin:0 0 18px"><div class="ch4-mac" style="margin:0 0 8px">'+a.split(':').map(function(q,i){return '<span'+(i?'':' class="on"')+' style="font-size:16px;padding:5px 7px">'+q+'</span>'}).join('')+'</div><div class="ch4-byte">'+b.split('').map(function(q,i){return '<span'+(i===7?' class="on"':'')+'>'+q+'</span>'}).join('')+'</div><p class="ch4-note" style="margin-top:2px"><b>'+t.type.charAt(0).toUpperCase()+t.type.slice(1)+'.</b> '+who[k]+'</p></div>'}).join(''));return F});
ch4_hook('hex',function(h){var a=ch4_E.buildArp({op:'request',senderMac:'02:00:00:00:00:0A',senderIp:'192.168.1.10',targetIp:'192.168.1.1'}),b=ch4_E.build({dst:'FF:FF:FF:FF:FF:FF',from:'02:00:00:00:00:0A',type:'0806',data:a}).bytes,n=b.length;
  function f(i){return i<6?['dst','p1']:i<12?['src','p2']:i<14?['type','p3']:i<n-4?['data','']:['crc','p1']}
  function row(a,z,lab){var H='';for(var i=a;i<z;i++)H+='<b class="'+f(i)[1]+'" data-ln="f:'+f(i)[0]+'">'+ch4_E.h2(b[i])+'</b>';return '<i>'+lab+'</i><span>'+H+'</span>'}
  var R=ch4_E.frame(b,{fcs:true}),T={dst:'6 bytes, broadcast',src:'6 bytes, the sender',type:'2 bytes, ARP',data:'46 bytes',crc:'4 bytes, no error'};
  ch4_html(h,'<p class="ch4-lab">what the tool shows</p><div class="net-switch-dump ch4-dump">'+row(0,8,'1 to 8')+row(8,16,'9 to 16')+row(16,24,'17 to 24')+'<i></i><em>36 more bytes of data</em>'+row(n-4,n,(n-3)+' to '+n)+'</div><p class="ch4-lab" style="margin-top:16px">the same bytes, cut into fields</p>'+
   ch4_NS.fieldsHtml(R.fields.map(function(q){return {k:q.k,name:q.name,hex:q.k==='data'?q.bytes.slice(0,6).map(ch4_E.h2).join(' ')+' ...':q.hex,value:T[q.k]}})),560)});
ch4_hook('hops',function(h){var F=ch4_NS.shell(h,{max:600},''),Kt=window.FIGK,H=[[2,1,'Alice to R1'],[5,4,'R1 to R2'],[8,7,'R2 to Bob']],cur=2,n=0,move=false;
  var G=ch4_NS.stage(F.root,{title:'Alice to Bob through R1 and R2: the frame on each of the three links',max:600},function(s,W){var xs=[34,W*.35,W*.66,W-34],N={},nm=['Alice','R1','R2','Bob'];
    nm.forEach(function(n,i){N[n]={id:n,t:i===0||i===3?'host':'router',x:xs[i],y:56,label:n,ln:'n:'+n}});
    [[0,1],[1,2],[2,3]].forEach(function(l,i){ch4_NS.link(s,N,{a:nm[l[0]],b:nm[l[1]],arrow:i===cur?'b':'',cls:i===cur?'in':''})});nm.forEach(function(n){ch4_NS.node(s,N[n])});
    function lab(x,y,t,i,ln,a){var g=Kt.el('g',{'data-ln':ln},s),e=Kt.text(g,x,y,'','s ko',a||'middle');e.innerHTML=ch4_sb(t,i)}
    [[0,'L',1,4,'start'],[1,'L',2,-28,'end'],[1,'L',4,28,'start'],[2,'L',5,-28,'end'],[2,'L',7,28,'start'],[3,'L',8,4,'end']].forEach(function(q){lab(q[0]===0?xs[0]+22:q[0]===3?xs[3]-22:xs[q[0]]+q[3],40,'L',q[2],'mac:'+q[2],q[4])});
    lab(xs[0],22,'N',1,'ip:1');lab(xs[3],22,'N',8,'ip:8');
    var y=118;H.forEach(function(f,i){var R=Kt.el('g',{opacity:i>cur?.3:1},s);Kt.text(R,4,y+12,'Link '+(i+1)+': '+f[2],'b');var cw=[56,56,56,56,Math.min(110,W-4-224-12)],x=4,lb=[['L',f[0],'mac:'],['L',f[1],'mac:'],['N',1,'ip:'],['N',8,'ip:'],['Data','','']];
      lb.forEach(function(c,j){var g=Kt.el('g',{'data-ln':c[2]?c[2]+c[1]:'data'},R);Kt.el('rect',{x:x+(j>1?6:0),y:y+22,width:cw[j],height:32,'class':'box',style:j<2?'fill:var('+(i===cur&&i?'--fk-mark':'--fk-b-fill')+');stroke:var(--fk-b)':'fill:var(--fk-a-fill);stroke:var(--fk-a)'},g);var e=Kt.text(g,x+(j>1?6:0)+cw[j]/2,y+43,c[0],'b','middle');if(c[1]!==''){e.innerHTML=ch4_sb(c[0],c[1])}x+=cw[j]});
      y+=74});
    Kt.text(s,4,y+10,'to, from','t-hit').setAttribute('style','fill:var(--fk-b)');Kt.text(s,122,y+10,'from, to','t-in');
    if(move){move=false;ch4_NS.fly(s,[{p:[[xs[cur]+(cur?26:18),56],[xs[cur+1]-(cur<2?26:18),56]],at:0,ms:1100}])}return y+20});
  ch4_NS.bar(F.root,['Link 1','Link 2','Link 3'],2,function(i){cur=i;move=n++>0;G.redraw();move=false},'Where the packet is')});
/* ARP as it is played: ask everybody, one answers, then the packet leaves. The three frames stay in view below */
ch4_hook('arp',function(h){var F=ch4_NS.shell(h,{max:600},''),Kt=window.FIGK,cur=2,n=0,move=false,low,two=function(i){return ch4_sb('N',i)+' '+ch4_sb('L',i)},pos={A:54,C:205,D:355,B:506},ids=['A','C','D','B'],ix={A:1,B:2,C:3,D:4};
  var G=ch4_NS.stage(F.root,{title:'A asks every station for the link-layer address of B, B alone answers, then A sends its packet',max:600},function(s,W){var k=W/560,from=cur===1?'B':'A',to=cur===0?['C','D','B']:[cur===1?'A':'B'];
    ch4_NS.drawTopo(s,{w:560,h:160,nodes:[{id:'SW',t:'switch',x:280,y:34,label:'Switch'}].concat(ids.map(function(i){return {id:i,t:'host',x:pos[i],y:104,sub:two(ix[i])}})),links:ids.map(function(i){var on=to.indexOf(i)>=0;return {a:'SW',b:i,cls:i===from?'in':!on?'dim':i==='B'||cur?'ok':'hit',arrow:i===from?'a':on?'b':''}})},W);
    var t=Kt.text(s,6,174,'','b');t.innerHTML='A now knows: '+ch4_sb('N',2)+(cur?' is at '+ch4_sb('L',2):' is at ?');
    if(move){move=false;ch4_NS.fly(s,[{p:[[pos[from]*k,88],[280*k,52]],at:0,ms:650}].concat(to.map(function(i){return {p:[[280*k,52],[pos[i]*k,88]],at:690,ms:800}})))}return 186});
  low=ch4_NS.low(F.root);function L(i){return 'L<sub>'+i+'</sub>'}function Nn(i){return 'N<sub>'+i+'</sub>'}
  var R=[['Request',['to all F','from '+L(1),'who has '+Nn(2)+'?']],['Reply',['to '+L(1),'from '+L(2),Nn(2)+' is at '+L(2)]],['The packet',['to '+L(2),'from '+L(1),'packet from '+Nn(1)+' to '+Nn(2)]]];
  ch4_NS.bar(F.root,['1. Ask','2. Answer','3. Send'],2,function(i){cur=i;move=n++>0;G.redraw();move=false;low.innerHTML='<div class="ch4-ex">'+R.map(function(r,j){return '<b class="'+(j>i?'later':'')+'">'+r[0]+'</b><span class="'+(j===i?'now':j>i?'later':'')+'">'+r[1].map(function(c){return '<i>'+c+'</i>'}).join('')+'</span>'}).join('')+'</div>'},'Steps of ARP')});
ch4_hook('far',function(h){var nodes=[{id:'SW',t:'switch',x:150,y:96,label:'Switch'},{id:'H',x:52,y:34,label:'',sub:'192.168.1.10',sdy:-20,sdx:8},{id:'P',x:52,y:150,label:'',sub:'192.168.1.20',sdy:34,sdx:8},{id:'R',t:'router',x:290,y:96,label:'R',sub:'192.168.1.1',sdy:44},{id:'NET',t:'net',x:410,y:96,w:90,label:'Internet'},{id:'SV',t:'server',x:515,y:96,label:'',sub:'203.0.113.9',sdy:38,sdx:-8}];
  function st(far){var m=far?['H-SW:in:b','SW-R:ok:b','R-NET:ok:b','NET-SV:ok:b','SW-P::']:['H-SW:in:b','SW-P:ok:b','SW-R:dim:','R-NET:dim:','NET-SV:dim:'];return m.map(function(q){var p=q.split(/[-:]/);return {a:p[0],b:p[1],cls:p[2]||(far?'dim':''),arrow:p[3]}})}
  ch4_NS.topo(h,{w:560,h:200,max:600,title:'A host, a neighbor, a router and a far server',nodes:nodes,links:[],open:1,name:'Destination',states:[
   {label:'To 192.168.1.20',links:st(false),say:'Same /24. ARP asks: who has <b>192.168.1.20</b>? The frame and the packet both go to that host.'},
   {label:'To 203.0.113.9',links:st(true),say:'Another network. ARP asks: who has <b>192.168.1.1</b>? The frame goes to the router, the packet inside to 203.0.113.9.'}]})});

/* ---------- 4 from a cable to a switch ---------- */
/* cables on one ruler of distance (each mark is ten times the last) */
function ch4_ruler(h,o){var F=ch4_NS.shell(h,{max:620},''),Kt=window.FIGK,cur=o.open||0,P=o.pick||[null];
  function km(m){return m>=1000?(m/1000)+' km':m+' m'}
  var G=ch4_NS.stage(F.root,{title:o.title,max:620},function(s,W){var lo=Math.log10(o.lo||10),hi=Math.log10(o.hi),x0=6,x1=W-16,X=function(m){return x0+(Math.log10(m)-lo)/(hi-lo)*(x1-x0)},y=8,d=P[cur]&&P[cur][1];
    if(d)Kt.el('path',{d:'M'+X(d)+' 4V'+(y+o.rows.length*52+2),'class':'w hit'},s);
    var best=d?Math.min.apply(0,o.rows.map(function(r){return r[2]>=d?r[2]:1e9})):0,named=false;
    o.rows.forEach(function(r){var ok=!d||r[2]>=d,take=d&&r[2]===best,g=Kt.el('g',{'data-ln':'c:'+r[0],opacity:!ok?.42:d&&!take?.62:1},s);Kt.text(g,x0,y+14,r[0],'b');var tk=take&&W>430;Kt.text(g,x0+Math.max(112,r[0].length*8.6+12),y+14,r[1],'s ko');if(tk)Kt.text(g,x1,y+14,named?'reaches it too':'the shortest that reaches it','t-ok ko','end');if(take)named=true;Kt.el('rect',{x:x0,y:y+22,width:X(r[2])-x0,height:16,rx:3,style:'fill:'+(d&&ok?'var(--fk-ok)':'var(--fk-a)')},g);
      var lab=km(r[2]),tx=X(r[2])+7,end=tx+lab.length*8>W-2;Kt.text(g,end?X(r[2])-7:tx,y+35,lab,'b',end?'end':'start').setAttribute('style',end?'fill:var(--fk-paper)':'');y+=52});
    Kt.el('path',{d:'M'+x0+' '+(y+2)+'H'+x1,'class':'lead'},s);for(var e=Math.ceil(lo);e<=hi+.001;e++){var xx=X(Math.pow(10,e));Kt.el('path',{d:'M'+xx+' '+(y-2)+'v8','class':'lead'},s);Kt.text(s,xx,y+23,km(Math.pow(10,e)),'s',e===Math.ceil(lo)?'start':e>=hi-.01?'end':'middle')}
    return y+30});
  ch4_NS.bar(F.root,P.map(function(p){return p?p[0]:''}),cur,function(i){cur=i;G.redraw()},'Distance to cover');return F}
ch4_hook('ten',function(h){ch4_ruler(h,{title:'The four 10 Mbps cables and how far each reaches',lo:10,hi:3000,rows:[['10Base5','thick coax, bus',500],['10Base2','thin coax, bus, no hub needed',185],['10Base-T','twisted pair, star, cheapest',100],['10Base-F','fiber, star, between buildings',2000]]})});
ch4_hook('eff',function(h){function r(b){var q=ch4_E.efficiency({m:2500,bits:b,mbps:10}),a=q.a,pc=Math.round(q.eff*100);return '<table class="ch4-t"><tbody>'+
   '<tr data-ln="ef:tp"><td>Propagation delay</td><td>2500 / (2 × 10<sup>8</sup>)</td><td>'+q.tp+' μs</td></tr><tr data-ln="ef:tfr"><td>Transmission delay</td><td>'+b.toLocaleString('en-US')+' / 10</td><td>'+q.tfr+' μs</td></tr>'+
   '<tr data-ln="ef:a"><td>a</td><td>'+q.tp+' / '+q.tfr+'</td><td>'+a.toFixed(3)+'</td></tr><tr data-ln="ef:e"><td>Efficiency</td><td>1 / (1 + 6.4 × a)</td><td><b>'+pc+'%</b></td></tr></tbody></table>'+
   '<div class="ch4-race" style="margin-top:18px;max-width:460px"><div class="r"><b>Share of the 10 Mbps that carries frames</b><div style="border:1.5px solid var(--fk-ink);border-radius:4px;height:26px"><div style="height:100%;width:'+pc+'%;background:var(--fk-a);border-radius:2px"></div></div></div></div>'}
  ch4_states(h,[['512 bits',r(512)],['12,144 bits',r(12144)]],0,'Length of each frame',560)});
ch4_hook('bridge',function(h){
  var F=ch4_NS.shell(h,{max:600},''),cur=1,S=[1,2,4],Kt=window.FIGK,say;
  var G=ch4_NS.stage(F.root,{title:'Twelve stations on one cable, then divided by a bridge',max:600},function(s,W){var seg=S[cur],per=seg===4?2:seg,rows=seg===4?2:1,n=12/seg,gap=seg===1?0:86,w=(W-8-gap*(per-1))/per,N={},y=0;
    for(var k=0;k<seg;k++){var col=k%per,row=Math.floor(k/per),x0=4+col*(w+gap);y=row*104+14;Kt.el('rect',{x:x0,y:y-10,width:w,height:78,rx:14,style:'fill:var(--fk-domain-fill);stroke:var(--fk-domain);stroke-dasharray:6 5;stroke-width:1.5'},s);
      Kt.el('path',{d:'M'+(x0+8)+' '+(y+54)+'h'+(w-16),'class':'ink',style:'stroke-width:4.5'},s);var z=Math.min(1,(w-16)/n/34);
      for(var i=0;i<n;i++){var X=x0+8+(w-16)*(i+.5)/n;Kt.el('path',{d:'M'+X+' '+(y+30)+'V'+(y+54),'class':'w'},s);Kt.el('rect',{x:X-13*z,y:y+6,width:26*z,height:18,rx:2,'class':'box'},s);Kt.el('path',{d:'M'+(X-8*z)+' '+(y+29)+'h'+16*z,'class':'ink'},s)}
      if(seg>1){var cx=W/2,cy=rows===2?120:68,ex=col?x0+8:x0+w-8;Kt.el('path',{d:'M'+ex+' '+(y+54)+'H'+(cx+(col?30:-30)*.9)+(rows===2?'V'+cy:''),'class':'w'},s)}}
    if(seg>1)ch4_NS.node(s,{id:'BR',t:'bridge',x:W/2,y:rows===2?120:68,label:'Bridge'});return rows===2?196:92});
  say=ch4_NS.low(F.root);ch4_NS.bar(F.root,['No bridge','Two segments','Four segments'],1,function(i){cur=i;G.redraw();var q=S[i],n=12/q;say.innerHTML='<p class="net-switch-say wide" aria-live="polite"><b>'+q+' collision domain'+(q>1?'s':'')+'</b> of '+n+' stations. Each station: 10 / '+n+' = <b>'+ch4_E.perStation(12,q).toFixed(2)+' Mbps</b>.</p>'},'Segments')});
ch4_hook('star',function(h){function net(t){return {w:560,h:196,max:600,nodes:[{id:'C',t:t,x:280,y:40,label:t==='hub'?'Hub':'Switch',w:104,h:34}].concat(['A','B','C1','D'].map(function(n,i){return {id:n,t:'host',x:70+i*140,y:134,label:n==='C1'?'C':n}})),links:['A','B','C1','D'].map(function(n){return {a:'C',b:n}})}}
  var F=ch4_NS.shell(h,{max:600},''),d=document.createElement('div');F.root.appendChild(d);ch4_NS.bar(F.root,['Hub','Switch'],1,function(i){d.innerHTML='';var o=net(i?'switch':'hub');o.kind='collision';o.says={collision:i?'Each cable is on its own.':'Every signal reaches every cable.'};o.margin='0';ch4_NS.domains(d,o)},'The box in the middle')});
ch4_hook('duplex',function(h){var F=ch4_NS.shell(h,{max:560},''),Kt=window.FIGK,cur=1,say;
  var G=ch4_NS.stage(F.root,{title:'A station and a switch joined by one link, or by two',max:560},function(s,W){var a={id:'A',x:46,y:70,label:'Station'},b={id:'SW',t:'switch',x:W-62,y:70,label:'Switch',w:92,h:74},x0=78,x1=W-110;
    function ar(y,dir,c,t,ln){var g=Kt.el('g',{'data-ln':ln},s);Kt.el('path',{d:'M'+x0+' '+y+'H'+x1,'class':'w '+c},g);if(dir!==0)ch4_NS.arrow(g,dir>0?x1:x0,y,dir>0?1:-1,0,c);if(dir===0){ch4_NS.arrow(g,x1,y,1,0,c);ch4_NS.arrow(g,x0,y,-1,0,c)}Kt.text(g,(x0+x1)/2,y-9,t,'b ko','middle')}
    if(cur){ar(50,1,'in','transmit, 10 Mbps','e:tx');ar(96,-1,'ok','receive, 10 Mbps','e:rx')}else ar(74,0,'','one link, 10 Mbps','e:one');ch4_NS.node(s,a);ch4_NS.node(s,b);return 124});
  say=ch4_NS.low(F.root);ch4_NS.bar(F.root,['Half duplex','Full duplex'],1,function(i){cur=i;G.redraw();say.innerHTML='<p class="net-switch-say wide" aria-live="polite">'+(i?'Both directions at once: 10 + 10 = <b>20 Mbps</b>. Nothing can collide, so CSMA/CD is switched off.':'One direction at a time, <b>10 Mbps</b> in total. If both start together, they collide.')+'</p>'},'Kind of link')});

/* ---------- 5 ten times faster ---------- */
function ch4_raceHtml(rows){return '<div class="ch4-race">'+rows.map(function(r){var t=ch4_E.txTime(r.bits,r.mbps),L=ch4_E.maxLength(r.mbps,r.bits);function w(q){return 'calc((100% - 150px) * '+q+')'}
    return '<div class="r" data-ln="rt:'+r.id+'"><b>'+r.name+'</b><div class="ch4-bar"><i style="width:'+w(t/51.2)+'"></i><span>'+r.bits.toLocaleString('en-US')+' bits last <b>'+(+t.toFixed(3))+' μs</b></span></div><div class="ch4-bar"><i class="len" style="width:'+w(L/2500)+'"></i><span>network up to <b>'+L+' m</b></span></div></div>'}).join('')+'</div>'}
var ch4_R={10:{id:'10',name:'10 Mbps, Standard Ethernet',mbps:10,bits:512},100:{id:'100',name:'100 Mbps, Fast Ethernet',mbps:100,bits:512},1000:{id:'1000',name:'1 Gbps, Gigabit Ethernet',mbps:1000,bits:512},ext:{id:'ext',name:'1 Gbps with carrier extension',mbps:1000,bits:4096}};
/* three networks at the moment A has sent half of its 512 bits, and all of them; the cables are drawn to one scale */
ch4_hook('race',function(h){var R=[{ln:'run:1',name:'10 Mbps, 2500 m',T:25.6,D:51.2},{ln:'run:2',name:'100 Mbps, 2500 m',T:25.6,D:5.12,late:['A has finished. The signal is only a fifth of the way.','t-hit']},{ln:'run:3',name:'100 Mbps, 250 m',T:2.56,D:5.12,len:.1}];
  ch4_moments(h,'A 512-bit frame on three networks',[['Half of the bits sent',.5],['Last bit sent',1]],1,'How much of its frame A has sent',function(s,W,f){var y=0;R.forEach(function(r){var q=Object.assign({bits:512},r),us=+(r.D*f).toFixed(2);q.name=r.name+': after '+us+' μs';y=ch4_run(s,W,y,q,r.D*f)});return y})});
ch4_hook('race2',function(h){ch4_html(h,ch4_raceHtml([ch4_R[10],ch4_R[100],ch4_R[1000],ch4_R.ext]),600)});
/* the same 8 bits at 100 Mbps: in Manchester, then through 4B/5B and one level per bit */
ch4_hook('enc',function(h){var bits='00001110',five=K.use('net-line').enc4b5b({bits:bits}).bits,Kt=window.FIGK,cur=0,say,F=ch4_NS.shell(h,{max:600},'');
  function mlt(b){var S=[0,1,0,-1],p=0;return b.split('').map(function(c){if(c==='1')p=(p+1)%4;return S[p]})}function nrzi(b){var l=-1;return b.split('').map(function(c){if(c==='1')l=-l;return l})}
  function man(b){var r=[];b.split('').forEach(function(c){r.push(c==='1'?-1:1,c==='1'?1:-1)});return r}
  var G=ch4_NS.stage(F.root,{title:'00001110 in Manchester takes 16 signal levels; after 4B/5B it takes 10',max:600},function(s,W){var x0=8,w=W-16,y=0;
    function head(b,y,ln,fill,grp){var g=Kt.el('g',{'data-ln':ln},s),u=w/b.length;b.split('').forEach(function(c,i){Kt.el('rect',{x:x0+i*u,y:y,width:u,height:28,'class':'box',style:'fill:var(--fk-'+(Math.floor(i/grp)%2?fill+'-fill':'paper')+')'},g);Kt.text(g,x0+(i+.5)*u,y+20,c,'b','middle')})}
    function wave(L,y,ln,c){var g=Kt.el('g',{'data-ln':ln},s),u=w/L.length,d='';for(var i=0;i<=L.length;i++)Kt.el('path',{d:'M'+(x0+i*u)+' '+(y-4)+'v52','class':'lead',style:'stroke-dasharray:2 4'},g);L.forEach(function(v,i){var Y=y+22-v*18;d+=(i?'V':'M'+x0+' ')+Y+'H'+(x0+(i+1)*u)});Kt.el('path',{d:d,style:'fill:none;stroke:var(--fk-'+c+');stroke-width:2.8;stroke-linejoin:round'},g)}
    Kt.text(s,x0,y+15,'8 bits of data, 80 ns at 100 Mbps','b');head(bits,y+24,'en:data','a',4);
    Kt.text(s,x0,y+82,'Manchester: 16 levels','b');wave(man(bits),y+98,'en:man','hit');
    Kt.text(s,x0,y+178,'4B/5B: 10 bits in the same 80 ns','b');head(five,y+187,'en:125','a',5);
    Kt.text(s,x0,y+245,(cur?'NRZ-I':'MLT-3')+': 10 levels','b');wave(cur?nrzi(five):mlt(five),y+261,'en:code','ok');return y+318});
  say=ch4_NS.low(F.root);ch4_NS.bar(F.root,['Copper','Fiber'],0,function(i){cur=i;G.redraw();say.innerHTML='<p class="net-switch-say wide" data-ln="en:name" aria-live="polite">'+(i?'<b>100Base-FX</b>: two fibers, 185 m.':'<b>100Base-TX</b>: two pairs of Category 5 UTP or shielded pair, 100 m.')+'</p>'},'Cable')});
ch4_hook('giga',function(h){ch4_ruler(h,{title:'The four gigabit cables and how far each reaches',lo:10,hi:6000,open:2,pick:[['20 m',20],['90 m',90],['400 m',400],['3 km',3000]],rows:[['1000Base-CX','shielded copper',25],['1000Base-T','four pairs, Category 5',100],['1000Base-SX','fiber, short wave',550],['1000Base-LX','fiber, long wave',5000]]})});
ch4_hook('teng',function(h){ch4_ruler(h,{title:'The 10 Gigabit fibers and how far each reaches',lo:100,hi:50000,open:2,pick:[['200 m',200],['8 km',8000],['25 km',25000]],rows:[['10GBase-SR','short wave, 64B/66B',300],['10GBase-LR','long wave, 64B/66B',10000],['10GBase-EW','over SONET',40000],['10GBase-X4','300 m to 10 km, 8B/10B',10000]]})});
ch4_hook('gen',function(h){var R=[['Standard','10 Mbps',10],['Fast','100 Mbps',100],['Gigabit','1 Gbps',1000],['10 Gigabit','10 Gbps',10000]];function row(n,c,k){return '<tr'+(k?' class="'+k+'"':'')+'><td>'+n+'</td>'+c.map(function(q){return '<td>'+q+'</td>'}).join('')+'</tr>'}
  ch4_html(h,'<div class="ch4-wrap"><table class="ch4-t"><thead><tr><th></th>'+R.map(function(r){return '<th>'+r[0]+'</th>'}).join('')+'</tr></thead><tbody>'+row('Rate',R.map(function(r){return r[1]}))+
   row('512-bit frame lasts',R.map(function(r){return +(512/r[2]).toFixed(4)+' μs'}))+row('Length with CSMA/CD',['2500 m','250 m','25 m','<span class="gone">not used</span>'])+row('Code on the wire',['Manchester','4B/5B, then MLT-3 or NRZ-I','8B/10B, then NRZ','64B/66B'])+
   row('Address',['48 bits','48 bits','48 bits','48 bits'],'kept')+row('Frame',['64 to 1518','64 to 1518','64 to 1518','64 to 1518'],'kept')+'</tbody></table></div>',680)});
ch4_hook('topo',function(h){var c=ch4_sub(h,'ch4-topos',4);function hosts(p,n,x0,gap,y){var r=[];for(var i=0;i<n;i++)r.push({id:p+i,x:x0+i*gap,y:y,label:''});return r}
  function star(p,n){return function(i){return {a:p,b:n+i}}}
  ch4_NS.topo(c[0],{w:190,h:150,max:230,margin:'0',title:'Point to point',nodes:hosts('p',2,35,120,56).map(function(n){n.ln='tp:p2p';return n}),links:[{a:'p0',b:'p1',ln:'tp:p2p'}],notes:[{x:95,y:138,t:'point-to-point',c:'b'}]});
  ch4_NS.topo(c[1],{w:280,h:150,max:340,margin:'0',title:'A star',nodes:[{id:'S',t:'switch',x:140,y:26,label:'Switch',ln:'tp:star'}].concat(hosts('a',3,60,80,92)),links:[0,1,2].map(function(i){return {a:'S',b:'a'+i,ln:'tp:star'}}),notes:[{x:140,y:138,t:'star',c:'b'}]});
  [2,3].forEach(function(k){c[k].style.gridColumn='1 / -1';var tr=k===3,y=tr?66:0,nodes=[{id:'S1',t:'switch',x:130,y:28+y,label:'Switch',ln:tr?'tp:tree':'tp:two'},{id:'S2',t:'switch',x:390,y:28+y,label:'Switch',ln:tr?'tp:tree':'tp:two'}].concat(hosts('b',3,60,70,92+y),hosts('d',3,320,70,92+y)),links=[0,1,2].map(function(i){return {a:'S1',b:'b'+i}}).concat([0,1,2].map(function(i){return {a:'S2',b:'d'+i}}));
   if(tr){nodes.push({id:'T',t:'switch',x:260,y:24,label:'Switch',ln:'tp:tree'});links.push({a:'T',b:'S1',ln:'tp:tree'},{a:'T',b:'S2',ln:'tp:tree'})}else links.push({a:'S1',b:'S2',ln:'tp:two'});
   ch4_NS.topo(c[k],{w:520,h:(tr?206:140),max:560,margin:'0',title:tr?'A hierarchy of stars':'Two stars',nodes:nodes,links:links,notes:[{x:260,y:tr?200:134,t:tr?'hierarchy of stars':'two stars',c:'b'}]})})});
