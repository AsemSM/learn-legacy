---
id: "ch4:check-frame-length-5487"
type: "check"
title: "Quick check: frame length"
label: ""
src: "Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 19"
checks: [{"q": "An upper layer gives Ethernet 30 bytes of data. How long is the frame, not counting preamble and SFD?", "options": ["48 bytes", "56 bytes", "64 bytes", "72 bytes"], "answer": 2, "why": "30 is under 46, so **16 bytes of padding** are added (46 − 30). Then 6 + 6 + 2 + 46 + 4 = **64 bytes**.", "whyNot": ["48 is 30 + 18, which forgets the padding. Data under 46 bytes is always padded up to 46.", "56 adds the 8 bytes of preamble and SFD, which are not counted, and still skips the padding.", "", "72 adds the preamble and SFD to 64. The question leaves them out."], "hint": "What is the smallest the data field can ever be?"}]
order: 10
section: "The Ethernet frame"
---


