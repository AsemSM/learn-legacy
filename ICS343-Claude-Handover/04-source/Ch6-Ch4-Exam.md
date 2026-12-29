# Ch 6 and Ch 4 for the exam

Only what is in the final's scope: 6.1, 6.2 and 4.1. ARP and 10 Gigabit are out. If time is short, do parts 1, 2, 3 and 5.

# Chapter 6: switches

## 1. What each box does

Think of three helpers. A **hub** shouts everything to everyone, because it only copies the signal. A **switch** reads the link-layer (MAC) address on the frame and sends it out of one port. A **router** also reads the IP address, and it carries packets from one network to another.

| | Hub | Switch | Router |
|---|---|---|---|
| Layers | 1 | 1 and 2 | 1, 2 and 3 |
| Stops collisions? | no | yes | yes |
| Stops broadcasts? | no | **no** | **yes** |
| Changes MAC addresses? | no | no | **yes, both** |

**Counting domains.** A collision domain is a place where two frames can crash into each other, and a broadcast domain is everyone who hears a broadcast. So count like this:
- Collision domains: one for every **used port of a switch or router**. Everything behind a hub is together one domain. A cable from a switch to a router is one domain, so count it once.
- Broadcast domains: one for every **router interface**, or one for every **VLAN**.

*Example.* A router joins switch X and switch Y. X has 3 PCs. Y has 2 PCs and a hub with 3 PCs. X has 3 cables to PCs and 1 to the router, so 4. Y has 2 PCs, 1 hub and 1 router cable, so 4. That makes **8 collision domains and 2 broadcast domains**.

**Through a router,** the IP addresses stay the same all the way, but the MAC addresses are new on every link. If A sends to B through router R:

| Link | Source MAC | Destination MAC | IP addresses |
|---|---|---|---|
| A to R | A | R, the side near A | A to B |
| R to B | R, the side near B | B | A to B |

## 2. How a switch fills its table

Nobody fills the table by hand. The switch learns by watching who sends. For every frame it does two things: it **learns the source** (this address is behind this port), and it **looks up the destination**. If the destination is known, the frame goes out of that one port. If it is unknown or a broadcast, the frame goes out of every port **except the one it came in on**, which is called flooding.

*Example.* A, B, C and D are on ports 1, 2, 3 and 4, and the table starts empty:

| Frame | Learns | Leaves by | Why |
|---|---|---|---|
| A to D | A on 1 | 2, 3, 4 | D is unknown, flood |
| D to A | D on 4 | 1 | A is known |
| C to D | C on 3 | 4 | D is known |
| D to B | nothing new | 1, 2, 3 | B has never sent |

The trap is to learn the destination. The switch learns only from the **source**, so a station that never sends is never learned. If the destination is on the same port the frame came from (for example both behind one hub), the switch sends nothing.

## 3. Spanning tree

People add extra cables as a backup, but then flooded frames can circle for ever, because nothing in a frame tells it to stop. So the switches agree to block some ports until no loop is left. The cables stay plugged in, and a blocked port opens again if another cable breaks.

You can do it in three moves:
1. **Root:** the switch with the **smallest ID**, not the smallest name.
2. **Shortest path:** each other switch keeps its path with the fewest cables to the root. In a tie, take the neighbor with the smaller ID.
3. **Block** every cable that nobody uses.

*Example.* The IDs are S1 = 30, S2 = 18, S3 = 27, S4 = 12, S5 = 41. The cables are S1-S2, S1-S3, S1-S5, S2-S4, S3-S4 and S3-S5.
S4 is the root, because 12 is the smallest. S2 and S3 are next to it. S5 goes through S3 (2 cables). S1 can go through S2 or S3, both 2 cables, so it takes S2, because 18 is less than 27. **Blocked: S1-S3 and S1-S5.**

**Check yourself:** S switches keep S − 1 cables. Here 5 switches keep 4 of the 6 cables, so 2 are blocked.

## 4. VLAN

Without VLANs, moving a person to another group means moving a cable. A VLAN is a LAN made **in software**, so you change a list instead. Each VLAN is its own broadcast domain, so a broadcast leaves only by the ports of the same VLAN. Because the VLANs are separate networks, a packet from one VLAN to another needs a **router**, even on the same switch.

*Example.* Ports 1, 3 and 6 are VLAN 1, and ports 2, 4, 5 and 8 are VLAN 2. A broadcast enters by port 4, so it leaves by **2, 5 and 8**.

Words to know: members are chosen by port number or MAC address. The **trunk** is the cable between two switches that carries all VLANs, and a **tag** on the frame (**802.1Q**) says which VLAN it belongs to.

# Chapter 4: Ethernet

## 5. The frame

An Ethernet frame is the data with 18 bytes around it, and the order is always the same:

| Destination | Source | Type | Data | CRC |
|---|---|---|---|---|
| 6 bytes | 6 | 2 | 46 to 1500 | 4 |

So the frame is **64 to 1518 bytes**. The preamble (7 bytes) and SFD (1 byte) come before it and are not counted. If the data is shorter than 46 bytes, the card adds padding. *Example:* 38 bytes of data need 46 − 38 = **8 bytes of padding**, and the frame is 64 bytes.

Ethernet drops a damaged frame silently and sends no acknowledgment. Resending is the job of the layers above.

**Reading a frame in hex.** Take bytes 1 to 6 as the destination, 7 to 12 as the source, and 13 and 14 as the type (08 00 is IP). Then look at the **second hex digit** of the destination:
- even: **unicast**, one station (4**A**:...)
- odd: **multicast**, a group (4**7**:..., B**3**:...)
- all FF: **broadcast**, everyone

The bytes are sent left to right, but the bits of each byte go out backwards. 47 is 0100 0111, so it is sent as **1110 0010**.

## 6. Why the shortest frame is 64 bytes

On a shared cable a station notices a collision only while it is still sending. If the frame is too short, it finishes before the bad news comes back. So the frame must last for the trip there **and back**:

**smallest frame = 2 × propagation time × rate**

On classic Ethernet the trip there and back is at most 51.2 μs, and 51.2 μs × 10 Mbps = 512 bits = **64 bytes**.

*Example with other numbers.* A 1000 m cable, 2 × 10⁸ m/s, 100 Mbps. One way is 1000 / (2 × 10⁸) = 5 μs, both ways 10 μs, and 10 μs × 100 Mbps = **1000 bits**.

This also explains the lengths. With the same 512 bits and ten times the speed, the time is a tenth, so the cable must be a tenth too: 2500 m at 10 Mbps, 250 m at 100 Mbps, 25 m at 1 Gbps.

## 7. Two small sums

**Bandwidth per station.** Stations on a shared cable share the 10 Mbps, and a bridge cuts the cable in two so that fewer stations share. *Example:* 12 stations get 10 / 12 = 0.83 Mbps each. A bridge makes two groups of 6, so each gets 10 / 6 = **1.67 Mbps**. With a switch every station has its own domain. **Full duplex** has a separate path in each direction, so there are no collisions and no CSMA/CD.

**Efficiency.** Efficiency = 1 / (1 + 6.4 × a), where a = propagation time / transmission time. *Example:* 2500 m is 12.5 μs, and 512 bits at 10 Mbps take 51.2 μs. So a = 0.244 and the efficiency is **39%**. A longer frame wastes less, so 1518 bytes reach 94%.

## 8. Names of the cables

The name tells you the answer: the number is the speed in Mbps, **T** is twisted pair, and **F** is fiber.

| Name | Cable | Reach |
|---|---|---|
| 10Base5 | thick coax | 500 m |
| 10Base2 | thin coax | 185 m |
| 10Base-T | twisted pair | 100 m |
| 10Base-F | fiber | 2000 m |
| 100Base-TX | twisted pair, 2 pairs | 100 m |
| 100Base-FX | 2 fibers | |
| 1000Base-T | twisted pair, **4 pairs** | 100 m |
| 1000Base-SX | fiber, **short** wave | 550 m |
| 1000Base-LX | fiber, **long** wave | 5000 m |

**What changed with speed.** 10 Mbps uses Manchester, which keeps the clock but needs 20 Mbaud. At 100 Mbps that would be 200 Mbaud, too fast for the cable, so Fast Ethernet uses **4B/5B** (125 Mbps on the line) with MLT-3 on copper or NRZ-I on fiber. Gigabit has **carrier extension** (a short frame is stretched to 512 bytes) and **frame bursting** (several short frames sent together). The 48-bit address and the frame format never changed.

# Try these (8 minutes)

1. The table is empty. A (port 1) sends to B (port 2), then B sends to A. Ports 1 to 4 are used. Which ports does each frame leave by?
2. 6 switches are joined by 9 cables. How many cables are blocked?
3. One switch, 8 PCs, 2 VLANs. How many collision and broadcast domains?
4. A frame starts with B2 11 05 7C 08 06 28 D2 44 9F 3E 61 08 00. Destination, its type, and source?
5. The data is 20 bytes. How much padding, and how long is the frame?
6. A cable is 2000 m, 2 × 10⁸ m/s, 10 Mbps, CSMA/CD. What is the smallest frame?

### Answers

1. First frame: **2, 3, 4** (B unknown). Second frame: **1** (A was learned).
2. The tree keeps 6 − 1 = 5, so **4** are blocked.
3. **8** collision domains (one per port) and **2** broadcast domains (one per VLAN).
4. Destination B2:11:05:7C:08:06, **unicast** because 2 is even. Source 28:D2:44:9F:3E:61. The 08 06 is part of the address, so do not read it as the type. The type is 08 00, IP.
5. 46 − 20 = **26 bytes** of padding, and the frame is **64 bytes**.
6. One way 10 μs, both ways 20 μs, × 10 Mbps = **200 bits**.
