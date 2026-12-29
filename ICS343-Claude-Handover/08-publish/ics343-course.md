# ICS 343 Fundamentals of Computer Networks

*Exported from the course app; read from the source (04-source, loaded the way tools/build.py loads it). 3 chapters, 297 slides, 69 quick checks, 90 book questions.*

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

*Reading: Forouzan, TCP/IP Protocol Suite 6e, Chapter 3 · 198 slides in the deck (44 quick checks), 54 book questions, sections: 0. Start, 1. Basics and framing, 2. Error detection and correction, 3. HDLC and PPP, 4. Random access, 5. Controlled access and channelization, 6. Mixed review*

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

*Label: ICS 343 · Chapter 3 · Chapter 3, slide 1 of 198 · title slide · id `ch3:the-data-link-layer`*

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

*Label: Module 1 · Chapter 3, slide 2 of 198 · teaching slide · id `ch3:basics-and-framing`*

The physical layer can push bits down a wire, but bits alone are a mess: the receiver can't tell where one message stops and the next starts, which machine a message is for, or whether anything got lost. The data-link layer turns that raw stream into **frames** and moves them **one link at a time**, from one node to the next.

This module sets up the vocabulary for the whole chapter: nodes and links, the two kinds of link, the two sublayers (DLC and MAC), and then the main skill, **framing**: how a receiver finds the edges of a frame, and how **byte stuffing** and **bit stuffing** stop the data from faking an edge. It ends with flow and error control, which leads into Module 2 (errors) and Module 3 (HDLC and PPP, which use exactly the flags you'll learn here).

Chapter 4 builds on this directly. An Ethernet frame is a data-link frame, Ethernet is a broadcast link, and CSMA/CD lives in the MAC sublayer you meet on slide 7.

**Remember:** The data-link layer packs bits into frames and delivers them node to node, one link at a time.

#### From Alice to Bob, link by link

*Label: Data-link communication · Chapter 3, slide 3 of 198 · teaching slide · id `ch3:from-alice-to-bob-link-by-link`*

Alice at Sky Research sends data to Bob at Scientific Books. On the way it passes through several routers. The question the slide asks: how many separate **links** does it cross, and how many separate data-link conversations happen?

Here is the path from the slide, flattened into a line. Hosts have a full five-layer stack. Routers only go up to the network layer, and each router has **two** data-link boxes, one for each link it touches. Drag the data from Alice to Bob and watch the link counter and the data-link boxes that light up on the way.

**Interactive model (described, since it runs only in the app):** Slide 3 path as a model: a slider moves the data from Alice over link 1 to 5 (R2, R4, R5, R7, Bob); the link counter climbs to 5 and each router lights two data-link boxes (in and out); a Switches toggle adds SW on links 1, 3 and 5 and the count stays 5. Answer: 5 links, 5 data-link connections, hosts one data-link layer, routers two.

**Worked example.**

Every link has its **own** logical data-link connection, so this trip is five separate data-link segments. A **host** uses one data-link layer, because it sits at the end of one link. A **router** uses **two**: one for the link the data came in on and one for the link it leaves on, and the two can be completely different technologies. A **switch** sits inside one local segment, so it doesn't create a new data-link connection.

**Remember:** Alice's data crosses five links to reach Bob, so there are five separate data-link connections. Each host uses one data-link layer, and each router uses two, one for the link the data comes in on and one for the link it leaves on.

#### Node-to-node versus end-to-end

*Label: Nodes and links · Chapter 3, slide 4 of 198 · teaching slide · id `ch3:node-to-node-versus-end-to-end`*

To talk about this cleanly, give the pieces names. **Hosts and routers are nodes.** The **networks between them are links**. A LAN between two routers, or a point-to-point line, counts as one link.

Now notice who talks to whom. The application, transport and network layers are **end-to-end**: Alice's transport layer talks to Bob's transport layer, and the routers in the middle are just carriers. The data-link layer is different. It is **node-to-node**: each data-link layer only ever talks to the data-link layer at the other end of its own link. The physical layer is node-to-node too, but it moves bits, while the data-link layer moves frames.

Below is the slide's chain of nodes and links. Pick a layer and look at the arcs: one long arc means end-to-end, one short arc per link means node-to-node.

**Interactive model (described, since it runs only in the app):** Slide 4 figure b (6 nodes, 5 links) with a layer picker: application, transport and network draw one end-to-end arc (1 conversation); data link (frames) and physical (bits) draw one arc per link (5 conversations).

**Remember:** The application, transport and network layers work end-to-end, from the source host to the destination host. The data-link and physical layers work node-to-node, one link at a time.

#### A new envelope on every link

*Label: Hop-by-hop encapsulation · Chapter 3, slide 5 of 198 · teaching slide · id `ch3:a-new-envelope-on-every-link`*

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

*Chapter 3, slide 6 of 198 · quick check · id `ch3:check-frames-per-trip-4e15`*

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

*Label: Two types of links · Chapter 3, slide 7 of 198 · teaching slide · id `ch3:your-own-line-or-a-shared-one`*

Not every link looks the same. Some links connect exactly two devices. Others are shared by many.

A **point-to-point link** is **dedicated** to two devices, so those two get the **whole capacity** of the medium. A **broadcast link** is **shared** between several pairs of devices, so **each pair gets only part of the capacity**, and the stations need a rule that decides which pair sends when.

**On the board:**

**Point-to-point.** Dedicated to two devices, which use its whole capacity. Examples: a home phone line, a leased line between two routers.

**Broadcast.** Shared by several pairs of devices, so each pair gets only part of the capacity. Examples: cellular, Wi-Fi, a hub-based LAN.

**Worked example.**

Two friends calling each other on traditional home phones have a wire that is theirs alone: point-to-point. The same two friends on cellular phones are sharing the air with everyone else nearby: broadcast. Same conversation, different kind of link.

**Remember:** A point-to-point link joins only two devices, and they use its whole capacity. A broadcast link is shared by several pairs, so each pair gets only part of the capacity, for example half when two pairs talk at once.

#### DLC and MAC

*Label: Two sublayers · Chapter 3, slide 8 of 198 · teaching slide · id `ch3:dlc-and-mac`*

Because there are two kinds of link, the data-link layer is split into two sublayers. The **data-link control (DLC)** sublayer does the jobs every link needs: framing, flow control and error control. You'll spend most of this module and Module 3 in DLC.

The **media access control (MAC)** sublayer does the one job that only a shared link needs: deciding **which station gets to use the medium** right now. On a point-to-point link there's nobody to compete with, so **a point-to-point link needs no MAC sublayer**. Modules 4 and 5 are all MAC, and CSMA/CD in Chapter 4 is a MAC protocol.

**On the board:**

*Figure (drawn diagram). Labels: Data-link control; Media access control; a. Broadcast link; DLC + MAC; (empty); b. Point-to-point link; DLC only.*

**Remember:** DLC does framing, flow control and error control, on every link. MAC decides which station may send on a shared (broadcast) link, so a point-to-point link does not need MAC.

#### Point-to-point or broadcast?

*Label: Activity A1 · Chapter 3, slide 9 of 198 · teaching slide · id `ch3:point-to-point-or-broadcast`*

This is the slide's poll, turned into a model. The question behind it is the useful one: **does this link need a MAC sublayer?** The answer comes down to whether more than two devices compete for the same medium.

Pick each of the four links from the slide. Then raise the number of pairs talking at once and watch two things: how the capacity bar gets split, and whether the MAC box in the data-link layer on the right switches on.

**Interactive model (described, since it runs only in the app):** A1 model: pick Wi-Fi, PPP line, leased line or Ethernet hub; a slider sets pairs talking at once (1 to 3, broadcast only) and the capacity bar splits 100, 50 or 33 percent per pair; the DLC/MAC stack shows MAC only for the broadcast links (Wi-Fi, hub). PPP and leased line are point-to-point: one pair, 100 percent, DLC only.

**Remember:** Only broadcast links (Wi-Fi, a hub LAN) need the MAC sublayer.

*Source: Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 8, class activity A1, a poll*

#### Quick check: sublayers

*Chapter 3, slide 10 of 198 · quick check · id `ch3:check-sublayers-847f`*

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

*Label: Framing · Chapter 3, slide 11 of 198 · teaching slide · id `ch3:why-frames`*

The physical layer gives you an endless stream of bits. The data-link layer **packs those bits into frames**, the same way a letter goes into an envelope. The envelope does two things: it **separates one message from the next**, and it carries the addresses. Each frame carries a **destination address** and a **source address**.

Why not put a whole message in one giant frame? Because errors happen per frame. If a single bit is damaged, **the whole frame has to be resent**, and flow and error control become inefficient. With small frames, one error only costs you one small frame. Try it below: one bit gets hit by noise, and you choose how the message was cut up.

**Interactive model (described, since it runs only in the app):** An 8000-byte message cut as 1 frame of 8000, 8 of 1000 or 80 of 100 bytes; a random bit is hit and the widget shows that only the frame containing it (8000, 1000 or 100 bytes) must be resent.

**Remember:** A frame separates one message from the next and carries the destination and source addresses. With smaller frames, one damaged bit means resending only one small frame.

#### When the size is the delimiter

*Label: Fixed or variable size · Chapter 3, slide 12 of 198 · teaching slide · id `ch3:when-the-size-is-the-delimiter`*

The receiver has to find where each frame ends. There are two ways to make that possible.

**Fixed-size framing**: every frame is exactly the same length, so no boundary marks are needed. **The size itself is the delimiter.** The receiver just counts. ATM is the example: every ATM cell is a 5-byte header plus 48 bytes of data, 53 bytes in total.

**Variable-size framing**: frames can be any length, so the sender must **mark the end of one frame and the start of the next**. There are two ways to do that, depending on what the data looks like. If it's 8-bit characters, use **character-oriented** framing with byte stuffing. If it's an arbitrary sequence of bits, use **bit-oriented** framing with bit stuffing. The rest of this module teaches these two methods.

Below, an ATM receiver cuts the byte stream every 53 bytes. Drag the byte count and watch the cells fill. Then switch to variable-size frames and see where the same counting receiver cuts.

**Interactive model (described, since it runs only in the app):** ATM receiver model: slider for bytes received (default 1,060 = 20 cells of 53 bytes, 960 data bytes; 0 to 1,166); each cell drawn as 5-byte header + 48 data, a partial cell dashed. Variable-size mode shows frames of 80, 34, 120, 53, ... bytes with the receiver still cutting every 53 bytes: none of the cuts land on a real boundary, so variable frames need flags.

**Remember:** With fixed-size frames, such as 53-byte ATM cells, the receiver finds the boundaries by counting. With variable-size frames, the sender marks each boundary with a flag: a flag byte (character-oriented) or the bit pattern 01111110 (bit-oriented).

#### A flag byte at each end

*Label: Character-oriented framing · Chapter 3, slide 13 of 198 · teaching slide · id `ch3:a-flag-byte-at-each-end`*

When the data is made of 8-bit characters, like ASCII text, the frame is built from whole bytes. A 1-byte special character, the **flag**, goes at the **start and the end**. Between them: a **header** (addresses and control), the data, and a **trailer** (error-detection bits). Header and trailer are multiples of 8 bits too, so everything stays in whole bytes.

The receiver's job sounds easy: read bytes until you see the flag again. Here's the catch. The data can be **anything**: text, but also a picture or a program sent as bytes. So **the flag pattern may also appear inside the data**. Below the slide's figure, tap a data byte to turn it into the flag byte (or back) and look at where the receiver thinks the frame ends.

**Interactive model (described, since it runs only in the app):** Slide 12 frame (Flag, Header, 5 data bytes, Trailer, Flag); tapping a data byte toggles it to the flag byte. Default data A B Flag C D: the receiver stops at the first flag, takes Header A B as the frame and C D, trailer and flag are garbage. With no flag in the data it gets all 5 bytes.

**Remember:** In character-oriented framing, a 1-byte flag marks the start and the end of the frame, and every part of the frame is whole bytes. The problem is that the flag byte can also appear inside the data.

#### Quick check: fixed-size framing

*Chapter 3, slide 14 of 198 · quick check · id `ch3:check-fixed-size-framing-4a84`*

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

*Label: Byte stuffing · Chapter 3, slide 15 of 198 · teaching slide · id `ch3:escape-the-flag-then-escape-the-escape`*

The fix is an escape character, called **ESC**. It works like the backslash in a string literal: `\"` means "this quote is part of the text, not the end of the string".

**Sender**: before every flag byte **and every ESC byte** found in the data, add one extra ESC. **Receiver**: when it sees an ESC, it **removes the ESC and treats the next byte as data**, whatever that byte is. A flag that is **not** after an ESC is a real boundary.

Why stuff the ESC bytes too? Because the receiver deletes every ESC it sees. If a real ESC in the data were sent bare, the receiver would delete it and wrongly treat the next byte as escaped.

The model below is the slide's figure. Change the rule the sender follows and watch the bottom row, the data that reaches the upper layer.

**Interactive model (described, since it runs only in the app):** Slide 13 figure as a model with the sender's rule: ESC before every flag and ESC (correct, +2 bytes for data A Flag B C ESC D, delivered exactly), flags only (the bare ESC is eaten: upper layer gets A Flag B C D), or nothing (frame ends after A). Presets: ESC then Flag (flags-only rule ends the frame early) and Ends in ESC (flags-only rule: closing flag eaten, frame never ends).

**Remember:** The sender adds an ESC before every flag and every ESC in the data. The receiver drops each ESC and keeps the byte after it as data.

#### One extra byte per special byte

*Label: Byte stuffing, four cases · Chapter 3, slide 16 of 198 · teaching slide · id `ch3:one-extra-byte-per-special-byte`*

The slide's table boils byte stuffing down to four cases, using A and B as ordinary data. The rule behind all four: **one extra byte for every flag or ESC in the data**. Nothing else gets stuffed, and ordinary bytes are never touched.

Below is the slide's table, with the added ESCs highlighted. Flip it to the **receiver's view** to see how the receiver pairs each ESC with the byte after it, which is why row 4 comes back right. Then build your own row at the bottom and watch the extra-byte count.

**Interactive model (described, since it runs only in the app):** Slide 14 table (A FLAG B +1, A ESC B +1, A ESC FLAG B +2, A ESC ESC B +2) with a Sender/Receiver view toggle; receiver view boxes each ESC with the byte it protects (drop the ESC, keep the next byte). A Your row builder (+A, +FLAG, +ESC) shows extra bytes = number of FLAGs and ESCs.

**Remember:** Byte stuffing adds one ESC for every flag and every ESC in the data. So the number of extra bytes is the number of flags plus the number of ESCs.

#### Byte-stuff a payload

*Label: Activity A2 · Chapter 3, slide 17 of 198 · teaching slide · id `ch3:byte-stuff-a-payload`*

This is A2 from the slides, and it's also problem P3-1 in the book, written in the book's shorthand: **E** is the escape byte, **F** is the flag byte, **D** is any other data byte.

The rule: copy every D as it is, and in front of every E and every F write an extra E first. Here is the worked solution on the slide's payload. Try it on paper first, then check each added E.

**Interactive model (described, since it runs only in the app):** Worked solution of class activity A2 (slide 15, book P3-1), static, no controls: payload D E D D F D D E E D F D (12 bytes, the 5 special bytes shaded) and the stuffed line D E E D D E F D D E E E E D E F D (17 bytes) with each added E in green. Rule: an extra E in front of every E and every F; 12 + 5 = 17. The editable version is for Practice.

**Remember:** Count the special bytes first: each E or F in the data adds exactly one E.

*Source: Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 15, class activity A2 (also book P3-1)*

#### Quick check: byte stuffing

*Chapter 3, slide 18 of 198 · quick check · id `ch3:check-byte-stuffing-a9ee`*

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

*Label: Practice · byte stuffing · Chapter 3, slide 19 of 198 · teaching slide · id `ch3:stuff-it-then-unstuff-it`*

Fresh problems every time, in the same E / F / D notation the book and the slides use. In **Stuff** mode you are the sender. In **Unstuff** mode you are the receiver: every E you see is removed, and the byte right after it is kept as data, even if it is another E.

**Interactive model (described, since it runs only in the app):** Practice slide: byte stuffing drill with random E/F/D payloads, in sender (stuff) or receiver (unstuff) mode. Use the dlcalc ops bytestuff/byteunstuff for any answer.

**Remember:** The receiver drops each E and keeps the byte right after it as data, even if that byte is another E or an F.

*Source: Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 15, in the format of class activity A2*

#### A flag made of bits: 01111110

*Label: Bit-oriented framing · Chapter 3, slide 20 of 198 · teaching slide · id `ch3:a-flag-made-of-bits-01111110`*

Character-oriented framing assumes the data is a stream of 8-bit characters. But the data section is often just a **sequence of bits** standing for text, graphics, audio or video, with no reason to be a whole number of bytes. So bit-oriented framing works at the bit level.

The flag is the special 8-bit pattern **01111110**: a 0, six 1s, a 0. It goes at both ends of the frame, around the header, data and trailer.

And it has the same problem as before: those eight bits can easily turn up inside the data. You can't add an ESC byte here, because the data isn't made of bytes. The fix has to work on single bits.

Looking ahead: Chapter 4's Ethernet frame doesn't use flags at all. It starts with a preamble and a start frame delimiter (SFD) instead.

**On the board:**

*Figure (drawn diagram). Labels: 01111110; Header; 0110 0111 1...; Trailer; Flag; Data: any number of bits; the flag can appear inside the data too.*

**Remember:** In bit-oriented framing, the flag 01111110 marks both ends of the frame. Just like the flag byte, these eight bits can also appear inside the data.

#### Never let six 1s appear in a row

*Label: Bit stuffing · Chapter 3, slide 21 of 198 · teaching slide · id `ch3:never-let-six-1s-appear-in-a-row`*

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

*Label: Centerpiece · Chapter 3, slide 22 of 198 · teaching slide · id `ch3:the-framing-machine`*

Here is the whole pipeline in one place: the sender frames a payload, the wire carries it, and the receiver reads bit by bit, counting 1s, until it finds the closing flag. The payload was chosen to contain the flag pattern **01111110**.

With stuffing, the sender breaks up the run of 1s, so the only flags on the wire are the real ones. Without stuffing, the receiver meets the flag pattern inside the data and stops there. That moment is **the whole reason stuffing exists**.

**Interactive model (described, since it runs only in the app):** Static figure, two small multiples, no controls. Payload 0011011111101 (it contains the flag pattern 01111110, marked). With stuffing: the wire is 01111110 + 00110111110101 + 01111110, the stuffed 0 after five 1s is marked, and the receiver delivers the payload exactly. Without stuffing: the wire is 01111110 + 0011011111101 + 01111110; the receiver finds 01111110 inside the data, takes it as the closing flag, and delivers only 0011: the frame ended early. Byte stuffing (FLAG and ESC) is on slides 12 to 14.

**Remember:** Without stuffing, data that looks like a flag ends the frame early. With stuffing, the receiver gets back exactly what was sent.

#### Bit-stuff a payload

*Label: Activity A3 · Chapter 3, slide 23 of 198 · teaching slide · id `ch3:bit-stuff-a-payload`*

This is A3 from the slides and problem P3-2 in the book. Count the 1s in a row as you go: at five, the sender adds a 0 and starts counting again from zero.

The slide's answer says "one in each run of five 1s"; the first run is seven 1s. It still gets one stuffed 0, after its fifth 1.

Here is the worked solution on the slide's payload, with its run of eleven 1s. Try it on paper first, then check where each 0 went in.

**Interactive model (described, since it runs only in the app):** Worked solution of class activity A3 (slides 19 and 20, book P3-2), static, no controls: payload 0001111111001111101000111111111110000111 (40 bits, runs of 1s shaded) and the stuffed line (44 bits, the 4 stuffed 0s in green), each wrapped on two rows. Runs of 7, 5 and 11 ones get 1, 1 and 2 stuffed 0s (floor(n/5)); 40 + 4 = 44. The slider version is for Practice.

**Remember:** A run of n 1s gets one stuffed 0 for every complete group of five, so a run of eleven 1s gets two.

*Source: Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 19, class activity A3 (also book P3-2)*

#### The receiver undoes it

*Label: Unstuffing · Chapter 3, slide 24 of 198 · teaching slide · id `ch3:the-receiver-undoes-it`*

The receiver reads the bits between the flags and keeps the same count of 1s. When it has just seen **five 1s in a row**, it looks at the next bit. If it is a **0**, that 0 was stuffed: **remove it** and restart the count. If it is a **1**, that's six 1s, which only a flag can have, so this is the end of the frame.

That is also why the sender must stuff even when the next bit is already 0. The receiver doesn't know what the sender's next bit was. It removes the 0 after every five 1s, no exceptions, so the sender has to put one there every time.

Below, a stuffed payload has arrived between two flags. Drag the slider to move the receiver along it and watch its count of 1s, the bits it removes, and what it delivers. Then let noise flip one bit on the wire and run it again.

**Interactive model (described, since it runs only in the app):** Receiver scrubber on 01111101111101001111100: slider moves the read position, count of 1s shown under each bit, stuffed 0s crossed out; result 01111111111100111110 (20 bits, 3 removed). Noise toggle flips bit 7 (the first stuffed 0) to 1: after five 1s comes a 1 then another 1, so the receiver aborts the frame.

**Remember:** After five 1s in a row, the receiver looks at the next bit. A 0 was stuffed, so the receiver removes it. A 1 makes six 1s, which only a flag has, so the frame ends there.

#### Quick check: long runs

*Chapter 3, slide 25 of 198 · quick check · id `ch3:check-long-runs-7db2`*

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

*Chapter 3, slide 26 of 198 · quick check · id `ch3:check-the-stuffing-rule-66a9`*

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

*Label: Practice · bit stuffing · Chapter 3, slide 27 of 198 · teaching slide · id `ch3:stuff-it-then-unstuff-it-2`*

New payloads every time, built to include the traps: a run of exactly five 1s, a long run that needs two stuffed bits, and a flag pattern hiding in the data. **Stuff** mode makes you the sender. **Unstuff** mode makes you the receiver. Spaces in your answer are ignored.

**Interactive model (described, since it runs only in the app):** Practice slide: bit stuffing drill with random payloads, sender or receiver mode. Use the dlcalc ops bitstuff/bitunstuff for any answer.

**Remember:** The sender counts 1s in a row, inserts a 0 when the count reaches five, and starts counting again from zero.

*Source: Written for this deck (new problems each time) from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 19, in the format of class activity A3*

#### Don't drown the receiver, don't lose frames

*Label: Flow and error control · Chapter 3, slide 28 of 198 · teaching slide · id `ch3:dont-drown-the-receiver-dont-lose-frames`*

Once frames exist, DLC has two more jobs: flow control and error control.

**Flow control**: the sending node is a **producer** that pushes frames, and the receiving node is a **consumer** that has to process them and only has a limited **buffer**. If the producer is faster, the consumer overflows and frames get dropped. Flow control is the feedback from receiver to sender that says slow down. Its job: **do not overwhelm the receiver's speed or buffer**.

**Error control**: frames can be **lost** or **damaged** on the way. Error control detects a lost or damaged frame and gets that frame **sent again**. At the data-link layer, both are done with **Automatic Repeat Request (ARQ)**: the receiver's answers tell the sender what to repeat.

Your slide's figure labels both nodes "Producer". In the book the receiving node is the consumer.

**On the board:**

*Figure (drawn diagram). Labels: Sending node; Producer; Receiving node; Consumer; Frames are pushed; Flow control: "slow down".*

**Remember:** Flow control stops the sender from sending frames faster than the receiver can process and store them. Error control gets lost or damaged frames sent again. At the data-link layer, both are done with ARQ (Automatic Repeat Request).

#### Send one, then wait

*Label: Stop-and-wait · Chapter 3, slide 29 of 198 · teaching slide · id `ch3:send-one-then-wait`*

Stop-and-wait is the simplest way to do flow control and error control at once. The sender sends **one frame**, then **stops** until the acknowledgment (ACK) for it arrives. Only then does it send the next. The receiver can never be overwhelmed, because it never has more than one frame to handle. That's flow control.

Error control comes from two tools. Every frame carries a **CRC** (an error-detecting code, Module 2), so the receiver can tell a damaged frame and throw it away. And the sender starts a **timer** for each frame: **if no ACK comes back before the timer runs out, it resends**. Whether the frame was lost or damaged, the fix is the same: the sender sends it again. Pick a scenario and step through it.

**Interactive model (described, since it runs only in the app):** Stop-and-wait stepper with three scenarios: normal (frame, ACK, next frame), frame lost (timer expires, resend), frame damaged (CRC fails, discard, no ACK, timer expires, resend).

**Remember:** In stop-and-wait, the sender sends one frame and waits for its ACK before sending the next. The CRC reveals a damaged frame, the timer reveals a lost one, and in both cases the sender resends the frame.

#### Quick check: flow vs error control

*Chapter 3, slide 30 of 198 · quick check · id `ch3:check-flow-vs-error-control-25bc`*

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

*Chapter 3, slide 31 of 198 · quick check · id `ch3:check-stop-and-wait-000a`*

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

*Label: Wrap-up · Chapter 3, slide 32 of 198 · teaching slide · id `ch3:what-you-can-do-now`*

You can tell a **point-to-point** link from a **broadcast** link, and say why only the broadcast one needs the **MAC** sublayer on top of **DLC**. You can explain why the data-link layer is node-to-node and why every router builds a new frame.

Most importantly, you can frame data both ways. In **character-oriented** framing, flag bytes mark the two ends, and the sender puts an ESC in front of every flag and every ESC inside the data. In **bit-oriented** framing, 01111110 marks the two ends, and the sender puts a 0 after every five 1s inside the data. And you know the two jobs that come next: flow and error control, done with ARQ, the simplest form being stop-and-wait.

Module 2 picks up the question stop-and-wait leaves open: **how does the receiver know a frame is damaged**, and can it fix it?

**Remember:** Byte stuffing adds one ESC byte for every flag or ESC in the data. Bit stuffing adds one 0 bit after every five 1s in a row.

#### Practice from the book

*Label: Practice · Basics and framing · Chapter 3, slide 33 of 198 · practice launcher · id `ch3:practice-s1`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q3-2, P3-1, P3-2.

### 3.2 Error detection and correction

#### Error detection and correction

*Label: Module 2 · Chapter 3, slide 34 of 198 · teaching slide · id `ch3:error-detection-and-correction`*

Module 1 packed bits into **frames**, the blocks of bits that the data-link layer sends across one link. On the wire a frame is only a row of 0s and 1s, and noise can flip any of them. The letter H travels as 01001000. If its last bit flips on the way, 01001001 arrives, which is the letter I, and nothing on the wire notices. A receiver that passes the frame up as if nothing happened delivers a wrong file or a wrong bank transfer, and nobody knows.

Every method in this module answers that problem with one trick: the sender adds a few **extra bits**, computed from the data, and the receiver checks that the data and the extra bits still agree. After the check there are two strategies. The receiver can **detect** the damage and throw the frame away, so that the frame has to be sent again, or it can **correct** the damage on the spot.

**The road through the module**

First, how noise damages bits: one bit, or a run of bits called a burst. Then **block codes**, where only some bit patterns are allowed, and the **Hamming distance**, which measures how far apart the allowed patterns are and so how many errors a code can catch. The cheapest code, one **parity** bit, misses two errors, so **2D parity** adds checks down the columns. Real links suffer bursts, so LANs use **CRC**, a code built on division, and the Internet uses the lighter **checksum**. Last, when resending is too slow, the **Hamming code** corrects an error instead of only detecting it.

The skill you will use most is **CRC long division**. It returns in Module 3, where HDLC and PPP frames carry a CRC, and in Chapter 4, where every Ethernet frame ends with a 32-bit CRC.

**Remember:** The sender adds redundant bits computed from the data, and the receiver checks them. Then the receiver either detects the error and discards the data, or corrects it.

#### One bit, or a burst

*Label: Types of errors · Chapter 3, slide 35 of 198 · teaching slide · id `ch3:one-bit-or-a-burst`*

Noise damages bits in two ways. Call the block of bits that is checked as one piece the **data unit**. In a **single-bit error**, exactly one bit of the data unit changes: a 0 becomes 1 or a 1 becomes 0. In a **burst error**, two or more bits change.

A burst has a **length**, and the rule is easy to get wrong: the length is measured **from the first corrupted bit to the last corrupted bit**, and the bits in between count even when they survived. The reason is that a burst is a stretch of time in which the line was noisy. Every bit sent in that stretch was at risk, whether or not it happened to flip.

**Interactive model (described, since it runs only in the app):** Static figure, no controls: three 16-bit rows. Sent 0100010001000011; a single-bit error (bit 7 changed); a burst that flips bits 4, 5 and 8, bracketed as burst length 5 from the first to the last corrupted bit, with the note that bits 6 and 7 did not change but still count.

**Worked example.**

Number the 16 bits from the left, starting at 1. The sent unit is 0100010001000011 and the received one is 0101110101000011. Bits 4, 5 and 8 changed from 0 to 1, while bits 6 and 7 arrived as they were sent. The burst runs from bit 4 to bit 8, so its length is 8 − 4 + 1 = **5**, although only 3 bits flipped. Subtracting 4 from 8 counts the steps from the first bit to the last, and the + 1 counts the first bit itself.

**Remember:** A single-bit error changes one bit. A burst error changes two or more bits, and its length runs from the first corrupted bit to the last, counting the good bits in between.

#### Why bursts are the common case

*Label: Burst errors · Chapter 3, slide 36 of 198 · teaching slide · id `ch3:why-bursts-are-the-common-case`*

Bursts are the common case because **noise usually lasts longer than one bit**. Think of a car horn while someone reads a phone number aloud. The horn lasts about a second. Read slowly, and it drowns one digit; read fast, and it drowns five. Noise on a wire behaves like the horn: it lasts a fixed time, longer than one bit takes to send, so it hits a whole run of bits.

That gives a formula for the damage: **bits affected = data rate × noise duration**, with the rate in bits per second and the duration in seconds. The prefixes matter: 1 kbps is 1,000 bits per second, 1 Mbps is 1,000,000 bits per second, and 1 ms is 0.001 s. The faster the link, the more bits fit into the same moment of noise, so on fast links bursts are the normal case and single-bit errors are rare. CRC, later in this module, is built to catch exactly these bursts.

**Interactive model (described, since it runs only in the app):** Model: a fixed noise burst (1/100 s or 2 ms) over a bit stream; a rate slider (100 bps to 100 Mbps) makes bits thinner so more fall under the noise. bits hit = rate x duration: 1 kbps x 1/100 s = 10 bits, 1 Mbps x 1/100 s = 10,000; with 2 ms: 1500 bps -> 3, 12 kbps -> 24, 100 kbps -> 200, 100 Mbps -> 200,000.

**Worked example.**

Noise lasts 1/100 s, which is 0.01 s. At 1 kbps it corrupts 1,000 × 0.01 = **10 bits**. At 1 Mbps it corrupts 1,000,000 × 0.01 = **10,000 bits**. The noise is the same; the faster link loses a thousand times as many bits.

**Remember:** Bits hit by noise = data rate × noise duration (in seconds). The same noise hits more bits on a faster link, so the burst gets bigger.

#### How far does a 2-ms burst reach?

*Label: Class activity B1 · Chapter 3, slide 37 of 198 · teaching slide · id `ch3:how-far-does-a-2-ms-burst-reach`*

**Class activity B1.**

What is the maximum number of bits a 2-ms burst of noise can corrupt at 1500 bps, 12 kbps, 100 kbps and 100 Mbps?

The car-horn formula answers all four: bits = data rate × noise duration. Before multiplying, put the duration in seconds: 2 ms is 2 × 0.001 s = **0.002 s**. Forgetting that step gives answers a thousand times too large.

**On the board:**

| Rate | Bits per second | Working | Bits corrupted |
|---|---|---|---|
| 1500 bps | 1,500 | 1,500 × 0.002 | **3** |
| 12 kbps | 12,000 | 12,000 × 0.002 | **24** |
| 100 kbps | 100,000 | 100,000 × 0.002 | **200** |
| 100 Mbps | 100,000,000 | 100,000,000 × 0.002 | **200,000** |

The answer is a **maximum** because the formula counts every bit sent while the noise lasts. Some of those bits may survive, the way bits 6 and 7 survived inside the burst of length 5 in the 16-bit example.

**Remember:** Same noise, far more damage at high speed: a 2-ms burst reaches 3 bits at 1500 bps but 200,000 bits at 100 Mbps.

#### Quick check: burst length

*Chapter 3, slide 38 of 198 · quick check · id `ch3:check-burst-length-1504`*

**Question:** Sent 0000000000, received 0001011000. What is the length of the burst error?

- **A.** 3
- **B.** 4  (correct)
- **C.** 5
- **D.** 10

**Answer:** B. 4

**Why:** Number the bits from the left, starting at 1: bits 4, 6 and 7 changed. Burst length runs from the first to the last corrupted bit: 7 − 4 + 1 = **4**.

**Why not the others:**
- A: 3 is how many bits changed. Length counts the whole span, including bit 5, which survived.
- C: Count again: positions 4 to 7 is four bits, not five.
- D: That is the size of the data unit, not the burst.

**Hint:** Find the first and the last corrupted bit.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 3*

#### Send a little extra so the receiver can check

*Label: Redundancy · Chapter 3, slide 39 of 198 · teaching slide · id `ch3:send-a-little-extra-so-the-receiver-can`*

Noise can flip one bit or thousands, so the receiver needs a way to tell. When you spell your name on the phone you say "B as in Bravo". The extra word carries no new information, but it lets the listener catch a mistake. Error control works the same way: the sender adds **redundant bits** to the data, computed from the data, so that data and redundant bits are **related in a way the receiver knows**.

The receiver recomputes that relation from what arrived. If data and redundant bits still fit, it keeps the data and strips the redundant bits off. If they do not fit, something was corrupted on the way. So redundancy is **added by the sender and removed by the receiver**, and it serves both strategies, detecting errors and correcting them.

**On the board:**

*Figure (drawn diagram). Labels: Receiver node; Sender node; Data 10100000000101010; 10100000000101010 1011101; data and redundancy; medium; OK?; yes; no:; reject.*

**Worked example.**

A relation you can check by hand: take the data 1011 and add one bit chosen so that the total number of 1s is even. 1011 holds three 1s, so the extra bit is 1 and 10111 is sent. If 10011 arrives, the receiver counts three 1s, an odd number, and knows that data and extra bit no longer fit. The figure's 7 redundant bits 1011101 come from a stronger relation, CRC division, which this module builds later; for now it is enough that the receiver can recompute them from the 17 data bits.

**Remember:** The sender computes the redundant bits from the data. The receiver recomputes them from what arrived, and if they do not match, the data was corrupted.

#### "Is it wrong?" versus "where is it wrong?"

*Label: Detection versus correction · Chapter 3, slide 40 of 198 · teaching slide · id `ch3:is-it-wrong-versus-where-is-it-wrong`*

Once the receiver can recompute the relation, it can ask one of two questions. **Error detection** asks only: did **any** error happen? The answer is yes or no. For detection, one flipped bit and a burst of twenty look the same: either way the frame is thrown away and must be sent again.

**Error correction** asks much more. To repair the data the receiver must know **how many** bits are wrong and, more importantly, **where they are**, because fixing a bit means flipping that exact bit back. Every possible answer to "where" is a separate case that the redundant bits must tell apart.

**Interactive model (described, since it runs only in the app):** Model: an 8-bit dataword, the student picks 1 to 4 corrupted bits; detection stays one yes/no question, correction must tell apart the placements drawn as strips: 8, 28, 56, 70 (up to e errors including no error: 9, 37, 93, 163).

**Worked example.**

Take an 8-bit data unit. If exactly one bit is wrong, it can be any of the 8 bits: **8 cases**. If exactly two bits are wrong, the first can be any of 8 bits and the second any of the other 7, which gives 8 × 7 = 56 choices; but each pair was counted twice (bit 2 then bit 5 is the same pair as bit 5 then bit 2), so there are 56 / 2 = **28 cases**. Detection only has to tell two answers apart: error or no error. Correcting up to two errors has to tell 1 + 8 + 28 = 37 situations apart (no error, one error, two errors). r redundant bits can spell 2^r different answers, because each extra bit doubles the count (1 bit gives 2, 2 bits give 4, 3 bits give 8). 2^5 = 32 is fewer than 37 and 2^6 = 64 is enough, so correcting two errors in 8 bits needs at least 6 redundant bits, where detection needs only 1.

**Remember:** Detection only answers "did any error happen?" with yes or no. Correction must also find how many bits are wrong and where they are, so it needs far more redundant bits.

#### Datawords become codewords

*Label: Block coding · Chapter 3, slide 41 of 198 · teaching slide · id `ch3:datawords-become-codewords`*

Most schemes in this module build the relation as a **block code**. Start with the smallest one, which the next slides use throughout and call C(3, 2), a name explained below. Its datawords are 2 bits long, and the sender adds 1 extra bit to each, so every codeword is 3 bits long: 00 is sent as 000, 01 as 011, 10 as 101 and 11 as 110.

Three bits can form 2 × 2 × 2 = 8 patterns, but the sender only ever produces 4 of them. Those 4 are the **valid codewords**. The other 4 are **invalid**: the sender never transmits them, so receiving one proves that something changed on the way.

**On the board:**

| 3-bit pattern | Valid? | Dataword it carries |
|---|---|---|
| 000 | valid | 00 |
| 001 | invalid |   |
| 010 | invalid |   |
| 011 | valid | 01 |
| 100 | invalid |   |
| 101 | valid | 10 |
| 110 | valid | 11 |
| 111 | invalid |   |

**The general names**

In general the message is split into blocks of **k** bits, the **datawords**. The sender adds **r** redundant bits to each, giving an **n**-bit **codeword**, so n = k + r. A code is named C(n, k): the 3-bit code in the table is C(3, 2), with n = 3, k = 2 and r = 1.

Valid: 2^k codewords, one per dataword

Invalid: 2^n − 2^k patterns

**Worked example.**

For C(3, 2): 2^2 = 4 valid codewords, and 2^3 − 2^2 = 8 − 4 = 4 invalid patterns, exactly the four "invalid" rows of the table.

**Remember:** Only 2^k of the 2^n possible n-bit patterns are valid codewords. If the receiver gets one of the other 2^n − 2^k patterns, an error happened.

#### The receiver can only spot invalid codewords

*Label: Detection in block coding · Chapter 3, slide 42 of 198 · teaching slide · id `ch3:the-receiver-can-only-spot-invalid-codewords`*

Now send C(3, 2) across a link. The sender encodes the dataword 01 as the codeword **011**, and three different things can arrive.

| Received | Bits changed | Valid? | The receiver |
|---|---|---|---|
| 011 | none | valid | extracts 01, correct |
| 111 | 1, the first bit | invalid | discards it |
| 000 | 2, the second and third bits | valid (the codeword of 00) | extracts 00, **wrong** |

The third case is the danger. Two errors turned one valid codeword into **another valid codeword**, and the receiver, which only knows the list of valid codewords, accepts 000 and delivers 00, a dataword that was never sent. **A code detects only the errors it was designed for**: C(3, 2) is built to catch one error, not two.

**What every block-code receiver does**

The sender's encoder, called the **generator** in the figure, turns each k-bit dataword into an n-bit codeword. The codeword crosses an unreliable link. The receiver's **checker** looks it up: if it is valid, the dataword is **extracted**; if not, the codeword is **discarded**. So detection works only when two things hold: (1) the receiver **knows the list of valid codewords**, and (2) the error turned the codeword into an **invalid** one. (CRC, later, reuses the word generator for its divisor.)

**On the board:**

*Figure (drawn diagram). Labels: Sender; Dataword (k); Generator; Codeword (n); unreliable link; Receiver; Checker; invalid: discard.*

**Remember:** An error is caught only if it turns a valid codeword into an invalid one. Two errors turned 011 into 000, another valid codeword, so the receiver accepted a wrong dataword.

#### Count the bits that differ

*Label: Hamming distance · Chapter 3, slide 43 of 198 · teaching slide · id `ch3:count-the-bits-that-differ`*

The C(3, 2) case turned on a count: 011 and 000 are two flips apart, and two flips were enough to fool the receiver. To reason about any code we need a name for that count. The **Hamming distance** d(x, y) between two words **of equal size** is the number of positions where their bits differ. It is also the number of bit flips that turn one word into the other.

**XOR finds the differences**

The quick way to find it uses **XOR** (exclusive or), written ⊕. XOR compares two bits: 0 ⊕ 0 = 0, 1 ⊕ 1 = 0, 0 ⊕ 1 = 1 and 1 ⊕ 0 = 1. So XOR gives **1 exactly where the two bits differ**. Applied position by position to two words, it marks every difference with a 1, which gives the rule: **XOR the words, then count the 1s**. Two facts follow from the four rules: a word XORed with itself gives all 0s, and XOR with all 1s flips every bit of the other word (10011 ⊕ 11111 = 01100).

**Interactive model (described, since it runs only in the app):** Static figure, no controls: the professor's two examples as rows x, y and x XOR y with the 1s highlighted: d(000, 011) = 2 (XOR 011) and d(10101, 11110) = 3 (XOR 01011). Rule: XOR the words and count the 1s.

**Worked example.**

d(000, 011): 000 ⊕ 011 = 011, which holds two 1s, so d = **2**. d(10101, 11110): position by position, 1 ⊕ 1 = 0, 0 ⊕ 1 = 1, 1 ⊕ 1 = 0, 0 ⊕ 1 = 1 and 1 ⊕ 0 = 1, so 10101 ⊕ 11110 = 01011, which holds three 1s, so d = **3**.

**Remember:** The Hamming distance d(x, y) is the number of 1s in x ⊕ y, which is the number of positions where x and y differ.

#### d_min decides what a code can detect

*Label: Minimum distance · Chapter 3, slide 44 of 198 · teaching slide · id `ch3:d-min-decides-what-a-code-can-detect`*

A code has many pairs of valid codewords, and an error slips through when it carries one codeword exactly onto another. The pair that is easiest to confuse is the closest pair, so the **minimum Hamming distance** d_min of a code is the smallest distance between **any two valid codewords**. It is the weakest spot of the code.

**C(3, 2), every pair**

Four codewords make six pairs: d(000, 011) = 2, d(000, 101) = 2, d(000, 110) = 2, d(011, 101) = 2 (011 ⊕ 101 = 110), d(011, 110) = 2 (011 ⊕ 110 = 101) and d(101, 110) = 2 (101 ⊕ 110 = 011). The smallest is 2, so d_min = 2.

**Why s errors need d_min = s + 1**

Picture a valid codeword x with a circle of radius s around it: every word that s or fewer flips can reach from x. If the nearest other codeword y lies outside that circle, then s errors can never land on a valid word. They always produce an invalid word, and the receiver detects them. y lies outside the circle when d(x, y) is at least s + 1. So to guarantee detecting up to s errors, a code needs **d_min = s + 1** (or more). Turned round, a code detects up to s = d_min − 1 errors.

**Interactive model (described, since it runs only in the app):** Model on the detection circle: x and y are the closest codewords, dmin apart (chips 1 to 6, default 4); a slider sets s errors and the circle of radius s around x grows; for s < dmin y stays outside (detected), at s = dmin y is reachable (undetected). So detect up to s = dmin - 1 (dmin 2 -> 1, dmin 4 -> 3).

**Worked example.**

C(3, 2) has d_min = 2, so it detects up to s = 2 − 1 = 1 error, and the 011-to-000 case showed 2 errors slipping through. A code with d_min = 4 detects up to 4 − 1 = 3 errors.

**Remember:** To detect up to s errors, a code needs d_min = s + 1.

#### XOR two codewords, get a codeword

*Label: Linear block codes · Chapter 3, slide 45 of 198 · teaching slide · id `ch3:xor-two-codewords-get-a-codeword`*

Six pairs were easy to check for 4 codewords, but a code with 256 codewords has 256 × 255 / 2 = 32,640 pairs. A large family of codes has a shortcut. A **linear block code** is one where the XOR of **any two valid codewords** is again a valid codeword. Almost every block code in use today is linear, because the property makes codes easy to build and to analyse.

Call the number of 1s in a word its **weight**. For a linear code, **d_min is the weight of the non-zero codeword with the fewest 1s**.

**Why the lightest codeword gives d_min.**

(1) The distance d(x, y) is the weight of x ⊕ y, because the XOR has a 1 exactly where x and y differ. (2) In a linear code x ⊕ y is itself a codeword, and it is not all 0s when x and y differ, so every distance between two codewords is the weight of some non-zero codeword. (3) The other way round, the all-0s word is a codeword, because x ⊕ x = 0…0, and the distance from it to any codeword c is the weight of c. So the distances between codewords are exactly the weights of the non-zero codewords, and the smallest distance is the smallest weight.

**Interactive model (described, since it runs only in the app):** Static figure, no controls: the XOR table of the professor's C(3, 2) code 000, 011, 101, 110; every cell is again one of the codewords (marked example 011 XOR 101 = 110), and a row with the number of 1s in each codeword (0, 2, 2, 2). Point: the code is linear, so dmin = the smallest weight of a non-zero codeword = 2.

**Worked example.**

C(3, 2) is linear: 011 ⊕ 101 = 110, 011 ⊕ 110 = 101 and 101 ⊕ 110 = 011 are all codewords. Its non-zero codewords 011, 101 and 110 each have weight 2, so d_min = 2, the same answer as the six pairs, found from three words.

**Remember:** In a linear code, the XOR of any two codewords is another codeword. For such a code, d_min is the number of 1s in the non-zero codeword with the fewest 1s.

#### Codewords and distances

*Label: Class activity B2 · Chapter 3, slide 46 of 198 · teaching slide · id `ch3:codewords-and-distances`*

**Class activity B2.**

a. A 20-bit dataword becomes a 25-bit codeword: k = ?, n = ?, r = ?

b. An 8-bit dataword gets 2 redundant bits: how many valid and how many invalid codewords?

c. Find d(10000, 00000), d(10101, 10000), d(00000, 11111) and d(00000, 00000).

d. To detect 2-bit errors, d_min must be what?

Each part uses one idea of the block-code slides: the names k, r and n; the counts 2^k and 2^n − 2^k; XOR and count the 1s; and the detection rule d_min = s + 1.

**On the board:**

| Part | Working | Answer |
|---|---|---|
| a | The dataword is k bits and the codeword n bits, and r = n − k = 25 − 20 | k = 20, n = 25, r = **5** |
| b | k = 8 and r = 2, so n = 10. Valid: 2^8 = 256. Invalid: 2^10 − 2^8 = 1024 − 256 | **256** valid, **768** invalid |
| c | 10000 ⊕ 00000 = 10000 10101 ⊕ 10000 = 00101 00000 ⊕ 11111 = 11111 00000 ⊕ 00000 = 00000 | **1**, **2**, **5** and **0** |
| d | s = 2, so d_min = s + 1 = 2 + 1 | d_min = **3** |

d(00000, 00000) = 0 because a word differs from itself nowhere. A distance of 0 never appears between two different codewords.

#### Quick check: d_min

*Chapter 3, slide 47 of 198 · quick check · id `ch3:check-d-min-e5a4`*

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

*Label: Parity-check code · Chapter 3, slide 48 of 198 · teaching slide · id `ch3:one-extra-bit-makes-the-count-of-1s-even`*

Look again at C(3, 2): its codewords 000, 011, 101 and 110 all hold an even number of 1s. Its extra bit was chosen to make the count of 1s even, and that is the cheapest detecting code there is. With 4 data bits instead of 2 the code is **C(5, 4)**: n = k + 1, and the one added bit, the **parity bit**, is chosen so that every codeword holds an **even number of 1s** (even parity).

The dataword 1011 holds three 1s, an odd count, so its parity bit must be 1: the codeword is 1011**1**, with four 1s. The dataword 1100 already holds two 1s, so its parity bit is 0: 11000.

**On the board:**

| Dataword | 1s | Codeword |   | Dataword | 1s | Codeword |
|---|---|---|---|---|---|---|
| 0000 | 0 | 0000**0** |   | 1000 | 1 | 1000**1** |
| 0001 | 1 | 0001**1** |   | 1001 | 2 | 1001**0** |
| 0010 | 1 | 0010**1** |   | 1010 | 2 | 1010**0** |
| 0011 | 2 | 0011**0** |   | 1011 | 3 | 1011**1** |
| 0100 | 1 | 0100**1** |   | 1100 | 2 | 1100**0** |
| 0101 | 2 | 0101**0** |   | 1101 | 3 | 1101**1** |
| 0110 | 2 | 0110**0** |   | 1110 | 3 | 1110**1** |
| 0111 | 3 | 0111**1** |   | 1111 | 4 | 1111**0** |

All sixteen codewords of C(5, 4). The parity bit, in bold, is the last bit; an odd count in the "1s" column gets a 1, an even count a 0.

**Why d_min is 2.**

The code is linear: XOR two words with an even number of 1s and the result again has an even number. So d_min is the fewest 1s in a non-zero codeword. Every non-zero codeword holds at least two 1s (00011 is one with exactly two), because one 1 alone would be an odd count. By d_min = s + 1, the code is guaranteed to detect s = 1 error. The next slides test how far that goes.

**Remember:** Even parity: the parity bit makes the total number of 1s even. C(5, 4) has d_min = 2, so it detects any single-bit error.

#### Add everything mod 2

*Label: Parity encoder and decoder · Chapter 3, slide 49 of 198 · teaching slide · id `ch3:add-everything-mod-2`*

A circuit does not count to four and ask whether the answer is even. It adds the bits **modulo 2**, where 1 + 1 = 0, which is exactly XOR. The running sum flips with every 1 it meets, so it **ends at 1 exactly when the count of 1s is odd**. Name the dataword bits a_3 a_2 a_1 a_0 and the parity bit r_0. At the receiver the same five positions get new names, b_3 b_2 b_1 b_0 q_0, because what arrives may differ from what was sent.

Sender: r_0 = a_3 + a_2 + a_1 + a_0 (mod 2)

Receiver: s_0 = b_3 + b_2 + b_1 + b_0 + q_0 (mod 2)

The receiver's result s_0 is called the **syndrome**. A syndrome of 0 means the count of 1s is still even, so the receiver accepts the dataword; a syndrome of 1 means the count became odd, so it discards the codeword.

**On the board:**

*Figure (drawn diagram). Labels: Sender: encoder; Receiver: decoder; Dataword a₃a₂a₁a₀ = 1011; Generator: r₀ = 1+0+1+1 = 1; Codeword 10111; link; Received b₃b₂b₁b₀q₀ = 10111; Checker: s₀ = 1+0+1+1+1 = 0; Decision: s₀ = 0, accept 1011.*

**Worked example.**

Sender: 1 + 0 + 1 + 1 = 3, and 3 mod 2 = **1**, the same parity bit that counting gave. Receiver, if 10111 arrives untouched: 1 + 0 + 1 + 1 + 1 = 4, and 4 mod 2 = **0**, so the syndrome is 0 and the receiver accepts 1011.

**Remember:** The sender sets the parity bit to the sum of the data bits mod 2. The receiver adds all the received bits mod 2 to get the syndrome: 0 means accept, 1 means discard. It learns that the count is wrong, never which bit.

#### What parity catches and what it misses

*Label: Five scenarios · Chapter 3, slide 50 of 198 · teaching slide · id `ch3:what-parity-catches-and-what-it-misses`*

So which kinds of damage make the count of 1s odd? Send the dataword 1011 as the codeword 10111 and damage it in five ways. The column that decides each case is the number of 1s that arrive.

**On the board:**

| Case | Received | Flips | 1s | s_0 | Result |
|---|---|---|---|---|---|
| No error | 10111 | 0 | 4 | 0 | Dataword 1011 accepted |
| One data bit flipped | 10011 | 1 | 3 | 1 | Discarded |
| Parity bit r_0 flipped | 10110 | 1 | 3 | 1 | Discarded (the data was fine) |
| **r_0 and a_3 flipped** | **00110** | **2** | **2** | **0** | **Wrong dataword 0011 accepted** |
| a_3, a_2, a_1 flipped | 01011 | 3 | 3 | 1 | Discarded |

**Why even numbers slip through**

**Every flipped bit changes the count of 1s by exactly one**, turning an even count odd or an odd count even. One flip or three flips leave the count odd, and the receiver discards. Two flips undo each other: 4 ones became 2, still even. So parity **detects any odd number of errors and never an even number**.

**Watch the third case.** Only the parity bit flipped and the four data bits arrived intact, yet the codeword is thrown away, because the receiver cannot tell which of the five bits changed.

The fourth case is the weakness to fix. Two errors in the same unit are invisible to a parity bit that looks along that unit. What if a second set of parity bits looked across the units?

**Remember:** Parity detects any odd number of errors and never an even number, because each flip changes the count of 1s by one.

#### Quick check: parity

*Chapter 3, slide 51 of 198 · quick check · id `ch3:check-parity-3fbe`*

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

*Label: Two-dimensional parity · Chapter 3, slide 52 of 198 · teaching slide · id `ch3:parity-on-every-row-and-every-column`*

Lay several data units out as the rows of a table and give every row its parity bit, as C(5, 4) did. Then add one more row that holds a parity bit for every **column**. Two errors in one row cancel along that row, but **they sit in two different columns, so the columns can still see them**. The receiver re-checks every row and every column, and any line with an odd count of 1s means an error.

**Building the block**

The data is four 7-bit units: 1100111, 1011101, 0111001 and 0101001, one per row. First each row is counted: 5, 5, 4 and 3 ones, so the row parity bits are 1, 1, 0 and 1. Then each of the 8 columns is counted downwards, the new parity column included: 2, 3, 2, 3, 2, 1, 4 and 3. Each odd count gets a 1, so the column-parity row is 01010101.

**Interactive model (described, since it runs only in the app):** Static count-annotated grid (figure kit bitGrid), no controls. The sender builds 2D parity on the four 7-bit units 1100111, 1011101, 0111001, 0101001: row counts 5, 5, 4, 3 give row parity bits 1, 1, 0, 1 (amber); the 1s-down row under the block counts each of the 8 columns, parity column included: 2, 3, 2, 3, 2, 1, 4, 3; under a rule, the column-parity row 01010101 (odd count down gives 1). Sent: 11001111 10111011 01110010 01010011 01010101.

**Worked example.**

The sender transmits the five rows one after another, 40 bits for 28 bits of data: 11001111 10111011 01110010 01010011 01010101. The last bit of the column-parity row checks the row parities 1, 1, 0 and 1: three 1s, an odd count, so it is 1.

**Remember:** The sender adds a parity bit to every row, then a row of parity bits under every column, the parity column included. The receiver re-checks every row and every column.

#### One error has an address

*Label: At the receiver · Chapter 3, slide 53 of 198 · teaching slide · id `ch3:one-error-has-an-address`*

Suppose one bit is flipped on the way: row 2, column 3, where a 1 arrives as 0. The receiver recounts every row and every column of the block it received. Next to it is the case that defeated a single parity bit: two flips in the same row, at columns 3 and 6.

**Interactive model (described, since it runs only in the app):** Two static grids of the received block (rows 11001111, 10111011, 01110010, 01010011 and the column-parity row 01010101), every row count beside the rows and every column count under them, failing lines tinted, flipped bits outlined. Left: one error at row 2, column 3: row 2 has 5 ones and fails, column 3 has 1 and fails, every other line is even; the error is located at the crossing. Right: two errors in row 2, columns 3 and 6: row 2 has 6 ones and passes, columns 3 and 6 hold 1 and 3 ones and fail; detected, not located.

**Worked example.**

**One error.** Row 2 drops from 6 ones to 5 and fails; column 3 drops from 2 ones to 1 and fails; every other row and column still holds an even count. The bad bit must sit where the failing row and the failing column cross, so the receiver has not only **detected** the error, it has **located** it, and could flip it back.

**Two errors in row 2.** Row 2 is back to 6 ones and passes, because the two flips cancel along the row. But the flips sit in columns 3 and 6, which now hold 1 and 3 ones and fail. The pair is **detected**; with two failing columns and no failing row, it is not located.

**Remember:** One error fails one row and one column, and sits where they cross. Two errors in one row pass the row but fail two columns.

#### What 2D parity catches and what it misses

*Label: 2D parity · Chapter 3, slide 54 of 198 · teaching slide · id `ch3:what-2d-parity-catches-and-what-it-misses`*

More errors make the picture less clear, and at four errors it can go wrong. The first block has three errors: row 1 column 2, row 2 column 4 and row 3 column 4. The second has four errors placed on the corners of a rectangle: rows 1 and 3, columns 2 and 5.

**Interactive model (described, since it runs only in the app):** Two static grids of the same received block. Left: three errors (row 1 column 2, row 2 column 4, row 3 column 4): rows 1, 2 and 3 fail (5, 5 and 3 ones) and column 2 fails (3 ones); column 4 holds two flips that cancel; detected, not located. Right: four errors at the corners of a rectangle (rows 1 and 3, columns 2 and 5): every row and column count is even, nothing fails, the error is missed.

**Worked example.**

**Three errors** fail rows 1, 2 and 3 and column 2. Column 4 holds two of the flips, which cancel there. The error is detected, but there is no single crossing to fix. **Four errors at the corners of a rectangle** put two flips in each of rows 1 and 3 and two in each of columns 2 and 5, so every count stays even and nothing fails: the receiver accepts a block with four wrong bits.

| Errors | Lines that fail | Detected | Located |
|---|---|---|---|
| 1 | one row and one column | yes | yes, at the crossing |
| 2 in one row | two columns | yes | no |
| 2 in different rows and columns | two rows and two columns | yes | no (four crossings) |
| 3, as in the first block | three rows and one column | yes | no |
| **4 at rectangle corners** | **none** | **no** | no |

**Why 1, 2 or 3 errors always show.**

A line fails when it holds an odd number of flips. One flip makes its row odd. Two flips in the same row sit in two different columns, one flip each, so both columns fail; two flips in different rows put one flip in each row, so both rows fail. Three flips cannot pair up in every row: the rows' flip counts add up to 3, an odd number, so at least one row holds an odd count and fails. Only with four flips can every row and every column hold an even number, and the smallest such pattern is the rectangle.

So 2D parity always detects 1, 2 or 3 errors. The blind spot is **four errors at the corners of a rectangle**, where each pair cancels in its row and in its column.

**Keep this idea.**

A failing row and a failing column together name one cell. The Hamming code at the end of this module makes that address exact, without the grid.

**Remember:** 2D parity always detects 1, 2 or 3 errors, and it locates a single error where the failing row and column cross. Four errors at the corners of a rectangle are missed.

#### Find the parity bit

*Label: Class activity B3 · Chapter 3, slide 55 of 198 · teaching slide · id `ch3:find-the-parity-bit`*

**Class activity B3.**

Assuming even parity, find the parity bit for each data unit: a. 1001011, b. 0001100, c. 1000000, d. 1110111.

Count the 1s in each unit. **An odd count needs a parity bit of 1** to become even; an even count already is even, so its parity bit is 0.

**On the board:**

|   | Data unit | 1s | Parity bit | Sent |
|---|---|---|---|---|
| a. | 1001011 | 4, even | **0** | 1001011**0** |
| b. | 0001100 | 2, even | **0** | 0001100**0** |
| c. | 1000000 | 1, odd | **1** | 1000000**1** |
| d. | 1110111 | 6, even | **0** | 1110111**0** |

Only unit c needs a 1: its single 1 becomes two. Every codeword in the last column holds an even number of 1s.

Parity, flat or in two directions, was built for scattered errors. On a real wire, noise usually lasts longer than one bit and flips a run of neighbours, a burst, and an even number of flips in one unit is exactly what a parity bit cannot count. That is why LANs and WANs use the next method, CRC.

#### Rotate a codeword, still a codeword

*Label: Cyclic codes · Chapter 3, slide 56 of 198 · teaching slide · id `ch3:rotate-a-codeword-still-a-codeword`*

The method LANs and WANs use against bursts is the **CRC** (cyclic redundancy check), and its name comes from the family it belongs to. A **cyclic code** is a linear code with one extra property: **rotating any codeword gives another codeword**. To rotate left, every bit moves one place to the left and the bit pushed off the left end comes back on the right.

The table is the textbook's C(7, 4) CRC code (Table 3.3): 16 codewords of 7 bits, each a 4-bit dataword followed by 3 redundant bits. The redundant bits come from dividing by 1011, which the next slides teach; here only the rotation matters. The Ethernet frame in Chapter 4 ends with a CRC of the same kind, only longer.

| Dataword | Codeword |   | Dataword | Codeword |
|---|---|---|---|---|
| 0000 | 0000000 |   | 1000 | 1000101 |
| 0001 | 0001011 |   | 1001 | 1001110 |
| 0010 | 0010110 |   | 1010 | 1010011 |
| 0011 | 0011101 |   | 1011 | 1011000 |
| 0100 | 0100111 |   | 1100 | 1100010 |
| 0101 | 0101100 |   | 1101 | 1101001 |
| 0110 | 0110001 |   | 1110 | 1110100 |
| 0111 | 0111010 |   | 1111 | 1111111 |

**Interactive model (described, since it runs only in the app):** Table 3.3 C(7,4) codewords: rotate a codeword left or right and see it stays in the table; XOR two codewords and see the result is a codeword (e.g. 0010110 xor 1111111 = 1101001).

**Worked example.**

Rotate 1011000 left: the leading 1 leaves the left end and returns on the right, giving 0110001. Both are in the table: 1011000 is the codeword of the dataword 1011, and 0110001 is the codeword of 0110.

Rotation only names the family; nobody computes with it. What you will do with CRC is division, which comes next.

**Remember:** In a cyclic code, rotating any codeword gives another codeword. CRC is the cyclic code used in LANs and WANs, and it is computed by division.

#### Make the codeword divide exactly

*Label: How CRC works · Chapter 3, slide 57 of 198 · teaching slide · id `ch3:make-the-codeword-divide-exactly`*

CRC turns error detection into a divisibility test. Sender and receiver agree on a **divisor**, which CRC also calls the **generator**. The sender builds a codeword that the divisor goes into **exactly**, with remainder 0. The receiver divides what arrives by the same divisor: a remainder of 0 means it accepts, any other remainder means bits were damaged.

**First in ordinary numbers**

Say the data is the digit 1 and the agreed divisor is 7. The sender appends three zeros to make room, giving 1000, and divides: 1000 = 7 × 142 + 6, remainder 6. Taking the remainder away gives 1000 − 6 = 994 = 7 × 142, which 7 divides exactly. But the subtraction borrowed from the front: the data digit 1 has become 0, so the data is lost.

**Mod-2 arithmetic has no borrows**

CRC computes in **mod-2 arithmetic**. Each column of bits is worked on its own, with no carries and no borrows, and adding and subtracting are both **XOR**: 0 ⊕ 0 = 0, 0 ⊕ 1 = 1, 1 ⊕ 0 = 1 and 1 ⊕ 1 = 0. In ordinary binary 1001 + 1011 = 10100 (9 + 11 = 20), with carries; in mod 2, 1001 ⊕ 1011 = 0010, and 1001 − 1011 gives the same 0010. So when the sender takes the remainder away from the appended zeros, nothing borrows from the dataword: the remainder simply fills in the zeros.

**On the board:**

Sender: append n − k 0s to the dataword, divide by the divisor, put the remainder in place of the 0s

Receiver: divide the whole codeword as it arrived; the remainder is the syndrome; all 0s means accept

*Figure (drawn diagram). Labels: Sender: encoder; Receiver: decoder; Dataword a₃a₂a₁a₀ + 000; Generator: divide, keep remainder; Codeword a₃a₂a₁a₀ r₂r₁r₀; link; Codeword b₃b₂b₁b₀ q₂q₁q₀; Checker: divide → syndrome s₂s₁s₀; Decision logic: 000 accept; any other syndrome: discard.*

**Worked example.**

Why the codeword divides exactly: the dividend with zeros appended equals quotient × divisor + remainder. Taking the remainder away leaves quotient × divisor, a multiple of the divisor. In mod 2, taking away is the same as adding, and adding the remainder to the appended zeros only writes the remainder into them, so the dataword in front is untouched. The receiver does the same division on the whole codeword, with nothing appended, and its remainder, the **syndrome**, is all 0s when nothing changed.

**Remember:** The sender appends r zeros, divides mod 2 (XOR), and puts the remainder in place of the zeros. The receiver divides the whole codeword again, and a syndrome of all 0s means accept.

#### 1001 divided by 1011, step by step

*Label: Division in the encoder · Chapter 3, slide 58 of 198 · teaching slide · id `ch3:1001-divided-by-1011-step-by-step`*

Now a real division: dataword **1001**, divisor **1011**. The divisor has 4 bits, so every remainder fits in 3 bits: r = 4 − 1 = 3 = n − k, and with k = 4 the codeword has n = 4 + 3 = 7 bits, a C(7, 4) code. Append three zeros, giving the dividend 1001000.

Each step looks at a window as wide as the divisor. If its **leftmost bit is 1**, the divisor "goes in": write 1 in the quotient and XOR the window with the divisor. If it is **0**, write 0 and XOR with 0000. Then drop the leading 0 and bring down the next bit. The rule "multiply = AND, subtract = XOR" says the same: the quotient bit times the divisor is a bit-by-bit AND (1 AND a bit keeps the bit, 0 AND a bit gives 0), so it gives 1011 or 0000, and subtracting is XOR.

**Step through** (5 steps):
1. Dividend 1001000, divisor 1011. The first window is the first 4 bits, **1001**.
2. The window is **1001**. Its leftmost bit is **1**, so the divisor goes in: quotient bit 1, and you XOR with **1011**. 1001 ⊕ 1011 = 0010. The leading bit is always 0 now, so drop it and bring down the next bit, **0**. New window: **0100**.
3. The window is **0100**. Its leftmost bit is **0**, so the divisor does not go in: quotient bit 0, and you XOR with **0000**, which changes nothing. 0100 ⊕ 0000 = 0100. The leading bit is always 0 now, so drop it and bring down the next bit, **0**. New window: **1000**.
4. The window is **1000**. Its leftmost bit is **1**, so the divisor goes in: quotient bit 1, and you XOR with **1011**. 1000 ⊕ 1011 = 0011. The leading bit is always 0 now, so drop it and bring down the next bit, **0**. New window: **0110**.
5. The window is **0110**. Its leftmost bit is **0**, so the divisor does not go in: quotient bit 0, and you XOR with **0000**, which changes nothing. 0110 ⊕ 0000 = 0110. The leading bit is always 0 now, so drop it. Nothing is left to bring down, so **110** is the **remainder**. The quotient 1010 is **discarded**; only the remainder matters. Codeword: 1001 | **110** = **1001110**.

**Interactive model (described, since it runs only in the app):** Step-through of the professor's  encoder: dataword 1001, divisor 1011, dividend 1001000; remainder 110, codeword 1001110.

**Remember:** If the leftmost bit of the window is 1, XOR the window with the divisor. If it is 0, XOR it with all zeros. The quotient is thrown away, and only the remainder is kept.

#### Zero syndrome or not

*Label: Division in the decoder · Chapter 3, slide 59 of 198 · teaching slide · id `ch3:zero-syndrome-or-not`*

The receiver of 1001110 divides by the same divisor 1011, but **without appending anything**: the 3 redundant bits already sit where the zeros were. Two cases, side by side: the codeword arriving intact, and the same codeword with bit a_0, the fourth bit from the left, flipped from 1 to 0, so that 1000110 arrives.

**Interactive model (described, since it runs only in the app):** Static figure, no controls: two printed long divisions by 1011 with nothing appended. Intact 1001110: rows 1001 xor 1011 = 0010, 0101 xor 0000 = 0101, 1011 xor 1011 = 0000, 0000 xor 0000 = 0000, syndrome 000, accept 1001. Bit a0 (fourth from the left) flipped, 1000110: 1000 xor 1011 = 0011, 0111 xor 0000 = 0111, 1111 xor 1011 = 0100, 1000 xor 1011 = 0011, syndrome 011, discard.

**Worked example.**

**Intact, 1001110.** 1001 ⊕ 1011 = 0010; bring down 1: 0101 ⊕ 0000 = 0101; bring down 1: 1011 ⊕ 1011 = 0000; bring down 0: 0000 ⊕ 0000 = 0000. The syndrome is **000**, so the receiver accepts and keeps the dataword 1001.

**Corrupted, 1000110.** 1000 ⊕ 1011 = 0011; bring down 1: 0111 ⊕ 0000 = 0111; bring down 1: 1111 ⊕ 1011 = 0100; bring down 0: 1000 ⊕ 1011 = 0011. The syndrome is **011**. **Non-zero, so the dataword is discarded.**

**Remember:** The receiver divides the codeword as it arrived, with no zeros appended. A syndrome of 000 means accept, and any other syndrome means discard.

#### Quick check: mod-2 division

*Chapter 3, slide 60 of 198 · quick check · id `ch3:check-mod-2-division-6b9f`*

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

#### Generate a CRC codeword

*Label: Class activity B4 · Chapter 3, slide 61 of 198 · teaching slide · id `ch3:generate-a-crc-codeword`*

**Class activity B4.**

Dataword 101001111, divisor 10111. How many 0s do you append before dividing? Show the binary division and give the codeword sent.

The divisor has 5 bits, so the remainder has 5 − 1 = 4 bits and the sender appends **four 0s**: the dividend is 1010011110000, 13 bits. Then the 1001-by-1011 method runs for 9 steps, one per bit of the dataword.

**Interactive model (described, since it runs only in the app):** Static printed long division for class activity B4, no controls: 1010011110000 (dataword 101001111 with four 0s) divided by 10111; nine steps, quotient 100110111, remainder 0101; codeword 1010011110101. The receiver dividing 1010011110101 by 10111 gets 0000.

**Worked example.**

1. 10100 ⊕ 10111 = 00011, bring down 1: 00111. 2. 00111 ⊕ 00000 = 00111, bring down 1: 01111. 3. 01111 ⊕ 00000 = 01111, bring down 1: 11111. 4. 11111 ⊕ 10111 = 01000, bring down 1: 10001. 5. 10001 ⊕ 10111 = 00110, bring down 0: 01100. 6. 01100 ⊕ 00000 = 01100, bring down 0: 11000. 7. 11000 ⊕ 10111 = 01111, bring down 0: 11110. 8. 11110 ⊕ 10111 = 01001, bring down 0: 10010. 9. 10010 ⊕ 10111 = 00101, nothing left to bring down.

The remainder is **0101** (keep the leading 0: it must have 4 bits), so the codeword is 101001111 followed by 0101: **1010011110101**. The receiver's check: dividing 1010011110101 by 10111 runs the same first six steps, then 11001 ⊕ 10111 = 01110, 11100 ⊕ 10111 = 01011 and 10111 ⊕ 10111 = 00000, leaving 0000. The quotient, 100110111, is thrown away as always.

**Remember:** With a 5-bit divisor, append four 0s; the remainder 0101 replaces them, and the codeword 1010011110101 divides by 10111 with remainder 0000.

#### Bits as a polynomial

*Label: Polynomials · Chapter 3, slide 62 of 198 · teaching slide · id `ch3:bits-as-a-polynomial`*

The rules for choosing a good divisor are written in a different notation, so we need it first. CRC is usually described with **polynomials**, which are just another way of writing the same bits. Each bit is the coefficient of a power of x, with the rightmost bit as x^0. A 7-bit pattern a_6 … a_0 becomes a_6x^6 + … + a_0x^0, and the terms with coefficient 0 are dropped. The **degree** of a polynomial is its highest power, one less than the number of bits.

So **1000011 = x^6 + x + 1**, of degree 6. Encoding is then polynomial division by the generator g(x). Appending 3 zeros is the same as multiplying by x^3, so the dataword x^3 + 1 (1001) becomes x^6 + x^3 (1001000) before it is divided by g(x) = x^3 + x + 1 (1011).

**Interactive model (described, since it runs only in the app):** Static figure, no controls: the bits 1000011 with the power of x under each (x^6 ... x^0, rightmost bit x^0), the 1 bits highlighted with leaders to x^6 + x + 1. Below, the professor's division written both ways: dataword 1001 = x^3 + 1, divisor g(x) 1011 = x^3 + x + 1, remainder 110 = x^2 + x, codeword 1001110 = x^6 + x^3 + x^2 + x.

**Worked example.**

The 1001-by-1011 division in polynomials: x^6 ÷ x^3 = x^3, and x^3 × (x^3 + x + 1) = x^6 + x^4 + x^3. Subtracting it from x^6 + x^3 (mod 2, equal terms cancel) leaves x^4. Then x^4 ÷ x^3 = x, and x × (x^3 + x + 1) = x^4 + x^2 + x, which leaves the remainder **x^2 + x** (110). The quotient x^3 + x is 1010, as in the bit division, and the codeword is x^6 + x^3 + x^2 + x (1001110).

**Remember:** Each bit is the coefficient of one power of x, so 1000011 = x^6 + x + 1. The degree is the number of bits minus 1.

#### The generators in real use

*Label: Standard polynomials · Chapter 3, slide 63 of 198 · teaching slide · id `ch3:the-generators-in-real-use`*

The standard generators carry their degree in their name: CRC-32 has degree 32. The generator has one more bit than its degree (x^32 down to x^0 is 33 bits), and the remainder it adds has as many bits as the degree, so CRC-32 adds 32 bits to every frame.

Not every bit pattern makes a good generator. A **qualified** generator must **have at least 2 bits**, and **both its leftmost and rightmost bits must be 1**. Together these mean it has at least 2 terms, one of them x^0. The leftmost bit is the highest power, which sets the degree, so it is 1 by definition. The rightmost 1 (an x^0 term) is what lets the generator catch every single-bit error, as the next slide shows.

**On the board:**

| Name | Bits | Used in |
|---|---|---|
| CRC-8 | 9 | ATM header |
| CRC-10 | 11 | ATM AAL |
| CRC-16 | 17 | HDLC |
| CRC-32 | 33 | LANs |

**Interactive model (described, since it runs only in the app):** Static table, no controls: CRC-8 100000111 (9 bits, degree 8, ATM header), CRC-10 11000110101 (11 bits, degree 10, ATM AAL), CRC-16 10001000000100001 (17 bits, degree 16, HDLC), CRC-32 (33 bits, degree 32, LANs), each with the remainder length r = degree and the rule check (at least 2 bits, first and last bit 1: yes); plus 1010 as a counter-example (last bit 0, not usable).

**Remember:** The number in the name is the degree (CRC-32 has degree 32), and the generator has one more bit (33). A qualified generator has at least 2 bits and starts and ends with 1, so it has at least 2 terms.

#### Which errors a generator always catches

*Label: CRC performance · Chapter 3, slide 64 of 198 · teaching slide · id `ch3:which-errors-a-generator-always-catches`*

Write the damage as a pattern too: the **error** e(x) has a 1 for every flipped bit. The receiver gets codeword + error. Dividing a sum leaves the sum of the two remainders, as with ordinary numbers: 14 divided by 7 leaves 0 and 9 leaves 2, so 14 + 9 = 23 leaves 0 + 2 = 2. The codeword leaves 0, so the syndrome is the remainder of the error alone, and **an error is missed only when the generator divides it exactly**. The table names, for each kind of error, the generators that can never divide it, and why. Let r be the generator's degree.

**On the board:**

| Errors | Caught when | Why |
|---|---|---|
| Single-bit | always, if the generator is qualified (at least 2 bits, both end bits 1, so at least 2 terms with an x^0 term) | The error is one term, x^i. Multiply the generator by anything: the product's highest term comes from the generator's highest term and its lowest term from the generator's x^0 term. They are different powers, so every multiple has at least two terms and is never the single term x^i. |
| Any odd number | if the generator is divisible by x + 1 (binary 11) | Put x = 1 into a polynomial: every term becomes 1, so its value is the number of terms mod 2, 0 for an even number of terms and 1 for an odd number. x + 1 at x = 1 is 1 + 1 = 0. A generator divisible by x + 1 is (x + 1) × q(x), so at x = 1 it is 0 × q(1) = 0, and every multiple of it contains the factor x + 1 too and is also 0: every multiple has an even number of terms. An error with an odd number of terms gives 1 at x = 1, so it is never a multiple, and it is caught. |
| Burst, L ≤ r | always | Pull the 0s to the right of a burst out as a power of x. The error 0001011000 is x^6 + x^4 + x^3 = x^3 × (x^3 + x + 1): the shift x^3 times the burst itself, 1011. In general a burst of length L (first to last corrupted bit) is x^i times a polynomial b(x) of degree L − 1 that starts and ends with 1. The generator has an x^0 term, so it shares no factor x with x^i and could only divide b(x). But b(x) has degree L − 1, below r, and a non-zero polynomial of lower degree than the generator is never a multiple of it. |
| Burst, L = r + 1 | with probability 1 − (½)^(r−1) | Now b(x) has degree r, the same as the generator, so the only multiple it can be is the generator itself. Its first and last bits are 1 and its r − 1 middle bits can be anything; if each is equally likely to be 0 or 1, the chance that all r − 1 match the generator is (½)^(r−1). |
| Burst, L > r + 1 | with probability 1 − (½)^r | Now b(x) has degree above r, so it can be the generator times several different polynomials, not just times 1. Counting those cases gives a miss chance of (½)^r; the course takes this value as given. |

Two quick tests follow from the reasons. A polynomial is divisible by x + 1 exactly when it has an **even number of terms** (an even number of 1s). And r is the **degree**, one less than the number of bits. On top of this, CRC is fast and simple in hardware: the division runs in a **shift register**, a row of 1-bit memory cells that shift one place per clock tick, with XOR gates between them.

**Remember:** A burst of length L ≤ r is always detected. A burst of L = r + 1 is detected with probability 1 − (½)^(r−1), and a burst of L > r + 1 with probability 1 − (½)^r.

#### Evaluating CRC-32

*Label: Example · Chapter 3, slide 65 of 198 · teaching slide · id `ch3:evaluating-crc-32`*

Here are four questions about CRC-32, where r = 32, each answered with the facts about single errors and bursts. Its generator has more than one term and a 1 as its rightmost bit.

**Step through** (4 steps):
1. Shows: **Does it detect every single-bit error?** Yes. It has more than one term, and the coefficient of x^0 is 1. To catch every single-bit error, a generator only needs more than one term and a 1 as its rightmost bit.
2. Shows: **Does it detect a burst of 16 bits?** Yes. r = 32, so every burst of 32 bits or fewer is detected. 16 ≤ 32, and every burst of length L ≤ r is always detected.
3. Shows: **A burst of 33 bits?** L = 33 = r + 1, so it is missed with probability (½)^31 = 1 / 2,147,483,648 ≈ 465.7 × 10^−12, about 465 × 10^−12. The miss probability is 1 minus the detect probability: (½)^(r−1) = (½)^31. The two missed probabilities are 465.7 and 232.8 × 10^−12; the course writes them as about 465 and 233 × 10^−12, which is close enough, since only the size, about 10^−10, matters.
4. Shows: **A burst of 55 bits?** L = 55 > r + 1 = 33, so it is missed with probability (½)^32 = 1 / 4,294,967,296 ≈ 232.8 × 10^−12, about 233 × 10^−12. Practically never. This is why every Ethernet frame carries a CRC-32.

**Interactive model (described, since it runs only in the app):** Step-through Q and A evaluating CRC-32 (r = 32): single errors yes, burst 16 yes, burst 33 missed with (1/2)^31 ~ 465e-12, burst 55 missed with (1/2)^32 ~ 233e-12.

**Remember:** CRC-32 catches every burst up to 32 bits and misses longer ones with odds around 10^−10.

#### Choosing a generator

*Label: Class activity B5 · Chapter 3, slide 66 of 198 · teaching slide · id `ch3:choosing-a-generator`*

**Class activity B5.**

a. Which generator guarantees detecting a single-bit error: 101, 100 or 1?

b. Which generators guarantee detecting an odd number of errors: 10111, 101101 or 111?

c. CRC-8 is 100000111. What is the probability of detecting a burst of 9 bits? Of 15 bits?

Each part is one rule from the performance table: the single-bit rule (a qualified generator: at least 2 bits, both end bits 1), the x + 1 rule (an even number of terms), and the burst probabilities, which need r, the degree.

**On the board:**

| Part | Working | Answer |
|---|---|---|
| a | 101 is x^2 + 1: qualified, with 3 bits, both end bits 1, two terms. 100 ends in 0. 1 has only one bit. | **101** |
| b | 10111 has four 1s and 101101 has four 1s, both even, so both are divisible by x + 1. 111 has three 1s. | **10111 and 101101** |
| c | 100000111 has 9 bits, so r = 8. A burst of 9 is L = r + 1: 1 − (½)^7 = 1 − 1/128 = 0.9921875. A burst of 15 is longer than r + 1 = 9: 1 − (½)^8 = 1 − 1/256 = 0.99609375. | **≈ 0.992** and **≈ 0.996** |

**Remember:** r is the degree, one less than the number of bits: CRC-8 (9 bits) has r = 8.

#### Quick check: generator

*Chapter 3, slide 67 of 198 · quick check · id `ch3:m2-check-generator`*

**Question:** A CRC uses the generator 10011, which is x^4 + x + 1. A burst error of length **4** hits a codeword. What happens?

- **A.** It is always detected  (correct)
- **B.** It is detected with probability 1 − (½)^3
- **C.** It is detected with probability 1 − (½)^4
- **D.** It can never be detected

**Answer:** A. It is always detected

**Why:** 10011 has 5 bits, so its degree is r = 4. A burst of length L = 4 is not longer than r, and every burst with L ≤ r is detected.

**Why not the others:**
- B: 1 − (½)^3 is the rule for L = r + 1 = 5, one bit longer than this burst.
- C: 1 − (½)^4 is the rule for bursts longer than r + 1 = 5.
- D: An error is missed only when the generator divides it, and a burst no longer than the degree is never a multiple of the generator.

**Hint:** First find r: the degree is one less than the number of bits.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 32*

#### Add it all up, send the complement

*Label: Checksum · Chapter 3, slide 68 of 198 · teaching slide · id `ch3:add-it-all-up-send-the-complement`*

CRC needs a division for every frame, which is cheap in hardware. The Internet's software uses a lighter check built on addition, like checking a shopping bill. The sender adds up all the numbers and sends the total along. The receiver adds them again; if its total does not match, something changed.

The **traditional checksum** adds one twist so that the receiver's test is simple: the sender sends the **complement** of the sum, every bit flipped. A number plus its complement is all 1s, because in every position exactly one of the two has a 1 (0110 + 1001 = 1111). So when the receiver adds **everything, checksum included**, an undamaged message gives all 1s, whose complement is **0, meaning accept**. Because the words have a fixed size, any carry bits that spill past the left end are **wrapped around** and added back at the right end.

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
``` Flip every bit: 0110 becomes **1001**, which is 9. That is the checksum, sent after the data.
4. Shows: ```
Receiver: 7 + 11 + 12 + 0 + 6 + 9 = 45 = 101101
Wrap: 10 + 1101 = 1111 (15)
Complement = 0000, accept
``` The receiver adds all six numbers: 45. Wrapping gives 1111, all ones, and its complement is **0**. Accept. One edge case follows: the checksum itself is all 0s exactly when the wrapped sum of the data is all 1s, since the complement of 1111 is 0000. All-zero data does the opposite: its sum is 0000 and its checksum 1111.

**Interactive model (described, since it runs only in the app):** Step-through of the 4-bit checksum: 7, 11, 12, 0, 6 sum 36 = 100100, wrap 10 + 0100 = 0110 (6), checksum 1001 (9); receiver sum 45 = 101101, wrap 10 + 1101 = 1111, complement 0 -> accept.

**Remember:** The sender adds the words, wraps the carries back in, and sends the complement of the sum as the checksum. The receiver adds every word plus the checksum, wraps, and complements: 0 means accept. The checksum is all 0s only when the wrapped sum of the data is all 1s.

#### The 16-bit algorithm

*Label: Traditional checksum · Chapter 3, slide 69 of 198 · teaching slide · id `ch3:the-16-bit-algorithm`*

The Internet's traditional checksum does the same with **16-bit words**, in **one's complement** arithmetic, which is addition where a carry out of the top bit wraps around to the bottom, exactly like the 4-bit example. The words are written in **hexadecimal**: each hex digit stands for 4 bits, with A to F meaning 10 to 15, and the prefix 0x marks a hex number. So a 16-bit word is four hex digits, such as 0x3456. Hex numbers add digit by digit from the right, as in decimal, except that a digit carries when its sum reaches 16 instead of 10. For 0x3456 + 0xABCC: 6 + C = 6 + 12 = 18 = 16 + 2, write 2 and carry 1; 5 + C + 1 = 18, write 2 and carry 1; 4 + B + 1 = 4 + 11 + 1 = 16, write 0 and carry 1; 3 + A + 1 = 14 = E. The sum is 0xE022.

The professor's flowchart for the 16-bit checksum, run in the figure below, has the three steps listed next. It keeps the running Sum in 32 bits, so that the carries pile up in the left half, then folds them back in. **Left(Sum)** is the upper 16 bits of Sum, and **Right(Sum)** the lower 16 bits (Sum AND 0000FFFF keeps only the lower 16 bits, since AND gives 1 only where both bits are 1).

**Sum = 0.** While there are more words: Sum = Sum + next word.

While **Left(Sum)** is not zero: Sum = Left(Sum) + Right(Sum).

**Checksum = complement(Sum)**, cut to 16 bits. In hex, complementing replaces each digit d with F − d.

The receiver runs the same loop over all the words **and** the checksum; **a complement of 0 means accept**.

**Interactive model (described, since it runs only in the app):** The 16-bit checksum flowchart run step by step on the items 0x3456, 0xABCC, 0x02BC, 0xEEEE with a 32-bit Sum register: sums 0x00003456, 0x0000E022, 0x0000E2DE, 0x0001D1CC; Left = 0x0001 nonzero, fold to 0x0000D1CD; complement 0xFFFF2E32, truncated checksum 0x2E32. Receiver mode adds 0x2E32: 0x0001FFFE folds to 0xFFFF, checksum 0x0000, accept. Opens complete, at the end of the run (checksum 0x2E32); stepping is optional.

**Worked example.**

Add: 0x3456 + 0xABCC = 0xE022

Add: 0xE022 + 0x02BC = 0xE2DE

Add: 0xE2DE + 0xEEEE = 0x1D1CC

Fold: Left = 0x0001, Right = 0xD1CC: 0x0001 + 0xD1CC = 0xD1CD

Complement: F−D, F−1, F−C, F−D = 0x2E32

After the fold Left(Sum) is 0, so the loop stops. The checksum sent with the four items is **0x2E32**.

**Remember:** The Internet checksum adds 16-bit words, folds the carries back in with Sum = Left(Sum) + Right(Sum), and sends the complement of the sum as the checksum.

#### 16-bit checksum at sender and receiver

*Label: Example · Chapter 3, slide 70 of 198 · teaching slide · id `ch3:16-bit-checksum-at-sender-and-receiver`*

The sender's four items 0x3456, 0xABCC, 0x02BC and 0xEEEE gave the wrapped sum 0xD1CD and the checksum **0x2E32**. Now play the receiver in three cases: (a) nothing changes; (b) item 2 arrives as 0xABCE; (c) item 2 arrives as 0xABCE **and** item 3 as 0x02BA. In each case the receiver adds the four items and the checksum, folds, and complements.

**On the board:**

| Case | Running sum (items 1 to 4, then the checksum) | Fold | Complement | Result |
|---|---|---|---|---|
| (a) | 0x3456, 0xE022, 0xE2DE, 0x1D1CC, 0x1FFFE | 0x0001 + 0xFFFE = 0xFFFF | 0x0000 | accept |
| (b) | 0x3456, 0xE024, 0xE2E0, 0x1D1CE, 0x20000 | 0x0002 + 0x0000 = 0x0002 | 0xFFFD | error detected |
| (c) | 0x3456, 0xE024, 0xE2DE, 0x1D1CC, 0x1FFFE | 0x0001 + 0xFFFE = 0xFFFF | 0x0000 | **accepted, error missed** |

**Worked example.**

In case (c) item 2 went up by 2 (0xABCC to 0xABCE) and item 3 went down by 2 (0x02BC to 0x02BA). After item 3 the running sum is back at 0xE2DE, exactly as in case (a), so everything that follows is the same and the complement is 0x0000. Two changes that **cancel in the sum** are invisible to the checksum.

**Remember:** If one item goes up and another goes down by the same amount (0xABCC + 2 and 0x02BC − 2), the sum stays the same, so the checksum misses the error.

#### Swapped data items

*Label: Class activity B6 · Chapter 3, slide 71 of 198 · teaching slide · id `ch3:swapped-data-items`*

**Class activity B6.**

A sender transmits 16-bit data items with a traditional checksum. Two of the data items are swapped during transmission. Can the checksum detect this error? A. Yes, always. B. Only if the items differ. C. No, never.

The answer is **C, no, never**. Addition does not care about order (it is commutative), so swapping two items leaves the sum unchanged. Swap the first two items of the 16-bit example and the receiver's running sum is 0xABCC, 0xE022, 0xE2DE, 0x1D1CC and, with the checksum, 0x1FFFE: from the second item on, the same numbers as case (a). The complement is 0x0000 and the frame is accepted. It is the same weakness as case (c): **errors that cancel in a sum are invisible**.

**CRC does not have this weakness**

In CRC division the position of a bit matters, because each bit is the coefficient of a different power of x. Take two 4-bit items, 1001 and 0110, and the divisor 1011. The sender divides 10010110000 and gets the remainder 011, so it sends 10010110 011. Suppose the two items swap on the way and 01101001 011 arrives.

**Interactive model (described, since it runs only in the app):** Static figure, two printed divisions by 1011, no controls. Sender: the items 1001 and 0110, dividend 10010110000, remainder 011, codeword 10010110011. Receiver: the items swapped, 01101001011 arrives; dividing by 1011 leaves the syndrome 011, not 000, so CRC detects the swap, while the checksum (addition) cannot.

**Worked example.**

The receiver divides 01101001011 by 1011: 0110 ⊕ 0000 = 0110; 1101 ⊕ 1011 = 0110; 1100 ⊕ 1011 = 0111; 1110 ⊕ 1011 = 0101; 1011 ⊕ 1011 = 0000; 0000 ⊕ 0000 = 0000; 0001 ⊕ 0000 = 0001; 0011 ⊕ 0000 = 0011. The syndrome is **011**, not 000, so the swap is detected. The same 1s in different places give a different remainder.

**Remember:** A checksum can never detect reordered items, because addition ignores order. CRC can, because a bit's position matters in division.

#### Quick check: checksum

*Chapter 3, slide 72 of 198 · quick check · id `ch3:check-checksum-fe71`*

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

*Label: Forward error correction · Chapter 3, slide 73 of 198 · teaching slide · id `ch3:fix-it-without-asking-again`*

So far the receiver only threw bad data away: parity, 2D parity, CRC and the checksum all detect. Something must then send the frame again, a **retransmission**, which costs a round trip: the time for the receiver's request to reach the sender plus the time for the new copy to come back. **Forward error correction (FEC)** lets the receiver **correct errors without asking for a retransmission**. The encoder still turns k-bit datawords into n-bit codewords, but the receiver's checker now **corrects** a damaged codeword instead of just discarding it.

When is that worth the extra redundancy? On links with **long delays but enough bandwidth**, where waiting for a resend is slow but extra bits are cheap. And in **real-time multimedia**, where a packet must be played the moment it arrives, so a late copy is useless.

Correcting asks more than detecting: for an 8-bit unit there were already 8 places for one error and 28 pairs for two. The question is how far apart the codewords must be.

**Remember:** With FEC the receiver corrects errors itself, so nothing is resent. It pays off on links with long delays and in real-time multimedia, where a resent copy would arrive too late.

#### d_min = 2t + 1

*Label: Correction needs more distance · Chapter 3, slide 74 of 198 · teaching slide · id `ch3:d-min-2t-1`*

Return to the picture used for detection: each valid codeword with a circle around it. To **correct**, the receiver maps a damaged word back to the **nearest** valid codeword. Give every codeword a territory of radius t: all words within t flips of it. If no two territories touch, any word with up to t errors sits inside exactly one territory, and the receiver knows which codeword was sent.

Two territories of radius t stay apart only if their codewords are at least 2t + 1 flips apart. With only 2t, a word t flips from x would also be t flips from y, exactly halfway, and the receiver could not choose. So to correct up to t errors a code needs **d_min = 2t + 1**. That is expensive: correcting 10 bits needs d_min = 2 × 10 + 1 = 21, usually far too much redundancy.

**Interactive model (described, since it runs only in the app):** Model on the correction territories: x and y dmin apart (chips 2, 3, 4, 5, 7, 21; default 3), territories of radius t = floor((dmin-1)/2); a slider moves the received word e flips from x: e <= t fixed to x (correct), halfway (even dmin) not correctable, closer to y fixed wrongly to y. Correct t needs dmin = 2t + 1 (2 -> 5, 10 -> 21).

**Worked example.**

Read the rule both ways. A code with d_min = 3 corrects t = (3 − 1) / 2 = 1 error, or, used only for detection, detects s = 3 − 1 = 2 errors. A code with d_min = 5 corrects t = 2.

**Remember:** To correct up to t errors, a code needs d_min = 2t + 1. To only detect up to s errors, it needs d_min = s + 1.

#### How many parity bits?

*Label: Hamming code · Chapter 3, slide 75 of 198 · teaching slide · id `ch3:how-many-parity-bits`*

The **Hamming code** is the classic FEC code. It has d_min = 3, and 3 = 2t + 1 gives t = 1, so it can **correct any single-bit error**. It does so with several parity bits, each checking a different group of positions. For the Hamming code the number of data bits is written **m** (the k of a block code) and the number of parity bits **r**.

How many parity bits does m data bits need? Each of the r parity checks passes or fails, so together they give an r-bit answer, the **syndrome**, which can take 2^r values. One value must mean "no error", and each of the m + r positions needs its own value to say "this bit is wrong". So **2^r ≥ m + r + 1**, and the code uses the smallest r that passes.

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

**Interactive model (described, since it runs only in the app):** Hamming sizing model: slider m (1 to 26) and stepper r; shows 2^r syndrome values as boxes labelled no error / bit 1..n / unused, and positions with no value when 2^r < m + r + 1. Smallest r: m=1 -> 2, m=2..4 -> 3, m=5..11 -> 4, m=12..26 -> 5 (m=7: r=4, 11 bits; m=10: r=4, 14 bits).

**Worked example.**

For m = 7: r = 3 gives 2^3 = 8, but 7 + 3 + 1 = 11 values are needed, and 8 < 11. r = 4 gives 2^4 = 16 ≥ 7 + 4 + 1 = 12. So r = 4 and the codeword has 7 + 4 = 11 bits.

When the two sides are exactly equal, every syndrome value is used. Then n = m + r = 2^r − 1 and k = n − r: r = 3 gives n = 2^3 − 1 = 7 and k = 7 − 3 = 4, the Hamming(7, 4) code, the row m = 4 of the table.

**Remember:** For m data bits, use the smallest r with 2^r ≥ m + r + 1. If the two sides are equal, n = 2^r − 1 and k = n − r.

#### Parity bits at 1, 2, 4, 8

*Label: Positions and coverage · Chapter 3, slide 76 of 198 · teaching slide · id `ch3:parity-bits-at-1-2-4-8`*

2D parity found one bad bit where a failing row crossed a failing column. The Hamming code makes that crossing exact, with no grid: each position gets its own combination of parity checks. Where do the r parity bits go, and what does each check? Number the codeword positions from the **right**, starting at 1: in the 11-bit codeword written on paper, the rightmost bit is position 1 and the leftmost is position 11. (The burst example counted from the left; the Hamming code always counts from the right.) The parity bits sit at the **powers of two**: 1, 2, 4 and 8. The data bits fill the other positions, 3, 5, 6, 7, 9, 10 and 11.

Each parity bit is named after its position: r_1 sits at position 1, r_2 at 2, r_4 at 4 and r_8 at 8. Write a position in binary: r_i checks every position whose binary number has a 1 in the place worth i. So r_1 checks 1, 3, 5, 7, 9, 11; r_2 checks 2, 3, 6, 7, 10, 11; r_4 checks 4, 5, 6, 7, 12, …; r_8 checks 8, 9, 10, 11, 12, …; r_16 checks 16, 17, 18, 19, …. This is why the parity bits sit at the powers of two: a power of two has a single 1 in binary (1, 10, 100, 1000), so its position is checked by its own parity bit and by no other. A flip of a parity bit then fails only that one check and the syndrome names its own position, while every other position, with two or more 1s in binary, is checked by two or more parity bits and can hold data. The formula "for r_i, bit [1 + log_2(i)] of the position is 1" says the same, counting the binary places from the right: for r_4, 1 + log_2(4) = 3, the third place, which is worth 4.

**Interactive model (described, since it runs only in the app):** Static coverage figure, no controls: positions 11 down to 1 numbered from the right with their 4-bit binary, parity positions 1, 2, 4, 8 marked; four strips r1 (1,3,5,7,9,11), r2 (2,3,6,7,10,11), r4 (4,5,6,7), r8 (8,9,10,11) with covered positions shaded and the parity bit's own cell outlined. Annotation: position 11 = 1011 = 8+2+1, checked by r8, r2 and r1.

**Worked example.**

Position 11 is 1011 in binary = 8 + 2 + 1, so r_8, r_2 and r_1 check it. Position 7 is 0111 = 4 + 2 + 1, so r_4, r_2 and r_1 check it. No two positions are checked by the same set, so **the set of failing checks spells out the position of the error**. It is the 2D parity crossing again, where a failing row and a failing column named one cell, made exact: four checks name one of up to 15 positions.

**Remember:** Position p is checked by the parity bits whose positions add up to p: 11 = 8 + 2 + 1, so r_8, r_2 and r_1 check position 11.

#### The sender: 1001101

*Label: Hamming code example · Chapter 3, slide 77 of 198 · teaching slide · id `ch3:the-sender-1001101`*

Encode the data **1001101**. m = 7, so r = 4 and the codeword has 11 bits. The data fills positions 11, 10, 9, 7, 6, 5 and 3 from left to right: 1 at 11, 0 at 10, 0 at 9, 1 at 7, 1 at 6, 0 at 5 and 1 at 3. Then each parity bit is set by **even parity** over the other positions it checks, so that its whole group, itself included, holds an even number of 1s.

**Step through** (5 steps):
1. Place the data 1001101 into positions 11, 10, 9, 7, 6, 5, 3. Positions 8, 4, 2, 1 wait for parity bits.
2. **r_1** covers 3, 5, 7, 9, 11, holding 1, 0, 1, 0, 1: three 1s, so r_1 = **1** to make it even.
3. **r_2** covers 3, 6, 7, 10, 11, holding 1, 1, 1, 0, 1: four 1s, so r_2 = **0**.
4. **r_4** covers 5, 6, 7, holding 0, 1, 1: two 1s, so r_4 = **0**.
5. **r_8** covers 9, 10, 11, holding 0, 0, 1: one 1, so r_8 = **1**. The codeword is **10011100101**.

**Interactive model (described, since it runs only in the app):** Step-through of the professor's  sender: data 1001101 (m=7, r=4), r1=1, r2=0, r4=0, r8=1, codeword 10011100101.

**Remember:** Put the data bits in the positions that are not powers of 2. Then set each parity bit (positions 1, 2, 4, 8) so the positions it checks hold an even number of 1s.

#### The receiver: find and fix the bad bit

*Label: Hamming code example · Chapter 3, slide 78 of 198 · teaching slide · id `ch3:the-receiver-find-and-fix-the-bad-bit`*

The receiver gets **10010100101**, the codeword 10011100101 with one bit corrupted. It recomputes every parity check over the received bits, now with the parity bit included, and names the checks after the parity bits: P1 is the check of r_1, P2 of r_2, and so on. A check whose positions hold an odd number of 1s **fails and gives 1**; an even count **passes and gives 0**. Read with the highest check on the left, P8 P4 P2 P1, the results form the **syndrome**, and the syndrome read as a binary number is **the position of the bad bit**.

**On the board:**

| Position | 11 | 10 | 9 | 8 | 7 | 6 | 5 | 4 | 3 | 2 | 1 | Count |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Received | 1 | 0 | 0 | 1 | **0** | 1 | 0 | 0 | 1 | 0 | 1 |   |
| P1 | 1 |   | 0 |   | 0 |   | 0 |   | 1 |   | 1 | 3, fails: 1 |
| P2 | 1 | 0 |   |   | 0 | 1 |   |   | 1 | 0 |   | 3, fails: 1 |
| P4 |   |   |   |   | 0 | 1 | 0 | 0 |   |   |   | 1, fails: 1 |
| P8 | 1 | 0 | 0 | 1 |   |   |   |   |   |   |   | 2, passes: 0 |

**Worked example.**

P1 checks positions 1, 3, 5, 7, 9 and 11, which hold 1, 1, 0, 0, 0 and 1: three 1s, an odd count, so P1 fails. P2 checks 2, 3, 6, 7, 10 and 11, holding 0, 1, 1, 0, 0 and 1: three 1s, fails. P4 checks 4, 5, 6 and 7, holding 0, 0, 1 and 0: one 1, fails. P8 checks 8, 9, 10 and 11, holding 1, 0, 0 and 1: two 1s, passes. The syndrome P8 P4 P2 P1 = 0111 = 4 + 2 + 1 = **7**. Position 7 is the only one checked by P1, P2 and P4 but not P8, so the receiver flips bit 7 from 0 back to 1 and gets 10011100101 again.

**What two errors do.**

d_min = 3 corrects only t = 1. Flip positions 7 and 2 of 10011100101 and 10010100111 arrives: P1 holds three 1s and fails, P2 holds four and passes, P4 holds one and fails, P8 holds two and passes. The syndrome is 0101 = 5, so the receiver flips bit 5, a bit that was right, and ends with three wrong bits instead of two.

**Remember:** Syndrome P8 P4 P2 P1, read in binary, is the position of the error. With two errors it points at a wrong position.

#### Quick check: Hamming syndrome

*Chapter 3, slide 79 of 198 · quick check · id `ch3:check-hamming-syndrome-d769`*

**Question:** A Hamming receiver finds that **P4 and P2 fail** and **P1 passes**. Which position does it flip?

- **A.** 3
- **B.** 5
- **C.** 6  (correct)
- **D.** None, two checks failed so it is uncorrectable

**Answer:** C. 6

**Why:** In a 7-bit Hamming code (positions 7 to 1) there is no P8, so the syndrome is P4 P2 P1 = 110 = 4 + 2 = **6**. Position 6 is checked by r_4 and r_2 only.

**Why not the others:**
- A: That reads the syndrome backwards (011). P4 is the most significant bit.
- B: 5 = 101 would need P4 and P1 to fail.
- D: Several checks failing is normal for one error. The combination names the position.

**Hint:** Write the syndrome as P4 P2 P1 and read it in binary.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 46*

#### Sizing a Hamming code

*Label: Class activity B7 · Chapter 3, slide 80 of 198 · teaching slide · id `ch3:sizing-a-hamming-code`*

**Class activity B7.**

A Hamming code has d_min = 3, n = 2^r − 1 and k = n − r. If r = 3, what are n and k? How many parity bits are needed for m = 10 data bits, and how long is that codeword?

The first part uses the exact case of the sizing rule, where every syndrome value is used; the second uses the inequality 2^r ≥ m + r + 1 with the smallest r that passes.

**On the board:**

r = 3: n = 2^3 − 1 = 7, k = 7 − 3 = 4: Hamming(7, 4)

m = 10, r = 3: 2^3 = 8, need 10 + 3 + 1 = 14: 8 < 14, too few

m = 10, r = 4: 2^4 = 16, need 10 + 4 + 1 = 15: 16 ≥ 15, enough

Codeword: 10 + 4 = 14 bits

With m = 10 the formula n = 2^r − 1 = 15 does not give the length: 15 is what four checks could name, but only 10 data bits are sent, so the codeword is m + r = 14 bits and one syndrome value stays unused.

**Remember:** r = 3 gives Hamming(7, 4). For m = 10 data bits, r = 4 parity bits and a 14-bit codeword.

#### Five tools, one job

*Label: Wrap-up · Chapter 3, slide 81 of 198 · teaching slide · id `ch3:five-tools-one-job`*

Every method in this module adds redundancy computed from the data and checks it at the receiver. Parity counts 1s, 2D parity counts them in two directions, CRC divides, the checksum adds, and the Hamming code overlaps parity checks so that their failures name a position. They differ in what they catch and what they cost.

**On the board:**

| Method | Adds | Catches | Misses |
|---|---|---|---|
| **Parity** | 1 bit | any odd number of errors | any even number |
| **2D parity** | a parity bit per row and a parity row | 1, 2 or 3 errors; locates a single error | 4 at rectangle corners |
| **CRC** | r-bit remainder (r = degree of the generator) | single-bit errors, every burst up to r bits, odd numbers of errors (if the generator is divisible by x + 1) | error patterns that are multiples of the generator (rare) |
| **Checksum** | one word | most changes, as long as they alter the sum | changes that cancel in the sum, swapped items |
| **Hamming** | r parity bits, 2^r ≥ m + r + 1 | corrects 1 error (d_min = 3) | 2 errors: it flips a good bit (used only to detect, d_min = 3 would catch 2) |

The story in four sentences. Noise flips bits, mostly in bursts, so the sender adds redundancy and the receiver checks it. A code catches s errors when its valid codewords are at least s + 1 flips apart, which is why one parity bit catches one error but misses two. 2D parity, CRC and the checksum detect more cheaply or more strongly, and only the bursts and cancelling changes they were not built for slip through. When a resend is too slow, d_min = 2t + 1 lets the Hamming code correct, its failing checks spelling out the bad bit's position.

Next, Module 3 puts these tools to work in real protocols: HDLC and PPP frames end with a CRC, and in Chapter 4 every Ethernet frame ends with a CRC-32.

**Remember:** Parity, 2D parity, CRC and the checksum only detect errors. The Hamming code corrects them. In Module 3, HDLC and PPP frames carry a CRC.

#### Practice from the book

*Label: Practice · Error detection and correction · Chapter 3, slide 82 of 198 · practice launcher · id `ch3:practice-s2`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q3-11, Q3-16, P3-3, P3-6, P3-8, P3-9, P3-10.

### 3.3 HDLC and PPP

#### HDLC and PPP: the rules that run a link

*Label: Module 3 · Chapter 3, slide 83 of 198 · teaching slide · id `ch3:hdlc-and-ppp-the-rules-that-run-a-link`*

Module 1 cut a stream of bits into **frames**, packages of bits that travel one at a time across one link. A **flag**, the pattern 01111110, marks where each frame starts and ends, and **stuffing**, an extra bit or byte the sender inserts, stops the data from ever looking like a flag. Module 2 added a check: the sender appends a **CRC**, the remainder of dividing the frame's bits by an agreed divisor, and the receiver recomputes it to catch a damaged frame.

Flags, stuffing and a CRC are parts, not yet a working link. Two machines that share one link must also agree on who may send, how frames are numbered, how a receiver says "got it" or "send that again", and how the link is opened and closed. A **data-link control (DLC) protocol** is that complete rule book for one link.

**Two real rule books**

This module follows two DLC protocols. **HDLC** is the classic one: bit-oriented, meaning a frame may be any number of bits long, with numbered frames and acknowledgments, so it repairs lost frames itself. **PPP** is byte-oriented, meaning every frame is a whole number of bytes, with no numbering at all, but with login and address setup built in. PPP is what a home **router**, the box that forwards a home's traffic onto the Internet, uses on its one link to its Internet service provider (ISP), the company that sells the connection. Both run on **point-to-point links**, one wire between two stations, and HDLC can also run on multipoint links, one wire shared by several stations.

Chapter 4's Ethernet, the frame format of wired local networks, later reuses the same frame skeleton.

By the end you will read an HDLC control field bit by bit, follow a real HDLC session and a real PPP session frame by frame, and size a PPP frame. HDLC comes first, and its first question is who on the link is allowed to talk.

**On the board:**

*Figure (drawn diagram). Labels: Module 1; flags, stuffing; Module 2; CRC; Module 3; HDLC and PPP; Module 4; shared links; Chapter 4; Ethernet frames.*

#### Who is allowed to talk first?

*Label: HDLC transfer modes · Chapter 3, slide 84 of 198 · teaching slide · id `ch3:who-is-allowed-to-talk-first`*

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

*Label: HDLC frames · Chapter 3, slide 85 of 198 · teaching slide · id `ch3:three-frame-types-one-skeleton`*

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

*Label: Address field · Chapter 3, slide 86 of 198 · teaching slide · id `ch3:why-one-address-is-enough`*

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

*Chapter 3, slide 87 of 198 · quick check · id `ch3:check-hdlc-frame-types-2a0a`*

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

*Label: Control field · Chapter 3, slide 88 of 198 · teaching slide · id `ch3:eight-bits-that-run-the-conversation`*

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

*Label: S-frame codes · Chapter 3, slide 89 of 198 · teaching slide · id `ch3:four-ways-to-say-got-it-or-send-again`*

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

*Chapter 3, slide 90 of 198 · quick check · id `ch3:check-n-r-in-an-rr-51f2`*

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

*Chapter 3, slide 91 of 198 · quick check · id `ch3:check-numbering-wraps-46be`*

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

*Label: Three frames, one phone call · Chapter 3, slide 92 of 198 · teaching slide · id `ch3:u-opens-and-closes-i-talks-s-says-uh-huh`*

The three frame types, the numbers N(S) and N(R), and the four S-frame codes fit together like a phone call. **U-frames** manage the link itself: "Hello, can we talk?", "OK.", and at the end "Bye." Their real names are **SABM**, set asynchronous balanced mode ("let's talk as equals", which starts ABM), **UA**, unnumbered acknowledgment ("OK"), and **DISC**, disconnect ("bye"). **I-frames** are the conversation itself: the data, numbered with N(S), able to carry an acknowledgment in N(R). **S-frames** are the small noises a listener makes without saying anything new: "uh-huh" is RR, "hold on" is RNR, and "say that again" is REJ or SREJ.

Run a call below. Each line you say becomes the real HDLC frame, and the table of the three frame types lights the row the frame belongs to. Try talking before saying hello, or keep talking after "hold on".

Next, a real session: two bank branches whose routers are joined by a **leased line running HDLC**.

**Interactive model (described, since it runs only in the app):** Phone-call model: A says hello (U SABM + UA), next part (I N(S)=0,1,2.. mod 8), bye (U DISC + UA); B says uh-huh (S RR N(R)=next expected), hold on (S RNR, A then blocked until RR), say that again (S REJ N(R)=last part, A goes back to it), my reply (I with B's own N(S) and piggybacked N(R)). Data before hello is refused. The U/I/S table row lights up.

**Remember:** U-frames open and close the call (SABM, UA, DISC). I-frames carry the conversation, the user data. S-frames are the listener saying "uh-huh" (RR), "hold on" (RNR) and "say that again" (REJ, SREJ).

#### Opening the link and sending data

*Label: HDLC in action · Chapter 3, slide 93 of 198 · teaching slide · id `ch3:opening-the-link-and-sending-data`*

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

*Label: HDLC in action · Chapter 3, slide 94 of 198 · teaching slide · id `ch3:an-error-a-reply-and-goodbye`*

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

*Chapter 3, slide 95 of 198 · quick check · id `ch3:check-rej-d777`*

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

*Label: Class question C1 · Chapter 3, slide 96 of 198 · teaching slide · id `ch3:reading-hdlc-frames`*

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

*Label: PPP · Chapter 3, slide 97 of 198 · teaching slide · id `ch3:what-ppp-does-and-what-it-leaves-out`*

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

*Chapter 3, slide 98 of 198 · quick check · id `ch3:check-ppp-services-5ebb`*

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

*Label: PPP frame · Chapter 3, slide 99 of 198 · teaching slide · id `ch3:an-hdlc-style-frame-with-a-protocol-label`*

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

*Label: PPP frame size · Chapter 3, slide 100 of 198 · teaching slide · id `ch3:size-a-ppp-frame`*

The 108-byte count on the PPP frame slide assumed a payload with no flag-like or escape-like bytes. Real payloads can hold them, and every such payload byte that looks like the flag (7E) or like the escape byte (7D) gets one escape byte 7D in front of it, so each one adds exactly one byte to the frame. No other field grows: the flags, address, control, protocol and FCS keep their sizes.

Frame size =: 1 + 1 + 1 + protocol (1 or 2) + payload + escapes + FCS (2 or 4) + 1

The frame below carries a 300-byte IP packet that holds two flag-like bytes and one escape-like byte, with a 2-byte protocol field and a 2-byte FCS. Escapes: 2 + 1 = 3, so the payload on the wire is 300 + 3 = 303 bytes. Frame: 1 + 1 + 1 + 2 + 303 + 2 + 1 = **311 bytes**.

**Interactive model (described, since it runs only in the app):** Static frame strip on the professor's PPP frame format, no controls: Flag 1, Address 1, Control 1, Protocol 2, Payload 300 + 3, FCS 2, Flag 1 = 311 bytes for a 300-byte IP packet holding two 7E (flag-like) bytes and one 7D (escape-like) byte; a magnified payload shows a 7D added in front of each 7E and 7D. Only the payload grows from stuffing. Total = 1+1+1+protocol(1 or 2)+(payload+escapes)+FCS(2 or 4)+1.

**Remember:** Each flag-like (7E) or escape-like (7D) payload byte adds one escape byte; no other field grows. Size = 1 + 1 + 1 + protocol + payload + escapes + FCS + 1.

#### From no wire to surfing, and back

*Label: PPP transition phases · Chapter 3, slide 101 of 198 · teaching slide · id `ch3:from-no-wire-to-surfing-and-back`*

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

*Chapter 3, slide 102 of 198 · quick check · id `ch3:check-no-authentication-ab08`*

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

*Label: PPP multiplexing · Chapter 3, slide 103 of 198 · teaching slide · id `ch3:one-link-many-protocols-one-label`*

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

*Label: PAP versus CHAP · Chapter 3, slide 104 of 198 · teaching slide · id `ch3:sending-the-password-or-proving-you-know-it`*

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

*Chapter 3, slide 105 of 198 · quick check · id `ch3:check-chap-20ce`*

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

*Label: PPP in action · Chapter 3, slide 106 of 198 · teaching slide · id `ch3:agreeing-the-rules-and-logging-in`*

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

*Label: PPP in action · Chapter 3, slide 107 of 198 · teaching slide · id `ch3:getting-an-address-surfing-hanging-up`*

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

*Chapter 3, slide 108 of 198 · quick check · id `ch3:check-protocol-field-a127`*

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

*Label: Multilink PPP · Chapter 3, slide 109 of 198 · teaching slide · id `ch3:one-logical-frame-over-several-channels`*

One protocol-field value, 0x003D, has not appeared in the home router's session. It belongs to **multilink PPP**. Sometimes one point-to-point link is made of **several channels**, separate paths for bits between the same two ends, such as several telephone lines bundled together, and using them all at once is faster than using one. Multilink PPP takes one **logical PPP frame** with a large payload, cuts the payload into fragments, and sends each fragment in its own actual PPP frame, spread across the channels. Those frames carry protocol field **0x003D**, multilink fragment.

In the example below, the payload is cut into four fragments, sent on channel 1, channel 2, channel 1, channel 2. If channel 2 is faster, fragment 2 can arrive before fragment 1, so arrival order is no longer sending order.

Plain PPP has no sequence numbers, and that does not change for ordinary frames. But multilink PPP **needs a sequence number**, carried with each fragment, to show the fragment's position, or the receiver would glue the payload back together in the wrong order.

**On the board:**

The four fragments sent over two channels. It opens with channel 2 1.5 times as fast as channel 1, so the fragments arrive in the order 2, 1, 4, 3. Change how fast channel 2 is, and switch the sequence numbers off to see what the receiver would rebuild.

**Interactive model (described, since it runs only in the app):** Multilink model on the professor's figure: fragments 1-4 ("one ","larg","e pa","yload") on channels 1,2,1,2, each channel sends back to back; slider sets channel 2 speed 0.4, 0.75, 1.25, 1.5 (default), 2.5, 3 times channel 1. Arrival orders: 1,3,2,4 / 1,2,3,4 / 2,1,4,3 / 2,1,4,3 / 2,4,1,3 / 2,4,1,3. Sequence numbers off joins in arrival order (scrambled); on rebuilds "one large payload". Protocol field 0x003D.

**Remember:** Multilink PPP cuts one logical frame into fragments and sends them over several channels, in frames with protocol field 0x003D. Each fragment carries a sequence number so the receiver can put the fragments back in order.

#### Quick check: multilink

*Chapter 3, slide 110 of 198 · quick check · id `ch3:check-multilink-e7e4`*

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

*Label: Class question C2 · Chapter 3, slide 111 of 198 · teaching slide · id `ch3:when-the-login-fails`*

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

*Label: Module 3 in one table · Chapter 3, slide 112 of 198 · teaching slide · id `ch3:hdlc-and-ppp-side-by-side`*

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

*Label: Practice · HDLC and PPP · Chapter 3, slide 113 of 198 · practice launcher · id `ch3:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q3-18.

### 3.4 Random access

#### Sharing one channel with nobody in charge

*Label: Module 4 · Random access · Chapter 3, slide 114 of 198 · teaching slide · id `ch3:sharing-one-channel-with-nobody-in-charge`*

Until now a link has been a line between two stations: one sends, the other receives, and the wire is never contested. Now put many stations on **one shared channel**, such as the single cable of early Ethernet or one radio band. If two of them send at the same moment, their signals add up on the channel and **both frames are destroyed**. Something has to decide who sends when.

This module follows the family of answers in which **nobody is in charge**: every station decides for itself, so the stations compete for the channel. The story has four steps, and each one repairs a weakness of the one before. **ALOHA** simply sends. **CSMA** listens before it sends. **CSMA/CD** keeps listening while it sends, so it can stop a frame that has already collided. **CSMA/CA**, for wireless links, tries to avoid the collisions it cannot hear. Three measures follow the story from start to end: the **vulnerable time**, the window in which another sender would destroy a frame; the **throughput**, the share of the channel that carries frames that survive; and the **backoff**, the random wait before a retry.

The module ends at the door of Chapter 4. Classic Ethernet is one of these protocols, and its 64-byte minimum frame comes from a rule derived near the end of the module: a frame must last at least as long as a signal's round trip across the network.

**Remember:** In random access no station is in charge: each station decides for itself when to send, so the stations compete for one shared channel. ALOHA, CSMA, CSMA/CD and CSMA/CA are the members of the family, each fixing a weakness of the one before.

#### MAC is only needed on shared links

*Label: Recap · Chapter 3, slide 115 of 198 · teaching slide · id `ch3:mac-is-only-needed-on-shared-links`*

Deciding who sends is the job of one half of the data-link layer. The layer has two sublayers. **DLC** (data link control) handles framing, flow control and error control between two nodes, the work of Modules 1 to 3. **MAC** (media access control) decides which station may use the medium at a given moment.

On a **point-to-point** link, such as PPP between a home router and the ISP, there are only two ends, so there is nothing to share and DLC alone is enough. On a **shared (broadcast) link**, the stations must first **decide which station may send, then transfer the data**. That is why the MAC sublayer sits under DLC only on broadcast links.

**On the board:**

*Figure (drawn diagram). Labels: Data link control (DLC); Media access control (MAC); a. Broadcast (shared) link; nothing to share; b. Point-to-point link (PPP).*

**Worked example.**

A phone shares a cellular frequency band with the phones of people a few feet away. Every phone in the room is a station on one broadcast medium, so something has to stop them all transmitting over each other: that something is the phones' MAC sublayer.

**Remember:** A point-to-point link needs only DLC (framing, flow and error control). A broadcast link first uses MAC to decide which station may send, then DLC to transfer the data.

#### Rules for speaking in an assembly

*Label: The multiple-access problem · Chapter 3, slide 116 of 198 · teaching slide · id `ch3:rules-for-speaking-in-an-assembly`*

What goes wrong when two stations on a shared link send at once? The figure below shows it in voltages. A and B each send 8 bits, +1 for a 1 and −1 for a 0, and the cable carries the **sum** of the two signals. Wherever the frames overlap, the cable holds 0 or ±2, values that belong to neither frame, so the receiver cannot read either one. That overlap is a **collision**. In the opening setting both start together and all 8 bit times overlap. If B starts later, the frames separate only once B starts 8 bit times after A, when A's last bit has already passed.

A meeting with one microphone faces the same problem and solves it with rules: **everyone** has the right to speak, **no two** people speak at the same time, **nobody interrupts**, and **nobody monopolizes** the microphone. Stations on a common link, also called a multipoint, shared or broadcast link, need rules of the same kind: a **multiple-access protocol**. It has two goals: **prevent collisions, and handle the ones that happen anyway**. Every such protocol belongs to the MAC sublayer.

**Interactive model (described, since it runs only in the app):** Model: A and B send 8-bit frames as voltages (+1 for 1, -1 for 0); toggles for who talks and a slider for B's start (0 to 10 bit times after A). The cable carries A + B; any overlapping bit time shows 0 or +/-2 and the receiver reads "?", so both frames are lost. Default: both start together, 8 of 8 overlap; at 8 or more bit times apart both arrive cleanly.

**Remember:** A multiple-access protocol has two goals: stop two stations sending at once (prevent collisions), and recover when a collision still happens.

#### Three families of multiple access

*Label: Taxonomy · Chapter 3, slide 117 of 198 · teaching slide · id `ch3:three-families-of-multiple-access`*

Multiple-access protocols come in three families, and they differ in **who decides** which station sends. In **random access**, nobody decides: every station may try, the stations **compete**, and collisions are possible. In **controlled access**, the stations **take turns**, by reservation, by polling or by passing a token. In **channelization**, the channel itself is **split** into pieces, by frequency (FDMA), by time (TDMA) or by code (CDMA), and each station gets its own piece.

The tree below is the professor's taxonomy. For each protocol the figure also draws how its family shares one channel among three stations over time: stations that compete, stations that take turns, or stations that each hold their own piece. Only the random-access family ever produces a collision. This module covers **the first family only**; controlled access and channelization are Module 5.

**Interactive model (described, since it runs only in the app):** The slide's taxonomy tree (random access: ALOHA, CSMA, CSMA/CD, CSMA/CA; controlled: reservation, polling, token passing; channelization: FDMA, TDMA, CDMA) with a button per protocol; each draws how three stations share one channel over time (collisions only in the random-access family).

**Remember:** In random access, stations compete. In controlled access, they take turns. In channelization, the channel is split by frequency, time or code.

#### Contention: nobody is in charge

*Label: Random access · Chapter 3, slide 118 of 198 · teaching slide · id `ch3:contention-nobody-is-in-charge`*

In random access **no station is superior** and none controls another. There is no schedule and no rule for who sends next, so the stations **compete** for the medium. That is why these protocols are also called **contention** methods.

With no coordinator to ask, every station has to settle four questions by itself, and **every random-access protocol is one set of answers to the same four questions**:

**On the board:**

**When** may a station access the medium?

**What** does it do if the medium is busy?

**How** does it learn whether its transmission succeeded or failed?

**What** does it do after an access conflict, a collision?

Each protocol in the module answers these four questions differently. The summary at the end puts the answers side by side.

**Remember:** In random access no station is in charge and there is no schedule. So each protocol must answer four questions: when may a station send, what does it do if the medium is busy, how does it learn whether the frame got through, and what does it do after a collision?

#### From ALOHA to CSMA/CD and CSMA/CA

*Label: The family tree · Chapter 3, slide 119 of 198 · teaching slide · id `ch3:from-aloha-to-csma-cd-and-csma-ca`*

The random-access protocols form one line of descent, and each adds one idea to its parent. **ALOHA** is plain **multiple access** (MA): many stations, one channel, send whenever you like. **CSMA** adds **carrier sense** (CS): listen before you send. From CSMA the line splits in two. **CSMA/CD** adds **collision detection**: it says what to do when a collision is detected, and it is used in **wired LANs**. **CSMA/CA** adds **collision avoidance**: it tries not to collide in the first place, and it is used in wireless LANs.

ALOHA comes first because it gives the simplest possible answers to the four questions.

**On the board:**

*Figure (drawn diagram). Labels: ALOHA; multiple access (MA); CSMA; sense before sending; CSMA/CD; collision detection, wired; CSMA/CA; collision avoidance, wireless.*

**Remember:** ALOHA is plain multiple access (MA). CSMA adds carrier sense (CS). Then CSMA/CD adds collision detection for wired LANs, and CSMA/CA adds collision avoidance for wireless LANs.

#### Quick check: random access

*Chapter 3, slide 120 of 198 · quick check · id `ch3:check-random-access-7be0`*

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

*Label: Pure ALOHA · Chapter 3, slide 121 of 198 · teaching slide · id `ch3:send-whenever-you-have-a-frame`*

ALOHA was built at the **University of Hawaii in 1970** to link computers on different islands by radio. Its answer to "when may a station send?" is as simple as an answer can be: **whenever a station has a frame, it sends it**, without checking whether anyone else is sending.

So frames collide, and a collision is total: **even a 1-bit overlap destroys both frames**, because the receiver gets the sum of two signals and cannot separate them. The figure is the professor's example: four stations send two frames each, eight frames in all. Station 1's second frame and the first frames of stations 2, 3 and 4 all overlap one another, and station 2's second frame overlaps station 4's second frame. That is six frames lost. Only **2 of the 8 survive**: station 1's first frame and station 3's second frame, the only two that touch no other frame.

A sender cannot see the collision, so it learns the result from the receiver: it waits for an **acknowledgment** (ACK). If no ACK arrives before a **time-out**, it assumes its frame was destroyed and sends it again.

**Interactive model (described, since it runs only in the app):** The slide's pure ALOHA figure (4 stations, 8 frames) with draggable frames; survivors are recomputed live (any overlap kills both) and grey bands mark collision durations. Default: 2 of 8 survive (Station 1 first frame, Station 3 last frame).

**Remember:** Pure ALOHA sends a frame as soon as it is ready. Even a 1-bit overlap destroys both frames. If no ACK comes back before the time-out, the station resends.

#### Time-out, then a random wait that keeps growing

*Label: Backoff · Chapter 3, slide 122 of 198 · teaching slide · id `ch3:time-out-then-a-random-wait-that-keeps`*

How long should the sender wait for the ACK? The frame has to reach the farthest station and the ACK has to come back. The time a signal needs to cross the network between the two stations farthest apart is the **maximum propagation time**, **T_p** = distance ÷ signal speed. So the time-out is the round trip, **2 × T_p**.

When the time-out expires with no ACK, the station must not resend at once. The two stations whose frames just collided would both resend after the same fixed wait and collide again, forever, like two people who bump in a doorway, both step back, and both step forward again after exactly one second. If each waits a **random** moment, one of them gets through first. So the station waits a random **backoff time** T_B.

The randomness grows with every failure, which is why the method is called **binary exponential backoff**. After K failed attempts, the station picks a whole number **R at random from 0 to 2^K − 1** and waits T_B = R × T_p. Each failure doubles the range of R, so two unlucky stations become less and less likely to pick the same value. The station gives up when K reaches K_max, usually 15, that is, after 15 failed attempts; every flowchart in the module stops at that same point. (CSMA/CD, later in the module, keeps the same R but multiplies it by the frame time T_fr instead; the reason is given there.)

**Step through** (7 steps):
1. A frame is ready. **K**, the number of failed attempts, starts at 0. The station sends at once: pure ALOHA never checks the channel first.
2. It waits the time-out, **2 × T_p**. No ACK comes back, so it assumes a collision destroyed the frame.
3. K becomes 0 + 1 = **1**. Has K reached K_max = 15? No, so it keeps trying.
4. R is picked from 0 to 2^1 − 1 = 1, so **R is 0 or 1**. Say R = 1: it waits T_B = 1 × T_p, then sends again.
5. Second try, still no ACK before the time-out. K becomes **2**, still not above 15.
6. Now R comes from 0 to 2^2 − 1 = 3, so **0, 1, 2 or 3**: the range has doubled from two values to four. Say R = 2: it waits 2 × T_p.
7. Third try. The ACK arrives before the time-out: **success**. Had K reached K_max = 15, the station would have aborted instead.

**Interactive model (described, since it runs only in the app):** Step-through of the pure ALOHA flowchart: send, wait time-out 2Tp, no ACK, K=K+1, abort when K reaches Kmax (15), else R from 0..2^K-1, wait TB=R×Tp, resend; scenario R=1 then R=2 then success.

**Remember:** Time-out = 2 × Tp, the round trip. After K failed attempts the station picks R at random from 0 to 2^K − 1 and waits TB = R × Tp. It gives up when K reaches Kmax, usually 15.

#### Backoff times with real numbers

*Label: Example · Chapter 3, slide 123 of 198 · teaching slide · id `ch3:backoff-times-with-real-numbers`*

The professor's example puts numbers on the backoff rule. Wireless ALOHA stations are at most **600 km** apart, and signals travel at **3 × 10^8 m/s**. Which backoff times T_B are possible when K = 2?

Propagation time: T_p = 600 km ÷ (3 × 10^8 m/s) = (600 × 10^3 m) ÷ (3 × 10^8 m/s) = 2 × 10^−3 s = **2 ms**

Range of R: K = 2, so R runs from 0 to 2^2 − 1 = 3: R ∈ {0, 1, 2, 3}

Backoff times: T_B = R × 2 ms: 0 × 2, 1 × 2, 2 × 2, 3 × 2 = **{0, 2, 4, 6} ms**

Two stations that collided collide again only if they draw the same R: with four equal choices, 1 time in 2^2 = 4, and after the next failure 1 in 8. Backoff says what a station does after a collision. The next question is when a collision can happen at all, and answering it needs a second time measure.

**Interactive model (described, since it runs only in the app):** Backoff model on the slide example: distance slider (default 600 km at 3e8 m/s, Tp = 2 ms) and K slider (default 2); dots show every TB = R x Tp, R in 0..2^K-1 (K=2: 0, 2, 4, 6 ms); "Two stations pick R" draws R for A and B and says whether they collide again (chance 1 in 2^K).

**Remember:** The possible backoff times are 0, Tp, 2Tp, … up to (2^K − 1) × Tp. With Tp = 2 ms and K = 2, they are 0, 2, 4 and 6 ms.

#### Pure ALOHA: the danger window is 2 × T_fr

*Label: Vulnerable time · Chapter 3, slide 124 of 198 · teaching slide · id `ch3:pure-aloha-the-danger-window-is-2-t-fr`*

So when can a frame be hit? Besides the propagation time T_p, the answer needs the **frame transmission time** **T_fr** is how long a station takes to put all the bits of one frame onto the channel: T_fr = frame size in bits ÷ data rate in bits per second. In ALOHA all frames have the same size, so all take the same T_fr.

The **vulnerable time** is the window in which *another* station starting to send would destroy your frame. In the professor's figure your frame B starts at time t and ends at t + T_fr. If A starts anywhere in the T_fr **before** t, A is still sending when B starts: **A's end collides with B's beginning**. If C starts anywhere **during** B, B is still sending when C starts: **B's end collides with C's beginning**. Both windows count, and each lasts T_fr, so in pure ALOHA the vulnerable time is **2 × T_fr**.

In the figure A starts 0.8 T_fr before t and C starts 0.75 T_fr after t, so both collide with B. In general, a frame touches B exactly when its start lies less than T_fr before or after t.

**Interactive model (described, since it runs only in the app):** The slide's pure ALOHA vulnerable-time figure: B fixed from t to t+Tfr, A and C draggable (defaults t-0.8Tfr and t+0.75Tfr, both colliding). A frame hits B when its start is strictly within Tfr of t, so the vulnerable time is 2 x Tfr; captions read "A's end collides with B's beginning" etc.

**Remember:** Tfr = frame bits / data rate. In pure ALOHA the vulnerable time is 2 × Tfr: no other station may start in the Tfr before your frame starts, or in the Tfr while it is being sent.

#### What a collision-free frame needs

*Label: Example · Chapter 3, slide 125 of 198 · teaching slide · id `ch3:what-a-collision-free-frame-needs`*

The professor's example: a pure ALOHA network sends **200-bit** frames on a shared **200-kbps** channel. What has to be true for a frame to get through?

**Interactive model (described, since it runs only in the app):** Window model on a fixed -10..12 ms axis: frame bits slider (default 200), rate buttons (default 200 kbps), pure/slotted. Tfr = bits/rate (default 1 ms); vulnerable time 2Tfr pure (2 ms), Tfr slotted. Pure: no other station may start in the Tfr before or during the frame.

**Worked example.**

Frame time first, with the rate in bits per second: T_fr = 200 bits ÷ 200,000 bits/s = 0.001 s = **1 ms**.

Vulnerable time = 2 × T_fr = 2 × 1 ms = **2 ms**. So **no other station may start in the 1 ms before this frame starts, nor during the 1 ms while it is being sent**.

**Remember:** Always find Tfr first: frame bits / rate, here 200 bits / 200 kbps = 1 ms. The vulnerable time, and the throughput measures that come later, are all built from Tfr.

#### Only start at the beginning of a slot

*Label: Slotted ALOHA · Chapter 3, slide 126 of 198 · teaching slide · id `ch3:only-start-at-the-beginning-of-a-slot`*

Half of pure ALOHA's vulnerable time of 2 × T_fr (2 ms in that example) lies *before* the frame even starts: a frame could be hit by one that began a moment earlier. Slotted ALOHA removes that half. **Time is divided into slots** of length T_fr, and a station may **send only at the start of a slot**. A frame that becomes ready in the middle of a slot waits for the next one.

Think of a metro train that leaves only at fixed times. Nobody can jump on halfway through a departure; trouble comes only when two people pick the **same train**. Likewise, **collisions still happen when two stations pick the same slot**, but a frame can no longer be hit halfway through. After a collision, a slotted station backs off with the same binary exponential backoff as pure ALOHA, and its retry, like every frame, starts at a slot boundary.

The figure is the professor's slotted version of the eight frames. Two of the slots are chosen by two stations each, so those four frames collide; the other four frames sit alone in their slots and survive. That is **4 of 8**, against 2 of 8 for pure ALOHA.

**Interactive model (described, since it runs only in the app):** The slide's slotted ALOHA figure (4 stations, 8 frames, 6 slots) with frames draggable into whole slots; survivors recomputed live. Default: 4 of 8 survive (slot 2 has Stations 2 and 3, slot 3 has Stations 1 and 4).

**Remember:** In slotted ALOHA a station may start only at the beginning of a slot. Two stations that pick the same slot still collide, but a frame can no longer be hit halfway through.

#### Slotted ALOHA: the window shrinks to T_fr

*Label: Vulnerable time · Chapter 3, slide 127 of 198 · teaching slide · id `ch3:slotted-aloha-the-window-shrinks-to-t-fr`*

Your frame B starts at a slot boundary t. Who can still hit it? Nobody can start halfway through B's slot. A, who started in the slot before, finished exactly at t. The only danger is a station like C whose frame became ready during the previous slot, between t − T_fr and t: C must wait for the next boundary, which is t, so C starts together with B and the two collide.

So the slotted ALOHA vulnerable time is **T_fr, half of pure ALOHA's 2 × T_fr**. In the figure C's frame becomes ready 0.5 T_fr before t, so it lands in B's slot. In general, a frame that becomes ready anywhere in the T_fr before t collides with B; one ready earlier goes into the slot before.

**Interactive model (described, since it runs only in the app):** The slide's slotted ALOHA vulnerable-time figure: A in the slot before t, B in the slot from t; slider/drag for when C's frame becomes ready (default t-0.5Tfr). C starts at the next slot boundary; ready in (t-Tfr, t] means it lands in B's slot and B collides with C. Vulnerable time Tfr.

**Worked example.**

Because a frame fills exactly one slot, **a slot delivers a frame only when exactly one station sends in it**. Suppose only two stations are active, and in each slot A sends with probability 0.5 and B, independently, with probability 0.1.

A's frame gets through when A sends and B stays silent: 0.5 × (1 − 0.1) = 0.5 × 0.9 = **0.45**. B's frame gets through when B sends and A stays silent: 0.1 × (1 − 0.5) = 0.1 × 0.5 = **0.05**. The two cases never happen in the same slot, so they add: the slot carries a frame 0.45 + 0.05 = **0.5** of the time. That count, successful frames per slot, is the throughput that the rest of the ALOHA story measures.

**Remember:** The slotted ALOHA vulnerable time is Tfr, half of the pure ALOHA window of 2 × Tfr. A slot succeeds only when exactly one station sends in it.

#### Vulnerable time, pure and slotted

*Label: Class activity D1 · Chapter 3, slide 128 of 198 · teaching slide · id `ch3:vulnerable-time-of-1000-bit-frames`*

**Class activity D1.**

Stations in an ALOHA network send frames of **1000 bits** at **1 Mbps**. What is the vulnerable time for this network with pure ALOHA, and with slotted ALOHA?

Both answers grow from one number, the frame time T_fr, so it comes first. 1 Mbps is 1,000,000 bits per second.

**On the board:**

Frame time: T_fr = 1000 bits ÷ 1,000,000 bits/s = 0.001 s = **1 ms**

Pure ALOHA: 2 × T_fr = 2 × 1 ms = **2 ms**

Slotted ALOHA: T_fr = **1 ms**, half of the pure window

A common slip is to halve once more and give 0.5 ms for slotted ALOHA. Slots halve the **pure** window of 2 × T_fr; the slotted window is T_fr itself.

**Remember:** Find Tfr = frame bits / data rate first. Pure ALOHA's vulnerable time is 2 × Tfr; slotted ALOHA's is Tfr.

#### Quick check: vulnerable time

*Chapter 3, slide 129 of 198 · quick check · id `ch3:check-vulnerable-time-2c5a`*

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

*Label: Throughput · Chapter 3, slide 130 of 198 · teaching slide · id `ch3:how-much-of-the-channel-does-useful-work`*

The vulnerable time says when a frame is at risk. The next question is how much of the channel's time ends up carrying frames that survive. Two numbers describe it, both counted per frame time T_fr:

G, offered load: average number of frames the stations **try** to send per T_fr, new frames and retransmissions together

S, throughput: average number of frames per T_fr that **get through**

At most one frame fits in one T_fr, so S is also the fraction of the channel's capacity doing useful work: S = 0.184 means 18.4% of the channel. G can be larger than 1; S never can.

Pure ALOHA: S = G × e^(−2G)

Slotted ALOHA: S = G × e^(−G)

Each formula has a best load. With too few attempts the channel sits idle; with too many, almost everything collides. Pure ALOHA peaks at G = ½: S = ½ × e^−1 = 0.5 × 0.368 = **0.184 at G = ½**. Slotted ALOHA peaks at G = 1: S = 1 × e^−1 = **0.368 at G = 1**. The curves below show both shapes; in both, S rises, peaks and falls as G grows. The reason for the formulas follows, with a check on random traffic.

**Interactive model (described, since it runs only in the app):** Plot of S = G e^-2G (pure) and S = G e^-G (slotted) with a G slider; peaks 0.184 at G=1/2 and 0.368 at G=1.

**Remember:** Pure ALOHA throughput is S = G·e^(−2G), which peaks at 0.184 when G = ½. Slotted ALOHA throughput is S = G·e^(−G), which peaks at 0.368 when G = 1.

#### Watch the formula come true

*Label: ALOHA lab · Chapter 3, slide 131 of 198 · teaching slide · id `ch3:watch-the-formula-come-true`*

Where do the two formulas come from? Each survivor is a frame that nobody else hit during its vulnerable time.

**Why S = G × e^(−2G).**

A pure ALOHA frame survives only if no other frame starts in its vulnerable time of 2 × T_fr. With G starts per T_fr on average, 2G starts are expected in a window of 2 × T_fr, and probability theory gives the chance that none at all happens as e^(−2G) (the module uses this result without proving it). So of the G frames offered per T_fr, a fraction e^(−2G) survives: **S = G × e^(−2G)**. Slotted ALOHA's window is only T_fr, in which G starts are expected, so **S = G × e^(−G)**.

That probability result is taken on trust, so the figure checks it by brute force. It sends frames at random moments, with an average of G frames per T_fr, colours the frames that collide red and the survivors green, and counts the survivors.

Each version runs at its best load: pure ALOHA at G = ½ and slotted ALOHA at G = 1. Each panel draws a 20-frame-time stretch of traffic, where luck decides a lot; beside it is the measured S over 3000 frame times, where luck evens out and the count lands on the formula's 0.184 and 0.368. So S is nothing more mysterious than **the share of frame times that carry a surviving frame**.

**Interactive model (described, since it runs only in the app):** Static figure, two small multiples, no controls: a seeded random-traffic sample over 20 frame times for pure ALOHA at G = 1/2 and slotted ALOHA at G = 1 (green frames get through, red collide), with the measured S over 3000 frame times next to the formula: pure G e^-2G = 0.184, slotted G e^-G = 0.368 (the peaks). Point: random traffic lands on the formula.

#### Pure ALOHA throughput in frames per second

*Label: Example · Chapter 3, slide 132 of 198 · teaching slide · id `ch3:pure-aloha-throughput-in-frames-per-second`*

The professor turns S into frames on the 200-bit, 200-kbps channel from before, where T_fr = 1 ms. A 1-ms frame time means the channel could carry at most 1 ÷ 0.001 s = 1000 frames per second. How many frames survive when the stations offer 1000, 500 or 250 frames per second?

Three steps for each load. **G** = frames offered per second × T_fr, because G counts frames per frame time. **S** = G × e^(−2G). **Frames that survive** = S × frames offered.

**On the board:**

| Frames/s offered | G = offered × 0.001 s | S = G × e^(−2G) | Frames that survive = S × offered |
|---|---|---|---|
| 1000 | 1000 × 0.001 = 1 | 1 × e^−2 = 0.135 | 0.135 × 1000 = 135 |
| **500** | **500 × 0.001 = ½** | **½ × e^−1 = 0.184** | **0.184 × 500 = 92** |
| 250 | 250 × 0.001 = ¼ | ¼ × e^(−½) = 0.25 × 0.607 = 0.152 | 0.152 × 250 = 38 |

**Interactive model (described, since it runs only in the app):** Model under the slide table: offered frames/s slider (default 500) on the 200-bit, 200-kbps channel (Tfr 1 ms): G = offered x 1 ms, S = G e^-2G, survivors = S x offered (slide method: 1000 gives 135, 500 gives 92, 250 gives 38); 10x10 grid shows round(100 S) survivors per 100 offered and the matching table row highlights.

**Worked example.**

The middle row is pure ALOHA's best load: S reaches its peak of **0.184**, and the table gives 92 surviving frames.

**Which rule answers which question.**

**"The stations offer N frames per second; how many survive?"** (the tables on these slides): survivors = S × N. This is the rule the professor and the textbook use, and the one to write.

**"What is the maximum number of frames per second the channel can deliver?"** (class activity D3): S_max × capacity, where the capacity is the number of frames that fit in one second, 1 ÷ T_fr.

Keep each rule to its own question type: they are two conventions, and they give different numbers for the same channel.

**Remember:** G = offered frames per second × Tfr. Frames that survive = S × frames offered (the professor's table). Maximum frames per second = Smax × capacity in frames per second.

#### Changing the load

*Label: Class activity D2 · Chapter 3, slide 133 of 198 · teaching slide · id `ch3:moving-the-load-away-from-one-half`*

**Class activity D2.**

A pure ALOHA network runs at **G = ½**. What happens to the throughput if G rises to **1**? If it falls to **¼**?

A. Rises in both cases B. Falls in both cases C. Rises, then falls D. Falls, then rises

Put each load into S = G × e^(−2G) and compare:

**On the board:**

G = ½ (now): S = ½ × e^−1 = 0.5 × 0.368 = **0.184**, the maximum

G = 1: S = 1 × e^−2 = **0.135**: too many frames, more collisions

G = ¼: S = ¼ × e^(−½) = 0.25 × 0.607 = **0.152**: too few frames, the channel sits idle

**Worked example.**

Both new values are below 0.184, so the answer is **B, the throughput falls in both cases**. It is tempting to think that more offered load always means more throughput. It does not: G = ½ is already pure ALOHA's peak, so moving G away from it in either direction lowers S, for two different reasons.

**Remember:** At G = ½ pure ALOHA is at its peak (0.184). Raising G to 1 gives 0.135 (collisions); lowering it to ¼ gives 0.152 (idle channel).

#### Same channel, two versions

*Label: Pure versus slotted · Chapter 3, slide 134 of 198 · teaching slide · id `ch3:same-channel-two-versions`*

The professor puts pure and slotted ALOHA side by side on the same 200-bit, 200-kbps channel. The pure columns are the ones just worked out. The slotted columns use S = G × e^(−G): at G = 1, 1 × e^−1 = 0.368 and 0.368 × 1000 = 368; at G = ½, 0.5 × e^(−½) = 0.5 × 0.607 = 0.303 and 0.303 × 500 = 151.6, which the table prints as 151; at G = ¼, 0.25 × e^(−¼) = 0.25 × 0.779 = 0.195 and 0.195 × 250 = 48.7, printed as 49.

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

**Worked example.**

Slotted ALOHA wins in every row, and the gap widens as the load rises: 49 against 38 at 250 frames per second, 151 against 92 at 500, 368 against 135 at 1000. The peaks show why. Halving the vulnerable time turns pure ALOHA's best, ½ × e^−1, into slotted ALOHA's best, 1 × e^−1: **exactly twice as much**, 0.184 becoming 0.368.

**Remember:** Halving the vulnerable time doubles the best throughput: 18.4% becomes 36.8%.

#### How many frames get through?

*Label: Class activity D3 · Chapter 3, slide 135 of 198 · teaching slide · id `ch3:most-frames-a-10-mbps-channel-delivers`*

**Class activity D3.**

A pure ALOHA network has a data rate of **10 Mbps**. What is the maximum number of **1000-bit** frames per second it can deliver successfully? What if it were slotted ALOHA?

The question asks for a **maximum**, so it uses the second rule for frames per second: S_max × the channel's capacity. The capacity comes first.

**On the board:**

Frame time: T_fr = 1000 bits ÷ 10,000,000 bits/s = 0.0001 s = **100 µs**

Capacity: 1 ÷ 0.0001 s = **10,000 frames/s** fit on the channel

Pure ALOHA: S_max = 0.184: 0.184 × 10,000 = **1840 frames/s**

Slotted ALOHA: S_max = 0.368: 0.368 × 10,000 = **3680 frames/s**

**Worked example.**

10,000 frames per second is what the channel could carry if the stations took perfect turns; random access delivers at most 18.4% or 36.8% of it. That ceiling is the price of sending blind, and it is the weakness the next protocol attacks.

**Remember:** Maximum successful frames per second = Smax × capacity: 0.184 × 10,000 = 1840 for pure ALOHA and 0.368 × 10,000 = 3680 for slotted ALOHA on a 10-Mbps channel with 1000-bit frames.

#### Quick check: ALOHA throughput

*Chapter 3, slide 136 of 198 · quick check · id `ch3:check-aloha-throughput-02dc`*

**Question:** Slotted ALOHA reaches its **maximum** throughput when G is:

- **A.** ½
- **B.** 1  (correct)
- **C.** 2
- **D.** 0.368

**Answer:** B. 1

**Why:** S = G·e^(−G) peaks at **G = 1**, one attempt per slot on average, giving S = e^−1 = 0.368.

**Why not the others:**
- A: G = ½ is where **pure** ALOHA peaks.
- C: At G = 2 there are too many collisions: S = 2e^−2 ≈ 0.27.
- D: 0.368 is the maximum **S**, not the G that produces it.

**Hint:** One frame per slot on average sounds about right, doesn't it?

*Source: Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 17*

#### Listen before you talk

*Label: CSMA · Chapter 3, slide 137 of 198 · teaching slide · id `ch3:listen-before-you-talk`*

Both ALOHA versions send blind: a station transmits without checking whether the channel is in use, and at best 36.8% of the channel carries surviving frames. **CSMA** (carrier sense multiple access) fixes the obvious part: **listen to the medium before sending**, and do not start while someone else is talking. It is called "sense before transmit" or "listen before talk", which is what people do on a group call.

Listening reduces collisions, but it **cannot eliminate them**, because of **propagation delay**: a station may sense the channel idle only because the first bit from another station has not reached it yet.

The figure puts numbers on it. B starts a 10-µs frame at time 0, and C sits T_p = 5 µs away. Consider the moment C wants to send. Before 5 µs, B's first bit has not arrived, so C hears silence, sends, and collides. From 5 to 15 µs, C hears B and waits. After 15 µs, B's last bit (sent at 10 µs, arriving 5 µs later) has passed, and C sends safely. Under ALOHA, which never listens, C would collide at any moment before 15 µs; the figure can draw both protocols.

**Interactive model (described, since it runs only in the app):** Model: B starts a 10 us frame at 0, C is Tp = 5 us away; slider for when C wants to send (default 2 us) and CSMA/ALOHA toggle. CSMA: before 5 us C hears idle and collides, 5 to 15 us it hears busy and waits, after 15 us it sends safely. ALOHA: collides anywhere before 15 us.

**Remember:** CSMA listens to the medium before sending. It can still collide, because another station's first bit may not have reached it yet (propagation delay).

#### Two stations, both sure the line is free

*Label: Why CSMA still collides · Chapter 3, slide 138 of 198 · teaching slide · id `ch3:two-stations-both-sure-the-line-is-free`*

The professor shows the hole with a **space-time diagram**, the picture the rest of the module uses. Stations sit along the top, at their places on the cable. Time runs **down** the page. A signal leaves a station and spreads both ways along the cable, so its leading edge is a slanted line: the farther a point is from the sender, the later the signal reaches it.

**Step through** (4 steps):
1. **t_1:** B senses the channel, finds it idle, and starts sending. Its first bit spreads out in both directions.
2. **t_2:** C senses the channel. B's first bit is still on its way and has not reached C, so C hears **idle** and starts sending too.
3. The two signals meet on the cable: **collision**. Every point past the meeting carries both signals added together, so **both frames are destroyed**.
4. Plain CSMA has no rule for what happens next. Both stations keep sending their whole frames into a channel that already carries garbage. CSMA/CD, later in the module, stops that waste.

**Interactive model (described, since it runs only in the app):** Step-through space-time diagram: B senses idle and sends at t1, C senses idle at t2 before B's bit arrives, signals collide, plain CSMA keeps sending.

**Remember:** A station senses idle until the other station's first bit physically arrives, so two stations can both start on a channel they each believe is free.

#### CSMA: the danger window is T_p

*Label: Vulnerable time · Chapter 3, slide 139 of 198 · teaching slide · id `ch3:csma-the-danger-window-is-t-p`*

When A starts sending, its first bit needs time to spread along the cable. Every station it has not reached yet still senses idle and might start. Once the first bit reaches the far end, **every station hears A** and holds off.

So the CSMA vulnerable time is the time the first bit needs to cross the whole medium: **T_p, the maximum propagation time**. In the figure, B sits a quarter of the way along the cable, C at 0.6 of the way, and D at the far end; each turns busy when A's first bit reaches it, B at 0.25 T_p, C at 0.6 T_p and D at T_p.

Compare the ALOHA windows, 2 × T_fr and T_fr: they were measured in frame times. The CSMA window is a propagation time, usually much shorter than a frame time on a LAN.

**Interactive model (described, since it runs only in the app):** Slider of time since A started (in Tp units); stations B (0.25), C (0.6), D (1.0) turn busy when A's first bit reaches them; vulnerable time is Tp.

**Remember:** CSMA vulnerable time = Tp, the maximum propagation time: after it, every station hears the sender.

#### Follow one frame down the wire

*Label: Class activity D4 · Chapter 3, slide 140 of 198 · teaching slide · id `ch3:follow-one-frame-down-the-wire`*

**Class activity D4.**

Propagation delay **T_p = 5 µs**; frame transmission time **T_fr = 10 µs**. The first bit reaches the destination after ____ µs. The last bit arrives ____ µs after the first bit. The medium carries part of this frame for ____ µs in total.

Follow the two ends of the frame; the sender starts at 0. The second blank counts **from the first bit**, not from the start.

**On the board:**

First bit: leaves at 0, travels T_p: arrives at **5 µs**

Last bit: leaves at T_fr = 10 µs, arrives at 10 + 5 = 15 µs: 15 − 5 = **10 µs after the first bit**

Medium in use: first bit out (0) to last bit in (15): T_fr + T_p = **15 µs**

The textbook calls the 15 µs the time the frame is "vulnerable to collision": some part of it is on the medium and could be hit. That differs from the CSMA vulnerable time T_p, the window in which another station can still **start** without having heard the frame.

**Interactive model (described, since it runs only in the app):** D4 figure on the activity's own values, Tp = 5 us and Tfr = 10 us (no sliders): Play and a time scrubber only; the frame stretches along the cable. First bit arrives at Tp = 5, last bit Tfr = 10 after the first (at 15), medium busy Tfr + Tp = 15 us. Other values: DL.frame_follow.

**Remember:** First bit arrives after Tp. Last bit arrives Tfr after the first. The medium carries the frame for Tfr + Tp.

#### Quick check: CSMA

*Chapter 3, slide 141 of 198 · quick check · id `ch3:check-csma-b74c`*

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

*Label: Persistence methods · Chapter 3, slide 142 of 198 · teaching slide · id `ch3:the-channel-is-busy-now-what`*

Carrier sense tells a station whether the channel is busy. It does not say what to do with that answer, and it raises two new questions: what should a station do while the channel is **busy**, and what should it do the moment the channel turns **idle**? The three answers are the **persistence methods**.

Picture three people waiting outside a meeting room. The **1-persistent** one stands with a hand on the handle and walks in the instant the door opens. The **nonpersistent** one goes away for a random amount of time and checks again later. The **p-persistent** one waits at the door too, but when it opens, **flips a weighted coin**: goes in with probability p, otherwise waits a moment and looks again.

**On the board:**

*Figure (drawn diagram). Labels: a. 1-persistent; busy; transmit at once; continuously sense; b. Nonpersistent; sense; wait; wait (random); idle: transmit; idle, wasted; c. p-persistent; R > p:; wait a slot; R ≤ p: transmit; slot boundaries.*

**Remember:** A 1-persistent station sends the instant the channel goes idle. A nonpersistent station that finds it busy waits a random time and senses again. A p-persistent station that finds it idle sends with probability p, otherwise it waits one slot and senses again.

#### The three rules, step by step

*Label: Persistence methods · Chapter 3, slide 143 of 198 · teaching slide · id `ch3:the-three-rules-step-by-step`*

Each persistence method is a small loop that the station repeats until it sends. In these loops a **slot** is a short wait as long as the maximum propagation time T_p, the time a signal needs to cross the network.

**Three different slots.** In slotted ALOHA a slot is one frame time, T_fr. In p-persistent CSMA a slot is one propagation time, T_p. In CSMA/CA, at the end of the module, a contention-window slot is a fixed short time set by the wireless standard. The word is the same; the length depends on the protocol.

**On the board:**

**1-persistent.**

**Busy:** keep sensing, continuously.

**Idle:** send **at once** (with probability 1).

**Nonpersistent.**

**Busy:** wait a **random** time, then sense again.

**Idle:** send at once.

**p-persistent.**

**Busy:** keep sensing.

**Idle:** pick a random number R between 0 and 1. If R ≤ p, send. Otherwise wait **one slot** and sense again.

**Busy in that next slot:** back off **as if a collision had occurred**: add 1 to K and wait a binary exponential backoff, R × the backoff unit with R from 0 to 2^K − 1, before starting over. In CSMA/CD, the protocol these methods are used in, that unit is T_fr.

**Worked example.**

With p = 0.2, a station that finds the channel idle sends in that slot only 20% of the time; the other 80% of the time it waits one slot and looks again. If five stations are waiting when the channel goes idle, on average 5 × 0.2 = **1** of them sends in the first slot, instead of all five at once, as under 1-persistent.

**Remember:** Only nonpersistent waits a random time when the channel is busy. Only p-persistent hesitates when the channel is idle.

#### Which method when

*Label: Comparing · Chapter 3, slide 144 of 198 · teaching slide · id `ch3:which-method-when`*

Each method buys something and pays for it. **1-persistent** never leaves the channel idle when someone has a frame, but whenever two stations were waiting, both pounce the moment the channel frees up and collide. **Nonpersistent** rarely collides, because the waiting stations come back at scattered random times, but the medium sits idle while they are away. **p-persistent combines the advantages of the other two**: by sending with probability p, it spreads the waiting stations out without leaving the channel idle for long.

**On the board:**

| Method | Channel busy | Channel idle | Collision chance | Efficiency |
|---|---|---|---|---|
| **1-persistent** | Keep sensing | Send at once | Highest | High, used by Ethernet |
| **Nonpersistent** | Wait random time, sense again | Send at once | Low | Lower: medium left idle |
| **p-persistent** | Wait for the next slot | Send with probability p | Reduced | Good, best of both |

The slide's table says "wait for the next slot" for p-persistent when the channel is busy. The flow diagram and the textbook keep sensing instead; the one-slot wait comes only after an idle slot that the station did not take (R > p). In a written answer give the flow-diagram version: while busy, keep sensing; when idle, send with probability p, otherwise wait one slot and sense again.

**Interactive model (described, since it runs only in the app):** Static figure: the professor's comparison table from slide 31 (Method, Channel busy, Channel idle, Collision chance, Efficiency) for 1-persistent (keep sensing; send at once; highest; high, used by Ethernet), nonpersistent (wait random time, sense again; send at once; low; lower, medium left idle) and p-persistent (wait for the next slot; send with probability p; reduced; good, best of both), the p-persistent row marked. Caption: p-persistent combines the advantages of the other two. No controls. DL.p_persistent computes collision chances for given n and p.

**Remember:** 1-persistent never leaves the channel idle but has the most collisions. Nonpersistent has the fewest collisions but leaves the channel idle the most. p-persistent sits in between and combines the advantages of both.

#### Who wins as the load grows

*Label: Throughput comparison · Chapter 3, slide 145 of 198 · teaching slide · id `ch3:who-wins-as-the-load-grows`*

The professor's chart puts every protocol so far on one graph of throughput S against offered load G. The two ALOHA curves are the ones already computed, peaking at 0.184 and 0.368. The CSMA curves sit far higher, because carrier sense stops most collisions before they start.

The CSMA curves have no formula in this module; their values are read off the chart. Read the shapes from left to right. The methods that pounce, 1-persistent (best about 0.54 near G = 1) and 0.5-persistent (best about 0.70 near G = 1.5), **fall** under heavy load, because more stations pounce at once. 0.1-persistent lasts longer, peaking near 0.9 around G = 2.5, but it too drops, to about 0.67 at G = 9. Only the two most cautious methods are still at or near their best at G = 9: nonpersistent around 0.9, and 0.01-persistent around 0.99, flat from G = 3 onwards. Caution costs a little at light load and **pays off under heavy load**.

Every one of these curves still assumes that a frame which collides is sent to its end. The next protocol stops that waste.

**Interactive model (described, since it runs only in the app):** The slide's throughput comparison chart with a G slider (0..9, default 1) and a ranked list at that G. ALOHA exact (pure 0.184 at G=1/2, slotted 0.368 at G=1); CSMA curves traced from the slide figure, about +/-0.02: 1-persistent peaks ~0.54 near G=1, 0.5-persistent ~0.70 at 1.5, 0.1-persistent ~0.91 at 2.5 and ~0.67 at 9, nonpersistent ~0.90 at 9, 0.01-persistent ~0.99 from G=3.

**Remember:** Under heavy load the cautious methods, nonpersistent and 0.01-persistent, keep the highest throughput. Pure ALOHA has the lowest throughput at every load.

#### Quick check: persistence

*Chapter 3, slide 146 of 198 · quick check · id `ch3:check-persistence-25f5`*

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

*Label: CSMA/CD · Chapter 3, slide 147 of 198 · teaching slide · id `ch3:keep-listening-while-you-send`*

Plain CSMA says nothing about what to do **after** a collision, so both stations keep sending frames that are already destroyed. **CSMA/CD** (carrier sense multiple access with collision detection) adds one rule: **keep monitoring the medium while you send**.

People in a group conversation do the same. They keep listening while they speak, and if someone else starts at the same moment, they stop mid-sentence, say sorry, wait a moment and try again. In CSMA/CD terms: if no collision is detected, the transmission is complete. If a collision is detected, the station **stops**, sends a short **jamming signal** so that every station learns of the collision, **backs off** a random time, and resends.

For this to work, **transmitting and receiving are continuous and simultaneous**: the station hears the medium during every bit it sends.

**Remember:** In CSMA/CD a station keeps listening while it sends. If it detects a collision, it stops, sends a jamming signal, backs off, and resends.

#### Who finds out, and when

*Label: Collision of the first bits · Chapter 3, slide 148 of 198 · teaching slide · id `ch3:who-finds-out-and-when`*

When exactly does each station find out? A station **detects** a collision the moment the other station's **first bit** reaches it, because from then on it hears a signal that is not its own. The professor's figure marks four moments, t_1 to t_4; the steps below give them numbers. A and C are T_p = **15 µs** apart; A starts at t_1 = 0 and C at t_2 = 10 µs.

**Step through** (4 steps):
1. **t_1 = 0:** A senses idle and starts. Its first bit heads toward C and will arrive at 0 + 15 = 15 µs.
2. **t_2 = 10 µs:** C senses idle, because A's first bit only reaches C at 15 µs. C starts sending.
3. **t_3 = t_1 + T_p = 0 + 15 = 15 µs:** A's first bit reaches C. C hears a signal that is not its own, **detects the collision and aborts**. C sent for t_3 − t_2 = 15 − 10 = **5 µs**.
4. **t_4 = t_2 + T_p = 10 + 15 = 25 µs:** C's first bit reaches A. A detects and aborts. A sent for t_4 − t_1 = 25 − 0 = **25 µs**. Each sender learns at **the moment the other's first bit arrives**.

**Interactive model (described, since it runs only in the app):** Step-through: A and C Tp=15 µs apart, A starts 0, C at 10; C detects at 15 and aborts (sent 5 µs), A detects at 25 and aborts (sent 25 µs).

**Remember:** Each station detects the collision when the other station's first bit reaches it. C detects at t3 = t1 + Tp (15 µs), and A detects at t4 = t2 + Tp (25 µs).

#### Collision detection cuts the waste short

*Label: Collision and abortion · Chapter 3, slide 149 of 198 · teaching slide · id `ch3:collision-detection-cuts-the-waste-short`*

What does the early stop buy? Take the same two stations with 60-µs frames. Without collision detection both send their whole frames after the collision: C's frame runs from 10 to 70 µs, and its last bit reaches A at 70 + 15 = 85 µs, so the cable carries dead signal until **85 µs**. With CSMA/CD, C stops at 15 µs and A at 25 µs, so only **part of A's frame** and **part of C's frame** ever go out. A's last bit reaches C at 25 + 15 = 40 µs, and the cable is clear by **40 µs**, less than half the time.

The figure draws both cases. The shaded bands are the time the cable spends carrying each frame; with collision detection **the dead frames are cut short** and the channel is free again much sooner.

**Interactive model (described, since it runs only in the app):** Toggle collision detection on the same A/C collision: with CD the channel clears by about 40 µs, without CD dead signal lasts until 85 µs.

**Remember:** With CD, each station stops the moment it detects, so a collision wastes much less channel time: here 40 µs instead of 85 µs.

#### Quick check: CSMA/CD

*Chapter 3, slide 150 of 198 · quick check · id `ch3:check-csma-cd-2701`*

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

*Label: Bits on the cable · Chapter 3, slide 151 of 198 · teaching slide · id `ch3:picture-the-frame-as-a-snake-on-the-wire`*

CSMA/CD's detection rule hides a catch: a station hears a collision only while it is still sending. Whether it is still sending depends on how long a frame is compared with the cable, so before facing the catch, a picture makes that comparison easy. Bits do not jump from end to end; they travel along the cable at the propagation speed V, one behind another. At a data rate of R bits per second, each bit takes 1/R seconds to send, and in that time the bit before it moves V/R meters along the cable. So a frame on the wire is a "snake" of bits, each V/R meters long. The textbook uses three quantities for the picture:

Bits per meter: n_(b/m) = R ÷ V

Bit length of the medium: L_b = L_m × R ÷ V, the bits a cable L_m meters long holds at once

Frames in the medium: a = T_p ÷ T_fr = L_b ÷ F_b, for a frame of F_b bits

**Why the two forms of a agree.**

T_p = L_m ÷ V and T_fr = F_b ÷ R. Dividing, T_p ÷ T_fr = (L_m ÷ V) ÷ (F_b ÷ R) = (L_m × R ÷ V) ÷ F_b, and L_m × R ÷ V is L_b. So a is one ratio measured twice: once in time, once in bits.

**Interactive model (described, since it runs only in the app):** Bits-on-the-cable calculator (bits per meter = R/V, cable bit length, frame length in meters vs round trip). Example values: 100 Mbps gives 0.5 bit per meter, 200 m holds 100 bits; 1 Gbps on 50 m holds 250 bits.

**Worked example.**

At **100 Mbps** with V = 2 × 10^8 m/s: n_(b/m) = 10^8 ÷ (2 × 10^8) = **0.5 bit per meter**, so each bit is 2 m long. A **200 m** cable holds L_b = 200 × 0.5 = **100 bits**. Checked through time: T_p = 200 ÷ (2 × 10^8) = 1 µs, and 1 µs at 100 Mbps is 100 bits.

**Remember:** Each meter of cable holds R / V bits, so a cable Lm meters long holds Lb = Lm × R / V bits. a = Tp / Tfr = Lb / Fb. At 100 Mbps, a 200 m cable holds 100 bits.

#### T_fr ≥ 2 × T_p: where Ethernet's 64 bytes come from

*Label: Minimum frame size · Chapter 3, slide 152 of 198 · teaching slide · id `ch3:t-fr-2-t-p-where-ethernets-64-bytes-come`*

Now the catch itself. A CSMA/CD station detects a collision only **while it is still transmitting**. Once its last bit, the tail of the snake, is out, it stops listening and assumes success. So the sender must still be sending when the news of a collision gets back to it.

How long can the news take? If the frames meet at a point the sender's signal reaches t seconds after it starts, the other station's signal needs another t to travel back from that point, so the sender hears the collision 2t after it started. The worst case is a collision at the far end. A starts; B, at the far end, starts just before A's first bit arrives, almost T_p later; the collision happens right next to B; and B's signal then needs another T_p to travel back to A. A hears it almost **2 × T_p** after it started, so:

Rule: **T_fr ≥ 2 × T_p**, and so the minimum frame = 2 × T_p × data rate

A frame that only outlasts one T_p is not enough: that is the time for A's own first bit to reach B, and the news still has to come back. In the snake picture, the frame must be at least twice as long as the cable's bit length.

**Interactive model (described, since it runs only in the app):** Minimum frame model: rate buttons (default 10 Mbps), max Tp slider (default 25.6 us), frame size slider (default 64 bytes). Bars compare the round trip 2Tp (51.2 us) with Tfr = F/R; Fmin = 2 x Tp x R = 512 bits = 64 bytes; a smaller frame shows the red gap where A has stopped listening.

**Worked example.**

Standard Ethernet: **10 Mbps**, maximum T_p = **25.6 µs**.

T_fr = 2 × 25.6 µs = **51.2 µs**. Bits = 10,000,000 bits/s × 0.0000512 s = **512 bits**, and 512 ÷ 8 = **64 bytes**.

That is exactly Ethernet's minimum frame of 64 bytes in Chapter 4. It is not an arbitrary number: it is the round trip of the longest allowed network, counted in bits.

**Remember:** A frame must last at least one round trip, Tfr ≥ 2 × Tp, so the sender is still sending when news of a collision returns. The minimum frame is 2 × Tp × rate, which for 10 Mbps Ethernet is 512 bits = 64 bytes.

#### Can every collision be detected?

*Label: Class activity D5 · Chapter 3, slide 153 of 198 · teaching slide · id `ch3:can-every-collision-be-detected`*

**Class activity D5.**

a. T_p = **3 µs** and T_fr = **5 µs** in a CSMA/CD network. Can a collision always be detected?

b. A 10-Mbps CSMA/CD network needs a minimum frame of **512 bits**. Keeping the network size fixed, what is the minimum frame at 100 Mbps, 1 Gbps and 10 Gbps?

**a. Compare the frame with the round trip**

The rule needs T_fr ≥ 2 × T_p = 2 × 3 = **6 µs**, but the frame lasts only 5 µs. So **no**: if the other station starts just before 3 µs at the far end, its first bit reaches the sender just before 6 µs, and the sender stopped listening at 5 µs. A collision near the sender is still detected; one near the far end is not.

**b. Same network, same round trip**

A fixed network size means a fixed T_p, so the frame must still last as long as 512 bits last at 10 Mbps: 512 ÷ 10,000,000 = 0.0000512 s = **51.2 µs**. A faster link fits more bits into the same 51.2 µs:

**On the board:**

| Rate | Bits per second | Working | Minimum frame |
|---|---|---|---|
| 10 Mbps | 10,000,000 | 10,000,000 × 0.0000512 | 512 bits |
| 100 Mbps | 100,000,000 | 100,000,000 × 0.0000512 | **5120 bits** |
| 1 Gbps | 1,000,000,000 | 1,000,000,000 × 0.0000512 | **51,200 bits** |
| 10 Gbps | 10,000,000,000 | 10,000,000,000 × 0.0000512 | **512,000 bits** |

**Worked example.**

Each tenfold rise in rate needs ten times as many bits. It is tempting to think a faster network can use shorter frames; the opposite is true, because each bit is shorter on the wire and more of them are needed to fill the same round trip.

**Remember:** Same network size, same Tp, same minimum frame time (51.2 µs here): the minimum frame in bits grows in step with the rate, 512, 5120, 51,200 and 512,000 bits.

#### Quick check: minimum frame

*Chapter 3, slide 154 of 198 · quick check · id `ch3:check-minimum-frame-e6be`*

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

#### The full loop, with backoff

*Label: CSMA/CD procedure · Chapter 3, slide 155 of 198 · teaching slide · id `ch3:the-full-loop-with-backoff`*

With the minimum frame guaranteed, the whole CSMA/CD procedure fits in one flowchart. It reuses three pieces from earlier in the module: a **persistence method** to get onto the channel, the **transmit and receive** loop that runs until the frame is done or a collision is detected, and **binary exponential backoff** after a collision.

Two things differ from ALOHA. There is no ACK and no time-out: if the whole frame goes out with no collision detected, that is **success**. And the backoff unit is the frame time: **T_B = R × T_fr**, with R from 0 to 2^K − 1, and the station aborts once K reaches 15, after 15 failed attempts, the same stopping point as ALOHA.

**Why T_fr here and T_p in ALOHA.**

An ALOHA station learns of a collision only from a missing ACK, so its timing is built from propagation times: a time-out of 2 × T_p and waits of R × T_p. A CSMA/CD frame is at least 2 × T_p long, so a frame time is long enough for any collision to reach and be heard by every station. Waiting in whole frame times therefore spaces two retries by at least one complete attempt, so stations that draw different values of R cannot collide again. In Ethernet this unit is the 512-bit minimum frame time, called the slot time.

After the backoff the station does not send blindly: it goes back to the persistence step. If another station's frame is passing it at that moment, it senses busy and waits; a 1-persistent station then sends the instant the channel goes idle.

**Step through** (7 steps):
1. A frame is ready, K = 0. The station applies its **persistence method**. Ethernet uses 1-persistent: wait for idle, then go.
2. **Transmit and receive**, bit after bit, listening the whole time. The loop ends when the frame is done **or** a collision is detected.
3. A collision was detected. The station stops and sends a short **jamming signal**, then K becomes 0 + 1 = 1.
4. K = 1 is below 15, so it tries again. R is picked from 0 to 2^1 − 1, that is {0, 1}; say R = 1. It waits T_B = 1 × T_fr, then goes back to the persistence step.
5. Second try, another collision. Jam, and K becomes 2.
6. R now comes from 0 to 2^2 − 1, that is {0, 1, 2, 3}; say R = 3. It waits 3 × T_fr.
7. Third try. The frame finishes and **no collision was detected**, so it is a **success**. If K had reached 15, the station would have aborted.

**Interactive model (described, since it runs only in the app):** Step-through of the CSMA/CD flowchart: persistence, transmit and receive, jam, K=K+1, K<15, R in 0..2^K-1, TB=R×Tfr; scenario R=1 then R=3 then success.

**Remember:** A CSMA/CD station uses its persistence method to get onto the channel, then transmits and listens at the same time. On a collision it sends a jamming signal and backs off R × Tfr, R from 0 to 2^K − 1. It aborts when K reaches 15.

#### How a station hears a collision

*Label: Energy, throughput, Ethernet · Chapter 3, slide 156 of 198 · teaching slide · id `ch3:how-a-station-hears-a-collision`*

"Detect a collision" means something physical: the station measures the **energy level** on the medium. **Zero** energy means the channel is idle, so a station may send. **Normal** energy means one frame is on the channel, so it is busy. **Double** energy, two signals added together, means a **collision**: stop, jam, back off.

Two throughput figures describe CSMA/CD: about **50%** for 1-persistent at G = 1, and up to **90%** for nonpersistent when G is between 3 and 8. They are the same two curves of the throughput chart, read at those loads: the 1-persistent curve peaks at about 0.54 near G = 1, which rounds to about 50%, and the nonpersistent curve climbs to about 0.9 at heavy load. Like the chart, they are read off curves, not computed. Both are far above slotted ALOHA's 36.8%.

And the link to Chapter 4: **traditional 10-Mbps Ethernet is 1-persistent CSMA/CD**. Every rule since carrier sense, listen first, pounce the moment the channel is idle, detect, jam, back off, and make every frame last 2 × T_p, is how that Ethernet works.

**Interactive model (described, since it runs only in the app):** The slide's energy-level figure with a time scrubber: A's frame (normal), idle, two collision bursts (double = A + B), idle, B's frame. Readout: zero = idle (may send), normal = one frame (busy), double = collision (stop, jam, back off).

**Remember:** Zero energy on the medium means idle, normal energy means one frame, and double energy means a collision. Classic Ethernet is 1-persistent CSMA/CD.

#### May station B send?

*Label: Class activity D6 · Chapter 3, slide 157 of 198 · teaching slide · id `ch3:may-station-b-send`*

Every CSMA/CD attempt, Ethernet's included, starts with carrier sense. Class activity D6 goes back to that first step and asks when a second station may start at all.

**Class activity D6.**

Stations A and B on a CSMA/CD bus are **2000 m** apart, and signals travel at **2 × 10^8 m/s**. A starts transmitting at time t_1. May B start at t_1 + 8 µs, and what happens? May B start at t_1 + 11 µs?

Everything hangs on when A's first bit reaches B, so T_p comes first: T_p = 2000 m ÷ (2 × 10^8 m/s) = 10^−5 s = **10 µs**. A's first bit reaches B at t_1 + 10 µs.

**On the board:**

B at t_1 + 8 µs: 8 < 10: A's first bit is still 2 µs away, so B senses **idle** and **may send**. The two signals then meet on the cable: **a collision follows**, and both frames are destroyed.

B at t_1 + 11 µs: 11 > 10: A's signal has been at B for 1 µs, so B senses **busy** and **may not send**; it waits as its persistence method says.

**Worked example.**

The protocol allows the first case even though it ends in a collision: carrier sense can only report what has already arrived. That is the CSMA vulnerable time at work, T_p = 10 µs after A starts.

**Remember:** Before Tp (here 10 µs) B hears silence, may send, and collides. After Tp B hears A and must wait.

#### Who hears the collision?

*Label: Class activity D7 · Chapter 3, slide 158 of 198 · teaching slide · id `ch3:who-hears-the-collision`*

**Class activity D7.**

A bus network with two stations: **T_fr = 40 µs**, **T_p = 25 µs**. A starts sending at 0 µs; B starts at 23 µs. a. Do the frames collide? b. Does A detect the collision? c. Does B detect the collision?

The space-time diagram draws the whole activity. A sits on the left and B on the right, 25 µs apart; time runs down the page, and each slanted band is a frame spreading along the cable. Each answer comes from one arrival time.

**Interactive model (described, since it runs only in the app):** Static space-time figure of class activity D7 (slides 44 and 45), complete on load: A at left and B at right, Tp = 25 µs; A sends 0 to 40 µs, B starts at 23 µs (it senses idle, A's first bit only reaches B at 25) and sends to 63 µs. Marks: B starts at 23, B detects at 25, A stops at 40, B's first bit reaches A at 48, so A never detects the collision. Tfr = 40 < 2Tp = 50. Optional: Play it runs the timeline once (holds at 23, 25, 40, 48), dragging on the time axis scrubs time. No sliders or presets; for other numbers use DL.csma_detect.

**Worked example.**

**a. Yes.** At 23 µs B senses idle, because A's first bit arrives only at 0 + 25 = 25 µs. B starts, and the frames collide.

**b. No.** B's first bit reaches A at 23 + 25 = **48 µs**, but A finished sending at 0 + 40 = **40 µs** and stopped listening. **A never learns its frame was lost.**

**c. Yes.** A's first bit reaches B at **25 µs**, while B is still sending (until 23 + 40 = 63 µs), so B detects the collision.

The root cause is the minimum-frame rule: T_fr = 40 µs is less than 2 × T_p = 2 × 25 = 50 µs, so A's frame ends before the news of a far-end collision can come back.

**Remember:** Each station detects when the other's first bit reaches it, and only if it is still sending then. With Tfr = 40 < 2 × Tp = 50, B detects at 25 µs but A, done at 40, misses B's signal at 48.

#### Quick check: who detects

*Chapter 3, slide 159 of 198 · quick check · id `ch3:check-who-detects-da67`*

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

*Label: CSMA/CA · Chapter 3, slide 160 of 198 · teaching slide · id `ch3:a-preview-avoid-collisions-you-cant-detect`*

Collision detection works on a cable, where a station hears the double energy of a collision. On a wireless link it fails: a station's own signal is far stronger at its antenna than anything arriving from a distant station, so it cannot reliably hear a collision while it sends. **CSMA/CA** (carrier sense multiple access with collision avoidance), the variation of CSMA used in **wireless LANs**, therefore **tries to avoid collisions instead of detecting them**.

The professor's flowchart uses three tools. An **interframe space** (IFS) is a short wait a station makes even after it finds the channel free, so that a frame from a distant station that has already started has time to arrive. The **contention window** is a stretch of time divided into slots; the station waits a random number of them, so that two waiting stations rarely start together. The **RTS/CTS** handshake is a pair of short frames, request to send and clear to send, that reserve the channel before the data frame goes out. Because no collision can be heard, the receiver's **ACK** is the only proof that a frame arrived. Chapter 4 takes these tools up with wireless LANs; here is the loop once, in order:

**On the board:**

Set K = 0. Sense the channel until it is **free** (carrier sense).

Even when it is free, wait an **IFS** first.

Choose R from 0 to 2^K − 1 and wait that many slots of the **contention window**, still sensing.

Send **RTS** (request to send) and set a timer. If no **CTS** (clear to send) comes back in time, add 1 to K, wait a binary exponential backoff T_B = R × the slot time, R from 0 to 2^K − 1, and start over; abort once K reaches 15, as in the other flowcharts.

When the CTS arrives, wait another IFS, **send the frame** and set a timer.

If an **ACK** arrives before the time-out, the frame got through. If no ACK arrives, add 1 to K and try again.

**Remember:** A wireless station can't detect collisions while it sends, so CSMA/CA tries to avoid them. It waits an IFS, waits a random number of contention-window slots, does an RTS/CTS handshake, and expects an ACK.

#### Module 4 on one page

*Label: Summary · Chapter 3, slide 161 of 198 · teaching slide · id `ch3:module-4-on-one-page`*

The module began with four questions that every random-access protocol must answer on its own. Here are the answers, protocol by protocol, with the two numbers used most: the vulnerable time and the best throughput. Each column fixes a weakness of the column to its left. Pure ALOHA sends blind; slotted ALOHA stops frames being hit halfway through; CSMA listens first; CSMA/CD stops a frame that has collided, which in turn forces the minimum frame.

**On the board:**

|   | Pure ALOHA | Slotted ALOHA | CSMA | CSMA/CD |
|---|---|---|---|---|
| **When send?** | Any time | Start of a slot | When sensed idle | When sensed idle (Ethernet: 1-persistent) |
| **If busy?** | Doesn't check | Doesn't check | Persistence method | Persistence method |
| **Learns result** | ACK before time-out 2T_p | ACK before time-out | Not defined by CSMA | Listens while sending |
| **After collision** | Backoff R × T_p, resend | Backoff, resend | Not defined by CSMA | Jam, backoff R × T_fr, resend |
| **Vulnerable time** | 2 × T_fr | T_fr | T_p | T_p; frames need T_fr ≥ 2 × T_p |
| **Best throughput** | 18.4% at G = ½ | 36.8% at G = 1 | Depends on the persistence method; about 0.9 for the cautious methods under heavy load | About 50% (1-persistent, G = 1); up to 90% (nonpersistent, G = 3 to 8) |

CSMA/CA, the wireless branch, replaces detection with avoidance: IFS, a random contention window, RTS/CTS and an ACK.

**Worked example.**

All four protocols let stations compete. Module 5 asks the opposite question: what if the stations **take turns** instead, or split the channel so that they never meet at all?

**Remember:** Pure ALOHA has a vulnerable time of 2Tfr and peaks at 18.4%. Slotted ALOHA has Tfr and peaks at 36.8%. CSMA has a vulnerable time of Tp, and CSMA/CD needs Tfr ≥ 2Tp.

#### Quick check: mixed

*Chapter 3, slide 162 of 198 · quick check · id `ch3:check-mixed-e362`*

**Question:** Which pairing is correct?

- **A.** Pure ALOHA: vulnerable time T_fr
- **B.** Slotted ALOHA: maximum throughput 36.8% at G = 1  (correct)
- **C.** CSMA: vulnerable time 2 × T_p
- **D.** CSMA/CD: T_fr ≥ T_p

**Answer:** B. Slotted ALOHA: maximum throughput 36.8% at G = 1

**Why:** Slotted ALOHA: S = G·e^(−G) peaks at **G = 1** with **0.368**.

**Why not the others:**
- A: Pure ALOHA's vulnerable time is **2** × T_fr. T_fr is slotted.
- C: CSMA's vulnerable time is T_p. 2 × T_p is the round trip CSMA/CD frames must cover.
- D: The rule is T_fr ≥ **2** × T_p, a full round trip.

**Hint:** Each wrong option is off by exactly a factor of 2.

*Source: Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 17*

#### Practice from the book

*Label: Practice · Random access · Chapter 3, slide 163 of 198 · practice launcher · id `ch3:practice-s4`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q3-20, Q3-21, Q3-22, P3-20, P3-22, P3-24, P3-25.

### 3.5 Controlled access and channelization

#### Controlled access and channelization: taking turns instead of fighting

*Label: Module 5 · Chapter 3, slide 164 of 198 · teaching slide · id `ch3:controlled-access-and-channelization-taking`*

Module 4 ended with a whole family of protocols in which **every station decides on its own** when to send: ALOHA, CSMA, CSMA/CD and CSMA/CA. Each of them accepts that two stations will sometimes send at the same moment, and then spends effort detecting, avoiding or recovering from the **collision**, in which both overlapping frames are destroyed and must be sent again. When traffic is heavy, a large share of the channel's time goes to frames that never arrive.

So new protocols are needed, and this module takes the other road: **make collisions impossible in the first place**, by taking the decision to send away from the lone station. There are two ways to do that, and the module follows them in this order.

**Controlled access.** A station sends only after it has **permission**. Three methods: **reservation** (reserve a slot first), **polling** (a primary station decides) and **token passing** (whoever holds the token sends).

**Channelization.** The channel is **split ahead of time** in frequency, time or code, so each station has its own share. Three methods: **FDMA** (frequency), **TDMA** (time) and **CDMA** (code).

The model below plays one moment on a line shared by five stations, with stations 1, 3 and 4 holding a frame. In the top row each station decides alone: the three frames overlap and all three are lost. In the bottom row the stations wait for permission: the same three frames go out one after another and all three arrive. Tap a station to change who is ready. With a single frame ready both rows deliver it, which is why random access still wins when traffic is light. Chapter 4 returns to that trade with Ethernet.

Controlled access comes first, and it starts from a question every meeting has to answer: who may speak now?

**Interactive model (described, since it runs only in the app):** Model: five stations, the student taps which have a frame ready (default 1, 3, 4) and sees two channel rows. Deciding alone (random access) makes 2 or more ready frames overlap and all are destroyed; permission first sends the same frames one after another, all delivered, 0 destroyed. With one ready frame both work.

**Remember:** In random access, stations can collide and then recover by resending. Controlled access (permission first) and channelization (a share fixed in advance) make collisions impossible.

#### Controlled access: nobody talks without permission

*Label: Controlled access · Chapter 3, slide 165 of 198 · teaching slide · id `ch3:controlled-access-nobody-talks-without`*

Picture a meeting. Nobody simply starts talking. Either you wrote your name on a sign-up list before the meeting began, or the chair points at you, or you are holding the talking stick that travels around the table. In each case **something other than your own wish** has settled that it is your turn before you open your mouth.

Controlled access works the same way. The stations **consult one another** to find which station has the right to send, and **a station cannot send unless it has been authorized**. What gives the authorization differs: a minislot the station marks in a frame every station reads, a primary station that asks it, or a token handed on by the station before it. In each case only one station holds the right at any moment, so two stations can never start together and no collision can happen. The three methods differ only in how the permission is given:

**Reservation**, the sign-up list: a station reserves a slot first, then sends in it.

**Polling**, the chair: a primary station decides who sends.

**Token passing**, the talking stick: whoever holds the token sends.

The model plays the three meeting rules at a table of five, with persons 1, 3 and 4 wanting a turn. Pick a rule and press Next turn to see who talks and what gave them the right. The sign-up list comes first in the module, because its permission is a single bit per station.

**Interactive model (described, since it runs only in the app):** Meeting-table walkthrough: five people, the student picks who wants a turn (default 1, 3, 4) and a rule. Sign-up list = reservation frame (own minislot), chair asking = primary polling (Poll, NAK when nothing), talking stick = token on a logical ring. Next turn shows who talks and why.

**Remember:** In controlled access, a station sends only after it has been authorized (by its own reserved minislot, by the primary, or by the token), so only one station has the right to send at any moment and no collision can happen.

#### Reservation: book your slot before you send

*Label: Reservation · Chapter 3, slide 166 of 198 · teaching slide · id `ch3:reservation-book-your-slot-before-you-send`*

The sign-up list becomes a short frame of bits. Time is divided into **intervals**, and each interval starts with a **reservation frame**. With **n** stations the reservation frame holds exactly **n minislots, one per station**, and each station owns one of them. A **minislot** is a very short slot, one bit wide in the figure, far shorter than a data frame. A station that has something to send writes a 1 in its own minislot; a station with nothing writes a 0. After the reservation frame, every station that wrote a 1 sends one data frame, and then the next interval starts with a new reservation frame.

The textbook figure has 5 stations. It labels the minislots **5 4 3 2 1** from left to right, so station 1 owns the **rightmost** minislot. An arrow along the top says the frames move to the right, so the block furthest to the right went out first, and time is read from right to left. The same holds inside a reservation frame: station 1's minislot, on the right, goes out first and station 5's last. Step through the three intervals.

**Step through** (5 steps):
1. The frames move to the right, so the **rightmost** block left first. Read the figure from right to left to follow time.
2. Interval 1 starts with the reservation frame **0 1 1 0 1** under the labels 5 4 3 2 1. The 1s sit under labels **4, 3 and 1**, so stations 1, 3 and 4 reserved.
3. The stations that reserved now send one data frame each: station 1, then station 3, then station 4, reading right to left. No other station touches the channel in the interval, so nothing can collide.
4. Interval 2 starts with **0 0 0 0 1**. Only the minislot under label 1 holds a 1, so only station 1 sends.
5. Interval 3 starts with **0 0 0 0 0**. Nobody reserved, so no data follows, yet the reservation frame was still sent: 5 minislots of overhead in an interval that carried no data.

**Interactive model (described, since it runs only in the app):** Step-through of the textbook reservation figure (packets move right, rightmost first): frame 01101 under labels 54321 means stations 1,3,4 send; then 00001 means station 1; then 00000 nobody. Below it a builder on the same figure: n slider (2 to 8, default 5) and station toggles; it draws the frame under labels n..1, the data frames to its left (station 1 nearest the frame) and elbow arrows from each 1-minislot to its data frame. Example: 6 stations with 3, 4, 6 gives frame 101100.

**Worked example.**

The question to ask of every interval is which stations send. In interval 1 the frame is 0 1 1 0 1, whose 1s sit under labels 4, 3 and 1, so **stations 1, 3 and 4** send. In interval 2 the frame is 0 0 0 0 1, so only **station 1** sends. In interval 3 the frame is 0 0 0 0 0, so **nobody** sends.

The builder below draws an interval on the same kind of figure. Tap the stations that have data and change the number of stations n; the minislots, the data frames and the arrows between them redraw as you go.

**Remember:** With n stations, the reservation frame has n minislots, one per station, written under the labels n … 2 1. A 1 in minislot i means station i sends one data frame in the interval.

#### What reservation buys you, and what it costs

*Label: Reservation · Chapter 3, slide 167 of 198 · teaching slide · id `ch3:what-reservation-buys-you-and-what-it-costs`*

The third interval of the reservation figure, a reservation frame of five 0s followed by no data at all, already shows the price of the method. A reservation system runs in two phases, over and over. In the **reservation phase** every station writes its request in its own minislot; in the **data phase** only the stations that reserved transmit, each in its reserved slot.

**Advantages.** Data frames are **collision-free**, because every data slot has exactly one owner. The method is **efficient under medium to heavy load**, because then most minislots hold a 1 and one short reservation frame buys several full data frames; and access is **predictable and fair**: every station gets one minislot in every interval.

**Limitations.** The reservation frame is **overhead**: it takes channel time in every interval, even an interval in which nobody sends. If a station reserves and then has nothing ready when its turn comes, or fails, its reserved slot passes empty and **wastes capacity**. The method is also **more complex** than random access, because every station must keep track of the intervals and its own minislot.

**Interactive model (described, since it runs only in the app):** Static figure, no controls: two reservation intervals drawn to scale. Stations 1, 3, 4 have data: reservation frame 01101 under labels 54321 (5 minislots) then 3 data frames of 10 minislot times: 35 in all, reservation 14%, data 86%. Nobody has data: frame 00000, 100% overhead. Frame sizes are illustrative; collisions are always 0.

**Worked example.**

The figure puts numbers on the trade. It measures time in minislot times and draws each data frame 10 minislots long; the textbook gives no frame sizes, so 10 is only for illustration. When stations 1, 3 and 4 have data, the frame is 0 1 1 0 1 and the interval lasts 5 + 3 × 10 = 35 minislot times, of which 5 ÷ 35 = 14% is reservation and 30 ÷ 35 = 86% is data. When nobody has data, the interval is the 5 minislots alone: 100% overhead.

Random access behaves the opposite way: it costs nothing when the channel is quiet and wastes whole frames in collisions when it is busy. Reservation always pays **n minislots per interval**, but under load it never loses a data frame to a collision.

In reservation each station grants itself a slot. The next method hands that decision to a single station.

**Remember:** Reservation never lets data frames collide, but the reservation frame (n minislots) is sent every interval, even when no station has data.

#### Polling: the primary runs the meeting

*Label: Polling · Chapter 3, slide 168 of 198 · teaching slide · id `ch3:polling-the-primary-runs-the-meeting`*

Polling gives the whole decision to one referee, the chair of the meeting. One device is the **primary** station, the central controller; all the others are **secondary** stations. The primary **determines which secondary may transmit**, and a secondary never sends unless the primary has just asked it to. Every exchange runs through the primary, in one of two directions:

**Poll: the primary wants to receive.** It asks each secondary in turn whether it has anything to send. A secondary with nothing answers **NAK** (negative acknowledgment, here meaning nothing to send). A secondary with data sends its **Data**, and the primary answers **ACK** (acknowledgment: received).

**Select: the primary has data to send.** It first sends **SEL** (select) to warn the secondary, waits for the secondary's **ACK** saying it is ready, then sends the **Data** and receives an **ACK** back.

Because everything passes through the primary, the primary is also the weak spot: **if the primary fails, the whole system goes down**. The stepper plays the textbook's two exchanges between the primary and stations A and B, poll first, then select.

**Step through** (9 steps):
1. **Poll, step 1.** The primary asks A whether it has anything to send.
2. **Step 2.** A has nothing, so it answers NAK. Two frames spent and no data moved: the overhead of polling.
3. **Step 3.** The primary moves on and polls B.
4. **Step 4.** B has a frame, so it sends its Data to the primary. B speaks only because it was asked.
5. **Step 5.** The primary acknowledges B's frame with an ACK, and the poll of B is complete.
6. **Select, step 1.** Now the primary has data for B. It does not send the data straight away: it first sends **SEL** to tell B a frame is coming.
7. **Step 2.** B answers ACK: it is ready to receive.
8. **Step 3.** Only now does the primary send the Data.
9. **Step 4.** B acknowledges the data. A select costs 3 control frames (SEL, ACK, ACK) for 1 data frame.

**Interactive model (described, since it runs only in the app):** Step-through of polling: Poll (Poll A, NAK, Poll B, Data, ACK) then Select (SEL, ACK, Data, ACK).

**Remember:** In Poll, the primary collects data: it sends Poll, and the secondary answers NAK if it has nothing or sends Data, which the primary ACKs. In Select, the primary delivers data: SEL, ACK, Data, ACK.

#### Counting the cost of polling

*Label: Polling · Chapter 3, slide 169 of 198 · teaching slide · id `ch3:counting-the-cost-of-polling`*

Polling inherits the strengths of controlled access. It is **collision-free**, since only the station that was asked may speak; **fair and predictable**, since every secondary is polled in turn; and it **works well under heavy load**, when most polls find a frame waiting.

Its costs come from the same design. Every Poll and every NAK is a **control frame** that carries no data, so under light load most of the traffic is overhead. A station with something urgent must **wait until it is polled**. And the primary is a **single point of failure**.

**Interactive model (described, since it runs only in the app):** Static ladder diagram, no controls: Primary, A, B, C as lifelines, time down. Poll A, NAK (2 frames); Poll B, Data, ACK (3 frames); SEL C, ACK, Data, ACK (4 frames); the two Data frames highlighted. Total 9 frames, 2 carry data; note that if the primary fails no station can send. Counting rules: poll with nothing = Poll + NAK (2), poll with a frame = Poll + Data + ACK (3), select = SEL + ACK + Data + ACK (4). The schedule builder is for Practice.

**Worked example.**

The ladder diagram counts one round. The primary polls A, which has nothing; polls B, which has one frame; then selects C to deliver one frame to it. Each kind of exchange has a fixed size: a poll that finds nothing is Poll + NAK = **2** frames, a poll that finds a frame is Poll + Data + ACK = **3** frames, and a select is SEL + ACK + Data + ACK = **4** frames. The round costs 2 + 3 + 4 = **9 frames**, and only 2 of them carry data.

Reservation needs a list and polling needs a referee. The third method, after two quick checks, needs neither.

**Remember:** Polling never collides. But under light load most frames are Poll and NAK control frames, and if the primary fails, no station can send.

#### Quick check: reservation and polling

*Chapter 3, slide 170 of 198 · quick check · id `ch3:check-reservation-and-polling-d8fd`*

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

*Chapter 3, slide 171 of 198 · quick check · id `ch3:check-polling-7a2c`*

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

*Label: Token passing · Chapter 3, slide 172 of 198 · teaching slide · id `ch3:token-passing-hold-the-stick-then-talk`*

In token passing the permission itself travels from station to station: **holding the token is the right to send**.

The stations form a **logical ring**: each one has a **predecessor**, the station before it in the ring, and a **successor**, the station after it. A special small packet called the **token** circulates around the ring. When a station receives the token and has data, it sends for a limited time, then passes the token to its successor. A station with no data passes the token on at once. Only one token exists, so only one station sends at any moment and frames never collide.

**Token management**

A token can be held too long, lost or destroyed, so the network has to manage it:

**Limit the holding time**, so that no station keeps the token forever and every other station gets a turn within a known time.

**Detect a lost or destroyed token**, for example when the station holding it crashes, and create a new one; until then nobody may send.

**Assign priorities** to stations and to types of data, so that urgent traffic can go first.

**Make low-priority stations release the token** to high-priority ones: a station holding the token with only low-priority data hands it on when a higher-priority station is waiting.

**Interactive model (described, since it runs only in the app):** Static figure, no controls: a logical ring of A, B, C, D with the token's direction arrowed and one full round annotated: A has a frame, sends it, then passes the token to B; B has nothing, passes it at once; C sends its frame, then passes to D; D passes it back to A. Caption: only the token holder may send, so nothing collides; if the token is lost nobody may send until token management creates a new one. The step-by-step simulator (has-data chips, Next move, lose the token) is for Practice.

**Worked example.**

One round on four stations A, B, C and D, with A and C holding frames. A receives the token and sends its frame for a limited time, then releases the token to B. B has no data, so it passes the token straight to C. C sends its frame and passes the token to D, and D, with nothing to send, passes it back to A. Only the holder ever sends.

Like polling, token passing is collision-free and fair: every station gets the token once per round, in ring order. It stays stable under heavy load, because the limited holding time caps how long any station waits, however busy the others are. Its costs are token management, the wait for the token to come round, and more complexity than random access. The token's path is called a ring, but the cables underneath need not form one.

**Remember:** Holding the token is the permission to send. A station sends only while it holds the token, for a limited time, then passes the token to its successor.

#### Four ways to wire a logical ring

*Label: Token passing · Chapter 3, slide 173 of 198 · teaching slide · id `ch3:four-ways-to-wire-a-logical-ring`*

A **logical ring** is the **order in which the token travels**, from each station to its successor. The cables underneath do not have to form a ring, and four wirings are in use. What separates them is the answer to one question: **what happens when one link breaks?**

**Physical ring.** Each station is wired to the next. Simple, but **one broken link stops every station from sending**, because the token cannot get past the break.

**Dual ring.** A second, spare ring runs in the **reverse** direction. If the main ring breaks, traffic uses the spare. Used by **FDDI** and **CDDI**, the fibre and copper versions of the same dual-ring LAN.

**Bus ring.** Stations sit on a shared bus, and the ring exists only in software. Each station knows the address of its successor, and **the token carries its successor's address**: every station hears the token on the bus, but only the addressed station takes it. Following the addresses from station to station closes the ring. A bus has no ring cable to break. Used by **Token Bus**.

**Star ring.** Every station is wired to a **hub**, and the ring runs inside the hub, which **bypasses a failed link**. Used by **IBM Token Ring**.

All three controlled-access methods have now paid for their permission in some way: minislots, Polls and NAKs, or token passes. The next slide puts the three side by side, with random access for comparison.

**Interactive model (described, since it runs only in the app):** Static figure, four small multiples of stations A to D, no controls: Physical ring with one broken link: everything stops. Dual ring (FDDI, CDDI): the spare reverse ring takes over. Bus ring (Token Bus): stations on a bus, the token carries the successor's address, so there is no ring of cables to break. Star ring (IBM Token Ring): stations wired to a hub, which bypasses a failed link. Caption: a logical ring is the order the token follows, not the shape of the cables.

**Remember:** On a physical ring, one broken link stops the token for everyone. A dual ring (FDDI) switches to its spare reverse ring. In a star ring (IBM Token Ring), the hub bypasses the failed link. A bus ring (Token Bus) has no ring cable at all, because the token carries its successor's address.

#### Reservation, polling and token passing side by side

*Label: Controlled access compared · Chapter 3, slide 174 of 198 · teaching slide · id `ch3:reservation-polling-and-token-passing-side`*

Reservation, polling and token passing are three different permission systems, and each has its own overhead and its own weak point. Read the table row by row: the overhead is what the permission system costs every time, and the weak point is where the method loses most, either a cost it pays even when idle or a part whose failure stops everyone.

| Method | Who grants the right? | Overhead | Weak point |
|---|---|---|---|
| **Reservation** | The station itself, in its own minislot | Reservation frame every interval | Minislots sent even when no station has data |
| **Polling** | The primary station | Poll, select, NAK and ACK frames | A failed primary stops every station |
| **Token passing** | Whoever holds the token | Token circulation and management | Lost token; a broken link on a physical ring |

Which of the three has collisions? **None, because permission comes before sending.**

**Interactive model (described, since it runs only in the app):** Static table, no controls, four stations with 1 and 3 holding a frame. Normal: reservation frame 0101 + 2 data; polling 10 frames (2 data); token 2 data + 4 passes. Nobody has data: 4 minislots; 8 control frames (Poll + NAK x 4); 4 passes. Primary crashes: only polling stops. Token lost: only token passing stops until a new token is made. A physical-ring cable breaks: only token passing stops. None of the three collides.

**Worked example.**

The figure tests each row on four stations, with stations 1 and 3 holding a frame. Under **random access**, both stations decide to send at once: the two frames collide, neither arrives, and both **back off**, that is, wait a random time and try again, as in module 4. Under the three controlled methods both frames arrive. Normally, reservation sends the frame 0 1 0 1 under the labels 4 3 2 1 and then 2 data frames; polling sends 4 Polls, 2 NAKs, 2 Data and 2 ACKs, 10 frames in all; the token makes 4 passes. When nobody has data, reservation still sends 4 minislots, polling still sends 4 Polls and 4 NAKs (8 control frames), and the token still makes 4 passes. When the primary crashes only polling stops; when the token is lost, or a physical-ring cable breaks, only token passing stops.

Now suppose only station 1 had a frame. Random access would send it at once with no extra frames at all, while reservation would still send 4 minislots, polling 4 Polls, 3 NAKs and an ACK, and the token 4 passes. With many stations ready random access wastes whole frames in collisions; with few ready, controlled access wastes control frames. **Which family wastes less depends on how many stations have data.**

Class activity E1 asks the underlying question directly: why do only random-access stations collide?

**Remember:** Reservation, polling and token passing never collide. They differ in who grants the right to send (the station's own minislot, the primary, or the token) and in what failure stops them (a failed primary stops polling, a lost token stops token passing).

#### Why collisions belong to random access only

*Label: Class activity E1 · Chapter 3, slide 175 of 198 · teaching slide · id `ch3:why-collisions-belong-to-random-access-only`*

**Class activity E1.**

a. Which of these is a random-access protocol? A. CSMA/CD B. Polling C. TDMA

b. Why is collision an issue in random access but not in controlled access or channelization?

Part a sorts three protocols into the three families of multiple access: random access from module 4, and the controlled access and channelization of this module. Part b asks what the families do differently. Both parts turn on one question: **who decides when a station sends**. Try both parts before reading the working below.

| Part | Working | Answer |
|---|---|---|
| a | In CSMA/CD each station senses the line, decides by itself to send, and detects a collision afterwards: random access, from module 4. Polling sends only when the primary asks: controlled access. TDMA sends only in a time slot assigned ahead of time: channelization, which the next slides take up. | **A**, CSMA/CD |
| b | A collision needs two stations that each decide "send now" without knowing what the other decided. Random access lets every station make that decision alone, so two can start together. Controlled access replaces the decision with a permission (a reserved minislot, a poll or the token) that one station holds at a time. Channelization gives each station its own band, slot or code in advance, so no station competes for another's share. | Only random access leaves the decision to the lone station |

**Interactive model (described, since it runs only in the app):** Static figure, no controls: five stations over ten slots with a fixed pattern of new frames, drawn twice. Top, random access: any slot with two or more new frames is a collision (red). Bottom, with permission: one sender per slot in arrival order, the others wait (shaded); no collisions, the cost is waiting.

**Worked example.**

The figure plays the same new frames, five stations over ten slots, under both rules. Under random access every slot with two or more new frames is a collision. With permission one station sends per slot and the others wait their turn: nothing collides, and the price is waiting.

**A common slip.**

CSMA/CA, whose name says it avoids collisions, is still random access. Each station still decides alone when to send; the waiting and back-off of CSMA/CA only make a collision less likely. Avoiding collisions is not the same as removing the lone decision.

Controlled access settles who may send one frame at a time. Channelization settles it once, in advance, by splitting the channel itself.

**Remember:** A collision needs two stations that each decide "send now" without knowing about the other. Controlled access replaces that decision with permission, and channelization gives each station its own band, slot or code, so neither family can collide.

#### Channelization: split the channel ahead of time

*Label: Channelization · Chapter 3, slide 176 of 198 · teaching slide · id `ch3:channelization-split-the-channel-ahead-of`*

Channelization does the sharing once, ahead of time. Picture four pairs of people who all need to talk. You could give each pair **its own room**; you could let them use one room **in shifts**; or you could put them all in one room at once, each pair speaking **a different language**, so that each listener follows only its own partner.

Those are the three channelization methods. The available bandwidth is shared in **frequency**, in **time** or by **code**:

**FDMA**, frequency-division multiple access: each station gets its own frequency band.

**TDMA**, time-division multiple access: each station gets its own time slot.

**CDMA**, code-division multiple access: each station gets its own code.

Nobody asks for permission frame by frame: **the share is assigned in advance and belongs to the station**, whether it uses it or not. The figure draws the channel as a plane of frequency against time for each method, with four stations A to D and station C silent, so it shows where each share lives and what a silent station costs.

**Interactive model (described, since it runs only in the app):** Static figure, three small multiples of the frequency x time plane for stations A to D with C silent, no controls: FDMA four horizontal bands, C's band empty and wasted; TDMA repeating time slots, C's slot empty in every frame; CDMA A, B and D overlapping in the same band and time, each with its own code, and C adds nothing (0 x its code). Caption: each share is assigned in advance and stays the station's own, even when it is silent.

**Remember:** FDMA splits frequency, TDMA splits time, CDMA splits by code. Each station's band, slot or code is assigned in advance and stays its own, even when it is silent.

#### FDMA: every station gets its own band

*Label: FDMA · Chapter 3, slide 177 of 198 · teaching slide · id `ch3:fdma-every-station-gets-its-own-band`*

The first way to split is by frequency. The channel's **bandwidth is divided into frequency bands**, and each station is allocated one. **The band belongs to that station all the time**: it can send whenever it likes, continuously, without waiting for anyone.

In the textbook figure, stations 1, 2 and 4 send data, each in its own band, and all three bands appear on the common channel at the same time. Station 3 is **silent**, so its band stays empty, and no other station is allowed to use it.

Neighbouring bands can bleed into each other, so real systems leave small unused gaps called **guard bands** between adjacent bands. A guard band sits only **between** two neighbours, so k bands need k − 1 guard bands.

**Interactive model (described, since it runs only in the app):** Static figure, no controls: four frequency bands on the common channel, one per station; stations 1, 2 and 4 send all the time, band 3 is empty because station 3 is silent and nobody else may use it; dashed guard bands between neighbours.

**Worked example.**

A 12 MHz channel shared by 4 stations with no guard bands gives each station 12 ÷ 4 = **3 MHz**, all the time. With guard bands, the 4 bands need 4 − 1 = 3 gaps, and the 3 gaps come out of the 12 MHz before it is divided; the take-home activity at the end of the module works that case.

FDMA's strengths follow from owning a band: it is simple, a station transmits continuously, and its delay is low. Its limits follow too: an idle band is wasted, the guard bands cost bandwidth, and the number of stations is limited by how many bands fit. Splitting time instead of frequency gives the next method.

**Remember:** In FDMA each station owns its own frequency band all the time. When a station is silent, its band stays empty and nobody else may use it. k bands need k − 1 guard bands between them.

#### TDMA: every station gets its own time slot

*Label: TDMA · Chapter 3, slide 178 of 198 · teaching slide · id `ch3:tdma-every-station-gets-its-own-time-slot`*

The second way to split is by time. The stations **share the channel in time**: time is cut into repeating **TDMA frames**, and each TDMA frame into one **slot** per station. A TDMA frame is a repeating cycle of slots, not a data frame: the data a station sends travels inside its slot. **A station sends only in its own slot**, and during that slot it has the whole bandwidth.

In the figure each TDMA frame lasts 20 ms and holds four slots, so each slot lasts 20 ÷ 4 = 5 ms. Stations 1, 2 and 4 fill their slots, and station 3 is silent, so slot 3 goes out **empty** in every frame: the slot stays reserved for station 3.

Because a station sends at the full channel rate during its slot, the number of bits it can send per frame is **rate × slot time**, with the slot time in seconds.

TDMA pays costs that FDMA does not. Every station must know exactly when its slot starts, so the stations need **precise time synchronization**. A station must also **wait for its turn**, and the framing and slot management add overhead. In return TDMA is collision-free, loses no frequency to guard bands, fills every slot with data when all stations are busy, and supports many stations, since adding one only adds a slot.

**Interactive model (described, since it runs only in the app):** Static figure, no controls: two frames of 20 ms, each with four 5 ms slots (slot = frame / 4); stations 1, 2 and 4 fill their slots, slot 3 goes out empty in every frame because station 3 is silent; note that the slot stays reserved and that TDMA needs precise time synchronization.

**Remember:** In TDMA each station owns one slot in every frame and uses the whole bandwidth during that slot, so it sends rate × slot time bits per frame. A silent station's slot goes out empty, and all stations need precise time synchronization.

#### Quick check: FDMA and TDMA

*Chapter 3, slide 179 of 198 · quick check · id `ch3:check-fdma-and-tdma-1323`*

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

*Label: CDMA · Chapter 3, slide 180 of 198 · teaching slide · id `ch3:cdma-everyone-talks-at-once-in-different`*

FDMA gives each station its own band and TDMA its own time. CDMA gives neither. **One channel occupies the whole bandwidth**, and **all stations send at the same time**; what keeps them apart is that **each station uses a different code**.

The picture is the one-room case of channelization: several pairs in one room, each pair speaking a different language. A listener who knows Arabic follows the Arabic conversation clearly while the other languages blur into background. Nobody waited, and nobody got a corner of the room.

In the textbook example four stations share the channel. Each station i turns its bit into a number **d_i**, multiplies it by its own code **c_i**, a short list of +1s and −1s, and sends the product d_i·c_i. The channel carries the **sum** of everything sent: d_1·c_1 + d_2·c_2 + d_3·c_3 + d_4·c_4. In the example stations 1 to 4 send bit 0, bit 0, nothing and bit 1, and the channel carries the single sequence [−1 −1 −3 +1]. The next three slides build what those numbers mean: what a code is, how bits become numbers, and how a receiver pulls one station back out of the sum.

**Interactive model (described, since it runs only in the app):** Static figure, no controls: a table of stations 1 to 4 with bits 0, 0, silent, 1 (d = -1, -1, 0, +1), their W4 codes and what each sends (d x c); channel = column sums [-1 -1 -3 +1]. Below: channel . c2 = (-1)x0 + (-1)x4 + 0x0 + (+1)x0 = -4, / 4 = -1, so station 2 sent bit 0; every other term is multiplied by 0.

**Remember:** In CDMA every station sends over the whole band at the same time, each with its own code. The channel carries the sum of every station's d·c.

#### Chip sequences and the rules that make CDMA work

*Label: CDMA · Chapter 3, slide 181 of 198 · teaching slide · id `ch3:chip-sequences-and-the-rules-that-make-cdma`*

A station's code is a **chip sequence**: a list of +1s and −1s, each entry called a **chip**. All codes in one system have the same length, **N chips**, and a set of N-chip codes serves at most N stations; the textbook's examples use 4 stations and N = 4. (The next slide shows why N must be a power of 2, so 7 stations get 8-chip codes.) To compare two sequences CDMA uses the **inner product**, written with a dot: multiply the two sequences element by element, then add the results. For example, [+1 +1 −1 −1]·[+1 +1 +1 +1] multiplies to +1, +1, −1 and −1, which add to 0.

Five properties of chip sequences do all the work, here with N = 4:

| Property (codes of N chips) | Example, N = 4 |
|---|---|
| N elements per sequence | [+1 +1 −1 −1] |
| Scalar × sequence: multiply every element | 2·[+1 +1 −1 −1] = [+2 +2 −2 −2] |
| Sequence · itself = N | [+1 +1 −1 −1]·[+1 +1 −1 −1] = 4 |
| Sequence · another = 0 | [+1 +1 −1 −1]·[+1 +1 +1 +1] = 0 |
| Sum of two = a sequence (add element by element) | [+1 +1 −1 −1] + [+1 +1 +1 +1] = [+2 +2 0 0] |

The two middle rows are the key. A code with itself gives N, because each chip meets itself, +1 × +1 and −1 × −1 both give +1, and N of those +1s are added. **A code with any other code gives 0**: for two different codes of the set, half of their chips agree and half disagree (in the example, chips 1 and 2 agree, chips 3 and 4 do not), so the +1s and −1s cancel. Codes with that property are called **orthogonal**, and orthogonality is what will let a receiver pick one station out of the sum.

**Interactive model (described, since it runs only in the app):** Static figure, no controls: the two inner products of the property table worked element by element: [+1 +1 -1 -1] . [+1 +1 -1 -1]: products +1 +1 +1 +1, sum 4 (= N); [+1 +1 -1 -1] . [+1 +1 +1 +1]: products +1 +1 -1 -1, sum 0. A code with itself gives N, two different codes give 0.

**Remember:** To take an inner product, multiply two sequences element by element, then add the results. A code with itself gives N, and two different (orthogonal) codes give 0.

#### Data as numbers, and Walsh tables for the codes

*Label: CDMA · Chapter 3, slide 182 of 198 · teaching slide · id `ch3:data-as-numbers-and-walsh-tables-for-the`*

Before the codes can carry data, the data has to become numbers too, so that it can be multiplied: **bit 0 → −1, bit 1 → +1, silent → 0**. A silent station sends 0 × its code, a sequence of zeros, which adds nothing to the channel.

The codes themselves come from a **Walsh table**, a square table whose rows are orthogonal to one another; each row is one station's chip sequence. The tables are built by doubling:

Start with **W_1 = [+1]**.

To get **W_2N**, place **four copies of W_N** in a 2 × 2 block and **complement the last one**, the bottom-right copy, flipping every sign.

Because the table only ever doubles, **N must be a power of 2**: W_2, W_4, W_8, W_16. Seven stations would need W_8, with one row unused.

**Step through** (4 steps):
1. W_1 is a single chip, +1. Every larger table is built from it.
2. W_2: four copies of W_1, the bottom-right one complemented to −1. Rows: [+1 +1] and [+1 −1]. Their inner product: (+1)(+1) + (+1)(−1) = 1 − 1 = 0.
3. W_4: four copies of W_2, the shaded bottom-right block flipped. These four rows are the codes of the textbook example: c_1 = [+1 +1 +1 +1], c_2 = [+1 −1 +1 −1], c_3 = [+1 +1 −1 −1], c_4 = [+1 −1 −1 +1].
4. W_8: the same rule again. Rows 1 to 4 are the rows of W_4 written twice; rows 5 to 8 are the rows of W_4 followed by the same row with every sign flipped. Eight orthogonal codes of 8 chips each.

**Interactive model (described, since it runs only in the app):** Static figure, no controls: the data mapping bit 0 -> -1, bit 1 -> +1, silent -> 0; W1 = [+1] doubling to W2 = [[+1,+1],[+1,-1]] and to W4 = [[+1,+1,+1,+1],[+1,-1,+1,-1],[+1,+1,-1,-1],[+1,-1,-1,+1]], each split into four copies with the bottom-right copy shaded and labelled the complemented copy; the rule W2N = [WN WN; WN -WN]; and one worked inner product, row 2 . row 3 of W4 = 0, with the note that two different rows always give 0 and a row with itself gives N.

**Remember:** CDMA sends bit 0 as −1, bit 1 as +1, and silence as 0. W2N is four copies of WN with the bottom-right copy complemented, [WN WN ; WN −WN], so N is always a power of 2.

#### Quick check: Walsh table size

*Chapter 3, slide 183 of 198 · quick check · id `ch3:check-walsh-table-size-2e33`*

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

#### Encode by adding, decode with an inner product

*Label: CDMA · Chapter 3, slide 184 of 198 · teaching slide · id `ch3:encode-by-adding-decode-with-an-inner`*

With the data turned into numbers and the codes taken from W_4, the textbook example can be worked in full.

**Encoding**

Every station multiplies its data value d_i (−1, +1 or 0) by its code c_i, and the channel adds all the products chip by chip: **channel = d_1·c_1 + d_2·c_2 + … + d_N·c_N**.

**Decoding**

To read station i, a receiver takes the inner product of the channel with **c_i** and divides by N: **channel · c_i ÷ N = d_i**. Then −1 means bit 0, +1 means bit 1, and 0 means the station was silent.

**Why the other stations vanish.**

channel · c_i = d_1(c_1·c_i) + d_2(c_2·c_i) + … Every term whose code differs from c_i is 0, because different codes are orthogonal. Only d_i(c_i·c_i) = d_i × N survives, and dividing by N leaves d_i.

**Step through** (6 steps):
1. The textbook example: station 1 sends bit 0, station 2 sends bit 0, station 3 is silent, station 4 sends bit 1. As numbers: d = (−1, −1, 0, +1).
2. Each station multiplies its value by its W_4 code. Station 3 sends all zeros, so it adds nothing to the channel.
3. The channel adds the four rows chip by chip: **[−1 −1 −3 +1]**. This one sequence carries all four stations at once.
4. To read station 2, multiply the channel by c_2 = [+1 −1 +1 −1] element by element: [−1 +1 −3 −1].
5. Add them: −1 + 1 − 3 − 1 = **−4**. Divide by N = 4: **−1**, which is **bit 0**. Station 2 is decoded, even though four stations shared the channel.
6. Station 3 is decoded the same way: [−1 −1 −3 +1]·[+1 +1 −1 −1] = −1 − 1 + 3 − 1 = **0**, and 0 ÷ 4 = 0, so station 3 was **silent**.

**Interactive model (described, since it runs only in the app):** Step-through of the textbook CDMA example with W4 codes: bits 0, 0, silent, 1 give channel [-1 -1 -3 +1]; station 2 decodes to -4/4 = -1 = bit 0; station 3 decodes to 0 = silent. The figure mislabels C2 as [+1 +1 +1 -1]; the correct W4 code is [+1 -1 +1 -1].

**Worked example.**

The price of CDMA is length: every data bit goes out as N chips. With 4-chip codes the line carries 4 chips for each data bit, so a station's data rate is the **chip rate ÷ N**, where the **chip rate** is the number of chips the line sends per second. The take-home activity at the end of the module uses that rule with 8-chip codes.

The textbook figure prints station 2's code as [+1 +1 +1 −1] and d_2·c_2 as [−1 −1 −1 +1]. That is a misprint: the figure's own channel [−1 −1 −3 +1] and its decoding of station 2 both use [+1 −1 +1 −1], the W_4 row, and so does this lesson.

**What the misprint would do.**

The misprinted code is not orthogonal to c_1 = [+1 +1 +1 +1]: [+1 +1 +1 −1]·[+1 +1 +1 +1] = 1 + 1 + 1 − 1 = 2, not 0. Had station 2 really used it, it would send −1 × [+1 +1 +1 −1] = [−1 −1 −1 +1], the channel would be [−1 −3 −3 +1], and decoding station 1 would give −1 − 3 − 3 + 1 = −6, and −6 ÷ 4 = −1.5, which is no bit at all: part of station 2's signal leaks into station 1's result. **Decoding works only because the codes are orthogonal.**

**Remember:** The channel carries Σ dᵢ·cᵢ. To read station i, compute channel · cᵢ ÷ N: −1 means bit 0, +1 means bit 1, and 0 means station i was silent. Each data bit costs N chips, so data rate = chip rate ÷ N.

#### Quick check: CDMA decoding

*Chapter 3, slide 185 of 198 · quick check · id `ch3:check-cdma-decoding-292c`*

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

#### Decode a CDMA channel

*Label: Class activity E2 · Chapter 3, slide 186 of 198 · teaching slide · id `ch3:your-turn-decode-a-cdma-channel`*

**Class activity E2.**

Four stations use the W_4 chips:

c_1 = [+1 +1 +1 +1] c_2 = [+1 −1 +1 −1]
c_3 = [+1 +1 −1 −1] c_4 = [+1 −1 −1 +1]

Station 1 sends 1, station 2 sends 0, station 3 is silent, station 4 sends 1. What is on the channel? Decode stations 2 and 3.

The steps are those of the textbook example, with different data: turn each bit into a number, add every d·c chip by chip, then take the inner product with the wanted station's code and divide by N = 4. Try it before reading the working below.

**On the board:**

**Encoding**

| Station | Sends | d | d · c |
|---|---|---|---|
| 1 | bit 1 | +1 | [+1 +1 +1 +1] |
| 2 | bit 0 | −1 | [−1 +1 −1 +1] |
| 3 | silent | 0 | [0 0 0 0] |
| 4 | bit 1 | +1 | [+1 −1 −1 +1] |
| **Channel**, chip by chip: 1 − 1 + 0 + 1, 1 + 1 + 0 − 1, 1 − 1 + 0 − 1, 1 + 1 + 0 + 1 |   |   | **[+1 +1 −1 +3]** |

**Decoding**

| Station | Channel × code, element by element | Sum | ÷ 4 | Meaning |
|---|---|---|---|---|
| 2 | [+1 +1 −1 +3] × [+1 −1 +1 −1] = [+1 −1 −1 −3] | −4 | −1 | **bit 0** |
| 3 | [+1 +1 −1 +3] × [+1 +1 −1 −1] = [+1 +1 +1 −3] | 0 | 0 | **silent** |

Station 3 decodes to 0, not −1: a silent station adds nothing, while a bit 0 would have decoded to −4 ÷ 4 = −1. Stations 1 and 4 each give +4 ÷ 4 = +1, bit 1.

With CDMA worked through on new data, all three channelization methods are on the table. Each buys collision-free sharing at a different cost, and the comparison comes next.

#### FDMA, TDMA and CDMA side by side

*Label: Channelization compared · Chapter 3, slide 187 of 198 · teaching slide · id `ch3:fdma-tdma-and-cdma-side-by-side`*

FDMA, TDMA and CDMA all let several stations share one channel without collisions. They differ in what they split, and what they split decides their strengths and weaknesses.

|   | FDMA | TDMA | CDMA |
|---|---|---|---|
| **Each station gets** | Its own frequency band | Its own time slot in a repeating frame | Its own orthogonal code, same band, same time |
| **Advantages** | Simple, continuous transmission, low delay | Collision-free, efficient use of bandwidth, supports many stations | All send simultaneously, higher capacity, more robust to interference and noise, flexible and scalable |
| **Limitations** | A band is wasted if idle, needs guard bands, number of users limited by bandwidth | Needs precise time synchronization, a station waits for its turn, framing and slot overhead | More complex coding and decoding, needs code design and synchronization, higher processing cost |

Each limitation is the price of its split: a band held by a silent FDMA station sits idle, a TDMA station must hit its slot exactly, and a CDMA receiver must multiply and add N chips for every bit. CDMA's claims follow from the same arithmetic. **Capacity and flexibility:** a new station needs only an unused code, not a band or a slot cut out of the others. **Robustness:** noise that disturbs one chip moves the inner product by a little, but the sum over all N chips still lands close to −N, 0 or +N, so the bit is still read correctly. **Synchronization:** the receiver multiplies the channel chip by chip with a code, so the stations' chips must line up in time, or the products no longer cancel. **None of the three ever collides.**

Some summaries call channelization a kind of controlled access, since in both families the station does not decide alone. This module, like its opening slide and class activity E1, treats channelization as a family of its own: a share fixed in advance rather than a permission given frame by frame.

The take-home activity puts numbers on all three methods for one channel.

**Remember:** FDMA wastes the band of a silent station, TDMA needs precise time synchronization, and CDMA needs extra coding and decoding work. None of the three collide.

#### One channel, three ways to split it

*Label: Take-home activity · Chapter 3, slide 188 of 198 · teaching slide · id `ch3:one-channel-three-ways-to-split-it`*

**Take-home activity.**

A network of 4 stations (A, B, C and D) shares a channel with a total bandwidth of **12 MHz** and a transmission rate of **8 Mbps**. FDMA: four equal frequency bands, with a **0.5 MHz guard band** between adjacent bands. TDMA: one equal-duration time slot per station in a repeating frame of **20 ms**, with negligible guard time. CDMA: each station uses a unique orthogonal spreading code of length **8 chips**.

(a) Using FDMA, find the usable bandwidth allocated to each station. (b) Using TDMA, find the duration of each time slot and the maximum number of bits each station can send per frame, with 8 Mbps as the aggregate channel rate. (c) Using CDMA with a chip rate of 8 Mchips/s, find the maximum data rate per station. (d) Which technique lets all four stations transmit at the same time over the same frequency band? Explain how their signals are separated.

Each part uses one rule from the channelization slides: k bands need k − 1 guard bands; a TDMA station sends at the full rate for the length of its slot; a CDMA data bit costs as many chips as the code is long. Try each part before reading the working below.

(a) FDMA: 4 bands have 4 − 1 = 3 guard bands: 3 × 0.5 = 1.5 MHz. Usable: 12 − 1.5 = 10.5 MHz. Per station: 10.5 ÷ 4 = **2.625 MHz**

(b) TDMA: Slot: 20 ms ÷ 4 = **5 ms**. Bits per slot: 8 × 10^6 b/s × 5 × 10^−3 s = **40,000 bits** (40 kb), a quarter of the 8 × 10^6 × 20 × 10^−3 = 160,000 bits in a frame

(c) CDMA: Each data bit is spread over 8 chips: 8 Mchips/s ÷ 8 chips per bit = **1 Mbps**

(d): **CDMA**. Each station multiplies its data by its own orthogonal code, and the products add on the channel. To read one station, the receiver takes the inner product of the channel with that station's code and divides by 8; the other stations' codes give 0 and drop out

**Interactive model (described, since it runs only in the app):** Worked solution of the take-home activity (on the take-home slide, under the written working), static, no controls: 4 stations, 12 MHz, 8 Mbps. Three small multiples: (a) FDMA, four bands with three 0.5 MHz guard bands: (12 - 3 x 0.5) / 4 = 2.625 MHz each; (b) TDMA, a 20 ms frame of four 5 ms slots: 8 Mbps x 5 ms = 40,000 bits per slot; (c) CDMA, all four in the same band at the same time, 8 Mchips/s / 8 chips per bit = 1 Mbps each. Caption (d): only CDMA lets all four send at once in the same band; the receiver separates them with the inner product of the channel and each orthogonal code. The parameter slider version is for Practice.

**Worked example.**

Two slips to avoid. Subtracting 4 guard bands instead of 3 gives (12 − 2) ÷ 4 = 2.5 MHz, one gap too many. Dividing the CDMA chip rate by the 4 stations instead of by the 8-chip code length gives 2 Mbps: CDMA stations do not take turns with the chips, they all send at once.

**Remember:** In FDMA, guard bands sit only between adjacent bands, so k bands have k − 1 gaps. In TDMA, bits per slot = rate × slot time. In CDMA, data rate = chip rate ÷ chips per bit.

#### Module 5 in one picture

*Label: Module 5 summary · Chapter 3, slide 189 of 198 · teaching slide · id `ch3:module-5-in-one-picture`*

The module began with a problem: when every station decides alone when to send, two can send at once and both frames are lost. It answered with two families that take that decision away from the lone station.

**Controlled access**: reservation, polling and token passing. Permission comes before sending, so **no two stations ever send at once**. The price is overhead: a reservation frame of n minislots every interval; Poll, NAK, SEL and ACK frames; or the circulation and management of the token.

**Channelization**: FDMA splits frequency, TDMA splits time, CDMA splits by code. Each station's share is fixed ahead of time, so no station competes for another's share; but an idle band or slot is wasted in FDMA and TDMA, and in CDMA every bit costs N chips of coding and decoding.

Coming next: Chapter 4's Ethernet goes back to random access, CSMA/CD on a shared cable. Keep the module's question in mind there: **who decides when a station sends?** Later Ethernet connects every station by its own cable to a **switch**, a device that forwards each frame only towards its destination, and runs each cable **full-duplex**, with separate paths for sending and receiving. Then no two stations share a medium any more, and collisions disappear for the same reason they never happen in controlled access and channelization.

**Interactive model (described, since it runs only in the app):** Static summary, three panels, no controls: random access (the station decides alone: ALOHA, CSMA, CSMA/CD, CSMA/CA; collisions happen), controlled access (a permission decides: reservation, polling, token passing; no collisions, cost is control traffic), channelization (a fixed share decides: FDMA, TDMA, CDMA; no collisions, an idle share is wasted except in CDMA).

**Remember:** Controlled access gives a station permission before it sends (reservation, polling, token passing). Channelization gives each station a private share (FDMA, TDMA, CDMA). Either way, no two stations collide.

#### Practice from the book

*Label: Practice · Controlled access and channelization · Chapter 3, slide 190 of 198 · practice launcher · id `ch3:practice-s5`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q3-25.

### 3.6 Mixed review

#### All five parts, shuffled

*Label: Mixed review · Chapter 3, slide 191 of 198 · teaching slide · id `ch3:all-five-parts-shuffled`*

A question won't tell you which part of the chapter it comes from. These checks jump between framing, error control, protocols and access methods on purpose, so you practise picking the right tool, not just using it.

If one trips you up, the explanation names the part to go back to, and the **Practice** tab has the book's questions for every part.

#### Quick check: Review · framing

*Chapter 3, slide 192 of 198 · quick check · id `ch3:review-framing-114b`*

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

*Chapter 3, slide 193 of 198 · quick check · id `ch3:review-hamming-distance-57aa`*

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

*Chapter 3, slide 194 of 198 · quick check · id `ch3:review-crc-ef8f`*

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

*Chapter 3, slide 195 of 198 · quick check · id `ch3:review-csma-cd-and-chapter-4-26cf`*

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

*Chapter 3, slide 196 of 198 · quick check · id `ch3:review-access-methods-07dc`*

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

*Chapter 3, slide 197 of 198 · quick check · id `ch3:review-cdma-9ae2`*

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

*Chapter 3, slide 198 of 198 · finish slide · id `ch3:finish`*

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
- `crc_perf`: {generator, burst?:L} -> {r = degree, single (guaranteed?), odd (even number of terms = divisible by x+1), burst:{probability: 1 if L<=r, 1-(1/2)^(r-1) if L=r+1, 1-(1/2)^r if L>r+1; null (no guarantee) if the generator is not at least 2 bits ending in 1}}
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

**Scope:** the slide deck covers LAN basics and topologies, IEEE 802 (LLC and MAC sublayers, NIC), Ethernet evolution, Standard Ethernet (connectionless, unreliable, CRC-32, CSMA/CD 1-persistent), the frame format and lengths, link addressing hop by hop, MAC address notation, bit transmission order, unicast/multicast/broadcast, ARP (request broadcast, reply unicast), Manchester and differential Manchester, 10Base5/10Base2/10Base-T/10Base-F, efficiency = 1/(1+6.4a), Fast Ethernet and Gigabit Ethernet implementations and encodings, min and max frame length from Fmin/R >= 2dmax/S, bridged Ethernet and collision domains (bandwidth per station = rate / stations per domain), switched and full-duplex Ethernet, the bandwidth a LAN's users need (bits / seconds), common topologies.

*Reading: Forouzan, TCP/IP Protocol Suite 6e, Chapters 3 and 4 · 48 slides in the deck (14 quick checks), 12 book questions, sections: 0. Start, 1. LANs and IEEE 802, 2. The Ethernet frame, 3. Addresses and ARP, 4. Encoding and 10 Mbps cabling, 5. Efficiency, Fast and Gigabit, 6. Frame length and CSMA/CD, 7. Bridges and switches, 8. Mixed review*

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

*Label: ICS 343 · Chapter 4 · Chapter 4, slide 1 of 48 · title slide · id `ch4:local-area-networks`*

Chapter 3 built the data-link layer one job at a time: framing, error detection with a CRC, and CSMA/CD for sharing one cable. This chapter puts those jobs together in the LAN technology that won, **Ethernet**, and follows one Ethernet frame through its life: which fields it carries, how its addresses find the right station, how its bits become a signal on a cable, why it may be neither too short nor too long, and how bridges and switches finally stopped stations from talking over each other.

Stuck on a slide? Tap **Tutor** at the top. It knows which slide you are on, and it can explain an idea another way, give you a hint, or write you a new question.

### 4.1 LANs and IEEE 802

#### What a LAN is

*Label: Introduction · Chapter 4, slide 2 of 48 · teaching slide · id `ch4:what-a-lan-is`*

A **local area network** (LAN) is a computer network designed for a **limited geographic area**, such as one building or one campus. On its own a LAN joins only nearby machines, but today most LANs are connected to a WAN or to the Internet, so a LAN is the first and the last stretch of a much longer path.

How the stations of a LAN are wired together is its **topology**. There are four: bus, ring, star and hybrid, described in the table below. The drawing under the table lets you cut one cable in each: cut the shared cable of a bus and the stations on the two sides can no longer reach each other, cut the ring and the whole loop stops, but cut one cable of a star and only the station on that cable is lost.

**Many LANs, one winner**

In the 1980s and 1990s several kinds of wired LAN competed: **IBM Token Ring**, **Token Bus** (Token Ring's method run on a bus), **FDDI** (Fiber Distributed Data Interface, now mostly replaced by Gigabit Ethernet) and **ATM** (Asynchronous Transfer Mode). **Ethernet won** and is the dominant LAN technology today, in a line of ever faster generations: Ethernet at 10 Mbps, Fast Ethernet at 100 Mbps, Gigabit Ethernet at 1 Gbps and 10-Gigabit Ethernet. Wireless LANs (WLAN, the Wi-Fi in a building) sit beside them. This chapter is about the wired Ethernet family, and the first question about it is which layers its rules belong to.

**On the board:**

| Topology | How the stations are wired |
|---|---|
| **Bus** | One shared cable, and every station taps into it |
| **Ring** | Stations connected in a closed loop |
| **Star** | Each station has its own cable to a hub or switch in the middle. **This is how LANs are wired today** |
| **Hybrid** | A mix of bus, ring and star |

**Interactive model (described, since it runs only in the app):** Model: buttons switch between bus, ring, star and hybrid drawings, and a Cut a cable button shows what breaks (bus splits, ring stops, star loses only one station).

**Remember:** A LAN covers one building or campus and today is usually connected to the Internet. Of Token Ring, Token Bus, FDDI, ATM and Ethernet, Ethernet won: 10 Mbps, then Fast (100 Mbps), Gigabit (1 Gbps) and 10-Gigabit Ethernet.

#### Which layers Ethernet lives in

*Label: IEEE 802 · Chapter 4, slide 3 of 48 · teaching slide · id `ch4:which-layers-ethernet-lives-in`*

Chapter 3 split the data-link layer's work in two: **data-link control** (DLC: framing and error control on one link) and **media access control** (MAC: deciding who may use a medium that many stations share). A LAN standard needs exactly those jobs plus the cable itself, and nothing above them, because where a packet is finally headed is IP's job, not the LAN's.

That is why the IEEE's **Project 802**, started in 1985 by the IEEE Computer Society, defines LAN specifications **only in the physical layer and the data-link layer**. It splits the data-link layer into two sublayers, drawn on the right of the figure below:

- **LLC** (logical link control) is the upper sublayer. It gives the layer above one and the same interface whatever kind of LAN is underneath.
- **MAC** (media access control) is the lower sublayer. It is specific to each kind of LAN: Ethernet's MAC is CSMA/CD, Token Ring's is token passing. It also puts the addresses on the frame.

In each station the physical-layer and MAC work is done by its **network interface card** (NIC): every station on an Ethernet has its own NIC. Because the layers above see only LLC, Ethernet could later change everything below LLC without disturbing them, and it did, generation after generation.

**On the board:**

*Figure (drawn diagram). Labels: TCP/IP; IEEE 802; Data link; Physical; LLC; MAC.*

**Remember:** IEEE 802 defines LANs only in the physical and data-link layers, and splits the data-link layer into LLC on top (one interface for every LAN) and MAC below (the access method, specific to each LAN). Each station's NIC does the physical-layer and MAC work.

#### Faster every time, same frame

*Label: Ethernet evolution · Chapter 4, slide 4 of 48 · teaching slide · id `ch4:faster-every-time-same-frame`*

Ethernet was developed in the 1970s at Xerox's Palo Alto Research Center (PARC) by **Robert Metcalfe and David Boggs**. It was commercialized in the 1980s and has gone through several generations since, each one raising the data rate, as the table below shows: every generation up to 10-Gigabit Ethernet is **ten times** faster than the one before.

What made the upgrades painless is what stayed the same. Every generation is **compatible with the earlier ones**: it uses the **same 48-bit address**, the **same frame format**, the **same minimum and maximum frame lengths, 64 bytes and 1518 bytes**, and the same LLC, and it supports **auto-negotiation**, in which two NICs agree on a rate they both support. A 10 Mbps card and a 1 Gbps card can therefore still exchange frames. The layer split of IEEE 802 is what allowed it: the generations changed the physical layer, and in the fastest ones the MAC, but never the frame the layers above rely on.

The address, the frame format and the two lengths are the subject of the next sections, starting with the frame of the first generation, Standard Ethernet.

**On the board:**

| Generation | Rate | Year |
|---|---|---|
| Standard Ethernet | **10 Mbps** | 1980s |
| Fast Ethernet | **100 Mbps** | 1995 |
| Gigabit Ethernet | **1 Gbps** | 1999 |
| 10-Gigabit Ethernet | **10 Gbps** | 2002 |
| Newer generations | 40, 100, 200 and 400 Gbps | 2010 to present |

**Remember:** Every Ethernet generation keeps the 48-bit address, the frame format, the 64-byte minimum and 1518-byte maximum frame length and the LLC, and supports auto-negotiation; only the rate and what lies below LLC change.

#### Quick check: IEEE 802 layers

*Chapter 4, slide 5 of 48 · quick check · id `ch4:check-ieee-802-layers-d2b5`*

**Question:** The IEEE 802 standards for LANs are defined in which layers?

- **A.** Physical layer only
- **B.** Physical and data link layers (LLC and MAC)  (correct)
- **C.** Data link and network layers
- **D.** All five TCP/IP layers

**Answer:** B. Physical and data link layers (LLC and MAC)

**Why:** IEEE 802 stops at the **data link** layer and splits it into **LLC** and **MAC**. Everything above, from IP up, is outside IEEE 802.

**Why not the others:**
- A: LLC and MAC are part of the standard too, and they belong to the data link layer.
- C: The network layer (IP) is not part of IEEE 802.
- D: IEEE 802 covers only the bottom two layers.

**Hint:** Which layer does IEEE 802 split into two sublayers, and what lies above it?

*Source: Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 4*

#### Practice from the book

*Label: Practice · LANs and IEEE 802 · Chapter 4, slide 6 of 48 · practice launcher · id `ch4:practice-s1`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q4-1.

### 4.2 The Ethernet frame

#### What Standard Ethernet promises

*Label: Standard Ethernet · Chapter 4, slide 7 of 48 · teaching slide · id `ch4:what-standard-ethernet-promises`*

**Standard Ethernet** is the original Ethernet, with a data rate of **10 Mbps**. Before looking inside its frame, it helps to know what the frame is promised, and what it is not.

Its service is **connectionless and unreliable**, the same kind of service IP and UDP give. **Connectionless**: nothing is set up before a frame is sent, and each frame travels on its own. **Unreliable**: no frame is acknowledged and no frame is sent again.

Ethernet still notices damage. Each frame ends with a **CRC-32**, the cyclic redundancy check of Chapter 3 with a 32-bit remainder: the sender divides the frame's bits by a fixed generator (mod-2 division) and appends the remainder, and the receiver repeats the division and expects no remainder. A frame that fails the check is **dropped**. Ethernet **detects** errors but never **recovers** from them; if the data matters, a higher layer such as TCP notices that it is missing and sends it again. The figure below follows one damaged frame.

To share the cable, Standard Ethernet uses **CSMA/CD with the 1-persistent strategy**: a station listens before it sends, sends as soon as the cable is idle (1-persistent), keeps listening while it sends, and on a collision stops, sends a jam signal and waits a random backoff time before trying again.

**Step through** (4 steps):
1. The sender appends a **CRC-32** to the end of the frame, computed from every bit before it.
2. Noise on the cable flips some bits. Nobody notices yet.
3. The receiver recomputes the CRC from the bits it got. It **does not match** the CRC in the frame.
4. The frame is **dropped**: no acknowledgment, no complaint, no resend. Ethernet is **unreliable**. If the data matters, a higher layer such as TCP has to notice and resend it.

**Interactive model (described, since it runs only in the app):** Step-through: a frame with CRC-32 is hit by noise, the receiver recomputes the CRC, it mismatches, the frame is dropped with no ACK and no resend.

**Worked example.**

**How much does a burst of noise destroy?** Noise that touches even one bit of a frame makes its CRC check fail, so the whole frame is lost. At 10 Mbps, one bit lasts 1 ÷ 10,000,000 s = 0.1 µs, so a burst of noise lasting **1 ms** covers 0.001 × 10,000,000 = **10,000 bit times**. Every frame that overlaps those 10,000 bit times, even by one bit, is dropped and never resent by Ethernet.

What the CRC protects, and what CSMA/CD puts on the cable, is the frame, so its seven fields come next.

**Remember:** Standard Ethernet (10 Mbps) is connectionless and unreliable, like IP and UDP: CRC-32 detects a damaged frame, which is dropped and never resent. It shares the cable with 1-persistent CSMA/CD.

#### The seven fields

*Label: The frame · Chapter 4, slide 8 of 48 · teaching slide · id `ch4:the-seven-fields`*

Read the frame from left to right in the order its bytes leave the NIC; the arrow at the far left of the figure below points the way the frame travels. It has seven fields.

The first two only wake the receiver up. The **preamble** is 7 bytes, 56 bits of alternating 1s and 0s (10101010 repeated), a steady rhythm the receiver's clock locks onto. The **SFD** (start frame delimiter) is one byte, **10101011**: the same rhythm, but ending in 11, which flags "the frame starts now". Because these 8 bytes only prepare the receiver, they form a **physical-layer header**, and **they are not counted in the frame length**.

The frame itself is the other five fields:

- **Destination address**, 6 bytes. It comes first, so a station learns whether the frame is meant for it before the rest arrives.
- **Source address**, 6 bytes.
- **Type**, 2 bytes: which protocol the data belongs to, for example **IP**, **ARP** or **OSPF**, so the receiver knows where to hand the data.
- **Data and padding**, at least 46 and at most 1500 bytes.
- **CRC**, 4 bytes: the CRC-32 that detects damage.

**On the board:**

*Figure (drawn diagram). Labels: Preamble; 7; SFD; 1; Destination; address; 6; Source; Type; 2; Data and padding; 46 to 1500; CRC; 4; not counted (bytes); counted: 64 to 1518 bytes.*

**Worked example.**

**The two frame lengths.** Only the five counted fields add up. The fixed fields are 6 + 6 + 2 + 4 = **18 bytes**, so:

Shortest frame: 6 + 6 + 2 + 46 + 4 = **64 bytes** = 64 × 8 = **512 bits**

Longest frame: 6 + 6 + 2 + 1500 + 4 = **1518 bytes** = 1518 × 8 = **12,144 bits**

Any length in between is allowed: the Ethernet frame is a **variable-length frame**.

**Remember:** Preamble (7 bytes) and SFD (1 byte, 10101011) are a physical-layer header and are not counted. The frame is destination 6 + source 6 + type 2 + data 46 to 1500 + CRC 4: 64 to 1518 bytes (512 to 12,144 bits).

#### Change the data size: padding up to 46 bytes

*Label: Padding · Chapter 4, slide 9 of 48 · teaching slide · id `ch4:change-the-data-size-watch-the-padding`*

The data field has a floor of 46 bytes and a ceiling of 1500, but the layer above may hand Ethernet much less than 46 bytes, a short acknowledgment for example. Ethernet does not refuse it: it adds **padding bytes until the data field reaches 46**, so the frame still reaches the 64-byte minimum.

Padding: 46 − data bytes, when the data is under 46; otherwise none

Frame length: 18 + (data + padding), between 64 and 1518 bytes

The model below opens on 20 bytes of data. Drag the data size and the "Data and padding" field splits into its two parts. At 46 bytes the padding disappears; at 1500 bytes the frame reaches its ceiling; more than 1500 bytes does not fit in one frame, and the layer above has to split the data.

**Interactive model (described, since it runs only in the app):** Model built on the slide frame-format figure (Preamble, SFD, Destination address, Source address, Type, Data and padding, CRC). The student sets the data size (starts at 20 bytes) and the Data and padding field splits into data and padding; frame length updates. 20 bytes gives 26 padding and a 64-byte frame; 46 gives no padding and 64; 1500 gives 1518; over 1500 is invalid.

**Worked example.**

**20 bytes of data.** 20 is under 46, so the padding is 46 − 20 = **26 bytes**, and the frame is 6 + 6 + 2 + (20 + 26) + 4 = **64 bytes**.

**46 bytes and 1500 bytes.** No padding: 18 + 46 = **64 bytes** and 18 + 1500 = **1518 bytes**.

**Why a floor at all?.** A frame with less than 46 bytes of data could carry its message, so the floor is not about the data. It exists for CSMA/CD, which can hear a collision only while the sender is still sending; the frame-length section shows that a 64-byte frame lasts just long enough. The ceiling has a different reason, fairness, also taken up there.

**Remember:** Data under 46 bytes is padded up to 46, so no frame is shorter than 64 bytes. Data of 46 to 1500 bytes needs no padding, and the frame is data + 18 bytes.

#### Quick check: frame length

*Chapter 4, slide 10 of 48 · quick check · id `ch4:check-frame-length-5487`*

**Question:** An upper layer gives Ethernet 30 bytes of data. How long is the frame, not counting preamble and SFD?

- **A.** 48 bytes
- **B.** 56 bytes
- **C.** 64 bytes  (correct)
- **D.** 72 bytes

**Answer:** C. 64 bytes

**Why:** 30 is under 46, so **16 bytes of padding** are added (46 − 30). Then 6 + 6 + 2 + 46 + 4 = **64 bytes**.

**Why not the others:**
- A: 48 is 30 + 18, which forgets the padding. Data under 46 bytes is always padded up to 46.
- B: 56 adds the 8 bytes of preamble and SFD, which are not counted, and still skips the padding.
- D: 72 adds the preamble and SFD to 64. The question leaves them out.

**Hint:** What is the smallest the data field can ever be?

*Source: Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 19*

#### Practice from the book

*Label: Practice · The Ethernet frame · Chapter 4, slide 11 of 48 · practice launcher · id `ch4:practice-s2`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q4-6.

### 4.3 Addresses and ARP

#### Same packet, new frame on every link

*Label: Link addressing · Chapter 4, slide 12 of 48 · teaching slide · id `ch4:same-packet-new-frame-on-every-link`*

The frame's first two fields are a destination and a source address. They are **link-layer addresses**: they name stations on one link only, and that has a consequence when a packet crosses several links.

Think of a trip with a connecting flight. Your **passport** names you and stays the same the whole way. Your **boarding pass** is good for one leg only, so you get a new one at every stop. In a network, the IP addresses are the passport and the link-layer addresses are the boarding pass.

In the figure below, Alice (IP address N1, link-layer address L1) sends a packet to Bob (N8, L8) through two routers, R1 and R2. The packet's IP addresses stay **N1 and N8 from start to finish**. A link-layer address only means something on its own link, so each router takes the packet out of the arriving frame and builds a new frame for the next link: **the link-layer addresses change on every link**. Three different frames carry one unchanged packet.

**Step through** (3 steps):
1. **Link 1.** Alice (L1) hands the packet to R1 (L2). The frame carries **L2 | L1** (destination, source). The packet inside carries N1 | N8.
2. **Link 2.** R1 drops the old frame and builds a new one from its L4 to R2's L5. The new frame carries **L5 | L4**. The packet inside still carries N1 | N8.
3. **Link 3.** R2 sends from L7 to Bob at L8. The frame carries **L8 | L7**; the packet still carries N1 | N8.

**Interactive model (described, since it runs only in the app):** Step-through on the slide link-addressing figure: Link 1 frame L2 L1, Link 2 frame L5 L4, Link 3 frame L8 L7, and the datagram N1 N8 never changes.

**Worked example.**

**Mind the written order**, a common trap. IP addresses are written **source, then destination**: N1 | N8 on every link. Link-layer addresses are written **destination, then source**, the order of the frame's fields: L2 | L1 on Link 1, where L2 is R1 and L1 is Alice.

Each link-layer address belongs to one NIC, so the next question is what such an address looks like and how its bits travel.

**Remember:** IP addresses (the passport) stay the same from source to destination. Link-layer addresses (the boarding pass) change on every link. Frames write destination then source; IP writes source then destination.

#### Quick check: addresses per link

*Chapter 4, slide 13 of 48 · quick check · id `ch4:check-addresses-per-link-b4f7`*

**Question:** Alice's packet is on Link 2, between R1 (L4) and R2 (L5). What are the frame and packet addresses, in written order?

- **A.** Frame L4 | L5, packet N1 | N8
- **B.** Frame L5 | L4, packet N1 | N8  (correct)
- **C.** Frame L5 | L4, packet N4 | N5
- **D.** Frame L8 | L1, packet N1 | N8

**Answer:** B. Frame L5 | L4, packet N1 | N8

**Why:** The frame goes from L4 to L5, written **destination first**: L5 | L4. The packet keeps the original IP addresses, **source first**: N1 | N8.

**Why not the others:**
- A: Right addresses, wrong order. Link-layer addresses are written destination first.
- C: IP addresses never change hop by hop. N4 and N5 would belong to the routers.
- D: L1 and L8 appear only on the first and the last link.

**Hint:** Which addresses change on each link, and which never do?

*Source: Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 7 (its figure)*

#### How an address goes on the wire

*Label: Ethernet address · Chapter 4, slide 14 of 48 · teaching slide · id `ch4:how-an-address-goes-on-the-wire`*

The link-layer address of an Ethernet station comes from its NIC: the NIC fits inside the station and gives it an address of **6 bytes, 48 bits**. It is written in hexadecimal with a colon between the bytes, for example `4A:30:10:21:10:1A`.

**From hex to bits**

Each hexadecimal digit stands for exactly 4 bits, so each byte is two digits. For byte `4A`: 4 = 0100 and A (ten) = 1010, so 4A = **0100 1010**. Reading back reverses the steps: split the 8 bits into two groups of 4 and write one digit for each group.

**The order on the wire**

The way an address is sent is different from the way it is written. **Bytes** go out left to right, in their written order. But **inside each byte** the bits go out right to left: the rightmost bit, the least significant one, is sent first. So **every byte comes out reversed, and the byte order stays the same**. (Throughout this chapter a byte is written in the usual way, most significant bit on the left.)

The professor's example is the address `47:20:1B:2E:08:EE`, worked byte by byte in the table below. The figure under it magnifies byte 1, 47: written 01000111, sent 11100010.

**Interactive model (described, since it runs only in the app):** Static figure (no controls) on the slide How an address goes on the wire, address 47:20:1B:2E:08:EE: the six bytes in written order with an arrow (bytes leave in the order written); byte 1 = 47 magnified as written bits 01000111, lines crossing to the transmitted bits 11100010 (reversed inside the byte); the first bit on the wire is highlighted and annotated as the multicast bit (1 here, so the address is multicast). Caption: byte order stays, bit order inside every byte flips. The other bytes are in the table on the same slide (20 -> 00000100, 1B -> 11011000, 2E -> 01110100, 08 -> 00010000, EE -> 01110111).

**Worked example.**

| Hex | 47 | 20 | 1B | 2E | 08 | EE |
|---|---|---|---|---|---|---|
| Digits as 4 bits | 0100 0111 | 0010 0000 | 0001 1011 | 0010 1110 | 0000 1000 | 1110 1110 |
| Binary | 01000111 | 00100000 | 00011011 | 00101110 | 00001000 | 11101110 |
| **Transmitted** | **11100010** | 00000100 | 11011000 | 01110100 | 00010000 | 01110111 |

Each transmitted byte is its binary row read backwards: 01000111 read from the right is 11100010, and 00100000 read from the right is 00000100.

**Remember:** An Ethernet address is 6 bytes (48 bits), written in hex with colons. On the wire the bytes keep their order, but the bits inside each byte are reversed: least significant bit first.

#### Unicast, multicast, broadcast

*Label: Address types · Chapter 4, slide 15 of 48 · teaching slide · id `ch4:unicast-multicast-broadcast`*

Because each byte is sent reversed, the very first bit on the wire is the **rightmost bit of byte 1**, its least significant bit (LSB). Ethernet gives that bit a job: it says how many stations the frame is for.

- A **unicast** address names one station. The LSB of byte 1 is **0**.
- A **multicast** address names a group of stations. The LSB of byte 1 is **1**.
- The **broadcast** address names every station on the LAN. It is **forty-eight 1s**, written **FF:FF:FF:FF:FF:FF**. (Its LSB of byte 1 is 1 too: broadcast is the special group that contains everyone.)

The **source** address is **always unicast**, because a frame always comes from exactly one station. Only the **destination** can be unicast, multicast or broadcast.

**Reading the type at a glance**

Byte 1 is two hex digits, and the **second** digit holds its right 4 bits, so the rightmost bit of that digit is the LSB of byte 1. A number is odd exactly when its rightmost bit is 1. So: **second hex digit even means unicast, odd means multicast**.

**Worked example.**

`4A:30:10:21:10:1A`: the second digit is A = 1010, rightmost bit 0, even, so the address is **unicast**.

`47:20:1B:2E:08:EE`: the second digit is 7 = 0111, rightmost bit 1, odd, so the address is **multicast**. On the wire, byte 1 went out as 11100010: its first bit is that 1.

`FF:FF:FF:FF:FF:FF`: all 48 bits are 1, so it is **broadcast**.

**Remember:** Second hex digit of the destination even: unicast; odd: multicast; all 48 bits 1 (FF:FF:FF:FF:FF:FF): broadcast. The deciding bit, the LSB of byte 1, is the first bit on the wire. The source address is always unicast.

#### Who keeps the frame?

*Label: Address types at work · Chapter 4, slide 16 of 48 · teaching slide · id `ch4:who-keeps-the-frame`*

On a shared cable, every NIC receives every frame and reads its destination address, the first field. The address type decides what each NIC does next. A NIC **keeps** a frame whose destination is its own unicast address, a multicast group address that its station has joined, or the broadcast address. It **drops** every other frame, so the station never sees it.

The model below has four stations: B owns the unicast address 4A:30:10:21:10:1A, C and D have joined the multicast group 47:20:1B:2E:08:EE, and E belongs to neither. It opens on B's unicast address, 4A:30:10:21:10:1A, kept by B alone. Choose another destination, or flip the last bit of byte 1, and watch the type and the keepers change.

**Interactive model (described, since it runs only in the app):** Model on the slide Who keeps the frame?, built on the professor's Byte 1 ... Byte 6 figure with the LSB of Byte 1 marked (unicast: 0, multicast: 1). The student picks a destination or flips the last bit of Byte 1 and sees the type change and which of stations B, C, D, E keep the frame. 4A:30:10:21:10:1A is unicast (only B, its owner, keeps it); 47:20:1B:2E:08:EE is multicast (C and D, the group members, keep it); FF:FF:FF:FF:FF:FF is broadcast (all keep it); flipping 4A to 4B gives a multicast group nobody joined.

**Worked example.**

| Destination | Type, from the second digit | Kept by |
|---|---|---|
| `4A:30:10:21:10:1A` | A, even: unicast | B only, its owner |
| `47:20:1B:2E:08:EE` | 7, odd: multicast | C and D, the group members |
| `FF:FF:FF:FF:FF:FF` | all 1s: broadcast | B, C, D and E, every station |

Flipping the last bit of byte 1 turns 4A (0100 1010) into 4B (0100 1011): the same address with LSB 1, now a multicast group address that nobody in the model has joined, so no station keeps the frame.

**Remember:** Every NIC reads every destination address. A unicast frame is kept by its one owner, a multicast frame by the members of the group, and a broadcast frame by every station.

#### Finding a link-layer address from an IP address

*Label: ARP · Chapter 4, slide 17 of 48 · teaching slide · id `ch4:finding-a-mac-address-from-an-ip`*

To build the frame on Link 1 of her trip to Bob (L2 | L1), Alice needed L2, the link-layer address of R1. But routing tells a station only the **IP address** of the next machine. The **Address Resolution Protocol** (ARP) closes that gap: it **finds the link-layer address of another host or router in its own network**, given its IP address.

Picture walking into a full classroom looking for someone you have never seen. You call out "Who is Ahmed?", everyone hears you, and only Ahmed comes over and answers you directly. ARP works like that call, in two messages, followed in the figure below:

- The **ARP request** is **broadcast** (destination FF:FF:FF:FF:FF:FF). System A does not know which station owns the IP address N2, so it must ask every station: "Looking for the link-layer address of N2".
- The **ARP reply** is **unicast**. Only System B, which owns N2, answers, and it answers only A: "I am N2, my link-layer address is L2". B knows A's address from the source address field of the request.

With L2 known, A can build the frame and send the packet. What remains is how the frame's bits travel on the cable as a signal, the subject of the next section.

**Step through** (3 steps):
1. System A has a packet for IP address N2 but no link-layer address for it.
2. A **broadcasts** a request: "Looking for the link-layer address of N2." Every station on the LAN receives it.
3. Only System B owns N2, so only B answers, **unicast** to A: "I am N2, my link-layer address is L2." The other stations ignore the request.

**Interactive model (described, since it runs only in the app):** Step-through on the slide ARP figure: System A broadcasts a Request for the link-layer address of N2, only System B answers with a unicast Reply (L2).

**Remember:** ARP finds the link-layer address that belongs to an IP address on the same network. The request is broadcast, because the sender does not know which station owns the IP address; the reply is unicast, straight back to the station that asked.

#### Quick check: multicast address

*Chapter 4, slide 18 of 48 · quick check · id `ch4:check-multicast-address-18ef`*

**Question:** Which destination address is multicast?

- **A.** 4A:30:10:21:10:1A
- **B.** FF:FF:FF:FF:FF:FF
- **C.** 47:20:1B:2E:08:EE  (correct)
- **D.** 00:1C:2B:3D:4E:5F

**Answer:** C. 47:20:1B:2E:08:EE

**Why:** The second hex digit of **47** is **7** (0111), which is odd, so the LSB of byte 1 is 1: multicast.

**Why not the others:**
- A: The second digit is A (1010), which is even, so it is unicast.
- B: All F means all 48 bits are 1, which is the broadcast address.
- D: The second digit is 0, which is even, so it is unicast.

**Hint:** Look only at the second hex digit: is it even or odd?

*Source: Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 9*

#### Quick check: ARP

*Chapter 4, slide 19 of 48 · quick check · id `ch4:check-arp-effe`*

**Question:** How are the ARP request and reply sent?

- **A.** Both broadcast
- **B.** Request unicast, reply broadcast
- **C.** Request broadcast, reply unicast  (correct)
- **D.** Both unicast

**Answer:** C. Request broadcast, reply unicast

**Why:** A does not know who owns the IP address, so it asks **everyone** (broadcast). B knows exactly who asked, from the request's source address, so it answers **only A** (unicast).

**Why not the others:**
- A: B learns A's address from the request, so there is no reason to disturb every station with the reply.
- B: Backwards. A cannot unicast without the link-layer address it is trying to find.
- D: A unicast request needs the very link-layer address ARP is looking for.

*Source: Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 10*

#### Practice from the book

*Label: Practice · Addresses and ARP · Chapter 4, slide 20 of 48 · practice launcher · id `ch4:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): P4-2, P4-3.

### 4.4 Encoding and 10 Mbps cabling

#### The clock is hidden inside the signal

*Label: Manchester encoding · Chapter 4, slide 21 of 48 · teaching slide · id `ch4:the-clock-is-hidden-inside-the-signal`*

A frame's bits leave the NIC as a voltage on the cable, and the receiver must cut that voltage back into bits. Suppose a 1 were simply sent as high and a 0 as low. A long run of 0s would then be one flat line, and the receiver would have nothing to count with: it could easily lose track of how many bits went by.

**Encoding** here means a line code in which **each data bit is either low then high, or high then low, for equal time**. **Manchester encoding**, used in classic Ethernet (IEEE 802.3), **always has a transition in the middle of each bit**. The receiver locks its clock onto those mid-bit transitions, which is why Manchester is called **self-clocked**: the clock travels inside the data signal.

The direction of the middle transition carries the bit. The figure below draws the professor's example, the bits 1 0 1 0 0 1 1 1 0 0 1, in both conventions:

- **IEEE 802.3**: a 1 is **low then high**, a 0 is **high then low**.
- **G. E. Thomas**: the opposite, a 1 is high then low and a 0 is low then high.

The professor builds the G. E. Thomas signal with a small table: the Manchester value is the data bit XOR the clock, where the clock is 0 in the first half of each bit and 1 in the second half.

| Original data | Clock | Data XOR clock | Signal |
|---|---|---|---|
| 0 | 0, then 1 | 0, then 1 | low then high: copies the clock |
| 1 | 0, then 1 | 1, then 0 | high then low: inverts the clock |

There is an extra transition at the **boundary** between two equal bits, and none between two different bits. In IEEE 802.3, a 1 ends high and the next 1 starts low, so the signal must jump at the boundary; a 1 ends high and a following 0 starts high, so it need not. In the example 1 0 1 0 0 1 1 1 0 0 1 there are 4 such boundaries: between bits 4 and 5 (0 0), 6 and 7 (1 1), 7 and 8 (1 1), and 9 and 10 (0 0).

**Interactive model (described, since it runs only in the app):** Model on the slide The clock is hidden inside the signal: draws Clock, Data, Manchester (G. E. Thomas), Manchester (IEEE 802.3) and differential Manchester for bits the student types; default is the professor's example 1 0 1 0 0 1 1 1 0 0 1. IEEE 802.3: 1 is low then high, 0 high then low; G. E. Thomas the opposite; an extra transition at the boundary between two equal bits (4 in the example). Differential: transition at the start means 0, none means 1.

**Worked example.**

**Differential Manchester**, used in Token Ring (IEEE 802.5), keeps the mid-bit transition as the clock but moves the data to the **start** of the bit. **A transition at the beginning of a bit means 0; no transition there means 1.** Reading it means looking only at the bit boundaries: for the bits 1 0 1 0, the signal does not change at the start of the first bit, changes at the start of the second, does not change at the start of the third, and changes at the start of the fourth, while it changes in the middle of all four.

**Remember:** Manchester (IEEE 802.3) always has a transition in the middle of each bit, which carries the clock: 1 is low then high, 0 is high then low (G. E. Thomas: the opposite). Differential Manchester: a transition at the start of a bit means 0, none means 1.

#### Quick check: differential Manchester

*Chapter 4, slide 22 of 48 · quick check · id `ch4:check-differential-manchester-27b6`*

**Question:** In differential Manchester, how is a 0 sent?

- **A.** No transition in the middle of the bit
- **B.** A transition at the start of the bit  (correct)
- **C.** No transition at the start of the bit
- **D.** A low-to-high transition in the middle

**Answer:** B. A transition at the start of the bit

**Why:** The middle transition is always there, as the clock. The data sits at the start of the bit: **a transition there means 0**.

**Why not the others:**
- A: Both kinds of Manchester always change in the middle of every bit.
- C: No transition at the start means 1.
- D: That is plain IEEE 802.3 Manchester for a 1.

*Source: Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 11*

#### 10Base5, 10Base2, 10Base-T, 10Base-F: the name tells the spec

*Label: Standard Ethernet · Chapter 4, slide 23 of 48 · teaching slide · id `ch4:10basex-the-name-tells-you-the-spec`*

Manchester-encoded bits travel on one of four kinds of cable, the four common **Standard Ethernet implementations**. Each name reads like a code. **10** is the data rate, 10 Mbps. **Base** means baseband: the digital signal itself goes on the cable. The last part is either the maximum segment length in hundreds of metres (**5** for 500 m, **2** for about 200 m, in fact 185 m) or the medium (**T** for twisted pair, **F** for fiber).

**On the board:**

| Name | Topology | Cable | Max. segment | Nodes per segment | Advantage |
|---|---|---|---|---|---|
| **10Base5** | Bus | Thick coax | 500 m | 100 | Original cable; now obsolete |
| **10Base2** | Bus | Thin coax | **185 m** | 30 | No hub needed |
| **10Base-T** | Star | Twisted pair (UTP) | 100 m | 1024 | Cheapest system |
| **10Base-F** | Star | Fiber optics | **2000 m** | 1024 | Best between buildings |

**Worked example.**

**How each one is wired**

**10Base5** is a bus of thick coaxial cable, at most 500 m, with a cable end (terminator) at both ends. Each station connects through a **transceiver** clamped onto the coax and a transceiver cable of at most 50 m. **10Base2** is a bus of thinner coax, at most 185 m, that runs right up to each station and joins it through a T-connector; again both cable ends are terminated. **10Base-T** is a star: each station has **two pairs of UTP cable** to a 10Base-T hub, at most 100 m. **10Base-F** is a star too, with **two fiber-optic cables** from each station to a 10Base-F hub, at most 2000 m.

The table tells a story: the first two are shared coax buses, and the later two moved to a star around a hub, cheap twisted pair for short runs and fiber for long ones. A hub only repeats each frame to all its ports, so the stations of a 10Base-T star still share one cable's worth of 10 Mbps, exactly like a bus. How much of those 10 Mbps does useful work is the next question.

**Remember:** 10Base5 (thick coax, 500 m) and 10Base2 (thin coax, 185 m) are buses; 10Base-T (two UTP pairs, 100 m) and 10Base-F (two fibers, 2000 m) are stars around a hub. 10 = 10 Mbps, Base = baseband, 5 and 2 = hundreds of metres, T and F = the medium.

#### Practice from the book

*Label: Practice · Encoding and 10 Mbps cabling · Chapter 4, slide 24 of 48 · practice launcher · id `ch4:practice-s4`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q4-2.

### 4.5 Efficiency, Fast and Gigabit

#### How much of the time is useful

*Label: Efficiency · Chapter 4, slide 25 of 48 · teaching slide · id `ch4:how-much-of-the-time-is-useful`*

On a shared Standard Ethernet, part of the time is lost to collisions and to waiting, so not all of the 10 Mbps carries delivered frames. The fraction that does is the **efficiency**, and it depends on one ratio, **a**, which compares two times:

- The **propagation delay**: how long one bit needs to travel the length of the medium, distance ÷ propagation speed.
- The **transmission delay**: how long the sender needs to put a whole frame onto the medium, frame size ÷ data rate.

Ratio: a = propagation delay ÷ transmission delay = **the number of frames that can fit on the medium**

Efficiency: **Efficiency = 1 / (1 + 6.4 × a)**

The 6.4 is a constant of the efficiency model for Standard Ethernet; take it as given. What matters is the direction: the bigger a is, the lower the efficiency.

**Worked example.**

**The professor's example.** Standard Ethernet at **10 Mbps** (10 × 10⁶ bps, since 1 Mbps = 10⁶ bps), a medium **2500 m** long, a frame of **512 bits**, and a signal speed in the cable of **2 × 10⁸ m/s**.

Propagation delay: 2500 ÷ (2 × 10⁸) = 0.0000125 s = **12.5 µs**

Transmission delay: 512 ÷ 10⁷ = 0.0000512 s = **51.2 µs**

a: 12.5 ÷ 51.2 = **0.244** (the professor rounds it to 0.24)

Efficiency: 1 / (1 + 6.4 × 0.244) = 1 / (1 + 1.5625) = 1 / 2.5625 = 0.390, about **39%**

With the rounded a = 0.24 the result is the same: 1 / (1 + 1.536) = 1 / 2.536 = 0.394, about 39%. So only about 39% of the 10 Mbps carries frames in the professor's network.

A bit's travel time from one end to the other is the propagation delay alone only on a bare cable. If equipment on the path (a repeater, for example) adds its own delay, the bit's end-to-end time is the propagation delay plus that equipment delay.

**Remember:** a = propagation delay ÷ transmission delay (frames that fit on the medium); efficiency = 1 / (1 + 6.4a). The professor's example: 12.5 µs ÷ 51.2 µs = 0.244, efficiency about 39%.

#### Stretch the cable or speed up: efficiency drops

*Label: Efficiency · Chapter 4, slide 26 of 48 · teaching slide · id `ch4:stretch-the-cable-watch-efficiency-drop`*

Why should a large a hurt? While a frame's first bit is still travelling, the stations it has not yet reached hear an idle cable and may start their own frames. The propagation delay is that blind window, and the transmission delay is the useful time each frame buys. When a is small, the whole medium hears a frame almost at once, compared with how long the frame lasts; when a is large, many frames' worth of time pass inside the blind window, and collisions and idle gaps eat the channel.

The model below draws the cable against the length of one frame on the wire. It opens on the professor's case, 2500 m, 512 bits and 10 Mbps (a = 0.244, efficiency 39%). Drag the cable length, the frame size or the rate and the working updates.

**Interactive model (described, since it runs only in the app):** Model on the slide Stretch the cable or speed up: cable length, frame size and rate. It draws the cable against the length of one frame on the wire (a = how many frames fit on the medium) and shows the working. Opens on the professor's example 2500 m, 512 bits, 10 Mbps: propagation 12.5 us, transmission 51.2 us, a = 0.244, efficiency 39.0%. The slide's table: 500 m gives 76.2%, 5000 m 24.2%; 512 bits at 100 Mbps on 2500 m give a = 2.44 and about 6%.

**Worked example.**

Keep 512 bits at 10 Mbps, so the transmission delay stays 51.2 µs, and change only the length:

| Length | Propagation delay | a | 1 + 6.4a | Efficiency |
|---|---|---|---|---|
| 500 m | 500 ÷ (2 × 10⁸) = 2.5 µs | 2.5 ÷ 51.2 = 0.0488 | 1.3125 | **76.2%** |
| 2500 m | 12.5 µs | 0.244 | 2.5625 | **39.0%** |
| 5000 m | 25 µs | 25 ÷ 51.2 = 0.488 | 4.125 | **24.2%** |

A faster rate does the same damage as a longer cable, because it shortens the frame in time. Send the same 512 bits at 100 Mbps over the same 2500 m: the transmission delay drops to 512 ÷ 10⁸ = 5.12 µs, a = 12.5 ÷ 5.12 = 2.44, and the efficiency falls to 1 / (1 + 15.625) = 1 / 16.625, about **6%**. A faster Ethernet that keeps the same frames therefore needs a shorter network, which is exactly what Fast Ethernet did.

**Remember:** A longer cable or a shorter frame (in time) makes a bigger and the efficiency smaller: 500 m gives 76.2%, 2500 m 39.0%, 5000 m 24.2% at 10 Mbps with 512-bit frames.

#### 100 Mbps: same MAC, new physical layer

*Label: Fast Ethernet · Chapter 4, slide 27 of 48 · teaching slide · id `ch4:100-mbps-same-mac-new-physical-layer`*

**Fast Ethernet** (1990s) made Ethernet ten times faster while changing as little as possible. It **kept the MAC unchanged**: the same frame, the same CSMA/CD. It made its changes in the **physical layer**, the cables and the encodings, **and it reduced the network size**, for the reason just seen: at 100 Mbps the same 512-bit frame lasts a tenth as long, so the cable must shrink to match (the frame-length section works out by how much).

The common Fast Ethernet implementations form a small tree: **100Base-X**, which covers **100Base-TX** (copper) and **100Base-FX** (fiber), and, on its own branch, **100Base-T4**.

**On the board:**

| Implementation | Medium | Medium length | Wires | Encoding |
|---|---|---|---|---|
| **100Base-TX** | STP in the table (two Cat 5 UTP in the encoding figure) | 100 m | 2 | 4B5B + MLT-3 |
| **100Base-FX** | Fiber | 185 m | 2 | 4B5B + NRZ-I |
| **100Base-T4** | UTP (Cat 3) | 100 m | **4** | Two 8B/6T |

Two oddities on the slide: the table lists 100Base-TX on STP while the encoding figure shows two Cat 5 UTP cables, and 100Base-FX is listed at 185 m, while real 100Base-FX fiber reaches about 2 km (this last point is not from the course slides). Follow the professor's values unless your instructor says otherwise.

**Worked example.**

**How the bits are encoded**

**100Base-TX and 100Base-FX** both start with **4B/5B**: the 100 Mbps of data enter the encoder as four streams of 25 Mbps (4 × 25 = 100 Mbps), and every 4 data bits are replaced by a 5-bit code group, chosen so that long runs of 0s never occur and the receiver keeps its clock (the same worry Manchester solved). Five bits for every four means the line carries 100 × 5 ÷ 4 = **125 Mbps**. Then the two differ in how the 125 Mbps become a signal:

- **100Base-TX** uses **MLT-3** (Multi-Level Transmission, 3 levels) on two **Cat 5 UTP** cables, one for each direction. Cat 5 UTP is a cable standard widely used for wired networking.
- **100Base-FX** uses **NRZ-I** (Non-Return to Zero, Inverted) on two fibers: a transition (a voltage or light change) represents a 1, and no transition represents a 0.
- **100Base-T4** needs no 4B/5B: two **8B/6T** encoders spread the 100 Mbps over **4 category 3 UTP** pairs, older and cheaper cable.

**Remember:** Fast Ethernet kept the MAC, changed the physical layer and reduced the network size. TX: 4B5B + MLT-3, 2 wires, 100 m; FX: 4B5B + NRZ-I, fiber, 185 m; T4: two 8B/6T over 4 Cat 3 UTP pairs, 100 m. 4B5B turns 100 Mbps into 125 Mbps on the line.

#### 1 Gbps: this time the MAC changed

*Label: Gigabit Ethernet · Chapter 4, slide 28 of 48 · teaching slide · id `ch4:1-gbps-this-time-the-mac-changed`*

Gigabit Ethernet, standard **IEEE 802.3z**, raised the data rate to **1 Gbps**. Like Fast Ethernet, it keeps the same address length, the same frame format and the same maximum and minimum frame length. Unlike Fast Ethernet, it **changed the MAC**.

Shrinking the network once more would not have worked: at 1 Gbps a 512-bit frame lasts only 512 ÷ 10⁹ s = 0.512 µs, far too short to outlast a round trip on any useful length of cable. So Gigabit Ethernet has **two modes**: **half-duplex**, shared and still with CSMA/CD, which is in practice **ignored**, and **full-duplex**, which is **mostly used**: each station has its own separate sending and receiving links to a switch, so collisions cannot happen (the last section of this chapter shows how). Its physical layer also became complicated. Later came **10-Gigabit Ethernet**, standard **802.3ae**.

The implementations form a tree like Fast Ethernet's: **1000Base-X** covers SX, LX and CX, and **1000Base-T** is on its own branch.

**On the board:**

| Implementation | Medium | Medium length | Wires | Encoding |
|---|---|---|---|---|
| **1000Base-SX** | Fiber, short wave | 550 m | 2 | 8B/10B + NRZ |
| **1000Base-LX** | Fiber, long wave | **5000 m** | 2 | 8B/10B + NRZ |
| **1000Base-CX** | STP | 25 m | 2 | 8B/10B + NRZ |
| **1000Base-T** | UTP | 100 m | 4 | 4D-PAM5 |

The slide table writes "1000Base-T4" in its last row; it is the 1000Base-T of his tree, four-pair UTP with 4D-PAM5.

**Worked example.**

**Reading the three generations together.** The frame never changed. What changed is the medium and the way bits become a signal: Manchester on all four 10 Mbps implementations; 4B5B with MLT-3 or NRZ-I, or 8B/6T, at 100 Mbps; 8B/10B with NRZ, or 4D-PAM5, at 1 Gbps. The letters still tell the medium: S and L for short-wave and long-wave fiber, C for copper STP, T for twisted-pair UTP. The longest reach of all three tables is 1000Base-LX, 5000 m of long-wave fiber.

**Remember:** Fast Ethernet kept the MAC; Gigabit Ethernet (802.3z) changed it, keeping the address, frame format and frame lengths, with half-duplex (ignored) and full-duplex (mostly used). SX 550 m, LX 5000 m, CX 25 m (8B/10B + NRZ); 1000Base-T 100 m, 4 wires, 4D-PAM5.

#### Quick check: Fast vs Gigabit

*Chapter 4, slide 29 of 48 · quick check · id `ch4:check-fast-vs-gigabit-086e`*

**Question:** Which is TRUE about Fast Ethernet compared with Gigabit Ethernet?

- **A.** Both kept the MAC unchanged
- **B.** Fast Ethernet kept the MAC; Gigabit Ethernet changed it  (correct)
- **C.** Gigabit Ethernet changed the frame format
- **D.** Fast Ethernet changed the minimum frame to 512 bytes

**Answer:** B. Fast Ethernet kept the MAC; Gigabit Ethernet changed it

**Why:** Fast Ethernet changed only the physical layer (and the network size). Gigabit Ethernet **changed the MAC**, with half-duplex and full-duplex modes.

**Why not the others:**
- A: Gigabit Ethernet changed the MAC.
- C: Every generation keeps the same frame format.
- D: The minimum frame stays 64 bytes (512 bits) in every generation.

*Source: Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slides 16 and 18*

#### Quick check: longest reach

*Chapter 4, slide 30 of 48 · quick check · id `ch4:check-longest-reach-6445`*

**Question:** Which reaches the longest cable length?

- **A.** 10Base-F
- **B.** 100Base-FX
- **C.** 1000Base-SX
- **D.** 1000Base-LX  (correct)

**Answer:** D. 1000Base-LX

**Why:** **1000Base-LX**, long-wave fiber, reaches **5000 m**.

**Why not the others:**
- A: 10Base-F reaches 2000 m.
- B: 100Base-FX is listed at 185 m in the professor's table.
- C: 1000Base-SX (short-wave fiber) reaches 550 m.

*Source: Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 18*

#### Practice from the book

*Label: Practice · Efficiency, Fast and Gigabit · Chapter 4, slide 31 of 48 · practice launcher · id `ch4:practice-s5`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): P4-4.

### 4.6 Frame length and CSMA/CD

#### Why a frame can't be too short

*Label: Bus topology · Chapter 4, slide 32 of 48 · teaching slide · id `ch4:why-a-frame-cant-be-too-short`*

Two promises are now due: why the frame has a 64-byte floor, and by how much Fast Ethernet had to shrink the network. Both come from one rule. The professor gives the reason for the two limits in one phrase: Ethernet restricts the minimum and maximum frame length **to provide fairness and correct operation of CSMA/CD**. The minimum is for CSMA/CD.

Picture a row of stations on one bus cable. CSMA/CD detects a collision only **while the sender is still transmitting**: once its last bit is out, it stops listening and assumes the frame got through. Take the worst case. A starts sending. B, at the far end of the cable, a distance d away, hears nothing yet and starts just before A's first bit arrives, almost d/S seconds later, where S is the propagation speed. The two signals collide right next to B, and B's signal still has to travel the whole distance d back to A. So A hears the collision almost **2d/S** after it started, one full round trip. If A finished sending before that, it never learns that its frame was destroyed, and nobody sends it again. So, as the professor puts it, **A's frame should last at least until B's frame reaches A**:

Rule: **F_min / R ≥ 2 × d_max / S**

Symbols: F_min = minimum frame size; R = Ethernet's transmission rate, e.g. 10 Mb/s; d_max = maximum Ethernet segment length; S = propagation speed (2 × 10⁸ m/s)

The left side is how long the shortest frame lasts; the right side is the round trip on the longest segment. Chapter 3 wrote the same rule as T_fr ≥ 2 × T_p.

**Worked example.**

**Standard Ethernet.** F_min = 64 bytes = 512 bits, R = 10 Mbps = 10⁷ bps, S = 2 × 10⁸ m/s.

Frame time: 512 ÷ 10⁷ = 0.0000512 s = **51.2 µs**

Solve for d_max: d_max ≤ 51.2 µs × S ÷ 2 = 0.0000512 × 2 × 10⁸ ÷ 2 = **5120 m**

So a 64-byte frame at 10 Mbps protects a segment of up to 5120 m. Read the other way, for a given segment the rule fixes the smallest frame: F_min ≥ 2 × d_max × R ÷ S. The professor's values are **F_min = 64 bytes**, which with 18 bytes of header and CRC leaves a **minimum payload of 46 bytes**, the floor that padding fills.

**Remember:** CSMA/CD hears a collision only while sending, so the shortest frame must last a round trip on the longest segment: Fmin / R ≥ 2 × dmax / S. At 10 Mbps, 512 bits last 51.2 µs, so dmax = 5120 m.

#### Can A hear the collision?

*Label: Collision timing · Chapter 4, slide 33 of 48 · teaching slide · id `ch4:can-a-hear-the-collision`*

The space-time figure below draws that worst case to scale, in the professor's colours. A is at the left end of the cable and B at distance d; time runs downward. A's frame is the amber band and B's frame the blue band; each band slopes because a signal needs time to travel along the cable. The bracket on the left marks the round trip 2d/S.

The figure opens on the limit case: A sends 64 bytes at 10 Mbps, which last 51.2 µs, and B is at d = 5120 m, so B's frame reaches A after 2 × 5120 ÷ (2 × 10⁸) s = 51.2 µs, at the very moment A's last bit leaves. Drag B along the cable, anywhere from 1000 to 7000 m (the arrow keys move it too):

- **B closer**, at 3000 m: B's frame reaches A after 2 × 3000 ÷ (2 × 10⁸) s = 30 µs, while A is still sending, so **A hears the collision**, stops and backs off.
- **B farther**, at 6000 m: B's frame reaches A after 60 µs, but A stopped sending at 51.2 µs, 8.8 µs earlier. **A never finds out** that its frame was lost.

**Interactive model (described, since it runs only in the app):** Space-time figure on the slide Can A hear the collision?: A at left, B at distance d on the cable, time down; A's frame (amber) and B's frame (blue) as bands, 2d/S bracket at the left. Fixed values: 64 bytes at 10 Mbps (A sends for 51.2 us), S = 2x10^8 m/s; B starts at d/S, just before A's first bit arrives. Opens complete at d = 5120 m = dmax, where B's frame reaches A at exactly 51.2 us, as A's last bit leaves. One handle: the student drags B along the cable (1000 to 7000 m, arrow keys on the handle): closer (3000 m: 30 us), A is still sending when B's frame arrives and hears the collision; farther (6000 m: 60 us), A stopped at 51.2 us and never learns its frame was lost. Optional Play runs the timeline. Caption: Fmin/R >= 2dmax/S. Use the calc op csma for other numbers.

**Remember:** A hears the collision only if B's frame reaches A (after 2d/S) while A is still sending. At 10 Mbps a 64-byte frame lasts 51.2 µs, which covers B up to 5120 m.

#### Same frame, 10× faster: the network shrinks

*Label: Compare · Chapter 4, slide 34 of 48 · teaching slide · id `ch4:same-frame-10-faster`*

Now the promise from Fast Ethernet. Every Ethernet generation keeps the 64-byte (512-bit) minimum frame. But at a higher rate the same 512 bits are over sooner, and the round trip must still fit inside them. With F_min and S fixed, the only thing left to shrink in F_min / R ≥ 2 × d_max / S is the cable:

Rearranged: d_max = F_min × S ÷ (2 × R)

| Rate R | 512 bits last | d_max = 512 × 2 × 10⁸ ÷ (2 × R) |
|---|---|---|
| 10 Mbps | 512 ÷ 10⁷ = 51.2 µs | **5120 m** |
| 100 Mbps | 512 ÷ 10⁸ = 5.12 µs | **512 m** |
| 1 Gbps | 512 ÷ 10⁹ = 0.512 µs | **51.2 m** |

Every tenfold rise in rate cuts the longest segment tenfold. The cut from 5120 m to 512 m is the "reduced network size" of Fast Ethernet, and at 1 Gbps 51.2 m is too short to be useful, which is why Gigabit Ethernet changed the MAC and runs full-duplex instead.

**Two ways out.** Chapter 3's class activity D5 kept the network size fixed and let the minimum frame grow with the rate (512, 5120, 51,200 bits). Ethernet chose the other way: it kept the 64-byte frame, for compatibility between generations, and let the network shrink.

The model below draws the three buses to scale; its slider changes F_min from 64 to 512 bytes.

**Interactive model (described, since it runs only in the app):** Model on the slide Same frame, 10x faster: three buses drawn to scale for 10 Mb/s, 100 Mb/s and 1 Gb/s with the same minimum frame; dmax = Fmin x S / 2R. For 512 bits: 5120 m, 512 m, 51.2 m. A slider changes Fmin from 64 to 512 bytes.

**Remember:** With the 512-bit minimum frame kept, dmax = Fmin × S ÷ (2R): 5120 m at 10 Mbps, 512 m at 100 Mbps, 51.2 m at 1 Gbps. Faster Ethernet with the same frames needs a smaller network.

#### Why a maximum: taking turns

*Label: Maximum frame · Chapter 4, slide 35 of 48 · teaching slide · id `ch4:why-a-maximum-taking-turns`*

The other half of the professor's phrase is **fairness**, and it explains the maximum frame size. On a shared cable only one station sends at a time, and nobody can cut in until the current frame ends. A cap on the frame size means that every waiting station gets its turn soon. The limits are **min = 64 bytes and max = 1518 bytes** (without preamble and SFD), that is, a **minimum payload of 46 bytes and a maximum payload of 1500 bytes**.

In the model below, A has 12,000 bytes to send and B has one 64-byte frame waiting. It opens with the real limit of 1500 bytes of data per frame; the buttons change the limit to 4000 bytes or remove it, and the timeline shows how long B waits.

The slide's figure writes F_max = 1500 Bytes. That is the largest data field; the largest frame is 1518 bytes, as his own bullet says.

**Interactive model (described, since it runs only in the app):** Model on the slide Why a maximum: taking turns: A has 12,000 bytes, B one 64-byte frame. Buttons set the most data per frame (1500, 4000, no maximum); a timeline of the shared cable shows A split into frames and B waiting until A's first frame ends (1500: 1518-byte frame, 12,144 bits, 1.21 ms; no maximum: 12,018 bytes, 96,144 bits, 9.61 ms at 10 Mbps).

**Worked example.**

**With the maximum (1500 bytes of data).** A's 12,000 bytes go out as 12,000 ÷ 1500 = 8 frames. A's first frame is 1518 bytes = 1518 × 8 = 12,144 bits, which at 10 Mbps last 12,144 ÷ 10⁷ s = **1.21 ms**; then the cable is idle and B can send.

**With no maximum.** A sends all 12,000 bytes in one frame of 12,000 + 18 = 12,018 bytes = 96,144 bits, which last 96,144 ÷ 10⁷ s = **9.61 ms**, and B waits all that time.

**Remember:** The maximum frame (1518 bytes, 1500 of data) exists for fairness: at 10 Mbps no station holds the cable for more than about 1.21 ms per frame. The minimum (64 bytes, 46 of data) exists for CSMA/CD.

#### Quick check: why a minimum frame

*Chapter 4, slide 36 of 48 · quick check · id `ch4:check-why-a-minimum-frame-d156`*

**Question:** Why does Ethernet have a MINIMUM frame length?

- **A.** So no station hogs the cable
- **B.** So the sender is still sending when a collision can reach it  (correct)
- **C.** To leave room for a 46-byte header
- **D.** So CRC-32 has enough bits

**Answer:** B. So the sender is still sending when a collision can reach it

**Why:** The frame must last at least the round trip **2d / S**. Otherwise a collision can come back after the sender has finished, and nobody resends the frame.

**Why not the others:**
- A: That is the reason for the MAXIMUM (fairness).
- C: 46 bytes is the minimum data. The header (addresses and type) is 14 bytes.
- D: A CRC works on frames of any length.

*Source: Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 19*

#### Quick check: minimum frame

*Chapter 4, slide 37 of 48 · quick check · id `ch4:check-minimum-frame-100-mbps`*

**Question:** A 100 Mbps bus segment is 1000 m long, and S = 2 × 10⁸ m/s. What is the smallest frame that lets CSMA/CD detect every collision?

- **A.** 64 bytes
- **B.** 125 bytes  (correct)
- **C.** 500 bytes
- **D.** 1000 bytes

**Answer:** B. 125 bytes

**Why:** F_min ≥ 2 × d_max × R ÷ S = 2 × 1000 × 10⁸ ÷ (2 × 10⁸) = **1000 bits**, and 1000 ÷ 8 = **125 bytes**. The round trip is 2 × 1000 ÷ (2 × 10⁸) s = 10 µs, and 10 µs at 100 Mbps is 1000 bits.

**Why not the others:**
- A: 64 bytes (512 bits) last only 5.12 µs at 100 Mbps, shorter than the 10 µs round trip.
- C: 500 bytes is 4000 bits, four times what the 10 µs round trip needs. (500 bits would be the one-way trip of 5 µs.)
- D: 1000 is the answer in bits; the question asks for bytes.

**Hint:** Find the round trip 2d/S first, then count how many bits fit into it at 100 Mbps.

*Source: Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 19*

#### Practice from the book

*Label: Practice · Frame length and CSMA/CD · Chapter 4, slide 38 of 48 · practice launcher · id `ch4:practice-s6`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): P4-6.

### 4.7 Bridges and switches

#### A bridge splits the collisions

*Label: Bridged Ethernet · Chapter 4, slide 39 of 48 · teaching slide · id `ch4:a-bridge-splits-the-collisions`*

Every rule of the last two sections exists because the stations of one Ethernet share one cable. The set of stations whose frames can collide with each other is a **collision domain**, and all the stations in one collision domain share its 10 Mbps.

The professor's figure starts from 12 computers on one bus (without bridging): one collision domain, so when all 12 are busy each gets on average 10 ÷ 12 = **0.83 Mbps**. A **bridge** cuts the bus in two and joins the halves. It passes a frame to the other half only when the frame's destination is there, so a collision on one side never reaches the other. With the bridge between stations 6 and 7 there are two collision domains of 6 stations, each with its own 10 Mbps: 10 ÷ 6 = **1.67 Mbps** per station.

The professor names the two **benefits of bridging: separating collision domains, and raising the bandwidth**. His collision-domain figure goes further, with a bridge of four ports: four domains of 3 stations, so **the collision domain becomes much smaller and the probability of collision is reduced**, and each station gets 10 ÷ 3 = **3.33 Mbps**.

The figure below opens on the two-domain case. Drag the bridge to another gap (domains of k and 12 − k stations, each labelled with 10 ÷ k Mbps per station) or pull it off the cable to get back the single domain.

**Interactive model (described, since it runs only in the app):** Figure on the slide A bridge splits the collisions: the professor's 12 computers on one bus, 10 Mbps Ethernet. Opens on the bridged case: a bridge between stations 6 and 7, two dashed collision domains labelled 'Domain: 6 stations, 1.67 Mbps each'. The bridge is the only control: the student drags it to another gap (domains of k and 12-k stations, each labelled with 10/k Mbps each) or pulls it off the cable (one domain of 12 stations, 0.83 Mbps each). Keyboard: arrows move it, Escape removes it. The slide text also works the professor's four-port bridge: 4 domains of 3 stations, 3.33 Mbps each.

**Remember:** A bridge separates collision domains and raises the bandwidth: the stations of one domain share its 10 Mbps. 12 stations: 0.83 Mbps each; bridged into 2 domains of 6: 1.67 Mbps; 4 domains of 3: 3.33 Mbps.

#### A switch is a bridge with many ports

*Label: Switched Ethernet · Chapter 4, slide 40 of 48 · teaching slide · id `ch4:a-switch-is-a-bridge-with-many-ports`*

Take the bridge to its limit: give every station a port of its own. A **layer 2 switch** (L2 switch) is an **N-port bridge** with additional sophistication that allows faster handling of frames. With one station on each port, **each station is its own collision domain** and has the full 10 Mbps to itself.

One collision is still possible. If the cable between a station and its switch port is shared by the two directions (half duplex), the station and the switch can start sending to each other at the same moment, and their frames collide on that cable, so CSMA/CD is still needed there.

**Full-duplex switched Ethernet** removes that last collision. It **uses two links** between each station and the switch: **one to transmit and one to receive**. Sending and receiving never share a wire, so nothing can collide and there is **no need for CSMA/CD**. Both directions run at full speed at once, so each station gets 10 Mbps out plus 10 Mbps in: full duplex **doubles the bandwidth from 10 to 20 Mbps**.

The model below shows a switch with five stations; toggle one link between half duplex and full duplex to compare.

**Interactive model (described, since it runs only in the app):** Model on the slide A switch is a bridge with many ports, from the professor's full-duplex figure: a switch with five stations, each with a Transmit and a Receive link. The student toggles one shared link (half duplex: both ends sending collide, CSMA/CD needed, 10 Mbps) against two links (full duplex: no collision, no CSMA/CD, 10 + 10 = 20 Mbps).

**Remember:** A layer 2 switch is an N-port bridge: one station per port means one collision domain per station. Full duplex adds a separate transmit and receive link, so nothing collides, CSMA/CD is not needed, and each station gets 10 + 10 = 20 Mbps.

#### Who gets how much bandwidth, and how much is needed

*Label: Bandwidth · Chapter 4, slide 41 of 48 · teaching slide · id `ch4:who-gets-how-much-bandwidth`*

The bus, the bridge, the switch and full duplex follow one rule: **each station gets the rate divided by the number of stations in its collision domain**, and full duplex adds a second direction. The four small drawings below show the same 12 busy stations on 10 Mbps Ethernet four ways:

| Network | Stations per collision domain | Each station gets |
|---|---|---|
| One bus, no bridge | 12 | 10 ÷ 12 = 0.83 Mbps |
| Bridge, two domains | 6 | 10 ÷ 6 = 1.67 Mbps |
| Switch, half duplex | 1 | 10 ÷ 1 = 10 Mbps |
| Switch, full duplex | 1, with no collisions | 10 out + 10 in = 20 Mbps |

**Interactive model (described, since it runs only in the app):** Static small multiples (no controls) on the slide Who gets how much bandwidth: the same 12 busy stations on 10 Mbps Ethernet four ways. No bridge: 1 collision domain, 12 share 10 Mbps, 0.83 Mbps each. Bridge: 2 domains of 6, 1.67 Mbps each. Switch: 12 domains, 1 station per port, 10 Mbps each. Full-duplex switch: no collisions, no CSMA/CD, 10 out + 10 in = 20 Mbps each. Caption: each station gets 10 Mbps divided by the stations in its collision domain. The slide also works a demand example: 20 employees, a 5 MB file 6 times in 8 hours = 166,667 bps, plus 5 streams of 200 kbps = 1,000,000 bps.

**Worked example.**

**How much does a LAN need?**

The other side of the question is demand: add up how many bits per second the users need, then compare with what each design gives. Data rate = bits ÷ seconds, with 1 MB = 10⁶ bytes = 8 × 10⁶ bits.

**Example.** 20 employees each download a 5 MB file 6 times in an 8-hour day. Bits per day: 20 × 6 × 5 × 10⁶ × 8 = 4.8 × 10⁹ bits. Seconds in 8 hours: 8 × 3600 = 28,800 s. Rate: 4.8 × 10⁹ ÷ 28,800 = **166,667 bps**. If in addition 5 of them stream at 200 kbps at the same time, that adds 5 × 200,000 = **1,000,000 bps**. Total about 1.17 Mbps, well within one shared 10 Mbps domain; heavier demand is what calls for bridges and switches.

**Remember:** Each station gets 10 Mbps ÷ the stations in its collision domain; a switch gives each station 10 Mbps, full duplex 20 Mbps. Demand = total bits ÷ seconds, summed over the users.

#### How LANs are built today

*Label: Topologies · Chapter 4, slide 42 of 48 · teaching slide · id `ch4:how-lans-are-built-today`*

Once switches took over, LANs became arrangements of stars around switches. The professor's last figure shows the common LAN topologies, drawn below with switches as labelled boxes:

- **a. Point-to-point**: two stations on one link.
- **b. Star**: stations around one switch.
- **c. Two stars**: two switches joined by a link, each with its own stations.
- **d. Hierarchy of stars**: a top switch joins lower switches, the way a building joins each floor's switch to a core switch.

Every one of them is built from stars, the topology the chapter started with, in which cutting one cable loses only one station. **The shared bus is history**, and with full-duplex links to switches, so are the collisions that shaped the Ethernet frame. The frame itself, its seven fields, its addresses and its 64 to 1518 bytes, is still the same.

**Interactive model (described, since it runs only in the app):** Static figure on the last slide (How LANs are built today), from the professor's Common LAN Topologies figure, no controls: four labelled drawings with switches as labelled boxes and stations as small boxes: a. Point-to-point (two stations on one link), b. Star (three stations around one switch), c. Two stars (two switches joined by a link, each with three stations), d. Hierarchy of stars (a top switch linked to two lower switches, each with three stations). Point: every modern LAN is built of stars around switches; the shared bus is history.

**Remember:** Today's LANs are point-to-point links, stars, two stars or hierarchies of stars, all built around switches; the shared bus is history, but the Ethernet frame is unchanged.

#### Quick check: switch domains

*Chapter 4, slide 43 of 48 · quick check · id `ch4:check-switch-domains-2f5f`*

**Question:** A 12-port switch has one station per port, all full duplex. How many collision domains, and is CSMA/CD needed?

- **A.** 1 domain, CSMA/CD needed
- **B.** 2 domains, CSMA/CD needed
- **C.** 12 domains, CSMA/CD needed
- **D.** 12 domains, CSMA/CD not needed  (correct)

**Answer:** D. 12 domains, CSMA/CD not needed

**Why:** Each port is its own domain, so there are **12**. Full duplex uses separate transmit and receive links, so **nothing can collide** and CSMA/CD is not needed.

**Why not the others:**
- A: One domain is a plain bus or hub, where all 12 stations can collide with each other.
- B: Two domains is a bridge with two segments.
- C: The count is right, but full duplex removes the need for CSMA/CD.

*Source: Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 23*

### 4.8 Mixed review

#### Quick check: Review · efficiency

*Chapter 4, slide 44 of 48 · quick check · id `ch4:review-efficiency-0fa6`*

**Question:** 10 Mbps, 512-bit frame, 1000 m cable, S = 2×10⁸ m/s. Efficiency = 1/(1 + 6.4a) is about:

- **A.** 39%
- **B.** 52%
- **C.** 62%  (correct)
- **D.** 76%

**Answer:** C. 62%

**Why:** Propagation = 1000 ÷ (2 × 10⁸) = **5 µs** and transmission = 512 ÷ 10⁷ = **51.2 µs**, so a = 5 ÷ 51.2 = 0.0977 and efficiency = 1 / (1 + 0.625) = 1 / 1.625 ≈ **61.5%**.

**Why not the others:**
- A: 39% is the professor's 2500 m example.
- B: Check a: 5 ÷ 51.2 ≈ 0.098, not 0.15.
- D: 76% is what a 500 m cable gives.

*Source: Adapted from Ch4 slides (261-Ch04-LANs.pdf), slide 15, efficiency example (1000 m cable instead of 2500 m)*

#### Quick check: Review · Ethernet service

*Chapter 4, slide 45 of 48 · quick check · id `ch4:review-ethernet-service-0cf1`*

**Question:** Which statement about Standard Ethernet is FALSE?

- **A.** It is connectionless
- **B.** It resends frames that fail the CRC check  (correct)
- **C.** It uses CSMA/CD, 1-persistent
- **D.** Its frames are variable length

**Answer:** B. It resends frames that fail the CRC check

**Why:** Ethernet is unreliable. CRC-32 only **detects** errors, and a bad frame is **dropped**, never resent.

**Why not the others:**
- A: True. Ethernet sets up no connection before sending a frame.
- C: True. Standard Ethernet shares the cable with 1-persistent CSMA/CD.
- D: True. Frames range from 64 to 1518 bytes.

*Source: Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 6*

#### Quick check: Review · source address

*Chapter 4, slide 46 of 48 · quick check · id `ch4:review-source-address-8328`*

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

*Label: Practice · Mixed review · Chapter 4, slide 47 of 48 · practice launcher · id `ch4:practice-s8`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): P4-5.

#### Finish

*Chapter 4, slide 48 of 48 · finish slide · id `ch4:finish`*

### 4.calc Calculator operations used by the in-app tutor

The app's tutor computes numbers with these operations (input -> output). Listed so you know what the deck can calculate.

- `mac`: {address} -> binary, transmitted bits (each byte reversed), type (unicast, multicast, broadcast)
- `efficiency`: {length_m, frame_bits, rate_bps, speed_mps?} -> propagation and transmission delay, a, efficiency 1/(1+6.4a)
- `csma`: {rate_bps, frame_bits?, distance_m?, speed_mps?} -> dmax_m, fmin_bits, collision_detected
- `frame`: {data_bytes} -> padding and frame length
- `manchester`: {bits} -> levels per bit for ieee, thomas, differential

## Chapter 6: Connecting Devices and VLANs

**Scope:** the slide deck covers the three device categories by layer (hub/repeater layer 1, bridge/L2 switch layers 1-2, router/L3 switch layers 1-3, gateway), repeaters regenerating signals without filtering, hubs as multiport repeaters with no MAC address, hierarchy of hubs to pass the 100 m 10Base-T limit, bridges/L2 switches filtering by MAC and never changing MAC addresses, switch vs hub (filtering, collisions, mixed rates and media with the same frame format), transparent switches and IEEE 802.1d (forwarding, learning, loop-free), the learning algorithm (flood unknown destination, forward known, learn from source), the loop problem with redundant switches, the spanning tree algorithm (smallest ID root, shortest paths by hop count, forwarding vs blocking ports, no cables move), the textbook example where S3 ports 2 and 3 and S5 port 1 block, routers (two addresses per interface, act only if destination MAC matches, rewrite MACs because MACs are local), hub vs switch vs router table, VLANs (rewiring problem, logical grouping by software, across switches, a VLAN is a broadcast domain, membership by interface numbers, MAC addresses or combination, manual/semiautomatic/automatic configuration, table maintenance, frame tagging, TDM, IEEE 802.1Q 1996, advantages cost and time, virtual work groups, security).

*Reading: Forouzan, TCP/IP Protocol Suite 6e, Chapter 6 · 51 slides in the deck (11 quick checks), 24 book questions, sections: 0. Start, 1. Hubs and repeaters, 2. Switches, 3. Loops and spanning tree, 4. Routers, 5. VLANs, 6. Mixed review*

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

*Label: ICS 343 · Chapter 6 · Chapter 6, slide 1 of 51 · title slide · id `ch6:connecting-devices-and-vlans`*

Chapter 4 built a LAN: stations that share one medium, send frames addressed by MAC address, and lose time to collisions when two of them send at once. This chapter is about the boxes that join cables and LANs together. Each box is defined by **how many layers it can read**, and that one fact decides everything it can do. A hub reads only bits, a switch also reads MAC addresses, and a router also reads IP addresses.

Along the way you meet a switch that teaches itself where every station is, a backup switch that can fill a network with endless copies of one frame, the spanning tree that stops it, and the VLAN, which regroups people without moving a single cable. By the end you can place hubs, switches and routers in the layers, explain how a switch learns and forwards, describe loops and the spanning tree, and say what a VLAN is and why a company uses one.

Tap **Tutor** at the top on any slide to get it explained another way, a hint, or a new question.

#### Practice from the book

*Label: Practice · Start · Chapter 6, slide 2 of 51 · practice launcher · id `ch6:practice-s0`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): CA6-W1.

### 6.1 Hubs and repeaters

#### Shout, ask, or mail?

*Label: Warm-up · Chapter 6, slide 3 of 51 · teaching slide · id `ch6:shout-ask-or-mail`*

**Class activity 1.**

You must deliver one message to one person. Match each way to a network device, using the word bank **Hub**, **Switch**, **Router**: shout across the open office; ask a receptionist who knows every desk; send it through the post office to another building.

Ask who hears the message each way. **Shouting** reaches everyone in the office, and only the person whose name you call keeps it: that is a **hub**, which sends everything to everyone. The **receptionist** knows which desk each person sits at and carries the message to that one desk: that is a **switch**, which knows which port leads to each station. The **post office** carries the message out of your building into another one: that is a **router**, which connects separate networks.

The three ways differ in one thing, **how much the deliverer understands about the address**. Tap each way below and watch who ends up hearing the message.

**Interactive model (described, since it runs only in the app):** Model on Class activity 1 (Shout, ask, or mail?): the student taps Shout across the open office (= hub: everyone hears, only the target keeps it), Ask a receptionist (= switch: only the one desk gets it) or Post office to another building (= router: connects separate networks) and a small office scene shows who hears the message.

**Remember:** Shout = hub: everyone hears it and only the target keeps it. Receptionist = switch: it knows which desk. Post office = router: it connects separate networks.

*Source: Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 3, activity 1 (warm-up)*

#### How many layers each device understands

*Label: Three categories · Chapter 6, slide 4 of 51 · teaching slide · id `ch6:how-many-layers-each-device-understands`*

How much a device understands about an address depends on how far up the five-layer stack it can read. A device that reads only the **physical layer** sees a stream of bits and nothing else. A device that also reads the **data-link layer** can open the frame header and read the MAC addresses in it. A device that also reads the **network layer** can read the IP addresses inside the packet, which name a station anywhere in the internet. **More layers means more intelligence**, and the connecting devices sit at different heights:

- **Repeaters and hubs** operate in the physical layer only.
- **Bridges**, also called **L2 switches** (layer-2 switches), have the physical and data-link layers.
- **Routers**, also called **L3 switches**, have the bottom three layers.
- **Gateways** can work in all five layers. They are named here to complete the picture and are not used again in this chapter.

So in this chapter "switch" means the layer-2 device, the bridge. The rest of the chapter climbs the stack one device at a time, starting at the bottom with the device that sees only bits.

**On the board:**

*Figure (drawn diagram). Labels: Application; Transport; Network; Data link; Physical; Gateway; Router; Switch; Hub.*

**Remember:** Hub = layer 1, the bits. Switch = layers 1 and 2, so it reads MAC addresses. Router = layers 1, 2 and 3, so it also reads IP addresses.

#### A repeater regenerates, it doesn't amplify

*Label: Repeater · Chapter 6, slide 5 of 51 · teaching slide · id `ch6:a-repeater-regenerates-it-doesnt-amplify`*

Start at the bottom, with the problem a repeater solves. A signal loses strength and picks up noise as it travels along a cable, so after a long run its square pulses arrive rounded and shrunken, and the receiver can no longer tell a 1 from a 0. That is why 10Base-T, the Ethernet of Chapter 4, allows at most 100 m of cable between a station and its hub.

A **repeater** connects two segments of one LAN at the physical layer and **regenerates** the signal: it decides which bit each damaged pulse was meant to be and sends out a fresh, full-strength copy of the original bit pattern. Each segment can then be as long as one cable allows, so the LAN covers more ground.

**Why regenerate, not amplify.**

An amplifier makes everything louder, the noise included, so the damage travels on. A repeater rebuilds the bits, so the noise ends at the repeater, like retyping a smudged note instead of photocopying it.

**On the board:**

*Figure (drawn diagram). Labels: Left to right; Repeater; Corrupted signal; Regenerated signal; Right to left.*

The repeater works in both directions, and that is all it does. It lives only in the physical layer, so it has no idea that the bits form frames. Every frame it receives is forwarded **without filtering**: it cannot read an address, so it can never decide that a frame does not need to cross. Segment 1 and Segment 2 are still one LAN, and a frame sent on either is a frame on both.

A repeater has two ports. Give it many ports, wired as a star, and it becomes the most common physical-layer device of all, the hub.

**Remember:** A repeater regenerates the original bits instead of amplifying the noise, and it forwards every frame with no filtering.

#### A hub is a multiport repeater

*Label: Hub · Chapter 6, slide 6 of 51 · teaching slide · id `ch6:a-hub-is-a-multiport-repeater`*

A **hub**, in its simplest form, is a **multiport repeater** wired as a star: every station has its own cable to the hub. Whatever arrives on one port is regenerated and sent out of **every other port**, so a hub is a multiport broadcast device.

Take four stations, A, B, C and D, on one hub, and let A send a frame addressed to B. The hub sends the frame to B, C and D alike. B reads the destination MAC address, finds its own address, and keeps the frame. C and D read the same destination, find an address that is not theirs, and discard the frame. The hub itself never read the address: a repeater or hub **regenerates the signal, has no filtering capability and no MAC address**. Of the three copies it sent, two were wasted on stations that threw them away.

In the figure below A sends. Tap a receiver and count the copies; the Switch setting previews the device of the next section, which sends one copy only.

**Interactive model (described, since it runs only in the app):** Model on the professor's hub figure (A, B, C, D on one hub) and switching-table figure: A sends, the student taps B, C or D as the receiver and toggles Hub or Switch. Hub: every other station gets a copy, the target keeps it, the other two discard it (2 copies wasted). Switch: table lookup, out of the one port only (A=1, B=2, C=3, D=4), 0 wasted.

**Remember:** A hub sends every frame out of every other port. Only the station whose MAC address matches the destination keeps it, and the others discard it.

#### Quick check: who gets a hub frame

*Chapter 6, slide 7 of 51 · quick check · id `ch6:check-who-gets-a-hub-frame-bdb7`*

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

#### Stacking hubs to go further

*Label: Hierarchy of hubs · Chapter 6, slide 8 of 51 · teaching slide · id `ch6:stacking-hubs-to-go-further`*

One hub covers one cable length around it: 10Base-T allows **100 m** from a station to its hub. Because a hub regenerates the signal, the cable leaving it can run another 100 m, so hubs can be connected to hubs to build **multiple levels of hierarchy** and extend the length of the network.

In the hierarchy below, a top hub feeds two lower hubs, and each lower hub serves three stations. A frame from a station on the left to a station on the right crosses four cables: station to its hub, that hub to the top hub, the top hub to the other lower hub, and that hub to the receiver. Each can be up to 100 m, so the two stations can be up to 4 × 100 = 400 m apart, where two stations on one hub are at most 2 × 100 = 200 m apart.

What stacking does **not** do is divide the network. Every hub repeats every bit out of every port, so a frame from any of the six stations reaches all five others, through all three hubs. A **collision domain**, in Chapter 4's terms, is the set of stations whose frames can collide because they share one medium, and here all six stations are **one collision domain**, however many hubs are stacked. Tap a station to see how far its signal goes.

**Interactive model (described, since it runs only in the app):** Model on the professor's hierarchy-of-hubs figure (top hub, two lower hubs, three stations each): tapping a station shows its signal repeated by all three hubs to all 5 other stations, so it is one collision domain. Each cable is at most 100 m, so two levels of hubs give 4 x 100 = 400 m end to end versus 2 x 100 = 200 m on one hub.

**Remember:** Hubs connected under a top hub stretch the network past the 100 m cable limit, but every station under every hub is still in one collision domain.

#### Quick check: hub hierarchy

*Chapter 6, slide 9 of 51 · quick check · id `ch6:check-hub-hierarchy-89ae`*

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

#### Practice from the book

*Label: Practice · Hubs and repeaters · Chapter 6, slide 10 of 51 · practice launcher · id `ch6:practice-s1`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q6-3.

### 6.2 Switches

#### The receptionist who knows every desk

*Label: Bridges and L2 switches · Chapter 6, slide 11 of 51 · teaching slide · id `ch6:the-receptionist-who-knows-every-desk`*

To split a network, a device has to look at a frame and decide **not** to send it somewhere. That takes the data-link layer, and the device that has it is the **switch**, the textbook's bridge or L2 switch. In the physical layer it acts like a hub and regenerates the signal. In the data-link layer it reads each frame's **destination MAC address** and looks it up in a **switching table**, which pairs each station's address with the port that leads to it. Then it sends the frame out of that one port. Keeping a frame off every port where it is not needed is called **filtering**, and it limits collisions, because a frame that never reaches a cable cannot collide there.

**On the board:**

**The switching table**

| Station | Address | Port |
|---|---|---|
| A | 71:2B:13:45:61:41 | 1 |
| B | 71:2B:13:45:61:42 | 2 |
| C | 64:2B:13:45:61:12 | 3 |
| D | 64:2B:13:45:61:13 | 4 |

**Worked example.**

A, at 71:2B:13:45:61:41 on port 1, sends a frame to B. The frame arrives at port 1 with destination **71:2B:13:45:61:42**. The switch finds that address in the second row of its table, next to port 2, and sends the frame **out of port 2 only**. C on port 3 and D on port 4 never see it. The frame leaves exactly as it arrived: **the switch never changes the MAC addresses in the frame**, it only chooses the port.

Two consequences follow. A switch can connect **different physical layers**, for example a copper segment and a fiber segment, because it regenerates the signal separately on each port. But every port must share the **same data-link layer**, the same MAC addressing and frame format, because the frame passes through unchanged. Filtering is the whole difference from a hub, and the next slide sets the two side by side.

**Remember:** A switch filters: it looks up the destination MAC address in its switching table and sends the frame out of that one port. It never changes the MAC addresses in the frame.

#### Why the switch replaced the hub

*Label: Switch vs hub · Chapter 6, slide 12 of 51 · teaching slide · id `ch6:why-the-switch-replaced-the-hub`*

Put a hub and a switch side by side, each with the same four stations, and filtering changes everything else:

**On the board:**

|   | Hub | Switch |
|---|---|---|
| **Filtering** | None: a frame leaves every port | By MAC: only the right port |
| **Collisions** | Shared medium: collisions possible | None: send any time |
| **Mixed rates and media** | No | Yes, if the frame format is the same |

With a hub, all four stations share one medium, so two stations that send at the same moment collide, and Chapter 4's CSMA/CD has to sort it out. With a switch, each station has its own cable to its own port, and in full duplex each cable has a separate path in each direction (Chapter 4), so nothing is shared and each station can send at any time with **no collisions**.

A switch can also connect devices with **different data rates and media**, for example twisted pair at 10 Mbps on one port and fiber at 100 Mbps on another. A hub repeats each bit the moment it arrives, so every port must run at one rate. A switch receives the whole frame before it sends it on, so it can send it at the speed of the outgoing link, and as long as the **frame format stays the same** the frame needs no translation.

The line "no collisions: send any time" holds for full-duplex links.

**Remember:** A switch removes collisions on full-duplex links and can join different rates and media, as long as the frame format stays the same.

#### Quick check: switch facts

*Chapter 6, slide 13 of 51 · quick check · id `ch6:check-switch-facts-7381`*

**Question:** Which statement about a layer-2 switch is TRUE?

- **A.** It changes the source MAC address to its own
- **B.** It needs every connected station to be configured with its address
- **C.** It can connect a 10 Mbps twisted-pair link to a 100 Mbps fiber link if the frame format is the same  (correct)
- **D.** It works only in the physical layer

**Answer:** C. It can connect a 10 Mbps twisted-pair link to a 100 Mbps fiber link if the frame format is the same

**Why:** A switch can join different **rates and media** as long as the **frame format** is the same.

**Why not the others:**
- A: Switches never change MAC addresses. Routers do.
- B: A transparent switch is invisible to the stations. Nothing needs configuring.
- D: A switch has both the physical and data-link layers.

*Source: Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 13*

#### Invisible on purpose

*Label: Transparent switches · Chapter 6, slide 14 of 51 · teaching slide · id `ch6:invisible-on-purpose`*

Everything a switch does depends on its switching table, so where does the table come from? An administrator could type every station's address and port by hand, but then every new laptop, and every laptop that moves, would need the administrator again. The switches in this chapter are instead **transparent switches**: the stations **never know the switch is there**. Nobody configures a station to use it, and a switch can be added or removed with no reconfiguration, because the switch builds its forwarding table automatically and updates it by itself when stations are added or removed.

The standard for transparent switches is **IEEE 802.1d**, and it sets three criteria:

**On the board:**

1 Forwarding: Frames move from one station to another

2 Learning: The table is built automatically from traffic

3 Loop-free: Loops in the system must be prevented

Forwarding is what the switching table already does: send each frame out of the port that leads to its destination. Learning, how the table fills itself, comes next. Loop-free gets a section of its own, because learning is exactly what makes a loop dangerous.

**Remember:** A transparent switch is invisible to the stations. IEEE 802.1d asks three things of it: forwarding, learning (the table builds itself from traffic) and loop-free.

#### How a switch teaches itself

*Label: Learning · Chapter 6, slide 15 of 51 · teaching slide · id `ch6:how-a-switch-teaches-itself`*

A new switch starts with an **empty table**. Every frame carries two addresses, and the switch uses each for a different job: the **destination** says where to send the frame, and the **source** says what to learn. A frame from A that arrives on port 1 proves that A can be reached through port 1, so the switch writes "A, port 1" into its table.

For each frame there are two cases:

- **Case 1**: the destination is **not** in the table. The switch sends the frame out of all other ports, every port except the one it arrived on. This is **flooding**. If the source is not in the table, the switch adds it.
- **Case 2**: the destination **is** in the table. The switch forwards the frame only out of the matching port. If the source is not in the table, the switch adds it.

**Why flood instead of drop.**

The switch cannot know where an unknown station is, but sending the frame everywhere except back where it came from is sure to reach it, just as a hub would. As soon as that station sends anything, its source address teaches the switch its port, so flooding lasts only until a station has spoken once.

**Interactive model (described, since it runs only in the app):** Figure on the professor's Learning: building the table example, complete on load: A->D flood 2,3,4 learn A port 1; D->B flood 1,2,3 learn D port 4; B->A forward port 1 learn B port 2; C->D forward port 4 learn C port 3.

**Worked example.**

Hosts A, B, C and D sit on ports 1, 2, 3 and 4, the table is empty, and four frames arrive in this order:

| Frame | Destination in the table? | Action | Learns | Table after |
|---|---|---|---|---|
| **A → D** | D: no (table empty) | **Flood** ports 2, 3, 4 | A, port 1 | A 1 |
| **D → B** | B: no | **Flood** ports 1, 2, 3 | D, port 4 | A 1, D 4 |
| **B → A** | A: yes, port 1 | Forward port 1 only | B, port 2 | A 1, D 4, B 2 |
| **C → D** | D: yes, port 4 | Forward port 4 only | C, port 3 | A 1, D 4, B 2, C 3 |

The second frame floods out of ports 1, 2 and 3 because it arrived on port 4. After four frames the switch knows every station, and from then on it only forwards.

**Remember:** The destination decides where the frame goes: unknown, flood out of every other port; known, that one port. The source decides what the switch writes into its table.

#### Watch the table fill

*Label: Class activity 3 · Chapter 6, slide 16 of 51 · teaching slide · id `ch6:watch-the-table-fill`*

**Class activity 3.**

**Be the switch.** Hosts A to D are on ports 1 to 4, and the table starts empty. Four frames arrive in this order: **A → B**, **B → A**, **C → A**, **D → C**. For each one: flood or forward, and what does the switch learn? Hint: unknown destination, flood; known destination, one port.

Take the frames one at a time, reading the destination for the action and the source for the lesson.

- **A → B.** The table is empty, so B is unknown: **flood** out of ports 2, 3 and 4. The source is A on port 1, so the switch learns **A, port 1**.
- **B → A.** A was learned from the first frame, so **forward** out of port 1 only. Learns **B, port 2**.
- **C → A.** A is still at port 1: **forward** out of port 1 only. Learns **C, port 3**.
- **D → C.** C was learned from the third frame, at port 3: **forward** out of port 3 only. Learns **D, port 4**.

Only the first frame floods. **Each frame's source makes a later destination known**: the first frame taught the switch where A is, just in time for the second and third, and the third taught it where C is, just in time for the fourth. After 4 frames the switch knows all four stations. The figure below shows the four frames side by side; tap a panel to replay one.

**Interactive model (described, since it runs only in the app):** Worked solution of Class activity 3 (Be the switch): hosts A-D on ports 1-4, table empty at the start, frames in the activity's order: 1 A->B Flood ports 2,3,4, learns A port 1; 2 B->A Forward port 1 only, learns B port 2; 3 C->A Forward port 1 only, learns C port 3; 4 D->C Forward port 3 only, learns D port 4. Only the first frame floods. Complete on load; Play it and tap-a-panel replay the frames. The answer-it-yourself version is in Practice (Class activities, Act 3).

**Remember:** A → B floods (ports 2, 3, 4) and learns A, port 1. B → A, C → A and D → C each forward out of one port (1, 1, 3) and learn B, C and D on ports 2, 3 and 4.

#### Quick check: half-full table

*Chapter 6, slide 17 of 51 · quick check · id `ch6:check-empty-switch-table-eefe`*

**Question:** A switch's table holds **A → port 1** and **B → port 2**. Host C, on port 3, sends a frame to host D, on port 4. What does the switch do?

- **A.** Forwards it out of port 4 only and learns D → port 4
- **B.** Floods it out of ports 1, 2 and 4 and learns C → port 3  (correct)
- **C.** Drops it because D is not in the table
- **D.** Floods it out of ports 1, 2, 3 and 4 and learns D → port 4

**Answer:** B. Floods it out of ports 1, 2 and 4 and learns C → port 3

**Why:** D is not in the table, so the switch **floods** the frame out of every port except port 3, where it arrived: ports 1, 2 and 4. It learns from the **source**, so it adds C → port 3.

**Why not the others:**
- A: The switch cannot know D's port yet: D has never sent a frame, so D is not in the table.
- C: A switch never drops a frame just because the destination is unknown. It floods instead.
- D: It never sends a frame back out of the port it came in on, and it learns from the source (C), not the destination.

**Hint:** Which address does a switch look up, and which one does it learn from?

*Source: Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 15*

#### Practice from the book

*Label: Practice · Switches · Chapter 6, slide 18 of 51 · practice launcher · id `ch6:practice-s2`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q6-1.

### 6.3 Loops and spanning tree

#### When a backup switch makes things worse

*Label: The loop problem · Chapter 6, slide 19 of 51 · teaching slide · id `ch6:when-a-backup-switch-makes-things-worse`*

Learning works because a frame's arrival port tells the truth about where its sender is. Here is a network where it stops telling the truth. Two LANs joined by one switch have a weak point: if that switch fails, LAN 1 and LAN 2 are cut off from each other, a **single point of failure**. The obvious fix is a second switch beside the first, each with port 1 on LAN 1 and port 2 on LAN 2. **Redundant switches improve the system's reliability**, but they also create a **loop**: a closed path from LAN 1 through Switch 1 to LAN 2 and back through Switch 2 to LAN 1.

Station A on LAN 1 sends one frame to D on LAN 2, and both tables are still empty for D:

1. Both switches receive the frame on LAN 1 and, not knowing D, both forward it to LAN 2.
2. Two copies now sit on LAN 2, and D receives both.
3. Each switch hears the other's copy arrive on LAN 2, still addressed to the unknown D, and forwards it back to LAN 1.
4. Two copies are on LAN 1 again, each switch forwards the other's copy to LAN 2, and the cycle repeats forever with fresh copies.

Nothing in the frame ever stops it. Loops mean **endless copies and wasted bandwidth**, a traffic explosion. Send the frame below and count the copies; the other two wirings show what a single switch costs you and what blocking one port buys.

**Interactive model (described, since it runs only in the app):** Break-it model on the professor's loop figure (LAN 1 with A on top, two switches with port 1 up and port 2 down, LAN 2 with D below). Two switches: after A sends one frame, both flood (2 copies on LAN 2, tables A|1), then each floods the other copy back up (2 copies on LAN 1, tables wrongly A|2), forever; copies carried go 1, 3, 5, 7 and D receives 2, 2, 4, 4. One switch: 1 copy, then quiet (single point of failure). Two switches with port 2 of Switch 2 blocking: D gets 1 copy, no loop, cable still plugged in.

**Remember:** Redundant switches improve reliability but create a loop: a frame for an unknown destination is copied around it forever and wastes bandwidth.

#### Panel by panel: the tables start to lie

*Label: The loop problem · Chapter 6, slide 20 of 51 · teaching slide · id `ch6:copies-that-never-stop`*

The textbook draws the same loop in four panels, with the switch tables showing. LAN 1 is a hub with stations A, B and C; LAN 2 is a hub with D, E and F. Two switches join the hubs, each with **port 1 on LAN 1** and **port 2 on LAN 2**, and both tables start empty. Follow A's frame to D and watch the table rows:

**On the board:**

| Panel | What happens | Each table | Copies |
|---|---|---|---|
| a | A sends a frame to D on LAN 1 | empty | 1 on LAN 1 |
| b | Both switches receive it on port 1, learn A on port 1 and, not knowing D, forward it to LAN 2 | A, port 1 | 2 on LAN 2 |
| c | Each switch receives the other's copy on port 2. Its source is still A, so each switch now records **A, port 2**, and forwards the copy to LAN 1 | A, port 2 | 2 on LAN 1 |
| d | Each switch receives the other's copy on port 1 again, records A, port 1, and forwards it to LAN 2 | A, port 1 | 2 on LAN 2 |

Two things go wrong at once. The copies never stop, and the tables flip A between port 1 and port 2, so **the source address no longer tells the truth**: in panel c both switches believe A sits on LAN 2, and a frame for A arriving then would be sent the wrong way. D never sends anything, so D is never learned, and every copy keeps being forwarded.

The same reasoning settles the variations. If B sends to C, both on LAN 1, C gets the frame through the hub, but both switches, not knowing C, also forward it to LAN 2, and the same loop starts. Replacing the hubs with switches does not help either: the loop is made by the **two switches joining the same two LANs in parallel**, not by what sits inside each LAN.

**Remember:** With two switches in parallel, every frame for an unknown destination circles forever, and each table flips the sender between its two ports.

#### Keep the cables, remove the loop logically

*Label: Spanning tree · Chapter 6, slide 21 of 51 · teaching slide · id `ch6:keep-the-cables-remove-the-loop-logically`*

Removing the second switch would bring back the single point of failure, so the 802.1d criterion "loop-free" is met another way. The **spanning tree algorithm** keeps every cable plugged in and decides, in software, which ports may pass frames. Each switch has an **ID**, a number the switches compare, and every path has a **cost**, which in the professor's examples is the hop count, the number of links a frame crosses. The algorithm runs four steps in a fixed order:

**On the board:**

1 Elect the root: The smallest switch ID wins

2 Shortest paths: From the root to every switch and LAN

3 Build the tree: Combine the shortest paths

4 Mark ports: Forwarding (on the tree) or blocking (off the tree)

**Why the loop disappears.**

A loop means two different paths between the same two points. The tree keeps only one path from the root to each switch and each LAN, so between any two LANs there is exactly one path: up from the first LAN to where the two paths to the root meet, then down to the second.

The result is **exactly one path between any two LANs**. A **blocking** port stays connected, but no frame is sent out of it. The logical tree overlays the physical wiring and no cables move, so a blocked link is a spare that can take over if a tree link fails. The four steps are easiest to see on a small network first.

**Remember:** The switch with the smallest ID becomes the root. The shortest paths to the root form the tree. Every port off the tree is set to blocking, and no cable is unplugged.

#### A small tree, worked out

*Label: Example · Chapter 6, slide 22 of 51 · teaching slide · id `ch6:a-small-tree-worked-out`*

The professor's illustrative network has four switches: **S1 with ID 1**, **S2 with ID 12**, **S3 with ID 20** and **S4 with ID 31**. S1, S2 and S3 are linked in a triangle, and S4 hangs off S3. Cost is the hop count. The figure opens on the finished tree; step through it to see each of the four steps.

**Step through** (4 steps):
1. **Step 1, elect the root.** The smallest of the IDs 1, 12, 20 and 31 is 1, so **S1 is the root**.
2. **Step 2, shortest paths.** Count hops to S1. S2 reaches it in 1 hop over S1–S2, and S3 in 1 hop over S1–S3; going round through the other switch would take 2. S4 has one way, S4–S3–S1: 2 hops.
3. **Step 3, build the tree.** Combine the shortest paths: S1–S2, S1–S3 and S3–S4. The S2–S3 link is on none of them.
4. **Step 4, mark the ports.** Tree ports forward. The ports on **S2–S3 are blocking**: that link would only close the loop S1–S2–S3. The cable stays plugged in, and no frames cross it.

**Interactive model (described, since it runs only in the app):** Step player on the professor's illustrative network: S1 ID 1 root, S2 ID 12, S3 ID 20, S4 ID 31; S2 and S3 each 1 hop to S1, S4 2 hops via S3; tree S1-S2, S1-S3, S3-S4; S2-S3 blocked.

**Worked example.**

Why S2–S3 and not another link? S2 and S3 each reach the root directly in 1 hop, so the link between them gives neither a shorter path. All it adds is a second route around the triangle, and a second route is a loop. Now the professor hands the same question to the class, on a network where the root is not called S1.

**Remember:** Find the smallest ID first: that switch is the root. Then block the link that is on no shortest path to the root, because it only closes a loop.

#### Quick check: how loops are removed

*Chapter 6, slide 23 of 51 · quick check · id `ch6:check-how-loops-are-removed-3d25`*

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

#### Move the root, cut a cable

*Label: Class activity 4 · Chapter 6, slide 24 of 51 · teaching slide · id `ch6:move-the-root-cut-a-cable`*

**Class activity 4.**

**Find the tree.** Four switches: **S1 (ID 42)**, **S2 (ID 17)**, **S3 (ID 8)** and **S4 (ID 25)**, with links S1–S2, S1–S3, S2–S3 and S3–S4. Cost = hop count. 1. Which switch becomes the root? 2. Which link is blocked to remove the loop?

**1.** The smallest of 42, 17, 8 and 25 is 8, so **S3 is the root**. The name S1 does not make a switch the root; only the ID counts.

**2.** Count hops to S3. S1 reaches it in 1 hop over S1–S3, S2 in 1 hop over S2–S3, and S4 in 1 hop over S3–S4. The fourth link, S1–S2, is on none of these paths: it would only give S1 and S2 a second, 2-hop route to S3 and close the loop S1–S2–S3. So **S1–S2 is blocked**.

The figure below opens on that answer. Give another switch the smallest ID and the whole tree turns to face the new root. Unplug a cable on the tree and the blocked link wakes up to replace it: **blocked does not mean removed**.

**Interactive model (described, since it runs only in the app):** Model on Class activity 4 (Find the tree): S1 ID 42, S2 ID 17, S3 ID 8, S4 ID 25, links S1-S2, S1-S3, S2-S3, S3-S4, cost = hops. Default is the activity answer: root S3, S1-S2 blocked. Tapping a switch gives it the smallest ID (the root moves and the tree is recomputed); tapping a cable unplugs it (a blocked spare link starts forwarding; unplugging S3-S4 cuts S4 off).

**Remember:** Root = S3, the smallest ID, 8. S1 and S2 each reach S3 in 1 hop, so the S1–S2 link only adds a loop and is blocked.

#### Quick check: find root and block

*Chapter 6, slide 25 of 51 · quick check · id `ch6:check-find-root-and-block-2fab`*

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

#### Spanning tree on a bigger system

*Label: Textbook example · Chapter 6, slide 26 of 51 · teaching slide · id `ch6:spanning-tree-on-a-bigger-system`*

In the textbook's systems, switches connect LANs rather than each other directly, and its example shows the same four steps on such a system. Five switches, S1 to S5, connect four LANs, and the small numbers beside each switch are its port numbers:

- S1: port 1 to LAN 1, port 2 to LAN 2
- S2: port 1 to LAN 1, port 2 to LAN 3
- S3: port 1 to LAN 2, port 2 to LAN 3, port 3 to LAN 4
- S4: port 1 to LAN 2, port 2 to LAN 4
- S5: port 1 to LAN 3, port 2 to LAN 4

The textbook redraws the system as a **graph**: every switch and every LAN is a node, and every port is a link between a switch and a LAN. Each link gets a cost in each direction: **1 from a switch onto a LAN, 0 from a LAN onto a switch**. So crossing a LAN costs one hop, counted once, as the frame enters it. S1 has the smallest ID, so S1 is the root with cost 0.

**Shortest paths from S1**

| Node | Cheapest path | Cost |
|---|---|---|
| LAN 1 | S1 → LAN 1 | 1 |
| LAN 2 | S1 → LAN 2 | 1 |
| S2 | S1 → LAN 1 → S2 | 1 + 0 = 1 |
| S3 | S1 → LAN 2 → S3 | 1 + 0 = 1 |
| S4 | S1 → LAN 2 → S4 | 1 + 0 = 1 |
| LAN 3 | S1 → LAN 1 → S2 → LAN 3 | 1 + 0 + 1 = 2 |
| LAN 4 | S1 → LAN 2 → S4 → LAN 4 | 1 + 0 + 1 = 2 |
| S5 | S1 → LAN 2 → S4 → LAN 4 → S5 | 2 + 0 = 2 |

**Step through** (3 steps):
1. The actual system: five switches and four LANs, with each switch's port numbers beside it. Follow any closed path, for example S1, LAN 1, S2, LAN 3, S3, LAN 2 and back to S1: the system has more than one loop, so a frame could circle forever.
2. S1 is the root. The small numbers are each node's cost to S1: stepping from a switch onto a LAN costs 1, stepping off a LAN onto a switch costs 0. The dark lines are the tree: LAN 1 and LAN 2 off S1, S2 through LAN 1, S3 and S4 through LAN 2, LAN 3 through S2, LAN 4 and S5 through S4.
3. Every port forwards except three, which block: S3 ports 2 and 3, and S5 port 1. Those cables stay connected, but no frame is sent out of those ports.

**Interactive model (described, since it runs only in the app):** Step player on the textbook five-switch system (S1 top left, LAN 1 top middle, S2 top right, LAN 2 left, S3 centre, LAN 3 right, S4 bottom left, LAN 4 bottom middle, S5 bottom right; ports S1: 1 LAN1, 2 LAN2; S2: 1 LAN1, 2 LAN3; S3: 1 LAN2, 2 LAN3, 3 LAN4; S4: 1 LAN2, 2 LAN4; S5: 1 LAN3, 2 LAN4). Arc cost 1 switch->LAN, 0 LAN->switch. Root S1. Costs to the root: S1 0, LAN1 1, LAN2 1, S2 1, S3 1, S4 1, LAN3 2, LAN4 2, S5 2 (LAN 3, LAN 4 and S5 tie between two paths; the textbook's choice is LAN 3 via S2, LAN 4 via S4, S5 via LAN 4). Blocking: S3 ports 2 and 3, S5 port 1.

**Worked example.**

Three rows hide a tie. LAN 3 also costs 2 through S3 (S1 → LAN 2 → S3 → LAN 3), LAN 4 also costs 2 through S3, and S5 also costs 2 through LAN 3. The professor's material gives no rule for breaking such a tie, so learn the textbook's choice: LAN 3 through S2, LAN 4 through S4, S5 through LAN 4. Every port on that tree forwards; which ports are left over is the last step.

**Remember:** Cost 1 from a switch onto a LAN, 0 from a LAN onto a switch. With S1 as root, LAN 1, LAN 2, S2, S3 and S4 cost 1; LAN 3, LAN 4 and S5 cost 2.

#### Which ports block, and why

*Label: Textbook example · Chapter 6, slide 27 of 51 · teaching slide · id `ch6:which-ports-block-and-why`*

Step 4 marks every port that is not on the tree as **blocking**. Go through the switches one at a time, using the tree just built (LAN 1 and LAN 2 off S1, S2 through LAN 1, S3 and S4 through LAN 2, LAN 3 through S2, LAN 4 and S5 through S4):

- **S1**: ports 1 and 2 lead to LAN 1 and LAN 2, both on the tree. Both forward.
- **S2**: port 1 is its own path to the root through LAN 1, and port 2 is LAN 3's path. Both forward.
- **S3**: port 1 is its path to the root through LAN 2, so it forwards. Port 2 would give LAN 3 a second path (LAN 3 is reached through S2), and port 3 would give LAN 4 a second path (LAN 4 is reached through S4), so **ports 2 and 3 of S3 block**.
- **S4**: port 1 is its path to the root through LAN 2, and port 2 is LAN 4's path. Both forward.
- **S5**: port 2 is its path to the root through LAN 4. Port 1 to LAN 3 would close the loop S5, LAN 3, S2, LAN 1, S1, LAN 2, S4, LAN 4, S5, so **port 1 of S5 blocks**.

A count confirms it. The system has 2 + 2 + 3 + 2 + 2 = 11 ports. A tree that joins 9 nodes (5 switches and 4 LANs) without a loop has exactly 9 − 1 = 8 links, so 8 ports forward and 11 − 8 = 3 block.

The figure opens on that result. Open a blocked port and a loop appears at once; block one more port and some LAN or switch is cut off from the root. The spanning tree sits exactly between the two: **no loop left**, **everything still reachable**, and every path to the root as short as it can be.

**Interactive model (described, since it runs only in the app):** Break-it model on the same textbook system, starting on the textbook answer (S3 ports 2 and 3 and S5 port 1 blocking; 11 ports, 8 forwarding = 9 nodes - 1). The student taps a port cable to block or open it; the model counts loops and cut-off nodes, marks one loop, and shows each node cost to S1. All 11 ports open = 3 independent loops. Other loop-free trees with the same costs exist because LAN 3, LAN 4 and S5 have equal-cost ties; the textbook result is the one to learn.

**Remember:** In the textbook system, S3 ports 2 and 3 and S5 port 1 are blocking: 3 of the 11 ports. The other 8 forward and form the tree.

#### Practice from the book

*Label: Practice · Loops and spanning tree · Chapter 6, slide 28 of 51 · practice launcher · id `ch6:practice-s3`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): P6-2, P6-6.

### 6.4 Routers

#### The post office between networks

*Label: Routers · Chapter 6, slide 29 of 51 · teaching slide · id `ch6:the-post-office-between-networks`*

Hubs, switches and the spanning tree all join stations into **one network**. A **router** joins **independent networks into an internet**, and it can because it works in layers 1, 2 and 3: it reads the network-layer (IP) address, which names a station anywhere in the internet, not only on one link. In the professor's Routers figure, two switches each serve a Gigabit LAN of stations, a 10-Gigabit LAN joins the two switches to one router, and the router leads to the rest of the Internet.

**Three differences from a repeater or switch**

1. **Two addresses per interface.** Each router interface has a link-layer (MAC) address and a network-layer (IP) address.
2. **It acts only if the MAC matches.** A router acts on a frame only when the frame's destination MAC is the address of the interface it arrived on. A switch forwards frames addressed to anyone; a router ignores frames not addressed to it.
3. **It rewrites the MAC addresses.** Source and destination both change before the packet goes on.

**Why rewrite.**

**MAC addresses only have local jurisdiction**: a MAC address means something only on its own link, like a boarding pass that is valid for one flight (Chapter 4). When the packet moves to the next link it needs a frame made for that link, with the router's outgoing interface as source and the next hop as destination. The IP addresses inside name the two ends of the whole journey, so they stay the same.

Below, Alice (IP N1, MAC L1) sends a packet to a station with IP N8 through router R1.

**Step through** (4 steps):
1. Alice's frame heads for R1. The frame says **L2 | L1** (to R1's interface L2, from Alice's L1). Inside, the packet says **N1 | N8**.
2. R1 checks the destination MAC. It is **L2, its own interface**, so it accepts the frame. A frame for any other MAC would be ignored.
3. R1 removes the old frame and reads the **IP** destination, N8, to choose the next hop. The IP addresses N1 and N8 are not changed.
4. R1 builds a **new frame: L5 | L4** (to the next hop L5, from its own other interface L4) around the same **N1 | N8** packet and sends it.

**Interactive model (described, since it runs only in the app):** Step player: Alice (N1, L1) sends to R1; frame L2|L1 with packet N1|N8; R1 accepts because L2 is its interface, reads IP N8, sends a new frame L5|L4 with the same packet N1|N8.

**Remember:** Each router interface has a MAC address and an IP address. A router accepts only frames sent to its own MAC address, and it rewrites the source and destination MAC addresses, because MAC addresses only have local jurisdiction.

#### One frame, four destinations

*Label: Try it · Chapter 6, slide 30 of 51 · teaching slide · id `ch6:one-frame-four-destinations`*

Put the three router rules to work on the Routers figure. PC1, on the left Gigabit LAN, sends a frame to four different places, and each time the question is which devices handle it and what happens to its addresses:

- **To PC2, on the same switch.** One switch forwards the frame, and its MAC addresses do not change.
- **To PC5, on the other switch.** The frame crosses both switches and the 10-Gigabit LAN, still unchanged. The router is not involved, because PC5 is in the same network as PC1.
- **To a server on the Internet.** PC1 addresses the frame to the router's MAC. The router accepts it, keeps the packet, and sends it on in a new frame with **new MAC addresses and the same IP addresses**.
- **To everyone, a broadcast.** The switches flood it to the five other PCs and to the router's LAN interface. The router does not pass it on to the Internet.

Run each destination below and watch the address rows under the figure.

The router stopping the broadcast follows from a router connecting independent networks: a broadcast belongs to one network.

**Interactive model (described, since it runs only in the app):** Model on the professor's Routers figure (Rest of the Internet, Router, 10-Gigabit LAN, two switches, three stations on each Gigabit LAN). PC1 sends to: PC2 on the same switch (one switch, MACs unchanged); PC5 on the other switch (both switches and the 10-Gigabit LAN, MACs unchanged, router not involved); a server on the Internet (frame addressed to the router MAC, router rewrites source and destination MAC, IP unchanged); everyone (broadcast reaches the five other PCs and the router LAN interface and stops at the router).

**Remember:** Switches pass a frame on unchanged. A router accepts only frames sent to its own MAC, keeps the packet, and puts it in a new frame with new MAC addresses.

#### Four claims about who changes what

*Label: Class activity 5 · Chapter 6, slide 31 of 51 · teaching slide · id `ch6:four-claims-about-who-changes-what`*

**Class activity 5.**

**True or false?** 1. A switch changes the MAC addresses in a frame. 2. A router changes the MAC addresses when it forwards a packet. 3. A hub checks the destination MAC address. 4. A router has a network-layer address for each interface.

Each answer follows from where the device sits in the layers, because a device can read, and so change, only the addresses of the layers it has.

1. **False.** A switch reads the MAC addresses to choose a port, but the frame leaves with the addresses it arrived with. Switches never change MACs.
2. **True.** MAC addresses are local, so the router rewrites the source and destination for the next link.
3. **False.** A hub is physical layer only: it regenerates bits and sends them out of every other port without reading anything.
4. **True.** Every router interface has one address of each kind, a link-layer address and a network-layer address.

The professor gathers the three devices into one table, next.

**Remember:** Switch changes MACs: false. Router changes MACs: true. Hub checks the destination MAC: false. Router has a network-layer address per interface: true.

#### Hub vs switch vs router

*Label: Side by side · Chapter 6, slide 32 of 51 · teaching slide · id `ch6:hub-vs-switch-vs-router`*

Here is the first half of the chapter in one table. Read it top to bottom: **more layers means more intelligence**.

**On the board:**

|   | Hub | Switch | Router |
|---|---|---|---|
| **Layers** | 1 | 1 + 2 | 1 + 2 + 3 |
| **Looks at** | Nothing: regenerates bits | MAC addresses | MAC + network addresses |
| **Changes MAC?** | No | No | **Yes** |
| **Connects** | Stations in a star LAN | Stations or LANs | Independent networks |
| **Table it searches** | None | Filtering table, by destination MAC | Routing table, by destination IP |

Each device searches with the address of the highest layer it has. A switch looks up the frame's **link-layer** destination in its filtering table; a router looks up the packet's **network-layer** destination in its routing table. Only the router, the one device that connects different networks, changes the MAC addresses.

More intelligence also means more work per frame, which the textbook calls **overhead**. A hub only regenerates the signal. A switch regenerates it, reads the MAC address and searches its table. A router does all of that, reads the IP address, searches its routing table and builds a new frame. So a switch has more overhead than a hub, and a router more than a switch. Overhead is the processing inside the device, not the traffic it causes: a hub creates more traffic, by sending every frame out of every port, yet does the least work.

Two counts follow from the table. All stations behind one hub share one collision domain, while each switch port is a collision domain of its own. But a switch still floods a **broadcast**, a frame addressed to every station, out of every port, so a whole switched LAN is **one broadcast domain**, and that is where the last part of the chapter begins.

**Remember:** Hub 1 layer, switch 2, router 3. Only the router changes MAC addresses. A switch searches by MAC, a router by IP, and the more layers a device works in, the more overhead it has.

#### Quick check: which device

*Chapter 6, slide 33 of 51 · quick check · id `ch6:check-which-device-0320`*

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

#### Practice from the book

*Label: Practice · Routers · Chapter 6, slide 34 of 51 · practice launcher · id `ch6:practice-s4`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): P6-1.

### 6.5 VLANs

#### The problem: moving people means moving cables

*Label: VLANs · Chapter 6, slide 35 of 51 · teaching slide · id `ch6:the-problem-moving-people-means-moving`*

A switched LAN is one broadcast domain, and its groups are made of cables. The professor shows what that costs with an office. A switch connects three LANs, one per work group, and each group's computers are wired to that group's hub: three computers in Group 1, two in Group 2 and four in Group 3. Now the company moves **two engineers from Group 1 to Group 3**. Their desks stay where they are, but their group has to change, and when a group is made of cables the only way is for **technicians to physically re-wire the network**: unplug the two computers from Group 1's hub and cable them to Group 3's hub. Every reorganisation repeats the job.

**On the board:**

*Figure (drawn diagram). Labels: Switch; Hub; Group 1; Group 2; Group 3; 2 engineers move to Group 3.*

The trouble is that one cable decides two things at once: where a computer is plugged in, and which group it belongs to. Separate the two, and moving a person stops being a wiring job.

**Remember:** Without VLANs, moving a person to another work group means a technician must re-wire their computer to that group's hub.

#### A VLAN is a LAN defined in software

*Label: Logical, not physical · Chapter 6, slide 36 of 51 · teaching slide · id `ch6:a-vlan-is-a-lan-defined-in-software`*

A **virtual LAN**, or **VLAN**, is a LAN configured by software instead of by physical wiring. All stations connect to one **switch running VLAN software**, and the software decides which stations form each LAN. In the textbook's figure, one such switch has nine stations split into VLAN 1, VLAN 2 and VLAN 3, with the members of each VLAN scattered across the switch's ports.

Moving the two engineers is now a **software change only, with no rewiring**. This week they belong to VLAN 1; next week the administrator changes their two entries and they belong to VLAN 3, at the same desks on the same cables. Group membership is defined by software, not by hardware.

**Across switches**

VLAN technology also allows the grouping of stations connected to **different switches**. In the professor's figure, Switch A in Building 1 and Switch B in Building 2 both connect to a **backbone switch**, a switch that joins other switches, and each building has stations in VLAN 1, VLAN 2 and VLAN 3. Same VLAN, different buildings: **same work group**. Belonging to one VLAN has a precise meaning, and it is the most important idea of this section.

**Remember:** A VLAN is a LAN defined by switch software, not by cables, so moving a station between groups is a software change. A VLAN can span several switches and buildings.

#### A VLAN = a broadcast domain

*Label: Broadcast domain · Chapter 6, slide 37 of 51 · teaching slide · id `ch6:a-vlan-a-broadcast-domain`*

A **broadcast** is a frame addressed to every station, and an ordinary switch floods it out of every port. On a switch with VLANs, the broadcast **stays inside the sender's VLAN**. In the professor's figure, one switch has three VLAN 1 stations and three VLAN 2 stations. A VLAN 2 station sends a broadcast: the other two VLAN 2 stations receive it, and the three VLAN 1 stations get no copy at all, although they are plugged into the same switch.

The set of stations that one broadcast reaches is called a **broadcast domain**, so **a VLAN is a broadcast domain**: each VLAN behaves like a separate LAN. A VLAN does not block broadcasts; it limits them to the group.

Below are the nine stations of the textbook's VLAN switch. Send a broadcast from any station, or change a station's VLAN in software, and watch who receives it.

**Interactive model (described, since it runs only in the app):** Model on the textbook figure of one switch with VLAN software: nine PCs (V1,V1,V1,V2,V2,V3,V3,V3,V3); a broadcast from any PC reaches only its VLAN; the student can change a PC's VLAN by software, or move 2 engineers to VLAN 3 (the this-week / next-week example).

**Remember:** A VLAN is a broadcast domain: a broadcast reaches only the members of the sender's VLAN, even on the same switch.

#### Quick check: VLAN broadcast

*Chapter 6, slide 38 of 51 · quick check · id `ch6:check-vlan-broadcast-97a4`*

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

#### How the switch decides who is in which VLAN

*Label: Membership · Chapter 6, slide 39 of 51 · teaching slide · id `ch6:how-the-switch-decides-who-is-in-which-vlan`*

To keep a broadcast inside a VLAN, the switch must know which VLAN each station is in. What do we use to group stations? Vendors may use different characteristics, and the professor names three:

1. **Interface numbers**, meaning switch ports. For example, ports 1, 2, 3 and 7 are VLAN 1, and ports 4, 10 and 12 are VLAN 2.
2. **MAC addresses**. For example, the stations E2:13:42:A1:23:34 and F2:A1:23:BC:D3:41 are VLAN 1, wherever they plug in.
3. A **combination** that mixes several characteristics and can be reconfigured by software.

The textbook's list also includes **IP addresses** as a basis for membership.

**Interactive model (described, since it runs only in the app):** Model with the professor's membership values: a 12-port switch where ports 1, 2, 3, 7 are VLAN 1 and ports 4, 10, 12 are VLAN 2, and a laptop with MAC E2:13:42:A1:23:34 (VLAN 1 in the MAC list, with F2:A1:23:BC:D3:41). The student taps a port to plug the laptop in and toggles the rule. By interface numbers the VLAN follows the port (port 4 gives VLAN 2, an unlisted port gives no VLAN); by MAC addresses the laptop stays in VLAN 1 on any port. The textbook also lists IP addresses as a basis.

**Worked example.**

The difference shows when someone moves desks. With **interface numbers**, plugging the laptop E2:13:42:A1:23:34 into port 4 instead of port 1 moves it from VLAN 1 to VLAN 2, because the port decides. With **MAC addresses**, the laptop stays in VLAN 1 on any port, because the address travels with its network card. The model above uses those lists: try port 1, then port 4, then switch the rule. Membership says what the grouping is based on; a second question is who does the grouping.

**Remember:** A switch decides VLAN membership by interface number (port), by MAC address, or by a combination of characteristics.

#### Who puts a station into its VLAN

*Label: Configuration · Chapter 6, slide 40 of 51 · teaching slide · id `ch6:who-puts-a-station-into-its-vlan`*

Membership says *what* groups the stations. **Configuration** says *who* puts each station into its VLAN, and the three ways run from the most administrator work to the least:

1. **Manual:** the administrator assigns stations to VLANs at setup and moves them from one VLAN to another by hand.
2. **Semiautomatic:** the initial setup is manual, and later migrations are automatic.
3. **Automatic:** stations join or leave a VLAN by criteria the administrator defined. If the criterion is the project number, a user who changes project is moved to the new project's VLAN automatically.

The three columns below are those three ways. Add a station or move a user, and count how many jobs are done by hand in each. The professor's next activity mixes configuration and membership on purpose.

**Interactive model (described, since it runs only in the app):** Model on the professor's three configuration boxes (Manual, Semiautomatic, Automatic, more to less admin work): the student presses A new station joins or A user changes project and each column counts jobs done by hand. Manual: every join and every move by hand. Semiautomatic: joins by hand, moves automatic. Automatic: 1 job (writing the criteria once), joins and moves automatic.

**Remember:** Manual: the administrator assigns and moves every station by hand. Semiautomatic: the first setup is by hand, later moves are automatic. Automatic: stations join and leave by criteria the administrator defined, such as project number.

#### Match the scenario

*Label: Class activity 6 · Chapter 6, slide 41 of 51 · teaching slide · id `ch6:match-the-scenario`*

**Class activity 6.**

Match each scenario to a word from the bank **Manual**, **Automatic**, **Semiautomatic**, **Interface numbers**. 1. The administrator types port numbers into the VLAN software and moves users by hand. 2. A user changes projects and is moved to the new VLAN automatically. 3. The initial setup is manual; later moves happen on their own. 4. Ports 4, 10 and 12 are placed in VLAN 2.

Three of the words answer *who does the work*, and one answers *what the grouping is based on*, so sort each scenario by its question first.

1. **Manual.** Both the setup and every move are done by hand.
2. **Automatic.** The move follows a criterion the administrator defined, the project number, with no one acting at the time.
3. **Semiautomatic.** Manual at the start, automatic afterwards.
4. **Interface numbers.** This scenario says nothing about who does the work; it names ports, so it is a **membership basis, not a configuration type**.

Item 1 also mentions port numbers, but its question is who moves the users, and the answer to that is the administrator, by hand.

**Remember:** 1 Manual, 2 Automatic, 3 Semiautomatic, 4 Interface numbers. Manual, semiautomatic and automatic say who assigns stations; interface numbers say what the grouping is based on.

#### Quick check: moving a laptop

*Chapter 6, slide 42 of 51 · quick check · id `ch6:check-laptop-moves-port`*

**Question:** A switch groups stations by **MAC address**. A laptop in VLAN 1 is unplugged from port 1 and plugged into port 4, next to VLAN 2 stations. Which VLAN is the laptop in now?

- **A.** VLAN 1  (correct)
- **B.** VLAN 2
- **C.** No VLAN until the administrator assigns port 4
- **D.** Both VLAN 1 and VLAN 2

**Answer:** A. VLAN 1

**Why:** With membership by **MAC address**, the VLAN travels with the laptop's address, so the laptop stays in **VLAN 1** on any port.

**Why not the others:**
- B: That is what grouping by interface numbers would do: there the port decides.
- C: Ports play no part when membership is by MAC address.
- D: The laptop's MAC address is in one VLAN's list only.

**Hint:** Does this switch look at the port, or at the laptop's address?

*Source: Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 37*

#### How switches agree on VLAN membership

*Label: Between switches · Chapter 6, slide 43 of 51 · teaching slide · id `ch6:how-switches-agree-on-vlan-membership`*

Once a VLAN spans several switches, as in the two-building figure, membership becomes a shared problem: **Switch A must know who is on Switch B**, and Switch B who is on Switch A, or neither can keep a broadcast inside its VLAN. Three methods are used:

1. **Table maintenance:** the switches swap their membership tables periodically.
2. **Frame tagging:** an extra header, the tag, is added to the frame and names its destination VLAN.
3. **Time-division multiplexing:** the **trunk**, the link that joins two switches, is split into channels, one per VLAN.

The standard is **IEEE 802.1Q (1996)**, which standardised **frame tagging** and made multivendor VLANs possible. Mind the name: 802.1Q, capital Q, is VLAN tagging; 802.1d, from the Switches section, is the transparent switch standard. Below, a VLAN 2 broadcast crosses from Building 1 to Building 2.

**Step through** (4 steps):
1. A VLAN 2 station on Switch A, in Building 1, sends a broadcast.
2. Switch A delivers it to its local VLAN 2 member only. The VLAN 1 station gets nothing.
3. To reach VLAN 2 members on Switch B, the frame crosses the trunk with an **extra header, the tag, that names VLAN 2**. That is frame tagging, standardised as **IEEE 802.1Q**.
4. Switch B reads the tag and delivers the frame only to **its VLAN 2 ports**. One VLAN, two buildings, one broadcast domain. (The professor's material says only that the tag names the VLAN; the delivery at Switch B follows from it.)

**Interactive model (described, since it runs only in the app):** Step player: a VLAN 2 broadcast on Switch A reaches the local VLAN 2 member, crosses the trunk with a tag naming VLAN 2 (IEEE 802.1Q frame tagging), and Switch B delivers it only to its VLAN 2 ports.

**Remember:** Switches share VLAN membership by table maintenance, frame tagging or time-division multiplexing (TDM). Frame tagging is the one standardised as IEEE 802.1Q (1996).

#### What a VLAN buys you

*Label: Advantages · Chapter 6, slide 44 of 51 · teaching slide · id `ch6:what-a-vlan-buys-you`*

Everything in this section adds up to three advantages, each one a problem from earlier in the chapter that the VLAN removes:

**On the board:**

| Advantage | What it means | Where you saw it |
|---|---|---|
| **Cost and time** | Stations move by software, not by cable | The two engineers moved from Group 1 to Group 3 with no technician and no new cable |
| **Virtual work groups** | The same project can span different departments | One VLAN across Switch A in Building 1 and Switch B in Building 2 |
| **Security** | Broadcasts reach only the group | The VLAN 2 broadcast that the VLAN 1 stations never received |

The security advantage is the broadcast domain at work: a message sent to the group goes only to the group's members, so someone outside the VLAN never receives it, even on the same switch. The same fact **reduces traffic**: every station outside the group is spared the group's broadcasts. The professor's last activity puts all three advantages into one scenario.

**Remember:** A VLAN saves cost and time, because moves are software changes and not rewiring. It allows virtual work groups across departments and buildings. It adds security, because broadcasts reach only the group.

#### One project, two buildings

*Label: Class activity 7 · Chapter 6, slide 45 of 51 · teaching slide · id `ch6:cross-building-project`*

**Class activity 7.**

Prof. X (CS building) and Prof. Y (Physics building) share a project. They are on **different switches**. 1. How can a VLAN put them in one work group? 2. What must the two switches share, and how? 3. What do they gain in cost and security?

**1.** Define one VLAN that spans both switches, joined through the backbone switch, and assign both professors' stations to it, by port, by MAC address or by a combination. Same VLAN, different buildings: same work group.

**2.** Each switch must know which stations on the **other** switch belong to which VLAN. They share VLAN membership by table maintenance (swapping membership tables periodically), by **frame tagging** (an extra header names the destination VLAN, standardised as IEEE 802.1Q), or by time-division multiplexing (one channel of the trunk per VLAN).

**3.** **Cost and time:** nobody moves office and no cable is run; it is a software change. **Security:** the VLAN is a broadcast domain, so the project's broadcasts reach only the group and not the rest of either building.

In the figure below, X is the first station on Switch A and broadcasts. Move Y into X's VLAN, then stop the switches sharing membership, and watch who hears X each time.

**Interactive model (described, since it runs only in the app):** Model for Class activity 7 (Cross-building project): the professor's two-building figure (Backbone switch, Switch A Building 1 with V1, V2, V3, V1; Switch B Building 2 with V2, V3, V1, V2). Prof. X is the first station on A (VLAN 1, CS) and broadcasts; Prof. Y is the first station on B (Physics). Default: Y in VLAN 2 hears nothing. Setting Y to VLAN 1 in software makes Y hear it with 0 cables moved. Turning off membership sharing between the switches stops the broadcast at Building 1.

**Remember:** One VLAN across both switches makes X and Y one work group; the switches must share membership (802.1Q tagging is the standard); the gain is a software change instead of rewiring, and broadcasts kept inside the group.

#### Practice from the book

*Label: Practice · VLANs · Chapter 6, slide 46 of 51 · practice launcher · id `ch6:practice-s5`*

Key book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q6-5, Q6-8.

### 6.6 Mixed review

#### Quick check: Review · 802.1d

*Chapter 6, slide 47 of 51 · quick check · id `ch6:review-802-1d-7bde`*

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

*Chapter 6, slide 48 of 51 · quick check · id `ch6:review-vlan-sharing-3ad9`*

**Question:** Which is NOT one of the ways switches share VLAN membership information?

- **A.** Table maintenance
- **B.** Frame tagging
- **C.** Time-division multiplexing
- **D.** Spanning tree  (correct)

**Answer:** D. Spanning tree

**Why:** Spanning tree removes loops. The three VLAN methods are table maintenance, frame tagging and TDM.

**Why not the others:**
- A: Table maintenance is one of the three methods.
- B: Frame tagging is one of the three methods, and 802.1Q standardised it.
- C: Time-division multiplexing is one of the three methods.

*Source: Written for this deck from Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 41*

#### The chapter in five lines

*Label: Key takeaways · Chapter 6, slide 49 of 51 · teaching slide · id `ch6:the-chapter-in-five-lines`*

The chapter began with three ways to deliver a message and ends with five lines, each the answer to one of its problems:

- **Hub 1 layer, switch 2, router 3.** How much of an address a device can read decides what it can do.
- **Switches learn from source addresses.** They send by the destination and flood only while the destination is unknown.
- **Spanning tree blocks ports to kill loops.** One path between any two LANs, and no cable moves.
- **Routers rewrite MAC addresses.** MAC addresses only have local jurisdiction, so each link needs a new frame.
- **VLANs = logical LANs = broadcast domains.** Groups are set in software, and a broadcast stays inside its group.

**Class activity 8.**

**Exit ticket.** 1. A ________ sends every frame out of all other ports. 2. A switch learns addresses from the ________ address. 3. The ________ algorithm removes loops. 4. IEEE ________ defines VLAN frame tagging.

**1. Hub**: no filtering, so every frame leaves every other port. **2. Source**: the destination says where to send, the source says what to learn. **3. Spanning tree**: it blocks ports so that exactly one path joins any two LANs. **4. 802.1Q** (1996), which standardised frame tagging; **802.1d, with a small d, is the transparent switch standard**, the usual mix-up.

The ticket ends with a muddiest point: write one thing from today that is still unclear. The Tutor button at the top is there for exactly that.

**Remember:** Hub 1 layer, switch 2, router 3. Switches learn from source addresses. Spanning tree blocks ports to kill loops. Routers rewrite MAC addresses. VLANs are logical LANs and broadcast domains.

#### Practice from the book

*Label: Practice · Mixed review · Chapter 6, slide 50 of 51 · practice launcher · id `ch6:practice-s6`*

Book questions for this section (answered on their own pages in Practice; see the Practice part of this file): Q6-11, CA6-EX1.

#### Finish

*Chapter 6, slide 51 of 51 · finish slide · id `ch6:finish`*

### 6.calc Calculator operations used by the in-app tutor

The app's tutor computes numbers with these operations (input -> output). Listed so you know what the deck can calculate.

- `learn`: Figure built on the professor's Learning: building the table example, complete on load: a 4-port switch with laptops A, B, C, D on ports 1 to 4, and four panels side by side, one per frame in the professor's order: 1 A->D Flood ports 2,3,4, table A port 1; 2 D->B Flood ports 1,2,3, table adds D port 4; 3 B->A Forward port 1 only, adds B port 2; 4 C->D Forward port 4 only, adds C port 3. The newly learned row in each panel is highlighted. Optional: Play it sends the four frames in order (envelope up the cable, then out of the flood or forward port(s)); tapping a panel replays that frame. Rule: learn from the source, send by the destination.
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

##### CA3-A1

*fill · Class activity: classify*

**Book wording:** For each link, vote point-to-point or broadcast: Wi-Fi in this classroom; A PPP line from a home to its ISP; A leased line joining two routers; An Ethernet hub connecting six PCs. Which of these links need a MAC sublayer?

**Question:** For each link, choose **point-to-point** or **broadcast**. Then say which links need a MAC sublayer.

**Parts and answers:**
- Wi-Fi in this classroom: **Broadcast  (choices: Point-to-point, Broadcast)**
- A PPP line from a home to its ISP: **Point-to-point  (choices: Point-to-point, Broadcast)**
- A leased line joining two routers: **Point-to-point  (choices: Point-to-point, Broadcast)**
- An Ethernet hub connecting six PCs: **Broadcast  (choices: Point-to-point, Broadcast)**
- Which links need a MAC sublayer?: **Only the broadcast links (Wi-Fi and the hub)  (choices: Only the broadcast links (Wi-Fi and the hub), Only the point-to-point links (PPP and the leased line), All four links, None of them)**

**Explanation:** **Wi-Fi** is broadcast: the air is shared by everyone in range. The **PPP line** and the **leased line** are point-to-point: each joins exactly two devices. The **hub** is broadcast: every station hears every frame. The MAC sublayer decides who may use a **shared** medium, so only the broadcast links need it. A point-to-point link has nothing to share.

*Source: Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 8, class activity A1 (a poll; the book's Q3-2 asks the definitions only)*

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

*Source: Book (Forouzan 6e), Ch. 3, Q3-7; also asked as class activity B2, first part on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 15*

##### Q3-8

*fill · Original: compute*

**Question:** We add **two** redundant bits to each **8-bit** dataword. Find the number of valid and invalid codewords.

**Parts and answers:**
- a. Valid codewords: **256**
- b. Invalid codewords: **768**

**Explanation:** k = 8, n = 10. Valid = 2^k = **256**. Invalid = 2^n − 2^k = 1024 − 256 = **768**.

*Source: Book (Forouzan 6e), Ch. 3, Q3-8; also asked as class activity B2, second part on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 15*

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

*Source: Book (Forouzan 6e), Ch. 3, Q3-10; also asked as class activity B2, last part on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 15*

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

*Source: Book (Forouzan 6e), Ch. 3, Q3-13; also asked as class activity B5, first part on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 34*

##### Q3-14

*multi · Original: choose all that apply*

**Question:** In CRC, which generators guarantee the detection of an **odd number of errors**? Pick all that apply.

- **A.** 10111  (correct)
- **B.** 101101  (correct)
- **C.** 111

**Answer:** A. 10111, B. 101101

**Explanation:** A generator catches every odd number of errors if it is divisible by x + 1 (binary 11), which happens exactly when it has an **even number of terms**. 10111 and 101101 have four 1s each; 111 has three.

*Source: Book (Forouzan 6e), Ch. 3, Q3-14; also asked as class activity B5, second part on Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 34*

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

##### CA3-B7

*fill · Class activity: compute*

**Book wording:** A Hamming code has dmin = 3, n = 2^r - 1 and k = n - r. How many parity bits are needed for m = 10 data bits? r = ____. How long is that codeword? ____ bits

**Question:** A Hamming code has d_min = 3, n = 2^r − 1 and k = n − r.

How many parity bits are needed for **m = 10** data bits, and how long is that codeword?

**Parts and answers:**
- Parity bits r: **4**
- Codeword length: **14**

**Explanation:** Find the smallest r with 2^r ≥ m + r + 1. **r = 3:** 8 ≥ 14? No. **r = 4:** 16 ≥ 15? Yes. So **r = 4** parity bits, and the codeword is 10 + 4 = **14 bits**.

*Source: Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 47, class activity B7, second part (first part also book Q3-11)*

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

##### CA3-C1

*fill · Class activity: decode*

**Book wording:** Decode each control field (first bit on the left): a. 0 010 1 110 b. 10 00 0 011 c. 10 01 0 101

**Question:** Decode each HDLC control field. The first bit is on the left.

```
a. 0 010 1 110
b. 10 00 0 011
c. 10 01 0 101
```

**Parts and answers:**
- a. Frame type: **I-frame  (choices: I-frame, S-frame, U-frame)**
- a. N(S): **2**
- a. P/F: **1**
- a. N(R): **6**
- b. Frame type and code: **S-frame, RR (00)  (choices: S-frame, RR (00), S-frame, REJ (01), S-frame, RNR (10), S-frame, SREJ (11), I-frame)**
- b. N(R): **3**
- c. Frame type and code: **S-frame, REJ (01)  (choices: S-frame, RR (00), S-frame, REJ (01), S-frame, RNR (10), S-frame, SREJ (11), I-frame)**
- c. N(R): **5**

**Explanation:** **a.** Starts with 0: an **I-frame**. N(S) = 010 = **2**, P/F = **1**, N(R) = 110 = **6**. **b.** Starts with 10: an **S-frame**, code 00 = **RR** (receive ready), P/F = 0, N(R) = 011 = **3**: it acknowledges everything up to frame 3. **c.** S-frame, code 01 = **REJ** (reject), N(R) = 101 = **5**: resend from frame 5.

*Source: Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 9, class activity C1, second part (first part also book Q3-18)*

##### CA3-C2

*fill · Class activity: trace*

**Book wording:** A laptop logs in to its ISP over PPP using PAP. The user types the wrong password. List the phases the link goes through, from Dead back to Dead. For each phase, give the protocol-field value in the PPP frames. Which phases never happen?

**Question:** A laptop logs in to its ISP over **PPP** using **PAP**. The user types the **wrong password**.

Follow the link from Dead back to Dead. For each phase, give the protocol-field value in its PPP frames.

**Parts and answers:**
- Phase after Dead: **Establish  (choices: Establish, Authenticate, Network, Open, Terminate)**
- Its protocol field: **0xC021 (LCP)  (choices: 0xC021 (LCP), 0xC023 (PAP), 0x8021 (IPCP), 0x0021 (IP data))**
- Next phase: **Authenticate  (choices: Establish, Authenticate, Network, Open, Terminate)**
- Its protocol field: **0xC023 (PAP)  (choices: 0xC021 (LCP), 0xC023 (PAP), 0x8021 (IPCP), 0x0021 (IP data))**
- Next phase (password rejected): **Terminate  (choices: Establish, Authenticate, Network, Open, Terminate)**
- Its protocol field: **0xC021 (LCP)  (choices: 0xC021 (LCP), 0xC023 (PAP), 0x8021 (IPCP), 0x0021 (IP data))**
- Phases never reached: **Network and Open  (choices: Network and Open, Open only, Authenticate and Network, None: every phase happens)**

**Explanation:** **Dead** (no carrier) → **Establish**: LCP negotiates the link and agrees on PAP, protocol field **0xC021**. → **Authenticate**: PAP carries the ID and the wrong password and is rejected, field **0xC023**. → **Terminate**: LCP closes the link, field **0xC021** again. → **Dead**: carrier dropped. **Network** (IPCP, so no IP address) and **Open** (no IP data) are never reached.

*Source: Ch3 slides (261-Ch03-Module3_HDLC_PPP.pdf), slide 20, class activity C2*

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

*Source: Book (Forouzan 6e), Ch. 3, Q3-19; also asked as class activity E1, first part on Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 12*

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

**Explanation:** S = G·e^(−2G). **a.** 1 × e^−2 = **0.135**, down from 0.184: more frames, more collisions. **b.** ¼ × e^(−½) = **0.152**, also down: too few frames, the channel sits idle. G = ½ is the maximum, so moving either way lowers throughput.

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

*Source: Book (Forouzan 6e), Ch. 3, Q3-23; also asked as class activity D5, first part on Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 37*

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

**Note:** (The slide's answer points to M4-27 for that rule; the rule T_fr ≥ 2 × T_p is the minimum frame size rule.)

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

##### CA3-D1

*type · Class activity: compute*

**Book wording:** Stations in ALOHA network send frames of 1000 bits at 1 Mbps. What is the vulnerable time for this network? Pure ALOHA; Slotted ALOHA

**Question:** Stations in an ALOHA network send frames of **1000 bits** at **1 Mbps**. What is the vulnerable time for **slotted** ALOHA? Answer in ms.

**Answer:** `1` ms

**Explanation:** T_fr = 1000 bits / 10^6 bps = **1 ms**. In slotted ALOHA a frame can only collide with frames sent in the same slot, so the vulnerable time is T_fr = **1 ms**, half of pure ALOHA's 2 ms.

*Source: Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 15, class activity D1, slotted part (pure part also book Q3-20)*

##### CA3-D3

*type · Class activity: compute*

**Book wording:** A pure ALOHA network has a data rate of 10 Mbps. What is the maximum number of 1000-bit frames per second it can deliver successfully? What if it were slotted ALOHA?

**Question:** An ALOHA network has a data rate of **10 Mbps**. If it is **slotted** ALOHA, what is the maximum number of **1000-bit** frames per second it can deliver successfully?

**Answer:** `3680` frames/s

**Explanation:** T_fr = 1000 / 10^7 = 100 µs, so at most **10,000 frames/s** fit. Slotted ALOHA peaks at S = 0.368 (G = 1): 0.368 × 10,000 = **3680 frames/s**, twice pure ALOHA's 1840.

*Source: Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 22, class activity D3, slotted part (pure part also book P3-24)*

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

##### CA3-E2

*fill · Class activity: compute*

**Book wording:** Four stations use the W4 chips: c1 = [+1 +1 +1 +1] c2 = [+1 -1 +1 -1] c3 = [+1 +1 -1 -1] c4 = [+1 -1 -1 +1]. Station 1 sends 1, station 2 sends 0, station 3 is silent, station 4 sends 1. What is on the channel? Decode stations 2 and 3.

**Question:** Four stations use the W_4 chips:

```
c1 = [+1 +1 +1 +1]   c2 = [+1 −1 +1 −1]
c3 = [+1 +1 −1 −1]   c4 = [+1 −1 −1 +1]
```

Station 1 sends **1**, station 2 sends **0**, station 3 is **silent**, station 4 sends **1**. What is on the channel? Decode stations 2 and 3.

**Parts and answers:**
- Channel, chip 1: **1**
- Channel, chip 2: **1**
- Channel, chip 3: **-1**
- Channel, chip 4: **3**
- Station 2: channel · c2: **-4**
- Station 2 sent: **bit 0  (choices: bit 1, bit 0, nothing (silent))**
- Station 3: channel · c3: **0**
- Station 3 sent: **nothing (silent)  (choices: bit 1, bit 0, nothing (silent))**

**Explanation:** Data d = (+1, −1, 0, +1). Channel = c1 − c2 + c4 = [+1 +1 +1 +1] + [−1 +1 −1 +1] + [+1 −1 −1 +1] = **[+1 +1 −1 +3]**. **Station 2:** [+1 +1 −1 +3]·[+1 −1 +1 −1] = 1 − 1 − 1 − 3 = **−4**; −4 ÷ 4 = −1, so **bit 0**. **Station 3:** [+1 +1 −1 +3]·[+1 +1 −1 −1] = 1 + 1 + 1 − 3 = **0**, so station 3 was **silent**. (Stations 1 and 4 give +4 ÷ 4 = +1, bit 1.)

*Source: Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 21, class activity E2*

##### CA3-TH1

*fill · Class activity: compute*

**Book wording:** A communication network consists of 4 stations (A, B, C, and D) sharing a channel with a total bandwidth of 12 MHz and a transmission rate of 8 Mbps. FDMA: Four equal frequency bands are allocated, with a 0.5 MHz guard band between adjacent bands. TDMA: Each station is assigned one equal-duration time slot in a repeating frame of 20 ms, with negligible guard time. CDMA: Each station uses a unique orthogonal spreading code of length 8 chips. (a) Using FDMA, calculate the usable bandwidth allocated to each station. (b) Using TDMA, determine the duration of each time slot and the maximum number of bits each station can transmit per frame, assuming 8 Mbps is the aggregate channel rate. (c) Using CDMA and assuming a chip rate of 8 Mchips/s, calculate the maximum data rate per station. (d) Which technique allows all four stations to transmit simultaneously over the same frequency band? Explain how their signals are distinguished at the receiver.

**Question:** Four stations A, B, C, D share a channel with a total bandwidth of **12 MHz** and a transmission rate of **8 Mbps**.

- **FDMA:** four equal frequency bands, with a **0.5 MHz guard band** between adjacent bands.
- **TDMA:** one equal time slot per station in a repeating **20 ms** frame, negligible guard time; 8 Mbps is the aggregate channel rate.
- **CDMA:** each station uses an orthogonal spreading code of **8 chips**, at a chip rate of **8 Mchips/s**.

**Parts and answers:**
- (a) FDMA usable bandwidth per station: **2.625 MHz (tolerance 0.001)**
- (b) TDMA slot duration: **5 ms (tolerance 0.001)**
- (b) Bits per station per frame: **40000 bits (tolerance 0.001)**
- (c) CDMA data rate per station: **1 Mbps (tolerance 0.001)**
- (d) All four send at once on the same band: **CDMA  (choices: CDMA, FDMA, TDMA)**
- (d) How the receiver tells them apart: **It takes the inner product of the channel with each station's code and divides by 8  (choices: It takes the inner product of the channel with each station's code and divides by 8, Each station uses its own frequency band, Each station sends only in its own time slot, The stations take turns holding a token)**

**Explanation:** **(a)** The wording puts a 0.5 MHz guard band **between adjacent bands**: 4 bands have 3 gaps, so 3 × 0.5 = 1.5 MHz and (12 − 1.5) / 4 = **2.625 MHz** per station. This is the reading the wording supports. (If a guard band were also placed at each outer edge, there would be 5 of them: (12 − 2.5) / 4 = 2.375 MHz. Nothing in the question puts guard bands at the edges.) **(b)** 20 ms / 4 = **5 ms** per slot; 8 × 10^6 bps × 0.005 s = **40,000 bits** per station per frame. **(c)** 8 Mchips/s ÷ 8 chips per bit = **1 Mbps** per station. **(d)** **CDMA**: all stations send at the same time over the whole band. The codes are orthogonal, so the receiver multiplies the channel by one station's code chip by chip, adds, and divides by 8; the other stations' signals cancel to 0. FDMA sends at once but on different bands; TDMA shares the band but takes turns.

**Note:** The slides give no answer for the take-home activity. Part (a) follows the wording (guard bands only between adjacent bands, 3 gaps); the edge reading, 2.375 MHz, is shown in the explanation.

*Source: Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 24, take-home activity*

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

#### 6.0 Start (book questions)

##### CA6-W1

*fill · Class activity: match*

**Book wording:** You must deliver one message to one person. Match each way to a network device. Shout across the open office; Ask a receptionist who knows every desk; Post office to another building. Word bank: Hub, Switch, Router

**Question:** You must deliver one message to one person. Match each way to a network device.

**Parts and answers:**
- Shout across the open office: **Hub  (choices: Hub, Switch, Router)**
- Ask a receptionist who knows every desk: **Switch  (choices: Hub, Switch, Router)**
- Post office to another building: **Router  (choices: Hub, Switch, Router)**

**Explanation:** **Shout = hub**: everyone hears it and only the target keeps it. **Receptionist = switch**: it knows which desk (port) each person is at. **Post office = router**: it connects separate networks.

*Source: Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 3, activity 1 (warm-up)*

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

##### CA6-SW1

*fill · Class activity: trace the table*

**Book wording:** Table starts empty. Hosts A-D are on ports 1-4. For frames A→B, B→A, C→A, D→C: flood or forward? Learns?

**Question:** Be the switch. Hosts **A to D are on ports 1 to 4** and the table **starts empty**. Four frames arrive in this order: **A→B**, **B→A**, **C→A**, **D→C**. For each, flood or forward, and what does the switch learn?

**Parts and answers:**
- A→B: flood or forward?: **Flood (ports 2, 3, 4)  (choices: Flood (ports 2, 3, 4), Forward (port 1), Forward (port 2), Forward (port 3))**
- A→B: learns: **A = port 1  (choices: A = port 1, B = port 2, C = port 3, D = port 4)**
- B→A: flood or forward?: **Forward (port 1)  (choices: Flood (ports 1, 3, 4), Forward (port 1), Forward (port 2), Forward (port 3))**
- B→A: learns: **B = port 2  (choices: A = port 1, B = port 2, C = port 3, D = port 4)**
- C→A: flood or forward?: **Forward (port 1)  (choices: Flood (ports 1, 2, 4), Forward (port 1), Forward (port 2), Forward (port 3))**
- C→A: learns: **C = port 3  (choices: A = port 1, B = port 2, C = port 3, D = port 4)**
- D→C: flood or forward?: **Forward (port 3)  (choices: Flood (ports 1, 2, 3), Forward (port 1), Forward (port 2), Forward (port 3))**
- D→C: learns: **D = port 4  (choices: A = port 1, B = port 2, C = port 3, D = port 4)**

**Explanation:** **A→B:** B is unknown, so **flood** on ports 2, 3, 4; learn **A = port 1**. **B→A:** A is known, so **forward on port 1**; learn **B = port 2**. **C→A:** forward on port 1; learn **C = port 3**. **D→C:** C was learned from the last frame, so **forward on port 3**; learn **D = port 4**. After 4 frames the switch knows all four stations.

*Source: Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 17, activity 3 "Be the switch"*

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

*ports · key question (Slides 25 and 26 method (same steps, different network)) · Converted: build the tree*

**Book wording:** Find the spanning tree and the logical connection between the switches in Figure 6.13.

**Question:** Figure 6.13: four switches joined through four LANs in a ring. S1 has the smallest ID. **Tap the port(s) that should block** so the tree has no loop and every LAN keeps its shortest path to the root.

**Figure (switch ports to tap):** a: S1 to LAN 1 (port 1); b: S1 to LAN 2 (port 2); c: S2 to LAN 1 (port 1); d: S2 to LAN 3 (port 2); e: S3 to LAN 2 (port 1); f: S3 to LAN 4 (port 2); g: S4 to LAN 3 (port 1); h: S4 to LAN 4 (port 2).

**Accepted answers (ports to block):** {h} or {g}

**Explanation:** **S1 is the root** (smallest ID). LAN 1 and LAN 2 hang off it. S2 reaches the root through LAN 1, and S3 through LAN 2. Then LAN 3 is reached through S2, and LAN 4 through S3. That leaves **S4** with two equally short ways to the root, through LAN 3 or through LAN 4. Keeping both closes the ring, so **exactly one S4 port blocks**. If ties go to the lower switch ID (S2 before S3), S4 keeps port 1 and **port 2 to LAN 4 blocks**.

**Also accepted:** Blocking S4 port 1 (to LAN 3) instead is also a valid shortest-path tree. The slides don't give a tie-break rule.

*Source: Book (Forouzan 6e), Ch. 6, P6-6; same method as Ch6 slides (Chapter6_Devices_VLANs.pdf), slides 25 and 26 (a different network)*

##### P6-7

*ports · Converted: build the tree*

**Book wording:** Find the spanning tree and the logical connection between the switches in Figure 6.14.

**Question:** Figure 6.14: three switches and three LANs. S1 has the smallest ID. **Tap the port(s) that should block.**

**Figure (switch ports to tap):** a: S1 to LAN 1; b: S2 to LAN 1; c: S3 to LAN 1; d: S1 to LAN 2; e: S3 to LAN 2; f: S2 to LAN 3; g: S3 to LAN 3.

**Accepted answers (ports to block):** {c, f} or {c, g} or {e, f} or {e, g}

**Explanation:** **S1 is the root.** LAN 1 and LAN 2 hang off it (cost 1). S2 reaches the root through LAN 1. S3 is on both LAN 1 and LAN 2, so it keeps one and blocks the other. LAN 3 can be reached through S2 or through S3, so one of those ports blocks. The solutions file keeps S3 on LAN 2 and S3 for LAN 3, so it blocks **S3's port to LAN 1** and **S2's port to LAN 3**.

**Also accepted:** Every pair here ties on cost, so all four combinations (one S3 port to LAN 1 or LAN 2, plus one port to LAN 3) are valid trees, and the slides give no tie-break rule. The solutions file blocks S3 to LAN 1 and S2 to LAN 3. With a lower-ID tie-break, as in P6-6, S2 would win LAN 3 and S3's port to LAN 3 would block instead.

*Source: Book (Forouzan 6e), Ch. 6, P6-7*

##### CA6-ST1

*fill · Class activity: build the tree*

**Book wording:** 1 Which switch becomes the root? 2 Which link is blocked to remove the loop? Cost = hop count

**Question:** Four switches: **S1 (ID 42)**, **S2 (ID 17)**, **S3 (ID 8)**, **S4 (ID 25)**. Links: S1–S2, S1–S3, S2–S3 and S3–S4. Cost = hop count.

1. Which switch becomes the root? 2. Which link is blocked to remove the loop?

**Parts and answers:**
- 1. Root: **S3 (ID 8)  (choices: S1 (ID 42), S2 (ID 17), S3 (ID 8), S4 (ID 25))**
- 2. Blocked link: **S1–S2  (choices: S1–S2, S1–S3, S2–S3, S3–S4)**

**Explanation:** **Root = S3**: the smallest ID is 8. S1 and S2 each reach S3 in **1 hop** over their own links, and S4 hangs off S3. The **S1–S2** link is on no shortest path, it only closes the loop S1–S2–S3, so it is **blocked**.

**Note:** The deck shows this figure on the "Move the root, cut a cable" slide (Class activity 4); the card can reuse it.

*Source: Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 23, activity 4 "Find the tree"*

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

##### CA6-TF1

*tf · Class activity: true or false*

**Question:** True or false?

**True or false:**
1. A switch changes the MAC addresses in a frame. **False.** Switches never change MACs.
2. A router changes the MAC addresses when it forwards a packet. **True.** MACs are local, so routers rewrite them.
3. A hub checks the destination MAC address. **False.** A hub is physical layer only: it regenerates bits and looks at nothing.
4. A router has a network-layer address for each interface. **True.** Each interface has one link-layer and one network-layer address.

**Explanation:** A **switch** reads MAC addresses but never changes them. A **router** works up to layer 3; MAC addresses are only meaningful on one link, so it **rewrites** source and destination MACs for the next link, and it has **two addresses per interface** (link-layer and network-layer). A **hub** works only at layer 1 and does not look at addresses at all.

*Source: Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 29, activity 5*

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

**Note:** IP addresses are in the book's list but not on your slide. The slide's own list is interface numbers, MAC addresses and a combination.

*Source: Book (Forouzan 6e), Ch. 6, Q6-8; see Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 37, and activity 6 on slide 39*

##### CA6-VL1

*fill · Class activity: match*

**Book wording:** Match the scenario. Word bank: Manual, Automatic, Semiautomatic, Interface numbers

**Question:** Match each scenario to a word from the bank: **Manual**, **Automatic**, **Semiautomatic**, **Interface numbers**.

**Parts and answers:**
- 1. Admin types port numbers into the VLAN software and moves users by hand: **Manual  (choices: Manual, Automatic, Semiautomatic, Interface numbers)**
- 2. A user changes projects and is moved to the new VLAN automatically: **Automatic  (choices: Manual, Automatic, Semiautomatic, Interface numbers)**
- 3. Initial setup is manual; later moves happen on their own: **Semiautomatic  (choices: Manual, Automatic, Semiautomatic, Interface numbers)**
- 4. Ports 4, 10 and 12 are placed in VLAN 2: **Interface numbers  (choices: Manual, Automatic, Semiautomatic, Interface numbers)**

**Explanation:** **1. Manual**: the admin assigns stations at setup and moves them by hand. **2. Automatic**: stations join or leave a VLAN by admin-defined criteria, such as a project number. **3. Semiautomatic**: the initial setup is manual, migrations are automatic. **4. Interface numbers**: this one is a membership basis, not a configuration type; ports 4, 10, 12 → VLAN 2 is grouping by port.

*Source: Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 39, activity 6*

##### CA6-PR1

*written · Class activity: written*

**Question:** Prof. X (CS building) and Prof. Y (Physics building) share a project. They are on **different switches**.

1. How can a VLAN put them in one work group?
2. What must the two switches share, and how?
3. What do they gain in cost and security?

**Model answer points:**
- Create one VLAN spanning both switches and assign both professors' stations to it (by port, MAC or a combination)
- The switches must share VLAN membership information
- Ways to share it: table maintenance, frame tagging (IEEE 802.1Q) or time-division multiplexing
- Cost and time: a software change, no rewiring or moving
- Security: broadcasts stay inside the VLAN, so only the group hears them

**Model answer:** **1.** Define one VLAN that spans both switches (joined through the backbone switch) and put Prof. X's and Prof. Y's stations in it, by port, by MAC address or a combination. Same VLAN, different buildings: same work group. **2.** Each switch must know which stations on the **other** switch belong to which VLAN. They share VLAN membership by **table maintenance** (swapping membership tables periodically), **frame tagging** (an extra header names the destination VLAN; standardised as **IEEE 802.1Q**), or **time-division multiplexing** (the trunk is split into one channel per VLAN). **3.** **Cost and time:** nobody moves offices or re-runs cables; it is a software change. **Security:** the VLAN is a broadcast domain, so the project's broadcasts reach only the group and not the rest of either building.

**Explanation:** The answer is built from slides 35, 41 and 42: a VLAN can group stations on different switches, the switches must exchange membership (802.1Q tagging is the standard), and the payoff is software moves instead of cabling plus broadcasts limited to the group.

**Note:** The slides have no answer slide for this activity (think, pair, share). The model answer is assembled from slides 35, 41 and 42. Book Q6-5 and Q6-6 ask the cost and security halves on their own.

*Source: Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 43, activity 7 "Cross-building project" (think, pair, share)*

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

##### CA6-EX1

*fill · Class activity: fill in the blanks*

**Question:** Fill in the blanks.

**Parts and answers:**
- 1. A ________ sends every frame out of all other ports.: **hub or a hub or multiport repeater or multi-port repeater**
- 2. A switch learns addresses from the ________ address.: **source or source mac or source mac address or source address**
- 3. The ________ algorithm removes loops.: **spanning tree or spanning-tree or spanningtree or spanning tree algorithm or stp**
- 4. IEEE ________ defines VLAN frame tagging.: **802.1Q or 8021q or ieee 802.1q**

**Explanation:** **1. Hub**: no filtering, every frame leaves every other port. **2. Source**: destination says where to send; source says what to learn. **3. Spanning tree**: it blocks ports so there is exactly one path between any two LANs. **4. 802.1Q** (1996) standardises frame tagging and multivendor VLANs.

**Note:** The slide has no answer slide; answers come from slides 41 and 44. The "muddiest point" prompt is personal and is not an item. Watch 802.1Q against 802.1d (transparent switches).

*Source: Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 45, activity 8 (exit ticket)*
