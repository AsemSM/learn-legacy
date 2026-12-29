/* net-small, CDMA: Walsh tables, encoding and decoding with chips (pure, runs in node). Defines NSW. Chips are arrays of +1 and -1. */
var NSW=(function(){
'use strict';
function bad(m){throw new Error(m)}
function walsh(o){var n=o.n||o,W=[[1]];if(!(n>=1)||(n&(n-1)))bad('The number of stations in a Walsh table is a power of 2');while(W.length<n)W=W.map(function(r){return r.concat(r)}).concat(W.map(function(r){return r.concat(r.map(function(v){return -v}))}));return W}
function tableSize(m){var n=1;while(n<m)n*=2;return n}
function sg(v){return v>0?'+'+v:v<0?'\u2212'+(-v):'0'}
function seq(a){return '['+a.map(sg).join(' ')+']'}
function dval(b){return b==null||b===''||b==='-'||b==='silent'?0:+b===1?1:+b===0?-1:bad('A bit is 1, 0 or null for silent')}
function dot(a,b){if(a.length!==b.length)bad('Sequences of different length');return a.reduce(function(s,v,i){return s+v*b[i]},0)}
/* cdmaEncode({bits:[1,0,null,1], chips?}) -> d, rows d*c, channel */
function cdmaEncode(o){var C=o.chips||walsh(tableSize(o.bits.length)),d=o.bits.map(dval),rows=d.map(function(v,i){return C[i].map(function(c){return c*v||0})}),ch=C[0].map(function(_,k){return rows.reduce(function(s,r){return s+r[k]},0)});
  return {chips:C.slice(0,o.bits.length),d:d,rows:rows,channel:ch,steps:d.map(function(v,i){return 'Station '+(i+1)+': '+sg(v)+' \u00d7 '+seq(C[i])+' = '+seq(rows[i])}).concat('Add column by column: '+seq(ch))}}
/* cdmaDecode({channel, chip}) -> products, sum, value, bit */
function cdmaDecode(o){var p=o.channel.map(function(v,i){return v*o.chip[i]||0}),s=p.reduce(function(a,b){return a+b},0),v=s/o.chip.length;return {products:p,sum:s,value:v,bit:v===1?1:v===-1?0:v===0?null:bad('This channel does not fit these chips'),steps:['Products: '+seq(p),'Sum: '+sg(s),'Divide by '+o.chip.length+': '+sg(v)]}}
return {walsh:walsh,walshSize:tableSize,sg:sg,chipSeq:seq,chipDot:dot,cdmaEncode:cdmaEncode,cdmaDecode:cdmaDecode}})();
if(typeof module!=='undefined'&&module.exports)module.exports=NSW;
