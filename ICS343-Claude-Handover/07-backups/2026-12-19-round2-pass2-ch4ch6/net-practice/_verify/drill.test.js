/* node systems/net-practice/_verify/drill.test.js : every drill generator over 300 seeds (no repeats, sane sizes, at least one
   named slip, the slip never equals the key) and every key again by a second method that does not touch the engines. */
const fs=require('fs'),path=require('path'),S=path.resolve(__dirname,'../..'),rd=f=>fs.readFileSync(path.join(S,f),'utf8');
const ENG={'net-addr':require(S+'/net-addr/engine.js'),'net-route':require(S+'/net-route/engine.js'),'net-switch':{engine:require(S+'/net-switch/engine.js')},'net-line':require(S+'/net-line/engine.js'),
 'net-code':new Function(rd('net-code/engine.js')+';return NCE')(),'net-small':Object.assign({},...['cipher','stuff','cdma'].map(f=>require(S+'/net-small/'+f+'.js'))),'net-time':Object.assign({},require(S+'/net-time/engine.js'),require(S+'/net-time/channel.js'))};
const files=JSON.parse(rd('net-practice/system.json')).files.filter(f=>/^drill-/.test(f));
const {NPG,NPE}=new Function('K',rd('net-practice/engine.js')+'\n'+files.map(f=>rd('net-practice/'+f)).join('\n')+'\nreturn {NPG:NPG,NPE:NPE}')({use:n=>ENG[n]});
const ip=s=>s.split('.').reduce((a,b)=>a*256+ +b,0),st=n=>[24,16,8,0].map(k=>Math.floor(n/2**k)%256).join('.'),up=x=>{let p=1;while(p<x)p*=2;return p};
const par=(w,p)=>[...w].reverse().filter((x,i)=>((i+1)&p)&&x==='1').length;
/* long division by numbers: XOR the divisor, shifted, while the value has the bit */
const rem=(w,g)=>{let v=parseInt(w,2);const G=parseInt(g,2),n=g.length;for(let i=w.length-1;i>=n-1;i--)if(v>>i&1)v^=G<<(i-n+1);return v.toString(2).padStart(n-1,'0')};
function graph(e){const c={};e.split(', ').forEach(x=>{const [,a,b,w]=/(\w)-(\w) (\d+)/.exec(x);(c[a]=c[a]||{})[b]=+w;(c[b]=c[b]||{})[a]=+w});return c}
const DM=(bits,start)=>{let l=start;return [...bits].map(b=>{if(b==='0')l=-l;const a=l;l=-l;return [a,l]})};
const HL='high, then low',LH='low, then high';
/* each gives the expected value of every blank, in filling order (undefined = not checked here) */
const KEY={
 block:d=>{const N=2**(32-d.n),f=Math.floor(ip(d.ip)/N)*N;return [undefined,N,st(f),st(f+N-1)]},
 vlsm:d=>{const [b,n]=d.cidr.split('/');let a=ip(b),o=[],T=2**(32-n);d.needs.slice().sort((x,y)=>y.need-x.need).forEach(x=>{const N=up(x.need);if(a%N)throw Error('not aligned');o.push(x.name,N,'/'+(32-Math.log2(N)),st(a));a+=N;T-=N});return o.concat(T,st(a))},
 aggregate:d=>{const L=d.list.map(x=>x.split('/')),N=2**(32-L[0][1]),a=Math.min(...L.map(x=>ip(x[0]))),T=N*L.length;if(a%T)throw Error('not aligned');return [N,T,'/'+(32-Math.log2(T)),st(a),st(a+T-1)]},
 dijkstra:d=>{const c=graph(d.edges),D={A:0},P={},done=['A'],o=[],V=['B','C','D','E'];const cell=v=>D[v]==null?'∞':D[v]+' '+P[v];V.forEach(v=>{if(c.A[v]){D[v]=c.A[v];P[v]='A'}});V.forEach(v=>o.push(cell(v)));
  while(done.length<5){const x=V.filter(v=>!done.includes(v)&&D[v]!=null).sort((a,b)=>D[a]-D[b])[0];done.push(x);o.push(x);V.filter(v=>!done.includes(v)).forEach(v=>{if(c[x][v]&&(D[v]==null||D[x]+c[x][v]<D[v])){D[v]=D[x]+c[x][v];P[v]=x}o.push(cell(v))})}
  /* and the final costs by Bellman-Ford */const F={A:0,B:1e9,C:1e9,D:1e9,E:1e9};for(let i=0;i<5;i++)for(const a in c)for(const b in c[a])F[b]=Math.min(F[b],F[a]+c[a][b]);V.forEach(v=>{if(F[v]!==D[v])throw Error('cost')});return o},
 dvround:d=>['B','C','D','E'].flatMap(y=>{const b=d.ab+d.B[y],c=d.ac+d.C[y],f=x=>x===Infinity?'∞':x;return [f(b),f(c),Math.min(b,c),b<c?'B':'C']}),
 crcsend:d=>{const r=rem(d.data+'0'.repeat(d.div.length-1),d.div),n=d.data.length*2-1;if(+rem(d.data+r,d.div))throw Error('crc');return [d.div.length-1].concat(Array(n),[r,d.data+r])},
 crcrecv:d=>{const r=rem(d.word,d.div),n=(d.word.length-d.div.length+1)*2-1;return Array(n).fill().concat([r,/1/.test(r)?'reject':'accept'])},
 checksum:d=>{let s=d.words.reduce((a,w)=>a+parseInt(w,16),0);s=s%65536+Math.floor(s/65536);const H=n=>n.toString(16).toUpperCase().padStart(4,'0');return Array(8).fill().concat([H(s),H(65535-s)])},
 hamming:d=>{if(!d.word){let w=null;/* try every parity choice, keep the one with all counts even */const m=d.data.length+4;for(let v=0;v<16;v++){const b=[...v.toString(2).padStart(4,'0')],a=[...d.data];let s='';for(let p=m;p>=1;p--)s+=(p&(p-1))?a.shift():b.shift();if([1,2,4,8].every(p=>par(s,p)%2===0))w=s}return Array(8).fill().concat([w])}
   /* try every flip, keep the one that makes a codeword */const L=[];for(let i=0;i<11;i++){const s=[...d.word];s[i]=s[i]==='1'?'0':'1';if([1,2,4,8].every(p=>par(s.join(''),p)%2===0))L.push([11-i,s.join('')])}if(L.length!==1)throw Error('ham');return [1,2,4,8].flatMap(p=>[par(d.word,p),par(d.word,p)%2]).concat([L[0][0].toString(2).padStart(4,'0'),L[0][0],L[0][1],d.data])},
 bitstuff:d=>{const s=d.data.replace(/11111/g,'111110'),u=d.rx.replace(/111110/g,'11111');return [s.length-d.data.length,s,s.length+16,u]},
 cdma:d=>{const W=[[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]],v=b=>b===null?0:b?1:-1,R=W.map((w,i)=>w.map(c=>c*v(d.bits[i]))),ch=b=>[0,1,2,3].map(k=>W.reduce((a,w,i)=>a+w[k]*v(b[i]),0));if(ch(d.bits2).join()!==d.channel.join())throw Error('cdma');const p=d.channel.map((c,k)=>c*W[d.j][k]),s=p.reduce((a,b)=>a+b);return R.map(r=>r.join(' ')).concat(ch(d.bits),p,s,s/4,d.bits2[d.j]===null?'nothing':d.bits2[d.j])},
 minframe:d=>{const t=d.d/d.v;return [t,2*t,2*t*d.r,2*t*d.r/8,512/d.r,256/d.r*d.v].map(x=>+x.toFixed(6))},
 linedraw:d=>{const s=d.bits;let l=d.start[0],p=d.last;const one=[...s].map(b=>{if(d.codes[0]==='nrzi'){if(b==='1')l=-l;return l>0?'high':'low'}if(b===(d.codes[0]==='ami'?'1':'0')){p=-p;return p>0?'positive':'negative'}return 'zero'});
   return one.concat(d.codes[1]==='manchester'?[...s].map(b=>b==='0'?HL:LH):DM(s,d.start[1]).map(x=>x[0]>x[1]?HL:LH))},
 lineread:d=>{const L=d.levels;return [0,1,2,3,4,5,6,7].map(i=>{const x=L[2*i],y=L[2*i+1],pv=i?L[2*i-1]:d.start;return d.code==='manchester'?(x<y?1:0):d.code==='dmanchester'?(x===pv?1:0):d.code==='nrzi'?(x===pv?0:1):d.code==='ami'?(x?1:0):x>0?0:1})},
 tdm:d=>{const f=d.rate/d.unit,b=d.n*d.unit+d.framing;return [f,1e6/f,b,+(f*b/1000).toFixed(6)]},
 limits:d=>[Math.log2(1+d.snr),d.B*Math.log2(1+d.snr),d.r/d.B/2,2**(d.r/d.B/2)],
 rsa:d=>{const n=d.p*d.q;let f=0;for(let i=1;i<n;i++)if(i%d.p&&i%d.q)f++;let x=1;while(x*d.e%f!==1)x++;const P=(a,k)=>Number(BigInt(a)**BigInt(k)%BigInt(n)),c=P(d.m,d.e);if(P(c,x)!==d.m)throw Error('rsa');const sq=[];for(let k=2;k<=d.e;k*=2)sq.push(P(d.m,k));return [n,f,x].concat(sq,[c])},
 autokey:d=>{const v=[...d.w].map(c=>c.charCodeAt(0)-97);return v.flatMap((x,i)=>{const k=i?v[i-1]:d.k;return [k,(x+k)%26,String.fromCharCode(65+(x+k)%26)]})},
 ethframe:d=>{const t=d.hex.replace(/ /g,''),o=parseInt(t[1],16)%2,a=t.slice(0,12);return [a,a==='F'.repeat(12)?'broadcast':o?'multicast':'unicast',t.slice(12,24),t.slice(24,28),{'0800':'IP','0806':'ARP'}[t.slice(24,28)],d.n<46?46-d.n:0,Math.max(64,d.n+18)]},
 /* bit by bit with shifts, not with strings */
 wireorder:d=>{const B=d.a.split(':').map(x=>parseInt(x,16)),w=x=>[7,6,5,4,3,2,1,0].map(i=>x>>i&1).join(''),c=x=>[0,1,2,3,4,5,6,7].map(i=>x>>i&1).join('');let v=0;[...d.back].forEach((x,i)=>{v+=+x*2**i});return [w(B[0]),c(B[0]),w(B[1]),c(B[1]),B[0]%2,B[0]%2?'multicast':'unicast',v.toString(16).padStart(2,'0')]},
 /* no table: look back through the earlier frames */
 learntable:d=>d.F.flatMap(([s,t],i)=>{const sent=x=>d.F.slice(0,i).some(f=>f[0]===x),fl=t==='*'||!sent(t);return [fl?'flood':'forward',fl?[1,2,3,4,5].filter(p=>p!==d.P[s]).join():d.P[t],sent(s)?'nothing':s]}),
 /* brute force: every set of four cables that joins all five and keeps every shortest distance */
 sptree:d=>{const V=Object.keys(d.id),root=V.reduce((a,b)=>d.id[a]<d.id[b]?a:b),dist=L=>{const D={[root]:0};for(let k=0;k<5;k++)L.forEach(([a,b])=>{for(const [x,y] of [[a,b],[b,a]])if(D[x]!=null&&(D[y]==null||D[y]>D[x]+1))D[y]=D[x]+1});return V.map(v=>D[v]??9)},full=dist(d.links),ok=[];
  for(let m=0;m<1<<d.links.length;m++){const on=d.links.filter((l,i)=>m>>i&1);if(on.length===4&&dist(on).join()===full.join())ok.push(d.links.filter((l,i)=>!(m>>i&1)).map(l=>l.join('-')).join())}
  return [root].concat(V.map((v,i)=>v===root?null:full[i]).filter(x=>x!==null),[4,{all:ok}])},
 /* walk from cable to cable */
 domains:d=>{const T=d.T,nb={};d.links.forEach(([a,b],i)=>{(nb[a]=nb[a]||[]).push(i);(nb[b]=nb[b]||[]).push(i)});
  const walk=(i0,pass)=>{const S={},H=new Set(),q=[i0];while(q.length){const i=q.pop();if(S[i])continue;S[i]=1;d.links[i].forEach(n=>{if(T[n]==='host')H.add(n);if(pass.includes(T[n]))q.push(...nb[n])})}return [S,H]};
  const cnt=p=>{const S={};let n=0;d.links.forEach((l,i)=>{if(!S[i]){n++;Object.assign(S,walk(i,p)[0])}});return n},of=p=>{const H=walk(nb.A[0],p)[1];H.delete('A');return [...H].join()||'none'};return [cnt(['hub']),cnt(['hub','switch']),of(['hub']),of(['hub','switch'])]},
 vlanports:d=>{const P=x=>x.charCodeAt(0)-64,w={...d.v,[d.mv]:3};return d.rows.map(([s,t],j)=>{const v=j===4?w:d.v,m=Object.keys(v).filter(x=>x!==s&&v[x]===v[s]).map(P);return t==='*'||t===d.sil?m.join():v[t]===v[s]?P(t):'none'}).concat([new Set(Object.values(d.v)).size])}};
if(process.argv[2]){console.log(JSON.stringify(NPG.gen(process.argv[2],+process.argv[3]||1),null,1));process.exit(0)}
let bad=0;const fail=(...a)=>{if(bad++<25)console.log('FAIL',...a)};
Object.keys(NPG.gens).forEach(g=>{const seen={};let dup=0,slips=0,bl=[1e9,0],tags={};if(!KEY[g])return fail(g,'no second method');
 for(let s=1;s<=300;s++){let p;try{p=NPG.gen(g,s)}catch(e){fail(g,s,e.message);continue}
  const j=JSON.stringify(p.d);if(seen[j])dup++;seen[j]=1;if(JSON.stringify(NPG.gen(g,s))!==JSON.stringify(p))fail(g,s,'not repeatable');
  const L=NPE.blanks(p.a),sl=L.filter(x=>Object.keys(x.b.slips).length).length;bl=[Math.min(bl[0],L.length),Math.max(bl[1],L.length)];slips+=sl;if(!sl)fail(g,s,'no slip');
  let k;try{k=KEY[g](p.d)}catch(e){fail(g,s,'second method:',e.message);continue}if(k.length!==L.length)fail(g,s,'blanks',k.length,L.length);
  L.forEach((x,i)=>{if(k[i]&&k[i].all){const z=k[i].all,A=NPE.keys(x.b);if(z.length!==A.length||!z.every(y=>NPE.right(x.b,y)))fail(g,s,'valid sets',z.join(' | '),'key',A.join(' | '))}else if(k[i]!==undefined&&!NPE.right(x.b,k[i]))fail(g,s,'blank',i,x.row,'key',x.b.a,'second',k[i]);if(x.b.sel&&!x.b.sel.includes(x.b.a))fail(g,s,'key not an option');Object.keys(x.b.slips).forEach(v=>{const z=x.b.slips[v];tags[z.tag]=1;if(!z.why||!z.tag||NPE.right(x.b,v))fail(g,s,'slip',v)})});
  if(!NPE.check(p.a,L.map(x=>NPE.keys(x.b)[0])).ok)fail(g,s,'key does not pass');
  const t=JSON.stringify(Object.assign({},p,{d:0})),m=/.{0,30}(undefined|NaN|\[object|\u2014|null).{0,20}/.exec(t);if(m)fail(g,s,'text',m[0]);if(!p.steps.length||!p.why)fail(g,s,'steps')}
 if(dup)fail(g,'repeats:',dup);console.log(g.padEnd(10),'blanks',bl.join('-').padEnd(6),'slips per problem',(slips/300).toFixed(1).padEnd(5),'tags',Object.keys(tags).join(' '))});
console.log(bad?bad+' problems':'all drills pass: '+Object.keys(NPG.gens).length+' generators, 300 seeds each');process.exit(bad?1:0);
