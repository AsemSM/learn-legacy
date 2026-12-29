# ICS 343 | Computer Networks deck builder brief

**Teach for blank paper.** The learner should explain a decision, recognize it in a new diagram and produce the next step unaided. Start with [the teaching plans](#2-teaching-plans). **Must**, **strong** and **nice** prioritize features. All ten topics stay in scope.

## 1. Engines and build order

**Must · Keep one offline HTML file.** Reuse existing components. One computed solution drives Learn’s complete figure, Practice’s missing steps, the rubric and distractors.

| Priority and decision | What the student sees and changes | What earns marks |
|---|---|---|
| **Must** Address blocks | Split an aligned address bar, resize one department, merge adjacent siblings | Masks, boundaries, unequal plans, exact aggregation, impossibility |
| **Must** Routing | One graph beside a paper table. Settle a router or advance a whole round | Costs, predecessors, next hops, convergence |
| **Must** Error control | One bit strip with separate parity, Hamming, CRC and checksum calculations. Flip one bit | Locate errors, align division, handle carries |
| **Must** Signals and coding | A common time ruler. Encode bits, read a trace backwards, pack slots or bands | Waveforms, frame timing, rate limits |
| **Must** Timing across chapters | Reuse the sequence diagram for delay, Stop-and-Wait and shared access. Move one event | Arrival times, utilization, collisions, minimum length |
| **Strong** Switching | Reuse the graph with port, VLAN and learning state. Send one frame | Table updates, egress ports, loops and domains |
| **Strong** Small worksheets | Edit a byte, chip, field or key in stuffing, CDMA, Ethernet/ARP and security examples | Conversions, decoding, matching and hand arithmetic |
| **Nice** Deferred work | Reuse worksheets for Base64, UDP and TCP if confirmed | Midterm recovery |

**Strong · Limit simulations.** Use editable BGP cases, security message diagrams and checked hand exercises for classical ciphers, textbook RSA and Diffie–Hellman. Skip DES/AES round animations.

## 2. Teaching plans

**Must · Introduce names when they solve a visible problem.** The quoted lines model the writing voice. Each plan spans a connected lesson. End each explanation with the consequence that motivates the next.

Keep a small location cue such as *Link failed → neighbors still trust old costs*. Use a descriptive title, about 120 words, one bold takeaway and one complete figure. Link prose and figure both ways. Introduce symbols on live examples. Reserve step reveals for procedures on fewer than one third of slides. Questions belong in checks or Practice.

### 1 · Ch7 — Data transfer and addresses

**Must · Follow one file, then change scale.** “Your laptop has finished putting the packet on the cable. The receiver still hasn’t seen its first bit. Both statements can be true.” Use a long link where propagation exceeds transmission. Mark first and last bit at both ends. Double packet size, then distance. Only then name the two delays and write length/rate and distance/speed.

Back up to the file. Divide it into packets, compare independent datagram decisions with a virtual circuit established first, then let a fast sender feed a slow link. Show the queue growing, processing time, buffer overflow and the bottleneck setting sustained throughput.

**Strong · Give addressing its own story.** A department outgrows a class C block. Measure the waste of a class B allocation. Let a movable prefix boundary introduce CIDR, then masks and first/last addresses. Divide one parent among unequal departments. Reverse the operation to teach aggregation. End with a request that cannot fit and reward the explanation.

### 2 · Ch8 — Routing

**Must · Teach what each router knows.** “A says it can reach C through R. R’s information came from A. Both calculations are correct given yesterday’s numbers.” Start from the homework graph in §5. Hide everything except A’s links and its neighbors’ advertised distances. Add each link cost to the neighbor’s value, choose the minimum, then name Bellman–Ford. Freeze all old values during a round.

Break A–C. Trace the stale claim back to its source. Compare silence toward the source neighbor with advertising infinity. Connect these to split horizon, poisoned reverse and RIP. Then give every router a map built from flooded link reports. Name the map the link-state database and run Dijkstra from two roots.

**Strong · Teach OSPF by following one change.** Trace a changed internal link within one area. Show who describes the link, who floods the advertisement and what another area learns through its border router. Attach each assigned advertisement type to a specific origin and audience. Cross the autonomous-system boundary only when another network’s policy matters. Follow one prefix through eBGP, iBGP and the internal route to its exit.

### 3 · Ch3 — Framing and flow control

**Must · Read as the receiver.** “The next byte says ‘end’. Yesterday it meant the end of a frame. Today it’s part of a photo.” Start with two adjacent frames on one hop. Put a flag inside the payload. Escape it, then insert a literal escape byte to expose the second rule. Unstuff from left to right.

Switch to a stream without byte boundaries. Show why inserting a zero after five consecutive payload ones prevents the flag pattern. Then let a correctly framed message arrive faster than the receiver can handle. Introduce Stop-and-Wait. Stretch the round trip until the idle time dominates. A lost acknowledgment motivates timers and duplicate recognition.

### 4 · Ch3 — Error control

**Must · Let each method fail visibly.** “The receiver counted an even number of ones. Two bits changed.” Measure burst length from first to last changed bit inclusive. Display a small codebook. Count differing positions to explain Hamming distance and why spare patterns help. Flip two bits against parity, then four rectangle corners against two-dimensional parity.

Separate two goals. For detection, divide one message in bits and polynomials on the same aligned rows. A canceled term vanishes exactly where XOR gives zero. Test a changed codeword and explain the generator. Contrast the checksum by wrapping a carry around a 16-bit sum before complementing it. For correction, let overlapping parity checks identify a single position. Return to distance to explain why correction needs more separation.

### 5 · Ch3 — Sharing a channel

**Must · Keep the same two senders.** “Both stations listened. Both heard silence. Both transmitted.” First allow arbitrary starts in pure ALOHA. Snap starts to slots, shade the shorter vulnerable interval and compare throughput at the same offered load. Repeated collisions motivate random backoff.

Add carrier sensing, then change only what a waiting station does when the line becomes free. Compare immediate transmission, a random wait before sensing again and probabilistic slot decisions. Propagation explains why collisions survive. Follow the collision back to each sender for CSMA/CD. Briefly show why wireless stations try to avoid collisions.

**Strong · Change the question to who gets a turn.** Contrast a reservation list, a polling controller and a circulating token. Then separate simultaneous demand by frequency, time or chip sequence. Build the next Walsh table by copying three quadrants and negating the fourth.

### 6 · Ch4 — Ethernet

**Must · Make a frame travel.** “The server is overseas. Why does the first frame carry the gateway’s address?” Use ARP to find the gateway’s MAC address. Replay with a local destination. Keep the IP endpoints fixed as the frame changes across a router. Read destination, source, type, payload/padding and frame check sequence in wire order. Distinguish preamble and start delimiter from the counted MAC frame.

**Strong · Teach generations as design decisions.** Keep a 512-bit frame and multiply the rate by ten. Its transmission time falls from 51.2 to 5.12 microseconds. Show why shared-medium collision detection becomes harder. Bridge the LAN, switch individual links, then make them full duplex. Compare 10, 100, 1,000 and 10,000 Mb/s on one strip. Attach each assigned cable name to a medium and reach. Explain which constraints disappeared and which frame fields survived.

### 7 · Ch6 — Devices, loops and VLANs

**Must · Let the switch learn in public.** “The switch has never seen B. After A sends to B, the only address it has learned is A.” Replay the same exchange through a hub and a switch. Freeze the learning table before the reply. Use B’s reply to explain why the second transmission takes fewer ports.

Add a backup cable. Follow two copies of a broadcast until one returns. Elect the smallest switch ID, find shortest paths, combine the tree and mark blocked ports. Leave every cable visible. Fail an active link and show the reconverged tree. Finally, move a host to another VLAN without moving the cable. Trace a broadcast, then a routed exchange between VLANs.

### 8 · Ch2 — Signals

**Must · Give every quantity a measuring action.** “Freeze the cable at one instant and measure a wave in meters. Stay at one point and measure the same wave in seconds.” Put a ruler beside a clock. Use height, repetition and horizontal shift for amplitude, frequency and phase. Divide propagation speed by frequency for wavelength, then by bit rate for bit length.

Add a second frequency. Link each component to its spectral line and measure the occupied span. Show attenuation as reduced amplitude, distortion as a changed shape and noise as an added disturbance. End with two constraints. Nyquist relates bandwidth and signal levels to ideal bit rate. Shannon limits reliable rate for a given bandwidth and signal-to-noise ratio. Show the units before substitution.

### 9 · Ch2 — Coding and multiplexing

**Must · Decode before memorizing names.** “The wire stayed high for four bit times. How did the receiver know there were four?” Keep the same bit strip, including long runs. Compare unipolar and polar NRZ-L by level, NRZ-I by change, RZ by return to zero. Put Manchester beside differential Manchester. Mark the clock transition separately from the feature carrying the data. Compare AMI and pseudoternary by which symbol alternates polarity. Show 4B/5B as substitution before waveform generation.

**Strong · Pack the same traffic two ways.** Place channels side by side in frequency, count gaps and introduce optical wavelengths. Then give each source a recurring time slot. Follow one sample from its source to the next frame before adding framing bits. Use T1 as a worked case. Finish by contrasting frequency hopping with spreading one bit over several chips.

### 10 · Ch13 — Security

**Must · Follow one submitted assignment.** “The file arrived unchanged. What evidence tells the professor who submitted it?” Separate secrecy, integrity, origin and freshness. Substitute, then separately transpose, the same word. Show which shifts come from earlier plaintext in the assigned autokey convention. Compare DES and AES by block and key sizes, using a single block outline.

Give classmates a shared secret. Show who can create a MAC, then introduce a signature when a third person must verify. Use a fresh challenge to distinguish a live response from an old one. Contrast a key distribution center delivering key material with Diffie–Hellman establishing a shared value. Explain what authenticates the peer and how a certificate binds an identity to a public key.

**Strong · Draw protection boundaries.** Mark the email object for PGP, the client–server connection for TLS, the IP payload versus encapsulated original packet for IPsec transport and tunnel modes, and the filtering decision at a firewall. Keep the diagram visible while changing the protected object.

## 3. Figures that explain the hard parts

**Must · Open at the revealing moment.** One meaningful change per figure. Label directly. Pair color with patterns. Stack below linked text on phones.

| Priority and model | Opening state | One change → what becomes visible |
|---|---|---|
| **Must** Unequal blocks | A /24 holds 100, 50 and 25 usable hosts in /25, /26 and /27 | Raise 50 to 63 → a second /25 consumes the remaining half, displacing the /27 |
| **Must** Count to infinity | Unit links X–A–B, costs 1 and 2 to X. X–A just failed | Deliver B’s stale 2 first → A claims 3, B next claims 4. Trace both arrows. This example uses successive messages |
| **Must** Dijkstra versus distance vector | Same topology, full map beside one router’s neighbor reports | Fail one link → compare recomputation after flooding with successive frozen rounds |
| **Strong** BGP and OSPF | Prefix P chosen through exit E, internal path S–R–E | Increase R–E cost so S–T–E wins → exit E stays selected while the local next hop becomes T |
| **Must** CRC factors | Error pattern 10011 divides exactly by generator 10011 | Switch to 10001 → remainder 0010. Its factor x + 1 guarantees detection of every odd-weight error because an odd number of terms evaluates to 1 at x = 1 |
| **Must** Hamming | Correct 10011100101 with overlapping parity bands, position 1 on right | Flip position 7 → checks 1, 2 and 4 fail. Read P8 P4 P2 P1 as 0111 |
| **Must** Vulnerable time | One frame lasts T, possible competing start times shaded | Snap to slots → vulnerable time drops from 2T to T |
| **Must** Minimum frame | Far sender starts just before the first signal arrives | Shorten transmission below twice the one-way propagation time → the original sender can finish before detecting the collision |
| **Strong** CDMA | Received chips [2,0,2,0] and a four-chip Walsh row | Select [1,−1,1,−1] then [1,1,−1,−1] → dot product divided by four changes from +1 to 0, indicating silence for the second code |
| **Must** Learning | Empty table, A enters port 1 for unknown B | Send B’s reply → A’s learned port directs the reply |
| **Strong** Spanning tree | Triangle with one blocked port | Fail a tree link → after convergence a backup path forwards |
| **Must** Domains | Hub segment and switched ports in one VLAN, router beyond | Change one port’s VLAN → broadcast membership changes independently of physical links |
| **Must** Line codes | Same 00111000 across two aligned traces, initial level labeled | Flip one bit → distinguish local level changes from changes that affect later polarity |
| **Must** TDM | Three 8-bit slots at 8,000 frames/s | Add one framing bit → frame stays 125 μs, line rate rises from 192 to 200 kb/s |
| **Must** Capacity | 3 kHz, linear SNR 15, two levels | Increase to four levels → Nyquist rises from 6 to 12 kb/s, Shannon stays at 12 kb/s |
| **Strong** Textbook RSA | Public pair (n = 33, e = 3), private exponent 7, message 4 | Change message to 5 → ciphertext changes from 31 to 26. Keep exponent and modulus visible. Use toy arithmetic only |
| **Must** Hash, MAC, signature | Sender, recipient and outside verifier with labeled keys | Change verifier → anyone can recompute a plain hash, a shared-key holder can create a MAC, a public-key holder can verify a signature |

**Strong · Fix BGP policy and exit.** Forouzan Figure 8.28 uses RIP internally. Label OSPF an adaptation. Contrast a stub’s default route with a transit network’s extra entries.

## 4. Classic mistakes to turn into distractors

**Must · One slip per distractor.** Reject duplicates and valid alternatives. Explain after submission.

| Topic | Wrong result and cause | Correct reasoning |
|---|---|---|
| 1 | /26 supports 64 hosts | 64 addresses, 62 ordinary usable hosts. A 63-host LAN requires /25 |
| 2 | S learns cost 8 in round 1 | It used A’s new 6 immediately. Frozen round 0 gives S cost 5 |
| 3 | Payload 111110 stays unchanged | Stuff after five ones even before a real zero → 1111100 |
| 4 | Generator 10011 gives remainder 1011 on the homework data | Five padding zeros caused it. Degree four gives 1100 |
| 5 | 10 Mb/s and 25.6 μs one-way imply 256 bits minimum | Allow the return journey → 512 bits |
| 6 | MAC starting 01 is unicast because the first digit is even | Inspect the low bit of the first byte → multicast |
| 7 | A→B enters port 1, so record B on port 1 | Learn source A. Look up destination B |
| 8 | 30 dB means linear SNR 30 | Convert the power ratio → 1,000 |
| 9 | Three 64 kb/s inputs plus one framing bit give 192 kb/s | Add one bit per frame → 200 kb/s at 8,000 frames/s |
| 10 | The recipient can prove authorship to a third party with a shared MAC | The recipient can generate it too. Use a signature for independent verification |

## 5. Ranked paper questions

**Must · Ranked by fit to the midterm format.** This 35-mark rehearsal is illustrative. One mark per blank. Hide keys until submission and vary inputs on retries.

1. **Must · Error control, 5 marks.** Data 101101011, generator 10011. Degree `___`, padded dividend `___`, remainder `___`, codeword `___`, syndrome after flipping the fifth bit from the right `___`. **Key** 4, 1011010110000, 1100, 1011010111100, 0011.
2. **Must · Routing, 5 marks.** Undirected edges SA 3, SR 4, RA 2, RB 3, AB 5, AC 2, BC 4. From S, first two routers settled after S `___` and `___`. Final cost to B `___`. Now AC fails. Start from converged costs to C for (S,R,A,B) of (5,4,2,4). Plain synchronous distance vector gives A in round 1 `___` and S in round 2 `___`. **Key** A, R, 7, 6, 8.
3. **Must · Addressing, 4 marks.** Allocate 100, 50, 25 usable hosts in 192.168.4.0/24, largest first, lowest aligned start. Network/prefix for each `___`, `___`, `___`. Can 63 more hosts fit in one LAN `___`? **Key** 192.168.4.0/25, 192.168.4.128/26, 192.168.4.192/27, no.
4. **Must · Coding and multiplexing, 4 marks.** Three 64 kb/s inputs, one byte each per frame plus one framing bit. Bits/frame `___`, frames/s `___`, frame duration `___`, output rate `___`. **Key** 25, 8,000, 125 μs, 200 kb/s.
5. **Must · Ethernet, 3 marks.** Untagged Ethernet II begins FF FF FF FF FF FF 02 00 00 00 00 0A 08 06. Destination category `___`, source MAC `___`, payload protocol `___`. **Key** broadcast, 02:00:00:00:00:0A, ARP.
6. **Must · Framing, 3 marks.** Escape E and flag F with E. For payload D E D D F D D E E D F D, inserted escapes `___`, stuffed payload length `___`. Separately bit-stuff 111111 → `___`. **Key** 5, 17, 1111101.
7. **Strong · Devices, 3 marks.** Empty switch, A/B/C on ports 1/2/3 in one VLAN. A sends to B. Learned entry `___`, egress ports `___`, egress for B’s reply `___`. **Key** A→1, {2,3}, {1}.
8. **Strong · Sharing, 3 marks.** A frame lasts 2 ms. Pure and slotted ALOHA vulnerable times `___` and `___`. Separate CSMA/CD link at 10 Mb/s, worst one-way delay 25.6 μs, minimum bits `___`. **Key** 4 ms, 2 ms, 512.
9. **Strong · Signals, 3 marks.** Spectrum spans 2–5 kHz. Bandwidth `___`, ideal binary Nyquist rate `___`, Shannon capacity at linear SNR 15 `___`. **Key** 3 kHz, 6 kb/s, 12 kb/s.
10. **Strong · Security, 2 marks.** Match each once, MAC or signature. Both secret holders can generate it `___`. A third party verifies using the signer’s authenticated public key `___`. **Key** MAC, signature.

## 6. Paper-first feedback

**Must · Keep scratch work on paper.** After a wrong result, ask for a midpoint and narrow down to the earliest visible error. Never infer unseen work.

| Task | Minimum input | First useful correction |
|---|---|---|
| CRC | Remainder, then selected XOR windows | “At zero-based offset 2 the leading bit is 1. Align the divisor here.” |
| Dijkstra | Settled node and changed cells only | “B costs 8 via A. Check whether R offers a cheaper route.” Accept valid ties |
| Waveform | Tap transitions or choose half-bit levels | “Bit 3 has its clock transition. Check the start boundary.” |
| Subnets | One network/prefix per request | Check capacity, alignment, containment and overlap. Accept any legal order unless specified |
| Sequence diagram | Insert missing arrows and labels | Check event order before ACK arithmetic. State simultaneous-event rules |

**Strong · Fade help.** Worked example → missing decision → fresh unaided problem. Delay timed feedback until submission. Separate carried errors from new mistakes.

## 7. Make facts stick inside lessons

- **Must · Reconstruct a comparison.** After reading about RIP, OSPF and BGP, match each to what it shares, where it operates and how it chooses. Later present an unlabeled update and ask which protocol produced it.
- **Strong · Derive memorable numbers.** Rebuild T1 as 24 × 8 + 1 = 193 bits at 8,000 frames/s = 1.544 Mb/s. Contrast the 512-bit Ethernet minimum with 512 bytes.
- **Strong · Revisit misses.** Next session switch prose to pictures. Two sessions later reverse the question. Retire after two unaided successes.
- **Nice · Hide captions.** Ask for a 30-second retelling of why each fix became necessary.

## 8. Scope, evidence and release checks

- **Must · Audit the 677 MCQs.** Ch7 has 222 before filtering, framing/errors 119, sharing 126, Ethernet/devices 122, routing 88. Exclude IPv4 datagram format, fragmentation, ICMP, forwarding/longest-mask lookup exercises, multicast routing, HDLC, PPP and switch-fabric structures. Retain Ch8 routing-table construction.
- **Must · Fill Ch2 and Ch13 first.** For every uncovered lecture objective, author a definition, a scenario and a diagram or short calculation where appropriate. Use odd-numbered published solutions as checks for the main chapters. Independently verify new variants. Never let bank size determine chapter weight.
- **Must · Lock conventions.** ICS 343 Ch4 slide 11 assigns a starting transition to differential Manchester **0**. The sixth-edition glossary says **1**. Follow the slide unless the Ch2 instructor example explicitly overrides it. Print the initial level and convention on every trace. Confirm Ch2 polarity, CDMA signs, Ch13 alphabet indexing and protocol versions against the assigned slides before release.
- **Must · Test the keys.** Re-divide CRC codewords, decode generated waveforms, recompute shortest paths independently and verify address totals. Keep one impossible case from HW02. Splitting all 59,392 remaining addresses into 1,024 equal CIDR blocks demands 58 addresses each, which cannot form a CIDR block. Exactly 928 /26 blocks fit the assigned aligned ranges.
- **Strong · Rehearse the known format.** Offer 52 four-option MCQs at 1.25 marks each and 35 one-mark blanks. Include picture matching, stage completion, hex reading and ordering across variants. Keep Ch1/10/9 revision separately switchable, including encapsulation, application protocols, UDP, TCP states, ACKs, windows, Nagle and Tahoe/Reno.
- **Must · Release test.** Complete Learn, paper practice and a marked mock offline on phone and laptop without AI. Merge slides that merely rename a visible concept.

### Source anchors for the builder

Course examples come from ICS 343 Ch3 Module 1 slides 15–16, Module 2 slides 32 and 44–46, Ch4 slides 9–11 and 15, Ch6 slides 21 and 36, Ch8 Part 2 slides 14–21 and 26, HW02 Q3 and HW03 CRC/routing work. The sample paper is newly assembled. The full Ch2 and Ch13 lecture decks were unavailable for verification.

For cross-checking, use Forouzan 6e Figures 8.7 and 8.27–8.28, [BGP next-hop resolution](https://www.rfc-editor.org/rfc/rfc4271#section-5.1.3), [CRC factors](https://users.ece.cmu.edu/~koopman/lectures/ece642/34_DataIntegrity.pdf), [CDMA decoding](https://web.mit.edu/6.02/www/s2011/handouts/L13_slides.pdf), [MACs](https://csrc.nist.gov/glossary/term/message_authentication_code_algorithm) and [digital signatures](https://csrc.nist.gov/glossary/term/dsig).
