# Proposed changes to the skill and the chapter brief (not applied)

Text to apply once Asim approves. Files: `02-skills/course-lesson-slides/SKILL.md` and `04-source/docs/BRIEF-NEW-CHAPTER.md`. Each change quotes the passage to replace. The method is `TEACHING-METHOD.md`; the platform parts are in `TEACHING-SYSTEM.md`. None of these changes adds a per-slide structure.

---

## A. `SKILL.md`

### A1. Opening
Replace:
> Two things matter more than anything else: **nothing from the material is missing or wrong**, and **the interactives actually teach**.

With:
> Three things matter more than anything else: **nothing from the material is missing or wrong**; **the deck reads like the lecture slides of a good book**, continuous prose and figures in one voice, each slide picking up where the last left off, so that a student with no prior context reaches full mastery from it alone; and **the interactives actually teach**. A deck that reads like notes (rules stated, answers shown without working, no reasons, ideas not linked) fails, however complete it is. The method is `04-source/design/teaching/TEACHING-METHOD.md`.

### A2. Step 0, "Big material"
After "each editing only its own module file." insert:
> The author owns the module's plan and **all** its slide text, so the story has one owner; figure builders work from the author's notes and never write slide text. Never split one module's text across agents by figure, slide or sentence.

### A3. Step 2, replace the numbered plan list (items 1 to 5)
With:
> 1. **Concept map.** Every concept in the material, in its order, nothing skipped or merged away: its professor pages, prerequisites (including earlier chapters), where it is used later, its example values, and the misconceptions it invites.
> 2. **The causal chain.** The module in 5 to 10 sentences joined by *so*, *but*, *because*: the story the slides will tell.
> 3. **Page map.** Every professor page to the slide or slides that teach it, or cut with a reason, in his order. Slide boundaries follow the content: one slide may cover several pages and one page may span several slides. The map is hidden coverage data; no slide shows a page reference or points to a page instead of explaining. His class activities stay where he puts them.
> 4. **Slide outline.** One line per slide on what it does for the story. Slides take whatever shape the story needs: posing a problem the next slides answer, one step of a long example, a contrast of two methods, a class activity, a payoff. There is no fixed structure per slide. A slide with no professor page needs a reason.
> 5. **Assessment map.** Every class activity, book question and likely exam item mapped to the slides that teach what it needs; gaps are fixed in the plan.
> 6. **Centerpiece.** One model built for this material, usually on the hardest or most-examined idea.
>
> **Across the run of slides that teaches an idea**, a beginner gets: a reason to care before the mechanism, the professor's concrete case before the general rule, every value that produces a result visible, the reason the rule holds, the misconception where it actually arises, and the link onward. How these fall onto slides is the author's choice. The deck is all he has: never explain by pointing at the professor's slide.
>
> Write the plan file (`plan/<module>.plan.json`, format in `TEACHING-SYSTEM.md` section 2) and get the lead's approval before drafting.

### A4. Step 3, "Questions live in exactly three places"
Replace the first two bullets with:
> - **Quick checks**, after the idea they test, aimed at a real trap, using only ideas already taught: 4 options, `why`, a `whyNot` for every wrong option, a hint. No cadence: a check is there because it helps, not to fill a rhythm. A check that duplicates a Practice item is filler.
> - **The Practice pages**: book questions, class activities to attempt alone, and drills that generate fresh problems (new and rebuilt modules have no `Practice ·` slides).

### A5. Step 3, figures: add after "Words on the figure"
> - **The figure shows the working** where there is working: counts beside rows and under columns, the failing check marked where it fails, carries written.

### A6. Step 5, class activities: first sentence
Replace "gets a **labelled worked solution on its teaching slide** and a **Practice item** the student can attempt alone." with:
> appears where the professor places it, at the sub-concept it exercises, as a labelled worked solution, and as a **Practice item** the student can attempt alone.

### A7. Step 6, add after the first paragraph
> **Verify the teaching, at the level of the module.** Three fresh agents, packets from `tools/gate_packets.py` (`TEACHING-SYSTEM.md` section 4):
> - **No-context read-through**: reads the module export as someone who never studied the subject; reports every point it got lost, every term before its definition, every result without working, every figure it could not read, and every place it stopped reading like a well-told chapter. No high-severity finding may remain.
> - **Mastery test**: answers every class activity, book question and 10 to 20 likely exam items from the export alone, citing slides; every failure is traced to the slide that should have taught it. 100% on activities and book items.
> - **Flow check**: retells the causal chain from titles and the first and last sentences of slides, marks seams, and lists slides whose deletion would lose nothing.
> Automated `tests/test_teaching.py` keeps only objective checks: professor page coverage and order, extra slides without a reason, explanations that point at the professor's slide, prerequisites used before taught, every exam item taught somewhere.

### A8. Lessons learned, add at the top
> - **Notes, not teaching (ICS 343, 2026-12-13).** Asim said the decks read like notes: rules with no meaning, slides that only fill a pattern, broken flow, ideas not linked. In Ch3 Module 2, 21 of 62 slides were filler and the 2D parity slide gave the column row with no counts. Cause: per-concept template generation, no narrative owner, tests that checked form only. Fix: plan the module as a causal chain with one author, write it to read like a good book's lecture slides with no fixed per-slide structure, and judge it with a read-through, a mastery test and a flow check. See `04-source/design/teaching/`.

---

## B. `BRIEF-NEW-CHAPTER.md`

### B1. Header block, add
```
METHOD      v2 (04-source/design/teaching/TEACHING-METHOD.md; plan file required)
```

### B2. Section 1, replace the six bullets under "How he learns"
> - **He reads the deck like a good book's lecture slides.** Continuous prose and figures in one voice; each slide picks up where the last left off. Not notes, not a template: slides take whatever shape the story needs.
> - **He must reach full mastery from the deck alone.** Never explain by pointing at the professor's slide, and never show page references; slide boundaries follow the content, not the PDF.
> - **Every meaning is said, never implied or referred to.** Follow `tests/teaching_agents/AUTHOR.md`, including its self-review before handing over.
> - **Across the slides that teach an idea**: why it matters before how it works, the professor's concrete case before the rule, every value behind a result visible, the reason the rule holds, the misconception where it arises, the link onward.
> - **Never shorten teaching, never pad.** Every slide carries a professor page or a written reason.

### B3. Section 2, add rule 10
> 10. **Plan before slides, one author per module.** Write `plan/<module>.plan.json` (concept map, causal chain, page map, one-line slide outline, assessment map; format in `design/teaching/TEACHING-SYSTEM.md` section 2) and wait for the lead's approval. You own all slide text in your module and write it in one pass, in order.

### B4. Section 2, rule 2: replace the first sentence
> **Questions live in two places only:** quick checks (`q/o/a/why/whyNot/hint` slides) and the Practice pages (book questions, class activities to attempt, drills). A v2 module has no `Practice ·` slides.

### B5. Section 5.3, add rows to the fields table
> | `pages` | professor pages the slide teaches, e.g. `[28, 29]`; hidden coverage data, never shown, and a page may also appear on several slides |
> | `teaches`, `uses` | concept ids from the plan; the build checks nothing is used before it is taught |
> | `extraWhy` | required on a slide that carries no professor page |

### B6. Section 5.3, replace the quick-check paragraph
> Quick checks: after the idea they test, aimed at a real trap (off-by-one, swapped conventions, true-but-irrelevant), using only ideas already taught; no fixed cadence. A check that duplicates a Practice item fails `test_teaching.py`. Drills go to the Practice pages.

### B7. Section 5.7, item 1
Replace "**On its teaching slide**, the activity with its labelled worked solution (the label as on his slide, his figure and values)." with:
> **Where the professor places it**, at the sub-concept it exercises: the activity with its labelled worked solution (the label as on his slide, his figure and values).

### B8. Section 7, add after item 3
> 4. **Teaching checks.** `python -P tests/test_teaching.py <course> --only <ch>` must pass (page coverage and order, extra slides with reasons, no explaining by pointing at the professor's slide, prerequisites before use, every exam item taught).
> 5. **Teaching gates.** `python tools/gate_packets.py <course> <ch> <module>`; give each packet to a separate fresh agent: no-context read-through, mastery test, flow check (`design/teaching/TEACHING-SYSTEM.md` section 4). If you cannot spawn agents, hand the packets back and say the gates are pending. Results go to `06-verify/teaching/<ch>-<module>/`.

### B9. Section 9, add
> 10. Plan: the causal chain, the page map, and every slide with no professor page with its reason.
> 11. Teaching gates: `test_teaching.py` output; read-through findings by severity and fixes; mastery scores with each failure, its traced slide and the fix; the flow retelling, seams found, and slides cut after the delete-test.
