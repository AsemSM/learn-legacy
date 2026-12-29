---
id: "ch4:review-ethernet-service-0cf1"
type: "check"
title: "Quick check: Review · Ethernet service"
label: ""
src: "Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 6"
checks: [{"q": "Which statement about Standard Ethernet is FALSE?", "options": ["It is connectionless", "It resends frames that fail the CRC check", "It uses CSMA/CD, 1-persistent", "Its frames are variable length"], "answer": 1, "why": "Ethernet is unreliable. CRC-32 only **detects** errors, and a bad frame is **dropped**, never resent.", "whyNot": ["True. Ethernet sets up no connection before sending a frame.", "", "True. Standard Ethernet shares the cable with 1-persistent CSMA/CD.", "True. Frames range from 64 to 1518 bytes."]}]
order: 45
section: "Mixed review"
---


