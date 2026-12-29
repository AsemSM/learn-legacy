---
id: "ch4:the-seven-fields"
type: "teach"
title: "The seven fields"
label: "The frame"
remember: "Preamble (7 bytes) and SFD (1 byte, 10101011) are a physical-layer header and are not counted. The frame is destination 6 + source 6 + type 2 + data 46 to 1500 + CRC 4: 64 to 1518 bytes (512 to 12,144 bits)."
figure: {"name": "the-seven-fields", "labels": ["Preamble", "7", "SFD", "1", "Destination", "address", "6", "Source", "Type", "2", "Data and padding", "46 to 1500", "CRC", "4", "not counted (bytes)", "counted: 64 to 1518 bytes"]}
order: 8
section: "The Ethernet frame"
---

Read the frame from left to right in the order its bytes leave the NIC; the arrow at the far left of the figure below points the way the frame travels. It has seven fields.

The first two only wake the receiver up. The **preamble** is 7 bytes, 56 bits of alternating 1s and 0s (10101010 repeated), a steady rhythm the receiver's clock locks onto. The **SFD** (start frame delimiter) is one byte, **10101011**: the same rhythm, but ending in 11, which flags "the frame starts now". Because these 8 bytes only prepare the receiver, they form a **physical-layer header**, and <mark>they are not counted in the frame length</mark>.

The frame itself is the other five fields:

- **Destination address**, 6 bytes. It comes first, so a station learns whether the frame is meant for it before the rest arrives.
- **Source address**, 6 bytes.
- **Type**, 2 bytes: which protocol the data belongs to, for example **IP**, **ARP** or **OSPF**, so the receiver knows where to hand the data.
- **Data and padding**, at least 46 and at most 1500 bytes.
- **CRC**, 4 bytes: the CRC-32 that detects damage.

## On the board

## Worked example

**The two frame lengths.** Only the five counted fields add up. The fixed fields are 6 + 6 + 2 + 4 = **18 bytes**, so:

Shortest frame: 6 + 6 + 2 + 46 + 4 = **64 bytes** = 64 × 8 = **512 bits**

Longest frame: 6 + 6 + 2 + 1500 + 4 = **1518 bytes** = 1518 × 8 = **12,144 bits**

Any length in between is allowed: the Ethernet frame is a **variable-length frame**.
