---
id: "ch4:a-bridge-splits-the-collisions"
type: "teach"
title: "A bridge splits the collisions"
label: "Bridged Ethernet"
remember: "A bridge separates collision domains and raises the bandwidth: the stations of one domain share its 10 Mbps. 12 stations: 0.83 Mbps each; bridged into 2 domains of 6: 1.67 Mbps; 4 domains of 3: 3.33 Mbps."
figure: {"name": "a-bridge-splits-the-collisions", "desc": "Figure on the slide A bridge splits the collisions: the professor's 12 computers on one bus, 10 Mbps Ethernet. Opens on the bridged case: a bridge between stations 6 and 7, two dashed collision domains labelled 'Domain: 6 stations, 1.67 Mbps each'. The bridge is the only control: the student drags it to another gap (domains of k and 12-k stations, each labelled with 10/k Mbps each) or pulls it off the cable (one domain of 12 stations, 0.83 Mbps each). Keyboard: arrows move it, Escape removes it. The slide text also works the professor's four-port bridge: 4 domains of 3 stations, 3.33 Mbps each."}
order: 39
section: "Bridges and switches"
---

Every rule of the last two sections exists because the stations of one Ethernet share one cable. The set of stations whose frames can collide with each other is a **collision domain**, and all the stations in one collision domain share its 10 Mbps.

The professor's figure starts from 12 computers on one bus (without bridging): one collision domain, so when all 12 are busy each gets on average 10 ÷ 12 = **0.83 Mbps**. A **bridge** cuts the bus in two and joins the halves. It passes a frame to the other half only when the frame's destination is there, so a collision on one side never reaches the other. With the bridge between stations 6 and 7 there are two collision domains of 6 stations, each with its own 10 Mbps: 10 ÷ 6 = **1.67 Mbps** per station.

The professor names the two <mark>benefits of bridging: separating collision domains, and raising the bandwidth</mark>. His collision-domain figure goes further, with a bridge of four ports: four domains of 3 stations, so <mark>the collision domain becomes much smaller and the probability of collision is reduced</mark>, and each station gets 10 ÷ 3 = **3.33 Mbps**.

The figure below opens on the two-domain case. Drag the bridge to another gap (domains of k and 12 − k stations, each labelled with 10 ÷ k Mbps per station) or pull it off the cable to get back the single domain.
