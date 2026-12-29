/* net-time, sharing and waiting: Stop-and-Wait, ALOHA, CSMA, CSMA/CD (pure, runs in node). Defines NTC.
   Times in any one unit unless a name says otherwise; rates in bit/s, lengths in bits, distances in metres, microseconds out. */
var NTC=(function(){
'use strict';
function bad(m){throw new Error(m)}
function rnd(x){return Math.round(x*1e6)/1e6}
/* stopWait({tr,pg,ack,timeout,lose:null|'frame'|'ack'}) : events for one frame and, if needed, its resend */
function stopWait(o){var tr=o.tr,pg=o.pg,ak=o.ack,ev=[],t=0,to=o.timeout||rnd(tr+2*pg+ak+(o.slack||2));
  function send(t0,lost,again){ev.push({k:'frame',t0:t0,lost:lost,again:again});return lost?null:t0+pg+tr}
  function ack(t0,lost){ev.push({k:'ack',t0:t0,lost:lost});return lost?null:t0+pg+ak}
  var a=send(0,o.lose==='frame',false),b=null;if(a!=null)b=ack(a,o.lose==='ack');
  if(b==null){ev.push({k:'timeout',t:to});var dup=o.lose==='ack';a=send(to,false,true);if(dup)ev.push({k:'dup',t:a});b=ack(a,false)}
  ev.push({k:'next',t:b});return {events:ev,timeout:to,end:rnd(b),sends:ev.filter(function(e){return e.k==='frame'}).length}}
/* survivors(frames:[{s,t}], len) : pure ALOHA, any overlap destroys both */
function survivors(fr,len){return fr.map(function(a,i){return !fr.some(function(b,j){return i!==j&&Math.abs(a.t-b.t)<len-1e-9})})}
/* slots([[stations in slot 1],...]) : one station succeeds, two or more collide */
function slots(S){return S.map(function(s){return s.length===0?'empty':s.length===1?'ok':'collision'})}
function vulnerable(o){return o.kind==='pure'?2*o.tfr:o.kind==='slotted'?o.tfr:o.tp}
/* aloha({bits,rate,fps,slotted}) or {g,tfr(us),slotted} */
function aloha(o){var tfr=o.tfr!=null?o.tfr:rnd(o.bits/o.rate*1e6),per=1e6/tfr,G=o.g!=null?o.g:o.fps/per,S=G*Math.exp((o.slotted?-1:-2)*G);
  return {tfr:tfr,perSec:rnd(per),G:rnd(G),S:S,ok:S*per,offered:G*per,steps:['T_fr = '+tfr+' us','G = '+rnd(G),'S = '+S.toFixed(3),'S x '+rnd(per)+' frame times per second = '+Math.round(S*per)]}}
function backoff(o){var m=Math.pow(2,o.K)-1,a=[];for(var r=0;r<=m;r++)a.push(rnd(r*o.unit));return {count:m+1,maxR:m,values:a,max:rnd(m*o.unit),mean:rnd(m*o.unit/2)}}
/* stations with their own sending probabilities in a slot */
function few(p){var each=p.map(function(x,i){return p.reduce(function(a,y,j){return j===i?a:a*(1-y)},x)});return {each:each,total:each.reduce(function(a,b){return a+b},0)}}
function prop(d,v){return rnd(d/(v||2e8)*1e6)}
/* minFrame({rate,tp(us)} or {rate,d,v}) -> bits, bytes */
function minFrame(o){var tp=o.tp!=null?o.tp:prop(o.d,o.v),b=rnd(2*tp*o.rate/1e6);return {tp:tp,tfr:rnd(2*tp),bits:b,bytes:rnd(b/8)}}
function maxLength(o){return rnd(o.bits/o.rate/2*(o.v||2e8))}
/* two(o:{tp,tfr,a,b}) : two stations tp apart start at a and b (a <= b). Who hears whom, who notices */
function two(o){var a=o.a||0,b=o.b,tp=o.tp,f=o.tfr,atB=rnd(a+tp),atA=rnd(b+tp),senses=b>=atB&&b<atB+f;
  if(senses)return {collide:false,bSends:false,atB:atB,why:'B hears A and waits'};
  if(b>=atB+f)return {collide:false,bSends:true,atB:atB};
  return {collide:true,bSends:true,atB:atB,atA:atA,aEnd:rnd(a+f),bEnd:rnd(b+f),aSees:atA<a+f,bSees:atB<b+f,aSent:rnd(Math.min(f,atA-a)),bSent:rnd(Math.min(f,atB-b)),meet:rnd((a+b+tp)/2),meetAt:rnd((b-a+tp)/2/tp)}}
function bitLength(o){return rnd(o.rate*prop(o.d,o.v)/1e6)}
return {stopWait:stopWait,survivors:survivors,slots:slots,vulnerable:vulnerable,aloha:aloha,backoff:backoff,few:few,prop:prop,minFrame:minFrame,maxLength:maxLength,two:two,bitLength:bitLength}})();
if(typeof module!=='undefined'&&module.exports)module.exports=NTC;
