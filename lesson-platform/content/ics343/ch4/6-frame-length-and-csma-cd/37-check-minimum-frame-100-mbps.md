---
id: "ch4:check-minimum-frame-100-mbps"
type: "check"
title: "Quick check: minimum frame"
label: ""
src: "Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 19"
checks: [{"q": "A 100 Mbps bus segment is 1000 m long, and S = 2 × 10⁸ m/s. What is the smallest frame that lets CSMA/CD detect every collision?", "options": ["64 bytes", "125 bytes", "500 bytes", "1000 bytes"], "answer": 1, "why": "F_min ≥ 2 × d_max × R ÷ S = 2 × 1000 × 10⁸ ÷ (2 × 10⁸) = **1000 bits**, and 1000 ÷ 8 = **125 bytes**. The round trip is 2 × 1000 ÷ (2 × 10⁸) s = 10 µs, and 10 µs at 100 Mbps is 1000 bits.", "whyNot": ["64 bytes (512 bits) last only 5.12 µs at 100 Mbps, shorter than the 10 µs round trip.", "", "500 bytes is 4000 bits, four times what the 10 µs round trip needs. (500 bits would be the one-way trip of 5 µs.)", "1000 is the answer in bits; the question asks for bytes."], "hint": "Find the round trip 2d/S first, then count how many bits fit into it at 100 Mbps."}]
order: 37
section: "Frame length and CSMA/CD"
---


