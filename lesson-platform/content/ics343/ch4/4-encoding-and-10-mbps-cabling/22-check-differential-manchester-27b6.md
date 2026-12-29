---
id: "ch4:check-differential-manchester-27b6"
type: "check"
title: "Quick check: differential Manchester"
label: ""
src: "Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 11"
checks: [{"q": "In differential Manchester, how is a 0 sent?", "options": ["No transition in the middle of the bit", "A transition at the start of the bit", "No transition at the start of the bit", "A low-to-high transition in the middle"], "answer": 1, "why": "The middle transition is always there, as the clock. The data sits at the start of the bit: **a transition there means 0**.", "whyNot": ["Both kinds of Manchester always change in the middle of every bit.", "", "No transition at the start means 1.", "That is plain IEEE 802.3 Manchester for a 1."]}]
order: 22
section: "Encoding and 10 Mbps cabling"
---


