# ICS 343 Fundamentals of Computer Networks

*Exported from the course app; read from the source (04-source, loaded the way tools/build.py loads it). 3 chapters, 344 slides, 86 quick checks, 75 book questions.*

An interactive course on computer networks (ICS 343): the data-link layer (framing, error detection, HDLC and PPP, random and controlled access), Ethernet LANs (frame format, MAC addresses, ARP, Manchester encoding, CSMA/CD) and connecting devices and VLANs (hubs, switches, spanning tree, routers), with simulators, quick checks, the textbook's practice questions and a built-in AI tutor.

How to use this file: it is the full text of an interactive course app, flattened so it can be read without running it. Headings: `##` chapter, `###` section, `####` slide (in deck order). Under each slide, a small italic line gives its position (Chapter N, slide k of n, counted the way the app counts, including the Practice launcher slides) and its stable id (`chapter:slide-id`), so you can point the student back to it; in the app, adding `#ch3-why-frames` (chapter, hyphen, slide id) to the course link opens that slide. Teaching slides give the explanation, then the worked example, what is on the board (tables as Markdown tables, drawn figures as their labels), the steps of step-through slides, a description of the interactive model (the app's own tutor notes: what it shows, its controls and key values), any hint, and the Remember line. Quick checks give the question, lettered options with the correct one marked, the answer, why, why not the others, the hint and the source. The Practice part at the end lists the textbook questions with answers and explanations. Subscripts are written as x_k and powers as x^k. Answers are included: when helping a student, guide before revealing.

**Contents**

- [Chapter 3: The Data-Link Layer](#chapter-3-the-data-link-layer)
  - [3.0 Start](#30-start)
  - [3.1 Basics and framing](#31-basics-and-framing)
  - [3.2 Error detection and correction](#32-error-detection-and-correction)
  - [3.3 HDLC and PPP](#33-hdlc-and-ppp)
  - [3.4 Random access](#34-random-access)
  - [3.5 Controlled access and channelization](#35-controlled-access-and-channelization)
  - [3.6 Mixed review](#36-mixed-review)
- [Chapter 4: Local Area Networks](#chapter-4-local-area-networks)
  - [4.0 Start](#40-start)
  - [4.1 LANs and IEEE 802](#41-lans-and-ieee-802)
  - [4.2 The Ethernet frame](#42-the-ethernet-frame)
  - [4.3 Addresses and ARP](#43-addresses-and-arp)
  - [4.4 Encoding and 10 Mbps cabling](#44-encoding-and-10-mbps-cabling)
  - [4.5 Efficiency, Fast and Gigabit](#45-efficiency-fast-and-gigabit)
  - [4.6 Frame length and CSMA/CD](#46-frame-length-and-csmacd)
  - [4.7 Bridges and switches](#47-bridges-and-switches)
  - [4.8 Mixed review](#48-mixed-review)
- [Chapter 6: Connecting Devices and VLANs](#chapter-6-connecting-devices-and-vlans)
  - [6.0 Start](#60-start)
  - [6.1 Hubs and repeaters](#61-hubs-and-repeaters)
  - [6.2 Switches](#62-switches)
  - [6.3 Loops and spanning tree](#63-loops-and-spanning-tree)
  - [6.4 Routers](#64-routers)
  - [6.5 VLANs](#65-vlans)
  - [6.6 Mixed review](#66-mixed-review)
- [Practice: book questions](#practice-book-questions)
  - [Chapter 3: The Data-Link Layer, book questions](#chapter-3-the-data-link-layer-book-questions)
  - [Chapter 4: Local Area Networks, book questions](#chapter-4-local-area-networks-book-questions)
  - [Chapter 6: Connecting Devices and VLANs, book questions](#chapter-6-connecting-devices-and-vlans-book-questions)

## Chapter 3: The Data-Link Layer

**Scope:** Module 1 covers data-link communication over links (Alice to Bob crosses 5 links; hosts use one data-link layer, routers two), nodes and links, node-to-node vs end-to-end, hop-by-hop encapsulation, point-to-point vs broadcast links, the DLC and MAC sublayers, why frames and why not huge frames, fixed-size (ATM 53-byte cells) vs variable-size framing, character-oriented framing with byte stuffing (ESC before every flag and ESC), bit-oriented framing with flag 01111110 and bit stuffing (0 after five 1s), unstuffing, flow and error control (ARQ) and stop-and-wait with a timer and CRC; Module 2 covers error detection and correction: single-bit vs burst errors (bits hit = rate x noise time), redundancy, detection vs correction, block coding (datawords, codewords, k, r, n, valid/invalid counts), Hamming distance and dmin (detect s needs s+1, correct t needs 2t+1), linear block codes, the C(5,4) parity-check code and its syndrome, 2D parity, cyclic codes and CRC (mod-2 long division at sender and receiver, syndrome, polynomial form, standard polynomials CRC-8/10/16/32, generator rules and burst performance), the traditional Internet checksum (one's complement wrapped sum and complement, 4-bit and 16-bit examples), FEC, and the Hamming code (2^r >= m+r+1, parity positions 1,2,4,8, syndrome locates one error); Module 3 covers HDLC (bit-oriented, point-to-point and multipoint; NRM with primary/secondaries vs ABM with combined stations; I-, S-, U-frames; flag 01111110, address = the secondary as to/from address, control 1-2 bytes, FCS 2- or 4-byte CRC; control field bits I 0|N(S)|P/F|N(R), S 10|code|P/F|N(R), U 11|code|P/F|code; N(S) and N(R) 3 bits mod 8; S codes RR 00, RNR 10, REJ 01, SREJ 11; a bank-router session with SABM, UA, I-frames, RR, REJ, piggybacking, DISC; class question C1) and PPP (services provided and not provided; frame flag, address 11111111, control 00000011, protocol 1-2 bytes, payload up to 1500 bytes byte-stuffed with escape 01111101, FCS 2-4 bytes; transition phases Dead, Establish, Authenticate, Network, Open, Terminate; protocol field values LCP 0xC021, PAP 0xC023, CHAP 0xC223, IPCP 0x8021, IP 0x0021, multilink 0x003D; PAP two-step vs CHAP three-way; hotel analogy; home router to ISP session; multilink PPP with sequence numbers; class question C2 on a failed PAP login). Module 4 covers random access: MAC on broadcast links, the multiple-access problem and the three families, pure ALOHA (time-out 2Tp, binary exponential backoff R in 0..2^K-1, TB = R×Tp, Kmax 15, vulnerable time 2Tfr, S = G e^-2G, max 0.184 at G = 1/2), slotted ALOHA (vulnerable Tfr, S = G e^-G, max 0.368 at G = 1), CSMA (vulnerable time Tp), the 1-persistent, nonpersistent and p-persistent methods and their throughput, CSMA/CD (jam, TB = R×Tfr, K < 15, energy levels, minimum frame Tfr ≥ 2Tp giving 512 bits at 10 Mbps, 1-persistent CSMA/CD = traditional Ethernet) and a CSMA/CA preview; Module 5 covers controlled access (reservation with n minislots, polling with poll and select, token passing with logical ring, token management and the physical, dual, bus and star ring topologies, and a comparison table showing none collide) and channelization (FDMA with guard bands, TDMA with slots, CDMA with chip sequences, their properties, data representation 0→-1 1→+1 silent→0, Walsh tables, encoding and decoding, and the FDMA/TDMA/CDMA take-home numbers);

*Reading: Forouzan, TCP/IP Protocol Suite 6e, Chapter 3 · 234 slides in the deck (60 quick checks), 46 book questions, sections: 0. Start, 1. Basics and framing, 2. Error detection and correction, 3. HDLC and PPP, 4. Random access, 5. Controlled access and channelization, 6. Mixed review*

**Key points of the chapter:**
- The data-link layer works **node to node**: it frames bits, detects errors and decides who may use a shared link.
- Data-link is **node-to-node**: every link gets its own frame, and every router decapsulates and encapsulates again. Only **broadcast** links need the MAC sublayer.
- Byte stuffing puts an **ESC before every flag and every ESC** in the data. Bit stuffing puts a **0 after every five 1s**, whatever the next bit is. The flags at the two ends are never stuffed.
- Flow control keeps the sender from overwhelming the receiver; error control resends lost or damaged frames. Both are ARQ, and stop-and-wait uses a timer and a CRC.
- To detect s errors, a code needs d_min = s + 1. To correct t errors, it needs **d_min = 2t + 1**.
- In CRC the sender appends r zeros (r = divisor bits − 1), divides mod 2 (XOR, no borrows), and sends the dataword followed by the remainder. The receiver divides again, and **a syndrome of all 0s means accept**.
- For the checksum, the sender adds the words, wraps the carries back in, and sends the complement. The receiver accepts when the complement of its total is 0. Swapped items are never caught.
- In the HDLC control field, a first bit of **0** means an **I-frame**, **10** an **S-frame** and **11** a **U-frame**. N(S) is the frame's own number, **N(R) is the next frame expected**, both mod 8. RR 00, RNR 10, REJ 01, SREJ 11.
- A PPP frame is flag 7E, address FF, control 03, the **protocol field** (0xC021 LCP, 0xC023 PAP, 0xC223 CHAP, 0x8021 IPCP, 0x0021 IP), the payload, a CRC and a closing flag. PPP has no flow control and no sequence numbers.
- PPP phases run in order: **Dead, Establish, Authenticate, Network, Open, Terminate, Dead**. A link with no login skips Authenticate, and a failed login goes from Authenticate straight to Terminate.
- The vulnerable time is **2 × T_fr** in pure ALOHA, T_fr in slotted ALOHA and T_p in CSMA. Pure ALOHA peaks at 18.4% throughput when G = ½, and slotted ALOHA at 36.8% when G = 1.
- CSMA/CD only hears a collision while sending, so **T_fr ≥ 2 × T_p**: at 10 Mbps that is 512 bits = 64 bytes, Ethernet's minimum frame.
- After K failed attempts, a station picks R from 0 to 2^K − 1 and waits R × T_p (ALOHA) or R × T_fr (CSMA/CD). Classic Ethernet is 1-persistent CSMA/CD.
- Controlled access (reservation, polling, token passing) and channelization (FDMA, TDMA, CDMA) are collision-free: **permission or a fixed share comes before sending**. Random access lets each station decide alone, so it can collide.
- In polling, **Poll** is how the primary collects data (Poll, then NAK or Data + ACK), and **Select** is how it delivers data (SEL, ACK, Data, ACK). In reservation, the frame has n minislots, and a 1 in minislot i lets station i send.
- CDMA sends bit 0 as −1, bit 1 as +1 and silence as 0. The channel carries Σ dᵢ·cᵢ, and **channel · cᵢ ÷ N = dᵢ** because Walsh codes are orthogonal.

### 3.0 Start

#### The Data-Link Layer

*Label: ICS 343 · Chapter 3 · Chapter 3, slide 1 of 234 · title slide · id `ch3:the-data-link-layer`*

The physical layer can push bits down a wire. That's all it can do. It has no idea where a message starts, whether a bit got flipped on the way, or whose turn it is to talk when many stations share one cable. The **data-link layer** handles all three, one link at a time.

This lesson goes in five parts, in the order of your slides:

1. **Basics and framing**: what the layer does, and how a stream of bits becomes separate frames.
2. **Error detection and correction**: parity, Hamming distance, CRC and checksum. CRC comes back in Chapter 4 as the CRC-32 at the end of every Ethernet frame.
3. **HDLC and PPP**: two real data-link protocols, field by field.
4. **Random access**: ALOHA, CSMA, CSMA/CD and CSMA/CA. Ethernet in Chapter 4 is CSMA/CD, and its minimum frame size comes straight out of this part.
5. **Controlled access and channelization**: taking turns instead of competing, and splitting the channel itself.

Tap **Tutor** at the top on any slide for another explanation, a visual, a hint or a fresh question. **Questions** holds the textbook's practice set for this chapter.

### 3.1 Basics and framing

#### Basics and framing

*Label: Module 1 · Chapter 3, slide 2 of 234 · teaching slide · id `ch3:basics-and-framing`*

The physical layer can push bits down a wire, but bits alone are a mess: the receiver can't tell where one message stops and the next starts, which machine a message is for, or whether anything got lost. The data-link layer turns that raw stream into **frames** and moves them **one link at a time**, from one node to the next.

This module sets up the vocabulary for the whole chapter: nodes and links, the two kinds of link, the two sublayers (DLC and MAC), and then the main skill, **framing**: how a receiver finds the edges of a frame, and how **byte stuffing** and **bit stuffing** stop the data from faking an edge. It ends with flow and error control, which leads into Module 2 (errors) and Module 3 (HDLC and PPP, which use exactly the flags you'll learn here).

Chapter 4 builds on this directly. An Ethernet frame is a data-link frame, Ethernet is a broadcast link, and CSMA/CD lives in the MAC sublayer you meet on slide 7.

**Remember:** The data-link layer packs bits into frames and delivers them node to node, one link at a time.

#### From Alice to Bob, link by link

*Label: Data-link communication · Chapter 3, slide 3 of 234 · teaching slide · id `ch3:from-alice-to-bob-link-by-link`*

Alice at Sky Research sends data to Bob at Scientific Books. On the way it passes through several routers. The question the slide asks: how many separate **links** does it cross, and how many separate data-link conversations happen?

Here is the path from the slide, flattened into a line. Hosts have a full five-layer stack. Routers only go up to the network layer, and each router has **two** data-link boxes, one for each link it touches. Drag the data from Alice to Bob and watch the link counter and the data-link boxes that light up on the way.

**Worked example.**

Every link has its **own** logical data-link connection, so this trip is five separate data-link segments. A **host** uses one data-link layer, because it sits at the end of one link. A **router** uses **two**: one for the link the data came in on and one for the link it leaves on, and the two can be completely different technologies. A **switch** sits inside one local segment, so it doesn't create a new data-link connection.

**Interactive model (described, since it runs only in the app):** Slide 3 path as a model: a slider moves the data from Alice over link 1 to 5 (R2, R4, R5, R7, Bob); the link counter climbs to 5 and each router lights two data-link boxes (in and out); a Switches toggle adds SW on links 1, 3 and 5 and the count stays 5. Answer: 5 links, 5 data-link connections, hosts one data-link layer, routers two.

**Remember:** Alice's data crosses five links to reach Bob, so there are five separate data-link connections. Each host uses one data-link layer, and each router uses two, one for the link the data comes in on and one for the link it leaves on.

#### Node-to-node versus end-to-end

*Label: Nodes and links · Chapter 3, slide 4 of 234 · teaching slide · id `ch3:node-to-node-versus-end-to-end`*

To talk about this cleanly, give the pieces names. **Hosts and routers are nodes.** The **networks between them are links**. A LAN between two routers, or a point-to-point line, counts as one link.

Now notice who talks to whom. The application, transport and network layers are **end-to-end**: Alice's transport layer talks to Bob's transport layer, and the routers in the middle are just carriers. The data-link layer is different. It is **node-to-node**: each data-link layer only ever talks to the data-link layer at the other end of its own link. The physical layer is node-to-node too, but it moves bits, while the data-link layer moves frames.

Below is the slide's chain of nodes and links. Pick a layer and look at the arcs: one long arc means end-to-end, one short arc per link means node-to-node.

**Interactive model (described, since it runs only in the app):** Slide 4 figure b (6 nodes, 5 links) with a layer picker: application, transport and network draw one end-to-end arc (1 conversation); data link (frames) and physical (bits) draw one arc per link (5 conversations).

**Remember:** The application, transport and network layers work end-to-end, from the source host to the destination host. The data-link and physical layers work node-to-node, one link at a time.

#### A new envelope on every link

*Label: Hop-by-hop encapsulation · Chapter 3, slide 5 of 234 · teaching slide · id `ch3:a-new-envelope-on-every-link`*

Think of a parcel that changes courier companies at every city. Each courier puts the parcel in its own bag with its own label. At the next city, that bag is opened and thrown away, and the next courier puts the same parcel in a new bag.

The **datagram** is the parcel. The **sender** encapsulates it in a frame for the first link. **Every router decapsulates** the frame, reads the datagram to decide where it goes next, then **encapsulates it again** in a fresh frame for the next link. Since each link can use a different protocol, the new frame can have a **different format** from the old one. Step through it.

**Step through** (5 steps):
1. At the source, the network layer hands the datagram down. The data-link layer wraps it: a **header** in front and a trailer behind. This is a **type 1** frame, the format link 1 uses.
2. The type 1 frame crosses link 1. Only the router at the other end of this link reads it.
3. The router **decapsulates**: it removes the type 1 header and trailer, so only the datagram is left. The network layer reads it and picks the next link.
4. The router **encapsulates again** in a **type 2** frame, the format of link 2. The datagram inside is the same. The frame around it is new.
5. The type 2 frame crosses link 2. The destination decapsulates it and passes the datagram up. Two links, so two different frames carried one datagram.

**Interactive model (described, since it runs only in the app):** Five-step stepper: source wraps the datagram in a type 1 frame (H1, T1), it crosses link 1, the router strips H1/T1, wraps it in a type 2 frame, it crosses link 2 to the destination.

**Remember:** The sender puts the datagram in a frame. Every router takes the frame off and puts the same datagram in a new frame for the next link, so each link can use its own frame format.

#### Quick check: frames per trip

*Chapter 3, slide 6 of 234 · quick check · id `ch3:check-frames-per-trip-4e15`*

**Question:** A datagram goes from a source host to a destination host through 3 routers. How many different frames carry it along the way?

- **A.** 3
- **B.** 4  (correct)
- **C.** 1
- **D.** 6

**Answer:** B. 4

**Why:** 3 routers between two hosts make **4 links**, and every link gets its own frame. The source builds frame 1, and each of the 3 routers builds a new one, so 1 + 3 = **4 frames**.

**Why not the others:**
- A: That counts routers. The number of links is one more than the number of routers in a chain.
- C: One frame would only be true if the frame went end to end. Frames live on one link, and each router builds a new one.
- D: That counts every encapsulation and decapsulation as a separate frame. Each frame is built once and opened once.

**Hint:** Count the links, not the routers. Each link carries its own frame.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 3 (its "how many links" question)*

#### Your own line, or a shared one

*Label: Two types of links · Chapter 3, slide 7 of 234 · teaching slide · id `ch3:your-own-line-or-a-shared-one`*

Not every link looks the same. Some links connect exactly two devices. Others are shared by many.

A **point-to-point link** is **dedicated** to two devices, so those two get the **whole capacity** of the medium. A **broadcast link** is **shared** between several pairs of devices, so **each pair gets only part of the capacity**, and the stations need a rule that decides which pair sends when.

**Worked example.**

Two friends calling each other on traditional home phones have a wire that is theirs alone: point-to-point. The same two friends on cellular phones are sharing the air with everyone else nearby: broadcast. Same conversation, different kind of link.

**On the board:**

Point-to-pointDedicated to two devices, which use its whole capacity. Examples: a home phone line, a leased line between two routers.

BroadcastShared by several pairs of devices, so each pair gets only part of the capacity. Examples: cellular, Wi-Fi, a hub-based LAN.

**Remember:** A point-to-point link joins only two devices, and they use its whole capacity. A broadcast link is shared by several pairs, so each pair gets only part of the capacity, for example half when two pairs talk at once.

#### DLC and MAC

*Label: Two sublayers · Chapter 3, slide 8 of 234 · teaching slide · id `ch3:dlc-and-mac`*

Because there are two kinds of link, the data-link layer is split into two sublayers. The **data-link control (DLC)** sublayer does the jobs every link needs: framing, flow control and error control. You'll spend most of this module and Module 3 in DLC.

The **media access control (MAC)** sublayer does the one job that only a shared link needs: deciding **which station gets to use the medium** right now. On a point-to-point link there's nobody to compete with, so **a point-to-point link needs no MAC sublayer**. Modules 4 and 5 are all MAC, and CSMA/CD in Chapter 4 is a MAC protocol.

**On the board:**

*Figure (drawn diagram). Labels: Data-link control; Media access control; a. Broadcast link; DLC + MAC; (empty); b. Point-to-point link; DLC only.*

**Remember:** DLC does framing, flow control and error control, on every link. MAC decides which station may send on a shared (broadcast) link, so a point-to-point link does not need MAC.

#### Point-to-point or broadcast?

*Label: Activity A1 · Chapter 3, slide 9 of 234 · teaching slide · id `ch3:point-to-point-or-broadcast`*

This is the slide's poll, turned into a model. The question behind it is the useful one: **does this link need a MAC sublayer?** The answer comes down to whether more than two devices compete for the same medium.

Pick each of the four links from the slide. Then raise the number of pairs talking at once and watch two things: how the capacity bar gets split, and whether the MAC box in the data-link layer on the right switches on.

**Interactive model (described, since it runs only in the app):** A1 model: pick Wi-Fi, PPP line, leased line or Ethernet hub; a slider sets pairs talking at once (1 to 3, broadcast only) and the capacity bar splits 100, 50 or 33 percent per pair; the DLC/MAC stack shows MAC only for the broadcast links (Wi-Fi, hub). PPP and leased line are point-to-point: one pair, 100 percent, DLC only.

**Remember:** Only broadcast links (Wi-Fi, a hub LAN) need the MAC sublayer.

*Source: Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 8, class activity A1, a poll*

#### Quick check: sublayers

*Chapter 3, slide 10 of 234 · quick check · id `ch3:check-sublayers-847f`*

**Question:** A leased line joins two routers. Which data-link sublayers does that link need?

- **A.** DLC only  (correct)
- **B.** MAC only
- **C.** Both DLC and MAC
- **D.** Neither; the physical layer handles a leased line

**Answer:** A. DLC only

**Why:** A leased line is **point-to-point**: it joins only two routers, so no other station competes for it. It still needs framing, flow control and error control, which are **DLC** jobs. It doesn't need **MAC**, because there is no shared medium where stations must take turns.

**Why not the others:**
- B: MAC is the optional sublayer, not the essential one. Framing and error control are DLC jobs, and every link needs them.
- C: MAC is only for broadcast links. Two routers on a dedicated line never compete for the medium.
- D: The physical layer only moves bits. The data-link layer still has to build the frames and detect damaged ones.

**Hint:** Is the line shared by more than two devices? And which sublayer builds the frames?

*Source: Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 8, class activity A1, the leased-line link*

#### Why frames?

*Label: Framing · Chapter 3, slide 11 of 234 · teaching slide · id `ch3:why-frames`*

The physical layer gives you an endless stream of bits. The data-link layer **packs those bits into frames**, the same way a letter goes into an envelope. The envelope does two things: it **separates one message from the next**, and it carries the addresses. Each frame carries a **destination address** and a **source address**.

Why not put a whole message in one giant frame? Because errors happen per frame. If a single bit is damaged, **the whole frame has to be resent**, and flow and error control become inefficient. With small frames, one error only costs you one small frame. Try it below: one bit gets hit by noise, and you choose how the message was cut up.

**Interactive model (described, since it runs only in the app):** An 8000-byte message cut as 1 frame of 8000, 8 of 1000 or 80 of 100 bytes; a random bit is hit and the widget shows that only the frame containing it (8000, 1000 or 100 bytes) must be resent.

**Remember:** A frame separates one message from the next and carries the destination and source addresses. With smaller frames, one damaged bit means resending only one small frame.

#### When the size is the delimiter

*Label: Fixed or variable size · Chapter 3, slide 12 of 234 · teaching slide · id `ch3:when-the-size-is-the-delimiter`*

The receiver has to find where each frame ends. There are two ways to make that possible.

**Fixed-size framing**: every frame is exactly the same length, so no boundary marks are needed. **The size itself is the delimiter.** The receiver just counts. ATM is the example: every ATM cell is a 5-byte header plus 48 bytes of data, 53 bytes in total.

**Variable-size framing**: frames can be any length, so the sender must **mark the end of one frame and the start of the next**. There are two ways to do that, depending on what the data looks like. If it's 8-bit characters, use **character-oriented** framing with byte stuffing. If it's an arbitrary sequence of bits, use **bit-oriented** framing with bit stuffing. The rest of this module teaches these two methods.

Below, an ATM receiver cuts the byte stream every 53 bytes. Drag the byte count and watch the cells fill. Then switch to variable-size frames and see where the same counting receiver cuts.

**Interactive model (described, since it runs only in the app):** ATM receiver model: slider for bytes received (default 1,060 = 20 cells of 53 bytes, 960 data bytes; 0 to 1,166); each cell drawn as 5-byte header + 48 data, a partial cell dashed. Variable-size mode shows frames of 80, 34, 120, 53, ... bytes with the receiver still cutting every 53 bytes: none of the cuts land on a real boundary, so variable frames need flags.

**Remember:** With fixed-size frames, such as 53-byte ATM cells, the receiver finds the boundaries by counting. With variable-size frames, the sender marks each boundary with a flag: a flag byte (character-oriented) or the bit pattern 01111110 (bit-oriented).

#### A flag byte at each end

*Label: Character-oriented framing · Chapter 3, slide 13 of 234 · teaching slide · id `ch3:a-flag-byte-at-each-end`*

When the data is made of 8-bit characters, like ASCII text, the frame is built from whole bytes. A 1-byte special character, the **flag**, goes at the **start and the end**. Between them: a **header** (addresses and control), the data, and a **trailer** (error-detection bits). Header and trailer are multiples of 8 bits too, so everything stays in whole bytes.

The receiver's job sounds easy: read bytes until you see the flag again. Here's the catch. The data can be **anything**: text, but also a picture or a program sent as bytes. So **the flag pattern may also appear inside the data**. Below the slide's figure, tap a data byte to turn it into the flag byte (or back) and look at where the receiver thinks the frame ends.

**Interactive model (described, since it runs only in the app):** Slide 12 frame (Flag, Header, 5 data bytes, Trailer, Flag); tapping a data byte toggles it to the flag byte. Default data A B Flag C D: the receiver stops at the first flag, takes Header A B as the frame and C D, trailer and flag are garbage. With no flag in the data it gets all 5 bytes.

**Remember:** In character-oriented framing, a 1-byte flag marks the start and the end of the frame, and every part of the frame is whole bytes. The problem is that the flag byte can also appear inside the data.

#### Quick check: fixed-size framing

*Chapter 3, slide 14 of 234 · quick check · id `ch3:check-fixed-size-framing-4a84`*

**Question:** Why does an ATM link need no flags between cells?

- **A.** Every cell is exactly 53 bytes, so the receiver finds the boundaries by counting  (correct)
- **B.** ATM uses bit stuffing, so flags are never needed
- **C.** ATM cells carry no header, so there is nothing to separate
- **D.** The 5-byte header is a flag that marks the start of each cell

**Answer:** A. Every cell is exactly 53 bytes, so the receiver finds the boundaries by counting

**Why:** In fixed-size framing, the **size is the delimiter**. Every cell is 5 + 48 = 53 bytes, so the receiver cuts the stream every 53 bytes.

**Why not the others:**
- B: Bit stuffing exists to protect flags. A fixed-size scheme has no flags to protect.
- C: An ATM cell does have a header: 5 bytes. It just doesn't need flags around it.
- D: The header holds control information, not a boundary pattern. The boundaries come from counting.

**Hint:** What is special about the size of every ATM cell?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 11*

#### Escape the flag, then escape the escape

*Label: Byte stuffing · Chapter 3, slide 15 of 234 · teaching slide · id `ch3:escape-the-flag-then-escape-the-escape`*

The fix is an escape character, called **ESC**. It works like the backslash in a string literal: `\"` means "this quote is part of the text, not the end of the string".

**Sender**: before every flag byte **and every ESC byte** found in the data, add one extra ESC. **Receiver**: when it sees an ESC, it **removes the ESC and treats the next byte as data**, whatever that byte is. A flag that is **not** after an ESC is a real boundary.

Why stuff the ESC bytes too? Because the receiver deletes every ESC it sees. If a real ESC in the data were sent bare, the receiver would delete it and wrongly treat the next byte as escaped.

The model below is the slide's figure. Change the rule the sender follows and watch the bottom row, the data that reaches the upper layer.

**Interactive model (described, since it runs only in the app):** Slide 13 figure as a model with the sender's rule: ESC before every flag and ESC (correct, +2 bytes for data A Flag B C ESC D, delivered exactly), flags only (the bare ESC is eaten: upper layer gets A Flag B C D), or nothing (frame ends after A). Presets: ESC then Flag (flags-only rule ends the frame early) and Ends in ESC (flags-only rule: closing flag eaten, frame never ends).

**Remember:** The sender adds an ESC before every flag and every ESC in the data. The receiver drops each ESC and keeps the byte after it as data.

#### One extra byte per special byte

*Label: Byte stuffing, four cases · Chapter 3, slide 16 of 234 · teaching slide · id `ch3:one-extra-byte-per-special-byte`*

The slide's table boils byte stuffing down to four cases, using A and B as ordinary data. The rule behind all four: **one extra byte for every flag or ESC in the data**. Nothing else gets stuffed, and ordinary bytes are never touched.

Below is the slide's table, with the added ESCs highlighted. Flip it to the **receiver's view** to see how the receiver pairs each ESC with the byte after it, which is why row 4 comes back right. Then build your own row at the bottom and watch the extra-byte count.

**Interactive model (described, since it runs only in the app):** Slide 14 table (A FLAG B +1, A ESC B +1, A ESC FLAG B +2, A ESC ESC B +2) with a Sender/Receiver view toggle; receiver view boxes each ESC with the byte it protects (drop the ESC, keep the next byte). A Your row builder (+A, +FLAG, +ESC) shows extra bytes = number of FLAGs and ESCs.

**Remember:** Byte stuffing adds one ESC for every flag and every ESC in the data. So the number of extra bytes is the number of flags plus the number of ESCs.

#### Byte-stuff a payload

*Label: Activity A2 · Chapter 3, slide 17 of 234 · teaching slide · id `ch3:byte-stuff-a-payload`*

This is A2 from the slides, and it's also problem P3-1 in the book, written in the book's shorthand: **E** is the escape byte, **F** is the flag byte, **D** is any other data byte.

The rule: copy every D as it is, and in front of every E and every F write an extra E first. The model starts on the slide's payload. Tap any byte to change it (D, then E, then F) and watch the stuffed line and the byte count change with it.

**Interactive model (described, since it runs only in the app):** A2 build-it: payload buttons (tap cycles D, E, F), default D E D D F D D E E D F D; live stuffed line and count: 12 bytes, 5 special, 17 bytes D E E D D E F D D E E E E D E F D.

**Remember:** Count the special bytes first: each E or F in the data adds exactly one E.

*Source: Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 15, class activity A2 (also book P3-1)*

#### Quick check: byte stuffing

*Chapter 3, slide 18 of 234 · quick check · id `ch3:check-byte-stuffing-a9ee`*

**Question:** A 20-byte payload contains 3 flag bytes and 2 ESC bytes. How many bytes long is the stuffed payload?

- **A.** 23
- **B.** 25  (correct)
- **C.** 22
- **D.** 30

**Answer:** B. 25

**Why:** One extra ESC for every flag **and** every ESC: 3 + 2 = 5 extra bytes, so 20 + 5 = **25**.

**Why not the others:**
- A: That stuffs only the flags. ESC bytes in the data need an ESC in front of them too.
- C: That stuffs only the ESCs. The flags are the reason stuffing exists.
- D: Each special byte gets one ESC, not two extra bytes.

**Hint:** Which bytes get an ESC in front of them?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 14*

#### Stuff it, then unstuff it

*Label: Practice · byte stuffing · Chapter 3, slide 19 of 234 · teaching slide · id `ch3:stuff-it-then-unstuff-it`*

Fresh problems every time, in the same E / F / D notation the book and the quiz use. In **Stuff** mode you are the sender. In **Unstuff** mode you are the receiver: every E you see is removed, and the byte right after it is kept as data, even if it is another E.

**Interactive model (described, since it runs only in the app):** Practice slide: byte stuffing drill with random E/F/D payloads, in sender (stuff) or receiver (unstuff) mode. Use the dlcalc ops bytestuff/byteunstuff for any answer.

**Remember:** The receiver drops each E and keeps the byte right after it as data, even if that byte is another E or an F.

*Source: Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 15, in the format of class activity A2*

#### A flag made of bits: 01111110

*Label: Bit-oriented framing · Chapter 3, slide 20 of 234 · teaching slide · id `ch3:a-flag-made-of-bits-01111110`*

Character-oriented framing assumes the data is a stream of 8-bit characters. But the data section is often just a **sequence of bits** standing for text, graphics, audio or video, with no reason to be a whole number of bytes. So bit-oriented framing works at the bit level.

The flag is the special 8-bit pattern **01111110**: a 0, six 1s, a 0. It goes at both ends of the frame, around the header, data and trailer.

And it has the same problem as before: those eight bits can easily turn up inside the data. You can't add an ESC byte here, because the data isn't made of bytes. The fix has to work on single bits.

Looking ahead: Chapter 4's Ethernet frame doesn't use flags at all. It starts with a preamble and a start frame delimiter (SFD) instead.

**On the board:**

*Figure (drawn diagram). Labels: 01111110; Header; 0110 0111 1...; Trailer; Flag; Data: any number of bits; the flag can appear inside the data too.*

**Remember:** In bit-oriented framing, the flag 01111110 marks both ends of the frame. Just like the flag byte, these eight bits can also appear inside the data.

#### Never let six 1s appear in a row

*Label: Bit stuffing · Chapter 3, slide 21 of 234 · teaching slide · id `ch3:never-let-six-1s-appear-in-a-row`*

Look at the flag again: 0, six 1s, 0. The data can only fake a flag if it contains **six 1s in a row**. So the sender simply makes that impossible.

The rule: after a **0 followed by five 1s**, stuff an extra **0**, **whatever the next bit is**. In practice that means: count consecutive 1s, and as soon as the count hits five, insert a 0 and restart the count. The frame always starts after a flag that ends in 0, so a run of 1s at the very start of the data counts too.

So flag-like data `01111110` is sent as `011111010`, and the real flags at the two ends are **never** stuffed. The receiver reverses it: after five 1s, a 0 is a stuffed bit and gets removed. Step through the slide's example.

**Step through** (4 steps):
1. The 22-bit data from the upper layer. Two runs of 1s are marked: **seven** 1s, then **five** 1s. Every other run is shorter than five, so nothing happens there.
2. First run: count 1, 2, 3, 4, 5. Five 1s, so insert a **0** right there and restart the count. The last two 1s of the run come after it, and two 1s don't reach five.
3. Second run: exactly five 1s. The next data bit is already a 0, but the rule says **whatever the next bit is**, so a 0 is still stuffed. Otherwise the receiver, which removes a 0 after every five 1s, would delete the real one.
4. Result: **000111110110011111001000**, two extra bits. Nowhere does it contain six 1s in a row, so the only 01111110 the receiver can find is a real flag. The receiver drops the 0 after each run of five 1s and gets the original 22 bits back.

**Interactive model (described, since it runs only in the app):** Stepper on the slide example: 0001111111001111101000 becomes 000111110110011111001000, two stuffed 0s (one in the run of seven 1s, one after the run of exactly five).

**Remember:** After five 1s in a row in the data, the sender inserts a 0, even if the next bit is already 0. The flags at the two ends are never stuffed.

#### The framing machine

*Label: Centerpiece · Chapter 3, slide 22 of 234 · teaching slide · id `ch3:the-framing-machine`*

Here is the whole pipeline in one place. Type a payload or pick a preset. The **sender** stuffs it and puts flags around it. Then press **Step** and watch the **receiver** read the wire one bit (or byte) at a time, counting 1s and dropping stuffed bits, until it finds the closing flag.

Then switch **stuffing off** and run the same payload again. Watch the receiver find a flag that isn't one. That moment is **the whole reason stuffing exists**. Try the bytes mode too, with a payload that ends in ESC.

**Interactive model (described, since it runs only in the app):** Centerpiece framing machine: bits or bytes mode, stuffing on or off. The sender adds flags (01111110 or FLAG) and stuffs; Step/Run makes the receiver read the wire counting 1s (or handling ESC), dropping stuffed bits and stopping at the closing flag. With stuffing off, flag-like data ends the frame early or causes an abort. Use dlcalc ops bitstuff, bitdeframe, bytestuff, byteunstuff for exact results.

**Remember:** Without stuffing, data that looks like a flag ends the frame early. With stuffing, the receiver gets back exactly what was sent.

#### Bit-stuff a payload

*Label: Activity A3 · Chapter 3, slide 23 of 234 · teaching slide · id `ch3:bit-stuff-a-payload`*

This is A3 from the slides and problem P3-2 in the book. Under every bit of the stuffed line you can see the sender's count of 1s in a row. It climbs to five, a 0 is stuffed, and the count starts again from zero.

The model starts on the slide's payload, with its run of eleven 1s. Drag the slider to stretch or shrink that run and watch how many 0s it needs.

**Interactive model (described, since it runs only in the app):** A3 model: payload 0001111111001111101000 + a run of n 1s + 0000111, slider n 0 to 20 (default 11 = the slide's 40 bits); the stuffed line shows the sender's count of 1s under each bit and a stuffed 0 after every five. n=11: 44 bits, 4 stuffed (runs 7, 5, 11 give 1, 1, 2). A run of n gets floor(n/5).

**Remember:** A run of n 1s gets one stuffed 0 for every complete group of five, so a run of eleven 1s gets two.

*Source: Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 19, class activity A3 (also book P3-2)*

#### The receiver undoes it

*Label: Unstuffing · Chapter 3, slide 24 of 234 · teaching slide · id `ch3:the-receiver-undoes-it`*

The receiver reads the bits between the flags and keeps the same count of 1s. When it has just seen **five 1s in a row**, it looks at the next bit. If it is a **0**, that 0 was stuffed: **remove it** and restart the count. If it is a **1**, that's six 1s, which only a flag can have, so this is the end of the frame.

That is also why the sender must stuff even when the next bit is already 0. The receiver doesn't know what the sender's next bit was. It removes the 0 after every five 1s, no exceptions, so the sender has to put one there every time.

Below, a stuffed payload has arrived between two flags. Drag the slider to move the receiver along it and watch its count of 1s, the bits it removes, and what it delivers. Then let noise flip one bit on the wire and run it again.

**Interactive model (described, since it runs only in the app):** Receiver scrubber on 01111101111101001111100: slider moves the read position, count of 1s shown under each bit, stuffed 0s crossed out; result 01111111111100111110 (20 bits, 3 removed). Noise toggle flips bit 7 (the first stuffed 0) to 1: after five 1s comes a 1 then another 1, so the receiver aborts the frame.

**Remember:** After five 1s in a row, the receiver looks at the next bit. A 0 was stuffed, so the receiver removes it. A 1 makes six 1s, which only a flag has, so the frame ends there.

#### Quick check: long runs

*Chapter 3, slide 25 of 234 · quick check · id `ch3:check-long-runs-7db2`*

**Question:** A payload is a 0 followed by fifteen 1s: `0111111111111111`. How many bits does the sender stuff?

- **A.** 2
- **B.** 3  (correct)
- **C.** 1
- **D.** 4

**Answer:** B. 3

**Why:** The sender counts 1s, stuffs a 0 when the count reaches five, and restarts the count. The 5th, 10th and 15th 1s each complete a group of five, so **3** zeros are stuffed. The last one goes in even though no data bit follows, because the rule doesn't care what comes next.

**Why not the others:**
- A: That forgets the third group. After the 15th 1 the count is five again, and a 0 is stuffed even though the payload ends there.
- C: Stuffing doesn't happen once per run. The count restarts after each stuffed 0.
- D: Fifteen 1s make three complete groups of five. There is no fourth.

**Hint:** Each complete group of five 1s gets one 0. How many groups are in fifteen?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 18*

#### Quick check: the stuffing rule

*Chapter 3, slide 26 of 234 · quick check · id `ch3:check-the-stuffing-rule-66a9`*

**Question:** Data `0111110` is sent by a sender who thinks: "the bit after the five 1s is already 0, so I don't need to stuff." What does the receiver deliver?

- **A.** 0111110, correct, because nothing was stuffed
- **B.** 011111, one bit short: it removed the real 0 as if it were stuffed  (correct)
- **C.** 0111111, because it adds a 1 back
- **D.** Nothing: it sees a flag and ends the frame

**Answer:** B. 011111, one bit short: it removed the real 0 as if it were stuffed

**Why:** The receiver removes **the 0 after every five 1s**. It has no way to know the sender skipped stuffing, so it deletes the real data 0 and delivers **011111**. That's why the slide says stuff a 0 **whatever the next bit is**.

**Why not the others:**
- A: The receiver doesn't know what the sender decided. It always removes a 0 after five 1s.
- C: Unstuffing only removes bits. It never adds any.
- D: A flag needs six 1s. Here there are only five, followed by a 0.

**Hint:** What does the receiver always do right after five 1s?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 18*

#### Stuff it, then unstuff it

*Label: Practice · bit stuffing · Chapter 3, slide 27 of 234 · teaching slide · id `ch3:stuff-it-then-unstuff-it-2`*

New payloads every time, built to include the traps: a run of exactly five 1s, a long run that needs two stuffed bits, and a flag pattern hiding in the data. **Stuff** mode makes you the sender. **Unstuff** mode makes you the receiver. Spaces in your answer are ignored.

**Interactive model (described, since it runs only in the app):** Practice slide: bit stuffing drill with random payloads, sender or receiver mode. Use the dlcalc ops bitstuff/bitunstuff for any answer.

**Remember:** The sender counts 1s in a row, inserts a 0 when the count reaches five, and starts counting again from zero.

*Source: Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 19, in the format of class activity A3*

#### Don't drown the receiver, don't lose frames

*Label: Flow and error control · Chapter 3, slide 28 of 234 · teaching slide · id `ch3:dont-drown-the-receiver-dont-lose-frames`*

Once frames exist, DLC has two more jobs: flow control and error control.

**Flow control**: the sending node is a **producer** that pushes frames, and the receiving node is a **consumer** that has to process them and only has a limited **buffer**. If the producer is faster, the consumer overflows and frames get dropped. Flow control is the feedback from receiver to sender that says slow down. Its job: **do not overwhelm the receiver's speed or buffer**.

**Error control**: frames can be **lost** or **damaged** on the way. Error control detects a lost or damaged frame and gets that frame **sent again**. At the data-link layer, both are done with **Automatic Repeat Request (ARQ)**: the receiver's answers tell the sender what to repeat.

Your slide's figure labels both nodes "Producer". In the book the receiving node is the consumer.

**On the board:**

*Figure (drawn diagram). Labels: Sending node; Producer; Receiving node; Consumer; Frames are pushed; Flow control: "slow down".*

**Remember:** Flow control stops the sender from sending frames faster than the receiver can process and store them. Error control gets lost or damaged frames sent again. At the data-link layer, both are done with ARQ (Automatic Repeat Request).

#### Send one, then wait

*Label: Stop-and-wait · Chapter 3, slide 29 of 234 · teaching slide · id `ch3:send-one-then-wait`*

Stop-and-wait is the simplest way to do flow control and error control at once. The sender sends **one frame**, then **stops** until the acknowledgment (ACK) for it arrives. Only then does it send the next. The receiver can never be overwhelmed, because it never has more than one frame to handle. That's flow control.

Error control comes from two tools. Every frame carries a **CRC** (an error-detecting code, Module 2), so the receiver can tell a damaged frame and throw it away. And the sender starts a **timer** for each frame: **if no ACK comes back before the timer runs out, it resends**. Whether the frame was lost or damaged, the fix is the same: the sender sends it again. Pick a scenario and step through it.

**Interactive model (described, since it runs only in the app):** Stop-and-wait stepper with three scenarios: normal (frame, ACK, next frame), frame lost (timer expires, resend), frame damaged (CRC fails, discard, no ACK, timer expires, resend).

**Remember:** In stop-and-wait, the sender sends one frame and waits for its ACK before sending the next. The CRC reveals a damaged frame, the timer reveals a lost one, and in both cases the sender resends the frame.

#### Quick check: flow vs error control

*Chapter 3, slide 30 of 234 · quick check · id `ch3:check-flow-vs-error-control-25bc`*

**Question:** A fast server sends frames to a slow embedded device faster than the device can store them. Which data-link job prevents this?

- **A.** Flow control  (correct)
- **B.** Error control
- **C.** Byte stuffing
- **D.** Media access control

**Answer:** A. Flow control

**Why:** The frames aren't damaged or lost by the link. The receiver is just too slow or its buffer too small. Keeping the sender from **overwhelming the receiver** is **flow control**.

**Why not the others:**
- B: Error control fixes frames that are lost or damaged. Here the problem is speed, even if overflowing frames end up dropped.
- C: Stuffing keeps the flag out of the data. It has nothing to do with speed.
- D: MAC decides who may use a shared medium. This is one sender and one receiver.

**Hint:** Is the problem the link, or the receiver's speed and buffer?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 21*

#### Quick check: stop-and-wait

*Chapter 3, slide 31 of 234 · quick check · id `ch3:check-stop-and-wait-000a`*

**Question:** In stop-and-wait, a frame arrives but its CRC check fails. What happens next?

- **A.** The receiver discards it, no ACK is sent, the sender's timer runs out, and it resends the frame  (correct)
- **B.** The receiver fixes the bad bits using the CRC and sends an ACK
- **C.** The sender sends the next frame, since the first one did arrive
- **D.** The receiver keeps the frame and asks the upper layer to fix it

**Answer:** A. The receiver discards it, no ACK is sent, the sender's timer runs out, and it resends the frame

**Why:** A failed CRC means the frame is damaged, so the receiver throws it away and acknowledges nothing. The sender is still waiting; its **timer expires** and it **resends**. So a damaged frame is resent exactly like a lost one.

**Why not the others:**
- B: A CRC **detects** errors. It can't say which bits are wrong. Correction is a different idea (Module 2).
- C: Stop-and-wait never moves on without an ACK. That's the "wait" part.
- D: The data-link layer doesn't hand damaged frames up. It discards them, and ARQ gets a clean copy.

**Hint:** Can a CRC repair bits, or only notice that something is wrong?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 22*

#### What you can do now

*Label: Wrap-up · Chapter 3, slide 32 of 234 · teaching slide · id `ch3:what-you-can-do-now`*

You can tell a **point-to-point** link from a **broadcast** link, and say why only the broadcast one needs the **MAC** sublayer on top of **DLC**. You can explain why the data-link layer is node-to-node and why every router builds a new frame.

Most importantly, you can frame data both ways. In **character-oriented** framing, flag bytes mark the two ends, and the sender puts an ESC in front of every flag and every ESC inside the data. In **bit-oriented** framing, 01111110 marks the two ends, and the sender puts a 0 after every five 1s inside the data. And you know the two jobs that come next: flow and error control, done with ARQ, the simplest form being stop-and-wait.

Module 2 picks up the question stop-and-wait leaves open: **how does the receiver know a frame is damaged**, and can it fix it?

**Remember:** Byte stuffing adds one ESC byte for every flag or ESC in the data. Bit stuffing adds one 0 bit after every five 1s in a row.

#### Practice from the book

*Label: Practice · Basics and framing · Chapter 3, slide 33 of 234 · practice launcher · id `ch3:practice-s1`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q3-2, P3-1, P3-2.

### 3.2 Error detection and correction

#### Error detection and correction

*Label: Module 2 · Chapter 3, slide 34 of 234 · teaching slide · id `ch3:error-detection-and-correction`*

Module 1 gave you frames. But a frame is just bits on a wire, and noise flips bits. A 0 sent can arrive as a 1, and nobody on the wire notices. If the receiver passes that frame up as if nothing happened, a bank transfer or a file ends up quietly wrong. This module is about how the receiver finds out.

The whole module rests on one trick: the sender adds a few **extra bits** computed from the data, and the receiver checks that the data and those bits still agree. Then there are two strategies. Either the receiver just **detects** the damage and throws the frame away, or it **corrects** it on the spot.

You will meet, in order: the kinds of errors, block codes and **Hamming distance**, simple and 2D **parity**, **CRC**, the Internet **checksum**, and finally error correction with the **Hamming code**. The key skill is **CRC long division**. It comes back in Module 3 (HDLC and PPP frames carry a CRC) and in Chapter 4, where every Ethernet frame ends with a CRC-32.

**Remember:** The sender adds redundant bits computed from the data, and the receiver checks them. Then the receiver either detects the error and discards the data, or corrects it.

#### One bit, or a burst

*Label: Types of errors · Chapter 3, slide 35 of 234 · teaching slide · id `ch3:one-bit-or-a-burst`*

There are two kinds of damage. In a **single-bit error**, exactly one bit of the data unit changes: a 0 becomes 1 or a 1 becomes 0. In a **burst error**, two or more bits change.

A burst has a **length**, and the rule is easy to get wrong: it is measured **from the first corrupted bit to the last corrupted bit**. Bits in between that happened to survive still count. So three flipped bits spread over five positions make a burst of length 5, not 3.

**Worked example.**

On the slide, bits 4, 5 and 8 of a 16-bit unit are corrupted. Bits 6 and 7 are fine. The burst runs from bit 4 to bit 8, so its length is 8 − 4 + 1 = **5**. Press "Slide example" to see it.

**Interactive model (described, since it runs only in the app):** Two 16-bit rows: sent (fixed) and received; the student taps received bits to flip them, and the widget says single-bit error or burst of length L (first to last corrupted bit, counting unchanged bits in between). "Slide example" flips bits 4, 5 and 8: burst length 5, 3 bits changed.

**Remember:** A single-bit error changes one bit. A burst error changes two or more bits, and its length runs from the first corrupted bit to the last, counting the good bits in between.

#### Why bursts are the common case

*Label: Burst errors · Chapter 3, slide 36 of 234 · teaching slide · id `ch3:why-bursts-are-the-common-case`*

Think of a car horn while you are reading a phone number aloud. The horn lasts about a second. If you read slowly it drowns one digit, if you read fast it drowns five. Noise on a wire works the same way: it lasts a fixed time, and **noise usually lasts longer than one bit**, so it hits a whole run of bits.

That gives a simple formula: **bits affected = data rate × noise duration**. The faster the link, the more bits squeeze into the same noise, so bursts are the normal case on fast links and single-bit errors are rare.

**Worked example.**

Noise lasting 1/100 s corrupts 1,000 × 0.01 = **10 bits** at 1 kbps, but 1,000,000 × 0.01 = **10,000 bits** at 1 Mbps. Same noise, a thousand times the damage.

**Interactive model (described, since it runs only in the app):** Model on slide 4: a fixed noise burst (1/100 s or 2 ms) over a bit stream; a rate slider (100 bps to 100 Mbps) makes bits thinner so more fall under the noise. bits hit = rate x duration: 1 kbps x 1/100 s = 10 bits, 1 Mbps x 1/100 s = 10,000; with 2 ms: 1500 bps -> 3, 12 kbps -> 24, 100 kbps -> 200, 100 Mbps -> 200,000.

**Remember:** Bits hit by noise = data rate × noise duration (in seconds). The same noise hits more bits on a faster link, so the burst gets bigger.

#### Quick check: burst length

*Chapter 3, slide 37 of 234 · quick check · id `ch3:check-burst-length-1504`*

**Question:** Sent 0000000000, received 0001011000. What is the length of the burst error?

- **A.** 3
- **B.** 4  (correct)
- **C.** 5
- **D.** 10

**Answer:** B. 4

**Why:** The corrupted bits are positions 4, 6 and 7. Burst length runs from the first to the last corrupted bit: 7 − 4 + 1 = **4**.

**Why not the others:**
- A: 3 is how many bits changed. Length counts the whole span, including bit 5, which survived.
- C: Count again: positions 4 to 7 is four bits, not five.
- D: That is the size of the data unit, not the burst.

**Hint:** Find the first and the last corrupted bit.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 3*

#### Send a little extra so the receiver can check

*Label: Redundancy · Chapter 3, slide 38 of 234 · teaching slide · id `ch3:send-a-little-extra-so-the-receiver-can`*

When you spell your name on the phone you say "B as in Bravo". The extra word carries no new information, but it lets the listener catch a mistake. Error control works the same way. The sender adds **redundant bits** to the data. They are computed from the data, so the two are **related in a way the receiver knows**.

The receiver recomputes that relationship from what arrived. If the data and the redundant bits still agree, it keeps the data and strips the extra bits off. If they disagree, something got corrupted on the way. Redundancy is **added by the sender and removed by the receiver**.

**Worked example.**

On the slide the sender has the data 10100000000101010, computes the redundant bits 1011101, and sends both. The receiver checks whether the pair still fits ("OK?"). If yes, it keeps the data. If no, it rejects it.

**Remember:** The sender computes the redundant bits from the data. The receiver recomputes them from what arrived, and if they do not match, the data was corrupted.

#### "Is it wrong?" versus "where is it wrong?"

*Label: Detection versus correction · Chapter 3, slide 39 of 234 · teaching slide · id `ch3:is-it-wrong-versus-where-is-it-wrong`*

**Error detection** only asks one question: did **any** error happen? The answer is yes or no. It doesn't matter if one bit flipped or a burst of twenty, for detection those look the same, and a damaged frame is simply thrown away.

**Error correction** is much harder. To fix the data the receiver must know **how many** bits are wrong and, more importantly, **where they are**. The number of possibilities grows fast, and every possibility needs redundancy to tell it apart.

**Interactive model (described, since it runs only in the app):** Model for slide 8: an 8-bit dataword, the student picks 1 to 4 corrupted bits; detection stays one yes/no question, correction must tell apart C(8,e) placements drawn as strips: 8, 28, 56, 70 (up to e errors including no error: 9, 37, 93, 163).

**Remember:** Detection only answers "did any error happen?" with yes or no. Correction must also find how many bits are wrong and where they are, so it needs far more redundant bits.

#### Datawords become codewords

*Label: Block coding · Chapter 3, slide 40 of 234 · teaching slide · id `ch3:datawords-become-codewords`*

Most schemes in this module are **block codes**. Split the message into blocks of **k** bits, called **datawords**. To each one add **r** redundant bits. The result is an **n**-bit **codeword**, with n = k + r.

Now count. There are 2^k possible datawords, and each maps to exactly one codeword, so only 2^k codewords are **valid**. But n bits can form 2^n patterns. The other **2^n − 2^k are invalid**, and the sender never transmits them. If one shows up at the receiver, something went wrong on the way.

**Interactive model (described, since it runs only in the app):** Model on the slide 9 figure (k bits | r bits, n = k + r): steppers for k (1 to 20) and r (1 to 5), counts valid 2^k and invalid 2^n - 2^k (default k=8, r=2: 256 valid, 768 invalid, 1 in 4 valid), a grid of all n-bit patterns (n <= 12) with valid codewords lit (chosen by a CRC generator of degree r: 11, 111, 1011, 10011, 100101), and buttons that send a random codeword and flip 1 or 2 bits to show where it lands.

**Remember:** Only 2^k of the 2^n possible n-bit patterns are valid codewords. If the receiver gets one of the other 2^n − 2^k patterns, an error happened.

#### The receiver can only spot invalid codewords

*Label: Detection in block coding · Chapter 3, slide 41 of 234 · teaching slide · id `ch3:the-receiver-can-only-spot-invalid-codewords`*

On the sender side a **generator** turns each k-bit dataword into an n-bit codeword. The codeword crosses an unreliable link. On the receiver side a **checker** looks at it: if it is valid, the dataword is **extracted**; if not, the codeword is **discarded**.

So detection works only when two things are true. (1) The receiver **knows the list of valid codewords**. (2) The error turned the codeword into an **invalid** one. If an error turns one valid codeword into **another valid codeword**, the receiver has no way to know. That error goes **undetected**.

**On the board:**

*Figure (drawn diagram). Labels: Sender; Dataword (k); Generator; Codeword (n); unreliable link; Receiver; Checker; invalid: discard.*

**Remember:** If an error turns a valid codeword into an invalid one, the receiver detects it. If it turns it into another valid codeword, the error goes undetected.

#### A tiny code: C(3, 2)

*Label: Example · Chapter 3, slide 42 of 234 · teaching slide · id `ch3:a-tiny-code-c-3-2`*

Here is the slide's code with k = 2 and n = 3. Each dataword gets one extra bit. There are 2^2 = 4 valid codewords, and the other 2^3 − 4 = 4 patterns are invalid.

**Worked example.**

The sender encodes 01 as **011**. If 011 arrives, it is valid and the receiver extracts 01. If **111** arrives (one error), it is invalid and discarded. If **000** arrives (two errors), it is valid, and the receiver wrongly extracts 00. **A code detects only the errors it was designed for.**

**On the board:**

| Dataword | Codeword |
|---|---|
| 00 | 000 |
| 01 | 011 |
| 10 | 101 |
| 11 | 110 |

**Interactive model (described, since it runs only in the app):** C(3,2) code (00->000, 01->011, 10->101, 11->110). The student picks a dataword and flips codeword bits; one flip always gives an invalid word (discarded), two flips can give another valid codeword (undetected, wrong dataword).

**Remember:** The C(3, 2) code catches every single-bit error. Two errors can turn one valid codeword into another (011 into 000), and then they go unnoticed.

#### Quick check: block code

*Chapter 3, slide 43 of 234 · quick check · id `ch3:check-block-code-d9f3`*

**Question:** Using the C(3, 2) code (00→000, 01→011, 10→101, 11→110), the receiver gets **101**. What does it do?

- **A.** Discards it, because a bit may have flipped
- **B.** Extracts 10  (correct)
- **C.** Extracts 01
- **D.** Asks the sender to retransmit

**Answer:** B. Extracts 10

**Why:** 101 is a valid codeword, so the checker extracts **10**. It has no way to know whether 10 was really sent; that is exactly how undetected errors happen.

**Why not the others:**
- A: The receiver only discards invalid codewords. 101 is in the table.
- C: 01 encodes as 011, not 101.
- D: Detection only discards. Nothing on this slide asks for retransmission, and here nothing even looks wrong.

**Hint:** Is 101 in the table?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 11*

#### Count the bits that differ

*Label: Hamming distance · Chapter 3, slide 44 of 234 · teaching slide · id `ch3:count-the-bits-that-differ`*

To reason about which errors a code can catch, you need a way to say how far apart two words are. The **Hamming distance** d(x, y) between two words **of equal size** is the number of positions where their bits differ. It is also the number of bit flips needed to turn one into the other.

The quick way to find it: **XOR the words, then count the 1s**. XOR gives 1 exactly where the bits differ.

**Worked example.**

d(000, 011) = 2, since 000 ⊕ 011 = 011 has two 1s. d(10101, 11110) = 3, since 10101 ⊕ 11110 = 01011 has three 1s.

**Interactive model (described, since it runs only in the app):** Tap-to-flip Hamming distance model: two bit rows x and y, the XOR row marks differing positions and d = number of 1s. Slide presets d(000, 011) = 2 and d(10101, 11110) = 3 (XOR 01011); random pairs.

**Remember:** The Hamming distance d(x, y) is the number of 1s in x ⊕ y, which is the number of positions where x and y differ.

#### d_min decides what a code can detect

*Label: Minimum distance · Chapter 3, slide 45 of 234 · teaching slide · id `ch3:d-min-decides-what-a-code-can-detect`*

The **minimum Hamming distance** d_min is the smallest distance between **any two valid codewords**. It is the weakest spot of the code, the easiest place for an error to sneak through.

Picture each valid codeword with a circle of radius s around it: all the words you can reach with up to s flips. If the nearest other codeword y is farther than s away, then s errors can never land on a valid word, so they are always detected. That gives the rule: to guarantee detecting up to s errors, **d_min = s + 1**.

**Worked example.**

The C(3, 2) code has d_min = 2, so it detects 1 error (and you saw 2 errors slip through). A code with d_min = 4 detects up to 3.

**Interactive model (described, since it runs only in the app):** Model on the slide 13 circle: x and y are the closest codewords, dmin apart (chips 1 to 6, default 4); a slider sets s errors and the circle of radius s around x grows; for s 1, dmin 4 -> 3).

**Remember:** To detect up to s errors, a code needs d_min = s + 1.

#### XOR two codewords, get a codeword

*Label: Linear block codes · Chapter 3, slide 46 of 234 · teaching slide · id `ch3:xor-two-codewords-get-a-codeword`*

A **linear block code** is one where the XOR of **any two valid codewords** is another valid codeword. Almost every block code in use today is linear, because it makes them easy to build and analyse.

Linearity gives a shortcut for d_min. Instead of comparing every pair, look at the codewords alone: **d_min = the number of 1s in the non-zero codeword with the fewest 1s**. (The distance between two codewords is the weight of their XOR, which is itself a codeword.)

**Worked example.**

C(3, 2) is linear: 011 ⊕ 101 = 110, which is in the table. Its non-zero codewords 011, 101, 110 each have two 1s, so d_min = 2. Load codes below and check them. The P3-5 preset is a code that fails the test.

**Interactive model (described, since it runs only in the app):** Code inspector: the student types codewords; it shows the pairwise distance table (up to 5 words), dmin, detect s = dmin-1, correct t = floor((dmin-1)/2), whether the code is linear (with a counterexample XOR if not), min weight, and cyclic. Presets: slide C(3,2) (dmin 2, linear, cyclic), P3-5 code (not linear: 01011 xor 10111 = 11100), parity C(5,4), Table 3.3 C(7,4) (dmin 3, linear, cyclic).

**Remember:** In a linear code, the XOR of any two codewords is another codeword. For such a code, d_min is the number of 1s in the non-zero codeword with the fewest 1s.

#### Quick check: d_min

*Chapter 3, slide 47 of 234 · quick check · id `ch3:check-d-min-e5a4`*

**Question:** A linear code has the codewords 0000, 0111, 1011, 1100. What is d_min?

- **A.** 1
- **B.** 2  (correct)
- **C.** 3
- **D.** 4

**Answer:** B. 2

**Why:** For a linear code, d_min is the fewest 1s in a non-zero codeword: 0111 and 1011 have three, but **1100 has two**. Check: d(0111, 1011) = 2.

**Why not the others:**
- A: No two codewords differ in only one bit.
- C: 3 is the most common weight here, but d_min is the **smallest**.
- D: 4 is the word length. d(0000, 1100) is only 2.

**Hint:** Count the 1s in each non-zero codeword and take the smallest.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 14*

#### One extra bit makes the count of 1s even

*Label: Parity-check code · Chapter 3, slide 48 of 234 · teaching slide · id `ch3:one-extra-bit-makes-the-count-of-1s-even`*

The simplest detecting code: add **one** bit, so n = k + 1. The extra bit is the **parity bit**, and it is chosen so the whole codeword has an **even number of 1s** (even parity). Here is the full C(5, 4) code from the slide. The last bit of each codeword is the parity bit.

**Interactive model (described, since it runs only in the app):** Model on the slide 17 C(5,4) table: tap data bits a3 a2 a1 a0, r0 = sum mod 2 is computed and the matching table row lights up (default 1011 -> 10111; e.g. 1101 -> 11011).

**Remember:** Even parity: the parity bit makes the total number of 1s even.

#### Add everything mod 2

*Label: Parity encoder and decoder · Chapter 3, slide 49 of 234 · teaching slide · id `ch3:add-everything-mod-2`*

"Make the count of 1s even" is the same as adding the bits **modulo 2** (where 1 + 1 = 0, so it is just XOR). With dataword bits a_3 a_2 a_1 a_0:

Sender: **r_0 = a_3 + a_2 + a_1 + a_0 (mod 2)**. If the data has an odd number of 1s, r_0 = 1 and evens it out.

Receiver: it gets b_3 b_2 b_1 b_0 q_0 and computes the **syndrome** **s_0 = b_3 + b_2 + b_1 + b_0 + q_0 (mod 2)**. If the syndrome is 0, the count is even and the receiver accepts. If it is 1, the receiver discards the codeword.

**Worked example.**

Dataword 1011: r_0 = 1 + 0 + 1 + 1 = 3 → mod 2 = **1**, so the codeword is 10111. The receiver adds all five: 1 + 0 + 1 + 1 + 1 = 4 → mod 2 = **0**, accept.

**Remember:** The sender sets the parity bit to the sum of the data bits mod 2. The receiver adds all the received bits mod 2 to get the syndrome: 0 means accept, 1 means discard.

#### What parity catches and what it misses

*Label: Five scenarios · Chapter 3, slide 50 of 234 · teaching slide · id `ch3:what-parity-catches-and-what-it-misses`*

Send 1011 as 10111 and damage it in different ways. The table is the slide's five cases: tap a row to replay it, or tap the received bits to make your own. Watch the syndrome each time.

**Worked example.**

With no error, the syndrome is 0 and the receiver accepts. If one data bit or only r_0 flips, the syndrome is 1 and the receiver discards the codeword (even though, when only r_0 flipped, the data was fine). If r_0 and a_3 both flip, the syndrome is 0 and the wrong dataword 0011 is accepted. If three bits flip, the syndrome is 1 and the receiver discards.

**Interactive model (described, since it runs only in the app):** Codeword 10111 (a3 a2 a1 a0 r0), tap received bits to flip; shows syndrome = sum mod 2 and the result, with the slide 19 table (tap a row to load it): no error 10111 s0 accept 1011; 10011 s1 discard; 10110 s1 discard (data fine); 00110 s0 wrong dataword 0011 accepted; 01011 s1 discard.

**Remember:** Parity detects any odd number of errors and never an even number.

#### Quick check: parity

*Chapter 3, slide 51 of 234 · quick check · id `ch3:check-parity-3fbe`*

**Question:** A C(5, 4) even-parity codeword suffers **two** bit errors, both in the data part. What happens at the receiver?

- **A.** Syndrome 1, discarded
- **B.** Syndrome 0, the correct dataword is accepted
- **C.** Syndrome 0, a wrong dataword is accepted  (correct)
- **D.** Syndrome 1, the parity bit is corrected

**Answer:** C. Syndrome 0, a wrong dataword is accepted

**Why:** Two flips keep the count of 1s even, so the syndrome is 0 and the codeword is accepted. Since data bits changed, the extracted dataword is **wrong**.

**Why not the others:**
- A: Two flips leave the count even. Only an odd number of flips makes the syndrome 1.
- B: The data bits changed, so the dataword can't be the correct one.
- D: Simple parity never corrects anything; it can only say yes or no.

**Hint:** Does flipping two bits change whether the count of 1s is even?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 19*

#### Parity on every row and every column

*Label: Two-dimensional parity · Chapter 3, slide 52 of 234 · teaching slide · id `ch3:parity-on-every-row-and-every-column`*

One parity bit is weak because two errors cancel. A stronger idea: lay the data out as a table, one data unit per row. Add a parity bit to the end of **every row**, then add a whole row of parity bits under **every column** (including the parity column). The receiver re-checks all rows and all columns. **Any failed row or column means an error.**

Step through how the sender builds it from the slide's four 7-bit units.

**Step through** (3 steps):
1. The data: four 7-bit units, 1100111, 1011101, 0111001, 0101001, one per row.
2. Add even parity to each **row**: the rows have 5, 5, 4 and 3 ones, so the row parities are 1, 1, 0, 1.
3. Add a parity bit to each **column**, parity column included. The column-parity row is 01010101. The sender transmits all five rows: 11001111 10111011 01110010 01010011 01010101.

**Interactive model (described, since it runs only in the app):** Step-through building 2D parity on the slide data 1100111, 1011101, 0111001, 0101001: row parities 1,1,0,1, then column parity row 01010101.

**Remember:** The sender adds a parity bit to every row, then a row of parity bits under every column. The receiver re-checks every row and every column.

#### What 2D parity catches and what it misses

*Label: 2D parity · Chapter 3, slide 53 of 234 · teaching slide · id `ch3:what-2d-parity-catches-and-what-it-misses`*

A single error breaks exactly one row and one column, so the receiver can even **locate** it: it sits where the failing row and column cross. Two or three errors always break at least one row or column, so they are always **detected**.

The blind spot: four errors at the **corners of a rectangle**. The grid below is the slide's block. Flip bits and watch which rows and columns fail.

**Interactive model (described, since it runs only in the app):** 5x8 2D-parity grid on the slide block (rows 11001111, 10111011, 01110010, 01010011, parity row 01010101); the student flips bits and sees failing rows and columns. 1 error: one row + one column fail, located. Presets: 1 error (row 2 col 3), 2 in a row, 3 errors, 4 at corners (undetected).

**Remember:** 2D parity always detects 1, 2 or 3 errors, and it locates a single error where the failing row and column cross. Four errors at the corners of a rectangle are missed.

#### Quick check: 2D parity

*Chapter 3, slide 54 of 234 · quick check · id `ch3:check-2d-parity-a477`*

**Question:** Which error pattern can two-dimensional parity **miss**?

- **A.** A single error in the parity column
- **B.** Two errors in the same row
- **C.** Three errors anywhere
- **D.** Four errors at the corners of a rectangle  (correct)

**Answer:** D. Four errors at the corners of a rectangle

**Why:** Four errors at rectangle corners put two flips in each affected row and two in each affected column, so every parity still checks out.

**Why not the others:**
- A: A single error always fails one row and one column, even in the parity bits.
- B: The row passes, but the two columns each fail.
- C: The slides say that 1, 2 or 3 errors are always detected.

**Hint:** Which pattern puts an even number of flips in every row and column?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 21*

#### Rotate a codeword, still a codeword

*Label: Cyclic codes · Chapter 3, slide 55 of 234 · teaching slide · id `ch3:rotate-a-codeword-still-a-codeword`*

A **cyclic code** is a linear code with one extra property: **if you rotate any codeword, you get another codeword**. Bits pushed off one end come back on the other.

The cyclic code you will actually meet is the **CRC** (cyclic redundancy check). It is used in LANs and WANs: the Ethernet frame in Chapter 4 ends with one. Below is the textbook's C(7, 4) CRC code (Table 3.3). Rotate a codeword and see that it never leaves the table.

**Worked example.**

1011000 rotated left gives 0110001. Both are in the table (datawords 1011 and 0110).

**Interactive model (described, since it runs only in the app):** Table 3.3 C(7,4) codewords: rotate a codeword left or right and see it stays in the table; XOR two codewords and see the result is a codeword (e.g. 0010110 xor 1111111 = 1101001).

**Remember:** In a cyclic code, rotating any codeword gives another codeword. CRC is the cyclic code used in LANs and WANs.

#### Make the codeword divide exactly

*Label: How CRC works · Chapter 3, slide 56 of 234 · teaching slide · id `ch3:make-the-codeword-divide-exactly`*

The idea behind CRC is division. Sender and receiver agree on a **divisor** (also called the generator). The sender builds a codeword that the divisor goes into **exactly**, with no remainder. The receiver divides what arrives by the same divisor. If the remainder is zero, nothing changed. Any other remainder means some bits were damaged.

How do you make a number divisible without touching the data? CRC uses **mod-2 arithmetic**, where there are no carries and no borrows: each column is on its own, and both adding and subtracting are just **XOR** (0⊕0 = 0, 0⊕1 = 1, 1⊕0 = 1, 1⊕1 = 0). So the sender appends **r zeros** to the dataword (r = divisor bits − 1), divides, and then puts the **remainder** in place of those zeros. Adding the remainder is the same as subtracting it, so the result divides exactly, and the dataword in front is untouched.

**Worked example.**

The receiver does the same division on the whole codeword, with nothing appended. The remainder it gets is called the **syndrome**. If it is all 0s, the receiver accepts the dataword. If not, it discards it.

**Interactive model (described, since it runs only in the app):** Model for mod-2 arithmetic: two tappable 4-bit rows (default 1001 and 1011, the first step of the slide division); left shows ordinary addition with carries (1001 + 1011 = 10100, 9 + 11 = 20), right shows mod-2 XOR with no carries (0010), the same for subtraction.

**Remember:** The sender appends r zeros, divides mod 2 (XOR), and puts the remainder in place of the zeros. The receiver divides the whole codeword again, and a syndrome of all 0s means accept.

#### 1001 divided by 1011, step by step

*Label: Division in the encoder · Chapter 3, slide 57 of 234 · teaching slide · id `ch3:1001-divided-by-1011-step-by-step`*

The slide's example: dataword **1001**, divisor **1011**. The divisor has 4 bits, so the remainder always fits in 3 bits: r = 4 − 1 = 3 = n − k, and this is a C(7, 4) code. Append three zeros, giving the dividend 1001000.

Each step looks at a window as wide as the divisor. If its **leftmost bit is 1**, the divisor "goes in": write 1 in the quotient and XOR with the divisor. If it is **0**, write 0 and XOR with 0000. Then drop the leading 0 and bring down the next bit. The slide's note sums it up: multiply = AND, subtract = XOR.

**Step through** (5 steps):
1. Dividend 1001000, divisor 1011. The first window is the first 4 bits, **1001**.
2. The window is **1001**. Its leftmost bit is **1**, so the divisor goes in: quotient bit 1, and you XOR with **1011**. 1001 ⊕ 1011 = 0010. The leading bit is always 0 now, so drop it and bring down the next bit, **0**. New window: **0100**.
3. The window is **0100**. Its leftmost bit is **0**, so the divisor does not go in: quotient bit 0, and you XOR with **0000**, which changes nothing. 0100 ⊕ 0000 = 0100. The leading bit is always 0 now, so drop it and bring down the next bit, **0**. New window: **1000**.
4. The window is **1000**. Its leftmost bit is **1**, so the divisor goes in: quotient bit 1, and you XOR with **1011**. 1000 ⊕ 1011 = 0011. The leading bit is always 0 now, so drop it and bring down the next bit, **0**. New window: **0110**.
5. The window is **0110**. Its leftmost bit is **0**, so the divisor does not go in: quotient bit 0, and you XOR with **0000**, which changes nothing. 0110 ⊕ 0000 = 0110. The leading bit is always 0 now, so drop it. Nothing is left to bring down, so **110** is the **remainder**. The quotient 1010 is **discarded**; only the remainder matters. Codeword: 1001 | **110** = **1001110**.

**Interactive model (described, since it runs only in the app):** Step-through of the slide CRC encoder: dataword 1001, divisor 1011, dividend 1001000; remainder 110, codeword 1001110.

**Remember:** If the leftmost bit of the window is 1, XOR the window with the divisor. If it is 0, XOR it with all zeros. The quotient is thrown away, and only the remainder is kept.

#### The CRC division machine

*Label: Your turn · Chapter 3, slide 58 of 234 · teaching slide · id `ch3:the-crc-division-machine`*

This is the skill of the module, so do it three ways. **1 · Watch it**: step through any division and read why each row appears. **2 · You do it**: at every step you decide whether the divisor goes in, then type the XOR yourself, and finally build the codeword. **3 · Receiver**: send your codeword, corrupt a bit or two, and divide again to see the syndrome turn non-zero.

Start with the slide's 1001 ÷ 1011, then load B4 or a random one. In the receiver, also try "Find an error CRC misses" to see the rare case that slips through.

**Interactive model (described, since it runs only in the app):** Centerpiece CRC division machine. Presets: 1001/1011 (remainder 110, codeword 1001110), B4 101001111/10111 (remainder 0101, codeword 1010011110101), 110101/101; random or custom. Mode 1 watches the long division step by step; mode 2 the student chooses divisor or zeros by the leftmost bit and types each XOR result, then the codeword; mode 3 is the receiver: flip codeword bits, divide, nonzero syndrome = discard; "find an error CRC misses" adds a shifted copy of the divisor so the syndrome is 0.

#### Zero syndrome or not

*Label: Division in the decoder · Chapter 3, slide 59 of 234 · teaching slide · id `ch3:zero-syndrome-or-not`*

The receiver divides the received codeword by the same divisor, **without appending anything**. Here are the slide's two cases side by side: the codeword 1001110 arriving intact, and the same codeword with one bit corrupted (1000110).

**Step through** (2 steps):
1. 1001110 ÷ 1011: the remainder, now called the **syndrome**, is **000**. Zero means accept, and the receiver keeps the dataword **1001**.
2. One bit flipped (in red). The division now ends with syndrome **011**. **Non-zero, so the dataword is discarded.**

**Interactive model (described, since it runs only in the app):** Step-through of the slide CRC decoder: 1001110 / 1011 -> syndrome 000, accept 1001; 1000110 -> syndrome 011, discard.

**Remember:** The receiver divides the codeword as it arrived, with no zeros appended. A syndrome of 000 means accept, and any other syndrome means discard.

#### Quick check: mod-2 division

*Chapter 3, slide 60 of 234 · quick check · id `ch3:check-mod-2-division-6b9f`*

**Question:** In CRC division, the current window is 0110 and the divisor is 1011. What do you XOR the window with?

- **A.** 1011, because the window is not zero
- **B.** 0000, because its leftmost bit is 0  (correct)
- **C.** 1011, then shift the quotient left
- **D.** Nothing: stop, 0110 is the remainder

**Answer:** B. 0000, because its leftmost bit is 0

**Why:** The decision only looks at the **leftmost bit**. It is 0, so the divisor does not go in: quotient bit 0, XOR with **0000**.

**Why not the others:**
- A: It's not about the whole window being zero. Only the leftmost bit decides.
- C: The quotient bit here is 0, and you still use 0000.
- D: You stop only when there is no bit left to bring down. The remainder is one bit shorter than the divisor.

**Hint:** Which single bit decides?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 26*

#### Quick check: syndrome

*Chapter 3, slide 61 of 234 · quick check · id `ch3:check-syndrome-c7c7`*

**Question:** Divisor 1011. The codeword 1001110 is sent, and the **last** bit flips, so 1001111 arrives. What is the syndrome?

- **A.** 000
- **B.** 001  (correct)
- **C.** 110
- **D.** 111

**Answer:** B. 001

**Why:** The valid part divides exactly, so what remains is the error itself: 0000001 ÷ 1011 leaves **001**. Non-zero, so it is discarded.

**Why not the others:**
- A: 000 would mean the change went unnoticed, but one flipped bit always shows with this divisor.
- C: 110 is the sender's remainder for 1001, not the receiver's syndrome.
- D: Only the last bit changed, and the valid codeword divides exactly, so only that one bit is left over in the remainder.

**Hint:** Mod-2 division is linear: the syndrome only depends on which bits flipped.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 27*

#### Bits as a polynomial

*Label: Polynomials · Chapter 3, slide 62 of 234 · teaching slide · id `ch3:bits-as-a-polynomial`*

CRC is usually described with **polynomials**, and it is just another way of writing the same bits. Each bit is the coefficient of a power of x, with the rightmost bit as x^0. A 7-bit pattern a_6 … a_0 becomes a_6x^6 + … + a_0x^0, and you simply drop the terms with coefficient 0.

So **1000011 = x^6 + x + 1**. Encoding is then polynomial division by the generator g(x). The slide's example is the same division you just did: dataword x^3 + 1 (1001) divided by x^3 + x + 1 (1011) leaves the remainder x^2 + x (110), so the codeword is x^6 + x^3 + x^2 + x (1001110).

**Interactive model (described, since it runs only in the app):** Model on the slide 30 figure: tappable bits a_i with the full form 1x^6 + 0x^5 + ... and the short form (default 1000011 = x^6 + x + 1); presets dataword 1001 = x^3 + 1, divisor 1011 = x^3 + x + 1, remainder 110 = x^2 + x, codeword 1001110; also converts typed bits or a typed polynomial.

**Remember:** Each bit is the coefficient of one power of x, so 1000011 = x^6 + x + 1. The degree is the number of bits minus 1.

#### The generators in real use

*Label: Standard polynomials · Chapter 3, slide 63 of 234 · teaching slide · id `ch3:the-generators-in-real-use`*

The name tells you the **degree** of the polynomial: CRC-32 has degree 32. The generator has one more bit than its degree (x^32 down to x^0 is 33 bits), and the remainder it adds has as many bits as the degree.

Not every bit pattern makes a usable generator. A generator must **have at least 2 bits**, and **both its leftmost and rightmost bits must be 1**.

**On the board:**

| Name | Bits | Used in |
|---|---|---|
| CRC-8 | 9 | ATM header |
| CRC-10 | 11 | ATM AAL |
| CRC-16 | 17 | HDLC |
| CRC-32 | 33 | LANs |

**Interactive model (described, since it runs only in the app):** Generator model for slide 31 / Table 3.4: CRC-8 100000111 (r=8, 9 bits), CRC-10 11000110101 (r=10, 11 bits), CRC-16 10001000000100001 (r=16, 17 bits), CRC-32 100000100110000010001110110110111 (r=32, 33 bits, 32-bit remainder); own generators are checked against the rules: at least 2 bits, leftmost 1, rightmost 1 (1101 ok, 1010 fails, 1 fails, 0111 fails).

**Remember:** The number in the name is the degree (CRC-32 has degree 32), and the generator has one more bit (33). A usable generator has at least 2 bits and starts and ends with 1.

#### Which errors a generator always catches

*Label: CRC performance · Chapter 3, slide 64 of 234 · teaching slide · id `ch3:which-errors-a-generator-always-catches`*

Let r be the generator's degree. The slides give four rules.

**Single-bit errors:** every qualified generator (at least 2 bits, rightmost bit 1) catches them. **Odd numbers of errors:** caught if the generator is divisible by 11, that is by x + 1. A quick test: a polynomial is divisible by x + 1 exactly when it has an **even number of terms** (an even number of 1s).

**Burst errors** of length L: if **L ≤ r, all are detected**. If L = r + 1, a burst is detected with probability 1 − (½)^r−1. If L > r + 1, with probability 1 − (½)^r. On top of that, CRC is fast and simple in hardware, using shift registers.

**Interactive model (described, since it runs only in the app):** CRC generator analyser: for a generator and burst length L it says whether single errors are guaranteed (more than one term and x^0 term), odd errors (even number of terms = divisible by x+1), and the burst detection: L r+1 prob 1-(1/2)^r.

**Remember:** A burst of length L ≤ r is always detected. A burst of L = r + 1 is detected with probability 1 − (½)^r−1, and a burst of L > r + 1 with probability 1 − (½)^r.

#### Evaluating CRC-32

*Label: Example · Chapter 3, slide 65 of 234 · teaching slide · id `ch3:evaluating-crc-32`*

Apply the rules to CRC-32, where r = 32. Answer each question in your head before you step.

**Step through** (4 steps):
1. Shows: **Does it detect every single-bit error?** Yes. It has more than one term, and the coefficient of x^0 is 1. To catch every single-bit error, a generator only needs more than one term and a 1 as its rightmost bit.
2. Shows: **Does it detect a burst of 16 bits?** Yes. r = 32, so every burst of 32 bits or fewer is detected. 16 ≤ 32, and every burst of length L ≤ r is always detected.
3. Shows: **A burst of 33 bits?** L = r + 1, so it is missed with probability (½)^31 ≈ 465 × 10^−12. The miss probability is 1 minus the detect probability: (½)^r−1.
4. Shows: **A burst of 55 bits?** L > r + 1, so it is missed with probability (½)^32 ≈ 233 × 10^−12. Practically never. This is why every Ethernet frame carries a CRC-32.

**Interactive model (described, since it runs only in the app):** Step-through Q and A evaluating CRC-32 (r = 32): single errors yes, burst 16 yes, burst 33 missed with (1/2)^31 ~ 465e-12, burst 55 missed with (1/2)^32 ~ 233e-12.

**Remember:** CRC-32 catches every burst up to 32 bits and misses longer ones with odds around 10^−10.

#### Quick check: burst probability

*Chapter 3, slide 66 of 234 · quick check · id `ch3:check-burst-probability-df44`*

**Question:** The generator is 1100101. With what probability is a burst of length **7** detected?

- **A.** 1
- **B.** 1 − (½)^5  (correct)
- **C.** 1 − (½)^6
- **D.** 1 − (½)^7

**Answer:** B. 1 − (½)^5

**Why:** 7 bits means degree r = 6, and L = 7 = r + 1, so the probability is 1 − (½)^r−1 = 1 − (½)^5 ≈ 0.969.

**Why not the others:**
- A: All bursts are detected only up to L = r = 6.
- C: That is the probability for bursts longer than r + 1 (L > r + 1). Here L = 7 = r + 1.
- D: r is the degree (6), not the number of bits (7).

**Hint:** First find r: it is one less than the number of bits.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 32*

#### Add it all up, send the complement

*Label: Checksum · Chapter 3, slide 67 of 234 · teaching slide · id `ch3:add-it-all-up-send-the-complement`*

A checksum works like checking a shopping bill. The sender adds up all the numbers and sends the total along. The receiver adds them again; if its total doesn't match, something changed.

The traditional checksum adds one twist so the receiver's test is simple: the sender sends the **complement** of the sum (every bit flipped). Then the receiver adds **everything, checksum included**, and the result should be all 1s, whose complement is **0, meaning accept**. Because the words have a fixed size, any carry bits that spill past the left end are **wrapped around** and added back to the right end.

**Step through** (4 steps):
1. Shows: ```
Data:   7  11  12  0  6
Sum = 7 + 11 + 12 + 0 + 6 = 36 = 100100
``` The sender has five 4-bit numbers. Their sum, 36, needs 6 bits, but a word only has 4.
2. Shows: ```
Sum = 36 = 100100
Wrap: 10 + 0100 = 0110 (6)
``` Take the bits that spilled over (**10**) and add them back to the low 4 bits (**0100**). The wrapped sum is 0110, which is 6.
3. Shows: ```
Wrapped sum = 0110
Checksum = complement = 1001 (9)
Sent:  7  11  12  0  6  9
``` Flip every bit: 0110 → **1001**, which is 9. That is the checksum, sent after the data.
4. Shows: ```
Receiver: 7 + 11 + 12 + 0 + 6 + 9 = 45 = 101101
Wrap: 10 + 1101 = 1111 (15)
Complement = 0000 → accept
``` The receiver adds all six numbers: 45. Wrapping gives 1111, all ones, and its complement is **0**. Accept.

**Interactive model (described, since it runs only in the app):** Step-through of the 4-bit checksum: 7, 11, 12, 0, 6 sum 36 = 100100, wrap 10 + 0100 = 0110 (6), checksum 1001 (9); receiver sum 45 = 101101, wrap 10 + 1101 = 1111, complement 0 -> accept.

**Remember:** The sender adds the words, wraps the carries back in, and sends the complement of the sum as the checksum. The receiver adds every word plus the checksum, wraps, and complements: 0 means accept.

#### The 16-bit algorithm

*Label: Traditional checksum · Chapter 3, slide 68 of 234 · teaching slide · id `ch3:the-16-bit-algorithm`*

The Internet's traditional checksum does the same with **16-bit words**, in **one's complement** arithmetic. The slide's flowchart keeps the running Sum in 32 bits so the carries pile up in the left half, then folds them back in:

**Sum = 0.** While there are more words: Sum = Sum + next word.

While **Left(Sum)** is non-zero: Sum = Left(Sum) + Right(Sum). Left(Sum) is Sum shifted 16 bits right; Right(Sum) is Sum AND 0000FFFF.

**Checksum = complement(Sum)**, truncated to 16 bits.

The receiver runs the same loop over all words **and** the checksum; **a complement of 0 means accept**.

Below is the slide's flowchart, run on the slide's four items. Step through it and watch the 32-bit Sum fill up, then fold.

**Interactive model (described, since it runs only in the app):** The slide 37 flowchart run step by step on the slide 38 items 0x3456, 0xABCC, 0x02BC, 0xEEEE with a 32-bit Sum register: sums 0x00003456, 0x0000E022, 0x0000E2DE, 0x0001D1CC; Left = 0x0001 nonzero, fold to 0x0000D1CD; complement 0xFFFF2E32, truncated checksum 0x2E32. Receiver mode adds 0x2E32: 0x0001FFFE folds to 0xFFFF, checksum 0x0000, accept.

**Remember:** The Internet checksum adds 16-bit words, folds the carries back in with Sum = Left(Sum) + Right(Sum), and sends the complement of the sum as the checksum.

#### 16-bit checksum at sender and receiver

*Label: Example · Chapter 3, slide 69 of 234 · teaching slide · id `ch3:16-bit-checksum-at-sender-and-receiver`*

The slide's four items: 0x3456, 0xABCC, 0x02BC, 0xEEEE. The wrapped sum is 0xD1CD and the checksum is its complement, **0x2E32**. To complement in hex, replace each digit d with F − d.

Now play the receiver. Run the three slide scenarios: (a) nothing changes; (b) item 2 becomes 0xABCE; (c) item 2 becomes 0xABCE **and** item 3 becomes 0x02BA. Then edit the values yourself.

**Worked example.**

(a) The complement is 0x0000, so the receiver accepts. (b) The complement is 0xFFFD, so the error is detected. (c) Item 2 went up by 2 and item 3 went down by 2, so the sum is unchanged: complement 0x0000, accepted, and the **error is missed**.

**Interactive model (described, since it runs only in the app):** Checksum sender and receiver. 16-bit slide data 0x3456, 0xABCC, 0x02BC, 0xEEEE -> wrapped sum 0xD1CD, checksum 0x2E32. Received values are editable; scenarios: (a) no error accept, (b) item 2 -> 0xABCE complement 0xFFFD reject, (c) also item 3 -> 0x02BA complement 0 accepted (missed), swap items (missed). 4-bit mode uses 7, 11, 12, 0, 6 -> 9.

**Remember:** If one item goes up and another goes down by the same amount (0xABCC + 2 and 0x02BC − 2), the sum stays the same, so the checksum misses the error.

#### Quick check: checksum

*Chapter 3, slide 70 of 234 · quick check · id `ch3:check-checksum-fe71`*

**Question:** 4-bit traditional checksum. The data is **5, 9, 14**. What checksum is sent?

- **A.** 2  (correct)
- **B.** 3
- **C.** 12
- **D.** 13

**Answer:** A. 2

**Why:** The sum is 5 + 9 + 14 = 28 = 11100. Wrapping the carry gives 1 + 1100 = 1101 (13). The checksum is its complement, **0010 = 2**.

**Why not the others:**
- B: That complements 28 mod 16 = 12. You dropped the carry instead of wrapping it.
- C: 12 is the sum with the carry thrown away.
- D: 13 is the wrapped sum. The checksum is its complement.

**Hint:** Add the three numbers, wrap the carry back into the low 4 bits, then complement.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 37*

#### Fix it without asking again

*Label: Forward error correction · Chapter 3, slide 71 of 234 · teaching slide · id `ch3:fix-it-without-asking-again`*

So far the receiver only threw bad data away. Something must then resend it, which costs a round trip. **Forward error correction (FEC)** lets the receiver **correct errors without asking for a retransmission**. The encoder still turns k-bit datawords into n-bit codewords, but the receiver's checker now **corrects** instead of just discarding.

When is that worth the extra redundancy? On links with **long delays but enough bandwidth**, where waiting for a resend is slow but extra bits are cheap. And in **real-time multimedia**, where a packet must be played the moment it arrives, so a late copy is useless.

**Remember:** With FEC the receiver corrects errors itself, so nothing is resent. It pays off on links with long delays and in real-time multimedia, where a resent copy would arrive too late.

#### d_min = 2t + 1

*Label: Correction needs more distance · Chapter 3, slide 72 of 234 · teaching slide · id `ch3:d-min-2t-1`*

Go back to the circles. To **correct**, the receiver maps a damaged word back to the **nearest** valid codeword. Give every codeword a territory of radius t: all words within t flips. If those territories never touch, any word with up to t errors sits inside exactly one territory, and the receiver knows where it came from.

Two territories of radius t need the codewords at least 2t + 1 apart, so to correct up to t errors you need **d_min = 2t + 1**. That is expensive: correcting 10 bits needs d_min = 21, usually far too much redundancy.

**Interactive model (described, since it runs only in the app):** Model on the slide 42 territories: x and y dmin apart (chips 2, 3, 4, 5, 7, 21; default 3), territories of radius t = floor((dmin-1)/2); a slider moves the received word e flips from x: e 5, 10 -> 21).

**Remember:** To correct up to t errors, a code needs d_min = 2t + 1. To only detect up to s errors, it needs d_min = s + 1.

#### Quick check: correction

*Chapter 3, slide 73 of 234 · quick check · id `ch3:check-correction-ba2c`*

**Question:** A code has **d_min = 5**. What is it guaranteed to do?

- **A.** Detect up to 5 errors
- **B.** Correct up to 2 errors  (correct)
- **C.** Correct up to 4 errors
- **D.** Correct up to 3 errors

**Answer:** B. Correct up to 2 errors

**Why:** For correction, 5 = 2t + 1 gives **t = 2**. (Used only for detection, the same code would catch up to 4 errors.)

**Why not the others:**
- A: Detecting s errors needs d_min = s + 1, so it detects up to 4, not 5.
- C: 4 is the detection limit. Correction needs d_min = 2t + 1, so 5 allows only t = 2.
- D: Correcting 3 would need d_min = 7.

**Hint:** Solve 2t + 1 = 5.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 42*

#### How many parity bits?

*Label: Hamming code · Chapter 3, slide 74 of 234 · teaching slide · id `ch3:how-many-parity-bits`*

The **Hamming code** is the classic FEC code. It has d_min = 3, so it can **correct any single-bit error and locate it**. It does this with several parity bits, each checking a different group of positions.

How many parity bits r for m data bits? The r parity checks give a syndrome of r bits, which can take 2^r values. One value must mean "no error", and each of the m + r positions needs its own value to say "this bit is wrong". So **2^r ≥ m + r + 1**.

**On the board:**

| Data bits m | Parity bits r | Total m + r |
|---|---|---|
| 1 | 2 | 3 |
| 2 | 3 | 5 |
| 3 | 3 | 6 |
| 4 | 3 | 7 |
| 5 | 4 | 9 |
| 6 | 4 | 10 |
| 7 | 4 | 11 |

**Interactive model (described, since it runs only in the app):** Hamming sizing model for slide 43: slider m (1 to 26) and stepper r; shows 2^r syndrome values as boxes labelled no error / bit 1..n / unused, and positions with no value when 2^r 2, m=2..4 -> 3, m=5..11 -> 4, m=12..26 -> 5 (m=7: r=4, 11 bits; m=10: r=4, 14 bits).

**Remember:** For m data bits, use the smallest r with 2^r ≥ m + r + 1. The Hamming code then corrects any single-bit error.

#### Parity bits at 1, 2, 4, 8

*Label: Positions and coverage · Chapter 3, slide 75 of 234 · teaching slide · id `ch3:parity-bits-at-1-2-4-8`*

Number the codeword positions from the **right**, starting at 1. The parity bits sit at the **powers of two**: 1, 2, 4, 8. Data bits fill the rest.

Each parity bit r_i checks every position whose binary number has a 1 in the i's place. r_1 checks 1, 3, 5, 7, 9, 11; r_2 checks 2, 3, 6, 7, 10, 11; r_4 checks 4, 5, 6, 7, 12, …; r_8 checks 8, 9, 10, 11, 12, …. The slide's formula says the same thing: for r_i, bit [1 + log_2(i)] of the position is 1. The payoff: **every position is checked by a different combination of parity bits**, so the pattern of failing checks spells out the position of the error.

**Interactive model (described, since it runs only in the app):** Coverage model on the slide 44 figure: four 11-cell strips (r1, r2, r4, r8) with covered positions shaded (r1: 1,3,5,7,9,11; r2: 2,3,6,7,10,11; r4: 4-7; r8: 8-11); tapping a position shows its binary and the parity bits that check it (default 11 = 1011 = 8+2+1: r8, r2, r1).

**Remember:** Position p is checked by the parity bits whose positions add up to p: 11 = 8 + 2 + 1, so r_8, r_2 and r_1 check position 11.

#### The sender: 1001101

*Label: Hamming code example · Chapter 3, slide 76 of 234 · teaching slide · id `ch3:the-sender-1001101`*

The slide encodes data **1001101**: m = 7, so r = 4 and the codeword has 11 bits. The data fills positions 11, 10, 9, 7, 6, 5, 3 from left to right. Then each parity bit is set, by **even parity**, over the positions it checks.

**Step through** (5 steps):
1. Place the data 1001101 into positions 11, 10, 9, 7, 6, 5, 3. Positions 8, 4, 2, 1 wait for parity bits.
2. **r_1** covers 3, 5, 7, 9, 11, holding 1, 0, 1, 0, 1: three 1s, so r_1 = **1** to make it even.
3. **r_2** covers 3, 6, 7, 10, 11, holding 1, 1, 1, 0, 1: four 1s, so r_2 = **0**.
4. **r_4** covers 5, 6, 7, holding 0, 1, 1: two 1s, so r_4 = **0**.
5. **r_8** covers 9, 10, 11, holding 0, 0, 1: one 1, so r_8 = **1**. The codeword is **10011100101**.

**Interactive model (described, since it runs only in the app):** Step-through of the slide Hamming sender: data 1001101 (m=7, r=4), r1=1, r2=0, r4=0, r8=1, codeword 10011100101.

**Remember:** Put the data bits in the positions that are not powers of 2. Then set each parity bit (positions 1, 2, 4, 8) so the positions it checks hold an even number of 1s.

#### The receiver: find and fix the bad bit

*Label: Hamming code example · Chapter 3, slide 77 of 234 · teaching slide · id `ch3:the-receiver-find-and-fix-the-bad-bit`*

The receiver gets **10010100101**, which is the codeword with one bit corrupted. It recomputes every parity check over the received bits. A check that fails gives 1, a check that passes gives 0. Reading them as P8 P4 P2 P1 gives the **syndrome**, and the syndrome, read as a binary number, is the **position of the bad bit**.

**Step through** (5 steps):
1. P1 checks positions 1, 3, 5, 7, 9, 11. They hold an odd number of 1s, so P1 **fails and gives 1**.
2. P2 checks positions 2, 3, 6, 7, 10, 11. They hold an odd number of 1s, so P2 **fails and gives 1**.
3. P4 checks positions 4, 5, 6, 7. They hold an odd number of 1s, so P4 **fails and gives 1**.
4. P8 checks positions 8, 9, 10, 11. They hold an even number of 1s, so P8 **passes and gives 0**.
5. Syndrome P8 P4 P2 P1 = 0111 = **7**. The only position checked by P1, P2 and P4 but not P8 is 7. Flip bit 7 and the codeword is back to 10011100101.

**Interactive model (described, since it runs only in the app):** Step-through of the slide Hamming receiver: 10010100101, P1 fails, P2 fails, P4 fails, P8 passes, syndrome 0111 = 7, flip bit 7 -> 10011100101.

**Remember:** Syndrome P8 P4 P2 P1, read in binary, is the position of the error.

#### Encode, corrupt, correct

*Label: Your turn · Chapter 3, slide 78 of 234 · teaching slide · id `ch3:encode-corrupt-correct`*

Type a dataword, encode it, then corrupt any single bit, data or parity. Watch which checks fail and how the syndrome points straight at your bit. Then corrupt **two** bits and see what goes wrong.

**Interactive model (described, since it runs only in the app):** Hamming encoder/decoder: the student types data (default 1001101), sees the codeword, flips bits, and gets each parity check, the syndrome, the position fixed, and a warning when two errors cause a wrong fix.

**Remember:** Hamming always finds and fixes one error. With two errors the syndrome points at the wrong position, so Hamming flips a good bit (or points at a position that does not exist).

#### Quick check: Hamming syndrome

*Chapter 3, slide 79 of 234 · quick check · id `ch3:check-hamming-syndrome-d769`*

**Question:** A Hamming receiver finds that **P4 and P2 fail** and **P1 passes**. Which position does it flip?

- **A.** 3
- **B.** 5
- **C.** 6  (correct)
- **D.** None, two checks failed so it is uncorrectable

**Answer:** C. 6

**Why:** Syndrome P4 P2 P1 = 110 = **6**. Position 6 is checked by r_4 and r_2 only.

**Why not the others:**
- A: That reads the syndrome backwards (011). P4 is the most significant bit.
- B: 5 = 101 would need P4 and P1 to fail.
- D: Several checks failing is normal for one error. The combination names the position.

**Hint:** Write the syndrome as P4 P2 P1 and read it in binary.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 46*

#### How far does a 2-ms burst reach?

*Label: Practice · B1 · Chapter 3, slide 80 of 234 · teaching slide · id `ch3:how-far-does-a-2-ms-burst-reach`*

The practice part of this module starts here: the class exercises from the slides and a drill for every computation, in the order you met them. First B1. Use bits = rate × duration, with the time in seconds (2 ms = 0.002 s).

**Interactive model (described, since it runs only in the app):** Practice B1 fill-in for a 2-ms burst: 1500 bps -> 3 bits, 12 kbps -> 24, 100 kbps -> 200, 100 Mbps -> 200,000.

*Source: Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 5, class activity B1 (also book P3-3)*

#### How many bits does the noise hit?

*Label: Practice · burst drill · Chapter 3, slide 81 of 234 · teaching slide · id `ch3:how-many-bits-does-the-noise-hit`*

Fresh problems every time. Convert the rate to bits per second and the time to seconds, then multiply. Watch the prefixes: kbps is 10^3, Mbps is 10^6, ms is 10^−3, µs is 10^−6.

**Interactive model (described, since it runs only in the app):** Drill: random rate and burst duration, the student types bits corrupted = rate x duration (in seconds).

*Source: Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 5, in the format of class activity B1*

#### Codewords and distances

*Label: Practice · B2 · Chapter 3, slide 82 of 234 · teaching slide · id `ch3:codewords-and-distances`*

The class exercise from the slides. Do it by hand first: k, n and r come from the block-coding slide, the counts from 2^k and 2^n − 2^k, the distances from XOR, and the last one from d_min = s + 1.

**Interactive model (described, since it runs only in the app):** Practice B2 fill-in: 20-bit dataword, 25-bit codeword -> k=20, n=25, r=5; 8-bit dataword + 2 redundant bits -> 256 valid, 768 invalid; d(10000,00000)=1, d(10101,10000)=2, d(00000,11111)=5, d(00000,00000)=0, dmin to detect 2 errors = 3.

*Source: Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 15, class activity B2 (also book P3-6)*

#### Distances and d_min

*Label: Practice · Hamming distance drill · Chapter 3, slide 83 of 234 · teaching slide · id `ch3:distances-and-d-min`*

Two kinds of problems. For a pair, XOR and count. For a code, find every pairwise distance and take the smallest, then use s = d_min − 1 and t = ⌊(d_min − 1)/2⌋ (from d_min = 2t + 1).

**Interactive model (described, since it runs only in the app):** Drill: Hamming distance of a random pair, or dmin, detect s and correct t of a random 4-codeword code.

*Source: Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 12*

#### Find the parity bit

*Label: Practice · B3 · Chapter 3, slide 84 of 234 · teaching slide · id `ch3:find-the-parity-bit`*

Count the 1s. Even parity: if the count is odd, the parity bit is 1; if it is even, it is 0.

**Interactive model (described, since it runs only in the app):** B3 fill-in, even parity: 1001011 -> 0, 0001100 -> 0, 1000000 -> 1, 1110111 -> 0.

*Source: Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 22, class activity B3 (also book P3-9)*

#### Even and odd parity

*Label: Practice · parity drill · Chapter 3, slide 85 of 234 · teaching slide · id `ch3:even-and-odd-parity`*

Some problems use **odd parity**, where the parity bit makes the total number of 1s odd. It is the same idea with the target flipped. The "Accept or discard" problems play the receiver.

**Interactive model (described, since it runs only in the app):** Drill: find the even or odd parity bit for random data, or decide accept/discard for a received 8-bit codeword.

*Source: Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 17*

#### Generate a CRC codeword

*Label: Practice · B4 · Chapter 3, slide 86 of 234 · teaching slide · id `ch3:generate-a-crc-codeword`*

The class exercise (it is also book problem P3-10). The divisor has 5 bits, so think first about how many zeros to append and how long the remainder is. The CRC division machine has this as its B4 preset if you want to check each row.

**Interactive model (described, since it runs only in the app):** B4 fill-in (P3-10): append 4 zeros, remainder 0101, codeword 1010011110101.

*Source: Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 28, class activity B4 (also book P3-10)*

#### Sender and receiver

*Label: Practice · CRC drill · Chapter 3, slide 87 of 234 · teaching slide · id `ch3:sender-and-receiver`*

Fresh divisions every time. As the sender, find the remainder and codeword. As the receiver, find the syndrome and decide. "Show working" prints the full long division in the slide's layout, so you can compare row by row.

**Interactive model (described, since it runs only in the app):** Drill: sender (random dataword and divisor -> remainder and codeword) or receiver (codeword maybe corrupted -> syndrome and accept/discard).

*Source: Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 26*

#### Choosing a generator

*Label: Practice · B5 · Chapter 3, slide 88 of 234 · teaching slide · id `ch3:choosing-a-generator`*

Use the four rules from the CRC performance slide. For the probabilities, CRC-8 is 100000111, so r = 8.

**Interactive model (described, since it runs only in the app):** B5: single-bit generator 101; odd errors 10111 and 101101; CRC-8 burst 9 -> 1-(1/2)^7 ~ 0.992, burst 15 -> 1-(1/2)^8 ~ 0.996.

*Source: Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 34, class activity B5*

#### Swapped data items

*Label: Practice · B6 · Chapter 3, slide 89 of 234 · teaching slide · id `ch3:swapped-data-items`*

One more weakness of adding things up. Think before you answer, then go back to the 16-bit checksum example and press "Swap items 1 and 2" in its tool.

**Interactive model (described, since it runs only in the app):** Predict B6: swapped items are never detected by the checksum (answer: No, never).

**Remember:** A checksum can never detect reordered items. CRC can, because bit positions matter in division.

*Source: Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 39, class activity B6 (also book Q3-16)*

#### Wrapped sums and complements

*Label: Practice · checksum drill · Chapter 3, slide 90 of 234 · teaching slide · id `ch3:wrapped-sums-and-complements`*

4-bit problems work like the "Add it all up" slide (7, 11, 12, 0, 6), 16-bit ones like the 0x3456 example. The two classic slips are forgetting to wrap the carry and forgetting the final complement; the hints will tell you which one you made.

**Interactive model (described, since it runs only in the app):** Drill: 4-bit or 16-bit checksum at the sender, or receiver check (sum all, wrap, complement, accept if 0).

*Source: Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 37*

#### Sizing a Hamming code

*Label: Practice · B7 · Chapter 3, slide 91 of 234 · teaching slide · id `ch3:sizing-a-hamming-code`*

The class exercise, which is also book question Q3-11. Use n = 2^r − 1 and k = n − r, then the inequality 2^r ≥ m + r + 1.

**Interactive model (described, since it runs only in the app):** B7 fill-in: r=3 gives n=7, k=4; m=10 needs r=4 and a 14-bit codeword.

*Source: Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 47, class activity B7 (also book Q3-11)*

#### Parity bits and bad bits

*Label: Practice · Hamming code drill · Chapter 3, slide 92 of 234 · teaching slide · id `ch3:parity-bits-and-bad-bits`*

Two problem types: size a code for m data bits, or play the receiver on a 7-bit Hamming codeword (positions 7 to 1, parity at 1, 2 and 4) and name the position in error.

**Interactive model (described, since it runs only in the app):** Drill: parity bits r and codeword length for random m, or find the error position in a received 7-bit Hamming codeword (0 if none).

*Source: Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 44*

#### Five tools, one job

*Label: Wrap-up · Chapter 3, slide 93 of 234 · teaching slide · id `ch3:five-tools-one-job`*

Every method in this module adds redundancy and checks it. They differ in what they catch and what they cost. Use this table to keep them apart.

**On the board:**

| Method | Adds | Catches | Misses |
|---|---|---|---|
| **Parity** | 1 bit | any odd number of errors | any even number |
| **2D parity** | a row and a column of parity | 1, 2 or 3 errors; locates a single error | 4 at rectangle corners |
| **CRC** | r-bit remainder | single-bit errors, bursts up to r bits, odd numbers of errors (if the generator is divisible by x + 1) | error patterns that are multiples of the generator (rare) |
| **Checksum** | one word | most changes, as long as they alter the sum | changes that cancel out in the sum, swapped items |
| **Hamming** | r parity bits, 2^r ≥ m + r + 1 | corrects 1 error | 2 errors: it flips a good bit (or points at a position that does not exist) |

**Remember:** Parity, 2D parity, CRC and the checksum only detect errors. The Hamming code corrects them. In Module 3, HDLC and PPP frames carry a CRC.

#### Quick check: pick the method

*Chapter 3, slide 94 of 234 · quick check · id `ch3:check-pick-the-method-bff5`*

**Question:** Two 16-bit words swap places during transmission. Which method can detect it?

- **A.** The traditional checksum
- **B.** A single parity bit over the whole frame
- **C.** CRC  (correct)
- **D.** 2D parity with one word per row

**Answer:** C. CRC

**Why:** In CRC, each bit's position changes its weight in the division, so a reordering changes the syndrome. The other three only count or add, and order doesn't affect counts or sums.

**Why not the others:**
- A: Addition is commutative, so the sum and the checksum stay the same (B6).
- B: Swapping doesn't change how many 1s there are.
- D: The rows swap together with their parity bits, and every column still has the same bits in it.

**Hint:** Which method cares about where a bit is?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 39 (the idea of class activity B6)*

#### Practice from the book

*Label: Practice · Error detection and correction · Chapter 3, slide 95 of 234 · practice launcher · id `ch3:practice-s2`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q3-11, Q3-16, P3-3, P3-6, P3-8, P3-9, P3-10.

### 3.3 HDLC and PPP

#### HDLC and PPP: the rules that run a link

*Label: Module 3 · Chapter 3, slide 96 of 234 · teaching slide · id `ch3:hdlc-and-ppp-the-rules-that-run-a-link`*

Modules 1 and 2 gave you the parts. A **flag** marks where a frame starts and ends, **stuffing** stops data from looking like a flag, and a **CRC** catches damaged frames. Parts aren't a protocol yet. Two machines sharing a link also have to agree on who may talk, how frames are numbered, how a receiver says "got it" or "send that again", and how the link is opened and closed.

A **data-link control (DLC) protocol** is that full set of rules. This module covers two real ones. **HDLC** is the classic: bit-oriented, with numbered frames and acknowledgments. **PPP** is what a home router uses to talk to its ISP: byte-oriented, no numbering, but with login and address setup built in. Both run on **point-to-point links**, and HDLC can also run on multipoint links.

Module 4 moves to broadcast links, where many stations share one medium. That leads to Ethernet in Chapter 4, whose frame has the same skeleton you'll see here: addresses, a field saying what's inside, the data, and a CRC.

**On the board:**

*Figure (drawn diagram). Labels: Module 1; flags, stuffing; Module 2; CRC; Module 3; HDLC and PPP; Module 4; shared links; Chapter 4; Ethernet frames.*

**Remember:** A DLC protocol is the full rule book for one link. Flags mark each frame, a CRC catches damaged frames, and rules say how frames are numbered and acknowledged and how the link is opened and closed.

#### Who is allowed to talk first?

*Label: HDLC transfer modes · Chapter 3, slide 97 of 234 · teaching slide · id `ch3:who-is-allowed-to-talk-first`*

**HDLC** (High-level Data Link Control) is **bit-oriented**. A frame is just a string of bits between two flags, 01111110, and bit stuffing from Module 1 keeps that pattern out of the data. HDLC runs on point-to-point and multipoint links, and it has two **transfer modes**, two ways of deciding who talks.

Think of a classroom and a phone call. In **NRM**, normal response mode, one **primary** station is the teacher. It sends **commands**, and the **secondary** stations only **respond**. NRM works point-to-point or multipoint, one primary with several secondaries. In **ABM**, asynchronous balanced mode, the two ends are equals, like two people on a phone call. ABM is **point-to-point only**, and each end is a **combined** station, **primary and secondary at the same time**, so either side can send whenever it has something to say. ABM is the common mode today.

**On the board:**

This is the slide's figure, working. Pick a mode, then give a station something to send and watch who is allowed to start.

**Interactive model (described, since it runs only in the app):** Model on the slide NRM/ABM figure: toggle mode (NRM/ABM) and link (point-to-point/multipoint), give a station data. NRM: primary sends a command and B responds; a secondary with data waits for the primary's poll (P=1) then responds (F=1); with B and C the primary polls B then C. ABM: either combined station sends at once, both can; ABM multipoint is refused (point-to-point only). Slide bullets light up.

**Remember:** In NRM, one primary station sends commands and the secondary stations only respond. In ABM, two combined stations on a point-to-point link may each send whenever they like, and ABM is the common mode today.

#### Three frame types, one skeleton

*Label: HDLC frames · Chapter 3, slide 98 of 234 · teaching slide · id `ch3:three-frame-types-one-skeleton`*

Every HDLC frame has the same outer skeleton: **Flag, Address, Control**, then something or nothing, then **FCS, Flag**. What sits in the middle decides the type.

The **flag** is 01111110 at both ends. The **address** field names the **secondary** station, either as a "to" or a "from" address (next slide explains why one is enough). The **control** field is 1 or 2 bytes and carries the flow and error control information, including the bits that say which type the frame is. The **FCS**, frame check sequence, is a 2- or 4-byte **CRC** computed exactly the way you did it in Module 2. If the receiver's CRC check fails, the frame is bad.

Three types fill the middle differently. An **I-frame** (information) carries **user data**, and its control field can carry an acknowledgment for the other direction at the same time. That's called **piggybacking**. An **S-frame** (supervisory) has **no data field at all**. It exists only for flow and error control. A **U-frame** (unnumbered) carries management information, used to manage the link itself, for example to open it (SABM, UA) and close it (DISC).

**Worked example.**

Take an S-frame with a one-byte address, a one-byte control field and a 2-byte FCS. On the wire it is `01111110`, 8 address bits, 8 control bits, 16 CRC bits, `01111110`. That's 6 bytes and not a single byte of user data, because the whole message of an S-frame lives in those 8 control bits.

**On the board:**

*Figure (drawn diagram). Labels: I-frame; Flag; Address; Control; User information; FCS; S-frame; U-frame; Management info.*

**Remember:** An I-frame carries user data and can piggyback an ACK. An S-frame carries no data, only flow and error control (RR, RNR, REJ, SREJ). A U-frame manages the link, for example opening and closing it (SABM, UA, DISC). The FCS is the CRC from Module 2.

#### Why one address is enough

*Label: Address field · Chapter 3, slide 99 of 234 · teaching slide · id `ch3:why-one-address-is-enough`*

An envelope has two addresses, the receiver's and the sender's. An HDLC frame has only one address field. Send a few frames below, in both directions, and watch what the one address field holds. The lower row shows what an envelope-style frame with two addresses would carry.

**Worked example.**

In HDLC every exchange is between the **primary** and a **secondary**. Secondaries never talk to each other, and there is only one primary, so the primary's address would carry no information. That leaves one address worth writing down: the **secondary's**.

The same field changes meaning with the direction. When the **primary** sends, the address is a **"to" address**, naming the secondary that should take the frame. When a **secondary** sends, the same field is a **"from" address**, telling the primary who answered. In the C1 class question and in book question Q3-18, this is the whole answer.

**Interactive model (described, since it runs only in the app):** Model: choose Primary to B, Primary to C, B to Primary, C to Primary; the HDLC frame's one address field always holds the secondary (B or C), a "to" address going down and a "from" address coming back; an envelope-style row shows the primary P would be one of the two addresses every time, so it carries no information.

**Remember:** The address field always names the secondary: "to" when the primary sends, "from" when the secondary sends.

#### Quick check: HDLC frame types

*Chapter 3, slide 100 of 234 · quick check · id `ch3:check-hdlc-frame-types-2a0a`*

**Question:** Which HDLC frame type is used only for flow and error control and carries no user data?

- **A.** I-frame
- **B.** S-frame  (correct)
- **C.** U-frame
- **D.** Any frame whose control field starts with 0

**Answer:** B. S-frame

**Why:** The **S-frame** (supervisory) is flag, address, control, FCS, flag. Its whole message sits in the control field, which says RR, RNR, REJ or SREJ.

**Why not the others:**
- A: I-frames carry user data. They can also carry an ACK, but data is their job.
- C: U-frames manage the link itself (open, close), and carry management information.
- D: A control field starting with 0 is exactly the I-frame, which carries data.

**Hint:** Which type has nothing between the control field and the FCS?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 4*

#### Eight bits that run the conversation

*Label: Control field · Chapter 3, slide 101 of 234 · teaching slide · id `ch3:eight-bits-that-run-the-conversation`*

The control field is where HDLC does its real work. Read it **first bit on the left**. The first bits give the type: **0** means I-frame, **10** means S-frame, **11** means U-frame. The rest depends on the type.

Two numbers matter most. **N(S)**, the send number, is this frame's **own number**. Only I-frames have it, because only they carry data that needs counting. **N(R)**, the receive number, is the number of the **next frame expected** from the other side, which makes it an acknowledgment of everything before it. Each number is 3 bits, so they run 0 to 7 and then wrap back to 0.

The **P/F** bit is poll/final. From the primary it means "poll, please answer", from a secondary it means "final, that's my last frame". (The slide only names this bit, the meaning is from the book.) In a U-frame there are no numbers. Its 2 + 3 code bits name the command, such as SABM, UA or DISC.

**Worked example.**

Control field `0 010 1 110`. The first bit is 0, so it's an I-frame. N(S) = 010 = **2**, so this is data frame 2. P/F = 1. N(R) = 110 = **6**, so the sender has received the other side's frames up to 5 and expects 6 next. One frame does two jobs: it carries data frame 2 one way and acknowledges frames 0 to 5 coming the other way.

**On the board:**

*Figure (drawn diagram). Labels: bit 1; bit 2; bit 3; bit 4; bit 5; bit 6; bit 7; bit 8; I-frame; 0; N(S); P/F; N(R); S-frame; 1; Code; U-frame.*

**Remember:** Read the control field from the left: 0 means an I-frame, 10 an S-frame, 11 a U-frame. N(S) is this frame's own number. N(R) is the number of the next frame the sender expects from the other side.

#### Four ways to say "got it" or "send again"

*Label: S-frame codes · Chapter 3, slide 102 of 234 · teaching slide · id `ch3:four-ways-to-say-got-it-or-send-again`*

An S-frame's two code bits choose one of four messages. All four carry N(R), but what N(R) points at changes.

**RR**, receive ready, is the plain acknowledgment: **frames up to N(R) − 1 arrived**, send N(R) next. **RNR**, receive not ready, acknowledges the same way but adds "I'm busy, slow down". **REJ**, reject, is a negative acknowledgment: frame N(R) was bad, so resend **from N(R)**, that frame and everything sent after it. **SREJ**, selective reject, is a negative acknowledgment for **one frame only**: resend just frame N(R).

Watch the code values in an exam. They aren't in the order you'd guess: RNR is **10** and REJ is **01**.

**Worked example.**

A has sent frames 3, 4 and 5. If all three arrive fine, B sends **RR, N(R) = 6**. If they arrive fine but B's buffer is full, it sends **RNR, N(R) = 6**. If frame 4 fails the CRC check, B sends **REJ, N(R) = 4** and A goes back and resends 4 and 5. With **SREJ, N(R) = 4**, A resends only 4.

**On the board:**

| Code | Name | Meaning |
|---|---|---|
| 00 | **RR**, receive ready | ACK: frames up to N(R) − 1 received |
| 10 | **RNR**, receive not ready | ACK, but the receiver is busy, so the sender must slow down |
| 01 | **REJ**, reject | NAK: resend frame N(R) and every frame after it |
| 11 | **SREJ**, selective reject | NAK: resend only frame N(R) |

**Remember:** The S-frame codes are RR 00, RNR 10, REJ 01 and SREJ 11. RR with N(R) = 6 tells the sender that frames up to 5 arrived and frame 6 should come next.

#### Decode any control field

*Label: Your turn · Chapter 3, slide 103 of 234 · teaching slide · id `ch3:decode-any-control-field`*

Tap the bits to flip them, or type 8 bits in the box. The decoder splits the field the way the receiver does: first the type bits, then the numbers. Try the presets, then make your own, for example an S-frame REJ asking for frame 5.

**Interactive model (described, since it runs only in the app):** Control-field decoder: student flips 8 bits or types them; shows type (first bit 0 = I, 10 = S, 11 = U), N(S), P/F, N(R), S name. Presets C1 a 00101110 = I N(S)=2 P/F=1 N(R)=6; b 10000011 = S RR N(R)=3; c 10010101 = S REJ N(R)=5. U-frame codes not decoded (not on slides).

#### Quick check: N(R) in an RR

*Chapter 3, slide 104 of 234 · quick check · id `ch3:check-n-r-in-an-rr-51f2`*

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

#### U opens and closes, I talks, S says uh-huh

*Label: Three frames, one phone call · Chapter 3, slide 105 of 234 · teaching slide · id `ch3:u-opens-and-closes-i-talks-s-says-uh-huh`*

The three frame types map neatly onto a phone call. **U-frames** manage the link itself: "Hello, can we talk?" "OK." and at the end "Bye." The real names are **SABM** (set asynchronous balanced mode, "let's talk as equals"), **UA** (unnumbered acknowledgment, "OK") and **DISC** (disconnect). **I-frames** are the conversation itself: the data, numbered with N(S), and able to carry an ACK. **S-frames** are the little noises a listener makes without saying anything new: "Uh-huh" (RR), "Hold on" (RNR), "Say that again" (REJ, SREJ).

Run a call below. Each line you say becomes the real HDLC frame, and the slide's table lights the row it belongs to. Try talking before saying hello, or keep sending after "Hold on".

Next, a real session: two bank branches whose routers are joined by a **leased line running HDLC**.

**Interactive model (described, since it runs only in the app):** Phone-call model: A says hello (U SABM + UA), next part (I N(S)=0,1,2.. mod 8), bye (U DISC + UA); B says uh-huh (S RR N(R)=next expected), hold on (S RNR, A then blocked until RR), say that again (S REJ N(R)=last part, A goes back to it), my reply (I with B's own N(S) and piggybacked N(R)). Data before hello is refused. The slide's U/I/S table row lights up.

**Remember:** U-frames open and close the call (SABM, UA, DISC). I-frames carry the conversation, the user data. S-frames are the listener saying "uh-huh" (RR), "hold on" (RNR) and "say that again" (REJ, SREJ).

#### Opening the link and sending data

*Label: HDLC in action · Chapter 3, slide 106 of 234 · teaching slide · id `ch3:opening-the-link-and-sending-data`*

Router A at one bank branch needs to send a funds-transfer file to Router B at another branch. Their leased line runs HDLC in ABM, so both are combined stations. Step through it and watch which frame type does each job.

**Step through** (5 steps):
1. **U: SABM.** A asks "can we talk, as equals?" SABM sets up the link in asynchronous balanced mode.
2. **U: UA.** B says "OK, accepted." The link is up. No data has moved yet, these are U-frames managing the link.
3. **I: data, N(S) = 0.** A sends the first part of the file. Numbering starts at 0.
4. **I: data, N(S) = 1.** A sends the next part **without waiting** for an ACK of frame 0. Numbering lets several frames be in flight.
5. **S: RR, N(R) = 2.** B says "got 0 and 1, send 2." B has no data of its own, so it uses an S-frame: **just an ACK, no data**.

**Interactive model (described, since it runs only in the app):** Step player: SABM, UA, I N(S)=0, I N(S)=1, RR N(R)=2 between bank routers A and B.

**Remember:** SABM and UA open the link. Each I-frame carries its own number in N(S), counting up from 0. RR with N(R) = 2 acknowledges frames 0 and 1.

#### An error, a reply, and goodbye

*Label: HDLC in action · Chapter 3, slide 107 of 234 · teaching slide · id `ch3:an-error-a-reply-and-goodbye`*

The file transfer continues. This time noise hits the line. Step through the rest of the session and watch what N(R) points at after the error.

**Step through** (6 steps):
1. **I: data, N(S) = 2.** Noise corrupts it on the way. B runs the CRC check on the FCS and it **fails**.
2. **S: REJ, N(R) = 2.** B: "frame 2 was bad, resend from 2." A negative acknowledgment, and N(R) points at the bad frame.
3. **I: data, N(S) = 2.** A resends frame 2, and this time the CRC check passes.
4. **I: data, N(S) = 0, N(R) = 3.** B now has data of its own, so it sends an I-frame and **piggybacks the ACK** for frame 2 inside it. Its N(S) is 0 because each direction counts its own frames from 0.
5. **U: DISC.** A: "I'm done, let's hang up."
6. **U: UA.** B: "OK." The link is closed. U-frames opened it and U-frames close it.

**Interactive model (described, since it runs only in the app):** Step player: I N(S)=2 corrupted (CRC fails), REJ N(R)=2, I N(S)=2 again, B sends I N(S)=0 N(R)=3 (piggybacked ACK, own numbering), DISC, UA.

**Remember:** When a frame fails the CRC check, the receiver sends REJ with N(R) set to the bad frame's number, and the sender resends from that frame. An I-frame going the other way can carry the ACK in its N(R). DISC and UA close the link.

#### Reading HDLC frames

*Label: Class question C1 · Chapter 3, slide 108 of 234 · teaching slide · id `ch3:reading-hdlc-frames`*

This is the C1 question from your slides. Its first part, why one address field is enough, was the address slide. The second part gives three control fields, `a. 0 010 1 110`, `b. 10 00 0 011` and `c. 10 01 0 101`.

Read them the way the receiver does. Pick a field and press **Next split**. Each split takes the next group of bits, first bit on the left, and drops it into the matching row of the slide's control-field figure. The type bits come first, because they decide which row the rest is read with.

**Interactive model (described, since it runs only in the app):** C1 walkthrough on the slide control-field figure: pick a/b/c, Next split reads type bits, then N(S) or code, P/F, N(R), filling the matching row. a 0 010 1 110 = I-frame N(S)=2 P/F=1 N(R)=6; b 10 00 0 011 = S-frame RR (code 00) acknowledges up to N(R)=3; c 10 01 0 101 = S-frame REJ (code 01) resend from N(R)=5.

*Source: Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 9, class activity C1*

#### Quick check: C1 part c

*Chapter 3, slide 109 of 234 · quick check · id `ch3:check-c1-part-c-8c05`*

**Question:** Class question C1, part c: decode the control field `10 01 0 101` (first bit on the left).

- **A.** S-frame RNR: receiver busy, N(R) = 5
- **B.** S-frame REJ: reject, resend from N(R) = 5  (correct)
- **C.** S-frame SREJ: resend only frame 5
- **D.** I-frame: N(S) = 1, N(R) = 5

**Answer:** B. S-frame REJ: reject, resend from N(R) = 5

**Why:** **10** means S-frame. The code bits are **01**, which is **REJ**. N(R) = 101 = **5**, so A resends from frame 5.

**Why not the others:**
- A: RNR is code **10**. Here the code bits are 01. The order of the codes isn't the order you'd guess.
- C: SREJ is code **11**.
- D: An I-frame starts with 0. This field starts with 1.

**Hint:** Split it: 10 | 01 | 0 | 101. Which S-frame name has code 01?

*Source: Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 9, class activity C1, part c*

#### Quick check: REJ

*Chapter 3, slide 110 of 234 · quick check · id `ch3:check-rej-d777`*

**Question:** A sends I-frames with N(S) = 3, 4, 5, 6. Frame 4 fails B's CRC check, and B uses REJ. What does B send, and what does A do?

- **A.** REJ, N(R) = 5. A resends 5 and 6
- **B.** REJ, N(R) = 4. A resends 4, 5 and 6  (correct)
- **C.** REJ, N(R) = 4. A resends only frame 4
- **D.** RR, N(R) = 4. A resends 4, 5 and 6

**Answer:** B. REJ, N(R) = 4. A resends 4, 5 and 6

**Why:** REJ's N(R) points at the **bad frame**, 4, and means "resend **from** 4". So A goes back and resends 4, 5 and 6.

**Why not the others:**
- A: N(R) names the bad frame itself, not the one after it.
- C: Resending only one frame is SREJ (code 11), not REJ.
- D: RR is a positive ACK. Nothing would tell A that frame 4 was bad.

**Hint:** REJ means "resend from N(R)". What does "from" include?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 8*

#### Quick check: numbering wraps

*Chapter 3, slide 111 of 234 · quick check · id `ch3:check-numbering-wraps-46be`*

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

#### Be router B

*Label: Practice · Be router B · Chapter 3, slide 112 of 234 · teaching slide · id `ch3:be-router-b`*

A sends some I-frames. You are B: decide which S-frame to send back and what its N(R) is. Watch for the wrap after 7, and for what REJ's N(R) points at. The working shows the control field you'd send, too.

**Interactive model (described, since it runs only in the app):** Practice drill: A sends I-frames with given N(S) (mod 8, often wrapping); scenario all ok -> RR, ok but busy -> RNR, bad frame with go-back -> REJ N(R)=bad, bad frame only -> SREJ N(R)=bad. RR/RNR N(R) = last + 1 mod 8. Use dlcalc hdlcreply.

*Source: Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 8*

#### Decode and build control fields

*Label: Practice · Control fields · Chapter 3, slide 113 of 234 · teaching slide · id `ch3:decode-and-build-control-fields`*

Two directions. **Decode**: you get 8 bits, name the type, then read the fields. **Build**: you get a description, write the 8 bits. Fresh problem every time.

**Interactive model (described, since it runs only in the app):** Practice drill: decode random 8-bit control fields (pick I/S/U, then N(S), name, P/F, N(R)) or build the 8 bits from a description. Use dlcalc hdlcctl / hdlcenc.

*Source: Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 5, in the format of class activity C1*

#### What PPP does, and what it leaves out

*Label: PPP · Chapter 3, slide 114 of 234 · teaching slide · id `ch3:what-ppp-does-and-what-it-leaves-out`*

**PPP**, the Point-to-Point Protocol, is the DLC protocol a home router (or a dial-up modem before it) uses on its one link to the ISP. Its design is deliberately simple compared with HDLC.

PPP **provides** a frame format for exchanging data, link negotiation and establishment, payloads from several network-layer protocols, optional **authentication** (logging in), and network-address configuration (handing out an IP address). PPP does **not** provide flow control. It has no real error control: there is a CRC, but a bad frame is **silently discarded** and nobody asks for it again. It has **no sequence numbers**, so frames may even arrive out of order, and it has no addressing for multipoint links.

So PPP drops HDLC's N(S) and N(R) completely, and recovering lost data is left to the layers above. In exchange it gains the things a home connection needs: logging in and getting an address.

Below, send six frames over a PPP link and throw trouble at it. Then switch to HDLC and throw the same trouble, to see what PPP chose to leave out.

**Interactive model (described, since it runs only in the app):** Trouble model: six frames P1-P6 over PPP or HDLC. Noise on P3: PPP silently discards it (5 of 6 delivered), HDLC REJ N(R)=2 and resends N(S)=2..5. Fast sender: PPP loses P4-P6 (no flow control, buffer 3), HDLC RNR N(R)=3 then RR N(R)=3. P3/P4 swap: PPP delivers out of order (no sequence numbers), HDLC REJ N(R)=2. Third station: PPP address always 11111111 cannot name C, HDLC names C. Slide Provided/Not provided lists light up.

**Remember:** PPP gives a home link framing, link setup, an optional login (authentication) and an IP address (network-address configuration). It has no flow control and no sequence numbers, and it silently discards a bad frame instead of asking for it again.

#### Quick check: PPP services

*Chapter 3, slide 115 of 234 · quick check · id `ch3:check-ppp-services-5ebb`*

**Question:** Which of these is NOT a service PPP provides?

- **A.** Optional authentication
- **B.** Network-address configuration
- **C.** Flow control  (correct)
- **D.** Carrying payloads from several network-layer protocols

**Answer:** C. Flow control

**Why:** PPP has **no flow control**, no sequence numbers and no real error control. Those were left out to keep it simple.

**Why not the others:**
- A: Authentication (PAP or CHAP) is one of PPP's optional services.
- B: PPP can configure the network address, for example IPCP gives the home router an IP address.
- D: The protocol field lets PPP carry several network-layer payloads.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 11*

#### An HDLC-style frame with a protocol label

*Label: PPP frame · Chapter 3, slide 116 of 234 · teaching slide · id `ch3:an-hdlc-style-frame-with-a-protocol-label`*

A PPP frame looks a lot like an HDLC frame, with one important addition. The **flag** is the same 01111110, one byte at each end. The **address** is always **11111111**, the broadcast address. On a point-to-point link there is only one other end, so "everyone" means "the other end". The **control** field is the constant **00000011**. Since neither ever changes, they carry no real information.

The new field is the **protocol** field, 1 or 2 bytes. It says **what the payload carries**: user data, or one of PPP's own control protocols (LCP, an AP, an NCP). The **payload** is up to 1500 bytes by default, and is padded if it's short. The **FCS** is a standard 2- or 4-byte CRC.

PPP is **byte-oriented**, so it uses byte stuffing from Module 1. Before any byte in the payload that looks like the flag or like the escape byte, it inserts the escape byte **01111101**. You can practise that in Module 1's byte-stuffing tool.

**Worked example.**

In hex, a PPP frame carrying an IP packet starts `7E FF 03 00 21`: flag, address, control, then the protocol field 0x0021, which means "IP data inside". Then come the IP packet's bytes, the FCS, and a closing `7E`.

Count the cost for a 100-byte IP packet with no flag-like bytes inside, using a 2-byte protocol field and a 2-byte FCS: 1 + 1 + 1 + 2 + 100 + 2 + 1 = **108 bytes** on the wire.

**On the board:**

*Figure (drawn diagram). Labels: 1 byte; Flag; 01111110; Address; 11111111; Control; 00000011; 1 to 2 bytes; Protocol; variable; Payload; 2 to 4 bytes; FCS.*

**Remember:** A PPP frame is flag 7E, address FF, control 03, a protocol field of 1 or 2 bytes, a payload of up to 1500 bytes, an FCS of 2 or 4 bytes, and a closing flag 7E.

#### Size a PPP frame

*Label: PPP frame size · Chapter 3, slide 117 of 234 · teaching slide · id `ch3:size-a-ppp-frame`*

Same counting, with stuffing. Each flag-like or escape-like byte in the payload gets one escape byte in front of it, so it adds one byte to the frame.

The frame below starts as a 300-byte IP packet with two flag-like bytes and one escape-like byte inside. Move the controls and watch which fields grow. Notice that only the payload ever changes size from stuffing.

**Interactive model (described, since it runs only in the app):** PPP frame-size model on the slide frame strip: sliders for payload (default 300), flag-like bytes (2), escape-like bytes (1), protocol 1/2 (2), FCS 2/4 (2). Total = 1+1+1+protocol+(payload+escapes)+FCS+1; default 1+1+1+2+(300+3)+2+1 = 311 bytes. Chips show each 7E or 7D getting a 7D in front.

#### From no wire to surfing, and back

*Label: PPP transition phases · Chapter 3, slide 118 of 234 · teaching slide · id `ch3:from-no-wire-to-surfing-and-back`*

A PPP link can't carry IP packets the moment a cable is plugged in. It has to agree the rules, maybe check who is logging in, and get an IP address first. PPP tracks this with **transition phases**.

It starts in **Dead**: no carrier, nothing on the line. When a **carrier is detected**, it moves to **Establish**, where the two ends negotiate options using LCP. When the **options are agreed**, it goes to **Authenticate**, or straight to **Network** if no authentication was agreed. After a **successful authentication** it reaches **Network**, where the network layer gets configured, for example an IP address. Then it is **Open: the only phase where user data flows**. When the user is **done**, it goes to **Terminate** to close the link, and when the **carrier is dropped**, it's back to Dead.

Step through the events below on the slide's diagram. Then change the login setting and run it again to see which arrow the link takes out of Establish.

**Interactive model (described, since it runs only in the app):** Phase walker on the slide diagram: login agreed and works (Dead, Establish, Authenticate, Network, Open, Terminate, Dead), no authentication (dashed Establish -> Network), or fails (dotted Authenticate -> Terminate, not on the slide, from C2). Next event lights each arrow and shows what is on the wire and its protocol field.

**Remember:** A PPP link goes from Dead to Establish, then to Authenticate (only if a login was agreed), Network, Open and Terminate, and back to Dead. User data flows only in the Open phase.

#### One link, many protocols, one label

*Label: PPP multiplexing · Chapter 3, slide 119 of 234 · teaching slide · id `ch3:one-link-many-protocols-one-label`*

During a session, several different protocols take turns on the same link. **LCP**, the Link Control Protocol, establishes, maintains, configures and terminates the link. An **AP**, authentication protocol, checks the user: **PAP** or **CHAP**. An **NCP**, network control protocol, configures the link for a network layer, for example **IPCP** for IP. And then there's the user data itself.

They all ride in ordinary PPP frames. The receiver tells them apart by the **protocol field**. That's what multiplexing means here: many protocols share one link, and **the protocol field says which one this payload belongs to**.

A pattern helps you remember the values: link and login protocols start with C (C021, C023, C223), and IPCP, 8021, is IP's own 0021 with an 8 in front.

**On the board:**

Below, frames of a real session arrive one after another on the same link. The receiver reads only the protocol field and hands the payload to the matching protocol. You can also write a protocol field yourself.

**Interactive model (described, since it runs only in the app):** Demultiplexing model: the session's frames arrive in order (C021 x2, C223 x3, 8021 x2, 0021 x2, C021 x2) and each goes to LCP, PAP, CHAP, IPCP, IP data or Multilink by its protocol field; the student can also send 0xC021, 0xC023, 0xC223, 0x8021, 0x0021, 0x003D or an unknown 0x1234 (no handler). The slide table counts frames per protocol.

**Remember:** The protocol field names the payload: 0xC021 is LCP, 0xC023 is PAP, 0xC223 is CHAP, 0x8021 is IPCP, 0x0021 is IP data and 0x003D is a multilink fragment.

#### Quick check: no authentication

*Chapter 3, slide 120 of 234 · quick check · id `ch3:check-no-authentication-ab08`*

**Question:** A PPP link is set up with no authentication. Right after the options are agreed in the Establish phase, which phase comes next?

- **A.** Authenticate
- **B.** Network  (correct)
- **C.** Open
- **D.** Terminate

**Answer:** B. Network

**Why:** With no authentication, the dashed arrow takes Establish straight to **Network**, where IPCP configures the network layer.

**Why not the others:**
- A: Authenticate is skipped when no authentication was agreed.
- C: Open needs the network layer configured first, so Network comes before it.
- D: Terminate is for closing the link, nothing has failed here.

**Hint:** Look for the dashed arrow on the phase diagram.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 13*

#### Sending the password, or proving you know it

*Label: PAP versus CHAP · Chapter 3, slide 121 of 234 · teaching slide · id `ch3:sending-the-password-or-proving-you-know-it`*

Both are authentication protocols, but they differ in one thing that matters a lot: whether the password crosses the link.

**PAP**, Password Authentication Protocol, takes two steps. The user sends its **ID and password**, and the system accepts or denies. Simple, but the password travels across the link, where anyone listening can copy it.

**CHAP**, Challenge Handshake Authentication Protocol, takes three. The system sends a random **challenge** value. The user sends back **f(challenge, password)**, the result of a function of the challenge and its password. The system knows the password too, so it computes the same thing and compares. **The password is never sent**, and because the challenge is new every time, an old response is useless next time.

Try it below: log in with each, then let an eavesdropper replay what it copied.

**Interactive model (described, since it runs only in the app):** PAP vs CHAP: student logs in with a password; shows wire frames and the eavesdropper's notebook; replay succeeds for PAP (password seen) and fails for CHAP (new challenge). f is a toy function.

**Remember:** PAP takes two steps and sends the password itself across the link. CHAP takes three steps and sends only f(challenge, password), so the password never crosses the link.

#### Quick check: CHAP

*Chapter 3, slide 122 of 234 · quick check · id `ch3:check-chap-20ce`*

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

#### A PPP session is like checking in to a hotel

*Label: The whole session · Chapter 3, slide 123 of 234 · teaching slide · id `ch3:a-ppp-session-is-like-checking-in-to-a-hotel`*

Put the phases and the protocols together with a hotel stay. In **Establish** you agree the house rules: PPP agrees the frame size and how to log in, using **LCP (0xC021)**. In **Authenticate** you show your ID: PPP proves who the user is with **CHAP (0xC223)** or PAP. In **Network** you get your room key: PPP gets an IP address with **IPCP (0x8021)**. In **Open** you use the hotel: PPP sends and receives IP packets, **IP (0x0021)**. In **Terminate** you check out: PPP closes the link, again with **LCP (0xC021), which both opens and closes the link**.

**On the board:**

Slide through the stay. The slide's table lights the current row, and the PPP frame underneath shows the protocol field the link is using at that moment.

**Interactive model (described, since it runs only in the app):** Hotel scrubber on the slide table: Establish house rules LCP 0xC021, Authenticate show ID CHAP 0xC223 (or PAP 0xC023 when toggled), Network room key IPCP 0x8021, Open use the hotel IP 0x0021, Terminate check out LCP 0xC021; the PPP frame strip shows the current protocol field and a chip row shows the sequence.

**Remember:** Agree the house rules with LCP, show your ID with CHAP or PAP, get your room key (an IP address) with IPCP, use the hotel by sending IP data, and check out with LCP again.

#### Agreeing the rules and logging in

*Label: PPP in action · Chapter 3, slide 124 of 234 · teaching slide · id `ch3:agreeing-the-rules-and-logging-in`*

A home router connects to its ISP. Each arrow is a PPP frame, labelled with what its protocol field says. Notice how the protocol field changes as the phases go by.

**Step through** (5 steps):
1. **Establish.** LCP Configure-Request: "1500-byte frames, and log in with CHAP?" Protocol field **0xC021**.
2. LCP Configure-Ack: "Agreed." The options are agreed, so the link is **established**.
3. **Authenticate.** CHAP Challenge: "Prove who you are, here is a random number." Protocol field **0xC223**.
4. CHAP Response: an answer made from the number and the password. The password itself isn't sent.
5. CHAP Success: "Welcome!" The user is authenticated, so the link moves to **the Network phase**.

**Interactive model (described, since it runs only in the app):** Step player: LCP Configure-Request, Configure-Ack (C021), CHAP Challenge, Response, Success (C223).

**Remember:** Establish uses LCP (0xC021). Authenticate uses CHAP (0xC223) in three frames: challenge, response and success.

#### Getting an address, surfing, hanging up

*Label: PPP in action · Chapter 3, slide 125 of 234 · teaching slide · id `ch3:getting-an-address-surfing-hanging-up`*

The same session, continued. The user is logged in, but the home router still has no IP address.

**Step through** (6 steps):
1. **Network.** IPCP Configure-Request: "I need an IP address." Protocol field **0x8021**.
2. IPCP address offer: "Use 203.0.113.25." The network phase is done, so the link is **Open**.
3. **Open.** The user opens a web page. The request rides in a PPP frame with protocol field **0x0021**, IP data.
4. The page comes back in more PPP frames, still 0x0021.
5. **Terminate.** LCP Terminate-Request: "I'm done." Protocol field back to **0xC021**.
6. LCP Terminate-Ack: "OK." Then the carrier drops and the link is **back to Dead**.

**Interactive model (described, since it runs only in the app):** Step player: IPCP Configure-Request, address offer 203.0.113.25 (8021), IP web request and page (0021), LCP Terminate-Request and Ack (C021), back to Dead.

**Remember:** Network uses IPCP (0x8021), Open carries IP (0x0021), Terminate uses LCP (0xC021) again.

#### Drive a PPP link yourself

*Label: Your turn · Chapter 3, slide 126 of 234 · teaching slide · id `ch3:drive-a-ppp-link-yourself`*

You control the events. Choose how the user logs in, then press the event that happens next in each phase. Every move shows the PPP frames that cross the link and their protocol field. Pick the wrong event and you'll be told why it can't happen yet.

Run the slide's story first (CHAP, right password). Then try the wrong PAP password from class question C2, and a link with no login at all, and see which phases get skipped.

**Interactive model (described, since it runs only in the app):** Centerpiece: PPP state machine. Student sets login (none/PAP/CHAP) and password (right/wrong), then presses events: Dead -carrier detected-> Establish -options agreed-> Authenticate (or Network if no login) -auth successful-> Network (or auth failed -> Terminate) -network-layer configuration-> Open (send IP data stays) -done-> Terminate -carrier dropped-> Dead. Shows frames with protocol fields and phases never reached. Use dlcalc pppphases.

#### Quick check: protocol field

*Chapter 3, slide 127 of 234 · quick check · id `ch3:check-protocol-field-a127`*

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

*Label: Multilink PPP · Chapter 3, slide 128 of 234 · teaching slide · id `ch3:one-logical-frame-over-several-channels`*

Sometimes one point-to-point link is made of **several channels**, and you want to use them all at once to go faster. **Multilink PPP** takes one **logical PPP frame** with a large payload, cuts the payload into fragments, and sends each fragment in its own actual PPP frame, spread across the channels. Those frames have protocol field **0x003D**, multilink fragment.

Here's the catch. Plain PPP has no sequence numbers, but fragments on different channels can arrive in a different order than they were sent. So multilink PPP **needs a sequence number** to show each fragment's position.

**On the board:**

The slide's figure, sent. Change how fast channel 2 is compared with channel 1, and switch the sequence numbers off to see what the receiver would rebuild.

**Interactive model (described, since it runs only in the app):** Multilink model on the slide figure: fragments 1-4 ("one ","larg","e pa","yload") on channels 1,2,1,2, each channel sends back to back; slider sets channel 2 speed 0.4, 0.75, 1.25, 1.5 (default), 2.5, 3 times channel 1. Arrival orders: 1,3,2,4 / 1,2,3,4 / 2,1,4,3 / 2,1,4,3 / 2,4,1,3 / 2,4,1,3. Sequence numbers off joins in arrival order (scrambled); on rebuilds "one large payload". Protocol field 0x003D.

**Remember:** Multilink PPP cuts one logical frame into fragments and sends them over several channels, in frames with protocol field 0x003D. Each fragment carries a sequence number so the receiver can put the fragments back in order.

#### When the login fails

*Label: Class question C2 · Chapter 3, slide 129 of 234 · teaching slide · id `ch3:when-the-login-fails`*

The C2 question from your slides. A laptop logs in to its ISP over PPP using **PAP**, and the user types the **wrong password**. List the phases from Dead back to Dead, give the protocol field in each phase's frames, and say which phases never happen.

Below, the link runs that login on the phase diagram and fills in the slide's solution table as it goes. Then flip the password to right, or the method to CHAP, and compare which rows appear and which values change.

The slide's phase diagram has no arrow for a failed login. The C2 solution sends it from Authenticate to Terminate, so it is drawn dotted here.

**Interactive model (described, since it runs only in the app):** C2 model: login PAP/CHAP and password wrong/right on the phase diagram (failed-login arrow dotted) with the slide solution table computed. Default PAP wrong: Dead (none), Establish LCP 0xC021, Authenticate PAP rejected 0xC023, Terminate LCP 0xC021, Dead; never reached Network and Open. Right password adds Network 0x8021 and Open 0x0021. CHAP uses 0xC223.

*Source: Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 20, class activity C2*

#### Quick check: C2

*Chapter 3, slide 130 of 234 · quick check · id `ch3:check-c2-7201`*

**Question:** Class question C2: a PAP login fails because the password is wrong. Which phases does the link never reach?

- **A.** Network and Open  (correct)
- **B.** Authenticate and Network
- **C.** Terminate only
- **D.** Open only

**Answer:** A. Network and Open

**Why:** The failed login goes from Authenticate to Terminate, and then to Dead. **Network** never happens, so there is no IPCP and no IP address, and **Open** never happens, so no IP data.

**Why not the others:**
- B: Authenticate does happen: that is where PAP rejects the password.
- C: Terminate does happen: it closes the link after the failed login.
- D: Network is skipped too. No address is configured without a successful login.

**Hint:** Trace the path out of Authenticate when the password is wrong.

*Source: Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 20, class activity C2, last part*

#### Quick check: multilink

*Chapter 3, slide 131 of 234 · quick check · id `ch3:check-multilink-e7e4`*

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

#### Size PPP frames

*Label: Practice · PPP frame size · Chapter 3, slide 132 of 234 · teaching slide · id `ch3:size-ppp-frames`*

Count a whole PPP frame, flags included. Each flag-like or escape-like byte in the payload gets one escape byte in front of it. Fresh frame every time.

**Interactive model (described, since it runs only in the app):** Practice drill of random PPP frame sizes: escape bytes added = flag-like + escape-like bytes, total = 1+1+1+protocol+(payload+escapes)+FCS+1. Use dlcalc pppsize.

*Source: Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 12*

#### Read the protocol field

*Label: Practice · Protocol field · Chapter 3, slide 133 of 234 · teaching slide · id `ch3:read-the-protocol-field`*

Value to protocol, protocol to value, and job to protocol, from the slide's multiplexing table. Remember the pattern: link and login protocols start with C, and IPCP is IP's 0021 with an 8 in front.

**Interactive model (described, since it runs only in the app):** Practice drill: protocol field value protocol role, 4 options: C021 LCP, C023 PAP, C223 CHAP, 8021 IPCP, 0021 IP, 003D multilink.

*Source: Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 14*

#### HDLC and PPP side by side

*Label: Module 3 in one table · Chapter 3, slide 134 of 234 · teaching slide · id `ch3:hdlc-and-ppp-side-by-side`*

Both protocols put a frame between flags and protect it with a CRC from Module 2. The big difference is what they do with errors. HDLC numbers its frames and repairs losses itself with RR, REJ and SREJ. PPP has **no numbers and just drops bad frames**, and spends its effort on setting up a home connection instead: login and an IP address.

Next, Module 4 asks a new question. On a **broadcast** link, where many stations share one medium, who may send, and when?

**On the board:**

|   | HDLC | PPP |
|---|---|---|
| **Oriented** | Bit (bit stuffing) | Byte (byte stuffing, escape 01111101) |
| **Links** | Point-to-point and multipoint | Point-to-point |
| **Address** | The secondary ("to" or "from") | Always 11111111 |
| **Numbering** | N(S) and N(R), 0 to 7 | None |
| **Errors** | CRC, then RR, REJ, SREJ | CRC only, bad frames silently discarded |
| **Link setup** | U-frames: SABM, UA, DISC | LCP, then PAP or CHAP, then IPCP |
| **What's inside** | Frame type from the control bits | Protocol field (0x0021 = IP) |

**Remember:** HDLC numbers its frames and repairs errors itself with RR, REJ and SREJ. PPP has no frame numbers and drops bad frames, but it adds a login and IP address setup.

#### Practice from the book

*Label: Practice · HDLC and PPP · Chapter 3, slide 135 of 234 · practice launcher · id `ch3:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q3-18.

### 3.4 Random access

#### Sharing one channel with nobody in charge

*Label: Module 4 · Random access · Chapter 3, slide 136 of 234 · teaching slide · id `ch3:sharing-one-channel-with-nobody-in-charge`*

So far every link had two ends: one sender, one receiver. Now put many stations on **one shared channel**, like the old Ethernet bus or a radio band. If two of them talk at once, both messages are destroyed. Someone has to decide who talks when, and that job belongs to the **MAC sublayer**.

This module covers the family where **nobody is in charge and stations compete**. You'll go from **ALOHA** (just send) to **CSMA** (listen first) to **CSMA/CD** (keep listening while you send), with a short preview of **CSMA/CA** for wireless.

This is the direct foundation for Chapter 4. Classic Ethernet *is* 1-persistent CSMA/CD, and Ethernet's famous 64-byte minimum frame comes straight out of one rule you'll derive here: **T_fr ≥ 2 × T_p**.

**On the board:**

*Figure (drawn diagram). Labels: ALOHA; just send; CSMA; listen first; CSMA/CD; wired, Ethernet; CSMA/CA; wireless; → Chapter 4.*

**Remember:** In random access, stations compete for one shared channel and nobody is in charge. Classic Ethernet uses CSMA/CD, one member of this family.

#### MAC is only needed on shared links

*Label: Recap · Chapter 3, slide 137 of 234 · teaching slide · id `ch3:mac-is-only-needed-on-shared-links`*

Remember the two sublayers of the data-link layer. **DLC** (data link control) handles framing, flow and error control between two nodes. **MAC** (media access control) decides who may use the medium.

On a **point-to-point** link, like PPP between your router and your ISP, there are only two ends, so there is nothing to share. DLC alone is enough. On a **shared (broadcast) link**, the stations first have to **decide which station may send, then transfer the data**. That's why the MAC sublayer sits underneath DLC only on broadcast links.

**Worked example.**

Your phone shares a cellular frequency band with people a few feet away. Every phone in the room is a station on one broadcast medium, so something has to stop them all transmitting over each other.

**On the board:**

*Figure (drawn diagram). Labels: Data link control (DLC); Media access control (MAC); a. Broadcast (shared) link; nothing to share; b. Point-to-point link (PPP).*

**Remember:** A point-to-point link needs only DLC (framing, flow and error control). A broadcast link first uses MAC to decide which station may send, then DLC to transfer the data.

#### Rules for speaking in an assembly

*Label: The multiple-access problem · Chapter 3, slide 138 of 234 · teaching slide · id `ch3:rules-for-speaking-in-an-assembly`*

Think of a big meeting with one microphone. For it to work, the meeting needs rules: **everyone** has the right to speak, **no two** people speak at the same time, **no interrupting**, and **no monopolizing** the mic.

Stations on a common link (also called multipoint, shared or broadcast) are in the same position, and they need a **multiple-access protocol**. It has two goals: **prevent** collisions, and **handle** the ones that happen anyway. All of these protocols live in the **MAC sublayer**.

**Interactive model (described, since it runs only in the app):** Model: A and B send 8-bit frames as voltages (+1 for 1, -1 for 0); toggles for who talks and a slider for B's start (0 to 10 bit times after A). The cable carries A + B; any overlapping bit time shows 0 or +/-2 and the receiver reads "?", so both frames are lost. Default: both start together, 8 of 8 overlap; at 8 or more bit times apart both arrive cleanly.

**Remember:** A multiple-access protocol has two goals: stop two stations sending at once (prevent collisions), and recover when a collision still happens.

#### Three families of multiple access

*Label: Taxonomy · Chapter 3, slide 139 of 234 · teaching slide · id `ch3:three-families-of-multiple-access`*

There are three ways to share a channel. In **random access**, stations **compete**: anyone may try, and collisions are possible. In **controlled access**, stations **take turns**, using reservation, polling or a token. In **channelization**, the channel itself is **split** into pieces by frequency (FDMA), time (TDMA) or code (CDMA).

This module is only the first family. Controlled access and channelization are Module 5. Tap any protocol in the tree to see how its family shares one channel between three stations.

**Interactive model (described, since it runs only in the app):** The slide's taxonomy tree (random access: ALOHA, CSMA, CSMA/CD, CSMA/CA; controlled: reservation, polling, token passing; channelization: FDMA, TDMA, CDMA) with a button per protocol; each draws how three stations share one channel over time (collisions only in the random-access family).

**Remember:** In random access, stations compete. In controlled access, they take turns. In channelization, the channel is split by frequency, time or code.

#### Contention: nobody is in charge

*Label: Random access · Chapter 3, slide 140 of 234 · teaching slide · id `ch3:contention-nobody-is-in-charge`*

In random access **no station is superior** and none controls another. There is no schedule and no rule for who sends next, so the stations **compete** with each other for the medium. That's why these are also called **contention** methods.

Because nobody coordinates, every random-access protocol has to answer the same **four questions** on its own. Keep them in mind. Each protocol in this module is just a different set of answers, and the summary at the end puts them side by side.

**On the board:**

**When** may a station access the medium?

**What** does it do if the medium is busy?

**How** does it learn whether the transmission succeeded or failed?

**What** does it do after an access conflict (a collision)?

**Remember:** In random access no station is in charge and there is no schedule. So each protocol must answer four questions: when may a station send, what does it do if the medium is busy, how does it learn whether the frame got through, and what does it do after a collision?

#### From ALOHA to CSMA/CD and CSMA/CA

*Label: The family tree · Chapter 3, slide 141 of 234 · teaching slide · id `ch3:from-aloha-to-csma-cd-and-csma-ca`*

Each protocol in this family adds one idea to the one before it.

**ALOHA** is plain **multiple access** (MA): send whenever you like. **CSMA** adds **carrier sense** (CS): listen before you send. From there it splits in two. **CSMA/CD** adds **collision detection**: it says what to do when a collision is detected, and it's used in **wired LANs**. **CSMA/CA** adds **collision avoidance**: it tries not to collide in the first place, and it's used in wireless LANs.

**On the board:**

*Figure (drawn diagram). Labels: ALOHA; multiple access (MA); CSMA; sense before sending; CSMA/CD; collision detection, wired; CSMA/CA; collision avoidance, wireless.*

**Remember:** ALOHA is plain multiple access (MA). CSMA adds carrier sense (CS). Then CSMA/CD adds collision detection for wired LANs, and CSMA/CA adds collision avoidance for wireless LANs.

#### Quick check: random access

*Chapter 3, slide 142 of 234 · quick check · id `ch3:check-random-access-7be0`*

**Question:** Which statement describes a **random-access** network?

- **A.** A station must hold the token before it sends
- **B.** No station controls another, so stations compete for the medium  (correct)
- **C.** Each station owns a fixed time slot
- **D.** A primary station polls the others one by one

**Answer:** B. No station controls another, so stations compete for the medium

**Why:** Random access means **no station is superior** and there is no schedule. Every station decides on its own, so they **compete**, and collisions are possible.

**Why not the others:**
- A: Token passing is **controlled** access: stations take turns.
- C: Fixed time slots per station is **TDMA**, a channelization method.
- D: Polling is **controlled** access: a primary station decides who sends.

**Hint:** Which option has nobody in charge?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 6*

#### Send whenever you have a frame

*Label: Pure ALOHA · Chapter 3, slide 143 of 234 · teaching slide · id `ch3:send-whenever-you-have-a-frame`*

ALOHA was built at the **University of Hawaii in 1970** to link computers on different islands by radio. Its rule is as simple as it gets: **whenever a station has a frame, it sends it**. It doesn't check whether anyone else is sending.

So frames collide. And a collision is total: **even a 1-bit overlap destroys both frames**, because the receiver can't separate two signals added together. How does a station find out? It waits for an **acknowledgment**. If no ACK arrives before a **time-out**, it assumes its frame was destroyed and sends it again.

**Interactive model (described, since it runs only in the app):** The slide's pure ALOHA figure (4 stations, 8 frames) with draggable frames; survivors are recomputed live (any overlap kills both) and grey bands mark collision durations. Default: 2 of 8 survive (Station 1 first frame, Station 3 last frame).

**Remember:** Pure ALOHA sends a frame as soon as it is ready. Even a 1-bit overlap destroys both frames. If no ACK comes back before the time-out, the station resends.

#### Time-out, then a random wait that keeps growing

*Label: Backoff · Chapter 3, slide 144 of 234 · teaching slide · id `ch3:time-out-then-a-random-wait-that-keeps`*

After sending, the station waits a **time-out** of **2 × T_p**, where T_p is the maximum propagation time between the two farthest stations. That's the round trip: the frame going out plus the ACK coming back.

If no ACK arrives, it can't resend right away. If the two stations that just collided both resent after the same fixed wait, they'd collide again, forever. So each one waits a **random** backoff time T_B. Think of two people bumping into each other in a doorway: if both step aside and retry after exactly one second, they bump again. If each waits a random moment, one gets through.

The randomness grows with every failure. That's **binary exponential backoff**: after K failed attempts, pick **R at random from 0 to 2^K − 1**, then wait T_B = R × T_p (some versions use R × T_fr). After K_max attempts, usually 15, the station gives up.

**Step through** (7 steps):
1. A frame is ready. **K**, the number of failed attempts, starts at 0. The station sends at once. Pure ALOHA never checks the channel first.
2. It waits the time-out, **2 × T_p**. No ACK comes back, so it assumes a collision destroyed the frame.
3. K becomes **1**. Is K above K_max (15)? No, so it keeps trying.
4. R is picked from 0 to 2^1 − 1, so **0 or 1**. Say R = 1: it waits T_B = 1 × T_p, then goes back and sends again.
5. Second try, still no ACK. K becomes **2**, still not above 15.
6. Now R comes from 0 to 2^2 − 1, so **0, 1, 2 or 3**. The range **doubled**. Say R = 2: wait 2 × T_p.
7. Third try. The ACK arrives before the time-out: **success**. Had K ever gone above K_max, the station would have aborted instead.

**Interactive model (described, since it runs only in the app):** Step-through of the pure ALOHA flowchart: send, wait time-out 2Tp, no ACK, K=K+1, abort if K>Kmax (15), else R from 0..2^K-1, wait TB=R×Tp, resend; scenario R=1 then R=2 then success.

**Remember:** After K failed attempts, the station picks R at random from 0 to 2^K − 1 and waits TB = R × Tp. After Kmax attempts, usually 15, it gives up.

#### Backoff times with real numbers

*Label: Example · Chapter 3, slide 145 of 234 · teaching slide · id `ch3:backoff-times-with-real-numbers`*

Wireless ALOHA stations are at most **600 km** apart, and signals travel at **3 × 10^8 m/s**. What backoff times T_B are possible when K = 2?

**Worked example.**

First the propagation time: T_p = (600 × 10^3) / (3 × 10^8) = **2 ms**.

K = 2, so R ∈ {0, 1, 2, 3}.

T_B = R × T_p, so T_B ∈ **{0, 2, 4, 6} ms**. The station picks one of those four at random.

**Interactive model (described, since it runs only in the app):** Backoff model on the slide example: distance slider (default 600 km at 3e8 m/s, Tp = 2 ms) and K slider (default 2); dots show every TB = R x Tp, R in 0..2^K-1 (K=2: 0, 2, 4, 6 ms); "Two stations pick R" draws R for A and B and says whether they collide again (chance 1 in 2^K).

**Remember:** The possible backoff times TB are 0, Tp, 2Tp, … up to (2^K − 1) × Tp. With Tp = 2 ms and K = 2, they are 0, 2, 4 and 6 ms.

#### Pure ALOHA: the danger window is 2 × T_fr

*Label: Vulnerable time · Chapter 3, slide 146 of 234 · teaching slide · id `ch3:pure-aloha-the-danger-window-is-2-t-fr`*

The **vulnerable time** is the window during which *another* station starting to send would destroy your frame. All frames have the same transmission time T_fr.

Say your frame B starts at time t and ends at t + T_fr. If A starts anywhere in the T_fr **before** t, A's end collides with B's beginning. If C starts anywhere **during** B, B's end collides with C's beginning. Both halves count, so in pure ALOHA the vulnerable time is **2 × T_fr**.

Drag A or C below (or use the sliders) and watch when they touch B.

**Interactive model (described, since it runs only in the app):** The slide's pure ALOHA vulnerable-time figure: B fixed from t to t+Tfr, A and C draggable (defaults t-0.8Tfr and t+0.75Tfr, both colliding). A frame hits B when its start is strictly within Tfr of t, so the vulnerable time is 2 x Tfr; captions read "A's end collides with B's beginning" etc.

**Remember:** In pure ALOHA the vulnerable time is 2 × Tfr. No other station may start in the Tfr before your frame starts, or in the Tfr while it is being sent.

#### What a collision-free frame needs

*Label: Example · Chapter 3, slide 147 of 234 · teaching slide · id `ch3:what-a-collision-free-frame-needs`*

A pure ALOHA network sends **200-bit** frames on a shared **200-kbps** channel. What has to be true for a frame to get through?

**Worked example.**

T_fr = 200 bits / 200 kbps = **1 ms**.

Vulnerable time = 2 × 1 ms = **2 ms**. So **no other station may start in the 1 ms before this frame starts, nor during the 1 ms while it's being sent**.

**Interactive model (described, since it runs only in the app):** Window model on a fixed -10..12 ms axis: frame bits slider (default 200), rate buttons (default 200 kbps), pure/slotted. Tfr = bits/rate (default 1 ms); vulnerable time 2Tfr pure (2 ms), Tfr slotted. Pure: no other station may start in the Tfr before or during the frame.

**Remember:** Always find Tfr first: frame bits / rate, here 200 bits / 200 kbps = 1 ms. The vulnerable time, G and S are all built from Tfr.

#### Only start at the beginning of a slot

*Label: Slotted ALOHA · Chapter 3, slide 148 of 234 · teaching slide · id `ch3:only-start-at-the-beginning-of-a-slot`*

Slotted ALOHA attacks half of the vulnerable time. **Time is divided into slots** of length T_fr, and a station may **send only at the start of a slot**. If a frame becomes ready in the middle of a slot, it waits for the next one.

Think of a metro that only leaves at fixed times. You can't jump onto a train halfway through its departure. Trouble only happens when two people pick the **same train**. Here too, **collisions still happen when two stations pick the same slot**, but a frame can no longer be hit halfway through.

**Interactive model (described, since it runs only in the app):** The slide's slotted ALOHA figure (4 stations, 8 frames, 6 slots) with frames draggable into whole slots; survivors recomputed live. Default: 4 of 8 survive (slot 2 has Stations 2 and 3, slot 3 has Stations 1 and 4).

**Remember:** In slotted ALOHA a station may start only at the beginning of a slot. Two stations that pick the same slot still collide, but a frame can no longer be hit halfway through.

#### Slotted ALOHA: the window shrinks to T_fr

*Label: Vulnerable time · Chapter 3, slide 149 of 234 · teaching slide · id `ch3:slotted-aloha-the-window-shrinks-to-t-fr`*

Your frame B starts at a slot boundary t. Who can hit it? Nobody can start halfway through B's slot, and A, who started in the slot before, has already finished. The only danger is a station like C whose frame became ready during the previous slot, from t − T_fr to t, because it will also start at t.

So the slotted ALOHA vulnerable time is **T_fr, half of pure ALOHA**. Move the moment C's frame becomes ready and watch which slot it lands in.

**Interactive model (described, since it runs only in the app):** The slide's slotted ALOHA vulnerable-time figure: A in the slot before t, B in the slot from t; slider/drag for when C's frame becomes ready (default t-0.5Tfr). C starts at the next slot boundary; ready in (t-Tfr, t] means it lands in B's slot and B collides with C. Vulnerable time Tfr.

**Remember:** The slotted ALOHA vulnerable time is Tfr, half of the pure ALOHA window of 2 × Tfr.

#### Quick check: D1 · Vulnerable time

*Chapter 3, slide 150 of 234 · quick check · id `ch3:d1-vulnerable-time-5990`*

**Question:** D1. Stations in an ALOHA network send frames of **1000 bits** at **1 Mbps**. What is the vulnerable time for **pure** ALOHA, and for **slotted** ALOHA?

- **A.** Pure 1 ms, slotted 0.5 ms
- **B.** Pure 2 ms, slotted 1 ms  (correct)
- **C.** Pure 1 ms, slotted 2 ms
- **D.** Pure 2 ms, slotted 2 ms

**Answer:** B. Pure 2 ms, slotted 1 ms

**Why:** T_fr = 1000 bits / 1 Mbps = **1 ms**. Pure ALOHA: 2 × T_fr = **2 ms**. Slotted ALOHA halves it to **1 ms**.

**Why not the others:**
- A: That takes 1 ms as the pure window. 1 ms is T_fr, and pure ALOHA's window is twice T_fr.
- C: Swapped. Pure ALOHA has the bigger window, because a frame can be hit from both sides.
- D: Slots remove the half of the window before t, so slotted is half of pure.

**Hint:** Find T_fr = bits / rate first. Pure is 2 × T_fr, slotted is T_fr.

*Source: Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 15, class activity D1 (also book Q3-20)*

#### Quick check: vulnerable time

*Chapter 3, slide 151 of 234 · quick check · id `ch3:check-vulnerable-time-2c5a`*

**Question:** A **slotted** ALOHA network sends 500-bit frames at 250 kbps. What is the vulnerable time?

- **A.** 1 ms
- **B.** 2 ms  (correct)
- **C.** 4 ms
- **D.** 0.5 ms

**Answer:** B. 2 ms

**Why:** T_fr = 500 / 250,000 = **2 ms**. Slotted ALOHA's vulnerable time is exactly T_fr, so **2 ms**.

**Why not the others:**
- A: That halves T_fr. Slotted ALOHA's window **is** T_fr; it's half of the pure window, not half of T_fr.
- C: 4 ms = 2 × T_fr, the **pure** ALOHA answer.
- D: 0.5 ms is 250/500, the division upside down.

**Hint:** Find T_fr = bits / rate first. Then which multiple of it is slotted?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 14*

#### How much of the channel does useful work

*Label: Throughput · Chapter 3, slide 152 of 234 · teaching slide · id `ch3:how-much-of-the-channel-does-useful-work`*

Two numbers describe an ALOHA channel. **G** is the **offered load**: the average number of frames the stations try to send per frame time T_fr, counting new frames and retransmissions. **S** is the **throughput**: the average number of frames per T_fr that actually get through. S is also the fraction of the channel's capacity doing useful work.

For a frame to survive, nobody else may start in its vulnerable time. With G attempts per T_fr on average, the chance that nobody starts in a window of 2T_fr is e^−2G (this comes from probability; you only need to use the result). So:

Formula: Pure: S = G·e^−2G Slotted: S = G·e^−G

Too few attempts and the channel sits idle. Too many and almost everything collides. The best point is in between: pure ALOHA peaks at **S_max = 0.184 at G = ½**, slotted ALOHA at 0.368 at G = 1.

**Interactive model (described, since it runs only in the app):** Plot of S = G e^-2G (pure) and S = G e^-G (slotted) with a G slider; peaks 0.184 at G=1/2 and 0.368 at G=1.

**Remember:** Pure ALOHA throughput is S = G·e^(−2G), which peaks at 0.184 when G = ½. Slotted ALOHA throughput is S = G·e^(−G), which peaks at 0.368 when G = 1.

#### Watch the formula come true

*Label: ALOHA lab · Chapter 3, slide 153 of 234 · teaching slide · id `ch3:watch-the-formula-come-true`*

The formulas assume frames are offered at random times with an average of G per T_fr. This lab does exactly that: it throws random frames at the channel, marks which ones collide, and counts the survivors over thousands of frame times.

Run it a few times at the same G. Single runs bounce around, but the long-run measured S lands on the formula. Then try slotted at G = 1 and pure at G = ½ and compare the **best each version can do**.

**Interactive model (described, since it runs only in the app):** Random-traffic ALOHA simulator: Poisson attempts at load G, colours survivors/collisions, compares measured S over 3000 frame times with the formula.

#### Pure ALOHA throughput in frames per second

*Label: Example · Chapter 3, slide 154 of 234 · teaching slide · id `ch3:pure-aloha-throughput-in-frames-per-second`*

Same channel as before: **200-bit** frames, **200 kbps**, so T_fr = 1 ms and the channel could carry at most 1000 frames per second. How many frames survive at different loads?

To get G from frames per second, multiply by T_fr: 500 frames/s × 1 ms = 0.5 frames per T_fr. Then, the way your slides and the book do it, **frames that survive = S × frames offered**.

**Worked example.**

At G = ½: S = ½ × e^−1 = 0.184, and 500 × 0.184 = **92 frames/s**. That's the best pure ALOHA can do here, and **even then only 18.4% get through**.

Strictly, S counts successful frames per frame time, which would give S / T_fr = 184 here. Your slides and the book print 92, 38 and 135, so use S × frames offered for this kind of question, and S_max × capacity for "maximum frames per second".

**On the board:**

| Frames/s offered | G | S = G·e^−2G | Frames that survive |
|---|---|---|---|
| 1000 | 1 | 0.135 | 135 |
| **500** | **½** | **0.184** | **92** |
| 250 | ¼ | 0.152 | 38 |

**Interactive model (described, since it runs only in the app):** Model under the slide table: offered frames/s slider (default 500) on the 200-bit, 200-kbps channel (Tfr 1 ms): G = offered x 1 ms, S = G e^-2G, survivors = S x offered (slide method: 1000 gives 135, 500 gives 92, 250 gives 38); 10x10 grid shows round(100 S) survivors per 100 offered and the matching table row highlights.

**Remember:** To get G, multiply the offered frames per second by Tfr. Then, as on your slides, the frames that survive are S × the frames offered.

#### Quick check: D2 · Changing the load

*Chapter 3, slide 155 of 234 · quick check · id `ch3:d2-changing-the-load-cfb7`*

**Question:** D2. A pure ALOHA network runs at **G = ½**. What happens to the throughput if G rises to **1**? If it falls to **¼**?

- **A.** Rises in both cases
- **B.** Falls in both cases  (correct)
- **C.** Rises, then falls
- **D.** Falls, then rises

**Answer:** B. Falls in both cases

**Why:** Pure ALOHA peaks at G = ½, where S = 0.184. At G = 1, S drops to 0.135, because more frames means more collisions. At G = ¼, S drops to 0.152, because with fewer frames the channel sits idle. Moving G away from ½ in either direction lowers S.

**Why not the others:**
- A: S = G·e^−2G is already at its maximum at G = ½, so it can't rise either way.
- C: More load at the peak means more collisions: 0.135, lower than 0.184.
- D: Less load leaves the channel idle: ¼ × e^−½ = 0.152, lower than 0.184.

**Hint:** At which G does pure ALOHA throughput peak, and what is S there?

*Source: Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 19, class activity D2 (also book Q3-21)*

#### Same channel, two versions

*Label: Pure versus slotted · Chapter 3, slide 156 of 234 · teaching slide · id `ch3:same-channel-two-versions`*

Put both versions on the same 200-kbps channel with 200-bit frames. At every load slotted does better, and in this table the gap grows as the load rises.

**On the board:**

| Frames/s | G | Pure S | Pure survive | Slotted S | Slotted survive |
|---|---|---|---|---|---|
| 1000 | 1 | 0.135 | 135 | **0.368** | **368** |
| 500 | ½ | **0.184** | **92** | 0.303 | 151 |
| 250 | ¼ | 0.152 | 38 | 0.195 | 49 |

|   | Vulnerable time | Max throughput |
|---|---|---|
| **Pure ALOHA** | 2 × T_fr | 18.4% at G = ½ |
| **Slotted ALOHA** | T_fr | 36.8% at G = 1 |

**Interactive model (described, since it runs only in the app):** Same offered-load model with pure and slotted side by side: slotted S = G e^-G; slide rows 1000: 0.368/368, 500: 0.303/151 (exactly 151.6), 250: 0.195/49; pure 135/92/38.

**Remember:** Halving the vulnerable time doubles the best throughput: 18.4% becomes 36.8%.

#### Quick check: D3 · How many frames get through

*Chapter 3, slide 157 of 234 · quick check · id `ch3:d3-how-many-frames-get-through-c8db`*

**Question:** D3. A pure ALOHA network has a data rate of **10 Mbps**. What is the maximum number of **1000-bit** frames per second it can deliver successfully? And if it were slotted ALOHA?

- **A.** Pure 1840, slotted 3680 frames/s  (correct)
- **B.** Pure 10,000, slotted 10,000 frames/s
- **C.** Pure 3680, slotted 1840 frames/s
- **D.** Pure 184, slotted 368 frames/s

**Answer:** A. Pure 1840, slotted 3680 frames/s

**Why:** T_fr = 1000 / 10 Mbps = **100 µs**, so the channel carries at most **10,000 frames/s**. Pure: 0.184 × 10,000 = **1840 frames/s**. Slotted: 0.368 × 10,000 = **3680 frames/s**.

**Why not the others:**
- B: 10,000 frames/s is the raw capacity. Only S_max of it gets through.
- C: Swapped. Slotted ALOHA delivers twice as much as pure.
- D: That multiplies S_max by 1000, the frame size. Multiply by the capacity, 10,000 frames/s.

**Hint:** Capacity in frames per second first, then multiply by S_max.

*Source: Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 22, class activity D3 (also book P3-24)*

#### Quick check: ALOHA throughput

*Chapter 3, slide 158 of 234 · quick check · id `ch3:check-aloha-throughput-02dc`*

**Question:** Slotted ALOHA reaches its **maximum** throughput when G is:

- **A.** ½
- **B.** 1  (correct)
- **C.** 2
- **D.** 0.368

**Answer:** B. 1

**Why:** S = G·e^−G peaks at **G = 1**, one attempt per slot on average, giving S = e^−1 = 0.368.

**Why not the others:**
- A: G = ½ is where **pure** ALOHA peaks.
- C: At G = 2 there are too many collisions: S = 2e^−2 ≈ 0.27.
- D: 0.368 is the maximum **S**, not the G that produces it.

**Hint:** One frame per slot on average sounds about right, doesn't it?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 17*

#### Listen before you talk

*Label: CSMA · Chapter 3, slide 159 of 234 · teaching slide · id `ch3:listen-before-you-talk`*

ALOHA's weakness is that it sends blind. **CSMA** (carrier sense multiple access) fixes the obvious part: **listen to the medium before sending**. If someone else is talking, don't start. It's called "sense before transmit" or "listen before talk", exactly what you do on a group call.

This reduces collisions, but it **can't eliminate them**. The reason is **propagation delay**. A station may sense the channel idle only because the first bit from another station hasn't reached it yet.

**Interactive model (described, since it runs only in the app):** Model: B starts a 10 us frame at 0, C is Tp = 5 us away; slider for when C wants to send (default 2 us) and CSMA/ALOHA toggle. CSMA: before 5 us C hears idle and collides, 5 to 15 us it hears busy and waits, after 15 us it sends safely. ALOHA: collides anywhere before 15 us.

**Remember:** CSMA listens to the medium before sending. It can still collide, because another station's first bit may not have reached it yet (propagation delay).

#### Two stations, both sure the line is free

*Label: Why CSMA still collides · Chapter 3, slide 160 of 234 · teaching slide · id `ch3:two-stations-both-sure-the-line-is-free`*

The diagram is a **space-time diagram**. Stations sit along the top, at their places on the cable. Time runs **down**. A signal leaves a station and spreads both ways along the cable, so its edge is a slanted line: the farther away, the later it arrives.

**Step through** (4 steps):
1. **t_1:** B senses the channel, finds it idle, and starts sending. Its first bit spreads out in both directions.
2. **t_2:** C senses the channel. B's first bit is still on its way and hasn't reached C, so C hears **idle** and starts sending too.
3. The two signals meet on the cable: **collision**. Everything past that point carries both signals added together, so **both frames are destroyed**.
4. Plain CSMA has no rule for this. Both stations keep sending their whole frames into a dead channel. Fixing that waste is exactly what CSMA/CD adds.

**Interactive model (described, since it runs only in the app):** Step-through space-time diagram: B senses idle and sends at t1, C senses idle at t2 before B's bit arrives, signals collide, plain CSMA keeps sending.

**Remember:** A station senses idle until the other station's first bit physically arrives.

#### CSMA: the danger window is T_p

*Label: Vulnerable time · Chapter 3, slide 161 of 234 · teaching slide · id `ch3:csma-the-danger-window-is-t-p`*

When A starts sending, its first bit needs time to spread along the cable. Any station it hasn't reached yet still senses idle, and might start. Once the first bit reaches the far end, **every station hears A** and holds off.

So the CSMA vulnerable time is the time for the first bit to cross the whole medium: **T_p, the end-to-end propagation time**. Compare that with ALOHA: there it was measured in frame times, and here it's only the propagation time, usually much shorter.

**Interactive model (described, since it runs only in the app):** Slider of time since A started (in Tp units); stations B (0.25), C (0.6), D (1.0) turn busy when A's first bit reaches them; vulnerable time is Tp.

**Remember:** CSMA vulnerable time = Tp, the maximum propagation time.

#### Follow one frame down the wire

*Label: D4 · Example · Chapter 3, slide 162 of 234 · teaching slide · id `ch3:follow-one-frame-down-the-wire`*

Your slides ask this as D4: propagation delay **T_p = 5 µs**, frame transmission time **T_fr = 10 µs**. When does the first bit reach the destination, when does the last bit arrive, and how long is the medium carrying this frame?

Press play, or drag the time, and watch the frame stretch out along the cable. The first bit only has to travel. The last bit leaves T_fr later and then travels the same way.

**Interactive model (described, since it runs only in the app):** D4 model: Tp slider (default 5 us), Tfr slider (default 10 us), time scrubber and play; the frame stretches along the cable. First bit arrives at Tp = 5, last bit Tfr = 10 after the first (at 15), medium busy Tfr + Tp = 15 us.

**Remember:** First bit arrives after Tp. Last bit arrives Tfr after the first. The medium carries the frame for Tfr + Tp.

*Source: Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 27, class activity D4 (also book Q3-22)*

#### Quick check: CSMA

*Chapter 3, slide 163 of 234 · quick check · id `ch3:check-csma-b74c`*

**Question:** Why can CSMA **not** eliminate collisions?

- **A.** Stations stop sensing once they start sending
- **B.** A station may sense idle because another station's first bit hasn't reached it yet  (correct)
- **C.** Frames are longer than the propagation time
- **D.** CSMA has no acknowledgments

**Answer:** B. A station may sense idle because another station's first bit hasn't reached it yet

**Why:** Carrier sense only tells a station what has **already arrived**. Within T_p of someone starting, a far station still hears silence. That's propagation delay.

**Why not the others:**
- A: Plain CSMA stations do stop sensing once they send, but that explains why collisions are **wasteful**, not why they happen.
- C: Long frames don't cause collisions; the delay before the first bit arrives does.
- D: An ACK only tells the sender whether its frame arrived. It has nothing to do with whether two frames collide.

**Hint:** What does a station hear in the microseconds before another station's signal reaches it?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 25*

#### The channel is busy. Now what?

*Label: Persistence methods · Chapter 3, slide 164 of 234 · teaching slide · id `ch3:the-channel-is-busy-now-what`*

Carrier sense raises two new questions: what should a station do if the channel is **busy**, and what should it do the moment it's **idle**? The three answers are the **persistence methods**.

Picture three people waiting outside a meeting room. The **1-persistent** one stands with a hand on the handle and walks in the instant the door opens. The **nonpersistent** one goes off for a random amount of time and checks again later. The **p-persistent** one waits at the door too, but when it opens, they **flip a weighted coin**: go in with probability p, otherwise wait a moment and look again.

**On the board:**

*Figure (drawn diagram). Labels: a. 1-persistent; busy; transmit at once; continuously sense; b. Nonpersistent; sense; wait; wait (random); idle: transmit; idle, wasted; c. p-persistent; R > p:; wait a slot; R ≤ p: transmit; slot boundaries.*

**Remember:** A 1-persistent station sends the instant the channel goes idle. A nonpersistent station that finds it busy waits a random time and senses again. A p-persistent station that finds it idle sends with probability p, otherwise it waits one slot and senses again.

#### The three rules, step by step

*Label: Persistence methods · Chapter 3, slide 165 of 234 · teaching slide · id `ch3:the-three-rules-step-by-step`*

Each method is a small loop. Read them the way the flow diagrams on your slides are drawn.

**Worked example.**

With p = 0.2, a station that finds the channel idle sends in this slot only 20% of the time. 80% of the time it waits one slot and looks again. If five stations are waiting, on average just one of them jumps in per slot, instead of all five at once.

**On the board:**

1-persistent

**Busy:** keep sensing, continuously.

**Idle:** send **at once** (probability 1).

Nonpersistent

**Busy:** wait a **random** time, then sense again.

**Idle:** send at once.

p-persistent

**Busy:** keep sensing.

**Idle:** pick a random number R from 0 to 1. If R ≤ p, send. Otherwise wait **one slot** and sense again.

**Busy in that next slot:** back off **as if a collision occurred**.

**Remember:** Only nonpersistent waits a random time when busy. Only p-persistent hesitates when idle.

#### Same busy channel, three strategies

*Label: Persistence race · Chapter 3, slide 166 of 234 · teaching slide · id `ch3:same-busy-channel-three-strategies`*

Several stations have frames ready while the channel is busy. The channel goes idle at time 0. Run the race and see what each method does with that moment. The time unit is one slot, the maximum propagation time.

Watch two numbers: how often the first attempt **collides**, and how long the channel sits **idle** before anyone sends. Each method trades one against the other, and **p-persistent lets you tune the trade**.

**Interactive model (described, since it runs only in the app):** Persistence race: n waiting stations when channel goes idle; 1-persistent always collides (n≥2), nonpersistent re-senses at random times (collide if two within 1 slot), p-persistent sends per slot with probability p; stats over 2000 runs.

#### Which method when

*Label: Comparing · Chapter 3, slide 167 of 234 · teaching slide · id `ch3:which-method-when`*

1-persistent wastes no idle time but collides whenever two stations were waiting. Nonpersistent rarely collides but leaves the medium idle while everyone is off waiting. **p-persistent combines the advantages of the other two**.

**On the board:**

| Method | Channel busy | Channel idle | Collision chance | Efficiency |
|---|---|---|---|---|
| **1-persistent** | Keep sensing | Send at once | Highest | High, used by Ethernet |
| **Nonpersistent** | Wait random time, sense again | Send at once | Low | Lower: medium left idle |
| **p-persistent** | Wait for the next slot | Send with probability p | Reduced | Good, best of both |

**Interactive model (described, since it runs only in the app):** p-persistent trade-off plot (exact, DL.p_persistent): n waiting stations (default 5) and p on a log slider (default 0.2). Shows % of first attempts that collide (n=5, p=0.2: 39%) and mean idle slots before anyone sends (0.49); p = 1 is 1-persistent (100%, 0 idle).

**Remember:** 1-persistent never leaves the channel idle but has the most collisions. Nonpersistent has the fewest collisions but leaves the channel idle the most. p-persistent sits in between and combines the advantages of both.

#### Who wins as the load grows

*Label: Throughput comparison · Chapter 3, slide 168 of 234 · teaching slide · id `ch3:who-wins-as-the-load-grows`*

Your slides compare every protocol so far on one chart of throughput S against offered load G. The ALOHA curves you already know exactly. The CSMA curves sit far higher, because carrier sense removes most collisions before they start.

Notice the shape. Every curve that pounces (1-persistent, 0.5-persistent) **falls** under heavy load, because more stations pounce at once. 0.1-persistent lasts longer (it peaks near 0.9 around G ≈ 2.5) but it also drops, to about 0.67 at G = 9. Only 0.01-persistent and nonpersistent are still at or near their best at G = 9. Caution costs a little at light load and **pays off under heavy load**.

**Interactive model (described, since it runs only in the app):** The slide's throughput comparison chart with a G slider (0..9, default 1) and a ranked list at that G. ALOHA exact (pure 0.184 at G=1/2, slotted 0.368 at G=1); CSMA curves traced from the slide figure, about +/-0.02: 1-persistent peaks ~0.54 near G=1, 0.5-persistent ~0.70 at 1.5, 0.1-persistent ~0.91 at 2.5 and ~0.67 at 9, nonpersistent ~0.90 at 9, 0.01-persistent ~0.99 from G=3.

**Remember:** Under heavy load the cautious methods, nonpersistent and 0.01-persistent, keep the highest throughput. Pure ALOHA has the lowest throughput at every load.

#### Quick check: persistence

*Chapter 3, slide 169 of 234 · quick check · id `ch3:check-persistence-25f5`*

**Question:** A station uses p-persistent CSMA with p = 0.3 and finds the channel **idle**. What does it do?

- **A.** Sends immediately
- **B.** Sends with probability 0.3; otherwise waits one slot and senses again  (correct)
- **C.** Waits a random time, then senses again
- **D.** Keeps sensing until the channel becomes busy

**Answer:** B. Sends with probability 0.3; otherwise waits one slot and senses again

**Why:** That's the p-persistent rule for an idle channel: send with probability **p**, otherwise wait **one slot** and check again.

**Why not the others:**
- A: That's 1-persistent (and nonpersistent) on an idle channel.
- C: That's what nonpersistent does when the channel is **busy**.
- D: Nobody waits for a busy channel. Sensing is for finding it idle.

**Hint:** p is a probability. Does the station use it when the channel is busy, or when it is idle?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 29*

#### Keep listening while you send

*Label: CSMA/CD · Chapter 3, slide 170 of 234 · teaching slide · id `ch3:keep-listening-while-you-send`*

Plain CSMA says nothing about what to do **after** a collision. Both stations just keep sending dead frames. **CSMA/CD** (collision detection) adds one rule: **keep monitoring the medium while you send**.

Think of talking in a group. You keep listening while you speak, and if someone else starts at the same moment, you stop mid-sentence, say "sorry", wait a moment, and try again. In CSMA/CD terms: if no collision is detected, the transmission is complete. If a collision is detected, the station **stops**, sends a short **jamming signal** so every station knows, **backs off**, and resends.

For this to work, **transmitting and receiving are continuous and simultaneous**: the station hears the medium during every bit it sends.

**Remember:** In CSMA/CD a station keeps listening while it sends. If it detects a collision, it stops, sends a jamming signal, backs off, and resends.

#### Who finds out, and when

*Label: Collision of the first bits · Chapter 3, slide 171 of 234 · teaching slide · id `ch3:who-finds-out-and-when`*

Here's a collision with real numbers. A and C are T_p = **15 µs** apart. A starts at t_1 = 0 and C starts at t_2 = 10 µs. A station **detects** the collision the moment the other station's **first bit** reaches it.

**Step through** (4 steps):
1. **t_1 = 0:** A senses idle and starts. Its first bit heads toward C.
2. **t_2 = 10 µs:** C senses idle, because A's first bit only reaches C at 15 µs. C starts sending.
3. **t_3 = 15 µs:** A's first bit reaches C. C hears a signal that isn't its own, **detects the collision and aborts**. C sent for t_3 − t_2 = **5 µs**.
4. **t_4 = t_2 + 15 = 25 µs:** C's first bit reaches A. A detects and aborts. A sent for t_4 − t_1 = **25 µs**. Each sender learns at **the moment the other's first bit arrives**.

**Interactive model (described, since it runs only in the app):** Step-through: A and C Tp=15 µs apart, A starts 0, C at 10; C detects at 15 and aborts (sent 5 µs), A detects at 25 and aborts (sent 25 µs).

**Remember:** Each station detects the collision when the other station's first bit reaches it. C detects at t3 = t1 + Tp (15 µs), and A detects at t4 = t2 + Tp (25 µs).

#### Collision detection cuts the waste short

*Label: Collision and abortion · Chapter 3, slide 172 of 234 · teaching slide · id `ch3:collision-detection-cuts-the-waste-short`*

Without collision detection, both stations would send their whole frames after the collision, and the channel would be wasted for all of it. With CSMA/CD each station **aborts** as soon as it detects, so only **part of A's frame** and **part of C's frame** ever go out.

Toggle collision detection and compare the two diagrams. The shaded area is time the channel spends carrying a frame. With CD, **the dead frames are cut short** and the channel is free again much sooner.

**Interactive model (described, since it runs only in the app):** Toggle collision detection on the same A/C collision: with CD the channel clears by about 40 µs, without CD dead signal lasts until 85 µs.

**Remember:** With CD, each station stops the moment it detects, so collisions waste much less time.

#### Quick check: CSMA/CD

*Chapter 3, slide 173 of 234 · quick check · id `ch3:check-csma-cd-2701`*

**Question:** In CSMA/CD, how does station A learn that its frame collided?

- **A.** No acknowledgment arrives before the time-out
- **B.** It senses another signal on the medium while it is still transmitting  (correct)
- **C.** The receiver sends back a negative acknowledgment
- **D.** It checks the medium once after it finishes sending

**Answer:** B. It senses another signal on the medium while it is still transmitting

**Why:** CSMA/CD transmits and receives **at the same time**. A detects the collision when it hears a foreign signal (energy) **while still sending**.

**Why not the others:**
- A: That's how **ALOHA** finds out. CSMA/CD needs no ACK to detect a collision.
- C: No NAK is involved. The receiver gets garbage and does nothing.
- D: After it finishes, it has stopped listening for collisions. That's exactly why the frame must be long enough.

**Hint:** The D in CSMA/CD is detection. When is the sending station listening for a collision?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 33*

#### Picture the frame as a snake on the wire

*Label: Bits on the cable · Chapter 3, slide 174 of 234 · teaching slide · id `ch3:picture-the-frame-as-a-snake-on-the-wire`*

Here's a picture that makes the next slide easy. Bits don't jump from end to end. They travel along the cable at speed V, one behind another. At a data rate R, each bit takes 1/R seconds to send, and in that time the previous bit moves V/R meters. So:

Formula: bits per meter = R / V bit length of the medium L_b = L_m × R / V

The bit length L_b is how many bits the cable holds at once. A frame of F_b bits is a "snake" F_b / (R/V) meters long. Comparing the two tells you whether the sender is still sending when its first bit reaches the far end, because **a = T_p / T_fr = L_b / F_b**.

Not on your slides: this comes from the book's problems P3-16 to P3-18.

**Worked example.**

At **100 Mbps** with V = 2 × 10^8 m/s: 10^8 / (2 × 10^8) = **0.5 bit per meter**, so one bit is 2 m long. A **200 m** cable holds 200 × 0.5 = **100 bits**.

**Interactive model (described, since it runs only in the app):** Bits-on-the-cable calculator (bits per meter = R/V, cable bit length, frame length in meters vs round trip). Example values: 100 Mbps gives 0.5 bit per meter, 200 m holds 100 bits; 1 Gbps on 50 m holds 250 bits.

**Remember:** Each meter of cable holds R / V bits, so a cable Lm meters long holds Lm × R / V bits. At 100 Mbps, a 200 m cable holds 100 bits.

#### T_fr ≥ 2 × T_p: where Ethernet's 64 bytes come from

*Label: Minimum frame size · Chapter 3, slide 175 of 234 · teaching slide · id `ch3:t-fr-2-t-p-where-ethernets-64-bytes-come`*

CSMA/CD has a catch. A station only detects a collision **while it is still transmitting**. Once the last bit is out, it stops listening and assumes success. So the sender must still be sending when the news of a collision gets back to it.

Take the worst case. A starts. B, at the far end, starts just before A's first bit arrives, almost T_p later. The collision happens right next to B, and B's signal then has to travel all the way back to A, another T_p. A hears it almost **2 × T_p** after it started. So:

Formula: **T_fr ≥ 2 × T_p**

In snake terms, the frame must be at least twice as long as the cable's bit length.

**Worked example.**

Standard Ethernet: **10 Mbps**, maximum T_p = **25.6 µs**.

T_fr = 2 × 25.6 µs = **51.2 µs**, and 10 Mbps × 51.2 µs = **512 bits = 64 bytes**.

That is exactly Ethernet's minimum frame of 64 bytes in Chapter 4. It isn't an arbitrary number: it's the round trip of the longest allowed network, in bits.

**Interactive model (described, since it runs only in the app):** Minimum frame model: rate buttons (default 10 Mbps), max Tp slider (default 25.6 us), frame size slider (default 64 bytes). Bars compare the round trip 2Tp (51.2 us) with Tfr = F/R; Fmin = 2 x Tp x R = 512 bits = 64 bytes; a smaller frame shows the red gap where A has stopped listening.

**Remember:** A frame must last at least one round trip, Tfr ≥ 2 × Tp, so the sender is still sending when news of a collision returns. The minimum frame is Fmin = 2 × Tp × R, which for 10 Mbps Ethernet is 512 bits = 64 bytes.

#### Who hears the collision?

*Label: Space-time lab · Chapter 3, slide 176 of 234 · teaching slide · id `ch3:who-hears-the-collision`*

This is the whole module in one picture. A sits on the left and B on the right, T_p apart. Time runs down. Each parallelogram is a frame spreading along the cable. Set T_p, T_fr and the moment B senses the channel, **make your call**, then reveal.

Things to try. Keep T_fr below 2T_p and move B's start toward T_p: A stops hearing the collision. Push B past T_p: B now senses busy and waits, so **nothing collides**. Then load the Ethernet preset and check the worst case is still caught.

**Interactive model (described, since it runs only in the app):** Centerpiece space-time lab: sliders Tp, Tfr, B sense time (A starts at 0), CD on/off, predictions for collide / A detects / B detects then reveal. Rules: B senses busy if tB ≥ Tp (then waits until Tp+Tfr); else collision, A detects iff tB+Tp ≤ Tfr, B detects iff Tp ≤ tB+Tfr. Use DL.csma_detect.

#### Quick check: D5 · Can every collision be detected

*Chapter 3, slide 177 of 234 · quick check · id `ch3:d5-can-every-collision-be-detected-9d9f`*

**Question:** D5. T_p = **3 µs** and T_fr = **5 µs** in a CSMA/CD network. Can a collision always be detected?

- **A.** Yes, because T_fr is longer than T_p
- **B.** No, because T_fr is less than 2 × T_p = 6 µs  (correct)
- **C.** Yes, because the receiver reports every collision
- **D.** No, because T_fr must be at least 4 × T_p

**Answer:** B. No, because T_fr is less than 2 × T_p = 6 µs

**Why:** CSMA/CD needs T_fr ≥ 2 × T_p = **6 µs**. A 5 µs frame can end before a collision near the far end gets back, so some collisions go unnoticed.

**Why not the others:**
- A: Longer than one way isn't enough. The news of the collision has to come back: a round trip.
- C: In CSMA/CD the **sender** detects collisions, while it is still sending. No receiver report is involved.
- D: The rule is one round trip, 2 × T_p, not two.

**Hint:** How long can the news of a collision take to get back to the sender?

*Source: Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 37, class activity D5, first part*

#### Quick check: D5 · Faster networks

*Chapter 3, slide 178 of 234 · quick check · id `ch3:d5-faster-networks-37cc`*

**Question:** D5. A 10-Mbps CSMA/CD network needs a minimum frame of **512 bits**. Keeping the network size fixed, what is the minimum frame at **100 Mbps**, **1 Gbps** and **10 Gbps**?

- **A.** 51.2, 5.12 and 0.512 bits
- **B.** 512 bits at every rate
- **C.** 5120, 51,200 and 512,000 bits  (correct)
- **D.** 1024, 2048 and 4096 bits

**Answer:** C. 5120, 51,200 and 512,000 bits

**Why:** Same network size means the same T_p, so the frame must still last 512 / 10 Mbps = **51.2 µs**. At higher rates more bits fit in 51.2 µs: **5120**, **51,200** and **512,000 bits**. The minimum frame grows in step with the rate.

**Why not the others:**
- A: Faster means each bit is shorter, so you need **more** bits to fill the same round trip, not fewer.
- B: 512 bits at 100 Mbps lasts only 5.12 µs, far less than the 51.2 µs round trip.
- D: Doubling each time doesn't match a rate that grows ten times each step.

**Hint:** The time the frame must last stays the same. What happens to the number of bits in that time?

*Source: Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 37, class activity D5, second part (also book P3-25)*

#### The full loop, with backoff

*Label: CSMA/CD procedure · Chapter 3, slide 179 of 234 · teaching slide · id `ch3:the-full-loop-with-backoff`*

Put everything together and you get the CSMA/CD flowchart. It reuses three pieces you already know: a **persistence method** to get onto the channel, the **transmit and receive** loop that runs until the frame is done or a collision is detected, and **binary exponential backoff** after a collision.

Two differences from ALOHA. There's no ACK and no time-out: if the frame finishes with no collision detected, that's **success**. And the backoff unit here is the frame time: **T_B = R × T_fr**, with R from 0 to 2^K − 1.

**Step through** (7 steps):
1. A frame is ready, K = 0. The station applies its **persistence method**. Ethernet uses 1-persistent: wait for idle, then go.
2. **Transmit and receive**, bit after bit, listening the whole time. The loop ends when the frame is done **or** a collision is detected.
3. A collision was detected. The station stops and sends a short **jamming signal**, then K becomes 1.
4. K < 15, so it tries again. R is picked from {0, 1}; say R = 1. It waits T_B = 1 × T_fr, then goes back to the persistence step.
5. Second try, another collision. Jam, and K becomes 2.
6. R now comes from {0, 1, 2, 3}; say R = 3. Wait 3 × T_fr.
7. Third try. The frame finishes and **no collision was detected**, so it's a **success**. If K had reached 15, the station would abort.

**Interactive model (described, since it runs only in the app):** Step-through of the CSMA/CD flowchart: persistence, transmit and receive, jam, K=K+1, K<15, R in 0..2^K-1, TB=R×Tfr; scenario R=1 then R=3 then success.

**Remember:** A CSMA/CD station uses its persistence method to get onto the channel, then transmits and listens at the same time. On a collision it sends a jamming signal and backs off R × Tfr. It aborts when K reaches 15.

#### How a station hears a collision

*Label: Energy, throughput, Ethernet · Chapter 3, slide 180 of 234 · teaching slide · id `ch3:how-a-station-hears-a-collision`*

How does a station "hear" a collision? It measures the **energy level** on the medium. **Zero** energy means the channel is idle. **Normal** energy means one frame is on it. **Double** energy, two signals added together, means a **collision**.

Your slides give two throughput figures for CSMA/CD: about **50%** for 1-persistent at G = 1, and up to **90%** for nonpersistent when G is between 3 and 8.

And the link to Chapter 4: **traditional 10-Mbps Ethernet is 1-persistent CSMA/CD**. Every rule in this module, sense, pounce, detect, jam, back off, T_fr ≥ 2T_p, is how that Ethernet works.

**Interactive model (described, since it runs only in the app):** The slide's energy-level figure with a time scrubber: A's frame (normal), idle, two collision bursts (double = A + B), idle, B's frame. Readout: zero = idle (may send), normal = one frame (busy), double = collision (stop, jam, back off).

**Remember:** Zero energy on the medium means idle, normal energy means one frame, and double energy means a collision. Classic Ethernet is 1-persistent CSMA/CD.

#### Quick check: D6 · May station B send

*Chapter 3, slide 181 of 234 · quick check · id `ch3:d6-may-station-b-send-6469`*

**Question:** D6. Stations A and B on a CSMA/CD bus are **2000 m** apart, and signals travel at **2 × 10^8 m/s**. A starts transmitting at t_1. May B start at **t_1 + 8 µs**, and what happens? May B start at **t_1 + 11 µs**?

- **A.** +8 µs: no, the channel is busy. +11 µs: no, it is busy
- **B.** +8 µs: yes, and a collision follows. +11 µs: no, the channel is busy at B  (correct)
- **C.** +8 µs: yes, and both frames get through. +11 µs: yes, and a collision follows
- **D.** +8 µs: no, the channel is busy. +11 µs: yes, and a collision follows

**Answer:** B. +8 µs: yes, and a collision follows. +11 µs: no, the channel is busy at B

**Why:** T_p = 2000 / (2 × 10^8) = **10 µs**. At t_1 + 8 µs A's first bit hasn't arrived, so B senses idle and may send, and a collision follows. At t_1 + 11 µs A's signal is already at B, so the channel is busy and B may not send.

**Why not the others:**
- A: At +8 µs A's first bit is still 2 µs away from B, so B hears nothing yet.
- C: If B sends at +8 µs, the two signals meet on the cable: a collision. And at +11 µs B hears A, so it must wait.
- D: It's the other way round: idle before T_p, busy after it.

**Hint:** Find T_p first. Before it, B hears silence. After it, B hears A.

*Source: Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 42, class activity D6 (also book P3-20)*

#### Quick check: D7 · Who detects the collision

*Chapter 3, slide 182 of 234 · quick check · id `ch3:d7-who-detects-the-collision-be0b`*

**Question:** D7. A bus with two stations: **T_fr = 40 µs**, **T_p = 25 µs**. A starts sending at **0 µs**, B starts at **23 µs**. a. Do the frames collide? b. Does A detect the collision? c. Does B detect it?

- **A.** a. Yes. b. Yes. c. Yes
- **B.** a. Yes. b. No. c. Yes  (correct)
- **C.** a. Yes. b. Yes. c. No
- **D.** a. No, so there is nothing to detect

**Answer:** B. a. Yes. b. No. c. Yes

**Why:** a. At 23 µs B senses idle, because A's first bit arrives only at 25 µs, so they collide. b. B's first bit reaches A at 23 + 25 = **48 µs**, but A finished at **40 µs**: A misses it. c. A's first bit reaches B at **25 µs**, while B sends until 63 µs: B detects. The root cause is T_fr = 40 < 2 × T_p = 50. Load the "D7" preset in the space-time lab to see it.

**Why not the others:**
- A: A is done at 40 µs, before B's signal arrives at 48 µs.
- C: B is still sending at 25 µs, when A's first bit arrives, so B does hear it.
- D: At 23 µs A's first bit is still 2 µs away from B, so B senses idle and sends.

**Hint:** Each station detects when the other's first bit arrives. Is it still sending then?

*Source: Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 44, class activity D7 (also book P3-22)*

#### Quick check: minimum frame

*Chapter 3, slide 183 of 234 · quick check · id `ch3:check-minimum-frame-e6be`*

**Question:** A CSMA/CD network runs at **100 Mbps** and its maximum propagation time is **5 µs**. What is the minimum frame size?

- **A.** 500 bits
- **B.** 1000 bits  (correct)
- **C.** 125 bits
- **D.** 2000 bits

**Answer:** B. 1000 bits

**Why:** T_fr ≥ 2 × 5 = **10 µs**, and 100 Mbps × 10 µs = **1000 bits** (125 bytes).

**Why not the others:**
- A: 500 bits = 100 Mbps × 5 µs. It forgets the round trip, the 2 in 2 × T_p.
- C: 125 is the answer in **bytes**, not bits.
- D: 2000 bits doubles twice: 4 × T_p.

**Hint:** The frame has to last a full round trip.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 36*

#### Quick check: who detects

*Chapter 3, slide 184 of 234 · quick check · id `ch3:check-who-detects-da67`*

**Question:** T_p = 20 µs and T_fr = 30 µs. A starts at 0 µs, B at the far end starts at 15 µs. Who detects the collision?

- **A.** Both A and B
- **B.** Only A
- **C.** Only B  (correct)
- **D.** Neither, because the frames don't collide

**Answer:** C. Only B

**Why:** B senses idle at 15 µs (A's first bit arrives at 20), so they collide. B hears A at **20 µs** while sending until 45: B detects. B's first bit reaches A at 15 + 20 = **35 µs**, but A finished at 30: A **misses** it. The rule T_fr ≥ 2T_p = 40 is broken.

**Why not the others:**
- A: A is done at 30 µs, before B's signal arrives at 35.
- B: It's the other way round here: B is still sending when A's first bit arrives at 20 µs.
- D: At 15 µs A's first bit is still 5 µs away from B, so B senses idle and sends.

**Hint:** Each station detects when the other's first bit arrives. Is it still sending then?

*Source: Adapted from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 44, class activity D7 (new times)*

#### A preview: avoid collisions you can't detect

*Label: CSMA/CA · Chapter 3, slide 185 of 234 · teaching slide · id `ch3:a-preview-avoid-collisions-you-cant-detect`*

**CSMA/CA** (collision avoidance) is the variation of CSMA used in **wireless LANs**. A wireless station can't reliably detect a collision while it sends: its own signal is far stronger than anything arriving from far away. So instead of detecting collisions, it **tries to avoid them**.

The flowchart on your slides uses three tools: an **interframe space** (IFS), a **contention window** of random slots, and an **RTS/CTS** handshake with an ACK at the end. You'll see the details with wireless LANs in Chapter 4. For now, read the loop once.

**On the board:**

Set K = 0. Sense the channel until it is **free** (carrier sense).

Even when it's free, wait an **IFS** first.

Choose R from 0 to 2^K − 1 and wait that many slots of the **contention window** (still sensing).

Send **RTS** (request to send) and set a timer. If no **CTS** (clear to send) comes back in time, add 1 to K, wait T_B and start over, or abort once K reaches the limit.

When the CTS arrives, wait another IFS, **send the frame** and set a timer.

If an **ACK** arrives before the time-out, the frame got through. If no ACK arrives, add 1 to K and try again.

**Remember:** A wireless station can't detect collisions while it sends, so CSMA/CA tries to avoid them. It waits an IFS, waits a random number of contention-window slots, does an RTS/CTS handshake, and expects an ACK.

#### Module 4 on one page

*Label: Summary · Chapter 3, slide 186 of 234 · teaching slide · id `ch3:module-4-on-one-page`*

Here are the four questions from the start, answered by each protocol, plus the two numbers exams love: the vulnerable time and the best throughput. If you can rebuild this table from memory, you know the module.

Next, Module 5 asks: what if the stations **take turns** instead of competing?

**On the board:**

|   | Pure ALOHA | Slotted ALOHA | CSMA | CSMA/CD |
|---|---|---|---|---|
| **When send?** | Any time | Start of a slot | When sensed idle | When sensed idle (Ethernet: 1-persistent) |
| **If busy?** | Doesn't check | Doesn't check | Persistence method | Persistence method |
| **Learns result** | ACK before time-out 2T_p | ACK before time-out | Not defined by CSMA | Listens while sending |
| **After collision** | Backoff R × T_p, resend | Backoff, resend | Not defined by CSMA | Jam, backoff R × T_fr, resend |
| **Vulnerable time** | 2 × T_fr | T_fr | T_p | T_p |
| **Best throughput** | 18.4% at G = ½ | 36.8% at G = 1 | see the chart | about 50% (1-persistent, G = 1); up to 90% (nonpersistent, G = 3 to 8) |

**Remember:** Pure ALOHA has a vulnerable time of 2Tfr and peaks at 18.4%. Slotted ALOHA has Tfr and peaks at 36.8%. CSMA has a vulnerable time of Tp, and CSMA/CD needs Tfr ≥ 2Tp.

#### Quick check: mixed

*Chapter 3, slide 187 of 234 · quick check · id `ch3:check-mixed-e362`*

**Question:** Which pairing is correct?

- **A.** Pure ALOHA: vulnerable time T_fr
- **B.** Slotted ALOHA: maximum throughput 36.8% at G = 1  (correct)
- **C.** CSMA: vulnerable time 2 × T_p
- **D.** CSMA/CD: T_fr ≥ T_p

**Answer:** B. Slotted ALOHA: maximum throughput 36.8% at G = 1

**Why:** Slotted ALOHA: S = G·e^−G peaks at **G = 1** with **0.368**.

**Why not the others:**
- A: Pure ALOHA's vulnerable time is **2** × T_fr. T_fr is slotted.
- C: CSMA's vulnerable time is T_p. 2 × T_p is the round trip CSMA/CD frames must cover.
- D: The rule is T_fr ≥ **2** × T_p, a full round trip.

**Hint:** Each wrong option is off by exactly a factor of 2.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 17*

#### ALOHA with fresh numbers

*Label: Practice · ALOHA · Chapter 3, slide 188 of 234 · teaching slide · id `ch3:aloha-with-fresh-numbers`*

Vulnerable times, throughput, maximum frames per second and backoff, with new numbers every time. Work it on paper, type the answer, and check the working if you miss.

**Interactive model (described, since it runs only in the app):** Practice slide. ALOHA drill with random problems: vulnerable time, G/S/survivors from frames per second (survivors = S x frames offered, as on the slides; S/Tfr also accepted), max successful frames/s, backoff count and longest TB. Use DL.aloha and DL.backoff to verify.

*Source: Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slides 15 to 22, in the format of class activities D1 to D3*

#### CSMA/CD with fresh numbers

*Label: Practice · CSMA/CD · Chapter 3, slide 189 of 234 · teaching slide · id `ch3:csma-cd-with-fresh-numbers`*

Minimum frame sizes, "can it be detected", "who detects", "may B send" and frame-following problems, with new numbers every time.

**Interactive model (described, since it runs only in the app):** Practice slide. CSMA/CD drill: minimum frame bits/bytes, can every collision be detected, who detects, scaling with rate, may B send, first/last bit timing. Use DL.csma, DL.csma_detect, DL.frame_follow.

*Source: Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slides 27 to 44, in the format of class activities D4 to D7*

#### Practice from the book

*Label: Practice · Random access · Chapter 3, slide 190 of 234 · practice launcher · id `ch3:practice-s4`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q3-20, Q3-21, Q3-22, P3-20, P3-22, P3-24, P3-25.

### 3.5 Controlled access and channelization

#### Controlled access and channelization: taking turns instead of fighting

*Label: Module 5 · Chapter 3, slide 191 of 234 · teaching slide · id `ch3:controlled-access-and-channelization-taking`*

In module 4 every station decided **on its own** when to send. ALOHA, CSMA, CSMA/CD and CSMA/CA all accept that two stations will sometimes send together, and then spend effort detecting, avoiding or recovering from the **collision**. When traffic is heavy, a lot of the channel's time goes to frames that get destroyed.

This module takes the other road: **make collisions impossible in the first place**. There are two ways to do that.

Controlled accessStations get **permission** before they send. Three methods: **reservation**, **polling**, **token passing**.

ChannelizationThe channel is **split ahead of time**, so each station has its own share. Three methods: **FDMA** (frequency), **TDMA** (time), **CDMA** (code).

Why care, when Chapter 4's Ethernet uses CSMA/CD? Because Chapter 4 also shows what Ethernet replaced (token-based LANs), and the reason full-duplex switched Ethernet no longer needs CSMA/CD is the same idea you meet here: if nobody can collide, you don't need a collision protocol.

**Interactive model (described, since it runs only in the app):** Model: five stations, the student taps which have a frame ready (default 1, 3, 4) and sees two channel rows. Deciding alone (random access) makes 2 or more ready frames overlap and all are destroyed; permission first sends the same frames one after another, all delivered, 0 destroyed. With one ready frame both work.

**Remember:** In random access, stations can collide and then recover by resending. Controlled access (permission first) and channelization (a fixed share) make collisions impossible.

#### Controlled access: nobody talks without permission

*Label: Controlled access · Chapter 3, slide 192 of 234 · teaching slide · id `ch3:controlled-access-nobody-talks-without`*

Think of a meeting. Nobody just starts talking. Either you wrote your name on a list before the meeting, or the chair points at you, or you're holding the talking stick that goes around the table. In each case, **someone else agreed** that it's your turn before you open your mouth.

That's controlled access. The stations **consult one another** to find out who has the right to send, and **a station cannot send unless the others have authorized it**. The three methods differ only in how that permission is given:

**Reservation**: reserve a slot first, then send in it.

**Polling**: a primary station decides who sends.

**Token passing**: whoever holds the token sends.

**Interactive model (described, since it runs only in the app):** Meeting-table walkthrough: five people, the student picks who wants a turn (default 1, 3, 4) and a rule. Sign-up list = reservation frame (own minislot), chair asking = primary polling (Poll, NAK when nothing), talking stick = token on a logical ring. Next turn shows who talks and why.

**Remember:** In controlled access, a station must get permission before it sends, so only one station has the right to send at any moment.

#### Reservation: book your slot before you send

*Label: Reservation · Chapter 3, slide 193 of 234 · teaching slide · id `ch3:reservation-book-your-slot-before-you-send`*

**Purpose:** let stations announce in advance who needs the channel, so data frames never overlap.

Time is divided into **intervals**. Each interval starts with a **reservation frame**. With **n** stations, the reservation frame has exactly **n minislots, one per station**. A station that has something to send puts a 1 in its own minislot. After the reservation frame, every station that reserved sends one data frame, in order. Then the next interval starts with a new reservation frame.

The textbook figure has 5 stations, and it labels the minislots **5 4 3 2 1** from left to right, so station 1 is the **rightmost** bit. The arrow says packets move to the right, so the block furthest right went out first. Step through it.

**Worked example.**

Interval 1 in the figure: frame 0 1 1 0 1, so stations 1, 3, 4 send. Interval 2: frame 0 0 0 0 1, so only station 1 sends.

Now build your own interval in the same figure. Tap the stations that have data and change how many stations there are. The minislots, the data frames and the arrows between them redraw as you go.

**Step through** (5 steps):
1. Packets move to the right, so the **rightmost** block left first. Read the figure from right to left to follow time.
2. Interval 1 starts with reservation frame **0 1 1 0 1** under labels 5 4 3 2 1. The 1s are in minislots **1, 3 and 4**, so stations 1, 3 and 4 reserved.
3. Now the stations that reserved send, one data frame each: station 1, then station 3, then station 4 (reading right to left). Nobody else touches the channel, so nothing can collide.
4. Interval 2: reservation frame **0 0 0 0 1**. Only minislot 1 is set, so only station 1 sends.
5. Interval 3: **0 0 0 0 0**. Nobody reserved, so no data follows. Notice the reservation frame was still sent: that's the overhead you pay every interval, even when it's idle.

**Interactive model (described, since it runs only in the app):** Step-through of the textbook reservation figure (packets move right, rightmost first): frame 01101 under labels 54321 means stations 1,3,4 send; then 00001 means station 1; then 00000 nobody. Below it a builder on the same figure: n slider (2 to 8, default 5) and station toggles; it draws the frame under labels n..1, the data frames to its left (station 1 nearest the frame) and elbow arrows from each 1-minislot to its data frame. Example: 6 stations with 3, 4, 6 gives frame 101100.

**Remember:** With n stations, the reservation frame has n minislots, one per station. A 1 in minislot i means station i sends one data frame in this interval.

#### What reservation buys you, and what it costs

*Label: Reservation · Chapter 3, slide 194 of 234 · teaching slide · id `ch3:what-reservation-buys-you-and-what-it-costs`*

A reservation system runs in two phases, over and over. In the **reservation phase**, stations request slots (each one writes in its own minislot). In the **data phase**, only the stations that reserved transmit, in their reserved slots.

AdvantagesData frames are **collision-free**, since every slot has exactly one owner. It's **efficient under medium to heavy load**, and access is **predictable and fair**: every station gets one minislot every interval.

LimitationsThe **reservation frame is overhead**: it takes channel time every interval, even when nobody sends (the 0 0 0 0 0 interval). A reserved slot that ends up unused **wastes capacity**. It's also **more complex** than random access.

Notice the trade. Random access is cheap when the channel is quiet and terrible when it's busy. Reservation is the opposite: it always pays **n minislots per interval**, but under load it never wastes a data frame on a collision.

**Interactive model (described, since it runs only in the app):** Model of one reservation interval drawn to scale in the textbook orientation: 5 minislots plus k data frames of L minislot times (slider 2 to 40, default 10; default stations 1, 3, 4 so 5 + 3x10 = 35, reservation 14%, data 86%). Nobody has data: frame 00000 is 100% overhead. A toggle leaves one reserved slot unused (wasted, nobody else may use it). Collisions always 0. Frame sizes are illustrative, the slides give none.

**Remember:** Reservation never lets data frames collide, but the reservation frame (n minislots) is sent every interval, even when no station has data.

#### Polling: the primary runs the meeting

*Label: Polling · Chapter 3, slide 195 of 234 · teaching slide · id `ch3:polling-the-primary-runs-the-meeting`*

**Purpose:** one station acts as the referee so the others never have to compete.

One device is the **primary** (the central controller). The rest are **secondaries**. The primary **determines which secondary may transmit**, and the exchange works in one of two directions:

Poll: the primary wants to receiveIt asks each secondary in turn, "anything to send?" A secondary with nothing answers **NAK**. A secondary with data sends its **Data**, and the primary answers **ACK**.

Select: the primary has data to sendIt sends **SEL** to warn the secondary, waits for its **ACK** (the secondary is ready), then sends the **Data** and gets an **ACK** back.

The weak spot is obvious once you see it: everything goes through the primary. **If the primary fails, the whole system goes down.**

**Step through** (9 steps):
1. **Poll, step 1.** The primary asks A: do you have anything to send?
2. **Step 2.** A has nothing, so it answers NAK. Two frames spent, zero data moved. That's polling overhead.
3. **Step 3.** The primary moves on and polls B.
4. **Step 4.** B has a frame, so it sends its Data to the primary. It only got to speak because it was asked.
5. **Step 5.** The primary acknowledges with ACK. That's the full poll cycle.
6. **Select, step 1.** Now the primary has data for B. It doesn't just fire it off. It first sends **SEL** to tell B a frame is coming.
7. **Step 2.** B answers ACK: I'm ready to receive.
8. **Step 3.** Only now does the primary send the Data.
9. **Step 4.** B acknowledges the data. Select costs 3 control frames for 1 data frame.

**Interactive model (described, since it runs only in the app):** Step-through of polling: Poll (Poll A, NAK, Poll B, Data, ACK) then Select (SEL, ACK, Data, ACK).

**Remember:** In Poll, the primary collects data: it sends Poll, and the secondary answers NAK if it has nothing or sends Data, which the primary ACKs. In Select, the primary delivers data: SEL, ACK, Data, ACK.

#### Counting the cost of polling

*Label: Polling · Chapter 3, slide 196 of 234 · teaching slide · id `ch3:counting-the-cost-of-polling`*

Polling is **collision-free** (only the station that was asked may speak), **fair and predictable** (everyone is polled in turn), and it **works well under heavy load**, when most polls find data.

Its costs are the flip side. Every poll and every NAK is a **control frame** that carries no data, so under light load most of the traffic is overhead. A station with something urgent has to **wait until it's polled**. And the primary is a **single point of failure**.

**Worked example.**

The primary polls A (A has nothing), polls B (B has one frame), then selects C to deliver one frame to it. Poll A + NAK = 2 frames. Poll B + Data + ACK = 3. SEL + ACK + Data + ACK = 4. Total **9 frames**, of which only 2 carry data.

**Interactive model (described, since it runs only in the app):** Polling schedule builder: the student is the primary and taps Poll A..E or SEL A..E (up to 10 exchanges); secondaries with a frame are toggled. A sequence diagram in the slide-6 style draws every frame. Poll with nothing = Poll + NAK (2), poll with a frame = Poll + Data + ACK (3, the frame is then used up), SEL = SEL + ACK + Data + ACK (4). Default: poll A (nothing), poll B (frame), select C = 9 frames, 2 data. Polling 5 idle secondaries = 10 frames, 0 data. A "Primary fails" toggle stops everything.

**Remember:** Polling never collides. But under light load most frames are Poll and NAK control frames, and if the primary fails, no station can send.

#### Quick check: reservation and polling

*Chapter 3, slide 197 of 234 · quick check · id `ch3:check-reservation-and-polling-d8fd`*

**Question:** Five stations use reservation. The reservation frame, written under the labels 5 4 3 2 1 like the textbook figure, is 0 0 1 1 0. Which stations send data in this interval?

- **A.** Stations 2 and 3  (correct)
- **B.** Stations 3 and 4
- **C.** Stations 1, 4 and 5
- **D.** All five, since every station owns a minislot

**Answer:** A. Stations 2 and 3

**Why:** Line the bits up with their labels: label 5 has 0, label 4 has 0, label 3 has 1, label 2 has 1, label 1 has 0. The 1s are in minislots **3 and 2**, so stations 2 and 3 send.

**Why not the others:**
- B: That reads the bits as if the leftmost were station 1. The labels run 5 4 3 2 1, so the leftmost bit is station 5.
- C: Those are the stations with a 0. A 0 means "nothing to send".
- D: Every station owns a minislot, but only the ones that wrote a 1 get a data slot.

**Hint:** Write the label above each bit before you read it.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 4*

#### Quick check: polling

*Chapter 3, slide 198 of 234 · quick check · id `ch3:check-polling-7a2c`*

**Question:** In a polling system, the primary has a frame to deliver to secondary B. What does the primary send first?

- **A.** A Poll frame to B
- **B.** A SEL frame, then it waits for B's ACK  (correct)
- **C.** The Data frame, then it waits for B's ACK
- **D.** Nothing, it waits for B to send a NAK

**Answer:** B. A SEL frame, then it waits for B's ACK

**Why:** Delivering data to a secondary is **select**. The primary sends SEL first and waits for B's ACK (B is ready). Then it sends the Data, and B answers with an ACK.

**Why not the others:**
- A: Poll is for the other direction: the primary asking a secondary if it has data to send.
- C: The primary has to know B is ready to receive before it sends data. That's what SEL and the first ACK are for.
- D: A NAK is a secondary's answer to a Poll ("nothing to send"). It has nothing to do with the primary sending.

**Hint:** Which direction is the data going: into the primary or out of it?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 6*

#### Token passing: hold the stick, then talk

*Label: Token passing · Chapter 3, slide 199 of 234 · teaching slide · id `ch3:token-passing-hold-the-stick-then-talk`*

**Purpose:** controlled access with no referee. The permission itself travels from station to station.

The stations form a **logical ring**: each one has a **predecessor** (the station before it) and a **successor** (the station after it). A special small packet called the **token** circulates around the ring. **Holding the token is the right to send.** When a station gets the token and has data, it sends (for a limited time), then passes the token to its successor. A station with no data passes it on immediately.

Because the token can get stuck or vanish, the network needs **token management**:

**Limit the holding time**, so one station can't keep the token forever.

**Detect a lost or destroyed token** (for example, its holder crashed) and create a new one.

**Assign priorities** to stations and types of data.

**Make low-priority stations release the token** to high-priority ones.

**Worked example.**

Four stations A, B, C, D in a ring. The token is at A, and A has data: A sends its frame for a limited time, then releases the token to B. B has no data, so it passes the token straight to C. Only the holder ever sends.

**Interactive model (described, since it runs only in the app):** Token ring simulator with stations A to D: the student toggles who has data and steps the token; holder sends then passes; a "holder crashes" button shows that a lost token stops all sending until token management regenerates it.

**Remember:** Holding the token is the permission to send. A station sends only while it holds the token, for a limited time, then passes the token to its successor.

#### Four ways to wire a logical ring

*Label: Token passing · Chapter 3, slide 200 of 234 · teaching slide · id `ch3:four-ways-to-wire-a-logical-ring`*

"Logical ring" means the **order the token follows**. The cables don't have to form a ring. The slides show four wirings, and the question that separates them is: **what happens when one link breaks?**

Physical ringEach station is wired to the next. Simple, but **one broken link stops every station from sending**: the token can't get past the break.

Dual ringA second, spare ring runs in the **reverse** direction. If the main ring breaks, traffic uses the spare. Used by **FDDI** and **CDDI**.

Bus ringStations sit on a shared bus. The ring exists only in software: **the token carries its successor's address**. Used by **Token Bus**.

Star ringEvery station is wired to a **hub**, and the ring runs inside it. The hub **bypasses a failed link**. Used by **IBM Token Ring**.

**Interactive model (described, since it runs only in the app):** Logical ring topologies: student picks physical, dual, bus or star ring and breaks a link. Physical ring stops; dual ring (FDDI, CDDI) uses the spare reverse ring; bus ring (Token Bus) has no such cable, the token carries the successor address; star ring (IBM Token Ring) hub bypasses the failed link.

**Remember:** On a physical ring, one broken link stops the token for everyone. A dual ring (FDDI) switches to its spare reverse ring. In a star ring (IBM Token Ring), the hub bypasses the failed link. A bus ring (Token Bus) has no ring cable at all, because the token carries its successor's address.

#### Same five stations, four rules for who talks

*Label: Centerpiece · Chapter 3, slide 201 of 234 · teaching slide · id `ch3:same-five-stations-four-rules-for-who-talks`*

Here are five stations on one shared line. Choose which of them have a frame ready, then run the same moment under four different rules: module 4's **random access**, and this module's **reservation**, **polling** and **token passing**. Step through each one and watch two things: **who is allowed to talk** at each moment, and what the channel spends that isn't data.

Try it with only one station ready, then with three or more. The ranking flips.

**Interactive model (described, since it runs only in the app):** Centerpiece: five stations, student chooses which have a frame ready and steps through random access, reservation, polling and token passing. Random access collides when 2 or more are ready; reservation costs one 5-minislot frame; polling costs Poll+NAK per idle station and Poll+ACK per busy one; token costs 5 passes. None of the controlled methods collide. A final table compares all four for the chosen stations.

**Remember:** With one station ready, random access sends at once with no extra frames, but with several ready it collides. Controlled access always spends control frames (minislots, Polls and NAKs, or token passes) and never collides.

#### Reservation, polling and token passing side by side

*Label: Controlled access compared · Chapter 3, slide 202 of 234 · teaching slide · id `ch3:reservation-polling-and-token-passing-side`*

All three methods answer the same question, "who has the right to send now?", in different ways. Read the table row by row: each method's overhead is the price of its permission system, and each weak point is the part of that system that can fail.

| Method | Who grants the right? | Overhead | Weak point |
|---|---|---|---|
| **Reservation** | The station itself, in its own minislot | Reservation frame every interval | Minislots sent even when no station has data |
| **Polling** | The primary station | Poll, select, NAK and ACK frames | A failed primary stops every station |
| **Token passing** | Whoever holds the token | Token circulation and management | Lost token, ring link failure |

Which of them has collisions? **None, because permission comes before sending.**

**Interactive model (described, since it runs only in the app):** Break-one-thing comparison: four stations, 1 and 3 have frames; the student picks Normal, Nobody has data, Primary crashes, Token is lost, or A ring cable breaks, and three cards (reservation, polling, token passing) show the result. Normal: reservation frame 0101 + 2 data, polling 10 frames (2 data), token 4 passes. Idle: all three still pay (4 minislots, 8 control frames, 4 passes). Primary crash stops only polling; lost token and a broken physical-ring cable stop only token passing.

**Remember:** Reservation, polling and token passing never collide. They differ in who grants the right to send (the station's own minislot, the primary, or the token) and in what failure stops them (a failed primary stops polling, a lost token stops token passing).

#### Quick check: which family

*Chapter 3, slide 203 of 234 · quick check · id `ch3:check-which-family-e017`*

**Question:** Which of these is a random-access protocol?

- **A.** CSMA/CD  (correct)
- **B.** Polling
- **C.** TDMA
- **D.** Token passing

**Answer:** A. CSMA/CD

**Why:** In **CSMA/CD** each station decides on its own when to send (sense, send, detect collisions). That's random access, from module 4.

**Why not the others:**
- B: Polling is controlled access: the primary gives permission.
- C: TDMA is channelization: each station owns a time slot.
- D: Token passing is controlled access: the token is the permission.

**Hint:** In which one can a station send without anyone, or any schedule, allowing it?

*Source: Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 12, class activity E1, first part*

#### Why collisions belong to random access only

*Label: Why no collisions? · Chapter 3, slide 204 of 234 · teaching slide · id `ch3:why-collisions-belong-to-random-access-only`*

A **collision** happens when two stations' signals overlap on the shared medium and destroy each other. For that to happen, two stations must each decide "I'll send now" **without knowing what the other decided**. That's exactly how random access works: every station makes its own decision.

The other two families remove that independent decision:

Controlled accessA station sends **only with permission**: its own reserved slot, a poll from the primary, or the token. Only one station holds the right at any moment, so two can't start together.

ChannelizationEach station has **its own band, slot or code**, assigned ahead of time. Stations never fight over the same share, so there's nothing to collide over.

So the difference isn't how clever the protocol is. It's **who decides when a station sends**: the station alone (collisions possible), or a permission or allocation rule (no collisions).

**Interactive model (described, since it runs only in the app):** Simulation: 5 stations x 16 slots, load slider 10 to 90% (default 40%, seeded run, New run re-rolls). Top grid: each station decides alone, so any slot with 2 or more new frames is a collision (frames destroyed). Bottom grid: same arrivals, one station per slot with permission (round-robin), others wait; collisions always 0, the cost is waiting frames.

**Remember:** A collision needs two stations that each decide "send now" without knowing about the other. Controlled access replaces that decision with permission, and channelization gives each station its own band, slot or code, so neither family can collide.

#### Practice: read and write reservation frames

*Label: Practice · reservation frames · Chapter 3, slide 205 of 234 · teaching slide · id `ch3:practice-read-and-write-reservation-frames`*

Fresh problems each time. Some give you a reservation frame and ask who sends. Others give you the stations with data and ask you to write the frame. Use the textbook's order: the labels run **n … 3 2 1** from left to right, so station 1 is the **rightmost** minislot.

**Interactive model (described, since it runs only in the app):** Practice slide. Reservation drill with random frames: either read a frame (labels n..1, leftmost bit is station n) and list the stations, or write the frame for a given set of stations. DL.reservation computes it.

**Remember:** Write the label above each bit first. A 1 under label i means station i sends one data frame.

*Source: Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 4*

#### Channelization: split the channel ahead of time

*Label: Channelization · Chapter 3, slide 206 of 234 · teaching slide · id `ch3:channelization-split-the-channel-ahead-of`*

Imagine four pairs of people who all need to talk. You could give each pair **its own room**. You could let them use one room **in shifts**. Or you could put them all in one room at once, with each pair speaking **a different language**, so each listener tunes out the others.

Those are the three channelization methods. The available bandwidth is shared in **frequency**, **time**, or **code**:

**FDMA**, frequency-division multiple access: each station gets its own frequency band.

**TDMA**, time-division multiple access: each station gets its own time slot.

**CDMA**, code-division multiple access: each station gets its own code.

The difference from controlled access: nobody asks for permission frame by frame. **The share is assigned in advance and belongs to the station**, whether it uses it or not. The picture below is the channel as a frequency × time plane. Switch methods and silence a station to see where each one's share lives.

**Interactive model (described, since it runs only in the app):** Frequency x time plane for 4 stations: FDMA bands, TDMA slots, CDMA everyone overlapping; silencing a station leaves its band or slot empty (wasted) in FDMA and TDMA.

**Remember:** FDMA splits frequency, TDMA splits time, CDMA splits by code. Each station's band, slot or code is assigned in advance and stays its own, even when it is silent.

#### FDMA: every station gets its own band

*Label: FDMA · Chapter 3, slide 207 of 234 · teaching slide · id `ch3:fdma-every-station-gets-its-own-band`*

The channel's **bandwidth is divided into frequency bands**, and each station is allocated one. **The band belongs to that station all the time**: it can send whenever it likes, continuously, without waiting for anyone.

In the textbook figure, stations 1, 2 and 4 send data, each in its own band, and all three bands show up on the common channel at once. Station 3 is **silent**, so its band is simply empty. Nobody else is allowed to use it.

Adjacent bands can bleed into each other, so real systems leave small **guard bands** (unused gaps) between them. You'll need those in the take-home problem.

**Worked example.**

A 12 MHz channel shared by 4 stations with no guard bands: each station gets 12 ÷ 4 = **3 MHz**, all the time.

**Interactive model (described, since it runs only in the app):** The slide-15 FDMA figure made live: stations 1 and 2 on top, 3 and 4 below, each with its own f-t plot, common channel in the middle. Default station 3 silent, so band 3 is empty. Toggles: wake/silence stations, "station 1 has a burst" (3 frames wait, its band does not widen, it cannot borrow band 3), show guard bands (4 bands, 3 gaps).

**Remember:** In FDMA each station owns its own frequency band all the time. When a station is silent, its band stays empty and nobody else may use it.

#### TDMA: every station gets its own time slot

*Label: TDMA · Chapter 3, slide 208 of 234 · teaching slide · id `ch3:tdma-every-station-gets-its-own-time-slot`*

Now the stations **share the channel in time**. Time is cut into repeating **frames**, each frame into one **slot** per station. **A station sends only in its own slot**, and during that slot it has the whole bandwidth.

In the figure, stations 1, 2 and 4 fill their slots and station 3 is silent, so slot 3 goes out **empty** in every frame. The slot is still reserved for station 3.

TDMA has a cost FDMA doesn't: every station must know exactly when its slot starts, so the stations need **precise time synchronization**. A station also has to **wait for its turn**, and the framing and slot management add overhead.

**Interactive model (described, since it runs only in the app):** The slide-16 TDMA figure made live: own slot per station, common channel shows 2 frames of 4 slots, station 3 silent by default (slot 3 empty every frame). Frame slider 4 to 40 ms (default 20, slot = frame/4 = 5 ms). Clock-drift slider makes station 1 start late by 0 to 100% of a slot; if station 2 is sending, the overlap (red) garbles both, showing why TDMA needs synchronization.

**Remember:** In TDMA each station owns one slot in every frame and uses the whole bandwidth during that slot. A silent station's slot goes out empty, and all stations need precise time synchronization.

#### Quick check: FDMA and TDMA

*Chapter 3, slide 209 of 234 · quick check · id `ch3:check-fdma-and-tdma-1323`*

**Question:** Four stations share a channel with TDMA. In one frame, station 3 has nothing to send. What happens to slot 3?

- **A.** It goes out empty: the slot belongs to station 3  (correct)
- **B.** Station 4 moves into it so no time is wasted
- **C.** The other stations compete for it with CSMA
- **D.** The frame shrinks to three slots

**Answer:** A. It goes out empty: the slot belongs to station 3

**Why:** In channelization the share is fixed in advance. Slot 3 belongs to station 3 in every frame, so it's **wasted** when station 3 is silent.

**Why not the others:**
- B: Nobody else may use another station's slot. Handing out slots only to stations that have data is what reservation does, not TDMA.
- C: Then two stations could collide. TDMA has no contention at all.
- D: The frame length is fixed, which is what lets every station find its slot.

**Hint:** Who owns slot 3, even when it's idle?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 16*

#### CDMA: everyone talks at once, in different languages

*Label: CDMA · Chapter 3, slide 210 of 234 · teaching slide · id `ch3:cdma-everyone-talks-at-once-in-different`*

CDMA throws away both kinds of splitting. **One channel occupies the whole bandwidth**, and **all stations send at the same time**. What keeps them apart is that **each one uses a different code**.

The analogy from the slides: several pairs in one room, each pair speaking a different language. An Arabic speaker hears the Arabic clearly and the other languages just blur into background. Nobody had to wait, and nobody got their own corner of the room.

In the figure, station i takes its data **d_i**, multiplies it by its code **c_i**, and sends d_i·c_i. The channel carries the **sum** of everything: d_1·c_1 + d_2·c_2 + d_3·c_3 + d_4·c_4. The next three slides show what the codes are and how a receiver pulls one station back out.

**Interactive model (described, since it runs only in the app):** The slide-17 CDMA figure, symbolic: four stations send d_i and put d_i·c_i on the channel, which carries d1·c1 + d2·c2 + d3·c3 + d4·c4 (silent terms struck out). The student sets each bit (default 0, 0, silent, 1) and picks the receiver station; it shows channel·c_k = d1(c1·c_k)+... where every other term is multiplied by 0, leaving 4·d_k. Default station 2: 4 x (-1) = -4, /4 = -1, bit 0.

**Remember:** In CDMA every station sends over the whole band at the same time, each with its own code. The channel carries the sum of every station's d·c.

#### Chip sequences and the rules that make CDMA work

*Label: CDMA · Chapter 3, slide 211 of 234 · teaching slide · id `ch3:chip-sequences-and-the-rules-that-make-cdma`*

Each station's code is a **chip sequence**: a list of +1s and −1s. With **N** stations, each sequence has **N elements** (N chips). Five properties do all the work:

| Property (N stations) | Example, N = 4 |
|---|---|
| N elements per sequence | [+1 +1 −1 −1] |
| Scalar × sequence: multiply every element | 2·[+1 +1 −1 −1] = [+2 +2 −2 −2] |
| Sequence · itself = N | [+1 +1 −1 −1]·[+1 +1 −1 −1] = 4 |
| Sequence · another = 0 | [+1 +1 −1 −1]·[+1 +1 +1 +1] = 0 |
| Sum of two = a sequence (add element by element) | [+1 +1 −1 −1] + [+1 +1 +1 +1] = [+2 +2 0 0] |

The "·" between two sequences is the **inner product**: multiply them element by element, then add up the results. The two middle rows are the key. A code times itself gives N, and **a code times any other code gives 0**. Codes with that property are called **orthogonal**.

**Interactive model (described, since it runs only in the app):** Inner-product explorer: first code chosen from W4 (default c3 = [+1 +1 -1 -1]), second code built by flipping chips (default [+1 +1 +1 +1], the slide example, giving 0). Same Walsh row gives 4, different rows 0, a negated row -4, and a non-Walsh code gives +-2 against some rows (not orthogonal). A line shows the second code against all four W4 rows.

**Remember:** To take an inner product, multiply two sequences element by element, then add the results. A code with itself gives N, and two different codes give 0.

#### Data as numbers, and Walsh tables for the codes

*Label: CDMA · Chapter 3, slide 212 of 234 · teaching slide · id `ch3:data-as-numbers-and-walsh-tables-for-the`*

To do arithmetic with bits, CDMA turns them into numbers: **bit 0 → −1, bit 1 → +1, silent → 0**. A silent station contributes 0 × its code = nothing.

The codes come from a **Walsh table**, a square table whose rows are all orthogonal to each other. Each row is one station's chip sequence. You build them by doubling:

Start with **W_1 = [+1]**.

To get **W_2N**, place **four copies of W_N** in a 2 × 2 block, and **complement the last one** (bottom right, every sign flipped).

Because the table only ever doubles, **N must be a power of 2**: W_2, W_4, W_8, W_16. Seven stations would need W_8 with one row unused.

**On the board:**

Check every pair of rows

**Step through** (4 steps):
1. W_1 is a single chip, +1. Everything else is built from it.
2. W_2: four copies of W_1, the bottom-right one complemented to −1. Rows: [+1 +1] and [+1 −1]. Their inner product: 1 − 1 = 0.
3. W_4: four copies of W_2, the shaded bottom-right block flipped. These four rows are the codes in the textbook example: c_1 = [+1 +1 +1 +1], c_2 = [+1 −1 +1 −1], c_3 = [+1 +1 −1 −1], c_4 = [+1 −1 −1 +1].
4. W_8: same rule again. Rows 5 to 8 are rows 1 to 4 of W_4, followed by the same row with every sign flipped. Eight orthogonal codes of 8 chips each.

**Interactive model (described, since it runs only in the app):** Step-through building W1, W2, W4, W8 (bottom-right copy complemented), then an inner-product grid for W2, W4 or W8: diagonal = N, every other cell 0; tap a cell to see the products. "Skip the complement" builds all-+1 rows, so every cell is N and no station could be told apart. DL.walsh computes tables.

**Remember:** CDMA sends bit 0 as −1, bit 1 as +1, and silence as 0. W2N is four copies of WN with the bottom-right copy complemented, [WN WN ; WN −WN], so N is always a power of 2.

#### Encode by adding, decode with an inner product

*Label: CDMA · Chapter 3, slide 213 of 234 · teaching slide · id `ch3:encode-by-adding-decode-with-an-inner`*

**Encoding.** Every station multiplies its data value d_i (−1, +1 or 0) by its code c_i. The channel adds all of them: **channel = Σ d_i·c_i**.

**Decoding.** To read station i, a receiver takes the inner product of the channel with **c_i** and divides by N: **channel · c_i ÷ N = d_i**. Then −1 means bit 0, +1 means bit 1, and 0 means the station was silent.

Why it works: channel · c_i = d_1(c_1·c_i) + d_2(c_2·c_i) + … Every term with a different code is 0 by orthogonality. Only d_i(c_i·c_i) = d_i·N survives. Dividing by N leaves d_i. Orthogonality removes the others.

The textbook figure labels C_2 as [+1 +1 +1 −1] and d_2·c_2 as [−1 −1 −1 +1]. That's a typo: its own channel sum [−1 −1 −3 +1] and its decoding of station 2 both use [+1 −1 +1 −1], the W_4 row. This lesson follows the W_4 codes.

**Step through** (6 steps):
1. The textbook example: station 1 sends bit 0, station 2 sends bit 0, station 3 is silent, station 4 sends bit 1. As numbers: d = (−1, −1, 0, +1).
2. Each station multiplies its value by its W_4 code. Station 3 sends all zeros, so it adds nothing to the channel.
3. The channel adds the four rows column by column: **[−1 −1 −3 +1]**. This one sequence carries all four stations at once.
4. To read station 2, multiply the channel by c_2 = [+1 −1 +1 −1] element by element: [−1 +1 −3 −1].
5. Add them: −1 + 1 − 3 − 1 = **−4**. Divide by N = 4: **−1**, which is **bit 0**. Station 2 is decoded, even though four stations shared the channel.
6. Try station 3 the same way: [−1 −1 −3 +1]·[+1 +1 −1 −1] = −1 − 1 + 3 − 1 = **0**. 0 ÷ 4 = 0, so station 3 was **silent**.

**Interactive model (described, since it runs only in the app):** Step-through of the textbook CDMA example with W4 codes: bits 0, 0, silent, 1 give channel [-1 -1 -3 +1]; station 2 decodes to -4/4 = -1 = bit 0; station 3 decodes to 0 = silent. The figure mislabels C2 as [+1 +1 +1 -1]; the correct W4 code is [+1 -1 +1 -1].

**Remember:** The channel carries Σ dᵢ·cᵢ. To read station i, compute channel · cᵢ ÷ N: −1 means bit 0, +1 means bit 1, and 0 means station i was silent.

#### The CDMA mixer

*Label: Centerpiece · Chapter 3, slide 214 of 234 · teaching slide · id `ch3:the-cdma-mixer`*

Set each station's bit, watch every d·c row add up into the one signal on the channel, then pick a station and pull its bit back out with the inner product. Change the other stations as much as you like: the decoded station never moves.

Then switch on the **broken code** option. It gives station 2 the mislabeled code from the textbook figure, [+1 +1 +1 −1], which is **not** orthogonal to c_1. Decode again and see what happens when orthogonality is gone.

**Interactive model (described, since it runs only in the app):** Centerpiece 2, CDMA mixer: N = 4 or 8 stations with Walsh codes, student cycles each bit (1, 0, silent), sees each d·c row and the channel sum as a bar chart, and decodes any station by inner product / N. A toggle swaps station 2's code for the non-orthogonal [+1 +1 +1 -1], which makes decoding fail (e.g. default bits give channel [-1 -3 -3 +1], station 1 decodes to -1.5). DL.cdma computes everything.

**Remember:** Decoding works only because the codes are orthogonal: two different codes give 0. Give one station a non-orthogonal code, and the other stations' signals no longer cancel, so the decoded value comes out wrong.

#### Your turn: decode a CDMA channel

*Label: Practice · E2 decode · Chapter 3, slide 215 of 234 · teaching slide · id `ch3:your-turn-decode-a-cdma-channel`*

This is the slides' exercise E2. Four stations use the W_4 chips:

c_1 = [+1 +1 +1 +1] c_2 = [+1 −1 +1 −1]
c_3 = [+1 +1 −1 −1] c_4 = [+1 −1 −1 +1]

Station 1 sends **1**, station 2 sends **0**, station 3 is **silent**, station 4 sends **1**. What's on the channel? Then decode stations 2 and 3.

**Interactive model (described, since it runs only in the app):** Practice slide. Exercise E2 type-ins, W4 codes, bits 1, 0, silent, 1: channel [+1 +1 -1 +3]; channel·c2 = -4 (bit 0); station 3 = silent (inner product 0).

**Remember:** First turn each bit into −1, +1 or 0. Add every station's d·c column by column to get the channel. To decode a station, take the inner product of the channel with its code and divide by N.

*Source: Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 21, class activity E2*

#### CDMA drill

*Label: Practice · CDMA drill · Chapter 3, slide 216 of 234 · teaching slide · id `ch3:cdma-drill`*

Fresh problems every time. Some ask you to **encode** (build the channel signal from the stations' bits), others to **decode** one station from a channel you're given. Codes are rows of W_4 or W_8, so N is 4 or 8.

Type sequences with spaces or commas, like -1 -1 -3 1.

**Interactive model (described, since it runs only in the app):** Practice slide. CDMA drill with random bits over W4 or W8: encode (type the channel vector) or decode one station (type the inner product and 0, 1 or silent). DL.cdma checks any case.

**Remember:** To encode, add every station's dᵢ·cᵢ chip by chip. To decode station i, take the inner product of the channel with cᵢ and divide by N.

*Source: Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 20*

#### Walsh table drill

*Label: Practice · Walsh tables · Chapter 3, slide 217 of 234 · teaching slide · id `ch3:walsh-table-drill`*

Fresh problems each time: write a row of W_4 or W_8 with the doubling rule, take the inner product of two W_8 rows, or pick the smallest Walsh table for a number of stations.

**Interactive model (described, since it runs only in the app):** Practice slide. Walsh drill: write row r of W4/W8, inner product of two W8 rows (0 or 8), or smallest power-of-2 table for n stations. DL.walsh computes tables.

**Remember:** Each row in the top half of W2N is a row of WN written twice. Each row in the bottom half is a row of WN followed by its complement. That doubling is why N is always a power of 2.

*Source: Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 19*

#### Quick check: CDMA decoding

*Chapter 3, slide 218 of 234 · quick check · id `ch3:check-cdma-decoding-292c`*

**Question:** A receiver computes channel · c_3 and gets 0. What did station 3 send?

- **A.** Bit 0
- **B.** Bit 1
- **C.** Nothing: station 3 was silent  (correct)
- **D.** A collision happened, so the bit is lost

**Answer:** C. Nothing: station 3 was silent

**Why:** 0 ÷ N = 0, and the value 0 stands for **silence**. Bit 0 would have given −N, which divides to −1.

**Why not the others:**
- A: This is the trap. Bit 0 is sent as −1, so it decodes to channel·c = −N, not 0.
- B: Bit 1 is +1, so it would give +N.
- D: CDMA stations all send at once on purpose. Orthogonal codes separate them, so there's no collision.

**Hint:** What number does CDMA use for bit 0?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 20*

#### Quick check: Walsh table size

*Chapter 3, slide 219 of 234 · quick check · id `ch3:check-walsh-table-size-2e33`*

**Question:** You need CDMA codes for 5 stations from a Walsh table. What is the smallest table you can use?

- **A.** W_4
- **B.** W_5
- **C.** W_8  (correct)
- **D.** W_10

**Answer:** C. W_8

**Why:** Walsh tables only double (W_2N is built from W_N), so N must be a power of 2. The first one with at least 5 rows is **W_8**, and 3 rows go unused.

**Why not the others:**
- A: W_4 has only 4 rows, so one station would have no code.
- B: There is no W_5: 5 isn't a power of 2.
- D: There is no W_10 either, and it would be bigger than needed anyway.

**Hint:** How is each Walsh table built from the previous one?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 19*

#### FDMA, TDMA and CDMA side by side

*Label: Channelization compared · Chapter 3, slide 220 of 234 · teaching slide · id `ch3:fdma-tdma-and-cdma-side-by-side`*

All three let several stations share one channel without collisions. They differ in what they split, and that decides their strengths and weaknesses.

|   | FDMA | TDMA | CDMA |
|---|---|---|---|
| **Each station gets** | Its own frequency band | Its own time slot in a repeating frame | Its own orthogonal code, same band, same time |
| **Advantages** | Simple, continuous transmission, low delay | Efficient use of bandwidth, supports many stations | All send simultaneously, higher capacity, more robust to interference and noise, flexible |
| **Limitations** | A band is wasted if idle, needs guard bands, number of users limited by bandwidth | Needs precise time synchronization, a station waits for its turn, framing overhead | More complex coding and decoding, needs code design and synchronization, more processing |

The slides' summary page calls channelization a kind of controlled access. The module's own roadmap and exercise E1 treat it as a separate family, and so does this lesson.

**Interactive model (described, since it runs only in the app):** Model on the take-home channel (12 MHz, 0.5 MHz guards, 20 ms frame at 8 Mbps, 8-chip codes at 8 Mchips/s) with a stations slider 1 to 10 (default 5) and a "station 3 silent" toggle. FDMA per station = (12 - (k-1)x0.5)/k (k=5: 2 MHz; k=4: 2.625), TDMA slot = 20/k ms and bits = 8e6 x slot (k=5: 4 ms, 32,000 bits), CDMA = 8/N Mbps with N = 8 up to 8 stations, then 16 (0.5 Mbps). Silence wastes a band or slot in FDMA/TDMA; in CDMA it adds 0.

**Remember:** FDMA wastes the band of a silent station, TDMA needs precise time synchronization, and CDMA needs extra coding and decoding work. None of the three collide.

#### One channel, three ways to split it

*Label: Practice · take-home activity · Chapter 3, slide 221 of 234 · teaching slide · id `ch3:one-channel-three-ways-to-split-it`*

The slides' take-home problem. Four stations A, B, C, D share a channel with a **total bandwidth of 12 MHz** and a **transmission rate of 8 Mbps**.

**FDMA:** four equal bands, with a **0.5 MHz guard band** between adjacent bands.

**TDMA:** one equal slot per station in a repeating **20 ms frame**, negligible guard time. 8 Mbps is the aggregate channel rate.

**CDMA:** each station uses an orthogonal code of **8 chips**, at a chip rate of **8 Mchips/s**.

Work each part before you check. The trick in part (a) is counting the guard bands: they sit **between** adjacent bands, so 4 bands have 3 gaps.

**Interactive model (described, since it runs only in the app):** Practice slide. Take-home type-ins: (a) FDMA (12 - 3x0.5)/4 = 2.625 MHz; (b) TDMA slot 20/4 = 5 ms and 8 Mbps x 5 ms = 40,000 bits per frame; (c) CDMA 8 Mchips/s / 8 = 1 Mbps; (d) predict: CDMA, separated by correlating with each station's orthogonal code.

**Remember:** In FDMA, guard bands sit only between adjacent bands, so k bands have k − 1 gaps. In TDMA, bits per slot = rate × slot time. In CDMA, data rate = chip rate ÷ chips per bit.

*Source: Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 24, take-home activity*

#### Channelization numbers drill

*Label: Practice · channelization numbers · Chapter 3, slide 222 of 234 · teaching slide · id `ch3:channelization-numbers-drill`*

New numbers each time, same three skills as the take-home problem: **FDMA** usable band per station with guard bands, **TDMA** slot length and bits per slot, and **CDMA** data rate per station.

**Interactive model (described, since it runs only in the app):** Practice slide. Channelization numbers drill: FDMA per-station band with k-1 guard bands, TDMA slot = frame/k and bits = rate x slot, CDMA data rate = chip rate / code length. DL.fdma, DL.tdma, DL.cdmarate compute them.

**Remember:** FDMA gives each station (B − (k − 1)·g) ÷ k. TDMA gives each station a slot of frame ÷ k, which carries rate × slot bits. CDMA gives each station chip rate ÷ code length.

*Source: Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 24, in the format of the take-home activity*

#### Quick check: simultaneous senders

*Chapter 3, slide 223 of 234 · quick check · id `ch3:check-simultaneous-senders-a780`*

**Question:** In CDMA, all four stations transmit at the same time in the same band, and their signals add up on the channel. Why is that not a collision?

- **A.** Because each signal is spread with an orthogonal code, so the receiver can separate them with an inner product  (correct)
- **B.** Because CDMA stations take turns very quickly, so they never really overlap
- **C.** Because a primary station polls them in order
- **D.** Because each station uses a slightly different frequency band

**Answer:** A. Because each signal is spread with an orthogonal code, so the receiver can separate them with an inner product

**Why:** The signals really do overlap and add. They're still recoverable because the codes are **orthogonal**: the inner product with c_i cancels every other station to 0.

**Why not the others:**
- B: Taking turns in time is TDMA.
- C: Polling is controlled access. CDMA has no primary.
- D: Separate bands is FDMA. CDMA uses the whole band for everyone.

**Hint:** What property of the codes makes the other stations vanish when you decode?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 18*

#### Practice: which family is it?

*Label: Practice · which family? · Chapter 3, slide 224 of 234 · teaching slide · id `ch3:practice-which-family-is-it`*

A protocol name comes up. Say which family it belongs to: **random access** (each station decides alone), **controlled access** (permission first) or **channelization** (a fixed share). Then ask yourself if it can collide.

**Interactive model (described, since it runs only in the app):** Practice slide. Family drill: random protocol name, student picks random access (ALOHA, slotted ALOHA, CSMA, CSMA/CD, CSMA/CA), controlled access (reservation, polling, token passing) or channelization (FDMA, TDMA, CDMA). Only random access can collide.

**Remember:** Only random access can collide, because each station decides alone when to send. Controlled access (permission first) and channelization (a fixed band, slot or code) take that decision away from the station.

*Source: Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 12, in the format of class activity E1*

#### Module 5 in one picture

*Label: Module 5 summary · Chapter 3, slide 225 of 234 · teaching slide · id `ch3:module-5-in-one-picture`*

**Controlled access**: reservation, polling and token passing. Permission comes before sending, so **there are no collisions**. The price is overhead: a reservation frame every interval, poll and NAK frames, or token circulation and management.

**Channelization**: FDMA splits frequency, TDMA splits time, CDMA splits by code. Each station's share is fixed ahead of time, so nobody competes and nothing collides, but an idle share is wasted (FDMA, TDMA) or the coding costs processing (CDMA).

Coming next: Chapter 4's Ethernet goes back to random access (CSMA/CD) on shared cables. Keep this module's question in mind there: **who decides when a station sends?** When switches give every station its own full-duplex link, the answer changes and collisions disappear, for the same reason they never happen here.

**Interactive model (described, since it runs only in the app):** Summary map: three families by who decides (the station alone = random access; a permission = reservation, polling, token passing; a fixed share = FDMA, TDMA, CDMA). Tapping a method shows the channel when stations 1, 3, 4 of 5 have frames: ALOHA/CSMA-CD collide; reservation frame 01101 + 3 data; polling 13 frames (3 data); token 3 data + 5 passes; FDMA bands 1, 3, 4 busy; TDMA slots 1, 3, 4 used; CDMA one sum d1c1+d3c3+d4c4.

**Remember:** Controlled access gives a station permission before it sends (reservation, polling, token passing). Channelization gives each station a private share (FDMA, TDMA, CDMA). Either way, no two stations collide.

#### Practice from the book

*Label: Practice · Controlled access and channelization · Chapter 3, slide 226 of 234 · practice launcher · id `ch3:practice-s5`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q3-25.

### 3.6 Mixed review

#### All five parts, shuffled

*Label: Mixed review · Chapter 3, slide 227 of 234 · teaching slide · id `ch3:all-five-parts-shuffled`*

Exams don't tell you which part of the chapter a question comes from. These checks jump between framing, error control, protocols and access methods on purpose, so you practise picking the right tool, not just using it.

If one trips you up, the explanation names the part to go back to, and the **Practice** tab has the book's questions for every part.

#### Quick check: Review · framing

*Chapter 3, slide 228 of 234 · quick check · id `ch3:review-framing-114b`*

**Question:** A bit-oriented frame's payload happens to contain 01111110, the same pattern as the flag. What stops the receiver from ending the frame there?

- **A.** The sender stuffs a 0 after every five 1s in a row, so the pattern can't appear inside the data  (correct)
- **B.** The CRC at the end tells the receiver to ignore it
- **C.** CSMA/CD detects it as a collision and resends the frame
- **D.** The receiver counts bytes using the length in the header

**Answer:** A. The sender stuffs a 0 after every five 1s in a row, so the pattern can't appear inside the data

**Why:** That is **bit stuffing** (Basics and framing). After five 1s the sender adds a 0, so six 1s in a row only ever appear in a real flag. The receiver removes the stuffed 0s.

**Why not the others:**
- B: The CRC is checked only after the frame has ended. It can't say where the frame ends.
- C: CSMA/CD is about two stations talking at once, not about the contents of one frame.
- D: A bit-oriented frame like HDLC's is delimited by flags, not by a length field.

**Hint:** Which part is about where frames start and end?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 18*

#### Quick check: Review · Hamming distance

*Chapter 3, slide 229 of 234 · quick check · id `ch3:review-hamming-distance-57aa`*

**Question:** A code has d_min = 3. What can it guarantee?

- **A.** Detect up to 2 errors, or correct up to 1  (correct)
- **B.** Detect up to 3 errors, or correct up to 2
- **C.** Detect up to 1 error only
- **D.** Correct up to 3 errors

**Answer:** A. Detect up to 2 errors, or correct up to 1

**Why:** Detecting s errors needs d_min = s + 1, so s = 2. Correcting t errors needs d_min = 2t + 1, so t = 1 (Error detection and correction).

**Why not the others:**
- B: Off by one on both: 3 errors could turn one codeword into another when they are only 3 apart.
- C: d_min = 2 already detects 1 error. A distance of 3 buys one more.
- D: Correcting 3 would need d_min = 7.

**Hint:** Use s + 1 for detecting and 2t + 1 for correcting.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 42*

#### Quick check: Review · CRC

*Chapter 3, slide 230 of 234 · quick check · id `ch3:review-crc-ef8f`*

**Question:** A receiver divides a received codeword by the generator and gets a non-zero remainder (syndrome). What does it know?

- **A.** The codeword was corrupted, but not which bits changed  (correct)
- **B.** Exactly which bit flipped, so it can fix it
- **C.** Nothing, because only a zero syndrome means anything
- **D.** That the sender used the wrong generator

**Answer:** A. The codeword was corrupted, but not which bits changed

**Why:** A non-zero syndrome means **error detected**. CRC detects; it doesn't locate the error, so the frame is discarded (Ethernet's CRC-32 in Chapter 4 works the same way).

**Why not the others:**
- B: That's error correction, which needs a code like Hamming with enough distance. CRC as used here only detects.
- C: It's the other way round: a non-zero syndrome is the definite signal. A zero syndrome means "no error found", which is almost always right.
- D: Both sides agree on the generator in advance. A remainder says the data changed, not that the generator did.

**Hint:** Detection or correction?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 27*

#### Quick check: Review · CSMA/CD and Chapter 4

*Chapter 3, slide 231 of 234 · quick check · id `ch3:review-csma-cd-and-chapter-4-26cf`*

**Question:** Why must a CSMA/CD frame take at least 2 × T_p to send?

- **A.** So the sender is still transmitting when news of a collision gets back to it  (correct)
- **B.** So the CRC has enough bits to work with
- **C.** So the receiver has time to send an ACK
- **D.** So stuffing can never make the frame too long

**Answer:** A. So the sender is still transmitting when news of a collision gets back to it

**Why:** A collision at the far end needs T_p to happen and another T_p to come back. If the sender has already finished, it never learns its frame was destroyed. That rule is where Ethernet's 64-byte minimum comes from (Random access, then Chapter 4).

**Why not the others:**
- B: The CRC field has a fixed size whatever the frame length.
- C: CSMA/CD has no ACKs. Detecting the collision while sending is the whole idea.
- D: Stuffing is a framing issue, unrelated to collision timing.

**Hint:** What must the sender still be doing when the collision signal reaches it?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 36*

#### Quick check: Review · access methods

*Chapter 3, slide 232 of 234 · quick check · id `ch3:review-access-methods-07dc`*

**Question:** Which of these access methods can have collisions?

- **A.** Pure ALOHA  (correct)
- **B.** Polling
- **C.** Token passing
- **D.** CDMA

**Answer:** A. Pure ALOHA

**Why:** Only **random access** lets stations send whenever they decide to, so two can overlap. Controlled access gives the right to send to one station at a time, and channelization gives every station its own share of the channel.

**Why not the others:**
- B: In polling, the primary tells each secondary when it may send. No two send at once.
- C: Only the station holding the token may send.
- D: All stations send at the same time, but their orthogonal codes keep the signals separable, so nothing is lost.

**Hint:** Which family lets a station send whenever it wants?

*Source: Adapted from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 12, class activity E1 (its second part as multiple choice; also book Q3-25)*

#### Quick check: Review · CDMA

*Chapter 3, slide 233 of 234 · quick check · id `ch3:review-cdma-9ae2`*

**Question:** In CDMA, how does a receiver recover station 2's bit from the channel signal?

- **A.** Inner product of the channel signal with station 2's chip code, divided by the number of chips  (correct)
- **B.** By listening only during station 2's time slot
- **C.** By filtering out every frequency except station 2's band
- **D.** By subtracting the other stations' codes one at a time until only station 2 is left

**Answer:** A. Inner product of the channel signal with station 2's chip code, divided by the number of chips

**Why:** Multiply the channel signal by station 2's code chip by chip, add, and divide by N. Because the codes are orthogonal, every other station's part adds up to 0. A result of +1 means bit 1, −1 means bit 0, and 0 means silent (Controlled access and channelization).

**Why not the others:**
- B: That's TDMA, which splits time.
- C: That's FDMA, which splits frequency.
- D: The receiver doesn't need the other stations' codes. Orthogonality cancels them in one step.

**Hint:** Which operation makes orthogonal codes cancel out?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 20*

#### Finish

*Chapter 3, slide 234 of 234 · finish slide · id `ch3:finish`*

### 3.calc Calculator operations used by the in-app tutor

The app's tutor computes numbers with these operations (input -> output). Listed so you know what the deck can calculate.

- `bitstuff`: {bits} -> {stuffed, added, stuffed_length, stuffed_positions (1-based in the stuffed string)}
- `bitunstuff`: {bits} (payload between flags) -> {data, removed, removed_positions (1-based in the input)}
- `bitframe`: {bits} -> {frame: 01111110 + stuffed payload + 01111110, added, frame_length}
- `bitdeframe`: {wire} raw bits starting with 01111110 -> receiver result {status, data (unstuffed), closing_flag_ends_at_bit, leftover}. Shows what happens when data was not stuffed.
- `bytestuff`: {data:"D E D F ..." (book E/F/D notation) or "A FLAG B ESC C", optional flag, esc names} -> {stuffed, added, stuffed_bytes}
- `byteunstuff`: {data} stuffed payload in the same notation -> {data, removed}
- `atmcells`: {bytes} -> {cells (53-byte ATM cells), leftover_bytes, total_data_bytes}
- `hopframes`: {routers} between two hosts -> {links, frames, encapsulations, decapsulations}
- `frameresend`: {message_bytes, frame_bytes} -> {frames, bytes_resent_for_one_bit_error} (one damaged frame is resent whole)
- `xor`: {a, b} bit strings of equal length -> {result: a XOR b, ones}
- `parity`: {data, mode:"even"|"odd" (default even)} -> {ones, parity bit, codeword = data + parity}
- `parity_check`: {codeword (parity bit last), mode} -> {ones, syndrome (0 ok), accept, dataword}
- `parity2d`: {rows:[data rows]} -> {block with even row parity appended and a column-parity row}; {rows:[received rows incl. parity], check:true} -> {failedRows, failedColumns (1-based), detected, located}
- `hamming_distance`: {a, b} -> {d, xor} or {code:[distinct codewords, equal length]} -> {pairs:[{a,b,d}], dmin}
- `dmin_capability`: {dmin} -> {detect = dmin-1, correct = floor((dmin-1)/2)}; {detect:s} -> {dminNeeded = s+1}; {correct:t} -> {dminNeeded = 2t+1}
- `blockcode`: {code:[distinct codewords, equal length]} -> {dmin, detect, correct, linear (+counterexample), minNonzeroWeight, cyclic}; {k, n} or {k, r} -> {r, n, valid = 2^k, invalid = 2^n - 2^k}
- `crc`: {dataword, divisor} -> {zeros appended, dividend, steps:[{window, quotientBit, xorWith, result, bringDown, next}], quotient, remainder, codeword = dataword + remainder} (mod-2 long division, slide layout)
- `crc_check`: {codeword, divisor} -> {steps, syndrome, accept (syndrome all 0s), dataword if accepted}
- `crc_poly`: {bits} -> {polynomial, degree} or {poly:"x^6+x+1"} -> {bits, degree}
- `crc_perf`: {generator, burst?:L} -> {r = degree, single (guaranteed?), odd (even number of terms = divisible by x+1), burst:{probability: 1 if L r+1; null (no guarantee) if the generator is not at least 2 bits ending in 1}}
- `checksum`: {words:[...] non-empty, bits:16 (default, hex strings or whole numbers) or 4 or 8 (decimal strings, "0x.." hex, or whole numbers), checksum?} -> sender: {rawSum, wraps:[{left,right,wrapped}], wrappedSum, checksum = complement}; with checksum given -> receiver: {complement, accept (complement == 0)}
- `burst`: {rate_bps, seconds} -> {bits = rate x duration} (max bits a burst corrupts)
- `hamming_r`: {m data bits} -> {r = smallest with 2^r >= m + r + 1, n = m + r}
- `hamming_encode`: {data} -> {r, n, codeword (positions n..1 left to right, parity at 1,2,4,8.., even parity), parity:{r1:{positions, ones, bit},...}}
- `hamming_check`: {received codeword, positions n..1 left to right} -> {checks, syndrome (decimal position, 0 = no error), corrected codeword, data}
- `hdlcctl`: {bits:"00101110"} (8 bits, first bit on the left) -> {type I/S/U, spaced, ns, pf, nr, code, name (RR/RNR/REJ/SREJ), meaning}
- `hdlcenc`: {type:"I",ns,pf,nr} | {type:"S",name:"RR"|"RNR"|"REJ"|"SREJ",pf,nr} | {type:"U",code:"11100",pf} -> {bits, spaced, decoded}
- `hdlcreply`: {first:N(S) of first frame, count, mode:"ok"|"busy"|"rej"|"srej", bad:N(S) of the frame that failed (rej/srej)} -> {sent, reply (RR/RNR/REJ/SREJ), nr, control bits, resend}
- `pppsize`: {payload:bytes (0-1500), special:number of payload bytes equal to flag 01111110 or escape 01111101, protocol:1|2 (default 2), fcs:2|4 (default 2)} -> {fields, escape_bytes_added, total_bytes, overhead_bytes, working}
- `pppproto`: {value:"0xC223"} or {name:"IPCP"} -> {value, protocol, role, phase} (slide table)
- `pppphases`: {auth:"none"|"pap"|"chap", ok:true|false} -> {phases:[{phase, carries, protocol field}], never_reached}
- `aloha`: {mode:"pure"|"slotted", frame_bits?, rate_bps?, G? or frames_per_s?} -> {Tfr_s, vulnerable_s (2Tfr pure, Tfr slotted), G, S (G e^-2G or G e^-G), Smax, G_at_max, capacity_frames_per_s, success_frames_per_s (strict S/Tfr), survive_slide_method_frames_per_s (S x frames offered, what the slides and book print: 500 offered at G=1/2 gives 92), max_success_frames_per_s}
- `backoff`: {K (failed attempts, 0..15), unit_s (Tp for ALOHA, Tfr for CSMA/CD, finite, ≥ 0) or distance_m + speed_mps (both required, speed > 0)} -> {R_min 0, R_max 2^K-1, R_count, TB_values_s, TB_max_s}
- `csma`: {rate_bps > 0, Tp_s ≥ 0 or distance_m (+speed_mps > 0, default 2e8), frame_bits? > 0} -> {Tp_s, vulnerable_s (=Tp), round_trip_s, min_Tfr_s (2Tp), min_frame_bits (2·Tp·R), min_frame_bytes, Tfr_s, all_collisions_detected (Tfr ≥ 2Tp), max_distance_m}
- `csma_detect`: {Tp_s (A to B), Tfr_s, tA_s (default 0), tB_s (when B senses, ≥ tA)} -> {collide, B_senses_busy, B_start_s, meet_time_s, meet_fraction_from_A, A_hears_B_s, B_hears_A_s, A_detects, B_detects, rule_Tfr_ge_2Tp}
- `frame_follow`: {Tp_s, Tfr_s} -> {first_bit_arrives_s (Tp), last_bit_after_first_s (Tfr), last_bit_arrives_s, medium_busy_s (Tfr+Tp)}
- `bits_in_medium`: {rate_bps > 0, speed_mps > 0 (default 2e8), length_m? ≥ 0, frame_bits? > 0 (used with length_m)} -> {bits_per_meter (R/V), meters_per_bit, bit_length_of_medium (L·R/V), Tp_s, frame_meters, a (= Lb/Fb = Tp/Tfr)}
- `minframe_scale`: {base_bits, base_rate_bps, rate_bps} -> {min_frame_bits, min_frame_bytes} for the same network size (same Tp)
- `p_persistent`: {n waiting stations, p} -> per-slot probabilities {idle_slot, success_slot, collision_slot, collision_given_attempt, mean_idle_slots_before_first_attempt}
- `slotted_stations`: {p:[pA,pB,...]} -> {per_station: success probability per slot (own p × others silent), total network throughput}
- `walsh`: {n} -> {rows: the Walsh table W_n (n a power of 2, each row a station code)}
- `chipdot`: {a:[..], b:[..]} -> {products (element by element), inner (their sum)}
- `cdma`: {bits:[1,0,"silent",...], n?:Walsh size, codes?:[[...],...]} -> {d values, each d·c, channel sum, decoded per station (inner, value=inner/N, meaning), orthogonal}
- `cdmadecode`: {channel:[..], code:[..]} -> {products, inner, value = inner/N, meaning (bit 0, bit 1, silent)}
- `reservation`: {frame:"01101"} or {n, stations:[1,3,4]} -> stations that send (frame read under labels n..1) or the frame to write
- `polling`: {n, hasData:[station numbers], select:[stations the primary sends to]} -> {sequence of Poll/NAK/Data/ACK/SEL frames, total, data, control}
- `tokenring`: {n, hasData:[stations], start?} -> one full rotation: who sends in what order and the token passes
- `fdma`: {bandwidth, stations, guard} (same unit, e.g. MHz) -> {guardBands = k-1, totalGuard, usable, perStation}
- `tdma`: {frame (ms), stations, rate (aggregate Mbps)} -> {slotMs, bitsPerSlot (per station per frame), avgRatePerStationMbps}
- `cdmarate`: {chipRate (Mchips/s), chips (code length)} -> {dataRateMbps = chipRate/chips, maxStations = code length}

## Chapter 4: Local Area Networks

**Scope:** the slide deck covers LAN basics and topologies, IEEE 802 (LLC and MAC sublayers, NIC), Ethernet evolution, Standard Ethernet (connectionless, unreliable, CRC-32, CSMA/CD 1-persistent), the frame format and lengths, link addressing hop by hop, MAC address notation, bit transmission order, unicast/multicast/broadcast, ARP (request broadcast, reply unicast), Manchester and differential Manchester, 10Base5/10Base2/10Base-T/10Base-F, efficiency = 1/(1+6.4a), Fast Ethernet and Gigabit Ethernet implementations and encodings, min and max frame length from Fmin/R >= 2dmax/S, bridged Ethernet and collision domains, switched and full-duplex Ethernet, common topologies.

*Reading: Forouzan, TCP/IP Protocol Suite 6e, Chapters 3 and 4 · 56 slides in the deck (13 quick checks), 12 book questions, sections: 0. Start, 1. LANs and IEEE 802, 2. The Ethernet frame, 3. Addresses and ARP, 4. Encoding and 10 Mbps cabling, 5. Efficiency, Fast and Gigabit, 6. Frame length and CSMA/CD, 7. Bridges and switches, 8. Mixed review*

**Key points of the chapter:**
- IEEE 802 covers only the **physical** and **data link** layers, and splits data link into **LLC** and **MAC**.
- The frame is 6 + 6 + 2 + data + 4 bytes: destination, source, type, data and CRC. The data is **46 to 1500** bytes, so the frame is **64 to 1518 bytes**. The preamble and SFD are not counted.
- Read the destination type from its second hex digit: **even means unicast** and **odd means multicast**. All F (FF:FF:FF:FF:FF:FF) is broadcast. The source address is always unicast.
- On the wire each byte is sent **reversed**, least significant bit first.
- IP addresses **never change** along the path. MAC addresses **change on every link**.
- ARP request is **broadcast**. ARP reply is **unicast**.
- Manchester always flips in the **middle** of a bit. In differential Manchester, a flip at the **start** means 0 and no flip means 1.
- Efficiency = **1 / (1 + 6.4a)**, where a = propagation delay / transmission delay.
- The minimum frame must last at least one round trip on the cable: **Fmin / R ≥ 2·dmax / S**. If the rate goes up and the minimum frame stays 64 bytes, the cable must get shorter.
- A bridge splits a LAN into separate collision domains, and every switch port is its own collision domain. Full duplex needs **no CSMA/CD** and doubles each station's bandwidth from 10 to 20 Mbps.

### 4.0 Start

#### Local Area Networks

*Label: ICS 343 · Chapter 4 · Chapter 4, slide 1 of 56 · title slide · id `ch4:local-area-networks`*

This whole chapter is the life of one Ethernet frame. We'll see what it looks like, how it finds the right machine, how its bits turn into a voltage on a cable, and why it isn't allowed to be too short. At the end you'll see how switches stopped stations from talking over each other.

Stuck on a slide? Tap **Tutor** at the top. It knows which slide you're on, and it can explain things another way, give you a hint, or write you a new question.

### 4.1 LANs and IEEE 802

#### What a LAN is

*Label: Introduction · Chapter 4, slide 2 of 56 · teaching slide · id `ch4:what-a-lan-is`*

A LAN is the network inside **one small area**, such as a building or a campus. The KFUPM network in your dorm is a LAN. On its own it only connects nearby machines, but today almost every LAN is plugged into a WAN or the Internet, so it acts as the last stretch of a much bigger path.

In the 80s and 90s, different companies pushed different LAN designs: IBM Token Ring, Token Bus, FDDI and ATM. They all faded. **Ethernet won**, mostly because it kept getting faster without breaking the old equipment, as you'll see two slides from now.

**On the board:**

| Topology | How the stations are wired |
|---|---|
| **Bus** | One shared cable, and every station taps into it |
| **Ring** | Stations connected in a closed loop |
| **Star** | Each station has its own cable to a hub or switch in the middle. **This is what LANs use today** |
| **Hybrid** | A mix of bus, ring and star |

**Interactive model (described, since it runs only in the app):** Model: buttons switch between bus, ring, star and hybrid drawings, and a Cut a cable button shows what breaks (bus splits, ring stops, star loses only one station).

**Remember:** Today a LAN is wired as a star: every station has its own cable to a hub or switch. Ethernet beat Token Ring, Token Bus, FDDI and ATM to become the LAN technology.

#### Which layers Ethernet lives in

*Label: IEEE 802 · Chapter 4, slide 3 of 56 · teaching slide · id `ch4:which-layers-ethernet-lives-in`*

Think of IEEE 802 as the rulebook for traffic *inside one neighbourhood*. It doesn't care where a packet is ultimately headed, which is IP's job. It only cares how bits move over this one cable and who gets to use the cable next. That is why IEEE 802 (started in 1985) defines LANs **only in the physical and data link layers**.

It also splits the data link layer in two. **MAC** (media access control) is the lower half. It decides who may transmit on the shared medium and puts addresses on the frame. **LLC** (logical link control) sits on top and gives the layer above a single, uniform interface, whatever the LAN type underneath. The hardware that does all this in each station is its **NIC**, the network interface card.

**On the board:**

*Figure (drawn diagram). Labels: TCP/IP; IEEE 802; Data link; Physical; LLC; MAC.*

**Remember:** IEEE 802 defines only the physical and data link layers. It splits the data link layer into LLC on top and MAC below.

#### Faster every time, same frame

*Label: Ethernet evolution · Chapter 4, slide 4 of 56 · teaching slide · id `ch4:faster-every-time-same-frame`*

Ethernet started in the 1970s at Xerox PARC with **Robert Metcalfe and David Boggs**. It went commercial in the 1980s and has been sped up again and again since then.

The interesting part is what *didn't* change. Like USB, where a newer port still takes an older cable, every Ethernet generation keeps the **same 48-bit address**, the **same frame format**, the **same minimum and maximum frame length, 64 and 1518 bytes**, and the same LLC, plus auto-negotiation so two cards agree on a speed. A 10 Mbps card and a 1 Gbps card still understand each other's frames. That compatibility is a big reason Ethernet won.

**On the board:**

| Generation | Rate | Year |
|---|---|---|
| Standard | **10 Mbps** | 1980s |
| Fast | **100 Mbps** | 1995 |
| Gigabit | **1 Gbps** | 1999 |
| 10 Gigabit | **10 Gbps** | 2002 |
| Newer | 40, 100, 200, 400 Gbps | 2010 on |

**Remember:** Every Ethernet generation keeps the 48-bit address, the same frame format, and the 64-byte minimum and 1518-byte maximum frame length.

#### Quick check: IEEE 802 layers

*Chapter 4, slide 5 of 56 · quick check · id `ch4:check-ieee-802-layers-d2b5`*

**Question:** The IEEE 802 standards for LANs are defined in which layers?

- **A.** Physical layer only
- **B.** Physical and data link layers (LLC and MAC)  (correct)
- **C.** Data link and network layers
- **D.** All five TCP/IP layers

**Answer:** B. Physical and data link layers (LLC and MAC)

**Why:** IEEE 802 stops at the **data link** layer and splits it into **LLC** and **MAC**. Anything above that is not IEEE 802.

**Why not the others:**
- A: MAC and LLC are part of the standard too, and they belong to the data link layer.
- C: The network layer (IP) is not part of IEEE 802.
- D: IEEE 802 covers only the bottom two layers.

**Hint:** Look at which column of the diagram gets split into sublayers.

*Source: Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 4*

#### Practice from the book

*Label: Practice · LANs and IEEE 802 · Chapter 4, slide 6 of 56 · practice launcher · id `ch4:practice-s1`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q4-1.

### 4.2 The Ethernet frame

#### What Standard Ethernet promises

*Label: Standard Ethernet · Chapter 4, slide 7 of 56 · teaching slide · id `ch4:what-standard-ethernet-promises`*

Standard Ethernet runs at **10 Mbps**. It's easiest to understand if you compare it to dropping a letter in a postbox. There's no phone call beforehand to set things up, and you get no receipt. If the letter arrives damaged, the post office throws it away and doesn't tell you. In networking terms, the service is **connectionless and unreliable**, the same deal IP and UDP give you.

It does notice damage. Every frame carries a **CRC-32** checksum, and a frame that fails the check is dropped. Notice the difference, because exams test it: Ethernet **detects** errors but never **recovers** from them. To share the cable it uses **CSMA/CD with the 1-persistent strategy**.

**Worked example.**

A frame gets corrupted by noise on the cable. The receiving NIC runs CRC-32, the check fails, and the frame is silently discarded. Ethernet never asks for it again. If that data matters, a higher layer like TCP notices it's missing and resends it.

**Step through** (4 steps):
1. The sender adds a **CRC-32** to the end of the frame, a checksum computed from every bit before it.
2. Noise on the cable flips some bits. Nobody notices yet.
3. The receiver recomputes the CRC from the bits it got. It **doesn't match** the CRC in the frame.
4. The frame is **dropped**. No acknowledgment, no complaint, no resend. Ethernet is **unreliable**. If the data matters, a higher layer like TCP has to notice and resend it.

**Interactive model (described, since it runs only in the app):** Step-through: a frame with CRC-32 is hit by noise, the receiver recomputes the CRC, it mismatches, the frame is dropped with no ACK and no resend.

**Remember:** Ethernet detects a damaged frame with CRC-32 and drops it, but never resends it. Its service is connectionless and unreliable, like IP and UDP.

#### The seven fields

*Label: The frame · Chapter 4, slide 8 of 56 · teaching slide · id `ch4:the-seven-fields`*

Picture the frame as an envelope moving along the cable. Before anything useful arrives, the receiver needs to wake up and lock onto the sender's timing. That's the job of the first two fields. The **preamble** is 7 bytes of alternating 1s and 0s, a steady rhythm to sync on. The **SFD** (start frame delimiter) is one byte, 10101011, and those last two 1s mean "the real frame starts now".

Since these two only prepare the receiver, they count as a physical-layer header, and **they are not part of the frame length**. Everything after them is the frame itself: the destination address (6 bytes), source address (6), type (2), data with any padding (46 to 1500), and the CRC (4). Ethernet frames are **variable length**.

**Worked example.**

The **type** field tells the receiver which protocol to hand the data to, for example **IP**, **ARP** or **OSPF**. Without it, the receiver would have a payload and no idea what to do with it.

**On the board:**

*Figure (drawn diagram). Labels: Preamble; 7; SFD; 1; Destination; address; 6; Source; Type; 2; Data and padding; 46 to 1500; CRC; 4; not counted; counted: 64 to 1518 bytes.*

**Remember:** The frame length counts only the destination, source, type, data and CRC fields. The preamble and SFD are never counted.

#### Change the data size, watch the padding

*Label: Try it · Chapter 4, slide 9 of 56 · teaching slide · id `ch4:change-the-data-size-watch-the-padding`*

The data field has a floor and a ceiling: **at least 46 bytes, at most 1500**. When the layer above hands Ethernet less than 46 bytes, Ethernet doesn't refuse it. It adds **padding** bytes until the field reaches 46.

Add the fixed 18 bytes around it (6 + 6 + 2 + 4) and you get the two numbers to memorise. The smallest frame is **64 bytes** and the largest is **1518 bytes**. Why a floor exists at all is one of the best questions in this chapter. Hold onto it, because the CSMA/CD section answers it.

**Interactive model (described, since it runs only in the app):** Model built on the slide frame-format figure (Preamble, SFD, Destination address, Source address, Type, Data and padding, CRC). The student sets the data size (starts at 20 bytes) and the Data and padding field splits into data and padding; frame length updates. 20 bytes gives 26 padding and a 64-byte frame; 46 gives no padding and 64; 1500 gives 1518; over 1500 is invalid.

#### Quick check: frame length

*Chapter 4, slide 10 of 56 · quick check · id `ch4:check-frame-length-5487`*

**Question:** An upper layer gives Ethernet 30 bytes of data. How long is the frame, not counting preamble and SFD?

- **A.** 48 bytes
- **B.** 56 bytes
- **C.** 64 bytes  (correct)
- **D.** 72 bytes

**Answer:** C. 64 bytes

**Why:** 30 is under 46, so **16 bytes of padding** are added. Then 6 + 6 + 2 + 46 + 4 = **64 bytes**.

**Why not the others:**
- A: 48 is 30 + 18, which forgets the padding. Data under 46 bytes is always padded up to 46.
- B: 56 adds the 8 bytes of preamble and SFD, which don't count, and still skips the padding.
- D: 72 adds the preamble and SFD to 64. The question excludes them.

**Hint:** What is the smallest the data field can ever be?

*Source: Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 19*

#### Practice from the book

*Label: Practice · The Ethernet frame · Chapter 4, slide 11 of 56 · practice launcher · id `ch4:practice-s2`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q4-6.

### 4.3 Addresses and ARP

#### Same packet, new frame on every link

*Label: Link addressing · Chapter 4, slide 12 of 56 · teaching slide · id `ch4:same-packet-new-frame-on-every-link`*

Think of a trip with a connecting flight. Your **passport** names you and stays the same the whole way. Your **boarding pass** is only good for one leg, so you get a new one at every stop. In a network, the IP addresses are the passport and the MAC addresses are the boarding pass.

When Alice sends to Bob through two routers, the IP addresses inside the packet stay **N1 to N8 from start to finish**. A MAC address only means something inside its own LAN, so at each router the old frame is thrown away and a new one is built for the next link. That means the **MAC addresses change on every link**.

Watch the written order too, because it's a common trap. IP addresses are written **source, then destination**. Link-layer addresses are written **destination, then source**.

**Step through** (3 steps):
1. **Link 1.** Alice (L1) hands the packet to R1's interface (L2). The frame carries **L2 | L1** (destination, source). The packet inside carries N1 | N8.
2. **Link 2.** R1 throws away the old frame and builds a new one from its L4 to R2's L5. The new frame carries **L5 | L4**. The packet inside still carries N1 | N8.
3. **Link 3.** R2 sends from L7 to Bob at L8. The frame carries **L8 | L7**, and the packet inside still carries N1 | N8. Three different frames carried one unchanged packet.

**Interactive model (described, since it runs only in the app):** Step-through on the slide link-addressing figure: Link 1 frame L2 L1, Link 2 frame L5 L4, Link 3 frame L8 L7, and the datagram N1 N8 never changes.

**Remember:** IP is the passport and stays the same. MAC is the boarding pass and changes on every link.

#### Quick check: addresses per link

*Chapter 4, slide 13 of 56 · quick check · id `ch4:check-addresses-per-link-b4f7`*

**Question:** Alice's packet is on Link 2, between R1 (L4) and R2 (L5). What are the frame and packet addresses, in written order?

- **A.** Frame L4 | L5, packet N1 | N8
- **B.** Frame L5 | L4, packet N1 | N8  (correct)
- **C.** Frame L5 | L4, packet N4 | N5
- **D.** Frame L8 | L1, packet N1 | N8

**Answer:** B. Frame L5 | L4, packet N1 | N8

**Why:** The frame goes from L4 to L5, written **destination first**: L5 | L4. The packet keeps the original IPs, **source first**: N1 | N8.

**Why not the others:**
- A: Right addresses, wrong order. MAC addresses are written destination first.
- C: IP addresses never change hop by hop. N4 and N5 belong to the routers.
- D: L1 and L8 only appear on the first and last links.

**Hint:** Which addresses change per link, and which never do?

*Source: Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 7 (its figure)*

#### How an address goes on the wire

*Label: Ethernet address · Chapter 4, slide 14 of 56 · teaching slide · id `ch4:how-an-address-goes-on-the-wire`*

Every NIC is born with a **6-byte, 48-bit** address, written in hex with colons between the bytes, like `4A:30:10:21:10:1A`.

The way it's sent is a little odd. Imagine reading a sentence word by word in the normal order, but spelling each word backwards. Ethernet does exactly that with bytes. The **bytes** go out left to right in their normal order, but the **bits inside each byte** go out right to left, least significant bit first. So **every byte comes out reversed, but the byte order stays the same**.

**Worked example.**

| Hex | 47 | 20 | 1B | 2E | 08 | EE |
|---|---|---|---|---|---|---|
| Binary | 01000111 | 00100000 | 00011011 | 00101110 | 00001000 | 11101110 |
| **Sent** | **11100010** | 00000100 | 11011000 | 01110100 | 00010000 | 01110111 |

**Remember:** Reverse the bits inside each byte. Never reverse the order of the bytes.

#### Flip a bit, watch the wire

*Label: Try it · Chapter 4, slide 15 of 56 · teaching slide · id `ch4:flip-a-bit-watch-the-wire`*

**Interactive model (described, since it runs only in the app):** Model built on the slide table Hexadecimal / Binary / Transmitted for 47:20:1B:2E:08:EE. The student taps a byte to open it and taps bits to flip them; lines show each written bit moving to its transmitted position (the byte is reversed, byte order is kept). 47 = 01000111 is transmitted as 11100010.

#### Unicast, multicast, broadcast

*Label: Address types · Chapter 4, slide 16 of 56 · teaching slide · id `ch4:unicast-multicast-broadcast`*

Think about mail on a street. A letter can be addressed to one house, to a group like "members of the residents' committee", or to every house on the street. Ethernet destinations work the same way. **Unicast** goes to one station, **multicast** to a group, and **broadcast** to everyone on the LAN. The **source** is different: a frame always comes from exactly one station, so the source is **always unicast**.

You can tell the type at a glance. Look only at the **second hex digit**. **Even means unicast** and **odd means multicast**. Broadcast is the special case of all 48 bits set to 1, written **FF:FF:FF:FF:FF:FF**.

**Worked example.**

`4A:…` has A as its second digit. A is 1010, which is even, so the address is **unicast**. `47:…` has 7, which is 0111 and odd, so it's **multicast**.

The trick works because what really decides the type is the last bit of byte 1: 0 for unicast, 1 for multicast. Remember from the last slide that bytes are sent reversed. That makes this deciding bit the **very first bit on the wire**, so a receiver knows the address type almost instantly.

**Remember:** Look at the second hex digit of the destination: even means unicast and odd means multicast. All F (FF:FF:FF:FF:FF:FF) means broadcast. The source address is always unicast.

#### Who keeps the frame?

*Label: Try it · Chapter 4, slide 17 of 56 · teaching slide · id `ch4:who-keeps-the-frame`*

**Interactive model (described, since it runs only in the app):** Model built on the slide figure Byte 1 ... Byte 6 with the LSB of Byte 1 marked (unicast: 0, multicast: 1). The student picks a destination or flips the last bit of Byte 1 and sees the type change and which of stations B, C, D, E keep the frame. 4A:30:10:21:10:1A is unicast (only B, its owner, keeps it); 47:20:1B:2E:08:EE is multicast (C and D, the group members, keep it); FF:FF:FF:FF:FF:FF is broadcast (all keep it).

#### Finding a MAC address from an IP

*Label: ARP · Chapter 4, slide 18 of 56 · teaching slide · id `ch4:finding-a-mac-address-from-an-ip`*

Here's the problem ARP solves. A knows the **IP address** of the next machine, because routing told it, but to build a frame it needs that machine's **MAC address**. Picture walking into a full classroom looking for someone you've never seen. You'd call out "Who is Ahmed?", everyone would hear you, and only Ahmed would come over and answer you directly.

ARP works exactly like that. The request reaches everyone because A has no idea which station it's looking for, so it is **broadcast**. The reply comes from one station back to the one that asked, so it is **unicast**.

**Step through** (3 steps):
1. A has a packet for IP N2 but no MAC address for it.
2. A **broadcasts** a request: "Looking for the link-layer address of N2." Every station on the LAN receives it.
3. Only B owns N2, so only B answers, **unicast** to A: "I am N2, my address is L2." C and D ignore the request.

**Interactive model (described, since it runs only in the app):** Step-through on the slide ARP figure: System A broadcasts a Request for the link-layer address of N2, only System B answers with a unicast Reply (L2).

**Remember:** The ARP request is broadcast, because the sender does not know which station owns the IP address. The ARP reply is unicast, sent straight back to the station that asked.

#### Quick check: multicast address

*Chapter 4, slide 19 of 56 · quick check · id `ch4:check-multicast-address-18ef`*

**Question:** Which destination address is multicast?

- **A.** 4A:30:10:21:10:1A
- **B.** FF:FF:FF:FF:FF:FF
- **C.** 47:20:1B:2E:08:EE  (correct)
- **D.** 00:1C:2B:3D:4E:5F

**Answer:** C. 47:20:1B:2E:08:EE

**Why:** The second hex digit of **47** is **7**, which is odd, so it's multicast.

**Why not the others:**
- A: The second digit is A (1010), which is even, so it's unicast.
- B: All F means all 48 bits are 1, which is the broadcast address.
- D: 0 is even, so it's unicast.

**Hint:** Only look at the second hex digit.

*Source: Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 9*

#### Quick check: ARP

*Chapter 4, slide 20 of 56 · quick check · id `ch4:check-arp-effe`*

**Question:** How are the ARP request and reply sent?

- **A.** Both broadcast
- **B.** Request unicast, reply broadcast
- **C.** Request broadcast, reply unicast  (correct)
- **D.** Both unicast

**Answer:** C. Request broadcast, reply unicast

**Why:** A doesn't know who owns the IP, so it asks **everyone**. B knows exactly who asked, so it answers **only A**.

**Why not the others:**
- A: B learns A's address from the request, so there's no reason to bother everyone with the reply.
- B: Backwards. A can't unicast without the MAC address it's trying to find.
- D: A unicast request needs the very MAC address ARP is looking for.

*Source: Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 10*

#### Bits on the wire, both ways

*Label: Practice · Address drill · Chapter 4, slide 21 of 56 · teaching slide · id `ch4:bits-on-the-wire-both-ways`*

Random addresses every time. Sometimes you get the hex and give the wire bits, sometimes you get the wire bits and work back to the hex and the address type.

**Interactive model (described, since it runs only in the app):** Practice drill with random addresses: first 8 bits on the wire, address type, or reading wire bits back to hex.

*Source: Written for this deck (new problems each time) from Ch4 slides (261-Ch04-LANs.pdf), slide 8, like its worked example*

#### Practice from the book

*Label: Practice · Addresses and ARP · Chapter 4, slide 22 of 56 · practice launcher · id `ch4:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): P4-2, P4-3.

### 4.4 Encoding and 10 Mbps cabling

#### The clock is hidden inside the signal

*Label: Manchester encoding · Chapter 4, slide 23 of 56 · teaching slide · id `ch4:the-clock-is-hidden-inside-the-signal`*

Start with the problem. If a sender transmits a long run of 0s as a flat line, the receiver has nothing to count with. It can easily lose track of how many bits went by. The fix is to give every bit its own heartbeat.

That's what **Manchester encoding** does in classic Ethernet. Each bit is half low and half high, or the reverse, so there is **always a transition in the middle of every bit**. The receiver locks its clock onto those mid-bit flips. That's why it's called **self-clocking**. The direction of the flip carries the data. In **IEEE 802.3**, 1 is low → high and 0 is high → low. The **G. E. Thomas** convention is simply the opposite.

**Worked example.**

**Differential Manchester**, used by Token Ring (802.5), keeps the mid-bit flip as the clock, but moves the data to the **start** of the bit. A **transition at the start means 0** and **no transition at the start means 1**. So for differential, look at the boundary between bits, not the middle.

**Remember:** Manchester always flips in the middle of every bit, and that flip is the clock. Differential Manchester carries the data at the start of the bit: a flip there means 0, and no flip means 1.

#### Type bits, see the signal

*Label: Try it · Chapter 4, slide 24 of 56 · teaching slide · id `ch4:type-bits-see-the-signal`*

**Interactive model (described, since it runs only in the app):** Model: draws Clock, Data, Manchester (G. E. Thomas), Manchester (IEEE 802.3) and differential Manchester for bits the student types; default is the slide example 10100111001. IEEE 802.3: 1 is low then high.

#### Quick check: differential Manchester

*Chapter 4, slide 25 of 56 · quick check · id `ch4:check-differential-manchester-27b6`*

**Question:** In differential Manchester, how is a 0 sent?

- **A.** No transition in the middle of the bit
- **B.** A transition at the start of the bit  (correct)
- **C.** No transition at the start of the bit
- **D.** A low-to-high transition in the middle

**Answer:** B. A transition at the start of the bit

**Why:** The middle flip is always there, as the clock. The data is at the start of the bit: **a flip there means 0**.

**Why not the others:**
- A: Both Manchester types always flip in the middle.
- C: No flip at the start means 1.
- D: That's plain IEEE Manchester for a 1.

*Source: Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 11*

#### 10BaseX: the name tells you the spec

*Label: Standard Ethernet · Chapter 4, slide 26 of 56 · teaching slide · id `ch4:10basex-the-name-tells-you-the-spec`*

Each Standard Ethernet name reads like a code, so you can decode it instead of memorising it. **10** is the rate, 10 Mbps. **Base** means baseband, a digital signal. The last part is either the maximum segment length in hundreds of meters (5 for 500 m, 2 for roughly 200, really 185 m) or the cable type (**T** for twisted pair, **F** for fiber).

The table also tells a story. The first two use a **bus** of coaxial cable. The later two switched to a **star** with a hub in the middle, cheap twisted pair for short runs and fiber for long ones.

**Worked example.**

On **10Base5**, each station clips onto the thick coax through a transceiver, with a transceiver cable of up to 50 m. **10Base2** is thinner coax that runs straight to each station through a T-connector, with a terminator at both cable ends. **10Base-T** connects each station to a hub with two pairs of UTP. **10Base-F** uses two fiber-optic cables per station.

**On the board:**

| Name | Topology | Cable | Max length | Nodes | Good for |
|---|---|---|---|---|---|
| **10Base5** | Bus | Thick coax | 500 m | 100 | The original, now obsolete |
| **10Base2** | Bus | Thin coax | **185 m** | 30 | No hub needed |
| **10Base-T** | Star | Twisted pair (UTP) | 100 m | 1024 | The cheapest |
| **10Base-F** | Star | Fiber | **2000 m** | 1024 | Between buildings |

**Remember:** 10Base5 and 10Base2 are coax buses. 10Base-T and 10Base-F are stars with a hub. 10Base-F (fiber) reaches the farthest, 2000 m.

#### How far each cable reaches

*Label: Try it · Chapter 4, slide 27 of 56 · teaching slide · id `ch4:how-far-each-cable-reaches`*

**Interactive model (described, since it runs only in the app):** Model built on the Standard Ethernet implementations table: the student drags a distance and sees which of 10Base5 (500 m), 10Base2 (185 m), 10Base-T (100 m), 10Base-F (2000 m) still reach it. It starts at 1500 m, where only 10Base-F reaches.

#### Read the waveform

*Label: Practice · Waveform drill · Chapter 4, slide 28 of 56 · teaching slide · id `ch4:read-the-waveform`*

Now the other direction: you get the signal and have to find the bits. Read the signal and type the bits. Check which scheme it is before you start.

**Interactive model (described, since it runs only in the app):** Practice drill: read a random Manchester or differential Manchester waveform and type the bits.

*Source: Written for this deck (new problems each time) from Ch4 slides (261-Ch04-LANs.pdf), slide 11*

#### Practice from the book

*Label: Practice · Encoding and 10 Mbps cabling · Chapter 4, slide 29 of 56 · practice launcher · id `ch4:practice-s4`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q4-2.

### 4.5 Efficiency, Fast and Gigabit

#### How much of the time is useful

*Label: Efficiency · Chapter 4, slide 30 of 56 · teaching slide · id `ch4:how-much-of-the-time-is-useful`*

On a shared bus, part of the time is lost to collisions and waiting, so not all of the 10 Mbps turns into delivered data. How much is lost depends on one ratio, **a**. It compares how long a signal takes to cross the cable (propagation delay) with how long it takes to push a whole frame out (transmission delay). Roughly, a is *how many frames fit on the cable at once*.

When a is small, a frame covers the whole cable almost instantly, so stations hear each other quickly and few collisions slip through. When a is large, because the cable is long or the frame is short, there's a long window where two stations can start without noticing each other. The slide's model puts it as:

Formula: **Efficiency = 1 / (1 + 6.4 × a)**

**Worked example.**

**Slide example:** 10 Mbps, 2500 m of cable, 512-bit frame, signal speed 2×10⁸ m/s.

```
propagation  = 2500 / 2×10⁸  = 12.5 µs
transmission = 512 / 10⁷     = 51.2 µs
a            = 12.5 / 51.2   = 0.24
efficiency   = 1 / (1 + 6.4 × 0.24) ≈ 39%
```

**Remember:** First find a = propagation delay ÷ transmission delay, then put it into efficiency = 1 / (1 + 6.4a). A longer cable or a shorter frame makes a bigger, so the efficiency drops.

#### Stretch the cable, watch efficiency drop

*Label: Try it · Chapter 4, slide 31 of 56 · teaching slide · id `ch4:stretch-the-cable-watch-efficiency-drop`*

**Interactive model (described, since it runs only in the app):** Model: cable length, frame size and rate. It draws the cable against the length of one frame on the wire (a = how many frames fit on the medium) and shows the slide working. Slide example 2500 m, 512 bits, 10 Mbps: propagation 12.5 us, transmission 51.2 us, a = 0.244, efficiency 39.0%. 500 m gives 76.2%, 1000 m gives 61.5%.

#### 100 Mbps: same MAC, new physical layer

*Label: Fast Ethernet · Chapter 4, slide 32 of 56 · teaching slide · id `ch4:100-mbps-same-mac-new-physical-layer`*

In the 1990s, Fast Ethernet made things ten times faster by changing as little as possible. It **kept the MAC exactly as it was** and only rebuilt the **physical layer**, meaning the cables and encodings. There was one side effect: to keep CSMA/CD working at the higher speed, the **network had to get smaller**. You'll see exactly why in the next section.

The family splits into 100Base-X, which covers TX over copper and FX over fiber, and the separate T4, which reached 100 Mbps on cheaper, older cable by using more pairs.

**Worked example.**

**4B5B** swaps every 4 data bits for a 5-bit code picked so that long runs of 0s never happen. The cost is speed on the line: 4 × 25 Mbps of data goes out as **125 Mbps**. **NRZ-I** then sends it by flipping the signal for a 1 and staying flat for a 0. **T4** splits the traffic over **4** Cat 3 pairs with 8B/6T.

Two oddities on the slide. TX is "STP" in the table but "Cat 5 UTP" in the figure. FX is listed at 185 m, while real FX reaches about 2 km (that part is not from the slides). Go with the slide unless your instructor said otherwise.

**On the board:**

| Name | Cable | Length | Wires | Encoding |
|---|---|---|---|---|
| **100Base-TX** | STP on the table, Cat 5 UTP in the figure | 100 m | 2 | 4B5B + MLT-3 |
| **100Base-FX** | Fiber | 185 m | 2 | 4B5B + NRZ-I |
| **100Base-T4** | UTP Cat 3 | 100 m | **4** | 8B/6T |

**Remember:** Fast Ethernet kept the MAC and changed only the physical layer, the cables and encodings. 100Base-T4 is the only one that uses 4 wires.

#### 1 Gbps: this time the MAC changed

*Label: Gigabit Ethernet · Chapter 4, slide 33 of 56 · teaching slide · id `ch4:1-gbps-this-time-the-mac-changed`*

Gigabit Ethernet (**IEEE 802.3z**) is best understood next to Fast Ethernet. Like before, it keeps the address length, the frame format and the minimum and maximum frame length. Unlike before, it **changed the MAC**. It supports two modes, half duplex and full duplex, and in practice half duplex is ignored and **full duplex is what's used**. Its physical layer also got a lot more complicated. Later, 10 Gigabit Ethernet followed as **802.3ae**.

**Worked example.**

The slide table writes "1000Base-T4". It's the same thing as 1000Base-T in the slide's tree: four-pair UTP with 4D-PAM5.

**On the board:**

| Name | Cable | Length | Wires | Encoding |
|---|---|---|---|---|
| **1000Base-SX** | Fiber, short wave | 550 m | 2 | 8B/10B + NRZ |
| **1000Base-LX** | Fiber, long wave | **5000 m** | 2 | 8B/10B + NRZ |
| **1000Base-CX** | STP | 25 m | 2 | 8B/10B + NRZ |
| **1000Base-T** | UTP | 100 m | 4 | 4D-PAM5 |

**Remember:** Fast Ethernet kept the MAC, and Gigabit Ethernet changed it. 1000Base-LX (long-wave fiber) reaches the farthest, 5000 m.

#### All three tables in one place

*Label: Implementation finder · Chapter 4, slide 34 of 56 · teaching slide · id `ch4:all-three-tables-in-one-place`*

Exams love questions like "which one runs on four Cat 3 pairs?" or "which uses 8B/6T?". Instead of rereading three tables, filter them. Pick a rate, a medium or a minimum distance, and only the matching rows stay lit. The column names are the ones on the slide tables.

**Interactive model (described, since it runs only in the app):** Filter over the 10, 100 and 1000 Mbps implementation tables (Implementation, Medium, Medium Length, Wires, Encoding) by rate, medium and minimum reach.

#### Quick check: Fast vs Gigabit

*Chapter 4, slide 35 of 56 · quick check · id `ch4:check-fast-vs-gigabit-086e`*

**Question:** Which is TRUE about Fast Ethernet compared with Gigabit Ethernet?

- **A.** Both kept the MAC unchanged
- **B.** Fast Ethernet kept the MAC; Gigabit Ethernet changed it  (correct)
- **C.** Gigabit Ethernet changed the frame format
- **D.** Fast Ethernet changed the minimum frame to 512 bytes

**Answer:** B. Fast Ethernet kept the MAC; Gigabit Ethernet changed it

**Why:** Fast Ethernet only changed the physical layer. The Gigabit slide says **"Changed MAC"** outright.

**Why not the others:**
- A: The Gigabit slide says "Changed MAC".
- C: Every generation keeps the same frame format.
- D: The minimum stays 64 bytes in every generation.

*Source: Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slides 16 and 18*

#### Quick check: longest reach

*Chapter 4, slide 36 of 56 · quick check · id `ch4:check-longest-reach-6445`*

**Question:** Which reaches the longest cable length?

- **A.** 10Base-F
- **B.** 100Base-FX
- **C.** 1000Base-SX
- **D.** 1000Base-LX  (correct)

**Answer:** D. 1000Base-LX

**Why:** **1000Base-LX**, long-wave fiber, goes up to **5000 m**.

**Why not the others:**
- A: 10Base-F reaches 2000 m.
- B: 100Base-FX is listed at 185 m on the slide.
- C: 1000Base-SX (short-wave fiber) reaches 550 m.

*Source: Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 18*

#### Efficiency with new numbers

*Label: Practice · Efficiency drill · Chapter 4, slide 37 of 56 · teaching slide · id `ch4:efficiency-with-new-numbers`*

Same formula, no help this time. Work it on paper first: propagation delay, transmission delay, a, then 1 / (1 + 6.4a).

**Interactive model (described, since it runs only in the app):** Practice drill: random cable length, frame size and rate; find a and the efficiency 1/(1+6.4a).

*Source: Written for this deck (new problems each time) from Ch4 slides (261-Ch04-LANs.pdf), slide 15, like its efficiency example*

#### Fast and Gigabit facts

*Label: Practice · Table drill · Chapter 4, slide 38 of 56 · teaching slide · id `ch4:fast-and-gigabit-facts`*

Quick-fire lookups from the slide tables: which implementation uses which cable or encoding, line rates with 4B5B, standard numbers like 802.3z, and nodes per segment.

**Interactive model (described, since it runs only in the app):** Practice drills: table lookups over the implementation tables, and 4B5B and standards facts.

*Source: Written for this deck (new problems each time) from Ch4 slides (261-Ch04-LANs.pdf), slides 16 to 18*

#### Practice from the book

*Label: Practice · Efficiency, Fast and Gigabit · Chapter 4, slide 39 of 56 · practice launcher · id `ch4:practice-s5`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): P4-4.

### 4.6 Frame length and CSMA/CD

#### Why a frame can't be too short

*Label: Bus topology · Chapter 4, slide 40 of 56 · teaching slide · id `ch4:why-a-frame-cant-be-too-short`*

Here's the answer to the question from the frame builder. Imagine you start talking on a bad phone line, and the person at the far end starts talking at the same moment. You only realise you've talked over each other when their voice reaches you. If you'd already hung up by then, you'd never know.

CSMA/CD has the same weakness. A station detects a collision *while it is still transmitting*. Take the worst case. A starts sending, and B, at the far end of the cable (distance d), starts just before A's first bit arrives. The collision then has to travel all the way back to A, so A finds out only after a full round trip of **2d / S**. If A finished sending before that, it thinks the frame got through and never resends it. So the frame has to last at least the round trip:

Formula: **Fmin / R ≥ 2 · dmax / S**

The **maximum** size has a different job, **fairness**. It stops one station from holding the cable for too long. Together they give the familiar numbers: a minimum of 64 bytes and a maximum of 1500 bytes of data.

**Remember:** The minimum frame size keeps the sender sending until a collision can get back to it, so CSMA/CD can detect it. The maximum frame size gives fairness: no station holds the cable too long.

#### Can A hear the collision?

*Label: Collision timing · Chapter 4, slide 41 of 56 · teaching slide · id `ch4:can-a-hear-the-collision`*

Now watch it happen. A sits on the left and B is at distance d. Time runs downward. B starts at the last possible moment, so the collision races back toward A.

Follow the **thick bar**, which shows how long A is still sending, and the **dot**, which marks when the collision reaches A. If the bar ends above the dot, A had stopped before the collision arrived, and **A never finds out**. Try the presets, then push the sliders past the limit yourself.

**Interactive model (described, since it runs only in the app):** Centerpiece, built on the slide space-time figure: A at left, B at distance d, time runs down, A's frame and B's frame as bands, 2d/S marked. Sliders for d, frame bytes and rate, a time scrubber and Play. A detects the collision only if its transmission time F/R is at least 2d/S. Example: 2000 m, 64 bytes, 10 Mbps gives 51.2 us against 20 us, detected; 5600 m gives 56 us, missed.

#### Same frame, 10× faster

*Label: Compare · Chapter 4, slide 42 of 56 · teaching slide · id `ch4:same-frame-10-faster`*

Fast Ethernet kept the same **512-bit** minimum frame but sends it ten times faster, so the frame is over in 5.12 µs instead of 51.2 µs. The round trip has to fit inside that shorter time, and the only thing left to shrink is the cable.

**Interactive model (described, since it runs only in the app):** Model: three buses A to B drawn to scale for 10 Mb/s, 100 Mb/s and 1 Gb/s with the same minimum frame; dmax = Fmin x S / 2R. For 512 bits: 5120 m, 512 m, 51.2 m. A slider changes Fmin from 64 to 512 bytes.

#### Why a maximum: taking turns

*Label: Try it · Chapter 4, slide 43 of 56 · teaching slide · id `ch4:why-a-maximum-taking-turns`*

The slide says the limits exist "to provide **fairness** and correct operation of CSMA/CD". The minimum makes collision detection work. The maximum gives fairness. On a shared cable only one station talks at a time, and nobody can cut in until the current frame ends. A cap on frame size means every station gets a turn soon.

**Interactive model (described, since it runs only in the app):** Model on slide 19 (max frame length is for fairness): A has 12,000 bytes, B one 64-byte frame. Buttons set the most data per frame (1500, 4000, no maximum); a timeline of the shared cable shows A split into frames and B waiting until A's first frame ends (1500: 1.21 ms; no maximum: 9.61 ms at 10 Mbps).

**Remember:** The maximum frame (1518 bytes, with 1500 of data) exists for fairness: no station can hold the cable for too long, so every station gets a turn soon.

#### Quick check: why a minimum frame

*Chapter 4, slide 44 of 56 · quick check · id `ch4:check-why-a-minimum-frame-d156`*

**Question:** Why does Ethernet have a MINIMUM frame length?

- **A.** So no station hogs the cable
- **B.** So the sender is still sending when a collision can reach it  (correct)
- **C.** To leave room for a 46-byte header
- **D.** So CRC-32 has enough bits

**Answer:** B. So the sender is still sending when a collision can reach it

**Why:** The frame must last at least the round trip **2d / S**. Otherwise a collision can come back after the sender has finished, and nobody resends the frame.

**Why not the others:**
- A: That's the reason for the MAXIMUM (fairness).
- C: 46 bytes is the minimum data. The header is 14 bytes.
- D: CRC works on frames of any length.

*Source: Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 19*

#### Frame length with real numbers

*Label: Practice · Frame length drill · Chapter 4, slide 45 of 56 · teaching slide · id `ch4:frame-length-with-real-numbers`*

Fmin / R ≥ 2·dmax / S with new numbers every time. Work it on paper, type the answer, and check the working if you miss.

**Interactive model (described, since it runs only in the app):** Practice drill: random Fmin/R >= 2dmax/S problems for dmax or Fmin.

*Source: Written for this deck (new problems each time) from Ch4 slides (261-Ch04-LANs.pdf), slide 19*

#### Practice from the book

*Label: Practice · Frame length and CSMA/CD · Chapter 4, slide 46 of 56 · practice launcher · id `ch4:practice-s6`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): P4-6.

### 4.7 Bridges and switches

#### A bridge splits the collisions

*Label: Bridged Ethernet · Chapter 4, slide 47 of 56 · teaching slide · id `ch4:a-bridge-splits-the-collisions`*

Picture one big classroom where anyone can talk at any time. The more students there are, the more often two start talking at once. A plain Ethernet bus is that room. Every station is in **one collision domain**, and all of them share the same 10 Mbps.

A bridge is like putting a wall through the middle and adding a door. Each half now has its own conversation, and the bridge only passes a frame through the door when it's meant for the other side. The slide names two benefits. It **separates collision domains**, so fewer stations compete in each one and collisions drop. It also **raises the bandwidth**, because each segment gets its own full 10 Mbps.

**Interactive model (described, since it runs only in the app):** Model built on the slide figures: a. Without bridging (12 stations, 1 domain), b. With bridging (2 domains of 6), bridge with 4 ports (4 domains of 3), and Switch (7 stations, 7 domains). The student picks which stations send at the same moment; two senders in one domain collide.

**Remember:** More collision domains means fewer stations per domain, fewer collisions, and more bandwidth for each station.

#### A switch is a bridge with many ports

*Label: Switched Ethernet · Chapter 4, slide 48 of 56 · teaching slide · id `ch4:a-switch-is-a-bridge-with-many-ports`*

Take the bridge idea to its limit. Give every single station its own room, its own port. That's a **layer 2 switch**: an **N-port bridge** with extra hardware for handling frames faster. Now **every station is its own collision domain**, and nobody shares a segment with anyone else.

**Full-duplex** switched Ethernet removes the last possible collision. Each station gets **two separate links** to the switch, one for sending and one for receiving, like a two-lane road instead of a single lane that traffic takes turns on. Since sending and receiving never share a wire, there's nothing left to collide, so **CSMA/CD isn't needed at all**. And because both directions run at full speed at once, each station gets 10 out plus 10 in, **doubling the bandwidth to 20 Mbps**.

**Interactive model (described, since it runs only in the app):** Model built on the slide full-duplex figure: a Switch with five stations, each with a Transmit and a Receive link. The student toggles one shared link (half duplex: both ends sending collide, CSMA/CD needed, 10 Mbps) against two links (full duplex: no collision, no CSMA/CD, 10 + 10 = 20 Mbps).

**Remember:** In full duplex each station has two links to the switch, one to send and one to receive. Nothing can collide, so CSMA/CD is not needed, and each station gets 10 Mbps out plus 10 Mbps in, 20 Mbps.

#### Who gets how much bandwidth

*Label: Try it · Chapter 4, slide 49 of 56 · teaching slide · id `ch4:who-gets-how-much-bandwidth`*

The slides list two benefits of bridging: **separating collision domains** and **raising the bandwidth**. Both come from one fact: stations in one collision domain share its 10 Mbps, so fewer stations per domain means more bandwidth for each. Push it all the way and you get a switch, then full duplex.

**Interactive model (described, since it runs only in the app):** Model on slides 20 to 23 (bridging raises bandwidth): 12 busy stations on 10 Mbps. Buttons: no bridge (1 domain, 0.83 Mbps each), bridge 2 ports (1.67), bridge 4 ports (3.33), switch (12 domains, 10 each), full-duplex switch (20 each, no CSMA/CD).

**Remember:** Each station gets 10 Mbps ÷ the number of stations in its collision domain. On a switch each station gets the full 10 Mbps, and in full duplex it gets 20 Mbps.

#### How LANs are built today

*Label: Topologies · Chapter 4, slide 50 of 56 · teaching slide · id `ch4:how-lans-are-built-today`*

Once switches took over, LANs became arrangements of stars. The simplest is **point-to-point**, two stations on one link. A **star** puts stations around one switch. **Two stars** link two switches together, and a **hierarchy of stars** adds a top switch that joins the lower ones, the way a building connects each floor's switch to a core switch.

Underneath, every one of them is still a star. **The shared bus is history.**

**Interactive model:** an interactive figure drawn by the app; it has no recorded description (hook `today`)

#### Quick check: switch domains

*Chapter 4, slide 51 of 56 · quick check · id `ch4:check-switch-domains-2f5f`*

**Question:** A 12-port switch has one station per port, all full duplex. How many collision domains, and is CSMA/CD needed?

- **A.** 1 domain, CSMA/CD needed
- **B.** 2 domains, CSMA/CD needed
- **C.** 12 domains, CSMA/CD needed
- **D.** 12 domains, CSMA/CD not needed  (correct)

**Answer:** D. 12 domains, CSMA/CD not needed

**Why:** Each port is its own domain, so there are **12**. Full duplex uses separate send and receive links, so **nothing can collide**.

**Why not the others:**
- A: One domain is a plain bus or hub, where all 12 stations can collide with each other.
- B: Two domains is a bridge with two segments.
- C: The count is right, but full duplex removes the need for CSMA/CD.

*Source: Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 23*

### 4.8 Mixed review

#### Quick check: Review · efficiency

*Chapter 4, slide 52 of 56 · quick check · id `ch4:review-efficiency-0fa6`*

**Question:** 10 Mbps, 512-bit frame, 1000 m cable, S = 2×10⁸ m/s. Efficiency = 1/(1 + 6.4a) is about:

- **A.** 39%
- **B.** 52%
- **C.** 62%  (correct)
- **D.** 76%

**Answer:** C. 62%

**Why:** Propagation = **5 µs** and transmission = **51.2 µs**, so a = 0.0977 and efficiency = 1 / 1.625 ≈ **61.5%**.

**Why not the others:**
- A: That's the slide's 2500 m example.
- B: Check a: 5 / 51.2 ≈ 0.098, not 0.15.
- D: 76% is what a 500 m cable gives.

*Source: Adapted from Ch4 slides (261-Ch04-LANs.pdf), slide 15, efficiency example (1000 m cable instead of 2500 m)*

#### Quick check: Review · Ethernet service

*Chapter 4, slide 53 of 56 · quick check · id `ch4:review-ethernet-service-0cf1`*

**Question:** Which statement about Standard Ethernet is FALSE?

- **A.** It is connectionless
- **B.** It resends frames that fail the CRC check  (correct)
- **C.** It uses CSMA/CD, 1-persistent
- **D.** Its frames are variable length

**Answer:** B. It resends frames that fail the CRC check

**Why:** Ethernet is unreliable. CRC only **detects** errors, and a bad frame is **dropped**, never resent.

**Why not the others:**
- A: True. Ethernet sets up no connection before sending a frame.
- C: True. Standard Ethernet shares the cable with 1-persistent CSMA/CD.
- D: True. Frames range from 64 to 1518 bytes.

*Source: Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 6*

#### Quick check: Review · source address

*Chapter 4, slide 54 of 56 · quick check · id `ch4:review-source-address-8328`*

**Question:** The source address of an Ethernet frame is:

- **A.** Always unicast  (correct)
- **B.** Unicast or multicast
- **C.** Broadcast for ARP requests
- **D.** Any of the three

**Answer:** A. Always unicast

**Why:** A frame always comes from **one** station. Only the destination can be multicast or broadcast.

**Why not the others:**
- B: Multicast is only possible for the destination.
- C: An ARP request has a broadcast destination. Its source is still unicast.
- D: Unicast, multicast or broadcast describes the destination. The source is always one station.

*Source: Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 9*

#### Practice from the book

*Label: Practice · Mixed review · Chapter 4, slide 55 of 56 · practice launcher · id `ch4:practice-s8`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): P4-5.

#### Finish

*Chapter 4, slide 56 of 56 · finish slide · id `ch4:finish`*

### 4.calc Calculator operations used by the in-app tutor

The app's tutor computes numbers with these operations (input -> output). Listed so you know what the deck can calculate.

- `mac`: {address} -> binary, transmitted bits (each byte reversed), type (unicast, multicast, broadcast)
- `efficiency`: {length_m, frame_bits, rate_bps, speed_mps?} -> propagation and transmission delay, a, efficiency 1/(1+6.4a)
- `csma`: {rate_bps, frame_bits?, distance_m?, speed_mps?} -> dmax_m, fmin_bits, collision_detected
- `frame`: {data_bytes} -> padding and frame length
- `manchester`: {bits} -> levels per bit for ieee, thomas, differential

## Chapter 6: Connecting Devices and VLANs

**Scope:** the slide deck covers the three device categories by layer (hub/repeater layer 1, bridge/L2 switch layers 1-2, router/L3 switch layers 1-3, gateway), repeaters regenerating signals without filtering, hubs as multiport repeaters with no MAC address, hierarchy of hubs to pass the 100 m 10Base-T limit, bridges/L2 switches filtering by MAC and never changing MAC addresses, switch vs hub (filtering, collisions, mixed rates and media with the same frame format), transparent switches and IEEE 802.1d (forwarding, learning, loop-free), the learning algorithm (flood unknown destination, forward known, learn from source), the loop problem with redundant switches, the spanning tree algorithm (smallest ID root, shortest paths by hop count, forwarding vs blocking ports, no cables move), the textbook example where S3 ports 2 and 3 and S5 port 1 block, routers (two addresses per interface, act only if destination MAC matches, rewrite MACs because MACs are local), hub vs switch vs router table, VLANs (rewiring problem, logical grouping by software, across switches, a VLAN is a broadcast domain, membership by interface numbers, MAC addresses or combination, manual/semiautomatic/automatic configuration, table maintenance, frame tagging, TDM, IEEE 802.1Q 1996, advantages cost and time, virtual work groups, security).

*Reading: Forouzan, TCP/IP Protocol Suite 6e, Chapter 6 · 54 slides in the deck (13 quick checks), 17 book questions, sections: 0. Start, 1. Hubs and repeaters, 2. Switches, 3. Loops and spanning tree, 4. Routers, 5. VLANs, 6. Mixed review*

**Key points of the chapter:**
- A hub works in layer **1** only. A switch works in layers **1 + 2**, so it reads MAC addresses. A router works in layers **1 + 2 + 3**, so it also reads IP addresses.
- A repeater or hub **regenerates** the signal. It has no filtering and no MAC address, so every frame leaves every port.
- A switch filters by MAC address and **never changes** the MAC addresses in a frame.
- A switch learns from the **source** address and forwards using the **destination**. If the destination is not in its table, it floods the frame out of every other port. If it is, the frame leaves on that one port.
- Transparent switches (IEEE 802.1d) meet three criteria: forwarding, learning, and loop prevention.
- Redundant switches improve reliability but create loops, which make endless copies of frames.
- In spanning tree, the switch with the **smallest ID is the root**, the shortest paths to the root form the tree, and every port off the tree is **blocked**. No cable is unplugged.
- A router has a MAC and an IP address on every interface, only accepts frames whose destination MAC is its own, and **rewrites** the MAC addresses.
- A VLAN is a LAN defined by switch software instead of by cables, and **a VLAN is a broadcast domain**: a broadcast reaches only the members of the sender's VLAN.
- A switch puts a station in a VLAN by its interface number (port), its MAC address, or a combination. The assigning is done manually, semiautomatically or automatically. Switches mark a frame with its VLAN by frame tagging, standardised as **IEEE 802.1Q (1996)**.

### 6.0 Start

#### Connecting Devices and VLANs

*Label: ICS 343 · Chapter 6 · Chapter 6, slide 1 of 54 · title slide · id `ch6:connecting-devices-and-vlans`*

Chapter 4 put a frame on a cable. This chapter is about the boxes in between. You'll see which layers each device understands, how a switch teaches itself where everyone is, why connecting extra switches for safety can melt a network and how spanning tree fixes that, and how a VLAN regroups people without moving a single cable.

Tap **Tutor** at the top on any slide to get it explained another way, a hint, or a new question.

### 6.1 Hubs and repeaters

#### Shout, ask, or mail?

*Label: Warm-up · Chapter 6, slide 2 of 54 · teaching slide · id `ch6:shout-ask-or-mail`*

You need to get one message to one person. You can **shout it across an open office**, so everyone hears it and only the right person keeps it. You can **ask a receptionist** who knows which desk everyone sits at. Or, if the person is in another building, you **send it through the post office**.

Those three ways of delivering are the three devices in this chapter. Tap each way below and watch who ends up hearing the message.

**Interactive model (described, since it runs only in the app):** Model on the slide-3 warm-up cards: the student taps Shout across the open office (= hub: everyone hears, only the target keeps it), Ask a receptionist (= switch: only the one desk gets it) or Post office to another building (= router: connects separate networks) and a small office scene shows who hears the message.

*Source: Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 3, activity 1 (warm-up)*

#### How many layers each device understands

*Label: Three categories · Chapter 6, slide 3 of 54 · teaching slide · id `ch6:how-many-layers-each-device-understands`*

A good way to remember the devices is to ask **how far up the stack each one can read**. The more layers a device understands, the more intelligent its decisions can be.

A **hub** (or repeater) lives only in the **physical layer**. It sees voltages, not frames. A **switch** (or bridge, also called an L2 switch) has the **physical and data link layers**, so it can read MAC addresses. A **router** (also called an L3 switch) has the **bottom three layers**, so it can also read IP addresses. The slide also shows a **gateway**, which can work in all five layers.

**On the board:**

*Figure (drawn diagram). Labels: Application; Transport; Network; Data link; Physical; Gateway; Router; Switch; Hub.*

**Remember:** A hub reads only layer 1, the bits. A switch reads up to layer 2, so it sees MAC addresses. A router reads up to layer 3, so it also sees IP addresses.

#### A repeater regenerates, it doesn't amplify

*Label: Repeater · Chapter 6, slide 4 of 54 · teaching slide · id `ch6:a-repeater-regenerates-it-doesnt-amplify`*

A signal gets weaker and noisier as it travels down a cable. After about 100 m on 10Base-T, the bits become hard to read. A **repeater** sits between two segments of the same LAN and fixes that. It works at the physical layer.

The important word is **regenerates**. An amplifier would make the noise louder along with the signal. A repeater reads the bits from the damaged signal and sends out a **clean, fresh copy** of the original pattern, like someone who re-types a smudged note instead of photocopying it. Because it works only on bits, it **forwards every frame with no filtering**. It doesn't know what a frame or an address is.

**Worked example.**

Picture square pulses arriving rounded and shrunken after a long cable. The repeater sends them out as sharp squares again, in either direction. It extends how far the LAN reaches, but Segment 1 and Segment 2 are still one LAN.

**Remember:** A repeater regenerates the original bits. It does not filter, and it does not amplify noise.

#### A hub is a multiport repeater

*Label: Hub · Chapter 6, slide 5 of 54 · teaching slide · id `ch6:a-hub-is-a-multiport-repeater`*

In its simplest form, a **hub** is a repeater with many ports, wired as a star. Whatever comes in one port is regenerated and sent out of **every other port**. It is the "shout across the open office" device.

When A sends a frame to B, the hub sends it to B, C and D. B sees its own address and keeps the frame. C and D see an address that isn't theirs and discard it. The hub itself never looked. A hub has **no filtering and no MAC address**.

**Interactive model (described, since it runs only in the app):** Model on the slide-9 hub figure and slide-11 switch figure: A sends, the student taps B, C or D as the receiver and toggles Hub or Switch. Hub: every other station gets a copy, the target is Maintained, the other two Discarded (2 copies wasted). Switch: table lookup, out of the one port only (A=1, B=2, C=3, D=4), 0 wasted.

**Remember:** A hub sends every frame out of every other port. Only the station whose MAC address matches the destination keeps it, and the others discard it.

#### Stacking hubs to go further

*Label: Hierarchy of hubs · Chapter 6, slide 6 of 54 · teaching slide · id `ch6:stacking-hubs-to-go-further`*

10Base-T has a **100 m length limit** between a station and its hub. To cover more ground, you can connect hubs to other hubs and build **levels of hierarchy**, a top hub with lower hubs underneath. This extends the reach of the network.

Keep in mind what you learned in Chapter 4. Hubs don't split anything up, so every station under every hub is still in **one big collision domain**. Stacking hubs makes the network longer, not quieter.

**Interactive model (described, since it runs only in the app):** Model on the slide-10 hierarchy figure (top hub, two hubs, three stations each): tapping a station shows its signal repeated by all three hubs to all 5 other stations, so it is one collision domain. Each cable is at most 100 m.

**Remember:** Connecting hubs under a top hub stretches the network past the 100 m cable limit, but every station under every hub is still in one collision domain.

#### Quick check: hub hierarchy

*Chapter 6, slide 7 of 54 · quick check · id `ch6:check-hub-hierarchy-89ae`*

**Question:** A top hub connects two lower hubs, each with 4 stations. How many collision domains are there?

- **A.** 1  (correct)
- **B.** 2
- **C.** 3
- **D.** 8

**Answer:** A. 1

**Why:** Hubs never split anything. Every station under every hub shares **one collision domain**.

**Why not the others:**
- B: Two would need something that filters, like a bridge, between the two halves.
- C: That counts the hubs, not the domains. A hub only repeats bits, so it never starts a new collision domain.
- D: One domain per station happens only when every station has its own switch port.

**Hint:** Does a hub filter frames between its ports, or repeat every bit out of every port?

*Source: Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 10*

#### Quick check: who gets a hub frame

*Chapter 6, slide 8 of 54 · quick check · id `ch6:check-who-gets-a-hub-frame-bdb7`*

**Question:** A station sends a frame through a hub to station B. Which stations receive the frame?

- **A.** Only B
- **B.** B and the hub
- **C.** All other stations on the hub, and only B keeps it  (correct)
- **D.** No one until the hub learns B's port

**Answer:** C. All other stations on the hub, and only B keeps it

**Why:** A hub has no filtering, so it sends the frame out of **every other port**. Each station checks the destination, and only B keeps it.

**Why not the others:**
- A: Only B would get it from a switch that already knows B's port. A hub never filters.
- B: A hub has no MAC address, so it doesn't "receive" frames for itself.
- D: Learning is a switch feature. A hub never learns anything.

**Hint:** Does a hub look at MAC addresses at all?

*Source: Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 9*

#### Practice from the book

*Label: Practice · Hubs and repeaters · Chapter 6, slide 9 of 54 · practice launcher · id `ch6:practice-s1`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q6-3.

### 6.2 Switches

#### The receptionist who knows every desk

*Label: Bridges and L2 switches · Chapter 6, slide 10 of 54 · teaching slide · id `ch6:the-receptionist-who-knows-every-desk`*

A **switch**, or bridge, works in the physical and data link layers. At the physical layer it does what a hub does and regenerates the signal. What makes it smarter is the data link layer. It reads the **destination MAC address** and sends the frame only out of the port that leads there. This is called **filtering**, and it is how a switch limits collisions.

Two details are easy to get wrong in an exam. A switch can connect **different physical layers**, but all of them must use the **same data link layer** (the same MAC and frame format). And the switch **never changes the MAC addresses** in the frame. It only chooses which port to send it out of.

**Worked example.**

A frame for B arrives at port 1. The switch looks up 71:2B:13:45:61:42 in its table, finds port 2, and sends it out of **port 2 only**. C and D never see it, and the frame leaves with exactly the same addresses it arrived with.

**On the board:**

| Station | Address | Port |
|---|---|---|
| A | 71:2B:13:45:61:41 | 1 |
| B | 71:2B:13:45:61:42 | 2 |
| C | 64:2B:13:45:61:12 | 3 |
| D | 64:2B:13:45:61:13 | 4 |

**Remember:** A switch filters by destination MAC and never rewrites the MAC addresses.

#### Why the switch replaced the hub

*Label: Switch vs hub · Chapter 6, slide 11 of 54 · teaching slide · id `ch6:why-the-switch-replaced-the-hub`*

Compare them side by side. A hub has **no filtering**, so every frame leaves every port, and all stations share one medium where **collisions are possible**. A switch **filters by MAC**, so a frame goes to the right port only, and each station can send at any time with **no collisions**.

A switch has one more advantage on the slide. It can connect devices with **different data rates and media**, for example twisted pair at 10 Mbps and fiber at 100 Mbps. That works as long as the **frame format stays the same**.

**On the board:**

|   | Hub | Switch |
|---|---|---|
| **Filtering** | None, out of every port | By MAC, right port only |
| **Collisions** | Possible, shared medium | None, send any time |
| **Mixed rates and media** | Not listed for hubs | Yes, if the frame format is the same |

**Remember:** A switch can join different rates and media. The frame format must stay the same.

#### Invisible on purpose

*Label: Transparent switches · Chapter 6, slide 12 of 54 · teaching slide · id `ch6:invisible-on-purpose`*

A **transparent switch** is one the stations **never know is there**. Nobody configures their computer to use it. You can add a switch or remove one, and nothing needs to be reconfigured.

The standard for this is **IEEE 802.1d**, and it requires three things. **Forwarding**: frames must move from one station to another. **Learning**: the forwarding table must be built automatically from traffic, not typed in. **Loop-free**: loops in the system must be prevented. The next slides take these one at a time. You've seen forwarding, learning is next, and loops get their own section.

**Remember:** IEEE 802.1d asks three things of a transparent switch: it forwards frames, it learns its table by itself from traffic, and it keeps the system loop-free.

#### How a switch teaches itself

*Label: Learning · Chapter 6, slide 13 of 54 · teaching slide · id `ch6:how-a-switch-teaches-itself`*

A new switch starts with an **empty table**, so how does it learn? It uses the one clue every frame carries: the **source address**. A frame arriving on port 1 from A proves that A is reachable through port 1, so the switch writes that down.

Each frame is used twice. The **destination** decides where to send it, and the **source** teaches the switch something new.

**Case 1**: the destination is **not** in the table. The switch doesn't know where to send it, so it **floods** the frame out of all ports except the one it came from. **Case 2**: the destination **is** in the table. The switch **forwards** it out of that one port only. In both cases, if the source isn't in the table yet, the switch adds it.

**Step through** (4 steps):
1. Shows: | Frame | Action | Table now |
|---|---|---|
| **A → D** | D unknown: **flood** ports 2, 3, 4 | A → 1 | The table is empty, so D is unknown and the switch floods the frame out of ports 2, 3 and 4. The source address tells the switch that A is on port 1.
2. Shows: | Frame | Action | Table now |
|---|---|---|
| **D → B** | B unknown: **flood** ports 1, 2, 3 | A → 1, D → 4 | B isn't in the table yet, so the switch floods again, this time out of every port except 4. It learns D → port 4.
3. Shows: | Frame | Action | Table now |
|---|---|---|
| **B → A** | A known: **forward** port 1 only | A → 1, D → 4, B → 2 | A is in the table, so the frame goes out of port 1 only. From the source address, the switch learns B → port 2.
4. Shows: | Frame | Action | Table now |
|---|---|---|
| **C → D** | D known: **forward** port 4 only | A → 1, D → 4, B → 2, C → 3 | D is in the table, so the frame goes out of port 4 only. The switch learns C → port 3. After four frames it knows every station.

**Interactive model (described, since it runs only in the app):** Step player: A->D flood 2,3,4 learn A1; D->B flood 1,2,3 learn D4; B->A forward 1 learn B2; C->D forward 4 learn C3.

**Remember:** The destination address decides which port the frame leaves on. The source address decides what the switch writes into its table.

#### Watch the table fill

*Label: Try it · Chapter 6, slide 14 of 54 · teaching slide · id `ch6:watch-the-table-fill`*

Here is the switch from the slide. Hosts A to D sit on ports 1 to 4, and the table starts empty. Send frames through it and watch two things: **which ports each frame leaves on**, and **what the table gains** from the source address.

Start with the slide's four frames in order: A → B, B → A, C → A, D → C. Only the first one floods. Then empty the table and send them in a different order. The same frame can flood one time and be forwarded the next. It all depends on what the table already holds.

**Interactive model (described, since it runs only in the app):** Live switch model (slide 17 figure, hosts A-D on ports 1-4, empty table): the student sends frames and watches the ports used and the table fill; nothing is marked right or wrong. The slide frames in order give: A->B flood ports 2,3,4, learns A port 1; B->A forward port 1, learns B port 2; C->A forward port 1, learns C port 3; D->C forward port 3, learns D port 4. A log table shows Frame, Flood or forward?, Learns.

**Remember:** If the destination is not in the table, the switch floods the frame. If it is, the frame leaves on that one port. The source address of each frame is what fills the table.

#### Quick check: empty switch table

*Chapter 6, slide 15 of 54 · quick check · id `ch6:check-empty-switch-table-eefe`*

**Question:** A switch's table is empty. Host A (port 1) sends a frame to host B (port 2). What does the switch do?

- **A.** Forwards it out of port 2 only and learns B → port 2
- **B.** Floods it out of ports 2, 3, 4 and learns A → port 1  (correct)
- **C.** Drops it because B is unknown
- **D.** Floods it out of all four ports and learns B → port 2

**Answer:** B. Floods it out of ports 2, 3, 4 and learns A → port 1

**Why:** B is unknown, so the switch **floods** it out of every port except the one it arrived on. It learns from the **source**, so it adds A → port 1.

**Why not the others:**
- A: The switch can't know B's port yet, since the table is empty.
- C: A switch never drops a frame just because the destination is unknown. It floods instead.
- D: It never sends a frame back out of the port it came in on, and it learns from the source (A), not the destination.

**Hint:** Which address does a switch learn from?

*Source: Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 17, activity 3, first frame*

#### Quick check: switch facts

*Chapter 6, slide 16 of 54 · quick check · id `ch6:check-switch-facts-7381`*

**Question:** Which statement about a layer-2 switch is TRUE?

- **A.** It changes the source MAC address to its own
- **B.** It needs every connected station to be configured with its address
- **C.** It can connect a 10 Mbps twisted-pair link to a 100 Mbps fiber link if the frame format is the same  (correct)
- **D.** It works only in the physical layer

**Answer:** C. It can connect a 10 Mbps twisted-pair link to a 100 Mbps fiber link if the frame format is the same

**Why:** A switch can join different **rates and media** as long as the **frame format** is the same, as on the Switch vs Hub slide.

**Why not the others:**
- A: Switches never change MAC addresses. Routers do.
- B: Transparent switches are invisible to stations. Nothing needs configuring.
- D: A switch has both the physical and data link layers.

*Source: Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 13*

#### Be the switch

*Label: Practice · be the switch · Chapter 6, slide 17 of 54 · teaching slide · id `ch6:be-the-switch`*

The slide's activity, with you as the switch. Hosts A to D are on ports 1 to 4 and the table starts empty. Pick a frame, tap the **ports it will leave on**, then send. One port means forward, several means flood.

**Interactive model (described, since it runs only in the app):** Practice drill: the student is the switch (hosts A-D on ports 1-4, empty table), picks a frame, taps the ports it will leave on, and is marked. Unknown destination or broadcast = flood all ports except the incoming one; known = one port; the switch learns the source.

*Source: Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 17, activity 3*

#### Practice from the book

*Label: Practice · Switches · Chapter 6, slide 18 of 54 · practice launcher · id `ch6:practice-s2`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q6-1.

### 6.3 Loops and spanning tree

#### When a backup switch makes things worse

*Label: The loop problem · Chapter 6, slide 19 of 54 · teaching slide · id `ch6:when-a-backup-switch-makes-things-worse`*

A single switch between two LANs is a **single point of failure**. If it dies, the LANs are cut off. So engineers add a second switch in parallel. That **improves reliability**, but it also creates a **loop**, and learning switches handle loops very badly.

Walk through it. A, on LAN 1, sends a frame to D on LAN 2. Neither switch knows D yet, so **both flood** the frame onto LAN 2. Now there are two copies on LAN 2. Each switch sees the other's copy arrive from LAN 2, still for an unknown D, so each floods it back onto LAN 1. Every round makes fresh copies, and the cycle **never ends**. The links fill up with useless traffic. This is called a traffic explosion.

Below is the slide's figure, live. Send the one frame and count the copies. Then try the other two wirings to see what a single switch costs you, and what blocking one port buys.

**Interactive model (described, since it runs only in the app):** Break-it model on the slide-19 loop figure (LAN 1 with A on top, two switches with port 1 up and port 2 down, LAN 2 with D below). Two switches: after A sends one frame, both flood (2 copies on LAN 2, tables A|1), then each floods the other copy back up (2 copies on LAN 1, tables wrongly A|2), forever; copies carried go 1, 3, 5, 7 and D receives 2, 2, 4, 4. One switch: 1 copy, then quiet (single point of failure). Two switches with port 2 of Switch 2 blocking: D gets 1 copy, no loop, cable still plugged in.

**Remember:** Redundant switches improve reliability but create loops, which mean endless copies and wasted bandwidth.

#### Keep the cables, remove the loop logically

*Label: Spanning tree · Chapter 6, slide 20 of 54 · teaching slide · id `ch6:keep-the-cables-remove-the-loop-logically`*

The fix doesn't unplug anything. The **spanning tree algorithm** picks a set of links that reach every LAN without any loop, keeps those active, and switches off the rest. You get **exactly one path between any two LANs**, and the spare links wait in reserve. The logical tree sits on top of the physical wiring, and no cables move.

The steps run in a fixed order:

1. **Elect the root.** The switch with the **smallest ID** wins.
2. **Find the shortest paths** from the root to every switch and LAN.
3. **Build the tree** by combining those shortest paths.
4. **Mark the ports.** Ports on the tree are **forwarding**. Ports off the tree are **blocking**.

**Remember:** The switch with the smallest ID becomes the root. The shortest paths to the root form the tree. Every port off the tree is set to blocking.

#### A small tree, worked out

*Label: Example · Chapter 6, slide 21 of 54 · teaching slide · id `ch6:a-small-tree-worked-out`*

Here's the slide's illustrative network, with cost counted as hops. Four switches with IDs 1, 12, 20 and 31. S1, S2 and S3 form a triangle, and S4 hangs off S3. Step through the four stages and watch one link drop out of the tree.

**Step through** (4 steps):
1. **Step 1, elect the root.** The smallest ID is 1, so **S1 is the root**.
2. **Step 2, shortest paths.** Count hops to S1: S2 and S3 are 1 hop each on their own direct links, and S4 is 2 hops, through S3.
3. **Step 3, build the tree.** Keep the shortest paths: S1–S2, S1–S3 and S3–S4. The S2–S3 link isn't on any shortest path.
4. **Step 4, mark the ports.** Tree ports forward. The ports on **S2–S3 are blocking**. The cable stays plugged in, and no frames cross it.

**Interactive model (described, since it runs only in the app):** Step player on the slide-22 network: S1 ID 1 root, S2 ID 12, S3 ID 20, S4 ID 31; tree S1-S2, S1-S3, S3-S4; S2-S3 blocked.

**Remember:** Find the smallest ID first: that switch is the root. Then block the link that is on no shortest path to the root, because it only closes a loop.

#### Move the root, cut a cable

*Label: Try it · Chapter 6, slide 22 of 54 · teaching slide · id `ch6:move-the-root-cut-a-cable`*

This is the network from the slide's "Find the tree" activity: S1 (ID 42), S2 (ID 17), S3 (ID 8) and S4 (ID 25), with cost counted in hops. It starts on the slide's answer. S3 has the smallest ID, so it is the root, and the S1–S2 link is blocked because S1 and S2 each reach S3 in one hop without it.

Now change it. **Give another switch the smallest ID** and the whole tree turns to face the new root. **Unplug a cable** that is on the tree and the blocked link wakes up to replace it. That is the point of keeping spare links: **blocked does not mean removed**.

**Interactive model (described, since it runs only in the app):** Model on the slide-23/24 network: S1 ID 42, S2 ID 17, S3 ID 8, S4 ID 25, links S1-S2, S1-S3, S2-S3, S3-S4, cost = hops. Default is the slide answer: root S3, S1-S2 blocked. Tapping a switch gives it the smallest ID (the root moves and the tree is recomputed); tapping a cable unplugs it (a blocked spare link starts forwarding; unplugging S3-S4 cuts S4 off).

**Remember:** The root is always the smallest ID. A blocked link is a spare that takes over when a tree link fails.

#### Spanning tree on a bigger system

*Label: Textbook example · Chapter 6, slide 23 of 54 · teaching slide · id `ch6:spanning-tree-on-a-bigger-system`*

The textbook example has five switches (S1 to S5) and four LANs. S1 is the root. Each LAN is reached through the switch that gives it the shortest path to S1, and every other port that would create a second path is turned off.

The result shown on the slide: **ports 2 and 3 of S3 are blocking**, and **port 1 of S5 is blocking**. No frame is sent out of a blocking port. Every other port forwards. The cables are all still connected, but logically there is now exactly one path between any two LANs.

**Worked example.**

Why those ports? In the slide's tree, LAN 1 and LAN 2 hang directly off S1. S2 is reached through LAN 1, and S3 and S4 through LAN 2. Then **LAN 3 is reached through S2**, and **LAN 4 and S5 through S4**. S3 only needs its port 1, on LAN 2, to stay on the tree. Its ports to LAN 3 and LAN 4 would add second paths to LANs the tree already reaches, so they block. S5 is already reached through LAN 4, so its port to LAN 3 would close a loop, and it blocks too.

Some paths here tie on hop count. The slides don't give the tie-break rule, so for the exam, learn the result shown.

**Step through** (3 steps):
1. The actual system, drawn as on the slide: five switches and four LANs. The number next to each switch is the port number. Count the loops: there is more than one closed path through these switches and LANs, so a frame could circle forever.
2. S1 is the root. The small numbers are each node's cost to S1, as in the slide's graph: stepping from a switch onto a LAN costs 1, stepping off a LAN costs 0. The dark lines are the tree: LAN 1 and LAN 2 off S1, LAN 3 through S2, LAN 4 and S5 through S4.
3. Every port forwards except three, which block: S3 ports 2 and 3, and S5 port 1. Those cables stay connected, but no frame is sent out of those ports.

**Interactive model (described, since it runs only in the app):** Step player on the slide-25/26 figure (S1 top left, LAN 1 top middle, S2 top right, LAN 2 left, S3 centre, LAN 3 right, S4 bottom left, LAN 4 bottom middle, S5 bottom right; ports S1: 1 LAN1, 2 LAN2; S2: 1 LAN1, 2 LAN3; S3: 1 LAN2, 2 LAN3, 3 LAN4; S4: 1 LAN2, 2 LAN4; S5: 1 LAN3, 2 LAN4). Root S1. Costs to the root: S1 0, LAN1 1, LAN2 1, S2 1, S3 1, S4 1, LAN3 2, LAN4 2, S5 2. Blocking: S3 ports 2 and 3, S5 port 1.

**Remember:** In the textbook system, S3 ports 2 and 3 and S5 port 1 are blocking. Every other port forwards.

#### Break the tree

*Label: Try it · Chapter 6, slide 24 of 54 · teaching slide · id `ch6:break-the-tree`*

Why exactly those three ports? The quickest way to see it is to change them. Below is the same figure, starting on the slide's answer. **Open a blocked port** and a loop appears straight away. **Block one more port** and some LAN or switch is cut off from the root.

A spanning tree is the balance point between the two: enough ports blocked that **no loop is left**, few enough that **everything is still reachable**, and every path to the root as short as it can be.

**Interactive model (described, since it runs only in the app):** Break-it model on the same slide-26 figure, starting on the slide answer (S3 ports 2 and 3 and S5 port 1 blocking). The student taps a port cable to block or open it; the model counts loops and cut-off nodes, marks one loop, and shows each node cost to S1. All 11 ports open = 3 independent loops. Other loop-free trees with the same costs exist because LAN 3, LAN 4 and S5 have equal-cost ties; the slide result is the one to learn.

**Remember:** Block too few ports and a loop remains. Block too many and a LAN or switch is cut off from the root. The spanning tree leaves exactly one path to every LAN.

#### Quick check: find root and block

*Chapter 6, slide 25 of 54 · quick check · id `ch6:check-find-root-and-block-2fab`*

**Question:** Three switches form a triangle: S1 (ID 5), S2 (ID 3), S3 (ID 9). Cost is hop count. Which switch is the root, and which link is blocked?

- **A.** Root S1, block S2–S3
- **B.** Root S2, block S1–S3  (correct)
- **C.** Root S3, block S1–S2
- **D.** Root S2, block S1–S2

**Answer:** B. Root S2, block S1–S3

**Why:** The smallest ID, **3**, makes **S2** the root. S1 and S3 each reach S2 in one hop on their own links, so the **S1–S3** link only closes the loop and gets blocked.

**Why not the others:**
- A: S1 has ID 5. The root is the smallest ID, 3.
- C: S3 has the largest ID.
- D: S1–S2 is S1's own shortest path to the root, so it stays on the tree.

**Hint:** Start with the root, then count each switch's hops to it.

*Source: Adapted from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 23, activity 4 (three switches, new IDs)*

#### Quick check: how loops are removed

*Chapter 6, slide 26 of 54 · quick check · id `ch6:check-how-loops-are-removed-3d25`*

**Question:** What does the spanning tree algorithm do to remove loops?

- **A.** Physically disconnects redundant cables
- **B.** Puts ports that are not on the tree into blocking state  (correct)
- **C.** Deletes the forwarding tables periodically
- **D.** Converts switches into hubs

**Answer:** B. Puts ports that are not on the tree into blocking state

**Why:** The fix is **logical**, not physical. Ports off the tree are set to **blocking**. No cables move, and the spare links stay ready.

**Why not the others:**
- A: No cables move. The tree is laid over the physical wiring.
- C: Clearing the tables would not stop copies of a frame from circling the loop.
- D: A hub cannot block a port, and it would repeat every copy out of every port.

*Source: Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 21*

#### Find the tree

*Label: Practice · find the tree · Chapter 6, slide 27 of 54 · teaching slide · id `ch6:find-the-tree`*

The slide's activity. Tap the switch that becomes the **root**, then tap the **link that gets blocked**. The first network is the slide's own. Press **New network** for fresh IDs and links.

**Interactive model (described, since it runs only in the app):** Practice drill: tap the root (smallest ID) then the blocked link; first puzzle S1 42, S2 17, S3 8, S4 25 with links S1-S2, S1-S3, S2-S3, S3-S4 (root S3, block S1-S2); New network generates random ones.

*Source: Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 23, activity 4, then new networks*

#### Which ports block?

*Label: Practice · which ports block · Chapter 6, slide 28 of 54 · teaching slide · id `ch6:which-ports-block`*

This is the textbook system, to answer from memory. Tap every port you think is **blocking**, then check.

**Interactive model (described, since it runs only in the app):** Practice drill on the textbook five-switch system: tap the blocking ports. Answer: S3 port 2, S3 port 3, S5 port 1.

*Source: Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slides 25 and 26 (the textbook example)*

#### Put the steps in order

*Label: Practice · the four steps · Chapter 6, slide 29 of 54 · teaching slide · id `ch6:put-the-steps-in-order`*

**Interactive model (described, since it runs only in the app):** Practice drill: order the four spanning tree steps: elect the root (smallest ID), find shortest paths, build the tree, mark ports forwarding or blocking.

*Source: Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 21*

#### Practice from the book

*Label: Practice · Loops and spanning tree · Chapter 6, slide 30 of 54 · practice launcher · id `ch6:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): P6-2, P6-6.

### 6.4 Routers

#### The post office between networks

*Label: Routers · Chapter 6, slide 31 of 54 · teaching slide · id `ch6:the-post-office-between-networks`*

A hub joins stations, and a switch joins stations or LANs. A **router** joins **independent networks into an internet**. It works in layers **1, 2 and 3**, which means it reads IP addresses. On the slide, it sits between a 10-Gigabit LAN of switches and the rest of the Internet.

That third layer changes how a router behaves in three ways:

1. Each interface has **two addresses**, a link-layer (MAC) address and a network-layer (IP) address.
2. It only acts on a frame whose **destination MAC matches the interface it arrived on**. A switch, by contrast, forwards frames addressed to anyone.
3. It **rewrites the MAC addresses**, both source and destination, before sending the packet on.

Why rewrite them? Remember the boarding pass from Chapter 4. **MAC addresses only have local jurisdiction**, so every new link needs a new frame.

**Step through** (4 steps):
1. Alice's frame heads for R1. The frame says **L2 | L1** (to R1's interface, from Alice). Inside, the packet says **N1 | N8**.
2. R1 checks the destination MAC. It's **L2, its own interface**, so it accepts the frame. A frame for any other MAC would be ignored.
3. R1 removes the old frame and reads the **IP** destination, N8, to choose the next hop. The IP addresses N1 and N8 are not changed.
4. R1 builds a **new frame: L5 | L4** (next hop, from its own other interface) around the same **N1 | N8** packet and sends it.

**Interactive model (described, since it runs only in the app):** Step player: Alice (N1, L1) sends to R1; frame L2|L1 with packet N1|N8; R1 accepts because L2 is its interface, reads IP N8, sends a new frame L5|L4 with the same packet N1|N8.

**Remember:** Each router interface has a MAC address and an IP address. A router accepts only frames sent to its own MAC address, and it rewrites the source and destination MAC addresses before sending the packet on.

#### Follow a frame across the slide's network

*Label: Try it · Chapter 6, slide 32 of 54 · teaching slide · id `ch6:follow-a-frame-across-the-slides-network`*

This is the network on the Routers slide: two switches, each with its own Gigabit LAN of three stations, joined by a 10-Gigabit LAN to one router that leads to the rest of the Internet. Send a frame from PC1 to four different places and compare what each device does to it.

Watch the address rows under the figure. As long as the frame only passes through switches, **nothing in it changes**. The moment it has to leave the network, it is addressed to the router, and the router sends on a new frame with **new MAC addresses and the same IP addresses**.

**Interactive model (described, since it runs only in the app):** Model on the slide-27 Routers figure (Rest of the Internet, Router, 10-Gigabit LAN, two switches, three stations on each Gigabit LAN). PC1 sends to: PC2 on the same switch (one switch, MACs unchanged); PC5 on the other switch (both switches and the 10-Gigabit LAN, MACs unchanged, router not involved); a server on the Internet (frame addressed to the router MAC, router rewrites source and destination MAC, IP unchanged); everyone (broadcast reaches the five other PCs and the router LAN interface and stops at the router).

**Remember:** Switches pass a frame on unchanged. A router accepts only frames sent to its own MAC, then rewrites the source and destination MAC addresses.

#### Hub vs switch vs router

*Label: Side by side · Chapter 6, slide 33 of 54 · teaching slide · id `ch6:hub-vs-switch-vs-router`*

Here's the whole first half of the chapter in one table. Read it top to bottom: **more layers means more intelligence**. A hub looks at nothing, a switch at MAC addresses, a router at MAC and network addresses. Only the router, the one device that connects different networks, changes the MAC addresses.

**On the board:**

|   | Hub | Switch | Router |
|---|---|---|---|
| **Layers** | 1 | 1 + 2 | 1 + 2 + 3 |
| **Looks at** | Nothing, regenerates bits | MAC addresses | MAC + network addresses |
| **Changes MAC?** | No | No | **Yes** |
| **Connects** | Stations in a star LAN | Stations or LANs | Independent networks |

**Remember:** Only the router changes MAC addresses.

#### Quick check: which device

*Chapter 6, slide 34 of 54 · quick check · id `ch6:check-which-device-0320`*

**Question:** Which device connects independent networks and changes the MAC addresses of the frames it forwards?

- **A.** Repeater
- **B.** Hub
- **C.** Layer-2 switch
- **D.** Router  (correct)

**Answer:** D. Router

**Why:** Only a **router** works at layer 3, connects independent networks, and builds a new frame with new MAC addresses for the next link.

**Why not the others:**
- A: A repeater only regenerates bits within one LAN.
- B: A hub is a multiport repeater with no addresses.
- C: A switch forwards using MAC addresses but never changes them.

*Source: Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 31 (and activity 5 on slide 29)*

#### Quick check: router interface

*Chapter 6, slide 35 of 54 · quick check · id `ch6:check-router-interface-9519`*

**Question:** What addresses does each interface of a router have?

- **A.** A MAC address only
- **B.** An IP address only
- **C.** A MAC address and an IP address  (correct)
- **D.** No address, a router is transparent

**Answer:** C. A MAC address and an IP address

**Why:** A router works in layers 1, 2 and 3, so every interface has **both** a link-layer (MAC) address and a network-layer (IP) address.

**Why not the others:**
- A: That would be enough for layer 2, but a router also works at the network layer.
- B: It still has to send and receive frames on that link, and frames need a MAC address.
- D: That describes a transparent switch. Stations must address frames to the router's MAC for it to act on them.

**Hint:** Which layers does a router work in?

*Source: Adapted from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 29, activity 5 (item 4 as multiple choice)*

#### Practice from the book

*Label: Practice · Routers · Chapter 6, slide 36 of 54 · practice launcher · id `ch6:practice-s4`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): P6-1.

### 6.5 VLANs

#### The problem: moving people means moving cables

*Label: VLANs · Chapter 6, slide 37 of 54 · teaching slide · id `ch6:the-problem-moving-people-means-moving`*

Picture a switch connecting three LANs, one per work group: Group 1, Group 2 and Group 3. Each group's computers are physically wired to that group's hub. Now the company moves **two engineers from Group 1 to Group 3**. Their desks don't move, but their network membership has to. With physical LANs, the only way to do that is for **technicians to physically re-wire the network**, which is slow, costly and has to be repeated every time people change teams.

**Remember:** Without VLANs, moving a person to another work group means a technician must re-wire their computer to that group's hub.

#### A VLAN is a LAN defined in software

*Label: Logical, not physical · Chapter 6, slide 38 of 54 · teaching slide · id `ch6:a-vlan-is-a-lan-defined-in-software`*

A **virtual LAN** separates "which group you belong to" from "which cable you're plugged into". All stations connect to a **switch running VLAN software**, and the software decides which stations form each LAN. Moving someone to a new group is a **software change only, with no rewiring**. Group membership is defined by software, not by hardware.

VLANs can also **span several switches**. Stations on Switch A in Building 1 and on Switch B in Building 2, linked through a backbone switch, can sit in the same VLAN. That gives you one work group across different buildings.

**Remember:** VLAN membership is set in software. A VLAN can span several switches and buildings.

#### A VLAN = a broadcast domain

*Label: Broadcast domain · Chapter 6, slide 39 of 54 · teaching slide · id `ch6:a-vlan-a-broadcast-domain`*

This is the most important idea about VLANs. A normal switch floods a broadcast out of every port. With VLANs, the broadcast **stays inside the sender's VLAN**. Members of the same VLAN hear it, and members of other VLANs get no copy at all, even when they're plugged into the same switch.

So each VLAN acts like its own separate LAN: **a VLAN = a broadcast domain**. Try it below. Click a computer to change its VLAN, then send a broadcast from any station and watch who receives it.

**Interactive model (described, since it runs only in the app):** Nine PCs on one VLAN switch (V1,V1,V1,V2,V2,V3,V3,V3,V3); broadcast from any PC reaches only its VLAN; student can change VLANs by software.

**Remember:** A broadcast reaches only the members of the sender's VLAN.

#### How the switch decides who is in which VLAN

*Label: Membership · Chapter 6, slide 40 of 54 · teaching slide · id `ch6:how-the-switch-decides-who-is-in-which-vlan`*

Vendors use different characteristics to group stations, and the slide names three:

1. **Interface numbers**, meaning switch ports. For example, ports 1, 2, 3 and 7 are VLAN 1, and ports 4, 10 and 12 are VLAN 2.
2. **MAC addresses**. For example, the stations E2:13:42:A1:23:34 and F2:A1:23:BC:D3:41 are VLAN 1, wherever they plug in.
3. A **combination** that mixes several characteristics and can be reconfigured in software.

**Worked example.**

The difference matters when someone moves desks. With **interface numbers**, plugging the laptop into a different port can change its VLAN. With **MAC addresses**, the laptop keeps its VLAN wherever it's plugged in, because the address travels with the NIC. The model above uses the slide's own lists, so try port 1, then port 4, then switch the rule.

**Interactive model (described, since it runs only in the app):** Model with the slide-37 values: a 12-port switch where ports 1, 2, 3, 7 are VLAN 1 and ports 4, 10, 12 are VLAN 2, and a laptop with MAC E2:13:42:A1:23:34 (VLAN 1 in the MAC list, with F2:A1:23:BC:D3:41). The student taps a port to plug the laptop in and toggles the rule. By interface numbers the VLAN follows the port (port 4 gives VLAN 2, an unlisted port gives no VLAN); by MAC addresses the laptop stays in VLAN 1 on any port.

**Remember:** A switch decides VLAN membership by interface number (port), by MAC address, or by a combination of characteristics.

#### Who puts a station into its VLAN

*Label: Configuration · Chapter 6, slide 41 of 54 · teaching slide · id `ch6:who-puts-a-station-into-its-vlan`*

Membership says *what* is used to group stations. Configuration says *who does the grouping*. The three options run from the most admin work to the least:

1. **Manual:** the admin assigns stations at setup and moves them by hand.
2. **Semiautomatic:** the initial setup is manual, and later migrations happen automatically.
3. **Automatic:** stations join or leave a VLAN using criteria the admin defined. For example, if the criterion is project number, a user who changes project is moved to the new VLAN automatically.

The three columns below are the slide's three boxes. Make things happen and count who has to do the work in each.

**Interactive model (described, since it runs only in the app):** Model on the slide-38 three boxes (Manual, Semiautomatic, Automatic, more to less admin work): the student presses A new station joins or A user changes project and each column counts jobs done by hand. Manual: every join and every move by hand. Semiautomatic: joins by hand, moves automatic. Automatic: 1 job (writing the criteria once), joins and moves automatic.

**Remember:** In manual configuration the admin assigns and moves every station by hand. In semiautomatic, the admin does the first setup and later moves happen automatically. In automatic, stations join and leave VLANs by criteria the admin defined, such as project number.

#### How switches agree on VLAN membership

*Label: Between switches · Chapter 6, slide 42 of 54 · teaching slide · id `ch6:how-switches-agree-on-vlan-membership`*

Once a VLAN spans several switches, Switch A needs to know who is on Switch B, and the reverse. The slide gives three ways to do it:

1. **Table maintenance:** the switches swap their membership tables periodically.
2. **Frame tagging:** an extra header is added to the frame that names its destination VLAN.
3. **Time-division multiplexing:** the trunk between the switches is split into channels, one per VLAN.

The standard is **IEEE 802.1Q (1996)**. It standardised **frame tagging** and made VLANs work across different vendors' equipment.

**Step through** (4 steps):
1. A VLAN 2 station on Switch A, in Building 1, sends a broadcast.
2. Switch A delivers it to its local VLAN 2 member only. The VLAN 1 station gets nothing.
3. To reach VLAN 2 members on Switch B, the frame crosses the trunk with an **extra header, the tag, that names VLAN 2**. That's frame tagging, standardised as **IEEE 802.1Q**.
4. Switch B reads the tag and delivers the frame only to **its VLAN 2 ports**. One VLAN, two buildings, one broadcast domain. (The slide only says the header names the VLAN. This delivery step is the natural inference.)

**Interactive model (described, since it runs only in the app):** Step player: a VLAN 2 broadcast on Switch A reaches the local VLAN 2 member, crosses the trunk with a tag naming VLAN 2 (IEEE 802.1Q frame tagging), and Switch B delivers it only to its VLAN 2 ports.

**Remember:** Switches share VLAN membership by table maintenance, frame tagging or time-division multiplexing (TDM). Frame tagging is the one standardised as IEEE 802.1Q (1996).

#### What a VLAN buys you

*Label: Advantages · Chapter 6, slide 43 of 54 · teaching slide · id `ch6:what-a-vlan-buys-you`*

Take the slide's scenario. Prof. X is in the CS building and Prof. Y is in the Physics building, on different switches, but they share a project. A VLAN that spans both switches puts them in **one work group**. For that to work, the switches have to share membership information, for example with 802.1Q frame tagging.

The figure below is the slide's two-building network with X and Y placed in it. Move Y into X's VLAN, then stop the switches sharing membership, and watch who hears X's broadcast each time.

That scenario shows all three advantages on the slide. **Cost and time**: stations move by software, not by cable. **Virtual work groups**: the same project can span different departments. **Security**: **broadcasts reach only the group**, so people outside the VLAN never see that traffic.

**Interactive model (described, since it runs only in the app):** Model on the slide-35 two-building figure (Backbone switch, Switch A Building 1 with V1, V2, V3, V1; Switch B Building 2 with V2, V3, V1, V2). Prof. X is the first station on A (VLAN 1, CS) and broadcasts; Prof. Y is the first station on B (Physics). Default: Y in VLAN 2 hears nothing. Setting Y to VLAN 1 in software makes Y hear it with 0 cables moved. Turning off membership sharing between the switches stops the broadcast at Building 1.

**Remember:** A VLAN saves cost and time, because moves are software changes and not rewiring. It allows virtual work groups across departments and buildings. It adds security, because broadcasts reach only the group.

#### Quick check: VLAN broadcast

*Chapter 6, slide 44 of 54 · quick check · id `ch6:check-vlan-broadcast-97a4`*

**Question:** A switch has VLAN 1 (3 stations) and VLAN 2 (3 stations). A VLAN 2 station sends a broadcast frame. Who receives it?

- **A.** All 5 other stations
- **B.** Only the other 2 VLAN 2 stations  (correct)
- **C.** Only the VLAN 1 stations
- **D.** No one, VLANs block broadcasts

**Answer:** B. Only the other 2 VLAN 2 stations

**Why:** A VLAN is a **broadcast domain**. The broadcast stays inside VLAN 2, so only the other two VLAN 2 members get a copy.

**Why not the others:**
- A: All 5 would get it only on a switch without VLANs.
- C: That is the wrong VLAN. The broadcast came from VLAN 2, so VLAN 1 gets no copy.
- D: VLANs don't block broadcasts. They limit them to the group.

*Source: Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 36*

#### Quick check: grouping by ports

*Chapter 6, slide 45 of 54 · quick check · id `ch6:check-grouping-by-ports-c0c5`*

**Question:** "Ports 4, 10 and 12 are placed in VLAN 2." This describes grouping by:

- **A.** MAC addresses
- **B.** Interface numbers  (correct)
- **C.** Automatic configuration
- **D.** Time-division multiplexing

**Answer:** B. Interface numbers

**Why:** Ports are the switch's **interfaces**, so this is membership by **interface numbers**.

**Why not the others:**
- A: MAC grouping lists station addresses, not ports.
- C: Automatic configuration says who assigns stations to VLANs, not which characteristic groups them.
- D: TDM is a way for switches to share VLAN membership over a trunk.

*Source: Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 39, activity 6, item 4*

#### Quick check: configuration type

*Chapter 6, slide 46 of 54 · quick check · id `ch6:check-configuration-type-f070`*

**Question:** Initial VLAN setup is done by hand, and later moves happen on their own. This configuration is:

- **A.** Manual
- **B.** Semiautomatic  (correct)
- **C.** Automatic
- **D.** IEEE 802.1Q

**Answer:** B. Semiautomatic

**Why:** Manual setup followed by automatic migration is **semiautomatic**.

**Why not the others:**
- A: Manual means moves are done by hand too.
- C: Automatic means even the initial assignment follows admin criteria.
- D: 802.1Q is the frame tagging standard.

*Source: Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 39, activity 6, item 3*

#### Does the VLAN change?

*Label: Practice · does the VLAN change? · Chapter 6, slide 47 of 54 · teaching slide · id `ch6:does-the-vlan-change`*

Each round gives a random scenario. Membership questions (ports vs MAC addresses) and configuration questions (manual, semiautomatic, automatic) are kept separate.

**Interactive model (described, since it runs only in the app):** Practice drill: random scenarios on membership (port-based: VLAN follows the port; MAC-based: VLAN follows the laptop) and configuration (manual, semiautomatic, automatic).

*Source: Written for this deck (new problems each time) from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 39, in the format of activity 6*

#### Practice from the book

*Label: Practice · VLANs · Chapter 6, slide 48 of 54 · practice launcher · id `ch6:practice-s5`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q6-5, Q6-8.

### 6.6 Mixed review

#### Fill in the blanks

*Label: Practice · exit ticket · Chapter 6, slide 49 of 54 · teaching slide · id `ch6:fill-in-the-blanks`*

**Interactive model (described, since it runs only in the app):** Practice fill-ins: hub, source, spanning tree, 802.1Q.

*Source: Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 45, activity 8 (exit ticket)*

#### Count the domains

*Label: Practice · count the domains · Chapter 6, slide 50 of 54 · teaching slide · id `ch6:count-the-domains`*

The classic exam question for both chapters. Each round draws a random network. Count the **collision** domains and the **broadcast** domains.

**Interactive model (described, since it runs only in the app):** Practice drill: random network; count collision domains (a hub segment is one, each switch or router port is one) and broadcast domains (one per router interface, one per VLAN).

*Source: Written for this deck (new problems each time) from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 31*

#### Quick check: Review · 802.1d

*Chapter 6, slide 51 of 54 · quick check · id `ch6:review-802-1d-7bde`*

**Question:** Which IEEE standard defines the criteria for transparent (learning) switches?

- **A.** IEEE 802.1d  (correct)
- **B.** IEEE 802.1Q
- **C.** IEEE 802.3
- **D.** IEEE 802.3z

**Answer:** A. IEEE 802.1d

**Why:** **802.1d** gives the three criteria: forwarding, learning and loop-free.

**Why not the others:**
- B: 802.1Q is VLAN frame tagging.
- C: 802.3 is Ethernet.
- D: 802.3z is Gigabit Ethernet.

*Source: Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 14*

#### Quick check: Review · VLAN sharing

*Chapter 6, slide 52 of 54 · quick check · id `ch6:review-vlan-sharing-3ad9`*

**Question:** Which is NOT one of the ways switches share VLAN membership information?

- **A.** Table maintenance
- **B.** Frame tagging
- **C.** Time-division multiplexing
- **D.** Spanning tree  (correct)

**Answer:** D. Spanning tree

**Why:** Spanning tree removes loops. The three VLAN methods are table maintenance, frame tagging and TDM.

**Why not the others:**
- A: Table maintenance is one of the three methods on the slide.
- B: Frame tagging is one of the three methods, and 802.1Q standardised it.
- C: Time-division multiplexing is one of the three methods on the slide.

*Source: Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 41*

#### Practice from the book

*Label: Practice · Mixed review · Chapter 6, slide 53 of 54 · practice launcher · id `ch6:practice-s6`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q6-11.

#### Finish

*Chapter 6, slide 54 of 54 · finish slide · id `ch6:finish`*

### 6.calc Calculator operations used by the in-app tutor

The app's tutor computes numbers with these operations (input -> output). Listed so you know what the deck can calculate.

- `learn`: {frames: "A>B,B>A", hosts?: {A:1,B:2,C:3,D:4}} -> for each frame the flood/forward action, what was learned and the table
- `stp`: {nodes: {S1:42,S2:17,...}, links: [["S1","S2"],...]} -> root (smallest ID), hop counts, tree links, blocked links, ambiguous_tie if a switch has two equal shortest paths

## Practice: book questions

The textbook practice questions as the app asks them (often converted to a choice, fill-in or ordering form), with the answer and explanation. The book wording is given when the question was converted.

### Chapter 3: The Data-Link Layer, book questions

*Module 4 skips P3-11 and P3-12 (Poisson and binomial derivations), P3-14 (first-success probabilities over several slots) and P3-15 (probability of an empty slot, which needs the Poisson model): your slides only give the throughput formulas, not the probability model behind them.*

#### 3.1 Basics and framing (book questions)

##### Q3-1

*fill · Converted: complete the sentence*

**Book wording:** Distinguish between communication at the physical layer and communication at the data-link layer.

**Question:** Complete the comparison between the physical layer and the data-link layer.

**Parts and answers:**
- At the physical layer, adjacent nodes exchange ______.: **bits  (choices: bits, frames, datagrams, messages)**
- At the data-link layer, adjacent nodes exchange ______.: **frames  (choices: bits, frames, datagrams, segments)**
- Both kinds of communication are ______.: **node-to-node (one link at a time)  (choices: node-to-node (one link at a time), end-to-end (source host to destination host), process-to-process)**

**Explanation:** Both layers work **node-to-node**, over one link. The difference is the unit: the physical layer moves **bits** as signals, while the data-link layer moves **frames**: bits packed with flags, addresses and error-detection bits. End-to-end communication starts at the network layer.

*Source: Book (Forouzan 6e), Ch. 3, Q3-1*

##### Q3-2

*tf · key question (M1 slide 8 class poll A1) · Converted: true or false*

**Book wording:** Distinguish between a point-to-point link and a broadcast link.

**Question:** True or false, about point-to-point and broadcast links.

**True or false:**
1. A point-to-point link is dedicated to two devices and they use its whole capacity. **True.** That is exactly the slide's definition.
2. On a broadcast link, every pair of devices gets the whole capacity of the medium. **False.** The link is shared, so each pair only gets part of the capacity.
3. Wi-Fi is a point-to-point link because each laptop talks to one access point. **False.** The air is shared by everyone in range, which makes it a broadcast link.
4. Only broadcast links need the MAC sublayer. **True.** MAC decides who uses a shared medium. A point-to-point link has nothing to share.

**Explanation:** A point-to-point link is dedicated to two devices, using the whole capacity (home phone). A broadcast link is shared between several pairs, each using part of the capacity (cellular phones sharing the air).

*Source: Book (Forouzan 6e), Ch. 3, Q3-2; see Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 8, class activity A1*

##### Q3-3

*written · Original: written*

**Question:** Explain why **flags** are needed when we use **variable-size** frames.

**Model answer points:**
- Variable-size frames have no fixed length the receiver could count
- So the start and the end of each frame must be marked
- A flag (special byte, or 01111110) at both ends marks the boundaries and separates frames

**Model answer:** With fixed-size frames the size itself is the delimiter: the receiver just counts (like 53-byte ATM cells). With variable-size frames the receiver has no way to know how long a frame is, so the sender has to **mark where each frame starts and ends**. A flag, a special byte or the bit pattern 01111110, at the beginning and end of the frame does that, and separates one frame from the next.

**Explanation:** Contrast it with ATM: when every frame is the same size, no flags are needed.

*Source: Book (Forouzan 6e), Ch. 3, Q3-3*

##### Q3-4

*mcq · Converted: multiple choice*

**Book wording:** Explain why we cannot bit-stuff in character-oriented framing to change a flag byte appearing in the text.

**Question:** Why can't we use **bit stuffing** in character-oriented framing to change a flag byte that appears in the text?

- **A.** The receiver works in whole 8-bit characters; inserting single bits would break the byte boundaries, so a whole byte (ESC) must be inserted instead  (correct)
- **B.** Bit stuffing only works on flags that are exactly 01111110, and character flags are longer than 8 bits
- **C.** Bit stuffing would remove the header and trailer
- **D.** Character-oriented frames have no flags, so there is nothing to stuff

**Answer:** A. The receiver works in whole 8-bit characters; inserting single bits would break the byte boundaries, so a whole byte (ESC) must be inserted instead

**Explanation:** In character-oriented framing everything (flag, header, data, trailer) is a whole number of bytes, and the receiver reads it character by character. One stuffed bit shifts every following bit, so the receiver would no longer see the right characters. The unit you insert has to be the unit the protocol works in: a byte, the **ESC** character.

**Why not the others:**
- B: A character flag is one byte, 8 bits. The problem isn't its length.
- C: Stuffing never touches the header or trailer. That isn't the issue.
- D: Character-oriented frames have a flag byte at each end. That's why stuffing is needed at all.

*Source: Book (Forouzan 6e), Ch. 3, Q3-4*

##### Q3-24

*mcq · Converted: multiple choice*

**Book wording:** Can two hosts in two different networks have the same link-layer address?

**Question:** Can two hosts in two **different networks** have the same link-layer address?

- **A.** Yes: a link-layer address only matters on its own link, because every router builds a new frame for the next link  (correct)
- **B.** No: the destination would also receive frames meant for the other host
- **C.** No: routers forward a frame end to end using its link-layer addresses
- **D.** Only if the two networks use the same frame format

**Answer:** A. Yes: a link-layer address only matters on its own link, because every router builds a new frame for the next link

**Explanation:** Data-link communication is **node-to-node**. A frame lives on one link, and each router decapsulates it and builds a new frame with new addresses for the next link. So a link-layer address only has to be unique on its own link, and two hosts on different networks never see each other's link-layer address.

**Why not the others:**
- B: Frames never leave their own link, so a host on another network can't receive them.
- C: That's the trap: frames don't go end to end. Each router builds a new one.
- D: Frame format has nothing to do with it. Each link's addresses are local to that link.

**Note:** In practice Ethernet MAC addresses are assigned to be globally unique, so this rarely happens. The question is about whether it is allowed to, and the slides' hop-by-hop idea answers it.

*Source: Book (Forouzan 6e), Ch. 3, Q3-24*

##### P3-1

*fill · key question (M1 slide 15 class activity A2) · Converted: step by step*

**Book wording:** Byte-stuff the following frame payload in which E is the escape byte, F is the flag byte, and D is a data byte other than an escape or a flag character. D E D D F D D E E D F D

**Question:** Byte-stuff this payload. E is the escape byte, F is the flag byte, D is any other data byte.

```
D E D D F D D E E D F D
```

**Parts and answers:**
- How many bytes in the payload are E or F?: **5**
- The stuffed payload: **DEEDDEFDDEEEEDEFD**
- Length of the stuffed payload, in bytes: **17**

**Explanation:** Five special bytes (E, F, E, E, F), so five extra E's: 12 + 5 = **17 bytes**. Stuffed: **D E E D D E F D D E E E E D E F D**.

**Note:** Same payload as Activity A2 on your slides.

*Source: Book (Forouzan 6e), Ch. 3, P3-1; also asked as class activity A2 on Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 15*

##### P3-2

*type · key question (M1 slide 19 class activity A3) · Original: compute*

**Question:** Bit-stuff the following frame payload:

```
0001111111001111101000111111111110000111
```

**Answer:** `00011111011001111100100011111011111010000111`

**Explanation:** The sender counts 1s, stuffs a 0 when the count reaches five, and restarts the count. The runs are seven 1s (1 stuffed), five 1s (1 stuffed) and eleven 1s (2 stuffed), so **4 bits are added** and 40 bits become 44: **00011111011001111100100011111011111010000111**.

**Note:** Same payload as Activity A3 on your slides.

*Source: Book (Forouzan 6e), Ch. 3, P3-2; also asked as class activity A3 on Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 19*

#### 3.2 Error detection and correction (book questions)

##### Q3-5

*mcq · Converted: multiple choice*

**Book wording:** How does a single-bit error differ from a burst error?

**Question:** How does a **single-bit error** differ from a **burst error**?

- **A.** In a single-bit error only one bit of the data unit changes; in a burst error two or more bits change, and the burst length runs from the first to the last corrupted bit  (correct)
- **B.** A single-bit error flips a 0 to 1, while a burst error flips 1s to 0s
- **C.** A burst error always corrupts every bit between the first and last corrupted bit
- **D.** A single-bit error is more likely than a burst error on fast links

**Answer:** A. In a single-bit error only one bit of the data unit changes; in a burst error two or more bits change, and the burst length runs from the first to the last corrupted bit

**Explanation:** A single-bit error changes exactly one bit. A burst error changes two or more bits, and its **length** is measured from the first corrupted bit to the last, even if some bits in between are fine. Bursts are the more likely kind, because noise lasts longer than one bit.

**Why not the others:**
- B: Either kind can flip a bit in either direction. The difference is how many bits change.
- C: Bits inside the burst can survive. They still count toward the length.
- D: The opposite: bits hit = rate × noise time, so faster links get bigger bursts.

*Source: Book (Forouzan 6e), Ch. 3, Q3-5*

##### Q3-6

*fill · Converted: complete the sentence*

**Book wording:** What is the definition of a linear block code?

**Question:** Complete the definition.

**Parts and answers:**
- In a linear block code, the ______ of any two valid codewords is another valid codeword.: **XOR (exclusive-OR)  (choices: XOR (exclusive-OR), AND, rotation, arithmetic sum)**

**Explanation:** A **linear block code** is one in which the exclusive-OR (addition modulo 2) of any two valid codewords creates another valid codeword. "Any rotation is a codeword" is the extra property of a **cyclic** code.

*Source: Book (Forouzan 6e), Ch. 3, Q3-6*

##### Q3-7

*fill · Converted: compute*

**Book wording:** In a block code, a dataword is 20 bits and the corresponding codeword is 25 bits. What are the values of k, r, and n according to the definitions in the text? How many redundant bits are added to each dataword?

**Question:** A dataword is **20 bits** and its codeword is **25 bits**. Find k, r and n, and the redundant bits added to each dataword.

**Parts and answers:**
- k: **20**
- n: **25**
- r: **5**
- Redundant bits per dataword: **5**

**Explanation:** k = dataword size = 20, n = codeword size = 25, r = n − k = **5**. The redundant bits added to each dataword are exactly r = 5.

*Source: Book (Forouzan 6e), Ch. 3, Q3-7*

##### Q3-8

*fill · Original: compute*

**Question:** We add **two** redundant bits to each **8-bit** dataword. Find the number of valid and invalid codewords.

**Parts and answers:**
- a. Valid codewords: **256**
- b. Invalid codewords: **768**

**Explanation:** k = 8, n = 10. Valid = 2^k = **256**. Invalid = 2^n − 2^k = 1024 − 256 = **768**.

*Source: Book (Forouzan 6e), Ch. 3, Q3-8*

##### Q3-9

*mcq · Converted: multiple choice*

**Book wording:** What is the minimum Hamming distance?

**Question:** What is the **minimum Hamming distance** of a code?

- **A.** The smallest Hamming distance between any two valid codewords of the code  (correct)
- **B.** The number of redundant bits r
- **C.** The smallest number of 1s in any codeword, including all-zeros
- **D.** The distance between a sent codeword and the received word

**Answer:** A. The smallest Hamming distance between any two valid codewords of the code

**Explanation:** d_min is the smallest Hamming distance between all possible pairs of valid codewords. It sets what the code can do: detect up to d_min − 1 errors, correct up to ⌊(d_min − 1)/2⌋.

**Why not the others:**
- B: r is a size, not a distance. C(5, 4) and C(3, 2) both have r = 1 but d_min = 2.
- C: The weight shortcut works only for **linear** codes and only over **non-zero** codewords. The all-zero word has weight 0.
- D: That is the number of errors in one transmission, not a property of the code.

*Source: Book (Forouzan 6e), Ch. 3, Q3-9*

##### Q3-10

*type · Original: compute*

**Question:** If we want to be able to **detect 2-bit errors**, what should the minimum Hamming distance be?

**Answer:** `3`

**Explanation:** To detect s errors, d_min = s + 1 = 2 + 1 = **3**.

*Source: Book (Forouzan 6e), Ch. 3, Q3-10*

##### Q3-11

*fill · key question (M2 slide 47 class activity B7) · Original: compute*

**Question:** The Hamming code has d_min = 3, with n = 2^r − 1 and k = n − r. Find the number of bits in the dataword and in the codeword if **r = 3**.

**Parts and answers:**
- Dataword (k): **4**
- Codeword (n): **7**

**Explanation:** n = 2^3 − 1 = **7**, k = 7 − 3 = **4**. This is Hamming(7, 4).

*Source: Book (Forouzan 6e), Ch. 3, Q3-11; also asked as class activity B7 on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 47*

##### Q3-12

*fill · Original: compute*

**Question:** In CRC, the dataword is **5 bits** and the codeword is **8 bits**. How many 0s are added to the dataword to make the dividend? What is the size of the remainder? Of the divisor?

**Parts and answers:**
- 0s appended: **3**
- Remainder size: **3**
- Divisor size: **4**

**Explanation:** n − k = 8 − 5 = **3** redundant bits, so 3 zeros are appended and the remainder has 3 bits. The divisor is one bit longer than the remainder: **4** bits.

*Source: Book (Forouzan 6e), Ch. 3, Q3-12*

##### Q3-13

*mcq · Original: multiple choice*

**Question:** In CRC, which generator (divisor) guarantees the detection of a **single-bit error**?

- **A.** 101  (correct)
- **B.** 100
- **C.** 1

**Answer:** A. 101

**Explanation:** A generator catches every single-bit error if it has at least two terms and its rightmost bit (the x^0 coefficient) is 1. **101** = x^2 + 1 qualifies.

**Why not the others:**
- B: 100 ends in 0, so a single error x^i can be a multiple of it.
- C: 1 has only one bit. Every pattern is divisible by 1, so the syndrome is always 0.

*Source: Book (Forouzan 6e), Ch. 3, Q3-13*

##### Q3-14

*multi · Original: choose all that apply*

**Question:** In CRC, which generators guarantee the detection of an **odd number of errors**? Pick all that apply.

- **A.** 10111  (correct)
- **B.** 101101  (correct)
- **C.** 111

**Answer:** A. 10111, B. 101101

**Explanation:** A generator catches every odd number of errors if it is divisible by x + 1 (binary 11), which happens exactly when it has an **even number of terms**. 10111 and 101101 have four 1s each; 111 has three.

*Source: Book (Forouzan 6e), Ch. 3, Q3-14*

##### Q3-15

*fill · Original: compute*

**Question:** The CRC generator is **1100101**. What is the probability of detecting a burst error of length…

**Parts and answers:**
- a. 5: **1**
- b. 7: **0.96875 (tolerance 0.001)**
- c. 10: **0.984375 (tolerance 0.001)**

**Explanation:** 7 bits means degree **r = 6**. (a) L = 5 ≤ r: always detected, probability **1**. (b) L = 7 = r + 1: 1 − (½)^5 = **0.96875**. (c) L = 10 > r + 1: 1 − (½)^6 = **0.984375**.

*Source: Book (Forouzan 6e), Ch. 3, Q3-15*

##### Q3-16

*mcq · key question (M2 slide 39 class activity B6) · Converted: multiple choice*

**Book wording:** Assume we are sending data items of 16-bit length. If two data items are swapped during transmission, can the traditional checksum detect this error? Explain.

**Question:** 16-bit data items are sent with the traditional checksum. Two data items are **swapped** during transmission. Can the checksum detect this?

- **A.** No: addition is commutative, so the sum and the checksum are unchanged  (correct)
- **B.** Yes: the wrap-around of carries depends on the order of the items
- **C.** Only if the two items differ
- **D.** Yes: the receiver complements the sum, which exposes the order

**Answer:** A. No: addition is commutative, so the sum and the checksum are unchanged

**Explanation:** The checksum is a sum, and a + b = b + a. Swapped items give the same sum, so the receiver's complement is still 0 and it accepts. CRC does not have this weakness.

**Why not the others:**
- B: Wrapped one's-complement addition gives the same result in any order.
- C: Different items still add up to the same total in either order.
- D: Complementing a sum that didn't change changes nothing.

*Source: Book (Forouzan 6e), Ch. 3, Q3-16; also asked as class activity B6 on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 39*

##### Q3-17

*tf · Converted: true or false*

**Book wording:** Can the value of a traditional checksum be all 0s (in binary)? Defend your answer.

**Question:** Can a traditional checksum be all 0s? True or false.

**True or false:**
1. The checksum can be all 0s. **True.** The checksum is the complement of the wrapped sum, so it is 0 whenever the wrapped sum is all 1s.
2. This happens when the wrapped sum of the data is all 1s (0xFFFF for 16 bits). **True.** For example the single item 0xFFFF, or 0x1234 + 0xEDCB = 0xFFFF.
3. The checksum is 0 only when all the data items are 0. **False.** All-zero data gives a sum of 0 and a checksum of all 1s (0xFFFF), the opposite.

**Explanation:** Yes. The checksum is all 0s exactly when the wrapped sum is all 1s, for example data 0x1234 and 0xEDCB.

*Source: Book (Forouzan 6e), Ch. 3, Q3-17*

##### P3-3

*fill · key question (M2 slide 5 class activity B1) · Original: compute*

**Question:** What is the maximum effect (bits corrupted) of a **2-ms** burst of noise on data sent at…

**Parts and answers:**
- a. 1500 bps: **3**
- b. 12 kbps: **24**
- c. 100 kbps: **200**
- d. 100 Mbps: **200000**

**Explanation:** bits = rate × 0.002 s: 1500 × 0.002 = **3**, 12,000 × 0.002 = **24**, 100,000 × 0.002 = **200**, 100,000,000 × 0.002 = **200,000**. Same noise, far more damage at high speed.

*Source: Book (Forouzan 6e), Ch. 3, P3-3; also asked as class activity B1 on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 5*

##### P3-4

*fill · Original: compute and interpret*

**Question:** Apply XOR to each pair, then pick the interpretation.

**Parts and answers:**
- a. 10001 ⊕ 10001: **00000**
- b. 11100 ⊕ 00000: **11100**
- c. 10011 ⊕ 11111: **01100**
- XOR with all 1s…: **complements (flips) every bit  (choices: complements (flips) every bit, leaves the word unchanged, gives all 0s)**

**Explanation:** (a) A word XOR itself is all 0s, so d(x, x) = 0. (b) XOR with all 0s leaves the word unchanged. (c) XOR with all 1s **complements** the word: 10011 → 01100.

*Source: Book (Forouzan 6e), Ch. 3, P3-4*

##### P3-5

*mcq · Converted: multiple choice*

**Book wording:** Prove that the code represented by the following codewords is not linear. You need to find only one case that violates the linearity. {(00000), (01011), (10111), (11111)}

**Question:** Which single fact proves that the code {00000, 01011, 10111, 11111} is **not linear**?

- **A.** 01011 ⊕ 10111 = 11100, which is not a codeword  (correct)
- **B.** 00000 ⊕ 01011 = 01011, which is a codeword
- **C.** 11111 ⊕ 11111 = 00000, which is a codeword
- **D.** It has 4 codewords, which is not a power of 2

**Answer:** A. 01011 ⊕ 10111 = 11100, which is not a codeword

**Explanation:** Linear means the XOR of **every** pair of codewords is a codeword. One pair that fails is enough: 01011 ⊕ 10111 = **11100** is not in the set. (01011 ⊕ 11111 = 10100 also works.)

**Why not the others:**
- B: That pair passes the test. Passing cases can't prove anything is broken.
- C: Also passes: any word XOR itself is 00000, which is in the set.
- D: 4 = 2^2 is a power of 2, and the count alone never proves linearity either way.

*Source: Book (Forouzan 6e), Ch. 3, P3-5*

##### P3-6

*fill · key question (M2 slide 15 class activity B2) · Original: compute*

**Question:** Find each Hamming distance.

**Parts and answers:**
- a. d(10000, 00000): **1**
- b. d(10101, 10000): **2**
- c. d(00000, 11111): **5**
- d. d(00000, 00000): **0**

**Explanation:** XOR and count the 1s: 10000 → **1**, 00101 → **2**, 11111 → **5**, 00000 → **0**.

*Source: Book (Forouzan 6e), Ch. 3, P3-6; also asked as class activity B2 on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 15*

##### P3-7

*fill · Original: compute*

**Question:** Table 3.3 is the C(7, 4) CRC code with divisor 1011 (the code in the "Cyclic codes" slide).

a. Rotate codeword **0101100** one place left. b. XOR **0010110** with **1111111**. Give each result and say whether it is in the table.

**Parts and answers:**
- a. 0101100 rotated left: **1011000**
- Is it a codeword?: **Yes (dataword 1011)  (choices: Yes (dataword 1011), No)**
- b. 0010110 ⊕ 1111111: **1101001**
- Is it a codeword?: **Yes (dataword 1101)  (choices: Yes (dataword 1101), No)**

**Explanation:** (a) Rotating left gives **1011000**, the codeword for 1011, so the cyclic test passes (rotating right gives 0010110, also a codeword). (b) 0010110 ⊕ 1111111 = **1101001**, the codeword for 1101, so the linear test passes. Two passing tests support, but do not prove, that the code is cyclic and linear.

*Source: Book (Forouzan 6e), Ch. 3, P3-7*

##### P3-8

*fill · key question (M2 slide 34 class activity B5) · Original: compute and defend*

**Question:** CRC-8 from Table 3.4 is **100000111**.

**Parts and answers:**
- a. Does it detect every single error?: **Yes: more than one term and the rightmost bit is 1  (choices: Yes: more than one term and the rightmost bit is 1, No: it has too many 0s, Only in the data part)**
- b. Does it detect every burst of size 6?: **Yes: 6 ≤ r = 8  (choices: Yes: 6 ≤ r = 8, No: only bursts of 9 or more, Only with probability 1 − (½)⁸)**
- c. P(detect a burst of size 9): **0.9921875 (tolerance 0.0005)**
- d. P(detect a burst of size 15): **0.99609375 (tolerance 0.0005)**

**Explanation:** r = 8. (a) Yes, it has more than one term and the x^0 coefficient is 1. (b) Yes, every burst of length ≤ 8 is caught. (c) 9 = r + 1: 1 − (½)^7 ≈ **0.992**. (d) 15 > r + 1: 1 − (½)^8 ≈ **0.996**.

*Source: Book (Forouzan 6e), Ch. 3, P3-8; see Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 34, class activity B5*

##### P3-9

*fill · key question (M2 slide 22 class activity B3) · Original: compute*

**Question:** Assuming **even parity**, find the parity bit for each data unit.

**Parts and answers:**
- a. 1001011: **0**
- b. 0001100: **0**
- c. 1000000: **1**
- d. 1110111: **0**

**Explanation:** Count the 1s: four, two, one, six. Only (c) is odd, so only (c) gets parity bit **1**.

*Source: Book (Forouzan 6e), Ch. 3, P3-9; also asked as class activity B3 on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 22*

##### P3-10

*fill · key question (M2 slide 28 class activity B4) · Converted: compute (show the division in the CRC machine)*

**Book wording:** Given the dataword 101001111 and the divisor 10111, show the generation of the CRC codeword at the sender site (using binary division).

**Question:** Dataword **101001111**, divisor **10111**. Generate the CRC codeword at the sender by binary division.

**Parts and answers:**
- Dividend (after appending 0s): **1010011110000**
- Remainder: **0101**
- Codeword: **1010011110101**

**Explanation:** The divisor has 5 bits, so append **four** 0s: 1010011110000. Divide mod 2 by 10111 (quotient 100110111, discarded) and the remainder is **0101**. Codeword = 101001111 | 0101 = **1010011110101**. Dividing the codeword by 10111 leaves 0000.

**Note:** The full step-by-step division is in the "CRC division machine" slide: choose the B4 preset.

*Source: Book (Forouzan 6e), Ch. 3, P3-10; also asked as class activity B4 on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 28*

#### 3.3 HDLC and PPP (book questions)

##### Q3-18

*written · key question (M3 slide 9 class activity C1) · Original: written*

**Question:** Explain why there is only one address field (instead of two) in an HDLC frame.

**Model answer points:**
- All communication is between the primary and a secondary (never secondary to secondary)
- There is only one primary, so its address is not needed
- The field holds the secondary's address
- It is a "to" address when the primary sends and a "from" address when the secondary sends

**Model answer:** In HDLC, every frame goes between the **primary** station and a **secondary** station. Secondaries never talk to each other, and there is only one primary, so its address carries no information. The only address worth carrying is the **secondary's**. So the single address field always holds the secondary's address. When the primary sends the frame, it is a **"to" address** (which secondary should take it). When a secondary sends the frame, it is a **"from" address** (which secondary is answering).

**Explanation:** Same field, same value, two meanings depending on the direction. This is also the first part of class question C1.

*Source: Book (Forouzan 6e), Ch. 3, Q3-18; also asked as class activity C1, first part on Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 9*

#### 3.4 Random access (book questions)

##### Q3-19

*mcq · Original: multiple choice*

**Question:** Which of the following is a **random-access** protocol?

- **A.** CSMA/CD  (correct)
- **B.** Polling
- **C.** TDMA

**Answer:** A. CSMA/CD

**Explanation:** **CSMA/CD** is random access: stations compete and nobody is in charge.

**Why not the others:**
- B: Polling is **controlled access**: a primary station decides who sends.
- C: TDMA is **channelization**: the channel is split into time slots.

*Source: Book (Forouzan 6e), Ch. 3, Q3-19*

##### Q3-20

*type · key question (M4 slide 15 class activity D1) · Original: compute*

**Question:** Stations in a **pure** Aloha network send frames of **1000 bits** at **1 Mbps**. What is the vulnerable time? Answer in ms.

**Answer:** `2` ms

**Explanation:** T_fr = 1000 / 10⁶ = **1 ms**. Pure ALOHA's vulnerable time is 2 × T_fr = **2 ms**.

*Source: Book (Forouzan 6e), Ch. 3, Q3-20; also asked as class activity D1 on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 15*

##### Q3-21

*fill · key question (M4 slide 19 class activity D2) · Converted: step by step*

**Book wording:** In a pure Aloha network with G = 1/2, how is the throughput affected in each of the following cases? a. G is increased to 1. b. G is decreased to 1/4.

**Question:** A pure Aloha network runs at **G = ½** (S = 0.184). Work out the new throughput in each case.

**Parts and answers:**
- a. S when G rises to 1: **0.135 (tolerance 0.01)**
- a. So the throughput…: **decreases  (choices: increases, decreases, stays the same)**
- b. S when G falls to ¼: **0.152 (tolerance 0.01)**
- b. So the throughput…: **decreases  (choices: increases, decreases, stays the same)**

**Explanation:** S = G·e^−2G. **a.** 1 × e^−2 = **0.135**, down from 0.184: more frames, more collisions. **b.** ¼ × e^−½ = **0.152**, also down: too few frames, the channel sits idle. G = ½ is the maximum, so moving either way lowers throughput.

*Source: Book (Forouzan 6e), Ch. 3, Q3-21; also asked as class activity D2 on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 19*

##### Q3-22

*fill · key question (M4 slide 27 class activity D4) · Original: compute*

**Question:** The propagation delay in a broadcast network is **5 μs** and the frame transmission time is **10 μs**.

a. How long does it take for the first bit to reach the destination?
b. How long does it take for the last bit to reach the destination after the first bit has arrived?
c. How long is the network involved with this frame (vulnerable to collision)?

**Parts and answers:**
- a (μs): **5 (tolerance 0.001)**
- b (μs): **10 (tolerance 0.001)**
- c (μs): **15 (tolerance 0.001)**

**Explanation:** **a.** The first bit just travels: T_p = **5 μs**. **b.** The last bit leaves 10 μs after the first and travels the same path, so it arrives **10 μs** after the first. **c.** From the first bit leaving to the last bit arriving: T_fr + T_p = **15 μs**.

*Source: Book (Forouzan 6e), Ch. 3, Q3-22; also asked as class activity D4 on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 27*

##### Q3-23

*mcq · Converted: multiple choice*

**Book wording:** Assume the propagation delay in a broadcast network is 3 μs and the frame transmission time is 5 μs. Can the collision be detected no matter where it occurs?

**Question:** The propagation delay in a broadcast network is **3 μs** and the frame transmission time is **5 μs**. Can a collision be detected no matter where it occurs?

- **A.** Yes, because the frame time is longer than the propagation delay
- **B.** No, because the frame time is less than 2 × 3 = 6 μs  (correct)
- **C.** Yes, because collisions are detected by the receiver
- **D.** No, because collisions can never be detected on a broadcast network

**Answer:** B. No, because the frame time is less than 2 × 3 = 6 μs

**Explanation:** CSMA/CD needs T_fr ≥ 2 × T_p = **6 μs**. With 5 μs, a collision near the far end can return after the sender has finished, so it goes unnoticed.

**Why not the others:**
- A: Longer than one-way isn't enough. The news has to come back: a round trip.
- C: In CSMA/CD the **sender** detects collisions, while it is still sending.
- D: CSMA/CD detects them fine when the frame is long enough.

*Source: Book (Forouzan 6e), Ch. 3, Q3-23*

##### P3-13

*fill · Original: compute*

**Question:** Only three stations are active in a slotted Aloha network: A, B and C. In each slot they generate a frame with probabilities p_A = 0.2, p_B = 0.3 and p_C = 0.4.

a. What is the throughput of each station? b. What is the throughput of the network?

**Parts and answers:**
- a. A: **0.084 (tolerance 0.01)**
- a. B: **0.144 (tolerance 0.01)**
- a. C: **0.224 (tolerance 0.01)**
- b. Network: **0.452 (tolerance 0.01)**

**Explanation:** In slotted Aloha a station succeeds in a slot only if it sends and the others stay silent. A: 0.2 × 0.7 × 0.6 = **0.084**. B: 0.3 × 0.8 × 0.6 = **0.144**. C: 0.4 × 0.8 × 0.7 = **0.224**. The network: 0.084 + 0.144 + 0.224 = **0.452** successful frames per slot.

**Note:** Your slides don't do per-station probabilities. You only need the slotted rule (a slot works only if exactly one station sends) and multiplying independent probabilities.

*Source: Book (Forouzan 6e), Ch. 3, P3-13*

##### P3-16

*type · Original: compute*

**Question:** One useful LAN parameter is the number of bits that fit in 1 meter of the medium, n_(b/m). Find it if the data rate is **100 Mbps** and the propagation speed is **2 × 10⁸ m/s**.

**Answer:** `0.5` bits/m

**Explanation:** n_(b/m) = R / V = 10⁸ / (2 × 10⁸) = **0.5 bit per meter**. Put another way, each bit is 2 m long on the cable.

*Source: Book (Forouzan 6e), Ch. 3, P3-16*

##### P3-17

*type · Original: compute*

**Question:** The bit length of the medium, L_b, is how many bits the medium holds at any time. Find it for a **100 Mbps** LAN where the two stations are **200 m** apart and the propagation speed is **2 × 10⁸ m/s**.

**Answer:** `100` bits

**Explanation:** L_b = L_m × n_(b/m) = 200 × 0.5 = **100 bits**. Same thing via time: T_p = 200 / 2 × 10⁸ = 1 μs, and 1 μs × 100 Mbps = 100 bits.

*Source: Book (Forouzan 6e), Ch. 3, P3-17*

##### P3-18

*written · Original: written*

**Question:** The parameter a is the number of frames that fit in the medium between two stations, a = T_p / T_fr. Another definition is a = L_b / F_b, where L_b is the bit length of the medium and F_b is the frame length in bits. Show that the two definitions are equivalent.

**Model answer points:**
- T_p = L_m / V
- T_fr = F_b / R
- Divide: T_p/T_fr = L_m·R / (V·F_b)
- Recognise L_m·R/V = L_b (bits per meter R/V times length), so a = L_b/F_b

**Model answer:** Let L_m be the medium length, V the propagation speed and R the data rate. Then T_p = L_m / V and T_fr = F_b / R. So T_p / T_fr = (L_m / V) / (F_b / R) = (L_m × R / V) / F_b. But L_m × R / V is the bit length of the medium, L_b (length times bits per meter). So T_p / T_fr = L_b / F_b.

**Explanation:** Both are the same ratio, measured once in time and once in bits.

*Source: Book (Forouzan 6e), Ch. 3, P3-18*

##### P3-19

*type · Original: compute*

**Question:** In a bus CSMA/CD network with a data rate of **10 Mbps**, a collision occurs **20 μs** after the first bit of the frame leaves the sending station. How long must the frame be so the sender can detect the collision? Answer in bits.

**Answer:** `400` bits

**Explanation:** The collision happens 20 μs into the trip, and the collided signal needs another 20 μs to come back. The sender must still be sending at 2 × 20 = **40 μs**, so the frame needs at least 10 Mbps × 40 μs = **400 bits** (50 bytes).

**Note:** This reads "occurs 20 μs after" as the time the first bits meet out on the cable. If you read it as the moment the sender hears the collision, the answer would be 200 bits. The round-trip reading matches how your slides treat collision detection.

*Source: Book (Forouzan 6e), Ch. 3, P3-19*

##### P3-20

*tf · key question (M4 slide 42 class activity D6) · Converted: true or false*

**Book wording:** Assume that there are only two stations, A and B, in a bus CSMA/CD network. The distance between the two stations is 2000 m and the propagation speed is 2 × 10^8 m/s. If station A starts transmitting at time t1: a. Does the protocol allow station B to start transmitting at time t1 + 8 μs? If the answer is yes, what will happen? b. Does the protocol allow station B to start transmitting at time t1 + 11 μs? If the answer is yes, what will happen?

**Question:** A and B are on a bus CSMA/CD network, **2000 m** apart, propagation speed **2 × 10⁸ m/s**. A starts transmitting at t_1. True or false?

**True or false:**
1. The propagation time between A and B is 10 μs. **True.** 2000 / (2 × 10⁸) = 10 μs.
2. B may start at t_1 + 8 μs. **True.** A's first bit hasn't reached B yet, so B senses idle.
3. If B starts at t_1 + 8 μs, both frames get through. **False.** The signals meet on the cable: a collision, and both frames are destroyed.
4. B may start at t_1 + 11 μs. **False.** A's signal reached B at t_1 + 10 μs, so B senses busy and must wait.

**Explanation:** Everything hangs on T_p = 10 μs: before it, B hears idle and collides; after it, B hears A and waits.

*Source: Book (Forouzan 6e), Ch. 3, P3-20; also asked as class activity D6 on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 42*

##### P3-21

*fill · Converted: step by step*

**Book wording:** There are only two stations, A and B, in a bus 1-persistence CSMA/CD network with Tp = 25.6 μs and Tfr = 51.2 μs. Station A has a frame to send to station B. The frame is unsuccessful 2 times and succeeds on the third try. Draw a time-line diagram for this problem. Assume that the R is 1 and 2, respectively, and ignore the time for sending a jamming signal.

**Question:** A bus 1-persistent CSMA/CD network has T_p = **25.6 μs** and T_fr = **51.2 μs**. Station A fails twice and succeeds on the third try. After the failures it draws R = **1**, then R = **2**. Ignore the jamming time. Use your slides' rule T_B = R × T_fr.

**Parts and answers:**
- After the 1st failure, R is chosen from: **{0, 1}  (choices: {0, 1}, {0, 1, 2}, {0, 1, 2, 3}, {1, 2})**
- 1st backoff T_B (μs): **51.2 (tolerance 0.001)**
- After the 2nd failure, R is chosen from: **{0, 1, 2, 3}  (choices: {0, 1}, {0, 1, 2}, {0, 1, 2, 3}, {1, 2, 3, 4})**
- 2nd backoff T_B (μs): **102.4 (tolerance 0.001)**
- Minimum frame time this network needs (μs): **51.2 (tolerance 0.001)**

**Explanation:** After the 1st failure K = 1, so R ∈ {0, 1}; R = 1 gives T_B = 1 × 51.2 = **51.2 μs**. After the 2nd, K = 2, so R ∈ {0, 1, 2, 3}; R = 2 gives **102.4 μs**. The timeline: send, detect, abort, wait 51.2 μs, sense (1-persistent), send, detect, abort, wait 102.4 μs, sense, send the whole 51.2 μs frame with no collision. T_fr = 2 × T_p exactly, so every collision is detected.

**Note:** The book asks for a drawn timeline but doesn't say when B transmits, so the exact detection times can't be fixed. This version asks for the parts that are fully determined. Some versions use T_B = R × T_p instead (25.6 and 51.2 μs).

*Source: Book (Forouzan 6e), Ch. 3, P3-21*

##### P3-22

*tf · key question (M4 slide 44 class activity D7) · Converted: true or false*

**Book wording:** To understand why we need to have a minimum frame size Tfr = 2 × Tp in a CDMA/CD network, assume we have a bus network with only two stations, A and B, in which Tfr = 40 μs and Tp = 25 μs. Station A starts sending a frame at time t = 0.0 μs, and station B starts sending a frame at t = 23.0 μs. Answer the following questions: a. Do frames collide? b. If the answer to part a is yes, does station A detect collision? c. If the answer to part a is yes, does station B detect collision?

**Question:** A bus with two stations: T_fr = **40 μs**, T_p = **25 μs**. A starts sending at **0 μs** and B at **23 μs**. True or false?

**True or false:**
1. a. The frames collide. **True.** At 23 μs B senses idle, because A's first bit arrives only at 25 μs.
2. b. A detects the collision. **False.** B's first bit reaches A at 23 + 25 = 48 μs, but A finished at 40 μs.
3. c. B detects the collision. **True.** A's first bit reaches B at 25 μs while B sends until 63 μs.

**Explanation:** T_fr = 40 < 2 × T_p = 50, so A can finish before the collision gets back. That's exactly why the minimum frame size exists.

*Source: Book (Forouzan 6e), Ch. 3, P3-22; also asked as class activity D7 on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 44*

##### P3-23

*fill · Converted: step by step*

**Book wording:** In a bus 1-persistence CSMA/CD with Tp = 50 μs and Tfr = 120 μs, there are two stations A and B. Both stations start sending frames to each other at the same time. Because the frames collide, each station tries to retransmit. Station A comes out with R = 0 and station B with R = 1. Ignore any other delay including the delay for sending jamming signals. Do the frames collide again? Draw a time-line diagram to prove your claim. Does the generation of a random number help avoid collision in this case?

**Question:** A bus 1-persistent CSMA/CD network, T_p = **50 μs**, T_fr = **120 μs**. A and B both start sending at 0. After the collision A draws R = **0** and B draws R = **1**. Ignore jamming. Use T_B = R × T_fr. Follow the timeline in μs.

**Parts and answers:**
- When each station detects the collision and aborts: **50 (tolerance 0.001)**
- When A's retry actually starts (it senses B's dying signal first): **100 (tolerance 0.001)**
- When B's backoff ends: **170 (tolerance 0.001)**
- At that moment B senses the channel as: **busy  (choices: idle, busy)**
- When B finally starts sending: **270 (tolerance 0.001)**
- Do the frames collide again?: **No  (choices: Yes, No)**

**Explanation:** Each station hears the other's first bit at **50 μs** and aborts. The bits B sent from 0 to 50 keep arriving at A until 100 μs, so A (R = 0, no wait) senses busy and, being 1-persistent, starts at **100 μs**. B waits 1 × 120 μs and senses at **170 μs**, but A's new frame has been reaching B since 150 μs: **busy**. B waits until A's last bit passes, 100 + 120 + 50 = **270 μs**, then sends. **No second collision**: the different random numbers separated them, so yes, the random number helped.

**Note:** With T_B = R × T_p instead, B would come back at 100 μs, exactly when A restarts, sense idle (A's new bits reach B only at 150) and collide again. The answer depends on which backoff unit you use; your slides use T_fr for CSMA/CD.

*Source: Book (Forouzan 6e), Ch. 3, P3-23*

##### P3-24

*type · key question (M4 slide 22 class activity D3) · Original: compute*

**Question:** A pure ALOHA network has a data rate of **10 Mbps**. What is the maximum number of **1000-bit** frames that can be successfully sent per second?

**Answer:** `1840` frames/s

**Explanation:** T_fr = 1000 / 10⁷ = 100 μs, so at most 10,000 frames/s fit. Pure ALOHA's best is S = 0.184 (at G = ½), so **0.184 × 10,000 = 1840 frames/s**.

*Source: Book (Forouzan 6e), Ch. 3, P3-24; also asked as class activity D3 on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 22*

##### P3-25

*fill · key question (M4 slide 37 class activity D5) · Original: compute*

**Question:** In a CSMA/CD network with a data rate of **10 Mbps**, the minimum frame size is **512 bits** for correct collision detection. Keeping the network size the same, what should the minimum frame size be at each rate? Answer in bits.

**Parts and answers:**
- a. 100 Mbps: **5120 (tolerance 0.001)**
- b. 1 Gbps: **51200 (tolerance 0.001)**
- c. 10 Gbps: **512000 (tolerance 0.001)**

**Explanation:** Same network, same T_p, so the frame must still last 512 / 10⁷ = **51.2 μs**. Bits = rate × 51.2 μs: **5120**, **51,200** and **512,000 bits**. The minimum frame grows in step with the rate.

*Source: Book (Forouzan 6e), Ch. 3, P3-25; also asked as class activity D5, second part on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 37*

#### 3.5 Controlled access and channelization (book questions)

##### Q3-25

*written · key question (M5 slide 12 class question E1) · Original: written*

**Question:** Explain why collision is an issue in random-access protocols but not in controlled-access or channelization protocols.

**Model answer points:**
- Random access: each station decides independently when to send (no permission, no schedule), so two can send at once and collide
- Controlled access: a station sends only with permission (reservation, polling or token), so only one station sends at a time
- Channelization: each station has its own pre-assigned band, slot or code, so stations do not compete for the same share

**Model answer:** In **random access** no station is in charge and there is no schedule: each station decides **on its own** when to send (ALOHA, CSMA, CSMA/CD, CSMA/CA). Two stations can make that decision at the same time, so their signals overlap on the shared medium and collide. In **controlled access** a station may send only after it has **permission**: its own reserved minislot, a poll from the primary, or the token. Only one station holds the right at a time, so two never start together. In **channelization** the channel is **divided ahead of time**, and each station has its own frequency band (FDMA), time slot (TDMA) or code (CDMA). No station competes for another's share. In CDMA the signals do add up, but the orthogonal codes let the receiver separate them, so nothing is lost.

**Explanation:** The deciding question is who decides when a station sends. If each station decides alone, collisions are possible. If a station needs permission or has its own fixed share, there are no collisions.

*Source: Book (Forouzan 6e), Ch. 3, Q3-25; also asked as class activity E1, second part on Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 12*

### Chapter 4: Local Area Networks, book questions

*Left out: Q4-5 (10-Gigabit Ethernet) and the Bluetooth and 802.11 wireless questions (Q4-8 to Q4-17, P4-7 to P4-15). Your slides don't teach those.*

#### 4.1 LANs and IEEE 802 (book questions)

##### Q4-1

*fill · Converted: match*

**Book wording:** Compare the data rates for Standard Ethernet, Fast Ethernet, Gigabit Ethernet, and 10 Gigabit Ethernet.

**Question:** Match each Ethernet generation to its data rate.

**Parts and answers:**
- Standard Ethernet: **10 Mbps  (choices: 10 Mbps, 100 Mbps, 1 Gbps, 10 Gbps)**
- Fast Ethernet: **100 Mbps  (choices: 10 Mbps, 100 Mbps, 1 Gbps, 10 Gbps)**
- Gigabit Ethernet: **1 Gbps  (choices: 10 Mbps, 100 Mbps, 1 Gbps, 10 Gbps)**
- 10 Gigabit Ethernet: **10 Gbps  (choices: 10 Mbps, 100 Mbps, 1 Gbps, 10 Gbps)**

**Explanation:** Each generation is **ten times** the one before it: 10 Mbps, 100 Mbps, 1 Gbps, 10 Gbps. The 48-bit address, the frame format, and the 64-byte minimum and 1518-byte maximum frame length stay the same across all of them.

*Source: Book (Forouzan 6e), Ch. 4, Q4-1*

#### 4.2 The Ethernet frame (book questions)

##### Q4-6

*written · key question (Slide 6 frame figure) · Original: written*

**Question:** How is the **preamble** field different from the **SFD** field?

**Model answer points:**
- The preamble is 7 bytes of alternating 1s and 0s
- The preamble alerts the receiver and lets it synchronize its clock
- The SFD is one byte, 10101011
- The SFD marks the start of the frame: its final 11 says the destination address comes next

**Model answer:** The **preamble** is **7 bytes** (56 bits) of alternating 1s and 0s. It alerts the receiver that a frame is coming and lets it **synchronize its clock**. The **SFD** (start frame delimiter) is **1 byte**, `10101011`. It marks where the frame actually **starts**: its last two bits, `11`, tell the receiver that the destination address comes next. Neither one counts in the frame length (64 to 1518 bytes).

**Explanation:** Both fields come before the real frame and only prepare the receiver. The preamble is the rhythm the receiver locks its clock onto. The SFD is the "go" signal that says the frame starts now.

*Source: Book (Forouzan 6e), Ch. 4, Q4-6; see Ch4 slides (261-Ch04-LANs.pdf), slide 6, its frame figure*

#### 4.3 Addresses and ARP (book questions)

##### Q4-7

*written · Original: written*

**Question:** What is the difference between **unicast**, **multicast** and **broadcast** addresses?

**Model answer points:**
- A unicast address identifies one station
- A multicast address identifies a group of stations
- A broadcast address identifies all stations on the network
- The LSB of the first byte tells them apart: 0 means unicast and 1 means multicast; broadcast is all 1s (FF:FF:FF:FF:FF:FF)

**Model answer:** A **unicast** address identifies **one** station. A **multicast** address identifies a **group** of stations. A **broadcast** address identifies **all** stations on the network. On the wire you can tell them apart from the first byte: its **least significant bit** is 0 for unicast and 1 for multicast. Broadcast is the special case of all 1s, `FF:FF:FF:FF:FF:FF`.

**Explanation:** The three definitions are what the book expects. The rule about the first byte's LSB is how your slides test it, so it's worth having ready.

*Source: Book (Forouzan 6e), Ch. 4, Q4-7*

##### P4-1

*type · Original: compute*

**Question:** What is the hexadecimal equivalent of this Ethernet address?

```
01011010 00010001 01010101 00011000 10101010 00001111
```

**Answer:** `5A:11:55:18:AA:0F`

**Explanation:** Split each byte into two 4-bit groups: `0101 1010` is **5A**, `0001 0001` is **11**, and so on. Answer: **5A:11:55:18:AA:0F**.

*Source: Book (Forouzan 6e), Ch. 4, P4-1*

##### P4-2

*type · key question (Slide 8 worked example) · Original: compute*

**Question:** How does the Ethernet address `1A:2B:3C:4D:5E:6F` appear **on the line** in binary?

**Answer:** `01011000 11010100 00111100 10110010 01111010 11110110`

**Explanation:** Bytes are sent left to right, but each byte goes out **least significant bit first**. So reverse the bits inside every byte: 1A = `00011010` becomes `01011000`, 2B = `00101011` becomes `11010100`, and so on. Answer: **01011000 11010100 00111100 10110010 01111010 11110110**.

*Source: Book (Forouzan 6e), Ch. 4, P4-2; see Ch4 slides (261-Ch04-LANs.pdf), slide 8, its worked example*

##### P4-3

*mcq · key question (Slide 9 figure) · Converted: multiple choice*

**Book wording:** If an Ethernet destination address is 07:01:02:03:04:05, what is the type of the address (unicast, multicast, or broadcast)?

**Question:** An Ethernet destination address is `07:01:02:03:04:05`. What type is it?

- **A.** Unicast, because the most significant bit of 07 is 0
- **B.** Multicast, because the least significant bit of 07 is 1  (correct)
- **C.** Broadcast, because it is a destination address
- **D.** You can't tell without the source address

**Answer:** B. Multicast, because the least significant bit of 07 is 1

**Explanation:** Look at the first byte, `07` = `00000111`. Its **least significant bit is 1**, so it's **multicast**. It isn't all 1s, so it isn't broadcast.

**Why not the others:**
- A: The trap: the type is read from the **least** significant bit of the first byte, not the most significant one.
- C: Broadcast is only the all-1s address, FF:FF:FF:FF:FF:FF.
- D: The type is in the destination address itself. The source is always unicast and doesn't help.

*Source: Book (Forouzan 6e), Ch. 4, P4-3; see Ch4 slides (261-Ch04-LANs.pdf), slide 9, its figure*

#### 4.4 Encoding and 10 Mbps cabling (book questions)

##### Q4-2

*multi · key question (Slide 12 figure and table) · Converted: select all that apply*

**Book wording:** What are the common Standard Ethernet implementations?

**Question:** Which of these are **Standard Ethernet** (10 Mbps) implementations? Pick all that apply.

- **A.** 10Base5  (correct)
- **B.** 10Base2  (correct)
- **C.** 10Base-T  (correct)
- **D.** 10Base-F  (correct)
- **E.** 100Base-T4
- **F.** 10Base-FX

**Answer:** A. 10Base5, B. 10Base2, C. 10Base-T, D. 10Base-F

**Explanation:** The four Standard Ethernet implementations are **10Base5** (thick coax, bus), **10Base2** (thin coax, bus), **10Base-T** (UTP, star) and **10Base-F** (fiber, star). **100Base-T4** is Fast Ethernet (100 in front). **10Base-FX** mixes the Standard prefix with the Fast Ethernet fiber name 100Base-FX, and doesn't exist.

*Source: Book (Forouzan 6e), Ch. 4, Q4-2; see Ch4 slides (261-Ch04-LANs.pdf), slide 12, its figure and table*

#### 4.5 Efficiency, Fast and Gigabit (book questions)

##### Q4-3

*mcq · Converted: spot the odd one*

**Book wording:** What are the common Fast Ethernet implementations?

**Question:** Three of these are the common **Fast Ethernet** implementations. Which one is **not**?

- **A.** 100Base-TX
- **B.** 100Base-FX
- **C.** 100Base-T4
- **D.** 1000Base-T4  (correct)

**Answer:** D. 1000Base-T4

**Explanation:** Fast Ethernet is 100 Mbps: **100Base-TX**, **100Base-FX** and **100Base-T4**. **1000Base-T4** starts with 1000, so it's Gigabit Ethernet (your slide's table labels 1000Base-T that way).

**Why not the others:**
- A: 100Base-TX is Fast Ethernet. It uses two pairs with 4B5B and MLT-3.
- B: 100Base-FX is Fast Ethernet over fiber. It uses 4B5B and NRZ-I.
- C: 100Base-T4 is Fast Ethernet over four pairs of Cat 3 UTP.

*Source: Book (Forouzan 6e), Ch. 4, Q4-3*

##### Q4-4

*fill · Converted: match*

**Book wording:** What are the common Gigabit Ethernet implementations?

**Question:** The four common **Gigabit Ethernet** implementations are 1000Base-SX, -LX, -CX and -T4. Match each one to its medium.

**Parts and answers:**
- 1000Base-SX: **Fiber, short wave  (choices: Fiber, short wave, Fiber, long wave, STP copper, UTP, 4 pairs)**
- 1000Base-LX: **Fiber, long wave  (choices: Fiber, short wave, Fiber, long wave, STP copper, UTP, 4 pairs)**
- 1000Base-CX: **STP copper  (choices: Fiber, short wave, Fiber, long wave, STP copper, UTP, 4 pairs)**
- 1000Base-T4: **UTP, 4 pairs  (choices: Fiber, short wave, Fiber, long wave, STP copper, UTP, 4 pairs)**

**Explanation:** **S**X is **s**hort-wave fiber (550 m) and **L**X is **l**ong-wave fiber (5000 m). **C**X is **c**opper STP (25 m). **T**4 is **t**wisted-pair UTP using all 4 pairs (100 m). The letters give it away.

*Source: Book (Forouzan 6e), Ch. 4, Q4-4*

##### P4-4

*type · key question (Same calculation as slide 15) · Original: compute*

**Question:** A 10Base5 cable is **2500 m** long and the signal travels at **200,000,000 m/s**. How long does a bit take to get from one end of the network to the other, if the equipment adds a **10 μs** delay? Answer in μs.

**Answer:** `22.5` μs

**Explanation:** Propagation: 2500 m ÷ (2 × 10^8 m/s) = **12.5 μs**. Add the equipment delay: 12.5 + 10 = **22.5 μs**.

*Source: Book (Forouzan 6e), Ch. 4, P4-4; see Ch4 slides (261-Ch04-LANs.pdf), slide 15, the same calculation*

#### 4.6 Frame length and CSMA/CD (book questions)

##### P4-6

*fill · Converted: step by step*

**Book wording:** In a Standard Ethernet LAN, the average size of a frame is 1000 bytes. If a noise of 2 ms occurs on the LAN, how many frames are destroyed?

**Question:** On a Standard Ethernet LAN the average frame is **1000 bytes**. A burst of noise lasts **2 ms**. Work it out in steps.

**Parts and answers:**
- Time to send one frame (ms): **0.8 (tolerance 0.01)**
- How many frame times the noise covers: **2.5 (tolerance 0.01)**
- At least how many frames are destroyed?: **3**

**Explanation:** Standard Ethernet is 10 Mbps, so one frame takes 8000 bits ÷ 10^7 bps = **0.8 ms**. The noise covers 2 ÷ 0.8 = **2.5** frame times. A frame hit even partly is destroyed, so at least **3 frames** are lost. (If the noise starts late inside a frame, it can touch 4.)

*Source: Book (Forouzan 6e), Ch. 4, P4-6*

#### 4.8 Mixed review (book questions)

##### P4-5

*fill · Original: compute*

**Question:** You design a LAN for **100 employees**. Find the data rate each use needs, in bps.

**a.** Each employee retrieves a **10 MB** file, on average **10 times** in an **8-hour** day.
**b.** **10 employees** at a time access the Internet at **250 kbps** each.
**c.** Each employee receives **10 e-mails per hour**, **100 kB** each, and **half** of them may receive at the same time.

**Parts and answers:**
- a (bps): **2777778 (tolerance 0.01)**
- b (bps): **2500000 (tolerance 0.01)**
- c (bps): **111111 (tolerance 0.01)**
- Total (Mbps): **5.39 (tolerance 0.01)**

**Explanation:** **a.** 100 × (10,000,000 × 8 bits) × 10 ÷ (8 × 3600 s) ≈ **2,777,778 bps**.
**b.** 10 × 250,000 = **2,500,000 bps**.
**c.** ½ × 100 × 10 × (100,000 × 8) ÷ 3600 ≈ **111,111 bps**.
Total ≈ **5,388,889 bps**, about **5.39 Mbps**.

**Note:** The book says each file is retrieved "in a second" (80 Mbps per download while it lasts). The solutions file ignores that and averages over the 8-hour day, and says itself that the real rate needed is much higher. This key follows the solutions file.

**Flag:** The solutions file writes part a as 277,778 bps and the total as 2.89 Mbps. That's an arithmetic slip: 100 × 80,000,000 × 10 ÷ 28,800 = 2,777,778. Its own formula gives the numbers here.

*Source: Book (Forouzan 6e), Ch. 4, P4-5*

### Chapter 6: Connecting Devices and VLANs, book questions

#### 6.1 Hubs and repeaters (book questions)

##### Q6-3

*fill · Converted: complete the sentence*

**Book wording:** How is a hub related to a repeater?

**Question:** Complete the sentence.

**Parts and answers:**
- A hub is a ________ repeater.: **multiport or multi-port or multiple port or multiple-port or multi port or multiport repeater or multi-port repeater**

**Explanation:** A hub is a **multiport repeater**. It regenerates the signal like a repeater does, but out of every port. It still works only at the physical layer, so it can't filter anything.

*Source: Book (Forouzan 6e), Ch. 6, Q6-3*

#### 6.2 Switches (book questions)

##### Q6-1

*written · key question (Slide 11 worked example) · Original: written*

**Question:** What do we mean when we say that a switch can **filter** traffic? Why is filtering important?

**Model answer points:**
- The switch checks the destination MAC (link-layer) address
- It looks it up in its table and forwards the frame only to the port toward the destination, not to all ports
- Why it matters: less traffic on the other segments (fewer collisions, more usable bandwidth)

**Model answer:** A switch reads the **destination MAC address** of each frame, looks it up in its table, and sends the frame **only out the port** that leads to that station, instead of out every port like a hub. That matters because the other segments never see the frame. Traffic on them drops, they don't share collisions, and each one keeps its bandwidth.

**Explanation:** Filtering is what a switch does and a hub cannot: it sends each frame only out of the port toward its destination.

*Source: Book (Forouzan 6e), Ch. 6, Q6-1; see Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 11*

##### Q6-9

*tf · Converted: true or false*

**Book wording:** What do we mean when we say that a link-layer switch can filter traffic? Why is filtering important?

**Question:** True or false, about a **link-layer switch** filtering traffic.

**True or false:**
1. It decides where a frame goes by reading the destination IP address. **False.** A link-layer switch only sees link-layer (MAC) addresses. IP addresses are a router's job.
2. Once it knows where the destination is, it sends the frame out only that port. **True.** That is filtering: the frame leaves on one port instead of on every port.
3. A hub can filter traffic too, since it regenerates the signal. **False.** Regenerating is all a hub does. It has no addresses and no table, so every frame goes out every port.
4. Filtering reduces the traffic that reaches the other segments. **True.** Frames stay on the segment they belong to, which is why filtering matters.

**Explanation:** Q6-9 asks the same thing as Q6-1, just naming the link layer. The answer: switches have access to station link-layer addresses, forward each frame only toward its segment, and so reduce traffic.

*Source: Book (Forouzan 6e), Ch. 6, Q6-9*

##### Q6-2

*mcq · Converted: multiple choice*

**Book wording:** What is a transparent switch?

**Question:** What is a **transparent** switch?

- **A.** A switch the stations don't know is there: you can add or remove it with no reconfiguration  (correct)
- **B.** A switch that sends every frame out every port, so all traffic is visible
- **C.** A switch whose table an administrator types in by hand
- **D.** A switch that works only at the physical layer, so it never reads addresses

**Answer:** A. A switch the stations don't know is there: you can add or remove it with no reconfiguration

**Explanation:** **Transparent** means invisible to the stations. They never know the switch exists, and adding or removing it needs no reconfiguration. It builds its table itself by learning (IEEE 802.1d: forwarding, learning, loop-free).

**Why not the others:**
- B: That's flooding, which a switch does only for unknown destinations. "Transparent" isn't about visible traffic.
- C: That's the opposite: a transparent switch learns its table automatically from traffic.
- D: That describes a hub or repeater. A switch works at the data-link layer and reads MAC addresses.

*Source: Book (Forouzan 6e), Ch. 6, Q6-2*

#### 6.3 Loops and spanning tree (book questions)

##### Q6-4

*mcq · Converted: multiple choice*

**Book wording:** What is the difference between a forwarding port and a blocking port?

**Question:** After spanning tree runs, what is the difference between a **forwarding** port and a **blocking** port?

- **A.** A forwarding port passes frames; a blocking port stays connected but forwards no frames  (correct)
- **B.** A blocking port is physically unplugged by the algorithm
- **C.** A blocking port only drops broadcast frames and forwards the rest
- **D.** Only the root switch has forwarding ports

**Answer:** A. A forwarding port passes frames; a blocking port stays connected but forwards no frames

**Explanation:** Ports on the tree **forward**. Ports off the tree **block**: the cable stays plugged in, but no frames cross it. That removes the loop logically, and the link waits in reserve.

**Why not the others:**
- B: No cables move. The tree is logical, on top of the physical wiring.
- C: A blocking port forwards nothing, not just broadcasts.
- D: Every switch has forwarding ports, including its port toward the root.

*Source: Book (Forouzan 6e), Ch. 6, Q6-4*

##### P6-2

*order · key question (Slide 20 figure, mirrored) · Converted: put in order*

**Book wording:** Repeat the steps in Figure 6.5 if host F in LAN 2 sends a frame to host B in LAN 1.

**Question:** In Figure 6.5 (two LANs joined by two switches, both tables empty), host **F** in LAN 2 sends a frame to host **B** in LAN 1. Put the events in order.

**Correct order:**
1. F sends the frame on LAN 2; both switches receive it on port 2
2. Both switches add "F, port 2" to their tables and, not knowing B, forward the frame to LAN 1
3. Two copies of the frame are now on LAN 1, so B gets a duplicate
4. Each switch receives the other's copy on port 1, changes F to port 1 and forwards it back to LAN 2
5. Two copies are on LAN 2 again, and the cycle repeats forever

**Explanation:** It's Figure 6.5 mirrored: F takes A's role and the frame starts on LAN 2. Every pass doubles back through the other switch, so the copies never stop and the tables keep flipping F between ports 1 and 2.

*Source: Book (Forouzan 6e), Ch. 6, P6-2; see Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 20, its figure, mirrored*

##### P6-3

*mcq · Converted: multiple choice*

**Book wording:** Repeat the steps in Figure 6.5 if host B in LAN 1 sends a frame to host C in the same LAN.

**Question:** Same network as Figure 6.5, both tables empty. Host **B** in LAN 1 sends a frame to host **C**, also in LAN 1. What happens?

- **A.** C gets it through the hub, and both switches also flood it to LAN 2, starting the same loop  (correct)
- **B.** Only C gets it: the switches see that C is on LAN 1 and drop the frame
- **C.** Only the first switch forwards it, because the second one hears it later
- **D.** Nothing reaches LAN 2, because frames between hosts on one LAN never cross a switch

**Answer:** A. C gets it through the hub, and both switches also flood it to LAN 2, starting the same loop

**Explanation:** C gets the frame through the hub. But the switches don't know C yet, so each one learns "B, port 1" and **floods** the frame to LAN 2. Two copies come back to LAN 1, and the loop runs just like Figure 6.5.

**Why not the others:**
- B: The trap: a switch can only filter a destination already in its table. With empty tables, it floods.
- C: Both switches hear the frame at the same time on their port 1, and both forward it.
- D: A switch filters a frame only when its table says the destination is on the port it came from. It doesn't know that yet.

**Flag:** In the solutions file figure, the switches still show "B, port 1" after the copies come back. By Figure 6.5's own pattern (panel c changes A to port 2), they should flip to "B, port 2" at that point.

*Source: Book (Forouzan 6e), Ch. 6, P6-3*

##### P6-45

*tf · Converted: true or false*

**Book wording:** P6-4: In Figure 6.5, do we have a loop problem if we change the hub in one of the LANs with a link-layer switch? P6-5: … if we change each hub in the LANs with a link-layer switch?

**Question:** Figure 6.5 again. True or false?

**True or false:**
1. Replace the hub in **one** LAN with a switch, and the loop disappears. **False.** The loop comes from the two switches joining the LANs in parallel. Changing what's inside one LAN doesn't remove that second path.
2. Replace the hubs in **both** LANs with switches, and the loop is still there. **True.** Traffic inside each LAN drops, but the two switches between the LANs still forward frames in both directions (solutions file, P6-5).

**Explanation:** Only spanning tree, which blocks one of the two parallel paths, fixes the loop.

*Source: Book (Forouzan 6e), Ch. 6, P6-4 and P6-5*

##### P6-6

*ports · key question (Slides 25 and 26 worked example) · Converted: build the tree*

**Book wording:** Find the spanning tree and the logical connection between the switches in Figure 6.13.

**Question:** Figure 6.13: four switches joined through four LANs in a ring. S1 has the smallest ID. **Tap the port(s) that should block** so the tree has no loop and every LAN keeps its shortest path to the root.

**Figure (switch ports to tap):** a: S1 to LAN 1 (port 1); b: S1 to LAN 2 (port 2); c: S2 to LAN 1 (port 1); d: S2 to LAN 3 (port 2); e: S3 to LAN 2 (port 1); f: S3 to LAN 4 (port 2); g: S4 to LAN 3 (port 1); h: S4 to LAN 4 (port 2).

**Accepted answers (ports to block):** {h} or {g}

**Explanation:** **S1 is the root** (smallest ID). LAN 1 and LAN 2 hang off it. S2 reaches the root through LAN 1, and S3 through LAN 2. Then LAN 3 is reached through S2, and LAN 4 through S3. That leaves **S4** with two equally short ways to the root, through LAN 3 or through LAN 4. Keeping both closes the ring, so **exactly one S4 port blocks**. If ties go to the lower switch ID (S2 before S3), S4 keeps port 1 and **port 2 to LAN 4 blocks**.

**Also accepted:** Blocking S4 port 1 (to LAN 3) instead is also a valid shortest-path tree. The slides don't give a tie-break rule.

*Source: Book (Forouzan 6e), Ch. 6, P6-6; see Ch6 slides (Chapter6_Devices_VLANs.pdf), slides 25 and 26, the same example*

##### P6-7

*ports · Converted: build the tree*

**Book wording:** Find the spanning tree and the logical connection between the switches in Figure 6.14.

**Question:** Figure 6.14: three switches and three LANs. S1 has the smallest ID. **Tap the port(s) that should block.**

**Figure (switch ports to tap):** a: S1 to LAN 1; b: S2 to LAN 1; c: S3 to LAN 1; d: S1 to LAN 2; e: S3 to LAN 2; f: S2 to LAN 3; g: S3 to LAN 3.

**Accepted answers (ports to block):** {c, f} or {c, g} or {e, f} or {e, g}

**Explanation:** **S1 is the root.** LAN 1 and LAN 2 hang off it (cost 1). S2 reaches the root through LAN 1. S3 is on both LAN 1 and LAN 2, so it keeps one and blocks the other. LAN 3 can be reached through S2 or through S3, so one of those ports blocks. The solutions file keeps S3 on LAN 2 and S3 for LAN 3, so it blocks **S3's port to LAN 1** and **S2's port to LAN 3**.

**Also accepted:** Every pair here ties on cost, so all four combinations (one S3 port to LAN 1 or LAN 2, plus one port to LAN 3) are valid trees, and the slides give no tie-break rule. The solutions file blocks S3 to LAN 1 and S2 to LAN 3. With a lower-ID tie-break, as in P6-6, S2 would win LAN 3 and S3's port to LAN 3 would block instead.

*Source: Book (Forouzan 6e), Ch. 6, P6-7*

#### 6.4 Routers (book questions)

##### P6-1

*fill · key question (Slide 31 table) · Converted: complete the sentence*

**Book wording:** A switch uses a filtering table; a router uses a routing table. Can you explain the difference?

**Question:** Complete both sentences.

**Parts and answers:**
- A switch's filtering table is searched with the frame's ______ destination address.: **link-layer (MAC)  (choices: link-layer (MAC), network-layer (IP), port-number (transport))**
- A router's routing table is searched with the packet's ______ destination address.: **network-layer (IP)  (choices: link-layer (MAC), network-layer (IP), port-number (transport))**

**Explanation:** Each device uses the address of the highest layer it understands. A switch (layer 2) uses the **link-layer** address of the frame. A router (layer 3) uses the **network-layer** address of the datagram.

*Source: Book (Forouzan 6e), Ch. 6, P6-1; see Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 31, its table*

##### Q6-10

*written · Original: written*

**Question:** Which one has more overhead, a **switch** or a **router**? Explain your answer.

**Model answer points:**
- A router has more overhead
- It works at three layers (up to the network layer) instead of two
- It looks up the routing table using the network-layer (IP) address
- It changes the link-layer (MAC) addresses / builds a new frame before forwarding

**Model answer:** A **router** has more overhead. It processes each packet at **three layers** instead of two, searches its **routing table** by network-layer (IP) address, and **rewrites the MAC addresses** (builds a new frame) before sending the packet on. A switch only reads the frame's MAC address, finds the port, and forwards it unchanged.

**Explanation:** Same logic as Q6-11 (hub vs switch), one layer higher: the more layers a device processes, the more work per frame.

*Source: Book (Forouzan 6e), Ch. 6, Q6-10*

#### 6.5 VLANs (book questions)

##### Q6-5

*written · key question (Slides 32 and 33 example) · Original: written*

**Question:** How does a VLAN save a company **time and money**?

**Model answer points:**
- Reconfiguration is done in software
- No physical rewiring is needed when someone moves between groups

**Model answer:** Group membership is set by **software**, not by cables. When a person moves to another group or another office, the administrator changes the VLAN configuration instead of **rewiring** anything, so no physical reconfiguration is needed.

**Explanation:** The solutions file says the same: the reconfiguration is done in software, so no physical reconfiguration is needed.

*Source: Book (Forouzan 6e), Ch. 6, Q6-5; see Ch6 slides (Chapter6_Devices_VLANs.pdf), slides 32 and 33, their example*

##### Q6-6

*mcq · Converted: multiple choice*

**Book wording:** How does a VLAN provide extra security for a network?

**Question:** How does a VLAN add **security** to a network?

- **A.** Broadcasts reach only members of the same VLAN, so people outside the group never receive them  (correct)
- **B.** It encrypts every frame inside the VLAN
- **C.** It hides each station's MAC address from the switch
- **D.** It blocks all traffic coming from other buildings

**Answer:** A. Broadcasts reach only members of the same VLAN, so people outside the group never receive them

**Explanation:** A VLAN is its own broadcast domain. A message sent to the group goes only to that group's members, so someone outside the group can't receive it, even on the same switch.

**Why not the others:**
- B: VLANs don't encrypt anything. The protection comes from who receives the frames.
- C: The switch still uses MAC addresses to forward frames, inside every VLAN.
- D: A VLAN can span buildings. Location isn't what it filters on.

*Source: Book (Forouzan 6e), Ch. 6, Q6-6*

##### Q6-7

*tf · Converted: true or false*

**Book wording:** How does a VLAN reduce network traffic?

**Question:** True or false, about how a VLAN reduces traffic.

**True or false:**
1. A broadcast sent in VLAN 1 also reaches the members of VLAN 2 on the same switch. **False.** Broadcasts stay inside their own VLAN.
2. A VLAN creates virtual work groups, and broadcasts go only to members of the group. **True.** That's how traffic drops: everyone else is spared the group's broadcasts.
3. A VLAN reduces traffic by making each frame smaller. **False.** Frames aren't shrunk. Fewer stations receive them.

**Explanation:** The solutions file's answer: a VLAN creates virtual work groups, and each member can broadcast to the others in the group, without disturbing everyone else.

*Source: Book (Forouzan 6e), Ch. 6, Q6-7*

##### Q6-8

*multi · key question (Slide 37 and Activity 6) · Converted: select all that apply*

**Book wording:** What is the basis for membership in a VLAN?

**Question:** What can a vendor use as the basis for **VLAN membership**? Pick all that apply.

- **A.** Port (interface) numbers  (correct)
- **B.** MAC addresses  (correct)
- **C.** IP addresses  (correct)
- **D.** A combination of these  (correct)
- **E.** Which floor of the building a station is on
- **F.** How long the station's cable is

**Answer:** A. Port (interface) numbers, B. MAC addresses, C. IP addresses, D. A combination of these

**Explanation:** Your slides show **interface numbers**, **MAC addresses** and a **combination**. The book adds **IP addresses** (and IP multicast addresses). Physical location and cable length are exactly what VLANs free you from.

**Note:** IP addresses are in the book's list but not on your slide. If the quiz sticks to the slide, expect interface numbers, MAC addresses and a combination.

*Source: Book (Forouzan 6e), Ch. 6, Q6-8; see Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 37, and activity 6 on slide 39*

#### 6.6 Mixed review (book questions)

##### Q6-11

*mcq · Converted: multiple choice*

**Book wording:** Which one has more overhead, a hub or a switch? Explain your answer.

**Question:** Which one has more overhead, a **hub** or a **switch**?

- **A.** A switch: it processes frames at two layers and searches a table, while a hub only regenerates the signal  (correct)
- **B.** A hub: it sends every frame out every port, which is more work
- **C.** The same: both regenerate the signal
- **D.** A hub: it has to detect collisions on every port

**Answer:** A. A switch: it processes frames at two layers and searches a table, while a hub only regenerates the signal

**Explanation:** A switch works at **two layers** and has to search its table for the forwarding port, on top of regenerating the signal. A hub works at **one layer** and only regenerates.

**Why not the others:**
- B: The trap: flooding creates more traffic on the network, but it's less processing for the device. Overhead is about the work each device does.
- C: Both regenerate, but the switch also reads the address and searches its table.
- D: Collision handling isn't what makes a device heavier: the stations run CSMA/CD, and the hub just repeats bits without reading or looking anything up. The switch still does more work per frame.

*Source: Book (Forouzan 6e), Ch. 6, Q6-11*
