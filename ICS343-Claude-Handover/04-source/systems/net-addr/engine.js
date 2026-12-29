/* net-addr engine (pure, runs in node): IPv4 addresses, masks, blocks, unequal subnets, aggregation.
   Defines NAE. Addresses are unsigned numbers inside, dotted text outside. Every op returns its steps (HTML lines). */
var NAE=(function(){
'use strict';
var E={},T=4294967296;
function bad(m){throw new Error(m)}
function comma(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',')}
function ip(s){if(typeof s==='number')return s;var m=/^\s*(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\s*$/.exec(s);if(!m)bad('Need an IPv4 address like 14.24.74.0');
  var v=0;for(var i=1;i<5;i++){var b=+m[i];if(b>255)bad('A byte is at most 255: '+b);v=v*256+b}return v}
function str(v){return [Math.floor(v/16777216)%256,Math.floor(v/65536)%256,Math.floor(v/256)%256,v%256].join('.')}
function pad(s,n){s=String(s);while(s.length<n)s='0'+s;return s}
function bits(v){v=ip(v);return pad(v.toString(2),32)}
function bin8(b){return pad((+b).toString(2),8)}
function hex(v){return str(ip(v)).split('.').map(function(b){return pad((+b).toString(16).toUpperCase(),2)}).join(' ')}
function cidr(s,p){if(s&&typeof s==='object')return s;var m=/^\s*([\d.]+)\s*\/\s*(\d{1,2})\s*$/.exec(s);if(m){s=m[1];p=+m[2]}if(p==null)bad('Need a prefix length, like 14.24.74.0/24');if(p<0||p>32)bad('The prefix length runs from 0 to 32');return {ip:ip(s),n:p}}
function size(n){return Math.pow(2,32-n)}
function maskNum(n){return T-size(n)}
function isPow2(N){return N>=1&&Math.log2(N)%1===0}
/* smallest power of two that holds need */
function roundUp(need){var N=1;while(N<need)N*=2;return N}
function prefixOf(N){if(!isPow2(N))bad(N+' is not a power of 2');return 32-Math.log2(N)}
/* mask text to prefix length, or null when the ones are not contiguous */
function maskToPrefix(m){var b=bits(m),k=b.indexOf('0');if(k<0)return 32;return b.indexOf('1',k)<0?k:null}
/* the byte the prefix ends in (1 to 4), its mask value and the step between blocks in that byte */
function keyByte(n){var k=n===0?1:Math.ceil(n/8),r=n-8*(k-1),m=256-Math.pow(2,8-r);return {byte:k,mask:m,step:Math.pow(2,8-r),ones:r}}
function block(a,p){var c=cidr(a,p),N=size(c.n),f=c.ip-c.ip%N,l=f+N-1,k=keyByte(c.n),B=str(c.ip).split('.'),F=str(f).split('.'),L=str(l).split('.'),i=k.byte-1,
  mul=Math.floor(+B[i]/k.step)*k.step;
  return {ip:str(c.ip),n:c.n,N:N,first:str(f),last:str(l),mask:str(maskNum(c.n)),notMask:str(N-1),usable:Math.max(0,N-2),firstHost:N>2?str(f+1):null,lastHost:N>2?str(l-1):null,cidr:str(f)+'/'+c.n,num:f,end:l,key:k,
    steps:['Count: 32 − '+c.n+' = '+(32-c.n)+' suffix bits, so N = 2<sup>'+(32-c.n)+'</sup> = '+comma(N)+' addresses.',
      'The prefix ends in byte '+k.byte+'. The mask there is '+k.mask+', so blocks start every 256 − '+k.mask+' = '+k.step+'.',
      'Byte '+k.byte+' of the address is '+B[i]+'. The multiple of '+k.step+' at or below it is '+mul+'. First address: '+str(f)+'.',
      'The next block starts '+k.step+' higher in that byte, so byte '+k.byte+' of the last address is '+L[i]+(k.byte<4?' and the bytes after it are 255':'')+'. Last address: '+str(l)+'.']}}
function contains(a,x){var b=block(a),v=/\//.test(String(x))?block(x):{num:ip(x),end:ip(x)};return v.num>=b.num&&v.end<=b.end}
function aligned(first,N){return ip(first)%N===0}
/* a range as the fewest aligned blocks, from the low end */
function cover(a,b){var v=ip(a),e=ip(b),o=[];while(v<=e){var N=v===0?T:1;if(v)while(v%(N*2)===0)N*=2;while(v+N-1>e)N/=2;o.push({first:str(v),last:str(v+N-1),N:N,n:prefixOf(N),cidr:str(v)+'/'+prefixOf(N)});v+=N}return o}
/* need = addresses; hosts:true means usable hosts, 2 more are reserved */
function fit(need,hosts){var want=hosts?need+2:need,N=roundUp(want);return {need:need,want:want,N:N,n:prefixOf(N),waste:N-want}}
function split(a,count){var b=block(a),k=roundUp(count),add=Math.log2(k),n=b.n+add;if(n>32)bad('The block has only '+b.N+' addresses');var N=size(n);
  return {count:k,add:add,n:n,N:N,mask:str(maskNum(n)),sub:function(i){return block(str(b.num+i*N)+'/'+n)},first:block(str(b.num)+'/'+n),last:block(str(b.num+(k-1)*N)+'/'+n),
    steps:[comma(count)+(isPow2(count)?' = 2<sup>'+add+'</sup>':' is not a power of 2; the next one is '+comma(k)+' = 2<sup>'+add+'</sup>')+', so the prefix grows by '+add+' bits: '+b.n+' + '+add+' = /'+n+'.',
      'Each subnet holds 2<sup>'+(32-n)+'</sup> = '+comma(N)+' addresses.']}}
/* unequal subnets: needs = [{name,need}] or numbers. Largest first, from the lowest address. */
function vlsm(a,needs,o){o=o||{};var b=block(a),L=needs.map(function(x,i){x=typeof x==='number'?{need:x}:x;var f=fit(x.need,o.hosts);return {name:x.name||String.fromCharCode(65+i),need:x.need,want:f.want,N:f.N,n:f.n,i:i}});
  if(!o.keep)L.sort(function(x,y){return y.N-x.N||y.need-x.need||x.i-y.i});
  var at=b.num,ok=true,rows=[],steps=[],gaps=[];
  L.forEach(function(s){var st=at%s.N?at+s.N-at%s.N:at;if(st+s.N-1>b.end){ok=false;s.fits=false;rows.push(s);steps.push(s.name+' needs '+s.N+' addresses in one aligned block, and only '+Math.max(0,b.end-at+1)+' are left. It does not fit.');return}
    if(st>at)gaps.push([at,st-1]);s.fits=true;s.num=st;s.end=st+s.N-1;s.first=str(st);s.last=str(s.end);s.cidr=s.first+'/'+s.n;s.mask=str(maskNum(s.n));at=st+s.N;rows.push(s);
    steps.push('<b>'+s.name+'</b>: '+s.need+(o.hosts?' hosts + 2 = '+s.want+' addresses':' addresses')+(s.want===s.N?' is already a power of 2':', rounded up to '+s.N)+', so /'+s.n+'. Range '+s.first+' to '+s.last+'.')});
  var used=rows.reduce(function(t,s){return t+(s.fits?s.N:0)},0),free=[];gaps.forEach(function(g){free=free.concat(cover(str(g[0]),str(g[1])))});
  var left=at<=b.end?{first:str(at),last:str(b.end),N:b.end-at+1}:null;if(left)free=free.concat(cover(left.first,left.last));
  return {block:b,rows:rows,ok:ok,used:used,asked:L.reduce(function(t,s){return t+s.want},0),rounded:L.reduce(function(t,s){return t+s.N},0),left:left,freeN:b.N-used,free:free,steps:steps}}
/* merge blocks into the fewest blocks; levels = the pairwise merges, for the figure and the steps */
function aggregate(list){var cur=list.map(function(x){return block(x)}).sort(function(x,y){return x.num-y.num||x.n-y.n}),levels=[cur.map(function(x){return x.cidr})],steps=[];
  cur=cur.filter(function(x,i){return !cur.some(function(y,j){return j!==i&&(y.n<x.n||(y.n===x.n&&j<i))&&y.num<=x.num&&y.end>=x.end})});
  for(;;){var did=false,nx=[];var big=Math.max.apply(null,cur.map(function(x){return x.n}));
    for(var i=0;i<cur.length;i++){var x=cur[i],y=cur[i+1];if(y&&x.n===big&&y.n===big&&y.num===x.end+1&&x.num%(2*x.N)===0){var m=block(x.first+'/'+(x.n-1));nx.push(m);steps.push(x.cidr+' and '+y.cidr+' are the two halves of '+m.cidr+'.');did=true;i++}else nx.push(x)}
    if(!did){for(var j=0;j<cur.length-1;j++){var p=cur[j],q=cur[j+1];if(p.n===q.n&&q.num===p.end+1&&p.num%(2*p.N)===0){var w=block(p.first+'/'+(p.n-1));cur.splice(j,2,w);steps.push(p.cidr+' and '+q.cidr+' are the two halves of '+w.cidr+'.');did=true;break}}if(!did)break;levels.push(cur.map(function(z){return z.cidr}));continue}
    cur=nx;levels.push(cur.map(function(z){return z.cidr}))}
  return {out:cur.map(function(x){return x.cidr}),single:cur.length===1?cur[0].cidr:null,levels:levels,steps:steps}}
/* why two blocks cannot merge, or null when they can */
function mergeWhy(a,b){var x=block(a),y=block(b);if(x.num>y.num){var t=x;x=y;y=t}if(x.n!==y.n)return 'size';if(y.num!==x.end+1)return 'gap';return x.num%(2*x.N)?'align':null}
/* classful addressing */
function cls(a){var b=Math.floor(ip(a)/16777216),c=b<128?'A':b<192?'B':b<224?'C':b<240?'D':'E';return {cls:c,n:{A:8,B:16,C:24}[c]||null,lead:{A:'0',B:'10',C:'110',D:'1110',E:'1111'}[c],firstByte:b,bits:bin8(b)}}
E={ip:ip,str:str,bits:bits,bin8:bin8,hex:hex,comma:comma,size:size,mask:function(n){return str(maskNum(n))},maskToPrefix:maskToPrefix,isPow2:isPow2,roundUp:roundUp,prefixOf:prefixOf,keyByte:keyByte,
 block:block,contains:contains,aligned:aligned,cover:cover,fit:fit,split:split,vlsm:vlsm,aggregate:aggregate,mergeWhy:mergeWhy,cls:cls};
return E})();
if(typeof module!=='undefined'&&module.exports)module.exports=NAE;
