---
id: "ch4:stretch-the-cable-watch-efficiency-drop"
type: "teach"
title: "Stretch the cable or speed up: efficiency drops"
label: "Efficiency"
remember: "A longer cable or a shorter frame (in time) makes a bigger and the efficiency smaller: 500 m gives 76.2%, 2500 m 39.0%, 5000 m 24.2% at 10 Mbps with 512-bit frames."
figure: {"name": "stretch-the-cable-watch-efficiency-drop", "desc": "Model on the slide Stretch the cable or speed up: cable length, frame size and rate. It draws the cable against the length of one frame on the wire (a = how many frames fit on the medium) and shows the working. Opens on the professor's example 2500 m, 512 bits, 10 Mbps: propagation 12.5 us, transmission 51.2 us, a = 0.244, efficiency 39.0%. The slide's table: 500 m gives 76.2%, 5000 m 24.2%; 512 bits at 100 Mbps on 2500 m give a = 2.44 and about 6%."}
order: 26
section: "Efficiency, Fast and Gigabit"
---

Why should a large a hurt? While a frame's first bit is still travelling, the stations it has not yet reached hear an idle cable and may start their own frames. The propagation delay is that blind window, and the transmission delay is the useful time each frame buys. When a is small, the whole medium hears a frame almost at once, compared with how long the frame lasts; when a is large, many frames' worth of time pass inside the blind window, and collisions and idle gaps eat the channel.

The model below draws the cable against the length of one frame on the wire. It opens on the professor's case, 2500 m, 512 bits and 10 Mbps (a = 0.244, efficiency 39%). Drag the cable length, the frame size or the rate and the working updates.

## Worked example

Keep 512 bits at 10 Mbps, so the transmission delay stays 51.2 µs, and change only the length:

| Length | Propagation delay | a | 1 + 6.4a | Efficiency |
|---|---|---|---|---|
| 500 m | 500 ÷ (2 × 10⁸) = 2.5 µs | 2.5 ÷ 51.2 = 0.0488 | 1.3125 | **76.2%** |
| 2500 m | 12.5 µs | 0.244 | 2.5625 | **39.0%** |
| 5000 m | 25 µs | 25 ÷ 51.2 = 0.488 | 4.125 | **24.2%** |

A faster rate does the same damage as a longer cable, because it shortens the frame in time. Send the same 512 bits at 100 Mbps over the same 2500 m: the transmission delay drops to 512 ÷ 10⁸ = 5.12 µs, a = 12.5 ÷ 5.12 = 2.44, and the efficiency falls to 1 / (1 + 15.625) = 1 / 16.625, about **6%**. A faster Ethernet that keeps the same frames therefore needs a shorter network, which is exactly what Fast Ethernet did.
