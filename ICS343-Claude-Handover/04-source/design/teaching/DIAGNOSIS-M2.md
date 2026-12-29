# Diagnosis: Ch3 Module 2 (error detection and correction) against the research

Inputs: the professor's PDF `01-course-files/chapter-slides/261-Ch03-Module2_Error_Detection_Correction_1.pdf` (49 pages, read with `pdftotext -layout`), and the deck's Module 2 as exported in `08-publish/ics343-ch3.md` (section 3.2, slides 34 to 95 of 234, source `04-source/ch3/parts/m2.js`). Findings refer to `RESEARCH.md` (F1 to F10). Counts are by hand from the export; where a count is a judgment it says so.

## 1. The numbers

### The professor's 49 pages
| Kind | Pages | Count |
|---|---|---|
| Title, roadmap, end | 1, 2, 49 | 3 |
| Class activity questions | 5, 15, 22, 28, 34, 39, 47 (B1 to B7) | 7 |
| Class activity solutions | 6, 16, 23, 29, 35, 40, 48 | 7 |
| Teaching pages | 3, 4, 7 to 14, 17 to 21, 24 to 27, 30 to 33, 36 to 38, 41 to 46 | 32 |

### The deck's 62 slides
| Kind | Slides | Count |
|---|---|---|
| Teaching slides mapped one-to-one to a professor teaching page | 35, 36, 38 to 42, 44 to 46, 48 to 50, 52, 53, 55 to 57, 59, 62 to 65, 67 to 69, 71, 72, 74 to 77 | 32 |
| Opener and wrap-up (pages 2 and 49) | 34, 93 | 2 |
| Teaching-slide sandboxes with no professor page | 58 (CRC division machine, 3 modes), 78 (encode, corrupt, correct) | 2 |
| Quick checks | 37, 43, 47, 51, 54, 60, 61, 66, 70, 73, 79, 94 | 12 |
| `Practice ·` slides at the end of the module | 80 to 92 (7 class-activity fill-ins, 6 random drills) | 13 |
| Practice launcher | 95 | 1 |

The structure is the template made visible: every professor teaching page became exactly one slide (32 for 32), then a check was inserted every 3 to 5 slides because the brief says so, then every class activity was moved to the end as a fill-in and paired with a drill, then a launcher was added. **26 of 62 slides (42%) are not teaching.** The deck is 13 slides longer than the professor's 49 pages while teaching nothing the professor did not.

### Filler versus teaching (judgment, criteria stated)
A slide counts as **filler** if removing it would lose nothing a student needs, because the same item exists elsewhere or because it only restates the previous slide.

| Class | Count | Slides and reason |
|---|---|---|
| Teaching (keep, but most need rewriting, see section 2) | 34 | the 32 page-mapped slides plus 34 and 93 |
| Checks that verify a real trap or skill | 7 | 37 (burst length is not the flip count), 47 (d_min of a linear code), 51 (two errors pass parity), 60 (only the leftmost bit decides), 70 (wrap then complement), 79 (syndrome to position), 61 (keep the idea but it uses an untaught fact, see 2.6) |
| Filler checks | 5 | 43 (is 101 in the table: lookup only), 54 (repeats slide 53's Remember line word for word), 66 (the same generator 1100101 as book Q3-15, already in Practice), 73 (solve 2t + 1 = 5, a one-step substitution right after the formula), 94 (the B6 swap idea a third time, after slide 89 and Q3-16) |
| Filler practice slides | 13 | 80 to 92: the 7 class activities are already Practice items (P3-3, P3-6, P3-9, P3-10, P3-8, Q3-16, CA3-B7), so each activity exists three times (practice slide, Practice page, KEY mark); the 6 drills duplicate what Practice pages are for |
| Filler sandboxes | 2 | 58 and 78 are tools for doing, which the skill itself says belong in Practice |
| Navigation | 1 | 95 |

**Result: 34 teaching, 7 useful checks, 21 filler (34%).** Removing the filler gives 41 slides, against 49 professor pages.

### How well the 32 page-mapped teaching slides teach (judgment, read slide by slide)
| Property (research finding) | Has it | Partly | Missing |
|---|---|---|---|
| Opens with the problem the idea solves (F4) | 9 | 5 | 18 |
| Complete worked example with every intermediate value in the text (F1) | 9 (35, 36, 42, 44, 49, 57, 65, 67, 76) | 10 (38, 45, 46, 50, 52, 59, 62, 69, 74, 77) | 13 (39, 40, 41, 48, 53, 55, 56, 63, 64, 68, 71, 72, 75) |
| States the reason the rule holds (F6) | 12 | 8 | 12 |

These are read per slide only to locate gaps in the current deck; the method judges teaching across the sequence of slides, not by a per-slide checklist. Misconceptions and links are judged at module level (section 2.4) and by the read-through and flow gates.

Other measured facts:
- **Class activities solved where they are taught: 0 of 7.** The skill requires "a labelled worked solution on its teaching slide"; none of B1 to B7 has one in the slide text. B1's answers appear only in a widget description on slide 36; B4's only as a preset in the CRC machine. Each activity first appears at the end of the module: B1 is taught on slide 36 and first practised on slide 80 (44 slides later); B2 on slides 40 to 46, practised on 82; B7 taught on 74, practised on 91.
- **References to "the slide" that a reader without the professor's PDF cannot see: 21** ("the slide's", "on the slide", "the slides" in student-facing text, not counting Source lines). Example, slide 38: "On the slide the sender has the data 10100000000101010, computes the redundant bits 1011101". The student is never told how those bits are computed.
- **Teaching content that exists only inside a widget description** (so a reader of the text, or the tutor, has it but the slide prose does not): slide 39 (the 8 and 28 placement counts that the professor's page 8 prints), slide 40 (the only worked example, k = 8, r = 2), slide 48 (the C(5, 4) table), slide 53 (all four 2D parity cases).
- **Remember lines: 36.** About 24 restate the slide's rule or procedure (for example slide 52: "The sender adds a parity bit to every row, then a row of parity bits under every column. The receiver re-checks every row and every column."). About 12 carry an insight, a consequence or a trap (for example slide 35: "its length runs from the first corrupted bit to the last, counting the good bits in between"). Judgment.

## 2. Where the deck fails, by failure type

### 2.1 Rule before example (F1, F5)
- **Block codes (40 to 42).** Slide 40 gives k, r, n, 2^k valid and 2^n − 2^k invalid in symbols; slide 41 gives the detection conditions in prose; the concrete code C(3, 2) arrives only on slide 42. The professor's order (pages 9, 10, 11) is the cause, but nothing stops the deck from opening page 9's slide with page 11's table: "4 datawords, 4 codewords, 8 possible 3-bit patterns, so 4 are invalid", and then generalising.
- **CRC idea (56).** One paragraph introduces mod-2 arithmetic, appending r zeros, dividing, replacing the zeros with the remainder, and the claim that "adding the remainder is the same as subtracting it, so the result divides exactly". No example; the box labelled "Worked example" contains the receiver's rule, not an example. The concrete rung (a decimal case: 1000 leaves remainder 6 when divided by 7, so 1000 − 6 = 994 divides exactly) is missing.
- **16-bit checksum (68 before 69).** The flowchart in Left(Sum) and Right(Sum) terms comes before any 16-bit addition; the hex additions themselves (0x3456 + 0xABCC = 0xE022 and so on) are never printed in the text.
- **Hamming sizing (74).** The inequality 2^r ≥ m + r + 1 and a seven-row table; no single worked instance (m = 7: r = 3 gives 8 ≥ 11, false; r = 4 gives 16 ≥ 12, true).
- **CRC performance (64).** Four rules, no example on the slide; the professor's own worked activity B5 is moved to slide 88.

### 2.2 Worked examples with the counts missing (F1): Asim's case and its siblings
- **2D parity (52), the case Asim reported.** The step player says "the rows have 5, 5, 4 and 3 ones" but then "The column-parity row is 01010101" with no column counts. The column counts are 2, 3, 2, 3, 2, 1, 4, 3 (verified), which is the whole reason the row is 01010101. The why (a pair of errors in one row cancels in that row but shows up in two columns) is not on the slide at all; the payoff (one error is located where the failing row and column cross) is on the next slide.
- **Hamming receiver (77).** "They hold an odd number of 1s, so P1 fails" for each check, without the bits. The values are P1: 1, 1, 0, 0, 0, 1 (three 1s); P2: 0, 1, 1, 0, 0, 1 (three); P4: 0, 0, 1, 0 (one); P8: 1, 0, 0, 1 (two). The sender slide 76 does list the bits and counts, so the two halves of one example are taught at different standards.
- **CRC decoder (59).** "The division now ends with syndrome 011": the rows of the division of 1000110 are not shown.
- **d_min of C(3, 2) (45).** "The C(3, 2) code has d_min = 2" without the six pairwise distances (all equal 2).
- **Detection versus correction (39).** The professor prints "1 error in 8 bits: 8 cases; 2 errors: 28 cases"; the slide text says only "the number of possibilities grows fast".

### 2.3 Rules with no reason (F6)
- **Parity catches odd and misses even (50).** Stated as the Remember line; the reason (each flip changes the count of 1s by exactly one, so an even number of flips restores even parity) is not on the slide. Only the hint of check 51 gestures at it.
- **Generator rules (63, 64).** "Rightmost bit must be 1", "divisible by x + 1 exactly when it has an even number of terms": no reason. One sentence each would do: a single-bit error is the polynomial x^i, and a generator with more than one term and an x^0 term cannot divide x^i; substituting x = 1 into a polynomial counts its terms mod 2, so it is 0 exactly when the number of terms is even.
- **Cyclic codes (55).** Defines rotation and shows one rotation, but never tells the student that the rotation property is not used in any computation in the course: what matters is that CRC belongs to this family. A no-context reader will try to use rotation and get lost.

### 2.4 Missing links between ideas (F7, F8)
- **Burst errors (35, 36) are never connected to CRC's burst guarantees (64)**, although that is why burst length was defined. The L in "L ≤ r" is the same L, and the deck never says so.
- **d_min (45) is never connected to the parity code (48 to 50).** C(5, 4) is a linear code whose lightest non-zero codeword (00011) has two 1s, so d_min = 2, so by d_min = s + 1 it detects one error. That is the reason parity detects single errors; the deck teaches the two halves 3 slides apart without joining them.
- **2D parity's locating idea (53) is never connected to the Hamming code (75 to 77)**, which locates with the same idea (each position sits at a unique crossing of checks).
- **Polynomials (62) are introduced without saying why**: the generator rules on the next two slides are stated in polynomial terms, which is the only reason the student needs them.
- **The checksum's blind spot (69) is joined to CRC's position sensitivity only in Practice slides 89 and 94**, not on a teaching slide.
- **Slides rarely pick up where the previous one left off**; most start fresh with a definition. The opener lists topic names ("block codes and Hamming distance, simple and 2D parity, CRC...") that the student does not know yet: a table of contents, not an advance organizer.

### 2.5 Broken order versus the professor (F7, F8)
- The professor places each class activity directly after the pages it practises (B1 after page 4, B2 after 14, B3 after 21, B4 after 27, B5 after 33, B6 after 38, B7 after 46). The deck moves all seven to slides 80 to 92, after the whole module. This follows the brief ("drills at the end of their section"), and it breaks the professor's rhythm of teach, then apply.
- Everything else follows the professor's order, which is right. The failure is not the order of topics but the missing links between them.

### 2.6 Checks that test what was not taught (F8)
- **Check 61 (syndrome).** Its explanation relies on "mod-2 division is linear: the syndrome only depends on which bits flipped". No slide teaches linearity of division. A no-context student can only guess.
- **Check 66** is book question Q3-15 with the same generator: it tests nothing new and pre-empts the Practice item.

### 2.7 Figures without explanation (F10)
- **Redundancy (38)** shows the professor's figure with redundant bits 1011101 that come from a computation never explained; the student cannot verify the "relationship" the slide claims is the whole point.
- **Two-dimensional parity (53)** is four static panels whose explanation is in the widget note, not next to the panels; the failing row and column counts are not printed on the figure.
- **Block coding (40)**: the only numbers are inside the model.

### 2.8 Remember lines that summarise instead of teach (F6, F9)
About two thirds repeat the slide's rule or procedure. The Remember line is the sentence Asim will memorise, so it should hold the insight: the reason, the consequence or the trap. Compare slide 52's procedure summary with an insight version: "Two errors in one row cancel in that row's parity but fail two column checks; a single error fails one row and one column, and the bad bit sits where they cross."

## 3. What the deck does well (keep it)
- Professor's values and figures are kept everywhere; the topic order matches the professor.
- Several slides are already the target standard: 57 (CRC division, every window, every XOR, every bring-down), 76 (Hamming sender, bits and counts per check), 67 (4-bit checksum, every wrap), 35 (burst length with the arithmetic), 36 (the car horn analogy, then the formula, then two numbers), 72 (the territories argument for 2t + 1), 74 (why 2^r ≥ m + r + 1, from counting syndrome values).
- The wrap-up table (93) is a good comparative organizer.
- The why-nots on checks are strong.

## 4. Root causes in the system (why the deck came out this way)
1. **Generated per concept from a template** (idea, model, check, practice), so slide count follows the template, not the teaching need. The brief's "one check every 3 to 5 teaching slides" and "drills on `Practice ·` slides at the end of their section" are both template rules.
2. **No owner of the narrative.** Work was split by module, figure and sentence; nobody was asked to write the causal chain, so no slide ends with a bridge and links like d_min to parity were never made.
3. **The checks enforce form, never teaching.** Tests check controls, heights, wording, em dashes, sources. Nothing checks that a slide has a problem, a complete worked example, a reason, or that a check only uses taught ideas. The 2D parity slide passes every test.
4. **"Stay close to the professor's slides" was read as "one slide per page, the page's bullets as text"**, which inherits the professor's compression (he speaks the missing steps in class; the deck has no voice).
5. **Verification is about answer keys, not understanding.** The blind re-solve checks that keys are right; nobody checks that a reader with no context can follow the slides to those answers.
