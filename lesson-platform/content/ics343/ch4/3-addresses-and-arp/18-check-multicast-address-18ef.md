---
id: "ch4:check-multicast-address-18ef"
type: "check"
title: "Quick check: multicast address"
label: ""
src: "Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 9"
checks: [{"q": "Which destination address is multicast?", "options": ["4A:30:10:21:10:1A", "FF:FF:FF:FF:FF:FF", "47:20:1B:2E:08:EE", "00:1C:2B:3D:4E:5F"], "answer": 2, "why": "The second hex digit of **47** is **7** (0111), which is odd, so the LSB of byte 1 is 1: multicast.", "whyNot": ["The second digit is A (1010), which is even, so it is unicast.", "All F means all 48 bits are 1, which is the broadcast address.", "", "The second digit is 0, which is even, so it is unicast."], "hint": "Look only at the second hex digit: is it even or odd?"}]
order: 18
section: "Addresses and ARP"
---


