---
id: "ch4:faster-every-time-same-frame"
type: "teach"
title: "Faster every time, same frame"
label: "Ethernet evolution"
remember: "Every Ethernet generation keeps the 48-bit address, the frame format, the 64-byte minimum and 1518-byte maximum frame length and the LLC, and supports auto-negotiation; only the rate and what lies below LLC change."
order: 4
section: "LANs and IEEE 802"
---

Ethernet was developed in the 1970s at Xerox's Palo Alto Research Center (PARC) by **Robert Metcalfe and David Boggs**. It was commercialized in the 1980s and has gone through several generations since, each one raising the data rate, as the table below shows: every generation up to 10-Gigabit Ethernet is **ten times** faster than the one before.

What made the upgrades painless is what stayed the same. Every generation is <mark>compatible with the earlier ones</mark>: it uses the **same 48-bit address**, the **same frame format**, the **same minimum and maximum frame lengths, 64 bytes and 1518 bytes**, and the same LLC, and it supports **auto-negotiation**, in which two NICs agree on a rate they both support. A 10 Mbps card and a 1 Gbps card can therefore still exchange frames. The layer split of IEEE 802 is what allowed it: the generations changed the physical layer, and in the fastest ones the MAC, but never the frame the layers above rely on.

The address, the frame format and the two lengths are the subject of the next sections, starting with the frame of the first generation, Standard Ethernet.

## On the board

| Generation | Rate | Year |
|---|---|---|
| Standard Ethernet | **10 Mbps** | 1980s |
| Fast Ethernet | **100 Mbps** | 1995 |
| Gigabit Ethernet | **1 Gbps** | 1999 |
| 10-Gigabit Ethernet | **10 Gbps** | 2002 |
| Newer generations | 40, 100, 200 and 400 Gbps | 2010 to present |
