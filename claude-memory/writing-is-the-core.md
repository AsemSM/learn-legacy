---
name: writing-is-the-core
description: The author's writing is the core: book-like story, define before use, no filler, clean readable slides, practical, slide count follows content
metadata:
  type: feedback
---

"The author writing is the most important thing in the system" (Asim, 2026-12-18). He ranks the writing problems as the most harmful in SWE 363, far above the technical slips:
- filler with no value
- slow information
- terms introduced strangely
- facts without the practical side

North star: he reads the slides like lecture slides from a good book, and a student with no context should end with full mastery. All of the below is direction that stands together; judge what helps the learner most.

**Story and voice.**
- The concept's story is the backbone: one guiding question, each idea fixing the previous one's problem, plain words before formal ones. Figures, examples and checks serve it.
- Write like a good textbook author (Head First style): concrete before abstract, each slide picking up from the last, tension and payoff, varied rhythm, a human voice, rare dry humour.
- He loves the book's flexible writing: never bullet dumps or AI-forced chunks, and no "Problem: / Fix:" labels.
- Content comes from the professor's slides (what, definitions, examples, values) and the book (explanation, order), retold in our own words. Cut any sentence with no fact, method or example.
- Revise; don't rewrite what works.

**Define before use.**
- A term or symbol is never used before the reader knows what kind of thing it is (a library? middleware? a stack? a language?) and what it does.
- Symbols are the worst case: introduce them beside the running example, and follow every formal definition at once with it worked on the example.
- Introduce each example (what it is, where it is shown) before naming its parts.
- What to memorise goes in the Remember line.

**Practical, not exam-shaped.**
- There are no "how to solve" sections. But the slides show what to compare with what, and where to look, so solving questions feels natural.
- The tutor once explained the same thing better than the slides did (2026-12-17): learn from that.

**Readable.**
- One idea per paragraph.
- Notation (paths, pairs, formulas, code) is set apart, not buried in sentences.
- Calm emphasis on the key sentence.
- Air on every slide, never a wall of text.

**Shape.**
- Slide count follows the content: 100 slides for one chapter and 25 for the next is fine. Never pad to match.
- Toolbox, not template: openers, journeys, recaps, guess-then-run, traps and so on appear only where the topic earns them.
- A concrete opener (the problem, the finished product, what you'll be able to answer), never a "map of the chapter". Any index goes at the end.
- The exam-eve review chapter is the only short layer.

**Public and standalone (120+ readers).**
- No "slide N", "the activity sheet" or "Figure 7.2" references.
- Every item that relies on a graph, table or code shows it.
- Slides stand alone.

Related: [[fix-with-mechanisms]] (prose_audit and the cold reader enforce this), [[figures-and-models]].

- **Step-by-step beats are a tool, not a slide template** (2026-12-19): good for procedures and worked examples, poor at narrative book-style teaching, which stays continuous prose. The build warns when over 35% of a chapter's slides use beats.

**Lean from the start, context first (2026-12-22):** he could not finish chapters of 58 to 86 slides; a 7% trim was not enough, and a separate 23-slide version of ch8 was. Teach no idea twice and join small details to the slide they belong to, without dropping any idea. A slide that opens with points or a table needs a short context paragraph first ("points are meaningless and would forget in a sec").
