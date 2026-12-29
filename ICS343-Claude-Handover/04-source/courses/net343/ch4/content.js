/* ICS 343 Chapter 4: Ethernet LANs. Plan: STORY.md. One LAN that gets faster, and what breaks each time.
   Figures come from systems/net-switch and systems/net-line; the one-offs are in widgets.js. Slide ids never change. */
var LESSON={name:'Ethernet LANs: one frame, from 10 Mbps to 10 Gbps',
  sections:['Start','One shared cable','The frame','Addresses','From a cable to a switch','Ten times faster'],
  keyPoints:[
   'Manchester changes the signal in the middle of every bit: 0 falls, 1 rises. The receiver gets its clock from the change, at the price of twice the signal rate.',
   'The frame: preamble 7 and SFD 1 (physical layer), then destination 6, source 6, type 2, data 46 to 1500, CRC 4 bytes. 64 to 1518 bytes without the first two.',
   'At least 64 bytes so that a sender is still sending when news of a collision returns. At most 1518 so that nobody holds the cable too long.',
   'Ethernet is connectionless and unreliable: a frame that fails the CRC check is dropped in silence.',
   'A link-layer address is 48 bits in the card. Bytes leave left to right, each byte last bit first. Second hex digit even: unicast. Odd: multicast. All F: broadcast.',
   'The IP addresses stay the same from end to end; the link-layer addresses are new on every link. ARP finds the link-layer address: broadcast request, unicast reply.',
   'For a far destination, the host asks ARP for its router, and the frame goes to the router.',
   'A bridge splits the collision domain, a switch gives each station its own, and full duplex ends collisions and CSMA/CD.',
   'With CSMA/CD and the same 512-bit minimum: 2500 m at 10 Mbps, 250 m at 100 Mbps, 25 m at 1 Gbps. That is why fast Ethernets moved to full-duplex switches.'],
  reading:'Data Communications and Networking with TCP/IP Protocol Suite, 6th edition: section 4.1, and 3.4 for link-layer addresses and ARP'};

/* ---------- helpers: notation tokens, terms, linked words, beats ---------- */
function ch4_n(k,h,ln){return '<span class="nt" data-k="'+k+'"'+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function ch4_hx(h,ln){return ch4_n('hex',h,ln)}
function ch4_bt(h,ln){return ch4_n('bits',h,ln)}
function ch4_nd(h,ln){return ch4_n('node',h,ln||'n:'+h)}
function ch4_s(h,ln){return ch4_n('sym',h,ln)}
function ch4_N(i,ln){return ch4_n('sym','N<sub>'+i+'</sub>',ln||'ip:'+i)}
function ch4_L(i,ln){return ch4_n('sym','L<sub>'+i+'</sub>',ln||'mac:'+i)}
function ch4_lk(h,ln){return '<span class="lk" data-ln="'+ln+'">'+h+'</span>'}
function ch4_tm(h,t,ln){return '<span class="'+(ln?'lk ':'')+'tm" data-t="'+(t||h)+'"'+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function ch4_disp(h){return '<p class="nt-disp">'+h+'</p>'}
function ch4_p(){return [].map.call(arguments,function(h){return '<p>'+h+'</p>'}).join('')}
function ch4_beats(L){return '<ol class="beats">'+L.map(function(b){return '<li class="beat"'+(b.show?' data-show="'+b.show+'"':'')+(b.build?' data-build="'+b.build+'"':'')+(b.press?' data-press="'+b.press+'"':'')+'><p class="bt">'+b.t+'</p><div class="bb">'+(/^<p/.test(b.p)?b.p:'<p>'+b.p+'</p>')+'</div></li>'}).join('')+'</ol>'}
function ch4_fig(id){return '<div id="ch4-'+id+'"></div>'}

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'ICS 343 · Chapter 4',h:'Ethernet: one frame, from 10 Mbps to 10 Gbps',hero:true,
 idea:ch4_p('In the 1980s the computers of an office shared one long cable at 10 Mbps. Today the same office runs a thousand times faster, through switches and fiber.',
  '<b>Yet a frame built for that first cable would still be understood today.</b>',
  'This chapter follows one network as it gets faster. First the original design: how a bit looks on the cable, what a frame carries, and how it names its receiver. Then the speed goes up by ten, three times in a row, and each time something breaks.',
  'By the end you can read an Ethernet frame from its raw bytes, and say what each generation had to give up.'),
 key:'Same frame, same addresses, faster every time. The question is what broke on the way.'},

/* ===================== 1 One shared cable ===================== */
{id:'one-cable',s:1,t:'One shared cable',h:'One cable past every desk',
 idea:ch4_p('A '+ch4_tm('local area network (LAN)','LAN')+' connects the computers of one building or one campus. The first popular kind was simple: one long cable ran past every desk, and each computer, called a '+ch4_tm('station')+', tapped into it.',
  'This was '+ch4_tm('Ethernet')+', designed in the 1970s by Robert Metcalfe and David Boggs. It ran at 10 Mbps.',
  'In the figure '+ch4_nd('B')+' sends to '+ch4_nd('D')+'. The signal does not travel to '+ch4_nd('D')+' alone: it runs both ways along the cable and reaches '+ch4_lk('every station','n:A n:C n:D n:E')+'. <b>What one station sends, all of them hear.</b>',
  'Whose turn it is to speak is already settled, by CSMA/CD. But this was one way to build a LAN among several, and for a while nobody knew which would win.'),
 b:ch4_fig('cable'),after:'ch4_cable',
 key:'On a shared cable every station hears every frame, so a frame must say where it starts and whom it is for.'},

{id:'rivals',s:1,t:'One shared cable',h:'Why this LAN outlived the others',
 idea:ch4_p('Ethernet had competitors, and most of them connected the stations in another shape, or '+ch4_tm('topology','topology')+'. Ethernet\'s single cable shared by all is called a '+ch4_lk('bus','top:bus')+'.',
  ch4_tm('Token Ring')+' joined the stations in '+ch4_lk('a ring','top:ring')+' and let a station send only while it held a small frame called the token. Token Bus passed the same token along a bus. FDDI, a ring of optical fiber, reached 100 Mbps when Ethernet was still at 10.',
  'They are almost gone today, while Ethernet stayed, because it could be upgraded without throwing away what was already installed: each new version kept the frame and the addresses of the old one.',
  'What did change is its shape. Most LANs today are '+ch4_lk('a star','top:star')+', with every station on its own cable to a device in the middle. <b>The frame survived the cable it was designed for.</b>'),
 b:ch4_fig('shapes'),after:'ch4_shapes',
 key:'Bus, ring and star are shapes of a LAN. Ethernet began as a bus and is a star today, with the same frame.'},

{id:'ieee802',s:1,t:'One shared cable',h:'Where Ethernet sits in the layers',
 idea:ch4_p('Cards from different makers had to understand each other. So in 1985 the IEEE, an engineering society, started a project for common LAN rules: '+ch4_tm('Project 802','IEEE 802')+'.',
  'A LAN only moves frames across one network. So the standard fills only '+ch4_lk('the two lowest layers','l:llc l:mac l:phy')+', physical and data link.',
  'It splits the data-link layer into two sublayers. '+ch4_lk('Logical link control (LLC)','l:llc')+' is similar to the data-link control you know: the jobs that are the same for every LAN. '+ch4_lk('Media access control (MAC)','l:mac')+' holds what differs: who may send, and the format of the frame. <b>CSMA/CD and the Ethernet frame live in the MAC sublayer.</b>',
  'All of this is done by the '+ch4_tm('network interface card (NIC)','NIC')+', the hardware that joins a station to the cable. Two of its jobs come next: to send bits in a form the others can read, and to say whom each frame is for.'),
 b:ch4_fig('layers'),after:'ch4_layers',
 key:'IEEE 802 covers the physical and data-link layers only, and splits data link into LLC and MAC.'},

{id:'manchester',s:1,t:'One shared cable',h:'Giving every bit its own tick',
 idea:ch4_p('A bit travels as a voltage, high or low. The obvious plan is to hold one level for a whole bit, but then five equal bits in a row are one long flat line, and a receiver whose clock is slightly off counts four, or six.',
  'Ethernet\'s answer is '+ch4_tm('Manchester encoding','Manchester')+': <b>the signal changes in the middle of every bit.</b> For a '+ch4_bt('0')+' it goes from high to low, and for a '+ch4_bt('1')+' from low to high. The arrows in the figure mark those changes. The receiver sets its clock by them, so the code is called self-synchronizing.',
  'Token Ring used a variant, '+ch4_tm('differential Manchester')+'. It also changes in the middle of every bit, but the value is read at the start of the bit, where a change means '+ch4_bt('0')+' and no change means '+ch4_bt('1')+'.',
  'The price is speed, because one bit now needs two signal levels, one after the other. At 10 Mbps the cable can take that, but keep the price in mind for when Ethernet gets faster.'),
 b:ch4_fig('man'),after:'ch4_man',
 key:'Manchester: 0 falls, 1 rises, in the middle of the bit. The clock comes free, the signal rate doubles.'},

{id:'check-manchester',s:1,t:'Check · Manchester',h:'Read the line',
 q:'<p>The line below carries Manchester bits in the Ethernet convention. Dotted lines separate the bits. Which four bits are sent?</p>'+ch4_wave('1001'),
 o:['0 1 1 0','1 0 0 1','1 1 0 1','0 0 1 1'],a:1,
 why:'Look only at the middle of each bit: up, down, down, up. Up is 1 and down is 0, so 1 0 0 1.',
 miss:{0:{why:'That is the opposite rule, where a fall means 1. In Ethernet a rise in the middle of the bit is 1.',tag:'manchester-polarity'},2:{why:'The second bit falls in its middle. A change on the dotted line between two bits only prepares the next bit and carries no value.',tag:'manchester-boundary'},3:{why:'That reads the level at the start of each bit as if 1 began high. The value is the direction of the change in the middle.',tag:'manchester-level'}},
 hint:'Cover everything except the middle of each bit.',src:'deck ch4 s11'},

/* ===================== 2 The frame ===================== */
{id:'frame',s:2,t:'The frame',h:'What one frame carries',
 idea:ch4_p('The receiver can now tell one bit from the next, but it also has to know what the bits mean. When bits arrive on a quiet line, it must wake up, find the first byte, and learn whom the frame is for, and the fields come in exactly that order.',
  'The '+ch4_tm('preamble','preamble','f:pre')+' is 7 bytes of alternating '+ch4_bt('10101010','f:pre')+': an alarm, and a rhythm to set the clock by. The '+ch4_tm('start frame delimiter (SFD)','SFD','f:sfd')+' breaks the rhythm with '+ch4_bt('10101011','f:sfd')+', whose last two bits, '+ch4_bt('11','f:sfd')+', say that the frame starts now. The physical layer adds both, so they do not count as part of the frame.',
  'The frame itself begins with the '+ch4_lk('destination address','f:dst')+', followed by the '+ch4_lk('source address','f:src')+'. The '+ch4_tm('type','type field','f:type')+' says which protocol the '+ch4_lk('data','f:data')+' belongs to, such as IP or ARP. Last comes a 4-byte '+ch4_lk('CRC','f:crc')+', computed over everything before it, so that the receiver can detect damage. <b>That makes 18 bytes around the data.</b>'),
 b:ch4_fig('strip'),after:'ch4_strip',
 key:'Preamble 7 and SFD 1 outside the frame; inside it 6 + 6 + 2 + data + 4 bytes.'},

{id:'frame-size',s:2,t:'The frame',h:'When the data is too short or too long',
 idea:ch4_p('An upper layer hands the card 30 bytes to send. Around them go the 18 bytes of addresses, type and CRC. That would make a frame of 48 bytes, and Ethernet does not allow it: <b>a frame has at least 64 bytes</b>.',
  'So the data field must hold at least 46 bytes, since 64 − 18 = 46. The card fills the gap with zeros, called '+ch4_tm('padding','padding','f:pad')+': here 46 − 30 = 16 bytes.',
  'The receiver hands data and padding upward together. Ethernet cannot tell them apart, so the upper protocol must know its own length.',
  'There is an upper limit too: 1500 bytes of data, so the longest frame has 1500 + 18 = 1518 bytes. Memory was expensive then, and receivers wanted small buffers. Also, a station with a huge frame would keep everyone else off the cable. Longer data is cut up: 4000 bytes need three frames, with 1500, 1500 and 1000.'),
 b:ch4_fig('size'),after:'ch4_size',
 key:'Data 46 to 1500 bytes, frame 64 to 1518 bytes. Below 46 the card pads with zeros. The maximum keeps buffers small and turns fair.'},

{id:'why-limits',s:2,t:'The frame',h:'Why a frame needs 64 bytes',
 idea:ch4_p('The minimum of 64 bytes comes from CSMA/CD. A station notices a collision only while it is still sending, because it stops checking once its last bit is out. So the shortest frame must last as long as the news of a collision can take to come back.',
  'Take the worst case on the largest 10 Mbps network, and step through the moments in the figure. On that network the signal of '+ch4_nd('A')+' needs at most 25.6 μs to reach '+ch4_nd('D')+'. That is a limit set by the standard: the time in the cable plus the delay in the equipment on the way. Just before it arrives, '+ch4_nd('D')+' starts to send, and the two signals collide. The garbled signal needs another 25.6 μs to run back, so '+ch4_nd('A')+' hears of it after 51.2 μs.',
  '10 Mbps is 10 bits in every microsecond, so in 51.2 μs a card sends 51.2 × 10 = 512 bits, which is 64 bytes. '+ch4_lk('The 64-byte frame','run:1')+' is only now finished, so '+ch4_nd('A')+' notices. '+ch4_lk('A 32-byte frame','run:2')+' was over after 25.6 μs, so its sender believes that all went well, and the frame is lost.',
  '<b>The minimum is a time, written as a number of bits.</b> It will matter again when the bits go faster.'),
 b:ch4_fig('race0'),after:'ch4_race0',
 key:'A sender must still be sending when the news of a collision returns: 51.2 μs at 10 Mbps, which is 512 bits or 64 bytes.'},

{id:'shortest-frame',s:2,t:'The frame',h:'The shortest frame for any cable',
 idea:ch4_p('An exam question may give you a different cable and ask for its minimum frame. The reasoning stays the same: the sender must still be sending when the news of a collision returns, so you need the time there and back, and then the number of bits that leave in that time.',
  'Take 1,000 m of cable at 10 Mbps, with a signal that travels at 2 × 10<sup>8</sup> m/s. One way takes 1,000 / (2 × 10<sup>8</sup>) s = 5 μs, so there and back takes 10 μs. A 10 Mbps card sends 10 bits in every microsecond, which makes 10 × 10 = 100 bits. A frame must therefore be at least 100 bits long on that cable.',
  'The table puts this next to the largest 10 Mbps network, where the standard allows 25.6 μs one way, equipment included. <b>The longer the news can take, the longer the shortest frame has to be.</b>'),
 b:'<table class="plain"><tr><th></th><th>1,000 m of cable</th><th>Largest 10 Mbps network</th></tr><tr><td>One way</td><td>5 μs</td><td>25.6 μs</td></tr><tr><td>There and back</td><td>10 μs</td><td>51.2 μs</td></tr><tr><td>Bits sent in that time</td><td>10 × 10 = 100</td><td>51.2 × 10 = 512</td></tr><tr><td>Shortest frame</td><td><b>100 bits</b></td><td><b>512 bits, or 64 bytes</b></td></tr></table>',
 key:'Minimum frame in bits = the time there and back × the bits that leave in one second.'},

{id:'best-effort',s:2,t:'The frame',h:'A damaged frame simply disappears',
 idea:ch4_p('At the end of every frame stands the CRC. Noise flips one bit on the way. The receiver runs the CRC over the frame it got, and the result is not zero. What happens next is surprising: nothing. The receiver throws the frame away and tells nobody.',
  'Ethernet works this way on purpose. It is '+ch4_tm('connectionless','connectionless service')+': a card sends a frame whenever it has one, without arranging anything first, and each frame stands alone. And it is '+ch4_tm('unreliable','unreliable service')+': no acknowledgment, no resending.',
  'IP works in the same style: it sends and promises nothing. Finding the loss and sending the data again is left to a higher layer that needs it, such as TCP.',
  '<b>The CRC tells the receiver that a frame is broken, never which bit, so there is nothing to repair here either.</b> The check is 32 bits long, which is why it is called CRC-32.'),
 b:ch4_fig('crc'),after:'ch4_crc',
 key:'Ethernet checks every frame and drops bad ones in silence. Recovery belongs to the layers above.'},

{id:'check-frame',"s":2,"t":"Check · Frame length","h":"How long is the frame?","q":"<p>Two packets are put into Ethernet frames. Count from the destination address to the CRC.</p>","kind":"np-grid","a":{"chain":false,"head":["Packet","Padding in bytes","Frame in bytes"],"rows":[[{"head":"20 bytes"},{"a":"26","norm":"num","slips":{"0":{"why":"The data field must have at least 46 bytes.","tag":"no-padding"},"44":{"why":"Pad the data field to 46. The other 18 bytes are header and CRC.","tag":"pad-to-64"}}},{"a":"64","norm":"num","slips":{"38":{"why":"The frame is too short without padding.","tag":"no-padding"},"46":{"why":"That is the data field alone. Add 18.","tag":"frame-overhead"},"72":{"why":"Preamble and SFD do not count.","tag":"preamble-counted"}}}],[{"head":"700 bytes"},{"a":"0","norm":"num"},{"a":"718","norm":"num","slips":{"700":{"why":"Addresses, type and CRC add 18 bytes.","tag":"frame-overhead"},"714":{"why":"The CRC is missing.","tag":"frame-overhead"},"726":{"why":"Preamble and SFD do not count.","tag":"preamble-counted"}}}]]},"why":"Header and CRC take 6 + 6 + 2 + 4 = 18 bytes. 20 bytes are padded to 46, which gives 64. 700 bytes need no padding: 718.","hint":"What is the smallest data field?","src":"Generated"},

/* ===================== 3 Addresses ===================== */
{id:'mac',s:3,t:'Addresses',h:'An address that lives in the card',
 idea:ch4_p('The frame begins with whom it is for. The name used there comes from the NIC: each card provides its station with a '+ch4_tm('link-layer address')+' of 6 bytes, 48 bits. It is also called the MAC address or the physical address.',
  'Nobody writes 48 bits by hand. Each byte becomes two hexadecimal digits, and colons separate the bytes:',
  ch4_hx('4A:30:10:21:10:1A','mac:all'),
  'The figure opens up the first byte. '+ch4_lk('The digit 4','nib:1')+' stands for '+ch4_bt('0100','nib:1')+' and '+ch4_lk('the digit A','nib:2')+' for '+ch4_bt('1010','nib:2')+', so '+ch4_hx('4A','nib:1 nib:2')+' is '+ch4_bt('01001010','nib:1 nib:2')+'.',
  'Now the answer to the open question: every station hears the frame, and each card compares the destination with its own address. <b>The card that matches keeps the frame, and the others drop it.</b>'),
 b:ch4_fig('mac'),after:'ch4_mac',
 key:'A link-layer (MAC) address: 48 bits in the card, written as 6 pairs of hex digits.'},

{id:'line-order',s:3,t:'Addresses',h:'The order the bits leave the card',
 idea:ch4_p('Exams like one detail about these addresses: the order of the bits on the cable, which is not the order in which the address is written. The bytes leave from left to right, as you would expect, but <b>inside each byte the last bit goes first</b>.',
  'Follow '+ch4_hx('47','r:1')+' in the figure. Written in binary it is '+ch4_bt('01000111','r:1')+', but on the cable the same byte is '+ch4_bt('11100010','s:1')+', read backwards. The next byte, '+ch4_hx('20','r:2')+', is '+ch4_bt('00100000','r:2')+' and travels as '+ch4_bt('00000100','s:2')+'.',
  'So never reverse the whole address: reverse the eight bits of each byte, and keep the bytes in their places. Practice has this with new addresses.',
  'The order has a use. The very first bit on the cable is '+ch4_lk('the last bit of byte 1','first')+', and that bit is the most useful one in the whole address, because it tells whether the frame is meant for one station or for several.'),
 b:ch4_fig('order'),after:'ch4_order',
 key:'Bytes left to right, bits of each byte right to left: 47 is sent as 11100010.'},

{id:'three-types',s:3,t:'Addresses',h:'One station, a group, or everyone',
 idea:ch4_p('Some frames are meant for one station, some for several. The destination address says which, in a single bit: the last bit of the first byte.',
  'If it is '+ch4_bt('0')+', the address is '+ch4_tm('unicast','unicast link address')+': one station. If it is '+ch4_bt('1')+', it is '+ch4_tm('multicast','multicast link address')+': every station that joined that group. When all 48 bits are '+ch4_bt('1')+', it is '+ch4_tm('broadcast','broadcast link address')+': everyone on the LAN.',
  'There is a quick way to see it without writing out bits. Each hex digit stands for four bits, so the last bit of the first byte is also the last bit of its second hex digit. And a number whose last bit is 1 is odd. <b>Second digit even: unicast. Odd: multicast. All F: broadcast.</b>',
  'In the figure, '+ch4_hx('4A','ty:0')+' has the second digit A, which is 10, even. '+ch4_hx('47','ty:1')+' has 7, odd. Only the first byte matters.',
  'A source address is always unicast, because a frame comes from one station.')+
  '<p>The address in a card is the source address of every frame that card sends, so it too is always unicast: its second hex digit is even. An address such as A3:... is multicast and cannot belong to a card; A2:... can.</p>',
 b:ch4_fig('types'),after:'ch4_types',
 key:'Look at the second hex digit: even is unicast, odd is multicast, FF:FF:FF:FF:FF:FF is broadcast.'},

{id:'step-address',"s":3,"t":"Check · Two first bytes","h":"Read the first byte of an address","q":"<p>Two addresses begin with the bytes B7 and 4A. Give the kind, and the eight bits in the order they travel on the cable.</p>","kind":"np-grid","a":{"chain":false,"head":["First byte","Kind","On the cable"],"rows":[[{"head":"B7"},{"a":"multicast","norm":"text","sel":["unicast","multicast"],"slips":{"unicast":{"why":"The last bit of B7 = 1011 0111 is 1.","tag":"type-from-first-digit"}}},{"a":"11101101","norm":"bin","slips":{"10110111":{"why":"That is how it is written. On the cable the last bit of a byte goes first.","tag":"wire-order"}}}],[{"head":"4A"},{"a":"unicast","norm":"text","sel":["unicast","multicast"],"slips":{"multicast":{"why":"The last bit of 4A = 0100 1010 is 0.","tag":"type-from-first-digit"}}},{"a":"01010010","norm":"bin","slips":{"10100100":{"why":"Turn the whole byte around, not its two digits.","tag":"nibbles-swapped"},"01001010":{"why":"On the cable the last bit of a byte goes first.","tag":"wire-order"}}}]]},"why":"B7 = 1011 0111 ends in 1: multicast. 4A = 0100 1010 ends in 0: unicast. Each byte is sent last bit first, so the kind is the first bit on the cable.","hint":"Write the byte in binary and look at its last bit.","src":"Generated"},

{id:'read-hex',s:3,t:'Addresses',h:'Reading a frame from raw bytes',
 idea:ch4_beats([
  {t:'Start from the dump',show:'f:dst',p:'To find a fault in a network, you look at the frames themselves. A capture tool shows a frame as bare bytes in hexadecimal, with no names on them. You cut them into fields by counting. Preamble and SFD are not shown, because the card has already used them. So the first 6 bytes are the destination: '+ch4_hx('FF FF FF FF FF FF','f:dst')+'. Every bit is 1, a broadcast.'},
  {t:'The next six',show:'f:src',p:'Bytes 7 to 12 are the source: '+ch4_hx('02 00 00 00 00 0A','f:src')+', written '+ch4_hx('02:00:00:00:00:0A','f:src')+'. The second digit 2 is even, so it is unicast, as a source must be.'},
  {t:'Two bytes of type',show:'f:type',p:'Bytes 13 and 14 are '+ch4_hx('08 06','f:type')+'. The type is a number from a fixed list. Two are worth knowing: '+ch4_hx('08 00')+' is IP and '+ch4_hx('08 06','f:type')+' is ARP, a protocol that finds the link-layer address of an IP address.'},
  {t:'Then the data',show:'f:data',p:'Everything after byte 14 is data, up to the last 4 bytes. This data field has 46 bytes: the ARP message is 28 bytes long, and 18 bytes of padding follow.'},
  {t:'And the check',show:'f:crc',p:'The last 4 bytes are the CRC. <b>Six, six, two, then data, with four at the end: count bytes, never digits.</b> Two hex digits are one byte. Practice has a new frame for you each time.'}]),
 b:ch4_fig('hex'),after:'ch4_hex',
 key:'In a dump: bytes 1 to 6 destination, 7 to 12 source, 13 and 14 type, the last 4 CRC.'},

{id:'check-address',s:3,t:'Check · Addresses',h:'What can you tell from the first byte?',
 q:'<p>A frame arrives whose destination address is <b>3D:20:1B:2E:08:EE</b>. What kind of address is it, and which bit of it was the first on the cable?</p>',
 o:['Multicast, and the first bit was 1','Unicast, and the first bit was 0','Multicast, and the first bit was 0','Unicast, and the first bit was 1'],a:0,
 why:'3D is 0011 1101. Its last bit is 1, so the address is multicast, and the last bit of each byte is sent first, so that 1 led the way.',
 miss:{1:{why:'That judges by the first digit 3 = 0011 and its leading 0. The deciding bit is the last one of the byte: D = 1101 ends in 1.',tag:'first-bit-wrong-end'},2:{why:'The type is right, but the byte leaves backwards: its last bit, 1, is sent first.',tag:'bit-order'},3:{why:'A 1 in that position means a group, so the address is multicast.',tag:'unicast-multicast-swap'}},
 hint:'Write 3D in binary. One and the same bit answers both questions.',src:'deck ch4 s8, s9'},

{id:'two-addresses',s:3,t:'Addresses',h:'Why IP addresses are not enough',
 idea:ch4_p('Alice sends a packet to Bob, two routers away. The packet already carries two IP addresses: '+ch4_N(1)+' for Alice and '+ch4_N(8)+' for Bob. Why would a frame need addresses of its own?',
  'Because the packet says where the journey ends, and never where it goes next. On link 1 the frame must reach '+ch4_nd('R1')+' first. No field of the packet names this router.',
  'So each link gets a fresh frame with link-layer addresses for this hop only. Follow it link by link in the figure. Link 1: to '+ch4_L(2)+', from '+ch4_L(1)+'. Link 2: to '+ch4_L(5)+', from '+ch4_L(4)+'. Link 3: to '+ch4_L(8)+', from '+ch4_L(7)+'. Inside all three sits the same packet, from '+ch4_N(1)+' to '+ch4_N(8)+'.',
  '<b>The IP addresses stay the same all the way; the link-layer addresses change on every link.</b>',
  'One trap when reading: a frame writes the destination first, a packet writes the source first.')+
  '<p>Because a frame never leaves its link, a link-layer address only has to be unique on that link. Two cards on two different links with the same address cause no problem; the routers between them replace the addresses anyway.</p>',
 b:ch4_fig('hops'),after:'ch4_hops',
 key:'IP addresses name the two ends. Link-layer addresses name the two ends of one link.'},

{id:'arp',s:3,t:'Addresses',h:'ARP: who has this IP address?',
 idea:'<p><b>Not in the final material:</b> Section 3.4 of the book, link-layer addressing and ARP, is excluded. Read this only to understand the rest; questions will not test it.</p>'+ch4_p('So for every link a frame needs the link-layer address of the next machine. How does the sender find it? System '+ch4_nd('A')+' wants to send a packet to system '+ch4_nd('B')+' on the same LAN. It knows the IP address '+ch4_N(2)+'. It does not know the link-layer address, so it cannot fill in the frame.',
  'It asks everybody. This is the job of the '+ch4_tm('Address Resolution Protocol (ARP)','ARP')+'. '+ch4_nd('A')+' sends a request: who has '+ch4_N(2)+'? Since '+ch4_nd('A')+' cannot name the receiver, <b>the request goes out as a broadcast</b>, and every station reads it.',
  'Only '+ch4_nd('B')+' recognizes its own IP address. It answers: that is me, and my link-layer address is '+ch4_L(2)+'.',
  'The request told '+ch4_nd('B')+' who was asking, so <b>the reply goes straight back to '+ch4_nd('A')+' as a unicast</b>. '+ch4_nd('A')+' writes '+ch4_L(2)+' into its frame, and the packet can leave.'),
 b:ch4_fig('arp'),after:'ch4_arp',
 key:'ARP turns a known IP address into the link-layer address: request to all, reply to one.'},

{id:'arp-far',s:3,t:'Addresses',h:'When the server is overseas',
 idea:'<p><b>Not in the final material:</b> Section 3.4 of the book, link-layer addressing and ARP, is excluded. Read this only to understand the rest; questions will not test it.</p>'+ch4_p('Host '+ch4_n('addr','192.168.1.10/24','n:H')+' opens a page on a server at '+ch4_n('addr','203.0.113.9','n:SV')+', on another continent. Should it ask with ARP for the server\'s link-layer address?',
  'It would wait forever. An ARP broadcast stays on its own LAN, and the server would never hear it. Nor would the answer help, because a link-layer address means something only on its own link.',
  'So the host first compares networks. Its /24 says that the first three bytes name the network, here 192.168.1. '+ch4_n('addr','192.168.1.20','n:P')+' starts with the same three bytes: same network, so the host asks for it directly. '+ch4_n('addr','203.0.113.9','n:SV')+' starts with 203.0.113: another network, so the host asks for its router, '+ch4_n('addr','192.168.1.1','n:R')+', an address it has in its settings.',
  '<b>The frame is addressed to the router, the packet inside to the server.</b> The router takes the packet out, picks the next link, and builds the next frame.'),
 b:ch4_fig('far'),after:'ch4_far',
 key:'Same network: ask for the host itself. Another network: ask for the router.'},

{id:'check-arp',s:3,t:'Check · Two kinds of address',h:'The first frame of a long trip',
 q:'<p>Host H (IP 10.1.1.5/24) sends a packet to 10.9.9.9. Its router is R (IP 10.1.1.1). Which addresses are in the first frame?</p>',
 o:['Link-layer destination: 10.9.9.9\'s card. IP destination: 10.9.9.9','Link-layer destination: R\'s card. IP destination: 10.1.1.1','Link-layer destination: R\'s card. IP destination: 10.9.9.9','Link-layer destination: broadcast. IP destination: 10.9.9.9'],a:2,
 why:'10.9.9.9 is in another network, so the frame goes to the router\'s card while the packet inside keeps its final destination.',
 miss:{0:{why:'The far card is on another link. Its link-layer address is unknown here and would mean nothing on this LAN.',tag:'mac-end-to-end'},1:{why:'The frame is right, but the packet is not for the router. The IP destination stays the final host all the way.',tag:'ip-changes-per-hop'},3:{why:'Only the ARP request is a broadcast. Once R has answered, the data frame is sent to R alone.',tag:'arp-vs-data'}},
 hint:'Which address is about this link, and which is about the whole trip?',src:'deck ch4 s7, s10'},

/* ===================== 4 From a cable to a switch ===================== */
{id:'names10',s:4,t:'From a cable to a switch',h:'Four cables, named by one rule',
 idea:ch4_p('The frame and its addresses are complete, and they never changed again. The cable under them did. The first one, '+ch4_s('10Base5','c:10Base5')+', was thick coaxial cable, one copper wire inside a metal shield, up to 500 m per segment. The name is a small code: 10 is the rate in Mbps, Base says the bits go on the wire as a digital signal ('+ch4_tm('baseband')+'), and 5 is the length in hundreds of meters.',
  ch4_s('10Base2','c:10Base2')+' came next: thinner, about 2 hundred meters (185 exactly). Both are a bus.',
  'Then the shape changed. In '+ch4_s('10Base-T','c:10Base-T')+' each station has its own twisted pair (T), two thin copper wires twisted around each other, to a '+ch4_tm('hub')+', a box that repeats every signal on all its other cables. It is the cheapest, but reaches only 100 m. Two buildings 1.5 km apart need '+ch4_s('10Base-F','c:10Base-F')+', with fiber (F), a thread of glass that carries light, good for 2000 m.',
  '<b>A letter after Base names the cable, a number gives the length.</b>'),
 b:ch4_fig('ten'),after:'ch4_ten',
 key:'10Base5: 500 m thick coax. 10Base2: 185 m thin coax. 10Base-T: 100 m twisted pair. 10Base-F: 2000 m fiber.'},

{id:'cable-waste',s:4,t:'From a cable to a switch',h:'Where the time on a shared cable goes',
 idea:ch4_p('A shared cable of 10 Mbps never carries 10 Mbps of frames. Between two frames the stations compete for the cable, and the collisions and the waiting eat time in which nothing useful is sent. Exam questions ask how much is left.',
  'How much is lost depends on the length of the cable, because until a signal has crossed it, nobody knows whether a collision is coming. The time for that crossing is the propagation delay.',
  'The useful time is the transmission delay, which the sender needs to put one whole frame on the cable. The two are easy to mix up, so the table sets them side by side.',
  '<b>What decides the waste is how long the crossing is compared with the frame.</b> If news crosses the cable quickly while a long frame is being sent, little of the time is lost.'),
 b:'<table class="plain"><tr><th></th><th>Propagation delay</th><th>Transmission delay</th></tr><tr><td>What takes this time</td><td>one bit travels from end to end</td><td>all bits of the frame leave the sender</td></tr><tr><td>How to get it</td><td>length of the cable / speed of the signal</td><td>bits in the frame / bit rate</td></tr><tr><td>What makes it longer</td><td>a longer cable</td><td>a longer frame or a slower rate</td></tr></table>',
 key:'Competing for the cable costs time, and the cost grows with the propagation delay. The useful time is the transmission delay of the frame.'},

{id:'efficiency',s:4,t:'From a cable to a switch',h:'How much of 10 Mbps is really used',
 idea:ch4_beats([
  {t:'Time to cross the cable',show:'ef:tp',p:'Take a shared 10 Mbps cable of 2500 m, with a signal at 2 × 10<sup>8</sup> m/s. The propagation delay, the time a bit needs from end to end, is 2500 / (2 × 10<sup>8</sup>) s = 12.5 μs.'},
  {t:'Time to send a frame',show:'ef:tfr',p:'The transmission delay is the time to put one whole frame on the cable. 10 Mbps is 10 bits in every microsecond, so a frame of 512 bits takes 512 / 10 = 51.2 μs to send.'},
  {t:'How full is the cable?',show:'ef:a',p:'Divide the first by the second: '+ch4_s('a')+' = 12.5 / 51.2 = 0.244. This number '+ch4_s('a')+' is the propagation delay counted in frame times. It also says how many frames fit on the cable at once, here about a quarter of one. The smaller '+ch4_s('a')+' is, the less time is lost.'},
  {t:'The formula',show:'ef:e',p:'The book gives the useful share of the time as:'+ch4_disp(ch4_n('pred','Efficiency = 1 / (1 + 6.4 × a)'))+'<p>Read it as useful time divided by all the time, both counted in frame times. The 1 is the frame itself, and 6.4 × '+ch4_s('a')+' is the time lost to competing for the cable, 6.4 crossings for each frame. Here the loss is 6.4 × 0.244 = 1.56 frame times, so the efficiency is 1 / (1 + 1.56) = 1 / 2.56 = 0.39. <b>Only 39% of the 10 Mbps carries frames</b>, about 3.9 Mbps.</p>'},
  {t:'Longer frames help',press:'12,144 bits',show:'ef:e',p:'Keep the cable and send the longest frame instead: 1518 bytes, 1518 × 8 = 12,144 bits. Sending it takes 12,144 / 10 = 1214.4 μs, so '+ch4_s('a')+' = 12.5 / 1214.4 = 0.01, and the efficiency is 1 / (1 + 6.4 × 0.01) = 1 / 1.064 = 94%. The time lost for each frame stayed the same, but now it is small next to the frame. <b>Long frames and short cables make '+ch4_s('a')+' small, and so they waste less.</b>'}]),
 b:ch4_fig('eff'),after:'ch4_eff',
 key:'a = propagation delay / transmission delay. Efficiency = 1 / (1 + 6.4 × a): the frame against the frame plus the time lost. 39% for 512-bit frames on 2500 m, 94% for 1518-byte frames.'},

{id:'noise-frames',s:4,t:'From a cable to a switch',h:'How many frames does one burst of noise destroy?',
 idea:'<p>A burst of noise ruins every frame that is on the line while it lasts, even if it hits only part of a frame. So compare two times: how long the burst lasts, and how long one frame takes.</p>'+
  '<p>Frames of 1,500 bytes are 12,000 bits. At 10 Mbps one frame takes 12,000 / 10,000,000 s = 1.2 ms. A burst of 3 ms lasts 3 / 1.2 = 2.5 frame times, so it damages at least 3 frames, the number such questions expect. If it starts in the middle of a frame, it can even touch a fourth.</p>'+
  '<p>At 100 Mbps the same frame takes only 0.12 ms, and the same burst covers 25 frames. <b>The faster the link, the more frames one burst of noise destroys.</b></p>',
 key:'Frames hit = burst time divided by frame time, rounded up. A faster link loses more frames to the same noise.'},

{id:'bridge',s:4,t:'From a cable to a switch',h:'Cut the cable in two with a bridge',
 idea:ch4_p('Twelve stations share one 10 Mbps cable. Any two of them can collide, so all twelve form one '+ch4_tm('collision domain')+'. If they take equal turns, each gets 10 / 12 = 0.83 Mbps.',
  'A '+ch4_tm('bridge')+' divides the cable into separate segments. It passes a frame to another segment only when the receiver is there. Two stations talking inside one segment no longer disturb the others.',
  'With one bridge and two segments, there are two collision domains of six stations. Each segment has the full 10 Mbps for itself, so a station gets 10 / 6 = 1.67 Mbps. With four segments of three, it gets 10 / 3 = 3.33 Mbps.',
  '<b>Nothing became faster. Fewer stations share each cable.</b> The gain is twofold: fewer collisions, and more bandwidth for each station.'),
 b:ch4_fig('bridge'),after:'ch4_bridge',
 key:'A bridge splits the collision domain. Bandwidth per station = 10 Mbps / stations in its segment.'},

{id:'switch-domains',s:4,t:'From a cable to a switch',h:'Cut it until every station is alone',
 idea:ch4_p('If four segments are better than two, why stop there? Give every station a segment of its own. The box in the middle then needs one port per station, and it gets a new name: a '+ch4_tm('switch')+'. A layer 2 switch is a bridge with many ports, built to handle frames faster.',
  'Now '+ch4_lk('each cable','d:1 d:2 d:3 d:4')+' is a collision domain with one station and one switch port in it. The station no longer competes with other stations.',
  'It looks like the star with a hub, but the difference is inside the box. A hub repeats every signal on every cable, so all its stations still share one collision domain. A switch takes in the whole frame, looks at the destination address, and sends it out where it belongs.',
  '<b>A hub is a shared cable folded into a box; a switch ends the sharing.</b>'),
 b:ch4_fig('star'),after:'ch4_star',
 key:'Hub: all stations in one collision domain. Switch: one collision domain per port.'},

{id:'full-duplex',s:4,t:'From a cable to a switch',h:'Separate roads in and out',
 idea:ch4_p('One kind of collision is left: a station and its switch port share one cable, so both could start sending at the same moment.',
  'The fix is a pair of links, one to '+ch4_lk('transmit','e:tx')+' and one to '+ch4_lk('receive','e:rx')+', so that both sides may send at the same time and never meet. This is '+ch4_tm('full duplex')+'. A link where only one side can send at a time is '+ch4_tm('half duplex')+'.',
  'The capacity of a station\'s connection doubles, from 10 to 20 Mbps, because it now has 10 out and 10 in. And since nothing can collide, <b>the stations no longer need CSMA/CD at all</b>: they do not listen before sending, and they do not watch for collisions.',
  'CSMA/CD was also the reason for two limits, the 64-byte minimum and the greatest length of the network. Full duplex quietly removes the reason for both.'),
 b:ch4_fig('duplex'),after:'ch4_duplex',
 key:'Full duplex: one link each way, 10 becomes 20 Mbps, no collisions, no CSMA/CD.'},

{id:'check-domains',s:4,t:'Check · Collision domains',h:'Count the domains',
 q:'<p>In the network below every link is half duplex. How many collision domains are there?</p>'+ch4_net(),
 o:['1','3','5','6'],a:1,
 why:'Each port of the switch is its own domain. One port leads to the hub with A, B and C, all in one domain. D and E have a port each. That makes three.',
 miss:{0:{why:'One domain would mean that D can collide with A. The switch between them keeps their signals apart.',tag:'switch-as-hub'},2:{why:'That gives each station its own domain. A, B and C share a hub, and a hub repeats everything, so they are in one domain.',tag:'hub-separates'},3:{why:'That counts cables. The four cables that touch the hub behave as one shared cable.',tag:'counts-links'}},
 hint:'Walk along the cables from A. A hub lets the signal through, a switch stops it.',src:'deck ch4 s21, s22'},

/* ===================== 5 Ten times faster ===================== */
{id:'ten-times',s:5,t:'Ten times faster',h:'The same frame, ten times faster',
 idea:ch4_p('By the 1990s rivals ran at 100 Mbps. Ethernet followed, with the same addresses, the same frame and the same minimum of 512 bits. The result is '+ch4_tm('Fast Ethernet')+'.',
  'Then the rule behind the 64-byte minimum bites: a sender must still be sending when the news of a collision comes back, which takes a trip to the far end and back. At 10 Mbps that trip took up to 51.2 μs, exactly as long as 512 bits. But at 100 Mbps, 100 bits leave in every microsecond, so 512 bits last only 512 / 100 = 5.12 μs. Look at '+ch4_lk('the middle cable','run:2')+'. The last bit is already out, and the first bit is only a fifth of the way to the far end (5.12 of the 25.6 μs one way). Any news of a collision will come too late.',
  'Signals cannot travel faster, so the trip itself must get ten times shorter: there and back in 5.12 μs instead of 51.2 μs. <b>So the network must be ten times shorter: '+ch4_lk('250 m','run:3')+' instead of 2500 m</b>.',
  'Fast Ethernet came with two ways out. Keep the hub and CSMA/CD, and accept 250 m. Or use a full-duplex switch, where nothing collides and the limit is gone.',
  'Old cards still fit new ports: with '+ch4_tm('autonegotiation')+' two devices agree on the best rate both have.'),
 b:ch4_fig('race'),after:'ch4_race',
 key:'Same 512 bits, ten times faster: 51.2 μs becomes 5.12 μs, so 2500 m becomes 250 m.'},

{id:'which-speed',s:5,t:'Ten times faster',h:'Which Ethernet does this job need?',
 idea:'<p>Questions often describe a workload, not a rate. Then turn the work into bits, divide by the time allowed, and compare the result with 10, 100 and 1,000 Mbps.</p>'+
  '<p>Suppose a server must send a file of 10 megabytes in one second. 10 megabytes are 10,000,000 bytes, which is 80,000,000 bits, so the server needs 80 Mbps. 10 Mbps is too slow and 100 Mbps is enough, so Fast Ethernet is the slowest kind that does the job.</p>'+
  '<p>Watch the B, because megabytes count bytes while Mbps counts bits. Forgetting the factor 8 is the most common mistake here.</p>',
 key:'Work in bits divided by the time allowed is the rate you need. Then take the slowest Ethernet that reaches it.'},

{id:'signal-cost',s:5,t:'Ten times faster',h:'The price of Manchester comes due',
 idea:ch4_p('Length was one problem at 100 Mbps, and the signal was another. Manchester changes the signal in the middle of every bit, so it needs two signal levels for every bit. At 100 Mbps that is 200 million levels per second, or 200 '+ch4_tm('Mbaud','baud')+' (baud counts signal levels per second, not bits). Twisted pair cannot change that fast.',
  'The obvious saving is one level per bit, with the level changing only when a 1 comes. But the change in the middle of every bit was what the receiver set its clock by. Without it, a long row of zeros is one long flat line, and the receiver no longer knows where one bit ends and the next begins. That is the very problem Manchester was made to solve.',
  'So Fast Ethernet needs a code between the two: <b>nearly as cheap as one level per bit, but with enough changes to keep the clock.</b>'),
 b:'<table class="plain"><tr><th>At 100 Mbps</th><th>Manchester</th><th>One level per bit</th></tr><tr><td>Levels per second</td><td>200 million</td><td>100 million</td></tr><tr><td>A long row of zeros</td><td>changes in every bit</td><td>one flat line</td></tr><tr><td>The receiver\'s clock</td><td>kept</td><td>lost</td></tr></table>',
 key:'At 100 Mbps Manchester needs 200 Mbaud, too fast for twisted pair. One level per bit is cheaper, but a long row of zeros loses the clock.'},

{id:'fast-signal',s:5,t:'Ten times faster',h:'Five bits for four, one level each',
 idea:ch4_beats([
  {t:'Eight bits in Manchester',show:'en:man',p:'The figure sends the bits '+ch4_bt('00001110')+' at 100 Mbps. Manchester needs '+ch4_lk('two signal levels for every bit','en:man')+', which is more than twisted pair can carry at this rate.'},
  {t:'Four zeros in a row',show:'en:code',p:'With one level per bit, changing only for a 1, the four zeros at the start would be a flat line, and the receiver would lose its clock.'},
  {t:'So avoid long rows of zeros',show:'en:125',p:'Before sending, the card therefore replaces '+ch4_lk('every 4 bits by 5 bits','en:125')+' from a fixed list. The list holds only 5-bit patterns with enough 1s in them, so the signal keeps changing. For example, 0000 is sent as 11110. This is '+ch4_tm('4B/5B')+'.</p><p>The price is one extra bit for every four, so 100 Mbps of data becomes 100 × 5/4 = 125 Mbps on the cable. That is 125 million levels per second instead of the 200 million that Manchester needed.'},
  {t:'Then send one level per bit',show:'en:code en:name',p:'The 5-bit groups then go out one level per bit, with a code that changes the signal for every 1. On copper, '+ch4_s('100Base-TX','en:name')+' uses '+ch4_tm('MLT-3','MLT-3','en:code')+': a 0 keeps the level, and each 1 moves the signal one step along high, middle, low, middle. On fiber, 100Base-FX uses '+ch4_tm('NRZ-I','NRZ-I','en:code')+': a 0 keeps the level, and each 1 switches between two levels. Because 4B/5B guarantees enough 1s, both change often enough for the receiver\'s clock.'},
  {t:'Count the levels',show:'en:man en:125',p:'For these 8 bits Manchester sends 8 × 2 = 16 levels. 4B/5B turns the 8 bits into 10, and one level per bit makes 10 levels. <b>The same 8 bits now take 10 levels instead of 16.</b></p><p>Older telephone cable (Category 3) got its own version, 100Base-T4, where four pairs share the work, up to 100 m, with yet another code, 8B/6T.'}]),
 b:ch4_fig('enc'),after:'ch4_enc',
 key:'100 Mbps in Manchester needs 200 Mbaud. 4B/5B keeps enough 1s and needs only 125 Mbps, then one level per bit: MLT-3 (copper) or NRZ-I (fiber).'},

{id:'gigabit-mac',s:5,t:'Ten times faster',h:'At 1 Gbps the network fits in one room',
 idea:ch4_p('Ten times faster again: '+ch4_tm('Gigabit Ethernet')+', 1000 Mbps, standard 802.3z. With a hub and CSMA/CD, the same reasoning as at 100 Mbps applies: the news of a collision must come back before the shortest frame is over. At 1000 bits per microsecond a 512-bit frame now lasts only 0.512 μs, a tenth of 5.12 μs. So the network must be a tenth as long again, 25 m. That is one room.',
  'One repair was to make the shortest frame last longer. With '+ch4_lk('carrier extension','rt:ext')+' a short frame is stretched with extra bits to 512 bytes, which is 4096 bits, 8 times the old minimum of 64 bytes. It now lasts 4.096 μs, 8 times as long, so the news may travel 8 times as far: the length grows from 25 m to 200 m.',
  'But then a frame of 64 bytes drags 512 − 64 = 448 useless bytes behind it. So '+ch4_tm('frame bursting')+' lets a station send several short frames together, with the filling only between them, and the others see one long frame.',
  'Up to Fast Ethernet only the physical layer had changed, the cable and the code; the MAC sublayer, which decides who sends and builds the frame, stayed the same. Carrier extension and frame bursting changed the MAC sublayer itself. Both are clever, and both are rare today. <b>Almost every gigabit network uses full-duplex switches instead.</b> Nothing collides, so only the fading of the signal in the cable limits the length.'),
 b:ch4_fig('race2'),after:'ch4_race2',
 key:'Half duplex at 1 Gbps: 25 m, or 200 m with carrier extension. Full duplex: no collisions, the cable decides.'},

{id:'gigabit-cables',s:5,t:'Ten times faster',h:'Which cable reaches that far?',
 idea:ch4_p('With collisions out of the way, a cable may be as long as its signal survives. So one question decides: <b>which cable has the shortest reach that still covers the distance?</b> A company has four distances to cover, and you can press them in the figure.',
  'Inside one rack, 20 m is enough, so '+ch4_s('1000Base-CX','c:1000Base-CX')+' does it, shielded copper that reaches up to 25 m. The desks are 90 m away, and Category 5 twisted pair is already in the walls. '+ch4_s('1000Base-T','c:1000Base-T')+' was designed for such buildings and reaches up to 100 m over all four pairs.',
  'The 400 m across the yard are too far for copper, so fiber takes over: '+ch4_s('1000Base-SX','c:1000Base-SX')+' uses short-wave light and reaches 550 m. The other site is 3 km away, which takes the long-wave light of '+ch4_s('1000Base-LX','c:1000Base-LX')+', good for up to 5000 m.',
  'The signal needs a new code as well, because Manchester would take 2 Gbaud here. CX, SX and LX use the idea of 4B/5B again: 10 bits for every 8 ('+ch4_tm('8B/10B')+'), then one level per bit, high or low, a simple code called NRZ. Twisted pair cannot change that fast, so 1000Base-T splits the work over its four pairs and uses five levels instead of two. That code is 4D-PAM5.'),
 b:ch4_fig('giga'),after:'ch4_giga',
 key:'CX 25 m, T 100 m (four pairs), SX 550 m (short wave), LX 5000 m (long wave).'},

{id:'ten-gig',s:5,t:'Ten times faster',h:'A branch 25 km away',
 idea:'<p><b>Not in the final material:</b> the final covers Section 4.1 of the book, which ends with Gigabit Ethernet. This slide only shows where the story goes next.</p>'+ch4_p('The company opens a branch 25 km away and wants 10 Gbps to it. The fourth step, standard 802.3ae, drops the shared cable altogether: '+ch4_tm('10 Gigabit Ethernet')+' works only in full duplex. <b>There is no contention, so there is no CSMA/CD.</b>',
  'So again only the signal limits the distance. All versions use fiber. '+ch4_s('10GBase-SR','c:10GBase-SR')+' reaches 300 m and '+ch4_s('10GBase-LR','c:10GBase-LR')+' 10 km, both too short for the branch. '+ch4_s('10GBase-EW','c:10GBase-EW')+' reaches 40 km. One Ethernet can now cover a city.',
  'Telephone companies already had long fiber lines, run by a standard of their own, SONET. So 10 Gigabit Ethernet comes in two versions: a LAN version for local networks, and a WAN version whose frames can travel over SONET lines of about 10 Gbps (named OC-192).',
  'SR and LR send 66 bits for every 64 (64B/66B). From 2010 on, 40, 100, 200 and 400 Gbps followed, with the same frame.'),
 b:ch4_fig('teng'),after:'ch4_teng',
 key:'10 Gigabit Ethernet (802.3ae): full duplex only, fiber, up to 40 km, same frame.'},

{id:'what-survived',s:5,t:'Ten times faster',h:'What was given up, and what never changed',
 idea:ch4_p('Put the four generations side by side and ask of each line: did this depend on the shared cable?',
  ch4_lk('The time of a 512-bit frame','row:512-bitframelasts')+' shrinks by ten at each step, because it is simply bits divided by rate. '+ch4_lk('The length with CSMA/CD','row:LengthwithCSMA/CD')+' shrinks with it, from 2500 m to 25 m, until there is nothing left worth sharing. '+ch4_lk('The code on the wire','row:Codeonthewire')+' changes as soon as the cable cannot take two levels per bit.',
  'Now look at '+ch4_lk('the last two lines','row:Address row:Frame')+'. The 48-bit address and the 64 to 1518 byte frame are the same in every column. <b>The parts tied to the shared cable had to go. The parts that only describe a frame could stay.</b>',
  'That is also why the old minimum survives at 10 Gbps, where nothing collides: changing it would break the one thing every Ethernet has in common.'),
 b:ch4_fig('gen'),after:'ch4_gen',
 key:'Gone: the shared cable, CSMA/CD, Manchester. Kept: the 48-bit address and the 64 to 1518 byte frame.'},

{id:'check-speed',s:5,t:'Check · Faster Ethernet',h:'A longer gigabit LAN',
 q:'<p>A company wants a 1 Gbps LAN with 90 m of cable between each station and the center. Which plan works, and why?</p>',
 o:['A hub with 512-bit frames, since cables up to 100 m are allowed','A full-duplex switch, since its signals travel ten times faster','A hub with Manchester, because its clock removes the length limit','A full-duplex switch, since the length no longer depends on collisions'],a:3,
 why:'With a full-duplex switch nothing collides. The 100 m of twisted pair is then the only limit, and 90 m fits.',
 miss:{0:{why:'The cable could be 100 m, but with a hub the stations still share: at 1 Gbps and 512 bits the whole network may be only 25 m.',tag:'cable-vs-collision-limit'},2:{why:'Manchester gives a clock and has nothing to do with collisions. At 1 Gbps it would also need 2 Gbaud.',tag:'encoding-vs-mac'},1:{why:'Signals travel at the same speed in the cable. Bits are only pushed out faster.',tag:'rate-vs-propagation'}},
 hint:'Ask which limit comes from the cable and which from collisions.',src:'deck ch4 s16, s18, s23'},

{id:'topologies',s:5,t:'Ten times faster',h:'Stars joined into larger LANs',
 idea:ch4_p('With a switch and full duplex, a LAN takes one of a few shapes. Two stations need only '+ch4_lk('one cable between them','tp:p2p')+', while three or more are joined in '+ch4_lk('a star','tp:star')+', with a switch at the center.',
  'A building has more than one room, and a switch has only so many ports. So stars are joined: '+ch4_lk('two stars','tp:two')+' by a cable between their switches, or many stars under a higher switch, '+ch4_lk('a hierarchy of stars','tp:tree')+'.',
  '<b>Every link in these drawings is a private, full-duplex link between two devices.</b> The one cable that ran past every desk is nowhere to be seen, and still a frame from that time would cross this network and arrive.',
  'One thing is still unexplained. A switch sends a frame only where its receiver is, although nobody told it where anybody is. How it finds out is the subject of the next chapter.'),
 b:ch4_fig('topo'),after:'ch4_topo',
 key:'Point-to-point, star, two stars, hierarchy of stars: today\'s LAN is made of switches.'},

{id:'check-story',s:5,t:'Check · The whole story',h:'A short message at 10 Gbps',
 q:'<p>A 10 Gbps card sends a message of 20 bytes to a switch. The fiber is full duplex, so nothing can ever collide. How long is the frame, without preamble and SFD?</p>',
 o:['38 bytes, since the minimum was only there for collisions','64 bytes, since every generation kept the old frame','512 bytes, since short frames are stretched at high rates','46 bytes, since the message is padded to the minimum'],a:1,
 why:'The reason for the minimum is gone, but the frame format stayed the same in every generation. So 20 bytes are padded to 46, and 46 + 18 = 64.',
 miss:{0:{why:'The reason is right, the conclusion is not. Changing the frame would break the one thing all Ethernets share, so the minimum stayed.',tag:'keep-vs-change'},2:{why:'Carrier extension belongs to half duplex at 1 Gbps. With full duplex there is no news of a collision to wait for.',tag:'carrier-extension'},3:{why:'46 bytes is the data field. The 18 bytes of addresses, type and CRC surround it.',tag:'data-vs-frame-min'}},
 hint:'Two questions: is the old reason still there, and did the format change?',src:'deck ch4 s6, s19, s23'},

{id:'finish',s:5,t:'Finish',finish:true}
);

/* small static drawings used inside quick checks (content.js runs before widgets.js) */
function ch4_wave(bits){var w=56,h=44,y0=14,d='',s='',last=null;bits.split('').forEach(function(b,i){var x=20+i*w,a=b==='1'?1:0,hi=y0,lo=y0+h,y1=a?lo:hi,y2=a?hi:lo;
   if(last===null)d+='M'+x+' '+y1;else if(last!==y1)d+='V'+y1;d+='H'+(x+w/2)+'V'+y2+'H'+(x+w);last=y2});
  for(var i=0;i<=bits.length;i++)s+='<path d="M'+(20+i*w)+' 6V'+(y0+h+10)+'" stroke="currentColor" stroke-width="1" stroke-dasharray="2 4" opacity=".55" fill="none"/>';
  return '<span class="ch4-qf"><svg viewBox="0 0 '+(40+bits.length*w)+' 76" width="'+(40+bits.length*w)+'" role="img" aria-label="A line that changes between high and low; the middle of the bits goes up, down, down, up">'+s+'<path d="'+d+'" stroke="currentColor" stroke-width="2.4" fill="none"/></svg></span>'}
function ch4_net(){function t(x,y,s,b){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="14" fill="currentColor" font-family="system-ui,sans-serif"'+(b?' font-weight="600"':'')+'>'+s+'</text>'}
  function bx(x,y,s){return '<rect x="'+(x-34)+'" y="'+(y-15)+'" width="68" height="30" rx="5" fill="none" stroke="currentColor" stroke-width="1.6"/>'+t(x,y+5,s,1)}
  function pc(x,y,s){return '<rect x="'+(x-14)+'" y="'+(y-11)+'" width="28" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M'+(x-9)+' '+(y+12)+'h18" stroke="currentColor" stroke-width="1.4"/>'+t(x,y+28,s,1)}
  function ln(a,b,c,d){return '<path d="M'+a+' '+b+'L'+c+' '+d+'" stroke="currentColor" stroke-width="1.4" fill="none"/>'}
  return '<span class="ch4-qf"><svg viewBox="0 0 340 200" width="340" role="img" aria-label="A switch with three cables: to a hub with stations A, B and C, to station D and to station E">'+ln(206,30,110,88)+ln(230,45,235,129)+ln(250,45,300,129)+ln(76,117,40,149)+ln(92,117,92,149)+ln(108,117,144,149)+
   bx(240,30,'Switch')+bx(92,102,'Hub')+pc(40,160,'A')+pc(92,160,'B')+pc(144,160,'C')+pc(235,140,'D')+pc(300,140,'E')+'</svg></span>'}

/* Final exam scope (given by the course, 2026-12-21): Chapter 3 without 3.2.3 and 3.4, Chapter 4 only 4.1. These items teach or test what is outside it, so the page leaves them out. The items themselves stay in this file; delete an id from the list to bring it back. */
(function(){var OUT=['arp','arp-far','check-arp','ten-gig','check-story'];for(var k=S.length-1;k>=0;k--)if(OUT.indexOf(S[k].id)>=0)S.splice(k,1)})();
