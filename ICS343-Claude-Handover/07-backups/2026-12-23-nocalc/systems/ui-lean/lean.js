/* ui-lean: rules written for one theme are switched off while another theme is in use.
   The browser tested every theme's rules against every element on each slide change. Each run of rules that only one theme can use is
   wrapped, in place, in an @media block, so the order of the cascade is unchanged; the block is on only while <html> is in that theme. */
(function(){var H=document.documentElement,B=[],seen=[],TOK=/\[data-(?:pal|theme)(?:="[^"]*")?\]|:not\(\[data-(?:pal|theme)(?:="[^"]*")?\]\)/g;
function split(s){var o=[],d=0,a=0,q='';for(var i=0;i<s.length;i++){var c=s[i];if(q){if(c===q)q=''}else if(c==='"'||c==="'")q=c;else if(c==='('||c==='[')d++;else if(c===')'||c===']')d--;else if(c===','&&!d){o.push(s.slice(a,i).trim());a=i+1}}o.push(s.slice(a).trim());return o}
/* the theme conditions on <html> of one selector; '' when it applies in every theme */
function cond(s){if(!/^(html|:root)/.test(s))return '';var d=0,i=0,q='';for(;i<s.length;i++){var c=s[i];if(q){if(c===q)q='';continue}if(c==='"')q=c;else if(c==='('||c==='[')d++;else if(c===')'||c===']')d--;else if(!d&&/[\s>+~]/.test(c))break}
 var m=s.slice(0,i).match(TOK);return m?m.filter(function(x,j){return m.indexOf(x)===j}).sort().join(''):''}
function key(r){if(!r.selectorText)return '';var k=[],p=split(r.selectorText);for(var i=0;i<p.length;i++){var c=cond(p[i]);if(!c)return '';if(k.indexOf(c)<0)k.push(c)}return k.sort().join(',')}
function on(k){return k.split(',').some(function(x){return H.matches('html'+x)})}
function wrap(box){var L=box.cssRules,i=L.length-1;while(i>=0){var r=L[i];if(r.type===4||r.type===12){wrap(r);i--;continue}
  var k=r.type===1?key(r):'';if(!k){i--;continue}var a=i;while(a>0&&L[a-1].type===1&&key(L[a-1])===k)a--;
  var t='';for(var j=a;j<=i;j++)t+=L[j].cssText+'\n';
  try{box.insertRule('@media '+(on(k)?'all':'not all')+'{'+t+'}',i+1);var m=L[i+1];if(m.cssRules.length!==i-a+1){box.deleteRule(i+1)}else{for(j=i;j>=a;j--)box.deleteRule(j);B.push([k,m,on(k)])}}catch(e){}
  i=a-1}}
function scan(){[].forEach.call(document.querySelectorAll('style'),function(s){if(seen.indexOf(s)>=0||!s.sheet)return;seen.push(s);try{wrap(s.sheet)}catch(e){}})}
function sync(){B.forEach(function(b){var o=on(b[0]);if(o!==b[2]){b[2]=o;b[1].media.mediaText=o?'all':'not all'}})}
new MutationObserver(sync).observe(H,{attributes:true,attributeFilter:['data-pal','data-theme']});
function go(){scan();sync()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(go,0)});else setTimeout(go,0);
window.__lean=function(){return {blocks:B.length,on:B.filter(function(b){return b[2]}).length}}})();
