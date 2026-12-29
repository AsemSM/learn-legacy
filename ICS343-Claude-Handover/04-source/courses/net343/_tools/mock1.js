/* Mock final 1: the questions (run through mocks.js). Part 1: 28 four-option questions and 2 true or false. Part 2: four written questions, 70 marks. */
'use strict';
const M=require('./mocks.js'),{NAE,NRE,NCE,NLE,NSE,NTE,NSC,NSS,NTC,same,near,q,tf,w,tbl,S,first,last,bmod,floyd,comma}=M;
M.start('mock-final-1','Mock final 1',11);

/* ===== Part 1, Chapter 13 (7) ===== */
{const r=NSC.rsa({p:3,q:11,e:7,m:4});let c=1;for(let i=0;i<7;i++)c=c*4%33;same(r.c,c);same(r.keys.n,33);
q('ch13','rsa-encrypt','RSA uses n = 33 and the public key e = 7. Bob encrypts the message M = 4. What is the ciphertext C?',String(c),
 [['28','That is 4 × 7 mod 33. RSA raises M to the power e, it does not multiply.'],['4','That reduces modulo φ(n) = 20. Encryption works modulo n = 33.'],['3','That is the private key d, not a ciphertext.']],
 'C = M<sup>e</sup> mod n = 4<sup>7</sup> mod 33. 4<sup>7</sup> = 16,384 = 496 × 33 + 16, so C = 16.')}
{const d=NSC.dh({p:23,g:5,x:6,y:15});const pw=(a,b,m)=>{let r=1;for(let i=0;i<b;i++)r=r*a%m;return r};same([d.R1,d.R2,d.K,d.K2],[pw(5,6,23),pw(5,15,23),pw(pw(5,15,23),6,23),pw(pw(5,6,23),15,23)]);
q('ch13','diffie-hellman','Diffie-Hellman uses p = 23 and g = 5. Alice picks x = 6 and Bob picks y = 15. What is the shared key?',String(d.K),
 [[String(d.R1),'That is R1 = 5<sup>6</sup> mod 23, the number Alice sends. The key is R2 raised to x.'],[String(d.R2),'That is R2, the number Bob sends. Alice raises it to her x.'],['90','That is x × y. The key is g<sup>xy</sup> mod p, not xy.']],
 'R1 = 5<sup>6</sup> mod 23 = '+d.R1+' and R2 = 5<sup>15</sup> mod 23 = '+d.R2+'. Alice computes '+d.R2+'<sup>6</sup> mod 23 = '+d.K+', Bob '+d.R1+'<sup>15</sup> mod 23 = '+d.K2+'.')}
q('ch13','hash-properties','Eve wants to find <b>any</b> two different messages that give the same digest. The hash function makes this very hard. Which property is that?','Collision resistance',
 [['Preimage resistance','That is about finding a message for one given digest.'],['Second preimage resistance','There the first message is given, and Eve must match its digest.'],['Confidentiality','A hash hides nothing on purpose. The message can travel in the clear beside its digest.']],
 'Two free messages with one digest is a collision. Collision resistance makes that search too long.');
q('ch13','sign-digest','Alice signs the digest of her message, and Bob checks the signature. Which keys do they use?','Alice signs with her private key; Bob checks with Alice’s public key',
 [['Alice signs with Bob’s public key; Bob checks with his private key','That is how Alice would hide a message for Bob, not sign it.'],['Alice signs with her public key; Bob checks with Alice’s private key','Bob never has Alice’s private key.'],['Both use the secret key they share','That makes a MAC. Bob could then make the same value himself.']],
 'Only Alice holds her private key, so only she can sign. Everybody holds her public key, so anyone can check.');
q('ch13','kdc-ticket','A company of 200 people uses a key-distribution center (KDC). How many long-term secret keys does each person keep?','One, shared with the KDC',
 [['199, one for each other person','That is the problem a KDC removes. Session keys are made when they are needed.'],['Two, a public key and a private key','A KDC works with symmetric keys.'],['None, the KDC keeps all the keys','Each person must share one key with the KDC to talk to it safely.']],
 'Each person shares one key with the KDC. For each talk the KDC makes a new session key and sends it, locked with these keys.');
q('ch13','proxy-firewall','A company wants to stop staff from opening one certain page on a web server, but allow the rest of the server. Which firewall can do this?','A proxy firewall',
 [['A packet-filter firewall','It sees addresses and ports only. All pages of the server use the same address and port 80.'],['Either one, both read the message','A packet filter does not read the application message.'],['Neither, a firewall works on addresses only','A proxy firewall works at the application layer and reads the request.']],
 'The page name is inside the HTTP request. Only a firewall at the application layer, a proxy, reads it.');
tf('ch13','ipsec-modes','In IPSec transport mode, the original IP header is protected and a new IP header is added in front.',false,
 'That is tunnel mode. Transport mode protects only the payload from the transport layer and keeps the original IP header.',
 'Transport mode adds no new IP header. Tunnel mode protects the whole packet and puts a new header in front.');

/* ===== Chapter 8 (5) ===== */
{const t=[[3+4,'A'],[1+7,'B']].sort((a,b)=>a[0]-b[0]),b=NRE.bellman('X-A 3, X-B 1','X','Z',{A:4,B:7});same([b.min,b.next],t[0]);
q('ch8','bellman-ford','Router X has two neighbors. The link to A costs 3 and the link to B costs 1. A says it reaches network Z at cost 4, and B says 7. What does X write for Z?','Cost 7, next router A',
 [['Cost 8, next router B','B is the cheaper link, but 1 + 7 = 8 is more than 3 + 4 = 7.'],['Cost 4, next router A','The cost of the link to A is missing. Add it.'],['Cost 1, next router B','That is only the link to B. The way on to Z costs 7 more.']],
 'Through A: 3 + 4 = 7. Through B: 1 + 7 = 8. The smaller total wins.')}
q('ch8','split-horizon','Router B learned its route to network N from router A. Under split horizon, what does B tell A about N?','Nothing: B leaves N out of the vector it sends to A',
 [['N with the cost infinity','That is poison reverse, the other fix.'],['N with B’s real cost','That is what can start counting to infinity.'],['N with the cost 0','B is not on network N.']],
 'Split horizon: a route is not sent back on the link it came from. So A never believes B has its own route.');
q('ch8','rip-hops','In RIP, which hop count tells a router that a network cannot be reached?','16',
 [['15','15 is the largest hop count a RIP route may have.'],['255','RIP keeps the numbers small. Its infinity is 16.'],['0','0 hops is a network the router is on.']],
 'RIP counts hops, and the longest route may have 15. So 16 means infinity.');
{const n=5;same(NRE.ibgp(n),[...Array(n).keys()].reduce((t,i)=>t+i,0));
q('ch8','ibgp','An AS has five routers that run BGP. iBGP needs a session between every pair of them. How many iBGP sessions are there?',String(NRE.ibgp(n)),
 [['20','Each pair was counted twice. A session joins two routers.'],['4','That is a chain. iBGP joins every pair.'],['5','That is one per router.']],
 'n(n − 1) / 2 = 5 × 4 / 2 = 10.')}
tf('ch8','lsdb','In link-state routing, after flooding every router holds the same LSDB, but each router builds its own least-cost tree.',true,
 'Flooding gives every router the same map. Each router runs Dijkstra with itself as the root, so the trees differ.',
 'The map is the same, but each router puts itself at the root of the tree it computes.');

/* ===== Chapter 3, multiple access (4) ===== */
{const a=NTC.aloha({bits:1000,rate:200000,fps:100,slotted:true});near(a.S,0.5*Math.exp(-0.5));same(Math.round(a.ok),Math.round(200*0.5*Math.exp(-0.5)));
q('ch3c','aloha-work','A slotted ALOHA channel runs at 200 kbps and carries 1,000-bit frames. All the stations together send 100 frames each second. About how many frames get through each second?',String(Math.round(a.ok)),
 [['37','That uses the pure ALOHA formula G e<sup>−2G</sup>. Slotted ALOHA uses G e<sup>−G</sup>.'],['100','Some frames collide. Only the fraction S gets through.'],['200','That is the number of frame times in a second, not frames that succeed.']],
 'T<sub>fr</sub> = 1,000 / 200,000 = 5 ms, so 200 frame times per second and G = 100 / 200 = 0.5. S = 0.5 e<sup>−0.5</sup> = 0.303. 0.303 × 200 ≈ 61.')}
q('ch3c','p-persistent','In which method does a station that finds the line idle send only with probability p, and otherwise wait for the next slot?','p-persistent',
 [['1-persistent','It sends at once, with probability 1, when the line is idle.'],['Nonpersistent','It waits a random time when the line is busy. When it is idle, it sends at once.'],['Pure ALOHA','ALOHA does not sense the line at all.']],
 'p-persistent: when the line is idle, send with probability p, or wait one slot with probability 1 − p.');
{const b=NTC.backoff({K:3,unit:1});same(b.count,2**3);
q('ch3c','backoff','A station has just had its third collision. It picks a random number R for its back-off. How many values can R take?',String(b.count),
 [['3','R runs from 0 to 2<sup>K</sup> − 1, not to K.'],['7','7 is the largest value. 0 counts too.'],['4','That is 2<sup>2</sup>. After the third collision K = 3.']],
 'K = 3, so R is one of 0, 1, ..., 2<sup>3</sup> − 1 = 7: eight values.')}
q('ch3c','polling','In polling, who decides which station may send?','The primary station',
 [['The station that holds the token','That is token passing.'],['The station that senses the line first','That is random access, as in CSMA.'],['Each station in its own time slot','That is TDMA, a channel method.']],
 'In polling, the primary asks each secondary in turn whether it has data. A secondary sends only when it is asked.');

/* ===== Chapter 3, error detection (3) ===== */
same((5-1)/2,2);
q('ch3b','dmin','A code has a minimum Hamming distance of 5. How many wrong bits in a codeword can it always correct?','2',
 [['4','4 errors can always be detected, since d<sub>min</sub> = s + 1. Correcting needs d<sub>min</sub> = 2t + 1.'],['5','Five errors can turn one codeword into another one.'],['3','2 × 3 + 1 = 7, more than 5.']],
 'd<sub>min</sub> = 2t + 1, so 5 = 2t + 1 and t = 2.');
q('ch3b','parity-misses','A simple even-parity bit is added to each 7-bit word. Which errors does it always detect?','Any odd number of wrong bits',
 [['Any error of one or two bits','Two wrong bits keep the number of 1s even. The check passes.'],['Any burst of up to 8 bits','A burst with an even number of wrong bits passes.'],['Every error','Two wrong bits are not seen.']],
 'An odd number of changes makes the count of 1s odd. An even number of changes keeps it even and is missed.');
{const P=NCE.poly({bits:'100101'});same(P.powers,[5,2,0]);
q('ch3b','poly','The divisor of a CRC is x<sup>5</sup> + x<sup>2</sup> + 1. Which bit pattern is it?','100101',
 [['10010','The term 1 is x<sup>0</sup>, the last bit. Six bits are needed.'],['101001','The powers were counted from the left. The leftmost bit is x<sup>5</sup>.'],['10101','Every power from x<sup>5</sup> down to x<sup>0</sup> needs its own bit.']],
 'Powers 5 down to 0: x<sup>5</sup> is 1, x<sup>4</sup> 0, x<sup>3</sup> 0, x<sup>2</sup> 1, x<sup>1</sup> 0, x<sup>0</sup> 1.')}

/* ===== Chapter 7 (3) ===== */
{const b=NAE.block('140.120.84.24/20');same(b.last,last('140.120.84.24',20));
q('ch7','first-last','A host has the address 140.120.84.24/20. What is the last address of its block?',b.last,
 [['140.120.84.255','That treats it as a /24. A /20 leaves 12 bits for the host part.'],['140.120.80.0','That is the first address of the block.'],['140.120.87.255','That is a /22 block. A /20 block has 16 values in the third byte.']],
 '/20 keeps 4 bits of the third byte. 84 = 0101 0100, so the block runs from 80 to 95 in the third byte. Last: 140.120.95.255.')}
{const d=NTE.delay({L:1500*8,R:10e6,d:1e6,v:2e8,n:0});same(d.total,12000/10+1e6/200);
q('ch7','two-delays','A 1,500-byte packet crosses one link of 1,000 km at 10 Mbps. Signals travel at 2 × 10<sup>8</sup> m/s. How long until the whole packet has arrived?',d.total/1000+' ms',
 [['1.2 ms','That is the transmission delay only. The last bit still has to cross the link.'],['5 ms','That is the propagation delay only. The bits must first be put on the link.'],['11.2 ms','The propagation delay was counted twice. The packet crosses once.']],
 'Transmission: 12,000 bits / 10 Mbps = 1.2 ms. Propagation: 1,000 km / (2 × 10<sup>8</sup> m/s) = 5 ms. Together 6.2 ms.')}
q('ch7','datagrams','A message is sent as five packets over a datagram network. What can happen?','The packets can take different routes and arrive out of order',
 [['The packets always follow one path that was set up first','That is a virtual-circuit network.'],['The routers keep a row for this message until the last packet','A datagram router keeps no state about a message.'],['The packets must arrive in the order they were sent','Each one is routed alone, so a later packet can arrive first.']],
 'In the datagram approach each packet is forwarded on its own, by its destination address.');

/* ===== Chapter 2 (3) ===== */
{const L=16,bits=Math.log2(L);same(bits,4);
q('ch2','levels','A signal uses 16 levels and sends 1,000 signal elements each second. What is its bit rate?',comma(1000*bits)+' bps',
 [['16,000 bps','Each level carries log<sub>2</sub> 16 = 4 bits, not 16.'],['1,000 bps','That is the signal rate. Each element carries 4 bits.'],['2,000 bps','That is for 4 levels, 2 bits each.']],
 'Bits per level: log<sub>2</sub> 16 = 4. Bit rate: 1,000 × 4 = 4,000 bps.')}
{const n=NLE.nyquist({B:3000,L:4});same(n.rate,2*3000*Math.log2(4));
q('ch2','nyquist','A noiseless channel has a bandwidth of 3,000 Hz and the signal uses 4 levels. What is the largest bit rate?',comma(n.rate)+' bps',
 [['6,000 bps','That is 2 × B with 1 bit per level. Four levels carry 2 bits each.'],['24,000 bps','log<sub>2</sub> 4 is 2, not 4.'],['3,000 bps','Nyquist doubles the bandwidth first.']],
 'Nyquist: 2 × 3,000 × log<sub>2</sub> 4 = 12,000 bps.')}
q('ch2','diff-manchester','Which line code always changes level in the middle of each bit, and shows the bit by a change or no change at the start of the bit?','Differential Manchester',
 [['Manchester','In Manchester the direction of the change in the middle gives the bit.'],['NRZ-I','NRZ-I changes at the start of a 1 only. It has no change in the middle.'],['AMI','AMI uses three levels and has no change in the middle.']],
 'Differential Manchester: the middle change is only for timing. A change at the start means 0, no change means 1.');

/* ===== Chapter 3, data link control (2) ===== */
{const data='0111111110111110',B=NSS.bitStuff({data});let out='',n=0;for(const b of data){out+=b;n=b==='1'?n+1:0;if(n===5){out+='0';n=0}}same(B.out,out);
q('ch3a','bit-work','The data is 0111111110111110. After bit stuffing, how many bits are sent (before the flags)?',String(B.out.length),
 [[String(data.length),'Five 1s in a row get an extra 0 after them. This data has two such runs.'],[String(data.length+1),'There are two runs of five 1s. The second starts after the first 0.'],[String(data.length+3),'Only two runs reach five 1s. The three 1s left after the first extra 0 start a new count and stop at the 0.']],
 'Five 1s end at bit 6: add a 0. Five more 1s end at bit 15: add a 0. 16 + 2 = 18 bits.')}
q('ch3a','lost-frames','Stop-and-Wait numbers its frames 0 and 1. What problem do the numbers solve?','A copy sent again after a lost ACK is not taken as a new frame',
 [['A damaged frame can be repaired by the receiver','The numbers do not repair anything. Damaged frames are dropped.'],['The sender can send two frames before waiting','Stop-and-Wait sends one frame and waits.'],['The receiver can tell how long the frame is','The flags or a length field do that.']],
 'If an ACK is lost, the sender sends the frame again. With the same number, the receiver sees it is a copy and drops it.');

/* ===== Chapter 4 (2) ===== */
same(Math.max(0,46-30),16);
q('ch4','frame-size','An Ethernet frame carries 30 bytes of data. How many bytes of padding are added?','16',
 [['34','64 − 30 forgets the header and the CRC. The data field needs at least 46 bytes.'],['0','The data field is shorter than its least size of 46 bytes.'],['18','18 bytes is the header and the CRC. They are not padding.']],
 'The data field holds 46 to 1,500 bytes. 46 − 30 = 16 bytes of padding.');
{const T=NSE.type('4B:30:10:21:10:1A');same(T.type,parseInt('4B',16)%2?'multicast':'unicast');
q('ch4','three-types','A frame has the destination address 4B:30:10:21:10:1A. What kind of address is it?','Multicast',
 [['Unicast','Look at the last bit of the first byte. 4B is 0100 1011, so it is 1.'],['Broadcast','Broadcast is all 1s: FF:FF:FF:FF:FF:FF.'],['Anycast','Ethernet has three kinds: unicast, multicast and broadcast.']],
 'The second hex digit, B, is odd, so the last bit of the first byte is 1: multicast.')}

/* ===== Chapter 6 (1) ===== */
q('ch6','hub','A hub gets a frame on port 2. Where does the frame go?','Out of every port except port 2',
 [['Out of the port of its destination only','That is a switch that knows the destination. A hub has no table.'],['Back out of port 2 only','The frame came from there.'],['Nowhere until the hub learns the address','A hub never learns addresses.']],
 'A hub is a repeater with many ports. It sends every frame out of all its other ports.');

/* ===== Part 2, written ===== */
/* Question 2 [20 marks]: Dijkstra and the forwarding table */
{const G={edges:'A-B 2, A-C 1, B-C 2, B-D 5, C-D 8, C-E 5, D-E 2, D-F 6, E-F 3',pos:{A:[0,70],B:[110,0],C:[110,140],D:[230,0],E:[230,140],F:[330,70]}},D=NRE.dijkstra(G,'A'),f=floyd(G.edges);
 D.order.forEach(n=>same(D.D[n],f('A',n)));same(D.ties,[]);same(new Set(D.order.map(n=>f('A',n))).size,6);same(D.order.join(''),[...D.order].sort((a,b)=>f('A',a)-f('A',b)).join(''));
 D.order.slice(1).forEach(n=>same(NRE.allPaths(G,'A',n).length,1));
 const rows=D.order.slice(1).map((n,k)=>{const i=k+1;if(i===1)return [i,n,D.D[n]+' '+D.P[n]];const sl={};D.order.slice(i+1).forEach(o=>sl[o]=S('Another router outside the tree was cheaper at this step. The smallest joins.','not-smallest'));
  const key=D.D[n]+' '+D.P[n],s2={[String(D.D[n])]:S('The cost is right. Write the letter of the router just before it too.','no-predecessor')},d0=D.rows[0].D[n];if(d0!==Infinity&&d0!=null&&d0!==D.D[n])s2[d0+' A']=S('That is the direct link. A way through the tree is cheaper.','no-relax');
  return [i,{a:n,w:4,slips:sl,why:'Compare the routers still outside the tree and take the smallest cost.'},{a:[key,key.replace(' ',',')],w:6,slips:s2,why:'Cost of the router just before, plus the link.'}]});
 w('ch8','dijkstra',10,'<p><b>Question 2 [20 marks]</b> Use Dijkstra’s algorithm to find the shortest-path tree and the forwarding table of router A in the network in the figure.</p><p><b>a. [10 marks]</b> Write the routers in the order they join the tree. In the last column give the final cost and the router just before, like “2 A”. The first step is done.</p>',{head:['Step','Router that joins','Cost and previous router'],order:'row',rows},
 D.order.slice(1).map((n,i)=>{const b=D.rows[i+1].calc.filter(c=>c.win);return 'Step '+(i+1)+': '+n+' joins with '+D.D[n]+', through '+D.P[n]+'. '+(b.length?'Better now: '+b.map(c=>c.x+' = '+c.via+' + '+c.link+' = '+c.sum).join(', ')+'.':'Nothing gets cheaper.')}),{fig:{sys:'net-route',G,max:420}});
 const T=NRE.table(G,'A').filter(r=>r.dest!=='A');T.forEach(r=>{same(r.cost,f('A',r.dest));let x=r.dest;while(D.P[x]!=='A')x=D.P[x];same(r.next,x)});
 same(new Set(T.map(r=>r.next)).size>1,true);
 const ft=['B','C','D','E','F'].map(n=>{const r=T.find(t=>t.dest===n),sn={},sc={};if(D.P[n]!==r.next)sn[D.P[n]]=S('That is the router just before '+n+'. The table needs the first router on the path from A.','predecessor');
  const d0=D.rows[0].D[n];if(d0!==Infinity&&d0!=null&&d0!==r.cost)sc[d0]=S('That is the direct link. The path through the tree is cheaper.','no-relax');
  return [{head:n},{a:String(r.cost),norm:'num',w:4,slips:sc,why:'The final cost from part a.'},{a:r.next,w:4,slips:sn,why:'Path '+r.path.join(' → ')+': the first router after A is '+r.next+'.'}]});
 w('ch8','map-to-table',10,'<p><b>b. [10 marks]</b> Following your answer in (a), fill in the forwarding table of router A.</p>',{head:['Destination','Cost','Next hop'],order:'row',chain:false,rows:ft},
  T.map(r=>r.dest+': path '+r.path.join(' → ')+', cost '+r.cost+', next hop '+r.next+'.'),{fig:{sys:'net-route',G,max:420}})}

/* Question 3 [18 marks]: CRC at both ends, and 2D parity */
{const data='1001101',div='1101',c=NCE.crc({data,div});same(c.remainder,bmod(data+'000',div));same(c.codeword,data+c.remainder);same(NCE.poly({bits:div}).powers,[3,2,0]);
 w('ch3b','crc-sender',8,'<p><b>Question 3 [18 marks]</b></p><p><b>a. [8 marks]</b> The dataword is '+data+' and the generator polynomial is x<sup>3</sup> + x<sup>2</sup> + 1. Show the CRC at the sender.</p>',{order:'row',rows:[
  [{head:'Divisor in bits'},{a:div,norm:'bin',w:6,slips:{'111':S('x<sup>1</sup> is missing, so its bit is 0. Four bits: 1101.','poly-gap'),'1011':S('The powers were read from the right. The leftmost bit is x<sup>3</sup>.','poly-order')},why:'x<sup>3</sup>, x<sup>2</sup> and 1 are there, x<sup>1</sup> is not: 1101.'}],
  [{head:'Zeros appended to the dataword'},{a:'3',norm:'num',w:4,slips:{'4':S('That is the number of bits in the divisor. Append one fewer.','divisor-length')},why:'The degree of the divisor is 3.'}],
  [{head:'Remainder'},{a:c.remainder,norm:'bin',w:6,slips:{[bmod(data,div)]:S('The zeros were not appended before the division.','no-zeros')},why:'Divide '+data+'000 by '+div+' with XOR.'}],
  [{head:'Codeword sent'},{a:c.codeword,norm:'bin',w:12,slips:{[data+'000']:S('The remainder replaces the three zeros.','zeros-left')},why:'The dataword followed by the remainder.'}]]},
  ['x<sup>3</sup> + x<sup>2</sup> + 1 is 1101, of degree 3, so 3 zeros are appended.','Divide '+data+'000 by 1101: remainder '+c.remainder+'.','Send '+c.codeword+'.']);
 const bad=NCE.flip({word:c.codeword,pos:4,from:'left'}).word,k1=NCE.crcCheck({word:c.codeword,div}),k2=NCE.crcCheck({word:bad,div});same([k1.syndrome,k2.syndrome],[bmod(c.codeword,div),bmod(bad,div)]);same([k1.accept,k2.accept],[true,false]);
 w('ch3b','crc-receiver',6,'<p><b>b. [6 marks]</b> The receiver uses the same divisor 1101. Complete the check for the two received codewords. Case 1: <b>'+c.codeword+'</b>. Case 2: <b>'+bad+'</b>.</p>',{head:['','Case 1','Case 2'],order:'row',chain:false,rows:[
  [{head:'Remainder'},{a:k1.syndrome,norm:'bin',w:6,slips:{[bmod(data,div)]:S('Divide the whole received codeword, remainder bits included.','dataword-only')},why:'A codeword with no error divides exactly.'},{a:k2.syndrome,norm:'bin',w:6,slips:{'000':S('One bit changed, so the division is not exact.','syndrome-zero')},why:'Divide '+bad+' by 1101.'}],
  [{head:'Accepted or discarded?'},{a:'Accepted',sel:['Accepted','Discarded'],why:'Remainder 000.'},{a:'Discarded',sel:['Accepted','Discarded'],why:'The remainder is not zero.'}]]},
  ['Case 1: '+c.codeword+' / 1101 leaves '+k1.syndrome+'. Accept and keep '+data+'.','Case 2: '+bad+' / 1101 leaves '+k2.syndrome+'. Not zero, so discard.']);
 const R=['1011','0110','1100'],P=NCE.parity2d({rows:R}),rp=R.map(r=>[...r].filter(b=>b==='1').length%2).join(''),cp=[0,1,2,3,4].map(i=>R.map(r=>r+([...r].filter(b=>b==='1').length%2)).reduce((t,r)=>t^+r[i],0)).join('');
 same(P.rowParity,rp);same(P.columnParity+P.corner,cp);
 w('ch3b','parity-2d',4,'<p><b>c. [4 marks]</b> Use the two-dimensional even-parity check on the data '+R.join(' ')+' (one row each). Find the parity bits.</p>',{order:'row',rows:[
  [{head:'Parity bit of each row, top to bottom'},{a:rp,norm:'bin',w:5,slips:{[[...rp].map(b=>b==='1'?'0':'1').join('')]:S('That is odd parity. Even parity makes the number of 1s even.','odd-parity')},why:'Count the 1s in each row.'}],
  [{head:'Last row: parity of each column, then the corner bit'},{a:cp,norm:'bin',w:7,slips:{[cp.slice(0,4)]:S('The corner bit is missing. It checks the column of row parity bits.','no-corner')},why:'Count the 1s down each column, the row parity column included.'}]]},
  ['Rows: '+R.map((r,i)=>r+' has '+[...r].filter(b=>b==='1').length+' ones, parity '+rp[i]).join('; ')+'.','Columns, with the row parity column last: '+cp+'.','The block sent: '+P.block.join(' ')+'.'])}

/* Question 4 [16 marks]: ALOHA vulnerable time and CSMA/CD */
{const tfr=2000/500000*1e3,tp=1.5;same(tfr,4);const vp=NTC.vulnerable({kind:'pure',tfr}),vs=NTC.vulnerable({kind:'slotted',tfr}),vc=NTC.vulnerable({kind:'csma',tp});same([vp,vs,vc],[2*tfr,tfr,tp]);
 w('ch3c','danger-time',6,'<p><b>Question 4 [16 marks]</b></p><p><b>a. [6 marks]</b> Stations, with a maximum propagation time of 1.5 ms, send frames of 2,000 bits at 500 kbps. Find the vulnerable time (in ms) in each network.</p>',{head:['Network','Vulnerable time (ms)'],order:'row',chain:false,rows:[
  [{head:'Frame transmission time T<sub>fr</sub>'},{a:String(tfr),norm:'num',w:5,slips:{'0.004':S('That is in seconds. The table asks for ms.','unit'),'0.25':S('That is rate / size, the wrong way round.','inverted')},why:'2,000 / 500,000 s = 4 ms.'}],
  [{head:'Pure ALOHA'},{a:String(vp),norm:'num',w:5,slips:{[tfr]:S('That is slotted ALOHA. In pure ALOHA a frame can be hit by one that starts up to T<sub>fr</sub> before it.','pure-one'),[2*tp]:S('ALOHA does not depend on the propagation time.','tp-aloha')},why:'2 × T<sub>fr</sub> = 8 ms.'}],
  [{head:'Slotted ALOHA'},{a:String(vs),norm:'num',w:5,slips:{[2*tfr]:S('Slots stop a frame from starting halfway through another, so the time is halved.','slotted-two')},why:'T<sub>fr</sub> = 4 ms.'}],
  [{head:'CSMA'},{a:String(vc),norm:'num',w:5,slips:{[tfr]:S('In CSMA a collision can only happen before the first bit has reached everyone.','csma-tfr'),[2*tp]:S('That is the round trip, used for the least frame in CSMA/CD.','round-trip')},why:'The propagation time T<sub>p</sub> = 1.5 ms.'}]]},
  ['T<sub>fr</sub> = 2,000 / 500,000 = 4 ms.','Pure ALOHA: 2 × 4 = 8 ms. Slotted ALOHA: 4 ms.','CSMA: T<sub>p</sub> = 1.5 ms.'])}
{const d=3000,v=2e8,rate=10e6,tp=d/v*1e6,mf=NTC.minFrame({rate,d,v}),b=10;same([tp,mf.bits],[15,2*tp*rate/1e6]);const T=NTC.two({tp,tfr:mf.tfr,a:0,b});same([T.collide,T.atB,T.atA,T.aSees],[b<tp,tp,b+tp,b+tp<mf.tfr]);
 w('ch3c','cd-work',10,'<p><b>b. [10 marks]</b> A bus CSMA/CD network runs at 10 Mbps and has only two stations, A and B, 3 km apart. The propagation speed is 2 × 10<sup>8</sup> m/s. A starts sending at t = 0. B senses the line and starts sending at t = '+b+' μs. Both send frames of the least size.</p>',{order:'row',rows:[
  [{head:'Propagation time between A and B (μs)'},{a:String(tp),norm:'num',w:5,slips:{'0.000015':S('That is in seconds. The table asks for μs.','unit'),'30':S('That is the round trip.','round-trip')},why:'3,000 m / (2 × 10<sup>8</sup> m/s) = 15 μs.'}],
  [{head:'Least frame size (bits)'},{a:String(mf.bits),norm:'num',w:5,slips:{'150':S('The frame must last the round trip, 2 × T<sub>p</sub>.','one-way'),'37.5':S('That is in bytes. The table asks for bits.','bytes')},why:'2 × 15 μs × 10 Mbps = 300 bits.'}],
  [{head:'Time A’s first bit reaches B (μs)'},{a:String(T.atB),norm:'num',w:5,why:'0 + 15.'}],
  [{head:'Does B hear A before it starts?'},{a:'No',sel:['Yes','No'],slips:{'Yes':S('B starts at 10 μs, and A’s signal reaches it only at 15 μs.','hears-early')},why:'At 10 μs the line still looks idle to B.'}],
  [{head:'Time B detects the collision (μs)'},{a:String(T.atB),norm:'num',w:5,slips:{[b]:S('B starts at 10 μs but hears A only when A’s first bit arrives.','start-time')},why:'When A’s first bit arrives: 15 μs.'}],
  [{head:'Time A detects the collision (μs)'},{a:String(T.atA),norm:'num',w:5,slips:{[T.atB]:S('That is when B hears A. A hears B’s first bit 15 μs after B started.','other-station'),'30':S('That is 2 × T<sub>p</sub>, the worst case. B started at 10 μs, so A hears it at 25 μs.','worst-case')},why:b+' + 15 = '+T.atA+' μs.'}],
  [{head:'Is A still sending when it detects it?'},{a:'Yes',sel:['Yes','No'],slips:{'No':S('A’s frame lasts 300 bits / 10 Mbps = 30 μs, until t = 30 μs.','frame-ended')},why:T.atA+' μs is before A ends at 30 μs, so A knows its frame was lost.'}]]},
  ['T<sub>p</sub> = 3,000 / (2 × 10<sup>8</sup>) = 15 μs. Least frame: 2 × 15 μs × 10 Mbps = 300 bits, which lasts 30 μs.','A’s first bit reaches B at 15 μs. B started at 10 μs, before that, so there is a collision.','B detects it at 15 μs. B’s first bit reaches A at 10 + 15 = 25 μs, while A is still sending (until 30 μs).'])}

/* Question 5 [16 marks]: additive cipher, and the MAC figure */
{const text='switch',k=15,R=NSC.additive({text,k}),A='abcdefghijklmnopqrstuvwxyz',v=[...text].map(c=>A.indexOf(c)),c=v.map(x=>(x+k)%26);same(R.out,c.map(x=>A[x].toUpperCase()).join(''));same(R.rows.map(r=>r.v),v);
 const rows=v.map((x,i)=>{const C=A[c[i]].toUpperCase(),se={},sc={};if(x+k>25)se[x+k]=S('That is more than 25. Take it mod 26.','no-mod');se[(x-k+26)%26]=S('That subtracts the key. Encryption adds it.','decrypt');delete se[c[i]];
  sc[A[(c[i]+1)%26].toUpperCase()]=S('One letter too far. Letters count from a = 0.','count-from-1');
  return [text[i],{a:String(x),norm:'num',w:4,slips:{[x+1]:S('Letters count from a = 0, not 1.','count-from-1')},why:text[i]+' is letter '+x+' counting from a = 0.'},{a:String(c[i]),norm:'num',w:4,slips:se,why:'('+x+' + 15) mod 26 = '+c[i]+'.'},{a:C,w:3,slips:sc,why:c[i]+' is '+C+'.'}]});
 w('ch13','additive',8,'<p><b>Question 5 [16 marks]</b></p><p><b>a. [8 marks]</b> Encrypt the message that Alice sends to Bob with the additive cipher and the key 15. The plaintext is: <b>switch</b>. Letters count from a = 0 to z = 25. Show the numeric value, the encryption and the ciphertext.</p>',{head:['Plaintext','Numeric value','Encryption (value + 15) mod 26','Ciphertext'],order:'row',chain:false,rows},
  ['Values: '+v.join(', ')+'.','Add 15 and take mod 26: '+c.join(', ')+'.','Ciphertext: '+R.out+'.'])}
{w('ch13','mac',8,'<p><b>b. [8 marks]</b> Alice sends Bob a message M with its MAC. Fill the blanks of the figure, step by step.</p>',{order:'row',chain:false,rows:[
  [{head:'1. Alice puts M and ___ into the hash function.'},{a:'the key she shares with Bob',sel:['the key she shares with Bob','her private key','Bob’s public key'],slips:{'her private key':S('That would make a signature. A MAC uses a secret key shared by both.','mac-private'),'Bob’s public key':S('A public key is known to all, so anyone could make the MAC.','mac-public')},why:'A MAC is a keyed hash with a symmetric key.'}],
  [{head:'2. The output of the hash function is called ___.'},{a:'the MAC',sel:['the MAC','the ciphertext','the signature'],why:'The keyed digest is the MAC.'}],
  [{head:'3. Alice sends to Bob ___.'},{a:'M and the MAC',sel:['M and the MAC','the MAC only','M, the MAC and the key'],slips:{'M, the MAC and the key':S('The key is never sent. Whoever sees it could forge MACs.','send-key'),'the MAC only':S('Bob needs M to make his own MAC.','mac-only')},why:'The message goes in the clear with its MAC.'}],
  [{head:'4. Bob puts M and the shared key into the same hash function, then ___ the result with the MAC he got.'},{a:'compares',sel:['compares','decrypts','adds'],slips:{'decrypts':S('A hash cannot be decrypted. Bob makes a new MAC and compares.','decrypt-hash')},why:'Same message and same key give the same MAC.'}],
  [{head:'5. If they are the same, Bob accepts. Two services this gives'},{a:'integrity and message authentication',sel:['integrity and message authentication','confidentiality and integrity','nonrepudiation and integrity'],slips:{'confidentiality and integrity':S('M travels in the clear, so it is not hidden.','mac-secret'),'nonrepudiation and integrity':S('Bob has the key too, so he could have made the MAC himself.','mac-nonrep')},why:'Unchanged message, and only a key holder made it.'}],
  [{head:'6. Can Eve, who sees the traffic, read M?'},{a:'Yes',sel:['Yes','No'],slips:{'No':S('The MAC goes with M, it does not hide it. M travels in the clear.','mac-secret')},why:'A MAC gives no confidentiality.'}]]},
  ['Alice: MAC = h(M, K), with the key K she shares with Bob. She sends M and the MAC.','Bob: computes h(M, K) again and compares it with the MAC he got.','Equal: the message is unchanged (integrity) and came from someone who holds K (message authentication). No confidentiality, no nonrepudiation.'])}
M.end();
