---
id: "ch4:the-clock-is-hidden-inside-the-signal"
type: "teach"
title: "The clock is hidden inside the signal"
label: "Manchester encoding"
remember: "Manchester (IEEE 802.3) always has a transition in the middle of each bit, which carries the clock: 1 is low then high, 0 is high then low (G. E. Thomas: the opposite). Differential Manchester: a transition at the start of a bit means 0, none means 1."
figure: {"name": "the-clock-is-hidden-inside-the-signal", "desc": "Model on the slide The clock is hidden inside the signal: draws Clock, Data, Manchester (G. E. Thomas), Manchester (IEEE 802.3) and differential Manchester for bits the student types; default is the professor's example 1 0 1 0 0 1 1 1 0 0 1. IEEE 802.3: 1 is low then high, 0 high then low; G. E. Thomas the opposite; an extra transition at the boundary between two equal bits (4 in the example). Differential: transition at the start means 0, none means 1."}
order: 21
section: "Encoding and 10 Mbps cabling"
---

A frame's bits leave the NIC as a voltage on the cable, and the receiver must cut that voltage back into bits. Suppose a 1 were simply sent as high and a 0 as low. A long run of 0s would then be one flat line, and the receiver would have nothing to count with: it could easily lose track of how many bits went by.

**Encoding** here means a line code in which **each data bit is either low then high, or high then low, for equal time**. **Manchester encoding**, used in classic Ethernet (IEEE 802.3), <mark>always has a transition in the middle of each bit</mark>. The receiver locks its clock onto those mid-bit transitions, which is why Manchester is called **self-clocked**: the clock travels inside the data signal.

The direction of the middle transition carries the bit. The figure below draws the professor's example, the bits 1 0 1 0 0 1 1 1 0 0 1, in both conventions:

- **IEEE 802.3**: a 1 is **low then high**, a 0 is **high then low**.
- **G. E. Thomas**: the opposite, a 1 is high then low and a 0 is low then high.

The professor builds the G. E. Thomas signal with a small table: the Manchester value is the data bit XOR the clock, where the clock is 0 in the first half of each bit and 1 in the second half.

| Original data | Clock | Data XOR clock | Signal |
|---|---|---|---|
| 0 | 0, then 1 | 0, then 1 | low then high: copies the clock |
| 1 | 0, then 1 | 1, then 0 | high then low: inverts the clock |

There is an extra transition at the **boundary** between two equal bits, and none between two different bits. In IEEE 802.3, a 1 ends high and the next 1 starts low, so the signal must jump at the boundary; a 1 ends high and a following 0 starts high, so it need not. In the example 1 0 1 0 0 1 1 1 0 0 1 there are 4 such boundaries: between bits 4 and 5 (0 0), 6 and 7 (1 1), 7 and 8 (1 1), and 9 and 10 (0 0).

## Worked example

**Differential Manchester**, used in Token Ring (IEEE 802.5), keeps the mid-bit transition as the clock but moves the data to the **start** of the bit. <mark>A transition at the beginning of a bit means 0; no transition there means 1.</mark> Reading it means looking only at the bit boundaries: for the bits 1 0 1 0, the signal does not change at the start of the first bit, changes at the start of the second, does not change at the start of the third, and changes at the start of the fourth, while it changes in the middle of all four.
