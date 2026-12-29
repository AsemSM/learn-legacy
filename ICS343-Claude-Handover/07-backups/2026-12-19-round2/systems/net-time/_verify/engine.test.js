/* node systems/net-time/_verify/engine.test.js */
var E=require('../engine.js'),n=0,f=0;function eq(w,a,b){n++;if(JSON.stringify(a)!==JSON.stringify(b)){f++;console.log('FAIL',w,a,'want',b)}}
eq('p1 s15',E.transmission(10000,1e8),100);eq('p1 s16',E.propagation(2000,2e8),10);eq('p1 s24',E.propagation(5000),25);
eq('bank 30',E.transmission(12000,1e7),1200);eq('bank 31',E.propagation(2e6),10000);eq('bank 32',E.delay({tr:1000,pg:2000,proc:500,queue:4000,n:3}).total,26000);
eq('ch7',E.delay({L:10000,R:1e8,d:40000,proc:20,queue:50,n:2}).total,1060);eq('s20',E.throughput([200,100,150]),{rate:100,at:1});eq('Q7-9',E.throughput([140,170,150]).at,0);
var R=99;function r(k){R=(R*1103515245+12345)%2147483648;return 1+R%k}
for(var i=0;i<200;i++){var o={L:r(20000),R:r(100)*1e6,d:r(90)*1000,proc:r(50),queue:r(90),n:r(5)-1},d=E.delay(o),last=d.events[d.events.length-1];eq('events end at the formula',Math.abs(last.t1-d.total)<1e-3,true)}
console.log('net-time: '+n+' checks, '+f+' failed');process.exit(f?1:0);
