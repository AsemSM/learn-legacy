/* ICS 343 Chapter 3B: finding and fixing errors (deck ch3-m2, book 3.2.2). Plan: STORY.md. Every worked number on these slides
   comes from systems/net-code. Slide ids are stable; never rename them. */
var LESSON={name:'Finding and fixing errors',
  sections:['Start','Errors and spare bits','Distance','Parity','CRC','What a CRC catches','Checksum','Hamming code'],
  keyPoints:[
   'Say each answer aloud before you open it.',
   '<details class="ch3b-why"><summary>Why do errors come in bursts, and how long is one?</summary>Noise lasts longer than a bit. Bits hit = rate × duration. The length runs from the first wrong bit to the last, both counted.</details>',
   '<details class="ch3b-why"><summary>When is an error missed?</summary>Only when it turns one valid codeword into another. Detecting s errors needs a minimum distance of s + 1, correcting t errors needs 2t + 1. In a linear code the minimum distance is the fewest 1s in a nonzero codeword.</details>',
   '<details class="ch3b-why"><summary>What does parity miss?</summary>Every even number of wrong bits. Two-dimensional parity locates one wrong bit and misses a rectangle of four.</details>',
   '<details class="ch3b-why"><summary>Why does the CRC receiver get 0?</summary>The sender appends r zeros, divides with XOR and puts the remainder in place of the zeros. There the remainder erases itself, so nothing is left.</details>',
   '<details class="ch3b-why"><summary>Which errors does a CRC miss?</summary>Those whose pattern the divisor divides. Ends in 1: every single error is caught. Even number of 1s: every odd count. Bursts of length r or less: always.</details>',
   '<details class="ch3b-why"><summary>How is a checksum made and checked?</summary>Add the words, wrap the carry, complement. The receiver adds everything and expects a complement of 0. Changes that cancel pass.</details>',
   '<details class="ch3b-why"><summary>Why does the Hamming syndrome name the wrong bit?</summary>Position 1 is on the right, parity bits sit at 1, 2, 4 and 8, all groups are even. Each position is checked by the parity bits that add up to it, so P8 P4 P2 P1 spells the position.</details>'],
  reading:'Data Communications and Networking with TCP/IP Protocol Suite, 6th edition: section 3.2.2'};

/* notation tokens (systems/reading): b bits, h hex, v value, y symbol, pr formula; lk a linked word, tm a glossary peek */
function ch3b_n(k,h,ln,t,v){return '<span class="nt" data-k="'+k+'"'+(t?' data-t="'+t+'"':'')+(v?' data-v="'+v+'"':'')+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function ch3b_b(h,ln){return ch3b_n('bits',h,ln)}
function ch3b_h(h,ln){return ch3b_n('hex',h,ln)}
function ch3b_v(h,ln){return ch3b_n('val',h,ln)}
function ch3b_y(h,ln,t,v){return ch3b_n('sym',h,ln,t,v)}
function ch3b_pr(h,ln){return ch3b_n('pred',h,ln)}
function ch3b_lk(h,ln){return '<span class="lk" data-ln="'+ln+'">'+h+'</span>'}
function ch3b_tm(h,t,ln){return '<span class="'+(ln?'lk ':'')+'tm" data-t="'+(t||h)+'"'+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function ch3b_disp(h){return '<p class="nt-disp">'+h+'</p>'}
function ch3b_beats(l){return '<ol class="beats">'+l.map(function(b){return '<li class="beat"'+(b.show?' data-show="'+b.show+'"':'')+(b.build?' data-build="'+b.build+'"':'')+(b.press?' data-press="'+b.press+'"':'')+'><p class="bt">'+b.t+'</p><div class="bb"><p>'+b.p+'</p></div></li>'}).join('')+'</ol>'}
function ch3b_tab(head,rows){return '<table class="plain ch3b-tab"><tr>'+head.map(function(h){return '<th>'+h+'</th>'}).join('')+'</tr>'+rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</table>'}
var ch3b_dm=ch3b_y('d<sub>min</sub>'),ch3b_X=ch3b_y('⊕'),ch3b_S='Written for this deck from the course slides';

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'ICS 343 · Chapter 3B',h:'Finding and fixing errors: how spare bits give a wrong bit away',hero:true,
 idea:'<p>A frame crosses a noisy cable. Some of the bits that arrive may not be the bits that were sent, and nothing about them looks wrong.</p>'+
  '<p><b>How can the receiver tell, and can it repair the damage without asking again?</b></p>'+
  '<p>The answer starts with a few spare bits. The rest of the chapter is about choosing them well: count the 1s, divide, add, or let several small checks point at the wrong bit.</p>'+
  '<p>Each method is worked once in full, the way you would write it on paper, first at the sender and then at the receiver.</p>',
 b:ch3b_tab(['Section','What you will be able to do'],[
   ['Errors and spare bits','Measure a burst and say when an error goes unnoticed'],
   ['Distance','Say how many errors a code is sure to catch'],
   ['Parity','Build and check parity in one and two directions'],
   ['CRC','Divide in bits and in powers of x, at both ends'],
   ['What a CRC catches','Judge a divisor and the bursts it stops'],
   ['Checksum','Add 16-bit words in hexadecimal and wrap the carry'],
   ['Hamming code','Find the wrong bit and repair it']]),
 key:'Spare bits that must agree with the data let the receiver catch an error, and sometimes repair it.'},

/* ===================== 1 Errors and spare bits ===================== */
{id:'burst',s:1,t:'Errors and spare bits',h:'Noise rarely changes only one bit',
 idea:'<p>The last chapter left a question open: how can a check at the end of a frame notice a flipped bit? First we must know what damage to expect.</p>'+
  '<p>Noise bends the signal, and the receiver reads a 0 as a 1 or a 1 as a 0. That wrong bit is an '+ch3b_tm('error')+'. One wrong bit in a frame is a '+ch3b_tm('single-bit error')+'. Two or more are a '+ch3b_tm('burst error')+'.</p>'+
  '<p>To say how big a burst is, we measure its '+ch3b_lk('length','burst')+', from the first wrong bit to the last, both included. On the right, '+ch3b_lk('the 4th, the 5th and the 8th bit','hit')+' are wrong:</p>'+
  ch3b_disp(ch3b_pr('8 − 4 + 1 = 5 bits','burst'))+
  '<p>Why 5, when only 3 bits are wrong? Because the noise was there the whole time. Bits 6 and 7 came through by luck. <b>We will need this length again: it decides whether a <span class="tm" data-t="CRC">CRC</span> is sure to catch the burst.</b></p>',
 b:'<div id="ch3b-burst"></div>',after:'ch3b_burst',
 key:'Burst length = last wrong bit − first wrong bit + 1, good bits in between included.'},

{id:'noise-rate',s:1,t:'Errors and spare bits',h:'The same noise hits more bits on a faster link',
 idea:'<p>Should we prepare for single wrong bits or for bursts? That depends on how many bits pass while the noise lasts, because every one of them can be damaged. So count them. The data rate says how many bits pass in one second, and the noise lasts only a part of that second. Multiply the two:</p>'+
  ch3b_disp(ch3b_pr('bits hit = data rate × duration of the noise'))+
  '<p>The duration must be in seconds, because the rate counts bits per second. Take noise that lasts '+ch3b_v('1/100 of a second')+'. A link of '+ch3b_lk('1 kbps','rate:1')+' sends 1,000 bits per second, so '+ch3b_v('10 bits','rate:1')+' pass during the noise. On a link of '+ch3b_lk('1 Mbps','rate:2')+' it is '+ch3b_v('10,000 bits','rate:2')+'. The noise is the same. The faster link loses more.</p>'+
  '<p>Could noise hit just one bit? Only if it is as short as that bit. At 1 Mbps a bit lasts a millionth of a second, and noise almost always lasts longer.</p>'+
  '<p><b>So bursts are the usual case, and single wrong bits are the exception.</b> When we compare methods later, the important question will be: does it catch bursts?</p>',
 b:'<div id="ch3b-rate"></div>',after:'ch3b_rate',
 key:'Bits hit = rate × duration. Noise outlasts one bit, so bursts are the usual case.'},

{id:'noise-2ms',s:1,t:'Errors and spare bits',h:'Two milliseconds of noise on four links',
 idea:'<p>The same noise, lasting 2 ms, hits four links of different speed. How many bits can it damage on each?</p>'+
  '<p>Start by writing 2 ms in seconds, because the rates are in bits per <i>second</i>: 2 ms = 0.002 s. Then multiply each rate by 0.002.</p>'+
  '<p>The slowest link: 1500 bits pass in one second, so in 0.002 s only 1500 × 0.002 = 3 bits pass. Three bits are damaged.</p>'+
  '<p>The fastest link: 100 Mbps is 100,000,000 bits per second. 100,000,000 × 0.002 = 200,000 bits.</p>'+
  '<p><b>The noise was the same each time. From 3 damaged bits to 200,000, only the speed of the link changed.</b></p>',
 b:ch3b_tab(['Link','In bits per second','× 0.002 s','Bits hit'],[['1500 bps','1,500','1,500 × 0.002','<b>3</b>'],['12 kbps','12,000','12,000 × 0.002','<b>24</b>'],['100 kbps','100,000','100,000 × 0.002','<b>200</b>'],['100 Mbps','100,000,000','100,000,000 × 0.002','<b>200,000</b>']]),
 key:'Turn ms into seconds and kbps or Mbps into bits per second first. Then multiply.'},

{id:'redundancy',s:1,t:'Errors and spare bits',h:'Give the receiver something to compare',
 idea:'<p>Now the receiver\'s side. The sender sends the data '+ch3b_b('1011')+', and '+ch3b_b('0011')+' arrives. Can the receiver notice? No. '+ch3b_b('0011')+' is a possible message too, and nothing about it looks wrong.</p>'+
  '<p>So the receiver needs something to compare the data with. The sender computes a few extra bits from the data and sends them along. These are the '+ch3b_tm('redundant bits','redundant bits','red')+'.</p>'+
  '<p>The receiver '+ch3b_lk('does the same computation','ok')+' on the data that arrived. Then it compares its result with the extra bits that came along. If they differ, something changed on the way, and the data is '+ch3b_lk('rejected','no')+'. If they agree, the extra bits have done their job: the receiver removes them and '+ch3b_lk('passes the data on','yes')+'.</p>'+
  '<p><b>The redundant bits tell the receiver nothing new about the message. They are useful because they must agree with it.</b> Every method in this chapter works this way. What differs is how the extra bits are computed.</p>',
 b:'<div id="ch3b-red"></div>',after:'ch3b_red',
 key:'The sender adds bits computed from the data; the receiver recomputes, compares and removes them.'},

{id:'detect-or-correct',s:1,t:'Errors and spare bits',h:'Finding out that something is wrong, and finding where',
 idea:'<p>The comparison fails, so the receiver knows the frame is damaged. What now? There are two answers.</p>'+
  '<p>It can throw the frame away and get it again. For that it only has to know <i>that</i> something changed, yes or no. This is error <b>detection</b>.</p>'+
  '<p>Or it can repair the frame itself. Repairing a bit is easy: flip it. The hard part is to know <i>which</i> bit. This is error <b>correction</b>.</p>'+
  '<p>The figure shows how much harder that is. In a unit of 8 bits, one wrong bit can be in 8 places. Two wrong bits can be in '+ch3b_lk('28','cases')+': 8 choices for one, 7 for the other, each pair counted once, 8 × 7 / 2. The receiver must find the right one.</p>'+
  '<p><b>So correction needs more redundant bits than detection.</b> Most of this chapter detects. The last part corrects.</p>',
 b:'<div id="ch3b-cases"></div>',after:'ch3b_cases',
 key:'Detection answers yes or no. Correction must also find the position of every wrong bit.'},

{id:'codewords',s:1,t:'Errors and spare bits',h:'Send only some of the possible patterns',
 idea:'<p>How many wrong bits can a check catch? To answer that, we must know which words the sender can send, and which it never sends. First some names.</p>'+
  '<p>Cut the message into blocks of '+ch3b_y('k','dw')+' bits, called '+ch3b_tm('datawords','dataword','dw')+'. Add '+ch3b_y('r','red')+' redundant bits to one, and you get a '+ch3b_tm('codeword','codeword','cw')+' of '+ch3b_y('n','cw','codeword length')+' bits. This is '+ch3b_tm('block coding')+'. The table shows a small code:</p>'+
  ch3b_disp(ch3b_pr('n = k + r = 2 + 1 = 3'))+
  '<p>Two data bits make '+ch3b_pr('2² = 4')+' datawords, so only 4 codewords are ever sent. But 3 bits can form '+ch3b_pr('2³ = 8')+' patterns. '+ch3b_lk('The other four','inv')+' are never sent.</p>'+
  '<p><b>If one of those four arrives, no sender sent it. So a bit must have changed on the way.</b></p>',
 b:'<div id="ch3b-code"></div>',after:'ch3b_code',
 key:'2 to the power k patterns are valid codewords. Receiving any other pattern proves an error.'},

{id:'cube',s:1,t:'Errors and spare bits',h:'When an error goes unnoticed',
 idea:'<p>An invalid word gives the error away. But can an error also produce a valid word, so that nobody notices? Put all eight patterns on the corners of a cube. One edge is one changed bit. '+ch3b_lk('Filled corners','valid')+' are the codewords.</p>'+
  '<p>The sender sends '+ch3b_b('011','n:011')+'. Change one bit: walk along one edge, for example to '+ch3b_b('111','n:111')+'. The corner is empty, so the receiver knows the word is wrong. Every edge from a filled corner ends at an empty one, so one wrong bit is always caught.</p>'+
  '<p>Change two bits, and you can reach '+ch3b_b('000','n:000')+'. This corner is filled. The receiver sees a valid codeword and reads the data '+ch3b_b('00')+', although '+ch3b_b('01')+' was sent.</p>'+
  '<p><b>So an error goes unnoticed only when it turns one codeword into another.</b> Next we measure how far apart they are.</p>',
 b:'<div id="ch3b-cube"></div>',after:'ch3b_cube',
 key:'One wrong bit always lands on an invalid pattern here; two wrong bits can land on another codeword and pass.'},

{id:'check-code',s:1,t:'Check · Codewords',h:'What does the receiver do?',
 q:'<p>A code turns 00 into 000, 01 into 011, 10 into 101 and 11 into 110. The sender sends 011 and the receiver gets 101. What happens?</p>',
 o:['It discards 101, since two of the three bits are wrong','It accepts 101 and takes the data to be 10','It changes 101 back to 011 and takes the data to be 01','It discards 101, since 101 is not the codeword that was sent'],a:1,
 why:'101 is one of the four valid codewords. The receiver compares with the list of codewords, not with what was sent, so it accepts the word and reads 10.',
 miss:{0:{why:'That uses something the receiver cannot know. It never sees the sent word, so it cannot count the wrong bits.',tag:'receiver-knows-sent'},2:{why:'That gives a detecting code the power to correct. Nothing about 101 points back to 011.',tag:'detect-vs-correct'},3:{why:'That compares with the sent word. The receiver only checks whether the pattern is on the list of codewords, and 101 is.',tag:'receiver-knows-sent'}},
 hint:'The receiver has the list of codewords and the word that arrived, nothing else.',src:ch3b_S},

/* ===================== 2 Distance ===================== */
{id:'distance',s:2,t:'Distance',h:'Counting the bits that differ',
 idea:'<p>On the cube, every corner was a word and every edge was one changed bit. We counted edges to see whether an error could be missed. Real words are longer, and nobody can draw their cube. But an edge was only one changed bit, so we can count without a picture: in how many places do the two words differ?</p>'+
  '<p>That number is the '+ch3b_tm('Hamming distance')+', written '+ch3b_y('d(x, y)')+'. To find it, put the two words under each other and take the '+ch3b_tm('XOR')+' of each column, written '+ch3b_y('⊕')+'. XOR gives 1 where the bits differ and 0 where they are the same. So the number of 1s in the result is the distance:</p>'+
  ch3b_disp(ch3b_pr('10101 ⊕ 11110 = 01011','w2')+'<br>'+ch3b_pr('d(10101, 11110) = 3','w2'))+
  '<p>What does this 3 mean? If 10101 was sent and 11110 arrived, then exactly 3 bits are wrong. <b>The distance between what was sent and what arrived is the number of wrong bits.</b></p>',
 b:'<div id="ch3b-dist"></div>',after:'ch3b_dist',
 key:'XOR the two words and count the 1s: that is the Hamming distance.'},

{id:'dmin',s:2,t:'Distance',h:'The two closest codewords decide',
 idea:'<p>Now we can say how many wrong bits a code is sure to catch. Call that number '+ch3b_y('s','rad')+'.</p>'+
  '<p>A codeword '+ch3b_lk('x','x')+' is sent and up to '+ch3b_y('s','rad')+' bits go wrong. Each one is a step away from x, so the word that arrives lies inside '+ch3b_lk('the circle','rad')+' around x.</p>'+
  '<p>The error is missed only if another codeword lies in there too. So even the nearest one, '+ch3b_lk('y','y')+', must be at least one step further than '+ch3b_y('s')+'. This must hold for every pair, so the closest pair decides. Its distance is the '+ch3b_tm('minimum Hamming distance','d_min')+', '+ch3b_dm+':</p>'+
  ch3b_disp(ch3b_pr('d<sub>min</sub> = s + 1','gap'))+
  '<p>Our 3-bit code, with the codewords 000, 011, 101 and 110, has '+ch3b_pr('d<sub>min</sub> = 2')+', so '+ch3b_pr('s = 1')+': it is sure to catch one wrong bit, as the cube showed. To be sure of 3, you need '+ch3b_pr('d<sub>min</sub> = 4')+'.</p>'+
  '<p><b>With more wrong bits than '+ch3b_y('s')+', some errors are still caught, but nobody can promise it.</b></p>'+
  '<p>Questions also ask it backwards. If a code detects every 1-bit and 2-bit error but not every 3-bit error, then the number of errors it is sure to catch is 2, and its minimum distance is exactly 3.</p>',
 b:'<div id="ch3b-dmin"></div>',after:'ch3b_dmin',
 key:'Guaranteed detection of s errors needs a minimum distance of s + 1.'},

{id:'linear',s:2,t:'Distance',h:'A shortcut to the minimum distance',
 idea:'<p>'+ch3b_dm+' tells us what a code can catch. But to find it we must compare every pair of codewords. With 256 codewords, each one meets 255 others, and that way every pair is counted twice: 256 × 255 / 2 = 32,640 pairs. We want a shorter way.</p>'+
  '<p>The 3-bit code has a property that helps. The XOR of any '+ch3b_lk('two codewords','row:011 row:101')+' is a codeword again:</p>'+
  ch3b_disp(ch3b_pr('011 ⊕ 101 = 110','row:110'))+
  '<p>A code where this holds for every pair is a '+ch3b_tm('linear block code')+'. Almost every block code in use is one.</p>'+
  '<p>Remember how we found a distance: XOR the two words and count the 1s. In a linear code the result is itself a codeword. So every distance is just the '+ch3b_lk('number of 1s','ones')+' in some codeword, and no pairs have to be compared.</p>'+
  '<p><b>So '+ch3b_dm+' is the fewest 1s in any codeword except 000.</b> Here every one of them has two 1s, so it is 2.</p>',
 b:'<div id="ch3b-lin"></div>',after:'ch3b_lin',
 key:'Linear code: the minimum distance is the fewest 1s in any codeword except the all-zero one.'},

{id:'code-numbers',s:2,t:'Distance',h:'Reading the numbers of a code',
 idea:'<p>Questions about codes are short and use many letters. Here are the usual ones, answered one at a time.</p>'+
  '<p><b>A dataword has 20 bits and its codeword has 25.</b> The dataword is '+ch3b_y('k')+', so '+ch3b_pr('k = 20')+'. The codeword is '+ch3b_y('n','','codeword length')+', so '+ch3b_pr('n = 25')+'. The redundant bits are what was added: '+ch3b_pr('r = 25 − 20 = 5')+'.</p>'+
  '<p><b>Datawords of 8 bits get 2 redundant bits. How many codewords are valid, and how many patterns are invalid?</b> Every dataword has one codeword, so there are '+ch3b_pr('2⁸ = 256')+' valid ones. The codeword has 8 + 2 = 10 bits, and 10 bits can form '+ch3b_pr('2¹⁰ = 1024')+' patterns. The others are never sent: '+ch3b_pr('1024 − 256 = 768')+' are invalid.</p>'+
  '<p><b>A code must detect 2 wrong bits for sure.</b> Use '+ch3b_pr('d<sub>min</sub> = s + 1')+' with '+ch3b_pr('s = 2')+': the distance must be 3.</p>'+
  '<p>With these numbers you can judge any code. Next come the codes that networks really use.</p>',
 b:ch3b_tab(['The two words','Where they differ','Distance'],[['10000 and 00000','1st bit','<b>1</b>'],['10101 and 10000','3rd and 5th bit','<b>2</b>'],['00000 and 11111','every bit','<b>5</b>'],['00000 and 00000','nowhere','<b>0</b>']]),
 key:'Redundant bits = codeword length − dataword length. Invalid patterns = all patterns of the codeword length − the valid codewords.'},

{id:'check-dmin',s:2,t:'Check · Distance',h:'What does this code guarantee?',
 q:'<p>A code has the codewords 00000, 01011, 10101 and 11110. It is used only to detect errors. How many wrong bits is it sure to detect?</p>',
 o:['Up to 3, because the smallest distance is 3','Up to 4, because the largest distance is 4','Up to 2, because the smallest distance is 3','Only 1, because 3 = 2 × 1 + 1'],a:2,
 why:'The code is linear, and its nonzero codewords have 3, 3 and 4 ones, so the minimum distance is 3. Three wrong bits can turn one codeword into another; two cannot. So s = 3 − 1 = 2.',
 miss:{0:{why:'That forgets the minus 1. At distance 3, three wrong bits can land exactly on another codeword.',tag:'dmin-off-by-one'},1:{why:'That takes the farthest pair. The guarantee breaks at the closest pair.',tag:'dmin-largest'},3:{why:'That is the rule for correcting errors, which needs twice the room. For detecting, subtract 1 from the minimum distance.',tag:'detect-vs-correct'}},
 hint:'Find the smallest distance, then ask how many flips can never reach another codeword.',src:ch3b_S},

/* ===================== 3 Parity ===================== */
{id:'parity-bit',s:3,t:'Parity',h:'One extra bit that makes the number of 1s even',
 idea:'<p>Now the methods. For each one, ask how the sender computes the extra bits, and which errors slip through.</p>'+
  '<p>The cheapest adds one bit. The sender counts the 1s in the dataword and adds a '+ch3b_tm('parity bit','parity bit','tx:5')+' that makes their number even. This is even parity; odd parity makes it odd. '+ch3b_b('1011','tx')+' has three 1s, so one more is needed. The parity bit is 1 and the codeword is '+ch3b_b('10111','tx')+'.</p>'+
  '<p>So the receiver knows that the number of 1s must be even, and counts. '+ch3b_lk('Its result','syn')+' is 0 if the count is even and 1 if it is odd. The result of a receiver\'s check is called the '+ch3b_tm('syndrome','syndrome','syn')+'; the other methods have one too.</p>'+
  '<p><b>Syndrome 0: the count is as it should be, so accept, and take the first four bits as the data. Syndrome 1: something changed, so discard the word.</b></p>',
 b:'<div id="ch3b-par"></div>',after:'ch3b_par',
 key:'Even parity: the extra bit makes the count of 1s even. Syndrome 0 accepts, syndrome 1 discards.'},

{id:'parity-four',s:3,t:'Parity',h:'Which parity bit does each word get?',
 idea:'<p>You know the rule, so use it once before we test its limits. Four words of 7 bits are waiting to be sent with even parity. For each one, count the 1s and ask: is the number already even?</p>'+
  '<p>'+ch3b_b('1001011')+' has four 1s. Four is even, so nothing is needed: the parity bit is 0.</p>'+
  '<p>'+ch3b_b('1000000')+' has one 1. One is odd, so one more 1 is needed: the parity bit is 1.</p>'+
  '<p>Do not be misled by how many 1s or 0s there are. '+ch3b_b('1110111')+' is full of 1s, but six is even, so its parity bit is 0.</p>'+
  '<p><b>Check yourself at the end: count the 1s of the whole codeword, parity bit included. The number must be even.</b></p>',
 b:ch3b_tab(['Word','Number of 1s','Parity bit','Sent'],[['1001011','4, even','0','1001011 <b>0</b>'],['0001100','2, even','0','0001100 <b>0</b>'],['1000000','1, odd','1','1000000 <b>1</b>'],['1110111','6, even','0','1110111 <b>0</b>']]),
 key:'Even number of 1s: parity bit 0. Odd number: parity bit 1.'},

{id:'parity-misses',s:3,t:'Parity',h:'Two wrong bits hide each other',
 idea:'<p>What slips through? Damage the codeword '+ch3b_b('10111','case:1')+' in different ways, and watch whether the number of 1s stays even.</p>'+
  '<p>'+ch3b_lk('One wrong data bit','case:2')+' makes it odd, so the receiver discards the word. The same happens if '+ch3b_lk('only the parity bit','case:3')+' is wrong. The data is fine then, but the receiver sees only an odd count, not which bit caused it.</p>'+
  '<p>Now flip '+ch3b_lk('two bits','case:4')+'. The first makes the count odd, the second makes it even again. The syndrome is 0, so the receiver accepts '+ch3b_b('0011')+', although '+ch3b_b('1011')+' was sent. '+ch3b_lk('A third flip','case:5')+' makes it odd once more.</p>'+
  '<p><b>So parity catches every odd number of wrong bits and misses every even number.</b> Its '+ch3b_dm+' is 2, so only one is guaranteed. That is a serious weakness, because noise usually comes in bursts.</p>',
 b:'<div id="ch3b-five"></div>',after:'ch3b_five',
 key:'An odd number of wrong bits is always caught; an even number never is.'},

{id:'parity-2d',s:3,t:'Parity',h:'Parity along the rows and down the columns',
 idea:'<p>Parity missed two wrong bits because both were counted in the same group, and they cancelled. So count every bit in two different groups. If two errors cancel in one group, the other group may still show them.</p>'+
  '<p>To get two groups, write the data in rows, here four rows of seven bits. Put a parity bit '+ch3b_lk('at the end of every row','rowpar')+'. Then put one '+ch3b_lk('under every column','colpar')+', also under the column of row parities. This is '+ch3b_tm('two-dimensional parity')+'.</p>'+
  '<p>'+ch3b_lk('Row 1','r:1')+' has five 1s, so its parity bit is 1 to make six. '+ch3b_lk('Column 1','c:1')+' has two 1s, which is already even, so its parity bit is 0.</p>'+
  '<p><b>Now every row and every column has an even number of 1s.</b> This is what the receiver will check.</p>'+
  '<p>The better protection has a price: '+ch3b_pr('4 + 7 + 1 = 12')+' parity bits for 28 data bits. The block is sent row by row.</p>',
 b:'<div id="ch3b-2d"></div>',after:'ch3b_2d',
 key:'One parity bit per row, one per column, one in the corner: every row and column becomes even.'},

{id:'parity-2d-misses',s:3,t:'Parity',h:'The odd row and the odd column cross at the wrong bit',
 idea:'<p>Every row and column was made even. So the receiver counts them again and looks for an odd one. In the figure '+ch3b_lk('row 2','r:2 fr:2')+' is odd, so the wrong bit is in that row. '+ch3b_lk('Column 3','c:3 fc:3')+' is odd, so it is in that column. <b>Only one bit is in both. So the receiver knows which bit is wrong, and can even repair it.</b></p>'+
  '<p>Two or three wrong bits always leave at least one row or column odd. The error is noticed, but usually the bits can no longer be found.</p>'+
  '<p>Can anything slip through? Yes, if the errors cancel in both directions. Choose the rectangle: each row and each column it touches has two wrong bits, so every count is even again. <b>Four wrong bits at the corners of a rectangle pass unnoticed.</b></p>'+
  '<p>Press any bit to flip it and see which checks fail.</p>'+
  '<p>That is as far as counting 1s can take us. Bursts still slip through, and bursts are the usual damage.</p>',
 b:'<div id="ch3b-2dx"></div>',after:'ch3b_2dx',
 key:'One wrong bit is located where the odd row meets the odd column; four at the corners of a rectangle are missed.'},

{id:'check-2d',s:3,t:'Check · Two-dimensional parity',h:'Rows fail, columns pass',
 q:'<p>A receiver checks a block with two-dimensional even parity. Rows 1 and 3 have an odd number of 1s. Every column has an even number. What can it conclude?</p>',
 o:['There is no error in the data, because every column passes','Exactly one bit is wrong, so it can find it and repair it','At least two bits are wrong, but it cannot tell in which column','Only the two row parity bits are wrong, so the data can be used'],a:2,
 why:'Each odd row holds a wrong bit. Two wrong bits in the same column leave that column even. No odd column means no crossing point, so the error is detected but not located.',
 miss:{0:{why:'One failed check is enough to prove an error. Passing columns do not cancel the two failing rows.',tag:'one-fail-enough'},1:{why:'A single wrong bit makes exactly one row and one column odd. Here two rows and no column fail.',tag:'2d-single-pattern'},3:{why:'That is one possible case, but two wrong data bits in one column look exactly the same. The receiver cannot rule them out.',tag:'2d-assume-parity'}},
 hint:'What does one wrong bit do to its column? What do two in the same column do?',src:ch3b_S},

/* ===================== 4 CRC ===================== */
{id:'why-division',s:4,t:'CRC',h:'Three extra bits, and a recipe both sides know',
 idea:'<p>Parity failed because it only counts 1s. We want a check that also depends on where each bit stands. That is the '+ch3b_tm('CRC')+'.</p>'+
  '<p>You want to send '+ch3b_b('1001')+'. The CRC adds '+ch3b_lk('three check bits','red')+' behind it, so '+ch3b_b('1001110','tx')+' goes out. Where does 110 come from? From a recipe that both sides know. It uses one fixed pattern, the '+ch3b_tm('divisor')+', here '+ch3b_b('1011')+'. The sender chooses the check bits so that the recipe, run on the whole word, ends in 000.</p>'+
  '<p>So the receiver runs the same recipe on what arrives. If it ends in '+ch3b_lk('000','ok')+', nothing looks changed, and it keeps the data. If it ends in '+ch3b_lk('anything else','bad')+', a bit changed on the way, and it throws the word away.</p>'+
  '<p><b>That is all a CRC does.</b> How the recipe works comes next.</p>',
 b:'<div id="ch3b-job"></div>',after:'ch3b_job',
 key:'The sender adds check bits so that the receiver\'s recipe ends in 000. Anything else means an error.'},

{id:'xor-cancel',s:4,t:'CRC',h:'The only tool you need: XOR',
 idea:'<p>The recipe needs one tool. It must be able to remove 1s from a word, and '+ch3b_tm('XOR')+' can do that. You know it from the Hamming distance: put two patterns under each other and look at one column at a time. '+ch3b_lk('Same bits','same')+' give 0, '+ch3b_lk('different bits','diff')+' give 1.</p>'+
  '<p>Each column is worked out alone. Unlike in ordinary adding, nothing is carried to the next column.</p>'+
  '<p>Now see how it removes a 1. In '+ch3b_lk('the first column','col:1')+' a 1 stands over a 1. They are the same, so the result is 0: the 1 is gone. <b>To erase a 1, put another 1 under it.</b> The whole recipe is made of this one move.</p>'+
  '<p>It also means that a pattern erases itself, because every column holds two equal bits: '+ch3b_pr('110 ⊕ 110 = 000')+'. This will explain why the receiver ends in 000.</p>'+
  '<p>The textbook calls this modulo-2 arithmetic. Addition and subtraction are both XOR, with no carry and no borrow. The word that is divided is the dividend.</p>',
 b:'<div id="ch3b-xor"></div>',after:'ch3b_xor',
 key:'XOR: same gives 0, different gives 1. A 1 under a 1 erases it.'},

{id:'take-off',s:4,t:'CRC',h:'The recipe: erase the 1s from the left',
 idea:ch3b_beats([
  {t:'Make three empty places',show:'room',p:'Sender and receiver have agreed on a divisor, 1011, and the sender now computes the three check bits. The data is '+ch3b_b('1001')+'. Write three zeros behind it: '+ch3b_b('1001000','w')+'. They are empty places that the check bits will fill. Why three? '+ch3b_b('1011')+' has four bits. You will stop when fewer than four places are left, so at most three bits remain, and they need three places. It is always one fewer than the bits of the divisor.'},
  {t:'Put 1011 under the first 1',build:'p1 p1n',show:'p1',p:'Find the first 1 from the left. Write '+ch3b_b('1011','p1')+' so that it starts exactly under that 1.'},
  {t:'XOR the columns',build:'r1 r1n',show:'r1',p:'Four columns have two bits: 1 and 1 give 0, 0 and 0 give 0, 0 and 1 give 1, 1 and 1 give 0. The last three have nothing under them, so copy them down. <b>The first 1 is erased.</b>'},
  {t:'Do the same again',build:'p2 r2 p2n r2n',show:'p2 r2',p:'The first 1 is now in the third place. Write '+ch3b_b('1011','p2')+' under it and XOR again. That 1 is erased too.'},
  {t:'Stop when 1011 no longer fits',show:'ans',p:'The next 1 has only three places left, and 1011 needs four. So stop. The last three places hold '+ch3b_b('110','ans')+'. <b>These are the check bits.</b></p><p>On paper this recipe is called a division. 1011 is the divisor, and what is left at the end is the '+ch3b_tm('remainder')+'.'}]),
 b:'<div id="ch3b-off"></div>',after:'ch3b_off',
 key:'Add the zeros. Put the divisor under the first 1, XOR, repeat. When it no longer fits, the last places are the remainder.'},

{id:'step-xor',"s":4,"t":"Check · One round","h":"Erase the first 1","q":"<p>The word is 1101000 and the divisor is 1011. Put 1011 under the first 1 and XOR.</p>","kind":"np-grid","a":{"rows":[[{"head":"The first four bits become"},{"a":"0110","norm":"bin","slips":{"1111":{"why":"Equal bits give 0.","tag":"xor-as-or"},"0010":{"why":"XOR works column by column. In the second column 1 and 0 differ, so 1 is left.","tag":"xor-as-minus"}}}],[{"head":"Now 1011 goes under place number (from the left)"},{"a":"2","norm":"num","slips":{"3":{"why":"Place 2 is already a 1.","tag":"skipped-one"},"5":{"why":"It goes under the first 1 that is left, not behind the last four places.","tag":"copy-under-next-bit"}}}]]},"why":"1101 XOR 1011 = 0110. The first 1 is erased, and the first 1 is now in place 2.","hint":"Compare column by column: equal gives 0, different gives 1.","src":"Generated"},

{id:'crc-why',s:4,t:'CRC',h:'Why the receiver ends in 000',
 idea:'<p>The recipe left 110. The sender writes it into the empty places and sends '+ch3b_b('1001110','rw')+'. Why does the receiver now end in 000?</p>'+
  '<p>It runs the same recipe. Compare the two sides. '+ch3b_lk('The first four places','same')+' are the same, so 1011 goes under the same places, and the same 1s are erased.</p>'+
  '<p>Only '+ch3b_lk('the last three places','sr rr')+' differ. At the sender they went from 000 to '+ch3b_lk('110','sa')+'. So the XORs of the recipe put 110 there. At the receiver they do the same, but 110 is already there:</p>'+
  ch3b_disp(ch3b_pr('110 ⊕ 110 = 000'))+
  '<p>A pattern erases itself, so '+ch3b_lk('000','ra')+' is left. <b>That is why the remainder is sent: it cancels exactly what the recipe leaves behind.</b></p>'+
  '<p>One word for later: each 1011 you write under a word is <b>a copy of the divisor</b>. A few copies erase the codeword completely. If a bit has changed, they usually no longer do.</p>',
 b:'<div id="ch3b-why"></div>',after:'ch3b_why',
 key:'The remainder goes into the empty places. There it erases itself, and the receiver gets 000.'},

{id:'step-pad',"s":4,"t":"Check · Make room","h":"How much room does the remainder need?","q":"<p>The dataword is 11010110 and the divisor is 10011.</p>","kind":"np-grid","a":{"rows":[[{"head":"Zeros to append"},{"a":"4","norm":"num","slips":{"5":{"why":"That is the length of the divisor. The remainder is one bit shorter.","tag":"pad-divisor-length"},"8":{"why":"That is the length of the data.","tag":"pad-data-length"}}}],[{"head":"Bits in the codeword"},{"a":"12","norm":"num","slips":{"8":{"why":"The remainder is sent too.","tag":"no-redundancy"},"13":{"why":"Data plus remainder: 8 + 4.","tag":"pad-divisor-length"}}}]]},"why":"A divisor of 5 bits leaves at most 4, so 4 zeros are appended. The codeword has 8 + 4 = 12 bits.","hint":"How long can the leftover be when the divisor has 5 bits?","src":"Generated"},

{id:'crc-sender',s:4,t:'CRC',h:'The same recipe, as you write it on paper',
 idea:ch3b_beats([
  {t:'Set it up',show:'zeros div',p:'The number of check bits, r, is always one less than the length of the divisor. Same numbers as before: data '+ch3b_b('1001','data')+', divisor '+ch3b_b('1011','div')+', and '+ch3b_pr('r = 4 − 1 = 3')+' zeros. The steps are the same too. But on paper you look at only four bits at a time and move along one place at a time, where the recipe jumped straight to the next 1.'},
  {t:'The first four bits',build:'st:1 q:1',show:'use:1 q:1',p:'Take '+ch3b_b('1001')+'. It starts with 1, so write the divisor '+ch3b_b('1011')+' under it, and a 1 on top, in the row called the quotient. XOR gives '+ch3b_b('0010')+'.'},
  {t:'Move one place to the right',show:'win:2',p:'The first bit of '+ch3b_b('0010')+' is 0: it is done, so cross it out. '+ch3b_b('010')+' is left. Now you have three bits and need four, so copy the next bit of the word down to the end. This is called <b>bringing down</b> a bit. It is a 0: '+ch3b_b('0100','win:2')+'.'},
  {t:'It starts with 0',build:'st:2 q:2',show:'use:2 win:3 q:2',p:ch3b_b('0100','win:2')+' starts with 0, so there is no 1 to erase. Write 0 on top and '+ch3b_lk('a row of zeros','use:2')+' underneath. XOR changes nothing. Move on as before: cross out the first bit, bring down the next. That gives '+ch3b_b('1000','win:3')+'.'},
  {t:'It starts with 1',build:'st:3 q:3',show:'use:3 win:4 q:3',p:'Write 1 on top and '+ch3b_b('1011','use:3')+' under '+ch3b_b('1000')+'. XOR gives '+ch3b_b('0011')+'. Cross out the first bit and bring down the last one: '+ch3b_b('0110','win:4')+'.'},
  {t:'The last round',build:'st:4 q:4',show:'use:4 rem q:4',p:ch3b_b('0110','win:4')+' starts with 0: write 0 on top and a row of zeros underneath. Cross out the first bit. Nothing is left to bring down, so stop. The three bits left, '+ch3b_b('110','rem')+', are the '+ch3b_tm('remainder','remainder','rem')+'.'},
  {t:'Build the codeword',show:'data rem',p:'It is the same 110 as before. Put it where the zeros were. The quotient is not used.</p>'+ch3b_disp(ch3b_pr('codeword = 1001 110'))+'<p><b>The dataword followed by the remainder is sent: '+ch3b_b('1001110')+'.</b> Practice has this division with new numbers, at both ends.'}]),
 b:'<div id="ch3b-tx"></div>',after:'ch3b_tx',
 key:'Append r zeros, divide with XOR, then replace the zeros by the remainder.'},

{id:'step-remainder',"s":4,"t":"Check · The sender","h":"Divide on your own","q":"<p>The dataword is 1011 and the divisor is 1101. Nothing is given away this time.</p>","kind":"np-grid","a":{"rows":[[{"head":"Remainder, 3 bits"},{"a":"100","norm":"bin"}],[{"head":"Codeword that is sent"},{"a":"1011100","norm":"bin","slips":{"1011000":{"why":"The remainder takes the place of the zeros.","tag":"crc-keeps-zeros"}}}]]},"why":"Divide 1011000 by 1101. The remainder is 100, and it replaces the three zeros: 1011100.","hint":"Write three zeros behind the data. Then put 1101 under the first 1, XOR, and repeat.","src":"Generated"},

{id:'crc-receiver',s:4,t:'CRC',h:'CRC at the receiver: divide and look at what is left',
 idea:'<p>The sender built the codeword so that the division ends in 000. So to find out whether a bit changed, the receiver divides '+ch3b_lk('the whole word that arrived','data')+' by the same divisor. It adds no zeros, because the check bits already fill those places.</p>'+
  '<p>What is left is the '+ch3b_tm('syndrome','syndrome','rem')+', the result of the receiver\'s check, as with parity. All zeros: accept the word and take the first four bits as the data. Anything else: discard it.</p>'+
  '<p>In the figure '+ch3b_b('1001110')+' was sent, but '+ch3b_lk('the 4th bit','hit')+' arrived as 0. The division leaves '+ch3b_b('011','rem')+', so the word is thrown away. Press that bit to repair it, and the syndrome becomes '+ch3b_b('000')+'.</p>'+
  '<p><b>011 says that something is wrong, not which bit.</b> So the frame has to be sent again.</p>',
 b:'<div id="ch3b-rx"></div>',after:'ch3b_rx',
 key:'The receiver divides the whole received word, with no zeros added. All-zero syndrome: accept.'},

{id:'crc-long',s:4,t:'CRC',h:'A longer CRC, the size an exam gives you',
 idea:ch3b_beats([
  {t:'Set it up',show:'zeros div',p:'In an exam, "sender" or "find the codeword" means that you append zeros first. "Received" means that you divide the word as it is. The data is '+ch3b_b('101001111')+' and the divisor is '+ch3b_b('10111','div')+'. The numbers are longer than before, but nothing new happens. The divisor has 5 bits, so append 5 − 1 = 4 zeros and divide '+ch3b_b('1010011110000')+'.</p><p>You always look at 5 bits, as many as the divisor has, and every round does the same three things. If the 5 bits start with 1, XOR them with the divisor; if they start with 0, there is no 1 to erase, so you XOR with zeros, which changes nothing. Then the first bit is 0, so cross it out. Then bring down the next bit of the dividend, so that you have 5 bits again.'},
  {t:'Round 1',build:'st:1 q:1',show:'use:1 q:1',p:'The first five bits are '+ch3b_b('10100')+'. They start with 1, so write the divisor underneath and XOR: '+ch3b_pr('10100 ⊕ 10111 = 00011')+'. Cross out the first bit and bring down the next one, a 1: '+ch3b_b('00111')+'.'},
  {t:'Rounds 2 and 3 are free',build:'st:2 st:3 q:2 q:3',show:'use:2 use:3',p:ch3b_b('00111')+' starts with 0. There is nothing to erase, so write zeros, cross out the first 0 and bring down the next bit, a 1: '+ch3b_b('01111')+'. That starts with 0 as well. Do the same again, and the next bit, another 1, gives '+ch3b_b('11111')+'.'},
  {t:'Rounds 4 and 5',build:'st:4 st:5 q:4 q:5',show:'use:4 use:5',p:ch3b_b('11111')+' starts with 1, so this round erases something: '+ch3b_pr('11111 ⊕ 10111 = 01000')+'. Cross out the 0 in front and bring down the next bit, a 1: '+ch3b_b('10001')+'. That starts with 1 too: '+ch3b_pr('10001 ⊕ 10111 = 00110')+'. Cross out the 0 and bring down a 0: '+ch3b_b('01100')+'. From here on the bits you bring down are the 4 zeros you appended.'},
  {t:'Rounds 6 to 9',build:'st:6 st:7 st:8 st:9 q:6 q:7 q:8 q:9',show:'use:7 use:8 use:9',p:'Round 6 works on '+ch3b_b('01100')+', which starts with 0: cross out the 0 and bring down a 0, giving '+ch3b_b('11000')+'. Rounds 7, 8 and 9 all start with 1, so each one XORs. Round 7: '+ch3b_pr('11000 ⊕ 10111 = 01111')+', and with the next 0 brought down that is '+ch3b_b('11110')+'. Round 8: '+ch3b_pr('11110 ⊕ 10111 = 01001')+', and the last 0 makes it '+ch3b_b('10010')+'. Round 9: '+ch3b_pr('10010 ⊕ 10111 = 00101')+'. All 13 bits of the dividend are used now, so no bit is left to bring down and the division stops.'},
  {t:'Write the codeword',show:'rem',p:'Cross out the first bit of '+ch3b_b('00101')+'. The four bits left are the remainder, '+ch3b_b('0101','rem')+'. Keep the 0 in front: these 4 bits take the place of the 4 appended zeros, one for one, so the remainder must have exactly 4 bits.</p>'+ch3b_disp(ch3b_pr('101001111 0101'))+'<p>If you have time in an exam, divide this codeword by 10111. The result must be 0000. If it is not, one XOR went wrong.'}]),
 b:'<div id="ch3b-tx2"></div>',after:'ch3b_tx2',
 key:'Divisor of 5 bits: 4 zeros, 5 bits at a time, a remainder of 4 bits. Keep the zeros in front of the remainder.'},

{id:'step-verdict',"s":4,"t":"Check · The receiver","h":"Does the receiver notice?","q":"<p>The divisor is 1101 and 1011100 was sent. Two damaged copies arrive. Divide each, then decide.</p>","kind":"np-grid","a":{"head":["Arrives","Remainder","The receiver"],"rows":[[{"head":"1011000"},{"a":"100","norm":"bin"},{"a":"discards it","norm":"text","sel":["accepts it","discards it"]}],[{"head":"1000110"},{"a":"000","norm":"bin"},{"a":"accepts it","norm":"text","sel":["accepts it","discards it"],"slips":{"discards it":{"why":"It is damaged, but the receiver sees only the remainder, and that is 000.","tag":"assumes-all-caught"}}}]]},"why":"The first leaves 100 and is discarded. In the second the flipped bits are 0011010, a copy of the divisor, so the remainder is 000 and the damage is not seen.","hint":"The receiver knows only the word and the divisor. What does it look at?","src":"Generated"},

{id:'cyclic-table',s:4,t:'CRC',h:'Why the code is called cyclic',
 idea:'<p>The C in CRC stands for cyclic. The table on the right shows why. It holds all 16 codewords for the divisor '+ch3b_b('1011')+'.</p>'+
  '<p>Take '+ch3b_b('1011000','cw:1011000')+' and rotate it one place to the left: '+ch3b_lk('the first bit moves to the end','mv')+'.</p>'+
  ch3b_disp(ch3b_pr('1011000 becomes 0110001'))+
  '<p>Look for '+ch3b_b('0110001','cw:0110001')+' in the table. It is there too. Rotate as often as you like, you always get another codeword. <b>A linear code with this property is a '+ch3b_tm('cyclic code')+'.</b></p>'+
  '<p>The table also shows what this code can catch. It is linear, so '+ch3b_dm+' is the fewest 1s in any row except the zero row: 3. From '+ch3b_pr('d<sub>min</sub> = s + 1')+' we get '+ch3b_pr('s = 2')+'. So any two wrong bits are sure to be caught, which parity could not do.</p>',
 b:'<div id="ch3b-cyc"></div>',after:'ch3b_cyc',
 key:'Cyclic: rotate any codeword and you get another codeword.'},

{id:'poly',s:4,t:'CRC',h:'Writing a long bit pattern as powers of x',
 idea:'<p>Books almost never write a divisor as bits. Real ones have up to 33 bits, mostly zeros, and are easy to copy wrongly. So people write down only where the 1s are.</p>'+
  '<p>Number the bits from the right, '+ch3b_lk('starting at 0','pos')+'. For every 1, write '+ch3b_y('x','term')+' with its place as the power. For a 0, write nothing.</p>'+
  ch3b_disp(ch3b_pr('1000011 = x⁶ + x + 1','term'))+
  '<p>So there are 1s at places 6, 1 and 0. ('+ch3b_y('x')+' is short for x¹, and 1 is x⁰.) <b>The x only marks a place. You never put a number in for it.</b></p>'+
  '<p>Our divisor '+ch3b_b('1011')+' becomes '+ch3b_pr('x³ + x + 1')+'. In this form it is called the '+ch3b_tm('generator polynomial','g(x)')+', '+ch3b_y('g(x)')+'. Its highest power, 3, is the '+ch3b_tm('degree')+', and it tells you how many check bits are added: '+ch3b_pr('r = 3')+'.</p>'+
  '<p>Adding is still XOR, so a term that appears twice disappears.</p>',
 b:'<div id="ch3b-poly"></div>',after:'ch3b_poly',
 key:'Each 1 becomes x to its position, counted from 0 on the right. Two equal terms cancel.'},

{id:'step-poly',"s":4,"t":"Check · Bits and powers","h":"Translate both ways","q":"<p>Read bits as powers of x, and powers as bits.</p>","kind":"np-grid","a":{"chain":false,"rows":[[{"head":"Powers of x in 100101 (like 4, 1, 0)"},{"a":"5, 2, 0","norm":"set","slips":{"6, 3, 1":{"why":"The last bit is x⁰, so count from 0.","tag":"power-from-one"},"0, 3, 5":{"why":"Count the powers from the right end.","tag":"power-from-left"}}}],[{"head":"Bits of x⁶ + x³ + x"},{"a":"1001010","norm":"bin","slips":{"100101":{"why":"x⁶ needs 7 bits, and x⁰ is 0 here.","tag":"lost-last-zero"},"1001001":{"why":"The last term is x, which is x¹, not 1.","tag":"x-as-one"}}}]]},"why":"100101 has 1s at places 5, 2 and 0. x⁶ + x³ + x has 1s at places 6, 3 and 1, and a 0 at place 0: 1001010.","hint":"The bit at the right end stands for x⁰ = 1.","src":"Generated"},

{id:'poly-division',s:4,t:'CRC',h:'The same division, in powers of x',
 idea:ch3b_beats([
  {t:'Write both as polynomials',press:'Powers of x',show:'dividend div',p:'Exam questions often give the divisor in powers of x. You could turn everything back into bits, but the same recipe also works directly on the powers, and it is shorter. The dataword '+ch3b_b('1001')+' is '+ch3b_pr('x³ + 1')+'. Three zeros at the end move every 1 three places up, so the dividend is '+ch3b_pr('x⁶ + x³','dividend')+'. The divisor is '+ch3b_pr('x³ + x + 1','div')+'.'},
  {t:'Remove the highest term',press:'Powers of x',show:'use:1',p:'In bits, we erased the first 1. Here that is the highest power, '+ch3b_y('x⁶')+'. To erase it, the divisor must also have an '+ch3b_y('x⁶')+'. What turns '+ch3b_y('x³')+' into '+ch3b_y('x⁶')+'? Multiply by '+ch3b_y('x³')+'. That adds 3 to every power, which is the same as moving the divisor three places to the left. The whole divisor times '+ch3b_y('x³')+' is '+ch3b_pr('x⁶ + x⁴ + x³','use:1')+'. XOR it with the dividend: '+ch3b_y('x⁶')+' and '+ch3b_y('x³')+' appear twice and disappear. '+ch3b_y('x⁴')+' is left.'},
  {t:'Do it again',press:'Powers of x',show:'use:2 rem',p:'Multiply the divisor by '+ch3b_y('x')+' to reach '+ch3b_y('x⁴')+': '+ch3b_pr('x⁴ + x² + x','use:2')+'. After the XOR, '+ch3b_pr('x² + x','rem')+' is left.'},
  {t:'Stop below the divisor',press:'Powers of x',show:'rem',p:'The degree is now 2, less than the 3 of the divisor, so this is the remainder: '+ch3b_pr('x² + x = 110')+', as before. The codeword is '+ch3b_pr('x⁶ + x³ + x² + x')+'.'},
  {t:'Compare with the bits',press:'Bits',show:'use:1 use:3 zerorow',p:'Every column of the bit layout is one power of x. <b>The polynomial version has no rows of zeros, because you jump straight to the next term that is left.</b>'}]),
 b:'<div id="ch3b-pdiv"></div>',after:'ch3b_pdiv',
 key:'Multiply the divisor to match the highest term, XOR, repeat until the degree is below the divisor\'s.'},

{id:'check-remainder',"s":4,"t":"Check · CRC, the whole job","h":"From data to codeword, alone","q":"<p>The dataword is 110101 and the divisor is x³ + 1.</p>","kind":"np-grid","a":{"rows":[[{"head":"Divisor in bits"},{"a":"1001","norm":"bin","slips":{"11":{"why":"The missing powers are 0 bits: x³ + 0 + 0 + 1.","tag":"missing-powers"},"101":{"why":"x³ needs 4 bits.","tag":"missing-powers"}}}],[{"head":"Remainder, 3 bits"},{"a":"011","norm":"bin"}],[{"head":"Codeword"},{"a":"110101011","norm":"bin","slips":{"110101000":{"why":"The remainder takes the place of the zeros.","tag":"crc-keeps-zeros"}}}]]},"why":"x³ + 1 is 1001, so 3 zeros are appended. 110101000 divided by 1001 leaves 011, and 110101011 is sent.","hint":"Write the divisor with a 0 for every missing power.","src":"Generated"},

/* ===================== 5 What a CRC catches ===================== */
{id:'error-pattern',s:5,t:'What a CRC catches',h:'The only errors a CRC misses',
 idea:ch3b_beats([
  {t:'One bit breaks on the way',press:'One wrong bit',show:'cw rx',p:'The CRC is strong, but it does not catch everything. To find out what it misses, we look closely at one error. The sender sends '+ch3b_b('1101110110','cw')+'. On the way, noise changes the 5th bit from 1 to 0. So '+ch3b_b('1101010110','rx')+' arrives.'},
  {t:'Write down where it broke',press:'One wrong bit',show:'e',p:'Make a new word of the same length. Write 1 under every bit that changed, and 0 under every bit that did not. Only the 5th bit changed, so you get '+ch3b_b('0000100000','e')+'.</p><p>This word is the '+ch3b_tm('error pattern','e','e')+', called '+ch3b_y('e','e')+' for short. <b>It is a map of the damage.</b> Nobody sends it, and the receiver never sees it. We use it only to study which errors are found.'},
  {t:'Damage is an XOR',press:'One wrong bit',show:'cw e rx',p:'XOR with 1 flips a bit, XOR with 0 leaves it alone. So the damage can be written as one line:</p>'+ch3b_disp(ch3b_pr('received = codeword ⊕ e'))+'<p>Check it in the figure, column by column.'},
  {t:'What the receiver finds',press:'One wrong bit',show:'sc se syn',p:'The receiver divides what arrived by the divisor, here '+ch3b_b('10011')+'. What arrived is the codeword XORed with '+ch3b_y('e','e')+'. A division is nothing but XORs with copies of the divisor, and XOR works on each column alone, so you may divide the two parts one at a time and XOR what they leave. The codeword part leaves 0000, because the sender built it to do exactly that. So everything that is left comes from '+ch3b_y('e','e')+':</p>'+ch3b_disp(ch3b_pr('syndrome = remainder of e'))+'<p>Check it on this '+ch3b_y('e','e')+'. Its only 1 is in the 5th place. Put one copy of 10011 under it and XOR: 0000000110. The divisor no longer fits, so the last four bits are the remainder: '+ch3b_lk('e alone','se')+' leaves 0110. Dividing the whole '+ch3b_lk('received word','syn')+' takes longer but leaves the same 0110. It is not 0000, so the error is caught.'},
  {t:'When is an error missed?',press:'Pattern 10011',show:'e se syn',p:'Only when '+ch3b_y('e','e')+' itself leaves 0000. Then the receiver sees 0000 and thinks all is well.</p><p>Let bits 3, 6 and 7 change, counted from the left as before. Then '+ch3b_y('e','e')+' is 0010011000, and its part from place 3 to place 7 reads '+ch3b_b('10011','e')+'. By bad luck that is the divisor itself. One copy of the divisor under it erases every 1, so '+ch3b_lk('0000','syn')+' is left. <b>Three bits are wrong, and the word is accepted.</b>'},
  {t:'A small difference, and it is caught',press:'Pattern 10001',show:'e se syn',p:'Now let only bits 3 and 7 change. The pattern from place 3 to place 7 is '+ch3b_b('10001','e')+', one bit away from the divisor. Copies of the divisor can no longer erase it all: two of them fit, and they leave '+ch3b_lk('0011','syn')+'. That is not 0000, so the word is discarded.</p><p><b>A CRC misses an error exactly when the error pattern is divisible by the divisor.</b> Divisible means: the division ends in all zeros.'}]),
 b:'<div id="ch3b-ep"></div>',after:'ch3b_ep',
 key:'The syndrome depends only on the error pattern. It is zero when the divisor divides that pattern.'},

{id:'choose-divisor',s:5,t:'What a CRC catches',h:'Two quick tests for a divisor',
 idea:ch3b_beats([
  {t:'Who chooses the divisor?',show:'cp sum',p:'Somebody has to choose the divisor, once, for everybody. A good one lets few errors through. From the last slide you know which ones get through: error patterns that the divisor erases completely.</p><p>Such a pattern is made of copies of the divisor, shifted and XORed together. The figure makes one from two copies of '+ch3b_b('101101','cp')+'. What do all patterns made this way have in common?'},
  {t:'They have at least two 1s',show:'ends',p:'Look at '+ch3b_lk('the first 1 and the last 1','ends')+' of the result. Nothing stands above or below them, so nothing can erase them. Every missed pattern has at least these two 1s.</p><p>One wrong bit gives a pattern with a single 1. It can never be a missed pattern. <b>So every single wrong bit is caught.</b>'},
  {t:'The divisor must end in 1',show:'g:100 g:1',p:'This works only if the divisor has at least two bits and its last bit is 1. Take '+ch3b_lk('100','g:100')+': it is itself a pattern with a single 1, so one wrong bit could pass. '+ch3b_lk('1','g:1')+' alone is no better. Neither may be used.'},
  {t:'Now count the 1s',show:'cp sum',p:'Each copy has four 1s, so two copies have eight. In two columns a 1 meets a 1, and both disappear: 8 − 2 − 2 = 4 are left. <b>1s always disappear in pairs, so an even count stays even.</b></p><p>So with this divisor a missed pattern never has 3, 5 or 7 wrong bits. Every odd number of wrong bits is caught.'},
  {t:'The two tests',show:'g:10011 ones',p:'<b>Two bits or more, ending in 1: catches every single wrong bit. An even number of 1s: catches every odd number of wrong bits.</b></p><p>'+ch3b_lk('10011','g:10011')+' passes the first test. It has three 1s, so it fails the second. (Books write the second test as: divisible by '+ch3b_pr('x + 1')+'. It means the same.)'}])+
  '<p>You can test a divisor in polynomial form too. Count its terms: each term is a 1, and the term 1 at the end is the 1 on the right. An even number of terms means the divisor contains the factor x + 1, so it catches every odd number of wrong bits. x⁴ + x³ + x² + 1 has four terms and passes; x⁷ + x³ + 1 has three and does not.</p>',
 b:'<div id="ch3b-gen"></div>',after:'ch3b_gen',
 key:'Starts and ends with 1: every single-bit error. Even number of 1s: every odd number of wrong bits.'},

{id:'burst-rule',s:5,t:'What a CRC catches',h:'How long a burst can a CRC stop?',
 idea:ch3b_beats([
  {t:'The question',show:'z:1 z:2 z:3',p:'Noise usually hits several bits in a row: a burst. Its length '+ch3b_y('L')+' is counted from the first wrong bit to the last. How long may a burst be and still be caught for sure?</p><p>Take CRC-8, a standard code. Its divisor '+ch3b_b('100000111')+' has 9 bits, so it adds '+ch3b_pr('r = 8')+' redundant bits.'},
  {t:'Shorter than the divisor: always caught',show:'z:1',p:'To be missed, the error pattern must be made of copies of the divisor. But even one copy is 9 bits long, from its first 1 to its last. '+ch3b_lk('A burst of 8 bits or fewer','z:1')+' has no room for one. <b>It is always caught.</b>'},
  {t:'As long as the divisor',show:'z:2',p:ch3b_lk('A burst of 9 bits','z:2')+' is missed only if it is exactly the divisor.</p><p>How likely is that? The first and the last bit of a burst are wrong by definition, so they match already. The 7 bits between can each be wrong or right, like tossing a coin. All 7 must match: ½ × ½ × ... seven times, '+ch3b_pr('(½)⁷')+', less than 1 in 100.'},
  {t:'Longer than the divisor',show:'z:3',p:ch3b_lk('A longer burst','z:3')+' leaves some remainder of 8 bits. There are '+ch3b_pr('2⁸ = 256')+' possible ones, all about equally likely. Only 00000000 is accepted. That is 1 in 256, '+ch3b_pr('(½)⁸')+'.'},
  {t:'The rule for any CRC',show:'z:1 z:2 z:3',p:'Put '+ch3b_y('r')+' in place of 8. Up to '+ch3b_y('r')+' bits: always caught. Exactly '+ch3b_pr('r + 1')+' bits: missed with chance '+ch3b_pr('(½)<sup>r − 1</sup>')+'. Longer: '+ch3b_pr('(½)<sup>r</sup>')+'.</p><p><b>So every burst of length '+ch3b_y('r')+' or less is caught, and almost every longer one.</b>'}]),
 b:'<div id="ch3b-br"></div>',after:'ch3b_br',
 key:'Up to r bits: always caught. Exactly r + 1: missed with chance (½)ʳ⁻¹. Longer: (½)ʳ.'},

{id:'crc32',s:5,t:'What a CRC catches',h:'Reading the name CRC-32',
 idea:'<p>Both ends must use the same divisor, so divisors are fixed in standards and have names. The number in the name is the degree. So it is also the number of check bits, and '+ch3b_lk('the divisor is one bit longer','dv')+'.</p>'+
  '<p>'+ch3b_lk('CRC-32','std:32')+' protects the frames on local networks (LANs). What does it catch? Apply the two rules you just met. A divisor that has more than one bit and ends in 1 catches every single wrong bit, and the CRC-32 divisor does both, so one wrong bit is caught. A burst no longer than the number of check bits is always caught, and 16 is not more than 32, so a burst of 16 bits is caught. A burst of 33 bits is exactly one longer than 32, so it is missed with chance '+ch3b_pr('(½)³¹')+': about 466 in a million million. A burst of 55 bits is longer still, so the chance is '+ch3b_pr('(½)³²')+': about 233 in a million million.</p>'+
  '<p><b>So 4 extra bytes catch practically every error in a frame.</b> And it is fast, because simple hardware can divide while the bits pass.</p>'+
  '<p>That completes the CRC: how it is computed, why it works, and what it can miss.</p>',
 b:'<div id="ch3b-std"></div>',after:'ch3b_std',
 key:'CRC-32: degree 32, 32 redundant bits, a 33-bit divisor, every burst up to 32 bits caught.'},

{id:'check-divisor',s:5,t:'Check · Choosing a divisor',h:'What can slip past?',
 q:'<p>A link uses a CRC with the divisor 110101. Which of these errors can pass unnoticed?</p>',
 o:['A single wrong bit','Three wrong bits, far apart','A burst of length 5','A burst of length 6'],a:3,
 why:'The divisor has 6 bits, so r = 5. A burst of length 6 = r + 1 is missed when its pattern is the divisor itself, 110101.',
 miss:{0:{why:'The divisor starts and ends with 1, so it never divides a single 1 followed by zeros.',tag:'crc-single'},1:{why:'The divisor has four 1s, an even number, so x + 1 divides it and it catches every odd number of wrong bits.',tag:'crc-odd'},2:{why:'Here r = 5, and every burst of length r or less is caught. Count r as the divisor length minus 1.',tag:'crc-r-count'}},
 hint:'Count the bits to get r, then count the 1s.',src:ch3b_S},

/* ===================== 6 Checksum ===================== */
{id:'checksum-idea',s:6,t:'Checksum',h:'Higher up, add instead of dividing',
 idea:ch3b_beats([
  {t:'A check made by adding',show:'data',p:'The CRC guards a frame on one link, and hardware does the work. The network and transport layers check for errors too, but in software, where adding is easier than dividing. Their redundant bits are a '+ch3b_tm('checksum')+'.</p><p>Take '+ch3b_lk('five numbers of 4 bits each','data')+': 7, 11, 12, 0 and 6.'},
  {t:'Sender: add',show:'tx:1',p:'7 + 11 + 12 + 0 + 6 = '+ch3b_v('36','tx:1')+'. In binary, 36 = 32 + 4, so '+ch3b_b('100100','tx:1')+'. That is six bits. But the checksum must be a 4-bit number like the others.'},
  {t:'Sender: wrap',show:'tx:2',p:'So cut off the two extra bits on the left, '+ch3b_b('10')+', and add them to the four that remain: '+ch3b_pr('10 + 0100 = 0110','tx:2')+', which is 6. This is called '+ch3b_tm('wrapping','wrap')+'. Nothing is thrown away, and the result fits in four bits.'},
  {t:'Sender: flip',show:'tx:3',p:'Turn every 0 into 1 and every 1 into 0: '+ch3b_b('0110')+' becomes '+ch3b_b('1001','tx:3')+'. This is the '+ch3b_tm('complement','complement','tx:3')+'. It is '+ch3b_v('9','tx:3')+', and 9 is the checksum. The sender sends 7, 11, 12, 0, 6 and 9.'},
  {t:'Receiver: add all six',show:'rx:1 rx:2',p:'36 + 9 = '+ch3b_v('45','rx:1')+', in binary '+ch3b_b('101101','rx:1')+'. Wrap: '+ch3b_pr('10 + 1101 = 1111','rx:2')+'.</p><p>Why all 1s? The data gives 0110 and the checksum is its opposite, 1001. In every column one of them has the 1.'},
  {t:'Receiver: flip, and expect 0',show:'rx:3',p:'Flip '+ch3b_b('1111')+' and you get '+ch3b_b('0000','rx:3')+': accept. Anything else means an error.</p><p><b>Sender: add, wrap, flip. Receiver: the same over everything, and expect 0.</b>'}])+
  '<p>A checksum can be 0. If the data adds up to all 1s, for example 7 + 8 = 15, which is 1111, then its complement is 0000, and the sender sends 0 as the checksum. All-zero data gives the opposite: the checksum is all 1s.</p>',
 b:'<div id="ch3b-cs4"></div>',after:'ch3b_cs4',
 key:'Checksum = complement of the wrapped sum. At the receiver the complement must be 0.'},

{id:'checksum-hex',s:6,t:'Checksum',h:'A 16-bit checksum, worked in hexadecimal',
 idea:ch3b_beats([
  {t:'The right column',build:'rc:1 cy:2',show:'it:1 it:2 it:3 it:4',p:'The real Internet checksum works the same way, with words of 16 bits: four hexadecimal digits each. (A is 10, B 11, C 12, D 13, E 14, F 15.) Here they are '+ch3b_h('3456','it:1')+', '+ch3b_h('ABCC','it:2')+', '+ch3b_h('02BC','it:3')+' and '+ch3b_h('EEEE','it:4')+'. Start on the right: '+ch3b_pr('6 + C + C + E')+' is '+ch3b_pr('6 + 12 + 12 + 14 = 44')+'. On paper you carry when a column passes 9. In hexadecimal you carry when it passes 15, and each carry is worth 16. '+ch3b_pr('44 = 2 × 16 + 12')+', so write C, which is 12, and carry 2.'},
  {t:'The other columns',build:'rc:2 rc:3 rc:4 rc:5 cy:3 cy:4',show:'carries raw',p:'Second column, with the carry first: '+ch3b_pr('2 + 5 + 12 + 11 + 14 = 44')+', write C, carry 2. Third: '+ch3b_pr('2 + 4 + 11 + 2 + 14 = 33')+', write 1, carry 2. Fourth: '+ch3b_pr('2 + 3 + 10 + 0 + 14 = 29')+', write D, and 1 is left over. The sum is '+ch3b_h('1D1CC','raw')+'.'},
  {t:'Wrap the carry',build:'wrap sum',show:'over wrap sum',p:'The sum has five digits and the word only four. Add the extra 1 back at the right end: '+ch3b_pr('D1CC + 1 = D1CD','sum')+'.'},
  {t:'Complement',build:'out',show:'out',p:'Flip every bit. For a hexadecimal digit that is the same as 15 minus the digit: D is 13, and 15 − 13 = 2. So D gives 2, 1 gives E, C gives 3, D gives 2.</p>'+ch3b_disp(ch3b_pr('checksum = 0x2E32','out'))+'<p><b>The four words and '+ch3b_h('0x2E32','out')+' are sent.</b> The drill in Practice has new words.'}]),
 b:'<div id="ch3b-cs16"></div>',after:'ch3b_cs16',
 key:'Add column by column in base 16, add the overflow back, then take 15 minus each digit.'},

{id:'step-sum',"s":6,"t":"Check · The sum","h":"Add, wrap, flip","q":"<p>The three words 8F21, B6C3 and 4D10 are sent. Work in hexadecimal.</p>","kind":"np-grid","a":{"rows":[[{"head":"Plain sum, 5 digits"},{"a":"192F4","norm":"hex"}],[{"head":"After the carry is added back"},{"a":"92F5","norm":"hex","slips":{"92F4":{"why":"The carry is missing. Add the extra digit on the left to the rest.","tag":"checksum-forget-carry"}}}],[{"head":"Checksum"},{"a":"6D0A","norm":"hex","slips":{"92F5":{"why":"That is the sum. The checksum flips every bit.","tag":"checksum-no-complement"}}}]]},"why":"8F21 + B6C3 + 4D10 = 192F4. The extra digit goes back: 92F5. Flip every bit: 6D0A.","hint":"What happens to a digit that does not fit into 16 bits?","src":"Generated"},

{id:'checksum-receiver',s:6,t:'Checksum',h:'The receiver sees only the total',
 idea:'<p>The receiver adds the four words and the checksum, wraps, and complements. With no error the wrapped sum is '+ch3b_h('FFFF','sum')+' (every bit 1) and the complement is '+ch3b_h('0000','out')+': accept.</p>'+
  '<p>In the second case, item 2 arrives as '+ch3b_h('ABCE','it:2')+' instead of ABCC, which is 2 too large. Every other word is the same, so the total grows by 2 as well: FFFF + 2 = 10001. That has five digits, so the extra 1 is added back at the right: 0001 + 1 = 0002. The complement, 15 minus each digit, is '+ch3b_h('FFFD')+'. It is not zero, so the error is detected.</p>'+
  '<p>In the third case, item 3 is damaged as well and arrives 2 too small. The total gains 2 and loses 2, so it is FFFF again, the complement is '+ch3b_h('0000')+', and the wrong data is accepted.</p>'+
  '<p>The same happens when two words change places, since order does not matter in a sum. A CRC does not have this weakness, because its division depends on position.</p>'+
  '<p><b>A checksum misses every change that leaves the total the same.</b></p>'+
  '<p>Parity, CRC and checksum have one thing in common. They tell the receiver that something is wrong, but not what.</p>',
 b:'<div id="ch3b-csrx"></div>',after:'ch3b_csrx',
 key:'Complement 0000: accept. Errors that cancel in the sum, or swapped words, are not seen.'},

{id:'check-checksum',s:6,t:'Check · Checksum',h:'Which change is sure to be detected?',
 q:'<p>A message of 16-bit words is protected by a 16-bit checksum. Which change is the receiver sure to detect?</p>',
 o:['Two neighbouring words arrive in the opposite order','One word arrives 5 too large and another 5 too small','A single bit of one word arrives flipped','The word 0x0000 arrives as 0xFFFF'],a:2,
 why:'One flipped bit changes the sum by a power of two, and no wrap can hide that. The other three leave the checksum fitting as before.',
 miss:{0:{why:'The sum does not depend on the order of the words, so the checksum still fits.',tag:'checksum-order'},1:{why:'The two changes cancel: +5 and −5 leave the same total.',tag:'checksum-cancel'},3:{why:'Adding FFFF gives a carry that wraps around and brings the sum back to where it was. In this arithmetic FFFF counts as zero.',tag:'checksum-ffff'}},
 hint:'Ask of each change: does the wrapped total move?',src:ch3b_S},

/* ===================== 7 Hamming code ===================== */
{id:'fec',s:7,t:'Hamming code',h:'When asking again takes too long',
 idea:'<p>So far a damaged frame is thrown away and '+ch3b_lk('sent again','arq')+'. On a short cable that costs almost nothing.</p>'+
  '<p>Now think of a live video call over a satellite, and play the figure. A new copy needs a message back to the sender and another full trip. By the time it arrives, its picture should have been on the screen already.</p>'+
  '<p>It is better to '+ch3b_lk('repair the frame on arrival','fec')+'. Sending enough redundant bits for that is called '+ch3b_tm('forward error correction','FEC')+', or FEC.</p>'+
  '<p><b>FEC pays with extra bits in every frame to save the waiting.</b> It suits links with a long delay and bandwidth to spare, and live sound and video, where a late frame is useless.</p>',
 b:'<div id="ch3b-fec"></div>',after:'ch3b_fec',
 key:'FEC: the receiver repairs the frame itself, at the price of more redundant bits in every frame.'},

{id:'correct-distance',s:7,t:'Hamming code',h:'Repairing means choosing the nearest codeword',
 idea:'<p>To repair a word, the receiver must guess which codeword was sent. Few wrong bits are more likely than many, so the best guess is the closest codeword. This works only if there is just one.</p>'+
  '<p>Our 3-bit code, with the codewords 000, 011, 101 and 110, fails here. Say 111 arrives. '+ch3b_b('111')+' is one step from '+ch3b_b('011')+', from '+ch3b_b('101')+' and from '+ch3b_b('110')+', so the receiver cannot choose.</p>'+
  '<p>How far apart must codewords be? Suppose up to '+ch3b_y('t','rad')+' bits go wrong. Draw a circle of radius '+ch3b_y('t','rad')+' around every codeword: it holds every word that can arrive from it. If '+ch3b_lk('the circles do not touch','x y')+', a received word lies in only one, and the guess is right. That takes '+ch3b_y('t')+' steps in each circle and one between them:</p>'+
  ch3b_disp(ch3b_pr('d<sub>min</sub> = 2 × t + 1','gap'))+
  '<p><b>So detecting needs '+ch3b_pr('s + 1')+', and correcting needs '+ch3b_pr('2t + 1')+'.</b> To correct 1 bit the distance must be 3. To correct 10 it must be 21, which usually costs too many redundant bits.</p>',
 b:'<div id="ch3b-terr"></div>',after:'ch3b_terr',
 key:'To correct t errors the minimum distance must be 2t + 1.'},

{id:'tell-detect-correct',"s":7,"t":"Check · Detect or correct","h":"What does the distance guarantee?","q":"<p>One code can be used in two ways. Fill in what is guaranteed for each smallest distance.</p>","kind":"np-grid","a":{"chain":false,"head":["Smallest distance","Wrong bits it always detects","Wrong bits it always corrects"],"rows":[[{"head":"3"},{"a":"2","norm":"num","slips":{"3":{"why":"Three wrong bits can turn one codeword into another.","tag":"detect-dmin"}}},{"a":"1","norm":"num","slips":{"2":{"why":"Two wrong bits can land closer to another codeword.","tag":"correct-as-detect"}}}],[{"head":"4"},{"a":"3","norm":"num","slips":{"4":{"why":"Four wrong bits can reach another codeword.","tag":"detect-dmin"}}},{"a":"1","norm":"num","slips":{"2":{"why":"Two wrong bits can stand exactly in the middle.","tag":"correct-as-detect"},"3":{"why":"That many are detected, not corrected.","tag":"correct-as-detect"}}}],[{"head":"7"},{"a":"6","norm":"num","slips":{"7":{"why":"Seven wrong bits can reach another codeword.","tag":"detect-dmin"}}},{"a":"3","norm":"num","slips":{"6":{"why":"That many are detected. To correct, the word must stay nearest to its own codeword.","tag":"correct-as-detect"}}}]]},"why":"To detect, damage must not reach another codeword: one less than the distance. To correct, the word must stay nearest to its own codeword: less than half the distance.","hint":"Detect: can it become another codeword? Correct: is its own codeword still the nearest?","src":"Generated"},

{id:'parity-places',s:7,t:'Hamming code',h:'Four parity bits, and where they go',
 idea:'<p>One parity bit tells the receiver only that some bit is wrong. To repair the word, the receiver must know <i>which</i> bit. So the sender adds several parity bits, and each parity bit checks different positions. This is a '+ch3b_tm('Hamming code')+'.</p>'+
  '<p>Take the data '+ch3b_b('1001101')+'. It has 7 bits, and the sender adds 4 parity bits. (Why 4 are enough comes at the end of this section.) Together they fill 11 positions, numbered from the right.</p>'+
  '<p>The rows on the right show which positions each parity bit checks. '+ch3b_y('r<sub>4</sub>','chk:4')+' checks the positions that need a 4 when you build their number from 8, 4, 2 and 1: 4, 5 = 4 + 1, 6 = 4 + 2 and 7 = 4 + 2 + 1. The other rows work the same way.</p>'+
  '<p>Now look for a position that stands in one row only. Position 5 stands in two rows, so a parity bit there would change two checks at once. Positions 1, 2, 4 and 8 stand in one row each. <b>So the parity bits go to positions 1, 2, 4 and 8,</b> and each can be set without changing another check.</p>'+
  '<p>The data bits, marked d, fill the other positions from left to right:</p>'+
  ch3b_disp(ch3b_pr('1 0 0 r<sub>8</sub> 1 1 0 r<sub>4</sub> 1 r<sub>2</sub> r<sub>1</sub>'))+
  '<p>On the next slide, the sender works out the four missing bits.</p>',
 b:'<div id="ch3b-ov"></div>',after:'ch3b_ov',
 key:'Parity bits sit at 1, 2, 4, 8, where a bit belongs to one check only. All other positions hold data.'},

{id:'ham-sender',s:7,t:'Hamming code',h:'Hamming code at the sender, worked in full',
 idea:ch3b_beats([
  {t:'Place the data',show:'data',p:'The sender wants every row to have an even number of 1s, so that a wrong bit will show as an odd row. The data '+ch3b_b('1001101')+' is already in its places: from left to right at positions 11, 10, 9, 7, 6, 5 and 3. Positions 8, 4, 2 and 1 are still empty.'},
  {t:'The first group',build:'chk:1 p:1',show:'chk:1 p:1',p:ch3b_y('r<sub>1</sub>','res:1')+' looks after the positions with a 1 in their sum, which are the odd ones. Count the 1s in the data there: positions 3, 5, 7, 9 and 11 hold 1, 0, 1, 0, 1. That is three 1s, an odd number. One more is needed, so '+ch3b_pr('r<sub>1</sub> = 1','res:1')+' makes the group even.'},
  {t:'The groups of 2 and 4',build:'chk:2 p:2 chk:4 p:4',show:'chk:2 p:2 chk:4 p:4',p:'Do the same for the next two groups. Positions 3, 6, 7, 10 and 11 hold four 1s, already even, so '+ch3b_pr('r<sub>2</sub> = 0','res:2')+'. Positions 5, 6 and 7 hold two 1s, also even, so '+ch3b_pr('r<sub>4</sub> = 0','res:4')+'.'},
  {t:'The last group',build:'chk:8 p:8',show:'chk:8 p:8',p:'Positions 9, 10 and 11 hold one 1. That is odd, so one more is needed: '+ch3b_pr('r<sub>8</sub> = 1','res:8')+'.'},
  {t:'Read the codeword',show:'data parity',p:'Every place is filled, so this is the word that is sent. Read it from position 11 down to 1.</p>'+ch3b_disp(ch3b_pr('codeword = 10011100101','data parity'))+'<p><b>Each parity bit makes its own group even, and each is computed from data bits only.</b>'}]),
 b:'<div id="ch3b-htx"></div>',after:'ch3b_htx',
 key:'Place the data around positions 8, 4, 2, 1, then make every group even.'},

{id:'step-parity',"s":7,"t":"Check · Parity bits","h":"Set three parity bits","q":"<p>Positions 7 to 1 hold d d d r₄ d r₂ r₁. The data bits are 1 at 7, 0 at 6, 1 at 5 and 1 at 3. Parity is even.</p>","kind":"np-grid","a":{"rows":[[{"head":"r₁, for 3, 5 and 7"},{"a":"1","norm":"num","slips":{"0":{"why":"Three 1s are odd, so the parity bit must be 1.","tag":"parity-flipped"}}}],[{"head":"r₂, for 3, 6 and 7"},{"a":"0","norm":"num","slips":{"1":{"why":"Two 1s are already even.","tag":"parity-flipped"}}}],[{"head":"r₄, for 5, 6 and 7"},{"a":"0","norm":"num","slips":{"1":{"why":"Two 1s are already even.","tag":"parity-flipped"}}}],[{"head":"The codeword, position 7 first"},{"a":"1010101","norm":"bin","slips":{"1011100":{"why":"The parity bits belong at positions 4, 2 and 1.","tag":"parity-at-end"}}}]]},"why":"Positions 3, 5, 7 hold 1, 1, 1: odd, so r₁ = 1. Positions 3, 6, 7 and 5, 6, 7 hold two 1s each, so r₂ = r₄ = 0. The codeword is 1010101.","hint":"Count the 1s of each group. The parity bit makes the count even.","src":"Generated"},

{id:'overlap',s:7,t:'Hamming code',h:'Find the wrong bit with four counts',
 idea:ch3b_beats([
  {t:'One bit changes on the way',show:'data parity',p:'The sender has sent '+ch3b_b('10011100101')+', the word you just built. Noise changes one bit, and '+ch3b_b('10010100101','data parity')+' arrives. The receiver sees only this word and does not know which bit is wrong.</p><p>The receiver could compare the word with every valid codeword and take the nearest. But this code has 128 valid codewords, so comparing takes too long. Four counts give the same answer.'},
  {t:'Check 1',build:'chk:1',show:'chk:1',p:'Every bit has a position: 11 on the left, 1 on the right. Check 1 counts the 1s at positions 11, 9, 7, 5, 3 and 1. The bits there are 1, 0, 0, 0, 1, 1. That is three 1s, an odd number.</p><p>The sender made the number of 1s <b>even</b> in every check. So an odd number means: one of these six bits is wrong.'},
  {t:'Check 2',build:'chk:2',show:'chk:2',p:'Check 2 counts the same word again, but at positions 11, 10, 7, 6, 3 and 2. The bits there are 1, 0, 0, 1, 1, 0. Three 1s: odd. So the wrong bit is one of these six bits too.'},
  {t:'Check 4 and check 8',build:'chk:4 chk:8',show:'chk:4 chk:8',p:'Check 4 counts positions 7, 6, 5 and 4. The bits are 0, 1, 0, 0. One 1: odd.</p><p>Check 8 counts positions 11, 10, 9 and 8. The bits are 1, 0, 0, 1. Two 1s: even. So none of these four bits is wrong.'},
  {t:'Add the numbers of the odd checks',show:'p:7 res:1 res:2 res:4',p:'Checks 4, 2 and 1 are odd:</p>'+ch3b_disp(ch3b_pr('4 + 2 + 1 = 7','p:7'))+'<p><b>So bit 7 is wrong.</b> Bit 7 is 0, so the receiver flips bit 7 to 1. The repaired word is '+ch3b_b('10011100101')+'. That is exactly the word the sender sent, and the nearest valid codeword, found without the list.'},
  {t:'Why adding gives the position',show:'p:7 p:5',p:'Every position was put into the checks whose numbers add up to that position. 7 = 4 + 2 + 1, so '+ch3b_lk('position 7','p:7')+' is counted in checks 4, 2 and 1. 5 = 4 + 1, so '+ch3b_lk('position 5','p:5')+' is counted in checks 4 and 1.</p><p>That is also why the checks are called 1, 2, 4 and 8. With these four numbers you can add up to every position from 1 to 11, and to each position in only one way.'}]),
 b:'<div id="ch3b-sp"></div>',after:'ch3b_sp',
 key:'Count the 1s in each check. Add the numbers of the odd checks: the sum is the position of the wrong bit.'},

{id:'ham-receiver',s:7,t:'Hamming code',h:'The receiver\'s four counts, as you write them on paper',
 idea:'<p>The sender sent '+ch3b_b('10011100101')+', and '+ch3b_b('10010100101')+' arrived. This is the word you repaired with four counts. In an exam you write the same work in a short form.</p>'+
  '<p>Give every check a name and a result: '+ch3b_y('P<sub>1</sub>','res:1')+', '+ch3b_y('P<sub>2</sub>','res:2')+', '+ch3b_y('P<sub>4</sub>','res:4')+' and '+ch3b_y('P<sub>8</sub>','res:8')+'. Write 0 if the number of 1s is even, and 1 if the number is odd. The parity bit is counted too.</p>'+
  '<p>Here checks 1, 2 and 4 are odd and check 8 is even. Write the results in one row, with '+ch3b_y('P<sub>8</sub>','res:8')+' first, and read the row as a binary number:</p>'+
  ch3b_disp(ch3b_pr('P<sub>8</sub> P<sub>4</sub> P<sub>2</sub> P<sub>1</sub> = 0111 = 4 + 2 + 1 = 7','syn'))+
  '<p><b>This row is the syndrome, and the number is the position of the wrong bit.</b> Flip '+ch3b_lk('bit 7','p:7')+', and the word is repaired. The syndrome 0000 means that every check is even, so no error was found.</p>'+
  '<p>The code repairs one wrong bit. Press a second bit in the figure: the sum then points to a bit that was correct, or to a position that does not exist. The drill in Practice has new words.</p>',
 b:'<div id="ch3b-hrx"></div>',after:'ch3b_hrx',
 key:'Odd is 1, even is 0. Read P8 P4 P2 P1 as a binary number: that is the position to flip.'},

{id:'ham-size',s:7,t:'Hamming code',h:'How many parity bits are enough?',
 idea:'<p>For 7 data bits the sender added 4 parity bits. Why 4? Parity bits cost space, so we want as few as possible, but enough to name every position that can be wrong.</p>'+
  '<p>Each check passes or fails, so '+ch3b_y('r')+' checks give '+ch3b_pr('2<sup>r</sup>')+' different results. We need one result for every position that can be wrong, and one more for "no error". With '+ch3b_y('m','mm')+' data bits there are '+ch3b_pr('m + r')+' positions, and with the result for "no error" that makes '+ch3b_pr('m + r + 1')+'. The checks must give at least that many results:</p>'+
  ch3b_disp(ch3b_pr('2<sup>r</sup> ≥ m + r + 1'))+
  '<p>Try values of '+ch3b_y('r')+', from small to large. For '+ch3b_pr('m = 7','sz:7')+' data bits, 3 gives '+ch3b_pr('8 ≥ 11')+', which is false: too few results. 4 gives '+ch3b_pr('16 ≥ 12')+', which is true. So 7 data bits need 4 parity bits, 11 bits in all.</p>'+
  '<p>For '+ch3b_lk('4 data bits','sz:4')+', 3 are exactly enough: '+ch3b_pr('8 ≥ 8')+'. This is the well-known Hamming (7, 4) code.</p>'+
  '<p><b>Every Hamming code has '+ch3b_pr('d<sub>min</sub> = 3')+'. By the rule 2t + 1, it corrects one wrong bit.</b></p>',
 b:'<div id="ch3b-size"></div>',after:'ch3b_size',
 key:'Take the smallest r with 2 to the power r at least m + r + 1.'},

{id:'ham-ten',s:7,t:'Hamming code',h:'Ten data bits: how long is the codeword?',
 idea:'<p>You have 10 data bits and want to be able to repair one wrong bit. How many parity bits do you add?</p>'+
  '<p>Do not look for a formula that gives the answer. Just try small numbers in '+ch3b_pr('2<sup>r</sup> ≥ m + r + 1')+', with '+ch3b_pr('m = 10')+'.</p>'+
  '<p><b>Try 3.</b> Left: 2 × 2 × 2 = 8. Right: 10 + 3 + 1 = 14. Is 8 at least 14? No. Three checks cannot name 14 cases.</p>'+
  '<p><b>Try 4.</b> Left: 2 × 2 × 2 × 2 = 16. Right: 10 + 4 + 1 = 15. Is 16 at least 15? Yes, with one to spare.</p>'+
  '<p>So 4 parity bits are enough, and the codeword has 10 + 4 = <b>14 bits</b>.</p>'+
  '<p>Some questions go the other way: 3 parity bits are given, and you are asked for the largest code. The same idea answers it. Three checks give 2³ = 8 results. One of them is needed for "no error", so 7 are left, and each names one position. So the codeword can have at most '+ch3b_pr('n = 2³ − 1 = 7')+' bits, and '+ch3b_pr('k = 7 − 3 = 4')+' of them are data. That is the Hamming (7, 4) code again.</p>',
 b:ch3b_tab(['r','2<sup>r</sup>','10 + r + 1','Enough?'],[['1','2','12','no'],['2','4','13','no'],['3','8','14','no'],['<b>4</b>','<b>16</b>','<b>15</b>','<b>yes</b>']]),
 key:'Try r = 1, 2, 3 and so on. The first r that fits is the answer. The codeword has m + r bits.'},

{id:'step-groups',"s":7,"t":"Check · Groups","h":"Think in sums of 1, 2, 4 and 8","q":"<p>An 11-bit Hamming codeword has the checks 8, 4, 2 and 1.</p>","kind":"np-grid","a":{"chain":false,"rows":[[{"head":"Bit 11 is wrong. Which checks fail?"},{"a":"8, 2, 1","norm":"set","slips":{"8, 4, 2, 1":{"why":"11 = 8 + 2 + 1. There is no 4 in it.","tag":"all-checks"},"8, 3":{"why":"Use only 8, 4, 2 and 1.","tag":"not-binary-sum"}}}],[{"head":"Only the checks 4 and 2 fail. Which bit is wrong?"},{"a":"6","norm":"num","slips":{"2":{"why":"If bit 2 were wrong, check 4 would pass.","tag":"one-check-only"},"4":{"why":"If bit 4 were wrong, check 2 would pass.","tag":"one-check-only"},"8":{"why":"Add the numbers, do not multiply.","tag":"multiplied-checks"}}}],[{"head":"Parity bits needed for 20 data bits"},{"a":"5","norm":"num","slips":{"4":{"why":"2⁴ = 16 patterns cannot name 24 positions and “no error”.","tag":"ham-size-small"},"6":{"why":"5 are enough: 2⁵ = 32 covers 25 positions and “no error”.","tag":"ham-size-large"}}}]]},"why":"11 = 8 + 2 + 1. 4 + 2 = 6. With 5 parity bits there are 25 positions, and 2⁵ = 32 is at least 26.","hint":"Write the position as a sum of the check numbers.","src":"Generated"},

{id:'check-hamming',s:7,t:'Check · Hamming code',h:'Which bit is flipped?',
 q:'<p>An 11-bit Hamming codeword arrives. Positions are numbered from the right, starting at 1. The checks give P8 = 1, P4 = 0, P2 = 1, P1 = 0. What does the receiver do?</p>',
 o:['Flip the bits at positions 8 and 2','Flip the bit at position 5','Flip the 10th bit counted from the left','Flip the 2nd bit counted from the left'],a:3,
 why:'P8 P4 P2 P1 = 1010, which is 10. Position 10 from the right is the 2nd bit from the left in an 11-bit word.',
 miss:{0:{why:'The failing checks name groups, not wrong bits. Their numbers add up to one position: 8 + 2 = 10.',tag:'ham-flips-parity'},1:{why:'That reads the checks backwards, as P1 P2 P4 P8 = 0101. P8 is the leftmost digit.',tag:'ham-syndrome-order'},2:{why:'Position 1 is on the right. The 10th bit from the left is position 2.',tag:'ham-count-side'}},
 hint:'Write the results with P8 first and read a binary number.',src:ch3b_S},

{id:'compare',s:7,t:'Hamming code',h:'The same damage against four methods',
 idea:'<p>Which of the four methods should you use? Protect the same nine data bits, '+ch3b_b('101101011')+', in all four ways, and damage the same bits each time.</p>'+
  '<p>Two wrong bits next to each other: two flips keep the count of 1s even, so '+ch3b_lk('parity','meth:1')+' accepts the damaged word. '+ch3b_lk('Two-dimensional parity','meth:2')+' notices: the two bits share a row, which stays even, but they stand in two different columns, and both of those turn odd. '+ch3b_lk('The CRC','meth:3')+' notices too, because a burst of 2 bits is shorter than its 4 check bits, and such a burst is always caught. '+ch3b_lk('The Hamming code','meth:4')+' was built for one wrong bit. With two, its failing checks add up to a position that is not one of the damaged bits, so its repair flips the wrong bit.</p>'+
  '<p>Now choose the pattern '+ch3b_b('10011')+'. It is the divisor of this CRC, and the CRC misses exactly the error patterns its divisor divides, so this one passes. The simple parity bit catches it, because the pattern has three wrong bits, and parity catches every odd number.</p>'+
  '<p><b>So no method catches everything.</b> Ask which errors are likely on your link, choose the method that catches those, and pay for it in redundant bits.</p>',
 b:'<div id="ch3b-cmp"></div>',after:'ch3b_cmp',
 key:'Parity costs 1 bit and misses pairs; a CRC costs r bits and stops bursts; a Hamming code repairs one bit.'},

{id:'finish',s:7,t:'Finish',finish:true}
);
