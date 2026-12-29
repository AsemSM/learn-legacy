---
id: "ch4:same-frame-10-faster"
type: "teach"
title: "Same frame, 10× faster: the network shrinks"
label: "Compare"
remember: "With the 512-bit minimum frame kept, dmax = Fmin × S ÷ (2R): 5120 m at 10 Mbps, 512 m at 100 Mbps, 51.2 m at 1 Gbps. Faster Ethernet with the same frames needs a smaller network."
figure: {"name": "same-frame-10-faster", "desc": "Model on the slide Same frame, 10x faster: three buses drawn to scale for 10 Mb/s, 100 Mb/s and 1 Gb/s with the same minimum frame; dmax = Fmin x S / 2R. For 512 bits: 5120 m, 512 m, 51.2 m. A slider changes Fmin from 64 to 512 bytes."}
order: 34
section: "Frame length and CSMA/CD"
---

Now the promise from Fast Ethernet. Every Ethernet generation keeps the 64-byte (512-bit) minimum frame. But at a higher rate the same 512 bits are over sooner, and the round trip must still fit inside them. With F_min and S fixed, the only thing left to shrink in F_min / R ≥ 2 × d_max / S is the cable:

Rearranged: d_max = F_min × S ÷ (2 × R)

| Rate R | 512 bits last | d_max = 512 × 2 × 10⁸ ÷ (2 × R) |
|---|---|---|
| 10 Mbps | 512 ÷ 10⁷ = 51.2 µs | **5120 m** |
| 100 Mbps | 512 ÷ 10⁸ = 5.12 µs | **512 m** |
| 1 Gbps | 512 ÷ 10⁹ = 0.512 µs | **51.2 m** |

Every tenfold rise in rate cuts the longest segment tenfold. The cut from 5120 m to 512 m is the "reduced network size" of Fast Ethernet, and at 1 Gbps 51.2 m is too short to be useful, which is why Gigabit Ethernet changed the MAC and runs full-duplex instead.

**Two ways out.** Chapter 3's class activity D5 kept the network size fixed and let the minimum frame grow with the rate (512, 5120, 51,200 bits). Ethernet chose the other way: it kept the 64-byte frame, for compatibility between generations, and let the network shrink.

The model below draws the three buses to scale; its slider changes F_min from 64 to 512 bytes.
