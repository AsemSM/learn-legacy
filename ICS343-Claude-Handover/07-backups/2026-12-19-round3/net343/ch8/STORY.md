# ch8 Routing: story and coverage

**Guiding question:** how does a router that sees only its own links find the best way across a network it has never seen?

**Chain.** Each router only picks the next neighbor (forwarding table) → "best" needs numbers, so links get costs → all best routes of one router make a tree, and the table is the first step of each branch → but nobody sees the whole network → first answer: neighbors exchange costs (distance vector, Bellman-Ford, rounds) → a link fails and stale claims circulate → no other way: count to infinity → split horizon, poisoned reverse → still not for three routers → second answer: send facts, not conclusions (link state: LSP, flooding, LSDB) → Dijkstra on the map → the two compared on the same failure → cost cannot say "not through them" → third answer: path vector, loop test, policy → the real Internet has owners: ASs → RIP, OSPF, BGP, each told as one changing example → one network, three messages (comparison).

**Examples used.** P1 = part 1, P2 = part 2 of the slides.
7-router graph (P1 s6-27), boot vectors (s17), B hears A then E (s18), X-A-B (s20), LSDB (s22), LSPs (s23), Dijkstra from A (s26), path vectors A to E (s30-31), second graph (P2 s22-25), chain N1 to N4 (P2 s7, 12, 13), four ASs (P2 s16-21), areas (P2 s14). Homework 3 Q2 network for the failure in rounds. Book figures 8.41 (check), LOCAL-PREF 400/300/50 example.

**Coverage, slide idea → our slide.**
P1 s3-5 hop-by-hop · s6-7 weighted-graph · s8-12 least-cost-tree, tree-to-table · s13 start · s14 distance-vector · s15 bellman-ford · s16-17 distance-vector, dv-rounds (asynchronous) · s18-19 dv-update · s20 link-fails, count-to-infinity, split-horizon, three-routers · s21-23 link-state, lsdb · s24-27 dijkstra, predecessors · s28 dv-or-ls · s29-32 path-vector, pv-update, pv-policy.
P2 s3-5 autonomous-systems, three-protocols (the multi-backbone picture of s4 is reduced to "thousands of owners") · s6-7 rip-hops · s8-9 rip-update, rip-timers · s10 check-ospf · s11-13 ospf-cost · s14 ospf-areas · bank 68-72 ospf-messages · s15-16 autonomous-systems, ebgp · s17 ebgp · s18-19 ibgp · s20-21 bgp-inject · s22-25 predecessors · s26-27 three-protocols · bank 81-85 bgp-choice.

**Slides' slips found.** P1 s23: the LSP of E prints its last row under a cross, it is F 2. P2 s16 repeats the Bellman-Ford text of part 1 on the BGP slide; ignored. P2 s19 and s20 differ on R2's next router toward AS4 (R1 in the path table, R3 in the forwarding table): both ways cost the same, so both are right; our figure follows the forwarding table.

**Tools.** net-route board (graph beside table): every procedure is "look at the graph, fill a cell". Buttons replay rounds and Dijkstra steps because the lesson is the change between rows. Beats only on dv-update, link-fails and dijkstra (real procedures). Protocol slides: one example each that changes (N4 lost, R2 silent, a link changes in area 1, a new router joins, AS3's networks reach R5).
