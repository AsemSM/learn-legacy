/* node systems/net-time/_verify/channel.test.js */
var C=require('../channel.js'),n=0,bad=0;function eq(m,a,b){n++;if(JSON.stringify(a)!==JSON.stringify(b)){bad++;console.log('BAD',m,a,'want',b)}}function cl(m,a,b,t){n++;if(Math.abs(a-b)>t){bad++;console.log('BAD',m,a,'want',b)}}
eq('m4 s10',C.backoff({K:2,unit:2}).values,[0,2,4,6]);eq('Q34',C.backoff({K:3,unit:2}).max,14);eq('Q35',C.backoff({K:2,unit:2}).mean,3);eq('Q36',C.backoff({K:4,unit:1}).count,16);eq('Q88',C.backoff({K:5,unit:1}).max,31);
eq('m4 s12',C.vulnerable({kind:'pure',tfr:200/200e3*1e3}),2);eq('m4 s16',C.vulnerable({kind:'slotted',tfr:1}),1);
[[1000,0,.135,135],[500,0,.184,184],[250,0,.152,152],[1000,1,.368,368],[500,1,.303,303],[250,1,.195,195]].forEach(function(r){var a=C.aloha({bits:200,rate:200e3,fps:r[0],slotted:r[1]});cl('S',a.S,r[2],.0006);eq('ok',Math.round(a.ok),r[3]);var p=C.aloha({bits:200,rate:200e3,fps:r[0],slotted:r[1]});cl('second method',p.ok,r[0]*Math.exp((r[1]?-1:-2)*p.G),1e-6)});
cl('D3',C.aloha({bits:1000,rate:1e7,fps:5000}).ok,1840,1);cl('D3s',C.aloha({bits:1000,rate:1e7,fps:10000,slotted:1}).ok,3680,2);
eq('min',C.minFrame({rate:1e7,tp:25.6}),{tp:25.6,tfr:51.2,bits:512,bytes:64});eq('Q77',C.minFrame({rate:1e8,d:2000}).bits,2000);eq('Q78',C.minFrame({rate:1e8,d:240}).bytes,30);eq('Q81',C.minFrame({rate:1e9,d:500}).bytes,625);eq('Q80',C.maxLength({bits:512,rate:1e7}),5120);eq('Q57',C.bitLength({rate:1e8,d:200}),100);
var t=C.two({tp:25,tfr:40,b:23});eq('D7',[t.collide,t.aSees,t.bSees,t.atA,t.bEnd],[true,false,true,48,63]);eq('D6a',C.two({tp:10,tfr:100,b:8}).collide,true);eq('D6b',C.two({tp:10,tfr:100,b:11}).bSends,false);t=C.two({tp:10,tfr:100,b:4});eq('Q85',[t.aSent,t.bSent],[14,6]);
cl('P13',C.few([.2,.3,.4]).total,.452,1e-9);cl('P13b',C.few([.2,.3,.4]).each[1],.144,1e-9);
eq('bank 7',C.survivors([.2,.8,2.7,3.3,4.9,5.4,7,9.2].map(function(x){return {t:x}}),1).filter(Boolean).length,2);
eq('saw',C.stopWait({tr:2,pg:3,ack:1}).end,9);eq('saw lost',C.stopWait({tr:2,pg:3,ack:1,lose:'frame'}).sends,2);
/* random: detection in every case exactly when Tfr >= 2Tp (worst start just before Tp) */
for(var i=0;i<200;i++){var tp=1+Math.random()*50,f=tp*(1+Math.random()*2),w=C.two({tp:tp,tfr:f,b:tp-1e-5});eq('rule',w.aSees,f>=2*tp);}
/* Poisson simulation against S = G e^-2G */
var G=.5,N=200000,ts=[];for(i=0;i<N;i++)ts.push(Math.random()*N/G);ts.sort(function(a,b){return a-b});var ok=0;for(i=0;i<N;i++)if((i===0||ts[i]-ts[i-1]>=1)&&(i===N-1||ts[i+1]-ts[i]>=1))ok++;cl('simulated S',ok/(N/G),.184,.006);
console.log('channel: '+n+' checks, '+bad+' bad');process.exit(bad?1:0);
