/* ===================== MODULE 1 · Data-link basics and framing ===================== */
S.push(
{s:1,t:'Module 1',h:'Basics and framing',
 idea:`<p>The physical layer can push bits down a wire, but bits alone are a mess: the receiver can't tell where one message stops and the next starts, which machine a message is for, or whether anything got lost. The data-link layer turns that raw stream into <b>frames</b> and moves them <mark>one link at a time</mark>, from one node to the next.</p><p>This module sets up the vocabulary for the whole chapter: nodes and links, the two kinds of link, the two sublayers (DLC and MAC), and then the main skill, <b>framing</b>: how a receiver finds the edges of a frame, and how <b>byte stuffing</b> and <b>bit stuffing</b> stop the data from faking an edge. It ends with flow and error control, which leads into Module 2 (errors) and Module 3 (HDLC and PPP, which use exactly the flags you'll learn here).</p><p>Chapter 4 builds on this directly. An Ethernet frame is a data-link frame, Ethernet is a broadcast link, and CSMA/CD lives in the MAC sublayer you meet on slide 7.</p>`,
 key:'The data-link layer packs bits into frames and delivers them node to node, one link at a time.'},

{s:1,t:'Data-link communication',h:'From Alice to Bob, link by link',
 idea:`<p>Alice at Sky Research sends data to Bob at Scientific Books. On the way it passes through several routers. The question the slide asks: how many separate <b>links</b> does it cross, and how many separate data-link conversations happen?</p><p>Here is the path from the slide, flattened into a line. Hosts have a full five-layer stack. Routers only go up to the network layer. Count before you answer.</p>`,
 b:`<div id="m1_path"></div>`,after:'m1_path',
 ex:`<p>Every link has its <b>own</b> logical data-link connection, so this trip is five separate data-link segments. A <b>host</b> uses one data-link layer, because it sits at the end of one link. A <b>router</b> uses <b>two</b>: one for the link the data came in on and one for the link it leaves on, and the two can be completely different technologies. A <b>switch</b> sits inside one local segment, so it doesn't create a new data-link connection.</p>`,
 key:'Alice to Bob: five links, five separate data-link connections. Hosts use one data-link layer, routers use two.'},

{s:1,t:'Nodes and links',h:'Node-to-node versus end-to-end',
 idea:`<p>To talk about this cleanly, give the pieces names. <b>Hosts and routers are nodes.</b> The <b>networks between them are links</b>. A LAN between two routers, or a point-to-point line, counts as one link.</p><p>Now notice who talks to whom. The application, transport and network layers are <b>end-to-end</b>: Alice's transport layer talks to Bob's transport layer, and the routers in the middle are just carriers. The data-link layer is different. It is <mark>node-to-node</mark>: each data-link layer only ever talks to the data-link layer at the other end of its own link. The physical layer is node-to-node too, but it moves bits, while the data-link layer moves frames.</p>`,
 b:`<div id="m1_nodes"></div>`,after:'m1_nodes',
 key:'Application, transport, network: end-to-end. Data link (and physical): node-to-node.'},

{s:1,t:'Hop-by-hop encapsulation',h:'A new envelope on every link',
 idea:`<p>Think of a parcel that changes courier companies at every city. Each courier puts the parcel in its own bag with its own label. At the next city, that bag is opened and thrown away, and the next courier puts the same parcel in a new bag.</p><p>The <b>datagram</b> is the parcel. The <b>sender</b> encapsulates it in a frame for the first link. <b>Every router decapsulates</b> the frame, reads the datagram to decide where it goes next, then <b>encapsulates it again</b> in a fresh frame for the next link. Since each link can use a different protocol, the new frame can have a <mark>different format</mark> from the old one. Step through it.</p>`,
 b:`<div id="m1_hop"></div>`,after:'m1_hop',
 steps:[
  {show:function(){return m1_hopSvg(0)},why:'At the source, the network layer hands the datagram down. The data-link layer wraps it: a <b>header</b> in front and a trailer behind. This is a <b>type 1</b> frame, the format link 1 uses.'},
  {show:function(){return m1_hopSvg(1)},why:'The type 1 frame crosses link 1. Only the router at the other end of this link reads it.'},
  {show:function(){return m1_hopSvg(2)},why:'The router <b>decapsulates</b>: it removes the type 1 header and trailer, so only the datagram is left. The network layer reads it and picks the next link.'},
  {show:function(){return m1_hopSvg(3)},why:'The router <b>encapsulates again</b> in a <b>type 2</b> frame, the format of link 2. The datagram inside is the same. The frame around it is new.'},
  {show:function(){return m1_hopSvg(4)},why:'The type 2 frame crosses link 2. The destination decapsulates it and passes the datagram up. Two links, so two different frames carried one datagram.'}
 ],
 key:'Encapsulate at the sender, decapsulate and encapsulate again at every router. Each link can use its own frame format.'},

{s:1,t:'Check · frames per trip',q:'A datagram goes from a source host to a destination host through 3 routers. How many different frames carry it along the way?',
 o:['3','4','1','6'],a:1,
 why:'3 routers between two hosts make <b>4 links</b>, and every link gets its own frame. The source builds frame 1, and each of the 3 routers builds a new one, so 1 + 3 = <b>4 frames</b>.',
 whyNot:{0:'That counts routers. The number of links is one more than the number of routers in a chain.',2:'One frame would only be true if the frame went end to end. Frames live on one link, and each router builds a new one.',3:'That counts every encapsulation and decapsulation as a separate frame. Each frame is built once and opened once.'},
 hint:'Count the links, not the routers. Each link carries its own frame.'},

{s:1,t:'Two types of links',h:'Your own line, or a shared one',
 idea:`<p>Not every link looks the same. Some links connect exactly two devices. Others are shared by many.</p><p>A <b>point-to-point link</b> is <b>dedicated</b> to two devices, so those two get the <b>whole capacity</b> of the medium. A <b>broadcast link</b> is <b>shared</b> between several pairs of devices, so <mark>each pair gets only part of the capacity</mark>, and someone has to decide who talks when.</p>`,
 ex:`<p>Two friends calling each other on traditional home phones have a wire that is theirs alone: point-to-point. The same two friends on cellular phones are sharing the air with everyone else nearby: broadcast. Same conversation, different kind of link.</p>`,
 b:`<div class="grid2"><div class="box"><span class="k">Point-to-point</span>Dedicated to two devices. Uses the whole capacity. Example: home phone line, a leased line between two routers.</div><div class="box hi"><span class="k">Broadcast</span>Shared by several pairs. Each pair gets part of the capacity. Example: cellular, Wi-Fi, a hub-based LAN.</div></div>`,
 key:'Point-to-point: two devices, whole capacity. Broadcast: shared, each pair gets part.'},

{s:1,t:'Two sublayers',h:'DLC and MAC',
 idea:`<p>Because there are two kinds of link, the data-link layer is split into two sublayers. The <b>data-link control (DLC)</b> sublayer handles the jobs every link has: framing, flow control, error control. You'll spend most of this module and Module 3 in DLC.</p><p>The <b>media access control (MAC)</b> sublayer handles the one job only a shared link has: deciding <b>who gets to use the medium</b> right now. On a point-to-point link there's nobody to compete with, so <mark>a point-to-point link needs no MAC sublayer</mark>. Modules 4 and 5 are all MAC, and CSMA/CD in Chapter 4 is a MAC protocol.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 600 220" role="img" aria-label="Data-link layer of a broadcast link has DLC above MAC; a point-to-point link has DLC only"><g font-size="14">
<rect class="bx" x="40" y="20" width="220" height="130" rx="6"/><rect class="hl" x="52" y="32" width="196" height="50" rx="6"/><text x="150" y="62" text-anchor="middle" style="font-weight:700">Data-link control</text>
<rect class="bx" x="52" y="90" width="196" height="50" rx="6" style="fill:var(--soft)"/><text x="150" y="120" text-anchor="middle">Media access control</text>
<text x="150" y="178" text-anchor="middle">a. Broadcast link</text><text x="150" y="198" text-anchor="middle" style="fill:var(--muted);font-size:13px">DLC + MAC</text>
<rect class="bx" x="340" y="20" width="220" height="130" rx="6"/><rect class="hl" x="352" y="32" width="196" height="50" rx="6"/><text x="450" y="62" text-anchor="middle" style="font-weight:700">Data-link control</text>
<rect x="352" y="90" width="196" height="50" rx="6" style="fill:none;stroke:var(--line);stroke-dasharray:5 4"/><text x="450" y="120" text-anchor="middle" style="fill:var(--muted)">(empty)</text>
<text x="450" y="178" text-anchor="middle">b. Point-to-point link</text><text x="450" y="198" text-anchor="middle" style="fill:var(--muted);font-size:13px">DLC only</text></g></svg></div>`,
 key:'DLC: jobs common to both kinds of link. MAC: sharing the medium, needed only on broadcast links.'},

{s:1,t:'Activity A1',h:'Point-to-point or broadcast?',
 idea:`<p>This is the slide's poll. For each link, decide which kind it is. The question behind it is the useful one: <b>does this link need a MAC sublayer?</b> Ask yourself whether more than two devices compete for the same medium.</p>`,
 b:`<div id="m1_links"></div>`,after:'m1_links',
 key:'Only broadcast links (Wi-Fi, a hub LAN) need the MAC sublayer.'},

{s:1,t:'Check · sublayers',q:'A leased line joins two routers. Which data-link sublayers does that link need?',
 o:['DLC only','MAC only','Both DLC and MAC','Neither; the physical layer handles a leased line'],a:0,
 why:'A leased line is <b>point-to-point</b>: two devices, nobody else to compete with. It still needs framing, flow and error control, which is <b>DLC</b>. It doesn\'t need <b>MAC</b>, because there\'s no shared medium to arbitrate.',
 whyNot:{1:'MAC is the optional sublayer, not the essential one. Framing and error control are DLC jobs, and every link needs them.',2:'MAC is only for broadcast links. Two routers on a dedicated line never compete for the medium.',3:'The physical layer only moves bits. Something still has to build frames and handle errors, and that is the data-link layer.'},
 hint:'Is the line shared? And which sublayer handles framing?'},

{s:1,t:'Framing',h:'Why frames?',
 idea:`<p>The physical layer gives you an endless stream of bits. The data-link layer <b>packs those bits into frames</b>, the same way a letter goes into an envelope. The envelope does two things: it <b>separates one message from the next</b>, and it carries the addresses. Each frame carries a <b>destination address</b> and a <b>source address</b>.</p><p>Why not put a whole message in one giant frame? Because errors happen per frame. If a single bit is damaged, <mark>the whole frame has to be resent</mark>, and flow and error control become inefficient. With small frames, one error only costs you one small frame. Try it below: one bit gets hit by noise, and you choose how the message was cut up.</p>`,
 b:`<div id="m1_size"></div>`,after:'m1_size',
 key:'Frames separate messages and carry addresses. Smaller frames mean one bit error costs less to resend.'},

{s:1,t:'Fixed or variable size',h:'When the size is the delimiter',
 idea:`<p>The receiver has to find where each frame ends. There are two ways to make that possible.</p><p><b>Fixed-size framing</b>: every frame is exactly the same length, so no boundary marks are needed. <mark>The size itself is the delimiter.</mark> The receiver just counts. ATM is the example: every ATM cell is a 5-byte header plus 48 bytes of data, 53 bytes in total.</p><p><b>Variable-size framing</b>: frames can be any length, so the sender must <b>mark the end of one frame and the start of the next</b>. There are two ways to do that, depending on what the data looks like. If it's 8-bit characters, use <b>character-oriented</b> framing with byte stuffing. If it's an arbitrary sequence of bits, use <b>bit-oriented</b> framing with bit stuffing. The rest of the module is these two.</p>`,
 b:`<div id="m1_atm"></div>`,after:'m1_atm',
 key:'Fixed size (ATM, 53-byte cells): just count. Variable size: mark the boundaries, by characters or by bits.'},

{s:1,t:'Character-oriented framing',h:'A flag byte at each end',
 idea:`<p>When the data is made of 8-bit characters, like ASCII text, the frame is built from whole bytes. A 1-byte special character, the <b>flag</b>, goes at the <b>start and the end</b>. Between them: a <b>header</b> (addresses and control), the data, and a <b>trailer</b> (error-detection bits). Header and trailer are multiples of 8 bits too, so everything stays in whole bytes.</p><p>The receiver's job sounds easy: read bytes until you see the flag again. Here's the catch. The data can be <b>anything</b>: text, but also a picture or a program sent as bytes. So <mark>the flag pattern may also appear inside the data</mark>. Predict what happens then.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 620 120" role="img" aria-label="Flag, header, variable number of characters, trailer, flag"><g font-size="14">
<text x="330" y="18" text-anchor="middle" style="fill:var(--muted)">Data from upper layer: variable number of characters</text>
<rect class="bx" x="10" y="40" width="70" height="40" rx="4"/><text x="45" y="65" text-anchor="middle" class="lb">Flag</text>
<rect class="bx" x="80" y="40" width="110" height="40" style="fill:var(--soft)"/><text x="135" y="65" text-anchor="middle" style="font-weight:700">Header</text>
<rect class="bx" x="190" y="40" width="50" height="40"/><rect class="bx" x="240" y="40" width="50" height="40"/><text x="330" y="65" text-anchor="middle">. . .</text><rect class="bx" x="370" y="40" width="50" height="40"/><rect class="bx" x="420" y="40" width="50" height="40"/>
<rect class="bx" x="470" y="40" width="70" height="40" style="fill:var(--soft)"/><text x="505" y="65" text-anchor="middle" style="font-weight:700">Trailer</text>
<rect class="bx" x="540" y="40" width="70" height="40" rx="4"/><text x="575" y="65" text-anchor="middle" class="lb">Flag</text>
<text x="330" y="105" text-anchor="middle" style="fill:var(--muted);font-size:13px">every field is a whole number of bytes</text></g></svg></div><div id="m1_flagq" style="margin-top:12px"></div>`,after:'m1_flagq',
 key:'Character-oriented: flag byte at both ends, everything in whole bytes. Problem: the flag can appear in the data.'},

{s:1,t:'Check · fixed-size framing',q:'Why does an ATM link need no flags between cells?',
 o:['Every cell is exactly 53 bytes, so the receiver finds the boundaries by counting','ATM uses bit stuffing, so flags are never needed','ATM cells carry no header, so there is nothing to separate','The 5-byte header is a flag that marks the start of each cell'],a:0,
 why:'Fixed-size framing: the <b>size is the delimiter</b>. Every cell is 5 + 48 = 53 bytes, so the receiver cuts the stream every 53 bytes.',
 whyNot:{1:'Bit stuffing exists to protect flags. A fixed-size scheme has no flags to protect.',2:'An ATM cell does have a header: 5 bytes. It just doesn\'t need flags around it.',3:'The header holds control information, not a boundary pattern. The boundaries come from counting.'},
 hint:'What is special about the size of every ATM cell?'},

{s:1,t:'Byte stuffing',h:'Escape the flag, then escape the escape',
 idea:`<p>The fix is an escape character, called <b>ESC</b>. It works like the backslash in a string literal: <code>\\"</code> means "this quote is part of the text, not the end of the string".</p><p><b>Sender</b>: before every flag byte <b>and every ESC byte</b> found in the data, add one extra ESC. <b>Receiver</b>: when it sees an ESC, it <mark>removes the ESC and treats the next byte as data</mark>, whatever that byte is. A flag that is <b>not</b> after an ESC is a real boundary.</p><p>Why stuff the ESC bytes too? Because the receiver deletes every ESC it sees. If a real ESC in the data were sent bare, the receiver would delete it and wrongly treat the next byte as escaped. Predict what goes wrong.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 640 250" role="img" aria-label="Sent frame: Flag Header ESC Flag ... ESC ESC Trailer Flag; received frame unstuffed back to Flag and ESC in the data"><g font-size="13">
<text x="330" y="18" text-anchor="middle" style="fill:var(--muted)">Data from upper layer</text>
<rect class="bx" x="230" y="26" width="50" height="28"/><rect class="bx" x="280" y="26" width="50" height="28"/><text x="305" y="45" text-anchor="middle">Flag</text><rect class="bx" x="330" y="26" width="50" height="28"/><rect class="bx" x="380" y="26" width="50" height="28"/><text x="405" y="45" text-anchor="middle">ESC</text>
<text x="20" y="80" style="font-weight:700">Sent frame (stuffed)</text>
<rect class="bx" x="10" y="88" width="50" height="30"/><text x="35" y="108" text-anchor="middle" class="lb">Flag</text><rect class="bx" x="60" y="88" width="90" height="30" style="fill:var(--soft)"/><text x="105" y="108" text-anchor="middle">Header</text>
<rect class="hl" x="160" y="88" width="50" height="30"/><text x="185" y="108" text-anchor="middle" class="lb">ESC</text><rect class="bx" x="210" y="88" width="50" height="30"/><text x="235" y="108" text-anchor="middle">Flag</text><rect class="bx" x="260" y="88" width="50" height="30"/>
<rect class="hl" x="310" y="88" width="50" height="30"/><text x="335" y="108" text-anchor="middle" class="lb">ESC</text><rect class="bx" x="360" y="88" width="50" height="30"/><text x="385" y="108" text-anchor="middle">ESC</text>
<rect class="bx" x="420" y="88" width="90" height="30" style="fill:var(--soft)"/><text x="465" y="108" text-anchor="middle">Trailer</text><rect class="bx" x="510" y="88" width="50" height="30"/><text x="535" y="108" text-anchor="middle" class="lb">Flag</text>
<text x="185" y="138" text-anchor="middle" style="fill:var(--accent)">extra byte</text><text x="335" y="138" text-anchor="middle" style="fill:var(--accent)">extra byte</text>
<text x="20" y="170" style="font-weight:700">Received and unstuffed</text>
<rect class="bx" x="230" y="180" width="50" height="28"/><rect class="bx" x="280" y="180" width="50" height="28"/><text x="305" y="199" text-anchor="middle">Flag</text><rect class="bx" x="330" y="180" width="50" height="28"/><rect class="bx" x="380" y="180" width="50" height="28"/><text x="405" y="199" text-anchor="middle">ESC</text>
<text x="330" y="232" text-anchor="middle" style="fill:var(--muted)">Data to upper layer: exactly what was sent</text></g></svg></div><div id="m1_escq" style="margin-top:12px"></div>`,after:'m1_escq',
 key:'Add ESC before every flag and every ESC in the data. The receiver drops each ESC and keeps the byte after it.'},

{s:1,t:'Byte stuffing, four cases',h:'One extra byte per special byte',
 idea:`<p>The slide's table boils byte stuffing down to four cases, using A and B as ordinary data. The rule behind all four: <mark>one extra byte for every flag or ESC in the data</mark>. Nothing else gets stuffed, and ordinary bytes are never touched.</p><p>For each row, decide how many extra bytes the sender adds, then look at the stuffed result. The added ESCs are highlighted.</p>`,
 b:`<div id="m1_cases"></div>`,after:'m1_cases',
 key:'Extra bytes = number of flags + number of ESCs in the data.'},

{s:1,t:'Activity A2',h:'Byte-stuff a payload',
 idea:`<p>This is A2 from the slides, and it's also problem P3-1 in the book, written in the book's shorthand: <b>E</b> is the escape byte, <b>F</b> is the flag byte, <b>D</b> is any other data byte.</p><p>Go left to right. Copy every D as it is. In front of every E and every F, write an extra E first. Then count.</p>`,
 b:`<div id="m1_a2"></div>`,after:'m1_a2',
 key:'Count the special bytes first: each E or F in the data adds exactly one E.'},

{s:1,t:'Drill · byte stuffing',h:'Stuff it, then unstuff it',
 idea:`<p>Fresh problems every time, in the same E / F / D notation the book and the quiz use. In <b>Stuff</b> mode you are the sender. In <b>Unstuff</b> mode you are the receiver: every E you see is removed, and the byte right after it is kept as data, even if it is another E.</p>`,
 b:`<div id="m1_dbyte"></div>`,after:'m1_dbyte',
 key:'Receiver rule: drop an E, keep whatever comes next.'},

{s:1,t:'Check · byte stuffing',q:'A 20-byte payload contains 3 flag bytes and 2 ESC bytes. How many bytes long is the stuffed payload?',
 o:['23','25','22','30'],a:1,
 why:'One extra ESC for every flag <b>and</b> every ESC: 3 + 2 = 5 extra bytes, so 20 + 5 = <b>25</b>.',
 whyNot:{0:'That stuffs only the flags. ESC bytes in the data need an ESC in front of them too.',2:'That stuffs only the ESCs. The flags are the reason stuffing exists.',3:'Each special byte gets one ESC, not two extra bytes.'},
 hint:'Which bytes get an ESC in front of them?'},

{s:1,t:'Bit-oriented framing',h:'A flag made of bits: 01111110',
 idea:`<p>Character-oriented framing assumes the data is a stream of 8-bit characters. But the data section is often just a <b>sequence of bits</b> standing for text, graphics, audio or video, with no reason to be a whole number of bytes. So bit-oriented framing works at the bit level.</p><p>The flag is the special 8-bit pattern <mark>01111110</mark>: a 0, six 1s, a 0. It goes at both ends of the frame, around the header, data and trailer.</p><p>And it has the same problem as before: those eight bits can easily turn up inside the data. You can't add an ESC byte here, because the data isn't made of bytes. The fix has to work on single bits.</p><p class="muted">Looking ahead: Chapter 4's Ethernet frame doesn't use flags at all. It starts with a preamble and a start frame delimiter (SFD) instead.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 620 110" role="img" aria-label="Flag 01111110, header, data bits, trailer, flag 01111110"><g font-size="14">
<rect class="bx" x="10" y="30" width="100" height="40" rx="4"/><text x="60" y="55" text-anchor="middle" class="lb mono">01111110</text>
<rect class="bx" x="110" y="30" width="100" height="40" style="fill:var(--soft)"/><text x="160" y="55" text-anchor="middle" style="font-weight:700">Header</text>
<rect class="bx" x="210" y="30" width="200" height="40"/><text x="310" y="55" text-anchor="middle" class="mono">0110 0111 1...</text>
<rect class="bx" x="410" y="30" width="100" height="40" style="fill:var(--soft)"/><text x="460" y="55" text-anchor="middle" style="font-weight:700">Trailer</text>
<rect class="bx" x="510" y="30" width="100" height="40" rx="4"/><text x="560" y="55" text-anchor="middle" class="lb mono">01111110</text>
<text x="60" y="20" text-anchor="middle" style="fill:var(--muted);font-size:13px">Flag</text><text x="310" y="20" text-anchor="middle" style="fill:var(--muted);font-size:13px">Data: any number of bits</text><text x="560" y="20" text-anchor="middle" style="fill:var(--muted);font-size:13px">Flag</text>
<text x="310" y="96" text-anchor="middle" style="fill:var(--muted);font-size:13px">the flag can appear inside the data too</text></g></svg></div>`,
 key:'Bit-oriented flag: 01111110 at both ends. Same danger: the pattern can appear in the data.'},

{s:1,t:'Bit stuffing',h:'Never let six 1s appear in a row',
 idea:`<p>Look at the flag again: 0, six 1s, 0. The data can only fake a flag if it contains <b>six 1s in a row</b>. So the sender simply makes that impossible.</p><p>The rule: after a <b>0 followed by five 1s</b>, stuff an extra <b>0</b>, <mark>whatever the next bit is</mark>. In practice that means: count consecutive 1s, and as soon as the count hits five, insert a 0 and restart the count. The frame always starts after a flag that ends in 0, so a run of 1s at the very start of the data counts too.</p><p>So flag-like data <code>01111110</code> is sent as <code>011111010</code>, and the real flags at the two ends are <b>never</b> stuffed. The receiver reverses it: after five 1s, a 0 is a stuffed bit and gets removed. Step through the slide's example.</p>`,
 b:`<div id="m1_bitsteps"></div>`,after:'m1_bitsteps',
 steps:[
  {show:function(){return m1_stepStrip('0001111111001111101000',[],[[3,9],[12,16]])},why:'The 22-bit data from the upper layer. Two runs of 1s are marked: <b>seven</b> 1s, then <b>five</b> 1s. Every other run is shorter than five, so nothing happens there.'},
  {show:function(){return m1_stepStrip('00011111011001111101000',[8],[])},why:'First run: count 1, 2, 3, 4, 5. Five 1s, so insert a <b>0</b> right there and restart the count. The last two 1s of the run come after it, and two 1s don\'t reach five.'},
  {show:function(){return m1_stepStrip('000111110110011111001000',[8,18],[])},why:'Second run: exactly five 1s. The next data bit is already a 0, but the rule says <b>whatever the next bit is</b>, so a 0 is still stuffed. Otherwise the receiver, which removes a 0 after every five 1s, would delete the real one.'},
  {show:function(){return '<p class="mono" style="margin:0 0 6px">Sent: <b>24 bits</b> (22 + 2 stuffed)</p>'+m1_stepStrip('000111110110011111001000',[8,18],[])},why:'Result: <b>000111110110011111001000</b>, two extra bits. Nowhere does it contain six 1s in a row, so the only 01111110 the receiver can find is a real flag. The receiver drops the 0 after each run of five 1s and gets the original 22 bits back.'}
 ],
 key:'Five 1s in a row: insert a 0, even if the next bit is already 0. Flags are never stuffed.'},

{s:1,t:'Centerpiece',h:'The framing machine',
 idea:`<p>Here is the whole pipeline in one place. Type a payload or pick a preset. The <b>sender</b> stuffs it and puts flags around it. Then press <b>Step</b> and watch the <b>receiver</b> read the wire one bit (or byte) at a time, counting 1s and dropping stuffed bits, until it finds the closing flag.</p><p>Then switch <b>stuffing off</b> and run the same payload again. Watch the receiver find a flag that isn't one. That moment is <mark>the whole reason stuffing exists</mark>. Try the bytes mode too, with a payload that ends in ESC.</p>`,
 b:`<div id="m1_machine"></div>`,after:'m1_machine',
 key:'Without stuffing, data that looks like a flag ends the frame early. With stuffing, the receiver gets back exactly what was sent.'},

{s:1,t:'Activity A3',h:'Bit-stuff a payload',
 idea:`<p>This is A3 from the slides and problem P3-2 in the book. Mark every run of 1s first, then insert a 0 after each group of five. Watch the long run: when you insert a 0, the count starts again from zero.</p>`,
 b:`<div id="m1_a3"></div>`,after:'m1_a3',
 key:'A run of n 1s gets one stuffed 0 for every complete group of five.'},

{s:1,t:'Unstuffing',h:'The receiver undoes it',
 idea:`<p>The receiver reads the bits between the flags and keeps the same count of 1s. When it has just seen <b>five 1s in a row</b>, it looks at the next bit. If it is a <b>0</b>, that 0 was stuffed: <mark>remove it</mark> and restart the count. If it is a <b>1</b>, that's six 1s, which only a flag can have, so this is the end of the frame.</p><p>That is also why the sender must stuff even when the next bit is already 0. The receiver doesn't know what the sender's next bit was. It removes the 0 after every five 1s, no exceptions, so the sender has to put one there every time.</p>`,
 b:`<div id="m1_unst"></div>`,after:'m1_unst',
 key:'Receiver: after five 1s, a 0 is stuffed (remove it), a 1 means a flag.'},

{s:1,t:'Drill · bit stuffing',h:'Stuff it, then unstuff it',
 idea:`<p>New payloads every time, built to include the traps: a run of exactly five 1s, a long run that needs two stuffed bits, and a flag pattern hiding in the data. <b>Stuff</b> mode makes you the sender. <b>Unstuff</b> mode makes you the receiver. Spaces in your answer are ignored.</p>`,
 b:`<div id="m1_dbit"></div>`,after:'m1_dbit',
 key:'Count 1s, stuff at five, restart the count.'},

{s:1,t:'Check · long runs',q:'A payload is a 0 followed by fifteen 1s: <code>0111111111111111</code>. How many bits does the sender stuff?',
 o:['2','3','1','4'],a:1,
 why:'Count to five, stuff, restart: 1s number 5, 10 and 15 each complete a group of five, so <b>3</b> zeros are stuffed. The last one goes in even though no data bit follows, because the rule doesn\'t care what comes next.',
 whyNot:{0:'That forgets the third group. After the 15th 1 the count is five again, and a 0 is stuffed even though the payload ends there.',2:'Stuffing doesn\'t happen once per run. The count restarts after each stuffed 0.',3:'Fifteen 1s make three complete groups of five. There is no fourth.'},
 hint:'Each complete group of five 1s gets one 0. How many groups are in fifteen?'},

{s:1,t:'Check · the stuffing rule',q:'Data <code>0111110</code> is sent by a sender who thinks: "the bit after the five 1s is already 0, so I don\'t need to stuff." What does the receiver deliver?',
 o:['0111110, correct, because nothing was stuffed','011111, one bit short: it removed the real 0 as if it were stuffed','0111111, because it adds a 1 back','Nothing: it sees a flag and ends the frame'],a:1,
 why:'The receiver removes <b>the 0 after every five 1s</b>. It has no way to know the sender skipped stuffing, so it deletes the real data 0 and delivers <b>011111</b>. That\'s why the slide says stuff a 0 <b>whatever the next bit is</b>.',
 whyNot:{0:'The receiver doesn\'t know what the sender decided. It always removes a 0 after five 1s.',2:'Unstuffing only removes bits. It never adds any.',3:'A flag needs six 1s. Here there are only five, followed by a 0.'},
 hint:'What does the receiver always do right after five 1s?'},

{s:1,t:'Flow and error control',h:'Don\'t drown the receiver, don\'t lose frames',
 idea:`<p>Once frames exist, two more DLC jobs appear.</p><p><b>Flow control</b>: the sending node is a <b>producer</b> that pushes frames, and the receiving node is a <b>consumer</b> that has to process them and only has a limited <b>buffer</b>. If the producer is faster, the consumer overflows and frames get dropped. Flow control is the feedback from receiver to sender that says slow down. Its job: <mark>do not overwhelm the receiver's speed or buffer</mark>.</p><p><b>Error control</b>: frames can be <b>lost</b> or <b>damaged</b> on the way. Error control detects that and gets those frames <b>sent again</b>. At the data-link layer, both are done with <b>Automatic Repeat Request (ARQ)</b>: the receiver's answers tell the sender what to repeat.</p><p class="muted">Your slide's figure labels both nodes "Producer". In the book the receiving node is the consumer.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 600 150" role="img" aria-label="Sending node producer pushes frames to receiving node consumer; flow control feedback goes back"><g font-size="14">
<rect class="bx" x="20" y="30" width="150" height="50" rx="6"/><text x="95" y="22" text-anchor="middle" style="fill:var(--muted);font-size:13px">Sending node</text><text x="95" y="60" text-anchor="middle" style="font-weight:700">Producer</text>
<rect class="bx" x="430" y="30" width="150" height="50" rx="6"/><text x="505" y="22" text-anchor="middle" style="fill:var(--muted);font-size:13px">Receiving node</text><text x="505" y="60" text-anchor="middle" style="font-weight:700">Consumer</text>
<line class="ln" x1="170" y1="55" x2="422" y2="55"/><path d="M422 49 L432 55 L422 61z" style="fill:var(--muted)"/><text x="300" y="45" text-anchor="middle">Frames are pushed</text>
<path class="ln" d="M505 80 V120 H95 V88" style="stroke:var(--accent);stroke-width:2"/><path d="M89 90 L95 80 L101 90z" style="fill:var(--accent)"/><text x="300" y="140" text-anchor="middle" class="lb">Flow control: "slow down"</text></g></svg></div>`,
 key:'Flow control protects the receiver. Error control resends lost or damaged frames. At the data-link layer both are ARQ.'},

{s:1,t:'Stop-and-wait',h:'Send one, then wait',
 idea:`<p>The simplest way to do both jobs at once. The sender sends <b>one frame</b>, then <b>stops</b> until the acknowledgment (ACK) for it arrives. Only then does it send the next. The receiver can never be overwhelmed, because it never has more than one frame to handle. That's flow control.</p><p>Error control comes from two tools. Every frame carries a <b>CRC</b> (an error-detecting code, Module 2), so the receiver can tell a damaged frame and throw it away. And the sender starts a <b>timer</b> for each frame: <mark>if no ACK comes back before the timer runs out, it resends</mark>. Lost or damaged, the fix is the same. Pick a scenario and step through it.</p>`,
 b:`<div id="m1_sw"></div>`,after:'m1_sw',
 key:'Stop-and-wait: one frame, wait for its ACK. CRC catches damage, the timer catches loss, and both end in a resend.'},

{s:1,t:'Check · flow vs error control',q:'A fast server sends frames to a slow embedded device faster than the device can store them. Which data-link job deals with this?',
 o:['Flow control','Error control','Byte stuffing','Media access control'],a:0,
 why:'The frames aren\'t damaged or lost by the link. The receiver is just too slow or its buffer too small. Keeping the sender from <b>overwhelming the receiver</b> is <b>flow control</b>.',
 whyNot:{1:'Error control fixes frames that are lost or damaged. Here the problem is speed, even if overflowing frames end up dropped.',2:'Stuffing keeps the flag out of the data. It has nothing to do with speed.',3:'MAC decides who may use a shared medium. This is one sender and one receiver.'},
 hint:'Is the problem the link, or the receiver\'s speed and buffer?'},

{s:1,t:'Check · stop-and-wait',q:'In stop-and-wait, a frame arrives but its CRC check fails. What happens next?',
 o:['The receiver discards it, no ACK is sent, the sender\'s timer runs out, and it resends the frame','The receiver fixes the bad bits using the CRC and sends an ACK','The sender sends the next frame, since the first one did arrive','The receiver keeps the frame and asks the upper layer to fix it'],a:0,
 why:'A failed CRC means the frame is damaged, so the receiver throws it away and acknowledges nothing. The sender is still waiting; its <b>timer expires</b> and it <b>resends</b>. Damage ends up handled exactly like loss.',
 whyNot:{1:'A CRC <b>detects</b> errors. It can\'t say which bits are wrong. Correction is a different idea (Module 2).',2:'Stop-and-wait never moves on without an ACK. That\'s the "wait" part.',3:'The data-link layer doesn\'t hand damaged frames up. It discards them, and ARQ gets a clean copy.'},
 hint:'Can a CRC repair bits, or only notice that something is wrong?'},

{s:1,t:'Wrap-up',h:'What you can do now',
 idea:`<p>You can tell a <b>point-to-point</b> link from a <b>broadcast</b> link, and say why only the broadcast one needs the <b>MAC</b> sublayer on top of <b>DLC</b>. You can explain why the data-link layer is node-to-node and why every router builds a new frame.</p><p>Most importantly, you can frame data both ways. <b>Character-oriented</b>: flag bytes at the ends, an ESC in front of every flag and every ESC inside. <b>Bit-oriented</b>: 01111110 at the ends, a 0 after every five 1s inside. And you know the two jobs that come next: flow and error control, done with ARQ, the simplest form being stop-and-wait.</p><p>Module 2 picks up the question stop-and-wait leaves open: <mark>how does the receiver know a frame is damaged</mark>, and can it fix it?</p>`,
 key:'Byte stuffing: +1 byte per flag or ESC. Bit stuffing: +1 bit per five consecutive 1s.'}
);

/* ---------------- module 1 widgets ---------------- */
var m1_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
var m1_FLAG='01111110';
(function(){try{if(document.getElementById('m1-css'))return;var st=document.createElement('style');st.id='m1-css';
 st.textContent='.m1-strip{display:flex;flex-wrap:wrap;gap:3px;align-items:center;font-family:var(--f-mono);font-size:15px;line-height:1}'+
 '.m1-c{min-width:18px;height:28px;padding:0 4px;display:inline-flex;align-items:center;justify-content:center;border-radius:6px;background:var(--soft);color:var(--ink);border:1px solid transparent;box-sizing:border-box}'+
 '.m1-c.w{min-width:40px}.m1-c.fl{background:var(--card);border-color:var(--muted);color:var(--muted);padding:0 6px}'+
 '.m1-c.st{background:var(--accent-soft);border-color:var(--accent);color:var(--accent);font-weight:700}'+
 '.m1-c.sp{border-color:var(--amber)}.m1-c.run{border-color:var(--amber);background:var(--amber-soft)}'+
 '.m1-c.bad{background:var(--bad-soft);border-color:var(--bad);color:var(--ink)}.m1-c.ok{background:var(--good-soft);border-color:var(--good)}'+
 '.m1-c.dim{opacity:.35}.m1-c.cur{box-shadow:0 0 0 3px var(--amber);background:var(--amber-soft);position:relative}.m1-c.drop{text-decoration:line-through;opacity:.5}'+
 '.m1-lane{display:flex;flex-direction:column;gap:6px;margin-top:12px;min-width:0}.m1-lane>.lbl{display:block}'+
 '.m1-rows{display:flex;flex-direction:column;gap:10px}.m1-row{background:var(--soft);border-radius:var(--r);padding:12px 14px;display:flex;flex-direction:column;gap:8px;min-width:0}'+
 '.m1-row .choice{margin:0}.m1-fbl{font-size:15px}.only-last [data-body]>div:not(:last-child){display:none}'+
 '.m1-blocks{display:flex;flex-wrap:wrap;gap:3px}.m1-blocks i{display:block;height:22px;border-radius:4px;background:var(--soft);border:1px solid var(--line);box-sizing:border-box}.m1-blocks i.hit{background:var(--bad-soft);border-color:var(--bad)}';
 document.head.appendChild(st)}catch(e){}})();

/* pure logic: shared by the widgets, the drills and the DL calculators */
function m1_bitStuff(d){var o='',c=0,ins=[];for(var k=0;k<d.length;k++){o+=d[k];c=d[k]==='1'?c+1:0;if(c===5){ins.push(o.length);o+='0';c=0}}return {out:o,ins:ins}}
function m1_bitUnstuff(s){var o='',c=0,rem=[];for(var k=0;k<s.length;k++){var b=s[k];
  if(c===5){if(b==='0'){rem.push(k);c=0;continue}return {err:'six 1s in a row at bit '+(k+1)+', which only a flag can have',out:o,rem:rem}}
  o+=b;c=b==='1'?c+1:0}
 if(c===5)return {err:'the data ends right after five 1s with no stuffed 0',out:o,rem:rem};
 return {out:o,rem:rem}}
function m1_byteStuff(t,F,E){F=F||'F';E=E||'E';var o=[],ins=[];t.forEach(function(x){if(x===F||x===E){ins.push(o.length);o.push(E)}o.push(x)});return {out:o,ins:ins}}
function m1_byteUnstuff(t,F,E){F=F||'F';E=E||'E';var o=[],rem=[];for(var k=0;k<t.length;k++){var x=t[k];
  if(x===E){if(k===t.length-1)return {err:'the data ends with an ESC that has no byte after it',out:o,rem:rem};rem.push(k);o.push(t[k+1]);k++;continue}
  if(x===F)return {err:'byte '+(k+1)+' is a flag with no ESC in front of it, so the receiver would end the frame there',out:o,rem:rem};
  o.push(x)}
 return {out:o,rem:rem}}
/* receiver on a raw bit stream that starts with a flag. Snapshots for the stepper. */
function m1_rxBits(w){var sn=[],out=[],ones=0;
 if(w.slice(0,8)!==m1_FLAG)return {status:'noflag',snaps:sn,data:''};
 sn.push({cur:7,out:[],ones:0,note:'The receiver sees the opening flag <b>01111110</b>. A new frame starts after it.'});
 for(var i=8;i<w.length;i++){var b=w[i];
  if(ones===5){
   if(b==='0'){sn.push({cur:i,out:out.slice(),drop:i,ones:0,note:'Five 1s, then a <b>0</b>. That 0 was stuffed by the sender, so the receiver <b>removes it</b> and restarts the count.'});ones=0;continue}
   if(w[i+1]==='0'){var st=i-6;out=out.filter(function(x){return x<st});
    sn.push({cur:i+1,out:out.slice(),flag:[st,i+1],ones:6,note:'A sixth 1, then a 0: <b>01111110</b>. That can only be a flag, so the frame ends here. The receiver takes back the 0 and five 1s it had pencilled in as data.'});
    return {status:'ok',snaps:sn,data:out.map(function(x){return w[x]}).join(''),end:i+1,rest:w.slice(i+2)}}
   sn.push({cur:i,out:out.slice(),err:true,ones:6,note:'Six 1s and the next bit is not the 0 a flag needs. That is neither data nor a flag, so the receiver <b>throws the frame away</b>.'});
   return {status:'abort',snaps:sn,data:out.map(function(x){return w[x]}).join(''),end:i}}
  out.push(i);ones=b==='1'?ones+1:0;
  sn.push({cur:i,out:out.slice(),ones:ones,note:ones===5?'Five 1s in a row. The <b>next</b> bit decides: a 0 means stuffed, a 1 means flag.':b==='1'?'A 1. Count of 1s in a row: <b>'+ones+'</b>.':'A 0. Count of 1s goes back to <b>0</b>.'})}
 sn.push({cur:w.length,out:out.slice(),ones:ones,err:true,note:'The bits ran out with no closing flag. The receiver never knows the frame ended.'});
 return {status:'noend',snaps:sn,data:out.map(function(x){return w[x]}).join(''),end:w.length}}
function m1_rxBytes(t){var sn=[],out=[];
 if(t[0]!=='F')return {status:'noflag',snaps:sn,data:[]};
 sn.push({cur:0,out:[],note:'The receiver sees the opening <b>FLAG</b>. A new frame starts after it.'});
 for(var i=1;i<t.length;i++){var x=t[i];
  if(x==='E'){if(i+1>=t.length){sn.push({cur:i,out:out.slice(),err:true,drop:i,note:'An ESC with nothing after it. The frame never ends properly.'});return {status:'noend',snaps:sn,data:out.map(function(k){return t[k]}),end:i}}
   sn.push({cur:i,out:out.slice(),drop:i,note:'<b>ESC</b>: drop it. The next byte is data, no matter what it looks like.'});
   out.push(i+1);i++;sn.push({cur:i,out:out.slice(),note:'This byte came right after an ESC, so it is kept as <b>data</b>'+(t[i]==='F'?', even though it is a FLAG.':t[i]==='E'?', even though it is an ESC.':'.')});continue}
  if(x==='F'){sn.push({cur:i,out:out.slice(),flag:[i,i],note:'A <b>FLAG</b> with no ESC in front of it. That is the end of the frame.'});return {status:'ok',snaps:sn,data:out.map(function(k){return t[k]}),end:i,rest:t.slice(i+1)}}
  out.push(i);sn.push({cur:i,out:out.slice(),note:'An ordinary byte: keep it as data.'})}
 sn.push({cur:t.length,out:out.slice(),err:true,note:'The bytes ran out with no closing FLAG. The receiver is still waiting for the frame to end.'});
 return {status:'noend',snaps:sn,data:out.map(function(k){return t[k]}),end:t.length}}

function m1_tokName(x){return x==='F'?'FLAG':x==='E'?'ESC':x}
function m1_cell(txt,cls){return '<span class="m1-c'+(cls?' '+cls:'')+'">'+txt+'</span>'}
/* strip for the stepper: bits, stuffed positions, highlighted runs [from,to] inclusive */
function m1_stepStrip(bits,stf,runs){var h='<div class="m1-strip">';for(var k=0;k<bits.length;k++){var c=stf.indexOf(k)>=0?'st':runs.some(function(r){return k>=r[0]&&k<=r[1]})?'run':'';h+=m1_cell(bits[k],c)}return h+'</div>'}

/* Alice to Bob */
function m1_pathSvg(show){var N=[['Alice',5],['R2',3],['R4',3],['R5',3],['R7',3],['Bob',5]],X=[50,160,270,380,490,600],s='<div class="dg"><svg viewBox="0 0 650 250" role="img" aria-label="Alice, routers R2, R4, R5, R7, Bob in a chain"><g font-size="13">';
 var L=['Application','Transport','Network','Data link','Physical'];
 for(var k=0;k<5;k++){s+='<line class="ln" x1="'+(X[k]+28)+'" y1="196" x2="'+(X[k+1]-28)+'" y2="196" style="stroke-width:2'+(show?';stroke:var(--accent)':'')+'"/>';if(show)s+='<text x="'+((X[k]+X[k+1])/2)+'" y="188" text-anchor="middle" class="lb">link '+(k+1)+'</text>'}
 N.forEach(function(n,k){var x=X[k],top=n[1]===5?40:100;
  for(var j=5-n[1];j<5;j++){var y=40+j*30,dl=j===3;
   if(n[1]===3&&j>=3){s+='<rect class="'+(dl?'hl':'bx')+'" x="'+(x-46)+'" y="'+y+'" width="44" height="28" rx="3"/><rect class="'+(dl?'hl':'bx')+'" x="'+(x+2)+'" y="'+y+'" width="44" height="28" rx="3"/>';if(dl){s+='<text x="'+(x-24)+'" y="'+(y+18)+'" text-anchor="middle" style="font-size:11px">DL in</text><text x="'+(x+24)+'" y="'+(y+18)+'" text-anchor="middle" style="font-size:11px">DL out</text>'}}
   else{s+='<rect class="'+(dl?'hl':'bx')+'" x="'+(x-46)+'" y="'+y+'" width="92" height="28" rx="3"/><text x="'+x+'" y="'+(y+18)+'" text-anchor="middle" style="font-size:11px">'+L[j]+'</text>'}}
  s+='<text x="'+x+'" y="'+(top-8)+'" text-anchor="middle" style="font-weight:700">'+n[0]+'</text>'});
 return s+'</g></svg></div>'}
function m1_path(host){host.innerHTML='<div data-d>'+m1_pathSvg(false)+'</div><div data-p style="margin-top:12px"></div>';
 predict(host.querySelector('[data-p]'),{q:'<p>How many separate links does the data cross from Alice to Bob?</p>',options:['1, it is one connection','4, one per router','5','6, one per device'],a:2,
  why:'Six nodes in a chain are joined by <b>5 links</b>, and each link has its own data-link connection. Notice each router has two data-link boxes: one per link it touches.',
  reveal:function(){host.querySelector('[data-d]').innerHTML=m1_pathSvg(true);return ''}})}

/* node-to-node vs end-to-end */
function m1_nodes(host){var R=[['Application','e'],['Transport','e'],['Network','e'],['Data link','n'],['Physical','n']],W={e:'End-to-end: it talks to the same layer on the final host. Routers in the middle just carry it.',n:'Node-to-node: it only talks to the next node on its own link.'};
 var s='<div class="dg"><svg viewBox="0 0 600 90" role="img" aria-label="Node, link, node, link, node chain"><g font-size="13">';[40,180,320,460,580].forEach(function(x,k){if(k<4)s+='<line class="ln" x1="'+x+'" y1="40" x2="'+[180,320,460,580][k]+'" y2="40" style="stroke-width:2"/><text x="'+((x+[180,320,460,580][k])/2)+'" y="30" text-anchor="middle" class="lb">Link</text>';s+='<circle cx="'+x+'" cy="40" r="8" style="fill:var(--ink)"/><text x="'+x+'" y="72" text-anchor="middle">Node</text>'});
 s+='</g></svg></div><p class="lbl" style="margin:10px 0 0">For each layer: who does it talk to?</p><div class="m1-rows" style="margin-top:8px">'+R.map(function(r,k){return '<div class="m1-row" data-k="'+k+'"><b>'+r[0]+'</b><div class="choice"><button data-v="e">End-to-end</button><button data-v="n">Node-to-node</button></div><span class="m1-fbl" data-f></span></div>'}).join('')+'</div>';
 host.innerHTML=s;
 host.querySelectorAll('.m1-row').forEach(function(row){var r=R[+row.dataset.k];row.querySelectorAll('[data-v]').forEach(function(b){b.onclick=function(){row.querySelectorAll('[data-v]').forEach(function(c){c.disabled=true;if(c.dataset.v===r[1])c.classList.add('right');else if(c===b)c.classList.add('wrong')});
  row.querySelector('[data-f]').innerHTML=(b.dataset.v===r[1]?'<span class="ok-t">Right.</span> ':'<span class="no-t">Not quite.</span> ')+W[r[1]]+(r[0]==='Physical'?' It moves bits, while the data-link layer moves frames.':'')}})})}

/* hop-by-hop svg: k = 0..4 */
function m1_hopSvg(k){var s='<div class="dg"><svg viewBox="0 0 640 230" role="img" aria-label="Source, router, destination; frame type 1 on link 1, frame type 2 on link 2"><g font-size="13">';
 s+='<line class="ln" x1="70" y1="190" x2="570" y2="190" style="stroke-width:2"/><text x="190" y="212" text-anchor="middle">Link 1 (type 1)</text><text x="450" y="212" text-anchor="middle">Link 2 (type 2)</text>';
 [[70,'Source'],[320,'Router'],[570,'Destination']].forEach(function(n){s+='<rect class="bx" x="'+(n[0]-40)+'" y="172" width="80" height="34" rx="6"/><text x="'+n[0]+'" y="194" text-anchor="middle" style="font-weight:700">'+n[1]+'</text>'});
 function frame(x,y,t,naked){var w=naked?90:170,x0=x-w/2,h='';if(!naked){h+='<rect class="hl" x="'+x0+'" y="'+y+'" width="40" height="30" rx="3"/><text x="'+(x0+20)+'" y="'+(y+20)+'" text-anchor="middle" class="lb">H'+t+'</text>'}
  h+='<rect class="bx" x="'+(naked?x0:x0+40)+'" y="'+y+'" width="90" height="30" style="fill:var(--soft)"/><text x="'+(naked?x0+45:x0+85)+'" y="'+(y+20)+'" text-anchor="middle">Datagram</text>';
  if(!naked){h+='<rect class="hl" x="'+(x0+130)+'" y="'+y+'" width="40" height="30" rx="3"/><text x="'+(x0+150)+'" y="'+(y+20)+'" text-anchor="middle" class="lb">T'+t+'</text>';h+='<text x="'+x+'" y="'+(y-8)+'" text-anchor="middle" style="fill:var(--muted)">frame type '+t+'</text>'}return h}
 if(k===0)s+=frame(110,110,1);
 if(k===1)s+=frame(190,110,1)+'<text x="190" y="160" text-anchor="middle" style="fill:var(--accent)">→ on link 1</text>';
 if(k===2)s+=frame(320,110,0,true)+'<text x="320" y="64" text-anchor="middle" style="fill:var(--muted)">H1 and T1 removed</text>';
 if(k===3)s+=frame(320,110,2);
 if(k===4)s+=frame(450,110,2)+'<text x="450" y="160" text-anchor="middle" style="fill:var(--accent)">→ on link 2</text>';
 return s+'</g></svg></div>'}

/* A1 classifier */
function m1_links(host){var R=[['Wi-Fi in this classroom','b','The air is shared by everyone in the room.'],['A PPP line from a home to its ISP','p','Two ends only: the home and the ISP.'],['A leased line joining two routers','p','Dedicated to the two routers.'],['An Ethernet hub connecting six PCs','b','Every station hears every frame.']],done=0,right=0;
 host.innerHTML='<div class="m1-rows">'+R.map(function(r,k){return '<div class="m1-row" data-k="'+k+'"><b>'+r[0]+'</b><div class="choice"><button data-v="p">Point-to-point</button><button data-v="b">Broadcast</button></div><span class="m1-fbl" data-f></span></div>'}).join('')+'</div><p class="note" data-sum></p>';
 host.querySelectorAll('.m1-row').forEach(function(row){var r=R[+row.dataset.k];row.querySelectorAll('[data-v]').forEach(function(b){b.onclick=function(){var ok=b.dataset.v===r[1];done++;if(ok)right++;
  row.querySelectorAll('[data-v]').forEach(function(c){c.disabled=true;if(c.dataset.v===r[1])c.classList.add('right');else if(c===b)c.classList.add('wrong')});
  row.querySelector('[data-f]').innerHTML=(ok?'<span class="ok-t">Right.</span> ':'<span class="no-t">It\'s '+(r[1]==='p'?'point-to-point':'broadcast')+'.</span> ')+r[2]+(r[1]==='b'?' Needs a <b>MAC</b> sublayer.':' No MAC sublayer needed.');
  if(done===R.length)host.querySelector('[data-sum]').innerHTML=right+' of 4 right. Only the <b>broadcast</b> links, Wi-Fi and the hub, need the MAC sublayer. The PPP line and the leased line have just two ends, so there is nothing to arbitrate.'}})})}

/* why small frames */
function m1_size(host){var MSG=8000,opts=[[8000,'1 frame of 8000 bytes'],[1000,'8 frames of 1000'],[100,'80 frames of 100']],fs=8000,hit=-1;
 host.innerHTML='<p style="margin:0 0 8px">An 8000-byte message. Noise flips <b>one bit</b>. How the message was cut into frames:</p><div class="ctl">'+opts.map(function(o){return '<button data-n="'+o[0]+'">'+o[1]+'</button>'}).join('')+'</div><div class="m1-blocks" data-b style="margin-top:12px"></div><div class="ctl" style="margin-top:10px"><button data-x>Hit it with noise</button></div><p class="note" data-r></p>';
 var bl=host.querySelector('[data-b]'),r=host.querySelector('[data-r]');
 function draw(){var n=MSG/fs,w=n===1?'100%':n===8?'calc(12.5% - 3px)':'calc(10% - 3px)',h='';for(var k=0;k<n;k++)h+='<i class="'+(k===hit?'hit':'')+'" style="width:'+w+'"></i>';bl.innerHTML=h;
  host.querySelectorAll('[data-n]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.n===fs);b.style.fontWeight=+b.dataset.n===fs?'700':''})}
 host.querySelectorAll('[data-n]').forEach(function(b){b.onclick=function(){fs=+b.dataset.n;hit=-1;r.innerHTML='';draw()}});
 host.querySelector('[data-x]').onclick=function(){var bit=Math.floor(Math.random()*MSG*8);hit=Math.floor(bit/8/fs);draw();
  r.innerHTML='Bit '+(bit+1).toLocaleString('en-US')+' was hit, in frame '+(hit+1)+' of '+(MSG/fs)+'. That frame is resent: <b>'+fs.toLocaleString('en-US')+' bytes</b>, '+(100*fs/MSG)+'% of the message.'+(fs===MSG?' One error and you send everything again.':' The other frames arrived fine and stay.')+' <span class="muted">Frames can\'t be tiny either: each one carries its own header, flags and trailer.</span>'};
 draw()}

/* ATM count */
function m1_atm(host){typeCheck(host,{prompt:'<p>An ATM receiver has collected a stream of <b>1,060 bytes</b>. How many cells is that?</p>',answers:['20'],placeholder:'number of cells',
 norm:function(x){return String(x).replace(/[^0-9.]/g,'')},
 why:'Each cell is 5 + 48 = <b>53 bytes</b>, and 1,060 ÷ 53 = <b>20 cells</b>. The receiver cut the stream every 53 bytes, no flags needed. Of those bytes, 20 × 48 = 960 are data.',
 hints:[{match:'^22',msg:'You divided by 48. That is only the data part. A whole cell is 5 + 48 bytes.'},{match:'^212',msg:'That divides by 5, the header only.'},{match:'^21',msg:'Close, but check the cell size: 5-byte header plus 48 bytes of data.'}]})}

/* flag in the data */
function m1_flagq(host){predict(host,{q:'<p>The data inside a character-oriented frame happens to be <b>A B FLAG C D</b>, and the sender does nothing special. What does the receiver do?</p>',
 options:['Delivers A B FLAG C D correctly','Decides the frame ended after A B','Removes the FLAG and delivers A B C D','Asks the sender to send again'],a:1,
 why:'The receiver reads byte by byte and stops at the first flag it sees. It has no way to know this flag was data. So the frame looks like it ends after <b>A B</b>, and C D plus the real closing flag look like garbage. That is the problem byte stuffing solves next.',
 reveal:function(){return '<div class="m1-strip" style="margin-top:10px">'+m1_cell('FLAG','fl w')+m1_cell('A')+m1_cell('B')+m1_cell('FLAG','bad w')+m1_cell('C','dim')+m1_cell('D','dim')+m1_cell('FLAG','fl w dim')+'</div><p class="muted" style="font-size:14px;margin-top:6px">Header and trailer left out to keep it short.</p>'}})}

/* why ESC is stuffed too */
function m1_escq(host){predict(host,{q:'<p>Suppose the sender stuffed flags but <b>not</b> ESC bytes. The data is <b>A ESC B</b>, sent bare. The receiver drops every ESC and keeps the byte after it. What does it deliver?</p>',
 options:['A ESC B','A B','A ESC ESC B','A, then the frame ends'],a:1,
 why:'The receiver sees ESC, deletes it, and keeps B "as data". B was data anyway, but the real ESC is gone: <b>A B</b>. That\'s why the ESC itself must be stuffed: A ESC ESC B unstuffs back to A ESC B.'})}

/* four cases */
function m1_cases(host){var R=[['A F B',1],['A E B',1],['A E F B',2],['A E E B',2]];
 function strip(t,st){return '<div class="m1-strip">'+t.map(function(x,k){return m1_cell(m1_tokName(x),(st&&st.indexOf(k)>=0?'st':(x==='F'||x==='E')?'sp':'')+(x.length>1||x==='F'||x==='E'?' w':''))}).join('')+'</div>'}
 host.innerHTML='<div class="m1-rows">'+R.map(function(r,k){return '<div class="m1-row" data-k="'+k+'"><span class="lbl" style="display:block">Original data</span>'+strip(r[0].split(' '))+'<div class="choice"><span class="muted" style="align-self:center;font-size:15px">Extra bytes:</span>'+[0,1,2].map(function(n){return '<button data-v="'+n+'">'+n+'</button>'}).join('')+'</div><div data-o></div></div>'}).join('')+'</div>';
 host.querySelectorAll('.m1-row').forEach(function(row){var r=R[+row.dataset.k],t=r[0].split(' ');row.querySelectorAll('[data-v]').forEach(function(b){b.onclick=function(){var ok=+b.dataset.v===r[1];
  row.querySelectorAll('[data-v]').forEach(function(c){c.disabled=true;if(+c.dataset.v===r[1])c.classList.add('right');else if(c===b)c.classList.add('wrong')});
  var s=m1_byteStuff(t);row.querySelector('[data-o]').innerHTML='<span class="lbl" style="display:block;margin-bottom:6px">After stuffing</span>'+strip(s.out,s.ins)+'<p class="m1-fbl" style="margin:6px 0 0">'+(ok?'<span class="ok-t">Right.</span> ':'<span class="no-t">It\'s '+r[1]+'.</span> ')+(r[1]===1?'One special byte, one ESC in front of it.':'Two special bytes, so two ESCs: one in front of each.')+'</p>'}})})}

/* A2 */
function m1_bnorm(x){return String(x).toUpperCase().replace(/FLAG/g,'F').replace(/ESC/g,'E').replace(/[^A-Z]/g,'')}
function m1_a2(host){typeCheck(host,{prompt:'<p>Byte-stuff this payload:</p><pre class="code">D E D D F D D E E D F D</pre>',answers:['DEEDDEFDDEEEEDEFD'],placeholder:'e.g. D E E D …  (spaces optional)',norm:m1_bnorm,
 why:'Five special bytes (E, F, E, E, F) get five extra E\'s, so 12 + 5 = <b>17 bytes</b>: <b>D <u>E</u> E D D <u>E</u> F D D <u>E</u> E <u>E</u> E D <u>E</u> F D</b> (stuffed E\'s underlined).',
 hints:[{match:function(r,n){return n==='DEDDEFDDEEDEFD'},msg:'You escaped the two F\'s, but an E in the data needs an extra E in front of it too.'},{match:function(r,n){return n==='DEEDDFDDEEEEDFD'},msg:'You escaped the E\'s but not the F\'s. The flag bytes are the main reason stuffing exists.'},{match:function(r,n){return n==='DEEDDFEDDEEEEDFED'},msg:'The extra E goes <b>in front of</b> the special byte, not after it.'},{match:function(r,n){return n==='DEDDFDDEEDFD'},msg:'That is the original payload. Add an E in front of every E and every F.'},{match:function(r,n){return n.length>0&&n.length!==17},msg:'Count first: 12 bytes, 5 of them special, so the answer has 17 bytes.'}]})}

/* centerpiece: framing machine */
function m1_machine(host){
 var mode='bit',stuff=true,bits='0001111111001111101000',toks='DEDDFDDEEDFD'.split(''),rx=null,k=0,timer=null,dl='ABCDGHJK',dn=0;
 var PB=[['Slide example','0001111111001111101000'],['Flag inside the data','0011011111101'],['Eleven 1s','01111111111100'],['Seven 1s','0111111101']],PY=[['A2 payload','DEDDFDDEEDFD'],['FLAG in the data','ABFCD'],['Ends in ESC','ABCE'],['ESC then FLAG','AEFB']];
 host.innerHTML='<div class="ctl"><span class="lbl">Framing</span><button data-m="bit">Bits</button><button data-m="byte">Bytes</button></div>'+
  '<div class="ctl" style="margin-top:8px"><span class="lbl">Sender</span><button data-s="1">Stuffing on</button><button data-s="0">Stuffing off</button></div>'+
  '<div data-in style="margin-top:10px"></div>'+
  '<div class="m1-lane"><span class="lbl">Sender\'s data</span><div data-src></div></div>'+
  '<div class="m1-lane"><span class="lbl">On the wire</span><div data-wire></div><span class="muted" data-wn style="font-size:14px"></span></div>'+
  '<div class="ctl" style="margin-top:12px"><span class="lbl">Receiver</span><button data-a="step">Step →</button><button data-a="run">Run</button><button data-a="rst" class="ghost">Reset</button></div>'+
  '<div class="m1-lane"><span class="lbl">Receiver delivers</span><div data-out></div></div><p class="note" data-n></p>';
 var $q=function(s){return host.querySelector(s)};
 function stop(){if(timer){clearInterval(timer);timer=null}}
 function wire(){if(mode==='bit'){var s=stuff?m1_bitStuff(bits):{out:bits,ins:[]};return {w:m1_FLAG+s.out+m1_FLAG,ins:s.ins.map(function(x){return x+8}),plen:s.out.length}}
  var b=stuff?m1_byteStuff(toks):{out:toks.slice(),ins:[]};return {w:['F'].concat(b.out,['F']),ins:b.ins.map(function(x){return x+1}),plen:b.out.length}}
 function input(){var h;
  if(mode==='bit')h='<div class="ctl"><input class="in" data-bits inputmode="numeric" autocomplete="off" spellcheck="false" aria-label="Payload bits" value="'+bits+'"></div><div class="chips" style="margin-top:8px">'+PB.map(function(p,j){return '<button class="chip" data-p="'+j+'">'+p[0]+'</button>'}).join('')+'<button class="chip" data-p="r">Random</button></div>';
  else h='<div class="ctl"><button data-t="d">+ data</button><button data-t="F">+ FLAG</button><button data-t="E">+ ESC</button><button data-t="bk" class="ghost">⌫</button><button data-t="clr" class="ghost">Clear</button></div><div class="chips" style="margin-top:8px">'+PY.map(function(p,j){return '<button class="chip" data-p="'+j+'">'+p[0]+'</button>'}).join('')+'</div>';
  $q('[data-in]').innerHTML=h;
  if(mode==='bit'){var inp=$q('[data-bits]');inp.oninput=function(){var v=inp.value.replace(/[^01]/g,'').slice(0,48);if(v!==inp.value)inp.value=v;bits=v;reset()}}
  host.querySelectorAll('[data-p]').forEach(function(b){b.onclick=function(){var j=b.dataset.p;
   if(mode==='bit'){bits=j==='r'?m1_genBits():PB[+j][1];$q('[data-bits]').value=bits}else toks=PY[+j][1].split('');reset()}});
  host.querySelectorAll('[data-t]').forEach(function(b){b.onclick=function(){var t=b.dataset.t;if(t==='bk')toks.pop();else if(t==='clr')toks=[];else if(toks.length<16)toks.push(t==='d'?dl[(dn++)%dl.length]:t);reset()}})}
 function reset(){stop();var W=wire();rx=mode==='bit'?m1_rxBits(W.w):m1_rxBytes(W.w);k=0;draw()}
 function draw(){var W=wire(),w=W.w,L=w.length,sn=rx.snaps[Math.min(k,rx.snaps.length-1)]||{},big=mode==='byte';
  host.querySelectorAll('[data-m]').forEach(function(b){var on=b.dataset.m===mode;b.setAttribute('aria-pressed',on);b.style.fontWeight=on?'700':''});
  host.querySelectorAll('[data-s]').forEach(function(b){var on=(b.dataset.s==='1')===stuff;b.setAttribute('aria-pressed',on);b.style.fontWeight=on?'700':''});
  var src=mode==='bit'?bits.split(''):toks;
  $q('[data-src]').innerHTML=src.length?'<div class="m1-strip">'+src.map(function(x){return m1_cell(big?m1_tokName(x):x,(big&&(x==='F'||x==='E')?'sp ':'')+(big&&x.length&&(x==='F'||x==='E')?'w':''))}).join('')+'</div>':'<span class="muted">Empty payload.</span>';
  var fl=sn.flag,fin=k>=rx.snaps.length-1,h='<div class="m1-strip">';
  function cls(i){var c=[];if(W.ins.indexOf(i)>=0)c.push('st');else if(big&&(w[i]==='F'||w[i]==='E')&&i>0&&i<L-1)c.push('sp');
   if(fl&&fl[1]!==L-1&&i>=fl[0]&&i<=fl[1])c.push('bad');
   if(fin&&rx.end!=null&&i>rx.end&&i<L)c.push('dim');if(i===sn.cur)c.push('cur');if(sn.drop===i)c.push('drop');return c.join(' ')}
  if(mode==='bit'){var openC=sn.cur!=null&&sn.cur<8?' cur':'',closeHit=fl&&fl[1]===L-1;
   h+=m1_cell(m1_FLAG,'fl'+openC);for(var i=8;i<L-8;i++)h+=m1_cell(w[i],cls(i));
   h+=m1_cell(m1_FLAG,'fl'+(closeHit?' ok':'')+(sn.cur>=L-8&&sn.cur<L?' cur':'')+(fin&&rx.end!=null&&rx.end<L-8?' dim':''))}
  else{for(var j=0;j<L;j++){var c=cls(j);if(j===0||j===L-1)c+=' fl'+(j===L-1&&fl&&fl[1]===L-1?' ok':'')+(j===L-1&&fin&&rx.end!=null&&rx.end<L-1?' dim':'');h+=m1_cell(m1_tokName(w[j]),c+' w')}}
  $q('[data-wire]').innerHTML=h+'</div>';
  var extra=W.ins.length;$q('[data-wn]').innerHTML=stuff?(extra?'Stuffed '+(big?'ESC bytes':'0 bits')+' are highlighted: <b>+'+extra+'</b>. Payload on the wire: '+W.plen+' '+(big?'bytes':'bits')+'.':'Nothing needed stuffing in this payload.'):'Stuffing is <b>off</b>: the payload goes out exactly as it is.';
  var out=(sn.out||[]).map(function(i){return w[i]});
  $q('[data-out]').innerHTML=out.length?'<div class="m1-strip">'+out.map(function(x){return m1_cell(big?m1_tokName(x):x,big&&(x==='F'||x==='E')?'w':'')}).join('')+'</div>':'<span class="muted">Nothing yet.</span>';
  var note=(k===0&&rx.snaps.length?'Press <b>Step</b> to let the receiver read the wire. ':'')+(sn.note||'');
  if(fin&&k>0){var want=src.join(''),got=rx.data&&rx.data.join?rx.data.join(''):rx.data;
   if(rx.status==='ok'&&got===want&&!(rx.rest&&rx.rest.length))note+='<br><span class="ok-t">Delivered exactly what was sent.</span>'+(stuff?'':' This payload had nothing flag-like in it, so stuffing wasn\'t needed this time. Try the "'+(big?'FLAG in the data':'Flag inside the data')+'" preset.');
   else if(rx.status==='ok')note+='<br><span class="no-t">Wrong frame.</span> The receiver delivered '+(got.length)+' '+(big?'bytes':'bits')+' instead of '+want.length+'. '+(rx.rest&&rx.rest.length?'The rest of the wire looks like garbage before the next frame. ':'')+(stuff?'':'Turn stuffing on and run it again.');
   else note+='<br><span class="no-t">Frame lost.</span> '+(stuff?'':'Turn stuffing on and run it again.')}
  $q('[data-n]').innerHTML=note;
  $q('[data-a=step]').disabled=fin;$q('[data-a=run]').disabled=fin}
 host.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){if(mode===b.dataset.m)return;mode=b.dataset.m;input();reset()}});
 host.querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){stuff=b.dataset.s==='1';reset()}});
 $q('[data-a=step]').onclick=function(){stop();if(k<rx.snaps.length-1){k++;draw()}};
 $q('[data-a=rst]').onclick=function(){stop();k=0;draw()};
 $q('[data-a=run]').onclick=function(){stop();if(!m1_MOTION){k=rx.snaps.length-1;draw();return}timer=setInterval(function(){if(!host.isConnected||k>=rx.snaps.length-1){stop();if(host.isConnected)draw();return}k++;draw()},mode==='bit'?140:380)};
 input();reset()}

/* A3 */
function m1_a3(host){typeCheck(host,{prompt:'<p>Bit-stuff this payload:</p><pre class="code">0001111111001111101000111111111110000111</pre>',answers:['00011111011001111100100011111011111010000111'],placeholder:'stuffed bits (spaces optional)',
 norm:function(x){return String(x).replace(/[^01]/g,'')},
 why:'Four bits are added, 40 → <b>44</b>: one in the run of seven 1s, one after the run of exactly five, and two in the run of eleven (after the 5th and the 10th 1). Answer: <b>00011111011001111100100011111011111010000111</b>.',
 hints:[{match:function(r,n){return n==='0001111111001111101000111111111110000111'},msg:'That\'s the original. Insert a 0 after every five 1s in a row.'},
  {match:function(r,n){return n===m1_variant(m1_A3,'once')},msg:'The run of eleven 1s needs two stuffed 0s. After you insert a 0, the count starts again from zero.'},
  {match:function(r,n){return n===m1_variant(m1_A3,'skip0')},msg:'The run of exactly five 1s is followed by a 0 already, but it still gets a stuffed 0: "whatever the next bit is".'},
  {match:function(r,n){return n===m1_variant(m1_A3,'six')},msg:'You stuffed after six 1s. Stuff after five, so six 1s in a row can never appear.'},
  {match:function(r,n){return n.length>0&&n.length!==44},msg:'Wrong length. The stuffed payload is 40 + 4 = 44 bits.'}]})}
var m1_A3='0001111111001111101000111111111110000111';
/* common wrong ways to bit-stuff, for hints */
function m1_variant(d,kind){var o='',c=0,once=false;for(var k=0;k<d.length;k++){var b=d[k];o+=b;
  if(b==='1'){c++}else{c=0;once=false}
  if(kind==='six'&&c===6){o+='0';c=0}
  if(kind==='once'&&c===5&&!once){o+='0';once=true}
  if(kind==='skip0'&&c===5){if(d[k+1]==='1'){o+='0'}c=0}}
 return o}

/* unstuff check */
function m1_unst(host){typeCheck(host,{prompt:'<p>The receiver gets this payload between two flags. Unstuff it:</p><pre class="code">01111101111101001111100</pre>',answers:['01111111111100111110'],placeholder:'original data bits',
 norm:function(x){return String(x).replace(/[^01]/g,'')},
 why:'Three 0s come right after five 1s, so three bits are removed: 23 → 20 bits. Original data: <b>01111111111100111110</b>. Notice the last one: the very last 0 is real data, and the one before it was stuffed.',
 hints:[{match:function(r,n){return n==='01111101111101001111100'},msg:'Nothing was removed. Find every place where five 1s are followed by a 0, and delete that 0.'},
  {match:function(r,n){return n==='0111111111110011111'},msg:'One 0 too many removed at the end. Only the 0 directly after five 1s is stuffed. The one after that is data.'},
  {match:function(r,n){return n.length>0&&n.length!==20},msg:'Count the places with five 1s then a 0. There are three, so the data is 23 − 3 = 20 bits.'}]})}

/* stop-and-wait stepper */
function m1_swSvg(sc,k){var s='<div class="dg"><svg viewBox="0 0 560 300" role="img" aria-label="Stop-and-wait timeline"><g font-size="13">';
 s+='<text x="100" y="20" text-anchor="middle" style="font-weight:700">Sender</text><text x="460" y="20" text-anchor="middle" style="font-weight:700">Receiver</text><line class="ln" x1="100" y1="30" x2="100" y2="290"/><line class="ln" x1="460" y1="30" x2="460" y2="290"/>';
 function arr(y1,y2,right,txt,st){var x1=right?100:460,x2=right?460:100,col=st==='bad'?'var(--bad)':right?'var(--ink)':'var(--accent)';var xe=st==='lost'?(x1+x2)/2:x2,ye=st==='lost'?(y1+y2)/2:y2;
  var h='<line x1="'+x1+'" y1="'+y1+'" x2="'+xe+'" y2="'+ye+'" style="stroke:'+col+';stroke-width:2'+(st==='lost'?';stroke-dasharray:5 4':'')+'"/>';
  if(st==='lost')h+='<text x="'+(xe+8)+'" y="'+(ye+4)+'" style="fill:var(--bad);font-weight:700">✗ lost</text>';else h+='<circle cx="'+x2+'" cy="'+y2+'" r="4" style="fill:'+col+'"/>';
  return h+'<text x="'+((x1+x2)/2)+'" y="'+((y1+y2)/2-8)+'" text-anchor="middle" style="fill:'+col+'">'+txt+'</text>'}
 function timer(y1,y2,exp){return '<line x1="80" y1="'+y1+'" x2="80" y2="'+y2+'" style="stroke:var(--amber);stroke-width:3"/><text x="72" y="'+((y1+y2)/2+4)+'" text-anchor="end" style="fill:var(--amber-ink)">'+(exp?'timeout':'timer')+'</text>'}
 var ev=[];
 if(sc==='ok')ev=[function(){return timer(40,120,false)+arr(40,90,true,'Frame 0 + CRC')},function(){return '<text x="470" y="95" style="fill:var(--good)">CRC ok</text>'+arr(100,150,false,'ACK')},function(){return '<text x="110" y="160" style="fill:var(--good)">timer stopped</text>'+arr(180,230,true,'Frame 1 + CRC')}];
 if(sc==='lost')ev=[function(){return arr(40,90,true,'Frame 0','lost')},function(){return timer(40,160,true)},function(){return arr(170,220,true,'Frame 0 (again)')},function(){return arr(230,280,false,'ACK')}];
 if(sc==='bad')ev=[function(){return arr(40,90,true,'Frame 0 (damaged)','bad')},function(){return '<text x="470" y="95" style="fill:var(--bad)">CRC fails:</text><text x="470" y="112" style="fill:var(--bad)">discard, no ACK</text>'},function(){return timer(40,160,true)},function(){return arr(170,220,true,'Frame 0 (again)')+arr(230,280,false,'ACK')}];
 for(var j=0;j<=k&&j<ev.length;j++)s+=ev[j]();
 return s+'</g></svg></div>'}
var m1_SW={ok:[['The sender sends frame 0 with its CRC and starts a <b>timer</b>. Then it stops: no new frame until this one is acknowledged.'],['The CRC checks out, so the receiver passes the data up and sends an <b>ACK</b>.'],['The ACK arrives before the timer runs out. The sender stops the timer and only now sends frame 1. One frame in flight at a time.']],
 lost:[['Frame 0 is lost on the way. The receiver never sees it, so it sends nothing back.'],['The sender has been waiting. The <b>timer runs out</b> with no ACK.'],['So the sender <b>resends</b> frame 0. It kept a copy for exactly this.'],['This time it arrives and is acknowledged. Loss handled by the timer alone.']],
 bad:[['Frame 0 arrives, but noise has flipped some bits on the way.'],['The receiver checks the <b>CRC</b>, which fails. It <b>discards</b> the frame and sends no ACK. To the sender, this looks exactly like a lost frame.'],['The sender\'s timer runs out.'],['It resends frame 0, which arrives clean and is acknowledged. The CRC turned damage into loss, and the timer fixed the loss.']]};
function m1_sw(host){var sc='ok';host.innerHTML='<div class="ctl"><span class="lbl">Scenario</span><button data-c="ok">Everything works</button><button data-c="lost">Frame lost</button><button data-c="bad">Frame damaged</button></div><div data-sp style="margin-top:10px"></div>';
 function go(){host.querySelectorAll('[data-c]').forEach(function(b){var on=b.dataset.c===sc;b.setAttribute('aria-pressed',on);b.style.fontWeight=on?'700':''});
  var sp=host.querySelector('[data-sp]');sp.classList.add('only-last');stepPlayer(sp,m1_SW[sc].map(function(x,k){return {show:function(){return m1_swSvg(sc,k)},why:x[0]}}))}
 host.querySelectorAll('[data-c]').forEach(function(b){b.onclick=function(){sc=b.dataset.c;go()}});go()}

/* ---------------- drills ---------------- */
function m1_rnd(n){return Math.floor(Math.random()*n)}
function m1_genBits(){var seg=['0','00','10','110','1110','11110','011111','11111','111111','1111111','11111111111','01111110','0111110'],d='',need=true;
 while(d.length<16||need){var s=seg[m1_rnd(seg.length)];if(d.length+s.length>28)break;d+=s;if(/11111/.test(d))need=false}
 if(!/11111/.test(d))d=(d+'0111111').slice(-28);return d}
function m1_genBytes(){var n=8+m1_rnd(5),t=[],sp=0;for(var k=0;k<n;k++){var r=Math.random(),x=r<.22?'F':r<.44?'E':'D';t.push(x);if(x!=='D')sp++}
 if(sp<2){t[1+m1_rnd(n-2)]='E';t[1+m1_rnd(n-2)]='F'}return t}
function m1_firstDiff(a,b){for(var k=0;k<Math.max(a.length,b.length);k++)if(a[k]!==b[k])return k+1;return 0}
function m1_drill(host,kind){var mode='stuff',p=null;
 host.innerHTML='<div class="ctl"><span class="lbl">You are the</span><button data-d="stuff">Sender (stuff)</button><button data-d="unstuff">Receiver (unstuff)</button></div><div data-q style="margin-top:12px"></div><div class="ctl" style="margin-top:12px"><button data-new>New problem</button></div>';
 var area=host.querySelector('[data-q]');
 function gen(){var bit=kind==='bit';
  if(bit){var d=m1_genBits(),s=m1_bitStuff(d);p=mode==='stuff'?{given:d,ans:s.out,marks:s.ins,n:s.ins.length}:{given:s.out,ans:d,marks:s.ins,n:s.ins.length}}
  else{var t=m1_genBytes(),b=m1_byteStuff(t);p=mode==='stuff'?{given:t.join(' '),ans:b.out.join(''),marks:b.ins,n:b.ins.length,src:t}:{given:b.out.join(' '),ans:t.join(''),marks:b.ins,n:b.ins.length,src:t}}
  host.querySelectorAll('[data-d]').forEach(function(b){var on=b.dataset.d===mode;b.setAttribute('aria-pressed',on);b.style.fontWeight=on?'700':''});
  area.innerHTML='<div class="body"><p>'+(mode==='stuff'?(bit?'Bit-stuff this payload:':'Byte-stuff this payload (E = escape, F = flag, D = data):'):(bit?'This payload arrived between two flags. Unstuff it:':'This stuffed payload arrived between two flags. Unstuff it:'))+'</p></div><pre class="code">'+p.given+'</pre>'+
   '<div class="ctl" style="margin-top:10px"><input class="in" data-ans autocomplete="off" spellcheck="false" placeholder="'+(bit?'bits, spaces optional':'letters, spaces optional')+'" aria-label="Your answer"><button data-chk>Check</button><button data-show class="ghost">Show working</button></div><div class="note" data-fb></div>';
  var inp=area.querySelector('[data-ans]'),fb=area.querySelector('[data-fb]');
  function norm(x){return bit?String(x).replace(/[^01]/g,''):m1_bnorm(x)}
  function working(){var st=mode==='stuff'?p.ans:p.given.replace(/ /g,''),h='<b>Working</b><div class="m1-strip" style="margin:8px 0">'+st.split('').map(function(x,k){return m1_cell(bit?x:m1_tokName(x),(p.marks.indexOf(k)>=0?'st':'')+(!bit?' w':''))}).join('')+'</div>';
   h+=(bit?'Highlighted: the <b>'+p.n+'</b> stuffed 0'+(p.n===1?'':'s')+', each right after five 1s in a row.':'Highlighted: the <b>'+p.n+'</b> stuffed E'+(p.n===1?'':'s')+', one in front of every E or F in the data.')+' '+(mode==='stuff'?'Answer':'Remove them and you get')+': <b class="mono">'+(bit?p.ans:p.ans.split('').join(' '))+'</b> ('+p.ans.length+(bit?' bits':' bytes')+').';return h}
  function check(){var v=norm(inp.value);if(!v){fb.innerHTML='<span class="muted">Type an answer first.</span>';return}
   if(v===p.ans){fb.innerHTML='<span class="ok-t">Right.</span> '+p.n+' '+(bit?'bit'+(p.n===1?'':'s'):'byte'+(p.n===1?'':'s'))+(mode==='stuff'?' added':' removed')+', '+p.ans.length+(bit?' bits':' bytes')+' in the end.';return}
   var hint='';
   if(bit&&mode==='stuff'){var d=p.given;if(v===d)hint='Nothing was stuffed. Look for runs of five 1s.';else if(v===m1_variant(d,'once'))hint='A long run needs more than one stuffed 0. The count restarts after each one.';else if(v===m1_variant(d,'skip0'))hint='A run of exactly five 1s still gets a 0, even when the next bit is already 0.';else if(v===m1_variant(d,'six'))hint='You stuffed after six 1s. Stuff after five.'}
   if(bit&&mode==='unstuff'&&v===p.given.replace(/ /g,''))hint='Nothing was removed. Delete each 0 that comes right after five 1s.';
   if(!bit&&mode==='stuff'){var t=p.src;if(v===m1_byteStuff(t,'F','#').out.join('').replace(/#/g,'E'))hint='Close. Every E in the data also needs an extra E in front of it, not just the F\'s.';else if(v===t.map(function(x){return x==='F'||x==='E'?x+'E':x}).join(''))hint='The extra E goes in front of the special byte, not after it.';else if(v===t.join(''))hint='That is the original. Put an E in front of every E and every F.'}
   if(!bit&&mode==='unstuff'){if(v===p.given.replace(/ /g,''))hint='Nothing was removed. Drop each E and keep the byte after it.';else if(v===p.given.replace(/ /g,'').replace(/E/g,''))hint='You dropped every E. After you drop an E, the next byte is data, even if it is another E.'}
   if(!hint){var fd=m1_firstDiff(v,p.ans);hint=(v.length!==p.ans.length?'Your answer has '+v.length+(bit?' bits':' bytes')+'; it should have '+p.ans.length+'. ':'')+'First difference at position '+fd+'.'}
   fb.innerHTML='<span class="no-t">Not yet.</span> '+hint}
  area.querySelector('[data-chk]').onclick=check;inp.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();check()}};
  area.querySelector('[data-show]').onclick=function(){fb.innerHTML=working()}}
 host.querySelectorAll('[data-d]').forEach(function(b){b.onclick=function(){mode=b.dataset.d;gen()}});
 host.querySelector('[data-new]').onclick=gen;gen()}

Object.assign(AFTER,{
 m1_path:function(){m1_path(document.getElementById('m1_path'))},
 m1_nodes:function(){m1_nodes(document.getElementById('m1_nodes'))},
 m1_hop:function(s){var h=document.getElementById('m1_hop');h.classList.add('only-last');stepPlayer(h,s.steps)},
 m1_links:function(){m1_links(document.getElementById('m1_links'))},
 m1_size:function(){m1_size(document.getElementById('m1_size'))},
 m1_atm:function(){m1_atm(document.getElementById('m1_atm'))},
 m1_flagq:function(){m1_flagq(document.getElementById('m1_flagq'))},
 m1_escq:function(){m1_escq(document.getElementById('m1_escq'))},
 m1_cases:function(){m1_cases(document.getElementById('m1_cases'))},
 m1_a2:function(){m1_a2(document.getElementById('m1_a2'))},
 m1_dbyte:function(){m1_drill(document.getElementById('m1_dbyte'),'byte')},
 m1_bitsteps:function(s){var h=document.getElementById('m1_bitsteps');h.classList.add('only-last');stepPlayer(h,s.steps)},
 m1_machine:function(){m1_machine(document.getElementById('m1_machine'))},
 m1_a3:function(){m1_a3(document.getElementById('m1_a3'))},
 m1_unst:function(){m1_unst(document.getElementById('m1_unst'))},
 m1_dbit:function(){m1_drill(document.getElementById('m1_dbit'),'bit')},
 m1_sw:function(){m1_sw(document.getElementById('m1_sw'))}
});

Object.assign(WN3,{
 m1_path:'Diagram of Alice, routers R2, R4, R5, R7 and Bob with a predict question: how many links from Alice to Bob? Answer 5 (each with its own data-link connection; routers show two data-link boxes, in and out).',
 m1_nodes:'Node/link chain plus a row per layer where the student picks end-to-end or node-to-node. Correct: application, transport, network are end-to-end; data link and physical are node-to-node.',
 m1_hop:'Five-step stepper: source wraps the datagram in a type 1 frame (H1, T1), it crosses link 1, the router strips H1/T1, wraps it in a type 2 frame, it crosses link 2 to the destination.',
 m1_links:'Activity A1 classifier: Wi-Fi = broadcast, PPP home-ISP line = point-to-point, leased line between routers = point-to-point, Ethernet hub with six PCs = broadcast. Only the broadcast ones need a MAC sublayer.',
 m1_size:'An 8000-byte message cut as 1 frame of 8000, 8 of 1000 or 80 of 100 bytes; a random bit is hit and the widget shows that only the frame containing it (8000, 1000 or 100 bytes) must be resent.',
 m1_atm:'Type-in: 1,060 bytes of ATM cells is how many cells? Answer 20 (53-byte cells: 5 header + 48 data).',
 m1_flagq:'Predict: data A B FLAG C D in a character-oriented frame without stuffing. Answer: the receiver thinks the frame ended after A B.',
 m1_escq:'Predict: if ESC bytes were not stuffed, data A ESC B would be delivered as A B (the receiver drops the ESC). That is why ESC is stuffed too.',
 m1_cases:'The four byte-stuffing cases: A FLAG B (+1), A ESC B (+1), A ESC FLAG B (+2), A ESC ESC B (+2). Student picks the extra byte count, then sees the stuffed row.',
 m1_a2:'Type-in A2 / P3-1: byte-stuff D E D D F D D E E D F D. Answer D E E D D E F D D E E E E D E F D, 17 bytes (5 extra E).',
 m1_dbyte:'Byte stuffing drill with random E/F/D payloads, in sender (stuff) or receiver (unstuff) mode. Use the dlcalc ops bytestuff/byteunstuff for any answer.',
 m1_bitsteps:'Stepper on the slide example: 0001111111001111101000 becomes 000111110110011111001000, two stuffed 0s (one in the run of seven 1s, one after the run of exactly five).',
 m1_machine:'Centerpiece framing machine: bits or bytes mode, stuffing on or off. The sender adds flags (01111110 or FLAG) and stuffs; Step/Run makes the receiver read the wire counting 1s (or handling ESC), dropping stuffed bits and stopping at the closing flag. With stuffing off, flag-like data ends the frame early or causes an abort. Use dlcalc ops bitstuff, bitdeframe, bytestuff, byteunstuff for exact results.',
 m1_a3:'Type-in A3 / P3-2: bit-stuff 0001111111001111101000111111111110000111. Answer 00011111011001111100100011111011111010000111, 44 bits, 4 added.',
 m1_unst:'Type-in: unstuff 01111101111101001111100. Answer 01111111111100111110 (20 bits, 3 stuffed 0s removed).',
 m1_dbit:'Bit stuffing drill with random payloads, sender or receiver mode. Use the dlcalc ops bitstuff/bitunstuff for any answer.',
 m1_sw:'Stop-and-wait stepper with three scenarios: normal (frame, ACK, next frame), frame lost (timer expires, resend), frame damaged (CRC fails, discard, no ACK, timer expires, resend).'
});

/* ---------------- exact calculators for the tutor ---------------- */
function m1_bitsArg(a,key){var v=a&&(a[key]!=null?a[key]:a.bits!=null?a.bits:a.data);if(v==null)throw new Error('give {'+key+':"0110..."}');var s=String(v).replace(/[\s_]/g,'');if(!/^[01]+$/.test(s))throw new Error(key+' must contain only 0s and 1s');return s}
function m1_tokArg(a){var v=a&&(a.data!=null?a.data:a.bytes);if(v==null)throw new Error('give {data:"D E F ..."} or {data:"A FLAG B ESC C"}');
 var F=a.flag?String(a.flag).toUpperCase():null,E=a.esc?String(a.esc).toUpperCase():null,toks,style;
 if(Array.isArray(v)){toks=v.map(function(x){return String(x).toUpperCase()});style='words'}
 else{var s=String(v).trim();if(!s)throw new Error('data is empty');
  if(!F&&!E&&/^[\sDEF,]+$/i.test(s)){toks=s.toUpperCase().replace(/[\s,]/g,'').split('');style='EFD'}else{toks=s.toUpperCase().split(/[\s,]+/).filter(Boolean);style='words'}}
 if(style==='EFD'){F='F';E='E'}else{F=F||'FLAG';E=E||'ESC'}
 if(F===E)throw new Error('flag and esc must differ');return {t:toks,F:F,E:E,style:style}}
DL.bitstuff=function(a){var d=m1_bitsArg(a,'bits'),r=m1_bitStuff(d);return {stuffed:r.out,added:r.ins.length,original_length:d.length,stuffed_length:r.out.length,stuffed_positions:r.ins.map(function(x){return x+1}),rule:'insert a 0 after every five consecutive 1s, whatever the next bit is'}};
DL.bitstuff.doc='{bits} -> {stuffed, added, stuffed_length, stuffed_positions (1-based in the stuffed string)}';
DL.bitunstuff=function(a){var s=m1_bitsArg(a,'bits'),r=m1_bitUnstuff(s);if(r.err)throw new Error('not valid stuffed data: '+r.err);return {data:r.out,removed:r.rem.length,data_length:r.out.length,removed_positions:r.rem.map(function(x){return x+1})}};
DL.bitunstuff.doc='{bits} (payload between flags) -> {data, removed, removed_positions (1-based in the input)}';
DL.bitframe=function(a){var d=m1_bitsArg(a,'bits'),r=m1_bitStuff(d);return {frame:m1_FLAG+r.out+m1_FLAG,stuffed_payload:r.out,added:r.ins.length,frame_length:r.out.length+16}};
DL.bitframe.doc='{bits} -> {frame: 01111110 + stuffed payload + 01111110, added, frame_length}';
DL.bitdeframe=function(a){var w=m1_bitsArg(a,'wire');if(w.slice(0,8)!==m1_FLAG)throw new Error('the wire must start with the flag 01111110');var r=m1_rxBits(w);
 return {status:r.status==='ok'?'frame ends at a flag':r.status==='abort'?'aborted: six 1s not followed by 0':'no closing flag',data:r.data,closing_flag_ends_at_bit:r.status==='ok'?r.end+1:null,leftover:r.rest||''}};
DL.bitdeframe.doc='{wire} raw bits starting with 01111110 -> receiver result {status, data (unstuffed), closing_flag_ends_at_bit, leftover}. Shows what happens when data was not stuffed.';
DL.bytestuff=function(a){var p=m1_tokArg(a),r=m1_byteStuff(p.t,p.F,p.E);return {stuffed:r.out.join(' '),added:r.ins.length,original_bytes:p.t.length,stuffed_bytes:r.out.length,notation:p.style==='EFD'?'E=escape, F=flag, D=data':'flag='+p.F+', esc='+p.E}};
DL.bytestuff.doc='{data:"D E D F ..." (book E/F/D notation) or "A FLAG B ESC C", optional flag, esc names} -> {stuffed, added, stuffed_bytes}';
DL.byteunstuff=function(a){var p=m1_tokArg(a),r=m1_byteUnstuff(p.t,p.F,p.E);if(r.err)throw new Error('not valid stuffed data: '+r.err);return {data:r.out.join(' '),removed:r.rem.length,data_bytes:r.out.length}};
DL.byteunstuff.doc='{data} stuffed payload in the same notation -> {data, removed}';
DL.atmcells=function(a){var b=+(a&&(a.bytes!=null?a.bytes:a.total_bytes));if(!(b>=0)||b%1)throw new Error('give {bytes: whole number}');return {cell_bytes:53,header_bytes:5,data_bytes_per_cell:48,cells:Math.floor(b/53),leftover_bytes:b%53,total_data_bytes:Math.floor(b/53)*48}};
DL.atmcells.doc='{bytes} -> {cells (53-byte ATM cells), leftover_bytes, total_data_bytes}';
DL.hopframes=function(a){var r=+(a&&a.routers);if(!(r>=0)||r%1)throw new Error('give {routers: whole number}');return {links:r+1,frames:r+1,encapsulations:r+1,decapsulations:r+1,datalink_layers_per_router:2,datalink_layers_per_host:1}};
DL.hopframes.doc='{routers} between two hosts -> {links, frames, encapsulations, decapsulations}';
DL.frameresend=function(a){var m=+(a&&a.message_bytes),f=+(a&&a.frame_bytes);if(!(m>0)||!(f>0))throw new Error('give {message_bytes, frame_bytes}');return {frames:Math.ceil(m/f),bytes_resent_for_one_bit_error:Math.min(f,m),fraction_of_message:Math.min(f,m)/m}};
DL.frameresend.doc='{message_bytes, frame_bytes} -> {frames, bytes_resent_for_one_bit_error} (one damaged frame is resent whole)';

CH3_SCOPE+='Module 1 covers data-link communication over links (Alice to Bob crosses 5 links; hosts use one data-link layer, routers two), nodes and links, node-to-node vs end-to-end, hop-by-hop encapsulation, point-to-point vs broadcast links, the DLC and MAC sublayers, why frames and why not huge frames, fixed-size (ATM 53-byte cells) vs variable-size framing, character-oriented framing with byte stuffing (ESC before every flag and ESC), bit-oriented framing with flag 01111110 and bit stuffing (0 after five 1s), unstuffing, flow and error control (ARQ) and stop-and-wait with a timer and CRC; ';

LESSON.keyPoints.push(
 'Data-link is <b>node-to-node</b>: every link gets its own frame, and every router decapsulates and encapsulates again. Only <b>broadcast</b> links need the MAC sublayer.',
 'Byte stuffing: an <mark>ESC before every flag and every ESC</mark> in the data. Bit stuffing: a <mark>0 after every five 1s</mark>, whatever the next bit is. Flags are never stuffed.',
 'Flow control keeps the sender from overwhelming the receiver; error control resends lost or damaged frames. Both are ARQ, and stop-and-wait uses a timer and a CRC.'
);

QB.push(
{id:'Q3-1',sec:1,imp:1,kind:'fill',form:'Converted: complete the sentence',src:'ours',
 orig:'Distinguish between communication at the physical layer and communication at the data-link layer.',
 prompt:'<p>Complete the comparison between the physical layer and the data-link layer.</p>',
 parts:[{label:'At the physical layer, adjacent nodes exchange ______.',sel:['bits','frames','datagrams','messages'],a:0},
        {label:'At the data-link layer, adjacent nodes exchange ______.',sel:['bits','frames','datagrams','segments'],a:1},
        {label:'Both kinds of communication are ______.',sel:['node-to-node (one link at a time)','end-to-end (source host to destination host)','process-to-process'],a:0}],
 why:'Both layers work <b>node-to-node</b>, over one link. The difference is the unit: the physical layer moves <b>bits</b> as signals, while the data-link layer moves <b>frames</b>: bits packed with flags, addresses and error-detection bits. End-to-end communication starts at the network layer.'},

{id:'Q3-2',sec:1,imp:1,kind:'tf',form:'Converted: true or false',src:'ours',
 orig:'Distinguish between a point-to-point link and a broadcast link.',
 prompt:'<p>True or false, about point-to-point and broadcast links.</p>',
 st:[{t:'A point-to-point link is dedicated to two devices and they use its whole capacity.',a:true,why:'That is exactly the slide\'s definition.'},
     {t:'On a broadcast link, every pair of devices gets the whole capacity of the medium.',a:false,why:'The link is shared, so each pair only gets part of the capacity.'},
     {t:'Wi-Fi is a point-to-point link because each laptop talks to one access point.',a:false,why:'The air is shared by everyone in range, which makes it a broadcast link.'},
     {t:'Only broadcast links need the MAC sublayer.',a:true,why:'MAC decides who uses a shared medium. A point-to-point link has nothing to share.'}],
 why:'A point-to-point link is dedicated to two devices, using the whole capacity (home phone). A broadcast link is shared between several pairs, each using part of the capacity (cellular phones sharing the air).'},

{id:'Q3-3',sec:1,imp:1,kind:'written',form:'Original: written',src:'ours',
 prompt:'<p>Explain why <b>flags</b> are needed when we use <b>variable-size</b> frames.</p>',
 model:'<p>With fixed-size frames the size itself is the delimiter: the receiver just counts (like 53-byte ATM cells). With variable-size frames the receiver has no way to know how long a frame is, so the sender has to <b>mark where each frame starts and ends</b>. A flag, a special byte or the bit pattern 01111110, at the beginning and end of the frame does that, and separates one frame from the next.</p>',
 points:['Variable-size frames have no fixed length the receiver could count','So the start and the end of each frame must be marked','A flag (special byte, or 01111110) at both ends marks the boundaries and separates frames'],
 why:'Contrast it with ATM: when every frame is the same size, no flags are needed.'},

{id:'Q3-4',sec:1,imp:1,kind:'mcq',form:'Converted: multiple choice',src:'ours',
 orig:'Explain why we cannot bit-stuff in character-oriented framing to change a flag byte appearing in the text.',
 prompt:'<p>Why can\'t we use <b>bit stuffing</b> in character-oriented framing to change a flag byte that appears in the text?</p>',
 o:['The receiver works in whole 8-bit characters; inserting single bits would break the byte boundaries, so a whole byte (ESC) must be inserted instead','Bit stuffing only works on flags that are exactly 01111110, and character flags are longer than 8 bits','Bit stuffing would remove the header and trailer','Character-oriented frames have no flags, so there is nothing to stuff'],a:0,
 why:'In character-oriented framing everything (flag, header, data, trailer) is a whole number of bytes, and the receiver reads it character by character. One stuffed bit shifts every following bit, so the receiver would no longer see the right characters. The unit you insert has to be the unit the protocol works in: a byte, the <b>ESC</b> character.',
 whyNot:{1:'A character flag is one byte, 8 bits. The problem isn\'t its length.',2:'Stuffing never touches the header or trailer. That isn\'t the issue.',3:'Character-oriented frames have a flag byte at each end. That\'s why stuffing is needed at all.'}},

{id:'Q3-24',sec:1,kind:'mcq',form:'Converted: multiple choice',src:'ours',
 orig:'Can two hosts in two different networks have the same link-layer address?',
 prompt:'<p>Can two hosts in two <b>different networks</b> have the same link-layer address?</p>',
 o:['Yes: a link-layer address only matters on its own link, because every router builds a new frame for the next link','No: the destination would also receive frames meant for the other host','No: routers forward a frame end to end using its link-layer addresses','Only if the two networks use the same frame format'],a:0,
 why:'Data-link communication is <b>node-to-node</b>. A frame lives on one link, and each router decapsulates it and builds a new frame with new addresses for the next link. So a link-layer address only has to be unique on its own link, and two hosts on different networks never see each other\'s link-layer address.',
 whyNot:{1:'Frames never leave their own link, so a host on another network can\'t receive them.',2:'That\'s the trap: frames don\'t go end to end. Each router builds a new one.',3:'Frame format has nothing to do with it. Each link\'s addresses are local to that link.'},
 note:'In practice Ethernet MAC addresses are assigned to be globally unique, so this rarely happens. The question is about whether it is allowed to, and the slides\' hop-by-hop idea answers it.'},

{id:'P3-1',sec:1,imp:1,kind:'fill',form:'Converted: step by step',src:'ours',
 orig:'Byte-stuff the following frame payload in which E is the escape byte, F is the flag byte, and D is a data byte other than an escape or a flag character. D E D D F D D E E D F D',
 prompt:'<p>Byte-stuff this payload. E is the escape byte, F is the flag byte, D is any other data byte.</p><pre class="code">D E D D F D D E E D F D</pre>',
 parts:[{label:'How many bytes in the payload are E or F?',num:5,ph:'count'},
        {label:'The stuffed payload',ans:['DEEDDEFDDEEEEDEFD'],norm:'hex',ph:'letters, spaces optional',hints:[{match:'^DEDDEF',msg:'An E in the data also needs an extra E in front of it.'},{match:'^DEEDDFE',msg:'The extra E goes in front of the special byte, not after it.'}]},
        {label:'Length of the stuffed payload, in bytes',num:17,ph:'bytes'}],
 why:'Five special bytes (E, F, E, E, F), so five extra E\'s: 12 + 5 = <b>17 bytes</b>. Stuffed: <b>D E E D D E F D D E E E E D E F D</b>.',
 note:'Same payload as Activity A2 on your slides.'},

{id:'P3-2',sec:1,imp:1,kind:'type',form:'Original: compute',src:'ours',
 prompt:'<p>Bit-stuff the following frame payload:</p><pre class="code">0001111111001111101000111111111110000111</pre>',
 answers:['00011111011001111100100011111011111010000111'],norm:'bin',placeholder:'stuffed bits, spaces optional',
 hints:[{match:'^0001111111',msg:'The first run has seven 1s. Insert a 0 after the fifth one.'},{match:'^0001111101100111110100',msg:'The run of exactly five 1s still gets a stuffed 0, even though the next bit is 0.'},{match:'^000111110110011111001000111110111111',msg:'The run of eleven 1s needs a second stuffed 0, after the tenth 1.'}],
 why:'Count 1s, stuff a 0 at five, restart. Runs: seven 1s (1 stuffed), five 1s (1 stuffed), eleven 1s (2 stuffed). <b>4 bits added</b>, 40 → 44: <b>00011111011001111100100011111011111010000111</b>.',
 note:'Same payload as Activity A3 on your slides.'}
);
