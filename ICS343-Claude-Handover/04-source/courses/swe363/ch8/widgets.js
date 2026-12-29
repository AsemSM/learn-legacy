/* SWE 363 Chapter 8: Authentication and a full MERN app. Live panels and booklets (web-live), the JWT model, the hash
   model, step players and the small figures. Every figure opens on the textbook's own example. */
var ch8_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
var ch8_WL=K.use('web-live');
function ch8_L(){return [].slice.call(arguments).join('\n')}

/* ---- hashing: SHA-256, HMAC-SHA256, MD5, SHA-1 and base64url, in plain JS so the models work offline and synchronously.
   Checked against Node's crypto and jwt-simple by _verify/crypto-check.js. */
function ch8_utf8(s){var o=[];s=unescape(encodeURIComponent(s));for(var k=0;k<s.length;k++)o.push(s.charCodeAt(k));return o}
function ch8_hex(b){return b.map(function(x){return (x<16?'0':'')+x.toString(16)}).join('')}
var ch8_K256=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
function ch8_pad(b,le){var n=b.length*8,o=b.slice();o.push(0x80);while(o.length%64!==56)o.push(0);
  var L=[];for(var k=0;k<8;k++)L.push(Math.floor(n/Math.pow(2,8*k))&255);return o.concat(le?L:L.reverse())}
function ch8_sha256(bytes){var H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19],m=ch8_pad(bytes,false),W=[];
  function r(x,n){return (x>>>n)|(x<<(32-n))}
  for(var i=0;i<m.length;i+=64){for(var t=0;t<64;t++){if(t<16)W[t]=(m[i+4*t]<<24)|(m[i+4*t+1]<<16)|(m[i+4*t+2]<<8)|m[i+4*t+3];
      else{var s0=r(W[t-15],7)^r(W[t-15],18)^(W[t-15]>>>3),s1=r(W[t-2],17)^r(W[t-2],19)^(W[t-2]>>>10);W[t]=(W[t-16]+s0+W[t-7]+s1)|0}}
    var a=H[0],b=H[1],c=H[2],d=H[3],e=H[4],f=H[5],g=H[6],h=H[7];
    for(t=0;t<64;t++){var S1=r(e,6)^r(e,11)^r(e,25),ch=(e&f)^(~e&g),t1=(h+S1+ch+ch8_K256[t]+W[t])|0,S0=r(a,2)^r(a,13)^r(a,22),mj=(a&b)^(a&c)^(b&c),t2=(S0+mj)|0;
      h=g;g=f;f=e;e=(d+t1)|0;d=c;c=b;b=a;a=(t1+t2)|0}
    H=[(H[0]+a)|0,(H[1]+b)|0,(H[2]+c)|0,(H[3]+d)|0,(H[4]+e)|0,(H[5]+f)|0,(H[6]+g)|0,(H[7]+h)|0]}
  var o=[];H.forEach(function(x){o.push((x>>>24)&255,(x>>>16)&255,(x>>>8)&255,x&255)});return o}
function ch8_hmac(key,msg){var k=ch8_utf8(key);if(k.length>64)k=ch8_sha256(k);while(k.length<64)k.push(0);
  var ip=k.map(function(x){return x^0x36}),op=k.map(function(x){return x^0x5c});return ch8_sha256(op.concat(ch8_sha256(ip.concat(ch8_utf8(msg)))))}
function ch8_b64u(bytes){var A='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',o='';
  for(var k=0;k<bytes.length;k+=3){var n=(bytes[k]<<16)|((bytes[k+1]||0)<<8)|(bytes[k+2]||0);o+=A[(n>>18)&63]+A[(n>>12)&63]+(k+1<bytes.length?A[(n>>6)&63]:'')+(k+2<bytes.length?A[n&63]:'')}return o}
function ch8_unb64u(s){var A='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',bits=0,val=0,o=[];
  for(var k=0;k<s.length;k++){var v=A.indexOf(s[k]);if(v<0)return null;val=(val<<6)|v;bits+=6;if(bits>=8){bits-=8;o.push((val>>bits)&255)}}
  try{return decodeURIComponent(escape(String.fromCharCode.apply(null,o)))}catch(e){return null}}
var ch8_JWT_HEAD='{"typ":"JWT","alg":"HS256"}';
function ch8_sign(h64,p64,secret){return ch8_b64u(ch8_hmac(secret,h64+'.'+p64))}
function ch8_jwt(payload,secret){var h=ch8_b64u(ch8_utf8(ch8_JWT_HEAD)),p=ch8_b64u(ch8_utf8(typeof payload==='string'?payload:JSON.stringify(payload)));return h+'.'+p+'.'+ch8_sign(h,p,secret)}
function ch8_md5(str){var b=ch8_pad(ch8_utf8(str),true),s=[7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21],K=[],a0=0x67452301,b0=0xefcdab89,c0=0x98badcfe,d0=0x10325476;
  for(var i=0;i<64;i++)K[i]=Math.floor(Math.abs(Math.sin(i+1))*4294967296)|0;
  for(var o=0;o<b.length;o+=64){var M=[];for(i=0;i<16;i++)M[i]=b[o+4*i]|(b[o+4*i+1]<<8)|(b[o+4*i+2]<<16)|(b[o+4*i+3]<<24);
    var A=a0,B=b0,C=c0,D=d0;
    for(i=0;i<64;i++){var F,g;if(i<16){F=(B&C)|(~B&D);g=i}else if(i<32){F=(D&B)|(~D&C);g=(5*i+1)%16}else if(i<48){F=B^C^D;g=(3*i+5)%16}else{F=C^(B|~D);g=(7*i)%16}
      F=(F+A+K[i]+M[g])|0;A=D;D=C;C=B;B=(B+((F<<s[i])|(F>>>(32-s[i]))))|0}
    a0=(a0+A)|0;b0=(b0+B)|0;c0=(c0+C)|0;d0=(d0+D)|0}
  var out=[];[a0,b0,c0,d0].forEach(function(x){out.push(x&255,(x>>>8)&255,(x>>>16)&255,(x>>>24)&255)});return ch8_hex(out)}
function ch8_sha1(str){var m=ch8_pad(ch8_utf8(str),false),H=[0x67452301,0xefcdab89,0x98badcfe,0x10325476,0xc3d2e1f0],W=[];
  function r(x,n){return (x<<n)|(x>>>(32-n))}
  for(var i=0;i<m.length;i+=64){for(var t=0;t<80;t++)W[t]=t<16?(m[i+4*t]<<24)|(m[i+4*t+1]<<16)|(m[i+4*t+2]<<8)|m[i+4*t+3]:r(W[t-3]^W[t-8]^W[t-14]^W[t-16],1);
    var a=H[0],b=H[1],c=H[2],d=H[3],e=H[4];
    for(t=0;t<80;t++){var f,k;if(t<20){f=(b&c)|(~b&d);k=0x5a827999}else if(t<40){f=b^c^d;k=0x6ed9eba1}else if(t<60){f=(b&c)|(b&d)|(c&d);k=0x8f1bbcdc}else{f=b^c^d;k=0xca62c1d6}
      var tmp=(r(a,5)+f+e+k+W[t])|0;e=d;d=c;c=r(b,30);b=a;a=tmp}
    H=[(H[0]+a)|0,(H[1]+b)|0,(H[2]+c)|0,(H[3]+d)|0,(H[4]+e)|0]}
  var o=[];H.forEach(function(x){o.push((x>>>24)&255,(x>>>16)&255,(x>>>8)&255,x&255)});return ch8_hex(o)}
/* ---- end hashing */

if(!document.getElementById('ch8-css')){var ch8_st=document.createElement('style');ch8_st.id='ch8-css';ch8_st.textContent=[
'.ch8-cap{margin:8px 0 0;font-size:14px}',
'.ch8-lbl{margin:10px 0 4px;font:600 13px var(--f-ui);color:var(--muted)}.ch8-lbl:first-child{margin-top:0}',
'.ch8-term{margin:0 0 10px}',
'.ch8-tab{font-size:14px;margin:0 0 8px}.ch8-tab td,.ch8-tab th{padding:4px 8px}.ch8-tab code{white-space:normal;overflow-wrap:anywhere}',
'.ch8-tab tr.ch8-on td{background:var(--accent-soft);font-weight:600}',
'.ch8-tab td.ok,.ch8-ok{color:var(--good)}.ch8-tab td.bad,.ch8-bad{color:var(--bad,#b3261e)}',
'.ch8-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}.ch8-two>div{min-width:0}',
'@media (max-width:640px){.ch8-two{grid-template-columns:minmax(0,1fr)}}',
'.ch8-tree{font-size:13px}',
/* the MERN map */
'.ch8-mern{display:grid;grid-template-columns:minmax(0,1.3fr) auto minmax(0,1fr) auto minmax(0,1fr);gap:6px;align-items:center;margin:4px 0 8px}',
'.ch8-mb{border:1px solid var(--line);border-radius:10px;padding:10px;background:var(--card);font:14px/1.35 var(--f-ui);text-align:center;min-width:0}',
'.ch8-mb>b{display:block;font-size:15px}.ch8-mb>span{display:block;color:var(--muted);font-size:13px}.ch8-mb>small{display:block;margin-top:6px;font-size:13px}.ch8-mb b.in{color:var(--ink)}',
'.ch8-mb.lit{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}.ch8-mb.db{border-radius:10px 10px 18px 18px}',
'.ch8-ma{display:flex;flex-direction:column;align-items:center;font:12px/1.2 var(--f-ui);color:var(--muted);max-width:8em;text-align:center;overflow-wrap:anywhere}',
'.ch8-ma i{font-style:normal;font-size:18px;line-height:1;color:var(--ink)}',
'.ch8-mini{margin-top:8px;border:1px solid var(--line);border-radius:6px;padding:6px;text-align:left;font-size:12px;background:var(--bg)}',
'.ch8-mini p{margin:0 0 4px;border:1px solid var(--line);border-radius:4px;padding:3px 5px}.ch8-mini p.h{border:0;font-weight:650;display:flex;justify-content:space-between;gap:4px;padding:0 0 2px}',
'.ch8-mini p.h i{font-style:normal;font-weight:500;background:var(--accent);color:#fff;border-radius:4px;padding:0 4px}.ch8-mini em{display:block;font-style:normal;color:var(--muted);font-size:11px}',
'@media (max-width:640px){.ch8-mern{grid-template-columns:minmax(0,1fr)}.ch8-ma{flex-direction:row;gap:6px;max-width:none;justify-content:center}.ch8-ma i{transform:rotate(90deg)}}',
/* small sequence strip */
'.ch8-sq{display:grid;gap:2px 0;margin:0 0 10px;font:13px/1.3 var(--f-ui)}',
'.ch8-sq>b{text-align:center;font-size:13px;padding:4px 2px;border:1px solid var(--line);border-radius:6px;margin:0 4px 4px;background:var(--card);min-width:0;overflow-wrap:anywhere}',
'.ch8-sm{text-align:center;color:var(--muted);min-width:0}',
'.ch8-sm span{display:block;padding:2px 8%;overflow-wrap:anywhere}',
'.ch8-sm i{display:block;height:2px;background:currentColor;margin:0 14%;position:relative}',
'.ch8-sm i::after{content:"";position:absolute;right:-1px;top:-4px;border:5px solid transparent;border-left:7px solid currentColor;border-right:0}',
'.ch8-sm.back i::after{right:auto;left:-1px;border-left:0;border-right:7px solid currentColor}',
'.ch8-sm.self span{border:1px dashed var(--line);border-radius:6px;margin:0 6%}',
'.ch8-sm.on{color:var(--accent);font-weight:650}',
/* weather page, token store, hash rows */
'.ch8-page{border:1px solid var(--line);border-radius:8px;padding:8px 12px;background:var(--card);font:14px/1.4 var(--f-ui);margin-top:8px}',
'.ch8-page .u{margin:0 0 6px;font-size:12px;color:var(--muted)}.ch8-page h4{margin:0 0 4px;font-size:16px}.ch8-page p{margin:0}',
'.ch8-page.err{border-color:var(--bad,#b3261e)}.ch8-page.wait{color:var(--muted)}',
'.ch8-store{font:14px var(--f-ui);margin:4px 0 0}',
'.ch8-hrow{font:14px/1.5 var(--f-ui);margin:8px 0}.ch8-hrow b.ok{color:var(--good)}.ch8-hrow b.bad{color:var(--bad,#b3261e)}.ch8-hrow code{overflow-wrap:anywhere}',
/* URL and bcrypt anatomy */
'.ch8-url,.ch8-bc{display:flex;flex-wrap:wrap;font:14px/1.6 var(--f-mono,monospace);margin:4px 0 0}',
'.ch8-url span,.ch8-bc span{padding:1px 2px;border-bottom:3px solid var(--line);min-width:0;overflow-wrap:anywhere;word-break:break-all}',
'.ch8-url .e{border-color:var(--muted)}.ch8-url .p{border-color:var(--accent)}.ch8-url .k{border-color:#b26b00}.ch8-url .q{border-color:transparent}',
'.ch8-urll,.ch8-bcl{display:flex;gap:12px;flex-wrap:wrap;font:12px var(--f-ui);color:var(--muted);margin:2px 0 10px}',
'.ch8-bc .a{border-color:var(--muted)}.ch8-bc .c{border-color:#b26b00}.ch8-bc .s{border-color:var(--accent)}.ch8-bc .d{border-color:var(--good)}',
'.ch8-apis{font-size:13px}',
/* JWT model */
'.ch8-jm label{display:block;font:600 13px var(--f-ui);color:var(--muted);margin:0 0 3px}',
'.ch8-jm input{width:100%;box-sizing:border-box;font:14px var(--f-mono,monospace);padding:5px 7px;border:1px solid var(--line);border-radius:6px;background:var(--bg);color:var(--ink)}',
'.ch8-jin{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:8px;margin-bottom:10px}@media (max-width:640px){.ch8-jin{grid-template-columns:minmax(0,1fr)}}',
'.ch8-tok{font:14px/1.5 var(--f-mono,monospace);overflow-wrap:anywhere;word-break:break-all;border:1px solid var(--line);border-radius:6px;padding:6px 8px;background:var(--card);margin:0 0 8px}',
'.ch8-tok .h{color:#b3261e}.ch8-tok .p{color:#6a3fb5}.ch8-tok .s{color:#0b7a75}.ch8-tok .x{background:#ffe08a;color:#000}',
'.ch8-jparts{display:grid;gap:4px;font:13px/1.4 var(--f-ui)}.ch8-jparts>div{display:grid;grid-template-columns:6.5em minmax(0,1fr);gap:6px}',
'.ch8-jparts code{overflow-wrap:anywhere;word-break:break-all}',
'.ch8-jparts .h b{color:#b3261e}.ch8-jparts .p b{color:#6a3fb5}.ch8-jparts .s b{color:#0b7a75}',
'html.dark .ch8-tok .h,html.dark .ch8-jparts .h b{color:#ff8a80}html.dark .ch8-tok .p,html.dark .ch8-jparts .p b{color:#c5a3ff}html.dark .ch8-tok .s,html.dark .ch8-jparts .s b{color:#5fd3cc}',
'.ch8-verdict{margin:8px 0 0;font:600 14px var(--f-ui)}.ch8-verdict.ok{color:var(--good)}.ch8-verdict.bad{color:var(--bad,#b3261e)}',
'.ch8-bar{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;margin:0 0 10px;font:14px var(--f-ui);min-width:0;max-width:100%}.ch8-bar label{min-width:0;max-width:100%}.ch8-bar label{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.ch8-bar select{max-width:100%;font:14px var(--f-ui)}',
/* hash model */
'.ch8-hd{display:grid;grid-template-columns:5.5em minmax(0,1fr) 3em;gap:4px 8px;font:13px/1.5 var(--f-ui);align-items:baseline}',
'.ch8-hd code{overflow-wrap:anywhere;word-break:break-all}.ch8-hd .n{color:var(--muted);text-align:right}',
/* salt figure */
'.ch8-salt td,.ch8-salt th{font-size:13px}.ch8-salt code{word-break:break-all}',
/* chain recap */
'.ch8-chain{margin:0;padding-left:1.6em;font:14px/1.45 var(--f-ui)}.ch8-chain li{margin:0 0 6px}.ch8-chain li>b{display:block;font-size:13px;color:var(--muted)}',
'.ch8-after{margin:8px 0 10px;font:14px/1.5 var(--f-ui);border-left:3px solid var(--accent);padding:4px 10px}.ch8-after[hidden]{display:none}',
/* callback/await pair */
'.ch8-cbl{display:block}.ch8-cbl.on{background:var(--accent-soft);box-shadow:inset 3px 0 0 var(--accent)}',
'.ch8-link{text-decoration:underline dotted;text-underline-offset:3px;cursor:help}.ch8-link:focus-visible{outline:2px solid var(--accent);outline-offset:1px}'
].join('\n');document.head.appendChild(ch8_st)}

/* ---------- models ---------- */
function ch8_host(id){var h=document.getElementById(id);if(h)h.innerHTML='';return h}
/* JWT model: payload and secret in, three coloured parts out; the middle part decoded back without the secret */
function ch8_jwtModel(id){var h=ch8_host(id);if(!h)return;
  FIGK.figure(h,{html:'<div class="ch8-jm"><div class="ch8-jin"><div><label for="ch8-jp">Payload (JSON)</label><input id="ch8-jp" value=\'{"username":"bob"}\' spellcheck="false"></div>'+
    '<div><label for="ch8-js">Secret key</label><input id="ch8-js" value="supersecret" spellcheck="false"></div></div><div class="ch8-jout" aria-live="polite"></div></div>',
   caption:'The token jwt-simple builds for this payload and secret. It opens on bob with the secret supersecret.'});
  var P=h.querySelector('#ch8-jp'),K=h.querySelector('#ch8-js'),out=h.querySelector('.ch8-jout');
  function draw(){var pj=P.value,ok=true;try{JSON.parse(pj)}catch(e){ok=false}
    if(!ok){out.innerHTML='<p class="ch8-verdict bad">That payload is not valid JSON yet.</p>';return}
    var t=ch8_jwt(pj,K.value).split('.');
    out.innerHTML='<div class="ch8-tok"><span class="h">'+t[0]+'</span>.<span class="p">'+t[1]+'</span>.<span class="s">'+t[2]+'</span></div>'+
     '<div class="ch8-jparts"><div class="h"><b>Header</b><code>'+ch8_esc(ch8_JWT_HEAD)+'</code></div>'+
     '<div class="p"><b>Payload</b><code>'+ch8_esc(pj)+'</code></div>'+
     '<div class="s"><b>Signature</b><span>HMAC SHA256 of <code>header.payload</code> with the secret <code>'+ch8_esc(K.value)+'</code></span></div>'+
     '<div><b>Anyone</b><span>base64-decodes the middle part, no secret needed: <code>'+ch8_esc(ch8_unb64u(t[1])||'')+'</code></span></div></div>'}
  P.addEventListener('input',draw);K.addEventListener('input',draw);draw()}
/* verify model: what the client sends back, and what jwt.decode(token, "supersecret") does with it */
function ch8_jwsModel(id){var h=ch8_host(id);if(!h)return;var good=ch8_BSMITH.split('.'),jw=ch8_b64u(ch8_utf8('{"username":"jwhite"}'));
  var cases=[{l:'bsmith\'s token, unchanged',t:good,x:-1},
   {l:'payload changed to jwhite',t:[good[0],jw,good[2]],x:1},
   {l:'one signature character changed',t:[good[0],good[1],good[2].slice(0,10)+(good[2][10]==='x'?'y':'x')+good[2].slice(11)],x:2,c:10},
   {l:'jwhite, another secret',t:ch8_jwt({username:'jwhite'},'mysecret').split('.'),x:2},
   {l:'jwhite, the leaked secret',t:ch8_jwt({username:'jwhite'},'supersecret').split('.'),x:-1}];
  FIGK.figure(h,{html:'<div class="ch8-jm"><div class="ch8-bar"><label>Client sends back <select>'+cases.map(function(c,k){return '<option value="'+k+'">'+c.l+'</option>'}).join('')+'</select></label></div><div class="ch8-jout" aria-live="polite"></div></div>',
   caption:'The server recomputes the signature with its secret, supersecret, and compares: the check inside jwt.decode(token, secret).'});
  var sel=h.querySelector('select'),out=h.querySelector('.ch8-jout');
  function draw(){var c=cases[+sel.value],t=c.t,re=ch8_sign(t[0],t[1],'supersecret'),ok=re===t[2];
    function part(k,cls){var s=t[k];if(k===c.x&&c.c!=null)s=s.slice(0,c.c)+'<span class="x">'+s[c.c]+'</span>'+s.slice(c.c+1);else if(k===c.x)s='<span class="x">'+s+'</span>';return '<span class="'+cls+'">'+s+'</span>'}
    out.innerHTML='<div class="ch8-tok">'+part(0,'h')+'.'+part(1,'p')+'.'+part(2,'s')+'</div>'+
     '<div class="ch8-jparts"><div class="p"><b>Payload</b><code>'+ch8_esc(ch8_unb64u(t[1])||'')+'</code></div>'+
     '<div class="s"><b>Received</b><code>'+t[2]+'</code></div><div class="s"><b>Recomputed</b><code>'+re+'</code></div></div>'+
     (ok?'<p class="ch8-verdict ok">Signatures match: decode returns '+ch8_esc(ch8_unb64u(t[1]))+'</p>':'<p class="ch8-verdict bad">No match: jwt.decode throws Error: Signature verification failed</p>')}
  sel.onchange=draw;draw()}
/* hash model: type a password, see MD5 and SHA-1 */
function ch8_hashModel(id){var h=ch8_host(id);if(!h)return;
  FIGK.figure(h,{html:'<div class="ch8-jm"><label for="ch8-hp">Password</label><input id="ch8-hp" value="password" spellcheck="false"><div class="ch8-hout" aria-live="polite" style="margin-top:10px"></div></div>',
   caption:'Real MD5 and SHA-1 digests, computed as you type.'});
  var I=h.querySelector('#ch8-hp'),out=h.querySelector('.ch8-hout');
  function row(n,d){return '<b>'+n+'</b><code>'+d+'</code><span class="n">'+d.length+'</span>'}
  function draw(){var v=I.value;out.innerHTML='<div class="ch8-hd"><span></span><span class="ch8-lbl" style="margin:0">digest</span><span class="n">chars</span>'+row('MD5',ch8_md5(v))+row('SHA-1',ch8_sha1(v))+'</div>'+
    ch8_lbl('MD5 of two passwords one letter apart')+'<div class="ch8-hd">'+row('password',ch8_md5('password'))+row('Password',ch8_md5('Password'))+'</div>'}
  I.addEventListener('input',draw);draw()}
/* salt figure: same password, with and without salt (real SHA-1, illustrative salts) */
function ch8_saltFig(id){var h=ch8_host(id);if(!h)return;var pw='opensesame',s1='Xp7q2W',s2='mR4tLc';
  function sh(x){return ch8_sha1(x).slice(0,16)+'...'}
  FIGK.figure(h,{html:'<table class="plain ch8-tab ch8-salt"><tr><th>user</th><th>password</th><th>no salt: SHA-1</th></tr>'+
    '<tr><td>jwhite</td><td><code>'+pw+'</code></td><td><code>'+sh(pw)+'</code></td></tr><tr><td>pgreen</td><td><code>'+pw+'</code></td><td><code>'+sh(pw)+'</code></td></tr></table>'+
    '<p class="ch8-hrow">An attacker\'s precomputed table already holds <code>opensesame</code> &#8594; <code>'+sh(pw)+'</code>: both accounts fall at once.</p>'+
    '<table class="plain ch8-tab ch8-salt"><tr><th>user</th><th>salt (stored)</th><th>SHA-1 of salt + password</th></tr>'+
    '<tr><td>jwhite</td><td><code>'+s1+'</code></td><td><code>'+sh(s1+pw)+'</code></td></tr><tr><td>pgreen</td><td><code>'+s2+'</code></td><td><code>'+sh(s2+pw)+'</code></td></tr></table>'+
    '<p class="ch8-hrow">Same password, different hashes. The table is useless; each salt needs its own.</p>',
   caption:'Real SHA-1 digests (first 16 hex characters) with made-up salts. bcrypt does the salting for you.'})}
/* weather failures: three API situations, results recorded from real Node 24 + Express 5 + Pug with a stand-in API */
var ch8_WXF=[
 {l:'answers normally',seq:[[0,1,'GET /weather'],[1,2,'GET ...weather?zip=90210...'],[2,1,'200 { json }'],[1,0,'200 HTML page']],
  page:'<div class="ch8-page"><p class="u">localhost:8080/weather</p><h4>Weather for 90210</h4><p>Current temp: 53.2 °F</p><p>Description: clear sky</p><p>Humidity: 71%</p></div>',term:['(nothing logged)'],why:'The normal chain: the response arrives, the first <code>then</code> parses it, the second renders the page.'},
 {l:'rejects the API key',seq:[[0,1,'GET /weather'],[1,2,'GET ...appid=WRONGKEY'],[2,1,'401 {"cod":401, "message":"Invalid API key..."}'],[1,1,'json() works; Pug reads data.main.temp'],[1,0,'500 error page']],
  page:'<div class="ch8-page err"><p class="u">localhost:8080/weather</p><h4>500 Internal Server Error</h4><p>TypeError: Cannot read properties of undefined (reading \'temp\')</p></div>',term:['TypeError: ...views/weather.pug:5','Cannot read properties of undefined (reading \'temp\')','(printed by Express\'s error handler, not by .catch)'],why:'<code>fetch</code> rejects only when no response arrives. A 401 is still a response, so both <code>then</code> callbacks run with JSON that has no <code>main</code>; Pug throws reading <code>data.main.temp</code>, and Express sends its 500 page. <code>.catch</code> never runs.'},
 {l:'cannot be reached',seq:[[0,1,'GET /weather'],[1,2,'GET ... (no connection)'],[1,1,'fetch rejects; .catch logs']],
  page:'<div class="ch8-page wait"><p class="u">localhost:8080/weather</p><p>Waiting for localhost...</p><p>No response ever comes.</p></div>',term:['TypeError: fetch failed'],why:'No response at all, so <code>fetch</code> rejects and <code>.catch</code> runs. It only logs; nothing calls <code>res</code>, so the browser keeps waiting.'}];
function ch8_wxfModel(id){var h=ch8_host(id);if(!h)return;
  FIGK.figure(h,{html:'<div class="ch8-g"></div><div class="ch8-bar"><label>The weather API <select>'+ch8_WXF.map(function(c,k){return '<option value="'+k+'">'+c.l+'</option>'}).join('')+'</select></label></div><div class="ch8-wo" aria-live="polite"></div>',
   caption:'Recorded by running the route in Node 24 with Express 5 and Pug against a stand-in weather API.'});
  var sel=h.querySelector('select'),out=h.querySelector('.ch8-wo');
  function draw(){var c=ch8_WXF[+sel.value];out.innerHTML=ch8_seq(['Browser','Express','OpenWeatherMap'],c.seq,c.seq.length-1)+'<div class="ch8-two"><div>'+ch8_lbl('Browser')+c.page+'</div><div>'+ch8_lbl('Terminal')+ch8_term(c.term)+'</div></div>'+'<p class="ch8-after">'+c.why+'</p>'}
  sel.onchange=draw;draw();
  /* guess gate: the case select is inert and the outcome hidden until a guess is made */
  sel.disabled=true;out.hidden=true;
  /* wrong choices: empty values = thinks the route renders with whatever came back; the API's 401 = thinks Express passes
     the API's answer straight through; waits = thinks a failed fetch leaves the request hanging. */
  ch8_WL.guess(h.querySelector('.ch8-g'),{prompt:'The API key is wrong. What does the browser get?',
    choices:['The weather page with empty values','A 500 error page','The API\'s 401 message','Nothing: it keeps waiting'],answer:1,onPick:function(){sel.disabled=false;out.hidden=false;sel.value='1';draw()}})}
/* callback vs await: two code views with linked spans in the slide text (data-cb="a:5" or "b:9-11") */
function ch8_cbPair(){
  function code(id,lines){var h=ch8_host(id);if(!h)return;h.innerHTML='<pre class="code">'+lines.map(function(l,k){return '<span class="ch8-cbl" data-n="'+(k+1)+'">'+(ch8_esc(l)||' ')+'</span>'}).join('')+'</pre>'}
  code('ch8-cb1',ch8_ROUTES_CB.slice(3,13));code('ch8-cb2',ch8_ROUTES_A.slice(3,12));
  var one=document.getElementById('ch8-cb1'),scope=one&&(one.closest('.slide')||one.closest('section'))||document;
  [].forEach.call(scope.querySelectorAll('[data-cb]'),function(sp){sp.classList.add('ch8-link');sp.tabIndex=0;
    function on(v){sp.getAttribute('data-cb').split(' ').forEach(function(p){var m=/^([ab]):(\d+)(?:-(\d+))?$/.exec(p);if(!m)return;
      var host=document.getElementById(m[1]==='a'?'ch8-cb1':'ch8-cb2');for(var n=+m[2];n<=+(m[3]||m[2]);n++){var l=host&&host.querySelector('[data-n="'+n+'"]');if(l)l.classList.toggle('on',v)}})}
    sp.addEventListener('mouseenter',function(){on(true)});sp.addEventListener('mouseleave',function(){on(false)});
    sp.addEventListener('focus',function(){on(true)});sp.addEventListener('blur',function(){on(false)});
    sp.addEventListener('click',function(){on(true)})})}

/* ---------- panels ---------- */
function ch8_s(id,o){return ch8_WL.panel(id,Object.assign({mode:'server'},o))}
function ch8_steps(id,s){var h=document.getElementById(id);if(h&&s&&s.steps)stepPlayer(h,s.steps)}
function ch8_form(body,label){return {method:'POST',url:'/api/auth',body:body,ctype:'application/x-www-form-urlencoded',label:label||('POST /api/auth  '+body)}}
function ch8_get(url,headers,label){var r={method:'GET',url:url,label:label||('GET '+url+(headers?'  '+Object.keys(headers).map(function(k){return k+': '+headers[k]}).join(', '):''))};if(headers)r.headers=headers;return r}
function ch8_json(method,url,body,headers,label){var r={method:method,url:url,body:body==null?null:JSON.stringify(body),ctype:'application/json',label:label||(method+' '+url+(body?'  '+JSON.stringify(body):''))};if(headers)r.headers=headers;return r}
var ch8_ID1='627d2e50fc4ebd4933877aab',ch8_ID2='627d2e50fc4ebd4933877aac',ch8_ABSENT='627d2e50fc4ebd4933877aae';
function ch8_seed(){var now=Date.now();return {Message:[{_id:ch8_ID1,username:'jojo',text:'Looking for a roommate.',posted:new Date(now-6*3600e3).toISOString()},
  {_id:ch8_ID2,username:'bookkid223',text:'Anyone need a ride?',posted:new Date(now-5*60e3).toISOString()}]}}
var ch8_HASHES={bsmith:'$2b$10$h5fIHu3W7z3G/bCMC8Yo9ewSok2md5YLKcDZBwUF5Wp5jvgt.f5ya',jwhite:'$2b$10$n2XFiVRuzWkVqgxuL3B6gehDB5dcAFg2GrP8Wi77QxYoAiXuUTh/u',ablack:'$2b$10$wG.9XieF7lGU0UFif8ZHpeLUdLBSwwacRsSxNqxxQJptCtUSwkpUG',sam:'$2b$10$jYIGgaEwMthMlCA/T6x/e.853edKH.cY9N37OI2WoHpTzLGfvlpnq'};
function ch8_users(hashed){return {User:[{username:'bsmith',password:hashed?ch8_HASHES.bsmith:'pass',status:'Enjoying a beautiful day!'},{username:'jwhite',password:hashed?ch8_HASHES.jwhite:'qwerty',status:'Working hard!'},{username:'ablack',password:hashed?ch8_HASHES.ablack:'abc123',status:'Doing homework'}]}}
/* the first users API (plain passwords, as in the textbook's first database version) */
var ch8_USERS_PLAIN=ch8_USERS.replace('const bcrypt = require("bcryptjs");\n','')
  .replace('   const hash = bcrypt.hashSync(req.body.password, 10);\n','').replace('      password: hash,','      password: req.body.password,')
  .replace('   if (!user) {\n      res.status(401).json({ error: "Bad username" });\n   }\n   else if (bcrypt.compareSync(req.body.password, user.password)) {','   if (user && user.password === req.body.password) {')
  .replace('      res.status(401).json({ error: "Bad password" });','      res.status(401).json({ error: "Bad username/password" });');
/* the Message Board as booklet files */
function ch8_board(x){var f={'mern-server/server.js':x?ch8_X_SRV:ch8_SRV,'mern-server/db.js':ch8_DB,'mern-server/models/message.js':ch8_MODEL};
  if(x)f['mern-server/models/user.js']=ch8_X_UMODEL;
  f['mern-server/api/messages.js']=x?ch8_X_ROUTES:ch8_ROUTES;if(x)f['mern-server/api/users.js']=ch8_X_USERS;
  f['mern-client/public/index.html']=ch8_HTML;f['mern-client/src/index.js']=ch8_INDEX;f['mern-client/src/App.js']=x?ch8_X_APP:ch8_J(ch8_APP);
  f['mern-client/src/MessageApi.js']=x?ch8_X_API:ch8_J(ch8_API);f['mern-client/src/components/Header.js']=x?ch8_X_HEADER:ch8_J(ch8_HEADER);
  f['mern-client/src/components/MessageList.js']=ch8_J(ch8_LIST);f['mern-client/src/components/Message.js']=ch8_J(ch8_MSG);
  f['mern-client/src/components/AddMessage.js']=ch8_J(ch8_ADD);f['mern-client/src/components/EditMessage.js']=ch8_J(ch8_EDIT);
  if(x)f['mern-client/src/components/Login.js']=ch8_X_LOGIN;return f}
function ch8_bk(id,o){var seed=ch8_seed();if(o.x)seed.User=[{username:'sam',password:ch8_HASHES.sam}];
  var oo=Object.assign({title:'Message Board',server:'mern-server/server.js',seed:seed,files:ch8_board(o.x),pagePort:1234},o),g=oo.guess,host=document.getElementById(id);delete oo.x;delete oo.guess;
  if(!host)return;if(g){var gh=document.getElementById(id+'-g');if(gh){gh.innerHTML='<div class="ch8-gb"></div><p class="ch8-after" hidden>'+g.after+'</p>';var af=gh.querySelector('.ch8-after');ch8_WL.guess(gh.querySelector('.ch8-gb'),{prompt:g.prompt,choices:g.choices,answer:g.answer,onPick:function(){af.hidden=false}})}}
  return ch8_WL.booklet(host,oo)}

Object.assign(AFTER,{
 ch8_wx:function(s){ch8_steps('ch8-wx',s)},
 ch8_wxf:function(){ch8_wxfModel('ch8-wxf')},
 ch8_tk:function(s){ch8_steps('ch8-tk',s)},
 ch8_jwt:function(){ch8_jwtModel('ch8-jwt')},
 ch8_jws:function(){ch8_jwsModel('ch8-jws')},
 ch8_jwts:function(){ch8_WL.panel('ch8-jwts',{mode:'js',node:true,files:{'jwt.js':ch8_L('const jwt = require("jwt-simple");','const secret = "supersecret";','const token = jwt.encode({ username: "bsmith" }, secret);')},
   rows:['token.split(".").length','jwt.decode(token, secret)','jwt.encode({ username: "bsmith" }, secret) === token','const bad = token.slice(0, -1) + "x"','jwt.decode(bad, secret)','jwt.decode("jwhite", secret)','jwt.decode(undefined, secret)','jwt.decode(token, "another")']})},
 ch8_jsrv:function(){ch8_s('ch8-jsrv',{files:{'server.js':ch8_JWT_SRV},
   requests:[ch8_form('username=bsmith&password=pass'),ch8_form('username=bmsith&password=opensesame'),ch8_get('/api/status',null,'GET /api/status  (no X-Auth)'),
    ch8_get('/api/status',{'X-Auth':'jwhite'},'GET /api/status  X-Auth: jwhite'),ch8_get('/api/status',{'X-Auth':ch8_BSMITH},'GET /api/status  X-Auth: bsmith\'s token')]})},
 ch8_ls:function(){ch8_s('ch8-ls',{storage:true,maxScreen:260,files:{'public/index.html':ch8_LOGIN_HTML,'server.js':ch8_USRV,'api/users.js':ch8_USERS_PLAIN,'models/user.js':ch8_UMODEL,'db.js':ch8_UDB},
   hidden:['server.js','models/user.js','db.js'],server:'server.js',open:'public/index.html',seed:ch8_users(false),requests:['GET /index.html']})},
 ch8_hash:function(){ch8_hashModel('ch8-hash')},
 ch8_hc:function(s){ch8_steps('ch8-hc',s)},
 ch8_salt:function(){ch8_saltFig('ch8-salt')},
 ch8_bcr:function(){ch8_WL.panel('ch8-bcr',{mode:'js',node:true,files:{'hash.js':ch8_L('const bcrypt = require("bcryptjs");','const hash = bcrypt.hashSync("opensesame", 10);','const bookHash = "$2a$10$33M.4Zn7R7k3jHOISHxCe.yUqI4vl9mv4/oeiLuhHDQZcfySVg6wC";')},
   rows:['hash.slice(0, 7)','hash.length','hash === bcrypt.hashSync("opensesame", 10)','bcrypt.compareSync("opensesame", hash)','bcrypt.compareSync("OpenSesame", hash)','bcrypt.compareSync("opensesame", bookHash)','bcrypt.hashSync("a", 10).length']})},
 ch8_hapi:function(){var t=ch8_jwt({username:'pgreen'},'supersecret');
   ch8_s('ch8-hapi',{db:true,files:{'api/users.js':ch8_USERS,'models/user.js':ch8_UMODEL,'server.js':ch8_USRV.replace('app.use(express.static("public"));\n',''),'db.js':ch8_UDB},hidden:['db.js','server.js'],server:'server.js',seed:{User:[ch8_users(true).User[0]]},maxScreen:80,
   requests:[{method:'POST',url:'/api/user',body:'username=pgreen&password=opensesame&status=Hiking',ctype:'application/x-www-form-urlencoded',label:'POST /api/user  pgreen, opensesame, Hiking'},
    {method:'POST',url:'/api/user',body:'username=pgreen',ctype:'application/x-www-form-urlencoded',label:'POST /api/user  username only'},
    ch8_form('username=pgreen&password=OpenSesame'),ch8_form('username=pgreen&password=opensesame'),ch8_form('username=pgren&password=opensesame'),
    ch8_get('/api/status',{'X-Auth':t},'GET /api/status  X-Auth: pgreen\'s token')]})},
 ch8_srv:function(){ch8_s('ch8-srv',{seed:ch8_seed(),files:{'server.js':ch8_SRV,'db.js':ch8_DB,'models/message.js':ch8_MODEL,'api/messages.js':ch8_ROUTES},server:'server.js',
   requests:[ch8_json('POST','/api/messages',{username:'sam',text:'Free couch!'}),ch8_json('POST','/api/messages',{username:'sam',text:'Free couch!',likes:5}),ch8_json('POST','/api/messages',{username:'sam'}),
    {method:'POST',url:'/api/messages',body:'username=sam&text=Free+couch!',ctype:'application/x-www-form-urlencoded',label:'POST /api/messages  form-encoded'},'GET /api/messages']})},
 ch8_routes:function(){ch8_s('ch8-routes',{form:'sequence',db:true,seed:ch8_seed(),files:{'server.js':ch8_SRV,'db.js':ch8_DB,'models/message.js':ch8_MODEL,'api/messages.js':ch8_ROUTES},server:'server.js',
   requests:['GET /api/messages','GET /api/messages/'+ch8_ID1,'GET /api/messages/'+ch8_ABSENT,'GET /api/messages/abc',ch8_json('POST','/api/messages',{username:'sam',text:'Free couch!'}),
    ch8_json('PUT','/api/messages/'+ch8_ID1,{text:'Found a roommate!'}),ch8_json('PUT','/api/messages/'+ch8_ABSENT,{text:'Hi'}),ch8_json('PUT','/api/messages/'+ch8_ID1,{text:''}),
    'DELETE /api/messages/'+ch8_ID2,'DELETE /api/messages?id='+ch8_ID1]})},
 ch8_delbug:function(){ch8_s('ch8-delbug',{seed:ch8_seed(),files:{'api/messages.js':ch8_ROUTES,'server.js':ch8_SRV,'models/message.js':ch8_MODEL,'db.js':ch8_DB},hidden:['db.js','server.js','models/message.js'],server:'server.js',open:'api/messages.js',lines:[60],
   requests:['GET /api/messages/'+ch8_ABSENT,'DELETE /api/messages/'+ch8_ABSENT,'DELETE /api/messages/'+ch8_ID2,'DELETE /api/messages/'+ch8_ID2],
   });
   var gh=document.getElementById('ch8-delbug-g');if(!gh)return;var fixed=ch8_ROUTES_A.slice(56,66);fixed[3]='      if (result.deletedCount === 0) {';
   gh.innerHTML='<div class="ch8-gb"></div><div class="ch8-after" hidden><p><code>deleteOne</code> answers <code>{ acknowledged: true, deletedCount: 0 }</code>. It has no <code>matchedCount</code> (that belongs to <code>updateOne</code>), so <span data-wl="line:api/messages.js:60"><code>result.matchedCount === 0</code></span> compares <code>undefined</code> with 0: false, and the route always reaches <span data-wl="line:api/messages.js:64"><code>sendStatus(204)</code></span>, even twice for the same message.</p><p>Book versus code: the book\'s story says this route answers 404 for a missing id; this code answers 204, because <code>deleteOne</code> never reports <code>matchedCount</code>. On an exam, answer from the question\'s own code. The repair changes one word, on the marked line:</p>'+ch8_pre(fixed,[4])+'</div>';
   var af=gh.querySelector('.ch8-after');/* wrong choices: 404 = expects a delete of nothing to say not found; 400 CastError = mixes this up with a malformed id;
      500 = thinks deleteOne throws when nothing matches. */
   ch8_WL.guess(gh.querySelector('.ch8-gb'),{prompt:'No message has the id <code>...877aae</code>. What does <code>DELETE</code> with that id answer?',choices:['204 No Content','404 Not Found','400 with a CastError','500 Internal Server Error'],answer:0,onPick:function(){af.hidden=false}})},
 ch8_cb:ch8_cbPair,
 ch8_load:function(){ch8_bk('ch8-load',{open:'mern-client/src/components/MessageList.js'})},
 ch8_del:function(){ch8_bk('ch8-del',{open:'mern-client/src/components/MessageList.js'})},
 ch8_add:function(){ch8_bk('ch8-add',{open:'mern-client/src/components/AddMessage.js'})},
 ch8_adde:function(){ch8_bk('ch8-adde',{open:'mern-client/src/components/AddMessage.js',path:'/add',
   /* wrong choices: no request = expects the browser or React to block empty fields; form error = thinks the 400 reaches the screen;
      blank page = thinks the null result crashes the render. */
   guess:{prompt:'Both boxes are empty. The user clicks Add. What happens?',choices:['Nothing: no request is sent','A POST goes out; the list shows, no new card','A POST goes out; the form shows an error','The whole page goes blank'],answer:1,
   after:'Click Add to watch it. The request <b>is</b> sent, with <code>{"username":"","text":""}</code>; the schema rejects it (400). <code>addMessage</code> logs the response and returns <code>null</code>, nobody checks, and <code>goBack()</code> runs: the list, no new card, no error. The fix is a guard: <code>if (inputs.username &amp;&amp; inputs.messageText) { ... }</code>.'}})},
 ch8_edit:function(){ch8_bk('ch8-edit',{open:'mern-client/src/components/EditMessage.js'})},
 ch8_break:function(){var bad=ch8_ROUTES.replace('      const messages = await Message.find().sort("-posted");\n      res.json(messages);','      // for this demo: the database is failing\n      res.status(500).json({ error: "Database unavailable" });');
   ch8_bk('ch8-break',{open:'mern-client/src/components/EditMessage.js',path:'/edit/'+ch8_ABSENT,variantLabel:'What goes wrong',
   variants:[{label:'an absent id in /edit/...',path:'/edit/'+ch8_ABSENT},
    {label:'the list request answers 500',path:'/',files:{'mern-server/api/messages.js':bad},note:'The server answers 500, getMessages returns null, and <code>null.map</code> throws during rendering.'},
    {label:'the server is down',path:'/',server:false,note:'Nothing answers on port 8000: fetch throws, and setIsLoading(false) never runs.'}]})},
 ch8_tline:function(){var t=ch8_BSMITH,b={username:'bsmith',text:'Hi'};
   ch8_s('ch8-tline',{seed:ch8_seed(),files:{'api/messages.js':ch8_X_ROUTES,'server.js':ch8_SRV,'models/message.js':ch8_MODEL,'db.js':ch8_DB},hidden:['db.js'],server:'server.js',open:'api/messages.js',lines:[7],
   requests:[ch8_json('POST','/api/messages',b,{'X-Auth':t},'POST  X-Auth: <token>'),ch8_json('POST','/api/messages',b,{'x-auth':t},'POST  x-auth: <token>'),
    ch8_json('POST','/api/messages',b,{'Authorization':t},'POST  Authorization: <token>'),ch8_json('POST','/api/messages',b,{'X-Auth':'Bearer '+t},'POST  X-Auth: Bearer <token>'),
    ch8_json('POST','/api/messages',b,{'X-Auth':'null'},'POST  X-Auth: null'),ch8_json('POST','/api/messages',b,null,'POST  no header'),
    ch8_json('POST','/api/messages',{username:'bsmith',text:''},{'X-Auth':t},'POST  X-Auth: <token>, text ""')]})},
 ch8_login:function(){ch8_bk('ch8-login',{x:true,storage:true,open:'mern-client/src/MessageApi.js',
   /* wrong choices: 201 = forgets POST is guarded; Missing X-Auth = thinks a null token leaves the header out (it sends the text "null");
      400 = thinks the body is checked before the token. */
   guess:{prompt:'Nobody is logged in. The user adds a message with both boxes filled. What does the server answer?',choices:['201 Created','401 Missing X-Auth header','401 Invalid JWT','400 ValidationError'],answer:2,
   after:'Try it. No token is stored, so <code>localStorage.getItem("token")</code> is <code>null</code>, and a header value is text: <code>X-Auth: null</code>. The header exists, decode throws, and checkToken answers 401 "Invalid JWT". The client treats it like any failure and goes home with no new card. A wrong password gets 401 "Bad password" and the Alert; nothing is stored. The right one stores the token, and Add then gets 201.'}})},
 ch8_bodyf:function(){var sd=ch8_seed();sd.User=[{username:'sam',password:ch8_HASHES.sam}];
   ch8_s('ch8-bodyf',{seed:sd,files:{'api/users.js':ch8_X_USERS,'server.js':ch8_X_SRV,'models/user.js':ch8_X_UMODEL,'api/messages.js':ch8_X_ROUTES,'models/message.js':ch8_MODEL,'db.js':ch8_DB},
   hidden:['server.js','api/messages.js','models/message.js','db.js','models/user.js'],server:'server.js',open:'api/users.js',maxScreen:120,
   requests:[{method:'POST',url:'/api/auth',body:'username=sam&password=opensesame',ctype:'application/x-www-form-urlencoded',label:'POST /api/auth  form-encoded (URLSearchParams)'},
    ch8_json('POST','/api/auth',{username:'sam',password:'opensesame'},null,'POST /api/auth  JSON')]})}
});
