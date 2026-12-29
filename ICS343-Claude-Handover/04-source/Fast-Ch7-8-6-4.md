# Fast track: chapters 7, 8, 6 and 4

This replaces reading the slides. In each part, read the idea, follow the example with a pen, then do **Your turn**. The answers are at the very end. ★ means a past final asked it.

---

# Chapter 7 (45 minutes)

## 1. How packets travel ★

There are two ways to send the packets of one message.

- **Datagram:** nothing is set up. Each packet carries the full destination address and may take its own route, so packets can arrive out of order. If a router fails, the next packets go around it.
- **Virtual circuit** ★: a path is agreed first (setup, transfer, teardown). All packets follow it by a short label, so they stay in order. If a router on the path fails, the circuit breaks.

**Flow control** protects one slow receiver. **Congestion** means too many packets in part of the network.

## 2. Delays ★

| Delay | What it is | How to compute it |
|---|---|---|
| **Transmission** | pushing the whole packet onto the cable | bits / rate |
| **Propagation** | one bit travelling to the other end | distance / signal speed |
| **Processing** | the router's work on the packet | given |
| **Queuing** | waiting in the router's queues | given |

A longer packet changes only transmission. A longer cable changes only propagation. If the same packet on the same path has a different delay, only **queuing** can be the reason ★.

**Example.** 1500 bytes at 10 Mbps: 1500 × 8 = 12,000 bits, and 12,000 / 10,000,000 = **1.2 ms**. Over 2700 m at 3 × 10^8 m/s, propagation is 2700 / (3 × 10^8) = **9 μs**.

**A whole path** ★: 3 routers make 4 links. Count transmission, propagation and processing once per link (4 times), and queuing once per router (3 times).

**Throughput** of a path is the rate of its slowest link. If several flows share that link, divide its rate by the number of flows ★.

## 3. From one address to its block ★

An address has 32 bits in 4 bytes. In **/n**, the first n bits name the network, and the other 32 − n bits name the machine. So a block has **2^(32 − n)** addresses.

**Example: 167.199.170.82/27.**

1. The prefix cuts byte 4, because 27 = 8 + 8 + 8 + 3.
2. The block size is 2^(32 − 27) = 32, so blocks in byte 4 start at 0, 32, 64, 96 and so on.
3. 82 lies between 64 and 96. So the first address is **.64**, and the last is **.95**, one before the next block.
4. The first address names the network and the last is the broadcast address. So the last **host** is **.94**, and there are 32 − 2 = 30 hosts.

**When the cut is in byte 3,** do the same there. For /20, 4 bits of byte 3 are prefix, so byte 3 moves in steps of 2^(8 − 4) = 16. Byte 4 is 0 in the first address and 255 in the last.

| Prefix | /25 | /26 | /27 | /28 | /29 | /30 |
|---|---|---|---|---|---|---|
| Block size | 128 | 64 | 32 | 16 | 8 | 4 |
| Last mask byte | 128 | 192 | 224 | 240 | 248 | 252 |

## 4. How large a block? ★

Round up to a power of 2, then n = 32 − the power.
900 addresses: 1024 = 2^10, so **/22**. 2105 addresses: 2048 is too small, so 4096 = 2^12 and **/20**.
If the question says **hosts**, add 2 before you round.

## 5. Divide a block

You own 10.0.0.0/24 (256 addresses) and need 50, 100 and 20 addresses.

1. Round up: 64, 128, 32.
2. Sort from **large to small**, so that every block can start at a multiple of its own size.
3. Place them one after the other. Last = first + size − 1.

| Needs | Gets | Block | Last |
|---|---|---|---|
| 100 | 128 | 10.0.0.0/25 | .127 |
| 50 | 64 | 10.0.0.128/26 | .191 |
| 20 | 32 | 10.0.0.192/27 | .223 |

Left over: 10.0.0.224/27.

## 6. Merge blocks ★

Two blocks merge only if they have the **same size**, lie **side by side**, and the first starts at a **multiple of the double size**. The prefix gets one shorter.

- .128/26 and .192/26 become **.128/25**, because 128 is a multiple of 128.
- .64/26 and .128/26 do **not** merge, because 64 is not a multiple of 128.
- A small block that lies inside the merged block adds nothing.

**Classes:** first byte 0 to 127 is A (/8), 128 to 191 is B (/16), 192 to 223 is C (/24), 224 to 239 is D (multicast), 240 to 255 is E (reserved).

**Your turn 7**
a) First address, last address and last host of 192.168.10.77/28.
b) First and last address of 172.16.45.200/20.
c) Prefix for 300 addresses.
d) Transmission delay of 10 packets of 10,000 bits at 50 Mbps.

➡ Then do the Ch 7 past-final questions in Practice.

---

# Chapter 8 (65 minutes)

## 1. The goal

Every router needs a **forwarding table**: for each destination, which neighbor comes next. Links have costs, and the best path has the smallest sum. With N routers there are N × (N − 1) least-cost paths, so 10 routers need **90** ★.

## 2. Dijkstra ★ (the most repeated problem)

You have the whole map and build the tree from one router. Repeat two moves:

1. The **cheapest** router outside the tree joins. Its cost is now final.
2. Try each of its links: its cost + the link. If that is smaller than what is written, replace it, and note the letter of the router that just joined.

**Example from A.** Links: A-B 3, A-C 1, A-F 4, B-C 1, B-D 4, C-E 8, D-E 1, D-F 5.

| Joins | B | C | D | E | F |
|---|---|---|---|---|---|
| A | 3 (A) | **1 (A)** | ∞ | ∞ | 4 (A) |
| C | **2 (C)** | | ∞ | 9 (C) | 4 (A) |
| B | | | 6 (B) | 9 (C) | **4 (A)** |
| F | | | **6 (B)** | 9 (C) | |
| D | | | | **7 (D)** | |

Check one step: when C joins at cost 1, B becomes 1 + 1 = 2, which beats 3.

**The forwarding table** ★. The letter is the router just **before**, not the next hop. So trace back: E came from D, D from B, B from C, C from A. The path is A, C, B, D, E, and the next hop is **C**.

| Destination | B | C | D | E | F |
|---|---|---|---|---|---|
| Cost | 2 | 1 | 6 | 7 | 4 |
| Next hop | C | C | C | C | F |

If two routers have the same cost, either may join first.

## 3. Distance vector (Bellman-Ford) ★

Here a router has no map. It only hears from its neighbors what each destination costs **them**.

**New cost = link to the neighbor + the neighbor's cost.** Take the smallest. That neighbor is the next hop.

A has a link of 2 to B and of 5 to C. For D, B says 7 and C says 1. Over B it is 2 + 7 = 9, over C it is 5 + 1 = 6. So A writes **6, next hop C**.

- **First vector** ★: 0 for itself, the link cost for each neighbor, ∞ for everyone else.
- **Count to infinity** ★: when a link breaks or gets worse, two neighbors keep trusting each other's old route, so the cost creeps up step by step.
- **Split horizon:** do not tell a neighbor about a route that goes through that neighbor. **Poisoned reverse:** tell it, but with cost ∞.

| | Distance vector | Link state |
|---|---|---|
| Tells | only the neighbors | everyone (flooding) |
| About | all destinations | only its own links |
| Needs the full map ★ | no | **yes** |
| Algorithm | Bellman-Ford | Dijkstra |

## 4. The three protocols ★

An **autonomous system (AS)** is a network under one administration. Inside it runs RIP or OSPF. Between ASs runs BGP.

| | RIP | OSPF | BGP |
|---|---|---|---|
| Method | distance vector | link state | **path vector** |
| Where | inside an AS | inside an AS | between ASs |
| Cost | hops, 16 = unreachable | sum of link costs | policy first |
| Runs on | UDP, port 520 | IP, protocol 89 | TCP, port 179 |

**RIP update.** Add 1 hop to everything you receive. Then accept a route in three cases: it is **new**, it is **cheaper**, or it comes from the **same next router** as your old route, even if it is worse.

Your table: N2 cost 3 over R2, N3 cost 2 over R4. R2 sends N2 5, N3 1, N4 3. After adding 1 you have 6, 2 and 4.
N2 becomes **6**, because it comes from the same router. N3 stays at 2 over R4, because 2 is not cheaper. N4 is new, so it is added with **4** over R2.

RIP timers: a message about every 30 s, a route expires after 180 s, and it is removed 120 s later.
OSPF areas: details stay inside an area, and only summaries cross the backbone, area 0.

## 5. BGP questions ★ (14 marks in one paper)

- **Border router:** has a link that leaves its AS. Take the router at **both** ends of that link.
- **eBGP** runs between border routers of two ASs. **iBGP** runs between all routers inside one AS. RIP or OSPF runs on every router too, so a border router runs **all three** ★.
- iBGP sessions in an AS with n routers: n(n − 1)/2.
- **Path table:** the networks, the next router, and the AS path with your own AS in front.
- **Choosing a route:** first drop paths that contain your own AS (a loop), then take the highest LOCAL-PREF, then the shortest AS path.

**Example.** AS1 has R1, R2, R3. R1 links to R4 in AS2, and R2 links to R6 in AS3. The table of R1:

| Networks in | Next | Path |
|---|---|---|
| AS2 | R4 (R1 is the exit itself) | AS1, AS2 |
| AS3 | R2 (R2 is the exit) | AS1, AS3 |

**Your turn 8**
a) Dijkstra from A: A-B 2, A-C 5, B-C 1, B-D 7, C-D 3. Give the cost and next hop for B, C and D.
b) In that network, what is the first distance vector of D for A, B, C, D?
c) An AS has 5 routers. How many iBGP sessions?
d) You have N7 with cost 4 over R3. R5 sends N7 with cost 2. What do you write?

➡ Then do the Ch 8 past-final questions in Practice.

---

# Chapter 6 (20 minutes)

## 1. Three boxes

| | Hub | Switch | Router |
|---|---|---|---|
| Layers | 1 | 1, 2 | 1, 2, 3 |
| Looks at | nothing | link-layer address | IP address too |
| Splits **collision** domains | no | yes, one per port | yes |
| Splits **broadcast** domains | no | **no** | **yes** |
| Changes link-layer addresses | no | no | yes, both |

A repeater makes the signal new again, and a hub is a repeater with many ports. The router's main job ★ is to forward packets **between networks**. The IP addresses stay the same all the way.

## 2. How a switch learns

When a frame arrives, the switch does two things:

1. **Destination:** known means it goes out of that one port. Unknown or broadcast means it goes out of every port **except** the one it came in on. If the destination is on the same port, the frame is not forwarded.
2. **Source:** it writes the source address with the port into its table.

**Example with an empty table.** A (port 1) sends to D (port 4): D is unknown, so flood, and learn A on port 1. Then D answers A: A is known, so the frame goes only to port 1, and the switch learns D on port 4.

## 3. Spanning tree

Backup cables make loops, and flooded frames circle for ever. So the switches block ports until no loop is left.

1. The switch with the **smallest ID** is the root.
2. Each other switch keeps its shortest path to the root.
3. Every port that is not on the tree is blocked. It is not unplugged, and it opens again if a tree link fails.

A tree of S switches has S − 1 cables. So 6 switches with 9 cables keep 5 and block 4.

## 4. VLAN

A VLAN is a LAN made **in software**, so moving a person to another group changes a list and not a cable. Each VLAN is one broadcast domain, and a packet between two VLANs needs a **router**.
Membership goes by port number or by link-layer address. The **trunk** is the cable between switches that carries all VLANs, and a **tag** (802.1Q) on each frame names its VLAN.

**Your turn 6**
a) A switch with 8 ports, one computer on each: how many collision and broadcast domains?
b) 5 switches are joined by 7 cables. How many cables are blocked?
c) Which address does a switch learn from?

---

# Chapter 4 (20 minutes)

## 1. The frame

| Destination | Source | Type | Data | CRC |
|---|---|---|---|---|
| 6 bytes | 6 bytes | 2 bytes | 46 to 1500 bytes | 4 bytes |

The whole frame is **64 to 1518 bytes**, because 18 bytes surround the data. If the data is shorter than 46 bytes, it is padded. The preamble (7 bytes) and the start delimiter (1 byte) come before it and do not count.
Ethernet drops damaged frames silently and sends **no** acknowledgment.

**Why at least 64 bytes?** With CSMA/CD a station must still be sending when the news of a collision comes back. On 10 Mbps that takes up to 51.2 μs, and 51.2 μs × 10 Mbps = 512 bits = 64 bytes.

## 2. Addresses

A link-layer address has 48 bits, written as 12 hex digits. Look at the **second** hex digit:

- even: **unicast**, one station (4**A**:30:...)
- odd: **multicast**, a group (4**7**:20:...)
- all FF: **broadcast**, everyone

In a dump, bytes 1 to 6 are the destination, 7 to 12 the source, 13 and 14 the type, and the last 4 the CRC.

## 3. Names of the cables

| Name | Cable | Reach |
|---|---|---|
| 10Base5 | thick coax | 500 m |
| 10Base2 | thin coax | 185 m |
| 10Base-T | twisted pair | 100 m |
| 10Base-F | fiber | 2000 m |

The first number is Mbps, T is twisted pair and F is fiber.

## 4. Getting faster

- A **bridge** splits the collision domain. 12 stations on 10 Mbps get 10 / 12 = 0.83 each. With two segments of 6, each station gets 10 / 6 = 1.67 Mbps.
- **Full duplex** has a separate path each way, so there are **no collisions and no CSMA/CD**.
- 10 Mbps uses **Manchester**, which needs two levels per bit. At 100 Mbps that is too fast, so Fast Ethernet uses **4B/5B**: 5 bits for every 4, which makes 125 Mbps, then MLT-3 on copper or NRZ-I on fiber.
- Ten times faster means a tenth of the length for CSMA/CD: 2500 m, 250 m, 25 m.
- Gigabit: **carrier extension** stretches a short frame to 512 bytes, and **frame bursting** sends several short frames together.
- Every speed keeps the same 48-bit address and the same frame.

**Your turn 4**
a) The data is 20 bytes. How long is the frame?
b) What type of address is 2B:14:05:AA:01:3C?
c) What are the largest cable length and the cable of 10Base-T?

---

# Answers

**7** a) .64, .79, last host .78. b) 172.16.32.0 and 172.16.47.255. c) 512 = 2^9, so /23. d) 100,000 / 50,000,000 = 2 ms.
**8** a) B 2 over B, C 3 over B, D 6 over B. b) ∞, 7, 3, 0. c) 5 × 4 / 2 = 10. d) 2 + 1 = 3, which is cheaper than 4, so cost 3 over R5.
**6** a) 8 collision domains, 1 broadcast domain. b) The tree keeps 4, so 3 are blocked. c) The source address.
**4** a) 64 bytes, because the data is padded to 46. b) B is 11, odd, so multicast. c) 100 m, twisted pair.
