/* ===================== BOOK QUESTIONS (Ch4) =====================
   Source: Forouzan 6e, Chapter 4 practice set (Q = questions, P = problems).
   Odd-numbered answers come from the solutions file; even-numbered ones were worked here and checked.
   Left out on purpose: Q4-5 (10 Gigabit) and Q4-8 to Q4-17, P4-7 to P4-15 (Bluetooth and 802.11), which the slides don't teach. */
var QB_INFO={title:'Book questions',chapter:'Chapter 4',skipped:'Left out: Q4-5 (10-Gigabit Ethernet) and the Bluetooth and 802.11 wireless questions (Q4-8 to Q4-17, P4-7 to P4-15). Your slides don\'t teach those.'};
var QB=[
{id:'Q4-1',src:'Book (Forouzan 6e), Ch. 4, Q4-1',sec:1,kind:'fill',form:'Converted: match',ansFrom:'sol',
 orig:'Compare the data rates for Standard Ethernet, Fast Ethernet, Gigabit Ethernet, and 10 Gigabit Ethernet.',
 prompt:'<p>Match each Ethernet generation to its data rate.</p>',
 parts:[{label:'Standard Ethernet',sel:['10 Mbps','100 Mbps','1 Gbps','10 Gbps'],a:0},{label:'Fast Ethernet',sel:['10 Mbps','100 Mbps','1 Gbps','10 Gbps'],a:1},{label:'Gigabit Ethernet',sel:['10 Mbps','100 Mbps','1 Gbps','10 Gbps'],a:2},{label:'10 Gigabit Ethernet',sel:['10 Mbps','100 Mbps','1 Gbps','10 Gbps'],a:3}],
 why:'Each generation is <b>ten times</b> the one before it: 10 Mbps, 100 Mbps, 1 Gbps, 10 Gbps. The 48-bit address, the frame format, and the 64-byte minimum and 1518-byte maximum frame length stay the same across all of them.'},

{id:'Q4-2',src:'Book (Forouzan 6e), Ch. 4, Q4-2; see Ch4 slides (261-Ch04-LANs.pdf), slide 12, its figure and table',imp:1,keyWhy:'Slide 12 figure and table',sec:4,kind:'multi',form:'Converted: select all that apply',ansFrom:'ours',
 orig:'What are the common Standard Ethernet implementations?',
 prompt:'<p>Which of these are <b>Standard Ethernet</b> (10 Mbps) implementations? Pick all that apply.</p>',
 o:['10Base5','10Base2','10Base-T','10Base-F','100Base-T4','10Base-FX'],a:[0,1,2,3],
 why:'The four Standard Ethernet implementations are <b>10Base5</b> (thick coax, bus), <b>10Base2</b> (thin coax, bus), <b>10Base-T</b> (UTP, star) and <b>10Base-F</b> (fiber, star). <b>100Base-T4</b> is Fast Ethernet (100 in front). <b>10Base-FX</b> mixes the Standard prefix with the Fast Ethernet fiber name 100Base-FX, and doesn\'t exist.'},

{id:'Q4-3',src:'Book (Forouzan 6e), Ch. 4, Q4-3',sec:5,kind:'mcq',form:'Converted: spot the odd one',ansFrom:'sol',
 orig:'What are the common Fast Ethernet implementations?',
 prompt:'<p>Three of these are the common <b>Fast Ethernet</b> implementations. Which one is <b>not</b>?</p>',
 o:['100Base-TX','100Base-FX','100Base-T4','1000Base-T4'],a:3,
 why:'Fast Ethernet is 100 Mbps: <b>100Base-TX</b>, <b>100Base-FX</b> and <b>100Base-T4</b>. <b>1000Base-T4</b> starts with 1000, so it\'s Gigabit Ethernet (your slide\'s table labels 1000Base-T that way).',
 whyNot:{0:'100Base-TX is Fast Ethernet. It uses two pairs with 4B5B and MLT-3.',1:'100Base-FX is Fast Ethernet over fiber. It uses 4B5B and NRZ-I.',2:'100Base-T4 is Fast Ethernet over four pairs of Cat 3 UTP.'}},

{id:'Q4-4',src:'Book (Forouzan 6e), Ch. 4, Q4-4',sec:5,kind:'fill',form:'Converted: match',ansFrom:'ours',
 orig:'What are the common Gigabit Ethernet implementations?',
 prompt:'<p>The four common <b>Gigabit Ethernet</b> implementations are 1000Base-SX, -LX, -CX and -T4. Match each one to its medium.</p>',
 parts:[{label:'1000Base-SX',sel:['Fiber, short wave','Fiber, long wave','STP copper','UTP, 4 pairs'],a:0},{label:'1000Base-LX',sel:['Fiber, short wave','Fiber, long wave','STP copper','UTP, 4 pairs'],a:1},{label:'1000Base-CX',sel:['Fiber, short wave','Fiber, long wave','STP copper','UTP, 4 pairs'],a:2},{label:'1000Base-T4',sel:['Fiber, short wave','Fiber, long wave','STP copper','UTP, 4 pairs'],a:3}],
 why:'<b>S</b>X is <b>s</b>hort-wave fiber (550 m) and <b>L</b>X is <b>l</b>ong-wave fiber (5000 m). <b>C</b>X is <b>c</b>opper STP (25 m). <b>T</b>4 is <b>t</b>wisted-pair UTP using all 4 pairs (100 m). The letters give it away.'},

{id:'Q4-6',src:'Book (Forouzan 6e), Ch. 4, Q4-6; see Ch4 slides (261-Ch04-LANs.pdf), slide 6, its frame figure',imp:1,keyWhy:'Slide 6 frame figure',sec:2,kind:'written',form:'Original: written',ansFrom:'ours',
 prompt:'<p>How is the <b>preamble</b> field different from the <b>SFD</b> field?</p>',
 model:'<p>The <b>preamble</b> is <b>7 bytes</b> (56 bits) of alternating 1s and 0s. It alerts the receiver that a frame is coming and lets it <b>synchronize its clock</b>.</p><p>The <b>SFD</b> (start frame delimiter) is <b>1 byte</b>, <code>10101011</code>. It marks where the frame actually <b>starts</b>: its last two bits, <code>11</code>, tell the receiver that the destination address comes next.</p><p>Neither one counts in the frame length (64 to 1518 bytes).</p>',
 points:['The preamble is 7 bytes of alternating 1s and 0s','The preamble alerts the receiver and lets it synchronize its clock','The SFD is one byte, 10101011','The SFD marks the start of the frame: its final 11 says the destination address comes next'],
 why:'Both fields come before the real frame and only prepare the receiver. The preamble is the rhythm the receiver locks its clock onto. The SFD is the "go" signal that says the frame starts now.'},

{id:'Q4-7',src:'Book (Forouzan 6e), Ch. 4, Q4-7',sec:3,kind:'written',form:'Original: written',ansFrom:'sol',
 prompt:'<p>What is the difference between <b>unicast</b>, <b>multicast</b> and <b>broadcast</b> addresses?</p>',
 model:'<p>A <b>unicast</b> address identifies <b>one</b> station. A <b>multicast</b> address identifies a <b>group</b> of stations. A <b>broadcast</b> address identifies <b>all</b> stations on the network.</p><p>On the wire you can tell them apart from the first byte: its <b>least significant bit</b> is 0 for unicast and 1 for multicast. Broadcast is the special case of all 1s, <code>FF:FF:FF:FF:FF:FF</code>.</p>',
 points:['A unicast address identifies one station','A multicast address identifies a group of stations','A broadcast address identifies all stations on the network','The LSB of the first byte tells them apart: 0 means unicast and 1 means multicast; broadcast is all 1s (FF:FF:FF:FF:FF:FF)'],
 why:'The three definitions are what the book expects. The rule about the first byte\'s LSB is how your slides test it, so it\'s worth having ready.'},

{id:'P4-1',src:'Book (Forouzan 6e), Ch. 4, P4-1',sec:3,kind:'type',form:'Original: compute',ansFrom:'sol',
 prompt:'<p>What is the hexadecimal equivalent of this Ethernet address?</p><pre class="code">01011010 00010001 01010101 00011000 10101010 00001111</pre>',
 answers:['5A:11:55:18:AA:0F'],norm:'hex',placeholder:'e.g. 4A:30:…',
 hints:[{match:'^A5',msg:'Read each byte left to right, as written. Reversal only happens on the wire.'}],
 why:'Split each byte into two 4-bit groups: <code>0101 1010</code> is <b>5A</b>, <code>0001 0001</code> is <b>11</b>, and so on. Answer: <b>5A:11:55:18:AA:0F</b>.'},

{id:'P4-2',src:'Book (Forouzan 6e), Ch. 4, P4-2; see Ch4 slides (261-Ch04-LANs.pdf), slide 8, its worked example',imp:1,keyWhy:'Slide 8 worked example',sec:3,kind:'type',form:'Original: compute',ansFrom:'ours',
 prompt:'<p>How does the Ethernet address <code>1A:2B:3C:4D:5E:6F</code> appear <b>on the line</b> in binary?</p>',
 answers:['01011000 11010100 00111100 10110010 01111010 11110110'],norm:'bin',placeholder:'48 bits, spaces optional',
 hints:[{match:'^00011010',msg:'That\'s the byte as written. On the line, each byte is sent least significant bit first, so reverse the bits inside each byte.'},{match:'^01101111',msg:'Bytes still go left to right (1A first). Only the bits inside each byte are reversed.'},{match:'^11110110',msg:'Bytes still go left to right (1A first). Reverse the bits inside each byte, not the whole address.'}],
 why:'Bytes are sent left to right, but each byte goes out <b>least significant bit first</b>. So reverse the bits inside every byte: 1A = <code>00011010</code> becomes <code>01011000</code>, 2B = <code>00101011</code> becomes <code>11010100</code>, and so on. Answer: <b>01011000 11010100 00111100 10110010 01111010 11110110</b>.'},

{id:'P4-3',src:'Book (Forouzan 6e), Ch. 4, P4-3; see Ch4 slides (261-Ch04-LANs.pdf), slide 9, its figure',imp:1,keyWhy:'Slide 9 figure',sec:3,kind:'mcq',form:'Converted: multiple choice',ansFrom:'sol',
 orig:'If an Ethernet destination address is 07:01:02:03:04:05, what is the type of the address (unicast, multicast, or broadcast)?',
 prompt:'<p>An Ethernet destination address is <code>07:01:02:03:04:05</code>. What type is it?</p>',
 o:['Unicast, because the most significant bit of 07 is 0','Multicast, because the least significant bit of 07 is 1','Broadcast, because it is a destination address','You can\'t tell without the source address'],a:1,
 why:'Look at the first byte, <code>07</code> = <code>00000111</code>. Its <b>least significant bit is 1</b>, so it\'s <b>multicast</b>. It isn\'t all 1s, so it isn\'t broadcast.',
 whyNot:{0:'The trap: the type is read from the <b>least</b> significant bit of the first byte, not the most significant one.',2:'Broadcast is only the all-1s address, FF:FF:FF:FF:FF:FF.',3:'The type is in the destination address itself. The source is always unicast and doesn\'t help.'}},

{id:'P4-4',src:'Book (Forouzan 6e), Ch. 4, P4-4; see Ch4 slides (261-Ch04-LANs.pdf), slide 15, the same calculation',srcQuote:'the length of the medium is 2500 m',imp:1,keyWhy:'Same calculation as slide 15',sec:5,kind:'type',form:'Original: compute',ansFrom:'ours',
 prompt:'<p>A 10Base5 cable is <b>2500 m</b> long and the signal travels at <b>200,000,000 m/s</b>. How long does a bit take to get from one end of the network to the other, if the equipment adds a <b>10 μs</b> delay? Answer in μs.</p>',
 answers:['22.5'],norm:'num',num:22.5,tol:0.01,unit:'μs',placeholder:'μs',
 hints:[{match:'^12\\.5',msg:'That\'s the propagation part only. Add the 10 μs equipment delay.'},{match:'^25\\b',msg:'That doubles something. This is one way, end to end, not a round trip.'}],
 why:'Propagation: 2500 m ÷ (2 × 10<sup>8</sup> m/s) = <b>12.5 μs</b>. Add the equipment delay: 12.5 + 10 = <b>22.5 μs</b>.'},

{id:'P4-6',src:'Book (Forouzan 6e), Ch. 4, P4-6',sec:6,kind:'fill',form:'Converted: step by step',ansFrom:'ours',
 orig:'In a Standard Ethernet LAN, the average size of a frame is 1000 bytes. If a noise of 2 ms occurs on the LAN, how many frames are destroyed?',
 prompt:'<p>On a Standard Ethernet LAN the average frame is <b>1000 bytes</b>. A burst of noise lasts <b>2 ms</b>. Work it out in steps.</p>',
 parts:[{label:'Time to send one frame (ms)',num:0.8,tol:0.01,ph:'ms'},{label:'How many frame times the noise covers',num:2.5,tol:0.01,ph:'frames'},{label:'At least how many frames are destroyed?',num:3,tol:0,ph:'frames'}],
 why:'Standard Ethernet is 10 Mbps, so one frame takes 8000 bits ÷ 10<sup>7</sup> bps = <b>0.8 ms</b>. The noise covers 2 ÷ 0.8 = <b>2.5</b> frame times. A frame hit even partly is destroyed, so at least <b>3 frames</b> are lost. (If the noise starts late inside a frame, it can touch 4.)'},

{id:'P4-5',src:'Book (Forouzan 6e), Ch. 4, P4-5',sec:8,kind:'fill',form:'Original: compute',ansFrom:'sol',
 prompt:'<p>You design a LAN for <b>100 employees</b>. Find the data rate each use needs, in bps.</p><p><b>a.</b> Each employee retrieves a <b>10 MB</b> file, on average <b>10 times</b> in an <b>8-hour</b> day.<br><b>b.</b> <b>10 employees</b> at a time access the Internet at <b>250 kbps</b> each.<br><b>c.</b> Each employee receives <b>10 e-mails per hour</b>, <b>100 kB</b> each, and <b>half</b> of them may receive at the same time.</p>',
 parts:[{label:'a (bps)',num:2777778,tol:0.01,ph:'bps'},{label:'b (bps)',num:2500000,tol:0.01,ph:'bps'},{label:'c (bps)',num:111111,tol:0.01,ph:'bps'},{label:'Total (Mbps)',num:5.39,tol:0.01,ph:'Mbps'}],
 why:'<b>a.</b> 100 × (10,000,000 × 8 bits) × 10 ÷ (8 × 3600 s) ≈ <b>2,777,778 bps</b>.<br><b>b.</b> 10 × 250,000 = <b>2,500,000 bps</b>.<br><b>c.</b> ½ × 100 × 10 × (100,000 × 8) ÷ 3600 ≈ <b>111,111 bps</b>.<br>Total ≈ <b>5,388,889 bps</b>, about <b>5.39 Mbps</b>.',
 note:'The book says each file is retrieved "in a second" (80 Mbps per download while it lasts). The solutions file ignores that and averages over the 8-hour day, and says itself that the real rate needed is much higher. This key follows the solutions file.',
 flag:'The solutions file writes part a as 277,778 bps and the total as 2.89 Mbps. That\'s an arithmetic slip: 100 × 80,000,000 × 10 ÷ 28,800 = 2,777,778. Its own formula gives the numbers here.'}
];
