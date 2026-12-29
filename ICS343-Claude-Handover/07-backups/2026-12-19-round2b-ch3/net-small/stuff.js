/* net-small, stuffing: byte stuffing and bit stuffing, both directions (pure, runs in node). Defines NSS.
   Byte payloads are tokens: 'E' escape, 'F' flag, anything else is a plain data byte ('D E D D F'). Bits are a string of 0 and 1. */
var NSS=(function(){
'use strict';
function bad(m){throw new Error(m)}
function toks(s){var a=Array.isArray(s)?s.slice():String(s).trim().split(/\s+/);a=a.filter(Boolean).map(function(x){x=x.toUpperCase();return x==='ESC'?'E':x==='FLAG'?'F':x});if(!a.length)bad('Need at least one byte');return a}
function bitsOf(s){s=String(s).replace(/\s+/g,'');if(!/^[01]+$/.test(s))bad('Bits are 0 and 1 only');return s}
/* byteStuff({data}) -> cells [{b, add}] : add marks an inserted escape */
function byteStuff(o){var d=toks(o.data),c=[],st=[];d.forEach(function(b,i){var sp=b==='E'||b==='F';if(sp){c.push({b:'E',add:true});st.push('Byte '+(i+1)+' is '+b+': write an extra E before it.')}c.push({b:b,i:i})});
  var out=c.map(function(x){return x.b});return {data:d,cells:c,out:out,text:out.join(' '),added:out.length-d.length,length:out.length,
    steps:st.concat('Special bytes: '+st.length+'. Length: '+d.length+' + '+st.length+' = '+out.length+' bytes.')}}
/* byteUnstuff({data}) reads left to right; drop marks an escape the receiver removes; end = index of a bare flag */
function byteUnstuff(o){var d=toks(o.data),c=[],out=[],st=[],i=0,end=null;while(i<d.length){if(d[i]==='E'){if(i+1>=d.length)bad('An escape at the very end has no byte to protect');c.push({b:'E',drop:true});c.push({b:d[i+1],kept:true});out.push(d[i+1]);st.push('E: drop it, keep the next byte, '+d[i+1]+', as data.');i+=2}
    else if(d[i]==='F'){end=i;c.push({b:'F',end:true});st.push('F with no escape before it: the frame ends here.');break}
    else{c.push({b:d[i]});out.push(d[i]);st.push(d[i]+': a plain byte, keep it.');i++}}
  return {cells:c,out:out,text:out.join(' '),removed:c.filter(function(x){return x.drop}).length,length:out.length,end:end,steps:st}}
/* bitStuff({data}) -> cells [{b, n, add}] : n = how many 1s in a row up to here */
function bitStuff(o){var s=bitsOf(o.data),c=[],n=0,i,st=[];for(i=0;i<s.length;i++){if(s[i]==='1'){n++;c.push({b:'1',n:n,i:i});if(n===5){c.push({b:'0',add:true});st.push('Five 1s in a row end at data bit '+(i+1)+': write an extra 0.');n=0}}else{n=0;c.push({b:'0',n:0,i:i})}}
  var out=c.map(function(x){return x.b}).join('');return {data:s,cells:c,out:out,text:out,added:out.length-s.length,length:out.length,steps:st.concat('Length: '+s.length+' + '+(out.length-s.length)+' = '+out.length+' bits.')}}
/* bitUnstuff({data}) : after five 1s a 0 is dropped; a sixth 1 means a flag, not data */
function bitUnstuff(o){var s=bitsOf(o.data),c=[],n=0,i,out='',flag=null;for(i=0;i<s.length;i++){if(n===5){if(s[i]==='0'){c.push({b:'0',drop:true});n=0;continue}flag=i;c.push({b:'1',n:6,end:true});break}
    if(s[i]==='1')n++;else n=0;c.push({b:s[i],n:n});out+=s[i]}
  return {cells:c,out:out,text:out,removed:c.filter(function(x){return x.drop}).length,length:out.length,flagAt:flag,steps:['Count the 1s. After five in a row, remove the next bit if it is 0.','Removed: '+c.filter(function(x){return x.drop}).length+'. Left: '+out.length+' bits.']}}
return {byteStuff:byteStuff,byteUnstuff:byteUnstuff,bitStuff:bitStuff,bitUnstuff:bitUnstuff}})();
if(typeof module!=='undefined'&&module.exports)module.exports=NSS;
