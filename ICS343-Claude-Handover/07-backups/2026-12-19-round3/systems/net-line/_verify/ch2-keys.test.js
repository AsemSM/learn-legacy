/* node systems/net-line/_verify/ch2-keys.test.js : recomputes the numeric and waveform keys of ch2 (questions, checks, problem sets) */
var fs=require('fs'),path=require('path'),vm=require('vm'),E=require('../engine.js'),R=path.join(__dirname,'..','..','..','courses','net343'),n=0,bad=0;
function load(fl){var c={console:console,use:function(){return new Proxy({},{get:function(){return function(){return {}}}})}};vm.createContext(c);vm.runInContext('var S=[],QB=[],AFTER={},LESSON={},QB_INFO={};',c);fl.forEach(function(f){vm.runInContext(fs.readFileSync(f,'utf8'),c)});return c}
var C=load([path.join(R,'ch2','content.js'),path.join(R,'ch2','questions.js')]),Q={};C.QB.concat(C.S.filter(function(s){return s.q})).forEach(function(q){Q[q.id]=q});
function num(x){return parseFloat(String(x).replace(/−/g,'-').replace(/[ \u00a0]/g,''))}
function ok(c,m){n++;if(!c){bad++;console.log('FAIL',m)}}
function near(a,b,t){return Math.abs(a-b)<=(t||1e-6)*Math.max(1,Math.abs(b))}
function key(id,v,t){var q=Q[id];if(!q){ok(false,id+' missing');return}ok(near(num(q.o[q.a]),v,t),id+': key '+q.o[q.a]+', engine '+v)}
/* questions and checks */
key('check-period',E.period({T:.02}).f);key('check-bandwidth',150+30);ok(/12 kbps/.test(Q['check-capacity'].o[1])&&near(E.shannon({B:3000,snr:15}).C,12000),'check-capacity');
Q['check-capacity'].o[1]='12';ok(near(E.wavelength({v:2e8,f:1e7}).lambda,20)&&near(E.wavelength({v:3e8,f:1e7}).lambda,30),'check-lambda');
key('check-4b5b',50);key('check-guard',E.fdm({n:8,b:50,guard:2}).total);key('check-tdm',E.tdm({n:3,rate:64000,unit:8,framing:1}).linkRate/1000);key('check-review-t1',E.tdm({n:10,rate:64000,unit:8,framing:1}).linkRate/1000);
key('G2-5',270);key('G2-7',E.wavelength({v:3e8,f:4e14}).lambda*1e6);key('G2-10',600);key('G2-15',E.dB(1000));key('G2-16',E.ratio(4),.01);key('G2-17',3);key('G2-18',50*30*80*8/1000);key('G2-19',E.bitLength({v:2e8,N:5e6}).length);
key('G2-20',E.nyquist({B:4000,L:4}).rate/1000);key('G2-21',E.ratio(30));ok(near(E.shannon({B:2e6,snr:255}).C,16e6)&&near(E.nyquist({B:2e6,rate:12e6}).L,8),'G2-23');key('P2-32',E.nyquist({B:200,L:4}).rate);key('G2-33',3000);
key('G2-46',E.fdm({n:4,b:4,from:60}).channels[2][0]);ok(E.fdm({n:10,b:90,guard:10}).total<=1000&&E.fdm({n:11,b:90,guard:10}).total>1000,'G2-47');key('P2-41',E.fdm({n:10,b:4,guard:.5}).total);
key('G2-50',E.tdm({n:6,rate:2000,unit:4}).frameRate);key('G2-58',16);key('P2-4',200);key('G2-56',3);
[['G2-26','nrzl',{}],['G2-27','nrzi',{start:1}],['G2-28','manchester',{}],['G2-29','dmanchester',{start:1}]].forEach(function(x){var q=Q[x[0]],t=q.fig.traces[0],d=E.decode(Object.assign({code:x[1],levels:t.levels,perBit:t.perBit},x[2]));ok(d.ok&&d.bits===q.o[q.a],x[0]+' '+d.bits);ok(q.o.filter(function(o){return o===d.bits}).length===1,x[0]+' one right option')});
ok(!E.decode({code:'ami',levels:[1,1,0,-1],perBit:true}).ok,'G2-30');ok(E.decode({code:'nrzi',levels:[1,1,-1,-1,-1,1],perBit:true,start:-1}).bits==='101001','check-nrzi');
var H=E.encode({code:'dmanchester',bits:'1001',start:1}).levels,g=Q['G2-38'].a.rows;for(var i=0;i<4;i++)[0,1].forEach(function(h){ok(g[h][i+1].a===(H[2*i+h]>0?'+':'−'),'G2-38 bit '+(i+1)+' half '+h)});
/* problem sets: every grid blank by hand-listed engine values, in row order */
function blanks(a){var o=[];a.rows.forEach(function(r){r.forEach(function(c){(c&&c.parts||[c]).forEach(function(x){if(x&&typeof x==='object'&&x.a!=null)o.push(Array.isArray(x.a)?x.a[0]:x.a)})})});return o}
function set(name,vals){var c=load([path.join(R,'booklets',name,'questions.js')]);c.QB.forEach(function(q,k){if(q.kind==='nl-wave'){E.encode(q.a);ok(true);return}var b=blanks(q.a),v=vals[k+1];if(!v){ok(false,name+' '+(k+1)+' has no check');return}ok(b.length===v.length,name+' '+(k+1)+' count '+b.length+' vs '+v.length);
  b.forEach(function(x,i){var t=v[i];ok(typeof t==='string'?x===t:near(eval(String(x).replace('−','-')),t,.006),name+' part '+(k+1)+' blank '+(i+1)+': '+x+' vs '+t)})})}
var P=E.period;set('ch2-signals-1',{1:[P({f:24}).T*1e3,P({f:8e6}).T*1e6,P({f:14e4}).T*1e6,P({T:5}).f,P({T:12e-6}).f/1e3],2:[90,0,90],3:[2100,1100,20,20,40,240]});
var N=E.nyquist,Sh=E.shannon;set('ch2-limits-1',{1:[E.dB(.9),5*E.ratio(-10),E.ratio(12),12],2:[.2/20e-6,E.dB(1e4),400,E.dB(400)],3:[1e4,Sh({B:20,snrdb:40}).C,100,Sh({B:1,snrdb:20}).C],4:[6,8,6,4,N({B:1,rate:4}).bits,N({B:.5,rate:3}).bits,4,8]});
var BL=function(r){return E.bitLength({v:2e8,N:r}).length};set('ch2-length-1',{1:[BL(1e6),2e3,BL(1e7),2e4,BL(1e8),2e5],2:[1000,500,500],3:[16e6,16e6/56e3,16],4:[1,E.wavelength({v:2e8,f:5e7}).lambda]});
var inner=function(c){var e=E.encode({code:c,bits:'01001110',start:1});return e.changes};set('ch2-wave-1',{5:[inner('nrzl'),inner('nrzi'),inner('manchester'),inner('dmanchester')]});
var kp=function(c,b){var L=E.encode({code:c,bits:b+b+b+b+b,start:1}).levels.slice(2);return L.every(function(x){return x===L[0]})?'loses':'keeps'};set('ch2-wave-2',{4:[].concat.apply([],['rz','ami','pseudo','nrzl','nrzi','manchester'].map(function(c){return [kp(c,'0'),kp(c,'1')]}))});
var sp=function(b){return b.split('')};set('ch2-wave-3',{1:sp(E.decode({code:'nrzi',levels:[1,1,1,-1,1,1,1,-1],perBit:true,start:-1}).bits),2:sp(E.decode({code:'dmanchester',levels:[-1,1,1,-1,1,-1,1,-1,1,-1,-1,1,-1,1,-1,1],start:-1}).bits),3:sp(E.decode({code:'ami',levels:[0,1,-1,1,0,0,0,-1],perBit:true}).bits),4:['AMI',3,.5]});
var b4=E.enc4b5b({bits:'010000000000000000000001'});set('ch2-4b5b-1',{1:b4.out,2:[24,30,b4.zerosIn,b4.zerosOut],3:E.dec4b5b({bits:'100101110101011'}).out.concat([100])});
var ch=E.fdm({n:4,b:5,guard:1,from:100}).channels;set('ch2-fdm-1',{1:[].concat.apply([],ch).slice(1),2:[40,9,4.5,E.fdm({n:10,b:4,guard:.5}).total],3:[10,30,12]});
function T(a){return E.tdm(a)}var t1=T({n:3,rate:1000,unit:1}),t2=T({n:8,rate:1600,unit:8}),t3=T({n:4,rate:25e4,unit:10,framing:2}),t4=T({n:24,rate:64e3,unit:8,framing:1}),t5=T({n:7,rate:4e5,unit:1}),t6=T({n:10,rate:64e4,unit:8,framing:1});
set('ch2-tdm-1',{1:[t1.inputUnit*1e3,t1.frameBits,t1.frameTime*1e3,t1.outputSlot*1e3,t1.linkRate/1e3],2:[t2.frameBits,t2.frameRate,t2.frameTime*1e3,t2.linkRate],3:[t3.frameBits,t3.frameRate,t3.frameTime*1e6,t3.linkRate/1e3,t3.overhead/1e3]});
set('ch2-tdm-2',{1:[8000,64,t4.frameBits,t4.frameRate,t4.linkRate/1e6],2:[3,7,t5.frameBits,t5.frameRate,t5.frameTime*1e6,t5.linkRate/1e6],3:[0,3,0,1,3000,1,T({rates:[150,50,50],unit:1}).linkRate]});
set('ch2-match-1',{1:['4','8','1','11','6','2','10','7','12','5','9','3']});
set('ch2-long-1',{1:[4,Sh({B:3,snr:15}).C],2:[t6.frameBits,t6.frameRate,t6.frameTime*1e6,t6.linkRate/1e6,'yes'],3:[N({B:3,L:2}).rate,'no',N({B:3,L:4}).rate,'yes'],4:[200,E.bitLength({v:2e8,N:6.48e6}).length,1296],5:[100,125,100,62.5]});
/* every slip value differs from the right one */
fs.readdirSync(path.join(R,'booklets')).filter(function(d){return /^ch2-/.test(d)}).forEach(function(d){load([path.join(R,'booklets',d,'questions.js')]).QB.forEach(function(q){if(q.kind!=='np-grid')return;JSON.stringify(q.a,function(k,x){if(x&&x.slips&&x.a!=null)Object.keys(x.slips).forEach(function(s){ok(s!==String(x.a)&&!(x.norm==='num'&&Math.abs(parseFloat(s)-eval(String([].concat(x.a)[0])))<=(x.tol||0)),q.id+' slip '+s+' equals key '+x.a)});return x})})});
console.log((bad?'ERRORS ':'ok ')+n+' checks, '+bad+' failed');process.exit(bad?1:0);
