---
id: "ch4:which-layers-ethernet-lives-in"
type: "teach"
title: "Which layers Ethernet lives in"
label: "IEEE 802"
remember: "IEEE 802 defines LANs only in the physical and data-link layers, and splits the data-link layer into LLC on top (one interface for every LAN) and MAC below (the access method, specific to each LAN). Each station's NIC does the physical-layer and MAC work."
figure: {"name": "which-layers-ethernet-lives-in", "labels": ["TCP/IP", "IEEE 802", "Data link", "Physical", "LLC", "MAC"]}
order: 3
section: "LANs and IEEE 802"
---

Chapter 3 split the data-link layer's work in two: **data-link control** (DLC: framing and error control on one link) and **media access control** (MAC: deciding who may use a medium that many stations share). A LAN standard needs exactly those jobs plus the cable itself, and nothing above them, because where a packet is finally headed is IP's job, not the LAN's.

That is why the IEEE's **Project 802**, started in 1985 by the IEEE Computer Society, defines LAN specifications <mark>only in the physical layer and the data-link layer</mark>. It splits the data-link layer into two sublayers, drawn on the right of the figure below:

- **LLC** (logical link control) is the upper sublayer. It gives the layer above one and the same interface whatever kind of LAN is underneath.
- **MAC** (media access control) is the lower sublayer. It is specific to each kind of LAN: Ethernet's MAC is CSMA/CD, Token Ring's is token passing. It also puts the addresses on the frame.

In each station the physical-layer and MAC work is done by its **network interface card** (NIC): every station on an Ethernet has its own NIC. Because the layers above see only LLC, Ethernet could later change everything below LLC without disturbing them, and it did, generation after generation.

## On the board
