/* net-practice engine (no DOM): compares one typed cell with its key, and a whole grid in the order a student fills it.
   Cell shapes are in README.md. Tested by _verify/engine.test.js. */
var NPE=(function(){
 function s(x){return String(x==null?'':x).replace(/[\u2212\u2013]/g,'-').replace(/\u00a0/g,' ').trim()}
 var N={
  text:function(x){x=s(x).toLowerCase().replace(/\s+/g,'').replace(/[.;]$/,'');return /^(inf|infinity|infinite)$/.test(x)?'\u221e':x},
  num:function(x){x=s(x).replace(/[,\s]/g,'');if(/^(inf|infinity|\u221e)$/i.test(x))return '\u221e';var f=/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)/.exec(x),m=/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i.exec(x);
   if(f)return String(+(f[1]/f[2]).toPrecision(9));return m?String(+m[0]):'?'+x.toLowerCase()},
  ip:function(x){x=s(x).replace(/\s/g,'');return x.replace(/\d+/g,function(d){return String(+d)})},
  hex:function(x){x=s(x).replace(/^0x/i,'').replace(/[\s:]/g,'').toUpperCase();return x.replace(/^0+(?=.)/,'')},
  bin:function(x){return s(x).replace(/[\s_]/g,'')},
  set:function(x){return s(x).replace(/[{}]/g,'').split(/[,;\s]+/).filter(Boolean).map(function(t){return t.toLowerCase()}).sort().join(',')}};
 function norm(v,n){return (N[n]||N.text)(v)}
 function keys(b){return Array.isArray(b.a)?b.a:[b.a]}
 function isBlank(c){return c&&typeof c==='object'&&'a' in c}
 function right(b,v){var t=norm(v,b.norm);if(t==='')return false;return keys(b).some(function(k){if(norm(k,b.norm)===t)return true;
   if(b.norm==='num'&&b.tol){var x=+t,y=+norm(k,'num');return isFinite(x)&&isFinite(y)&&Math.abs(x-y)<=b.tol}return false})}
 function slip(b,v){var t=norm(v,b.norm),S=b.slips||{},k=Object.keys(S).filter(function(x){return norm(x,b.norm)===t})[0];return k==null?null:(typeof S[k]==='string'?{why:S[k]}:S[k])}
 /* every blank of the grid: {b, r, c, label}, in filling order */
 function blanks(a){var H=a.head||[],L=[];(a.rows||[]).forEach(function(R,i){var f=R[0],rn=f&&typeof f==='object'?(f.head||''):(f==null?'':String(f));
   R.forEach(function(c,j){var cn=H[j]==null?'':String(H[j]),ps=isBlank(c)?[c]:c&&typeof c==='object'&&c.parts?c.parts.filter(isBlank):[];
    ps.forEach(function(b,k){L.push({b:b,r:i,c:j,p:k,row:rn,col:cn,rowIsHead:!!(f&&typeof f==='object'&&f.head)||(typeof f!=='object'&&j>0)})})})});
  if(a.order==='col')L=L.map(function(x,i){return [x,i]}).sort(function(x,y){return x[0].c-y[0].c||x[1]-y[1]}).map(function(x){return x[0]});
  return L}
 /* {ok, right, total, first: index of the first wrong or empty blank, state: per blank 'ok'|'no'|'empty', slip} */
 function check(a,vals){var L=blanks(a),first=-1,ok=0,st=L.map(function(x,i){var v=s(vals[i]),e=v===''?'empty':right(x.b,v)?'ok':'no';if(e==='ok')ok++;else if(first<0)first=i;return e});
  return {ok:ok===L.length,right:ok,total:L.length,first:first,state:st,slip:first>=0&&st[first]==='no'?slip(L[first].b,vals[first]):null}}
 return {norm:norm,keys:keys,isBlank:isBlank,right:right,slip:slip,blanks:blanks,check:check}})();
if(typeof module!=='undefined'&&module.exports)module.exports=NPE;
