/* ICS 343 Chapter 3A: Framing and flow control. Plan: STORY.md. One link, one frame, and data that can look like anything.
   Figures: systems/net-small (stuffing strips), systems/net-time (Stop-and-Wait), the rest in widgets.js. Slide ids never change. */
var LESSON={name:'Framing and flow control: one frame over one link',
  sections:['Start','One link at a time','Where a frame ends','A slow receiver'],
  keyPoints:[
   'Say each answer aloud before you open it.',
   '<details class="ch3a-why"><summary>Why does the photo get a new frame at every router?</summary>The next link may be of another kind with its own frame format. The datagram inside stays the same: five links, five frames.</details>',
   '<details class="ch3a-why"><summary>Which links need MAC, and which only DLC?</summary>Every link needs DLC: frames, errors, speed. Only a shared (broadcast) link also needs MAC, to decide whose turn it is.</details>',
   '<details class="ch3a-why"><summary>Why not send the photo as one frame?</summary>One wrong bit costs the whole frame it is in. Small frames make that cheap.</details>',
   '<details class="ch3a-why"><summary>How does the receiver find the end of a frame?</summary>Fixed size: it counts. Variable size: a flag stands at both ends.</details>',
   '<details class="ch3a-why"><summary>What if the data contains the flag?</summary>Bytes: one escape before every flag and every escape in the data; the receiver drops an escape and keeps the next byte, whatever it is. Bits: a 0 after every five 1s, whatever comes next, then count from the start. The flag is 01111110.</details>',
   '<details class="ch3a-why"><summary>What if the neighbor is slow, or the frame or its ACK is lost?</summary>Stop-and-Wait: one frame, then wait for its ACK. If the timer runs out, the same frame goes again. After a lost ACK the receiver gets a copy, drops it, and sends the ACK again.</details>'],
  reading:'Data Communications and Networking with TCP/IP Protocol Suite, 6th edition: sections 3.1 and 3.2.1'};

/* ---------- helpers: notation tokens, terms, linked words, beats ---------- */
function ch3a_n(k,h,ln){return '<span class="nt" data-k="'+k+'"'+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function ch3a_bt(h,ln){return ch3a_n('bits',h,ln)}
function ch3a_s(h,ln){return ch3a_n('sym',h,ln)}
function ch3a_lk(h,ln){return '<span class="lk" data-ln="'+ln+'">'+h+'</span>'}
function ch3a_tm(h,t,ln){return '<span class="'+(ln?'lk ':'')+'tm" data-t="'+(t||h)+'"'+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function ch3a_p(){return [].map.call(arguments,function(h){return '<p>'+h+'</p>'}).join('')}
function ch3a_beats(L){return '<ol class="beats">'+L.map(function(b){return '<li class="beat"'+(b.show?' data-show="'+b.show+'"':'')+'><p class="bt">'+b.t+'</p><div class="bb"><p>'+b.p+'</p></div></li>'}).join('')+'</ol>'}
function ch3a_fig(id){return '<div id="ch3a-'+id+'"></div>'}

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'ICS 343 · Chapter 3A',h:'Framing and flow control: where one frame ends and the next begins',hero:true,
 idea:ch3a_p('You can now find a route from one network to another. Follow a photo along that route and look at a single step of it: one router, one wire, the next router.',
  'On that wire there is only a long row of bits. The neighbor has to find where one piece ends and the next begins, and the photo may contain any bits at all, even the ones chosen to mean "the end".',
  '<b>This chapter is about that one step: cutting the stream into pieces that can always be told apart, and not sending them faster than the neighbor can take them.</b>'),
 key:'One link, two questions: where does a piece end, and is the other side ready for the next one?'},

/* ===================== 1 One link at a time ===================== */
{id:'one-hop',s:1,t:'One link at a time',h:'A route is a row of separate links',
 idea:ch3a_p('Alice sends data to Bob. Routing has chosen the way: through '+ch3a_lk('four routers','n:R2 n:R4 n:R5 n:R7')+'. To talk about a single step of that way we need two words. Every host or router on it is a '+ch3a_tm('node','node (network)')+', and whatever joins two neighboring nodes, a single cable or a whole local network, is one '+ch3a_tm('link','link (network)')+'. Count them in the figure: six nodes in a row are joined by '+ch3a_lk('five links','lnk')+'.',
  'The network layer, the one that does the routing, thinks '+ch3a_lk('end to end','e2e')+': it cares that the data gets from Alice to Bob, not how each step is made.',
  'Each step is the work of the layer just below it. Recall the five layers from the bottom up: physical, data link, network, transport, application. The '+ch3a_tm('data-link layer')+' is the second. <b>It carries data node to node, over one link, and then its job is done.</b> So this trip uses five data-link connections, one per link. That is also why a router has a data-link layer on each side: one for the link a packet comes in on, one for the link it leaves by.')+
  '<p>The physical layer, at the bottom, also works from one node to the next, but it only turns bits into signals and back and knows nothing about where a packet starts. Packing a packet into a unit with the addresses of the two ends of the link in its header, called a frame, is the data-link layer\'s work. The next slide looks at that frame.</p>',
 b:ch3a_fig('path'),after:'ch3a_path',
 key:'The network layer works end to end, the data-link layer node to node: six nodes, five links.'},

{id:'new-frame',s:1,t:'One link at a time',h:'The same packet, a new envelope on every link',
 idea:ch3a_p('The packet that the network layer hands down is a '+ch3a_lk('datagram','dg')+'. Before it goes onto the wire, the data-link layer puts it in an envelope: some bytes in front, the '+ch3a_lk('header','hd')+', and some behind, the '+ch3a_lk('trailer','tr')+', which hold a check for errors. The whole package is called a '+ch3a_tm('frame')+', and the wrapping '+ch3a_tm('encapsulation')+'.',
  'At the router the envelope has served its purpose. The router opens it, takes out the datagram, chooses the next link, and wraps the same datagram in a new frame.',
  'Why not simply pass the old frame on? Because the next link may be of another kind. The first may be an office network, the second a long fiber line, and each has its own frame format. <b>The datagram travels from Alice to Bob. A frame travels over one link.</b>'),
 b:ch3a_fig('wrap'),after:'ch3a_wrap',
 key:'Every router unwraps the datagram and wraps it again for the next link. The frame is new, the datagram is the same.'},

{id:'two-links',s:1,t:'One link at a time',h:'A private line or a shared room',
 idea:ch3a_p('Two friends talk on old home phones. The line between them carries only their call. This is a '+ch3a_tm('point-to-point link')+': it belongs to two devices, and they use all of it.',
  'The same friends talk on cell phones. Now the air carries their call and those of everybody around them. This is a '+ch3a_tm('broadcast link')+': many devices share it, and each pair gets only part of it.',
  'On both kinds the data must be put in frames and checked for errors. So the data-link layer is split into two halves, called sublayers. The common work is done by '+ch3a_tm('data-link control (DLC)','DLC','dlc')+'. On a shared link two devices may also talk at once. Deciding whose turn it is belongs to the other sublayer, '+ch3a_tm('media access control (MAC)','MAC sublayer','mac')+'. <b>A point-to-point link has no MAC: nobody else is there.</b>',
  'DLC sits on top of MAC, as in the figure. This chapter stays with DLC.'),
 b:ch3a_fig('layers'),after:'ch3a_layers',
 key:'DLC: what every link needs. MAC: whose turn it is, needed on broadcast links only.'},

{id:'check-links',s:1,t:'Check · Kinds of links',h:'Which link needs MAC?',
 q:'<p>Four links are set up. Which one needs a MAC sublayer?</p>',
 o:['A leased line that joins two routers and carries very heavy traffic','An old hub with six PCs, where every PC hears every frame','A fiber cable between two routers in different buildings','A home line to an Internet provider, used by one modem'],a:1,
 why:'Six PCs share one medium through the hub, so somebody has to decide who sends. The other three links have exactly two ends.',
 miss:{0:{why:'Heavy traffic does not make a link shared. Only two routers are on it, so nobody competes.',tag:'traffic-vs-sharing'},2:{why:'A long cable is still a cable between two devices. Length has nothing to do with sharing.',tag:'p2p-vs-broadcast'},3:{why:'The home may hold many devices, but this line has one modem at one end and the provider at the other.',tag:'p2p-vs-broadcast'}},
 hint:'Count the devices that can send on the link itself.',src:'deck ch3-m1 s8, s9'},

/* ===================== 2 Where a frame ends ===================== */
{id:'why-frames',s:2,t:'Where a frame ends',h:'One wrong bit, and how much goes again',
 idea:ch3a_p('A 20 MB photo could travel as one enormous frame. Suppose noise on the wire flips a single bit of it, somewhere in the middle.',
  'The check in the trailer tells the receiver that a frame is damaged, but usually not where. All it can do is throw the frame away and get it again. With '+ch3a_lk('one huge frame','big')+' that means all 20 MB, for one bit.',
  'Cut the photo into '+ch3a_lk('many small frames','small')+' and the same flipped bit spoils just one of them. Only that one goes again. <b>An error costs the frame it falls in, so frames are kept small.</b>',
  'Small frames also give the receiver a chance to say "wait" in between. But now the wire carries one frame after another, and the receiver has to see where each one stops.'),
 b:ch3a_fig('cost'),after:'ch3a_cost',
 key:'A damaged frame is sent again as a whole. Small frames make that cheap.'},

{id:'where-ends',s:2,t:'Where a frame ends',h:'Count the bytes, or mark the ends',
 idea:ch3a_p('If every frame has the same size, the receiver only has to count. A network technology called '+ch3a_tm('ATM')+' works this way: each of its small frames, called '+ch3a_tm('cells','cell')+', is '+ch3a_lk('5 bytes of header and 48 bytes of data','fixed')+'. After 53 bytes the next cell begins. <b>The size itself is the border.</b>',
  'Most networks let frames vary, because packets do. One may have 80 bytes and the next 1500. Counting no longer helps, since the receiver does not know what to count to.',
  'So the sender marks the border. It puts a special pattern, the '+ch3a_tm('flag','flag','flag')+', in front of the frame and behind it. The receiver reads along and looks for flags: one opens a frame, the next one closes it.',
  'That works as long as the pattern appears nowhere else.'),
 b:ch3a_fig('sizes'),after:'ch3a_sizes',
 key:'Fixed size: count. Variable size: a flag at both ends.'},

{id:'byte-flag',s:2,t:'Where a frame ends',h:'When the photo contains the flag',
 idea:ch3a_p('Early networks carried text, and text is made of characters of 8 bits. Frames were built from whole characters too: '+ch3a_tm('character-oriented framing')+'. The flag was one byte that never occurs in text.',
  'Then people sent photos. In a photo any byte can occur, also the flag byte. In the figure '+ch3a_s('F','cut')+' is the flag byte and '+ch3a_s('D','dat')+' is any ordinary byte. The receiver meets the '+ch3a_lk('F inside the data','cut')+' and takes it for the end of the frame. The rest of the photo is lost.',
  'The cure is a warning in front of it: a second special byte, the '+ch3a_tm('escape','escape byte','esc')+', written '+ch3a_s('E','esc')+'. It means: <b>the next byte is data, whatever it looks like.</b> Press "With an escape". The sender adds the escape, the receiver removes it, and the photo arrives whole.'),
 b:ch3a_fig('cut'),after:'ch3a_cut',
 key:'An escape byte before a flag in the data says: this one is not the end.'},

{id:'byte-work',s:2,t:'Where a frame ends',h:'Byte stuffing, worked on paper',
 idea:ch3a_beats([
  {t:'The escape can be data too',show:'data',p:'A photo can also contain the byte E itself. If it is sent as it is, the receiver takes it for a warning and drops it. So an E in the data needs a warning as well. <b>Rule: one extra E before every F and every E in the data.</b> This is '+ch3a_tm('byte stuffing')+'.'},
  {t:'Mark the special bytes',show:'data',p:'Take '+ch3a_lk('the 12 bytes','data')+' D E D D F D D E E D F D. Go through them and underline each E and F: E, F, E, E, F. That is five.'},
  {t:'Write the line',show:'sent extra',p:'Copy the bytes again and write an '+ch3a_lk('extra E','extra')+' in front of each underlined one. Two E in a row become four, because each has its own warning.'},
  {t:'Check the length',show:'sent',p:'12 bytes and 5 extra ones make 17. If your line has another length, one is missing or too many. Tap a byte in the figure to try other data. Practice has a problem set that stuffs and undoes a new frame.'}]),
 b:ch3a_fig('bytes'),after:'ch3a_bytes',
 key:'One extra E for every E and every F in the data: 12 + 5 = 17 bytes.'},

{id:'four-cases',s:2,t:'Where a frame ends',h:'Four short cases, and the one that fools people',
 idea:ch3a_p('The rule for escape bytes is short, and it still costs many students a mark. A and B are ordinary bytes, F is the flag and E is the escape. Four small pieces of data show everything that can happen. In each one, read from the left and ask about every byte: is it an F or an E? If yes, write an extra E in front of it.',
  '<b>A F B.</b> The F needs a warning: A E F B. One extra byte.',
  '<b>A E B.</b> The E needs a warning too: A E E B. One extra byte.',
  '<b>A E F B.</b> Here people stop too early. It looks as if the F already has its warning. But this E is <i>data</i>, part of the photo. So the E gets its own warning, and the F gets its own: A E E E F B. Two extra bytes.',
  '<b>A E E B.</b> Two data bytes, two warnings: A E E E E B. Two extra bytes.'),
 b:'<table class="plain"><tr><th>Data</th><th>On the link</th><th>Extra</th></tr><tr><td>A F B</td><td>A <b>E</b> F B</td><td>1</td></tr><tr><td>A E B</td><td>A <b>E</b> E B</td><td>1</td></tr><tr><td>A E F B</td><td>A <b>E</b> E <b>E</b> F B</td><td>2</td></tr><tr><td>A E E B</td><td>A <b>E</b> E <b>E</b> E B</td><td>2</td></tr></table>',
 key:'One extra E for each F and each E of the data. An E in the data never counts as a warning.'},

{id:'byte-undo',s:2,t:'Where a frame ends',h:'Reading it back, from the left',
 idea:ch3a_p('Now be the receiver. Between the flags arrive the bytes '+ch3a_lk('D E E E F D','sent')+'. Three E stand in a row. Which of them are warnings?',
  'You cannot tell by looking at the middle one alone. Start at the left and follow one rule: <b>when you meet an E, drop it and keep the next byte, without judging it.</b>',
  'D is kept. Then comes an E: drop it and keep the byte after it, which is an E and is data. Go on behind that pair. Another E: drop it and keep the F. Last comes a D. The data is '+ch3a_lk('D E F D','back')+'.',
  'This is called unstuffing. The receiver never confuses the two kinds of E, because a byte behind a warning is used up together with it. And an F with no warning in front can only be the real end.'),
 b:ch3a_fig('undo'),after:'ch3a_undo',
 key:'Unstuff from the left: drop an E, keep the next byte, go on behind it.'},

{id:'check-bytes',"s":2,"t":"Check · Byte stuffing","h":"Stuff these bytes yourself","q":"<p>The data is F E D E. E is the escape byte and F the flag. Write what stands between the two flags.</p>","kind":"np-grid","a":{"rows":[[{"head":"Between the flags"},{"a":"E F E E D E E","norm":"text","w":18,"slips":{"E F E D E":{"why":"An E in the data needs an E in front of it as well.","tag":"escape-not-stuffed"},"F E D E":{"why":"Nothing is marked yet.","tag":"nothing-stuffed"},"E F E E E D E E":{"why":"The D needs no mark.","tag":"stuffed-plain"}}}],[{"head":"Bytes between the flags"},{"a":"7","norm":"num","slips":{"4":{"why":"That is the data alone.","tag":"nothing-stuffed"},"9":{"why":"The flags are not between the flags.","tag":"flags-counted"}}}]]},"why":"Each F and each E of the data gets an E in front: E F, E E, D, E E. That is 4 + 3 = 7 bytes.","hint":"Which bytes of the data could the receiver misread?","src":"Generated"},

{id:'bit-flag',s:2,t:'Where a frame ends',h:'A flag made of bits',
 idea:ch3a_p('Sound, video and modern text are not made of 8-bit characters. Unicode, the standard that covers every alphabet, also has characters of 16 and 32 bits. So newer protocols treat the data as a plain row of bits: '+ch3a_tm('bit-oriented framing')+'.',
  'The flag is then a pattern of bits, '+ch3a_bt('01111110','flag')+': a 0, six 1s, a 0. And the old problem is back, since the data can contain these eight bits too.',
  'Here one extra bit is enough. <b>After five 1s in a row in the data, the sender always adds a 0.</b> Then six 1s in a row never occur there, and only a real flag has them. The data '+ch3a_bt('01111110','data')+' leaves as '+ch3a_bt('011111<b>0</b>10','sent')+'.',
  'This is '+ch3a_tm('bit stuffing')+'. The flags themselves are not stuffed. Why not use it in character-oriented frames too? One extra bit would shift every character behind it.'),
 b:ch3a_fig('flagbits'),after:'ch3a_flagbits',
 key:'Flag 01111110. A 0 after every five 1s keeps six 1s out of the data.'},

{id:'bit-work',s:2,t:'Where a frame ends',h:'Bit stuffing, worked on paper',
 idea:ch3a_beats([
  {t:'Count the 1s',show:'data',p:'The data has 40 bits. Walk along it and count the 1s in a row. Any 0 sets the count back to nothing. The small numbers in the figure are this count.'},
  {t:'At five, add a 0',show:'extra',p:'The moment the count reaches 5, write an '+ch3a_lk('extra 0','extra')+' and start counting again. <b>Do not look at the next bit first.</b> The first run has seven 1s and gets one extra 0, after its fifth 1.'},
  {t:'Also when a 0 follows',show:'extra',p:'The second run has exactly five 1s, and a 0 comes next anyway. It still gets its extra 0. The receiver removes a 0 after every five 1s. Had the sender skipped it, a real bit of data would be removed.'},
  {t:'Long runs get more than one',show:'sent',p:'In the run of eleven 1s the count reaches five twice, so two zeros are added. Four in all: 40 + 4 = 44 bits. The framing drill in Practice gives you new bits for this as often as you like.'}])+
  '<p>The receiver undoes it with the same count, from the left. After five 1s in a row it drops the next bit without looking at it, because the sender always put a 0 there, and then counts from nothing again. Try it on the 22 bits 0111110111110101111100. A 0, then five 1s: drop the 0 behind them. Five 1s again: drop the next 0. Then come a 1, a 0 and five more 1s: drop that 0 too. The last bit is a 0 with the count back at nothing, so it is data and stays. Three bits were dropped, and 22 − 3 = 19 bits of data go up: 0111111111110111110.</p>',
 b:ch3a_fig('bits'),after:'ch3a_bits',
 key:'Count to five, add a 0, count from the start again: 40 + 4 = 44 bits.'},

{id:'check-bits',s:2,t:'Check · Bit stuffing',h:'Undo the stuffing',
 q:'<p>Between two flags a receiver finds <b>0111110111110001</b>. Which data does it hand up?</p>',
 o:['0111110111110001','01111111111001','0111111111100001','01111101111101'],a:1,
 why:'After the first five 1s the 0 is removed, after the next five 1s the 0 is removed: 16 − 2 = 14 bits.',
 miss:{0:{why:'Nothing was removed. Every 0 that follows five 1s was added by the sender and has to go.',tag:'unstuff-skipped'},2:{why:'That only moves a 0 to the end of the run. A stuffed bit is removed, so the result is shorter: 14 bits.',tag:'unstuff-count'},3:{why:'That removes two bits in other places. The added bits sit right after five 1s.',tag:'unstuff-position'}},
 hint:'Count the 1s. At five, strike out the next 0 and start counting again.',src:'deck ch3-m1 s18'},

/* ===================== 3 A slow receiver ===================== */
{id:'flow-error',s:3,t:'A slow receiver',h:'Perfect frames, and no room for them',
 idea:ch3a_p('The receiver now finds every border. But it also has to check each frame, unwrap it and hand the datagram up, and meanwhile the next frames keep coming. They wait in a small piece of memory, a '+ch3a_tm('buffer','buffer','buf')+'. If '+ch3a_lk('the sending node','send')+' is faster for long enough, the buffer is full and good frames are thrown away.',
  'So the receiver must be able to '+ch3a_lk('slow the sender down','back')+'. Doing that is called '+ch3a_tm('flow control')+'. <b>Flow control protects the receiver\'s speed and memory.</b>',
  'A second problem looks similar from outside. A frame can be lost or damaged by noise on the way, however fast the receiver is. Noticing that and sending the frame again is '+ch3a_tm('error control')+'. The data-link layer does it by itself, without asking the layers above, and calls it '+ch3a_tm('automatic repeat request (ARQ)','ARQ')+'.'),
 b:ch3a_fig('flow'),after:'ch3a_flow',
 key:'Flow control: the receiver is too slow. Error control: the frame was lost or damaged.'},

{id:'stop-wait',s:3,t:'A slow receiver',h:'One frame, then wait',
 idea:ch3a_p('The simplest way to never flood the receiver: send one frame and stop. The receiver takes its time. When it is ready for more, it answers with a very short frame, an '+ch3a_tm('acknowledgment (ACK)','ACK','ack')+'. Only then does the sender send the next one. This is '+ch3a_tm('Stop-and-Wait')+'.',
  'Play the figure. It is the same kind of drawing that was used for delays: each side has its own vertical line, and time runs down the page. '+ch3a_lk('The frame','sent')+' slopes to the right while it travels, '+ch3a_lk('the ACK','ack')+' slopes back. From the end of the frame until the ACK is in, '+ch3a_lk('the sender is idle','wait')+'.',
  '<b>At any moment at most one frame is on its way, so a buffer for one frame is enough.</b> The price is the waiting: on a long link the sender sits idle for a whole trip there and back, for every single frame.'),
 b:ch3a_fig('saw'),after:'ch3a_saw',
 key:'Stop-and-Wait: send one frame, stop, wait for its ACK, then send the next.'},

{id:'lost-frames',s:3,t:'A slow receiver',h:'When the ACK never comes',
 idea:ch3a_p('What if '+ch3a_lk('the frame is lost','sent')+' on the way? The receiver does not know that it should have got something, so it says nothing. The sender would wait forever.',
  'So the sender starts '+ch3a_lk('a timer','timer')+' with every frame and keeps a copy. If the time runs out without an ACK, it sends '+ch3a_lk('the same frame again','again')+'. A damaged frame ends the same way: the receiver sees that the check in the trailer fails, drops the frame and stays silent.',
  'Now press "ACK lost" and play it. The frame did arrive, only the answer disappeared. <b>The sender cannot see the difference, so it sends again</b>, and the receiver gets '+ch3a_lk('a copy','dup')+' of what it already has. It must recognize the copy (frames can carry a number for that), drop it, and send the ACK once more.',
  'How can a check at the end of a frame notice one flipped bit? That is the next chapter.'),
 b:ch3a_fig('loss'),after:'ch3a_loss',
 key:'No ACK before the timer runs out: send the same frame again. After a lost ACK the receiver gets a copy.'},

{id:'check-loss',s:3,t:'Check · Stop-and-Wait',h:'Silence on the line',
 q:'<p>A sender using Stop-and-Wait sends a frame. Its timer runs out and no ACK has come. What does the sender know?</p>',
 o:['That the frame was lost, so the receiver has nothing','That the receiver is too slow, so it must send smaller frames','That the frame arrived with an error and was dropped','Only that no ACK came, so it sends the same frame again'],a:3,
 why:'A lost frame, a damaged frame and a lost ACK all look the same from the sender\'s side: silence. Sending the frame again is right in all three cases.',
 miss:{0:{why:'It may have been lost. But if only the ACK was lost, the receiver already has the frame.',tag:'timeout-means-lost'},1:{why:'Waiting for the ACK already takes care of a slow receiver. The timer is there for loss.',tag:'flow-vs-error'},2:{why:'That is one possibility of three. The receiver sends no message that tells them apart.',tag:'timeout-means-lost'}},
 hint:'List everything that could have gone wrong between sending the frame and hearing the ACK.',src:'deck ch3-m1 s22'},

{id:'finish',s:3,t:'Finish',finish:true}
);
