# Class activities: list and Practice drafts (Ch3, Ch4, Ch6)

Every class activity on the professor's slides, where it is in the deck today, and its Practice item.
Machine-readable drafts: `items.json` (same folder). Integrated 2026-12-13: the 15 new items are pushed at the end of
`ch3/questions.js` and `ch6/questions.js`, and each chapter sets `QB_INFO.acts`, the Class activities section in slide
order (`{id}` = a new item, `{ref, act, label, covers}` = an existing book item listed there too). The srcFix lines are
applied to Q3-7, Q3-8, Q3-10, Q3-13, Q3-14 (`ch3/parts/m2.js`) and Q3-19, Q3-23 (`ch3/parts/m4.js`).
Backup of the files before this: `07-backups/2026-12-13-before-activities/`.

Shape: `design/ux/BACKLOG.md`, "Activities shape" (agreed 2026-12-13). Items carry `act` and `label`; Practice gathers
every item with `act` into one **Class activities** section per chapter, in slide order. The general rule for any
course is in `docs/BRIEF-NEW-CHAPTER.md` section 5.7 and `02-skills/course-lesson-slides/SKILL.md` Step 5.

## Counts

| Chapter | Activities on the slides | New Practice items | Already book questions (refs, not duplicated) |
|---|---|---|---|
| Ch3 (5 module PDFs) | 22 (A1 to A3, B1 to B7, C1, C2, D1 to D7, E1, E2, take-home) | 8 | 26 refs to 26 book items: 14 activities fully covered, 4 in part (B7, C1, D1, D3), A1 related only |
| Ch4 (261-Ch04-LANs.pdf) | 0 labelled activities | 0 | slide 8 and slide 15 "Example" slides are already book P4-2 and P4-4 |
| Ch6 (Chapter6_Devices_VLANs.pdf) | 7 (Activities 1, 3 to 8; the PDF has no Activity 2) | 7 | none are book questions (Q6-5, Q6-6, Q6-8 are related only) |

"Slide" below is the PDF page. "Deck" is the slide in the published deck (`08-publish/ics343-ch3.md`, `ics343-ch6.md`).

## Chapter 3

### Module 1: 261-Ch03-Module1_Datalink_Basics_Framing_1.pdf

| Label | Slide (answer) | Wording on the slide | Figure | Deck today | Book | Practice |
|---|---|---|---|---|---|---|
| A1 Point-to-Point or Broadcast? | 8 (9) | For each link, vote point-to-point or broadcast: Wi-Fi in this classroom; A PPP line from a home to its ISP; A leased line joining two routers; An Ethernet hub connecting six PCs. Which of these links need a MAC sublayer? | none | slide 9 "Activity A1"; quick check slide 10 (leased line) | Q3-2 is related (the definitions, true or false), not the poll | **new CA3-A1** (match 4 links + MAC question); ref Q3-2 |
| A2 Byte-Stuff the Payload | 15 (16) | E is the escape byte, F is the flag byte, D is any other data byte. Byte-stuff this frame payload: DEDDFDDEEDFD. How many bytes does the stuffed payload contain? | none | slide 17 "Activity A2" | P3-1, full | ref P3-1 |
| A3 Bit-Stuff the Payload | 19 (20) | Bit-stuff the following frame payload: 0001111111001111101000111111111110000111. How many bits are added? | none | slide 23 "Activity A3" | P3-2, full | ref P3-2 |

### Module 2: 261-Ch03-Module2_Error_Detection_Correction_1.pdf

| Label | Slide (answer) | Wording on the slide | Figure | Deck today | Book | Practice |
|---|---|---|---|---|---|---|
| B1 How Far Does a 2-ms Burst Reach? | 5 (6) | What is the maximum number of bits a 2-ms burst of noise can corrupt at: 1500 bps, 12 kbps, 100 kbps, 100 Mbps | none | slide 80 "Practice · B1" | P3-3, full | ref P3-3 |
| B2 Codewords and Distances | 15 (16) | 20-bit dataword, 25-bit codeword: k, n, r. 8-bit dataword + 2 redundant bits: valid, invalid codewords. d(10000, 00000), d(10101, 10000), d(00000, 11111), d(00000, 00000). To detect 2-bit errors, dmin must be ___ | none | slide 82 "Practice · B2" | Q3-7 + Q3-8 + P3-6 + Q3-10 together, full | refs (4) |
| B3 Find the Parity Bit | 22 (23) | Assuming even parity, find the parity bit for each data unit: a. 1001011 b. 0001100 c. 1000000 d. 1110111 | none | slide 84 "Practice · B3" | P3-9, full | ref P3-9 |
| B4 Generate a CRC Codeword | 28 (29) | Dataword: 101001111. Divisor: 10111. How many 0s do you append before dividing? Show the binary division and give the codeword sent. | none | slide 86 "Practice · B4" | P3-10, full | ref P3-10 |
| B5 Choosing a Generator | 34 (35) | Which generator guarantees detecting a single-bit error? a. 101 b. 100 c. 1. Which generators guarantee detecting an odd number of errors? a. 10111 b. 101101 c. 111. CRC-8 (100000111): probability of detecting a burst of 9 bits? Of 15? | none | slide 88 "Practice · B5" | Q3-13 + Q3-14 + P3-8 (c, d), full | refs (3) |
| B6 Swapped Data Items | 39 (40) | A sender transmits 16-bit data items with a traditional checksum. Two of the data items are swapped during transmission. Can the checksum detect this error? A. Yes, always B. Only if the items differ C. No, never | none | slide 89 "Practice · B6" | Q3-16, full (book option wording) | ref Q3-16 |
| B7 Sizing a Hamming Code | 47 (48) | A Hamming code has dmin = 3, n = 2^r - 1 and k = n - r. If r = 3: n, k. How many parity bits are needed for m = 10 data bits? r = ___. How long is that codeword? | none | slide 91 "Practice · B7" | Q3-11 = first part only | ref Q3-11 + **new CA3-B7** (m = 10 part) |

### Module 3: 261-Ch03-Module3_HDLC_PPP.pdf

| Label | Slide (answer) | Wording on the slide | Figure | Deck today | Book | Practice |
|---|---|---|---|---|---|---|
| C1 Reading HDLC Frames | 9 (10) | Why does an HDLC frame need only one address field, not two? Decode each control field (first bit on the left): a. 0 010 1 110 b. 10 00 0 011 c. 10 01 0 101 | control-field layout (slide 5) | slide 108 "Class question C1"; quick check slide 109 (part c) | Q3-18 = first part only | ref Q3-18 + **new CA3-C1** (decode a, b, c) |
| C2 When the Login Fails | 20 (21) | A laptop logs in to its ISP over PPP using PAP. The user types the wrong password. List the phases the link goes through, from Dead back to Dead. For each phase, give the protocol-field value in the PPP frames. Which phases never happen? | PPP phase diagram (answer is a table) | slide 129 "Class question C2"; quick check slide 130 | none | **new CA3-C2** |

### Module 4: 261-Ch03-Module4_Random_access.pdf

| Label | Slide (answer) | Wording on the slide | Figure | Deck today | Book | Practice |
|---|---|---|---|---|---|---|
| D1 Vulnerable Time | 15 (16) | Stations in ALOHA network send frames of 1000 bits at 1 Mbps. What is the vulnerable time for this network? Pure ALOHA; Slotted ALOHA | none | quick check slide 150 | Q3-20 = pure part only | ref Q3-20 + **new CA3-D1** (slotted) |
| D2 Changing the Load | 19 (20) | A pure ALOHA network runs at G = ½. What happens to the throughput if G rises to 1? If it falls to ¼? A. Rises in both cases B. Falls in both cases C. Rises, then falls D. Falls, then rises | none | quick check slide 155 | Q3-21, full | ref Q3-21 |
| D3 How Many Frames Get Through? | 22 (23) | A pure ALOHA network has a data rate of 10 Mbps. What is the maximum number of 1000-bit frames per second it can deliver successfully? What if it were slotted ALOHA? | none | quick check slide 157 | P3-24 = pure part only | ref P3-24 + **new CA3-D3** (slotted) |
| D4 Following One Frame | 27 (28) | Propagation delay Tp = 5 µs; frame transmission time Tfr = 10 µs. The first bit reaches the destination after ___ µs. The last bit arrives ___ µs after the first bit. The medium carries part of this frame for ___ µs in total. | timeline | slide 162 "D4 · Example" | Q3-22, full | ref Q3-22 |
| D5 Can Every Collision Be Detected? | 37 (38) | Tp = 3 µs and Tfr = 5 µs in a CSMA/CD network. Can a collision always be detected? A 10-Mbps CSMA/CD network needs a minimum frame of 512 bits. Keeping the network size fixed, what is the minimum frame at: 100 Mbps? 1 Gbps? 10 Gbps? | none | quick checks slides 177 and 178 | Q3-23 (first part) + P3-25 (second part), full | refs (2) |
| D6 May Station B Send? | 42 (43) | Stations A and B on a CSMA/CD bus are 2000 m apart; signals travel at 2 × 10^8 m/s. A starts transmitting at time t1. May B start at t1 + 8 µs? What happens? May B start at t1 + 11 µs? | none | quick check slide 181 | P3-20, full | ref P3-20 |
| D7 Who Detects the Collision? | 44 (45) | Bus network, two stations: Tfr = 40 µs, Tp = 25 µs. A starts sending at 0 µs; B starts at 23 µs. a. Do the frames collide? b. Does A detect the collision? c. Does B detect the collision? | none | quick check slide 182 | P3-22, full | ref P3-22 |

### Module 5: 261-Ch03-Module5_Controlled_access_Channelization.pdf

| Label | Slide (answer) | Wording on the slide | Figure | Deck today | Book | Practice |
|---|---|---|---|---|---|---|
| E1 Which Family? | 12 (13) | Which of these is a random-access protocol? A. CSMA/CD B. Polling C. TDMA. Why is collision an issue in random access but not in controlled access or channelization? | none | quick check slide 203 (first part) | Q3-19 (first part, same wording) + Q3-25 (second part), full | refs (2) |
| E2 Decode a CDMA Channel | 21 (22) | Four stations use the W4 chips: c1 = [+1 +1 +1 +1] c2 = [+1 -1 +1 -1] c3 = [+1 +1 -1 -1] c4 = [+1 -1 -1 +1]. Station 1 sends 1, station 2 sends 0, station 3 is silent, station 4 sends 1. What is on the channel? Decode stations 2 and 3. | none | slide 215 "Practice · E2 decode" | none | **new CA3-E2** |
| Take-Home Activity | 24 (no answer) | 4 stations share 12 MHz, 8 Mbps. FDMA: four equal bands, 0.5 MHz guard band between adjacent bands. TDMA: one equal slot per station in a repeating 20 ms frame. CDMA: orthogonal code of 8 chips. (a) FDMA usable bandwidth per station; (b) TDMA slot duration and max bits per station per frame (8 Mbps aggregate); (c) CDMA at 8 Mchips/s, max data rate per station; (d) which technique lets all four send at once on the same band, and how the receiver tells them apart | none | slide 221 "Practice · take-home activity" | none | **new CA3-TH1** |

## Chapter 4

`261-Ch04-LANs.pdf` has no class activities (no labels, no "Activity", "Think" or "Exit ticket" slides). Its two worked
"Example" slides are already book questions with slide links: slide 8 (47:20:1B:2E:08:EE on the line) is P4-2's model,
slide 15 (Standard Ethernet efficiency) is P4-4. The Class activities section for Ch4 is empty; hide it when empty.

## Chapter 6: Chapter6_Devices_VLANs.pdf

| Label | Slide (answer) | Wording on the slide | Figure | Deck today | Book | Practice |
|---|---|---|---|---|---|---|
| Activity 1 Warm-up: Shout, Ask, or Mail? | 3 (4) | You must deliver one message to one person. Match each way to a network device: Shout across the open office; Ask a receptionist who knows every desk; Post office to another building. Word bank: Hub, Switch, Router | three picture cards | slide 2 "Warm-up" | none | **new CA6-W1** |
| Activity 3 Think: Be the Switch | 17 (18) | Table starts empty. Hosts A-D are on ports 1-4. Frames A→B, B→A, C→A, D→C: flood or forward? Learns. Hint: unknown destination flood, known destination one port | 4-port switch, hosts A to D | slide 17 "Practice · be the switch"; quick check slide 15 (first frame) | none | **new CA6-SW1** |
| Activity 4 Think: Find the Tree | 23 (24) | 1 Which switch becomes the root? 2 Which link is blocked to remove the loop? Cost = hop count | S1 ID 42, S2 ID 17, S3 ID 8, S4 ID 25; links S1-S2, S1-S3, S2-S3, S3-S4 | slide 27 "Practice · find the tree"; quick check slide 25 (adapted) | none (P6-6, P6-7 are other networks) | **new CA6-ST1** |
| Activity 5 Think: True or False? | 29 (30) | 1 A switch changes the MAC addresses in a frame. 2 A router changes the MAC addresses when it forwards a packet. 3 A hub checks the destination MAC address. 4 A router has a network-layer address for each interface. | none | only quick check slide 35 (item 4, adapted) | none | **new CA6-TF1** |
| Activity 6 Think: Match the Scenario | 39 (40) | 1 Admin types port numbers into the VLAN software and moves users by hand. 2 A user changes projects and is moved to the new VLAN automatically. 3 Initial setup is manual; later moves happen on their own. 4 Ports 4, 10 and 12 are placed in VLAN 2. Word bank: Manual, Automatic, Semiautomatic, Interface numbers | none | quick checks slides 45 (item 4) and 46 (item 3) | Q6-8 related (membership basis) | **new CA6-VL1** |
| Activity 7 Think: Cross-Building Project | 43 (no answer) | Prof. X (CS building) and Prof. Y (Physics building) share a project. They are on different switches. 1 How can a VLAN put them in one work group? 2 What must the two switches share, and how? 3 What do they gain in cost and security? | slide 35 two-building figure | slide 43 "Advantages" uses the scenario | Q6-5, Q6-6 related (cost, security) | **new CA6-PR1** (written) |
| Activity 8 Exit Ticket | 45 (no answer) | 1 A ___ sends every frame out of all other ports. 2 A switch learns addresses from the ___ address. 3 The ___ algorithm removes loops. 4 IEEE ___ defines VLAN frame tagging. (plus a muddiest-point prompt) | none | slide 49 "Practice · exit ticket" | none | **new CA6-EX1** |

## New items in short (answers)

| id | label | kind | answer |
|---|---|---|---|
| CA3-A1 | A1 | fill | Wi-Fi broadcast; PPP point-to-point; leased line point-to-point; hub broadcast; only broadcast links need MAC |
| CA3-B7 | B7 b | fill | r = 4 (8 < 14, 16 ≥ 15); codeword 14 bits |
| CA3-C1 | C1 b | fill | a. I-frame, N(S) 2, P/F 1, N(R) 6; b. S-frame RR, N(R) 3; c. S-frame REJ, N(R) 5 |
| CA3-C2 | C2 | fill | Dead → Establish (0xC021) → Authenticate (0xC023) → Terminate (0xC021) → Dead; never Network, Open |
| CA3-D1 | D1 b | type | slotted vulnerable time 1 ms |
| CA3-D3 | D3 b | type | slotted 0.368 × 10,000 = 3680 frames/s |
| CA3-E2 | E2 | fill | channel [+1 +1 −1 +3]; station 2: −4, bit 0; station 3: 0, silent |
| CA3-TH1 | Take-home | fill | (a) 2.625 MHz (b) 5 ms, 40,000 bits (c) 1 Mbps (d) CDMA, inner product with the station's code ÷ 8 |
| CA6-W1 | Act 1 | fill | hub, switch, router |
| CA6-SW1 | Act 3 | fill | A→B flood 2,3,4, learn A=1; B→A port 1, B=2; C→A port 1, C=3; D→C port 3, D=4 |
| CA6-ST1 | Act 4 | fill | root S3 (ID 8); block S1-S2 |
| CA6-TF1 | Act 5 | tf | F, T, F, T |
| CA6-VL1 | Act 6 | fill | Manual, Automatic, Semiautomatic, Interface numbers |
| CA6-PR1 | Act 7 | written | one VLAN across both switches; share membership (tables, 802.1Q tagging, TDM); software moves, broadcasts stay in group |
| CA6-EX1 | Act 8 | fill | hub; source; spanning tree; 802.1Q |

## Verification

- Every number recomputed by script: A2 17 bytes; A3 44 bits (4 added); B4 remainder 0101, codeword 1010011110101, check
  remainder 0000; B5 1 − (½)^7 = 0.9921875, 1 − (½)^8 = 0.99609375; B7 r = 4, 14 bits; D2 0.184, 0.135, 0.152; D3
  1840 and 3680; E2 channel [1, 1, −1, 3], decodes (+1, −1, 0, +1); take-home 2.625 MHz, 5 ms, 40,000 bits, 1 Mbps.
- Against the professor's answer slides: every Ch3 activity except the take-home, and Ch6 Activities 1, 3, 4, 5, 6
  (slide 24 and 40 checked as rendered images, since the text layer is scrambled there).
- No answer slide, so `ansFrom:'ours'`: Ch3 take-home, Ch6 Activity 7, Ch6 Activity 8. The solutions files in
  `01-course-files/solutions/` cover book Ch4 and Ch6 questions only; none of these activities are in them.

## Open points for the UX agent / lead

1. **Refs.** The brief says not to duplicate book questions, but the Activities shape gathers items by `act`, and an
   item with `act` leaves the "Practice from the book" slides. Proposal: an entry `{ref:'P3-1', act:'A2', label:'A2'}`
   makes the Class activities section list the existing book item at that position, while the item stays in its book
   section. Implementation choice for qbank.js: a per-chapter `QB_ACTS` array of refs and new items, or an `alsoAct`
   field on the book item. Results are shared because it is the same id.
2. **`hint`.** Asim asked for a hint on every activity item. Book items only have per-part `hints` (wrong-answer
   messages). The drafts carry a general `hint` (shown behind "Show hint", as quick checks do); qbank.js needs to render it.
3. **`ansFrom:'slides'`.** New value; proposed text: "Answer checked against the solution slide in your professor's slides."
4. **`slideId`.** Deck slide id of the activity's teaching slide, for a direct "Lesson slide" link. The agent putting
   worked solutions on teaching slides may change which slide that is; update `slideId` then.
5. **src lines on existing book items** (`srcFix` in items.json): applied 2026-12-13 to Q3-7, Q3-8, Q3-10 (B2),
   Q3-13, Q3-14 (B5), Q3-23 (D5 first part), Q3-19 (E1 first part).
7. **Take-home (a), two readings.** The wording ("a 0.5 MHz guard band between adjacent bands") gives 3 guard bands:
   (12 − 1.5) / 4 = 2.625 MHz, the keyed answer. Guard bands also at both outer edges would give 5: (12 − 2.5) / 4 =
   2.375 MHz. The explanation states both and why the wording supports 2.625; typing 2.375 gets a hint saying so.
6. Ch6 has no Activity 2 in the PDF (numbering jumps from 1 to 3). Ch4 has no activities, so its section is empty.
