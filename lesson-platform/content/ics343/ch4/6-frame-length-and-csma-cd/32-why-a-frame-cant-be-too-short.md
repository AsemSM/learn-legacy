---
id: "ch4:why-a-frame-cant-be-too-short"
type: "teach"
title: "Why a frame can't be too short"
label: "Bus topology"
remember: "CSMA/CD hears a collision only while sending, so the shortest frame must last a round trip on the longest segment: Fmin / R ≥ 2 × dmax / S. At 10 Mbps, 512 bits last 51.2 µs, so dmax = 5120 m."
order: 32
section: "Frame length and CSMA/CD"
---

Two promises are now due: why the frame has a 64-byte floor, and by how much Fast Ethernet had to shrink the network. Both come from one rule. The professor gives the reason for the two limits in one phrase: Ethernet restricts the minimum and maximum frame length **to provide fairness and correct operation of CSMA/CD**. The minimum is for CSMA/CD.

Picture a row of stations on one bus cable. CSMA/CD detects a collision only **while the sender is still transmitting**: once its last bit is out, it stops listening and assumes the frame got through. Take the worst case. A starts sending. B, at the far end of the cable, a distance d away, hears nothing yet and starts just before A's first bit arrives, almost d/S seconds later, where S is the propagation speed. The two signals collide right next to B, and B's signal still has to travel the whole distance d back to A. So A hears the collision almost **2d/S** after it started, one full round trip. If A finished sending before that, it never learns that its frame was destroyed, and nobody sends it again. So, as the professor puts it, <mark>A's frame should last at least until B's frame reaches A</mark>:

Rule: **F_min / R ≥ 2 × d_max / S**

Symbols: F_min = minimum frame size; R = Ethernet's transmission rate, e.g. 10 Mb/s; d_max = maximum Ethernet segment length; S = propagation speed (2 × 10⁸ m/s)

The left side is how long the shortest frame lasts; the right side is the round trip on the longest segment. Chapter 3 wrote the same rule as T_fr ≥ 2 × T_p.

## Worked example

**Standard Ethernet.** F_min = 64 bytes = 512 bits, R = 10 Mbps = 10⁷ bps, S = 2 × 10⁸ m/s.

Frame time: 512 ÷ 10⁷ = 0.0000512 s = **51.2 µs**

Solve for d_max: d_max ≤ 51.2 µs × S ÷ 2 = 0.0000512 × 2 × 10⁸ ÷ 2 = **5120 m**

So a 64-byte frame at 10 Mbps protects a segment of up to 5120 m. Read the other way, for a given segment the rule fixes the smallest frame: F_min ≥ 2 × d_max × R ÷ S. The professor's values are **F_min = 64 bytes**, which with 18 bytes of header and CRC leaves a **minimum payload of 46 bytes**, the floor that padding fills.
