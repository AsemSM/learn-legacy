---
id: "ch4:10basex-the-name-tells-you-the-spec"
type: "teach"
title: "10Base5, 10Base2, 10Base-T, 10Base-F: the name tells the spec"
label: "Standard Ethernet"
remember: "10Base5 (thick coax, 500 m) and 10Base2 (thin coax, 185 m) are buses; 10Base-T (two UTP pairs, 100 m) and 10Base-F (two fibers, 2000 m) are stars around a hub. 10 = 10 Mbps, Base = baseband, 5 and 2 = hundreds of metres, T and F = the medium."
order: 23
section: "Encoding and 10 Mbps cabling"
---

Manchester-encoded bits travel on one of four kinds of cable, the four common **Standard Ethernet implementations**. Each name reads like a code. **10** is the data rate, 10 Mbps. **Base** means baseband: the digital signal itself goes on the cable. The last part is either the maximum segment length in hundreds of metres (**5** for 500 m, **2** for about 200 m, in fact <mark>185 m</mark>) or the medium (**T** for twisted pair, **F** for fiber).

## On the board

| Name | Topology | Cable | Max. segment | Nodes per segment | Advantage |
|---|---|---|---|---|---|
| **10Base5** | Bus | Thick coax | 500 m | 100 | Original cable; now obsolete |
| **10Base2** | Bus | Thin coax | **185 m** | 30 | No hub needed |
| **10Base-T** | Star | Twisted pair (UTP) | 100 m | 1024 | Cheapest system |
| **10Base-F** | Star | Fiber optics | **2000 m** | 1024 | Best between buildings |

## Worked example

### How each one is wired

**10Base5** is a bus of thick coaxial cable, at most 500 m, with a cable end (terminator) at both ends. Each station connects through a **transceiver** clamped onto the coax and a transceiver cable of at most 50 m. **10Base2** is a bus of thinner coax, at most 185 m, that runs right up to each station and joins it through a T-connector; again both cable ends are terminated. **10Base-T** is a star: each station has **two pairs of UTP cable** to a 10Base-T hub, at most 100 m. **10Base-F** is a star too, with **two fiber-optic cables** from each station to a 10Base-F hub, at most 2000 m.

The table tells a story: the first two are shared coax buses, and the later two moved to a star around a hub, cheap twisted pair for short runs and fiber for long ones. A hub only repeats each frame to all its ports, so the stations of a 10Base-T star still share one cable's worth of 10 Mbps, exactly like a bus. How much of those 10 Mbps does useful work is the next question.
