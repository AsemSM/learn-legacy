# Prose audit: net343

Heuristic finder. Each hit is a place to look, worst first. It cannot judge quality; a person or agent must.

## ch8 (53 slides)

- used before introduced: 7  |  never introduced (used 2+ slides): 12  |  introduced without saying what kind of thing: 4  |  term dumps: 2  |  long slides with nothing concrete: 4  |  filler phrases: 0

**Used before it is introduced** (slides early, term, first use -> introduced on)
- 44 slides early: `BGP` on "Routing: how a router finds a way it cannot see" -> introduced on "At the border, two routers tell each other what lies behind them". First use: Each answer became a protocol that runs today: RIP, OSPF and BGP.
- 39 slides early: `OSPF` on "Routing: how a router finds a way it cannot see" -> introduced on "OSPF: the same road, with real costs". First use: Each answer became a protocol that runs today: RIP, OSPF and BGP.
- 35 slides early: `RIP` on "Routing: how a router finds a way it cannot see" -> introduced on "RIP: distance vector, counted in networks crossed". First use: Each answer became a protocol that runs today: RIP, OSPF and BGP.
- 20 slides early: `LSP` on "Send your own links to everyone, not your guesses to your neighbors" -> introduced on "One link changes: who has to hear about it?". First use: So each one writes a link-state packet (LSP): its neighbors and the cost of each link.
- 13 slides early: `AS4` on "Why the Internet does not run one algorithm" -> introduced on "Three ways to the same place: which one does BGP take?". First use: AS2, AS3 and AS4 have one connection each.
- 13 slides early: `AS` on "Why the Internet does not run one algorithm" -> introduced on "Three ways to the same place: which one does BGP take?". First use: So the Internet is split into autonomous systems (AS), each one the networks under one administration, with a number of its own.
- 12 slides early: `AS3` on "Why the Internet does not run one algorithm" -> introduced on "From path tables to forwarding tables". First use: AS2, AS3 and AS4 have one connection each.

**Never introduced** (slides it appears on, term, first use)
- 6: `AS2` first on "Why the Internet does not run one algorithm": AS2, AS3 and AS4 have one connection each.
- 6: `AS1` first on "Why the Internet does not run one algorithm": AS1 also carries traffic between the others: a transient AS.
- 5: `Link` first on "Quick check: Two algorithms": Which algorithm is running, and what does the router do with the message? - **A.** Distance vector; it adds its link cost to 4 and 1 - **B.** Distanc...
- 5: `Distance` first on "Quick check: Two algorithms": Which algorithm is running, and what does the router do with the message? - **A.** Distance vector; it adds its link cost to 4 and 1 - **B.** Distanc...
- 4: `rounds` first on "Finish": Ties: alphabetical. - `rounds`: {graph, to?:"C", fail?:"A-C", mode?:"plain"|"split"|"poison"} -> distance vector in synchronous rounds (each round us...
- 4: `TCP` first on "A new router joins and asks for the map": Link-state acknowledgment: “received.” **The fifth exists because nobody below OSPF guarantees delivery.** OSPF messages go straight into IP datagram...
- 4: `Dijkstra` first on "The same failure, heard two ways": Every router corrects its map, runs Dijkstra once, and finds the final costs.
- 3: `Nothing` first on "Repeat until no vector changes": In each round every router sends its vector, and **everyone calculates only with the vectors of the round before.** Nothing found during a round may ...
- 2: `UDP` first on "What if R2 just goes silent?": The messages travel in UDP, on port 520.
- 2: `LOCAL` first on "Three ways to the same place: which one does BGP take?": The administrator of AS1 adds a third: LOCAL-PREF, a number that says how much AS1 likes the route.
- 2: `Adding` first on "Quick check: Dijkstra": B is 7 from R, C is 5 from A, and C joins next **Why:** Adding A gives B = 3 + 5 = 8 and C = 3 + 2 = 5.
- 2: `AS5` first on "Three ways to the same place: which one does BGP take?": AS1 hears three routes to a network in AS5.

**Term dumps** (4+ new terms in one sentence)
- "Why the Internet does not run one algorithm": AS, BGP, OSPF, RIP. **Remember:** RIP or OSPF inside an AS, BGP between ASs.
- "Quick check: Route choice": AS2, AS5, AS6, AS7, AS8, AS9, LOCAL. Which one does BGP use? | Route | LOCAL-PREF | AS path | |---|---|---| | W | 200 | AS4, AS9 | | X | 300 | AS2, AS3, AS9...

**Introduced without its kind** (the sentence never says what kind of thing it is)
- `lsdb` on "Seven packets make one map": **Remember:** The LSDB is the network as a matrix of link costs.
- `lsp` on "One link changes: who has to hear about it?": So OSPF cuts the AS into areas, and an LSP is flooded only inside its area.
- `as3` on "From path tables to forwarding tables": **A stub AS needs only one.** Everything outside AS3 is reached through R6.
- `“i reach n4 in 2 hops.”` on "Three routers speak about the same network": **“I reach N4 in 2 hops.”** A conclusion, sent to a neighbor: RIP.

**Long slides with no number, code, example or new term** (possible filler)
- "Do not tell A what A told you" (138 words)
- "The same failure, heard two ways" (152 words)
- "Put yourself in front, unless you are already there" (154 words)
- "The same network under three policies" (146 words)

## Symbols (courses/<course>/symbols.json)

A symbol must arrive on the running example, and each formal definition must be worked on it right away.

**Back after a long gap with no plain words** (3, first 12)
- ch8 "One tree holds every best route of a router": `N` (back after 12 slides with no plain words): For N routers it is N × (N − 1).
- ch8 "Dijkstra: grow the tree from the cheapest node": `n` (back after 18 slides with no plain words): With n routers there are about n steps, each searching up to n costs: n × n searches in all.
- ch8 "Inside the AS, the news must reach every router": `n` (back after 15 slides with no plain words): Every pair has its own session, so with n routers there are n × (n − 1) / 2 sessions: 6 in AS1, 3 i...