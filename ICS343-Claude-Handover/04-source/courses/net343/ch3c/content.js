/* ICS 343 Chapter 3C: Sharing the channel. Plan: STORY.md. Many stations, one medium: compete, take turns, or get a channel of your own.
   Figures: systems/net-time (lanes, vulnerable time, S against G, cable diagrams), systems/net-small (CDMA), the rest in widgets.js. Slide ids never change. */
var LESSON={name:'Sharing the channel: compete, take turns, or split it',
  sections:['Start','Send when you like','Listen first','Ask first','A channel of your own'],
  keyPoints:[
   'Say each answer aloud before you open it.',
   '<details class="ch3c-why"><summary>When is a frame in danger?</summary>In its vulnerable time: pure ALOHA 2 × T<sub>fr</sub>, slotted ALOHA T<sub>fr</sub>, CSMA T<sub>p</sub>.</details>',
   '<details class="ch3c-why"><summary>How much gets through in ALOHA?</summary>S = G × e<sup>−2G</sup>, at most 0.184 at G = 1/2. Slotted: S = G × e<sup>−G</sup>, at most 0.368 at G = 1. Survivors per second = S × (frame times per second).</details>',
   '<details class="ch3c-why"><summary>Why wait a random time after a collision?</summary>Otherwise both come back together. After the K-th failure, R is random from 0 to 2<sup>K</sup> − 1. Wait R × T<sub>p</sub> or R × T<sub>fr</sub>. Give up after 15.</details>',
   '<details class="ch3c-why"><summary>The line is busy. What are the three ways to wait?</summary>1-persistent keeps listening, nonpersistent comes back after a random time, p-persistent decides slot by slot.</details>',
   '<details class="ch3c-why"><summary>Why must a CSMA/CD frame not be too short?</summary>News of a collision can take 2 × T<sub>p</sub>, and the sender must still be sending then. Minimum frame = rate × 2 × T<sub>p</sub>.</details>',
   '<details class="ch3c-why"><summary>Why does a wireless LAN avoid instead of detect?</summary>In the air a sender cannot hear a collision. CSMA/CA: gap, random slots, RTS, CTS, data, ACK.</details>',
   '<details class="ch3c-why"><summary>Who gives the permission in controlled access?</summary>Reservation: the minislot of the round. Polling: the primary. Token passing: the token. Nothing collides.</details>',
   '<details class="ch3c-why"><summary>How do all stations send at once in CDMA?</summary>FDMA has its own band, TDMA its own time slot, CDMA its own code. 1 is +1, 0 is −1, silence 0. Add d × chips of all stations. To read one, multiply by its chips, add up, divide by the number of chips: the others cancel.</details>'],
  reading:'Data Communications and Networking with TCP/IP Protocol Suite, 6th edition: section 3.3'};

/* ---------- helpers: notation tokens, terms, linked words, beats ---------- */
function ch3c_n(k,h,ln){return '<span class="nt" data-k="'+k+'"'+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function ch3c_s(h,ln){return ch3c_n('sym',h,ln)}
function ch3c_f(h){return ch3c_n('pred',h)}
function ch3c_v(h,ln){return ch3c_n('val',h,ln)}
var ch3c_Tf=ch3c_s('T<sub>fr</sub>'),ch3c_Tp=ch3c_s('T<sub>p</sub>'),ch3c_TB=ch3c_s('T<sub>B</sub>'),ch3c_G=ch3c_s('G'),ch3c_S=ch3c_s('S');
function ch3c_k(h){return h.replace(/T<sub>(fr|p|B)<\/sub>/g,function(x){return ch3c_s(x)})}
function ch3c_c(i,ln){return ch3c_s('c<sub>'+i+'</sub>',ln)}
function ch3c_lk(h,ln){return '<span class="lk" data-ln="'+ln+'">'+h+'</span>'}
function ch3c_tm(h,t,ln){return '<span class="'+(ln?'lk ':'')+'tm" data-t="'+(t||h)+'"'+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function ch3c_disp(h){return '<p class="nt-disp">'+h+'</p>'}
function ch3c_p(){return [].map.call(arguments,function(h){return /^<p/.test(h)?h:'<p>'+h+'</p>'}).join('')}
function ch3c_beats(L){return '<ol class="beats">'+L.map(function(b){return '<li class="beat"'+(b.show?' data-show="'+b.show+'"':'')+(b.press?' data-press="'+b.press+'"':'')+'><p class="bt">'+b.t+'</p><div class="bb">'+(/^<p/.test(b.p)?b.p:'<p>'+b.p+'</p>')+'</div></li>'}).join('')+'</ol>'}
function ch3c_fig(id){return '<div id="ch3c-'+id+'"></div>'}

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'ICS 343 · Chapter 3C',h:'Sharing the channel',hero:true,
 idea:ch3c_p('Frames are cut correctly now, and a damaged one is noticed. All of that assumed one sender at one end of the wire and one receiver at the other.',
  'Put twenty phones in one room. They share the same air. If two of them send at the same moment, the signals mix and neither message can be read.',
  '<b>This chapter is about one question: when many stations share one channel, who may send, and when?</b>',
  'People solved it in three ways. They let the stations compete, they made them take turns, or they split the channel so that nobody meets.'),
 key:'One channel, many stations. Compete, take turns, or split it.'},

/* ===================== 1 Send when you like ===================== */
{id:'shared-room',s:1,t:'Send when you like',h:'The rules of a meeting',
 idea:ch3c_p('A shared link works like a meeting. Everyone may speak, but two people must not speak at once. On a link, two signals at the same time are a '+ch3c_tm('collision')+': both frames are destroyed. Everything that sends on the link, a computer or a phone, is called a station.',
  'The rules that prevent this are called '+ch3c_tm('multiple-access protocols','multiple access')+', and they live in the MAC half of the data-link layer.',
  'In the '+ch3c_lk('first family','fam:r')+', '+ch3c_tm('random access')+', each station decides alone when to send. Collisions happen and have to be repaired. In the '+ch3c_lk('second','fam:c')+', '+ch3c_tm('controlled access')+', a station sends only after it got permission. In the '+ch3c_lk('third','fam:s')+', '+ch3c_tm('channelization')+', each station has a part of the channel for itself.',
  '<b>Only in the first family can frames collide</b>, and most of this chapter is about making that rare.'),
 b:ch3c_fig('tree'),after:'ch3c_tree',
 key:'Random access competes, controlled access asks first, channelization splits the channel.'},

{id:'pure-aloha',s:1,t:'Send when you like',h:'Just send, and see what happens',
 idea:ch3c_p('In 1970 the University of Hawaii had to connect its islands by radio. Its first protocol, '+ch3c_tm('ALOHA','pure ALOHA')+', has the simplest rule possible: <b>a station that has a frame sends it at once.</b>',
  'The figure shows four stations sharing one radio channel, with two frames each. Look straight up and down: where two bars stand above each other in time, the frames overlap. Even one shared bit is enough to destroy both. Of eight frames, '+ch3c_lk('two get through','alive')+'.',
  'A station cannot see the collision. It waits for an acknowledgment from the receiver. If none arrives, it assumes the frame was lost and sends it again.',
  'This first version is called pure ALOHA. Two questions are open: when exactly to send again, and how bad this really is.'),
 b:ch3c_fig('eight'),after:'ch3c_eight',
 key:'Pure ALOHA: send at any time. Any overlap, even one bit, destroys both frames.'},

{id:'backoff',s:1,t:'Send when you like',h:'Do not come back at the same time',
 idea:ch3c_p('Two frames have just collided, and neither station knows it yet. In ALOHA a station learns that its frame was lost only because the ACK, the receiver\'s short "got it" reply, does not come. So how long should it wait for that reply? The frame must travel to the receiver and the ACK must travel back, and in the worst case the receiver is the farthest station. So the station waits '+ch3c_v('2 ×')+' '+ch3c_Tp+', where '+ch3c_Tp+', the propagation delay, is the time a signal needs between the two most distant stations.',
  'Take a radio network whose farthest stations are 600 km apart. Radio travels at 3 × 10<sup>8</sup> m/s, so '+ch3c_Tp+' = 600,000 ÷ (3 × 10<sup>8</sup>) s = 0.002 s = 2 ms, and the wait for the ACK is 2 × 2 = 4 ms.',
  'No ACK comes. If both stations now sent again at once, they would collide again, and again, forever. Each must wait a different time, and neither can know what the other picks, so each picks at random. This extra wait is the '+ch3c_tm('backoff','backoff')+' time '+ch3c_TB+'. The station counts its failed attempts in '+ch3c_s('K','k')+', picks a random whole number '+ch3c_s('R','r')+' from 0 to '+ch3c_f('2<sup>K</sup> − 1')+', and waits that many steps of '+ch3c_Tp+':',
  ch3c_disp(ch3c_f('T<sub>B</sub> = R × T<sub>p</sub>')),
  'Why a range that grows? The range decides how often the two stations draw the same number and meet again. After the first failure '+ch3c_s('R','r')+' is 0 or 1, so a tie comes 1 time in 2. After the second failure '+ch3c_s('R','r:2')+' is 0, 1, 2 or 3, and with '+ch3c_Tp+' = 2 ms the wait is '+ch3c_lk('0, 2, 4 or 6 ms','k:2')+': a tie comes only 1 time in 4. After the third, 1 time in 8. <b>Each failure doubles the choices</b>, so the more crowded the channel has proved to be, the further apart the stations spread. After 15 attempts a station gives up.'),
 b:ch3c_fig('back'),after:'ch3c_back',
 key:ch3c_k('Wait 2 × T<sub>p</sub> for the ACK. After failure K: R random from 0 to 2<sup>K</sup> − 1, wait R × T<sub>p</sub>. At most 15 attempts.')},

{id:'step-backoff',"s":1,"t":"Check · Backoff","h":"How long does it wait?","q":"<p>In an ALOHA network T<sub>p</sub> is 2 ms. A station’s frame has just failed for the third time.</p>","kind":"np-grid","a":{"rows":[[{"head":"Largest number it can draw"},{"a":"7","norm":"num","slips":{"3":{"why":"The range doubles with each failure: 2³ − 1.","tag":"backoff-linear"},"6":{"why":"The range is 2³ − 1, not 2 × 3.","tag":"backoff-linear"},"8":{"why":"The range starts at 0, so it ends at 2³ − 1.","tag":"backoff-range"}}}],[{"head":"It draws 5. Waiting time in ms"},{"a":"10","norm":"num","slips":{"5":{"why":"The number counts steps of T<sub>p</sub>, not milliseconds.","tag":"backoff-no-unit"},"30":{"why":"The failures set the range only. They are not multiplied in.","tag":"backoff-times-k"}}}]]},"why":"After 3 failures R runs from 0 to 2³ − 1 = 7. R = 5 means 5 × 2 ms = 10 ms.","hint":"What does the number of failures change: the range, or the wait itself?","src":"Generated"},

{id:'danger-time',s:1,t:'Send when you like',h:'How long is a frame in danger?',
 idea:ch3c_p('To find out how well <span class="tm" data-t="pure ALOHA">ALOHA</span> works, we first need to know how easily a frame is hit. Station '+ch3c_lk('B sends a frame','fb')+' at time t. The frame has 200 bits and the channel carries 200 kbps, so sending it takes 200 / 200,000 s = 1 ms. This is the '+ch3c_tm('frame time','T_fr')+', '+ch3c_Tf+', the transmission delay of one frame.',
  'Whose frame can destroy it? Move '+ch3c_lk('the other frame','fa')+' and look for the overlap. If it starts less than 1 ms before B, it is still on the air when B begins. If it starts in the 1 ms after t, B is still sending. Any other start misses B.',
  'So no other station may start in the 1 ms before B, nor in the 1 ms during B. This stretch is the '+ch3c_tm('vulnerable time','vulnerable time','window')+': <b>in pure ALOHA it is two frame times.</b>',
  ch3c_disp(ch3c_f('vulnerable time = 2 × T<sub>fr</sub>')+' = 2 ms')),
 b:ch3c_fig('danger'),after:'ch3c_danger',
 key:'Pure ALOHA: a frame is in danger for one frame time before its start and one during it.'},

{id:'slotted',s:1,t:'Send when you like',h:'Start on the beat',
 idea:ch3c_p('Half of the danger comes from frames that started a little earlier and are still running. If everybody started only at fixed moments, there would be no "a little earlier".',
  'So cut time into '+ch3c_lk('slots','slot:1 slot:2 slot:3 slot:4 slot:5 slot:6')+', each one '+ch3c_Tf+' long, and let a station start <b>only at the beginning of a slot</b>. A station that gets a frame in the middle waits for the next slot. This is '+ch3c_tm('slotted ALOHA')+'.',
  'A frame from the slot before is finished when ours begins. It can only be hit by a frame that starts in '+ch3c_lk('the same slot','slot:2 slot:3')+'. The vulnerable time is cut in half:',
  ch3c_disp(ch3c_f('vulnerable time = T<sub>fr</sub>')),
  'Collisions have not gone away. In the figure slots 2 and 3 are lost, because two stations picked each of them.'),
 b:ch3c_fig('slots'),after:'ch3c_slots',
 key:ch3c_k('Slotted ALOHA: start only at a slot. Vulnerable time T<sub>fr</sub>, half of pure ALOHA.')},

{id:'quiet-window',s:1,t:'Send when you like',h:'When must everybody else be quiet?',
 idea:ch3c_p('Let us find the <span class="tm" data-t="vulnerable time">vulnerable time</span> for real numbers. Frames have 1000 bits and the channel carries 1 Mbps. Your station starts to send at exactly 10 ms. When may no other station start?',
  'First, how long is a frame on the air? '+ch3c_f('T<sub>fr</sub> = 1000 bits ÷ 1,000,000 bits per second = 0.001 s = 1 ms')+'. So your frame is on the air from 10 ms to 11 ms.',
  '<b>Pure ALOHA.</b> Somebody who started at 9.5 ms is still sending when you begin. Somebody who starts at 10.5 ms begins while you are sending. Both hit you. Only a start before 9 ms or after 11 ms is safe. So the dangerous stretch runs from 9 to 11 ms: <b>2 ms</b>.',
  '<b>Slotted ALOHA.</b> Everybody starts on the beat, at 9, 10 or 11 ms. A frame from 9 ms ends exactly when yours begins. Only another start at 10 ms hits you, so the dangerous stretch is one slot: <b>1 ms</b>.'),
 b:'<table class="plain"><tr><th>Another station starts at</th><th>Pure ALOHA</th><th>Slotted ALOHA</th></tr><tr><td>8.5 ms</td><td>safe: it ends at 9.5 ms</td><td>waits for the slot at 9 ms: safe</td></tr><tr><td>9.5 ms</td><td>hits you until 10.5 ms</td><td>waits for the slot at 10 ms: hits you</td></tr><tr><td>10.5 ms</td><td>hits you from 10.5 ms</td><td>waits for the slot at 11 ms: safe</td></tr><tr><td>11.5 ms</td><td>safe: you ended at 11 ms</td><td>waits for the slot at 12 ms: safe</td></tr></table>',
 key:'Frame time first. Pure: one frame time before and one during. Slotted: only the same slot.'},

{id:'check-danger',s:1,t:'Check · Vulnerable time',h:'Who can hit the frame?',
 q:'<p>Frames last 2 ms in a pure ALOHA network. One station starts sending at 10 ms. Which other start destroys its frame?</p>',
 o:['A start at 7 ms','A start at 13 ms','A start at 8.5 ms','A start at 12.5 ms'],a:2,
 why:'The frame is in danger from starts between 8 ms and 12 ms. A frame that starts at 8.5 ms runs until 10.5 ms and overlaps the first half millisecond.',
 miss:{0:{why:'That frame is finished at 9 ms, before ours begins.',tag:'vulnerable-before'},1:{why:'Ours is finished at 12 ms.',tag:'vulnerable-after'},3:{why:'Ours runs from 10 to 12 ms and is already over.',tag:'vulnerable-after'}},
 hint:'Draw both frames as bars of 2 ms and look for an overlap.',src:'deck ch3-m4 s11, s12'},

{id:'load',s:1,t:'Send when you like',h:'More frames, less traffic',
 idea:ch3c_p('Is ALOHA any good? A fair way to judge it is to ask how much of the channel\'s time carries frames that arrive. We count in frame times ('+ch3c_Tf+', the time to send one frame), so that the answer is the same for a slow channel and a fast one. Two numbers are needed.',
  'The <b>load</b> '+ch3c_G+' is the average number of frames that all stations together start in one frame time, new frames and resent ones alike. The <b>throughput</b> '+ch3c_S+' is the average number of those that get through in one frame time. '+ch3c_S+' can never be more than 1, because one frame time holds at most one whole frame.',
  'How does '+ch3c_S+' change as '+ch3c_G+' grows? With very few frames almost every frame survives, but the channel is silent most of the time, so '+ch3c_S+' is small. With very many frames the channel is never silent, but the frames overlap and destroy each other, so '+ch3c_S+' is small again. Somewhere in between lies a best load. The curve in the figure draws '+ch3c_S+' for every load, from these two formulas (the next page shows where they come from):',
  ch3c_disp('pure: '+ch3c_f('S = G × e<sup>−2G</sup>')+' &emsp; slotted: '+ch3c_f('S = G × e<sup>−G</sup>')),
  'Here e is a fixed number, about 2.718, and your calculator has an e<sup>x</sup> key for it. Move the load in the figure and watch where each curve peaks. <b>At its best, pure ALOHA reaches '+ch3c_S+' = 0.184, at '+ch3c_G+' = ½. Slotted ALOHA reaches 0.368, at '+ch3c_G+' = 1.</b>',
  'In words: even at the best load, pure ALOHA uses only about 18% of the channel\'s time for frames that arrive, and slotted ALOHA about 37%. More than 60% is lost to collisions and silence, and that is why people looked for something better.'),
 b:ch3c_fig('curve'),after:'ch3c_curve',
 key:'G: frames started per frame time. S: frames that get through per frame time. Pure: at most 18.4% at G = ½. Slotted: at most 36.8% at G = 1.'},

{id:'load-why',s:1,t:'Send when you like',h:'Where the ALOHA formulas come from',
 idea:ch3c_p('Of the '+ch3c_G+' frames started in a frame time, how many survive? A frame survives only if no other station starts during its vulnerable time, the stretch in which any other start hits it: two frame times in pure ALOHA, one in slotted ALOHA. So the throughput is the load times the chance of that:',
  ch3c_disp(ch3c_f('S = G × (chance that nobody else starts in the vulnerable time)')),
  'Frames start at random moments, and for random starts like these probability theory gives a ready answer, the Poisson formula. If on average λ frames start in a window, the chance that exactly x start is λˣ × e<sup>−λ</sup> / x!. We need the case where nobody starts, x = 0. Then λ<sup>0</sup> = 1 and 0! = 1, so the chance is simply e<sup>−λ</sup>. You use this result, you do not have to derive it.',
  'What is λ here? On average '+ch3c_G+' frames start in one frame time. The window of pure ALOHA is two frame times, so λ = 2G and the chance of a clean window is e<sup>−2G</sup>. The window of slotted ALOHA is one frame time, so λ = G and the chance is e<sup>−G</sup>. Put each chance into the line above, and you have '+ch3c_f('S = G × e<sup>−2G</sup>')+' and '+ch3c_f('S = G × e<sup>−G</sup>')+'.',
  'What does such a number mean? Take pure ALOHA with '+ch3c_G+' = ½: on average one frame starts in every two frame times. The danger window around a frame is two frame times long, so on average 2 × ½ = 1 other frame would start in it, and the chance that none does is e<sup>−1</sup> = 1 ÷ 2.718 = 0.368. Of the ½ frame started per frame time, the share 0.368 survives: '+ch3c_S+' = ½ × 0.368 = 0.184. Over 100 frame times about 50 frames are sent and about 18 arrive.',
  '<b>So the throughput is always the load times the chance of a clean window, and the only difference between pure and slotted ALOHA is how long that window is.</b>'),
 b:'<table class="plain"><tr><th></th><th>Pure ALOHA</th><th>Slotted ALOHA</th></tr><tr><td>Vulnerable time</td><td>2 frame times</td><td>1 frame time</td></tr><tr><td>Starts expected in it, λ</td><td>2G</td><td>G</td></tr><tr><td>Chance that nobody starts</td><td>e<sup>−2G</sup></td><td>e<sup>−G</sup></td></tr><tr><td>Throughput S</td><td>G × e<sup>−2G</sup></td><td>G × e<sup>−G</sup></td></tr><tr><td>Best</td><td>0.184 at G = ½</td><td>0.368 at G = 1</td></tr></table>',
 key:'S = G × the chance that nobody else starts in the vulnerable time: e<sup>−2G</sup> for pure ALOHA (window 2 frame times), e<sup>−G</sup> for slotted (window 1).'},

{id:'aloha-work',s:1,t:'Send when you like',h:'How many frames get through, on paper',
 idea:ch3c_beats([
  {t:'Frame time',show:'r:tfr',p:'A question usually gives bits and seconds and asks how many frames arrive each second. The formulas work in frame times, so we change to frame times first, and back to seconds at the end. Frames of 200 bits on a channel of 200 kbps. All stations together start 500 frames per second. First the frame time: '+ch3c_Tf+' = 200 / 200,000 s = 1 ms. So one second holds '+ch3c_v('1000')+' frame times.'},
  {t:'Load',show:'r:g',p:'500 frames spread over 1000 frame times: '+ch3c_G+' = 500 / 1000 = ½.'},
  {t:'Throughput',show:'r:s',p:'Pure ALOHA: '+ch3c_S+' = ½ × e<sup>−1</sup> = 0.184. Slotted: '+ch3c_S+' = ½ × e<sup>−½</sup> = 0.303. These are frames per <b>frame time</b>.'},
  {t:'Back to seconds',show:'r:n',p:'One second has 1000 frame times, so 0.184 × 1000 = '+ch3c_v('184')+' frames per second survive in pure ALOHA, and 303 in slotted. <b>Multiply by the 1000 frame times, not by the 500 frames.</b> '},
  {t:'You may also meet the number 92',show:'r:n',p:'The course table multiplies differently: 0.184 × the 500 frames that were sent = 92. It reads 0.184 as "18.4% of the frames sent". But '+ch3c_S+' counts frames per frame time, so 184 is the number that fits the formula.</p><p>For you this means: work out 184. If the answers on the paper offer 92 and not 184, the question follows the course table, so choose 92.'},
  {t:'The best case',show:'c:best',p:'If a question asks for the most frames possible, use 0.184 or 0.368 directly. At 10 Mbps with 1000-bit frames a second has 10,000 frame times: 1840 or 3680 frames.'}]),
 b:ch3c_fig('work'),after:'ch3c_work',
 key:ch3c_k('T<sub>fr</sub>, then G, then S, then S × (frame times per second).')},

{id:'load-change',s:1,t:'Send when you like',h:'The network gets busier. Do more frames arrive?',
 idea:ch3c_p('A pure ALOHA network runs at its best point, '+ch3c_G+' = ½. Then more people join, and '+ch3c_G+' rises to 1. Twice as many frames are sent. Do twice as many get through?',
  'Put both numbers into '+ch3c_f('S = G × e<sup>−2G</sup>')+'. At '+ch3c_G+' = ½ it gives 0.184. At '+ch3c_G+' = 1 it gives 0.135. <b>More frames were sent, and fewer arrived.</b> The extra frames mostly destroyed others.',
  'Now the opposite: people leave, and '+ch3c_G+' falls to ¼. That gives 0.152, again less than 0.184. This time almost nothing collides, but the channel is often empty.',
  'So from the best point, the throughput falls in <i>both</i> directions, for two different reasons: too many collisions on one side, too much silence on the other.'),
 b:'<table class="plain"><tr><th>Load G</th><th>S = G × e<sup>−2G</sup></th><th>What happens on the channel</th></tr><tr><td>¼</td><td>0.152</td><td>few frames, often silent</td></tr><tr><td><b>½</b></td><td><b>0.184</b></td><td>the best point</td></tr><tr><td>1</td><td>0.135</td><td>many frames, many collisions</td></tr></table>',
 key:'Pure ALOHA is best at G = ½. More load or less load both lower the throughput.'},

{id:'stations',s:1,t:'Send when you like',h:'Three stations, one slot',
 idea:ch3c_p('Sometimes the load is not given as '+ch3c_G+'. Instead each station has its own habit. Take <span class="tm" data-t="slotted ALOHA">slotted ALOHA</span>. In every slot A sends with probability 0.2, that is in 2 of 10 slots, B with 0.3 and C with 0.4.',
  'When does '+ch3c_lk('B','row:B')+' succeed? B must send, and both others must stay silent. A is silent with probability 1 − 0.2 = 0.8, C with 1 − 0.4 = 0.6. Three things must happen together, so multiply:',
  ch3c_disp(ch3c_f('0.3 × 0.8 × 0.6 = 0.144')),
  'So B gets a frame through in about 14 of 100 slots.',
  '<b>One sends, all the others stay silent: multiply.</b> Only one station can win a slot, so '+ch3c_lk('the whole network','row:Network')+' gets the sum of the three.',
  'For these three that is 0.084 + 0.144 + 0.224 = 0.452: in about 45 of 100 slots some frame gets through.',
  'The same multiplying answers "when does B first succeed?". What happens in one slot does not depend on the slot before, so B wins for the first time in slot 2 if it fails in slot 1 and then succeeds in slot 2: (1 − 0.144) × 0.144 = 0.123.',
  'With '+ch3c_v('N')+' equal stations, each sending with probability '+ch3c_v('p')+', one given station succeeds with probability '+ch3c_f('p × (1 − p)<sup>N − 1</sup>')+'.')+
  '<p>The first factor is the station that sends. The second is there once for each of the others, because all of them must be silent.</p><p>That is ALOHA: very simple, but most of the time is lost. One small change makes it much better.</p>',
 b:'<figure class="fk ch3c-fk"><table class="nt-tab"><thead><tr><th>Station</th><th>It sends</th><th>The others are silent</th><th>It succeeds</th></tr></thead><tbody><tr><td>A</td><td>0.2</td><td>0.7 × 0.6</td><td>0.084</td></tr><tr><td>B</td><td>0.3</td><td>0.8 × 0.6</td><td><b>0.144</b></td></tr><tr><td>C</td><td>0.4</td><td>0.8 × 0.7</td><td>0.224</td></tr><tr><td>Network</td><td></td><td></td><td><b>0.452</b></td></tr></tbody></table></figure>',
 key:'Success of one station = it sends × every other one is silent. Network = the sum over the stations.'},

{id:'check-load',s:1,t:'Check · ALOHA numbers',h:'Survivors per second',
 q:'<p>A slotted ALOHA network sends 500-bit frames at 1 Mbps. All stations together start 2000 frames per second. About how many get through each second? (e<sup>−1</sup> = 0.368)</p>',
 o:['368','270','1000','736'],a:3,
 why:'A frame takes 0.5 ms, so a second has 2000 slots and G = 1. S = 1 × e<sup>−1</sup> = 0.368 per slot, and 0.368 × 2000 = 736.',
 miss:{0:{why:'That is S × 1000. Here a slot lasts 0.5 ms, so a second has 2000 slots.',tag:'frame-times-per-second'},1:{why:'That is the result for pure ALOHA, with e<sup>−2</sup>.',tag:'pure-vs-slotted'},2:{why:'Half of the frames never get through: the best is 0.368 per slot.',tag:'aloha-max'}},
 hint:'Frame time first. How many of them fit in one second?',src:'deck ch3-m4 s21'},

/* ===================== 2 Listen first ===================== */
{id:'listen-first',s:2,t:'Listen first',h:'Listening helps, but news travels',
 idea:ch3c_p('ALOHA stations talk even while somebody else is talking. On a cable that is easy to avoid: check first whether there is a signal. This is '+ch3c_tm('carrier sense multiple access (CSMA)','CSMA')+', listen before you talk.',
  'The figure shows four stations along one cable. Distance runs across and time runs down. '+ch3c_lk('B hears nothing and sends','b0')+'. Its signal spreads both ways, so it reaches each station a little later.',
  ch3c_lk('C listens too','c0')+'. The signal from B has not arrived there yet, so C hears nothing either, and sends. In '+ch3c_lk('the dark area','both')+' both signals are on the cable. Both frames are destroyed.',
  '<b>Silence at your place does not mean silence everywhere.</b> Listening makes collisions rare. It cannot remove them, because signals need time to travel.')+
  '<p>How does a CSMA sender find out that its frame was destroyed? Plain CSMA does not listen while sending, so it only notices when no ACK comes back in time, exactly as in ALOHA. Then it waits a random time and tries again.</p>',
 b:ch3c_fig('collide'),after:'ch3c_collide',
 key:'CSMA: sense before you send. It still collides, because a signal needs time to arrive.'},

{id:'first-bit',s:2,t:'Listen first',h:'Until the first bit has arrived',
 idea:ch3c_p('How long is a <span class="tm" data-t="CSMA">CSMA</span> frame in danger? In ALOHA the answer was one or two frame times. With listening it depends on something else: how long it takes before the others can hear you. Take the worst case, two stations A and D at the two ends of the cable. A signal needs '+ch3c_Tp+' = 5 μs to cross from one to the other (the propagation delay), and sending one frame takes '+ch3c_Tf+' = 10 μs.',
  'A starts at 0. For the first 5 μs its first bit is still on the way, so D hears nothing, believes the line is free, and might start as well. At 5 μs '+ch3c_lk('the first bit arrives','first')+', and from that moment D hears the signal and waits. Every station in between heard it even earlier.',
  '<b>So the vulnerable time of CSMA is '+ch3c_Tp+'</b>, however long the frame is. Once the first bit has reached everybody, nobody new will start.',
  'Follow the same frame to its end. The last bit leaves A '+ch3c_lk('10 μs after the first','tf')+', one '+ch3c_Tf+' later, and it too needs 5 μs to reach D. So some part of the cable carries this frame from 0 to 10 + 5 = 15 μs, that is '+ch3c_Tf+' + '+ch3c_Tp+'.')+
  '<p>The same delay answers another question exams ask: how many bits are on the cable at one moment? The cable holds every bit that has left the sender but not yet arrived, which is everything sent during one '+ch3c_Tp+'. Take a link of 100 Mbps, which puts 100 bits on the cable in every microsecond, and a cable 200 m long with signals at 2 × 10⁸ m/s. A bit needs 200 ÷ (2 × 10⁸) s = 1 µs to cross it, so 100 × 1 = 100 bits are on the cable at once. Divide this by the size of a frame and you get how much of one frame fits on the cable. That share is the propagation time divided by the frame time. Chapter 4 calls it a and uses it for efficiency.</p>',
 b:ch3c_fig('first'),after:'ch3c_first',
 key:ch3c_k('CSMA vulnerable time: T<sub>p</sub>. The cable is in use for T<sub>fr</sub> + T<sub>p</sub>.')},

{id:'may-b-send',s:2,t:'Listen first',h:'B listens at 8 μs, and again at 11 μs',
 idea:ch3c_p('Use this time on a real cable. A and B are 2000 m apart on one cable, and signals travel at 2 × 10<sup>8</sup> m/s. A starts to send. B also has a frame and listens first. Everything depends on one question: has A\'s first bit reached B yet?',
  'So work that out first: '+ch3c_f('T<sub>p</sub> = 2000 ÷ (2 × 10<sup>8</sup>) = 0.00001 s = 10 μs')+'.',
  '<b>B listens 8 μs after A started.</b> The first bit needs 10 μs, so it is still on its way. B hears silence. By the rule of CSMA, B may send, and it does. The two signals meet on the cable: a collision. B did nothing wrong.',
  '<b>B listens 11 μs after A started.</b> The first bit arrived 1 μs ago. B hears the signal, so the channel is busy. B may not send, and there is no collision.',
  '<b>B does not know when A started. B knows only what it hears at its own place.</b>'),
 b:'<table class="plain"><tr><th>B listens after</th><th>Where is A’s first bit?</th><th>B hears</th><th>Then</th></tr><tr><td>8 μs</td><td>on the way, 2 μs from B</td><td>silence</td><td>B sends: collision</td></tr><tr><td>11 μs</td><td>it arrived at 10 μs</td><td>a signal</td><td>B waits</td></tr></table>',
 key:'Find Tp first. Before Tp the other station hears nothing and may send. After Tp it hears the signal and waits.'},

{id:'patience',s:2,t:'Listen first',h:'The line is busy. What now?',
 idea:ch3c_p('A and B both have a frame, but C is sending. They have to wait, but how?',
  'The impatient way: keep listening and <b>send the instant the line goes quiet</b>. This is '+ch3c_lk('1-persistent','per:1')+', and traditional Ethernet did it. No time is wasted. But A and B were both waiting, so they send at the same instant and collide for sure.',
  'The relaxed way, '+ch3c_lk('nonpersistent','per:n')+': go away, <b>come back after a random time</b> and listen again. Press the second button: A and B rarely come back together. The price is that the line may be quiet for a while although somebody has a frame.',
  'These rules are called '+ch3c_tm('persistence methods','persistence')+'. Each gives up something: the first is prone to collisions, the second wastes time. Is there a way between?'),
 b:ch3c_fig('patience'),after:'ch3c_patience',
 key:'1-persistent: send as soon as the line is quiet. Nonpersistent: come back after a random time.'},

{id:'p-persistent',s:2,t:'Listen first',h:'Throw a die in every slot',
 idea:ch3c_p('The way between sending at once and going away works in slots again. Each slot is at least '+ch3c_Tp+' long, the time a signal needs to cross the cable, so that whatever one station does in a slot, every other station has heard it before the next slot begins.',
  'The station listens until the line is quiet, as before. Then it does not simply send. <b>It sends with probability '+ch3c_s('p','p')+' and otherwise waits for the next slot, where it decides again.</b>',
  'How does a station send "with probability 0.3"? It draws a random number between 0 and 1 and sends only if the number is below 0.3, which happens in about 3 of 10 draws. Say '+ch3c_s('p','p')+' = 0.3. Station A draws '+ch3c_lk('0.62','d1')+': more than 0.3, so it waits one slot. The line is still quiet, so it draws again. '+ch3c_lk('0.21','d2')+' is less: A sends.',
  'Station '+ch3c_lk('B','db')+' was waiting too. It drew 0.85 and then 0.74, waited both times, and in its next slot finds the line busy: A was faster. B then acts as if it had collided and waits a random backoff time, the same random wait as after a collision.',
  'This is '+ch3c_tm('p-persistent','p-persistent')+' CSMA. Each waiting station sends only now and then, so two of them seldom pick the same slot, and that gives fewer collisions than 1-persistent. And since they keep listening instead of going away, the line is not left quiet for long.'),
 b:ch3c_fig('dice'),after:'ch3c_dice',
 key:'p-persistent: in each quiet slot send with probability p, otherwise wait a slot.'},

{id:'three-patients',s:2,t:'Listen first',h:'Three ways to wait, side by side',
 idea:ch3c_p('Exam questions describe a station and ask which method it uses. Two questions are enough to tell the three apart.',
  '<b>What does the station do while the line is busy?</b> A 1-persistent station keeps listening. A nonpersistent station goes away and comes back after a random time. A p-persistent station keeps listening too, but it thinks in slots.',
  '<b>What does it do when the line is free?</b> The first two send at once. Only the p-persistent station hesitates: it sends with probability p and otherwise waits one slot.',
  'What each one gains follows from that. Stations that all wait for the same moment collide the most, so 1-persistent has the highest chance of collision. Stations that go away leave the line empty for a while, so nonpersistent wastes the most time. p-persistent sits in between on both.',
  'Traditional Ethernet chose 1-persistent.'),
 b:'<table class="plain"><tr><th>Method</th><th>Line is busy</th><th>Line is free</th><th>The price</th></tr><tr><td>1-persistent</td><td>listens on</td><td>sends at once</td><td>most collisions</td></tr><tr><td>nonpersistent</td><td>leaves for a random time</td><td>sends at once</td><td>most silence</td></tr><tr><td>p-persistent</td><td>listens on</td><td>sends with chance p, else waits a slot</td><td>a little of both</td></tr></table>',
 key:'Busy: stay or leave? Free: send at once, or throw the die? Two questions name the method.'},

{id:'check-start',s:2,t:'Check · CSMA',h:'May B send?',
 q:'<p>A and B are 3000 m apart on one cable, and signals travel at 2 × 10<sup>8</sup> m/s. A starts sending at time 0. B gets a frame at 12 μs and listens. What happens?</p>',
 o:['B hears A and waits until A has finished','B hears nothing and sends, and the frames collide','B hears nothing and sends, and the frames pass each other','B waits 3 μs more, because A may have started'],a:1,
 why:'The signal needs 3000 / (2 × 10<sup>8</sup>) = 15 μs. At 12 μs it has not reached B, so B hears silence and sends. The signals meet on the cable.',
 miss:{0:{why:'A is sending, but B can only hear what has arrived. The first bit arrives at 15 μs.',tag:'sense-is-local'},2:{why:'Two signals on one cable mix where they meet. Both frames are lost.',tag:'signals-pass'},3:{why:'B knows nothing about A. It hears silence and follows its rule.',tag:'sense-is-local'}},
 hint:'When does the first bit of A reach B?',src:'deck ch3-m4 s42, s43'},

{id:'detect',s:2,t:'Listen first',h:'Stop as soon as you hear trouble',
 idea:ch3c_p('With CSMA alone, two stations that collide go on sending until their frames are finished. All of that time is wasted.',
  'Better: <b>keep listening while you send.</b> If you hear another signal besides your own, stop. This is '+ch3c_tm('CSMA/CD')+', with collision detection.',
  'In the figure A and C are 10 μs apart. A starts at 0. C starts at 4 μs, since it hears nothing yet. At 10 μs '+ch3c_lk('A\'s first bit reaches C','b1')+': C has sent for 10 − 4 = 6 μs and stops. At 4 + 10 = 14 μs '+ch3c_lk('C\'s first bit reaches A','a1')+': A stops after 14 μs.',
  'Each of them notices when the other\'s first bit arrives. A station that notices sends a short '+ch3c_tm('jamming signal')+' before it goes silent, so that all the others notice the collision too.'),
 b:ch3c_fig('detect'),after:'ch3c_detect',
 key:'CSMA/CD: listen while sending, stop at a collision, send a short jam.'},

{id:'energy',s:2,t:'Listen first',h:'What a collision sounds like',
 idea:ch3c_p('To stop at a collision, a station must notice it first. How can a station on a cable tell that a second signal is there? It measures how strong the signal is, the '+ch3c_tm('energy level')+'.',
  'In '+ch3c_lk('P','e:0')+' there is nothing on the cable: zero. In '+ch3c_lk('Q','e:1')+' one station sends: the normal level. In '+ch3c_lk('R','e:2')+' two signals add up, and the level is about twice the normal one. <b>Double energy means a collision.</b> In '+ch3c_lk('S','e:1')+' one station is sending again.',
  'Was all this listening worth it? Compare the throughput, the share of the channel\'s time that carries frames that arrive, with '+ch3c_G+' again the number of frames started per frame time. Pure ALOHA reached at most 18% and slotted ALOHA 37%. CSMA/CD in its 1-persistent form reaches about 50%, at a load of '+ch3c_G+' = 1. The nonpersistent form, whose waiting stations go away and come back at random times, reaches up to 90% when '+ch3c_G+' is between 3 and 8. <b>Listening first and stopping early more than double what ALOHA can do.</b>'),
 b:ch3c_fig('energy'),after:'ch3c_energy',
 key:'Zero: idle. Normal: one frame. Double: collision. Throughput: CSMA/CD about 50% (1-persistent), up to 90% (nonpersistent), against 18% and 37% for ALOHA.'},

{id:'bad-news',s:2,t:'Listen first',h:'How late can the bad news come?',
 idea:ch3c_p('A station can only notice a collision while it is sending. So how long must it keep sending before it can be sure that nobody hit its frame? As long as bad news can still arrive.',
  'A and B are at the two ends, '+ch3c_Tp+' = 25.6 μs apart, and A starts at 0. B starts at 5 μs, and '+ch3c_lk('A hears it','a1')+' one trip later, at 5 + 25.6 = 30.6. <b>The later B starts, the later A hears the news.</b> Try 15.',
  'How late can B start? Try 30. A\'s first bit has reached B at 25.6, so '+ch3c_lk('B hears it and stays silent','b0')+'. The last dangerous moment is just before 25.6. Then the news needs another 25.6 to travel back:',
  ch3c_disp(ch3c_f('latest bad news = T<sub>p</sub> + T<sub>p</sub> = 2 × T<sub>p</sub>')+' = 51.2 μs'),
  '<b>After one round trip without trouble, A is safe:</b> its signal has reached everybody, and nobody new will start.')+
  '<p>Questions sometimes say that a collision can happen as late as some time t after A starts. That t is the one-way time: the farthest station starts just before A\'s first bit reaches it. The news needs t again to come back, so A must still be sending at 2 × t.</p>',
 b:ch3c_fig('news'),after:'ch3c_news',
 key:ch3c_k('A hears B at (B\'s start + T<sub>p</sub>). B can start until T<sub>p</sub>, so the latest news comes at 2 × T<sub>p</sub>.')},

{id:'min-frame',s:2,t:'Listen first',h:'Why a frame must not be too short',
 idea:ch3c_p('Bad news can come as late as 51.2 μs on this cable. But once A\'s last bit is out, A throws its copy of the frame away and stops listening for collisions.',
  'The figure shows the worst case: B starts just before A\'s first bit arrives, and '+ch3c_lk('the news reaches A after almost a whole round trip','a1')+'.',
  'A must still be sending then. <b>So the frame must last at least a full trip there and back:</b>',
  ch3c_disp(ch3c_f('T<sub>fr</sub> ≥ 2 × T<sub>p</sub>')),
  'Use the rule as a test. Say one trip takes 3 μs and a frame lasts 5 μs. The full trip takes 2 × 3 = 6 μs, longer than the frame. So some collisions would go unnoticed.',
  'Press the second button to see this happen: a frame of 30 μs is over too early. The news arrives, but A has stopped listening. It believes that all went well, so it never sends the lost frame again.'),
 b:ch3c_fig('min'),after:'ch3c_min',
 key:ch3c_k('CSMA/CD works only if T<sub>fr</sub> is at least 2 × T<sub>p</sub>.')},

{id:'min-frame-work',s:2,t:'Listen first',h:'From a distance to a number of bits',
 idea:ch3c_beats([
  {t:'One way',show:'c:tp',p:'The rule gives a time, but a frame is measured in bits. So we turn the shortest allowed time into a number of bits. On a 10 Mbps network a signal needs '+ch3c_Tp+' = 25.6 μs from one end to the other. If a question gives a distance, find '+ch3c_Tp+' first: the distance divided by the speed of the signal, usually 2 × 10<sup>8</sup> m/s in a cable.'},
  {t:'There and back',show:'c:tfr',p:'The shortest allowed frame time is '+ch3c_f('2 × T<sub>p</sub>')+' = 51.2 μs.'},
  {t:'Into bits',show:'row:10Mbps',p:'At 10 Mbps, 10 bits leave in every microsecond. 10 × 51.2 = '+ch3c_v('512')+' bits, which is 64 bytes.'},
  {t:'Faster, same length',show:'row:100Mbps row:1Gbps row:10Gbps',p:'Now speed up the network and keep the cable. The trip still takes 51.2 μs, but ten times more bits leave in that time. <b>The minimum frame grows with the rate:</b> 5120 bits at 100 Mbps, 51,200 at 1 Gbps, 512,000 at 10 Gbps. The drill in Practice has new cables.'}])+
  '<p>The same steps run backwards when a question gives the frame and asks for the cable. A minimum frame of 64 bytes at 10 Mbps is 512 bits, which last 512 / 10 = 51.2 µs. That is the time there and back, so one way is 25.6 µs, and at 2 × 10⁸ m/s the cable can be at most 2 × 10⁸ × 0.0000256 = 5,120 m long. The real standard allows less, because repeaters and cards add delay too.</p>',
 b:ch3c_fig('rates'),after:'ch3c_rates',
 key:ch3c_k('Minimum frame = rate × 2 × T<sub>p</sub>. At 10 Mbps and 25.6 μs: 512 bits = 64 bytes.')},

{id:'step-minframe',"s":2,"t":"Check · Minimum frame","h":"Find the minimum frame","q":"<p>Two stations at the ends of an 800 m cable use CSMA/CD at 100 Mbps. Signals travel at 2 × 10⁸ m/s.</p>","kind":"np-grid","a":{"rows":[[{"head":"Propagation time in µs"},{"a":"4","norm":"num","slips":{"8":{"why":"That is there and back.","tag":"round-trip-early"}}}],[{"head":"Latest bad news, in µs"},{"a":"8","norm":"num","slips":{"4":{"why":"The news must also come back.","tag":"one-way-only"}}}],[{"head":"Smallest frame in bits"},{"a":"800","norm":"num","slips":{"80":{"why":"100 Mbps is 100 bits in each µs.","tag":"unit-slip"},"400":{"why":"The sender must still be sending when the news returns, so use the round trip.","tag":"one-way-only"}}}]]},"why":"800 ÷ (2 × 10⁸) = 4 µs one way, 8 µs there and back. In 8 µs a 100 Mbps station sends 800 bits.","hint":"How long must A keep sending to hear about the worst collision?","src":"Generated"},

{id:'cd-work',s:2,t:'Listen first',h:'Who notices the collision, on paper',
 idea:ch3c_beats([
  {t:'Write down the ends',show:'a0 b0',p:'Two stations send on the same cable. Sending a frame takes the frame time, and crossing the cable takes the propagation time. We want to know if their frames collide, and which of the two notices. From the question, take four times: the frame time, the propagation time, and the two starts. '+ch3c_Tf+' = 40 μs, '+ch3c_Tp+' = 25 μs. A starts at 0, B at 23 μs. A is finished at 0 + 40 = '+ch3c_v('40')+'. B would be finished at 23 + 40 = '+ch3c_v('63')+'.'},
  {t:'Do they collide?',show:'b0',p:'A\'s first bit reaches B at 0 + 25 = 25 μs. B starts at 23, before that. It heard nothing, so it sends: yes, they collide.'},
  {t:'Does B notice?',show:'b1',p:'The news reaches B at 25 μs. B is sending until 63. <b>25 is before 63, so B notices.</b> It has sent for 2 μs.'},
  {t:'Does A notice?',show:'a1 aend',p:'B\'s first bit reaches A at 23 + 25 = 48 μs. A was finished at 40. <b>48 is after 40, so A does not notice.</b> It believes that its frame arrived.'},
  {t:'Why it failed',show:'aend',p:'A will never send this frame again, so it is lost. The reason is the rule from before: a frame must last a full trip there and back. 40 μs is less than 2 × 25 = 50 μs, so this frame is too short for the cable.'}]),
 b:ch3c_fig('who'),after:'ch3c_who',
 key:ch3c_k('News arrives at the other start + T<sub>p</sub>. Compare it with your own end.')},

{id:'check-cd',s:2,t:'Check · CSMA/CD timing',h:'How long did it send?',
 q:'<p>Two stations are 12 μs apart on a CSMA/CD cable, with frames of 100 μs. A starts at 0 and B at 5 μs. How long does <b>A</b> send before it stops?</p>',
 o:['7 μs','12 μs','24 μs','17 μs'],a:3,
 why:'A stops when B\'s first bit arrives: 5 + 12 = 17 μs after A started.',
 miss:{0:{why:'That is how long B sends: from 5 until 12 μs.',tag:'cd-whose-time'},1:{why:'At 12 μs A\'s bit reaches B. A itself hears B later.',tag:'cd-whose-time'},2:{why:'A full trip there and back is the worst case. Here B started earlier than that, at 5 μs.',tag:'cd-worst-case'}},
 hint:'A can only hear what has arrived at A.',src:'deck ch3-m4 s34'},

{id:'cd-procedure',s:2,t:'Listen first',h:'The whole life of one frame',
 idea:ch3c_p('Put the pieces together: play the figure and follow one frame. The counter '+ch3c_s('K','k')+' starts at 0.',
  'The station '+ch3c_lk('listens','f:sense')+', with one of the persistence methods, then '+ch3c_lk('sends and listens together','f:send')+'. No collision until the last bit: done.',
  'At a collision it '+ch3c_lk('stops and sends the jam','f:jam')+', and adds 1 to '+ch3c_s('K','k')+'. After 15 failures it '+ch3c_lk('gives up','f:abort')+'. Otherwise it '+ch3c_lk('backs off','f:wait')+' as in ALOHA: '+ch3c_s('R','r')+' random from 0 to '+ch3c_f('2<sup>K</sup> − 1')+', then wait, here with frame times: '+ch3c_f('T<sub>B</sub> = R × T<sub>fr</sub>')+'. After the fourth collision '+ch3c_s('R','r')+' is between 0 and 15.',
  '<b>Compared with ALOHA three things are new:</b> it listens first, it listens while sending instead of waiting for an ACK, and it sends a jam.'),
 b:ch3c_fig('flow'),after:'ch3c_flow',
 key:ch3c_k('Listen, send and listen, jam, count, back off with R × T<sub>fr</sub>, listen again.')},

{id:'cd-retry',s:2,t:'Listen first',h:'After the collision: who sends first?',
 idea:'<p>The procedure says that after a collision each station draws a random '+ch3c_s('R')+' and waits '+ch3c_s('R')+' frame times. Exam questions ask what happens next, so follow it with real numbers. A and B sit at the two ends of a 5 km cable. A signal needs 5000 ÷ (2 × 10<sup>8</sup>) s = 25 µs to cross it, and sending one frame takes 50 µs, so each step of the wait is 50 µs.</p>'+
  '<p>After their first collision '+ch3c_s('K')+' = 1, so each draws '+ch3c_s('R')+' from just two values, 0 or 1. Say A draws 0 and B draws 1. A sends again at once. B waits one frame time, 50 µs. But A\'s first bit reaches B after only 25 µs, so when B\'s wait ends, B hears a busy line. B is 1-persistent, so it keeps listening and sends the moment A is done. No second collision.</p>'+
  '<p>Had both drawn the same number, they would have started together and collided again. Then '+ch3c_s('K')+' = 2, and '+ch3c_s('R')+' runs from 0 to 3. With two stations a tie comes 1 time in 2 when there are two values to draw, and 1 time in 4 when there are four. <b>The random wait works because the station that waits longer hears the other one first, and then waits for it.</b></p>',
 key:'After a collision: random slots. The earlier station takes the line; the later one hears it and waits.'},

{id:'avoid',s:2,t:'Listen first',h:'In the air you cannot hear a collision',
 idea:ch3c_p('On a wireless LAN, detecting does not work. While a station sends, its own signal is so strong at its own antenna that it drowns every other. So wireless LANs use '+ch3c_tm('CSMA/CA')+': collision avoidance. <b>They spend time beforehand to make a collision unlikely.</b>',
  'When the channel is quiet, the station still waits '+ch3c_lk('a short fixed gap','ifs')+', then '+ch3c_lk('a random number of slots','cw')+'. Like a backoff, this range grows after each failure.',
  'Then it asks with a tiny frame: '+ch3c_lk('RTS','rts')+', request to send. The receiver answers '+ch3c_lk('CTS','cts')+', clear to send. Everybody near either of them now knows that the air is taken. Only then the '+ch3c_lk('data','data')+' goes out.',
  'Why ask at all, if the air already sounded quiet? Because of the hidden station. A and C are both in range of B but not of each other. When A sends to B, C hears nothing, thinks the air is free, and sends too: the frames collide at B. With RTS and CTS this cannot happen unnoticed. When B answers A with a CTS, C hears B, and stays quiet for the time the CTS announces.',
  'After the data, the sender still cannot know whether it arrived, because it could not hear a collision. So the receiver must confirm with '+ch3c_lk('an ACK','ack')+'.')+
  '<p>In all these methods the stations compete, so a collision is always possible. The second family takes that risk away.</p>',
 b:ch3c_fig('avoid'),after:'ch3c_avoid',
 key:'CSMA/CA: gap, random slots, RTS, CTS, data, ACK. For wireless, where detection fails.'},

/* ===================== 3 Ask first ===================== */
{id:'tell-cd-ca',"s":2,"t":"Check · CSMA/CD or CSMA/CA","h":"Detect or avoid?","q":"<p>Each line fits CSMA/CD, CSMA/CA or both.</p>","kind":"np-grid","a":{"chain":false,"rows":[[{"head":"It listens before it sends"},{"a":"both","norm":"text","sel":["CSMA/CD","CSMA/CA","both"]}],[{"head":"It compares what it hears with what it sends"},{"a":"CSMA/CD","norm":"text","sel":["CSMA/CD","CSMA/CA","both"]}],[{"head":"It stops early and sends a jam"},{"a":"CSMA/CD","norm":"text","sel":["CSMA/CD","CSMA/CA","both"]}],[{"head":"It waits a random number of slots although the channel is quiet"},{"a":"CSMA/CA","norm":"text","sel":["CSMA/CD","CSMA/CA","both"]}],[{"head":"Only an ACK tells it that the frame arrived"},{"a":"CSMA/CA","norm":"text","sel":["CSMA/CD","CSMA/CA","both"]}],[{"head":"After a failure the range of the random wait grows"},{"a":"both","norm":"text","sel":["CSMA/CD","CSMA/CA","both"]}]]},"why":"Both listen first and back off. On a cable the sender can hear a collision and stop. In the air it cannot, so it spends time before sending and needs an ACK after.","hint":"Before, during or after sending: where does the work happen?","src":"Generated"},

{id:'reservation',s:3,t:'Ask first',h:'Raise your hand before you speak',
 idea:ch3c_p('When many stations always have something to send, competing wastes most of the channel. The second family never collides, because a station sends only with permission.',
  'The first method is '+ch3c_tm('reservation')+'. Time runs in rounds. Each round opens with a '+ch3c_lk('reservation frame','res')+': a short row of tiny slots, '+ch3c_tm('minislots','minislot')+', one for each station. Five stations, five minislots. A station that has a frame writes a 1 in its own.',
  'Everybody reads the row. In the first round it is 1 0 1 1 0, so '+ch3c_lk('stations 1, 3 and 4','d1')+' send, one after the other. In the second only '+ch3c_lk('station 1','d2')+' does.',
  '<b>Two stations never write in the same minislot, so nothing collides.</b> The price is the row itself: it is sent every round, even when nobody has anything to say.'),
 b:ch3c_fig('reserve'),after:'ch3c_reserve',
 key:'Reservation: one minislot per station. A 1 reserves a place in this round.'},

{id:'polling',s:3,t:'Ask first',h:'One station asks all the others',
 idea:ch3c_p('In '+ch3c_tm('polling')+' one station is the boss, called the primary. The others, the secondaries, speak only when spoken to. All data goes through the primary.',
  'When it is ready to receive, the primary asks each station in turn: a '+ch3c_lk('poll','poll')+' frame. A has nothing and answers '+ch3c_lk('NAK','nak')+', a "no". B has something and answers with '+ch3c_lk('its data','data')+'. The primary confirms with an ACK.',
  'When the primary itself has data for a station, it first has to know that the station is ready. It sends a '+ch3c_tm('select','select (SEL)','sel')+' frame, waits for the ACK, then sends the data. Press Select.',
  '<b>Nobody sends without being asked, so nothing collides.</b> But everything depends on one station: if the primary fails, the network is silent.'),
 b:ch3c_fig('poll'),after:'ch3c_poll',
 key:'Poll: the primary asks for data. Select: it announces data. If the primary fails, all stops.'},

{id:'token',s:3,t:'Ask first',h:'Only the one with the token speaks',
 idea:ch3c_p('Can stations take turns without a boss? Let them form a ring, in which each knows who comes next, its successor. A special small frame, the '+ch3c_tm('token')+', goes around.',
  '<b>Only the station that holds the token may send.</b> Play the figure: '+ch3c_lk('station 1','hold')+' has it and sends its frame. When it has finished, it passes the token to '+ch3c_lk('its successor','next')+', station 2. A station with nothing to send passes it on at once. This is '+ch3c_tm('token passing')+'.',
  'The token needs care. A station must not keep it too long. If its holder breaks down, the token is gone, and somebody has to notice and make a new one. And stations with urgent data may be given priority over others.'),
 b:ch3c_fig('token'),after:'ch3c_token',
 key:'Holding the token is the right to send. Then it goes to the successor.'},

{id:'rings',s:3,t:'Ask first',h:'A ring does not have to look like one',
 idea:ch3c_p('What counts is the order of the stations, not the shape of the cables. In a '+ch3c_lk('physical ring','ring:p')+' every station is wired to the next. One broken cable and the token cannot come around: everything stops.',
  'A '+ch3c_lk('dual ring','ring:d')+' adds a second ring in the other direction, like a spare tire. It is used only after a break, when the two are joined into one. FDDI networks worked this way.',
  'Stations on one shared cable can be a '+ch3c_lk('bus ring','ring:b')+', the Token Bus. Everybody hears everything there, so <b>the token has to carry the address of the successor</b>.',
  'In a '+ch3c_lk('star ring','ring:s')+', as in IBM\'s Token Ring, the ring runs inside a box in the middle, a hub. If one cable fails, the hub goes past it and the others carry on.'),
 b:ch3c_fig('rings'),after:'ch3c_rings',
 key:'Physical ring: one break stops all. Dual ring: a spare. Bus ring: token with an address. Star ring: the hub skips a broken link.'},

{id:'who-allows',s:3,t:'Ask first',h:'Who gives the permission, and what can go wrong?',
 idea:ch3c_p('Reservation, polling and token passing look different, but all three do the same thing: a station gets permission <i>before</i> it sends. That is why none of them has collisions.',
  'They differ in who gives the permission. In reservation, the station writes itself in, in its own minislot. In polling, the primary station asks. In token passing, whoever holds the token may send.',
  'Each method pays a price even when nobody has anything to say. The row of minislots is sent in every round. The primary keeps asking and collects one "no" after another. The token keeps going around.',
  'And each has its own weak point. <b>If a question says "one device fails and everything stops", think of polling. If something is lost and must be made again, think of the token.</b>')+
  '<p>Nothing collides any more, but asking takes time. The third family needs no asking at all.</p>',
 b:'<table class="plain"><tr><th>Method</th><th>Who gives permission</th><th>The price</th><th>Weak point</th></tr><tr><td>Reservation</td><td>the station itself, in its minislot</td><td>a reservation frame in every round</td><td>minislots are sent even when unused</td></tr><tr><td>Polling</td><td>the primary station</td><td>poll, select, NAK and ACK frames</td><td>if the primary fails, all stops</td></tr><tr><td>Token passing</td><td>the holder of the token</td><td>passing and watching the token</td><td>a lost token, a broken ring</td></tr></table>',
 key:'Permission comes before sending, so there are no collisions. Ask who gives it, and what happens if that fails.'},

{id:'check-turns',s:3,t:'Check · Taking turns',h:'Whose turn?',
 q:'<p>Four stations use reservation. The reservation frame of this round is <b>0 1 0 1</b>, for stations 1 to 4. During the round station 3 gets a frame to send. When may it go out?</p>',
 o:['At once, if it hears that the channel is quiet','After station 4, at the end of this round','In the next round, after marking its minislot','As soon as station 2 hands over the right to send'],a:2,
 why:'Only stations 2 and 4 reserved. Station 3 writes a 1 in its minislot of the next reservation frame and sends in that round.',
 miss:{0:{why:'Listening first belongs to CSMA. Here the right to send comes only from the reservation.',tag:'family-mix'},1:{why:'The round has room for those who reserved. Station 3 did not.',tag:'reservation-order'},3:{why:'Handing over the right is token passing.',tag:'family-mix'}},
 hint:'What gives a station the right to send in this method?',src:'deck ch3-m5 s4'},

/* ===================== 4 A channel of your own ===================== */
{id:'own-channel',s:4,t:'A channel of your own',h:'Split the channel and never meet',
 idea:ch3c_p('The third family gives every station a part of the channel for itself. Nobody competes and nobody has to ask. Four stations share a channel that is 12 MHz wide and carries 8 Mbps. (MHz measures how wide a range of frequencies is. Picture a road 12 meters wide that can be cut into lanes.)',
  'Split the frequencies: '+ch3c_tm('FDMA')+'. Each station gets '+ch3c_lk('its own band','band')+' and may use it all the time. Between neighbors stays an empty strip, a '+ch3c_tm('guard band','guard band','guard')+', so that they do not disturb each other. Four bands have three gaps. With 0.5 MHz each, 12 − 1.5 = 10.5 MHz are left, so each station has 10.5 / 4 = 2.625 MHz.',
  'Or split the time: '+ch3c_tm('TDMA')+'. Each station gets the whole band, but only in '+ch3c_lk('its own slot','band')+'. In a round of 20 ms each of the four slots lasts 20 / 4 = 5 ms. At 8 Mbps that is 8,000,000 × 0.005 = 40,000 bits.',
  '<b>Nothing collides, but an empty band or slot is wasted when its owner is silent.</b>'),
 b:ch3c_fig('split'),after:'ch3c_split',
 key:'FDMA: own band, all the time. TDMA: whole band, own slot.'},

{id:'chips',s:4,t:'A channel of your own',h:'All at once, in different languages',
 idea:ch3c_p('In one room four pairs talk at the same time, each in its own language. You follow yours, and the rest is noise. '+ch3c_tm('CDMA')+' does this with numbers: all stations send at once, over the whole band, each with its own code.',
  'A code is a row of numbers, each +1 or −1, called '+ch3c_tm('chips','chip')+'. Station 3 has '+ch3c_c(3,'ca')+' = [+1 +1 −1 −1], station 1 has '+ch3c_c(1,'cb')+' = [+1 +1 +1 +1].',
  'What makes them different languages? Multiply two codes place by place and add up the four results. With two different codes '+ch3c_lk('the sum is 0','total')+'. Press the second button: a code with itself gives 4, the number of chips.',
  '<b>Different codes cancel, the same code adds up.</b> Codes like these are called '+ch3c_tm('orthogonal')+', and this is all the receiver will need.'),
 b:ch3c_fig('chips'),after:'ch3c_chips',
 key:'Same code: the sum is the number of chips. Two different codes: the sum is 0.'},

{id:'chip-sums',s:4,t:'A channel of your own',h:'Four small sums you will need for CDMA',
 idea:ch3c_p('Everything in CDMA is done with rows of +1 and −1. If these four sums are easy for you, the rest is easy too. Work place by place, from the left.',
  '<b>A row times a number.</b> Multiply every place: 2 × [+1 +1 −1 −1] = [+2 +2 −2 −2]. Times −1, every sign turns around. That is how a station sends a 0.',
  '<b>Two rows added.</b> Add place by place: [+1 +1 −1 −1] + [+1 +1 +1 +1] = [+2 +2 0 0]. That is what happens on the channel when two stations send together.',
  '<b>A row times itself, added up.</b> The places give +1 +1 +1 +1, so the sum is 4. A minus times a minus is a plus.',
  '<b>A row times another code, added up.</b> [+1 +1 −1 −1] with [+1 +1 +1 +1] gives +1 +1 −1 −1, so the sum is 0. The other station disappears.'),
 b:'<table class="plain"><tr><th>What you do</th><th>Place by place</th><th>Result</th></tr><tr><td>times 2</td><td>2 × [+1 +1 −1 −1]</td><td>[+2 +2 −2 −2]</td></tr><tr><td>add two rows</td><td>[+1 +1 −1 −1] + [+1 +1 +1 +1]</td><td>[+2 +2 0 0]</td></tr><tr><td>with itself, added up</td><td>+1 +1 +1 +1</td><td><b>4</b></td></tr><tr><td>with another code, added up</td><td>+1 +1 −1 −1</td><td><b>0</b></td></tr></table>',
 key:'With itself: 4, the number of chips. With another code: 0. Rows are added place by place.'},

{id:'walsh',s:4,t:'A channel of your own',h:'Where the codes come from',
 idea:ch3c_p('CDMA works only if any two codes cancel. For many stations you cannot find such codes by trying. A '+ch3c_tm('Walsh table')+' builds them. Every row is the code of one station.',
  'Start with a single +1, the table '+ch3c_s('W<sub>1</sub>')+'. To double a table, put four copies of it in a square, two above and two below. <b>Three are exact copies. In the fourth, at the bottom right, every sign is turned:</b> +1 becomes −1, and −1 becomes +1.',
  'So '+ch3c_s('W<sub>2</sub>')+' has the rows +1 +1 and +1 −1. And '+ch3c_s('W<sub>4</sub>')+', in the figure, is made of four copies of '+ch3c_s('W<sub>2</sub>')+': '+ch3c_lk('three as they are','copy')+' and '+ch3c_lk('one turned','inv')+'. Its rows are the codes '+ch3c_c(1)+' to '+ch3c_c(4)+' of the next pages.',
  'Why do the rows cancel? Take '+ch3c_c(1)+' = [+1 +1 +1 +1] and '+ch3c_c(3)+' = [+1 +1 −1 −1], multiply place by place, and add. The left half gives +1 +1 = +2, because there '+ch3c_c(3)+' is an exact copy of '+ch3c_c(1)+'. The right half gives −1 −1 = −2, because there '+ch3c_c(3)+' is the turned copy. +2 and −2 make 0. Any row of the top half against any row of the bottom half splits like this, and that is the job of the turned quarter. Two rows of the same half cancel because the rows of the smaller table already did.',
  'Doubling gives tables of only 1, 2, 4, 8, 16 rows and so on. For five stations 4 rows are too few, so you need the table with 8 rows, and every code is then 8 chips long. That costs speed: each bit is sent as 8 chips, so if the channel carries 8 million chips per second, each station sends 8,000,000 ÷ 8 = 1,000,000 bits per second, 1 Mbps.'),
 b:ch3c_fig('walsh'),after:'ch3c_walsh',
 key:'Double a Walsh table: three copies, and the fourth with every sign turned.'},

{id:'cdma-send',s:4,t:'A channel of your own',h:'Sending with CDMA, on paper',
 idea:ch3c_beats([
  {t:'A bit becomes a number',show:'d:1 d:2 d:3 d:4',p:'The codes are ready, so let several stations really send. Four stations send at the same moment. So that their bits can be mixed and separated again, we first turn them into numbers. Bit 1 is sent as +1, bit 0 as −1, and a silent station counts as 0. Call this number '+ch3c_s('d','d:1 d:2 d:3 d:4')+'. Here station 1 sends 1, station 2 sends 0, station 3 is silent and station 4 sends 1: +1, −1, 0, +1. <b>Bit 0 and silence are not the same.</b>'},
  {t:'Multiply by the code',show:'st:1 st:2 st:4',p:'Each station multiplies its code by its '+ch3c_s('d')+'. A 1 sends the code as it is, a 0 sends it with every sign turned. Look at '+ch3c_lk('station 2','st:2')+': +1 −1 +1 −1 becomes −1 +1 −1 +1.'},
  {t:'Add the columns',show:'channel',p:'On the channel the signals add up. First column: +1 −1 + 0 + 1 = +1. All four columns: '+ch3c_lk('+1 +1 −1 +3','channel')+'. This one row carries the bits of all stations at once.'}]),
 b:ch3c_fig('send'),after:'ch3c_send',
 key:'1 is +1, 0 is −1, silent is 0. Multiply by the code, then add column by column.'},

{id:'step-chips',"s":4,"t":"Check · On the channel","h":"Add two signals","q":"<p>Station 1 has the code [+1 +1 +1 +1] and sends the bit 0. Station 2 has [+1 −1 +1 −1] and sends the bit 1. What is on the channel in each chip?</p>","kind":"np-grid","a":{"head":["","Chip 1","Chip 2","Chip 3","Chip 4"],"rows":[[{"head":"Channel"},{"a":"0","norm":"num","slips":{"2":{"why":"A 0 bit turns the code around, so station 1 sends −1 here.","tag":"cdma-sign"}}},{"a":"-2","norm":"num","slips":{"0":{"why":"Station 1 sends −1 and station 2 sends −1.","tag":"cdma-sign"}}},{"a":"0","norm":"num","slips":{"2":{"why":"A 0 bit turns the code around.","tag":"cdma-sign"}}},{"a":"-2","norm":"num","slips":{"0":{"why":"Both send −1 here.","tag":"cdma-sign"}}}]]},"why":"Bit 0 means −1 times the code: −1 −1 −1 −1. Bit 1 sends the code itself: +1 −1 +1 −1. Added: 0 −2 0 −2.","hint":"Write each station’s four numbers first, then add the columns.","src":"Generated"},

{id:'cdma-read',s:4,t:'A channel of your own',h:'Reading one station out of the sum',
 idea:ch3c_beats([
  {t:'Take the code of the one you want',show:'channel chip',press:'station 2',p:'The sum of all signals is on the channel. Now somebody wants to hear only one of the stations. A receiver gets +1 +1 −1 +3 and wants station 2. It uses '+ch3c_c(2,'chip')+' = [+1 −1 +1 −1].'},
  {t:'Multiply and add',show:'prod total',press:'station 2',p:'This is the test you know: different codes cancel, the same code adds up. So only the part of station 2 should remain. Place by place: +1, −1, −1, −3. Added up: −4.'},
  {t:'Divide by the number of chips',show:'total',press:'station 2',p:'The bit was counted once for each of the 4 chips, so divide by 4 to get it back: −4 / 4 = −1, and −1 stands for bit 0. That is what station 2 sent. <b>The others disappeared</b>, and the next page shows where they went.'},
  {t:'A silent station',show:'total',press:'station 3',p:'With '+ch3c_c(3,'chip')+' the sum is +1 +1 +1 −3 = 0. So station 3 was silent. The result can only be +1, −1 or 0. Anything else means a slip in the arithmetic. The drill in Practice has new channels.'}]),
 b:ch3c_fig('read'),after:'ch3c_read',
 key:'Channel × code, add up, divide by the number of chips: +1 is bit 1, −1 is bit 0, 0 is silent.'},

{id:'cdma-why',s:4,t:'A channel of your own',h:'Where the other stations went',
 idea:ch3c_p('The channel carried the signals of all stations, and still the sum gave back only station 2. To see why, undo the addition: multiply each station\'s own signal by '+ch3c_c(2)+' and add up each row.',
  ch3c_lk('Station 1','st:1')+' sent its code '+ch3c_c(1)+'. Two different codes cancel, so its row gives 0. '+ch3c_lk('Station 4','st:4')+' gives 0 for the same reason, and '+ch3c_lk('station 3','st:3')+' sent nothing.',
  ch3c_lk('Station 2','st:2')+' meets its own code. Each chip times itself is +1, so every place gives the same number, its '+ch3c_s('d')+' = −1. Four places make −4, and dividing by 4 gives '+ch3c_s('d')+' back.',
  '<b>Your own code counts every chip, every other code adds up to 0.</b> The receiver only has '+ch3c_lk('the last row','channel')+', but the order of adding does not matter: it finds the same −4.')+
  '<p>This only works under two conditions. All stations must send their chips in step, starting at the same moment; one chip late, and the codes no longer cancel. And the signals must arrive with the same strength, or a near station drowns a far one. A table with 8 rows serves at most 8 stations, and then every bit costs 8 chips.</p>',
 b:ch3c_fig('undo'),after:'ch3c_undo',
 key:'Multiplied by the wanted code, every other station adds up to 0. The wanted one gives 4 × d.'},

{id:'check-cdma',s:4,t:'Check · CDMA',h:'Read station 4',
 q:'<p>The channel carries <b>[−1 −1 −3 +1]</b>. Station 4 has the code [+1 −1 −1 +1]. What did station 4 send?</p>',
 o:['Bit 1','Bit 0','Nothing, it was silent','Two bits, because the sum is 4'],a:0,
 why:'(−1)(+1) + (−1)(−1) + (−3)(−1) + (+1)(+1) = −1 + 1 + 3 + 1 = 4. Divided by 4 that is +1, so bit 1.',
 miss:{1:{why:'Check the signs: −3 times −1 is +3. The sum is +4, not −4.',tag:'cdma-sign'},2:{why:'Silence gives the sum 0. Here the sum is 4.',tag:'cdma-silence'},3:{why:'The sum is divided by the number of chips, 4. The result +1 is one bit.',tag:'cdma-divide'}},
 hint:'Multiply place by place, add up, divide by 4.',src:'deck ch3-m5 s20'},

{id:'families',s:4,t:'A channel of your own',h:'Which way for which network?',
 idea:ch3c_p('No family is the best one. It depends on how the stations talk.',
  'In an office most computers are quiet most of the time and then send a burst. '+ch3c_lk('Competing','row:Randomaccess')+' fits: a lone sender gets the channel at once, with nobody to ask. The price is collisions, and they get worse with the load.',
  'If many stations send all the time, or if each must get its turn within a known time, '+ch3c_lk('asking first','row:Controlledaccess')+' pays. The price is the asking.',
  'If each needs a steady share all the time, as in a phone call, '+ch3c_lk('a channel of its own','row:Channelization')+' is simplest. The price is the part that its owner leaves unused.',
  '<b>The next chapter takes the first case, an office cable with 1-persistent CSMA/CD at 10 Mbps</b>, and follows what happened when it had to get faster.'),
 b:ch3c_fig('families'),after:'ch3c_families',
 key:'Compete for rare bursts, ask first under heavy load, own a channel for steady traffic.'},

{id:'finish',s:4,t:'Finish',finish:true}
);
