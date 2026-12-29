# ICS 343 Fundamentals of Computer Networks: Chapter 4, Local Area Networks

*Part of the full export (ics343-course.md). Exported from the course app; read from the source (04-source, loaded the way tools/build.py loads it).*

How to use this file: it is the full text of an interactive course app, flattened so it can be read without running it. Headings: `##` chapter, `###` section, `####` slide (in deck order). Under each slide, a small italic line gives its position (Chapter N, slide k of n, counted the way the app counts, including the Practice launcher slides) and its stable id (`chapter:slide-id`), so you can point the student back to it; in the app, adding `#ch3-why-frames` (chapter, hyphen, slide id) to the course link opens that slide. Teaching slides give the explanation, then the worked example, what is on the board (tables as Markdown tables, drawn figures as their labels), the steps of step-through slides, a description of the interactive model (the app's own tutor notes: what it shows, its controls and key values), any hint, and the Remember line. Quick checks give the question, lettered options with the correct one marked, the answer, why, why not the others, the hint and the source. The Practice part at the end lists the textbook questions with answers and explanations. Subscripts are written as x_k and powers as x^k. Answers are included: when helping a student, guide before revealing.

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
