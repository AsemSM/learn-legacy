/* node systems/net-small/_verify/stuff.test.js */
var S=require('../stuff.js'),n=0,bad=0;function eq(a,b,m){n++;if(a!==b){bad++;console.log('BAD',m,'\n got',a,'\nwant',b)}}
eq(S.byteStuff({data:'D E D D F D D E E D F D'}).text,'D E E D D E F D D E E E E D E F D','slide byte example');
eq(S.byteStuff({data:'D E D D F D D E E D F D'}).length,17,'17');
[['A F B','A E F B'],['A E B','A E E B'],['A E F B','A E E E F B'],['A E E B','A E E E E B']].forEach(function(p){eq(S.byteStuff({data:p[0]}).text,p[1],'four cases')});
eq(S.bitStuff({data:'0001111111001111101000111111111110000111'}).text,'00011111011001111100100011111011111010000111','slide bit example');
eq(S.bitStuff({data:'0001111111001111101000'}).text,'000111110110011111001000','book fig 3.7');
eq(S.bitStuff({data:'01111110'}).text,'011111010','flag-like');
eq(S.byteUnstuff({data:'D E E E F D'}).text,'D E F D','unstuff');
eq(S.bitUnstuff({data:'0111110111110101111100'}).text,'0111111111110111110','bank 25');
eq(S.bitUnstuff({data:'01111110'}).flagAt,6,'flag');eq(S.byteUnstuff({data:'D F D'}).end,1,'bare flag');
for(var k=0;k<300;k++){var b='',L=1+Math.floor(Math.random()*50);while(b.length<L)b+=Math.random()<.75?'1':'0';var s=S.bitStuff({data:b});eq(s.text,b.replace(/11111/g,'111110'),'regex second method');eq(S.bitUnstuff({data:s.text}).text,b,'round trip');eq(/111111/.test(s.text),false,'no flag');
  var d=[];for(var i=0;i<L;i++)d.push('DEF'[Math.floor(Math.random()*3)]);d=d.join(' ');var t=S.byteStuff({data:d});eq(t.text,d.replace(/([EF])/g,'E $1'),'byte second method');eq(S.byteUnstuff({data:t.text}).text,d,'byte round trip')}
console.log(n+' checks, '+bad+' bad');process.exit(bad?1:0);
