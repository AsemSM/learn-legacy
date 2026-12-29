# Ch6 story: connecting devices and VLANs

**Guiding question.** Nobody tells a switch where the stations are. How does it deliver each frame to the right cable anyway, what happens when somebody adds a backup cable, and how can one switch behave like several separate LANs?

**Chain of ideas**
1. Three ways to deliver a message: shout, ask at the desk, post it. They are hub, switch and router, and they read 1, 2 and 3 layers.
2. A signal fades. A repeater makes it fresh, and a hub is a repeater with many ports. It reads nothing, so every frame goes everywhere.
3. A switch reads the destination address and uses a table, so a frame leaves by one port and two conversations can run at once.
4. Who fills the table? By hand does not last. The switch learns from the **source** of each frame and decides by the **destination**. Unknown: flood.
5. Odd cases: a station that moves, one that never speaks, two stations behind one port.
6. A second switch for safety closes a loop: copies circle for ever. The cure keeps the cable and blocks a port.
7. The spanning tree in four steps, on the slides' networks, with a link that fails, then with LANs as nodes.
8. A switch passes every broadcast on. Only a router ends a broadcast domain, and it writes new link-layer addresses.
9. People change groups every week, cables do not. A VLAN is a group set in software: its own broadcast domain. Who belongs, who assigns, how two switches agree.

**Examples used (deck slide numbers)**: shout, ask, mail s3, s4; layers s5, s6; repeater s7, s8; hub A to B s9; hierarchy of hubs s10; table with the four addresses s11, s12; hub or switch s13; transparent, 802.1d s14, s15; A to D, D to B, B to A, C to D s16; be the switch s17, s18; loop s19, s20; four steps s21; trees s22, s23, s24; five switches and four LANs s25, s26; routers s27, s28; true or false s29, s30; comparison s31; three groups s32; VLANs s33, s34; two buildings s35; broadcast s36; membership s37; configuration s38 to s40; three methods and 802.1Q s41; advantages s42; two professors s43; exit ticket s45.

**Coverage**
| Deck idea | Slide here |
|---|---|
| s3-s6 | three-ways |
| s7, s8, s10 | repeater |
| s9 | hub |
| s11, s12 | switch-table |
| s13 | two-at-once |
| s14, s15 | who-fills |
| s16 | learning |
| s17, s18 | practice CA6-A3, odd-cases |
| s19, s20 | loop |
| s21, s22 | tree-steps (after block-a-port) |
| s23, s24 | tree-fails |
| s25, s26 | tree-lans |
| s27, s28 | broadcast-domain, router-rewrites |
| s29-s31 | three-devices, practice CA6-A5 |
| s32, s33, s34 | regroup, vlan |
| s36 | vlan-broadcast |
| s37 | membership |
| s38-s40 | configuration, practice CA6-A6 |
| s35, s41 | two-buildings, trunk |
| s42, s43 | two-buildings, gains |
| s45 | practice CA6-A8 |
Activities 1, 4 and 7 are worked on their teaching slides (three-ways, tree-fails, two-buildings).

**Ties in the tree.** The slides give no rule for equal paths. Our worked answer takes the smaller switch ID; in the five-switch example it follows the printed figure, which serves LAN 4 through S4. Every valid tree is accepted in Practice.

**Tools**: the `net-switch` LAN figure because the learning table is the chapter; its spanning-tree figure with one failing link because the backup is the whole reason for the loop; the domains painter because a broadcast domain is something you see.

**Round 2.** Frames travel on every press (learning, loop, vlan-broadcast). The loop counts how often the frame was carried. Both trees grow step by step. The same broadcast is sent without and with VLANs. The tag is shown before, on and after the trunk.
