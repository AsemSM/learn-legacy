---
id: "ch4:a-switch-is-a-bridge-with-many-ports"
type: "teach"
title: "A switch is a bridge with many ports"
label: "Switched Ethernet"
remember: "A layer 2 switch is an N-port bridge: one station per port means one collision domain per station. Full duplex adds a separate transmit and receive link, so nothing collides, CSMA/CD is not needed, and each station gets 10 + 10 = 20 Mbps."
figure: {"name": "a-switch-is-a-bridge-with-many-ports", "desc": "Model on the slide A switch is a bridge with many ports, from the professor's full-duplex figure: a switch with five stations, each with a Transmit and a Receive link. The student toggles one shared link (half duplex: both ends sending collide, CSMA/CD needed, 10 Mbps) against two links (full duplex: no collision, no CSMA/CD, 10 + 10 = 20 Mbps)."}
order: 40
section: "Bridges and switches"
---

Take the bridge to its limit: give every station a port of its own. A **layer 2 switch** (L2 switch) is an <mark>N-port bridge</mark> with additional sophistication that allows faster handling of frames. With one station on each port, **each station is its own collision domain** and has the full 10 Mbps to itself.

One collision is still possible. If the cable between a station and its switch port is shared by the two directions (half duplex), the station and the switch can start sending to each other at the same moment, and their frames collide on that cable, so CSMA/CD is still needed there.

**Full-duplex switched Ethernet** removes that last collision. It **uses two links** between each station and the switch: **one to transmit and one to receive**. Sending and receiving never share a wire, so nothing can collide and there is <mark>no need for CSMA/CD</mark>. Both directions run at full speed at once, so each station gets 10 Mbps out plus 10 Mbps in: full duplex <mark>doubles the bandwidth from 10 to 20 Mbps</mark>.

The model below shows a switch with five stations; toggle one link between half duplex and full duplex to compare.
