/* Math notation: plain formula text -> MathML. No DOM here, so node can test it (courses/net343/_tools/math_test.js).
   Input is text in which <sup> is \u0001...\u0002 and <sub> is \u0003...\u0002. Nothing in the course files changes: search, the tutor
   and exports keep reading "f = 1 / T", only the page draws it.
   MX.whole(text)  -> list of parts for a string that is a formula (words allowed), or null
   MX.scan(text)   -> list of parts for a sentence: strings stay strings, {m: [segments]} is a formula found inside it, or null
   A segment is one piece of a chain, "= 1/T", so a long chain can wrap at its equals signs. */
var MX=(function(){
var SUP={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'−','ʳ':'r','ⁿ':'n','ˣ':'x'},SUPR=/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻ʳⁿˣ]+/g;
var SHORT=/^(?:s|ms|µs|μs|ns|Hz|kHz|MHz|GHz|bps|kbps|Mbps|Gbps|dB|m|km|cm|mW|µW|μW|W|V|Mbaud|kbaud|baud)$/;
var LONG=/^(?:bits?|bytes?|frames?|packets?|steps?|stations?|addresses|meters?|metres?|microseconds?|milliseconds?|seconds?|milliwatts?|microwatts?|million|billion|cycles?|pages?|characters?|chips?|slots?|samples?|hertz)$/;
var WOP=/^(?:mod|AND|OR|XOR)$/,REL=/^[=≥≤≈<>≠]$/;
function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function norm(t){return t.replace(SUPR,function(x){return '\u0001'+x.split('').map(function(c){return SUP[c]}).join('')+'\u0002'})}
function lex(t){var T=[],i=0,sp=false,m;
 function push(k,v,n){T.push({k:k,v:v,sp:sp,i:i,e:i+n});i+=n;sp=false}
 while(i<t.length){var r=t.slice(i),c=t[i];
  if(/[\s\u00a0\u2003]/.test(c)){i++;sp=true;continue}
  if(c==='\u0001'||c==='\u0003'){var j=t.indexOf('\u0002',i);if(j<0){push('x',c,1);continue}push(c==='\u0001'?'sup':'sub',t.slice(i+1,j),j+1-i);continue}
  if((m=/^(?:\d{1,3}(?:[ \u00a0]\d{3})+(?!\d)|\d+(?:,\d{3})+(?!\d)|\d+(?:\.\d+)?|½)/.exec(r))){push('n',m[0],m[0].length);continue}
  if((m=/^log(?:2|10)?(?![A-Za-z0-9])/.exec(r))){push('log',m[0].slice(3),m[0].length);continue}
  if((m=/^[A-Za-zλφµμ]+/.exec(r))){push('w',m[0],m[0].length);continue}
  if((m=/^[=≥≤≈<>≠+−×·\/÷(),%°√]/.exec(r))){push('o',c,1);continue}
  if(c==='-'&&(sp||!T.length)){push('o','−',1);continue}
  push('x',c,1)}
 return T}
/* the parser: rel ( = sum )*, sum of products, a product gathers into the top of a fraction */
function P(t,words){this.s=t;this.T=lex(t);this.p=0;this.w=words;this.f=0/* a fraction, log or root */;this.h=0/* a power */;this.o=0/* an operator */;this.r=0/* a relation */}
P.prototype={
 at:function(k,v){var x=this.T[this.p];return !!x&&x.k===k&&(v==null||x.v===v)},
 adj:function(){var x=this.T[this.p];return !!x&&!x.sp},
 op:function(re){var x=this.T[this.p];return !!x&&x.k==='o'&&re.test(x.v)},
 expr:function(){var a=[],x,q;if(this.op(/^−$/)){this.p++;var nx=this.T[this.p];a.push(nx&&nx.sp?{op:'−'}:{op:'−',pre:1})}
  else if(this.op(/^\+$/)&&this.T[this.p+1]&&this.T[this.p+1].k==='n'&&!this.T[this.p+1].sp){this.p++;a.push({op:'+',pre:1})}
  x=this.prod();if(!x)return null;a.push(x);
  while(this.op(/^[+−]$/)){q=this.p;var o=this.T[this.p++].v,t=this.T[q],n=this.T[this.p];if(!this.w&&(!t.sp||!n||!n.sp)){this.p=q;break}x=this.prod();if(!x){this.p=q;break}this.o++;a.push({op:o},x)}
  return a.length===1?a[0]:{row:a}},
 prod:function(){var a=[this.fac()],q,x,o;if(!a[0])return null;
  for(;;){q=this.p;var t=this.T[q];if(!t)break;
   if(t.k==='o'&&/^[×·]$/.test(t.v)){this.p++;if(this.op(/^−$/)){this.p++;x=this.fac();if(x)x={row:[{op:'−',pre:1},x]}}else x=this.fac();if(!x){this.p=q;break}this.o++;a.push({op:t.v},x);continue}
   if(t.k==='o'&&/^[\/÷]$/.test(t.v)){var n=this.T[q+1],pv=this.T[q-1];
    if(t.v==='/'&&!this.w&&!(t.sp&&n&&n.sp)&&!(pv&&pv.v===')')&&!(n&&n.v==='('))break;
    this.p++;this.den=1;x=this.fac();this.den=0;if(!x){this.p=q;break}this.f++;a=[{num:a.length===1?bare(a[0]):{row:a},den:bare(x)}];continue}
   if(t.k==='w'&&WOP.test(t.v)){this.p++;x=this.fac();if(!x){this.p=q;break}this.o++;a.push({op:t.v,word:1},x);continue}
   break}
  return a.length===1?a[0]:{row:a}},
 fac:function(){var x=this.prim(),t;if(!x)return null;
  for(;;){t=this.T[this.p];if(!t)break;
   if(t.k==='sup'&&!t.sp){this.p++;this.h++;x={sup:x,by:inner(t.v)};continue}
   if(t.k==='o'&&/^[%°]$/.test(t.v)&&!t.sp){this.p++;x={row:[x,{tx:t.v}]};continue}
   /* n(n − 1), 2G, (2G)(x): side by side is a product */
   if(!t.sp&&t.k==='o'&&t.v==='('&&!x.unit){var q=this.p,g=this.paren();if(g){x={row:[x,g]};continue}this.p=q;break}
   if(!t.sp&&t.k==='w'&&x.n&&t.v.length===1&&!SHORT.test(t.v)){x={row:[x,this.prim()]};continue}
   if(t.sp&&x.n&&t.k==='w'&&/^[a-zA-Z]$/.test(t.v)&&!SHORT.test(t.v)&&(this.w||this.ends(this.p+1))){x={row:[x,{sp:1},this.prim()]};continue}
   break}
  return x},
 ends:function(q){var n=this.T[q];return !!n&&n.k==='o'&&/^[=+−×\/÷)]$/.test(n.v)},
 paren:function(){var q=this.p;this.p++;var d=this.den;this.den=0;var x=this.expr();this.den=d;if(!x||!this.at('o',')')){this.p=q;return null}this.p++;return {par:x}},
 unit:function(x){var t=this.T[this.p],n=this.T[this.p+1],u='';if(!t||t.k!=='w'||!t.sp)return x;
  if(SHORT.test(t.v)||(this.w&&t.v.length>1&&!WOP.test(t.v))||(LONG.test(t.v)&&this.ends(this.p+1))){u=t.v;this.p++;
   if(u==='m'&&n&&n.v==='/'&&!n.sp&&this.T[this.p+1]&&this.T[this.p+1].v==='s'&&!this.T[this.p+1].sp){u='m/s';this.p+=2}
   while(this.at('w')&&this.T[this.p].sp&&!WOP.test(this.T[this.p].v)&&(this.w||(/^(?:million|billion)$/.test(u)&&LONG.test(this.T[this.p].v)&&this.ends(this.p+1)))){u+=' '+this.T[this.p++].v}
   return {unit:1,row:[x,{sp:1},{tx:u}]}}
  return x},
 prim:function(){var t=this.T[this.p],x,a,q;if(!t)return null;
  if(t.k==='n'){this.p++;var s1=this.T[q=this.p],d1=this.T[q+1],e1=this.T[q+2],b4=this.T[q-2];
   if(s1&&s1.v==='/'&&!s1.sp&&d1&&d1.k==='n'&&!d1.sp&&!(e1&&!e1.sp&&(e1.k==='w'||e1.k==='n'||e1.v==='/'))&&!(b4&&b4.k==='x'&&!t.sp)){this.p+=2;return {num:{n:t.v},den:{n:d1.v}}}
   return this.unit({n:t.v})}
  if(t.k==='o'&&t.v==='(')return this.paren();
  if(t.k==='o'&&t.v==='√'){this.p++;x=this.prim();if(!x)return null;this.f++;return {sqrt:bare(x)}}
  if(t.k==='log'){this.p++;var b=t.v;if(this.at('sub')&&this.adj())b=this.T[this.p++].v;if(!b&&!this.at('o','(')){this.p--;return null}this.f++;x={log:b};q=this.p;
   if(this.at('o','(')&&this.adj()){a=this.paren();if(a)return {row:[x,a]};this.p=q}
   else if(this.at('n')||(this.at('w')&&this.T[q].v.length===1)){a=this.prim();if(a)return {row:[x,{sp:1},a]};this.p=q}
   return x}
  if(t.k==='w'){
   if(t.v==='min'){q=this.p;this.p++;if(this.at('sub')||!this.at('o','(')){this.p=q}else{this.p++;a=[];do{x=this.expr();if(!x)break;if(a.length)a.push({tx:',',gap:1});a.push(x)}while(this.at('o',',')&&++this.p);if(x&&this.at('o',')')){this.p++;return {row:[{tx:'min'},{par:{row:a}}]}}this.p=q;return null}}
   if(WOP.test(t.v))return null;
   if(t.v.length===1||/^[A-Z]{2,5}$/.test(t.v)||(this.T[this.p+1]&&this.T[this.p+1].k==='sub'&&!this.T[this.p+1].sp)){
    if(!(this.w&&t.v.length===1&&this.T[this.p+1]&&this.T[this.p+1].k==='w'&&this.T[this.p+1].v.length>1&&!WOP.test(this.T[this.p+1].v))){
     this.p++;x={v:t.v};if(this.at('sub')&&this.adj())x={sub:x,by:inner(this.T[this.p++].v)};return x}}
   /* words: any in a formula, in a sentence only around a division: "= bits / rate" */
   q=this.p;a=[t.v];this.p++;while(this.at('w')&&this.T[this.p].sp&&!WOP.test(this.T[this.p].v)&&a.length<(this.w?6:3))a.push(this.T[this.p++].v);
   if(this.w)return {tx:a.join(' ')};
   var n=this.T[this.p],pv=this.T[q-1];
   if(this.den&&a.length<3&&(!n||n.k==='x'||/^[=,)+×−]$/.test(n.v)))return {tx:a.join(' ')};
   if(!this.den&&pv&&/^[=(×]$/.test(pv.v)&&n&&/^[\/÷]$/.test(n.v)&&n.sp)return {tx:a.join(' ')};
   this.p=q}
  return null},
 /* a chain cut at its relations */
 chain:function(){var G=[],x,q;if(this.op(REL)){G.push([{op:this.T[this.p++].v,rel:1}]);this.r++}else G.push([]);
  x=this.expr();if(!x)return null;G[0].push(x);
  while(this.op(REL)){q=this.p;var o=this.T[this.p++].v;x=this.expr();if(!x){this.p=q;break}this.r++;G.push([{op:o,rel:1},x])}
  return G}};
function bare(x){return x&&x.par?x.par:x}
function inner(t){var p=new P(norm(t),true),x=p.expr();return x&&p.p===p.T.length?x:{tx:t}}
/* the space around a sign is written out: browsers drop the sign's own space next to words */
function gap(x){return '<mspace width="'+(x.rel?'0.28em':'0.22em')+'"></mspace>'}
function ml(x){
 if(x.n)return '<mn>'+(x.n==='½'?'½':esc(x.n).replace(/ /g,'\u00a0'))+'</mn>';
 if(x.v)return x.v.length===1?'<mi>'+x.v+'</mi>':'<mi mathvariant="normal">'+esc(x.v)+'</mi>';
 if(x.tx)return '<mtext>'+(x.gap?', ':esc(x.tx))+'</mtext>';
 if(x.sp)return '<mspace width="0.22em"></mspace>';
 if(x.br)return '<mo form="'+x.br+'" lspace="0" rspace="0">'+x.op+'</mo>';if(x.op)return x.word?'<mspace width="0.3em"></mspace><mtext>'+x.op+'</mtext><mspace width="0.3em"></mspace>':(x.pre?'<mo form="prefix" lspace="0" rspace="0">'+esc(x.op)+'</mo>':gap(x)+'<mo form="infix" lspace="0" rspace="0">'+esc(x.op)+'</mo>'+gap(x));
 if(x.num)return '<mfrac><mrow>'+ml(x.num)+'</mrow><mrow>'+ml(x.den)+'</mrow></mfrac>';
 if(x.par)return '<mrow><mo form="prefix" stretchy="true" lspace="0" rspace="0">(</mo>'+ml(x.par)+'<mo form="postfix" stretchy="true" lspace="0" rspace="0">)</mo></mrow>';
 if(x.sqrt)return '<msqrt>'+ml(x.sqrt)+'</msqrt>';
 if(x.sup)return '<msup><mrow>'+ml(x.sup)+'</mrow><mrow>'+ml(x.by)+'</mrow></msup>';
 if(x.sub)return '<msub><mrow>'+ml(x.sub)+'</mrow><mrow>'+ml(x.by)+'</mrow></msub>';
 if('log' in x)return x.log?'<msub><mi>log</mi><mn>'+esc(x.log)+'</mn></msub>':'<mi>log</mi>';
 if(x.row)return '<mrow>'+x.row.map(ml).join('')+'</mrow>';
 return ''}
/* back to one line of text, for the test */
function lin(x){
 if(x.n||x.v)return x.n||x.v;if(x.tx)return x.tx;if(x.sp)return ' ';if(x.op)return ' '+x.op+' ';
 if(x.num)return '['+gr(x.num)+' / '+gr(x.den)+']';if(x.par)return '('+lin(x.par)+')';if(x.sqrt)return '√['+lin(x.sqrt)+']';
 if(x.sup)return lin(x.sup)+'^['+lin(x.by)+']';if(x.sub)return lin(x.sub)+'_['+lin(x.by)+']';if('log' in x)return 'log_['+x.log+']';
 if(x.row)return x.row.map(lin).join('');return ''}
function gr(x){return x.row&&!x.unit?'('+lin(x)+')':lin(x)}
function wrap(G){var R=[];G.forEach(function(g){var x=g[g.length-1];if(!x.row||x.unit||lin(x).length<34||!x.row.some(function(y){return y.op==='+'})){R.push(g);return}
 var c=g.slice(0,-1).concat({row:[]}),W=[];(function go(L){L.forEach(function(y){if(y.row&&!y.unit)go(y.row);else if(y.par&&y.par.row&&lin(y).length>24){W.push({op:'(',br:'prefix'});go(y.par.row);W.push({op:')',br:'postfix'})}else W.push(y)})})(x.row);W.forEach(function(y){if(y.op==='+'){R.push(c);c=[{op:'+'},{row:[]}]}else c[c.length-1].row.push(y)});R.push(c)});return R}
function pack(G,src){G=wrap(G);return {m:G.map(function(g){return {ml:g.map(ml).join(''),lin:g.map(lin).join('')}}),src:src}}
function cut(t){/* top-level separators of a displayed line: br, " and ", ", ", ": ", ";" */
 var R=[],d=0,b=0,i,m;for(i=0;i<t.length;i++){var c=t[i];if(c==='\u0001'||c==='\u0003'){i=t.indexOf('\u0002',i);if(i<0)break;continue}
  if(c==='(')d++;else if(c===')')d--;else if(!d&&(m=/^(?:\n|\s+and\s+|,\s+|:\s+|;\s*|\u2003)/.exec(t.slice(i)))){R.push(t.slice(b,i),{s:m[0]});i+=m[0].length-1;b=i+1}}
 R.push(t.slice(b));return R}
function whole(t){t=norm(t);var ok=0,R=cut(t).map(function(x){if(x.s!=null)return x.s;if(!x.trim())return x;var p=new P(x,true),G=p.chain();
  if(!G||p.p<p.T.length||(!p.f&&!p.o&&!p.r&&!/[\u0001\u0003]/.test(x)))return x;ok++;return pack(G,x)});return ok?R:null}
function scan(t){t=norm(t);var T=lex(t),R=[],b=0,k=0,ok=0;
 while(k<T.length){var x=T[k],z=T[k-1];if((z&&!x.sp&&/^[wn]$/.test(z.k)&&x.v!=='=')||(z&&z.k==='o'&&/^[+−×·\/÷=≈≥≤√]$/.test(z.v)&&z.e>b)||(z&&z.k==='n'&&x.v==='−'&&T[k+1]&&!T[k+1].sp)||(z&&z.k==='sub'&&x.k==='w'&&T[k+1]&&T[k+1].k==='sub')||x.k==='x'||x.k==='sup'||x.k==='sub'||(x.k==='o'&&!/^[(=−√≈≥≤]$/.test(x.v))||(x.k==='w'&&T[k-1]&&T[k-1].k==='x'&&!x.sp&&!/^["“(]$/.test(T[k-1].v))){k++;continue}
  var p=new P(t,false);p.T=T;p.p=k;var G=p.chain(),e=G?T[p.p-1].e:0,n=T[p.p];
  /* a formula has a fraction, a log or a root, or it is a sum with a result */
  if(G&&(p.f||((p.o||p.h)&&p.r))&&!(n&&!n.sp&&(n.k==='w'||n.k==='n'||n.k==='sup'||n.k==='sub'||(n.k==='o'&&/^[\/%°(]$/.test(n.v))))){if(x.i>b)R.push(t.slice(b,x.i));R.push(pack(G,t.slice(x.i,e)));b=e;k=p.p;ok++}else k++}
 if(!ok)return null;if(b<t.length)R.push(t.slice(b));return R}
return {whole:whole,scan:scan,norm:norm}})();
if(typeof module!=='undefined'&&module.exports)module.exports=MX;
