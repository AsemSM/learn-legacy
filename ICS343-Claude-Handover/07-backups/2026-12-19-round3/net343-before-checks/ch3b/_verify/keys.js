/* node courses/net343/ch3b/_verify/keys.js : checks the calculated keys of the bank questions and of our own items by methods that do
   not use systems/net-code (long division on BigInt, sums modulo 65535, XOR of positions), and the published odd answers. */
var fs=require('fs'),path=require('path'),Q={},QB=[],n=0,bad=0,here=path.join(__dirname,'..');
['bank.js','questions.js'].forEach(function(f){new Function('QB',fs.readFileSync(path.join(here,f),'utf8'))(QB)});
var B=path.join(here,'..','booklets');fs.readdirSync(B).filter(function(d){return /^ch3b-/.test(d)}).forEach(function(d){new Function('QB',fs.readFileSync(path.join(B,d,'questions.js'),'utf8'))(QB)});
QB.forEach(function(q){if(Q[q.id]){bad++;console.log('DUPLICATE ID',q.id)}Q[q.id]=q});
function key(id){var q=Q[id];return q.o[q.a]}
function has(id,s){n++;var k=key('Q3B-'+id);if(String(k).replace(/,/g,'').indexOf(String(s))<0){bad++;console.log('CHECK Q3B-'+id,'key "'+k+'" does not hold "'+s+'"')}}
function eq(name,a,b){n++;if(String(a)!==String(b)){bad++;console.log('FAIL',name,a,'expected',b)}}
function rem(N,g){var v=BigInt('0b'+N),G=BigInt('0b'+g),L=g.length,i;for(i=N.length-L;i>=0;i--)if((v>>BigInt(i+L-1))&1n)v^=G<<BigInt(i);v=v.toString(2);while(v.length<L-1)v='0'+v;return v}
function crc(d,g){return d+rem(d+g.slice(1).replace(/./g,'0'),g)}
function ones(s){return s.replace(/0/g,'').length}
function dist(a,b){var c=0;for(var i=0;i<a.length;i++)if(a[i]!==b[i])c++;return c}
function syn(w){var y=0;for(var k=1;k<=w.length;k++)if(w[w.length-k]==='1')y^=k;return y}
function enc(d,r){var len=d.length+r,w,i,m=Math.pow(2,r);for(i=0;i<m;i++){var a=[],j=0,b=i;for(var q=len;q>=1;q--)if((q&(q-1))===0){a.push((b>>Math.log2(q))&1)}else a.push(d[j++]);w=a.join('');if(syn(w)===0)return w}}
function cs(ws,b){var M=Math.pow(2,b)-1,s=ws.reduce(function(x,y){return x+y},0)%M||M;return M-s}
function h4(v){return ('000'+v.toString(16)).slice(-4).toUpperCase()}
has(29,24);has(30,200000);has(31,10000);has(34,28);has(35,'k = 20 n = 25 r = 5');has(36,256);has(37,768);has(40,3);has(41,2);
has(42,dist('10101','10000'));has(43,dist('00000','11111'));has(44,dist('10101','11110'));has(46,3);has(47,3);has(48,5);has(50,3);has(53,3);has(54,'01100');has(55,'00000');
has(56,['1001011','0001100','1000000','1110111'].map(function(d){return ones(d)%2}).join(' '));has(57,1);has(58,'Error: the number');has(62,'Syndrome 1: discard');has(70,12);has(71,'3 zeros; 4');has(72,'3 bits');has(73,'101');has(74,'111');
has(75,'x⁴ + x³ + x² + 1');has(76,1);has(77,(1-Math.pow(.5,5)).toFixed(3));has(78,(1-Math.pow(.5,6)).toFixed(3));has(79,(1-Math.pow(.5,7)).toFixed(3));has(81,(1-Math.pow(.5,8)).toFixed(3));
has(82,crc('101001111','10111'));has(83,crc('1010','1011'));has(84,crc('1001','1011'));has(85,rem('1000110','1011'));has(86,'1010');has(87,33);has(89,'1011000');has(90,'1101001');has(91,'x⁴ + x + 1');
has(97,cs([7,11,12,0,6],4));has(98,'complement is 0');has(99,cs([9,13,5,8],4));
has(100,h4(cs([0x0800,0x0100,0xF244,0x0010,0x1000],16)));has(101,h4(cs([0x0800,0x4A31,0x0001,0xA280],16)));has(102,h4(cs([0x45A2,0x0010,0x7F20,0x1248],16)));
has(108,'n = 7 k = 4');has(109,4);has(110,enc('1011',3));has(111,enc('0110',3));has(112,enc('1101',3));
[[113,'1010110'],[114,'0111001'],[115,'1100101'],[116,'10010100101']].forEach(function(x){var s=syn(x[1]),i=x[1].length-s;has(x[0],x[1].slice(0,i)+(x[1][i]==='1'?'0':'1')+x[1].slice(i+1))});has(118,5);
/* figures: what the drawn values say must match the key */
var f27=Q['Q3B-27'].fig.rows,a=[];for(var i=0;i<12;i++)if(f27[0].word[i]!==f27[1].word[i])a.push(i+1);eq('27 figure',a[a.length-1]-a[0]+1,6);eq('27 wrong bits',a.length,4);has(27,6);
function odd(b){var r=[],c=[];b.forEach(function(w,i){if(ones(w)%2)r.push(i+1)});for(var j=0;j<b[0].length;j++){var k=0;b.forEach(function(w){k+=+w[j]});if(k%2)c.push(j+1)}return r+'|'+c}
eq('65',odd(Q['Q3B-65'].fig.block),'2|5');eq('66',odd(Q['Q3B-66'].fig.block),'|2,6');eq('69',Q['Q3B-69'].fig.map(function(f){return odd(f.block)==='|'}),'true,false,false,false');eq('G9',odd(Q['G3B-9'].fig.block),'|');
/* our own items and sets */
function cells(id){var o=[];Q[id].a.rows.forEach(function(r){r.forEach(function(c){if(c&&typeof c==='object'&&'a' in c)o.push(Array.isArray(c.a)?c.a[0]:c.a)})});return o}
eq('G10',cells('G3B-10').pop(),rem('1110000','1011'));eq('G16',['0000100','0011010','0010010','0000111'].filter(function(e){return !/1/.test(rem(e,'1101'))}),key('G3B-16'));
eq('G18',cells('G3B-18').pop(),h4(cs([0x9A3C,0x77F1],16)));eq('G20',cells('G3B-20').pop(),enc('1010',3));eq('G21 codeword valid',syn(cells('G3B-21')[4]),0);
eq('crc-1',cells('B-ch3b-crc-1-3')[1],crc('101001111','10111'));eq('crc-2 rem',cells('B-ch3b-crc-2-2').pop(),rem('1101001110000','10011'));var w2=cells('B-ch3b-crc-2-5');eq('crc-2 syndrome',w2[1],rem(w2[0],'10011'));eq('crc-2 flip',dist(w2[0],crc('110100111','10011')),1);
eq('crc-3',cells('B-ch3b-crc-3-1')[2],crc('10110','1101'));Q['B-ch3b-crc-3-2'].a.rows.forEach(function(r){eq('crc-3 '+r[0],[].concat(r[1].a)[0],rem(r[0],'1101'));eq('decision',r[2].a,/1/.test([].concat(r[1].a)[0])?'discard':'accept')});eq('crc-3 third accepted',Q['B-ch3b-crc-3-2'].a.rows[2][2].a,'accept');
eq('sum-1',cells('B-ch3b-checksum-1-2')[2],h4(cs([0x5A2F,0x1C80,0xE3B4],16)));eq('sum-1 cancels',cs([0x5A2F,0x1C8A,0xE3AA],16),cs([0x5A2F,0x1C80,0xE3B4],16));eq('sum-2 A',cells('B-ch3b-checksum-2-1')[2],cs([13,6,9,14,2],4));eq('sum-2 B',cells('B-ch3b-checksum-2-2')[2],h4(cs([0x0001,0xF203,0xF4F5,0xF6F7],16)));
eq('ham-1',cells('B-ch3b-hamming-1-3').pop(),enc('1100101',4));eq('ham-1 repaired',cells('B-ch3b-hamming-1-4').pop(),enc('1100101',4));eq('ham-2',cells('B-ch3b-hamming-2-1').pop(),enc('10010110',4));eq('ham-2 two errors',cells('B-ch3b-hamming-2-3')[2],2^7);
var mx=cells('B-ch3b-mixed-1-1');eq('mixed',[mx[1],mx[3],mx[5]],['10111',crc('1011','1101'),enc('1011',3)]);eq('mixed sum',cells('B-ch3b-mixed-1-4')[2],h4(cs([0x7FFF,0x9001],16)));eq('mixed syndrome',cells('B-ch3b-mixed-1-2')[0],rem('0000011','1101'));
var pos={};QB.forEach(function(q){if(q.kind==='mcq')pos[q.a]=(pos[q.a]||0)+1});
console.log(QB.length+' questions and parts, '+n+' checks, '+bad+' failed; answer positions '+JSON.stringify(pos));process.exit(bad?1:0);
