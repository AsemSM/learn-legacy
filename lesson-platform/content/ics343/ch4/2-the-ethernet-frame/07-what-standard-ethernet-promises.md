---
id: "ch4:what-standard-ethernet-promises"
type: "teach"
title: "What Standard Ethernet promises"
label: "Standard Ethernet"
remember: "Standard Ethernet (10 Mbps) is connectionless and unreliable, like IP and UDP: CRC-32 detects a damaged frame, which is dropped and never resent. It shares the cable with 1-persistent CSMA/CD."
figure: {"name": "what-standard-ethernet-promises", "desc": "Step-through: a frame with CRC-32 is hit by noise, the receiver recomputes the CRC, it mismatches, the frame is dropped with no ACK and no resend."}
order: 7
section: "The Ethernet frame"
---

**Standard Ethernet** is the original Ethernet, with a data rate of **10 Mbps**. Before looking inside its frame, it helps to know what the frame is promised, and what it is not.

Its service is <mark>connectionless and unreliable</mark>, the same kind of service IP and UDP give. **Connectionless**: nothing is set up before a frame is sent, and each frame travels on its own. **Unreliable**: no frame is acknowledged and no frame is sent again.

Ethernet still notices damage. Each frame ends with a **CRC-32**, the cyclic redundancy check of Chapter 3 with a 32-bit remainder: the sender divides the frame's bits by a fixed generator (mod-2 division) and appends the remainder, and the receiver repeats the division and expects no remainder. A frame that fails the check is **dropped**. Ethernet **detects** errors but never **recovers** from them; if the data matters, a higher layer such as TCP notices that it is missing and sends it again. The figure below follows one damaged frame.

To share the cable, Standard Ethernet uses **CSMA/CD with the 1-persistent strategy**: a station listens before it sends, sends as soon as the cable is idle (1-persistent), keeps listening while it sends, and on a collision stops, sends a jam signal and waits a random backoff time before trying again.

## Step through
1. The sender appends a **CRC-32** to the end of the frame, computed from every bit before it.
2. Noise on the cable flips some bits. Nobody notices yet.
3. The receiver recomputes the CRC from the bits it got. It <mark>does not match</mark> the CRC in the frame.
4. The frame is **dropped**: no acknowledgment, no complaint, no resend. Ethernet is <mark>unreliable</mark>. If the data matters, a higher layer such as TCP has to notice and resend it.

## Worked example

**How much does a burst of noise destroy?** Noise that touches even one bit of a frame makes its CRC check fail, so the whole frame is lost. At 10 Mbps, one bit lasts 1 ÷ 10,000,000 s = 0.1 µs, so a burst of noise lasting **1 ms** covers 0.001 × 10,000,000 = **10,000 bit times**. Every frame that overlaps those 10,000 bit times, even by one bit, is dropped and never resent by Ethernet.

What the CRC protects, and what CSMA/CD puts on the cable, is the frame, so its seven fields come next.
