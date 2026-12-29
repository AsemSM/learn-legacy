/* net-switch engine (pure, runs in node): Ethernet frames and addresses, learning switches, VLANs, domains, spanning tree.
   Every op takes plain data, returns plain data with its steps, and throws Error on bad input. */
var NSE=(function(){
function fail(m){throw new Error(m)}
function h2(n){return (n<16?'0':'')+n.toString(16).toUpperCase()}
function b8(n){return ('0000000'+n.toString(2)).slice(-8)}
function bytes(s){if(Array.isArray(s))return s.slice();var t=String(s).replace(/0x/gi,'').replace(/[\s:,\-]/g,'');
  if(!/^[0-9a-f]*$/i.test(t))fail('Only hexadecimal digits are allowed.');if(t.length%2)fail('An odd number of hex digits: a byte is two digits.');
  return (t.match(/../g)||[]).map(function(x){return parseInt(x,16)})}
function mac(s){var b=bytes(s);if(b.length!==6)fail('A link-layer address has 6 bytes, this has '+b.length+'.');return b}
function macStr(b){return bytes(b).map(h2).join(':')}
function ipStr(b){return b.join('.')}
/* unicast, multicast or broadcast: the last bit of byte 1; all ones is broadcast */
function type(s){var b=mac(s),lsb=b[0]&1,all=b.every(function(x){return x===255}),t=all?'broadcast':lsb?'multicast':'unicast';
  return {mac:macStr(b),type:t,first:h2(b[0]),firstBits:b8(b[0]),bit:lsb,digit:h2(b[0])[1],validSource:t==='unicast',
    steps:['First byte '+h2(b[0])+' is '+b8(b[0])+' in binary.','Its last bit is '+lsb+', so the second hex digit '+h2(b[0])[1]+' is '+(lsb?'odd':'even')+'.',
      all?'Every bit is 1, so it is the broadcast address.':lsb?'A 1 there means multicast.':'A 0 there means unicast.']}}
/* the order on the line: bytes left to right, the bits of each byte right to left */
function line(s){var b=mac(s),r=b.map(function(x){var t=b8(x);return {hex:h2(x),bin:t,sent:t.split('').reverse().join('')}});
  return {rows:r,sent:r.map(function(x){return x.sent}).join(' '),firstBit:r[0].sent[0],steps:r.map(function(x){return x.hex+' = '+x.bin+', sent as '+x.sent})}}
function fromLine(bits){var t=String(bits).replace(/\s/g,'');if(!/^[01]{48}$/.test(t))fail('48 bits are needed.');return macStr(t.match(/.{8}/g).map(function(x){return parseInt(x.split('').reverse().join(''),2)}))}
/* CRC-32 of Ethernet; fcs() gives the four bytes as a dump shows them */
function crc32(b){var c=0xFFFFFFFF;b.forEach(function(x){c^=x;for(var i=0;i<8;i++)c=c&1?(c>>>1)^0xEDB88320:c>>>1});return (c^0xFFFFFFFF)>>>0}
function fcs(b){var c=crc32(b);return [c&255,c>>>8&255,c>>>16&255,c>>>24&255]}
var TYPES={'0800':'IP','0806':'ARP','8100':'802.1Q tag','86DD':'IPv6'};
function build(o){var d=bytes(o.data||''),n=d.length;if(n>1500)fail('The data field holds at most 1500 bytes.');while(d.length<46)d.push(0);
  var b=mac(o.dst).concat(mac(o.from||o.src),bytes(o.type||'0800'),d);return {bytes:b.concat(fcs(b)),padding:Math.max(0,46-n)}}
/* decode a frame (no preamble). o.fcs: the last 4 bytes are the CRC */
function frame(s,o){o=o||{};var b=bytes(s),F=[],p=0;if(b.length<14)fail('A frame header is 14 bytes; this dump has '+b.length+'.');
  function take(k,name,n,val,note){F.push({k:k,name:name,from:p,n:n,bytes:b.slice(p,p+n),hex:b.slice(p,p+n).map(h2).join(' '),value:val,note:note||''});p+=n}
  var dt=type(b.slice(0,6)),st=type(b.slice(6,12)),ty=b.slice(12,14).map(h2).join('');
  take('dst','Destination address',6,dt.mac,dt.type);take('src','Source address',6,st.mac,st.type);
  var tag=null;if(ty==='8100'){tag={vlan:(b[14]&15)<<8|b[15]};take('tag','VLAN tag',4,'VLAN '+tag.vlan);ty=b.slice(16,18).map(h2).join('')}
  take('type','Type',2,TYPES[ty]||'0x'+ty);
  var end=o.fcs?b.length-4:b.length;if(end<p)end=b.length;var body=b.slice(p,end);take('data','Data and padding',end-p,(end-p)+' bytes');
  if(o.fcs)take('crc','CRC',4,b.slice(end).map(h2).join(' '),fcs(b.slice(0,end)).join()===b.slice(end).join()?'no error':'error');
  return {fields:F,dst:dt.mac,dstType:dt.type,src:st.mac,srcValid:st.type==='unicast',type:ty,proto:TYPES[ty]||null,vlan:tag&&tag.vlan,arp:ty==='0806'&&body.length>=28?arp(body):null,length:b.length,
    steps:['Bytes 1 to 6 are the destination: '+dt.mac+', '+dt.type+'.','Bytes 7 to 12 are the source: '+st.mac+'.','Bytes 13 and 14 are the type: '+ty.slice(0,2)+' '+ty.slice(2)+(TYPES[ty]?', which is '+TYPES[ty]:'')+'.']}}
function arp(s){var b=bytes(s);if(b.length<28)fail('An ARP message is 28 bytes; this has '+b.length+'.');var op=b[6]<<8|b[7];
  return {op:op,kind:op===1?'request':op===2?'reply':'operation '+op,senderMac:macStr(b.slice(8,14)),senderIp:ipStr(b.slice(14,18)),targetMac:macStr(b.slice(18,24)),targetIp:ipStr(b.slice(24,28)),
   steps:['Operation '+op+(op===1?': a request.':op===2?': a reply.':'.'),'Sender '+ipStr(b.slice(14,18))+' at '+macStr(b.slice(8,14))+'.','Target '+ipStr(b.slice(24,28))+(op===1?', link-layer address still unknown.':' at '+macStr(b.slice(18,24))+'.')]}}
function ip4(s){var p=String(s).split('.').map(Number);if(p.length!==4||p.some(function(x){return !(x>=0&&x<256)}))fail('Not an IPv4 address: '+s);return p}
function buildArp(o){return [0,1,8,0,6,4,0,o.op==='reply'?2:1].concat(mac(o.senderMac),ip4(o.senderIp),mac(o.targetMac||'000000000000'),ip4(o.targetIp))}
/* who gets the frame: same network means the host itself, else the router (ch. 7's AND with the mask) */
function nextHop(o){var m=(0xFFFFFFFF<<(32-o.prefix))>>>0,n=function(s){var p=ip4(s);return ((p[0]<<24|p[1]<<16|p[2]<<8|p[3])>>>0)},same=((n(o.from)&m)>>>0)===((n(o.to)&m)>>>0);
  return {local:same,ask:same?o.to:o.router,steps:[same?'Same network: ask for the address of '+o.to+'.':o.to+' is in another network: ask for the address of the router, '+o.router+'.']}}
/* sizes and times. rate in Mbps, so bits / rate is in microseconds */
function size(n){if(!(n>=0&&n<=1500))fail('The data field holds 0 to 1500 bytes.');var pad=Math.max(0,46-n),f=n+pad+18;return {payload:n,padding:pad,data:n+pad,frame:f,wire:f+8,bits:f*8,steps:[pad?'46 - '+n+' = '+pad+' bytes of padding.':'No padding: '+n+' is at least 46.','Frame = '+(n+pad)+' + 18 = '+f+' bytes.']}}
function frames(n){return Math.ceil(n/1500)}
function txTime(bits,mbps){return bits/mbps}
function prop(m,speed){return m/(speed||2e8)*1e6}
function maxLength(mbps,minBits,base){return 2500*(10/mbps)*((minBits||512)/512)}
function minFrame(m,mbps,speed,extra){return 2*(prop(m,speed)+(extra||0))*mbps}
function efficiency(o){var tp=prop(o.m,o.speed),t=txTime(o.bits,o.mbps),a=tp/t;return {tp:tp,tfr:t,a:a,eff:1/(1+6.4*a),steps:['Propagation delay = '+o.m+' / (2 × 10^8) = '+tp+' μs.','Transmission delay = '+o.bits+' / '+o.mbps+' Mbps = '+t+' μs.','a = '+a.toFixed(3)+'.','Efficiency = 1 / (1 + 6.4 × a) = '+(100/(1+6.4*a)).toFixed(0)+'%.']}}
function destroyed(ms,bits,mbps){return Math.ceil(ms*1000/txTime(bits,mbps)-1e-9)}
/* ---- one learning switch. o = {ports:{A:1,...}, frames:[['A','D'],...], table?:{A:1}, vlan?:{A:1,...}, hub?:true, all?:[1,2,...]}.
   A port may hold several stations (a hub behind it). 'ff' or '*' as a destination is a broadcast. */
function learn(o){var P=o.ports,T={},steps=[],ports=(o.all||Object.keys(P).map(function(k){return P[k]})).filter(function(x,i,a){return a.indexOf(x)===i}).sort(function(a,b){return a-b});
  Object.keys(o.table||{}).forEach(function(k){T[k]=o.table[k]});
  function vl(port){if(!o.vlan)return 0;var k=Object.keys(P).filter(function(x){return P[x]===port})[0];return o.vlan[k]!=null?o.vlan[k]:o.vlan[port]}
  (o.frames||[]).forEach(function(f){var s=f[0],d=f[1],inp=f[2]||P[s];if(inp==null)fail('No port for '+s+'.');var bc=d==='*'||/^ff/i.test(d),others=ports.filter(function(p){return p!==inp&&vl(p)===vl(inp)});
    if(o.hub){steps.push({src:s,dst:d,in:inp,out:ports.filter(function(p){return p!==inp}),act:'repeat',table:{},learned:null,why:'A hub repeats the bits out of every other port.'});return}
    var was=T[s],known=!bc&&T[d]!=null,act=bc?'flood':!known?'flood':T[d]===inp?'filter':'forward',out=act==='flood'?others:act==='filter'?[]:vl(T[d])===vl(inp)?[T[d]]:[];T[s]=inp;
    steps.push({src:s,dst:d,in:inp,out:out,act:act,known:known,learned:was===inp?null:{station:s,port:inp,moved:was!=null},table:Object.assign({},T),
      why:bc?'A broadcast goes out of every other port'+(o.vlan?' of the sender\'s VLAN':'')+'.':!known?d+' is not in the table, so the frame leaves every other port'+(o.vlan?' of the sender\'s VLAN':'')+'.':act==='filter'?d+' is on the port the frame came from, so the switch sends nothing.':d+' is in the table at port '+T[d]+', so the frame leaves there only.'})});
  return {steps:steps,table:T,floods:steps.filter(function(x){return x.act==='flood'}).length}}
/* ---- collision and broadcast domains. nodes {id:'host'|'hub'|'bus'|'switch'|'bridge'|'router'}; links [[a,b,{full,vlan,trunk}]] */
function uf(n){var p=[];for(var i=0;i<n;i++)p[i]=i;function f(x){while(p[x]!==x)x=p[x]=p[p[x]];return x}return {f:f,u:function(a,b){p[f(a)]=f(b)}}}
function domains(o){var N=o.nodes,L=o.links;L.forEach(function(l){if(!N[l[0]]||!N[l[1]])fail('Unknown node in link '+l[0]+'-'+l[1])});
  function groups(ok){var el=[],idx={},U;L.forEach(function(l,i){(ok.vl(l)).forEach(function(v){idx[i+'|'+v]=el.length;el.push({i:i,v:v})})});U=uf(el.length);
    Object.keys(N).forEach(function(n){if(!ok.join(N[n]))return;var at=el.map(function(e,k){return k}).filter(function(k){var l=L[el[k].i];return l[0]===n||l[1]===n});
      at.forEach(function(a){at.forEach(function(b){if(el[a].v===el[b].v||N[n]==='hub'||N[n]==='bus')U.u(a,b)})})});
    var g={};el.forEach(function(e,k){if(ok.skip&&ok.skip(L[e.i]))return;var r=U.f(k);(g[r]=g[r]||{links:[],hosts:[],vlan:e.v});g[r].links.push(L[e.i][0]+'-'+L[e.i][1]);[0,1].forEach(function(j){var n=L[e.i][j];if(N[n]==='host'&&g[r].hosts.indexOf(n)<0)g[r].hosts.push(n)})});
    return Object.keys(g).map(function(k){g[k].hosts.sort();return g[k]})}
  var c=groups({vl:function(){return [0]},join:function(t){return t==='hub'||t==='bus'},skip:function(l){return l[2]&&l[2].full}});
  var all=[];L.forEach(function(l){var v=l[2]&&l[2].vlan;if(v!=null&&all.indexOf(v)<0)all.push(v)});
  var b=groups({vl:function(l){var x=l[2]||{};return x.trunk&&all.length?all:[x.vlan!=null?x.vlan:0]},join:function(t){return t!=='host'&&t!=='router'}});
  return {collision:c,broadcast:b,nc:c.length,nb:b.length}}
/* bandwidth per station when stations share 10 Mbps in equal segments */
function perStation(n,seg,mbps){return (mbps||10)/(n/seg)}
/* ---- loop: one frame, k switches between two LANs, all tables empty. Copies on each LAN per round. */
function loop(rounds,k){k=k||2;var r=[{round:0,lan:1,copies:1,table:null}],c=1,lan=1;for(var i=1;i<=rounds;i++){c=i===1?k:c*(k-1);r.push({round:i,lan:3-lan,copies:c,table:{A:lan}});lan=3-lan}return r}
/* ---- spanning tree. o.switches {S1:1,...} (ID per switch); either o.links [['S1','S2'],...] or o.lans {LAN1:['S1:1','S2:1'],...} (switch:port).
   The slides' four steps: smallest ID is the root; shortest paths in hops (a switch to a LAN costs 1, a LAN to a switch 0; a direct link 1);
   combine them; ports off the tree block. Ties: the parent with the smaller ID, unless o.prefer {node:parent} says otherwise. all:true lists every valid blocked set. */
function stp(o){var ID=o.switches,S=Object.keys(ID),ids=S.map(function(s){return ID[s]});if(!S.length)fail('No switches.');if(ids.some(function(x,i){return ids.indexOf(x)!==i}))fail('Two switches share an ID.');
  var root=S.slice().sort(function(a,b){return ID[a]-ID[b]})[0],E=[],nodes=S.slice();
  if(o.lans)Object.keys(o.lans).forEach(function(l){nodes.push(l);o.lans[l].forEach(function(x){var p=String(x).split(':');if(ID[p[0]]==null)fail('Unknown switch '+p[0]);E.push({sw:p[0],port:p[1]||'',lan:l,id:p[0]+'-'+l})})});
  else (o.links||[]).forEach(function(l){if(ID[l[0]]==null||ID[l[1]]==null)fail('Unknown switch in '+l.join('-'));E.push({a:l[0],b:l[1],id:l[0]+'-'+l[1]})});
  function nb(n){return E.map(function(e){if(e.lan)return e.sw===n?{to:e.lan,w:1,e:e}:e.lan===n?{to:e.sw,w:0,e:e}:null;return e.a===n?{to:e.b,w:1,e:e}:e.b===n?{to:e.a,w:1,e:e}:null}).filter(Boolean)}
  var D={},done={},order=[];nodes.forEach(function(n){D[n]=Infinity});D[root]=0;
  for(;;){var u=null;nodes.forEach(function(n){if(!done[n]&&D[n]<Infinity&&(u===null||D[n]<D[u]||D[n]===D[u]&&(ID[n]!=null?ID[n]:1e9)<(ID[u]!=null?ID[u]:1e9)))u=n});if(u===null)break;done[u]=1;order.push(u);nb(u).forEach(function(x){if(D[u]+x.w<D[x.to])D[x.to]=D[u]+x.w})}
  nodes.forEach(function(n){if(D[n]===Infinity)fail(n+' is not connected.')});
  function cands(n){return nb(n).filter(function(x){var w=x.e.lan?(x.e.lan===n?1:0):1;return D[x.to]+w===D[n]}).map(function(x){return {p:x.to,e:x.e}}).sort(function(a,b){return (ID[a.p]||0)-(ID[b.p]||0)||(a.p<b.p?-1:a.p>b.p?1:String(a.e.port)<String(b.e.port)?-1:1)})}
  var pre=o.prefer||{},par={},ties={};nodes.forEach(function(n){if(n===root)return;var c=cands(n);if(c.length>1)ties[n]=c.map(function(x){return x.p});par[n]=c.filter(function(x){return x.p===pre[n]})[0]||c[0]});
  function blockedOf(P){var on={};Object.keys(P).forEach(function(n){on[P[n].e.id]=1});return E.filter(function(e){return !on[e.id]}).map(function(e){return e.id}).sort()}
  var tree=Object.keys(par).map(function(n){return par[n].e.id}),blocked=blockedOf(par),valid=null;
  if(o.all){var seen={},out=[],names=Object.keys(par);(function rec(i,P){if(i===names.length){var b=blockedOf(P),k=b.join();if(!seen[k]){seen[k]=1;out.push(b)}return}cands(names[i]).forEach(function(c){var q=Object.assign({},P);q[names[i]]=c;rec(i+1,q)})})(0,{});
    out.sort(function(a,b){return a.join()===blocked.join()?-1:b.join()===blocked.join()?1:0});valid=out}
  /* port roles (LAN form): a switch's port toward the root, the one port that serves each LAN, the rest block */
  var roles=E.filter(function(e){return e.lan}).map(function(e){return {sw:e.sw,port:e.port,lan:e.lan,role:par[e.sw]&&par[e.sw].e===e?'root':par[e.lan]&&par[e.lan].e===e?'designated':'blocked'}});
  return {root:root,rootId:ID[root],dist:D,order:order,parent:Object.keys(par).reduce(function(r,n){r[n]=par[n].p;return r},{}),tree:tree,blocked:blocked,ties:ties,roles:roles,valid:valid,edges:E,
   steps:['Root: '+root+', the smallest ID ('+ID[root]+').','Shortest paths from '+root+': '+nodes.filter(function(n){return n!==root}).map(function(n){return n+' '+D[n]}).join(', ')+'.','Tree: '+tree.join(', ')+'.','Blocked: '+(blocked.join(', ')||'nothing')+'.']}}
return {bytes:bytes,mac:mac,macStr:macStr,type:type,line:line,fromLine:fromLine,crc32:crc32,fcs:fcs,build:build,frame:frame,arp:arp,buildArp:buildArp,nextHop:nextHop,size:size,frames:frames,txTime:txTime,prop:prop,maxLength:maxLength,minFrame:minFrame,
 efficiency:efficiency,destroyed:destroyed,learn:learn,domains:domains,perStation:perStation,loop:loop,stp:stp,h2:h2,b8:b8,TYPES:TYPES};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=NSE;
