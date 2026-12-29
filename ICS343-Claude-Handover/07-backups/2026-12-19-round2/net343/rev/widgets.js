/* ICS 343 midterm revision: figures. Networks and the graph stage from systems/net-switch, UDP bytes from systems/net-small;
   rev_ladder is the one time-sequence drawing used for every exchange. At most one control per figure. */
var rev_NS=K.use('net-switch');
if(!document.getElementById('rev-css')){var rev_st=document.createElement('style');rev_st.id='rev-css';rev_st.textContent=[
/* time ladder: note | line | note */
'.rev-lad{max-width:600px;margin:0 auto;font:400 15px/1.3 var(--fk-f-label,system-ui);color:var(--fk-ink,inherit)}',
'.rev-lad>div{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2.3fr) minmax(0,1fr);align-items:stretch}',
'.rev-lad .e b{font-weight:700;font-size:15.5px;text-align:center}.rev-lad .e>span{display:flex;justify-content:space-between;grid-column:2;margin:0 -44px;padding:0 0 6px}.rev-lad .e b{width:88px}',
'.rev-lad .m{border:solid var(--fk-ink2,currentColor);border-width:0 2px;padding:2px 0 2px;position:relative;text-align:center}',
'.rev-lad .m>b{display:block;font-weight:600;padding:0 8px;overflow-wrap:anywhere}.rev-lad .m>small{display:block;font-size:14px;padding:0 8px;color:var(--fk-ink2,inherit)}',
'.rev-lad svg{display:block;width:100%;height:9px;overflow:visible}.rev-lad svg path{fill:none;stroke:var(--fk-ink,currentColor);stroke-width:1.8;vector-effect:non-scaling-stroke}',
'.rev-lad .m i{position:absolute;bottom:0;width:0;height:0;border:5px solid transparent}.rev-lad .r i{right:0;border-left:10px solid var(--fk-ink,currentColor);border-right:0}.rev-lad .l i{left:0;border-right:10px solid var(--fk-ink,currentColor);border-left:0}',
'.rev-lad .m em{position:absolute;bottom:-5px;font:700 15px/1.2 var(--fk-f-label,system-ui);color:var(--fk-hit,#b3261e)}.rev-lad .r em{left:61%}.rev-lad .l em{right:61%}',
'.rev-lad .d svg path{stroke:var(--fk-a,currentColor);stroke-width:3}.rev-lad .d>b{color:var(--fk-a,inherit)}.rev-lad .d.r i{border-left-color:var(--fk-a)}.rev-lad .d.l i{border-right-color:var(--fk-a)}',
'.rev-lad .g svg path{stroke:var(--fk-ok,currentColor);stroke-width:3}.rev-lad .g>b{color:var(--fk-ok,inherit)}.rev-lad .g.r i{border-left-color:var(--fk-ok)}.rev-lad .g.l i{border-right-color:var(--fk-ok)}',
'.rev-lad .x svg path{stroke:var(--fk-hit,currentColor);stroke-width:2.4;stroke-dasharray:6 4}.rev-lad .x>b{color:var(--fk-hit,inherit)}',
'.rev-lad .n{font-size:14px;line-height:1.3;color:var(--fk-ink2,inherit);align-self:end;padding:0 8px 1px}.rev-lad .n:first-child{text-align:right}.rev-lad .n b{color:var(--fk-ink,inherit)}',
'.rev-lad .gap .m{border-style:dotted;padding:5px 8px;font-size:14px;color:var(--fk-ink2,inherit)}.rev-lad .gap .m b{display:inline;padding:0;color:var(--fk-ink,inherit)}',
/* layers */
'.rev-env{display:grid;gap:9px;max-width:600px;margin:0 auto;font:400 15px/1.3 var(--fk-f-label);color:var(--fk-ink)}.rev-env>div{display:grid;grid-template-columns:92px minmax(0,1fr) 128px;gap:10px;align-items:center}.rev-env .nm{font-weight:700}.rev-env .ad small{display:block;font-size:14px;color:var(--fk-ink2)}',
'.rev-env .br{display:flex;height:38px}.rev-env .br span{border:1.5px solid var(--fk-ink);margin-left:-1.5px;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:14px;flex:none;width:34px;background:var(--fk-paper);box-sizing:border-box}.rev-env .br .da{flex:0 1 40%;min-width:0;background:var(--fk-a-fill)}.rev-env .br .nw{background:var(--fk-mark)}.rev-env .br .bits{flex:1 1 auto;width:auto;font:500 14px/1 var(--fk-f-mono);white-space:nowrap;overflow:hidden}',
'.rev-note{font:400 15px/1.45 var(--fk-f-label);color:var(--fk-ink);text-align:center;max-width:54ch;margin:10px auto 0}',
'.rev-steps{font:400 15px/1.5 var(--fk-f-label);color:var(--fk-ink);margin:0 auto;max-width:430px;width:100%;padding-left:24px}.rev-steps li{margin:1px 0}',
'.rev-two{display:grid;gap:14px}.rev-four{display:grid;grid-template-columns:1fr 1fr;gap:14px}.rev-lab{font:600 15px/1.4 var(--fk-f-label);color:var(--fk-ink);text-align:center;margin:0 0 5px}',
'.rev-msg{font:500 15px/1.6 var(--fk-f-mono);color:var(--fk-ink);border:1.5px solid var(--fk-hair);border-radius:8px;max-width:520px;margin:0 auto;overflow:hidden;background:var(--fk-paper)}.rev-msg div{padding:3px 14px;overflow-wrap:anywhere}.rev-msg .f{background:var(--fk-a-fill);font-weight:600}.rev-msg .bl{color:var(--fk-ink2);font:400 14px/1.6 var(--fk-f-label)}.rev-msg .bo{border-top:1.5px solid var(--fk-hair);font:400 15px/1.5 var(--fk-f-label);padding:10px 14px}',
/* hosts, ports */
'.rev-host{display:grid;grid-template-columns:1fr 1fr;gap:14px;max-width:580px;margin:0 auto 16px}.rev-host>div{border:1.5px solid var(--fk-ink);border-radius:9px;padding:10px 12px;font:400 15px/1.4 var(--fk-f-label);color:var(--fk-ink);background:var(--fk-paper);min-width:0}.rev-host b{display:block}.rev-host .ad{font:500 15px/1.5 var(--fk-f-mono)}.rev-host p{margin:6px 0 0;padding:5px 8px;border:1.5px solid var(--fk-hair);border-radius:6px;display:flex;justify-content:space-between;gap:8px;font-size:15px}.rev-host p.on{border-color:var(--fk-a);background:var(--fk-a-fill);font-weight:600}.rev-host code{white-space:nowrap;font:600 15px/1.4 var(--fk-f-mono);background:none;border:0;padding:0;color:inherit}',
'.rev-code{font:500 14.5px/1.6 var(--fk-f-mono);color:var(--fk-ink);text-align:center;margin:0 0 18px;overflow-wrap:anywhere}',
'.rev-rng{display:flex;max-width:580px;margin:0 auto;font:400 14px/1.35 var(--fk-f-label);color:var(--fk-ink)}.rev-rng>div{border:1.5px solid var(--fk-ink);margin-left:-1.5px;padding:7px 8px;text-align:center;flex:1 1 0;min-width:0;background:var(--fk-paper)}.rev-rng b{display:block}.rev-rng .on{background:var(--fk-a-fill)}',
/* window, buffer */
'.rev-win{display:flex;justify-content:center;max-width:580px;margin:34px auto 0}.rev-win>span{flex:0 1 52px;height:46px;border:1.5px solid var(--fk-hair);margin-left:-1.5px;display:flex;align-items:center;justify-content:center;font:600 18px/1 var(--fk-f-mono);color:var(--fk-ink);position:relative;background:var(--fk-paper);box-sizing:border-box;min-width:0}.rev-win>span.ak{color:var(--fk-ink2)}.rev-win>span.ou{background:var(--fk-a-fill)}.rev-win>span.ca{background:var(--fk-ok-fill)}.rev-win>span.w{border-top:4px solid var(--fk-ink);border-bottom:4px solid var(--fk-ink)}.rev-win>span.w0{border-left:4px solid var(--fk-ink)}.rev-win>span.w1{border-right:4px solid var(--fk-ink)}.rev-win sup{position:absolute;top:-30px;font:700 17px/1 var(--fk-f-label);color:var(--fk-ink);white-space:nowrap}',
'.rev-leg{display:grid;grid-template-columns:auto 1fr;gap:6px 10px;max-width:420px;margin:20px auto 0;font:400 15px/1.35 var(--fk-f-label);color:var(--fk-ink);align-items:center}.rev-leg i{width:26px;height:20px;border:1.5px solid var(--fk-hair);box-sizing:border-box}.rev-leg i.ou{background:var(--fk-a-fill)}.rev-leg i.ca{background:var(--fk-ok-fill)}.rev-leg i.wi{border:3px solid var(--fk-ink)}',
'.rev-buf{display:grid;gap:13px;max-width:560px;margin:0 auto;font:400 15px/1.35 var(--fk-f-label);color:var(--fk-ink)}.rev-buf .hd{display:flex;justify-content:space-between;gap:10px;margin:0 0 4px}.rev-buf .bx{display:flex;height:34px;border:1.5px solid var(--fk-ink)}.rev-buf .bx span{display:flex;align-items:center;justify-content:center;font-size:14px;min-width:0;box-sizing:border-box}.rev-buf .fu{background:var(--fk-a-fill);border-right:1.5px solid var(--fk-ink);font-weight:600;white-space:nowrap}',
/* Base64 */
'.rev-b64{display:grid;gap:3px;max-width:560px;margin:0 auto;font:500 15px/1.3 var(--fk-f-mono);color:var(--fk-ink)}.rev-b64 .rw{display:grid;grid-template-columns:repeat(12,minmax(0,1fr))}.rev-b64 .rw>span{border:1.5px solid var(--fk-hair);margin:0 0 0 -1.5px;padding:8px 2px;text-align:center;min-width:0;background:var(--fk-paper)}.rev-b64 .by>span{grid-column:span 4}.rev-b64 .gr>span{grid-column:span 3}.rev-b64 .rw>.in{background:var(--fk-a-fill)}.rev-b64 .rw>.out{background:var(--fk-mark);font-weight:700;font-size:18px}.rev-b64 .rw>.no{color:var(--fk-ink2);border-style:dashed;background:none}.rev-b64 p{font:600 14px/1.4 var(--fk-f-label);color:var(--fk-ink2);margin:9px 0 2px}.rev-b64 u{text-decoration:none;color:var(--fk-hit);font-weight:700}',
'@media (max-width:560px){.rev-env>div{grid-template-columns:76px minmax(0,1fr) 92px;gap:6px}.rev-env .br span{width:24px;font-size:13px}.rev-lad>div{grid-template-columns:minmax(0,1.05fr) minmax(0,2fr) minmax(0,1.05fr)}.rev-lad .n{padding:0 5px;font-size:13.5px}.rev-host{gap:8px}.rev-host>div{padding:8px}.rev-b64 .rw{font-size:13px}.rev-msg{font-size:13.5px}.rev-two,.rev-four{grid-template-columns:minmax(0,1fr)}}'
].join('\n');document.head.appendChild(rev_st)}

function rev_h(id){return document.getElementById('rev-'+id)}
function rev_hook(name,fn){AFTER['rev_'+name]=function(){var h=rev_h(name);if(h)fn(h)}}
function rev_html(h,html,max){return rev_NS.shell(h,{max:max||600},html)}
function rev_states(h,S,open,name,max){var F=rev_NS.shell(h,{max:max||600},''),d=document.createElement('div');F.root.appendChild(d);rev_NS.bar(F.root,S.map(function(s){return s[0]}),open||0,function(i){d.innerHTML=S[i][1]},name);return F}
/* rows: ['r'|'l', label, {s:small line, c:'d' data|'g' good|'', lost, ln:left note, rn:right note}] or ['gap', text]; r = left to right */
function rev_ladder(L,R,rows){var k=0;return '<div class="rev-lad" role="img" aria-label="Messages between '+L+' and '+R+', time runs downward"><div class="e"><span><b>'+L+'</b><b>'+R+'</b></span></div>'+rows.map(function(r){
  if(r[0]==='gap')return '<div class="gap"><span></span><div class="m">'+r[1]+'</div><span></span></div>';
  var o=r[2]||{},x=r[0]==='r',e=o.lost?58:100;k++;
  return '<div data-ln="r:'+k+'"><div class="n">'+(o.ln||'')+'</div><div class="m '+r[0]+' '+(o.lost?'x':o.c||'')+'"><b>'+r[1]+'</b>'+(o.s?'<small>'+o.s+'</small>':'')+'<svg viewBox="0 0 100 13" preserveAspectRatio="none" aria-hidden="true"><path d="'+(x?'M0 1L'+e+' '+(1+e*.07):'M100 1L'+(100-e)+' '+(1+e*.07))+'"/></svg>'+(o.lost?'<em>✕ lost</em>':'<i></i>')+'</div><div class="n">'+(o.rn||'')+'</div></div>'}).join('')+'</div>'}

/* ---------- 1 across the network ---------- */
function rev_ring(n,cx,cy,rx,ry){var a=[];for(var i=0;i<n;i++){var t=-Math.PI/2+i*2*Math.PI/n;a.push({id:'d'+i,x:Math.round(cx+rx*Math.cos(t)),y:Math.round(cy+ry*Math.sin(t)),label:''})}return a}
function rev_hosts(h,cls,n){h.innerHTML='<div class="'+cls+'">'+new Array(n+1).join('<div></div>')+'</div>';var p=h.closest('.panel');if(p)p.classList.add('fk-bare');return h.firstChild.children}
rev_hook('topos',function(h){var c=rev_hosts(h,'rev-four',4),N=rev_ring(6,120,82,84,58),L=[],i,j;
  for(i=0;i<6;i++)for(j=i+1;j<6;j++)L.push({a:'d'+i,b:'d'+j,ln:'tp:mesh'});
  function T(k,title,nodes,links,note){rev_NS.topo(c[k],{w:240,h:196,max:280,title:title,nodes:nodes,links:links,notes:[{x:120,y:188,t:note,c:'b'}]})}
  T(0,'Full mesh',N,L,'full mesh: 15 links');
  T(1,'Star',N.concat([{id:'c',t:'switch',x:120,y:82,label:'',ln:'tp:star'}]),N.map(function(n){return {a:'c',b:n.id,ln:'tp:star'}}),'star: 6 links');
  T(2,'Ring',N,N.map(function(n,i){return {a:'d'+i,b:'d'+(i+1)%6,ln:'tp:ring'}}),'ring: 6 links');
  var B=[{id:'b',t:'bus',x:120,y:85,w:220,label:'',grow:1,ln:'tp:bus'}];for(i=0;i<6;i++)B.push({id:'d'+i,x:40+(i%3)*80,y:i<3?38:134,label:''});
  T(3,'Bus',B,B.slice(1).map(function(n){return {a:n.id,b:'b',ln:'tp:bus'}}),'bus: one shared cable')});
rev_hook('switching',function(h){var c=rev_hosts(h,'rev-two',2);
  rev_NS.topo(c[0],{w:540,h:170,max:580,title:'Circuit switching: a path from A to D is reserved',nodes:[{id:'A',x:45,y:40},{id:'B',x:45,y:122},{id:'S1',t:'switch',x:190,y:80,label:'switch'},{id:'S2',t:'switch',x:350,y:80,label:'switch'},{id:'D',x:495,y:40},{id:'E',x:495,y:122}],
    links:[{a:'A',b:'S1',cls:'in'},{a:'B',b:'S1',cls:'dim'},{a:'S1',b:'S2',cls:'in'},{a:'S2',b:'D',cls:'in'},{a:'S2',b:'E',cls:'dim'}],notes:[{x:270,y:22,t:'circuit: reserved for A and D',c:'b'}]});
  rev_NS.topo(c[1],{w:540,h:176,max:580,title:'Packet switching: packets of A and B share one link',nodes:[{id:'A',x:45,y:44},{id:'B',x:45,y:126},{id:'R1',t:'router',x:170,y:84},{id:'R2',t:'router',x:370,y:84},{id:'D',x:495,y:44},{id:'E',x:495,y:126}],
    links:[{a:'A',b:'R1'},{a:'B',b:'R1'},{a:'R1',b:'R2'},{a:'R2',b:'D'},{a:'R2',b:'E'}],notes:[{x:270,y:22,t:'packets: every link is shared',c:'b'},{x:270,y:72,t:'A B A A B',c:'b'},{x:270,y:112,t:'in turn',c:'s'}]})});
function rev_wrapHtml(){var R=[['Application',[],'message',''],['Transport',['H4'],'segment','port numbers'],['Network',['H3','H4'],'datagram','IP addresses'],['Data link',['H2','H3','H4'],'frame','link-layer addresses'],['Physical',[],'bits','']];
  return '<div class="rev-env">'+R.map(function(r,i){var b=i===4?'<span class="bits">0100111010110010110</span>':r[1].map(function(x,k){return '<span'+(k?'':' class="nw"')+'>'+x+'</span>'}).join('')+'<span class="da">message</span>'+(i===3?'<span class="nw">T2</span>':'');
    return '<div data-ln="l:'+(5-i)+'"><span class="nm">'+r[0]+'</span><div class="br">'+b+'</div><span class="ad">'+r[2]+(r[3]?'<small>'+r[3]+'</small>':'')+'</span></div>'}).join('')+'</div>'}
rev_hook('wrap',function(h){rev_html(h,rev_wrapHtml()+'<p class="rev-note">H4, H3, H2: the header each layer adds. T2: the trailer.</p><p class="rev-note">The older OSI model has seven layers. It splits two off the application layer: presentation (translation, encryption, compression) and session (synchronization).</p>')});

/* ---------- 2 finding the server ---------- */
rev_hook('tree',function(h){var F=rev_NS.shell(h,{max:580},''),K2=window.FIGK;
  rev_NS.stage(F.root,{title:'The tree of names with three zones: the root, com, and besttoys.com',max:580},function(s,W){var k=W/560;
    function X(x){return x*k}
    function ln(a,b,c,d){K2.el('path',{d:'M'+X(a)+' '+b+'L'+X(c)+' '+d,'class':'w'},s)}
    function box(y,hh,id,t,c){var g=K2.el('g',{'data-ln':id},s);K2.el('rect',{x:3,y:y,width:W-6,height:hh,rx:12,style:'fill:var(--fk-'+c+'-fill);stroke:var(--fk-'+c+');stroke-width:1.8;stroke-dasharray:7 5'},g);K2.text(g,W-14,y+hh-12,t,'s','end')}
    box(6,66,'z:root','zone: root server','a');box(96,66,'z:com','zone: com server','b');box(186,136,'z:shop','zone: shop\'s server','ok');
    ln(170,44,100,118);ln(170,44,250,118);ln(100,138,100,208);ln(100,232,60,272);ln(100,232,170,272);
    function nd(x,y,t){K2.text(s,X(x),y,t,'b ko','middle')}
    nd(170,38,'root');nd(100,132,'com');nd(250,132,'org');nd(100,226,'besttoys');nd(60,290,'www');nd(170,290,'mail');
    return 328})});
var rev_REC=['The laptop asks the local server','The local server asks the root server','The root server asks the com server','The com server asks the shop\'s server','The shop\'s server answers com with the address','com passes the answer to the root server','The root server passes it to the local server','The local server tells the laptop'],
 rev_ITE=['The laptop asks the local server','The local server asks the root server','Root server: ask the com server','The local server asks the com server','com server: ask the shop\'s server','The local server asks the shop\'s server','The shop\'s server answers with the address','The local server tells the laptop'];
function rev_li(L){return '<ol class="rev-steps">'+L.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ol>'}
function rev_dnsNodes(){return [{id:'C',x:40,y:188,label:'laptop'},{id:'L',t:'server',x:180,y:184,label:'local'},{id:'R',t:'server',x:270,y:34,label:'root'},{id:'T',t:'server',x:420,y:82,label:'com'},{id:'S',t:'server',x:520,y:184,label:'shop'}]}
function rev_dnsState(rec){return rec?{label:'Recursive',links:[{a:'C',b:'L',cls:'in'},{a:'L',b:'R',cls:'in'},{a:'R',b:'T',cls:'in'},{a:'T',b:'S',cls:'in'}],notes:[{x:110,y:174,t:'1, 8',c:'b'},{x:204,y:104,t:'2, 7',c:'b'},{x:350,y:46,t:'3, 6',c:'b'},{x:492,y:126,t:'4, 5',c:'b'}],html:rev_li(rev_REC)}:
  {label:'Iterative',links:[{a:'C',b:'L',cls:'in'},{a:'L',b:'R',cls:'ok'},{a:'L',b:'T',cls:'ok'},{a:'L',b:'S',cls:'ok'}],notes:[{x:110,y:174,t:'1, 8',c:'b'},{x:204,y:104,t:'2, 3',c:'b'},{x:312,y:112,t:'4, 5',c:'b'},{x:370,y:176,t:'6, 7',c:'b'}],html:rev_li(rev_ITE)}}
rev_hook('resolve',function(h){rev_NS.topo(h,{w:560,h:226,max:580,title:'A name lookup through local, root, com and shop servers; numbers give the order of the messages',nodes:rev_dnsNodes(),links:[],states:[rev_dnsState(true),rev_dnsState(false)],open:0,name:'Kind of resolution'})});
rev_hook('udp',function(h){K.use('net-small').figure(h,{show:'udp',hex:'CB84 0035 002A 9C3F',max:520})});

/* ---------- 3 connect and ask ---------- */
rev_hook('sockets',function(h){rev_html(h,'<div class="rev-host"><div><b>Laptop (client)</b><span class="ad">192.0.2.15</span><p class="on" data-ln="pt:52100"><span>browser</span><code>52100</code></p><p><span>mail program</span><code>52733</code></p></div><div data-ln="sv"><b>Shop (server)</b><span class="ad">203.0.113.80</span><p class="on" data-ln="pt:80"><span>web server</span><code>80</code></p><p><span>mail server</span><code>25</code></p></div></div>'+
  '<p class="rev-lab">In Python, the browser would create its socket like this</p><p class="rev-code">s = socket.socket(socket.<span data-ln="c:af">AF_INET</span>, socket.<span data-ln="c:st">SOCK_STREAM</span>)</p>'+
  '<p class="rev-lab">The three ranges of port numbers</p><div class="rev-rng"><div data-ln="pr:0" class="on"><b>well-known</b>0 to 1023</div><div data-ln="pr:1"><b>registered</b>1024 to 49,151</div><div data-ln="pr:2" class="on"><b>dynamic or private</b>49,152 to 65,535</div></div>')});
var rev_OPEN=[['r','SYN',{s:'seq 8000',ln:'starts',rn:'was waiting'}],['l','SYN + ACK',{s:'seq 15,000, ack 8001'}],['r','ACK',{s:'seq 8001, ack 15,001',ln:'open',rn:'open'}]],
 rev_CLOSE=[['r','FIN',{s:'seq 8500',ln:'nothing more to send'}],['l','ACK',{s:'ack 8501'}],['gap','the server may still send data here'],['l','FIN',{s:'seq 17,000',rn:'done too'}],['r','ACK',{s:'ack 17,001',ln:'closed',rn:'closed'}]];
rev_hook('open',function(h){rev_states(h,[['Open',rev_ladder('Laptop','Server',rev_OPEN)+'<p class="rev-note">seq: the number of this segment. ack: the number expected next.</p>'],['Close',rev_ladder('Laptop','Server',rev_CLOSE)+'<p class="rev-note">The numbers have grown meanwhile, because data was sent.</p>']],0,'Opening or closing')});
rev_hook('http',function(h){rev_html(h,'<p class="rev-lab">Request, from the browser</p><div class="rev-msg"><div class="f" data-ln="h:req">GET /index.html HTTP/1.1</div><div data-ln="h:hdr">Host: www.besttoys.com</div><div data-ln="h:hdr">Accept: text/html</div><div class="bl">(empty line)</div></div>'+
  '<p class="rev-lab" style="margin-top:18px">Response, from the server</p><div class="rev-msg"><div class="f" data-ln="h:sts">HTTP/1.1 200 OK</div><div>Content-Type: text/html</div><div>Content-Length: 2048</div><div class="bl">(empty line)</div><div class="bo" data-ln="h:body">the page: 2048 bytes of HTML</div></div>')});
var rev_NP=[['gap','<b>connection 1:</b> handshake'],['r','GET the page',{c:'d'}],['l','response',{c:'g'}],['gap','the server closes'],['gap','<b>connection 2:</b> handshake'],['r','GET the picture',{c:'d'}],['l','response',{c:'g'}],['gap','the server closes']],
 rev_PE=[['gap','<b>connection 1:</b> handshake'],['r','GET the page',{c:'d'}],['l','response',{c:'g'}],['r','GET the picture',{c:'d'}],['l','response',{c:'g'}],['gap','stays open for more requests']];
rev_hook('conn',function(h){rev_states(h,[['Nonpersistent',rev_ladder('Browser','Server',rev_NP)],['Persistent',rev_ladder('Browser','Server',rev_PE)]],0,'Kind of connection')});

/* ---------- 4 when a packet is lost ---------- */
rev_hook('win',function(h){var c=['ak','ak','ou','ou','ou','ca','','','',''],s='';c.forEach(function(k,i){var w=i>1&&i<6;s+='<span class="'+k+(w?' w':'')+(i===2?' w0':'')+(i===5?' w1':'')+'" data-ln="'+(k==='ou'?'w:out':k==='ca'?'w:can':'w:n')+(w?' w:win':'')+(i===2?' w:sf':'')+(i===5?' w:sn':'')+'">'+(i===2?'<sup>S<sub>f</sub></sup>':i===5?'<sup>S<sub>n</sub></sup>':'')+(i%8)+'</span>'});
  rev_html(h,'<div class="rev-win">'+s+'</div><div class="rev-leg"><i class="wi"></i><span>the window, 4 packets wide</span><i></i><span>0 and 1: acknowledged, copies thrown away</span><i class="ou"></i><span>2, 3, 4: sent, waiting for an ACK</span><i class="ca"></i><span>5: may be sent now</span><i></i><span>6, 7, then 0, 1: wait until the window slides</span></div><p class="rev-note">S<sub>f</sub>: the first packet without an ACK, here 2.<br>S<sub>n</sub>: the next packet to send, here 5.</p>')});
var rev_GBN=[['r','packet 0',{c:'d'}],['r','packet 1',{lost:1,ln:'timer runs'}],['l','ACK 1',{c:'g',rn:'0 accepted'}],['r','packet 2',{c:'d',rn:'2 dropped'}],['l','ACK 1',{}],['r','packet 3',{c:'d',rn:'3 dropped'}],['l','ACK 1',{}],['r','packets 1, 2, 3',{c:'d',ln:'<b>time-out</b>',rn:'all accepted'}],['l','ACK 4',{c:'g'}]],
 rev_SR=[['r','packet 0',{c:'d'}],['r','packet 1',{lost:1,ln:'timer of 1 runs'}],['l','ACK 0',{c:'g',rn:'0 accepted'}],['r','packet 2',{c:'d',rn:'2 kept'}],['l','ACK 2',{c:'g'}],['r','packet 3',{c:'d',rn:'3 kept'}],['l','ACK 3',{c:'g'}],['r','packet 1',{c:'d',ln:'<b>time-out</b> of 1',rn:'delivers 1, 2, 3'}],['l','ACK 1',{c:'g'}]],
 rev_TCP=[['r','501 to 600',{c:'d'}],['r','601 to 700',{c:'d'}],['l','ACK 701',{c:'g',rn:'all in order'}],['r','701 to 800',{lost:1,ln:'timer runs'}],['r','801 to 900',{c:'d',rn:'kept, after a gap'}],['l','ACK 701',{s:'the same number again'}],['r','701 to 800',{c:'d',ln:'<b>time-out</b>',rn:'gap filled'}],['l','ACK 901',{c:'g'}]];
rev_hook('gbn',function(h){rev_html(h,rev_ladder('Sender','Receiver',rev_GBN))});
rev_hook('sr',function(h){rev_html(h,rev_ladder('Sender','Receiver',rev_SR))});
rev_hook('tcp',function(h){rev_html(h,rev_ladder('Sender','Receiver',rev_TCP))});

/* ---------- 5 not too fast ---------- */
rev_hook('flow',function(h){var R=[[0,'empty at the start'],[200,'200 bytes arrive'],[400,'300 arrive, 100 are read'],[200,'200 are read']];
  rev_html(h,'<div class="rev-buf">'+R.map(function(r,i){var f=800-r[0];return '<div data-ln="b:'+(i+1)+'"><div class="hd"><span>'+(i+1)+'. '+r[1]+'</span><b>rwnd = '+f+'</b></div><div class="bx">'+(r[0]?'<span class="fu" style="width:'+r[0]/8+'%">'+r[0]+' waiting</span>':'')+'<span style="width:'+f/8+'%">'+f+' free</span></div></div>'}).join('')+'</div><p class="rev-note">The receiving buffer of the laptop, 800 bytes, after each event</p>')});
/* cwnd round by round: the rule behind the graph, checked in _verify/keys.js */
function rev_cwndRun(o){var c=o.cwnd||1,th=o.ssthresh,out=[{t:0,c:c,th:th}],fr=0;for(var t=1;t<=o.rounds;t++){
   if(fr){c+=fr;fr++;out.push({t:t,c:c,th:th});if(fr===3){c=th;out.push({t:t,c:c,th:th});fr=0}}
   else{c=c<th?Math.min(2*c,th):c+1;out.push({t:t,c:c,th:th})}
   var e=(o.events||{})[t];if(e){th=Math.max(2,Math.floor(c/2));if(e==='dup'&&o.reno){c=th+3;fr=1}else c=1;out.push({t:t,c:c,th:th,ev:e})}}return out}
rev_hook('cwnd',function(h){var F=rev_NS.shell(h,{max:600},''),K2=window.FIGK,reno=false,g=rev_NS.stage(F.root,{title:'The congestion window, round trip by round trip',max:600},function(s,W){
    var D=rev_cwndRun({ssthresh:16,rounds:20,events:{3:'to',13:'dup'},reno:reno}),x0=34,y0=290,sx=(W-x0-12)/20,sy=15.5,v,t;function X(t){return x0+t*sx}function Y(c){return y0-c*sy}
    for(v=0;v<=16;v+=2){K2.el('path',{d:'M'+x0+' '+Y(v)+'H'+X(20),'class':'w',style:'stroke:var(--fk-hair);stroke-width:1'},s);if(v%4===0)K2.text(s,x0-8,Y(v)+5,String(v),'s','end')}
    for(t=0;t<=20;t+=(W<430?5:2))K2.text(s,X(t),y0+20,String(t),'s','middle');K2.text(s,(x0+X(20))/2,y0+42,'round trips','s','middle');K2.text(s,4,18,'cwnd (MSS)','s');
    var tg=K2.el('g',{'data-ln':'g:th'},s);[[0,3,16],[3,13,4],[13,20,6]].forEach(function(q){K2.el('path',{d:'M'+X(q[0])+' '+Y(q[2])+'H'+X(q[1]),style:'fill:none;stroke:var(--fk-b);stroke-width:2.4;stroke-dasharray:7 4'},tg)});
    K2.text(tg,X(3)+6,Y(16)+5,'ssthresh 16','s ko');K2.text(tg,X(8),Y(4)+18,'ssthresh 4','s ko');K2.text(tg,X(20),Y(6)+18,'ssthresh 6','s ko','end');
    function P(a,b,ln,c){var d='',q=D.slice(a,b+1);q.forEach(function(z,i){d+=(i?'L':'M')+X(z.t)+' '+Y(z.c)});var G=K2.el('g',{'data-ln':ln},s);K2.el('path',{d:d,'class':'w '+c},G);q.forEach(function(z){K2.el('circle',{cx:X(z.t),cy:Y(z.c),r:3.6,style:'fill:var(--fk-ink)'},G)})}
    var i3=0,i13=0;D.forEach(function(z,i){if(z.ev==='to')i3=i;if(z.ev==='dup')i13=i});
    P(0,i3-1,'g:ss','in');P(i3-1,i3,'g:to','hit');P(i3,i3+2,'g:ss','in');P(i3+2,i13-1,'g:ca','ok');P(i13-1,i13,'g:dup','hit');
    var j=i13;if(reno)j=i13+3;else while(D[j].c<6)j++;P(i13,j,reno?'g:dup':'g:ss','in');P(j,D.length-1,'g:ca','ok');
    K2.text(s,X(3),Y(8)-10,'time-out','t-hit ko','middle');K2.text(s,X(W<430?12:13),Y(12)-10,'3 repeated ACKs','t-hit ko','middle');return 340}),say=document.createElement('p');say.className='rev-note';F.root.appendChild(say);
  rev_NS.bar(F.root,['Tahoe','Reno'],0,function(i){reno=!!i;g.redraw();say.innerHTML=i?'<b>Reno</b>, round 13: ssthresh = 12 / 2 = 6. cwnd goes on from 6 + 3 = 9, and drops to 6 when the lost segment is confirmed. From there + 1 per round.':'<b>Tahoe</b>, round 13: ssthresh = 12 / 2 = 6 and cwnd = 1, the same as after a time-out.'},'Version of TCP')});

/* ---------- 6 after the first page ---------- */
rev_hook('visit',function(h){rev_html(h,rev_ladder('Browser','Shop',[['r','GET the first page',{c:'d'}],['l','200 OK',{c:'g',s:'Set-Cookie: 12343',ln:'stores 12343',rn:'opens a file for 12343'}],['r','GET the picture',{c:'d',s:'Cookie: 12343',rn:'the same customer'}],['l','200 OK, the picture',{c:'g',ln:'keeps a copy'}],['gap','the next day'],['r','GET the picture',{c:'d',s:'If-Modified-Since: (date of the copy)'}],['l','304 Not Modified',{c:'g',s:'no body',ln:'uses its copy'}]]))});
function rev_mailFig(hide){var L=hide||['SMTP','SMTP','POP3, IMAP4'];return {w:560,h:186,max:590,title:'Mail path from the shop through two mail servers to the student',nodes:[{id:'U',x:50,y:80,label:'shop'},{id:'M1',t:'server',x:200,y:80,label:'mail server',sub:'of the shop'},{id:'M2',t:'server',x:360,y:80,label:'mail server',sub:'of the student'},{id:'V',x:510,y:80,label:'student'}],
    links:[{a:'U',b:'M1',cls:'in',arrow:'b',label:L[0],dy:-34,lc:'b'},{a:'M1',b:'M2',cls:'in',arrow:'b',label:L[1],dy:-34,lc:'b'},{a:'M2',b:'V',cls:hide?'in':'ok',arrow:'b',label:L[2],dy:-34,lc:'b'}],
    notes:hide?[]:[{x:125,y:172,t:'push',c:'t-in'},{x:280,y:172,t:'push',c:'t-in'},{x:435,y:172,t:'pull',c:'t-ok'}]}}
rev_hook('mail',function(h){rev_NS.topo(h,rev_mailFig())});
function rev_b64Html(bytes){var T='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/',bits=bytes.map(function(b){return ('0000000'+b.toString(2)).slice(-8)}),all=bits.join(''),n=Math.ceil(all.length/6),by='',gr='',va='',ch='';
  for(var i=0;i<3;i++)by+=bits[i]?'<span class="in">'+bits[i]+'</span>':'<span class="no">none</span>';
  for(i=0;i<4;i++){if(i<n){var r=all.slice(i*6,i*6+6),z='000000'.slice(0,6-r.length),v=parseInt(r+z,2);gr+='<span>'+r+(z?'<u>'+z+'</u>':'')+'</span>';va+='<span>'+v+'</span>';ch+='<span class="out">'+T[v]+'</span>'}else{gr+='<span class="no">none</span>';va+='<span class="no">·</span>';ch+='<span class="out">=</span>'}}
  return '<div class="rev-b64"><p>the bytes</p><div class="rw by" data-ln="b64:bytes">'+by+'</div><p>cut into groups of 6'+(bytes.length<3?' (added zeros in red)':'')+'</p><div class="rw gr" data-ln="b64:groups">'+gr+'</div><p>value of each group</p><div class="rw gr" data-ln="b64:vals">'+va+'</div><p>character from the table</p><div class="rw gr" data-ln="b64:chars">'+ch+'</div></div>'}
rev_hook('b64',function(h){rev_states(h,[['Three bytes',rev_b64Html([204,129,57])],['Two bytes',rev_b64Html([204,129])],['One byte',rev_b64Html([204])]],0,'Bytes left')});
var rev_ACT=[['r','PORT 6121',{s:'to port 21',ln:'control, from 6120'}],['l','OK',{rn:'port 21'}],['l','data connection',{c:'g',s:'to port 6121',ln:'port 6121',rn:'port 20 <b>opens it</b>'}],['r','OK, then the file',{c:'g'}]],
 rev_PAS=[['r','PASV',{s:'to port 21',ln:'control, from 6120'}],['l','OK, use port 1025',{rn:'port 21'}],['r','data connection',{c:'g',s:'to port 1025',ln:'port 6121 <b>opens it</b>',rn:'port 1025'}],['l','OK',{c:'g',s:'then the file'}]];
rev_hook('ftp',function(h){rev_states(h,[['Active mode',rev_ladder('Client','FTP server',rev_ACT)],['Passive mode',rev_ladder('Client','FTP server',rev_PAS)]],0,'FTP mode')});
