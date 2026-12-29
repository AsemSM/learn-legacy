# find-b: cold-reader findings, ch8 and ch4

## ch8

### ch8:link-fails  DENSE  severity 3
QUOTE: S and R both go through A, whose link to C costs 2.
WHY: A new network, five routers, link costs and four rounds of arithmetic arrive at once; the link costs used in the sums (3, 2, 5, 4, 3) are never listed, and the reader must pull them from the figure while following the loop.
FIX: Open with a list: "New network. Links: A-S 3, A-R 2, A-B 5, S-R 4, R-B 3, B-C 4, A-C 2. Each router wants its cost to C." Then give one rule line: "Each round, a router takes the smallest of (link to neighbor + that neighbor's cost from the round before)." Then work each round the same way, naming the numbers:
Round 1: A-C fails. A: min(3 + 5, 2 + 4, 5 + 4) = 6, by R. (R's 4 still counts A's dead link.)
Round 2: A says 6. S: min(3 + 6, 4 + 4) = 8, by R. R: min(2 + 6, 3 + 4) = 7, by B. Until now A sent packets to R and R sent them back to A.
Round 3: A: min(3 + 8, 2 + 7, 5 + 4) = 9. S still reads A's old 6: min(3 + 6, 4 + 7) = 9.
Round 4: S: min(3 + 9, 4 + 7) = 11. Stable.

### ch8:ospf-areas  DENSE  severity 3
QUOTE: the two routers on it flood a router link: “here are my links now”. A LAN cannot speak, so one of its routers announces it, with a network link.
WHY: One slide adds area, backbone, area border router, AS boundary router, router link, network link and summary link, and says why a LAN "cannot speak" without a reason.
FIX: Split the slide into steps in this order. 1) "A big AS is cut into areas. An LSP is flooded only inside its own area. Area 0 is the backbone: it touches every other area." 2) "Inside area 1, each router floods a router link: its own links and their costs." 3) "A LAN is a network, not a router, so it cannot send an LSP. One router on the LAN sends it, the network link: which routers are on this LAN." 4) "An area border router sits between an area and the backbone. It does not pass area 1's details on. It sends one summary link: this network, at this cost." 5) "An AS boundary router joins this AS to another AS and announces the networks outside." End with a three-row line: router link = my links, network link = who is on this LAN, summary link = a network and its cost from another area.

### ch8:dijkstra  DENSE  severity 2
QUOTE: Choose the smallest cost outside the tree, ringed in row 0: B at 2. It joins.
WHY: The key move, "try a link and keep the smaller", is never stated as a rule, the link costs of D, E and C come from the figure only, and D(y) is introduced and never used again.
FIX: Add before the steps: "Each row: 1) Pick the router outside the tree with the smallest cost. It joins. 2) For each of its links: new cost = its cost + the link. If this is smaller than the cost in the table, write the new cost and the new previous router. If not, keep the old one. 3) Copy every other cell down." Then show the sums with links: "Step 1, B joins at 2: C = 2 + 5 = 7 (was ∞), E = 2 + 4 = 6 (was ∞). Step 2, D joins at 3: E = 3 + 5 = 8, not less than 6, keep 6. Step 3, E joins at 6: F = 6 + 2 = 8. Step 4, C joins at 7: G = 7 + 3 = 10. Step 5, F joins at 8: G = 8 + 1 = 9, less than 10, so G becomes 9 from F." Drop "D(y)" or use it once in the rule. Say: "A router that has joined gets no more cells: that is why they are empty."

### ch8:count-to-infinity  JUMP  severity 2
QUOTE: A cannot know this is its own old news. It records 3, through B.
WHY: The 3 (A's link to B is 1, plus B's 2) is not shown, and "B’s next hop is A, so it must accept" gives no reason, yet this is the whole cause of the loop.
FIX: "Every link here costs 1. B says 'X at 2'. A adds its link to B: 1 + 2 = 3, and A records 3, through B. A tells B 'X at 3'. B's route to X goes through A, so B trusts A for it, and updates: 1 + 3 = 4. Always accept what your next hop says, because it knows its own route best. That rule is what keeps the old number alive."

### ch8:rip-timers  UNKNOWN  severity 2
QUOTE: The messages travel in UDP, on port 520. UDP can lose one, but the next comes half a minute later.
WHY: UDP and a port number have not been taught (they come in the transport chapters), and the slide uses them as known.
FIX: "RIP messages are sent inside UDP, a simple way to send data across a network. UDP does not check that a message arrived. Port 520 is the number that tells the receiver 'this is for RIP'. If one message is lost, the next comes about 30 seconds later." (Same short gloss for TCP and port 179 on ebgp, protocol 89 on ospf-messages.)

### ch8:ebgp  UNKNOWN  severity 2
QUOTE: Each pair of border routers opens a TCP connection, on port 179, and keeps it open.
WHY: TCP and ports are used before they are taught; the reason given ("updates must arrive, all of them and in order") only works if the reader knows TCP promises that.
FIX: "TCP is a way to send data that makes sure every byte arrives, in order, or tells you it could not. Port 179 is the number that says 'this is BGP'. Two border routers open one TCP connection and keep it open. This is a session."

### ch8:ospf-messages  UNKNOWN  severity 2
QUOTE: OSPF messages go straight into IP datagrams, with no UDP or TCP, so nobody below OSPF guarantees delivery. The datagram’s protocol field says 89
WHY: "protocol field", UDP and TCP are not explained; IP header fields were never shown.
FIX: "OSPF messages are put directly inside IP datagrams. (RIP uses UDP and BGP uses TCP; OSPF uses neither.) Every IP datagram has a field that says what is inside it. For OSPF the field holds the number 89. IP does not promise delivery, so OSPF sends its own acknowledgments."

### ch8:bgp-inject  DENSE  severity 2
QUOTE: The tables write it as 0.
WHY: "default route" is never defined as a table line, "0" is unexplained, and the last lines (R1 or R3, cost copied in) pile up detail in one paragraph.
FIX: "A default route is a line that matches every destination with no line of its own. In the table it is written as 0.0.0.0/0, a prefix of length 0, which matches every address. In a stub AS, R7 has one such line: send everything outside to R6." Then: "A transient AS has a line for each foreign network. R2 has: N8 by R1, N10 by R6, N14 by R3." Delete the sentence about R1 and R3 being equally short, or say only: "Several next routers can be equally short; RIP picks one."

### ch8:dijkstra-why  JUMP  severity 2
QUOTE: Its cell stays empty in every later row.
WHY: This is the first mention of empty cells; the Dijkstra slide never says a joined router's cell is left blank, and "the only other one outside is G" assumes a reason that is not stated.
FIX: Start: "In the table a router that has joined gets no more cells: its cost is final. How can A be sure?" Then add: "The tree routes are already the cheapest. A new, cheaper way to F would have to leave the tree to a router outside the tree. The only router outside besides F is G, and G already costs 10, more than F's 8. Going on from G adds a link of zero or more, so the total is at least 10."

### ch8:path-vector  JUMP  severity 2
QUOTE: to A by B, A, to itself by B, to C by B, C
WHY: Commas inside the paths and between the items are the same symbol, so the sentence cannot be parsed.
FIX: "B's column at power-on lists one path for each destination. To A: the path B, A. To B itself: just B. To C: the path B, C. The cell for D is empty: no path yet."

### ch8:ibgp  JUMP  severity 1
QUOTE: with n routers there are n × (n − 1) / 2 sessions
WHY: The division by 2 comes from nowhere (earlier N × (N − 1) counted one-way routes).
FIX: "Each of the n routers pairs with the other n − 1, which counts every pair twice (A with B, and B with A). So divide by 2. AS1 has 4 routers: 4 × 3 / 2 = 6 sessions."

## ch4

### ch4:fast-signal  DENSE  severity 3
QUOTE: A cheaper code uses one level per bit and changes only for a 1. But the receiver sets its clock by the changes, and a row of zeros has none. So first every 4 bits become 5
WHY: Baud, 4B/5B, MLT-3, NRZ-I and 8B/6T arrive in four paragraphs with no worked bits, and the step "why 5 bits fix the clock problem" is skipped.
FIX: Steps in order. 1) "Manchester sends 2 signal changes per bit. 100 Mbps would need 200 million per second (200 Mbaud). Twisted pair cannot do that." 2) "Idea: send 1 level per bit. Then 100 Mbps needs only 100 Mbaud. Problem: a row of 0s has no change, so the receiver loses its clock." 3) "Fix: 4B/5B. Every 4 data bits are replaced by 5 bits chosen so there are never many 0s in a row. Example: 0000 is sent as 11110. Cost: 100 × 5 / 4 = 125 Mbps on the wire." 4) "Then each bit gets one level. MLT-3 (copper): a 0 keeps the level, each 1 moves one step in the cycle high, middle, low, middle. NRZ-I (fiber): a 0 keeps the level, a 1 switches it." 5) "Compare 8 data bits: Manchester 16 levels; 4B/5B gives 10 bits and 10 levels." Move 100Base-T4 and 8B/6T to one short last line, or cut.

### ch4:why-limits  JUMP  severity 3
QUOTE: The signal of A needs 25.6 μs to reach D, with the delay of the equipment on the way.
WHY: The 25.6 μs comes from nowhere (the efficiency slide later uses 12.5 μs for the same 2500 m), and the step "10 Mbps means 10 bits each μs", needed for 51.2 × 10 = 512, is never said.
FIX: "10 Mbps means 10 million bits per second, which is 10 bits in each microsecond. The worst case is the longest allowed network. The signal takes 25.6 μs to cross it, counting the 12.5 μs on the cable itself plus the delay of repeaters and other equipment. D starts just before the signal arrives, so the collision happens at the far end. The garbled signal needs 25.6 μs back. Total 25.6 + 25.6 = 51.2 μs. In 51.2 μs the card sends 51.2 × 10 = 512 bits = 64 bytes."

### ch4:efficiency  JUMP  severity 2
QUOTE: Send the longest frame, 12,144 bits, and a drops to 0.01.
WHY: 12,144 and 0.01 are not worked out, and the meaning of "a" (frames on the cable) is stated but the reason efficiency depends on it is missing.
FIX: "The longest frame is 1518 bytes: 1518 × 8 = 12,144 bits. Sending it takes 12,144 / 10 = 1214.4 μs. Now a = 12.5 / 1214.4 = 0.01. Efficiency = 1 / (1 + 6.4 × 0.01) = 1 / 1.064 = 0.94, so 94%. Why a matters: the larger a, the more of the time a sender waits for the signal to cross the cable before it knows it was not hit by a collision." Mention that 6.4 is a measured constant, not derived here.

### ch4:gigabit-cables  DENSE  severity 2
QUOTE: CX, SX and LX send 10 bits for every 8 (8B/10B) with a plain two-level code, NRZ. The twisted pair uses 4D-PAM5: four pairs at once, five levels.
WHY: 8B/10B, NRZ and 4D-PAM5 are new names with no explanation, at the end of a slide whose point is cable length.
FIX: "On the wire these use the same idea as 4B/5B: extra bits are added so the clock never gets lost. 8B/10B adds 2 bits to every 8, so 1000 Mbps becomes 1250 Mbaud. NRZ then uses one level per bit. The twisted pair cannot take 1250 Mbaud, so it sends on all four pairs at once, each pair using five voltage levels. You only need the names to match them to the cable." Or cut to one sentence and keep the cable lengths.

### ch4:ten-gig  UNKNOWN  severity 2
QUOTE: Such long lines are the world of telephone companies and their system, SONET.
WHY: SONET, WAN and OC-192 are never explained in the course so far.
FIX: "SONET is the standard that telephone companies use for their own long fiber lines. A WAN is a network over long distances such as between cities. The WAN version of 10 Gigabit Ethernet puts the frames into SONET, so it can use the telephone companies' lines. OC-192 is the name of a SONET link at about 10 Gbps." Or remove OC-192.

### ch4:best-effort  UNKNOWN  severity 2
QUOTE: You know this style from IP and UDP.
WHY: UDP has not been taught yet (it comes in the transport chapters), and TCP is named as a fix with no explanation.
FIX: "You know this style from IP: an IP datagram is sent with no promise that it arrives. Higher layers, such as TCP, add the promise: TCP counts what it receives, and sends it again if something is missing. That comes later in the course."

### ch4:arp-far  JUMP  severity 2
QUOTE: So the host first compares networks, using the /24 of its own address.
WHY: The comparison is never shown, so the reader does not see how 192.168.1.20 and 203.0.113.9 fall on different sides.
FIX: "/24 means the first 24 bits, the first three bytes, name the network. The host's network is 192.168.1. The server 192.168.1.20 starts with 192.168.1: same network, ask ARP for it directly. The server 203.0.113.9 starts with 203.0.113: different network, so ask ARP for the router 192.168.1.1 instead."
