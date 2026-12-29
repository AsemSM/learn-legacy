---
id: "ch4:what-a-lan-is"
type: "teach"
title: "What a LAN is"
label: "Introduction"
remember: "A LAN covers one building or campus and today is usually connected to the Internet. Of Token Ring, Token Bus, FDDI, ATM and Ethernet, Ethernet won: 10 Mbps, then Fast (100 Mbps), Gigabit (1 Gbps) and 10-Gigabit Ethernet."
figure: {"name": "what-a-lan-is", "desc": "Model: buttons switch between bus, ring, star and hybrid drawings, and a Cut a cable button shows what breaks (bus splits, ring stops, star loses only one station)."}
order: 2
section: "LANs and IEEE 802"
---

A **local area network** (LAN) is a computer network designed for a <mark>limited geographic area</mark>, such as one building or one campus. On its own a LAN joins only nearby machines, but today most LANs are connected to a WAN or to the Internet, so a LAN is the first and the last stretch of a much longer path.

How the stations of a LAN are wired together is its **topology**. There are four: bus, ring, star and hybrid, described in the table below. The drawing under the table lets you cut one cable in each: cut the shared cable of a bus and the stations on the two sides can no longer reach each other, cut the ring and the whole loop stops, but cut one cable of a star and only the station on that cable is lost.

### Many LANs, one winner

In the 1980s and 1990s several kinds of wired LAN competed: **IBM Token Ring**, **Token Bus** (Token Ring's method run on a bus), **FDDI** (Fiber Distributed Data Interface, now mostly replaced by Gigabit Ethernet) and **ATM** (Asynchronous Transfer Mode). <mark>Ethernet won</mark> and is the dominant LAN technology today, in a line of ever faster generations: Ethernet at 10 Mbps, Fast Ethernet at 100 Mbps, Gigabit Ethernet at 1 Gbps and 10-Gigabit Ethernet. Wireless LANs (WLAN, the Wi-Fi in a building) sit beside them. This chapter is about the wired Ethernet family, and the first question about it is which layers its rules belong to.

## On the board

| Topology | How the stations are wired |
|---|---|
| **Bus** | One shared cable, and every station taps into it |
| **Ring** | Stations connected in a closed loop |
| **Star** | Each station has its own cable to a hub or switch in the middle. **This is how LANs are wired today** |
| **Hybrid** | A mix of bus, ring and star |
