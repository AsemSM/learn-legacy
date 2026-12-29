---
id: "ch4:how-much-of-the-time-is-useful"
type: "teach"
title: "How much of the time is useful"
label: "Efficiency"
remember: "a = propagation delay ÷ transmission delay (frames that fit on the medium); efficiency = 1 / (1 + 6.4a). The professor's example: 12.5 µs ÷ 51.2 µs = 0.244, efficiency about 39%."
order: 25
section: "Efficiency, Fast and Gigabit"
---

On a shared Standard Ethernet, part of the time is lost to collisions and to waiting, so not all of the 10 Mbps carries delivered frames. The fraction that does is the **efficiency**, and it depends on one ratio, **a**, which compares two times:

- The **propagation delay**: how long one bit needs to travel the length of the medium, distance ÷ propagation speed.
- The **transmission delay**: how long the sender needs to put a whole frame onto the medium, frame size ÷ data rate.

Ratio: a = propagation delay ÷ transmission delay = **the number of frames that can fit on the medium**

Efficiency: <mark>Efficiency = 1 / (1 + 6.4 × a)</mark>

The 6.4 is a constant of the efficiency model for Standard Ethernet; take it as given. What matters is the direction: the bigger a is, the lower the efficiency.

## Worked example

**The professor's example.** Standard Ethernet at **10 Mbps** (10 × 10⁶ bps, since 1 Mbps = 10⁶ bps), a medium **2500 m** long, a frame of **512 bits**, and a signal speed in the cable of **2 × 10⁸ m/s**.

Propagation delay: 2500 ÷ (2 × 10⁸) = 0.0000125 s = **12.5 µs**

Transmission delay: 512 ÷ 10⁷ = 0.0000512 s = **51.2 µs**

a: 12.5 ÷ 51.2 = **0.244** (the professor rounds it to 0.24)

Efficiency: 1 / (1 + 6.4 × 0.244) = 1 / (1 + 1.5625) = 1 / 2.5625 = 0.390, about **39%**

With the rounded a = 0.24 the result is the same: 1 / (1 + 1.536) = 1 / 2.536 = 0.394, about 39%. So only about 39% of the 10 Mbps carries frames in the professor's network.

A bit's travel time from one end to the other is the propagation delay alone only on a bare cable. If equipment on the path (a repeater, for example) adds its own delay, the bit's end-to-end time is the propagation delay plus that equipment delay.
