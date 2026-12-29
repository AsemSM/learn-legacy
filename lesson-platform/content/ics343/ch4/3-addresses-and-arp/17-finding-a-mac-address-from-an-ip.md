---
id: "ch4:finding-a-mac-address-from-an-ip"
type: "teach"
title: "Finding a link-layer address from an IP address"
label: "ARP"
remember: "ARP finds the link-layer address that belongs to an IP address on the same network. The request is broadcast, because the sender does not know which station owns the IP address; the reply is unicast, straight back to the station that asked."
figure: {"name": "finding-a-mac-address-from-an-ip", "desc": "Step-through on the slide ARP figure: System A broadcasts a Request for the link-layer address of N2, only System B answers with a unicast Reply (L2)."}
order: 17
section: "Addresses and ARP"
---

To build the frame on Link 1 of her trip to Bob (L2 | L1), Alice needed L2, the link-layer address of R1. But routing tells a station only the **IP address** of the next machine. The **Address Resolution Protocol** (ARP) closes that gap: it <mark>finds the link-layer address of another host or router in its own network</mark>, given its IP address.

Picture walking into a full classroom looking for someone you have never seen. You call out "Who is Ahmed?", everyone hears you, and only Ahmed comes over and answers you directly. ARP works like that call, in two messages, followed in the figure below:

- The **ARP request** is <mark>broadcast</mark> (destination FF:FF:FF:FF:FF:FF). System A does not know which station owns the IP address N2, so it must ask every station: "Looking for the link-layer address of N2".
- The **ARP reply** is <mark>unicast</mark>. Only System B, which owns N2, answers, and it answers only A: "I am N2, my link-layer address is L2". B knows A's address from the source address field of the request.

With L2 known, A can build the frame and send the packet. What remains is how the frame's bits travel on the cable as a signal, the subject of the next section.

## Step through
1. System A has a packet for IP address N2 but no link-layer address for it.
2. A <mark>broadcasts</mark> a request: "Looking for the link-layer address of N2." Every station on the LAN receives it.
3. Only System B owns N2, so only B answers, **unicast** to A: "I am N2, my link-layer address is L2." The other stations ignore the request.
