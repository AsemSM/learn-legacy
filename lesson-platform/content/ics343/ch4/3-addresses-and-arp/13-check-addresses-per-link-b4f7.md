---
id: "ch4:check-addresses-per-link-b4f7"
type: "check"
title: "Quick check: addresses per link"
label: ""
src: "Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 7 (its figure)"
checks: [{"q": "Alice's packet is on Link 2, between R1 (L4) and R2 (L5). What are the frame and packet addresses, in written order?", "options": ["Frame L4 | L5, packet N1 | N8", "Frame L5 | L4, packet N1 | N8", "Frame L5 | L4, packet N4 | N5", "Frame L8 | L1, packet N1 | N8"], "answer": 1, "why": "The frame goes from L4 to L5, written **destination first**: L5 | L4. The packet keeps the original IP addresses, **source first**: N1 | N8.", "whyNot": ["Right addresses, wrong order. Link-layer addresses are written destination first.", "", "IP addresses never change hop by hop. N4 and N5 would belong to the routers.", "L1 and L8 appear only on the first and the last link."], "hint": "Which addresses change on each link, and which never do?"}]
order: 13
section: "Addresses and ARP"
---


