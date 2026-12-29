/* node systems/net-addr/_verify/engine.test.js : slides, homework 2, published odd answers, 200 random cases against a bit-string method */
var E=require('../engine.js'),n=0,f=0;
function eq(w,a,b){n++;if(JSON.stringify(a)!==JSON.stringify(b)){f++;console.log('FAIL',w,JSON.stringify(a),'want',JSON.stringify(b))}}
var b=E.block('167.199.170.82/27');eq('s11',[b.first,b.last,b.N,b.mask,b.notMask],['167.199.170.64','167.199.170.95',32,'255.255.255.224','0.0.0.31']);
eq('s4',[E.bits('128.11.3.31'),E.hex('128.11.3.31')],['10000000000010110000001100011111','80 0B 03 1F']);
eq('s14',[E.fit(1000).n,E.fit(1000).N,E.aligned('18.14.12.0',1024),E.aligned('18.14.13.0',1024),E.ip('18.14.12.0')],[22,1024,true,false,302910464]);
var v=E.vlsm('14.24.74.0/24',[10,60,120]);eq('s16',v.rows.map(function(r){return r.cidr+' '+r.last}),['14.24.74.0/25 14.24.74.127','14.24.74.128/26 14.24.74.191','14.24.74.192/28 14.24.74.207']);
eq('s18',[v.used,v.left,v.free.map(function(x){return x.cidr})],[208,{first:'14.24.74.208',last:'14.24.74.255',N:48},['14.24.74.208/28','14.24.74.224/27']]);
eq('s20',E.aggregate(['160.70.14.0/26','160.70.14.64/26','160.70.14.128/26','160.70.14.192/26']).single,'160.70.14.0/24');
eq('P7-18',E.aggregate(['16.27.24.0/26','16.27.24.64/26','16.27.24.128/25']).single,'16.27.24.0/24');
eq('no merge',[E.aggregate(['10.1.1.0/24','10.1.2.0/24']).out.length,E.mergeWhy('10.1.1.0/24','10.1.2.0/24'),E.mergeWhy('10.1.0.0/24','10.1.2.0/24'),E.mergeWhy('10.1.0.0/24','10.1.1.0/25'),E.mergeWhy('10.1.0.0/24','10.1.1.0/24')],[2,'align','gap','size',null]);
/* homework 2, question 3 */
var h=E.vlsm('130.56.16.0/21',[500,500,250,250,50,50,50]);eq('hw2',h.rows.map(function(r){return r.cidr}),['130.56.16.0/23','130.56.18.0/23','130.56.20.0/24','130.56.21.0/24','130.56.22.0/26','130.56.22.64/26','130.56.22.128/26']);
eq('hw2 free',[h.left,h.freeN],[{first:'130.56.22.192',last:'130.56.23.255',N:320},320]);
eq('hw2 rest',[E.ip('130.56.255.255')-E.ip('130.56.24.0')+1,59392/1024,59392/64,E.cover('130.56.24.0','130.56.255.255').map(function(x){return x.cidr})],[59392,58,928,['130.56.24.0/21','130.56.32.0/19','130.56.64.0/18','130.56.128.0/17']]);
var s=E.split('130.56.0.0/16',1024);eq('hw2 1024',[s.n,s.N,s.first.last,s.last.first,s.last.last],[26,64,'130.56.0.63','130.56.255.192','130.56.255.255']);
/* published odd answers */
eq('P7-3',['01011110101100000111010100010101','10001001100011101101000000110001','01010111100001000011011100001111'].map(function(x){return E.str(parseInt(x,2))}),['94.176.117.21','137.142.208.49','87.132.55.15']);
eq('P7-5',['119.0.0.0','239.0.0.0','223.0.0.0'].map(function(x){return E.cls(x).cls}),['A','D','C']);
eq('P7-7',[E.size(0),E.size(14),E.size(32)],[4294967296,262144,1]);eq('P7-9',[E.mask(0),E.mask(14),E.mask(30)],['0.0.0.0','255.252.0.0','255.255.255.252']);
eq('P7-11',['255.225.0.0','255.192.0.0','255.255.255.6'].map(E.maskToPrefix),[null,10,null]);
var p=E.vlsm('80.70.56.0/21',[500,500,250,250,50,50,50]);eq('P7-21',[p.rows[4].cidr,p.left.first,p.left.N],['80.70.62.0/26','80.70.62.192',320]);
eq('P7-19',E.cover('12.44.190.0','12.44.191.255')[0].cidr,'12.44.190.0/23');
eq('overflow',[E.vlsm('10.0.0.0/24',[100,70,20]).ok,E.vlsm('10.0.0.0/24',[100,70,20]).rounded],[false,288]);
eq('hosts',[E.fit(63,true).n,E.fit(62,true).n,E.fit(120,false).n,E.fit(127,true).n],[25,26,25,24]);
/* second method: bit strings */
var R=1234567;function rnd(k){R=(R*1103515245+12345)%2147483648;return R%k}
for(var i=0;i<200;i++){var a=[1+rnd(223),rnd(256),rnd(256),rnd(256)].join('.'),q=1+rnd(32),B=a.split('.').map(function(x){return ('0000000'+(+x).toString(2)).slice(-8)}).join(''),
  dot=function(s){return s.match(/.{8}/g).map(function(x){return parseInt(x,2)}).join('.')},F=dot(B.slice(0,q)+'0'.repeat(32-q)),L=dot(B.slice(0,q)+'1'.repeat(32-q)),M=dot('1'.repeat(q)+'0'.repeat(32-q)),k=E.block(a+'/'+q);
  eq('rnd '+a+'/'+q,[k.first,k.last,k.mask],[F,L,M]);eq('mask',E.maskToPrefix(M),q);
  /* cover then aggregate gives back the range; the parts tile it, each aligned */
  var x=rnd(100000)*16,y=x+rnd(3000)*8+7,c=E.cover(E.str(x),E.str(y)),at=x;c.forEach(function(z){if(E.ip(z.first)!==at||at%z.N)f++;at+=z.N});eq('cover',at,y+1);
  var need=[],m=2+rnd(5);for(var j=0;j<m;j++)need.push(2+rnd(200));var w=E.vlsm('10.0.0.0/22',need);var sum=need.reduce(function(t,z){return t+E.roundUp(z)},0);eq('vlsm fits iff rounded sum fits',w.ok,sum<=1024);
  w.rows.filter(function(z){return z.fits}).forEach(function(z,ii,A){if(z.num%z.N||z.N<z.need||z.N/2>=z.need||(ii&&z.num<=A[ii-1].end))f++});
  if(w.ok)eq('vlsm free',w.free.reduce(function(t,z){return t+z.N},0),1024-sum);
  var parts=[],sp=E.split('172.16.0.0/20',1<<(1+rnd(5)));for(j=0;j<sp.count;j++)parts.push(sp.sub(j).cidr);eq('agg',E.aggregate(parts).single,'172.16.0.0/20')}
console.log('net-addr: '+n+' checks, '+f+' failed');process.exit(f?1:0);
