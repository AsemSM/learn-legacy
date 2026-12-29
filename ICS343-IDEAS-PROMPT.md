# Prompt for an ideas agent (paste everything below the line)

---

I'm rebuilding an interactive study deck for a university **Computer Networks** course from scratch, and I want your best ideas before I plan it. Think like a strong teacher and a strong interaction designer together. I don't want code. I want ideas with enough detail that a builder can act on them.

The test for every idea is: **would it raise the student's final exam score?**

## The course

- Textbook: Forouzan, *Data Communications and Networking with TCP/IP Protocol Suite*, 6th edition. The exam is built from the professors' slides, which follow the book.
- The student is a software engineering undergraduate. He reads well, likes a story that builds, and loses the thread when terms pile up.

The topics, in the order I plan to teach them. "Out" means not on the final.

**Network layer**
1. **Ch7, data transfer.**
   - Packetizing; datagram vs virtual-circuit switching.
   - Transmission, propagation, processing and queuing delay; throughput and the bottleneck link; packet loss.
   - IPv4 addresses: classful, then classless (CIDR), masks, first and last address, block allocation, subnetting with unequal blocks, address aggregation.
   - Out: datagram format, fragmentation, ICMP, forwarding and longest-mask matching.
2. **Ch8, routing.**
   - Networks as weighted graphs, least-cost trees.
   - Distance vector: Bellman-Ford, count to infinity, split horizon, poisoned reverse.
   - Link state: LSDB, flooding, Dijkstra.
   - Path vector and policy.
   - RIP, OSPF (areas, link-state advertisements), BGP (eBGP, iBGP, path tables, how they fill forwarding tables).
   - Out: multicast routing.

**Data-link layer**

3. **Ch3, framing and flow control.** Hop-by-hop delivery, byte stuffing, bit stuffing, Stop-and-Wait. Out: HDLC and PPP.
4. **Ch3, error control.**
   - Burst errors, redundancy, block codes, Hamming distance, parity, two-dimensional parity.
   - CRC, as bits and as polynomials, and what makes a good generator.
   - The 16-bit checksum, Hamming code (locate and fix one bit).
5. **Ch3, sharing a channel.**
   - Pure and slotted ALOHA (vulnerable time, throughput, backoff), CSMA and its persistence methods, CSMA/CD (minimum frame size, who detects the collision), a short CSMA/CA preview.
   - Reservation, polling, token passing, FDMA, TDMA, CDMA with chip sequences and Walsh tables.
6. **Ch4, Ethernet LANs.** Frame format, MAC addresses (unicast, multicast, broadcast), ARP, Standard to 10-Gigabit Ethernet, bridged, switched and full-duplex Ethernet.
7. **Ch6, connecting devices.** Hubs, learning switches, loops and spanning tree, routers, collision and broadcast domains, VLANs.

**Physical layer**

8. **Ch2, signals.** Sine waves, time and frequency domain, bandwidth, wavelength, attenuation, distortion, noise, bit rate and bit length, Nyquist, Shannon.
9. **Ch2, coding and multiplexing.**
   - Line codes (unipolar, NRZ-L, NRZ-I, RZ, Manchester, differential Manchester, AMI, pseudoternary), 4B/5B.
   - FDM with guard bands, WDM, synchronous TDM (slot and frame durations, rates, framing bits), T-lines, spread spectrum.
   - Out: circuit-switch structures (space-division, multistage, Clos).

**Security**

10. **Ch13, security.** Classical ciphers, DES and AES at block level, RSA, hash vs MAC vs digital signature, challenge-response, KDC, Diffie-Hellman, certificates, IPsec modes, TLS, PGP, firewalls.

**Possibly on the final, not confirmed**

11. **Midterm material (Ch1, 10, 9), as a compact revision only.**
    - Layering and encapsulation; HTTP, DNS, email with Base64, FTP, SSH.
    - UDP; TCP (handshakes, states, windows, the ACK rules, congestion control with Tahoe and Reno).

## The exam

The final's exact format is unknown. The syllabus calls it "semi-comprehensive". This is the best evidence I have.

**A recent midterm (100 marks):**
- 52 MCQ worth 65 marks: four options, mostly definitions, some short scenarios.
- The written part is 35 marks, short and procedural, one mark per blank:
  - Match 15 descriptions or small pictures to terms, each term used once.
  - Fill the stages of a Base64 conversion (table given, first and last cells partly filled).
  - Read a UDP header from a hex dump: ports, data length, direction, whether the checksum is used.
  - Put the servers of a recursive DNS lookup in order.
- It is on paper. No essays or proofs.

**This term's homework (longer and harder than the exam):**
- A CRC problem done in bits and in polynomials, then one bit flipped and checked again, plus reasoning about the generator.
- Dijkstra from one router with the full table, then distance vector in synchronous rounds after a link fails.
- A full address plan with unequal subnets, including one requirement that is impossible and must be spotted.
- A TCP sequence diagram with Nagle's algorithm.

**My questions:**
- 677 practice MCQ with keys and explanations: 222 on Ch7 (some out of scope), 119 on framing and error control, 126 on channel sharing, 122 on Ethernet and devices, 88 on routing.
- The book's end-of-chapter questions and problems for every chapter. The odd-numbered ones have published answers for every chapter above except the midterm ones.
- **Gaps:** there is no MCQ bank for Ch2 or Ch13, and no old written finals at all. Written questions must be generated, so their keys must be computed, not guessed.

## The platform (what already exists)

One self-contained HTML file, plain JavaScript, no server, laptop and phone.

- **Learn view:** wide slides. Book-like prose on the left (about 120 words, one bold key sentence), one figure or model on the right. Some slides have a quick check.
- **A reading system:**
  - A phrase in the prose lights the part of the figure it names, and the other way round.
  - Symbols have their own typeface and show their meaning on hover or tap.
  - "Beats" let a slide build step by step like a professor at a board. They work for procedures and badly for narrative, so under a third of slides use them.
- **Practice view:**
  - MCQ, multi-select, true/false, matching, ordering, fill-in, written answers graded by an AI tutor, timed mock exams.
  - Any question can carry a figure.
  - Every wrong option has a reason and a misconception tag, and a panel collects the mistakes the student repeats.
- **Problem sets in paper mode:** the problem on the left, parts (a), (b), (c) on the right. The student works on paper, then reveals the solution one step at a time, or types an answer an engine checks. There is a sketch pad for drawing graphs. Engines accept any correct answer, not just one key.
- **AI tutor** that sees the slide and the repeated mistakes.
- **Reusable parts:** a graph engine and figure kit (nodes, edges, paths), message-sequence figures, a code and listing panel, a small spanning-tree system.

## What I learned from the first version of this deck

**Failed:**
- One fixed template per concept. It turned 168 professor slides into 234 of mine.
- Rules before examples, and lists of terms with no map of how they connect.
- One concept scattered over ten or more slides.
- Figures that looked like app screens, with too many controls.
- Vague titles and wording, filler, and notation buried in sentences.

**Worked:**
- One running story per topic, a chain of problem, fix, new problem, with a clear "you are here". After one retelling of channel sharing (ALOHA, then CSMA, then CSMA/CD, then taking turns) the student could recall everything.
- Figures that open complete, so the idea is visible at once, and can then be played or changed.
- A space-time diagram of Stop-and-Wait, and a parity demo where you flip a bit and watch the check fail.
- Wrong options that each come from one real slip.

**Rules that stay:**
- Teaching slides carry models to handle, not quizzes. Questions belong in checks and Practice.
- Stay close to the professors' examples, names and numbers.
- A term is defined before it is used, and every symbol arrives on a live example.
- No device appears in every chapter. Each is used only where the topic earns it.
- Calm, professional design.

## My first guess at engines (improve, cut or replace)

Each engine computes the keys, draws the figure, produces the worked steps, and turns named slips into wrong options.

1. **Address engine:** CIDR, masks, unequal subnetting, aggregation, with the block drawn as a bar that splits.
2. **Routing engine:** Dijkstra as the table students write, distance vector round by round, link failure, path vector.
3. **Error-code engine:** parity, CRC long division in bits and polynomials, checksum in hex, Hamming code, error injection.
4. **Shared-channel engine:** space-time diagrams for ALOHA, CSMA and CSMA/CD, vulnerable time, minimum frame size, throughput.
5. **Switch engine:** learning table, flooding, spanning tree, VLANs, collision and broadcast domains.
6. **Signal engine:** line codes drawn from bits and read back to bits, TDM frames, FDM bands, Nyquist and Shannon.
7. **Cipher engine:** additive and autokey ciphers, transposition, RSA, fast modular powers, Diffie-Hellman, all with small numbers done by hand.
8. **Small ones:** byte and bit stuffing, CDMA chips, hex decoder for Ethernet and ARP frames; Base64, UDP header and TCP congestion for the revision.

## What I'd like from you

1. **Engines.** Which of mine earn their cost, which should merge or go, and what is missing? For each one worth building: what the learner sees, what they do, and which exam skill it trains.
2. **The story per chapter.** For topics 1 to 10, give the guiding question and the chain of problem, fix and new problem that makes the content feel inevitable. Say where the chain is naturally weak (Ethernet generations, line codes, OSPF details and the security protocols are my worries) and how to keep those from becoming a list.
3. **The one best figure or model per hard idea.** At least: subnetting with unequal blocks, count to infinity, Dijkstra vs distance vector, how BGP and OSPF together fill a forwarding table, why the generator's factors matter in CRC, how Hamming parity bits locate an error, vulnerable time, minimum frame size, CDMA decoding, learning switch and spanning tree, VLAN vs switch vs router domains, the line codes, TDM timing, Nyquist vs Shannon, RSA, hash vs MAC vs signature. For each: what is on screen when it opens, the one thing the learner changes, and what they should notice.
4. **Classic mistakes.** For each topic, the specific slips students make and the wrong answer each slip produces, with numbers where possible. These become my wrong options.
5. **Written exam questions.** Given the midterm style (fill the stages, read a hex dump, order the boxes, match pictures to terms), which written questions are most likely for each topic? Give one concrete example with its blanks and marks. Rank the topics by how well they suit this style.
6. **Practice forms.** How to practise these by hand and still get useful feedback in a browser: long division, Dijkstra tables, drawing waveforms, subnet plans, sequence diagrams. I care about input that isn't tedious and feedback that points at the first wrong step.
7. **Memory load.** This course has many facts (well-known values, Ethernet names, scheme properties, protocol comparisons). How should they stick without term dumps or flash cards bolted on at the end?
8. **What I'm missing** or would get wrong.

**Reply format:** one section per question above, short headings, concrete and specific. Mark each idea **must**, **strong** or **nice**. If you aren't sure a fact matches Forouzan's 6th edition, say so. Keep it under about 3,500 words.
