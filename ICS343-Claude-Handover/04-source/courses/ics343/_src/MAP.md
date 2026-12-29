# ICS 343 sources: map (read this, then open only what you need)
Extracted 2026-12-19. Private: never publish anything in this folder.

- `slides/<deck>.md`: slide text, one `## sNN` per slide. `slides/img/<deck>/sNN.jpg`: every slide as an image, 1280 wide. Many Ch2 and Ch8 examples are pictures, so their text is nearly empty: open the image.
- `book/chNN.md`: the textbook (Forouzan 6E, all 13 chapters, full text; `<!-- pdf N -->` marks PDF pages; `appE-checksum.md`). Page images: render from the PDF in Downloads when a figure matters.
- `homework/hw02.md`, `hw03.md`: this term's homework. Best evidence of how the instructors write worked problems.
- `syllabus.md`.
- Questions: `../../../../../ICS343-question-bank/INDEX.md` (relative to this folder).
- Published answers to the book's odd-numbered questions and problems, Ch2, 3, 4, 6, 7, 8, 13: `solutions/sol-chNN.md`. `[image]` marks an equation or table that is a picture: open `solutions/original/*.docx`. Exponents and subscripts are flattened (232 means 2^32). Known slide errors: `design/sources/ERRATA.md`.

| Deck | Slides | Topic | Book | Final |
|---|---|---|---|---|
| ch7-p1 | 25 | services, datagram vs virtual circuit, delay, throughput, loss | 7.1-7.3 | in |
| ch7-p2 | 51 | s1-20 IPv4 addresses, CIDR, subnetting, aggregation | 7.4 (addresses) | s1-20 in, s21-51 OUT (datagram, fragmentation, ICMP, forwarding) |
| ch8-p1, p2 | 32, 27 | least-cost trees, DV, LS, PV; RIP, OSPF, BGP | 8.1-8.3 | in |
| ch3-m1, m2, m4, m5 | 23, 49, 48, 26 | framing, error control, random access, controlled access and channelization | 3 | in |
| ch3-m3 | 22 | HDLC, PPP | 3 | OUT |
| ch4 | 24 | Ethernet, MAC addresses, ARP | 4.1 + ARP | in (bank covers 4.1 only) |
| ch6 | 45 | hubs, switches, spanning tree, routers, VLANs | 6 | in |
| ch2-p1 | 37 | signals, bandwidth, impairment, Nyquist, Shannon | 2 | in |
| ch2-p2 | 49 | line and block coding, multiplexing, spread spectrum | 2 | s1-38 and s49 in, s39-48 OUT (circuit switches) |
| ch13-p1, p2, p3 | 22, 31, 27 | security | 13 | in |
| ch1-p1, p2; ch9-1, 2, 3; ch10-1 to 5 | 57; 147; 126 | introduction; transport; application | 1, 9, 10 | midterm material; final UNCONFIRMED |
