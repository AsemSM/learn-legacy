---
id: "ch4:same-packet-new-frame-on-every-link"
type: "teach"
title: "Same packet, new frame on every link"
label: "Link addressing"
remember: "IP addresses (the passport) stay the same from source to destination. Link-layer addresses (the boarding pass) change on every link. Frames write destination then source; IP writes source then destination."
figure: {"name": "same-packet-new-frame-on-every-link", "desc": "Step-through on the slide link-addressing figure: Link 1 frame L2 L1, Link 2 frame L5 L4, Link 3 frame L8 L7, and the datagram N1 N8 never changes."}
order: 12
section: "Addresses and ARP"
---

The frame's first two fields are a destination and a source address. They are **link-layer addresses**: they name stations on one link only, and that has a consequence when a packet crosses several links.

Think of a trip with a connecting flight. Your **passport** names you and stays the same the whole way. Your **boarding pass** is good for one leg only, so you get a new one at every stop. In a network, the IP addresses are the passport and the link-layer addresses are the boarding pass.

In the figure below, Alice (IP address N1, link-layer address L1) sends a packet to Bob (N8, L8) through two routers, R1 and R2. The packet's IP addresses stay <mark>N1 and N8 from start to finish</mark>. A link-layer address only means something on its own link, so each router takes the packet out of the arriving frame and builds a new frame for the next link: **the link-layer addresses change on every link**. Three different frames carry one unchanged packet.

## Step through
1. **Link 1.** Alice (L1) hands the packet to R1 (L2). The frame carries **L2 | L1** (destination, source). The packet inside carries N1 | N8.
2. **Link 2.** R1 drops the old frame and builds a new one from its L4 to R2's L5. The new frame carries **L5 | L4**. The packet inside still carries N1 | N8.
3. **Link 3.** R2 sends from L7 to Bob at L8. The frame carries **L8 | L7**; the packet still carries N1 | N8.

## Worked example

**Mind the written order**, a common trap. IP addresses are written **source, then destination**: N1 | N8 on every link. Link-layer addresses are written **destination, then source**, the order of the frame's fields: L2 | L1 on Link 1, where L2 is R1 and L1 is Alice.

Each link-layer address belongs to one NIC, so the next question is what such an address looks like and how its bits travel.
