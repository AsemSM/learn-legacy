/* ===================== MODULE 2 · Error detection and correction ===================== */
/* Rebuilt 2026-12-13 with the teaching method (design/teaching/TEACHING-METHOD.md); lesson plan: courses/ics343/ch3/plan/m2.plan.json.
   Class activities sit where the professor places them, solved; drills and sandboxes left the deck for Practice. */
S.push(
{s:2,t:'Module 2',h:'Error detection and correction',
 idea:`<p>Module 1 packed bits into <b>frames</b>, the blocks of bits that the data-link layer sends across one link. On the wire a frame is only a row of 0s and 1s, and noise can flip any of them. The letter H travels as <span class="mono">01001000</span>. If its last bit flips on the way, <span class="mono">01001001</span> arrives, which is the letter I, and nothing on the wire notices. A receiver that passes the frame up as if nothing happened delivers a wrong file or a wrong bank transfer, and nobody knows.</p><p>Every method in this module answers that problem with one trick: the sender adds a few <b>extra bits</b>, computed from the data, and the receiver checks that the data and the extra bits still agree. After the check there are two strategies. The receiver can <b>detect</b> the damage and throw the frame away, so that the frame has to be sent again, or it can <b>correct</b> the damage on the spot.</p><h3 class="tk-sh">The road through the module</h3><p>First, how noise damages bits: one bit, or a run of bits called a burst. Then <b>block codes</b>, where only some bit patterns are allowed, and the <b>Hamming distance</b>, which measures how far apart the allowed patterns are and so how many errors a code can catch. The cheapest code, one <b>parity</b> bit, misses two errors, so <b>2D parity</b> adds checks down the columns. Real links suffer bursts, so LANs use <b>CRC</b>, a code built on division, and the Internet uses the lighter <b>checksum</b>. Last, when resending is too slow, the <b>Hamming code</b> corrects an error instead of only detecting it.</p><p>The skill you will use most is <mark>CRC long division</mark>. It returns in Module 3, where HDLC and PPP frames carry a CRC, and in Chapter 4, where every Ethernet frame ends with a 32-bit CRC.</p>`,
 key:'The sender adds redundant bits computed from the data, and the receiver checks them. Then the receiver either detects the error and discards the data, or corrects it.'},

{s:2,t:'Types of errors',h:'One bit, or a burst',
 idea:`<p>Noise damages bits in two ways. Call the block of bits that is checked as one piece the <b>data unit</b>. In a <b>single-bit error</b>, exactly one bit of the data unit changes: a 0 becomes 1 or a 1 becomes 0. In a <b>burst error</b>, two or more bits change.</p><p>A burst has a <b>length</b>, and the rule is easy to get wrong: the length is measured <mark>from the first corrupted bit to the last corrupted bit</mark>, and the bits in between count even when they survived. The reason is that a burst is a stretch of time in which the line was noisy. Every bit sent in that stretch was at risk, whether or not it happened to flip.</p>`,
 b:`<div id="m2-burstrow"></div>`,after:'m2_burstrow',
 ex:`<p>Number the 16 bits from the left, starting at 1. The sent unit is <span class="mono">0100010001000011</span> and the received one is <span class="mono">0101110101000011</span>. Bits 4, 5 and 8 changed from 0 to 1, while bits 6 and 7 arrived as they were sent. The burst runs from bit 4 to bit 8, so its length is 8 − 4 + 1 = <b>5</b>, although only 3 bits flipped. Subtracting 4 from 8 counts the steps from the first bit to the last, and the + 1 counts the first bit itself.</p>`,
 key:'A single-bit error changes one bit. A burst error changes two or more bits, and its length runs from the first corrupted bit to the last, counting the good bits in between.'},

{s:2,t:'Burst errors',h:'Why bursts are the common case',
 idea:`<p>Bursts are the common case because <b>noise usually lasts longer than one bit</b>. Think of a car horn while someone reads a phone number aloud. The horn lasts about a second. Read slowly, and it drowns one digit; read fast, and it drowns five. Noise on a wire behaves like the horn: it lasts a fixed time, longer than one bit takes to send, so it hits a whole run of bits.</p><p>That gives a formula for the damage: <mark>bits affected = data rate × noise duration</mark>, with the rate in bits per second and the duration in seconds. The prefixes matter: 1 kbps is 1,000 bits per second, 1 Mbps is 1,000,000 bits per second, and 1 ms is 0.001 s. The faster the link, the more bits fit into the same moment of noise, so on fast links bursts are the normal case and single-bit errors are rare. CRC, later in this module, is built to catch exactly these bursts.</p>`,
 ex:`<p>Noise lasts 1/100 s, which is 0.01 s. At 1 kbps it corrupts 1,000 × 0.01 = <b>10 bits</b>. At 1 Mbps it corrupts 1,000,000 × 0.01 = <b>10,000 bits</b>. The noise is the same; the faster link loses a thousand times as many bits.</p>`,
 b:`<div id="m2-burstcalc"></div>`,after:'m2_burst',
 key:'Bits hit by noise = data rate × noise duration (in seconds). The same noise hits more bits on a faster link, so the burst gets bigger.'},

{s:2,t:'Class activity B1',h:'How far does a 2-ms burst reach?',
 idea:`<div class="box tk-act"><span class="k">Class activity B1</span><div><p>What is the maximum number of bits a 2-ms burst of noise can corrupt at 1500 bps, 12 kbps, 100 kbps and 100 Mbps?</p></div></div><p>The car-horn formula answers all four: bits = data rate × noise duration. Before multiplying, put the duration in seconds: 2 ms is 2 × 0.001 s = <mark>0.002 s</mark>. Forgetting that step gives answers a thousand times too large.</p>`,
 b:`<div class="tbl"><table class="plain"><tr><th>Rate</th><th>Bits per second</th><th>Working</th><th>Bits corrupted</th></tr><tr><td>1500 bps</td><td>1,500</td><td>1,500 × 0.002</td><td><b>3</b></td></tr><tr><td>12 kbps</td><td>12,000</td><td>12,000 × 0.002</td><td><b>24</b></td></tr><tr><td>100 kbps</td><td>100,000</td><td>100,000 × 0.002</td><td><b>200</b></td></tr><tr><td>100 Mbps</td><td>100,000,000</td><td>100,000,000 × 0.002</td><td><b>200,000</b></td></tr></table></div><p class="note">The answer is a <b>maximum</b> because the formula counts every bit sent while the noise lasts. Some of those bits may survive, the way bits 6 and 7 survived inside the burst of length 5 in the 16-bit example.</p>`,
 key:'Same noise, far more damage at high speed: a 2-ms burst reaches 3 bits at 1500 bps but 200,000 bits at 100 Mbps.'},

{s:2,t:'Check · burst length',src:'Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 3',q:'Sent <span class="mono">0000000000</span>, received <span class="mono">0001011000</span>. What is the length of the burst error?',
 o:['3','4','5','10'],a:1,
 why:'Number the bits from the left, starting at 1: bits 4, 6 and 7 changed. Burst length runs from the first to the last corrupted bit: 7 − 4 + 1 = <b>4</b>.',
 whyNot:{0:'3 is how many bits changed. Length counts the whole span, including bit 5, which survived.',2:'Count again: positions 4 to 7 is four bits, not five.',3:'That is the size of the data unit, not the burst.'},
 hint:'Find the first and the last corrupted bit.'},

{s:2,t:'Redundancy',h:'Send a little extra so the receiver can check',
 idea:`<p>Noise can flip one bit or thousands, so the receiver needs a way to tell. When you spell your name on the phone you say "B as in Bravo". The extra word carries no new information, but it lets the listener catch a mistake. Error control works the same way: the sender adds <b>redundant bits</b> to the data, computed from the data, so that data and redundant bits are <mark>related in a way the receiver knows</mark>.</p><p>The receiver recomputes that relation from what arrived. If data and redundant bits still fit, it keeps the data and strips the redundant bits off. If they do not fit, something was corrupted on the way. So redundancy is <b>added by the sender and removed by the receiver</b>, and it serves both strategies, detecting errors and correcting them.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 640 236" role="img" aria-label="The sender node adds the redundant bits 1011101 to the data 10100000000101010 and sends both over the medium. The receiver node checks whether they still fit: if yes it keeps the data, if no it rejects the data."><g font-size="14">
<text x="160" y="16" text-anchor="middle" class="lb">Receiver node</text><text x="480" y="16" text-anchor="middle" class="lb">Sender node</text>
<rect class="bx" x="355" y="28" width="250" height="30" rx="6"/><text x="480" y="48" text-anchor="middle"><tspan style="fill:var(--muted)">Data </tspan><tspan font-family="var(--f-mono)">10100000000101010</tspan></text>
<line class="ln" x1="480" y1="58" x2="480" y2="132"/>
<rect class="hl" x="355" y="132" width="250" height="30" rx="6"/><text x="480" y="152" text-anchor="middle" font-family="var(--f-mono)">10100000000101010 <tspan font-weight="700">1011101</tspan></text>
<text x="480" y="180" text-anchor="middle" style="fill:var(--muted)">data and redundancy</text>
<line class="ln" x1="600" y1="162" x2="600" y2="220"/><line class="ln" x1="600" y1="220" x2="40" y2="220"/><line class="ln" x1="40" y1="220" x2="40" y2="162"/><text x="320" y="212" text-anchor="middle" style="fill:var(--muted)">medium</text>
<rect class="hl" x="35" y="132" width="250" height="30" rx="6"/><text x="160" y="152" text-anchor="middle" font-family="var(--f-mono)">10100000000101010 <tspan font-weight="700">1011101</tspan></text>
<line class="ln" x1="160" y1="132" x2="160" y2="110"/><polygon class="bx" points="160,70 200,90 160,110 120,90"/><text x="160" y="95" text-anchor="middle">OK?</text>
<line class="ln" x1="160" y1="70" x2="160" y2="58"/><text x="170" y="66">yes</text>
<line class="ln" x1="120" y1="90" x2="60" y2="90"/><text x="58" y="84" text-anchor="end">no:</text><text x="58" y="104" text-anchor="end" style="fill:var(--muted)">reject</text>
<rect class="bx" x="35" y="28" width="250" height="30" rx="6"/><text x="160" y="48" text-anchor="middle"><tspan style="fill:var(--muted)">Data </tspan><tspan font-family="var(--f-mono)">10100000000101010</tspan></text>
</g></svg></div>`,
 ex:`<p>A relation you can check by hand: take the data <span class="mono">1011</span> and add one bit chosen so that the total number of 1s is even. 1011 holds three 1s, so the extra bit is 1 and <span class="mono">10111</span> is sent. If <span class="mono">10011</span> arrives, the receiver counts three 1s, an odd number, and knows that data and extra bit no longer fit. The figure's 7 redundant bits <span class="mono">1011101</span> come from a stronger relation, CRC division, which this module builds later; for now it is enough that the receiver can recompute them from the 17 data bits.</p>`,
 key:'The sender computes the redundant bits from the data. The receiver recomputes them from what arrived, and if they do not match, the data was corrupted.'},

{s:2,t:'Detection versus correction',h:'"Is it wrong?" versus "where is it wrong?"',
 idea:`<p>Once the receiver can recompute the relation, it can ask one of two questions. <b>Error detection</b> asks only: did <b>any</b> error happen? The answer is yes or no. For detection, one flipped bit and a burst of twenty look the same: either way the frame is thrown away and must be sent again.</p><p><b>Error correction</b> asks much more. To repair the data the receiver must know <b>how many</b> bits are wrong and, more importantly, <mark>where they are</mark>, because fixing a bit means flipping that exact bit back. Every possible answer to "where" is a separate case that the redundant bits must tell apart.</p>`,
 ex:`<p>Take an 8-bit data unit. If exactly one bit is wrong, it can be any of the 8 bits: <b>8 cases</b>. If exactly two bits are wrong, the first can be any of 8 bits and the second any of the other 7, which gives 8 × 7 = 56 choices; but each pair was counted twice (bit 2 then bit 5 is the same pair as bit 5 then bit 2), so there are 56 / 2 = <b>28 cases</b>. Detection only has to tell two answers apart: error or no error. Correcting up to two errors has to tell 1 + 8 + 28 = 37 situations apart (no error, one error, two errors). r redundant bits can spell 2<sup>r</sup> different answers, because each extra bit doubles the count (1 bit gives 2, 2 bits give 4, 3 bits give 8). 2<sup>5</sup> = 32 is fewer than 37 and 2<sup>6</sup> = 64 is enough, so correcting two errors in 8 bits needs at least 6 redundant bits, where detection needs only 1.</p>`,
 b:`<div id="m2-cases"></div>`,after:'m2_cases',
 key:'Detection only answers "did any error happen?" with yes or no. Correction must also find how many bits are wrong and where they are, so it needs far more redundant bits.'},

{s:2,t:'Block coding',h:'Datawords become codewords',
 idea:`<p>Most schemes in this module build the relation as a <b>block code</b>. Start with the smallest one, which the next slides use throughout and call C(3, 2), a name explained below. Its datawords are 2 bits long, and the sender adds 1 extra bit to each, so every codeword is 3 bits long: 00 is sent as 000, 01 as 011, 10 as 101 and 11 as 110.</p><p>Three bits can form 2 × 2 × 2 = 8 patterns, but the sender only ever produces 4 of them. Those 4 are the <b>valid codewords</b>. The other 4 are <b>invalid</b>: the sender never transmits them, so receiving one proves that something changed on the way.</p>`,
 b:`<div class="tbl"><table class="plain mono-t"><tr><th>3-bit pattern</th><th>Valid?</th><th>Dataword it carries</th></tr><tr><td>000</td><td>valid</td><td>00</td></tr><tr><td>001</td><td>invalid</td><td></td></tr><tr><td>010</td><td>invalid</td><td></td></tr><tr><td>011</td><td>valid</td><td>01</td></tr><tr><td>100</td><td>invalid</td><td></td></tr><tr><td>101</td><td>valid</td><td>10</td></tr><tr><td>110</td><td>valid</td><td>11</td></tr><tr><td>111</td><td>invalid</td><td></td></tr></table></div><h3 class="tk-sh">The general names</h3><p>In general the message is split into blocks of <b>k</b> bits, the <b>datawords</b>. The sender adds <b>r</b> redundant bits to each, giving an <b>n</b>-bit <b>codeword</b>, so n = k + r. A code is named C(n, k): the 3-bit code in the table is C(3, 2), with n = 3, k = 2 and r = 1.</p><div class="tk-fm"><div class="tk-fm-r"><span class="tk-fm-l">Valid</span><span class="tk-fm-e">2<sup>k</sup> codewords, one per dataword</span></div><div class="tk-fm-r"><span class="tk-fm-l">Invalid</span><span class="tk-fm-e">2<sup>n</sup> − 2<sup>k</sup> patterns</span></div></div>`,
 ex:`<p>For C(3, 2): 2<sup>2</sup> = 4 valid codewords, and 2<sup>3</sup> − 2<sup>2</sup> = 8 − 4 = 4 invalid patterns, exactly the four "invalid" rows of the table.</p>`,
 key:'Only 2<sup>k</sup> of the 2<sup>n</sup> possible n-bit patterns are valid codewords. If the receiver gets one of the other 2<sup>n</sup> − 2<sup>k</sup> patterns, an error happened.'},

{s:2,t:'Detection in block coding',h:'The receiver can only spot invalid codewords',
 idea:`<p>Now send C(3, 2) across a link. The sender encodes the dataword 01 as the codeword <b>011</b>, and three different things can arrive.</p><div class="tbl"><table class="plain"><tr><th>Received</th><th>Bits changed</th><th>Valid?</th><th>The receiver</th></tr><tr><td class="mono">011</td><td>none</td><td>valid</td><td>extracts 01, correct</td></tr><tr><td class="mono">111</td><td>1, the first bit</td><td>invalid</td><td>discards it</td></tr><tr><td class="mono">000</td><td>2, the second and third bits</td><td>valid (the codeword of 00)</td><td>extracts 00, <b>wrong</b></td></tr></table></div><p>The third case is the danger. Two errors turned one valid codeword into <mark>another valid codeword</mark>, and the receiver, which only knows the list of valid codewords, accepts 000 and delivers 00, a dataword that was never sent. <b>A code detects only the errors it was designed for</b>: C(3, 2) is built to catch one error, not two.</p><h3 class="tk-sh">What every block-code receiver does</h3><p>The sender's encoder, called the <b>generator</b> in the figure, turns each k-bit dataword into an n-bit codeword. The codeword crosses an unreliable link. The receiver's <b>checker</b> looks it up: if it is valid, the dataword is <b>extracted</b>; if not, the codeword is <b>discarded</b>. So detection works only when two things hold: (1) the receiver <b>knows the list of valid codewords</b>, and (2) the error turned the codeword into an <b>invalid</b> one. (CRC, later, reuses the word generator for its divisor.)</p>`,
 b:`<div class="dg"><svg viewBox="0 0 620 150"><g font-size="14"><text x="90" y="18" text-anchor="middle" class="lb">Sender</text><rect class="bx" x="20" y="28" width="140" height="34" rx="6"/><text x="90" y="50" text-anchor="middle">Dataword (k)</text><rect class="bx" x="35" y="78" width="110" height="28" rx="6"/><text x="90" y="97" text-anchor="middle">Generator</text><rect class="hl" x="20" y="114" width="140" height="30" rx="6"/><text x="90" y="134" text-anchor="middle">Codeword (n)</text>
<line class="ln" x1="160" y1="129" x2="440" y2="129"/><text x="300" y="120" text-anchor="middle" style="fill:var(--muted)">unreliable link</text>
<text x="530" y="18" text-anchor="middle" class="lb">Receiver</text><rect class="hl" x="460" y="114" width="140" height="30" rx="6"/><text x="530" y="134" text-anchor="middle">Codeword (n)</text><rect class="bx" x="475" y="78" width="110" height="28" rx="6"/><text x="530" y="97" text-anchor="middle">Checker</text><rect class="bx" x="460" y="28" width="140" height="34" rx="6"/><text x="530" y="50" text-anchor="middle">Dataword (k)</text><text x="420" y="74" text-anchor="end" style="fill:var(--muted)">invalid: discard</text></g></svg></div>`,
 key:'An error is caught only if it turns a valid codeword into an invalid one. Two errors turned 011 into 000, another valid codeword, so the receiver accepted a wrong dataword.'},

{s:2,t:'Hamming distance',h:'Count the bits that differ',
 idea:`<p>The C(3, 2) case turned on a count: 011 and 000 are two flips apart, and two flips were enough to fool the receiver. To reason about any code we need a name for that count. The <b>Hamming distance</b> d(x, y) between two words <b>of equal size</b> is the number of positions where their bits differ. It is also the number of bit flips that turn one word into the other.</p><h3 class="tk-sh">XOR finds the differences</h3><p>The quick way to find it uses <b>XOR</b> (exclusive or), written ⊕. XOR compares two bits: 0 ⊕ 0 = 0, 1 ⊕ 1 = 0, 0 ⊕ 1 = 1 and 1 ⊕ 0 = 1. So XOR gives <b>1 exactly where the two bits differ</b>. Applied position by position to two words, it marks every difference with a 1, which gives the rule: <mark>XOR the words, then count the 1s</mark>. Two facts follow from the four rules: a word XORed with itself gives all 0s, and XOR with all 1s flips every bit of the other word (10011 ⊕ 11111 = 01100).</p>`,
 ex:`<p>d(000, 011): 000 ⊕ 011 = 011, which holds two 1s, so d = <b>2</b>. d(10101, 11110): position by position, 1 ⊕ 1 = 0, 0 ⊕ 1 = 1, 1 ⊕ 1 = 0, 0 ⊕ 1 = 1 and 1 ⊕ 0 = 1, so 10101 ⊕ 11110 = 01011, which holds three 1s, so d = <b>3</b>.</p>`,
 b:`<div id="m2-hd"></div>`,after:'m2_hd',
 key:'The Hamming distance d(x, y) is the number of 1s in x ⊕ y, which is the number of positions where x and y differ.'},

{s:2,t:'Minimum distance',h:'d<sub>min</sub> decides what a code can detect',
 idea:`<p>A code has many pairs of valid codewords, and an error slips through when it carries one codeword exactly onto another. The pair that is easiest to confuse is the closest pair, so the <b>minimum Hamming distance</b> d<sub>min</sub> of a code is the smallest distance between <b>any two valid codewords</b>. It is the weakest spot of the code.</p><h3 class="tk-sh">C(3, 2), every pair</h3><p>Four codewords make six pairs: d(000, 011) = 2, d(000, 101) = 2, d(000, 110) = 2, d(011, 101) = 2 (011 ⊕ 101 = 110), d(011, 110) = 2 (011 ⊕ 110 = 101) and d(101, 110) = 2 (101 ⊕ 110 = 011). The smallest is 2, so d<sub>min</sub> = 2.</p><h3 class="tk-sh">Why s errors need d<sub>min</sub> = s + 1</h3><p>Picture a valid codeword x with a circle of radius s around it: every word that s or fewer flips can reach from x. If the nearest other codeword y lies outside that circle, then s errors can never land on a valid word. They always produce an invalid word, and the receiver detects them. y lies outside the circle when d(x, y) is at least s + 1. So to guarantee detecting up to s errors, a code needs <mark>d<sub>min</sub> = s + 1</mark> (or more). Turned round, a code detects up to s = d<sub>min</sub> − 1 errors.</p>`,
 b:`<div id="m2-dmin"></div>`,after:'m2_dmin',
 ex:`<p>C(3, 2) has d<sub>min</sub> = 2, so it detects up to s = 2 − 1 = 1 error, and the 011-to-000 case showed 2 errors slipping through. A code with d<sub>min</sub> = 4 detects up to 4 − 1 = 3 errors.</p>`,
 key:'To detect up to s errors, a code needs d<sub>min</sub> = s + 1.'},

{s:2,t:'Linear block codes',h:'XOR two codewords, get a codeword',
 idea:`<p>Six pairs were easy to check for 4 codewords, but a code with 256 codewords has 256 × 255 / 2 = 32,640 pairs. A large family of codes has a shortcut. A <b>linear block code</b> is one where the XOR of <b>any two valid codewords</b> is again a valid codeword. Almost every block code in use today is linear, because the property makes codes easy to build and to analyse.</p><p>Call the number of 1s in a word its <b>weight</b>. For a linear code, <mark>d<sub>min</sub> is the weight of the non-zero codeword with the fewest 1s</mark>.</p><div class="box tk-why"><span class="k">Why the lightest codeword gives d<sub>min</sub></span><div><p>(1) The distance d(x, y) is the weight of x ⊕ y, because the XOR has a 1 exactly where x and y differ. (2) In a linear code x ⊕ y is itself a codeword, and it is not all 0s when x and y differ, so every distance between two codewords is the weight of some non-zero codeword. (3) The other way round, the all-0s word is a codeword, because x ⊕ x = 0…0, and the distance from it to any codeword c is the weight of c. So the distances between codewords are exactly the weights of the non-zero codewords, and the smallest distance is the smallest weight.</p></div></div>`,
 ex:`<p>C(3, 2) is linear: 011 ⊕ 101 = 110, 011 ⊕ 110 = 101 and 101 ⊕ 110 = 011 are all codewords. Its non-zero codewords 011, 101 and 110 each have weight 2, so d<sub>min</sub> = 2, the same answer as the six pairs, found from three words.</p>`,
 b:`<div id="m2-code"></div>`,after:'m2_code',
 key:'In a linear code, the XOR of any two codewords is another codeword. For such a code, d<sub>min</sub> is the number of 1s in the non-zero codeword with the fewest 1s.'},

{s:2,t:'Class activity B2',h:'Codewords and distances',
 idea:`<div class="box tk-act"><span class="k">Class activity B2</span><div><p>a. A 20-bit dataword becomes a 25-bit codeword: k = ?, n = ?, r = ?</p><p>b. An 8-bit dataword gets 2 redundant bits: how many valid and how many invalid codewords?</p><p>c. Find d(10000, 00000), d(10101, 10000), d(00000, 11111) and d(00000, 00000).</p><p>d. To detect 2-bit errors, d<sub>min</sub> must be what?</p></div></div><p>Each part uses one idea of the block-code slides: the names k, r and n; the counts 2<sup>k</sup> and 2<sup>n</sup> − 2<sup>k</sup>; XOR and count the 1s; and the detection rule d<sub>min</sub> = s + 1.</p>`,
 b:`<div class="tbl"><table class="plain"><tr><th>Part</th><th>Working</th><th>Answer</th></tr><tr><td>a</td><td>The dataword is k bits and the codeword n bits, and r = n − k = 25 − 20</td><td>k = 20, n = 25, r = <b>5</b></td></tr><tr><td>b</td><td>k = 8 and r = 2, so n = 10. Valid: 2<sup>8</sup> = 256. Invalid: 2<sup>10</sup> − 2<sup>8</sup> = 1024 − 256</td><td><b>256</b> valid, <b>768</b> invalid</td></tr><tr><td>c</td><td class="mono">10000 ⊕ 00000 = 10000<br>10101 ⊕ 10000 = 00101<br>00000 ⊕ 11111 = 11111<br>00000 ⊕ 00000 = 00000</td><td><b>1</b>, <b>2</b>, <b>5</b> and <b>0</b></td></tr><tr><td>d</td><td>s = 2, so d<sub>min</sub> = s + 1 = 2 + 1</td><td>d<sub>min</sub> = <b>3</b></td></tr></table></div><p class="note">d(00000, 00000) = 0 because a word differs from itself nowhere. A distance of 0 never appears between two different codewords.</p>`},

{s:2,t:'Check · d<sub>min</sub>',src:'Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 14',q:'A linear code has the codewords <span class="mono">0000, 0111, 1011, 1100</span>. What is d<sub>min</sub>?',
 o:['1','2','3','4'],a:1,
 why:'For a linear code, d<sub>min</sub> is the fewest 1s in a non-zero codeword: 0111 and 1011 have three, but <b>1100 has two</b>. Check: d(0111, 1011) = 2.',
 whyNot:{0:'No two codewords differ in only one bit.',2:'3 is the most common weight here, but d<sub>min</sub> is the <b>smallest</b>.',3:'4 is the word length. d(0000, 1100) is only 2.'},
 hint:'Count the 1s in each non-zero codeword and take the smallest.'},

{s:2,t:'Parity-check code',h:'One extra bit makes the count of 1s even',
 idea:`<p>Look again at C(3, 2): its codewords 000, 011, 101 and 110 all hold an even number of 1s. Its extra bit was chosen to make the count of 1s even, and that is the cheapest detecting code there is. With 4 data bits instead of 2 the code is <b>C(5, 4)</b>: n = k + 1, and the one added bit, the <b>parity bit</b>, is chosen so that every codeword holds an <mark>even number of 1s</mark> (even parity).</p><p>The dataword <span class="mono">1011</span> holds three 1s, an odd count, so its parity bit must be 1: the codeword is <span class="mono">1011<b>1</b></span>, with four 1s. The dataword <span class="mono">1100</span> already holds two 1s, so its parity bit is 0: <span class="mono">11000</span>.</p>`,
 b:`<div class="tbl"><table class="plain mono-t"><tr><th>Dataword</th><th>1s</th><th>Codeword</th><th></th><th>Dataword</th><th>1s</th><th>Codeword</th></tr><tr><td>0000</td><td>0</td><td>0000<b>0</b></td><td></td><td>1000</td><td>1</td><td>1000<b>1</b></td></tr><tr><td>0001</td><td>1</td><td>0001<b>1</b></td><td></td><td>1001</td><td>2</td><td>1001<b>0</b></td></tr><tr><td>0010</td><td>1</td><td>0010<b>1</b></td><td></td><td>1010</td><td>2</td><td>1010<b>0</b></td></tr><tr><td>0011</td><td>2</td><td>0011<b>0</b></td><td></td><td>1011</td><td>3</td><td>1011<b>1</b></td></tr><tr><td>0100</td><td>1</td><td>0100<b>1</b></td><td></td><td>1100</td><td>2</td><td>1100<b>0</b></td></tr><tr><td>0101</td><td>2</td><td>0101<b>0</b></td><td></td><td>1101</td><td>3</td><td>1101<b>1</b></td></tr><tr><td>0110</td><td>2</td><td>0110<b>0</b></td><td></td><td>1110</td><td>3</td><td>1110<b>1</b></td></tr><tr><td>0111</td><td>3</td><td>0111<b>1</b></td><td></td><td>1111</td><td>4</td><td>1111<b>0</b></td></tr></table></div><p class="note">All sixteen codewords of C(5, 4). The parity bit, in bold, is the last bit; an odd count in the "1s" column gets a 1, an even count a 0.</p><div class="box tk-why"><span class="k">Why d<sub>min</sub> is 2</span><div><p>The code is linear: XOR two words with an even number of 1s and the result again has an even number. So d<sub>min</sub> is the fewest 1s in a non-zero codeword. Every non-zero codeword holds at least two 1s (<span class="mono">00011</span> is one with exactly two), because one 1 alone would be an odd count. By d<sub>min</sub> = s + 1, the code is guaranteed to detect s = 1 error. The next slides test how far that goes.</p></div></div>`,
 key:'Even parity: the parity bit makes the total number of 1s even. C(5, 4) has d<sub>min</sub> = 2, so it detects any single-bit error.'},

{s:2,t:'Parity encoder and decoder',h:'Add everything mod 2',
 idea:`<p>A circuit does not count to four and ask whether the answer is even. It adds the bits <b>modulo 2</b>, where 1 + 1 = 0, which is exactly XOR. The running sum flips with every 1 it meets, so it <mark>ends at 1 exactly when the count of 1s is odd</mark>. Name the dataword bits a<sub>3</sub> a<sub>2</sub> a<sub>1</sub> a<sub>0</sub> and the parity bit r<sub>0</sub>. At the receiver the same five positions get new names, b<sub>3</sub> b<sub>2</sub> b<sub>1</sub> b<sub>0</sub> q<sub>0</sub>, because what arrives may differ from what was sent.</p><div class="tk-fm"><div class="tk-fm-r"><span class="tk-fm-l">Sender</span><span class="tk-fm-e">r<sub>0</sub> = a<sub>3</sub> + a<sub>2</sub> + a<sub>1</sub> + a<sub>0</sub> (mod 2)</span></div><div class="tk-fm-r"><span class="tk-fm-l">Receiver</span><span class="tk-fm-e">s<sub>0</sub> = b<sub>3</sub> + b<sub>2</sub> + b<sub>1</sub> + b<sub>0</sub> + q<sub>0</sub> (mod 2)</span></div></div><p>The receiver's result s<sub>0</sub> is called the <b>syndrome</b>. A syndrome of 0 means the count of 1s is still even, so the receiver accepts the dataword; a syndrome of 1 means the count became odd, so it discards the codeword.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 640 170" role="img" aria-label="Encoder: the dataword 1011 goes into a generator that adds the bits mod 2 and gives the parity bit 1, so the codeword 10111 is sent. Decoder: the checker adds the five received bits mod 2, gets the syndrome 0, and the decision logic accepts 1011."><g font-size="14">
<text x="150" y="16" text-anchor="middle" class="lb">Sender: encoder</text><text x="490" y="16" text-anchor="middle" class="lb">Receiver: decoder</text>
<rect class="bx" x="40" y="26" width="220" height="30" rx="6"/><text x="150" y="46" text-anchor="middle">Dataword a₃a₂a₁a₀ = <tspan font-family="var(--f-mono)">1011</tspan></text>
<line class="ln" x1="150" y1="56" x2="150" y2="70"/><rect class="bx" x="40" y="70" width="220" height="30" rx="6"/><text x="150" y="90" text-anchor="middle">Generator: r₀ = 1+0+1+1 = 1</text>
<line class="ln" x1="150" y1="100" x2="150" y2="116"/><rect class="hl" x="40" y="116" width="220" height="30" rx="6"/><text x="150" y="136" text-anchor="middle">Codeword <tspan font-family="var(--f-mono)">1011<tspan font-weight="700">1</tspan></tspan></text>
<line class="ln" x1="260" y1="131" x2="380" y2="131"/><text x="320" y="123" text-anchor="middle" style="fill:var(--muted)">link</text>
<rect class="hl" x="380" y="116" width="220" height="30" rx="6"/><text x="490" y="136" text-anchor="middle">Received b₃b₂b₁b₀q₀ = <tspan font-family="var(--f-mono)">10111</tspan></text>
<line class="ln" x1="490" y1="116" x2="490" y2="100"/><rect class="bx" x="380" y="70" width="220" height="30" rx="6"/><text x="490" y="90" text-anchor="middle">Checker: s₀ = 1+0+1+1+1 = 0</text>
<line class="ln" x1="490" y1="70" x2="490" y2="56"/><rect class="bx" x="380" y="26" width="220" height="30" rx="6"/><text x="490" y="46" text-anchor="middle">Decision: s₀ = 0, accept <tspan font-family="var(--f-mono)">1011</tspan></text>
</g></svg></div>`,
 ex:`<p>Sender: 1 + 0 + 1 + 1 = 3, and 3 mod 2 = <b>1</b>, the same parity bit that counting gave. Receiver, if <span class="mono">10111</span> arrives untouched: 1 + 0 + 1 + 1 + 1 = 4, and 4 mod 2 = <b>0</b>, so the syndrome is 0 and the receiver accepts <span class="mono">1011</span>.</p>`,
 key:'The sender sets the parity bit to the sum of the data bits mod 2. The receiver adds all the received bits mod 2 to get the syndrome: 0 means accept, 1 means discard. It learns that the count is wrong, never which bit.'},

{s:2,t:'Five scenarios',h:'What parity catches and what it misses',
 idea:`<p>So which kinds of damage make the count of 1s odd? Send the dataword 1011 as the codeword <span class="mono">10111</span> and damage it in five ways. The column that decides each case is the number of 1s that arrive.</p>`,
 b:`<div class="tbl"><table class="plain"><tr><th>Case</th><th>Received</th><th>Flips</th><th>1s</th><th>s<sub>0</sub></th><th>Result</th></tr><tr><td>No error</td><td class="mono">10111</td><td>0</td><td>4</td><td>0</td><td>Dataword 1011 accepted</td></tr><tr><td>One data bit flipped</td><td class="mono">10011</td><td>1</td><td>3</td><td>1</td><td>Discarded</td></tr><tr><td>Parity bit r<sub>0</sub> flipped</td><td class="mono">10110</td><td>1</td><td>3</td><td>1</td><td>Discarded (the data was fine)</td></tr><tr><td><b>r<sub>0</sub> and a<sub>3</sub> flipped</b></td><td class="mono"><b>00110</b></td><td><b>2</b></td><td><b>2</b></td><td><b>0</b></td><td><b>Wrong dataword 0011 accepted</b></td></tr><tr><td>a<sub>3</sub>, a<sub>2</sub>, a<sub>1</sub> flipped</td><td class="mono">01011</td><td>3</td><td>3</td><td>1</td><td>Discarded</td></tr></table></div><h3 class="tk-sh">Why even numbers slip through</h3><p><mark>Every flipped bit changes the count of 1s by exactly one</mark>, turning an even count odd or an odd count even. One flip or three flips leave the count odd, and the receiver discards. Two flips undo each other: 4 ones became 2, still even. So parity <mark>detects any odd number of errors and never an even number</mark>.</p><p class="note"><b>Watch the third case.</b> Only the parity bit flipped and the four data bits arrived intact, yet the codeword is thrown away, because the receiver cannot tell which of the five bits changed.</p><p>The fourth case is the weakness to fix. Two errors in the same unit are invisible to a parity bit that looks along that unit. What if a second set of parity bits looked across the units?</p>`,
 key:'Parity detects any odd number of errors and never an even number, because each flip changes the count of 1s by one.'},

{s:2,t:'Check · parity',src:'Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 19',q:'A C(5, 4) even-parity codeword suffers <b>two</b> bit errors, both in the data part. What happens at the receiver?',
 o:['Syndrome 1, discarded','Syndrome 0, the correct dataword is accepted','Syndrome 0, a wrong dataword is accepted','Syndrome 1, the parity bit is corrected'],a:2,
 why:'Two flips keep the count of 1s even, so the syndrome is 0 and the codeword is accepted. Since data bits changed, the extracted dataword is <b>wrong</b>.',
 whyNot:{0:'Two flips leave the count even. Only an odd number of flips makes the syndrome 1.',1:'The data bits changed, so the dataword can\'t be the correct one.',3:'Simple parity never corrects anything; it can only say yes or no.'},
 hint:'Does flipping two bits change whether the count of 1s is even?'},

{s:2,t:'Two-dimensional parity',h:'Parity on every row and every column',
 idea:`<p>Lay several data units out as the rows of a table and give every row its parity bit, as C(5, 4) did. Then add one more row that holds a parity bit for every <b>column</b>. Two errors in one row cancel along that row, but <mark>they sit in two different columns, so the columns can still see them</mark>. The receiver re-checks every row and every column, and any line with an odd count of 1s means an error.</p><h3 class="tk-sh">Building the block</h3><p>The data is four 7-bit units: <span class="mono">1100111</span>, <span class="mono">1011101</span>, <span class="mono">0111001</span> and <span class="mono">0101001</span>, one per row. First each row is counted: 5, 5, 4 and 3 ones, so the row parity bits are 1, 1, 0 and 1. Then each of the 8 columns is counted downwards, the new parity column included: 2, 3, 2, 3, 2, 1, 4 and 3. Each odd count gets a 1, so the column-parity row is <span class="mono">01010101</span>.</p>`,
 b:`<div id="m2-p2dg"></div>`,after:'m2_p2dg',
 ex:`<p>The sender transmits the five rows one after another, 40 bits for 28 bits of data: <span class="mono">11001111 10111011 01110010 01010011 01010101</span>. The last bit of the column-parity row checks the row parities 1, 1, 0 and 1: three 1s, an odd count, so it is 1.</p>`,
 key:'The sender adds a parity bit to every row, then a row of parity bits under every column, the parity column included. The receiver re-checks every row and every column.'},

{s:2,t:'At the receiver',h:'One error has an address',
 idea:`<p>Suppose one bit is flipped on the way: row 2, column 3, where a 1 arrives as 0. The receiver recounts every row and every column of the block it received. Next to it is the case that defeated a single parity bit: two flips in the same row, at columns 3 and 6.</p>`,
 b:`<div id="m2-p2d1"></div>`,after:'m2_p2d1',
 ex:`<p><b>One error.</b> Row 2 drops from 6 ones to 5 and fails; column 3 drops from 2 ones to 1 and fails; every other row and column still holds an even count. The bad bit must sit where the failing row and the failing column cross, so the receiver has not only <b>detected</b> the error, it has <mark>located</mark> it, and could flip it back.</p><p><b>Two errors in row 2.</b> Row 2 is back to 6 ones and passes, because the two flips cancel along the row. But the flips sit in columns 3 and 6, which now hold 1 and 3 ones and fail. The pair is <b>detected</b>; with two failing columns and no failing row, it is not located.</p>`,
 key:'One error fails one row and one column, and sits where they cross. Two errors in one row pass the row but fail two columns.'},

{s:2,t:'2D parity',h:'What 2D parity catches and what it misses',
 idea:`<p>More errors make the picture less clear, and at four errors it can go wrong. The first block has three errors: row 1 column 2, row 2 column 4 and row 3 column 4. The second has four errors placed on the corners of a rectangle: rows 1 and 3, columns 2 and 5.</p>`,
 b:`<div id="m2-p2dl"></div>`,after:'m2_p2dl',
 ex:`<p><b>Three errors</b> fail rows 1, 2 and 3 and column 2. Column 4 holds two of the flips, which cancel there. The error is detected, but there is no single crossing to fix. <b>Four errors at the corners of a rectangle</b> put two flips in each of rows 1 and 3 and two in each of columns 2 and 5, so every count stays even and nothing fails: the receiver accepts a block with four wrong bits.</p><div class="tbl"><table class="plain"><tr><th>Errors</th><th>Lines that fail</th><th>Detected</th><th>Located</th></tr><tr><td>1</td><td>one row and one column</td><td>yes</td><td>yes, at the crossing</td></tr><tr><td>2 in one row</td><td>two columns</td><td>yes</td><td>no</td></tr><tr><td>2 in different rows and columns</td><td>two rows and two columns</td><td>yes</td><td>no (four crossings)</td></tr><tr><td>3, as in the first block</td><td>three rows and one column</td><td>yes</td><td>no</td></tr><tr><td><b>4 at rectangle corners</b></td><td><b>none</b></td><td><b>no</b></td><td>no</td></tr></table></div><div class="box tk-why"><span class="k">Why 1, 2 or 3 errors always show</span><div><p>A line fails when it holds an odd number of flips. One flip makes its row odd. Two flips in the same row sit in two different columns, one flip each, so both columns fail; two flips in different rows put one flip in each row, so both rows fail. Three flips cannot pair up in every row: the rows' flip counts add up to 3, an odd number, so at least one row holds an odd count and fails. Only with four flips can every row and every column hold an even number, and the smallest such pattern is the rectangle.</p></div></div><p>So 2D parity always detects 1, 2 or 3 errors. The blind spot is <mark>four errors at the corners of a rectangle</mark>, where each pair cancels in its row and in its column.</p><div class="box tk-why"><span class="k">Keep this idea</span><div><p>A failing row and a failing column together name one cell. The Hamming code at the end of this module makes that address exact, without the grid.</p></div></div>`,
 key:'2D parity always detects 1, 2 or 3 errors, and it locates a single error where the failing row and column cross. Four errors at the corners of a rectangle are missed.'},

{s:2,t:'Class activity B3',h:'Find the parity bit',
 idea:`<div class="box tk-act"><span class="k">Class activity B3</span><div><p>Assuming even parity, find the parity bit for each data unit: a. <span class="mono">1001011</span>, b. <span class="mono">0001100</span>, c. <span class="mono">1000000</span>, d. <span class="mono">1110111</span>.</p></div></div><p>Count the 1s in each unit. <mark>An odd count needs a parity bit of 1</mark> to become even; an even count already is even, so its parity bit is 0.</p>`,
 b:`<div class="tbl"><table class="plain"><tr><th></th><th>Data unit</th><th>1s</th><th>Parity bit</th><th>Sent</th></tr><tr><td>a.</td><td class="mono">1001011</td><td>4, even</td><td><b>0</b></td><td class="mono">1001011<b>0</b></td></tr><tr><td>b.</td><td class="mono">0001100</td><td>2, even</td><td><b>0</b></td><td class="mono">0001100<b>0</b></td></tr><tr><td>c.</td><td class="mono">1000000</td><td>1, odd</td><td><b>1</b></td><td class="mono">1000000<b>1</b></td></tr><tr><td>d.</td><td class="mono">1110111</td><td>6, even</td><td><b>0</b></td><td class="mono">1110111<b>0</b></td></tr></table></div><p class="note">Only unit c needs a 1: its single 1 becomes two. Every codeword in the last column holds an even number of 1s.</p><p>Parity, flat or in two directions, was built for scattered errors. On a real wire, noise usually lasts longer than one bit and flips a run of neighbours, a burst, and an even number of flips in one unit is exactly what a parity bit cannot count. That is why LANs and WANs use the next method, CRC.</p>`},

{s:2,t:'Cyclic codes',h:'Rotate a codeword, still a codeword',
 idea:`<p>The method LANs and WANs use against bursts is the <b>CRC</b> (cyclic redundancy check), and its name comes from the family it belongs to. A <b>cyclic code</b> is a linear code with one extra property: <mark>rotating any codeword gives another codeword</mark>. To rotate left, every bit moves one place to the left and the bit pushed off the left end comes back on the right.</p><p>The table is the textbook's C(7, 4) CRC code (Table 3.3): 16 codewords of 7 bits, each a 4-bit dataword followed by 3 redundant bits. The redundant bits come from dividing by 1011, which the next slides teach; here only the rotation matters. The Ethernet frame in Chapter 4 ends with a CRC of the same kind, only longer.</p><div class="tbl"><table class="plain mono-t"><tr><th>Dataword</th><th>Codeword</th><th></th><th>Dataword</th><th>Codeword</th></tr><tr><td>0000</td><td>0000000</td><td></td><td>1000</td><td>1000101</td></tr><tr><td>0001</td><td>0001011</td><td></td><td>1001</td><td>1001110</td></tr><tr><td>0010</td><td>0010110</td><td></td><td>1010</td><td>1010011</td></tr><tr><td>0011</td><td>0011101</td><td></td><td>1011</td><td>1011000</td></tr><tr><td>0100</td><td>0100111</td><td></td><td>1100</td><td>1100010</td></tr><tr><td>0101</td><td>0101100</td><td></td><td>1101</td><td>1101001</td></tr><tr><td>0110</td><td>0110001</td><td></td><td>1110</td><td>1110100</td></tr><tr><td>0111</td><td>0111010</td><td></td><td>1111</td><td>1111111</td></tr></table></div>`,
 b:`<div id="m2-cyc"></div>`,after:'m2_cyc',
 ex:`<p>Rotate <span class="mono">1011000</span> left: the leading 1 leaves the left end and returns on the right, giving <span class="mono">0110001</span>. Both are in the table: 1011000 is the codeword of the dataword 1011, and 0110001 is the codeword of 0110.</p><p class="note">Rotation only names the family; nobody computes with it. What you will do with CRC is division, which comes next.</p>`,
 key:'In a cyclic code, rotating any codeword gives another codeword. CRC is the cyclic code used in LANs and WANs, and it is computed by division.'},

{s:2,t:'How CRC works',h:'Make the codeword divide exactly',
 idea:`<p>CRC turns error detection into a divisibility test. Sender and receiver agree on a <b>divisor</b>, which CRC also calls the <b>generator</b>. The sender builds a codeword that the divisor goes into <b>exactly</b>, with remainder 0. The receiver divides what arrives by the same divisor: a remainder of 0 means it accepts, any other remainder means bits were damaged.</p><h3 class="tk-sh">First in ordinary numbers</h3><p>Say the data is the digit 1 and the agreed divisor is 7. The sender appends three zeros to make room, giving 1000, and divides: 1000 = 7 × 142 + 6, remainder 6. Taking the remainder away gives 1000 − 6 = 994 = 7 × 142, which 7 divides exactly. But the subtraction borrowed from the front: the data digit 1 has become 0, so the data is lost.</p><h3 class="tk-sh">Mod-2 arithmetic has no borrows</h3><p>CRC computes in <b>mod-2 arithmetic</b>. Each column of bits is worked on its own, with no carries and no borrows, and adding and subtracting are both <mark>XOR</mark>: 0 ⊕ 0 = 0, 0 ⊕ 1 = 1, 1 ⊕ 0 = 1 and 1 ⊕ 1 = 0. In ordinary binary 1001 + 1011 = 10100 (9 + 11 = 20), with carries; in mod 2, 1001 ⊕ 1011 = 0010, and 1001 − 1011 gives the same 0010. So when the sender takes the remainder away from the appended zeros, nothing borrows from the dataword: the remainder simply fills in the zeros.</p>`,
 b:`<div class="tk-fm"><div class="tk-fm-r"><span class="tk-fm-l">Sender</span><span class="tk-fm-e">append n − k 0s to the dataword, divide by the divisor, put the remainder in place of the 0s</span></div><div class="tk-fm-r"><span class="tk-fm-l">Receiver</span><span class="tk-fm-e">divide the whole codeword as it arrived; the remainder is the syndrome; all 0s means accept</span></div></div><div class="dg"><svg viewBox="0 0 640 196" role="img" aria-label="CRC encoder: the dataword a3 a2 a1 a0 with three 0s appended goes into the generator, which divides; the remainder r2 r1 r0 follows the dataword in the codeword. CRC decoder: the checker divides the received codeword b3 b2 b1 b0 q2 q1 q0; the syndrome s2 s1 s0 goes to the decision logic, which accepts the dataword or discards it."><g font-size="14">
<text x="150" y="16" text-anchor="middle" class="lb">Sender: encoder</text><text x="490" y="16" text-anchor="middle" class="lb">Receiver: decoder</text>
<rect class="bx" x="40" y="26" width="220" height="30" rx="6"/><text x="150" y="46" text-anchor="middle">Dataword a₃a₂a₁a₀ + <tspan font-family="var(--f-mono)">000</tspan></text>
<line class="ln" x1="150" y1="56" x2="150" y2="72"/><rect class="bx" x="40" y="72" width="220" height="30" rx="6"/><text x="150" y="92" text-anchor="middle">Generator: divide, keep remainder</text>
<line class="ln" x1="150" y1="102" x2="150" y2="118"/><rect class="hl" x="40" y="118" width="220" height="30" rx="6"/><text x="150" y="138" text-anchor="middle">Codeword a₃a₂a₁a₀ r₂r₁r₀</text>
<line class="ln" x1="260" y1="133" x2="380" y2="133"/><text x="320" y="125" text-anchor="middle" style="fill:var(--muted)">link</text>
<rect class="hl" x="380" y="118" width="220" height="30" rx="6"/><text x="490" y="138" text-anchor="middle">Codeword b₃b₂b₁b₀ q₂q₁q₀</text>
<line class="ln" x1="490" y1="118" x2="490" y2="102"/><rect class="bx" x="380" y="72" width="220" height="30" rx="6"/><text x="490" y="92" text-anchor="middle">Checker: divide → syndrome s₂s₁s₀</text>
<line class="ln" x1="490" y1="72" x2="490" y2="56"/><rect class="bx" x="380" y="26" width="220" height="30" rx="6"/><text x="490" y="46" text-anchor="middle">Decision logic: 000 accept</text>
<text x="490" y="176" text-anchor="middle" style="fill:var(--muted)">any other syndrome: discard</text>
</g></svg></div>`,
 ex:`<p>Why the codeword divides exactly: the dividend with zeros appended equals quotient × divisor + remainder. Taking the remainder away leaves quotient × divisor, a multiple of the divisor. In mod 2, taking away is the same as adding, and adding the remainder to the appended zeros only writes the remainder into them, so the dataword in front is untouched. The receiver does the same division on the whole codeword, with nothing appended, and its remainder, the <b>syndrome</b>, is all 0s when nothing changed.</p>`,
 key:'The sender appends r zeros, divides mod 2 (XOR), and puts the remainder in place of the zeros. The receiver divides the whole codeword again, and a syndrome of all 0s means accept.'},

{s:2,t:'Division in the encoder',h:'1001 divided by 1011, step by step',
 idea:`<p>Now a real division: dataword <b>1001</b>, divisor <b>1011</b>. The divisor has 4 bits, so every remainder fits in 3 bits: r = 4 − 1 = 3 = n − k, and with k = 4 the codeword has n = 4 + 3 = 7 bits, a C(7, 4) code. Append three zeros, giving the dividend 1001<span style="color:var(--muted)">000</span>.</p><p>Each step looks at a window as wide as the divisor. If its <b>leftmost bit is 1</b>, the divisor "goes in": write 1 in the quotient and XOR the window with the divisor. If it is <b>0</b>, write 0 and XOR with 0000. Then drop the leading 0 and bring down the next bit. The rule "multiply = AND, subtract = XOR" says the same: the quotient bit times the divisor is a bit-by-bit AND (1 AND a bit keeps the bit, 0 AND a bit gives 0), so it gives 1011 or 0000, and subtracting is XOR.</p>`,
 b:`<div id="m2-enc"></div>`,after:'m2_enc',
 steps:[
  {show:function(){return m2_divPre('1001000','1011',0,{zerosAt:4,cur:true})},why:'Dividend 1001000, divisor 1011. The first window is the first 4 bits, <b>1001</b>.'},
  {show:function(){return m2_divPre('1001000','1011',1,{zerosAt:4,cur:true})},why:m2_stepWhy(m2_div('1001000','1011').steps[0],'1011')},
  {show:function(){return m2_divPre('1001000','1011',2,{zerosAt:4,cur:true})},why:m2_stepWhy(m2_div('1001000','1011').steps[1],'1011')},
  {show:function(){return m2_divPre('1001000','1011',3,{zerosAt:4,cur:true})},why:m2_stepWhy(m2_div('1001000','1011').steps[2],'1011')},
  {show:function(){return m2_divPre('1001000','1011',4,{zerosAt:4})},why:m2_stepWhy(m2_div('1001000','1011').steps[3],'1011')+' The quotient 1010 is <b>discarded</b>; only the remainder matters. Codeword: 1001 | <mark>110</mark> = <b>1001110</b>.'}
 ],
 key:'If the leftmost bit of the window is 1, XOR the window with the divisor. If it is 0, XOR it with all zeros. The quotient is thrown away, and only the remainder is kept.'},

{s:2,t:'Division in the decoder',h:'Zero syndrome or not',
 idea:`<p>The receiver of 1001110 divides by the same divisor 1011, but <b>without appending anything</b>: the 3 redundant bits already sit where the zeros were. Two cases, side by side: the codeword arriving intact, and the same codeword with bit a<sub>0</sub>, the fourth bit from the left, flipped from 1 to 0, so that 1000110 arrives.</p>`,
 b:`<div id="m2-decdiv"></div>`,after:'m2_decdiv',
 ex:`<p><b>Intact, 1001110.</b> 1001 ⊕ 1011 = 0010; bring down 1: 0101 ⊕ 0000 = 0101; bring down 1: 1011 ⊕ 1011 = 0000; bring down 0: 0000 ⊕ 0000 = 0000. The syndrome is <b>000</b>, so the receiver accepts and keeps the dataword 1001.</p><p><b>Corrupted, 1000110.</b> 1000 ⊕ 1011 = 0011; bring down 1: 0111 ⊕ 0000 = 0111; bring down 1: 1111 ⊕ 1011 = 0100; bring down 0: 1000 ⊕ 1011 = 0011. The syndrome is <b>011</b>. <mark>Non-zero, so the dataword is discarded.</mark></p>`,
 key:'The receiver divides the codeword as it arrived, with no zeros appended. A syndrome of 000 means accept, and any other syndrome means discard.'},

{s:2,t:'Check · mod-2 division',src:'Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 26',q:'In CRC division, the current window is <span class="mono">0110</span> and the divisor is <span class="mono">1011</span>. What do you XOR the window with?',
 o:['1011, because the window is not zero','0000, because its leftmost bit is 0','1011, then shift the quotient left','Nothing: stop, 0110 is the remainder'],a:1,
 why:'The decision only looks at the <b>leftmost bit</b>. It is 0, so the divisor does not go in: quotient bit 0, XOR with <b>0000</b>.',
 whyNot:{0:'It\'s not about the whole window being zero. Only the leftmost bit decides.',2:'The quotient bit here is 0, and you still use 0000.',3:'You stop only when there is no bit left to bring down. The remainder is one bit shorter than the divisor.'},
 hint:'Which single bit decides?'},

{s:2,t:'Class activity B4',h:'Generate a CRC codeword',
 idea:`<div class="box tk-act"><span class="k">Class activity B4</span><div><p>Dataword <span class="mono">101001111</span>, divisor <span class="mono">10111</span>. How many 0s do you append before dividing? Show the binary division and give the codeword sent.</p></div></div><p>The divisor has 5 bits, so the remainder has 5 − 1 = 4 bits and the sender appends <b>four 0s</b>: the dividend is 101001111<span style="color:var(--muted)">0000</span>, 13 bits. Then the 1001-by-1011 method runs for 9 steps, one per bit of the dataword.</p>`,
 b:`<div id="m2-b4div"></div>`,after:'m2_b4div',
 ex:`<p>1. 10100 ⊕ 10111 = 00011, bring down 1: 00111. 2. 00111 ⊕ 00000 = 00111, bring down 1: 01111. 3. 01111 ⊕ 00000 = 01111, bring down 1: 11111. 4. 11111 ⊕ 10111 = 01000, bring down 1: 10001. 5. 10001 ⊕ 10111 = 00110, bring down 0: 01100. 6. 01100 ⊕ 00000 = 01100, bring down 0: 11000. 7. 11000 ⊕ 10111 = 01111, bring down 0: 11110. 8. 11110 ⊕ 10111 = 01001, bring down 0: 10010. 9. 10010 ⊕ 10111 = 00101, nothing left to bring down.</p><p>The remainder is <b>0101</b> (keep the leading 0: it must have 4 bits), so the codeword is 101001111 followed by 0101: <mark>1010011110101</mark>. The receiver's check: dividing 1010011110101 by 10111 runs the same first six steps, then 11001 ⊕ 10111 = 01110, 11100 ⊕ 10111 = 01011 and 10111 ⊕ 10111 = 00000, leaving 0000. The quotient, 100110111, is thrown away as always.</p>`,
 key:'With a 5-bit divisor, append four 0s; the remainder 0101 replaces them, and the codeword 1010011110101 divides by 10111 with remainder 0000.'},

{s:2,t:'Polynomials',h:'Bits as a polynomial',
 idea:`<p>The rules for choosing a good divisor are written in a different notation, so we need it first. CRC is usually described with <b>polynomials</b>, which are just another way of writing the same bits. Each bit is the coefficient of a power of x, with the rightmost bit as x<sup>0</sup>. A 7-bit pattern a<sub>6</sub> … a<sub>0</sub> becomes a<sub>6</sub>x<sup>6</sup> + … + a<sub>0</sub>x<sup>0</sup>, and the terms with coefficient 0 are dropped. The <b>degree</b> of a polynomial is its highest power, one less than the number of bits.</p><p>So <mark>1000011 = x<sup>6</sup> + x + 1</mark>, of degree 6. Encoding is then polynomial division by the generator g(x). Appending 3 zeros is the same as multiplying by x<sup>3</sup>, so the dataword x<sup>3</sup> + 1 (1001) becomes x<sup>6</sup> + x<sup>3</sup> (1001000) before it is divided by g(x) = x<sup>3</sup> + x + 1 (1011).</p>`,
 b:`<div id="m2-poly"></div>`,after:'m2_poly',
 ex:`<p>The 1001-by-1011 division in polynomials: x<sup>6</sup> ÷ x<sup>3</sup> = x<sup>3</sup>, and x<sup>3</sup> × (x<sup>3</sup> + x + 1) = x<sup>6</sup> + x<sup>4</sup> + x<sup>3</sup>. Subtracting it from x<sup>6</sup> + x<sup>3</sup> (mod 2, equal terms cancel) leaves x<sup>4</sup>. Then x<sup>4</sup> ÷ x<sup>3</sup> = x, and x × (x<sup>3</sup> + x + 1) = x<sup>4</sup> + x<sup>2</sup> + x, which leaves the remainder <b>x<sup>2</sup> + x</b> (110). The quotient x<sup>3</sup> + x is 1010, as in the bit division, and the codeword is x<sup>6</sup> + x<sup>3</sup> + x<sup>2</sup> + x (1001110).</p>`,
 key:'Each bit is the coefficient of one power of x, so 1000011 = x<sup>6</sup> + x + 1. The degree is the number of bits minus 1.'},

{s:2,t:'Standard polynomials',h:'The generators in real use',
 idea:`<p>The standard generators carry their degree in their name: CRC-32 has degree 32. The generator has one more bit than its degree (x<sup>32</sup> down to x<sup>0</sup> is 33 bits), and the remainder it adds has as many bits as the degree, so CRC-32 adds 32 bits to every frame.</p><p>Not every bit pattern makes a good generator. A <b>qualified</b> generator must <b>have at least 2 bits</b>, and <mark>both its leftmost and rightmost bits must be 1</mark>. Together these mean it has at least 2 terms, one of them x<sup>0</sup>. The leftmost bit is the highest power, which sets the degree, so it is 1 by definition. The rightmost 1 (an x<sup>0</sup> term) is what lets the generator catch every single-bit error, as the next slide shows.</p>`,
 b:`<table class="plain"><tr><th>Name</th><th>Bits</th><th>Used in</th></tr><tr><td>CRC-8</td><td>9</td><td>ATM header</td></tr><tr><td>CRC-10</td><td>11</td><td>ATM AAL</td></tr><tr><td>CRC-16</td><td>17</td><td>HDLC</td></tr><tr><td>CRC-32</td><td>33</td><td>LANs</td></tr></table><div id="m2-gen" style="margin-top:14px"></div>`,after:'m2_gen',
 key:'The number in the name is the degree (CRC-32 has degree 32), and the generator has one more bit (33). A qualified generator has at least 2 bits and starts and ends with 1, so it has at least 2 terms.'},

{s:2,t:'CRC performance',h:'Which errors a generator always catches',
 idea:`<p>Write the damage as a pattern too: the <b>error</b> e(x) has a 1 for every flipped bit. The receiver gets codeword + error. Dividing a sum leaves the sum of the two remainders, as with ordinary numbers: 14 divided by 7 leaves 0 and 9 leaves 2, so 14 + 9 = 23 leaves 0 + 2 = 2. The codeword leaves 0, so the syndrome is the remainder of the error alone, and <mark>an error is missed only when the generator divides it exactly</mark>. The table names, for each kind of error, the generators that can never divide it, and why. Let r be the generator's degree.</p>`,
 b:`<div class="tbl"><table class="plain"><tr><th>Errors</th><th>Caught when</th><th>Why</th></tr><tr><td>Single-bit</td><td>always, if the generator is qualified (at least 2 bits, both end bits 1, so at least 2 terms with an x<sup>0</sup> term)</td><td>The error is one term, x<sup>i</sup>. Multiply the generator by anything: the product's highest term comes from the generator's highest term and its lowest term from the generator's x<sup>0</sup> term. They are different powers, so every multiple has at least two terms and is never the single term x<sup>i</sup>.</td></tr><tr><td>Any odd number</td><td>if the generator is divisible by x + 1 (binary 11)</td><td>Put x = 1 into a polynomial: every term becomes 1, so its value is the number of terms mod 2, 0 for an even number of terms and 1 for an odd number. x + 1 at x = 1 is 1 + 1 = 0. A generator divisible by x + 1 is (x + 1) × q(x), so at x = 1 it is 0 × q(1) = 0, and every multiple of it contains the factor x + 1 too and is also 0: every multiple has an even number of terms. An error with an odd number of terms gives 1 at x = 1, so it is never a multiple, and it is caught.</td></tr><tr><td>Burst, L ≤ r</td><td>always</td><td>Pull the 0s to the right of a burst out as a power of x. The error 0001011000 is x<sup>6</sup> + x<sup>4</sup> + x<sup>3</sup> = x<sup>3</sup> × (x<sup>3</sup> + x + 1): the shift x<sup>3</sup> times the burst itself, 1011. In general a burst of length L (first to last corrupted bit) is x<sup>i</sup> times a polynomial b(x) of degree L − 1 that starts and ends with 1. The generator has an x<sup>0</sup> term, so it shares no factor x with x<sup>i</sup> and could only divide b(x). But b(x) has degree L − 1, below r, and a non-zero polynomial of lower degree than the generator is never a multiple of it.</td></tr><tr><td>Burst, L = r + 1</td><td>with probability 1 − (½)<sup>r−1</sup></td><td>Now b(x) has degree r, the same as the generator, so the only multiple it can be is the generator itself. Its first and last bits are 1 and its r − 1 middle bits can be anything; if each is equally likely to be 0 or 1, the chance that all r − 1 match the generator is (½)<sup>r−1</sup>.</td></tr><tr><td>Burst, L &gt; r + 1</td><td>with probability 1 − (½)<sup>r</sup></td><td>Now b(x) has degree above r, so it can be the generator times several different polynomials, not just times 1. Counting those cases gives a miss chance of (½)<sup>r</sup>; the course takes this value as given.</td></tr></table></div><p class="note">Two quick tests follow from the reasons. A polynomial is divisible by x + 1 exactly when it has an <b>even number of terms</b> (an even number of 1s). And r is the <b>degree</b>, one less than the number of bits. On top of this, CRC is fast and simple in hardware: the division runs in a <b>shift register</b>, a row of 1-bit memory cells that shift one place per clock tick, with XOR gates between them.</p>`,
 key:'A burst of length L ≤ r is always detected. A burst of L = r + 1 is detected with probability 1 − (½)<sup>r−1</sup>, and a burst of L > r + 1 with probability 1 − (½)<sup>r</sup>.'},

{s:2,t:'Example',h:'Evaluating CRC-32',
 idea:`<p>Here are four questions about CRC-32, where r = 32, each answered with the facts about single errors and bursts. Its generator has more than one term and a 1 as its rightmost bit.</p>`,
 b:`<div id="m2-c32"></div>`,after:'m2_c32',whole:'all',
 steps:[
  {show:'<p><b>Does it detect every single-bit error?</b></p><p>Yes. It has more than one term, and the coefficient of x<sup>0</sup> is 1.</p>',why:'To catch every single-bit error, a generator only needs more than one term and a 1 as its rightmost bit.'},
  {show:'<p><b>Does it detect a burst of 16 bits?</b></p><p>Yes. r = 32, so every burst of 32 bits or fewer is detected.</p>',why:'16 ≤ 32, and every burst of length L ≤ r is always detected.'},
  {show:'<p><b>A burst of 33 bits?</b></p><p>L = 33 = r + 1, so it is missed with probability (½)<sup>31</sup> = 1 / 2,147,483,648 ≈ 465.7 × 10<sup>−12</sup>, about 465 × 10<sup>−12</sup>.</p>',why:'The miss probability is 1 minus the detect probability: (½)<sup>r−1</sup> = (½)<sup>31</sup>. The two missed probabilities are 465.7 and 232.8 × 10<sup>−12</sup>; the course writes them as about 465 and 233 × 10<sup>−12</sup>, which is close enough, since only the size, about 10<sup>−10</sup>, matters.'},
  {show:'<p><b>A burst of 55 bits?</b></p><p>L = 55 &gt; r + 1 = 33, so it is missed with probability (½)<sup>32</sup> = 1 / 4,294,967,296 ≈ 232.8 × 10<sup>−12</sup>, about 233 × 10<sup>−12</sup>.</p>',why:'Practically never. This is why every Ethernet frame carries a CRC-32.'}
 ],
 key:'CRC-32 catches every burst up to 32 bits and misses longer ones with odds around 10<sup>−10</sup>.'},

{s:2,t:'Class activity B5',h:'Choosing a generator',
 idea:`<div class="box tk-act"><span class="k">Class activity B5</span><div><p>a. Which generator guarantees detecting a single-bit error: 101, 100 or 1?</p><p>b. Which generators guarantee detecting an odd number of errors: 10111, 101101 or 111?</p><p>c. CRC-8 is 100000111. What is the probability of detecting a burst of 9 bits? Of 15 bits?</p></div></div><p>Each part is one rule from the performance table: the single-bit rule (a qualified generator: at least 2 bits, both end bits 1), the x + 1 rule (an even number of terms), and the burst probabilities, which need r, the degree.</p>`,
 b:`<div class="tbl"><table class="plain"><tr><th>Part</th><th>Working</th><th>Answer</th></tr><tr><td>a</td><td>101 is x<sup>2</sup> + 1: qualified, with 3 bits, both end bits 1, two terms. 100 ends in 0. 1 has only one bit.</td><td><b>101</b></td></tr><tr><td>b</td><td>10111 has four 1s and 101101 has four 1s, both even, so both are divisible by x + 1. 111 has three 1s.</td><td><b>10111 and 101101</b></td></tr><tr><td>c</td><td>100000111 has 9 bits, so r = 8. A burst of 9 is L = r + 1: 1 − (½)<sup>7</sup> = 1 − 1/128 = 0.9921875. A burst of 15 is longer than r + 1 = 9: 1 − (½)<sup>8</sup> = 1 − 1/256 = 0.99609375.</td><td><b>≈ 0.992</b> and <b>≈ 0.996</b></td></tr></table></div>`,
 key:'r is the degree, one less than the number of bits: CRC-8 (9 bits) has r = 8.'},

{s:2,t:'Check · generator',id:'m2-check-generator',src:'Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 32',q:'A CRC uses the generator <span class="mono">10011</span>, which is x<sup>4</sup> + x + 1. A burst error of length <b>4</b> hits a codeword. What happens?',
 o:['It is always detected','It is detected with probability 1 − (½)<sup>3</sup>','It is detected with probability 1 − (½)<sup>4</sup>','It can never be detected'],a:0,
 why:'10011 has 5 bits, so its degree is r = 4. A burst of length L = 4 is not longer than r, and every burst with L ≤ r is detected.',
 whyNot:{1:'1 − (½)<sup>3</sup> is the rule for L = r + 1 = 5, one bit longer than this burst.',2:'1 − (½)<sup>4</sup> is the rule for bursts longer than r + 1 = 5.',3:'An error is missed only when the generator divides it, and a burst no longer than the degree is never a multiple of the generator.'},
 hint:'First find r: the degree is one less than the number of bits.'},

{s:2,t:'Checksum',h:'Add it all up, send the complement',
 idea:`<p>CRC needs a division for every frame, which is cheap in hardware. The Internet's software uses a lighter check built on addition, like checking a shopping bill. The sender adds up all the numbers and sends the total along. The receiver adds them again; if its total does not match, something changed.</p><p>The <b>traditional checksum</b> adds one twist so that the receiver's test is simple: the sender sends the <b>complement</b> of the sum, every bit flipped. A number plus its complement is all 1s, because in every position exactly one of the two has a 1 (0110 + 1001 = 1111). So when the receiver adds <b>everything, checksum included</b>, an undamaged message gives all 1s, whose complement is <mark>0, meaning accept</mark>. Because the words have a fixed size, any carry bits that spill past the left end are <b>wrapped around</b> and added back at the right end.</p>`,
 b:`<div id="m2-ck4"></div>`,after:'m2_ck4',whole:'all',
 steps:[
  {show:'<pre class="code m2-div">Data:   7  11  12  0  6\nSum = 7 + 11 + 12 + 0 + 6 = 36 = 100100</pre>',why:'The sender has five 4-bit numbers. Their sum, 36, needs 6 bits, but a word only has 4.'},
  {show:'<pre class="code m2-div">Sum = 36 = 100100\nWrap: 10 + 0100 = 0110 (6)</pre>',why:'Take the bits that spilled over (<b>10</b>) and add them back to the low 4 bits (<b>0100</b>). The wrapped sum is 0110, which is 6.'},
  {show:'<pre class="code m2-div">Wrapped sum = 0110\nChecksum = complement = 1001 (9)\nSent:  7  11  12  0  6  9</pre>',why:'Flip every bit: 0110 becomes <b>1001</b>, which is 9. That is the checksum, sent after the data.'},
  {show:'<pre class="code m2-div">Receiver: 7 + 11 + 12 + 0 + 6 + 9 = 45 = 101101\nWrap: 10 + 1101 = 1111 (15)\nComplement = 0000, accept</pre>',why:'The receiver adds all six numbers: 45. Wrapping gives 1111, all ones, and its complement is <b>0</b>. Accept. One edge case follows: the checksum itself is all 0s exactly when the wrapped sum of the data is all 1s, since the complement of 1111 is 0000. All-zero data does the opposite: its sum is 0000 and its checksum 1111.'}
 ],
 key:'The sender adds the words, wraps the carries back in, and sends the complement of the sum as the checksum. The receiver adds every word plus the checksum, wraps, and complements: 0 means accept. The checksum is all 0s only when the wrapped sum of the data is all 1s.'},

{s:2,t:'Traditional checksum',h:'The 16-bit algorithm',
 idea:`<p>The Internet's traditional checksum does the same with <b>16-bit words</b>, in <b>one's complement</b> arithmetic, which is addition where a carry out of the top bit wraps around to the bottom, exactly like the 4-bit example. The words are written in <b>hexadecimal</b>: each hex digit stands for 4 bits, with A to F meaning 10 to 15, and the prefix 0x marks a hex number. So a 16-bit word is four hex digits, such as 0x3456. Hex numbers add digit by digit from the right, as in decimal, except that a digit carries when its sum reaches 16 instead of 10. For 0x3456 + 0xABCC: 6 + C = 6 + 12 = 18 = 16 + 2, write 2 and carry 1; 5 + C + 1 = 18, write 2 and carry 1; 4 + B + 1 = 4 + 11 + 1 = 16, write 0 and carry 1; 3 + A + 1 = 14 = E. The sum is 0xE022.</p><p>The professor's flowchart for the 16-bit checksum, run in the figure below, has the three steps listed next. It keeps the running Sum in 32 bits, so that the carries pile up in the left half, then folds them back in. <b>Left(Sum)</b> is the upper 16 bits of Sum, and <b>Right(Sum)</b> the lower 16 bits (Sum AND 0000FFFF keeps only the lower 16 bits, since AND gives 1 only where both bits are 1).</p><div class="steps"><div><span><b>Sum = 0.</b> While there are more words: Sum = Sum + next word.</span></div><div><span>While <b>Left(Sum)</b> is not zero: Sum = Left(Sum) + Right(Sum).</span></div><div><span><b>Checksum = complement(Sum)</b>, cut to 16 bits. In hex, complementing replaces each digit d with F − d.</span></div></div><p>The receiver runs the same loop over all the words <b>and</b> the checksum; <mark>a complement of 0 means accept</mark>.</p>`,
 b:`<div id="m2-flow"></div>`,after:'m2_flow',
 ex:`<div class="tk-fm"><div class="tk-fm-r"><span class="tk-fm-l">Add</span><span class="tk-fm-e">0x3456 + 0xABCC = 0xE022</span></div><div class="tk-fm-r"><span class="tk-fm-l">Add</span><span class="tk-fm-e">0xE022 + 0x02BC = 0xE2DE</span></div><div class="tk-fm-r"><span class="tk-fm-l">Add</span><span class="tk-fm-e">0xE2DE + 0xEEEE = 0x1D1CC</span></div><div class="tk-fm-r"><span class="tk-fm-l">Fold</span><span class="tk-fm-e">Left = 0x0001, Right = 0xD1CC: 0x0001 + 0xD1CC = 0xD1CD</span></div><div class="tk-fm-r"><span class="tk-fm-l">Complement</span><span class="tk-fm-e">F−D, F−1, F−C, F−D = 0x2E32</span></div></div><p>After the fold Left(Sum) is 0, so the loop stops. The checksum sent with the four items is <b>0x2E32</b>.</p>`,
 key:'The Internet checksum adds 16-bit words, folds the carries back in with Sum = Left(Sum) + Right(Sum), and sends the complement of the sum as the checksum.'},

{s:2,t:'Example',h:'16-bit checksum at sender and receiver',
 idea:`<p>The sender's four items 0x3456, 0xABCC, 0x02BC and 0xEEEE gave the wrapped sum 0xD1CD and the checksum <b>0x2E32</b>. Now play the receiver in three cases: (a) nothing changes; (b) item 2 arrives as 0xABCE; (c) item 2 arrives as 0xABCE <b>and</b> item 3 as 0x02BA. In each case the receiver adds the four items and the checksum, folds, and complements.</p>`,
 b:`<div class="tbl"><table class="plain mono-t"><tr><th>Case</th><th>Running sum (items 1 to 4, then the checksum)</th><th>Fold</th><th>Complement</th><th>Result</th></tr><tr><td>(a)</td><td>0x3456, 0xE022, 0xE2DE, 0x1D1CC, 0x1FFFE</td><td>0x0001 + 0xFFFE = 0xFFFF</td><td>0x0000</td><td>accept</td></tr><tr><td>(b)</td><td>0x3456, 0xE024, 0xE2E0, 0x1D1CE, 0x20000</td><td>0x0002 + 0x0000 = 0x0002</td><td>0xFFFD</td><td>error detected</td></tr><tr><td>(c)</td><td>0x3456, 0xE024, 0xE2DE, 0x1D1CC, 0x1FFFE</td><td>0x0001 + 0xFFFE = 0xFFFF</td><td>0x0000</td><td><b>accepted, error missed</b></td></tr></table></div>`,
 ex:`<p>In case (c) item 2 went up by 2 (0xABCC to 0xABCE) and item 3 went down by 2 (0x02BC to 0x02BA). After item 3 the running sum is back at 0xE2DE, exactly as in case (a), so everything that follows is the same and the complement is 0x0000. Two changes that <mark>cancel in the sum</mark> are invisible to the checksum.</p>`,
 key:'If one item goes up and another goes down by the same amount (0xABCC + 2 and 0x02BC − 2), the sum stays the same, so the checksum misses the error.'},

{s:2,t:'Class activity B6',h:'Swapped data items',
 idea:`<div class="box tk-act"><span class="k">Class activity B6</span><div><p>A sender transmits 16-bit data items with a traditional checksum. Two of the data items are swapped during transmission. Can the checksum detect this error? A. Yes, always. B. Only if the items differ. C. No, never.</p></div></div><p>The answer is <b>C, no, never</b>. Addition does not care about order (it is commutative), so swapping two items leaves the sum unchanged. Swap the first two items of the 16-bit example and the receiver's running sum is 0xABCC, 0xE022, 0xE2DE, 0x1D1CC and, with the checksum, 0x1FFFE: from the second item on, the same numbers as case (a). The complement is 0x0000 and the frame is accepted. It is the same weakness as case (c): <mark>errors that cancel in a sum are invisible</mark>.</p><h3 class="tk-sh">CRC does not have this weakness</h3><p>In CRC division the position of a bit matters, because each bit is the coefficient of a different power of x. Take two 4-bit items, 1001 and 0110, and the divisor 1011. The sender divides 10010110000 and gets the remainder 011, so it sends 10010110 011. Suppose the two items swap on the way and 01101001 011 arrives.</p>`,
 b:`<div id="m2-swapdiv"></div>`,after:'m2_swapdiv',
 ex:`<p>The receiver divides 01101001011 by 1011: 0110 ⊕ 0000 = 0110; 1101 ⊕ 1011 = 0110; 1100 ⊕ 1011 = 0111; 1110 ⊕ 1011 = 0101; 1011 ⊕ 1011 = 0000; 0000 ⊕ 0000 = 0000; 0001 ⊕ 0000 = 0001; 0011 ⊕ 0000 = 0011. The syndrome is <b>011</b>, not 000, so the swap is detected. The same 1s in different places give a different remainder.</p>`,
 key:'A checksum can never detect reordered items, because addition ignores order. CRC can, because a bit\'s position matters in division.'},

{s:2,t:'Check · checksum',src:'Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 37',q:'4-bit traditional checksum. The data is <b>5, 9, 14</b>. What checksum is sent?',
 o:['2','3','12','13'],a:0,
 why:'The sum is 5 + 9 + 14 = 28 = 11100. Wrapping the carry gives 1 + 1100 = 1101 (13). The checksum is its complement, <b>0010 = 2</b>.',
 whyNot:{1:'That complements 28 mod 16 = 12. You dropped the carry instead of wrapping it.',2:'12 is the sum with the carry thrown away.',3:'13 is the wrapped sum. The checksum is its complement.'},
 hint:'Add the three numbers, wrap the carry back into the low 4 bits, then complement.'},

{s:2,t:'Forward error correction',h:'Fix it without asking again',
 idea:`<p>So far the receiver only threw bad data away: parity, 2D parity, CRC and the checksum all detect. Something must then send the frame again, a <b>retransmission</b>, which costs a round trip: the time for the receiver's request to reach the sender plus the time for the new copy to come back. <b>Forward error correction (FEC)</b> lets the receiver <mark>correct errors without asking for a retransmission</mark>. The encoder still turns k-bit datawords into n-bit codewords, but the receiver's checker now <b>corrects</b> a damaged codeword instead of just discarding it.</p><p>When is that worth the extra redundancy? On links with <b>long delays but enough bandwidth</b>, where waiting for a resend is slow but extra bits are cheap. And in <b>real-time multimedia</b>, where a packet must be played the moment it arrives, so a late copy is useless.</p><p>Correcting asks more than detecting: for an 8-bit unit there were already 8 places for one error and 28 pairs for two. The question is how far apart the codewords must be.</p>`,
 key:'With FEC the receiver corrects errors itself, so nothing is resent. It pays off on links with long delays and in real-time multimedia, where a resent copy would arrive too late.'},

{s:2,t:'Correction needs more distance',h:'d<sub>min</sub> = 2t + 1',
 idea:`<p>Return to the picture used for detection: each valid codeword with a circle around it. To <b>correct</b>, the receiver maps a damaged word back to the <b>nearest</b> valid codeword. Give every codeword a territory of radius t: all words within t flips of it. If no two territories touch, any word with up to t errors sits inside exactly one territory, and the receiver knows which codeword was sent.</p><p>Two territories of radius t stay apart only if their codewords are at least 2t + 1 flips apart. With only 2t, a word t flips from x would also be t flips from y, exactly halfway, and the receiver could not choose. So to correct up to t errors a code needs <mark>d<sub>min</sub> = 2t + 1</mark>. That is expensive: correcting 10 bits needs d<sub>min</sub> = 2 × 10 + 1 = 21, usually far too much redundancy.</p>`,
 b:`<div id="m2-terr"></div>`,after:'m2_terr',
 ex:`<p>Read the rule both ways. A code with d<sub>min</sub> = 3 corrects t = (3 − 1) / 2 = 1 error, or, used only for detection, detects s = 3 − 1 = 2 errors. A code with d<sub>min</sub> = 5 corrects t = 2.</p>`,
 key:'To correct up to t errors, a code needs d<sub>min</sub> = 2t + 1. To only detect up to s errors, it needs d<sub>min</sub> = s + 1.'},

{s:2,t:'Hamming code',h:'How many parity bits?',
 idea:`<p>The <b>Hamming code</b> is the classic FEC code. It has d<sub>min</sub> = 3, and 3 = 2t + 1 gives t = 1, so it can <b>correct any single-bit error</b>. It does so with several parity bits, each checking a different group of positions. For the Hamming code the number of data bits is written <b>m</b> (the k of a block code) and the number of parity bits <b>r</b>.</p><p>How many parity bits does m data bits need? Each of the r parity checks passes or fails, so together they give an r-bit answer, the <b>syndrome</b>, which can take 2<sup>r</sup> values. One value must mean "no error", and each of the m + r positions needs its own value to say "this bit is wrong". So <mark>2<sup>r</sup> ≥ m + r + 1</mark>, and the code uses the smallest r that passes.</p>`,
 ex:`<p>For m = 7: r = 3 gives 2<sup>3</sup> = 8, but 7 + 3 + 1 = 11 values are needed, and 8 &lt; 11. r = 4 gives 2<sup>4</sup> = 16 ≥ 7 + 4 + 1 = 12. So r = 4 and the codeword has 7 + 4 = 11 bits.</p><p>When the two sides are exactly equal, every syndrome value is used. Then n = m + r = 2<sup>r</sup> − 1 and k = n − r: r = 3 gives n = 2<sup>3</sup> − 1 = 7 and k = 7 − 3 = 4, the Hamming(7, 4) code, the row m = 4 of the table.</p>`,
 b:`<table class="plain"><tr><th>Data bits m</th><th>Parity bits r</th><th>Total m + r</th></tr><tr><td>1</td><td>2</td><td>3</td></tr><tr><td>2</td><td>3</td><td>5</td></tr><tr><td>3</td><td>3</td><td>6</td></tr><tr><td>4</td><td>3</td><td>7</td></tr><tr><td>5</td><td>4</td><td>9</td></tr><tr><td>6</td><td>4</td><td>10</td></tr><tr><td>7</td><td>4</td><td>11</td></tr></table><div id="m2-hamr" style="margin-top:14px"></div>`,after:'m2_hamr',
 key:'For m data bits, use the smallest r with 2<sup>r</sup> ≥ m + r + 1. If the two sides are equal, n = 2<sup>r</sup> − 1 and k = n − r.'},

{s:2,t:'Positions and coverage',h:'Parity bits at 1, 2, 4, 8',
 idea:`<p>2D parity found one bad bit where a failing row crossed a failing column. The Hamming code makes that crossing exact, with no grid: each position gets its own combination of parity checks. Where do the r parity bits go, and what does each check? Number the codeword positions from the <b>right</b>, starting at 1: in the 11-bit codeword written on paper, the rightmost bit is position 1 and the leftmost is position 11. (The burst example counted from the left; the Hamming code always counts from the right.) The parity bits sit at the <b>powers of two</b>: 1, 2, 4 and 8. The data bits fill the other positions, 3, 5, 6, 7, 9, 10 and 11.</p><p>Each parity bit is named after its position: r<sub>1</sub> sits at position 1, r<sub>2</sub> at 2, r<sub>4</sub> at 4 and r<sub>8</sub> at 8. Write a position in binary: r<sub>i</sub> checks every position whose binary number has a 1 in the place worth i. So r<sub>1</sub> checks 1, 3, 5, 7, 9, 11; r<sub>2</sub> checks 2, 3, 6, 7, 10, 11; r<sub>4</sub> checks 4, 5, 6, 7, 12, …; r<sub>8</sub> checks 8, 9, 10, 11, 12, …; r<sub>16</sub> checks 16, 17, 18, 19, …. This is why the parity bits sit at the powers of two: a power of two has a single 1 in binary (1, 10, 100, 1000), so its position is checked by its own parity bit and by no other. A flip of a parity bit then fails only that one check and the syndrome names its own position, while every other position, with two or more 1s in binary, is checked by two or more parity bits and can hold data. The formula "for r<sub>i</sub>, bit [1 + log<sub>2</sub>(i)] of the position is 1" says the same, counting the binary places from the right: for r<sub>4</sub>, 1 + log<sub>2</sub>(4) = 3, the third place, which is worth 4.</p>`,
 b:`<div id="m2-hcov"></div>`,after:'m2_hcov',
 ex:`<p>Position 11 is 1011 in binary = 8 + 2 + 1, so r<sub>8</sub>, r<sub>2</sub> and r<sub>1</sub> check it. Position 7 is 0111 = 4 + 2 + 1, so r<sub>4</sub>, r<sub>2</sub> and r<sub>1</sub> check it. No two positions are checked by the same set, so <mark>the set of failing checks spells out the position of the error</mark>. It is the 2D parity crossing again, where a failing row and a failing column named one cell, made exact: four checks name one of up to 15 positions.</p>`,
 key:'Position p is checked by the parity bits whose positions add up to p: 11 = 8 + 2 + 1, so r<sub>8</sub>, r<sub>2</sub> and r<sub>1</sub> check position 11.'},

{s:2,t:'Hamming code example',h:'The sender: 1001101',
 idea:`<p>Encode the data <b>1001101</b>. m = 7, so r = 4 and the codeword has 11 bits. The data fills positions 11, 10, 9, 7, 6, 5 and 3 from left to right: 1 at 11, 0 at 10, 0 at 9, 1 at 7, 1 at 6, 0 at 5 and 1 at 3. Then each parity bit is set by <b>even parity</b> over the other positions it checks, so that its whole group, itself included, holds an even number of 1s.</p>`,
 b:`<div id="m2-hsend"></div>`,after:'m2_hsend',
 steps:[
  {show:function(){return m2_hamSend(0)},why:'Place the data 1001101 into positions 11, 10, 9, 7, 6, 5, 3. Positions 8, 4, 2, 1 wait for parity bits.'},
  {show:function(){return m2_hamSend(1)},why:'<b>r<sub>1</sub></b> covers 3, 5, 7, 9, 11, holding 1, 0, 1, 0, 1: three 1s, so r<sub>1</sub> = <b>1</b> to make it even.'},
  {show:function(){return m2_hamSend(2)},why:'<b>r<sub>2</sub></b> covers 3, 6, 7, 10, 11, holding 1, 1, 1, 0, 1: four 1s, so r<sub>2</sub> = <b>0</b>.'},
  {show:function(){return m2_hamSend(3)},why:'<b>r<sub>4</sub></b> covers 5, 6, 7, holding 0, 1, 1: two 1s, so r<sub>4</sub> = <b>0</b>.'},
  {show:function(){return m2_hamSend(4)},why:'<b>r<sub>8</sub></b> covers 9, 10, 11, holding 0, 0, 1: one 1, so r<sub>8</sub> = <b>1</b>. The codeword is <mark>10011100101</mark>.'}
 ],
 key:'Put the data bits in the positions that are not powers of 2. Then set each parity bit (positions 1, 2, 4, 8) so the positions it checks hold an even number of 1s.'},

{s:2,t:'Hamming code example',h:'The receiver: find and fix the bad bit',
 idea:`<p>The receiver gets <b>10010100101</b>, the codeword 10011100101 with one bit corrupted. It recomputes every parity check over the received bits, now with the parity bit included, and names the checks after the parity bits: P1 is the check of r<sub>1</sub>, P2 of r<sub>2</sub>, and so on. A check whose positions hold an odd number of 1s <b>fails and gives 1</b>; an even count <b>passes and gives 0</b>. Read with the highest check on the left, P8 P4 P2 P1, the results form the <b>syndrome</b>, and the syndrome read as a binary number is <mark>the position of the bad bit</mark>.</p>`,
 b:`<div class="tbl"><table class="plain mono-t"><tr><th>Position</th><th>11</th><th>10</th><th>9</th><th>8</th><th>7</th><th>6</th><th>5</th><th>4</th><th>3</th><th>2</th><th>1</th><th>Count</th></tr><tr><td>Received</td><td>1</td><td>0</td><td>0</td><td>1</td><td><b>0</b></td><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td><td></td></tr><tr><td>P1</td><td>1</td><td></td><td>0</td><td></td><td>0</td><td></td><td>0</td><td></td><td>1</td><td></td><td>1</td><td>3, fails: 1</td></tr><tr><td>P2</td><td>1</td><td>0</td><td></td><td></td><td>0</td><td>1</td><td></td><td></td><td>1</td><td>0</td><td></td><td>3, fails: 1</td></tr><tr><td>P4</td><td></td><td></td><td></td><td></td><td>0</td><td>1</td><td>0</td><td>0</td><td></td><td></td><td></td><td>1, fails: 1</td></tr><tr><td>P8</td><td>1</td><td>0</td><td>0</td><td>1</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td>2, passes: 0</td></tr></table></div>`,
 ex:`<p>P1 checks positions 1, 3, 5, 7, 9 and 11, which hold 1, 1, 0, 0, 0 and 1: three 1s, an odd count, so P1 fails. P2 checks 2, 3, 6, 7, 10 and 11, holding 0, 1, 1, 0, 0 and 1: three 1s, fails. P4 checks 4, 5, 6 and 7, holding 0, 0, 1 and 0: one 1, fails. P8 checks 8, 9, 10 and 11, holding 1, 0, 0 and 1: two 1s, passes. The syndrome P8 P4 P2 P1 = 0111 = 4 + 2 + 1 = <b>7</b>. Position 7 is the only one checked by P1, P2 and P4 but not P8, so the receiver flips bit 7 from 0 back to 1 and gets 10011100101 again.</p><div class="box tk-why"><span class="k">What two errors do</span><div><p>d<sub>min</sub> = 3 corrects only t = 1. Flip positions 7 and 2 of 10011100101 and 10010100111 arrives: P1 holds three 1s and fails, P2 holds four and passes, P4 holds one and fails, P8 holds two and passes. The syndrome is 0101 = 5, so the receiver flips bit 5, a bit that was right, and ends with three wrong bits instead of two.</p></div></div>`,
 key:'Syndrome P8 P4 P2 P1, read in binary, is the position of the error. With two errors it points at a wrong position.'},

{s:2,t:'Check · Hamming syndrome',src:'Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 46',q:'A Hamming receiver finds that <b>P4 and P2 fail</b> and <b>P1 passes</b>. Which position does it flip?',
 o:['3','5','6','None, two checks failed so it is uncorrectable'],a:2,
 why:'In a 7-bit Hamming code (positions 7 to 1) there is no P8, so the syndrome is P4 P2 P1 = 110 = 4 + 2 = <b>6</b>. Position 6 is checked by r<sub>4</sub> and r<sub>2</sub> only.',
 whyNot:{0:'That reads the syndrome backwards (011). P4 is the most significant bit.',1:'5 = 101 would need P4 and P1 to fail.',3:'Several checks failing is normal for one error. The combination names the position.'},
 hint:'Write the syndrome as P4 P2 P1 and read it in binary.'},

{s:2,t:'Class activity B7',h:'Sizing a Hamming code',
 idea:`<div class="box tk-act"><span class="k">Class activity B7</span><div><p>A Hamming code has d<sub>min</sub> = 3, n = 2<sup>r</sup> − 1 and k = n − r. If r = 3, what are n and k? How many parity bits are needed for m = 10 data bits, and how long is that codeword?</p></div></div><p>The first part uses the exact case of the sizing rule, where every syndrome value is used; the second uses the inequality 2<sup>r</sup> ≥ m + r + 1 with the smallest r that passes.</p>`,
 b:`<div class="tk-fm"><div class="tk-fm-r"><span class="tk-fm-l">r = 3</span><span class="tk-fm-e">n = 2<sup>3</sup> − 1 = 7, k = 7 − 3 = 4: Hamming(7, 4)</span></div><div class="tk-fm-r"><span class="tk-fm-l">m = 10, r = 3</span><span class="tk-fm-e">2<sup>3</sup> = 8, need 10 + 3 + 1 = 14: 8 &lt; 14, too few</span></div><div class="tk-fm-r"><span class="tk-fm-l">m = 10, r = 4</span><span class="tk-fm-e">2<sup>4</sup> = 16, need 10 + 4 + 1 = 15: 16 ≥ 15, enough</span></div><div class="tk-fm-r"><span class="tk-fm-l">Codeword</span><span class="tk-fm-e">10 + 4 = 14 bits</span></div></div><p class="note">With m = 10 the formula n = 2<sup>r</sup> − 1 = 15 does not give the length: 15 is what four checks could name, but only 10 data bits are sent, so the codeword is m + r = 14 bits and one syndrome value stays unused.</p>`,
 key:'r = 3 gives Hamming(7, 4). For m = 10 data bits, r = 4 parity bits and a 14-bit codeword.'},

{s:2,t:'Wrap-up',h:'Five tools, one job',
 idea:`<p>Every method in this module adds redundancy computed from the data and checks it at the receiver. Parity counts 1s, 2D parity counts them in two directions, CRC divides, the checksum adds, and the Hamming code overlaps parity checks so that their failures name a position. They differ in what they catch and what they cost.</p>`,
 b:`<div class="tbl"><table class="plain"><tr><th>Method</th><th>Adds</th><th>Catches</th><th>Misses</th></tr><tr><td><b>Parity</b></td><td>1 bit</td><td>any odd number of errors</td><td>any even number</td></tr><tr><td><b>2D parity</b></td><td>a parity bit per row and a parity row</td><td>1, 2 or 3 errors; locates a single error</td><td>4 at rectangle corners</td></tr><tr><td><b>CRC</b></td><td>r-bit remainder (r = degree of the generator)</td><td>single-bit errors, every burst up to r bits, odd numbers of errors (if the generator is divisible by x + 1)</td><td>error patterns that are multiples of the generator (rare)</td></tr><tr><td><b>Checksum</b></td><td>one word</td><td>most changes, as long as they alter the sum</td><td>changes that cancel in the sum, swapped items</td></tr><tr><td><b>Hamming</b></td><td>r parity bits, 2<sup>r</sup> ≥ m + r + 1</td><td>corrects 1 error (d<sub>min</sub> = 3)</td><td>2 errors: it flips a good bit (used only to detect, d<sub>min</sub> = 3 would catch 2)</td></tr></table></div><p>The story in four sentences. Noise flips bits, mostly in bursts, so the sender adds redundancy and the receiver checks it. A code catches s errors when its valid codewords are at least s + 1 flips apart, which is why one parity bit catches one error but misses two. 2D parity, CRC and the checksum detect more cheaply or more strongly, and only the bursts and cancelling changes they were not built for slip through. When a resend is too slow, d<sub>min</sub> = 2t + 1 lets the Hamming code correct, its failing checks spelling out the bad bit's position.</p><p>Next, Module 3 puts these tools to work in real protocols: HDLC and PPP frames end with a CRC, and in Chapter 4 every Ethernet frame ends with a CRC-32.</p>`,
 key:'Parity, 2D parity, CRC and the checksum only detect errors. The Hamming code corrects them. In Module 3, HDLC and PPP frames carry a CRC.'}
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
  'pre.m2-div .m2nb{text-decoration:underline;text-underline-offset:3px}pre.m2-div .cur{background:var(--accent-soft);border-radius:4px;outline:1px solid var(--accent-line)}pre.m2-div .r{background:var(--mark);color:var(--mark-ink);border-radius:4px}pre.m2-div .bad{color:var(--bad);font-weight:700}'+
  '.m2-tbl td,.m2-tbl th{text-align:center}.m2-fl{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}.m2-fl .row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.m2-fl .row label{min-width:150px;font:15px var(--f-ui)}.m2-fl .row .in{max-width:220px}'+
  '.m2-mk{font:600 14px var(--f-ui);min-width:18px}.m2-g2{border-collapse:separate;border-spacing:3px}.m2-g2 td{padding:0}.m2-g2 .pc{border-left:2px solid var(--muted);padding-left:4px}.m2-g2 tr.pr td{border-top:2px solid var(--muted);padding-top:4px}'+
  '.m2-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}@media (max-width:760px){.m2-two{grid-template-columns:minmax(0,1fr)}}'+
  'pre.m2-div{white-space:pre!important;overflow-wrap:normal!important;word-break:normal!important;overflow-x:auto;max-width:100%;box-sizing:border-box}@media (max-width:640px){pre.m2-div{font-size:13px}}'+
  /* models added in the interactive rebuild */
  '.m2-wl{font:500 15.5px/1.5 var(--f-ui);color:var(--ink);margin:0 0 12px}.m2-wl b{font-weight:780}'+
  'button.m2-on{border-color:var(--accent)!important;font-weight:700;background:var(--accent-soft)}'+
  '.m2-yn{display:flex;gap:8px}.m2-yn span{min-width:64px;text-align:center;padding:8px 12px;border:1px solid var(--line);border-radius:10px;font-weight:700}.m2-yn span.m2-on{border-color:var(--accent);background:var(--accent-soft)}'+
  '.m2-strips{display:flex;flex-wrap:wrap;gap:5px;max-height:260px;overflow-y:auto}.m2-ms{display:inline-flex;gap:1px;padding:3px;border:1px solid var(--line);border-radius:5px;background:var(--card)}.m2-ms i{display:block;width:7px;height:13px;background:var(--soft);border-radius:1px}.m2-ms i.on{background:var(--bad)}'+
  '.m2-hdg{display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px 12px;align-items:center}.m2-hdg .lbl{font-family:var(--f-mono)}'+
  '.m2-chain{font:15px var(--f-mono);margin:6px 0 0;overflow-wrap:anywhere;color:var(--muted)}.m2-chain .m2-cur{color:var(--ink);font-weight:700;background:var(--accent-soft);border-radius:4px;padding:0 3px}'+
  '.m2-tbl td.m2-hit,.m2-tbl tr.m2-hit td{background:var(--accent-soft);font-weight:700}'+
  '.m2-rowb{min-height:44px;padding:6px 10px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink);font:500 14px var(--f-ui);cursor:pointer;text-align:left}.m2-sc tr.m2-hit .m2-rowb{border-color:var(--accent)}.m2-sc td{vertical-align:middle}'+
  '.m2-poly{font:16px/1.6 var(--f-mono);margin:4px 0 0;overflow-wrap:anywhere}.m2-zero{color:var(--muted);opacity:.6}'+
  '.m2-gbits{display:flex;flex-wrap:wrap;gap:2px}.m2-gbits span{position:relative;width:16px;height:26px;display:grid;place-items:center;font:600 14px var(--f-mono);border:1px solid var(--line);border-radius:4px;background:var(--card);margin-top:16px}.m2-gbits span.on{background:var(--accent-soft);border-color:var(--accent)}.m2-gbits small{position:absolute;top:-17px;left:0;font:11px var(--f-ui);color:var(--muted);white-space:nowrap}'+
  '.m2-cwbar{display:flex;margin-top:8px;max-width:420px}.m2-cwbar span{flex:3;padding:8px;text-align:center;border:1px solid var(--line);border-radius:8px 0 0 8px;background:var(--card);font-size:14px}.m2-cwbar span.par{flex:2;border-radius:0 8px 8px 0;background:var(--amber-soft);border-color:var(--amber-line)}'+
  '.m2-rules{margin:10px 0 0;padding-left:0;list-style:none}.m2-rules li{margin:2px 0}'+
  '.m2-flowg{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:14px;align-items:start}@media (max-width:760px){.m2-flowg{grid-template-columns:minmax(0,1fr)}}'+
  '.m2-words{display:flex;flex-wrap:wrap;gap:6px}.m2-words span{font:600 14px var(--f-mono);padding:5px 8px;border:1px solid var(--line);border-radius:8px}.m2-words span.done{background:var(--accent-soft);border-color:var(--accent)}.m2-words span.cur{outline:2px solid var(--accent)}.m2-words span.ck{background:var(--amber-soft)}'+
  '.m2-reg{font:600 18px var(--f-mono);padding:8px 10px;border:1px solid var(--line);border-radius:10px;background:var(--card);display:inline-block}.m2-reg .lh{color:var(--amber);margin-right:6px}.m2-reg .rh{color:var(--accent)}'+
  '.m2-cov{border-collapse:separate;border-spacing:2px;font-size:13px}.m2-cov th{padding:0 4px 0 0;text-align:right;font-weight:600}.m2-cov td{width:24px;height:30px;text-align:center;border:1px solid var(--line);border-radius:4px;padding:0}.m2-cov tr:first-child td{border:none}'+
  '.m2-cov td button,.m2-cov th button{min-width:24px;min-height:36px;padding:0 2px;border:1px solid var(--line);border-radius:6px;background:var(--card);color:var(--ink);font:600 13px var(--f-mono);cursor:pointer}.m2-cov th button{min-width:34px}'+
  '.m2-cov td.cov{background:var(--accent-soft)}.m2-cov td.own{background:var(--amber-soft);border-color:var(--amber-line)}.m2-cov td.sel{box-shadow:inset 0 0 0 2px var(--accent)}.m2-cov td.row{font-weight:700}'+
  '.m2-slots{display:flex;flex-wrap:wrap;gap:5px}.m2-slots span{display:flex;flex-direction:column;align-items:center;min-width:60px;padding:4px 6px;border:1px solid var(--line);border-radius:8px;background:var(--card)}.m2-slots small{font:12px var(--f-ui);color:var(--muted)}.m2-slots span.none{background:var(--good-soft);border-color:var(--good)}.m2-slots span.pos{background:var(--accent-soft)}.m2-slots span.free{opacity:.55}.m2-slots span.lost{border-color:var(--bad);border-style:dashed;background:var(--bad-soft)}';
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
/* The receiver's side of the CRC machine as two small multiples: one flipped bit gives a non-zero syndrome; an error that is itself a
   multiple of the divisor (1011 shifted) gives syndrome 000 and slips through. The full machine is for Practice. */
function m2_crcmFig(host){
  if(!window.FIGK){host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return}
  m2_css();var K=FIGK,g='1011',cw='1001110';
  function flip(w,pos){return w.split('').map(function(b,i){return pos.indexOf(i)>=0?(b==='1'?'0':'1'):b}).join('')}
  var cases=[['One bit flipped',[3],'Syndrome not 000: the receiver discards the codeword.'],
    ['Error = 1011 shifted one place',[2,4,5],'Syndrome 000: accepted, but the data is wrong. CRC misses an error that is a multiple of the divisor.']];
  var F=K.figure(host,{max:620,caption:'The receiver divides what arrives by the same divisor. A non-zero syndrome means an error; syndrome 000 means no error was detected, which is not always the same as no error.',});
  function cells(w,red,y,lab){var h='<text x="0" y="'+(y+17)+'" class="s">'+lab+'</text>';w.split('').forEach(function(b,i){var x=78+i*22,r=red.indexOf(i)>=0;
    h+='<rect x="'+x+'" y="'+y+'" width="22" height="24" class="cell" style="'+(r?'fill:var(--fk-hit-fill);stroke:var(--fk-hit);stroke-width:1.4':'')+'"/><text x="'+(x+11)+'" y="'+(y+17)+'" text-anchor="middle" class="mono'+(r?' b':'')+'" style="font-size:13px'+(r?';fill:var(--fk-hit)':'')+'">'+b+'</text>'});return h}
  var sm=K.multiples(F.fig,cases.map(function(c){var rx=flip(cw,c[1]),D=m2_div(rx,g),ok=/1/.test(D.rem),err=cw.split('').map(function(b,i){return c[1].indexOf(i)>=0?'1':'0'}).join('');
    var h='<svg viewBox="0 0 240 104" aria-hidden="true" style="max-width:260px;display:block">'+cells(cw,[],0,'sent')+cells(err,c[1],32,'error')+cells(rx,c[1],64,'received')+'</svg>';
    return {label:c[0]+': received '+rx+', syndrome '+D.rem,html:'<div class="hd">'+c[0]+'</div>'+h+'<div class="vd '+(ok?'ok':'hit')+'">'+rx+' ÷ 1011: syndrome '+D.rem+'<small>'+c[2]+'</small></div>'}}),{cols:2});
  F.fig.insertBefore(sm[0].parentNode,F.cap);
}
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
    if(i<k-1){var body=m2_sp(s.rem)+' '+sp(s.nb,'m2nb');h.push(m2_pad(L+2*(i+1))+(i===upto-1&&o.cur?'<span class="cur">'+body+'</span>':body))}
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
/* Types of errors (slide 3): the sent row, a single-bit error and a burst, with the burst length measured first to last. No controls. */
/* polynomial text: 'x^6 + x + 1' drawn with real superscripts */
function m2_polyText(g,x,y,str,cls,anchor){var t=FIGK.el('text',{x:x,y:y},g);if(cls)t.setAttribute('class',cls);if(anchor)t.setAttribute('text-anchor',anchor);
  str.split(/(\^\d+)/).forEach(function(part){if(!part)return;var sp=FIGK.el('tspan',part[0]==='^'?{dy:-7,'font-size':'0.7em'}:{dy:0},t);sp.textContent=part[0]==='^'?part.slice(1):part;
    if(part[0]==='^'){var back=FIGK.el('tspan',{dy:7},t);back.textContent='​'}});return t}
/* Bits as a polynomial (slide 30): 1000011 = x^6 + x + 1, then the slide's division written both ways. No controls. */
function m2_polyFig(host){
  if(!window.FIGK){host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return}
  var K=FIGK,T=K.text,W=40,X0=120,b='1000011';
  var F=K.figure(host,{viewBox:'0 0 520 300',max:560,title:'1000011 = x^6 + x + 1, and the slide division in polynomials',
    caption:'Each bit is the coefficient of a power of x, the rightmost bit x<sup>0</sup>; drop the terms whose bit is 0.',});
  var g=F.svg,cx=K.bitRow(g,X0,10,b,{w:W,h:32,fs:17,roles:{0:'a',5:'a',6:'a'}});
  b.split('').forEach(function(c,i){var p=6-i;m2_polyText(g,cx[i],64,p===0?'x^0':p===1?'x^1':'x^'+p,'s','middle');
    if(c==='1')K.el('path',{d:'M'+cx[i]+' 72V86','class':'lead'},g)});
  T(g,10,32,'bits','s');T(g,10,64,'powers','s');
  var t=m2_polyText(g,X0+3.5*W,110,'x^6 + x + 1','b','middle');t.style.fill='var(--fk-a)';t.setAttribute('font-size','20');
  K.el('path',{d:'M20 132H500','class':'hair'},g);
  T(g,20,156,'the slide\'s division, both ways','s');
  [['dataword','1001','x^3 + 1'],['divisor g(x)','1011','x^3 + x + 1'],['remainder','110','x^2 + x'],['codeword','1001110','x^6 + x^3 + x^2 + x']].forEach(function(r,i){var y=184+i*28;
    T(g,20,y,r[0],'s');T(g,150,y,r[1],'mono');m2_polyText(g,270,y,r[2],i===3?'b':'')});
}
/* Hamming positions and coverage (slide 44): which positions each parity bit checks, positions numbered from the right. No controls. */
function m2_hcovFig(host){
  if(!window.FIGK){host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return}
  var K=FIGK,T=K.text,W=36,X0=70,N=11;
  var F=K.figure(host,{viewBox:'0 0 520 286',max:560,title:'Hamming code coverage: r1, r2, r4 and r8 over positions 1 to 11',
    caption:'Every position is checked by a different set of parity bits, so the pattern of failing checks spells out the position of the error.',});
  var g=F.svg,x=function(p){return X0+(N-p)*W};
  T(g,10,22,'position','s');T(g,10,44,'binary','s');
  for(var p=N;p>=1;p--){var par=(p&(p-1))===0,t=T(g,x(p)+W/2,22,String(p),par?'b':'','middle');if(par)t.style.fill='var(--fk-a)';
    T(g,x(p)+W/2,44,('000'+p.toString(2)).slice(-4),'s mono','middle').setAttribute('style','font-size:11px')}
  [1,2,4,8].forEach(function(r,k){var y=60+k*40;T(g,10,y+22,'r'+r,'b');
    for(var p=N;p>=1;p--){var on=(p&r)!==0;K.el('rect',{x:x(p)+2,y:y,width:W-4,height:30,'class':'cell',style:on?(p===r?'fill:var(--fk-a-fill);stroke:var(--fk-a);stroke-width:1.5':'fill:var(--fk-mark)'):null},g);
      if(p===r)T(g,x(p)+W/2,y+20,'r'+r,'s b','middle')}});
  var c=x(11)+W/2;K.el('path',{d:'M'+c+' 222V236','class':'lead'},g);
  T(g,x(11),254,'position 11 = 1011 = 8 + 2 + 1: checked by r8, r2 and r1','n');
}
function m2_burstFig(host){
  if(!window.FIGK){host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return}
  var K=FIGK,T=K.text,sent='0100010001000011',W=26,X0=100;
  function fl(pos){return sent.split('').map(function(b,i){return pos.indexOf(i)>=0?(b==='1'?'0':'1'):b}).join('')}
  function roles(pos){var r={};pos.forEach(function(i){r[i]='hit'});return r}
  var F=K.figure(host,{viewBox:'0 0 520 246',max:560,title:'A single-bit error and a burst error of length 5',
    caption:'A burst is measured from the first corrupted bit to the last: three flipped bits over five positions make a burst of length 5.',});
  var g=F.svg;
  T(g,10,26,'Sent','s');var cx=K.bitRow(g,X0,8,sent,{w:W,h:28,fs:14});
  T(g,10,82,'Single-bit','s');K.bitRow(g,X0,64,fl([6]),{w:W,h:28,fs:14,roles:roles([6])});
  var t=T(g,cx[6],112,'one bit changed','n','middle');
  T(g,10,158,'Burst','s');K.bitRow(g,X0,140,fl([3,4,7]),{w:W,h:28,fs:14,roles:roles([3,4,7])});
  var a=cx[3]-W/2,b=cx[7]+W/2;K.el('path',{d:'M'+a+' 174v6H'+b+'v-6','class':'lead'},g);
  T(g,(a+b)/2,198,'burst length 5','b','middle');
  T(g,(a+b)/2,220,'bits 6 and 7 did not change, but they still count','n','middle');
}
/* Hamming distance (slide 12): the slide's two examples, XOR row with the 1s counted. No controls. */
function m2_hdFig(host){
  if(!window.FIGK){host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return}
  var K=FIGK,T=K.text,W=30;
  var F=K.figure(host,{viewBox:'0 0 520 168',max:560,title:'Hamming distance by XOR: d(000, 011) = 2 and d(10101, 11110) = 3',
    caption:'XOR the two words and count the 1s: that is the Hamming distance, the number of bits that differ.'});
  var g=F.svg;
  [[ '000','011',10],['10101','11110',250]].forEach(function(e){var x0=e[2]+56,x=e[0],y=e[1],z=m2_xor(x,y),r={};z.split('').forEach(function(c,i){if(c==='1')r[i]='a'});
    T(g,e[2],28,'x','s');K.bitRow(g,x0,10,x,{w:W,h:28,fs:15});
    T(g,e[2],62,'y','s');K.bitRow(g,x0,44,y,{w:W,h:28,fs:15});
    K.el('path',{d:'M'+x0+' 80H'+(x0+W*x.length),'class':'ink'},g);
    T(g,e[2],104,'x ⊕ y','s');K.bitRow(g,x0,86,z,{w:W,h:28,fs:15,roles:r});
    var d=z.split('').filter(function(c){return c==='1'}).length;var t=T(g,e[2],148,'d('+x+', '+y+') = '+d,'b');t.style.fill='var(--fk-a)'});
}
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

/* ---------- 2. burst model: fixed noise, faster bits (slide 4: 1/100 s of noise at 1 kbps and 1 Mbps) ---------- */
var m2_RATES=[[100,'100 bps'],[1000,'1 kbps'],[1500,'1500 bps'],[12000,'12 kbps'],[100000,'100 kbps'],[1e6,'1 Mbps'],[1e8,'100 Mbps']];
var m2_NOISE=[[0.01,'1/100 s','10 ms'],[0.002,'2 ms','2 ms']];
function m2_vw(host){var w=host&&host.clientWidth;return w&&w<520?400:600}
function m2_fmtN(x){return (+(+x).toPrecision(12)).toLocaleString('en-US',{maximumFractionDigits:3})}
function m2_tm(sec){return sec>=1?m2_fmtN(sec)+' s':sec>=1e-3?m2_fmtN(sec*1e3)+' ms':sec>=1e-6?m2_fmtN(sec*1e6)+' µs':m2_fmtN(sec*1e9)+' ns'}
function m2_burstModel(host){m2_css();var ri=1,ni=0;
  host.innerHTML='<p class="m2-wl">The noise below always lasts the same time. Speed the link up and watch the bits get thinner, so <b>more of them</b> fit under the same noise.</p>'+
    '<div class="ctl" style="margin-top:0"><span class="lbl">Noise lasts</span>'+m2_NOISE.map(function(z,k){return '<button data-n="'+k+'">'+z[1]+'</button>'}).join('')+'</div>'+
    '<div class="ctl" style="margin-top:6px"><label class="lbl" for="m2br">Data rate: <b data-rv></b></label><input id="m2br" type="range" min="0" max="'+(m2_RATES.length-1)+'" step="1" value="1" aria-label="Data rate" style="flex:1;min-width:170px"></div>'+
    '<div class="dg" data-o style="margin-top:10px"></div><p class="note" data-t></p>';
  var o=host.querySelector('[data-o]'),t=host.querySelector('[data-t]'),sl=host.querySelector('#m2br');
  function draw(){var VW=m2_vw(host),CX=VW/2,R=m2_RATES[ri][0],T=m2_NOISE[ni][0],b=R*T,W=2.5*T,X0=10,X1=VW-10,WX=X1-X0,nx0=X0+0.3*WX,nx1=X0+0.7*WX,nWin=R*W,bw=WX/nWin;
    host.querySelector('[data-rv]').textContent=m2_RATES[ri][1];
    host.querySelectorAll('[data-n]').forEach(function(bt){var on=+bt.dataset.n===ni;bt.setAttribute('aria-pressed',on);bt.classList.toggle('m2-on',on)});
    var s='<svg data-mw="1" viewBox="0 0 '+VW+' 176" role="img" aria-label="A '+m2_NOISE[ni][2]+' noise burst over a '+m2_RATES[ri][1]+' bit stream"><g style="font-size:14px">';
    s+='<text x="'+CX+'" y="16" text-anchor="middle" style="font-weight:700;fill:var(--bad)">Noise: '+m2_NOISE[ni][1]+'</text>';
    s+='<rect x="'+nx0+'" y="24" width="'+(nx1-nx0)+'" height="76" rx="8" style="fill:var(--bad-soft);stroke:var(--bad);stroke-dasharray:5 4"/>';
    s+='<text x="'+X0+'" y="46" style="fill:var(--muted);font-size:13px">bits on the wire →</text>';
    var j0=Math.floor((X0-nx0)/bw),j1=Math.ceil((X1-nx0)/bw),hit=0;
    if(nWin<=600){for(var j=j0;j<j1;j++){var x=nx0+j*bw,xa=Math.max(x,X0),xb=Math.min(x+bw,X1);if(xb-xa<=0.05)continue;
        var on=x<nx1-1e-9&&x+bw>nx0+1e-9,v=(((j*7+3)%5+5)%5<2)?'1':'0';if(on)hit++;
        s+='<rect x="'+xa.toFixed(2)+'" y="56" width="'+Math.max(0.6,(xb-xa)-(bw>4?1.5:0.3)).toFixed(2)+'" height="34" rx="'+(bw>8?3:0)+'" style="fill:'+(on?'var(--bad-soft)':(v==='1'?'var(--accent-soft)':'var(--card)'))+';stroke:'+(on?'var(--bad)':'var(--line)')+';stroke-width:'+(bw>4?1:0.3)+'"/>';
        if(bw>=13&&xb-xa>=10)s+='<text x="'+((xa+xb)/2).toFixed(1)+'" y="78" text-anchor="middle" style="font-family:var(--f-mono);'+(on?'fill:var(--bad);font-weight:700':'')+'">'+v+'</text>'}}
    else{s+='<rect x="'+X0+'" y="56" width="'+WX+'" height="34" style="fill:var(--accent-soft);stroke:var(--line)"/><rect x="'+nx0+'" y="56" width="'+(nx1-nx0)+'" height="34" style="fill:var(--bad-soft);stroke:var(--bad)"/>'+
      '<text x="'+CX+'" y="78" text-anchor="middle" style="font-size:13px">'+m2_fmtN(nWin)+' bits in view, too thin to draw</text>'}
    s+='<path d="M'+nx0+' 108 V118 M'+nx1+' 108 V118 M'+nx0+' 113 H'+nx1+'" class="ln"/>';
    s+='<text x="'+CX+'" y="140" text-anchor="middle" class="lb" style="font-size:16px">bits hit: '+m2_fmtN(b)+'</text>';
    s+='<text x="'+CX+'" y="164" text-anchor="middle" style="fill:var(--muted);font-size:13px">one bit lasts '+m2_tm(1/R)+'</text>';
    o.innerHTML=s+'</g></svg>';
    var other=ri===m2_RATES.length-1?m2_RATES[1]:m2_RATES[m2_RATES.length-1];
    t.innerHTML='bits hit = rate × duration = '+m2_fmtN(R)+' bits/s × '+m2_fmtN(T)+' s = <b>'+m2_fmtN(b)+' bit'+(b===1?'':'s')+'</b>.'+
      (b<1?' That is less than one bit, because the noise is shorter than one bit time, so at most a <b>single bit</b> is hit.':'')+
      '<br><span class="muted">Same noise at '+other[1]+': '+m2_fmtN(other[0]*T)+' bits.</span>'}
  sl.oninput=function(){ri=+sl.value;draw()};
  host.querySelectorAll('[data-n]').forEach(function(bt){bt.onclick=function(){ni=+bt.dataset.n;draw()}});
  draw()}

/* ---------- 2b. detection vs correction: count the cases (slide 8: 1 error in 8 bits, 8 cases; 2 errors, 28) ---------- */
function m2_choose(n,k){var r=1;for(var i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)}
function m2_combos(n,k){var out=[];(function rec(s,a){if(a.length===k){out.push(a.slice());return}for(var i=s;i<n;i++){a.push(i);rec(i+1,a);a.pop()}})(0,[]);return out}
function m2_casesModel(host){m2_css();var e=2,n=8;
  function draw(){var C=m2_combos(n,e),tot=1;for(var j=1;j<=e;j++)tot+=m2_choose(n,j);
    var h='<p class="m2-wl">An 8-bit dataword. Choose how many bits get corrupted and compare the two jobs. Each little strip on the right is one way the damage can fall, red cells being the flipped bits.</p>'+
      '<div class="ctl" style="margin-top:0"><span class="lbl">Bits corrupted</span>'+[1,2,3,4].map(function(k){return '<button data-e="'+k+'" aria-pressed="'+(k===e)+'" class="'+(k===e?'m2-on':'')+'">'+k+'</button>'}).join('')+'</div>';
    h+='<div class="m2-two" style="margin-top:12px"><div class="box"><p class="lbl" style="margin:0 0 6px">Error detection</p><p style="margin:0 0 8px">Question: <b>did any error occur?</b></p><div class="m2-yn"><span class="m2-on">yes</span><span>no</span></div><p class="muted" style="margin:8px 0 0;font-size:14px">One question with two answers, whether 1 bit or '+e+' bits flipped. For detection, a single-bit error and a burst look the same: the answer is simply yes.</p></div>'+
      '<div class="box"><p class="lbl" style="margin:0 0 6px">Error correction</p><p style="margin:0 0 8px">Question: <b>which bits are wrong?</b> With '+e+' error'+(e>1?'s':'')+' in 8 bits there are <b>'+C.length+'</b> cases to tell apart:</p><div class="m2-strips">'+
      C.map(function(c){var s='<span class="m2-ms" aria-hidden="true">';for(var i=0;i<n;i++)s+='<i'+(c.indexOf(i)>=0?' class="on"':'')+'></i>';return s+'</span>'}).join('')+'</div></div></div>';
    h+='<p class="note" style="margin-top:10px">1 error: <b>'+m2_choose(n,1)+'</b> cases. 2 errors: <b>'+m2_choose(n,2)+'</b>. '+(e>2?e+' errors: <b>'+C.length+'</b>. ':'')+'To correct <b>up to '+e+'</b> error'+(e>1?'s':'')+', the receiver must tell apart '+tot+' situations (counting "no error"), and the redundant bits must carry enough information to name each one. Detection only needs to say yes or no.</p>';
    host.innerHTML=h;host.querySelectorAll('[data-e]').forEach(function(b){b.onclick=function(){e=+b.dataset.e;draw()}})}
  draw()}

/* ---------- 2c. block coding: the space of n-bit patterns (slide 9 figure: k bits | r bits, n = k + r) ---------- */
var m2_GENR={1:'11',2:'111',3:'1011',4:'10011',5:'100101'};
function m2_spaceCw(d,r){return d+m2_div(d+m2_zeros(r),m2_GENR[r]).rem}
function m2_space(host){m2_css();var k=8,r=2,shot=null;
  function bin(v,n){var s=v.toString(2);while(s.length<n)s='0'+s;return s}
  function draw(){var n=k+r,valid=Math.pow(2,k),all=Math.pow(2,n),drawn=n<=12;
    var h='<p class="m2-wl">Change k and r. Each square in the grid is one possible n-bit pattern; the lit ones are the <b>valid codewords</b>. Then damage a codeword and see where it lands.</p>'+
      '<div class="ctl" style="margin-top:0"><span class="lbl">k (dataword bits)</span><button data-s="k-">−</button><b class="mono" style="min-width:26px;text-align:center">'+k+'</b><button data-s="k+">+</button><span class="lbl" style="margin-left:8px">r (redundant bits)</span><button data-s="r-">−</button><b class="mono" style="min-width:20px;text-align:center">'+r+'</b><button data-s="r+">+</button></div>';
    var bx=10,bw=380,kw=Math.max(240,Math.min(310,bw*k/n));
    h+='<div class="dg" style="margin-top:10px"><svg data-mw="1" viewBox="0 0 400 104" role="img" aria-label="Codeword of '+n+' bits" style="max-width:520px"><g style="font-size:16px"><rect class="bx" x="'+bx+'" y="10" width="'+kw+'" height="44" rx="6"/><text x="'+(bx+kw/2)+'" y="38" text-anchor="middle">Dataword: k = '+k+' bits</text><rect class="hl" x="'+(bx+kw)+'" y="10" width="'+(bw-kw)+'" height="44" rx="6"/><text x="'+(bx+kw+(bw-kw)/2)+'" y="38" text-anchor="middle">r = '+r+'</text>'+
      '<path d="M'+bx+' 62 V72 M'+(bx+bw)+' 62 V72 M'+bx+' 67 H'+(bx+bw)+'" class="ln"/><text x="200" y="94" text-anchor="middle" class="lb">Codeword: n = k + r = '+n+' bits</text></g></svg></div>';
    h+='<p class="note" style="margin-top:6px">Valid codewords: 2<sup>k</sup> = <b>'+m2_fmtN(valid)+'</b>. All '+n+'-bit patterns: 2<sup>n</sup> = '+m2_fmtN(all)+'. Invalid: 2<sup>n</sup> − 2<sup>k</sup> = <b>'+m2_fmtN(all-valid)+'</b>. Only 1 pattern in every 2<sup>r</sup> = '+Math.pow(2,r)+' is valid.</p>';
    if(drawn){var cols=Math.pow(2,Math.ceil(n/2)),rows=all/cols,cs=Math.min(70,560/cols),lab=cols<=4,W=cols*cs,H=rows*cs,s='<svg data-mw="1" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+all+' patterns, '+valid+' valid" style="max-width:'+Math.min(440,Math.max(240,W))+'px"><g style="font-size:13px;font-family:var(--f-mono)">';
      for(var v=0;v<all;v++){var d=v>>r,suf=v&(Math.pow(2,r)-1),p=bin(v,n),ok=m2_spaceCw(bin(d,k),r)===p,x=(v%cols)*cs,y=Math.floor(v/cols)*cs,mk=shot&&(shot.sent===p?'s':shot.got===p?'g':'');
        s+='<rect x="'+(x+cs*0.08).toFixed(2)+'" y="'+(y+cs*0.08).toFixed(2)+'" width="'+(cs*0.84).toFixed(2)+'" height="'+(cs*0.84).toFixed(2)+'" rx="'+(cs>10?3:1)+'" style="fill:'+(ok?'var(--accent)':'var(--soft)')+(mk?';stroke:'+(mk==='s'?'var(--good)':'var(--bad)')+';stroke-width:'+Math.max(2,cs*0.16).toFixed(1):'')+'"/>';
        if(lab)s+='<text x="'+(x+cs/2)+'" y="'+(y+cs/2+5)+'" text-anchor="middle" style="fill:'+(ok?'var(--card)':'var(--muted)')+'">'+p+'</text>'}
      h+='<div class="dg" style="margin-top:8px;text-align:center">'+s+'</g></svg></div><p class="muted" style="font-size:14px;margin:4px 0 0">Patterns in order, '+cols+' per row. Each run of '+Math.pow(2,r)+' squares shares one dataword; exactly one of them is its codeword.</p>'}
    else h+='<p class="muted" style="font-size:14px">With n = '+n+' there are too many patterns to draw (the grid stops at n = 12), but the counts above still hold.</p>';
    h+='<div class="ctl" style="margin-top:10px"><button data-f="1">Send a codeword, flip 1 bit</button><button data-f="2">Flip 2 bits</button></div>';
    if(shot)h+='<p class="note" style="margin-top:8px">Sent <b class="mono">'+shot.sent+'</b> (green outline). After '+shot.f+' flip'+(shot.f>1?'s':'')+' the receiver gets <b class="mono">'+shot.got+'</b> (red outline): '+(shot.valid?'<b>another valid codeword</b>, so the error goes <b>undetected</b>.':'<b>not a valid codeword</b>, so the receiver knows something went wrong.')+'</p>';
    h+='<p class="muted" style="font-size:13px;margin:6px 0 0">Which pattern is valid for each dataword depends on the code. This model picks them with a CRC generator of degree r, so every lit square is a real codeword.</p>';
    host.innerHTML=h;
    host.querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){var a=b.dataset.s;if(a==='k-')k=Math.max(1,k-1);if(a==='k+')k=Math.min(20,k+1);if(a==='r-')r=Math.max(1,r-1);if(a==='r+')r=Math.min(5,r+1);shot=null;draw()}});
    host.querySelectorAll('[data-f]').forEach(function(b){b.onclick=function(){var f=+b.dataset.f,n=k+r,d=m2_rbits(k,false),c=m2_spaceCw(d,r),g=c.split(''),idx=[];while(idx.length<f){var q=m2_rnd(n);if(idx.indexOf(q)<0)idx.push(q)}
      idx.forEach(function(q){g[q]=g[q]==='1'?'0':'1'});g=g.join('');shot={f:f,sent:c,got:g,valid:m2_spaceCw(g.slice(0,k),r)===g};draw()}})}
  draw()}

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
function m2_hd(host){m2_css();var A='10101'.split(''),B='11110'.split('');
  var PR=[['d(000, 011)','000','011'],['d(10101, 11110)','10101','11110']];
  function draw(){var a=A.join(''),b=B.join(''),x=m2_xor(a,b),d=m2_ones(x);
    var h='<p class="m2-wl">Tap bits in either word. The XOR row underneath marks every position where the two words differ, and the distance is simply how many marks there are.</p>'+
      '<div class="ctl" style="margin-top:0"><span class="lbl">Slide examples</span>'+PR.map(function(p,k){return '<button data-p="'+k+'" class="'+(p[1]===a&&p[2]===b?'m2-on':'')+'">'+p[0]+'</button>'}).join('')+'<button data-p="rnd" class="ghost">Random pair</button></div>'+
      '<div class="m2-hdg" style="margin-top:12px"><span class="lbl">x</span><div data-row="a">'+m2_bitsHTML(a,{})+'</div><span class="lbl">y</span><div data-row="b">'+m2_bitsHTML(b,{})+'</div><span class="lbl">x ⊕ y</span><div>'+m2_bitsHTML(x,{lock:true,cls:function(j){return x[j]==='1'?'flip':'dim'}})+'</div></div>'+
      '<p class="note" style="margin-top:10px;overflow-wrap:anywhere"><span class="mono">'+a+' ⊕ '+b+' = '+x+'</span>, which has <b>'+d+'</b> one'+(d===1?'':'s')+'. So <b>d('+a+', '+b+') = '+d+'</b>: it takes '+d+' bit flip'+(d===1?'':'s')+' to turn x into y.</p>';
    host.innerHTML=h;
    ['a','b'].forEach(function(w){host.querySelectorAll('[data-row="'+w+'"] .m2-b').forEach(function(bt){bt.onclick=function(){var R=w==='a'?A:B,j=+bt.dataset.i;R[j]=R[j]==='1'?'0':'1';draw()}})});
    host.querySelectorAll('[data-p]').forEach(function(bt){bt.onclick=function(){var p=bt.dataset.p;if(p==='rnd'){var n=5+m2_rnd(3);A=m2_rbits(n,false).split('');B=m2_rbits(n,false).split('')}else{A=PR[+p][1].split('');B=PR[+p][2].split('')}draw()}})}
  draw()}

/* ---------- 4b. the slides' circle figures (13: radius s around x; 42: territories of radius t around x and y) ----------
   x and y are the closest pair of codewords, d(x, y) = dmin. The dots between them are the words you pass through when you flip,
   one at a time, the bits in which x and y differ: dot i is i flips from x and dmin - i flips from y. */
function m2_chainSvg(o){var VW=o.vw||600,d=o.d,X0=VW===400?52:100,SP=VW===400?300:440,u=SP/d,Y=100,s='<svg data-mw="1" viewBox="0 0 '+VW+' 204" role="img" aria-label="'+esc(o.aria||'')+'"><g style="font-size:14px">';
  function rad(k){return (k+0.35)*u}
  if(o.mode==='detect'&&o.s>0){var rx=rad(o.s);s+='<ellipse cx="'+X0+'" cy="'+Y+'" rx="'+rx.toFixed(1)+'" ry="64" class="ln" style="fill:var(--accent-soft);fill-opacity:.35"/>';
    s+='<path d="M'+X0+' 54 H'+(X0+rx).toFixed(1)+' M'+(X0+rx-7).toFixed(1)+' 49 L'+(X0+rx).toFixed(1)+' 54 L'+(X0+rx-7).toFixed(1)+' 59" class="ln"/><text x="'+(X0+Math.min(rx,SP)/2).toFixed(1)+'" y="47" text-anchor="middle">radius s = '+o.s+'</text>'}
  if(o.mode==='correct'&&o.t>0){var rt=rad(o.t);[[X0,'x'],[X0+d*u,'y']].forEach(function(c,k){s+='<ellipse cx="'+c[0]+'" cy="'+Y+'" rx="'+rt.toFixed(1)+'" ry="64" class="ln" style="fill:'+(k?'var(--amber-soft)':'var(--accent-soft)')+';fill-opacity:.45"/>'});
    s+='<path d="M'+X0+' 54 H'+(X0+rt).toFixed(1)+'" class="ln"/><text x="'+(X0+rt/2).toFixed(1)+'" y="47" text-anchor="middle">t</text><path d="M'+(X0+d*u)+' 54 H'+(X0+d*u-rt).toFixed(1)+'" class="ln"/><text x="'+(X0+d*u-rt/2).toFixed(1)+'" y="47" text-anchor="middle">t</text>'}
  s+='<line x1="'+X0+'" y1="'+Y+'" x2="'+(X0+d*u)+'" y2="'+Y+'" class="ln" style="stroke-dasharray:2 4"/>';
  for(var i=0;i<=d;i++){var x=X0+i*u,c=o.cls?o.cls(i):'',f=c==='x'?'var(--accent)':c==='y'?'var(--amber)':'var(--muted)';
    if(i===o.at)s+='<circle cx="'+x.toFixed(1)+'" cy="'+Y+'" r="15" style="fill:none;stroke:'+(o.atBad?'var(--bad)':'var(--good)')+';stroke-width:3"/>';
    if(i===0||i===d)s+='<rect class="hl" x="'+(x-11).toFixed(1)+'" y="'+(Y-11)+'" width="22" height="22"/><text x="'+(i?x+18:x-18).toFixed(1)+'" y="'+(Y+5)+'" text-anchor="'+(i?'start':'end')+'" style="font-weight:700">'+(i?'y':'x')+'</text>';
    else s+='<circle cx="'+x.toFixed(1)+'" cy="'+Y+'" r="'+(u<26?6:8)+'" style="fill:'+f+'"/>';
    if(d<=12||i%5===0||i===d)s+='<text x="'+x.toFixed(1)+'" y="'+(Y+30)+'" text-anchor="middle" style="font-size:13px;fill:var(--muted)">'+i+'</text>'}
  s+='<path d="M'+X0+' 172 V184 M'+(X0+d*u)+' 172 V184 M'+X0+' 178 H'+(X0+d*u)+'" class="ln"/><text x="'+(X0+d*u/2)+'" y="198" text-anchor="middle" class="lb">d<tspan baseline-shift="sub" font-size="11">min</tspan> = '+d+'</text>';
  s+='<text x="'+(X0-10)+'" y="'+(Y+30)+'" text-anchor="end" style="font-size:12px;fill:var(--muted)">flips</text>';
  return '<div class="dg">'+s+'</g></svg></div>'}
function m2_chainWords(d,at){if(d>8)return '';var w=[];for(var i=0;i<=d;i++)w.push('<span class="mono'+(i===at?' m2-cur':'')+'">'+m2_zeros(i).replace(/0/g,'1')+m2_zeros(d-i)+'</span>');
  return '<p class="m2-chain">'+w.join(' → ')+'</p>'}
/* shared frame for the two circle models: controls drawn once, figure redrawn (so the slider keeps working while dragged) */
function m2_circleFrame(host,o){
  host.innerHTML='<p class="m2-wl">'+o.wl+'</p><div class="ctl" style="margin-top:0"><span class="lbl">d<sub>min</sub></span>'+o.ds.map(function(k){return '<button data-d="'+k+'">'+k+'</button>'}).join('')+'</div>'+
    '<div class="ctl" style="margin-top:6px"><label class="lbl" for="'+o.id+'">'+o.slab+': <b data-sv></b></label><input id="'+o.id+'" type="range" min="0" max="4" step="1" value="0" aria-label="Number of bit errors" style="flex:1;min-width:160px"></div><div data-o></div>';
  var sl=host.querySelector('#'+o.id),out=host.querySelector('[data-o]');
  function sync(st){host.querySelectorAll('[data-d]').forEach(function(b){var on=+b.dataset.d===st.d;b.setAttribute('aria-pressed',on);b.classList.toggle('m2-on',on)});sl.max=st.d;sl.value=st.e;host.querySelector('[data-sv]').textContent=st.e;out.innerHTML=o.render(st)}
  var st=o.st;
  host.querySelectorAll('[data-d]').forEach(function(b){b.onclick=function(){st.d=+b.dataset.d;st.e=o.onD?o.onD(st):Math.min(st.e,st.d);sync(st)}});
  sl.oninput=function(){st.e=+sl.value;sync(st)};sync(st)}
function m2_dminModel(host){m2_css();
  m2_circleFrame(host,{id:'m2ds',ds:[1,2,3,4,5,6],slab:'Errors s',st:{d:4,e:3},onD:function(st){return Math.max(0,st.d-1)},
    wl:'This is the slide\'s circle. x and y are the two closest codewords, d<sub>min</sub> apart. Slide the number of errors s and watch the circle grow: the error is caught as long as <b>y stays outside</b>.',
    render:function(st){var d=st.d,s=st.e,h=m2_chainSvg({vw:m2_vw(host),d:d,mode:'detect',s:s,at:s,atBad:s===d,aria:'Circle of radius '+s+' around x; y is '+d+' away',cls:function(i){return i<=s?'x':''}})+m2_chainWords(d,s),t;
      if(s===0)t='No errors: the receiver gets x itself and accepts it.';
      else if(s<d)t='The damaged word is '+s+' flip'+(s>1?'s':'')+' from x and still '+(d-s)+' from y. Every codeword is at least d<sub>min</sub> = '+d+' flips from x, so whichever '+s+' bit'+(s>1?'s':'')+' you flip, you cannot land on one. The word is invalid: <b>detected</b>.';
      else t='Now s = d<sub>min</sub>: if the '+s+' flip'+(s>1?'s':'')+' hit exactly the bits where x and y differ, x becomes y. The receiver sees a valid codeword and accepts it: <b>undetected</b>.';
      return h+'<p class="note" style="margin-top:8px">'+t+'<br>So d<sub>min</sub> = '+d+' guarantees detecting up to <b>s = d<sub>min</sub> − 1 = '+(d-1)+'</b> error'+(d-1===1?'':'s')+'.</p>'}})}
function m2_terrModel(host){m2_css();
  m2_circleFrame(host,{id:'m2te',ds:[2,3,4,5,7,21],slab:'Errors on the way',st:{d:3,e:1},
    wl:'The slide\'s two territories. Pick a code by its d<sub>min</sub>, send x, and let errors push the received word toward y. The receiver fixes it to the <b>nearest</b> codeword.',
    render:function(st){var d=st.d,e=st.e,t=Math.floor((d-1)/2),dx=e,dy=d-e,bad=dx>=dy;
      var h=m2_chainSvg({vw:m2_vw(host),d:d,mode:'correct',t:t,at:e,atBad:bad&&e>0,aria:'Territories of radius '+t+' around x and y, '+d+' apart',cls:function(i){return i<=t?'x':(d-i<=t?'y':'')}})+m2_chainWords(d,e),m;
      if(dx<dy)m=e===0?'No errors: the word is x itself.':'The word is '+dx+' flip'+(dx>1?'s':'')+' from x and '+dy+' from y, inside x\'s territory. The receiver fixes it back to <b>x</b>: <span class="ok-t">correct</span>.';
      else if(dx===dy)m='The word is exactly halfway, '+dx+' flip'+(dx>1?'s':'')+' from both. It sits in <b>no territory</b>: the receiver knows there is an error but cannot decide which codeword was sent.';
      else m='The word is now closer to y ('+dy+' flip'+(dy===1?'':'s')+') than to x ('+dx+'). The receiver "fixes" it to <b>y</b>: <span class="no-t">wrong</span>. More than t errors happened.';
      return h+'<p class="note" style="margin-top:8px">'+m+'<br>d<sub>min</sub> = '+d+' gives territories of radius <b>t = ⌊(d<sub>min</sub> − 1)/2⌋ = '+t+'</b>, so it corrects up to '+t+' error'+(t===1?'':'s')+'. Turned around: to correct t errors you need <b>d<sub>min</sub> = 2t + 1</b>'+(d===21?', so correcting 10 errors costs d<sub>min</sub> = 21.':'.')+'</p>'}})}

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

/* ---------- 6a. C(5,4) parity code: build any row of the slide's table (slide 17, encoder of slide 18) ---------- */
function m2_c54Model(host){m2_css();var d='1011'.split(''),L=['a<sub>3</sub>','a<sub>2</sub>','a<sub>1</sub>','a<sub>0</sub>','r<sub>0</sub>'];
  function cw(x){return x+(m2_ones(x)%2)}
  function draw(){var x=d.join(''),o=m2_ones(x),p=o%2,c=x+p;
    var h='<p class="m2-wl">Tap the four data bits. The generator adds them mod 2 and writes the result as r<sub>0</sub>; the matching row of the slide\'s table lights up. Whatever you pick, the codeword ends up with an <b>even</b> number of 1s.</p>'+
      m2_bitsHTML(c,{lab:function(j){return L[j]},cls:function(j){return j===4?'par':''}})+
      '<p class="note" style="margin-top:8px">r<sub>0</sub> = a<sub>3</sub> + a<sub>2</sub> + a<sub>1</sub> + a<sub>0</sub> = '+x.split('').join(' + ')+' = '+o+' → mod 2 = <b>'+p+'</b>. Codeword <b class="mono">'+c+'</b> has '+m2_ones(c)+' ones: even.</p>';
    h+='<div class="tbl" style="margin-top:8px"><table class="plain mono-t m2-tbl"><tr><th>Dataword</th><th>Codeword</th><th>Dataword</th><th>Codeword</th></tr>';
    for(var i=0;i<8;i++){h+='<tr>';[i,i+8].forEach(function(v){var w=m2_b4(v),on=w===x,cc=cw(w);h+='<td class="mono'+(on?' m2-hit':'')+'">'+w+'</td><td class="mono'+(on?' m2-hit':'')+'">'+cc.slice(0,4)+'<b>'+cc[4]+'</b></td>'});h+='</tr>'}
    host.innerHTML=h+'</table></div>';
    host.querySelectorAll('.m2-b').forEach(function(b){var j=+b.dataset.i;if(j===4){b.disabled=true;return}b.onclick=function(){d[j]=d[j]==='1'?'0':'1';draw()}})}
  draw()}

/* ---------- 6. parity: five scenarios, on the slide's table (slide 19) ---------- */
function m2_par5(host){m2_css();var sent='10111',rx=sent.split(''),L=['a<sub>3</sub>','a<sub>2</sub>','a<sub>1</sub>','a<sub>0</sub>','r<sub>0</sub>'];
  var SC=[['No error',[],'Dataword 1011 accepted'],['One data bit flipped',[2],'Discarded'],['Parity bit r<sub>0</sub> flipped',[4],'Discarded (data was fine)'],['r<sub>0</sub> and a<sub>3</sub> flipped',[0,4],'Wrong dataword 0011 accepted'],['a<sub>3</sub>, a<sub>2</sub>, a<sub>1</sub> flipped',[0,1,2],'Discarded']];
  function recv(fl){var c=sent.split('');fl.forEach(function(j){c[j]=c[j]==='1'?'0':'1'});return c.join('')}
  function draw(){var r=rx.join(''),s=m2_ones(r)%2,nf=m2_ones(m2_xor(sent,r)),t,hit=-1;SC.forEach(function(x,k){if(recv(x[1])===r)hit=k});
    t='Syndrome s<sub>0</sub> = '+r.split('').join(' + ')+' = '+m2_ones(r)+' → mod 2 = <b>'+s+'</b>. ';
    if(s)t+='Odd number of 1s, so the receiver <b>discards</b> it.'+(nf&&r.slice(0,4)===sent.slice(0,4)?' The data was actually fine, only the parity bit flipped, but the receiver cannot tell.':'');
    else t+=nf?'Even number of 1s, so the receiver <b>accepts</b> dataword <b class="mono">'+r.slice(0,4)+'</b>'+(r.slice(0,4)!==sent.slice(0,4)?', which is <b>wrong</b>. '+nf+' errors cancelled out.':'.'):'Even, so the receiver <b>accepts</b> dataword <b class="mono">1011</b>. Correct.';
    var h='<p class="lbl" style="margin:0 0 6px">Dataword 1011 sent as 10111 · received (tap to flip)</p>'+m2_bitsHTML(r,{lab:function(j){return L[j]},cls:function(j){return r[j]!==sent[j]?'flip':j===4?'par':''}})+'<p class="note" style="margin-top:10px">'+t+'</p>';
    h+='<div class="tbl" style="margin-top:8px"><table class="plain m2-tbl m2-sc"><tr><th>Case</th><th>Received</th><th>Syndrome</th><th>Result</th></tr>'+SC.map(function(x,k){var w=recv(x[1]);return '<tr'+(k===hit?' class="m2-hit"':'')+'><td style="text-align:left"><button data-s="'+k+'" class="m2-rowb">'+x[0]+'</button></td><td class="mono">'+w+'</td><td>'+(m2_ones(w)%2)+'</td><td style="text-align:left">'+(k===3?'<span class="no-t">'+x[2]+'</span>':x[2])+'</td></tr>'}).join('')+
      (hit<0?'<tr class="m2-hit"><td style="text-align:left">Your case ('+nf+' flip'+(nf===1?'':'s')+')</td><td class="mono">'+r+'</td><td>'+s+'</td><td style="text-align:left">'+(s?'Discarded':(r===sent?'Accepted':'<span class="no-t">Wrong dataword '+r.slice(0,4)+' accepted</span>'))+'</td></tr>':'')+'</table></div>'+
      '<p class="muted" style="font-size:14px;margin:6px 0 0">Parity detects any <b>odd</b> number of errors, never an even number.</p>';
    host.innerHTML=h;
    host.querySelectorAll('.m2-b').forEach(function(b){b.onclick=function(){var j=+b.dataset.i;rx[j]=rx[j]==='1'?'0':'1';draw()}});
    host.querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){rx=recv(SC[+b.dataset.s][1]).split('');draw()}})}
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
/* What 2D parity catches: four small multiples on the slide-20 block (1, 2, 3 errors detected; 4 at the corners of a rectangle missed). No controls. */
function m2_p2d(host){
  if(!window.FIGK){host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return}
  var K=FIGK,S=m2_p2dBuild(m2_P2D);
  var PS=[['1 error',[[1,2]],'Detected and located: one row and one column fail, and the bad bit is where they cross.'],
    ['2 errors in a row',[[1,2],[1,5]],'Detected: the row passes, but two columns fail.'],
    ['3 errors',[[0,1],[1,3],[2,3]],'Detected: rows and columns fail, but the receiver cannot tell where.'],
    ['4 at the corners of a rectangle',[[0,1],[0,4],[2,1],[2,4]],'Missed: every row and every column still passes.']];
  var F=K.figure(host,{max:560,caption:'2D parity always detects 1, 2 or 3 errors and locates a single one. Four errors at the corners of a rectangle slip through.',});
  function panel(p){var R=S.map(function(r){return r.slice()}),cs=21,X0=4,Y0=6,flip={};
    p[1].forEach(function(q){R[q[0]][q[1]]=R[q[0]][q[1]]==='1'?'0':'1';flip[q[0]+','+q[1]]=1});
    var rf=R.map(function(r){return m2_ones(r.join(''))%2===1}),cf=R[0].map(function(_,j){var t=0;R.forEach(function(r){t+=+r[j]});return t%2===1});
    var h='<svg viewBox="0 0 210 132" aria-hidden="true" style="max-width:190px;display:block">';
    R.forEach(function(r,i){r.forEach(function(v,j){var f=flip[i+','+j],x=X0+j*cs+(j===7?4:0),y=Y0+i*cs+(i===4?4:0);
      h+='<rect x="'+x+'" y="'+y+'" width="'+cs+'" height="'+cs+'" class="cell" style="'+(f?'fill:var(--fk-hit-fill);stroke:var(--fk-hit);stroke-width:1.5':(i===4||j===7)?'fill:var(--fk-a-fill)':'')+'"/>'+
        '<text x="'+(x+cs/2)+'" y="'+(y+cs/2+5)+'" text-anchor="middle" class="mono'+(f?' b':'')+'" style="font-size:13px'+(f?';fill:var(--fk-hit)':'')+'">'+v+'</text>'})});
    function cross(x,y){return '<path d="M'+(x-4)+' '+(y-4)+'l8 8m0 -8l-8 8" stroke="var(--fk-hit)" stroke-width="2"/>'}
    rf.forEach(function(b,i){if(b)h+=cross(X0+8*cs+14,Y0+i*cs+(i===4?4:0)+cs/2)});
    cf.forEach(function(b,j){if(b)h+=cross(X0+j*cs+(j===7?4:0)+cs/2,Y0+5*cs+12)});
    var ok=rf.some(Boolean)||cf.some(Boolean);
    return {html:'<div class="hd">'+p[0]+'</div>'+h+'</svg><div class="vd '+(ok?'ok':'hit')+'">'+(ok?'Detected':'Not detected')+'<small>'+p[2]+'</small></div>',label:p[0]+': '+p[2]}}
  var sm=K.multiples(F.fig,PS.map(panel),{cols:2});F.fig.insertBefore(sm[0].parentNode,F.cap);
}

/* ---------- 7b. mod-2 arithmetic next to ordinary addition (first step of the slide's division: 1001 and 1011) ---------- */
function m2_mod2(host){m2_css();var A='1001'.split(''),B='1011'.split('');
  function draw(){var a=A.join(''),b=B.join(''),n=a.length,car=[],sum=[],c=0;
    for(var j=n-1;j>=0;j--){var t=(+a[j])+(+b[j])+c;sum.unshift(t%2);car.unshift(c);c=t>1?1:0}
    var carries=car.filter(function(x){return x}).length+(c?1:0),full=(c?'1':'')+sum.join(''),x=m2_xor(a,b);
    var cl='carry  '+(c?'<span class="r">1</span> ':'  ')+car.map(function(v){return v?'<span class="r">1</span>':'·'}).join(' ');
    var plus='<pre class="code m2-div">'+cl+'\n         '+m2_sp(a)+'\n       + '+m2_sp(b)+'\n       '+new Array(2*n+3).join('─')+'\n       '+(c?'1 ':'  ')+m2_sp(sum.join(''))+'</pre>';
    var mod='<pre class="code m2-div">no carries\n  '+m2_sp(a)+'\n⊕ '+m2_sp(b)+'\n'+new Array(2*n+3).join('─')+'\n  '+x.split('').map(function(v){return v==='1'?'<span class="g">1</span>':'0'}).join(' ')+'</pre>';
    var h='<p class="m2-wl">Tap the bits of the two rows. On the left, ordinary binary addition: carries spill into the next column. On the right, mod-2: every column is on its own, and adding is the same as subtracting.</p>'+
      '<div class="m2-hdg"><span class="lbl">top</span><div data-row="a">'+m2_bitsHTML(a,{})+'</div><span class="lbl">bottom</span><div data-row="b">'+m2_bitsHTML(b,{})+'</div></div>'+
      '<div class="m2-two" style="margin-top:12px"><div><p class="lbl" style="margin:0 0 6px">Ordinary addition</p>'+plus+'<p class="muted" style="font-size:14px;margin:6px 0 0">'+parseInt(a,2)+' + '+parseInt(b,2)+' = '+parseInt(full,2)+'. '+(carries?carries+' carr'+(carries===1?'y':'ies')+' moved bits sideways.':'No carries this time.')+'</p></div>'+
      '<div><p class="lbl" style="margin:0 0 6px">Mod-2 (XOR), add or subtract</p>'+mod+'<p class="muted" style="font-size:14px;margin:6px 0 0">'+a+' ⊕ '+b+' = <b class="mono">'+x+'</b>. Same bits give 0, different bits give 1. Subtracting gives the same '+x+', since 1 − 1 = 0 and 0 − 1 = 1 with no borrow.</p></div></div>';
    host.innerHTML=h;
    ['a','b'].forEach(function(w){host.querySelectorAll('[data-row="'+w+'"] .m2-b').forEach(function(bt){bt.onclick=function(){var R=w==='a'?A:B,j=+bt.dataset.i;R[j]=R[j]==='1'?'0':'1';draw()}})})}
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
function m2_poly(host){m2_css();var b='1000011'.split('');
  var PR=[['Slide: 1000011','1000011'],['Dataword x<sup>3</sup> + 1','1001'],['Divisor x<sup>3</sup> + x + 1','1011'],['Remainder x<sup>2</sup> + x','110'],['Codeword','1001110']];
  host.innerHTML='<p class="m2-wl">This is the slide\'s figure: each bit a<sub>i</sub> is the coefficient of x<sup>i</sup>. Tap a bit and watch its term appear or vanish in both forms.</p>'+
    '<div class="ctl" style="margin-top:0"><span class="lbl">Load</span>'+PR.map(function(p,k){return '<button data-p="'+k+'">'+p[0]+'</button>'}).join('')+'</div>'+
    '<div class="ctl" style="margin-top:6px"><span class="lbl">Bits</span><button data-len="-">−</button><button data-len="+">+</button></div><div data-o style="margin-top:10px"></div>'+
    '<div class="ctl" style="margin-top:12px"><input class="in" data-i aria-label="bits or polynomial" placeholder="type bits or x^6 + x + 1" style="max-width:300px"><span class="muted">or type either form</span></div><p class="note" data-t style="margin-top:6px"></p>';
  var o=host.querySelector('[data-o]'),tx=host.querySelector('[data-t]');
  function draw(){var n=b.length,x=b.join('');
    var full=b.map(function(c,j){var p=n-1-j;return '<span'+(c==='0'?' class="m2-zero"':'')+'>'+c+'x<sup>'+p+'</sup></span>'}).join(' + ');
    var lead0=x[0]==='0'&&/1/.test(x);
    o.innerHTML=m2_bitsHTML(x,{lab:function(j){return 'a<sub>'+(n-1-j)+'</sub>'}})+'<p class="m2-poly" style="margin-top:10px">'+full+'</p><p class="m2-poly">= <b>'+m2_polyStr(x.replace(/^0+(?=.)/,''))+'</b></p>'+
      '<p class="note" style="margin-top:6px"><span class="mono">'+x+'</span>: '+n+' bits, powers '+(n-1)+' down to 0. Terms with coefficient 0 are dropped'+(lead0?'. The leading 0 adds no term, so the degree is lower than '+(n-1):'')+'. Degree <b>'+Math.max(0,x.replace(/^0+(?=.)/,'').length-1)+'</b>.</p>';
    o.querySelectorAll('.m2-b').forEach(function(bt){bt.onclick=function(){var j=+bt.dataset.i;b[j]=b[j]==='1'?'0':'1';draw()}})}
  host.querySelectorAll('[data-p]').forEach(function(bt){bt.onclick=function(){b=PR[+bt.dataset.p][1].split('');draw()}});
  host.querySelectorAll('[data-len]').forEach(function(bt){bt.onclick=function(){if(bt.dataset.len==='+'&&b.length<9)b.unshift('1');if(bt.dataset.len==='-'&&b.length>2)b.shift();draw()}});
  var inp=host.querySelector('[data-i]');inp.oninput=function(){var v=inp.value.trim();if(!v){tx.innerHTML='';return}
    try{if(m2_isBin(m2_clean(v))){var bb=m2_clean(v);tx.innerHTML='<span class="mono">'+bb+'</span> = <b>'+m2_polyStr(bb.replace(/^0+(?=.)/,''))+'</b>';if(bb.length>=2&&bb.length<=9){b=bb.split('');draw()}}
      else{var pb=m2_parsePoly(v);tx.innerHTML='<b>'+m2_polyStr(pb)+'</b> = <b class="mono">'+pb+'</b>. Each power from '+(pb.length-1)+' down to 0 gets a bit: 1 if the term is there, 0 if not.';if(pb.length>=2&&pb.length<=9){b=pb.split('');draw()}}}
    catch(e){tx.innerHTML=esc(e.message)}};
  draw()}

/* Linear block code (slide 14): the slide's C(3, 2) code, every XOR of two codewords is a codeword, and dmin is the smallest weight. No controls. */
function m2_codeFig(host){
  if(!window.FIGK){host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return}
  var K=FIGK,C=['000','011','101','110'];
  var F=K.figure(host,{max:520,caption:'The XOR of any two codewords is again a codeword, so C(3, 2) is linear. Its non-zero codewords all have two 1s, so d<sub>min</sub> = 2.'});
  var h='<div class="fkt-wrap"><table class="fkt"><tr><th>⊕</th>'+C.map(function(c){return '<th class="mono">'+c+'</th>'}).join('')+'</tr>'+
    C.map(function(a){return '<tr><th class="mono">'+a+'</th>'+C.map(function(b){var x=m2_xor(a,b);return '<td class="mono'+(a==='011'&&b==='101'?' hi':'')+'">'+x+'</td>'}).join('')+'</tr>'}).join('')+
    '<tr><th>1s in the codeword</th>'+C.map(function(c){var w=m2_ones(c);return '<td>'+(w?'<b>'+w+'</b>':'0')+'</td>'}).join('')+'</tr></table></div>'+
    '<p style="text-align:center;margin:10px 0 0;font:italic 15px var(--fk-f-note)">Every cell is one of the four codewords. Marked: 011 ⊕ 101 = 110.</p>';
  var x=document.createElement('div');x.innerHTML=h;while(x.firstChild)F.fig.insertBefore(x.firstChild,F.cap);
}
/* Standard generators (slide 31, Table 3.4) with the two generator rules checked on each. No controls. */
function m2_genFig(host){
  if(!window.FIGK){host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return}
  var K=FIGK;
  var F=K.figure(host,{max:640,caption:'The number in the name is the degree r: the generator has r + 1 bits and adds an r-bit remainder. Every generator has at least 2 bits and starts and ends with 1.'});
  var h='<div class="fkt-wrap"><table class="fkt"><tr><th>Name</th><th>Generator bits</th><th>Bits</th><th>Degree r = remainder bits</th><th>First and last bit 1</th><th>Used in</th></tr>'+
    m2_STD.map(function(x){var n=x[1].length;return '<tr><td><b>'+x[0]+'</b></td><td class="mono" style="white-space:normal;line-height:1.5">'+x[1].replace(/(.{8})(?=.)/g,'$1 ')+'</td><td>'+n+'</td><td>'+(n-1)+'</td><td style="color:var(--fk-ok)">yes</td><td>'+x[2]+'</td></tr>'}).join('')+
    '<tr><td><i>1010</i></td><td class="mono">1010</td><td>4</td><td>3</td><td style="color:var(--fk-hit)">no, last bit 0</td><td><i>not usable</i></td></tr></table></div>';
  var pn=host.closest('.panel'),old=pn&&[].filter.call(pn.querySelectorAll('.tbl,table.plain'),function(t){return !host.contains(t)});if(old)old.forEach(function(t){(t.closest('.tbl')||t).remove()});
  var x=document.createElement('div');x.innerHTML=h;while(x.firstChild)F.fig.insertBefore(x.firstChild,F.cap);
}
/* ---------- 10b. standard generators and the generator rules (slide 31, Table 3.4) ---------- */
var m2_STD=[['CRC-8','100000111','ATM header'],['CRC-10','11000110101','ATM AAL'],['CRC-16','10001000000100001','HDLC'],['CRC-32','100000100110000010001110110110111','LANs']];
function m2_genModel(host){m2_css();var g=m2_STD[0][1],name='CRC-8';
  host.innerHTML='<p class="m2-wl">Pick a generator from the table, or type your own. Count its bits against its degree, see how long a remainder it adds, and check the two rules every generator must pass.</p>'+
    '<div class="ctl" style="margin-top:0">'+m2_STD.map(function(x,k){return '<button data-g="'+k+'">'+x[0]+'</button>'}).join('')+'</div>'+
    '<div class="ctl" style="margin-top:6px"><input class="in" data-c aria-label="your own generator bits" placeholder="your own, e.g. 1101" autocomplete="off" style="max-width:220px;min-width:170px"></div><div class="ctl" style="margin-top:6px"><span class="lbl">Try</span>'+['1101','1010','1','0111'].map(function(x){return '<button data-t="'+x+'" class="mono">'+x+'</button>'}).join('')+'</div><div data-o style="margin-top:10px"></div>';
  var o=host.querySelector('[data-o]');
  function draw(){host.querySelectorAll('[data-g]').forEach(function(b){var on=m2_STD[+b.dataset.g][1]===g;b.setAttribute('aria-pressed',on);b.classList.toggle('m2-on',on)});
    var n=g.length,r=n-1,c1=n>=2,c2=g[0]==='1',c3=g[n-1]==='1',ok=c1&&c2&&c3;
    var cells='<div class="m2-gbits" aria-label="generator bits">'+g.split('').map(function(c,j){return '<span class="'+(c==='1'?'on':'')+'">'+(j===0?'<small>x<sup>'+r+'</sup></small>':j===n-1&&n>1?'<small>x<sup>0</sup></small>':'')+c+'</span>'}).join('')+'</div>';
    var h='<p class="lbl" style="margin:0 0 6px">'+(name?name+' · ':'')+n+' bit'+(n===1?'':'s')+'</p>'+cells+'<p class="m2-poly" style="margin-top:8px">'+m2_polyStr(g.replace(/^0+(?=.)/,''))+'</p>';
    h+='<p class="note" style="margin-top:6px">Leftmost bit is x<sup>'+r+'</sup>, so the degree is <b>r = '+r+'</b>'+(name?' (the number in the name)':'')+'. Bits = r + 1 = <b>'+n+'</b>. The remainder it appends has <b>r = '+r+'</b> bit'+(r===1?'':'s')+(name==='CRC-32'?': the 4-byte CRC field at the end of every Ethernet frame (Chapter 4).':'.')+'</p>';
    if(r>=1)h+='<div class="m2-cwbar"><span>dataword</span><span class="par">'+r+'-bit remainder</span></div>';
    h+='<ul class="m2-rules"><li>'+(c1?'<span class="ok-t">✓</span>':'<span class="no-t">✗</span>')+' At least 2 bits'+(c1?'':' (one bit, 1, divides everything, so every syndrome is 0)')+'</li><li>'+(c2?'<span class="ok-t">✓</span>':'<span class="no-t">✗</span>')+' Leftmost bit is 1'+(c2?'':' (a leading 0 is not a term; the real generator is shorter)')+'</li><li>'+(c3?'<span class="ok-t">✓</span>':'<span class="no-t">✗</span>')+' Rightmost bit is 1</li></ul>'+
      '<p class="note">'+(ok?'<span class="ok-t">Usable generator.</span>':'<span class="no-t">Not a usable generator.</span>')+'</p>';
    o.innerHTML=h}
  host.querySelectorAll('[data-g]').forEach(function(b){b.onclick=function(){var x=m2_STD[+b.dataset.g];g=x[1];name=x[0];draw()}});
  host.querySelectorAll('[data-t]').forEach(function(b){b.onclick=function(){g=b.dataset.t;name='';host.querySelector('[data-c]').value=g;draw()}});
  host.querySelector('[data-c]').oninput=function(){var v=m2_clean(this.value);if(m2_isBin(v)&&v.length<=40){g=v;name='';m2_STD.forEach(function(x){if(x[1]===v)name=x[0]});draw()}};
  draw()}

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
    h+='<div><p class="lbl" style="margin:0 0 6px">Receiver: what arrived (edit to corrupt it)</p><div class="m2-fl">'+rxv.map(function(v,j){return '<div class="row"><label style="min-width:90px" for="m2ck'+j+'">'+(j<it.length?'Item '+(j+1):'Checksum')+'</label><input class="in" id="m2ck'+j+'" data-rx="'+j+'" value="'+esc(v)+'" style="max-width:140px'+(R[j]!==(j<it.length?it[j]:ck)&&!isNaN(R[j])?';border-color:var(--bad)':'')+'"></div>'}).join('')+'</div>';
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

/* ---------- 12b. the slide's 16-bit checksum flowchart, run step by step (slide 37 on the data of slide 38) ---------- */
function m2_h8(x){return ('00000000'+(x>>>0).toString(16).toUpperCase()).slice(-8)}
function m2_flowTrace(words,rx){var T=[],s=0,W=words.length;
  T.push({n:'start',sum:null,k:-1,msg:'Start. The '+(rx?'receiver has the four items and the checksum':'sender has the four 16-bit items from the slide')+'. Word and Checksum are 16 bits, but <b>Sum is 32 bits</b>.'});
  T.push({n:'zero',sum:0,k:-1,msg:'Sum = 0. Its left 16 bits are there to catch the carries.'});
  for(var i=0;i<W;i++){T.push({n:'more',yes:true,sum:s,k:i,msg:'More words? <b>Yes</b>: '+(rx&&i===W-1?'the checksum':'item '+(i+1))+', 0x'+m2_hex4(words[i])+', is next.'});
    var old=s;s+=words[i];T.push({n:'add',sum:s,k:i,used:i,msg:'Sum = Sum + Next word = 0x'+m2_h8(old)+' + 0x'+m2_hex4(words[i])+' = <b>0x'+m2_h8(s)+'</b>.'+(s>0xFFFF&&old<=0xFFFF?' The sum no longer fits in 16 bits: a carry has landed in the left half.':'')})}
  T.push({n:'more',yes:false,sum:s,k:W,msg:'More words? <b>No</b>. Every word is in. Sum = 0x'+m2_h8(s)+'.'});
  while(s>>>16){T.push({n:'left',yes:true,sum:s,k:W,msg:'Left(Sum) = 0x'+m2_hex4(s>>>16)+' is <b>nonzero</b>, so there are carries to wrap.'});var L=s>>>16,R=s&0xFFFF;s=L+R;
    T.push({n:'fold',sum:s,k:W,msg:'Sum = Left(Sum) + Right(Sum) = 0x'+m2_hex4(L)+' + 0x'+m2_hex4(R)+' = <b>0x'+m2_h8(s)+'</b>. The carry is added back at the right end.'})}
  T.push({n:'left',yes:false,sum:s,k:W,msg:'Left(Sum) = 0x0000: nothing left to wrap. The wrapped sum is <b>0x'+m2_hex4(s)+'</b>.'});
  var c=(~s)>>>0;T.push({n:'comp',sum:s,ck32:c,k:W,msg:'Checksum = Complement(Sum): every one of the 32 bits flips, 0x'+m2_h8(s)+' → 0x'+m2_h8(c)+'. In hex, each digit d becomes F − d.'});
  T.push({n:'trunc',sum:s,ck32:c,ck:c&0xFFFF,k:W,msg:'Checksum = truncate(Checksum) to 16 bits: <b>0x'+m2_hex4(c&0xFFFF)+'</b>. '+(rx?((c&0xFFFF)===0?'All zeros, so the receiver <b>accepts</b> the data.':'Not zero, so the receiver <b>rejects</b> the data.'):'The sender transmits it after the four items.')});
  T.push({n:'stop',sum:s,ck32:c,ck:c&0xFFFF,k:W,msg:'Stop.'+(rx?' Complement 0 means accept.':' Checksum 0x'+m2_hex4(c&0xFFFF)+', exactly the slide\'s value.')});
  return T}
function m2_flowSvg(cur){var on=function(n){return cur.n===n},A='var(--accent)';
  function box(n,x,y,w,h,txt,fs){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" class="'+(on(n)?'hl':'bx')+'" style="'+(on(n)?'stroke:'+A+';stroke-width:3':'')+'"/><text x="'+(x+w/2)+'" y="'+(y+h/2+5)+'" text-anchor="middle" style="font-size:'+(fs||14)+'px">'+txt+'</text>'}
  function dia(n,cx,cy,hw,hh,t1,t2){return '<path d="M'+cx+' '+(cy-hh)+' L'+(cx+hw)+' '+cy+' L'+cx+' '+(cy+hh)+' L'+(cx-hw)+' '+cy+' Z" class="'+(on(n)?'hl':'bx')+'" style="'+(on(n)?'stroke:'+A+';stroke-width:3':'')+'"/>'+(t2?'<text x="'+cx+'" y="'+(cy-3)+'" text-anchor="middle" style="font-size:13px">'+t1+'</text><text x="'+cx+'" y="'+(cy+13)+'" text-anchor="middle" style="font-size:13px">'+t2+'</text>':'<text x="'+cx+'" y="'+(cy+5)+'" text-anchor="middle" style="font-size:13px">'+t1+'</text>')}
  function arr(x,y,dir){return dir==='d'?'<path d="M'+(x-5)+' '+(y-8)+' L'+x+' '+y+' L'+(x+5)+' '+(y-8)+'" class="ln"/>':dir==='l'?'<path d="M'+(x+8)+' '+(y-5)+' L'+x+' '+y+' L'+(x+8)+' '+(y+5)+'" class="ln"/>':'<path d="M'+(x-8)+' '+(y-5)+' L'+x+' '+y+' L'+(x-8)+' '+(y+5)+'" class="ln"/>'}
  function yn(x,y,t,hot){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" style="font-size:13px;'+(hot?'fill:var(--accent);font-weight:700':'fill:var(--muted)')+'">'+t+'</text>'}
  var CX=290,s='<svg data-mw="1" viewBox="0 0 400 412" role="img" aria-label="Checksum flowchart, current step '+cur.n+'" style="max-width:460px"><g style="font-size:14px">';
  s+='<circle cx="'+CX+'" cy="16" r="9" style="fill:'+(on('start')?A:'var(--ink)')+'"/><text x="'+(CX-16)+'" y="21" text-anchor="end">Start</text><line class="ln" x1="'+CX+'" y1="25" x2="'+CX+'" y2="38"/>'+arr(CX,38,'d');
  s+=box('zero',CX-60,40,120,30,'Sum = 0');
  s+='<line class="ln" x1="'+CX+'" y1="70" x2="'+CX+'" y2="94"/>'+arr(CX,94,'d');
  s+=dia('more',CX,122,78,28,'More words?');
  s+='<line class="ln" x1="'+(CX-78)+'" y1="122" x2="186" y2="122"/>'+arr(186,122,'l')+yn(199,114,'yes',on('more')&&cur.yes);
  s+=box('add',6,107,180,30,'Sum = Sum + Next Word',13);
  s+='<path d="M96 107 V82 H'+CX+'" class="ln" style="fill:none"/>'+arr(CX-1,82,'r');
  s+='<line class="ln" x1="'+CX+'" y1="150" x2="'+CX+'" y2="188"/>'+arr(CX,188,'d')+yn(CX+18,174,'no',on('more')&&cur.yes===false);
  s+=dia('left',CX,222,86,32,'Left(Sum)','is nonzero?');
  s+='<line class="ln" x1="'+(CX-86)+'" y1="222" x2="182" y2="222"/>'+arr(182,222,'l')+yn(193,214,'yes',on('left')&&cur.yes);
  s+='<rect x="6" y="202" width="176" height="42" rx="6" class="'+(on('fold')?'hl':'bx')+'" style="'+(on('fold')?'stroke:'+A+';stroke-width:3':'')+'"/><text x="94" y="219" text-anchor="middle" style="font-size:13px">Sum = Left(Sum)</text><text x="94" y="236" text-anchor="middle" style="font-size:13px">+ Right(Sum)</text>';
  s+='<path d="M94 202 V168 H'+CX+'" class="ln" style="fill:none"/>'+arr(CX-1,168,'r');
  s+='<line class="ln" x1="'+CX+'" y1="254" x2="'+CX+'" y2="282"/>'+arr(CX,282,'d')+yn(CX+18,272,'no',on('left')&&cur.yes===false);
  s+=box('comp',CX-106,284,212,30,'Checksum = Complement(Sum)',13);
  s+='<line class="ln" x1="'+CX+'" y1="314" x2="'+CX+'" y2="334"/>'+arr(CX,334,'d');
  s+=box('trunc',CX-106,336,212,30,'Checksum = truncate(Checksum)',12.5);
  s+='<line class="ln" x1="'+CX+'" y1="366" x2="'+CX+'" y2="388"/>'+arr(CX,388,'d');
  s+='<circle cx="'+CX+'" cy="398" r="9" style="fill:'+(on('stop')?A:'var(--ink)')+'"/><text x="'+(CX-16)+'" y="403" text-anchor="end">Stop</text>';
  return s+'</g></svg>'}
function m2_flow(host){m2_css();var D=[0x3456,0xABCC,0x02BC,0xEEEE],rx=false,k=1e9,T;
  host.innerHTML='<p class="m2-wl">The flowchart opens at the end of the run, with the slide\'s numbers: checksum 0x2E32. Step back, or reset and step through, to follow the highlighted box. Watch the <b>Sum register</b>: the carries collect in its left half, then get folded back in.</p>'+
    '<div class="ctl" style="margin-top:0"><button data-m="tx">Sender</button><button data-m="rx">Receiver</button></div>'+
    '<div class="m2-flowg" style="margin-top:10px"><div class="dg" data-f></div><div data-r></div></div>'+
    '<div class="ctl" style="margin-top:10px"><button data-a="back">← Back</button><button data-a="step" class="go">Step →</button><button data-a="all">Run to the end</button><button data-a="reset" class="ghost">Reset</button><span class="muted" data-c></span></div><p class="note" data-w style="margin-top:8px"></p>';
  var F=host.querySelector('[data-f]'),R=host.querySelector('[data-r]'),Wn=host.querySelector('[data-w]');
  function words(){return rx?D.concat([0x2E32]):D}
  function draw(){T=m2_flowTrace(words(),rx);if(k>=T.length)k=T.length-1;var c=T[k],w=words();
    host.querySelectorAll('[data-m]').forEach(function(b){var o=(b.dataset.m==='rx')===rx;b.setAttribute('aria-pressed',o);b.classList.toggle('m2-on',o)});
    F.innerHTML=m2_flowSvg(c);
    var used=-1;for(var j=0;j<=k;j++)if(T[j].used!=null)used=T[j].used;
    var h='<p class="lbl" style="margin:0 0 6px">Words</p><div class="m2-words">'+w.map(function(x,j){return '<span class="'+(j<=used?'done':'')+(c.k===j&&c.n==='more'?' cur':'')+(rx&&j===w.length-1?' ck':'')+'">0x'+m2_hex4(x)+'</span>'}).join('')+'</div>';
    var sm=c.sum==null?null:m2_h8(c.sum);
    h+='<p class="lbl" style="margin:12px 0 6px">Sum (32 bits)</p><div class="m2-reg">'+(sm==null?'<span class="muted">not set</span>':'0x<span class="lh">'+sm.slice(0,4)+'</span><span class="rh">'+sm.slice(4)+'</span>')+'</div>'+
      (sm==null?'':'<p class="muted" style="font-size:14px;margin:4px 0 0">Left(Sum) = 0x'+sm.slice(0,4)+', Right(Sum) = 0x'+sm.slice(4)+'</p>');
    h+='<p class="lbl" style="margin:12px 0 6px">Checksum</p><div class="m2-reg">'+(c.ck!=null?'0x<b>'+m2_hex4(c.ck)+'</b>':c.ck32!=null?'0x'+m2_h8(c.ck32):'<span class="muted">not yet</span>')+'</div>';
    h+='<p class="muted" style="font-size:13px;margin:10px 0 0">Slide notes: Word and Checksum are 16 bits, Sum is 32 bits. Left(Sum) = Sum shifted 16 bits right; Right(Sum) = Sum AND 0000FFFF. After Checksum is found, truncate it to 16 bits.</p>';
    R.innerHTML=h;Wn.innerHTML=c.msg;
    host.querySelector('[data-c]').textContent='Step '+(k+1)+' of '+T.length;
    host.querySelector('[data-a=back]').disabled=k===0;host.querySelector('[data-a=step]').disabled=k===T.length-1;host.querySelector('[data-a=all]').disabled=k===T.length-1}
  host.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){rx=b.dataset.m==='rx';k=0;draw()}});
  host.querySelectorAll('[data-a]').forEach(function(b){b.onclick=function(){var a=b.dataset.a;if(a==='back')k=Math.max(0,k-1);if(a==='step')k++;if(a==='all')k=1e9;if(a==='reset')k=0;draw()}});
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
/* coverage on the slide's figure (slide 44): one 11-cell strip per parity bit, positions 11..1 */
function m2_hamCov(host){m2_css();var pos=11,row=0;
  function draw(){var P=[];for(var p=11;p>=1;p--)P.push(p);
    var h='<p class="m2-wl">Each strip is the slide\'s 11-bit codeword; shaded cells are the ones that parity bit takes care of. Tap a <b>position</b> number to see which strips cover it, or a strip\'s name to read its list.</p>';
    h+='<div class="tbl"><table class="m2-cov"><tr><th></th>'+P.map(function(p){return '<td><button data-p="'+p+'" class="'+(p===pos?'m2-on':'')+'" aria-label="position '+p+'">'+p+'</button></td>'}).join('')+'</tr>';
    [1,2,4,8].forEach(function(q){h+='<tr><th><button data-q="'+q+'" class="'+(q===row?'m2-on':'')+'">r<sub>'+q+'</sub></button></th>'+P.map(function(p){var isP=(p&(p-1))===0,cov=(p&q)!==0;
        return '<td class="'+(cov?(p===q?'own':'cov'):'')+(p===pos?' sel':'')+(q===row?' row':'')+'">'+(isP?'r<sub>'+p+'</sub>':'d')+'</td>'}).join('')+'</tr>'});
    h+='</table></div>';
    var bin=('0000'+pos.toString(2)).slice(-4),parts=[8,4,2,1].filter(function(q){return pos&q});
    h+='<p class="note" style="margin-top:10px">Position <b>'+pos+'</b> = <span class="mono">'+bin+'</span> = '+parts.join(' + ')+', so it is checked by <b>'+parts.map(function(q){return 'r<sub>'+q+'</sub>'}).join(', ')+'</b>'+(parts.length<4?' and by no other parity bit':'')+'.'+((pos&(pos-1))===0?' It is a parity position itself, so only r<sub>'+pos+'</sub> covers it.':' No other position has this exact combination.')+'</p>';
    if(row){var cv=[];for(var p2=1;p2<=11;p2++)if(p2&row)cv.push(p2);h+='<p class="note">r<sub>'+row+'</sub> checks every position whose binary has a 1 in the <b>'+row+'s</b> place: <b>'+cv.join(', ')+'</b>'+(row>=4?', and 12, 13, … in longer codes':'')+'. It is set so those positions hold an even number of 1s.</p>'}
    host.innerHTML=h;
    host.querySelectorAll('[data-p]').forEach(function(b){b.onclick=function(){pos=+b.dataset.p;draw()}});
    host.querySelectorAll('[data-q]').forEach(function(b){b.onclick=function(){row=+b.dataset.q===row?0:+b.dataset.q;draw()}})}
  draw()}
/* how many parity bits: syndrome values versus things to name (slide 43) */
function m2_hamSlots(host){m2_css();var m=7,r=m2_hamR(7);
  host.innerHTML='<p class="m2-wl">r parity checks give a syndrome of r bits, so 2<sup>r</sup> different values. Each value can name one thing: "no error", or one position. Change m, then try fewer parity bits and see what is left without a name.</p>'+
    '<div class="ctl" style="margin-top:0"><label class="lbl" for="m2hm">Data bits m: <b data-mv></b></label><input id="m2hm" type="range" min="1" max="26" step="1" value="7" aria-label="Data bits m" style="flex:1;min-width:160px"></div>'+
    '<div class="ctl" style="margin-top:6px"><span class="lbl">Parity bits r</span><button data-r="-">−</button><b class="mono" data-rv style="min-width:20px;text-align:center"></b><button data-r="+">+</button><button data-r="best" class="ghost">Smallest that works</button></div><div data-o style="margin-top:10px"></div>';
  var o=host.querySelector('[data-o]'),sl=host.querySelector('#m2hm');
  function bin(v){var s=v.toString(2);while(s.length<r)s='0'+s;return s}
  function draw(){var n=m+r,slots=Math.pow(2,r),need=n+1,ok=slots>=need,best=m2_hamR(m);host.querySelector('[data-mv]').textContent=m;host.querySelector('[data-rv]').textContent=r;
    var h='<p class="note" style="margin:0 0 8px">2<sup>r</sup> = 2<sup>'+r+'</sup> = <b>'+slots+'</b> syndrome values. Things to name: "no error" + '+n+' positions (m + r = '+m+' + '+r+') = <b>'+need+'</b>. '+(ok?'<span class="ok-t">'+slots+' ≥ '+need+', it fits</span>'+(slots>need?' with '+(slots-need)+' value'+(slots-need===1?'':'s')+' unused':'')+'.':'<span class="no-t">'+slots+' < '+need+', '+(need-slots)+' position'+(need-slots===1?'':'s')+' get no value</span>, so an error there could not be located.')+'</p><div class="m2-slots">';
    for(var v=0;v<slots;v++)h+='<span class="'+(v===0?'none':v<=n?'pos':'free')+'"><b class="mono">'+bin(v)+'</b><small>'+(v===0?'no error':v<=n?'bit '+v:'unused')+'</small></span>';
    for(var q=slots;q<need;q++)h+='<span class="lost"><b class="mono">?</b><small>bit '+q+'</small></span>';
    h+='</div><p class="note" style="margin-top:10px">For m = '+m+' the smallest r with 2<sup>r</sup> ≥ m + r + 1 is <b>r = '+best+'</b>, a codeword of <b>'+(m+best)+'</b> bits.'+(r>best?' Your r = '+r+' also fits, but wastes parity bits.':'')+'</p>';
    o.innerHTML=h}
  sl.oninput=function(){m=+sl.value;r=m2_hamR(m);draw()};
  host.querySelectorAll('[data-r]').forEach(function(b){b.onclick=function(){var a=b.dataset.r;if(a==='-')r=Math.max(1,r-1);if(a==='+')r=Math.min(6,r+1);if(a==='best')r=m2_hamR(m);draw()}});
  draw()}
function m2_ham(host){m2_css();var data='1001101',E=m2_hamEnc(data),rx=E.codeword.split('');
  function draw(){var r=rx.join(''),C=m2_hamChk(r),n=r.length,fl=[];r.split('').forEach(function(b,j){if(b!==E.codeword[j])fl.push(n-j)});
    var h='<div class="ctl"><label class="lbl" for="m2hd">Dataword</label><input class="in" id="m2hd" value="'+data+'" style="max-width:200px" autocomplete="off"><button data-enc>Encode</button></div>';
    h+='<p class="body" style="margin:10px 0 6px">m = '+E.m+', so r = '+E.r+' and n = '+E.n+'. Sent codeword <b class="mono">'+E.codeword+'</b>. Parity positions are tinted. <b>Tap any bit to corrupt it.</b></p>'+
      m2_hamRow(r,{cls:function(p){return r[n-p]!==E.codeword[n-p]?'flip':''}});
    h+='<div class="tbl" style="margin-top:12px"><table class="plain m2-tbl"><tr><th>Check</th><th>Positions</th><th>1s</th><th>Result</th></tr>'+C.checks.map(function(c){return '<tr><td>P'+c.p+'</td><td class="mono" style="white-space:normal">'+c.pos.join(', ')+'</td><td>'+c.ones+'</td><td>'+(c.fail?'<span class="no-t">fails → 1</span>':'passes → 0')+'</td></tr>'}).join('')+'</table></div>';
    var sb=C.checks.slice().reverse().map(function(c){return c.fail?1:0}).join(''),t='Syndrome ('+C.checks.slice().reverse().map(function(c){return 'P'+c.p}).join(' ')+') = <b class="mono">'+sb+'</b> = <b>'+C.syndrome+'</b>. ';
    if(C.syndrome===0)t+=fl.length?'Zero, so the receiver thinks there is no error, but '+fl.length+' bits are wrong.':'The syndrome is zero, so there is no error. The data is <b class="mono">'+C.data+'</b>.';
    else if(C.outside)t+='Position '+C.syndrome+' does not exist in an '+n+'-bit codeword, so there must be more than one error. Detected, but not correctable.';
    else{t+='The receiver flips bit '+C.syndrome+', which gives <b class="mono">'+C.corrected+'</b> and the data <b class="mono">'+C.data+'</b>. ';t+=fl.length===1?'<span class="ok-t">Correct fix.</span>':'<b>Wrong fix:</b> '+fl.length+' bits were corrupted ('+fl.join(' and ')+'). With d<sub>min</sub> = 3, Hamming corrects only one error.'}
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

/* ---------- teaching-method figures (pilot 2026-12-13): count-annotated grids and printed divisions, complete on load, no controls ---------- */
var m2_P2D7=['1100111','1011101','0111001','0101001'],m2_P2R=['11001111','10111011','01110010','01010011'],m2_P2C='01010101';
function m2_cnt1(s){return s.split('1').length-1}
function m2_kfig(host,html,cap,max){if(!host)return;if(!window.FIGK){host.innerHTML=html;return}FIGK.figure(host,{html:html,caption:cap,max:max||620})}
function m2_flipG(g,cells){return g.map(function(r,i){return r.split('').map(function(b,j){return cells.some(function(c){return c[0]===i&&c[1]===j})?(b==='1'?'0':'1'):b}).join('')})}
/* the sender's block: row counts beside the rows, column counts under them, then the column-parity row under a rule */
function m2_p2dBuildGrid(){var K=FIGK,cols=['1','2','3','4','5','6','7','P'];
  var A=K.bitGrid(m2_P2R,{rowLabels:['Row 1','Row 2','Row 3','Row 4'],colLabels:cols,parityCol:true,newCells:[[0,7],[1,7],[2,7],[3,7]],colCounts:true,colCountLabel:'1s down',
    rowNote:function(r){var c=m2_cnt1(m2_P2D7[r]);return c+' ones, so '+(c%2)}});
  var B=K.bitGrid([m2_P2C],{rowLabels:['Column parity'],parityCol:true,lastRowSep:true,newCells:[0,1,2,3,4,5,6,7].map(function(c){return [0,c]}),rowNote:function(){return 'odd count down gives 1'}});
  var tr=(B.match(/<tr class="sep">[\s\S]*?<\/tr>/)||[''])[0];return A.replace('</tbody>',tr+'</tbody>')}
/* the receiver's view of the received block: every row and column counted, failing lines tinted, flipped bits outlined */
function m2_p2dRx(cells){var G=m2_flipG(m2_P2R.concat([m2_P2C]),cells),fr=[],fc=[];
  G.forEach(function(r,i){if(m2_cnt1(r)%2)fr.push(i)});
  for(var c=0;c<8;c++){var t=0;G.forEach(function(r){if(r.charAt(c)==='1')t++});if(t%2)fc.push(c)}
  return FIGK.bitGrid(G,{rowLabels:['Row 1','Row 2','Row 3','Row 4','Column parity'],colLabels:['1','2','3','4','5','6','7','P'],parityCol:true,lastRowSep:true,flipped:cells,failRows:fr,failCols:fc,colCounts:true,
    rowNote:function(r,n,f){return n+' ones'+(f?' <b>fails</b>':', even')}})}
function m2_two(id,a,b){var h=m2_el(id);if(!h)return;h.innerHTML='<div></div><div></div>';m2_kfig(h.children[0],a[0],a[1]);m2_kfig(h.children[1],b[0],b[1])}
function m2_smallPre(html){return html.replace('<pre class="code m2-div"','<pre class="code m2-div" style="font-size:13px;line-height:1.32"')}

/* ===================== Module 2 hooks ===================== */
function m2_el(id){return document.getElementById(id)}
function m2_sp1(id,s){var h=m2_el(id);h.classList.add('only-last');stepPlayer(h,s.steps)}
Object.assign(AFTER,{
  m2_p2dg:function(){if(!window.FIGK)return;m2_kfig(m2_el('m2-p2dg'),m2_p2dBuildGrid(),'Rows hold 5, 5, 4 and 3 ones, so their parity bits are 1, 1, 0, 1. Counted down, the eight columns hold 2, 3, 2, 3, 2, 1, 4 and 3 ones; each odd count gets a 1, giving the column-parity row 01010101.')},
  m2_p2d1:function(){if(!window.FIGK)return;m2_two('m2-p2d1',[m2_p2dRx([[1,2]]),'<b>One error</b> (row 2, column 3). Row 2 drops to 5 ones and fails; column 3 drops to 1 and fails. Nothing else fails, so the bad bit sits where they cross.'],
    [m2_p2dRx([[1,2],[1,5]]),'<b>Two errors in row 2</b> (columns 3 and 6). The row is back to 6 ones and passes, but columns 3 and 6 now hold 1 and 3 ones and fail.'])},
  m2_p2dl:function(){if(!window.FIGK)return;m2_two('m2-p2dl',[m2_p2dRx([[0,1],[1,3],[2,3]]),'<b>Three errors</b> fail rows 1, 2 and 3 and column 2. Column 4 holds two flips, which cancel. Detected, but no single crossing to fix.'],
    [m2_p2dRx([[0,1],[0,4],[2,1],[2,4]]),'<b>Four errors at the corners of a rectangle</b> (rows 1 and 3, columns 2 and 5): two flips in every affected row and column, every count even. Nothing fails.'])},
  m2_decdiv:function(){m2_css();m2_kfig(m2_el('m2-decdiv'),'<div class="m2-two"><div><p class="lbl" style="margin:0 0 6px">Intact: 1001110</p>'+m2_divPre('1001110','1011',4,{synd:true})+'</div><div><p class="lbl" style="margin:0 0 6px">Bit a<sub>0</sub> flipped: 1000110</p>'+m2_divPre('1000110','1011',4,{synd:true,flips:[3]})+'</div></div>',
    'The receiver divides what arrived by 1011 with nothing appended. The intact codeword leaves the syndrome 000 and is accepted; with one bit flipped the syndrome is 011 and the codeword is discarded.',640)},
  m2_b4div:function(){m2_css();m2_kfig(m2_el('m2-b4div'),m2_smallPre(m2_divPre('1010011110000','10111',9,{zerosAt:9})),
    'The dividend 101001111 with four appended 0s, divided by 10111. Each row XORs the window with 10111 when its leftmost bit is 1 and with 00000 when it is 0. The remainder 0101 replaces the four 0s: the codeword is 1010011110101.',560)},
  m2_swapdiv:function(){m2_css();m2_kfig(m2_el('m2-swapdiv'),'<div class="m2-two"><div><p class="lbl" style="margin:0 0 6px">Sender: 10010110 with 000 appended</p>'+m2_smallPre(m2_divPre('10010110000','1011',8,{zerosAt:8}))+'</div><div><p class="lbl" style="margin:0 0 6px">Receiver: the two items swapped, 01101001011</p>'+m2_smallPre(m2_divPre('01101001011','1011',8,{synd:true}))+'</div></div>',
    'Left: the sender\'s remainder for the items 1001 and 0110 is 011. Right: the items arrive swapped, and the receiver\'s syndrome is 011, not 000, so CRC detects the swap that the checksum cannot see.',640)},
  m2_burstrow:function(){m2_burstFig(m2_el('m2-burstrow'))},
  m2_burst:function(){m2_burstModel(m2_el('m2-burstcalc'))},
  m2_b1:function(){m2_fields(m2_el('m2-b1'),{prompt:'<p><b>B1.</b> What is the maximum number of bits a <b>2-ms</b> burst of noise can corrupt at each rate?</p>',
    fields:[{label:'1500 bps',ans:['3'],norm:'num',ph:'bits',hints:[{match:function(v){return m2_num(v)===3000},msg:'2 ms is 0.002 s, not 2 s.'}]},{label:'12 kbps',ans:['24'],norm:'num',ph:'bits'},{label:'100 kbps',ans:['200'],norm:'num',ph:'bits'},{label:'100 Mbps',ans:['200000'],norm:'num',ph:'bits',hints:[{match:function(v){return m2_num(v)===200},msg:'100 Mbps is 100,000,000 bits/s, a thousand times 100 kbps.'}]}],
    why:'bits = rate × 0.002 s. Same noise, far more damage at high speed: 3, 24, 200 and 200,000 bits.'})},
  m2_dburst:function(){m2_drillBurst(m2_el('m2-dburst'))},
  m2_cases:function(){m2_casesModel(m2_el('m2-cases'))},
  m2_space:function(){m2_space(m2_el('m2-space'))},
  m2_chan:function(){m2_chan(m2_el('m2-chan'))},
  m2_hd:function(){m2_hdFig(m2_el('m2-hd'))},
  m2_dmin:function(){m2_dminModel(m2_el('m2-dmin'))},
  m2_code:function(){m2_codeFig(m2_el('m2-code'))},
  m2_b2:function(){m2_fields(m2_el('m2-b2'),{prompt:'<p><b>B2.</b> A block code uses a <b>20-bit dataword</b> and a <b>25-bit codeword</b>. A second code adds <b>2 redundant bits</b> to every <b>8-bit</b> dataword. Then find each Hamming distance, and the d<sub>min</sub> needed to detect every 2-bit error.</p>',
    fields:[{label:'First code: k',ans:['20'],norm:'num'},{label:'First code: n',ans:['25'],norm:'num'},{label:'First code: r',ans:['5'],norm:'num'},{label:'Second code: valid codewords',ans:['256'],norm:'num',hints:[{match:function(v){return m2_num(v)===1024},msg:'2<sup>10</sup> = 1024 counts every 10-bit pattern. Only one per dataword is valid: 2<sup>k</sup>.'}]},{label:'Second code: invalid codewords',ans:['768'],norm:'num',hints:[{match:function(v){return m2_num(v)===1024},msg:'Subtract the valid ones: 2<sup>n</sup> − 2<sup>k</sup>.'}]},{label:'d(10000, 00000)',ans:['1'],norm:'num'},{label:'d(10101, 10000)',ans:['2'],norm:'num'},{label:'d(00000, 11111)',ans:['5'],norm:'num'},{label:'d(00000, 00000)',ans:['0'],norm:'num'},{label:'d<sub>min</sub> to detect 2 errors',ans:['3'],norm:'num',hints:[{match:'^2$',msg:'With d<sub>min</sub> = 2, two flips can reach another valid codeword. You need s + 1.'},{match:'^5$',msg:'5 = 2t + 1 is for correcting 2 errors. Detecting needs only s + 1.'}]}],
    why:'k = 20, n = 25, r = n − k = 5. Second code: k = 8, n = 10, so 2<sup>8</sup> = 256 valid and 2<sup>10</sup> − 2<sup>8</sup> = 768 invalid. Distances 1, 2, 5 and 0 (a word is distance 0 from itself). To detect s = 2 errors, d<sub>min</sub> = s + 1 = 3.'})},
  m2_dhd:function(){m2_drillHD(m2_el('m2-dhd'))},
  m2_c54:function(){m2_c54Model(m2_el('m2-c54'))},
  m2_par5:function(){m2_par5(m2_el('m2-par5'))},
  m2_p2ds:function(s){m2_sp1('m2-p2ds',s)},
  m2_p2d:function(){m2_p2d(m2_el('m2-p2d'))},
  m2_b3:function(){m2_fields(m2_el('m2-b3'),{prompt:'<p><b>B3.</b> Assuming <b>even parity</b>, find the parity bit for each data unit.</p>',fields:[{label:'a. 1001011',ans:['0'],norm:'bin',ph:'0 or 1'},{label:'b. 0001100',ans:['0'],norm:'bin',ph:'0 or 1'},{label:'c. 1000000',ans:['1'],norm:'bin',ph:'0 or 1'},{label:'d. 1110111',ans:['0'],norm:'bin',ph:'0 or 1'}],why:'Four, two, one and six 1s. Only (c) has an odd count, so only (c) gets a parity bit of 1. The codeword always ends up with an even number of 1s.'})},
  m2_dpar:function(){m2_drillParity(m2_el('m2-dpar'))},
  m2_cyc:function(){m2_cyc(m2_el('m2-cyc'))},
  m2_mod2:function(){m2_mod2(m2_el('m2-mod2'))},
  m2_enc:function(s){m2_sp1('m2-enc',s)},
  m2_crcm:function(){m2_crcmFig(m2_el('m2-crcm'))},
  m2_dec:function(s){m2_sp1('m2-dec',s)},
  m2_b4:function(){m2_fields(m2_el('m2-b4'),{prompt:'<p><b>B4.</b> Dataword <b class="mono">101001111</b>, divisor <b class="mono">10111</b>. Work it on paper first.</p>',
    fields:[{label:'Zeros appended',ans:['4'],norm:'num',hints:[{match:'^5$',msg:'One fewer than the divisor length: 5 − 1.'}]},{label:'Remainder',ans:['0101'],norm:'bin',ph:'4 bits',hints:[{match:function(v){return m2_clean(v)==='101'},msg:'Keep the leading zero: the remainder is always 4 bits here.'}]},{label:'Codeword sent',ans:['1010011110101'],norm:'bin',ph:'13 bits',hints:[{match:function(v){return m2_clean(v)==='1010011110000'},msg:'Replace the four zeros with the remainder.'}]}],
    why:'Dividend 1010011110000. Dividing mod 2 by 10111 leaves 0101, so the codeword is 101001111<b>0101</b>. Check: 1010011110101 ÷ 10111 leaves 0000.'})},
  m2_dcrc:function(){m2_drillCRC(m2_el('m2-dcrc'))},
  m2_poly:function(){m2_polyFig(m2_el('m2-poly'))},
  m2_gen:function(){m2_genFig(m2_el('m2-gen'))},
  m2_perf:function(){m2_perf(m2_el('m2-perf'))},
  m2_c32:function(s){m2_sp1('m2-c32',s)},
  m2_b5:function(){m2_fields(m2_el('m2-b5'),{prompt:'<p><b>B5.</b> Choosing a generator.</p>',fields:[{label:'Guarantees catching a single-bit error',sel:['101','100','1'],a:0},{label:'Catches every odd number of errors',sel:['10111 only','101101 only','10111 and 101101','111 only','All three'],a:2},{label:'CRC-8: P(detect burst of 9)',ans:['0.9921875','0.992'],norm:function(v){var x=m2_prob(v);return isNaN(x)?'x':(Math.abs(x-0.9921875)<0.0006?'ok':String(x))},ph:'probability',hints:[{match:function(v){return Math.abs(m2_prob(v)-0.99609375)<0.0006},msg:'9 = r + 1 for CRC-8, so use 1 − (½)<sup>r−1</sup>.'}]},{label:'CRC-8: P(detect burst of 15)',ans:['0.99609375','0.996'],norm:function(v){var x=m2_prob(v);return isNaN(x)?'x':(Math.abs(x-0.99609375)<0.0006?'ok':String(x))},ph:'probability',hints:[{match:function(v){return Math.abs(m2_prob(v)-0.9921875)<0.0006},msg:'15 > r + 1 = 9, so use 1 − (½)<sup>r</sup>.'}]}],
    why:'101 has two terms and ends in 1 (100 ends in 0, and 1 is a single bit). 10111 and 101101 each have 4 terms, an even number, so they are divisible by x + 1; 111 has 3. CRC-8 has r = 8. A burst of 9 is r + 1, so it is detected with probability 1 − (½)<sup>7</sup> ≈ 0.992. A burst of 15 is longer than r + 1, so it is detected with probability 1 − (½)<sup>8</sup> ≈ 0.996.'})},
  m2_ck4:function(s){m2_sp1('m2-ck4',s)},
  m2_flow:function(){m2_flow(m2_el('m2-flow'))},
  m2_cks:function(){m2_cks(m2_el('m2-cks'))},
  m2_swap:function(){predict(m2_el('m2-swap'),{q:'<p><b>B6.</b> 16-bit items are sent with a traditional checksum. Two of the data items get <b>swapped</b> on the way. Can the checksum detect this?</p>',options:['Yes, always','Only if the two items differ','No, never'],a:2,why:'Addition does not care about order. Swapped items give the same sum, the same complement, and the receiver accepts. CRC does not have this weakness, because in polynomial division the position of every bit matters.'})},
  m2_dck:function(){m2_drillCks(m2_el('m2-dck'))},
  m2_terr:function(){m2_terrModel(m2_el('m2-terr'))},
  m2_hamr:function(){m2_hamSlots(m2_el('m2-hamr'))},
  m2_hcov:function(){m2_hcovFig(m2_el('m2-hcov'))},
  m2_hsend:function(s){m2_sp1('m2-hsend',s)},
  m2_hrecv:function(s){m2_sp1('m2-hrecv',s)},
  m2_ham:function(){m2_ham(m2_el('m2-ham'))},
  m2_b7:function(){m2_fields(m2_el('m2-b7'),{prompt:'<p><b>B7.</b> A Hamming code has d<sub>min</sub> = 3, n = 2<sup>r</sup> − 1 and k = n − r.</p>',fields:[{label:'r = 3: n',ans:['7'],norm:'num',hints:[{match:'^8$',msg:'n = 2<sup>r</sup> − 1, so subtract 1.'}]},{label:'r = 3: k',ans:['4'],norm:'num'},{label:'m = 10 data bits: r',ans:['4'],norm:'num',hints:[{match:'^3$',msg:'Check: 2<sup>3</sup> = 8, but 10 + 3 + 1 = 14. Too small.'}]},{label:'m = 10: codeword length',ans:['14'],norm:'num'}],why:'r = 3 gives Hamming(7, 4). For m = 10: r = 3 fails (8 < 14), r = 4 works (16 ≥ 15), so the codeword is 10 + 4 = 14 bits.'})},
  m2_dham:function(){m2_drillHam(m2_el('m2-dham'))}
});
Object.assign(WN3,{
  m2_p2dg:'Static count-annotated grid (figure kit bitGrid), no controls. The sender builds 2D parity on the four 7-bit units 1100111, 1011101, 0111001, 0101001: row counts 5, 5, 4, 3 give row parity bits 1, 1, 0, 1 (amber); the 1s-down row under the block counts each of the 8 columns, parity column included: 2, 3, 2, 3, 2, 1, 4, 3; under a rule, the column-parity row 01010101 (odd count down gives 1). Sent: 11001111 10111011 01110010 01010011 01010101.',
  m2_p2d1:'Two static grids of the received block (rows 11001111, 10111011, 01110010, 01010011 and the column-parity row 01010101), every row count beside the rows and every column count under them, failing lines tinted, flipped bits outlined. Left: one error at row 2, column 3: row 2 has 5 ones and fails, column 3 has 1 and fails, every other line is even; the error is located at the crossing. Right: two errors in row 2, columns 3 and 6: row 2 has 6 ones and passes, columns 3 and 6 hold 1 and 3 ones and fail; detected, not located.',
  m2_p2dl:'Two static grids of the same received block. Left: three errors (row 1 column 2, row 2 column 4, row 3 column 4): rows 1, 2 and 3 fail (5, 5 and 3 ones) and column 2 fails (3 ones); column 4 holds two flips that cancel; detected, not located. Right: four errors at the corners of a rectangle (rows 1 and 3, columns 2 and 5): every row and column count is even, nothing fails, the error is missed.',
  m2_decdiv:'Static figure, no controls: two printed long divisions by 1011 with nothing appended. Intact 1001110: rows 1001 xor 1011 = 0010, 0101 xor 0000 = 0101, 1011 xor 1011 = 0000, 0000 xor 0000 = 0000, syndrome 000, accept 1001. Bit a0 (fourth from the left) flipped, 1000110: 1000 xor 1011 = 0011, 0111 xor 0000 = 0111, 1111 xor 1011 = 0100, 1000 xor 1011 = 0011, syndrome 011, discard.',
  m2_b4div:'Static printed long division for class activity B4, no controls: 1010011110000 (dataword 101001111 with four 0s) divided by 10111; nine steps, quotient 100110111, remainder 0101; codeword 1010011110101. The receiver dividing 1010011110101 by 10111 gets 0000.',
  m2_swapdiv:'Static figure, two printed divisions by 1011, no controls. Sender: the items 1001 and 0110, dividend 10010110000, remainder 011, codeword 10010110011. Receiver: the items swapped, 01101001011 arrives; dividing by 1011 leaves the syndrome 011, not 000, so CRC detects the swap, while the checksum (addition) cannot.',
  m2_burstrow:'Static figure, no controls: three 16-bit rows. Sent 0100010001000011; a single-bit error (bit 7 changed); a burst that flips bits 4, 5 and 8, bracketed as burst length 5 from the first to the last corrupted bit, with the note that bits 6 and 7 did not change but still count.',
  m2_burst:'Model: a fixed noise burst (1/100 s or 2 ms) over a bit stream; a rate slider (100 bps to 100 Mbps) makes bits thinner so more fall under the noise. bits hit = rate x duration: 1 kbps x 1/100 s = 10 bits, 1 Mbps x 1/100 s = 10,000; with 2 ms: 1500 bps -> 3, 12 kbps -> 24, 100 kbps -> 200, 100 Mbps -> 200,000.',
  m2_cases:'Model: an 8-bit dataword, the student picks 1 to 4 corrupted bits; detection stays one yes/no question, correction must tell apart the placements drawn as strips: 8, 28, 56, 70 (up to e errors including no error: 9, 37, 93, 163).',
  m2_hd:'Static figure, no controls: the professor\'s two examples as rows x, y and x XOR y with the 1s highlighted: d(000, 011) = 2 (XOR 011) and d(10101, 11110) = 3 (XOR 01011). Rule: XOR the words and count the 1s.',
  m2_dmin:'Model on the detection circle: x and y are the closest codewords, dmin apart (chips 1 to 6, default 4); a slider sets s errors and the circle of radius s around x grows; for s < dmin y stays outside (detected), at s = dmin y is reachable (undetected). So detect up to s = dmin - 1 (dmin 2 -> 1, dmin 4 -> 3).',
  m2_code:'Static figure, no controls: the XOR table of the professor\'s C(3, 2) code 000, 011, 101, 110; every cell is again one of the codewords (marked example 011 XOR 101 = 110), and a row with the number of 1s in each codeword (0, 2, 2, 2). Point: the code is linear, so dmin = the smallest weight of a non-zero codeword = 2.',
  m2_cyc:'Table 3.3 C(7,4) codewords: rotate a codeword left or right and see it stays in the table; XOR two codewords and see the result is a codeword (e.g. 0010110 xor 1111111 = 1101001).',
  m2_enc:'Step-through of the professor\'s  encoder: dataword 1001, divisor 1011, dividend 1001000; remainder 110, codeword 1001110.',
  m2_poly:'Static figure, no controls: the bits 1000011 with the power of x under each (x^6 ... x^0, rightmost bit x^0), the 1 bits highlighted with leaders to x^6 + x + 1. Below, the professor\'s division written both ways: dataword 1001 = x^3 + 1, divisor g(x) 1011 = x^3 + x + 1, remainder 110 = x^2 + x, codeword 1001110 = x^6 + x^3 + x^2 + x.',
  m2_gen:'Static table, no controls: CRC-8 100000111 (9 bits, degree 8, ATM header), CRC-10 11000110101 (11 bits, degree 10, ATM AAL), CRC-16 10001000000100001 (17 bits, degree 16, HDLC), CRC-32 (33 bits, degree 32, LANs), each with the remainder length r = degree and the rule check (at least 2 bits, first and last bit 1: yes); plus 1010 as a counter-example (last bit 0, not usable).',
  m2_c32:'Step-through Q and A evaluating CRC-32 (r = 32): single errors yes, burst 16 yes, burst 33 missed with (1/2)^31 ~ 465e-12, burst 55 missed with (1/2)^32 ~ 233e-12.',
  m2_ck4:'Step-through of the 4-bit checksum: 7, 11, 12, 0, 6 sum 36 = 100100, wrap 10 + 0100 = 0110 (6), checksum 1001 (9); receiver sum 45 = 101101, wrap 10 + 1101 = 1111, complement 0 -> accept.',
  m2_flow:'The 16-bit checksum flowchart run step by step on the items 0x3456, 0xABCC, 0x02BC, 0xEEEE with a 32-bit Sum register: sums 0x00003456, 0x0000E022, 0x0000E2DE, 0x0001D1CC; Left = 0x0001 nonzero, fold to 0x0000D1CD; complement 0xFFFF2E32, truncated checksum 0x2E32. Receiver mode adds 0x2E32: 0x0001FFFE folds to 0xFFFF, checksum 0x0000, accept. Opens complete, at the end of the run (checksum 0x2E32); stepping is optional.',
  m2_terr:'Model on the correction territories: x and y dmin apart (chips 2, 3, 4, 5, 7, 21; default 3), territories of radius t = floor((dmin-1)/2); a slider moves the received word e flips from x: e <= t fixed to x (correct), halfway (even dmin) not correctable, closer to y fixed wrongly to y. Correct t needs dmin = 2t + 1 (2 -> 5, 10 -> 21).',
  m2_hamr:'Hamming sizing model: slider m (1 to 26) and stepper r; shows 2^r syndrome values as boxes labelled no error / bit 1..n / unused, and positions with no value when 2^r < m + r + 1. Smallest r: m=1 -> 2, m=2..4 -> 3, m=5..11 -> 4, m=12..26 -> 5 (m=7: r=4, 11 bits; m=10: r=4, 14 bits).',
  m2_hcov:'Static coverage figure, no controls: positions 11 down to 1 numbered from the right with their 4-bit binary, parity positions 1, 2, 4, 8 marked; four strips r1 (1,3,5,7,9,11), r2 (2,3,6,7,10,11), r4 (4,5,6,7), r8 (8,9,10,11) with covered positions shaded and the parity bit\'s own cell outlined. Annotation: position 11 = 1011 = 8+2+1, checked by r8, r2 and r1.',
  m2_hsend:'Step-through of the professor\'s  sender: data 1001101 (m=7, r=4), r1=1, r2=0, r4=0, r8=1, codeword 10011100101.'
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
LESSON.keyPoints.push('To detect s errors, a code needs d<sub>min</sub> = s + 1. To correct t errors, it needs <mark>d<sub>min</sub> = 2t + 1</mark>.','In CRC the sender appends r zeros (r = divisor bits − 1), divides mod 2 (XOR, no borrows), and sends the dataword followed by the remainder. The receiver divides again, and <mark>a syndrome of all 0s means accept</mark>.','For the checksum, the sender adds the words, wraps the carries back in, and sends the complement. The receiver accepts when the complement of its total is 0. Swapped items are never caught.');

/* ===================== Module 2 book questions (Forouzan 6e, Ch3: Q3-5 to Q3-17, P3-3 to P3-10) ===================== */
QB.push(
{id:'Q3-5',src:'Book (Forouzan 6e), Ch. 3, Q3-5',sec:2,kind:'mcq',form:'Converted: multiple choice',ansFrom:'ours',
 orig:'How does a single-bit error differ from a burst error?',
 prompt:'<p>How does a <b>single-bit error</b> differ from a <b>burst error</b>?</p>',
 o:['In a single-bit error only one bit of the data unit changes; in a burst error two or more bits change, and the burst length runs from the first to the last corrupted bit','A single-bit error flips a 0 to 1, while a burst error flips 1s to 0s','A burst error always corrupts every bit between the first and last corrupted bit','A single-bit error is more likely than a burst error on fast links'],a:0,
 why:'A single-bit error changes exactly one bit. A burst error changes two or more bits, and its <b>length</b> is measured from the first corrupted bit to the last, even if some bits in between are fine. Bursts are the more likely kind, because noise lasts longer than one bit.',
 whyNot:{1:'Either kind can flip a bit in either direction. The difference is how many bits change.',2:'Bits inside the burst can survive. They still count toward the length.',3:'The opposite: bits hit = rate × noise time, so faster links get bigger bursts.'}},

{id:'Q3-6',src:'Book (Forouzan 6e), Ch. 3, Q3-6',sec:2,kind:'fill',form:'Converted: complete the sentence',ansFrom:'ours',
 orig:'What is the definition of a linear block code?',
 prompt:'<p>Complete the definition.</p>',
 parts:[{label:'In a linear block code, the ______ of any two valid codewords is another valid codeword.',sel:['XOR (exclusive-OR)','AND','rotation','arithmetic sum'],a:0}],
 why:'A <b>linear block code</b> is one in which the exclusive-OR (addition modulo 2) of any two valid codewords creates another valid codeword. "Any rotation is a codeword" is the extra property of a <b>cyclic</b> code.'},

{id:'Q3-7',src:'Book (Forouzan 6e), Ch. 3, Q3-7; also asked as class activity B2, first part on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 15',sec:2,kind:'fill',form:'Converted: compute',ansFrom:'ours',
 orig:'In a block code, a dataword is 20 bits and the corresponding codeword is 25 bits. What are the values of k, r, and n according to the definitions in the text? How many redundant bits are added to each dataword?',
 prompt:'<p>A dataword is <b>20 bits</b> and its codeword is <b>25 bits</b>. Find k, r and n, and the redundant bits added to each dataword.</p>',
 parts:[{label:'k',num:20,ph:'bits'},{label:'n',num:25,ph:'bits'},{label:'r',num:5,ph:'bits'},{label:'Redundant bits per dataword',num:5,ph:'bits'}],
 why:'k = dataword size = 20, n = codeword size = 25, r = n − k = <b>5</b>. The redundant bits added to each dataword are exactly r = 5.'},

{id:'Q3-8',src:'Book (Forouzan 6e), Ch. 3, Q3-8; also asked as class activity B2, second part on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 15',sec:2,kind:'fill',form:'Original: compute',ansFrom:'ours',
 prompt:'<p>We add <b>two</b> redundant bits to each <b>8-bit</b> dataword. Find the number of valid and invalid codewords.</p>',
 parts:[{label:'a. Valid codewords',num:256},{label:'b. Invalid codewords',num:768}],
 why:'k = 8, n = 10. Valid = 2<sup>k</sup> = <b>256</b>. Invalid = 2<sup>n</sup> − 2<sup>k</sup> = 1024 − 256 = <b>768</b>.'},

{id:'Q3-9',src:'Book (Forouzan 6e), Ch. 3, Q3-9',sec:2,kind:'mcq',form:'Converted: multiple choice',ansFrom:'ours',
 orig:'What is the minimum Hamming distance?',
 prompt:'<p>What is the <b>minimum Hamming distance</b> of a code?</p>',
 o:['The smallest Hamming distance between any two valid codewords of the code','The number of redundant bits r','The smallest number of 1s in any codeword, including all-zeros','The distance between a sent codeword and the received word'],a:0,
 why:'d<sub>min</sub> is the smallest Hamming distance between all possible pairs of valid codewords. It sets what the code can do: detect up to d<sub>min</sub> − 1 errors, correct up to ⌊(d<sub>min</sub> − 1)/2⌋.',
 whyNot:{1:'r is a size, not a distance. C(5, 4) and C(3, 2) both have r = 1 but d<sub>min</sub> = 2.',2:'The weight shortcut works only for <b>linear</b> codes and only over <b>non-zero</b> codewords. The all-zero word has weight 0.',3:'That is the number of errors in one transmission, not a property of the code.'}},

{id:'Q3-10',src:'Book (Forouzan 6e), Ch. 3, Q3-10; also asked as class activity B2, last part on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 15',sec:2,kind:'type',form:'Original: compute',ansFrom:'ours',
 prompt:'<p>If we want to be able to <b>detect 2-bit errors</b>, what should the minimum Hamming distance be?</p>',
 answers:['3'],norm:'num',num:3,
 why:'To detect s errors, d<sub>min</sub> = s + 1 = 2 + 1 = <b>3</b>.',
 hints:[{match:'^5$',msg:'5 = 2t + 1 is for <b>correcting</b> 2 errors.'},{match:'^2$',msg:'With d<sub>min</sub> = 2, two flips could land on another valid codeword.'}]},

{id:'Q3-11',src:'Book (Forouzan 6e), Ch. 3, Q3-11; also asked as class activity B7 on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 47',imp:1,keyWhy:'M2 slide 47 class activity B7',sec:2,kind:'fill',form:'Original: compute',ansFrom:'ours',
 prompt:'<p>The Hamming code has d<sub>min</sub> = 3, with n = 2<sup>r</sup> − 1 and k = n − r. Find the number of bits in the dataword and in the codeword if <b>r = 3</b>.</p>',
 parts:[{label:'Dataword (k)',num:4,ph:'bits'},{label:'Codeword (n)',num:7,ph:'bits'}],
 why:'n = 2<sup>3</sup> − 1 = <b>7</b>, k = 7 − 3 = <b>4</b>. This is Hamming(7, 4).'},

{id:'Q3-12',src:'Book (Forouzan 6e), Ch. 3, Q3-12',sec:2,kind:'fill',form:'Original: compute',ansFrom:'ours',
 prompt:'<p>In CRC, the dataword is <b>5 bits</b> and the codeword is <b>8 bits</b>. How many 0s are added to the dataword to make the dividend? What is the size of the remainder? Of the divisor?</p>',
 parts:[{label:'0s appended',num:3},{label:'Remainder size',num:3,ph:'bits'},{label:'Divisor size',num:4,ph:'bits'}],
 why:'n − k = 8 − 5 = <b>3</b> redundant bits, so 3 zeros are appended and the remainder has 3 bits. The divisor is one bit longer than the remainder: <b>4</b> bits.'},

{id:'Q3-13',src:'Book (Forouzan 6e), Ch. 3, Q3-13; also asked as class activity B5, first part on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 34',sec:2,kind:'mcq',form:'Original: multiple choice',ansFrom:'ours',
 prompt:'<p>In CRC, which generator (divisor) guarantees the detection of a <b>single-bit error</b>?</p>',
 o:['101','100','1'],a:0,
 why:'A generator catches every single-bit error if it has at least two terms and its rightmost bit (the x<sup>0</sup> coefficient) is 1. <b>101</b> = x<sup>2</sup> + 1 qualifies.',
 whyNot:{1:'100 ends in 0, so a single error x<sup>i</sup> can be a multiple of it.',2:'1 has only one bit. Every pattern is divisible by 1, so the syndrome is always 0.'}},

{id:'Q3-14',src:'Book (Forouzan 6e), Ch. 3, Q3-14; also asked as class activity B5, second part on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 34',sec:2,kind:'multi',form:'Original: choose all that apply',ansFrom:'ours',
 prompt:'<p>In CRC, which generators guarantee the detection of an <b>odd number of errors</b>? Pick all that apply.</p>',
 o:['10111','101101','111'],a:[0,1],
 why:'A generator catches every odd number of errors if it is divisible by x + 1 (binary 11), which happens exactly when it has an <b>even number of terms</b>. 10111 and 101101 have four 1s each; 111 has three.'},

{id:'Q3-15',src:'Book (Forouzan 6e), Ch. 3, Q3-15',sec:2,kind:'fill',form:'Original: compute',ansFrom:'ours',
 prompt:'<p>The CRC generator is <b>1100101</b>. What is the probability of detecting a burst error of length…</p>',
 parts:[{label:'a. 5',num:1,ph:'probability'},{label:'b. 7',num:0.96875,tol:0.001,ph:'probability'},{label:'c. 10',num:0.984375,tol:0.001,ph:'probability'}],
 why:'7 bits means degree <b>r = 6</b>. (a) L = 5 ≤ r: always detected, probability <b>1</b>. (b) L = 7 = r + 1: 1 − (½)<sup>5</sup> = <b>0.96875</b>. (c) L = 10 &gt; r + 1: 1 − (½)<sup>6</sup> = <b>0.984375</b>.'},

{id:'Q3-16',src:'Book (Forouzan 6e), Ch. 3, Q3-16; also asked as class activity B6 on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 39',imp:1,keyWhy:'M2 slide 39 class activity B6',sec:2,kind:'mcq',form:'Converted: multiple choice',ansFrom:'ours',
 orig:'Assume we are sending data items of 16-bit length. If two data items are swapped during transmission, can the traditional checksum detect this error? Explain.',
 prompt:'<p>16-bit data items are sent with the traditional checksum. Two data items are <b>swapped</b> during transmission. Can the checksum detect this?</p>',
 o:['No: addition is commutative, so the sum and the checksum are unchanged','Yes: the wrap-around of carries depends on the order of the items','Only if the two items differ','Yes: the receiver complements the sum, which exposes the order'],a:0,
 why:'The checksum is a sum, and a + b = b + a. Swapped items give the same sum, so the receiver\'s complement is still 0 and it accepts. CRC does not have this weakness.',
 whyNot:{1:'Wrapped one\'s-complement addition gives the same result in any order.',2:'Different items still add up to the same total in either order.',3:'Complementing a sum that didn\'t change changes nothing.'}},

{id:'Q3-17',src:'Book (Forouzan 6e), Ch. 3, Q3-17',sec:2,kind:'tf',form:'Converted: true or false',ansFrom:'ours',
 orig:'Can the value of a traditional checksum be all 0s (in binary)? Defend your answer.',
 prompt:'<p>Can a traditional checksum be all 0s? True or false.</p>',
 st:[{t:'The checksum can be all 0s.',a:true,why:'The checksum is the complement of the wrapped sum, so it is 0 whenever the wrapped sum is all 1s.'},
     {t:'This happens when the wrapped sum of the data is all 1s (0xFFFF for 16 bits).',a:true,why:'For example the single item 0xFFFF, or 0x1234 + 0xEDCB = 0xFFFF.'},
     {t:'The checksum is 0 only when all the data items are 0.',a:false,why:'All-zero data gives a sum of 0 and a checksum of all 1s (0xFFFF), the opposite.'}],
 why:'Yes. The checksum is all 0s exactly when the wrapped sum is all 1s, for example data 0x1234 and 0xEDCB.'},

{id:'P3-3',src:'Book (Forouzan 6e), Ch. 3, P3-3; also asked as class activity B1 on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 5',imp:1,keyWhy:'M2 slide 5 class activity B1',sec:2,kind:'fill',form:'Original: compute',ansFrom:'ours',
 prompt:'<p>What is the maximum effect (bits corrupted) of a <b>2-ms</b> burst of noise on data sent at…</p>',
 parts:[{label:'a. 1500 bps',num:3,ph:'bits'},{label:'b. 12 kbps',num:24,ph:'bits'},{label:'c. 100 kbps',num:200,ph:'bits'},{label:'d. 100 Mbps',num:200000,ph:'bits'}],
 why:'bits = rate × 0.002 s: 1500 × 0.002 = <b>3</b>, 12,000 × 0.002 = <b>24</b>, 100,000 × 0.002 = <b>200</b>, 100,000,000 × 0.002 = <b>200,000</b>. Same noise, far more damage at high speed.'},

{id:'P3-4',src:'Book (Forouzan 6e), Ch. 3, P3-4',sec:2,kind:'fill',form:'Original: compute and interpret',ansFrom:'ours',
 prompt:'<p>Apply XOR to each pair, then pick the interpretation.</p>',
 parts:[{label:'a. 10001 ⊕ 10001',ans:['00000'],norm:'bin',ph:'5 bits'},{label:'b. 11100 ⊕ 00000',ans:['11100'],norm:'bin',ph:'5 bits'},{label:'c. 10011 ⊕ 11111',ans:['01100'],norm:'bin',ph:'5 bits'},
   {label:'XOR with all 1s…',sel:['complements (flips) every bit','leaves the word unchanged','gives all 0s'],a:0}],
 why:'(a) A word XOR itself is all 0s, so d(x, x) = 0. (b) XOR with all 0s leaves the word unchanged. (c) XOR with all 1s <b>complements</b> the word: 10011 → 01100.'},

{id:'P3-5',src:'Book (Forouzan 6e), Ch. 3, P3-5',sec:2,kind:'mcq',form:'Converted: multiple choice',ansFrom:'ours',
 orig:'Prove that the code represented by the following codewords is not linear. You need to find only one case that violates the linearity. {(00000), (01011), (10111), (11111)}',
 prompt:'<p>Which single fact proves that the code <span class="mono">{00000, 01011, 10111, 11111}</span> is <b>not linear</b>?</p>',
 o:['01011 ⊕ 10111 = 11100, which is not a codeword','00000 ⊕ 01011 = 01011, which is a codeword','11111 ⊕ 11111 = 00000, which is a codeword','It has 4 codewords, which is not a power of 2'],a:0,
 why:'Linear means the XOR of <b>every</b> pair of codewords is a codeword. One pair that fails is enough: 01011 ⊕ 10111 = <b>11100</b> is not in the set. (01011 ⊕ 11111 = 10100 also works.)',
 whyNot:{1:'That pair passes the test. Passing cases can\'t prove anything is broken.',2:'Also passes: any word XOR itself is 00000, which is in the set.',3:'4 = 2<sup>2</sup> is a power of 2, and the count alone never proves linearity either way.'}},

{id:'P3-6',src:'Book (Forouzan 6e), Ch. 3, P3-6; also asked as class activity B2 on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 15',imp:1,keyWhy:'M2 slide 15 class activity B2',sec:2,kind:'fill',form:'Original: compute',ansFrom:'ours',
 prompt:'<p>Find each Hamming distance.</p>',
 parts:[{label:'a. d(10000, 00000)',num:1},{label:'b. d(10101, 10000)',num:2},{label:'c. d(00000, 11111)',num:5},{label:'d. d(00000, 00000)',num:0}],
 why:'XOR and count the 1s: 10000 → <b>1</b>, 00101 → <b>2</b>, 11111 → <b>5</b>, 00000 → <b>0</b>.'},

{id:'P3-7',src:'Book (Forouzan 6e), Ch. 3, P3-7',sec:2,kind:'fill',form:'Original: compute',ansFrom:'ours',
 prompt:'<p>Table 3.3 is the C(7, 4) CRC code with divisor 1011 (the code in the "Cyclic codes" slide).</p><p>a. Rotate codeword <b>0101100</b> one place left. b. XOR <b>0010110</b> with <b>1111111</b>. Give each result and say whether it is in the table.</p>',
 parts:[{label:'a. 0101100 rotated left',ans:['1011000'],norm:'bin',ph:'7 bits'},{label:'Is it a codeword?',sel:['Yes (dataword 1011)','No'],a:0},{label:'b. 0010110 ⊕ 1111111',ans:['1101001'],norm:'bin',ph:'7 bits'},{label:'Is it a codeword?',sel:['Yes (dataword 1101)','No'],a:0}],
 why:'(a) Rotating left gives <b>1011000</b>, the codeword for 1011, so the cyclic test passes (rotating right gives 0010110, also a codeword). (b) 0010110 ⊕ 1111111 = <b>1101001</b>, the codeword for 1101, so the linear test passes. Two passing tests support, but do not prove, that the code is cyclic and linear.'},

{id:'P3-8',src:'Book (Forouzan 6e), Ch. 3, P3-8; see Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 34, class activity B5',imp:1,keyWhy:'M2 slide 34 class activity B5',sec:2,kind:'fill',form:'Original: compute and defend',ansFrom:'ours',
 prompt:'<p>CRC-8 from Table 3.4 is <b>100000111</b>.</p>',
 parts:[{label:'a. Does it detect every single error?',sel:['Yes: more than one term and the rightmost bit is 1','No: it has too many 0s','Only in the data part'],a:0},
   {label:'b. Does it detect every burst of size 6?',sel:['Yes: 6 ≤ r = 8','No: only bursts of 9 or more','Only with probability 1 − (½)⁸'],a:0},
   {label:'c. P(detect a burst of size 9)',num:0.9921875,tol:0.0005,ph:'probability'},
   {label:'d. P(detect a burst of size 15)',num:0.99609375,tol:0.0005,ph:'probability'}],
 why:'r = 8. (a) Yes, it has more than one term and the x<sup>0</sup> coefficient is 1. (b) Yes, every burst of length ≤ 8 is caught. (c) 9 = r + 1: 1 − (½)<sup>7</sup> ≈ <b>0.992</b>. (d) 15 &gt; r + 1: 1 − (½)<sup>8</sup> ≈ <b>0.996</b>.'},

{id:'P3-9',src:'Book (Forouzan 6e), Ch. 3, P3-9; also asked as class activity B3 on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 22',imp:1,keyWhy:'M2 slide 22 class activity B3',sec:2,kind:'fill',form:'Original: compute',ansFrom:'ours',
 prompt:'<p>Assuming <b>even parity</b>, find the parity bit for each data unit.</p>',
 parts:[{label:'a. 1001011',ans:['0'],norm:'bin'},{label:'b. 0001100',ans:['0'],norm:'bin'},{label:'c. 1000000',ans:['1'],norm:'bin'},{label:'d. 1110111',ans:['0'],norm:'bin'}],
 why:'Count the 1s: four, two, one, six. Only (c) is odd, so only (c) gets parity bit <b>1</b>.'},

{id:'P3-10',src:'Book (Forouzan 6e), Ch. 3, P3-10; also asked as class activity B4 on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 28',imp:1,keyWhy:'M2 slide 28 class activity B4',sec:2,kind:'fill',form:'Converted: compute (show the division in the CRC machine)',ansFrom:'ours',
 orig:'Given the dataword 101001111 and the divisor 10111, show the generation of the CRC codeword at the sender site (using binary division).',
 prompt:'<p>Dataword <b class="mono">101001111</b>, divisor <b class="mono">10111</b>. Generate the CRC codeword at the sender by binary division.</p>',
 parts:[{label:'Dividend (after appending 0s)',ans:['1010011110000'],norm:'bin',ph:'13 bits'},{label:'Remainder',ans:['0101'],norm:'bin',ph:'4 bits'},{label:'Codeword',ans:['1010011110101'],norm:'bin',ph:'13 bits'}],
 why:'The divisor has 5 bits, so append <b>four</b> 0s: 1010011110000. Divide mod 2 by 10111 (quotient 100110111, discarded) and the remainder is <b>0101</b>. Codeword = 101001111 | 0101 = <b>1010011110101</b>. Dividing the codeword by 10111 leaves 0000.',
 note:'The full step-by-step division is in the "CRC division machine" slide: choose the B4 preset.'}
);
