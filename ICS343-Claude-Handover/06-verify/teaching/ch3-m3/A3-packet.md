# A3. Flow check and delete-test (prompt for a fresh agent)

The module should read like a chapter of a good book: one voice, momentum, each slide picking up where the last left off, every meaning said explicitly, never implied or only referred to.

**Pass 1 (spine).** You get only each slide's title plus its first and last sentence, in order (`SPINE` below). From these alone:
1. Retell the module's story in 5 to 10 sentences joined by *so*, *but*, *because*.
2. Mark every **seam**: a slide whose first sentence does not follow from the previous slide's last sentence. Quote both sentences.
3. Quote every first or last sentence that refers to something instead of saying it ("this", "as shown", "the above", "recall that", "the same way", a term used as if already known), and say what is missing.

**Pass 2 (full text).** You get the full module (`MODULE` below).
4. For each slide: would a student miss anything if it were deleted? List the slides whose content is fully present elsewhere (say where).
5. List every place where the wording, the teaching or the flow is unclear, quoting it, per slide, including every place where meaning is implied or referred to instead of stated.

Output: the retelling; the seams table (slide id, previous last sentence, this first sentence); the implied-meaning table per slide (slide id, quote, what is missing); the delete-test list; the unclear-places table. Then compare your retelling with the plan's chain (`CHAIN` below): which chain sentences you recovered, which you did not.

Do not rewrite slides. Do not praise. Be exact.


---

# CHAIN

1. Flags, stuffing and a CRC make frames, but two stations on one link also need rules for who talks, numbering, acknowledging and opening and closing the link, so a DLC protocol is the full rule book.
2. HDLC answers "who talks" with two transfer modes: NRM, where one primary commands and secondaries respond, and ABM, where two combined stations are equals, which is the common mode today because both routers have data.
3. Stations talk in three frame types on one skeleton (I carries data, S only flow and error control, U manages the link), and the single address field names the secondary because the primary is always the other party.
4. The work happens in the control field: its first bits give the type, N(S) numbers each I-frame and N(R) names the next frame expected, so one number acknowledges everything before it, and the S-frame codes RR, RNR, REJ and SREJ turn N(R) into "got it", "wait" or "send again".
5. A bank session puts it together: U-frames open the link, numbered I-frames flow without waiting, RR acknowledges, REJ repairs a frame that failed the CRC, an I-frame piggybacks an acknowledgment, and U-frames close the link; class activity C1 reads such frames.
6. But a home link to an ISP needs login and an address more than repair, so PPP drops numbering, flow control and real error control and adds authentication and address configuration.
7. PPP keeps an HDLC-like byte-oriented frame with fixed address and control and a new protocol field, byte-stuffed with escape 7D, so its size is 1 + 1 + 1 + protocol + payload + escapes + FCS + 1.
8. Because the link must be set up before data flows, PPP moves through phases Dead, Establish, Authenticate, Network, Open, Terminate, and the protocol field tells apart the protocols of each phase: LCP, PAP or CHAP, IPCP, and IP data.
9. CHAP is safer than PAP because the password never crosses the link, and a real home-router session shows every protocol-field value in order, while multilink PPP, spreading one frame over several channels, is the one place PPP needs a sequence number.
10. Class activity C2 shows that a failed login goes from Authenticate to Terminate and never reaches Network or Open, which closes the comparison: HDLC repairs errors itself, PPP sets up a home connection, and Module 4 turns to links shared by many stations.

# SPINE

- **HDLC and PPP: the rules that run a link**
  - first: Module 1 cut a stream of bits into **frames**, packages of bits that travel one at a time across one link.
  - last: HDLC comes first, and its first question is who on the link is allowed to talk.
- **Who is allowed to talk first?**
  - first: Who may talk is the first rule HDLC settles.
  - last: Pick NRM or ABM, then give a station something to send: in NRM a secondary with data waits for the primary to ask, in ABM either end starts at once.
- **Three frame types, one skeleton**
  - first: Whichever mode a link runs, NRM or ABM, the stations talk in frames, and HDLC has three types of frame for three jobs.
  - last: The S-frame's whole message lives in its 8 control bits.
- **Why one address is enough**
  - first: The HDLC skeleton, flag, address, control, FCS, flag, has a single address field, while a letter's envelope carries two, the receiver's and the sender's.
  - last: In all three frames an envelope-style second address would have been P, so it would have carried no information.
- **Quick check: HDLC frame types** (quick check)
  - asks: Which HDLC frame type is used only for flow and error control and carries no user data?
- **Eight bits that run the conversation**
  - first: An S-frame's whole message fits in its control field, and in I-frames the same field carries the numbering.
  - last: One frame carries data frame 0 one way and acknowledges three frames coming the other way.
- **Four ways to say "got it" or "send again"**
  - first: An S-frame has no N(S), only a 2-bit code and N(R).
  - last: With **SREJ, N(R) = 4**, A resends only 4.
- **Quick check: N(R) in an RR** (quick check)
  - asks: B sends an S-frame RR with N(R) = 5. What does it tell A?
- **Quick check: numbering wraps** (quick check)
  - asks: A sends I-frames with N(S) = 6, 7, 0 and all three arrive correctly. B answers with RR. What is N(R)?
- **U opens and closes, I talks, S says uh-huh**
  - first: The three frame types, the numbers N(S) and N(R), and the four S-frame codes fit together like a phone call.
  - last: Next, a real session: two bank branches whose routers are joined by a **leased line running HDLC**.
- **Opening the link and sending data**
  - first: Router A at one bank branch must send a funds-transfer file to Router B at another branch.
  - last: Its control field is 10 00 0 010: 10 for an S-frame, 00 for RR, P/F 0, N(R) 010 = 2.
- **An error, a reply, and goodbye**
  - first: B has acknowledged frames 0 and 1 and expects frame 2.
  - last: U-frames opened it and U-frames close it.
- **Quick check: REJ** (quick check)
  - asks: A sends I-frames with N(S) = 3, 4, 5, 6. Frame 4 fails B's CRC check, and B uses REJ. What does B send, and what does A do?
- **Reading HDLC frames**
  - first: The bank session used every piece of the HDLC frame.
  - last: PPP, the second protocol, makes the opposite choice: it does not number frames and does not repair them.
- **What PPP does, and what it leaves out**
  - first: HDLC spends its control field on numbering and repairing frames.
  - last: Then switch to HDLC and throw the same trouble, to see what PPP chose to leave out.
- **Quick check: PPP services** (quick check)
  - asks: Which of these is NOT a service PPP provides?
- **An HDLC-style frame with a protocol label**
  - first: What PPP keeps is a frame, and it looks much like an HDLC frame with one important addition.
  - last: Stuffing would make it longer, and the next slide counts by how much.
- **Size a PPP frame**
  - first: The 108-byte count on the PPP frame slide assumed a payload with no flag-like or escape-like bytes.
  - last: Frame: 1 + 1 + 1 + 2 + 303 + 2 + 1 = **311 bytes**.
- **From no wire to surfing, and back**
  - first: Before any PPP frame can carry user data, the link has to be set up.
  - last: Then change the login setting and run it again to see which arrow the link takes out of Establish.
- **Quick check: no authentication** (quick check)
  - asks: A PPP link is set up with no authentication. Right after the options are agreed in the Establish phase, which phase comes next?
- **One link, many protocols, one label**
  - first: Every phase except Dead has its own protocol at work, and they all take turns on the same link.
  - last: You can also write a protocol field yourself.
- **Sending the password, or proving you know it**
  - first: PAP and CHAP are the two authentication protocols of the Authenticate phase, and they differ in one thing that matters a lot: whether the password crosses the link.
  - last: Log in with each method, then let an eavesdropper replay what it copied from the line.
- **Quick check: CHAP** (quick check)
  - asks: Which statement about CHAP is TRUE?
- **Agreeing the rules and logging in**
  - first: The phases and the protocols together make one story, and the professor tells it as a hotel stay: Now the real stay.
  - last: CHAP Success: "Welcome!" The user is authenticated, so the link moves to **the Network phase**.
- **Getting an address, surfing, hanging up**
  - first: The home router's session with the ISP continues.
  - last: LCP Terminate-Ack: "OK." Then the carrier drops and the link is **back to Dead**.
- **Quick check: protocol field** (quick check)
  - asks: A PPP frame arrives with protocol field 0x8021. What is in its payload?
- **One logical frame over several channels**
  - first: One protocol-field value, 0x003D, has not appeared in the home router's session.
  - last: Change how fast channel 2 is, and switch the sequence numbers off to see what the receiver would rebuild.
- **Quick check: multilink** (quick check)
  - asks: Why does multilink PPP need a sequence number, when ordinary PPP has none?
- **When the login fails**
  - first: Every session traced so far logged in successfully.
  - last: Only the middle changes: a failed login cuts out Network and Open, and no login cuts out Authenticate.
- **HDLC and PPP side by side**
  - first: Both protocols put each frame between flags 01111110 and protect it with a CRC from Module 2.
  - last: Module 4 asks a new question: on a **broadcast** link, where many equal stations share one medium, who may send, and when?
- **Practice from the book**
  - first: Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q3-18.
  - last: Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q3-18.

---

# MODULE: 3.3 HDLC and PPP

### 3.3 HDLC and PPP

#### HDLC and PPP: the rules that run a link

*Label: Module 3 · Chapter 3, slide 83 of 200 · teaching slide · id `ch3:hdlc-and-ppp-the-rules-that-run-a-link`*

Module 1 cut a stream of bits into **frames**, packages of bits that travel one at a time across one link. A **flag**, the pattern 01111110, marks where each frame starts and ends, and **stuffing**, an extra bit or byte the sender inserts, stops the data from ever looking like a flag. Module 2 added a check: the sender appends a **CRC**, the remainder of dividing the frame's bits by an agreed divisor, and the receiver recomputes it to catch a damaged frame.

Flags, stuffing and a CRC are parts, not yet a working link. Two machines that share one link must also agree on who may send, how frames are numbered, how a receiver says "got it" or "send that again", and how the link is opened and closed. A **data-link control (DLC) protocol** is that complete rule book for one link.

**Two real rule books**

This module follows two DLC protocols. **HDLC** is the classic one: bit-oriented, meaning a frame may be any number of bits long, with numbered frames and acknowledgments, so it repairs lost frames itself. **PPP** is byte-oriented, meaning every frame is a whole number of bytes, with no numbering at all, but with login and address setup built in. PPP is what a home **router**, the box that forwards a home's traffic onto the Internet, uses on its one link to its Internet service provider (ISP), the company that sells the connection. Both run on **point-to-point links**, one wire between two stations, and HDLC can also run on multipoint links, one wire shared by several stations.

Chapter 4's Ethernet, the frame format of wired local networks, later reuses the same frame skeleton.

By the end you will read an HDLC control field bit by bit, follow a real HDLC session and a real PPP session frame by frame, and size a PPP frame. HDLC comes first, and its first question is who on the link is allowed to talk.

**On the board:**

*Figure (drawn diagram). Labels: Module 1; flags, stuffing; Module 2; CRC; Module 3; HDLC and PPP; Module 4; shared links; Chapter 4; Ethernet frames.*

#### Who is allowed to talk first?

*Label: HDLC transfer modes · Chapter 3, slide 84 of 200 · teaching slide · id `ch3:who-is-allowed-to-talk-first`*

Who may talk is the first rule HDLC settles. **HDLC**, High-level Data Link Control, is **bit-oriented**: a frame is a string of bits, not of whole bytes, between two flags 01111110, and bit stuffing (a 0 inserted after every five 1s in a row of data) keeps that pattern out of the data. Before any frame is sent, the stations must agree on who may start a conversation, and HDLC offers two **transfer modes**, two answers to that question.

In **NRM**, normal response mode, the stations are unequal, like a teacher and a class. One **primary** station sends **commands**, frames that tell a station to do something, such as send its data, and the **secondary** stations only send **responses**, frames that answer a command. A secondary with data of its own waits until the primary asks it, by sending it a frame with the poll bit set (the control-field slide shows where that bit sits). NRM works point-to-point, one primary and one secondary, or multipoint, one primary with several secondaries on a shared line.

In **ABM**, asynchronous balanced mode (asynchronous because no station waits for permission, balanced because the ends are equal), the two ends are equals, like two people on a phone call. Each end is a **combined** station, **primary and secondary at the same time**, so either side may send whenever it has something to say. ABM is point-to-point only: with several equal stations on one shared line, two could start at once and nobody would be in charge of the order. HDLC handles a shared line only with NRM, where the primary decides.

**Why ABM is the common mode today.**

Most links now join two routers, and each router has its own traffic to send. In NRM one of them would sit waiting for permission; in ABM neither waits.

**On the board:**

The two modes side by side. Pick NRM or ABM, then give a station something to send: in NRM a secondary with data waits for the primary to ask, in ABM either end starts at once.

**Interactive model (described, since it runs only in the app):** Model on the professor's NRM/ABM figure: toggle mode (NRM/ABM) and link (point-to-point/multipoint), give a station data. NRM: primary sends a command and B responds; a secondary with data waits for the primary's poll (P=1) then responds (F=1); with B and C the primary polls B then C. ABM: either combined station sends at once, both can; ABM multipoint is refused (point-to-point only). Slide bullets light up.

**Remember:** NRM: one primary sends commands and the secondaries only respond, point-to-point or multipoint. ABM: two combined stations, each primary and secondary at once, point-to-point only, and either may send at any time. ABM is the common mode today.

#### Three frame types, one skeleton

*Label: HDLC frames · Chapter 3, slide 85 of 200 · teaching slide · id `ch3:three-frame-types-one-skeleton`*

Whichever mode a link runs, NRM or ABM, the stations talk in frames, and HDLC has three types of frame for three jobs. All three share one outer skeleton, **Flag, Address, Control**, then user data (I-frame), nothing (S-frame) or management information (U-frame), then **FCS, Flag**. What sits in the middle decides the type.

**The fields**

The **flag** is 01111110 at both ends. The **address** field names the **secondary** station, as a "to" or a "from" address; the next slide explains why one address is enough. The **control** field, 1 or 2 bytes, carries the flow control (keeping a fast sender from flooding the receiver) and the error control (getting damaged frames sent again), and its first bits say which type the frame is. The **FCS**, frame check sequence, is a 2- or 4-byte CRC, the remainder of dividing the frame's bits by the agreed generator, as in Module 2: the receiver recomputes it, and if it does not match, the frame is damaged.

**The three types**

An **I-frame**, information frame, carries **user data**. Its control field can also acknowledge frames coming the other way, so one frame does two jobs; carrying an acknowledgment inside a data frame is called **piggybacking**. An **S-frame**, supervisory frame, has **no data field at all**: it exists only for flow and error control, saying "got it", "wait" or "send that again". A **U-frame**, unnumbered frame, carries management information about the link itself, such as the commands that open and close it.

**On the board:**

*Figure (drawn diagram). Labels: I-frame; Flag; Address; Control; User information; FCS; S-frame; U-frame; Management info.*

**Worked example.**

An S-frame with a 1-byte address, a 1-byte control field and a 2-byte FCS is, on the wire, flag 1 + address 1 + control 1 + FCS 2 + flag 1 = **6 bytes**, 48 bits, and not one byte of user data. The S-frame's whole message lives in its 8 control bits.

**Remember:** I-frame: user data, and it can piggyback an acknowledgment. S-frame: no data, only flow and error control. U-frame: link management, such as opening and closing the link. The FCS is a 2- or 4-byte CRC.

#### Why one address is enough

*Label: Address field · Chapter 3, slide 86 of 200 · teaching slide · id `ch3:why-one-address-is-enough`*

The HDLC skeleton, flag, address, control, FCS, flag, has a single address field, while a letter's envelope carries two, the receiver's and the sender's. The reason lies in who talks to whom in HDLC.

In NRM every exchange is between the **primary** and a **secondary**. Secondaries never talk to each other, and there is only one primary, so writing the primary's address would tell nobody anything. That leaves one address worth writing: the **secondary's**. The same field then changes meaning with the direction. When the primary sends, the address is a **"to" address**, naming the secondary that should take the frame. When a secondary sends, the same field is a **"from" address**, telling the primary which secondary answered.

In ABM both ends are combined stations, but each exchange still has a commanding side and an answering side: the station that sends a command acts as primary, and the station that answers acts as secondary. So the address field holds the address of the station in the secondary role: the station a command is sent to, or the station a response comes from.

**On the board:**

Send frames in both directions and watch what the one address field holds. The lower row shows what an envelope-style frame with two addresses would carry: the primary's address P, every time.

**Interactive model (described, since it runs only in the app):** Model: choose Primary to B, Primary to C, B to Primary, C to Primary; the HDLC frame's one address field always holds the secondary (B or C), a "to" address going down and a "from" address coming back; an envelope-style row shows the primary P would be one of the two addresses every time, so it carries no information.

**Worked example.**

A primary P and secondaries B and C. P sends to B: the address field holds **B**, a "to" address. B answers P: the field again holds **B**, now a "from" address. P sends to C: the field holds **C**. In all three frames an envelope-style second address would have been P, so it would have carried no information.

**Remember:** The address field always holds the secondary's address: a "to" address when the primary sends, a "from" address when the secondary sends.

#### Quick check: HDLC frame types

*Chapter 3, slide 87 of 200 · quick check · id `ch3:check-hdlc-frame-types-2a0a`*

**Question:** Which HDLC frame type is used only for flow and error control and carries no user data?

- **A.** I-frame
- **B.** S-frame  (correct)
- **C.** U-frame
- **D.** Any frame sent by the primary

**Answer:** B. S-frame

**Why:** The **S-frame** (supervisory) is flag, address, control, FCS, flag. Its whole message sits in the control field: an acknowledgment, a "wait", or a request to resend.

**Why not the others:**
- A: I-frames carry user data. They can also piggyback an acknowledgment, but data is their job.
- C: U-frames manage the link itself, for example opening and closing it.
- D: The primary sends all three types. The type depends on what the frame carries, not on who sends it.

**Hint:** Which type has nothing between the control field and the FCS?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 4*

#### Eight bits that run the conversation

*Label: Control field · Chapter 3, slide 88 of 200 · teaching slide · id `ch3:eight-bits-that-run-the-conversation`*

An S-frame's whole message fits in its control field, and in I-frames the same field carries the numbering. In its 1-byte form the control field is 8 bits, read with **bit 1 on the left**, the first bit sent. The first bits give the type: **0** means I-frame, **10** means S-frame, **11** means U-frame. The type then decides how the other bits are read:

I-frame: bit 1 = 0, bits 2 to 4 = N(S), bit 5 = P/F, bits 6 to 8 = N(R)

S-frame: bits 1 and 2 = 10, bits 3 and 4 = code, bit 5 = P/F, bits 6 to 8 = N(R)

U-frame: bits 1 and 2 = 11, bits 3 and 4 = code, bit 5 = P/F, bits 6 to 8 = code

Bit 5 is P/F in all three types.

**Two numbers**

**N(S)**, the send number, is the frame's **own number**. Only I-frames have it, because only they carry data that has to be counted. **N(R)**, the receive number, is the number of the **next frame expected** from the other side. Naming the next frame expected acknowledges every frame before it at once: N(R) = 6 says "frames up to 5 arrived". Each number is 3 bits, so it has 2 × 2 × 2 = 8 values, 0 to 7, and after 7 the count wraps back to 0.

The **P/F** bit is poll/final. In a command it is the poll bit: set to 1, it means "please answer". In a response it is the final bit: set to 1, it means "this is my last frame". Between two combined stations in ABM the same rule holds, by whether the frame is a command or a response. A U-frame has no numbers: its 2 + 3 code bits, bits 3 and 4 and bits 6 to 8, name a command, such as opening or closing the link.

**On the board:**

*Figure (drawn diagram). Labels: bit 1; bit 2; bit 3; bit 4; bit 5; bit 6; bit 7; bit 8; I-frame; 0; N(S); P/F; N(R); S-frame; 1; Code; U-frame.*

**Worked example.**

Control field `0 000 0 011`. Bit 1 is 0, so it is an I-frame. N(S) = 000 = **0**: the sender's frame number 0. P/F = 0. N(R) = 011 = 0 × 4 + 1 × 2 + 1 × 1 = **3**: the sender has received the other side's frames 0, 1 and 2 and expects frame 3 next. One frame carries data frame 0 one way and acknowledges three frames coming the other way.

**Remember:** Read the control field from the left: 0 means an I-frame, 10 an S-frame, 11 a U-frame. N(S) is the frame's own number; N(R) is the number of the next frame expected, which acknowledges every frame before it. Both are 3 bits, 0 to 7, then back to 0.

#### Four ways to say "got it" or "send again"

*Label: S-frame codes · Chapter 3, slide 89 of 200 · teaching slide · id `ch3:four-ways-to-say-got-it-or-send-again`*

An S-frame has no N(S), only a 2-bit code and N(R). The code chooses one of four messages, and it changes what N(R) points at.

**RR**, receive ready, is the plain acknowledgment: **frames up to N(R) − 1 arrived**, send N(R) next. **RNR**, receive not ready, also acknowledges frames up to N(R) − 1 but adds "my buffer is full: stop sending until I send RR"; that is HDLC's flow control. **REJ**, reject, is a negative acknowledgment (NAK, as opposed to ACK, a positive acknowledgment): frame N(R) was bad, so resend **from N(R)**, that frame and every frame sent after it. **SREJ**, selective reject, is a negative acknowledgment for **one frame only**: resend just frame N(R).

**Why REJ resends the later frames too.**

A receiver that uses REJ accepts frames only in order. Once frame N(R) failed, it threw away the good frames that came after it, so the sender must send them again. A receiver that uses SREJ keeps those later frames in a buffer and needs only the bad one.

Mind the code values: taking the names in the order RR, RNR, REJ, SREJ, the codes are 00, 10, 01, 11, not 00, 01, 10, 11. RNR is **10** and REJ is **01**.

**On the board:**

| Code | Name | Meaning |
|---|---|---|
| 00 | **RR**, receive ready | ACK: frames up to N(R) − 1 received |
| 10 | **RNR**, receive not ready | ACK, but the receiver is busy: stop sending until RR arrives |
| 01 | **REJ**, reject | NAK: resend frame N(R) and every frame after it |
| 11 | **SREJ**, selective reject | NAK: resend only frame N(R) |

**Worked example.**

A has sent frames 3, 4 and 5. If all three arrive intact, B sends **RR, N(R) = 6**, since 5 + 1 = 6 is the next frame it expects. If they arrive intact but B's buffer is full, it sends **RNR, N(R) = 6**. If frame 4 fails the CRC check, B sends **REJ, N(R) = 4**, and A goes back and resends 4 and 5. With **SREJ, N(R) = 4**, A resends only 4.

**Remember:** S-frame codes: RR 00, RNR 10, REJ 01, SREJ 11. RR and RNR acknowledge frames up to N(R) − 1 (RNR also says stop sending); REJ resends from N(R); SREJ resends only N(R).

#### Quick check: N(R) in an RR

*Chapter 3, slide 90 of 200 · quick check · id `ch3:check-n-r-in-an-rr-51f2`*

**Question:** B sends an S-frame RR with N(R) = 5. What does it tell A?

- **A.** Frame 5 arrived correctly
- **B.** Frames up to 4 arrived, and B expects frame 5 next  (correct)
- **C.** Frame 5 was damaged, resend from 5
- **D.** Only frame 5 must be sent again

**Answer:** B. Frames up to 4 arrived, and B expects frame 5 next

**Why:** N(R) is the **next frame expected**. RR with N(R) = 5 acknowledges everything up to **N(R) − 1 = 4** and asks for 5.

**Why not the others:**
- A: Off by one. N(R) names the frame B is waiting for, not the last one it got.
- C: That would be REJ (code 01), a negative acknowledgment.
- D: That would be SREJ (code 11).

**Hint:** Is N(R) the last frame received or the next one expected?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 5*

#### Quick check: numbering wraps

*Chapter 3, slide 91 of 200 · quick check · id `ch3:check-numbering-wraps-46be`*

**Question:** A sends I-frames with N(S) = 6, 7, 0 and all three arrive correctly. B answers with RR. What is N(R)?

- **A.** 0
- **B.** 1  (correct)
- **C.** 8
- **D.** 3

**Answer:** B. 1

**Why:** B expects the frame after 0. With 3-bit numbers, the sequence goes 6, 7, 0, **1**.

**Why not the others:**
- A: That is the last frame received. N(R) is the next one expected.
- C: 8 needs 4 bits. N(R) has only 3, so after 7 it wraps to 0.
- D: That counts the frames instead of naming the next number.

**Hint:** 3 bits means numbers 0 to 7. What comes after 0?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 5*

#### U opens and closes, I talks, S says uh-huh

*Label: Three frames, one phone call · Chapter 3, slide 92 of 200 · teaching slide · id `ch3:u-opens-and-closes-i-talks-s-says-uh-huh`*

The three frame types, the numbers N(S) and N(R), and the four S-frame codes fit together like a phone call. **U-frames** manage the link itself: "Hello, can we talk?", "OK.", and at the end "Bye." Their real names are **SABM**, set asynchronous balanced mode ("let's talk as equals", which starts ABM), **UA**, unnumbered acknowledgment ("OK"), and **DISC**, disconnect ("bye"). **I-frames** are the conversation itself: the data, numbered with N(S), able to carry an acknowledgment in N(R). **S-frames** are the small noises a listener makes without saying anything new: "uh-huh" is RR, "hold on" is RNR, and "say that again" is REJ or SREJ.

Run a call below. Each line you say becomes the real HDLC frame, and the table of the three frame types lights the row the frame belongs to. Try talking before saying hello, or keep talking after "hold on".

Next, a real session: two bank branches whose routers are joined by a **leased line running HDLC**.

**Interactive model (described, since it runs only in the app):** Phone-call model: A says hello (U SABM + UA), next part (I N(S)=0,1,2.. mod 8), bye (U DISC + UA); B says uh-huh (S RR N(R)=next expected), hold on (S RNR, A then blocked until RR), say that again (S REJ N(R)=last part, A goes back to it), my reply (I with B's own N(S) and piggybacked N(R)). Data before hello is refused. The U/I/S table row lights up.

**Remember:** U-frames open and close the call (SABM, UA, DISC). I-frames carry the conversation, the user data. S-frames are the listener saying "uh-huh" (RR), "hold on" (RNR) and "say that again" (REJ, SREJ).

#### Opening the link and sending data

*Label: HDLC in action · Chapter 3, slide 93 of 200 · teaching slide · id `ch3:opening-the-link-and-sending-data`*

Router A at one bank branch must send a funds-transfer file to Router B at another branch. Their leased line, a private line rented between the two branches, runs HDLC in ABM, so both routers are combined stations and either may start. Step through the session and watch which frame type does each job: U-frames open the link, I-frames carry the file, an S-frame acknowledges.

**Step through** (5 steps):
1. **U: SABM.** A asks "can we talk, as equals?" SABM sets up the link in asynchronous balanced mode.
2. **U: UA.** B answers "OK, accepted." The link is up. No data has moved yet: both frames were U-frames managing the link.
3. **I: data, N(S) = 0.** A sends the first part of the file. Numbering starts at 0.
4. **I: data, N(S) = 1.** A sends the next part **without waiting** for an acknowledgment of frame 0. Because every frame carries its own number, B can later acknowledge both with one RR and A knows exactly which frames it means, so A need not stop after each frame.
5. **S: RR, N(R) = 2.** B: "got 0 and 1, send 2", since the last frame received is 1 and 1 + 1 = 2. B has no data of its own, so it uses an S-frame, **just an acknowledgment, no data**. Its control field is 10 00 0 010: 10 for an S-frame, 00 for RR, P/F 0, N(R) 010 = 2.

**Interactive model (described, since it runs only in the app):** Step player: SABM, UA, I N(S)=0, I N(S)=1, RR N(R)=2 between bank routers A and B.

**Remember:** SABM and UA open the link. Each I-frame carries its own number in N(S), counting up from 0. RR with N(R) = 2 acknowledges frames 0 and 1.

#### An error, a reply, and goodbye

*Label: HDLC in action · Chapter 3, slide 94 of 200 · teaching slide · id `ch3:an-error-a-reply-and-goodbye`*

B has acknowledged frames 0 and 1 and expects frame 2. The file transfer continues, and this time noise hits the line. Step through the rest of the session and watch what N(R) points at after the error.

**Step through** (6 steps):
1. **I: data, N(S) = 2.** Noise corrupts it on the way. B recomputes the CRC over the frame, it does not match the FCS, so the check **fails** and B discards the frame.
2. **S: REJ, N(R) = 2.** B: "frame 2 was bad, resend from 2." A negative acknowledgment, and N(R) points at the bad frame itself. B cannot read the number inside a frame it discarded, and does not need to: frames 0 and 1 arrived, so the next one, the one that failed, must be 2. Control field 10 01 0 010: S-frame, code 01 = REJ, N(R) = 2.
3. **I: data, N(S) = 2.** A resends frame 2, and this time the CRC check passes.
4. **I: data, N(S) = 0, N(R) = 3.** B now has data of its own, so it sends an I-frame and **piggybacks the acknowledgment** inside it: it has frames 0, 1 and 2, so it expects 3. Its N(S) is 0 because each direction numbers its own frames from 0. Its control field is 0 000 0 011: 0 for an I-frame, N(S) 000 = 0, P/F 0, N(R) 011 = 3.
5. **U: DISC.** A: "I am done, let's hang up."
6. **U: UA.** B: "OK." The link is closed. U-frames opened it and U-frames close it.

**Interactive model (described, since it runs only in the app):** Step player: I N(S)=2 corrupted (CRC fails), REJ N(R)=2, I N(S)=2 again, B sends I N(S)=0 N(R)=3 (piggybacked ACK, own numbering), DISC, UA.

**Remember:** When a frame fails the CRC check, the receiver sends REJ with N(R) set to the bad frame's number, and the sender resends from that frame. An I-frame going the other way can carry the acknowledgment in its N(R). DISC and UA close the link.

#### Quick check: REJ

*Chapter 3, slide 95 of 200 · quick check · id `ch3:check-rej-d777`*

**Question:** A sends I-frames with N(S) = 3, 4, 5, 6. Frame 4 fails B's CRC check, and B uses REJ. What does B send, and what does A do?

- **A.** REJ, N(R) = 5. A resends 5 and 6
- **B.** REJ, N(R) = 4. A resends 4, 5 and 6  (correct)
- **C.** REJ, N(R) = 4. A resends only frame 4
- **D.** RR, N(R) = 4. A resends 4, 5 and 6

**Answer:** B. REJ, N(R) = 4. A resends 4, 5 and 6

**Why:** REJ's N(R) points at the **bad frame**, 4, and means "resend **from** 4". B threw away 5 and 6 because it accepts frames only in order, so A resends 4, 5 and 6.

**Why not the others:**
- A: N(R) names the bad frame itself, not the one after it.
- C: Resending only one frame is SREJ (code 11), not REJ.
- D: RR is a positive acknowledgment. Nothing would tell A that frame 4 was bad.

**Hint:** REJ means "resend from N(R)". What does "from" include?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 8*

#### Reading HDLC frames

*Label: Class question C1 · Chapter 3, slide 96 of 200 · teaching slide · id `ch3:reading-hdlc-frames`*

The bank session used every piece of the HDLC frame. Class activity C1 asks about two of them: the single address field and the control field.

**Class activity C1.**

Why does an HDLC frame need only one address field, not two?

Decode each control field (first bit on the left): a. `0 010 1 110` b. `10 00 0 011` c. `10 01 0 101`

Cover the worked solution below the figure and try it on paper first. The solution reads each field the way the receiver does: first the type bits, then the type's layout for the rest.

**Interactive model (described, since it runs only in the app):** Worked solution of class activity C1, static, no controls; the slide text gives the same answer with binary working (110 = 4 + 2 + 0 = 6, 011 = 3, 101 = 5). Top: one address field is enough because only the secondary is ever addressed (the primary writes it as a to address, the secondary as a from address). Then the three control fields split into their groups with labels: a. 0 010 1 110 = I-frame, N(S) = 2, P/F = 1, N(R) = 6; b. 10 00 0 011 = S-frame RR, acknowledges up to N(R) = 3; c. 10 01 0 101 = S-frame REJ, resend from N(R) = 5. The step-by-step decoder is for Practice.

**Worked example.**

**One address.** Only the secondary is ever addressed: the primary writes it as a "to" address, the secondary as a "from" address, and the one primary needs no address.

**a.** Bit 1 is 0, so an I-frame. N(S) = 010 = 2, P/F = 1 (a poll if a command, final if a response), N(R) = 110 = 4 + 2 + 0 = 6: data frame 2, acknowledging frames up to 5.

**b.** Bits 10, so an S-frame. Code 00 = **RR**. P/F = 0. N(R) = 011 = 0 + 2 + 1 = 3: frames up to 2 arrived, send 3 next.

**c.** Bits 10, so an S-frame. Code 01 = **REJ**, not RNR, whose code is 10. P/F = 0. N(R) = 101 = 4 + 0 + 1 = 5: frame 5 was bad, resend from 5.

That completes HDLC: it numbers every frame and repairs errors itself. PPP, the second protocol, makes the opposite choice: it does not number frames and does not repair them.

*Source: Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), class activity C1*

#### What PPP does, and what it leaves out

*Label: PPP · Chapter 3, slide 97 of 200 · teaching slide · id `ch3:what-ppp-does-and-what-it-leaves-out`*

HDLC spends its control field on numbering and repairing frames. **PPP**, the Point-to-Point Protocol, is the DLC protocol a home router (or, before it, a dial-up modem, which connected a computer over a telephone line) uses on its one link to the ISP, and it is deliberately simpler.

Three words from outside this chapter are needed. Above the data-link layer sits the **network layer**, which moves **packets** from machine to machine across many links; its main protocol is **IP**, the Internet Protocol, which gives every machine an **IP address**, four numbers from 0 to 255 written with dots, such as 203.0.113.25. The data a frame carries for the layer above is its **payload**.

PPP **provides**: a frame format for exchanging data; link negotiation and establishment, so the two ends agree the rules before data flows; payloads from several network-layer protocols, not only IP; optional **authentication**, which is logging in; and network-address configuration, which is handing the home router an IP address.

PPP does **not** provide flow control. It has no real error control: there is a CRC, but a bad frame is **silently discarded**, thrown away without telling anyone, and nobody asks for it again. It has **no sequence numbers**, so the receiver cannot even notice frames that arrive out of order. And it has no addressing for multipoint links: its address field is always 11111111, because a point-to-point link has only one other end.

So PPP drops HDLC's N(S) and N(R) completely and leaves recovering lost data to the layers above the data-link layer. In exchange it gains what a home connection needs: logging in and getting an address.

**On the board:**

Send six frames over a PPP link and throw trouble at it: noise, a fast sender, frames swapped, a third station. Then switch to HDLC and throw the same trouble, to see what PPP chose to leave out.

**Interactive model (described, since it runs only in the app):** Trouble model: six frames P1-P6 over PPP or HDLC. Noise on P3: PPP silently discards it (5 of 6 delivered), HDLC REJ N(R)=2 and resends N(S)=2..5. Fast sender: PPP loses P4-P6 (no flow control, buffer 3), HDLC RNR N(R)=3 then RR N(R)=3. P3/P4 swap: PPP delivers out of order (no sequence numbers), HDLC REJ N(R)=2. Third station: PPP address always 11111111 cannot name C, HDLC names C. Slide Provided/Not provided lists light up.

**Remember:** PPP gives a home link framing, link setup, several network-layer payloads, an optional login (authentication) and an IP address (network-address configuration). It has no flow control and no sequence numbers, and it silently discards a bad frame instead of asking for it again.

#### Quick check: PPP services

*Chapter 3, slide 98 of 200 · quick check · id `ch3:check-ppp-services-5ebb`*

**Question:** Which of these is NOT a service PPP provides?

- **A.** Optional authentication
- **B.** Network-address configuration
- **C.** Flow control  (correct)
- **D.** Carrying payloads from several network-layer protocols

**Answer:** C. Flow control

**Why:** PPP has **no flow control**, no sequence numbers and no real error control. They were left out to keep it simple.

**Why not the others:**
- A: Authentication, logging in, is one of PPP's optional services.
- B: PPP can configure the network address, for example give the home router an IP address.
- D: PPP can carry payloads from several network-layer protocols.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 11*

#### An HDLC-style frame with a protocol label

*Label: PPP frame · Chapter 3, slide 99 of 200 · teaching slide · id `ch3:an-hdlc-style-frame-with-a-protocol-label`*

What PPP keeps is a frame, and it looks much like an HDLC frame with one important addition. PPP is **byte-oriented**, so every field is a whole number of bytes, and the values are usually written in hexadecimal: one hex digit for every 4 bits, with digits 0 to 9 and then A = 10, B = 11, C = 12, D = 13, E = 14, F = 15. A number written with 0x in front, such as 0x0021, is in hex.

The **flag** is the same 01111110, 1 byte at each end; 0111 = 4 + 2 + 1 = 7 and 1110 = 8 + 4 + 2 = 14 = E, so in hex it is **7E**. The **address** is always **11111111** (hex FF, since 1111 = 15 = F), the broadcast address, which means "every station": on a point-to-point link there is only one other end, so "everyone" means "the other end". The **control** field is always **00000011** (hex 03). Since neither ever changes, they carry no real information.

The new field is the **protocol** field, 1 or 2 bytes. It says **what the payload carries**: user data, or a message of one of PPP's own control protocols, the ones that set up and close the link. The **payload** is up to 1500 bytes by default and is padded with extra bytes when it is shorter than a size the two ends agreed. The **FCS** is a standard 2- or 4-byte CRC.

Because PPP is byte-oriented it uses byte stuffing from Module 1: before any payload byte that looks like the flag (7E) or like the escape byte, the sender inserts the escape byte **01111101**, hex 7D, and the receiver removes it again.

**On the board:**

*Figure (drawn diagram). Labels: 1 byte; Flag; 01111110; Address; 11111111; Control; 00000011; 1 to 2 bytes; Protocol; variable; Payload; 2 to 4 bytes; FCS.*

**Worked example.**

In hex, a PPP frame carrying an IP packet starts `7E FF 03 00 21`: flag, address, control, then the protocol field 0x0021, which means "IP data inside". Then come the IP packet's bytes, the FCS and a closing `7E`.

Size it for a 100-byte IP packet with no flag-like or escape-like bytes inside, a 2-byte protocol field and a 2-byte FCS: flag 1 + address 1 + control 1 + protocol 2 + payload 100 + FCS 2 + flag 1 = **108 bytes** on the wire. Stuffing would make it longer, and the next slide counts by how much.

**Remember:** A PPP frame is flag 7E, address FF, control 03, a protocol field of 1 or 2 bytes, a payload of up to 1500 bytes, an FCS of 2 or 4 bytes, and a closing flag 7E. The escape byte is 7D.

#### Size a PPP frame

*Label: PPP frame size · Chapter 3, slide 100 of 200 · teaching slide · id `ch3:size-a-ppp-frame`*

The 108-byte count on the PPP frame slide assumed a payload with no flag-like or escape-like bytes. Real payloads can hold them, and every such payload byte that looks like the flag (7E) or like the escape byte (7D) gets one escape byte 7D in front of it, so each one adds exactly one byte to the frame. No other field grows: the flags, address, control, protocol and FCS keep their sizes.

Frame size =: 1 + 1 + 1 + protocol (1 or 2) + payload + escapes + FCS (2 or 4) + 1

The frame below carries a 300-byte IP packet that holds two flag-like bytes and one escape-like byte, with a 2-byte protocol field and a 2-byte FCS. Escapes: 2 + 1 = 3, so the payload on the wire is 300 + 3 = 303 bytes. Frame: 1 + 1 + 1 + 2 + 303 + 2 + 1 = **311 bytes**.

**Interactive model (described, since it runs only in the app):** Static frame strip on the professor's PPP frame format, no controls: Flag 1, Address 1, Control 1, Protocol 2, Payload 300 + 3, FCS 2, Flag 1 = 311 bytes for a 300-byte IP packet holding two 7E (flag-like) bytes and one 7D (escape-like) byte; a magnified payload shows a 7D added in front of each 7E and 7D. Only the payload grows from stuffing. Total = 1+1+1+protocol(1 or 2)+(payload+escapes)+FCS(2 or 4)+1.

**Remember:** Each flag-like (7E) or escape-like (7D) payload byte adds one escape byte; no other field grows. Size = 1 + 1 + 1 + protocol + payload + escapes + FCS + 1.

#### From no wire to surfing, and back

*Label: PPP transition phases · Chapter 3, slide 101 of 200 · teaching slide · id `ch3:from-no-wire-to-surfing-and-back`*

Before any PPP frame can carry user data, the link has to be set up. A PPP link cannot carry IP packets the moment a cable is plugged in. The two ends must agree the rules, perhaps check who is logging in, and give the home router an IP address first. PPP tracks how far it has got with **transition phases**. The professor draws them as six boxes joined by arrows, each arrow labelled with the event that moves the link along.

The link starts in **Dead**: no **carrier**, the signal a connected line carries, so nothing is on the line. When a **carrier is detected**, it moves to **Establish**, where the two ends negotiate options, such as frame size and how to log in. When the **options are agreed**, it goes to **Authenticate**, or straight to **Network** if no authentication was agreed; the diagram draws that shortcut as a dashed arrow labelled "no authentication". After **successful authentication** it reaches **Network**, where the network layer is configured, for example an IP address is assigned. After **network-layer configuration** the link is **Open**, **the only phase in which user data flows**. When the user is **done**, it goes to **Terminate** to close the link, and when the **carrier is dropped**, it is back to Dead.

If authentication **fails**, the link goes from Authenticate straight to Terminate, because a user who cannot prove who they are must not get an address.

The professor's phase diagram has no arrow for a failed login. His solution to class activity C2 sends it from Authenticate to Terminate.

**Why Network comes before Open.**

User data is IP packets, and a router cannot send IP packets before it has an IP address. Network is where it gets one.

**On the board:**

Step through the events on the phase diagram. Then change the login setting and run it again to see which arrow the link takes out of Establish.

**Interactive model (described, since it runs only in the app):** Phase walker on the professor's phase diagram: login agreed and works (Dead, Establish, Authenticate, Network, Open, Terminate, Dead), no authentication (dashed Establish -> Network), or fails (dotted Authenticate -> Terminate, not on the slide, from C2). Next event lights each arrow and shows what is on the wire and its protocol field. Opens complete: the whole path of the chosen login drawn on the diagram, on the last event (Back to Dead); Back, Next event and Step through it are optional.

**Remember:** A PPP link goes Dead, Establish, Authenticate (only if a login was agreed), Network, Open, Terminate, and back to Dead. A failed login goes from Authenticate to Terminate. User data flows only in Open.

#### Quick check: no authentication

*Chapter 3, slide 102 of 200 · quick check · id `ch3:check-no-authentication-ab08`*

**Question:** A PPP link is set up with no authentication. Right after the options are agreed in the Establish phase, which phase comes next?

- **A.** Authenticate
- **B.** Network  (correct)
- **C.** Open
- **D.** Terminate

**Answer:** B. Network

**Why:** With no authentication, the dashed "no authentication" arrow takes Establish straight to **Network**, where the network layer is configured.

**Why not the others:**
- A: Authenticate is skipped when no authentication was agreed.
- C: Open needs the network layer configured first, so Network comes before it.
- D: Terminate is for closing the link, and nothing has failed here.

**Hint:** Which phase is skipped when no login was agreed?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 13*

#### One link, many protocols, one label

*Label: PPP multiplexing · Chapter 3, slide 103 of 200 · teaching slide · id `ch3:one-link-many-protocols-one-label`*

Every phase except Dead has its own protocol at work, and they all take turns on the same link. **LCP**, the Link Control Protocol, establishes, maintains, configures and terminates the link: it is the voice of Establish and Terminate. An **AP**, authentication protocol, checks the user in Authenticate; PPP has two, **PAP** and **CHAP**, compared on the next slide. An **NCP**, network control protocol, configures the link for one network layer in Network; for IP it is **IPCP**. And in Open there is the user data itself.

All of them ride in ordinary PPP frames, and the receiver tells them apart only by the **protocol field**. That is what multiplexing means here: many protocols share one link, and **the protocol field says which one a payload belongs to**.

A pattern helps to remember the values: the link and login protocols start with C (LCP C021, PAP C023, CHAP C223), and IPCP, 8021, is IP data's 0021 with an 8 in front.

**On the board:**

Frames of a real session arrive one after another on the same link. The receiver reads only the protocol field and hands the payload to the matching protocol. You can also write a protocol field yourself.

**Interactive model (described, since it runs only in the app):** Demultiplexing model: the session's frames arrive in order (C021 x2, C223 x3, 8021 x2, 0021 x2, C021 x2) and each goes to LCP, PAP, CHAP, IPCP, IP data or Multilink by its protocol field; the student can also send 0xC021, 0xC023, 0xC223, 0x8021, 0x0021, 0x003D or an unknown 0x1234 (no handler). The slide table counts frames per protocol.

**Worked example.**

| Protocol field | Protocol | Role |
|---|---|---|
| 0xC021 | LCP | Establish, maintain, configure and terminate the link |
| 0xC023 | PAP (an AP) | Authentication with a password |
| 0xC223 | CHAP (an AP) | Authentication with a challenge and response |
| 0x8021 | IPCP (an NCP) | Configure the link for IP |
| 0x0021 | IP data | User data from the network layer |
| 0x003D | Multilink fragment | A piece of one large logical PPP frame, split over several channels near the end of the module |

**Remember:** Protocol field values: 0xC021 LCP, 0xC023 PAP, 0xC223 CHAP, 0x8021 IPCP, 0x0021 IP data, 0x003D multilink fragment.

#### Sending the password, or proving you know it

*Label: PAP versus CHAP · Chapter 3, slide 104 of 200 · teaching slide · id `ch3:sending-the-password-or-proving-you-know-it`*

PAP and CHAP are the two authentication protocols of the Authenticate phase, and they differ in one thing that matters a lot: whether the password crosses the link.

**PAP**, Password Authentication Protocol (protocol field 0xC023), takes two steps. The user sends its **ID and password**, and the system accepts or denies. It is simple, but the password travels across the link, where anyone listening can copy it and log in later.

**CHAP**, Challenge Handshake Authentication Protocol (0xC223), takes three steps. The system sends a random **challenge** value. The user sends back **f(challenge, password)**, the result of a function of the challenge and its password whose result does not reveal the password. The system knows the password too, so it computes the same value, compares, and sends its verdict, success or failure. **The password is never sent**.

**Why the challenge is new every time.**

An eavesdropper who copies a CHAP response has only f of that one challenge. Next time the challenge is different, so the copied response is wrong.

**On the board:**

Log in with each method, then let an eavesdropper replay what it copied from the line.

**Interactive model (described, since it runs only in the app):** PAP vs CHAP: student logs in with a password; shows wire frames and the eavesdropper's notebook; replay succeeds for PAP (password seen) and fails for CHAP (new challenge). f is a toy function.

**Remember:** PAP: two steps (ID and password, then accept or deny), and the password crosses the link. CHAP: three steps (challenge, response f(challenge, password), then success or failure), and the password never crosses the link.

#### Quick check: CHAP

*Chapter 3, slide 105 of 200 · quick check · id `ch3:check-chap-20ce`*

**Question:** Which statement about CHAP is TRUE?

- **A.** The user sends its ID and password, and the system accepts or denies
- **B.** The system sends a challenge, and the user returns a value computed from the challenge and the password  (correct)
- **C.** CHAP frames use protocol field 0xC023
- **D.** CHAP runs in the Network phase, after IPCP

**Answer:** B. The system sends a challenge, and the user returns a value computed from the challenge and the password

**Why:** CHAP is a three-way handshake: challenge, response f(challenge, password), and the system compares. The password itself never crosses the link.

**Why not the others:**
- A: That is PAP, the two-step method where the password is sent.
- C: 0xC023 is PAP. CHAP is **0xC223**.
- D: Authentication happens in the Authenticate phase, before Network.

**Hint:** Which method never sends the password?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 15*

#### Agreeing the rules and logging in

*Label: PPP in action · Chapter 3, slide 106 of 200 · teaching slide · id `ch3:agreeing-the-rules-and-logging-in`*

The phases and the protocols together make one story, and the professor tells it as a hotel stay:

| Phase | At the hotel | What PPP does | Protocol (field) |
|---|---|---|---|
| **Establish** | Agree the house rules | Agree frame size and how to log in | LCP (0xC021) |
| **Authenticate** | Show your ID | Prove who the user is | CHAP (0xC223) or PAP (0xC023) |
| **Network** | Get your room key | Get an IP address | IPCP (0x8021) |
| **Open** | Use the hotel | Send and receive IP packets | IP (0x0021) |
| **Terminate** | Check out | Close the link | LCP (0xC021) |

Now the real stay. A home router connects to its ISP's **server**, the ISP's computer that answers it, over PPP. Each arrow is one PPP frame, labelled with the protocol it belongs to, the message, and the value of its protocol field. Watch the protocol field change as the link moves from Establish to Authenticate.

**Step through** (5 steps):
1. **Establish.** LCP Configure-Request: "payloads of up to 1500 bytes, and log in with CHAP?" Protocol field **0xC021**.
2. LCP Configure-Ack: "Agreed." The options are agreed, so the link is **established** and, because a login was agreed, moves to Authenticate.
3. **Authenticate.** CHAP Challenge: "Prove who you are; here is a random number." Protocol field **0xC223**.
4. CHAP Response: an answer computed from the random number and the password. The password itself is not sent.
5. CHAP Success: "Welcome!" The user is authenticated, so the link moves to **the Network phase**.

**Interactive model (described, since it runs only in the app):** Step player: LCP Configure-Request, Configure-Ack (C021), CHAP Challenge, Response, Success (C223).

**Remember:** Establish uses LCP (0xC021) in two frames, request and acknowledgment. Authenticate uses CHAP (0xC223) in its three steps: challenge, response and success. LCP both opens and closes the link.

#### Getting an address, surfing, hanging up

*Label: PPP in action · Chapter 3, slide 107 of 200 · teaching slide · id `ch3:getting-an-address-surfing-hanging-up`*

The home router's session with the ISP continues. The user is logged in and the link is in Network, but the home router still has no IP address, so it cannot send a single IP packet yet.

**Step through** (6 steps):
1. **Network.** IPCP Configure-Request: "I need an IP address." Protocol field **0x8021**.
2. IPCP address offer: "Use 203.0.113.25." The network layer is configured, so the link is **Open**.
3. **Open.** The user opens a web page. The request rides in a PPP frame with protocol field **0x0021**, IP data.
4. The page comes back in more PPP frames, still 0x0021.
5. **Terminate.** LCP Terminate-Request: "I am done." The protocol field is back to **0xC021**, because LCP both opens and closes the link.
6. LCP Terminate-Ack: "OK." Then the carrier drops and the link is **back to Dead**.

**Interactive model (described, since it runs only in the app):** Step player: IPCP Configure-Request, address offer 203.0.113.25 (8021), IP web request and page (0021), LCP Terminate-Request and Ack (C021), back to Dead.

**Remember:** Network uses IPCP (0x8021), Open carries IP data (0x0021), and Terminate uses LCP (0xC021) again.

#### Quick check: protocol field

*Chapter 3, slide 108 of 200 · quick check · id `ch3:check-protocol-field-a127`*

**Question:** A PPP frame arrives with protocol field 0x8021. What is in its payload?

- **A.** An IP packet with user data
- **B.** An IPCP message configuring the link for IP  (correct)
- **C.** An LCP message negotiating the link
- **D.** A CHAP challenge or response

**Answer:** B. An IPCP message configuring the link for IP

**Why:** **0x8021** is IPCP, the NCP for IP. It shows up in the Network phase, for example "I need an IP address".

**Why not the others:**
- A: IP data is **0x0021**, without the 8.
- C: LCP is **0xC021**.
- D: CHAP is **0xC223**.

**Hint:** IPCP is IP's value with an 8 in front.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 14*

#### One logical frame over several channels

*Label: Multilink PPP · Chapter 3, slide 109 of 200 · teaching slide · id `ch3:one-logical-frame-over-several-channels`*

One protocol-field value, 0x003D, has not appeared in the home router's session. It belongs to **multilink PPP**. Sometimes one point-to-point link is made of **several channels**, separate paths for bits between the same two ends, such as several telephone lines bundled together, and using them all at once is faster than using one. Multilink PPP takes one **logical PPP frame** with a large payload, cuts the payload into fragments, and sends each fragment in its own actual PPP frame, spread across the channels. Those frames carry protocol field **0x003D**, multilink fragment.

In the example below, the payload is cut into four fragments, sent on channel 1, channel 2, channel 1, channel 2. If channel 2 is faster, fragment 2 can arrive before fragment 1, so arrival order is no longer sending order.

Plain PPP has no sequence numbers, and that does not change for ordinary frames. But multilink PPP **needs a sequence number**, carried with each fragment, to show the fragment's position, or the receiver would glue the payload back together in the wrong order.

**On the board:**

The four fragments sent over two channels. It opens with channel 2 1.5 times as fast as channel 1, so the fragments arrive in the order 2, 1, 4, 3. Change how fast channel 2 is, and switch the sequence numbers off to see what the receiver would rebuild.

**Interactive model (described, since it runs only in the app):** Multilink model on the professor's figure: fragments 1-4 ("one ","larg","e pa","yload") on channels 1,2,1,2, each channel sends back to back; slider sets channel 2 speed 0.4, 0.75, 1.25, 1.5 (default), 2.5, 3 times channel 1. Arrival orders: 1,3,2,4 / 1,2,3,4 / 2,1,4,3 / 2,1,4,3 / 2,4,1,3 / 2,4,1,3. Sequence numbers off joins in arrival order (scrambled); on rebuilds "one large payload". Protocol field 0x003D.

**Remember:** Multilink PPP cuts one logical frame into fragments and sends them over several channels, in frames with protocol field 0x003D. Each fragment carries a sequence number so the receiver can put the fragments back in order.

#### Quick check: multilink

*Chapter 3, slide 110 of 200 · quick check · id `ch3:check-multilink-e7e4`*

**Question:** Why does multilink PPP need a sequence number, when ordinary PPP has none?

- **A.** To acknowledge fragments, like HDLC's N(R)
- **B.** Fragments travel on different channels and can arrive out of order, so the receiver needs each one's position  (correct)
- **C.** To tell the receiver which protocol the payload carries
- **D.** Because the FCS is only computed over the sequence number

**Answer:** B. Fragments travel on different channels and can arrive out of order, so the receiver needs each one's position

**Why:** The fragments of one logical frame are spread over several channels. To rebuild the payload, the receiver needs each fragment's **position**.

**Why not the others:**
- A: PPP has no acknowledgments at all. The number is only for putting fragments in order.
- C: That is the protocol field's job (0x003D for a fragment).
- D: The FCS covers the frame. It has nothing to do with the sequence number.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 19*

#### When the login fails

*Label: Class question C2 · Chapter 3, slide 111 of 200 · teaching slide · id `ch3:when-the-login-fails`*

Every session traced so far logged in successfully. Class activity C2 traces one that does not.

**Class activity C2.**

A laptop logs in to its ISP over PPP using **PAP**. The user types the **wrong password**. List the phases the link goes through, from Dead back to Dead. For each phase, give the protocol-field value in the PPP frames. Which phases never happen?

Cover the worked solution below the figure and try it on paper first, using the phases, their protocols and the protocol-field values.

**Interactive model (described, since it runs only in the app):** Worked solution of class activity C2, static, no controls (the slide text also has the three-session table: CHAP right password, PAP wrong password, no login): the phase path Dead, Establish, Authenticate (wrong password, outlined), Terminate, Dead, with Network and Open drawn dashed as never reached; under it the professor's table: Dead, no carrier, no protocol field; Establish, LCP negotiation (agree on PAP), 0xC021; Authenticate, PAP ID + wrong password, rejected, 0xC023; Terminate, LCP terminate, 0xC021; Dead, carrier dropped. Never reached: Network (no IPCP, no IP address) and Open (no IP data). The slide phase diagram has no failed-login arrow; the solution goes Authenticate to Terminate.

**Worked example.**

**Dead**: no carrier, no frames. A carrier is detected. **Establish**: LCP negotiation, which agrees on PAP, protocol field **0xC021**. The options are agreed and a login was agreed, so **Authenticate**: PAP sends the ID and the wrong password, protocol field **0xC023**, and the system rejects it. **Terminate**: LCP closes the link, **0xC021**. The carrier drops: **Dead**.

Never reached: **Network**, so no IPCP and no IP address, and **Open**, so no IP data.

**Three sessions on one diagram**

| Phase | CHAP, right password | PAP, wrong password | No login |
|---|---|---|---|
| **Dead** | no carrier | no carrier | no carrier |
| **Establish** | 0xC021 | 0xC021 | 0xC021 |
| **Authenticate** | 0xC223 | 0xC023, rejected | skipped |
| **Network** | 0x8021 | never reached | 0x8021 |
| **Open** | 0x0021 | never reached | 0x0021 |
| **Terminate** | 0xC021 | 0xC021 | 0xC021 |
| **Dead** | carrier dropped | carrier dropped | carrier dropped |

Every session starts and ends in Dead and opens and closes with LCP. Only the middle changes: a failed login cuts out Network and Open, and no login cuts out Authenticate.

*Source: Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), class activity C2*

#### HDLC and PPP side by side

*Label: Module 3 in one table · Chapter 3, slide 112 of 200 · teaching slide · id `ch3:hdlc-and-ppp-side-by-side`*

Both protocols put each frame between flags 01111110 and protect it with a CRC from Module 2. The big difference is what they do about errors. HDLC numbers its frames with N(S) and N(R) and repairs losses itself with RR, REJ and SREJ. PPP has **no numbers and simply drops bad frames**, and spends its effort on setting up a home connection instead: a login and an IP address.

HDLC and PPP both assume a link where the order of speaking is settled: two stations on a point-to-point link, or a primary in charge of a multipoint line. Module 4 asks a new question: on a **broadcast** link, where many equal stations share one medium, who may send, and when?

**On the board:**

|   | HDLC | PPP |
|---|---|---|
| **Oriented** | Bit (bit stuffing) | Byte (byte stuffing, escape 01111101) |
| **Links** | Point-to-point and multipoint | Point-to-point |
| **Address** | The secondary ("to" or "from") | Always 11111111 |
| **Numbering** | N(S) and N(R), 0 to 7 | None (multilink fragments only) |
| **Errors** | CRC, then RR, REJ, SREJ | CRC only, bad frames silently discarded |
| **Link setup** | U-frames: SABM, UA, DISC | LCP, then PAP or CHAP, then IPCP |
| **What is inside** | Frame type from the control bits | Protocol field (0x0021 = IP) |

**Remember:** HDLC numbers its frames and repairs errors itself with RR, REJ and SREJ. PPP has no frame numbers and drops bad frames, but it adds a login and IP address setup.

#### Practice from the book

*Label: Practice · HDLC and PPP · Chapter 3, slide 113 of 200 · practice launcher · id `ch3:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q3-18.
