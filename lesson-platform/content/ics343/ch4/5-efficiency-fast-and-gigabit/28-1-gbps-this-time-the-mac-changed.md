---
id: "ch4:1-gbps-this-time-the-mac-changed"
type: "teach"
title: "1 Gbps: this time the MAC changed"
label: "Gigabit Ethernet"
remember: "Fast Ethernet kept the MAC; Gigabit Ethernet (802.3z) changed it, keeping the address, frame format and frame lengths, with half-duplex (ignored) and full-duplex (mostly used). SX 550 m, LX 5000 m, CX 25 m (8B/10B + NRZ); 1000Base-T 100 m, 4 wires, 4D-PAM5."
order: 28
section: "Efficiency, Fast and Gigabit"
---

Gigabit Ethernet, standard **IEEE 802.3z**, raised the data rate to **1 Gbps**. Like Fast Ethernet, it keeps the same address length, the same frame format and the same maximum and minimum frame length. Unlike Fast Ethernet, it <mark>changed the MAC</mark>.

Shrinking the network once more would not have worked: at 1 Gbps a 512-bit frame lasts only 512 ÷ 10⁹ s = 0.512 µs, far too short to outlast a round trip on any useful length of cable. So Gigabit Ethernet has **two modes**: **half-duplex**, shared and still with CSMA/CD, which is in practice **ignored**, and **full-duplex**, which is **mostly used**: each station has its own separate sending and receiving links to a switch, so collisions cannot happen (the last section of this chapter shows how). Its physical layer also became complicated. Later came **10-Gigabit Ethernet**, standard **802.3ae**.

The implementations form a tree like Fast Ethernet's: **1000Base-X** covers SX, LX and CX, and **1000Base-T** is on its own branch.

## On the board

| Implementation | Medium | Medium length | Wires | Encoding |
|---|---|---|---|---|
| **1000Base-SX** | Fiber, short wave | 550 m | 2 | 8B/10B + NRZ |
| **1000Base-LX** | Fiber, long wave | **5000 m** | 2 | 8B/10B + NRZ |
| **1000Base-CX** | STP | 25 m | 2 | 8B/10B + NRZ |
| **1000Base-T** | UTP | 100 m | 4 | 4D-PAM5 |

The slide table writes "1000Base-T4" in its last row; it is the 1000Base-T of his tree, four-pair UTP with 4D-PAM5.

## Worked example

**Reading the three generations together.** The frame never changed. What changed is the medium and the way bits become a signal: Manchester on all four 10 Mbps implementations; 4B5B with MLT-3 or NRZ-I, or 8B/6T, at 100 Mbps; 8B/10B with NRZ, or 4D-PAM5, at 1 Gbps. The letters still tell the medium: S and L for short-wave and long-wave fiber, C for copper STP, T for twisted-pair UTP. The longest reach of all three tables is 1000Base-LX, 5000 m of long-wave fiber.
