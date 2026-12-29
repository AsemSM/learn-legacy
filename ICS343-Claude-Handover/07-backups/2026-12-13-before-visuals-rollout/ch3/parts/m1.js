/* ===================== MODULE 1 · Data-link basics and framing ===================== */
S.push(
{s:1,t:'Module 1',h:'Basics and framing',
 idea:`<p>The physical layer can push bits down a wire, but bits alone are a mess: the receiver can't tell where one message stops and the next starts, which machine a message is for, or whether anything got lost. The data-link layer turns that raw stream into <b>frames</b> and moves them <mark>one link at a time</mark>, from one node to the next.</p><p>This module sets up the vocabulary for the whole chapter: nodes and links, the two kinds of link, the two sublayers (DLC and MAC), and then the main skill, <b>framing</b>: how a receiver finds the edges of a frame, and how <b>byte stuffing</b> and <b>bit stuffing</b> stop the data from faking an edge. It ends with flow and error control, which leads into Module 2 (errors) and Module 3 (HDLC and PPP, which use exactly the flags you'll learn here).</p><p>Chapter 4 builds on this directly. An Ethernet frame is a data-link frame, Ethernet is a broadcast link, and CSMA/CD lives in the MAC sublayer you meet on slide 7.</p>`,
 key:'The data-link layer packs bits into frames and delivers them node to node, one link at a time.'},

{s:1,t:'Data-link communication',h:'From Alice to Bob, link by link',
 idea:`<p>Alice at Sky Research sends data to Bob at Scientific Books. On the way it passes through several routers. The question the slide asks: how many separate <b>links</b> does it cross, and how many separate data-link conversations happen?</p><p>Here is the path from the slide, flattened into a line. Hosts have a full five-layer stack. Routers only go up to the network layer, and each router has <b>two</b> data-link boxes, one for each link it touches. Drag the data from Alice to Bob and watch the link counter and the data-link boxes that light up on the way.</p>`,
 b:`<div id="m1_path"></div>`,after:'m1_path',
 ex:`<p>Every link has its <b>own</b> logical data-link connection, so this trip is five separate data-link segments. A <b>host</b> uses one data-link layer, because it sits at the end of one link. A <b>router</b> uses <b>two</b>: one for the link the data came in on and one for the link it leaves on, and the two can be completely different technologies. A <b>switch</b> sits inside one local segment, so it doesn't create a new data-link connection.</p>`,
 key:'Alice\'s data crosses five links to reach Bob, so there are five separate data-link connections. Each host uses one data-link layer, and each router uses two, one for the link the data comes in on and one for the link it leaves on.'},

{s:1,t:'Nodes and links',h:'Node-to-node versus end-to-end',
 idea:`<p>To talk about this cleanly, give the pieces names. <b>Hosts and routers are nodes.</b> The <b>networks between them are links</b>. A LAN between two routers, or a point-to-point line, counts as one link.</p><p>Now notice who talks to whom. The application, transport and network layers are <b>end-to-end</b>: Alice's transport layer talks to Bob's transport layer, and the routers in the middle are just carriers. The data-link layer is different. It is <mark>node-to-node</mark>: each data-link layer only ever talks to the data-link layer at the other end of its own link. The physical layer is node-to-node too, but it moves bits, while the data-link layer moves frames.</p><p>Below is the slide's chain of nodes and links. Pick a layer and look at the arcs: one long arc means end-to-end, one short arc per link means node-to-node.</p>`,
 b:`<div id="m1_nodes"></div>`,after:'m1_nodes',
 key:'The application, transport and network layers work end-to-end, from the source host to the destination host. The data-link and physical layers work node-to-node, one link at a time.'},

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
 key:'The sender puts the datagram in a frame. Every router takes the frame off and puts the same datagram in a new frame for the next link, so each link can use its own frame format.'},

{s:1,t:'Check · frames per trip',src:'Written for this deck from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 3 (its "how many links" question)',q:'A datagram goes from a source host to a destination host through 3 routers. How many different frames carry it along the way?',
 o:['3','4','1','6'],a:1,
 why:'3 routers between two hosts make <b>4 links</b>, and every link gets its own frame. The source builds frame 1, and each of the 3 routers builds a new one, so 1 + 3 = <b>4 frames</b>.',
 whyNot:{0:'That counts routers. The number of links is one more than the number of routers in a chain.',2:'One frame would only be true if the frame went end to end. Frames live on one link, and each router builds a new one.',3:'That counts every encapsulation and decapsulation as a separate frame. Each frame is built once and opened once.'},
 hint:'Count the links, not the routers. Each link carries its own frame.'},

{s:1,t:'Two types of links',h:'Your own line, or a shared one',
 idea:`<p>Not every link looks the same. Some links connect exactly two devices. Others are shared by many.</p><p>A <b>point-to-point link</b> is <b>dedicated</b> to two devices, so those two get the <b>whole capacity</b> of the medium. A <b>broadcast link</b> is <b>shared</b> between several pairs of devices, so <mark>each pair gets only part of the capacity</mark>, and the stations need a rule that decides which pair sends when.</p>`,
 ex:`<p>Two friends calling each other on traditional home phones have a wire that is theirs alone: point-to-point. The same two friends on cellular phones are sharing the air with everyone else nearby: broadcast. Same conversation, different kind of link.</p>`,
 b:`<div class="grid2"><div class="box"><span class="k">Point-to-point</span>Dedicated to two devices, which use its whole capacity. Examples: a home phone line, a leased line between two routers.</div><div class="box hi"><span class="k">Broadcast</span>Shared by several pairs of devices, so each pair gets only part of the capacity. Examples: cellular, Wi-Fi, a hub-based LAN.</div></div>`,
 key:'A point-to-point link joins only two devices, and they use its whole capacity. A broadcast link is shared by several pairs, so each pair gets only part of the capacity, for example half when two pairs talk at once.'},

{s:1,t:'Two sublayers',h:'DLC and MAC',
 idea:`<p>Because there are two kinds of link, the data-link layer is split into two sublayers. The <b>data-link control (DLC)</b> sublayer does the jobs every link needs: framing, flow control and error control. You'll spend most of this module and Module 3 in DLC.</p><p>The <b>media access control (MAC)</b> sublayer does the one job that only a shared link needs: deciding <b>which station gets to use the medium</b> right now. On a point-to-point link there's nobody to compete with, so <mark>a point-to-point link needs no MAC sublayer</mark>. Modules 4 and 5 are all MAC, and CSMA/CD in Chapter 4 is a MAC protocol.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 600 220" role="img" aria-label="Data-link layer of a broadcast link has DLC above MAC; a point-to-point link has DLC only"><g font-size="14">
<rect class="bx" x="40" y="20" width="220" height="130" rx="6"/><rect class="hl" x="52" y="32" width="196" height="50" rx="6"/><text x="150" y="62" text-anchor="middle" style="font-weight:700">Data-link control</text>
<rect class="bx" x="52" y="90" width="196" height="50" rx="6" style="fill:var(--soft)"/><text x="150" y="120" text-anchor="middle">Media access control</text>
<text x="150" y="178" text-anchor="middle">a. Broadcast link</text><text x="150" y="198" text-anchor="middle" style="fill:var(--muted);font-size:13px">DLC + MAC</text>
<rect class="bx" x="340" y="20" width="220" height="130" rx="6"/><rect class="hl" x="352" y="32" width="196" height="50" rx="6"/><text x="450" y="62" text-anchor="middle" style="font-weight:700">Data-link control</text>
<rect x="352" y="90" width="196" height="50" rx="6" style="fill:none;stroke:var(--line);stroke-dasharray:5 4"/><text x="450" y="120" text-anchor="middle" style="fill:var(--muted)">(empty)</text>
<text x="450" y="178" text-anchor="middle">b. Point-to-point link</text><text x="450" y="198" text-anchor="middle" style="fill:var(--muted);font-size:13px">DLC only</text></g></svg></div>`,
 key:'DLC does framing, flow control and error control, on every link. MAC decides which station may send on a shared (broadcast) link, so a point-to-point link does not need MAC.'},

{s:1,t:'Activity A1',src:'Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 8, class activity A1, a poll',h:'Point-to-point or broadcast?',
 idea:`<p>This is the slide's poll, turned into a model. The question behind it is the useful one: <b>does this link need a MAC sublayer?</b> The answer comes down to whether more than two devices compete for the same medium.</p><p>Pick each of the four links from the slide. Then raise the number of pairs talking at once and watch two things: how the capacity bar gets split, and whether the MAC box in the data-link layer on the right switches on.</p>`,
 b:`<div id="m1_links"></div>`,after:'m1_links',
 key:'Only broadcast links (Wi-Fi, a hub LAN) need the MAC sublayer.'},

{s:1,t:'Check · sublayers',src:'Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 8, class activity A1, the leased-line link',q:'A leased line joins two routers. Which data-link sublayers does that link need?',
 o:['DLC only','MAC only','Both DLC and MAC','Neither; the physical layer handles a leased line'],a:0,
 why:'A leased line is <b>point-to-point</b>: it joins only two routers, so no other station competes for it. It still needs framing, flow control and error control, which are <b>DLC</b> jobs. It doesn\'t need <b>MAC</b>, because there is no shared medium where stations must take turns.',
 whyNot:{1:'MAC is the optional sublayer, not the essential one. Framing and error control are DLC jobs, and every link needs them.',2:'MAC is only for broadcast links. Two routers on a dedicated line never compete for the medium.',3:'The physical layer only moves bits. The data-link layer still has to build the frames and detect damaged ones.'},
 hint:'Is the line shared by more than two devices? And which sublayer builds the frames?'},

{s:1,t:'Framing',h:'Why frames?',
 idea:`<p>The physical layer gives you an endless stream of bits. The data-link layer <b>packs those bits into frames</b>, the same way a letter goes into an envelope. The envelope does two things: it <b>separates one message from the next</b>, and it carries the addresses. Each frame carries a <b>destination address</b> and a <b>source address</b>.</p><p>Why not put a whole message in one giant frame? Because errors happen per frame. If a single bit is damaged, <mark>the whole frame has to be resent</mark>, and flow and error control become inefficient. With small frames, one error only costs you one small frame. Try it below: one bit gets hit by noise, and you choose how the message was cut up.</p>`,
 b:`<div id="m1_size"></div>`,after:'m1_size',
 key:'A frame separates one message from the next and carries the destination and source addresses. With smaller frames, one damaged bit means resending only one small frame.'},

{s:1,t:'Fixed or variable size',h:'When the size is the delimiter',
 idea:`<p>The receiver has to find where each frame ends. There are two ways to make that possible.</p><p><b>Fixed-size framing</b>: every frame is exactly the same length, so no boundary marks are needed. <mark>The size itself is the delimiter.</mark> The receiver just counts. ATM is the example: every ATM cell is a 5-byte header plus 48 bytes of data, 53 bytes in total.</p><p><b>Variable-size framing</b>: frames can be any length, so the sender must <b>mark the end of one frame and the start of the next</b>. There are two ways to do that, depending on what the data looks like. If it's 8-bit characters, use <b>character-oriented</b> framing with byte stuffing. If it's an arbitrary sequence of bits, use <b>bit-oriented</b> framing with bit stuffing. The rest of this module teaches these two methods.</p><p>Below, an ATM receiver cuts the byte stream every 53 bytes. Drag the byte count and watch the cells fill. Then switch to variable-size frames and see where the same counting receiver cuts.</p>`,
 b:`<div id="m1_atm"></div>`,after:'m1_atm',
 key:'With fixed-size frames, such as 53-byte ATM cells, the receiver finds the boundaries by counting. With variable-size frames, the sender marks each boundary with a flag: a flag byte (character-oriented) or the bit pattern 01111110 (bit-oriented).'},

{s:1,t:'Character-oriented framing',h:'A flag byte at each end',
 idea:`<p>When the data is made of 8-bit characters, like ASCII text, the frame is built from whole bytes. A 1-byte special character, the <b>flag</b>, goes at the <b>start and the end</b>. Between them: a <b>header</b> (addresses and control), the data, and a <b>trailer</b> (error-detection bits). Header and trailer are multiples of 8 bits too, so everything stays in whole bytes.</p><p>The receiver's job sounds easy: read bytes until you see the flag again. Here's the catch. The data can be <b>anything</b>: text, but also a picture or a program sent as bytes. So <mark>the flag pattern may also appear inside the data</mark>. Below the slide's figure, tap a data byte to turn it into the flag byte (or back) and look at where the receiver thinks the frame ends.</p>`,
 b:`<div id="m1_flagq"></div>`,after:'m1_flagq',
 key:'In character-oriented framing, a 1-byte flag marks the start and the end of the frame, and every part of the frame is whole bytes. The problem is that the flag byte can also appear inside the data.'},

{s:1,t:'Check · fixed-size framing',src:'Written for this deck from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 11',q:'Why does an ATM link need no flags between cells?',
 o:['Every cell is exactly 53 bytes, so the receiver finds the boundaries by counting','ATM uses bit stuffing, so flags are never needed','ATM cells carry no header, so there is nothing to separate','The 5-byte header is a flag that marks the start of each cell'],a:0,
 why:'In fixed-size framing, the <b>size is the delimiter</b>. Every cell is 5 + 48 = 53 bytes, so the receiver cuts the stream every 53 bytes.',
 whyNot:{1:'Bit stuffing exists to protect flags. A fixed-size scheme has no flags to protect.',2:'An ATM cell does have a header: 5 bytes. It just doesn\'t need flags around it.',3:'The header holds control information, not a boundary pattern. The boundaries come from counting.'},
 hint:'What is special about the size of every ATM cell?'},

{s:1,t:'Byte stuffing',h:'Escape the flag, then escape the escape',
 idea:`<p>The fix is an escape character, called <b>ESC</b>. It works like the backslash in a string literal: <code>\\"</code> means "this quote is part of the text, not the end of the string".</p><p><b>Sender</b>: before every flag byte <b>and every ESC byte</b> found in the data, add one extra ESC. <b>Receiver</b>: when it sees an ESC, it <mark>removes the ESC and treats the next byte as data</mark>, whatever that byte is. A flag that is <b>not</b> after an ESC is a real boundary.</p><p>Why stuff the ESC bytes too? Because the receiver deletes every ESC it sees. If a real ESC in the data were sent bare, the receiver would delete it and wrongly treat the next byte as escaped.</p><p>The model below is the slide's figure. Change the rule the sender follows and watch the bottom row, the data that reaches the upper layer.</p>`,
 b:`<div id="m1_escq"></div>`,after:'m1_escq',
 key:'The sender adds an ESC before every flag and every ESC in the data. The receiver drops each ESC and keeps the byte after it as data.'},

{s:1,t:'Byte stuffing, four cases',h:'One extra byte per special byte',
 idea:`<p>The slide's table boils byte stuffing down to four cases, using A and B as ordinary data. The rule behind all four: <mark>one extra byte for every flag or ESC in the data</mark>. Nothing else gets stuffed, and ordinary bytes are never touched.</p><p>Below is the slide's table, with the added ESCs highlighted. Flip it to the <b>receiver's view</b> to see how the receiver pairs each ESC with the byte after it, which is why row 4 comes back right. Then build your own row at the bottom and watch the extra-byte count.</p>`,
 b:`<div id="m1_cases"></div>`,after:'m1_cases',
 key:'Byte stuffing adds one ESC for every flag and every ESC in the data. So the number of extra bytes is the number of flags plus the number of ESCs.'},

{s:1,t:'Activity A2',src:'Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 15, class activity A2 (also book P3-1)',h:'Byte-stuff a payload',
 idea:`<p>This is A2 from the slides, and it's also problem P3-1 in the book, written in the book's shorthand: <b>E</b> is the escape byte, <b>F</b> is the flag byte, <b>D</b> is any other data byte.</p><p>The rule: copy every D as it is, and in front of every E and every F write an extra E first. The model starts on the slide's payload. Tap any byte to change it (D, then E, then F) and watch the stuffed line and the byte count change with it.</p>`,
 b:`<div id="m1_a2"></div>`,after:'m1_a2',
 key:'Count the special bytes first: each E or F in the data adds exactly one E.'},

{s:1,t:'Check · byte stuffing',src:'Written for this deck from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 14',q:'A 20-byte payload contains 3 flag bytes and 2 ESC bytes. How many bytes long is the stuffed payload?',
 o:['23','25','22','30'],a:1,
 why:'One extra ESC for every flag <b>and</b> every ESC: 3 + 2 = 5 extra bytes, so 20 + 5 = <b>25</b>.',
 whyNot:{0:'That stuffs only the flags. ESC bytes in the data need an ESC in front of them too.',2:'That stuffs only the ESCs. The flags are the reason stuffing exists.',3:'Each special byte gets one ESC, not two extra bytes.'},
 hint:'Which bytes get an ESC in front of them?'},

{s:1,t:'Practice · byte stuffing',src:'Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 15, in the format of class activity A2',h:'Stuff it, then unstuff it',
 idea:`<p>Fresh problems every time, in the same E / F / D notation the book and the quiz use. In <b>Stuff</b> mode you are the sender. In <b>Unstuff</b> mode you are the receiver: every E you see is removed, and the byte right after it is kept as data, even if it is another E.</p>`,
 b:`<div id="m1_dbyte"></div>`,after:'m1_dbyte',
 key:'The receiver drops each E and keeps the byte right after it as data, even if that byte is another E or an F.'},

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
 key:'In bit-oriented framing, the flag 01111110 marks both ends of the frame. Just like the flag byte, these eight bits can also appear inside the data.'},

{s:1,t:'Bit stuffing',h:'Never let six 1s appear in a row',
 idea:`<p>Look at the flag again: 0, six 1s, 0. The data can only fake a flag if it contains <b>six 1s in a row</b>. So the sender simply makes that impossible.</p><p>The rule: after a <b>0 followed by five 1s</b>, stuff an extra <b>0</b>, <mark>whatever the next bit is</mark>. In practice that means: count consecutive 1s, and as soon as the count hits five, insert a 0 and restart the count. The frame always starts after a flag that ends in 0, so a run of 1s at the very start of the data counts too.</p><p>So flag-like data <code>01111110</code> is sent as <code>011111010</code>, and the real flags at the two ends are <b>never</b> stuffed. The receiver reverses it: after five 1s, a 0 is a stuffed bit and gets removed. Step through the slide's example.</p>`,
 b:`<div id="m1_bitsteps"></div>`,after:'m1_bitsteps',
 steps:[
  {show:function(){return m1_stepStrip('0001111111001111101000',[],[[3,9],[12,16]])},why:'The 22-bit data from the upper layer. Two runs of 1s are marked: <b>seven</b> 1s, then <b>five</b> 1s. Every other run is shorter than five, so nothing happens there.'},
  {show:function(){return m1_stepStrip('00011111011001111101000',[8],[])},why:'First run: count 1, 2, 3, 4, 5. Five 1s, so insert a <b>0</b> right there and restart the count. The last two 1s of the run come after it, and two 1s don\'t reach five.'},
  {show:function(){return m1_stepStrip('000111110110011111001000',[8,18],[])},why:'Second run: exactly five 1s. The next data bit is already a 0, but the rule says <b>whatever the next bit is</b>, so a 0 is still stuffed. Otherwise the receiver, which removes a 0 after every five 1s, would delete the real one.'},
  {show:function(){return '<p class="mono" style="margin:0 0 6px">Sent: <b>24 bits</b> (22 + 2 stuffed)</p>'+m1_stepStrip('000111110110011111001000',[8,18],[])},why:'Result: <b>000111110110011111001000</b>, two extra bits. Nowhere does it contain six 1s in a row, so the only 01111110 the receiver can find is a real flag. The receiver drops the 0 after each run of five 1s and gets the original 22 bits back.'}
 ],
 key:'After five 1s in a row in the data, the sender inserts a 0, even if the next bit is already 0. The flags at the two ends are never stuffed.'},

{s:1,t:'Centerpiece',h:'The framing machine',
 idea:`<p>Here is the whole pipeline in one place. Type a payload or pick a preset. The <b>sender</b> stuffs it and puts flags around it. Then press <b>Step</b> and watch the <b>receiver</b> read the wire one bit (or byte) at a time, counting 1s and dropping stuffed bits, until it finds the closing flag.</p><p>Then switch <b>stuffing off</b> and run the same payload again. Watch the receiver find a flag that isn't one. That moment is <mark>the whole reason stuffing exists</mark>. Try the bytes mode too, with a payload that ends in ESC.</p>`,
 b:`<div id="m1_machine"></div>`,after:'m1_machine',
 key:'Without stuffing, data that looks like a flag ends the frame early. With stuffing, the receiver gets back exactly what was sent.'},

{s:1,t:'Activity A3',src:'Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 19, class activity A3 (also book P3-2)',h:'Bit-stuff a payload',
 idea:`<p>This is A3 from the slides and problem P3-2 in the book. Under every bit of the stuffed line you can see the sender's count of 1s in a row. It climbs to five, a 0 is stuffed, and the count starts again from zero.</p><p>The model starts on the slide's payload, with its run of eleven 1s. Drag the slider to stretch or shrink that run and watch how many 0s it needs.</p>`,
 b:`<div id="m1_a3"></div>`,after:'m1_a3',
 key:'A run of n 1s gets one stuffed 0 for every complete group of five, so a run of eleven 1s gets two.'},

{s:1,t:'Unstuffing',h:'The receiver undoes it',
 idea:`<p>The receiver reads the bits between the flags and keeps the same count of 1s. When it has just seen <b>five 1s in a row</b>, it looks at the next bit. If it is a <b>0</b>, that 0 was stuffed: <mark>remove it</mark> and restart the count. If it is a <b>1</b>, that's six 1s, which only a flag can have, so this is the end of the frame.</p><p>That is also why the sender must stuff even when the next bit is already 0. The receiver doesn't know what the sender's next bit was. It removes the 0 after every five 1s, no exceptions, so the sender has to put one there every time.</p><p>Below, a stuffed payload has arrived between two flags. Drag the slider to move the receiver along it and watch its count of 1s, the bits it removes, and what it delivers. Then let noise flip one bit on the wire and run it again.</p>`,
 b:`<div id="m1_unst"></div>`,after:'m1_unst',
 key:'After five 1s in a row, the receiver looks at the next bit. A 0 was stuffed, so the receiver removes it. A 1 makes six 1s, which only a flag has, so the frame ends there.'},

{s:1,t:'Check · long runs',src:'Written for this deck from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 18',q:'A payload is a 0 followed by fifteen 1s: <code>0111111111111111</code>. How many bits does the sender stuff?',
 o:['2','3','1','4'],a:1,
 why:'The sender counts 1s, stuffs a 0 when the count reaches five, and restarts the count. The 5th, 10th and 15th 1s each complete a group of five, so <b>3</b> zeros are stuffed. The last one goes in even though no data bit follows, because the rule doesn\'t care what comes next.',
 whyNot:{0:'That forgets the third group. After the 15th 1 the count is five again, and a 0 is stuffed even though the payload ends there.',2:'Stuffing doesn\'t happen once per run. The count restarts after each stuffed 0.',3:'Fifteen 1s make three complete groups of five. There is no fourth.'},
 hint:'Each complete group of five 1s gets one 0. How many groups are in fifteen?'},

{s:1,t:'Check · the stuffing rule',src:'Written for this deck from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 18',q:'Data <code>0111110</code> is sent by a sender who thinks: "the bit after the five 1s is already 0, so I don\'t need to stuff." What does the receiver deliver?',
 o:['0111110, correct, because nothing was stuffed','011111, one bit short: it removed the real 0 as if it were stuffed','0111111, because it adds a 1 back','Nothing: it sees a flag and ends the frame'],a:1,
 why:'The receiver removes <b>the 0 after every five 1s</b>. It has no way to know the sender skipped stuffing, so it deletes the real data 0 and delivers <b>011111</b>. That\'s why the slide says stuff a 0 <b>whatever the next bit is</b>.',
 whyNot:{0:'The receiver doesn\'t know what the sender decided. It always removes a 0 after five 1s.',2:'Unstuffing only removes bits. It never adds any.',3:'A flag needs six 1s. Here there are only five, followed by a 0.'},
 hint:'What does the receiver always do right after five 1s?'},

{s:1,t:'Practice · bit stuffing',src:'Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 19, in the format of class activity A3',h:'Stuff it, then unstuff it',
 idea:`<p>New payloads every time, built to include the traps: a run of exactly five 1s, a long run that needs two stuffed bits, and a flag pattern hiding in the data. <b>Stuff</b> mode makes you the sender. <b>Unstuff</b> mode makes you the receiver. Spaces in your answer are ignored.</p>`,
 b:`<div id="m1_dbit"></div>`,after:'m1_dbit',
 key:'The sender counts 1s in a row, inserts a 0 when the count reaches five, and starts counting again from zero.'},

{s:1,t:'Flow and error control',h:'Don\'t drown the receiver, don\'t lose frames',
 idea:`<p>Once frames exist, DLC has two more jobs: flow control and error control.</p><p><b>Flow control</b>: the sending node is a <b>producer</b> that pushes frames, and the receiving node is a <b>consumer</b> that has to process them and only has a limited <b>buffer</b>. If the producer is faster, the consumer overflows and frames get dropped. Flow control is the feedback from receiver to sender that says slow down. Its job: <mark>do not overwhelm the receiver's speed or buffer</mark>.</p><p><b>Error control</b>: frames can be <b>lost</b> or <b>damaged</b> on the way. Error control detects a lost or damaged frame and gets that frame <b>sent again</b>. At the data-link layer, both are done with <b>Automatic Repeat Request (ARQ)</b>: the receiver's answers tell the sender what to repeat.</p><p class="muted">Your slide's figure labels both nodes "Producer". In the book the receiving node is the consumer.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 600 150" role="img" aria-label="Sending node producer pushes frames to receiving node consumer; flow control feedback goes back"><g font-size="14">
<rect class="bx" x="20" y="30" width="150" height="50" rx="6"/><text x="95" y="22" text-anchor="middle" style="fill:var(--muted);font-size:13px">Sending node</text><text x="95" y="60" text-anchor="middle" style="font-weight:700">Producer</text>
<rect class="bx" x="430" y="30" width="150" height="50" rx="6"/><text x="505" y="22" text-anchor="middle" style="fill:var(--muted);font-size:13px">Receiving node</text><text x="505" y="60" text-anchor="middle" style="font-weight:700">Consumer</text>
<line class="ln" x1="170" y1="55" x2="422" y2="55"/><path d="M422 49 L432 55 L422 61z" style="fill:var(--muted)"/><text x="300" y="45" text-anchor="middle">Frames are pushed</text>
<path class="ln" d="M505 80 V120 H95 V88" style="stroke:var(--accent);stroke-width:2"/><path d="M89 90 L95 80 L101 90z" style="fill:var(--accent)"/><text x="300" y="140" text-anchor="middle" class="lb">Flow control: "slow down"</text></g></svg></div>`,
 key:'Flow control stops the sender from sending frames faster than the receiver can process and store them. Error control gets lost or damaged frames sent again. At the data-link layer, both are done with ARQ (Automatic Repeat Request).'},

{s:1,t:'Stop-and-wait',h:'Send one, then wait',
 idea:`<p>Stop-and-wait is the simplest way to do flow control and error control at once. The sender sends <b>one frame</b>, then <b>stops</b> until the acknowledgment (ACK) for it arrives. Only then does it send the next. The receiver can never be overwhelmed, because it never has more than one frame to handle. That's flow control.</p><p>Error control comes from two tools. Every frame carries a <b>CRC</b> (an error-detecting code, Module 2), so the receiver can tell a damaged frame and throw it away. And the sender starts a <b>timer</b> for each frame: <mark>if no ACK comes back before the timer runs out, it resends</mark>. Whether the frame was lost or damaged, the fix is the same: the sender sends it again. Pick a scenario and step through it.</p>`,
 b:`<div id="m1_sw"></div>`,after:'m1_sw',
 key:'In stop-and-wait, the sender sends one frame and waits for its ACK before sending the next. The CRC reveals a damaged frame, the timer reveals a lost one, and in both cases the sender resends the frame.'},

{s:1,t:'Check · flow vs error control',src:'Written for this deck from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 21',q:'A fast server sends frames to a slow embedded device faster than the device can store them. Which data-link job prevents this?',
 o:['Flow control','Error control','Byte stuffing','Media access control'],a:0,
 why:'The frames aren\'t damaged or lost by the link. The receiver is just too slow or its buffer too small. Keeping the sender from <b>overwhelming the receiver</b> is <b>flow control</b>.',
 whyNot:{1:'Error control fixes frames that are lost or damaged. Here the problem is speed, even if overflowing frames end up dropped.',2:'Stuffing keeps the flag out of the data. It has nothing to do with speed.',3:'MAC decides who may use a shared medium. This is one sender and one receiver.'},
 hint:'Is the problem the link, or the receiver\'s speed and buffer?'},

{s:1,t:'Check · stop-and-wait',src:'Written for this deck from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 22',q:'In stop-and-wait, a frame arrives but its CRC check fails. What happens next?',
 o:['The receiver discards it, no ACK is sent, the sender\'s timer runs out, and it resends the frame','The receiver fixes the bad bits using the CRC and sends an ACK','The sender sends the next frame, since the first one did arrive','The receiver keeps the frame and asks the upper layer to fix it'],a:0,
 why:'A failed CRC means the frame is damaged, so the receiver throws it away and acknowledges nothing. The sender is still waiting; its <b>timer expires</b> and it <b>resends</b>. So a damaged frame is resent exactly like a lost one.',
 whyNot:{1:'A CRC <b>detects</b> errors. It can\'t say which bits are wrong. Correction is a different idea (Module 2).',2:'Stop-and-wait never moves on without an ACK. That\'s the "wait" part.',3:'The data-link layer doesn\'t hand damaged frames up. It discards them, and ARQ gets a clean copy.'},
 hint:'Can a CRC repair bits, or only notice that something is wrong?'},

{s:1,t:'Wrap-up',h:'What you can do now',
 idea:`<p>You can tell a <b>point-to-point</b> link from a <b>broadcast</b> link, and say why only the broadcast one needs the <b>MAC</b> sublayer on top of <b>DLC</b>. You can explain why the data-link layer is node-to-node and why every router builds a new frame.</p><p>Most importantly, you can frame data both ways. In <b>character-oriented</b> framing, flag bytes mark the two ends, and the sender puts an ESC in front of every flag and every ESC inside the data. In <b>bit-oriented</b> framing, 01111110 marks the two ends, and the sender puts a 0 after every five 1s inside the data. And you know the two jobs that come next: flow and error control, done with ARQ, the simplest form being stop-and-wait.</p><p>Module 2 picks up the question stop-and-wait leaves open: <mark>how does the receiver know a frame is damaged</mark>, and can it fix it?</p>`,
 key:'Byte stuffing adds one ESC byte for every flag or ESC in the data. Bit stuffing adds one 0 bit after every five 1s in a row.'}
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
 '.m1-row .choice{margin:0}.m1-fbl{font-size:15px}'+
 '.m1-look{font:600 15px/1.45 var(--f-ui);color:var(--muted);margin:10px 0 0}'+
 '.m1-c.hd{background:var(--ink);color:var(--card);font-weight:700;padding:0 8px}.m1-c.dt{background:var(--accent-soft)}.m1-c.fl2{background:var(--card);border-color:var(--line);color:var(--accent);font-weight:700;padding:0 7px}.m1-c.fl2.sp{border-color:var(--amber)}.m1-c.fl2.bad{background:var(--bad-soft);border-color:var(--bad);color:var(--bad)}.m1-c.fl2.ok{background:var(--good-soft);border-color:var(--good)}.m1-c.dt.bad{background:var(--bad-soft)}.m1-brk{word-break:break-all}'+
 '.m1-toks{display:flex;flex-wrap:wrap;gap:6px}.m1-tb{display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:0 8px;border-radius:8px;border:1px solid var(--line);background:var(--accent-soft);color:var(--ink);font:600 16px/1 var(--f-mono);cursor:pointer}.m1-tb.sp{border-color:var(--amber);background:var(--amber-soft)}'+
 '.m1-col{display:inline-flex;flex-direction:column;align-items:center;gap:2px}.m1-col small{font:600 13px/1 var(--f-ui);color:var(--muted);min-height:13px}.m1-col small.hot{color:var(--accent)}'+
 '.m1-pair{display:inline-flex;flex-direction:column;align-items:center;gap:3px;padding:3px;border:1.5px solid var(--accent);border-radius:8px}.m1-pair small{font:600 13px/1 var(--f-ui);color:var(--accent)}'+
 '.m1-crow{flex-direction:row;flex-wrap:wrap;align-items:center;gap:8px 12px}.m1-badge{font:700 15px/1 var(--f-ui);padding:6px 10px;border-radius:14px;background:var(--card);border:1px solid var(--line)}'+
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

/* ---- shared bits for the models ---- */
function m1_seg(attr,items,cur){return items.map(function(it){return '<button data-'+attr+'="'+it[0]+'" aria-pressed="'+(String(it[0])===String(cur))+'">'+it[1]+'</button>'}).join('')}
function m1_press(host,attr,cur){host.querySelectorAll('[data-'+attr+']').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-'+attr)===String(cur)))})}
function m1_fmt(n){return Number(n).toLocaleString('en-US')}

/* Alice to Bob (slide 3): drag the data along the path, count links and data-link boxes */
var m1_PN=['Alice','R2','R4','R5','R7','Bob'],m1_PX=[142,217,292,368,443,518],m1_PY=[40,72,104,136,168];
function m1_pathSvg(p,sw){var X=m1_PX,Y=m1_PY,L=['Application','Transport','Network','Data link','Physical'],s='<svg viewBox="0 0 560 250" role="img" aria-label="Alice, routers R2, R4, R5, R7 and Bob, joined by five links"><g>';
 L.forEach(function(t,j){s+='<text x="96" y="'+(Y[j]+19)+'" text-anchor="end" style="font-size:17px;fill:var(--muted)">'+t+'</text>'});
 /* links */
 for(var k=0;k<5;k++){var a=X[k]+(k===0?0:16),b=X[k+1]-(k===4?0:16),on=k<p,m=(X[k]+X[k+1])/2;
  s+='<polyline points="'+a+',196 '+a+',214 '+b+',214 '+b+',196" style="fill:none;stroke:'+(on?'var(--accent)':'var(--line)')+';stroke-width:'+(on?3:2)+'"/>';
  s+='<text x="'+m+'" y="240" text-anchor="middle" style="font-size:19px;'+(on?'font-weight:700;fill:var(--accent)':'fill:var(--muted)')+'">link '+(k+1)+'</text>';
  if(sw&&(k===0||k===2||k===4))s+='<rect x="'+(m-20)+'" y="204" width="40" height="20" rx="4" style="fill:var(--card);stroke:var(--ink)"/><text x="'+m+'" y="219" text-anchor="middle" style="font-size:13px;font-weight:700">SW</text>'}
 /* stacks */
 m1_PN.forEach(function(n,k){var x=X[k],host=k===0||k===5,j0=host?0:2;
  for(var j=j0;j<5;j++){var dl=j===3,lit=dl&&(k===0||(k===5?p>=5:p>=k));
   if(!host&&j>=3){s+='<rect class="'+(lit?'hl':'bx')+'" x="'+(x-32)+'" y="'+Y[j]+'" width="30" height="28" rx="3"/><rect class="'+(lit?'hl':'bx')+'" x="'+(x+2)+'" y="'+Y[j]+'" width="30" height="28" rx="3"/>'}
   else s+='<rect class="'+(lit?'hl':'bx')+'" x="'+(x-32)+'" y="'+Y[j]+'" width="64" height="28" rx="3"/>'}
  s+='<text x="'+x+'" y="'+(host?32:96)+'" text-anchor="middle" style="font-size:20px;font-weight:700">'+n+'</text>'});
 /* the route so far */
 var d='M'+X[0]+' '+(Y[0]+14)+' V'+(p===0?182:214);
 for(var i=1;i<=p;i++){var last=i===5;d+=' H'+(last?X[5]:X[i]-16)+' V'+(last?Y[0]+14:Y[2]+14);if(i<p)d+=' H'+(X[i]+16)+' V214'}
 var ex=p===0?[X[0],182]:p===5?[X[5],Y[0]+14]:[X[p],Y[2]+14];
 s+='<path d="'+d+'" style="fill:none;stroke:var(--accent);stroke-width:4;stroke-linejoin:round;opacity:.75"/><circle cx="'+ex[0]+'" cy="'+ex[1]+'" r="8" style="fill:var(--accent);stroke:var(--card);stroke-width:2"/>';
 return s+'</g></svg>'}
function m1_path(host){var p=0,sw=false;
 host.innerHTML='<div class="dg" data-o style="margin-top:0"></div><div class="ctl" style="margin-top:8px"><span class="lbl">Move the data</span><input type="range" min="0" max="5" step="1" value="0" data-r aria-label="Links crossed so far" style="flex:1;min-width:150px"></div><div class="ctl m1-seg" style="margin-top:8px"><span class="lbl">Switches</span>'+m1_seg('sw',[['0','Hidden'],['1','Shown']],'0')+'</div><p class="m1-look">Drag from Alice to Bob. Watch the link count and the data-link boxes that light up.</p><p class="note" data-n></p>';
 var r=host.querySelector('[data-r]');
 function draw(){m1_press(host,'sw',sw?'1':'0');host.querySelector('[data-o]').innerHTML=m1_pathSvg(p,sw);var h;
  if(p===0)h='The data is at <b>Alice</b>. Her one data-link layer is about to put it in a frame for link 1. <b>Links crossed: 0 of 5.</b>';
  else if(p<5)h='Link '+p+' crossed. <b>'+m1_PN[p]+'</b> takes the frame in on the data-link layer for link '+p+', and builds a new frame on its <b>second</b> data-link layer for link '+(p+1)+'. That is why a router lights up two boxes. <b>Links crossed: '+p+' of 5.</b>';
  else h='<b>Bob</b>\'s data-link layer takes the frame off link 5. <b>5 links, 5 separate data-link connections.</b> Alice and Bob used one data-link layer each, and every router used two.';
  if(sw)h+=' <span class="muted">The switches (SW) sit inside links 1, 3 and 5. A switch works within one local segment, so it doesn\'t start a new data-link connection: the count stays 5.</span>';
  host.querySelector('[data-n]').innerHTML=h}
 r.oninput=function(){p=+r.value;draw()};
 host.querySelectorAll('[data-sw]').forEach(function(b){b.onclick=function(){sw=b.dataset.sw==='1';draw()}});draw()}

/* nodes and links (slide 4, figure b): pick a layer, see who it talks to */
function m1_nodes(host){var L=[['app','Application'],['tr','Transport'],['net','Network'],['dl','Data link'],['ph','Physical']],cur='dl';
 host.innerHTML='<div class="ctl m1-seg"><span class="lbl">Layer</span>'+m1_seg('ly',L,cur)+'</div><div class="dg" data-o></div><p class="m1-look">Count the arcs: one arc from end to end, or one short arc per link.</p><p class="note" data-n></p>';
 function draw(){m1_press(host,'ly',cur);var X=[30,143,255,352,416,510],e=cur==='app'||cur==='tr'||cur==='net',nm=L.filter(function(x){return x[0]===cur})[0][1],s='<svg viewBox="0 0 540 220" role="img" aria-label="Six nodes joined by five links, with the conversations of the chosen layer drawn as arcs">';
  s+='<text x="0" y="22" style="font-size:19px;font-weight:700">'+(e?'1 conversation':'5 conversations')+'</text>';
  if(e){s+='<path d="M'+X[0]+' 150 C'+X[0]+' 20, '+X[5]+' 20, '+X[5]+' 150" style="fill:none;stroke:var(--accent);stroke-width:3"/><text x="270" y="70" text-anchor="middle" class="lb" style="font-size:18px">'+nm+' ↔ '+nm+'</text><text x="270" y="120" text-anchor="middle" style="font-size:16px;fill:var(--muted)">'+(cur==='net'?'routers only forward it on the way':'the routers in between just carry it')+'</text>'}
  else for(var k=0;k<5;k++){var m=(X[k]+X[k+1])/2;s+='<path d="M'+X[k]+' 152 Q'+m+' 84 '+X[k+1]+' 152" style="fill:none;stroke:var(--accent);stroke-width:3"/><text x="'+m+'" y="108" text-anchor="middle" class="lb" style="font-size:17px">'+(cur==='dl'?'frame':'bits')+'</text>'}
  for(k=0;k<5;k++){m=(X[k]+X[k+1])/2;s+='<line class="ln" x1="'+X[k]+'" y1="170" x2="'+X[k+1]+'" y2="170" style="stroke-width:2"/><text x="'+m+'" y="161" text-anchor="middle" style="font-size:18px;fill:var(--accent);font-weight:700">Link</text>'}
  X.forEach(function(x,k){var mid=k>0&&k<5;s+='<circle cx="'+x+'" cy="170" r="8" style="fill:'+(e&&mid?'var(--card)':'var(--ink)')+';stroke:var(--ink);stroke-width:2"/><text x="'+x+'" y="198" text-anchor="middle" style="font-size:18px">Node</text><text x="'+x+'" y="216" text-anchor="middle" style="font-size:15px;fill:var(--muted)">'+(mid?'router':'host')+'</text>'});
  host.querySelector('[data-o]').innerHTML=s+'</svg>';
  host.querySelector('[data-n]').innerHTML=e?'<b>'+nm+': end-to-end.</b> The '+nm.toLowerCase()+' layer on the first host talks straight to the '+nm.toLowerCase()+' layer on the last host. '+(cur==='net'?'The routers do read the datagram to choose the next link, but the datagram itself goes from source host to destination host.':'The four routers don\'t even have this layer. They just carry it.'):
   '<b>'+nm+': node-to-node.</b> Five links, five separate conversations. Each '+nm.toLowerCase()+' layer only talks to the one at the other end of its own link'+(cur==='dl'?', and what it moves is a <b>frame</b>.':'. It moves <b>bits</b>, not frames.')}
 host.querySelectorAll('[data-ly]').forEach(function(b){b.onclick=function(){cur=b.dataset.ly;draw()}});draw()}

/* A1 (slides 6 to 9): pick a link, change how many pairs talk, watch capacity and the MAC box */
var m1_LK=[{n:'Wi-Fi in this classroom',k:'b',w:'The air is shared by everyone in the room.'},{n:'PPP line from a home to its ISP',k:'p',w:'Two ends only: the home and the ISP.'},{n:'Leased line joining two routers',k:'p',w:'Dedicated to the two routers.'},{n:'Ethernet hub connecting six PCs',k:'b',w:'Every station hears every frame.'}];
function m1_linksSvg(L,n){var o=m1_LK[L],b=o.k==='b',s='<svg viewBox="0 0 520 272" role="img" aria-label="'+o.n+': devices, capacity split and the data-link sublayers it needs">',cx=165,cy=120;
 s+='<text x="0" y="22" style="font-size:18px;font-weight:700">'+o.n+'</text>';
 function dev(x,y,t,on,w){w=w||48;return '<rect x="'+(x-w/2)+'" y="'+(y-17)+'" width="'+w+'" height="34" rx="6" style="fill:'+(on?'var(--accent-soft)':'var(--card)')+';stroke:'+(on?'var(--accent)':'var(--ink)')+';stroke-width:'+(on?2.5:1.5)+'"/><text x="'+x+'" y="'+(y+6)+'" text-anchor="middle" style="font-size:18px;font-weight:700">'+t+'</text>'}
 if(b){var P=[0,1,2,3,4,5].map(function(j){var a=Math.PI*(j/3-0.5);return [cx+125*Math.cos(a),cy+60*Math.sin(a)]}),talk=function(j){return (j%3)<n};
  if(L===0)s+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="163" ry="84" style="fill:none;stroke:var(--line);stroke-dasharray:6 5"/>';
  else{P.forEach(function(q,j){s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+q[0]+'" y2="'+q[1]+'" style="stroke:'+(talk(j)?'var(--accent)':'var(--line)')+';stroke-width:'+(talk(j)?3:2)+'"/>'});s+='<rect class="hl" x="'+(cx-34)+'" y="'+(cy-17)+'" width="68" height="34" rx="6"/><text x="'+cx+'" y="'+(cy+6)+'" text-anchor="middle" style="font-size:18px;font-weight:700">Hub</text>'}
  if(L===0)for(var j=0;j<n;j++)s+='<line x1="'+P[j][0]+'" y1="'+P[j][1]+'" x2="'+P[j+3][0]+'" y2="'+P[j+3][1]+'" style="stroke:var(--accent);stroke-width:2.5;stroke-dasharray:3 4"/>';
  P.forEach(function(q,j){s+=dev(q[0],q[1],String(j+1),talk(j))})}
 else{var A=L===1?['Home','ISP']:['R1','R2'];s+='<line x1="82" y1="'+cy+'" x2="248" y2="'+cy+'" style="stroke:var(--accent);stroke-width:4"/>'+dev(50,cy,A[0],true,64)+dev(280,cy,A[1],true,64);
  s+='<text x="'+cx+'" y="'+(cy-14)+'" text-anchor="middle" style="font-size:16px;fill:var(--muted)">'+(L===1?'PPP line':'leased line')+'</text>'}
 var m=b?n:1,W=330/m;s+='<text x="0" y="226" style="font-size:15px;fill:var(--muted)">Capacity of the medium'+(L===0?' (the shared air)':'')+'</text>';
 for(var q=0;q<m;q++)s+='<rect x="'+(q*W)+'" y="234" width="'+(W-3)+'" height="32" rx="4" style="fill:'+(q%2?'var(--soft)':'var(--accent-soft)')+';stroke:var(--accent)"/><text x="'+(q*W+W/2)+'" y="256" text-anchor="middle" style="font-size:16px;font-weight:700">'+(b?(m>2?'':'pair ')+(q+1)+': ':'one pair: ')+Math.round(100/m)+'%</text>';
 s+='<text x="435" y="50" text-anchor="middle" style="font-size:15px;fill:var(--muted)">Data-link layer</text><rect class="hl" x="360" y="60" width="150" height="56" rx="6"/><text x="435" y="94" text-anchor="middle" style="font-size:18px;font-weight:700">DLC</text>';
 s+=b?'<rect class="bx" x="360" y="124" width="150" height="56" rx="6" style="fill:var(--soft);stroke-width:2"/><text x="435" y="158" text-anchor="middle" style="font-size:18px;font-weight:700">MAC</text>':'<rect x="360" y="124" width="150" height="56" rx="6" style="fill:none;stroke:var(--line);stroke-dasharray:5 4"/><text x="435" y="158" text-anchor="middle" style="font-size:17px;fill:var(--muted)">(empty)</text>';
 s+='<text x="435" y="208" text-anchor="middle" style="font-size:18px;font-weight:700;fill:'+(b?'var(--accent)':'var(--muted)')+'">'+(b?'needs MAC':'no MAC')+'</text>';
 return s+'</svg>'}
function m1_links(host){var L=0,n=2;
 host.innerHTML='<div class="ctl m1-seg"><span class="lbl">Link</span>'+m1_seg('lk',[[0,'Wi-Fi'],[1,'PPP line'],[2,'Leased line'],[3,'Ethernet hub']],0)+'</div><div class="dg" data-o></div><div class="ctl" style="margin-top:6px"><span class="lbl">Pairs talking at once</span><input type="range" min="1" max="3" step="1" value="2" data-pr aria-label="Pairs talking at once" style="flex:1;min-width:130px"><b data-pv></b></div><p class="m1-look">Watch the capacity bar under the drawing and the MAC box on the right.</p><p class="note" data-n></p>';
 var r=host.querySelector('[data-pr]');
 function draw(){var o=m1_LK[L],b=o.k==='b';m1_press(host,'lk',L);r.disabled=!b;r.value=b?n:1;host.querySelector('[data-pv]').textContent=b?n:1;
  host.querySelector('[data-o]').innerHTML=m1_linksSvg(L,n);
  host.querySelector('[data-n]').innerHTML=b?'<b>Broadcast.</b> '+o.w+' '+(n===1?'Only one pair is talking right now, so it gets the whole capacity. The medium is still shared: as soon as a second pair talks, the two pairs split the capacity.':n+' pairs share one medium, so each pair gets about '+Math.round(100/n)+'% of the capacity.')+' Six devices compete for the same medium, so the <b>MAC</b> sublayer, under DLC, decides which pair sends when.':
   '<b>Point-to-point.</b> '+o.w+' One pair, the whole capacity, all the time, so the slider has nothing to change. Nobody competes for the line, so this link needs <b>DLC only, no MAC</b>.'}
 r.oninput=function(){n=+r.value;draw()};
 host.querySelectorAll('[data-lk]').forEach(function(b){b.onclick=function(){L=+b.dataset.lk;draw()}});draw()}

/* fixed vs variable size (slide 11): an ATM receiver cuts the stream every 53 bytes */
var m1_VAR=[80,34,120,53,71,45,96,60,150,38,101,66,58,120,90];
function m1_atmSvg(mode,B){var RB=265,SC=560/RB,RH=56,H=5*RH,s='<svg viewBox="0 0 560 '+H+'" role="img" aria-label="Byte stream of '+B+' bytes cut into cells">';
 function seg(a,b,st){var h='';while(a<b){var r=Math.floor(a/RB),e=Math.min(b,(r+1)*RB);h+='<rect x="'+((a-r*RB)*SC)+'" y="'+(r*RH+6)+'" width="'+((e-a)*SC)+'" height="40" style="'+st+'"/>';a=e}return h}
 function at(x){var r=Math.floor(x/RB);if(x>0&&x%RB===0)r--;return [(x-r*RB)*SC,r*RH+6]}
 if(mode==='fix'){var full=Math.floor(B/53),left=B%53;
  for(var c=0;c<full;c++){s+=seg(53*c,53*c+48+5,'fill:var(--accent-soft);stroke:var(--ink);stroke-width:1.5')+seg(53*c,53*c+5,'fill:var(--accent);stroke:none');var p=at(53*c+29);s+='<text x="'+p[0]+'" y="'+(p[1]+27)+'" text-anchor="middle" style="font-size:19px;font-weight:700">'+(c+1)+'</text>'}
  if(left)s+=seg(53*full,B,'fill:none;stroke:var(--muted);stroke-dasharray:4 3;stroke-width:1.5')}
 else{var a=0,f=0,bd=[];while(a<B&&f<m1_VAR.length){var e=Math.min(B,a+m1_VAR[f]);s+=seg(a,e,'fill:'+(f%2?'var(--amber-soft)':'var(--accent-soft)')+';stroke:none');if(e===a+m1_VAR[f])bd.push(e);a=e;f++}
  bd.forEach(function(x){if(x>=B&&x!==B)return;var q=at(x);s+='<line x1="'+q[0]+'" y1="'+q[1]+'" x2="'+q[0]+'" y2="'+(q[1]+40)+'" style="stroke:var(--ink);stroke-width:3"/>'});
  for(var x=53;x<=B;x+=53){var q=at(x),hit=bd.indexOf(x)>=0;s+='<line x1="'+q[0]+'" y1="'+(q[1]-5)+'" x2="'+q[0]+'" y2="'+(q[1]+45)+'" style="stroke:'+(hit?'var(--good)':'var(--bad)')+';stroke-width:2;'+(hit?'':'stroke-dasharray:4 3')+'"/>'}}
 return s+'</svg>'}
function m1_atmStat(B){var a=0,bd=[];m1_VAR.forEach(function(L){a+=L;if(a<=B)bd.push(a)});var cuts=Math.floor(B/53),hit=0;for(var x=53;x<=B;x+=53)if(bd.indexOf(x)>=0)hit++;return {cuts:cuts,hit:hit,frames:bd.length}}
function m1_atm(host){var mode='fix',B=1060,MAX=1166;
 host.innerHTML='<div class="ctl m1-seg"><span class="lbl">Frames</span>'+m1_seg('fm',[['fix','Fixed size (ATM)'],['var','Variable size']],mode)+'</div><div class="ctl" style="margin-top:8px"><span class="lbl">Bytes received</span><input type="range" min="0" max="'+MAX+'" step="1" value="'+B+'" data-b aria-label="Bytes received" style="flex:1;min-width:150px"><b data-bv class="mono"></b></div><div class="dg" data-o></div><p class="m1-look" data-lk></p><p class="note" data-n></p>';
 var r=host.querySelector('[data-b]');
 function draw(){m1_press(host,'fm',mode);host.querySelector('[data-bv]').textContent=m1_fmt(B);host.querySelector('[data-o]').innerHTML=m1_atmSvg(mode,B);var h;
  if(mode==='fix'){var full=Math.floor(B/53),left=B%53;host.querySelector('[data-lk]').textContent='Each block is one cell: a thin 5-byte header, then 48 bytes of data. The dashed block is a cell still arriving.';
   h='<b>'+m1_fmt(B)+' bytes ÷ 53 = '+full+' cell'+(full===1?'':'s')+'</b>, '+left+' byte'+(left===1?'':'s')+' left over. Data carried: '+full+' × 48 = <b>'+m1_fmt(full*48)+' bytes</b>. '+(left?'Cell '+(full+1)+' has '+left+' of its 53 bytes so far, so the receiver knows it needs '+(53-left)+' more. ':'')+'No flags anywhere: the receiver finds every boundary just by counting.'}
  else{var st=m1_atmStat(B);host.querySelector('[data-lk]').textContent='Shaded blocks: the sender\'s frames, with thick lines where each really ends. Dashed red: where a receiver that counts 53 bytes would cut.';
   h='The sender\'s frames have different sizes. A receiver that keeps counting cuts '+st.cuts+' time'+(st.cuts===1?'':'s')+', and <b>'+st.hit+' of those cuts</b> '+(st.hit===1?'lands':'land')+' on a real frame boundary'+(st.hit?' (green), only by luck':'')+'. Every other cut slices a frame in two. With variable-size frames counting can\'t work, so the sender has to <b>mark</b> where each frame ends.'}
  host.querySelector('[data-n]').innerHTML=h}
 r.oninput=function(){B=+r.value;draw()};
 host.querySelectorAll('[data-fm]').forEach(function(b){b.onclick=function(){mode=b.dataset.fm;draw()}});draw()}

/* flag inside the data (slide 12 figure) */
function m1_flagq(host){var fl=[false,false,true,false,false];
 host.innerHTML='<div class="m1-lane" style="margin-top:0"><span class="lbl">Data from upper layer · tap a byte</span><div class="m1-toks" data-d></div></div><div class="m1-lane"><span class="lbl">Frame on the wire</span><div data-w></div></div><div class="m1-lane"><span class="lbl">What the receiver takes as the frame</span><div data-r></div></div><p class="note" data-n></p>';
 function names(){var c=0;return fl.map(function(f){return f?'Flag':'ABCDE'[c++]})}
 function draw(){var N=names(),f=fl.indexOf(true);
  host.querySelector('[data-d]').innerHTML=N.map(function(t,k){return '<button class="m1-tb'+(fl[k]?' sp':'')+'" data-fb="'+k+'" aria-label="Data byte '+(k+1)+': '+t+'">'+t+'</button>'}).join('');
  function strip(rx){var h='<div class="m1-strip">'+m1_cell('Flag','fl2');var gone=false;h+=m1_cell('Header','hd'+(rx?'':''));
   N.forEach(function(t,k){var c=fl[k]?'fl2 sp':'dt';if(rx&&f>=0){if(k===f)c='fl2 bad';else if(k>f)c+=' dim'}h+=m1_cell(t,c)});
   gone=rx&&f>=0;return h+m1_cell('Trailer','hd'+(gone?' dim':''))+m1_cell('Flag','fl2'+(gone?' dim':rx?' ok':''))+'</div>'}
  host.querySelector('[data-w]').innerHTML=strip(false);host.querySelector('[data-r]').innerHTML=strip(true);
  var before=N.slice(0,f).join(' '),after=N.slice(f+1).join(' ');
  host.querySelector('[data-n]').innerHTML=f<0?'<span class="ok-t">No flag byte in the data.</span> The first flag after the opening one is the real closing flag, so the receiver gets all 5 data bytes.':
   '<span class="no-t">The frame is cut short.</span> The receiver reads byte by byte and stops at the first flag it sees: data byte '+(f+1)+'. It has no way to know that flag was data. It thinks the frame is the header plus <b>'+(before||'nothing')+'</b>, so it checks the wrong bytes as the trailer, and '+(after?after+', ':'')+'the real trailer and flag are left over as garbage.'}
 host.addEventListener('click',function(e){var b=e.target.closest('[data-fb]');if(!b)return;var k=+b.dataset.fb;fl[k]=!fl[k];draw()});draw()}

/* byte stuffing (slide 13 figure): change the sender's rule, watch what reaches the upper layer */
function m1_escRx(w){var ann=[],out=[],end=-1,eat=false;
 for(var i=0;i<w.length;i++){var x=w[i];
  if(x==='E'){ann[i]='drop';if(i+1<w.length){ann[i+1]='kept';out.push(w[i+1]);i++}else{eat=true;out.push('F')}continue}
  if(x==='F'){ann[i]='end';end=i;break}
  ann[i]='';out.push(x)}
 return {ann:ann,out:out,end:end,eat:eat}}
function m1_escq(host){var rule='all',D='AFBCED'.split(''),PR=[['AFBCED','Slide\'s data'],['AEFB','ESC then Flag'],['ABCE','Ends in ESC']];
 host.innerHTML='<div class="ctl m1-seg"><span class="lbl">Sender puts an ESC before</span>'+m1_seg('ru',[['all','every flag and ESC'],['flag','flags only'],['none','nothing']],rule)+'</div><div class="chips" style="margin-top:8px">'+PR.map(function(p){return '<button class="chip" data-pd="'+p[0]+'">'+p[1]+'</button>'}).join('')+'</div>'+
  '<div class="m1-lane"><span class="lbl">Data from upper layer</span><div data-a></div></div><div class="m1-lane"><span class="lbl">Sent frame</span><div data-s></div></div><div class="m1-lane"><span class="lbl">Received frame, as the receiver reads it</span><div data-r></div></div><div class="m1-lane"><span class="lbl">Data to upper layer</span><div data-u></div></div><p class="note" data-n></p>';
 function c(x,cls){return m1_cell(m1_tokName(x).replace('FLAG','Flag'),cls+((x==='F'||x==='E')?' w':''))}
 function draw(){m1_press(host,'ru',rule);host.querySelectorAll('[data-pd]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.pd===D.join('')))});
  var st=rule==='all'?m1_byteStuff(D):{out:[],ins:[]};
  if(rule!=='all')D.forEach(function(x){if(rule==='flag'&&x==='F'){st.ins.push(st.out.length);st.out.push('E')}st.out.push(x)});
  var rx=m1_escRx(st.out);
  host.querySelector('[data-a]').innerHTML='<div class="m1-strip">'+D.map(function(x){return c(x,(x==='F'||x==='E')?'sp':'dt')}).join('')+'</div>';
  var s='<div class="m1-strip">'+m1_cell('Flag','fl2')+m1_cell('Header','hd');st.out.forEach(function(x,k){s+=c(x,st.ins.indexOf(k)>=0?'st':(x==='F'||x==='E')?'sp':'dt')});
  host.querySelector('[data-s]').innerHTML=s+m1_cell('Trailer','hd')+m1_cell('Flag','fl2')+'</div>';
  var g='<div class="m1-strip">'+m1_cell('Flag','fl2')+m1_cell('Header','hd'),stop=rx.end>=0;
  st.out.forEach(function(x,k){var a=rx.ann[k],cl=a==='drop'?'st drop':a==='end'?'bad':a==='kept'?'ok':'dt';if(stop&&k>rx.end)cl='dt dim';g+=c(x,cl)});
  g+=m1_cell('Trailer','hd'+(stop?' dim':''))+m1_cell('Flag','fl2'+(stop?' dim':' ok'));
  host.querySelector('[data-r]').innerHTML=g+'</div>'+(rx.eat?'<p class="muted" style="font-size:14px;margin:6px 0 0">The closing flag came right after an ESC, so the receiver keeps it as data.</p>':'');
  var same=!stop&&!rx.eat&&rx.out.join('')===D.join('');
  host.querySelector('[data-u]').innerHTML='<div class="m1-strip">'+(rx.out.length?rx.out.map(function(x,k){return c(x,x===D[k]?'dt':'bad')}).join(''):'<span class="muted">nothing</span>')+(rx.eat?'<span class="muted" style="font-size:14px;margin-left:6px">still waiting for the end</span>':'')+'</div>';
  var nm=function(a){return a.map(function(x){return m1_tokName(x).replace('FLAG','Flag')}).join(' ')},h;
  if(same)h='<span class="ok-t">Delivered exactly what was sent.</span> '+(st.ins.length?'The sender added <b>'+st.ins.length+'</b> ESC'+(st.ins.length===1?'':'s')+' (highlighted). The receiver drops each ESC and keeps the byte after it.':'This data has no flag or ESC in it, so nothing needed an ESC.');
  else if(stop)h='<span class="no-t">The frame ends too early.</span> The receiver met a flag with no ESC in front of it and took it as the end of the frame. '+(st.out[rx.end-1]==='E'?'The sender did put an ESC before that flag, but the bare ESC in the data just before it was read as an escape and used that ESC up. ':'')+'The upper layer gets only <b>'+(nm(rx.out)||'nothing')+'</b>, and the rest arrives as garbage.';
  else if(rx.eat)h='<span class="no-t">The frame never ends.</span> The data ends in a bare ESC, so the receiver keeps the closing flag as a data byte and keeps waiting for a flag that never comes.';
  else h='<span class="no-t">The data comes out changed.</span> The upper layer gets <b>'+nm(rx.out)+'</b> instead of <b>'+nm(D)+'</b>. The ESC in the data went out bare, so the receiver dropped it as an escape and kept the next byte as data.';
  if(rule!=='all')h+=' <span class="muted">Switch back to "every flag and ESC" and it comes out right.</span>';
  host.querySelector('[data-n]').innerHTML=h}
 host.querySelectorAll('[data-ru]').forEach(function(b){b.onclick=function(){rule=b.dataset.ru;draw()}});
 host.querySelectorAll('[data-pd]').forEach(function(b){b.onclick=function(){D=b.dataset.pd.split('');draw()}});draw()}

/* four cases (slide 14 table): sender's view or receiver's view, plus a row you build */
function m1_cases(host){var view='snd',R=[['A','F','B'],['A','E','B'],['A','E','F','B'],['A','E','E','B']],Y=['E','F','E'];
 host.innerHTML='<div class="ctl m1-seg"><span class="lbl">View</span>'+m1_seg('vw',[['snd','Sender'],['rcv','Receiver']],view)+'</div><p class="lbl" style="margin:10px 0 0">Original data → after stuffing · extra bytes</p><div class="m1-rows" data-rows style="margin-top:8px"></div><div class="ctl" style="margin-top:10px"><span class="lbl">Your row</span><button data-y="A">+ A</button><button data-y="F">+ FLAG</button><button data-y="E">+ ESC</button><button data-y="bk" class="ghost" aria-label="Remove last byte">⌫</button></div><p class="m1-look" data-lk></p><p class="note" data-n></p>';
 function c(x,cls){return m1_cell(m1_tokName(x),(cls||'')+(x!=='A'&&x!=='B'?' w':''))}
 function row(t,mine){var s=m1_byteStuff(t),h='<div class="m1-row m1-crow">'+(mine?'<span class="lbl" style="flex-basis:100%">Your row</span>':'')+'<div class="m1-strip">'+(t.length?t.map(function(x){return c(x,x==='A'||x==='B'?'dt':'sp')}).join(''):'<span class="muted">empty</span>')+'</div><span aria-hidden="true">→</span>';
  if(view==='snd')h+='<div class="m1-strip">'+s.out.map(function(x,k){return c(x,s.ins.indexOf(k)>=0?'st':x==='A'||x==='B'?'dt':'sp')}).join('')+'</div>';
  else{h+='<div class="m1-strip" style="align-items:flex-start">';for(var k=0;k<s.out.length;k++){var x=s.out[k];if(x==='E'){h+='<span class="m1-pair"><span class="m1-strip">'+c('E','st drop')+c(s.out[k+1],'sp')+'</span><small>keeps '+m1_tokName(s.out[k+1])+'</small></span>';k++}else h+=c(x,'dt')}h+='</div>'}
  return h+'<span class="m1-badge">+'+s.ins.length+'</span></div>'}
 function draw(){m1_press(host,'vw',view);host.querySelector('[data-rows]').innerHTML=R.map(function(t){return row(t,false)}).join('')+row(Y,true);
  var ny=m1_byteStuff(Y).ins.length;
  host.querySelector('[data-lk]').textContent=view==='snd'?'Highlighted: the ESCs the sender adds. Compare each count with the FLAGs and ESCs in the original.':'Each box is one ESC and the byte it protects. The receiver drops the crossed-out ESC and keeps the other byte.';
  host.querySelector('[data-n]').innerHTML=view==='snd'?'Count the FLAGs and ESCs in the original: that is the number of extra bytes. A and B are never touched. Your row has <b>'+ny+'</b> special byte'+(ny===1?'':'s')+', so it grows by <b>'+ny+'</b>.':
   'The receiver reads left to right. An ESC means: drop me and keep the next byte, whatever it is. In row 4 the first ESC protects the second ESC, and the third protects the fourth. The boxes never overlap, so <b>A ESC ESC B</b> comes back exactly. Build a row of ESCs and FLAGs below and the pairing still works.'}
 host.querySelectorAll('[data-vw]').forEach(function(b){b.onclick=function(){view=b.dataset.vw;draw()}});
 host.querySelectorAll('[data-y]').forEach(function(b){b.onclick=function(){var v=b.dataset.y;if(v==='bk')Y.pop();else if(Y.length<6)Y.push(v);draw()}});draw()}

/* A2 (slides 15 and 16): build-it payload, live stuffed line and count */
function m1_a2(host){var A2='DEDDFDDEEDFD',t=A2.split('');
 host.innerHTML='<div class="m1-lane" style="margin-top:0"><span class="lbl">Payload · tap a byte to change it</span><div class="m1-toks" data-t></div></div><div class="ctl" style="margin-top:8px"><button data-ad>+ byte</button><button data-rm>− byte</button><button data-rs class="ghost">Back to A2</button></div><div class="m1-lane"><span class="lbl">Stuffed payload</span><div data-s></div></div><p class="note" data-n></p>';
 function draw(){host.querySelector('[data-t]').innerHTML=t.map(function(x,k){return '<button class="m1-tb'+(x!=='D'?' sp':'')+'" data-tk="'+k+'" aria-label="Byte '+(k+1)+': '+x+'">'+x+'</button>'}).join('');
  var s=m1_byteStuff(t);host.querySelector('[data-s]').innerHTML='<div class="m1-strip">'+s.out.map(function(x,k){return m1_cell(x,s.ins.indexOf(k)>=0?'st':x==='D'?'dt':'sp')}).join('')+'</div>';
  var sp=t.filter(function(x){return x!=='D'});
  host.querySelector('[data-n]').innerHTML='<b>'+t.length+' bytes</b>, of which <b>'+sp.length+'</b> '+(sp.length===1?'is':'are')+' E or F'+(sp.length?' ('+sp.join(', ')+')':'')+'. Each gets one extra E in front (highlighted): '+t.length+' + '+sp.length+' = <b>'+s.out.length+' bytes</b>.'+(t.join('')===A2?' This is the slide\'s answer: <span class="mono">'+s.out.join(' ')+'</span>.':'');
  host.querySelector('[data-ad]').disabled=t.length>=16;host.querySelector('[data-rm]').disabled=t.length<=1}
 host.addEventListener('click',function(e){var b=e.target.closest('[data-tk]');if(!b)return;var k=+b.dataset.tk;t[k]={D:'E',E:'F',F:'D'}[t[k]];draw()});
 host.querySelector('[data-ad]').onclick=function(){if(t.length<16)t.push('D');draw()};
 host.querySelector('[data-rm]').onclick=function(){if(t.length>1)t.pop();draw()};
 host.querySelector('[data-rs]').onclick=function(){t=A2.split('');draw()};draw()}

/* A3 (slides 19 and 20): stretch the long run, watch the sender's count of 1s */
var m1_A3H='0001111111001111101000',m1_A3T='0000111';
function m1_a3(host){var n=11;
 host.innerHTML='<div class="ctl"><span class="lbl">Long run of 1s</span><input type="range" min="0" max="20" step="1" value="11" data-ln aria-label="Length of the long run of 1s" style="flex:1;min-width:150px"><b data-lv></b></div><div class="m1-lane"><span class="lbl" data-ol></span><div data-o></div></div><div class="m1-lane"><span class="lbl" data-sl></span><div data-s></div></div><p class="m1-look">The small numbers under the stuffed line are the sender\'s count of 1s in a row.</p><p class="note" data-n></p>';
 var r=host.querySelector('[data-ln]');
 function draw(){var d=m1_A3H+'1'.repeat(n)+m1_A3T,a=m1_A3H.length,b=a+n,st=m1_bitStuff(d).out,c=0,h='',run=function(k){return k>=a&&k<b};
  host.querySelector('[data-lv]').textContent=n;
  host.querySelector('[data-ol]').textContent='Original ('+d.length+' bits)';
  host.querySelector('[data-o]').innerHTML='<div class="m1-strip">'+d.split('').map(function(x,k){return m1_cell(x,run(k)?'run':'')}).join('')+'</div>';
  for(var k=0;k<d.length;k++){c=d[k]==='1'?c+1:0;h+='<span class="m1-col">'+m1_cell(d[k],run(k)?'run':'')+'<small class="'+(c===5?'hot':'')+'">'+(c||'')+'</small></span>';if(c===5){h+='<span class="m1-col">'+m1_cell('0','st')+'<small class="hot">0</small></span>';c=0}}
  host.querySelector('[data-sl]').textContent='Stuffed ('+st.length+' bits)';
  host.querySelector('[data-s]').innerHTML='<div class="m1-strip" style="align-items:flex-start">'+h+'</div>';
  var runs=(d.match(/1+/g)||[]).map(function(x){return x.length}),big=runs.filter(function(x){return x>=5}),small=runs.filter(function(x){return x<5});
  host.querySelector('[data-n]').innerHTML='Runs of 1s: '+runs.join(', ')+'. '+big.map(function(x,j){return (j?'a':'A')+' run of '+x+' gets <b>'+Math.floor(x/5)+'</b>'}).join(', ')+(small.length?'; runs of '+small.join(' and ')+' are shorter than five and get nothing':'')+'. Total: '+d.length+' + '+(st.length-d.length)+' = <b>'+st.length+' bits</b>.'+(n===11?' This is the slide\'s answer: <span class="mono m1-brk">'+st+'</span>.':'')+(n>=5&&n%5===0?' <span class="muted">The run ends exactly on a group of five, so a 0 is stuffed even though a 0 comes next.</span>':'')}
 r.oninput=function(){n=+r.value;draw()};draw()}

/* unstuffing: scrub the receiver along a received payload, optionally with one bit flipped by noise */
var m1_UW='01111101111101001111100';
function m1_unAct(w){var acts=[],c=0;for(var i=0;i<w.length;i++){var b=w[i];
  if(c===5){if(b==='0'){acts.push({i:i,t:'rm',c:0});c=0;continue}acts.push({i:i,t:w[i+1]==='0'?'flag':'abort',c:6});break}
  c=b==='1'?c+1:0;acts.push({i:i,t:'keep',c:c})}
 return acts}
function m1_unst(host){var noise=false,k=0;
 host.innerHTML='<div class="ctl m1-seg"><span class="lbl">Wire</span>'+m1_seg('nz',[['0','As sent'],['1','Noise flips bit 7']],'0')+'</div><div class="ctl" style="margin-top:8px"><span class="lbl">Receiver has read</span><input type="range" min="0" max="23" step="1" value="0" data-k aria-label="Bits read by the receiver" style="flex:1;min-width:150px"><b data-kv class="mono"></b></div><div class="m1-lane"><span class="lbl">Payload between the two flags</span><div data-w></div></div><div class="m1-lane"><span class="lbl">Receiver delivers</span><div data-o></div></div><p class="m1-look">The number under each bit is the receiver\'s count of 1s in a row.</p><p class="note" data-n></p>';
 var r=host.querySelector('[data-k]');
 function draw(){var w=noise?m1_UW.slice(0,6)+'1'+m1_UW.slice(7):m1_UW,acts=m1_unAct(w),M=acts.length;r.max=M;if(k>M)k=M;r.value=k;m1_press(host,'nz',noise?'1':'0');
  host.querySelector('[data-kv]').textContent=k+' of '+M;
  var done=acts.slice(0,k),h='<div class="m1-strip" style="align-items:flex-start">',stop=M>0&&(acts[M-1].t==='abort'||acts[M-1].t==='flag');
  for(var i=0;i<w.length;i++){var a=done.filter(function(x){return x.i===i})[0],cl='',lab='';
   if(a){cl=a.t==='rm'?'st drop':a.t==='keep'?'':'bad';lab=a.t==='rm'?'del':a.t==='keep'?(a.c||''):'6'}
   else cl=i===(acts[k]?acts[k].i:-1)?'cur':'dim';
   if(noise&&i===6)cl+=' sp';
   h+='<span class="m1-col">'+m1_cell(w[i],cl)+'<small class="'+(lab===5||lab==='del'||lab==='6'?'hot':'')+'">'+lab+'</small></span>'}
  host.querySelector('[data-w]').innerHTML=h+'</div>';
  var out=done.filter(function(x){return x.t==='keep'}).map(function(x){return w[x.i]});
  var tossed=k===M&&stop&&acts[M-1].t==='abort';
  host.querySelector('[data-o]').innerHTML=out.length?'<div class="m1-strip">'+out.map(function(x){return m1_cell(x,tossed?'drop':'')}).join('')+(tossed?'<span class="no-t" style="margin-left:8px">discarded</span>':'')+'</div>':'<span class="muted">Nothing yet.</span>';
  var L=done[done.length-1],n;
  if(!L)n='The receiver is at the start of the payload, count 0. Drag the slider to let it read.';
  else if(L.t==='rm')n='Five 1s, then a <b>0</b>. That 0 was stuffed, so the receiver <b>removes it</b> and restarts the count.';
  else if(L.t==='abort')n='<span class="no-t">Frame thrown away.</span> Five 1s and then a 1, followed by yet another 1. That is neither data nor a flag. Noise turned a stuffed 0 into a 1, so the receiver discards the whole frame, and error control will have to get it sent again.';
  else if(L.t==='flag')n='<span class="no-t">False flag.</span> A sixth 1 and then a 0: 01111110. The receiver takes it as the closing flag and the frame ends early.';
  else n=L.c===5?'Five 1s in a row. The <b>next</b> bit decides: a 0 is stuffed, a 1 would mean a flag.':w[L.i]==='1'?'A 1. Count of 1s in a row: <b>'+L.c+'</b>.':'A 0, kept as data. The count goes back to 0.';
  if(k===M&&!stop){var rm=acts.filter(function(x){return x.t==='rm'}).length;n+=' <span class="ok-t">Done.</span> '+w.length+' bits in, '+rm+' stuffed 0s removed, <b>'+out.length+' bits</b> delivered: <span class="mono m1-brk">'+out.join('')+'</span>.'}
  host.querySelector('[data-n]').innerHTML=n}
 r.oninput=function(){k=+r.value;draw()};
 host.querySelectorAll('[data-nz]').forEach(function(b){b.onclick=function(){noise=b.dataset.nz==='1';draw()}});draw()}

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

/* letters for the byte drill */
function m1_bnorm(x){return String(x).toUpperCase().replace(/FLAG/g,'F').replace(/ESC/g,'E').replace(/[^A-Z]/g,'')}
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

var m1_A3='0001111111001111101000111111111110000111';
/* common wrong ways to bit-stuff, for hints */
function m1_variant(d,kind){var o='',c=0,once=false;for(var k=0;k<d.length;k++){var b=d[k];o+=b;
  if(b==='1'){c++}else{c=0;once=false}
  if(kind==='six'&&c===6){o+='0';c=0}
  if(kind==='once'&&c===5&&!once){o+='0';once=true}
  if(kind==='skip0'&&c===5){if(d[k+1]==='1'){o+='0'}c=0}}
 return o}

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
 m1_path:'Slide 3 path as a model: a slider moves the data from Alice over link 1 to 5 (R2, R4, R5, R7, Bob); the link counter climbs to 5 and each router lights two data-link boxes (in and out); a Switches toggle adds SW on links 1, 3 and 5 and the count stays 5. Answer: 5 links, 5 data-link connections, hosts one data-link layer, routers two.',
 m1_nodes:'Slide 4 figure b (6 nodes, 5 links) with a layer picker: application, transport and network draw one end-to-end arc (1 conversation); data link (frames) and physical (bits) draw one arc per link (5 conversations).',
 m1_hop:'Five-step stepper: source wraps the datagram in a type 1 frame (H1, T1), it crosses link 1, the router strips H1/T1, wraps it in a type 2 frame, it crosses link 2 to the destination.',
 m1_links:'A1 model: pick Wi-Fi, PPP line, leased line or Ethernet hub; a slider sets pairs talking at once (1 to 3, broadcast only) and the capacity bar splits 100, 50 or 33 percent per pair; the DLC/MAC stack shows MAC only for the broadcast links (Wi-Fi, hub). PPP and leased line are point-to-point: one pair, 100 percent, DLC only.',
 m1_size:'An 8000-byte message cut as 1 frame of 8000, 8 of 1000 or 80 of 100 bytes; a random bit is hit and the widget shows that only the frame containing it (8000, 1000 or 100 bytes) must be resent.',
 m1_atm:'ATM receiver model: slider for bytes received (default 1,060 = 20 cells of 53 bytes, 960 data bytes; 0 to 1,166); each cell drawn as 5-byte header + 48 data, a partial cell dashed. Variable-size mode shows frames of 80, 34, 120, 53, ... bytes with the receiver still cutting every 53 bytes: none of the cuts land on a real boundary, so variable frames need flags.',
 m1_flagq:'Slide 12 frame (Flag, Header, 5 data bytes, Trailer, Flag); tapping a data byte toggles it to the flag byte. Default data A B Flag C D: the receiver stops at the first flag, takes Header A B as the frame and C D, trailer and flag are garbage. With no flag in the data it gets all 5 bytes.',
 m1_escq:'Slide 13 figure as a model with the sender\'s rule: ESC before every flag and ESC (correct, +2 bytes for data A Flag B C ESC D, delivered exactly), flags only (the bare ESC is eaten: upper layer gets A Flag B C D), or nothing (frame ends after A). Presets: ESC then Flag (flags-only rule ends the frame early) and Ends in ESC (flags-only rule: closing flag eaten, frame never ends).',
 m1_cases:'Slide 14 table (A FLAG B +1, A ESC B +1, A ESC FLAG B +2, A ESC ESC B +2) with a Sender/Receiver view toggle; receiver view boxes each ESC with the byte it protects (drop the ESC, keep the next byte). A Your row builder (+A, +FLAG, +ESC) shows extra bytes = number of FLAGs and ESCs.',
 m1_a2:'A2 build-it: payload buttons (tap cycles D, E, F), default D E D D F D D E E D F D; live stuffed line and count: 12 bytes, 5 special, 17 bytes D E E D D E F D D E E E E D E F D.',
 m1_dbyte:'Practice slide: byte stuffing drill with random E/F/D payloads, in sender (stuff) or receiver (unstuff) mode. Use the dlcalc ops bytestuff/byteunstuff for any answer.',
 m1_bitsteps:'Stepper on the slide example: 0001111111001111101000 becomes 000111110110011111001000, two stuffed 0s (one in the run of seven 1s, one after the run of exactly five).',
 m1_machine:'Centerpiece framing machine: bits or bytes mode, stuffing on or off. The sender adds flags (01111110 or FLAG) and stuffs; Step/Run makes the receiver read the wire counting 1s (or handling ESC), dropping stuffed bits and stopping at the closing flag. With stuffing off, flag-like data ends the frame early or causes an abort. Use dlcalc ops bitstuff, bitdeframe, bytestuff, byteunstuff for exact results.',
 m1_a3:'A3 model: payload 0001111111001111101000 + a run of n 1s + 0000111, slider n 0 to 20 (default 11 = the slide\'s 40 bits); the stuffed line shows the sender\'s count of 1s under each bit and a stuffed 0 after every five. n=11: 44 bits, 4 stuffed (runs 7, 5, 11 give 1, 1, 2). A run of n gets floor(n/5).',
 m1_unst:'Receiver scrubber on 01111101111101001111100: slider moves the read position, count of 1s shown under each bit, stuffed 0s crossed out; result 01111111111100111110 (20 bits, 3 removed). Noise toggle flips bit 7 (the first stuffed 0) to 1: after five 1s comes a 1 then another 1, so the receiver aborts the frame.',
 m1_dbit:'Practice slide: bit stuffing drill with random payloads, sender or receiver mode. Use the dlcalc ops bitstuff/bitunstuff for any answer.',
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
 'Byte stuffing puts an <mark>ESC before every flag and every ESC</mark> in the data. Bit stuffing puts a <mark>0 after every five 1s</mark>, whatever the next bit is. The flags at the two ends are never stuffed.',
 'Flow control keeps the sender from overwhelming the receiver; error control resends lost or damaged frames. Both are ARQ, and stop-and-wait uses a timer and a CRC.'
);

QB.push(
{id:'Q3-1',src:'Book (Forouzan 6e), Ch. 3, Q3-1',sec:1,kind:'fill',form:'Converted: complete the sentence',ansFrom:'ours',
 orig:'Distinguish between communication at the physical layer and communication at the data-link layer.',
 prompt:'<p>Complete the comparison between the physical layer and the data-link layer.</p>',
 parts:[{label:'At the physical layer, adjacent nodes exchange ______.',sel:['bits','frames','datagrams','messages'],a:0},
        {label:'At the data-link layer, adjacent nodes exchange ______.',sel:['bits','frames','datagrams','segments'],a:1},
        {label:'Both kinds of communication are ______.',sel:['node-to-node (one link at a time)','end-to-end (source host to destination host)','process-to-process'],a:0}],
 why:'Both layers work <b>node-to-node</b>, over one link. The difference is the unit: the physical layer moves <b>bits</b> as signals, while the data-link layer moves <b>frames</b>: bits packed with flags, addresses and error-detection bits. End-to-end communication starts at the network layer.'},

{id:'Q3-2',src:'Book (Forouzan 6e), Ch. 3, Q3-2; see Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 8, class activity A1',imp:1,keyWhy:'M1 slide 8 class poll A1',sec:1,kind:'tf',form:'Converted: true or false',ansFrom:'ours',
 orig:'Distinguish between a point-to-point link and a broadcast link.',
 prompt:'<p>True or false, about point-to-point and broadcast links.</p>',
 st:[{t:'A point-to-point link is dedicated to two devices and they use its whole capacity.',a:true,why:'That is exactly the slide\'s definition.'},
     {t:'On a broadcast link, every pair of devices gets the whole capacity of the medium.',a:false,why:'The link is shared, so each pair only gets part of the capacity.'},
     {t:'Wi-Fi is a point-to-point link because each laptop talks to one access point.',a:false,why:'The air is shared by everyone in range, which makes it a broadcast link.'},
     {t:'Only broadcast links need the MAC sublayer.',a:true,why:'MAC decides who uses a shared medium. A point-to-point link has nothing to share.'}],
 why:'A point-to-point link is dedicated to two devices, using the whole capacity (home phone). A broadcast link is shared between several pairs, each using part of the capacity (cellular phones sharing the air).'},

{id:'Q3-3',src:'Book (Forouzan 6e), Ch. 3, Q3-3',sec:1,kind:'written',form:'Original: written',ansFrom:'ours',
 prompt:'<p>Explain why <b>flags</b> are needed when we use <b>variable-size</b> frames.</p>',
 model:'<p>With fixed-size frames the size itself is the delimiter: the receiver just counts (like 53-byte ATM cells). With variable-size frames the receiver has no way to know how long a frame is, so the sender has to <b>mark where each frame starts and ends</b>. A flag, a special byte or the bit pattern 01111110, at the beginning and end of the frame does that, and separates one frame from the next.</p>',
 points:['Variable-size frames have no fixed length the receiver could count','So the start and the end of each frame must be marked','A flag (special byte, or 01111110) at both ends marks the boundaries and separates frames'],
 why:'Contrast it with ATM: when every frame is the same size, no flags are needed.'},

{id:'Q3-4',src:'Book (Forouzan 6e), Ch. 3, Q3-4',sec:1,kind:'mcq',form:'Converted: multiple choice',ansFrom:'ours',
 orig:'Explain why we cannot bit-stuff in character-oriented framing to change a flag byte appearing in the text.',
 prompt:'<p>Why can\'t we use <b>bit stuffing</b> in character-oriented framing to change a flag byte that appears in the text?</p>',
 o:['The receiver works in whole 8-bit characters; inserting single bits would break the byte boundaries, so a whole byte (ESC) must be inserted instead','Bit stuffing only works on flags that are exactly 01111110, and character flags are longer than 8 bits','Bit stuffing would remove the header and trailer','Character-oriented frames have no flags, so there is nothing to stuff'],a:0,
 why:'In character-oriented framing everything (flag, header, data, trailer) is a whole number of bytes, and the receiver reads it character by character. One stuffed bit shifts every following bit, so the receiver would no longer see the right characters. The unit you insert has to be the unit the protocol works in: a byte, the <b>ESC</b> character.',
 whyNot:{1:'A character flag is one byte, 8 bits. The problem isn\'t its length.',2:'Stuffing never touches the header or trailer. That isn\'t the issue.',3:'Character-oriented frames have a flag byte at each end. That\'s why stuffing is needed at all.'}},

{id:'Q3-24',src:'Book (Forouzan 6e), Ch. 3, Q3-24',sec:1,kind:'mcq',form:'Converted: multiple choice',ansFrom:'ours',
 orig:'Can two hosts in two different networks have the same link-layer address?',
 prompt:'<p>Can two hosts in two <b>different networks</b> have the same link-layer address?</p>',
 o:['Yes: a link-layer address only matters on its own link, because every router builds a new frame for the next link','No: the destination would also receive frames meant for the other host','No: routers forward a frame end to end using its link-layer addresses','Only if the two networks use the same frame format'],a:0,
 why:'Data-link communication is <b>node-to-node</b>. A frame lives on one link, and each router decapsulates it and builds a new frame with new addresses for the next link. So a link-layer address only has to be unique on its own link, and two hosts on different networks never see each other\'s link-layer address.',
 whyNot:{1:'Frames never leave their own link, so a host on another network can\'t receive them.',2:'That\'s the trap: frames don\'t go end to end. Each router builds a new one.',3:'Frame format has nothing to do with it. Each link\'s addresses are local to that link.'},
 note:'In practice Ethernet MAC addresses are assigned to be globally unique, so this rarely happens. The question is about whether it is allowed to, and the slides\' hop-by-hop idea answers it.'},

{id:'P3-1',src:'Book (Forouzan 6e), Ch. 3, P3-1; also asked as class activity A2 on Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 15',imp:1,keyWhy:'M1 slide 15 class activity A2',sec:1,kind:'fill',form:'Converted: step by step',ansFrom:'ours',
 orig:'Byte-stuff the following frame payload in which E is the escape byte, F is the flag byte, and D is a data byte other than an escape or a flag character. D E D D F D D E E D F D',
 prompt:'<p>Byte-stuff this payload. E is the escape byte, F is the flag byte, D is any other data byte.</p><pre class="code">D E D D F D D E E D F D</pre>',
 parts:[{label:'How many bytes in the payload are E or F?',num:5,ph:'count'},
        {label:'The stuffed payload',ans:['DEEDDEFDDEEEEDEFD'],norm:'hex',ph:'letters, spaces optional',hints:[{match:'^DEDDEF',msg:'An E in the data also needs an extra E in front of it.'},{match:'^DEEDDFE',msg:'The extra E goes in front of the special byte, not after it.'}]},
        {label:'Length of the stuffed payload, in bytes',num:17,ph:'bytes'}],
 why:'Five special bytes (E, F, E, E, F), so five extra E\'s: 12 + 5 = <b>17 bytes</b>. Stuffed: <b>D E E D D E F D D E E E E D E F D</b>.',
 note:'Same payload as Activity A2 on your slides.'},

{id:'P3-2',src:'Book (Forouzan 6e), Ch. 3, P3-2; also asked as class activity A3 on Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 19',imp:1,keyWhy:'M1 slide 19 class activity A3',sec:1,kind:'type',form:'Original: compute',ansFrom:'ours',
 prompt:'<p>Bit-stuff the following frame payload:</p><pre class="code">0001111111001111101000111111111110000111</pre>',
 answers:['00011111011001111100100011111011111010000111'],norm:'bin',placeholder:'stuffed bits, spaces optional',
 hints:[{match:'^0001111111',msg:'The first run has seven 1s. Insert a 0 after the fifth one.'},{match:'^0001111101100111110100',msg:'The run of exactly five 1s still gets a stuffed 0, even though the next bit is 0.'},{match:'^000111110110011111001000111110111111',msg:'The run of eleven 1s needs a second stuffed 0, after the tenth 1.'}],
 why:'The sender counts 1s, stuffs a 0 when the count reaches five, and restarts the count. The runs are seven 1s (1 stuffed), five 1s (1 stuffed) and eleven 1s (2 stuffed), so <b>4 bits are added</b> and 40 bits become 44: <b>00011111011001111100100011111011111010000111</b>.',
 note:'Same payload as Activity A3 on your slides.'}
);
