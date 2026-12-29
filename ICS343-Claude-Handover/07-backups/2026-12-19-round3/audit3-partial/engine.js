/* net-practice engine (no DOM): compares one typed cell with its key, and a whole grid in the order a student fills it.
   Cell shapes are in README.md. Tested by _verify/engine.test.js. */
var NPE=(function(){
 function s(x){return String(x==null?'':x).replace(/[\u2212\u2010-\u2015]/g,'-').replace(/\u00a0/g,' ').trim()}
 var N={
  text:function(x){x=s(x).toLowerCase().replace(/\s+/g,'').replace(/[.;]$/,'').replace(/\*\*/g,'^');return /^(inf|infinity|infinite|unreachable|oo)$/.test(x)?'\u221e':x},
  num:function(x){x=s(x).replace(/[,\s]/g,'').replace(/[\u2070\u00b9\u00b2\u00b3\u2074-\u2079]+/g,function(e){return '^'+e.replace(/./g,function(c){return '\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079'.indexOf(c)})}).replace(/\*\*/g,'^');if(/^(inf|infinity|infinite|unreachable|oo|\u221e)$/i.test(x))return '\u221e';
   var W='zero one two three four five six seven eight nine ten'.split(' ').indexOf(x.toLowerCase());if(W>=0)return String(W);
   x=x.replace(/^[a-z_]+[:=]?(?=-?\d)/i,'');var pw=/^([+-]?\d+(?:\.\d+)?)(?:[x\u00d7*\u00b7]10\^(-?\d+)|\^(-?\d+))/i.exec(x);if(pw)return String(+(pw[2]!=null?pw[1]*Math.pow(10,+pw[2]):Math.pow(+pw[1],+pw[3])).toPrecision(12));
   var f=/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)/.exec(x),m=/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i.exec(x);
   if(f)return String(+(f[1]/f[2]).toPrecision(9));return m?String(+m[0]):'?'+x.toLowerCase()},
  ip:function(x){x=s(x).replace(/\s/g,'');return x.replace(/\d+/g,function(d){return String(+d)})},
  /* letters where case counts (Base64): m is not M */
  exact:function(x){return s(x)},
  hex:function(x){x=s(x).replace(/0x/gi,'').replace(/[\s:.,_-]/g,'').toUpperCase();return x.replace(/^0+(?=.)/,'')},
  bin:function(x){return s(x).replace(/^0b/i,'').replace(/[\s_,]/g,'')},
  /* a set: any order, 'and' is a separator, 'port 2' is 2, 'S3 port 2' is S3-2, a cable S3-S1 is S1-S3 */
  set:function(x){return s(x).toLowerCase().replace(/[{}()]/g,'').replace(/\s+-\s+/g,'-').replace(/([a-z]\d+)(?:[\s-]*port\s*|\s*-?p)(\d)/g,'$1-$2').replace(/\b(ports?|packets?|rows?|columns?|cables?)\s*(?=[a-z]?\d)/g,'').replace(/\band\b|[&+]/g,',').split(/[,;\s]+/).filter(Boolean).map(function(t){return /^([a-z]+\d*)-([a-z]+\d*)$/.test(t)?t.split('-').sort().join('-'):t}).sort().join(',')}};
 function norm(v,n){return (N[n]||N.text)(v)}
 function keys(b){return Array.isArray(b.a)?b.a:[b.a]}
 function isBlank(c){return c&&typeof c==='object'&&'a' in c}
 /* other honest ways to write the same answer; a wrong value never passes (see _verify/engine.test.js) */
 var NONE=/^(none|nothing|-|\u2205|empty|leftout|n\/a)$/,KILO={k:1e3,thousand:1e3,m:1e6,million:1e6};
 function paths(x){return s(x).toLowerCase().replace(/\)/g,' ').replace(/->|=>|[\u2192\u21d2>,(\s]/g,'-').replace(/-+/g,'-').replace(/^-|-$/g,'')}
 function sig(x){return x.replace(/^-?0*\.?0*/,'').replace('.','').length}
 function near(t,k){var x=+t,y=+k;if(!isFinite(x)||!isFinite(y)||Number.isInteger(y))return false;var a=sig(t),c=sig(k);return a>=3&&a<=15&&+y.toPrecision(a)===x||c>=3&&c<=15&&a>c&&+x.toPrecision(c)===y}
 /* 'C at port 3' is C-3, '7 via B', '7/B' and 'B 7' are 7 B, 'router B' is B, 'switch 4' is S4. Only for keys made of single letters and numbers. */
 var FILL=/^(from|via|by|through|at|on|is|port|router|switch|station|host|node)$/;
 function toks(x){return s(x).toLowerCase().replace(/\b(switch|router)\s*(?=\d)/g,function(w){return w.charAt(0)}).replace(/[\s,:;=\/()>\u2192-]+/g,' ').replace(/([a-z])(?=\d)/g,'$1 ').replace(/(\d)(?=[a-z])/g,'$1 ').trim().split(' ').filter(function(w){return !FILL.test(w)})}
 function loose(k,v){var a=toks(k),b=toks(v);if(!a.some(function(w){return /[a-z]/.test(w)})||!a.every(function(w){return /^([a-z]|\d+)$/.test(w)}))return false;
  return a.join()===b.join()||a.length===2&&/\d/.test(a[0])&&!/\d/.test(a[1])&&b[0]===a[1]&&b[1]===a[0]&&b.length===2}
 /* marks around an answer that say nothing: =, ≈, quotes, brackets, a full stop, a base sign */
 function bare(v){var x=s(v).replace(/^[=\u2248~\s]+/,'').replace(/^["'\u201c\u2018]+|["'\u201d\u2019]+$/g,'').replace(/^\(([^()]*)\)$/,'$1').replace(/\.$/,'').replace(/(\u2081\u2086|\u2082)$/,'').trim();return x||s(v)}
 function same(b,k,v){var n=b.norm,t=norm(v,n),y=norm(k,n);if(y===t&&n!=='num')return true;
  if(n==='num'){if(/\d\s*(?:or|and|to|-|\?|;)\s*[-+]?\d/i.test(s(v)))return false;if(/^[\d.]+\s*%$/.test(s(v))&&+y>0&&+y<1)t=String(+(parseFloat(s(v))/100).toPrecision(12));if(y===t)return true;if(b.tol&&isFinite(+t)&&isFinite(+y)&&Math.abs(t-y)<=b.tol+1e-9)return true;if(near(t,y))return true;if(y==='0'&&/^(none|nothing|no|-)$/i.test(s(v)))return true;
   var m=/^([\d.,\s]+?)\s*(k|thousand|m|million)(?:bits?|bytes?|bps|b|hz)?(?:\/s)?$/i.exec(s(v)),z=m&&+m[1].replace(/[,\s]/g,'')*KILO[m[2].toLowerCase()];return !!m&&Math.abs(z-y)<1e-6}
  if(n==='hex')return /^[0-9A-F]+H$/.test(t)&&t.slice(0,-1)===y;
  if(n==='ip')return !/\//.test(keys(b).join())&&/^[\d.]+\/\d+$/.test(t)&&t.replace(/\/\d+$/,'')===y;
  if(n==='set'){if(NONE.test(y))return NONE.test(norm(v,'text'))||t==='0'||/^no(ports?|stations?)$/.test(norm(v,'text'));return !/\d-\d/.test(y)&&norm(s(v).replace(/(\d+)\s*(?:-|to)\s*(\d+)/g,function(w,p,q){var o=[];for(p=+p;p<=+q&&o.length<99;p++)o.push(p);return o.join(',')}),'set')===y}
  if(n&&n!=='text'||b.sel)return false;
  if(NONE.test(y))return NONE.test(t);
  if(/^\d+$/.test(y))return t.replace(/^port/,'')===y;
  if(/^\/\d+$/.test(y))return '/'+t===y;
  return loose(k,v)||/[a-z]/i.test(y)&&paths(v)===paths(k)&&paths(k)!==''}
 function right(b,v){return norm(v,b.norm)!==''&&keys(b).some(function(k){return same(b,k,v)||same(b,k,bare(v))})}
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
