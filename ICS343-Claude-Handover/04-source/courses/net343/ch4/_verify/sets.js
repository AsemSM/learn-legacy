/* node courses/net343/ch4/_verify/sets.js: keys of the ch4 problem sets against systems/net-switch and plain arithmetic */
var E=require('../../../../systems/net-switch/engine.js'),fs=require('fs'),B=__dirname+'/../../booklets/',n=0,bad=0;
function load(d){var QB=[];eval(fs.readFileSync(B+d+'/questions.js','utf8'));return QB}
function c(Q,i,r,k,v,tol){n++;var x=Q[i].a.rows[r][k],a=String([].concat(x.a)[0]);var ok=tol!=null?Math.abs(parseFloat(a.replace(/,/g,''))-v)<=tol:a.toLowerCase().replace(/[:\s]/g,'')===String(v).toLowerCase().replace(/[:\s]/g,'');if(!ok){bad++;console.log('BAD part',i,r,k,a,'want',v)}}
function hx(d){var s='';eval(fs.readFileSync(B+d+'/booklet.js','utf8').replace('BOOKLET=','s='));return (JSON.stringify(s).match(/<code>([0-9A-F ]+)<\/code>/g)||[]).join(' ').replace(/<\/?code>/g,'')}
var Q=load('ch4-read-arp'),f=E.frame(hx('ch4-read-arp'));c(Q,0,0,1,f.dst);c(Q,0,1,1,f.src);c(Q,0,2,1,f.type);c(Q,1,0,1,f.dstType);c(Q,2,0,1,f.arp.kind);c(Q,2,1,1,f.arp.senderIp);c(Q,2,2,1,f.arp.targetIp);c(Q,3,0,0,E.size(28).padding);c(Q,3,0,2,E.size(28).frame);
Q=load('ch4-read-arp-2');f=E.frame(hx('ch4-read-arp-2'));c(Q,0,0,1,f.dst);c(Q,0,1,1,f.dstType);c(Q,0,2,1,f.src);c(Q,0,3,1,f.arp.kind);c(Q,0,4,1,f.arp.senderIp);c(Q,0,5,1,f.arp.senderMac);c(Q,1,1,1,f.arp.targetMac);c(Q,1,2,1,f.arp.senderIp);
Q=load('ch4-sizes');[28,300].forEach(function(p,r){var z=E.size(p);c(Q,0,r,1,z.padding);c(Q,0,r,2,z.frame);c(Q,0,r,3,z.bits);c(Q,0,r,4,z.bits/10);c(Q,0,r,5,z.bits/100)});c(Q,1,0,1,E.frames(3200));c(Q,1,1,1,3200-3000);c(Q,1,3,1,3200+18*3);c(Q,2,0,1,8/64*100);
Q=load('ch4-address-bits');E.line('D3:0A:61:2F:90:07').rows.slice(0,3).forEach(function(x,r){c(Q,0,r,1,x.bin);c(Q,0,r,2,x.sent)});c(Q,1,1,1,E.type('D3:0A:61:2F:90:07').type);f=E.fromLine('0100000011110000'+'0'.repeat(32));c(Q,2,0,1,f.slice(0,2));c(Q,2,1,1,f.slice(3,5));c(Q,2,2,1,E.type(f).type);
Q=load('ch4-arp-trip');c(Q,0,2,1,E.nextHop({from:'10.2.3.40',to:'10.2.8.15',prefix:24,router:'10.2.3.1'}).ask);
Q=load('ch4-efficiency');var e=E.efficiency({m:1500,bits:1500,mbps:10});c(Q,0,0,1,e.tp);c(Q,0,1,1,e.tfr);c(Q,0,2,1,e.a,1e-6);c(Q,0,3,1,e.eff*100,.1);e=E.efficiency({m:1500,bits:512,mbps:10});c(Q,1,0,1,e.a,.001);c(Q,1,1,1,e.eff*100,.1);c(Q,2,0,1,2*E.prop(1500));c(Q,2,1,1,E.minFrame(1500,10));
Q=load('ch4-generations');[10,100,1000,10000].forEach(function(m,r){c(Q,0,r,1,E.txTime(512,m))});c(Q,0,1,2,E.maxLength(100)+' m');c(Q,0,2,2,E.maxLength(1000)+' m');
Q=load('ch4-design');c(Q,0,3,1,100*10*80/28800,.01);c(Q,1,0,1,10*.25);c(Q,1,2,1,50*10*1e5*8/3600/1e3,.5);c(Q,2,0,1,100*10*80/28800+2.5+50*10*.8/3600,.01);
console.log(n+' set checks, '+bad+' bad');process.exit(bad?1:0);
