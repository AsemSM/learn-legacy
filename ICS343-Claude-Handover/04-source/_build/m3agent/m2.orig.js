/* ===================== MODULE 2 · Error detection and correction ===================== */
S.push(
{s:2,t:'Module 2',h:'Error detection and correction',
 idea:`<p>Module 1 gave you frames. But a frame is just bits on a wire, and noise flips bits. A 0 sent can arrive as a 1, and nobody on the wire notices. If the receiver passes that frame up as if nothing happened, a bank transfer or a file ends up quietly wrong. This module is about how the receiver finds out.</p><p>The whole module rests on one trick: the sender adds a few <b>extra bits</b> computed from the data, and the receiver checks that the data and those bits still agree. Then there are two strategies. Either the receiver just <b>detects</b> the damage and throws the frame away, or it <b>corrects</b> it on the spot.</p><p>You will meet, in order: the kinds of errors, block codes and <b>Hamming distance</b>, simple and 2D <b>parity</b>, <b>CRC</b>, the Internet <b>checksum</b>, and finally error correction with the <b>Hamming code</b>. The key skill is <mark>CRC long division</mark>. It comes back in Module 3 (HDLC and PPP frames carry a CRC) and in Chapter 4, where every Ethernet frame ends with a CRC-32.</p>`,
 key:'Add redundant bits at the sender, check them at the receiver: detect (and discard) or correct.'},

{s:2,t:'Types of errors',h:'One bit, or a burst',
 idea:`<p>There are two kinds of damage. In a <b>single-bit error</b>, exactly one bit of the data unit changes: a 0 becomes 1 or a 1 becomes 0. In a <b>burst error</b>, two or more bits change.</p><p>A burst has a <b>length</b>, and the rule is easy to get wrong: it is measured <mark>from the first corrupted bit to the last corrupted bit</mark>. Bits in between that happened to survive still count. So three flipped bits spread over five positions make a burst of length 5, not 3.</p>`,
 b:`<div id="m2-burstrow"></div>`,after:'m2_burstrow',
 ex:`<p>On the slide, bits 4, 5 and 8 of a 16-bit unit are corrupted. Bits 6 and 7 are fine. The burst runs from bit 4 to bit 8, so its length is 8 − 4 + 1 = <b>5</b>. Press "Slide example" to see it.</p>`,
 key:'Single-bit: one bit changes. Burst: two or more change, length = first to last corrupted bit.'},

{s:2,t:'Burst errors',h:'Why bursts are the common case',
 idea:`<p>Think of a car horn while you are reading a phone number aloud. The horn lasts about a second. If you read slowly it drowns one digit, if you read fast it drowns five. Noise on a wire works the same way: it lasts a fixed time, and <b>noise usually lasts longer than one bit</b>, so it hits a whole run of bits.</p><p>That gives a simple formula: <mark>bits affected = data rate × noise duration</mark>. The faster the link, the more bits squeeze into the same noise, so bursts are the normal case on fast links and single-bit errors are rare.</p>`,
 ex:`<p>Noise lasting 1/100 s corrupts 1,000 × 0.01 = <b>10 bits</b> at 1 kbps, but 1,000,000 × 0.01 = <b>10,000 bits</b> at 1 Mbps. Same noise, a thousand times the damage.</p>`,
 b:`<div id="m2-burstcalc"></div><div id="m2-b1" style="margin-top:18px"></div>`,after:'m2_burst',
 key:'Bits hit by noise = rate × duration (in seconds). Faster link, bigger burst.'},

{s:2,t:'Drill · burst',h:'How many bits does the noise hit?',
 idea:`<p>Fresh problems every time. Convert the rate to bits per second and the time to seconds, then multiply. Watch the prefixes: kbps is 10<sup>3</sup>, Mbps is 10<sup>6</sup>, ms is 10<sup>−3</sup>, µs is 10<sup>−6</sup>.</p>`,
 b:`<div id="m2-dburst"></div>`,after:'m2_dburst'},

{s:2,t:'Check · burst length',q:'Sent <span class="mono">0000000000</span>, received <span class="mono">0001011000</span>. What is the length of the burst error?',
 o:['3','4','5','10'],a:1,
 why:'The corrupted bits are positions 4, 6 and 7. Burst length runs from the first to the last corrupted bit: 7 − 4 + 1 = <b>4</b>.',
 whyNot:{0:'3 is how many bits changed. Length counts the whole span, including bit 5, which survived.',2:'Count again: positions 4 to 7 is four bits, not five.',3:'That is the size of the data unit, not the burst.'},
 hint:'Find the first and the last corrupted bit.'},

{s:2,t:'Redundancy',h:'Send a little extra so the receiver can check',
 idea:`<p>When you spell your name on the phone you say "B as in Bravo". The extra word carries no new information, but it lets the listener catch a mistake. Error control works the same way. The sender adds <b>redundant bits</b> to the data. They are computed from the data, so the two are <mark>related in a way the receiver knows</mark>.</p><p>The receiver recomputes that relationship from what arrived. If the data and the redundant bits still agree, it keeps the data and strips the extra bits off. If they disagree, something got corrupted on the way. Redundancy is <b>added by the sender and removed by the receiver</b>.</p>`,
 ex:`<p>On the slide the sender has the data <span class="mono">10100000000101010</span>, computes the redundant bits <span class="mono">1011101</span>, and sends both. The receiver checks whether the pair still fits ("OK?"). Yes: it keeps the data. No: it rejects it.</p>`,
 key:'Redundant bits are computed from the data. A mismatch at the receiver reveals corruption.'},

{s:2,t:'Detection versus correction',h:'"Is it wrong?" versus "where is it wrong?"',
 idea:`<p><b>Error detection</b> only asks one question: did <b>any</b> error happen? The answer is yes or no. It doesn't matter if one bit flipped or a burst of twenty, for detection those look the same, and a damaged frame is simply thrown away.</p><p><b>Error correction</b> is much harder. To fix the data the receiver must know <b>how many</b> bits are wrong and, more importantly, <mark>where they are</mark>. The number of possibilities grows fast, and every possibility needs redundancy to tell it apart.</p>`,
 b:`<div id="m2-cases"></div>`,after:'m2_cases',
 key:'Detection: yes or no. Correction: also how many and where, which needs far more redundancy.'},

{s:2,t:'Block coding',h:'Datawords become codewords',
 idea:`<p>Most schemes in this module are <b>block codes</b>. Split the message into blocks of <b>k</b> bits, called <b>datawords</b>. To each one add <b>r</b> redundant bits. The result is an <b>n</b>-bit <b>codeword</b>, with n = k + r.</p><p>Now count. There are 2<sup>k</sup> possible datawords, and each maps to exactly one codeword, so only 2<sup>k</sup> codewords are <b>valid</b>. But n bits can form 2<sup>n</sup> patterns. The other <mark>2<sup>n</sup> − 2<sup>k</sup> are invalid</mark>, and the sender never transmits them. If one shows up at the receiver, something went wrong on the way.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 560 110"><g font-size="15"><rect class="bx" x="40" y="14" width="300" height="44" rx="6"/><text x="190" y="42" text-anchor="middle">Dataword: k bits</text><rect class="hl" x="340" y="14" width="180" height="44" rx="6"/><text x="430" y="42" text-anchor="middle">r redundant bits</text><text x="280" y="92" text-anchor="middle" class="lb" style="font-size:15px">Codeword: n = k + r bits</text></g></svg></div><div id="m2-b2a" style="margin-top:14px"></div>`,after:'m2_b2a',
 key:'2<sup>k</sup> valid codewords out of 2<sup>n</sup> patterns. Receiving an invalid one means an error.'},

{s:2,t:'Detection in block coding',h:'The receiver can only spot invalid codewords',
 idea:`<p>On the sender side a <b>generator</b> turns each k-bit dataword into an n-bit codeword. The codeword crosses an unreliable link. On the receiver side a <b>checker</b> looks at it: if it is valid, the dataword is <b>extracted</b>; if not, the codeword is <b>discarded</b>.</p><p>So detection works only when two things are true. (1) The receiver <b>knows the list of valid codewords</b>. (2) The error turned the codeword into an <b>invalid</b> one. If an error turns one valid codeword into <mark>another valid codeword</mark>, the receiver has no way to know. That error goes <b>undetected</b>.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 620 150"><g font-size="14"><text x="90" y="18" text-anchor="middle" class="lb">Sender</text><rect class="bx" x="20" y="28" width="140" height="34" rx="6"/><text x="90" y="50" text-anchor="middle">Dataword (k)</text><rect class="bx" x="35" y="78" width="110" height="28" rx="6"/><text x="90" y="97" text-anchor="middle">Generator</text><rect class="hl" x="20" y="114" width="140" height="30" rx="6"/><text x="90" y="134" text-anchor="middle">Codeword (n)</text>
<line class="ln" x1="160" y1="129" x2="440" y2="129"/><text x="300" y="120" text-anchor="middle" style="fill:var(--muted)">unreliable link</text>
<text x="530" y="18" text-anchor="middle" class="lb">Receiver</text><rect class="hl" x="460" y="114" width="140" height="30" rx="6"/><text x="530" y="134" text-anchor="middle">Codeword (n)</text><rect class="bx" x="475" y="78" width="110" height="28" rx="6"/><text x="530" y="97" text-anchor="middle">Checker</text><rect class="bx" x="460" y="28" width="140" height="34" rx="6"/><text x="530" y="50" text-anchor="middle">Dataword (k)</text><text x="420" y="74" text-anchor="end" style="fill:var(--muted)">invalid: discard</text></g></svg></div>`,
 key:'Valid to invalid: detected. Valid to another valid: undetected.'},

{s:2,t:'Example',h:'A tiny code: C(3, 2)',
 idea:`<p>Here is the slide's code with k = 2 and n = 3. Each dataword gets one extra bit. There are 2<sup>2</sup> = 4 valid codewords, and the other 2<sup>3</sup> − 4 = 4 patterns are invalid.</p>`,
 b:`<table class="plain mono-t"><tr><th>Dataword</th><th>Codeword</th></tr><tr><td>00</td><td>000</td></tr><tr><td>01</td><td>011</td></tr><tr><td>10</td><td>101</td></tr><tr><td>11</td><td>110</td></tr></table><div id="m2-chan" style="margin-top:14px"></div>`,after:'m2_chan',
 ex:`<p>The sender encodes 01 as <b>011</b>. If 011 arrives, it is valid and the receiver extracts 01. If <b>111</b> arrives (one error), it is invalid and discarded. If <b>000</b> arrives (two errors), it is valid, and the receiver wrongly extracts 00. <mark>A code detects only the errors it was designed for.</mark></p>`,
 key:'This code catches every single error but can miss two errors.'},

{s:2,t:'Check · block code',q:'Using the C(3, 2) code (00→000, 01→011, 10→101, 11→110), the receiver gets <b>101</b>. What does it do?',
 o:['Discards it, because a bit may have flipped','Extracts 10','Extracts 01','Asks the sender to retransmit'],a:1,
 why:'101 is a valid codeword, so the checker extracts <b>10</b>. It has no way to know whether 10 was really sent; that is exactly how undetected errors happen.',
 whyNot:{0:'The receiver only discards invalid codewords. 101 is in the table.',2:'01 encodes as 011, not 101.',3:'Detection only discards. Nothing on this slide asks for retransmission, and here nothing even looks wrong.'},
 hint:'Is 101 in the table?'},

{s:2,t:'Hamming distance',h:'Count the bits that differ',
 idea:`<p>To reason about which errors a code can catch, you need a way to say how far apart two words are. The <b>Hamming distance</b> d(x, y) between two words <b>of equal size</b> is the number of positions where their bits differ. It is also the number of bit flips needed to turn one into the other.</p><p>The quick way to find it: <mark>XOR the words, then count the 1s</mark>. XOR gives 1 exactly where the bits differ.</p>`,
 ex:`<p>d(000, 011) = 2, since 000 ⊕ 011 = 011 has two 1s. d(10101, 11110) = 3, since 10101 ⊕ 11110 = 01011 has three 1s.</p>`,
 b:`<div id="m2-hd"></div><div id="m2-hdq" style="margin-top:16px"></div>`,after:'m2_hd',
 key:'d(x, y) = number of 1s in x ⊕ y.'},

{s:2,t:'Minimum distance',h:'d<sub>min</sub> decides what a code can detect',
 idea:`<p>The <b>minimum Hamming distance</b> d<sub>min</sub> is the smallest distance between <b>any two valid codewords</b>. It is the weakest spot of the code, the easiest place for an error to sneak through.</p><p>Picture each valid codeword with a circle of radius s around it: all the words you can reach with up to s flips. If the nearest other codeword y is farther than s away, then s errors can never land on a valid word, so they are always detected. That gives the rule: to guarantee detecting up to s errors, <mark>d<sub>min</sub> = s + 1</mark>.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 560 190"><g font-size="14"><circle cx="160" cy="95" r="80" class="ln"/><rect class="hl" x="150" y="85" width="20" height="20"/><text x="138" y="100" text-anchor="end">x</text><line class="ln" x1="170" y1="95" x2="238" y2="95"/><text x="200" y="86" text-anchor="middle">radius s</text><rect class="bx" x="330" y="85" width="20" height="20"/><text x="362" y="100">y</text><line class="ln" x1="160" y1="170" x2="340" y2="170" style="stroke-dasharray:4 4"/><text x="250" y="186" text-anchor="middle" class="lb">d<tspan baseline-shift="sub" font-size="11">min</tspan> &gt; s</text></g></svg></div><div id="m2-dminp" style="margin-top:12px"></div>`,after:'m2_dminp',
 ex:`<p>The C(3, 2) code has d<sub>min</sub> = 2, so it detects 1 error (and you saw 2 errors slip through). A code with d<sub>min</sub> = 4 detects up to 3.</p>`,
 key:'Detect up to s errors: d<sub>min</sub> = s + 1.'},

{s:2,t:'Linear block codes',h:'XOR two codewords, get a codeword',
 idea:`<p>A <b>linear block code</b> is one where the XOR of <b>any two valid codewords</b> is another valid codeword. Almost every block code in use today is linear, because it makes them easy to build and analyse.</p><p>Linearity gives a shortcut for d<sub>min</sub>. Instead of comparing every pair, look at the codewords alone: <mark>d<sub>min</sub> = the number of 1s in the non-zero codeword with the fewest 1s</mark>. (The distance between two codewords is the weight of their XOR, which is itself a codeword.)</p>`,
 ex:`<p>C(3, 2) is linear: 011 ⊕ 101 = 110, which is in the table. Its non-zero codewords 011, 101, 110 each have two 1s, so d<sub>min</sub> = 2. Load codes below and check them. The P3-5 preset is a code that fails the test.</p>`,
 b:`<div id="m2-code"></div>`,after:'m2_code',
 key:'Linear: codeword ⊕ codeword = codeword. Then d<sub>min</sub> = fewest 1s in a non-zero codeword.'},

{s:2,t:'Practice · B2',h:'Codewords and distances',
 idea:`<p>The class exercise from the slides. Do it by hand first; the XOR tool two slides back is there if you want to check.</p>`,
 b:`<div id="m2-b2"></div>`,after:'m2_b2'},

{s:2,t:'Drill · Hamming distance',h:'Distances and d<sub>min</sub>',
 idea:`<p>Two kinds of problems. For a pair, XOR and count. For a code, find every pairwise distance and take the smallest, then use s = d<sub>min</sub> − 1 and t = ⌊(d<sub>min</sub> − 1)/2⌋. (The correction rule comes later in this module; it is here so the drill stays useful on revision.)</p>`,
 b:`<div id="m2-dhd"></div>`,after:'m2_dhd'},

{s:2,t:'Check · d<sub>min</sub>',q:'A linear code has the codewords <span class="mono">0000, 0111, 1011, 1100</span>. What is d<sub>min</sub>?',
 o:['1','2','3','4'],a:1,
 why:'For a linear code, d<sub>min</sub> is the fewest 1s in a non-zero codeword: 0111 and 1011 have three, but <b>1100 has two</b>. Check: d(0111, 1011) = 2.',
 whyNot:{0:'No two codewords differ in only one bit.',2:'3 is the most common weight here, but d<sub>min</sub> is the <b>smallest</b>.',3:'4 is the word length. d(0000, 1100) is only 2.'},
 hint:'Count the 1s in each non-zero codeword and take the smallest.'},

{s:2,t:'Parity-check code',h:'One extra bit makes the count of 1s even',
 idea:`<p>The simplest detecting code: add <b>one</b> bit, so n = k + 1. The extra bit is the <b>parity bit</b>, and it is chosen so the whole codeword has an <mark>even number of 1s</mark> (even parity). Here is the full C(5, 4) code from the slide. The last bit of each codeword is the parity bit.</p>`,
 b:`<div class="tbl"><table class="plain mono-t"><tr><th>Data</th><th>Code</th><th>Data</th><th>Code</th></tr><tr><td>0000</td><td>0000<b>0</b></td><td>1000</td><td>1000<b>1</b></td></tr><tr><td>0001</td><td>0001<b>1</b></td><td>1001</td><td>1001<b>0</b></td></tr><tr><td>0010</td><td>0010<b>1</b></td><td>1010</td><td>1010<b>0</b></td></tr><tr><td>0011</td><td>0011<b>0</b></td><td>1011</td><td>1011<b>1</b></td></tr><tr><td>0100</td><td>0100<b>1</b></td><td>1100</td><td>1100<b>0</b></td></tr><tr><td>0101</td><td>0101<b>0</b></td><td>1101</td><td>1101<b>1</b></td></tr><tr><td>0110</td><td>0110<b>0</b></td><td>1110</td><td>1110<b>1</b></td></tr><tr><td>0111</td><td>0111<b>1</b></td><td>1111</td><td>1111<b>0</b></td></tr></table></div><div id="m2-c54" style="margin-top:14px"></div>`,after:'m2_c54',
 key:'Even parity: the parity bit makes the total number of 1s even.'},

{s:2,t:'Parity encoder and decoder',h:'Add everything mod 2',
 idea:`<p>"Make the count of 1s even" is the same as adding the bits <b>modulo 2</b> (where 1 + 1 = 0, so it is just XOR). With dataword bits a<sub>3</sub> a<sub>2</sub> a<sub>1</sub> a<sub>0</sub>:</p><p>Sender: <b>r<sub>0</sub> = a<sub>3</sub> + a<sub>2</sub> + a<sub>1</sub> + a<sub>0</sub> (mod 2)</b>. If the data has an odd number of 1s, r<sub>0</sub> = 1 and evens it out.</p><p>Receiver: it gets b<sub>3</sub> b<sub>2</sub> b<sub>1</sub> b<sub>0</sub> q<sub>0</sub> and computes the <b>syndrome</b> <mark>s<sub>0</sub> = b<sub>3</sub> + b<sub>2</sub> + b<sub>1</sub> + b<sub>0</sub> + q<sub>0</sub> (mod 2)</mark>. Syndrome 0: the count is even, accept. Syndrome 1: discard.</p>`,
 ex:`<p>Dataword 1011: r<sub>0</sub> = 1 + 0 + 1 + 1 = 3 → mod 2 = <b>1</b>, so the codeword is 10111. The receiver adds all five: 1 + 0 + 1 + 1 + 1 = 4 → mod 2 = <b>0</b>, accept.</p>`,
 key:'Parity bit = sum of data bits mod 2. Syndrome = sum of all received bits mod 2; 0 accepts.'},

{s:2,t:'Five scenarios',h:'What parity catches and what it misses',
 idea:`<p>Send 1011 as 10111 and damage it in different ways. First predict one tricky case, then try all five from the slide below. Watch the syndrome each time.</p>`,
 b:`<div id="m2-par5p"></div><div id="m2-par5" style="margin-top:16px"></div>`,after:'m2_par5',
 ex:`<p>No error: syndrome 0, accept. One data bit or just r<sub>0</sub> flipped: syndrome 1, discard (even though, for r<sub>0</sub>, the data was fine). r<sub>0</sub> and a<sub>3</sub>: syndrome 0, wrong dataword 0011 accepted. Three bits: syndrome 1, discard.</p>`,
 key:'Parity detects any odd number of errors and never an even number.'},

{s:2,t:'Check · parity',q:'A C(5, 4) even-parity codeword suffers <b>two</b> bit errors, both in the data part. What happens at the receiver?',
 o:['Syndrome 1, discarded','Syndrome 0, the correct dataword is accepted','Syndrome 0, a wrong dataword is accepted','Syndrome 1, the parity bit is corrected'],a:2,
 why:'Two flips keep the count of 1s even, so the syndrome is 0 and the codeword is accepted. Since data bits changed, the extracted dataword is <b>wrong</b>.',
 whyNot:{0:'Two flips leave the count even. Only an odd number of flips makes the syndrome 1.',1:'The data bits changed, so the dataword can\'t be the correct one.',3:'Simple parity never corrects anything; it can only say yes or no.'},
 hint:'Does flipping two bits change whether the count of 1s is even?'},

{s:2,t:'Two-dimensional parity',h:'Parity on every row and every column',
 idea:`<p>One parity bit is weak because two errors cancel. A stronger idea: lay the data out as a table, one data unit per row. Add a parity bit to the end of <b>every row</b>, then add a whole row of parity bits under <b>every column</b> (including the parity column). The receiver re-checks all rows and all columns. <mark>Any failed row or column means an error.</mark></p><p>Step through how the sender builds it from the slide's four 7-bit units.</p>`,
 b:`<div id="m2-p2ds"></div>`,after:'m2_p2ds',
 steps:[
  {show:function(){return m2_p2dSteps(0)},why:'The data: four 7-bit units, <span class="mono">1100111, 1011101, 0111001, 0101001</span>, one per row.'},
  {show:function(){return m2_p2dSteps(1)},why:'Add even parity to each <b>row</b>: the rows have 5, 5, 4 and 3 ones, so the row parities are 1, 1, 0, 1.'},
  {show:function(){return m2_p2dSteps(2)},why:'Add a parity bit to each <b>column</b>, parity column included. The column-parity row is <span class="mono">01010101</span>. The sender transmits all five rows: 11001111 10111011 01110010 01010011 01010101.'}
 ],
 key:'Each row gets a parity bit, then each column does. The receiver re-checks both.'},

{s:2,t:'2D parity',h:'What 2D parity catches and what it misses',
 idea:`<p>A single error breaks exactly one row and one column, so the receiver can even <b>locate</b> it: it sits where the failing row and column cross. Two or three errors always break at least one row or column, so they are always <b>detected</b>.</p><p>The blind spot: four errors at the <b>corners of a rectangle</b>. Predict first, then try it in the grid.</p>`,
 b:`<div id="m2-p2dp"></div><div id="m2-p2d" style="margin-top:16px"></div>`,after:'m2_p2d',
 key:'1, 2 or 3 errors: always detected, and a single error can be located. 4 at rectangle corners: missed.'},

{s:2,t:'Practice · B3',h:'Find the parity bit',
 idea:`<p>Count the 1s. Even parity: if the count is odd, the parity bit is 1; if it is even, it is 0.</p>`,
 b:`<div id="m2-b3"></div>`,after:'m2_b3'},

{s:2,t:'Drill · parity',h:'Even and odd parity',
 idea:`<p>Some problems use <b>odd parity</b>, where the parity bit makes the total number of 1s odd. It is the same idea with the target flipped. The "Accept or discard" problems play the receiver.</p>`,
 b:`<div id="m2-dpar"></div>`,after:'m2_dpar'},

{s:2,t:'Check · 2D parity',q:'Which error pattern can two-dimensional parity <b>miss</b>?',
 o:['A single error in the parity column','Two errors in the same row','Three errors anywhere','Four errors at the corners of a rectangle'],a:3,
 why:'Four errors at rectangle corners put two flips in each affected row and two in each affected column, so every parity still checks out.',
 whyNot:{0:'A single error always fails one row and one column, even in the parity bits.',1:'The row passes, but the two columns each fail.',2:'The slides: 1, 2 or 3 errors are always detected.'},
 hint:'Which pattern puts an even number of flips in every row and column?'},

{s:2,t:'Cyclic codes',h:'Rotate a codeword, still a codeword',
 idea:`<p>A <b>cyclic code</b> is a linear code with one extra property: <mark>if you rotate any codeword, you get another codeword</mark>. Bits pushed off one end come back on the other.</p><p>The cyclic code you will actually meet is the <b>CRC</b> (cyclic redundancy check). It is used in LANs and WANs: the Ethernet frame in Chapter 4 ends with one. Below is the textbook's C(7, 4) CRC code (Table 3.3). Rotate a codeword and see that it never leaves the table.</p>`,
 b:`<div id="m2-cyc"></div>`,after:'m2_cyc',
 ex:`<p>1011000 rotated left gives 0110001. Both are in the table (datawords 1011 and 0110).</p>`,
 key:'Cyclic: every rotation of a codeword is a codeword. CRC is the cyclic code used in LANs and WANs.'},

{s:2,t:'How CRC works',h:'Make the codeword divide exactly',
 idea:`<p>The idea behind CRC is division. Sender and receiver agree on a <b>divisor</b> (also called the generator). The sender builds a codeword that the divisor goes into <b>exactly</b>, with no remainder. The receiver divides what arrives by the same divisor. Remainder zero: nothing changed. Anything else: the bits were damaged.</p><p>How do you make a number divisible without touching the data? CRC uses <b>mod-2 arithmetic</b>, where there are no carries and no borrows: each column is on its own, and both adding and subtracting are just <mark>XOR</mark> (0⊕0 = 0, 0⊕1 = 1, 1⊕0 = 1, 1⊕1 = 0). So the sender appends <b>r zeros</b> to the dataword (r = divisor bits − 1), divides, and then puts the <b>remainder</b> in place of those zeros. Adding the remainder is the same as subtracting it, so the result divides exactly, and the dataword in front is untouched.</p>`,
 ex:`<p>The receiver does the same division on the whole codeword, with nothing appended. The remainder it gets is called the <b>syndrome</b>. All 0s: accept the dataword. Not all 0s: discard.</p>`,
 b:`<div id="m2-x"></div>`,after:'m2_x',
 key:'Sender: append r zeros, divide (XOR), append the remainder. Receiver: divide; syndrome all 0s → accept.'},

{s:2,t:'Division in the encoder',h:'1001 divided by 1011, step by step',
 idea:`<p>The slide's example: dataword <b>1001</b>, divisor <b>1011</b>. The divisor has 4 bits, so the remainder always fits in 3 bits: r = 4 − 1 = 3 = n − k, and this is a C(7, 4) code. Append three zeros, giving the dividend 1001<span style="color:var(--muted)">000</span>.</p><p>Each step looks at a window as wide as the divisor. If its <b>leftmost bit is 1</b>, the divisor "goes in": write 1 in the quotient and XOR with the divisor. If it is <b>0</b>, write 0 and XOR with 0000. Then drop the leading 0 and bring down the next bit. The slide's note sums it up: multiply = AND, subtract = XOR.</p>`,
 b:`<div id="m2-enc"></div>`,after:'m2_enc',
 steps:[
  {show:function(){return m2_divPre('1001000','1011',0,{zerosAt:4,cur:true})},why:'Dividend 1001000, divisor 1011. The first window is the first 4 bits, <b>1001</b>.'},
  {show:function(){return m2_divPre('1001000','1011',1,{zerosAt:4,cur:true})},why:m2_stepWhy(m2_div('1001000','1011').steps[0],'1011')},
  {show:function(){return m2_divPre('1001000','1011',2,{zerosAt:4,cur:true})},why:m2_stepWhy(m2_div('1001000','1011').steps[1],'1011')},
  {show:function(){return m2_divPre('1001000','1011',3,{zerosAt:4,cur:true})},why:m2_stepWhy(m2_div('1001000','1011').steps[2],'1011')},
  {show:function(){return m2_divPre('1001000','1011',4,{zerosAt:4})},why:m2_stepWhy(m2_div('1001000','1011').steps[3],'1011')+' The quotient 1010 is <b>discarded</b>; only the remainder matters. Codeword: 1001 | <mark>110</mark> = <b>1001110</b>.'}
 ],
 key:'Leftmost bit 1: XOR the divisor. Leftmost bit 0: XOR zeros. The quotient is thrown away.'},

{s:2,t:'Your turn',h:'The CRC division machine',
 idea:`<p>This is the skill of the module, so do it three ways. <b>1 · Watch it</b>: step through any division and read why each row appears. <b>2 · You do it</b>: at every step you decide whether the divisor goes in, then type the XOR yourself, and finally build the codeword. <b>3 · Receiver</b>: send your codeword, corrupt a bit or two, and divide again to see the syndrome turn non-zero.</p><p>Start with the slide's 1001 ÷ 1011, then load B4 or a random one. In the receiver, also try "Find an error CRC misses" to see the rare case that slips through.</p>`,
 b:`<div id="m2-crcm"></div>`,after:'m2_crcm'},

{s:2,t:'Division in the decoder',h:'Zero syndrome or not',
 idea:`<p>The receiver divides the received codeword by the same divisor, <b>without appending anything</b>. Here are the slide's two cases side by side: the codeword 1001110 arriving intact, and the same codeword with one bit corrupted (1000110).</p>`,
 b:`<div id="m2-dec"></div>`,after:'m2_dec',
 steps:[
  {show:function(){return '<p class="lbl" style="margin:0 0 6px">Uncorrupted: 1001110</p>'+m2_divPre('1001110','1011',4,{})},why:'1001110 ÷ 1011: the remainder, now called the <b>syndrome</b>, is <b>000</b>. Zero means accept, and the receiver keeps the dataword <b>1001</b>.'},
  {show:function(){return '<p class="lbl" style="margin:0 0 6px">Bit a<sub>0</sub> corrupted: 1000110</p>'+m2_divPre('1000110','1011',4,{flips:[3]})},why:'One bit flipped (in red). The division now ends with syndrome <b>011</b>. <mark>Non-zero, so the dataword is discarded.</mark>'}
 ],
 key:'Receiver divides with no zeros appended. Syndrome 000 → accept, anything else → discard.'},

{s:2,t:'Check · mod-2 division',q:'In CRC division, the current window is <span class="mono">0110</span> and the divisor is <span class="mono">1011</span>. What do you XOR the window with?',
 o:['1011, because the window is not zero','0000, because its leftmost bit is 0','1011, then shift the quotient left','Nothing: stop, 0110 is the remainder'],a:1,
 why:'The decision only looks at the <b>leftmost bit</b>. It is 0, so the divisor does not go in: quotient bit 0, XOR with <b>0000</b>.',
 whyNot:{0:'It\'s not about the whole window being zero. Only the leftmost bit decides.',2:'The quotient bit here is 0, and you still use 0000.',3:'You stop only when there is no bit left to bring down. The remainder is one bit shorter than the divisor.'},
 hint:'Which single bit decides?'},

{s:2,t:'Practice · B4',h:'Generate a CRC codeword',
 idea:`<p>The class exercise (it is also book problem P3-10). The divisor has 5 bits, so think first about how many zeros to append and how long the remainder is.</p>`,
 b:`<div id="m2-b4"></div>`,after:'m2_b4'},

{s:2,t:'Drill · CRC',h:'Sender and receiver',
 idea:`<p>Fresh divisions every time. As the sender, find the remainder and codeword. As the receiver, find the syndrome and decide. "Show working" prints the full long division in the slide's layout, so you can compare row by row.</p>`,
 b:`<div id="m2-dcrc"></div>`,after:'m2_dcrc'},

{s:2,t:'Check · syndrome',q:'Divisor <span class="mono">1011</span>. The codeword 1001110 is sent, and the <b>last</b> bit flips, so 1001111 arrives. What is the syndrome?',
 o:['000','001','110','111'],a:1,
 why:'The valid part divides exactly, so what remains is the error itself: 0000001 ÷ 1011 leaves <b>001</b>. Non-zero, so it is discarded.',
 whyNot:{0:'000 would mean the change went unnoticed, but one flipped bit always shows with this divisor.',2:'110 is the sender\'s remainder for 1001, not the receiver\'s syndrome.',3:'Only the last bit changed, and the valid codeword divides exactly, so only that one bit is left over in the remainder.'},
 hint:'Mod-2 division is linear: the syndrome only depends on which bits flipped.'},

{s:2,t:'Polynomials',h:'Bits as a polynomial',
 idea:`<p>CRC is usually described with <b>polynomials</b>, and it is just another way of writing the same bits. Each bit is the coefficient of a power of x, with the rightmost bit as x<sup>0</sup>. A 7-bit pattern a<sub>6</sub> … a<sub>0</sub> becomes a<sub>6</sub>x<sup>6</sup> + … + a<sub>0</sub>x<sup>0</sup>, and you simply drop the terms with coefficient 0.</p><p>So <mark>1000011 = x<sup>6</sup> + x + 1</mark>. Encoding is then polynomial division by the generator g(x). The slide's example is the same division you just did: dataword x<sup>3</sup> + 1 (1001) divided by x<sup>3</sup> + x + 1 (1011) leaves the remainder x<sup>2</sup> + x (110), so the codeword is x<sup>6</sup> + x<sup>3</sup> + x<sup>2</sup> + x (1001110).</p>`,
 b:`<div id="m2-poly"></div><div id="m2-polyq" style="margin-top:16px"></div>`,after:'m2_poly',
 key:'Bit = coefficient. 1000011 = x<sup>6</sup> + x + 1. Degree = number of bits − 1.'},

{s:2,t:'Standard polynomials',h:'The generators in real use',
 idea:`<p>The name tells you the <b>degree</b> of the polynomial: CRC-32 has degree 32. The generator has one more bit than its degree (x<sup>32</sup> down to x<sup>0</sup> is 33 bits), and the remainder it adds has as many bits as the degree.</p><p>Not every bit pattern makes a usable generator. A generator must <b>have at least 2 bits</b>, and <mark>both its leftmost and rightmost bits must be 1</mark>.</p>`,
 b:`<table class="plain"><tr><th>Name</th><th>Bits</th><th>Used in</th></tr><tr><td>CRC-8</td><td>9</td><td>ATM header</td></tr><tr><td>CRC-10</td><td>11</td><td>ATM AAL</td></tr><tr><td>CRC-16</td><td>17</td><td>HDLC</td></tr><tr><td>CRC-32</td><td>33</td><td>LANs</td></tr></table><div id="m2-std" style="margin-top:14px"></div>`,after:'m2_std',
 key:'Degree = number in the name, bits = degree + 1. Generator: at least 2 bits, starts and ends with 1.'},

{s:2,t:'CRC performance',h:'Which errors a generator always catches',
 idea:`<p>Let r be the generator's degree. The slides give four rules.</p><p><b>Single-bit errors:</b> every qualified generator (at least 2 bits, rightmost bit 1) catches them. <b>Odd numbers of errors:</b> caught if the generator is divisible by 11, that is by x + 1. A quick test: a polynomial is divisible by x + 1 exactly when it has an <b>even number of terms</b> (an even number of 1s).</p><p><b>Burst errors</b> of length L: if <mark>L ≤ r, all are detected</mark>. If L = r + 1, a burst is detected with probability 1 − (½)<sup>r−1</sup>. If L &gt; r + 1, with probability 1 − (½)<sup>r</sup>. On top of that, CRC is fast and simple in hardware, using shift registers.</p>`,
 b:`<div id="m2-perf"></div>`,after:'m2_perf',
 key:'L ≤ r: always. L = r + 1: 1 − (½)<sup>r−1</sup>. L > r + 1: 1 − (½)<sup>r</sup>.'},

{s:2,t:'Example',h:'Evaluating CRC-32',
 idea:`<p>Apply the rules to CRC-32, where r = 32. Answer each question in your head before you step.</p>`,
 b:`<div id="m2-c32"></div>`,after:'m2_c32',
 steps:[
  {show:'<p><b>Does it detect every single-bit error?</b></p><p>Yes. It has more than one term, and the coefficient of x<sup>0</sup> is 1.</p>',why:'Single errors only need a qualified generator.'},
  {show:'<p><b>Does it detect a burst of 16 bits?</b></p><p>Yes. r = 32, so every burst of 32 bits or fewer is detected.</p>',why:'16 ≤ 32 falls in the "always" case.'},
  {show:'<p><b>A burst of 33 bits?</b></p><p>L = r + 1, so it is missed with probability (½)<sup>31</sup> ≈ 465 × 10<sup>−12</sup>.</p>',why:'The miss probability is 1 minus the detect probability: (½)<sup>r−1</sup>.'},
  {show:'<p><b>A burst of 55 bits?</b></p><p>L &gt; r + 1, so it is missed with probability (½)<sup>32</sup> ≈ 233 × 10<sup>−12</sup>.</p>',why:'Practically never. This is why every Ethernet frame carries a CRC-32.'}
 ],
 key:'CRC-32 catches every burst up to 32 bits and misses longer ones with odds around 10<sup>−10</sup>.'},

{s:2,t:'Practice · B5',h:'Choosing a generator',
 idea:`<p>Use the rules from two slides back. For the probabilities, CRC-8 is 100000111, so r = 8.</p>`,
 b:`<div id="m2-b5"></div>`,after:'m2_b5'},

{s:2,t:'Check · burst probability',q:'The generator is <span class="mono">1100101</span>. With what probability is a burst of length <b>7</b> detected?',
 o:['1','1 − (½)<sup>5</sup>','1 − (½)<sup>6</sup>','1 − (½)<sup>7</sup>'],a:1,
 why:'7 bits means degree r = 6, and L = 7 = r + 1, so the probability is 1 − (½)<sup>r−1</sup> = 1 − (½)<sup>5</sup> ≈ 0.969.',
 whyNot:{0:'All bursts are detected only up to L = r = 6.',2:'That is the L > r + 1 case.',3:'r is the degree (6), not the number of bits (7).'},
 hint:'First find r: it is one less than the number of bits.'},

{s:2,t:'Checksum',h:'Add it all up, send the complement',
 idea:`<p>A checksum works like checking a shopping bill. The sender adds up all the numbers and sends the total along. The receiver adds them again; if its total doesn't match, something changed.</p><p>The traditional checksum adds one twist so the receiver's test is simple: the sender sends the <b>complement</b> of the sum (every bit flipped). Then the receiver adds <b>everything, checksum included</b>, and the result should be all 1s, whose complement is <mark>0, meaning accept</mark>. Because the words have a fixed size, any carry bits that spill past the left end are <b>wrapped around</b> and added back to the right end.</p>`,
 b:`<div id="m2-ck4"></div>`,after:'m2_ck4',
 steps:[
  {show:'<pre class="code m2-div">Data:   7  11  12  0  6\nSum = 7 + 11 + 12 + 0 + 6 = 36 = 100100</pre>',why:'The sender has five 4-bit numbers. Their sum, 36, needs 6 bits, but a word only has 4.'},
  {show:'<pre class="code m2-div">Sum = 36 = 100100\nWrap: 10 + 0100 = 0110 (6)</pre>',why:'Take the bits that spilled over (<b>10</b>) and add them back to the low 4 bits (<b>0100</b>). The wrapped sum is 0110, which is 6.'},
  {show:'<pre class="code m2-div">Wrapped sum = 0110\nChecksum = complement = 1001 (9)\nSent:  7  11  12  0  6  9</pre>',why:'Flip every bit: 0110 → <b>1001</b>, which is 9. That is the checksum, sent after the data.'},
  {show:'<pre class="code m2-div">Receiver: 7 + 11 + 12 + 0 + 6 + 9 = 45 = 101101\nWrap: 10 + 1101 = 1111 (15)\nComplement = 0000 → accept</pre>',why:'The receiver adds all six numbers: 45. Wrapping gives 1111, all ones, and its complement is <b>0</b>. Accept.'}
 ],
 key:'Sender: sum, wrap the carries, complement. Receiver: sum everything, wrap, complement; 0 = accept.'},

{s:2,t:'Traditional checksum',h:'The 16-bit algorithm',
 idea:`<p>The Internet's traditional checksum does the same with <b>16-bit words</b>, in <b>one's complement</b> arithmetic. The slide's flowchart keeps the running Sum in 32 bits so the carries pile up in the left half, then folds them back in:</p><div class="steps"><div><span><b>Sum = 0.</b> While there are more words: Sum = Sum + next word.</span></div><div><span>While <b>Left(Sum)</b> is non-zero: Sum = Left(Sum) + Right(Sum). Left(Sum) is Sum shifted 16 bits right; Right(Sum) is Sum AND 0000FFFF.</span></div><div><span><b>Checksum = complement(Sum)</b>, truncated to 16 bits.</span></div></div><p>The receiver runs the same loop over all words <b>and</b> the checksum; <mark>a complement of 0 means accept</mark>.</p>`,
 b:`<div id="m2-wrapq"></div>`,after:'m2_wrapq',
 key:'16-bit words, carries wrap around (Left + Right), checksum = complement of the sum.'},

{s:2,t:'Example',h:'16-bit checksum at sender and receiver',
 idea:`<p>The slide's four items: 0x3456, 0xABCC, 0x02BC, 0xEEEE. The wrapped sum is 0xD1CD and the checksum is its complement, <b>0x2E32</b>. To complement in hex, replace each digit d with F − d.</p><p>Now play the receiver. Run the three slide scenarios: (a) nothing changes; (b) item 2 becomes 0xABCE; (c) item 2 becomes 0xABCE <b>and</b> item 3 becomes 0x02BA. Then edit the values yourself.</p>`,
 b:`<div id="m2-cks"></div>`,after:'m2_cks',
 ex:`<p>(a) complement 0x0000, accept. (b) complement 0xFFFD, error detected. (c) item 2 went up by 2 and item 3 went down by 2, so the sum is unchanged: complement 0x0000, accepted, and the <mark>error is missed</mark>.</p>`,
 key:'Changes that cancel in the sum are invisible to a checksum.'},

{s:2,t:'Practice · B6',h:'Swapped data items',
 idea:`<p>One more weakness of adding things up. Think before you answer, then try "Swap items 1 and 2" in the previous slide's tool.</p>`,
 b:`<div id="m2-swap"></div>`,after:'m2_swap',
 key:'A checksum can never detect reordered items. CRC can, because bit positions matter in division.'},

{s:2,t:'Drill · checksum',h:'Wrapped sums and complements',
 idea:`<p>4-bit problems work like slide 36, 16-bit ones like slide 38. The two classic slips are forgetting to wrap the carry and forgetting the final complement; the hints will tell you which one you made.</p>`,
 b:`<div id="m2-dck"></div>`,after:'m2_dck'},

{s:2,t:'Check · checksum',q:'4-bit traditional checksum. The data is <b>5, 9, 14</b>. What checksum is sent?',
 o:['2','3','12','13'],a:0,
 why:'5 + 9 + 14 = 28 = 11100. Wrap: 1 + 1100 = 1101 (13). Complement: <b>0010 = 2</b>.',
 whyNot:{1:'That complements 28 mod 16 = 12. You dropped the carry instead of wrapping it.',2:'12 is the sum with the carry thrown away.',3:'13 is the wrapped sum. The checksum is its complement.'},
 hint:'Wrap, then complement.'},

{s:2,t:'Forward error correction',h:'Fix it without asking again',
 idea:`<p>So far the receiver only threw bad data away. Something must then resend it, which costs a round trip. <b>Forward error correction (FEC)</b> lets the receiver <mark>correct errors without asking for a retransmission</mark>. The encoder still turns k-bit datawords into n-bit codewords, but the receiver's checker now <b>corrects</b> instead of just discarding.</p><p>When is that worth the extra redundancy? On links with <b>long delays but enough bandwidth</b>, where waiting for a resend is slow but extra bits are cheap. And in <b>real-time multimedia</b>, where a packet must be played the moment it arrives, so a late copy is useless.</p>`,
 key:'FEC corrects at the receiver, no resend. Good for long-delay links and real-time multimedia.'},

{s:2,t:'Correction needs more distance',h:'d<sub>min</sub> = 2t + 1',
 idea:`<p>Go back to the circles. To <b>correct</b>, the receiver maps a damaged word back to the <b>nearest</b> valid codeword. Give every codeword a territory of radius t: all words within t flips. If those territories never touch, any word with up to t errors sits inside exactly one territory, and the receiver knows where it came from.</p><p>Two territories of radius t need the codewords at least 2t + 1 apart, so to correct up to t errors you need <mark>d<sub>min</sub> = 2t + 1</mark>. That is expensive: correcting 10 bits needs d<sub>min</sub> = 21, usually far too much redundancy.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 600 190"><g font-size="14"><circle cx="160" cy="90" r="75" class="ln"/><circle cx="440" cy="90" r="75" class="ln"/><rect class="hl" x="150" y="80" width="20" height="20"/><text x="140" y="96" text-anchor="end">x</text><line class="ln" x1="170" y1="90" x2="235" y2="90"/><text x="200" y="80" text-anchor="middle">t</text><rect class="hl" x="430" y="80" width="20" height="20"/><text x="460" y="96">y</text><line class="ln" x1="430" y1="90" x2="365" y2="90"/><text x="400" y="80" text-anchor="middle">t</text><text x="160" y="182" text-anchor="middle">territory of x</text><text x="440" y="182" text-anchor="middle">territory of y</text><text x="300" y="130" text-anchor="middle" class="lb">d<tspan baseline-shift="sub" font-size="11">min</tspan> &gt; 2t</text></g></svg></div><div id="m2-corr" style="margin-top:12px"></div>`,after:'m2_corr',
 key:'Correct up to t errors: d<sub>min</sub> = 2t + 1. Detect s: d<sub>min</sub> = s + 1.'},

{s:2,t:'Check · correction',q:'A code has <b>d<sub>min</sub> = 5</b>. What is it guaranteed to do?',
 o:['Detect up to 5 errors','Correct up to 2 errors','Correct up to 4 errors','Correct up to 3 errors'],a:1,
 why:'Correct: 5 = 2t + 1 gives <b>t = 2</b>. (Used purely for detection, it would catch up to 4.)',
 whyNot:{0:'Detect s needs d<sub>min</sub> = s + 1, so it detects up to 4, not 5.',2:'4 is the detection limit. Correction needs twice the room.',3:'Correcting 3 would need d<sub>min</sub> = 7.'},
 hint:'Solve 2t + 1 = 5.'},

{s:2,t:'Hamming code',h:'How many parity bits?',
 idea:`<p>The <b>Hamming code</b> is the classic FEC code. It has d<sub>min</sub> = 3, so it can <b>correct any single-bit error and locate it</b>. It does this with several parity bits, each checking a different group of positions.</p><p>How many parity bits r for m data bits? The r parity checks give a syndrome of r bits, which can take 2<sup>r</sup> values. One value must mean "no error", and each of the m + r positions needs its own value to say "this bit is wrong". So <mark>2<sup>r</sup> ≥ m + r + 1</mark>.</p>`,
 b:`<table class="plain"><tr><th>Data bits m</th><th>Parity bits r</th><th>Total m + r</th></tr><tr><td>1</td><td>2</td><td>3</td></tr><tr><td>2</td><td>3</td><td>5</td></tr><tr><td>3</td><td>3</td><td>6</td></tr><tr><td>4</td><td>3</td><td>7</td></tr><tr><td>5</td><td>4</td><td>9</td></tr><tr><td>6</td><td>4</td><td>10</td></tr><tr><td>7</td><td>4</td><td>11</td></tr></table><div id="m2-hamr" style="margin-top:14px"></div>`,after:'m2_hamr',
 key:'Smallest r with 2<sup>r</sup> ≥ m + r + 1. Hamming corrects any single-bit error.'},

{s:2,t:'Positions and coverage',h:'Parity bits at 1, 2, 4, 8',
 idea:`<p>Number the codeword positions from the <b>right</b>, starting at 1. The parity bits sit at the <b>powers of two</b>: 1, 2, 4, 8. Data bits fill the rest.</p><p>Each parity bit r<sub>i</sub> checks every position whose binary number has a 1 in the i's place. r<sub>1</sub> checks 1, 3, 5, 7, 9, 11; r<sub>2</sub> checks 2, 3, 6, 7, 10, 11; r<sub>4</sub> checks 4, 5, 6, 7, 12, …; r<sub>8</sub> checks 8, 9, 10, 11, 12, …. The slide's formula says the same thing: for r<sub>i</sub>, bit [1 + log<sub>2</sub>(i)] of the position is 1. The payoff: <mark>every position is checked by a different combination of parity bits</mark>, so the pattern of failing checks spells out the position of the error.</p>`,
 b:`<div id="m2-hcov"></div><div id="m2-hcovq" style="margin-top:16px"></div>`,after:'m2_hcov',
 key:'Position p is checked by the parity bits that add up to p (p = 11 = 8 + 2 + 1).'},

{s:2,t:'Hamming code example',h:'The sender: 1001101',
 idea:`<p>The slide encodes data <b>1001101</b>: m = 7, so r = 4 and the codeword has 11 bits. The data fills positions 11, 10, 9, 7, 6, 5, 3 from left to right. Then each parity bit is set, by <b>even parity</b>, over the positions it checks.</p>`,
 b:`<div id="m2-hsend"></div>`,after:'m2_hsend',
 steps:[
  {show:function(){return m2_hamSend(0)},why:'Place the data 1001101 into positions 11, 10, 9, 7, 6, 5, 3. Positions 8, 4, 2, 1 wait for parity bits.'},
  {show:function(){return m2_hamSend(1)},why:'<b>r<sub>1</sub></b> covers 3, 5, 7, 9, 11, holding 1, 0, 1, 0, 1: three 1s, so r<sub>1</sub> = <b>1</b> to make it even.'},
  {show:function(){return m2_hamSend(2)},why:'<b>r<sub>2</sub></b> covers 3, 6, 7, 10, 11, holding 1, 1, 1, 0, 1: four 1s, so r<sub>2</sub> = <b>0</b>.'},
  {show:function(){return m2_hamSend(3)},why:'<b>r<sub>4</sub></b> covers 5, 6, 7, holding 0, 1, 1: two 1s, so r<sub>4</sub> = <b>0</b>.'},
  {show:function(){return m2_hamSend(4)},why:'<b>r<sub>8</sub></b> covers 9, 10, 11, holding 0, 0, 1: one 1, so r<sub>8</sub> = <b>1</b>. The codeword is <mark>10011100101</mark>.'}
 ],
 key:'Data in the non-power-of-2 positions, then each parity bit evens out its group.'},

{s:2,t:'Hamming code example',h:'The receiver: find and fix the bad bit',
 idea:`<p>The receiver gets <b>10010100101</b>, which is the codeword with one bit corrupted. It recomputes every parity check over the received bits. A check that fails gives 1, a check that passes gives 0. Reading them as P8 P4 P2 P1 gives the <b>syndrome</b>, and the syndrome, read as a binary number, is the <b>position of the bad bit</b>.</p>`,
 b:`<div id="m2-hrecv"></div>`,after:'m2_hrecv',
 steps:[
  {show:function(){return m2_hamRecv(0)},why:'P1 checks positions 1, 3, 5, 7, 9, 11. Odd count: <b>fails → 1</b>.'},
  {show:function(){return m2_hamRecv(1)},why:'P2 checks 2, 3, 6, 7, 10, 11. <b>Fails → 1</b>.'},
  {show:function(){return m2_hamRecv(2)},why:'P4 checks 4, 5, 6, 7. <b>Fails → 1</b>.'},
  {show:function(){return m2_hamRecv(3)},why:'P8 checks 8, 9, 10, 11. Even count: <b>passes → 0</b>.'},
  {show:function(){return m2_hamRecv(4)},why:'Syndrome P8 P4 P2 P1 = 0111 = <mark>7</mark>. The only position checked by P1, P2 and P4 but not P8 is 7. Flip bit 7 and the codeword is back to 10011100101.'}
 ],
 key:'Syndrome P8 P4 P2 P1, read in binary, is the position of the error.'},

{s:2,t:'Your turn',h:'Encode, corrupt, correct',
 idea:`<p>Type a dataword, encode it, then corrupt any single bit, data or parity. Watch which checks fail and how the syndrome points straight at your bit. Then corrupt <b>two</b> bits and see what goes wrong.</p>`,
 b:`<div id="m2-ham"></div>`,after:'m2_ham',
 key:'One error: always found and fixed. Two errors: the syndrome is wrong, so Hamming flips the wrong bit (or points at a position that does not exist).'},

{s:2,t:'Practice · B7',h:'Sizing a Hamming code',
 idea:`<p>The class exercise, which is also book question Q3-11. Use n = 2<sup>r</sup> − 1 and k = n − r, then the inequality 2<sup>r</sup> ≥ m + r + 1.</p>`,
 b:`<div id="m2-b7"></div>`,after:'m2_b7'},

{s:2,t:'Drill · Hamming code',h:'Parity bits and bad bits',
 idea:`<p>Two problem types: size a code for m data bits, or play the receiver on a 7-bit Hamming codeword (positions 7 to 1, parity at 1, 2 and 4) and name the position in error.</p>`,
 b:`<div id="m2-dham"></div>`,after:'m2_dham'},

{s:2,t:'Check · Hamming syndrome',q:'A Hamming receiver finds that <b>P4 and P2 fail</b> and <b>P1 passes</b>. Which position does it flip?',
 o:['3','5','6','None, two checks failed so it is uncorrectable'],a:2,
 why:'Syndrome P4 P2 P1 = 110 = <b>6</b>. Position 6 is checked by r<sub>4</sub> and r<sub>2</sub> only.',
 whyNot:{0:'That reads the syndrome backwards (011). P4 is the most significant bit.',1:'5 = 101 would need P4 and P1 to fail.',3:'Several checks failing is normal for one error. The combination names the position.'},
 hint:'Write the syndrome as P4 P2 P1 and read it in binary.'},

{s:2,t:'Wrap-up',h:'Five tools, one job',
 idea:`<p>Every method in this module adds redundancy and checks it. They differ in what they catch and what they cost. Use this table to keep them apart.</p>`,
 b:`<div class="tbl"><table class="plain"><tr><th>Method</th><th>Adds</th><th>Catches</th><th>Misses</th></tr><tr><td><b>Parity</b></td><td>1 bit</td><td>any odd number of errors</td><td>any even number</td></tr><tr><td><b>2D parity</b></td><td>a row and a column of parity</td><td>1, 2, 3 errors; locates 1</td><td>4 at rectangle corners</td></tr><tr><td><b>CRC</b></td><td>r-bit remainder</td><td>single, bursts ≤ r, odd (if divisible by x + 1)</td><td>error patterns that are multiples of the generator (rare)</td></tr><tr><td><b>Checksum</b></td><td>one word</td><td>most changes in the sum</td><td>changes that cancel, swapped items</td></tr><tr><td><b>Hamming</b></td><td>r parity bits, 2<sup>r</sup> ≥ m + r + 1</td><td>corrects 1 error</td><td>2 errors: wrong "fix" (or a position that does not exist)</td></tr></table></div>`,
 key:'Detect (parity, 2D, CRC, checksum) versus correct (Hamming). Next: HDLC and PPP use CRC in real frames.'},

{s:2,t:'Check · pick the method',q:'Two 16-bit words swap places during transmission. Which method can detect it?',
 o:['The traditional checksum','A single parity bit over the whole frame','CRC','2D parity with one word per row'],a:2,
 why:'In CRC, each bit\'s position changes its weight in the division, so a reordering changes the syndrome. The other three only count or add, and order doesn\'t affect counts or sums.',
 whyNot:{0:'Addition is commutative, so the sum and the checksum stay the same (B6).',1:'Swapping doesn\'t change how many 1s there are.',3:'The rows swap together with their parity bits, and every column still has the same bits in it.'},
 hint:'Which method cares about where a bit is?'}
);

/* ===================== Module 2 widgets (error detection and correction) ===================== */
var m2_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function m2_css(){if(document.getElementById('m2-css'))return;var st=document.createElement('style');st.id='m2-css';
  st.textContent='.m2-bits{display:flex;flex-wrap:wrap;gap:4px;align-items:flex-end}'+
  '.m2-b{width:30px;height:40px;border:1px solid var(--line);border-radius:7px;background:var(--card);color:var(--ink);font:600 16px var(--f-mono);display:inline-grid;place-items:center;padding:0;cursor:pointer;flex:none}'+
  '.m2-b:disabled{cursor:default}.m2-b.par{background:var(--amber-soft);border-color:var(--amber-line)}.m2-b.flip{background:var(--bad-soft);border-color:var(--bad);color:var(--bad)}'+
  '.m2-b.on{background:var(--accent-soft);border-color:var(--accent)}.m2-b.ok{background:var(--good-soft);border-color:var(--good)}.m2-b.dim{opacity:.45}'+
  '.m2-cell{display:flex;flex-direction:column;align-items:center;gap:2px}.m2-cell small{font:12px var(--f-ui);color:var(--muted)}.m2-gap{width:10px;flex:none}'+
  'pre.m2-div{font-size:15px;line-height:1.5}pre.m2-div .g{color:var(--accent);font-weight:700}pre.m2-div .z{color:var(--muted)}pre.m2-div .q{color:var(--accent);font-weight:700}'+
  'pre.m2-div .nb{text-decoration:underline;text-underline-offset:3px}pre.m2-div .cur{background:var(--accent-soft);border-radius:4px;outline:1px solid var(--accent-line)}pre.m2-div .r{background:var(--mark);color:var(--mark-ink);border-radius:4px}pre.m2-div .bad{color:var(--bad);font-weight:700}'+
  '.m2-tbl td,.m2-tbl th{text-align:center}.m2-fl{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}.m2-fl .row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.m2-fl .row label{min-width:150px;font:15px var(--f-ui)}.m2-fl .row .in{max-width:220px}'+
  '.m2-mk{font:600 14px var(--f-ui);min-width:18px}.m2-g2{border-collapse:separate;border-spacing:3px}.m2-g2 td{padding:0}.m2-g2 .pc{border-left:2px solid var(--muted);padding-left:4px}.m2-g2 tr.pr td{border-top:2px solid var(--muted);padding-top:4px}'+
  '.m2-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}@media (max-width:760px){.m2-two{grid-template-columns:minmax(0,1fr)}}'+
  'pre.m2-div{white-space:pre!important;overflow-wrap:normal!important;word-break:normal!important;overflow-x:auto;max-width:100%;box-sizing:border-box}@media (max-width:640px){pre.m2-div{font-size:13px}}';
  document.head.appendChild(st)}

/* ---------- bit helpers ---------- */
function m2_isBin(s){return /^[01]+$/.test(s)}
function m2_clean(s){return String(s==null?'':s).replace(/[\s_]/g,'')}
function m2_zeros(n){return new Array(n+1).join('0')}
function m2_xor(a,b){var o='';for(var i=0;i<a.length;i++)o+=a[i]===b[i]?'0':'1';return o}
function m2_ones(a){return (String(a).match(/1/g)||[]).length}
function m2_sp(s){return String(s).split('').join(' ')}
function m2_pad(n){return new Array(n+1).join(' ')}
function m2_rbits(n,lead1){var s='';for(var i=0;i<n;i++)s+=(i===0&&lead1)?'1':(Math.random()<.5?'1':'0');return s}
function m2_rnd(n){return Math.floor(Math.random()*n)}
function m2_pick(a){return a[m2_rnd(a.length)]}
function m2_hex4(x){return ('0000'+(x>>>0).toString(16).toUpperCase()).slice(-4)}
function m2_b4(x){return ('0000'+x.toString(2)).slice(-4)}

/* ---------- CRC long division (mod 2), exactly the slide layout ---------- */
function m2_div(dv,g){
  var r=g.length-1,k=dv.length-r,cur=dv.slice(0,r+1),st=[];
  for(var i=0;i<k;i++){var q=cur[0],sub=q==='1'?g:m2_zeros(r+1),x=m2_xor(cur,sub),rem=x.slice(1),nb=i<k-1?dv[r+1+i]:'';
    st.push({i:i,cur:cur,q:q,sub:sub,x:x,rem:rem,nb:nb,next:i<k-1?rem+nb:null});if(i<k-1)cur=rem+nb}
  return {steps:st,rem:st[k-1].rem,quot:st.map(function(s){return s.q}).join('')};
}
/* o: {zerosAt: index where appended 0s start (sender), cur: highlight current window, synd: label the last row as syndrome, flips: positions to mark red} */
function m2_divPre(dv,g,upto,o){
  o=o||{};var D=m2_div(dv,g),r=g.length-1,n=dv.length,k=n-r,P=m2_sp(g)+' ) ',L=P.length,h=[];
  function sp(str,cls){return cls?'<span class="'+cls+'">'+str+'</span>':str}
  var ql=m2_pad(L+2*r);for(var j=0;j<upto;j++)ql+=sp(D.steps[j].q,'q')+' ';h.push(ql.replace(/\s+$/,''));
  var dl='<span class="g">'+m2_sp(g)+'</span> ) ';
  var bits=dv.split('').map(function(b,j){var c='';if(o.zerosAt!=null&&j>=o.zerosAt)c='z';if(o.flips&&o.flips.indexOf(j)>=0)c='bad';return sp(b,c)});
  if(upto===0&&o.cur&&k>0){dl+='<span class="cur">'+bits.slice(0,r+1).join(' ')+'</span> '+bits.slice(r+1).join(' ')}else dl+=bits.join(' ');
  h.push(dl.replace(/\s+$/,''));
  for(var i=0;i<upto;i++){var s=D.steps[i];
    h.push(m2_pad(L+2*i)+sp(m2_sp(s.sub),s.q==='1'?'g':'z'));
    h.push(m2_pad(L+2*i)+new Array(2*(r+1)).join('─'));
    if(i<k-1){var body=m2_sp(s.rem)+' '+sp(s.nb,'nb');h.push(m2_pad(L+2*(i+1))+(i===upto-1&&o.cur?'<span class="cur">'+body+'</span>':body))}
    else h.push(m2_pad(L+2*(i+1))+sp(m2_sp(s.rem),'r'));
  }
  return '<pre class="code m2-div">'+h.join('\n')+'</pre>';
}
function m2_stepWhy(s,g,isRx){
  var r=g.length-1,t='The window is <b class="mono">'+s.cur+'</b>. ';
  t+=s.q==='1'?'Its leftmost bit is <b>1</b>, so the divisor goes in: quotient bit 1, and you XOR with <b class="mono">'+g+'</b>. ':'Its leftmost bit is <b>0</b>, so the divisor does not go in: quotient bit 0, and you XOR with <b class="mono">'+s.sub+'</b>, which changes nothing. ';
  t+='<span class="mono">'+s.cur+' ⊕ '+s.sub+' = '+s.x+'</span>. The leading bit is always 0 now, so drop it';
  t+=s.next?' and bring down the next bit, <b>'+s.nb+'</b>. New window: <b class="mono">'+s.next+'</b>.':'. Nothing is left to bring down, so <b class="mono">'+s.rem+'</b> is the '+(isRx?'<b>syndrome</b>':'<b>remainder</b>')+'.';
  return t}

/* ---------- small UI helpers ---------- */
function m2_bitsHTML(bits,o){o=o||{};var h='<div class="m2-bits">';
  bits.split('').forEach(function(b,j){if(o.gapAt===j)h+='<span class="m2-gap"></span>';var c=(o.cls&&o.cls(j))||'';
    var btn='<button type="button" class="m2-b '+c+'" data-i="'+j+'"'+(o.lock?' disabled':'')+' aria-label="bit '+(j+1)+' is '+b+'">'+b+'</button>';
    h+=o.lab?'<span class="m2-cell"><small>'+o.lab(j)+'</small>'+btn+'</span>':btn});
  return h+'</div>'}
function m2_mark(ok){return ok?'<span class="ok-t">Right.</span> ':'<span class="no-t">Not quite.</span> '}
/* several typed answers at once: o={prompt, fields:[{label, ans:[...], norm:'bin'|'num'|'hex'|'text'|fn, ph, sel:[...] (a=index), hints:[{match:fn(v)|regex, msg}]}], why} */
function m2_norm(v,n){v=String(v==null?'':v);if(typeof n==='function')return n(v);if(n==='bin')return v.replace(/[^01]/g,'');if(n==='hex')return v.toUpperCase().replace(/^0X/,'').replace(/[^0-9A-F]/g,'').replace(/^0+(?=.)/,'');
  if(n==='num'){var x=parseFloat(v.replace(/,/g,'').replace(/\s+/g,''));return isNaN(x)?'NaN':String(+x.toPrecision(10))}return v.toLowerCase().replace(/[\s.,]/g,'')}
function m2_fields(host,o){
  var h='<div class="body">'+(o.prompt||'')+'</div><div class="m2-fl" style="margin-top:10px">';
  o.fields.forEach(function(f,k){h+='<div class="row"><label for="'+host.id+'-f'+k+'">'+f.label+'</label>'+
    (f.sel?'<select class="in" id="'+host.id+'-f'+k+'" data-f="'+k+'"><option value="">Choose…</option>'+f.sel.map(function(x,j){return '<option value="'+j+'">'+x+'</option>'}).join('')+'</select>':
    '<input class="in" id="'+host.id+'-f'+k+'" data-f="'+k+'" autocomplete="off" spellcheck="false" placeholder="'+esc(f.ph||'')+'">')+'<span class="m2-mk" data-m="'+k+'"></span></div>'});
  h+='</div><div class="ctl" style="margin-top:12px"><button data-a="chk">Check</button><button data-a="show" class="ghost">Show answers</button></div><p class="note" data-fb></p>';
  host.innerHTML=h;var fb=host.querySelector('[data-fb]');
  function okv(f,v){if(f.sel)return v!==''&&+v===f.a;if(f.ok)return f.ok(v);var nv=m2_norm(v,f.norm);return nv!==''&&f.ans.some(function(a){return m2_norm(a,f.norm)===nv})}
  function chk(){var all=true,any=false,msgs=[];
    o.fields.forEach(function(f,k){var el=host.querySelector('[data-f="'+k+'"]'),v=el.value.trim(),mk=host.querySelector('[data-m="'+k+'"]');
      if(v===''){all=false;mk.innerHTML='';return}any=true;var ok=okv(f,v);mk.innerHTML=ok?'<span class="ok-t">✓</span>':'<span class="no-t">✗</span>';if(!ok){all=false;
        (f.hints||[]).some(function(x){var m=typeof x.match==='function'?x.match(v,m2_norm(v,f.norm)):new RegExp(x.match,'i').test(v);if(m){msgs.push(x.msg);return true}return false})}});
    if(!any){fb.innerHTML='<span class="muted">Type your answers first.</span>';return}
    fb.innerHTML=all?lead(true,'All correct.',o.why||''):lead(false,'Not yet.',msgs.length?msgs.join(' '):'Fix the ones marked ✗, or show the answers.')}
  host.querySelector('[data-a=chk]').onclick=chk;
  host.querySelectorAll('input').forEach(function(i){i.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();chk()}}});
  host.querySelector('[data-a=show]').onclick=function(){fb.innerHTML='<b>Answers:</b> '+o.fields.map(function(f){return f.label.replace(/<[^>]+>/g,'')+' <b>'+(f.sel?f.sel[f.a]:f.ans[0])+'</b>'}).join(' · ')+(o.why?'<br>'+o.why:'')};
}

/* ---------- 1. burst: flip bits, see single vs burst ---------- */
function m2_burstRow(host){m2_css();
  var sent='0100010001000011',rx=sent.split('');
  function draw(){var fl=[];rx.forEach(function(b,j){if(b!==sent[j])fl.push(j)});
    var h='<p class="lbl" style="margin:0 0 6px">Sent</p>'+m2_bitsHTML(sent,{lock:true})+'<p class="lbl" style="margin:12px 0 6px">Received · tap bits to corrupt them</p>'+m2_bitsHTML(rx.join(''),{cls:function(j){return rx[j]!==sent[j]?'flip':(fl.length>1&&j>fl[0]&&j<fl[fl.length-1]?'on':'')}});
    var t;if(!fl.length)t='No bit changed. Tap a received bit to flip it.';
    else if(fl.length===1)t='<b>Single-bit error</b>: only bit '+(fl[0]+1)+' changed.';
    else{var L=fl[fl.length-1]-fl[0]+1;t='<b>Burst error</b> of length <b>'+L+'</b>: from bit '+(fl[0]+1)+' to bit '+(fl[fl.length-1]+1)+'. '+fl.length+' bits actually changed'+(L>fl.length?', and the '+(L-fl.length)+' shaded ones in between survived, but they still count in the length.':'.')}
    host.innerHTML=h+'<div class="ctl" style="margin-top:12px"><button data-x="slide">Slide example</button><button data-x="reset" class="ghost">Reset</button></div><p class="note">'+t+'</p>';
    host.querySelectorAll('.m2-b:not(:disabled)').forEach(function(b){b.onclick=function(){var j=+b.dataset.i;rx[j]=rx[j]==='1'?'0':'1';draw()}});
    host.querySelector('[data-x=slide]').onclick=function(){rx=sent.split('');[3,4,7].forEach(function(j){rx[j]=rx[j]==='1'?'0':'1'});draw()};
    host.querySelector('[data-x=reset]').onclick=function(){rx=sent.split('');draw()}}
  draw()}

/* ---------- 2. burst calculator ---------- */
function m2_burstCalc(host){
  host.innerHTML='<div class="ctl"><label class="lbl" for="m2bcr">Data rate</label><input class="in" id="m2bcr" value="1" style="max-width:110px" inputmode="decimal"><select class="in" data-u style="max-width:110px"><option value="1">bps</option><option value="1000">kbps</option><option value="1000000" selected>Mbps</option><option value="1000000000">Gbps</option></select></div>'+
   '<div class="ctl" style="margin-top:8px"><label class="lbl" for="m2bct">Noise lasts</label><input class="in" id="m2bct" value="10" style="max-width:110px" inputmode="decimal"><select class="in" data-v style="max-width:110px"><option value="1">s</option><option value="0.001" selected>ms</option><option value="0.000001">µs</option></select></div><p class="note" data-o style="margin-top:12px"></p>';
  function upd(){var R=parseFloat(host.querySelector('#m2bcr').value)*+host.querySelector('[data-u]').value,T=parseFloat(host.querySelector('#m2bct').value)*+host.querySelector('[data-v]').value,o=host.querySelector('[data-o]');
    if(!(R>0)||!(T>0)){o.innerHTML='Type a positive rate and duration.';return}var b=R*T;
    o.innerHTML='bits = rate × time = '+R.toLocaleString('en-US')+' bits/s × '+(+T.toPrecision(6))+' s = <b>'+(+b.toPrecision(10)).toLocaleString('en-US',{maximumFractionDigits:3})+' bits</b>'+(b<1?'<br><span class="muted">Less than one bit: the noise is shorter than one bit time, so at most a single bit is hit.</span>':'')}
  host.querySelectorAll('input,select').forEach(function(e){e.oninput=upd;e.onchange=upd});upd()}

/* ---------- 3. C(3,2) channel ---------- */
var m2_C32={'00':'000','01':'011','10':'101','11':'110'};
function m2_chan(host){m2_css();var d='01',rx=m2_C32[d].split(''),seen={};
  function draw(){var sent=m2_C32[d],r=rx.join(''),inv={};Object.keys(m2_C32).forEach(function(k){inv[m2_C32[k]]=k});
    var nf=m2_ones(m2_xor(sent,r)),t,cls;
    if(inv[r]===undefined){t='<b class="mono">'+r+'</b> is <b>not</b> in the table, so it is invalid. The receiver <b>discards</b> it. Error detected ('+nf+' bit'+(nf>1?'s':'')+' flipped).';seen.det=1}
    else if(r===sent){t='<b class="mono">'+r+'</b> is valid, so the receiver extracts <b class="mono">'+inv[r]+'</b>. Correct, nothing was flipped.'}
    else{t='<b class="mono">'+r+'</b> is <b>also valid</b>, so the receiver happily extracts <b class="mono">'+inv[r]+'</b>. But you sent '+d+'. <b>'+nf+' errors, undetected.</b>';seen.und=1}
    var h='<div class="ctl"><span class="lbl">Dataword to send</span>'+Object.keys(m2_C32).map(function(k){return '<button data-d="'+k+'" aria-pressed="'+(k===d)+'" style="font-family:var(--f-mono)'+(k===d?';border-color:var(--accent);font-weight:700':'')+'">'+k+'</button>'}).join('')+'</div>'+
      '<p style="margin:12px 0 6px" class="lbl">Codeword on the wire: '+sent+' · tap bits to corrupt them</p>'+m2_bitsHTML(r,{cls:function(j){return r[j]!==sent[j]?'flip':''}})+
      '<p class="note" style="margin-top:12px">'+t+'</p>'+(seen.det&&seen.und?'<p class="muted" style="font-size:14px;margin:6px 0 0">You found both: one flip always lands on an invalid word, two flips can land on a valid one.</p>':'<p class="muted" style="font-size:14px;margin:6px 0 0">Try to get one error detected, then one that slips through.</p>');
    host.innerHTML=h;
    host.querySelectorAll('[data-d]').forEach(function(b){b.onclick=function(){d=b.dataset.d;rx=m2_C32[d].split('');draw()}});
    host.querySelectorAll('.m2-b').forEach(function(b){b.onclick=function(){var j=+b.dataset.i;rx[j]=rx[j]==='1'?'0':'1';draw()}})}
  draw()}

/* ---------- 4. XOR / Hamming distance ---------- */
function m2_hd(host){m2_css();
  host.innerHTML='<div class="ctl"><input class="in" data-a value="10101" style="max-width:170px" aria-label="first word"><span class="mono">⊕</span><input class="in" data-b value="11110" style="max-width:170px" aria-label="second word"></div><div data-o style="margin-top:12px"></div>';
  function upd(){var a=m2_clean(host.querySelector('[data-a]').value),b=m2_clean(host.querySelector('[data-b]').value),o=host.querySelector('[data-o]');
    if(!m2_isBin(a)||!m2_isBin(b)){o.innerHTML='<p class="note">Type two words of 0s and 1s.</p>';return}
    if(a.length!==b.length){o.innerHTML='<p class="note">Hamming distance only compares words of the <b>same size</b>. These are '+a.length+' and '+b.length+' bits.</p>';return}
    var x=m2_xor(a,b),xs=x.split('').map(function(c){return c==='1'?'<span class="r">1</span>':'0'}).join(' ');
    o.innerHTML='<pre class="code m2-div">  '+m2_sp(a)+'\n⊕ '+m2_sp(b)+'\n  '+new Array(2*a.length).join('─')+'\n  '+xs+'</pre><p class="note" style="margin-top:8px;overflow-wrap:anywhere">The XOR has a 1 wherever the words differ. It has <b>'+m2_ones(x)+'</b> one'+(m2_ones(x)===1?'':'s')+', so <b>d('+a+', '+b+') = '+m2_ones(x)+'</b>.</p>'}
  host.querySelectorAll('input').forEach(function(e){e.oninput=upd});upd()}

/* ---------- 5. code inspector: distances, dmin, linear, cyclic ---------- */
function m2_codeInfo(code){
  var n=code[0].length,set={},pairs=[],dmin=Infinity,best=null;code.forEach(function(c){set[c]=1});
  for(var i=0;i<code.length;i++)for(var j=i+1;j<code.length;j++){var d=m2_ones(m2_xor(code[i],code[j]));pairs.push([i,j,d]);if(d<dmin){dmin=d;best=[code[i],code[j]]}}
  var lin=true,ce=null;for(i=0;i<code.length&&lin;i++)for(j=i;j<code.length;j++){var x=m2_xor(code[i],code[j]);if(!set[x]){lin=false;ce=[code[i],code[j],x];break}}
  var cyc=true,cce=null;code.forEach(function(c){if(!cyc)return;var rl=c.slice(1)+c[0];if(!set[rl]){cyc=false;cce=[c,rl]}});
  var mw=Infinity;code.forEach(function(c){var w=m2_ones(c);if(w>0&&w<mw)mw=w});
  return {n:n,size:code.length,pairs:pairs,dmin:dmin,closest:best,linear:lin,counter:ce,cyclic:lin&&cyc,cycCounter:cce,minWeight:mw===Infinity?0:mw,detect:dmin-1,correct:Math.floor((dmin-1)/2)}}
function m2_codeInspector(host){m2_css();
  var PR=[['Slide C(3, 2)','000 011 101 110'],['P3-5 code','00000 01011 10111 11111'],['Parity C(5, 4)','00000 00011 00101 00110 01001 01010 01100 01111 10001 10010 10100 10111 11000 11011 11101 11110'],['Table 3.3 C(7, 4)','0000000 0001011 0010110 0011101 0100111 0101100 0110001 0111010 1000101 1001110 1010011 1011000 1100010 1101001 1110100 1111111']];
  host.innerHTML='<div class="ctl"><span class="lbl">Load</span>'+PR.map(function(p,k){return '<button data-p="'+k+'">'+p[0]+'</button>'}).join('')+'</div><div class="ctl" style="margin-top:8px"><input class="in" data-c aria-label="codewords separated by spaces" value="'+PR[0][1]+'"></div><div data-o style="margin-top:12px"></div>';
  var inp=host.querySelector('[data-c]'),o=host.querySelector('[data-o]');
  function upd(){var w=inp.value.trim().split(/[\s,;{}()]+/).filter(Boolean);
    if(w.length<2||!w.every(m2_isBin)){o.innerHTML='<p class="note">Type at least two codewords of 0s and 1s, separated by spaces.</p>';return}
    if(!w.every(function(c){return c.length===w[0].length})){o.innerHTML='<p class="note">All codewords must have the same length.</p>';return}
    if(w.some(function(c,i){return w.indexOf(c)!==i})){o.innerHTML='<p class="note">All codewords must be different.</p>';return}
    var I=m2_codeInfo(w),h='';
    if(w.length<=5){h+='<div class="tbl"><table class="plain m2-tbl"><tr><th>d</th>'+w.map(function(c){return '<th class="mono">'+c+'</th>'}).join('')+'</tr>'+w.map(function(a,i){return '<tr><th class="mono">'+a+'</th>'+w.map(function(b,j){var d=m2_ones(m2_xor(a,b));return '<td class="mono">'+(i===j?'·':d===I.dmin?'<mark>'+d+'</mark>':d)+'</td>'}).join('')+'</tr>'}).join('')+'</table></div>'}
    h+='<p class="note" style="margin-top:10px"><b>d<sub>min</sub> = '+I.dmin+'</b> (closest pair: <span class="mono">'+I.closest[0]+'</span> and <span class="mono">'+I.closest[1]+'</span>). So it is guaranteed to <b>detect up to '+I.detect+'</b> error'+(I.detect===1?'':'s')+' and to <b>correct up to '+I.correct+'</b>.<br>'+
      (I.linear?'<b>Linear</b>: every XOR of two codewords is a codeword. Shortcut check: the lightest non-zero codeword has '+I.minWeight+' ones, which equals d<sub>min</sub>.':'<b>Not linear</b>: <span class="mono">'+I.counter[0]+' ⊕ '+I.counter[1]+' = '+I.counter[2]+'</span>, which is not a codeword. The weight shortcut does not apply.')+
      (I.linear?'<br>'+(I.cyclic?'<b>Cyclic</b> too: rotating any codeword gives a codeword.':'Not cyclic: <span class="mono">'+I.cycCounter[0]+'</span> rotated left is <span class="mono">'+I.cycCounter[1]+'</span>, not a codeword.'):'')+'</p>';
    o.innerHTML=h}
  inp.oninput=upd;host.querySelectorAll('[data-p]').forEach(function(b){b.onclick=function(){inp.value=PR[+b.dataset.p][1];upd()}});upd()}

/* ---------- 6. parity: five scenarios ---------- */
function m2_par5(host){m2_css();var sent='10111',rx=sent.split(''),L=['a<sub>3</sub>','a<sub>2</sub>','a<sub>1</sub>','a<sub>0</sub>','r<sub>0</sub>'];
  var SC=[['No error',[]],['One data bit',[2]],['Parity bit r0',[4]],['r0 and a3',[0,4]],['a3, a2, a1',[0,1,2]]];
  function draw(){var r=rx.join(''),s=m2_ones(r)%2,nf=m2_ones(m2_xor(sent,r)),t;
    t='Syndrome s<sub>0</sub> = '+r.split('').join(' + ')+' = '+m2_ones(r)+' → mod 2 = <b>'+s+'</b>. ';
    if(s)t+='Odd number of 1s, so the receiver <b>discards</b> it.'+(nf&&r.slice(0,4)===sent.slice(0,4)?' The data was actually fine, only the parity bit flipped, but the receiver cannot tell.':'');
    else t+=nf?'Even number of 1s, so the receiver <b>accepts</b> dataword <b class="mono">'+r.slice(0,4)+'</b>'+(r.slice(0,4)!==sent.slice(0,4)?', which is <b>wrong</b>. '+nf+' errors cancelled out.':'. ')+'':'Even, so the receiver <b>accepts</b> dataword <b class="mono">1011</b>. Correct.';
    host.innerHTML='<p class="lbl" style="margin:0 0 6px">Dataword 1011 sent as 10111 · received (tap to flip)</p>'+m2_bitsHTML(r,{lab:function(j){return L[j]},cls:function(j){return r[j]!==sent[j]?'flip':j===4?'par':''}})+
      '<div class="ctl" style="margin-top:12px">'+SC.map(function(x,k){return '<button data-s="'+k+'">'+x[0]+'</button>'}).join('')+'</div><p class="note" style="margin-top:10px">'+t+'</p>';
    host.querySelectorAll('.m2-b').forEach(function(b){b.onclick=function(){var j=+b.dataset.i;rx[j]=rx[j]==='1'?'0':'1';draw()}});
    host.querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){rx=sent.split('');SC[+b.dataset.s][1].forEach(function(j){rx[j]=rx[j]==='1'?'0':'1'});draw()}})}
  draw()}

/* ---------- 7. 2D parity ---------- */
var m2_P2D=['1100111','1011101','0111001','0101001'];
function m2_p2dBuild(rows){var M=rows.map(function(r){return (r+(m2_ones(r)%2)).split('')});var c=[];for(var j=0;j<M[0].length;j++){var s=0;M.forEach(function(r){s+=+r[j]});c.push(String(s%2))}M.push(c);return M}
function m2_p2dTable(M,o){o=o||{};var h='<div class="tbl"><table class="m2-g2">';
  M.forEach(function(row,i){h+='<tr'+(i===M.length-1&&o.parRow!==false?' class="pr"':'')+'>';row.forEach(function(b,j){var par=j===row.length-1||i===M.length-1,c=(o.cls&&o.cls(i,j))||(par?'par':'');
      h+='<td'+(j===row.length-1&&o.parCol!==false?' class="pc"':'')+'><button type="button" class="m2-b '+c+'" data-r="'+i+'" data-c="'+j+'"'+(o.lock?' disabled':'')+'>'+b+'</button></td>'});
    if(o.rowMk)h+='<td class="m2-mk" style="padding-left:6px">'+o.rowMk(i)+'</td>';h+='</tr>'});
  if(o.colMk){h+='<tr>';M[0].forEach(function(_,j){h+='<td class="m2-mk" style="text-align:center">'+o.colMk(j)+'</td>'});h+='</tr>'}
  return h+'</table></div>'}
function m2_p2dSteps(k){var M=m2_p2dBuild(m2_P2D);
  if(k===0)return m2_p2dTable(m2_P2D.map(function(r){return r.split('')}),{lock:true,parRow:false,parCol:false,cls:function(){return ''}});
  if(k===1)return m2_p2dTable(M.slice(0,4),{lock:true,parRow:false,cls:function(i,j){return j===7?'par':''}});
  return m2_p2dTable(M,{lock:true})}
function m2_p2d(host){m2_css();var S=m2_p2dBuild(m2_P2D),R=S.map(function(r){return r.slice()});
  var PS=[['1 error',[[1,2]]],['2 in a row',[[1,2],[1,5]]],['3 errors',[[0,1],[1,3],[2,3]]],['4 at corners',[[0,1],[0,4],[2,1],[2,4]]]];
  function draw(){var rf=R.map(function(r){return m2_ones(r.join(''))%2===1}),cf=R[0].map(function(_,j){var s=0;R.forEach(function(r){s+=+r[j]});return s%2===1});
    var nf=0;R.forEach(function(r,i){r.forEach(function(b,j){if(b!==S[i][j])nf++})});var nr=rf.filter(Boolean).length,nc=cf.filter(Boolean).length,t;
    if(!nr&&!nc)t=nf?'Every row and column passes, so the block is <b>accepted</b>. But '+nf+' bits are wrong: an <b>undetected</b> error. The flips cancel in pairs in every row and every column.':'Every row and column passes. Tap any bit, data or parity, to corrupt it.';
    else if(nr===1&&nc===1){var ri=rf.indexOf(true),ci=cf.indexOf(true);t='<b>Detected.</b> Exactly one row and one column fail. If a single bit is wrong, it must be where they cross: row '+(ri+1)+', column '+(ci+1)+', and the receiver could flip it back.'+(nf!==1?' <b>Careful:</b> here '+nf+' bits are wrong, so that "fix" would be wrong. 2D parity locates only a single error.':'')}
    else t='<b>Detected.</b> '+nr+' row'+(nr===1?'':'s')+' and '+nc+' column'+(nc===1?'':'s')+' fail. The receiver knows something is wrong but cannot pin down where.';
    host.innerHTML='<p class="lbl" style="margin:0 0 6px">Received block · last column and last row are parity · tap to flip</p>'+m2_p2dTable(R,{cls:function(i,j){return R[i][j]!==S[i][j]?'flip':(j===7||i===4?'par':'')},rowMk:function(i){return rf[i]?'<span class="no-t">✗</span>':''},colMk:function(j){return cf[j]?'<span class="no-t">✗</span>':''}})+
      '<div class="ctl" style="margin-top:12px">'+PS.map(function(p,k){return '<button data-ps="'+k+'">'+p[0]+'</button>'}).join('')+'<button data-ps="-1" class="ghost">Reset</button></div><p class="note" style="margin-top:10px">'+t+'</p>';
    host.querySelectorAll('.m2-b').forEach(function(b){b.onclick=function(){var i=+b.dataset.r,j=+b.dataset.c;R[i][j]=R[i][j]==='1'?'0':'1';draw()}});
    host.querySelectorAll('[data-ps]').forEach(function(b){b.onclick=function(){R=S.map(function(r){return r.slice()});var k=+b.dataset.ps;if(k>=0)PS[k][1].forEach(function(p){R[p[0]][p[1]]=R[p[0]][p[1]]==='1'?'0':'1'});draw()}})}
  draw()}

/* ---------- 8. cyclic test on Table 3.3 ---------- */
var m2_T33=['0000000','0001011','0010110','0011101','0100111','0101100','0110001','0111010','1000101','1001110','1010011','1011000','1100010','1101001','1110100','1111111'];
function m2_cyc(host){m2_css();var w='1011000',w2='0010110';
  function inT(x){return m2_T33.indexOf(x)>=0}
  function draw(){var x=m2_xor(w,w2);
    host.innerHTML='<div class="ctl"><span class="lbl">Codeword</span><select class="in" data-w style="max-width:180px">'+m2_T33.map(function(c){return '<option'+(c===w?' selected':'')+'>'+c+'</option>'}).join('')+'</select><button data-r="l">Rotate left</button><button data-r="r">Rotate right</button></div>'+
      '<p class="note" style="margin-top:10px">Current word <b class="mono">'+w+'</b>: '+(inT(w)?'<span class="ok-t">in the table</span> (dataword '+w.slice(0,4)+'). Rotate again, it never leaves the table.':'<span class="no-t">not in the table</span>.')+'</p>'+
      '<div class="ctl" style="margin-top:12px"><span class="lbl">Linear test: XOR it with</span><select class="in" data-w2 style="max-width:180px">'+m2_T33.map(function(c){return '<option'+(c===w2?' selected':'')+'>'+c+'</option>'}).join('')+'</select></div>'+
      '<p class="note" style="margin-top:10px"><span class="mono">'+w+' ⊕ '+w2+' = <b>'+x+'</b></span>, '+(inT(x)?'<span class="ok-t">also a codeword</span>.':'<span class="no-t">not a codeword</span>.')+'</p>';
    host.querySelector('[data-w]').onchange=function(){w=this.value;draw()};host.querySelector('[data-w2]').onchange=function(){w2=this.value;draw()};
    host.querySelectorAll('[data-r]').forEach(function(b){b.onclick=function(){w=b.dataset.r==='l'?w.slice(1)+w[0]:w[w.length-1]+w.slice(0,-1);draw()}})}
  draw()}

/* ---------- 9. CENTERPIECE: CRC division machine ---------- */
function m2_crcMachine(host){m2_css();
  var PR=[['Slide: 1001 ÷ 1011','1001','1011'],['B4: 101001111 ÷ 10111','101001111','10111'],['Short: 110101 ÷ 101','110101','101']];
  var st={d:'1001',g:'1011',mode:'watch',up:0,ph:'choose',done:false,rx:null,rxUp:0,msg:''};
  host.innerHTML='<div class="ctl"><span class="lbl">Problem</span><select class="in" data-p style="max-width:260px">'+PR.map(function(p,k){return '<option value="'+k+'">'+p[0]+'</option>'}).join('')+'<option value="custom" disabled>Your own or random</option></select><button data-rand>Random</button></div>'+
   '<div class="ctl" style="margin-top:8px"><input class="in" data-d placeholder="dataword" style="max-width:170px" aria-label="dataword"><input class="in" data-g placeholder="divisor" style="max-width:120px" aria-label="divisor"><button data-load>Use mine</button></div>'+
   '<div class="ctl" style="margin-top:12px" role="group" aria-label="Mode"><button data-mo="watch">1 · Watch it</button><button data-mo="you">2 · You do it</button><button data-mo="rx">3 · Receiver</button></div><div data-v style="margin-top:12px"></div>';
  var V=host.querySelector('[data-v]');
  function r(){return st.g.length-1}
  function dv(){return st.d+m2_zeros(r())}
  function D(){return m2_div(dv(),st.g)}
  function cw(){return st.d+D().rem}
  function load(d,g){st.d=d;st.g=g;st.up=0;st.ph='choose';st.rx=null;st.rxUp=0;st.msg='';st.cwOk=false;draw()}
  function head(){return '<p class="body" style="margin:0 0 10px">Dataword <b class="mono">'+st.d+'</b>, divisor <b class="mono">'+st.g+'</b> ('+st.g.length+' bits), so append <b>'+r()+'</b> zero'+(r()===1?'':'s')+': dividend <b class="mono">'+st.d+'<span style="color:var(--muted)">'+m2_zeros(r())+'</span></b>.</p>'}
  function finish(){var R=D().rem;return '<p class="note" style="margin-top:10px">Remainder <b class="mono">'+R+'</b>. Replace the appended zeros with it: codeword = '+st.d+' | '+R+' = <b class="mono">'+cw()+'</b>.</p><div class="ctl" style="margin-top:10px"><button data-send class="go">Send it to the receiver →</button></div>'}
  function draw(){
    host.querySelectorAll('[data-mo]').forEach(function(b){var on=b.dataset.mo===st.mode;b.setAttribute('aria-pressed',on);b.style.fontWeight=on?'700':'';b.style.borderColor=on?'var(--accent)':''});
    var k=st.d.length,h='';
    if(st.mode==='watch'){var Dd=D();
      h=head()+m2_divPre(dv(),st.g,st.up,{zerosAt:k,cur:true})+'<div class="ctl" style="margin-top:10px"><button data-w="back"'+(st.up?'':' disabled')+'>← Back</button><button data-w="step"'+(st.up<k?'':' disabled')+'>Step →</button><button data-w="all"'+(st.up<k?'':' disabled')+'>Run all</button><button data-w="reset" class="ghost">Reset</button><span class="muted">Step '+st.up+' of '+k+'</span></div>';
      h+=st.up===0?'<p class="note" style="margin-top:10px">The highlighted window is the first '+st.g.length+' bits, as many as the divisor. Press Step to divide.</p>':'<p class="note" style="margin-top:10px"><b>Step '+st.up+'.</b> '+m2_stepWhy(Dd.steps[st.up-1],st.g)+'</p>';
      if(st.up===k)h+=finish();}
    else if(st.mode==='you'){var Dy=D();h=head()+m2_divPre(dv(),st.g,st.up,{zerosAt:k,cur:true});
      if(st.up<k){var s=Dy.steps[st.up];
        if(st.ph==='choose')h+='<div class="body" style="margin-top:10px"><p>Step '+(st.up+1)+' of '+k+'. Your window is <b class="mono">'+s.cur+'</b>. What do you XOR it with?</p></div><div class="choice"><button data-c="g" class="mono">'+st.g+' (the divisor)</button><button data-c="z" class="mono">'+m2_zeros(r()+1)+'</button></div>';
        else h+='<div class="body" style="margin-top:10px"><p>Step '+(st.up+1)+' of '+k+'. XOR bit by bit: <b class="mono">'+s.cur+' ⊕ '+s.sub+'</b> = ?</p></div><div class="ctl"><input class="in" data-x placeholder="'+s.cur.length+' bits" inputmode="numeric" autocomplete="off" style="max-width:170px"><button data-a="x">Check</button><button data-a="show" class="ghost">Show me</button></div>';
        h+='<p class="note" data-fb style="margin-top:10px">'+st.msg+'</p>'}
      else{h+='<p class="note" style="margin-top:10px">'+st.msg+'</p>'+(st.cwOk?finish():'<div class="body" style="margin-top:10px"><p>Division done. Now build the codeword the sender transmits.</p></div><div class="ctl"><input class="in" data-cw placeholder="codeword" autocomplete="off" style="max-width:220px"><button data-a="cw">Check</button></div><p class="note" data-fb2 style="margin-top:10px"></p>')}}
    else{if(!st.rx)st.rx=cw().split('');var sent=cw(),rx=st.rx.join(''),Dr=m2_div(rx,st.g),fl=[];rx.split('').forEach(function(b,j){if(b!==sent[j])fl.push(j)});
      h='<p class="body" style="margin:0 0 8px">Sent codeword <b class="mono">'+sent+'</b>. The receiver divides what arrives by <b class="mono">'+st.g+'</b>, with nothing appended. Tap bits to corrupt them on the way.</p>'+
        m2_bitsHTML(rx,{gapAt:k,cls:function(j){return rx[j]!==sent[j]?'flip':j>=k?'par':''}})+
        '<div style="margin-top:12px">'+m2_divPre(rx,st.g,st.rxUp,{cur:true,flips:fl})+'</div><div class="ctl" style="margin-top:10px"><button data-rx="step"'+(st.rxUp<k?'':' disabled')+'>Divide step →</button><button data-rx="all"'+(st.rxUp<k?'':' disabled')+'>Divide all</button><button data-rx="clean" class="ghost">Undo corruption</button><button data-rx="miss">Find an error CRC misses</button></div>';
      if(st.rxUp>0&&st.rxUp<k)h+='<p class="note" style="margin-top:10px">'+m2_stepWhy(Dr.steps[st.rxUp-1],st.g,true)+'</p>';
      if(st.rxUp===k){var sy=Dr.rem,z=!/1/.test(sy),e=m2_xor(sent,rx);
        h+='<p class="note" style="margin-top:10px">Syndrome <b class="mono">'+sy+'</b>. '+(z?(fl.length?'All zeros, so the receiver <b>accepts</b> dataword <b class="mono">'+rx.slice(0,k)+'</b>, which is <b>wrong</b>. The error pattern <span class="mono">'+e+'</span> is itself a multiple of '+st.g+', so the division cannot see it. This is rare, and the right generator makes it rarer.':'All zeros, so the receiver <b>accepts</b> and keeps dataword <b class="mono">'+rx.slice(0,k)+'</b>.'):'Not all zeros, so something changed: the receiver <b>discards</b> the codeword.'+(fl.length===1?' One flipped bit was enough.':''))+'</p>'}
      else h+='<p class="muted" style="font-size:14px;margin:8px 0 0">Before dividing, predict: will the syndrome be zero?</p>'}
    V.innerHTML=h;bind()}
  function bind(){
    var q=function(s){return V.querySelector(s)};
    V.querySelectorAll('[data-w]').forEach(function(b){b.onclick=function(){var a=b.dataset.w,k=st.d.length;if(a==='back')st.up=Math.max(0,st.up-1);if(a==='step')st.up=Math.min(k,st.up+1);if(a==='all')st.up=k;if(a==='reset')st.up=0;draw()}});
    var sd=q('[data-send]');if(sd)sd.onclick=function(){st.mode='rx';st.rx=null;st.rxUp=0;draw()};
    V.querySelectorAll('[data-c]').forEach(function(b){b.onclick=function(){var s=D().steps[st.up],want=s.q==='1'?'g':'z';
      if(b.dataset.c===want){st.ph='xor';st.msg=s.q==='1'?'Right: the leftmost bit is 1, so the divisor goes in. Quotient bit 1.':'Right: the leftmost bit is 0, so the divisor does not go in. Quotient bit 0, use all zeros.';}
      else st.msg=lead(false,'Not that one.',s.q==='1'?'Look at the leftmost bit of the window. It is 1, so the divisor goes in, the same way 7 "goes into" a number that is big enough.':'The leftmost bit of the window is 0. The divisor starts with 1, so it does not go in. Use all zeros instead.');
      draw()}});
    var xi=q('[data-x]');if(xi){xi.focus({preventScroll:true});var chk=function(){var s=D().steps[st.up],v=m2_clean(xi.value),fb=q('[data-fb]');
        if(!m2_isBin(v)){fb.innerHTML='Type the result in 0s and 1s.';return}
        if(v===s.x||v===s.x.slice(1)){st.up++;st.ph='choose';st.msg=lead(true,'Right.',s.x+'. Drop the leading 0'+(s.next?' and bring down the next bit, '+s.nb+'. New window: <b class="mono">'+s.next+'</b>.':'. Nothing left to bring down, so <b class="mono">'+s.rem+'</b> is the remainder.'));draw();return}
        var or='',and='';for(var j=0;j<s.cur.length;j++){or+=(s.cur[j]==='1'||s.sub[j]==='1')?'1':'0';and+=(s.cur[j]==='1'&&s.sub[j]==='1')?'1':'0'}
        var ar=parseInt(s.cur,2)-parseInt(s.sub,2),ars=ar>=0?ar.toString(2):'';
        var m=v===s.next?'That is already the next window (result plus the brought-down bit). Type just the XOR of the two rows first.':v===or&&or!==s.x?'That looks like OR. In XOR, 1 ⊕ 1 = 0.':v===and?'That looks like AND. XOR gives 1 only where the two bits differ.':(ars&&(v===ars||v.replace(/^0+/,'')===ars)&&ars!==s.x.replace(/^0+/,''))?'That is ordinary subtraction with borrows. Mod-2 has no borrows: each column on its own, 1 − 1 = 0, 0 − 1 = 1.':v.length!==s.cur.length&&v.length!==s.cur.length-1?'The result has '+s.cur.length+' bits, one per column.':'Go column by column: same bits give 0, different bits give 1.';
        fb.innerHTML=lead(false,'Not yet.',m)};
      q('[data-a=x]').onclick=chk;xi.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();chk()}};
      q('[data-a=show]').onclick=function(){var s=D().steps[st.up];st.up++;st.ph='choose';st.msg='Shown: '+s.cur+' ⊕ '+s.sub+' = '+s.x+'.'+(s.next?' Bring down '+s.nb+': new window <b class="mono">'+s.next+'</b>.':' Remainder <b class="mono">'+s.rem+'</b>.');draw()}}
    var ci=q('[data-cw]');if(ci){var c2=function(){var v=m2_clean(ci.value),fb=q('[data-fb2]'),R=D().rem;
        if(v===cw()){st.cwOk=true;draw();return}
        fb.innerHTML=lead(false,'Not yet.',v===dv()?'That still has the zeros. Replace them with the remainder.':v===R?'That is just the remainder. The codeword is the dataword followed by the remainder.':v===st.d+st.g.slice(1)?'Use the remainder, not the divisor.':'Codeword = dataword, then the '+r()+'-bit remainder.')};
      q('[data-a=cw]').onclick=c2;ci.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();c2()}}}
    V.querySelectorAll('.m2-b').forEach(function(b){b.onclick=function(){var j=+b.dataset.i;st.rx[j]=st.rx[j]==='1'?'0':'1';draw()}});
    V.querySelectorAll('[data-rx]').forEach(function(b){b.onclick=function(){var a=b.dataset.rx,k=st.d.length;
      if(a==='step')st.rxUp=Math.min(k,st.rxUp+1);if(a==='all')st.rxUp=k;if(a==='clean'){st.rx=cw().split('');st.rxUp=0}
      if(a==='miss'){var n=cw().length,off=m2_rnd(n-st.g.length+1),e=m2_zeros(off)+st.g+m2_zeros(n-off-st.g.length);st.rx=m2_xor(cw(),e).split('');st.rxUp=k}
      draw()}})}
  host.querySelectorAll('[data-mo]').forEach(function(b){b.onclick=function(){st.mode=b.dataset.mo;st.msg='';if(st.mode==='you'){st.up=0;st.ph='choose';st.cwOk=false}if(st.mode==='watch')st.up=0;draw()}});
  var psel=host.querySelector('[data-p]');
  function markSel(d,g){var k=-1;PR.forEach(function(p,j){if(p[1]===d&&p[2]===g)k=j});psel.value=k>=0?String(k):'custom'}
  psel.onchange=function(){if(this.value==='custom')return;var p=PR[+this.value];load(p[1],p[2])};
  host.querySelector('[data-rand]').onclick=function(){var g=m2_pick(['1011','1101','10011','11001','101','111','10111']),d=m2_rbits(4+m2_rnd(5),true);markSel(d,g);load(d,g)};
  host.querySelector('[data-load]').onclick=function(){var d=m2_clean(host.querySelector('[data-d]').value),g=m2_clean(host.querySelector('[data-g]').value);
    try{DL.crc({dataword:d,divisor:g});if(d.length>14||g.length>9)throw new Error('Keep it to at most 14 dataword bits and 9 divisor bits so it fits on screen.');markSel(d,g);load(d,g)}catch(e){V.innerHTML='<p class="note">'+esc(e.message)+'</p>'}};
  draw()}

/* ---------- 10. polynomial converter ---------- */
function m2_polyStr(b){var n=b.length-1,t=[];b.split('').forEach(function(c,j){if(c==='1'){var p=n-j;t.push(p===0?'1':p===1?'x':'x<sup>'+p+'</sup>')}});return t.length?t.join(' + '):'0'}
function m2_parsePoly(s){s=String(s).toLowerCase().replace(/\s+/g,'').replace(/<sup>(\d+)<\/sup>/g,'^$1');if(!s)throw new Error('Type a polynomial like x^6 + x + 1.');
  var deg={},mx=0;s.split('+').forEach(function(t){var p;if(t==='1')p=0;else if(t==='x')p=1;else{var m=t.match(/^x\^?(\d+)$/);if(!m)throw new Error('I cannot read the term "'+t+'". Use terms like x^3, x or 1.');p=+m[1]}if(p>40)throw new Error('Degree too large.');deg[p]=(deg[p]||0)^1;if(p>mx)mx=p});
  var b='';for(var p=mx;p>=0;p--)b+=deg[p]?'1':'0';b=b.replace(/^0+(?=.)/,'');return b}
function m2_poly(host){
  host.innerHTML='<div class="ctl"><input class="in" data-i value="1000011" aria-label="bits or polynomial" style="max-width:300px"><span class="muted">bits or a polynomial</span></div><p class="note" data-o style="margin-top:10px"></p>';
  var o=host.querySelector('[data-o]');function upd(){var v=host.querySelector('[data-i]').value.trim();
    try{if(m2_isBin(m2_clean(v))){var b=m2_clean(v).replace(/^0+(?=.)/,'');o.innerHTML='<span class="mono">'+m2_clean(v)+'</span> = <b>'+m2_polyStr(b)+'</b>. Degree '+(b.length-1)+', so '+b.length+(b.length===1?' bit.':' bits.')+(b.length!==m2_clean(v).length?' <span class="muted">Leading zeros add no terms.</span>':'')}
      else{var bb=m2_parsePoly(v);o.innerHTML='<b>'+m2_polyStr(bb)+'</b> = <b class="mono">'+bb+'</b>. Each power from '+(bb.length-1)+' down to 0 gets a bit: 1 if the term is there, 0 if not.'+(/x(\^?\d+)?\+.*\bx\1\b/.test(v)?'':'')}}
    catch(e){o.innerHTML=esc(e.message)}}
  host.querySelector('[data-i]').oninput=upd;upd()}

/* ---------- 11. CRC generator performance ---------- */
function m2_perf(host){
  var PR=[['CRC-8','100000111'],['CRC-32','100000100110000010001110110110111'],['1100101','1100101'],['101','101'],['100','100'],['111','111']];
  host.innerHTML='<div class="ctl"><span class="lbl">Generator</span>'+PR.map(function(p,k){return '<button data-p="'+k+'">'+p[0]+'</button>'}).join('')+'</div><div class="ctl" style="margin-top:8px"><input class="in" data-g value="100000111" aria-label="generator bits" style="max-width:340px"><label class="lbl" for="m2pl">Burst length L</label><input class="in" id="m2pl" data-l value="9" inputmode="numeric" style="max-width:80px"></div><div class="note" data-o style="margin-top:10px"></div>';
  var o=host.querySelector('[data-o]');function upd(){var g=m2_clean(host.querySelector('[data-g]').value),L=parseInt(host.querySelector('[data-l]').value,10);
    try{var A=DL.crc_perf({generator:g,burst:isNaN(L)?undefined:L});
      var h='Polynomial: '+m2_polyStr(g)+' · degree <b>r = '+A.r+'</b><br>'+
        '<b>Single-bit errors:</b> '+(A.single?'always detected. It has more than one term and the x<sup>0</sup> coefficient is 1.':'<span class="no-t">not guaranteed</span>. '+A.singleWhy)+'<br>'+
        '<b>Odd number of errors:</b> '+(A.odd?'always detected. It has an even number of terms ('+m2_ones(g)+'), so it is divisible by x + 1.':'<span class="no-t">not guaranteed</span>. It has '+m2_ones(g)+(m2_ones(g)===1?' term':' terms')+', an odd number, so it is not divisible by x + 1.');
      if(A.burst)h+='<br><b>Burst of '+L+':</b> '+A.burst.text;o.innerHTML=h}catch(e){o.innerHTML=esc(e.message)}}
  host.querySelectorAll('input').forEach(function(e){e.oninput=upd});host.querySelectorAll('[data-p]').forEach(function(b){b.onclick=function(){host.querySelector('[data-g]').value=PR[+b.dataset.p][1];upd()}});upd()}

/* ---------- 12. checksum, sender and receiver ---------- */
function m2_wrapLines(items,bits){var M=(1<<bits)-1,s=0,L=[];items.forEach(function(x){s+=x});var f=function(x){return bits===16?'0x'+x.toString(16).toUpperCase():x+' = '+x.toString(2)};
  L.push('Sum = '+f(s));while(s>M){var left=Math.floor(s/(M+1)),right=s&M,ns=left+right;L.push('Wrap: '+(bits===16?'0x'+left.toString(16).toUpperCase()+' + 0x'+m2_hex4(right):left.toString(2)+' + '+m2_b4(right))+' = '+(bits===16?'0x'+(ns>M?ns.toString(16).toUpperCase():m2_hex4(ns)):(ns>M?ns.toString(2):m2_b4(ns)+' ('+ns+')')));s=ns}
  return {lines:L,sum:s,comp:(~s)&M}}
function m2_cks(host){m2_css();var mode=16,P={16:[0x3456,0xABCC,0x02BC,0xEEEE],4:[7,11,12,0,6]},rxv=null;
  function fmt(x){return mode===16?'0x'+m2_hex4(x):x+' ('+m2_b4(x)+')'}
  function parse(v){v=String(v).trim();var x=mode===16?parseInt(v.replace(/^0x/i,''),16):parseInt(v,10);var M=(1<<mode)-1;if(isNaN(x)||x<0||x>M||(mode===16?!/^(0x)?[0-9a-f]{1,4}$/i.test(v):!/^\d+$/.test(v)))return NaN;return x}
  function draw(){var it=P[mode],S=m2_wrapLines(it,mode),ck=S.comp;if(!rxv)rxv=it.concat([ck]).map(function(x){return mode===16?'0x'+m2_hex4(x):String(x)});
    var R=rxv.map(parse),bad=R.some(isNaN),h='<div class="ctl"><span class="lbl">Word size</span><button data-ws="16">16-bit (slide 38)</button><button data-ws="4">4-bit (slide 36)</button></div>';
    h+='<div class="m2-two" style="margin-top:12px"><div><p class="lbl" style="margin:0 0 6px">Sender</p><table class="plain mono-t"><tr><th>Item</th><th>Value</th></tr>'+it.map(function(x,j){return '<tr><td>'+(j+1)+'</td><td>'+fmt(x)+'</td></tr>'}).join('')+'<tr><td>Checksum</td><td><b>'+fmt(ck)+'</b></td></tr></table><pre class="code m2-div" style="margin-top:8px">'+S.lines.join('\n')+'\nComplement → '+(mode===16?'0x'+m2_hex4(ck):m2_b4(ck)+' ('+ck+')')+'</pre></div>';
    h+='<div><p class="lbl" style="margin:0 0 6px">Receiver · edit what arrived</p><div class="m2-fl">'+rxv.map(function(v,j){return '<div class="row"><label style="min-width:90px" for="m2ck'+j+'">'+(j<it.length?'Item '+(j+1):'Checksum')+'</label><input class="in" id="m2ck'+j+'" data-rx="'+j+'" value="'+esc(v)+'" style="max-width:140px'+(R[j]!==(j<it.length?it[j]:ck)&&!isNaN(R[j])?';border-color:var(--bad)':'')+'"></div>'}).join('')+'</div>';
    if(bad)h+='<p class="note" style="margin-top:8px">'+(mode===16?'Each value must be up to 4 hex digits.':'Each value must be a whole number from 0 to 15.')+'</p>';
    else{var Q=m2_wrapLines(R,mode),ok=Q.comp===0,changed=R.some(function(x,j){return x!==(j<it.length?it[j]:ck)});
      h+='<pre class="code m2-div" style="margin-top:8px">'+Q.lines.join('\n')+'\nComplement → '+(mode===16?'0x'+m2_hex4(Q.comp):m2_b4(Q.comp))+'</pre><p class="note" style="margin-top:8px">'+(ok?(changed?'Complement is 0, so the receiver <b>accepts</b>. But the data changed: an <b>undetected</b> error.':'Complement is 0, so the receiver <b>accepts</b>.'):'Complement is not 0, so the receiver <b>rejects</b> the data. Error detected.')+'</p>'}
    h+='</div></div><div class="ctl" style="margin-top:12px"><span class="lbl">Scenario</span><button data-sc="a">(a) No error</button><button data-sc="b">(b) One item changes</button><button data-sc="c">(c) Two changes cancel</button><button data-sc="s">Swap items 1 and 2</button></div>';
    host.innerHTML=h;
    host.querySelectorAll('[data-ws]').forEach(function(b){var on=+b.dataset.ws===mode;b.setAttribute('aria-pressed',on);b.style.fontWeight=on?'700':'';b.style.borderColor=on?'var(--accent)':'';b.onclick=function(){mode=+b.dataset.ws;rxv=null;draw()}});
    host.querySelectorAll('input[data-rx]').forEach(function(i){i.onchange=function(){rxv[+i.dataset.rx]=i.value;draw()}});
    host.querySelectorAll('[data-sc]').forEach(function(b){b.onclick=function(){var it=P[mode],ck=m2_wrapLines(it,mode).comp,a=it.concat([ck]),s=b.dataset.sc;
      if(mode===16){if(s==='b')a[1]=0xABCE;if(s==='c'){a[1]=0xABCE;a[2]=0x02BA}}else{if(s==='b')a[1]=12;if(s==='c'){a[1]=12;a[2]=11}}
      if(s==='s'){var t=a[0];a[0]=a[1];a[1]=t}
      rxv=a.map(function(x){return mode===16?'0x'+m2_hex4(x):String(x)});draw()}})}
  draw()}

/* ---------- 13. Hamming code ---------- */
function m2_hamR(m){var r=0;while(Math.pow(2,r)<m+r+1)r++;return r}
function m2_hamEnc(data){var m=data.length,r=m2_hamR(m),n=m+r,b={},it=0,p;
  for(p=n;p>=1;p--){if((p&(p-1))===0)b[p]=null;else b[p]=+data[it++]}
  var cov={};for(var i=0;i<r;i++){var q=1<<i,s=0,ps=[];for(p=1;p<=n;p++)if((p&q)&&p!==q){s+=b[p];ps.push(p)}b[q]=s%2;cov[q]={pos:ps,ones:s,bit:s%2}}
  var cwd='';for(p=n;p>=1;p--)cwd+=b[p];return {m:m,r:r,n:n,codeword:cwd,cover:cov}}
function m2_hamChk(rx){var n=rx.length,b={},p,s=0,checks=[];for(var j=0;j<n;j++)b[n-j]=+rx[j];
  for(var q=1;q<=n;q<<=1){var ps=[],o=0;for(p=1;p<=n;p++)if(p&q){ps.push(p);o+=b[p]}checks.push({p:q,pos:ps,ones:o,fail:o%2===1});if(o%2)s|=q}
  var corr=null;if(s>0&&s<=n){corr=rx.split('');corr[n-s]=corr[n-s]==='1'?'0':'1';corr=corr.join('')}
  var data='',src=corr||rx;for(p=n;p>=1;p--)if(p&(p-1))data+=src[n-p];
  return {syndrome:s,checks:checks,position:s,corrected:corr,data:data,outside:s>n}}
function m2_hamRow(cw,o){o=o||{};var n=cw.length;return m2_bitsHTML(cw,{lock:o.lock,lab:function(j){return n-j},cls:function(j){var p=n-j;return (o.cls&&o.cls(p))||(((p&(p-1))===0)?'par':'')}})}
function m2_hamSend(k){var E=m2_hamEnc('1001101'),cw=E.codeword,n=11;var order=[1,2,4,8];
  var cur=cw.split('').map(function(c,j){var p=n-j;if((p&(p-1))===0){var idx=order.indexOf(p);return idx<k?c:'·'}return c}).join('');
  return m2_hamRow(cur,{lock:true,cls:function(p){return k>0&&k<=4&&p===order[k-1]?'on':(k>0&&k<=4&&E.cover[order[k-1]].pos.indexOf(p)>=0?'ok':((p&(p-1))===0?'par':''))}})}
function m2_hamRecv(k){var rx='10010100101',C=m2_hamChk(rx),ch=C.checks;
  if(k<4){var c=ch[k];return m2_hamRow(rx,{lock:true,cls:function(p){return c.pos.indexOf(p)>=0?'on':'dim'}})+'<p class="mono" style="margin:8px 0 0">P'+c.p+': positions '+c.pos.join(', ')+' hold '+c.ones+(c.ones===1?' one':' ones')+' → '+(c.fail?'odd, <b>fails → 1</b>':'even, <b>passes → 0</b>')+'</p>'}
  return m2_hamRow(C.corrected,{lock:true,cls:function(p){return p===7?'ok':''}})+'<p class="mono" style="margin:8px 0 0">Syndrome P8 P4 P2 P1 = 0111 = 7 → flip bit 7 → '+C.corrected+'</p>'}
function m2_hamCov(host){m2_css();var sel=1;
  function draw(){var pos=[];for(var p=11;p>=1;p--)pos.push(p);
    var h='<div class="ctl"><span class="lbl">Parity bit</span>'+[1,2,4,8].map(function(q){return '<button data-q="'+q+'" aria-pressed="'+(q===sel)+'" style="'+(q===sel?'border-color:var(--accent);font-weight:700':'')+'">r<sub>'+q+'</sub></button>'}).join('')+'</div>';
    h+='<div class="tbl" style="margin-top:12px"><table class="plain m2-tbl"><tr><th>Position</th>'+pos.map(function(p){return '<td class="mono"'+((p&sel)?' style="background:var(--accent-soft);font-weight:700"':'')+'>'+p+'</td>'}).join('')+'</tr><tr><th>Binary</th>'+pos.map(function(p){var b=('0000'+p.toString(2)).slice(-4),i=3-Math.log2(sel);return '<td class="mono" style="font-size:13px">'+b.slice(0,i)+'<b'+((p&sel)?' style="color:var(--accent)"':'')+'>'+b[i]+'</b>'+b.slice(i+1)+'</td>'}).join('')+'</tr><tr><th>Holds</th>'+pos.map(function(p){return '<td class="mono">'+((p&(p-1))===0?'r<sub>'+p+'</sub>':'d')+'</td>'}).join('')+'</tr></table></div>';
    var cov=[];for(var p=1;p<=11;p++)if(p&sel)cov.push(p);
    h+='<p class="note" style="margin-top:10px">r<sub>'+sel+'</sub> checks every position whose binary has a 1 in the <b>'+sel+'s</b> place: <b>'+cov.join(', ')+'</b>. It is set so those positions hold an even number of 1s.</p>';
    host.innerHTML=h;host.querySelectorAll('[data-q]').forEach(function(b){b.onclick=function(){sel=+b.dataset.q;draw()}})}
  draw()}
function m2_hamCalc(host){host.innerHTML='<div class="ctl"><label class="lbl" for="m2hm">Data bits m</label><input class="in" id="m2hm" value="10" inputmode="numeric" style="max-width:90px"></div><p class="note" data-o style="margin-top:10px"></p>';
  function upd(){var m=parseInt(host.querySelector('#m2hm').value,10),o=host.querySelector('[data-o]');if(!(m>=1&&m<=500)){o.innerHTML='Type a whole number of data bits, 1 to 500.';return}
    var L=[],r=1;for(;;r++){var ok=Math.pow(2,r)>=m+r+1;L.push('r = '+r+': 2<sup>'+r+'</sup> = '+Math.pow(2,r)+' ≥ '+m+' + '+r+' + 1 = '+(m+r+1)+'? '+(ok?'<span class="ok-t">yes</span>':'no'));if(ok)break}
    if(L.length>4)L=L.slice(0,1).concat(['…']).concat(L.slice(-2));
    o.innerHTML=L.join('<br>')+'<br>So <b>r = '+r+'</b> parity bits, and the codeword has <b>'+(m+r)+'</b> bits.'}
  host.querySelector('input').oninput=upd;upd()}
function m2_ham(host){m2_css();var data='1001101',E=m2_hamEnc(data),rx=E.codeword.split('');
  function draw(){var r=rx.join(''),C=m2_hamChk(r),n=r.length,fl=[];r.split('').forEach(function(b,j){if(b!==E.codeword[j])fl.push(n-j)});
    var h='<div class="ctl"><label class="lbl" for="m2hd">Dataword</label><input class="in" id="m2hd" value="'+data+'" style="max-width:200px" autocomplete="off"><button data-enc>Encode</button></div>';
    h+='<p class="body" style="margin:10px 0 6px">m = '+E.m+', so r = '+E.r+' and n = '+E.n+'. Sent codeword <b class="mono">'+E.codeword+'</b>. Parity positions are tinted. <b>Tap any bit to corrupt it.</b></p>'+
      m2_hamRow(r,{cls:function(p){return r[n-p]!==E.codeword[n-p]?'flip':''}});
    h+='<div class="tbl" style="margin-top:12px"><table class="plain m2-tbl"><tr><th>Check</th><th>Positions</th><th>1s</th><th>Result</th></tr>'+C.checks.map(function(c){return '<tr><td>P'+c.p+'</td><td class="mono" style="white-space:normal">'+c.pos.join(', ')+'</td><td>'+c.ones+'</td><td>'+(c.fail?'<span class="no-t">fails → 1</span>':'passes → 0')+'</td></tr>'}).join('')+'</table></div>';
    var sb=C.checks.slice().reverse().map(function(c){return c.fail?1:0}).join(''),t='Syndrome ('+C.checks.slice().reverse().map(function(c){return 'P'+c.p}).join(' ')+') = <b class="mono">'+sb+'</b> = <b>'+C.syndrome+'</b>. ';
    if(C.syndrome===0)t+=fl.length?'Zero, so the receiver thinks there is no error, but '+fl.length+' bits are wrong.':'Zero: no error. Data = <b class="mono">'+C.data+'</b>.';
    else if(C.outside)t+='Position '+C.syndrome+' does not exist in an '+n+'-bit codeword, so there must be more than one error. Detected, but not correctable.';
    else{t+='The receiver flips bit '+C.syndrome+' → <b class="mono">'+C.corrected+'</b>, data <b class="mono">'+C.data+'</b>. ';t+=fl.length===1?'<span class="ok-t">Correct fix.</span>':'<b>Wrong fix:</b> '+fl.length+' bits were corrupted ('+fl.join(' and ')+'). With d<sub>min</sub> = 3, Hamming corrects only one error.'}
    h+='<p class="note" style="margin-top:10px">'+t+'</p>';host.innerHTML=h;
    host.querySelector('[data-enc]').onclick=function(){var v=m2_clean(host.querySelector('#m2hd').value);if(!m2_isBin(v)||v.length>11){host.querySelector('.body').innerHTML='Type 1 to 11 data bits.';return}data=v;E=m2_hamEnc(v);rx=E.codeword.split('');draw()};
    host.querySelector('#m2hd').onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();host.querySelector('[data-enc]').click()}};
    host.querySelectorAll('.m2-b').forEach(function(b){b.onclick=function(){var j=+b.dataset.i;rx[j]=rx[j]==='1'?'0':'1';draw()}})}
  draw()}

/* ===================== Module 2 drills (freshly generated problems) ===================== */
function m2_prob(v){var s=String(v==null?'':v).replace(/,/g,'').replace(/\s+/g,''),m;if(/%$/.test(s)){var x=m2_num(s.slice(0,-1));return isNaN(x)?NaN:x/100}if((m=s.match(/^([^/]+)\/([^/]+)$/))){var a=m2_num(m[1]),b=m2_num(m[2]);return isNaN(a)||isNaN(b)||b===0?NaN:a/b}return m2_num(s)}
function m2_num(v){var s=String(v==null?'':v).toLowerCase().replace(/,/g,'').replace(/bits?|bytes?/g,'').trim();if(!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/.test(s))return NaN;return parseFloat(s)}
function m2_drill(host,cats){m2_css();var cat=cats[0].k,p=null;
  host.innerHTML=(cats.length>1?'<div class="ctl"><span class="lbl">Problem type</span>'+cats.map(function(c){return '<button data-c="'+c.k+'">'+c.label+'</button>'}).join('')+'</div>':'')+'<div data-q style="margin-top:12px"></div><div class="ctl" style="margin-top:12px"><button data-new>New problem</button></div>';
  var A=host.querySelector('[data-q]');
  function show(){host.querySelectorAll('[data-c]').forEach(function(b){var on=b.dataset.c===cat;b.setAttribute('aria-pressed',on);b.style.fontWeight=on?'700':'';b.style.borderColor=on?'var(--accent)':''});
    p=cats.filter(function(c){return c.k===cat})[0].gen();
    var h='<div class="body">'+p.text+'</div><div class="m2-fl" style="margin-top:10px">';
    p.fields.forEach(function(f,k){var id=host.id+'-d'+k;h+='<div class="row"><label for="'+id+'">'+f.label+'</label>'+(f.sel?'<select class="in" id="'+id+'" data-f="'+k+'"><option value="">Choose…</option>'+f.sel.map(function(x,j){return '<option value="'+j+'">'+x+'</option>'}).join('')+'</select>':'<input class="in" id="'+id+'" data-f="'+k+'" autocomplete="off" spellcheck="false" placeholder="'+esc(f.ph||'')+'">')+'<span class="m2-mk" data-m="'+k+'"></span></div>'});
    h+='</div><div class="ctl" style="margin-top:12px"><button data-a="chk">Check</button><button data-a="work" class="ghost">Show working</button></div><div class="note" data-fb style="margin-top:12px"></div>';
    A.innerHTML=h;var fb=A.querySelector('[data-fb]');
    function chk(){var all=true,any=false,msg=[];p.fields.forEach(function(f,k){var el=A.querySelector('[data-f="'+k+'"]'),v=el.value.trim(),mk=A.querySelector('[data-m="'+k+'"]');
        if(v===''){all=false;mk.innerHTML='';return}any=true;var ok=f.sel?(+v===f.a):f.ok(v);mk.innerHTML=ok?'<span class="ok-t">✓</span>':'<span class="no-t">✗</span>';
        if(!ok){all=false;var hm=f.hint&&f.hint(v);if(hm)msg.push(hm)}});
      if(!any){fb.innerHTML='<span class="muted">Type an answer first.</span>';return}
      fb.innerHTML=all?lead(true,'Right.',p.done||''):lead(false,'Not yet.',msg.length?msg.join(' '):'Check the ones marked ✗, or open the working.')}
    A.querySelector('[data-a=chk]').onclick=chk;A.querySelectorAll('input').forEach(function(i){i.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();chk()}}});
    A.querySelector('[data-a=work]').onclick=function(){fb.innerHTML='<b>Working</b><br>'+p.working}}
  host.querySelectorAll('[data-c]').forEach(function(b){b.onclick=function(){cat=b.dataset.c;show()}});
  host.querySelector('[data-new]').onclick=show;show()}

/* pure generators (also used by the self-test) */
var m2_GEN={
  burst:function(){var R=[[1200,'1200 bps'],[2400,'2400 bps'],[9600,'9600 bps'],[56000,'56 kbps'],[1e6,'1 Mbps'],[1e7,'10 Mbps'],[1e8,'100 Mbps'],[1e9,'1 Gbps']],T=[[1,'1 ms'],[2,'2 ms'],[5,'5 ms'],[10,'10 ms'],[0.5,'0.5 ms'],[0.1,'100 µs'],[0.02,'20 µs']],r,t,b;
    do{r=m2_pick(R);t=m2_pick(T);b=Math.round(r[0]*t[0])/1000}while(!(b>=1&&Math.abs(b-Math.round(b))<1e-9));b=Math.round(b);
    return {text:'<p>A noise burst lasts <b>'+t[1]+'</b> on a link running at <b>'+r[1]+'</b>. What is the maximum number of bits it can corrupt?</p>',
      fields:[{label:'Bits corrupted',ph:'bits',ok:function(v){return Math.abs(m2_num(v)-b)<1e-6},hint:function(v){var x=m2_num(v);if(Math.abs(x-b*1000)<1e-6||Math.abs(x*1000-b)<1e-6)return 'Off by 1000: convert the time to seconds (1 ms = 0.001 s, 1 µs = 0.000001 s) and the rate to bits per second.';if(Math.abs(x*8-b)<1e-6)return 'That is in bytes. The question asks for bits.';return ''}}],
      ans:b,working:'bits = rate × duration = '+r[0].toLocaleString('en-US')+' bits/s × '+(t[0]/1000)+' s = <b>'+b.toLocaleString('en-US')+' bits</b>'}},
  parBit:function(){var ev=Math.random()<.6,d=m2_rbits(m2_pick([7,8]),false),o=m2_ones(d),p=ev?o%2:(o+1)%2;
    return {text:'<p>Using <b>'+(ev?'even':'odd')+' parity</b>, find the parity bit for the data <b class="mono">'+d+'</b>.</p>',
      fields:[{label:'Parity bit',ph:'0 or 1',ok:function(v){return m2_clean(v)===String(p)},hint:function(v){return m2_clean(v)===String(1-p)?(ev?'With even parity the whole codeword, data plus parity, must have an even number of 1s.':'That is the even-parity bit. Odd parity makes the total number of 1s odd.'):''}}],
      ans:p,working:'The data has <b>'+o+'</b> ones. '+(ev?'Even':'Odd')+' parity needs the total to be '+(ev?'even':'odd')+', so the parity bit is <b>'+p+'</b> and the codeword is <span class="mono">'+d+p+'</span>.'}},
  parRx:function(){var ev=Math.random()<.6,d=m2_rbits(7,false),o=m2_ones(d),p=ev?o%2:(o+1)%2,c=(d+p).split(''),nf=m2_pick([0,1,1,2]);var idx=[0,1,2,3,4,5,6,7].sort(function(){return Math.random()-.5}).slice(0,nf);idx.forEach(function(j){c[j]=c[j]==='1'?'0':'1'});c=c.join('');
    var ones=m2_ones(c),okp=ev?ones%2===0:ones%2===1;
    return {text:'<p>A receiver uses <b>'+(ev?'even':'odd')+' parity</b> on 8-bit codewords (7 data bits, then the parity bit). It receives <b class="mono">'+c+'</b>. What does it do?</p>',
      fields:[{label:'Receiver',sel:['Accepts it','Discards it'],a:okp?0:1}],
      ans:okp?'accept':'discard',working:'The codeword has <b>'+ones+'</b> ones, which is '+(ones%2?'odd':'even')+'. With '+(ev?'even':'odd')+' parity that '+(okp?'passes, so it is <b>accepted</b>.':'fails, so it is <b>discarded</b>.')+(nf===2&&okp?' (In fact 2 bits were flipped here, and parity cannot see an even number of errors.)':'')}},
  hdPair:function(){var n=5+m2_rnd(4),a=m2_rbits(n,false),b=m2_rbits(n,false),x=m2_xor(a,b),d=m2_ones(x);
    return {text:'<p>Find the Hamming distance <b class="mono">d('+a+', '+b+')</b>.</p>',fields:[{label:'d',ph:'number',ok:function(v){return m2_num(v)===d},hint:function(v){return m2_num(v)===n-d?'You counted the positions where they <b>agree</b>. Count where they differ.':''}}],
      ans:d,working:'<span class="mono">'+a+' ⊕ '+b+' = '+x+'</span>, which has <b>'+d+'</b> ones, so d = <b>'+d+'</b>.'}},
  hdCode:function(){var n=5+m2_rnd(2),c={},w=[];while(w.length<4){var x=m2_rbits(n,false);if(!c[x]){c[x]=1;w.push(x)}}var I=m2_codeInfo(w);
    return {text:'<p>A code has these four codewords: <b class="mono">'+w.join(', ')+'</b>. Find d<sub>min</sub>, how many errors it is guaranteed to detect, and how many it is guaranteed to correct.</p>',
      fields:[{label:'d<sub>min</sub>',ph:'number',ok:function(v){return m2_num(v)===I.dmin}},{label:'Detects up to s =',ph:'errors',ok:function(v){return m2_num(v)===I.detect},hint:function(v){return m2_num(v)===I.dmin?'d<sub>min</sub> = s + 1, so s = d<sub>min</sub> − 1.':''}},{label:'Corrects up to t =',ph:'errors',ok:function(v){return m2_num(v)===I.correct},hint:function(v){return m2_num(v)!==I.correct?'d<sub>min</sub> = 2t + 1, so t = (d<sub>min</sub> − 1) / 2, rounded down.':''}}],
      ans:[I.dmin,I.detect,I.correct],working:I.pairs.map(function(p){return 'd('+w[p[0]]+', '+w[p[1]]+') = '+p[2]}).join('<br>')+'<br>Smallest: <b>d<sub>min</sub> = '+I.dmin+'</b>. Detect s = d<sub>min</sub> − 1 = <b>'+I.detect+'</b>. Correct t = ⌊(d<sub>min</sub> − 1)/2⌋ = <b>'+I.correct+'</b>.'}},
  crcTx:function(){var g=m2_pick(['1011','1101','10011','11001','111','101','1001']),d=m2_rbits(4+m2_rnd(4),true),r=g.length-1,R=DL.crc({dataword:d,divisor:g});
    return {text:'<p>Dataword <b class="mono">'+d+'</b>, divisor <b class="mono">'+g+'</b>. Find the CRC remainder and the codeword the sender transmits.</p>',
      fields:[{label:'Remainder',ph:r+' bits',ok:function(v){return m2_clean(v)===R.remainder},hint:function(v){v=m2_clean(v);if(v.length!==r)return 'The remainder always has '+r+' bits, one fewer than the divisor (keep leading zeros).';if(d.length>=g.length&&v===m2_div(d,g).rem)return 'You divided the dataword alone. First append '+r+' zeros.';return ''}},
        {label:'Codeword',ph:(d.length+r)+' bits',ok:function(v){return m2_clean(v)===R.codeword},hint:function(v){v=m2_clean(v);return v===R.dividend?'That still ends in zeros. Swap them for the remainder.':''}}],
      ans:[R.remainder,R.codeword],working:'Append '+r+' zeros: '+R.dividend+'.'+m2_divPre(R.dividend,g,d.length,{zerosAt:d.length})+'Remainder <b>'+R.remainder+'</b>, codeword <b>'+d+' | '+R.remainder+' = '+R.codeword+'</b>.'}},
  crcRx:function(){var g=m2_pick(['1011','1101','10011','111','101']),d=m2_rbits(4+m2_rnd(3),true),c=DL.crc({dataword:d,divisor:g}).codeword.split(''),nf=m2_pick([0,1,1,2]);
    var idx=c.map(function(_,j){return j}).sort(function(){return Math.random()-.5}).slice(0,nf);idx.forEach(function(j){c[j]=c[j]==='1'?'0':'1'});c=c.join('');var K=DL.crc_check({codeword:c,divisor:g});
    return {text:'<p>A receiver uses divisor <b class="mono">'+g+'</b> and receives <b class="mono">'+c+'</b>. Find the syndrome. Does it accept the dataword?</p>',
      fields:[{label:'Syndrome',ph:(g.length-1)+' bits',ok:function(v){return m2_clean(v)===K.syndrome},hint:function(v){return m2_clean(v).length!==g.length-1?'The syndrome has '+(g.length-1)+' bits. The receiver does not append zeros.':''}},{label:'Receiver',sel:['Accepts','Discards'],a:K.accept?0:1}],
      ans:[K.syndrome,K.accept?'accept':'discard'],working:m2_divPre(c,g,c.length-g.length+1,{})+'Syndrome <b>'+K.syndrome+'</b>: '+(K.accept?'all zeros, so it <b>accepts</b> dataword '+K.dataword+'.':'not zero, so it <b>discards</b>.')+(nf&&K.accept?' (Bits were flipped, but the error pattern is a multiple of the divisor, so it slipped through.)':'')}},
  ck4:function(){var it=[];for(var i=0;i<4+m2_rnd(2);i++)it.push(m2_rnd(16));var W=m2_wrapLines(it,4),c=W.comp,s=0;it.forEach(function(x){s+=x});
    var nv=function(v){v=m2_clean(v);return /^[01]{4}$/.test(v)?parseInt(v,2):m2_num(v)};
    return {text:'<p>A sender uses the traditional checksum with <b>4-bit</b> words, like slide 36. The data is <b>'+it.join(', ')+'</b>. What checksum does it send? (Decimal or 4-bit binary.)</p>',
      fields:[{label:'Checksum',ph:'e.g. 9 or 1001',ok:function(v){return nv(v)===c},hint:function(v){var x=nv(v);if(x===W.sum)return 'That is the wrapped sum. The checksum is its <b>complement</b> (flip every bit).';if(x===15-(s%16)&&x!==c)return 'You dropped the carry. The extra bits on the left must be <b>wrapped</b> and added back in.';if(x===s%16)return 'Wrap the carry back in, then complement.';return ''}}],
      ans:c,working:W.lines.join('<br>')+'<br>Complement of '+m2_b4(W.sum)+' = <b>'+m2_b4(c)+' ('+c+')</b>'}},
  ck16:function(){var it=[];for(var i=0;i<3;i++)it.push(m2_rnd(65536));var W=m2_wrapLines(it,16),c=W.comp;
    var nv=function(v){var s=String(v).trim().replace(/^0x/i,'');return /^[0-9a-f]{1,4}$/i.test(s)?parseInt(s,16):NaN};
    return {text:'<p>16-bit traditional checksum. The data items are <b class="mono">'+it.map(function(x){return '0x'+m2_hex4(x)}).join(', ')+'</b>. What checksum is sent (hex)?</p>',
      fields:[{label:'Checksum',ph:'e.g. 0x2E32',ok:function(v){return nv(v)===c},hint:function(v){var x=nv(v);if(x===W.sum)return 'That is the wrapped sum. Now complement it: each hex digit d becomes F − d.';return ''}}],
      ans:'0x'+m2_hex4(c),working:W.lines.join('<br>')+'<br>Complement of 0x'+m2_hex4(W.sum)+' = <b>0x'+m2_hex4(c)+'</b> (each digit d → F − d)'}},
  ckRx:function(){var it=[];for(var i=0;i<4;i++)it.push(m2_rnd(16));var ck=m2_wrapLines(it,4).comp,rx=it.concat([ck]);var ch=Math.random()<.5;
    if(ch){var j=m2_rnd(4),d=1+m2_rnd(4);rx[j]=(rx[j]+d)%16}var W=m2_wrapLines(rx,4),ok=W.comp===0;
    return {text:'<p>4-bit traditional checksum. The receiver gets the data <b>'+rx.slice(0,4).join(', ')+'</b> and the checksum <b>'+rx[4]+'</b>. Add all five, wrap, complement. What is the result, and does it accept?</p>',
      fields:[{label:'Complement of the sum',ph:'decimal',ok:function(v){var s=m2_clean(v);var x=/^[01]{4}$/.test(s)?parseInt(s,2):m2_num(v);return x===W.comp},hint:function(v){return m2_num(v)===W.sum?'That is the wrapped sum before complementing.':''}},{label:'Receiver',sel:['Accepts','Rejects'],a:ok?0:1}],
      ans:[W.comp,ok?'accept':'reject'],working:W.lines.join('<br>')+'<br>Complement = <b>'+W.comp+'</b> → '+(ok?'0, so <b>accept</b>.':'not 0, so <b>reject</b>.')}},
  hamSize:function(){var m=2+m2_rnd(40),r=m2_hamR(m);
    return {text:'<p>A Hamming code must protect <b>'+m+'</b> data bits. How many parity bits r does it need, and how long is the codeword?</p>',
      fields:[{label:'r',ph:'parity bits',ok:function(v){return m2_num(v)===r},hint:function(v){var x=m2_num(v);return x===r-1?'Check 2<sup>r</sup> ≥ m + r + 1 with that r. It falls short.':''}},{label:'Codeword length',ph:'bits',ok:function(v){return m2_num(v)===m+r}}],
      ans:[r,m+r],working:'Try r = '+(r-1)+': 2<sup>'+(r-1)+'</sup> = '+Math.pow(2,r-1)+' vs '+m+' + '+(r-1)+' + 1 = '+(m+r)+' → too small.<br>r = '+r+': 2<sup>'+r+'</sup> = '+Math.pow(2,r)+' ≥ '+(m+r+1)+' ✓<br>So <b>r = '+r+'</b> and the codeword has '+m+' + '+r+' = <b>'+(m+r)+'</b> bits.'}},
  hamFix:function(){var d=m2_rbits(4,false),E=m2_hamEnc(d),c=E.codeword.split(''),pos=Math.random()<.85?1+m2_rnd(7):0;if(pos)c[7-pos]=c[7-pos]==='1'?'0':'1';c=c.join('');var C=m2_hamChk(c);
    return {text:'<p>Hamming code with m = 4 (positions 7 to 1, written left to right, parity at 1, 2, 4, even parity). Received <b class="mono">'+c+'</b>. Which position is in error? Type 0 if none.</p>',
      fields:[{label:'Error position',ph:'0 to 7',ok:function(v){return m2_num(v)===C.syndrome},hint:function(v){var x=m2_num(v);if(x>=1&&x<=7&&parseInt(('000'+x.toString(2)).slice(-3).split('').reverse().join(''),2)===C.syndrome)return 'You read the syndrome backwards. It is P4 P2 P1, with P4 as the most significant bit.';if(x===8-C.syndrome)return 'Positions are numbered from the <b>right</b>: the rightmost bit is position 1.';return ''}}],
      ans:C.syndrome,working:C.checks.map(function(k){return 'P'+k.p+': positions '+k.pos.join(', ')+' → '+k.ones+' ones → '+(k.fail?'1':'0')}).join('<br>')+'<br>Syndrome P4 P2 P1 = <b>'+C.checks.slice().reverse().map(function(k){return k.fail?1:0}).join('')+' = '+C.syndrome+'</b>'+(C.syndrome?' → flip position '+C.syndrome+': '+C.corrected+'.':': no error.')}}
};
function m2_drillBurst(h){m2_drill(h,[{k:'b',label:'Burst',gen:m2_GEN.burst}])}
function m2_drillParity(h){m2_drill(h,[{k:'bit',label:'Find the parity bit',gen:m2_GEN.parBit},{k:'rx',label:'Accept or discard',gen:m2_GEN.parRx}])}
function m2_drillHD(h){m2_drill(h,[{k:'pair',label:'Distance of a pair',gen:m2_GEN.hdPair},{k:'code',label:'d<sub>min</sub> of a code',gen:m2_GEN.hdCode}])}
function m2_drillCRC(h){m2_drill(h,[{k:'tx',label:'Sender',gen:m2_GEN.crcTx},{k:'rx',label:'Receiver',gen:m2_GEN.crcRx}])}
function m2_drillCks(h){m2_drill(h,[{k:'c4',label:'4-bit sender',gen:m2_GEN.ck4},{k:'c16',label:'16-bit sender',gen:m2_GEN.ck16},{k:'rx',label:'Receiver',gen:m2_GEN.ckRx}])}
function m2_drillHam(h){m2_drill(h,[{k:'size',label:'How many parity bits',gen:m2_GEN.hamSize},{k:'fix',label:'Find the bad bit',gen:m2_GEN.hamFix}])}

/* ===================== Module 2 hooks ===================== */
function m2_el(id){return document.getElementById(id)}
function m2_sp1(id,s){var h=m2_el(id);h.classList.add('only-last');stepPlayer(h,s.steps)}
Object.assign(AFTER,{
  m2_burstrow:function(){m2_burstRow(m2_el('m2-burstrow'))},
  m2_burst:function(){m2_burstCalc(m2_el('m2-burstcalc'));m2_fields(m2_el('m2-b1'),{prompt:'<p><b>B1.</b> What is the maximum number of bits a <b>2-ms</b> burst of noise can corrupt at each rate?</p>',
    fields:[{label:'1500 bps',ans:['3'],norm:'num',ph:'bits',hints:[{match:function(v){return m2_num(v)===3000},msg:'2 ms is 0.002 s, not 2 s.'}]},{label:'12 kbps',ans:['24'],norm:'num',ph:'bits'},{label:'100 kbps',ans:['200'],norm:'num',ph:'bits'},{label:'100 Mbps',ans:['200000'],norm:'num',ph:'bits',hints:[{match:function(v){return m2_num(v)===200},msg:'100 Mbps is 100,000,000 bits/s, a thousand times 100 kbps.'}]}],
    why:'bits = rate × 0.002 s. Same noise, far more damage at high speed: 3, 24, 200 and 200,000 bits.'})},
  m2_dburst:function(){m2_drillBurst(m2_el('m2-dburst'))},
  m2_cases:function(){predict(m2_el('m2-cases'),{q:'<p>A receiver must <b>correct</b> errors in an 8-bit dataword. If exactly <b>two</b> bits are corrupted, how many different possibilities does it have to tell apart?</p>',options:['16','28','56','64'],a:1,why:'Choose 2 positions out of 8: 8 × 7 / 2 = <b>28</b>. For one error there are only 8. That is why correction is so much harder than detection, which just answers yes or no.'})},
  m2_b2a:function(){m2_fields(m2_el('m2-b2a'),{prompt:'<p>A block code uses a <b>20-bit dataword</b> and a <b>25-bit codeword</b>. A second code adds <b>2 redundant bits</b> to every <b>8-bit</b> dataword.</p>',
    fields:[{label:'First code: k',ans:['20'],norm:'num'},{label:'First code: n',ans:['25'],norm:'num'},{label:'First code: r',ans:['5'],norm:'num'},{label:'Second code: valid codewords',ans:['256'],norm:'num',hints:[{match:function(v){return m2_num(v)===1024},msg:'2<sup>10</sup> = 1024 counts every 10-bit pattern. Only one per dataword is valid: 2<sup>k</sup>.'}]},{label:'Second code: invalid codewords',ans:['768'],norm:'num',hints:[{match:function(v){return m2_num(v)===1024},msg:'Subtract the valid ones: 2<sup>n</sup> − 2<sup>k</sup>.'}]}],
    why:'k = 20, n = 25, r = n − k = 5. For the second code k = 8 and n = 10: 2<sup>8</sup> = 256 valid, 2<sup>10</sup> − 2<sup>8</sup> = 1024 − 256 = 768 invalid.'})},
  m2_chan:function(){m2_chan(m2_el('m2-chan'))},
  m2_hd:function(){m2_hd(m2_el('m2-hd'));typeCheck(m2_el('m2-hdq'),{prompt:'<p><b>Your turn without the tool:</b> find d(01101, 11000).</p>',answers:['3'],placeholder:'number',why:'01101 ⊕ 11000 = 10101, which has three 1s.',hints:[{match:'^2$',msg:'XOR the words first, then count every 1. You may have missed one.'},{match:'^5$',msg:'That is the word length. Count only the positions where the bits differ.'}]})},
  m2_dminp:function(){predict(m2_el('m2-dminp'),{q:'<p>A code has <b>d<sub>min</sub> = 4</b>. Up to how many errors is it <b>guaranteed</b> to detect?</p>',options:['2','3','4','5'],a:1,why:'d<sub>min</sub> = s + 1, so s = 4 − 1 = <b>3</b>. Four errors could turn one codeword exactly into its nearest neighbour.'})},
  m2_code:function(){m2_codeInspector(m2_el('m2-code'))},
  m2_b2:function(){m2_fields(m2_el('m2-b2'),{prompt:'<p><b>B2.</b> Find each Hamming distance, then the d<sub>min</sub> needed to detect every 2-bit error.</p>',
    fields:[{label:'d(10000, 00000)',ans:['1'],norm:'num'},{label:'d(10101, 10000)',ans:['2'],norm:'num'},{label:'d(00000, 11111)',ans:['5'],norm:'num'},{label:'d(00000, 00000)',ans:['0'],norm:'num'},{label:'d<sub>min</sub> to detect 2 errors',ans:['3'],norm:'num',hints:[{match:'^2$',msg:'With d<sub>min</sub> = 2, two flips can reach another valid codeword. You need s + 1.'},{match:'^5$',msg:'5 = 2t + 1 is for correcting 2 errors. Detecting needs only s + 1.'}]}],
    why:'1, 2, 5 and 0 (a word is distance 0 from itself). To detect s = 2 errors, d<sub>min</sub> = s + 1 = 3.'})},
  m2_dhd:function(){m2_drillHD(m2_el('m2-dhd'))},
  m2_c54:function(){typeCheck(m2_el('m2-c54'),{prompt:'<p>Without looking at the table: what is the C(5, 4) codeword for dataword <b>1101</b>?</p>',answers:['11011'],norm:function(x){return String(x).replace(/[^01]/g,'')},placeholder:'5 bits',why:'1101 has three 1s, so the parity bit is 1 to make four: 1101<b>1</b>.',hints:[{match:'^11010$',msg:'Count the 1s in 1101. Three is odd, so you need one more.'},{match:'^1101$',msg:'Add the fifth bit, the parity bit.'}]})},
  m2_par5:function(){predict(m2_el('m2-par5p'),{q:'<p>10111 is sent. On the way, <b>r<sub>0</sub> and a<sub>3</sub></b> both flip, so 00110 arrives. What does the receiver do?</p>',options:['Discards it','Accepts the right dataword, 1011','Accepts the wrong dataword, 0011'],a:2,why:'00110 has two 1s, an even number, so the syndrome is 0 and it is accepted. Two flips keep the count even, so parity <b>never</b> notices an even number of errors.'});m2_par5(m2_el('m2-par5'))},
  m2_p2ds:function(s){m2_sp1('m2-p2ds',s)},
  m2_p2d:function(){predict(m2_el('m2-p2dp'),{q:'<p>Four bits flip, sitting at the <b>corners of a rectangle</b>: two in one row, two in another row, in the same two columns. Will 2D parity notice?</p>',options:['Yes, 4 rows and columns fail','Yes, but it cannot locate them','No, nothing fails'],a:2,why:'Each affected row has 2 flips and each affected column has 2 flips. Two flips never change a parity, so every check passes. Try it below with "4 at corners".'});m2_p2d(m2_el('m2-p2d'))},
  m2_b3:function(){m2_fields(m2_el('m2-b3'),{prompt:'<p><b>B3.</b> Assuming <b>even parity</b>, find the parity bit for each data unit.</p>',fields:[{label:'a. 1001011',ans:['0'],norm:'bin',ph:'0 or 1'},{label:'b. 0001100',ans:['0'],norm:'bin',ph:'0 or 1'},{label:'c. 1000000',ans:['1'],norm:'bin',ph:'0 or 1'},{label:'d. 1110111',ans:['0'],norm:'bin',ph:'0 or 1'}],why:'Four, two, one and six 1s. Only (c) has an odd count, so only (c) gets a parity bit of 1. The codeword always ends up with an even number of 1s.'})},
  m2_dpar:function(){m2_drillParity(m2_el('m2-dpar'))},
  m2_cyc:function(){m2_cyc(m2_el('m2-cyc'))},
  m2_x:function(){typeCheck(m2_el('m2-x'),{prompt:'<p>Mod-2 warm-up: <b class="mono">1001 ⊕ 1011</b> = ?</p>',answers:['0010'],norm:function(x){return String(x).replace(/[^01]/g,'')},placeholder:'4 bits',why:'Column by column: 1⊕1 = 0, 0⊕0 = 0, 0⊕1 = 1, 1⊕1 = 0. This is the first step of the slide\'s CRC division.',hints:[{match:'^1011$',msg:'That looks like OR. In XOR, 1 ⊕ 1 = 0.'},{match:'^1001$',msg:'That looks like AND. XOR is 1 only where the bits differ.'},{match:'^10$',msg:'Keep all four bits, including the leading zeros: 0010.'}]})},
  m2_enc:function(s){m2_sp1('m2-enc',s)},
  m2_crcm:function(){m2_crcMachine(m2_el('m2-crcm'))},
  m2_dec:function(s){m2_sp1('m2-dec',s)},
  m2_b4:function(){m2_fields(m2_el('m2-b4'),{prompt:'<p><b>B4.</b> Dataword <b class="mono">101001111</b>, divisor <b class="mono">10111</b>. Work it on paper (or in the machine with the B4 preset).</p>',
    fields:[{label:'Zeros appended',ans:['4'],norm:'num',hints:[{match:'^5$',msg:'One fewer than the divisor length: 5 − 1.'}]},{label:'Remainder',ans:['0101'],norm:'bin',ph:'4 bits',hints:[{match:function(v){return m2_clean(v)==='101'},msg:'Keep the leading zero: the remainder is always 4 bits here.'}]},{label:'Codeword sent',ans:['1010011110101'],norm:'bin',ph:'13 bits',hints:[{match:function(v){return m2_clean(v)==='1010011110000'},msg:'Replace the four zeros with the remainder.'}]}],
    why:'Dividend 1010011110000. Dividing mod 2 by 10111 leaves 0101, so the codeword is 101001111<b>0101</b>. Check: 1010011110101 ÷ 10111 leaves 0000.'})},
  m2_dcrc:function(){m2_drillCRC(m2_el('m2-dcrc'))},
  m2_poly:function(){m2_poly(m2_el('m2-poly'));typeCheck(m2_el('m2-polyq'),{prompt:'<p>Write <b class="mono">10111</b> as a polynomial. (Type x^4 for x<sup>4</sup>.)</p>',answers:['x^4+x^2+x+1'],norm:function(x){try{return m2_parsePoly(x)}catch(e){return 'bad'}},placeholder:'e.g. x^3 + x + 1',why:'Five bits means powers 4 down to 0. The 1s sit at 4, 2, 1 and 0: x<sup>4</sup> + x<sup>2</sup> + x + 1.',hints:[{match:'x\\^?5',msg:'Five bits go from x<sup>4</sup> down to x<sup>0</sup>, so the top power is 4.'}]})},
  m2_std:function(){m2_fields(m2_el('m2-std'),{prompt:'<p>CRC-32 is used in LANs (you will meet it again in the Ethernet frame).</p>',fields:[{label:'Degree of its polynomial',ans:['32'],norm:'num'},{label:'Bits in the generator',ans:['33'],norm:'num',hints:[{match:'^32$',msg:'Bits = degree + 1, since x<sup>0</sup> needs a bit too.'}]},{label:'Bits of remainder it adds',ans:['32'],norm:'num',hints:[{match:'^33$',msg:'The remainder is one bit shorter than the divisor.'}]}],why:'Degree 32, so 33 bits in the generator and a 32-bit remainder, the 4-byte CRC field in an Ethernet frame.'})},
  m2_perf:function(){m2_perf(m2_el('m2-perf'))},
  m2_c32:function(s){m2_sp1('m2-c32',s)},
  m2_b5:function(){m2_fields(m2_el('m2-b5'),{prompt:'<p><b>B5.</b> Choosing a generator.</p>',fields:[{label:'Guarantees catching a single-bit error',sel:['101','100','1'],a:0},{label:'Catches every odd number of errors',sel:['10111 only','101101 only','10111 and 101101','111 only','All three'],a:2},{label:'CRC-8: P(detect burst of 9)',ans:['0.9921875','0.992'],norm:function(v){var x=m2_prob(v);return isNaN(x)?'x':(Math.abs(x-0.9921875)<0.0006?'ok':String(x))},ph:'probability',hints:[{match:function(v){return Math.abs(m2_prob(v)-0.99609375)<0.0006},msg:'9 = r + 1 for CRC-8, so use 1 − (½)<sup>r−1</sup>.'}]},{label:'CRC-8: P(detect burst of 15)',ans:['0.99609375','0.996'],norm:function(v){var x=m2_prob(v);return isNaN(x)?'x':(Math.abs(x-0.99609375)<0.0006?'ok':String(x))},ph:'probability',hints:[{match:function(v){return Math.abs(m2_prob(v)-0.9921875)<0.0006},msg:'15 > r + 1 = 9, so use 1 − (½)<sup>r</sup>.'}]}],
    why:'101 has two terms and ends in 1 (100 ends in 0, and 1 is a single bit). 10111 and 101101 each have 4 terms, an even number, so they are divisible by x + 1; 111 has 3. CRC-8 has r = 8: burst 9 = r + 1 → 1 − (½)<sup>7</sup> ≈ 0.992; burst 15 → 1 − (½)<sup>8</sup> ≈ 0.996.'})},
  m2_ck4:function(s){m2_sp1('m2-ck4',s)},
  m2_wrapq:function(){typeCheck(m2_el('m2-wrapq'),{prompt:'<p>Slide 38 adds four 16-bit items and the 32-bit Sum comes to <b class="mono">0x1D1CC</b>. Left(Sum) = 0x1, Right(Sum) = 0xD1CC. What is the wrapped 16-bit sum, in hex?</p>',answers:['D1CD'],norm:function(x){return String(x).toUpperCase().replace(/^0X/,'').replace(/[^0-9A-F]/g,'')},placeholder:'hex',why:'0x1 + 0xD1CC = 0xD1CD. Its complement, 0x2E32, is the checksum.',hints:[{match:'^(0x)?d1cc$',msg:'The carry 0x1 does not disappear. Add it back to the low 16 bits.'},{match:'^(0x)?2e32$',msg:'That is already the checksum (the complement). The question asks for the wrapped sum.'}]})},
  m2_cks:function(){m2_cks(m2_el('m2-cks'))},
  m2_swap:function(){predict(m2_el('m2-swap'),{q:'<p><b>B6.</b> 16-bit items are sent with a traditional checksum. Two of the data items get <b>swapped</b> on the way. Can the checksum detect this?</p>',options:['Yes, always','Only if the two items differ','No, never'],a:2,why:'Addition does not care about order. Swapped items give the same sum, the same complement, and the receiver accepts. CRC does not have this weakness, because in polynomial division the position of every bit matters.'})},
  m2_dck:function(){m2_drillCks(m2_el('m2-dck'))},
  m2_corr:function(){m2_fields(m2_el('m2-corr'),{prompt:'<p>Use d<sub>min</sub> = 2t + 1.</p>',fields:[{label:'d<sub>min</sub> to correct 2 errors',ans:['5'],norm:'num',hints:[{match:'^3$',msg:'3 = s + 1 detects 2. To correct t = 2 you need 2t + 1.'}]},{label:'d<sub>min</sub> to correct 10 errors',ans:['21'],norm:'num'},{label:'A code with d<sub>min</sub> = 3 corrects up to',ans:['1'],norm:'num',ph:'errors',hints:[{match:'^2$',msg:'2 is what it can <b>detect</b>. To correct: t = (3 − 1) / 2.'}]}],why:'2 × 2 + 1 = 5, 2 × 10 + 1 = 21, and d<sub>min</sub> = 3 corrects (3 − 1)/2 = 1 error (or detects 2).'})},
  m2_hamr:function(){m2_hamCalc(m2_el('m2-hamr'))},
  m2_hcov:function(){m2_hamCov(m2_el('m2-hcov'));m2_fields(m2_el('m2-hcovq'),{prompt:'<p>Position <b>11</b> is 1011 in binary. Which parity bits check it?</p>',fields:[{label:'Parity bits (e.g. r1 r2)',ans:['r1r2r8','r8r2r1','1,2,8','128','r1,r2,r8','1 2 8'],norm:function(v){var m=String(v).match(/\d+/g)||[];return m.map(Number).sort(function(a,b){return a-b}).join(',')},ph:'r1 r2 …',hints:[{match:function(v){return /4/.test(v)},msg:'1011 has a 0 in the 4s place, so r<sub>4</sub> does not check it.'}]}],why:'1011 = 8 + 2 + 1, so r<sub>1</sub>, r<sub>2</sub> and r<sub>8</sub> check position 11.'})},
  m2_hsend:function(s){m2_sp1('m2-hsend',s)},
  m2_hrecv:function(s){m2_sp1('m2-hrecv',s)},
  m2_ham:function(){m2_ham(m2_el('m2-ham'))},
  m2_b7:function(){m2_fields(m2_el('m2-b7'),{prompt:'<p><b>B7.</b> A Hamming code has d<sub>min</sub> = 3, n = 2<sup>r</sup> − 1 and k = n − r.</p>',fields:[{label:'r = 3: n',ans:['7'],norm:'num',hints:[{match:'^8$',msg:'n = 2<sup>r</sup> − 1, so subtract 1.'}]},{label:'r = 3: k',ans:['4'],norm:'num'},{label:'m = 10 data bits: r',ans:['4'],norm:'num',hints:[{match:'^3$',msg:'Check: 2<sup>3</sup> = 8, but 10 + 3 + 1 = 14. Too small.'}]},{label:'m = 10: codeword length',ans:['14'],norm:'num'}],why:'r = 3 gives Hamming(7, 4). For m = 10: r = 3 fails (8 < 14), r = 4 works (16 ≥ 15), so the codeword is 10 + 4 = 14 bits.'})},
  m2_dham:function(){m2_drillHam(m2_el('m2-dham'))}
});
Object.assign(WN3,{
  m2_burstrow:'Two 16-bit rows: sent (fixed) and received; the student taps received bits to flip them, and the widget says single-bit error or burst of length L (first to last corrupted bit, counting unchanged bits in between). "Slide example" flips bits 4, 5 and 8: burst length 5, 3 bits changed.',
  m2_burst:'Burst calculator (bits = rate x noise duration) plus the B1 fill-in for a 2-ms burst: 1500 bps -> 3 bits, 12 kbps -> 24, 100 kbps -> 200, 100 Mbps -> 200,000.',
  m2_dburst:'Drill: random rate and burst duration, the student types bits corrupted = rate x duration (in seconds).',
  m2_cases:'Predict: 2 errors in 8 bits can occur in C(8,2) = 28 ways (answer 28; one error has 8 cases).',
  m2_b2a:'Fill-in: 20-bit dataword, 25-bit codeword -> k=20, n=25, r=5; 8-bit dataword + 2 redundant bits -> 256 valid, 768 invalid codewords.',
  m2_chan:'C(3,2) code (00->000, 01->011, 10->101, 11->110). The student picks a dataword and flips codeword bits; one flip always gives an invalid word (discarded), two flips can give another valid codeword (undetected, wrong dataword).',
  m2_hd:'XOR calculator showing a XOR b and the count of 1s = Hamming distance (default d(10101,11110)=3), plus a type-in: d(01101, 11000) = 3.',
  m2_dminp:'Predict: dmin = 4 detects up to 3 errors (s = dmin - 1).',
  m2_code:'Code inspector: the student types codewords; it shows the pairwise distance table (up to 5 words), dmin, detect s = dmin-1, correct t = floor((dmin-1)/2), whether the code is linear (with a counterexample XOR if not), min weight, and cyclic. Presets: slide C(3,2) (dmin 2, linear, cyclic), P3-5 code (not linear: 01011 xor 10111 = 11100), parity C(5,4), Table 3.3 C(7,4) (dmin 3, linear, cyclic).',
  m2_b2:'B2 fill-in: d(10000,00000)=1, d(10101,10000)=2, d(00000,11111)=5, d(00000,00000)=0, dmin to detect 2 errors = 3.',
  m2_dhd:'Drill: Hamming distance of a random pair, or dmin, detect s and correct t of a random 4-codeword code.',
  m2_c54:'Type-in: the C(5,4) even-parity codeword for 1101 is 11011.',
  m2_par5:'Predict (r0 and a3 flipped: 00110 accepted as wrong dataword 0011) then a widget: codeword 10111 with bits a3 a2 a1 a0 r0, the student flips bits and sees the syndrome (sum mod 2) and the result; buttons load the five slide scenarios.',
  m2_p2ds:'Step-through building 2D parity on the slide data 1100111, 1011101, 0111001, 0101001: row parities 1,1,0,1, then column parity row 01010101.',
  m2_p2d:'Predict (4 errors at rectangle corners: not detected) then a 5x8 2D-parity grid; the student flips bits and sees failing rows and columns. 1 error: one row + one column fail, located. Presets: 1 error, 2 in a row, 3 errors, 4 at corners.',
  m2_b3:'B3 fill-in, even parity: 1001011 -> 0, 0001100 -> 0, 1000000 -> 1, 1110111 -> 0.',
  m2_dpar:'Drill: find the even or odd parity bit for random data, or decide accept/discard for a received 8-bit codeword.',
  m2_cyc:'Table 3.3 C(7,4) codewords: rotate a codeword left or right and see it stays in the table; XOR two codewords and see the result is a codeword (e.g. 0010110 xor 1111111 = 1101001).',
  m2_x:'Type-in: 1001 xor 1011 = 0010.',
  m2_enc:'Step-through of the slide CRC encoder: dataword 1001, divisor 1011, dividend 1001000; remainder 110, codeword 1001110.',
  m2_crcm:'Centerpiece CRC division machine. Presets: 1001/1011 (remainder 110, codeword 1001110), B4 101001111/10111 (remainder 0101, codeword 1010011110101), 110101/101; random or custom. Mode 1 watches the long division step by step; mode 2 the student chooses divisor or zeros by the leftmost bit and types each XOR result, then the codeword; mode 3 is the receiver: flip codeword bits, divide, nonzero syndrome = discard; "find an error CRC misses" adds a shifted copy of the divisor so the syndrome is 0.',
  m2_dec:'Step-through of the slide CRC decoder: 1001110 / 1011 -> syndrome 000, accept 1001; 1000110 -> syndrome 011, discard.',
  m2_b4:'B4 fill-in (P3-10): append 4 zeros, remainder 0101, codeword 1010011110101.',
  m2_dcrc:'Drill: sender (random dataword and divisor -> remainder and codeword) or receiver (codeword maybe corrupted -> syndrome and accept/discard).',
  m2_poly:'Converter between bit patterns and polynomials (1000011 = x^6 + x + 1), plus a type-in: 10111 = x^4 + x^2 + x + 1.',
  m2_std:'Fill-in: CRC-32 has degree 32, a 33-bit generator, and adds a 32-bit remainder.',
  m2_perf:'CRC generator analyser: for a generator and burst length L it says whether single errors are guaranteed (more than one term and x^0 term), odd errors (even number of terms = divisible by x+1), and the burst detection: L<=r all, L=r+1 prob 1-(1/2)^(r-1), L>r+1 prob 1-(1/2)^r.',
  m2_c32:'Step-through Q and A evaluating CRC-32 (r = 32): single errors yes, burst 16 yes, burst 33 missed with (1/2)^31 ~ 465e-12, burst 55 missed with (1/2)^32 ~ 233e-12.',
  m2_b5:'B5: single-bit generator 101; odd errors 10111 and 101101; CRC-8 burst 9 -> 1-(1/2)^7 ~ 0.992, burst 15 -> 1-(1/2)^8 ~ 0.996.',
  m2_ck4:'Step-through of the 4-bit checksum: 7, 11, 12, 0, 6 sum 36 = 100100, wrap 10 + 0100 = 0110 (6), checksum 1001 (9); receiver sum 45 = 101101, wrap 10 + 1101 = 1111, complement 0 -> accept.',
  m2_wrapq:'Type-in: 32-bit sum 0x1D1CC wraps to 0xD1CD (checksum 0x2E32).',
  m2_cks:'Checksum sender and receiver. 16-bit slide data 0x3456, 0xABCC, 0x02BC, 0xEEEE -> wrapped sum 0xD1CD, checksum 0x2E32. Received values are editable; scenarios: (a) no error accept, (b) item 2 -> 0xABCE complement 0xFFFD reject, (c) also item 3 -> 0x02BA complement 0 accepted (missed), swap items (missed). 4-bit mode uses 7, 11, 12, 0, 6 -> 9.',
  m2_swap:'Predict B6: swapped items are never detected by the checksum (answer: No, never).',
  m2_dck:'Drill: 4-bit or 16-bit checksum at the sender, or receiver check (sum all, wrap, complement, accept if 0).',
  m2_corr:'Fill-in: correct 2 errors needs dmin 5, correct 10 needs 21, dmin 3 corrects 1.',
  m2_hamr:'Calculator: smallest r with 2^r >= m + r + 1 and the codeword length m + r (m = 10 gives r = 4, 14 bits).',
  m2_hcov:'Coverage table for an 11-bit Hamming code: choose r1, r2, r4 or r8 to highlight the positions whose binary has that bit (r1: 1,3,5,7,9,11; r2: 2,3,6,7,10,11; r4: 4-7; r8: 8-11). Type-in: position 11 is checked by r1, r2, r8.',
  m2_hsend:'Step-through of the slide Hamming sender: data 1001101 (m=7, r=4), r1=1, r2=0, r4=0, r8=1, codeword 10011100101.',
  m2_hrecv:'Step-through of the slide Hamming receiver: 10010100101, P1 fails, P2 fails, P4 fails, P8 passes, syndrome 0111 = 7, flip bit 7 -> 10011100101.',
  m2_ham:'Hamming encoder/decoder: the student types data (default 1001101), sees the codeword, flips bits, and gets each parity check, the syndrome, the position fixed, and a warning when two errors cause a wrong fix.',
  m2_b7:'B7 fill-in: r=3 gives n=7, k=4; m=10 needs r=4 and a 14-bit codeword.',
  m2_dham:'Drill: parity bits r and codeword length for random m, or find the error position in a received 7-bit Hamming codeword (0 if none).'
});

/* ===================== Module 2 calculators for the tutor ===================== */
function m2_need(a,keys){if(!a||typeof a!=='object')throw new Error('Pass an object, e.g. {'+keys.join(', ')+'}.');keys.forEach(function(k){if(a[k]===undefined||a[k]===null||a[k]==='')throw new Error('Missing "'+k+'".')})}
function m2_bin(v,name){var s=m2_clean(v);if(!m2_isBin(s))throw new Error(name+' must be a string of 0s and 1s.');return s}
DL.xor=function(a){m2_need(a,['a','b']);var x=m2_bin(a.a,'a'),y=m2_bin(a.b,'b');if(x.length!==y.length)throw new Error('a and b must have the same length.');var r=m2_xor(x,y);return {a:x,b:y,result:r,ones:m2_ones(r)}};
DL.xor.doc='{a, b} bit strings of equal length -> {result: a XOR b, ones}';
DL.parity=function(a){m2_need(a,['data']);var d=m2_bin(a.data,'data'),mode=a.mode||'even';if(mode!=='even'&&mode!=='odd')throw new Error('mode must be "even" or "odd".');var o=m2_ones(d),p=mode==='even'?o%2:(o+1)%2;return {mode:mode,ones:o,parity:p,codeword:d+p}};
DL.parity.doc='{data, mode:"even"|"odd" (default even)} -> {ones, parity bit, codeword = data + parity}';
DL.parity_check=function(a){m2_need(a,['codeword']);var c=m2_bin(a.codeword,'codeword'),mode=a.mode||'even';if(mode!=='even'&&mode!=='odd')throw new Error('mode must be "even" or "odd".');var o=m2_ones(c),bad=mode==='even'?o%2===1:o%2===0;return {ones:o,syndrome:mode==='even'?o%2:1-o%2,accept:!bad,dataword:c.slice(0,-1)}};
DL.parity_check.doc='{codeword (parity bit last), mode} -> {ones, syndrome (0 ok), accept, dataword}';
function m2_codeList(a){if(!Array.isArray(a.code)||!a.code.length)throw new Error('code must be a non-empty array of bit strings.');var w=a.code.map(function(c,i){return m2_bin(c,'codeword '+(i+1))});if(w.length<2)throw new Error('Give at least two codewords.');if(!w.every(function(c){return c.length===w[0].length}))throw new Error('Codewords must have equal length.');
  if(w.some(function(c,i){return w.indexOf(c)!==i}))throw new Error('Codewords must be distinct.');return w}
DL.parity2d=function(a){m2_need(a,['rows']);if(!Array.isArray(a.rows)||!a.rows.length)throw new Error('rows must be a non-empty array of bit strings.');var R=a.rows.map(function(r,i){return m2_bin(r,'row '+(i+1))});if(!R.every(function(r){return r.length===R[0].length}))throw new Error('All rows must have the same length.');
  if(a.check){var cf=[],rf=R.map(function(r){return m2_ones(r)%2===1});for(var j=0;j<R[0].length;j++){var s=0;R.forEach(function(r){s+=+r[j]});cf.push(s%2===1)}
    var fr=[],fc=[];rf.forEach(function(x,i){if(x)fr.push(i+1)});cf.forEach(function(x,j){if(x)fc.push(j+1)});return {failedRows:fr,failedColumns:fc,detected:fr.length+fc.length>0,located:fr.length===1&&fc.length===1?{row:fr[0],column:fc[0]}:null}}
  var M=m2_p2dBuild(R);return {block:M.map(function(r){return r.join('')}),rowParities:M.slice(0,-1).map(function(r){return r[r.length-1]}).join(''),columnParityRow:M[M.length-1].join('')}};
DL.parity2d.doc='{rows:[data rows]} -> {block with even row parity appended and a column-parity row}; {rows:[received rows incl. parity], check:true} -> {failedRows, failedColumns (1-based), detected, located}';
DL.hamming_distance=function(a){if(a&&a.code!=null){var w=m2_codeList(a);
    var I=m2_codeInfo(w);return {pairs:I.pairs.map(function(p){return {a:w[p[0]],b:w[p[1]],d:p[2]}}),dmin:I.dmin}}
  m2_need(a,['a','b']);var x=DL.xor(a);return {d:x.ones,xor:x.result}};
DL.hamming_distance.doc='{a, b} -> {d, xor}  or  {code:[distinct codewords, equal length]} -> {pairs:[{a,b,d}], dmin}';
DL.dmin_capability=function(a){if(!a)throw new Error('Pass {dmin} or {detect} or {correct}.');
  if(a.dmin!=null){var d=+a.dmin;if(!(d>=1&&d%1===0))throw new Error('dmin must be a whole number >= 1.');return {dmin:d,detect:d-1,correct:Math.floor((d-1)/2),rule:'detect s needs dmin = s + 1; correct t needs dmin = 2t + 1'}}
  if(a.detect!=null){var s=+a.detect;if(!(s>=0&&s%1===0))throw new Error('detect must be a whole number.');return {detect:s,dminNeeded:s+1}}
  if(a.correct!=null){var t=+a.correct;if(!(t>=0&&t%1===0))throw new Error('correct must be a whole number.');return {correct:t,dminNeeded:2*t+1}}
  throw new Error('Pass {dmin} or {detect} or {correct}.')};
DL.dmin_capability.doc='{dmin} -> {detect = dmin-1, correct = floor((dmin-1)/2)}; {detect:s} -> {dminNeeded = s+1}; {correct:t} -> {dminNeeded = 2t+1}';
DL.blockcode=function(a){if(a&&a.code!=null){var w=m2_codeList(a);
    var I=m2_codeInfo(w);return {n:I.n,size:I.size,dmin:I.dmin,detect:I.detect,correct:I.correct,linear:I.linear,linearCounterexample:I.counter?I.counter[0]+' xor '+I.counter[1]+' = '+I.counter[2]+' (not a codeword)':null,minNonzeroWeight:I.minWeight,cyclic:I.cyclic,cyclicCounterexample:I.cycCounter?I.cycCounter[0]+' rotated left = '+I.cycCounter[1]:null}}
  if(a&&a.k!=null&&(a.n!=null||a.r!=null)){var k=+a.k,n=a.n!=null?+a.n:k+(+a.r);if(!(k>=1&&n>k&&k%1===0&&n%1===0))throw new Error('Need whole numbers with n > k >= 1.');if(n>60)throw new Error('n too large.');return {k:k,r:n-k,n:n,valid:Math.pow(2,k),invalid:Math.pow(2,n)-Math.pow(2,k),total:Math.pow(2,n)}}
  throw new Error('Pass {code:[codewords]} or {k, n} or {k, r}.')};
DL.blockcode.doc='{code:[distinct codewords, equal length]} -> {dmin, detect, correct, linear (+counterexample), minNonzeroWeight, cyclic}; {k, n} or {k, r} -> {r, n, valid = 2^k, invalid = 2^n - 2^k}';
DL.crc=function(a){m2_need(a,['dataword','divisor']);var d=m2_bin(a.dataword,'dataword'),g=m2_bin(a.divisor,'divisor');
  if(g.length<2)throw new Error('The divisor needs at least 2 bits.');if(g[0]!=='1')throw new Error('The divisor must start with 1.');if(d.length>64||g.length>40)throw new Error('Too long for this calculator.');
  var r=g.length-1,dv=d+m2_zeros(r),D=m2_div(dv,g);
  return {zeros:r,dividend:dv,steps:D.steps.map(function(s){return {window:s.cur,quotientBit:s.q,xorWith:s.sub,result:s.x,bringDown:s.nb||null,next:s.next}}),quotient:D.quot,remainder:D.rem,codeword:d+D.rem}};
DL.crc.doc='{dataword, divisor} -> {zeros appended, dividend, steps:[{window, quotientBit, xorWith, result, bringDown, next}], quotient, remainder, codeword = dataword + remainder} (mod-2 long division, slide layout)';
DL.crc_check=function(a){m2_need(a,['codeword','divisor']);var c=m2_bin(a.codeword,'codeword'),g=m2_bin(a.divisor,'divisor');
  if(g.length<2||g[0]!=='1')throw new Error('The divisor needs at least 2 bits and must start with 1.');if(c.length<g.length)throw new Error('The codeword must be at least as long as the divisor.');
  var D=m2_div(c,g),z=!/1/.test(D.rem);return {steps:D.steps.map(function(s){return {window:s.cur,quotientBit:s.q,xorWith:s.sub,result:s.x,bringDown:s.nb||null,next:s.next}}),syndrome:D.rem,accept:z,dataword:z?c.slice(0,c.length-g.length+1):null}};
DL.crc_check.doc='{codeword, divisor} -> {steps, syndrome, accept (syndrome all 0s), dataword if accepted}';
DL.crc_poly=function(a){if(a&&a.bits!=null){var b=m2_bin(a.bits,'bits').replace(/^0+(?=.)/,'');return {bits:b,polynomial:m2_polyStr(b).replace(/<sup>(\d+)<\/sup>/g,'^$1'),degree:b.length-1}}
  if(a&&a.poly!=null){var bb=m2_parsePoly(a.poly);return {bits:bb,polynomial:m2_polyStr(bb).replace(/<sup>(\d+)<\/sup>/g,'^$1'),degree:bb.length-1}}throw new Error('Pass {bits} or {poly}.')};
DL.crc_poly.doc='{bits} -> {polynomial, degree}  or  {poly:"x^6+x+1"} -> {bits, degree}';
DL.crc_perf=function(a){m2_need(a,['generator']);var g=m2_bin(a.generator,'generator');if(g[0]!=='1')throw new Error('A generator starts with 1 (its leftmost bit is the highest power).');
  var r=g.length-1,single=g.length>=2&&g[g.length-1]==='1',odd=m2_ones(g)%2===0,o={r:r,single:single,singleWhy:single?'more than one term and the rightmost bit is 1':(g.length<2?'a generator needs at least 2 bits':'the rightmost bit is 0'),odd:odd,terms:m2_ones(g)};
  if(a.burst!=null){var L=+a.burst;if(!(L>=1&&L%1===0))throw new Error('burst must be a whole number >= 1.');
    if(!single){o.burst={L:L,probability:null,missProbability:null,text:'The burst rules need a qualified generator (at least 2 bits, rightmost bit 1). This one is not, so <b>no burst guarantee</b> applies.'};return o}
    var p,t;
    if(L<=r){p=1;t='L = '+L+' ≤ r = '+r+', so it is <b>always detected</b>.'}else if(L===r+1){p=1-Math.pow(.5,r-1);t='L = r + 1, so detected with probability 1 − (½)<sup>'+(r-1)+'</sup> ≈ <b>'+(+p.toPrecision(10))+'</b>.'}else{p=1-Math.pow(.5,r);t='L > r + 1, so detected with probability 1 − (½)<sup>'+r+'</sup> ≈ <b>'+(+p.toPrecision(10))+'</b>.'}
    o.burst={L:L,probability:p,missProbability:1-p,text:t}}
  return o};
DL.crc_perf.doc='{generator, burst?:L} -> {r = degree, single (guaranteed?), odd (even number of terms = divisible by x+1), burst:{probability: 1 if L<=r, 1-(1/2)^(r-1) if L=r+1, 1-(1/2)^r if L>r+1; null (no guarantee) if the generator is not at least 2 bits ending in 1}}';
function m2_ckWord(x,b,M,name){var v,s=String(x).trim();
  if(typeof x==='number')v=x;
  else if(typeof x==='string'&&/^0x[0-9a-f]+$/i.test(s))v=parseInt(s.slice(2),16);
  else if(typeof x==='string'&&b===16&&/^[0-9a-f]+$/i.test(s))v=parseInt(s,16);
  else if(typeof x==='string'&&b!==16&&/^\d+$/.test(s))v=parseInt(s,10);
  else throw new Error(name+' "'+x+'" is not a valid '+(b===16?'hex':'decimal')+' number.');
  if(!isFinite(v)||v%1!==0||v<0||v>M)throw new Error(name+' "'+x+'" must be a whole number from 0 to '+M+' (it must fit in '+b+' bits).');return v}
DL.checksum=function(a){m2_need(a,['words']);if(!Array.isArray(a.words)||!a.words.length)throw new Error('words must be a non-empty array of numbers or hex strings.');var b=a.bits==null?16:+a.bits;if([4,8,16].indexOf(b)<0)throw new Error('bits must be 4, 8 or 16.');var M=Math.pow(2,b)-1;
  var w=a.words.map(function(x){return m2_ckWord(x,b,M,'Word')});
  var list=w.slice();if(a.checksum!=null){list.push(m2_ckWord(a.checksum,b,M,'Checksum'))}
  var s=0,steps=[];list.forEach(function(x){s+=x});steps.push({sum:s});while(s>M){var L=Math.floor(s/(M+1)),R=s%(M+1);steps.push({left:L,right:R,wrapped:L+R});s=L+R}
  var comp=M-s,o={bits:b,rawSum:steps[0].sum,wraps:steps.slice(1),wrappedSum:s,complement:comp};
  if(a.checksum!=null){o.receiver=true;o.accept=comp===0}else o.checksum=comp;
  if(b===16){o.hex={rawSum:'0x'+steps[0].sum.toString(16).toUpperCase(),wrappedSum:'0x'+m2_hex4(s),complement:'0x'+m2_hex4(comp)}}
  return o};
DL.checksum.doc='{words:[...] non-empty, bits:16 (default, hex strings or whole numbers) or 4 or 8 (decimal strings, "0x.." hex, or whole numbers), checksum?} -> sender: {rawSum, wraps:[{left,right,wrapped}], wrappedSum, checksum = complement}; with checksum given -> receiver: {complement, accept (complement == 0)}';
DL.burst=function(a){m2_need(a,['rate_bps','seconds']);var R=+a.rate_bps,T=+a.seconds;if(!(R>0&&T>0))throw new Error('rate_bps and seconds must be positive numbers (convert ms to seconds).');return {bits:+(R*T).toPrecision(12)}};
DL.burst.doc='{rate_bps, seconds} -> {bits = rate x duration} (max bits a burst corrupts)';
DL.hamming_r=function(a){m2_need(a,['m']);var m=+a.m;if(!(m>=1&&m%1===0&&m<=10000))throw new Error('m must be a whole number of data bits.');var r=m2_hamR(m);return {m:m,r:r,n:m+r,check:'2^'+r+' = '+Math.pow(2,r)+' >= '+(m+r+1)}};
DL.hamming_r.doc='{m data bits} -> {r = smallest with 2^r >= m + r + 1, n = m + r}';
DL.hamming_encode=function(a){m2_need(a,['data']);var d=m2_bin(a.data,'data');if(d.length>26)throw new Error('Up to 26 data bits.');var E=m2_hamEnc(d),c={};Object.keys(E.cover).forEach(function(q){c['r'+q]={positions:E.cover[q].pos,ones:E.cover[q].ones,bit:E.cover[q].bit}});return {m:E.m,r:E.r,n:E.n,codeword:E.codeword,order:'positions n..1 written left to right, parity at powers of 2, even parity',parity:c}};
DL.hamming_encode.doc='{data} -> {r, n, codeword (positions n..1 left to right, parity at 1,2,4,8.., even parity), parity:{r1:{positions, ones, bit},...}}';
DL.hamming_check=function(a){m2_need(a,['received']);var c=m2_bin(a.received,'received');var C=m2_hamChk(c);return {checks:C.checks.map(function(k){return {parity:'P'+k.p,positions:k.pos,ones:k.ones,fails:k.fail}}),syndrome:C.syndrome,syndromeBits:C.syndrome.toString(2),errorPosition:C.syndrome||null,outOfRange:C.outside,corrected:C.corrected,data:C.data}};
DL.hamming_check.doc='{received codeword, positions n..1 left to right} -> {checks, syndrome (decimal position, 0 = no error), corrected codeword, data}';

CH3_SCOPE+='Module 2 covers error detection and correction: single-bit vs burst errors (bits hit = rate x noise time), redundancy, detection vs correction, block coding (datawords, codewords, k, r, n, valid/invalid counts), Hamming distance and dmin (detect s needs s+1, correct t needs 2t+1), linear block codes, the C(5,4) parity-check code and its syndrome, 2D parity, cyclic codes and CRC (mod-2 long division at sender and receiver, syndrome, polynomial form, standard polynomials CRC-8/10/16/32, generator rules and burst performance), the traditional Internet checksum (one\'s complement wrapped sum and complement, 4-bit and 16-bit examples), FEC, and the Hamming code (2^r >= m+r+1, parity positions 1,2,4,8, syndrome locates one error); ';
LESSON.keyPoints.push('Detect s errors: d<sub>min</sub> = s + 1. Correct t errors: <mark>d<sub>min</sub> = 2t + 1</mark>.','CRC: append r zeros (r = divisor bits − 1), divide mod 2 (XOR, no borrows), send dataword + remainder. The receiver divides again: <mark>syndrome all 0s = accept</mark>.','Checksum: add the words, wrap the carries back in, send the complement. Receiver: complement of the total = 0 → accept. Swapped items are never caught.');

/* ===================== Module 2 book questions (Forouzan 6e, Ch3: Q3-5 to Q3-17, P3-3 to P3-10) ===================== */
QB.push(
{id:'Q3-5',sec:2,kind:'mcq',form:'Converted: multiple choice',src:'ours',
 orig:'How does a single-bit error differ from a burst error?',
 prompt:'<p>How does a <b>single-bit error</b> differ from a <b>burst error</b>?</p>',
 o:['In a single-bit error only one bit of the data unit changes; in a burst error two or more bits change, and the burst length runs from the first to the last corrupted bit','A single-bit error flips a 0 to 1, while a burst error flips 1s to 0s','A burst error always corrupts every bit between the first and last corrupted bit','A single-bit error is more likely than a burst error on fast links'],a:0,
 why:'Single-bit: exactly one bit changes. Burst: two or more bits change, and its <b>length</b> is measured from the first corrupted bit to the last, even if some bits in between are fine. Bursts are the more likely kind, because noise lasts longer than one bit.',
 whyNot:{1:'Either kind can flip a bit in either direction. The difference is how many bits change.',2:'Bits inside the burst can survive. They still count toward the length.',3:'The opposite: bits hit = rate × noise time, so faster links get bigger bursts.'}},

{id:'Q3-6',sec:2,kind:'fill',form:'Converted: complete the sentence',src:'ours',
 orig:'What is the definition of a linear block code?',
 prompt:'<p>Complete the definition.</p>',
 parts:[{label:'In a linear block code, the ______ of any two valid codewords is another valid codeword.',sel:['XOR (exclusive-OR)','AND','rotation','arithmetic sum'],a:0}],
 why:'A <b>linear block code</b> is one in which the exclusive-OR (addition modulo 2) of any two valid codewords creates another valid codeword. "Any rotation is a codeword" is the extra property of a <b>cyclic</b> code.'},

{id:'Q3-7',sec:2,kind:'fill',form:'Converted: compute',src:'ours',
 orig:'In a block code, a dataword is 20 bits and the corresponding codeword is 25 bits. What are the values of k, r, and n according to the definitions in the text? How many redundant bits are added to each dataword?',
 prompt:'<p>A dataword is <b>20 bits</b> and its codeword is <b>25 bits</b>. Find k, r and n, and the redundant bits added to each dataword.</p>',
 parts:[{label:'k',num:20,ph:'bits'},{label:'n',num:25,ph:'bits'},{label:'r',num:5,ph:'bits'},{label:'Redundant bits per dataword',num:5,ph:'bits'}],
 why:'k = dataword size = 20, n = codeword size = 25, r = n − k = <b>5</b>. The redundant bits added to each dataword are exactly r = 5.'},

{id:'Q3-8',sec:2,kind:'fill',form:'Original: compute',src:'ours',
 prompt:'<p>We add <b>two</b> redundant bits to each <b>8-bit</b> dataword. Find the number of valid and invalid codewords.</p>',
 parts:[{label:'a. Valid codewords',num:256},{label:'b. Invalid codewords',num:768}],
 why:'k = 8, n = 10. Valid = 2<sup>k</sup> = <b>256</b>. Invalid = 2<sup>n</sup> − 2<sup>k</sup> = 1024 − 256 = <b>768</b>.'},

{id:'Q3-9',sec:2,kind:'mcq',form:'Converted: multiple choice',src:'ours',
 orig:'What is the minimum Hamming distance?',
 prompt:'<p>What is the <b>minimum Hamming distance</b> of a code?</p>',
 o:['The smallest Hamming distance between any two valid codewords of the code','The number of redundant bits r','The smallest number of 1s in any codeword, including all-zeros','The distance between a sent codeword and the received word'],a:0,
 why:'d<sub>min</sub> is the smallest Hamming distance between all possible pairs of valid codewords. It sets what the code can do: detect up to d<sub>min</sub> − 1 errors, correct up to ⌊(d<sub>min</sub> − 1)/2⌋.',
 whyNot:{1:'r is a size, not a distance. C(5, 4) and C(3, 2) both have r = 1 but d<sub>min</sub> = 2.',2:'The weight shortcut works only for <b>linear</b> codes and only over <b>non-zero</b> codewords. The all-zero word has weight 0.',3:'That is the number of errors in one transmission, not a property of the code.'}},

{id:'Q3-10',sec:2,imp:1,kind:'type',form:'Original: compute',src:'ours',
 prompt:'<p>If we want to be able to <b>detect 2-bit errors</b>, what should the minimum Hamming distance be?</p>',
 answers:['3'],norm:'num',num:3,
 why:'To detect s errors, d<sub>min</sub> = s + 1 = 2 + 1 = <b>3</b>.',
 hints:[{match:'^5$',msg:'5 = 2t + 1 is for <b>correcting</b> 2 errors.'},{match:'^2$',msg:'With d<sub>min</sub> = 2, two flips could land on another valid codeword.'}]},

{id:'Q3-11',sec:2,kind:'fill',form:'Original: compute',src:'ours',
 prompt:'<p>The Hamming code has d<sub>min</sub> = 3, with n = 2<sup>r</sup> − 1 and k = n − r. Find the number of bits in the dataword and in the codeword if <b>r = 3</b>.</p>',
 parts:[{label:'Dataword (k)',num:4,ph:'bits'},{label:'Codeword (n)',num:7,ph:'bits'}],
 why:'n = 2<sup>3</sup> − 1 = <b>7</b>, k = 7 − 3 = <b>4</b>. This is Hamming(7, 4).'},

{id:'Q3-12',sec:2,imp:1,kind:'fill',form:'Original: compute',src:'ours',
 prompt:'<p>In CRC, the dataword is <b>5 bits</b> and the codeword is <b>8 bits</b>. How many 0s are added to the dataword to make the dividend? What is the size of the remainder? Of the divisor?</p>',
 parts:[{label:'0s appended',num:3},{label:'Remainder size',num:3,ph:'bits'},{label:'Divisor size',num:4,ph:'bits'}],
 why:'n − k = 8 − 5 = <b>3</b> redundant bits, so 3 zeros are appended and the remainder has 3 bits. The divisor is one bit longer than the remainder: <b>4</b> bits.'},

{id:'Q3-13',sec:2,imp:1,kind:'mcq',form:'Original: multiple choice',src:'ours',
 prompt:'<p>In CRC, which generator (divisor) guarantees the detection of a <b>single-bit error</b>?</p>',
 o:['101','100','1'],a:0,
 why:'A generator catches every single-bit error if it has at least two terms and its rightmost bit (the x<sup>0</sup> coefficient) is 1. <b>101</b> = x<sup>2</sup> + 1 qualifies.',
 whyNot:{1:'100 ends in 0, so a single error x<sup>i</sup> can be a multiple of it.',2:'1 has only one bit. Every pattern is divisible by 1, so the syndrome is always 0.'}},

{id:'Q3-14',sec:2,imp:1,kind:'multi',form:'Original: choose all that apply',src:'ours',
 prompt:'<p>In CRC, which generators guarantee the detection of an <b>odd number of errors</b>? Pick all that apply.</p>',
 o:['10111','101101','111'],a:[0,1],
 why:'A generator catches every odd number of errors if it is divisible by x + 1 (binary 11), which happens exactly when it has an <b>even number of terms</b>. 10111 and 101101 have four 1s each; 111 has three.'},

{id:'Q3-15',sec:2,imp:1,kind:'fill',form:'Original: compute',src:'ours',
 prompt:'<p>The CRC generator is <b>1100101</b>. What is the probability of detecting a burst error of length…</p>',
 parts:[{label:'a. 5',num:1,ph:'probability'},{label:'b. 7',num:0.96875,tol:0.001,ph:'probability'},{label:'c. 10',num:0.984375,tol:0.001,ph:'probability'}],
 why:'7 bits → degree <b>r = 6</b>. (a) L = 5 ≤ r: always detected, probability <b>1</b>. (b) L = 7 = r + 1: 1 − (½)<sup>5</sup> = <b>0.96875</b>. (c) L = 10 &gt; r + 1: 1 − (½)<sup>6</sup> = <b>0.984375</b>.'},

{id:'Q3-16',sec:2,imp:1,kind:'mcq',form:'Converted: multiple choice',src:'ours',
 orig:'Assume we are sending data items of 16-bit length. If two data items are swapped during transmission, can the traditional checksum detect this error? Explain.',
 prompt:'<p>16-bit data items are sent with the traditional checksum. Two data items are <b>swapped</b> during transmission. Can the checksum detect this?</p>',
 o:['No: addition is commutative, so the sum and the checksum are unchanged','Yes: the wrap-around of carries depends on the order of the items','Only if the two items differ','Yes: the receiver complements the sum, which exposes the order'],a:0,
 why:'The checksum is a sum, and a + b = b + a. Swapped items give the same sum, so the receiver\'s complement is still 0 and it accepts. CRC does not have this weakness.',
 whyNot:{1:'Wrapped one\'s-complement addition gives the same result in any order.',2:'Different items still add up to the same total in either order.',3:'Complementing a sum that didn\'t change changes nothing.'}},

{id:'Q3-17',sec:2,kind:'tf',form:'Converted: true or false',src:'ours',
 orig:'Can the value of a traditional checksum be all 0s (in binary)? Defend your answer.',
 prompt:'<p>Can a traditional checksum be all 0s? True or false.</p>',
 st:[{t:'The checksum can be all 0s.',a:true,why:'The checksum is the complement of the wrapped sum, so it is 0 whenever the wrapped sum is all 1s.'},
     {t:'This happens when the wrapped sum of the data is all 1s (0xFFFF for 16 bits).',a:true,why:'For example the single item 0xFFFF, or 0x1234 + 0xEDCB = 0xFFFF.'},
     {t:'The checksum is 0 only when all the data items are 0.',a:false,why:'All-zero data gives a sum of 0 and a checksum of all 1s (0xFFFF), the opposite.'}],
 why:'Yes. The checksum is all 0s exactly when the wrapped sum is all 1s, for example data 0x1234 and 0xEDCB.'},

{id:'P3-3',sec:2,imp:1,kind:'fill',form:'Original: compute',src:'ours',
 prompt:'<p>What is the maximum effect (bits corrupted) of a <b>2-ms</b> burst of noise on data sent at…</p>',
 parts:[{label:'a. 1500 bps',num:3,ph:'bits'},{label:'b. 12 kbps',num:24,ph:'bits'},{label:'c. 100 kbps',num:200,ph:'bits'},{label:'d. 100 Mbps',num:200000,ph:'bits'}],
 why:'bits = rate × 0.002 s: 1500 × 0.002 = <b>3</b>, 12,000 × 0.002 = <b>24</b>, 100,000 × 0.002 = <b>200</b>, 100,000,000 × 0.002 = <b>200,000</b>. Same noise, far more damage at high speed.'},

{id:'P3-4',sec:2,kind:'fill',form:'Original: compute and interpret',src:'ours',
 prompt:'<p>Apply XOR to each pair, then pick the interpretation.</p>',
 parts:[{label:'a. 10001 ⊕ 10001',ans:['00000'],norm:'bin',ph:'5 bits'},{label:'b. 11100 ⊕ 00000',ans:['11100'],norm:'bin',ph:'5 bits'},{label:'c. 10011 ⊕ 11111',ans:['01100'],norm:'bin',ph:'5 bits'},
   {label:'XOR with all 1s…',sel:['complements (flips) every bit','leaves the word unchanged','gives all 0s'],a:0}],
 why:'(a) A word XOR itself is all 0s, so d(x, x) = 0. (b) XOR with all 0s leaves the word unchanged. (c) XOR with all 1s <b>complements</b> the word: 10011 → 01100.'},

{id:'P3-5',sec:2,kind:'mcq',form:'Converted: multiple choice',src:'ours',
 orig:'Prove that the code represented by the following codewords is not linear. You need to find only one case that violates the linearity. {(00000), (01011), (10111), (11111)}',
 prompt:'<p>Which single fact proves that the code <span class="mono">{00000, 01011, 10111, 11111}</span> is <b>not linear</b>?</p>',
 o:['01011 ⊕ 10111 = 11100, which is not a codeword','00000 ⊕ 01011 = 01011, which is a codeword','11111 ⊕ 11111 = 00000, which is a codeword','It has 4 codewords, which is not a power of 2'],a:0,
 why:'Linear means the XOR of <b>every</b> pair of codewords is a codeword. One pair that fails is enough: 01011 ⊕ 10111 = <b>11100</b> is not in the set. (01011 ⊕ 11111 = 10100 also works.)',
 whyNot:{1:'That pair passes the test. Passing cases can\'t prove anything is broken.',2:'Also passes: any word XOR itself is 00000, which is in the set.',3:'4 = 2<sup>2</sup> is a power of 2, and the count alone never proves linearity either way.'}},

{id:'P3-6',sec:2,imp:1,kind:'fill',form:'Original: compute',src:'ours',
 prompt:'<p>Find each Hamming distance.</p>',
 parts:[{label:'a. d(10000, 00000)',num:1},{label:'b. d(10101, 10000)',num:2},{label:'c. d(00000, 11111)',num:5},{label:'d. d(00000, 00000)',num:0}],
 why:'XOR and count the 1s: 10000 → <b>1</b>, 00101 → <b>2</b>, 11111 → <b>5</b>, 00000 → <b>0</b>.'},

{id:'P3-7',sec:2,kind:'fill',form:'Original: compute',src:'ours',
 prompt:'<p>Table 3.3 is the C(7, 4) CRC code with divisor 1011 (the code in the "Cyclic codes" slide).</p><p>a. Rotate codeword <b>0101100</b> one place left. b. XOR <b>0010110</b> with <b>1111111</b>. Give each result and say whether it is in the table.</p>',
 parts:[{label:'a. 0101100 rotated left',ans:['1011000'],norm:'bin',ph:'7 bits'},{label:'Is it a codeword?',sel:['Yes (dataword 1011)','No'],a:0},{label:'b. 0010110 ⊕ 1111111',ans:['1101001'],norm:'bin',ph:'7 bits'},{label:'Is it a codeword?',sel:['Yes (dataword 1101)','No'],a:0}],
 why:'(a) Rotating left gives <b>1011000</b>, the codeword for 1011, so the cyclic test passes (rotating right gives 0010110, also a codeword). (b) 0010110 ⊕ 1111111 = <b>1101001</b>, the codeword for 1101, so the linear test passes. Two passing tests support, but do not prove, that the code is cyclic and linear.'},

{id:'P3-8',sec:2,imp:1,kind:'fill',form:'Original: compute and defend',src:'ours',
 prompt:'<p>CRC-8 from Table 3.4 is <b>100000111</b>.</p>',
 parts:[{label:'a. Does it detect every single error?',sel:['Yes: more than one term and the rightmost bit is 1','No: it has too many 0s','Only in the data part'],a:0},
   {label:'b. Does it detect every burst of size 6?',sel:['Yes: 6 ≤ r = 8','No: only bursts of 9 or more','Only with probability 1 − (½)⁸'],a:0},
   {label:'c. P(detect a burst of size 9)',num:0.9921875,tol:0.0005,ph:'probability'},
   {label:'d. P(detect a burst of size 15)',num:0.99609375,tol:0.0005,ph:'probability'}],
 why:'r = 8. (a) Yes, it has more than one term and the x<sup>0</sup> coefficient is 1. (b) Yes, every burst of length ≤ 8 is caught. (c) 9 = r + 1: 1 − (½)<sup>7</sup> ≈ <b>0.992</b>. (d) 15 &gt; r + 1: 1 − (½)<sup>8</sup> ≈ <b>0.996</b>.'},

{id:'P3-9',sec:2,imp:1,kind:'fill',form:'Original: compute',src:'ours',
 prompt:'<p>Assuming <b>even parity</b>, find the parity bit for each data unit.</p>',
 parts:[{label:'a. 1001011',ans:['0'],norm:'bin'},{label:'b. 0001100',ans:['0'],norm:'bin'},{label:'c. 1000000',ans:['1'],norm:'bin'},{label:'d. 1110111',ans:['0'],norm:'bin'}],
 why:'Count the 1s: four, two, one, six. Only (c) is odd, so only (c) gets parity bit <b>1</b>.'},

{id:'P3-10',sec:2,imp:1,kind:'fill',form:'Converted: compute (show the division in the CRC machine)',src:'ours',
 orig:'Given the dataword 101001111 and the divisor 10111, show the generation of the CRC codeword at the sender site (using binary division).',
 prompt:'<p>Dataword <b class="mono">101001111</b>, divisor <b class="mono">10111</b>. Generate the CRC codeword at the sender by binary division.</p>',
 parts:[{label:'Dividend (after appending 0s)',ans:['1010011110000'],norm:'bin',ph:'13 bits'},{label:'Remainder',ans:['0101'],norm:'bin',ph:'4 bits'},{label:'Codeword',ans:['1010011110101'],norm:'bin',ph:'13 bits'}],
 why:'The divisor has 5 bits, so append <b>four</b> 0s: 1010011110000. Divide mod 2 by 10111 (quotient 100110111, discarded) and the remainder is <b>0101</b>. Codeword = 101001111 | 0101 = <b>1010011110101</b>. Dividing the codeword by 10111 leaves 0000.',
 note:'The full step-by-step division is in the "CRC division machine" slide: choose the B4 preset.'}
);
