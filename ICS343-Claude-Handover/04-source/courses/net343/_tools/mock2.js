/* Mock final 2: the questions (run through mocks.js). Part 1: 28 four-option questions and 2 true or false. Part 2: four written questions, 70 marks. */
'use strict';
const M=require('./mocks.js'),{NAE,NRE,NCE,NLE,NSE,NSC,NSS,NSW,NTC,same,near,q,tf,w,tbl,S,ipn,ips,first,last,floyd,comma}=M;
M.start('mock-final-2','Mock final 2',23);

/* ===== Part 1, Chapter 13 (7) ===== */
{const k=NSC.rsaKeys({p:7,q:11,e:13});let d=1;while(13*d%60!==1)d++;same(k.d,d);same(k.phi,60);
q('ch13','rsa-find-d','RSA uses p = 7, q = 11 and e = 13. What is the private exponent d?',String(d),
 [['6','13 × 6 = 78 is 1 modulo n = 77. d must work modulo φ(n) = 60.'],['13','That is e. d is the number that undoes it modulo φ(n).'],['47','13 × 47 = 611, which is 11 modulo 60, not 1.']],
 'φ(n) = 6 × 10 = 60. 13 × 37 = 481 = 8 × 60 + 1, so d = 37.')}
{const R=NSC.autokey({text:'hi',k:3}),A='abcdefghijklmnopqrstuvwxyz';same(R.out,A[(7+3)%26].toUpperCase()+A[(8+7)%26].toUpperCase());
q('ch13','autokey','Encrypt the word “hi” with the autokey cipher. The first subkey is 3, and letters count from a = 0 to z = 25. What is the ciphertext?',R.out,
 [['KL','The key 3 was used twice. From the second letter on, the key is the plaintext letter before: h = 7.'],['KS','The ciphertext letter K = 10 was used as the key. Autokey uses the plaintext letter.'],['LQ','The letters were counted from a = 1.']],
 'h = 7, 7 + 3 = 10 = K. i = 8, and its key is h = 7: 15 = P.')}
same(NSC.keysNeeded({n:20}).symmetric,20*19/2);
q('ch13','key-count','Twenty people each need a private line to every other person, with symmetric keys. How many keys are needed?','190',
 [['20','That is one key per person, as with public keys.'],['380','Each pair was counted twice. Two people share one key.'],['400','That is 20 × 20. Nobody needs a key with himself.']],
 'n(n − 1) / 2 = 20 × 19 / 2 = 190.');
q('ch13','ecb-cbc','A message has two plaintext blocks that are exactly the same. In which mode do they give two equal ciphertext blocks?','ECB',
 [['CBC','CBC XORs each block with the ciphertext before it, so equal blocks come out different.'],['Both ECB and CBC','Only ECB encrypts every block alone with the same key.'],['Neither mode','ECB does: same block, same key, same result.']],
 'ECB encrypts each block on its own. That leaks the pattern of equal blocks. CBC chains the blocks to hide it.');
q('ch13','attacks','Eve catches Alice’s order “pay 100” on its way to the bank and changes it to “pay 900”. Which attack is this?','Modification',
 [['Masquerading','Eve does not pretend to be Alice with a message of her own. She changes Alice’s real one.'],['Replaying','Nothing is sent a second time.'],['Traffic analysis','That only watches the traffic. Eve changed it.']],
 'Changing a message on its way attacks its integrity. It is called modification.');
q('ch13','certificate','What does a certification authority sign in a certificate?','The binding of a person’s name to that person’s public key',
 [['The person’s private key','A private key is never given to anyone, the CA included.'],['Every message the person will send','The person signs messages himself, with his private key.'],['A secret key shared by the person and the CA','A certificate is public and holds no secret.']],
 'The certificate says “this public key belongs to Bob”, signed by the CA. Whoever trusts the CA can trust the key.');
tf('ch13','one-time-pad','A one-time pad cannot be broken when its key is random, as long as the message, and used only once.',true,
 'With such a key, every plaintext of that length is equally likely, so the ciphertext tells Eve nothing.',
 'It is perfect secrecy. The trouble is only to share a key as long as all the messages.');

/* ===== Chapter 8 (5) ===== */
q('ch8','lsdb','In link-state routing, what does the link-state packet of router C carry?','C’s name and its links to its neighbors, with their costs',
 [['C’s whole routing table','That is closer to distance vector, which shares its conclusions.'],['C’s distances to every router','That is a distance vector.'],['The least-cost tree of C','Each router builds the tree itself from the LSDB.']],
 'An LSP holds facts about one router: its neighbors and the cost of each link, with a sequence number. It is flooded to all routers.');
{const p1=10+10,p2=2+3+4;same(p1>p2,true);
q('ch8','ospf-cost','Path 1 has two links of cost 10 each. Path 2 has three links of costs 2, 3 and 4. Which path does RIP choose, and which does OSPF choose?','RIP: path 1; OSPF: path 2',
 [['RIP: path 2; OSPF: path 1','RIP counts hops: 2 is fewer than 3. OSPF adds costs: 9 is less than 20.'],['Both choose path 1','OSPF adds the link costs. Path 2 costs only 9.'],['Both choose path 2','RIP does not look at link costs, only the number of hops.']],
 'RIP: path 1 has 2 hops, path 2 has 3. OSPF: path 1 costs 20, path 2 costs 9.')}
q('ch8','pv-update','A BGP router in AS3 receives a path to a network that reads AS5, AS3, AS1. What does it do?','It drops the path, because its own AS is already on it',
 [['It keeps the path if it is the shortest','First comes the loop test. A path that lists AS3 would lead back to AS3.'],['It adds AS3 again and passes the path on','That would build a loop.'],['It keeps the path but gives it a high cost','BGP has no link costs. It drops the path.']],
 'Path vector stops loops by reading the path: a router that finds its own AS on it refuses it.');
q('ch8','count-to-infinity','After a link breaks, two routers keep telling each other a route to the lost network. Each time the cost goes up a little. What is this problem called?','Count to infinity',
 [['Split horizon','Split horizon is a fix for this problem.'],['Poison reverse','Poison reverse is also a fix.'],['Flooding','Flooding is how link-state routers share their LSPs.']],
 'Each router believes the other still has a way. The cost climbs step by step until it reaches infinity.');
tf('ch8','rip-timers','A RIP router sends its distance vector only when one of its links changes.',false,
 'RIP sends its whole vector to its neighbors every 30 seconds, change or no change.',
 'The periodic timer sends an update every 30 seconds, even when nothing changed.');

/* ===== Chapter 3, multiple access (4) ===== */
{const a=NTC.aloha({bits:500,rate:100000,fps:200});near(a.S,Math.exp(-2));same(Math.round(a.ok),Math.round(200*Math.exp(-2)));
q('ch3c','load','A pure ALOHA channel runs at 100 kbps and carries 500-bit frames. All the stations together send 200 frames each second. About how many frames get through each second?',String(Math.round(a.ok)),
 [['74','That uses the slotted ALOHA formula G e<sup>−G</sup>. Pure ALOHA uses G e<sup>−2G</sup>.'],['200','Some frames collide. Only the fraction S gets through.'],['100','The share that survives is S = 0.135, not one half.']],
 'T<sub>fr</sub> = 500 / 100,000 = 5 ms, so 200 frame times per second and G = 1. S = e<sup>−2</sup> = 0.135. 0.135 × 200 ≈ 27.')}
{const m=NTC.minFrame({rate:20e6,tp:20});near(m.bits,2*20*20);
q('ch3c','min-frame','A CSMA/CD network runs at 20 Mbps, and the longest propagation time is 20 μs. What is the least frame size?',comma(Math.round(m.bits))+' bits',
 [['400 bits','That covers one trip. The frame must last the round trip, 2 × T<sub>p</sub>.'],['100 bits','That is the size in bytes: 800 bits = 100 bytes.'],['1,600 bits','The round trip was counted twice.']],
 'The frame must last 2 × 20 μs = 40 μs. 40 μs × 20 Mbps = 800 bits.')}
q('ch3c','token','In token passing, when may a station send its data?','When it holds the token',
 [['When the primary station asks it','That is polling.'],['When the line is idle','That is CSMA, a random-access method.'],['In its own reserved slot of every cycle','That is reservation.']],
 'The token goes round the stations. Only the station that holds it may send, and then it passes it on.');
q('ch3c','reservation','In the reservation method, what must a station do before it sends a data frame?','Set its bit in the reservation frame of that cycle',
 [['Wait for the token','That is token passing.'],['Sense the line for a random time','That is random access.'],['Wait for the primary to ask it','That is polling.']],
 'Each cycle starts with a reservation frame that has one slot per station. Stations that reserved send in that order.');

/* ===== Chapter 3, error detection (3) ===== */
{const H=NCE.hamSize({m:7});let r=1;while(2**r<7+r+1)r++;same(H.r,r);
q('ch3b','ham-size','A Hamming code must protect 7 data bits and correct one error. How many parity bits are needed?',String(r),
 [['3','2<sup>3</sup> = 8 is less than 7 + 3 + 1 = 11. Three bits cannot name every position.'],['7','One parity bit per data bit is far more than needed.'],['11','That is the length of the whole codeword.']],
 'The smallest r with 2<sup>r</sup> ≥ m + r + 1: 2<sup>4</sup> = 16 ≥ 12. So r = 4 and the codeword has 11 bits.')}
q('ch3b','burst-rule','A CRC divisor has 7 bits and its last bit is 1. Which burst errors are always caught?','Every burst of 6 bits or fewer',
 [['Every burst of 7 bits or fewer','A burst of 7 bits can be the divisor itself and pass. The degree is 6.'],['Every burst of 3 bits or fewer','That is too modest. The degree, 6, is the limit.'],['Every burst of any length','A long burst can be a multiple of the divisor.']],
 'A 7-bit divisor has degree 6. A divisor of degree r ending in 1 catches every burst of up to r bits.');
{const D=NCE.distance({x:'10110',y:'11011'});same(D.d,[...'10110'].filter((b,i)=>b!=='11011'[i]).length);
q('ch3b','distance','What is the Hamming distance between 10110 and 11011?',String(D.d),
 [['2','Count again: they differ in positions 2, 3 and 5.'],['4','Only three positions differ.'],['01101','That is the XOR. The distance is the number of 1s in it.']],
 '10110 XOR 11011 = 01101, which has three 1s.')}

/* ===== Chapter 7 (3) ===== */
{const b=NAE.block('205.18.72.110/28');same(b.first,first('205.18.72.110',28));
q('ch7','network-address','A host has the address 205.18.72.110/28. What is the first address of its block?',b.first,
 [['205.18.72.110','That is the host itself. Set the last 4 bits to 0.'],['205.18.72.0','That is a /24 block. A /28 block has 16 addresses.'],['205.18.72.111','That is the last address of the block.']],
 '110 = 0110 1110. Keep the first 4 bits of the last byte: 0110 0000 = 96.')}
{const b=NAE.block('10.0.0.0/19');same(b.mask,ips(2**32-2**13));
q('ch7','mask','What is the mask of a /19 block, in dotted-decimal?',b.mask,
 [['255.255.240.0','That is /20. A /19 mask has 3 ones in the third byte.'],['255.255.255.224','The 19 ones were counted from the right. They start on the left.'],['255.224.0.0','That is /11.']],
 '19 ones: 8 + 8 + 3. The third byte is 1110 0000 = 224.')}
{const r=[10,4,6];same(Math.min(...r),4);
q('ch7','throughput','A path has three links of 10 Mbps, 4 Mbps and 6 Mbps. What is the throughput of the path?','4 Mbps',
 [['20 Mbps','The rates are not added. The data crosses one link after another.'],['6.67 Mbps','The average does not limit anything. The slowest link does.'],['10 Mbps','That is the fastest link.']],
 'The throughput is the rate of the slowest link, the bottleneck: 4 Mbps.')}

/* ===== Chapter 2 (3) ===== */
{const C=NLE.shannon({B:1e6,snr:63});same(C.C,1e6*Math.log2(64));
q('ch2','shannon','A channel has a bandwidth of 1 MHz and an SNR of 63. What is its capacity?','6 Mbps',
 [['63 Mbps','Shannon uses log<sub>2</sub>(1 + SNR), not the SNR itself.'],['2 Mbps','That is Nyquist with two levels. Shannon depends on the noise.'],['5.98 Mbps','log<sub>2</sub>(63) was used. Add 1 first: log<sub>2</sub>(64) = 6.']],
 'C = B log<sub>2</sub>(1 + SNR) = 10<sup>6</sup> × log<sub>2</sub> 64 = 6 Mbps.')}
{const d=NLE.dB(10/0.01);near(d,10*Math.log10(1000));
q('ch2','decibel','The signal power is 10 mW and the noise power is 0.01 mW. What is the SNR in decibels?','30 dB',
 [['1,000 dB','1,000 is the SNR as a ratio. In decibels it is 10 log<sub>10</sub> 1,000.'],['3 dB','The factor 10 in front of the log is missing.'],['60 dB','20 log is for voltages. For powers use 10 log.']],
 'SNR = 10 / 0.01 = 1,000. SNR<sub>dB</sub> = 10 log<sub>10</sub> 1,000 = 30 dB.')}
q('ch2','fdm','Which multiplexing gives each signal its own band of frequencies on the same link, all the time?','FDM',
 [['Synchronous TDM','TDM gives each signal the whole band, for its own time slot.'],['Statistical TDM','That gives time slots to the inputs that have data.'],['WDM','WDM is the same idea for light in a fibre. The question is about frequency bands on a link in general.']],
 'Frequency-division multiplexing shifts each signal to its own band, with guard bands between them.');

/* ===== Chapter 3, data link control (2) ===== */
{const B=NSS.byteStuff({data:'A F B E C'});same(B.out.length,5+['F','E'].length);
q('ch3a','byte-work','The data bytes are A, FLAG, B, ESC, C. How many bytes does the frame carry after byte stuffing, not counting the flags at the ends?',String(B.out.length),
 [['5','The FLAG and the ESC inside the data each need an ESC in front.'],['6','The ESC in the data also needs an ESC in front, or it would be read as an escape.'],['9','Only the special bytes get an extra byte, not every byte.']],
 'A, ESC, FLAG, B, ESC, ESC, C: 7 bytes.')}
q('ch3a','flow-error','What does flow control do?','It stops the sender from sending faster than the receiver can take in',
 [['It finds and resends frames that arrive damaged','That is error control.'],['It marks where each frame begins and ends','That is framing.'],['It picks the route of the frame','The data-link layer works on one link only.']],
 'Flow control keeps the receiver from being flooded. Error control looks after lost and damaged frames.');

/* ===== Chapter 4 (2) ===== */
same(6+6+2+1500+4,1518);
q('ch4','frame-size','What is the largest size of a standard Ethernet frame, without the preamble and the SFD?','1,518 bytes',
 [['1,500 bytes','That is the data field only. Add the header and the CRC: 18 bytes.'],['1,526 bytes','That counts the 8 bytes of preamble and SFD.'],['64 bytes','That is the least frame size.']],
 'Header 14 bytes + data 1,500 + CRC 4 = 1,518 bytes.');
{const s=NLE.signalRate({N:10e6,code:'manchester'}).S;same(s,2*10e6/2);
q('ch4','manchester','Standard Ethernet sends 10 Mbps with Manchester coding. What is the signal rate?','10 Mbaud',
 [['5 Mbaud','That is the average rate of NRZ. Manchester changes level in the middle of each bit.'],['20 Mbaud','The worst case has two signal elements per bit, but the average signal rate c × N with c = 1 is 10 Mbaud.'],['40 Mbaud','There are at most two elements per bit, not four.']],
 'Manchester has a change in the middle of every bit: S = c × N with c = 1, so 10 Mbaud.')}

/* ===== Chapter 6 (1) ===== */
q('ch6','vlan','A company puts the ports of one switch into two VLANs. What changes?','The switch now holds two broadcast domains',
 [['The switch now needs a router to reach its own ports','Hosts of the same VLAN still reach each other through the switch.'],['Every port becomes a broadcast domain of its own','A VLAN can hold many ports.'],['Nothing, VLANs only change the names of ports','A broadcast now stays inside its VLAN.']],
 'A VLAN is a LAN made by software. A broadcast goes only to the ports of its own VLAN.');

/* ===== Part 2, written ===== */
/* Question 2 [18 marks]: distance vectors and BGP */
{const G={edges:'u-v 2, u-w 6, v-w 3, v-x 7, w-x 1, w-y 9, x-y 2',pos:{u:[0,70],v:[110,0],w:[110,140],x:[230,70],y:[340,70]}},I=NRE.dvInit(G),C=NRE.converged(G),f=floyd(G.edges),N=['u','v','w','x','y'];
 const E={};G.edges.split(', ').forEach(e=>{const m=/(\w)-(\w) (\d+)/.exec(e);E[m[1]+m[2]]=E[m[2]+m[1]]=+m[3]});
 N.forEach(n=>{same(I.D.x[n]==null||!isFinite(I.D.x[n])?Infinity:I.D.x[n],n==='x'?0:E['x'+n]===undefined?Infinity:E['x'+n]);same(C.D.u[n],f('u',n))});
 const fin=v=>v!=null&&isFinite(v),ini=N.map(n=>{const v=I.D.x[n];return !fin(v)?{a:'∞',w:3,slips:{'0':S('0 is the cost to x itself. A router with no direct link is at infinity at the start.','zero-inf')},why:'x has no direct link to '+n+' yet.'}:{a:String(v),norm:'num',w:3,why:n==='x'?'x to itself.':'The direct link x-'+n+'.'}});
 const cv=N.map(n=>{const v=C.D.u[n],d=E['u'+n],sl={};if(d!==undefined&&d!==v)sl[d]=S('That is the direct link. A way through other routers is cheaper.','no-relax');if(d===undefined&&n!=='u')sl['∞']=S('That is the first vector. After convergence u reaches every router.','not-converged');
  return {a:String(v),norm:'num',w:3,slips:sl,why:n==='u'?'u to itself.':'Least cost u to '+n+': '+NRE.table(G,'u').find(r=>r.dest===n).path.join('-')+'.'}});
 w('ch8','distance-vector',8,'<p><b>Question 2 [18 marks]</b></p><p><b>a. [8 marks]</b> The routers in the figure run distance-vector routing. Write ∞ where there is no route yet.</p>',{head:['','u','v','w','x','y'],order:'row',chain:false,rows:[[{head:'First vector of x'},...ini],[{head:'Vector of u when the algorithm has converged'},...cv]]},
  ['At the start, x knows only its own links: '+N.map(n=>n+' '+(fin(I.D.x[n])?I.D.x[n]:'∞')).join(', ')+'.','Converged, u holds its least costs: '+N.map(n=>n+' '+C.D.u[n]).join(', ')+'.'],{fig:{sys:'net-route',G,max:420}})}
{const P=NRE.pvStable({edges:'AS1-AS2 1, AS1-AS3 1, AS3-AS4 1'}),adj={AS1:['AS2','AS3'],AS2:['AS1'],AS3:['AS1','AS4'],AS4:['AS3']};
 const bfs=(s,t)=>{const prev={[s]:null},Q=[s];while(Q.length){const x=Q.shift();adj[x].forEach(y=>{if(!(y in prev)){prev[y]=x;Q.push(y)}})}const p=[];for(let x=t;x;x=prev[x])p.unshift(x);return p};
 ['AS2','AS3','AS4'].forEach(t=>same(P.AS1[t],bfs('AS1',t)));
 const inner=NRE.table({edges:'R1-R2 1, R1-R3 1, R2-R3 1'},'R1').find(r=>r.dest==='R2');same(inner.next,'R2');
 const links=[['R1','R4'],['R2','R6'],['R7','R8']],eb=[...new Set(links.flat())].sort().join(', ');same(NRE.ibgp(3),3);
 const pth=t=>P.AS1[t].join(', '),row=(nets,t,next,why)=>[{head:nets},{a:next,w:4,slips:next==='R2'?{R6:S('R6 is in AS3. R1 has no link to it. Its first step is R2, the exit of AS1.','border-next')}:{},why},{a:pth(t),w:12,slips:{[P.AS1[t].slice(1).join(', ')]:S('A BGP path starts with your own AS.','own-as')},why:'The ASs on the way, AS1 first.'}];
 const intro='AS1 has three routers, R1, R2 and R3, each linked to the other two. R1 has the only link to AS2 (to R4), and R2 has the only link to AS3 (to R6). AS2 holds the networks N5 and N6, AS3 holds N7, and AS3’s router R7 links to R8 in AS4, which holds N8 and N9. Every AS runs BGP between its own routers too.';
 w('ch8','ebgp',4,'<p><b>b. [4 marks]</b> '+intro+'</p>',{order:'row',chain:false,rows:[
  [{head:'Routers that run eBGP'},{a:eb,norm:'set',w:22,slips:{'R1, R2':S('A session has two ends: the routers on the other side run eBGP too. Do not forget R7 and R8.','one-side'),'R1, R2, R4, R6':S('R7 and R8 join AS3 and AS4. They run eBGP as well.','missed-link')},why:'Each link between two ASs is an eBGP session, so both of its routers.'}],
  [{head:'Number of iBGP sessions inside AS1'},{a:'3',norm:'num',w:4,slips:{'6':S('Each pair was counted twice.','twice'),'2':S('iBGP joins every pair: R1-R2, R1-R3 and R2-R3.','chain')},why:'3 × 2 / 2 = 3.'}]]},
  ['eBGP runs on both ends of each link between ASs: '+eb+'.','iBGP in AS1 joins every pair: R1-R2, R1-R3, R2-R3.']);
 w('ch8','path-tables',6,'<p><b>c. [6 marks]</b> In the same network, complete the final BGP path table of R1.</p>',{head:['Networks','Next router','Path'],order:'row',chain:false,rows:[
  row('N5, N6','AS2','R4','R1 has the link to AS2 itself.'),
  row('N7','AS3','R2','The way to AS3 leaves AS1 at R2, R1’s neighbor.'),
  row('N8, N9','AS4','R2','The same exit as for AS3, then one more AS.')]},
  ['R1 reaches AS2 directly through R4: path AS1, AS2.','AS3 and AS4 are behind R2: paths AS1, AS3 and AS1, AS3, AS4, next router R2.'])}

/* Question 3 [18 marks]: Hamming, line coding, CDMA */
{const data='1011001',c=NCE.hamEncode({data}),rx=NCE.flip({word:c.codeword,pos:10}).word,H=NCE.hamCheck({word:rx});same(H.position,10);same([...rx].reduce((x,b,i)=>b==='1'?x^(11-i):x,0),10);same(H.corrected,c.codeword);same(H.data,data);
 const par=p=>{let n=0;for(let k=1;k<=11;k++)if(k&p&&rx[11-k]==='1')n++;return n%2};
 const row=p=>{const st=H.steps.find(s=>s.p===p);same(+st.bit,par(p));return [{head:'Check for P'+p+', positions '+st.covers.join(', ')},{a:st.bit,norm:'num',w:3,why:'These positions hold '+st.ones+' ones: '+(st.ones%2?'odd, so the check gives 1.':'even, so the check gives 0.')}]};
 w('ch3b','ham-receiver',6,'<p><b>Question 3 [18 marks]</b></p><p><b>a. [6 marks]</b> In Hamming code, the receiver gets <b>'+rx+'</b>. Position 1 is on the right, the parity bits are at positions 1, 2, 4 and 8, and parity is even. Locate and correct the error. Each check gives 0 when it holds and 1 when it fails.</p>',{order:'row',rows:[row(1),row(2),row(4),row(8),
  [{head:'Position of the wrong bit'},{a:'10',norm:'num',w:4,slips:{'5':S('The checks were read in the wrong order. Read P8 P4 P2 P1.','syndrome-order'),'0':S('Two checks fail, so there is an error.','syndrome-zero'),'2':S('Positions count from the right, and the checks give the position in binary.','position')},why:'P8 P4 P2 P1 = 1010, which is 10.'}],
  [{head:'Corrected codeword'},{a:c.codeword,norm:'bin',w:14,slips:{[NCE.flip({word:rx,pos:10,from:'left'}).word]:S('That counts the position from the left. Position 1 is on the right.','from-left'),[rx]:S('The wrong bit has not been changed.','not-fixed')},why:'Change position 10, counted from the right.'}]]},
  ['Count the ones in each group. The checks for P2 and P8 fail.','Read P8 P4 P2 P1: 1010 = 10. Position 10 from the right is wrong.','Corrected: '+c.codeword+'. Without positions 8, 4, 2 and 1 the data is '+data+'.'])}
{const bits='110010',NL=NLE.encode({code:'nrzl',bits}).levels.filter((_,i)=>i%2===0),MA=NLE.encode({code:'manchester',bits}).levels;same(NL,[...bits].map(b=>b==='1'?-1:1));
 [...bits].forEach((b,i)=>same([MA[2*i],MA[2*i+1]],b==='1'?[-1,1]:[1,-1]));const T=x=>x>0?'+':'−',MD=['high to low','low to high'];
 const cell=i=>{const b=bits[i];return [i+1,b,{a:T(NL[i]),sel:['+','−'],slips:{[T(-NL[i])]:S('In NRZ-L, 0 is the positive level and 1 the negative level.','nrzl-swap')},why:b==='1'?'1 is the negative level.':'0 is the positive level.'},{a:MA[2*i]>0?MD[0]:MD[1],sel:MD,slips:{[MA[2*i]>0?MD[1]:MD[0]]:S('In Manchester, 0 goes high to low in the middle and 1 goes low to high.','manchester-swap')},why:b==='1'?'1: low to high.':'0: high to low.'}]};
 const L=8,bpl=Math.log2(L),baud=9000/bpl;same(NLE.nyquist({B:baud/2,L}).rate,9000);
 w('ch2','draw-code',6,'<p><b>b. [6 marks]</b> Code the bits 1 1 0 0 1 0. For NRZ-L give the level of each bit, + or −. For Manchester give the change in the middle of each bit. The first two bits are done. Then answer the two questions under the table.</p>',{head:['Bit number','Bit','NRZ-L','Manchester'],order:'row',chain:false,rows:[
  ...[...bits].map((b,i)=>i<2?[i+1,b,T(NL[i]),MA[2*i]>0?MD[0]:MD[1]]:cell(i)),
  [{head:'A signal uses 8 levels. Bits carried by each level'},{a:String(bpl),norm:'num',w:4,slips:{'8':S('Each level carries log<sub>2</sub> 8 bits, not 8.','levels-bits'),'4':S('log<sub>2</sub> 8 is 3: 2 × 2 × 2 = 8.','log')},why:'log<sub>2</sub> 8 = 3.'},'',''],
  [{head:'Its bit rate is 9,000 bps. Signal rate (baud)'},{a:String(baud),norm:'num',w:6,slips:{'27000':S('The bit rate is divided by the bits per level, not multiplied.','baud-times'),'9000':S('Each element carries 3 bits, so there are fewer elements than bits.','baud-same')},why:'9,000 / 3 = 3,000 baud.'},'','']]},
  ['NRZ-L: '+NL.map(T).join(' ')+'.','Manchester, middle of each bit: '+[...bits].map((b,i)=>MA[2*i]>0?'high to low':'low to high').join(', ')+'.','8 levels carry 3 bits each, so 9,000 bps needs 3,000 signal elements per second.'])}
{const W=NSW.walsh(4),bits=[0,1,null,1],E=NSW.cdmaEncode({bits,chips:W}),d=bits.map(b=>b==null?0:b?1:-1),ch=[0,1,2,3].map(k=>d.reduce((t,v,i)=>t+v*W[i][k],0));same(E.channel,ch);
 same(W,[[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]]);const D2=NSW.cdmaDecode({channel:ch,chip:W[1]}),D3=NSW.cdmaDecode({channel:ch,chip:W[2]});same([D2.value,D3.value],[ch.reduce((t,v,k)=>t+v*W[1][k],0)/4,ch.reduce((t,v,k)=>t+v*W[2][k],0)/4]);
 const sg=v=>v>0?'+'+v:v<0?'−'+(-v):'0',cc=v=>({a:String(v),norm:'num',w:3,why:'Add the four stations’ chips times their data in this column.'});
 w('ch3c','cdma-send',6,'<p><b>c. [6 marks]</b> Four stations share a channel with CDMA and the Walsh table W<sub>4</sub> built from W<sub>1</sub> = [+1]. Station 1 sends the bit 0, station 2 sends 1, station 3 is silent and station 4 sends 1. A bit 1 is +1, a bit 0 is −1 and silence is 0.</p>',{head:['','Chip 1','Chip 2','Chip 3','Chip 4'],order:'row',chain:false,rows:[
  [{head:'Chips of station 3'},...W[2].map((v,k)=>({a:sg(v),norm:'num',w:3,slips:W[1][k]===v?{}:{[sg(W[1][k])]:S('That is row 2, station 2. Row 3 is W<sub>2</sub> beside −W<sub>2</sub>.','walsh-row')},why:'W<sub>4</sub> has W<sub>2</sub>, W<sub>2</sub> on top and W<sub>2</sub>, −W<sub>2</sub> below. Row 3 is +1 +1 −1 −1.'}))],
  [{head:'Data on the channel'},...ch.map(cc)],
  [{head:'Station 2 decoded: sum of products / 4'},{a:String(D2.value),norm:'num',w:3,slips:{[String(D2.sum)]:S('Divide the sum by the number of chips, 4.','no-divide')},why:'('+ch.map((v,k)=>sg(v)+' × '+sg(W[1][k])).join(' + ')+') / 4.'},'','',''],
  [{head:'So station 3 sent'},{a:'nothing',sel:['1','0','nothing'],slips:{'0':S('A 0 decodes to −1. A result of 0 means silence.','silent-zero')},why:'The sum for station 3 is '+D3.sum+', so the value is 0: silence.'},'','','']]},
  ['Station 1: −1 × [+1 +1 +1 +1]. Station 2: +1 × [+1 −1 +1 −1]. Station 4: +1 × [+1 −1 −1 +1]. Station 3: 0.','Channel: ['+ch.map(sg).join(' ')+'].','Station 2: '+sg(D2.sum)+' / 4 = '+sg(D2.value)+', the bit 1. Station 3: '+sg(D3.sum)+' / 4 = 0, silent.'])}

/* Question 4 [14 marks]: aggregation and an ISP's blocks */
{const L=['172.18.40.0/23','172.18.42.0/24','172.18.43.0/24','172.18.44.0/22'],A=NAE.aggregate(L),sz=L.map(x=>2**(32-+x.split('/')[1])).reduce((a,b)=>a+b,0);same(A.single,'172.18.40.0/21');same(sz,2**11);
 same(first('172.18.47.255',21),'172.18.40.0');same(last('172.18.40.0',21),'172.18.47.255');
 w('ch7','aggregation',6,'<p><b>Question 4 [14 marks]</b></p><p><b>a. [6 marks]</b> An organization has four subnets: '+L.join(', ')+'. Its router should announce them as one block. Fill in the aggregated block.</p>',{order:'row',rows:[
  [{head:'Total number of addresses'},{a:String(sz),norm:'num',w:6,slips:{'1024':S('Count the four blocks: 512 + 256 + 256 + 1,024.','count'),'4':S('That counts the blocks, not the addresses.','blocks')},why:'512 + 256 + 256 + 1,024 = 2,048.'}],
  [{head:'Prefix length'},{a:['/21','21'],w:4,slips:{'/22':S('/22 holds 1,024 addresses, half of what is needed.','block-small'),'/24':S('That is one of the small blocks.','one-block')},why:'2,048 = 2<sup>11</sup>, so 32 − 11 = 21.'}],
  [{head:'First address'},{a:'172.18.40.0',norm:'ip',w:13,why:'The lowest address, and 40 is a multiple of 8.'}],
  [{head:'Last address'},{a:'172.18.47.255',norm:'ip',w:13,slips:{'172.18.44.255':S('The last block is a /22: it runs to 172.18.47.255.','last-small')},why:'40 + 8 − 1 = 47 in the third byte.'}]]},
  ['Sizes: /23 = 512, /24 = 256, /24 = 256, /22 = 1,024. Total 2,048 = 2<sup>11</sup>.','They run without a gap from 172.18.40.0 to 172.18.47.255, and 40 is a multiple of 8.','So one block: 172.18.40.0/21.'])}
{const isp='96.40.0.0/18',G=[{n:16,each:256},{n:64,each:64},{n:128,each:16}];let at=ipn('96.40.0.0');const B=NAE.block(isp);same(B.N,2**14);
 const rows=G.map((g,i)=>{const tot=g.n*g.each,p=32-Math.log2(g.each),f=ips(at),l=ips(at+tot-1);same(NAE.block(f+'/'+p).first,f);same(first(f,32-Math.log2(tot)),f);at+=tot;
  return [{head:'Group '+(i+1)+': '+g.n+' customers, '+g.each+' addresses each'},{a:['/'+p,String(p)],w:4,slips:{['/'+(32-Math.log2(tot))]:S('That is the prefix of the whole group. Each customer gets a block of '+g.each+'.','group-prefix'),['/'+(p+1)]:S('That block holds only '+g.each/2+' addresses.','block-small')},why:g.each+' = 2<sup>'+Math.log2(g.each)+'</sup>, so 32 − '+Math.log2(g.each)+' = '+p+'.'},
   {a:f,norm:'ip',w:13,why:i?'Right after the group before.':'The start of the ISP block.'},{a:l,norm:'ip',w:13,slips:{[ips(at-2)]:S('That is the last host. The block ends one address later.','last-host')},why:g.n+' × '+g.each+' = '+comma(tot)+' addresses.'}]});
 const left=B.N-G.reduce((t,g)=>t+g.n*g.each,0);same(left,16384-10240);
 w('ch7','vlsm-large',8,'<p><b>b. [8 marks]</b> An ISP is granted the block '+isp+'. It gives its addresses to three groups of customers, in this order, from the start of its block.</p>',{head:['Group','Prefix of each customer','First address of the group','Last address of the group'],order:'row',chain:false,rows:[...rows,
  [{head:'Addresses left for the ISP'},{a:String(left),norm:'num',w:6,slips:{'10240':S('That is what was given out. Subtract it from 16,384.','given')},why:'16,384 − 10,240.'},'','']]},
  ['The ISP has 2<sup>14</sup> = 16,384 addresses.',...G.map((g,i)=>'Group '+(i+1)+': '+g.n+' × '+g.each+' = '+comma(g.n*g.each)+' addresses, each customer a /'+(32-Math.log2(g.each))+'.'),'Left: '+comma(left)+'.'])}

/* Question 5 [20 marks]: additive cipher, IPSec and SSL blanks, packet filter */
{const plain='gateway',k=9,A='abcdefghijklmnopqrstuvwxyz',C=NSC.additive({text:plain,k}).out,R=NSC.additive({text:C,k,dec:true});same(R.out,plain);
 const v=[...C.toLowerCase()].map(c=>A.indexOf(c)),p=v.map(x=>(x-k+26)%26);same(p.map(x=>A[x]).join(''),plain);
 const rows=v.map((x,i)=>{const sd={};if(x-k<0)sd[x-k]=S('That is below 0. Add 26: work mod 26.','negative');sd[(x+k)%26]=S('That adds the key. To decrypt, subtract it.','encrypt');
  return [C[i],{a:String(x),norm:'num',w:4,slips:{[x+1]:S('Letters count from A = 0, not 1.','count-from-1')},why:C[i]+' is '+x+'.'},{a:String(p[i]),norm:'num',w:4,slips:sd,why:'('+x+' − 9) mod 26 = '+p[i]+'.'},{a:plain[i],w:3,why:p[i]+' is '+plain[i]+'.'}]});
 w('ch13','additive',8,'<p><b>Question 5 [20 marks]</b></p><p><b>a. [8 marks]</b> Bob received the ciphertext <b>'+C+'</b> from Alice. It was made with the additive cipher and the key 9. Decrypt it: show the numeric value, the decryption and the plaintext. Letters count from a = 0 to z = 25.</p>',{head:['Ciphertext','Numeric value','Decryption (value − 9) mod 26','Plaintext'],order:'row',chain:false,rows},
  ['Values: '+v.join(', ')+'.','Subtract 9 and take mod 26: '+p.join(', ')+'.','Plaintext: '+plain+'.'])}
{const TLS=['Handshake','ChangeCipherSpec','Alert','Record'];
 w('ch13','ipsec-modes',6,'<p><b>b. [6 marks]</b> Fill the blanks about IPSec, SSL and S/MIME.</p>',{order:'row',chain:false,rows:[
  [{head:'In AH transport mode, the AH header is placed between ___'},{a:'the IP header and the transport-layer data',sel:['the IP header and the transport-layer data','a new IP header and the original IP header','the frame header and the IP header'],slips:{'a new IP header and the original IP header':S('That is tunnel mode.','tunnel')},why:'Transport mode keeps the original IP header and protects what follows it.'}],
  [{head:'In tunnel mode, the whole original packet is protected and ___ is put in front'},{a:'a new IP header',sel:['a new IP header','a second AH header','nothing more'],why:'The new header carries the packet between the two tunnel ends.'}],
  [{head:'The SSL protocol that agrees on the cipher suite and makes the keys'},{a:'Handshake',sel:TLS,why:'Handshake.'}],
  [{head:'The SSL protocol that reports an error, as a warning or as fatal'},{a:'Alert',sel:TLS,why:'Alert.'}],
  [{head:'The SSL protocol that carries the messages of the other three, and the application data'},{a:'Record',sel:TLS,slips:{'Handshake':S('Handshake messages themselves travel inside records.','handshake-carries')},why:'Record.'}],
  [{head:'In S/MIME envelopedData, the content is encrypted with ___'},{a:'a random session key',sel:['a random session key','each recipient’s public key','the sender’s private key'],slips:{'each recipient’s public key':S('Public-key encryption of a long message is slow, and would be done once per recipient. Only the session key is.','public-content')},why:'Content once, with a session key.'}],
  [{head:'A recipient reads it by first using ___'},{a:'its own private key',sel:['its own private key','the sender’s public key','the session key of another recipient'],why:'It unlocks its own copy of the session key with its private key, then decrypts the content.'}]]},
  ['AH transport mode: IP header, AH, then the transport data. Tunnel mode: new IP header, AH, then the whole original packet.','SSL: Handshake agrees, ChangeCipherSpec switches on, Alert reports errors, Record carries everything.','envelopedData: content encrypted once with a session key; the session key encrypted with each recipient’s public key.'])}
{const rules=[{iface:1,sip:'*',sport:'*',dip:'*',dport:23},{iface:1,sip:'77.12.0.0/16',sport:'*',dip:'*',dport:'*'},{iface:'*',sip:'*',sport:'*',dip:'194.78.20.8',dport:'*'},{iface:2,sip:'*',sport:'*',dip:'*',dport:80}];
 const pk=[[1,'60.1.2.3',1025,'194.78.20.5',23],[1,'77.12.9.9',3000,'194.78.20.5',80],[1,'60.1.2.3',4000,'194.78.20.5',80],[2,'194.78.20.5',5000,'60.1.2.3',80],[2,'194.78.20.5',5001,'60.1.2.3',25],[1,'60.1.2.3',2000,'194.78.20.8',443]];
 const inb=(a,r)=>{if(r==='*')return true;const [n,b]=String(r).split('/');const m=b==null?32:+b;return Math.floor(ipn(a)/2**(32-m))===Math.floor(ipn(n)/2**(32-m))};
 const mine=p=>{const i=rules.findIndex(r=>(r.iface==='*'||r.iface===p[0])&&inb(p[1],r.sip)&&(r.sport==='*'||r.sport===p[2])&&inb(p[3],r.dip)&&(r.dport==='*'||r.dport===p[4]));return i<0?null:i+1};
 const res=pk.map(p=>{const F=NSC.filter({rules,packet:{iface:p[0],sip:p[1],sport:p[2],dip:p[3],dport:p[4]}});same(F.rule,mine(p));return F});
 same(res.filter(r=>r.blocked).length,4);same(new Set(res.map(r=>r.rule)).size,5);
 const st=x=>x==='*'?'*':x,rt=tbl(['Rule','Interface','Source IP','Source port','Destination IP','Destination port'],rules.map((r,i)=>[i+1,st(r.iface),st(r.sip),st(r.sport),st(r.dip),st(r.dport)]));
 w('ch13','packet-filter',6,'<p><b>c. [6 marks]</b> A packet-filter firewall joins the Internet (interface 1) to a company network (interface 2). Every rule in the table <b>blocks</b> the packets it matches, rules are read from the top, and a packet that matches no rule is allowed. For each packet, say ALLOW or BLOCK, and give the rule that blocks it, or “none”.</p>'+rt,{head:['Packet (interface, source IP:port, destination IP:port)','ALLOW or BLOCK','Rule'],order:'row',chain:false,rows:pk.map((p,i)=>{const F=res[i],why=F.blocked?'Rule '+F.rule+' is the first that matches.':'No rule matches, so it passes.';
  return [p[0]+', '+p[1]+':'+p[2]+' → '+p[3]+':'+p[4],{a:F.blocked?'BLOCK':'ALLOW',sel:['ALLOW','BLOCK'],why},{a:F.blocked?String(F.rule):'none',w:4,why}]})},
  res.map((F,i)=>'Packet '+(i+1)+': '+(F.blocked?'blocked by rule '+F.rule:'allowed')+'.'))}
M.end();
