---
id: "ch4:check-switch-domains-2f5f"
type: "check"
title: "Quick check: switch domains"
label: ""
src: "Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 23"
checks: [{"q": "A 12-port switch has one station per port, all full duplex. How many collision domains, and is CSMA/CD needed?", "options": ["1 domain, CSMA/CD needed", "2 domains, CSMA/CD needed", "12 domains, CSMA/CD needed", "12 domains, CSMA/CD not needed"], "answer": 3, "why": "Each port is its own domain, so there are **12**. Full duplex uses separate transmit and receive links, so **nothing can collide** and CSMA/CD is not needed.", "whyNot": ["One domain is a plain bus or hub, where all 12 stations can collide with each other.", "Two domains is a bridge with two segments.", "The count is right, but full duplex removes the need for CSMA/CD.", ""]}]
order: 43
section: "Bridges and switches"
---


