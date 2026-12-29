/* node courses/net343/rev/_verify/keys.js : recomputes the calculation keys of rev (questions.js, bank.js, slide figures) with net-small and sim.js */
var fs=require('fs'),path=require('path'),C=require('../../../../systems/net-small/cipher.js'),S=require('./sim.js'),QB=[],vm=require('vm');C=C.NSC||C;
var ctx={QB:QB};vm.createContext(ctx);['bank.js','questions.js'].forEach(function(f){vm.runInContext(fs.readFileSync(path.join(__dirname,'..',f),'utf8'),ctx)});
['rev-one-click','rev-one-loss','rev-exam-form'].forEach(function(b){vm.runInContext(fs.readFileSync(path.join(__dirname,'../../booklets',b,'questions.js'),'utf8'),ctx)});
var I={},n=0,bad=0;QB.forEach(function(q){if(I[q.id]){bad++;console.log('DUP',q.id)}I[q.id]=q});
function eq(w,a,b){n++;if(String(a)!==String(b)){bad++;console.log('BAD',w,'has',a,'want',b)}}
function cell(id,r,c,v){var x=I[id].a.rows[r][c];eq(id+' '+r+','+c,[].concat(x&&x.a!=null?x.a:x)[0],v)}
/* bank */
eq('QM-2',I['QM-2'].o[I['QM-2'].a],S.mesh(6));eq('QM-25',I['QM-25'].o[I['QM-25'].a],'Packets '+S.gbn(0,4,1).again.join(', '));eq('QM-31',I['QM-31'].o[I['QM-31'].a],'Packet 8');eq('QM-23',/ACK 1$/.test(I['QM-23'].o[I['QM-23'].a])&&S.gbn(0,2,1).events[2].ack===1,true);
/* own items */
[4,5,10].forEach(function(k,r){cell('GR-3',r,1,S.mesh(k))});
var U=C.udp({hex:'CB84 000D 001C 001C'});[U.src,U.dst,U.total,U.data,U.direction].forEach(function(v,r){cell('GR-8',r,1,v)});
var g=S.gbn(0,3,1),s=S.sr(0,3,1);cell('GR-16',1,1,g.events[2].ack);cell('GR-16',1,2,s.events[2].ack);cell('GR-16',2,1,g.again.join(', '));cell('GR-16',2,2,s.again.join(', '));cell('GR-16',3,1,g.last);cell('GR-16',3,2,s.last);
[[0,10001],[1,11001],[2,14001]].forEach(function(x){cell('GR-18',x[0],1,x[1]);var l=x[1]+999;cell('GR-18',x[0],2,l);cell('GR-18',x[0],3,l+1)});
var t=S.tcp(701,100,4,0);[t[1],t[2],t[3],t[4]].forEach(function(v,i){cell('GR-19',i+1,1,v)});
var b=0;[[1200,0],[0,500],[1300,0]].forEach(function(x,r){b+=x[0]-x[1];cell('GR-20',r,1,b);cell('GR-20',r,2,2000-b)});
var c=S.cwnd(8,6,{6:'dup'},true),d=S.cwnd(8,6,{6:'dup'},false);c.forEach(function(r,i){cell('GR-21',0,i+1,r.c)});cell('GR-21',1,6,c[5].th);cell('GR-21',2,6,d[5].after);cell('GR-21',3,6,c[5].after);
var e=C.base64({bytes:'4E 65 74'});e.groups.forEach(function(x,i){cell('GR-1',0,i+1,x.bits);cell('GR-1',1,i+1,x.v);cell('GR-1',2,i+1,x.c)});
var f=C.base64({text:'Hi'});f.groups.forEach(function(x,i){cell('GR-23',0,i+1,x.bits);cell('GR-23',1,i+1,x.v);cell('GR-23',2,i+1,x.c)});eq('GR-23 pad',f.pad,1);
/* handshake: SYN uses one, bare ACK none, data one per byte */
[[0,2,3000],[1,2,9500],[1,3,3001],[2,2,3001],[2,3,9501],[3,2,3001],[3,3,9501],[4,2,9501],[4,3,3201]].forEach(function(x){cell('GR-11',x[0],x[1],x[2])});
/* slides: the cwnd graph of widgets.js against the published curve, Base64 of the three cases */
var w=fs.readFileSync(path.join(__dirname,'../widgets.js'),'utf8'),run=w.match(/function rev_cwndRun[\s\S]*?return out\}/)[0];vm.runInContext(run,ctx);
function curve(r){return ctx.rev_cwndRun({ssthresh:16,rounds:20,events:{3:'to',13:'dup'},reno:r}).map(function(z){return z.c}).join(' ')}
eq('Tahoe',curve(false),'1 2 4 8 1 2 4 5 6 7 8 9 10 11 12 1 2 4 6 7 8 9 10');eq('Reno',curve(true),'1 2 4 8 1 2 4 5 6 7 8 9 10 11 12 9 10 12 6 7 8 9 10 11');
vm.runInContext(w.match(/function rev_b64Html[\s\S]*?\n  return [^\n]*/)[0],ctx);[[[204,129,57],'zIE5'],[[204,129],'zIE='],[[204],'zA==']].forEach(function(x){eq('b64 '+x[1],(ctx.rev_b64Html(x[0]).match(/out">(.)/g)||[]).map(function(m){return m.slice(-1)}).join(''),x[1]);eq('net-small '+x[1],(function(){var z=C.base64({bytes:x[0].map(function(v){return ('0'+v.toString(16)).slice(-2)}).join(' ')});return z.out})(),x[1])});
U=C.udp({hex:'CB84 0035 002A 9C3F'});eq('slide udp',[U.src,U.dst,U.total,U.data].join(),'52100,53,42,34');
console.log(n+' checks, '+bad+' bad, '+QB.length+' items');process.exit(bad?1:0);
