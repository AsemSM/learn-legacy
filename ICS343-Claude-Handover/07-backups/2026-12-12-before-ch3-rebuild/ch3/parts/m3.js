/* ===================== MODULE 3: HDLC and PPP ===================== */
S.push(
/* opener */
{s:3,t:'Module 3',h:'HDLC and PPP: the rules that run a link',
 idea:`<p>Modules 1 and 2 gave you the parts. A <b>flag</b> marks where a frame starts and ends, <b>stuffing</b> stops data from looking like a flag, and a <b>CRC</b> catches damaged frames. Parts aren't a protocol yet. Two machines sharing a link also have to agree on who may talk, how frames are numbered, how a receiver says "got it" or "send that again", and how the link is opened and closed.</p><p>A <b>data-link control (DLC) protocol</b> is that full set of rules. This module covers two real ones. <b>HDLC</b> is the classic: bit-oriented, with numbered frames and acknowledgments. <b>PPP</b> is what a home router uses to talk to its ISP: byte-oriented, no numbering, but with login and address setup built in. Both run on <mark>point-to-point links</mark>, and HDLC can also run on multipoint links.</p><p>Module 4 moves to broadcast links, where many stations share one medium. That leads to Ethernet in Chapter 4, whose frame has the same skeleton you'll see here: addresses, a field saying what's inside, the data, and a CRC.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 600 170" role="img" aria-label="Module 1 and 2 feed into module 3, which leads to module 4 and Chapter 4"><g font-size="14">
<rect class="bx" x="10" y="14" width="170" height="54" rx="8"/><text x="95" y="37" text-anchor="middle">Module 1</text><text x="95" y="57" text-anchor="middle" style="fill:var(--muted)">flags, stuffing</text>
<rect class="bx" x="10" y="98" width="170" height="54" rx="8"/><text x="95" y="121" text-anchor="middle">Module 2</text><text x="95" y="141" text-anchor="middle" style="fill:var(--muted)">CRC</text>
<line class="ln" x1="180" y1="41" x2="226" y2="74"/><line class="ln" x1="180" y1="125" x2="226" y2="96"/>
<rect class="hl" x="228" y="48" width="160" height="74" rx="8"/><text x="308" y="78" text-anchor="middle" class="lb">Module 3</text><text x="308" y="100" text-anchor="middle">HDLC and PPP</text>
<line class="ln" x1="388" y1="85" x2="420" y2="85"/>
<rect class="bx" x="420" y="14" width="170" height="54" rx="8"/><text x="505" y="37" text-anchor="middle">Module 4</text><text x="505" y="57" text-anchor="middle" style="fill:var(--muted)">shared links</text>
<rect class="bx" x="420" y="98" width="170" height="54" rx="8"/><text x="505" y="121" text-anchor="middle">Chapter 4</text><text x="505" y="141" text-anchor="middle" style="fill:var(--muted)">Ethernet frames</text>
<line class="ln" x1="505" y1="68" x2="505" y2="98"/></g></svg></div>`,
 key:'A DLC protocol = framing + CRC + rules for numbering, acknowledging and managing the link.'},

/* NRM and ABM */
{s:3,t:'HDLC transfer modes',h:'Who is allowed to talk first?',
 idea:`<p><b>HDLC</b> (High-level Data Link Control) is <b>bit-oriented</b>. A frame is just a string of bits between two flags, 01111110, and bit stuffing from Module 1 keeps that pattern out of the data. HDLC runs on point-to-point and multipoint links, and it has two <b>transfer modes</b>, two ways of deciding who talks.</p><p>Think of a classroom and a phone call. In <b>NRM</b>, normal response mode, one <b>primary</b> station is the teacher. It sends <b>commands</b>, and the <b>secondary</b> stations only <b>respond</b>. NRM works point-to-point or multipoint, one primary with several secondaries. In <b>ABM</b>, asynchronous balanced mode, the two ends are equals, like two people on a phone call. ABM is <b>point-to-point only</b>, and each end is a <b>combined</b> station, <mark>primary and secondary at the same time</mark>, so either side can send whenever it has something to say. ABM is the common mode today.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 600 150" role="img" aria-label="NRM: one primary linked to two secondaries. ABM: two combined stations linked both ways"><g font-size="14">
<text x="10" y="18" class="lb">NRM</text>
<rect class="hl" x="10" y="58" width="100" height="40" rx="6"/><text x="60" y="83" text-anchor="middle">Primary</text>
<line class="ln" x1="110" y1="78" x2="170" y2="48"/><line class="ln" x1="110" y1="78" x2="170" y2="112"/>
<rect class="bx" x="170" y="28" width="110" height="38" rx="6"/><text x="225" y="52" text-anchor="middle">Secondary</text>
<rect class="bx" x="170" y="94" width="110" height="38" rx="6"/><text x="225" y="118" text-anchor="middle">Secondary</text>
<text x="330" y="18" class="lb">ABM</text>
<rect class="bx" x="330" y="58" width="100" height="40" rx="6"/><text x="380" y="83" text-anchor="middle">Combined</text>
<rect class="bx" x="490" y="58" width="100" height="40" rx="6"/><text x="540" y="83" text-anchor="middle">Combined</text>
<line class="ln" x1="430" y1="71" x2="490" y2="71"/><path d="M490 71l-8-4v8z" style="fill:var(--ink)"/>
<line class="ln" x1="430" y1="86" x2="490" y2="86"/><path d="M430 86l8-4v8z" style="fill:var(--ink)"/></g></svg></div>
<p class="body" style="margin-top:12px">Sort each statement: NRM or ABM?</p><div id="m3-modes"></div>`,after:'m3_modes',
 key:'NRM: one primary commands, secondaries respond. ABM: two combined stations, point-to-point only, the common mode.'},

/* frame types and fields */
{s:3,t:'HDLC frames',h:'Three frame types, one skeleton',
 idea:`<p>Every HDLC frame has the same outer skeleton: <b>Flag, Address, Control</b>, then something or nothing, then <b>FCS, Flag</b>. What sits in the middle decides the type.</p><p>The <b>flag</b> is 01111110 at both ends. The <b>address</b> field names the <b>secondary</b> station, either as a "to" or a "from" address (next slide explains why one is enough). The <b>control</b> field is 1 or 2 bytes and carries the flow and error control information, including the bits that say which type the frame is. The <b>FCS</b>, frame check sequence, is a 2- or 4-byte <b>CRC</b> computed exactly the way you did it in Module 2. If the receiver's CRC check fails, the frame is bad.</p><p>Three types fill the middle differently. An <b>I-frame</b> (information) carries <b>user data</b>, and its control field can carry an acknowledgment for the other direction at the same time. That's called <b>piggybacking</b>. An <b>S-frame</b> (supervisory) has <mark>no data field at all</mark>. It exists only for flow and error control. A <b>U-frame</b> (unnumbered) carries management information, used to manage the link itself.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 620 190" role="img" aria-label="I-frame: flag, address, control, user information, FCS, flag. S-frame: flag, address, control, FCS, flag. U-frame: flag, address, control, management info, FCS, flag"><g font-size="13">${m3_frameRow(20,'I-frame','User information')}${m3_frameRow(80,'S-frame',null)}${m3_frameRow(140,'U-frame','Management info')}</g></svg></div>`,
 ex:`<p>Take an S-frame with a one-byte address, a one-byte control field and a 2-byte FCS. On the wire it is <code>01111110</code>, 8 address bits, 8 control bits, 16 CRC bits, <code>01111110</code>. That's 6 bytes and not a single byte of user data, because the whole message of an S-frame lives in those 8 control bits.</p>`,
 key:'I = user data (can piggyback an ACK). S = flow and error control only. U = link management. FCS = the Module 2 CRC.'},

/* one address field */
{s:3,t:'Address field',h:'Why one address is enough',
 idea:`<p>An envelope has two addresses, the receiver's and the sender's. An HDLC frame has only one address field. Before you read why, think about who ever talks to whom in HDLC.</p>`,
 b:`<div id="m3-addr"></div>`,after:'m3_addr',
 ex:`<p>In HDLC every exchange is between the <b>primary</b> and a <b>secondary</b>. Secondaries never talk to each other, and there is only one primary, so the primary's address would carry no information. That leaves one address worth writing down: the <b>secondary's</b>.</p><p>The same field changes meaning with the direction. When the <b>primary</b> sends, the address is a <mark>"to" address</mark>, naming the secondary that should take the frame. When a <b>secondary</b> sends, the same field is a <b>"from" address</b>, telling the primary who answered. In the C1 class question and in book question Q3-18, this is the whole answer.</p>`,
 key:'The address field always names the secondary: "to" when the primary sends, "from" when the secondary sends.'},

{s:3,t:'Check · HDLC frame types',q:'Which HDLC frame type is used only for flow and error control and carries no user data?',
 o:['I-frame','S-frame','U-frame','Any frame whose control field starts with 0'],a:1,
 why:'The <b>S-frame</b> (supervisory) is flag, address, control, FCS, flag. Its whole job is in the control field: RR, RNR, REJ or SREJ.',
 whyNot:{0:'I-frames carry user data. They can also carry an ACK, but data is their job.',2:'U-frames manage the link itself (open, close), and carry management information.',3:'A control field starting with 0 is exactly the I-frame, which carries data.'},
 hint:'Which type has nothing between the control field and the FCS?'},

/* control field */
{s:3,t:'Control field',h:'Eight bits that run the conversation',
 idea:`<p>The control field is where HDLC does its real work. Read it <b>first bit on the left</b>. The first bits give the type: <b>0</b> means I-frame, <b>10</b> means S-frame, <b>11</b> means U-frame. The rest depends on the type.</p><p>Two numbers matter most. <b>N(S)</b>, the send number, is this frame's <b>own number</b>. Only I-frames have it, because only they carry data that needs counting. <b>N(R)</b>, the receive number, is the number of the <mark>next frame expected</mark> from the other side, which makes it an acknowledgment of everything before it. Each number is 3 bits, so they run 0 to 7 and then wrap back to 0.</p><p>The <b>P/F</b> bit is poll/final. From the primary it means "poll, please answer", from a secondary it means "final, that's my last frame". <span class="muted">(The slide only names this bit, the meaning is from the book.)</span> In a U-frame there are no numbers. Its 2 + 3 code bits name the command, such as SABM, UA or DISC.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 580 200" role="img" aria-label="Control field layouts. I-frame: 0, N(S) 3 bits, P/F, N(R) 3 bits. S-frame: 1, 0, code 2 bits, P/F, N(R) 3 bits. U-frame: 1, 1, code 2 bits, P/F, code 3 bits"><g font-size="14">${m3_ctlLayout()}</g></svg></div>`,
 ex:`<p>Control field <code>0 010 1 110</code>. The first bit is 0, so it's an I-frame. N(S) = 010 = <b>2</b>, so this is data frame 2. P/F = 1. N(R) = 110 = <b>6</b>, so the sender has received the other side's frames up to 5 and expects 6 next. One frame does two jobs: it carries data frame 2 one way and acknowledges frames 0 to 5 coming the other way.</p>`,
 key:'First bit 0 = I, 10 = S, 11 = U. N(S) = my own number. N(R) = the next one I expect.'},

/* S-frame codes */
{s:3,t:'S-frame codes',h:'Four ways to say "got it" or "send again"',
 idea:`<p>An S-frame's two code bits choose one of four messages. All four carry N(R), but what N(R) points at changes.</p><p><b>RR</b>, receive ready, is the plain acknowledgment: <mark>frames up to N(R) − 1 arrived</mark>, send N(R) next. <b>RNR</b>, receive not ready, acknowledges the same way but adds "I'm busy, slow down". <b>REJ</b>, reject, is a negative acknowledgment: frame N(R) was bad, so resend <b>from N(R)</b>, that frame and everything sent after it. <b>SREJ</b>, selective reject, is a negative acknowledgment for <b>one frame only</b>: resend just frame N(R).</p><p>Watch the code values in an exam. They aren't in the order you'd guess: RNR is <b>10</b> and REJ is <b>01</b>.</p>`,
 b:`<table class="plain"><tr><th>Code</th><th>Name</th><th>Meaning</th></tr><tr><td class="mono">00</td><td><b>RR</b>, receive ready</td><td>ACK: frames up to N(R) − 1 received</td></tr><tr><td class="mono">10</td><td><b>RNR</b>, receive not ready</td><td>ACK, but receiver busy: slow down</td></tr><tr><td class="mono">01</td><td><b>REJ</b>, reject</td><td>NAK: resend from N(R)</td></tr><tr><td class="mono">11</td><td><b>SREJ</b>, selective reject</td><td>NAK for one frame only</td></tr></table>`,
 ex:`<p>A has sent frames 3, 4 and 5. If all three arrive fine, B sends <b>RR, N(R) = 6</b>. If they arrive fine but B's buffer is full, it sends <b>RNR, N(R) = 6</b>. If frame 4 fails the CRC check, B sends <b>REJ, N(R) = 4</b> and A goes back and resends 4 and 5. With <b>SREJ, N(R) = 4</b>, A resends only 4.</p>`,
 key:'RR 00, RNR 10, REJ 01, SREJ 11. RR with N(R) = 6 means "0 to 5 arrived, send 6".'},

{s:3,t:'Your turn',h:'Decode any control field',
 idea:`<p>Tap the bits to flip them, or type 8 bits in the box. The decoder splits the field the way the receiver does: first the type bits, then the numbers. Try the presets, then make your own, for example an S-frame REJ asking for frame 5.</p>`,
 b:`<div id="m3-ctl"></div>`,after:'m3_ctl'},

{s:3,t:'Check · N(R) in an RR',q:'B sends an S-frame RR with N(R) = 5. What does it tell A?',
 o:['Frame 5 arrived correctly','Frames up to 4 arrived, and B expects frame 5 next','Frame 5 was damaged, resend from 5','Only frame 5 must be sent again'],a:1,
 why:'N(R) is the <b>next frame expected</b>. RR with N(R) = 5 acknowledges everything up to <b>N(R) − 1 = 4</b> and asks for 5.',
 whyNot:{0:'Off by one. N(R) names the frame B is waiting for, not the last one it got.',2:'That would be REJ (code 01), a negative acknowledgment.',3:'That would be SREJ (code 11).'},
 hint:'Is N(R) the last frame received or the next one expected?'},

/* phone call */
{s:3,t:'Three frames, one phone call',h:'U opens and closes, I talks, S says uh-huh',
 idea:`<p>The three frame types map neatly onto a phone call. <b>U-frames</b> manage the link itself: "Hello, can we talk?" "OK." and at the end "Bye." The real names are <b>SABM</b> (set asynchronous balanced mode, "let's talk as equals"), <b>UA</b> (unnumbered acknowledgment, "OK") and <b>DISC</b> (disconnect). <b>I-frames</b> are the conversation itself: the data, numbered with N(S), and able to carry an ACK. <b>S-frames</b> are the little noises a listener makes without saying anything new: "Uh-huh" (RR), "Hold on" (RNR), "Say that again" (REJ, SREJ).</p><p>Next, a real session: two bank branches whose routers are joined by a <mark>leased line running HDLC</mark>.</p>`,
 b:`<div id="m3-phone"></div>`,after:'m3_phone',
 key:'U = open and close the call. I = the conversation. S = uh-huh, hold on, say that again.'},

/* HDLC in action 1 */
{s:3,t:'HDLC in action',h:'Opening the link and sending data',
 idea:`<p>Router A at one bank branch needs to send a funds-transfer file to Router B at another branch. Their leased line runs HDLC in ABM, so both are combined stations. Step through it and watch which frame type does each job.</p>`,
 b:`<div id="m3-h1"></div>`,after:'m3_h1',
 steps:[
  {show:function(){return m3_seq(m3_H1,0,{L:'Router A',R:'Router B'})},why:'<b>U: SABM.</b> A asks "can we talk, as equals?" SABM sets up the link in asynchronous balanced mode.'},
  {show:function(){return m3_seq(m3_H1,1,{L:'Router A',R:'Router B'})},why:'<b>U: UA.</b> B says "OK, accepted." The link is up. No data has moved yet, these are U-frames managing the link.'},
  {show:function(){return m3_seq(m3_H1,2,{L:'Router A',R:'Router B'})},why:'<b>I: data, N(S) = 0.</b> A sends the first part of the file. Numbering starts at 0.'},
  {show:function(){return m3_seq(m3_H1,3,{L:'Router A',R:'Router B'})},why:'<b>I: data, N(S) = 1.</b> A sends the next part <b>without waiting</b> for an ACK of frame 0. Numbering lets several frames be in flight.'},
  {show:function(){return m3_seq(m3_H1,4,{L:'Router A',R:'Router B'})},why:'<b>S: RR, N(R) = 2.</b> B says "got 0 and 1, send 2." B has no data of its own, so it uses an S-frame: <mark>just an ACK, no data</mark>.'}
 ],
 key:'SABM and UA open the link. I-frames count up with N(S). RR with N(R) = 2 acknowledges 0 and 1.'},

/* HDLC in action 2 */
{s:3,t:'HDLC in action',h:'An error, a reply, and goodbye',
 idea:`<p>The file transfer continues. This time noise hits the line. Predict first, then step through the rest of the session.</p>`,
 b:`<div id="m3-h2p"></div><div id="m3-h2" style="margin-top:14px"></div>`,after:'m3_h2',
 steps:[
  {show:function(){return m3_seq(m3_H2,0,{L:'Router A',R:'Router B'})},why:'<b>I: data, N(S) = 2.</b> Noise corrupts it on the way. B runs the CRC check on the FCS and it <b>fails</b>.'},
  {show:function(){return m3_seq(m3_H2,1,{L:'Router A',R:'Router B'})},why:'<b>S: REJ, N(R) = 2.</b> B: "frame 2 was bad, resend from 2." A negative acknowledgment, and N(R) points at the bad frame.'},
  {show:function(){return m3_seq(m3_H2,2,{L:'Router A',R:'Router B'})},why:'<b>I: data, N(S) = 2.</b> A resends frame 2, and this time the CRC check passes.'},
  {show:function(){return m3_seq(m3_H2,3,{L:'Router A',R:'Router B'})},why:'<b>I: data, N(S) = 0, N(R) = 3.</b> B now has data of its own, so it sends an I-frame and <mark>piggybacks the ACK</mark> for frame 2 inside it. Its N(S) is 0 because each direction counts its own frames from 0.'},
  {show:function(){return m3_seq(m3_H2,4,{L:'Router A',R:'Router B'})},why:'<b>U: DISC.</b> A: "I\'m done, let\'s hang up."'},
  {show:function(){return m3_seq(m3_H2,5,{L:'Router A',R:'Router B'})},why:'<b>U: UA.</b> B: "OK." The link is closed. U-frames opened it and U-frames close it.'}
 ],
 key:'A failed CRC check brings REJ with N(R) = the bad frame. An I-frame can carry the ACK. DISC and UA close the link.'},

{s:3,t:'Drill',h:'Be router B',
 idea:`<p>A sends some I-frames. You are B: decide which S-frame to send back and what its N(R) is. Watch for the wrap after 7, and for what REJ's N(R) points at. The working shows the control field you'd send, too.</p>`,
 b:`<div id="m3-dnr"></div>`,after:'m3_dnr'},

{s:3,t:'Class question C1',h:'Reading HDLC frames',
 idea:`<p>This is the C1 question from your slides. Its first part, why one address field is enough, was the address slide. Now decode each control field, first bit on the left. Split it into the type bits first, then read the numbers.</p>`,
 b:`<div id="m3-c1a"></div><div id="m3-c1b" style="margin-top:16px"></div><div id="m3-c1c" style="margin-top:16px"></div>`,after:'m3_c1'},

{s:3,t:'Drill',h:'Decode and build control fields',
 idea:`<p>Two directions. <b>Decode</b>: you get 8 bits, name the type, then read the fields. <b>Build</b>: you get a description, write the 8 bits. Fresh problem every time.</p>`,
 b:`<div id="m3-dctl"></div>`,after:'m3_dctl'},

{s:3,t:'Check · REJ',q:'A sends I-frames with N(S) = 3, 4, 5, 6. Frame 4 fails B\'s CRC check, and B uses REJ. What does B send, and what does A do?',
 o:['REJ, N(R) = 5. A resends 5 and 6','REJ, N(R) = 4. A resends 4, 5 and 6','REJ, N(R) = 4. A resends only frame 4','RR, N(R) = 4. A resends 4, 5 and 6'],a:1,
 why:'REJ\'s N(R) points at the <b>bad frame</b>, 4, and means "resend <b>from</b> 4". So A goes back and resends 4, 5 and 6.',
 whyNot:{0:'N(R) names the bad frame itself, not the one after it.',2:'Resending only one frame is SREJ (code 11), not REJ.',3:'RR is a positive ACK. Nothing would tell A that frame 4 was bad.'},
 hint:'REJ means "resend from N(R)". What does "from" include?'},

{s:3,t:'Check · numbering wraps',q:'A sends I-frames with N(S) = 6, 7, 0 and all three arrive correctly. B answers with RR. What is N(R)?',
 o:['0','1','8','3'],a:1,
 why:'B expects the frame after 0. With 3-bit numbers, the sequence goes 6, 7, 0, <b>1</b>.',
 whyNot:{0:'That is the last frame received. N(R) is the next one expected.',2:'8 needs 4 bits. N(R) has only 3, so after 7 it wraps to 0.',3:'That counts the frames instead of naming the next number.'},
 hint:'3 bits means numbers 0 to 7. What comes after 0?'},

/* PPP services */
{s:3,t:'PPP',h:'What PPP does, and what it leaves out',
 idea:`<p><b>PPP</b>, the Point-to-Point Protocol, is the DLC protocol a home router (or a dial-up modem before it) uses on its one link to the ISP. Its design is deliberately simple compared with HDLC.</p><p>PPP <b>provides</b> a frame format for exchanging data, link negotiation and establishment, payloads from several network-layer protocols, optional <b>authentication</b> (logging in), and network-address configuration (handing out an IP address). PPP does <b>not</b> provide flow control. It has no real error control: there is a CRC, but a bad frame is <b>silently discarded</b> and nobody asks for it again. It has <mark>no sequence numbers</mark>, so frames may even arrive out of order, and it has no addressing for multipoint links.</p><p>So PPP drops HDLC's N(S) and N(R) completely, and recovering lost data is left to the layers above. In exchange it gains the things a home connection needs: logging in and getting an address.</p>`,
 b:`<div id="m3-svc"></div>`,after:'m3_svc',
 key:'PPP provides framing, link setup, login, address configuration. No flow control, no sequence numbers, bad frames silently dropped.'},

{s:3,t:'Check · PPP services',q:'Which of these is NOT a service PPP provides?',
 o:['Optional authentication','Network-address configuration','Flow control','Carrying payloads from several network-layer protocols'],a:2,
 why:'PPP has <b>no flow control</b>, no sequence numbers and no real error control. Those were left out to keep it simple.',
 whyNot:{0:'Authentication (PAP or CHAP) is one of PPP\'s optional services.',1:'PPP can configure the network address, for example IPCP gives the home router an IP address.',3:'The protocol field lets PPP carry several network-layer payloads.'}},

/* PPP frame */
{s:3,t:'PPP frame',h:'An HDLC-style frame with a protocol label',
 idea:`<p>A PPP frame looks a lot like an HDLC frame, with one important addition. The <b>flag</b> is the same 01111110, one byte at each end. The <b>address</b> is always <b>11111111</b>, the broadcast address. On a point-to-point link there is only one other end, so "everyone" means "the other end". The <b>control</b> field is the constant <b>00000011</b>. Since neither ever changes, they carry no real information.</p><p>The new field is the <b>protocol</b> field, 1 or 2 bytes. It says <mark>what the payload carries</mark>: user data, or one of PPP's own control protocols (LCP, an AP, an NCP). The <b>payload</b> is up to 1500 bytes by default, and is padded if it's short. The <b>FCS</b> is a standard 2- or 4-byte CRC.</p><p>PPP is <b>byte-oriented</b>, so it uses byte stuffing from Module 1. Before any byte in the payload that looks like the flag or like the escape byte, it inserts the escape byte <b>01111101</b>. You can practise that in Module 1's byte-stuffing tool.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 640 120" role="img" aria-label="PPP frame: flag 1 byte, address 1 byte, control 1 byte, protocol 1 to 2 bytes, payload variable, FCS 2 to 4 bytes, flag 1 byte">${m3_pppStrip(null,true)}</svg></div>`,
 ex:`<p>In hex, a PPP frame carrying an IP packet starts <code>7E FF 03 00 21</code>: flag, address, control, then the protocol field 0x0021, which means "IP data inside". Then come the IP packet's bytes, the FCS, and a closing <code>7E</code>.</p><p>Count the cost for a 100-byte IP packet with no flag-like bytes inside, using a 2-byte protocol field and a 2-byte FCS: 1 + 1 + 1 + 2 + 100 + 2 + 1 = <b>108 bytes</b> on the wire.</p>`,
 key:'Flag 7E · address FF · control 03 · protocol 1 to 2 bytes · payload ≤ 1500 bytes · FCS 2 to 4 bytes · flag 7E.'},

{s:3,t:'Your turn',h:'Size a PPP frame',
 idea:`<p>Same counting, with stuffing. Each flag-like or escape-like byte in the payload gets one escape byte in front of it, so it adds one byte to the frame.</p>`,
 b:`<div id="m3-fsize"></div><p class="lbl" style="margin-top:18px">Drill: fresh frames</p><div id="m3-dppp"></div>`,after:'m3_fsize'},

/* transition phases */
{s:3,t:'PPP transition phases',h:'From no wire to surfing, and back',
 idea:`<p>A PPP link can't carry IP packets the moment a cable is plugged in. It has to agree the rules, maybe check who is logging in, and get an IP address first. PPP tracks this with <b>transition phases</b>.</p><p>It starts in <b>Dead</b>: no carrier, nothing on the line. When a <b>carrier is detected</b>, it moves to <b>Establish</b>, where the two ends negotiate options using LCP. When the <b>options are agreed</b>, it goes to <b>Authenticate</b>, or straight to <b>Network</b> if no authentication was agreed. After a <b>successful authentication</b> it reaches <b>Network</b>, where the network layer gets configured, for example an IP address. Then it is <mark>Open: the only phase where user data flows</mark>. When the user is <b>done</b>, it goes to <b>Terminate</b> to close the link, and when the <b>carrier is dropped</b>, it's back to Dead.</p>`,
 b:`<div id="m3-phases"></div>`,after:'m3_phases',
 key:'Dead → Establish → (Authenticate) → Network → Open → Terminate → Dead. Data flows only in Open.'},

/* multiplexing */
{s:3,t:'PPP multiplexing',h:'One link, many protocols, one label',
 idea:`<p>During a session, several different protocols take turns on the same link. <b>LCP</b>, the Link Control Protocol, establishes, maintains, configures and terminates the link. An <b>AP</b>, authentication protocol, checks the user: <b>PAP</b> or <b>CHAP</b>. An <b>NCP</b>, network control protocol, configures the link for a network layer, for example <b>IPCP</b> for IP. And then there's the user data itself.</p><p>They all ride in ordinary PPP frames. The receiver tells them apart by the <b>protocol field</b>. That's what multiplexing means here: many protocols share one link, and <mark>the protocol field says which one this payload belongs to</mark>.</p><p>A pattern helps you remember the values: link and login protocols start with C (C021, C023, C223), and IPCP, 8021, is IP's own 0021 with an 8 in front.</p>`,
 b:`<table class="plain"><tr><th>Protocol field</th><th>Protocol</th><th>Role</th></tr><tr><td class="mono">0xC021</td><td><b>LCP</b></td><td>Establish, maintain, configure, terminate the link</td></tr><tr><td class="mono">0xC023</td><td><b>PAP</b> (an AP)</td><td>Authentication: password</td></tr><tr><td class="mono">0xC223</td><td><b>CHAP</b> (an AP)</td><td>Authentication: challenge and response</td></tr><tr><td class="mono">0x8021</td><td><b>IPCP</b> (an NCP)</td><td>Configure the link for IP</td></tr><tr><td class="mono">0x0021</td><td><b>IP data</b></td><td>User data from the network layer</td></tr><tr><td class="mono">0x003D</td><td><b>Multilink fragment</b></td><td>A piece of a logical PPP frame</td></tr></table><p class="lbl" style="margin-top:18px">Drill: read the label</p><div id="m3-dproto"></div>`,after:'m3_dproto',
 key:'0xC021 LCP · 0xC023 PAP · 0xC223 CHAP · 0x8021 IPCP · 0x0021 IP · 0x003D multilink.'},

{s:3,t:'Check · no authentication',q:'A PPP link is set up with no authentication. Right after the options are agreed in the Establish phase, which phase comes next?',
 o:['Authenticate','Network','Open','Terminate'],a:1,
 why:'With no authentication, the dashed arrow takes Establish straight to <b>Network</b>, where IPCP configures the network layer.',
 whyNot:{0:'Authenticate is skipped when no authentication was agreed.',2:'Open needs the network layer configured first, so Network comes before it.',3:'Terminate is for closing the link, nothing has failed here.'},
 hint:'Look for the dashed arrow on the phase diagram.'},

/* PAP vs CHAP */
{s:3,t:'PAP versus CHAP',h:'Sending the password, or proving you know it',
 idea:`<p>Both are authentication protocols, but they differ in one thing that matters a lot: whether the password crosses the link.</p><p><b>PAP</b>, Password Authentication Protocol, takes two steps. The user sends its <b>ID and password</b>, and the system accepts or denies. Simple, but the password travels across the link, where anyone listening can copy it.</p><p><b>CHAP</b>, Challenge Handshake Authentication Protocol, takes three. The system sends a random <b>challenge</b> value. The user sends back <b>f(challenge, password)</b>, the result of a function of the challenge and its password. The system knows the password too, so it computes the same thing and compares. <mark>The password is never sent</mark>, and because the challenge is new every time, an old response is useless next time.</p><p>Try it below: log in with each, then let an eavesdropper replay what it copied.</p>`,
 b:`<div id="m3-auth"></div>`,after:'m3_auth',
 key:'PAP: two steps, the password crosses the link. CHAP: three-way, only f(challenge, password) crosses.'},

{s:3,t:'Check · CHAP',q:'Which statement about CHAP is TRUE?',
 o:['The user sends its ID and password, and the system accepts or denies','The system sends a challenge, and the user returns a value computed from the challenge and the password','CHAP frames use protocol field 0xC023','CHAP runs in the Network phase, after IPCP'],a:1,
 why:'CHAP is a three-way handshake: challenge, response f(challenge, password), and the system compares. The password itself never crosses the link.',
 whyNot:{0:'That is PAP, the two-step method where the password is sent.',2:'0xC023 is PAP. CHAP is <b>0xC223</b>.',3:'Authentication happens in the Authenticate phase, before Network.'},
 hint:'Which method never sends the password?'},

/* hotel */
{s:3,t:'The whole session',h:'A PPP session is like checking in to a hotel',
 idea:`<p>Put the phases and the protocols together with a hotel stay. In <b>Establish</b> you agree the house rules: PPP agrees the frame size and how to log in, using <b>LCP (0xC021)</b>. In <b>Authenticate</b> you show your ID: PPP proves who the user is with <b>CHAP (0xC223)</b> or PAP. In <b>Network</b> you get your room key: PPP gets an IP address with <b>IPCP (0x8021)</b>. In <b>Open</b> you use the hotel: PPP sends and receives IP packets, <b>IP (0x0021)</b>. In <b>Terminate</b> you check out: PPP closes the link, again with <mark>LCP (0xC021), which both opens and closes the link</mark>.</p>`,
 b:`<p class="body">Tap the hotel steps in the order they happen.</p><div id="m3-hotel"></div>`,after:'m3_hotel',
 key:'Rules (LCP), ID (CHAP/PAP), room key (IPCP), use the hotel (IP), check out (LCP).'},

/* PPP in action 1 */
{s:3,t:'PPP in action',h:'Agreeing the rules and logging in',
 idea:`<p>A home router connects to its ISP. Each arrow is a PPP frame, labelled with what its protocol field says. Notice how the protocol field changes as the phases go by.</p>`,
 b:`<div id="m3-p1"></div>`,after:'m3_p1',
 steps:[
  {show:function(){return m3_seq(m3_P1,0,{L:'Home router',R:'ISP server'})},why:'<b>Establish.</b> LCP Configure-Request: "1500-byte frames, and log in with CHAP?" Protocol field <b>0xC021</b>.'},
  {show:function(){return m3_seq(m3_P1,1,{L:'Home router',R:'ISP server'})},why:'LCP Configure-Ack: "Agreed." The options are agreed, so the link is <b>established</b>.'},
  {show:function(){return m3_seq(m3_P1,2,{L:'Home router',R:'ISP server'})},why:'<b>Authenticate.</b> CHAP Challenge: "Prove who you are, here is a random number." Protocol field <b>0xC223</b>.'},
  {show:function(){return m3_seq(m3_P1,3,{L:'Home router',R:'ISP server'})},why:'CHAP Response: an answer made from the number and the password. The password itself isn\'t sent.'},
  {show:function(){return m3_seq(m3_P1,4,{L:'Home router',R:'ISP server'})},why:'CHAP Success: "Welcome!" The user is authenticated, so the link moves to <mark>the Network phase</mark>.'}
 ],
 key:'Establish uses LCP (0xC021). Authenticate uses CHAP (0xC223): challenge, response, success.'},

/* PPP in action 2 */
{s:3,t:'PPP in action',h:'Getting an address, surfing, hanging up',
 idea:`<p>The same session, continued. The user is logged in, but the home router still has no IP address.</p>`,
 b:`<div id="m3-p2"></div>`,after:'m3_p2',
 steps:[
  {show:function(){return m3_seq(m3_P2,0,{L:'Home router',R:'ISP server'})},why:'<b>Network.</b> IPCP Configure-Request: "I need an IP address." Protocol field <b>0x8021</b>.'},
  {show:function(){return m3_seq(m3_P2,1,{L:'Home router',R:'ISP server'})},why:'IPCP address offer: "Use 203.0.113.25." The network phase is done, so the link is <b>Open</b>.'},
  {show:function(){return m3_seq(m3_P2,2,{L:'Home router',R:'ISP server'})},why:'<b>Open.</b> The user opens a web page. The request rides in a PPP frame with protocol field <b>0x0021</b>, IP data.'},
  {show:function(){return m3_seq(m3_P2,3,{L:'Home router',R:'ISP server'})},why:'The page comes back in more PPP frames, still 0x0021.'},
  {show:function(){return m3_seq(m3_P2,4,{L:'Home router',R:'ISP server'})},why:'<b>Terminate.</b> LCP Terminate-Request: "I\'m done." Protocol field back to <b>0xC021</b>.'},
  {show:function(){return m3_seq(m3_P2,5,{L:'Home router',R:'ISP server'})},why:'LCP Terminate-Ack: "OK." Then the carrier drops and the link is <mark>back to Dead</mark>.'}
 ],
 key:'Network uses IPCP (0x8021), Open carries IP (0x0021), Terminate uses LCP (0xC021) again.'},

/* centerpiece */
{s:3,t:'Your turn',h:'Drive a PPP link yourself',
 idea:`<p>You control the events. Choose how the user logs in, then press the event that happens next in each phase. Every move shows the PPP frames that cross the link and their protocol field. Pick the wrong event and you'll be told why it can't happen yet.</p><p>Run the slide's story first (CHAP, right password). Then try the wrong PAP password from class question C2, and a link with no login at all, and see which phases get skipped.</p>`,
 b:`<div id="m3-drive"></div>`,after:'m3_drive'},

{s:3,t:'Check · protocol field',q:'A PPP frame arrives with protocol field 0x8021. What is in its payload?',
 o:['An IP packet with user data','An IPCP message configuring the link for IP','An LCP message negotiating the link','A CHAP challenge or response'],a:1,
 why:'<b>0x8021</b> is IPCP, the NCP for IP. It shows up in the Network phase, for example "I need an IP address".',
 whyNot:{0:'IP data is <b>0x0021</b>, without the 8.',2:'LCP is <b>0xC021</b>.',3:'CHAP is <b>0xC223</b>.'},
 hint:'IPCP is IP\'s value with an 8 in front.'},

/* multilink */
{s:3,t:'Multilink PPP',h:'One logical frame over several channels',
 idea:`<p>Sometimes one point-to-point link is made of <b>several channels</b>, and you want to use them all at once to go faster. <b>Multilink PPP</b> takes one <b>logical PPP frame</b> with a large payload, cuts the payload into fragments, and sends each fragment in its own actual PPP frame, spread across the channels. Those frames have protocol field <b>0x003D</b>, multilink fragment.</p><p>Here's the catch. Plain PPP has no sequence numbers, but fragments on different channels can arrive in a different order than they were sent. So multilink PPP <mark>needs a sequence number</mark> to show each fragment's position.</p>`,
 b:`<div class="dg"><svg viewBox="0 0 600 150" role="img" aria-label="A logical PPP frame with one large payload split into four actual PPP frames on channels 1, 2, 1, 2"><g font-size="13">
<rect class="hl" x="60" y="10" width="480" height="40" rx="6"/><text x="300" y="35" text-anchor="middle">Logical PPP frame: one large payload</text>
${[0,1,2,3].map(function(k){var x=20+k*145;return '<line class="ln" x1="'+(x+65)+'" y1="50" x2="'+(x+65)+'" y2="82"/><rect class="bx" x="'+x+'" y="82" width="130" height="34" rx="4"/><rect x="'+x+'" y="82" width="46" height="34" style="fill:var(--ink)"/><text x="'+(x+23)+'" y="104" text-anchor="middle" style="fill:var(--card);font-weight:700">PPP</text><text x="'+(x+88)+'" y="104" text-anchor="middle">Payload</text><text x="'+(x+65)+'" y="140" text-anchor="middle" style="fill:var(--muted)">Channel '+(k%2+1)+'</text>'}).join('')}</g></svg></div><div id="m3-multi" style="margin-top:14px"></div>`,after:'m3_multi',
 key:'Multilink PPP: fragments over several channels, protocol field 0x003D, and a sequence number to put them back in order.'},

/* C2 */
{s:3,t:'Class question C2',h:'When the login fails',
 idea:`<p>The C2 question from your slides. A laptop logs in to its ISP over PPP using <b>PAP</b>, and the user types the <b>wrong password</b>. List the phases from Dead back to Dead, give the protocol field in each phase's frames, and say which phases never happen.</p><p class="muted">The slide's phase diagram has no arrow for a failed login. The C2 solution sends it from Authenticate to Terminate, so that's what to use.</p>`,
 b:`<div id="m3-c2"></div>`,after:'m3_c2'},

{s:3,t:'Check · multilink',q:'Why does multilink PPP need a sequence number, when ordinary PPP has none?',
 o:['To acknowledge fragments, like HDLC\'s N(R)','Fragments travel on different channels and can arrive out of order, so the receiver needs each one\'s position','To tell the receiver which protocol the payload carries','Because the FCS is only computed over the sequence number'],a:1,
 why:'The fragments of one logical frame are spread over several channels. To rebuild the payload, the receiver needs each fragment\'s <b>position</b>.',
 whyNot:{0:'PPP has no acknowledgments at all. The number is only for putting fragments in order.',2:'That is the protocol field\'s job (0x003D for a fragment).',3:'The FCS covers the frame. It has nothing to do with the sequence number.'}},

/* wrap-up */
{s:3,t:'Module 3 in one table',h:'HDLC and PPP side by side',
 idea:`<p>Both protocols put a frame between flags and protect it with a CRC from Module 2. The big difference is what they do with errors. HDLC numbers its frames and repairs losses itself with RR, REJ and SREJ. PPP has <mark>no numbers and just drops bad frames</mark>, and spends its effort on setting up a home connection instead: login and an IP address.</p><p>Next, Module 4 asks a new question. On a <b>broadcast</b> link, where many stations share one medium, who may send, and when?</p>`,
 b:`<table class="plain"><tr><th></th><th>HDLC</th><th>PPP</th></tr><tr><td><b>Oriented</b></td><td>Bit (bit stuffing)</td><td>Byte (byte stuffing, escape 01111101)</td></tr><tr><td><b>Links</b></td><td>Point-to-point and multipoint</td><td>Point-to-point</td></tr><tr><td><b>Address</b></td><td>The secondary ("to" or "from")</td><td>Always 11111111</td></tr><tr><td><b>Numbering</b></td><td>N(S) and N(R), 0 to 7</td><td>None</td></tr><tr><td><b>Errors</b></td><td>CRC, then RR, REJ, SREJ</td><td>CRC only, bad frames silently discarded</td></tr><tr><td><b>Link setup</b></td><td>U-frames: SABM, UA, DISC</td><td>LCP, then PAP or CHAP, then IPCP</td></tr><tr><td><b>What's inside</b></td><td>Frame type from the control bits</td><td>Protocol field (0x0021 = IP)</td></tr></table>`,
 key:'HDLC: numbered frames with its own error recovery. PPP: no numbers, but login and address setup.'}
);

/* ---------- static drawing helpers ---------- */
/* the ch3 engine currently has no .only-last rule (it lived in ch6's widget file), so add it once if missing */
(function(){try{if(document.getElementById('only-last-css'))return;var st=document.createElement('style');st.id='only-last-css';st.textContent='.only-last [data-body]>div:not(:last-child),.only-last .box>div:not(:last-child){display:none}';document.head.appendChild(st)}catch(e){}})();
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
function m3_seq(rows,k,o){
  var H=70+rows.length*44,s='<div class="dg"><svg viewBox="0 0 560 '+H+'" role="img" aria-label="Frames exchanged between '+o.L+' and '+o.R+'"><g font-size="14">';
  s+='<rect class="bx" x="10" y="8" width="130" height="34" rx="6"/><text x="75" y="30" text-anchor="middle" style="font-weight:700">'+o.L+'</text>';
  s+='<rect class="bx" x="420" y="8" width="130" height="34" rx="6"/><text x="485" y="30" text-anchor="middle" style="font-weight:700">'+o.R+'</text>';
  s+='<line x1="75" y1="42" x2="75" y2="'+(H-6)+'" style="stroke:var(--line);stroke-width:2;stroke-dasharray:4 4"/><line x1="485" y1="42" x2="485" y2="'+(H-6)+'" style="stroke:var(--line);stroke-width:2;stroke-dasharray:4 4"/>';
  rows.forEach(function(r,j){if(j>k)return;var y=78+j*44,cur=j===k,col=cur?'var(--accent)':'var(--muted)',sw=cur?3:1.6;
    var x1=r.d==='r'?80:480,x2=r.d==='r'?480:80;if(r.bad)x2=r.d==='r'?380:180;
    s+='<line x1="'+x1+'" y1="'+y+'" x2="'+x2+'" y2="'+y+'" style="stroke:'+col+';stroke-width:'+sw+'"/>';
    if(r.bad)s+='<text x="'+(x2+(r.d==='r'?14:-14))+'" y="'+(y+6)+'" text-anchor="middle" style="fill:var(--bad);font-size:20px;font-weight:700">✗</text><text x="'+(x2+(r.d==='r'?32:-32))+'" y="'+(y+5)+'" text-anchor="'+(r.d==='r'?'start':'end')+'" style="fill:var(--bad);font-size:12px">CRC fails</text>';
    else{var dx=r.d==='r'?-10:10;s+='<path d="M'+x2+' '+y+'l'+dx+' -5v10z" style="fill:'+col+'"/>'}
    s+='<text x="280" y="'+(y-8)+'" text-anchor="middle" style="'+(cur?'font-weight:700':'fill:var(--muted)')+'">'+r.t+'</text>'});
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
function m3_phSvg(o){o=o||{};var s='<svg viewBox="0 0 630 '+(o.fail?342:305)+'" role="img" aria-label="PPP transition phases: Dead, Establish, Authenticate, Network, Open, Terminate"><g font-size="13">';
  Object.keys(m3_ED).forEach(function(k){var e=m3_ED[k];if(e.extra&&!o.fail)return;var on=(o.edges||[]).indexOf(k)>=0,col=on?'var(--accent)':'var(--muted)';
    s+='<path d="'+e.p+'" style="fill:none;stroke:'+col+';stroke-width:'+(on?3:1.4)+(e.dash?';stroke-dasharray:'+e.dash:'')+'"/><path d="'+m3_arrowEnd(e.p)+'" style="fill:'+col+'"/>';
    s+='<text x="'+e.lab[0]+'" y="'+e.lab[1]+'" text-anchor="'+e.lab[2]+'" style="'+(on?'font-weight:700':'fill:var(--muted)')+'">'+e.lab[3]+'</text>';
    if(e.lab2)s+='<text x="'+e.lab2[0]+'" y="'+e.lab2[1]+'" text-anchor="'+e.lab2[2]+'" style="'+(on?'font-weight:700':'fill:var(--muted)')+'">'+e.lab2[3]+'</text>'});
  Object.keys(m3_PH).forEach(function(n){var c=m3_PH[n],cur=o.cur===n,sel=o.sel===n;
    s+='<g'+(o.click?' data-ph="'+n+'" style="cursor:pointer"':'')+'><rect class="'+(cur||sel?'hl':'bx')+'" x="'+(c[0]-75)+'" y="'+(c[1]-23)+'" width="150" height="46" rx="8"'+(cur?' style="stroke-width:3"':'')+'/><text x="'+c[0]+'" y="'+(c[1]+6)+'" text-anchor="middle" style="font-size:16px;font-weight:'+(cur||sel?700:500)+'">'+n+'</text></g>'});
  return s+'</g></svg>'}

/* ---------- generic sorter: each statement gets one of the category buttons ---------- */
function m3_sorter(host,cats,items){
  var got=0,done=0;
  host.innerHTML=items.map(function(it,k){return '<div class="box" style="margin-bottom:10px" data-k="'+k+'"><span style="font-size:16px">'+it[0]+'</span><div class="choice" style="margin:8px 0 0">'+cats.map(function(c,j){return '<button data-c="'+j+'">'+c+'</button>'}).join('')+'</div><span data-f style="font-size:15px"></span></div>'}).join('')+'<p class="note" data-sc></p>';
  host.querySelectorAll('[data-k]').forEach(function(row){var it=items[+row.dataset.k];row.querySelectorAll('[data-c]').forEach(function(b){b.onclick=function(){var j=+b.dataset.c,ok=j===it[1];done++;if(ok)got++;
    row.querySelectorAll('[data-c]').forEach(function(c){c.disabled=true;if(+c.dataset.c===it[1])c.classList.add('right');else if(c===b)c.classList.add('wrong')});
    row.querySelector('[data-f]').innerHTML=(ok?'<span class="ok-t">Right.</span> ':'<span class="no-t">Not quite, it\'s '+cats[it[1]]+'.</span> ')+it[2];
    host.querySelector('[data-sc]').textContent=done===items.length?got+' of '+items.length+' right.':''}})});
}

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
    var mean={RR:'ACK: frames up to '+prev(r)+' received, send '+r+' next',RNR:'ACK: frames up to '+prev(r)+' received, but receiver busy, slow down',REJ:'NAK: resend from frame '+r+' (that frame and all after it)',SREJ:'NAK for one frame only: resend frame '+r}[nm];
    return {type:'S',spaced:'1 0 '+code+' '+b[4]+' '+b.slice(5),code:code,name:nm,pf:pf,nr:r,meaning:'S-frame '+nm+': '+mean}}
  return {type:'U',spaced:'1 1 '+b.slice(2,4)+' '+b[4]+' '+b.slice(5),code:b.slice(2,4)+' '+b.slice(5),pf:pf,meaning:'U-frame: link management; the 5 code bits name the command (e.g. SABM, UA, DISC). The slides do not list the code values.'};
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
  host.innerHTML='<div class="ctl"><span class="lbl">Presets</span><button data-p="00101110">C1 a</button><button data-p="10000011">C1 b</button><button data-p="10010101">C1 c</button><button data-p="11110011">a U-frame</button></div>'+
   '<div class="ctl" style="margin-top:8px"><label class="lbl" for="m3-ctl-in">8 bits</label><input id="m3-ctl-in" class="in mono" maxlength="11" autocomplete="off" spellcheck="false" style="max-width:170px" inputmode="numeric"><span class="muted" style="font-size:14px">or tap a bit to flip it</span></div>'+
   '<div class="dg" data-o style="margin-top:10px"></div><p class="note" data-n></p>';
  var inp=host.querySelector('input'),o=host.querySelector('[data-o]'),n=host.querySelector('[data-n]');
  function draw(fromInput){if(!fromInput)inp.value=bits;o.innerHTML=m3_ctlSvg(bits);var d=DL.hdlcctl({bits:bits});
    var why=d.type==='I'?'The first bit is <b>0</b>, so it\'s an <b>I-frame</b>. N(S) = <b>'+d.ns+'</b>: this is data frame '+d.ns+'. P/F = '+d.pf+'. N(R) = <b>'+d.nr+'</b>: the piggybacked ACK says frames up to '+((d.nr+7)%8)+' arrived, '+d.nr+' is next.':
      d.type==='S'?'The first bits are <b>10</b>, so it\'s an <b>S-frame</b>. Code '+d.code+' = <b>'+d.name+'</b>. P/F = '+d.pf+'. N(R) = <b>'+d.nr+'</b>. '+d.meaning.replace(/^S-frame \w+: /,'')+'.':
      'The first bits are <b>11</b>, so it\'s a <b>U-frame</b>, link management. Its code bits ('+d.code+') name a command such as SABM, UA or DISC. Your slides don\'t list which code is which, so the decoder stops here. P/F = '+d.pf+'.';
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
function m3_phases(host){var sel=null;
  function draw(){host.innerHTML='<div class="dg">'+m3_phSvg({click:true,sel:sel})+'</div><p class="note">'+(sel?m3_PHTXT[sel]:'Tap a phase to see what happens in it and what moves it on.')+'</p>';
    host.querySelectorAll('[data-ph]').forEach(function(g){g.onclick=function(){sel=g.dataset.ph;draw()}})}
  draw();
}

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

/* ---------- hotel order ---------- */
function m3_hotel(host){
  var R=[['Agree the house rules','Establish','LCP (0xC021)'],['Show your ID','Authenticate','CHAP (0xC223) or PAP'],['Get your room key','Network','IPCP (0x8021)'],['Use the hotel','Open','IP (0x0021)'],['Check out','Terminate','LCP (0xC021)']];
  var order=[2,4,0,3,1],next=0,miss=0;
  function draw(msg){host.innerHTML='<div class="choice">'+order.map(function(k){var d=k<next;return '<button data-k="'+k+'"'+(d?' disabled class="right"':'')+'>'+R[k][0]+(d?' → <b>'+R[k][1]+'</b>, '+R[k][2]:'')+'</button>'}).join('')+'</div><p class="note">'+(msg||'')+'</p>'+(next>=R.length?'<div class="ctl"><button data-again>Again</button></div>':'');
    host.querySelectorAll('[data-k]:not([disabled])').forEach(function(b){b.onclick=function(){var k=+b.dataset.k;
      if(k===next){next++;draw(next>=R.length?'<span class="ok-t">Done.</span> '+(miss?miss+' wrong tap'+(miss>1?'s':'')+' on the way. ':'')+'Establish, Authenticate, Network, Open, Terminate. LCP opens and closes, an AP checks the user, IPCP hands out the address, IP carries the data.':'<span class="ok-t">Right.</span> '+R[k][0]+' is the <b>'+R[k][1]+'</b> phase, using '+R[k][2]+'.')}
      else{miss++;draw('<span class="no-t">Not yet.</span> '+(k>next?'Something has to happen before "'+R[k][0].toLowerCase()+'".':''))}}});
    var a=host.querySelector('[data-again]');if(a)a.onclick=function(){next=0;miss=0;order.sort(function(){return Math.random()-.5});draw()}}
  draw('Start with the first thing that happens.');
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
      return {to:'Terminate',edge:'Authenticate>Terminate',frames:g.concat(term),info:'A failed login goes to Terminate. The slide\'s diagram doesn\'t draw this arrow, but the C2 solution uses it.'}}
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
  host.innerHTML='<div class="ctl"><span class="lbl">Scenario</span><button data-sc="chap|right">Slide story: CHAP</button><button data-sc="pap|wrong">C2: wrong PAP password</button><button data-sc="none|right">No login</button></div>'+
   '<div class="ctl" style="margin-top:8px"><label class="lbl" for="m3-dv-a">Login</label><select id="m3-dv-a" class="in" style="max-width:140px"><option value="none">None</option><option value="pap">PAP</option><option value="chap">CHAP</option></select><label class="lbl" for="m3-dv-p">Password</label><select id="m3-dv-p" class="in" style="max-width:140px"><option value="right">Right</option><option value="wrong">Wrong</option></select></div>'+
   '<div class="dg" data-svg style="margin-top:10px"></div><p class="lbl" style="margin-top:6px">What happens next?</p><div class="choice" data-ev></div><p class="note" data-msg></p><div data-fr></div><p class="muted" data-path style="font-size:14px"></p><p class="muted" data-score style="font-size:14px"></p>';
  var selA=host.querySelector('#m3-dv-a'),selP=host.querySelector('#m3-dv-p');
  function draw(){selA.value=st.auth;selP.value=st.pw;selP.disabled=st.auth==='none';
    host.querySelector('[data-svg]').innerHTML=m3_phSvg({cur:st.ph,edges:st.edges,fail:true});
    host.querySelector('[data-ev]').innerHTML=m3_EVT.map(function(e){return '<button data-e="'+e[0]+'">'+e[1]+'</button>'}).join('');
    host.querySelector('[data-msg]').innerHTML=msg;
    host.querySelector('[data-fr]').innerHTML=fr.length?'<table class="plain"><tr><th></th><th>Protocol field</th><th>Frame</th></tr>'+fr.map(function(f){return '<tr><td>'+(f[0]==='r'?'User →':'← ISP')+'</td><td class="mono"><b>'+f[1]+'</b></td><td>'+f[2]+'</td></tr>'}).join('')+'</table><div class="dg" style="margin-top:8px"><svg viewBox="0 0 640 100" role="img" aria-label="Last PPP frame fields">'+m3_pppStrip(['7E','FF','03',fr[fr.length-1][1],fr[fr.length-1][2].split(':')[0],'CRC','7E'],false)+'</svg></div>':'';
    host.querySelector('[data-path]').innerHTML='Path so far: '+st.path.join(' → ');
    host.querySelector('[data-score]').textContent=score[1]?score[0]+' of '+score[1]+' moves right first time':'';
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

/* ---------- C2 builder ---------- */
function m3_c2(host){
  var want=['Dead','Establish','Authenticate','Terminate','Dead'],path=['Dead'],msg='',stage=1;
  var NAMES=['Establish','Authenticate','Network','Open','Terminate','Dead'],PV=['none','0xC021','0xC023','0xC223','0x8021','0x0021'],ANS={Establish:'0xC021',Authenticate:'0xC023',Terminate:'0xC021'};
  function draw(){var h='<p class="lbl">Step 1 · Build the path, starting from Dead</p><p class="body mono" style="font-size:17px">'+path.join(' → ')+'</p>';
    if(stage===1)h+='<div class="choice">'+NAMES.map(function(n){return '<button data-n="'+n+'">'+n+'</button>'}).join('')+'</div>';
    h+='<p class="note">'+msg+'</p>';
    if(stage>=2){h+='<p class="lbl" style="margin-top:14px">Step 2 · Protocol field in each phase\'s frames</p>'+['Establish','Authenticate','Terminate'].map(function(n){return '<div class="ctl" style="margin-top:8px"><label class="lbl" style="min-width:120px">'+n+'</label><select class="in mono" data-pv="'+n+'" style="max-width:150px">'+PV.map(function(v){return '<option>'+v+'</option>'}).join('')+'</select></div>'}).join('')+'<div class="ctl" style="margin-top:10px"><button data-c2>Check fields</button></div><p class="note" data-f2></p>'}
    if(stage>=3){h+='<p class="lbl" style="margin-top:14px">Step 3 · Which phases never happen? Tap all that apply.</p><div class="choice">'+['Authenticate','Network','Open','Terminate'].map(function(n){return '<button data-nv="'+n+'" aria-pressed="false">'+n+'</button>'}).join('')+'</div><div class="ctl" style="margin-top:10px"><button data-c3>Check</button></div><p class="note" data-f3></p>'}
    host.innerHTML=h+(stage>1?'<div class="ctl" style="margin-top:12px"><button data-rs class="ghost">Start over</button></div>':'');
    host.querySelectorAll('[data-n]').forEach(function(b){b.onclick=function(){var n=b.dataset.n,exp=want[path.length];
      if(n===exp){path.push(n);msg=path.length===want.length?'<span class="ok-t">Right.</span> The wrong password sends Authenticate to Terminate, then the carrier drops.':'<span class="ok-t">Right.</span>';if(path.length===want.length)stage=2}
      else msg='<span class="no-t">Not next.</span> '+({Network:'Network comes only after a <b>successful</b> login.',Open:'Open needs an IP address first, which needs a successful login.',Dead:'The link can\'t die yet, it has to close properly through Terminate.',Authenticate:'Authenticate comes after LCP agrees the options.',Terminate:path[path.length-1]==='Establish'?'The options are agreed, so PAP runs next.':'Not yet.',Establish:'Already past that.'}[n]||'Not yet.');
      draw()}});
    var c2=host.querySelector('[data-c2]');if(c2)c2.onclick=function(){var bad=[];['Establish','Authenticate','Terminate'].forEach(function(n){if(host.querySelector('[data-pv="'+n+'"]').value!==ANS[n])bad.push(n)});
      var f=host.querySelector('[data-f2]');if(bad.length){f.innerHTML='<span class="no-t">Check '+bad.join(', ')+'.</span> '+(bad.indexOf('Authenticate')>=0?'PAP is 0xC023 (CHAP is 0xC223). ':'')+(bad.indexOf('Establish')>=0||bad.indexOf('Terminate')>=0?'Opening and closing the link are both LCP\'s job.':'')}
      else{stage=Math.max(stage,3);draw();host.querySelector('[data-f2]').innerHTML='<span class="ok-t">Right.</span> Establish 0xC021 (LCP), Authenticate 0xC023 (PAP), Terminate 0xC021 (LCP). Dead has no frames.';['Establish','Authenticate','Terminate'].forEach(function(n){host.querySelector('[data-pv="'+n+'"]').value=ANS[n]})}};
    host.querySelectorAll('[data-nv]').forEach(function(b){b.onclick=function(){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);b.style.fontWeight=on?'700':'';b.style.borderColor=on?'var(--accent)':''}});
    var c3=host.querySelector('[data-c3]');if(c3)c3.onclick=function(){var sel=[].filter.call(host.querySelectorAll('[data-nv]'),function(b){return b.getAttribute('aria-pressed')==='true'}).map(function(b){return b.dataset.nv}).sort().join(',');
      host.querySelector('[data-f3]').innerHTML=sel==='Network,Open'?'<span class="ok-t">Right.</span> <b>Network</b> never happens, so no IPCP and no IP address, and <b>Open</b> never happens, so no IP data.':'<span class="no-t">Not quite.</span> Look at your path: which phases are missing from it? Authenticate and Terminate both happened.'};
    var rs=host.querySelector('[data-rs]');if(rs)rs.onclick=function(){path=['Dead'];stage=1;msg='';draw()}}
  draw();
}

Object.assign(AFTER,{
  m3_modes:function(){m3_sorter(document.getElementById('m3-modes'),['NRM','ABM'],[
    ['A central computer polls three terminals that share one line.',0,'One primary with several secondaries on a multipoint line is NRM.'],
    ['Two routers on a leased line, and either one sends whenever it has data.',1,'Equals that can both start talking: ABM.'],
    ['A station may only send in response to a command.',0,'That is a secondary in NRM.'],
    ['Every station is primary and secondary at the same time.',1,'Combined stations are ABM.'],
    ['Can run on a multipoint link.',0,'ABM is point-to-point only, NRM can be multipoint.'],
    ['The common mode today.',1,'ABM is the one used today.']])},
  m3_addr:function(){predict(document.getElementById('m3-addr'),{q:'<p>In NRM, the primary sends a command to secondary <b>B</b>, and B answers. What is in the address field of each frame?</p>',
    options:['B\'s address in both frames','B\'s address, then the primary\'s address','The primary\'s address, then B\'s address','Both addresses in both frames, like an envelope'],a:0,
    why:'The field always names the <b>secondary</b>: a "to" address going down, a "from" address coming back. The primary never needs naming, there is only one.'})},
  m3_ctl:function(){m3_ctlWidget(document.getElementById('m3-ctl'))},
  m3_phone:function(){m3_sorter(document.getElementById('m3-phone'),['U-frame','I-frame','S-frame'],[
    ['"Hello, can we talk?"',0,'Opening the link is SABM, a U-frame.'],
    ['"Here is part 3 of the file."',1,'Data, numbered with N(S): an I-frame.'],
    ['"Uh-huh, got it, go on."',2,'A plain ACK with no data: RR, an S-frame.'],
    ['"Hold on, I\'m still writing."',2,'Busy, slow down: RNR, an S-frame.'],
    ['"Say that again."',2,'A negative ACK: REJ or SREJ, S-frames.'],
    ['"Here\'s my reply, and yes, I got your part 3."',1,'Data plus a piggybacked ACK: an I-frame.'],
    ['"Bye."',0,'Closing the link is DISC, a U-frame.']])},
  m3_h1:function(s){var h=document.getElementById('m3-h1');h.classList.add('only-last');stepPlayer(h,s.steps)},
  m3_h2:function(s){predict(document.getElementById('m3-h2p'),{q:'<p>A has sent frames 0 and 1 (acknowledged). Now frame <b>N(S) = 2</b> arrives at B and the CRC check fails. In the slide\'s session, what does B send?</p>',
    options:['S: RR, N(R) = 2','S: REJ, N(R) = 2','S: REJ, N(R) = 3','U: DISC'],a:1,
    why:'REJ is the negative ACK, and its N(R) points at the bad frame: "resend from 2". RR with N(R) = 2 would only repeat the old ACK and never report the error.'});
    var h=document.getElementById('m3-h2');h.classList.add('only-last');stepPlayer(h,s.steps)},
  m3_dnr:function(){m3_drillNr(document.getElementById('m3-dnr'))},
  m3_c1:function(){
    predict(document.getElementById('m3-c1a'),{q:'<p><b>a.</b> <code>0 010 1 110</code></p>',options:['I-frame: N(S) = 2, P/F = 1, N(R) = 6','I-frame: N(S) = 6, P/F = 1, N(R) = 2','S-frame RR: N(R) = 6','U-frame'],a:0,why:'First bit 0: I-frame. Then N(S) = 010 = 2, P/F = 1, N(R) = 110 = 6. N(S) comes before N(R).'});
    predict(document.getElementById('m3-c1b'),{q:'<p><b>b.</b> <code>10 00 0 011</code></p>',options:['S-frame RR: acknowledges up to N(R) = 3','S-frame REJ: resend from 3','I-frame: N(S) = 0, N(R) = 3','S-frame RR: frame 3 received'],a:0,why:'10 = S-frame, code 00 = <b>RR</b>, P/F = 0, N(R) = 011 = 3. Frames up to 2 arrived, 3 is expected next.'});
    predict(document.getElementById('m3-c1c'),{q:'<p><b>c.</b> <code>10 01 0 101</code></p>',options:['S-frame RNR: busy, N(R) = 5','S-frame REJ: reject, resend from N(R) = 5','S-frame SREJ: resend only frame 5','S-frame REJ: resend from N(R) = 6'],a:1,why:'10 = S-frame, code <b>01 = REJ</b> (not RNR, which is 10). N(R) = 101 = 5, so resend from frame 5.'})},
  m3_dctl:function(){m3_drillCtl(document.getElementById('m3-dctl'))},
  m3_svc:function(){m3_sorter(document.getElementById('m3-svc'),['Provided','Not provided'],[
    ['Optional authentication (logging in)',0,'PAP or CHAP, if the options say so.'],
    ['Flow control',1,'PPP has none. A fast sender can swamp a slow receiver.'],
    ['Network-address configuration',0,'IPCP can hand the home router its IP address.'],
    ['Sequence numbers on frames',1,'None, so frames may even arrive out of order.'],
    ['Asking for a damaged frame again',1,'The CRC finds it, but the frame is silently discarded and never requested again.'],
    ['Payloads from several network-layer protocols',0,'The protocol field says which one is inside.'],
    ['Link negotiation and establishment',0,'That is LCP\'s job.'],
    ['Addressing for multipoint links',1,'PPP is point-to-point only, the address is always 11111111.']])},
  m3_fsize:function(){typeCheck(document.getElementById('m3-fsize'),{prompt:'<p>An IP packet of <b>300 bytes</b> is sent in one PPP frame with a 2-byte protocol field and a 2-byte FCS. Two bytes in the packet are <b>01111110</b> and one is <b>01111101</b>. How many bytes is the frame on the wire?</p>',
    answers:['311'],norm:function(x){return String(x).toLowerCase().replace(/bytes?|\s/g,'')},placeholder:'bytes',
    why:'Stuffing adds an escape byte before each of the 3 special bytes, so the payload becomes 303. Then 1 + 1 + 1 + 2 + 303 + 2 + 1 = <b>311 bytes</b>.',
    hints:[{match:'^308',msg:'That leaves out stuffing. Each of the 3 special bytes gets an escape byte in front.'},{match:'^310',msg:'Did you escape the 01111101 byte too? The escape byte itself needs escaping. Or check that you counted both flags.'},{match:'^309',msg:'Two bytes short. Count flag, address, control, protocol, payload, FCS and flag.'},{match:'^30[0-5]$',msg:'That\'s about the payload alone. Add the header and trailer fields.'}]});
    m3_drillPpp(document.getElementById('m3-dppp'))},
  m3_phases:function(){m3_phases(document.getElementById('m3-phases'))},
  m3_dproto:function(){m3_drillProto(document.getElementById('m3-dproto'))},
  m3_auth:function(){m3_auth(document.getElementById('m3-auth'))},
  m3_hotel:function(){m3_hotel(document.getElementById('m3-hotel'))},
  m3_p1:function(s){var h=document.getElementById('m3-p1');h.classList.add('only-last');stepPlayer(h,s.steps)},
  m3_p2:function(s){var h=document.getElementById('m3-p2');h.classList.add('only-last');stepPlayer(h,s.steps)},
  m3_drive:function(){m3_drive(document.getElementById('m3-drive'))},
  m3_multi:function(){predict(document.getElementById('m3-multi'),{q:'<p>Fragments 1, 2, 3, 4 of one logical frame leave on channels 1, 2, 1, 2. Channel 2 happens to be faster. In what order can they arrive?</p>',
    options:['Always 1, 2, 3, 4','For example 2, 1, 4, 3','Only 1 and 3, the others are lost','They arrive as one frame'],a:1,
    why:'Fragments on the faster channel can overtake the others. Without a <b>sequence number</b> in each fragment, the receiver couldn\'t put the payload back together.'})},
  m3_c2:function(){m3_c2(document.getElementById('m3-c2'))}
});

Object.assign(WN3,{
  m3_modes:'Sorter: statements to NRM or ABM. NRM: central computer polls terminals on a shared line; only sends in response to a command; can run multipoint. ABM: two routers either sends; every station primary and secondary; common mode today.',
  m3_addr:'Predict: primary sends to secondary B and B answers; correct = B\'s address in both frames (to address, then from address).',
  m3_ctl:'Control-field decoder: student flips 8 bits or types them; shows type (first bit 0 = I, 10 = S, 11 = U), N(S), P/F, N(R), S name. Presets C1 a 00101110 = I N(S)=2 P/F=1 N(R)=6; b 10000011 = S RR N(R)=3; c 10010101 = S REJ N(R)=5. U-frame codes not decoded (not on slides).',
  m3_phone:'Sorter of phone-call phrases into U (hello SABM, bye DISC), I (part 3 of file, reply with piggybacked ACK), S (uh-huh RR, hold on RNR, say that again REJ/SREJ).',
  m3_h1:'Step player: SABM, UA, I N(S)=0, I N(S)=1, RR N(R)=2 between bank routers A and B.',
  m3_h2:'Predict (frame 2 fails CRC, answer REJ N(R)=2) then step player: I N(S)=2 corrupted, REJ N(R)=2, I N(S)=2 again, B sends I N(S)=0 N(R)=3 (piggybacked ACK, own numbering), DISC, UA.',
  m3_dnr:'Drill: A sends I-frames with given N(S) (mod 8, often wrapping); scenario all ok -> RR, ok but busy -> RNR, bad frame with go-back -> REJ N(R)=bad, bad frame only -> SREJ N(R)=bad. RR/RNR N(R) = last + 1 mod 8. Use dlcalc hdlcreply.',
  m3_c1:'Three predicts for slide C1: a 0 010 1 110 = I-frame N(S)=2 P/F=1 N(R)=6; b 10 00 0 011 = RR up to N(R)=3; c 10 01 0 101 = REJ resend from 5.',
  m3_dctl:'Drill: decode random 8-bit control fields (pick I/S/U, then N(S), name, P/F, N(R)) or build the 8 bits from a description. Use dlcalc hdlcctl / hdlcenc.',
  m3_svc:'Sorter: PPP provided (authentication, address configuration, several network-layer payloads, link negotiation) vs not provided (flow control, sequence numbers, re-requesting damaged frames, multipoint addressing).',
  m3_fsize:'TypeCheck: 300-byte IP packet, 2 flag bytes and 1 escape byte inside, protocol 2, FCS 2 -> 311 bytes; then a drill of random PPP frame sizes (escape bytes added, total bytes). Use dlcalc pppsize.',
  m3_phases:'Tap a PPP phase box to read what happens in it and the event that moves it on.',
  m3_dproto:'Drill: protocol field value <-> protocol <-> role, 4 options: C021 LCP, C023 PAP, C223 CHAP, 8021 IPCP, 0021 IP, 003D multilink.',
  m3_auth:'PAP vs CHAP: student logs in with a password; shows wire frames and the eavesdropper\'s notebook; replay succeeds for PAP (password seen) and fails for CHAP (new challenge). f is a toy function.',
  m3_hotel:'Tap hotel steps in order: house rules (Establish, LCP), ID (Authenticate, CHAP/PAP), room key (Network, IPCP), use hotel (Open, IP), check out (Terminate, LCP).',
  m3_p1:'Step player: LCP Configure-Request, Configure-Ack (C021), CHAP Challenge, Response, Success (C223).',
  m3_p2:'Step player: IPCP Configure-Request, address offer 203.0.113.25 (8021), IP web request and page (0021), LCP Terminate-Request and Ack (C021), back to Dead.',
  m3_drive:'Centerpiece: PPP state machine. Student sets login (none/PAP/CHAP) and password (right/wrong), then presses events: Dead -carrier detected-> Establish -options agreed-> Authenticate (or Network if no login) -auth successful-> Network (or auth failed -> Terminate) -network-layer configuration-> Open (send IP data stays) -done-> Terminate -carrier dropped-> Dead. Shows frames with protocol fields and phases never reached. Use dlcalc pppphases.',
  m3_multi:'Predict: fragments on channels 1,2,1,2 with channel 2 faster can arrive e.g. 2,1,4,3, hence sequence numbers.',
  m3_c2:'Slide C2 builder: path Dead, Establish, Authenticate, Terminate, Dead; protocol fields Establish 0xC021, Authenticate 0xC023 (PAP), Terminate 0xC021; never reached: Network and Open.'
});

CH3_SCOPE+='Module 3 covers HDLC (bit-oriented, point-to-point and multipoint; NRM with primary/secondaries vs ABM with combined stations; I-, S-, U-frames; flag 01111110, address = the secondary as to/from address, control 1-2 bytes, FCS 2- or 4-byte CRC; control field bits I 0|N(S)|P/F|N(R), S 10|code|P/F|N(R), U 11|code|P/F|code; N(S) and N(R) 3 bits mod 8; S codes RR 00, RNR 10, REJ 01, SREJ 11; a bank-router session with SABM, UA, I-frames, RR, REJ, piggybacking, DISC; class question C1) and PPP (services provided and not provided; frame flag, address 11111111, control 00000011, protocol 1-2 bytes, payload up to 1500 bytes byte-stuffed with escape 01111101, FCS 2-4 bytes; transition phases Dead, Establish, Authenticate, Network, Open, Terminate; protocol field values LCP 0xC021, PAP 0xC023, CHAP 0xC223, IPCP 0x8021, IP 0x0021, multilink 0x003D; PAP two-step vs CHAP three-way; hotel analogy; home router to ISP session; multilink PPP with sequence numbers; class question C2 on a failed PAP login). ';

LESSON.keyPoints.push(
  'HDLC control field: first bit <b>0 = I</b>, <b>10 = S</b>, <b>11 = U</b>. N(S) is the frame\'s own number, <mark>N(R) is the next frame expected</mark>, both mod 8. RR 00, RNR 10, REJ 01, SREJ 11.',
  'PPP frame: flag 7E, address FF, control 03, <b>protocol field</b> (0xC021 LCP, 0xC023 PAP, 0xC223 CHAP, 0x8021 IPCP, 0x0021 IP), payload, CRC, flag. No flow control and no sequence numbers.',
  'PPP phases: <mark>Dead → Establish → Authenticate → Network → Open → Terminate → Dead</mark>. No login skips Authenticate, a failed login goes to Terminate.'
);

QB.push(
{id:'Q3-18',sec:3,imp:1,kind:'written',form:'Original: written',src:'ours',
 prompt:'<p>Explain why there is only one address field (instead of two) in an HDLC frame.</p>',
 model:'<p>In HDLC, every frame goes between the <b>primary</b> station and a <b>secondary</b> station. Secondaries never talk to each other, and there is only one primary, so its address carries no information. The only address worth carrying is the <b>secondary\'s</b>.</p><p>So the single address field always holds the secondary\'s address. When the primary sends the frame, it is a <b>"to" address</b> (which secondary should take it). When a secondary sends the frame, it is a <b>"from" address</b> (which secondary is answering).</p>',
 points:['All communication is between the primary and a secondary (never secondary to secondary)','There is only one primary, so its address is not needed','The field holds the secondary\'s address','It is a "to" address when the primary sends and a "from" address when the secondary sends'],
 why:'Same field, same value, two meanings depending on the direction. This is also the first part of class question C1.'}
);
