/* Small pure simulations behind the rev keys: window protocols, TCP acknowledgments, cwnd. No DOM. */
/* send packets from..to once, one of them lost; then repair after the time-out */
exports.gbn=function(from,to,lost){var exp=from,ev=[],i;for(i=from;i<=to;i++){if(i===lost){ev.push({p:i,act:'lost',ack:null});continue}if(i===exp){exp++;ev.push({p:i,act:'accepted',ack:exp})}else ev.push({p:i,act:'dropped',ack:exp})}
  var again=[];for(i=exp;i<=to;i++)again.push(i);return {events:ev,again:again,last:to+1,sent:to-from+1+again.length}};
exports.sr=function(from,to,lost){var ev=[],i,seen=false;for(i=from;i<=to;i++){if(i===lost){seen=true;ev.push({p:i,act:'lost',ack:null})}else ev.push({p:i,act:seen?'stored':'accepted',ack:i})}
  return {events:ev,again:[lost],last:lost,sent:to-from+2,buffered:to-lost}};
/* segments of len bytes from first; lost = index of the lost one; cumulative ACK after each arrival, then after the repair */
exports.tcp=function(first,len,n,lost){var got={},ev=[],i;function ack(){var k=0;while(got[k])k++;return first+k*len}for(i=0;i<n;i++){if(i===lost){ev.push(null);continue}got[i]=1;ev.push(ack())}if(lost!=null){got[lost]=1;ev.push(ack())}return ev};
/* cwnd per round; events {round:'to'|'dup'} */
exports.cwnd=function(th,rounds,events,reno){var c=1,out=[];for(var t=1;t<=rounds;t++){c=c<th?Math.min(2*c,th):c+1;var r={t:t,c:c};var e=(events||{})[t];if(e){th=Math.max(2,Math.floor(c/2));c=e==='dup'&&reno?th+3:1;r.th=th;r.after=c}out.push(r)}return out};
exports.mesh=function(n){return n*(n-1)/2};
