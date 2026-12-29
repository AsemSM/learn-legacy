# The teaching method

**North star: Asim reads the slides like the lecture slides of a good book, not like information.** The deck reads as continuous, well-told prose and figures across slides: one voice, momentum, each slide picking up where the last left off, so that turning a slide feels like turning a page in a well-written chapter. The read-through and flow gates judge exactly that.

The standard: **a student with no prior context reads the deck and ends able to answer every exam question on the material.** The deck works like good lecture slides to study from: slides are linked to each other and read as one argument, not as stand-alone units. There is no fixed structure per slide; a repeated per-slide pattern would be a new template. The research (`RESEARCH.md`, F1 to F10) applies **across the sequence of slides**, and the author decides what each slide does for the story. `TEACHING-SYSTEM.md` is how the platform, agents and tests support this. Wherever this file says "the professor's deck", read "the source material" for other subjects.

---

## Part A. Principles (for the module as a whole)

**P1. The professor's material is the spine; the narrative is ours.** His topics, order, figures, labels, example values and class activities (where he places them) stay, because the exam follows them. What he says aloud and does not write (the working, the reasons, the links) is what the deck adds. Staying close to his slides means keeping his examples and order, not copying his compression.

**P2. The module is one causal chain.** Each idea exists because something before it left a problem, and it leaves something for what follows. The chain is planned before any slide is written, and the slides carry it in their prose: a reader should always know why the current slide is here.

**P3. Over the sequence, every idea gets what a beginner needs:** a reason to care before the mechanism (F4); the professor's concrete case before the general rule (F5); a worked example where every value that produces a result is visible, somewhere in the run of slides that teaches it (F1, F3); the reason the rule holds (F6); the misconception, where it actually arises in this material (F9); and its link to what comes next and where it is used later (F7, F8). How these fall onto slides is the author's choice. One slide may pose a problem that the next two answer; one may be a single step of a long example; one may contrast two methods; one may be the professor's class activity; one may only deliver a payoff.

**P3a. Slide boundaries follow the content, not the PDF.** One slide may cover several professor pages, and one professor page may be split across several slides, whatever teaches best. The page mapping exists only as hidden data for the coverage checks; slides never show "professor page N" and never point to a page instead of explaining.

**P3b. A slide is built from the deck's full vocabulary, chosen per slide.** Small section headings, prose, a worked-example block, a table, a diagram or bit grid with the counts drawn on, a formula, a note or aside, a Remember box, a class activity styled as an activity, and the marker highlighter on the phrase that matters. Each slide picks what its content needs; the mix varies from slide to slide like a well-made lecture deck, never one repeated layout. The demo `demo/parity-slides.html` shows this on Module 2's parity run.

**P3c. Every meaning is said, never implied or referred to.** No "as shown", "this", "the above", "recall that", "the same way", "the slide's figure" without stating the thing; no step the reader must infer; no term used as if already known. Name the thing each time, and restate an earlier idea in a clause when it is needed again. The read-through (A1) and the flow check (A3) quote every place where meaning is implied instead of stated, per slide.

**P3d. The author gets it right first.** The module author follows `tests/teaching_agents/AUTHOR.md` (plan first, the demo as the standard, a self-review with the A1 and A3 criteria before handing over). The gates confirm the draft; their recurring findings are added to AUTHOR.md so first drafts improve over time.

**P4. Every number has its working.** Wherever a result appears (a parity bit, a column row, a syndrome, a probability), the values that produce it are on screen. A result without working is an answer key, not teaching.

**P5. The deck is all the student has.** Nothing is explained by pointing at the professor's slide ("as the slide shows"); figures carry their labels, counts and the annotation that matters on themselves (F10).

**P6. Every slide earns its place.** It carries a professor page, or a no-context reader needs a step the professor did not write. Nothing is added to fill a pattern: no checks on a cadence, no practice slide for an item that is already a Practice page, no sandbox on a teaching slide.

**P7. Checks verify, they never replace teaching.** A check sits where it helps, after the idea it tests, aims at a real trap, and uses only ideas already taught.

**P8. The test of the material is a real novice reading** (F9). The module is done when a reader with no context reads it as one well-told chapter, follows it without getting lost, and can then solve the professor's activities, the book's questions and likely exam items from it. Where the reader gets lost, the slides are wrong.

---

## Part B. Process: how a module is made

One author owns the module's narrative and all its text (`TEACHING-SYSTEM.md`, section 2).

1. **Read the source completely.** Every page, rendered where it is image-heavy; every example and its values; every activity; the book's questions; past exams; errors in the professor's slides (ERRATA).
2. **Plan the module** (`plan/<module>.plan.json`; no slides before the lead approves it):
   - **Concept map:** each concept, its professor pages, its prerequisites (including earlier chapters), where it is used later, its example values, and the misconceptions it invites.
   - **The causal chain:** the module in 5 to 10 sentences joined by *so*, *but*, *because*.
   - **Page map:** every professor page to the slide or slides that teach it (a page may span several slides, a slide may span several pages), or cut with a reason, in his order. It is hidden coverage data, not a one-slide-per-page rule.
   - **Slide outline:** for each slide, one line on what it does for the story, and a reason for any slide that carries no professor page.
   - **Assessment map:** every class activity, book question and likely exam item, mapped to the slides that teach what it needs. A gap is fixed in the plan.
3. **Draft** all slides of the module in one pass, in order, so the voice and links are continuous. Extra slides beyond the professor's pages are justified only by a missing prerequisite, a step he does aloud that does not fit one slide, or the module's opening and close.
4. **Figures** follow `design/visuals/VISUAL-LANGUAGE.md`, built on his drawings, and show the working on themselves.
5. **Quality gates.** The module-level judgment comes from three agent gates: the **no-context read-through**, the **mastery test** and the **flow check**. A few objective automated checks back them up (coverage and order of his pages, unexplained extra slides, references to unseen slides, prerequisites used before taught, exam items taught somewhere). The existing number, key and widget verification stays.
6. **Fix where the gate traced the failure** and re-run that gate.

---

## Part C. Example: the 2D parity sequence in Ch3 Module 2

The current slide gives the rule, then a finished table: row counts, but the column row 01010101 with no column counts and no reason; the payoff is on the next slide. Taught as a sequence instead:
- The previous slide (five parity scenarios) ends on its own weakness: 00110 had two flips, passed the check and delivered a wrong dataword.
- The 2D parity slide picks up that problem, builds the professor's four 7-bit units with every count visible (rows 5, 5, 4, 3 give parities 1, 1, 0, 1; columns, parity column included, 2, 3, 2, 3, 2, 1, 4, 3 give 01010101), and shows why it helps: flip two bits of one row and the row still passes, but each flip fails its own column.
- The next slide delivers the payoff and the limit with the professor's four cases: one error fails one row and one column and is located where they cross; four errors at rectangle corners cancel everywhere.
- That locating idea is picked up again when the Hamming code places its parity bits.
No slide in this run has the same shape as the others; together they give the problem, the worked case, the reason, the payoff, the limit and the link.

---

## Part D. Other subjects

The principles are subject-neutral; only the form of the working changes: trace tables for algorithms, intermediate result tables for databases, justified derivation steps (and a minimal non-example) for mathematics, program state after each step for labs, a case followed through cause and effect for theory courses.
