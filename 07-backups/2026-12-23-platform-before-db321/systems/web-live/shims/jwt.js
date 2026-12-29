/* web-live shim: require('jwt-simple') 0.6, the same algorithm and the same error texts as the npm package
   (HS256/HS384/HS512 are HMAC; this shim does HS256 only and says so for the others). Synchronous like the library.
   SHA-256 and HMAC are written out here because the frame has no Node crypto; outputs match Node byte for byte
   (_verify/jwt_compare.js). */
function WL_SHIM_jwt(W){
  'use strict';
  function utf8(s){s=String(s);var out=[];for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);
      if(c>=0xD800&&c<0xDC00&&i+1<s.length){var d=s.charCodeAt(i+1);if(d>=0xDC00&&d<0xE000){c=0x10000+((c-0xD800)<<10)+(d-0xDC00);i++}}
      if(c<0x80)out.push(c);else if(c<0x800)out.push(0xC0|c>>6,0x80|c&63);else if(c<0x10000)out.push(0xE0|c>>12,0x80|c>>6&63,0x80|c&63);else out.push(0xF0|c>>18,0x80|c>>12&63,0x80|c>>6&63,0x80|c&63)}
    return out}
  function fromUtf8(b){if(typeof TextDecoder!=='undefined')return new TextDecoder().decode(new Uint8Array(b));var s='',i=0;while(i<b.length){var c=b[i++];
      if(c<0x80)s+=String.fromCharCode(c);else if(c<0xE0)s+=String.fromCharCode((c&31)<<6|b[i++]&63);
      else if(c<0xF0){s+=String.fromCharCode((c&15)<<12|(b[i++]&63)<<6|b[i++]&63)}
      else{var cp=(c&7)<<18|(b[i++]&63)<<12|(b[i++]&63)<<6|b[i++]&63;cp-=0x10000;s+=String.fromCharCode(0xD800+(cp>>10),0xDC00+(cp&1023))}}
    return s}
  var K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  function sha256(bytes){var H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19],m=bytes.slice(),l=bytes.length*8;
    m.push(0x80);while(m.length%64!==56)m.push(0);for(var s=56;s>=0;s-=8)m.push(s>=32?Math.floor(l/Math.pow(2,s))&255:(l>>>s)&255);
    var w=new Array(64);
    for(var o=0;o<m.length;o+=64){for(var t=0;t<16;t++)w[t]=(m[o+4*t]<<24|m[o+4*t+1]<<16|m[o+4*t+2]<<8|m[o+4*t+3])>>>0;
      for(t=16;t<64;t++){var x=w[t-15],y=w[t-2],s0=(x>>>7|x<<25)^(x>>>18|x<<14)^(x>>>3),s1=(y>>>17|y<<15)^(y>>>19|y<<13)^(y>>>10);w[t]=(w[t-16]+s0+w[t-7]+s1)>>>0}
      var a=H[0],b=H[1],c=H[2],d=H[3],e=H[4],f=H[5],g=H[6],h=H[7];
      for(t=0;t<64;t++){var S1=(e>>>6|e<<26)^(e>>>11|e<<21)^(e>>>25|e<<7),ch=(e&f)^(~e&g),t1=(h+S1+ch+K[t]+w[t])>>>0,S0=(a>>>2|a<<30)^(a>>>13|a<<19)^(a>>>22|a<<10),mj=(a&b)^(a&c)^(b&c),t2=(S0+mj)>>>0;
        h=g;g=f;f=e;e=(d+t1)>>>0;d=c;c=b;b=a;a=(t1+t2)>>>0}
      H[0]=(H[0]+a)>>>0;H[1]=(H[1]+b)>>>0;H[2]=(H[2]+c)>>>0;H[3]=(H[3]+d)>>>0;H[4]=(H[4]+e)>>>0;H[5]=(H[5]+f)>>>0;H[6]=(H[6]+g)>>>0;H[7]=(H[7]+h)>>>0}
    var out=[];H.forEach(function(v){out.push(v>>>24,v>>>16&255,v>>>8&255,v&255)});return out}
  function hmac(key,msg){var k=utf8(key);if(k.length>64)k=sha256(k);while(k.length<64)k.push(0);
    var ip=k.map(function(b){return b^0x36}),op=k.map(function(b){return b^0x5c});return sha256(op.concat(sha256(ip.concat(utf8(msg)))))}
  var B64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  function b64(bytes){var s='';for(var i=0;i<bytes.length;i+=3){var n=bytes[i]<<16|(bytes[i+1]||0)<<8|(bytes[i+2]||0);
      s+=B64[n>>18&63]+B64[n>>12&63]+(i+1<bytes.length?B64[n>>6&63]:'=')+(i+2<bytes.length?B64[n&63]:'=')}return s}
  /* Node's Buffer.from(s,'base64') skips characters outside the alphabet and stops at '=' */
  function unb64(s){var out=[],buf=0,bits=0;for(var i=0;i<s.length;i++){var c=s[i];if(c==='=')break;var v=B64.indexOf(c);if(v<0)continue;
      buf=buf<<6|v;bits+=6;if(bits>=8){bits-=8;out.push(buf>>bits&255)}}return out}
  function esc64(s){return s.replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,'')}
  function unesc64(s){s+=new Array(5-s.length%4).join('=');return s.replace(/\-/g,'+').replace(/_/g,'/')}
  function encSeg(str){return esc64(b64(utf8(str)))}
  function decSeg(str){return fromUtf8(unb64(unesc64(str)))}
  var ALG={HS256:'sha256',HS384:'sha384',HS512:'sha512',RS256:'RSA-SHA256'};
  function sign(input,key,alg){if(alg!=='HS256')throw new Error('web-live: only HS256 is simulated (the real package also does '+alg+')');return esc64(b64(hmac(key,input)))}
  var jwt={version:'0.6.1',
    decode:function(token,key,noVerify,algorithm){
      if(!token)throw new Error('No token supplied');
      var seg=token.split('.');if(seg.length!==3)throw new Error('Not enough or too many segments');
      var header=JSON.parse(decSeg(seg[0])),payload=JSON.parse(decSeg(seg[1]));
      if(!noVerify){if(!key||key.length===0)throw new Error('Require key');
        var alg=algorithm||header.alg;if(!ALG[alg])throw new Error('Algorithm not supported');
        if(sign(seg[0]+'.'+seg[1],key,alg)!==seg[2])throw new Error('Signature verification failed');
        if(payload.nbf&&Date.now()<payload.nbf*1000)throw new Error('Token not yet active');
        if(payload.exp&&Date.now()>payload.exp*1000)throw new Error('Token expired')}
      return payload},
    encode:function(payload,key,algorithm,options){if(!key||key.length===0)throw new Error('Require key');
      if(!algorithm)algorithm='HS256';if(!ALG[algorithm])throw new Error('Algorithm not supported');
      var header={typ:'JWT',alg:algorithm};if(options&&options.header)for(var a in options.header)if(Object.prototype.hasOwnProperty.call(options.header,a))header[a]=options.header[a];
      var s=[encSeg(JSON.stringify(header)),encSeg(JSON.stringify(payload))];s.push(sign(s.join('.'),key,algorithm));return s.join('.')}};
  return jwt;
}
