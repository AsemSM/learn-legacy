/* ICS 343 Chapter 7: data transfer and IPv4 addresses. Plan: STORY.md. Slide ids are stable; never rename them.
   Numbers in prose are the engines' (systems/net-addr, systems/net-time); _verify/keys.js recomputes them. */
var LESSON={name:'Data transfer and IPv4 addresses',
  sections:['Start','Moving a packet','Delay, rate and loss','Addresses and blocks','Subnetting'],
  keyPoints:[
   'Answer each question aloud, then open it. Together they tell the chapter in order.',
   '<details class="ch7-qa"><summary>A packet passes four routers. Who opens it, and what do the others read?</summary><p>Only the two ends open it. Every router reads the destination address, chooses the next stop and passes it on.</p></details>',
   '<details class="ch7-qa"><summary>When can a message arrive out of order, and when not?</summary><p>Datagrams are routed one by one, so order can change. On a virtual circuit a path is set up first, every packet follows its label, and order is normally kept.</p></details>',
   '<details class="ch7-qa"><summary>You buy a link that is ten times faster. Which delay shrinks?</summary><p>Transmission = length ÷ rate shrinks to a tenth. Propagation = distance ÷ speed stays.</p></details>',
   '<details class="ch7-qa"><summary>There are n routers on the way. How often does each delay count?</summary><p>Transmission, propagation and processing n + 1 times, once for each link. Queuing n times, once for each router.</p></details>',
   '<details class="ch7-qa"><summary>Why can resending lost packets make things worse?</summary><p>A full buffer dropped them. The copies are more traffic for the same router. And the slowest link still sets the throughput.</p></details>',
   '<details class="ch7-qa"><summary>You are given one address and /n. How do you get its whole block?</summary><p>Size 2<sup>32 − n</sup>. Suffix bits all 0: first address. All 1: last. On paper: step = 256 − mask byte, and take the multiple of the step at or below your byte.</p></details>',
   '<details class="ch7-qa"><summary>What does a computer do instead?</summary><p>First = address AND mask. Last = address OR NOT mask. Count = NOT mask + 1.</p></details>',
   '<details class="ch7-qa"><summary>Why can a block of 64 not start at .16?</summary><p>Its addresses would not share one prefix. A block starts at a multiple of its size, and the size is a power of 2.</p></details>',
   '<details class="ch7-qa"><summary>A /24 must serve 120, 60 and 10 addresses. What are the steps?</summary><p>Round up to 128, 64, 16. Check the sum. Place the largest first: first = next free address, last = first + size − 1. Write what is left as blocks.</p></details>',
   '<details class="ch7-qa"><summary>When do two blocks merge into one?</summary><p>When they are the same size, side by side, and the first starts at a multiple of the double size.</p></details>'],
  reading:'Data Communications and Networking with TCP/IP Protocol Suite, 6th edition: sections 7.1 to 7.4.1'};

/* tokens and links (systems/reading) */
function ch7_n(k,h,v,ln,t){return '<span class="nt" data-k="'+k+'"'+(t?' data-t="'+t+'"':'')+(v?' data-v="'+v+'"':'')+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function ch7_A(h,ln){return ch7_n('addr',h,'',ln)}
function ch7_B(h,ln){return ch7_n('bits',h,'',ln)}
function ch7_v(h,ln){return ch7_n('val',h,'',ln)}
function ch7_S(h,v,ln,t){return ch7_n('sym',h,v,ln,t)}
function ch7_N(h,ln){return ch7_n('node',h,'',ln||'node:'+h)}
function ch7_f(h,ln){return ch7_n('pred',h,'',ln)}
function ch7_lk(h,ln){return '<span class="lk" data-ln="'+ln+'">'+h+'</span>'}
function ch7_tm(h,t,v,ln){return '<span class="'+(ln?'lk ':'')+'tm" data-t="'+(t||h)+'"'+(v?' data-v="'+v+'"':'')+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function ch7_disp(h){return '<p class="nt-disp">'+h+'</p>'}
function ch7_p(){return [].slice.call(arguments).map(function(x){return /^<(p|div|ul|ol|table)/.test(x)?x:'<p>'+x+'</p>'}).join('')}
function ch7_beats(list){return '<ol class="beats">'+list.map(function(b){return '<li class="beat"'+(b.show?' data-show="'+b.show+'"':'')+(b.build?' data-build="'+b.build+'"':'')+(b.press?' data-press="'+b.press+'"':'')+'><p class="bt">'+b.t+'</p><div class="bb">'+ch7_p.apply(null,[].concat(b.p))+'</div></li>'}).join('')+'</ol>'}

S.push(
{id:'start',s:0,t:'ICS 343 · Chapter 7',h:'Data transfer and IPv4 addresses: how a message finds one computer among billions',hero:true,
 idea:ch7_p('Alice sends Bob a message. Between them stand networks she has never heard of, joined by machines she did not choose. How does the message find Bob, and how long does it take?',
  'The first half of this chapter follows her message across. The second half opens the one thing every machine on the way reads: the address, a 32-bit number. It ends with a job you will do on paper: cutting one block of addresses into subnets of the right size.')},

/* ---------- 1 Moving a packet ---------- */
{id:'across-networks',s:1,t:'Moving a packet',h:'One packet, many networks',
 idea:ch7_p('Alice\'s computer has data for Bob\'s, several networks away. (A network is a group of computers joined together, like those of one office.)',
  ch7_lk('Her network layer','m:Alice')+' puts a '+ch7_tm('header')+' in front of the data, with two addresses: the source, Alice, and the destination, Bob. An '+ch7_tm('address')+' is a number that says where a computer is connected. Header and data together are a '+ch7_tm('packet')+'.',
  ch7_lk('R2, R4, R5 and R7','m:R2 m:R4 m:R5 m:R7')+' are '+ch7_tm('routers','router')+', machines that join networks. Each reads the destination address, chooses the next machine and sends the packet on. The figure draws each machine as a stack of layers. Each layer does one job and uses the one below it: the application makes the data, transport connects the two programs, network finds the way, data link crosses one cable, and physical sends the bits. A router only passes packets on, so it needs only the lowest three.',
  ''+ch7_lk('Bob\'s network layer','m:Bob')+' takes the data out again. <b>Only the two ends open the packet. Every router in between reads its address and passes it on.</b>'),
 b:'<div id="ch7-path"></div>',after:'ch7_path',
 key:'The source puts data in a packet, routers pass it on by its destination address, the destination takes the data out.'},

{id:'the-carrier',s:1,t:'Moving a packet',h:'A carrier that never opens the parcel',
 idea:ch7_p('The network layer works like the post. Putting the data in a packet, and taking it out unchanged at the other end, is '+ch7_tm('packetizing')+'. Finding the best route is '+ch7_tm('routing')+'.',
  'It makes no promises about the parcel. Three things can go wrong, and the figure shows where.',
  ch7_lk('A bit of the data changes','w:err')+' on a cable. To notice this, Alice can send a check value, a number worked out from all the data, and Bob can work it out again and compare. Routers cannot do this check: they may cut a large packet into pieces, and the value of the whole cannot test one piece. So the layers above do it.',
  ch7_lk('Bob\'s computer is too slow','w:flow')+' to read what Alice sends. Telling her to slow down is '+ch7_tm('flow control')+', also left to the layers above.',
  ch7_lk('Too many packets crowd one area','w:cong')+' of the network. That is '+ch7_tm('congestion')+', and the next section returns to it.',
  '<b>The network layer carries and routes. The two ends deal with damage and speed.</b>'),
 b:'<div id="ch7-wrong"></div>',after:'ch7_wrong',
 key:'Flow control protects one slow receiver. Congestion is too many packets in one part of the network.'},

{id:'datagrams',s:1,t:'Moving a packet',h:'Four packets, each finding its own way',
 idea:ch7_p('A long message becomes several packets. Here are four, numbered '+ch7_lk('1','pk:1')+' to '+ch7_lk('4','pk:4')+', on their way from a sender to a receiver through five routers.',
  'The Internet\'s designers kept this simple: every packet is treated on its own. It is then called a '+ch7_tm('datagram')+'. The service is '+ch7_tm('connectionless')+', because nothing is arranged before the first packet leaves.',
  'Each router keeps a list that says which way leads to which destination, and looks up the packet\'s destination address in it. The list changes when the network does, so '+ch7_lk('packet 2 goes through R2','pk:2')+' while '+ch7_lk('packet 3 goes through R3 and R4','pk:3')+'.',
  '<b>Packets of one message may take different routes, so they may arrive out of order.</b> In the figure, '+ch7_lk('packet 2 reaches the receiver first','arr')+'. The receiver puts them back in order. The source address travels too, so the receiver, or a router with a problem to report, can answer.'),
 b:'<div id="ch7-dg"></div>',after:'ch7_dg',
 key:'Datagram approach: no setup, each packet routed by its destination address, order not guaranteed.'},

{id:'virtual-circuit',s:1,t:'Moving a packet',h:'One path, agreed in advance',
 idea:ch7_p('Suppose the message is a live call. Pieces that arrive out of order are little use, so it helps to fix the route first.',
  'Before any data moves, a request goes to the receiver and an answer comes back. They pick '+ch7_lk('one path, R1 to R3 to R4','vc')+', and every router on it writes the choice down in '+ch7_lk('one line','ln:R1 ln:R3 ln:R4')+'. The agreed path is a '+ch7_tm('virtual circuit')+', and the service is '+ch7_tm('connection-oriented')+'.',
  'Now follow one packet with the buttons. It carries a '+ch7_tm('label')+', a small number that names the circuit: '+ch7_lk('7','lab')+'. R1 looks up 7 and sends the packet to R3, and so on. The two addresses stay in the packet, because part of the trip may cross networks without circuits.',
  'At the end, the routers erase their lines. So a virtual circuit has three phases: setup, data transfer and teardown.',
  'A label of '+ch7_v('8 bits')+' can tell '+ch7_f('2<sup>8</sup> = 256')+' circuits on a link apart. <b>Datagram routers decide for every packet. Circuit routers decide once, then follow the label.</b>')+
  '<p>Do not confuse this with circuit switching, as in the old telephone network. There a path and its capacity are reserved for the whole call, even while nobody speaks. A virtual circuit only fixes the route; the links are still shared packet by packet, so it is still packet switching. The network layer of the Internet uses packet switching because data comes in bursts, and reserved capacity would sit idle between them.</p>',
 b:'<div id="ch7-vc"></div>',after:'ch7_vc',
 key:'Virtual circuit: setup, transfer, teardown. Packets follow one path by their label and normally stay in order.'},

{id:'two-approaches',s:1,t:'Moving a packet',h:'What happens when a router fails',
 idea:ch7_p('Router '+ch7_lk('R3 fails','failed')+' in the middle of a message. The two approaches react very differently, because of what each one set up in advance.',
  'In the datagram network nothing was set up. The next packet is simply sent another way.',
  'In the virtual-circuit network, R3 was part of the agreed path. The circuit is broken, and a new one may have to be set up before data moves again.',
  'The same difference decides where each one fits. A live video call wants packets in order and at a steady pace, so a fixed route suits it. Separate web packets have nothing to do with each other, so flexible datagrams suit them.',
  '<b>Every row of the table follows from one question: was a path agreed first?</b> Cover the last two columns and try to fill them.'),
 b:'<div id="ch7-two"></div>',after:'ch7_two',
 key:'Path agreed first: same route, order kept, a failure breaks the circuit. No path agreed: routes and order vary, a failure is routed around.'},

{id:'check-label',s:1,t:'Check · Datagram or circuit',h:'What does the router read?',
 q:'<p>A packet reaches a router in the middle of its journey, during data transfer. What does the router use to choose the way out?</p>',
 o:['The destination address in a datagram network, the label in a virtual-circuit network','The destination address in both networks, since every packet carries one','The source address in a datagram network, the label in a virtual-circuit network','The packet\'s number in the message, so that the packets stay in order'],a:0,
 why:'A datagram router has nothing but the destination address to go on. A circuit router wrote the path down during setup, and the label tells it which path this packet belongs to.',
 miss:{1:{why:'Packets on a circuit do carry addresses as well, but the route was chosen at setup. During transfer the label picks the way out.',tag:'vc-by-address'},2:{why:'The source address says who sent the packet. It can be used to report an error back, never to choose the next hop.',tag:'source-vs-destination'},3:{why:'Routers do not keep a message in order. In a datagram network packets may arrive in any order.',tag:'order-by-router'}},
 whyNot:{1:'During transfer a circuit router follows the label, not the address.',2:'The source address never chooses the way out.',3:'Routers do not keep a message in order.'},
 hint:'What did each network prepare before the packet came?',src:'Generated'},

/* ---------- 2 Delay, rate and loss ---------- */
{id:'two-delays',s:2,t:'Delay, rate and loss',h:'Sent, and still not arrived',
 idea:ch7_p('How long does the trip over one cable take? Two separate things cost time, and they have different causes. Here is one packet on one cable, timed in microseconds (µs, a millionth of a second).',
  'A sender puts bits on the line one after another, like cars leaving a car park through one gate. This packet has 10,000 bits, and 100 of them leave in every microsecond. So the last bit leaves 10,000 ÷ 100 = '+ch7_v('100 µs','tr')+' after the first. That time, from the first bit out to the last bit out, is the '+ch7_tm('transmission delay','transmission delay','100 µs','tr')+'.',
  'Each bit then has to cross the cable. It is 40 km long, which is 40,000 m, and a bit covers 200 m in every microsecond. So the trip takes 40,000 ÷ 200 = '+ch7_v('200 µs','pg')+'. That time, for one bit from one end to the other, is the '+ch7_tm('propagation delay','propagation delay','200 µs','pg')+'.',
  'The figure stops the clock at 150 µs, where the two delays are easiest to tell apart. The sender finished at 100 µs, so all 10,000 bits are already out. The first bit needs 200 µs to arrive, so none has. Above is the cable at that moment. Below, time runs downward from sender to receiver, and '+ch7_lk('the shaded band','packet')+' is the packet. Move the time, or press Play.',
  'The last bit leaves at 100 µs and still needs its own 200 µs for the trip, so the receiver has the whole packet after both delays added: 100 + 200 = '+ch7_v('300 µs')+'. <b>Transmission is about how fast bits are put on the line. Propagation is about how far each one travels.</b>'),
 b:'<div id="ch7-delay1"></div>',after:'ch7_delay1',
 key:'Transmission delay: first bit out to last bit out. Propagation delay: one bit, from one end to the other.'},

{id:'which-knob',s:2,t:'Delay, rate and loss',h:'Which delay did you change?',
 idea:ch7_p('Somebody wants to buy a faster link. Will packets arrive sooner? That depends on which of the two delays is the large one, so work out both. The packet has '+ch7_v('10,000 bits','w:tr')+', and the sender puts '+ch7_v('100 million bits','w:tr')+' on the line each second, a rate written 100 Mbps. (1 µs is a millionth of a second.) The rate says how many bits leave in one second. So the time to push the whole packet out is its length divided by the rate:',
  ch7_disp(ch7_f('transmission = length ÷ rate<br>= 10,000 ÷ 100,000,000 s<br>= 0.0001 s = 100 µs','w:tr tr')),
  'The cable is '+ch7_v('2,000 m','w:pg')+' long, and a signal in it covers '+ch7_v('2 × 10<sup>8</sup> m','w:pg')+' each second. The time one bit needs for the trip is the distance divided by this speed:',
  ch7_disp(ch7_f('propagation = distance ÷ speed<br>= 2,000 ÷ 200,000,000 s<br>= 0.00001 s = 10 µs','w:pg pg')),
  'Pushing the packet out takes 100 µs, and the trip only 10 µs, so the packet is complete at the other end after 110 µs. Transmission is the large part, so here a faster link does help. Ten times the rate divides '+ch7_lk('the transmission','tr')+' by ten, to 10 µs, and the total falls from 110 to 20 µs. The propagation does not move, because the rate is not in its formula. In the same way a cable of '+ch7_v('5,000 m')+' stretches only '+ch7_lk('the propagation','pg')+', to 5,000 ÷ 200,000,000 s = '+ch7_v('25 µs')+'.',
  '<b>Buying a faster link never makes the distance shorter.</b> Watch the units too: a byte is 8 bits.'),
 b:'<div id="ch7-knob"></div>',after:'ch7_knob',
 key:'Length and rate set transmission. Distance and signal speed set propagation. Turn bytes into bits first.'},

{id:'tell-delays',"s":2,"t":"Check · Transmission or propagation","h":"Which delay changes?","q":"<p>One packet, one link. Each line changes something. Which delay changes with it?</p>","kind":"np-grid","a":{"chain":false,"rows":[[{"head":"The packet is twice as long"},{"a":"transmission","norm":"text","sel":["transmission","propagation","both","neither"]}],[{"head":"The cable is twice as long"},{"a":"propagation","norm":"text","sel":["transmission","propagation","both","neither"]}],[{"head":"The link sends ten times as many bits per second"},{"a":"transmission","norm":"text","sel":["transmission","propagation","both","neither"]}],[{"head":"In the new cable signals travel faster"},{"a":"propagation","norm":"text","sel":["transmission","propagation","both","neither"]}],[{"head":"A longer packet on a shorter cable"},{"a":"both","norm":"text","sel":["transmission","propagation","both","neither"]}],[{"head":"The sender has a faster processor"},{"a":"neither","norm":"text","sel":["transmission","propagation","both","neither"]}]]},"why":"Transmission is length ÷ rate. Propagation is distance ÷ speed. A change counts only if it touches one of these four numbers.","hint":"Write the two formulas. Which of the four numbers changes?","src":"Generated"},

{id:'inside-router',s:2,t:'Delay, rate and loss',h:'Waiting inside a router',
 idea:ch7_p('The packet has reached a router. It does not leave at once, and the figure shows the two reasons.',
  'Arrivals wait their turn in '+ch7_lk('the input queue','inq')+'. '+ch7_lk('The processor','cpu')+' takes one packet at a time, checks it for errors, reads the destination and picks the way out. That work is the '+ch7_tm('processing delay','processing delay','','cpu')+'. It differs a little per packet, so an average is used.',
  'The way out may be busy sending another packet. Then ours waits again, in '+ch7_lk('the output queue','outq')+'. The time spent in both queues is the '+ch7_tm('queuing delay','queuing delay','','inq outq')+'.',
  'An airport works the same way: planes wait to land, and planes wait to take off.',
  '<b>Processing is work done on this packet. Queuing is waiting for other packets.</b>'),
 b:'<div id="ch7-router"></div>',after:'ch7_router',
 key:'Processing delay: the router\'s work on the packet. Queuing delay: its wait in the input and output queues.'},

{id:'total-delay',s:2,t:'Delay, rate and loss',h:'Adding it up from end to end',
 idea:ch7_p('To find out when a packet reaches its destination, add up all four delays over the whole path: <span class="tm" data-t="transmission delay">transmission</span>, <span class="tm" data-t="propagation delay">propagation</span>, <span class="tm" data-t="processing delay">processing</span> and <span class="tm" data-t="queuing delay">queuing</span>. The only question is how often each one occurs. The figure has '+ch7_lk('two routers','node:R1 node:R2')+', so three links. On each link, transmission takes 100 µs and propagation 200 µs. Processing a packet takes 20 µs, and it waits 50 µs in each router. Play it.',
  'Every link ends at a machine that processes the packet, and the last of these is the destination. So '+ch7_lk('transmission, propagation and processing occur three times','t:tr t:pg t:pr')+'.',
  ch7_lk('Queuing is counted only in the routers','t:qu queue')+', so it occurs twice.',
  ch7_disp(ch7_f('3 × (100 + 200 + 20) + 2 × 50 = 1,060 µs','t:total')),
  'In general, '+ch7_S('n','2 here','node:R1 node:R2','routers')+' routers make '+ch7_f('n + 1')+' links:',
  ch7_disp(ch7_f('total = (n + 1) × (transmission + propagation + processing) + n × queuing')),
  '<b>Three of the delays count links. Queuing counts routers.</b> Practice: “Delay from end to end”.')+
  '<p>In a question, count the routers first. The links are one more.</p>',
 b:'<div id="ch7-total"></div>',after:'ch7_total',
 key:ch7_S('n','','','routers')+' routers make '+ch7_f('n + 1')+' links: '+ch7_f('n + 1')+' of transmission, propagation and processing, but '+ch7_S('n','','','routers')+' of queuing.'},

{id:'check-delay',"s":2,"t":"Check · Delays","h":"Add the delays yourself","q":"<p>A packet crosses 3 routers. On every link, transmission takes 40 µs and propagation 10 µs. Every router and the destination take 5 µs to process it, and it waits 20 µs in each router.</p>","kind":"np-grid","a":{"rows":[[{"head":"Links on the path"},{"a":"4","norm":"num","slips":{"3":{"why":"That counts routers. Three routers stand between four links.","tag":"links-as-routers"}}}],[{"head":"Total delay in µs"},{"a":"280","norm":"num","slips":{"75":{"why":"That is one link and one router. Add up the whole path.","tag":"one-hop-only"},"220":{"why":"The waiting in the routers is missing.","tag":"no-queuing"},"225":{"why":"That uses three links instead of four.","tag":"links-as-routers"},"275":{"why":"The destination processes the packet too.","tag":"no-last-processing"},"300":{"why":"That queues the packet four times. Only the 3 routers have a queue.","tag":"queue-at-destination"}}}]]},"why":"4 × (40 + 10 + 5) + 3 × 20 = 220 + 60 = 280 µs. Three delays count links, queuing counts routers.","hint":"Draw the path first. How many links does it have?","src":"Generated"},

{id:'throughput',s:2,t:'Delay, rate and loss',h:'The narrowest pipe decides',
 idea:ch7_p('A long download raises another question: how many bits get through each second? That number is the '+ch7_tm('throughput')+'.',
  'The path in the figure has three links, drawn as pipes. Link 1 brings '+ch7_v('200 kbps','l:1')+', 200,000 bits each second, into router '+ch7_N('R1')+', but '+ch7_lk('link 2 takes only 100 kbps','l:2')+', so the rest has to wait. '+ch7_lk('Link 3','l:3')+' could carry '+ch7_v('150 kbps','l:3')+', but only 100 ever reach it.',
  ch7_disp(ch7_f('throughput = smallest of 200, 100, 150 = 100 kbps','thr')),
  'That slowest link is the '+ch7_tm('bottleneck','bottleneck','link 2, 100 kbps','l:2')+'. Widen it, and another link takes its place.',
  'On the Internet, the long middle part, the backbone, runs at gigabits per second. The bottleneck is usually one of the two links at the ends: a server on 100 Mbps and a user on a 40 kbps telephone line give 40 kbps.',
  '<b>Never average the rates. The slowest link sets the pace.</b>')+
  '<p>A transfer time follows from it. A file of 5 MB is 5,000,000 × 8 = 40,000,000 bits. If the slowest link of the path carries 1 Mbps, the file needs 40,000,000 / 1,000,000 = 40 seconds, whatever the faster links do.</p>',
 b:'<div id="ch7-pipes"></div>',after:'ch7_pipes',
 key:'Throughput of a path = the rate of its slowest link, the bottleneck.'},

{id:'packet-loss',s:2,t:'Delay, rate and loss',h:'When the queue has no room left',
 idea:ch7_p('At the bottleneck, packets arrive faster than they leave. The extra ones wait in '+ch7_lk('the router\'s buffer','buf')+', the memory that holds its queue. This one has room for five packets.',
  'While little traffic arrives, the buffer is nearly empty. As the traffic nears what the router can send, the queue grows, and every packet waits longer.',
  'Beyond that the buffer fills, and '+ch7_lk('the next packet to arrive is dropped','drop')+'. This is the main cause of '+ch7_tm('packet loss')+' in a network.',
  'Now the trouble feeds itself. The receiver still needs the lost packet, so the sender sends a copy. The copy is extra traffic for a router that is already full. More packets are dropped, and more copies follow. This spiral is '+ch7_tm('congestion collapse')+'.',
  '<b>A full buffer loses packets, and resending them adds to the traffic that filled it.</b>')+
  '<p>So much for the trip of a packet: how long it takes, how many bits get through, and how packets are lost. One thing was left open all the time. What is in the address that every router reads?</p>',
 b:'<div id="ch7-buffer"></div>',after:'ch7_buffer',
 key:'Near capacity: long queues. Above it: full buffer, dropped packets, copies, more traffic.'},

{id:'check-congestion',s:2,t:'Check · Who is overwhelmed?',h:'Flow control or congestion?',
 q:'<p>A fast server streams to a phone that cannot read the data as quickly as it comes. The routers between them are almost idle. What is needed?</p>',
 o:['Congestion control, because data is arriving faster than it can be handled','Flow control, with the phone telling the server to slow down','A larger buffer in the routers, so that nothing is dropped on the way','A virtual circuit, so that the packets reach the phone in order'],a:1,
 why:'The network has room to spare. One receiver is overwhelmed by one sender, and only feedback from that receiver can slow the sender down.',
 miss:{0:{why:'Congestion is too many packets inside the network. Here the routers are idle and only the receiver is behind.',tag:'flow-vs-congestion'},2:{why:'The routers are not the ones falling behind. More room in them would not make the phone read faster.',tag:'wrong-place'},3:{why:'Order is not the problem. A fixed path delivers the same amount of data to the same slow phone.',tag:'wrong-problem'}},
 whyNot:{0:'The network is idle; only the receiver is behind.',2:'The routers are not full.',3:'Order is not the problem.'},
 hint:'Who is behind: the network, or the receiver?',src:'Generated'},

/* ---------- 3 Addresses and blocks ---------- */
{id:'an-address',s:3,t:'Addresses and blocks',h:'An address names a connection',
 idea:ch7_p('Every router so far read "the destination address". The rules for it belong to the Internet Protocol, IP. Versions 4 and 6 are in use, and this chapter is about version 4.',
  'An '+ch7_tm('IPv4 address')+' is a 32-bit number, usually written like '+ch7_A('128.11.3.31')+'. It does not name a machine. It names one connection of a machine to a network.',
  ch7_lk('The router in the figure joins three networks','rt')+', so it has '+ch7_lk('three addresses','if')+'. '+ch7_lk('A laptop','lap')+' carried to another network may get a new one.',
  'The whole Internet uses this one system, and no two connections in it share an address. The set of all addresses, the '+ch7_tm('address space')+', holds '+ch7_f('2<sup>32</sup> = 4,294,967,296')+' of them.',
  '<b>One connection, one address.</b> Four billion sounds like plenty. It was not.'),
 b:'<div id="ch7-conn"></div>',after:'ch7_conn',
 key:'An IPv4 address is 32 bits and names one connection, so a router on three networks has three.'},

{id:'notations',s:3,t:'Addresses and blocks',h:'Three ways to write 32 bits',
 idea:ch7_p('The figure shows one address written three ways. Routers work on '+ch7_lk('the 32 bits','binary')+'. People find those hard to read, so the bits are cut into four bytes of 8.',
  'In '+ch7_tm('dotted decimal')+' each byte is written as '+ch7_lk('an ordinary number','decimal')+' from 0 to 255, with dots between. In hexadecimal each byte becomes '+ch7_lk('two digits','hex')+', one for every 4 bits. Four bits reach 15, so after 9 the digits go on as letters: A is 10, B is 11, up to F, 15. '+ch7_B('0000 1011')+' is 0 and 11, written 0B. (Octal uses 3 bits per digit.)',
  'To turn a byte into decimal, add the '+ch7_lk('weights','weights')+' above its ones. Take the second byte, '+ch7_B('00001011','byte:2')+':',
  ch7_disp(ch7_f('8 + 2 + 1 = 11','byte:2')),
  'To go back, subtract the largest weight that still fits, again and again: '+ch7_f('31 = 16 + 8 + 4 + 2 + 1','byte:4')+', so '+ch7_B('00011111','byte:4')+'.',
  '<b>The dots are only for the eye. The address is one 32-bit number.</b> Click any bit to flip it.'),
 b:'<div id="ch7-notation"></div>',after:'ch7_notation',
 key:'Byte weights: 128, 64, 32, 16, 8, 4, 2, 1. One byte is two hexadecimal digits.'},

{id:'prefix-suffix',s:3,t:'Addresses and blocks',h:'First the network, then the machine',
 idea:ch7_p('A router cannot keep a line for each of four billion addresses. A post office has the same problem and solves it with order: first the country, then the city, then the street.',
  'An IPv4 address has two levels. '+ch7_lk('The bits on the left','prefix')+', the '+ch7_tm('prefix','prefix','the first 16 bits','prefix')+', name the network. '+ch7_lk('The bits that remain','suffix')+', the '+ch7_tm('suffix','suffix','the last 16 bits','suffix')+', name one connection inside it.',
  'All addresses in a network share the same prefix. The figure shows '+ch7_A('128.11.3.31')+' with a prefix of '+ch7_v('16 bits','prefix')+': '+ch7_v('128.11','byte:1 byte:2')+' is the network, and '+ch7_v('3.31','byte:3 byte:4')+' is the machine\'s place in it.',
  'The length of the prefix is called '+ch7_S('n','16 here','prefix')+'. The suffix has the other '+ch7_f('32 − n','suffix')+' bits.',
  '<b>A router far away needs only the prefix. The suffix matters once the packet has reached its network.</b>',
  'Where should the line between them be drawn? The first answer was a fixed one.'),
 b:'<div id="ch7-presuf"></div>',after:'ch7_presuf',
 key:'Prefix, '+ch7_S('n')+' bits: the network. Suffix, '+ch7_f('32 − n')+' bits: the connection inside it.'},

{id:'classes',s:3,t:'Addresses and blocks',h:'The first answer: five fixed classes',
 idea:ch7_p('Some organizations are huge and some are small, so the designers offered three prefix lengths: 8, 16 and 24 bits. This was '+ch7_tm('classful addressing')+'.',
  'The bar is the whole address space. The first bits of an address say which '+ch7_tm('class')+' it is in. Addresses that start with '+ch7_B('0','A')+' are '+ch7_lk('class A','A')+'. The first bit is 0 in exactly half of all addresses, so class A is half of everything. Those that start with '+ch7_B('10','B')+' are '+ch7_lk('class B','B')+', half of what is left, and those with '+ch7_B('110','C')+' are '+ch7_lk('class C','C')+', half again.',
  ch7_lk('Class D','D')+' sends one packet to a group of machines, called '+ch7_tm('multicast')+', and '+ch7_lk('class E','E')+' was kept in reserve. Neither is split into prefix and suffix.',
  'People read dotted decimal, so turn the starting bits into ranges of the first byte. A class B byte starts with 10. The smallest such byte is 10000000 = 128, and the largest is 10111111 = 191. So every first byte from 128 to 191 is class B. The other classes get their ranges the same way, as in the table.',
  'Now the first byte is enough. '+ch7_A('130.34.54.12')+' starts with 130, between 128 and 191, so it is '+ch7_lk('class B','B')+' with a 16-bit prefix: network '+ch7_v('130.34')+', machine '+ch7_v('54.12')+'.',
  '<b>The first byte gives the class, and the class gives the prefix length.</b>'),
 b:'<div id="ch7-classes"></div>',after:'ch7_classes',
 key:'A: 0 to 127, 8 bits. B: 128 to 191, 16 bits. C: 192 to 223, 24 bits. D: 224 to 239, multicast. E: 240 to 255, reserved.'},

{id:'class-waste',s:3,t:'Addresses and blocks',h:'300 computers fit no class',
 idea:ch7_p('A company has '+ch7_v('300 computers')+' and asks for addresses. A '+ch7_lk('class C network','w:C')+' has an 8-bit suffix, so '+ch7_f('2<sup>8</sup> = 256')+' addresses. Too few.',
  'The next size is '+ch7_lk('class B','w:B')+', with '+ch7_f('2<sup>16</sup> = 65,536')+'. The company uses 300, and more than 65,000 addresses sit idle.',
  'Class A was worse. It has an 8-bit prefix, but the first of those bits is always 0, so only 7 bits can tell organizations apart: '+ch7_f('2<sup>7</sup> = 128')+' of them in the whole world. Each one gets the other 24 bits as its suffix, '+ch7_f('2<sup>24</sup>')+', about 16 million addresses, far more than almost any organization can use. And class E, a sixteenth of the space, was kept in reserve and hardly used at all.',
  'So free addresses ran out while most of the space sat unused. This is '+ch7_tm('address depletion')+'.',
  'The long-term cure is version 6, with longer addresses, but that changes the packet itself. The cure that could start at once kept the 32 bits and dropped the classes: give each organization '+ch7_lk('a block that fits','w:X')+'. For 300 computers that is 512, the first power of 2 that is at least 300. (A third help, '+ch7_tm('NAT')+', lets many machines share one address.)',
  '<b>The fault was not the 32 bits. It was having only three sizes.</b>'),
 b:'<div id="ch7-waste"></div>',after:'ch7_waste',
 key:'Fixed classes wasted the space. Classless addressing keeps 32 bits and lets the prefix have any length.'},

{id:'slash',s:3,t:'Addresses and blocks',h:'The prefix length is written after a slash',
 idea:ch7_p('Without <span class="tm" data-t="classful addressing">classes</span>, the first byte no longer tells you where the prefix ends. Somebody has to say it.',
  'So the prefix length is written after the address, behind a slash. '+ch7_A('230.8.24.56/26','cidr')+' means that the first '+ch7_v('26 bits','prefix')+' are the prefix. This is '+ch7_tm('slash notation')+', or CIDR.',
  'All the addresses that share those 26 bits form a '+ch7_tm('block','block','230.8.24.0 to 230.8.24.63','range')+'. The suffix has '+ch7_v('6 bits','suffix')+' left. Each bit can be 0 or 1, so six bits can be filled in 2 × 2 × 2 × 2 × 2 × 2 = 64 ways, and each way is one address. The size of the block, called '+ch7_S('N','64 here','size')+', is',
  ch7_disp(ch7_f('N = 2<sup>32 − n</sup> = 2<sup>6</sup> = 64 addresses','size')),
  'Move the slider. The address stays the same while '+ch7_lk('its block','range')+' grows or shrinks. One bit less in the prefix doubles the block. One bit more halves it.',
  '<b>An address alone never tells you its block. You need the prefix length as well.</b>'),
 b:'<div id="ch7-slash"></div>',after:'ch7_slash',
 key:ch7_f('/n')+': the first '+ch7_S('n')+' bits are the prefix. The block has '+ch7_f('2<sup>32 − n</sup>')+' addresses, so a larger '+ch7_S('n')+' means a smaller block.'},

{id:'first-last',s:3,t:'Addresses and blocks',h:'From one address to its whole block',
 idea:ch7_beats([
  {t:'The question',show:'w:addr',p:'You are given one address, '+ch7_A('167.199.170.82/27','w:addr')+'. How many addresses are in its block, and what are the first and the last? The figure lays the answer out as you would on paper.'},
  {t:'How many',show:'w:addr',p:['The suffix has '+ch7_f('32 − 27 = 5')+' bits, so',ch7_disp(ch7_f('N = 2<sup>5</sup> = 32 addresses'))]},
  {t:'Find the byte to open',show:'w:addr',p:'Three bytes make 24 bits, so a 27-bit prefix covers them and goes 3 bits into the fourth. Only that byte needs binary: '+ch7_f('82 = 64 + 16 + 2')+', so '+ch7_B('01010010')+'. Its first 3 bits, '+ch7_B('010')+', belong to the prefix. The other 5, '+ch7_B('10010')+', are the suffix.'},
  {t:'First address: suffix all 0',show:'w:first',build:'w:first',p:'Keep the prefix and set every suffix bit to 0. '+ch7_B('01000000')+' is '+ch7_v('64')+', so the first address is '+ch7_A('167.199.170.64/27','w:first')+'.'},
  {t:'Last address: suffix all 1',show:'w:last',build:'w:last',p:['Set every suffix bit to 1. '+ch7_B('01011111')+' is '+ch7_v('95')+', so the last address is '+ch7_A('167.199.170.95/27','w:last')+'.','<b>Check: from 64 to 95 is 32 addresses, the count you started with.</b>']}]),
 b:'<div id="ch7-firstlast"></div>',after:'ch7_firstlast',
 key:'Keep the prefix bits. Suffix all 0: first address. Suffix all 1: last address. Count: '+ch7_f('2<sup>32 − n</sup>')+'.'},

{id:'step-block',"s":3,"t":"Check · One address, its block","h":"Find the block yourself","q":"<p>A computer has the address 193.70.5.141/28. Only the last byte is split. Work it out on paper.</p>","kind":"np-grid","a":{"rows":[[{"head":"Addresses in the block"},{"a":"16","norm":"num","slips":{"14":{"why":"That leaves out the first and the last address. Count all of them.","tag":"usable-count"},"28":{"why":"That is the prefix length. The suffix has 32 − 28 = 4 bits.","tag":"prefix-as-size"}}}],[{"head":"Last byte in binary"},{"a":"10001101","norm":"bin"}],[{"head":"Last byte of the first address"},{"a":"128","norm":"num","slips":{"129":{"why":"The first address has all suffix bits 0.","tag":"first-host"},"141":{"why":"That is the address you were given, not the start of its block.","tag":"given-as-first"}}}],[{"head":"Last byte of the last address"},{"a":"143","norm":"num","slips":{"142":{"why":"The last address has all suffix bits 1.","tag":"last-host"},"144":{"why":"That is the first address of the next block.","tag":"one-too-far"}}}]]},"why":"4 suffix bits give 16 addresses. 141 is 1000 1101: the first four bits belong to the prefix. Suffix 0000 gives 128, suffix 1111 gives 143.","hint":"How many bits are left for the suffix?","src":"Generated"},

{id:'mask',s:3,t:'Addresses and blocks',h:'How a computer does the same thing',
 idea:ch7_beats([
  {t:'Ones for the prefix, zeros for the suffix',show:'w:mask',p:['A program cannot see "/27". It is given a second 32-bit number, the '+ch7_tm('mask','mask','255.255.255.224','w:mask')+': a 1 wherever the prefix is, a 0 wherever the suffix is. For /27 that is 27 ones and then 5 zeros.','Cut it into bytes. Three are all ones, 255 each. The last is '+ch7_B('11100000')+' = 128 + 64 + 32 = 224. So the mask is '+ch7_A('255.255.255.224','w:mask')+'.']},
  {t:'AND gives the first address',show:'w:and',p:['AND compares two bits and gives 1 only if both are 1. So under a 1 of the mask the bit stays, and under a 0 it becomes 0. The prefix is kept and the suffix is cleared. In the last byte:',ch7_disp(ch7_f('01010010 AND 11100000<br>= 01000000 = 64','w:and'))]},
  {t:'NOT turns the mask around',show:'w:not',p:['NOT flips every bit, so now the ones sit on the suffix:',ch7_disp(ch7_f('NOT 11100000 = 00011111 = 31','w:not')),'The suffix can be anything from 0 to 31. That is '+ch7_f('31 + 1 = 32')+' addresses.']},
  {t:'OR gives the last address',show:'w:or',p:['OR gives 1 if at least one of the two bits is 1. With the flipped mask, every suffix bit becomes 1 and the prefix stays:',ch7_disp(ch7_f('01010010 OR 00011111<br>= 01011111 = 95','w:or'))]},
  {t:'Is it a mask?',show:'w:mask',p:['The ones always come first, so a mask byte is 0, 128, 192, 224, 240, 248, 252, 254 or 255. '+ch7_A('255.225.0.0')+' is not a mask: 225 is '+ch7_B('11100001')+', with a 1 after zeros.','<b>The mask and the /27 say the same thing. AND with the mask gives the first address.</b>']}]),
 b:'<div id="ch7-mask"></div>',after:'ch7_mask',
 key:'Mask: '+ch7_S('n')+' ones, then zeros. Address AND mask: first. Address OR NOT mask: last. NOT mask + 1: count.'},

{id:'fast-byte',s:3,t:'Addresses and blocks',h:'The fast way on paper: one byte, one step',
 idea:ch7_beats([
  {t:'The question',show:'k:0',p:'Find the first and last address of the block that contains '+ch7_A('200.107.16.17/18','k:0')+'. Writing 32 bits works, but one byte is enough.'},
  {t:'Which byte',show:'k:1',build:'k:1',p:'The prefix covers two whole bytes, 16 bits, and 2 bits of '+ch7_lk('the third','k:1')+'. Copy the bytes before it. The bytes after it are 0 in the first address and 255 in the last.'},
  {t:'The mask in that byte',show:'k:2',build:'k:2',p:'Two ones, then six zeros: '+ch7_B('11000000','k:2')+', which is '+ch7_f('128 + 64 = 192','k:2')+'.'},
  {t:'The step between blocks',show:'k:3',build:'k:3',p:'The six suffix bits of this byte can count 64 values, and '+ch7_f('256 − 192 = 64','k:3')+' gives that at once. So blocks start every 64 in this byte: at 0, 64, 128 and 192.'},
  {t:'Where the address falls',show:'k:4 line',build:'k:4 line',p:['The third byte is '+ch7_v('16')+'. The start at or below it is '+ch7_v('0')+'. The next block starts at '+ch7_v('64')+', so this one ends at '+ch7_v('63')+':',ch7_disp(ch7_A('200.107.0.0')+' to '+ch7_A('200.107.63.255')),'<b>The step is 256 minus the mask byte, and every block starts at a multiple of the step.</b> Practice: “First and last address”.']}]),
 b:'<div id="ch7-fast"></div>',after:'ch7_fast',
 key:'Step = 256 − mask byte. First: the multiple of the step at or below your byte. Last: one before the next multiple.'},

{id:'check-block',s:3,t:'Check · Find the block',h:'Which block is it in?',
 q:'<p>Which block does '+ch7_A('52.17.200.77/20')+' belong to?</p>',
 o:['52.17.200.0 to 52.17.200.255','52.17.192.0 to 52.17.207.255','52.17.200.0 to 52.17.215.255','52.17.192.0 to 52.17.255.255'],a:1,
 why:'20 bits are two bytes and 4 bits of the third. The mask there is 240, so the step is 256 − 240 = 16. The multiple of 16 at or below 200 is 192, and the next is 208. The block is 192.0 to 207.255.',
 miss:{0:{why:'That keeps three whole bytes, which is /24. A /20 ends 4 bits into the third byte.',tag:'prefix-as-24'},2:{why:'The width, 16, is right, but a block cannot start at 200. Starts are multiples of 16, and 200 is not one.',tag:'start-not-multiple'},3:{why:'That uses a step of 64, which belongs to /18. For /20 the third byte of the mask is 240.',tag:'wrong-step'}},
 whyNot:{0:'That is the /24.',2:'200 is not a multiple of 16.',3:'A step of 64 belongs to /18.'},
 hint:'Mask byte, step, then the multiple at or below 200.',src:'Practice quiz, Ch. 7, Q86 (one option changed)'},

{id:'network-address',s:3,t:'Addresses and blocks',h:'What the router keeps',
 idea:ch7_p('Why hunt for the first address of a block? Because it is the one routers store. It is called the '+ch7_tm('network address')+', and it stands for the whole network.',
  'The router in the figure joins three networks, each through one '+ch7_tm('interface')+', its point of connection to a network. The list it looks destinations up in is its '+ch7_tm('forwarding table')+': '+ch7_lk('a network address and the interface that leads there','tab')+'.',
  'A packet arrives for '+ch7_A('167.199.170.82','pkt')+'. The router tries the lines in turn: keep as many bits as the prefix has, clear the rest, and compare. With /16 that leaves 167.199.0.0, not the address in the line. With '+ch7_lk('the /27 line','hit')+' it leaves '+ch7_A('167.199.170.64','na')+', exactly its network address. The packet leaves through interface 2.',
  'A network of 32 machines, or of 65,536, costs the router one line.',
  '<b>The first address is the name of the network.</b>'),
 b:'<div id="ch7-fwd"></div>',after:'ch7_fwd',
 key:'Clear the suffix of the destination. If the result is the network address in a line, that line gives the interface.'},

{id:'usable',s:3,t:'Addresses and blocks',h:'Addresses or hosts? Read the question',
 idea:ch7_p('A block of '+ch7_v('64 addresses')+' cannot serve 64 computers. '+ch7_lk('The first address','u:first')+' is the network\'s own name. '+ch7_lk('The last one','u:last')+' is the '+ch7_tm('broadcast address')+', which means "every machine in this network". Neither may be given to a computer.',
  'What remains is for '+ch7_tm('usable hosts','usable hosts','64 − 2 = 62','u:mid')+'. A '+ch7_tm('host')+' is a computer at the edge of the network, like Alice\'s or Bob\'s.',
  ch7_disp(ch7_f('usable = N − 2 = 64 − 2 = 62','u:mid')),
  'The words of a question tell you which count it wants. "A subnet of 64 addresses" is a /26. "A network for 63 hosts" needs '+ch7_f('63 + 2 = 65')+' addresses. 64 is too few, so it takes 128, a /25.',
  'In this course, sizes are counted in addresses unless the question says hosts.',
  '<b>If it says hosts, add 2 before you round up.</b>'),
 b:'<div id="ch7-usable"></div>',after:'ch7_usable',
 key:'Usable hosts = '+ch7_f('N − 2')+': the first address names the network, the last one is the broadcast address.'},

/* ---------- 4 Subnetting ---------- */
{id:'block-size',s:4,t:'Subnetting',h:'How large must the block be?',
 idea:ch7_p('You can now read any block. The job that is left is to make them, so that everyone who asks gets enough addresses. Start with one request.',
  'A company that connects others to the Internet, an '+ch7_tm('ISP')+', asks for '+ch7_v('1,000 addresses')+'. A block is everything that shares a prefix, and each bit the suffix gains doubles it. So the sizes are 256, 512, 1,024, 2,048, with nothing between them.',
  ch7_lk('512 is too few','z:0')+'. '+ch7_lk('1,024 is the first size that is enough','z:1')+', so the ISP gets that, and 24 addresses are spare. To write the block down, we also need its prefix length. Since '+ch7_f('1,024 = 2<sup>10</sup>')+', the suffix has 10 bits, and the prefix has the rest of the 32. In the formula '+ch7_S('N','1,024 here','z:1')+' is the number of addresses and '+ch7_S('n','22 here')+' is the length of the prefix:',
  ch7_disp(ch7_f('n = 32 − log<sub>2</sub> N = 32 − 10 = 22')),
  'The logarithm only asks which power of 2 the size is. For 1,024 the answer is 10. So the ISP gets a /22.',
  '<b>Round the request up to a power of 2. The power gives the prefix.</b>'),
 b:'<div id="ch7-size"></div>',after:'ch7_size',
 key:'Round up to a power of 2, '+ch7_S('N')+'. Then '+ch7_f('n = 32 − log<sub>2</sub> N')+'.'},

{id:'block-rules',s:4,t:'Subnetting',h:'A block cannot start just anywhere',
 idea:ch7_p('In '+ch7_A('14.24.74.0/24')+', a department needs 64 addresses, and the next free one is .16, because .0 to .15 are already used. May its block run from '+ch7_lk('.16 to .79','placed')+'? That is 64 addresses, the right number.',
  'Look at '+ch7_lk('the bits','bits')+'. A block of 64 has 6 suffix bits, so all its addresses must share the other 26. In the last byte, '+ch7_lk('the first address','w:first')+' is 16, '+ch7_B('00010000','w:first')+', and '+ch7_lk('the last','w:last')+' is 79, '+ch7_B('01001111','w:last')+'. One begins with '+ch7_B('00','w:first')+', the other with '+ch7_B('01','w:last')+'. They do not share a prefix, so '+ch7_lk('no /26 covers this run','verdict')+'.',
  'Now choose .64 in the figure. The suffix counts from all 0 to all 1 while the prefix stays '+ch7_B('01')+'. It works because 64 itself ends in six zeros: it is a '+ch7_tm('multiple of the size','aligned')+'.',
  'Larger blocks obey the same rule, one byte further left. 1,024 addresses are '+ch7_f('1,024 ÷ 256 = 4')+' steps of the third byte, so that byte must be a multiple of 4. '+ch7_A('18.14.12.0/22')+' is a block. A /22 cannot start at 18.14.13.0.',
  '<b>The first address must be a multiple of the size.</b>'),
 b:'<div id="ch7-align"></div>',after:'ch7_align',
 key:'A block of '+ch7_S('N')+' addresses starts at a multiple of '+ch7_S('N')+'. Anywhere else, its addresses do not share one prefix.'},

{id:'step-place',"s":4,"t":"Check · Size and start","h":"Place one block yourself","q":"<p>A department needs 35 addresses. In the block 60.4.9.0/24 everything before .80 is taken.</p>","kind":"np-grid","a":{"rows":[[{"head":"Size of its block"},{"a":"64","norm":"num","slips":{"32":{"why":"32 is too small for 35.","tag":"rounded-down"},"35":{"why":"A block is a power of 2. Round up.","tag":"not-power-of-two"},"40":{"why":"40 is not a power of 2.","tag":"not-power-of-two"}}}],[{"head":"Prefix length"},{"a":"/26","norm":"text","slips":{"/27":{"why":"A /27 has 32 addresses, too few.","tag":"prefix-off-by-one"},"/25":{"why":"A /25 has 128 addresses, twice the need.","tag":"prefix-off-by-one"}}}],[{"head":"Last byte of the lowest possible start"},{"a":"128","norm":"num","slips":{"64":{"why":".64 to .79 are taken.","tag":"overlap"},"80":{"why":"80 is not a multiple of 64, so no block of 64 starts there.","tag":"misaligned"},"96":{"why":"96 is a multiple of 32, not of 64.","tag":"misaligned"}}}]]},"why":"35 rounds up to 64 = 2⁶, so the prefix is 32 − 6 = 26. The start must be a multiple of 64: after 80 the next one is 128.","hint":"Which numbers may a block of that size start at?","src":"Generated"},

{id:'equal-subnets',s:4,t:'Subnetting',h:'Splitting a block into equal parts',
 idea:ch7_p('An organization rarely wants one large network. It wants one for each department, carved out of the block it already has. Each part is a '+ch7_tm('subnet')+'.',
  'Each part needs a prefix of its own, so that routers can tell the parts apart. So we make the prefix longer. Take '+ch7_A('14.24.74.0/24','whole')+' and move '+ch7_v('2 bits','subid')+' from the suffix to the prefix. Two bits have '+ch7_f('2<sup>2</sup> = 4')+' values, so there are '+ch7_lk('four subnets','sub:1 sub:2 sub:3 sub:4')+', each a /26 with 64 addresses.',
  'These 2 bits are the number of the subnet. So an address now has three parts: '+ch7_lk('network','netid')+', '+ch7_lk('subnet','subid')+' and '+ch7_lk('host','hostid')+'. The rest of the Internet looks only at the first.',
  'To find one of the equal parts without listing them all, number the parts from 0. The parts before it fill whole sizes, so a part starts at its number times the size. In the /24 above, part 3 comes after parts 0, 1 and 2, which fill 3 × 64 = 192 addresses, so it starts at .192. The figure counts from 1, so there it is the fourth.',
  'A large case works the same way. To split '+ch7_A('130.56.0.0/16')+' into '+ch7_f('1,024 = 2<sup>10</sup>')+' subnets, borrow 10 bits: '+ch7_f('16 + 10 = 26')+'. Each subnet is a /26, and its suffix has 32 − 26 = 6 bits, so 64 addresses. The last one ends where the whole block ends, at '+ch7_A('130.56.255.255')+', so it starts 64 addresses earlier, at '+ch7_A('130.56.255.192')+'.',
  '<b>Each borrowed bit doubles the number of subnets and halves their size.</b> Practice: “Equal subnets, small and very many”.'),
 b:'<div id="ch7-equal"></div>',after:'ch7_equal',
 key:ch7_f('4 = 2<sup>2</sup>')+' subnets: add 2 to the prefix length. '+ch7_f('1,024 = 2<sup>10</sup>')+': add 10. Want 5? Make 8, the next power of 2.'},

{id:'vlsm',s:4,t:'Subnetting',h:'Unequal subnets: the full procedure',
 idea:ch7_beats([
  {t:'The request',press:'Needs',show:'need:A need:B need:C',p:'An organization owns '+ch7_A('14.24.74.0/24','whole')+', 256 addresses. Its departments A, B and C need '+ch7_v('120')+', '+ch7_v('60')+' and '+ch7_v('10')+'. Equal parts of 64 would be too small for the 120, and equal parts of 128 would leave room for only two departments. So each department gets a block of its own size, and with it a prefix length, or mask, of its own. This is called '+ch7_tm('VLSM')+', variable-length subnet masking. Write the needs down from large to small, because a large block can start in fewer places; the next slide shows why that order matters.'},
  {t:'Round every need up',press:'Round up',show:'gets:A gets:B gets:C',p:'A block is a power of 2, so 120 takes 128, 60 takes 64, and 10 takes 16. The striped ends are addresses that go unused. Each size gives a prefix: '+ch7_f('128 = 2<sup>7</sup>','gets:A')+', so '+ch7_f('32 − 7 = 25','pre:A')+'. Check the sum before placing anything: '+ch7_f('128 + 64 + 16 = 208')+', not more than 256.'},
  {t:'Place the 128',press:'Place A',show:'sub:A',p:'Start at the lowest address, .0. A block of 128 covers .0 to .127. The last address is the first plus 128, minus 1, because .0 itself counts.'},
  {t:'Place the 64',press:'Place B',show:'sub:B',p:'The next free address is .128. A block may start only at a multiple of its own size, so ask: is 128 a multiple of 64? It is, twice. So B starts right there.'},
  {t:'Place the 16',press:'Place C',show:'sub:C',p:'The next free address is .192, and '+ch7_f('192 = 12 × 16')+'. C takes .192 to .207.'},
  {t:'Write what is left',press:'What is left',show:'free r:free',p:'The 48 addresses from .208 to .255 stay in reserve. <b>A full answer lists them too.</b> Practice has this with new numbers: “Unequal subnets, with the steps”.'}]),
 b:'<div id="ch7-vlsm"></div>',after:'ch7_vlsm',
 key:'Round up, add up, place large to small. First = next free address. Last = first + size − 1.'},

{id:'largest-first',s:4,t:'Subnetting',h:'Why the largest goes first',
 idea:ch7_p('Every block in that plan could start exactly where the last one ended. That was not luck. Place the same three in another order and see.',
  'With '+ch7_v('10, 120, 60')+', the 16 takes .0 to .15. A block of 128 may start only at a multiple of 128, so at .0 or .128. The .0 is taken, so it skips to .128 and leaves '+ch7_lk('a hole','gap')+'. It also fills the block to the end. Nothing is free after it, so for the 64 you must go back and search the hole.',
  'Now choose '+ch7_v('120, 60, 10')+'. The 128 ends at .127, and the next free address is 128. A multiple of 128 is also a multiple of 64, of 32 and of 16. Any smaller block may start there.',
  'It is always so. After a large block you stand on a multiple of its size, and the next block is the same size or smaller, so its rule is already met.',
  '<b>From large to small, no hole can appear. So if the rounded sizes add up to no more than the block, they fit.</b>'),
 b:'<div id="ch7-order"></div>',after:'ch7_order',
 key:'A multiple of a large power of 2 is a multiple of every smaller one. So after a larger block, the next may start at once.'},

{id:'leftovers',s:4,t:'Subnetting',h:'What is left over, written as blocks',
 idea:ch7_p('The plan left 48 addresses free, .208 to .255. Can they be given out later as one subnet? No: 48 is not a power of 2. They have to be cut into blocks, and two rules decide where: the size must be a power of 2, and the start must be a multiple of the size.',
  'Start at the low end, '+ch7_v('.208')+', and try sizes from large to small. '+ch7_lk('64 is more than what is left','try:64')+'. 32 would fit, but '+ch7_f('208 ÷ 32 = 6.5')+', so a block of 32 may not start here. '+ch7_f('208 ÷ 16 = 13')+', so take '+ch7_lk('a block of 16','f:1')+', '+ch7_A('14.24.74.208/28','f:1')+'.',
  'The next free address is '+ch7_v('.224')+', and 32 are left. '+ch7_f('224 ÷ 32 = 7','try:32')+', a whole number, so '+ch7_lk('a block of 32','f:2')+' takes the rest: '+ch7_A('14.24.74.224/27','f:2')+'.',
  'So the organization can still add a department that needs 32 addresses, but not one that needs 40, even though 48 are free.',
  '<b>Free addresses are useful only as blocks that obey both rules.</b>'),
 b:'<div id="ch7-left"></div>',after:'ch7_left',
 key:'From the low end, take the largest block that still fits and whose size divides the start. Repeat.'},

{id:'vlsm-large',s:4,t:'Subnetting',h:'The same plan with blocks larger than one byte',
 idea:'<p>So far every block fitted inside the last byte. Real plans are bigger, and the two rules do not change: the size is a power of 2, and the first address is a multiple of the size. Only the byte where you check the second rule moves one place to the left.</p>'+
  '<p>A company owns 150.20.16.0/20. Its suffix has 32 − 20 = 12 bits, so it holds 2<sup>12</sup> = 4,096 addresses: the third byte runs from 16 to 31, and each value of it carries a full last byte of 256 addresses. The company needs 1,000, 500, 200 and 60. Round up as before: 1,024, 512, 256 and 64.</p>'+
  '<p>Why the third byte? A block of 1,024 is 1,024 ÷ 256 = 4 whole steps of the third byte, with the last byte running through all of 0 to 255 in each step. So "a multiple of the size" becomes: the third byte must be a multiple of 4. In the same way a block of 512 is 2 steps, so it starts at an even third byte, and a block of 256 is 1 step, so it may start at any third byte. <b>Divide the size by 256; the third byte of the start must be a multiple of the result.</b></p>'+
  '<p>Now place them large to small, each at the next free address, as on the slide about the order. The 1,024 starts at 16.0, since 16 is a multiple of 4, and covers 16, 17, 18 and 19 in the third byte; 1,024 = 2<sup>10</sup>, so it is a /22. The 512 starts at 20.0, an even number, covers 20 and 21, and is a /23. The 256 takes 22.0 to 22.255, a /24. The 64 is smaller than one step, so it lives inside the last byte again: 23.0 to 23.63, a /26.</p>'+
  '<p>What is left runs from 150.20.23.64 to the end of the company\'s block at 31.255. Cut it as in the slide on leftovers: from the low end, take the largest block that may start there. 64 is a multiple of 64 but not of 128, so the first is 23.64/26. The next free address, 23.128, is a multiple of 128, so 23.128/25 takes the rest of that third byte. Then 24.0: 24 is a multiple of 8, and 8 steps are 2,048 addresses, so 24.0/21 runs from 24 to 31 and ends exactly at 31.255.</p>',
 b:'<table class="plain"><tr><th>Needs</th><th>Gets</th><th>Block</th><th>Last address</th></tr><tr><td>1,000</td><td>1,024</td><td>150.20.16.0/22</td><td>150.20.19.255</td></tr><tr><td>500</td><td>512</td><td>150.20.20.0/23</td><td>150.20.21.255</td></tr><tr><td>200</td><td>256</td><td>150.20.22.0/24</td><td>150.20.22.255</td></tr><tr><td>60</td><td>64</td><td>150.20.23.0/26</td><td>150.20.23.63</td></tr><tr><td>left</td><td>64 + 128 + 2,048</td><td>23.64/26, 23.128/25, 24.0/21</td><td>150.20.31.255</td></tr></table>',
 key:'Over 256 addresses, count steps of the third byte: a block of 4 × 256 addresses starts where that byte is a multiple of 4, a block of 2 × 256 where it is even.'},

{id:'two-limits',s:4,t:'Subnetting',h:'When the question gives two limits at once',
 idea:'<p>Questions often squeeze a plan between two demands. Take this one: a /24 must give 6 subnets, each with at least 25 usable hosts. Which prefix length should the subnets have? Each demand pushes the prefix in the opposite direction, so find the limit each one sets, then see whether they meet.</p>'+
  '<p>The hosts set an upper limit. A longer prefix leaves fewer suffix bits and so smaller subnets. 25 hosts need 25 + 2 = 27 addresses, because the network address and the broadcast address cannot be given to a host. The first power of 2 that holds 27 is 32 = 2<sup>5</sup>, so a subnet needs 5 suffix bits. The prefix can therefore be at most 32 − 5 = 27. A /28 would leave only 16 addresses.</p>'+
  '<p>The number of subnets sets a lower limit. Every bit borrowed from the /24 doubles the number of subnets: 2 bits give only 4, 3 bits give 8, which is enough for 6. So the prefix must be at least 24 + 3 = 27.</p>'+
  '<p>Here the two limits meet at exactly /27: 8 subnets of 32 addresses, 30 usable hosts each, and 6 of them are used. If the limits cross, no prefix satisfies both. Try 6 subnets of 40 hosts in a /24: 40 + 2 = 42 addresses need a block of 64, so the prefix can be at most /26, but 6 subnets still need at least /27. At most 26 and at least 27 cannot both hold, so the plan is impossible.</p>'+
  '<p>Some questions use a made-up address space shorter than 32 bits. The size rule is the same: subtract the prefix length from the total number of bits, and raise 2 to that power. In an 8-bit space a /5 leaves 8 − 5 = 3 suffix bits, so 2<sup>3</sup> = 8 addresses.</p>',
 b:'<table class="plain"><tr><th>Demand</th><th>What it needs</th><th>Limit on the prefix</th></tr><tr><td>25 usable hosts</td><td>27 addresses, so 32 = 2<sup>5</sup></td><td>at most 32 − 5 = 27</td></tr><tr><td>6 subnets</td><td>3 borrowed bits, 2<sup>3</sup> = 8</td><td>at least 24 + 3 = 27</td></tr><tr><td>Together</td><td colspan="2">/27: 8 subnets of 32 addresses</td></tr></table>',
 key:'Hosts give the longest prefix allowed, the number of subnets gives the shortest. A plan works only if they meet.'},

{id:'check-vlsm',s:4,t:'Check · Unequal subnets',h:'Where does the last one go?',
 q:'<p>'+ch7_A('200.18.6.0/24')+' is divided among three departments that need 100, 50 and 25 addresses, largest first from the lowest address. Which block does the 25 get?</p>',
 o:['200.18.6.160/27','200.18.6.192/28','200.18.6.192/27','200.18.6.224/27'],a:2,
 why:'Rounded up, the needs are 128, 64 and 32. The first two fill .0 to .191, so the third starts at .192. 32 = 2<sup>5</sup> addresses means /27.',
 miss:{0:{why:'100 + 50 = 150, and 160 is the next multiple of 32. But each department takes its rounded size: 128 + 64 = 192.',tag:'forgot-round-up'},1:{why:'The start is right, but a /28 holds 16 addresses, and 25 do not fit in it.',tag:'prefix-too-long'},3:{why:'That leaves .192 to .223 empty. The next free address, .192, is already a multiple of 32.',tag:'skipped-space'}},
 whyNot:{0:'The first two take 128 + 64 = 192 addresses, not 150.',1:'A /28 holds only 16.',3:'It skips .192 to .223.'},
 hint:'Round all three needs up before you place anything.',src:'Practice quiz, Ch. 7, Q89'},

{id:'cannot-fit',s:4,t:'Subnetting',h:'When the plan is impossible',
 idea:ch7_p('Some requests cannot be met, and a good answer shows why. Two traps look fine at first.',
  '<b>The rounded sizes overflow.</b> Three departments want '+ch7_v('100','r:A')+', '+ch7_v('70','r:B')+' and '+ch7_v('20','r:C')+' addresses out of a /24. That is 190, well under 256. But rounded up they are '+ch7_f('128 + 128 + 32 = 288','total')+', and '+ch7_lk('the last one has nowhere to go','r:C')+'. If the second department can live with 64, everything fits.',
  '<b>The equal share is not a power of 2.</b> Suppose 768 addresses must become exactly 16 equal subnets. The division is easy: '+ch7_f('768 ÷ 16 = 48')+'. But no prefix gives 48 addresses, so the plan fails. Offer what does work: 12 subnets of 64 (/26), or 24 of 32 (/27).',
  '<b>Never compare the needs with the space. Compare the rounded sizes.</b>')+
  '<p>A need that is not a power of 2 does not always need one large block. 192 addresses can also be served as a block of 128 plus a block of 64, if the question allows two blocks for one department.</p>',
 b:'<div id="ch7-nofit"></div>',after:'ch7_nofit',
 key:'Impossible if the rounded sizes add up to more than the block, or if an equal share is not a power of 2.'},

{id:'aggregation',s:4,t:'Subnetting',h:'Many blocks, one line for the world',
 idea:ch7_p('Cutting a block up has a price: every piece is one more line in somebody\'s table. Joining blocks again keeps the tables of distant routers short.',
  'An ISP has given four customers '+ch7_lk('a /26 each','lev:0')+', side by side from '+ch7_A('160.70.14.0')+'. It could announce four blocks to the rest of the world, and every distant router would store four lines that all lead to the same ISP.',
  'Instead it joins them. Two neighbouring /26 blocks are '+ch7_lk('the two halves of a /25','lev:1')+', and the two /25 blocks are '+ch7_lk('the halves of one /24','lev:2')+'. The ISP announces only '+ch7_A('160.70.14.0/24','result')+'. This is '+ch7_tm('address aggregation')+'.',
  'A packet for any of the four reaches the ISP by that one line. The ISP\'s own router knows the four smaller blocks and sends the packet to the right customer.',
  '<b>Two halves of one larger block merge, and the prefix gets one bit shorter.</b> Take the third customer away, and the fourth block has no partner.'),
 b:'<div id="ch7-agg"></div>',after:'ch7_agg',
 key:'Merging 2 equal halves: '+ch7_f('n − 1')+'. Merging 4: '+ch7_f('n − 2')+'. The world stores one line; the ISP sorts out the rest.'},

{id:'step-merge',"s":4,"t":"Check · Aggregation","h":"Write one line for four blocks","q":"<p>A router reaches these blocks by the same neighbor: 40.12.8.0/24, 40.12.9.0/24, 40.12.10.0/24 and 40.12.11.0/24.</p>","kind":"np-grid","a":{"rows":[[{"head":"Addresses in all four"},{"a":"1024","norm":"num","slips":{"256":{"why":"That is one of them.","tag":"one-block-only"}}}],[{"head":"Prefix length of the single line"},{"a":"/22","norm":"text","slips":{"/20":{"why":"Four blocks need 2 bits, not 4.","tag":"merge-count"},"/26":{"why":"The merged block is larger, so its prefix is shorter.","tag":"prefix-wrong-way"},"/23":{"why":"A /23 holds only two of them.","tag":"prefix-off-by-one"}}}],[{"head":"First address"},{"a":"40.12.8.0","norm":"ip"}]]},"why":"4 × 256 = 1024 = 2¹⁰, so the prefix is 22. It may start at 40.12.8.0 because 8 is a multiple of 4.","hint":"How many suffix bits does the whole group need?","src":"Generated"},

{id:'merge-or-not',s:4,t:'Subnetting',h:'Neighbours that cannot merge',
 idea:ch7_beats([
  {t:'A pair that looks right',press:'10.1.1.0 + 10.1.2.0',show:'lev:0',p:ch7_A('10.1.1.0/24')+' and '+ch7_A('10.1.2.0/24')+' have the same size and lie side by side. Merged, they would be 512 addresses, a /23.'},
  {t:'Test the start',press:'10.1.1.0 + 10.1.2.0',show:'result',p:'A /23 takes 2 steps in the third byte, so its start must be even there. This pair starts at '+ch7_v('1')+'. The two blocks are halves of two different /23 blocks, and nothing merges.'},
  {t:'One step lower',press:'10.1.0.0 + 10.1.1.0',show:'lev:1 result',p:ch7_A('10.1.0.0/24')+' and '+ch7_A('10.1.1.0/24')+' start at 0, which is even. They are the two halves of '+ch7_A('10.1.0.0/23')+'.'},
  {t:'Different sizes',press:'Two /26 and a /25',show:'lev:0 lev:1 lev:2',p:['With unequal blocks, begin with the smallest pair. '+ch7_A('16.27.24.0/26')+' and '+ch7_A('16.27.24.64/26')+' make '+ch7_A('16.27.24.0/25')+'. Now it has a partner of its own size, '+ch7_A('16.27.24.128/25')+', and the result is '+ch7_A('16.27.24.0/24')+'.','<b>Same size, side by side, and starting at a multiple of the double size: all three, or no merge.</b> Practice: “Joining blocks”.']}])+
  '<p>Now you can read a block, cut it into parts and join parts again. That is all of IPv4 addressing in this course. How routers find the way to these networks is the next chapter.</p>',
 b:'<div id="ch7-merge"></div>',after:'ch7_merge',
 key:'Merge two blocks only if they are equal, adjacent, and the first starts at a multiple of twice their size.'},

{id:'check-merge',s:4,t:'Check · Aggregation',h:'Which pair becomes one block?',
 q:'<p>Which pair of blocks can be announced as one block?</p>',
 o:['172.20.6.0/24 and 172.20.7.0/24','172.20.5.0/24 and 172.20.6.0/24','172.20.4.0/24 and 172.20.6.0/24','172.20.4.0/23 and 172.20.6.0/24'],a:0,
 why:'Two /24 blocks make a /23, which must start at an even third byte. 6 is even and 7 follows it, so the pair is 172.20.6.0/23.',
 miss:{1:{why:'They are neighbours, but the pair starts at 5. A /23 cannot start at an odd third byte.',tag:'merge-misaligned'},2:{why:'172.20.5.0/24 lies between them, so together they are not one run of addresses.',tag:'merge-gap'},3:{why:'They are side by side but not the same size: 512 and 256 addresses make 768, not a power of 2.',tag:'merge-unequal'}},
 whyNot:{1:'The pair starts at an odd byte.',2:'There is a gap between them.',3:'The sizes differ.'},
 hint:'Same size, side by side, and an even start.',src:'Generated'},

{id:'finish',s:4,t:'Finish',finish:true}
);
