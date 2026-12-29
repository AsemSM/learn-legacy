/* node systems/net-code/_verify/engine.test.js : worked examples, homework 3, published odd answers, 200 random cases by a second method */
var fs=require('fs'),path=require('path'),E=new Function(fs.readFileSync(path.join(__dirname,'..','engine.js'),'utf8')+'\nreturn NCE')(),n=0,bad=0;
function eq(name,a,b){n++;a=JSON.stringify(a);b=JSON.stringify(b);if(a!==b){bad++;console.log('FAIL',name,a,'expected',b)}}
/* examples */
eq('noise',[1500,12e3,100e3,100e6].map(function(r){return E.noise({rate:r,seconds:.002}).bits}),[3,24,200,200000]);
eq('28 cases',E.locations({n:8,errors:2}).count,28);eq('block',E.block({k:8,r:2}).invalid,768);
eq('burst',E.burst({sent:'01000100100000011'.slice(0,17),received:'01011101000000011'.slice(0,17)}).first,4);
eq('d',[E.distance({x:'000',y:'011'}).d,E.distance({x:'10101',y:'11110'}).d,E.distance({x:'10101',y:'10000'}).d],[2,3,2]);
eq('dmin',E.dmin({words:['000','011','101','110']}).dmin,2);eq('dmin3',E.dmin({words:['00000','01011','10101','11110']}).dmin,3);
eq('P3-5',E.linear({words:['00000','01011','10111','11111']}).xor,'11100');
eq('parity',['1001011','0001100','1000000','1110111'].map(function(d){return E.parity({data:d}).bit}),['0','0','1','0']);
eq('five cases',['10111','10011','10110','00110','01011'].map(function(d){return E.parityCheck({word:d}).syndrome}),['0','1','1','0','1']);
eq('2D',E.parity2d({rows:['1100111','1011101','0111001','0101001']}).block,['11001111','10111011','01110010','01010011','01010101']);
eq('2D one',E.check2d({block:['11001111','10011011','01110010','01010011','01010101']}).at,{row:2,col:3});
eq('crc',E.crc({data:'1001',div:'1011'}).codeword,'1001110');eq('quot',E.crc({data:'1001',div:'1011'}).quotient,'1010');
eq('windows',E.crc({data:'1001',div:'1011'}).steps.map(function(s){return s.window}),['1001','0100','1000','0110']);
eq('syn ok',E.crcCheck({word:'1001110',div:'1011'}).syndrome,'000');eq('syn bad',E.crcCheck({word:'1000110',div:'1011'}).syndrome,'011');
eq('P3-10',E.crc({data:'101001111',div:'10111'}).codeword,'1010011110101');
eq('poly',E.poly({bits:'1000011'}).poly,'x⁶ + x + 1');var pd=E.polyDivide({dividend:'1001000',div:'1011'});eq('polydiv',[pd.quotientText,pd.remainderText],['x³ + x','x² + x']);
eq('burst chance',[E.burstChance({div:'100000111',L:9}).detect.toFixed(3),E.burstChance({div:'100000111',L:15}).detect.toFixed(3),E.burstChance({div:'1100101',L:7}).detect.toFixed(4),E.burstChance({div:'1100101',L:10}).detect.toFixed(4),E.burstChance({div:'1100101',L:5}).detect],['0.992','0.996','0.9688','0.9844',1]);
eq('crc32',[E.burstChance({r:32,L:33}).miss*1e12|0,E.burstChance({r:32,L:55}).miss*1e12|0],[465,232]);
eq('table 3.3',(function(){var o=[];for(var i=0;i<16;i++)o.push(E.crc({data:('000'+i.toString(2)).slice(-4),div:'1011'}).codeword);return [o[1],o[8],o[15],E.linear({words:o}).dmin,E.cyclic({words:o}).cyclic]})(),['0001011','1000101','1111111',3,true]);
eq('4-bit sum',[E.checksum({words:[7,11,12,0,6],bits:4}).checksum,E.checksumCheck({words:[7,11,12,0,6,9],bits:4}).result],[9,0]);
var W=['3456','ABCC','02BC','EEEE'];eq('16-bit',[E.checksum({words:W}).sumHex,E.checksum({words:W}).checksumHex],['D1CD','2E32']);
eq('16-bit rx',[['3456','ABCC','02BC','EEEE','2E32'],['3456','ABCE','02BC','EEEE','2E32'],['3456','ABCE','02BA','EEEE','2E32']].map(function(x){return E.checksumCheck({words:x}).resultHex}),['0000','FFFD','0000']);
eq('sizes',[1,2,3,4,5,6,7,10].map(function(m){return E.hamSize({m:m}).r}),[2,3,3,3,4,4,4,4]);
eq('ham',E.hamEncode({data:'1001101'}).codeword,'10011100101');eq('ham bits',E.hamEncode({data:'1001101'}).steps.map(function(s){return s.bit}).join(''),'1001');
var h=E.hamCheck({word:'10010100101'});eq('ham rx',[h.syndrome,h.position,h.corrected,h.data],['0111',7,'10011100101','1001101']);
/* homework 3, question 1 */
var c=E.crc({data:'101101011',div:'10011'}),e=E.flip({word:c.codeword,pos:5});console.log('hw3 remainder',c.remainder,'codeword',c.codeword,'received',e.word,'syndrome',E.crcCheck({word:e.word,div:'10011'}).syndrome,'odd?',E.generator({div:'10011'}).odd);
/* bank numbers */
eq('bank ham',['1011','0110','1101'].map(function(d){return E.hamEncode({data:d}).codeword}),['1010101','0110011','1100110']);
eq('bank ham rx',['1010110','0111001','1100101'].map(function(d){return E.hamCheck({word:d}).corrected}),['1010010','0011001','1100001']);
eq('bank sums',[E.checksum({words:['0800','0100','F244','0010','1000']}).checksumHex,E.checksum({words:['0800','4A31','0001','A280']}).checksumHex,E.checksum({words:['45A2','0010','7F20','1248']}).checksumHex,E.checksum({words:[9,13,5,8],bits:4}).checksum],['F4AA','0B4D','28E5',10]);
/* random, second method: BigInt remainder, mod (2^16 - 1), syndrome = XOR of the positions that hold a 1 */
var seed=7;function R(k){seed=(seed*1103515245+12345)%2147483648;return Math.floor(seed/65536)%k}function rb(k){var s='';for(var i=0;i<k;i++)s+=R(2);return s}
for(var t=0;t<200;t++){var d='1'+rb(3+R(9)),g='1'+rb(1+R(4))+'1',r=g.length-1,v=BigInt('0b'+d)<<BigInt(r),G=BigInt('0b'+g);for(var i=d.length-1;i>=0;i--)if((v>>BigInt(i+r))&1n)v^=G<<BigInt(i);
  var rem=v.toString(2);while(rem.length<r)rem='0'+rem;var C=E.crc({data:d,div:g});eq('rnd crc '+d+'/'+g,C.remainder,rem);eq('rnd copies',[E.copies({data:d,div:g}).rem,E.copies({dividend:C.codeword,div:g}).left],[rem,C.codeword.replace(/1/g,'0')]);eq('rnd rx',E.crcCheck({word:C.codeword,div:g}).accept,true);
  var pq=E.polyDivide({dividend:C.dividend,div:g});eq('rnd poly',pq.remainder,E.powers({bits:C.remainder}).powers);eq('rnd quot',pq.quotient,E.powers({bits:C.quotient}).powers);
  var ws=[];for(i=0;i<3+R(3);i++)ws.push(1+R(65535));var s=ws.reduce(function(x,y){return x+y},0)%65535;if(!s)s=65535;eq('rnd sum',E.checksum({words:ws}).checksum,65535-s);
  var hc=E.hexColumns({words:ws}),raw=0;hc.columns.forEach(function(q,k){raw+=q.write*Math.pow(16,k)});raw+=hc.carry*65536;eq('rnd hex cols',raw,ws.reduce(function(x,y){return x+y},0));
  var m=rb(1+R(11)),H=E.hamEncode({data:m}),syn=function(x){var y=0;for(var k=1;k<=x.length;k++)if(x[x.length-k]==='1')y^=k;return y};eq('rnd ham',syn(H.codeword),0);var ps=1+R(H.n),f=E.flip({word:H.codeword,pos:ps}).word,hr=E.hamCheck({word:f});eq('rnd ham fix',[hr.position,hr.corrected,hr.data,syn(f)],[ps,H.codeword,m,ps]);
  var rows=[];for(i=0;i<2+R(3);i++)rows.push('');var wd=2+R(6);rows=rows.map(function(){return rb(wd)});var B=E.parity2d({rows:rows}).block;eq('rnd 2d',E.check2d({block:B}).detected,false);var rr=R(B.length),cc=R(B[0].length),B2=B.slice();B2[rr]=E.flip({word:B2[rr],pos:cc+1,from:'left'}).word;eq('rnd 2d at',E.check2d({block:B2}).at,{row:rr+1,col:cc+1})}
console.log(n+' checks, '+bad+' failed');process.exit(bad?1:0);
