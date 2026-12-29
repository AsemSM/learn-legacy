# Ch4 story: Ethernet LANs

**Guiding question.** One LAN started in the 1980s as a shared cable at 10 Mbps. Today it runs at 10 Gbps and more, and the frame is still the same. What broke each time it got faster, and what was changed to fix it?

**Chain of ideas**
1. One cable, every station hears everything, 10 Mbps. Whose turn it is was settled by CSMA/CD (3C). Left open: what a bit looks like, where a frame starts, whom it is for.
2. Bits need a clock: Manchester puts a change in the middle of every bit. Price: twice the signal rate (this comes back at 100 Mbps).
3. The frame: seven fields in wire order. Its smallest size comes from collision detection, its largest from fairness and memory. A damaged frame is dropped in silence.
4. Whom it is for: the address in the card, the order its bits leave, the one bit that says one station or a group. Then read a frame from raw bytes.
5. The IP address already names the destination, so why a second address? Because a frame lives on one link only. ARP finds the second address from the first; for a far server it asks for the router.
6. The shared cable gets crowded: cable names, efficiency 39%, then bridge, switch, full duplex. With the last step nothing collides.
7. Ten times faster: the smallest frame is over ten times sooner, so the network must be ten times shorter, or stop sharing. Manchester no longer fits the cable either. At 1 Gbps the length falls to 25 m, so sharing is given up. At 10 Gbps it is gone.
8. What survived: the frame and the address. What went: CSMA/CD, the length limit it set, Manchester, the single cable. Stars of switches lead into ch6.

**Examples used (deck slide numbers)**: layers s4; frame s6; link addresses Alice to Bob s7; bit order 47:20:1B:2E:08:EE s8; unicast and multicast s9; ARP request and reply s10; Manchester s11; 10Base names and table s12-14; efficiency 39% s15; Fast Ethernet tree, table, encoders s16, s17; gigabit table s18; minimum and maximum frame s19; bridge and domains s20, s21; switch s22; full duplex s23; topologies s24.

**Coverage**
| Deck idea | Slide here |
|---|---|
| s3 LAN, topologies, technologies and rates | one-cable, rivals |
| s4 IEEE 802, LLC, MAC, NIC | ieee802 |
| s5 evolution, compatibility, years, 40 to 400 Gbps | ten-gig, what-survived |
| s6 connectionless, unreliable, CRC-32, 1-persistent, seven fields | best-effort, frame |
| s7 link addressing | two-addresses |
| s8, s9 address, order, types | mac, line-order, three-types, read-hex |
| s10 ARP | arp, arp-far |
| s11 Manchester | manchester |
| s12-14 10Base | names10 |
| s15 efficiency | efficiency |
| s16, s17 Fast Ethernet | ten-times, fast-signal |
| s18 Gigabit, 802.3z, 802.3ae | gigabit-mac, gigabit-cables, ten-gig |
| s19 frame length | frame-size, why-limits |
| s20-23 bridge, switch, full duplex | bridge, switch-domains, full-duplex |
| s24 topologies | topologies |
From the book only, because the question bank asks them: autonegotiation, carrier extension, frame bursting, the 10 Gigabit table.

**Tools**: `net-switch` (frame bar, bytes, domains, small networks) because the frame and the LAN are the whole chapter; `net-line` waves for Manchester because the mid-bit change is seen, not told; one chapter figure that races the same 512-bit frame at four rates, because "what breaks" is a length that shrinks.

**Round 2.** The collision race is drawn (why-limits) and returns at 100 Mbps (ten-times). The raw bytes are shown before they are cut (read-hex). The upper limit moved to frame-size. fast-signal shows 16 against 10 signal levels for the same 8 bits.
