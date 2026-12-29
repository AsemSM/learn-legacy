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
 idea:'<p>A link carries bits as a signal. Noise bends the signal, and the receiver reads a 0 as a 1 or a 1 as a 0. That wrong bit is an '+ch3b_tm('error')+'.</p>'+
  '<p>If exactly one bit of a frame or any other unit of data changes, it is a '+ch3b_tm('single-bit error')+'. If two or more change, it is a '+ch3b_tm('burst error')+'.</p>'+
  '<p>On the right, '+ch3b_lk('three bits','hit')+' arrived wrong: the 4th, the 5th and the 8th. The '+ch3b_lk('length of the burst','burst')+' is counted from the first wrong bit to the last, both included:</p>'+
  ch3b_disp(ch3b_pr('8 − 4 + 1 = 5 bits','burst'))+
  '<p><b>The length is 5 although only 3 bits are wrong: the good bits in between count too.</b></p>',
 b:'<div id="ch3b-burst"></div>',after:'ch3b_burst',
 key:'Burst length = last wrong bit − first wrong bit + 1, good bits in between included.'},

{id:'noise-rate',s:1,t:'Errors and spare bits',h:'The same noise hits more bits on a faster link',
 idea:'<p>Noise lasts for some time, and every bit that passes during that time can be damaged. So count the bits that pass:</p>'+
  ch3b_disp(ch3b_pr('bits hit = data rate × duration of the noise'))+
  '<p>Take noise that lasts '+ch3b_v('1/100 of a second')+'. On a link of '+ch3b_lk('1 kbps','rate:1')+', which is 1,000 bits per second, it covers '+ch3b_v('10 bits','rate:1')+'. On a link of '+ch3b_lk('1 Mbps','rate:2')+' it covers '+ch3b_v('10,000 bits','rate:2')+'.</p>'+
  '<p>At 1 Mbps one bit lasts a millionth of a second. Noise almost always lasts longer than that. <b>That is why burst errors are more likely than single-bit errors.</b></p>',
 b:'<div id="ch3b-rate"></div>',after:'ch3b_rate',
 key:'Bits hit = rate × duration. Noise outlasts one bit, so bursts are the usual case.'},

{id:'redundancy',s:1,t:'Errors and spare bits',h:'Give the receiver something to compare',
 idea:'<p>Suppose the sender sends the data '+ch3b_b('1011')+' and '+ch3b_b('0011')+' arrives. The receiver has no reason to complain: '+ch3b_b('0011')+' is a possible message too.</p>'+
  '<p>So the sender computes a few extra bits from the data and sends them along. These are the '+ch3b_tm('redundant bits','redundant bits','red')+'.</p>'+
  '<p>The receiver '+ch3b_lk('does the same computation','ok')+' on the data that arrived and compares. If the two do not agree, something changed on the way, and the data is '+ch3b_lk('rejected','no')+'. If they agree, the receiver removes the extra bits and '+ch3b_lk('passes the data on','yes')+'.</p>'+
  '<p><b>The redundant bits say nothing new. They help only because they must agree with the data.</b></p>',
 b:'<div id="ch3b-red"></div>',after:'ch3b_red',
 key:'The sender adds bits computed from the data; the receiver recomputes, compares and removes them.'},

{id:'detect-or-correct',s:1,t:'Errors and spare bits',h:'Finding out that something is wrong, and finding where',
 idea:'<p>Error <b>detection</b> asks one question: did anything change? The answer is yes or no. A wrong frame is thrown away, and the sender can send it again.</p>'+
  '<p>Error <b>correction</b> repairs the frame on the spot. A wrong bit is repaired by flipping it, so the receiver needs to know exactly which bits are wrong.</p>'+
  '<p>The figure shows how much harder that is for a unit of 8 bits. With one wrong bit there are 8 places to consider. With two wrong bits there are '+ch3b_lk('28 possible pairs','cases')+': 8 choices for one, 7 for the other, and each pair counted once, 8 × 7 / 2.</p>'+
  '<p><b>Detection needs a yes or no. Correction needs the positions, so it costs more redundant bits.</b> Most of this chapter detects; the last part corrects.</p>',
 b:'<div id="ch3b-cases"></div>',after:'ch3b_cases',
 key:'Detection answers yes or no. Correction must also find the position of every wrong bit.'},

{id:'codewords',s:1,t:'Errors and spare bits',h:'Send only some of the possible patterns',
 idea:'<p>Now make this exact. Cut the message into blocks of '+ch3b_y('k','dw')+' bits. Each block is a '+ch3b_tm('dataword','dataword','dw')+'. Add '+ch3b_y('r','red')+' redundant bits to get a '+ch3b_tm('codeword','codeword','cw')+' of '+ch3b_y('n','cw','codeword length')+' bits. The method is called '+ch3b_tm('block coding')+'.</p>'+
  '<p>The table is a small code with 2 data bits and 1 redundant bit:</p>'+
  ch3b_disp(ch3b_pr('n = k + r = 2 + 1 = 3'))+
  '<p>Every dataword has exactly one codeword, so there are '+ch3b_pr('2² = 4')+' valid codewords. But 3 bits can form '+ch3b_pr('2³ = 8')+' patterns. '+ch3b_lk('The other four','inv')+' are never sent.</p>'+
  '<p><b>If one of those invalid patterns arrives, the receiver knows there was an error.</b></p>',
 b:'<div id="ch3b-code"></div>',after:'ch3b_code',
 key:'2 to the power k patterns are valid codewords. Receiving any other pattern proves an error.'},

{id:'cube',s:1,t:'Errors and spare bits',h:'When an error goes unnoticed',
 idea:'<p>Here are all eight patterns of that code as the corners of a cube. One edge changes one bit. '+ch3b_lk('Filled corners','valid')+' are the valid codewords.</p>'+
  '<p>The sender sends '+ch3b_b('011','n:011')+'. If one bit changes, '+ch3b_b('111','n:111')+' may arrive. That corner is empty, so the receiver discards the word. Every edge from a filled corner ends at an empty one, so one wrong bit is always caught.</p>'+
  '<p>If two bits change, '+ch3b_b('000','n:000')+' may arrive. It is a valid codeword. The receiver accepts it and reads the data '+ch3b_b('00')+' instead of '+ch3b_b('01')+'.</p>'+
  '<p><b>An error goes unnoticed only when it turns one valid codeword into another.</b></p>',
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
 idea:'<p>On the cube, the number of edges between two corners decided whether an error could be missed. For longer words nobody can draw the cube, but the number is easy to count: in how many positions do the two words differ?</p>'+
  '<p>That count is the '+ch3b_tm('Hamming distance')+', written '+ch3b_y('d(x, y)')+'. To find it, put the words under each other and take the '+ch3b_tm('XOR')+' of each column, written '+ch3b_X+': 1 where the bits differ, 0 where they are the same. Then count the 1s.</p>'+
  ch3b_disp(ch3b_pr('10101 ⊕ 11110 = 01011','w2')+'<br>'+ch3b_pr('d(10101, 11110) = 3','w2'))+
  '<p><b>If one word was sent and the other arrived, the distance is the number of wrong bits.</b></p>',
 b:'<div id="ch3b-dist"></div>',after:'ch3b_dist',
 key:'XOR the two words and count the 1s: that is the Hamming distance.'},

{id:'dmin',s:2,t:'Distance',h:'The two closest codewords decide',
 idea:'<p>A codeword '+ch3b_lk('x','x')+' is sent and at most '+ch3b_y('s','rad')+' bits go wrong. The received word is at most '+ch3b_y('s','rad')+' steps from x, so it lies inside '+ch3b_lk('the circle','rad')+'.</p>'+
  '<p>The error is caught as long as no other codeword is in there. The danger is the nearest one, '+ch3b_lk('y','y')+'. If it is only '+ch3b_y('s')+' steps away, '+ch3b_y('s')+' wrong bits can turn x into y, and nobody notices. So it must be at least one step further. The smallest distance between any two codewords is the '+ch3b_tm('minimum Hamming distance','d_min')+' of the code, '+ch3b_dm+'. To be sure of catching up to '+ch3b_y('s')+' wrong bits:</p>'+
  ch3b_disp(ch3b_pr('d<sub>min</sub> = s + 1','gap'))+
  '<p>The 3-bit code has '+ch3b_pr('d<sub>min</sub> = 2')+', so it is sure to catch 1 wrong bit. A code with '+ch3b_pr('d<sub>min</sub> = 4')+' is sure to catch 3.</p>'+
  '<p><b>With more errors than that, some are still caught, but there is no guarantee.</b></p>',
 b:'<div id="ch3b-dmin"></div>',after:'ch3b_dmin',
 key:'Guaranteed detection of s errors needs a minimum distance of s + 1.'},

{id:'linear',s:2,t:'Distance',h:'A shortcut to the minimum distance',
 idea:'<p>Finding '+ch3b_dm+' means comparing every pair. Four codewords make 6 pairs; 256 codewords make 32,640.</p>'+
  '<p>The 3-bit code has a useful property. Take the XOR of '+ch3b_lk('two of its codewords','row:011 row:101')+' and you get a third one:</p>'+
  ch3b_disp(ch3b_pr('011 ⊕ 101 = 110','row:110'))+
  '<p>A code where this holds for every pair is a '+ch3b_tm('linear block code')+'. Almost every block code in use is linear.</p>'+
  '<p>The 1s in an XOR mark where two codewords differ. In a linear code that XOR is itself a codeword, so every distance is the '+ch3b_lk('number of 1s','ones')+' in some codeword.</p>'+
  '<p><b>So '+ch3b_dm+' is the number of 1s in the nonzero codeword that has the fewest.</b> Here that is 2.</p>',
 b:'<div id="ch3b-lin"></div>',after:'ch3b_lin',
 key:'Linear code: the minimum distance is the fewest 1s in any codeword except the all-zero one.'},

{id:'check-dmin',s:2,t:'Check · Distance',h:'What does this code guarantee?',
 q:'<p>A code has the codewords 00000, 01011, 10101 and 11110. It is used only to detect errors. How many wrong bits is it sure to detect?</p>',
 o:['Up to 3, because the smallest distance is 3','Up to 4, because the largest distance is 4','Up to 2, because the smallest distance is 3','Only 1, because 3 = 2 × 1 + 1'],a:2,
 why:'The code is linear, and its nonzero codewords have 3, 3 and 4 ones, so the minimum distance is 3. Three wrong bits can turn one codeword into another; two cannot. So s = 3 − 1 = 2.',
 miss:{0:{why:'That forgets the minus 1. At distance 3, three wrong bits can land exactly on another codeword.',tag:'dmin-off-by-one'},1:{why:'That takes the farthest pair. The guarantee breaks at the closest pair.',tag:'dmin-largest'},3:{why:'That is the rule for correcting errors, which needs twice the room. For detecting, subtract 1 from the minimum distance.',tag:'detect-vs-correct'}},
 hint:'Find the smallest distance, then ask how many flips can never reach another codeword.',src:ch3b_S},

/* ===================== 3 Parity ===================== */
{id:'parity-bit',s:3,t:'Parity',h:'One extra bit that makes the number of 1s even',
 idea:'<p>The cheapest code adds a single bit. The sender counts the 1s in the dataword and adds a '+ch3b_tm('parity bit','parity bit','tx:5')+' that makes the total even. This is even parity; odd parity makes the total odd.</p>'+
  '<p>The dataword '+ch3b_b('1011','tx')+' has three 1s, so the parity bit is 1 and the codeword is '+ch3b_b('10111','tx')+'.</p>'+
  '<p>The receiver counts the 1s in all five bits. '+ch3b_lk('Its result','syn')+' is one bit: 0 if the count is even, 1 if it is odd. The result of the receiver\'s check is called the '+ch3b_tm('syndrome','syndrome','syn')+', and the word will return with other methods in this chapter.</p>'+
  '<p><b>Syndrome 0: accept, and take the first four bits as the data. Syndrome 1: discard.</b></p>',
 b:'<div id="ch3b-par"></div>',after:'ch3b_par',
 key:'Even parity: the extra bit makes the count of 1s even. Syndrome 0 accepts, syndrome 1 discards.'},

{id:'parity-misses',s:3,t:'Parity',h:'Two wrong bits hide each other',
 idea:'<p>Send '+ch3b_b('10111','case:1')+' five times and let something different happen each time.</p>'+
  '<p>'+ch3b_lk('One wrong data bit','case:2')+' makes the count odd, so it is caught. If '+ch3b_lk('only the parity bit','case:3')+' is wrong, the data is fine, but the word is still discarded: the receiver cannot tell which bit changed.</p>'+
  '<p>Now '+ch3b_lk('two bits','case:4')+' flip. Each flip changes the count by one, and together they bring it back to even. The syndrome is 0, and the receiver accepts the wrong data '+ch3b_b('0011')+'. '+ch3b_lk('Three flips','case:5')+' make the count odd again.</p>'+
  '<p><b>Parity catches every odd number of wrong bits and misses every even number.</b> Its '+ch3b_dm+' is 2, so only one error is guaranteed.</p>',
 b:'<div id="ch3b-five"></div>',after:'ch3b_five',
 key:'An odd number of wrong bits is always caught; an even number never is.'},

{id:'parity-2d',s:3,t:'Parity',h:'Parity along the rows and down the columns',
 idea:'<p>A burst easily changes two neighbouring bits, and plain parity misses that. A second set of parity bits, taken in another direction, helps.</p>'+
  '<p>Write the data in rows, here four rows of seven bits. Put a parity bit '+ch3b_lk('at the end of every row','rowpar')+'. Then put one '+ch3b_lk('under every column','colpar')+', including the column of row parities. This is '+ch3b_tm('two-dimensional parity')+'.</p>'+
  '<p>'+ch3b_lk('Row 1','r:1')+' has five 1s, so its parity bit is 1. '+ch3b_lk('Column 1','c:1')+' has two 1s, so its parity bit is 0.</p>'+
  '<p><b>Now every row and every column of the block has an even number of 1s.</b></p>'+
  '<p>The price is '+ch3b_pr('4 + 7 + 1 = 12')+' parity bits for 28 data bits. The sender sends the block row by row.</p>',
 b:'<div id="ch3b-2d"></div>',after:'ch3b_2d',
 key:'One parity bit per row, one per column, one in the corner: every row and column becomes even.'},

{id:'parity-2d-misses',s:3,t:'Parity',h:'The odd row and the odd column cross at the wrong bit',
 idea:'<p>The receiver counts the 1s in every row and column again. On the right, one bit changed on the way. '+ch3b_lk('Row 2','r:2 fr:2')+' is odd and '+ch3b_lk('column 3','c:3 fc:3')+' is odd. They cross at the wrong bit, so the receiver can even repair it.</p>'+
  '<p>Two or three wrong bits always leave at least one odd row or column. The error is detected, though often not located.</p>'+
  '<p>Now choose four wrong bits. Each row they touch has two changes, and so does each column, so every count stays even.</p>'+
  '<p><b>Four wrong bits at the corners of a rectangle pass unnoticed.</b> You can press any bit to flip it and see which checks fail.</p>',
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
 idea:'<p>You want to send '+ch3b_b('1001')+'. A '+ch3b_tm('CRC')+' adds '+ch3b_lk('three check bits','red')+' behind it, so '+ch3b_b('1001110','tx')+' goes out.</p>'+
  '<p>Where does 110 come from? From a recipe that the sender and the receiver both know. It uses one fixed pattern, the '+ch3b_tm('divisor')+'. Here it is '+ch3b_b('1011')+'.</p>'+
  '<p>The receiver runs the recipe on everything that arrives:</p>'+
  '<ul><li>It ends in '+ch3b_lk('000','ok')+': keep the data.</li><li>It ends in '+ch3b_lk('anything else','bad')+': a bit changed, throw it away.</li></ul>'+
  '<p>That is all a CRC does. Do not worry yet about how 110 was found. The next slides build the recipe, one small step at a time.</p>',
 b:'<div id="ch3b-job"></div>',after:'ch3b_job',
 key:'The sender adds check bits so that the receiver\'s recipe ends in 000. Anything else means an error.'},

{id:'xor-cancel',s:4,t:'CRC',h:'The only tool you need: XOR',
 idea:'<p>The recipe uses one operation, '+ch3b_tm('XOR')+'. Put two patterns under each other and look at one column at a time:</p>'+
  '<ul><li>'+ch3b_lk('same bits','same')+' give 0</li><li>'+ch3b_lk('different bits','diff')+' give 1</li></ul>'+
  '<p>No column affects another. There is nothing to carry or borrow.</p>'+
  '<p>Look at '+ch3b_lk('the first column','col:1')+': 1 over 1 gives 0. <b>So to erase a 1, put another 1 under it.</b> The recipe does nothing but this.</p>'+
  '<p>In the same way, a pattern erases itself: '+ch3b_pr('110 ⊕ 110 = 000')+'. Keep that in mind, it explains the receiver later.</p>',
 b:'<div id="ch3b-xor"></div>',after:'ch3b_xor',
 key:'XOR: same gives 0, different gives 1. A 1 under a 1 erases it.'},

{id:'take-off',s:4,t:'CRC',h:'The recipe: erase the 1s from the left',
 idea:ch3b_beats([
  {t:'Make three empty places',show:'room',p:'The data is '+ch3b_b('1001')+'. Write three zeros behind it: '+ch3b_b('1001000','w')+'. They are empty places that the check bits will fill. Why three? '+ch3b_b('1011')+' has four bits. You will stop when fewer than four places are left, so at most three bits remain, and they need three places. It is always one fewer than the bits of the divisor.'},
  {t:'Put 1011 under the first 1',build:'p1 p1n',show:'p1',p:'Find the first 1 from the left. Write '+ch3b_b('1011','p1')+' so that it starts exactly under that 1.'},
  {t:'XOR the columns',build:'r1 r1n',show:'r1',p:'Four columns have two bits: 1 and 1 give 0, 0 and 0 give 0, 0 and 1 give 1, 1 and 1 give 0. The last three have nothing under them, so copy them down. <b>The first 1 is erased.</b>'},
  {t:'Do the same again',build:'p2 r2 p2n r2n',show:'p2 r2',p:'The first 1 is now in the third place. Write '+ch3b_b('1011','p2')+' under it and XOR again. That 1 is erased too.'},
  {t:'Stop when 1011 no longer fits',show:'ans',p:'The next 1 has only three places left, and 1011 needs four. So stop. The last three places hold '+ch3b_b('110','ans')+'. <b>These are the check bits.</b></p><p>On paper this recipe is called a division. 1011 is the divisor, and what is left at the end is the '+ch3b_tm('remainder')+'.'}]),
 b:'<div id="ch3b-off"></div>',after:'ch3b_off',
 key:'Add the zeros. Put the divisor under the first 1, XOR, repeat. When it no longer fits, the last places are the remainder.'},

{id:'step-xor',"s":4,"t":"Check · One round","h":"Erase the first 1","q":"<p>The word is 1101000 and the divisor is 1011. Put 1011 under the first 1 and XOR.</p>","kind":"np-grid","a":{"rows":[[{"head":"The first four bits become"},{"a":"0110","norm":"bin","slips":{"1111":{"why":"Equal bits give 0.","tag":"xor-as-or"},"0010":{"why":"XOR works column by column. In the second column 1 and 0 differ, so 1 is left.","tag":"xor-as-minus"}}}],[{"head":"Now 1011 goes under place number (from the left)"},{"a":"2","norm":"num","slips":{"3":{"why":"Place 2 is already a 1.","tag":"skipped-one"},"5":{"why":"It goes under the first 1 that is left, not behind the last four places.","tag":"copy-under-next-bit"}}}]]},"why":"1101 XOR 1011 = 0110. The first 1 is erased, and the first 1 is now in place 2.","hint":"Compare column by column: equal gives 0, different gives 1.","src":"Generated"},

{id:'crc-why',s:4,t:'CRC',h:'Why the receiver ends in 000',
 idea:'<p>The recipe left 110. Write it into the three empty places and send '+ch3b_b('1001110','rw')+'.</p>'+
  '<p>The receiver runs the recipe on that word. Compare the two sides. '+ch3b_lk('The first four places','same')+' are equal, so 1011 goes under the same places, and the same 1s are erased.</p>'+
  '<p>Only '+ch3b_lk('the last three places','sr rr')+' are different. The sender had 000 there and ended with '+ch3b_lk('110','sa')+'. So all the XORs together put 110 on these places. At the receiver the same XORs put 110 on them again. But 110 is already there:</p>'+
  ch3b_disp(ch3b_pr('110 ⊕ 110 = 000'))+
  '<p>The pattern erases itself, so '+ch3b_lk('000','ra')+' is left.</p>'+
  '<p>Each 1011 you write under a word is called <b>a copy of the divisor</b>. <b>The codeword is made so that a few copies erase it completely.</b> If a bit changes on the way, something usually stays.</p>',
 b:'<div id="ch3b-why"></div>',after:'ch3b_why',
 key:'The remainder goes into the empty places. There it erases itself, and the receiver gets 000.'},

{id:'step-pad',"s":4,"t":"Check · Make room","h":"How much room does the remainder need?","q":"<p>The dataword is 11010110 and the divisor is 10011.</p>","kind":"np-grid","a":{"rows":[[{"head":"Zeros to append"},{"a":"4","norm":"num","slips":{"5":{"why":"That is the length of the divisor. The remainder is one bit shorter.","tag":"pad-divisor-length"},"8":{"why":"That is the length of the data.","tag":"pad-data-length"}}}],[{"head":"Bits in the codeword"},{"a":"12","norm":"num","slips":{"8":{"why":"The remainder is sent too.","tag":"no-redundancy"},"13":{"why":"Data plus remainder: 8 + 4.","tag":"pad-divisor-length"}}}]]},"why":"A divisor of 5 bits leaves at most 4, so 4 zeros are appended. The codeword has 8 + 4 = 12 bits.","hint":"How long can the leftover be when the divisor has 5 bits?","src":"Generated"},

{id:'crc-sender',s:4,t:'CRC',h:'The same recipe, as you write it on paper',
 idea:ch3b_beats([
  {t:'Set it up',show:'zeros div',p:'Same numbers as before: data '+ch3b_b('1001','data')+', divisor '+ch3b_b('1011','div')+', and '+ch3b_pr('r = 4 − 1 = 3')+' zeros. The steps are the same too. But on paper you look at only four bits at a time and move along one place at a time, where the recipe jumped straight to the next 1.'},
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
 idea:'<p>The receiver divides '+ch3b_lk('the whole word that arrived','data')+' by the same divisor, in the same way. It appends no zeros, because the last three bits are already there.</p>'+
  '<p>What is left over is the '+ch3b_tm('syndrome','syndrome','rem')+'. If it is all zeros, the receiver accepts the word and keeps the first four bits. If not, it discards the word.</p>'+
  '<p>Here '+ch3b_b('1001110')+' was sent, but '+ch3b_lk('the 4th bit','hit')+' arrived as 0. The division leaves '+ch3b_b('011','rem')+', so the word is discarded. Press that bit to repair it, and the syndrome becomes '+ch3b_b('000')+'.</p>'+
  '<p><b>Syndrome 000 means accept, anything else means discard.</b></p>',
 b:'<div id="ch3b-rx"></div>',after:'ch3b_rx',
 key:'The receiver divides the whole received word, with no zeros added. All-zero syndrome: accept.'},

{id:'step-verdict',"s":4,"t":"Check · The receiver","h":"Does the receiver notice?","q":"<p>The divisor is 1101 and 1011100 was sent. Two damaged copies arrive. Divide each, then decide.</p>","kind":"np-grid","a":{"head":["Arrives","Remainder","The receiver"],"rows":[[{"head":"1011000"},{"a":"100","norm":"bin"},{"a":"discards it","norm":"text","sel":["accepts it","discards it"]}],[{"head":"1000110"},{"a":"000","norm":"bin"},{"a":"accepts it","norm":"text","sel":["accepts it","discards it"],"slips":{"discards it":{"why":"It is damaged, but the receiver sees only the remainder, and that is 000.","tag":"assumes-all-caught"}}}]]},"why":"The first leaves 100 and is discarded. In the second the flipped bits are 0011010, a copy of the divisor, so the remainder is 000 and the damage is not seen.","hint":"The receiver knows only the word and the divisor. What does it look at?","src":"Generated"},

{id:'cyclic-table',s:4,t:'CRC',h:'Why the code is called cyclic',
 idea:'<p>Run the sender for all 16 datawords and you get the table on the right: every codeword for the divisor '+ch3b_b('1011')+'.</p>'+
  '<p>Take '+ch3b_b('1011000','cw:1011000')+' and rotate it one place to the left: '+ch3b_lk('the first bit moves to the end','mv')+'.</p>'+
  ch3b_disp(ch3b_pr('1011000 becomes 0110001'))+
  '<p>The result '+ch3b_b('0110001','cw:0110001')+' is in the table too. Rotate again and again: you never leave the table. <b>A linear code in which every rotation of a codeword is again a codeword is a '+ch3b_tm('cyclic code')+'</b>, and the CRC is the cyclic code that networks use.</p>'+
  '<p>The XOR of two codewords is again a codeword, so the code is linear and '+ch3b_dm+' is the fewest 1s in a nonzero row: 3. From '+ch3b_pr('d<sub>min</sub> = s + 1')+' you get '+ch3b_pr('s = 2')+': any two wrong bits are sure to be caught.</p>',
 b:'<div id="ch3b-cyc"></div>',after:'ch3b_cyc',
 key:'Cyclic: rotate any codeword and you get another codeword.'},

{id:'poly',s:4,t:'CRC',h:'Writing a long bit pattern as powers of x',
 idea:'<p>Real divisors have up to 33 bits, mostly zeros. It is shorter to say only where the 1s are.</p>'+
  '<p>Number the bits from the right, '+ch3b_lk('starting at 0','pos')+'. Each 1 becomes '+ch3b_y('x','term')+' with its position as the power. A 0 is not written.</p>'+
  ch3b_disp(ch3b_pr('1000011 = x⁶ + x + 1','term'))+
  '<p>Here '+ch3b_y('x')+' is short for x¹, and 1 is x⁰. The x only marks a place; it never gets a value. The highest power is the '+ch3b_tm('degree')+', always one less than the number of bits.</p>'+
  '<p>The divisor '+ch3b_b('1011')+' becomes '+ch3b_pr('x³ + x + 1')+', the '+ch3b_tm('generator polynomial','g(x)')+' '+ch3b_y('g(x)')+'. Its degree, 3, is the number of redundant bits '+ch3b_y('r')+'.</p>'+
  '<p><b>Adding is still XOR: a term that appears twice disappears.</b></p>',
 b:'<div id="ch3b-poly"></div>',after:'ch3b_poly',
 key:'Each 1 becomes x to its position, counted from 0 on the right. Two equal terms cancel.'},

{id:'step-poly',"s":4,"t":"Check · Bits and powers","h":"Translate both ways","q":"<p>Read bits as powers of x, and powers as bits.</p>","kind":"np-grid","a":{"chain":false,"rows":[[{"head":"Powers of x in 100101 (like 4, 1, 0)"},{"a":"5, 2, 0","norm":"set","slips":{"6, 3, 1":{"why":"The last bit is x⁰, so count from 0.","tag":"power-from-one"},"0, 3, 5":{"why":"Count the powers from the right end.","tag":"power-from-left"}}}],[{"head":"Bits of x⁶ + x³ + x"},{"a":"1001010","norm":"bin","slips":{"100101":{"why":"x⁶ needs 7 bits, and x⁰ is 0 here.","tag":"lost-last-zero"},"1001001":{"why":"The last term is x, which is x¹, not 1.","tag":"x-as-one"}}}]]},"why":"100101 has 1s at places 5, 2 and 0. x⁶ + x³ + x has 1s at places 6, 3 and 1, and a 0 at place 0: 1001010.","hint":"The bit at the right end stands for x⁰ = 1.","src":"Generated"},

{id:'poly-division',s:4,t:'CRC',h:'The same division, in powers of x',
 idea:ch3b_beats([
  {t:'Write both as polynomials',press:'Powers of x',show:'dividend div',p:'The dataword '+ch3b_b('1001')+' is '+ch3b_pr('x³ + 1')+'. Three zeros at the end move every 1 three places up, so the dividend is '+ch3b_pr('x⁶ + x³','dividend')+'. The divisor is '+ch3b_pr('x³ + x + 1','div')+'.'},
  {t:'Remove the highest term',press:'Powers of x',show:'use:1',p:'What turns '+ch3b_y('x³')+' into '+ch3b_y('x⁶')+'? Multiply by '+ch3b_y('x³')+'. That adds 3 to every power, which is the same as moving the divisor three places to the left. The whole divisor times '+ch3b_y('x³')+' is '+ch3b_pr('x⁶ + x⁴ + x³','use:1')+'. XOR it with the dividend: '+ch3b_y('x⁶')+' and '+ch3b_y('x³')+' appear twice and disappear. '+ch3b_y('x⁴')+' is left.'},
  {t:'Do it again',press:'Powers of x',show:'use:2 rem',p:'Multiply the divisor by '+ch3b_y('x')+' to reach '+ch3b_y('x⁴')+': '+ch3b_pr('x⁴ + x² + x','use:2')+'. After the XOR, '+ch3b_pr('x² + x','rem')+' is left.'},
  {t:'Stop below the divisor',press:'Powers of x',show:'rem',p:'The degree is now 2, less than the 3 of the divisor, so this is the remainder: '+ch3b_pr('x² + x = 110')+', as before. The codeword is '+ch3b_pr('x⁶ + x³ + x² + x')+'.'},
  {t:'Compare with the bits',press:'Bits',show:'use:1 use:3 zerorow',p:'Every column of the bit layout is one power of x. <b>The polynomial version has no rows of zeros, because you jump straight to the next term that is left.</b>'}]),
 b:'<div id="ch3b-pdiv"></div>',after:'ch3b_pdiv',
 key:'Multiply the divisor to match the highest term, XOR, repeat until the degree is below the divisor\'s.'},

{id:'check-remainder',"s":4,"t":"Check · CRC, the whole job","h":"From data to codeword, alone","q":"<p>The dataword is 110101 and the divisor is x³ + 1.</p>","kind":"np-grid","a":{"rows":[[{"head":"Divisor in bits"},{"a":"1001","norm":"bin","slips":{"11":{"why":"The missing powers are 0 bits: x³ + 0 + 0 + 1.","tag":"missing-powers"},"101":{"why":"x³ needs 4 bits.","tag":"missing-powers"}}}],[{"head":"Remainder, 3 bits"},{"a":"011","norm":"bin"}],[{"head":"Codeword"},{"a":"110101011","norm":"bin","slips":{"110101000":{"why":"The remainder takes the place of the zeros.","tag":"crc-keeps-zeros"}}}]]},"why":"x³ + 1 is 1001, so 3 zeros are appended. 110101000 divided by 1001 leaves 011, and 110101011 is sent.","hint":"Write the divisor with a 0 for every missing power.","src":"Generated"},

/* ===================== 5 What a CRC catches ===================== */
{id:'error-pattern',s:5,t:'What a CRC catches',h:'The only errors a CRC misses',
 idea:ch3b_beats([
  {t:'One bit breaks on the way',press:'One wrong bit',show:'cw rx',p:'The sender sends '+ch3b_b('1101110110','cw')+'. On the way, noise changes the 5th bit from 1 to 0. So '+ch3b_b('1101010110','rx')+' arrives.'},
  {t:'Write down where it broke',press:'One wrong bit',show:'e',p:'Make a new word of the same length. Write 1 under every bit that changed, and 0 under every bit that did not. Only the 5th bit changed, so you get '+ch3b_b('0000100000','e')+'.</p><p>This word is the '+ch3b_tm('error pattern','e','e')+', called '+ch3b_y('e','e')+' for short. <b>It is a map of the damage.</b> Nobody sends it, and the receiver never sees it. We use it only to study which errors are found.'},
  {t:'Damage is an XOR',press:'One wrong bit',show:'cw e rx',p:'XOR with 1 flips a bit, XOR with 0 leaves it alone. So the damage can be written as one line:</p>'+ch3b_disp(ch3b_pr('received = codeword ⊕ e'))+'<p>Check it in the figure, column by column.'},
  {t:'What the receiver finds',press:'One wrong bit',show:'sc se syn',p:'The receiver divides what arrived by the divisor, here '+ch3b_b('10011')+'. That word has two parts. The codeword part leaves 0000, as always. So everything that is left comes from '+ch3b_y('e','e')+':</p>'+ch3b_disp(ch3b_pr('syndrome = remainder of e'))+'<p>Here '+ch3b_lk('e alone','se')+' leaves 0110. The '+ch3b_lk('received word','syn')+' leaves the same 0110, so the error is caught.'},
  {t:'When is an error missed?',press:'Pattern 10011',show:'e se syn',p:'Only when '+ch3b_y('e','e')+' itself leaves 0000. Then the receiver sees 0000 and thinks all is well.</p><p>Let bits 3, 6 and 7 change. Read '+ch3b_y('e','e')+' from place 3 to place 7: '+ch3b_b('10011','e')+'. By bad luck that is the divisor itself. One copy of the divisor erases it, so '+ch3b_lk('0000','syn')+' is left. <b>Three bits are wrong, and the word is accepted.</b>'},
  {t:'A small difference, and it is caught',press:'Pattern 10001',show:'e se syn',p:'Now let only bits 3 and 7 change. The pattern is '+ch3b_b('10001','e')+', not the divisor. It leaves '+ch3b_lk('0011','syn')+', and the word is discarded.</p><p><b>A CRC misses an error exactly when the error pattern is divisible by the divisor.</b> Divisible means: the division ends in all zeros.'}]),
 b:'<div id="ch3b-ep"></div>',after:'ch3b_ep',
 key:'The syndrome depends only on the error pattern. It is zero when the divisor divides that pattern.'},

{id:'choose-divisor',s:5,t:'What a CRC catches',h:'Two quick tests for a divisor',
 idea:ch3b_beats([
  {t:'Who chooses the divisor?',show:'cp sum',p:'Somebody has to choose the divisor, once, for everybody. A good one lets few errors through. From the last slide you know which ones get through: error patterns that the divisor erases completely.</p><p>Such a pattern is made of copies of the divisor, shifted and XORed together. The figure makes one from two copies of '+ch3b_b('101101','cp')+'. What do all patterns made this way have in common?'},
  {t:'They have at least two 1s',show:'ends',p:'Look at '+ch3b_lk('the first 1 and the last 1','ends')+' of the result. Nothing stands above or below them, so nothing can erase them. Every missed pattern has at least these two 1s.</p><p>One wrong bit gives a pattern with a single 1. It can never be a missed pattern. <b>So every single wrong bit is caught.</b>'},
  {t:'The divisor must end in 1',show:'g:100 g:1',p:'This works only if the divisor has at least two bits and its last bit is 1. Take '+ch3b_lk('100','g:100')+': it is itself a pattern with a single 1, so one wrong bit could pass. '+ch3b_lk('1','g:1')+' alone is no better. Neither may be used.'},
  {t:'Now count the 1s',show:'cp sum',p:'Each copy has four 1s, so two copies have eight. In two columns a 1 meets a 1, and both disappear: 8 − 2 − 2 = 4 are left. <b>1s always disappear in pairs, so an even count stays even.</b></p><p>So with this divisor a missed pattern never has 3, 5 or 7 wrong bits. Every odd number of wrong bits is caught.'},
  {t:'The two tests',show:'g:10011 ones',p:'<b>Two bits or more, ending in 1: catches every single wrong bit. An even number of 1s: catches every odd number of wrong bits.</b></p><p>'+ch3b_lk('10011','g:10011')+' passes the first test. It has three 1s, so it fails the second. (Books write the second test as: divisible by '+ch3b_pr('x + 1')+'. It means the same.)'}]),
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
 idea:'<p>Divisors are standards, so that both ends agree. The number in the name is the degree, which is also the number of redundant bits. '+ch3b_lk('The divisor is one bit longer','dv')+'.</p>'+
  '<p>'+ch3b_lk('CRC-32','std:32')+' protects frames on local networks (LANs). Put it to the tests:</p>'+
  '<p>One wrong bit? Caught: its divisor has more than one term and ends in 1. A burst of 16 bits? Caught, since 16 is below 32. A burst of 33 bits? Missed with chance '+ch3b_pr('(½)³¹')+', about 465 in a million million. A burst of 55 bits? '+ch3b_pr('(½)³²')+', about 233 in a million million.</p>'+
  '<p><b>And it is fast: the division needs only shifting and XOR, which simple hardware does while the bits pass.</b></p>',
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
  {t:'Receiver: flip, and expect 0',show:'rx:3',p:'Flip '+ch3b_b('1111')+' and you get '+ch3b_b('0000','rx:3')+': accept. Anything else means an error.</p><p><b>Sender: add, wrap, flip. Receiver: the same over everything, and expect 0.</b>'}]),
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
  '<p>In the second case, item 2 arrives as '+ch3b_h('ABCE','it:2')+', which is 2 too large. The complement becomes '+ch3b_h('FFFD')+', not zero, so the error is detected.</p>'+
  '<p>In the third case, item 3 is damaged as well and arrives 2 too small. The two changes cancel, the complement is '+ch3b_h('0000')+' again, and the wrong data is accepted.</p>'+
  '<p>The same happens when two words change places, since order does not matter in a sum. A CRC does not have this weakness, because its division depends on position.</p>'+
  '<p><b>A checksum misses every change that leaves the total the same.</b></p>',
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
 idea:'<p>An invalid word arrives. Few errors are more likely than many, so the best guess is the closest codeword. But is there only one?</p>'+
  '<p>In the 3-bit code with the codewords 000, 011, 101 and 110, the word '+ch3b_b('111')+' is one step from '+ch3b_b('011')+', '+ch3b_b('101')+' and '+ch3b_b('110')+'. There is no way to choose.</p>'+
  '<p>Draw a circle of radius '+ch3b_y('t','rad')+' around every codeword: all the words that up to '+ch3b_y('t','rad')+' errors can produce. The guess is safe only if '+ch3b_lk('the circles do not touch','x y')+'. One step must lie between them:</p>'+
  ch3b_disp(ch3b_pr('d<sub>min</sub> = 2 × t + 1','gap'))+
  '<p>Correcting 1 error needs a distance of 3. Correcting 10 needs 21, which usually means too many redundant bits. <b>Detecting needs '+ch3b_pr('s + 1')+', correcting needs '+ch3b_pr('2t + 1')+'.</b></p>',
 b:'<div id="ch3b-terr"></div>',after:'ch3b_terr',
 key:'To correct t errors the minimum distance must be 2t + 1.'},

{id:'tell-detect-correct',"s":7,"t":"Check · Detect or correct","h":"What does the distance guarantee?","q":"<p>One code can be used in two ways. Fill in what is guaranteed for each smallest distance.</p>","kind":"np-grid","a":{"chain":false,"head":["Smallest distance","Wrong bits it always detects","Wrong bits it always corrects"],"rows":[[{"head":"3"},{"a":"2","norm":"num","slips":{"3":{"why":"Three wrong bits can turn one codeword into another.","tag":"detect-dmin"}}},{"a":"1","norm":"num","slips":{"2":{"why":"Two wrong bits can land closer to another codeword.","tag":"correct-as-detect"}}}],[{"head":"4"},{"a":"3","norm":"num","slips":{"4":{"why":"Four wrong bits can reach another codeword.","tag":"detect-dmin"}}},{"a":"1","norm":"num","slips":{"2":{"why":"Two wrong bits can stand exactly in the middle.","tag":"correct-as-detect"},"3":{"why":"That many are detected, not corrected.","tag":"correct-as-detect"}}}],[{"head":"7"},{"a":"6","norm":"num","slips":{"7":{"why":"Seven wrong bits can reach another codeword.","tag":"detect-dmin"}}},{"a":"3","norm":"num","slips":{"6":{"why":"That many are detected. To correct, the word must stay nearest to its own codeword.","tag":"correct-as-detect"}}}]]},"why":"To detect, damage must not reach another codeword: one less than the distance. To correct, the word must stay nearest to its own codeword: less than half the distance.","hint":"Detect: can it become another codeword? Correct: is its own codeword still the nearest?","src":"Generated"},

{id:'overlap',s:7,t:'Hamming code',h:'Give every position its own set of alarms',
 idea:'<p>One parity bit says only that something is wrong. Use several, and let each check a different group of bits. A wrong bit then fails the checks it belongs to and passes the others. This is a '+ch3b_tm('Hamming code')+'.</p>'+
  '<p>Number the bits '+ch3b_lk('from the right, starting at 1','n:1')+'. If bit 7 is wrong, which checks should fail? We may choose, so choose what is easiest to read: the number 7 itself, in binary.</p>'+
  ch3b_disp(ch3b_pr('7 = 0111 = 4 + 2 + 1','col:7'))+
  '<p>So bit 7 goes into the groups of '+ch3b_lk('check 4','chk:4')+', '+ch3b_lk('check 2','chk:2')+' and '+ch3b_lk('check 1','chk:1')+', and stays out of '+ch3b_lk('check 8','chk:8')+'. Treat every position the same way: its column in the figure is its number in binary.</p>'+
  '<p><b>The groups are chosen so that the failed checks spell the number of the wrong bit.</b> Press another position and read its column from the top.</p>',
 b:'<div id="ch3b-sp"></div>',after:'ch3b_sp',
 key:'Write a position as a sum of 1, 2, 4 and 8. Those are its checks, and no other position has the same set.'},

{id:'parity-places',s:7,t:'Hamming code',h:'Why the parity bits sit at 1, 2, 4 and 8',
 idea:'<p>Each check needs a parity bit that makes its group even. That bit must sit somewhere in the word too, and most places are trouble. Position 5 belongs to checks 4 and 1. A parity bit set there for one check would upset the other.</p>'+
  '<p>Four positions belong to one check only, because their number is a single 1, 2, 4 or 8. <b>So the parity bits go there, and each can be set without touching another group.</b> They are called '+ch3b_y('r<sub>1</sub>','lab:1')+', '+ch3b_y('r<sub>2</sub>','lab:2')+', '+ch3b_y('r<sub>4</sub>','lab:4')+' and '+ch3b_y('r<sub>8</sub>','lab:8')+'. Data bits, marked d, fill the rest.</p>'+
  '<p>On paper, write each group as a row. '+ch3b_y('r<sub>4</sub>','chk:4')+' looks after positions 4, 5, 6 and 7, the numbers with a 4 in their sum. And '+ch3b_lk('position 7','p:7')+' stands in the rows of '+ch3b_y('r<sub>4</sub>','chk:4')+', '+ch3b_y('r<sub>2</sub>','chk:2')+' and '+ch3b_y('r<sub>1</sub>','chk:1')+'.</p>',
 b:'<div id="ch3b-ov"></div>',after:'ch3b_ov',
 key:'Parity bits sit at 1, 2, 4, 8, where a bit belongs to one check only. All other positions hold data.'},

{id:'ham-size',s:7,t:'Hamming code',h:'How many parity bits are enough?',
 idea:'<p>Each check passes or fails, so '+ch3b_y('r')+' checks give 2 to the power '+ch3b_y('r')+' different results, written '+ch3b_pr('2<sup>r</sup>')+'. They must be able to name every position of the codeword, and one result is kept for "no error". With '+ch3b_y('m','mm')+' data bits the codeword has '+ch3b_pr('m + r')+' positions, so:</p>'+
  ch3b_disp(ch3b_pr('2<sup>r</sup> ≥ m + r + 1'))+
  '<p>Take '+ch3b_pr('m = 7','sz:7')+' and try values of '+ch3b_y('r')+'. With 3 parity bits, '+ch3b_pr('8 ≥ 11')+' is false. With 4, '+ch3b_pr('16 ≥ 12')+' is true. So 4 parity bits, and a codeword of 11 bits.</p>'+
  '<p>With '+ch3b_lk('4 data bits','sz:4')+', 3 parity bits fit exactly: '+ch3b_pr('8 ≥ 8')+'. This is the well-known Hamming (7, 4) code, 7 bits with 4 of data.</p>'+
  '<p><b>Every Hamming code has '+ch3b_pr('d<sub>min</sub> = 3')+': it corrects one wrong bit.</b></p>',
 b:'<div id="ch3b-size"></div>',after:'ch3b_size',
 key:'Take the smallest r with 2 to the power r at least m + r + 1.'},

{id:'step-groups',"s":7,"t":"Check · Groups","h":"Think in sums of 1, 2, 4 and 8","q":"<p>An 11-bit Hamming codeword has the checks 8, 4, 2 and 1.</p>","kind":"np-grid","a":{"chain":false,"rows":[[{"head":"Bit 11 is wrong. Which checks fail?"},{"a":"8, 2, 1","norm":"set","slips":{"8, 4, 2, 1":{"why":"11 = 8 + 2 + 1. There is no 4 in it.","tag":"all-checks"},"8, 3":{"why":"Use only 8, 4, 2 and 1.","tag":"not-binary-sum"}}}],[{"head":"Only the checks 4 and 2 fail. Which bit is wrong?"},{"a":"6","norm":"num","slips":{"2":{"why":"If bit 2 were wrong, check 4 would pass.","tag":"one-check-only"},"4":{"why":"If bit 4 were wrong, check 2 would pass.","tag":"one-check-only"},"8":{"why":"Add the numbers, do not multiply.","tag":"multiplied-checks"}}}],[{"head":"Parity bits needed for 20 data bits"},{"a":"5","norm":"num","slips":{"4":{"why":"2⁴ = 16 patterns cannot name 24 positions and “no error”.","tag":"ham-size-small"},"6":{"why":"5 are enough: 2⁵ = 32 covers 25 positions and “no error”.","tag":"ham-size-large"}}}]]},"why":"11 = 8 + 2 + 1. 4 + 2 = 6. With 5 parity bits there are 25 positions, and 2⁵ = 32 is at least 26.","hint":"Write the position as a sum of the check numbers.","src":"Generated"},

{id:'ham-sender',s:7,t:'Hamming code',h:'Hamming code at the sender, worked in full',
 idea:ch3b_beats([
  {t:'Place the data',show:'data',p:'The data is '+ch3b_b('1001101')+': 7 bits, so 4 parity bits and 11 positions. Keep 8, 4, 2 and 1 free and write the data from left to right into 11, 10, 9, 7, 6, 5 and 3.'},
  {t:'The first group',build:'chk:1 p:1',show:'chk:1 p:1',p:ch3b_y('r<sub>1</sub>','res:1')+' looks after the odd positions. The data bits at 3, 5, 7, 9 and 11 are 1, 0, 1, 0, 1. That is three 1s, so '+ch3b_pr('r<sub>1</sub> = 1','res:1')+' makes the group even.'},
  {t:'The groups of 2 and 4',build:'chk:2 p:2 chk:4 p:4',show:'chk:2 p:2 chk:4 p:4',p:'Positions 3, 6, 7, 10 and 11 hold four 1s: '+ch3b_pr('r<sub>2</sub> = 0','res:2')+'. Positions 5, 6 and 7 hold two 1s: '+ch3b_pr('r<sub>4</sub> = 0','res:4')+'.'},
  {t:'The last group',build:'chk:8 p:8',show:'chk:8 p:8',p:'Positions 9, 10 and 11 hold one 1: '+ch3b_pr('r<sub>8</sub> = 1','res:8')+'.'},
  {t:'Read the codeword',show:'data parity',p:'Read from position 11 down to 1.</p>'+ch3b_disp(ch3b_pr('codeword = 10011100101','data parity'))+'<p><b>Each parity bit makes its own group even, and each is computed from data bits only.</b>'}]),
 b:'<div id="ch3b-htx"></div>',after:'ch3b_htx',
 key:'Place the data around positions 8, 4, 2, 1, then make every group even.'},

{id:'step-parity',"s":7,"t":"Check · Parity bits","h":"Set three parity bits","q":"<p>Positions 7 to 1 hold d d d r₄ d r₂ r₁. The data bits are 1 at 7, 0 at 6, 1 at 5 and 1 at 3. Parity is even.</p>","kind":"np-grid","a":{"rows":[[{"head":"r₁, for 3, 5 and 7"},{"a":"1","norm":"num","slips":{"0":{"why":"Three 1s are odd, so the parity bit must be 1.","tag":"parity-flipped"}}}],[{"head":"r₂, for 3, 6 and 7"},{"a":"0","norm":"num","slips":{"1":{"why":"Two 1s are already even.","tag":"parity-flipped"}}}],[{"head":"r₄, for 5, 6 and 7"},{"a":"0","norm":"num","slips":{"1":{"why":"Two 1s are already even.","tag":"parity-flipped"}}}],[{"head":"The codeword, position 7 first"},{"a":"1010101","norm":"bin","slips":{"1011100":{"why":"The parity bits belong at positions 4, 2 and 1.","tag":"parity-at-end"}}}]]},"why":"Positions 3, 5, 7 hold 1, 1, 1: odd, so r₁ = 1. Positions 3, 6, 7 and 5, 6, 7 hold two 1s each, so r₂ = r₄ = 0. The codeword is 1010101.","hint":"Count the 1s of each group. The parity bit makes the count even.","src":"Generated"},

{id:'ham-receiver',s:7,t:'Hamming code',h:'The failed checks spell the position',
 idea:'<p>'+ch3b_b('10011100101')+' was sent, and one bit went wrong. The receiver counts each group again, this time with its parity bit included. An even group gives 0, an odd group gives 1. The four results are called '+ch3b_y('P<sub>1</sub>','res:1')+', '+ch3b_y('P<sub>2</sub>','res:2')+', '+ch3b_y('P<sub>4</sub>','res:4')+' and '+ch3b_y('P<sub>8</sub>','res:8')+'.</p>'+
  '<p>Position 7 is 4 + 2 + 1, so its wrong bit made exactly these three groups odd. Write the results with '+ch3b_y('P<sub>8</sub>','res:8')+' first:</p>'+
  ch3b_disp(ch3b_pr('P<sub>8</sub> P<sub>4</sub> P<sub>2</sub> P<sub>1</sub> = 0111 = 7','syn'))+
  '<p><b>This syndrome, read as a binary number, is the position of the wrong bit.</b> Flip '+ch3b_lk('bit 7','p:7')+' and the word is repaired. Syndrome 0000 means no error.</p>'+
  '<p>Press any bit and watch the syndrome follow. Two wrong bits mix their alarms and point at a third, innocent one, or at a position that does not exist: this code repairs one error, not two. The drill in Practice has new words for it.</p>',
 b:'<div id="ch3b-hrx"></div>',after:'ch3b_hrx',
 key:'Read the failed checks as P8 P4 P2 P1. The number is the position to flip.'},

{id:'check-hamming',s:7,t:'Check · Hamming code',h:'Which bit is flipped?',
 q:'<p>An 11-bit Hamming codeword arrives. Positions are numbered from the right, starting at 1. The checks give P8 = 1, P4 = 0, P2 = 1, P1 = 0. What does the receiver do?</p>',
 o:['Flip the bits at positions 8 and 2','Flip the bit at position 5','Flip the 10th bit counted from the left','Flip the 2nd bit counted from the left'],a:3,
 why:'P8 P4 P2 P1 = 1010, which is 10. Position 10 from the right is the 2nd bit from the left in an 11-bit word.',
 miss:{0:{why:'The failing checks name groups, not wrong bits. Their numbers add up to one position: 8 + 2 = 10.',tag:'ham-flips-parity'},1:{why:'That reads the checks backwards, as P1 P2 P4 P8 = 0101. P8 is the leftmost digit.',tag:'ham-syndrome-order'},2:{why:'Position 1 is on the right. The 10th bit from the left is position 2.',tag:'ham-count-side'}},
 hint:'Write the results with P8 first and read a binary number.',src:ch3b_S},

{id:'compare',s:7,t:'Hamming code',h:'The same damage against four methods',
 idea:'<p>Protect the same nine data bits, '+ch3b_b('101101011')+', in four ways and damage the same data bits each time.</p>'+
  '<p>With two wrong bits next to each other, '+ch3b_lk('parity','meth:1')+' sees an even count and accepts. The rows and columns of '+ch3b_lk('two-dimensional parity','meth:2')+' and the division of '+ch3b_lk('the CRC','meth:3')+' both notice. '+ch3b_lk('The Hamming code','meth:4')+' was built for one wrong bit, and here it cannot repair the word.</p>'+
  '<p>Now choose the pattern '+ch3b_b('10011')+', which is the CRC\'s own divisor. The CRC misses it, and the single parity bit catches it, because three is odd.</p>'+
  '<p><b>No method catches everything. You choose which errors must not pass, and pay for it in redundant bits.</b></p>',
 b:'<div id="ch3b-cmp"></div>',after:'ch3b_cmp',
 key:'Parity costs 1 bit and misses pairs; a CRC costs r bits and stops bursts; a Hamming code repairs one bit.'},

{id:'finish',s:7,t:'Finish',finish:true}
);
