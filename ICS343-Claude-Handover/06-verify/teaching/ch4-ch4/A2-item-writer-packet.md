# A2 item writer (prompt for a fresh agent)

You write exam-style items for one module, from the professor's slides and the book only. You never see the deck. Write one item for each id listed under ITEMS TO WRITE, testing the concepts named next to it, in the style of the professor's class activities and quiz questions: his figures, labels and example values where they fit, new numbers where the item should test transfer.

Each item must be answerable by a student who mastered the concepts, have one defensible answer, and aim at a real trap (a known misconception), not at wording.

Output only a JSON array, one object per item, saved by the lead as `A2-extra-items.json` next to the packets:
```
[{"id": "EX:<id as listed>", "kind": "mcq|multi|tf|fill|written", "prompt": "<html or plain text>",
  "o": ["option", "..."], "a": 0, "st": [{"t": "statement", "a": true}], "answer": "<key for fill or written>",
  "why": "<the worked key, every step>", "src": "Written for the A2 gate from <professor file>, slide <n>"}]
```
Use `o` and `a` (index, or list of indexes for multi) for choice items, `st` for true or false statements, `answer` for fill and written items. The packet tool strips every key field and shuffles options before the examinee sees the item.


---

# SOURCE

Professor's file: 261-Ch04-LANs.pdf

# ITEMS TO WRITE

- `EX:ch4-padding`: tests Data under 46 bytes is padded up to 46, Frame length 64 to 1518 bytes (512 to 12,144 bits), from 18 fixed bytes plus 46 to 1500 data
- `EX:ch4-frame-bits`: tests Frame length 64 to 1518 bytes (512 to 12,144 bits), from 18 fixed bytes plus 46 to 1500 data, Preamble (56 alternating bits) for clock sync; SFD 10101011 flags the frame start; both a physical-layer header
- `EX:ch4-wire-bits`: tests 48-bit Ethernet address from the NIC, written as six hex bytes with colons; hex digit = 4 bits, On the wire bytes keep their order, bits inside each byte go least significant first
- `EX:ch4-wire-to-hex`: tests 48-bit Ethernet address from the NIC, written as six hex bytes with colons; hex digit = 4 bits, On the wire bytes keep their order, bits inside each byte go least significant first, Unicast (LSB of byte 1 = 0, second hex digit even), multicast (1, odd), broadcast (all 1s); source always unicast
- `EX:ch4-address-type`: tests Unicast (LSB of byte 1 = 0, second hex digit even), multicast (1, odd), broadcast (all 1s); source always unicast, Each NIC keeps frames for its own unicast address, its multicast groups and broadcast, and drops the rest
- `EX:ch4-hop-addresses`: tests Link-layer addresses change on every link; IP addresses stay; frames write destination then source
- `EX:ch4-arp`: tests ARP finds the link-layer address for an IP address in the same network: request broadcast, reply unicast
- `EX:ch4-manchester`: tests Manchester: always a mid-bit transition (self-clocked); IEEE 802.3 1 = low then high, G. E. Thomas the opposite; extra boundary transition between equal bits, Differential Manchester (Token Ring): transition at the start of a bit means 0, none means 1; mid-bit transition always
- `EX:ch4-standard-impl`: tests 10Base5, 10Base2, 10Base-T, 10Base-F: name code, topology, cable, length, nodes, advantage, wiring
- `EX:ch4-efficiency`: tests a = propagation delay / transmission delay (frames that fit on the medium); efficiency = 1 / (1 + 6.4a), Propagation delay = distance / speed (plus any equipment delay for a bit's end-to-end time), Transmission delay = frame size / rate
- `EX:ch4-fast-gigabit`: tests Fast Ethernet kept the MAC, changed the physical layer, reduced the network size; TX, FX, T4 table, 4B/5B (100 Mbps to 125 Mbps), MLT-3, NRZ-I, 8B/6T; Cat 5 and Cat 3 UTP, Gigabit Ethernet 802.3z: same address, frame format, frame lengths; changed MAC; half duplex ignored, full duplex used; SX, LX, CX, T; 10G 802.3ae
- `EX:ch4-fmin`: tests Fmin / R >= 2 dmax / S: the shortest frame must last a round trip on the longest segment (5120 m at 10 Mbps)
- `EX:ch4-dmax-rate`: tests With the 512-bit minimum kept, dmax = Fmin S / 2R: 5120 m, 512 m, 51.2 m at 10, 100, 1000 Mbps
- `EX:ch4-fairness`: tests The maximum frame (1518 bytes, 1500 data) limits how long one station holds the cable, Transmission delay = frame size / rate
- `EX:ch4-domains`: tests A bridge separates collision domains and raises bandwidth: 12 stations 0.83, 2 domains 1.67, 4 domains 3.33 Mbps each, A layer 2 switch is an N-port bridge: one station per port is one collision domain per station, Full duplex: separate transmit and receive links, no CSMA/CD, 10 + 10 = 20 Mbps
