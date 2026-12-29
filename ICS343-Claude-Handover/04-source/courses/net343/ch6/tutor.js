/* ICS 343 Chapter 6: tutor data. One note per hook; no calculator ops. */
var WIDGET_NOTE={
ch6_learn2:'Empty table, frames A to B (flood 2,3,4), B to A (port 1), C to A (port 1), D to C (port 3); learned A1, B2, C3, D4.',
 "ch6_layers": "Static: hub uses layer 1, switch 1 and 2, router 1 to 3, gateway all five.",
 "ch6_repeater": "Static: a weak signal enters the repeater and leaves fresh. Below, two hubs joined by a higher hub, 100 m per cable.",
 "ch6_hub": "Static: A (port 1) sends to B through a hub; the frame leaves ports 2, 3 and 4. B keeps it, C and D drop it.",
 "ch6_table": "Static: the switching table 71:2B:13:45:61:41 port 1, ...:42 port 2, 64:2B:13:45:61:12 port 3, ...:13 port 4. A frame from A to B leaves port 2 only.",
 "ch6_two": "A to B and C to D. Hub, both at once: collision, nothing arrives. Hub, one by one: two turns. Switch (opens here): both arrive in one turn.",
 "ch6_fills": "Static: a table typed by hand still has the old address of C; its new address 64:2B:77:08:C1:5E has no entry.",
 "ch6_learn": "Four frames from an empty table: A to D floods 2, 3, 4 and teaches A at 1; D to B floods 1, 2, 3 and teaches D at 4; B to A goes to port 1 and teaches B at 2; C to D goes to port 4 and teaches C at 3.",
 "ch6_odd": "Three cases: A moved from port 1 to 3 (its entry is updated), a printer P that never sends (always flooded), A and B behind the same port (nothing is forwarded).",
 "ch6_loop": "Two LANs joined by two switches with empty tables. A on LAN 1 sends one frame to D on LAN 2: two copies on LAN 2, then two on LAN 1, then two on LAN 2, without end. The envelopes count how often the LANs carried it: 1, 3, 5, 7. With three switches the copies per round are 3, 6, 12, 24. A seems to move between ports 1 and 2.",
 "ch6_block": "The right switch blocks port 2: one copy arrives. If the left switch fails, the right one opens its port.",
 "ch6_stp": "IDs S1 1, S2 12, S3 20, S4 31. Links S1-S2, S1-S3, S2-S3, S3-S4. One state per step: as wired, root S1, hops (S2 1, S3 1, S4 2), join, block S2-S3.",
 "ch6_fails": "IDs S1 42, S2 17, S3 8, S4 25, same links. Root S3; S1-S2 is blocked. If S1-S3 fails, S1 reaches the root through S2 and nothing is blocked.",
 "ch6_lans": "Five switches, four LANs, one state per step. Root S1. Costs: S2, S3, S4, LAN 1 and LAN 2 at 1; S5, LAN 3 and LAN 4 at 2. Blocking: ports 2 and 3 of S3 and port 1 of S5. LAN 4 and others have ties, so other trees with three blocked ports are right too.",
 "ch6_domains": "Hub with A and B, switch with C, router, switch with D and E, all half duplex. Views: collision domains (6) and broadcast domains (2). Opens on broadcast.",
 "ch6_router": "A to B through router R in three steps. Frame 1: to R1, from A. Inside R only the packet is left. Frame 2: to B, from R2. The IP addresses stay A and B.",
 "ch6_cmp": "Static table comparing hub, switch and router.",
 "ch6_groups": "Nine stations in groups of 3, 2 and 4 on three hubs. View after rewiring: two stations of group 1 are cabled to the hub of group 3.",
 "ch6_vlan": "Nine stations on one switch. This week VLAN 1 = ports 1 to 3, VLAN 2 = 4 and 5, VLAN 3 = 6 to 9. Next week ports 1 and 2 are in VLAN 3 and no cable has moved.",
 "ch6_vbc": "A broadcast from D on port 4. Without VLANs it leaves ports 1, 2, 3, 5, 6. With A, B, C in VLAN 1 and D, E, F in VLAN 2 (opens here) it leaves ports 5 and 6 only.",
 "ch6_member": "Ports 1, 2, 3, 7 are VLAN 1 and 4, 10, 12 are VLAN 2. A laptop, E2:13:42:A1:23:34, is carried from port 3 to port 4: by port it moves to VLAN 2, by link-layer address it stays in VLAN 1.",
 "ch6_config": "Static table: manual, semiautomatic, automatic; who does the first setup and the later moves.",
 "ch6_build": "Static: X in building 1 and Y in building 2, both in VLAN 1, joined over a backbone switch. A broadcast from X reaches VLAN 1 in both buildings only.",
 "ch6_trunk": "Three methods between switches: tables, tagging (opens here, IEEE 802.1Q: switch A adds the tag, switch B reads and removes it), time slots.",
 "ch6_gains": "Static table: groups by cable against groups by VLAN, for time and cost, work groups and broadcasts."
};
var OPDOC={};
var SCOPE="Connecting devices by layer: repeater, hub, switch, router, gateway; filtering and the switching table; transparent switches, learning, flooding, IEEE 802.1d; loops and the spanning tree, with switches joined directly and through LANs; collision and broadcast domains; what a router changes; VLANs: membership, configuration, communication among switches, IEEE 802.1Q, advantages.";
