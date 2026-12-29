# A1 report: Chapter 6 (connecting devices and VLANs), read-through

Reader: QA agent acting as a no-prior-knowledge student. Caveat: the same agent read the professor's PDF (to write the EX items) before this pass, so this is not a clean closed-world reader; findings below were checked against the packet text only.

Overall: the module reads close to lecture slides from a good book. Prose is continuous, nearly every slide has a reason and a seam, worked examples come before rules (switch table, loop, small tree, router step-through). It falls short of book voice in three systematic ways: (1) meta-voice ("the professor's", "the textbook's", 23 and 16 mentions); (2) slides that close on app instructions ("Tap...", "below", 19 places) instead of a sentence of content; (3) two admitted holes the reader cannot close (spanning-tree ties; how a station knows to send to the router). All 11 quick checks were answerable from earlier slides before reading the answer (11/11).

## Per-slide findings (only slides with findings; all others: no loss, seam holds, retell matches the Remember line)

**ch6:connecting-devices-and-vlans** (slide 1)
- Undefined: "IP addresses", "frames addressed by MAC address", "collisions" are taken as known from Chapter 4. IP is never defined in this chapter beyond "names a station anywhere in the internet" (slide 4). Severity low.
- Retell: devices are defined by how many layers they read.

**ch6:shout-ask-or-mail** (slide 3)
- Flow: ends on "Tap each way below and watch who ends up hearing the message." App instruction as the slide's last sentence. Low.

**ch6:how-many-layers-each-device-understands** (slide 4)
- Undefined: "the five-layer stack" used as if known; the five layer names appear only as figure labels. "packet" first use, undefined. Medium (a new reader cannot place "network layer" without it).
- Implied: "Routers, also called L3 switches" then "So in this chapter 'switch' means the layer-2 device" good. No loss.

**ch6:a-repeater-regenerates-it-doesnt-amplify** (slide 5)
- Undefined: "its hub" used before hub is defined (slide 6). "10Base-T, the Ethernet of Chapter 4" relies on Ch4. Low.
- Implied: "Segment 1 and Segment 2 are still one LAN" names segments that are not in the figure label list (labels: Left to right; Repeater; Corrupted signal; Regenerated signal; Right to left). Low.

**ch6:a-hub-is-a-multiport-repeater** (slide 6)
- Implied: "In the figure below A sends." and "the Switch setting previews the device of the next section" exist only in the app model. Low.

**ch6:stacking-hubs-to-go-further** (slide 8)
- Implied: "In the hierarchy below" (model only). "the cable leaving it can run another 100 m" is stated as rule, fine. Low.

**ch6:check-hub-hierarchy-89ae** (slide 9)
- Undefined: why-not D "One domain per station happens only when every station has its own switch port" uses a fact first taught on slide 32 ("each switch port is a collision domain of its own"). Why-not B "something that filters, like a bridge" assumes filtering, taught on slide 11. Medium (a reader cannot check the explanation yet).

**ch6:the-receptionist-who-knows-every-desk** (slide 11)
- Implied: "To split a network" opens the slide; "split" is not defined (split into what: collision domains). Medium.

**ch6:why-the-switch-replaced-the-hub** (slide 12)
- Undefined: "Chapter 4's CSMA/CD", "full duplex ... (Chapter 4)" taken as known. Low.
- Flow/wording: closing line "The line 'no collisions: send any time' holds for full-duplex links." repeats the earlier sentence as a bolted-on footnote; it reads like a patch, not prose. Low.

**ch6:check-switch-facts-7381** (slide 13)
- Undefined: why-not B "A transparent switch is invisible to the stations" uses "transparent switch" one slide before it is defined (slide 14). Medium.

**ch6:invisible-on-purpose** (slide 14)
- Undefined/terminology: the same table is called "switching table" (11, 14), "forwarding table" (14) and later "filtering table" (32) with no sentence saying they are one table. Medium (Q6-1/P6-1 use "filtering table").
- Implied: "Loops in the system must be prevented" before "loop" is defined (slide 19). Low (forward pointer given).

**ch6:how-a-switch-teaches-itself** (slide 15)
- Wording: "the professor's Learning: building the table example" meta. Low.

**ch6:watch-the-table-fill** (slide 16)
- Flow: ends "The figure below shows the four frames side by side; tap a panel to replay one." Low.

**ch6:when-a-backup-switch-makes-things-worse** (slide 19)
- Implied: "the other two wirings show what a single switch costs you and what blocking one port buys" refers to model states not described in prose. Medium (the "blocking one port" idea arrives two slides before blocking is taught).

**ch6:keep-the-cables-remove-the-loop-logically** (slide 21)
- Lost: "Each switch has an ID, a number the switches compare": where IDs come from is not said. Low.
- Lost: no tie rule is given in step 2/3. A reader cannot build a unique tree when two paths cost the same (needed on slide 26 and in P6-6, P6-7). High for transfer.
- Wording: "in the professor's examples is the hop count" meta. Low.

**ch6:spanning-tree-on-a-bigger-system** (slide 26)
- Lost: "the small numbers beside each switch are its port numbers" and, in step 2, "The small numbers are each node's cost to S1": the same phrase names two different things. Medium.
- Implied: "The dark lines are the tree" (model only). Low.
- Lost: "The professor's material gives no rule for breaking such a tie, so learn the textbook's choice" admits the method stops; the student must memorise one figure's tie choices. High (no transferable rule).

**ch6:which-ports-block-and-why** (slide 27)
- Implied: "A tree that joins 9 nodes ... has exactly 9 − 1 = 8 links" is a result given without reason. Low.

**ch6:the-post-office-between-networks** (slide 29)
- Undefined: "next hop" used in step 4 without definition. Medium.
- Implied: Alice example labels L1, L2, L4, L5, N1, N8 come from a figure that is not described (where is the station "N8", what is L3, who owns L5). Medium.
- Undefined: "internet" vs "Internet" both used, not distinguished. Low.

**ch6:one-frame-four-destinations** (slide 30)
- Implied: "PC1, on the left Gigabit LAN", "PC2", "PC5": the PC names and positions were never given in the figure description on slide 29. Medium.
- Lost: "PC1 addresses the frame to the router's MAC": how PC1 knows the destination is off its network and how it learns the router's MAC is not said. Medium.
- Flow: "The router stopping the broadcast follows from..." is placed after "Run each destination below", an afterthought. Low.

**ch6:four-claims-about-who-changes-what** (slide 31)
- Flow: "The professor gathers the three devices into one table, next." meta. Low.

**ch6:hub-vs-switch-vs-router** (slide 32)
- Undefined: "Routing table" first appears in the table row with no definition. Medium.
- Implied: "a switch still floods a broadcast ... out of every port": the reason (a broadcast address is never in the table, so it is always 'unknown') is left to the reader. Low.

**ch6:a-vlan-is-a-lan-defined-in-software** (slide 36)
- Implied: "the administrator changes their two entries": entries of what (membership has not been introduced; it is slide 39). Low.

**ch6:how-switches-agree-on-vlan-membership** (slide 43)
- Wording/voice: "(The professor's material says only that the tag names the VLAN; the delivery at Switch B follows from it.)" is a source hedge, not book prose. Low.
- Lost: TDM: "split into channels, one per VLAN" with no word on how a channel is made. Low.

**ch6:cross-building-project** (slide 45)
- Flow: ends on app instruction "Move Y into X's VLAN, then stop the switches sharing membership, and watch who hears X each time." Low.

## Findings table

| Slide id | Sev | Kind | Quote | Missing |
|---|---|---|---|---|
| connecting-devices-and-vlans | low | undefined | "IP addresses" | definition in this chapter |
| shout-ask-or-mail | low | flow | "Tap each way below..." | content close |
| how-many-layers-each-device-understands | med | undefined | "the five-layer stack" | names of the five layers in prose |
| how-many-layers-each-device-understands | low | undefined | "inside the packet" | packet |
| a-repeater-regenerates-it-doesnt-amplify | low | undefined | "between a station and its hub" | hub defined next slide |
| a-repeater-regenerates-it-doesnt-amplify | low | implied | "Segment 1 and Segment 2" | not in figure labels |
| a-hub-is-a-multiport-repeater | low | implied | "In the figure below A sends" | model only |
| stacking-hubs-to-go-further | low | implied | "In the hierarchy below" | model only |
| check-hub-hierarchy-89ae | med | undefined | "every station has its own switch port" | taught on slide 32 |
| the-receptionist-who-knows-every-desk | med | implied | "To split a network" | split into collision domains |
| why-the-switch-replaced-the-hub | low | undefined | "CSMA/CD", "full duplex" | Ch4 terms |
| why-the-switch-replaced-the-hub | low | wording | "The line 'no collisions: send any time' holds for full-duplex links." | bolted-on repeat |
| check-switch-facts-7381 | med | undefined | "A transparent switch is invisible" | defined next slide |
| invisible-on-purpose | med | undefined | "forwarding table" / "filtering table" (32) | one table, three names |
| when-a-backup-switch-makes-things-worse | med | implied | "the other two wirings show ... what blocking one port buys" | model only, blocking not yet taught |
| keep-the-cables-remove-the-loop-logically | high | lost | four steps, no tie rule | tie-break rule |
| keep-the-cables-remove-the-loop-logically | low | lost | "a number the switches compare" | origin of switch ID |
| spanning-tree-on-a-bigger-system | med | lost | "small numbers" = port numbers, then = costs | one meaning per phrase |
| spanning-tree-on-a-bigger-system | high | lost | "gives no rule for breaking such a tie, so learn the textbook's choice" | rule |
| spanning-tree-on-a-bigger-system | low | implied | "The dark lines are the tree" | model only |
| which-ports-block-and-why | low | implied | "has exactly 9 − 1 = 8 links" | why a tree has n−1 links |
| the-post-office-between-networks | med | undefined | "to the next hop L5" | next hop |
| the-post-office-between-networks | med | implied | "L5 \| L4", "N8" | figure description |
| one-frame-four-destinations | med | implied | "PC1, on the left Gigabit LAN", "PC5" | PC names never placed |
| one-frame-four-destinations | med | lost | "PC1 addresses the frame to the router's MAC" | how PC1 knows |
| one-frame-four-destinations | low | flow | "The router stopping the broadcast follows from..." | afterthought placement |
| four-claims-about-who-changes-what | low | wording | "The professor gathers..." | meta voice |
| hub-vs-switch-vs-router | med | undefined | "Routing table" | definition |
| hub-vs-switch-vs-router | low | implied | "a switch still floods a broadcast" | why |
| a-vlan-is-a-lan-defined-in-software | low | implied | "changes their two entries" | entries of membership |
| how-switches-agree-on-vlan-membership | low | wording | "(The professor's material says only...)" | book voice |
| how-switches-agree-on-vlan-membership | low | lost | "split into channels" | how TDM channels work |
| cross-building-project | low | flow | "Move Y into X's VLAN..." | content close |
| (whole module) | low | wording | "the professor's" x23, "the textbook's" x16 | one book voice |

## Counts
- By severity: high 2, medium 12, low 20. Total 34.
- By kind: lost 6, implied 11, undefined 10, flow 3, wording 4 (one row is module-wide). (teaching: 0; every rule had a concrete case first.)
- Quick checks answered before reading the answer: 11/11.

## Five worst places
1. ch6:spanning-tree-on-a-bigger-system: "The professor's material gives no rule for breaking such a tie, so learn the textbook's choice".
2. ch6:keep-the-cables-remove-the-loop-logically: the four steps are given with no tie rule, so any network with two equal paths has no unique answer.
3. ch6:one-frame-four-destinations: "PC1 addresses the frame to the router's MAC" (how does PC1 know?) together with PC names never placed in the figure.
4. ch6:invisible-on-purpose / hub-vs-switch-vs-router: "switching table", "forwarding table", "filtering table" for one table, and "Routing table" undefined.
5. ch6:the-post-office-between-networks: "to the next hop L5, from its own other interface L4" (next hop undefined, labels from an undescribed figure).

## Does it read like lecture slides from a good book?
Mostly yes: one narrative from hub to VLAN, each slide answers the previous slide's question, reasons are given ("Why regenerate, not amplify", "Why flood instead of drop", "Why rewrite"). Not yet: the meta-voice about sources, app-instruction endings, and the two open holes above.
