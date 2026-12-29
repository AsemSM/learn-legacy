/* ===================== MODULE 3: HDLC and PPP ===================== */
S.push(
/* opener */
{s:3,t:'Module 3',h:'HDLC and PPP: the rules that run a link',
 idea:`<p>Module 1 cut a stream of bits into <b>frames</b>, packages of bits that travel one at a time across one link. A <b>flag</b>, the pattern 01111110, marks where each frame starts and ends, and <b>stuffing</b>, an extra bit or byte the sender inserts, stops the data from ever looking like a flag. Module 2 added a check: the sender appends a <b>CRC</b>, the remainder of dividing the frame's bits by an agreed divisor, and the receiver recomputes it to catch a damaged frame.</p><p>Flags, stuffing and a CRC are parts, not yet a working link. Two machines that share one link must also agree on who may send, how frames are numbered, how a receiver says "got it" or "send that again", and how the link is opened and closed. A <b>data-link control (DLC) protocol</b> is that complete rule book for one link.</p><h3 class="tk-sh">Two real rule books</h3><p>This module follows two DLC protocols. <b>HDLC</b> is the classic one: bit-oriented, meaning a frame may be any number of bits long, with numbered frames and acknowledgments, so it repairs lost frames itself. <b>PPP</b> is byte-oriented, meaning every frame is a whole number of bytes, with no numbering at all, but with login and address setup built in. PPP is what a home <b>router</b>, the box that forwards a home's traffic onto the Internet, uses on its one link to its Internet service provider (ISP), the company that sells the connection. Both run on <mark>point-to-point links</mark>, one wire between two stations, and HDLC can also run on multipoint links, one wire shared by several stations.</p><p>Chapter 4's Ethernet, the frame format of wired local networks, later reuses the same frame skeleton.</p><p>By the end you will read an HDLC control field bit by bit, follow a real HDLC session and a real PPP session frame by frame, and size a PPP frame. HDLC comes first, and its first question is who on the link is allowed to talk.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 600 170" role="img" aria-label="Module 1 (flags, stuffing) and Module 2 (CRC) feed into Module 3, HDLC and PPP, which leads to Module 4 (shared links) and Chapter 4 (Ethernet frames)"><g font-size="14">
<rect class="bx" x="10" y="14" width="170" height="54" rx="8"/><text x="95" y="37" text-anchor="middle">Module 1</text><text x="95" y="57" text-anchor="middle" style="fill:var(--muted)">flags, stuffing</text>
<rect class="bx" x="10" y="98" width="170" height="54" rx="8"/><text x="95" y="121" text-anchor="middle">Module 2</text><text x="95" y="141" text-anchor="middle" style="fill:var(--muted)">CRC</text>
<line class="ln" x1="180" y1="41" x2="226" y2="74"/><line class="ln" x1="180" y1="125" x2="226" y2="96"/>
<rect class="hl" x="228" y="48" width="160" height="74" rx="8"/><text x="308" y="78" text-anchor="middle" class="lb">Module 3</text><text x="308" y="100" text-anchor="middle">HDLC and PPP</text>
<line class="ln" x1="388" y1="85" x2="420" y2="85"/>
<rect class="bx" x="420" y="14" width="170" height="54" rx="8"/><text x="505" y="37" text-anchor="middle">Module 4</text><text x="505" y="57" text-anchor="middle" style="fill:var(--muted)">shared links</text>
<rect class="bx" x="420" y="98" width="170" height="54" rx="8"/><text x="505" y="121" text-anchor="middle">Chapter 4</text><text x="505" y="141" text-anchor="middle" style="fill:var(--muted)">Ethernet frames</text>
<line class="ln" x1="505" y1="68" x2="505" y2="98"/></g></svg></div>`,
},

/* NRM and ABM */
{s:3,t:'HDLC transfer modes',h:'Who is allowed to talk first?',
 idea:`<p>Who may talk is the first rule HDLC settles. <b>HDLC</b>, High-level Data Link Control, is <b>bit-oriented</b>: a frame is a string of bits, not of whole bytes, between two flags 01111110, and bit stuffing (a 0 inserted after every five 1s in a row of data) keeps that pattern out of the data. Before any frame is sent, the stations must agree on who may start a conversation, and HDLC offers two <b>transfer modes</b>, two answers to that question.</p><p>In <b>NRM</b>, normal response mode, the stations are unequal, like a teacher and a class. One <b>primary</b> station sends <b>commands</b>, frames that tell a station to do something, such as send its data, and the <b>secondary</b> stations only send <b>responses</b>, frames that answer a command. A secondary with data of its own waits until the primary asks it, by sending it a frame with the poll bit set (the control-field slide shows where that bit sits). NRM works point-to-point, one primary and one secondary, or multipoint, one primary with several secondaries on a shared line.</p><p>In <b>ABM</b>, asynchronous balanced mode (asynchronous because no station waits for permission, balanced because the ends are equal), the two ends are equals, like two people on a phone call. Each end is a <b>combined</b> station, <mark>primary and secondary at the same time</mark>, so either side may send whenever it has something to say. ABM is point-to-point only: with several equal stations on one shared line, two could start at once and nobody would be in charge of the order. HDLC handles a shared line only with NRM, where the primary decides.</p><div class="box tk-why"><span class="k">Why ABM is the common mode today</span><div><p>Most links now join two routers, and each router has its own traffic to send. In NRM one of them would sit waiting for permission; in ABM neither waits.</p></div></div>`,
 b:`<p class="body">The two modes side by side. Pick NRM or ABM, then give a station something to send: in NRM a secondary with data waits for the primary to ask, in ABM either end starts at once.</p><div id="m3-modes"></div>`,after:'m3_modes',
 key:'NRM: one primary sends commands and the secondaries only respond, point-to-point or multipoint. ABM: two combined stations, each primary and secondary at once, point-to-point only, and either may send at any time. ABM is the common mode today.'},

/* frame types and fields */
{s:3,t:'HDLC frames',h:'Three frame types, one skeleton',
 idea:`<p>Whichever mode a link runs, NRM or ABM, the stations talk in frames, and HDLC has three types of frame for three jobs. All three share one outer skeleton, <b>Flag, Address, Control</b>, then user data (I-frame), nothing (S-frame) or management information (U-frame), then <b>FCS, Flag</b>. What sits in the middle decides the type.</p><h3 class="tk-sh">The fields</h3><p>The <b>flag</b> is 01111110 at both ends. The <b>address</b> field names the <b>secondary</b> station, as a "to" or a "from" address; the next slide explains why one address is enough. The <b>control</b> field, 1 or 2 bytes, carries the flow control (keeping a fast sender from flooding the receiver) and the error control (getting damaged frames sent again), and its first bits say which type the frame is. The <b>FCS</b>, frame check sequence, is a 2- or 4-byte CRC, the remainder of dividing the frame's bits by the agreed generator, as in Module 2: the receiver recomputes it, and if it does not match, the frame is damaged.</p><h3 class="tk-sh">The three types</h3><p>An <b>I-frame</b>, information frame, carries <b>user data</b>. Its control field can also acknowledge frames coming the other way, so one frame does two jobs; carrying an acknowledgment inside a data frame is called <b>piggybacking</b>. An <b>S-frame</b>, supervisory frame, has <mark>no data field at all</mark>: it exists only for flow and error control, saying "got it", "wait" or "send that again". A <b>U-frame</b>, unnumbered frame, carries management information about the link itself, such as the commands that open and close it.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 620 190" role="img" aria-label="I-frame: flag, address, control, user information, FCS, flag. S-frame: flag, address, control, FCS, flag. U-frame: flag, address, control, management info, FCS, flag"><g font-size="13">${m3_frameRow(20,'I-frame','User information')}${m3_frameRow(80,'S-frame',null)}${m3_frameRow(140,'U-frame','Management info')}</g></svg></div>`,
 ex:`<p>An S-frame with a 1-byte address, a 1-byte control field and a 2-byte FCS is, on the wire, flag 1 + address 1 + control 1 + FCS 2 + flag 1 = <b>6 bytes</b>, 48 bits, and not one byte of user data. The S-frame's whole message lives in its 8 control bits.</p>`,
 key:'I-frame: user data, and it can piggyback an acknowledgment. S-frame: no data, only flow and error control. U-frame: link management, such as opening and closing the link. The FCS is a 2- or 4-byte CRC.'},

/* one address field */
{s:3,t:'Address field',h:'Why one address is enough',
 idea:`<p>The HDLC skeleton, flag, address, control, FCS, flag, has a single address field, while a letter's envelope carries two, the receiver's and the sender's. The reason lies in who talks to whom in HDLC.</p><p>In NRM every exchange is between the <b>primary</b> and a <b>secondary</b>. Secondaries never talk to each other, and there is only one primary, so writing the primary's address would tell nobody anything. That leaves one address worth writing: the <b>secondary's</b>. The same field then changes meaning with the direction. When the primary sends, the address is a <mark>"to" address</mark>, naming the secondary that should take the frame. When a secondary sends, the same field is a <b>"from" address</b>, telling the primary which secondary answered.</p><p>In ABM both ends are combined stations, but each exchange still has a commanding side and an answering side: the station that sends a command acts as primary, and the station that answers acts as secondary. So the address field holds the address of the station in the secondary role: the station a command is sent to, or the station a response comes from.</p>`,
 b:`<p class="body">Send frames in both directions and watch what the one address field holds. The lower row shows what an envelope-style frame with two addresses would carry: the primary's address P, every time.</p><div id="m3-addr"></div>`,after:'m3_addr',
 ex:`<p>A primary P and secondaries B and C. P sends to B: the address field holds <b>B</b>, a "to" address. B answers P: the field again holds <b>B</b>, now a "from" address. P sends to C: the field holds <b>C</b>. In all three frames an envelope-style second address would have been P, so it would have carried no information.</p>`,
 key:'The address field always holds the secondary\'s address: a "to" address when the primary sends, a "from" address when the secondary sends.'},

{s:3,t:'Check · HDLC frame types',src:'Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 4',q:'Which HDLC frame type is used only for flow and error control and carries no user data?',
 o:['I-frame','S-frame','U-frame','Any frame sent by the primary'],a:1,
 why:'The <b>S-frame</b> (supervisory) is flag, address, control, FCS, flag. Its whole message sits in the control field: an acknowledgment, a "wait", or a request to resend.',
 whyNot:{0:'I-frames carry user data. They can also piggyback an acknowledgment, but data is their job.',2:'U-frames manage the link itself, for example opening and closing it.',3:'The primary sends all three types. The type depends on what the frame carries, not on who sends it.'},
 hint:'Which type has nothing between the control field and the FCS?'},

/* control field */
{s:3,t:'Control field',h:'Eight bits that run the conversation',
 idea:`<p>An S-frame's whole message fits in its control field, and in I-frames the same field carries the numbering. In its 1-byte form the control field is 8 bits, read with <b>bit 1 on the left</b>, the first bit sent. The first bits give the type: <b>0</b> means I-frame, <b>10</b> means S-frame, <b>11</b> means U-frame. The type then decides how the other bits are read:</p><div class="tk-fm"><div class="tk-fm-r"><span class="tk-fm-l">I-frame</span><span class="tk-fm-e">bit 1 = 0, bits 2 to 4 = N(S), bit 5 = P/F, bits 6 to 8 = N(R)</span></div><div class="tk-fm-r"><span class="tk-fm-l">S-frame</span><span class="tk-fm-e">bits 1 and 2 = 10, bits 3 and 4 = code, bit 5 = P/F, bits 6 to 8 = N(R)</span></div><div class="tk-fm-r"><span class="tk-fm-l">U-frame</span><span class="tk-fm-e">bits 1 and 2 = 11, bits 3 and 4 = code, bit 5 = P/F, bits 6 to 8 = code</span></div></div><p>Bit 5 is P/F in all three types.</p><h3 class="tk-sh">Two numbers</h3><p><b>N(S)</b>, the send number, is the frame's <b>own number</b>. Only I-frames have it, because only they carry data that has to be counted. <b>N(R)</b>, the receive number, is the number of the <mark>next frame expected</mark> from the other side. Naming the next frame expected acknowledges every frame before it at once: N(R) = 6 says "frames up to 5 arrived". Each number is 3 bits, so it has 2 × 2 × 2 = 8 values, 0 to 7, and after 7 the count wraps back to 0.</p><p>The <b>P/F</b> bit is poll/final. In a command it is the poll bit: set to 1, it means "please answer". In a response it is the final bit: set to 1, it means "this is my last frame". Between two combined stations in ABM the same rule holds, by whether the frame is a command or a response. A U-frame has no numbers: its 2 + 3 code bits, bits 3 and 4 and bits 6 to 8, name a command, such as opening or closing the link.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 580 200" role="img" aria-label="Control field layouts, bit 1 on the left. I-frame: 0, N(S) 3 bits, P/F, N(R) 3 bits. S-frame: 1, 0, code 2 bits, P/F, N(R) 3 bits. U-frame: 1, 1, code 2 bits, P/F, code 3 bits"><g font-size="14">${m3_ctlLayout()}</g></svg></div>`,
 ex:`<p>Control field <code>0 000 0 011</code>. Bit 1 is 0, so it is an I-frame. N(S) = 000 = <b>0</b>: the sender's frame number 0. P/F = 0. N(R) = 011 = 0 × 4 + 1 × 2 + 1 × 1 = <b>3</b>: the sender has received the other side's frames 0, 1 and 2 and expects frame 3 next. One frame carries data frame 0 one way and acknowledges three frames coming the other way.</p>`,
 key:'Read the control field from the left: 0 means an I-frame, 10 an S-frame, 11 a U-frame. N(S) is the frame\'s own number; N(R) is the number of the next frame expected, which acknowledges every frame before it. Both are 3 bits, 0 to 7, then back to 0.'},

/* S-frame codes */
{s:3,t:'S-frame codes',h:'Four ways to say "got it" or "send again"',
 idea:`<p>An S-frame has no N(S), only a 2-bit code and N(R). The code chooses one of four messages, and it changes what N(R) points at.</p><p><b>RR</b>, receive ready, is the plain acknowledgment: <mark>frames up to N(R) − 1 arrived</mark>, send N(R) next. <b>RNR</b>, receive not ready, also acknowledges frames up to N(R) − 1 but adds "my buffer is full: stop sending until I send RR"; that is HDLC's flow control. <b>REJ</b>, reject, is a negative acknowledgment (NAK, as opposed to ACK, a positive acknowledgment): frame N(R) was bad, so resend <b>from N(R)</b>, that frame and every frame sent after it. <b>SREJ</b>, selective reject, is a negative acknowledgment for <b>one frame only</b>: resend just frame N(R).</p><div class="box tk-why"><span class="k">Why REJ resends the later frames too</span><div><p>A receiver that uses REJ accepts frames only in order. Once frame N(R) failed, it threw away the good frames that came after it, so the sender must send them again. A receiver that uses SREJ keeps those later frames in a buffer and needs only the bad one.</p></div></div><p>Mind the code values: taking the names in the order RR, RNR, REJ, SREJ, the codes are 00, 10, 01, 11, not 00, 01, 10, 11. RNR is <b>10</b> and REJ is <b>01</b>.</p>`,
 b:`<table class="plain"><tr><th>Code</th><th>Name</th><th>Meaning</th></tr><tr><td class="mono">00</td><td><b>RR</b>, receive ready</td><td>ACK: frames up to N(R) − 1 received</td></tr><tr><td class="mono">10</td><td><b>RNR</b>, receive not ready</td><td>ACK, but the receiver is busy: stop sending until RR arrives</td></tr><tr><td class="mono">01</td><td><b>REJ</b>, reject</td><td>NAK: resend frame N(R) and every frame after it</td></tr><tr><td class="mono">11</td><td><b>SREJ</b>, selective reject</td><td>NAK: resend only frame N(R)</td></tr></table>`,
 ex:`<p>A has sent frames 3, 4 and 5. If all three arrive intact, B sends <b>RR, N(R) = 6</b>, since 5 + 1 = 6 is the next frame it expects. If they arrive intact but B's buffer is full, it sends <b>RNR, N(R) = 6</b>. If frame 4 fails the CRC check, B sends <b>REJ, N(R) = 4</b>, and A goes back and resends 4 and 5. With <b>SREJ, N(R) = 4</b>, A resends only 4.</p>`,
 key:'S-frame codes: RR 00, RNR 10, REJ 01, SREJ 11. RR and RNR acknowledge frames up to N(R) − 1 (RNR also says stop sending); REJ resends from N(R); SREJ resends only N(R).'},

{s:3,t:'Check · N(R) in an RR',src:'Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 5',q:'B sends an S-frame RR with N(R) = 5. What does it tell A?',
 o:['Frame 5 arrived correctly','Frames up to 4 arrived, and B expects frame 5 next','Frame 5 was damaged, resend from 5','Only frame 5 must be sent again'],a:1,
 why:'N(R) is the <b>next frame expected</b>. RR with N(R) = 5 acknowledges everything up to <b>N(R) − 1 = 4</b> and asks for 5.',
 whyNot:{0:'Off by one. N(R) names the frame B is waiting for, not the last one it got.',2:'That would be REJ (code 01), a negative acknowledgment.',3:'That would be SREJ (code 11).'},
 hint:'Is N(R) the last frame received or the next one expected?'},

{s:3,t:'Check · numbering wraps',src:'Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 5',q:'A sends I-frames with N(S) = 6, 7, 0 and all three arrive correctly. B answers with RR. What is N(R)?',
 o:['0','1','8','3'],a:1,
 why:'B expects the frame after 0. With 3-bit numbers, the sequence goes 6, 7, 0, <b>1</b>.',
 whyNot:{0:'That is the last frame received. N(R) is the next one expected.',2:'8 needs 4 bits. N(R) has only 3, so after 7 it wraps to 0.',3:'That counts the frames instead of naming the next number.'},
 hint:'3 bits means numbers 0 to 7. What comes after 0?'},

/* phone call */
{s:3,t:'Three frames, one phone call',h:'U opens and closes, I talks, S says uh-huh',
 idea:`<p>The three frame types, the numbers N(S) and N(R), and the four S-frame codes fit together like a phone call. <b>U-frames</b> manage the link itself: "Hello, can we talk?", "OK.", and at the end "Bye." Their real names are <b>SABM</b>, set asynchronous balanced mode ("let's talk as equals", which starts ABM), <b>UA</b>, unnumbered acknowledgment ("OK"), and <b>DISC</b>, disconnect ("bye"). <b>I-frames</b> are the conversation itself: the data, numbered with N(S), able to carry an acknowledgment in N(R). <b>S-frames</b> are the small noises a listener makes without saying anything new: "uh-huh" is RR, "hold on" is RNR, and "say that again" is REJ or SREJ.</p><p>Run a call below. Each line you say becomes the real HDLC frame, and the table of the three frame types lights the row the frame belongs to. Try talking before saying hello, or keep talking after "hold on".</p><p>Next, a real session: two bank branches whose routers are joined by a <mark>leased line running HDLC</mark>.</p>`,
 b:`<div id="m3-phone"></div>`,after:'m3_phone',
 key:'U-frames open and close the call (SABM, UA, DISC). I-frames carry the conversation, the user data. S-frames are the listener saying "uh-huh" (RR), "hold on" (RNR) and "say that again" (REJ, SREJ).'},

/* HDLC in action 1 */
{s:3,t:'HDLC in action',h:'Opening the link and sending data',
 idea:`<p>Router A at one bank branch must send a funds-transfer file to Router B at another branch. Their leased line, a private line rented between the two branches, runs HDLC in ABM, so both routers are combined stations and either may start. Step through the session and watch which frame type does each job: U-frames open the link, I-frames carry the file, an S-frame acknowledges.</p>`,
 b:`<div id="m3-h1"></div>`,after:'m3_h1',
 steps:[
  {show:function(){return m3_seq(m3_H1,0,{L:'Router A',R:'Router B'})},why:`<b>U: SABM.</b> A asks "can we talk, as equals?" SABM sets up the link in asynchronous balanced mode.`},
  {show:function(){return m3_seq(m3_H1,1,{L:'Router A',R:'Router B'})},why:`<b>U: UA.</b> B answers "OK, accepted." The link is up. No data has moved yet: both frames were U-frames managing the link.`},
  {show:function(){return m3_seq(m3_H1,2,{L:'Router A',R:'Router B'})},why:`<b>I: data, N(S) = 0.</b> A sends the first part of the file. Numbering starts at 0.`},
  {show:function(){return m3_seq(m3_H1,3,{L:'Router A',R:'Router B'})},why:`<b>I: data, N(S) = 1.</b> A sends the next part <b>without waiting</b> for an acknowledgment of frame 0. Because every frame carries its own number, B can later acknowledge both with one RR and A knows exactly which frames it means, so A need not stop after each frame.`},
  {show:function(){return m3_seq(m3_H1,4,{L:'Router A',R:'Router B'})},why:`<b>S: RR, N(R) = 2.</b> B: "got 0 and 1, send 2", since the last frame received is 1 and 1 + 1 = 2. B has no data of its own, so it uses an S-frame, <mark>just an acknowledgment, no data</mark>. Its control field is 10 00 0 010: 10 for an S-frame, 00 for RR, P/F 0, N(R) 010 = 2.`}
 ],
 key:'SABM and UA open the link. Each I-frame carries its own number in N(S), counting up from 0. RR with N(R) = 2 acknowledges frames 0 and 1.'},

/* HDLC in action 2 */
{s:3,t:'HDLC in action',h:'An error, a reply, and goodbye',
 idea:`<p>B has acknowledged frames 0 and 1 and expects frame 2. The file transfer continues, and this time noise hits the line. Step through the rest of the session and watch what N(R) points at after the error.</p>`,
 b:`<div id="m3-h2"></div>`,after:'m3_h2',
 steps:[
  {show:function(){return m3_seq(m3_H2,0,{L:'Router A',R:'Router B'})},why:`<b>I: data, N(S) = 2.</b> Noise corrupts it on the way. B recomputes the CRC over the frame, it does not match the FCS, so the check <b>fails</b> and B discards the frame.`},
  {show:function(){return m3_seq(m3_H2,1,{L:'Router A',R:'Router B'})},why:`<b>S: REJ, N(R) = 2.</b> B: "frame 2 was bad, resend from 2." A negative acknowledgment, and N(R) points at the bad frame itself. B cannot read the number inside a frame it discarded, and does not need to: frames 0 and 1 arrived, so the next one, the one that failed, must be 2. Control field 10 01 0 010: S-frame, code 01 = REJ, N(R) = 2.`},
  {show:function(){return m3_seq(m3_H2,2,{L:'Router A',R:'Router B'})},why:`<b>I: data, N(S) = 2.</b> A resends frame 2, and this time the CRC check passes.`},
  {show:function(){return m3_seq(m3_H2,3,{L:'Router A',R:'Router B'})},why:`<b>I: data, N(S) = 0, N(R) = 3.</b> B now has data of its own, so it sends an I-frame and <mark>piggybacks the acknowledgment</mark> inside it: it has frames 0, 1 and 2, so it expects 3. Its N(S) is 0 because each direction numbers its own frames from 0. Its control field is 0 000 0 011: 0 for an I-frame, N(S) 000 = 0, P/F 0, N(R) 011 = 3.`},
  {show:function(){return m3_seq(m3_H2,4,{L:'Router A',R:'Router B'})},why:`<b>U: DISC.</b> A: "I am done, let's hang up."`},
  {show:function(){return m3_seq(m3_H2,5,{L:'Router A',R:'Router B'})},why:`<b>U: UA.</b> B: "OK." The link is closed. U-frames opened it and U-frames close it.`}
 ],
 key:'When a frame fails the CRC check, the receiver sends REJ with N(R) set to the bad frame\'s number, and the sender resends from that frame. An I-frame going the other way can carry the acknowledgment in its N(R). DISC and UA close the link.'},

{s:3,t:'Check · REJ',src:'Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 8',q:'A sends I-frames with N(S) = 3, 4, 5, 6. Frame 4 fails B\'s CRC check, and B uses REJ. What does B send, and what does A do?',
 o:['REJ, N(R) = 5. A resends 5 and 6','REJ, N(R) = 4. A resends 4, 5 and 6','REJ, N(R) = 4. A resends only frame 4','RR, N(R) = 4. A resends 4, 5 and 6'],a:1,
 why:'REJ\'s N(R) points at the <b>bad frame</b>, 4, and means "resend <b>from</b> 4". B threw away 5 and 6 because it accepts frames only in order, so A resends 4, 5 and 6.',
 whyNot:{0:'N(R) names the bad frame itself, not the one after it.',2:'Resending only one frame is SREJ (code 11), not REJ.',3:'RR is a positive acknowledgment. Nothing would tell A that frame 4 was bad.'},
 hint:'REJ means "resend from N(R)". What does "from" include?'},

{s:3,t:'Class question C1',src:'Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), class activity C1',h:'Reading HDLC frames',
 idea:`<p>The bank session used every piece of the HDLC frame. Class activity C1 asks about two of them: the single address field and the control field.</p><div class="box tk-act"><span class="k">Class activity C1</span><div><p>Why does an HDLC frame need only one address field, not two?</p><p>Decode each control field (first bit on the left): a. <code>0 010 1 110</code> &nbsp; b. <code>10 00 0 011</code> &nbsp; c. <code>10 01 0 101</code></p></div></div><p>Cover the worked solution below the figure and try it on paper first. The solution reads each field the way the receiver does: first the type bits, then the type's layout for the rest.</p>`,
 b:`<div id="m3-c1"></div>`,after:'m3_c1',
 ex:`<p><b>One address.</b> Only the secondary is ever addressed: the primary writes it as a "to" address, the secondary as a "from" address, and the one primary needs no address.</p><p><b>a.</b> Bit 1 is 0, so an I-frame. N(S) = 010 = 2, P/F = 1 (a poll if a command, final if a response), N(R) = 110 = 4 + 2 + 0 = 6: data frame 2, acknowledging frames up to 5.</p><p><b>b.</b> Bits 10, so an S-frame. Code 00 = <b>RR</b>. P/F = 0. N(R) = 011 = 0 + 2 + 1 = 3: frames up to 2 arrived, send 3 next.</p><p><b>c.</b> Bits 10, so an S-frame. Code 01 = <b>REJ</b>, not RNR, whose code is 10. P/F = 0. N(R) = 101 = 4 + 0 + 1 = 5: frame 5 was bad, resend from 5.</p><p>That completes HDLC: it numbers every frame and repairs errors itself. PPP, the second protocol, makes the opposite choice: it does not number frames and does not repair them.</p>`},

/* PPP services */
{s:3,t:'PPP',h:'What PPP does, and what it leaves out',
 idea:`<p>HDLC spends its control field on numbering and repairing frames. <b>PPP</b>, the Point-to-Point Protocol, is the DLC protocol a home router (or, before it, a dial-up modem, which connected a computer over a telephone line) uses on its one link to the ISP, and it is deliberately simpler.</p><p>Three words from outside this chapter are needed. Above the data-link layer sits the <b>network layer</b>, which moves <b>packets</b> from machine to machine across many links; its main protocol is <b>IP</b>, the Internet Protocol, which gives every machine an <b>IP address</b>, four numbers from 0 to 255 written with dots, such as 203.0.113.25. The data a frame carries for the layer above is its <b>payload</b>.</p><p>PPP <b>provides</b>: a frame format for exchanging data; link negotiation and establishment, so the two ends agree the rules before data flows; payloads from several network-layer protocols, not only IP; optional <b>authentication</b>, which is logging in; and network-address configuration, which is handing the home router an IP address.</p><p>PPP does <b>not</b> provide flow control. It has no real error control: there is a CRC, but a bad frame is <b>silently discarded</b>, thrown away without telling anyone, and nobody asks for it again. It has <mark>no sequence numbers</mark>, so the receiver cannot even notice frames that arrive out of order. And it has no addressing for multipoint links: its address field is always 11111111, because a point-to-point link has only one other end.</p><p>So PPP drops HDLC's N(S) and N(R) completely and leaves recovering lost data to the layers above the data-link layer. In exchange it gains what a home connection needs: logging in and getting an address.</p>`,
 b:`<p class="body">Send six frames over a PPP link and throw trouble at it: noise, a fast sender, frames swapped, a third station. Then switch to HDLC and throw the same trouble, to see what PPP chose to leave out.</p><div id="m3-svc"></div>`,after:'m3_svc',
 key:'PPP gives a home link framing, link setup, several network-layer payloads, an optional login (authentication) and an IP address (network-address configuration). It has no flow control and no sequence numbers, and it silently discards a bad frame instead of asking for it again.'},

{s:3,t:'Check · PPP services',src:'Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 11',q:'Which of these is NOT a service PPP provides?',
 o:['Optional authentication','Network-address configuration','Flow control','Carrying payloads from several network-layer protocols'],a:2,
 why:'PPP has <b>no flow control</b>, no sequence numbers and no real error control. They were left out to keep it simple.',
 whyNot:{0:'Authentication, logging in, is one of PPP\'s optional services.',1:'PPP can configure the network address, for example give the home router an IP address.',3:'PPP can carry payloads from several network-layer protocols.'}},

/* PPP frame */
{s:3,t:'PPP frame',h:'An HDLC-style frame with a protocol label',
 idea:`<p>What PPP keeps is a frame, and it looks much like an HDLC frame with one important addition. PPP is <b>byte-oriented</b>, so every field is a whole number of bytes, and the values are usually written in hexadecimal: one hex digit for every 4 bits, with digits 0 to 9 and then A = 10, B = 11, C = 12, D = 13, E = 14, F = 15. A number written with 0x in front, such as 0x0021, is in hex.</p><p>The <b>flag</b> is the same 01111110, 1 byte at each end; 0111 = 4 + 2 + 1 = 7 and 1110 = 8 + 4 + 2 = 14 = E, so in hex it is <b>7E</b>. The <b>address</b> is always <b>11111111</b> (hex FF, since 1111 = 15 = F), the broadcast address, which means "every station": on a point-to-point link there is only one other end, so "everyone" means "the other end". The <b>control</b> field is always <b>00000011</b> (hex 03). Since neither ever changes, they carry no real information.</p><p>The new field is the <b>protocol</b> field, 1 or 2 bytes. It says <mark>what the payload carries</mark>: user data, or a message of one of PPP's own control protocols, the ones that set up and close the link. The <b>payload</b> is up to 1500 bytes by default and is padded with extra bytes when it is shorter than a size the two ends agreed. The <b>FCS</b> is a standard 2- or 4-byte CRC.</p><p>Because PPP is byte-oriented it uses byte stuffing from Module 1: before any payload byte that looks like the flag (7E) or like the escape byte, the sender inserts the escape byte <b>01111101</b>, hex 7D, and the receiver removes it again.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 640 120" role="img" aria-label="PPP frame: flag 1 byte, address 1 byte, control 1 byte, protocol 1 to 2 bytes, payload variable, FCS 2 to 4 bytes, flag 1 byte">${m3_pppStrip(null,true)}</svg></div>`,
 ex:`<p>In hex, a PPP frame carrying an IP packet starts <code>7E FF 03 00 21</code>: flag, address, control, then the protocol field 0x0021, which means "IP data inside". Then come the IP packet's bytes, the FCS and a closing <code>7E</code>.</p><p>Size it for a 100-byte IP packet with no flag-like or escape-like bytes inside, a 2-byte protocol field and a 2-byte FCS: flag 1 + address 1 + control 1 + protocol 2 + payload 100 + FCS 2 + flag 1 = <b>108 bytes</b> on the wire. Stuffing would make it longer, and the next slide counts by how much.</p>`,
 key:'A PPP frame is flag 7E, address FF, control 03, a protocol field of 1 or 2 bytes, a payload of up to 1500 bytes, an FCS of 2 or 4 bytes, and a closing flag 7E. The escape byte is 7D.'},

{s:3,t:'PPP frame size',h:'Size a PPP frame',
 idea:`<p>The 108-byte count on the PPP frame slide assumed a payload with no flag-like or escape-like bytes. Real payloads can hold them, and every such payload byte that looks like the flag (7E) or like the escape byte (7D) gets one escape byte 7D in front of it, so each one adds exactly one byte to the frame. No other field grows: the flags, address, control, protocol and FCS keep their sizes.</p><div class="tk-fm"><div class="tk-fm-r"><span class="tk-fm-l">Frame size =</span><span class="tk-fm-e">1 + 1 + 1 + protocol (1 or 2) + payload + escapes + FCS (2 or 4) + 1</span></div></div><p>The frame below carries a 300-byte IP packet that holds two flag-like bytes and one escape-like byte, with a 2-byte protocol field and a 2-byte FCS. Escapes: 2 + 1 = 3, so the payload on the wire is 300 + 3 = 303 bytes. Frame: 1 + 1 + 1 + 2 + 303 + 2 + 1 = <mark>311 bytes</mark>.</p>`,
 b:`<div id="m3-fsize"></div>`,after:'m3_fsize',
 key:'Each flag-like (7E) or escape-like (7D) payload byte adds one escape byte; no other field grows. Size = 1 + 1 + 1 + protocol + payload + escapes + FCS + 1.'},

/* transition phases */
{s:3,t:'PPP transition phases',h:'From no wire to surfing, and back',
 idea:`<p>Before any PPP frame can carry user data, the link has to be set up. A PPP link cannot carry IP packets the moment a cable is plugged in. The two ends must agree the rules, perhaps check who is logging in, and give the home router an IP address first. PPP tracks how far it has got with <b>transition phases</b>. The professor draws them as six boxes joined by arrows, each arrow labelled with the event that moves the link along.</p><p>The link starts in <b>Dead</b>: no <b>carrier</b>, the signal a connected line carries, so nothing is on the line. When a <b>carrier is detected</b>, it moves to <b>Establish</b>, where the two ends negotiate options, such as frame size and how to log in. When the <b>options are agreed</b>, it goes to <b>Authenticate</b>, or straight to <b>Network</b> if no authentication was agreed; the diagram draws that shortcut as a dashed arrow labelled "no authentication". After <b>successful authentication</b> it reaches <b>Network</b>, where the network layer is configured, for example an IP address is assigned. After <b>network-layer configuration</b> the link is <b>Open</b>, <mark>the only phase in which user data flows</mark>. When the user is <b>done</b>, it goes to <b>Terminate</b> to close the link, and when the <b>carrier is dropped</b>, it is back to Dead.</p><p>If authentication <b>fails</b>, the link goes from Authenticate straight to Terminate, because a user who cannot prove who they are must not get an address.</p><p class="muted">The professor's phase diagram has no arrow for a failed login. His solution to class activity C2 sends it from Authenticate to Terminate.</p><div class="box tk-why"><span class="k">Why Network comes before Open</span><div><p>User data is IP packets, and a router cannot send IP packets before it has an IP address. Network is where it gets one.</p></div></div>`,
 b:`<p class="body">Step through the events on the phase diagram. Then change the login setting and run it again to see which arrow the link takes out of Establish.</p><div id="m3-phases"></div>`,after:'m3_phases',
 key:'A PPP link goes Dead, Establish, Authenticate (only if a login was agreed), Network, Open, Terminate, and back to Dead. A failed login goes from Authenticate to Terminate. User data flows only in Open.'},

{s:3,t:'Check · no authentication',src:'Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 13',q:'A PPP link is set up with no authentication. Right after the options are agreed in the Establish phase, which phase comes next?',
 o:['Authenticate','Network','Open','Terminate'],a:1,
 why:'With no authentication, the dashed "no authentication" arrow takes Establish straight to <b>Network</b>, where the network layer is configured.',
 whyNot:{0:'Authenticate is skipped when no authentication was agreed.',2:'Open needs the network layer configured first, so Network comes before it.',3:'Terminate is for closing the link, and nothing has failed here.'},
 hint:'Which phase is skipped when no login was agreed?'},

/* multiplexing */
{s:3,t:'PPP multiplexing',h:'One link, many protocols, one label',
 idea:`<p>Every phase except Dead has its own protocol at work, and they all take turns on the same link. <b>LCP</b>, the Link Control Protocol, establishes, maintains, configures and terminates the link: it is the voice of Establish and Terminate. An <b>AP</b>, authentication protocol, checks the user in Authenticate; PPP has two, <b>PAP</b> and <b>CHAP</b>, compared on the next slide. An <b>NCP</b>, network control protocol, configures the link for one network layer in Network; for IP it is <b>IPCP</b>. And in Open there is the user data itself.</p><p>All of them ride in ordinary PPP frames, and the receiver tells them apart only by the <b>protocol field</b>. That is what multiplexing means here: many protocols share one link, and <mark>the protocol field says which one a payload belongs to</mark>.</p><p>A pattern helps to remember the values: the link and login protocols start with C (LCP C021, PAP C023, CHAP C223), and IPCP, 8021, is IP data's 0021 with an 8 in front.</p>`,
 b:`<p class="body">Frames of a real session arrive one after another on the same link. The receiver reads only the protocol field and hands the payload to the matching protocol. You can also write a protocol field yourself.</p><div id="m3-demux"></div>`,after:'m3_demux',
 ex:`<table class="plain"><tr><th>Protocol field</th><th>Protocol</th><th>Role</th></tr><tr><td class="mono">0xC021</td><td>LCP</td><td>Establish, maintain, configure and terminate the link</td></tr><tr><td class="mono">0xC023</td><td>PAP (an AP)</td><td>Authentication with a password</td></tr><tr><td class="mono">0xC223</td><td>CHAP (an AP)</td><td>Authentication with a challenge and response</td></tr><tr><td class="mono">0x8021</td><td>IPCP (an NCP)</td><td>Configure the link for IP</td></tr><tr><td class="mono">0x0021</td><td>IP data</td><td>User data from the network layer</td></tr><tr><td class="mono">0x003D</td><td>Multilink fragment</td><td>A piece of one large logical PPP frame, split over several channels near the end of the module</td></tr></table>`,
 key:'Protocol field values: 0xC021 LCP, 0xC023 PAP, 0xC223 CHAP, 0x8021 IPCP, 0x0021 IP data, 0x003D multilink fragment.'},

/* PAP vs CHAP */
{s:3,t:'PAP versus CHAP',h:'Sending the password, or proving you know it',
 idea:`<p>PAP and CHAP are the two authentication protocols of the Authenticate phase, and they differ in one thing that matters a lot: whether the password crosses the link.</p><p><b>PAP</b>, Password Authentication Protocol (protocol field 0xC023), takes two steps. The user sends its <b>ID and password</b>, and the system accepts or denies. It is simple, but the password travels across the link, where anyone listening can copy it and log in later.</p><p><b>CHAP</b>, Challenge Handshake Authentication Protocol (0xC223), takes three steps. The system sends a random <b>challenge</b> value. The user sends back <b>f(challenge, password)</b>, the result of a function of the challenge and its password whose result does not reveal the password. The system knows the password too, so it computes the same value, compares, and sends its verdict, success or failure. <mark>The password is never sent</mark>.</p><div class="box tk-why"><span class="k">Why the challenge is new every time</span><div><p>An eavesdropper who copies a CHAP response has only f of that one challenge. Next time the challenge is different, so the copied response is wrong.</p></div></div>`,
 b:`<p class="body">Log in with each method, then let an eavesdropper replay what it copied from the line.</p><div id="m3-auth"></div>`,after:'m3_auth',
 key:'PAP: two steps (ID and password, then accept or deny), and the password crosses the link. CHAP: three steps (challenge, response f(challenge, password), then success or failure), and the password never crosses the link.'},

{s:3,t:'Check · CHAP',src:'Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 15',q:'Which statement about CHAP is TRUE?',
 o:['The user sends its ID and password, and the system accepts or denies','The system sends a challenge, and the user returns a value computed from the challenge and the password','CHAP frames use protocol field 0xC023','CHAP runs in the Network phase, after IPCP'],a:1,
 why:'CHAP is a three-way handshake: challenge, response f(challenge, password), and the system compares. The password itself never crosses the link.',
 whyNot:{0:'That is PAP, the two-step method where the password is sent.',2:'0xC023 is PAP. CHAP is <b>0xC223</b>.',3:'Authentication happens in the Authenticate phase, before Network.'},
 hint:'Which method never sends the password?'},

/* PPP in action 1 */
{s:3,t:'PPP in action',h:'Agreeing the rules and logging in',
 idea:`<p>The phases and the protocols together make one story, and the professor tells it as a hotel stay:</p><table class="plain"><tr><th>Phase</th><th>At the hotel</th><th>What PPP does</th><th>Protocol (field)</th></tr><tr><td><b>Establish</b></td><td>Agree the house rules</td><td>Agree frame size and how to log in</td><td>LCP (0xC021)</td></tr><tr><td><b>Authenticate</b></td><td>Show your ID</td><td>Prove who the user is</td><td>CHAP (0xC223) or PAP (0xC023)</td></tr><tr><td><b>Network</b></td><td>Get your room key</td><td>Get an IP address</td><td>IPCP (0x8021)</td></tr><tr><td><b>Open</b></td><td>Use the hotel</td><td>Send and receive IP packets</td><td>IP (0x0021)</td></tr><tr><td><b>Terminate</b></td><td>Check out</td><td>Close the link</td><td>LCP (0xC021)</td></tr></table><p>Now the real stay. A home router connects to its ISP's <b>server</b>, the ISP's computer that answers it, over PPP. Each arrow is one PPP frame, labelled with the protocol it belongs to, the message, and the value of its protocol field. Watch the protocol field change as the link moves from Establish to Authenticate.</p>`,
 b:`<div id="m3-p1"></div>`,after:'m3_p1',
 steps:[
  {show:function(){return m3_seq(m3_P1,0,{L:'Home router',R:'ISP server'})},why:`<b>Establish.</b> LCP Configure-Request: "payloads of up to 1500 bytes, and log in with CHAP?" Protocol field <b>0xC021</b>.`},
  {show:function(){return m3_seq(m3_P1,1,{L:'Home router',R:'ISP server'})},why:`LCP Configure-Ack: "Agreed." The options are agreed, so the link is <b>established</b> and, because a login was agreed, moves to Authenticate.`},
  {show:function(){return m3_seq(m3_P1,2,{L:'Home router',R:'ISP server'})},why:`<b>Authenticate.</b> CHAP Challenge: "Prove who you are; here is a random number." Protocol field <b>0xC223</b>.`},
  {show:function(){return m3_seq(m3_P1,3,{L:'Home router',R:'ISP server'})},why:`CHAP Response: an answer computed from the random number and the password. The password itself is not sent.`},
  {show:function(){return m3_seq(m3_P1,4,{L:'Home router',R:'ISP server'})},why:`CHAP Success: "Welcome!" The user is authenticated, so the link moves to <mark>the Network phase</mark>.`}
 ],
 key:'Establish uses LCP (0xC021) in two frames, request and acknowledgment. Authenticate uses CHAP (0xC223) in its three steps: challenge, response and success. LCP both opens and closes the link.'},

/* PPP in action 2 */
{s:3,t:'PPP in action',h:'Getting an address, surfing, hanging up',
 idea:`<p>The home router's session with the ISP continues. The user is logged in and the link is in Network, but the home router still has no IP address, so it cannot send a single IP packet yet.</p>`,
 b:`<div id="m3-p2"></div>`,after:'m3_p2',
 steps:[
  {show:function(){return m3_seq(m3_P2,0,{L:'Home router',R:'ISP server'})},why:`<b>Network.</b> IPCP Configure-Request: "I need an IP address." Protocol field <b>0x8021</b>.`},
  {show:function(){return m3_seq(m3_P2,1,{L:'Home router',R:'ISP server'})},why:`IPCP address offer: "Use 203.0.113.25." The network layer is configured, so the link is <b>Open</b>.`},
  {show:function(){return m3_seq(m3_P2,2,{L:'Home router',R:'ISP server'})},why:`<b>Open.</b> The user opens a web page. The request rides in a PPP frame with protocol field <b>0x0021</b>, IP data.`},
  {show:function(){return m3_seq(m3_P2,3,{L:'Home router',R:'ISP server'})},why:`The page comes back in more PPP frames, still 0x0021.`},
  {show:function(){return m3_seq(m3_P2,4,{L:'Home router',R:'ISP server'})},why:`<b>Terminate.</b> LCP Terminate-Request: "I am done." The protocol field is back to <b>0xC021</b>, because LCP both opens and closes the link.`},
  {show:function(){return m3_seq(m3_P2,5,{L:'Home router',R:'ISP server'})},why:`LCP Terminate-Ack: "OK." Then the carrier drops and the link is <mark>back to Dead</mark>.`}
 ],
 key:'Network uses IPCP (0x8021), Open carries IP data (0x0021), and Terminate uses LCP (0xC021) again.'},

{s:3,t:'Check · protocol field',src:'Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 14',q:'A PPP frame arrives with protocol field 0x8021. What is in its payload?',
 o:['An IP packet with user data','An IPCP message configuring the link for IP','An LCP message negotiating the link','A CHAP challenge or response'],a:1,
 why:'<b>0x8021</b> is IPCP, the NCP for IP. It shows up in the Network phase, for example "I need an IP address".',
 whyNot:{0:'IP data is <b>0x0021</b>, without the 8.',2:'LCP is <b>0xC021</b>.',3:'CHAP is <b>0xC223</b>.'},
 hint:'IPCP is IP\'s value with an 8 in front.'},

/* multilink */
{s:3,t:'Multilink PPP',h:'One logical frame over several channels',
 idea:`<p>One protocol-field value, 0x003D, has not appeared in the home router's session. It belongs to <b>multilink PPP</b>. Sometimes one point-to-point link is made of <b>several channels</b>, separate paths for bits between the same two ends, such as several telephone lines bundled together, and using them all at once is faster than using one. Multilink PPP takes one <b>logical PPP frame</b> with a large payload, cuts the payload into fragments, and sends each fragment in its own actual PPP frame, spread across the channels. Those frames carry protocol field <b>0x003D</b>, multilink fragment.</p><p>In the example below, the payload is cut into four fragments, sent on channel 1, channel 2, channel 1, channel 2. If channel 2 is faster, fragment 2 can arrive before fragment 1, so arrival order is no longer sending order.</p><p>Plain PPP has no sequence numbers, and that does not change for ordinary frames. But multilink PPP <mark>needs a sequence number</mark>, carried with each fragment, to show the fragment's position, or the receiver would glue the payload back together in the wrong order.</p>`,
 b:`<p class="body">The four fragments sent over two channels. It opens with channel 2 1.5 times as fast as channel 1, so the fragments arrive in the order 2, 1, 4, 3. Change how fast channel 2 is, and switch the sequence numbers off to see what the receiver would rebuild.</p><div id="m3-multi"></div>`,after:'m3_multi',
 key:'Multilink PPP cuts one logical frame into fragments and sends them over several channels, in frames with protocol field 0x003D. Each fragment carries a sequence number so the receiver can put the fragments back in order.'},

{s:3,t:'Check · multilink',src:'Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 19',q:'Why does multilink PPP need a sequence number, when ordinary PPP has none?',
 o:['To acknowledge fragments, like HDLC\'s N(R)','Fragments travel on different channels and can arrive out of order, so the receiver needs each one\'s position','To tell the receiver which protocol the payload carries','Because the FCS is only computed over the sequence number'],a:1,
 why:'The fragments of one logical frame are spread over several channels. To rebuild the payload, the receiver needs each fragment\'s <b>position</b>.',
 whyNot:{0:'PPP has no acknowledgments at all. The number is only for putting fragments in order.',2:'That is the protocol field\'s job (0x003D for a fragment).',3:'The FCS covers the frame. It has nothing to do with the sequence number.'}},

/* C2 */
{s:3,t:'Class question C2',src:'Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), class activity C2',h:'When the login fails',
 idea:`<p>Every session traced so far logged in successfully. Class activity C2 traces one that does not.</p><div class="box tk-act"><span class="k">Class activity C2</span><div><p>A laptop logs in to its ISP over PPP using <b>PAP</b>. The user types the <b>wrong password</b>. List the phases the link goes through, from Dead back to Dead. For each phase, give the protocol-field value in the PPP frames. Which phases never happen?</p></div></div><p>Cover the worked solution below the figure and try it on paper first, using the phases, their protocols and the protocol-field values.</p>`,
 b:`<div id="m3-c2"></div>`,after:'m3_c2',
 ex:`<p><b>Dead</b>: no carrier, no frames. A carrier is detected. <b>Establish</b>: LCP negotiation, which agrees on PAP, protocol field <b>0xC021</b>. The options are agreed and a login was agreed, so <b>Authenticate</b>: PAP sends the ID and the wrong password, protocol field <b>0xC023</b>, and the system rejects it. <b>Terminate</b>: LCP closes the link, <b>0xC021</b>. The carrier drops: <b>Dead</b>.</p><p>Never reached: <b>Network</b>, so no IPCP and no IP address, and <b>Open</b>, so no IP data.</p><h3 class="tk-sh">Three sessions on one diagram</h3><table class="plain"><tr><th>Phase</th><th>CHAP, right password</th><th>PAP, wrong password</th><th>No login</th></tr><tr><td><b>Dead</b></td><td>no carrier</td><td>no carrier</td><td>no carrier</td></tr><tr><td><b>Establish</b></td><td class="mono">0xC021</td><td class="mono">0xC021</td><td class="mono">0xC021</td></tr><tr><td><b>Authenticate</b></td><td class="mono">0xC223</td><td><span class="mono">0xC023</span>, rejected</td><td class="muted">skipped</td></tr><tr><td><b>Network</b></td><td class="mono">0x8021</td><td class="muted">never reached</td><td class="mono">0x8021</td></tr><tr><td><b>Open</b></td><td class="mono">0x0021</td><td class="muted">never reached</td><td class="mono">0x0021</td></tr><tr><td><b>Terminate</b></td><td class="mono">0xC021</td><td class="mono">0xC021</td><td class="mono">0xC021</td></tr><tr><td><b>Dead</b></td><td>carrier dropped</td><td>carrier dropped</td><td>carrier dropped</td></tr></table><p>Every session starts and ends in Dead and opens and closes with LCP. Only the middle changes: a failed login cuts out Network and Open, and no login cuts out Authenticate.</p>`},

/* wrap-up */
{s:3,t:'Module 3 in one table',h:'HDLC and PPP side by side',
 idea:`<p>Both protocols put each frame between flags 01111110 and protect it with a CRC from Module 2. The big difference is what they do about errors. HDLC numbers its frames with N(S) and N(R) and repairs losses itself with RR, REJ and SREJ. PPP has <mark>no numbers and simply drops bad frames</mark>, and spends its effort on setting up a home connection instead: a login and an IP address.</p><p>HDLC and PPP both assume a link where the order of speaking is settled: two stations on a point-to-point link, or a primary in charge of a multipoint line. Module 4 asks a new question: on a <b>broadcast</b> link, where many equal stations share one medium, who may send, and when?</p>`,
 b:`<table class="plain"><tr><th></th><th>HDLC</th><th>PPP</th></tr><tr><td><b>Oriented</b></td><td>Bit (bit stuffing)</td><td>Byte (byte stuffing, escape 01111101)</td></tr><tr><td><b>Links</b></td><td>Point-to-point and multipoint</td><td>Point-to-point</td></tr><tr><td><b>Address</b></td><td>The secondary ("to" or "from")</td><td>Always 11111111</td></tr><tr><td><b>Numbering</b></td><td>N(S) and N(R), 0 to 7</td><td>None (multilink fragments only)</td></tr><tr><td><b>Errors</b></td><td>CRC, then RR, REJ, SREJ</td><td>CRC only, bad frames silently discarded</td></tr><tr><td><b>Link setup</b></td><td>U-frames: SABM, UA, DISC</td><td>LCP, then PAP or CHAP, then IPCP</td></tr><tr><td><b>What is inside</b></td><td>Frame type from the control bits</td><td>Protocol field (0x0021 = IP)</td></tr></table>`,
 key:'HDLC numbers its frames and repairs errors itself with RR, REJ and SREJ. PPP has no frame numbers and drops bad frames, but it adds a login and IP address setup.'}
);

/* ---------- static drawing helpers ---------- */
/* .only-last (show only the current step) comes from design/lesson.css */
var m3_MOTION=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function m3_frameRow(y,label,mid){
  var f=[['Flag',52],['Address',72],['Control',68]];if(mid)f.push([mid,150]);f.push(['FCS',52],['Flag',52]);
  var x=90,s='<text x="0" y="'+(y+25)+'" style="font-weight:700">'+label+'</text>';
  f.forEach(function(c){var hi=c[0]==='Control';s+='<rect class="'+(hi?'hl':'bx')+'" x="'+x+'" y="'+y+'" width="'+c[1]+'" height="38"/><text x="'+(x+c[1]/2)+'" y="'+(y+24)+'" text-anchor="middle">'+c[0]+'</text>';x+=c[1]});
  return s;
}
function m3_ctlLayout(){
  var rows=[['I-frame',[['0',1,1],['N(S)',3],['P/F',1,2],['N(R)',3]]],['S-frame',[['1',1,1],['0',1,1],['Code',2],['P/F',1,2],['N(R)',3]]],['U-frame',[['1',1,1],['1',1,1],['Code',2],['P/F',1,2],['Code',3]]]];
  var s='',W=56,X0=100;for(var b=0;b<8;b++)s+='<text x="'+(X0+b*W+W/2)+'" y="18" text-anchor="middle" style="fill:var(--muted);font-size:12px">bit '+(b+1)+'</text>';
  rows.forEach(function(r,k){var y=30+k*56,x=X0;s+='<text x="0" y="'+(y+26)+'" style="font-weight:700">'+r[0]+'</text>';
    r[1].forEach(function(c){var w=c[1]*W,st=c[2]===1?'fill:var(--ink)':c[2]===2?'fill:var(--mark,var(--soft))':'';s+='<rect class="bx" x="'+x+'" y="'+y+'" width="'+w+'" height="40" style="'+st+'"/><text x="'+(x+w/2)+'" y="'+(y+26)+'" text-anchor="middle" style="'+(c[2]===1?'fill:var(--card);font-weight:700':c[2]===2?'fill:var(--mark-ink,var(--ink))':'')+'">'+c[0]+'</text>';x+=w})});
  return s;
}
function m3_pppStrip(vals,sizes){
  var F=[['Flag',60,'1 byte','01111110'],['Address',80,'1 byte','11111111'],['Control',80,'1 byte','00000011'],['Protocol',90,'1–2 bytes',''],['Payload',150,'variable',''],['FCS',80,'2–4 bytes',''],['Flag',60,'1 byte','01111110']];
  var x=20,s='<g font-size="13">';
  F.forEach(function(f,k){var v=vals?vals[k]:f[3],hi=k===3;
    if(sizes)s+='<text x="'+(x+f[1]/2)+'" y="16" text-anchor="middle" style="fill:var(--muted)">'+f[2].replace('–',' to ')+'</text>';
    s+='<rect class="'+(hi?'hl':'bx')+'" x="'+x+'" y="26" width="'+f[1]+'" height="40"/><text x="'+(x+f[1]/2)+'" y="51" text-anchor="middle" style="font-weight:700">'+f[0]+'</text>';
    if(v)s+='<text x="'+(x+f[1]/2)+'" y="88" text-anchor="middle" class="mono" style="font-size:'+(String(v).length>10?11:13)+'px">'+esc(v)+'</text>';x+=f[1]});
  return s+'</g>';
}
/* sequence diagram: rows [{d:'r'|'l', t:'label', bad:bool}], k = current row */
/* 420 wide so it fits a phone without sideways scrolling; capped on desktop so labels stay normal size */
function m3_seq(rows,k,o){
  var H=70+rows.length*44,s='<div class="dg"><svg viewBox="0 0 420 '+H+'" style="max-width:480px" role="img" aria-label="Frames exchanged between '+o.L+' and '+o.R+'"><g font-size="14">';
  s+='<rect class="bx" x="4" y="8" width="124" height="34" rx="6"/><text x="66" y="30" text-anchor="middle" style="font-weight:700">'+o.L+'</text>';
  s+='<rect class="bx" x="292" y="8" width="124" height="34" rx="6"/><text x="354" y="30" text-anchor="middle" style="font-weight:700">'+o.R+'</text>';
  s+='<line x1="66" y1="42" x2="66" y2="'+(H-6)+'" style="stroke:var(--line);stroke-width:2;stroke-dasharray:4 4"/><line x1="354" y1="42" x2="354" y2="'+(H-6)+'" style="stroke:var(--line);stroke-width:2;stroke-dasharray:4 4"/>';
  rows.forEach(function(r,j){if(j>k)return;var y=78+j*44,cur=j===k,col=cur?'var(--accent)':'var(--muted)',sw=cur?3:1.6;
    var x1=r.d==='r'?70:350,x2=r.d==='r'?350:70;if(r.bad)x2=r.d==='r'?270:150;
    s+='<line x1="'+x1+'" y1="'+y+'" x2="'+x2+'" y2="'+y+'" style="stroke:'+col+';stroke-width:'+sw+'"/>';
    if(r.bad)s+='<text x="'+(x2+(r.d==='r'?14:-14))+'" y="'+(y+6)+'" text-anchor="middle" style="fill:var(--bad);font-size:20px;font-weight:700">✗</text><text x="'+(x2+(r.d==='r'?32:-32))+'" y="'+(y+5)+'" text-anchor="'+(r.d==='r'?'start':'end')+'" style="fill:var(--bad);font-size:12px">CRC fails</text>';
    else{var dx=r.d==='r'?-10:10;s+='<path d="M'+x2+' '+y+'l'+dx+' -5v10z" style="fill:'+col+'"/>'}
    s+='<text x="210" y="'+(y-8)+'" text-anchor="middle" style="'+(cur?'font-weight:700':'fill:var(--muted)')+'">'+r.t+'</text>'});
  return s+'</g></svg></div>';
}
var m3_H1=[{d:'r',t:'U: SABM'},{d:'l',t:'U: UA'},{d:'r',t:'I: data, N(S) = 0'},{d:'r',t:'I: data, N(S) = 1'},{d:'l',t:'S: RR, N(R) = 2'}];
var m3_H2=[{d:'r',t:'I: data, N(S) = 2',bad:true},{d:'l',t:'S: REJ, N(R) = 2'},{d:'r',t:'I: data, N(S) = 2'},{d:'l',t:'I: data, N(S) = 0, N(R) = 3'},{d:'r',t:'U: DISC'},{d:'l',t:'U: UA'}];
var m3_P1=[{d:'r',t:'LCP: Configure-Request · C021'},{d:'l',t:'LCP: Configure-Ack · C021'},{d:'l',t:'CHAP: Challenge · C223'},{d:'r',t:'CHAP: Response · C223'},{d:'l',t:'CHAP: Success · C223'}];
var m3_P2=[{d:'r',t:'IPCP: Configure-Request · 8021'},{d:'l',t:'IPCP: Address offer · 8021'},{d:'r',t:'IP: Web request · 0021'},{d:'l',t:'IP: Web page · 0021'},{d:'r',t:'LCP: Terminate-Request · C021'},{d:'l',t:'LCP: Terminate-Ack · C021'}];

/* ---------- PPP phase diagram ---------- */
var m3_PH={Dead:[95,60],Establish:[305,60],Authenticate:[515,60],Terminate:[95,250],Open:[305,250],Network:[515,250]};
var m3_ED={
  'Dead>Establish':{p:'M170 60H230',lab:[200,28,'middle','Carrier detected']},
  'Establish>Authenticate':{p:'M380 60H440',lab:[410,28,'middle','Options agreed']},
  'Establish>Network':{p:'M330 83L450 227',lab:[345,118,'end','No authentication'],dash:'7 5'},
  'Authenticate>Network':{p:'M515 83V227',lab:[507,142,'end','Authentication'],lab2:[507,158,'end','successful']},
  'Network>Open':{p:'M440 250H380',lab:[410,294,'middle','Network-layer configuration']},
  'Open>Terminate':{p:'M230 250H170',lab:[200,294,'middle','Done']},
  'Terminate>Dead':{p:'M95 227V83',lab:[105,165,'start','Carrier dropped']},
  'Authenticate>Terminate':{p:'M590 60H612V332H95V273',lab:[350,326,'middle','Authentication failed (used in C2)'],dash:'2 4',extra:1}
};
function m3_arrowEnd(p){var n=p.match(/[-\d.]+/g).map(Number),cmds=p.match(/[MLHV]/g),x=0,y=0,px=0,py=0,j=0;
  cmds.forEach(function(c){px=x;py=y;if(c==='M'||c==='L'){x=n[j++];y=n[j++]}else if(c==='H')x=n[j++];else y=n[j++]});
  var dx=x-px,dy=y-py,L=Math.sqrt(dx*dx+dy*dy)||1;dx/=L;dy/=L;var bx=x-dx*10,by=y-dy*10;
  return 'M'+x+' '+y+'L'+(bx-dy*5).toFixed(1)+' '+(by+dx*5).toFixed(1)+'L'+(bx+dy*5).toFixed(1)+' '+(by-dx*5).toFixed(1)+'z'}
/* same diagram, 400 wide, for phones (same layout, labels and arrows) */
var m3_PHc={Dead:[62,60],Establish:[200,60],Authenticate:[338,60],Terminate:[62,250],Open:[200,250],Network:[338,250]};
var m3_EDc={
  'Dead>Establish':{p:'M116 60H144',lab:[130,26,'middle','Carrier detected']},
  'Establish>Authenticate':{p:'M254 60H282',lab:[270,26,'middle','Options agreed']},
  'Establish>Network':{p:'M190 83L290 227',lab:[206,126,'end','No authentication'],dash:'7 5'},
  'Authenticate>Network':{p:'M338 83V227',lab:[331,146,'end','Authentication'],lab2:[331,162,'end','successful'],fs:12.5},
  'Network>Open':{p:'M284 250H256',lab:[268,294,'middle','Network-layer configuration']},
  'Open>Terminate':{p:'M146 250H118',lab:[132,294,'middle','Done']},
  'Terminate>Dead':{p:'M62 227V83',lab:[70,170,'start','Carrier dropped']},
  'Authenticate>Terminate':{p:'M392 60H397V332H62V273',lab:[230,326,'middle','Authentication failed (used in C2)'],dash:'2 4',extra:1}
};
function m3_phSvg(o){o=o||{};var N=!!o.nar,PH=N?m3_PHc:m3_PH,ED=N?m3_EDc:m3_ED,hw=N?54:75,FS=N?14:13;
  var s='<svg viewBox="0 0 '+(N?400:630)+' '+(o.fail?342:305)+'"'+(N?' style="max-width:480px"':'')+' role="img" aria-label="PPP transition phases: Dead, Establish, Authenticate, Network, Open, Terminate"><g font-size="'+FS+'">';
  Object.keys(ED).forEach(function(k){var e=ED[k];if(e.extra&&!o.fail)return;var on=(o.edges||[]).indexOf(k)>=0,col=on?'var(--accent)':'var(--muted)',fz=e.fs?'font-size:'+e.fs+'px;':'';
    s+='<path d="'+e.p+'" style="fill:none;stroke:'+col+';stroke-width:'+(on?3:1.4)+(e.dash?';stroke-dasharray:'+e.dash:'')+'"/><path d="'+m3_arrowEnd(e.p)+'" style="fill:'+col+'"/>';
    s+='<text x="'+e.lab[0]+'" y="'+e.lab[1]+'" text-anchor="'+e.lab[2]+'" style="'+fz+(on?'font-weight:700':'fill:var(--muted)')+'">'+e.lab[3]+'</text>';
    if(e.lab2)s+='<text x="'+e.lab2[0]+'" y="'+e.lab2[1]+'" text-anchor="'+e.lab2[2]+'" style="'+fz+(on?'font-weight:700':'fill:var(--muted)')+'">'+e.lab2[3]+'</text>'});
  Object.keys(PH).forEach(function(n){var c=PH[n],cur=o.cur===n,sel=o.sel===n,vis=o.visited?o.visited.indexOf(n)>=0:true;
    s+='<g'+(o.click?' data-ph="'+n+'" style="cursor:pointer"':'')+(vis?'':' opacity=".4"')+'><rect class="'+(cur||sel||(o.visited&&vis)?'hl':'bx')+'" x="'+(c[0]-hw)+'" y="'+(c[1]-23)+'" width="'+(2*hw)+'" height="46" rx="8"'+(cur?' style="stroke-width:3"':'')+'/><text x="'+c[0]+'" y="'+(c[1]+6)+'" text-anchor="middle" style="font-size:'+(N?15:16)+'px;font-weight:'+(cur||sel?700:500)+'">'+n+'</text></g>'});
  if(o.dot&&m3_MOTION)s+='<circle r="8" style="fill:var(--accent)"><animateMotion dur="0.9s" fill="freeze" path="'+o.dot+'"/></circle>';
  return s+'</g></svg>'}

/* ---------- DL calculators (exact, used by the tutor and the widgets) ---------- */
var m3_SNAME={'00':'RR','10':'RNR','01':'REJ','11':'SREJ'},m3_SCODE={RR:'00',RNR:'10',REJ:'01',SREJ:'11'};
function m3_int(v,lo,hi,name){var n=Number(v);if(v===''||v==null||!isFinite(n)||Math.floor(n)!==n||n<lo||n>hi)throw new Error(name+' must be a whole number from '+lo+' to '+hi);return n}
DL.hdlcctl=function(a){
  var raw=a&&typeof a==='object'?a.bits:a,b=String(raw==null?'':raw).replace(/[\s_]/g,'');
  if(!/^[01]{8}$/.test(b))throw new Error('bits must be exactly 8 binary digits, first bit on the left, e.g. "00101110"');
  var pf=+b[4],prev=function(n){return (n+7)%8};
  if(b[0]==='0'){var ns=parseInt(b.slice(1,4),2),nr=parseInt(b.slice(5),2);
    return {type:'I',spaced:'0 '+b.slice(1,4)+' '+b[4]+' '+b.slice(5),ns:ns,pf:pf,nr:nr,meaning:'I-frame: carries user data as frame number '+ns+'; piggybacked ACK says frames up to '+prev(nr)+' received, '+nr+' expected next'}}
  if(b[1]==='0'){var code=b.slice(2,4),nm=m3_SNAME[code],r=parseInt(b.slice(5),2);
    var mean={RR:'ACK: frames up to '+prev(r)+' received, send '+r+' next',RNR:'ACK: frames up to '+prev(r)+' received, but the receiver is busy, so the sender must slow down',REJ:'NAK: resend from frame '+r+' (that frame and all after it)',SREJ:'NAK for one frame only: resend frame '+r}[nm];
    return {type:'S',spaced:'1 0 '+code+' '+b[4]+' '+b.slice(5),code:code,name:nm,pf:pf,nr:r,meaning:'S-frame '+nm+': '+mean}}
  return {type:'U',spaced:'1 1 '+b.slice(2,4)+' '+b[4]+' '+b.slice(5),code:b.slice(2,4)+' '+b.slice(5),pf:pf,meaning:'U-frame: manages the link, for example opening or closing it; the 5 code bits name the command (e.g. SABM, UA, DISC). The slides do not list the code values.'};
};
DL.hdlcctl.doc='{bits:"00101110"} (8 bits, first bit on the left) -> {type I/S/U, spaced, ns, pf, nr, code, name (RR/RNR/REJ/SREJ), meaning}';
DL.hdlcenc=function(a){
  if(!a||typeof a!=='object')throw new Error('pass {type:"I",ns,pf,nr} or {type:"S",name:"RR|RNR|REJ|SREJ",pf,nr} or {type:"U",code:"5 bits",pf}');
  var t=String(a.type||'').toUpperCase(),pf=a.pf==null?0:m3_int(a.pf,0,1,'pf'),b3=function(n){return ('00'+n.toString(2)).slice(-3)},bits;
  if(t==='I'){var ns=m3_int(a.ns,0,7,'ns'),nr=m3_int(a.nr,0,7,'nr');bits='0'+b3(ns)+pf+b3(nr)}
  else if(t==='S'){var code=a.code!=null?String(a.code):m3_SCODE[String(a.name||'').toUpperCase()];if(!/^[01]{2}$/.test(code||''))throw new Error('S-frame needs name RR, RNR, REJ or SREJ (or a 2-bit code)');bits='10'+code+pf+b3(m3_int(a.nr,0,7,'nr'))}
  else if(t==='U'){var c=String(a.code||'').replace(/\s/g,'');if(!/^[01]{5}$/.test(c))throw new Error('U-frame needs code: 5 bits');bits='11'+c.slice(0,2)+pf+c.slice(2)}
  else throw new Error('type must be I, S or U');
  var d=DL.hdlcctl({bits:bits});return {bits:bits,spaced:d.spaced,decoded:d};
};
DL.hdlcenc.doc='{type:"I",ns,pf,nr} | {type:"S",name:"RR"|"RNR"|"REJ"|"SREJ",pf,nr} | {type:"U",code:"11100",pf} -> {bits, spaced, decoded}';
DL.hdlcreply=function(a){
  if(!a||typeof a!=='object')throw new Error('pass {first, count, mode:"ok"|"busy"|"rej"|"srej", bad}');
  var first=m3_int(a.first,0,7,'first'),count=m3_int(a.count,1,7,'count'),mode=String(a.mode||(a.bad!=null?'rej':'ok')).toLowerCase();
  var sent=[];for(var j=0;j<count;j++)sent.push((first+j)%8);
  if(mode==='ok'||mode==='busy'){var nr=(first+count)%8;return {sent:sent,reply:mode==='ok'?'RR':'RNR',nr:nr,control:DL.hdlcenc({type:'S',name:mode==='ok'?'RR':'RNR',nr:nr}).spaced,resend:[],note:'N(R) = next expected = last received + 1, mod 8'}}
  if(mode!=='rej'&&mode!=='srej')throw new Error('mode must be ok, busy, rej or srej');
  var bad=m3_int(a.bad,0,7,'bad'),pos=sent.indexOf(bad);if(pos<0)throw new Error('bad must be one of the sent numbers: '+sent.join(', '));
  return {sent:sent,reply:mode==='rej'?'REJ':'SREJ',nr:bad,control:DL.hdlcenc({type:'S',name:mode==='rej'?'REJ':'SREJ',nr:bad}).spaced,resend:mode==='rej'?sent.slice(pos):[bad],note:mode==='rej'?'REJ: resend from N(R), the bad frame and everything after it':'SREJ: resend only frame N(R)'};
};
DL.hdlcreply.doc='{first:N(S) of first frame, count, mode:"ok"|"busy"|"rej"|"srej", bad:N(S) of the frame that failed (rej/srej)} -> {sent, reply (RR/RNR/REJ/SREJ), nr, control bits, resend}';
DL.pppsize=function(a){
  if(!a||typeof a!=='object')throw new Error('pass {payload:bytes, special:flag-or-escape bytes in payload, protocol:1|2, fcs:2|4}');
  var p=m3_int(a.payload,0,1500,'payload (bytes, default maximum 1500)'),k=a.special==null?0:m3_int(a.special,0,p,'special'),pr=a.protocol==null?2:+a.protocol,f=a.fcs==null?2:+a.fcs;
  if(pr!==1&&pr!==2)throw new Error('protocol must be 1 or 2 bytes');if(f!==2&&f!==4)throw new Error('fcs must be 2 or 4 bytes');
  var tot=1+1+1+pr+p+k+f+1;
  return {fields:{flag:1,address:1,control:1,protocol:pr,payload_stuffed:p+k,fcs:f,closing_flag:1},escape_bytes_added:k,total_bytes:tot,overhead_bytes:tot-p,working:'1 + 1 + 1 + '+pr+' + ('+p+' + '+k+') + '+f+' + 1 = '+tot};
};
DL.pppsize.doc='{payload:bytes (0-1500), special:number of payload bytes equal to flag 01111110 or escape 01111101, protocol:1|2 (default 2), fcs:2|4 (default 2)} -> {fields, escape_bytes_added, total_bytes, overhead_bytes, working}';
var m3_PROTO=[['0xC021','LCP','Establish, maintain, configure and terminate the link','Establish and Terminate'],['0xC023','PAP','Authentication with a password (an AP)','Authenticate'],['0xC223','CHAP','Authentication by challenge and response (an AP)','Authenticate'],['0x8021','IPCP','Configure the link for IP (an NCP)','Network'],['0x0021','IP data','User data from the network layer','Open'],['0x003D','Multilink fragment','A piece of a logical PPP frame','Open (multilink)']];
DL.pppproto=function(a){
  var v=a&&typeof a==='object'?(a.value||a.name):a;if(!v)throw new Error('pass {value:"0xC021"} or {name:"CHAP"}');
  var s=String(v).trim().toUpperCase().replace(/^0X/,'');
  var r=m3_PROTO.filter(function(x){return x[0].slice(2).toUpperCase()===s||x[1].toUpperCase()===s||(s==='IP'&&x[1]==='IP data')||(s==='MULTILINK'&&x[0]==='0x003D')})[0];
  if(!r)throw new Error('unknown: the slides list 0xC021 LCP, 0xC023 PAP, 0xC223 CHAP, 0x8021 IPCP, 0x0021 IP, 0x003D multilink');
  return {value:r[0],protocol:r[1],role:r[2],phase:r[3]};
};
DL.pppproto.doc='{value:"0xC223"} or {name:"IPCP"} -> {value, protocol, role, phase} (slide table)';
DL.pppphases=function(a){
  var au=String(a&&a.auth||'none').toLowerCase(),ok=!(a&&a.ok===false);
  if(['none','pap','chap'].indexOf(au)<0)throw new Error('auth must be none, pap or chap');
  var P=[{phase:'Dead',carries:'no carrier',protocol:'none'},{phase:'Establish',carries:'LCP negotiation',protocol:'0xC021'}];
  if(au!=='none')P.push({phase:'Authenticate',carries:au.toUpperCase()+(ok?' login accepted':' login rejected'),protocol:au==='pap'?'0xC023':'0xC223'});
  if(au==='none'||ok)P.push({phase:'Network',carries:'IPCP gets an IP address',protocol:'0x8021'},{phase:'Open',carries:'IP data',protocol:'0x0021'});
  P.push({phase:'Terminate',carries:'LCP terminate',protocol:'0xC021'},{phase:'Dead',carries:'carrier dropped',protocol:'none'});
  var seen=P.map(function(x){return x.phase}),never=['Authenticate','Network','Open'].filter(function(n){return seen.indexOf(n)<0});
  return {phases:P,never_reached:never,note:au!=='none'&&!ok?'failed login goes Authenticate -> Terminate (slide C2)':au==='none'?'no authentication: Establish -> Network (dashed arrow)':''};
};
DL.pppphases.doc='{auth:"none"|"pap"|"chap", ok:true|false} -> {phases:[{phase, carries, protocol field}], never_reached}';

/* ---------- control field decoder widget ---------- */
function m3_ctlSvg(bits){
  var d=DL.hdlcctl({bits:bits}),W=60,X0=20,s='<svg viewBox="0 0 520 150" role="img" aria-label="Control field '+d.spaced+' decoded as '+d.type+'-frame"><g font-size="14">';
  var groups=d.type==='I'?[[0,1,'I'],[1,3,'N(S) = '+d.ns],[4,1,'P/F'],[5,3,'N(R) = '+d.nr]]:d.type==='S'?[[0,2,'S'],[2,2,d.name],[4,1,'P/F'],[5,3,'N(R) = '+d.nr]]:[[0,2,'U'],[2,2,'code'],[4,1,'P/F'],[5,3,'code']];
  for(var b=0;b<8;b++){var x=X0+b*W,typ=(d.type==='I'&&b===0)||(d.type!=='I'&&b<2);
    s+='<g data-bit="'+b+'" style="cursor:pointer"><rect class="'+(typ?'hl':'bx')+'" x="'+x+'" y="14" width="'+(W-6)+'" height="50" rx="6"/><text x="'+(x+(W-6)/2)+'" y="48" text-anchor="middle" class="mono" style="font-size:24px;font-weight:700">'+bits[b]+'</text></g>'}
  groups.forEach(function(g){var x1=X0+g[0]*W,x2=X0+(g[0]+g[1])*W-6;s+='<path d="M'+x1+' 76v6H'+x2+'v-6" style="fill:none;stroke:var(--muted);stroke-width:1.5"/><text x="'+((x1+x2)/2)+'" y="104" text-anchor="middle" style="font-weight:700">'+g[2]+'</text>'});
  s+='<text x="'+(X0+4*W+(W-6)/2)+'" y="126" text-anchor="middle" style="fill:var(--muted)">'+d.pf+'</text>';
  return s+'</g></svg>';
}
function m3_ctlWidget(host){
  var bits='00101110';
  host.innerHTML='<div class="ctl" style="margin-top:0"><label class="lbl" for="m3-ctl-in">8 bits</label><input id="m3-ctl-in" class="in mono" maxlength="11" autocomplete="off" spellcheck="false" style="max-width:170px" inputmode="numeric"><span class="muted" style="font-size:14px">or tap a bit to flip it</span></div>'+
   '<div class="dg" data-o style="margin-top:10px"></div><p class="note" data-n></p>';
  var inp=host.querySelector('input'),o=host.querySelector('[data-o]'),n=host.querySelector('[data-n]');
  function draw(fromInput){if(!fromInput)inp.value=bits;o.innerHTML=m3_ctlSvg(bits);var d=DL.hdlcctl({bits:bits});
    var why=d.type==='I'?'The first bit is <b>0</b>, so it\'s an <b>I-frame</b>. N(S) = <b>'+d.ns+'</b>: this is data frame '+d.ns+'. P/F = '+d.pf+'. N(R) = <b>'+d.nr+'</b>: the piggybacked ACK says frames up to '+((d.nr+7)%8)+' arrived, '+d.nr+' is next.':
      d.type==='S'?'The first bits are <b>10</b>, so it\'s an <b>S-frame</b>. Code '+d.code+' = <b>'+d.name+'</b>. P/F = '+d.pf+'. N(R) = <b>'+d.nr+'</b>. '+d.meaning.replace(/^S-frame \w+: /,'')+'.':
      'The first bits are <b>11</b>, so it\'s a <b>U-frame</b>, which manages the link, for example opening or closing it. Its code bits ('+d.code+') name a command such as SABM, UA or DISC. Your slides don\'t list which code is which, so the decoder stops here. P/F = '+d.pf+'.';
    n.innerHTML=why;o.querySelectorAll('[data-bit]').forEach(function(g){g.onclick=function(){var k=+g.dataset.bit;bits=bits.slice(0,k)+(bits[k]==='0'?'1':'0')+bits.slice(k+1);draw()}})}
  inp.oninput=function(){var v=inp.value.replace(/[\s_]/g,'');if(/^[01]{8}$/.test(v)){bits=v;draw(true)}else n.innerHTML='<span class="muted">Type exactly 8 bits (0 or 1). Spaces are fine.</span>'};
  host.querySelectorAll('[data-p]').forEach(function(b){b.onclick=function(){bits=b.dataset.p;draw()}});draw();
}

/* ---------- drills: pure generators/checkers in m3_DR, drawing in m3_drill* ---------- */
var m3_DR={rnd:function(n){return Math.floor(Math.random()*n)},pick:function(a){return a[Math.floor(Math.random()*a.length)]},
  b3:function(n){return ('00'+n.toString(2)).slice(-3)},
  V:function(ok){return ok?'<span class="ok-t">Right.</span> ':'<span class="no-t">Not quite.</span> '}};
/* router B replies */
m3_DR.nr={
  gen:function(){var first=m3_DR.rnd(8),count=2+m3_DR.rnd(3),mode=m3_DR.pick(['ok','busy','rej','srej','ok','rej']);
    if(Math.random()<.35)first=8-1-m3_DR.rnd(Math.min(count,3));/* lean towards the wrap */
    var p={first:first,count:count,mode:mode},sent=[];for(var j=0;j<count;j++)sent.push((first+j)%8);p.sent=sent;
    if(mode==='rej'||mode==='srej')p.bad=sent[m3_DR.rnd(count)];
    p.res=DL.hdlcreply({first:first,count:count,mode:mode,bad:p.bad});
    var sit={ok:'All of them pass the CRC check, and B has room for more.',busy:'All of them pass the CRC check, but B\'s buffer is now full and A must hold off for a while.',
      rej:'Frame <b>'+p.bad+'</b> fails the CRC check. B discards anything that came after it and wants A to go back to that frame.',
      srej:'Frame <b>'+p.bad+'</b> fails the CRC check. B keeps the good frames that came after it and wants only that one frame again.'}[mode];
    p.text='<p>A sends I-frames with N(S) = <b>'+sent.join(', ')+'</b>. '+sit+'</p><p>B answers with an S-frame. Which one, and what is its N(R)?</p>';return p},
  working:function(p){var r=p.res;return 'Sent: '+r.sent.join(', ')+'. '+(r.reply==='RR'||r.reply==='RNR'?'Last good frame = '+r.sent[r.sent.length-1]+', so N(R) = next expected = '+(r.sent[r.sent.length-1]+1)+(r.sent[r.sent.length-1]===7?' → wraps to 0':'')+' (mod 8).':'N(R) points at the bad frame itself: '+r.nr+'.')+
    '<br>B sends <b>'+r.reply+', N(R) = '+r.nr+'</b>, control field <code>'+r.control+'</code> (with P/F = 0).'+(r.resend.length?'<br>A then resends: <b>'+r.resend.join(', ')+'</b>.':r.reply==='RNR'?'<br>A waits before sending more.':'<br>A carries on with frame '+r.nr+'.')},
  check:function(p,name,nrRaw){var r=p.res,nr=String(nrRaw).trim(),okN=name===r.reply,okR=nr===String(r.nr),msg=[];
    if(!name)msg.push('Pick the S-frame type.');else if(!okN){msg.push({RR:'RR is a plain ACK.',RNR:'RNR is an ACK that also says "I\'m busy".',REJ:'REJ asks A to go back and resend from N(R).',SREJ:'SREJ asks for just one frame.'}[name]+' That doesn\'t fit what B wants here.')}
    if(nr==='')msg.push('Type N(R).');
    else if(!okR){var last=r.sent[r.sent.length-1],n=+nr;
      if((r.reply==='RR'||r.reply==='RNR')&&n===last)msg.push('N(R) is the <b>next</b> frame expected, one more than the last good one.');
      else if((r.reply==='RR'||r.reply==='RNR')&&n===last+1&&last===7)msg.push('N(R) has only 3 bits, so after 7 it wraps to 0.');
      else if((r.reply==='REJ'||r.reply==='SREJ')&&n===(p.bad+1)%8)msg.push('For REJ and SREJ, N(R) names the bad frame itself.');
      else msg.push('N(R) isn\'t right yet.')}
    var ok=okN&&okR;return {ok:ok,html:m3_DR.V(ok)+msg.join(' ')+'<br>'+this.working(p)}}
};
function m3_drillNr(host){
  host.innerHTML='<div data-q></div><div class="ctl" style="margin-top:12px"><button data-new>New problem</button></div>';var q=host.querySelector('[data-q]');
  function show(){var p=m3_DR.nr.gen(),name='';
    q.innerHTML='<div class="body">'+p.text+'</div><div class="choice">'+['RR','RNR','REJ','SREJ'].map(function(n){return '<button data-n="'+n+'" aria-pressed="false">'+n+'</button>'}).join('')+'</div><div class="ctl" style="margin-top:10px"><label class="lbl">N(R)</label><input class="in" data-r inputmode="numeric" autocomplete="off" style="max-width:110px"><button data-chk>Check</button><button data-show class="ghost">Show working</button></div><div class="note" data-fb style="margin-top:10px"></div>';
    var fb=q.querySelector('[data-fb]'),inp=q.querySelector('[data-r]');
    q.querySelectorAll('[data-n]').forEach(function(b){b.onclick=function(){name=b.dataset.n;q.querySelectorAll('[data-n]').forEach(function(c){var on=c===b;c.setAttribute('aria-pressed',on);c.style.fontWeight=on?'700':'';c.style.borderColor=on?'var(--accent)':''})}});
    function chk(){fb.innerHTML=m3_DR.nr.check(p,name,inp.value).html}
    q.querySelector('[data-chk]').onclick=chk;inp.onkeydown=function(e){if(e.key==='Enter')chk()};
    q.querySelector('[data-show]').onclick=function(){fb.innerHTML='<b>Working</b><br>'+m3_DR.nr.working(p)}}
  host.querySelector('[data-new]').onclick=show;show();
}
/* decode / build control fields */
m3_DR.ctl={
  gen:function(mode){var r=Math.random(),t=r<.45?'I':r<.9?'S':'U',p={mode:mode,type:t,pf:m3_DR.rnd(2)};
    if(mode==='build'&&t==='U')t=p.type=Math.random()<.5?'I':'S';
    if(t==='I'){p.ns=m3_DR.rnd(8);p.nr=m3_DR.rnd(8);if(p.ns===p.nr)p.nr=(p.nr+3)%8;p.bits=DL.hdlcenc({type:'I',ns:p.ns,pf:p.pf,nr:p.nr}).bits}
    else if(t==='S'){p.name=m3_DR.pick(['RR','RNR','REJ','SREJ']);p.nr=m3_DR.rnd(8);p.bits=DL.hdlcenc({type:'S',name:p.name,pf:p.pf,nr:p.nr}).bits}
    else{p.bits='11'+m3_DR.pick(['11','00'])+p.pf+m3_DR.pick(['100','110','010','001']);}
    p.d=DL.hdlcctl({bits:p.bits});
    p.desc=t==='I'?'An <b>I-frame</b> with N(S) = <b>'+p.ns+'</b>, P/F = <b>'+p.pf+'</b>, N(R) = <b>'+p.nr+'</b>':t==='S'?'An <b>S-frame '+p.name+'</b> with P/F = <b>'+p.pf+'</b> and N(R) = <b>'+p.nr+'</b>':'';
    return p},
  checkBuild:function(p,raw){var v=String(raw).replace(/[\s_]/g,'');
    if(!/^[01]{8}$/.test(v))return {ok:false,html:'<span class="no-t">Not yet.</span> Type exactly 8 bits.'};
    if(v===p.bits)return {ok:true,html:m3_DR.V(true)+'<code>'+p.d.spaced+'</code>'};
    var m=[];
    if(p.type==='I'&&v[0]!=='0')m.push('An I-frame starts with <b>0</b>.');
    if(p.type==='S'&&v.slice(0,2)!=='10')m.push('An S-frame starts with <b>10</b>.');
    if(p.type==='S'&&v.slice(0,2)==='10'&&v.slice(2,4)!==m3_SCODE[p.name])m.push('Code bits: '+p.name+' is <b>'+m3_SCODE[p.name]+'</b>'+(v.slice(2,4)===m3_SCODE[p.name].split('').reverse().join('')?' (you have them swapped; RNR is 10 and REJ is 01)':'')+'.');
    if(p.type==='I'&&v[0]==='0'&&v.slice(1,4)===m3_DR.b3(p.nr)&&v.slice(5)===m3_DR.b3(p.ns))m.push('N(S) and N(R) are swapped: N(S) comes first.');
    if(v[4]!==String(p.pf))m.push('Bit 5 is P/F.');
    if(p.type==='I'&&v.slice(1,4)!==m3_DR.b3(p.ns)&&!m.length)m.push('N(S) = '+p.ns+' is '+m3_DR.b3(p.ns)+' in 3 bits.');
    if(v.slice(5)!==m3_DR.b3(p.nr)&&!/swapped: N/.test(m.join()))m.push('N(R) = '+p.nr+' is '+m3_DR.b3(p.nr)+' in 3 bits.');
    if(!m.length)m.push('Check each number in 3-bit binary, first bit on the left.');
    return {ok:false,html:'<span class="no-t">Not quite.</span> '+m.join(' ')+' Answer: <code>'+p.d.spaced+'</code>'}},
  checkDecode:function(p,f){var d=p.d,bad=[];
    var n=function(x){return String(x==null?'':x).trim()};
    if(d.type==='I'){if(n(f.ns)!==String(d.ns))bad.push('N(S) is bits 2 to 4: '+p.bits.slice(1,4)+' = '+d.ns+'.');if(n(f.nr)!==String(d.nr))bad.push('N(R) is bits 6 to 8: '+p.bits.slice(5)+' = '+d.nr+'.')}
    if(d.type==='S'){if(f.name!==d.name)bad.push('Code '+d.code+' is '+d.name+' (00 RR, 10 RNR, 01 REJ, 11 SREJ).');if(n(f.nr)!==String(d.nr))bad.push('N(R) is bits 6 to 8: '+p.bits.slice(5)+' = '+d.nr+'.')}
    if(n(f.pf)!==String(d.pf))bad.push('P/F is bit 5: '+d.pf+'.');
    return {ok:!bad.length,html:m3_DR.V(!bad.length)+(bad.join(' ')||d.meaning+'.')}}
};
function m3_drillCtl(host){
  var mode='decode';
  host.innerHTML='<div class="ctl"><span class="lbl">Direction</span><button data-m="decode">Decode</button><button data-m="build">Build</button></div><div data-q style="margin-top:12px"></div><div class="ctl" style="margin-top:12px"><button data-new>New problem</button></div>';
  var q=host.querySelector('[data-q]');
  function show(){host.querySelectorAll('[data-m]').forEach(function(b){var on=b.dataset.m===mode;b.setAttribute('aria-pressed',on);b.style.fontWeight=on?'700':''});
    var p=m3_DR.ctl.gen(mode);
    if(mode==='build'){q.innerHTML='<div class="body"><p>Write the 8-bit control field for: '+p.desc+'.</p></div><div class="ctl tc"><input class="in mono" data-b maxlength="11" autocomplete="off" spellcheck="false" inputmode="numeric" style="max-width:170px" placeholder="8 bits"><button data-chk>Check</button></div><p class="note" data-fb></p>';
      var inp=q.querySelector('[data-b]'),fb=q.querySelector('[data-fb]');var c=function(){fb.innerHTML=m3_DR.ctl.checkBuild(p,inp.value).html};q.querySelector('[data-chk]').onclick=c;inp.onkeydown=function(e){if(e.key==='Enter')c()};return}
    q.innerHTML='<div class="body"><p>Control field <code style="font-size:20px">'+p.bits.split('').join(' ')+'</code> (first bit on the left). What type is it?</p></div><div class="choice">'+['I','S','U'].map(function(t){return '<button data-t="'+t+'">'+t+'-frame</button>'}).join('')+'</div><div data-s2></div>';
    var s2=q.querySelector('[data-s2]');
    q.querySelectorAll('[data-t]').forEach(function(b){b.onclick=function(){var ok=b.dataset.t===p.type;
      q.querySelectorAll('[data-t]').forEach(function(c){c.disabled=true;if(c.dataset.t===p.type)c.classList.add('right');else if(c===b)c.classList.add('wrong')});
      var lead=(ok?'<span class="ok-t">Right.</span> ':'<span class="no-t">Not quite.</span> ')+(p.type==='I'?'First bit 0 means I-frame.':p.type==='S'?'First bits 10 mean S-frame.':'First bits 11 mean U-frame.');
      var fields=p.type==='I'?[['ns','N(S)'],['pf','P/F'],['nr','N(R)']]:p.type==='S'?[['pf','P/F'],['nr','N(R)']]:[['pf','P/F']];
      s2.innerHTML='<p class="note">'+lead+(p.type==='U'?' The slides don\'t list U-frame codes, so just read P/F.':' Now read the fields.')+'</p>'+(p.type==='S'?'<div class="ctl" style="margin-top:8px"><label class="lbl" style="min-width:80px">Name</label><select class="in" data-f="name"><option value="">choose</option><option>RR</option><option>RNR</option><option>REJ</option><option>SREJ</option></select></div>':'')+
        fields.map(function(f){return '<div class="ctl" style="margin-top:8px"><label class="lbl" style="min-width:80px">'+f[1]+'</label><input class="in" data-f="'+f[0]+'" inputmode="numeric" autocomplete="off" style="max-width:110px"></div>'}).join('')+'<div class="ctl" style="margin-top:10px"><button data-chk>Check</button></div><p class="note" data-fb></p>';
      s2.querySelector('[data-chk]').onclick=function(){var f={};s2.querySelectorAll('[data-f]').forEach(function(i){f[i.dataset.f]=i.value});s2.querySelector('[data-fb]').innerHTML=m3_DR.ctl.checkDecode(p,f).html}}})}
  host.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){mode=b.dataset.m;show()}});
  host.querySelector('[data-new]').onclick=show;show();
}
/* PPP frame size */
m3_DR.ppp={
  gen:function(){var p={payload:m3_DR.pick([40,64,100,128,200,256,500,576,1000,1200,1500]),special:m3_DR.rnd(5),protocol:Math.random()<.75?2:1,fcs:Math.random()<.6?2:4};
    if(p.payload===1500&&p.special)p.payload=1496;
    var fl=m3_DR.rnd(p.special+1),es=p.special-fl;p.fl=fl;p.es=es;p.r=DL.pppsize(p);
    p.text='<p>A PPP frame carries a <b>'+p.payload+'-byte</b> payload. Inside the payload, <b>'+fl+'</b> byte'+(fl===1?' is':'s are')+' 01111110 and <b>'+es+'</b> byte'+(es===1?' is':'s are')+' 01111101. The protocol field is <b>'+p.protocol+' byte'+(p.protocol>1?'s':'')+'</b> and the FCS is <b>'+p.fcs+' bytes</b>.</p><p>How many escape bytes are added, and how many bytes is the whole frame, flags included?</p>';return p},
  working:function(p){return 'Escape bytes: one before each of the '+p.fl+' flag-like and '+p.es+' escape-like bytes = <b>'+p.special+'</b>.<br>Frame = flag + address + control + protocol + stuffed payload + FCS + flag<br>= '+p.r.working.replace(/ = \d+$/,'')+' = <b>'+p.r.total_bytes+' bytes</b>'},
  check:function(p,e,t){var E=String(e).trim(),T=String(t).trim(),okE=E===String(p.special),okT=T===String(p.r.total_bytes),m=[];
    if(!okE)m.push(+E===p.fl?'Escape bytes: the escape byte itself needs escaping too.':'Escape bytes: one for every flag-like or escape-like byte.');
    if(!okT){var n=+T,tot=p.r.total_bytes;
      if(n===tot-p.special)m.push('Total: you left out the escape bytes added by stuffing.');
      else if(n===tot-1)m.push('Total: one byte short. Two flags, one at each end?');
      else if(n===tot-2)m.push('Total: two bytes short. Did you count address (FF) and control (03)?');
      else if(n===p.payload)m.push('Total: that\'s only the payload. Add every header and trailer field.');
      else m.push('Total: not right yet.')}
    var ok=okE&&okT;return {ok:ok,html:m3_DR.V(ok)+m.join(' ')+'<br>'+this.working(p)}}
};
function m3_drillPpp(host){
  host.innerHTML='<div data-q></div><div class="ctl" style="margin-top:12px"><button data-new>New problem</button></div>';var q=host.querySelector('[data-q]');
  function show(){var p=m3_DR.ppp.gen();
    q.innerHTML='<div class="body">'+p.text+'</div><div class="ctl" style="margin-top:10px"><label class="lbl" style="min-width:130px">Escape bytes</label><input class="in" data-e inputmode="numeric" autocomplete="off" style="max-width:120px"></div><div class="ctl" style="margin-top:8px"><label class="lbl" style="min-width:130px">Frame bytes</label><input class="in" data-t inputmode="numeric" autocomplete="off" style="max-width:120px"></div><div class="ctl" style="margin-top:10px"><button data-chk>Check</button><button data-show class="ghost">Show working</button></div><div class="note" data-fb style="margin-top:10px"></div>';
    var fb=q.querySelector('[data-fb]');function c(){fb.innerHTML=m3_DR.ppp.check(p,q.querySelector('[data-e]').value,q.querySelector('[data-t]').value).html}
    q.querySelector('[data-chk]').onclick=c;q.querySelectorAll('input').forEach(function(i){i.onkeydown=function(e){if(e.key==='Enter')c()}});
    q.querySelector('[data-show]').onclick=function(){fb.innerHTML='<b>Working</b><br>'+m3_DR.ppp.working(p)}}
  host.querySelector('[data-new]').onclick=show;show();
}
/* protocol field drill */
m3_DR.proto={
  gen:function(last){var k;do{k=m3_DR.rnd(m3_PROTO.length)}while(k===last&&m3_PROTO.length>1);var r=m3_PROTO[k],kind=m3_DR.pick(['v2n','n2v','role']);
    var others=m3_PROTO.filter(function(x){return x!==r});others.sort(function(){return Math.random()-.5});var opts=[r].concat(others.slice(0,3)).sort(function(){return Math.random()-.5});
    var col=kind==='n2v'?0:1;
    return {k:k,kind:kind,q:kind==='v2n'?'A PPP frame has protocol field <b class="mono">'+r[0]+'</b>. What does its payload belong to?':kind==='n2v'?'Which protocol field value marks a <b>'+r[1]+'</b> payload?':'Which protocol does this job: <b>'+r[2].toLowerCase()+'</b>?',
      o:opts.map(function(x){return x[col]}),a:opts.indexOf(r),why:'<b>'+r[0]+'</b> is <b>'+r[1]+'</b>: '+r[2].charAt(0).toLowerCase()+r[2].slice(1)+'. It shows up in the '+r[3]+' phase'+(r[3].indexOf(' and ')>0?'s':'')+'.'}}
};
function m3_drillProto(host){
  var last=-1,got=0,n=0;host.innerHTML='<div data-q></div><div class="ctl" style="margin-top:12px"><button data-new>New question</button><span class="muted" data-sc></span></div>';var a=host.querySelector('[data-q]');
  function show(){var q=m3_DR.proto.gen(last);last=q.k;
    a.innerHTML='<div class="body"><p>'+q.q+'</p></div><div class="choice">'+q.o.map(function(o,j){return '<button data-j="'+j+'"'+(o.charAt(0)==='0'?' class="mono"':'')+'>'+o+'</button>'}).join('')+'</div><p class="note" data-fb></p>';
    a.querySelectorAll('[data-j]').forEach(function(b){b.onclick=function(){var ok=+b.dataset.j===q.a;n++;if(ok)got++;a.querySelectorAll('[data-j]').forEach(function(c){c.disabled=true;if(+c.dataset.j===q.a)c.classList.add('right');else if(c===b)c.classList.add('wrong')});
      a.querySelector('[data-fb]').innerHTML=m3_DR.V(ok)+q.why;host.querySelector('[data-sc]').textContent=got+' of '+n+' right'}})}
  host.querySelector('[data-new]').onclick=show;show();
}

/* ---------- phases explainer (tap a phase) ---------- */
var m3_PHTXT={Dead:'<b>Dead.</b> No carrier, so there is no physical connection and no PPP frames at all. Leaves when a <b>carrier is detected</b>.',
 Establish:'<b>Establish.</b> The two ends negotiate options with <b>LCP (0xC021)</b>: frame size, and whether and how to log in. Leaves when the <b>options are agreed</b>: to Authenticate, or straight to Network if no authentication was agreed.',
 Authenticate:'<b>Authenticate.</b> Optional. The user proves who it is with <b>PAP (0xC023)</b> or <b>CHAP (0xC223)</b>. Leaves for Network when <b>authentication is successful</b>.',
 Network:'<b>Network.</b> An NCP configures the network layer, for IP that\'s <b>IPCP (0x8021)</b>, which can hand out an IP address. Leaves for Open after the <b>network-layer configuration</b>.',
 Open:'<b>Open.</b> The only phase where user data flows, for example IP packets with protocol field <b>0x0021</b>. Leaves for Terminate when the user is <b>done</b>.',
 Terminate:'<b>Terminate.</b> LCP (0xC021) closes the link with terminate messages. Leaves for Dead when the <b>carrier is dropped</b>.'};

/* ---------- PAP vs CHAP eavesdropper ---------- */
function m3_toyF(ch,pw){var h=2166136261;var s=ch+':'+pw;for(var j=0;j<s.length;j++){h^=s.charCodeAt(j);h=Math.imul(h,16777619)>>>0}return ('0000000'+h.toString(16)).slice(-8)}
function m3_auth(host){
  var mode='pap',run=null;
  host.innerHTML='<div class="ctl"><span class="lbl">Method</span><button data-m="pap">PAP</button><button data-m="chap">CHAP</button></div><div class="ctl" style="margin-top:8px"><label class="lbl" for="m3-pw">Password</label><input id="m3-pw" class="in mono" value="falcon7" autocomplete="off" spellcheck="false" style="max-width:170px"><button data-go class="go">Log in</button></div><div data-o style="margin-top:10px"></div>';
  var o=host.querySelector('[data-o]');
  function draw(){host.querySelectorAll('[data-m]').forEach(function(b){var on=b.dataset.m===mode;b.setAttribute('aria-pressed',on);b.style.fontWeight=on?'700':''});
    if(!run){o.innerHTML='<p class="note">Press <b>Log in</b> to see what crosses the link.</p>';return}
    var rows,note;
    if(run.mode==='pap'){rows=[{d:'r',t:'PAP: ID user01, password '+esc(run.pw)},{d:'l',t:'PAP: accepted'}];note=['ID: user01','Password: <b>'+esc(run.pw)+'</b>']}
    else{rows=[{d:'l',t:'CHAP: Challenge '+run.ch},{d:'r',t:'CHAP: Response '+m3_toyF(run.ch,run.pw)},{d:'l',t:'CHAP: Success'}];note=['Challenge: '+run.ch,'Response: '+m3_toyF(run.ch,run.pw),'Password: <span class="muted">never seen</span>']}
    var h=m3_seq(rows,rows.length-1,{L:'User',R:'System'})+'<div class="box" style="margin-top:10px"><span class="lbl">Eavesdropper\'s notebook</span><p class="mono" style="margin-top:6px">'+note.join('<br>')+'</p></div>';
    if(run.mode==='chap')h+='<p class="muted" style="font-size:14px">The system holds the same password, computes f('+run.ch+', password) itself and compares. Here f is a toy function for the demo; the real one is one-way, so the password can\'t be worked back out of the response.</p>';
    h+='<div class="ctl" style="margin-top:10px"><button data-rp>Eavesdropper replays it later</button></div><p class="note" data-rr></p>';
    o.innerHTML=h;
    o.querySelector('[data-rp]').onclick=function(){var r=o.querySelector('[data-rr]');
      if(run.mode==='pap')r.innerHTML='<span class="no-t">Break-in.</span> The eavesdropper sends ID user01 and the copied password <b>'+esc(run.pw)+'</b>. PAP accepts, because that <b>is</b> the password.';
      else{var c2;do{c2=String(1000+m3_DR.rnd(9000))}while(c2===run.ch);r.innerHTML='<span class="ok-t">Blocked.</span> The system sends a <b>new</b> challenge, '+c2+'. The right answer would be '+m3_toyF(c2,run.pw)+', but all the eavesdropper has is the old response '+m3_toyF(run.ch,run.pw)+'. It doesn\'t match, so the login is denied.'}}}
  host.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){mode=b.dataset.m;run=null;draw()}});
  host.querySelector('[data-go]').onclick=function(){var pw=host.querySelector('#m3-pw').value.trim()||'falcon7';run={mode:mode,pw:pw,ch:String(1000+m3_DR.rnd(9000))};draw()};
  draw();
}


/* ---------- centerpiece: drive a PPP link ---------- */
var m3_EVT=[['carrier','Carrier detected'],['agree','Options agreed'],['authok','Authentication successful'],['authfail','Authentication failed'],['netcfg','Network-layer configuration'],['data','Send IP data'],['done','Done'],['drop','Carrier dropped']];
/* pure step: given state {ph, auth, pw} and event -> {to, edge, frames:[[dir,proto,msg]], err} */
function m3_pppStep(st,ev){
  var A=st.auth,pw=st.pw,an=A==='pap'?'PAP':'CHAP',ap=A==='pap'?'0xC023':'0xC223',lcp='0xC021';
  var term=[['r',lcp,'LCP Terminate-Request: "I\'m done."'],['l',lcp,'LCP Terminate-Ack: "OK."']];
  var ph=st.ph;
  if(ph==='Dead'){if(ev==='carrier')return {to:'Establish',edge:'Dead>Establish',frames:[],info:'The physical layer sees a carrier. No PPP frames have been sent yet.'};
    return {err:'Nothing can happen in Dead until there is a carrier, a physical connection on the line.'}}
  if(ph==='Establish'){if(ev==='agree'){var fr=[['r',lcp,'LCP Configure-Request: "1500-byte frames'+(A==='none'?', no login."':', log in with '+an+'?"')],['l',lcp,'LCP Configure-Ack: "Agreed."']];
      return A==='none'?{to:'Network',edge:'Establish>Network',frames:fr,info:'No authentication was agreed, so the dashed arrow skips Authenticate.'}:{to:'Authenticate',edge:'Establish>Authenticate',frames:fr}}
    if(ev==='authok'||ev==='authfail')return {err:'Nobody has logged in yet. First LCP has to agree the options, and the options decide whether there is a login at all.'};
    if(ev==='drop')return {err:'In this exercise the link closes through Terminate. Establish ends when the options are agreed.'};
    return {err:'The link is still being negotiated with LCP. Establish ends when both sides agree the options.'}}
  if(ph==='Authenticate'){
    if(ev==='authok'){if(pw==='wrong')return {err:'In this setup the password is wrong, so the check can\'t succeed.'};
      var f=A==='pap'?[['r',ap,'PAP: ID and password'],['l',ap,'PAP: accepted']]:[['l',ap,'CHAP Challenge: a random number'],['r',ap,'CHAP Response: f(number, password)'],['l',ap,'CHAP Success: "Welcome!"']];
      return {to:'Network',edge:'Authenticate>Network',frames:f}}
    if(ev==='authfail'){if(pw!=='wrong')return {err:'The password is right in this setup, so the check succeeds.'};
      var g=A==='pap'?[['r',ap,'PAP: ID and wrong password'],['l',ap,'PAP: denied']]:[['l',ap,'CHAP Challenge: a random number'],['r',ap,'CHAP Response: f(number, wrong password)'],['l',ap,'CHAP Failure']];
      return {to:'Terminate',edge:'Authenticate>Terminate',frames:g.concat(term),info:'A failed login goes to Terminate. The phase diagram does not draw this arrow, but the professor\'s C2 solution uses it.'}}
    return {err:'The link is waiting for the login result, successful or failed.'}}
  if(ph==='Network'){if(ev==='netcfg')return {to:'Open',edge:'Network>Open',frames:[['r','0x8021','IPCP Configure-Request: "I need an IP address."'],['l','0x8021','IPCP address offer: "Use 203.0.113.25."']]};
    if(ev==='data')return {err:'No IP address yet, so no IP packets. The network layer has to be configured (IPCP) first.'};
    return {err:'Network is where the network layer gets configured. That has to finish before anything else.'}}
  if(ph==='Open'){if(ev==='data')return {to:'Open',edge:null,frames:[['r','0x0021','IP: web request'],['l','0x0021','IP: web page']],info:'Still Open. User data only ever flows in this phase.'};
    if(ev==='done')return {to:'Terminate',edge:'Open>Terminate',frames:term};
    if(ev==='drop')return {err:'Close the link properly first: when the user is done, LCP terminates it, and then the carrier drops.'};
    return {err:'The link is already open. You can send data, or finish with Done.'}}
  if(ph==='Terminate'){if(ev==='drop')return {to:'Dead',edge:'Terminate>Dead',frames:[],info:'The carrier drops. Back to Dead.'};
    return {err:'The link is closing. The only way out of Terminate is the carrier dropping.'}}
  return {err:'unknown phase'};
}
function m3_drive(host){
  var st,fr,msg,score;
  function reset(){st={ph:'Dead',auth:st?st.auth:'chap',pw:st?st.pw:'right',path:['Dead'],edges:[],protos:[]};fr=[];msg='The link is <b>Dead</b>. Which event comes first?';score=score||[0,0]}
  host.innerHTML='<div class="ctl"><span class="lbl">Scenario</span><button data-sc="chap|right">Home router story: CHAP</button><button data-sc="pap|wrong">C2: wrong PAP password</button><button data-sc="none|right">No login</button></div>'+
   '<div class="ctl" style="margin-top:8px"><label class="lbl" for="m3-dv-a">Login</label><select id="m3-dv-a" class="in" style="max-width:140px"><option value="none">None</option><option value="pap">PAP</option><option value="chap">CHAP</option></select><label class="lbl" for="m3-dv-p">Password</label><select id="m3-dv-p" class="in" style="max-width:140px"><option value="right">Right</option><option value="wrong">Wrong</option></select></div>'+
   '<div class="dg" data-svg style="margin-top:10px"></div><p class="lbl" style="margin-top:6px">What happens next?</p><div class="choice" data-ev></div><p class="note" data-msg></p><div data-fr></div><p class="muted" data-path style="font-size:14px"></p>';
  var selA=host.querySelector('#m3-dv-a'),selP=host.querySelector('#m3-dv-p');
  function draw(){selA.value=st.auth;selP.value=st.pw;selP.disabled=st.auth==='none';
    host.querySelector('[data-svg]').innerHTML=m3_phSvg({cur:st.ph,edges:st.edges,fail:true,nar:m3_narrow(host)});
    host.querySelector('[data-ev]').innerHTML=m3_EVT.map(function(e){return '<button data-e="'+e[0]+'">'+e[1]+'</button>'}).join('');
    host.querySelector('[data-msg]').innerHTML=msg;
    host.querySelector('[data-fr]').innerHTML=fr.length?'<table class="plain"><tr><th></th><th>Protocol field</th><th>Frame</th></tr>'+fr.map(function(f){return '<tr><td>'+(f[0]==='r'?'User →':'← ISP')+'</td><td class="mono"><b>'+f[1]+'</b></td><td>'+f[2]+'</td></tr>'}).join('')+'</table><div class="dg" style="margin-top:8px"><svg viewBox="0 0 640 100" role="img" aria-label="Last PPP frame fields">'+m3_pppStrip(['7E','FF','03',fr[fr.length-1][1],fr[fr.length-1][2].split(':')[0],'CRC','7E'],false)+'</svg></div>':'';
    host.querySelector('[data-path]').innerHTML='Path so far: '+st.path.join(' → ');
    host.querySelectorAll('[data-e]').forEach(function(b){b.onclick=function(){fire(b.dataset.e,b)}})}
  var tried=false;
  function fire(ev,btn){var r=m3_pppStep(st,ev);
    if(r.err){if(!tried){score[1]++;tried=true}msg='<span class="no-t">Not from '+st.ph+'.</span> '+r.err;draw();var b=host.querySelector('[data-e="'+ev+'"]');if(b){b.classList.add('wrong')}return}
    if(!tried){score[0]++;score[1]++}tried=false;
    var from=st.ph;st.ph=r.to;if(r.edge&&st.edges.indexOf(r.edge)<0)st.edges.push(r.edge);if(r.edge)st.path.push(r.to);fr=r.frames;
    r.frames.forEach(function(f){if(st.protos.indexOf(f[1])<0)st.protos.push(f[1])});
    msg='<span class="ok-t">'+(from===r.to?'Right.':from+' → '+r.to+'.')+'</span> '+(r.info||(r.frames.length?'The frames below crossed the link.':''));
    if(r.to==='Dead'){var vis=st.path,nev=['Authenticate','Network','Open'].filter(function(n){return vis.indexOf(n)<0});
      msg+='<br><b>Session over.</b> Phases: '+vis.join(' → ')+'. Protocol fields used: '+st.protos.join(', ')+'. '+(nev.length?'Never reached: <b>'+nev.join(', ')+'</b>.':'Every phase was used.')+' Pick another scenario, or press Carrier detected to go again.';
      st.path=['Dead'];st.edges=[];st.protos=[]}
    draw()}
  host.querySelectorAll('[data-sc]').forEach(function(b){b.onclick=function(){var v=b.dataset.sc.split('|');st.auth=v[0];st.pw=v[1];reset();draw()}});
  selA.onchange=function(){st.auth=selA.value;reset();draw()};selP.onchange=function(){st.pw=selP.value;reset();draw()};
  reset();draw();
}

/* ===================== Module 3 models (teaching slides) ===================== */
function m3_css(){if(document.getElementById('m3-css'))return;var st=document.createElement('style');st.id='m3-css';
  st.textContent='.m3-w .ctl button{min-height:44px}.m3-w .ctl{margin-top:8px}.m3-w .ctl button:disabled{opacity:.45;cursor:default}'+
  '.m3-tbl{font-size:15px}.m3-tbl tr.on td{background:var(--accent-soft)}.m3-tbl tr.on td:first-child{box-shadow:inset 3px 0 0 var(--accent);font-weight:700}.m3-tbl tr.off td{opacity:.42}.m3-tbl td:first-child,.m3-tbl th:first-child{padding-left:8px}.m3-tbl td:first-child{white-space:nowrap}'+
  '.m3-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4px 14px}@media (max-width:640px){.m3-two{grid-template-columns:minmax(0,1fr)}}'+
  '.m3-ul{margin:4px 0 0;padding-left:20px;font:15px/1.5 var(--f-ui);color:var(--muted)}.m3-ul li{margin:2px 0}.m3-ul li.on{color:var(--ink);font-weight:700}.m3-ul li.on::marker{color:var(--accent)}'+
  '.m3-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;align-items:center}.m3-chip{font:600 14px var(--f-mono);padding:4px 8px;border-radius:6px;border:1px solid var(--line);background:var(--card);color:var(--ink)}.m3-chip.esc{background:var(--amber-soft);border-color:var(--amber)}.m3-chip.sp{background:var(--accent-soft);border-color:var(--accent)}.m3-chip.now{outline:2px solid var(--accent);outline-offset:1px}'+
  '.m3-grp{display:inline-flex;gap:3px;padding:3px;border-radius:9px;border:1px dashed var(--line)}'+
  '.m3-ans{margin-top:10px;padding:10px 14px;border-radius:10px;border:1px solid var(--accent);font:600 16px/1.45 var(--f-ui);color:var(--ink)}'+
  '.m3-rng{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;margin-top:8px;font:15px var(--f-ui)}.m3-rng label{min-width:190px}.m3-rng input[type=range]{flex:1;min-width:150px}';
  document.head.appendChild(st)}
function m3_press(host,attr,val){host.querySelectorAll('['+attr+']').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute(attr)===String(val)))})}
function m3_ul(items,on){return '<ul class="m3-ul">'+items.map(function(t,j){return '<li'+(j===on?' class="on"':'')+'>'+t+'</li>'}).join('')+'</ul>'}
function m3_ln(x1,y1,x2,y2,hot,dash){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" style="stroke:'+(hot?'var(--accent)':'var(--muted)')+';stroke-width:'+(hot?3:1.6)+(dash?';stroke-dasharray:5 4':'')+'"/>'}
function m3_head(x1,y1,x2,y2,hot){return '<path d="'+m3_arrowEnd('M'+x1+' '+y1+'L'+x2+' '+y2)+'" style="fill:'+(hot?'var(--accent)':'var(--muted)')+'"/>'}
function m3_narrow(host){return host.offsetWidth>0&&host.offsetWidth<520}
function m3_dotAlong(x1,y1,x2,y2){return m3_MOTION?'<circle r="7" style="fill:var(--accent)"><animateMotion dur="0.9s" fill="freeze" path="M'+x1+' '+y1+'L'+x2+' '+y2+'"/></circle>':''}

/* ---------- NRM and ABM, on the slide figure ---------- */
var m3_NRM_UL=['One primary sends commands','Secondaries only respond','Point-to-point or multipoint'],m3_ABM_UL=['Point-to-point only','Every station is primary and secondary','The common mode today'];
function m3_modesRun(mode,multi,ev){
  var poll='<span class="muted">(Poll and final are the book\'s names for the P/F bit; the professor\'s figure only names the bit.)</span>';
  if(mode==='ABM'&&multi)return {hot:[],rows:[],li:['ABM',0],note:'<span class="no-t">Not on an ABM link.</span> ABM is <b>point-to-point only</b>: exactly two combined stations, and no third station on the line. A third station on the line needs NRM, with one primary in charge.'};
  if(!ev)return {hot:[],rows:[],li:mode==='NRM'?['NRM',multi?2:0]:['ABM',2],note:mode==='NRM'?(multi?'NRM on a <b>multipoint</b> line: one primary, two secondaries sharing it. Give a station something to send.':'NRM on a point-to-point line: one primary, one secondary. Give a station something to send.'):'In ABM, two combined stations sit on one line as equals, and either may start. Give a station something to send.'};
  var R={
    P:{hot:['B'],rows:[{d:'r',t:'Command: I-frame to B'},{d:'l',t:'Response from B: got it'}],li:['NRM',0],note:'The primary starts whenever it likes. It sends a <b>command</b>, and B answers with a <b>response</b>.'},
    B:{hot:['B'],rows:[{d:'r',t:'Command to B: poll (P = 1)'},{d:'l',t:'Response from B: its data (F = 1)'}],li:['NRM',1],note:'B had data ready the whole time, but a secondary <b>only responds</b>. Nothing left B until the primary\'s command polled it. '+poll},
    C:{hot:['C'],rows:[{d:'r',t:'Command to C: poll (P = 1)'},{d:'l',t:'Response from C: its data (F = 1)'}],li:['NRM',1],note:'Same rule for C: it waits for the primary\'s poll, then responds. '+poll},
    BC:{hot:['B','C'],rows:[{d:'r',t:'Command to B: poll'},{d:'l',t:'Response from B: data'},{d:'r',t:'Command to C: poll'},{d:'l',t:'Response from C: data'}],li:['NRM',2],note:'One shared line, one primary in charge. It polls B, then C, so the two secondaries never talk over each other. That is how NRM runs <b>multipoint</b>.'},
    A2:{hot:['AB'],rows:[{d:'r',t:'A: I-frame, sent at once'}],li:['ABM',1],note:'A doesn\'t wait to be asked. A combined station is <b>primary and secondary at the same time</b>, so it may start on its own.'},
    B2:{hot:['BA'],rows:[{d:'l',t:'B: I-frame, sent at once'}],li:['ABM',1],note:'B starts on its own too. Neither end is the boss.'},
    AB2:{hot:['AB','BA'],rows:[{d:'r',t:'A: I-frame'},{d:'l',t:'B: I-frame, carrying the ACK for A'}],li:['ABM',2],note:'Both start whenever they have data. That balance is why ABM is <b>the common mode today</b>, for example two routers on a leased line.'}}[ev];
  return R;
}
function m3_modesSvg(mode,multi,hot,nar){
  var on=function(k){return hot.indexOf(k)>=0},box=function(x,y,w,t,cls,dash){return '<rect class="'+cls+'" x="'+x+'" y="'+y+'" width="'+w+'" height="40" rx="6"'+(dash?' style="stroke-dasharray:5 4"':'')+'/><text x="'+(x+w/2)+'" y="'+(y+25)+'" text-anchor="middle" style="font-weight:700'+(dash?';fill:var(--muted)':'')+'">'+t+'</text>'};
  var H=multi&&mode==='ABM'?206:160,s='<svg viewBox="'+(nar?(mode==='NRM'?'0 0 300 ':'320 0 280 ')+H:'0 0 600 '+H)+'"'+(nar?' style="max-width:420px"':'')+' role="img" aria-label="NRM: a primary linked to its secondaries. ABM: two combined stations linked both ways"><g font-size="14">';
  s+='<g opacity="'+(mode==='NRM'?1:.3)+'"><text x="10" y="18" class="lb">NRM</text><text x="10" y="36" style="fill:var(--muted);font-size:12px">normal response mode</text>';
  if(multi)s+=m3_ln(110,100,168,72,on('B'))+m3_head(110,100,168,72,on('B'))+m3_ln(110,100,168,128,on('C'))+m3_head(110,100,168,128,on('C'))+box(10,80,100,'Primary','hl')+box(170,50,120,'Secondary B','bx')+box(170,110,120,'Secondary C','bx');
  else s+=m3_ln(110,100,168,100,on('B'))+m3_head(110,100,168,100,on('B'))+box(10,80,100,'Primary','hl')+box(170,80,120,'Secondary B','bx');
  s+='</g><g opacity="'+(mode==='ABM'?1:.3)+'"><text x="330" y="18" class="lb">ABM</text><text x="330" y="36" style="fill:var(--muted);font-size:12px">asynchronous balanced mode</text>';
  s+=m3_ln(430,92,488,92,on('AB'))+m3_head(430,92,490,92,on('AB'))+m3_ln(432,108,490,108,on('BA'))+m3_head(490,108,430,108,on('BA'));
  s+=box(330,80,100,'Combined A','bx')+box(490,80,100,'Combined B','bx');
  if(multi&&mode==='ABM')s+=m3_ln(380,120,440,160,false,1)+m3_ln(540,120,480,160,false,1)+box(400,160,120,'Combined C','bx',1)+'<text x="460" y="152" text-anchor="middle" style="fill:var(--bad);font-size:20px;font-weight:700">✗</text>';
  return s+'</g></g></svg>'}
function m3_modes(host){m3_css();host.classList.add('m3-w');var mode='NRM',multi=true,ev=null;
  host.innerHTML='<div class="ctl" style="margin-top:0"><span class="lbl">Mode</span><button data-md="NRM">NRM</button><button data-md="ABM">ABM</button></div>'+
   '<div class="ctl"><span class="lbl">Link</span><button data-lk="0">Point-to-point</button><button data-lk="1">Multipoint</button></div>'+
   '<div class="dg" data-o style="margin-top:8px"></div><div class="m3-two" data-ul></div><p class="lbl" style="margin-top:12px">Who has something to send?</p><div class="ctl" data-ev style="margin-top:2px"></div><p class="note" data-n></p><div data-sq></div>';
  function draw(){m3_press(host,'data-md',mode);m3_press(host,'data-lk',multi?1:0);var r=m3_modesRun(mode,multi,ev);
    host.querySelector('[data-o]').innerHTML=m3_modesSvg(mode,multi,r.hot,m3_narrow(host));
    host.querySelector('[data-ul]').innerHTML='<div><b>NRM</b>'+m3_ul(m3_NRM_UL,r.li[0]==='NRM'?r.li[1]:-1)+'</div><div><b>ABM</b>'+m3_ul(m3_ABM_UL,r.li[0]==='ABM'?r.li[1]:-1)+'</div>';
    var evs=mode==='NRM'?[['P','Primary']].concat(multi?[['B','Secondary B'],['C','Secondary C'],['BC','B and C both']]:[['B','Secondary B']]):(multi?[]:[['A2','Combined A'],['B2','Combined B'],['AB2','Both at once']]);
    host.querySelector('[data-ev]').innerHTML=evs.length?evs.map(function(e){return '<button data-e="'+e[0]+'" aria-pressed="'+(e[0]===ev)+'">'+e[1]+'</button>'}).join(''):'<span class="muted">Nobody: switch the link back to point-to-point.</span>';
    host.querySelector('[data-n]').innerHTML=r.note;
    host.querySelector('[data-sq]').innerHTML=r.rows.length?m3_seq(r.rows,r.rows.length-1,mode==='NRM'?{L:'Primary',R:ev==='BC'?'Secondaries':'Secondary '+(ev==='C'?'C':'B')}:{L:'Combined A',R:'Combined B'}):'';
    host.querySelectorAll('[data-e]').forEach(function(b){b.onclick=function(){ev=b.dataset.e;draw()}})}
  host.querySelectorAll('[data-md]').forEach(function(b){b.onclick=function(){mode=b.dataset.md;ev=null;draw()}});
  host.querySelectorAll('[data-lk]').forEach(function(b){b.onclick=function(){multi=b.dataset.lk==='1';ev=null;draw()}});
  draw()}

/* ---------- one address field ---------- */
var m3_ADDR={PB:['Primary','B','to'],PC:['Primary','C','to'],BP:['B','B','from'],CP:['C','C','from']};
function m3_addrSvg(cur){var e=m3_ADDR[cur],sec=e[1],down=e[2]==='to',yS=sec==='B'?28:96;
  var s='<svg viewBox="0 0 400 296" style="max-width:540px" role="img" aria-label="Primary linked to secondaries B and C, and the frame on the line with its one address field"><g font-size="14">';
  ['B','C'].forEach(function(n){var y=n==='B'?28:96,h=n===sec;s+=m3_ln(114,62,214,y,h)+(h?(down?m3_head(114,62,216,y,true):m3_head(216,y,114,62,true)):'')});
  s+='<rect class="hl" x="4" y="42" width="110" height="40" rx="6"/><text x="59" y="67" text-anchor="middle" style="font-weight:700">Primary</text>';
  s+='<rect class="'+(sec==='B'?'hl':'bx')+'" x="216" y="8" width="130" height="40" rx="6"/><text x="281" y="33" text-anchor="middle" style="font-weight:700">Secondary B</text>';
  s+='<rect class="'+(sec==='C'?'hl':'bx')+'" x="216" y="76" width="130" height="40" rx="6"/><text x="281" y="101" text-anchor="middle" style="font-weight:700">Secondary C</text>';
  s+=down?m3_dotAlong(114,62,214,yS):m3_dotAlong(214,yS,116,62);
  var row=function(y,lab,F){var x=4,t='<text x="4" y="'+(y-8)+'" style="font-weight:700;font-size:13px">'+lab[0]+' <tspan style="fill:var(--muted);font-weight:400">'+lab[1]+'</tspan></text>';
    F.forEach(function(f){var st=f[2]==='hl'?' class="hl"':f[2]==='p'?' class="bx" style="fill:var(--amber-soft);stroke:var(--amber)"':' class="bx"';t+='<rect'+st+' x="'+x+'" y="'+y+'" width="'+f[1]+'" height="38"/><text x="'+(x+f[1]/2)+'" y="'+(y+24)+'" text-anchor="middle" style="'+(f[2]?'font-weight:700':'')+'">'+f[0]+'</text>';if(f[3])t+='<text x="'+(x+f[1]/2)+'" y="'+(y+55)+'" text-anchor="middle" style="font-size:13px;'+(f[2]==='p'?'fill:var(--amber-ink,var(--ink))':'fill:var(--accent);font-weight:700')+'">'+f[3]+'</text>';x+=f[1]});return t};
  s+=row(156,['HDLC frame','(one address)'],[['Flag',44],['Address: '+sec,96,'hl',(down?'"to" ':'"from" ')+sec],['Control',66],['Data',90],['FCS',44],['Flag',44]]);
  s+=row(236,['Envelope style','(not HDLC)'],[['Flag',40],['To: '+(down?sec:'P'),64,down?'hl':'p',down?'':'always P'],['From: '+(down?'P':sec),74,down?'p':'hl',down?'always P':''],['Control',64],['Data',70],['FCS',40],['Flag',40]]);
  return s+'</g></svg>'}
function m3_addr(host){m3_css();host.classList.add('m3-w');var cur='PB',tried={};
  host.innerHTML='<p class="lbl">Who sends the frame?</p><div class="ctl" style="margin-top:2px">'+[['PB','Primary → B'],['PC','Primary → C'],['BP','B → Primary'],['CP','C → Primary']].map(function(x){return '<button data-ad="'+x[0]+'">'+x[1]+'</button>'}).join('')+'</div><div class="dg" data-o style="margin-top:8px"></div><p class="note" data-n></p>';
  function draw(){tried[cur]=1;m3_press(host,'data-ad',cur);var e=m3_ADDR[cur],sec=e[1],n=Object.keys(tried).length;
    host.querySelector('[data-o]').innerHTML=m3_addrSvg(cur);
    host.querySelector('[data-n]').innerHTML=(e[2]==='to'?'The primary sends, so the address field is a <b>"to" address</b>: it names '+sec+', the secondary that should take the frame.':'Secondary '+sec+' answers, so the same field is a <b>"from" address</b>: it tells the primary who is talking. A secondary only ever talks to the primary, so it never needs a "to".')+
      (n<4?' <span class="muted">('+n+' of 4 directions tried.)</span>':'<br>Now look at the envelope row across all four frames: one of its two addresses was the primary, <b>P</b>, every single time. A field that never changes carries no information, so HDLC keeps <b>only the secondary\'s address</b>.')}
  host.querySelectorAll('[data-ad]').forEach(function(b){b.onclick=function(){cur=b.dataset.ad;draw()}});draw()}

/* ---------- phone call -> real HDLC frames, with the slide's table ---------- */
var m3_PHONE_T=[['U-frame','Manage the link itself','"Hello, can we talk?" "OK." … "Bye."','SABM, UA, DISC'],['I-frame','Carry the user\'s data','The actual conversation','Data + N(S); can carry an ACK'],['S-frame','Flow and error control only, no data','"Uh-huh." "Hold on." "Say that again."','RR, RNR, REJ, SREJ']];
function m3_phoneStep(st,ev){
  var r={rows:[],type:null,err:null,note:''};
  if(ev==='hello'){if(st.up){r.err='The call is already open.';return r}st.up=true;st.ns=0;st.bns=0;st.last=null;st.busy=false;r.rows=[{d:'r',t:'U: SABM'},{d:'l',t:'U: UA'}];r.type=0;r.note='"Hello, can we talk?" "OK." Two <b>U-frames</b> open the link. Numbering starts at 0.';return r}
  if(!st.up){r.err='There is no call yet. A <b>U-frame</b> (SABM, "Hello, can we talk?") has to open the link before anything else can be said.';return r}
  if(ev==='data'){if(st.busy){r.err='B said "Hold on" (RNR). A has to wait until B says "Uh-huh" (RR) again.';return r}
    r.rows=[{d:'r',t:'I: data, N(S) = '+st.ns}];st.last=st.ns;st.ns=(st.ns+1)%8;r.type=1;r.note='An <b>I-frame</b> carries the next part of the file, numbered N(S) = '+st.last+'.'+(st.last===7?' The next one wraps to 0.':'');return r}
  if(ev==='uh'){r.rows=[{d:'l',t:'S: RR, N(R) = '+st.ns}];st.busy=false;st.last=null;r.type=2;r.note='"Uh-huh": an <b>S-frame</b> RR with N(R) = '+st.ns+', the next frame B expects. No data, just the ACK.';return r}
  if(ev==='hold'){r.rows=[{d:'l',t:'S: RNR, N(R) = '+st.ns}];st.busy=true;st.last=null;r.type=2;r.note='"Hold on": an <b>S-frame</b> RNR. It acknowledges up to '+((st.ns+7)%8)+' but tells A to stop for now. Try sending another part.';return r}
  if(ev==='again'){if(st.last==null){r.err='Nothing new to repeat: A hasn\'t sent a part since B last answered.';return r}
    var b=st.last;r.rows=[{d:'l',t:'S: REJ, N(R) = '+b}];st.ns=b;st.last=null;st.busy=false;r.type=2;r.note='"Say that again": an <b>S-frame</b> REJ with N(R) = '+b+', the frame B wants again. A goes back: its next part is N(S) = '+b+' once more.';return r}
  if(ev==='reply'){r.rows=[{d:'l',t:'I: data, N(S) = '+st.bns+', N(R) = '+st.ns}];r.note='B has something to say, so it sends an <b>I-frame</b> with its own number N(S) = '+st.bns+' and slips the ACK in as well: N(R) = '+st.ns+'. That\'s piggybacking.';st.bns=(st.bns+1)%8;st.busy=false;st.last=null;r.type=1;return r}
  if(ev==='bye'){st.up=false;r.rows=[{d:'r',t:'U: DISC'},{d:'l',t:'U: UA'}];r.type=0;r.note='"Bye." "OK." <b>U-frames</b> close the link, just as they opened it.';return r}
  return r}
function m3_phone(host){m3_css();host.classList.add('m3-w');var st={up:false,ns:0,bns:0,last:null,busy:false},rows=[],type=null,msg='The line is quiet. Start the call.';
  host.innerHTML='<p class="lbl">Router A says</p><div class="ctl" style="margin-top:2px"><button data-p="hello">"Hello, can we talk?"</button><button data-p="data">"Here\'s the next part."</button><button data-p="bye">"Bye."</button></div>'+
   '<p class="lbl" style="margin-top:10px">Router B says</p><div class="ctl" style="margin-top:2px"><button data-p="uh">"Uh-huh."</button><button data-p="hold">"Hold on."</button><button data-p="again">"Say that again."</button><button data-p="reply">"Here\'s my reply."</button></div>'+
   '<p class="note" data-n></p><div data-sq></div><table class="plain m3-tbl" data-t style="margin-top:10px"></table><div class="ctl"><button data-rs class="ghost">Start over</button></div>';
  function draw(){host.querySelector('[data-n]').innerHTML=msg;var show=rows.slice(-6);
    host.querySelector('[data-sq]').innerHTML=show.length?m3_seq(show,show.length-1,{L:'Router A',R:'Router B'}):'';
    host.querySelector('[data-t]').innerHTML='<tr><th>Frame</th><th>Its job</th><th>On a phone call</th><th>Examples</th></tr>'+m3_PHONE_T.map(function(t,j){return '<tr class="'+(type===j?'on':'')+'">'+t.map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr>'}).join('')}
  host.querySelectorAll('[data-p]').forEach(function(b){b.onclick=function(){var r=m3_phoneStep(st,b.dataset.p);
    if(r.err){msg='<span class="no-t">Can\'t yet.</span> '+r.err}else{rows=rows.concat(r.rows);type=r.type;msg=r.note}draw()}});
  host.querySelector('[data-rs]').onclick=function(){st={up:false,ns:0,bns:0,last:null,busy:false};rows=[];type=null;msg='The line is quiet. Start the call.';draw()};
  draw()}

/* ---------- C1: split a control field into the slide's layout ---------- */
var m3_C1={a:'00101110',b:'10000011',c:'10010101'};
var m3_C1ANS={a:'a. I-frame: N(S) = 2, P/F = 1, N(R) = 6',b:'b. S-frame RR (code 00): acknowledges up to N(R) = 3',c:'c. S-frame REJ (code 01): reject, resend from N(R) = 5'};
var m3_CROWS=[['I-frame',[['0',1,1],['N(S)',3],['P/F',1,2],['N(R)',3]],[0,1,2,3]],['S-frame',[['1',1,1],['0',1,1],['Code',2],['P/F',1,2],['N(R)',3]],[0,0,1,2,3]],['U-frame',[['1',1,1],['1',1,1],['Code',2],['P/F',1,2],['Code',3]],[0,0,1,2,3]]];
function m3_c1Groups(t){return t==='I'?[[0,1],[1,3],[4,1],[5,3]]:[[0,2],[2,2],[4,1],[5,3]]}
function m3_c1Val(d,bits,g){var G=m3_c1Groups(d.type)[g],b=bits.substr(G[0],G[1]);
  if(g===0)return null;if(g===2)return String(d.pf);
  if(d.type==='I')return b+' = '+(g===1?d.ns:d.nr);
  if(d.type==='S')return g===1?b+' = '+d.name:b+' = '+d.nr;
  return b}
function m3_c1Svg(bits,k,nar){var d=DL.hdlcctl({bits:bits}),W=nar?41:56,X0=nar?56:100,G=m3_c1Groups(d.type),act=k>=1?{I:0,S:1,U:2}[d.type]:-1;
  var s='<svg viewBox="0 0 '+(nar?388:560)+' 230" style="max-width:'+(nar?460:640)+'px" role="img" aria-label="Control field '+d.spaced+' split into the slide\'s control field layout"><g font-size="14">';
  if(k>=1){var g=G[k-1];s+='<rect x="'+(X0+g[0]*W+2)+'" y="2" width="'+(g[1]*W-4)+'" height="'+(76+act*52)+'" rx="6" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:1.5"/>'}
  for(var b=0;b<8;b++){var inG=k>=1&&b>=G[k-1][0]&&b<G[k-1][0]+G[k-1][1];
    s+='<text x="'+(X0+b*W+W/2)+'" y="16" text-anchor="middle" style="fill:var(--muted);font-size:12px">bit '+(b+1)+'</text><text x="'+(X0+b*W+W/2)+'" y="44" text-anchor="middle" class="mono" style="font-size:24px;font-weight:700;'+(inG?'fill:var(--accent)':'')+'">'+bits[b]+'</text>'}
  s+='<text x="0" y="44" style="fill:var(--muted);font-size:'+(nar?12:13)+'px">'+(nar?'field':'the field')+'</text>';
  m3_CROWS.forEach(function(r,j){var y=66+j*52,x=X0,on=j===act,dim=act>=0&&!on;
    s+='<g opacity="'+(dim?.3:1)+'"><text x="0" y="'+(y+26)+'" style="font-weight:700;font-size:'+(nar?12.5:14)+'px">'+r[0]+'</text>';
    r[1].forEach(function(c,ci){var w=c[1]*W,gi=r[2][ci],shown=on&&gi>=1&&gi<k,val=shown?m3_c1Val(d,bits,gi):null;
      var fill=c[2]===1?'fill:var(--ink)':c[2]===2?'fill:var(--mark,var(--soft))':'';
      s+='<rect class="bx" x="'+x+'" y="'+y+'" width="'+w+'" height="40" style="'+fill+(on?';stroke:var(--accent);stroke-width:2':'')+'"/>';
      var tc=c[2]===1?'fill:var(--card);font-weight:700':c[2]===2?'fill:var(--mark-ink,var(--ink))':'';
      if(val!=null)s+='<text x="'+(x+w/2)+'" y="'+(y+18)+'" text-anchor="middle" style="font-size:11px;'+(c[2]===2?'fill:var(--mark-ink,var(--ink))':'fill:var(--muted)')+'">'+c[0]+'</text><text x="'+(x+w/2)+'" y="'+(y+34)+'" text-anchor="middle" style="font-weight:700;'+tc+'">'+val+'</text>';
      else s+='<text x="'+(x+w/2)+'" y="'+(y+26)+'" text-anchor="middle" style="'+tc+'">'+c[0]+'</text>';
      x+=w});s+='</g>'});
  return s+'</g></svg>'}
function m3_c1Text(bits,k){var d=DL.hdlcctl({bits:bits});
  if(k===0)return 'Eight bits, first bit on the left, sitting over the bit positions. Nothing is decided yet, because which row of the figure applies depends on the first bits. Press <b>Next split</b>.';
  if(k===1)return d.type==='I'?'Bit 1 is <b>0</b>. Only the I-frame row starts with 0, so this is an <b>I-frame</b>. The rest is read with that row.':d.type==='S'?'Bits 1 and 2 are <b>10</b>. That matches the S-frame row, so this is an <b>S-frame</b>.':'Bits 1 and 2 are <b>11</b>: the U-frame row.';
  if(k===2)return d.type==='I'?'Bits 2 to 4 are N(S): <b>'+bits.substr(1,3)+'</b> = <b>'+d.ns+'</b>. This is data frame '+d.ns+'.':d.type==='S'?'Bits 3 and 4 are the code: <b>'+d.code+'</b>. In the code table that is <b>'+d.name+'</b>.'+(d.code==='01'||d.code==='10'?' Careful: RNR is 10 and REJ is 01.':''):'Bits 3 and 4 are code bits. The slides don\'t list the U-frame codes.';
  if(k===3)return 'Bit 5 is P/F = <b>'+d.pf+'</b>.';
  return d.type==='I'?'Bits 6 to 8 are N(R): <b>'+bits.substr(5)+'</b> = <b>'+d.nr+'</b>, the next frame expected from the other side. So this one frame carries data frame '+d.ns+' and acknowledges frames up to '+((d.nr+7)%8)+'.':d.type==='S'?'Bits 6 to 8 are N(R): <b>'+bits.substr(5)+'</b> = <b>'+d.nr+'</b>. '+d.meaning.replace(/^S-frame \w+: /,'')+'.':'The last 3 bits are more code bits.'}
/* PPP frame size: the slide's frame strip with byte counts, the payload's stuffed bytes called out. No controls. */
function m3_fsizeFig(host){
 if(!window.FIGK){host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return}
 var K=FIGK,T=K.text,E=K.el;
 var F=K.figure(host,{viewBox:'0 0 520 240',max:560,title:'A PPP frame carrying a 300-byte IP packet, sized field by field',
   caption:'Only the payload grows from stuffing: one escape byte (7D) for each flag-like or escape-like byte. 1 + 1 + 1 + 2 + 303 + 2 + 1 = 311 bytes.',
   src:'Built on the professor\'s PPP frame format: flag, address, control, protocol, payload, FCS, flag. Example written for this deck: a 300-byte IP packet holding two 7E bytes and one 7D byte, 2-byte protocol and 2-byte FCS.'});
 var g=F.svg,f=[['Flag','1',36],['Address','1',56],['Control','1',56],['Protocol','2',62],['Payload','300 + 3',190],['FCS','2',46],['Flag','1',36]],x=10;
 f.forEach(function(q,i){E('rect',{x:x,y:30,width:q[2],height:40,'class':'cell',style:i===4?'fill:var(--fk-a-fill);stroke:var(--fk-a);stroke-width:1.5':null},g);
   T(g,x+q[2]/2,55,q[0],i===4?'b':'s','middle');T(g,x+q[2]/2,90,q[1],'b','middle');q.x=x;x+=q[2]});
 T(g,10,18,'bytes on the wire','s');
 var px=f[4].x,pw=f[4][2];E('path',{d:'M'+px+' 98L60 128M'+(px+pw)+' 98L470 128','class':'hair','stroke-dasharray':'3 3'},g);
 T(g,60,146,'inside the payload','s');
 var cells=['45','…','7D','7E','…','7D','7E','…','7D','7D','…'],roles={2:'ok',5:'ok',8:'ok',3:'mark',6:'mark',9:'mark'};
 var cx=60;cells.forEach(function(c,i){var w=c==='…'?28:40,r=roles[i];E('rect',{x:cx,y:154,width:w,height:28,'class':'cell',style:r==='ok'?'fill:var(--fk-ok-fill);stroke:var(--fk-ok)':r==='mark'?'fill:var(--fk-mark)':null},g);
   var t=T(g,cx+w/2,173,c,'mono'+(r==='ok'?' b':''),'middle');if(r==='ok')t.style.fill='var(--fk-ok)';cx+=w});
 T(g,60,206,'added 7D (green) before each 7E or 7D in the data (shaded):','n');T(g,60,226,'300 + 3 = 303 bytes','n');
}
/* Drive a PPP link: three runs of the phase diagram as small multiples (the event-driven version is for Practice). */
function m3_driveFig(host){
 if(!window.FIGK){host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return}
 var K=FIGK,T=K.text,E=K.el;
 var P=['Dead','Establish','Authenticate','Network','Open','Terminate','Dead'],
   R=[['CHAP, right password',['no carrier','LCP 0xC021','CHAP 0xC223','IPCP 0x8021','IP 0x0021','LCP 0xC021','carrier dropped']],
      ['PAP, wrong password (C2)',['no carrier','LCP 0xC021','PAP 0xC023, rejected','never reached','never reached','LCP 0xC021','carrier dropped']],
      ['No login',['no carrier','LCP 0xC021','skipped','IPCP 0x8021','IP 0x0021','LCP 0xC021','carrier dropped']]];
 var F=K.figure(host,{max:600,caption:'Every session starts and ends Dead and agrees the rules with LCP first. A failed login jumps to Terminate; with no login, Authenticate is skipped.',
   src:'Built on Ch3 Module 3 slides 13 to 18 (phases, protocols, PPP in action) and slides 20 and 21 (C2). Protocol field values from slide 14. Driving the link event by event is in Practice.'});
 var h='<div class="fkt-wrap"><table class="fkt"><tr><th>Phase</th>'+R.map(function(r){return '<th>'+r[0]+'</th>'}).join('')+'</tr>';
 P.forEach(function(p,i){h+='<tr><td><b>'+p+'</b></td>'+R.map(function(r){var v=r[1][i],off=/never|skipped/.test(v),bad=/rejected/.test(v);
   return '<td style="'+(off?'color:var(--fk-ink2);font-style:italic':bad?'color:var(--fk-hit);font-weight:600':'')+'">'+v.replace(/(0x[0-9A-F]{4})/,'<span class="mono">$1</span>')+'</td>'}).join('')+'</tr>'});
 var x=document.createElement('div');x.innerHTML=h+'</table></div>';F.fig.insertBefore(x.firstChild,F.cap);
}

/* Class questions C1 and C2 as labelled worked solutions (slides 9 and 10, 20 and 21); the activities themselves are for Practice. */
function m3_c1Fig(host){
 if(!window.FIGK){host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return}
 var K=FIGK,T=K.text,W=24,X0=40;
 var F=K.figure(host,{viewBox:'0 0 520 336',max:540,title:'Class question C1 worked: three HDLC control fields decoded',
   caption:'Worked solution: the first bits give the frame type, and the type decides how the rest is read.',
   src:'The professor\'s answers to class activity C1, on his control-field layout.'});
 var g=F.svg;
 T(g,20,20,'One address field is enough: only the secondary is ever addressed.','n');
 T(g,20,40,'The primary writes it as a "to" address, the secondary as a "from" address.','n');
 var rows=[['a.','00101110',[0,3,4],[['0','I-frame'],['010','N(S) = 2'],['1','P/F = 1'],['110','N(R) = 6']],'I-frame: carries data, number 2, acknowledges up to 6'],
   ['b.','10000011',[1,3,4],[['10','S-frame'],['00','RR'],['0','P/F = 0'],['011','N(R) = 3']],'S-frame RR: acknowledges up to N(R) = 3'],
   ['c.','10010101',[1,3,4],[['10','S-frame'],['01','REJ'],['0','P/F = 0'],['101','N(R) = 5']],'S-frame REJ: reject, resend from N(R) = 5']];
 rows.forEach(function(r,k){var y=74+k*88,cx=K.bitRow(g,X0,y,r[1],{w:W,h:28,fs:15,gapAfter:r[2],gap:10,roles:{0:'a',1:r[1][0]==='1'?'a':undefined}});
   T(g,20,y+19,r[0],'b');var i=0;
   r[3].forEach(function(gp){var a=cx[i]-W/2,b=cx[i+gp[0].length-1]+W/2;K.el('path',{d:'M'+(a+2)+' '+(y+34)+'v4H'+(b-2)+'v-4','class':'lead'},g);T(g,(a+b)/2,y+54,gp[1],'s','middle');i+=gp[0].length});
   var t=T(g,X0+8*W+40,y+19,r[4].split(':')[0],'b');t.style.fill='var(--fk-a)';T(g,X0+8*W+40,y+38,r[4].split(':')[1].trim(),'s')});
}
function m3_c2Fig(host){
 if(!window.FIGK){host.innerHTML='<p class="muted">This figure needs design/figures.js in the build.</p>';return}
 var K=FIGK,T=K.text,E=K.el;
 var F=K.figure(host,{viewBox:'0 0 520 150',max:560,title:'Class question C2 worked: a PAP login with the wrong password',
   caption:'Worked solution: the login fails in Authenticate, so the link goes to Terminate and back to Dead. Network and Open never happen: no IPCP, no IP address, no IP data.',
   src:'The professor\'s solution table for class activity C2. His phase diagram has no arrow for a failed login; his solution goes from Authenticate to Terminate.'});
 var g=F.svg,P=[['Dead',44,30],['Establish',148,44],['Authenticate',268,54],['Terminate',388,46],['Dead',480,30]];
 P.forEach(function(p,i){E('rect',{x:p[1]-p[2],y:20,width:2*p[2],height:30,rx:15,'class':'dev',style:i===2?'stroke:var(--fk-hit);stroke-width:2':null},g);T(g,p[1],40,p[0],'b','middle');
   if(i<P.length-1)K.arrow(g,p[1]+p[2]+3,35,P[i+1][1]-P[i+1][2]-3,35,'var(--fk-ink)',1.4)});
 T(g,268,68,'wrong password','s','middle').style.fill='var(--fk-hit)';
 [['Network',268],['Open',388]].forEach(function(p,i){E('rect',{x:p[1]-44,y:96,width:88,height:30,rx:15,fill:'none',stroke:'var(--fk-hair)','stroke-dasharray':'4 3','stroke-width':1.5},g);T(g,p[1],116,p[0],'s','middle')});
 E('path',{d:'M268 76V94','class':'hair','stroke-dasharray':'3 3'},g);K.arrow(g,314,111,342,111,'var(--fk-hair)',1);
 T(g,440,116,'never','n');T(g,440,134,'reached','n');
 var tb='<div class="fkt-wrap"><table class="fkt"><tr><th>Phase</th><th>Carries</th><th>Protocol field</th></tr>'+
   [['Dead','No carrier','none'],['Establish','LCP negotiation (agree on PAP)','0xC021'],['Authenticate','PAP: ID + wrong password, rejected','0xC023'],['Terminate','LCP terminate','0xC021'],['Dead','Carrier dropped','none']]
   .map(function(r){return '<tr><td><b>'+r[0]+'</b></td><td>'+r[1]+'</td><td class="mono">'+r[2]+'</td></tr>'}).join('')+'</table></div>';
 var d=document.createElement('div');d.innerHTML=tb;F.fig.insertBefore(d.firstChild,F.cap);
}

function m3_c1(host){m3_css();host.classList.add('m3-w');var q='a',k=0;
  host.innerHTML='<div class="ctl" style="margin-top:0"><span class="lbl">Field</span>'+['a','b','c'].map(function(x){var d=DL.hdlcctl({bits:m3_C1[x]});return '<button data-c1="'+x+'"><b>'+x+'.</b> <span class="mono">'+d.spaced+'</span></button>'}).join('')+'</div>'+
   '<div class="dg" data-o style="margin-top:8px"></div><div class="ctl"><button data-bk>Back</button><button data-nx class="go">Next split</button><span class="muted" data-pos></span></div><p class="note" data-n></p><div data-s></div><div data-a></div>';
  function draw(){m3_press(host,'data-c1',q);var bits=m3_C1[q],d=DL.hdlcctl({bits:bits});
    host.querySelector('[data-o]').innerHTML=m3_c1Svg(bits,k,m3_narrow(host));host.querySelector('[data-n]').innerHTML=m3_c1Text(bits,k);
    host.querySelector('[data-pos]').textContent='Split '+k+' of 4';host.querySelector('[data-bk]').disabled=k===0;host.querySelector('[data-nx]').textContent=k>=4?'Start again':'Next split';
    host.querySelector('[data-s]').innerHTML=d.type==='S'&&k>=2?'<table class="plain m3-tbl" style="margin-top:10px"><tr><th>S-frame code</th><th>Name</th><th>Meaning</th></tr>'+[['00','RR, receive ready','ACK: frames up to N(R) − 1 received'],['10','RNR, receive not ready','ACK, but the receiver is busy, so the sender must slow down'],['01','REJ, reject','NAK: resend frame N(R) and every frame after it'],['11','SREJ, selective reject','NAK: resend only frame N(R)']].map(function(r){return '<tr class="'+(r[0]===d.code?'on':'')+'"><td class="mono">'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>'}).join('')+'</table>':'';
    host.querySelector('[data-a]').innerHTML=k>=4?'<div class="m3-ans">'+m3_C1ANS[q]+'</div>'+(q==='b'?'<p class="muted" style="font-size:14px;margin-top:6px">The professor\'s wording. In other words: frames up to 2 arrived, and frame 3 is expected next.</p>':''):''}
  host.querySelectorAll('[data-c1]').forEach(function(b){b.onclick=function(){q=b.dataset.c1;k=0;draw()}});
  host.querySelector('[data-nx]').onclick=function(){k=k>=4?0:k+1;draw()};host.querySelector('[data-bk]').onclick=function(){if(k>0)k--;draw()};
  draw()}

/* ---------- PPP services: throw trouble at the link, then compare with HDLC ---------- */
var m3_SVC_P=['Frame format for exchanging data','Link negotiation and establishment','Payloads from <b>several</b> network layers','Optional authentication','Network-address configuration'];
var m3_SVC_N=['Flow control','Real error control: CRC only; bad frames are <b>silently discarded</b>','Sequence numbers: frames may arrive out of order','Addressing for multipoint links'];
function m3_svcRun(pr,ev){var L=['P1','P2','P3','P4','P5','P6'],mk=function(st){return L.map(function(t,j){return {t:t,st:st?st(j):'ok'}})},H=pr==='HDLC';
  if(ev==='normal')return {got:mk(),hi:[0,0],rep:[],note:'Six frames sent, six delivered, in order. Each one carries a protocol field, so the receiver knows which network layer gets it.'};
  if(ev==='noise')return H?{got:mk(function(j){return j>=2?'again':'ok'}),hi:[1,1],rep:['P3 (N(S) = 2) fails the CRC check','B: S-frame REJ, N(R) = 2','A resends N(S) = 2, 3, 4, 5'],note:'HDLC numbers its frames, so B can name the bad one. REJ brings back frame 2 and everything after it, and the network layer gets all six.'}
    :{got:mk(function(j){return j===2?'lost':'ok'}),hi:[1,1],rep:['P3 fails the CRC check: thrown away'],note:'The CRC catches P3, and PPP <b>silently discards</b> it. Nobody tells the sender, and nobody asks again. The network layer gets 5 of 6 pieces; repairing that is left to the layers above.'};
  if(ev==='swamp')return H?{got:mk(function(j){return j>=3?'late':'ok'}),hi:[1,0],rep:['After P3, B is full: S-frame RNR, N(R) = 3','A waits','B has room again: S-frame RR, N(R) = 3','A sends N(S) = 3, 4, 5'],note:'RNR is HDLC\'s flow control: "got up to 2, but hold on". A pauses, and nothing is lost.'}
    :{got:mk(function(j){return j>=3?'lost':'ok'}),hi:[1,0],rep:['B\'s buffer holds 3 frames; P4, P5, P6 find it full'],note:'PPP has <b>no flow control</b>. The sender keeps going at full speed, the slow receiver\'s buffer fills, and P4 to P6 are lost.'};
  if(ev==='order')return H?{got:mk(function(j){return j>=2?'again':'ok'}),hi:[1,2],rep:['N(S) = 3 arrives while B expects 2','B: S-frame REJ, N(R) = 2','A resends N(S) = 2, 3, 4, 5'],note:'Every HDLC I-frame carries N(S), so B sees the order is wrong and goes back to frame 2. The pieces go up in order.'}
    :{got:[0,1,3,2,4,5].map(function(j){return {t:L[j],st:j===2||j===3?'swap':'ok'}}),hi:[1,2],rep:['P4 overtakes P3'],note:'Nothing in a PPP frame says which piece came first: there are <b>no sequence numbers</b>. The receiver hands up P4 before P3.'};
  return H?{got:mk(),hi:[1,3],addr:'C',rep:['Address field = C\'s address'],note:'HDLC\'s address field names a secondary, so in NRM the primary can reach C on the same shared line.'}
    :{got:mk(function(){return 'nobody'}),hi:[1,3],addr:'11111111',rep:['Address field is always 11111111'],note:'A PPP address is always 11111111, "the other end". There is <b>no way to name station C</b>, so PPP can\'t run on a line with a third station.'}}
function m3_svcSvg(pr,ev,r,nar){var H=pr==='HDLC',X0=nar?72:104,ST=nar?52:84,BW=nar?47:74,VW=nar?390:620,s='<svg viewBox="0 0 '+VW+' '+(ev==='multi'?236:196)+'" style="max-width:'+(nar?460:680)+'px" role="img" aria-label="Six frames sent and what the receiving network layer gets"><g font-size="14">';
  s+='<text x="0" y="51" style="font-weight:700">Sent</text>';
  for(var j=0;j<6;j++){var x=X0+j*ST;s+='<rect class="bx" x="'+x+'" y="'+(H?20:26)+'" width="'+BW+'" height="'+(H?50:40)+'" rx="5"/><text x="'+(x+BW/2)+'" y="'+(H?42:51)+'" text-anchor="middle" style="font-weight:700">P'+(j+1)+'</text>'+(H?'<text x="'+(x+BW/2)+'" y="60" text-anchor="middle" style="font-size:11px;fill:var(--muted)">'+(nar?'N(S) ':'N(S) = ')+j+'</text>':'')}
  s+='<line x1="'+X0+'" y1="84" x2="'+(VW-6)+'" y2="84" style="stroke:var(--line);stroke-dasharray:4 4"/><text x="'+((X0+VW)/2)+'" y="102" text-anchor="middle" style="fill:var(--muted);font-size:12.5px">'+(H?'HDLC link':'PPP link')+'</text>';
  s+='<text x="0" y="142" style="font-weight:700;font-size:'+(nar?12.5:14)+'px">Network</text><text x="0" y="160" style="font-weight:700;font-size:'+(nar?12.5:14)+'px">layer gets</text>';
  r.got.forEach(function(g,j){var x=X0+j*ST,y=126,lost=g.st==='lost',nob=g.st==='nobody',cls=g.st==='again'||g.st==='late'?'hl':'bx',st=lost||nob?'stroke:var(--bad);stroke-dasharray:5 4;fill:none':g.st==='swap'?'fill:var(--amber-soft);stroke:var(--amber)':'';
    s+='<rect class="'+cls+'" x="'+x+'" y="'+y+'" width="'+BW+'" height="40" rx="5" style="'+st+'"/><text x="'+(x+BW/2)+'" y="'+(y+25)+'" text-anchor="middle" style="font-weight:700;'+(lost||nob?'fill:var(--bad);text-decoration:line-through':'')+'">'+g.t+'</text>';
    var tag=lost?(nar?'lost':'dropped'):nob?(nar?'?':'to whom?'):g.st==='again'?(nar?'again':'resent'):g.st==='late'?(nar?'later':'after RR'):g.st==='swap'?(nar?'swap':'out of order'):'';if(tag)s+='<text x="'+(x+BW/2)+'" y="'+(y+58)+'" text-anchor="middle" style="font-size:12px;fill:'+(lost||nob?'var(--bad)':'var(--muted)')+'">'+tag+'</text>'});
  if(ev==='multi')s+='<text x="'+(nar?0:X0)+'" y="222" style="font-size:13px"><tspan style="fill:var(--muted)">Address field in every frame: </tspan><tspan class="mono" style="font-weight:700">'+r.addr+'</tspan></text>';
  return s+'</g></svg>'}
function m3_svc(host){m3_css();host.classList.add('m3-w');var pr='PPP',ev='noise';
  var EV=[['normal','A normal day'],['noise','Noise hits P3'],['swamp','Sender faster than receiver'],['order','P3 and P4 swap places'],['multi','A third station joins']];
  host.innerHTML='<div class="ctl" style="margin-top:0"><span class="lbl">Protocol</span><button data-pr="PPP">PPP</button><button data-pr="HDLC">HDLC, to compare</button></div><div class="ctl">'+EV.map(function(e){return '<button data-ev="'+e[0]+'">'+e[1]+'</button>'}).join('')+'</div>'+
   '<div class="dg" data-o style="margin-top:8px"></div><p class="note" data-n></p><p class="lbl" style="margin-top:14px">The professor\'s list for PPP</p><div class="m3-two" data-ul></div>';
  function draw(){m3_press(host,'data-pr',pr);m3_press(host,'data-ev',ev);var r=m3_svcRun(pr,ev);
    host.querySelector('[data-o]').innerHTML=m3_svcSvg(pr,ev,r,m3_narrow(host));
    host.querySelector('[data-n]').innerHTML='<span class="muted">'+r.rep.join(' · ')+'</span><br>'+r.note;
    host.querySelector('[data-ul]').innerHTML='<div><b>Provided</b>'+m3_ul(m3_SVC_P,r.hi[0]===0?r.hi[1]:-1)+'</div><div><b>Not provided</b>'+m3_ul(m3_SVC_N,r.hi[0]===1?r.hi[1]:-1)+'</div>'}
  host.querySelectorAll('[data-pr]').forEach(function(b){b.onclick=function(){pr=b.dataset.pr;draw()}});
  host.querySelectorAll('[data-ev]').forEach(function(b){b.onclick=function(){ev=b.dataset.ev;draw()}});draw()}

/* ---------- PPP frame size, on the slide's frame strip ---------- */
function m3_fsizeSvg(p,fl,es,pr,fcs){var k=fl+es,r=DL.pppsize({payload:p,special:k,protocol:pr,fcs:fcs});
  var F=[['Flag',60,'1 byte',1],['Address',80,'1 byte',1],['Control',80,'1 byte',1],['Protocol',90,'1–2 bytes',pr],['Payload',150,'variable',p+k],['FCS',80,'2–4 bytes',fcs],['Flag',60,'1 byte',1]];
  var x=20,s='<svg viewBox="0 0 640 124" role="img" aria-label="PPP frame with the byte count of each field, total '+r.total_bytes+' bytes"><g font-size="13">';
  F.forEach(function(f,j){var hot=j===4&&k>0||j===3||j===5;
    s+='<text x="'+(x+f[1]/2)+'" y="16" text-anchor="middle" style="fill:var(--muted)">'+f[2].replace('–','-')+'</text><rect class="'+(j===4?'hl':'bx')+'" x="'+x+'" y="26" width="'+f[1]+'" height="40"/><text x="'+(x+f[1]/2)+'" y="51" text-anchor="middle" style="font-weight:700">'+f[0]+'</text>';
    s+='<text x="'+(x+f[1]/2)+'" y="88" text-anchor="middle" style="font-weight:700;'+(hot?'fill:var(--accent)':'')+'">'+f[3]+' byte'+(f[3]===1?'':'s')+'</text>';
    if(j===4)s+='<text x="'+(x+f[1]/2)+'" y="108" text-anchor="middle" style="fill:var(--muted)">'+p+' data + '+k+' escape</text>';x+=f[1]});
  return {svg:s+'</g></svg>',r:r}}
function m3_fsize(host){m3_css();host.classList.add('m3-w');var p=300,fl=2,es=1,pr=2,fcs=2;
  host.innerHTML='<div class="m3-rng"><label for="m3-fp">IP packet (payload): <b data-v="p"></b> bytes</label><input id="m3-fp" type="range" min="0" max="1500" step="1" value="300"></div>'+
   '<div class="m3-rng"><label for="m3-ff">Bytes equal to the flag 01111110: <b data-v="f"></b></label><input id="m3-ff" type="range" min="0" max="8" step="1" value="2"></div>'+
   '<div class="m3-rng"><label for="m3-fe">Bytes equal to the escape 01111101: <b data-v="e"></b></label><input id="m3-fe" type="range" min="0" max="8" step="1" value="1"></div>'+
   '<div class="ctl"><span class="lbl">Protocol field</span><button data-pr="1">1 byte</button><button data-pr="2">2 bytes</button></div><div class="ctl"><span class="lbl">FCS</span><button data-fc="2">2 bytes</button><button data-fc="4">4 bytes</button></div>'+
   '<div class="dg" data-o style="margin-top:10px"></div><p class="note" data-n></p><p class="lbl" style="margin-top:12px">What stuffing did inside the payload</p><div class="m3-chips" data-c></div><p class="muted" style="font-size:14px;margin-top:8px">7E = 01111110 (flag), 7D = 01111101 (escape). The rule: put an escape byte in front of each one.</p>';
  var iP=host.querySelector('#m3-fp'),iF=host.querySelector('#m3-ff'),iE=host.querySelector('#m3-fe');
  function draw(){if(fl+es>p){es=Math.max(0,p-fl);if(fl>p)fl=p}iF.value=fl;iE.value=es;
    m3_press(host,'data-pr',pr);m3_press(host,'data-fc',fcs);
    host.querySelector('[data-v="p"]').textContent=p;host.querySelector('[data-v="f"]').textContent=fl;host.querySelector('[data-v="e"]').textContent=es;
    var o=m3_fsizeSvg(p,fl,es,pr,fcs),r=o.r;host.querySelector('[data-o]').innerHTML=o.svg;
    host.querySelector('[data-n]').innerHTML='Flag + address + control + protocol + stuffed payload + FCS + flag<br><span class="mono">'+r.working.replace(/ = \d+$/,'')+'</span> = <b>'+r.total_bytes+' bytes</b> on the wire. '+(fl+es?'Stuffing added <b>'+(fl+es)+'</b> byte'+(fl+es>1?'s':'')+', all inside the payload.':'No flag-like or escape-like bytes, so stuffing adds nothing.')+' Everything except the packet itself costs <b>'+(r.total_bytes-p)+'</b> bytes.';
    var c='';for(var j=0;j<fl;j++)c+='<span class="m3-grp"><span class="m3-chip esc">7D</span><span class="m3-chip sp">7E</span></span>';for(j=0;j<es;j++)c+='<span class="m3-grp"><span class="m3-chip esc">7D</span><span class="m3-chip sp">7D</span></span>';
    host.querySelector('[data-c]').innerHTML=c||'<span class="muted">Nothing to stuff.</span>'}
  iP.oninput=function(){p=+iP.value;draw()};iF.oninput=function(){fl=+iF.value;draw()};iE.oninput=function(){es=+iE.value;draw()};
  host.querySelectorAll('[data-pr]').forEach(function(b){b.onclick=function(){pr=+b.dataset.pr;draw()}});
  host.querySelectorAll('[data-fc]').forEach(function(b){b.onclick=function(){fcs=+b.dataset.fc;draw()}});draw()}

/* ---------- PPP phases: step a link through the slide's diagram ---------- */
function m3_phPath(mode){return DL.pppphases({auth:mode==='none'?'none':'chap',ok:mode!=='fail'}).phases}
function m3_phases(host){m3_css();host.classList.add('m3-w');var mode='auth',k=m3_phPath('auth').length-1;
  host.innerHTML='<div class="ctl" style="margin-top:0"><span class="lbl">Login</span><button data-lg="auth">Agreed, and it works</button><button data-lg="none">No authentication</button><button data-lg="fail">Agreed, but it fails</button></div>'+
   '<div class="dg" data-o style="margin-top:8px"></div><div class="ctl"><button data-bk>Back</button><button data-nx class="go">Next event</button><span class="muted" data-pos></span></div><p class="note" data-n></p>';
  function draw(){m3_press(host,'data-lg',mode);var P=m3_phPath(mode),ph=P[k].phase,edges=[],vis=[];
    for(var j=0;j<=k;j++){vis.push(P[j].phase);if(j)edges.push(P[j-1].phase+'>'+P[j].phase)}
    var last=k?edges[edges.length-1]:null,e=last?m3_ED[last]:null;
    var nar=m3_narrow(host);if(nar&&last)e=m3_EDc[last];host.querySelector('[data-o]').innerHTML=m3_phSvg({cur:ph,edges:edges,fail:mode==='fail',visited:vis,dot:e?e.p:null,nar:nar});if(nar&&last)e=m3_ED[last];
    var ev=e?'<span class="ok-t">'+e.lab[3]+(e.lab2?' '+e.lab2[3]:'')+'.</span> ':'';
    var wire=P[k].protocol!=='none'?' <span class="muted">On the wire: '+P[k].carries+', protocol field <span class="mono">'+P[k].protocol+'</span>.</span>':'';
    var txt=k===P.length-1?'<b>Back to Dead.</b> The carrier is gone. Visited: '+P.map(function(x){return x.phase}).join(' → ')+'.'+(mode==='none'?' Authenticate was skipped by the dashed arrow.':mode==='fail'?' Network and Open were never reached, so no address and no data.':' Every phase was used.'):m3_PHTXT[ph];
    host.querySelector('[data-n]').innerHTML=ev+txt+wire+(last==='Authenticate>Terminate'?'<br><span class="muted">This dotted arrow is not on the professor\'s diagram. His C2 solution uses it.</span>':'');
    host.querySelector('[data-pos]').textContent='Event '+k+' of '+(P.length-1);host.querySelector('[data-bk]').disabled=k===0;host.querySelector('[data-nx]').textContent=k>=P.length-1?'Step through it':'Next event'}
  host.querySelectorAll('[data-lg]').forEach(function(b){b.onclick=function(){mode=b.dataset.lg;k=m3_phPath(mode).length-1;draw()}});
  host.querySelector('[data-nx]').onclick=function(){k=k>=m3_phPath(mode).length-1?0:k+1;draw()};host.querySelector('[data-bk]').onclick=function(){if(k>0)k--;draw()};
  draw()}

/* ---------- multiplexing: the receiver sorts frames by protocol field ---------- */
var m3_SESS=[['0xC021','Configure-Request'],['0xC021','Configure-Ack'],['0xC223','Challenge'],['0xC223','Response'],['0xC223','Success'],['0x8021','Configure-Request'],['0x8021','Address offer'],['0x0021','Web request'],['0x0021','Web page'],['0xC021','Terminate-Request'],['0xC021','Terminate-Ack']];
var m3_PROTO_SHORT=['LCP','PAP','CHAP','IPCP','IP data','Multilink'];
/* phone: the label in a box, fanning out to the six protocols in two rows */
function m3_demuxSmall(v){var idx=-1;m3_PROTO.forEach(function(r,j){if(r[0]===v)idx=j});
  var s='<svg viewBox="0 0 380 186" style="max-width:460px" role="img" aria-label="The protocol field sends the payload to one of six protocols"><g font-size="13">';
  s+='<rect class="hl" x="110" y="4" width="160" height="40" rx="6"/><text x="190" y="21" text-anchor="middle" style="font-size:11.5px">Protocol field</text><text x="190" y="38" text-anchor="middle" class="mono" style="font-weight:700;font-size:14px">'+(v||'?')+'</text>';
  m3_PROTO.forEach(function(r,j){var x=4+(j%3)*126,y=j<3?76:132,cx=x+59,on=j===idx;
    if(on)s+=m3_ln(190,44,cx,y,true)+m3_head(190,44,cx,y,true);
    s+='<rect class="'+(on?'hl':'bx')+'" x="'+x+'" y="'+y+'" width="118" height="46" rx="6"'+(on?' style="stroke-width:2.5"':' opacity=".75"')+'/><text x="'+cx+'" y="'+(y+20)+'" text-anchor="middle" style="font-weight:700">'+m3_PROTO_SHORT[j]+'</text><text x="'+cx+'" y="'+(y+37)+'" text-anchor="middle" class="mono" style="font-size:12px;fill:var(--muted)">'+r[0]+'</text>'});
  if(v&&idx<0)s+='<text x="300" y="30" style="fill:var(--bad);font-weight:700">✗ no match</text>';
  return s+'</g></svg>'}
function m3_demuxSvg(v,msg){var idx=-1;m3_PROTO.forEach(function(r,j){if(r[0]===v)idx=j});
  var s='<svg viewBox="0 0 640 236" role="img" aria-label="A PPP frame whose protocol field sends its payload to one of six protocols">'+(v?m3_pppStrip(['7E','FF','03',v,msg,'CRC','7E'],false):m3_pppStrip(['7E','FF','03','?','','CRC','7E'],false))+'<g font-size="13">';
  var px=285;
  m3_PROTO.forEach(function(r,j){var x=5+j*105,cx=x+50,on=j===idx;
    s+=m3_ln(px,98,cx,150,on)+(on?m3_head(px,98,cx,150,true):'');
    s+='<rect class="'+(on?'hl':'bx')+'" x="'+x+'" y="150" width="100" height="48" rx="6"'+(on?' style="stroke-width:2.5"':'')+'/><text x="'+cx+'" y="171" text-anchor="middle" style="font-weight:700">'+m3_PROTO_SHORT[j]+'</text><text x="'+cx+'" y="189" text-anchor="middle" class="mono" style="font-size:12px;fill:var(--muted)">'+r[0]+'</text>'});
  if(v&&idx<0)s+='<text x="'+px+'" y="128" text-anchor="middle" style="fill:var(--bad);font-weight:700">✗ no protocol in the table</text>';
  return s+'</g></svg>'}
function m3_demux(host){m3_css();host.classList.add('m3-w');var k=-1,v=null,msg='',cnt=[0,0,0,0,0,0],note='The link is quiet. Press <b>Next frame</b> to start the home router\'s session.';
  host.innerHTML='<div class="ctl" style="margin-top:0"><button data-nx class="go">Next frame</button><button data-rs class="ghost">Start over</button><span class="muted" data-pos></span></div>'+
   '<div class="ctl"><label class="lbl" for="m3-dm">Or write the protocol field yourself</label><select id="m3-dm" class="in mono" style="max-width:150px;min-width:130px;flex:none">'+m3_PROTO.map(function(r){return '<option>'+r[0]+'</option>'}).join('')+'<option>0x1234</option></select><button data-sd>Send it</button></div>'+
   '<div data-o style="margin-top:8px"></div><p class="note" data-n></p><table class="plain m3-tbl" data-t style="margin-top:10px"></table>';
  function deliver(val,m){v=val;msg=m;var j=-1;m3_PROTO.forEach(function(r,i){if(r[0]===val)j=i});
    if(j<0){note='<b class="mono">'+val+'</b> is not in the protocol table. The receiver reads the label, finds no protocol for it, and has nowhere to hand this payload.';return}
    cnt[j]++;var r=m3_PROTO[j];note='Protocol field <b class="mono">'+val+'</b>, so the receiver hands this payload to <b>'+r[1]+'</b>: '+r[2].charAt(0).toLowerCase()+r[2].slice(1)+'. Same link, same flag, address and control bytes; <b>only the label changed</b>.'}
  function draw(){host.querySelector('[data-o]').innerHTML=m3_narrow(host)?'<div class="dg"><svg viewBox="0 0 640 100" role="img" aria-label="The PPP frame on the link">'+m3_pppStrip(['7E','FF','03',v||'?',v?msg:'','CRC','7E'],false)+'</svg></div><div class="dg" style="margin-top:6px">'+m3_demuxSmall(v)+'</div>':'<div class="dg">'+m3_demuxSvg(v,msg)+'</div>';host.querySelector('[data-n]').innerHTML=note;
    host.querySelector('[data-pos]').textContent=k>=0?'Session frame '+(k+1)+' of '+m3_SESS.length:'';
    host.querySelector('[data-nx]').textContent=k>=m3_SESS.length-1?'Run the session again':'Next frame';
    host.querySelector('[data-t]').innerHTML='<tr><th>Protocol field</th><th>Protocol</th><th>Role</th><th>Frames</th></tr>'+[['0xC021','<b>LCP</b>','Establish, maintain, configure and terminate the link'],['0xC023','<b>PAP</b> (an AP)','Authentication by sending a password'],['0xC223','<b>CHAP</b> (an AP)','Authentication by challenge and response'],['0x8021','<b>IPCP</b> (an NCP)','Configure the link for IP'],['0x0021','<b>IP data</b>','User data from the network layer'],['0x003D','<b>Multilink fragment</b>','A piece of a logical PPP frame']].map(function(r,j){return '<tr class="'+(r[0]===v?'on':'')+'"><td class="mono">'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td><td class="mono">'+cnt[j]+'</td></tr>'}).join('')}
  host.querySelector('[data-nx]').onclick=function(){if(k>=m3_SESS.length-1){k=-1;cnt=[0,0,0,0,0,0]}k++;deliver(m3_SESS[k][0],m3_SESS[k][1]);draw()};
  host.querySelector('[data-sd]').onclick=function(){var val=host.querySelector('#m3-dm').value,j=-1;m3_PROTO.forEach(function(r,i){if(r[0]===val)j=i});deliver(val,j>=0?m3_PROTO_SHORT[j]+' message':'payload');draw()};
  host.querySelector('[data-rs]').onclick=function(){k=-1;v=null;cnt=[0,0,0,0,0,0];note='The link is quiet. Press <b>Next frame</b> to start the home router\'s session.';draw()};
  draw()}

/* ---------- hotel: scrub through the stay, watch the protocol field ---------- */
var m3_HOTEL=[['Establish','Agree the house rules','Agree frame size and how to log in','LCP (0xC021)','0xC021','Configure-Request'],['Authenticate','Show your ID','Prove who the user is','CHAP (0xC223) or PAP','0xC223','Challenge'],['Network','Get your room key','Get an IP address','IPCP (0x8021)','0x8021','Configure-Request'],['Open','Use the hotel','Send and receive IP packets','IP (0x0021)','0x0021','IP packet'],['Terminate','Check out','Close the link','LCP (0xC021)','0xC021','Terminate-Request']];
function m3_hotelVal(k,au){return k===1?(au==='PAP'?['0xC023','ID + password']:['0xC223','Challenge']):[m3_HOTEL[k][4],m3_HOTEL[k][5]]}
function m3_hotel(host){m3_css();host.classList.add('m3-w');var k=0,au='CHAP';
  host.innerHTML='<div class="m3-rng"><label for="m3-ht">Stage of the stay: <b data-v></b></label><input id="m3-ht" type="range" min="0" max="4" step="1" value="0"></div>'+
   '<div class="ctl"><button data-bk>Back</button><button data-nx class="go">Next</button></div><div class="ctl"><span class="lbl">ID check with</span><button data-au="CHAP">CHAP</button><button data-au="PAP">PAP</button></div>'+
   '<table class="plain m3-tbl" data-t style="margin-top:12px"></table><div class="dg" data-o style="margin-top:10px"></div><p class="note" data-n></p><p class="lbl" style="margin-top:12px">Protocol field over the whole stay</p><div class="m3-chips" data-c></div>';
  var rng=host.querySelector('#m3-ht');
  function draw(){rng.value=k;m3_press(host,'data-au',au);host.querySelector('[data-v]').textContent=m3_HOTEL[k][1];var V=m3_hotelVal(k,au);
    host.querySelector('[data-t]').innerHTML='<tr><th>Phase</th><th>At the hotel</th><th>What PPP does</th><th>Protocol (field)</th></tr>'+m3_HOTEL.map(function(r,j){return '<tr class="'+(j===k?'on':'')+'"><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td><td>'+(j===1?(au==='PAP'?'PAP (0xC023) or CHAP':'CHAP (0xC223) or PAP'):r[3])+'</td></tr>'}).join('');
    host.querySelector('[data-o]').innerHTML='<svg viewBox="0 0 640 100" role="img" aria-label="PPP frame with protocol field '+V[0]+'">'+m3_pppStrip(['7E','FF','03',V[0],V[1],'CRC','7E'],false)+'</svg>';
    host.querySelector('[data-n]').innerHTML='At the hotel: <b>'+m3_HOTEL[k][1].toLowerCase()+'</b>. On the link: '+m3_HOTEL[k][2].charAt(0).toLowerCase()+m3_HOTEL[k][2].slice(1)+', in the <b>'+m3_HOTEL[k][0]+'</b> phase, with protocol field <b class="mono">'+V[0]+'</b>.'+(k===4?' Same value as at check-in: <b>LCP both opens and closes the link</b>.':k===1?' Switch the ID check to see the label change.':'');
    host.querySelector('[data-c]').innerHTML=m3_HOTEL.map(function(r,j){return '<span class="m3-chip'+(j===k?' now':'')+(j>k?'" style="opacity:.4':'')+'">'+m3_hotelVal(j,au)[0]+'</span>'}).join('<span class="muted">→</span>');
    host.querySelector('[data-bk]').disabled=k===0;host.querySelector('[data-nx]').disabled=k===4}
  rng.oninput=function(){k=+rng.value;draw()};host.querySelector('[data-nx]').onclick=function(){if(k<4)k++;draw()};host.querySelector('[data-bk]').onclick=function(){if(k>0)k--;draw()};
  host.querySelectorAll('[data-au]').forEach(function(b){b.onclick=function(){au=b.dataset.au;draw()}});draw()}

/* ---------- multilink: four fragments over two channels ---------- */
var m3_MLS=[0.4,0.75,1.25,1.5,2.5,3],m3_MLF=['one ','larg','e pa','yload'];
/* fragment j (0-based) goes on channel j%2+1; each channel sends its fragments back to back; time unit = one fragment on channel 1 */
function m3_mlTimes(sp){var T=[1,1/sp],t=[0,0];return m3_MLF.map(function(_,j){var c=j%2;t[c]+=T[c];return {j:j,c:c,s:t[c]-T[c],e:t[c]}})}
function m3_mlOrder(sp){return m3_mlTimes(sp).slice().sort(function(a,b){return a.e-b.e}).map(function(x){return x.j})}
function m3_multiSvg(sp,seq,nar){var tm=m3_mlTimes(sp),ord=m3_mlOrder(sp),mx=Math.max.apply(null,tm.map(function(x){return x.e})),VW=nar?380:600,X0=nar?72:110,XW=VW-X0-(nar?12:20),sc=XW/mx,FS=nar?92:145,FW=nar?86:130,HW=nar?34:50;
  var s='<svg viewBox="0 0 '+VW+' 310" style="max-width:'+(nar?460:680)+'px" role="img" aria-label="A logical PPP frame split into four fragments on channels 1 and 2, with their arrival times"><g font-size="13">';
  s+='<rect class="hl" x="'+(nar?6:60)+'" y="6" width="'+(nar?368:480)+'" height="36" rx="6"/><text x="'+(VW/2)+'" y="29" text-anchor="middle" style="font-weight:700">Logical PPP frame: one large payload</text>';
  m3_MLF.forEach(function(f,k){var x=(nar?6:20)+k*FS,c=x+FW/2;s+='<line class="ln" x1="'+c+'" y1="42" x2="'+c+'" y2="68"/><rect class="bx" x="'+x+'" y="68" width="'+FW+'" height="38" rx="4"/><rect x="'+x+'" y="68" width="'+HW+'" height="38" style="fill:var(--ink)"/><text x="'+(x+HW/2)+'" y="'+(seq?84:92)+'" text-anchor="middle" style="fill:var(--card);font-weight:700;font-size:'+(nar?12:13)+'px">PPP</text>'+(seq?'<text x="'+(x+HW/2)+'" y="100" text-anchor="middle" style="fill:var(--card);font-size:11px">'+(nar?'#':'seq ')+(k+1)+'</text>':'')+'<text x="'+(x+HW+(FW-HW)/2)+'" y="92" text-anchor="middle" class="mono" style="font-weight:700">'+(nar?'':'"')+f.replace(/ /g,'·')+(nar?'':'"')+'</text><text x="'+c+'" y="124" text-anchor="middle" style="fill:var(--muted)">Channel '+(k%2+1)+'</text>'});
  s+='<text x="'+X0+'" y="156" style="fill:var(--muted);font-size:12px">time →</text>';
  [0,1].forEach(function(c){var y=172+c*48;s+='<text x="0" y="'+(y+22)+'" style="font-weight:700">Channel '+(c+1)+'</text><line x1="'+X0+'" y1="'+(y+30)+'" x2="'+(X0+XW)+'" y2="'+(y+30)+'" style="stroke:var(--line)"/>'});
  tm.forEach(function(t){var y=172+t.c*48,x=X0+t.s*sc,w=(t.e-t.s)*sc,rank=ord.indexOf(t.j)+1;
    s+='<rect class="bx" x="'+x.toFixed(1)+'" y="'+y+'" width="'+Math.max(w-2,8).toFixed(1)+'" height="28" rx="4"/><text x="'+(x+w/2).toFixed(1)+'" y="'+(y+19)+'" text-anchor="middle" style="font-weight:700">'+(t.j+1)+'</text>';
    s+='<circle cx="'+(x+w-2).toFixed(1)+'" cy="'+(y-2)+'" r="10" style="fill:var(--accent)"/><text x="'+(x+w-2).toFixed(1)+'" y="'+(y+3)+'" text-anchor="middle" style="fill:var(--card);font-size:12px;font-weight:700">'+rank+'</text>'});
  s+='<text x="'+X0+'" y="290" style="fill:var(--muted);font-size:12px">Numbered circle = the order the fragment arrives in.</text>';
  return s+'</g></svg>'}
function m3_multi(host){m3_css();host.classList.add('m3-w');var si=3,seq=true;
  host.innerHTML='<div class="m3-rng"><label for="m3-ml">Channel 2 is <b data-v></b> as fast as channel 1</label><input id="m3-ml" type="range" min="0" max="5" step="1" value="3"></div>'+
   '<div class="ctl"><span class="lbl">Sequence numbers</span><button data-sq="1">On</button><button data-sq="0">Off</button></div><div class="dg" data-o style="margin-top:8px"></div><p class="note" data-n></p>';
  var rng=host.querySelector('#m3-ml');
  function draw(){var sp=m3_MLS[si],ord=m3_mlOrder(sp),inOrder=ord.join()==='0,1,2,3';m3_press(host,'data-sq',seq?1:0);
    host.querySelector('[data-v]').textContent=sp+'×';
    host.querySelector('[data-o]').innerHTML=m3_multiSvg(sp,seq,m3_narrow(host));
    var got=ord.map(function(j){return m3_MLF[j]}).join(''),fixed=m3_MLF.join('');
    host.querySelector('[data-n]').innerHTML='Fragments arrive in the order <b>'+ord.map(function(j){return j+1}).join(', ')+'</b>'+(inOrder?', which happens to be right this time.':'. Fragments on the faster channel overtake the others.')+'<br>'+
      (seq?'With sequence numbers the receiver sorts them by position and rebuilds <b class="mono">"'+fixed+'"</b>.':'Without sequence numbers the receiver can only join them as they come: <b class="mono">"'+got+'"</b>'+(inOrder?'. Correct here, but only by luck.':', <span class="no-t">scrambled</span>.'))+
      ' <span class="muted">Each fragment\'s frame has protocol field 0x003D.</span>'}
  rng.oninput=function(){si=+rng.value;draw()};host.querySelectorAll('[data-sq]').forEach(function(b){b.onclick=function(){seq=b.dataset.sq==='1';draw()}});draw()}

/* ---------- C2: the solution table, computed from the login ---------- */
function m3_c2Rows(au,ok){var P=DL.pppphases({auth:au,ok:ok}).phases,A=au.toUpperCase();
  return P.map(function(x,j){var c={Dead:j?'Carrier dropped':'No carrier',Establish:'LCP negotiation (agree on '+A+')',Authenticate:au==='pap'?'PAP: ID + '+(ok?'password → accepted':'wrong password → rejected'):'CHAP: challenge, response from '+(ok?'the password → success':'the wrong password → failure'),Network:'IPCP: get an IP address',Open:'IP data',Terminate:'LCP terminate'}[x.phase];
    return [x.phase,c,x.protocol==='none'?'none':x.protocol]})}
function m3_c2(host){m3_css();host.classList.add('m3-w');var au='pap',ok=false;
  host.innerHTML='<div class="ctl" style="margin-top:0"><span class="lbl">Login with</span><button data-au="pap">PAP</button><button data-au="chap">CHAP</button><span class="lbl" style="margin-left:8px">Password</span><button data-ok="0">Wrong</button><button data-ok="1">Right</button></div>'+
   '<div class="dg" data-o style="margin-top:8px"></div><table class="plain m3-tbl" data-t style="margin-top:8px"></table><p class="note" data-n></p>';
  function draw(){m3_press(host,'data-au',au);m3_press(host,'data-ok',ok?1:0);var R=m3_c2Rows(au,ok),D=DL.pppphases({auth:au,ok:ok}),vis=R.map(function(r){return r[0]}),edges=[];
    for(var j=1;j<vis.length;j++)edges.push(vis[j-1]+'>'+vis[j]);
    host.querySelector('[data-o]').innerHTML=m3_phSvg({edges:edges,fail:true,visited:vis,nar:m3_narrow(host)});
    host.querySelector('[data-t]').innerHTML='<tr><th>Phase</th><th>Carries</th><th>Protocol field</th></tr>'+R.map(function(r){return '<tr><td><b>'+r[0]+'</b></td><td>'+r[1]+'</td><td class="mono">'+(r[2]==='none'?'none':r[2])+'</td></tr>'}).join('');
    var nv={Network:'Network (no IPCP, so no IP address)',Open:'Open (no IP data)'};
    host.querySelector('[data-n]').innerHTML=D.never_reached.length?'Never reached: <b>'+D.never_reached.map(function(n){return nv[n]||n}).join('</b> and <b>')+'</b>. The failed login takes the dotted arrow from Authenticate straight to Terminate.'+(au==='chap'?' With CHAP the steps change, but the path and the missing phases are the same; only the Authenticate value changes, to <span class="mono">0xC223</span>.':''):'Every phase is reached. A good login goes on to Network (IPCP, <span class="mono">0x8021</span>) and Open (IP, <span class="mono">0x0021</span>), so the table gains two rows.'}
  host.querySelectorAll('[data-au]').forEach(function(b){b.onclick=function(){au=b.dataset.au;draw()}});
  host.querySelectorAll('[data-ok]').forEach(function(b){b.onclick=function(){ok=b.dataset.ok==='1';draw()}});draw()}

Object.assign(AFTER,{
  m3_modes:function(){m3_modes(document.getElementById('m3-modes'))},
  m3_addr:function(){m3_addr(document.getElementById('m3-addr'))},
  m3_ctl:function(){m3_ctlWidget(document.getElementById('m3-ctl'))},
  m3_phone:function(){m3_phone(document.getElementById('m3-phone'))},
  m3_h1:function(s){var h=document.getElementById('m3-h1');h.classList.add('only-last');stepPlayer(h,s.steps)},
  m3_h2:function(s){var h=document.getElementById('m3-h2');h.classList.add('only-last');stepPlayer(h,s.steps)},
  m3_c1:function(){m3_c1Fig(document.getElementById('m3-c1'))},
  m3_dnr:function(){m3_drillNr(document.getElementById('m3-dnr'))},
  m3_dctl:function(){m3_drillCtl(document.getElementById('m3-dctl'))},
  m3_svc:function(){m3_svc(document.getElementById('m3-svc'))},
  m3_fsize:function(){m3_fsizeFig(document.getElementById('m3-fsize'))},
  m3_phases:function(){m3_phases(document.getElementById('m3-phases'))},
  m3_demux:function(){m3_demux(document.getElementById('m3-demux'))},
  m3_auth:function(){m3_auth(document.getElementById('m3-auth'))},
  m3_hotel:function(){m3_hotel(document.getElementById('m3-hotel'))},
  m3_p1:function(s){var h=document.getElementById('m3-p1');h.classList.add('only-last');stepPlayer(h,s.steps)},
  m3_p2:function(s){var h=document.getElementById('m3-p2');h.classList.add('only-last');stepPlayer(h,s.steps)},
  m3_drive:function(){m3_driveFig(document.getElementById('m3-drive'))},
  m3_multi:function(){m3_multi(document.getElementById('m3-multi'))},
  m3_c2:function(){m3_c2Fig(document.getElementById('m3-c2'))},
  m3_dppp:function(){m3_drillPpp(document.getElementById('m3-dppp'))},
  m3_dproto:function(){m3_drillProto(document.getElementById('m3-dproto'))}
});

Object.assign(WN3,{
  m3_modes:'Model on the professor\'s NRM/ABM figure: toggle mode (NRM/ABM) and link (point-to-point/multipoint), give a station data. NRM: primary sends a command and B responds; a secondary with data waits for the primary\'s poll (P=1) then responds (F=1); with B and C the primary polls B then C. ABM: either combined station sends at once, both can; ABM multipoint is refused (point-to-point only). Slide bullets light up.',
  m3_addr:'Model: choose Primary to B, Primary to C, B to Primary, C to Primary; the HDLC frame\'s one address field always holds the secondary (B or C), a "to" address going down and a "from" address coming back; an envelope-style row shows the primary P would be one of the two addresses every time, so it carries no information.',
  m3_ctl:'Not on a deck slide since the 2026-12-13 rewrite (pending Practice, design/teaching/pending/m3-practice.md). Control-field decoder, opens on C1 a from the slides: the student flips 8 bits or types them; shows type (first bit 0 = I, 10 = S, 11 = U), N(S), P/F, N(R), S name. No preset buttons. Class values: C1 a 00101110 = I N(S)=2 P/F=1 N(R)=6; b 10000011 = S RR N(R)=3; c 10010101 = S REJ N(R)=5. U-frame codes not decoded (not on slides).',
  m3_phone:'Phone-call model: A says hello (U SABM + UA), next part (I N(S)=0,1,2.. mod 8), bye (U DISC + UA); B says uh-huh (S RR N(R)=next expected), hold on (S RNR, A then blocked until RR), say that again (S REJ N(R)=last part, A goes back to it), my reply (I with B\'s own N(S) and piggybacked N(R)). Data before hello is refused. The U/I/S table row lights up.',
  m3_h1:'Step player: SABM, UA, I N(S)=0, I N(S)=1, RR N(R)=2 between bank routers A and B.',
  m3_h2:'Step player: I N(S)=2 corrupted (CRC fails), REJ N(R)=2, I N(S)=2 again, B sends I N(S)=0 N(R)=3 (piggybacked ACK, own numbering), DISC, UA.',
  m3_c1:'Worked solution of class activity C1, static, no controls; the slide text gives the same answer with binary working (110 = 4 + 2 + 0 = 6, 011 = 3, 101 = 5). Top: one address field is enough because only the secondary is ever addressed (the primary writes it as a to address, the secondary as a from address). Then the three control fields split into their groups with labels: a. 0 010 1 110 = I-frame, N(S) = 2, P/F = 1, N(R) = 6; b. 10 00 0 011 = S-frame RR, acknowledges up to N(R) = 3; c. 10 01 0 101 = S-frame REJ, resend from N(R) = 5. The step-by-step decoder is for Practice.',
  m3_dnr:'Pending Practice drill (no longer a deck slide): A sends I-frames with given N(S) (mod 8, often wrapping); scenario all ok -> RR, ok but busy -> RNR, bad frame with go-back -> REJ N(R)=bad, bad frame only -> SREJ N(R)=bad. RR/RNR N(R) = last + 1 mod 8. Use dlcalc hdlcreply.',
  m3_dctl:'Pending Practice drill (no longer a deck slide): decode random 8-bit control fields (pick I/S/U, then N(S), name, P/F, N(R)) or build the 8 bits from a description. Use dlcalc hdlcctl / hdlcenc.',
  m3_svc:'Trouble model: six frames P1-P6 over PPP or HDLC. Noise on P3: PPP silently discards it (5 of 6 delivered), HDLC REJ N(R)=2 and resends N(S)=2..5. Fast sender: PPP loses P4-P6 (no flow control, buffer 3), HDLC RNR N(R)=3 then RR N(R)=3. P3/P4 swap: PPP delivers out of order (no sequence numbers), HDLC REJ N(R)=2. Third station: PPP address always 11111111 cannot name C, HDLC names C. Slide Provided/Not provided lists light up.',
  m3_fsize:'Static frame strip on the professor\'s PPP frame format, no controls: Flag 1, Address 1, Control 1, Protocol 2, Payload 300 + 3, FCS 2, Flag 1 = 311 bytes for a 300-byte IP packet holding two 7E (flag-like) bytes and one 7D (escape-like) byte; a magnified payload shows a 7D added in front of each 7E and 7D. Only the payload grows from stuffing. Total = 1+1+1+protocol(1 or 2)+(payload+escapes)+FCS(2 or 4)+1.',
  m3_phases:'Phase walker on the professor\'s phase diagram: login agreed and works (Dead, Establish, Authenticate, Network, Open, Terminate, Dead), no authentication (dashed Establish -> Network), or fails (dotted Authenticate -> Terminate, not on the slide, from C2). Next event lights each arrow and shows what is on the wire and its protocol field. Opens complete: the whole path of the chosen login drawn on the diagram, on the last event (Back to Dead); Back, Next event and Step through it are optional.',
  m3_demux:'Demultiplexing model: the session\'s frames arrive in order (C021 x2, C223 x3, 8021 x2, 0021 x2, C021 x2) and each goes to LCP, PAP, CHAP, IPCP, IP data or Multilink by its protocol field; the student can also send 0xC021, 0xC023, 0xC223, 0x8021, 0x0021, 0x003D or an unknown 0x1234 (no handler). The slide table counts frames per protocol.',
  m3_auth:'PAP vs CHAP: student logs in with a password; shows wire frames and the eavesdropper\'s notebook; replay succeeds for PAP (password seen) and fails for CHAP (new challenge). f is a toy function.',
  m3_hotel:'Not on a deck slide since the 2026-12-13 QA pass (the hotel table now opens the PPP in action slide). Hotel scrubber on the professor\'s hotel table: Establish house rules LCP 0xC021, Authenticate show ID CHAP 0xC223 (or PAP 0xC023 when toggled), Network room key IPCP 0x8021, Open use the hotel IP 0x0021, Terminate check out LCP 0xC021; the PPP frame strip shows the current protocol field and a chip row shows the sequence.',
  m3_p1:'Step player: LCP Configure-Request, Configure-Ack (C021), CHAP Challenge, Response, Success (C223).',
  m3_p2:'Step player: IPCP Configure-Request, address offer 203.0.113.25 (8021), IP web request and page (0021), LCP Terminate-Request and Ack (C021), back to Dead.',
  m3_drive:'Not on a deck slide since the 2026-12-13 rewrite; its table now closes the C2 slide. Static table, no controls: the seven PPP phases as rows and three sessions as columns, each cell the protocol field of that phase\'s frames: CHAP right password: Dead, Establish (LCP 0xC021), Authenticate (CHAP 0xC223), Network (IPCP 0x8021), Open (IP 0x0021), Terminate (LCP 0xC021), Dead. PAP wrong password (C2): Dead, Establish (LCP), Authenticate (PAP 0xC023, failed), Terminate (LCP), Dead; never reached Network and Open. No login: Dead, Establish, Network, Open, Terminate, Dead; Authenticate skipped. The event-by-event version is for Practice. Use dlcalc pppphases.',
  m3_multi:'Multilink model on the professor\'s figure: fragments 1-4 ("one ","larg","e pa","yload") on channels 1,2,1,2, each channel sends back to back; slider sets channel 2 speed 0.4, 0.75, 1.25, 1.5 (default), 2.5, 3 times channel 1. Arrival orders: 1,3,2,4 / 1,2,3,4 / 2,1,4,3 / 2,1,4,3 / 2,4,1,3 / 2,4,1,3. Sequence numbers off joins in arrival order (scrambled); on rebuilds "one large payload". Protocol field 0x003D.',
  m3_c2:'Worked solution of class activity C2, static, no controls (the slide text also has the three-session table: CHAP right password, PAP wrong password, no login): the phase path Dead, Establish, Authenticate (wrong password, outlined), Terminate, Dead, with Network and Open drawn dashed as never reached; under it the professor\'s table: Dead, no carrier, no protocol field; Establish, LCP negotiation (agree on PAP), 0xC021; Authenticate, PAP ID + wrong password, rejected, 0xC023; Terminate, LCP terminate, 0xC021; Dead, carrier dropped. Never reached: Network (no IPCP, no IP address) and Open (no IP data). The slide phase diagram has no failed-login arrow; the solution goes Authenticate to Terminate.',
  m3_dppp:'Pending Practice drill (no longer a deck slide) of random PPP frame sizes: escape bytes added = flag-like + escape-like bytes, total = 1+1+1+protocol+(payload+escapes)+FCS+1. Use dlcalc pppsize.',
  m3_dproto:'Pending Practice drill (no longer a deck slide): protocol field value <-> protocol <-> role, 4 options: C021 LCP, C023 PAP, C223 CHAP, 8021 IPCP, 0021 IP, 003D multilink.'
});

CH3_SCOPE+='Module 3 covers HDLC (bit-oriented, point-to-point and multipoint; NRM with primary/secondaries vs ABM with combined stations; I-, S-, U-frames; flag 01111110, address = the secondary as to/from address, control 1-2 bytes, FCS 2- or 4-byte CRC; control field bits I 0|N(S)|P/F|N(R), S 10|code|P/F|N(R), U 11|code|P/F|code; N(S) and N(R) 3 bits mod 8; S codes RR 00, RNR 10, REJ 01, SREJ 11; a bank-router session with SABM, UA, I-frames, RR, REJ, piggybacking, DISC; class question C1) and PPP (services provided and not provided; frame flag, address 11111111, control 00000011, protocol 1-2 bytes, payload up to 1500 bytes byte-stuffed with escape 01111101, FCS 2-4 bytes; transition phases Dead, Establish, Authenticate, Network, Open, Terminate; protocol field values LCP 0xC021, PAP 0xC023, CHAP 0xC223, IPCP 0x8021, IP 0x0021, multilink 0x003D; PAP two-step vs CHAP three-way; hotel analogy; home router to ISP session; multilink PPP with sequence numbers; class question C2 on a failed PAP login). ';

LESSON.keyPoints.push(
  'In the HDLC control field, a first bit of <b>0</b> means an <b>I-frame</b>, <b>10</b> an <b>S-frame</b> and <b>11</b> a <b>U-frame</b>. N(S) is the frame\'s own number, <mark>N(R) is the next frame expected</mark>, both mod 8. RR 00, RNR 10, REJ 01, SREJ 11.',
  'A PPP frame is flag 7E, address FF, control 03, the <b>protocol field</b> (0xC021 LCP, 0xC023 PAP, 0xC223 CHAP, 0x8021 IPCP, 0x0021 IP), the payload, a CRC and a closing flag. PPP has no flow control and no sequence numbers.',
  'PPP phases run in order: <mark>Dead, Establish, Authenticate, Network, Open, Terminate, Dead</mark>. A link with no login skips Authenticate, and a failed login goes from Authenticate straight to Terminate.'
);

QB.push(
{id:'Q3-18',src:'Book (Forouzan 6e), Ch. 3, Q3-18; also asked as class activity C1, first part on Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 9',imp:1,keyWhy:'M3 slide 9 class activity C1',sec:3,kind:'written',form:'Original: written',ansFrom:'ours',
 prompt:'<p>Explain why there is only one address field (instead of two) in an HDLC frame.</p>',
 model:'<p>In HDLC, every frame goes between the <b>primary</b> station and a <b>secondary</b> station. Secondaries never talk to each other, and there is only one primary, so its address carries no information. The only address worth carrying is the <b>secondary\'s</b>.</p><p>So the single address field always holds the secondary\'s address. When the primary sends the frame, it is a <b>"to" address</b> (which secondary should take it). When a secondary sends the frame, it is a <b>"from" address</b> (which secondary is answering).</p>',
 points:['All communication is between the primary and a secondary (never secondary to secondary)','There is only one primary, so its address is not needed','The field holds the secondary\'s address','It is a "to" address when the primary sends and a "from" address when the secondary sends'],
 why:'Same field, same value, two meanings depending on the direction. This is also the first part of class question C1.'}
);
