/* ICS 343 Chapter 4: tutor data. One note per hook; no calculator ops. */
var WIDGET_NOTE={
 ch4_cable:'Static: five stations A to E on one shared cable (bus). B sends to D; the signal runs both ways and all stations hear it.',
 ch4_shapes:'Static: three LAN shapes, bus, ring and star.',
 ch4_layers:'Static: IEEE 802 covers physical and data link only; data link is split into LLC and MAC.',
 ch4_man:'Waveform of 10100111 in Manchester (0 high to low, 1 low to high) and differential Manchester (starts high; a change at the start of the bit means 0). Tap a bit to flip it.',
 ch4_strip:'Static: the Ethernet frame, Preamble 7, SFD 1 (physical layer), destination 6, source 6, type 2, data and padding 46 to 1500, CRC 4; frame 64 to 1518 bytes.',
 ch4_size:'Frame bar for 30, 46 or 1500 bytes of data. Opens on 30: 16 bytes of padding, frame 64 bytes.',
 ch4_race0:'Two cables at the same moment (13, 25.6, 38, 51.2 us). A sends to D at the far end, D starts just before the signal arrives, the collision news is back after 51.2 us. With 64 bytes A is sending until then and notices; with 32 bytes A finished at 25.6 us and notices nothing.',
 ch4_crc:'A real frame with its CRC-32, as sent or with one bit flipped (48 became 49). With the flip the receiver computes a different CRC and drops the frame silently.',
 ch4_mac:'Static: 4A:30:10:21:10:1A as 6 bytes; the first byte 4A opened into 0100 and 1010.',
 ch4_order:'Static table for 47:20:1B:2E:08:EE: each byte in binary and as sent, last bit first (47 = 01000111 is sent 11100010).',
 ch4_types:'Static: the first byte of 4A... (last bit 0, unicast), 47... (1, multicast) and FF:FF:FF:FF:FF:FF (broadcast).',
 ch4_hex:'Static: an ARP request as raw bytes, then the same bytes cut into fields: destination FF FF FF FF FF FF, source 02 00 00 00 00 0A, type 08 06 (ARP), 46 bytes of data and padding, CRC.',
 ch4_hops:'Alice (N1 L1), R1 (L2, L4), R2 (L5, L7), Bob (N8 L8), one link at a time. Frames: L2 L1, then L5 L4, then L8 L7, each with the same packet N1 to N8.',
 ch4_arp:'Three steps on one LAN: A broadcasts a request (to all F, from L1, who has N2?), B alone replies by unicast (to L1, from L2), then A sends its packet to L2. The three frames stay listed below.',
 ch4_far:'Host 192.168.1.10/24 sends to 192.168.1.20 (asks ARP for that host) or to 203.0.113.9 (asks for the router 192.168.1.1). Opens on the far server.',
 ch4_ten:'Static ruler: 10Base5 500 m thick coax, 10Base2 185 m thin coax, 10Base-T 100 m twisted pair, 10Base-F 2000 m fiber.',
 ch4_eff:'Efficiency table for 2500 m at 10 Mbps: 512-bit frames give a = 0.24 and 39%; 12,144-bit frames give a = 0.01 and 94%.',
 ch4_bridge:'Twelve stations in 1, 2 or 4 segments: 0.83, 1.67 or 3.33 Mbps per station; as many collision domains as segments.',
 ch4_star:'Four stations on a hub (1 collision domain) or a switch (4 domains). Opens on the switch.',
 ch4_duplex:'A station and a switch with one link (half duplex, 10 Mbps in total) or two (full duplex, 20 Mbps, no CSMA/CD).',
 ch4_race:'A 512-bit frame on three networks, when half or all of it is sent. 10 Mbps and 2500 m: the news is back at 51.2 us, just in time. 100 Mbps and 2500 m: finished after 5.12 us, the signal is a fifth of the way. 100 Mbps and 250 m: just in time again.',
 ch4_enc:'The bits 00001110 at 100 Mbps: 16 signal levels in Manchester; 4B/5B makes 11110 11100, 10 levels in MLT-3 (100Base-TX, copper) or NRZ-I (100Base-FX, fiber).',
 ch4_race2:'Static: adds 1 Gbps (0.512 us, 25 m) and 1 Gbps with carrier extension to 4096 bits (4.096 us, 200 m).',
 ch4_giga:'Reach on a ruler: CX 25 m, T 100 m, SX 550 m, LX 5000 m. Buttons 20 m, 90 m, 400 m, 3 km mark the shortest reach that covers the distance. Opens on 400 m: SX.',
 ch4_teng:'Reach on a ruler: SR 300 m, LR 10 km, EW 40 km over SONET, X4 300 m to 10 km. Buttons 200 m, 8 km, 25 km. Opens on 25 km: only EW.',
 ch4_gen:'Static table of the four generations: rate, time of 512 bits, length with CSMA/CD, code on the wire, address, frame size.',
 ch4_topo:'Static: point-to-point, star, two stars, hierarchy of stars.'
};
var OPDOC={};
var SCOPE="LANs, bus, ring and star; IEEE 802 layers, LLC and MAC, NIC; Manchester and differential Manchester; the Ethernet frame, padding, minimum and maximum length; connectionless, unreliable service and CRC-32; 48-bit addresses, bit order, unicast, multicast, broadcast; reading a frame in hex; link-layer versus IP addresses; ARP; 10Base5, 10Base2, 10Base-T, 10Base-F; efficiency; bridges, switches, collision domains, full duplex; Fast, Gigabit and 10 Gigabit Ethernet, their cables, encodings and length limits.";
