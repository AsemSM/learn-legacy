---
id: "ch4:change-the-data-size-watch-the-padding"
type: "teach"
title: "Change the data size: padding up to 46 bytes"
label: "Padding"
remember: "Data under 46 bytes is padded up to 46, so no frame is shorter than 64 bytes. Data of 46 to 1500 bytes needs no padding, and the frame is data + 18 bytes."
figure: {"name": "change-the-data-size-watch-the-padding", "desc": "Model built on the slide frame-format figure (Preamble, SFD, Destination address, Source address, Type, Data and padding, CRC). The student sets the data size (starts at 20 bytes) and the Data and padding field splits into data and padding; frame length updates. 20 bytes gives 26 padding and a 64-byte frame; 46 gives no padding and 64; 1500 gives 1518; over 1500 is invalid."}
order: 9
section: "The Ethernet frame"
---

The data field has a floor of 46 bytes and a ceiling of 1500, but the layer above may hand Ethernet much less than 46 bytes, a short acknowledgment for example. Ethernet does not refuse it: it adds <mark>padding bytes until the data field reaches 46</mark>, so the frame still reaches the 64-byte minimum.

Padding: 46 − data bytes, when the data is under 46; otherwise none

Frame length: 18 + (data + padding), between 64 and 1518 bytes

The model below opens on 20 bytes of data. Drag the data size and the "Data and padding" field splits into its two parts. At 46 bytes the padding disappears; at 1500 bytes the frame reaches its ceiling; more than 1500 bytes does not fit in one frame, and the layer above has to split the data.

## Worked example

**20 bytes of data.** 20 is under 46, so the padding is 46 − 20 = **26 bytes**, and the frame is 6 + 6 + 2 + (20 + 26) + 4 = **64 bytes**.

**46 bytes and 1500 bytes.** No padding: 18 + 46 = **64 bytes** and 18 + 1500 = **1518 bytes**.

**Why a floor at all?.** A frame with less than 46 bytes of data could carry its message, so the floor is not about the data. It exists for CSMA/CD, which can hear a collision only while the sender is still sending; the frame-length section shows that a 64-byte frame lasts just long enough. The ceiling has a different reason, fairness, also taken up there.
