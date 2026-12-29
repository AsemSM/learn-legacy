---
id: "ch4:why-a-maximum-taking-turns"
type: "teach"
title: "Why a maximum: taking turns"
label: "Maximum frame"
remember: "The maximum frame (1518 bytes, 1500 of data) exists for fairness: at 10 Mbps no station holds the cable for more than about 1.21 ms per frame. The minimum (64 bytes, 46 of data) exists for CSMA/CD."
figure: {"name": "why-a-maximum-taking-turns", "desc": "Model on the slide Why a maximum: taking turns: A has 12,000 bytes, B one 64-byte frame. Buttons set the most data per frame (1500, 4000, no maximum); a timeline of the shared cable shows A split into frames and B waiting until A's first frame ends (1500: 1518-byte frame, 12,144 bits, 1.21 ms; no maximum: 12,018 bytes, 96,144 bits, 9.61 ms at 10 Mbps)."}
order: 35
section: "Frame length and CSMA/CD"
---

The other half of the professor's phrase is **fairness**, and it explains the maximum frame size. On a shared cable only one station sends at a time, and nobody can cut in until the current frame ends. A cap on the frame size means that every waiting station gets its turn soon. The limits are **min = 64 bytes and max = 1518 bytes** (without preamble and SFD), that is, a **minimum payload of 46 bytes and a maximum payload of 1500 bytes**.

In the model below, A has 12,000 bytes to send and B has one 64-byte frame waiting. It opens with the real limit of 1500 bytes of data per frame; the buttons change the limit to 4000 bytes or remove it, and the timeline shows how long B waits.

The slide's figure writes F_max = 1500 Bytes. That is the largest data field; the largest frame is 1518 bytes, as his own bullet says.

## Worked example

**With the maximum (1500 bytes of data).** A's 12,000 bytes go out as 12,000 ÷ 1500 = 8 frames. A's first frame is 1518 bytes = 1518 × 8 = 12,144 bits, which at 10 Mbps last 12,144 ÷ 10⁷ s = **1.21 ms**; then the cable is idle and B can send.

**With no maximum.** A sends all 12,000 bytes in one frame of 12,000 + 18 = 12,018 bytes = 96,144 bits, which last 96,144 ÷ 10⁷ s = **9.61 ms**, and B waits all that time.
