---
id: "ch4:100-mbps-same-mac-new-physical-layer"
type: "teach"
title: "100 Mbps: same MAC, new physical layer"
label: "Fast Ethernet"
remember: "Fast Ethernet kept the MAC, changed the physical layer and reduced the network size. TX: 4B5B + MLT-3, 2 wires, 100 m; FX: 4B5B + NRZ-I, fiber, 185 m; T4: two 8B/6T over 4 Cat 3 UTP pairs, 100 m. 4B5B turns 100 Mbps into 125 Mbps on the line."
order: 27
section: "Efficiency, Fast and Gigabit"
---

**Fast Ethernet** (1990s) made Ethernet ten times faster while changing as little as possible. It <mark>kept the MAC unchanged</mark>: the same frame, the same CSMA/CD. It made its changes in the **physical layer**, the cables and the encodings, **and it reduced the network size**, for the reason just seen: at 100 Mbps the same 512-bit frame lasts a tenth as long, so the cable must shrink to match (the frame-length section works out by how much).

The common Fast Ethernet implementations form a small tree: **100Base-X**, which covers **100Base-TX** (copper) and **100Base-FX** (fiber), and, on its own branch, **100Base-T4**.

## On the board

| Implementation | Medium | Medium length | Wires | Encoding |
|---|---|---|---|---|
| **100Base-TX** | STP in the table (two Cat 5 UTP in the encoding figure) | 100 m | 2 | 4B5B + MLT-3 |
| **100Base-FX** | Fiber | 185 m | 2 | 4B5B + NRZ-I |
| **100Base-T4** | UTP (Cat 3) | 100 m | **4** | Two 8B/6T |

Two oddities on the slide: the table lists 100Base-TX on STP while the encoding figure shows two Cat 5 UTP cables, and 100Base-FX is listed at 185 m, while real 100Base-FX fiber reaches about 2 km (this last point is not from the course slides). Follow the professor's values unless your instructor says otherwise.

## Worked example

### How the bits are encoded

**100Base-TX and 100Base-FX** both start with **4B/5B**: the 100 Mbps of data enter the encoder as four streams of 25 Mbps (4 × 25 = 100 Mbps), and every 4 data bits are replaced by a 5-bit code group, chosen so that long runs of 0s never occur and the receiver keeps its clock (the same worry Manchester solved). Five bits for every four means the line carries 100 × 5 ÷ 4 = **125 Mbps**. Then the two differ in how the 125 Mbps become a signal:

- **100Base-TX** uses **MLT-3** (Multi-Level Transmission, 3 levels) on two **Cat 5 UTP** cables, one for each direction. Cat 5 UTP is a cable standard widely used for wired networking.
- **100Base-FX** uses **NRZ-I** (Non-Return to Zero, Inverted) on two fibers: a transition (a voltage or light change) represents a 1, and no transition represents a 0.
- **100Base-T4** needs no 4B/5B: two **8B/6T** encoders spread the 100 Mbps over **4 category 3 UTP** pairs, older and cheaper cable.
