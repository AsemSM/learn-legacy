---
id: "ch4:how-lans-are-built-today"
type: "teach"
title: "How LANs are built today"
label: "Topologies"
remember: "Today's LANs are point-to-point links, stars, two stars or hierarchies of stars, all built around switches; the shared bus is history, but the Ethernet frame is unchanged."
figure: {"name": "how-lans-are-built-today", "desc": "Static figure on the last slide (How LANs are built today), from the professor's Common LAN Topologies figure, no controls: four labelled drawings with switches as labelled boxes and stations as small boxes: a. Point-to-point (two stations on one link), b. Star (three stations around one switch), c. Two stars (two switches joined by a link, each with three stations), d. Hierarchy of stars (a top switch linked to two lower switches, each with three stations). Point: every modern LAN is built of stars around switches; the shared bus is history."}
order: 42
section: "Bridges and switches"
---

Once switches took over, LANs became arrangements of stars around switches. The professor's last figure shows the common LAN topologies, drawn below with switches as labelled boxes:

- **a. Point-to-point**: two stations on one link.
- **b. Star**: stations around one switch.
- **c. Two stars**: two switches joined by a link, each with its own stations.
- **d. Hierarchy of stars**: a top switch joins lower switches, the way a building joins each floor's switch to a core switch.

Every one of them is built from stars, the topology the chapter started with, in which cutting one cable loses only one station. <mark>The shared bus is history</mark>, and with full-duplex links to switches, so are the collisions that shaped the Ethernet frame. The frame itself, its seven fields, its addresses and its 64 to 1518 bytes, is still the same.
