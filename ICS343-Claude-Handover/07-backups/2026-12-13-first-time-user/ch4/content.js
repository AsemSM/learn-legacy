/* ===================== LESSON CONTENT ===================== */
var LESSON={
  key:'ics343-ch4-lans-v1',
  crumb:'ICS 343 · Chapter 4',
  name:'Local Area Networks',
  sections:['Start','LANs and IEEE 802','The Ethernet frame','Addresses and ARP','Encoding and 10 Mbps cabling','Efficiency, Fast and Gigabit','Frame length and CSMA/CD','Bridges and switches','Mixed review'],
  keyPoints:[
    'IEEE 802 covers only the <b>physical</b> and <b>data link</b> layers, and splits data link into <b>LLC</b> and <b>MAC</b>.',
    'The frame is 6 + 6 + 2 + data + 4 bytes: destination, source, type, data and CRC. The data is <mark>46 to 1500</mark> bytes, so the frame is <mark>64 to 1518 bytes</mark>. The preamble and SFD are not counted.',
    'Read the destination type from its second hex digit: <mark>even means unicast</mark> and <mark>odd means multicast</mark>. All F (FF:FF:FF:FF:FF:FF) is broadcast. The source address is always unicast.',
    'On the wire each byte is sent <b>reversed</b>, least significant bit first.',
    'IP addresses <b>never change</b> along the path. MAC addresses <b>change on every link</b>.',
    'ARP request is <mark>broadcast</mark>. ARP reply is <mark>unicast</mark>.',
    'Manchester always flips in the <b>middle</b> of a bit. In differential Manchester, a flip at the <b>start</b> means 0 and no flip means 1.',
    'Efficiency = <mark>1 / (1 + 6.4a)</mark>, where a = propagation delay / transmission delay.',
    'The minimum frame must last at least one round trip on the cable: <mark>Fmin / R ≥ 2·dmax / S</mark>. If the rate goes up and the minimum frame stays 64 bytes, the cable must get shorter.',
    'A bridge splits a LAN into separate collision domains, and every switch port is its own collision domain. Full duplex needs <b>no CSMA/CD</b> and doubles each station\'s bandwidth from 10 to 20 Mbps.'
  ],
  reading:'Forouzan, TCP/IP Protocol Suite 6e, Chapters 3 and 4'
};

var S=[
/* 0 */
{s:0,t:'ICS 343 · Chapter 4',h:'Local Area Networks',hero:true,
 idea:`<p>This whole chapter is the life of one Ethernet frame. We'll see what it looks like, how it finds the right machine, how its bits turn into a voltage on a cable, and why it isn't allowed to be too short. At the end you'll see how switches stopped stations from talking over each other.</p><p class="muted">Stuck on a slide? Tap <b>Tutor</b> at the top. It knows which slide you're on, and it can explain things another way, give you a hint, or write you a new question.</p>`},

/* 1 LANs */
{s:1,t:'Introduction',h:'What a LAN is',
 idea:`<p>A LAN is the network inside <b>one small area</b>, such as a building or a campus. The KFUPM network in your dorm is a LAN. On its own it only connects nearby machines, but today almost every LAN is plugged into a WAN or the Internet, so it acts as the last stretch of a much bigger path.</p><p>In the 80s and 90s, different companies pushed different LAN designs: IBM Token Ring, Token Bus, FDDI and ATM. They all faded. <mark>Ethernet won</mark>, mostly because it kept getting faster without breaking the old equipment, as you'll see two slides from now.</p>`,
 b:`<table class="plain"><tr><th>Topology</th><th>How the stations are wired</th></tr><tr><td><b>Bus</b></td><td>One shared cable, and every station taps into it</td></tr><tr><td><b>Ring</b></td><td>Stations connected in a closed loop</td></tr><tr><td><b>Star</b></td><td>Each station has its own cable to a hub or switch in the middle. <b>This is what LANs use today</b></td></tr><tr><td><b>Hybrid</b></td><td>A mix of bus, ring and star</td></tr></table><div id="topo" style="margin-top:18px"></div>`,after:'topo',
 key:'Today a LAN is wired as a star: every station has its own cable to a hub or switch. Ethernet beat Token Ring, Token Bus, FDDI and ATM to become the LAN technology.'},

{s:1,t:'IEEE 802',h:'Which layers Ethernet lives in',
 idea:`<p>Think of IEEE 802 as the rulebook for traffic <i>inside one neighbourhood</i>. It doesn't care where a packet is ultimately headed, which is IP's job. It only cares how bits move over this one cable and who gets to use the cable next. That is why IEEE 802 (started in 1985) defines LANs <mark>only in the physical and data link layers</mark>.</p><p>It also splits the data link layer in two. <b>MAC</b> (media access control) is the lower half. It decides who may transmit on the shared medium and puts addresses on the frame. <b>LLC</b> (logical link control) sits on top and gives the layer above a single, uniform interface, whatever the LAN type underneath. The hardware that does all this in each station is its <b>NIC</b>, the network interface card.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 560 190"><text x="85" y="18" text-anchor="middle" class="lb">TCP/IP</text><text x="400" y="18" text-anchor="middle" class="lb">IEEE 802</text>
<rect class="bx" x="20" y="30" width="130" height="90"/><text x="85" y="80" text-anchor="middle">Data link</text>
<rect class="bx" x="20" y="120" width="130" height="50"/><text x="85" y="150" text-anchor="middle">Physical</text>
<rect class="hl" x="270" y="30" width="260" height="40"/><text x="400" y="55" text-anchor="middle">LLC</text>
<rect class="hl" x="270" y="70" width="260" height="50"/><text x="400" y="100" text-anchor="middle">MAC</text>
<rect class="bx" x="270" y="120" width="260" height="50"/><text x="400" y="150" text-anchor="middle">Physical</text>
<line class="ln" x1="150" y1="30" x2="270" y2="30" stroke-dasharray="5 4"/><line class="ln" x1="150" y1="120" x2="270" y2="120" stroke-dasharray="5 4"/></svg></div>`,
 key:'IEEE 802 defines only the physical and data link layers. It splits the data link layer into LLC on top and MAC below.'},

{s:1,t:'Ethernet evolution',h:'Faster every time, same frame',
 idea:`<p>Ethernet started in the 1970s at Xerox PARC with <b>Robert Metcalfe and David Boggs</b>. It went commercial in the 1980s and has been sped up again and again since then.</p><p>The interesting part is what <i>didn't</i> change. Like USB, where a newer port still takes an older cable, every Ethernet generation keeps the <b>same 48-bit address</b>, the <b>same frame format</b>, the <mark>same minimum and maximum frame length, 64 and 1518 bytes</mark>, and the same LLC, plus auto-negotiation so two cards agree on a speed. A 10 Mbps card and a 1 Gbps card still understand each other's frames. That compatibility is a big reason Ethernet won.</p>`,
 b:`<table class="plain"><tr><th>Generation</th><th>Rate</th><th>Year</th></tr><tr><td>Standard</td><td><b>10 Mbps</b></td><td>1980s</td></tr><tr><td>Fast</td><td><b>100 Mbps</b></td><td>1995</td></tr><tr><td>Gigabit</td><td><b>1 Gbps</b></td><td>1999</td></tr><tr><td>10 Gigabit</td><td><b>10 Gbps</b></td><td>2002</td></tr><tr><td>Newer</td><td>40, 100, 200, 400 Gbps</td><td>2010 on</td></tr></table>`,
 key:'Every Ethernet generation keeps the 48-bit address, the same frame format, and the 64-byte minimum and 1518-byte maximum frame length.'},

{s:1,t:'Check · IEEE 802 layers',src:'Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 4',q:'The IEEE 802 standards for LANs are defined in which layers?',
 o:['Physical layer only','Physical and data link layers (LLC and MAC)','Data link and network layers','All five TCP/IP layers'],a:1,
 why:'IEEE 802 stops at the <b>data link</b> layer and splits it into <b>LLC</b> and <b>MAC</b>. Anything above that is not IEEE 802.',
 whyNot:{0:'MAC and LLC are part of the standard too, and they belong to the data link layer.',2:'The network layer (IP) is not part of IEEE 802.',3:'IEEE 802 covers only the bottom two layers.'},
 hint:'Look at which column of the diagram gets split into sublayers.'},

/* 2 Frame */
{s:2,t:'Standard Ethernet',h:'What Standard Ethernet promises',
 idea:`<p>Standard Ethernet runs at <b>10 Mbps</b>. It's easiest to understand if you compare it to dropping a letter in a postbox. There's no phone call beforehand to set things up, and you get no receipt. If the letter arrives damaged, the post office throws it away and doesn't tell you. In networking terms, the service is <mark>connectionless and unreliable</mark>, the same deal IP and UDP give you.</p><p>It does notice damage. Every frame carries a <b>CRC-32</b> checksum, and a frame that fails the check is dropped. Notice the difference: Ethernet <b>detects</b> errors but never <b>recovers</b> from them. To share the cable it uses <b>CSMA/CD with the 1-persistent strategy</b>.</p>`,
 ex:`<p>A frame gets corrupted by noise on the cable. The receiving NIC runs CRC-32, the check fails, and the frame is silently discarded. Ethernet never asks for it again. If that data matters, a higher layer like TCP notices it's missing and resends it.</p>`,
 b:`<div id="crc"></div>`,after:'crc',
 steps:[
  {show:function(){return crcSvg(0)},why:'The sender adds a <b>CRC-32</b> to the end of the frame, a checksum computed from every bit before it.'},
  {show:function(){return crcSvg(1)},why:'Noise on the cable flips some bits. Nobody notices yet.'},
  {show:function(){return crcSvg(2)},why:'The receiver recomputes the CRC from the bits it got. It <mark>doesn\'t match</mark> the CRC in the frame.'},
  {show:function(){return crcSvg(3)},why:'The frame is <b>dropped</b>. No acknowledgment, no complaint, no resend. Ethernet is <mark>unreliable</mark>. If the data matters, a higher layer like TCP has to notice and resend it.'}
 ],
 key:'Ethernet detects a damaged frame with CRC-32 and drops it, but never resends it. Its service is connectionless and unreliable, like IP and UDP.'},

{s:2,t:'The frame',h:'The seven fields',
 idea:`<p>Picture the frame as an envelope moving along the cable. Before anything useful arrives, the receiver needs to wake up and lock onto the sender's timing. That's the job of the first two fields. The <b>preamble</b> is 7 bytes of alternating 1s and 0s, a steady rhythm to sync on. The <b>SFD</b> (start frame delimiter) is one byte, 10101011, and those last two 1s mean "the real frame starts now".</p><p>Since these two only prepare the receiver, they count as a physical-layer header, and <mark>they are not part of the frame length</mark>. Everything after them is the frame itself: the destination address (6 bytes), source address (6), type (2), data with any padding (46 to 1500), and the CRC (4). Ethernet frames are <b>variable length</b>.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 640 120"><g font-size="13">
<rect class="bx" x="0" y="20" width="80" height="44" style="stroke-dasharray:4 3"/><text x="40" y="47" text-anchor="middle">Preamble</text><text x="40" y="82" text-anchor="middle">7</text>
<rect class="bx" x="80" y="20" width="36" height="44" style="stroke-dasharray:4 3"/><text x="98" y="47" text-anchor="middle">SFD</text><text x="98" y="82" text-anchor="middle">1</text>
<rect class="hl" x="116" y="20" width="96" height="44"/><text x="164" y="40" text-anchor="middle">Destination</text><text x="164" y="56" text-anchor="middle">address</text><text x="164" y="82" text-anchor="middle">6</text>
<rect class="hl" x="212" y="20" width="96" height="44"/><text x="260" y="40" text-anchor="middle">Source</text><text x="260" y="56" text-anchor="middle">address</text><text x="260" y="82" text-anchor="middle">6</text>
<rect class="hl" x="308" y="20" width="56" height="44"/><text x="336" y="47" text-anchor="middle">Type</text><text x="336" y="82" text-anchor="middle">2</text>
<rect class="hl" x="364" y="20" width="200" height="44"/><text x="464" y="47" text-anchor="middle">Data and padding</text><text x="464" y="82" text-anchor="middle">46 to 1500</text>
<rect class="hl" x="564" y="20" width="60" height="44"/><text x="594" y="47" text-anchor="middle">CRC</text><text x="594" y="82" text-anchor="middle">4</text>
<text x="2" y="108" style="fill:var(--muted)">not counted</text><text x="370" y="108" text-anchor="middle" class="lb">counted: 64 to 1518 bytes</text></g></svg></div>`,
 ex:`<p>The <b>type</b> field tells the receiver which protocol to hand the data to, for example <b>IP</b>, <b>ARP</b> or <b>OSPF</b>. Without it, the receiver would have a payload and no idea what to do with it.</p>`,
 key:'The frame length counts only the destination, source, type, data and CRC fields. The preamble and SFD are never counted.'},

{s:2,t:'Try it',h:'Change the data size, watch the padding',
 idea:`<p>The data field has a floor and a ceiling: <mark>at least 46 bytes, at most 1500</mark>. When the layer above hands Ethernet less than 46 bytes, Ethernet doesn't refuse it. It adds <b>padding</b> bytes until the field reaches 46.</p><p>Add the fixed 18 bytes around it (6 + 6 + 2 + 4) and you get the two numbers to memorise. The smallest frame is <b>64 bytes</b> and the largest is <b>1518 bytes</b>. Why a floor exists at all is one of the best questions in this chapter. Hold onto it, because the CSMA/CD section answers it.</p>`,
 b:`<div id="fb"></div>`,after:'frame'},

{s:2,t:'Check · frame length',src:'Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 19',q:'An upper layer gives Ethernet 30 bytes of data. How long is the frame, not counting preamble and SFD?',
 o:['48 bytes','56 bytes','64 bytes','72 bytes'],a:2,
 why:'30 is under 46, so <b>16 bytes of padding</b> are added. Then 6 + 6 + 2 + 46 + 4 = <b>64 bytes</b>.',
 whyNot:{0:'48 is 30 + 18, which forgets the padding. Data under 46 bytes is always padded up to 46.',1:'56 adds the 8 bytes of preamble and SFD, which don\'t count, and still skips the padding.',3:'72 adds the preamble and SFD to 64. The question excludes them.'},
 hint:'What is the smallest the data field can ever be?'},

/* 3 Addresses */
{s:3,t:'Link addressing',h:'Same packet, new frame on every link',
 idea:`<p>Think of a trip with a connecting flight. Your <b>passport</b> names you and stays the same the whole way. Your <b>boarding pass</b> is only good for one leg, so you get a new one at every stop. In a network, the IP addresses are the passport and the MAC addresses are the boarding pass.</p><p>When Alice sends to Bob through two routers, the IP addresses inside the packet stay <mark>N1 to N8 from start to finish</mark>. A MAC address only means something inside its own LAN, so at each router the old frame is thrown away and a new one is built for the next link. That means the <b>MAC addresses change on every link</b>.</p><p>Watch the written order too, because it's a common trap. IP addresses are written <b>source, then destination</b>. Link-layer addresses are written <b>destination, then source</b>.</p>`,
 b:`<div id="hop"></div>`,after:'hop',
 steps:[
  {show:function(){return hopSvg(0)},why:'<b>Link 1.</b> Alice (L1) hands the packet to R1\'s interface (L2). The frame carries <mark>L2 | L1</mark> (destination, source). The packet inside carries N1 | N8.'},
  {show:function(){return hopSvg(1)},why:'<b>Link 2.</b> R1 throws away the old frame and builds a new one from its L4 to R2\'s L5. The new frame carries <mark>L5 | L4</mark>. The packet inside still carries N1 | N8.'},
  {show:function(){return hopSvg(2)},why:'<b>Link 3.</b> R2 sends from L7 to Bob at L8. The frame carries <mark>L8 | L7</mark>, and the packet inside still carries N1 | N8. Three different frames carried one unchanged packet.'}
 ],
 key:'IP is the passport and stays the same. MAC is the boarding pass and changes on every link.'},

{s:3,t:'Check · addresses per link',src:'Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 7 (its figure)',q:'Alice\'s packet is on Link 2, between R1 (L4) and R2 (L5). What are the frame and packet addresses, in written order?',
 o:['Frame L4 | L5, packet N1 | N8','Frame L5 | L4, packet N1 | N8','Frame L5 | L4, packet N4 | N5','Frame L8 | L1, packet N1 | N8'],a:1,
 why:'The frame goes from L4 to L5, written <b>destination first</b>: L5 | L4. The packet keeps the original IPs, <b>source first</b>: N1 | N8.',
 whyNot:{0:'Right addresses, wrong order. MAC addresses are written destination first.',2:'IP addresses never change hop by hop. N4 and N5 belong to the routers.',3:'L1 and L8 only appear on the first and last links.'},
 hint:'Which addresses change per link, and which never do?'},

{s:3,t:'Ethernet address',h:'How an address goes on the wire',
 idea:`<p>Every NIC is born with a <mark>6-byte, 48-bit</mark> address, written in hex with colons between the bytes, like <code>4A:30:10:21:10:1A</code>.</p><p>The way it's sent is a little odd. Imagine reading a sentence word by word in the normal order, but spelling each word backwards. Ethernet does exactly that with bytes. The <b>bytes</b> go out left to right in their normal order, but the <b>bits inside each byte</b> go out right to left, least significant bit first. So <b>every byte comes out reversed, but the byte order stays the same</b>.</p>`,
 ex:`<table class="plain mono-t"><tr><th>Hex</th><th>47</th><th>20</th><th>1B</th><th>2E</th><th>08</th><th>EE</th></tr><tr><td>Binary</td><td>01000111</td><td>00100000</td><td>00011011</td><td>00101110</td><td>00001000</td><td>11101110</td></tr><tr><td><b>Sent</b></td><td><b>11100010</b></td><td>00000100</td><td>11011000</td><td>01110100</td><td>00010000</td><td>01110111</td></tr></table>`,
 key:'Reverse the bits inside each byte. Never reverse the order of the bytes.'},

{s:3,t:'Try it',h:'Flip a bit, watch the wire',
 b:`<div id="macconv"></div>`,after:'mac'},

{s:3,t:'Address types',h:'Unicast, multicast, broadcast',
 idea:`<p>Think about mail on a street. A letter can be addressed to one house, to a group like "members of the residents' committee", or to every house on the street. Ethernet destinations work the same way. <b>Unicast</b> goes to one station, <b>multicast</b> to a group, and <b>broadcast</b> to everyone on the LAN. The <b>source</b> is different: a frame always comes from exactly one station, so the source is <mark>always unicast</mark>.</p><p>You can tell the type at a glance. Look only at the <b>second hex digit</b>. <b>Even means unicast</b> and <b>odd means multicast</b>. Broadcast is the special case of all 48 bits set to 1, written <b>FF:FF:FF:FF:FF:FF</b>.</p>`,
 ex:`<p><code>4A:…</code> has A as its second digit. A is 1010, which is even, so the address is <b>unicast</b>. <code>47:…</code> has 7, which is 0111 and odd, so it's <b>multicast</b>.</p><p>The trick works because what really decides the type is the last bit of byte 1: 0 for unicast, 1 for multicast. Remember from the last slide that bytes are sent reversed. That makes this deciding bit the <b>very first bit on the wire</b>, so a receiver knows the address type almost instantly.</p>`,
 key:'Look at the second hex digit of the destination: even means unicast and odd means multicast. All F (FF:FF:FF:FF:FF:FF) means broadcast. The source address is always unicast.'},

{s:3,t:'Try it',h:'Who keeps the frame?',
 b:`<div id="cast"></div>`,after:'cast'},


{s:3,t:'ARP',h:'Finding a MAC address from an IP',
 idea:`<p>Here's the problem ARP solves. A knows the <b>IP address</b> of the next machine, because routing told it, but to build a frame it needs that machine's <b>MAC address</b>. Picture walking into a full classroom looking for someone you've never seen. You'd call out "Who is Ahmed?", everyone would hear you, and only Ahmed would come over and answer you directly.</p><p>ARP works exactly like that. The request reaches everyone because A has no idea which station it's looking for, so it is <mark>broadcast</mark>. The reply comes from one station back to the one that asked, so it is <b>unicast</b>.</p>`,
 b:`<div id="arp"></div>`,after:'arp',
 steps:[
  {show:function(){return arpSvg(0)},why:'A has a packet for IP N2 but no MAC address for it.'},
  {show:function(){return arpSvg(1)},why:'A <mark>broadcasts</mark> a request: "Looking for the link-layer address of N2." Every station on the LAN receives it.'},
  {show:function(){return arpSvg(2)},why:'Only B owns N2, so only B answers, <mark>unicast</mark> to A: "I am N2, my address is L2." C and D ignore the request.'}
 ],
 key:'The ARP request is broadcast, because the sender does not know which station owns the IP address. The ARP reply is unicast, sent straight back to the station that asked.'},

{s:3,t:'Check · multicast address',src:'Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 9',q:'Which destination address is multicast?',
 o:['4A:30:10:21:10:1A','FF:FF:FF:FF:FF:FF','47:20:1B:2E:08:EE','00:1C:2B:3D:4E:5F'],a:2,
 why:'The second hex digit of <b>47</b> is <b>7</b>, which is odd, so it\'s multicast.',
 whyNot:{0:'The second digit is A (1010), which is even, so it\'s unicast.',1:'All F means all 48 bits are 1, which is the broadcast address.',3:'0 is even, so it\'s unicast.'},
 hint:'Only look at the second hex digit.'},

{s:3,t:'Check · ARP',src:'Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 10',q:'How are the ARP request and reply sent?',
 o:['Both broadcast','Request unicast, reply broadcast','Request broadcast, reply unicast','Both unicast'],a:2,
 why:'A doesn\'t know who owns the IP, so it asks <b>everyone</b>. B knows exactly who asked, so it answers <b>only A</b>.',
 whyNot:{0:'B learns A\'s address from the request, so there\'s no reason to bother everyone with the reply.',1:'Backwards. A can\'t unicast without the MAC address it\'s trying to find.',3:'A unicast request needs the very MAC address ARP is looking for.'}},

{s:3,t:'Practice · Address drill',src:'Written for this deck (new problems each time) from Ch4 slides (261-Ch04-LANs.pdf), slide 8, like its worked example',h:'Bits on the wire, both ways',
 idea:`<p>Random addresses every time. Sometimes you get the hex and give the wire bits, sometimes you get the wire bits and work back to the hex and the address type.</p>`,
 b:`<div id="dwire"></div>`,after:'dwire'},

/* 4 Encoding */
{s:4,t:'Manchester encoding',h:'The clock is hidden inside the signal',
 idea:`<p>Start with the problem. If a sender transmits a long run of 0s as a flat line, the receiver has nothing to count with. It can easily lose track of how many bits went by. The fix is to give every bit its own heartbeat.</p><p>That's what <b>Manchester encoding</b> does in classic Ethernet. Each bit is half low and half high, or the reverse, so there is <mark>always a transition in the middle of every bit</mark>. The receiver locks its clock onto those mid-bit flips. That's why it's called <b>self-clocking</b>. The direction of the flip carries the data. In <b>IEEE 802.3</b>, 1 is low → high and 0 is high → low. The <b>G. E. Thomas</b> convention is simply the opposite.</p>`,
 ex:`<p><b>Differential Manchester</b>, used by Token Ring (802.5), keeps the mid-bit flip as the clock, but moves the data to the <b>start</b> of the bit. A <b>transition at the start means 0</b> and <b>no transition at the start means 1</b>. So for differential, look at the boundary between bits, not the middle.</p>`,
 key:'Manchester always flips in the middle of every bit, and that flip is the clock. Differential Manchester carries the data at the start of the bit: a flip there means 0, and no flip means 1.'},

{s:4,t:'Try it',h:'Type bits, see the signal',
 b:`<div id="man"></div>`,after:'man'},


{s:4,t:'Check · differential Manchester',src:'Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 11',q:'In differential Manchester, how is a 0 sent?',
 o:['No transition in the middle of the bit','A transition at the start of the bit','No transition at the start of the bit','A low-to-high transition in the middle'],a:1,
 why:'The middle flip is always there, as the clock. The data is at the start of the bit: <b>a flip there means 0</b>.',
 whyNot:{0:'Both Manchester types always flip in the middle.',2:'No flip at the start means 1.',3:'That\'s plain IEEE Manchester for a 1.'}},

{s:4,t:'Standard Ethernet',h:'10BaseX: the name tells you the spec',
 idea:`<p>Each Standard Ethernet name reads like a code, so you can decode it instead of memorising it. <b>10</b> is the rate, 10 Mbps. <b>Base</b> means baseband, a digital signal. The last part is either the maximum segment length in hundreds of meters (5 for 500 m, 2 for roughly 200, really 185 m) or the cable type (<b>T</b> for twisted pair, <b>F</b> for fiber).</p><p>The table also tells a story. The first two use a <b>bus</b> of coaxial cable. The later two switched to a <b>star</b> with a hub in the middle, cheap twisted pair for short runs and fiber for long ones.</p>`,
 b:`<table class="plain"><tr><th>Name</th><th>Topology</th><th>Cable</th><th>Max length</th><th>Nodes</th><th>Good for</th></tr>
<tr><td><b>10Base5</b></td><td>Bus</td><td>Thick coax</td><td>500 m</td><td>100</td><td>The original, now obsolete</td></tr>
<tr><td><b>10Base2</b></td><td>Bus</td><td>Thin coax</td><td><mark>185 m</mark></td><td>30</td><td>No hub needed</td></tr>
<tr><td><b>10Base-T</b></td><td>Star</td><td>Twisted pair (UTP)</td><td>100 m</td><td>1024</td><td>The cheapest</td></tr>
<tr><td><b>10Base-F</b></td><td>Star</td><td>Fiber</td><td><b>2000 m</b></td><td>1024</td><td>Between buildings</td></tr></table>`,
 ex:`<p>On <b>10Base5</b>, each station clips onto the thick coax through a transceiver, with a transceiver cable of up to 50 m. <b>10Base2</b> is thinner coax that runs straight to each station through a T-connector, with a terminator at both cable ends. <b>10Base-T</b> connects each station to a hub with two pairs of UTP. <b>10Base-F</b> uses two fiber-optic cables per station.</p>`,
 key:'10Base5 and 10Base2 are coax buses. 10Base-T and 10Base-F are stars with a hub. 10Base-F (fiber) reaches the farthest, 2000 m.'},

{s:4,t:'Try it',h:'How far each cable reaches',
 b:`<div id="pick"></div>`,after:'pick'},

{s:4,t:'Practice · Waveform drill',src:'Written for this deck (new problems each time) from Ch4 slides (261-Ch04-LANs.pdf), slide 11',h:'Read the waveform',
 idea:`<p>Now the other direction: you get the signal and have to find the bits. Read the signal and type the bits. Check which scheme it is before you start.</p>`,
 b:`<div id="dman"></div>`,after:'dman'},

{s:5,t:'Efficiency',h:'How much of the time is useful',
 idea:`<p>On a shared bus, part of the time is lost to collisions and waiting, so not all of the 10 Mbps turns into delivered data. How much is lost depends on one ratio, <b>a</b>. It compares how long a signal takes to cross the cable (propagation delay) with how long it takes to push a whole frame out (transmission delay). Roughly, a is <i>how many frames fit on the cable at once</i>.</p><p>When a is small, a frame covers the whole cable almost instantly, so stations hear each other quickly and few collisions slip through. When a is large, because the cable is long or the frame is short, there's a long window where two stations can start without noticing each other. The slide's model puts it as:</p><p class="formula"><mark>Efficiency = 1 / (1 + 6.4 × a)</mark></p>`,
 ex:`<p><b>Slide example:</b> 10 Mbps, 2500 m of cable, 512-bit frame, signal speed 2×10⁸ m/s.</p><pre class="code">propagation  = 2500 / 2×10⁸  = 12.5 µs
transmission = 512 / 10⁷     = 51.2 µs
a            = 12.5 / 51.2   = 0.24
efficiency   = 1 / (1 + 6.4 × 0.24) ≈ <b>39%</b></pre>`,
 key:'First find a = propagation delay ÷ transmission delay, then put it into efficiency = 1 / (1 + 6.4a). A longer cable or a shorter frame makes a bigger, so the efficiency drops.'},

{s:5,t:'Try it',h:'Stretch the cable, watch efficiency drop',
 b:`<div id="eff"></div>`,after:'eff'},

{s:5,t:'Fast Ethernet',h:'100 Mbps: same MAC, new physical layer',
 idea:`<p>In the 1990s, Fast Ethernet made things ten times faster by changing as little as possible. It <mark>kept the MAC exactly as it was</mark> and only rebuilt the <b>physical layer</b>, meaning the cables and encodings. There was one side effect: to keep CSMA/CD working at the higher speed, the <b>network had to get smaller</b>. You'll see exactly why in the next section.</p><p>The family splits into 100Base-X, which covers TX over copper and FX over fiber, and the separate T4, which reached 100 Mbps on cheaper, older cable by using more pairs.</p>`,
 b:`<table class="plain"><tr><th>Name</th><th>Cable</th><th>Length</th><th>Wires</th><th>Encoding</th></tr>
<tr><td><b>100Base-TX</b></td><td>STP on the table, Cat 5 UTP in the figure</td><td>100 m</td><td>2</td><td>4B5B + MLT-3</td></tr>
<tr><td><b>100Base-FX</b></td><td>Fiber</td><td>185 m</td><td>2</td><td>4B5B + NRZ-I</td></tr>
<tr><td><b>100Base-T4</b></td><td>UTP Cat 3</td><td>100 m</td><td><b>4</b></td><td>8B/6T</td></tr></table>`,
 ex:`<p><b>4B5B</b> swaps every 4 data bits for a 5-bit code picked so that long runs of 0s never happen. The cost is speed on the line: 4 × 25 Mbps of data goes out as <b>125 Mbps</b>. <b>NRZ-I</b> then sends it by flipping the signal for a 1 and staying flat for a 0. <b>T4</b> splits the traffic over <b>4</b> Cat 3 pairs with 8B/6T.</p><p class="muted">Two oddities on the slide. TX is "STP" in the table but "Cat 5 UTP" in the figure. FX is listed at 185 m, while real FX reaches about 2 km (that part is not from the slides). Go with the slide unless your instructor said otherwise.</p>`,
 key:'Fast Ethernet kept the MAC and changed only the physical layer, the cables and encodings. 100Base-T4 is the only one that uses 4 wires.'},

{s:5,t:'Gigabit Ethernet',h:'1 Gbps: this time the MAC changed',
 idea:`<p>Gigabit Ethernet (<b>IEEE 802.3z</b>) is best understood next to Fast Ethernet. Like before, it keeps the address length, the frame format and the minimum and maximum frame length. Unlike before, it <mark>changed the MAC</mark>. It supports two modes, half duplex and full duplex, and in practice half duplex is ignored and <b>full duplex is what's used</b>. Its physical layer also got a lot more complicated. Later, 10 Gigabit Ethernet followed as <b>802.3ae</b>.</p>`,
 b:`<table class="plain"><tr><th>Name</th><th>Cable</th><th>Length</th><th>Wires</th><th>Encoding</th></tr>
<tr><td><b>1000Base-SX</b></td><td>Fiber, short wave</td><td>550 m</td><td>2</td><td>8B/10B + NRZ</td></tr>
<tr><td><b>1000Base-LX</b></td><td>Fiber, long wave</td><td><b>5000 m</b></td><td>2</td><td>8B/10B + NRZ</td></tr>
<tr><td><b>1000Base-CX</b></td><td>STP</td><td>25 m</td><td>2</td><td>8B/10B + NRZ</td></tr>
<tr><td><b>1000Base-T</b></td><td>UTP</td><td>100 m</td><td>4</td><td>4D-PAM5</td></tr></table>`,
 ex:`<p class="muted">The slide table writes "1000Base-T4". It's the same thing as 1000Base-T in the slide's tree: four-pair UTP with 4D-PAM5.</p>`,
 key:'Fast Ethernet kept the MAC, and Gigabit Ethernet changed it. 1000Base-LX (long-wave fiber) reaches the farthest, 5000 m.'},

{s:5,t:'Implementation finder',h:'All three tables in one place',
 idea:`<p>Questions like "which one runs on four Cat 3 pairs?" or "which uses 8B/6T?" come straight from these tables. Here are all three in one place, with the column names from the slides. Read down the Encoding column: the frame never changes, only the cable and the way bits become signals.</p>`,
 b:`<div id="impl"></div>`,after:'impl'},

{s:5,t:'Check · Fast vs Gigabit',src:'Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slides 16 and 18',q:'Which is TRUE about Fast Ethernet compared with Gigabit Ethernet?',
 o:['Both kept the MAC unchanged','Fast Ethernet kept the MAC; Gigabit Ethernet changed it','Gigabit Ethernet changed the frame format','Fast Ethernet changed the minimum frame to 512 bytes'],a:1,
 why:'Fast Ethernet only changed the physical layer. The Gigabit slide says <b>"Changed MAC"</b> outright.',
 whyNot:{0:'The Gigabit slide says "Changed MAC".',2:'Every generation keeps the same frame format.',3:'The minimum stays 64 bytes in every generation.'}},

{s:5,t:'Check · longest reach',src:'Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 18',q:'Which reaches the longest cable length?',
 o:['10Base-F','100Base-FX','1000Base-SX','1000Base-LX'],a:3,
 why:'<b>1000Base-LX</b>, long-wave fiber, goes up to <b>5000 m</b>.',
 whyNot:{0:'10Base-F reaches 2000 m.',1:'100Base-FX is listed at 185 m on the slide.',2:'1000Base-SX (short-wave fiber) reaches 550 m.'}},

{s:5,t:'Practice · Efficiency drill',src:'Written for this deck (new problems each time) from Ch4 slides (261-Ch04-LANs.pdf), slide 15, like its efficiency example',h:'Efficiency with new numbers',
 idea:`<p>Same formula, no help this time. Work it on paper first: propagation delay, transmission delay, a, then 1 / (1 + 6.4a).</p>`,
 b:`<div id="effd"></div>`,after:'effd'},

{s:5,t:'Practice · Table drill',src:'Written for this deck (new problems each time) from Ch4 slides (261-Ch04-LANs.pdf), slides 16 to 18',h:'Fast and Gigabit facts',
 idea:`<p>Quick-fire lookups from the slide tables: which implementation uses which cable or encoding, line rates with 4B5B, standard numbers like 802.3z, and nodes per segment.</p>`,
 b:`<div id="impld"></div><div id="d4b" style="margin-top:26px"></div>`,after:'d4b'},

/* 5 CSMA/CD */
{s:6,t:'Bus topology',h:'Why a frame can\'t be too short',
 idea:`<p>Here's the answer to the question from the frame builder. Imagine you start talking on a bad phone line, and the person at the far end starts talking at the same moment. You only realise you've talked over each other when their voice reaches you. If you'd already hung up by then, you'd never know.</p><p>CSMA/CD has the same weakness. A station detects a collision <i>while it is still transmitting</i>. Take the worst case. A starts sending, and B, at the far end of the cable (distance d), starts just before A's first bit arrives. The collision then has to travel all the way back to A, so A finds out only after a full round trip of <b>2d / S</b>. If A finished sending before that, it thinks the frame got through and never resends it. So the frame has to last at least the round trip:</p><p class="formula"><mark>Fmin / R ≥ 2 · dmax / S</mark></p><p>The <b>maximum</b> size has a different job, <b>fairness</b>. It stops one station from holding the cable for too long. Together they give the familiar numbers: a frame of 64 to 1518 bytes, which is 46 to 1500 bytes of data.</p><p class="muted">The slide's figure writes F<sub>max</sub> = 1500 Bytes. That is the largest data field; the largest frame is 1518 bytes, as the slide's own bullet says.</p>`,
 key:'The minimum frame size keeps the sender sending until a collision can get back to it, so CSMA/CD can detect it. The maximum frame size gives fairness: no station holds the cable too long.'},

{s:6,t:'Collision timing',h:'Can A hear the collision?',
 idea:`<p>Now watch it happen. A sits on the left and B is at distance d. Time runs downward. B starts at the last possible moment, so the collision races back toward A.</p><p>The figure opens on the limit case from the slide: 64 bytes at 10 Mbps last 51.2 µs, and at d = 5120 m B's frame needs exactly 51.2 µs to come back. Follow A's thick bar (still sending) down to the ring where B's frame reaches A. Drag B farther away and the ring drops below the bar: A has stopped, and <mark>A never finds out</mark>. Drag B closer and A is still sending when the collision arrives.</p>`,
 b:`<div id="coll"></div>`,after:'coll'},

{s:6,t:'Compare',h:'Same frame, 10× faster',
 idea:`<p>Fast Ethernet kept the same <b>512-bit</b> minimum frame but sends it ten times faster, so the frame is over in 5.12 µs instead of 51.2 µs. The round trip has to fit inside that shorter time, and the only thing left to shrink is the cable.</p>`,
 b:`<div id="fastq"></div>`,after:'fastq'},


{s:6,t:'Try it',h:'Why a maximum: taking turns',id:'why-a-maximum-taking-turns',
 idea:`<p>The slide says the limits exist "to provide <b>fairness</b> and correct operation of CSMA/CD". The minimum makes collision detection work. The maximum gives fairness. On a shared cable only one station talks at a time, and nobody can cut in until the current frame ends. A cap on frame size means every station gets a turn soon.</p>`,
 b:`<div id="fair"></div>`,after:'fair',
 key:'The maximum frame (1518 bytes, with 1500 of data) exists for fairness: no station can hold the cable for too long, so every station gets a turn soon.'},

{s:6,t:'Check · why a minimum frame',src:'Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 19',q:'Why does Ethernet have a MINIMUM frame length?',
 o:['So no station hogs the cable','So the sender is still sending when a collision can reach it','To leave room for a 46-byte header','So CRC-32 has enough bits'],a:1,
 why:'The frame must last at least the round trip <b>2d / S</b>. Otherwise a collision can come back after the sender has finished, and nobody resends the frame.',
 whyNot:{0:'That\'s the reason for the MAXIMUM (fairness).',2:'46 bytes is the minimum data. The header is 14 bytes.',3:'CRC works on frames of any length.'}},

{s:6,t:'Practice · Frame length drill',src:'Written for this deck (new problems each time) from Ch4 slides (261-Ch04-LANs.pdf), slide 19',h:'Frame length with real numbers',
 idea:`<p>Fmin / R ≥ 2·dmax / S with new numbers every time. Work it on paper, type the answer, and check the working if you miss.</p>`,
 b:`<div id="dcsma"></div>`,after:'dcsma'},

/* 6 Bridges */
{s:7,t:'Bridged Ethernet',h:'A bridge splits the collisions',
 idea:`<p>Picture one big classroom where anyone can talk at any time. The more students there are, the more often two start talking at once. A plain Ethernet bus is that room. Every station is in <b>one collision domain</b>, and all of them share the same 10 Mbps.</p><p>A bridge is like putting a wall through the middle and adding a door. Each half now has its own conversation, and the bridge only passes a frame through the door when it's meant for the other side. The slide names two benefits. It <mark>separates collision domains</mark>, so fewer stations compete in each one and collisions drop. It also <b>raises the bandwidth</b>, because each segment gets its own full 10 Mbps.</p>`,
 b:`<div id="dom"></div>`,after:'dom',
 key:'More collision domains means fewer stations per domain, fewer collisions, and more bandwidth for each station.'},

{s:7,t:'Switched Ethernet',h:'A switch is a bridge with many ports',
 idea:`<p>Take the bridge idea to its limit. Give every single station its own room, its own port. That's a <b>layer 2 switch</b>: an <mark>N-port bridge</mark> with extra hardware for handling frames faster. Now <b>every station is its own collision domain</b>, and nobody shares a segment with anyone else.</p><p><b>Full-duplex</b> switched Ethernet removes the last possible collision. Each station gets <b>two separate links</b> to the switch, one for sending and one for receiving, like a two-lane road instead of a single lane that traffic takes turns on. Since sending and receiving never share a wire, there's nothing left to collide, so <b>CSMA/CD isn't needed at all</b>. And because both directions run at full speed at once, each station gets 10 out plus 10 in, <b>doubling the bandwidth to 20 Mbps</b>.</p>`,
 b:`<div id="dupx"></div>`,after:'dupx',
 key:'In full duplex each station has two links to the switch, one to send and one to receive. Nothing can collide, so CSMA/CD is not needed, and each station gets 10 Mbps out plus 10 Mbps in, 20 Mbps.'},

{s:7,t:'Try it',h:'Who gets how much bandwidth',id:'who-gets-how-much-bandwidth',
 idea:`<p>The slides list two benefits of bridging: <b>separating collision domains</b> and <b>raising the bandwidth</b>. Both come from one fact: stations in one collision domain share its 10 Mbps, so fewer stations per domain means more bandwidth for each. Push it all the way and you get a switch, then full duplex.</p>`,
 b:`<div id="bw"></div>`,after:'bw',
 key:'Each station gets 10 Mbps ÷ the number of stations in its collision domain. On a switch each station gets the full 10 Mbps, and in full duplex it gets 20 Mbps.'},

{s:7,t:'Topologies',h:'How LANs are built today',
 idea:`<p>Once switches took over, LANs became arrangements of stars. The simplest is <b>point-to-point</b>, two stations on one link. A <b>star</b> puts stations around one switch. <b>Two stars</b> link two switches together, and a <b>hierarchy of stars</b> adds a top switch that joins the lower ones, the way a building connects each floor's switch to a core switch.</p><p>Underneath, every one of them is still a star. <mark>The shared bus is history.</mark></p>`,
 b:`<div id="today"></div>`,after:'today'},

{s:7,t:'Check · switch domains',src:'Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 23',q:'A 12-port switch has one station per port, all full duplex. How many collision domains, and is CSMA/CD needed?',
 o:['1 domain, CSMA/CD needed','2 domains, CSMA/CD needed','12 domains, CSMA/CD needed','12 domains, CSMA/CD not needed'],a:3,
 why:'Each port is its own domain, so there are <b>12</b>. Full duplex uses separate send and receive links, so <b>nothing can collide</b>.',
 whyNot:{0:'One domain is a plain bus or hub, where all 12 stations can collide with each other.',1:'Two domains is a bridge with two segments.',2:'The count is right, but full duplex removes the need for CSMA/CD.'}},

/* 7 mixed */
{s:8,t:'Review · efficiency',src:'Adapted from Ch4 slides (261-Ch04-LANs.pdf), slide 15, efficiency example (1000 m cable instead of 2500 m)',q:'10 Mbps, 512-bit frame, 1000 m cable, S = 2×10⁸ m/s. Efficiency = 1/(1 + 6.4a) is about:',
 o:['39%','52%','62%','76%'],a:2,
 why:'Propagation = <b>5 µs</b> and transmission = <b>51.2 µs</b>, so a = 0.0977 and efficiency = 1 / 1.625 ≈ <b>61.5%</b>.',
 whyNot:{0:'That\'s the slide\'s 2500 m example.',1:'Check a: 5 / 51.2 ≈ 0.098, not 0.15.',3:'76% is what a 500 m cable gives.'}},

{s:8,t:'Review · Ethernet service',src:'Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 6',q:'Which statement about Standard Ethernet is FALSE?',
 o:['It is connectionless','It resends frames that fail the CRC check','It uses CSMA/CD, 1-persistent','Its frames are variable length'],a:1,
 why:'Ethernet is unreliable. CRC only <b>detects</b> errors, and a bad frame is <b>dropped</b>, never resent.',
 whyNot:{0:'True. Ethernet sets up no connection before sending a frame.',2:'True. Standard Ethernet shares the cable with 1-persistent CSMA/CD.',3:'True. Frames range from 64 to 1518 bytes.'}},

{s:8,t:'Review · source address',src:'Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 9',q:'The source address of an Ethernet frame is:',
 o:['Always unicast','Unicast or multicast','Broadcast for ARP requests','Any of the three'],a:0,
 why:'A frame always comes from <b>one</b> station. Only the destination can be multicast or broadcast.',
 whyNot:{1:'Multicast is only possible for the destination.',2:'An ARP request has a broadcast destination. Its source is still unicast.',3:'Unicast, multicast or broadcast describes the destination. The source is always one station.'}},

{s:8,t:'Finish',finish:true}
];

var AFTER={
  dwire:function(){var h=document.getElementById('dwire');if(window.drillWire)drillWire(h);else h.innerHTML='<p class="muted">Drill loading failed.</p>'},
  dman:function(){var h=document.getElementById('dman');if(window.drillManchester)drillManchester(h);else h.innerHTML='<p class="muted">Drill loading failed.</p>'},
  d4b:function(){implDrill(document.getElementById('impld'));var h=document.getElementById('d4b');if(window.drill4b5b)drill4b5b(h);else h.innerHTML='<p class="muted">Drill loading failed.</p>'},
  dcsma:function(){var h=document.getElementById('dcsma');if(window.drillCsma)drillCsma(h);else h.innerHTML='<p class="muted">Drill loading failed.</p>'},
  effd:function(){var h=document.getElementById('effd');if(window.drillEff)drillEff(h);else h.innerHTML='<p class="muted">Drill loading failed.</p>'},
  topo:function(){topoWidget(document.getElementById('topo'))},
  crc:function(s){var _h=document.getElementById('crc');_h.classList.add('only-last');stepPlayer(_h,s.steps)},
  impl:function(){implTables(document.getElementById('impl'))},
  dupx:function(){duplexModel(document.getElementById('dupx'))},
  fair:function(){fairModel(document.getElementById('fair'))},
  bw:function(){bwModel(document.getElementById('bw'))},
  today:function(){document.getElementById('today').innerHTML=topoToday()},
  frame:function(){frameBuilder(document.getElementById('fb'))},
  hop:function(s){var _h=document.getElementById('hop');_h.classList.add('only-last');stepPlayer(_h,s.steps)},
  mac:function(){macWire(document.getElementById('macconv'))},
  cast:function(){castModel(document.getElementById('cast'))},
  arp:function(s){var _h=document.getElementById('arp');_h.classList.add('only-last');stepPlayer(_h,s.steps)},
  man:function(){manchester(document.getElementById('man'))},
  pick:function(){reachModel(document.getElementById('pick'))},
  eff:function(){effModel(document.getElementById('eff'))},
  coll:function(){collisionSim(document.getElementById('coll'))},
  fastq:function(){speedModel(document.getElementById('fastq'))},
  dom:function(){domainModel(document.getElementById('dom'))}
};
