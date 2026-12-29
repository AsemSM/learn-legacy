# Content fact-check, 2026-12-13

Scope: every slide, model description, quick check (answer, why, whyNot), book question and `src` line in `08-publish/ics343-ch4.md`, `ics343-ch6.md` and `ics343-ch3.md`, checked against the professor's PDFs in `01-course-files/chapter-slides/` (text with pdftotext, figures rendered with pypdfium2 and looked at), the book questions and figures in `01-course-files/book-questions/`, and the solutions files in `01-course-files/solutions/` (including the two figures inside `CHAPTER_06.docx`). Read-only: no source file was edited and nothing was published.

## Summary

The content is in good shape. No answer key is wrong in any chapter, and no teaching fact contradicts the slides. Every number was recomputed independently (Python for CRC divisions, bit stuffing, the C(7,4) table, checksums, Hamming, ALOHA, CDMA, p-persistent probabilities; by hand for the rest): about 150 values across the three chapters, 0 wrong. Ch4 and Ch6 quick-check keys (26 checks) and book answers (29 items) were all re-solved and all hold.

What remains is softer: claims about what exams test (no exam is in the course files), professor-slide inconsistencies that the deck works around without the muted flag rule 5 asks for, two `src` lines that cite a slide that is not the same example, and two bugs in the Markdown exporter that corrupt text in `ics343-ch3.md` (the app itself is fine).

| Chapter | Wrong answer key | Wrong fact | Misleading wording | Source mismatch | Minor | Total |
|---|---|---|---|---|---|---|
| Ch4 | 0 | 0 | 1 | 0 | 2 | 3 |
| Ch6 | 0 | 0 | 1 | 2 | 1 | 4 |
| Ch3 | 0 | 0 | 3 | 0 | 4 | 7 |
| **All** | **0** | **0** | **5** | **2** | **7** | **14** |

Top items:
1. Ch3 export: `plainx()` in `tools/export_md.py` strips everything between a literal `<` and the next `>` in tutor notes, so at least 5 model descriptions and one calculator doc in `ics343-ch3.md` lose their key rule (for example "L<=r all, L=r+1 ... L>r+1" becomes "L r+1").
2. Ch3 export: superscripts with an operator are written without parentheses, so 1 − (½)^(r−1) appears as `1 − (½)^r−1`, which reads as (½)^r minus 1.
3. Ch6 P6-6: `src` and KEY evidence say "slides 25 and 26, the same example", but Figure 6.13 is a different network (4 switches in a ring, not the slide's 5 switches).
4. Ch6 "Count the domains": claims to be "the classic exam question for both chapters", cites slide 31 (which has no domains on it), and teaches "one broadcast domain per router interface", which no slide states.
5. Ch4 "Why a frame can't be too short": "a minimum of 64 bytes and a maximum of 1500 bytes of data" mixes a frame size with a payload size, copying an inconsistency inside slide 19 itself without flagging it.

## Root causes and systemic fixes

Ranked by how many findings each cause explains. Each fix is meant to stop the whole class of error, in this chapter and in every future one.

### 1. Rewording added claims about exams that nothing supports (6 findings)

Explains: Ch4 #2, Ch4 #3, Ch6 #2 (part), Ch6 #3, Ch3 #3, Ch3 #4. The course files hold no past exam or quiz (`01-course-files` has slides, book questions, two solutions files and a project-file practice set). Phrases like "exams test it", "exams love", "the classic exam question" read as facts about the course and steer Asim's revision on no evidence. They cluster in text the wording agent touched.

- **Build-time lint** (`tools/build.py --check`): warn on `\bexams?\b|\bquiz(zes)?\b|\bmidterm\b|\bfinal\b` in any teaching-slide field (`idea`, `ex`, `key`, `note`, step text), unless the slide carries an `examSrc` field naming a file in `01-course-files`. Fail the build in `--strict`.
- **Test** (`tests/test_course.py`): the same regex over the flattened export; list offenders by slide id.
- **Rule for SKILL.md and docs/BRIEF-NEW-CHAPTER.md** (next to rule 8, "Every question carries src"): "Never say what exams test, love or ask unless a past exam or quiz in the course files shows it; then cite it in `examSrc`. Without one, say why the idea matters instead ('this is the step people get backwards')."
- **Rule for any rewording pass**: a rewording brief must list "no new claims" as a hard constraint, and its diff must be run through the lint above before it is merged.

### 2. Inconsistencies in the professor's slides worked around but not flagged (5 findings)

Explains: Ch4 #1, Ch6 #1, Ch3 #5, Ch3 #6, Ch3 #7. BRIEF rule 5 already says "check the professor's slides for errors ... flag it in one muted line", but nothing checks that it was done. The deck usually teaches the right thing, yet Asim then sees a different statement on the PDF and has no note telling him which to trust in the exam.

- **Errata registry**: add `04-source/design/sources/ERRATA.md` (or a `errata` table in SOURCES.md): one row per PDF page with a known inconsistency (file, page, what the slide says, what is right, deck slide id that flags it).
- **Test** (`tests/test_ch*.py` or a generic `test_errata.py`): every errata row must have a matching muted flag (`<p class="muted">`) on the named slide, and every muted flag that starts "The slide ..." must have an errata row. This makes the flag list auditable both ways.
- **Cross-chapter facts registry** for numbers and rules that appear in more than one chapter (frame 64 to 1518 bytes, payload 46 to 1500, "switch port = collision domain", "full duplex removes CSMA/CD", T_fr ≥ 2T_p). Store them once (for example `courses/ics343/facts.json`) and have a test grep each chapter's export for contradicting phrasings (e.g. "maximum of 1500 bytes" without "data" or "payload"; "no collisions" next to "switch" without "full duplex").
- **Rule for SKILL.md and the brief, step "Find the professor's figure"**: "Read each PDF page twice: once for content, once for internal contradictions (bullet vs figure, table vs flowchart, solution text vs worked numbers). Every contradiction gets an errata row and a muted flag on the slide that teaches it."

### 3. Markdown exporter corrupts text (2 findings, at least 9 places)

Explains: Ch3 #1, Ch3 #2. The source (`04-source/ch3/parts/m2.js`) is correct; only the export is wrong. But the export is the file agents and the tutor-facing review read ("the easiest full text of the course"), so a corrupted rule there is as bad as a wrong slide for any reviewer or for Asim reading it.

- **Fix 1**, `tools/export_md.py` line 160: `plainx()` uses `re.sub(r'<[^>]*>', ' ', ...)`, which eats `<=` and `<` comparisons up to the next `->`. Strip only real tags: `re.sub(r'</?[A-Za-z][^>]*>', ' ', ...)`, or parse with the same `HTMLParser` the slide text uses.
- **Fix 2**, line 75: `^{core}` is written bare whenever `core` matches `[\w\-−+]+` and is at most 3 characters, so `r−1` and `−2G` lose their grouping. Write bare only for `^\w+$` (a single token); otherwise `^({core})`.
- **Test** (`tests/test_export.py`, new): (a) for every tutor note and op doc, every `<`, `<=`, `>`, `>=` in the source text appears in the export; (b) every `<sup>` whose content contains `−`, `-` or `+` exports with parentheses; (c) a fixture string `1 − (½)<sup>r−1</sup>` exports as `1 − (½)^(r−1)`.
- **Rule for the brief, section on verification**: "After building, run the exporter and grep the export for the values you just checked; the export is what reviewers read."

### 4. `src` lines and KEY evidence checked for "a related slide", not "the same item" (2 findings)

Explains: Ch6 #1 (P6-6), Ch6 #2 (part). The rule says src must be "short, plain and true"; these two are plausible but not true: P6-6 claims the book figure is the slides' example, and the domains drill cites a slide that has no domains on it.

- **Build-time check**: allow an optional `srcQuote` per question (a few words that must appear on the cited PDF page). `build.py --check` runs pdftotext on that page and fails if the quote is missing. Make `srcQuote` required whenever `src` or `keyWhy` says "same example", "its figure" or "worked example".
- **Test**: for book items whose `src` says "same example" as a slide, compare the book figure file (`book-questions/figures/figure-X.png` id) against the figure id recorded for that slide in SOURCES.md; mismatch fails.
- **Rule for SKILL.md and the brief, rule 8**: "'Same example' means same network, same numbers. If only the method is shared, write 'same method as slide N (different network)'. KEY evidence must be the same item, not the same topic."

### 5. Arithmetic (0 findings: the system worked)

Every computed value in all three chapters matched an independent recomputation. The calc ops (`DL.*`, `LAN.*`, `learn`, `stp`) and the BRIEF rule "every computed value must come from the calc tool" are doing their job. Keep it, and extend the facts registry in cause 2 so cross-chapter constants are also single-sourced.

## Ch4: Local Area Networks (checked first)

High severity first. Evidence page numbers are PDF page numbers, which match the number printed on each slide.

| Slide id | What is wrong | Evidence | Severity | Suggested fix (exact text) |
|---|---|---|---|---|
| `ch4:why-a-frame-cant-be-too-short` | "Together they give the familiar numbers: a minimum of 64 bytes and a maximum of 1500 bytes of data." Mixes a frame size (64) with a payload size (1500). Slide 19 is itself inconsistent: its bullet says max 1518 bytes (frame), its figure says "Fmax = 1500 Bytes". The deck copies the mix without the rule-5 flag, and the next slide says "1518 bytes, with 1500 of data". | 261-Ch04-LANs.pdf p.19 (bullet vs figure); p.6 (frame 64 to 1518, payload 46 to 1500) | Misleading wording | Replace the sentence with: "Together they give the familiar numbers: a frame of 64 to 1518 bytes, which is 46 to 1500 bytes of data." Add: `<p class="muted">The slide's figure writes Fmax = 1500 Bytes. That is the largest data field; the largest frame is 1518 bytes, as the slide's own bullet says.</p>` |
| `ch4:what-standard-ethernet-promises` | "Notice the difference, because exams test it" is an unsupported claim about exams. | No exam or quiz in 01-course-files | Minor | "Notice the difference: Ethernet **detects** errors but never **recovers** from them." |
| `ch4:all-three-tables-in-one-place` | "Exams love questions like ..." is unsupported. | No exam in 01-course-files | Minor | "Questions like "which one runs on four Cat 3 pairs?" or "which uses 8B/6T?" come straight from these tables." |

Checked and correct (no action): frame-length check (30 bytes padded to 46, 64-byte frame; distractors 48, 56, 72 all correctly explained); link-addressing check (L5 | L4, N1 | N8, matches p.7 figure); all six reversed bytes of 47:20:1B:2E:08:EE (p.8) and of P4-2 1A:2B:3C:4D:5E:6F; P4-1 hex 5A:11:55:18:AA:0F; multicast check; ARP check; differential Manchester check and the 10100111001 example (p.11); 10Base table (p.12: 500/185/100/2000 m, 100/30/1024/1024 nodes); Fast and Gigabit tables and the two oddities noted (p.16 to p.18); efficiency 39.0%, 61.5%, 76.2% (a = 0.244, 0.0977, 0.0488); collision model 51.2 us vs 20 us and 56 us; dmax 5120/512/51.2 m; fairness waits 1.21 ms and 9.61 ms; bandwidth 0.83/1.67/3.33/10/20 Mbps; switch figure has 7 domains (p.22); Q4-1 to Q4-7, P4-4 (22.5 us), P4-5 (2,777,778 + 2,500,000 + 111,111 = 5.39 Mbps, and the flag on the solutions file's 277,778 / 2.89 Mbps is correct per solutions/f9fc59c3-CHAPTER_04.txt), P4-6 (0.8 ms, 2.5, at least 3, up to 4). All Ch4 `src` slide numbers point at the right PDF page.

## Ch6: Connecting Devices and VLANs

| Slide id | What is wrong | Evidence | Severity | Suggested fix (exact text) |
|---|---|---|---|---|
| Book item P6-6 | `src` "see ... slides 25 and 26, the same example" and KEY evidence "Slides 25 and 26 worked example" are not true: Figure 6.13 is a ring of 4 switches and 4 LANs; slides 25 and 26 show the textbook's 5-switch system (S5, blocking S3 ports 2 and 3, S5 port 1). Same method, different network. The answer itself ({h} or {g}) is correct. | book-questions/figures/figure-6.13.png vs Chapter6_Devices_VLANs.pdf p.25, p.26 | Source mismatch | src: "Book (Forouzan 6e), Ch. 6, P6-6; same method as Ch6 slides (Chapter6_Devices_VLANs.pdf), slides 25 and 26 (a different network)". keyWhy: "Slides 25 and 26 method (same steps, different network)". If KEY evidence must be the same item, drop `imp` instead. |
| `ch6:count-the-domains` | (a) "The classic exam question for both chapters" is unsupported. (b) Source "slide 31" is the hub/switch/router table, which mentions no domains. (c) "one [broadcast domain] per router interface" is correct networking but is not on any Ch4 or Ch6 slide. | Chapter6_Devices_VLANs.pdf p.31; collision domains are on 261-Ch04-LANs.pdf p.21 and p.22; "VLAN = broadcast domain" is Ch6 p.36; no exam in 01-course-files | Source mismatch | Intro: "Each round draws a random network. Count the **collision** domains and the **broadcast** domains." src: "Written for this deck (new problems each time) from Ch4 slides (261-Ch04-LANs.pdf), slides 21 and 22, and Ch6 slides (Chapter6_Devices_VLANs.pdf), slide 36". Add: `<p class="muted">The slides do not say that each router interface is its own broadcast domain; it follows from a router not forwarding broadcasts.</p>` |
| `ch6:why-the-switch-replaced-the-hub` (and its board table) | "each station can send at any time with **no collisions**" copies slide 13, but Ch4 teaches that a switch port is still a collision domain and that only full duplex removes CSMA/CD (Ch4 p.22, p.23). The two chapters now disagree for a half-duplex switch. | Chapter6_Devices_VLANs.pdf p.13 vs 261-Ch04-LANs.pdf p.22, p.23 | Misleading wording | After the sentence add: `<p class="muted">The slide's "no collisions" assumes full duplex, as in Chapter 4: each station has its own port and two links, so nothing is shared.</p>` |
| `ch6:the-receptionist-who-knows-every-desk` | "Two details are easy to get wrong in an exam" is an unsupported exam claim. | No exam in 01-course-files | Minor | "Two details are easy to get wrong." |

Checked and correct (no action): device layers and gateway (p.5, p.6); hub, hierarchy (p.10: top hub, two hubs, 3 stations each, 1 collision domain); switching table (p.11); learning steps A→D, D→B, B→A, C→D (p.16) and activity 3 answers (p.18); loop model counts 1, 3, 5, 7 carried and 2, 2, 4, 4 at D; STA steps (p.21); small tree (p.22); activity 4 answer root S3, S1–S2 blocked (p.24); textbook system ports and costs (p.25, p.26), "3 independent loops" (11 ports, 9 nodes); router behaviour (p.28) and T/F (p.30); hub/switch/router table (p.31); VLAN figures (p.34: 3/2/4 PCs; p.35: V1 V2 V3 V1 / V2 V3 V1 V2); membership (p.37), configuration (p.38), activity 6 (p.40), membership sharing and 802.1Q (p.41). Every quick check key and why/whyNot. Book items Q6-1 to Q6-11, P6-1, P6-2, P6-3 (and its flag on the solutions figure, confirmed in CHAPTER_06.docx image1), P6-4/5, P6-7 (all four tie combinations valid; the solutions figure blocks S3 to LAN 1 and S2 to LAN 3, confirmed in CHAPTER_06.docx image2).

## Ch3: The Data-Link Layer

| Slide id | What is wrong | Evidence | Severity | Suggested fix (exact text) |
|---|---|---|---|---|
| Export only: `ch3:d-min-decides-what-a-code-can-detect`, `ch3:which-errors-a-generator-always-catches`, `ch3:d-min-2t-1`, `ch3:how-many-parity-bits`, and the `crc_perf` op doc in 3.calc | Tutor-note text between a literal `<` and the next `>` is deleted in the Markdown. Examples in ics343-ch3.md: line 1108 "the burst detection: L r+1 prob 1-(1/2)^r" (source: "L<=r all, L=r+1 prob 1-(1/2)^(r-1), L>r+1 prob 1-(1/2)^r"); line 1310 "positions with no value when 2^r 2, m=2..4 -> 3" (source: "when 2^r < m + r + 1. Smallest r: m=1 -> 2, ..."); line 781 "for s 1, dmin 4 -> 3)"; line 1262 "e 5, 10 -> 21)"; line 4127 "probability: 1 if L r+1". The app source is correct. | 04-source/ch3/parts/m2.js lines 1181, 1194, 1200, 1271; 04-source/tools/export_md.py line 160 | Misleading wording | In `plainx()` replace `re.sub(r'<[^>]*>', ' ', ...)` with `re.sub(r'</?[A-Za-z][^>]*>', ' ', ...)`, re-export, and add the export test in root cause 3. |
| Export only: `ch3:which-errors-a-generator-always-catches`, `ch3:evaluating-crc-32` (step 3), `ch3:check-burst-probability-df44` | `1 − (½)<sup>r−1</sup>` is exported as `1 − (½)^r−1`, which reads as ((½)^r) − 1, a wrong formula. Same issue for `e^−2G` style exponents elsewhere. | 04-source/tools/export_md.py line 75 | Misleading wording | Write the bare form only for a single token: `out.append(f'^{core}' if re.fullmatch(r'\w+', core) else f'^({core})')`. Expected export: `1 − (½)^(r−1)`, `e^(−2G)`. |
| `ch3:which-method-when` vs `ch3:the-three-rules-step-by-step` | p-persistent on a **busy** channel: one slide says "keep sensing" (book, and the slide 30 flow diagram), the comparison table says "Wait for the next slot" (copied from slide 31's table). Two different answers for the same question, no flag. | 261-Ch03-Module4_Random_access.pdf p.30 (diagram) vs p.31 (table) | Misleading wording | On `which-method-when` add: `<p class="muted">The slide's table says "wait for the next slot" when the channel is busy. Its flow diagram (slide 30) and the book keep sensing; the one-slot wait comes after an idle slot that the station did not take (R > p).</p>` |
| `ch3:four-ways-to-say-got-it-or-send-again` | "Watch the code values in an exam" is an unsupported exam claim. | No exam in 01-course-files | Minor | "Watch the code values. They aren't in the order you'd guess: RNR is **10** and REJ is **01**." |
| `ch3:module-4-on-one-page` | "plus the two numbers exams love" is unsupported. | No exam in 01-course-files | Minor | "plus the two numbers you will use most: the vulnerable time and the best throughput." |
| `ch3:bit-stuff-a-payload` | The deck correctly says the runs are 7, 5 and 11 ones, but the A3 solution slide says "one in each run of five 1s", and the first run is seven. Rule 5 asks for a muted flag. | 261-Ch03-Module1_Datalink_Basics_Framing_1.pdf p.20 | Minor | Add: `<p class="muted">The slide's answer says "one in each run of five 1s"; the first run is seven 1s. It still gets one stuffed 0, after its fifth 1.</p>` |
| `ch3:d7-who-detects-the-collision-be0b` | Not a deck error: the professor's D7 solution says "the rule of M4-27 is broken", but the rule T_fr ≥ 2 × T_p is on Module 4 slide 36 (slide 27 is D4). Worth a flag because Asim may look it up. | 261-Ch03-Module4_Random_access.pdf p.45 vs p.36 | Minor | In the why text add: "(The slide's answer points to M4-27; the rule is on Module 4 slide 36.)" |

Checked and correct (no action), all recomputed: framing (frames per trip 4; ATM 1,060 bytes = 20 cells, 960 data; A2 17 bytes; byte-stuffing check 25; bit-stuffing example 000111110110011111001000; A3 44 bits; unstuffing 20 bits, 3 removed, abort on noise; fifteen 1s gives 3; 0111110 delivers 011111); errors (burst lengths 5 and 4; bits hit 10, 10,000, 3, 24, 200, 200,000; C(8,e) 8, 28, 56, 70; 256 valid, 768 invalid; C(3,2); d_min 2 for {0000, 0111, 1011, 1100}; 2D parity row bits 1,1,0,1 and column row 01010101; five parity scenarios; CRC 1001/1011 remainder 110, syndromes 000, 011, 001; B4 remainder 0101, codeword 1010011110101; the full C(7,4) table and P3-7; CRC-32 miss probabilities 4.66 × 10^-10 and 2.33 × 10^-10; burst probabilities 0.96875, 0.984375, 0.9921875, 0.99609375; checksums 9, 2, 0x2E32, receiver 0xFFFD; Q3-17 0x1234 + 0xEDCB; Hamming sizing table, encoding 10011100101, syndrome 0111 = 7, check 110 = 6); HDLC and PPP (control fields a, b, c; RR/RNR/REJ/SREJ codes; wrap to N(R) = 1; PPP sizes 108 and 311 bytes; protocol fields; phases; multilink arrival orders for all six speeds); random access (T_p 2 ms and T_B {0, 2, 4, 6} ms; vulnerable times; S at G = 1, ½, ¼ for pure and slotted and the 135/92/38 and 368/151/49 tables; D3 1840 and 3680; p-persistent n = 5, p = 0.2: 39% and 0.49 idle slots; bits per metre 0.5 and 250 bits; 512 bits = 64 bytes; D5 to D7; who-detects 20/30/35 us; P3-13 0.452; P3-19 400 bits; P3-21 51.2 and 102.4 us; P3-23 timeline 50, 100, 170, 270 us); controlled access and channelization (reservation frames 01101, 00110 → stations 2 and 3, 101100; polling 9 frames, 2 data; CDMA channels [−1 −1 −3 +1] and [+1 +1 −1 +3], decodes −4 and 0; broken-code channel [−1 −3 −3 +1] and −1.5; take-home 2.625 MHz, 5 ms, 40,000 bits, 1 Mbps). The textbook-figure flags already on the slides (Producer label on M1 p.21, C_2 typo on M5 p.20, channelization called controlled access on M5 p.23) were confirmed against the PDFs. Every Ch3 `src` page number points at the right PDF page.
