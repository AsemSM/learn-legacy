# Pilot: rebuild Ch3 Module 2 with the teaching method

Goal: prove the method and the system on one module. Module 2 (error detection and correction) is the test case because Asim reported a concrete failure there (2D parity), it is computation-heavy, and its exam items are well defined (7 class activities, 21 book items). Inputs: the professor's PDF (49 pages), `04-source/ch3/parts/m2.js`, `DIAGNOSIS-M2.md`.

Scope: all 49 pages, slide text, checks, the plan file, the figure changes below, all gates. Prerequisite: Phase 1 platform support (`TEACHING-SYSTEM.md`, section 5). The Practice pages' 21 book items stay as they are.

## 0. Evolution, not a rewrite
Asim's calibration: the current slides are not all bad. He called "Fix it without asking again" (FEC) great: it can get greater, but do not shift it too much. No slide is kept as it is, because even good slides can carry old-pattern habits or weak linking; what to improve on each is the author's judgment, guided by the method. So every existing slide is classified first: every slide is improved, none is left as it is. The good ones are improved lightly, keeping their voice and shape, and the main effort goes to the weak slides.

| Class | Slides (current ids) | What happens |
|---|---|---|
| **Improve lightly** | `fix-it-without-asking-again`, `why-bursts-are-the-common-case`, `1001-divided-by-1011-step-by-step`, `add-it-all-up-send-the-complement`, `d-min-2t-1`, `the-sender-1001101`, `evaluating-crc-32`, `one-bit-or-a-burst`, `count-the-bits-that-differ`, `five-tools-one-job` (already strong: polish, fix the implied meaning A1 found, add any missing working, keep voice, shape and figure); `error-detection-and-correction` (opener: the chain, not topic names), `is-it-wrong-versus-where-is-it-wrong` (the 8 and 28 counts in text), `the-receiver-can-only-spot-invalid-codewords` + `a-tiny-code-c-3-2` (merge, example first), `d-min-decides-what-a-code-can-detect` (the six distances), `xor-two-codewords-get-a-codeword` (why weight = distance), `one-extra-bit-makes-the-count-of-1s-even` (link to d_min 2), `add-everything-mod-2`, `rotate-a-codeword-still-a-codeword` (say rotation is not computed with), `zero-syndrome-or-not` (print the division), `bits-as-a-polynomial` (fix the false remainder sentence found by A1), `the-generators-in-real-use`, `the-16-bit-algorithm` (the hex sums), `16-bit-checksum-at-sender-and-receiver`, `how-many-parity-bits` (worked m = 7), `parity-bits-at-1-2-4-8` (say positions count from the right; link to 2D parity), `the-receiver-find-and-fix-the-bad-bit` (the bit values and counts) | Keep the slide, its voice and figure; add the missing working, reason or link |
| **Rework** | `send-a-little-extra-so-the-receiver-can`, `datawords-become-codewords`, `what-parity-catches-and-what-it-misses`, `parity-on-every-row-and-every-column`, `what-2d-parity-catches-and-what-it-misses`, `make-the-codeword-divide-exactly`, `which-errors-a-generator-always-catches` | Rewritten to the standard of `demo/parity-slides.html` |
| **New, in the professor's place** | class activities B1 to B7, each solved where he puts it (content moves from the `Practice ·` slides) | |
| **Cut or move to Practice** | the 13 `Practice ·` slides, `the-crc-division-machine` and `encode-corrupt-correct` (their "you do it" modes go to Practice), checks `check-block-code-d9f3`, `check-2d-parity-a477`, `check-syndrome-c7c7`, `check-correction-ba2c`, `check-pick-the-method-bff5`; `check-burst-probability-df44` replaced | Filler or duplicates of Practice items (see DIAGNOSIS-M2.md) |

## 1. The causal chain
1. Noise flips bits, and because noise lasts longer than one bit it usually flips a run of them (a burst), so a receiver cannot trust a frame as it arrives.
2. So the sender adds redundant bits computed from the data and the receiver checks that the two still agree, either just detecting (then the frame is resent) or correcting.
3. In a block code only some patterns are valid, and an error is caught only if it lands on an invalid one; the distance between valid codewords, d_min, decides what a code detects: s errors need d_min = s + 1.
4. The cheapest code adds one parity bit: d_min is 2, so it catches any odd number of errors, but an even number cancels.
5. Two-dimensional parity patches that hole, because errors that cancel in a row show up in the columns, and it can even locate one error at a crossing; four errors at rectangle corners still slip through.
6. Real links suffer bursts, so LANs and WANs use CRC: division makes every bit's position matter, and every burst up to the generator's degree is caught.
7. The Internet's cheaper software check, the checksum, adds and complements, and so misses changes that cancel in a sum, such as swapped words, which CRC catches.
8. When resending is too slow the receiver must correct, which needs d_min = 2t + 1; the Hamming code corrects one error with overlapping parity checks whose failures spell out the bad bit's position, the 2D parity crossing idea made exact.

## 2. Slide outline mapped to the 49 pages
**K** keeps the current id (saved progress survives), **N** is new. "Does" is what the slide contributes to the story; slides differ in shape on purpose. Class activities stay where the professor places them. The Pages column is hidden coverage data only: no slide shows a page reference, and the author may move slide boundaries (one slide over several pages, or one page over several slides) wherever that teaches better; this outline is a starting point, not a one-slide-per-page rule.

| # | Id | Pages | Does | Now |
|---|---|---|---|---|
| 1 | K `error-detection-and-correction` | 1, 2 | Opens on a frame whose "H" arrived as "I"; tells the chain; says where it returns (HDLC and PPP FCS, Ethernet CRC-32) | 34 |
| 2 | K `one-bit-or-a-burst` | 3 | Single-bit versus burst; burst length worked (8 − 4 + 1 = 5), with the "it is not the flip count" trap where it arises | 35 |
| 3 | K `why-bursts-are-the-common-case` | 4 | Same noise, slow and fast link: 10 versus 10,000 bits; flags that CRC will be built for bursts | 36 |
| 4 | N `m2-b1` | 5, 6 | Class activity B1, solved: 2 ms = 0.002 s; 3, 24, 200, 200,000 bits | 80 |
| C1 | K `check-burst-length-1504` | | Check | 37 |
| 5 | K `send-a-little-extra-so-the-receiver-can` | 7 | Redundancy with a relation the reader can verify now (one bit making the 1s even); says the figure's 7 bits come from CRC, later | 38 |
| 6 | K `is-it-wrong-versus-where-is-it-wrong` | 8 | Detection versus correction with the professor's counts worked: 8 places, 8 × 7 / 2 = 28 pairs | 39 |
| 7 | K `datawords-become-codewords` | 9 | Opens with the C(3, 2) table (4 of 8 patterns valid), then k, r, n and 2^n − 2^k | 40 |
| 8 | K `the-receiver-can-only-spot-invalid-codewords` | 10, 11 | 011 sent; 011, 111, 000 arrive: accepted, discarded, wrongly accepted; leads to "how many flips apart?" | 41, 42 |
| 9 | K `count-the-bits-that-differ` | 12 | Hamming distance by XOR with the 1s counted | 44 |
| 10 | K `d-min-decides-what-a-code-can-detect` | 13 | All six distances of C(3, 2) worked, d_min = 2, s = 1; the circle argument | 45 |
| 11 | K `xor-two-codewords-get-a-codeword` | 14 | The linear shortcut, with why weight equals distance written out | 46 |
| 12 | N `m2-b2` | 15, 16 | Class activity B2, solved part by part | 82 |
| C2 | K `check-d-min-e5a4` | | Check | 47 |
| 13 | K `one-extra-bit-makes-the-count-of-1s-even` | 17 | C(5, 4); links back: its lightest codeword has two 1s, so d_min = 2 and it detects one error | 48 |
| 14 | K `add-everything-mod-2` | 18 | Encoder and decoder as mod-2 sums, worked | 49 |
| 15 | K `what-parity-catches-and-what-it-misses` | 19 | The five scenarios with the 1s counted (4, 3, 3, 2, 3); why even numbers pass; ends on the 00110 failure | 50 |
| C3 | K `check-parity-3fbe` | | Check | 51 |
| 16 | K `parity-on-every-row-and-every-column` | 20 | Takes up 00110; builds the grid with every row and column count; shows a pair in one row caught by two columns | 52 |
| 17 | K `what-2d-parity-catches-and-what-it-misses` | 21 | Payoff (locate at the crossing) and limit (rectangle), counts on the four panels | 53 |
| 18 | N `m2-b3` | 22, 23 | Class activity B3, solved with the counts | 84 |
| 19 | K `rotate-a-codeword-still-a-codeword` | 24 | Cyclic codes and CRC; says plainly that rotation names the family and the skill is division | 55 |
| 20 | K `make-the-codeword-divide-exactly` | 25 | The CRC idea, starting from a decimal case (1000 − 6 = 994 divides by 7), then mod 2 | 56 |
| 21 | K `1001-divided-by-1011-step-by-step` | 26 | Kept: every window, XOR and bring-down | 57 |
| 22 | K `zero-syndrome-or-not` | 27 | Both receiver divisions printed row by row (000 and 011) | 59 |
| C4 | K `check-mod-2-division-6b9f` | | Check | 60 |
| 23 | N `m2-b4` | 28, 29 | Class activity B4, the full division; the CRC machine's "watch" mode can sit here, its other modes go to Practice | 58, 86 |
| 24 | K `bits-as-a-polynomial` | 30 | Polynomials, introduced because the generator rules are written in them | 62 |
| 25 | K `the-generators-in-real-use` | 31 | Standard generators; why the rightmost bit must be 1 | 63 |
| 26 | K `which-errors-a-generator-always-catches` | 32 | Performance rules with their reasons (x = 1 counts the terms); L is slide 2's burst length | 64 |
| 27 | K `evaluating-crc-32` | 33 | Kept | 65 |
| 28 | N `m2-b5` | 34, 35 | Class activity B5, solved | 88 |
| C5 | N `m2-check-generator` | | Check, replacing 66 (a duplicate of book Q3-15) | 66 |
| 29 | K `add-it-all-up-send-the-complement` | 36 | Kept; adds why the complement, and when the checksum is all 0s (Q3-17) | 67 |
| 30 | K `the-16-bit-algorithm` | 37 | The professor's flowchart, run on his 16-bit items with each sum printed (0xE022, 0xE2DE, 0x1D1CC, fold 0xD1CD, checksum 0x2E32) | 68 |
| 31 | K `16-bit-checksum-at-sender-and-receiver` | 38 | Receiver cases a, b, c with the sums; why (c) cancels | 69 |
| 32 | N `m2-b6` | 39, 40 | Class activity B6; contrasts the checksum with CRC (position matters) | 89, 94 |
| C6 | K `check-checksum-fe71` | | Check | 70 |
| 33 | K `fix-it-without-asking-again` | 41 | FEC, picking up "detection means a resend" from slide 6 | 71 |
| 34 | K `d-min-2t-1` | 42 | Territories, the same picture as slide 10 | 72 |
| 35 | K `how-many-parity-bits` | 43 | m = 7 worked (r = 3 fails 8 ≥ 11, r = 4 passes 16 ≥ 12), then the table | 74 |
| 36 | K `parity-bits-at-1-2-4-8` | 44 | Coverage; links back to the 2D parity crossing | 75 |
| 37 | K `the-sender-1001101` | 45 | Kept | 76 |
| 38 | K `the-receiver-find-and-fix-the-bad-bit` | 46 | Counts added (P1 three, P2 three, P4 one, P8 two), syndrome 7; two errors fix the wrong bit | 77 |
| C7 | K `check-hamming-syndrome-d769` | | Check | 79 |
| 39 | N `m2-b7` | 47, 48 | Class activity B7, solved | 91 |
| 40 | K `five-tools-one-job` | 49 | Comparison table; the chain retold; where each method is used | 93 |

Totals: 40 slides plus 7 checks (47) for 49 pages, against 62 now. The platform's Practice launcher stays.

## 3. Cut, moved, retired
- Cut: checks 43, 54, 61 (uses an untaught fact), 73, 94; check 66 replaced.
- Moved to Practice: the 6 drills, the 7 activity fill-ins (already Practice items), the CRC machine's "you do it" and receiver modes, the Hamming sandbox.
- Retired ids: `the-crc-division-machine`, `encode-corrupt-correct`, `a-tiny-code-c-3-2`, the five cut checks, `check-burst-probability-df44`, and the 13 `Practice ·` slide ids (`test_migrate.py` confirms saved progress drops cleanly).

## 4. Figure work
All slides use the pieces shown in `demo/parity-slides.html` where they fit (section headings, example cards, why boxes, notes, activity boxes, `FIGK.bitGrid`, formula rows, Remember, the marker), varied per slide.

C(3, 2) with all 8 patterns (7); "1s received" column (15); counts beside rows and under columns, and the two-flip case (16, 17); decimal division beside the XOR table (20); printed divisions (22, 23); 16-bit sums (30); received bit values on the coverage strips (38); activity slides use the professor's layout (4, 12, 18, 23, 28, 32, 39). All other figures stay.

## 5. Gates
Baseline for comparison: A1 on the current Module 2, `06-verify/teaching/ch3-m2/A1-report.md` (81 findings: 1 high, 31 medium, 49 low; 35 implied meaning, 25 undefined terms), and `tests/test_teaching.py` (8 extra slides without a reason, 6 out of order, 16 pointing at "the slide", 27 slides with numbers only in widgets).

- Automated T1 to T6 clean (T7 warnings reviewed).
- A1 read-through: no high-severity findings, two models.
- A2 mastery: all 7 activities and 21 book items correct with slide citations; at least 95% on 15 generated items. Watch Q3-17, P3-4, P3-5, Q3-12.
- A3 flow: the 8 chain sentences recovered; deletable slides cut or defended.
- Existing: recompute every number (2D parity and Hamming receiver counts checked in Python on 2026-12-13), blind re-solve of new checks, widget tests on changed figures.

## 6. Effort
After Phase 1: one wave for the plan and draft (author, figure builder), one for the three agent gates, one for fixes, one for re-run and ship: about four waves of 3 to 4 agents. About 28 slides change in text, 12 stay nearly as they are, 10 figures change.
