# A3 report: Chapter 6, flow check and delete-test

## Pass 1: retelling from the spine only
Chapter 4 built a LAN, so this chapter is about the boxes that join cables and LANs, and each box is defined by how many layers it reads. A repeater starts at the bottom because a signal weakens on a long cable, so it regenerates bits, and given many ports it becomes a hub that sends every frame out of every other port. Hubs can be stacked to go past 100 m, but they never split the network. To split a network a device must decide not to send a frame somewhere, so the switch filters, and filtering is the whole difference from a hub. Everything a switch does depends on its table, so the transparent switch (802.1d) builds it itself, starting empty. Learning works because the arrival port tells the truth, but a backup switch makes a loop in which the tables start to lie. Removing the backup would bring back the single point of failure, so spanning tree removes the loop logically: it elects a root and blocks ports off the tree, on small and bigger systems. Hubs, switches and the spanning tree all join stations into one network, so a router is needed between networks, and it builds a new frame with new MAC addresses. A switched LAN is one broadcast domain whose groups are made of cables, so a VLAN defines the LAN in software; the switch must decide membership, someone must configure it, switches across buildings must agree on it, and the result buys cost, work groups and security.

## Seams (previous last sentence does not lead into this first sentence)

| Slide id | Previous last sentence | This first sentence |
|---|---|---|
| how-many-layers-each-device-understands | "Tap each way below and watch who ends up hearing the message." | "How much a device understands about an address depends on how far up the five-layer stack it can read." (content seam holds via the body "how much the deliverer understands", but the spine seam is an app instruction) |
| invisible-on-purpose | "The line 'no collisions: send any time' holds for full-duplex links." | "Everything a switch does depends on its switching table, so where does the table come from?" (jump from collisions back to the table) |
| copies-that-never-stop | "Send the frame below and count the copies; the other two wirings show what a single switch costs you and what blocking one port buys." | "The textbook draws the same loop in four panels, with the switch tables showing." (weak: "same loop" holds, but the last sentence is an app instruction) |
| how-the-switch-decides-who-is-in-which-vlan | "Send a broadcast from any station, or change a station's VLAN in software, and watch who receives it." | "To keep a broadcast inside a VLAN, the switch must know which VLAN each station is in." (holds in content; last is app instruction) |
| what-a-vlan-buys-you | "(The professor's material says only that the tag names the VLAN; the delivery at Switch B follows from it.)" | "Everything in this section adds up to three advantages..." (a source hedge as the slide's last sentence) |

All other teaching-slide seams hold (for example hub-vs-switch-vs-router last "a whole switched LAN is one broadcast domain, and that is where the last part of the chapter begins" into "A switched LAN is one broadcast domain, and its groups are made of cables").

## Implied meaning in first or last sentences

| Slide id | Quote | What is missing |
|---|---|---|
| shout-ask-or-mail | "Tap each way below..." | content close |
| a-hub-is-a-multiport-repeater | "Tap a receiver and count the copies; the Switch setting previews..." | model only |
| stacking-hubs-to-go-further | "Tap a station to see how far its signal goes." | model only; the slide's point (one collision domain) is not the last word |
| watch-the-table-fill | "The figure below shows the four frames side by side; tap a panel to replay one." | model only |
| when-a-backup-switch-makes-things-worse | "the other two wirings show what a single switch costs you and what blocking one port buys" | wirings never described in prose |
| the-post-office-between-networks | "R1 builds a new frame: L5 \| L4 (to the next hop L5...)" | next hop undefined; figure undescribed |
| one-frame-four-destinations | "Put the three router rules to work on the Routers figure." | the PC names used next are not in the figure description |
| four-claims-about-who-changes-what | "The professor gathers the three devices into one table, next." | meta voice |
| cross-building-project | "Move Y into X's VLAN, then stop the switches sharing membership..." | model only |
| the-chapter-in-five-lines | "The Tutor button at the top is there for exactly that." | app close |

Spine tool artefacts (not deck faults, but they distort this pass): practice launchers report "### 6.x ..." as their last sentence; the splitter cuts "Prof." and "1." into sentences (cross-building-project, four-claims); slides whose first paragraph ends in a colon before a table get their first sentence glued to the post-table sentence (why-the-switch-replaced-the-hub, what-a-vlan-buys-you, the-chapter-in-five-lines).

## Pass 2: delete-test (content fully present elsewhere)
- watch-the-table-fill (Class activity 3): method and a full worked trace are on how-a-switch-teaches-itself; only the new frame order is added. Keep (professor's activity) but it adds no new rule.
- four-claims-about-who-changes-what (Class activity 5): all four answers are on the-post-office-between-networks and hub-vs-switch-vs-router.
- match-the-scenario (Class activity 6): content on who-puts-a-station-into-its-vlan and how-the-switch-decides...; adds only the membership vs configuration sort, which is worth keeping.
- cross-building-project (Class activity 7): fully present on how-switches-agree-on-vlan-membership and what-a-vlan-buys-you.
- the-chapter-in-five-lines: summary by design.
- review-802-1d-7bde and review-vlan-sharing-3ad9: re-test invisible-on-purpose and how-switches-agree...; review by design.
Not deletable: copies-that-never-stop (only place for the table flip, chain 5), one-frame-four-destinations (only place a router stops a broadcast), which-ports-block-and-why (count rule).

## Unclear places (full text)

| Slide id | Quote | Problem |
|---|---|---|
| keep-the-cables-remove-the-loop-logically | four steps without a tie rule | no unique tree when paths tie |
| spanning-tree-on-a-bigger-system | "The professor's material gives no rule for breaking such a tie, so learn the textbook's choice" | method stops; memorise one figure |
| spanning-tree-on-a-bigger-system | "small numbers" (port numbers, then costs) | one phrase, two meanings |
| invisible-on-purpose, hub-vs-switch-vs-router | switching / forwarding / filtering table | one table, three names |
| hub-vs-switch-vs-router | "Routing table" | undefined |
| one-frame-four-destinations | "PC1 addresses the frame to the router's MAC" | how PC1 knows |
| check-hub-hierarchy-89ae, check-switch-facts-7381 | "its own switch port", "A transparent switch" | explanations use facts taught later |
| why-the-switch-replaced-the-hub | "The line 'no collisions: send any time' holds for full-duplex links." | repeated, patched footnote |
| how-switches-agree-on-vlan-membership | "(The professor's material says only ...)" | source hedge in body |
| module-wide | "the professor's" x23, "the textbook's" x16 | not one book voice |

## Chain recovery (retelling vs CHAIN)
- Recovered: 1 (partly: layers yes, "a cable has limits" not in the spine), 2 (regenerate, hub, stacking; "one collision domain" only via the quick check prompt), 5, 6, 8.
- Partly: 3 (filtering yes; "never changes the MAC addresses" and mixed rates not in the spine), 4 (802.1d and self-built table yes; "learns from the source, floods the unknown" not in the spine), 7 (new frame yes; MAC+IP per interface and "accepts only its own MAC" not in the spine), 9 (membership, configuration, sharing yes; 802.1Q not in the spine).
- Not recovered: none fully missing.
Score: 5 of 9 fully, 4 partly, 0 missed.
