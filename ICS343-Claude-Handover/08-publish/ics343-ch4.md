# ICS 343 Fundamentals of Computer Networks: Chapter 4, Local Area Networks

*Part of the full export (ics343-course.md). Exported from the course app; read from the source (04-source, loaded the way tools/build.py loads it).*

How to use this file: it is the full text of an interactive course app, flattened so it can be read without running it. Headings: `##` chapter, `###` section, `####` slide (in deck order). Under each slide, a small italic line gives its position (Chapter N, slide k of n, counted the way the app counts, including the Practice launcher slides) and its stable id (`chapter:slide-id`), so you can point the student back to it; in the app, adding `#ch3-why-frames` (chapter, hyphen, slide id) to the course link opens that slide. Teaching slides give the explanation, then the worked example, what is on the board (tables as Markdown tables, drawn figures as their labels), the steps of step-through slides, a description of the interactive model (the app's own tutor notes: what it shows, its controls and key values), any hint, and the Remember line. Quick checks give the question, lettered options with the correct one marked, the answer, why, why not the others, the hint and the source. The Practice part at the end lists the textbook questions with answers and explanations. Subscripts are written as x_k and powers as x^k. Answers are included: when helping a student, guide before revealing.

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

## Practice: book questions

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
