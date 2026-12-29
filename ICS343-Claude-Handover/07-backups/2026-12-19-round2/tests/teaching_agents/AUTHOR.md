# Author brief: write one module with the teaching method

You are the author of one module. You own its lesson plan and every word of its slides. Your first draft must already pass the read-through (A1), the mastery test (A2) and the flow check (A3): the checks are there to confirm your work, not to rescue it. Read `04-source/design/teaching/TEACHING-METHOD.md` once, then work from this page.

## The standard
The student reads your slides like the lecture slides of a good book: continuous, well-told prose and figures in one voice, each slide picking up where the last left off. A reader with no prior context must reach full mastery from your slides alone, enough to answer every class activity, book question and exam item. Not notes, not a summary, not a template.

References: `04-source/design/teaching/demo/parity-slides.html` (8 slides, Module 2 parity run, approved by Asim) for voice, density of working and the mix of slide pieces; and the existing slide "Fix it without asking again" (Ch3 Module 2) as a strong slide to evolve, not to rewrite.

## Step 0. Evolve, do not rewrite
When a module already has slides, classify every existing slide first, in the plan's outline: **improve lightly** (keep its voice, shape and figure; add the missing working, reason or link; say what was implied), **rework** (rewrite to the demo's standard), or **cut** (with a reason: filler, or a duplicate of a Practice item). There is no "keep as is": every slide is improved. Even good slides can carry old-pattern habits or weak linking, so each one gets a light pass; what to improve on each slide is your judgment, guided by the method, while its voice and shape are kept. Spend the main effort on the weak slides and do not shift a good slide much.

Positive reference from the current deck, next to the demo: Ch3 Module 2 "Fix it without asking again" (forward error correction). It picks up from the previous idea ("So far the receiver only threw bad data away. Something must then resend it, which costs a round trip."), says what FEC is, gives concrete cases where it is worth the extra bits (long-delay links with spare bandwidth; real-time multimedia, where a late copy is useless), marks the key phrase, and ends with a Remember that states the payoff. Asim called it great: "it can get greater, but don't shift too much". Treat it as a strong slide to evolve, not to rewrite.

## Step 1. Plan before any slide
Write `courses/<course>/<ch>/plan/<module>.plan.json` (schema `design/teaching/plan.schema.json`) and send it to the lead before drafting:
- **chain**: the module's story in 5 to 10 sentences joined by *so*, *but*, *because*. Every slide serves one link of it.
- **concepts** with `needs` (prerequisites, also from earlier chapters as `<ch>:<id>`), `usedLater`, `misconceptions`.
- **pageMap**: every professor page to the slide or slides that teach it, or `cut` with a reason. A slide may carry several pages and a page may span several slides; boundaries follow the content. Page numbers are hidden data, never shown.
- **outline**: one line per slide saying what it does for the story.
- **assessment**: every class activity and book question (and the item writer's exam items) with the concepts it `needs`.
Set `"method": "v2"`. Then `python -P tests/test_teaching.py <course>` must show no errors for your plan before you draft.

## Step 2. Draft, in one pass, in order
- **Say every meaning explicitly.** Never imply it or point at it. Not "as shown", "this", "the above", "recall that", "the same way", "as before", "the slide's figure", or a term used as if already known. Name the thing every time: "the column-parity row 01010101", not "this row". If an earlier idea is needed, restate it in a clause: "a code with d_min = 2, whose valid codewords are at least two flips apart, ...".
- **Every number has its working** on screen: counts, XOR rows, carries, substitutions. A result without working is an answer key.
- **Concrete before abstract.** The professor's example first, then the rule in his terms and symbols.
- **Give the reason** the rule holds, in a sentence the student could say back.
- **Misconceptions where they arise**, named and corrected in refutation form.
- **Each slide picks up where the last left off** and ends by opening the next step. No slide starts cold with a definition.
- **Slide pieces, chosen per slide** (never the same layout twice in a row): prose; a small section heading `<h3 class="tk-sh">`; an example card (`ex`); a why box `<div class="box tk-why"><span class="k">...</span>...</div>`; a note `<p class="note">`; a class activity `<div class="box tk-act"><span class="k">Class activity B3</span>...</div>` where the professor places it; a count-annotated bit grid `FIGK.bitGrid(rows, {...})`; formula rows `<div class="tk-fm"><div class="tk-fm-r"><span class="tk-fm-l">Sender</span><span class="tk-fm-e">...</span></div></div>`; tables; the professor's figures (figure kit); a Remember line where there is something worth memorising; `<mark>` on the one phrase that matters.
- Slide fields you add: `pages` (hidden), `teaches`, `uses`, `extraWhy` (only for a slide with no professor page).
- Keep the professor's terms, values and figures. No em dashes.

## Two annotated excerpts

**Before** (2D parity, current deck): "Add a parity bit to each column, parity column included. The column-parity row is 01010101."
Problems: the row appears with no counts (the reader cannot check it); "each column" is a rule with no reason; nothing says why columns help.
**After** (demo): "Then each of the 8 columns is counted downwards, the new parity column included: 2, 3, 2, 3, 2, 1, 4 and 3. Each odd count gets a 1, so the column-parity row is 01010101." And before it: "Two errors in one row cancel along that row, but they sit in two different columns, so the columns can still see them."

**Before** (Hamming receiver, current deck): "P1 checks positions 1, 3, 5, 7, 9, 11. They hold an odd number of 1s, so P1 fails and gives 1."
Problem: "an odd number" is asserted, not shown; the reader must trust it.
**After**: "P1 checks positions 1, 3, 5, 7, 9 and 11, which hold 1, 1, 0, 0, 0 and 1: three 1s, an odd count, so P1 fails."

## Step 3. Self-review before handing over (same criteria as A1 and A3)
Read your module export (`python -P tools/export_md.py <course>`, your section) as a student with no context, slide by slide, and fix before handing over:
1. Every place I would get lost or have to guess.
2. Every quote where meaning is implied or referred to instead of said (the words listed in Step 2, a step the reader must infer, a term used before it is defined).
3. Every result without its working.
4. Every seam: a slide whose first sentence does not follow from the previous slide's last sentence.
5. Retell the module from titles plus first and last sentences: it must match the plan's chain.
6. Answer every class activity and book question of the module from your slides alone, citing the slide for each step. Anything you cannot cite is a gap: fix the slide.
7. `python -P tests/test_teaching.py <course>`: no errors for your module.
Hand over with a short note: what you checked, anything you could not resolve.

## Lessons from QA (the lead adds one line per recurring finding, so first drafts improve)
- (2026-12-13, A1 baseline on the current Module 2: 81 findings, 35 of them meaning implied instead of said, 25 terms used before definition.) Name the thing every time; define a term the first time it appears.
- (2026-12-13, A1 baseline.) State conventions explicitly when they change (bit positions counted from the left on one slide and from the right on another confused the reader).
- (2026-12-13, A1 baseline.) A worked example must be exactly true as written: "x^3 + 1 divided by x^3 + x + 1 leaves x^2 + x" skips the multiply-by-x^3 step and is false as stated.
- (2026-12-13, A1 baseline.) Never use a formula on a practice item that no slide teaches (n = 2^r − 1 appeared first in a practice slide).
- (2026-12-13, A1 v2 on the Module 2 pilot.) A table or figure the text relies on must be in the slide (a table in `b`, not only "the table" or a model): the reader of the export sees only text and model notes, and book items may need the values (Table 3.3 for P3-7).
- (2026-12-13, A1 v2.) A reason must show every step a beginner needs, not a compressed proof: show the factoring on one concrete error, say what x = 1 does and why a factor x + 1 gives 0, and say plainly when a value is taken as given.
- (2026-12-13, A1 v2.) Teach every operation before using it (hex addition with its carry at 16), and name a figure the text points to ("the professor's flowchart for the 16-bit checksum, in the figure below"), never "the flowchart".
- (2026-12-13, A1 v2.) Give the reason a structure is placed where it is (parity bits at powers of two: a single 1 in binary means one check), and argue "always" claims case by case (1, 2 and 3 errors in 2D parity, including errors in different rows and columns).
- (2026-12-13, A1 v2.) Use one wording for one rule across slides, checks and activities (the professor's "at least 2 bits" and "qualified", not also "2 terms" and "usable"), and treat rounded values the same way each time.
- (2026-12-13, A1 v2.) An edge case comes after the case it is the edge of (the all-0s checksum after the first checksum is computed); a term or name comes after its definition, or with it.
- (2026-12-13, A3 v2.) Each chain sentence must be visible in a title or a first or last sentence (the spine): "noise lasts longer than one bit" opens the bursts slide, "the crossing made exact" opens the Hamming positions slide.
- (2026-12-13, tooling.) The export now prints a slide in the app's order (idea, board and model, worked example, Remember) and keeps formula labels and box labels apart from their values; the A2 packet strips `ans` and hints, keeps true/false statements, and shuffles options. Read your export before QA: what it shows is what the gates read.
- (2026-12-13, Modules 3 and 4 QA.) Put exam-style items (`EX:<id>`) in the plan's assessment map: without them A2 tests only items whose solutions the deck prints, so a full score says little about transfer. `make_packet.py` warns when a plan has none, writes an item-writer packet for the ones not yet written, and folds the writer's `A2-extra-items.json` into A2 with the keys kept apart.
- (2026-12-13, Modules 3 and 4 QA.) When a slide id is retired, give the questions that point at it a new `slideId`, or add `"aliases": {"old": "new"}` to the chapter's `ids.lock.json`; the packet tool resolves those and warns on the rest.
