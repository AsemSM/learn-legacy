# ICS 343 Computer Networks: the plan (v1, 2026-12-19)

Status: **written, waiting for Asim's go-ahead. Nothing is built.** Facts and decisions: `ICS343-NOTES.md`. Ideas prompt and reply: `ICS343-IDEAS-PROMPT.md`, `ICS343-IDEAS-REPLY.md`. Chapter brief: `ICS343-BRIEF.md`. Rules for figures and keys: `ICS343-CONVENTIONS.md`. Paths below are relative to `ICS343-Claude-Handover/04-source/` unless they start with `ICS343-`.

## 0. The judgment in one paragraph

The platform already has enough features. This deck wins or loses on three things: **the writing** (one connected story per chapter), **figures that open at the revealing moment**, and **paper practice with computed keys**. So the engines stay small. Each one exists to make a wrong key impossible, to draw the chapter's figures, and to produce the worked steps and the wrong options that real slips give. Every session spends most of its effort on chapters.

## 1. The reply, judged

Every number in the reply was recomputed (CRC, Dijkstra, distance vector, Hamming, CDMA, capacity, RSA, the 59,392 addresses). All are right.

**Taken**
- One computed solution drives the figure, the paper steps, the key and the wrong options.
- The story per chapter (reply section 2) is the starting point for each STORY.md. Its quoted opening lines show the voice; they are not text to paste.
- The figure table (reply section 3): what is on screen at the start, and the one change. It is the figure list for each chapter.
- The mistakes table (reply section 4), as miss reasons and tags.
- The 10 paper questions (reply section 5), as the pattern for written practice: short, one mark per blank.
- Help that fades: worked example in Learn, then a set with some steps given, then a fresh set with none.
- Comparisons instead of lists, for Ethernet generations, line codes, routing protocols and security tools.
- Ask for a midpoint to find the first wrong step. Never guess at work we cannot see.

**Changed**
- **Address counts.** The reply counts usable hosts. The professors' slides count addresses (120 addresses gives a /25). The deck says "addresses" by default, and says "usable hosts (2 fewer)" only where a question asks for it.
- **Sequence diagrams:** no drawing editor. The student fills blanks, orders events or places labels, as the exam does.
- **BGP:** no simulator. The professors' four-AS internet is one checked dataset, drawn as a figure with its path tables. The exit-change example with OSPF is labelled as our own variation, since the book uses RIP inside the ASs.
- **"Works offline without AI":** the deck works without the tutor, but the reading typeface comes from Google Fonts. Asim decided that for SWE 326; don't reopen it.
- **"Revisit missed questions two sessions later":** optional, only if time remains. "Mistakes you repeat" already covers most of it.

**Missing from the reply, added here**
- The slides' own examples in Ch2 and Ch13, which the reply could not see: the waveform activities, T1, 26^37 mod 77, autokey "attack is today", Diffie-Hellman, challenge-response, TLS's four protocols, PGP.
- Ch7's comparison of datagram and virtual-circuit switching, which the slides ask as an activity.

**Cut**
- DES and AES round animations, a full BGP simulator, cable-laying visuals, a general network simulator.
- A drawing editor for networks. The existing sketch pad already checks graphs, which covers "draw the topology" and "draw the tree".

## 2. The course in the platform

- **Course id `net343`**, a new folder `courses/net343/`. The old course `ics343` stays untouched and keeps building. `_src` stays at `courses/ics343/_src/`.
- **Settings to copy from swe326's `course.json`:** `"layout":"wide"`, `"look":"desk"`, `"public":true`, `glossary`, `notation`, and the `qb` and `home` blocks (with the words changed). Systems: the new ones, plus `test-practice`, `reading`, `ui-palette`, `code-panel`, `web-live` only if used, and `net-stp`.
- **Link:** a new artifact, private at first, with `sample` declared for the tutor. The old public deck stays as it is until the new one covers Ch3, Ch4 and Ch6. Then Asim decides whether to replace it.

| Order | id | Chapter | Slides from | Written-exam weight | Effort |
|---|---|---|---|---|---|
| 1 | ch7 | Data transfer and IPv4 addresses | ch7-p1 all, ch7-p2 s1-20 | high (subnetting) | heavy |
| 2 | ch8 | Routing | ch8-p1, ch8-p2 | high (Dijkstra, distance vector) | heavy |
| 3 | ch3a | Framing and flow control | ch3-m1 | medium (stuffing) | light |
| 4 | ch3b | Error detection and correction | ch3-m2 | high (CRC, checksum, Hamming) | heavy |
| 5 | ch3c | Sharing the channel | ch3-m4, ch3-m5 | medium (timing, CDMA) | heavy |
| 6 | ch4 | Ethernet LANs | ch4 | medium (frame in hex, addresses) | medium |
| 7 | ch6 | Connecting devices and VLANs | ch6 | medium (switch table, spanning tree) | medium |
| 8 | ch2 | The physical layer (two parts: signals; coding and multiplexing) | ch2-p1, ch2-p2 s1-38, s49 | high (waveforms, TDM) | heavy |
| 9 | ch13 | Security | ch13-p1, p2, p3 | medium (ciphers, RSA, matching) | heavy |
| 10 | rev | Midterm revision (Ch1, 10, 9) | their decks | unknown; MCQ level | compact, last |
| 11 | exam | Exam room: timed mocks in the midterm's format | all | | short |

The scaffold wants one number per chapter, so ch3a, ch3b and ch3c need a check: create them with `--num 31`, `32`, `33`, then set how the number is shown (3A, 3B, 3C) in `chapter.json`. No tool shows such a label today, so use plain titles unless a small label field is added.

Slide count follows the content. Never one fixed template per concept.

## 3. Systems to build

Each system holds a pure `engine.js` (no page code, tested in node), `figures.js`, a README and `_verify/`. Model them on `systems/test-graph/`. Every engine returns **steps**, so the same run feeds the figure, the paper solution and the key.

| System | Computes | Figures | Used by |
|---|---|---|---|
| **net-practice** | nothing itself. Two answer kinds: **`np-grid`**, a table with some cells blank, checked cell by cell, pointing at the first wrong one and naming the slip; **`np-wave`**, tap half-bit levels to draw a waveform | the blank table and the wave pad | every chapter. This is the exam's "one mark per blank" style |
| **net-addr** | masks, first and last address, block size, unequal subnets with alignment, aggregation, "does it fit" | the block as a bar that splits and merges | ch7 |
| **net-route** | least-cost tree, Dijkstra table, distance vector in frozen rounds and by single messages, link failure, split horizon, poisoned reverse, path vector, forwarding table | one weighted graph beside the table being filled | ch8 |
| **net-code** | parity, 2D parity, Hamming distance, CRC in bits and polynomials, checksum in hex, Hamming code, error injection | the bit strip and the aligned division | ch3b |
| **net-time** | delays, Stop-and-Wait, ALOHA, CSMA, CSMA/CD, minimum frame | one space-time diagram | ch7, ch3a, ch3c |
| **net-line** | the slides' line codes both ways, 4B/5B, TDM and FDM numbers, Nyquist, Shannon, wavelength, bit length | stacked waveforms on one time ruler; slots and bands | ch2, ch4 (Manchester) |
| **net-switch** | learning table, flooding, VLANs, domains. Reuse `net-stp` for spanning tree | one switched LAN with its table | ch4, ch6 |
| **net-small** | byte and bit stuffing, CDMA, Ethernet and ARP bytes from hex, additive and autokey ciphers, transposition, RSA, fast powers, Diffie-Hellman; Base64 and UDP bytes for the revision | small worksheets | ch3a, ch3c, ch4, ch13, rev |

**Rule for size:** an engine covers only what the in-scope slides, the homework and the bank ask. If a figure is used once, it lives in the chapter's `widgets.js`, not in a system.

**Engine tests (before any chapter uses it):** the slides' worked examples, the homework numbers, the odd-numbered published answers in `_src/solutions/`, and 200 random cases checked by a second, independent method.

## 4. Questions

| Chapter | Bank | What to do |
|---|---|---|
| ch7 | 222 MCQ, about 140 in scope | keep topics 1 to 4, check each against the scope, drop 5 to 7 |
| ch8 | 88 | all, after verifying |
| ch3a, ch3b | 119 | split by topic; drop HDLC and PPP |
| ch3c (and link addresses for ch4) | 126 | split by topic |
| ch4, ch6 | 122 | split by chapter |
| ch2, ch13 | **none** | write them: for every slide idea, a definition item, a scenario, and a figure or calculation where it fits |
| all | book questions per chapter (`zip/`) | in-scope ones become problem sets. Odd numbers have published answers |

- Bank questions keep their wording and show their source tag. Convert them with a script, not by retyping. Crop the figure where one is needed.
- **Every key is checked**: calculations by the engines, concept items against the slides and the book. A wrong bank key is fixed and logged.
- Bank items keep their explanation. Calculation items and the ones used in checks also get a miss reason per wrong option. Generated items always get them.
- Book problems are reworded in our own words with the same numbers.
- **Written practice per chapter:** 6 to 12 short paper sets in the exam's forms (fill the stages, read bytes, order the steps, match pictures), plus 1 or 2 long ones in the homework's style.
- **Exam room:** 52 MCQ and 35 one-mark blanks, like the midterm, with a fresh version each time from the engines. It is labelled as modelled on the midterm, because the final's real format is unknown.

## 5. Waves

Three to four agents at a time, each on its own files. The agent that builds an engine also writes the first chapter that uses it, because it already holds the context.

| Wave | Who | Work |
|---|---|---|
| 0 | Lead | backups; scaffold `net343`; `net-practice`; `glossary.json`, `symbols.json`, tutor text; adapt `prose_audit` and `COLD-READER.md` (the reader is told "you have never studied networks"); convert the bank by script; confirm `ICS343-CONVENTIONS.md` |
| 1 | Agent A | net-addr, then **ch7** |
| 1 | Agent B | net-route, then **ch8** |
| 1 | Agent C | net-code, then **ch3b** |
| 1 | Agent D (standing) | UI/UX backlog, section 6 |
| 2 | Agent A | net-time, then **ch3a**, then **ch3c** |
| 2 | Agent B | net-switch, then **ch4**, then **ch6** |
| 2 | Agent C | net-line, then **ch2** |
| 3 | Agent A or B | net-small ciphers, then **ch13** |
| 3 | Agent C | **rev** |
| 3 | Lead | **exam room**, final read of the whole deck, morning report |

- A chapter ships as soon as it passes everything in `ICS343-BRIEF.md` ("Done means"). The first ship is the first finished chapter, normally ch7.
- `net-time`'s delay figure is needed early by ch7. Agent A builds that one view first and the rest in wave 2.
- **Size:** SWE 326's five chapters and their systems took more than one 5-hour limit. Expect this deck to need two to four. Stop at about 90% of a limit with everything verified shipped, and continue from the status table in `ICS343-HANDOFF.md`.

## 6. UI/UX backlog (Agent D)

First the Practice section cards; then the Home Continue card and Practice panel; flat card backgrounds; the phone Back/Next split; the phone "Try it" pill; problem-set part tabs; hidden author ids. The method and Asim's scores are in `ICS343-BRIEF.md`. Changes are shared, so swe316, swe363 and swe326 must still build and pass.

## 7. Risks

| Risk | What we do |
|---|---|
| Engines eat the session | size rule in section 3; a chapter may start writing while its engine is finished |
| Ethernet, OSPF and security turn into lists | one changing example carries each (reply section 2); the cold reader also reports "this reads as a list" |
| Ch2 and Ch13 get weak questions, having no bank | engines produce the calculations; a second agent answers the concept items blind and any disagreement is checked |
| The slides and the book disagree | the slides win; the rule is printed on the figure; logged in errata |
| A session ends mid-chapter | `ICS343-HANDOFF.md` is updated at every ship and every stop |
