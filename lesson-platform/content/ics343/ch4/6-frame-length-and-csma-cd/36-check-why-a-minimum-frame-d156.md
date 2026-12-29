---
id: "ch4:check-why-a-minimum-frame-d156"
type: "check"
title: "Quick check: why a minimum frame"
label: ""
src: "Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 19"
checks: [{"q": "Why does Ethernet have a MINIMUM frame length?", "options": ["So no station hogs the cable", "So the sender is still sending when a collision can reach it", "To leave room for a 46-byte header", "So CRC-32 has enough bits"], "answer": 1, "why": "The frame must last at least the round trip **2d / S**. Otherwise a collision can come back after the sender has finished, and nobody resends the frame.", "whyNot": ["That is the reason for the MAXIMUM (fairness).", "", "46 bytes is the minimum data. The header (addresses and type) is 14 bytes.", "A CRC works on frames of any length."]}]
order: 36
section: "Frame length and CSMA/CD"
---


