---
id: "ch4:check-ieee-802-layers-d2b5"
type: "check"
title: "Quick check: IEEE 802 layers"
label: ""
src: "Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 4"
checks: [{"q": "The IEEE 802 standards for LANs are defined in which layers?", "options": ["Physical layer only", "Physical and data link layers (LLC and MAC)", "Data link and network layers", "All five TCP/IP layers"], "answer": 1, "why": "IEEE 802 stops at the **data link** layer and splits it into **LLC** and **MAC**. Everything above, from IP up, is outside IEEE 802.", "whyNot": ["LLC and MAC are part of the standard too, and they belong to the data link layer.", "", "The network layer (IP) is not part of IEEE 802.", "IEEE 802 covers only the bottom two layers."], "hint": "Which layer does IEEE 802 split into two sublayers, and what lies above it?"}]
order: 5
section: "LANs and IEEE 802"
---


