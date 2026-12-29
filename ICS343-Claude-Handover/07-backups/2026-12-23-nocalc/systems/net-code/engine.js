/* net-code engine (pure, runs in node): parity, 2D parity, Hamming distance, CRC, checksum, Hamming code, error injection.
   Conventions: ICS343-CONVENTIONS.md "Error codes". Words are strings of 0 and 1, most significant bit on the left.
   Every op takes one object, returns a plain object with its steps, and throws Error with a plain sentence. README.md lists them. */
var NCE=(function(){
function fail(m){throw new Error(m)}
function w(s,name){s=String(s==null?'':s).replace(/[\s_]/g,'');if(!/^[01]+$/.test(s))fail((name||'The word')+' must be written with 0s and 1s.');return s}
function rep(c,n){return n>0?new Array(n+1).join(c):''}
function ones(s){return (s.match(/1/g)||[]).length}
function xor2(a,b){if(a.length!==b.length)fail('XOR needs two words of the same length.');var o='';for(var i=0;i<a.length;i++)o+=a[i]===b[i]?'0':'1';return o}
function choose(n,k){var r=1;for(var i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)}
var E={};
E.xor=function(a){var x=w(a.x,'x'),y=w(a.y,'y');return {xor:xor2(x,y)}};
/* flip bits; pos counted from the right (1 = rightmost) unless from:'left' */
E.flip=function(a){var s=w(a.word),p=[].concat(a.pos),o=s.split('');p.forEach(function(q){var i=a.from==='left'?q-1:s.length-q;if(!(i>=0&&i<s.length))fail('There is no position '+q+' in a word of '+s.length+' bits.');o[i]=o[i]==='1'?'0':'1'});return {word:o.join(''),error:xor2(s,o.join(''))}};
/* ---- errors ---- */
E.burst=function(a){var x=w(a.sent,'The sent word'),y=w(a.received,'The received word'),e=xor2(x,y),f=e.indexOf('1'),l=e.lastIndexOf('1');
  return {error:e,changed:ones(e),first:f<0?null:f+1,last:f<0?null:l+1,length:f<0?0:l-f+1,kind:f<0?'none':ones(e)===1?'single-bit':'burst'}};
E.noise=function(a){if(!(a.rate>0&&a.seconds>0))fail('Give the rate in bit/s and the duration in seconds.');return {bits:Math.round(a.rate*a.seconds*1e6)/1e6}};
E.locations=function(a){return {count:choose(a.n,a.errors)}};
/* ---- block codes ---- */
E.block=function(a){var k=a.k,r=a.r!=null?a.r:a.n-a.k;if(!(k>0&&r>=0))fail('Give k and r, or k and n.');return {k:k,r:r,n:k+r,valid:Math.pow(2,k),patterns:Math.pow(2,k+r),invalid:Math.pow(2,k+r)-Math.pow(2,k)}};
E.distance=function(a){var x=w(a.x,'x'),y=w(a.y,'y'),e=xor2(x,y);return {xor:e,d:ones(e)}};
E.dmin=function(a){var c=a.words.map(function(s){return w(s)}),P=[],m=Infinity;for(var i=0;i<c.length;i++)for(var j=i+1;j<c.length;j++){var d=ones(xor2(c[i],c[j]));P.push({x:c[i],y:c[j],d:d});if(d<m)m=d}
  return {dmin:m,pairs:P,detects:m-1,corrects:Math.floor((m-1)/2)}};
E.linear=function(a){var c=a.words.map(function(s){return w(s)}),has={};c.forEach(function(x){has[x]=1});
  for(var i=0;i<c.length;i++)for(var j=i;j<c.length;j++){var z=xor2(c[i],c[j]);if(!has[z])return {linear:false,x:c[i],y:c[j],xor:z}}
  var nz=c.filter(ones).map(ones);return {linear:true,dmin:nz.length?Math.min.apply(null,nz):null,weights:nz}};
E.cyclic=function(a){var c=a.words.map(function(s){return w(s)}),has={};c.forEach(function(x){has[x]=1});for(var i=0;i<c.length;i++){var z=c[i].slice(1)+c[i][0];if(!has[z])return {cyclic:false,word:c[i],rotated:z}}return {cyclic:true}};
E.rotate=function(a){var s=w(a.word);return {word:a.right?s.slice(-1)+s.slice(0,-1):s.slice(1)+s[0]}};
/* ---- parity ---- */
E.parity=function(a){var s=w(a.data,'The data'),n=ones(s),b=(n%2===0)===!a.odd?'0':'1';return {ones:n,bit:b,codeword:s+b}};
E.parityCheck=function(a){var s=w(a.word),n=ones(s),y=(n%2)^(a.odd?1:0);return {ones:n,syndrome:String(y),accept:y===0,data:s.slice(0,-1)}};
E.parity2d=function(a){var R=a.rows.map(function(s){return w(s)});if(R.some(function(s){return s.length!==R[0].length}))fail('Every row needs the same number of bits.');
  var full=R.map(function(s){return s+(ones(s)%2)}),last='';for(var c=0;c<full[0].length;c++){var n=0;full.forEach(function(s){n+=+s[c]});last+=n%2}
  return {block:full.concat([last]),rowParity:full.map(function(s){return s.slice(-1)}).join(''),columnParity:last.slice(0,-1),corner:last.slice(-1),added:R.length+R[0].length+1}};
E.check2d=function(a){var B=a.block.map(function(s){return w(s)}),br=[],bc=[];B.forEach(function(s,i){if(ones(s)%2)br.push(i+1)});for(var c=0;c<B[0].length;c++){var n=0;B.forEach(function(s){n+=+s[c]});if(n%2)bc.push(c+1)}
  return {badRows:br,badCols:bc,detected:!!(br.length||bc.length),at:br.length===1&&bc.length===1?{row:br[0],col:bc[0]}:null}};
/* ---- CRC ----
   divide: the slides' layout. Each step looks at a window as wide as the divisor, writes the divisor (leading bit 1) or a
   row of zeros (leading bit 0) under it, XORs, drops the leading 0 and brings down the next bit. */
E.divide=function(a){var N=w(a.dividend,'The dividend'),g=w(a.div,'The divisor');if(g[0]!=='1')fail('The divisor must start with 1.');if(g.length<2)fail('The divisor needs at least 2 bits.');if(N.length<g.length)fail('The dividend is shorter than the divisor.');
  var L=g.length,win=N.slice(0,L),q='',st=[];for(var i=0;i+L<=N.length;i++){var b=win[0],use=b==='1'?g:rep('0',L),x=xor2(win,use);q+=b;var down=i+L<N.length?N[i+L]:'';st.push({at:i,window:win,q:b,use:use,xor:x,down:down});win=x.slice(1)+down}
  return {dividend:N,div:g,quotient:q,steps:st,remainder:win}};
E.crc=function(a){var d=w(a.data,'The dataword'),g=w(a.div,'The divisor'),r=g.length-1,D=E.divide({dividend:d+rep('0',r),div:g});return {data:d,div:g,r:r,n:d.length+r,k:d.length,dividend:D.dividend,quotient:D.quotient,steps:D.steps,remainder:D.remainder,codeword:d+D.remainder}};
E.crcCheck=function(a){var s=w(a.word),g=w(a.div,'The divisor'),D=E.divide({dividend:s,div:g}),ok=!/1/.test(D.remainder);return {word:s,div:g,quotient:D.quotient,steps:D.steps,syndrome:D.remainder,accept:ok,data:ok?s.slice(0,s.length-g.length+1):null}};
/* the same division as copies of the divisor taken off the word, always under the leading 1; what is too short for a copy is the remainder */
E.copies=function(a){var N=a.data!=null?w(a.data,'The dataword')+rep('0',w(a.div).length-1):w(a.dividend,'The dividend'),g=w(a.div,'The divisor'),n=N.length,cur=N,st=[];if(g[0]!=='1'||g.length<2)fail('The divisor must start with 1 and have at least 2 bits.');if(n<g.length)fail('The dividend is shorter than the divisor.');
  for(var i=cur.indexOf('1');i>=0&&i+g.length<=n;i=cur.indexOf('1')){var c=rep('0',i)+g+rep('0',n-i-g.length);cur=xor2(cur,c);st.push({at:i,copy:c,left:cur})}
  return {dividend:N,div:g,steps:st,left:cur,rem:cur.slice(n-g.length+1)}};
E.powers=function(a){var s=w(a.bits),o=[];for(var i=0;i<s.length;i++)if(s[i]==='1')o.push(s.length-1-i);return {powers:o}};
var SUP='⁰¹²³⁴⁵⁶⁷⁸⁹';
function term(p){return p===0?'1':p===1?'x':'x'+String(p).split('').map(function(c){return SUP[+c]}).join('')}
function poly(ps){return ps.length?ps.map(term).join(' + '):'0'}
E.poly=function(a){var p=E.powers(a).powers;return {powers:p,poly:poly(p),degree:p.length?p[0]:null,terms:p.length}};
E.polyDivide=function(a){var A=E.powers({bits:a.dividend}).powers,g=E.powers({bits:a.div}).powers,cur=A.slice(),q=[],st=[],dg=g[0];
  while(cur.length&&cur[0]>=dg){var t=cur[0]-dg,sub=g.map(function(p){return p+t}),set={};cur.concat(sub).forEach(function(p){set[p]=(set[p]||0)+1});var nx=Object.keys(set).map(Number).filter(function(p){return set[p]===1}).sort(function(x,y){return y-x});
    st.push({from:cur,q:t,sub:sub,cancel:Object.keys(set).map(Number).filter(function(p){return set[p]===2}).sort(function(x,y){return y-x}),left:nx,text:{from:poly(cur),q:term(t),sub:poly(sub),left:poly(nx)}});q.push(t);cur=nx}
  return {quotient:q,quotientText:poly(q),remainder:cur,remainderText:poly(cur),divText:poly(g),dividendText:poly(A),steps:st}};
E.generator=function(a){var g=w(a.div),n=ones(g);return {bits:g.length,r:g.length-1,terms:n,qualified:g.length>1&&g[0]==='1'&&g.slice(-1)==='1',single:g.length>1&&n>1&&g.slice(-1)==='1',odd:n%2===0,poly:E.poly({bits:g}).poly}};
/* chance that a burst of length L is detected, r = degree of a qualified generator */
E.burstChance=function(a){var r=a.r!=null?a.r:w(a.div).length-1,L=a.L,miss=L<=r?0:L===r+1?Math.pow(.5,r-1):Math.pow(.5,r);return {r:r,L:L,rule:L<=r?'L ≤ r':L===r+1?'L = r + 1':'L > r + 1',miss:miss,detect:1-miss}};
/* ---- checksum ---- */
function hex(v,b){return (rep('0',b/4)+v.toString(16)).slice(-Math.ceil(b/4)).toUpperCase()}
function words(a){var b=a.bits||16,M=Math.pow(2,b);return a.words.map(function(x){var v=typeof x==='number'?x:parseInt(String(x).replace(/^0x/i,''),16);if(!(v>=0&&v<M))fail('Each word must fit in '+b+' bits.');return v})}
function add(ws,b){var M=Math.pow(2,b),s=0,st=[];ws.forEach(function(v){var t=s+v;st.push({word:v,before:s,after:t,hex:hex(v,b)});s=t});var raw=s,wr=[];while(s>=M){var hi=Math.floor(s/M),lo=s%M;wr.push({carry:hi,low:lo,sum:hi+lo});s=hi+lo}return {steps:st,raw:raw,rawHex:raw.toString(16).toUpperCase(),wraps:wr,sum:s}}
E.checksum=function(a){var b=a.bits||16,ws=words(a),S=add(ws,b),c=Math.pow(2,b)-1-S.sum;return {bits:b,steps:S.steps,raw:S.raw,rawHex:S.rawHex,wraps:S.wraps,sum:S.sum,sumHex:hex(S.sum,b),checksum:c,checksumHex:hex(c,b)}};
E.checksumCheck=function(a){var r=E.checksum(a);return {bits:r.bits,steps:r.steps,raw:r.raw,rawHex:r.rawHex,wraps:r.wraps,sum:r.sum,sumHex:r.sumHex,result:r.checksum,resultHex:r.checksumHex,accept:r.checksum===0}};
/* columns of a hex addition, right to left: digits, carry in, total, digit written, carry out (what a student writes) */
E.hexColumns=function(a){var b=a.bits||16,ws=words(a),n=b/4,c=0,o=[];for(var i=0;i<n;i++){var t=c,ds=ws.map(function(v){var d=Math.floor(v/Math.pow(16,i))%16;t+=d;return d});o.push({col:i,digits:ds,carryIn:c,total:t,write:t%16,carryOut:Math.floor(t/16)});c=Math.floor(t/16)}return {columns:o,carry:c}};
/* ---- Hamming code: position 1 on the right, parity bits at 1, 2, 4, 8, even parity ---- */
E.hamSize=function(a){var m=a.m;if(!(m>0))fail('Give the number of data bits m.');var r=0,t=[];do{r++;t.push({r:r,left:Math.pow(2,r),right:m+r+1,ok:Math.pow(2,r)>=m+r+1})}while(Math.pow(2,r)<m+r+1);return {m:m,r:r,n:m+r,tries:t}};
E.covers=function(a){var o=[];for(var p=1;p<=a.n;p++)if(Math.floor(p/a.p)%2)o.push(p);return {positions:o}};
function at(s,p){return s[s.length-p]}
E.hamEncode=function(a){var d=w(a.data,'The data'),z=E.hamSize({m:d.length}),n=z.n,A=[],i=0,p;for(p=n;p>=1;p--)A[p]=(p&(p-1))===0?null:d[i++];
  var placed=[];for(p=n;p>=1;p--)placed.push(A[p]==null?'_':A[p]);var st=[];for(p=1;p<=n;p*=2){var c=E.covers({n:n,p:p}).positions,others=c.filter(function(q){return q!==p}),k=others.filter(function(q){return A[q]==='1'}).length;st.push({p:p,covers:c,others:others,bits:others.map(function(q){return A[q]}),ones:k,bit:String(k%2)})}
  st.forEach(function(s){A[s.p]=s.bit});var o='';for(p=n;p>=1;p--)o+=A[p];return {data:d,m:d.length,r:z.r,n:n,placed:placed.join(''),steps:st,codeword:o}};
E.hamData=function(a){var s=w(a.word),o='';for(var p=s.length;p>=1;p--)if((p&(p-1))!==0)o+=at(s,p);return {data:o}};
E.hamCheck=function(a){var s=w(a.word),n=s.length,st=[],v=0;for(var p=1;p<=n;p*=2){var c=E.covers({n:n,p:p}).positions,k=c.filter(function(q){return at(s,q)==='1'}).length;st.push({p:p,covers:c,bits:c.map(function(q){return at(s,q)}),ones:k,bit:String(k%2)});if(k%2)v+=p}
  var syn=st.slice().reverse().map(function(x){return x.bit}).join(''),fix=v===0?s:v<=n?E.flip({word:s,pos:v}).word:null;return {word:s,n:n,steps:st,syndrome:syn,position:v,corrected:fix,data:fix?E.hamData({word:fix}).data:null}};
E._={w:w,ones:ones,xor2:xor2,term:term,poly:poly,hex:hex,rep:rep};
return E})();
