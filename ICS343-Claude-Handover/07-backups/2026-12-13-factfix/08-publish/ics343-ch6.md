# ICS 343 Fundamentals of Computer Networks: Chapter 6, Connecting Devices and VLANs

*Part of the full export (ics343-course.md). Exported from the course app; read from the source (04-source, loaded the way tools/build.py loads it).*

How to use this file: it is the full text of an interactive course app, flattened so it can be read without running it. Headings: `##` chapter, `###` section, `####` slide (in deck order). Under each slide, a small italic line gives its position (Chapter N, slide k of n, counted the way the app counts, including the Practice launcher slides) and its stable id (`chapter:slide-id`), so you can point the student back to it; in the app, adding `#ch3-why-frames` (chapter, hyphen, slide id) to the course link opens that slide. Teaching slides give the explanation, then the worked example, what is on the board (tables as Markdown tables, drawn figures as their labels), the steps of step-through slides, a description of the interactive model (the app's own tutor notes: what it shows, its controls and key values), any hint, and the Remember line. Quick checks give the question, lettered options with the correct one marked, the answer, why, why not the others, the hint and the source. The Practice part at the end lists the textbook questions with answers and explanations. Subscripts are written as x_k and powers as x^k. Answers are included: when helping a student, guide before revealing.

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
