---
name: options-that-bite
description: MCQ wrong options must be convincing edge cases or misconceptions, no length tell, varied right-answer position; a few written code items are welcome
metadata:
  type: feedback
---

Asim (2026-12-16): make MCQ options tricky enough that students feel "this MCQ is harder than written". The right answer stays clearly correct; the wrong options are convincing: real misconceptions, edge cases, near-miss syntax. Fix the AI habit where the longest, most detailed option is the right one. Mostly MCQ, but 1 or 2 written code items per chapter are fine.

**Why:** the department's exams are tricky (about 50% average); easy distractors give false confidence.

**How to apply:** the platform does not shuffle options, so authors set positions; run `node tools/opt_audit.js <chapter dir>` (04-source) for length tells and position skew. First run found SWE 363 ch4 with the right answer at A in 22 of 23 items. Related: [[toolbox-not-template]].

Asim (2026-12-18, SWE 326): "choices should always be tricky and make the student think; he may choose them; not far generated random numbers; all choices should make sense." Example of what NOT to do: "10, one per node / 12, one per edge / 8, one per test path" (far-off counts with give-away tags). Every wrong count must come from a specific procedural slip.
