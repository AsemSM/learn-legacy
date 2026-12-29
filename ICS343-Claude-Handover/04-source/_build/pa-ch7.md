# Prose audit: net343

Heuristic finder. Each hit is a place to look, worst first. It cannot judge quality; a person or agent must.

## ch7 (43 slides)

- used before introduced: 0  |  never introduced (used 2+ slides): 15  |  introduced without saying what kind of thing: 3  |  term dumps: 1  |  long slides with nothing concrete: 7  |  filler phrases: 1

**Never introduced** (slides it appears on, term, first use)
- 20: `block` first on "Finish": Listed so you know what the deck can calculate. - `block`: {cidr} -> first, last, count, usable hosts, mask, steps. e.g. {cidr:"167.199.170.82/27"} -...
- 5: `Alice` first on "One packet, many networks": (A network is a group of computers joined together, like those of one office.) Her network layer puts a header in front of the data, with two address...
- 4: `delay` first on "Finish": Listed so you know what the deck can calculate. - `block`: {cidr} -> first, last, count, usable hosts, mask, steps. e.g. {cidr:"167.199.170.82/27"} -...
- 4: `Bob` first on "Data transfer and IPv4 addresses: how a message finds one computer among billions": Alice sends Bob a message.
- 3: `split` first on "Finish": Listed so you know what the deck can calculate. - `block`: {cidr} -> first, last, count, usable hosts, mask, steps. e.g. {cidr:"167.199.170.82/27"} -...
- 3: `To` first on "Three ways to write 32 bits": (Octal works the same way with 3 bits per digit.) To turn a byte into decimal, add the weights above its ones.
- 3: `Round` first on "How large must the block be?": The power gives the prefix.** **Remember:** Round up to a power of 2, N.
- 3: `Mbps` first on "Which delay did you change?": The packet has 10,000 bits, and the sender puts 100 million bits on the line each second, a rate written 100 Mbps: transmission = length ÷ rate = 10,...
- 2: `Propagation` first on "Quick check: Delays": What happens to the delays on this link? - **A.** Both the transmission and the propagation delay fall to a tenth - **B.** Transmission falls to a te...
- 2: `Processing` first on "Waiting inside a router": Queuing is waiting for other packets.** **Remember:** Processing delay: the router's work on the packet.
- 2: `Mask` first on "How a computer does the same thing": AND with the mask gives the first address.** **Remember:** Mask: n ones, then zeros.
- 2: `ISP` first on "How large must the block be?": A company that connects others to the Internet, an ISP, asks for 1,000 addresses.
- 2: `Flow` first on "A carrier that never opens the parcel": The two ends deal with damage and speed.** **Remember:** Flow control protects one slow receiver.
- 2: `Congestion` first on "Quick check: Who is overwhelmed?": What is needed? - **A.** Congestion control, because data is arriving faster than it can be handled - **B.** Flow control, with the phone telling the...
- 2: `Ch` first on "Quick check: Find the block": *Source: Practice quiz, Ch. 7, Q86 (one option changed)*

**Term dumps** (4+ new terms in one sentence)
- "Finish": aggregate, block, delay, mask, split. Listed so you know what the deck can calculate. - `block`: {cidr} -> first, last, count, usable hosts, mask, steps. e.g...

**Introduced without its kind** (the sentence never says what kind of thing it is)
- `transmission` on "Quick check: Delays": Transmission falls to a tenth, propagation stays the same **Why:** Transmission is length ÷ rate, so ten times the rate...
- `internet` on "The narrowest pipe decides": On the Internet, the long middle part, the backbone, runs at gigabits per second.
- `vlsm` on "Unequal subnets: the full procedure": This is called VLSM.

**Long slides with no number, code, example or new term** (possible filler)
- "One packet, many networks" (156 words)
- "A carrier that never opens the parcel" (176 words)
- "What happens when a router fails" (161 words)
- "Quick check: Datagram or circuit" (178 words)
- "Waiting inside a router" (140 words)
- "When the queue has no room left" (153 words)
- "Quick check: Who is overwhelmed?" (157 words)

**Filler phrases**
- "journey" on "Quick check: Datagram or circuit": **Question:** A packet reaches a router in the middle of its journey, during data transfer.

## Symbols (courses/<course>/symbols.json)

A symbol must arrive on the running example, and each formal definition must be worked on it right away.

**First use without its example** (1)
- ch7 "Adding it up from end to end": `n`: Queuing is counted only in the routers, so it occurs twice. 3 × (100 + 200 + 20) + 2 × 50 = 1,060 µs In general, n routers make n...
