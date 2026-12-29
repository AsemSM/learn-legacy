/* ICS 343 Chapter 6: tutor data. One note per hook; no calculator ops. */
var WIDGET_NOTE={
 "ch6_layers": "Static: hub uses layer 1, switch 1 and 2, router 1 to 3, gateway all five.",
 "ch6_repeater": "Static: a weak signal enters the repeater and leaves fresh. Below, two hubs joined by a higher hub, 100 m per cable.",
 "ch6_hub": "Static: A (port 1) sends to B through a hub; the frame leaves ports 2, 3 and 4. B keeps it, C and D drop it.",
 "ch6_table": "Static: the switching table 71:2B:13:45:61:41 port 1, ...:42 port 2, 64:2B:13:45:61:12 port 3, ...:13 port 4. A frame from A to B leaves port 2 only.",
 "ch6_two": "A to B and C to D at the same time, through a hub (they collide) or a switch (both arrive). Opens on the switch.",
 "ch6_fills": "Static: a table typed by hand still has the old address of C; its new address 64:2B:77:08:C1:5E has no entry.",
 "ch6_learn": "Four frames from an empty table: A to D floods 2, 3, 4 and teaches A at 1; D to B floods 1, 2, 3 and teaches D at 4; B to A goes to port 1 and teaches B at 2; C to D goes to port 4 and teaches C at 3.",
 "ch6_odd": "Three cases: A moved from port 1 to 3 (its entry is updated), a printer P that never sends (always flooded), A and B behind the same port (nothing is forwarded).",
 "ch6_loop": "Two LANs joined by two switches with empty tables. A on LAN 1 sends to D on LAN 2: two copies on LAN 2, then two on LAN 1, then two on LAN 2, without end; A seems to move between ports 1 and 2.",
 "ch6_block": "The right switch blocks port 2: one copy arrives. If the left switch fails, the right one opens its port.",
 "ch6_stp": "IDs S1 1, S2 12, S3 20, S4 31. Links S1-S2, S1-S3, S2-S3, S3-S4. Root S1; S2-S3 is blocked.",
 "ch6_fails": "IDs S1 42, S2 17, S3 8, S4 25, same links. Root S3; S1-S2 is blocked. If S1-S3 fails, S1 reaches the root through S2 and nothing is blocked.",
 "ch6_lans": "Five switches, four LANs. Root S1. Blocking: ports 2 and 3 of S3 and port 1 of S5. LAN 4 and others have ties, so other trees with three blocked ports are right too.",
 "ch6_domains": "Hub with A and B, switch with C, router, switch with D and E, all half duplex. Views: collision domains (6) and broadcast domains (2). Opens on broadcast.",
 "ch6_router": "Static: A to B through router R. Frame 1 goes to R1 from A, frame 2 to B from R2; the IP addresses stay A and B.",
 "ch6_cmp": "Static table comparing hub, switch and router.",
 "ch6_groups": "Nine stations in groups of 3, 2 and 4 on three hubs. View after rewiring: two stations of group 1 are cabled to the hub of group 3.",
 "ch6_vlan": "Nine stations on one switch. This week VLAN 1 = ports 1 to 3, VLAN 2 = 4 and 5, VLAN 3 = 6 to 9. Next week ports 1 and 2 are in VLAN 3 and no cable has moved.",
 "ch6_vbc": "Static: A, B, C in VLAN 1 and D, E, F in VLAN 2. A broadcast from D leaves ports 5 and 6 only.",
 "ch6_member": "VLAN membership by port (1, 2, 3, 7 in VLAN 1; 4, 10, 12 in VLAN 2) or by link-layer address. A laptop that moves from port 3 to 4 changes VLAN in the first case only.",
 "ch6_config": "Static table: manual, semiautomatic, automatic; who does the first setup and the later moves.",
 "ch6_build": "Static: X in building 1 and Y in building 2, both in VLAN 1, joined over a backbone switch. A broadcast from X reaches VLAN 1 in both buildings only.",
 "ch6_trunk": "Three methods between switches: tables, tagging (opens here, IEEE 802.1Q), time slots.",
 "ch6_gains": "Static table: groups by cable against groups by VLAN, for time and cost, work groups and broadcasts."
};
var OPDOC={};
var SCOPE="Connecting devices by layer: repeater, hub, switch, router, gateway; filtering and the switching table; transparent switches, learning, flooding, IEEE 802.1d; loops and the spanning tree, with switches joined directly and through LANs; collision and broadcast domains; what a router changes; VLANs: membership, configuration, communication among switches, IEEE 802.1Q, advantages.";
