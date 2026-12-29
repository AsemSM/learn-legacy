/* net-time engine (pure, runs in node). Defines NTE. Times are in microseconds (us) inside; lengths in bits, rates in bit/s,
   distances in metres, speeds in m/s. Every op returns its steps. delay is the Ch7 view; framing and channel ops join it later. */
var NTE=(function(){
'use strict';
function bad(m){throw new Error(m)}
function rnd(x){return Math.round(x*1e6)/1e6}
function comma(n){var p=String(n).split('.');p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');return p.join('.')}
/* a time in us as text with the unit a person would write */
function time(us){us=rnd(us);if(us===0)return '0 µs';if(us>=1e6)return comma(rnd(us/1e6))+' s';if(us>=1e4)return comma(rnd(us/1e3))+' ms';return comma(us)+' µs'}
function rate(r){return r>=1e9?comma(rnd(r/1e9))+' Gbps':r>=1e6?comma(rnd(r/1e6))+' Mbps':r>=1e3?comma(rnd(r/1e3))+' kbps':r+' bps'}
function dist(d){return d>=1e4?comma(rnd(d/1e3))+' km':comma(d)+' m'}
function transmission(L,R){if(!(L>0&&R>0))bad('Need a length in bits and a rate in bit/s');return rnd(L/R*1e6)}
function propagation(d,v){if(!(d>=0))bad('Need a distance in metres');return rnd(d/(v||2e8)*1e6)}
/* delay({L,R,d,v,proc,queue,n}): n routers, equal links. events = what each figure draws */
function delay(o){var n=o.n||0,tr=o.tr!=null?o.tr:transmission(o.L,o.R),pg=o.pg!=null?o.pg:propagation(o.d,o.v),pr=o.proc||0,qu=o.queue||0,t=0,ev=[];
  for(var i=0;i<=n;i++){ev.push({kind:'frame',from:i,to:i+1,t0:t,tr:tr,pg:pg});t+=tr+pg;if(pr){ev.push({kind:'proc',node:i+1,t0:t,t1:t+pr});t+=pr}if(qu&&i<n){ev.push({kind:'queue',node:i+1,t0:t,t1:t+qu});t+=qu}}
  var total=rnd((n+1)*(tr+pg+pr)+n*qu);
  return {tr:tr,pg:pg,pr:pr,qu:qu,n:n,links:n+1,events:ev,total:total,
    steps:[n+' routers mean '+(n+1)+' links.','Per link: '+[tr,pg,pr].map(time).join(' + ')+' = '+time(tr+pg+pr)+'.','Links: '+(n+1)+' × '+time(tr+pg+pr)+' = '+time((n+1)*(tr+pg+pr))+'.','Queues: '+n+' × '+time(qu)+' = '+time(n*qu)+'.','Total: '+time(total)+'.']}}
function throughput(rates){var m=Math.min.apply(null,rates);return {rate:m,at:rates.indexOf(m)}}
return {transmission:transmission,propagation:propagation,delay:delay,throughput:throughput,time:time,rate:rate,dist:dist,comma:comma}})();
if(typeof module!=='undefined'&&module.exports)module.exports=NTE;
