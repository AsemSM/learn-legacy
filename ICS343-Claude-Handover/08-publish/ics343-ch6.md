# ICS 343 Fundamentals of Computer Networks: Chapter 6, Connecting Devices and VLANs

*Part of the full export (ics343-course.md). Exported from the course app; read from the source (04-source, loaded the way tools/build.py loads it).*

How to use this file: it is the full text of an interactive course app, flattened so it can be read without running it. Headings: `##` chapter, `###` section, `####` slide (in deck order). Under each slide, a small italic line gives its position (Chapter N, slide k of n, counted the way the app counts, including the Practice launcher slides) and its stable id (`chapter:slide-id`), so you can point the student back to it; in the app, adding `#ch3-why-frames` (chapter, hyphen, slide id) to the course link opens that slide. Teaching slides give the explanation, then the worked example, what is on the board (tables as Markdown tables, drawn figures as their labels), the steps of step-through slides, a description of the interactive model (the app's own tutor notes: what it shows, its controls and key values), any hint, and the Remember line. Quick checks give the question, lettered options with the correct one marked, the answer, why, why not the others, the hint and the source. The Practice part at the end lists the textbook questions with answers and explanations. Subscripts are written as x_k and powers as x^k. Answers are included: when helping a student, guide before revealing.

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
