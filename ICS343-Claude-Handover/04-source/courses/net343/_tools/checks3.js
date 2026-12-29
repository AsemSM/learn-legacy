/* Round 3 quick checks of net343. Run from 04-source: node courses/net343/_tools/checks3.js
   Writes each check into <ch>/content.js before the slide named in `before` (or over the check with the same id). Edit here, not there.
   Every key is recomputed below by a second way and run through the real answer checker: the key passes, every named slip is refused. */
'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert');
const ROOT=path.join(__dirname,'..','..','..'),NPE=new Function(fs.readFileSync(path.join(ROOT,'systems/net-practice/engine.js'),'utf8')+'\nreturn NPE')();
const C=[],eq=(a,b)=>assert.deepStrictEqual(a,b);
/* a blank: key, norm, slips {value:[why,tag]}, more fields */
const B=(a,norm,slips,x)=>{const b=Object.assign({a:String(a),norm:norm||'text'},x||{}),S={};Object.entries(slips||{}).forEach(([k,v])=>S[k]={why:v[0],tag:v[1]});if(slips)b.slips=S;return b};
const N=(a,slips,x)=>B(a,'num',slips,x),SEL=(a,sel,slips)=>B(a,'text',slips,{sel}),H=t=>({head:t});
const R=(...rows)=>({rows:rows.map(r=>[H(r[0]),...r.slice(1)])}),T=(head,...rows)=>Object.assign({head},R(...rows));
function ck(ch,before,id,s,t,h,q,a,why,hint,free){C.push({ch,before,o:{id,s,t:'Check · '+t,h,q:'<p>'+q+'</p>',kind:'np-grid',a:Object.assign(free?{chain:false}:{},a),why,hint,src:'Generated'}})}
const sort=(L,opts)=>R(...L.map(([t,a])=>[t,SEL(a,opts)]));
const ip=s=>s.split('.').reduce((t,b)=>t*256+ +b,0),up=n=>{let k=1;while(k<n)k*=2;return k};
const xor=(a,b)=>[...a].map((c,i)=>c===b[i]?'0':'1').join('');
const rem=(w,d)=>{w=[...w];for(let i=0;i+d.length<=w.length;i++)if(w[i]==='1')for(let j=0;j<d.length;j++)w[i+j]=w[i+j]===d[j]?'0':'1';return w.slice(-(d.length-1)).join('')};
const mod2=(w,d)=>{let r=parseInt(w,2);const D=parseInt(d,2),n=d.length;while(r&&r.toString(2).length>=n)r^=D<<(r.toString(2).length-n);return r.toString(2).padStart(n-1,'0')};
const pw=(b,e,m)=>{let r=1;while(e--)r=r*b%m;return r};

/* ---------- ch7 ---------- */
eq([141-141%16,141-141%16+15,(141).toString(2)],[128,143,'10001101']);
ck('ch7','mask','step-block',3,'One address, its block','Find the block yourself','A computer has the address 193.70.5.141/28. Only the last byte is split. Work it out on paper.',
 R(['Addresses in the block',N(16,{28:['That is the prefix length. The suffix has 32 − 28 = 4 bits.','prefix-as-size'],14:['That leaves out the first and the last address. Count all of them.','usable-count']})],
  ['Last byte in binary',B('10001101','bin')],
  ['Last byte of the first address',N(128,{141:['That is the address you were given, not the start of its block.','given-as-first'],129:['The first address has all suffix bits 0.','first-host']})],
  ['Last byte of the last address',N(143,{144:['That is the first address of the next block.','one-too-far'],142:['The last address has all suffix bits 1.','last-host']})]),
 '4 suffix bits give 16 addresses. 141 is 1000 1101: the first four bits belong to the prefix. Suffix 0000 gives 128, suffix 1111 gives 143.','How many bits are left for the suffix?');
eq(4*(40+10+5)+3*20,280);
ck('ch7','','check-delay',2,'Delays','Add the delays yourself','A packet crosses 3 routers. On every link, transmission takes 40 µs and propagation 10 µs. Every router and the destination take 5 µs to process it, and it waits 20 µs in each router.',
 R(['Links on the path',N(4,{3:['That counts routers. Three routers stand between four links.','links-as-routers']})],
  ['Total delay in µs',N(280,{300:['That queues the packet four times. Only the 3 routers have a queue.','queue-at-destination'],225:['That uses three links instead of four.','links-as-routers'],275:['The destination processes the packet too.','no-last-processing'],220:['The waiting in the routers is missing.','no-queuing'],75:['That is one link and one router. Add up the whole path.','one-hop-only']})]),
 '4 × (40 + 10 + 5) + 3 × 20 = 220 + 60 = 280 µs. Three delays count links, queuing counts routers.','Draw the path first. How many links does it have?');
ck('ch7','inside-router','tell-delays',2,'Transmission or propagation','Which delay changes?','One packet, one link. Each line changes something. Which delay changes with it?',
 sort([['The packet is twice as long','transmission'],['The cable is twice as long','propagation'],['The link sends ten times as many bits per second','transmission'],['In the new cable signals travel faster','propagation'],['A longer packet on a shorter cable','both'],['The sender has a faster processor','neither']],['transmission','propagation','both','neither']),
 'Transmission is length ÷ rate. Propagation is distance ÷ speed. A change counts only if it touches one of these four numbers.','Write the two formulas. Which of the four numbers changes?',true);
eq([up(35),Math.ceil(80/64)*64],[64,128]);
ck('ch7','equal-subnets','step-place',4,'Size and start','Place one block yourself','A department needs 35 addresses. In the block 60.4.9.0/24 everything before .80 is taken.',
 R(['Size of its block',N(64,{35:['A block is a power of 2. Round up.','not-power-of-two'],32:['32 is too small for 35.','rounded-down'],40:['40 is not a power of 2.','not-power-of-two']})],
  ['Prefix length',B('/26','text',{'/27':['A /27 has 32 addresses, too few.','prefix-off-by-one'],'/25':['A /25 has 128 addresses, twice the need.','prefix-off-by-one']})],
  ['Last byte of the lowest possible start',N(128,{80:['80 is not a multiple of 64, so no block of 64 starts there.','misaligned'],64:['.64 to .79 are taken.','overlap'],96:['96 is a multiple of 32, not of 64.','misaligned']})]),
 '35 rounds up to 64 = 2⁶, so the prefix is 32 − 6 = 26. The start must be a multiple of 64: after 80 the next one is 128.','Which numbers may a block of that size start at?');
eq([ip('40.12.11.0')+256-ip('40.12.8.0'),ip('40.12.8.0')%1024],[1024,0]);
ck('ch7','merge-or-not','step-merge',4,'Aggregation','Write one line for four blocks','A router reaches these blocks by the same neighbor: 40.12.8.0/24, 40.12.9.0/24, 40.12.10.0/24 and 40.12.11.0/24.',
 R(['Addresses in all four',N(1024,{256:['That is one of them.','one-block-only']})],
  ['Prefix length of the single line',B('/22','text',{'/20':['Four blocks need 2 bits, not 4.','merge-count'],'/26':['The merged block is larger, so its prefix is shorter.','prefix-wrong-way'],'/23':['A /23 holds only two of them.','prefix-off-by-one']})],
  ['First address',B('40.12.8.0','ip')]),
 '4 × 256 = 1024 = 2¹⁰, so the prefix is 22. It may start at 40.12.8.0 because 8 is a multiple of 4.','How many suffix bits does the whole group need?');

/* ---------- ch8 ---------- */
eq([Math.min(9,3+5),Math.min(8,2+7),3+12,Math.min(15,2+9)],[8,8,15,11]);
ck('ch8','dv-rounds','step-dv',2,'One update','Two messages arrive at B','B reaches Z at cost 9, through C. Its link to A costs 3, its link to D costs 2. What does B record after each message?',
 T(['Message','Cost to Z','Next hop'],
  ['A says: I reach Z at 5',N(8,{5:['That is A’s cost. B must first cross the link to A.','forgot-link'],9:['8 is cheaper than 9.','kept-larger']}),B('A','text',{C:['The cheaper way goes through A now.','next-hop-stale']})],
  ['Then D says: I reach Z at 7',N(8,{9:['Through D it costs 2 + 7 = 9, more than 8.','took-larger'],7:['That is D’s cost, without the link.','forgot-link']}),B('A','text',{D:['D’s way costs 9 and is not taken.','next-hop-wrong']})]),
 'Through A: 3 + 5 = 8, better than 9. Through D: 2 + 7 = 9, not better than 8, so nothing changes.','Add the link before you compare.');
ck('ch8','count-to-infinity','step-accept',3,'Worse news','The same neighbor has worse news','B reaches Z at cost 8, through A. The link to A costs 3, the link to D costs 2. What does B record after each message?',
 T(['Message','Cost to Z','Next hop'],
  ['A says: I now reach Z at 12',N(15,{8:['The route goes through A itself, so A’s new cost replaces the old one.','kept-dead-route'],12:['Add the link to A.','forgot-link']}),B('A')],
  ['Then D says: I reach Z at 9',N(11,{9:['Add the link to D.','forgot-link'],15:['2 + 9 = 11 is cheaper than 15.','kept-larger']}),B('D','text',{A:['The cheaper way goes through D now.','next-hop-stale']})]),
 'News from the next hop must be believed, good or bad: 3 + 12 = 15. Then D offers 2 + 9 = 11, which is better.','Who is B’s next hop when the first message arrives?');
ck('ch8','predecessors','step-dijkstra',4,'One step of Dijkstra','Do the next step','Only A is in the tree. The row says: B 4 A, C 9 A, D 6 A, E ∞. The other links are B – C 3, B – D 5 and D – E 2. Choose the next router, then write the new cells, like “4 A”.',
 R(['Joins next',B('B','text',{D:['D costs 6. The smallest cost joins.','not-smallest'],E:['E has no cost yet.','not-smallest']})],
  ['New cell of C',B('7 B','text',{'9 A':['Through B it costs 4 + 3 = 7.','no-relax'],'3 B':['Add the cost of B itself.','forgot-cost-so-far']})],
  ['New cell of D',B('6 A','text',{'9 B':['4 + 5 = 9 is worse than 6. The cell keeps the smaller cost.','took-larger'],'5 B':['Add the cost of B itself.','forgot-cost-so-far']})],
  ['New cell of E',B('∞','text',{'8 D':['D has not joined yet, so its links are not tried.','found-not-joined']})]),
 'B has the smallest cost. Its links offer C 4 + 3 = 7, better than 9, and D 4 + 5 = 9, worse than 6. E is reached only from D, which is still outside.','Which router is cheapest outside the tree? Only its links are tried.');
ck('ch8','check-dv-ls','tell-dv-ls',4,'Distance vector or link state','Who is speaking?','Each line fits one of the two algorithms. Which one?',
 sort([['“I can reach N at cost 6.”','distance vector'],['“I am K. My links go to L and M. Pass this on.”','link state'],['Every router ends with the same map','link state'],['A router knows the cost, but not the route behind its neighbor','distance vector'],['Old news can travel in a circle','distance vector'],['Each router works out the whole tree itself','link state']],['distance vector','link state']),
 'Distance vector tells the neighbors a conclusion about everyone. Link state tells everyone the facts about the neighbors.','Is it a conclusion or a fact? Does it go to neighbors or to everyone?',true);
ck('ch8','check-bgp','tell-protocols',7,'RIP, OSPF or BGP','Which protocol does this?','Each line fits one protocol.',
 sort([['A cost of 16 means: not reachable','RIP'],['A router floods its own links through its area','OSPF'],['A route that names my own AS is refused','BGP'],['The whole table goes to the neighbors every 30 seconds','RIP'],['A longer way may win, because the administrator prefers it','BGP'],['Each router runs Dijkstra on a shared map','OSPF']],['RIP','OSPF','BGP']),
 'RIP sends distances in hops to its neighbors. OSPF floods its own links inside the AS. BGP sends whole AS paths between ASs, and policy comes before length.','What is sent: a distance, the own links, or a path with names?',true);

/* ---------- ch3a ---------- */
eq([...'FEDE'].map(c=>c==='D'?c:'E'+c).join(''),'EFEEDEE');
ck('ch3a','','check-bytes',2,'Byte stuffing','Stuff these bytes yourself','The data is F E D E. E is the escape byte and F the flag. Write what stands between the two flags.',
 R(['Between the flags',B('E F E E D E E','text',{'E F E D E':['An E in the data needs an E in front of it as well.','escape-not-stuffed'],'F E D E':['Nothing is marked yet.','nothing-stuffed'],'E F E E E D E E':['The D needs no mark.','stuffed-plain']},{w:18})],
  ['Bytes between the flags',N(7,{9:['The flags are not between the flags.','flags-counted'],4:['That is the data alone.','nothing-stuffed']})]),
 'Each F and each E of the data gets an E in front: E F, E E, D, E E. That is 4 + 3 = 7 bytes.','Which bytes of the data could the receiver misread?');

/* ---------- ch3b ---------- */
eq(xor('1101','1011'),'0110');
ck('ch3b','crc-why','step-xor',4,'One round','Erase the first 1','The word is 1101000 and the divisor is 1011. Put 1011 under the first 1 and XOR.',
 R(['The first four bits become',B('0110','bin',{'0010':['XOR works column by column. In the second column 1 and 0 differ, so 1 is left.','xor-as-minus'],'1111':['Equal bits give 0.','xor-as-or']})],
  ['Now 1011 goes under place number (from the left)',N(2,{5:['It goes under the first 1 that is left, not behind the last four places.','copy-under-next-bit'],3:['Place 2 is already a 1.','skipped-one']})]),
 '1101 XOR 1011 = 0110. The first 1 is erased, and the first 1 is now in place 2.','Compare column by column: equal gives 0, different gives 1.');
ck('ch3b','crc-sender','step-pad',4,'Make room','How much room does the remainder need?','The dataword is 11010110 and the divisor is 10011.',
 R(['Zeros to append',N(4,{5:['That is the length of the divisor. The remainder is one bit shorter.','pad-divisor-length'],8:['That is the length of the data.','pad-data-length']})],
  ['Bits in the codeword',N(12,{13:['Data plus remainder: 8 + 4.','pad-divisor-length'],8:['The remainder is sent too.','no-redundancy']})]),
 'A divisor of 5 bits leaves at most 4, so 4 zeros are appended. The codeword has 8 + 4 = 12 bits.','How long can the leftover be when the divisor has 5 bits?');
const r1=rem('1011000','1101');eq(r1,mod2('1011000','1101'));const cw1='1011'+r1;eq(mod2(cw1,'1101'),'000');
ck('ch3b','crc-receiver','step-remainder',4,'The sender','Divide on your own','The dataword is 1011 and the divisor is 1101. Nothing is given away this time.',
 R(['Remainder, 3 bits',B(r1,'bin')],['Codeword that is sent',B(cw1,'bin',{'1011000':['The remainder takes the place of the zeros.','crc-keeps-zeros']})]),
 'Divide 1011000 by 1101. The remainder is '+r1+', and it replaces the three zeros: '+cw1+'.','Write three zeros behind the data. Then put 1101 under the first 1, XOR, and repeat.');
const bad1=xor(cw1,'0000100'),bad2=xor(cw1,'0011010');eq(mod2(bad2,'1101'),'000');assert.notStrictEqual(mod2(bad1,'1101'),'000');eq(rem(bad1,'1101'),mod2(bad1,'1101'));
ck('ch3b','cyclic-table','step-verdict',4,'The receiver','Does the receiver notice?','The divisor is 1101 and '+cw1+' was sent. Two damaged copies arrive. Divide each, then decide.',
 T(['Arrives','Remainder','The receiver'],
  [bad1,B(rem(bad1,'1101'),'bin'),SEL('discards it',['accepts it','discards it'])],
  [bad2,B('000','bin'),SEL('accepts it',['accepts it','discards it'],{'discards it':['It is damaged, but the receiver sees only the remainder, and that is 000.','assumes-all-caught']})]),
 'The first leaves '+rem(bad1,'1101')+' and is discarded. In the second the flipped bits are 0011010, a copy of the divisor, so the remainder is 000 and the damage is not seen.','The receiver knows only the word and the divisor. What does it look at?');
ck('ch3b','poly-division','step-poly',4,'Bits and powers','Translate both ways','Read bits as powers of x, and powers as bits.',
 R(['Powers of x in 100101 (like 4, 1, 0)',B('5, 2, 0','set',{'6, 3, 1':['The last bit is x⁰, so count from 0.','power-from-one'],'0, 3, 5':['Count the powers from the right end.','power-from-left']})],
  ['Bits of x⁶ + x³ + x',B('1001010','bin',{'1001001':['The last term is x, which is x¹, not 1.','x-as-one'],'100101':['x⁶ needs 7 bits, and x⁰ is 0 here.','lost-last-zero']})]),
 '100101 has 1s at places 5, 2 and 0. x⁶ + x³ + x has 1s at places 6, 3 and 1, and a 0 at place 0: 1001010.','The bit at the right end stands for x⁰ = 1.',true);
const r2=rem('110101000','1001');eq(r2,mod2('110101000','1001'));
ck('ch3b','','check-remainder',4,'CRC, the whole job','From data to codeword, alone','The dataword is 110101 and the divisor is x³ + 1.',
 R(['Divisor in bits',B('1001','bin',{'101':['x³ needs 4 bits.','missing-powers'],'11':['The missing powers are 0 bits: x³ + 0 + 0 + 1.','missing-powers']})],
  ['Remainder, 3 bits',B(r2,'bin')],
  ['Codeword',B('110101'+r2,'bin',{'110101000':['The remainder takes the place of the zeros.','crc-keeps-zeros']})]),
 'x³ + 1 is 1001, so 3 zeros are appended. 110101000 divided by 1001 leaves '+r2+', and 110101'+r2+' is sent.','Write the divisor with a 0 for every missing power.');
const ws=['8F21','B6C3','4D10'],raw=ws.reduce((t,w)=>t+parseInt(w,16),0),fold=(raw&65535)+(raw>>16),HX=n=>n.toString(16).toUpperCase();assert.ok(raw>65535&&fold<65536);
eq(HX(ws.reduce((t,w)=>t+parseInt(w,16),65535-fold)%65535),'0');
ck('ch3b','checksum-receiver','step-sum',6,'The sum','Add, wrap, flip','The three words 8F21, B6C3 and 4D10 are sent. Work in hexadecimal.',
 R(['Plain sum, 5 digits',B(HX(raw),'hex')],
  ['After the carry is added back',B(HX(fold),'hex',{[HX(raw&65535)]:['The carry is missing. Add the extra digit on the left to the rest.','checksum-forget-carry']})],
  ['Checksum',B(HX(65535-fold).padStart(4,'0'),'hex',{[HX(fold)]:['That is the sum. The checksum flips every bit.','checksum-no-complement']})]),
 '8F21 + B6C3 + 4D10 = '+HX(raw)+'. The extra digit goes back: '+HX(fold)+'. Flip every bit: '+HX(65535-fold).padStart(4,'0')+'.','What happens to a digit that does not fit into 16 bits?');
const det=d=>d-1,cor=d=>Math.floor((d-1)/2);eq([3,4,7].map(d=>[det(d),cor(d)]),[[2,1],[3,1],[6,3]]);
ck('ch3b','parity-places','tell-detect-correct',7,'Detect or correct','What does the distance guarantee?','One code can be used in two ways. Fill in what is guaranteed for each smallest distance.',
 T(['Smallest distance','Wrong bits it always detects','Wrong bits it always corrects'],
  ['3',N(2,{3:['Three wrong bits can turn one codeword into another.','detect-dmin']}),N(1,{2:['Two wrong bits can land closer to another codeword.','correct-as-detect']})],
  ['4',N(3,{4:['Four wrong bits can reach another codeword.','detect-dmin']}),N(1,{2:['Two wrong bits can stand exactly in the middle.','correct-as-detect'],3:['That many are detected, not corrected.','correct-as-detect']})],
  ['7',N(6,{7:['Seven wrong bits can reach another codeword.','detect-dmin']}),N(3,{6:['That many are detected. To correct, the word must stay nearest to its own codeword.','correct-as-detect']})]),
 'To detect, damage must not reach another codeword: one less than the distance. To correct, the word must stay nearest to its own codeword: less than half the distance.','Detect: can it become another codeword? Correct: is its own codeword still the nearest?',true);
eq([11,6].map(n=>[8,4,2,1].filter(p=>n&p).join()),['8,2,1','4,2']);eq([1,2,3,4,5,6].find(r=>2**r>=20+r+1),5);
ck('ch3b','check-hamming','step-groups',7,'Groups','Think in sums of 1, 2, 4 and 8','An 11-bit Hamming codeword has the checks 8, 4, 2 and 1.',
 R(['Bit 11 is wrong. Which checks fail?',B('8, 2, 1','set',{'8, 4, 2, 1':['11 = 8 + 2 + 1. There is no 4 in it.','all-checks'],'8, 3':['Use only 8, 4, 2 and 1.','not-binary-sum']})],
  ['Only the checks 4 and 2 fail. Which bit is wrong?',N(6,{4:['If bit 4 were wrong, check 2 would pass.','one-check-only'],2:['If bit 2 were wrong, check 4 would pass.','one-check-only'],8:['Add the numbers, do not multiply.','multiplied-checks']})],
  ['Parity bits needed for 20 data bits',N(5,{4:['2⁴ = 16 patterns cannot name 24 positions and “no error”.','ham-size-small'],6:['5 are enough: 2⁵ = 32 covers 25 positions and “no error”.','ham-size-large']})]),
 '11 = 8 + 2 + 1. 4 + 2 = 6. With 5 parity bits there are 25 positions, and 2⁵ = 32 is at least 26.','Write the position as a sum of the check numbers.',true);
eq([1^1^1,1^0^1,1^0^1],[1,0,0]);
ck('ch3b','overlap','step-parity',7,'Parity bits','Set three parity bits','Positions 7 to 1 hold d d d r₄ d r₂ r₁. The data bits are 1 at 7, 0 at 6, 1 at 5 and 1 at 3. Parity is even.',
 R(['r₁, for 3, 5 and 7',N(1,{0:['Three 1s are odd, so the parity bit must be 1.','parity-flipped']})],
  ['r₂, for 3, 6 and 7',N(0,{1:['Two 1s are already even.','parity-flipped']})],
  ['r₄, for 5, 6 and 7',N(0,{1:['Two 1s are already even.','parity-flipped']})],
  ['The codeword, position 7 first',B('1010101','bin',{'1011100':['The parity bits belong at positions 4, 2 and 1.','parity-at-end']})]),
 'Positions 3, 5, 7 hold 1, 1, 1: odd, so r₁ = 1. Positions 3, 6, 7 and 5, 6, 7 hold two 1s each, so r₂ = r₄ = 0. The codeword is 1010101.','Count the 1s of each group. The parity bit makes the count even.');

/* ---------- ch3c ---------- */
ck('ch3c','danger-time','step-backoff',1,'Backoff','How long does it wait?','In an ALOHA network T<sub>p</sub> is 2 ms. A station’s frame has just failed for the third time.',
 R(['Largest number it can draw',N(7,{8:['The range starts at 0, so it ends at 2³ − 1.','backoff-range'],3:['The range doubles with each failure: 2³ − 1.','backoff-linear'],6:['The range is 2³ − 1, not 2 × 3.','backoff-linear']})],
  ['It draws 5. Waiting time in ms',N(10,{5:['The number counts steps of T<sub>p</sub>, not milliseconds.','backoff-no-unit'],30:['The failures set the range only. They are not multiplied in.','backoff-times-k']})]),
 'After 3 failures R runs from 0 to 2³ − 1 = 7. R = 5 means 5 × 2 ms = 10 ms.','What does the number of failures change: the range, or the wait itself?');
eq([800/2e8,2*800/2e8,2*800/2e8*100e6].map(x=>+x.toPrecision(6)),[4e-6,8e-6,800]);
ck('ch3c','cd-work','step-minframe',2,'Minimum frame','Find the minimum frame','Two stations at the ends of an 800 m cable use CSMA/CD at 100 Mbps. Signals travel at 2 × 10⁸ m/s.',
 R(['Propagation time in µs',N(4,{8:['That is there and back.','round-trip-early']})],
  ['Latest bad news, in µs',N(8,{4:['The news must also come back.','one-way-only']})],
  ['Smallest frame in bits',N(800,{400:['The sender must still be sending when the news returns, so use the round trip.','one-way-only'],80:['100 Mbps is 100 bits in each µs.','unit-slip']})]),
 '800 ÷ (2 × 10⁸) = 4 µs one way, 8 µs there and back. In 8 µs a 100 Mbps station sends 800 bits.','How long must A keep sending to hear about the worst collision?');
eq([1,-1,1,-1].map(c=>-1+c),[0,-2,0,-2]);
ck('ch3c','cdma-read','step-chips',4,'On the channel','Add two signals','Station 1 has the code [+1 +1 +1 +1] and sends the bit 0. Station 2 has [+1 −1 +1 −1] and sends the bit 1. What is on the channel in each chip?',
 {head:['','Chip 1','Chip 2','Chip 3','Chip 4'],rows:[[H('Channel'),N(0,{2:['A 0 bit turns the code around, so station 1 sends −1 here.','cdma-sign']}),N(-2,{0:['Station 1 sends −1 and station 2 sends −1.','cdma-sign']}),N(0,{2:['A 0 bit turns the code around.','cdma-sign']}),N(-2,{0:['Both send −1 here.','cdma-sign']})]]},
 'Bit 0 means −1 times the code: −1 −1 −1 −1. Bit 1 sends the code itself: +1 −1 +1 −1. Added: 0 −2 0 −2.','Write each station’s four numbers first, then add the columns.');
ck('ch3c','reservation','tell-cd-ca',2,'CSMA/CD or CSMA/CA','Detect or avoid?','Each line fits CSMA/CD, CSMA/CA or both.',
 sort([['It listens before it sends','both'],['It compares what it hears with what it sends','CSMA/CD'],['It stops early and sends a jam','CSMA/CD'],['It waits a random number of slots although the channel is quiet','CSMA/CA'],['Only an ACK tells it that the frame arrived','CSMA/CA'],['After a failure the range of the random wait grows','both']],['CSMA/CD','CSMA/CA','both']),
 'Both listen first and back off. On a cable the sender can hear a collision and stop. In the air it cannot, so it spends time before sending and needs an ACK after.','Before, during or after sending: where does the work happen?',true);

/* ---------- ch4 ---------- */
const rev=h=>parseInt(h,16).toString(2).padStart(8,'0').split('').reverse().join('');eq([parseInt('B7',16)&1,parseInt('4A',16)&1,rev('B7'),rev('4A')],[1,0,'11101101','01010010']);
ck('ch4','read-hex','step-address',3,'Two first bytes','Read the first byte of an address','Two addresses begin with the bytes B7 and 4A. Give the kind, and the eight bits in the order they travel on the cable.',
 T(['First byte','Kind','On the cable'],
  ['B7',SEL('multicast',['unicast','multicast'],{unicast:['The last bit of B7 = 1011 0111 is 1.','type-from-first-digit']}),B('11101101','bin',{'10110111':['That is how it is written. On the cable the last bit of a byte goes first.','wire-order']})],
  ['4A',SEL('unicast',['unicast','multicast'],{multicast:['The last bit of 4A = 0100 1010 is 0.','type-from-first-digit']}),B('01010010','bin',{'01001010':['On the cable the last bit of a byte goes first.','wire-order'],'10100100':['Turn the whole byte around, not its two digits.','nibbles-swapped']})]),
 'B7 = 1011 0111 ends in 1: multicast. 4A = 0100 1010 ends in 0: unicast. Each byte is sent last bit first, so the kind is the first bit on the cable.','Write the byte in binary and look at its last bit.',true);
eq([46-20,46+18,700+18],[26,64,718]);
ck('ch4','','check-frame',2,'Frame length','How long is the frame?','Two packets are put into Ethernet frames. Count from the destination address to the CRC.',
 T(['Packet','Padding in bytes','Frame in bytes'],
  ['20 bytes',N(26,{0:['The data field must have at least 46 bytes.','no-padding'],44:['Pad the data field to 46. The other 18 bytes are header and CRC.','pad-to-64']}),N(64,{38:['The frame is too short without padding.','no-padding'],46:['That is the data field alone. Add 18.','frame-overhead'],72:['Preamble and SFD do not count.','preamble-counted']})],
  ['700 bytes',N(0),N(718,{700:['Addresses, type and CRC add 18 bytes.','frame-overhead'],726:['Preamble and SFD do not count.','preamble-counted'],714:['The CRC is missing.','frame-overhead']})]),
 'Header and CRC take 6 + 6 + 2 + 4 = 18 bytes. 20 bytes are padded to 46, which gives 64. 700 bytes need no padding: 718.','What is the smallest data field?',true);

/* ---------- ch6 ---------- */
(()=>{const P={A:1,B:2,C:3,D:4},T={};eq(['BD','DB','AD','CA'].map(f=>{T[f[0]]=P[f[0]];return T[f[1]]?String(P[f[1]]):[1,2,3,4].filter(x=>x!==P[f[0]]).join()}),['1,3,4','2','4','1'])})();
ck('ch6','odd-cases','step-switch',2,'A new table','Run the switch yourself','A, B, C and D are on ports 1, 2, 3 and 4. The table is empty. These frames come one after another. Out of which ports does each leave? Use commas.',
 R(['B to D',B('1, 3, 4','set',{'4':['The switch does not know D yet.','unknown-not-flooded'],'1, 2, 3, 4':['A frame never goes back out of the port it came in.','flood-includes-ingress']})],
  ['D to B',B('2','set',{'1, 2, 3':['B was learned from the first frame.','not-learned']})],
  ['A to D',B('4','set',{'2, 3, 4':['D was learned when it sent the second frame.','not-learned']})],
  ['C to A',B('1','set',{'1, 2, 4':['A was learned from the third frame.','not-learned']})]),
 'B to D is flooded, and B is learned. D answers, so D is learned and the frame goes only to 2. A to D goes to 4, and A is learned. C to A goes to 1.','After each frame, write down whose port the switch now knows.');
ck('ch6','tree-fails','step-tree',3,'Spanning tree','Build the tree yourself','The IDs are S1 40, S2 8, S3 15, S4 22. The cables are S1-S2, S1-S3, S2-S3, S2-S4 and S3-S4. Each cable is one hop.',
 R(['Root',B('S2','text',{S1:['The smallest ID wins, not the smallest name.','root-by-name']})],
  ['Cables in the tree',N(3,{4:['Four switches are joined by one cable less.','tree-count'],5:['Then the loops are still there.','tree-count']})],
  ['Blocked cables, like S8-S9',B('S1-S3, S3-S4','set',{'S2-S3, S3-S4':['S2-S3 is the shortest way from S3 to the root.','blocked-tree-cable']},{w:16})]),
 'S2 has the smallest ID. S1, S3 and S4 each reach it by their own cable, so S1-S3 and S3-S4 are left over.','Who has the smallest ID? Then keep one shortest way to it for each switch.');
const YN=['yes','no'];
ck('ch6','check-domains','tell-domains',4,'Collision or broadcast domain','Which device divides what?','Does the device put its ports into separate domains? All links are half duplex.',
 T(['Device','Separate collision domains?','Separate broadcast domains?'],...[['Hub','no','no'],['Switch','yes','no'],['Router','yes','yes']].map(([t,a,b])=>[t,SEL(a,YN),SEL(b,YN)]),
  ['Switch with 5 stations: how many?',N(5,{1:['Each port of a switch is a collision domain.','hub-switch-mixup']}),N(1,{5:['A broadcast leaves by every port of a switch.','broadcast-per-port']})]),
 'A hub repeats everything. A switch keeps signals apart but passes broadcasts on. A router ends both.','Ask two questions: does the signal get through, and does a broadcast get through?',true);

/* ---------- ch2 ---------- */
eq([2*2*Math.log2(32),2*Math.log2(16)],[20,8]);
const LM=['Nyquist','Shannon','both, the smaller'];
ck('ch2','check-capacity','tell-limits',3,'Nyquist or Shannon','Which limit answers it?','Choose the formula for each question, then answer the last one.',
 R(['A noiseless 4 kHz line with 8 levels: what is its bit rate?',SEL('Nyquist',LM)],['A 3 kHz line with an SNR of 31: what is its highest bit rate?',SEL('Shannon',LM)],['A 2 MHz line, SNR 15, and the sender uses 32 levels: what is the highest reliable bit rate?',SEL('both, the smaller',LM)],
  ['The last answer in Mbps',N(8,{20:['That is Nyquist alone. The noise allows only 2 × log₂(16) = 8.','ignored-noise']})]),
 'Levels without noise: Nyquist. Noise without levels: Shannon. Both given: compute both. Nyquist 2 × 2 × 5 = 20, Shannon 2 × 4 = 8, so 8 Mbps.','What does the question give you: levels, noise, or both?',true);
(()=>{let l=-1,o=[];for(const b of '0110'){if(b==='1')l=-l;o.push(l)}eq(o,[-1,1,-1,-1])})();
const PM=['+','−'];
ck('ch2','rz-manchester','step-nrzi',4,'NRZ-I','Draw four bits','The line was low (−) just before bit 1. Give the level of each bit in NRZ-I.',
 {head:['Bit','0','1','1','0'],rows:[[H('Level'),SEL('−',PM,{'+':['A 0 changes nothing.','nrzi-change-on-0']}),SEL('+',PM,{'−':['A 1 changes the level.','nrzi-no-change']}),SEL('−',PM,{'+':['Every 1 changes the level, also the second one.','nrzi-no-change']}),SEL('−',PM,{'+':['A 0 changes nothing.','nrzi-change-on-0']})]]},
 'In NRZ-I a 1 changes the level and a 0 keeps it: −, +, −, −.','Ask only one thing at each bit: is it a 1?');
ck('ch2','signal-elements','tell-manchester',4,'The two Manchesters','Is there a change at the start?','Both codes change in the middle of every bit. Is there also a change at the start of this bit? Manchester: 0 goes high to low, 1 goes low to high.',
 T(['This bit','Manchester','Differential Manchester'],
  ['1 after a 1',SEL('yes',YN,{no:['The first 1 ended high, and the next 1 must begin low.','manchester-start']}),SEL('no',YN,{yes:['Here a 1 means: no change at the start.','dm-swap']})],
  ['0 after a 1',SEL('no',YN,{yes:['The 1 ended high, and a 0 begins high.','manchester-start']}),SEL('yes',YN,{no:['Here a 0 means: change at the start.','dm-swap']})],
  ['0 after a 0',SEL('yes',YN,{no:['The first 0 ended low, and the next 0 must begin high.','manchester-start']}),SEL('yes',YN,{no:['Here a 0 means: change at the start.','dm-swap']})]),
 'In Manchester the middle change carries the bit, and the start only gets the line ready for it. In Differential Manchester the start carries the bit: a change means 0.','Where does the line stand at the end of the bit before?',true);
eq([3*2,60000/2,6*30000],[6,30000,180000]);
ck('ch2','framing-bits','step-tdm',7,'TDM numbers','Work from the unit to the link','Three inputs send 60 kbps each. A frame takes 2 bits from every input.',
 R(['Bits in a frame',N(6,{3:['Each input gives 2 bits.','unit-ignored']})],
  ['Frames per second',N(30000,{60000:['Each frame carries 2 bits of an input, so half as many frames are enough.','unit-ignored'],10000:['The rate follows from one input, not from all three.','divided-by-inputs']},{w:9})],
  ['Link rate in kbps',N(180,{60:['All three inputs must fit.','one-input-only'],90:['30,000 frames of 6 bits each.','unit-ignored']})]),
 'A frame has 3 × 2 = 6 bits. One input needs 60,000 ÷ 2 = 30,000 frames per second. 30,000 × 6 = 180 kbps.','How often must a frame leave so that one input does not fall behind?');
ck('ch2','fhss','tell-multiplex',7,'Multiplexing or multiple access','One device, or many stations?','Choose the name for each case.',
 sort([['One multiplexer puts 12 voice channels side by side in the bands of a cable','FDM'],['Every phone in a radio cell sends on its own band, and no device joins them','FDMA'],['One multiplexer takes a byte from each of 24 lines in turn','TDM'],['Ground stations take turns: each sends in its own slot','TDMA']],['FDM','TDM','FDMA','TDMA']),
 'One device that joins signals before the link is multiplexing. Stations that share a channel by a rule of access have the A: FDMA, TDMA. The F and the T say whether they share the band or the time.','Who keeps the signals apart: one box, or the stations themselves?',true);

/* ---------- ch13 ---------- */
(()=>{let k=5,o='';for(const c of 'map'){const p=c.charCodeAt(0)-97;o+=String.fromCharCode(65+(p+k)%26);k=p}eq(o,'RMP')})();
ck('ch13','','check-autokey',2,'Autokey cipher','Encrypt it yourself','Alice uses the autokey cipher with first subkey 5 to encrypt “map” (m = 12, a = 0, p = 15).',
 {head:['Plaintext','m','a','p'],rows:[[H('Subkey'),N(5),N(12,{5:['Only the first letter uses the agreed subkey. Then the plaintext itself is the key.','autokey-as-additive'],17:['The next subkey is the plaintext letter, not the ciphertext.','autokey-uses-cipher']}),N(0,{5:['The subkey is the letter before: a = 0.','autokey-as-additive']})],
  [H('Ciphertext'),B('R'),B('M','text',{F:['That is the additive cipher with key 5.','autokey-as-additive']}),B('P','text',{U:['That is the additive cipher with key 5.','autokey-as-additive']})]]},
 'The subkeys are 5, then the plaintext letters 12 and 0. 12 + 5 = 17 is R, 0 + 12 = 12 is M, 15 + 0 = 15 is P.','Which number is the key for the second letter?');
eq([3*11,2*10,7*3%20],[33,20,1]);
ck('ch13','rsa-encrypt','step-keys',4,'Bob’s keys','Make the keys','Bob chooses the primes 3 and 11, and e = 7.',
 R(['n',N(33)],['φ(n)',N(20,{32:['φ(n) is (p − 1)(q − 1).','phi-n-minus-1'],33:['That is n.','phi-as-n']})],['d',N(3,{19:['That works with n. Use φ(n) = 20.','rsa-d-mod-n']})]),
 'n = 3 × 11 = 33 and φ(n) = 2 × 10 = 20. 7 × 3 = 21 is one more than 20, so d = 3.','Which multiple of 7 is one more than a multiple of φ(n)?');
eq([pw(4,7,33),pw(16,3,33),7*19%33],[16,4,1]);
ck('ch13','rsa-why','step-rsa',4,'Send and read','Encrypt, then decrypt','Bob’s keys are n = 33, e = 7 and d = 3. Alice sends the number 4.',
 R(['What she sends',N(16,{16384:['Take the remainder by 33.','forgot-mod'],28:['That is 4 × 7. Raise 4 to the power 7.','power-as-product'],31:['That uses d. Alice has only e and n.','wrong-key']})],
  ['The power Bob raises it to',N(3,{7:['7 is public. Bob uses the key only he has.','wrong-key']})],
  ['What Bob gets',N(4)]),
 '4⁷ = 16384 leaves 16 when divided by 33. Bob computes 16³ = 4096, which leaves 4.','Take the remainder after each multiplication, so the numbers stay small.');
eq(pw(4,3,33),31);
const KY=['Alice’s private key','Alice’s public key','Bob’s private key','Bob’s public key'];
ck('ch13','','check-which-key',4,'Which key?','Who uses which key?','Alice and Bob each have a private and a public key. All messages here must stay secret.',
 R(['Alice writes to Bob. She encrypts with',SEL(KY[3],KY,{[KY[0]]:['Then everyone could open it with her public key.','sign-vs-encrypt'],[KY[1]]:['Only Alice could open that.','own-public-key']})],
  ['Bob reads it with',SEL(KY[2],KY)],
  ['Bob answers Alice. He encrypts with',SEL(KY[1],KY,{[KY[2]]:['Then everyone could open it with his public key.','sign-vs-encrypt'],[KY[3]]:['Only Bob could open that.','own-public-key']})],
  ['To read Bob’s answer, Eve would need',SEL(KY[0],KY)]),
 'The receiver’s public key locks, and only the receiver’s private key opens. The sender’s own keys play no part in keeping a message secret.','Who must be the only one able to open it?');
eq([pw(2,4,11),pw(2,7,11),pw(7,4,11),pw(5,7,11)],[5,7,3,3]);
ck('ch13','certificate','step-dh',6,'Diffie-Hellman','Agree on a key','p = 11 and g = 2 are public. Alice’s secret is 4. Bob has sent her the number 7.',
 R(['The number Alice sends',N(5,{8:['That is 2 × 4. Raise 2 to the power 4.','power-as-product'],16:['Take the remainder by 11.','forgot-mod']})],
  ['The shared key',N(3,{35:['The key is not the product of the two numbers sent.','dh-product'],2:['Raise the number from Bob to Alice’s secret: 7⁴, then the remainder by 11.','dh-product'],28:['Raise 7 to the power 4.','power-as-product']})]),
 '2⁴ = 16 leaves 5. The key is 7⁴ = 2401, which leaves 3. Bob gets the same from 5 and his own secret.','Alice raises what she receives to her own secret.');
ck('ch13','check-court','tell-proofs',5,'Hash, MAC or signature','What proves it?','Choose the cheapest tool that does the job.',
 sort([['A file is on any server, and its digest is on a page you trust','hash'],['Two banks share a key and want to know that an order is unchanged and came from the other','MAC'],['A judge must be convinced that the buyer ordered','signature'],['Millions of users must check who published a program','signature'],['Each packet between two routers that share a key must be checked fast','MAC']],['hash','MAC','signature']),
 'A hash shows a change if the digest itself is safe. A MAC convinces the one who shares the key. A signature convinces anyone, because only one person could have made it.','Who must be convinced, and what do they already share?',true);

/* ---------- checks on the keys, then the files ---------- */
let n=0,slips=0;
C.forEach(({o})=>{const bl=NPE.blanks(o.a);assert.ok(bl.length,o.id);
 bl.forEach(({b})=>{NPE.keys(b).forEach(k=>assert.ok(NPE.right(b,k),o.id+' key '+k));n++;
  Object.keys(b.slips||{}).forEach(k=>{slips++;assert.ok(!NPE.right(b,k),o.id+': the slip '+k+' is accepted');if(b.sel)assert.ok(b.sel.includes(k),o.id+' slip not an option '+k)});
  if(b.sel)assert.ok(b.sel.includes(b.a),o.id+' '+b.a)});
 const t=JSON.stringify(o);assert.ok(!/\u2014/.test(t),'em dash '+o.id);assert.ok(!/undefined|NaN/.test(t),o.id)});
const by={};C.forEach(c=>(by[c.ch]=by[c.ch]||[]).push(c));const out=[];
for(const ch of Object.keys(by)){const p=path.join(ROOT,'courses/net343',ch,'content.js'),src=fs.readFileSync(p,'utf8'),crlf=src.includes('\r\n');let s=src.replace(/\r\n/g,'\n');
 const at=id=>s.indexOf("\n{id:'"+id+"'");
 for(const {before,o} of by[ch]){const body="\n{id:'"+o.id+"',"+JSON.stringify(Object.assign({},o,{id:undefined})).slice(1)+',\n';
  const i=at(o.id);
  if(i>=0){const j=s.slice(i+1).search(/\n(?=\{id:'|\/\* =|\);)/);assert.ok(j>0,ch+':'+o.id);s=s.slice(0,i)+body+s.slice(i+1+j)}
  else{assert.ok(before,ch+':'+o.id+' is not there to replace');const k=at(before);assert.ok(k>=0,ch+':'+before+' not found');s=s.slice(0,k)+body+s.slice(k)}}
 new Function(s);out.push([p,crlf?s.replace(/\n/g,'\r\n'):s])}
out.forEach(([p,s])=>fs.writeFileSync(p,s));
console.log(C.length+' checks, '+n+' blanks, '+slips+' slips; '+Object.keys(by).map(c=>c+' '+by[c].length).join(', '));
