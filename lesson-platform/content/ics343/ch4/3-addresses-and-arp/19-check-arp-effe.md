---
id: "ch4:check-arp-effe"
type: "check"
title: "Quick check: ARP"
label: ""
src: "Written for this deck from Ch4 slides (261-Ch04-LANs.pdf), slide 10"
checks: [{"q": "How are the ARP request and reply sent?", "options": ["Both broadcast", "Request unicast, reply broadcast", "Request broadcast, reply unicast", "Both unicast"], "answer": 2, "why": "A does not know who owns the IP address, so it asks **everyone** (broadcast). B knows exactly who asked, from the request's source address, so it answers **only A** (unicast).", "whyNot": ["B learns A's address from the request, so there is no reason to disturb every station with the reply.", "Backwards. A cannot unicast without the link-layer address it is trying to find.", "", "A unicast request needs the very link-layer address ARP is looking for."]}]
order: 19
section: "Addresses and ARP"
---


