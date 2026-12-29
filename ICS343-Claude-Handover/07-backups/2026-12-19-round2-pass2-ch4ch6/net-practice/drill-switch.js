/* drills for chapters 4 and 6: an Ethernet header from its bytes, an address on the cable, the learning table, the spanning tree,
   domains, VLAN ports. Keys from net-switch. */
(function(){var b=NPG.b,num=NPG.num,h=NPG.h;
function E(){return NPG.use('net-switch').engine}
/* slips from a flat list: value, why, tag, value, why, tag ... ; the first reason for a value stays */
function sl(){var o={},a=arguments;for(var i=0;i<a.length;i+=3)if(a[i]!=null&&!(a[i] in o))o[a[i]]=[a[i+1],a[i+2]];return o}
function list(a){return a.join(', ')}
function and(a){return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1]}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}
function addr(R,kind){if(kind==='broadcast')return [255,255,255,255,255,255];var x=R.int(16,254),a=[kind==='unicast'?x&254:x|1];while(a.length<6)a.push(R.int(0,255));return a}

/* ---------- chapter 4 ---------- */
NPG.add('ethframe',{title:'An Ethernet header from its bytes',gen:function(R){var N=E(),arp=R()<.35,kind=arp?R.pick(['broadcast','broadcast','unicast']):R.pick(['unicast','unicast','multicast']),dst=addr(R,kind),src=addr(R,'unicast'),n=arp?28:R()<.7?R.int(29,45):R.int(46,400);
 /* the first hex digit of the destination must point the wrong way, or that slip could not be told apart */
 if(src[0]===dst[0]||kind!=='broadcast'&&(dst[0]>>4&1)===(dst[0]&1))return null;
 var data=arp?[0,1,8,0,6,4,0,kind==='broadcast'?1:2]:[69,0,n>>8,n&255,R.int(0,255),R.int(0,255),64,0],hex=dst.concat(src,arp?[8,6]:[8,0],data),F=N.frame(hex),z=N.size(n),H=function(a){return a.map(N.h2).join(' ')},c={w:20,norm:'hex'},kw={};
 if(kind==='broadcast')kw.multicast=['All 48 bits are 1. That is the one address for everybody.','broadcast-address'];
 else kw[kind==='unicast'?'multicast':'unicast']=['The deciding bit is the last one of byte 1, so look at the second hex digit, '+N.h2(dst[0])[1]+', not the first.','group-bit'];
 if(kind==='multicast')kw.broadcast=['A broadcast has all 48 bits equal to 1. This address has zeros in it.','broadcast-address'];
 return {d:{hex:H(hex),n:n},fig:{sys:'net-switch',fig:'dump',hex:H(hex),per:8,max:420},
  prompt:'<p>These are the first '+hex.length+' bytes of a frame. Preamble and SFD are not shown. The message inside the frame is <b>'+n+' bytes</b> long. Read the header, then give the sizes.</p>',
  a:{order:'row',chain:false,rows:[
   [h('Destination address'),b(F.dst,Object.assign({ask:'Which six bytes come first?',slips:sl(F.src,'That is the source. The destination comes first in a frame.','address-order',H(hex.slice(1,7)),'That starts one byte too late.','field-offset')},c))],
   [h('Kind of destination'),b(F.dstType,{sel:['unicast','multicast','broadcast'],ask:'Is the second hex digit even or odd?',slips:kw})],
   [h('Source address'),b(F.src,Object.assign({ask:'Which bytes are 7 to 12?',slips:sl(F.dst,'That is the destination. The source is bytes 7 to 12.','address-order',H(hex.slice(5,11)),'That starts one byte too early. The destination takes 6 bytes, so the source starts at byte 7.','field-offset',H(hex.slice(7,13)),'That starts one byte too late. The source starts at byte 7.','field-offset')},c))],
   [h('Type'),b(F.type.slice(0,2)+' '+F.type.slice(2),{norm:'hex',w:8,ask:'Which two bytes are 13 and 14?',slips:sl(H(hex.slice(11,13)),'That is one byte too early. The source ends with byte 12.','field-offset',H(hex.slice(13,15)),'That is one byte too late. The type is bytes 13 and 14.','field-offset',H(hex.slice(14,16)),'Those are the first two bytes of the data.','field-offset')})],
   [h('Protocol of the data'),b(F.proto,{sel:['IP','ARP'],ask:'08 00 or 08 06?',slips:sl(arp?'IP':'ARP',arp?'08 06 is ARP. IP is 08 00.':'08 00 is IP. ARP is 08 06.','type-values')})],
   [h('Bytes of padding'),num(z.padding,{w:6,ask:'How much is missing from 46?',slips:sl(64-n>0?64-n:null,'64 bytes is the smallest whole frame. The data field has to reach 46.','data-vs-frame-min',z.padding?0:null,n+' is below 46, the least the data field may hold.','no-padding',z.padding?n:null,'That is the message. The padding is what is missing up to 46.','data-vs-frame-min',z.padding?null:18,'Those are the header and the CRC, not padding.','no-padding')})],
   [h('Length of the frame'),num(z.frame,{w:6,ask:'Data and padding, plus how many bytes around them?',slips:sl(z.padding?n+18:null,'The padding is missing. The data field has at least 46 bytes.','no-padding',z.data,'That is the data field. Add 18 bytes: 6 + 6 + 2 + 4.','frame-overhead',z.data+14,'The 4 bytes of the CRC at the end are missing.','frame-overhead',z.wire,'That counts preamble and SFD. They are not part of the frame.','preamble-counted')})]]},
  steps:['Bytes 1 to 6 are the destination: '+F.dst+'.',kind==='broadcast'?'Every digit is F, so every bit is 1: broadcast.':'Its second hex digit is '+F.dst[1]+', which is '+(kind==='unicast'?'even: unicast.':'odd: multicast.'),'Bytes 7 to 12 are the source: '+F.src+'.','Bytes 13 and 14 are the type: '+F.type.slice(0,2)+' '+F.type.slice(2)+', which is '+F.proto+'.',z.padding?'The data field needs 46 bytes: 46 − '+n+' = '+z.padding+' bytes of padding.':n+' is at least 46, so there is no padding.','Frame: '+z.data+' + 18 = '+z.frame+' bytes.'],
  why:cap(F.dstType)+', '+F.proto+', '+z.frame+' bytes.'}}});

NPG.add('wireorder',{title:'An address on the cable',gen:function(R){var N=E(),kind=R.pick(['unicast','multicast']),a=addr(R,kind),r=N.line(a).rows,back=N.line([R.int(17,254),0,0,0,0,0]).rows[0],pal=function(x){return x.bin===x.sent};
 /* no byte that reads the same both ways, and the first and last bit of byte 1 differ, so each slip shows */
 if(pal(r[0])||pal(r[1])||pal(back)||r[0].bin[0]===r[0].bin[7]||/(.)\1/.test(back.hex))return null;
 var read=N.h2(parseInt(back.sent,2));
 function flip(x){return x.replace(/./g,function(c){return c==='1'?'0':'1'})}function half(x){return x.slice(4)+x.slice(0,4)}
 function bin(x){return b(x.bin,{norm:'bin',w:10,ask:'Four bits for '+x.hex[0]+', then four for '+x.hex[1]+'?',slips:sl(half(x.bin),'The two hex digits are exchanged. '+x.hex[0]+' comes first.','hex-to-binary',x.sent,'That is already the order on the cable. Here the byte is written the normal way.','bit-order')})}
 function sent(x){return b(x.sent,{norm:'bin',w:10,ask:'Which bit of the byte leaves first?',slips:sl(x.bin,'That is the written order. On the cable the last bit of the byte goes first.','bit-order',half(x.bin),'That exchanges the halves. Reverse all eight bits.','bit-order',flip(x.bin),'That exchanges 0 and 1. Only the order changes.','bit-order')})}
 return {d:{a:N.macStr(a),back:back.sent},prompt:'<p>A card sends a frame to <b>'+N.macStr(a)+'</b>. Write the first two bytes of this address in binary, then as they travel on the cable, first bit on the left.</p><p>In another frame the destination begins on the cable with the bits <b>'+back.sent+'</b>.</p>',
  a:{order:'row',chain:false,rows:[
   [h('Byte 1, '+r[0].hex+', in binary'),bin(r[0])],[h('Byte 1 on the cable'),sent(r[0])],[h('Byte 2, '+r[1].hex+', in binary'),bin(r[1])],[h('Byte 2 on the cable'),sent(r[1])],
   [h('Very first bit on the cable'),b(r[0].sent[0],{sel:['0','1'],ask:'Which bit of byte 1 leaves first?',slips:sl(r[0].bin[0],'That is the first written bit. The last bit of byte 1 leaves first.','first-bit-wrong-end')})],
   [h('Kind of address'),b(kind,{sel:['unicast','multicast'],ask:'What does the last bit of byte 1 say?',slips:sl(kind==='unicast'?'multicast':'unicast','Look at the last bit of byte 1, '+r[0].bin[7]+', not at its first bit, '+r[0].bin[0]+'.','group-bit')})],
   [h('Other frame: byte 1 in hex'),b(back.hex,{norm:'hex',w:5,ask:'Reverse the eight bits first. Which two hex digits are they then?',slips:sl(read,'That reads the bits as they arrived. Reverse them first.','bit-order',back.hex[1]+back.hex[0],'The two digits are exchanged.','hex-to-binary')})]]},
  steps:[r[0].hex+' = '+r[0].bin+'. Read it backwards: '+r[0].sent+'.',r[1].hex+' = '+r[1].bin+'. Backwards: '+r[1].sent+'. The bytes keep their places.','The first bit on the cable is the last bit of byte 1: '+r[0].sent[0]+'.','That same bit gives the kind. '+(kind==='unicast'?'0 is unicast.':'1 is multicast.'),'The other way round: '+back.sent+' backwards is '+back.bin+', which is '+back.hex+'.'],
  why:'Bytes in order, the bits of each byte backwards.'}}});

/* ---------- chapter 6 ---------- */
var HO=['A','B','C','D','E'];
NPG.add('learntable',{title:'The learning table',gen:function(R){var N=E(),pn=R.shuffle([1,2,3,4,5]),P={},F=[],i;HO.forEach(function(x,j){P[x]=pn[j]});var at=HO.slice().sort(function(x,y){return P[x]-P[y]}),bc=R.int(0,6);
 for(i=0;i<5;i++){var s=R.pick(HO),d=i===bc?'*':R.pick(HO);if(s===d)return null;F.push([s,d])}
 if(new Set(F.map(String)).size<5)return null;var L=N.learn({ports:P,frames:F}).steps,c=function(f){return L.filter(f).length};
 if(c(function(x){return x.act==='forward'})<2||c(function(x){return x.act==='flood'})<2||c(function(x){return !x.learned})!==1||!L.slice(2).some(function(x){return x.act==='flood'}))return null;
 return {d:{P:P,F:F},fig:{sys:'net-switch',fig:'lan',hosts:at,ports:P,noTable:true,max:440},prompt:'<p>The switch is new, so its table is empty. These five frames arrive one after the other. For each, say what the switch does, which ports the frame leaves by, and which station is new in the table.</p>',
  a:{order:'row',head:['Frame','Flood or forward','Leaves by ports','New in the table'],rows:L.map(function(x,j){var all=[1,2,3,4,5],me=x['in'],oth=all.filter(function(p){return p!==me}),bcast=x.dst==='*',aw={},ns={},
     os=x.act==='flood'?sl(bcast?null:P[x.dst],x.dst+' is not in the table, so the switch cannot know that port.','learn-from-destination',list(all),'A frame never goes back out of the port it came in on.','flood-includes-ingress',me,'That is the port it came in on.','flood-includes-ingress'):
       sl(list(oth),x.dst+' is in the table, so one port is enough.','learn-from-source',me,'That is the port it came in on.','flood-includes-ingress',list([me,x.out[0]]),'The frame does not go back to where it came from.','flood-includes-ingress');
     if(x.act==='flood')aw.forward=bcast?['A broadcast is for everybody, so it leaves every other port.','broadcast-address']:[x.dst+' has not sent anything yet, so it is not in the table.','learn-from-destination'];
     else aw.flood=[x.dst+' has sent a frame before, so the table knows it at port '+x.out[0]+'.','learn-from-source'];
     if(!bcast)ns[x.dst]=['That is the destination. A switch learns from the source.','learn-from-destination'];
     if(x.learned)ns.nothing=[x.src+' was not in the table. Its frame came in on port '+me+', and that is learned'+(x.act==='flood'?', even from a flooded frame':'')+'.','flood-learns-nothing'];
     else ns[x.src]=[x.src+' is in the table already, at the same port.','learn-from-source'];
     return [(j+1)+'. '+x.src+' to '+(bcast?'all':x.dst),b(x.act,{sel:['flood','forward'],ask:bcast?'Who should get a broadcast?':'Has '+x.dst+' sent a frame earlier?',slips:aw}),
      b(list(x.out),{norm:'set',w:9,ask:x.act==='flood'?'Every port but which one?':'At which port is '+x.dst+' in the table?',slips:os}),b(x.learned?x.src:'nothing',{sel:HO.concat('nothing'),ask:'Who is the source, and was it in the table?',slips:ns})]})},
  steps:L.map(function(x,j){return (j+1)+'. '+(x.dst==='*'?'A broadcast':x.dst+(x.known?' is in the table':' is not in the table'))+': '+x.act+', out of port'+(x.out.length>1?'s ':' ')+list(x.out)+'. '+(x.learned?'New: '+x.src+' at port '+x['in']+'.':x.src+' is known already.')}),
  why:'Look up the destination, learn the source.'}}});

/* five switches in a ring, with one or two cables across that never meet */
var PP={S1:[270,40],S2:[84,120],S3:[456,120],S4:[150,222],S5:[390,222]},RING=[['S1','S2'],['S2','S4'],['S4','S5'],['S3','S5'],['S1','S3']],
 ACROSS={S1:[['S1','S4'],['S1','S5']],S2:[['S2','S5'],['S2','S3']],S3:[['S2','S3'],['S3','S4']],S4:[['S1','S4'],['S3','S4']],S5:[['S1','S5'],['S2','S5']]},SW=Object.keys(PP);
NPG.add('sptree',{title:'The spanning tree',gen:function(R){var N=E(),id={},used={},ch=ACROSS[R.pick(SW)],links=RING.concat(R()<.6?ch:[R.pick(ch)]);SW.forEach(function(s){do{id[s]=R.int(5,99)}while(used[id[s]]);used[id[s]]=1});
 var T=N.stp({switches:id,links:links,all:true}),far=SW.filter(function(s){return T.dist[s]===2}),big=SW.slice().sort(function(x,y){return id[y]-id[x]})[0];if(T.valid.length>4||!far.length||T.root==='S1'&&R()<.7)return null;
 var cut=links.length-4,rest=SW.filter(function(s){return s!==T.root}),n1=rest.filter(function(s){return T.dist[s]===1}),tn=Object.keys(T.ties);
 return {d:{id:id,links:links},fig:{sys:'net-switch',fig:'stp',switches:id,links:links,pos:PP,w:540,h:264,max:500,show:'wired',quiet:true,sdy:{S1:-24,S2:-24,S3:-24},sdx:{S2:-18,S3:18}},
  prompt:'<p>Five switches are joined by '+links.length+' cables. The number at each switch is its ID, and each cable counts as one hop. Find the spanning tree. If two paths are equally short, either one is right.</p>',
  a:{order:'row',rows:[[h('Root switch'),b([T.root,String(id[T.root]),'ID '+id[T.root]],{w:6,ask:'Which switch has the smallest ID?',slips:sl(big,big+' has the largest ID. The smallest wins.','root-largest','S1','The name is not the ID. S1 has ID '+id.S1+'.','root-by-name')})]]
   .concat(rest.map(function(s){var d=T.dist[s];return [h('Hops from the root to '+s),num(d,{w:4,ask:'Is there a cable from '+T.root+' to '+s+'?',slips:sl(d===2?1:2,d===2?'There is no cable from '+T.root+' to '+s+'. The path goes through another switch.':'There is a cable straight from '+T.root+' to '+s+'.','not-shortest',0,'Only the root itself is 0 hops away.','not-shortest',d+1,'There is a shorter way.','not-shortest')})]}))
   .concat([[h('Cables in the tree'),num(4,{w:4,ask:'How many cables join five switches without a loop?',slips:sl(5,'A tree on 5 switches has one cable fewer.','tree-edge-count',links.length,'That keeps every cable, and then there is a loop.','tree-edge-count',cut,'That is how many are blocked.','tree-edge-count')})],
    [h('Blocked cables, like S1-S2'),b(T.valid.map(list),{norm:'set',w:22,ask:'Which '+cut+' cables are on no path of your tree?',slips:sl(list(T.tree),'Those are the cables of the tree. The others are blocked.','forward-block-meaning')})]])},
  steps:['The smallest ID is '+id[T.root]+', so '+T.root+' is the root.','One hop from '+T.root+': '+and(n1)+'. Two hops: '+and(far)+'.','Join the shortest paths: '+and(T.tree)+'. Five switches need four cables.'+(tn.length?' There is a tie at '+and(tn)+'. This answer goes through the neighbor with the smaller ID; another choice is right too.':''),'The cables left over are blocked: '+and(T.blocked)+'.'].concat(T.valid.length>1?['Other right answers: '+T.valid.slice(1).map(and).join('; ')+'.']:[]),
  why:'Root, shortest paths, join, block the rest.'}}});

/* three devices in a row; a side device has two places below it, each a station or a hub with two stations */
NPG.add('domains',{title:'Collision and broadcast domains',gen:function(R,seed){var w=NPG.draws('domains',seed,400,function(R){var m=R.pick(['router','router','switch','hub','switch']),s=[R.pick(['switch','switch','hub']),R.pick(['switch','switch','switch','hub'])],hb=[R.int(0,2),R.int(0,2)],t=s.concat(m,hb[0]?'hub':'',hb[1]?'hub':'');
   return t.indexOf('hub')<0||t.indexOf('switch')<0||t.filter(function(x){return x==='hub'||x==='switch'}).length<3?null:{mid:m,side:s,hb:hb,at:R.int(0,3+(hb[0]?1:0)+(hb[1]?1:0)+(m==='router'?0:1))}}),
  N=E(),mid=w.mid,side=w.side,nodes=[],links=[],nm='BCDEFGHIJ'.split(''),k=0,T={};nm.splice(w.at,0,'A');
 function dev(i,t,x,y){nodes.push({id:i,t:t,x:x,y:y,label:t==='router'?'R':cap(t)});T[i]=t}function host(p,x,y){var i=nm[k++];nodes.push({id:i,t:'host',x:x,y:y});T[i]='host';links.push([p,i])}
 dev('M',mid,280,30);[['L',side[0],118],['Q',side[1],442]].forEach(function(s,si){dev(s[0],s[1],s[2],30);links.push([s[0],'M']);var hb=w.hb[si];
   [-1,1].forEach(function(z,j){if(hb===j+1){var u='H'+s[0],X=s[2]+z*45;dev(u,'hub',X,100);links.push([s[0],u]);host(u,X-35,172);host(u,X+35,172)}else host(s[0],s[2]+z*(hb?68:46),110)})});
 if(mid!=='router')host('M',280,110);
 var D=N.domains({nodes:T,links:links}),grp=function(L){return L.filter(function(q){return q.hosts.indexOf('A')>=0})[0].hosts.filter(function(q){return q!=='A'})},hc=grp(D.collision),hb=grp(D.broadcast),all=nm.slice(0,k).filter(function(q){return q!=='A'}),count=function(t){return Object.keys(T).filter(function(i){return T[i]===t}).length},nh=count('hub'),sw=count('switch'),ro=mid==='router';
 return {d:{T:T,links:links},fig:{sys:'net-switch',fig:'topo',w:560,h:212,max:540,nodes:nodes,links:links.map(function(l){return {a:l[0],b:l[1]}})},prompt:'<p>Every link in this network is half duplex.'+(ro?' R is a router.':'')+' Count the domains, then follow what station A sends.</p>',
  a:{order:'row',chain:false,rows:[[h('Collision domains'),num(D.nc,{w:5,ask:'Count the cables, with all cables of one hub as one. How many are left?',slips:sl(links.length,'That counts every cable on its own. A hub joins all its cables into one domain.','hub-separates',D.nb,'That is the number of broadcast domains.','domain-swap',k,'That counts stations. Cables between the devices count too, and stations on a hub share.','counts-links')})],
   [h('Broadcast domains'),num(D.nb,{w:5,ask:'Which device stops a broadcast?',slips:sl(D.nc,'That is the number of collision domains. Switches pass broadcasts on.','domain-swap',ro?1:2,ro?'The router stops broadcasts, so its two sides are apart.':'There is no router here, so nothing stops a broadcast.',ro?'router-passes-broadcast':'switch-stops-broadcast',ro?3:sw,'A switch does not end a broadcast domain. Only a router does.','switch-stops-broadcast')})],
   [h('Stations whose frames can collide with those of A'),b(hc.length?list(hc):'none',{norm:'set',w:14,ph:'or none',ask:'Walk from A. A hub lets the signal through, a switch stops it. Whom do you meet?',slips:sl(hc.length?'none':null,'A shares a hub with another station.','hub-separates',list(hb),'Those receive a broadcast from A. A switch on the way keeps the signals apart.','domain-swap',list(all),'Switches and routers end a collision domain.','switch-as-hub',list(['A'].concat(hc)),'Leave A itself out.','counts-self')})],
   [h('Stations that receive a broadcast from A'),b(list(hb),{norm:'set',w:14,ask:'Walk through hubs and switches. Where do you stop?',slips:sl(hc.length?list(hc):'none','Those share its collision domain. Switches pass a broadcast on.','switch-stops-broadcast',ro?list(all):null,'The router does not pass a link-layer broadcast on.','router-passes-broadcast',list(['A'].concat(hb)),'Leave A itself out.','counts-self')})]]},
  steps:['There are '+links.length+' cables. All cables of one hub are one collision domain, and every cable that touches no hub is its own: '+D.nc+'.',ro?'The router ends broadcasts: '+D.nb+' broadcast domains.':'There is no router, so there is one broadcast domain.','From A, a signal passes only through hubs. It can collide with '+(hc.length?and(hc):'no other station')+'.','A broadcast passes hubs and switches and stops at a router. It reaches '+and(hb)+'.'],
  why:D.nc+' collision domain'+(D.nc>1?'s':'')+', '+D.nb+' broadcast domain'+(D.nb>1?'s':'')+'.'}}});

NPG.add('vlanports',{title:'Frames in VLANs',gen:function(R){var N=E(),hs='ABCDEFGH'.split(''),v={},P={},v2;hs.forEach(function(x,i){P[x]=i+1});R.shuffle([1,1,1,2,2,2,3,3]).forEach(function(q,i){v[hs[i]]=q});
 function mates(x,w){w=w||v;return hs.filter(function(q){return q!==x&&w[q]===w[x]})}function ports(a){return a.map(function(x){return P[x]})}function pts(a){return a.length?list(a):'none'}
 var big=hs.filter(function(x){return v[x]<3}),s1=R.pick(big),s2=R.pick(big),d2=R.pick(mates(s2)),sil=mates(s2).filter(function(x){return x!==d2})[0],s3=R.pick(hs),d3=R.pick(hs.filter(function(x){return v[x]!==v[s3]})),mv=R.pick(big);
 if(s1===s2||[s1,s3,d3,mv].indexOf(sil)>=0||mv===s1)return null;v2=Object.assign({},v);v2[mv]=3;var s5=R.pick(mates(mv,v2)),tab={};hs.forEach(function(x){if(x!==sil)tab[x]=P[x]});
 var rows=[[s1+' sends a broadcast',[s1,'*'],v],[s2+' to '+d2,[s2,d2],v],[s3+' to '+d3,[s3,d3],v],[s2+' to '+sil,[s2,sil],v],[mv+' moves to VLAN 3, then '+s5+' sends a broadcast',[s5,'*'],v2]],all=[1,2,3,4,5,6,7,8];
 rows.forEach(function(r){r.out=N.learn({ports:P,vlan:r[2],table:tab,frames:[r[1]]}).steps[0].out});
 return {d:{v:v,rows:rows.map(function(r){return r[1]}),mv:mv,sil:sil},fig:{sys:'net-switch',fig:'lan',hosts:hs,vlan:v,vshort:true,noTable:true,max:560},
  prompt:'<p>One switch has eight ports. The number under a station is its VLAN. The table holds every station except <b>'+sil+'</b>, which has never sent a frame. Give the ports each frame leaves by, or <b>none</b>.</p>',
  a:{order:'row',chain:false,head:['Frame','Leaves by ports'],rows:rows.map(function(r,j){var w=r[2],s=r[1][0],d=r[1][1],me=P[s],nov=list(all.filter(function(p){return p!==me})),S;
    if(d==='*'||j===3)S=sl(nov,'That is a switch without VLANs. The frame stays in VLAN '+w[s]+'.','vlan-ignored',list(r.out.concat(me)),'The frame does not go back out of port '+me+'.','flood-includes-ingress',j===3?P[sil]:null,sil+' has never sent, so the switch does not know its port. It floods inside the VLAN.','learn-from-destination',j===3?'none':null,'An unknown address is flooded inside the VLAN, not dropped.','unknown-dropped',j===4?list(ports(mates(s,v))):null,mv+' has moved to VLAN 3. Use the new list.','vlan-by-wiring');
    else if(j===1)S=sl(list(ports(mates(s))),d+' is in the table, so one port is enough.','learn-from-source',nov,d+' is in the table, so one port is enough.','learn-from-source','none','Both are in VLAN '+v[s]+', so the frame may pass.','vlan-ignored');
    else S=sl(P[d],d+' is in VLAN '+v[d]+' and '+s+' in VLAN '+v[s]+'. Between VLANs a packet needs a router.','vlan-ignored',list(ports(mates(s))),d+' is in the table, so nothing is flooded. It is only in another VLAN.','vlan-ignored');
    return [(j+1)+'. '+r[0],b(pts(r.out),{norm:'set',w:13,ask:d==='*'?'Which other ports are in the VLAN of '+s+'?':j===3?'Is '+sil+' in the table?':'Are '+s+' and '+d+' in the same VLAN?',slips:S})]})
   .concat([['Broadcast domains on this switch',num(3,{w:4,ask:'How many VLANs are there?',slips:sl(1,'That is a switch without VLANs. Each VLAN is a broadcast domain.','vlan-ignored',8,'A port ends a collision domain, not a broadcast domain.','domain-swap')})]])},
  steps:['1. A broadcast goes to the other ports of VLAN '+v[s1]+': '+pts(rows[0].out)+'.','2. '+d2+' is in the same VLAN and in the table: port '+P[d2]+' only.','3. '+d3+' is in VLAN '+v[d3]+', '+s3+' in VLAN '+v[s3]+'. The switch does not pass the frame on: none.','4. '+sil+' is not in the table, so the frame floods inside VLAN '+v[s2]+': '+pts(rows[3].out)+'.','5. The cable of '+mv+' stays in port '+P[mv]+', but that port is in VLAN 3 now: '+pts(rows[4].out)+'.','Three VLANs are three broadcast domains.'],
  why:'A frame never leaves its VLAN on a switch.'}}});
})();
