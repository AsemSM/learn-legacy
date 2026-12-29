# SWE 363 deck: honest retrospective

Written 2026-12-18. These are observations to discuss, not decisions.

## What worked

- **Live panels that run real code.** Seeing the actual output, and the 404 vs 200+null lesson, taught things the book got wrong. Running every answer key caught real book errors (BOOK-ERRATA.md).
- **The booklet format.** Practising on one app with screen, code, sequence and database views matched the exam's Part 1.
- **Options that bite.** Once fixed, the wrong options came from real mistakes, and miss reasons named the mistake.
- **The tutor.** It explained better than the slides did: it said what the question gives you, then gave numbered steps.
- **Fast formats.** The 10-minute Chapter 1 and the 5-minute Chapter 8 summary were what you actually used under time pressure.

## What did not work

1. **Concepts used before they were introduced.** Terms appeared with no word on what kind of thing they are (middleware, library, stack, language). This was your most repeated complaint and the biggest content flaw.
2. **Slides gave facts, not methods.** They never said "compare this with that, look here". The tutor did. A no-context reader could not work out how to answer.
3. **Too long for how you study.** You study in bursts before exams. Chapters ran 38 to 54 slides plus 25 questions each. When time ran out, you needed a one-screen summary, and the deck had no such layer except the review chapter.
4. **The difficulty was never calibrated.** The reviewer agent scored 50/50 on Mock 1. That shows the keys are right, not that the mock matches the real exam's difficulty or trickiness.
5. **Design churn.** Dark glass took 4 or more rounds. One shipped change turned the top bar solid black. The hours there were hours not spent on content.
6. **Process failures on my side:**
   - The figure test silently checked a different course (ics343) for SWE 363 for days.
   - Shipping before everything was verified put a visible bug in front of you.
   - Agents left background tasks running, such as the stuck Job Portal helper.
   - Briefs named things the book does not use (jwt.sign/Bearer).

## Options for the next course (to decide together)

- **Every concept opens the same way:** what kind of thing it is, one plain line, then the story.
- **Teaching slides carry the method:** what the exam gives you, what to compare with what, and where to look.
- **Two layers per chapter:** a 5 to 10 minute core (the facts to memorise and the traps) and the full story for deep study.
- **Calibrate mocks** against a past paper, or against a reviewer told to play an average student, not to solve.
- **Freeze design early:** one look, polished once, then content only.
- **Stricter release gate:** tests must name the course they checked, and nothing ships until the person making the change is sure.

## Questions for you

- After the final: how did it go, and which question types surprised you?
- Which parts of the deck did you actually open, and which did you skip?
- Did you study from the slides, Practice, the booklets, the mocks, or the tutor most?

## Asim's answers (2026-12-18)

- **Concept openings:** maybe, but never bullet-point or AI-chunked structure. He loves the flexible, book-like writing. The real problem was **slide-count imbalance**: big and small chapters got similar slide counts, so filler slides appeared and information came slowly. Slide count must follow the content: 100 slides for one chapter and 25 for the next is fine.
- **Method:** teaching is not organised around the exam and has no "how to solve" sections. Learning the slides should make solving questions feel comfortable, so teaching should be practical sometimes, not only theory.
- **Two layers:** no. The exam-eve review chapter is that layer; anything more is out of scope.
- **Calibrating mocks:** do what can be done; no hard rule.
- **Design:** changing the design midway is welcome; he enjoys good design.
- **Release gate:** disagrees. No stricter gate.
