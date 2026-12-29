/* node courses/net343/ch3c/_verify/keys.js: bank, own and set keys against plain arithmetic (the engine is not used here), and the shape of every item */
var fs=require('fs'),path=require('path'),QB=[],QB_INFO,n=0,bad=0,B=__dirname+'/../../booklets/';
function ev(f){eval(fs.readFileSync(f,'utf8').replace(/^var /gm,''))}
ev(__dirname+'/../bank.js');ev(__dirname+'/../questions.js');var own=QB.length;fs.readdirSync(B).filter(function(d){return /^ch3c-/.test(d)}).forEach(function(d){ev(B+d+'/questions.js')});
var I={};QB.forEach(function(q){if(I[q.id]){bad++;console.log('DUP id',q.id)}I[q.id]=q});
function num(s){s=String(s).replace(/<[^>]+>/g,'').replace(/,/g,'').replace(/\u2212/g,'-');var m=/-?\+?\d+(\.\d+)?/.exec(s);return m?+m[0]:NaN}
function k(id,want,tol){n++;var q=I['Q3C-'+id],v=num(q.o[q.a]);if(!(Math.abs(v-want)<=(tol||1e-9))){bad++;console.log('BAD Q3C-'+id,q.o[q.a],'want',want)}}
function c(id,r,col,want,tol){n++;var x=I[id].a.rows[r][col],v=num([].concat(x.a)[0]);if(!(Math.abs(v-want)<=(tol||1e-9))){bad++;console.log('BAD',id,r,col,x.a,'want',want)}}
var e=Math.exp;
k(9,2);k(10,1);k(14,.5*e(-1),.001);k(15,e(-1),.001);k(16,1000*e(-2),1);k(17,500*e(-1),1);k(18,250*e(-.5),1);k(19,.25*e(-.5),.001);k(21,1000*e(-1),1);k(22,500*e(-.5),1);k(23,250*e(-.25),1);k(24,.5*e(-.5),.001);k(25,.25*e(-.25),.001);k(27,10000*.184,1);k(28,10000*.368,1);k(29,100);k(31,2000*e(-2),1);k(34,14);k(35,3);k(36,16);k(38,6);
k(41,.3*.8*.6,.0005);k(42,.084+.144+.224,.0005);k(43,(1-.084)*.084,.0005);k(44,e(-1),.001);k(51,1);k(52,10);k(53,15);k(54,1);k(55,.8);k(56,.5);k(57,100);k(58,.1);k(62,.7);k(69,512);k(71,400);k(76,51200);k(77,2000);k(78,30);k(79,250);k(80,5120);k(82,250);k(83,1.205);k(84,12);k(85,6);k(86,14);k(87,0);k(88,31);k(94,8);k(106,(12-1.5)/4);k(107,8e6*.005);k(108,1);
function L(s){return s.replace(/[\[\]]/g,'').replace(/\u2212/g,'-').trim().split(/\s+/).map(Number)}
var H=[[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]];function enc(b){return [0,1,2,3].map(function(j){return b.reduce(function(s,x,i){return s+(x==null?0:x?1:-1)*H[i][j]},0)})}
n++;if(String(L(I['Q3C-109'].o[I['Q3C-109'].a]))!==String(enc([0,1,1,null]))){bad++;console.log('BAD 109')}
n++;if(enc([0,1,1,null]).reduce(function(s,v,j){return s+v*H[2][j]},0)!==4){bad++;console.log('BAD 110')}
/* own items and sets */
c('G3C-5',2,1,.5*e(-1),.001);c('G3C-5',2,2,.5*e(-.5),.001);c('G3C-5',3,1,250*e(-1),1);c('G3C-5',3,2,250*e(-.5),1);[1,2,3,4].forEach(function(K,r){c('G3C-4',r,1,(1<<K)-1);c('G3C-4',r,3,3*((1<<K)-1))});
[[1000,10],[1000,100],[3000,10]].forEach(function(x,r){c('G3C-9',r,3,x[0]/200);c('G3C-9',r,5,x[0]/200*2*x[1])});c('G3C-10',2,1,48);c('G3C-10',5,1,12);
c('P3-14',3,1,.916*.084,.0006);c('P3-14',4,1,.776*.776*.224,.0006);
[500,1000,2000].forEach(function(f,r){var G=f/2000;c('B-ch3c-aloha-1-2',r,1,G);c('B-ch3c-aloha-1-2',r,2,G*e(-2*G),.001);c('B-ch3c-aloha-1-2',r,3,f*e(-2*G),2);c('B-ch3c-aloha-1-2',r,4,G*e(-G),.001);c('B-ch3c-aloha-1-2',r,5,f*e(-G),2)});
[[400,100],[2400,10],[200,1000]].forEach(function(x,r){c('B-ch3c-min-frame-1',r,4,x[0]/200*2*x[1]);c('B-ch3c-min-frame-1',r,5,x[0]/200*2*x[1]/8)});c('B-ch3c-min-frame-2',0,4,512);c('B-ch3c-min-frame-2',1,4,10000);
[['ch3c-cdma-1',[1,1,0,null],[0,null,1,1]],['ch3c-cdma-2',[0,1,0,1],[1,0,0,0]]].forEach(function(s){enc(s[1]).forEach(function(v,j){c('B-'+s[0]+'-1',4,j+2,v)});var f=enc(s[2]);s[2].forEach(function(b,i){c('B-'+s[0]+'-2',i,1,f.reduce(function(a,v,j){return a+v*H[i][j]},0));n++;if(I['B-'+s[0]+'-2'].a.rows[i][3].a!==(b==null?'silent':String(b))){bad++;console.log('BAD',s[0],i)}})});
enc([0,0,1,null]).forEach(function(v,j){c('G3C-16',4,j+2,v)});[4,4,0,-4].forEach(function(v,i){c('G3C-17',i,1,v)});
/* order of minus signs: the checker must accept -1 typed for the printed minus */
var NP=fs.readFileSync(__dirname+'/../../../../systems/net-practice/engine.js','utf8'),npm=/var (\w+)=\(function/.exec(NP),E=new Function(NP+';return '+npm[1])();
[['\u22121','-1'],['+1','1'],['+3','3']].forEach(function(x){n++;if(!E.right({a:x[0],norm:'num'},x[1])){bad++;console.log('np-grid does not accept',x)}});
QB.forEach(function(q){if(q.miss)Object.keys(q.miss).forEach(function(m){n++;if(+m===q.a||!q.o[m]){bad++;console.log('BAD miss',q.id,m)}});(q.o||[]).forEach(function(o,i){if(q.o.indexOf(o)!==i){bad++;console.log('DUP option',q.id)}});
  if(q.kind==='np-grid')q.a.rows.forEach(function(r){r.forEach(function(x){if(x&&x.slips)Object.keys(x.slips).forEach(function(s){n++;if(E.right(x,s)){bad++;console.log('SLIP equals key',q.id,s)}})})})});
console.log(own+' items, '+(QB.length-own)+' set parts, '+n+' checks, '+bad+' bad');process.exit(bad?1:0);
