---
id: "ch4:who-gets-how-much-bandwidth"
type: "teach"
title: "Who gets how much bandwidth, and how much is needed"
label: "Bandwidth"
remember: "Each station gets 10 Mbps ÷ the stations in its collision domain; a switch gives each station 10 Mbps, full duplex 20 Mbps. Demand = total bits ÷ seconds, summed over the users."
figure: {"name": "who-gets-how-much-bandwidth", "desc": "Static small multiples (no controls) on the slide Who gets how much bandwidth: the same 12 busy stations on 10 Mbps Ethernet four ways. No bridge: 1 collision domain, 12 share 10 Mbps, 0.83 Mbps each. Bridge: 2 domains of 6, 1.67 Mbps each. Switch: 12 domains, 1 station per port, 10 Mbps each. Full-duplex switch: no collisions, no CSMA/CD, 10 out + 10 in = 20 Mbps each. Caption: each station gets 10 Mbps divided by the stations in its collision domain. The slide also works a demand example: 20 employees, a 5 MB file 6 times in 8 hours = 166,667 bps, plus 5 streams of 200 kbps = 1,000,000 bps."}
order: 41
section: "Bridges and switches"
---

The bus, the bridge, the switch and full duplex follow one rule: <mark>each station gets the rate divided by the number of stations in its collision domain</mark>, and full duplex adds a second direction. The four small drawings below show the same 12 busy stations on 10 Mbps Ethernet four ways:

| Network | Stations per collision domain | Each station gets |
|---|---|---|
| One bus, no bridge | 12 | 10 ÷ 12 = 0.83 Mbps |
| Bridge, two domains | 6 | 10 ÷ 6 = 1.67 Mbps |
| Switch, half duplex | 1 | 10 ÷ 1 = 10 Mbps |
| Switch, full duplex | 1, with no collisions | 10 out + 10 in = 20 Mbps |

## Worked example

### How much does a LAN need?

The other side of the question is demand: add up how many bits per second the users need, then compare with what each design gives. Data rate = bits ÷ seconds, with 1 MB = 10⁶ bytes = 8 × 10⁶ bits.

**Example.** 20 employees each download a 5 MB file 6 times in an 8-hour day. Bits per day: 20 × 6 × 5 × 10⁶ × 8 = 4.8 × 10⁹ bits. Seconds in 8 hours: 8 × 3600 = 28,800 s. Rate: 4.8 × 10⁹ ÷ 28,800 = **166,667 bps**. If in addition 5 of them stream at 200 kbps at the same time, that adds 5 × 200,000 = **1,000,000 bps**. Total about 1.17 Mbps, well within one shared 10 Mbps domain; heavier demand is what calls for bridges and switches.
